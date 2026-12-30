/* =====================================================================
 * bimvagaui.js — a ferramenta VAGA DE ESTACIONAMENTO na tela (motor:
 * js/bimvaga.js). Armada pelo js/bimsubferramenta.js: a barra de opções tem
 * largura, comprimento, ângulo e o próximo número; cada clique na planta ou no
 * piso (3D) põe uma vaga e o número anda sozinho. Um Ctrl+Z por vaga.
 * ===================================================================== */
(function (global) {
  "use strict";

  var SUB = "vaga", CMD = "vaga-estacionamento";
  var barra = { largura: 2.5, comprimento: 5, angulo: 0 }, numeroDigitado = null, seq = 0;

  function A() { return global.BimVaga; }
  function B() { return global.BIM; }
  function estado() { try { return B().editarEstado().estado; } catch (e) { return null; } }
  function status(t) { if (global.BimSubFerr) global.BimSubFerr.status(t); }
  function fmt(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function proximo() { return numeroDigitado != null ? numeroDigitado : A().proximoNumero(estado()); }
  function base() { var y = B().baseEdicao ? B().baseEdicao() : 0; return isFinite(y) && y != null ? y : 0; }

  function dica() { return "Vaga " + proximo() + ": clique onde fica o centro dela (medidas e ângulo na barra de opções). Esc sai."; }
  function ponto(e, p) {
    if (e && e._planta) return p ? { x: p.x, z: p.z } : null;
    var q = e && B().pontoPlanoY ? B().pontoPlanoY(e.clientX, e.clientY, base()) : null;
    return q ? { x: q.x, z: q.z } : null;
  }
  function clique(e, hit, p) {
    var q = ponto(e, p); if (!q) { status("Vaga: clique no piso, na planta ou no 3D."); return; }
    var n = proximo(), id = "vg" + Date.now().toString(36) + (++seq);
    if (!global.BimSubFerr.gravar(id, [A().op(id, q, base(), barra, n)])) { status("Não foi possível colocar a vaga."); return; }
    /* número digitado vale de onde a pessoa mandou: a sequência segue dele */
    if (numeroDigitado != null) numeroDigitado = Math.min(9999, n + 1);
    status("Vaga " + n + " colocada. " + dica());
  }
  function mover3d(e) {
    if (!B().previa3d) return;
    var q = ponto(e, null);
    B().previa3d(q ? A().contorno3d(q, base(), barra) : null);
  }
  function previaPlanta(p) { return p ? [{ pts: A().cantos(p, barra), cls: "pm-elastico", fechar: true }] : []; }
  function campos(campoNum) {
    return campoNum("ex:largura", "Largura", fmt(barra.largura), "m", "Largura da vaga (valor inicial editável)", "3.4em") +
      campoNum("ex:comprimento", "Comprimento", fmt(barra.comprimento), "m", "Comprimento da vaga (valor inicial editável)", "3.4em") +
      campoNum("ex:angulo", "Ângulo", String(barra.angulo).replace(".", ","), "°", "Giro da vaga na planta, anti-horário", "3.4em") +
      campoNum("ex:numero", "Nº", String(proximo()), "", "Número da próxima vaga (0 = sem número)", "3.4em");
  }
  function mudar(k, valor) {
    var v = Number(String(valor).replace(",", "."));
    if (!isFinite(v)) { status("Vaga: digite um número."); return; }
    if (k === "largura" || k === "comprimento") { if (v >= 1 && v <= 20) barra[k] = v; else status("Largura e comprimento da vaga entre 1 e 20 m."); }
    else if (k === "angulo") barra.angulo = Math.max(-180, Math.min(180, v));
    else if (k === "numero") numeroDigitado = Math.max(0, Math.min(9999, Math.round(v)));
  }

  function registrar(reg) {
    var R = global.BimRibbon, F = global.BimSubFerr;
    if (!R || !reg || !F || !A()) return false;
    F.registrar(SUB, { comando: CMD, rotulo: "Vaga", dica: dica, clique: clique, mover3d: mover3d, previaPlanta: previaPlanta, campos: campos, mudar: mudar,
      aoSub: function (sub) { if (sub !== SUB) { numeroDigitado = null; if (B() && B().previa3d) B().previa3d(null); } } });
    R.acrescentar("massa-terreno", "Massa e terreno", "Implantação", [
      { id: "vaga-estacionamento", rotulo: "Vaga de\nestacionamento", icone: "planta", grande: true, tipo: "alterna", dica: "Coloca vagas com o número no piso: medidas e ângulo na barra, numeração em sequência, na planta e no 3D." }
    ]);
    if (R._EXCLUSIVOS && R._EXCLUSIVOS.indexOf(CMD) < 0) R._EXCLUSIVOS.push(CMD);
    reg[CMD] = function () { if (F.armar(SUB)) status(dica()); return true; };
    return true;
  }

  var BimVagaUI = { SUB: SUB, registrar: registrar, clique: clique, dica: dica, mudar: mudar, _estado: function () { return { barra: barra, proximo: proximo() }; } };
  global.BimVagaUI = BimVagaUI;
  if (typeof module !== "undefined" && module.exports) module.exports = BimVagaUI;
})(typeof window !== "undefined" ? window : globalThis);
