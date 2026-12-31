/*RA:d0372140391ee5d73e9b881a6189fb12:4380d8f6ca05d7ed829c5cac1d950df1*/
(function (a) {
"use strict";
function b(k) { return k == null ? "" : String(k); }
function c(k) { return Object.prototype.toString.call(k) === "[object Array]" ? k : []; }
function d(k) { k = Number(k); return isFinite(k) ? k : 0; }
function e(k) {
if (a.Util && Util.normalizar) return Util.normalizar(k);
return b(k).toLowerCase().replace(/\s+/g, " ").trim();
}
function f(k) { return (a.Util && Util.unidadeChave) ? Util.unidadeChave(k) : e(k).replace(/[^a-z0-9]/g, ""); }
function g(k) { return (a.Util && Util.fmtNum) ? Util.fmtNum(k, 2) + "%" : d(k).toFixed(2) + "%"; }
var h = { erro: 0, alerta: 1, info: 2 };
function i(k, l) {
return { numero: b(k.numero), etapaId: b(k.etapaId), itemId: b(k.itemId), codigo: b(k.codigo), descricao: b(k.descricao), detalhe: l || "" };
}
var j = {};
j.conferir = function (k, l) {
l = l || {};
var m = a.Orcamento, n = [], o = [], p = [];
if (!k || !m || !m.calcular) return { grupos: [], contagem: { erro: 0, alerta: 0, info: 0 }, verificadas: [], naoVerificadas: [{ chave: "tudo", motivo: "Orçamento ou motor de cálculo indisponível." }], ok: false };
var q = m.calcular(k), r = c(q.linhas);
function s(F) { if (F.ocorrencias && !F.ocorrencias.length && !F.semItens) return; n.push(F); }
function t(F) { try { return !!(m._travadoOrgao && m._travadoOrgao(k, F)); } catch (G) { return false; } }
o.push("sem-preco");
var u = m.itensSemPreco ? m.itensSemPreco(k) : [];
var v = {}; r.forEach(function (F) { v[F.numero] = F; });
s({ chave: "sem-preco", tom: "erro", titulo: "Itens sem preço",
texto: "Custo unitário zerado. A proposta não pode ser finalizada assim: cote e preencha, ou retire o item.",
ocorrencias: u.map(function (F) { return i(v[F.numero] || F, ""); }) });
o.push("qtd-zero");
s({ chave: "qtd-zero", tom: "erro", titulo: "Itens com quantidade zero",
texto: "Item com quantidade zero não entra no valor, mas sai na planilha. Informe a quantidade ou retire o item.",
ocorrencias: r.filter(function (F) { return !F.opcional && !(d(F.quantidade) > 0); }).map(function (F) { return i(F, ""); }) });
o.push("bdi");
var w = d(k.bdi && k.bdi.percentual);
if (!(w > 0)) {
s({ chave: "bdi-zero", tom: "alerta", titulo: "BDI zerado", semItens: true, ocorrencias: [],
texto: "O orçamento está sem BDI: o preço de venda é igual ao custo, sem lucro, administração e impostos. Se for intencional, ignore; senão, defina o BDI em Parâmetros." });
} else if (a.Bdi && Bdi.avisoFaixa && Bdi.FAIXAS_TCU) {
var x = l.tipoObra && Bdi.FAIXAS_TCU[l.tipoObra] ? l.tipoObra : "edificacoes";
var y = Bdi.avisoFaixa(w, x);
if (y) s({ chave: "bdi-faixa", tom: "alerta", titulo: "BDI fora da faixa do TCU", semItens: true, ocorrencias: [], texto: y });
} else {
p.push({ chave: "bdi-faixa", motivo: "Tabela de faixas do TCU indisponível." });
}
o.push("duplicado");
var z = {}, A = [];
r.forEach(function (F) {
var G = F.item || {};
if (!b(F.codigo).trim() || t(G)) return;
var H = F.etapaId + "|" + (F.subEtapaId || "") + "|" + b(F.codigo).trim() + "|" + e(F.descricao) + "|" + f(F.unidade);
if (z[H]) { if (z[H].n === 1) A.push(i(z[H].L, "primeira ocorrência")); z[H].n++; A.push(i(F, "repete o item " + z[H].L.numero)); }
else z[H] = { L: F, n: 1 };
});
s({ chave: "duplicado", tom: "alerta", titulo: "Itens repetidos na mesma etapa",
texto: "Mesmo código, descrição e unidade duas vezes no mesmo grupo. Pode ser intencional (locais diferentes); se não for, some as quantidades num item só.",
ocorrencias: A });
o.push("parcelas");
s({ chave: "parcelas", tom: "alerta", titulo: "Parcelas que não fecham com o custo unitário",
texto: "A soma de mão de obra, material e equipamento do item é diferente do custo unitário. A curva ABC, o resumo por parcela e o analítico vão mostrar um valor e a planilha outro.",
ocorrencias: r.filter(function (F) {
var G = F.item || {}, H = d(G.custoMO), I = d(G.custoMAT), J = d(G.custoEQ);
if (!(H + I + J > 0)) return false;
var K = G.modoCusto === "mo" ? H : (G.modoCusto === "matEq" ? I + J : H + I + J);
return Math.abs(K - d(G.custoUnitario)) > 0.011;
}).map(function (F) {
var G = F.item, H = d(G.custoMO), I = d(G.custoMAT), J = d(G.custoEQ);
var K = G.modoCusto === "mo" ? H : (G.modoCusto === "matEq" ? I + J : H + I + J);
return i(F, "parcelas somam " + K.toFixed(2).replace(".", ",") + "; custo unitário " + d(G.custoUnitario).toFixed(2).replace(".", ","));
}) });
if (typeof l.resolver === "function") {
o.push("unidade-base");
var B = 0;
s({ chave: "unidade-base", tom: "alerta", titulo: "Unidade diferente da base de preço",
texto: "O item está numa unidade e a composição da base em outra. O preço unitário da base vale para a unidade dela: confira a quantidade ou troque a unidade.",
ocorrencias: r.filter(function (F) {
var G = F.item || {}, H = b(G.baseFonte || G.origem).toUpperCase(), I = b(F.codigo).trim();
if (!I || !H || H === "PROPRIO" || H === "PROPRIA") return false;
var J = null; try { J = l.resolver(H, I); } catch (K) { J = null; }
if (!J) { B++; return false; }
return f(J.unidade) && f(F.unidade) && f(J.unidade) !== f(F.unidade);
}).map(function (F) {
var G = F.item, H = l.resolver(b(G.baseFonte || G.origem).toUpperCase(), b(F.codigo).trim());
return i(F, "item em " + b(F.unidade) + "; base em " + b(H.unidade));
}) });
if (B) p.push({ chave: "unidade-base", motivo: B + " item(ns) com código de uma base que não está instalada agora: a unidade deles não foi conferida." });
} else {
p.push({ chave: "unidade-base", motivo: "Bases de preço indisponíveis: a unidade dos itens contra a base não foi conferida." });
}
var C = a.Licitacao;
if (C && C.ativo && C.ativo(k)) {
o.push("licitacao");
var D = null; try { D = C.avisos(k); } catch (F) { D = null; }
if (!D) p.push({ chave: "licitacao", motivo: "Os avisos da licitação não puderam ser calculados." });
else c(D.resumo).forEach(function (F) {
var G = F.tom === "erro" ? "erro" : (F.tom === "alerta" ? "alerta" : "info");
var H = F.chave === "itens" ? c(D.itens).map(function (I) { return { numero: b(I.numero), itemId: b(I.itemId), codigo: b(I.codigo), descricao: b(I.descricao), detalhe: "acima da referência em " + g(I.excessoPct) }; }) : [];
n.push({ chave: "licitacao-" + b(F.chave), tom: G, titulo: "Licitação", texto: b(F.texto), ocorrencias: H, semItens: !H.length });
});
}
n.sort(function (F, G) { return h[F.tom] - h[G.tom]; });
var E = { erro: 0, alerta: 0, info: 0 };
n.forEach(function (F) { E[F.tom]++; });
return { grupos: n, contagem: E, verificadas: o, naoVerificadas: p, itens: r.length,
ok: E.erro === 0 && E.alerta === 0 };
};
a.OrcConferencia = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
