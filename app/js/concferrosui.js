/*RA:e3048367a20279adf59cada240b47d4e:7e4a966d9f2805e7ea45edaaef51b7b6*/
(function (a) {
"use strict";
function b(Y) { return Array.isArray(Y) ? Y : []; }
function c(Y) { return String(Y == null ? "" : Y).replace(/[&<>"]/g, function (Z) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[Z]; }); }
function d(Y, Z) { Z = Z == null ? 1 : Z; return (Math.round(Y * Math.pow(10, Z)) / Math.pow(10, Z)).toFixed(Z).replace(".", ","); }
function e(Y) { var Z = Number(String(Y == null ? "" : Y).replace(",", ".")); return isFinite(Z) && Z > 0 ? Z : 0; }
function f() { return a.ConcEdita; }
function g() { return a.NativCalc; }
function h() { try { var Y = a.BimDisciplinas; return !(Y && typeof Y.trancada === "function" && Y.trancada("estrutura")); } catch (Z) { return true; } }
function i(Y) { try { a.BimShell.status(Y); } catch (Z) { } }
var j = { r: null, pac: null };
function k() {
var Y = a.ConcUI, Z = a.ConcMemorial, _ = Y && Y.ultimoCalculo ? Y.ultimoCalculo() : null;
if (!_ || !Z) return null;
if (j.r !== _) { j.r = _; j.pac = Z.pacoteDe(_, { semFerros: true }); }
return j.pac;
}
function l() { return f().ler(a.localStorage, f().obraAtual()); }
var m = [["", "automático"], ["6.3", "6,3"], ["8", "8"], ["10", "10"], ["12.5", "12,5"], ["16", "16"], ["20", "20"], ["25", "25"]];
var n = [["", "automático"], ["5", "5 (CA-60)"], ["6.3", "6,3"], ["8", "8"], ["10", "10"]];
function o(Y) { return String(Y.ref || "").indexOf("v:") === 0; }
function p(Y) { return String(Y.ref || "").indexOf("p:") === 0; }
function q(Y, Z, _, $, aa) { var ba = { k: Y, rotulo: Z, grupo: _, se: $, tipo: "num" }, ca; for (ca in aa || {}) ba[ca] = aa[ca]; return ba; }
function r(Y, Z, _, $, aa) { return q(Y, Z, _, $, { tipo: "sel", opcoes: aa }); }
var s = "Embaixo, no vão", t = "Em cima, apoio esquerdo", u = "Em cima, apoio direito", v = "Porta-estribo", w = "Estribo", x = "Armadura de pele, por face";
var y = [
{ k: "ref", rotulo: "Peça do último Calcular", tipo: "sel", aoMudar: function (Y) { return Y.ref ? I(Y.ref) : H("", {}); }, ajuda: "Os campos vêm com os ferros de hoje. Mude o que quiser e clique em Calcular.", opcoes: function () { var Y = k(), Z = Y ? f().listar(Y) : []; return Z.length ? [["", "escolha a peça"]].concat(Z.map(function (_) { return [_.ref, _.rotulo]; })) : [["", "rode o Calcular estrutura primeiro"]]; }, grupo: "Peça" },
q("posN", "Número de barras", s, o), r("posPhi", "Bitola (mm)", s, o, m),
q("eN", "Número de barras", t, o), r("ePhi", "Bitola (mm)", t, o, m),
q("dN", "Número de barras", u, o), r("dPhi", "Bitola (mm)", u, o, m),
q("ptN", "Número de barras", v, o), r("ptPhi", "Bitola (mm)", v, o, m),
r("phi", "Bitola (mm)", "Barras do pilar", p, m),
q("bx", "Barras na face menor do desenho em x (com os cantos)", "Barras do pilar", p), q("by", "Barras na face em y (com os cantos)", "Barras do pilar", p),
r("estPhi", "Bitola (mm)", w, function (Y) { return o(Y) || p(Y); }, n),
q("estSp", "Espaçamento junto dos apoios", w, o, { un: "cm", ajuda: "Menor que o do meio: vale em pelo menos um quarto do vão em cada ponta." }), q("estS", "Espaçamento no meio", w, o, { un: "cm" }),
q("estSc", "Espaçamento", w, p, { un: "cm" }),
q("peleN", "Número de barras (0 = sem)", x, o), r("pelePhi", "Bitola (mm)", x, o, [["", "automático"], ["5", "5"], ["6.3", "6,3"], ["8", "8"], ["10", "10"], ["12.5", "12,5"]])
];
var z = y.map(function (Y) { return Y.k; }).filter(function (Y) { return Y !== "ref" && Y !== "opc"; });
var A = { ref: null, pac: null, lista: [] };
function B(Y) { return !!Y.ref && A.ref === Y.ref && A.pac === j.pac && A.lista.length > 0; }
y.splice(1, 0, { k: "opc", rotulo: "Opção", tipo: "sel", largo: true, grupo: "Opções prontas", se: B,
opcoes: function () { return [["", "escolha uma para preencher os campos"]].concat(A.lista.map(function (Y) { return [Y.id, f().rotuloOpcao(Y)]; })); },
aoMudar: function (Y) {
var Z = A.lista.filter(function (da) { return da.id === Y.opc; })[0]; if (!Z) return {};
var _ = F(Y.ref), $ = Z.fixo ? G({ fixo: Z.fixo }) : {}, aa = {}, ba;
for (ba in _) aa[ba] = _[ba]; for (ba in $) aa[ba] = $[ba];
var ca = H(Y.ref, aa); ca.opc = Y.opc; return ca;
} });
function C(Y) {
if (!Y.ref) return { erro: "Escolha a peça primeiro." };
var Z = k(); if (!Z) return { erro: "Rode o Calcular estrutura primeiro." };
var _ = f().otimizar(Z, Y.ref);
if (!_.ok) return { erro: _.motivo };
var $ = _.opcoes.length - 1;
A = { ref: Y.ref, pac: Z, lista: $ ? _.opcoes : [] };
return { valores: { opc: "" }, msg: $ ? $ + ($ > 1 ? " opções conferidas" : " opção conferida") + ". Escolha em “Opções prontas” e clique em Calcular." : "Não achei arranjo melhor que o automático para esta peça." };
}
function D(Y) { return Y ? String(Y) : ""; }
var E = { pac: null, por: {} };
function F(Y) {
var Z = k(), _ = Z && f().achar(Z, Y), $ = {};
if (!_) return $;
if (E.pac !== Z) E = { pac: Z, por: {} };
if (E.por[Y]) return E.por[Y];
E.por[Y] = $;
if (_.tipo === "viga") {
var aa = _.t, ba = aa.trechos, ca = aa.cisalhamento, da = function (ia) { return ia && ia.barras ? ia.barras : null; };
[["pos", da(ba.positivo)], ["e", da(ba.negEsq)], ["d", da(ba.negDir)]].forEach(function (ia) { $[ia[0] + "N"] = ia[1] ? String(ia[1].n) : ""; $[ia[0] + "Phi"] = ia[1] ? String(ia[1].phi) : ""; });
var ea = f().conferir(Z, Y, {}), fa = ea.ok && ea.det ? ea.det.posicoes.filter(function (ia) { return ia.tipo === "porta-estribo"; })[0] : null;
$.ptN = fa ? String(fa.qtd) : ""; $.ptPhi = fa ? String(fa.phi) : "";
$.estPhi = String(Math.max(ca.esq.estribo.phi, ca.meio.estribo.phi, ca.dir.estribo.phi));
$.estSp = String(Math.min(ca.esq.estribo.s, ca.dir.estribo.s)); $.estS = String(ca.meio.estribo.s);
$.peleN = aa.pele && aa.pele.necessaria ? String(aa.pele.nPorFace) : "0"; $.pelePhi = aa.pele && aa.pele.necessaria ? D(aa.pele.phi) : "";
} else {
var ga = _.q.armadura, ha = _.q.estribos;
$.phi = String(ga.phi); $.bx = String(ga.nx + 2); $.by = String(ga.ny + 2);
$.estPhi = ha ? String(ha.phiT) : ""; $.estSc = ha ? String(ha.s) : "";
}
return $;
}
function G(Y) {
var Z = Y.fixo || {}, _ = {};
[["pos", Z.positivo], ["e", Z.negEsq], ["d", Z.negDir], ["pt", Z.porta]].forEach(function ($) { if ($[1]) { _[$[0] + "N"] = String($[1].n); _[$[0] + "Phi"] = String($[1].phi); } });
if (Z.estribo) { _.estPhi = String(Z.estribo.phi); _.estS = String(Z.estribo.s); _.estSp = String(Z.estribo.sPontas || Z.estribo.s); }
if (Z.pele) { _.peleN = String(Z.pele.n); _.pelePhi = D(Z.pele.phi); }
if (Z.phi) { _.phi = String(Z.phi); _.bx = String(Z.nx + 2); _.by = String(Z.ny + 2); _.estPhi = D(Z.phiT); _.estSc = D(Z.s); }
return _;
}
function H(Y, Z) {
var _ = {}; z.forEach(function ($) { _[$] = Z[$] == null ? "" : Z[$]; }); _.ref = Y; return _;
}
function I(Y) {
var Z = {}, _ = F(Y), $ = l().pecas[Y], aa = $ ? G($) : {}, ba;
for (ba in _) Z[ba] = _[ba]; for (ba in aa) Z[ba] = aa[ba];
return H(Y, Z);
}
function J(Y, Z) {
var _ = {};
function $() { return Array.prototype.some.call(arguments, function (da) { var ea = String(Y[da] == null ? "" : Y[da]).trim(); return ea !== "" && ea.replace(",", ".") !== String(Z[da] == null ? "" : Z[da]); }); }
if (o(Y)) {
[["pos", "positivo"], ["e", "negEsq"], ["d", "negDir"], ["pt", "porta"]].forEach(function (da) {
if (!$(da[0] + "N", da[0] + "Phi")) return;
var ea = e(Y[da[0] + "N"]), fa = e(Y[da[0] + "Phi"]);
ea = ea || e(Z[da[0] + "N"]); fa = fa || e(Z[da[0] + "Phi"]); if (ea && fa) _[da[1]] = { n: ea, phi: fa };
});
if ($("estPhi", "estS", "estSp")) _.estribo = { phi: e(Y.estPhi) || e(Z.estPhi), s: e(Y.estS) || e(Z.estS), sPontas: e(Y.estSp) || e(Y.estS) || e(Z.estSp) };
if (_.estribo && !$("estSp") && _.estribo.sPontas > _.estribo.s) _.estribo.sPontas = _.estribo.s;
var aa = String(Y.peleN == null ? "" : Y.peleN).trim();
if ($("peleN", "pelePhi")) { var ba = aa !== "" ? Number(aa) : e(Z.peleN), ca = e(Y.pelePhi) || e(Z.pelePhi) || 6.3; _.pele = { n: ba, phi: ba ? ca : 0 }; }
} else {
if ($("phi", "bx", "by")) _.nx = Math.max(0, (e(Y.bx) || e(Z.bx)) - 2), _.ny = Math.max(0, (e(Y.by) || e(Z.by)) - 2), _.phi = e(Y.phi) || e(Z.phi);
if ($("estPhi") && e(Y.estPhi)) _.phiT = e(Y.estPhi);
if ($("estSc") && e(Y.estSc)) _.s = e(Y.estSc);
if ((_.phiT || _.s) && !_.phi) _.nx = Math.max(0, e(Z.bx) - 2), _.ny = Math.max(0, e(Z.by) - 2), _.phi = e(Z.phi);
}
return _;
}
function K(Y) {
var Z = null;
y.forEach(function (_) {
if (Z || _.tipo !== "num" || (_.se && !_.se(Y))) return;
var $ = String(Y[_.k] == null ? "" : Y[_.k]).trim(), aa = Number($.replace(",", ".")); if ($ === "") return;
if (!isFinite(aa) || aa < 0 || (aa === 0 && _.k !== "peleN") || (!_.un && aa !== Math.round(aa))) Z = _.grupo + ", " + _.rotulo.toLowerCase() + ": \"" + $ + "\" não serve. Use um número " + (_.un ? "maior que zero" : "inteiro") + " ou deixe vazio para o automático.";
else if (/^b[xy]$/.test(_.k) && aa < 2) Z = _.rotulo + ": são pelo menos 2, as dos cantos.";
});
return Z;
}
function L(Y) {
var Z = g(), _ = k();
if (!_) return Z.invalido("conc-ferros", "Rode o Calcular estrutura primeiro: os ferros saem das peças do último cálculo.");
var $ = a.ConcUI;
if ($ && $.modeloMudou && $.modeloMudou(_)) return Z.invalido("conc-ferros", "O modelo mudou depois do último Calcular: calcule de novo antes de escolher os ferros.");
if (!Y.ref) return Z.invalido("conc-ferros", "Escolha a peça.");
if (Y.erro) return Z.invalido("conc-ferros", Y.erro);
var aa = f().achar(_, Y.ref), ba = f().conferir(_, Y.ref, Y.fixo);
if (!ba.ok) return Z.invalido("conc-ferros", ba.motivo);
var ca = Z.novo("conc-ferros");
ca.norma("ABNT NBR 6118"); ca.premissa("Peça", aa.rotulo);
ca.premissa("Esforços", "os do último Calcular estrutura", "OrçaPRO");
ba.verificacoes.forEach(function (ea) { ca.ver(ea.nome, ea.valor, 1, "", { norma: "NBR 6118" }); });
if (!ba.verificacoes.length) ca.ver("Aproveitamento da peça", ba.res.aproveitamento, 1, "", { norma: "NBR 6118" });
if (!ba.atende && !ca.temFalha()) ca.ver("Peça com esses ferros", 2, 1, "", { obs: ba.res.motivo || "não atende" });
b(ba.res.avisos).concat(b(ba.avisosDet)).forEach(function (ea) { ca.aviso(ea); });
var da = !Object.keys(Y.fixo).length;
return ca.fechar({ ref: Y.ref, fixo: Y.fixo, automatico: da, rotuloPeca: aa.rotulo, det: ba.det, detAuto: ba.auto.det, atende: ba.atende, assinatura: Z.assinatura(Y) });
}
function M(Y) { return '<div class="nc-destaques">' + Y.map(function (Z) { return "<div><span>" + c(Z[0]) + "</span><b>" + c(Z[1]) + "</b></div>"; }).join("") + "</div>"; }
function N(Y) { return Y && Y.tabela ? Y.tabela.totalKg : 0; }
function O(Y) {
var Z = N(Y.det), _ = N(Y.detAuto), $ = Z - _;
return M([["Aço com estes ferros", d(Z, 1) + " kg"], ["Aço no automático", d(_, 1) + " kg"],
["Diferença", ($ > 0.05 ? "gasta " + d($, 1) + " kg a mais" : ($ < -0.05 ? "economiza " + d(-$, 1) + " kg" : "a mesma coisa")) + (_ && Math.abs($) > 0.05 ? " (" + d(Math.abs(100 * $ / _), 0) + " %)" : "")],
["Situação", Y.atende ? "atende" : "NÃO atende"]]);
}
function P(Y) {
if (!Y) return "<p>Sem detalhamento.</p>";
return '<table class="nc-tab"><thead><tr><th>Posição</th><th>Ø (mm)</th><th>Qtd.</th><th>Comp. (cm)</th><th>kg</th></tr></thead><tbody>' +
Y.posicoes.map(function (Z) { return "<tr><td>" + c(Z.id + " — " + Z.nome) + "<small>" + c(Z.aco) + "</small></td><td>" + d(Z.phi, Z.phi % 1 ? 1 : 0) + "</td><td>" + Z.qtd + "</td><td>" + d(Z.comprimentoCm, 0) + "</td><td>" + d(Z.kg, 1) + "</td></tr>"; }).join("") +
'<tr><td colspan="4"><b>Total sem perdas</b></td><td><b>' + d(Y.tabela.totalKg, 1) + "</b></td></tr></tbody></table>";
}
function Q(Y) {
var Z = a.ConcPranchas, _ = k(), $ = _ && f().achar(_, Y.ref);
if (!Z || !$ || !Y.atende) return [];
var aa = { v: 1, pecas: {} }; if (!Y.automatico) aa.pecas[Y.ref] = { sig: $.sig, fixo: Y.fixo };
var ba = Z.pecaSvg(f().aplicar(_, aa).pac, $.tipo === "viga" ? $.v.marca : $.q.marca, {});
return ba && ba.ok ? [{ titulo: ba.titulo, svg: ba.svg.replace(/ width="[\d.]+mm" height="[\d.]+mm"/, ' style="width:100%;height:auto;display:block;background:#fff"') }] : [];
}
function R(Y) {
var Z = k();
if (!Z || !Y || !Y.ref) return { ok: false, msg: "Calcule a peça antes." };
if (!Y.atende) return { ok: false, msg: "Não gravei: com esses ferros a peça não atende. Aumente o aço ou volte ao automático." };
var _ = f().definir(l(), Z, Y.ref, Y.automatico ? null : Y.fixo);
if (!f().gravar(a.localStorage, f().obraAtual(), _)) return { ok: false, msg: "Não consegui gravar (armazenamento do navegador cheio)." };
if (a.ConcUI && a.ConcUI.ferrosMudaram) a.ConcUI.ferrosMudaram();
return { ok: true, msg: Y.automatico ? "Peça no automático: as pranchas e a tabela de aço usam o resultado do Calcular." : "Gravado. Pranchas, 3D, memorial e tabela de aço desta peça saem com estes ferros." };
}
function S() {
var Y = k(), Z = a.BIM, _ = Z && Z.selecao ? Z.selecao() : null, $ = _ && _.uids && _.uids.length === 1 ? String(_.uids[0]).replace(/^edit:/, "") : "";
if (!Y) return { erro: "Rode o Calcular estrutura primeiro." };
var aa = b(Y.an.modelo.barras), ba = f().listar(Y).filter(function (ca) { var da = ca.ref.slice(2); return aa.some(function (ea) { return ea.id === da && String(ea.peca) === $; }); });
if (!$ || !ba.length) return { erro: "Selecione no 3D uma viga ou um pilar calculado (uma peça só)." };
return { valores: I(ba[0].ref), msg: (ba.length > 1 ? "A peça tem " + ba.length + " trechos: carreguei o primeiro; os outros estão na lista. " : "") + "Mude o que quiser e clique em Calcular." };
}
function T(Y) {
if (!Y.ref) return { erro: "Escolha a peça primeiro." };
var Z = k(); if (!Z) return { erro: "Rode o Calcular estrutura primeiro." };
var _ = l(), $ = !!_.pecas[Y.ref];
f().gravar(a.localStorage, f().obraAtual(), f().definir(_, Z, Y.ref, null));
if (a.ConcUI && a.ConcUI.ferrosMudaram) a.ConcUI.ferrosMudaram();
return { valores: I(Y.ref), msg: $ ? "Apaguei os ferros gravados: a peça voltou ao automático." : "Campos de volta ao automático." };
}
var U = {
id: "ferros", titulo: "Ferros de vigas e pilares", semSalvar: true,
dados: y, cargas: [], abas: ["dados", "resultados", "detalhe", "docs"],
acoesDados: [{ rotulo: "Usar a peça selecionada no 3D", fn: S }, { rotulo: "Ver opções otimizadas", fn: C }, { rotulo: "Voltar ao automático", fn: T }],
entrada: function (Y) { var Z = Y.ref ? F(Y.ref) : {}; var _ = { ref: Y.ref || "", fixo: Y.ref ? J(Y, Z) : {} }, $ = Y.ref ? K(Y) : null; if ($) _.erro = $; return _; },
calcular: L,
resumo: O,
detalhe: function (Y) { return P(Y.det); },
figuras: Q,
aplicar: R, aplicarRotulo: "Usar estes ferros nos desenhos",
memorial: function (Y) { return { titulo: "Ferros escolhidos — " + Y.rotuloPeca, tabela: Y.det ? Y.det.tabela : null, secoes: [{ titulo: "Comparação", html: O(Y) }], figuras: Q(Y), quantitativos: [["Aço com estes ferros (sem perdas)", d(N(Y.det), 1) + " kg"], ["Aço no automático", d(N(Y.detAuto), 1) + " kg"]], fontes: ["ABNT NBR 6118."] }; }
};
function V() {
if (!h()) { i("A disciplina Estrutura não está liberada nesta licença."); return null; }
return a.NativCalcUI ? a.NativCalcUI.abrir(U) : null;
}
function W(Y) {
var Z = a.BimRibbon; if (!Z || !Y) return false;
Z.acrescentar("estrutura", "Estrutura", "Concreto especial", [
{ id: "conc-ferros", rotulo: "Ferros", icone: "calculadora", grande: true, dica: "Escolher as barras, estribos, porta-estribo e pele das vigas e pilares calculados, com conferência na hora e comparação de aço. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
Y["conc-ferros"] = function () { V(); return true; };
return true;
}
var X = { FERRAMENTA: U, abrir: V, registrar: W, fixoDe: J, campoRuim: K };
a.ConcFerrosUI = X;
if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
