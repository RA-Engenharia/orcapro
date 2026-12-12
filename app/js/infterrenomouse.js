/* =====================================================================
 * infterrenomouse.js — COTA DO TERRENO SOB O MOUSE NO 3D (NativBIM Infra, 06/12/2026). Fiação fina; o raio é do js/bim.js (`S._cotaTerrenoEm`).
 *
 * O QUE FAZ: com o mouse sobre a superfície do TERRENO DO PROJETO no 3D, uma dica ao lado do cursor mostra a cota ("terreno 815,32 m"). Sem superfície visível sob o
 * cursor (céu, só o mapa do Google, peça oculta, fora do corte) a dica some — nunca mostra um número que o projeto não tem. Liga/desliga num botão da barra da vista
 * ("Cota do terreno"); a escolha fica gravada neste aparelho. Padrão: ligado.
 *   · limita a ~20 consultas por segundo (um raio contra as malhas do terreno por consulta) e não consulta com o botão do mouse apertado (órbita/pan);
 *   · a dica é um <div> que não captura o mouse (pointer-events:none): não atrapalha clique nem arraste.
 * Teste: node tools/test-infterrenomouse.js
 * ===================================================================== */
(function (global) {
  "use strict";
  var CHAVE = "orcapro:inf:terrenomouse", INTERVALO_MS = 50;
  var _on = null, _tip = null, _ultimo = 0, _ultimaCota = null;

  function fin(v) { return typeof v === "number" && isFinite(v); }
  /* "815,32" / "1.234,56" / "-3,10": pt-BR, 2 casas, sem depender do Intl do aparelho */
  function numBR(v) {
    var neg = v < 0, s = (Math.round(Math.abs(v) * 100) / 100).toFixed(2), p = s.split("."), ini = p[0], out = "";
    while (ini.length > 3) { out = "." + ini.slice(-3) + out; ini = ini.slice(0, -3); }
    return (neg ? "-" : "") + ini + out + "," + p[1];
  }
  function formatar(cota) { return fin(cota) ? "terreno " + numBR(cota) + " m" : ""; }

  function ligado() {
    if (_on != null) return _on;
    var v = null; try { v = global.localStorage.getItem(CHAVE); } catch (e) { v = null; }
    _on = v !== "0"; return _on;
  }
  function ligar(sim) {
    _on = !!sim; try { global.localStorage.setItem(CHAVE, _on ? "1" : "0"); } catch (e) {}
    if (!_on) esconder();
    pintarBotoes(); return _on;
  }
  function elTip() {
    var doc = global.document; if (!doc) return null;
    if (_tip && _tip.parentNode) return _tip;
    _tip = doc.createElement("div"); _tip.setAttribute("data-inf-terreno-mouse", "1"); _tip.setAttribute("role", "status");
    _tip.style.cssText = "position:fixed;z-index:9000;pointer-events:none;display:none;padding:2px 7px;border-radius:4px;font:600 12px/1.4 system-ui,sans-serif;color:#fff;background:rgba(20,32,48,.88);border:1px solid rgba(255,255,255,.25);white-space:nowrap";
    doc.body.appendChild(_tip); return _tip;
  }
  function esconder() { _ultimaCota = null; if (_tip) _tip.style.display = "none"; }
  /* `resolver(cx, cy)` → cota (m) ou null: é o S._cotaTerrenoEm do js/bim.js */
  function mover(ev, resolver) {
    if (!ligado() || !ev || typeof resolver !== "function") return false;
    if (ev.buttons) { esconder(); return false; }   /* arrastando (órbita/pan): sem consulta */
    var agora = Date.now(); if (agora - _ultimo < INTERVALO_MS) return false; _ultimo = agora;
    var cota = null; try { cota = resolver(ev.clientX, ev.clientY); } catch (e) { cota = null; }
    var t = elTip(); if (!t) return false;
    if (!fin(cota)) { esconder(); return false; }
    _ultimaCota = cota; t.textContent = formatar(cota);
    t.style.left = Math.round(ev.clientX + 14) + "px"; t.style.top = Math.round(ev.clientY + 16) + "px"; t.style.display = "block";
    return true;
  }
  function pintarBotoes() {
    var doc = global.document; if (!doc) return;
    [].forEach.call(doc.querySelectorAll('[data-rv-vb="cota-terreno"]'), function (b) { b.setAttribute("aria-pressed", ligado() ? "true" : "false"); });
  }
  /* o botão da barra da vista 3D (js/bimshell.js) */
  function botaoBarra(el, ico) {
    var b = el("button", "rv-vb"); b.type = "button"; b.setAttribute("data-rv-vb", "cota-terreno");
    b.title = "Mostra a cota do terreno do projeto ao lado do cursor (só sobre a superfície do terreno)"; b.setAttribute("aria-label", "Cota do terreno sob o cursor");
    b.innerHTML = (ico ? ico("obra", 14) : "") + "<span>Cota do terreno</span>";
    b.setAttribute("aria-pressed", ligado() ? "true" : "false");
    b.onclick = function (ev) { ev.stopPropagation(); ligar(!ligado()); };
    return b;
  }

  var InfTerrenoMouse = { INTERVALO_MS: INTERVALO_MS, formatar: formatar, numBR: numBR, ligado: ligado, ligar: ligar, mover: mover, esconder: esconder, botaoBarra: botaoBarra, pintarBotoes: pintarBotoes,
    _tip: function () { return _tip; }, _ultimaCota: function () { return _ultimaCota; }, _reset: function () { _on = null; _ultimo = 0; _ultimaCota = null; if (_tip && _tip.parentNode) _tip.parentNode.removeChild(_tip); _tip = null; } };
  global.InfTerrenoMouse = InfTerrenoMouse;
  if (typeof module !== "undefined" && module.exports) module.exports = InfTerrenoMouse;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
