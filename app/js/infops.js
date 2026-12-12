/* =====================================================================
 * infops.js — PROTEÇÃO DAS OPS DE INFRAESTRUTURA (INF-0, 04/12/2026). As ops da disciplina de infraestrutura do BIM
 * têm o prefixo "inf" + letra maiúscula (infSuperficie, infTalude…). O BimEdit.sanear DESCARTA toda op que nenhum motor
 * conhece — um app que abre e salva uma obra com op de uma versão mais nova apagava essa op em silêncio (perda de dado).
 * Este arquivo registra uma extensão (BimEdit.estender) que:
 *   - valida (e portanto o sanear PRESERVA, intacta) toda op /^inf[A-Z]/ com id não nulo, até 2 MB de JSON;
 *   - no replay, "aplica" a op sem fazer nada (ignora sem quebrar e sem mexer nas outras peças).
 * Quando um motor de infraestrutura real existir, ele se registra ANTES (estender com outro nome) e responde por suas
 * ops; esta extensão fica só como rede de segurança para as que ninguém entende.
 * ⚠ FICA NO GRUPO "bim" (sempre carregado com o BIM), depois do js/bimedit.js.
 * ===================================================================== */
(function (global) {
  "use strict";
  var RE = /^inf[A-Z]/;
  var LIMITE = 2 * 1024 * 1024;   /* bytes de JSON por op */
  function ehInf(o) { return !!o && typeof o.op === "string" && RE.test(o.op); }
  function valida(o) {
    if (!ehInf(o)) return undefined;
    if (o.id == null) return false;
    var n;
    try { n = JSON.stringify(o).length; } catch (e) { return false; }
    if (n > LIMITE) {
      try { if (typeof console !== "undefined" && console.warn) console.warn("[InfOps] op " + o.op + " descartada: " + n + " bytes passam do limite de " + LIMITE); } catch (e2) {}
      return false;
    }
    return true;
  }
  var Ext = {
    nome: "infOps",
    valida: valida,
    aplicar: function (o) { return ehInf(o) && o.id != null; },   /* reconhece e ignora: não toca no ctx */
    fim: function () {}
  };
  function registrar() {
    var BE = global.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (e) { return null; } })() : null);
    if (BE && BE.estender) BE.estender(Ext);
    return !!BE;
  }
  registrar();
  var InfOps = { VERSAO: 1, versaoMinima: "1.2.510", ehInf: ehInf, valida: valida, registrar: registrar, LIMITE: LIMITE };
  global.InfOps = InfOps;
  if (typeof module !== "undefined" && module.exports) module.exports = InfOps;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
