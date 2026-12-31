/*RA:75ec1431b9c17c30d0aa7ff681d6b662:ef2494d2bc2d3eca5cae0c8c4e56d4db*/
(function (a) {
"use strict";
var b = "orcapro:tela:motor:v1";
var c = 1e8;
var d = ["AC", "S", "R", "G", "DF", "L", "I"];
function e() { return a.Util; }
function f(z) { var A = e().num(z); return isFinite(A) ? A : 0; }
function g(z) { return typeof z === "number" && isFinite(z); }
function h(z) { return Math.round(z * 100) / 100; }
function i(z) { return Math.round(z * c) / c; }
function j() {
try {
var z = (typeof localStorage !== "undefined") ? localStorage.getItem(b) : null;
return !!z && JSON.parse(z).motor === true;
} catch (A) { return false; }
}
function k(z) {
if (!z) return { motivo: "Não há orçamento aberto.", porta: "" };
var A = a.Orcamento;
var B = String(z.estadoAprovacao || "").trim();
if ((A && A.travadoPorAprovacao && A.travadoPorAprovacao(z)) || B === "contratado" || B === "assinado") {
return {
motivo: "Este orçamento está aprovado: o preço aprovado é o que chegou ao cliente e não se altera por baixo.",
porta: "Crie uma revisão (a revisão nasce como orçamento próprio, com tudo copiado) e ajuste a margem nela.",
acao: "revisao"
};
}
if (z.fechamento && typeof z.fechamento === "object") {
return {
motivo: "Este orçamento foi fechado em um valor (Fechar em um valor…). Mudar o BDI agora desmancharia esse fechamento sem registro.",
porta: "Use «Desfazer fechamento» ao lado do preço de venda e volte aqui.",
acao: "desfazer-fechamento"
};
}
return null;
}
function l(z) {
var A = {}; d.forEach(function (B) { A[B] = f(z && z[B]); }); return A;
}
function m(z) {
return (1 + (z.AC + z.S + z.R + z.G) / 100) * (1 + z.DF / 100);
}
function n(z, A) {
var B = {}, C;
for (C in z) { if (Object.prototype.hasOwnProperty.call(z, C)) B[C] = z[C]; }
B.bdi = { percentual: A };
return a.Orcamento.calcular(B).precoVenda;
}
function o(z, A) {
var B = (z && z.config) || {};
var C = !!(B.licitacao && B.licitacao.ativo);
var D = null;
if (C && a.Bdi && a.Bdi.avisoFaixa) { try { D = a.Bdi.avisoFaixa(A); } catch (E) { D = null; } }
return { publico: C, aviso: D };
}
function p(z, A, B, C, D) {
var E = m(A.params), F = Math.min(A.params.I, 99.99) / 100;
var G = C * (1 - F) - B * E;
var H = (C * (1 - F) / (B * E) - 1) * 100;
return {
L: H, bdiPct: D, precoVenda: C, custoDireto: B,
lucroReais: G, pctSobrePreco: C > 0 ? G / C * 100 : 0, pctSobreCusto: G / B * 100
};
}
function q(z) {
var A = (z && z.config) || {};
return { incidencia: String(A.bdiIncidencia == null ? "" : A.bdiIncidencia), arredondamento: String(A.arredondamento == null ? "" : A.arredondamento) };
}
function r(z) {
var A = a.Orcamento, B = a.Bdi;
if (!z || !A || !B) return { ok: false, motivo: "Não há orçamento para calcular." };
var C;
try { C = A.calcular(z); } catch (O) { return { ok: false, motivo: "Não consegui calcular o orçamento: " + (O && O.message ? O.message : O) }; }
var D = C.custoDireto, E = C.precoVenda, F = C.pct;
if (!g(D) || !(D > 0)) return { ok: false, motivo: "O custo direto do orçamento é zero: sem custo não há margem para calcular. Lance itens com preço.", cd: 0 };
if (!g(E) || !g(F)) return { ok: false, motivo: "O preço de venda ou o BDI do orçamento não é um número válido." };
var G = B.composicaoDoOrcamento(z), H, I = !G.detalhado, J = "", K = [];
if (G.detalhado) {
H = l(z.bdi.params);
if (!G.confere) K.push("As parcelas gravadas resultam em " + e().fmtNum(G.calculado, 2) + "% de BDI, mas o orçamento cobra " + e().fmtNum(G.percentual, 2) +
"% (é o percentual que manda nos preços). O lucro abaixo é o do preço realmente cobrado.");
} else {
var L = (z.bdi && z.bdi.modeloId) || "";
var M = (a.CONFIG && a.CONFIG.bdiPresets && a.CONFIG.bdiPresets[L]) ? L : "padrao";
J = M;
H = l(B.paramsParaPercentual(F, B.paramsDoModelo(M)));
}
if (H.I >= 100) return { ok: false, motivo: "Os impostos (I) do BDI chegam a 100% ou mais: não existe preço que dê lucro. Corrija a parcela Impostos na aba BDI." };
var N = m(H);
if (!g(N) || !(N > 0)) return { ok: false, motivo: "As parcelas do BDI (AC, S, R, G, DF) resultam em fator zero ou negativo; corrija-as na aba BDI." };
if (C.precoOpcional > 0) K.push("O preço de venda inclui " + e().fmtMoeda(C.precoOpcional) + " de etapas marcadas como adicional opcional; o BDI é um só para o orçamento inteiro, então a margem vale para tudo.");
return { ok: true, cd: D, preco: E, pct: F, params: H, X: N, I: H.I / 100, estimado: I, modeloBase: J, avisos: K, comp: G, calc: C };
}
function s(z) {
var A = r(z);
if (!A.ok) return { ok: false, motivo: A.motivo, estimado: false, avisos: [] };
var B = p(z, A, A.cd, A.preco, A.pct);
var C = o(z, A.pct);
var D = A.avisos.slice();
if (B.lucroReais < 0) D.push("O lucro deste preço é NEGATIVO: o BDI cobrado não cobre nem as despesas e os impostos do modelo" + (A.estimado ? " (estimado)" : "") + ".");
var E = {
ok: true, detalhado: !A.estimado, estimado: A.estimado, modeloBase: A.modeloBase,
rotuloEstimado: A.estimado
? "estimado — composição não detalhada: este orçamento guarda só o BDI de " + e().fmtNum(A.pct, 2) + "%. As demais parcelas (AC, S, R, G, DF e Impostos) vêm do modelo «" +
((a.CONFIG.bdiPresets[A.modeloBase] || {}).nome || A.modeloBase) + "» e o lucro é o que fecha a conta."
: "",
params: A.params, X: A.X, I: A.I,
custoDireto: A.cd, precoVenda: A.preco, bdiPct: A.pct,
L: B.L, lucroReais: h(B.lucroReais), pctSobrePreco: B.pctSobrePreco, pctSobreCusto: B.pctSobreCusto,
lucroFormula: A.estimado ? null : h(A.cd * A.X * (A.params.L / 100)),
confere: A.comp.confere, publico: C.publico, avisoFaixa: C.aviso,
bloqueio: k(z), avisos: D
};
return E;
}
function t(z) {
var A = (z != null && typeof z === "object") ? z : { reais: z };
var B = A.reais != null && String(A.reais).trim() !== "";
var C = A.pct != null && String(A.pct).trim() !== "";
if (!B && !C) return { ok: false, motivo: "Informe o lucro desejado, em reais ou em percentual." };
if (B && C) return { ok: false, motivo: "Informe a meta em reais OU em percentual, não os dois." };
var D = f(B ? A.reais : A.pct), E = String(B ? A.reais : A.pct).replace(/[^0-9,.\-]/g, "");
if (!E || !g(D)) return { ok: false, motivo: "O valor da meta não é um número válido." };
if (D < 0) return { ok: false, motivo: "Meta de lucro negativa não é aceita: abaixo de zero é prejuízo, e isto não é um simulador de prejuízo. Informe zero ou mais." };
if (B) return { ok: true, tipo: "reais", valor: D };
return { ok: true, tipo: "pct", valor: D, base: A.base === "custo" ? "custo" : "preco" };
}
function u(z, A, B) {
var C = function (N) { return n(z, N / c); };
var D = Math.round(A * c), E = Math.round(1 * c), F = D - E, G = D + E, H = 0;
var I = C(F), J = C(G);
while (I >= B && H < 8) { G = F; J = I; F -= E * Math.pow(2, H + 1); I = C(F); H++; }
H = 0;
while (J < B && H < 8) { F = G; I = J; G += E * Math.pow(2, H + 1); J = C(G); H++; }
if (!(I < B && J >= B)) {
return { achou: false, pct: A, preco: C(D) };
}
var K = 0;
while (G - F > 1 && K < 80) {
var L = Math.floor((F + G) / 2), M = C(L);
if (M >= B) { G = L; J = M; } else { F = L; I = M; }
K++;
}
return Math.abs(I - B) < Math.abs(J - B)
? { achou: true, pct: F / c, preco: I }
: { achou: true, pct: G / c, preco: J };
}
function v(z, A) {
var B = t(A);
if (!B.ok) return { ok: false, motivo: B.motivo };
var C = r(z);
if (!C.ok) return { ok: false, motivo: C.motivo };
var D = s(z);
var E = C.cd, F = C.X, G = C.I, H, I = "";
if (B.tipo === "reais") {
H = B.valor / (E * F);
} else if (B.base === "custo") {
H = (B.valor / 100) / F;
} else {
var J = B.valor / 100;
if (J >= 1 - G) I = "Inalcançável: lucro de " + e().fmtNum(B.valor, 2) + "% sobre o preço de venda não cabe — com impostos de " + e().fmtNum(G * 100, 2) + "%, o máximo teórico é abaixo de " + e().fmtNum((1 - G) * 100, 2) + "% do preço.";
else H = J / (1 - G - J);
}
if (I) return { ok: false, motivo: I, antes: D };
if (!g(H) || H < 0) return { ok: false, motivo: "Não consegui resolver a meta (resultado fora do possível).", antes: D };
var K = H * 100;
var L = E * F * H;
var M = ((F * (1 + H)) / (1 - G) - 1) * 100;
var N = (L + E * F) / (1 - G);
var O = u(z, M, N);
var P = i(O.achou ? O.pct : M);
var Q = n(z, P);
var R = JSON.parse(JSON.stringify(C.params));
R.L = i(((1 + P / 100) * (1 - G) / F - 1) * 100);
var S = p(z, { params: R }, E, Q, P);
var T = h(S.lucroReais - L);
var U = [];
if (!O.achou) U.push("Não consegui refinar o preço contra o orçamento real; o valor abaixo é o da fórmula e pode diferir em centavos.");
else if (Math.abs(T) > 0.01) U.push("O arredondamento do orçamento não deixa fechar ao centavo: a diferença para a meta é de " + e().fmtMoeda(Math.abs(T)) + ".");
var V = o(z, P);
var W = o(z, C.pct);
var X = !!(D.ok && !D.estimado && Math.abs(C.pct - P) < 1e-7 && Math.abs(C.params.L - R.L) < 1e-6);
return {
ok: true, meta: B, semMudanca: X,
origem: { percentual: C.pct, custoDireto: E, precoVenda: C.preco, estimado: C.estimado, incidencia: q(z).incidencia, arredondamento: q(z).arredondamento },
antes: D,
depois: {
L: S.L, Lalvo: K, params: R, percentual: P, bdiPct: P, precoVenda: Q, custoDireto: E,
lucroReais: h(S.lucroReais), pctSobrePreco: S.pctSobrePreco, pctSobreCusto: S.pctSobreCusto,
lucroAlvo: h(L), erroReais: T,
publico: V.publico, avisoFaixa: V.aviso
},
deltaPreco: h(Q - C.preco),
estimado: C.estimado, rotuloEstimado: D.rotuloEstimado || "",
avisoFaixaAntes: W.aviso,
avisos: U.concat(C.avisos)
};
}
function w(z, A) {
if (!z) return { ok: false, motivo: "Não há orçamento aberto." };
var B = k(z);
if (B) return { ok: false, motivo: B.motivo, porta: B.porta, acao: B.acao };
if (!A || !A.ok || !A.depois || !A.depois.params) return { ok: false, motivo: (A && A.motivo) || "Não há uma meta calculada para aplicar." };
var C = A.depois;
if (!g(C.percentual) || !g(C.params.L)) return { ok: false, motivo: "Os valores calculados não são válidos." };
if (a.Bdi && Math.abs(a.Bdi.calcular(C.params) - C.percentual) > 0.01)
return { ok: false, motivo: "Os parâmetros calculados não reproduzem o BDI (incoerência interna). Nada foi gravado." };
var D = r(z);
if (!D.ok) return { ok: false, motivo: D.motivo };
if (A.origem && (Math.abs(A.origem.percentual - D.pct) > 1e-9 || Math.abs(A.origem.custoDireto - D.cd) > 0.005))
return { ok: false, motivo: "O orçamento mudou depois do cálculo (custo ou BDI). Calcule a meta de novo." };
if (A.origem) {
var E = q(z);
if ((A.origem.precoVenda != null && Math.abs(A.origem.precoVenda - D.preco) > 0.005) ||
(A.origem.incidencia != null && A.origem.incidencia !== E.incidencia) ||
(A.origem.arredondamento != null && A.origem.arredondamento !== E.arredondamento))
return { ok: false, motivo: "O orçamento mudou depois do cálculo — calcule de novo." };
}
return { ok: true };
}
function x(z, A) {
var B = w(z, A);
if (!B.ok) return B;
if (A.semMudanca) return { ok: true, aplicou: false, motivo: "O orçamento já está nesta meta (mesmo BDI e mesmas parcelas). Nada foi alterado." };
var C = A.depois, D = JSON.parse(JSON.stringify(z.bdi || {}));
var E = (D.modeloId && String(D.modeloId)) || "custom";
a.Orcamento.aplicarBdi(z, E, JSON.parse(JSON.stringify(C.params)));
z.bdi.percentual = C.percentual;
var F = s(z);
return { ok: true, aplicou: true, bdiAntes: D, depois: F };
}
var y = {
previa: j, bloqueio: k, lucroAtual: s,
resolverPorLucro: v, validar: w, aplicar: x,
_ESCALA: c
};
a.Margem = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : globalThis);
