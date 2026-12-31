/*RA:7670fbe86552e14c82e4d0a9cc69a19d:49a4d11d93b6ba96b46e4f95e19f68b3*/
(function (a) {
"use strict";
var b = "bim_orc_vinculos";
function c() {
if (a.Util) return a.Util;
if (typeof require === "function") { try { return require("./util.js"); } catch (A) { } }
return null;
}
function d(A) { return String(A == null ? "" : A).trim(); }
function e(A) { var B = +A; return isFinite(B) ? B : 0; }
function f(A) { return Array.isArray(A) ? A : []; }
function g(A) {
var B = c();
if (B && B.unidadeChave) return B.unidadeChave(A);
return d(A).toLowerCase().replace(/²/g, "2").replace(/³/g, "3").replace(/[^a-z0-9]/g, "");
}
function h(A, B) { return g(A) === g(B); }
function i(A) {
var B = c();
var C = B && B.normalizar ? B.normalizar(A) : d(A).toLowerCase();
return C.replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}
var j = { de: 1, do: 1, da: 1, dos: 1, das: 1, em: 1, para: 1, com: 1, e: 1, a: 1, o: 1, no: 1, na: 1, um: 1, uma: 1, por: 1, m: 1, m2: 1, m3: 1, un: 1, kg: 1 };
function k(A) {
if (A.length > 4 && A.slice(-3) === "oes") return A.slice(0, -3) + "ao";
if (A.length > 3 && A.slice(-1) === "s") return A.slice(0, -1);
return A;
}
function l(A) {
var B = {}, C = [];
i(A).split(" ").forEach(function (D) {
if (!D || D.length <= 2 || j[D]) return;
if (/^[0-9]+$/.test(D)) return;
var E = k(D);
if (j[E] || B[E]) return;
B[E] = 1; C.push(E);
});
return C;
}
var m = 0.95;
function n(A, B) {
var C = l(A), D = l(B);
var E = { confianca: 0, cobertura: 0, comum: 0, deCategoria: C.length, extras: D.length, palavras: [] };
if (!C.length || !D.length) return E;
var F = {}, G = [];
D.forEach(function (L) { F[L] = 1; });
C.forEach(function (L) { if (F[L]) G.push(L); });
if (!G.length) return E;
var H = {};
C.forEach(function (L) { H[L] = 1; });
var I = D.filter(function (L) { return !H[L]; }).length;
var J = G.length / C.length;
var K = J * (1 - Math.min(0.3, I * 0.04));
return {
confianca: Math.round(Math.min(m, K) * 100) / 100,
cobertura: Math.round(J * 100) / 100,
comum: G.length, deCategoria: C.length, extras: I,
palavras: G
};
}
function o(A, B) { return n(A, B).confianca; }
function p(A) {
A = A || {};
var B = d(A.obraId), C = d(A.orcamentoId), D = d(A.itemId);
var E = d(A.categoria);
if (!B || !C || !D || !E) return null;
return {
id: d(A.id) || (C + ":" + D),
obraId: B,
orcamentoId: C,
etapaId: d(A.etapaId),
itemId: D,
itemDescricao: d(A.itemDescricao),
itemUnidade: d(A.itemUnidade),
categoria: E,
unidade: d(A.unidade),
qtdModelo: e(A.qtdModelo),
qtdOrcada: e(A.qtdOrcada),
fonte: d(A.fonte),
conferidoEm: d(A.conferidoEm),
criadoPor: d(A.criadoPor)
};
}
function q(A, B, C) {
var D = C || {};
var E = D.minimo === undefined ? 0.28 : e(D.minimo);
var F = f(A && A.linhas);
var G = f(B);
var H = {};
f(D.jaVinculados).forEach(function (J) { if (J) H[d(J.itemId)] = d(J.categoria); });
var I = [];
F.forEach(function (J) {
var K = d(J.unidade);
var L = 0, M = [];
G.forEach(function (N) {
if (!N) return;
if (!h(N.unidade, K)) return;
L++;
var O = H[d(N.id)];
if (O && O !== d(J.categoria)) return;
var P = n(J.categoria, N.descricao);
if (P.confianca < E) return;
M.push({
itemId: d(N.id), etapaId: d(N.etapaId),
descricao: d(N.descricao), unidade: d(N.unidade),
quantidade: e(N.quantidade), confianca: P.confianca,
comum: P.comum, deCategoria: P.deCategoria, extras: P.extras, palavras: P.palavras,
jaVinculado: O === d(J.categoria)
});
});
M.sort(function (N, O) {
if (O.confianca !== N.confianca) return O.confianca - N.confianca;
return N.extras - O.extras;
});
I.push({
categoria: d(J.categoria),
unidade: K,
qtdModelo: e(J.quantidade),
fonte: d(J.fonte),
nElementos: e(J.nElementos),
candidatos: M.slice(0, 3),
naUnidade: L,
motivo: M.length ? "" : (
L
? "Nenhum dos " + L + " itens em " + K + " tem nome parecido com esta categoria."
: "Nenhum item do orçamento está em " + K + "."
)
});
});
return I;
}
var r = { ifc: 1, contagem: 1 };
function s(A, B, C, D) {
var E = D || {};
var F = E.toleranciaPct === undefined ? 5 : e(E.toleranciaPct);
var G = E.toleranciaAbs === undefined ? 0.5 : e(E.toleranciaAbs);
var H = {};
f(B && B.linhas).forEach(function (P) { H[d(P.categoria)] = P; });
var I = {};
f(C).forEach(function (P) { if (P && d(P.id)) I[d(P.id)] = P; });
var J = [], K = [], L = [];
f(A).forEach(function (P) {
if (!P) return;
var Q = I[d(P.itemId)];
if (!Q) {
K.push({ vinculo: P, motivo: 'O item "' + d(P.itemDescricao) + '" não está mais neste orçamento.' });
return;
}
var R = H[d(P.categoria)];
if (!R) {
L.push({ vinculo: P, item: Q, motivo: 'O modelo aberto não tem mais a categoria "' + d(P.categoria) + '".' });
return;
}
if (!h(Q.unidade, R.unidade)) {
L.push({
vinculo: P, item: Q,
motivo: "Unidades deixaram de bater: o orçamento está em " + d(Q.unidade) + " e o modelo mede em " + d(R.unidade) + ". Não dá para comparar — e converter seria inventar um fator."
});
return;
}
var S = e(Q.quantidade), T = e(R.quantidade);
var U = T - S;
var V = S > 0 ? (U / S) * 100 : (T > 0 ? 100 : 0);
var W = Math.abs(U) > G && Math.abs(V) > F;
J.push({
itemId: d(Q.id),
descricao: d(Q.descricao),
unidade: d(Q.unidade),
categoria: d(P.categoria),
qtdOrcada: S,
qtdModelo: T,
diferenca: Math.round(U * 100) / 100,
percentual: Math.round(V * 10) / 10,
diverge: W,
fonte: d(R.fonte),
confiavel: r[d(R.fonte)] === 1,
nElementos: e(R.nElementos)
});
});
var M = {};
f(A).forEach(function (P) { if (P) { M["cat:" + d(P.categoria)] = 1; M["itm:" + d(P.itemId)] = 1; } });
var N = f(B && B.linhas)
.filter(function (P) { return !M["cat:" + d(P.categoria)]; })
.map(function (P) { return { categoria: d(P.categoria), unidade: d(P.unidade), quantidade: e(P.quantidade), fonte: d(P.fonte) }; });
J.sort(function (P, Q) { return Math.abs(Q.percentual) - Math.abs(P.percentual); });
var O = J.filter(function (P) { return P.diverge; });
return {
linhas: J,
divergentes: O,
orfaos: K,
semMedida: L,
semOrcamento: N,
conferidos: J.length,
tolerancia: { pct: F, abs: G },
medidosNoIfc: J.filter(function (P) { return P.confiavel; }).length
};
}
function t(A) {
if (!A) return "";
if (!A.conferidos) return "Nenhum item do orçamento está ligado ao modelo ainda.";
if (!A.divergentes.length) {
return "Os " + A.conferidos + " itens ligados batem com o modelo, dentro de " +
A.tolerancia.pct + "%." + (A.semOrcamento.length ? " Mas o modelo mede " + A.semOrcamento.length + " categoria(s) que ninguém orçou." : "");
}
var B = A.divergentes[0];
return A.divergentes.length + " de " + A.conferidos + " itens divergem do modelo. O maior: " +
B.descricao + " — orçado " + B.qtdOrcada + " " + B.unidade +
", o modelo mede " + B.qtdModelo + " (" + (B.percentual > 0 ? "+" : "") + B.percentual + "%).";
}
function u(A) {
if (!A) return null;
if (!A.confiavel) {
var B = d(A.fonte);
var C = B === "misto" ? "Parte desta quantidade foi ESTIMADA pela caixa envolvente das peças e parte veio do IFC."
: (B === "sem-medida" ? "Estas peças não trouxeram geometria nem quantitativo: a quantidade é só a CONTAGEM delas."
: "Esta quantidade foi ESTIMADA pela caixa envolvente das peças, não medida no IFC.");
return { itemId: A.itemId, quantidade: A.qtdModelo, aviso: C + " Confira antes de fechar o preço." };
}
return { itemId: A.itemId, quantidade: A.qtdModelo, aviso: "" };
}
var v = [
{ id: "estimado", cor: "#a855f7", rotulo: "Diferença não conclusiva (quantidade não medida no IFC)" },
{ id: "ok", cor: "#16a34a", rotulo: "Bate com o orçamento" },
{ id: "falta", cor: "#ea580c", rotulo: "O modelo tem MAIS do que foi orçado" },
{ id: "sobra", cor: "#0ea5e9", rotulo: "O modelo tem MENOS do que foi orçado" }
];
function w(A) {
if (!A) return null;
if (!A.confiavel) return v[0];
if (!A.diverge) return v[1];
return e(A.percentual) > 0 ? v[2] : v[3];
}
function x(A, B) {
var C = {};
f(B && B.linhas).forEach(function (J) { C[d(J.categoria)] = J; });
var D = {}, E = {}, F = [], G = [], H = 0;
f(A).forEach(function (J) {
if (!J) return;
var K = d(J.categoria);
var L = C[K];
if (!L) { F.push({ categoria: K, nElementos: e(J.nElementos) }); return; }
if (!f(J.chaves).length) { G.push(K); return; }
var M = w(L);
var N = E[M.id] || (E[M.id] = { id: M.id, cor: M.cor, rotulo: M.rotulo, categorias: [], nPecas: 0 });
N.categorias.push({
categoria: K, percentual: e(L.percentual),
qtdOrcada: e(L.qtdOrcada), qtdModelo: e(L.qtdModelo), unidade: d(L.unidade),
descricao: d(L.descricao), fonte: d(L.fonte)
});
f(J.chaves).forEach(function (O) { if (O) { D[O] = M.cor; N.nPecas++; H++; } });
});
Object.keys(E).forEach(function (J) {
E[J].categorias.sort(function (K, L) { return Math.abs(L.percentual) - Math.abs(K.percentual); });
});
var I = v.map(function (J) { return E[J.id]; }).filter(Boolean);
return { pinturas: D, legenda: I, semElo: F, semChaves: G, nPintadas: H };
}
function y(A) {
if (!A) return "";
if (!A.nPintadas) {
if (A.semChaves.length) return "O levantamento foi feito sem as chaves das peças — recarregue os quantitativos para pintar.";
return "Nenhuma categoria do modelo está ligada ao orçamento ainda.";
}
var B = {};
A.legenda.forEach(function (E) { B[E.id] = E; });
var C = [];
if (B.falta) C.push(B.falta.categorias.length + " com MAIS no modelo do que no orçamento");
if (B.sobra) C.push(B.sobra.categorias.length + " com MENOS");
if (B.ok) C.push(B.ok.categorias.length + " batendo");
var D = A.nPintadas + " peça(s) pintadas: " + (C.join(", ") || "—") + ".";
if (B.estimado) {
D += " " + B.estimado.categorias.length + " categoria(s) em roxo NÃO foram medidas no IFC (caixa envolvente, mistura ou sem medida) — "
+ "a diferença ali é da medição, não do orçamento, e não se conclui nada dela sem um IFC com quantitativos.";
}
if (A.semElo.length) D += " " + A.semElo.length + " categoria(s) sem elo ficaram com a cor original.";
return D;
}
var z = {
ENTIDADE: b,
vinculo: p,
sugerir: q,
conferir: s,
fraseConferencia: t,
instrucaoAplicar: u,
FAIXAS_DIV: v,
pinturaDeDivergencia: x,
fraseDivergencia: y,
_faixaDaDivergencia: w,
_semelhanca: o,
_detalhe: n,
_palavras: l,
_mesmaUnidade: h
};
a.BimOrc = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : this);
