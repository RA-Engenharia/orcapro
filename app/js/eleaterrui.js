/* =====================================================================
 * eleaterrui.js — TELA da malha de aterramento na janela única NATIV (27/12/2026). Só tela: a conta é do js/eleaterr.js, os
 * desenhos do js/eleaterrdesenho.js. Fita: Instalações › Força e média tensão (ele-aterramento).
 * ===================================================================== */
(function (global) {
  "use strict";
  var TRANCADA = "Os cálculos elétricos fazem parte do NativBIM Elétrica & Dados: a disciplina não está liberada nesta conta.";
  function E() { return global.EleAterr; }
  function D() { return global.EleAterrDesenho; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); else if (global.UI && global.UI.toast) global.UI.toast(t); } catch (e) { /* sem barra */ } }
  function liberada() { try { var Dd = global.BimDisciplinas; return !(Dd && typeof Dd.trancada === "function" && Dd.trancada("eletrica")); } catch (e) { return true; } }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f2(v) { return v == null || !isFinite(v) ? "-" : (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function assinar(r, e) { if (r && r.ok && global.NativCalc) r.assinatura = global.NativCalc.assinatura(e); return r; }
  function destaques(lista) { return '<div class="nc-destaques">' + lista.map(function (x) { return "<div><b>" + esc(x[1]) + "</b><span>" + esc(x[0]) + "</span></div>"; }).join("") + "</div>"; }
  function c(k, rotulo, tipo, padrao, grupo, extra) { var o = { k: k, rotulo: rotulo, tipo: tipo, padrao: padrao, grupo: grupo }; for (var x in extra || {}) o[x] = extra[x]; return o; }
  var FONTES = ["IEEE Std 80 (Sverak; Thapar–Gerez), solo uniforme", "ABNT NBR 15751 (aterramento de subestações) e NBR 5419 — conferir limites e requisitos construtivos", "Método de Wenner (NBR 7117) para a resistividade"];

  var DADOS = [
    c("medicoes", "Medições de Wenner (a em m, R em Ω)", "txt", "", "Solo", { ph: "a=2 R=35; a=4 R=18; a=8 R=9" }),
    c("rho", "ou resistividade já estudada", "num", "", "Solo", { un: "Ω·m" }),
    c("rhos", "Resistividade da camada superficial (brita)", "num", "3000", "Solo", { un: "Ω·m" }), c("hs", "Espessura da camada superficial", "num", "0,1", "Solo", { un: "m" }),
    c("Lx", "Comprimento da malha", "num", "", "Malha", { un: "m" }), c("Ly", "Largura da malha", "num", "", "Malha", { un: "m" }),
    c("D", "Espaçamento entre condutores", "num", "3", "Malha", { un: "m" }), c("h", "Profundidade", "num", "0,5", "Malha", { un: "m" }),
    c("secao", "Seção do cabo de cobre nu", "sel", "50", "Malha", { un: "mm²", opcoes: [["25", "25"], ["35", "35"], ["50", "50"], ["70", "70"], ["95", "95"], ["120", "120"], ["150", "150"]] }),
    c("nH", "Número de hastes", "num", "4", "Malha"), c("Lr", "Comprimento de cada haste", "num", "2,4", "Malha", { un: "m" }),
    c("hastesPerimetro", "Hastes nos cantos e no perímetro", "check", true, "Malha"),
    c("conexao", "Conexões", "sel", "exotermica", "Malha", { opcoes: [["exotermica", "Solda exotérmica"], ["brasagem", "Brasagem"], ["compressao", "Conector de pressão"]] })];
  var CARGAS = [
    c("If", "Corrente de falta fase-terra na média (3I0)", "num", "", "Falta", { un: "A", ajuda: "dado da concessionária" }),
    c("ts", "Tempo de eliminação da falta", "num", "0,5", "Falta", { un: "s" }), c("XR", "Relação X/R no ponto", "num", "10", "Falta"),
    c("Sf", "Fração da corrente que passa pela malha", "num", "1", "Falta", { ajuda: "1 = toda (lado conservador)" }),
    c("peso", "Pessoa de referência", "sel", "50", "Segurança", { opcoes: [["50", "50 kg (acesso público)"], ["70", "70 kg (área restrita)"]] }),
    c("rgMax", "Resistência máxima exigida (opcional)", "num", "", "Segurança", { un: "Ω" })];

  function figuras(r) { return [{ titulo: "Malha e tensão de toque", svg: D().planta(r) }, { titulo: "Tensões", svg: D().barras(r) }]; }
  var ATERR = {
    id: "ele-aterramento", chave: "raerp:eletrica:", titulo: "Malha de aterramento da subestação", dados: DADOS, cargas: CARGAS,
    entrada: function (v) { var e = {}; Object.keys(v).forEach(function (k) { e[k] = v[k]; }); return e; },
    calcular: function (e) { return assinar(E().calcular(e), e); },
    resumo: function (r) { return destaques([["Resistência", f2(r.Rg) + " Ω"], ["Elevação da malha (GPR)", Math.round(r.GPR) + " V"], ["Toque na malha / tolerável", Math.round(r.Em) + " / " + Math.round(r.Etoque) + " V"], ["Passo / tolerável", Math.round(r.Es) + " / " + Math.round(r.Epasso) + " V"]]); },
    opcoes3d: [["solo", "Superfície", true]], legenda3d: function () { return '<p class="nc-nota">Cabos de cobre e hastes enterrados; a superfície sobe e muda de cor (verde → vermelho) conforme a tensão de toque chega ao tolerável.</p>'; },
    cena: function (r) { return D().cena(r); }, figuras: figuras,
    docsTexto: "Memorial com solo, falta, resistência, tensões de toque e passo, condutor e desenhos.",
    memorial: function (r) {
      return { titulo: "Malha de aterramento " + f2(r.Lx) + " × " + f2(r.Ly) + " m", secoes: [], figuras: figuras(r), tituloQuantidades: "Materiais",
        quantitativos: [["Cabo de cobre nu " + r.secao + " mm²", Math.round(r.Lc) + " m (sem perdas e sem rabichos)"], ["Hastes " + f2(r.Lr) + " m", String(r.nH)], ["Camada superficial", f2((r.Lx + 2) * (r.Ly + 2) * Number(String(r.e.hs).replace(",", "."))) + " m³ (área da malha + 1 m de cada lado)"]], fontes: FONTES };
    }
  };

  function abrir() { if (!liberada()) { status(TRANCADA); return null; } return global.NativCalcUI ? global.NativCalcUI.abrir(ATERR) : null; }
  function registrar(reg) {
    var R = global.BimRibbon; if (!R || !reg || !global.EleAterr) return false;
    R.acrescentar("instalacoes", "Instalações", "Força e média tensão", [
      { id: "ele-aterramento", rotulo: "Malha de\naterramento", icone: "raio", grande: true, dica: "Malha de aterramento pela IEEE 80: resistência, tensões de toque e passo, condutor, mapa na superfície, 3D e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
    reg["ele-aterramento"] = function () { abrir(); return true; };
    return true;
  }

  var EleAterrUI = { registrar: registrar, abrir: abrir, ATERR: ATERR, liberada: liberada };
  global.EleAterrUI = EleAterrUI;
  if (typeof module !== "undefined" && module.exports) module.exports = EleAterrUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
