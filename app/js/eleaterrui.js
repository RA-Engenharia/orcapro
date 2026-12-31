/*RA:1a3da33d811f8018bde8b462bc9fb2b8:437ca8c4d005f1f2fa9b610d93b60df1*/
(function (a) {
"use strict";
var b = "Os cálculos elétricos fazem parte do NativBIM Elétrica & Dados: a disciplina não está liberada nesta conta.";
function c() { return a.EleAterr; }
function d() { return a.EleAterrDesenho; }
function e(t) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(t); else if (a.UI && a.UI.toast) a.UI.toast(t); } catch (u) { } }
function f() { try { var t = a.BimDisciplinas; return !(t && typeof t.trancada === "function" && t.trancada("eletrica")); } catch (u) { return true; } }
function g(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function h(t) { return t == null || !isFinite(t) ? "-" : (Math.round(t * 100) / 100).toFixed(2).replace(".", ","); }
function i(t, u) { if (t && t.ok && a.NativCalc) t.assinatura = a.NativCalc.assinatura(u); return t; }
function j(t) { return '<div class="nc-destaques">' + t.map(function (u) { return "<div><b>" + g(u[1]) + "</b><span>" + g(u[0]) + "</span></div>"; }).join("") + "</div>"; }
function k(t, u, v, w, x, y) { var z = { k: t, rotulo: u, tipo: v, padrao: w, grupo: x }; for (var A in y || {}) z[A] = y[A]; return z; }
var l = ["IEEE Std 80 (Sverak; Thapar–Gerez), solo uniforme", "ABNT NBR 15751 (aterramento de subestações) e NBR 5419 — conferir limites e requisitos construtivos", "Método de Wenner (NBR 7117) para a resistividade"];
var m = [
k("medicoes", "Medições de Wenner (a em m, R em Ω)", "txt", "", "Solo", { ph: "a=2 R=35; a=4 R=18; a=8 R=9" }),
k("rho", "ou resistividade já estudada", "num", "", "Solo", { un: "Ω·m" }),
k("rhos", "Resistividade da camada superficial (brita)", "num", "3000", "Solo", { un: "Ω·m" }), k("hs", "Espessura da camada superficial", "num", "0,1", "Solo", { un: "m" }),
k("Lx", "Comprimento da malha", "num", "", "Malha", { un: "m" }), k("Ly", "Largura da malha", "num", "", "Malha", { un: "m" }),
k("D", "Espaçamento entre condutores", "num", "3", "Malha", { un: "m" }), k("h", "Profundidade", "num", "0,5", "Malha", { un: "m" }),
k("secao", "Seção do cabo de cobre nu", "sel", "50", "Malha", { un: "mm²", opcoes: [["25", "25"], ["35", "35"], ["50", "50"], ["70", "70"], ["95", "95"], ["120", "120"], ["150", "150"]] }),
k("nH", "Número de hastes", "num", "4", "Malha"), k("Lr", "Comprimento de cada haste", "num", "2,4", "Malha", { un: "m" }),
k("hastesPerimetro", "Hastes nos cantos e no perímetro", "check", true, "Malha"),
k("conexao", "Conexões", "sel", "exotermica", "Malha", { opcoes: [["exotermica", "Solda exotérmica"], ["brasagem", "Brasagem"], ["compressao", "Conector de pressão"]] })];
var n = [
k("If", "Corrente de falta fase-terra na média (3I0)", "num", "", "Falta", { un: "A", ajuda: "dado da concessionária" }),
k("ts", "Tempo de eliminação da falta", "num", "0,5", "Falta", { un: "s" }), k("XR", "Relação X/R no ponto", "num", "10", "Falta"),
k("Sf", "Fração da corrente que passa pela malha", "num", "1", "Falta", { ajuda: "1 = toda (lado conservador)" }),
k("peso", "Pessoa de referência", "sel", "50", "Segurança", { opcoes: [["50", "50 kg (acesso público)"], ["70", "70 kg (área restrita)"]] }),
k("rgMax", "Resistência máxima exigida (opcional)", "num", "", "Segurança", { un: "Ω" })];
function o(t) { return [{ titulo: "Malha e tensão de toque", svg: d().planta(t) }, { titulo: "Tensões", svg: d().barras(t) }]; }
var p = {
id: "ele-aterramento", chave: "raerp:eletrica:", titulo: "Malha de aterramento da subestação", dados: m, cargas: n,
entrada: function (t) { var u = {}; Object.keys(t).forEach(function (v) { u[v] = t[v]; }); return u; },
calcular: function (t) { return i(c().calcular(t), t); },
resumo: function (t) { return j([["Resistência", h(t.Rg) + " Ω"], ["Elevação da malha (GPR)", Math.round(t.GPR) + " V"], ["Toque na malha / tolerável", Math.round(t.Em) + " / " + Math.round(t.Etoque) + " V"], ["Passo / tolerável", Math.round(t.Es) + " / " + Math.round(t.Epasso) + " V"]]); },
opcoes3d: [["solo", "Superfície", true]], legenda3d: function () { return '<p class="nc-nota">Cabos de cobre e hastes enterrados; a superfície sobe e muda de cor (verde → vermelho) conforme a tensão de toque chega ao tolerável.</p>'; },
cena: function (t) { return d().cena(t); }, figuras: o,
docsTexto: "Memorial com solo, falta, resistência, tensões de toque e passo, condutor e desenhos.",
memorial: function (t) {
return { titulo: "Malha de aterramento " + h(t.Lx) + " × " + h(t.Ly) + " m", secoes: [], figuras: o(t), tituloQuantidades: "Materiais",
quantitativos: [["Cabo de cobre nu " + t.secao + " mm²", Math.round(t.Lc) + " m (sem perdas e sem rabichos)"], ["Hastes " + h(t.Lr) + " m", String(t.nH)], ["Camada superficial", h((t.Lx + 2) * (t.Ly + 2) * Number(String(t.e.hs).replace(",", "."))) + " m³ (área da malha + 1 m de cada lado)"]], fontes: l };
}
};
function q() { if (!f()) { e(b); return null; } return a.NativCalcUI ? a.NativCalcUI.abrir(p) : null; }
function r(t) {
var u = a.BimRibbon; if (!u || !t || !a.EleAterr) return false;
u.acrescentar("instalacoes", "Instalações", "Força e média tensão", [
{ id: "ele-aterramento", rotulo: "Malha de\naterramento", icone: "raio", grande: true, dica: "Malha de aterramento pela IEEE 80: resistência, tensões de toque e passo, condutor, mapa na superfície, 3D e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
t["ele-aterramento"] = function () { q(); return true; };
return true;
}
var s = { registrar: r, abrir: q, ATERR: p, liberada: f };
a.EleAterrUI = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
