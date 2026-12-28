/* =====================================================================
 * elesubui.js — TELA da subestação de média tensão na janela única NATIV (27/12/2026). Só tela: a conta é do js/elesub.js,
 * os desenhos do js/elesubdesenho.js. Fita: Instalações › Força e média tensão (ele-subestacao).
 * ===================================================================== */
(function (global) {
  "use strict";
  var TRANCADA = "Os cálculos elétricos fazem parte do NativBIM Elétrica & Dados: a disciplina não está liberada nesta conta.";
  function E() { return global.EleSub; }
  function D() { return global.EleSubDesenho; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); else if (global.UI && global.UI.toast) global.UI.toast(t); } catch (e) { /* sem barra */ } }
  function liberada() { try { var Dd = global.BimDisciplinas; return !(Dd && typeof Dd.trancada === "function" && Dd.trancada("eletrica")); } catch (e) { return true; } }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f2(v) { return v == null || !isFinite(v) ? "-" : (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function assinar(r, e) { if (r && r.ok && global.NativCalc) r.assinatura = global.NativCalc.assinatura(e); return r; }
  function destaques(lista) { return '<div class="nc-destaques">' + lista.map(function (x) { return "<div><b>" + esc(x[1]) + "</b><span>" + esc(x[0]) + "</span></div>"; }).join("") + "</div>"; }
  var FONTES = ["ABNT NBR 14039 (média tensão, 1 a 36,2 kV) — requisito de proteção geral lido em artigo técnico; conferir a edição vigente", "IEC 60255 (curvas de tempo inverso)", "IEEE C57.109 (suportabilidade do transformador)", "Celesc E-313.0019 (impedância e perdas de referência até 300 kVA)", "Norma da concessionária local (atendimento em tensão primária)"];
  var CURVAS = [["MI", "Muito inversa"], ["NI", "Normal inversa"], ["EI", "Extremamente inversa"], ["TL", "Tempo longo inversa"]];
  var TIPOS = [["abrigada", "Cabine abrigada"], ["poste", "Transformador no poste"], ["pedestal", "Ao tempo (pedestal cercado)"]];
  var PROT = [["auto", "Automática pela potência"], ["fusivel", "Chave com fusível (até 300 kVA)"], ["disjuntor", "Disjuntor com relé"]];
  var KVA = [["auto", "Escolher pelo cálculo"], ["15", "15"], ["30", "30"], ["45", "45"], ["75", "75"], ["112.5", "112,5"], ["150", "150"], ["225", "225"], ["300", "300"], ["500", "500"], ["750", "750"], ["1000", "1000"], ["1500", "1500"], ["2000", "2000"], ["2500", "2500"]];
  function disj(v) { return v.protecao !== "fusivel"; }
  function c(k, rotulo, tipo, padrao, grupo, extra) { var o = { k: k, rotulo: rotulo, tipo: tipo, padrao: padrao, grupo: grupo }; for (var x in extra || {}) o[x] = extra[x]; return o; }

  var DADOS = [
    c("dem", "Demanda prevista", "num", "", "Carga", { un: "kW" }), c("fp", "Fator de potência", "num", "0,92", "Carga"), c("crescimento", "Reserva para crescimento", "num", "20", "Carga", { un: "%" }),
    c("carregMax", "Carregamento máximo do transformador", "num", "100", "Carga", { un: "%" }),
    c("V1", "Tensão de média", "sel", "13.8", "Transformador", { un: "kV", opcoes: [["13.8", "13,8"], ["13.2", "13,2"], ["11.4", "11,4"], ["23.1", "23,1"], ["34.5", "34,5"]] }),
    c("V2", "Tensão de baixa (linha)", "sel", "380", "Transformador", { un: "V", opcoes: [["380", "380 / 220"], ["220", "220 / 127"], ["440", "440 / 254"]] }),
    c("trafoKVA", "Potência do transformador", "sel", "auto", "Transformador", { un: "kVA", opcoes: KVA }),
    c("z", "Impedância Z (vazio = tabela até 300 kVA)", "num", "", "Transformador", { un: "%" }), c("perdas", "Perdas totais (vazio = tabela)", "num", "", "Transformador", { un: "W" }),
    c("tipo", "Tipo de subestação", "sel", "abrigada", "Transformador", { opcoes: TIPOS }),
    c("Scc", "Potência de curto-circuito no ponto de entrega", "num", "", "Concessionária", { un: "MVA", ajuda: "dado da concessionária" }),
    c("Icc0", "Curto fase-terra mínimo na média", "num", "", "Concessionária", { un: "A", ajuda: "dado da concessionária; confere o 50N/51N" }),
    c("concIp", "Relé a montante: partida", "num", "", "Concessionária", { un: "A" }), c("concTms", "Relé a montante: TMS", "num", "", "Concessionária"), c("concCurva", "Relé a montante: curva", "sel", "MI", "Concessionária", { opcoes: CURVAS }),
    c("ventH", "Desnível entre as aberturas de ventilação", "num", "1,5", "Cabine", { un: "m" })];
  var PROTECAO = [
    c("protecao", "Proteção geral", "sel", "auto", "Proteção", { opcoes: PROT }),
    c("curva", "Curva 51", "sel", "MI", "Fase (50/51)", { opcoes: CURVAS, se: disj }), c("ip51", "Partida 51 (vazio = 1,25 × In)", "num", "", "Fase (50/51)", { un: "A", se: disj }),
    c("tms", "TMS 51 (vazio = sugerido)", "num", "", "Fase (50/51)", { se: disj }), c("i50", "Instantâneo 50 (vazio = sugerido)", "num", "", "Fase (50/51)", { un: "A", se: disj }),
    c("curvaN", "Curva 51N", "sel", "MI", "Neutro (50N/51N)", { opcoes: CURVAS, se: disj }), c("ip51n", "Partida 51N", "num", "", "Neutro (50N/51N)", { un: "A", se: disj }),
    c("tmsn", "TMS 51N", "num", "0,1", "Neutro (50N/51N)", { se: disj }), c("i50n", "Instantâneo 50N", "num", "", "Neutro (50N/51N)", { un: "A", se: disj }),
    c("inrushK", "Magnetização (× In)", "num", "10", "Transformador em energização", { ajuda: "usual de 8 a 12" }), c("inrushT", "Duração", "num", "0,1", "Transformador em energização", { un: "s" }),
    c("tcPrim", "TC: corrente primária (vazio = escolher)", "num", "", "TC e cabos", { un: "A", se: disj }),
    c("cabo", "Cabo de média: seção", "num", "", "TC e cabos", { un: "mm²" }), c("caboMat", "Condutor", "sel", "Cu", "TC e cabos", { opcoes: [["Cu", "Cobre XLPE/EPR"], ["Al", "Alumínio XLPE/EPR"]] }),
    c("caboIz", "Capacidade de condução do cabo (catálogo)", "num", "", "TC e cabos", { un: "A" }), c("tCabo", "Tempo de eliminação da falta", "num", "0,5", "TC e cabos", { un: "s" }),
    c("icnBT", "Capacidade de interrupção do disjuntor geral BT", "num", "", "TC e cabos", { un: "kA" })];

  function figuras(r) {
    var L = [{ titulo: "Diagrama unifilar", svg: D().unifilar(r) }];
    L.push({ titulo: "Coordenograma", svg: D().coordenograma(r) });
    return L;
  }
  var SUB = {
    id: "ele-subestacao", chave: "raerp:eletrica:", titulo: "Subestação e proteção de média tensão", dados: DADOS, cargas: PROTECAO,
    entrada: function (v) { var e = {}; Object.keys(v).forEach(function (k) { e[k] = v[k]; }); return e; },
    calcular: function (e) { return assinar(E().calcular(e), e); },
    resumo: function (r) {
      var lista = [["Transformador", r.S + " kVA"], ["Corrente na média", f2(r.I1) + " A"], ["Curto na baixa", f2(r.Icc2 / 1000) + " kA"], ["Proteção", r.protecao === "disjuntor" ? "Disjuntor + relé" : "Chave com fusível"]];
      if (r.ajustes) lista.push(["51 / 50", f2(r.ajustes.ip51) + " A · TMS " + f2(r.ajustes.tms) + " / " + Math.round(r.ajustes.i50) + " A"]);
      return destaques(lista);
    },
    opcoes3d: [], legenda3d: function (r) { return '<p class="nc-nota">' + (r.tipo === "poste" ? "Transformador no poste com chaves-fusíveis." : "Cabine em corte: cubículos de média, transformador, QGBT e terra.") + " Fases em vermelho, preto e roxo; terra em verde. Dimensões ilustrativas: o arranjo final segue a norma da concessionária.</p>"; },
    cena: function (r) { return D().cena(r); }, figuras: figuras,
    docsTexto: "Memorial com transformador, curtos, ajustes de proteção, coordenograma, unifilar e ventilação.",
    memorial: function (r) {
      var q = [["Transformador", r.S + " kVA, Z " + f2(r.z) + " %"], ["Disjuntor geral BT", (r.InBT || "?") + " A"]];
      if (r.ajustes) q.push(["TC", r.tc && r.tc.prim ? r.tc.prim + "/5 A" : "-"]);
      if (r.vent) q.push(["Ventilação", "entrada " + f2(r.vent.entrada) + " m², saída " + f2(r.vent.saida) + " m²"]);
      return { titulo: "Subestação " + r.S + " kVA — " + f2(r.V1) + " kV", secoes: [], figuras: figuras(r), tituloQuantidades: "Equipamentos principais", quantitativos: q, fontes: FONTES };
    }
  };

  function abrir() { if (!liberada()) { status(TRANCADA); return null; } return global.NativCalcUI ? global.NativCalcUI.abrir(SUB) : null; }
  function registrar(reg) {
    var R = global.BimRibbon; if (!R || !reg || !global.EleSub) return false;
    R.acrescentar("instalacoes", "Instalações", "Força e média tensão", [
      { id: "ele-subestacao", rotulo: "Subestação\nMT", icone: "raio", grande: true, dica: "Subestação de média tensão: transformador, curtos, proteção 50/51 e 50N/51N com coordenograma, TC, cabo, disjuntor de baixa, ventilação, unifilar, 3D e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
    reg["ele-subestacao"] = function () { abrir(); return true; };
    return true;
  }

  var EleSubUI = { registrar: registrar, abrir: abrir, SUB: SUB, liberada: liberada };
  global.EleSubUI = EleSubUI;
  if (typeof module !== "undefined" && module.exports) module.exports = EleSubUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
