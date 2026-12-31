/*RA:35bc4d8157d4e2df9bba8e863b207e64:42bba8fb36e45757316a5961ebf2a076*/
(function (a) {
"use strict";
var b = "raerp:eletrica:";
var c = "Os cálculos elétricos fazem parte do NativBIM Elétrica & Dados: a disciplina não está liberada nesta conta.";
function d() { return a.EleAlim; }
function e() { return a.EleAlimDesenho; }
function f(O) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(O); else if (a.UI && a.UI.toast) a.UI.toast(O); } catch (P) { } }
function g() { try { var O = a.BimDisciplinas; return !(O && typeof O.trancada === "function" && O.trancada("eletrica")); } catch (P) { return true; } }
function h(O) { return String(O == null ? "" : O).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function i(O) { return O == null || !isFinite(O) ? "-" : (Math.round(O * 100) / 100).toFixed(2).replace(".", ","); }
function j(O, P) { if (O && O.ok && a.NativCalc) O.assinatura = a.NativCalc.assinatura(P); return O; }
function k(O) { return '<div class="nc-destaques">' + O.map(function (P) { return "<div><b>" + h(P[1]) + "</b><span>" + h(P[0]) + "</span></div>"; }).join("") + "</div>"; }
var l = '<p class="nc-nota">Cor do disjuntor e do cabo de saída: verde atende, laranja atende com ressalva ou pendência, vermelho não atende. Fases em vermelho, preto e roxo; neutro azul; terra verde.</p>';
var m = ["ABNT NBR 5410:2004 (versão corrigida de 2008): Tabelas 33, 36, 38, 40, 42, 47 e 58; itens 5.3.4.1, 5.3.5.5, 6.2.7", "IEC 60228 (resistência dos condutores, por tabela de fabricante)", "NBR NM 60898 (faixas magnéticas B, C e D)"];
var n = [["3FN", "Trifásico com neutro (3F+N)"], ["3F", "Trifásico sem neutro (3F)"], ["FF", "Bifásico (2F)"], ["FN", "Monofásico (F+N)"]];
var o = [["forca", "Força / tomadas"], ["luz", "Iluminação"], ["motor", "Motor"], ["alimentador", "Alimentador de quadro"]];
var p = [["kW", "kW"], ["cv", "cv (motor)"], ["kVA", "kVA"], ["A", "A"]];
var q = [["B", "B (3 a 5 × In)"], ["C", "C (5 a 10 × In)"], ["D", "D (10 a 20 × In)"]];
var r = [["propria", "Transformador próprio (7 % de queda total)"], ["publica", "Rede pública (5 % de queda total)"]];
var s = [["nao", "Até 15 %"], ["h15", "De 15 a 33 % (neutro carregado)"], ["h33", "Acima de 33 %"]];
function t() { var O = d() ? d().METODOS : {}; return Object.keys(O).map(function (P) { return [P, O[P]]; }); }
function u(O) { return O.uso === "motor"; }
var v = [
{ k: "uso", rotulo: "Uso", tipo: "sel", opcoes: o, padrao: "forca", grupo: "Carga" },
{ k: "pot", rotulo: "Potência (motor: no eixo)", tipo: "num", padrao: "", grupo: "Carga" },
{ k: "potUn", rotulo: "Unidade", tipo: "sel", opcoes: p, padrao: "kW", grupo: "Carga" },
{ k: "fp", rotulo: "Fator de potência", tipo: "num", padrao: "0,92", grupo: "Carga" },
{ k: "rend", rotulo: "Rendimento do motor", tipo: "num", padrao: "0,9", grupo: "Carga", se: u },
{ k: "ipIn", rotulo: "Corrente de partida Ip/In", tipo: "num", padrao: "7", grupo: "Carga", se: u, ajuda: "da placa do motor; com soft-starter ou inversor use o valor do equipamento" },
{ k: "fd", rotulo: "Fator de demanda", tipo: "num", padrao: "1", grupo: "Carga" }];
var w = [
{ k: "sistema", rotulo: "Sistema", tipo: "sel", opcoes: n, padrao: "3FN", grupo: "Circuito" },
{ k: "V", rotulo: "Tensão", un: "V", tipo: "num", padrao: "220", grupo: "Circuito", ajuda: "trifásico e bifásico: tensão de linha; monofásico: fase-neutro" },
{ k: "ref", rotulo: "Método de instalação", tipo: "sel", opcoes: t, padrao: "B1", grupo: "Circuito" },
{ k: "temp", rotulo: "Temperatura ambiente (enterrado: do solo)", un: "°C", tipo: "num", padrao: "30", grupo: "Circuito" },
{ k: "harm", rotulo: "Terceira harmônica na corrente", tipo: "sel", opcoes: s, padrao: "nao", grupo: "Circuito", se: function (O) { return O.sistema === "3FN"; }, ajuda: "LED, informática e inversores aumentam" },
{ k: "nAgrup", rotulo: "Circuitos no mesmo eletroduto/bandeja", tipo: "num", padrao: "1", grupo: "Circuito" },
{ k: "L", rotulo: "Comprimento", un: "m", tipo: "num", padrao: "20", grupo: "Circuito" },
{ k: "quedaMax", rotulo: "Queda máxima neste trecho", un: "%", tipo: "num", padrao: "4", grupo: "Queda de tensão" },
{ k: "quedaMontante", rotulo: "Queda já existente a montante", un: "%", tipo: "num", padrao: "0", grupo: "Queda de tensão" },
{ k: "origem", rotulo: "Alimentação da instalação", tipo: "sel", opcoes: r, padrao: "propria", grupo: "Queda de tensão" },
{ k: "iccOrig", rotulo: "Curto-circuito na origem do circuito", un: "kA", tipo: "num", padrao: "", grupo: "Curto-circuito e proteção" },
{ k: "icn", rotulo: "Capacidade de interrupção do disjuntor", un: "kA", tipo: "num", padrao: "", grupo: "Curto-circuito e proteção" },
{ k: "curva", rotulo: "Curva do disjuntor", tipo: "sel", opcoes: q, padrao: "C", grupo: "Curto-circuito e proteção" },
{ k: "i2t", rotulo: "Energia passante do disjuntor no curto", un: "A²s", tipo: "num", padrao: "", grupo: "Curto-circuito e proteção", ajuda: "I²t do catálogo" },
{ k: "tTermico", rotulo: "Tempo de atuação (só fusível ou retardo)", un: "s", tipo: "num", padrao: "", grupo: "Curto-circuito e proteção", ajuda: "a partir de 0,1 s; vazio para disparo instantâneo" },
{ k: "secao", rotulo: "Forçar seção (vazio = o programa escolhe)", un: "mm²", tipo: "num", padrao: "", grupo: "Curto-circuito e proteção" }];
function x(O, P, Q, R, S) {
return { titulo: O, secoes: R || [], figuras: Q, tituloQuantidades: "Resumo", quantitativos: S, fontes: m };
}
function y(O) { return [{ titulo: "Diagrama unifilar", svg: e().unifilar(O) }, { titulo: "Curva tempo × corrente", svg: e().curva(O) }]; }
var z = {
id: "ele-alim", chave: b, titulo: "Circuito ou alimentador (baixa tensão)", dados: w, cargas: v,
entrada: function (O) { var P = {}; Object.keys(O).forEach(function (Q) { P[Q] = O[Q]; }); return P; },
calcular: function (O) { return j(d().calcular(O), O); },
resumo: function (O) { return k([["Cabos", O.condutores], ["Disjuntor", O.In + " A"], ["Corrente de projeto", i(O.Ib) + " A"], ["Queda no trecho", i(O.dv) + " %"]]); },
opcoes3d: [], legenda3d: function () { return l; },
cena: function (O) { return e().cena(O); }, figuras: y,
docsTexto: "Memorial com premissas, verificações (norma e item), unifilar e curva do disjuntor com o cabo.",
memorial: function (O) { return x("Circuito " + O.condutores, O, y(O), [], [["Cabos", O.condutores], ["Disjuntor", O.In + " A curva " + O.e.curva], ["Capacidade corrigida", i(O.izc) + " A"], ["Queda acumulada", i(O.dvTotal) + " %"]]); }
};
function A(O) { try { var P = JSON.parse(O || "[]"); return Object.prototype.toString.call(P) === "[object Array]" ? P : []; } catch (Q) { return []; } }
var B = [];
var C = ["uso", "pot", "potUn", "fp", "rend", "ipIn", "fd", "sistema", "L", "ref", "temp", "nAgrup", "curva", "icn"];
function D(O, P, Q, R, S) { var T = { k: O, rotulo: P, tipo: Q, padrao: R, grupo: "Circuito a acrescentar" }; for (var U in S || {}) T[U] = S[U]; return T; }
var E = [
{ k: "remover", rotulo: "Circuitos na lista", tipo: "sel", padrao: "", grupo: "Lista do quadro", se: function (O) { B = A(O.lista); return true; },
opcoes: function () { return B.length ? B.map(function (O, P) { return [String(P), (P + 1) + ". " + O.nome + " — " + O.pot + " " + O.potUn + " " + O.sistema + ", " + O.L + " m"]; }) : [["", "nenhum circuito ainda"]]; } },
{ k: "lista", rotulo: "lista", tipo: "txt", padrao: "", se: function () { return false; } },
D("nome", "Nome", "txt", ""), D("uso", "Uso", "sel", "forca", { opcoes: o }), D("sistema", "Sistema", "sel", "3FN", { opcoes: n }),
D("pot", "Potência", "num", ""), D("potUn", "Unidade", "sel", "kW", { opcoes: p }), D("fp", "Fator de potência", "num", "0,92"),
D("rend", "Rendimento do motor", "num", "0,9", { se: u }), D("ipIn", "Ip/In", "num", "7", { se: u }), D("fd", "Fator de demanda", "num", "1"),
D("L", "Comprimento", "num", "20", { un: "m" }), D("ref", "Método", "sel", "B1", { opcoes: t }), D("temp", "Temperatura", "num", "30", { un: "°C" }),
D("nAgrup", "Circuitos agrupados", "num", "1"), D("curva", "Curva", "sel", "C", { opcoes: q }), D("icn", "Capacidade de interrupção", "num", "", { un: "kA" })];
var F = [
{ k: "V", rotulo: "Tensão de linha", un: "V", tipo: "num", padrao: "220", grupo: "Quadro" },
{ k: "origem", rotulo: "Alimentação", tipo: "sel", opcoes: r, padrao: "propria", grupo: "Quadro" },
{ k: "iccOrig", rotulo: "Curto-circuito na origem do alimentador", un: "kA", tipo: "num", padrao: "", grupo: "Quadro" },
{ k: "fdGeral", rotulo: "Fator de demanda geral do quadro", tipo: "num", padrao: "1", grupo: "Quadro" },
{ k: "aL", rotulo: "Comprimento do alimentador", un: "m", tipo: "num", padrao: "30", grupo: "Alimentador do quadro" },
{ k: "aref", rotulo: "Método de instalação", tipo: "sel", opcoes: t, padrao: "B1", grupo: "Alimentador do quadro" },
{ k: "atemp", rotulo: "Temperatura", un: "°C", tipo: "num", padrao: "30", grupo: "Alimentador do quadro" },
{ k: "aharm", rotulo: "Terceira harmônica na corrente", tipo: "sel", opcoes: s, padrao: "nao", grupo: "Alimentador do quadro", ajuda: "LED, informática e inversores aumentam" },
{ k: "aquedaMax", rotulo: "Queda máxima no alimentador", un: "%", tipo: "num", padrao: "2", grupo: "Alimentador do quadro" },
{ k: "aicn", rotulo: "Capacidade de interrupção do geral", un: "kA", tipo: "num", padrao: "", grupo: "Alimentador do quadro" },
{ k: "ai2t", rotulo: "Energia passante do geral no curto", un: "A²s", tipo: "num", padrao: "", grupo: "Alimentador do quadro", ajuda: "I²t do catálogo" },
{ k: "i2t", rotulo: "Energia passante dos disjuntores dos circuitos", un: "A²s", tipo: "num", padrao: "", grupo: "Quadro", ajuda: "I²t do catálogo" }];
var G = {
id: "ele-quadro-alim", chave: b, titulo: "Quadro de cargas com alimentadores", dados: F, cargas: E,
acoesCargas: [
{ rotulo: "Acrescentar à lista", fn: function (O) {
var P = { nome: String(O.nome || "").trim() }; C.forEach(function (T) { P[T] = O[T]; });
var Q = A(O.lista); if (!P.nome) P.nome = "Circuito " + (Q.length + 1);
P.V = ""; var R = {}; Object.keys(P).forEach(function (T) { R[T] = P[T]; }); R.V = P.sistema === "FN" ? 127 : 220;
var S = d().calcular(R);
if (!S.ok) return { erro: S.motivo };
Q.push(P); return { valores: { lista: JSON.stringify(Q), nome: "", pot: "" }, msg: P.nome + " entrou na lista (" + Q.length + " circuitos)." };
} },
{ rotulo: "Tirar o escolhido", fn: function (O) { var P = A(O.lista), Q = Number(O.remover); if (O.remover === "" || !(Q >= 0 && Q < P.length)) Q = 0; if (!P.length) return { erro: "A lista está vazia." }; var R = P.splice(Q, 1)[0]; return { valores: { lista: JSON.stringify(P), remover: "" }, msg: R.nome + " saiu da lista." }; } }],
entrada: function (O) {
return { V: O.V, origem: O.origem, iccOrig: O.iccOrig, fdGeral: O.fdGeral, i2t: O.i2t, alim: { L: O.aL, ref: O.aref, temp: O.atemp, harm: O.aharm, quedaMax: O.aquedaMax, icn: O.aicn, i2t: O.ai2t },
itens: A(O.lista).map(function (P) { var Q = {}; Object.keys(P).forEach(function (R) { if (R !== "V") Q[R] = P[R]; }); return Q; }) };
},
calcular: function (O) { return j(d().quadro(O), O); },
resumo: function (O) {
return k([["Demanda do alimentador", i(O.demanda_kVA) + " kVA"], ["Alimentador", O.alimentador.condutores], ["Disjuntor geral", O.alimentador.In + " A"], ["Curto no quadro", O.iccQuadro == null ? "não informado" : i(O.iccQuadro) + " kA"]]) +
'<table class="nc-tab"><thead><tr><th>Circuito</th><th>Cabos</th><th>Disj.</th><th>ΔV total</th></tr></thead><tbody>' + O.itens.map(function (P) { return P.r.ok ? "<tr><td>" + h(P.nome) + " <small>" + h(P.fases) + "</small></td><td>" + h(P.r.condutores) + "</td><td>" + P.r.In + " A</td><td>" + i(P.r.dvTotal) + " %</td></tr>" : "<tr><td>" + h(P.nome) + '</td><td colspan="3">' + h(P.r.motivo) + "</td></tr>"; }).join("") + "</tbody></table>";
},
opcoes3d: [], legenda3d: function () { return l; },
cena: function (O) { return e().cena(O); }, figuras: function (O) { return [{ titulo: "Diagrama unifilar", svg: e().unifilar(O) }]; },
docsTexto: "Memorial com a tabela de cargas, verificações do alimentador e de cada circuito e o unifilar.",
memorial: function (O) {
var P = '<table class="t"><thead><tr><th>Circuito</th><th>Fases</th><th>Carga (kVA)</th><th>Cabos</th><th>Disjuntor</th><th>ΔV total (%)</th></tr></thead><tbody>' +
O.itens.map(function (Q) { return "<tr><td>" + h(Q.nome) + "</td><td>" + h(Q.fases) + "</td><td>" + (Q.r.ok ? i(Q.r.S_kVA) : "-") + "</td><td>" + h(Q.r.ok ? Q.r.condutores : Q.r.motivo) + "</td><td>" + (Q.r.ok ? Q.r.In + " A " + Q.r.e.curva : "-") + "</td><td>" + (Q.r.ok ? i(Q.r.dvTotal) : "-") + "</td></tr>"; }).join("") + "</tbody></table>";
return x("Quadro de cargas com alimentadores", O, [{ titulo: "Diagrama unifilar", svg: e().unifilar(O) }], [{ titulo: "Quadro de cargas", html: P }], [["Demanda", i(O.demanda_kVA) + " kVA"], ["Alimentador", O.alimentador.condutores + " — " + O.alimentador.In + " A"]]);
}
};
function H() { var O = a.BIM, P = a.BimEdit; if (!O || !O.editarOps || !P) return null; try { return P.aplicar(O.editarOps()); } catch (Q) { return null; } }
function I() {
var O = H(), P = a.EleCircuitos, Q = a.BIM; if (!P) return { ok: false, motivo: "Motor de circuitos não carregado." };
if (!O) return { ok: false, motivo: "Abra o projeto no 3D do BIM." };
var R = Q && Q.familiaAvaliar ? function (T, U, V) { return Q.familiaAvaliar(T, U, V); } : null;
var S = ""; try { S = String((a.Gestao && a.Gestao._bimSel) || ""); } catch (T) { S = ""; }
try { return P.analisar({ estado: O, avaliarFam: R, criterios: P.criteriosGravados ? P.criteriosGravados(S) : {} }); }
catch (T) { return { ok: false, motivo: "Não consegui analisar os circuitos do modelo: " + (T && T.message || T) }; }
}
var J = {
id: "ele-curto", chave: b, titulo: "Curto-circuito do quadro do modelo", abas: ["dados", "resultados", "simulacao", "docs"],
dados: [
{ k: "iccEntrada", rotulo: "Curto-circuito no ponto de entrega", un: "kA", tipo: "num", padrao: "", grupo: "Rede", ajuda: "a concessionária informa" },
{ k: "icnGeral", rotulo: "Capacidade de interrupção do disjuntor geral", un: "kA", tipo: "num", padrao: "", grupo: "Disjuntores" },
{ k: "icn", rotulo: "Capacidade de interrupção dos circuitos", un: "kA", tipo: "num", padrao: "3", grupo: "Disjuntores" },
{ k: "curva", rotulo: "Curva dos disjuntores dos circuitos", tipo: "sel", opcoes: q, padrao: "C", grupo: "Disjuntores" },
{ k: "i2tGeral", rotulo: "Energia passante do geral no curto", un: "A²s", tipo: "num", padrao: "", grupo: "Disjuntores", ajuda: "I²t do catálogo" },
{ k: "i2t", rotulo: "Energia passante dos circuitos no curto", un: "A²s", tipo: "num", padrao: "", grupo: "Disjuntores", ajuda: "I²t do catálogo" },
{ k: "tTermico", rotulo: "Tempo de atuação (só fusível ou retardo)", un: "s", tipo: "num", padrao: "", grupo: "Disjuntores", ajuda: "a partir de 0,1 s; vazio para disparo instantâneo" }], cargas: [],
entrada: function (O) { var P = {}; Object.keys(O).forEach(function (Q) { P[Q] = O[Q]; }); return P; },
calcular: function (O) { var P = { analise: I() }; Object.keys(O).forEach(function (Q) { P[Q] = O[Q]; }); return j(d().conferirModelo(P), O); },
resumo: function (O) { return k([["Curto no quadro", i(O.iccQuadro) + " kA"], ["Circuitos conferidos", String(O.linhas.length)], ["Sem disparo magnético no fim", String(O.linhas.filter(function (P) { return !P.ok; }).length)]]); },
opcoes3d: [], legenda3d: function () { return l; },
cena: function (O) {
return e().cena({ itens: O.linhas.map(function (P) { return { nome: P.id + " " + P.nome, r: { ok: true, e: { sistema: "FN" }, secao: P.secao, nCabos: 1, cor: P.ok ? "#1f9d55" : "#e67e22" } }; }), alimentador: { secao: 16, cor: "#34495e" } });
},
memorial: function (O) {
var P = '<table class="t"><thead><tr><th>Circuito</th><th>Seção</th><th>Disjuntor</th><th>Comprimento (m)</th><th>Icc mín. no fim (A)</th></tr></thead><tbody>' + O.linhas.map(function (Q) { return "<tr><td>" + h(Q.id + " " + Q.nome) + "</td><td>" + Q.secao + " mm²</td><td>" + Q.In + " A " + O.curva + "</td><td>" + i(Q.L) + "</td><td>" + Math.round(Q.iccMin * 1000) + "</td></tr>"; }).join("") + "</tbody></table>";
return x("Curto-circuito dos circuitos", O, [], [{ titulo: "Circuitos", html: P }], [["Curto no quadro", i(O.iccQuadro) + " kA"]]);
}
};
var K = {
id: "ele-capacitor", chave: b, titulo: "Correção do fator de potência", abas: ["dados", "resultados", "detalhe", "docs"],
dados: [
{ k: "P", rotulo: "Potência ativa", un: "kW", tipo: "num", padrao: "", grupo: "Instalação" },
{ k: "fp1", rotulo: "Fator de potência atual", tipo: "num", padrao: "", grupo: "Instalação", ajuda: "da conta de energia ou medição" },
{ k: "fpAlvo", rotulo: "Fator de potência desejado", tipo: "num", padrao: "0,95", grupo: "Instalação" },
{ k: "V", rotulo: "Tensão de linha", un: "V", tipo: "num", padrao: "380", grupo: "Instalação" },
{ k: "trafo", rotulo: "Transformador", un: "kVA", tipo: "num", padrao: "", grupo: "Ressonância" },
{ k: "z", rotulo: "Impedância do transformador", un: "%", tipo: "num", padrao: "", grupo: "Ressonância" }], cargas: [],
entrada: function (O) { var P = {}; Object.keys(O).forEach(function (Q) { P[Q] = O[Q]; }); return P; },
calcular: function (O) { return j(d().capacitor(O), O); },
resumo: function (O) { return k([["Banco", O.banco + " kvar"], ["fp obtido", i(O.fpFinal)], ["Corrente do banco", i(O.Ic) + " A"], ["Ordem de ressonância", O.ressonancia == null ? "-" : i(O.ressonancia)]]); },
figuras: function (O) { return [{ titulo: "Triângulo de potências", svg: e().triangulo(O) }]; },
memorial: function (O) { return x("Correção do fator de potência", O, [{ titulo: "Triângulo de potências", svg: e().triangulo(O) }], [], [["Banco", O.banco + " kvar"], ["Disjuntor", O.In ? O.In + " A" : "-"]]); }
};
function L(O) {
if (!g()) { f(c); return null; }
return a.NativCalcUI ? a.NativCalcUI.abrir(O) : null;
}
function M(O) {
var P = a.BimRibbon; if (!P || !O || !a.EleAlim) return false;
P.acrescentar("instalacoes", "Instalações", "Força e média tensão", [
{ id: "ele-alim", rotulo: "Circuito e\nalimentador", icone: "calculadora", grande: true, dica: "Dimensiona um circuito ou alimentador de baixa tensão (comércio, indústria, motor): seção, disjuntor, queda de tensão, curto-circuito, cabos em paralelo, unifilar, curva e memorial." },
{ id: "ele-quadro-alim", rotulo: "Quadro de\ncargas", icone: "quadro-eletrico", grande: true, dica: "Quadro com vários alimentadores: divide as fases, dimensiona cada circuito e o alimentador, soma a queda de tensão e leva o curto-circuito até o quadro, com unifilar, 3D e memorial." },
{ id: "ele-curto", rotulo: "Curto-circuito\ndo quadro", icone: "raio", grande: true, dica: "Confere os circuitos já dimensionados no modelo: capacidade de interrupção dos disjuntores, seção para o curto e disparo magnético no fim de cada circuito." },
{ id: "ele-capacitor", rotulo: "Fator de\npotência", icone: "calculadora", grande: true, dica: "Banco de capacitores: potência reativa, banco comercial, proteção e ressonância com o transformador." }]);
O["ele-alim"] = function () { L(z); return true; };
O["ele-quadro-alim"] = function () { L(G); return true; };
O["ele-curto"] = function () { L(J); return true; };
O["ele-capacitor"] = function () { L(K); return true; };
return true;
}
var N = { registrar: M, abrir: L, CIRCUITO: z, QUADRO: G, CURTO: J, FP: K, liberada: g };
a.EleAlimUI = N;
if (typeof module !== "undefined" && module.exports) module.exports = N;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
