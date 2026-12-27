/* =====================================================================
 * metalnativui.js — os resultados da METÁLICA na janela única do NATIV (27/12/2026). Só tela: a tradução é o
 * js/metalnativ.js e a janela é o js/nativcalcui.js (modo resultado). Os três cálculos de aço abrem daqui:
 *
 *   MetalNativUI.abrir("galpao"|"livre"|"tanque", { resultado(), velho(), podeMemorial(), completo() })
 *
 * ⚠ A trava de licença do memorial continua sendo a da tela que calculou (podeMemorial): abrir por aqui não é atalho.
 * ===================================================================== */
(function (global) {
  "use strict";

  var TIPOS = { galpao: "deGalpao", livre: "deLivre", tanque: "deTanque" };
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function br(v, c) { if (v == null || !isFinite(v)) return "-"; return (Math.round(v * Math.pow(10, c || 0)) / Math.pow(10, c || 0)).toFixed(c || 0).replace(".", ","); }

  function destaques(res, r) {
    var n = { falha: 0, atencao: 0, ok: 0 }, pior = null;
    res.verificacoes.forEach(function (v) { n[v.sit === "pendente" ? "atencao" : v.sit]++; if (v.razao != null && isFinite(v.razao) && (!pior || v.razao > pior.razao)) pior = v; });
    var d = [["Verificações", res.verificacoes.length], ["Não atendem", n.falha], ["Pendências", res.pendencias.length], ["Maior aproveitamento", pior ? br(pior.razao * 100, 0) + " %" : "-"]];
    if (r && r.peso) d.push(["Aço dos perfis", br(r.peso, 0) + " kg"]);
    return '<div class="nc-destaques">' + d.map(function (x) { return "<div><span>" + esc(x[0]) + "</span><b>" + esc(x[1]) + "</b></div>"; }).join("") + "</div>" +
      (pior ? '<p class="nc-vazio">Maior aproveitamento: ' + esc(pior.nome) + "</p>" : "");
  }
  function legenda(cena) {
    if (!cena) return "";
    var c = global.MetalNativ.corRazao, itens = [[c(0.5), "até 70 %"], [c(0.8), "70 a 90 %"], [c(0.95), "90 a 100 %"], [c(1.5), "não atende"], [c(null), "sem verificação"]];
    var h = '<div class="nc-legenda">' + itens.map(function (x) { return '<span><i style="width:12px;background:' + x[0] + '"></i> ' + x[1] + "</span>"; }).join("") + "</div>";
    if (cena.deformada) h += '<p class="nc-vazio">Deformada ampliada ' + cena.deformada.fator + " vezes (combinação " + esc(cena.deformada.comb) + ", " + br(cena.deformada.dmaxMm, 1) + " mm). Terças, travessas e ligações não entram neste desenho.</p>";
    return h;
  }

  /* r = o resultado do motor no momento em que a janela abre: cálculo novo pede abrir de novo (velho() avisa) */
  function ferramenta(tipo, fonte, r) {
    var MN = global.MetalNativ, res = MN[TIPOS[tipo]](r), cena = MN.cena(tipo, r), tanque = tipo === "tanque";
    return {
      id: "metal-" + tipo, titulo: MN.TITULOS[tipo] + " — verificações", chave: "raerp:metalica:", dados: [], cargas: [],
      abas: cena ? ["resultados", "simulacao", "docs"] : ["resultados", "docs"],
      resultado: function () { return res; },
      velho: fonte.velho || function () { return false; },
      entrada: function () { return {}; },
      resumo: function (x) { return destaques(x, r); },
      cena: function () { return cena; },
      opcoes3d: tanque ? [["concreto", "Transparente", true]] : [["aco", "Estrutura", true], ["deformada", "Deformada ampliada", false]],
      legenda3d: function () { return tanque ? '<p class="nc-vazio">Cada anel do costado na cor do aproveitamento da verificação dele.</p>' : legenda(cena); },
      memorial: function (x) { return MN.memorial(tipo, r, x); },
      podeMemorial: fonte.podeMemorial,
      docsTexto: "Memorial no padrão NativBIM: situação, premissas, verificações com a norma e pendências.",
      extras: fonte.completo ? [{ rotulo: "Memorial completo (passo a passo)", fn: fonte.completo }] : []
    };
  }

  function abrir(tipo, fonte) {
    if (!global.NativCalcUI || !global.MetalNativ || !TIPOS[tipo]) return null;
    fonte = fonte || {};
    return global.NativCalcUI.abrir(ferramenta(tipo, fonte, fonte.resultado ? fonte.resultado() : null));
  }

  var MetalNativUI = { abrir: abrir, ferramenta: ferramenta };
  global.MetalNativUI = MetalNativUI;
  if (typeof module !== "undefined" && module.exports) module.exports = MetalNativUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
