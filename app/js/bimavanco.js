/*RA:3aded9122f05fbae477bdd9d951405b7:57cf6851bb5bb76b96fae91659fd06fd*/
(function (a) {
"use strict";
function b() {
if (a.BimTarefa) return a.BimTarefa;
if (typeof require === "function") { try { return require("./bimtarefa.js"); } catch (v) { } }
return null;
}
function c(v) { return String(v == null ? "" : v).trim(); }
function d(v) { var w = +v; return isFinite(w) ? w : 0; }
function e(v) { return Array.isArray(v) ? v : []; }
function f(v) { var w = b(); return w && w.dia ? w.dia(v) : c(v).slice(0, 10); }
var g = { rejeitada: 1, pendente: 1 };
var h = { pendente: 1 };
function i(v) {
var w = {}, x = [];
e(v && v.etapas).forEach(function (y) {
if (!y) return;
var z = c(y.id), A = c(y.nome);
var B = [];
e(y.itens).forEach(function (C) {
if (!C || !c(C.id)) return;
var D = d(C.quantidade) * d(C.custoUnitario);
w[c(C.id)] = { etapaId: z, etapaNome: A, valor: D, descricao: c(C.descricao), unidade: c(C.unidade) };
B.push(c(C.id));
});
x.push({ id: z, nome: A, itens: B });
});
return { porItem: w, etapas: x };
}
function j(v, w, x, y) {
var z = y || {};
var A = f(x);
var B = i(w);
var C = c(w && w.id);
var D = {}, E = 0, F = [], G = [], H = [], I = {}, J = null;
var K = e(v).filter(Boolean).slice().sort(function (P, Q) {
return String(k(P)).localeCompare(String(k(Q)));
});
K.forEach(function (P) {
var Q = c(P.numero) || c(P.id) || "(sem número)";
var R = c(P.status).toLowerCase();
if (h[R]) {
G.push({ rotulo: Q, quando: k(P), pct: d(P.percentual),
motivo: "Aguardando aprovação do fiscal — ainda não é obra feita." });
return;
}
if (g[R]) {
F.push({ rotulo: Q, motivo: "Boletim rejeitado — o fiscal recusou, então não é obra feita." });
return;
}
if (C && c(P.orcamentoId) && c(P.orcamentoId) !== C) {
F.push({ rotulo: Q, motivo: "É de outro orçamento." });
return;
}
var S = k(P);
if (!S) {
F.push({ rotulo: Q, motivo: "Sem data de período — não dá para posicioná-lo na linha do tempo." });
return;
}
if (A && S > A) return;
var T = e(P.itens).filter(function (U) { return U && c(U.itemId) && U.pctPeriodo != null; });
if (!T.length) {
H.push({ rotulo: Q, quando: S, valor: d(P.valor), modo: c(P.modo) });
return;
}
E++;
if (!J || S > J.quando) J = { rotulo: Q, quando: S };
T.forEach(function (U) {
var V = c(U.itemId);
if (!B.porItem[V]) {
I[V] = (I[V] || 0) + d(U.pctPeriodo);
return;
}
D[V] = Math.min(100, d(D[V]) + d(U.pctPeriodo));
});
});
var L = {}, M = {};
B.etapas.forEach(function (P) {
if (!P.itens.length) return;
var Q = 0, R = 0, S = 0;
P.itens.forEach(function (U) {
var V = B.porItem[U].valor, W = d(D[U]);
Q += V; R += V * W; S += W;
});
var T = P.id || P.nome;
if (Q > 0) { L[T] = R / Q; M[T] = "valor"; }
else { L[T] = S / P.itens.length; M[T] = "simples"; }
L[T] = Math.round(L[T] * 10) / 10;
if (P.nome && P.nome !== T && L[P.nome] === undefined) {
L[P.nome] = L[T]; M[P.nome] = M[T];
}
});
var N = {};
Object.keys(B.porItem).forEach(function (P) { N[P] = 1; });
var O = {};
Object.keys(L).forEach(function (P) { O[P] = 1; });
return {
data: A, porItem: D, porEtapa: L, ponderacao: M,
itensDoOrcamento: N, etapasDoOrcamento: O,
boletins: E, ignorados: F, pendentes: G, semDetalhe: H,
orfaos: Object.keys(I).map(function (P) { return { itemId: P, pct: I[P] }; }),
ultimo: J,
temFonte: E > 0
};
}
function k(v) {
return f(v && (v.periodoFim || v.data || v.periodoInicio));
}
function l(v, w, x) {
var y = v || {}, z = w || {};
var A = z.itensDoOrcamento || (x ? i(x).porItem : null);
var B = c(y.itemOrcId);
if (B) {
if (A && !A[B]) {
return { pct: null, fonte: "sem-fonte", motivo: 'A tarefa aponta para um item que não está mais neste orçamento.' };
}
return { pct: d(z.porItem && z.porItem[B]), fonte: "item", motivo: "" };
}
var C = c(y.etapaOrc);
if (C) {
var D = z.porEtapa ? z.porEtapa[C] : undefined;
if (D === undefined) {
return { pct: null, fonte: "sem-fonte", motivo: 'A tarefa aponta para uma etapa que não está mais neste orçamento.' };
}
return { pct: d(D), fonte: "etapa", ponderacao: (z.ponderacao || {})[C] || "valor", motivo: "" };
}
return { pct: null, fonte: "sem-fonte", motivo: "Esta tarefa não está ligada a nenhum item nem etapa do orçamento — o cronograma continua mandando nela." };
}
function m(v, w) {
var x = b(); if (!x) return 0;
var y = x.tarefa ? x.tarefa(v) : (v || {});
var z = f(w);
var A = y.previstoInicio, B = y.previstoFim;
if (!z || !A || !B) return 0;
if (z < A) return 0;
if (z >= B) return 100;
var C = x.diasEntre(A, B);
if (!(C > 0)) return 100;
return Math.max(0, Math.min(100, (x.diasEntre(A, z) / C) * 100));
}
function n(v) {
if (!v) return "";
if (!v.boletins) {
if (v.semDetalhe.length) {
return "Há " + v.semDetalhe.length + " boletim(ns) medido(s), mas nenhum com percentual por item do orçamento — " +
"medição por valor aberto ou por atividades não diz QUAIS serviços andaram. O cronograma continua mandando na simulação.";
}
if (v.pendentes && v.pendentes.length) {
return v.pendentes.length + " boletim(ns) de medição aguardando aprovação do fiscal — enquanto não forem aprovados, não contam como obra feita. A simulação mostra o plano.";
}
return "Nenhum boletim de medição aproveitável até aqui — a simulação mostra o plano.";
}
var w = v.boletins + " boletim(ns) de medição" + (v.ultimo ? ", o último fechando em " + v.ultimo.quando : "") + ".";
var x = [];
if (v.pendentes && v.pendentes.length) x.push(v.pendentes.length + " aguardando aprovação do fiscal");
if (v.semDetalhe.length) x.push(v.semDetalhe.length + " sem percentual por item (valor aberto ou atividades)");
if (v.ignorados.length) x.push(v.ignorados.length + " fora da conta");
if (v.orfaos.length) x.push(v.orfaos.length + " item(ns) medido(s) que não estão mais no orçamento");
return w + (x.length ? " Fora: " + x.join(" · ") + "." : "");
}
var o = [
{ ate: 0, id: "nada", cor: "#94a3b8", rotulo: "Nada medido" },
{ ate: 50, id: "inicio", cor: "#f59e0b", rotulo: "Começou (até 50%)" },
{ ate: 100, id: "avanc", cor: "#84cc16", rotulo: "Mais da metade" },
{ ate: Infinity, id: "ok", cor: "#16a34a", rotulo: "Medido por inteiro" }
];
function p(v) {
var w = d(v);
if (w <= 0) return o[0];
if (w < 50) return o[1];
if (w < 100) return o[2];
return o[3];
}
function q(v, w) {
var x = w || {};
var y = {}, z = [];
e(v).forEach(function (A) {
if (!A) return;
var B = c(A.categoria), C = c(A.itemId);
if (!B || !C) return;
var D = x.itensDoOrcamento;
if (D && !D[C]) {
z.push({ categoria: B, itemId: C, itemDescricao: c(A.itemDescricao) });
return;
}
var E = d(x.porItem && x.porItem[C]);
if (y[B] === undefined || E > y[B].pct) {
y[B] = { pct: E, itemId: C, itemDescricao: c(A.itemDescricao) };
}
});
return { porCategoria: y, semItem: z };
}
function r(v, w, x) {
var y = x || {};
var z = w || {};
var A = {}, B = [], C = [], D = {}, E = 0;
e(v).forEach(function (G) {
if (!G) return;
var H = c(G.categoria);
var I = z[H];
if (!I) { B.push({ categoria: H, nElementos: d(G.nElementos), unidade: c(G.unidade) }); return; }
if (!e(G.chaves).length) {
C.push(H);
return;
}
var J = p(I.pct);
var K = D[J.id] || (D[J.id] = { id: J.id, cor: J.cor, rotulo: J.rotulo, categorias: [], nPecas: 0 });
K.categorias.push({ categoria: H, pct: Math.round(d(I.pct) * 10) / 10, itemDescricao: I.itemDescricao });
e(G.chaves).forEach(function (L) { if (L) { A[L] = J.cor; K.nPecas++; E++; } });
});
var F = o.map(function (G) { return D[G.id]; }).filter(Boolean);
return {
pinturas: A, legenda: F, semElo: B, semChaves: C,
nPintadas: E, nCategorias: Object.keys(z).length
};
}
function s(v, w, x, y) {
var z = y || {};
var A = i(x).porItem;
var B = w || {};
var C = z.categoriasNoModelo || null;
var D = {};
e(v).forEach(function (N) { if (N && c(N.itemId)) D[c(N.itemId)] = c(N.categoria); });
var E = {}, F = 0, G = 0, H = 0;
var I = 0, J = 0, K = 0, L = {};
e(v).forEach(function (N) {
if (!N) return;
var O = c(N.itemId);
if (!O || E[O] || !A[O]) return;
E[O] = 1;
var P = d(A[O].valor);
var Q = P * (d(B.porItem && B.porItem[O]) / 100);
var R = D[O];
if (C && R && !C[R]) {
K++; I += P; J += Q; L[R] = 1;
return;
}
H++; F += P; G += Q;
});
var M = 0;
Object.keys(A).forEach(function (N) { M += d(A[N].valor); });
return {
nItens: H, total: Math.round(F * 100) / 100, medido: Math.round(G * 100) / 100,
pct: F > 0 ? Math.round((G / F) * 1000) / 10 : 0,
totalOrcamento: Math.round(M * 100) / 100,
coberturaDoModelo: M > 0 ? Math.round((F / M) * 1000) / 10 : 0,
foraDoModelo: {
nItens: K, total: Math.round(I * 100) / 100, medido: Math.round(J * 100) / 100,
categorias: Object.keys(L)
}
};
}
function t(v, w) {
if (!v) return "";
if (!v.nPintadas) {
if (v.semChaves.length) return "O levantamento foi feito sem as chaves das peças — recarregue os quantitativos para pintar.";
return "Nenhuma categoria do modelo está ligada ao orçamento ainda. Ligue em \"Conferir com o orçamento\".";
}
var x = v.nPintadas + " peça(s) pintadas em " + v.legenda.reduce(function (y, z) { return y + z.categorias.length; }, 0) + " categoria(s).";
if (w && w.nItens) {
x += " Do que está ligado ao modelo (" + w.coberturaDoModelo + "% do orçamento), " + w.pct + "% já foi medido.";
}
if (v.semElo.length) x += " " + v.semElo.length + " categoria(s) sem elo ficaram com a cor original — o app não sabe o avanço delas.";
return x;
}
var u = {
NAO_CONTA: g,
FAIXAS: o,
avancoEm: j,
pctPorCategoria: q,
pinturaDeAvanco: r,
dinheiroLigado: s,
frasePintura: t,
_faixaDe: p,
pctDaTarefa: l,
planejadoEm: m,
fraseAvanco: n,
_mapaDoOrcamento: i,
_quandoFechou: k
};
a.BimAvanco = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : this);
