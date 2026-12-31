/*RA:0f8b02ffa1cd9de8eea0511ef4584b48:0a4cc75436e3a64ad0214a67cbf90e24*/
(function (a) {
"use strict";
var b = a.Avanco;
if (!b && typeof require !== "undefined") { try { b = require("./avancoservico.js"); } catch (J) {} }
function c(J) {
if (typeof J === "number") return isFinite(J) ? J : 0;
if (J == null) return 0;
var K = String(J).trim();
if (!K) return 0;
K = K.replace(/[^0-9.,\-]/g, "");
if (!K) return 0;
var L = K.indexOf(",") > -1, M = K.indexOf(".") > -1;
if (L && M) {
if (K.lastIndexOf(",") > K.lastIndexOf(".")) K = K.replace(/\./g, "").replace(",", ".");
else K = K.replace(/,/g, "");
} else if (L) {
K = (K.match(/,/g) || []).length > 1 ? K.replace(/,/g, "") : K.replace(",", ".");
} else if (M && (K.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(K)) K = K.replace(/\./g, "");
else { var N = K.lastIndexOf("."); K = K.slice(0, N).replace(/\./g, "") + "." + K.slice(N + 1); }
} else if (M && /^-?\d{1,3}(\.\d{3})+$/.test(K) && !/^-?0\./.test(K)) {
K = K.replace(/\./g, "");
}
var O = parseFloat(K);
return isFinite(O) ? O : 0;
}
function d(J) { return String(J == null ? "" : J).trim(); }
function e(J) {
var K = d(J).toLowerCase();
if (K.normalize) K = K.normalize("NFD").replace(/[̀-ͯ]/g, "");
return K.replace(/\s+/g, " ");
}
function f(J) { return Math.round(J * 100) / 100; }
function g(J) { return Math.round(J * 10) / 10; }
function h(J) { return (J < 10 ? "0" : "") + J; }
var i = "Sem etapa";
if (!b || !b.chaveServico) {
throw new Error("fisico.js exige avancoservico.js carregado antes (identidade de serviço).");
}
function j(J) { return b.chaveServico(J); }
function k(J) {
var K = {};
function L(M, N) { if (M && K[M] === undefined) K[M] = N; }
(J || []).forEach(function (M) {
if (!M) return;
var N = c(M.valorUnitario != null ? M.valorUnitario : M.precoUnitario);
if (!(N > 0)) return;
var O = e(M.unidade);
L(j(M), N);
var P = d(M.codigo) || d(M.numero);
if (P) L("c|" + e(P) + "|" + O, N);
var Q = e(M.descricao);
if (Q) L("d|" + Q + "|" + O, N);
});
return K;
}
function l(J, K) {
if (!J || !K) return 0;
var L = e(K.unidade);
var M = j(K);
if (M && J[M] !== undefined) return J[M];
var N = d(K.numero) || d(K.codigo);
if (N) { var O = "c|" + e(N) + "|" + L; if (J[O] !== undefined) return J[O]; }
var P = e(K.descricao);
if (P) { var Q = "d|" + e(P) + "|" + L; if (J[Q] !== undefined) return J[Q]; }
return 0;
}
function m(J, K, L) {
var M = L || {};
var N = k(M.precos);
var O = (M.estados && M.estados.length) ? M.estados : null;
var P = {}, Q = [];
(J || []).forEach(function (R) {
if (!R) return;
if (K && d(R.obraId) !== d(K)) return;
if (M.ate && d(R.data) && d(R.data) > M.ate) return;
if (M.de && d(R.data) && d(R.data) < M.de) return;
if (O) {
var S = d(R.estado) || d(R.status);
if (O.indexOf(S) < 0) return;
}
(R.atividadesItens || R.servicos || R.ativ || []).forEach(function (T) {
var U = j(T);
if (!U) return;
if (!P[U]) {
P[U] = {
chave: U, etapa: d(T.etapa) || i,
descricao: d(T.descricao), numero: d(T.numero) || d(T.codigo),
unidade: d(T.unidade), origem: d(T.origem),
refId: d(T.refId), codigo: d(T.codigo),
etapaId: d(T.etapaId),
previsto: 0, executado: 0, refeito: 0, lancamentos: []
};
Q.push(U);
}
var V = P[U];
if (V.etapa === i && d(T.etapa)) V.etapa = d(T.etapa);
if (!V.etapaId && d(T.etapaId)) V.etapaId = d(T.etapaId);
var W = c(T.qtdPrevista);
if (W > V.previsto) V.previsto = W;
var X = c(T.qtdExecutada);
if (X && d(T.situacao) === "retrabalho") {
V.refeito = f((V.refeito || 0) + X);
return;
}
if (X) {
V.executado = f(V.executado + X);
V.lancamentos.push({ data: d(R.data), rdoId: d(R.id), numero: d(R.numero), qtd: X });
}
});
});
return Q.map(function (R) {
var S = P[R];
S.valorUnitario = l(N, S);
S.peso = (S.valorUnitario > 0 && S.previsto > 0) ? f(S.valorUnitario * S.previsto) : 0;
S.temPeso = S.peso > 0;
S.temPrevisto = S.previsto > 0;
S.saldo = S.temPrevisto ? f(S.previsto - S.executado) : 0;
S.pct = S.temPrevisto ? g((S.executado / S.previsto) * 100) : null;
S.excedeu = S.temPrevisto && S.executado > S.previsto;
S.excedente = S.excedeu ? f(S.executado - S.previsto) : 0;
S.concluido = S.temPrevisto && S.executado >= S.previsto;
S.lancamentos.sort(function (T, U) { return String(T.data).localeCompare(String(U.data)); });
return S;
}).sort(function (R, S) {
if (R.etapa !== S.etapa) return R.etapa.localeCompare(S.etapa, "pt-BR");
var T = R.numero || "", U = S.numero || "";
if (T && U && T !== U) return T.localeCompare(U, "pt-BR", { numeric: true });
return R.descricao.localeCompare(S.descricao, "pt-BR");
});
}
function n(J) {
var K = (J || []).filter(function (R) { return R.temPrevisto; });
var L = (J || []).filter(function (R) { return !R.temPrevisto; });
if (!K.length) {
return { pct: null, base: "indisponivel", itens: 0, itensSemPrevisto: L.length,
pesoTotal: 0, pesoExecutado: 0, itensSemPeso: 0, excedentes: 0 };
}
var M = K.filter(function (R) { return R.temPeso; });
var N = M.length >= Math.ceil(K.length * 0.6);
var O = 0, P = 0, Q = 0;
K.forEach(function (R) {
var S = N ? (R.temPeso ? R.peso : 0) : 1;
if (!S) return;
var T = Math.min(1, R.executado / R.previsto);
O += S;
P += S * T;
if (R.excedeu) Q++;
});
if (!(O > 0)) {
return { pct: null, base: "indisponivel", itens: K.length, itensSemPrevisto: L.length,
pesoTotal: 0, pesoExecutado: 0, itensSemPeso: K.length, excedentes: Q };
}
return {
pct: g((P / O) * 100),
base: N ? "financeira" : "simples",
itens: K.length,
itensSemPrevisto: L.length,
itensSemPeso: N ? (K.length - M.length) : K.length,
pesoTotal: f(O), pesoExecutado: f(P),
excedentes: Q
};
}
function o(J) {
return !!(J && typeof J === "object" && J.chave && Array.isArray(J.lancamentos));
}
function p(J, K, L) {
if (Array.isArray(J) && J.length && o(J[0])) return J;
return m(J, K, L);
}
function q(J, K, L) {
var M = p(J, K, L);
var N = {}, O = [];
M.forEach(function (Q) {
var R = Q.etapa || i;
if (!N[R]) { N[R] = { etapa: R, itens: [], unidades: {} }; O.push(R); }
N[R].itens.push(Q);
var S = Q.unidade || "un";
if (!N[R].unidades[S]) N[R].unidades[S] = { unidade: S, previsto: 0, executado: 0 };
N[R].unidades[S].previsto = f(N[R].unidades[S].previsto + Q.previsto);
N[R].unidades[S].executado = f(N[R].unidades[S].executado + Q.executado);
});
O.sort(function (Q, R) {
if (Q === i) return 1;
if (R === i) return -1;
return Q.localeCompare(R, "pt-BR");
});
var P = 0;
O.forEach(function (Q) { N[Q].itens.forEach(function (R) { P += R.peso; }); });
return O.map(function (Q) {
var R = N[Q];
var S = n(R.itens);
var T = 0;
R.itens.forEach(function (U) { T += U.peso; });
return {
etapa: Q,
pct: S.pct, base: S.base,
servicos: R.itens.length,
itensSemPrevisto: S.itensSemPrevisto,
excedentes: S.excedentes,
concluidos: R.itens.filter(function (U) { return U.concluido; }).length,
pesoRelativo: P > 0 ? g((T / P) * 100) : null,
unidades: Object.keys(R.unidades).map(function (U) {
var V = R.unidades[U];
V.pct = V.previsto > 0 ? g((V.executado / V.previsto) * 100) : null;
V.saldo = V.previsto > 0 ? f(V.previsto - V.executado) : 0;
return V;
}),
itens: R.itens
};
});
}
function r(J) { return d(J).toLowerCase().replace(/\s+/g, " "); }
function s(J) {
var K = {}, L = [], M = {}, N = {};
((J && J.etapas) || []).forEach(function (O) {
if (!O || O.id == null || O.id === "") return;
var P = String(O.id);
if (Object.prototype.hasOwnProperty.call(M, P)) return;
M[P] = d(O.nome);
L.push({ id: P, nome: d(O.nome) });
var Q = r(O.nome);
if (Q) N[Q] = Object.prototype.hasOwnProperty.call(N, Q) ? null : P;
(O.itens || []).forEach(function (R) {
if (!R || R.id == null || R.id === "") return;
var S = String(R.id);
if (!Object.prototype.hasOwnProperty.call(K, S)) K[S] = P;
});
});
return { porItem: K, etapas: L, nomeDe: M, porNome: N };
}
function t(J, K) {
var L = Object.prototype.hasOwnProperty;
if (d(J.origem) === "orcamento" && d(J.refId) && L.call(K.porItem, d(J.refId))) return K.porItem[d(J.refId)];
if (d(J.etapaId) && L.call(K.nomeDe, d(J.etapaId))) return d(J.etapaId);
var M = r(J.etapa);
if (M && L.call(K.porNome, M) && K.porNome[M]) return K.porNome[M];
return "";
}
function u(J, K, L, M) {
var N = p(J, L, M);
var O = (K && K.porItem && K.nomeDe && K.porNome) ? K : null;
if (!O) {
return q(N, L, M).map(function (S) { S.etapaId = ""; S.vinculo = "nome"; return S; });
}
var P = {}, Q = [];
N.forEach(function (S) {
var T = t(S, O), U, V;
if (T) { U = "id|" + T; V = O.nomeDe[T] || d(S.etapa) || i; }
else { V = S.etapa || i; U = "nome|" + V; }
if (!P[U]) { P[U] = { etapa: V, etapaId: T, itens: [], unidades: {} }; Q.push(U); }
var W = P[U];
W.itens.push(S);
var X = S.unidade || "un";
if (!W.unidades[X]) W.unidades[X] = { unidade: X, previsto: 0, executado: 0 };
W.unidades[X].previsto = f(W.unidades[X].previsto + S.previsto);
W.unidades[X].executado = f(W.unidades[X].executado + S.executado);
});
Q.sort(function (S, T) {
var U = P[S].etapa, V = P[T].etapa;
if (U === i && V !== i) return 1;
if (V === i && U !== i) return -1;
return U.localeCompare(V, "pt-BR");
});
var R = 0;
N.forEach(function (S) { R += S.peso; });
return Q.map(function (S) {
var T = P[S];
var U = n(T.itens);
var V = 0;
T.itens.forEach(function (W) { V += W.peso; });
return {
etapa: T.etapa, etapaId: T.etapaId, vinculo: T.etapaId ? "id" : "nome",
pct: U.pct, base: U.base,
servicos: T.itens.length,
itensSemPrevisto: U.itensSemPrevisto,
excedentes: U.excedentes,
concluidos: T.itens.filter(function (W) { return W.concluido; }).length,
pesoRelativo: R > 0 ? g((V / R) * 100) : null,
unidades: Object.keys(T.unidades).map(function (W) {
var X = T.unidades[W];
X.pct = X.previsto > 0 ? g((X.executado / X.previsto) * 100) : null;
X.saldo = X.previsto > 0 ? f(X.previsto - X.executado) : 0;
return X;
}),
itens: T.itens
};
});
}
function v(J, K, L) {
var M = p(J, K, L);
var N = n(M);
N.servicos = M.length;
N.doOrcamento = w(L && L.servicosDoOrcamento, 1);
N.semApontamento = N.doOrcamento === null ? null : w(L && L.semApontamentoNoOrcamento, 0);
N.aviso = x(N);
return N;
}
function w(J, K) {
return (typeof J === "number" && isFinite(J) && J >= K) ? Math.round(J) : null;
}
function x(J) {
if (!J || J.pct === null) return "Ainda não há serviço com quantidade prevista lançada — sem isso não existe percentual a calcular.";
var K = typeof J.itens === "number" ? J.itens : 0;
var L = (typeof J.doOrcamento === "number" && J.doOrcamento > 0) ? J.doOrcamento : null;
var M = K + " serviço(s)" + (L ? "; o orçamento tem " + L : "");
var N = J.base === "financeira"
? "Percentual só dos serviços já lançados no diário (" + M + "), ponderado pelo peso de cada um no orçamento."
: "Percentual pela média dos serviços já lançados no diário (" + M + ") — esta obra não tem preço unitário cadastrado para ponderar.";
if (J.semApontamento !== 0 || !L) N += " Serviço que ainda não apareceu em nenhum diário não entra na conta — este número não é o avanço da obra inteira.";
var O = [];
if (J.itensSemPrevisto) O.push(J.itensSemPrevisto + " serviço(s) sem quantidade prevista ficaram de fora da conta");
if (J.base === "financeira" && J.itensSemPeso) O.push(J.itensSemPeso + " sem preço cadastrado ficaram de fora da ponderação");
if (J.excedentes) O.push(J.excedentes + " serviço(s) passaram da quantidade prevista");
return N + (O.length ? " " + O.join("; ") + "." : "");
}
function y(J) {
var K = String(J || "").slice(0, 10).split("-");
if (K.length !== 3) return null;
var L = new Date(+K[0], (+K[1]) - 1, +K[2]);
return isFinite(L.getTime()) ? L : null;
}
function z(J) {
var K = y(J); if (!K) return "";
var L = K.getDay();
K.setDate(K.getDate() - ((L + 6) % 7));
return K.getFullYear() + "-" + h(K.getMonth() + 1) + "-" + h(K.getDate());
}
function A(J, K) {
var L = String(J || "").slice(0, 10);
if (!L) return "";
if (K === "mes") return L.slice(0, 7);
if (K === "semana") return z(L);
return L;
}
function B(J, K) {
if (!J) return "";
if (K === "mes") {
var L = J.split("-");
var M = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
return (M[(+L[1]) - 1] || L[1]) + "/" + L[0];
}
var N = y(J); if (!N) return J;
var O = h(N.getDate()) + "/" + h(N.getMonth() + 1);
if (K === "semana") {
var P = new Date(N.getTime()); P.setDate(P.getDate() + 6);
return O + "–" + h(P.getDate()) + "/" + h(P.getMonth() + 1);
}
return O;
}
function C(J, K, L) {
var M = L || {};
var N = M.granularidade || "dia";
var O = p(J, K, { precos: M.precos, estados: M.estados, de: M.de, ate: M.ate });
var P = n(O);
var Q = P.base === "financeira";
var R = {}, S = {}, T = {}, U = {};
var V = 0;
O.forEach(function ($) {
if (!$.temPrevisto) return;
var aa = Q ? ($.temPeso ? $.peso : 0) : 1;
R[$.chave] = aa; S[$.chave] = $.previsto;
T[$.chave] = $.unidade; U[$.chave] = $.etapa;
V += aa;
});
var W = {}, X = [];
var Y = {};
var Z = [];
O.forEach(function ($) {
$.lancamentos.forEach(function (aa) { Z.push({ chave: $.chave, data: aa.data, qtd: aa.qtd, rdoId: aa.rdoId }); });
});
Z.sort(function ($, aa) { return String($.data).localeCompare(String(aa.data)); });
Z.forEach(function ($) {
var aa = A($.data, N); if (!aa) return;
if (!W[aa]) {
W[aa] = { chave: aa, rotulo: B(aa, N), inicio: N === "mes" ? aa + "-01" : aa,
pesoPeriodo: 0, diarios: {}, unidades: {}, etapas: {}, lancamentos: 0 };
X.push(aa);
}
var ba = W[aa];
ba.lancamentos++;
if ($.rdoId) ba.diarios[$.rdoId] = 1;
var ca = T[$.chave] || "un";
if (!ba.unidades[ca]) ba.unidades[ca] = 0;
ba.unidades[ca] = f(ba.unidades[ca] + $.qtd);
var da = U[$.chave] || i;
if (!ba.etapas[da]) ba.etapas[da] = 0;
ba.etapas[da] = f(ba.etapas[da] + $.qtd);
var ea = S[$.chave];
var fa = R[$.chave];
if (ea > 0 && fa > 0) {
var ga = Y[$.chave] || 0;
var ha = ga + $.qtd;
var ia = Math.min(1, ga / ea), ja = Math.min(1, ha / ea);
Y[$.chave] = ha;
ba.pesoPeriodo += fa * (ja - ia);
}
});
X.sort();
var _ = 0;
return {
granularidade: N, base: P.base, pct: P.pct,
periodos: X.map(function ($) {
var aa = W[$];
_ += aa.pesoPeriodo;
return {
chave: aa.chave, rotulo: aa.rotulo, inicio: aa.inicio,
diarios: Object.keys(aa.diarios).length,
lancamentos: aa.lancamentos,
pctPeriodo: V > 0 ? g((aa.pesoPeriodo / V) * 100) : null,
pctAcumulado: V > 0 ? g((_ / V) * 100) : null,
unidades: Object.keys(aa.unidades).map(function (ba) { return { unidade: ba, qtd: aa.unidades[ba] }; }),
etapas: Object.keys(aa.etapas).map(function (ba) { return { etapa: ba, qtd: aa.etapas[ba] }; })
.sort(function (ba, ca) { return ca.qtd - ba.qtd; })
};
})
};
}
function D(J, K, L) {
var M = L || {};
var N = p(J, K, M);
var O = n(N);
O.servicos = N.length;
O.doOrcamento = w(M.servicosDoOrcamento, 1);
O.semApontamento = O.doOrcamento === null ? null : w(M.semApontamentoNoOrcamento, 0);
O.aviso = x(O);
var P = O.base === "financeira";
var Q = 0;
N.forEach(function (U) { if (U.temPrevisto) Q += P ? (U.temPeso ? U.peso : 0) : 1; });
var R = {};
N.forEach(function (U) {
if (!U.temPrevisto) return;
var V = P ? (U.temPeso ? U.peso : 0) : 1;
R[U.chave] = Q > 0 ? Math.round((V / Q) * 1e6) / 1e6 : 0;
});
var S = !!(M.mapaItens && M.mapaItens.porItem);
var T = S ? u(N, M.mapaItens) : q(N, K, M);
return {
pct: O.pct, base: O.base, aviso: O.aviso,
itens: O.itens, doOrcamento: O.doOrcamento, semApontamento: O.semApontamento,
servicos: O.servicos, itensSemPrevisto: O.itensSemPrevisto,
itensSemPeso: O.itensSemPeso, excedentes: O.excedentes,
etapas: T.map(function (U) {
var V = { etapa: U.etapa, pct: U.pct, base: U.base, servicos: U.servicos,
concluidos: U.concluidos, excedentes: U.excedentes,
itensSemPrevisto: U.itensSemPrevisto, pesoRelativo: U.pesoRelativo,
unidades: U.unidades };
if (S) V.etapaId = U.etapaId || "";
return V;
}),
pesos: R,
serieDia: C(N, K, { granularidade: "dia", precos: M.precos }),
serieSemana: C(N, K, { granularidade: "semana", precos: M.precos }),
serieMes: C(N, K, { granularidade: "mes", precos: M.precos })
};
}
function E(J, K) {
var L = y(J), M = y(K);
if (!L || !M) return 0;
return (M.getTime() - L.getTime()) / (7 * 86400000);
}
function F(J, K) {
var L = y(J); if (!L) return "";
L.setDate(L.getDate() + Math.round(K));
return L.getFullYear() + "-" + h(L.getMonth() + 1) + "-" + h(L.getDate());
}
function G(J, K, L) {
if (K < 0 || L <= K) return 0;
var M = J[K], N = J[L];
if (!M || !N || M.pctAcumulado === null || N.pctAcumulado === null) return 0;
var O = E(M.chave, N.chave);
if (!(O > 0)) return 0;
return (N.pctAcumulado - M.pctAcumulado) / O;
}
function H(J, K) {
var L = K || {};
var M = (J && J.periodos) || [];
var N = L.pct;
var O = function (ja, ka) {
return { ok: false, motivo: ja, explicacao: ka, pct: N == null ? null : N };
};
if (N === null || N === undefined) {
return O("sem-percentual", "Não há serviço com quantidade prevista lançada — sem isso não existe percentual, e sem percentual não há como projetar prazo.");
}
if (N >= 100) {
return { ok: true, concluida: true, pct: N, explicacao: "Os serviços acompanhados já atingiram 100% do previsto." };
}
if (M.length < 3) {
return O("historico-curto", "Ainda são poucos diários para estimar ritmo. A projeção aparece a partir de 3 semanas com lançamento.");
}
var P = M.length - 1;
var Q = 0, R = 0, S;
for (S = P; S >= 0; S--) { if (E(M[S].chave, M[P].chave) >= 4) { Q = S; break; } }
for (S = P; S >= 0; S--) { if (E(M[S].chave, M[P].chave) >= 12) { R = S; break; } }
var T = G(M, Q, P);
var U = G(M, 0, P);
var V = G(M, R, P);
var W = Math.max(T, V, U);
var X = Math.min.apply(null, [T, V, U].filter(function (ja) { return ja > 0; }).concat([Infinity]));
if (!isFinite(X)) X = 0;
var Y = X > 0 ? X : W;
if (!(W > 0)) {
return O("sem-ritmo", "Não houve avanço registrado nas últimas semanas, então não há ritmo para projetar. Assim que voltarem os lançamentos, a projeção reaparece.");
}
var Z = 100 - N;
var _ = M[P].chave;
function $(ja) { return ja > 0 ? F(_, (Z / ja) * 7) : ""; }
var aa = $(Y), ba = $(W), ca = $(X);
var da = Math.ceil(Z / Y);
var ea = 260;
var fa = da > ea;
function ga(ja) { return String(Math.round(ja * 10) / 10).replace(".", ","); }
var ha = {
ok: true, concluida: false, pct: N,
foraDeEscala: fa,
ritmoSemanal: Math.round(Y * 100) / 100,
ritmoSemanalExato: Y,
ritmoOtimista: Math.round(W * 100) / 100,
semanasRestantes: da,
dataProvavel: fa ? "" : aa,
dataOtimista: fa ? "" : ba,
dataPessimista: fa ? "" : ca,
baseCalculo: _, semanasHistorico: Math.round(E(M[0].chave, M[P].chave) * 10) / 10,
explicacao: fa
? ("No ritmo das últimas semanas (" + ga(Y) + "% por semana) não há data de término previsível. "
+ "O avanço registrado caiu muito em relação ao que falta executar — vale conversar com a equipe sobre o que travou.")
: ("Projeção pelo ritmo de " + ga(Y) + "% por semana observado nos diários, contando o calendário inteiro (semanas paradas incluídas).")
};
if (L.termino && aa && !fa) {
var ia = Math.round(E(L.termino, aa) * 7);
ha.terminoContrato = L.termino;
ha.desvioDias = ia;
ha.situacao = ia > 7 ? "atrasada" : (ia < -7 ? "adiantada" : "no-prazo");
} else if (fa && L.termino) {
ha.terminoContrato = L.termino;
ha.situacao = "sem-ritmo-para-projetar";
} else {
ha.situacao = "sem-referencia";
}
return ha;
}
var I = {
SEM_ETAPA: i,
previsao: H, somaDias: F, diffSemanas: E,
chave: j, indicePrecos: k, precoDe: l,
porServico: m, consolidar: p, ponderar: n, porEtapa: q,
porEtapaId: u, mapaDoOrcamento: s,
pctObra: v, avisoDaBase: x,
segundaDe: z, balde: A, rotuloBalde: B,
serie: C, pacote: D
};
a.Fisico = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
