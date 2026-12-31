/*RA:294cdf3830fe745ba54c452a0618a742:d309d63da71c9211061f00e820739b8a*/
(function (a) {
"use strict";
var b = 60;
function c(P) { return String(P == null ? "" : P).trim(); }
function d(P) {
return c(P).toLowerCase()
.replace(/[àáâãä]/g, "a").replace(/[éêë]/g, "e").replace(/[íï]/g, "i")
.replace(/[óôõö]/g, "o").replace(/[úü]/g, "u").replace(/ç/g, "c")
.replace(/[^a-z0-9]+/g, " ").trim();
}
function e(P) { var Q = parseFloat(P); return isNaN(Q) ? 0 : Q; }
function f(P) { return Math.round(e(P) * 100) / 100; }
function g(P) { return f(P).toFixed(2).replace(".", ","); }
function h(P, Q) {
var R = Date.parse(P), S = Date.parse(Q);
if (isNaN(R) || isNaN(S)) return null;
return Math.round((S - R) / 86400000);
}
function i(P) {
var Q = {};
n(P).forEach(function (R) { if (R && c(R.estornoDe)) Q[c(R.estornoDe)] = 1; });
return Q;
}
function j(P, Q) {
if (!P) return false;
if (c(P.estornoDe)) return false;
if (Q[c(P.id)]) return false;
if (c(P.status) === "cancelado") return false;
return true;
}
function k(P, Q) {
var R = c(Q); if (!R) return [];
var S = n(P), T = i(S), U = [];
S.forEach(function (V) {
if (!V) return;
if (c(V.docTipo) !== "PC" || c(V.docId) !== R) return;
if (!j(V, T)) return;
U.push(V);
});
return U;
}
function l(P, Q) {
var R = k(P, Q);
return R.length ? R[0] : null;
}
function m(P, Q) {
var R = "Compra " + c(Q && Q.numero) + " — ";
if (!c(Q && Q.numero)) return null;
var S = (P || []).filter(function (T) {
return T && !T.estornoDe && !T.docTipo && c(T.tipo) === "despesa"
&& c(T.desc).indexOf(R) === 0;
});
return S.length === 1 ? S[0] : null;
}
function n(P) { return Array.isArray(P) ? P : []; }
function o(P) {
if (!P) return [];
var Q = n(P.notas).filter(function (R) { return R && c(R.id); });
if (Q.length) {
return Q.map(function (R) {
return { id: c(R.id), numero: c(R.numero), valor: e(R.valor), em: c(R.em) };
});
}
if (c(P.notaId)) {
return [{ id: c(P.notaId), numero: c(P.notaNumero), valor: e(P.valorFaturado), em: c(P.vinculadoEm) }];
}
return [];
}
function p(P) {
if (!P) return [];
var Q = n(P.compras).filter(function (R) { return R && c(R.id); });
if (Q.length) {
return Q.map(function (R) { return { id: c(R.id), numero: c(R.numero), valor: e(R.valor) }; });
}
if (c(P.compraId)) return [{ id: c(P.compraId), numero: c(P.compraNumero), valor: e(P.valorTotal) }];
return [];
}
function q(P) {
return f(o(P).reduce(function (Q, R) { return Q + e(R.valor); }, 0));
}
var r = { rejeitado: 1, cancelado: 1 };
function s(P) { return !!r[c(P && P.status)]; }
function t(P) {
if (!P) return false;
if (c(P.status) === "recebido") return true;
return n(P.recebimentos).length > 0;
}
function u(P) {
if (!P) return 0;
if (c(P.status) === "recebido") return e(P.valor);
return f(n(P.recebimentos).reduce(function (Q, R) { return Q + e(R && R.valor); }, 0));
}
function v(P) {
var Q = u(P) - q(P);
return Q > 0.005 ? f(Q) : 0;
}
function w(P, Q) {
if (!Q || !c(Q.id)) return 0;
var R = k(P, Q.id).reduce(function (S, T) { return S + e(T.valor); }, 0);
return f(R + q(Q));
}
function x(P, Q) {
var R = n(P), S = i(R), T = {}, U = {};
R.forEach(function (V) {
if (!V) return;
if (c(V.docTipo) !== "PC" || !c(V.docId)) return;
if (!j(V, S)) return;
var W = c(V.docId);
T[W] = e(T[W]) + e(V.valor);
});
n(Q).forEach(function (V) {
if (!V || !c(V.id)) return;
U[c(V.id)] = f(e(T[c(V.id)]) + q(V));
});
return U;
}
function y(P) {
if (s(P)) return false;
if (!t(P)) return false;
if (!o(P).length) return true;
if (!(q(P) > 0)) return false;
return v(P) >= 0.01;
}
function z(P, Q) {
var R = n(P), S = f(Q);
if (!R.length) return [];
var T = R.map(function (Z) { return v(Z); });
var U = T.reduce(function (Z, _) { return Z + _; }, 0);
if (!(U > 0)) { T = R.map(function () { return 1; }); U = R.length; }
var V = [], W = 0, X;
for (X = 0; X < R.length; X++) {
var Y = (X === R.length - 1) ? f(S - W) : f(S * T[X] / U);
W = f(W + Y);
V.push(Y);
}
return V;
}
function A(P, Q, R, S) {
var T = n(Q).filter(Boolean);
var U = { pode: false, motivo: "", acao: "", itens: [], avisos: [],
valorNota: f(S), jaAlocado: 0, disponivel: 0,
somaSaldos: 0, dif: 0, difPct: 0 };
var V = p(P);
U.jaAlocado = f(V.reduce(function (ia, ja) { return ia + e(ja.valor); }, 0));
U.disponivel = f(U.valorNota - U.jaAlocado);
if (!T.length) {
U.motivo = "Escolha pelo menos um pedido — ou feche a caixa, se esta nota não é de pedido nenhum.";
return U;
}
if (V.length && U.disponivel < 0.01) {
U.motivo = "Esta nota já está inteira no(s) pedido(s) " + V.map(function (ia) { return ia.numero || ia.id; }).join(", ")
+ " (" + g(U.jaAlocado) + " de " + g(U.valorNota) + "). Para redistribuir, desfaça o vínculo primeiro.";
return U;
}
var W = z(T, U.disponivel), X = "", Y;
for (Y = 0; Y < T.length; Y++) {
var Z = T[Y], _ = o(Z), $ = false, aa;
for (aa = 0; aa < _.length; aa++) { if (c(_[aa].id) === c(P && P.id)) $ = true; }
if (s(Z)) {
X = "O pedido " + c(Z.numero) + " está " + c(Z.status)
+ " — nota fiscal não se vincula a pedido rejeitado ou cancelado. Se ele voltou a valer, reabra o pedido antes."; break;
}
if (!t(Z)) {
X = "O pedido " + c(Z.numero) + " ainda não recebeu nada — vincule depois que o material chegar."; break;
}
if (!o(Z).length && !(u(Z) > 0)) {
X = "Chegou material do pedido " + c(Z.numero) + ", mas ainda não há despesa dele para a nota substituir: este pedido não tem preço por item, então a despesa entra quando a entrega fechar."; break;
}
if ($) { X = "O pedido " + c(Z.numero) + " já está nesta nota."; break; }
if (_.length && !y(Z)) {
X = "O pedido " + c(Z.numero) + " já está vinculado a outra nota"
+ (q(Z) > 0 ? " e não tem saldo a faturar (" + g(q(Z)) + " de " + g(e(Z.valor)) + ")."
: " sem valor faturado — desfaça aquele vínculo antes de refazer, senão o mesmo pedido é faturado duas vezes.");
break;
}
var ba = k(R, Z.id);
var ca = [], da = 0, ea = 0, fa;
for (fa = 0; fa < ba.length; fa++) {
ea = f(ea + e(ba[fa].valor));
if (c(ba[fa].status) === "pago") { ca.push(ba[fa]); da = f(da + e(ba[fa].valor)); }
}
if (ca.length) {
X = "A despesa do pedido " + c(Z.numero) + " já foi PAGA (" + g(da)
+ (ba.length > ca.length ? ", de " + g(ea) + " lançados neste pedido" : "")
+ "). Não mexo em pagamento: estorne o pagamento antes de vincular, ou lance só a diferença.";
break;
}
var ga = [];
for (fa = 0; fa < ba.length; fa++) { ga.push(ba[fa].id); }
var ha = { compraId: c(Z.id), numero: c(Z.numero), valor: e(Z.valor),
jaFaturado: q(Z), saldo: v(Z), fatia: W[Y],
apagarIds: ga, apagarId: ga.length ? ga[0] : null,
parcial: _.length > 0 };
if (!ba.length && !ha.parcial) {
U.avisos.push("Não achei a despesa do pedido " + c(Z.numero) + " no Financeiro. Vou vincular os documentos assim mesmo; confira se sobrou algum lançamento antigo da compra para apagar à mão.");
}
U.somaSaldos = f(U.somaSaldos + ha.saldo);
U.itens.push(ha);
}
if (X) { U.motivo = X; U.itens = []; return U; }
U.pode = true;
U.acao = U.itens.filter(function (ia) { return ia.apagarId; }).length ? "substituir" : "vincular";
U.dif = f(U.disponivel - U.somaSaldos);
U.difPct = U.somaSaldos > 0 ? (U.dif / U.somaSaldos) * 100 : 0;
if (Math.abs(U.dif) >= 0.01) {
U.avisos.push((T.length > 1
? "Os " + T.length + " pedidos somam " + g(U.somaSaldos)
: "O pedido era " + g(U.somaSaldos))
+ " e a nota veio " + g(U.disponivel)
+ " (" + (U.dif > 0 ? "+" : "") + g(U.dif)
+ ", " + (U.difPct > 0 ? "+" : "") + f(U.difPct).toFixed(1).replace(".", ",") + "%).");
if (U.dif < 0) {
U.avisos.push("Ficam " + g(-U.dif) + " a faturar no(s) pedido(s): até a próxima nota chegar, o custo da obra mostra só o que foi faturado.");
}
}
return U;
}
function B(P, Q, R) {
var S = {}, T = [];
p(P).forEach(function (U) { S[c(U.id)] = 1; });
n(Q).forEach(function (U) {
if (!U || !S[c(U.id)]) return;
var V = l(R, U.id);
if (!V) return;
T.push({ compraId: c(U.id), numero: c(U.numero), apagarId: V.id,
valor: e(V.valor), pago: c(V.status) === "pago", despesa: V });
});
return T;
}
function C(P, Q, R, S) {
var T = {}, U = [];
n(Q).forEach(function (W) { if (W) T[c(W.id)] = W; });
var V = c(P && P.numero) || "s/n";
if (c(P && P.serie)) V += "/" + c(P.serie);
n(R && R.itens).forEach(function (W) {
var X = T[c(W.compraId)]; if (!X) return;
X.notas = o(X);
X.notas.push({ id: c(P.id), numero: V, valor: f(W.fatia), em: c(S) });
X.valorFaturado = q(X);
X.diferenca = f(X.valorFaturado - e(X.valor));
X.notaId = c(X.notas[0].id); X.notaNumero = c(X.notas[0].numero);
X.vinculadoEm = c(S);
U.push({ id: c(X.id), numero: c(X.numero), valor: f(W.fatia) });
});
P.compras = p(P).concat(U);
P.compraId = P.compras.length ? P.compras[0].id : "";
P.compraNumero = P.compras.length ? P.compras[0].numero : "";
return U;
}
function D(P, Q) {
var R = [], S = c(P && P.id);
n(Q).forEach(function (T) {
if (!T) return;
var U = o(T);
var V = U.filter(function (Y) { return c(Y.id) !== S; });
if (V.length === U.length) return;
var W = f(U.reduce(function (Y, Z) { return Y + (c(Z.id) === S ? e(Z.valor) : 0); }, 0));
T.notas = V;
if (V.length) {
T.valorFaturado = q(T);
T.diferenca = f(T.valorFaturado - e(T.valor));
T.notaId = V[0].id; T.notaNumero = V[0].numero;
R.push({ compraId: c(T.id), numero: c(T.numero), fatia: W, restaurar: null, aindaTem: V.length });
} else {
T.notaId = ""; T.notaNumero = ""; T.valorFaturado = null; T.diferenca = null; T.vinculadoEm = "";
var X = G(T);
T.despesaSubstituida = null; T.despesasSubstituidas = null;
R.push({ compraId: c(T.id), numero: c(T.numero), fatia: W,
restaurar: X.length ? X[0] : null, restaurarTodas: X, aindaTem: 0 });
}
});
P.compras = []; P.compraId = ""; P.compraNumero = "";
return R;
}
function E(P, Q, R) {
P = P || {};
var S = {};
(P.itens || []).forEach(function (X) {
var Y = d(X && X.pedido); if (Y) S[Y] = 1;
});
var T = d(P.parceiro), U = c(R) || c(P.dataEmissao);
var V = {};
p(P).forEach(function (X) { V[c(X.id)] = 1; });
var W = [];
(Q || []).forEach(function (X) {
if (!X) return;
if (!y(X)) return;
if (V[c(X.id)]) return;
var Y = "", Z = 0;
if (S[d(X.numero)]) {
Y = "o fornecedor citou este pedido na nota (xPed)"; Z = 3;
} else if (T && d(X.fornecedorNome) === T) {
var _ = h(X.dataRecebimento, U);
if (_ != null && _ >= -b && _ <= b) {
Y = "mesmo fornecedor, recebido " + (_ === 0 ? "hoje" : (Math.abs(_) + " dia(s) " + (_ > 0 ? "antes" : "depois"))); Z = 2;
}
}
if (!Z) return;
W.push({ compraId: X.id, numero: c(X.numero), valor: e(X.valor),
fornecedor: c(X.fornecedorNome), obraId: c(X.obraId),
dataRecebimento: c(X.dataRecebimento), motivo: Y, forca: Z,
jaFaturado: q(X), saldo: v(X) });
});
W.sort(function (X, Y) {
return (Y.forca - X.forca) || (Y.valor - X.valor) ||
(X.numero < Y.numero ? -1 : X.numero > Y.numero ? 1 : 0);
});
return W;
}
function F(P, Q, R) {
var S = E(P, Q, R);
var T = {};
p(P).forEach(function (W) { T[c(W.id)] = 1; });
var U = {};
S.forEach(function (W) { U[W.compraId] = 1; });
var V = [];
(Q || []).forEach(function (W) {
if (!W) return;
if (!y(W)) return;
if (T[c(W.id)]) return;
if (U[W.id]) return;
V.push({ compraId: W.id, numero: c(W.numero), valor: e(W.valor),
fornecedor: c(W.fornecedorNome), obraId: c(W.obraId),
dataRecebimento: c(W.dataRecebimento), motivo: "", forca: 0,
jaFaturado: q(W), saldo: v(W) });
});
V.sort(function (W, X) {
return (X.dataRecebimento < W.dataRecebimento ? -1 : X.dataRecebimento > W.dataRecebimento ? 1 : 0)
|| (W.numero < X.numero ? 1 : W.numero > X.numero ? -1 : 0);
});
return { sugeridos: S, outros: V, total: S.length + V.length };
}
function G(P) {
if (!P) return [];
var Q = n(P.despesasSubstituidas);
if (!Q.length && P.despesaSubstituida) Q = [P.despesaSubstituida];
var R = [];
Q.forEach(function (S) {
if (!S) return;
var T = {}, U;
for (U in S) { if (Object.prototype.hasOwnProperty.call(S, U)) T[U] = S[U]; }
delete T.id;
R.push(T);
});
return R;
}
function H(P) {
var Q = G(P);
return Q.length ? Q[0] : null;
}
function I(P) {
var Q = {}, R = {};
n(P).forEach(function (S) {
if (!S) return;
var T = String(S.docChave || ""); if (T) Q[T] = 1;
var U = String(S.docId || ""); if (U) R[U] = 1;
});
return { chave: Q, doc: R };
}
function J(P, Q) {
var R = String((P && P.chaveAcesso) || ""), S = String((P && P.id) || "");
if (R && Q.chave[R]) return true;
return !!(S && Q.doc[S]);
}
function K(P, Q) {
return J(P, I(Q));
}
var L = { cancelado: 1, rejeitado: 1 };
function M(P, Q, R) {
var S = {};
n(Q).forEach(function (aa) { if (aa && c(aa.id)) S[c(aa.id)] = aa; });
var T = n(R), U = i(T);
var V = I(T), W = {};
T.forEach(function (aa) {
if (!aa) return;
if (c(aa.docTipo) !== "PC" || !c(aa.docId)) return;
if (!j(aa, U)) return;
W[c(aa.docId)] = 1;
});
var X = [], Y = [], Z = [], _ = [], $ = 0;
n(P).forEach(function (aa) {
if (!aa || !c(aa.id)) return;
if (L[c(aa.status)]) return;
if (!t(aa)) return;
var ba = o(aa);
if (!ba.length) return;
var ca = !!W[c(aa.id)];
var da = [], ea = false, fa, ga;
for (fa = 0; fa < ba.length; fa++) {
var ha = S[c(ba[fa].id)], ia = "";
if (!ha) ia = "sumiu";
else {
var ja = p(ha), ka = false;
for (ga = 0; ga < ja.length; ga++) { if (c(ja[ga].id) === c(aa.id)) ka = true; }
if (!ka) ia = "nao-cita";
else if (!J(ha, V)) ia = "sem-lancamento";
}
if (ia === "sem-lancamento" && ca) continue;
if (!ia) { ea = true; }
else {
da.push({ id: c(ba[fa].id), numero: c(ba[fa].numero),
valor: e(ba[fa].valor), diag: ia });
}
}
if (ea || !da.length) return;
var la = G(aa);
var ma = f(la.reduce(function (pa, qa) { return pa + e(qa && qa.valor); }, 0));
var na = la.length > 0;
var oa = { compraId: c(aa.id), numero: c(aa.numero), obraId: c(aa.obraId),
fornecedor: c(aa.fornecedorNome), valorPedido: e(aa.valor),
mortas: da, restaurar: [], valor: 0, valorCopia: ma,
podeDevolver: false, temDespesa: ca, temCopia: na };
if (na && !ca) {
oa.restaurar = la; oa.valor = ma; oa.podeDevolver = true;
$ = f($ + ma);
X.push(oa);
} else if (!na && !ca) {
Y.push(oa);
} else if (!na && ca) {
Z.push(oa);
} else {
_.push(oa);
}
});
return { total: X.length, valor: $, itens: X,
semCopia: Y, presos: Z, revisar: _,
soltaveis: Y.length + Z.length + _.length };
}
function N(P, Q) {
if (!P) return false;
var R = c(Q);
var S = p(P);
var T = S.filter(function (U) { return c(U.id) !== R; });
if (T.length === S.length) return false;
P.compras = T;
P.compraId = T.length ? T[0].id : "";
P.compraNumero = T.length ? T[0].numero : "";
return true;
}
function O(P, Q, R, S) {
if (!P) return [];
var T = {};
n(Q).forEach(function (X) { if (X && c(X.id)) T[c(X.id)] = 1; });
var U = o(P).filter(function (X) { return !T[c(X.id)]; });
P.notas = U;
if (U.length) {
P.valorFaturado = q(P);
P.diferenca = f(P.valorFaturado - e(P.valor));
P.notaId = U[0].id; P.notaNumero = U[0].numero;
return U;
}
P.notaId = ""; P.notaNumero = ""; P.valorFaturado = null;
P.diferenca = null; P.vinculadoEm = "";
if (!R) {
var V = G(P);
if (V.length) {
var W = n(P.despesasOrfas);
V.forEach(function (X) {
X.arquivadoEm = c(S); X.arquivadoPor = "vinculo-morto";
W.push(X);
});
P.despesasOrfas = W;
}
}
P.despesaSubstituida = null; P.despesasSubstituidas = null;
return U;
}
a.CompraNota = {
candidatos: E, elegiveis: F,
planoVinculo: A, aplicarVinculo: C,
pendentesDeSubstituir: B,
desfazerVinculo: D, ratear: z,
vinculosMortos: M, soltarVinculoMorto: O,
soltarPedidoDaNota: N, notaTemLancamento: K,
notasDoPedido: o, pedidosDaNota: p,
faturado: q, saldoDoPedido: v, podeReceberNota: y,
despesaDaCompra: l, despesasDaCompra: k,
jaEDespesa: w, jaEDespesaPorPedido: x,
despesaAntigaDaCompra: m,
despesaARestaurar: H, despesasARestaurar: G,
recebeuAlgo: t, recebidoEmDinheiro: u,
pedidoMorto: s,
_chave: d, DIAS_JANELA: b
};
if (typeof module !== "undefined" && module.exports) module.exports = a.CompraNota;
})(typeof window !== "undefined" ? window : globalThis);
