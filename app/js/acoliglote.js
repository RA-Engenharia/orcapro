/*RA:6d3b249e0a21f5e3c38a3e596ff40b62:c7a83f274041c8779c1dfb6740f6a8a6*/
(function (a) {
"use strict";
function b(x, y) { if (a[x]) return a[x]; if (typeof require === "function") { try { return require(y); } catch (z) {} } return null; }
function c() { return b("AcoLigCalc2", "./acoligcalc2.js"); }
function d(x, y) { if (x == null || x === "") return y; var z = Number(x); return isFinite(z) ? z : y; }
function e(x) { return Array.isArray(x) ? x : []; }
function f(x) { return x == null ? x : JSON.parse(JSON.stringify(x)); }
function g(x, y) { if (x == null || !isFinite(x)) return "—"; y = y == null ? 2 : y; return (Math.round(x * Math.pow(10, y)) / Math.pow(10, y)).toFixed(y).replace(".", ","); }
function h(x) { return typeof x === "number" && isFinite(x); }
function i(x) {
var y = {}; x = x || {};
if (/^M\d/.test(String(x.parafuso || ""))) y.pf = String(x.parafuso);
var z = d(x.t, d(x.tp, NaN)); if (z > 0) y.t = z;
var A = d(x.linhas, d(x.n, NaN)); if (A > 0) y.linhas = A;
var B = d(x.solda, d(x.a, NaN)); if (B > 0) y.a = B;
var C = x.cat || x.cantoneira; if (C && typeof C === "string") y.cat = C;
var D = d(x.ts, NaN); if (D > 0) y.ts = D;
return y;
}
function j(x) { return JSON.stringify((x && x.dimensoes) || null); }
function k(x) { return !!(x && (e(x.bloqueante).length || e(x.naoVerificadoCritico).length || x.naoDimensionada)); }
function l(x, y) {
var z = c(); if (!z) return { ok: false, motivo: "motor de ligações (js/acoligcalc2.js) não carregou" };
y = y || {};
var A = e(y.esforcos);
if (!A.length) return { ok: false, passa: false, situacao: "SEM ESFORÇOS", motivo: "nenhuma combinação de esforços para dimensionar" };
var B = z.verificar(x, f(y));
if (!B || B.motivo && !B.verificacoes) return { ok: false, passa: false, situacao: "ERRO", motivo: (B && B.motivo) || "sem resultado", envoltoria: B };
var C = i(B.dimensoes), D = j(B), E = [];
Object.keys(y.forcar || {}).forEach(function (O) { C[O] = y.forcar[O]; });
A.forEach(function (O) {
var P = f(y); P.esforcos = [f(O)]; P.forcar = f(C);
var Q = z.verificar(x, P), R = Q ? Q.razao : NaN;
var S = !!(Q && Q.verificacoes) && j(Q) === D;
E.push({ comb: O.comb != null ? String(O.comb) : "?", no: O.no != null ? String(O.no) : null, N: d(O.N, 0), V: d(O.V, 0), M: d(O.M, 0),
razao: h(R) ? R : Infinity, naoFinita: !h(R), ok: !!(Q && Q.ok) && h(R) && R <= 1 + 1e-9, governante: Q ? (Q.governante || Q.motivo || "") : "sem resultado", comparavel: S, _r: Q });
});
var F = E.filter(function (O) { return O.comparavel; }), G = E.filter(function (O) { return !O.comparavel; }), H = E.filter(function (O) { return O.naoFinita; });
var I = h(B.razao) ? B.razao : Infinity;
var J = F.slice().sort(function (O, P) { return P.razao - O.razao; })[0] || null;
var K = !!J && (G.length === 0 || J.razao >= I - 1e-6);
var L, M = "";
if (k(B)) { L = "BLOQUEADA"; M = String(B.governante || "não verificado"); }
else if (H.length || !h(B.razao)) { L = "NÃO PASSA"; M = "razão não finita" + (H.length ? " na(s) combinação(ões) " + H.map(function (O) { return O.comb; }).join(", ") : " na envoltória"); }
else if (!B.ok) { L = "NÃO PASSA"; M = String(B.governante || ""); }
else if (F.some(function (O) { return !O.ok; })) { L = "NÃO PASSA"; M = "reprova na combinação " + F.filter(function (O) { return !O.ok; })[0].comb; }
else if (B.estimativa || y.estimativa || y.aConfirmar) { L = "A CONFIRMAR"; M = B.estimativa || y.estimativa ? "esforços ESTIMADOS (sem cálculo da estrutura)" : String(y.aConfirmar); }
else if (!K) { L = "PASSA (ENVOLTÓRIA)"; M = "o motor desta tipologia refaz o arranjo em " + G.length + " combinação(ões) (" + G.map(function (O) { return (O.no ? O.no + "/" : "") + O.comb; }).join(", ") + "): a combinação que governa não é determinada; o arranjo cobre a envoltória de todas (" + g(I * 100, 0) + " %)"; }
else { L = "PASSA"; }
if (!K) J = null;
var N = J && J._r && J.comparavel ? f(J._r) : f(B);
if (N) { N.combinacaoQueGoverna = J ? { comb: J.comb, no: J.no } : null; N.razaoEnvoltoria = I; N.situacaoLote = L; }
if (N && !(L === "PASSA" || L === "PASSA (ENVOLTÓRIA)")) N.ok = false;
return { ok: true, passa: L === "PASSA" || L === "PASSA (ENVOLTÓRIA)", governaDeterminada: !!J, situacao: L, motivo: M, resultado: N, envoltoria: B, arranjo: C,
combinacoes: E.map(function (O) { return { comb: O.comb, no: O.no, N: O.N, V: O.V, M: O.M, razao: O.razao, ok: O.ok, governante: O.governante, comparavel: O.comparavel }; }),
governa: J ? { comb: J.comb, no: J.no, governante: J.governante } : null, razaoMax: J ? J.razao : I, razaoEnvoltoria: I };
}
function m(x) { x = x || {}; return [x.nome || "", x.forma || "", d(x.d, 0), d(x.bf, 0), d(x.tw, 0), d(x.tf, 0), d(x.b, 0), d(x.t, 0)].join(","); }
function n(x) { x = x || {}; return [x.id || "", d(x.fy, 0), d(x.fu, 0)].join(","); }
function o(x) {
var y = (x && x.entrada) || {};
return [x.tipologia, x.relacao || "", x.face || y.face || "", m(y.viga), m(y.apoio || y.pilar), m(y.diagonal), n(y.acoViga), n(y.acoApoio),
JSON.stringify(y.parafuso || null), JSON.stringify(y.eletrodo || null), JSON.stringify(y.aco || null), JSON.stringify(y.chumbador || null), JSON.stringify(y.config || null),
y.topoPilar ? "topo" : "", y.corte || "", JSON.stringify(y.concreto || null), d(y.alfa, 0)].join("|");
}
function p(x, y) {
y = y || {};
var z = [], A = {}, B = [];
e(x).forEach(function (D) {
if (!D || D.semOpcao || !D.tipologia || !D.entrada) { B.push({ no: D && D.no, motivo: (D && D.semOpcao) || "sem ligação escolhida" }); return; }
var E = o(D);
if (!A[E]) { A[E] = { chave: E, itens: [] }; z.push(A[E]); }
A[E].itens.push(D);
});
var C = z.map(function (D, E) {
var F = f(D.itens[0].entrada), G = [], H = false, I = null;
D.itens.forEach(function (K) {
if (K.entrada.estimativa) H = true; if (K.entrada.aConfirmar) I = K.entrada.aConfirmar;
e(K.entrada.esforcos).forEach(function (L) { var M = f(L); M.no = String(K.no); G.push(M); });
});
F.esforcos = G; if (H) F.estimativa = true; if (I) F.aConfirmar = I;
var J = l(D.itens[0].tipologia, F);
return { id: "Tipo " + (E + 1), chave: D.chave, nos: D.itens.map(function (K) { return String(K.no); }), tipologia: D.itens[0].tipologia, nome: D.itens[0].nome || D.itens[0].tipologia,
relacao: D.itens[0].relacao || "", face: D.itens[0].face || "", calculo: J, situacao: J.situacao };
});
return { ok: true, tipos: C, semLigacao: B, quadro: q(C, B), nNos: e(x).length };
}
function q(x, y) {
var z = e(x).map(function (A) {
var B = A.calculo || {}, C = B.governa || {};
return { tipo: A.id, nos: A.nos.slice(), tipologia: A.nome, razaoMax: B.razaoMax, razaoEnvoltoria: B.razaoEnvoltoria,
combinacao: C.comb ? (A.nos.length > 1 && C.no ? "nó " + C.no + " · " : "") + C.comb : (B.ok ? "não determinada (envoltória)" : "—"), situacao: A.situacao, motivo: B.motivo || "" };
});
e(y).forEach(function (A) { z.push({ tipo: "—", nos: [String(A.no)], tipologia: "sem ligação", razaoMax: NaN, razaoEnvoltoria: NaN, combinacao: "—", situacao: "SEM LIGAÇÃO", motivo: A.motivo }); });
return z;
}
function r(x, y, z) {
z = z || b("AcoLigSugere", "./acoligsugere.js");
if (!y || !y.ok || !z || !z.escolherLote) return { no: x, semOpcao: (y && y.motivo) || "sem sugestão" };
var A = z.escolherLote(y);
if (!A.opcao) return { no: x, semOpcao: A.motivo || "nenhuma opção que passa" };
return { no: x, tipologia: A.opcao.tipologia, nome: A.opcao.nome, entrada: f(A.opcao.entrada), relacao: y.relacao, face: y.face };
}
function s(x) {
function y(z) { return String(z == null ? "" : z).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
return "<table><thead><tr><th>Tipo</th><th>Nós</th><th>Tipologia</th><th>Razão máx.</th><th>Combinação que governa</th><th>Situação</th></tr></thead><tbody>" +
e(x).map(function (z) { return "<tr><td>" + y(z.tipo) + "</td><td>" + y(z.nos.join(", ")) + "</td><td>" + y(z.tipologia) + "</td><td>" + (h(z.razaoMax) ? g(z.razaoMax * 100, 0) + " %" : "—") + "</td><td>" + y(z.combinacao) + "</td><td><b>" + y(z.situacao) + "</b>" + (z.motivo ? " — " + y(z.motivo) : "") + "</td></tr>"; }).join("") + "</tbody></table>";
}
function t(x, y) {
var z = (x && x.dimensoes) || {}, A = [], B = 7850;
var C = b("AcoMateriais", "./acomateriais.js"); if (C && C.CONST && C.CONST.rho) B = C.CONST.rho;
var D = d(z.t, NaN), E = d(z.largura, NaN), F = d(z.altura, NaN), G = d(z.chapas, 1);
if (D > 0 && E > 0 && F > 0) { var H = D * E * F * 1e-9 * B * G; A.push({ item: "Chapa " + g(D, 1) + " × " + g(E, 0) + " × " + g(F, 0) + " mm", qtd: G * y, unid: "pç", peso: H * y }); }
else A.push({ item: "Chapas", qtd: null, unid: "", peso: null, nota: "não levantado pelo arranjo — sai do modelo depois de aplicar (Memorial das ligações)" });
var I = d(z.n, NaN);
if (/^M\d/.test(String(z.parafuso || "")) && I > 0) A.push({ item: "Parafuso " + z.parafuso + (z.classe ? " " + z.classe : "") + " + porca + arruela", qtd: I * y, unid: "cj", peso: null });
else if (z.parafuso) A.push({ item: "Parafusos " + z.parafuso, qtd: null, unid: "", peso: null, nota: "quantidade não levantada pelo arranjo" });
var J = d(z.solda, d(z.a, NaN)), K = d(z.Lw, NaN);
if (J > 0 && K > 0) A.push({ item: "Solda de filete " + g(J, 0) + " mm", qtd: K * y / 1000, unid: "m", peso: null });
else if (z.soldaMesa || z.soldaAlma || J > 0) A.push({ item: "Solda" + (z.soldaMesa ? " (mesas: " + z.soldaMesa + ")" : ""), qtd: null, unid: "", peso: null, nota: "comprimento não levantado pelo arranjo" });
return A;
}
function u(x) {
var y = b("AcoLigTipos", "./acoligtipos.js");
return e(x && x.tipos).map(function (z) {
var A = z.calculo || {}, B = A.resultado || {}, C = {};
return { tipo: z.id, nos: z.nos.slice(), tipologia: z.tipologia, nome: z.nome, situacao: z.situacao, motivo: A.motivo || "", governa: A.governa,
detalhe: { svg: y && y.svg ? y.svg(z.tipologia) : "", nota: "esquema da tipologia, sem escala — o desenho cotado sai da ligação aplicada no modelo" },
descricao: { relacao: z.relacao, face: z.face, arranjo: f(B.dimensoes || {}), resumo: B.resumo || "" },
verificacoes: e(B.verificacoes).map(function (D) { return { nome: D.nome, item: D.item, formula: e(D.passos).map(function (E) { return E.rotulo + (E.formula ? " " + E.formula : "") + (E.valor != null && E.valor !== "" ? " = " + E.valor : ""); }).join("; "), solicitante: D.solicitante, resistente: D.resistencia, unidade: D.unidade, razao: D.razao }; }),
naoVerificado: e(B.naoVerificado).slice(), quantitativo: t(B, z.nos.length), _e: C };
});
}
function v(x) {
function y(A) { return String(A == null ? "" : A).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
var z = "<h2>Ligações — resumo geral</h2>" + s(x && x.quadro);
u(x).forEach(function (A) {
z += "<h3>" + y(A.tipo) + " — " + y(A.nome) + " (nós " + y(A.nos.join(", ")) + ") — " + y(A.situacao) + "</h3>" + (A.motivo ? "<p>" + y(A.motivo) + "</p>" : "") +
"<h4>a) Detalhe</h4>" + (A.detalhe.svg || "") + "<p>" + y(A.detalhe.nota) + "</p>" +
"<h4>b) Descrição</h4><p>" + y(A.descricao.relacao) + (A.descricao.face ? " · face " + y(A.descricao.face) : "") + " — " + y(A.descricao.resumo) + "</p><ul>" + Object.keys(A.descricao.arranjo).filter(function (B) { var C = A.descricao.arranjo[B]; return C != null && typeof C !== "object"; }).map(function (B) { return "<li>" + y(B) + ": " + y(A.descricao.arranjo[B]) + "</li>"; }).join("") + "</ul>" +
"<h4>c) Verificações" + (A.governa && A.governa.comb ? " (combinação que governa: " + y((A.governa.no ? A.governa.no + " · " : "") + A.governa.comb) + ")" : " (envoltória)") + "</h4><table><thead><tr><th>Verificação</th><th>Item</th><th>Fórmula</th><th>Solicitante</th><th>Resistente</th><th>Razão</th></tr></thead><tbody>" +
A.verificacoes.map(function (B) { return "<tr><td>" + y(B.nome) + "</td><td>" + y(B.item) + "</td><td>" + y(B.formula) + "</td><td>" + g(B.solicitante, 2) + " " + y(B.unidade) + "</td><td>" + g(B.resistente, 2) + " " + y(B.unidade) + "</td><td>" + (h(B.razao) ? g(B.razao, 3) : "∞ (NÃO PASSA)") + "</td></tr>"; }).join("") + "</tbody></table>" +
(A.naoVerificado.length ? "<p><b>Não verificado:</b></p><ul>" + A.naoVerificado.map(function (B) { return "<li>" + y(B) + "</li>"; }).join("") + "</ul>" : "") +
"<h4>d) Quantitativo (" + A.nos.length + " nó(s))</h4><ul>" + A.quantitativo.map(function (B) { return "<li>" + y(B.item) + ": " + (B.qtd != null ? g(B.qtd, B.unid === "m" ? 2 : 0) + " " + y(B.unid) : "—") + (B.peso != null ? " (" + g(B.peso, 1) + " kg)" : "") + (B.nota ? " — " + y(B.nota) : "") + "</li>"; }).join("") + "</ul>";
});
return z;
}
var w = { porCombinacao: l, chaveTipo: o, dimensionarTodas: p, quadro: q, quadroHtml: s, itemDaSugestao: r, forcarDe: i,
relatorio: u, relatorioHtml: v, quantitativo: t };
a.AcoLigLote = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
