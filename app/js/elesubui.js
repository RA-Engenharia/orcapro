/*RA:279b22e7d4e2bef6d2e43b39d35c6d76:1e625b9dbbad51cf1e2f02b700594828*/
(function (a) {
"use strict";
var b = "Os cálculos elétricos fazem parte do NativBIM Elétrica & Dados: a disciplina não está liberada nesta conta.";
function c() { return a.EleSub; }
function d() { return a.EleSubDesenho; }
function e(y) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(y); else if (a.UI && a.UI.toast) a.UI.toast(y); } catch (z) { } }
function f() { try { var y = a.BimDisciplinas; return !(y && typeof y.trancada === "function" && y.trancada("eletrica")); } catch (z) { return true; } }
function g(y) { return String(y == null ? "" : y).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function h(y) { return y == null || !isFinite(y) ? "-" : (Math.round(y * 100) / 100).toFixed(2).replace(".", ","); }
function i(y, z) { if (y && y.ok && a.NativCalc) y.assinatura = a.NativCalc.assinatura(z); return y; }
function j(y) { return '<div class="nc-destaques">' + y.map(function (z) { return "<div><b>" + g(z[1]) + "</b><span>" + g(z[0]) + "</span></div>"; }).join("") + "</div>"; }
var k = ["ABNT NBR 14039 (média tensão, 1 a 36,2 kV) — requisito de proteção geral lido em artigo técnico; conferir a edição vigente", "IEC 60255 (curvas de tempo inverso)", "IEEE C57.109 (suportabilidade do transformador)", "Celesc E-313.0019 (impedância e perdas de referência até 300 kVA)", "Norma da concessionária local (atendimento em tensão primária)"];
var l = [["MI", "Muito inversa"], ["NI", "Normal inversa"], ["EI", "Extremamente inversa"], ["TL", "Tempo longo inversa"]];
var m = [["abrigada", "Cabine abrigada"], ["poste", "Transformador no poste"], ["pedestal", "Ao tempo (pedestal cercado)"]];
var n = [["auto", "Automática pela potência"], ["fusivel", "Chave com fusível (até 300 kVA)"], ["disjuntor", "Disjuntor com relé"]];
var o = [["auto", "Escolher pelo cálculo"], ["15", "15"], ["30", "30"], ["45", "45"], ["75", "75"], ["112.5", "112,5"], ["150", "150"], ["225", "225"], ["300", "300"], ["500", "500"], ["750", "750"], ["1000", "1000"], ["1500", "1500"], ["2000", "2000"], ["2500", "2500"]];
function p(y) { return y.protecao !== "fusivel"; }
function q(y, z, A, B, C, D) { var E = { k: y, rotulo: z, tipo: A, padrao: B, grupo: C }; for (var F in D || {}) E[F] = D[F]; return E; }
var r = [
q("dem", "Demanda prevista", "num", "", "Carga", { un: "kW" }), q("fp", "Fator de potência", "num", "0,92", "Carga"), q("crescimento", "Reserva para crescimento", "num", "20", "Carga", { un: "%" }),
q("carregMax", "Carregamento máximo do transformador", "num", "100", "Carga", { un: "%" }),
q("V1", "Tensão de média", "sel", "13.8", "Transformador", { un: "kV", opcoes: [["13.8", "13,8"], ["13.2", "13,2"], ["11.4", "11,4"], ["23.1", "23,1"], ["34.5", "34,5"]] }),
q("V2", "Tensão de baixa (linha)", "sel", "380", "Transformador", { un: "V", opcoes: [["380", "380 / 220"], ["220", "220 / 127"], ["440", "440 / 254"]] }),
q("trafoKVA", "Potência do transformador", "sel", "auto", "Transformador", { un: "kVA", opcoes: o }),
q("z", "Impedância Z (vazio = tabela até 300 kVA)", "num", "", "Transformador", { un: "%" }), q("perdas", "Perdas totais (vazio = tabela)", "num", "", "Transformador", { un: "W" }),
q("tipo", "Tipo de subestação", "sel", "abrigada", "Transformador", { opcoes: m }),
q("Scc", "Potência de curto-circuito no ponto de entrega", "num", "", "Concessionária", { un: "MVA", ajuda: "dado da concessionária" }),
q("Icc0", "Curto fase-terra mínimo na média", "num", "", "Concessionária", { un: "A", ajuda: "dado da concessionária; confere o 50N/51N" }),
q("concIp", "Relé a montante: partida", "num", "", "Concessionária", { un: "A" }), q("concTms", "Relé a montante: TMS", "num", "", "Concessionária"), q("concCurva", "Relé a montante: curva", "sel", "MI", "Concessionária", { opcoes: l }),
q("ventH", "Desnível entre as aberturas de ventilação", "num", "1,5", "Cabine", { un: "m" })];
var s = [
q("protecao", "Proteção geral", "sel", "auto", "Proteção", { opcoes: n }),
q("curva", "Curva 51", "sel", "MI", "Fase (50/51)", { opcoes: l, se: p }), q("ip51", "Partida 51 (vazio = 1,25 × In)", "num", "", "Fase (50/51)", { un: "A", se: p }),
q("tms", "TMS 51 (vazio = sugerido)", "num", "", "Fase (50/51)", { se: p }), q("i50", "Instantâneo 50 (vazio = sugerido)", "num", "", "Fase (50/51)", { un: "A", se: p }),
q("curvaN", "Curva 51N", "sel", "MI", "Neutro (50N/51N)", { opcoes: l, se: p }), q("ip51n", "Partida 51N", "num", "", "Neutro (50N/51N)", { un: "A", se: p }),
q("tmsn", "TMS 51N", "num", "0,1", "Neutro (50N/51N)", { se: p }), q("i50n", "Instantâneo 50N", "num", "", "Neutro (50N/51N)", { un: "A", se: p }),
q("inrushK", "Magnetização (× In)", "num", "10", "Transformador em energização", { ajuda: "usual de 8 a 12" }), q("inrushT", "Duração", "num", "0,1", "Transformador em energização", { un: "s" }),
q("tcPrim", "TC: corrente primária (vazio = escolher)", "num", "", "TC e cabos", { un: "A", se: p }),
q("cabo", "Cabo de média: seção", "num", "", "TC e cabos", { un: "mm²" }), q("caboMat", "Condutor", "sel", "Cu", "TC e cabos", { opcoes: [["Cu", "Cobre XLPE/EPR"], ["Al", "Alumínio XLPE/EPR"]] }),
q("caboIz", "Capacidade de condução do cabo (catálogo)", "num", "", "TC e cabos", { un: "A" }), q("tCabo", "Tempo de eliminação da falta", "num", "0,5", "TC e cabos", { un: "s" }),
q("icnBT", "Capacidade de interrupção do disjuntor geral BT", "num", "", "TC e cabos", { un: "kA" })];
function t(y) {
var z = [{ titulo: "Diagrama unifilar", svg: d().unifilar(y) }];
z.push({ titulo: "Coordenograma", svg: d().coordenograma(y) });
return z;
}
var u = {
id: "ele-subestacao", chave: "raerp:eletrica:", titulo: "Subestação e proteção de média tensão", dados: r, cargas: s,
entrada: function (y) { var z = {}; Object.keys(y).forEach(function (A) { z[A] = y[A]; }); return z; },
calcular: function (y) { return i(c().calcular(y), y); },
resumo: function (y) {
var z = [["Transformador", y.S + " kVA"], ["Corrente na média", h(y.I1) + " A"], ["Curto na baixa", h(y.Icc2 / 1000) + " kA"], ["Proteção", y.protecao === "disjuntor" ? "Disjuntor + relé" : "Chave com fusível"]];
if (y.ajustes) z.push(["51 / 50", h(y.ajustes.ip51) + " A · TMS " + h(y.ajustes.tms) + " / " + Math.round(y.ajustes.i50) + " A"]);
return j(z);
},
opcoes3d: [], legenda3d: function (y) { return '<p class="nc-nota">' + (y.tipo === "poste" ? "Transformador no poste com chaves-fusíveis." : "Cabine em corte: cubículos de média, transformador, QGBT e terra.") + " Fases em vermelho, preto e roxo; terra em verde. Dimensões ilustrativas: o arranjo final segue a norma da concessionária.</p>"; },
cena: function (y) { return d().cena(y); }, figuras: t,
docsTexto: "Memorial com transformador, curtos, ajustes de proteção, coordenograma, unifilar e ventilação.",
memorial: function (y) {
var z = [["Transformador", y.S + " kVA, Z " + h(y.z) + " %"], ["Disjuntor geral BT", (y.InBT || "?") + " A"]];
if (y.ajustes) z.push(["TC", y.tc && y.tc.prim ? y.tc.prim + "/5 A" : "-"]);
if (y.vent) z.push(["Ventilação", "entrada " + h(y.vent.entrada) + " m², saída " + h(y.vent.saida) + " m²"]);
return { titulo: "Subestação " + y.S + " kVA — " + h(y.V1) + " kV", secoes: [], figuras: t(y), tituloQuantidades: "Equipamentos principais", quantitativos: z, fontes: k };
}
};
function v() { if (!f()) { e(b); return null; } return a.NativCalcUI ? a.NativCalcUI.abrir(u) : null; }
function w(y) {
var z = a.BimRibbon; if (!z || !y || !a.EleSub) return false;
z.acrescentar("instalacoes", "Instalações", "Força e média tensão", [
{ id: "ele-subestacao", rotulo: "Subestação\nMT", icone: "raio", grande: true, dica: "Subestação de média tensão: transformador, curtos, proteção 50/51 e 50N/51N com coordenograma, TC, cabo, disjuntor de baixa, ventilação, unifilar, 3D e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
y["ele-subestacao"] = function () { v(); return true; };
return true;
}
var x = { registrar: w, abrir: v, SUB: u, liberada: f };
a.EleSubUI = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
