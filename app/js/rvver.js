/* =====================================================================
 * rvver.js — o "VER COMO" do link (celular, tablet, RA). Motor puro: sem DOM, sem THREE.
 *
 * Pedido do dono (26/12/2026): na obra, a mesma peça precisa aparecer com material real, na cor do sistema ou em raio-X;
 * a parede normal (com blocos), transparente ou fora do caminho; os ferros; só a fundação; e tocar numa peça para isolar,
 * esconder ou deixar transparente só ela. A conta de "como cada peça aparece" é daqui; o visor só aplica.
 * ===================================================================== */
(function (global) {
  "use strict";
  function novo() { return { apar: "real", paredes: "normal", ferro: false, fund: "normal", catFora: {}, sisFora: {}, pecas: {}, iso: "", tags: false }; }
  function ligado(e) {
    function tem(o) { return Object.keys(o).some(function (k) { return !!o[k]; }); }
    return !!e && (e.apar !== "real" || e.paredes !== "normal" || e.ferro || e.fund !== "normal" || !!e.iso || !!e.tags || tem(e.catFora) || tem(e.sisFora) || tem(e.pecas));
  }
  /* els = as peças da cena; dados(el) → {cat, sis, parede, inst}. Devolve {uid: 'oculta' | 'transparente' | 'fantasma'} */
  function mapa(e, els, dados) {
    var m = {};
    (els || []).forEach(function (el) {
      if (!el || !el.uid) return;
      var d = dados(el) || {}, u = el.uid, v = "";
      if (e.iso && u !== e.iso) v = "oculta";
      else if (e.pecas[u]) v = e.pecas[u];
      else if (e.catFora[d.cat]) v = "oculta";
      else if (d.inst && d.sis && e.sisFora[d.sis]) v = "oculta";
      else if (e.fund === "so" && d.cat !== "fundacoes") v = "oculta";
      else if (e.fund === "oculta" && d.cat === "fundacoes") v = "oculta";
      else if (e.tags && d.cat === "fundacoes") v = "oculta";   /* isométrico: a rede é o desenho, o resto é referência */
      else if (d.parede && e.paredes !== "normal") v = e.paredes === "oculta" ? "oculta" : (e.tags ? "fantasma" : "transparente");
      else if (e.tags && !d.inst) v = "fantasma";   /* bem apagado: senão o desenho dos blocos briga com as etiquetas */
      else if (e.apar === "raiox" && !d.inst) v = "fantasma";
      if (v) m[u] = v;
    });
    return m;
  }
  function alternarPeca(e, uid, modo) { if (e.pecas[uid] === modo) delete e.pecas[uid]; else e.pecas[uid] = modo; return e; }
  var RvVer = { novo: novo, ligado: ligado, mapa: mapa, alternarPeca: alternarPeca };
  global.RvVer = RvVer;
  if (typeof module !== "undefined" && module.exports) module.exports = RvVer;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
