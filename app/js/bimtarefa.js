/*RA:61d4d168736155de391342e13b9e9f75:0e2b3528173cca54bdb2e03b9f4db409*/
(function (a) {
"use strict";
var b = {
construir: { rotulo: "Construir", dica: "Aparece ao começar e fica ao terminar." },
demolir: { rotulo: "Demolir", dica: "Já está lá; SOME ao terminar — o inverso de construir." },
temporario: { rotulo: "Temporário", dica: "Escoramento, andaime, contenção: aparece ao começar e some ao terminar." }
};
var c = { conjunto: 1, etapaOrcamento: 1, elementos: 1, auto: 1 };
var d = ["futuro", "em-execucao", "atrasado", "concluido", "removido"];
var e = {
futuro: { oculto: true, cor: null, opacidade: 1, contorno: null, rotulo: "Não iniciado" },
"em-execucao": { oculto: false, cor: "#f59e0b", opacidade: 0.6, contorno: null, rotulo: "Em execução" },
atrasado: { oculto: false, cor: "#f59e0b", opacidade: 0.6, contorno: "#ea580c", rotulo: "Atrasado" },
concluido: { oculto: false, cor: null, opacidade: 1, contorno: null, rotulo: "Concluído" },
removido: { oculto: true, cor: null, opacidade: 1, contorno: null, rotulo: "Removido" }
};
var f = { construir: "#f59e0b", demolir: "#dc2626", temporario: "#06b6d4" };
var g = { construir: 0.6, demolir: 0.6, temporario: 0.4 };
function h(E) { return E == null ? "" : String(E); }
function i(E, F) { var G = +E; return isFinite(G) ? G : (F || 0); }
function j(E, F, G) { return E >= 1 && F >= 1 && F <= 12 && G >= 1 && G <= 31; }
function k(E) {
var F = h(E).trim();
if (!F) return "";
var G = /^(\d{4})-(\d{2})-(\d{2})/.exec(F);
if (G) return j(+G[1], +G[2], +G[3]) ? (G[1] + "-" + G[2] + "-" + G[3]) : "";
G = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(F);
if (G) return j(+G[3], +G[2], +G[1]) ? (G[3] + "-" + G[2] + "-" + G[1]) : "";
return "";
}
function l(E) {
E = E || {};
var F = h(E.tipo).trim();
if (!c[F]) F = "auto";
var G = { tipo: F, ref: h(E.ref) };
if (F === "elementos") G.chaves = (E.chaves || []).map(h).filter(Boolean);
return G;
}
function m(E) {
E = E || {};
var F = h(E.tipoTarefa).trim();
if (!b[F]) F = "construir";
var G = {
id: h(E.id) || "",
obraId: h(E.obraId),
nome: h(E.nome) || "Tarefa sem nome",
wbs: h(E.wbs),
alvo: l(E.alvo),
tipoTarefa: F,
previstoInicio: k(E.previstoInicio),
previstoFim: k(E.previstoFim),
realInicio: k(E.realInicio),
realFim: k(E.realFim),
percentual: Math.max(0, Math.min(100, i(E.percentual, 0))),
dependeDe: (E.dependeDe || []).map(h).filter(Boolean),
etapaOrc: h(E.etapaOrc),
itemOrcId: h(E.itemOrcId),
origem: h(E.origem) || "manual"
};
if (E.origemIcamento && typeof E.origemIcamento === "object")
G.origemIcamento = { planoId: h(E.origemIcamento.planoId), icamentoId: h(E.origemIcamento.icamentoId), chave: h(E.origemIcamento.chave) };
return G;
}
function n(E) {
var F = [];
E = E || {};
if (!h(E.nome).trim()) F.push("Dê um nome à tarefa — é como ela aparece na régua e no relatório.");
if (!h(E.obraId)) F.push("A tarefa precisa estar ligada a uma obra.");
var G = h(E.tipoTarefa).trim();
if (G && !b[G]) F.push('Tipo de tarefa desconhecido: "' + h(E.tipoTarefa) + '".');
var H = k(E.previstoInicio), I = k(E.previstoFim);
var J = k(E.realInicio), K = k(E.realFim);
if (!H || !I) F.push("Informe as datas previstas de início e fim — sem elas a tarefa não entra na régua.");
if (H && I && I < H) F.push("O fim previsto (" + I + ") é ANTES do início previsto (" + H + ").");
if (J && K && K < J) F.push("O fim real (" + K + ") é ANTES do início real (" + J + ").");
if (K && !J) F.push("Tem fim real sem início real — informe quando começou.");
var L = h((E.alvo || {}).tipo);
if (L && !c[L]) F.push('Alvo de tipo "' + L + '" não existe.');
if ((L === "conjunto" || L === "etapaOrcamento") && !h((E.alvo || {}).ref)) {
F.push("Escolha qual " + (L === "conjunto" ? "conjunto" : "etapa do orçamento") + " a tarefa representa.");
}
return { ok: F.length === 0, erros: F };
}
function o(E, F, G, H) {
E = m(E);
var I = k(F);
if (!I) return "futuro";
G = k(G) || I;
var J = E.realInicio || E.previstoInicio;
var K = E.realFim || E.previstoFim;
if (H && H.pct != null && I <= G) {
var L = Math.max(0, Math.min(100, i(H.pct, 0)));
if (L >= 100) return E.tipoTarefa === "construir" ? "concluido" : "removido";
var M = 0;
if (E.previstoInicio && E.previstoFim) {
if (I >= E.previstoFim) M = 100;
else if (I > E.previstoInicio) {
var N = y(E.previstoInicio, E.previstoFim);
M = N > 0 ? (y(E.previstoInicio, I) / N) * 100 : 100;
}
}
var O = H.folga == null ? 10 : i(H.folga, 10);
if (M - L > O) return "atrasado";
if (L > 0) return "em-execucao";
return "futuro";
}
if (J && I < J) return "futuro";
if (E.realFim && I >= E.realFim) return E.tipoTarefa === "construir" ? "concluido" : "removido";
if (E.previstoFim && I > E.previstoFim && I <= G) return "atrasado";
if (K && I < K) return "em-execucao";
if (K && I >= K) return E.tipoTarefa === "construir" ? "concluido" : "removido";
return "em-execucao";
}
function p(E, F, G) {
var H = e[E] || e.futuro;
var I = {
oculto: H.oculto, cor: H.cor, opacidade: H.opacidade,
contorno: H.contorno, rotulo: H.rotulo
};
if (E === "em-execucao" || E === "atrasado") {
I.cor = f[F] || I.cor;
I.opacidade = g[F] || I.opacidade;
if (E === "atrasado") I.contorno = e.atrasado.contorno;
}
if (E === "futuro" && F === "demolir") I.oculto = false;
var J = (G || {})[E + ":" + F] || (G || {})[E];
if (J) {
if (J.oculto != null) I.oculto = !!J.oculto;
if (J.cor !== undefined) I.cor = J.cor || null;
if (J.opacidade != null) I.opacidade = Math.max(0, Math.min(1, i(J.opacidade, I.opacidade)));
if (J.contorno !== undefined) I.contorno = J.contorno || null;
}
return I;
}
function q(E) {
if (!E) return "";
if (E.chave) return h(E.chave);
if (a.BimId && a.BimId.doElemento) { try { return h(a.BimId.doElemento(E)); } catch (F) {} }
return "";
}
function r(E, F, G) {
G = G || {};
E = m(E);
var H = E.alvo, I = {}, J = 0, K = [];
if (H.tipo === "elementos") {
H.chaves.forEach(function (O) { if (!I[O]) { I[O] = 1; J++; } });
} else if (H.tipo === "conjunto") {
var L = null;
if (typeof G.resolverConjunto === "function") L = G.resolverConjunto(H.ref);
else if (a.BimSet && a.BimSet.resolver && G.conjuntos) {
var M = null;
(G.conjuntos || []).forEach(function (O) { if (h(O.id) === H.ref) M = O; });
if (M) { try { var N = a.BimSet.resolver(M, F || []); L = N && N.chaves; } catch (O) {} }
}
if (!L) K.push('A tarefa "' + E.nome + '" aponta para um conjunto que não existe mais (' + H.ref + ').');
else if (!L.length) K.push('A tarefa "' + E.nome + '" aponta para o conjunto "' + H.ref + '", que não casou nenhuma peça do modelo aberto.');
(L || []).forEach(function (O) { if (!I[O]) { I[O] = 1; J++; } });
} else if (H.tipo === "etapaOrcamento") {
(F || []).forEach(function (O) {
if (h(O.etapa) !== H.ref && h(O.codOrc) !== H.ref) return;
var P = q(O); if (P && !I[P]) { I[P] = 1; J++; }
});
if (!J) K.push('A tarefa "' + E.nome + '" aponta para a etapa "' + H.ref + '", e nenhuma peça do modelo carrega esse carimbo.');
} else {
K.push('A tarefa "' + E.nome + '" está no modo automático — ela não tem alvo próprio.');
}
return { chaves: I, total: J, avisos: K };
}
function s(E, F, G, H) {
H = H || {};
var I = k(G), J = k(H.hoje) || I;
var K = H.aparencias || {};
var L = {}, M = {}, N = {}, O = [], P = [];
var Q = 0, R = 0;
var S = {};
d.forEach(function (T) { S[T] = 0; });
(E || []).forEach(function (T) {
var U = m(T);
var V = r(U, F, H);
V.avisos.forEach(function (_) { O.push(_); });
if (!V.total) { P.push({ id: U.id, nome: U.nome, alvo: U.alvo }); return; }
var W = null;
if (H.real && typeof H.real.pctDe === "function") {
var X = H.real.pctDe(U, I);
if (X != null) W = { pct: X, folga: H.real.folga };
}
var Y = o(U, I, J, W);
if (W) Q++; else R++;
var Z = p(Y, U.tipoTarefa, K);
S[Y] = (S[Y] || 0) + V.total;
Object.keys(V.chaves).forEach(function (_) {
if (Z.oculto) { L[_] = 1; delete M[_]; delete N[_]; return; }
delete L[_];
if (Z.cor) M[_] = { cor: Z.cor, opacidade: Z.opacidade };
else delete M[_];
if (Z.contorno) N[_] = Z.contorno; else delete N[_];
});
});
return {
data: I, ocultos: Object.keys(L), pinturas: M, contornos: N,
semAlvo: P, avisos: O, porEstado: S,
comMedicao: Q, semMedicao: R
};
}
function t(E) {
var F = "", G = "";
(E || []).forEach(function (H) {
var I = m(H);
[I.previstoInicio, I.realInicio].forEach(function (J) { if (J && (!F || J < F)) F = J; });
[I.previstoFim, I.realFim].forEach(function (J) { if (J && (!G || J > G)) G = J; });
});
return { inicio: F, fim: G, dias: (F && G) ? y(F, G) : 0 };
}
var u = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function v(E) { return (E % 4 === 0 && E % 100 !== 0) || E % 400 === 0; }
function w(E) {
var F = k(E).split("-");
if (F.length !== 3) return 0;
var G = +F[0], H = +F[1], I = +F[2], J = 0, K;
if (!(G >= 1970) || !j(G, H, I)) return 0;
for (K = 1970; K < G; K++) J += v(K) ? 366 : 365;
for (K = 1; K < H; K++) J += u[K - 1] + (K === 2 && v(G) ? 1 : 0);
return J + I - 1;
}
function x(E) {
if (!isFinite(E) || E < 0) return "";
var F = 1970, G = 1, H, I;
for (I = 0; I < 4000; I++) { var J = v(F) ? 366 : 365; if (E < J) break; E -= J; F++; }
for (I = 0; I < 24; I++) { var K = u[G - 1] + (G === 2 && v(F) ? 1 : 0); if (E < K) break; E -= K; G++; }
if (G > 12) return "";
H = E + 1;
return F + "-" + (G < 10 ? "0" : "") + G + "-" + (H < 10 ? "0" : "") + H;
}
function y(E, F) { return w(F) - w(E); }
function z(E, F) { return x(w(E) + F); }
function A(E, F) {
F = F || {};
var G = h(E).split(/\r?\n/).filter(function (ia) { return ia.trim(); });
if (!G.length) return { ok: false, erro: "arquivo vazio", tarefas: [] };
var H = (G[0].split(";").length > G[0].split(",").length) ? ";" : ",";
var I = G[0].split(H).map(function (ia) { return h(ia).trim().toLowerCase().replace(/^"|"$/g, ""); });
function J() {
for (var ia = 0; ia < arguments.length; ia++) {
var ja = I.indexOf(arguments[ia]);
if (ja > -1) return ja;
}
return -1;
}
var K = J("nome", "tarefa", "name", "atividade");
var L = J("inicio", "início", "previstoinicio", "start", "data inicio");
var M = J("fim", "termino", "término", "previstofim", "finish", "data fim");
if (K < 0 || L < 0 || M < 0) {
return { ok: false, tarefas: [], erro: "não achei as colunas obrigatórias. O arquivo precisa de uma linha de cabeçalho com, no mínimo: nome, inicio, fim." };
}
var N = J("wbs", "edt", "codigo", "código");
var O = J("tipo", "tipotarefa");
var P = J("alvo", "conjunto", "etapa");
var Q = J("realinicio", "inicio real", "início real");
var R = J("realfim", "fim real", "termino real");
var S = J("percentual", "%", "avanco", "avanço");
var T = [L, M, Q, R].filter(function (ia) { return ia > -1; });
var U = false, V = false, W = false;
for (var X = 1; X < G.length; X++) {
var Y = G[X].split(H);
for (var Z = 0; Z < T.length; Z++) {
var _ = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(h(Y[T[Z]]).trim().replace(/^"|"$/g, ""));
if (!_) continue;
W = true;
if (+_[1] > 12) U = true;
if (+_[2] > 12) V = true;
}
}
if (U && V) {
return { ok: false, tarefas: [], erro: "as datas do arquivo estão em dois formatos ao mesmo tempo (dd/mm e mm/dd). Padronize a coluna de datas no Excel e importe de novo — adivinhar aqui seria inventar o seu cronograma." };
}
var $ = V;
var aa = W && !U && !V;
function ba(ia) {
var ja = h(ia).trim().replace(/^"|"$/g, "");
if (!$) return ja;
var ka = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(ja);
return ka ? (ka[2] + "/" + ka[1] + "/" + ka[3]) : ja;
}
var ca = [], da = [];
for (var ea = 1; ea < G.length; ea++) {
var fa = G[ea].split(H).map(function (ia) { return h(ia).trim().replace(/^"|"$/g, ""); });
var ga = m({
obraId: F.obraId, nome: fa[K], wbs: N > -1 ? fa[N] : "",
previstoInicio: ba(fa[L]), previstoFim: ba(fa[M]),
realInicio: Q > -1 ? ba(fa[Q]) : "", realFim: R > -1 ? ba(fa[R]) : "",
percentual: S > -1 ? String(fa[S]).replace("%", "").replace(",", ".") : 0,
tipoTarefa: O > -1 ? h(fa[O]).toLowerCase() : "construir",
alvo: (P > -1 && fa[P]) ? { tipo: "conjunto", ref: fa[P] } : { tipo: "auto" },
origem: "csv"
});
var ha = n(ga);
if (ha.ok) ca.push(ga);
else da.push({ linha: ea + 1, nome: h(fa[K]), motivos: ha.erros });
}
return { ok: ca.length > 0, tarefas: ca, recusadas: da, total: G.length - 1,
formato: $ ? "mm/dd/aaaa" : "dd/mm/aaaa", formatoAmbiguo: aa };
}
function B(E, F) {
F = F || {};
var G = h(E);
if (!/<Project[\s>]/i.test(G)) return { ok: false, tarefas: [], erro: "não parece um arquivo MSPDI (XML do MS Project)." };
var H = [], I = [], J = 0;
var K = /<Task>([\s\S]*?)<\/Task>/gi, L;
function M(R, S) {
var T = new RegExp("<" + S + ">([\\s\\S]*?)</" + S + ">", "i").exec(R);
return T ? h(T[1]).trim() : "";
}
while ((L = K.exec(G))) {
var N = L[1];
J++;
if (/^1$/.test(M(N, "Summary"))) continue;
var O = M(N, "Name");
if (!O) continue;
var P = m({
obraId: F.obraId, nome: O, wbs: M(N, "WBS"),
previstoInicio: M(N, "Start"), previstoFim: M(N, "Finish"),
realInicio: M(N, "ActualStart"), realFim: M(N, "ActualFinish"),
percentual: M(N, "PercentComplete"),
tipoTarefa: "construir", alvo: { tipo: "auto" }, origem: "mspdi"
});
var Q = n(P);
if (Q.ok) H.push(P); else I.push({ linha: J, nome: O, motivos: Q.erros });
}
return {
ok: H.length > 0, tarefas: H, recusadas: I, total: J,
naoLido: ["calendário de trabalho", "recursos", "dependências entre tarefas"]
};
}
function C(E, F, G) {
var H = k(F);
var I = { total: 0, concluidas: 0, emExecucao: 0, atrasadas: 0, naoIniciadas: 0, semAlvo: 0, diasDeAtraso: 0, comMedicao: 0 };
(E || []).forEach(function (J) {
var K = m(J);
I.total++;
if (h(K.alvo.tipo) === "auto") I.semAlvo++;
var L = null;
if (G && typeof G.pctDe === "function" && H) {
var M = G.pctDe(K, H);
if (M != null) { L = { pct: M, folga: G.folga }; I.comMedicao++; }
}
var N = H ? o(K, H, H, L) : "futuro";
if (N === "concluido" || N === "removido") I.concluidas++;
else if (N === "atrasado") {
I.atrasadas++;
if (K.previstoFim && H > K.previstoFim) I.diasDeAtraso = Math.max(I.diasDeAtraso, y(K.previstoFim, H));
} else if (N === "em-execucao") I.emExecucao++;
else I.naoIniciadas++;
});
return I;
}
var D = {
TIPOS: b,
TIPOS_ALVO: c,
ESTADOS: d,
APARENCIA_PADRAO: e,
COR_EXECUCAO: f,
dia: k,
serial: w,
diasEntre: y,
somaDias: z,
alvo: l,
tarefa: m,
validar: n,
estadoEm: o,
aparenciaDe: p,
resolverAlvo: r,
simular: s,
janela: t,
importarCsv: A,
importarMspdi: B,
resumo: C
};
a.BimTarefa = D;
if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
