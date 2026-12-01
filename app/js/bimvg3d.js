/* =====================================================================
 * bimvg3d.js — Visibilidade/Sobreposição de gráficos (V/G) na VISTA 3D: o MOTOR PURO (02/12/2026).
 *
 * O V/G do 2D (js/bimmodelovista.js + js/bimvistasui.js) vale por categoria do Revit (OST_Walls…). Na {3D} e nas abas 3D valem só
 * quatro coisas: Visível, Meio-tom, Cor (da superfície) e Transparência. Este arquivo decide, SEM tela e SEM three.js:
 *   · a que categoria do V/G (OST_*) pertence uma peça do 3D — pela classe IFC, como o 2D faz (BimModeloVista.categoriaDe); e, quando a
 *     classe não diz (peça do editor/família: IFCBUILDINGELEMENTPROXY), pelo grupo do classificador do 3D (js/bimcorescat.js:
 *     "paredes", "lajes"…) por uma TABELA DE EQUIVALÊNCIA (GRUPO_OST, testada);
 *   · o V/G que vale numa vista 3D: o do modelo de vista ligado (trava, como no 2D) ou o da própria vista;
 *   · a cor, a opacidade e o meio-tom FINAIS de uma peça (as mesmas contas servem ao material da {3D} e ao buffer de cor das abas).
 * Quem põe isso na cena é o js/bim.js (matBase, visibilidade reafirmada a cada quadro, estado próprio das abas); quem guarda e desfaz é o
 * js/bimmodelovista.js (estado.vg3d, op "vistaAjuste"); a tela é o js/bimvistasui.js.
 *
 * PRECEDÊNCIA (dita na tela e no relatório): V/G da vista > cores por categoria > cor por sistema/estilo > material do IFC.
 * Pintura de conjunto e 4D em andamento ficam POR CIMA da cor do V/G (são realces explícitos); o "Visível" do V/G continua valendo sobre eles.
 *
 * Teste: node tools/test-vg3d.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function obj(v) { return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }
  function txt(v) { return v == null ? "" : String(v); }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  var HEX = /^#[0-9a-fA-F]{6}$/;
  var CHAVE_OST = /^OST_[A-Za-z0-9_]{1,60}$/;

  /* TABELA DE EQUIVALÊNCIA: grupo do classificador do 3D (js/bimcorescat.js, 17 grupos) → categoria do V/G.
     Só serve quando a classe IFC da peça NÃO decide (peça do editor, família, gerador paramétrico). null = precisa da classe IFC. */
  var GRUPO_OST = {
    pilares: "OST_StructuralColumns", vigas: "OST_StructuralFraming", contravent: "OST_StructuralFraming", tercas: "OST_StructuralFraming",
    lajes: "OST_Floors", pisoind: "OST_Floors", guardacorpos: "OST_StairsRailing", escadas: "OST_Stairs", tanques: "OST_PlumbingEquipment",
    fundacoes: "OST_StructuralFoundation", paredes: "OST_Walls", esquadrias: null, ligacoes: "OST_StructConnections",
    instalacoes: "OST_PipeCurves", coberturas: "OST_Roofs", parametricos: "OST_GenericModel", outros: "OST_GenericModel"
  };
  var GENERICA = "OST_GenericModel";

  /* a categoria do V/G de uma peça: classe IFC → OST (o que o 2D usa); se a classe só diz "genérico", o grupo do 3D.
     categoriaDe = function (tipoIfc) → "OST_…" (BimModeloVista.categoriaDe já com os estilos) */
  function chave(tipoIfc, grupo, categoriaDe) {
    var k = null;
    try { k = categoriaDe ? categoriaDe(tipoIfc) : null; } catch (e) { k = null; }
    if (k && k !== GENERICA) return k;
    var g = grupo && GRUPO_OST[grupo] ? GRUPO_OST[grupo] : null;
    return g || k || GENERICA;
  }

  /* ---------------------------------------------------------------- normalização */
  /* só o que vale no 3D: visível (false/true), meio-tom (true/false), cor da superfície, transparência 1–100 */
  function normOv(ov, doModelo) {
    ov = obj(ov); var o = {}, n = 0;
    if (ov.visivel === false || ov.visivel === true) { o.visivel = ov.visivel; n++; }
    if (ov.meioTom === true || ov.meioTom === false) { o.meioTom = ov.meioTom; n++; }
    /* o modelo de vista guarda o V/G do 2D: lá `cor` é a de LINHA e `psCor` a da SUPERFÍCIE — no 3D só a da superfície vale (doModelo).
       A entrada própria da vista 3D guarda a cor da superfície em `cor`. */
    var cor = txt(doModelo ? ov.psCor : ov.cor);
    if (HEX.test(cor)) { o.cor = cor.toLowerCase(); n++; }
    if (ov.transp != null && ov.transp !== "") { var t = Math.round(parseFloat(ov.transp)); if (t >= 1 && t <= 100) { o.transp = t; n++; } }
    return n ? o : null;
  }
  function normVg(vg, doModelo) {
    var o = {}; vg = obj(vg);
    Object.keys(vg).forEach(function (k) { if (!CHAVE_OST.test(k)) return; var n = normOv(vg[k], doModelo); if (n) o[k] = n; });
    return o;
  }
  /* uma entrada de estado.vg3d[id]: { vg, modeloId } — null quando vazia (não grava lixo) */
  function normEntrada(e) {
    e = obj(e); var vg = normVg(e.vg), m = e.modeloId ? txt(e.modeloId).slice(0, 80) : "";
    if (!Object.keys(vg).length && !m) return null;
    var o = { vg: vg }; if (m) o.modeloId = m;
    return o;
  }

  /* o V/G que VALE numa vista 3D. O modelo de vista ligado e com o campo "V/G" TRAVA (como no 2D: Mv.efetivo troca o vg da vista pelo dele);
     sem modelo, o da própria vista. Mv = BimModeloVista (modelo(estado, id)). → { vg, trav: nome do modelo | "" } */
  function efetivo(estado, id, Mv) {
    var e = obj(obj(obj(estado).vg3d)[id]), m = null;
    try { m = e.modeloId && Mv && Mv.modelo ? Mv.modelo(estado, e.modeloId) : null; } catch (x) { m = null; }
    if (m && obj(m.campos).vg && m.valores && m.valores.vg !== undefined) return { vg: normVg(m.valores.vg, true), trav: txt(m.nome) || "modelo de vista" };
    return { vg: normVg(e.vg), trav: "" };
  }

  /* o V/G → mapa chave → especificação do que MUDA na peça (some o que não faz nada):
     { visivel: false } · { meioTom: true } · { cor } · { transp } */
  function especificacoes(vg) {
    var out = {};
    Object.keys(obj(vg)).forEach(function (k) {
      var ov = obj(vg[k]), s = {}, n = 0;
      if (ov.visivel === false) { s.visivel = false; n++; }
      if (ov.meioTom === true) { s.meioTom = true; n++; }
      if (HEX.test(txt(ov.cor))) { s.cor = ov.cor.toLowerCase(); n++; }
      if (ov.transp >= 1 && ov.transp <= 100) { s.transp = Math.round(ov.transp); n++; }
      if (n) out[k] = s;
    });
    return out;
  }
  function assinaturaDe(spec) {
    return Object.keys(obj(spec)).sort().map(function (k) {
      var s = spec[k]; return k + "=" + (s.visivel === false ? "o" : "") + (s.meioTom ? "m" : "") + (s.cor ? "c" + s.cor : "") + (s.transp ? "t" + s.transp : "");
    }).join(";");
  }
  function assinatura(mapa) { return assinaturaDe(mapa); }
  /* quais categorias mudam de uma especificação para outra (para quem só retoca o que mudou) */
  function diferencas(a, b) {
    a = obj(a); b = obj(b);
    var ks = {}; Object.keys(a).forEach(function (k) { ks[k] = 1; }); Object.keys(b).forEach(function (k) { ks[k] = 1; });
    return Object.keys(ks).filter(function (k) { return JSON.stringify(a[k] || null) !== JSON.stringify(b[k] || null); }).sort();
  }
  /* as categorias que a vista esconde */
  function ocultas(spec) { var o = {}; Object.keys(obj(spec)).forEach(function (k) { if (spec[k].visivel === false) o[k] = 1; }); return o; }

  /* ---------------------------------------------------------------- cor, meio-tom, opacidade */
  function hexRgb(h) { h = txt(h).replace("#", ""); return [parseInt(h.substr(0, 2), 16) || 0, parseInt(h.substr(2, 2), 16) || 0, parseInt(h.substr(4, 2), 16) || 0]; }
  function rgbHex(r) { return "#" + r.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? "0" : "") + v.toString(16); }).join(""); }
  var CINZA_CLARO = "#d6d9de";
  /* MEIO-TOM: 55 % de cinza claro + o contraste do que sobra puxado para o meio (a peça "recua", como o meio-tom do desenho) */
  function corMeioTom(hex) {
    var c = hexRgb(HEX.test(txt(hex)) ? hex : "#808080"), g = hexRgb(CINZA_CLARO);
    return rgbHex(c.map(function (v, i) { var m = v * 0.45 + g[i] * 0.55; return m + (190 - m) * 0.12; }));
  }
  /* a cor final: a do V/G (se tem) senão a de base; meio-tom por cima */
  function corFinal(baseHex, spec) {
    spec = obj(spec);
    var c = HEX.test(txt(spec.cor)) ? spec.cor : (HEX.test(txt(baseHex)) ? baseHex : "#808080");
    return spec.meioTom ? corMeioTom(c) : c.toLowerCase();
  }
  /* a opacidade final: a de base × (1 − transparência/100). Transparência 60 sobre peça opaca → 0,40 */
  function opacidadeFinal(baseOp, spec) {
    var b = baseOp == null || !isFinite(+baseOp) ? 1 : +baseOp, t = obj(spec).transp ? +spec.transp : 0;
    return Math.max(0, Math.min(1, Math.round(b * (1 - t / 100) * 1000) / 1000));
  }
  /* a peça muda de aparência? (cor, meio-tom ou transparência — a visibilidade é à parte) */
  function mudaAparencia(spec) { spec = obj(spec); return !!(spec.cor || spec.meioTom || spec.transp); }

  var BimVG3D = {
    GRUPO_OST: GRUPO_OST, GENERICA: GENERICA, CINZA_CLARO: CINZA_CLARO,
    chave: chave, normOv: normOv, normVg: normVg, normEntrada: normEntrada, efetivo: efetivo,
    especificacoes: especificacoes, assinatura: assinatura, diferencas: diferencas, ocultas: ocultas,
    corMeioTom: corMeioTom, corFinal: corFinal, opacidadeFinal: opacidadeFinal, mudaAparencia: mudaAparencia,
    clone: clone
  };
  global.BimVG3D = BimVG3D;
  if (typeof module !== "undefined" && module.exports) module.exports = BimVG3D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
