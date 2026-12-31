/*RA:ab32cc7b28d19be8cfa736dd6cde1c87:88d3d3f0870b88d766e7c1407ebcfa50*/
(function (a) {
"use strict";
var b = "crono_obra";
var c = 60 * 1024;
function d(T, U) {
var V = a[T];
if (!V && typeof require !== "undefined") { try { V = require(U); } catch (W) { V = null; } }
return V || null;
}
function e() { return d("CronoPlan", "./cronoplan.js"); }
function f() { return d("CronoAvanco", "./cronoavanco.js"); }
function g(T) { return Object.prototype.toString.call(T) === "[object Array]"; }
function h(T) { return !!T && typeof T === "object" && !g(T); }
function i(T, U) { return !!T && typeof T === "object" && Object.prototype.hasOwnProperty.call(T, U); }
function j(T) { return T == null ? "" : String(T); }
function k(T) { return String(Math.round(T / 102.4) / 10).replace(".", ","); }
function l(T) { return JSON.parse(JSON.stringify(T)); }
function m(T, U) { return T < U ? -1 : (T > U ? 1 : 0); }
function n(T) {
var U = T == null ? new Date() : (typeof T === "number" || typeof T === "string" ? new Date(T) : T);
return (U && typeof U.getTime === "function" && !isNaN(U.getTime())) ? U.toISOString() : new Date().toISOString();
}
function o(T, U) {
var V = { ok: false, erro: T }, W;
for (W in (U || {})) if (i(U, W)) V[W] = U[W];
return V;
}
var p = "motor do planejamento (js/cronoplan.js) não carregado — nada foi gravado.";
var q = "a lista do planejamento da obra (" + b + ") não chegou em forma de lista — nada foi gravado, porque gravar por cima apagaria o que ela tem. Faça um backup e avise o suporte da RA.";
function r(T) { return "plano_" + j(T); }
function s(T) { return "avanco_" + j(T); }
function t(T) { return h(T) && T.tipo === "base" && typeof T.versao === "number" && isFinite(T.versao) && T.versao >= 1; }
function u(T) { return h(T) && T.tipo === "plano"; }
function v(T) { return h(T) && T.tipo === "avanco"; }
function w(T, U) {
var V = j(U), W = [], X;
if (!g(T) || !V) return W;
for (X = 0; X < T.length; X++) if (t(T[X]) && j(T[X].obraId) === V) W.push(T[X]);
W.sort(function (Y, Z) { return (Y.versao - Z.versao) || m(j(Y.criadaEm), j(Z.criadaEm)) || m(j(Y.id), j(Z.id)); });
return W;
}
function x(T, U) { var V = w(T, U); return V.length ? V[V.length - 1] : null; }
var y = [{ nivel: 1 }, { nivel: 2 }];
function z() { return d("CronoSelo", "./cronoselo.js"); }
function A(T) {
if (!h(T)) return T;
var U = 0, V = 0;
if (g(T.nos)) T.nos.forEach(function (X) { if (X && X.t === "f") V++; else if (X) U++; });
var W = {
id: T.id, tipo: "base", obraId: T.obraId, orcamentoId: T.orcamentoId, orcNumero: T.orcNumero,
versao: T.versao, motivo: T.motivo, criadaEm: T.criadaEm, por: T.por,
cal: h(T.cal) ? { dataInicio: T.cal.dataInicio, diasUteisSemana: T.cal.diasUteisSemana } : null,
totalDias: T.totalDias, dataFim: T.dataFim, valor: T.valor,
opcionaisIncluidos: g(T.opcionaisIncluidos) ? T.opcionaisIncluidos.slice() : [],
opcionaisFora: g(T.opcionaisFora) ? T.opcionaisFora.slice() : [],
resumida: true, arquivada: true,
folhasResumidas: (T.resumida ? (Number(T.folhasResumidas) || 0) : 0) + V,
mesesResumidos: T.resumida ? (Number(T.mesesResumidos) || 0) : (g(T.curva) ? T.curva.length : 0),
etapasArquivadas: U,
criadoEm: T.criadoEm, atualizadoEm: T.atualizadoEm
};
return W;
}
function B(T, U, V, W) {
var X = e();
var Y = T.slice(), Z = -1, _;
var $ = g(W), aa = $ ? z() : null;
for (_ = 0; _ < Y.length; _++) if (Y[_] && Y[_].id === U.id) { Z = _; break; }
function ba(Ka) { return Ka === undefined ? 4 : X.bytes(Ka); }
var ca = [], da = 0;
for (_ = 0; _ < Y.length; _++) { ca[_] = _ === Z ? 0 : ba(Y[_]); da += ca[_]; }
var ea = X.bytes(U), fa = Y.length - (Z >= 0 ? 1 : 0) + 1;
function ga() { return 2 + da + ea + (fa - 1); }
var ha = Y.length ? 2 + da + (Z >= 0 ? ba(Y[Z]) : 0) + (Y.length - 1) : 2;
var ia = {};
for (_ = 0; _ < Y.length; _++) {
if (_ === Z || !t(Y[_])) continue;
var ja = j(Y[_].obraId);
if (!i(ia, ja) || Y[_].versao > ia[ja].versao ||
(Y[_].versao === ia[ja].versao && (m(j(Y[_].criadaEm), j(ia[ja].criadaEm)) || m(j(Y[_].id), j(ia[ja].id))) > 0)) ia[ja] = Y[_];
}
if (t(U)) delete ia[j(U.obraId)];
var ka = [], la = [], ma = {}, na = 0;
if (ga() > X.TETO_ENTIDADE) {
for (_ = 0; _ < Y.length; _++) {
var oa = Y[_];
if (_ === Z || !h(oa) || !i(oa, "_conflitoDe")) continue;
var pa = {}, qa;
for (qa in oa) if (i(oa, qa) && qa !== "_conflitoDe") pa[qa] = oa[qa];
pa.atualizadoEm = V;
var ra = ca[_]; ca[_] = ba(pa); da += ca[_] - ra;
for (var sa in ia) if (i(ia, sa) && ia[sa] === oa) ia[sa] = pa;
Y[_] = pa; ma[_] = true; na++;
}
}
var ta = 0, ua = null;
function va() {
if (ua) return ua;
ua = { base: {}, obraMarcada: {}, encerrada: {} };
var Ka, La;
for (Ka = 0; Ka < Y.length; Ka++) {
La = Y[Ka];
if (t(La) && La.contratual === true) { ua.base[j(La.id)] = true; ua.obraMarcada[j(La.obraId)] = true; }
}
if (aa && typeof aa.contratuaisDe === "function") {
var Ma = aa.contratuaisDe(Y, W), Na;
for (Na in Ma) if (i(Ma, Na)) ua.base[Na] = true;
for (Ka = 0; Ka < Y.length; Ka++) { La = Y[Ka]; if (t(La) && i(Ma, j(La.id))) ua.obraMarcada[j(La.obraId)] = true; }
ua.encerrada = aa.encerradasDe(W);
}
return ua;
}
function wa(Ka) {
var La = va(), Ma = j(Ka.obraId);
if (i(La.encerrada, Ma)) return false;
if (i(La.base, j(Ka.id))) return true;
return Ka.versao === 1 && !i(La.obraMarcada, Ma);
}
while (ga() > X.TETO_ENTIDADE && ta < y.length) {
var xa = y[ta], ya = [];
for (_ = 0; _ < Y.length; _++) {
var za = Y[_];
if (v(za)) continue;
if (_ === Z || !t(za) || za.id === U.id) continue;
if (ia[j(za.obraId)] === za) continue;
if (xa.nivel === 1 ? za.resumida : (!za.resumida || za.arquivada)) continue;
if (wa(za)) continue;
if ($ && !(aa && (xa.nivel === 1 ? aa.guardaFolhas(W, za.id) : aa.guardaEtapas(W, za.id)))) continue;
ya.push(_);
}
if (!ya.length) { ta++; continue; }
ya.sort(function (Ka, La) {
return m(j(Y[Ka].criadaEm), j(Y[La].criadaEm)) || m(j(Y[Ka].obraId), j(Y[La].obraId)) || (Y[Ka].versao - Y[La].versao);
});
var Aa = ya[0], Ba = Y[Aa];
var Ca = xa.nivel === 1 ? X.resumirBase(Ba) : A(Ba);
delete Ca._conflitoDe;
if ($) Ca.detalheNoSelo = 1;
Ca.atualizadoEm = V;
da += (ca[Aa] = ba(Ca)) - ba(Ba);
Y[Aa] = Ca; ma[Aa] = true;
(xa.nivel === 1 ? ka : la).push(Ca.id);
}
if (ga() > X.TETO_ENTIDADE) {
var Da = [];
for (_ = 0; _ < Y.length; _++) if (_ !== Z) Da.push(Y[_]);
var Ea = C(Da.concat([U]), W);
var Fa = "";
return o("o planejamento das obras desta empresa passaria de " + k(ga()) + " KB (limite " + k(X.TETO_ENTIDADE) +
" KB, antes do teto de 1 MiB da nuvem, onde ele pararia de sincronizar sem aviso) — mesmo com as versões antigas de linha de base já resumidas. " +
"Nada foi gravado. Ocupam o espaço: " + Ea.planos + " plano(s) de execução (" + k(Ea.bytesPlanos) + " KB), " +
Ea.basesAtivas + " linha(s) de base ativa(s) (" + k(Ea.bytesAtivas) + " KB) e " +
(Ea.bases - Ea.basesAtivas) + " versão(ões) antiga(s) já resumida(s) ou protegida(s) (" + k(Ea.bytesAntigas) + " KB)" +
(Ea.avancos ? ", mais " + Ea.avancos + " registro(s) de avanço lançado (" + k(Ea.bytesAvancos) + " KB — o realizado da obra nunca é resumido)" : "") +
(Ea.outros ? ", mais " + Ea.outros + " registro(s) que esta versão do app não conhece (" + k(Ea.bytesOutros) + " KB)" : "") + "." + Fa + " " +
"A linha de base contratual e a ativa de cada obra nunca são resumidas. Para liberar, encerre o planejamento de uma obra concluída (sub-aba Linhas de base → Encerrar planejamento) ou avise o suporte da RA com estes números.",
{ codigo: "sem-espaco", bytes: ga(), teto: X.TETO_ENTIDADE, ocupacao: Ea });
}
var Ga = [], Ha = [];
for (_ = 0; _ < Y.length; _++) {
if (ma[_]) Ga.push(Y[_]);
if (_ !== Z) Ha.push(Y[_]);
}
var Ia = X.cabeNaEntidade(Ha, U);
if (!Ia.cabe) return o("o planejamento das obras desta empresa passaria de " + k(Ia.bytesDepois) + " KB (limite " + k(X.TETO_ENTIDADE) + " KB, antes do teto de 1 MiB da nuvem). Nada foi gravado. " +
"A linha de base contratual e a ativa de cada obra nunca são resumidas. Para liberar, encerre o planejamento de uma obra concluída (sub-aba Linhas de base → Encerrar planejamento) ou avise o suporte da RA com estes números.",
{ codigo: "sem-espaco", bytes: Ia.bytesDepois, teto: X.TETO_ENTIDADE, ocupacao: C(Ha.concat([U]), W) });
if (Z >= 0) Y[Z] = U; else Y.push(U);
Ga.push(U);
var Ja = null;
if (ka.length || la.length || na) {
Ja = "Para caber no limite de " + k(X.TETO_ENTIDADE) + " KB da nuvem, " +
(na ? na + " cópia(s) de edição simultânea antiga (guardadas por conflito entre aparelhos) foram descartadas" + (ka.length || la.length ? "; " : "") : "") +
(ka.length ? ka.length + " versão(ões) antiga(s) de linha de base foram resumidas (ficam o prazo, o valor e as etapas; saem as subetapas e a curva)" : "") +
(ka.length && la.length ? " e " : "") +
(la.length ? la.length + " foram arquivadas (fica só o cabeçalho: versão, motivo, prazo e valor)" : "") +
". A linha de base ativa de cada obra continua completa.";
}
return { ok: true, lista: Y, gravar: Ga, resumidas: ka, arquivadas: la, conflitosDescartados: na,
bytesAntes: ha, bytes: Ia.bytesDepois, teto: X.TETO_ENTIDADE, msg: Ja };
}
function C(T, U) {
var V = e(), W = g(T) ? T : [];
var X = { bytes: V ? V.bytes(W) : null, teto: V ? V.TETO_ENTIDADE : null, registros: W.length,
bases: 0, basesAtivas: 0, resumidas: 0, arquivadas: 0, planos: 0, avancos: 0, outros: 0, seladas: 0,
bytesPlanos: 0, bytesAtivas: 0, bytesAntigas: 0, bytesAvancos: 0, bytesOutros: 0, porObra: {}, maiores: [] };
var Y = {};
if (g(U)) U.forEach(function (ea) { if (h(ea) && ea.tipo === "selo") Y[j(ea.baseId)] = true; });
var Z = {}, _, $;
for (_ = 0; _ < W.length; _++) {
$ = W[_];
if (t($)) {
var aa = j($.obraId), ba = Z[aa];
if (!ba || $.versao > ba.versao || ($.versao === ba.versao && (m(j($.criadaEm), j(ba.criadaEm)) || m(j($.id), j(ba.id))) > 0)) Z[aa] = $;
}
}
for (_ = 0; _ < W.length; _++) {
$ = W[_];
var ca = V ? V.bytes($ === undefined ? null : $) : 0;
var da = h($) && $.obraId != null ? j($.obraId) : "";
if (da) {
if (!i(X.porObra, da)) X.porObra[da] = { bytes: 0, bases: 0, planos: 0, avancos: 0 };
X.porObra[da].bytes += ca;
}
if (t($)) {
X.bases++;
if (da) X.porObra[da].bases++;
if ($.selado || i(Y, j($.id))) X.seladas++;
if ($.arquivada) X.arquivadas++; else if ($.resumida) X.resumidas++;
if (Z[j($.obraId)] === $) { X.basesAtivas++; X.bytesAtivas += ca; } else X.bytesAntigas += ca;
} else if (u($)) { X.planos++; X.bytesPlanos += ca; if (da) X.porObra[da].planos++; }
else if (v($)) { X.avancos++; X.bytesAvancos += ca; if (da) X.porObra[da].avancos++; }
else { X.outros++; X.bytesOutros += ca; }
}
X.maiores = Object.keys(X.porObra).map(function (ea) { return { obraId: ea, bytes: X.porObra[ea].bytes }; })
.sort(function (ea, fa) { return (fa.bytes - ea.bytes) || m(ea.obraId, fa.obraId); }).slice(0, 3);
X.livre = X.bytes == null ? null : Math.max(0, X.teto - X.bytes);
return X;
}
var D = { duracoes: "durações das etapas", marcos: "marcos das etapas", predecessoras: "dependências das etapas",
lags: "esperas entre etapas", duracoesAgente: "marcas de origem das durações", iaMotivos: "motivos da IA das etapas",
params: "parâmetros", exec: "modo executivo (inclui as durações guardadas ao ligar)",
restricoes: "datas fixadas das etapas",
rede: "tipos de ligação e restrições (TT/IT/datas)", extras: "tarefas sem preço",
cal: "calendários das frentes", mat: "compatibilidade com versões anteriores (valores guardados)",
iaProv: "origem da IA nas dependências das etapas" };
var E = { duracoes: "durações das subetapas", marcos: "marcos das subetapas", predecessoras: "dependências das subetapas",
lags: "esperas entre subetapas", tipos: "tipos de dependência das subetapas", equipes: "equipes das subetapas",
agente: "marcas de origem das subetapas", iaMotivos: "motivos da IA das subetapas",
iaProv: "origem da IA nas dependências e equipes das subetapas" };
function F(T) {
var U = e(), V = null, W;
function X(Y, Z) { var _ = U.bytes(Z === undefined ? null : Z); if (!V || _ > V.bytes) V = { rotulo: Y, bytes: _ }; }
if (!h(T)) return null;
for (W in T) if (i(T, W) && W !== "sub") X(D[W] || W, T[W]);
if (h(T.sub)) for (W in T.sub) if (i(T.sub, W)) X(E[W] || ("subetapas: " + W), T.sub[W]);
return V;
}
function G(T) {
var U = e(), V = {}, W;
for (W in T) if (i(T, W) && W !== "_conflitoDe") V[W] = T[W];
return U.bytes(V);
}
function H(T, U) {
var V = F(T.cronograma);
return "o plano de execução desta obra ficaria com " + k(U) + " KB (limite " + k(c) +
" KB por obra, porque o planejamento de todas as obras da empresa sincroniza num documento só de 1 MiB)" +
(V ? ". O que mais ocupa: " + V.rotulo + " (" + k(V.bytes) + " KB)" : "") +
". Nada foi gravado. Avise o suporte da RA com estes números.";
}
var I = ["params", "duracoes", "marcos", "predecessoras", "lags", "duracoesAgente", "iaMotivos", "exec", "restricoes"];
var J = I.concat(["rede", "cal", "mat"]);
var K = ["duracoes", "marcos", "predecessoras", "lags", "tipos", "equipes", "agente", "iaMotivos"];
var L = { rede: ["etapas", "folhas", "datas"], cal: ["de", "dur", "agente"], mat: ["etapas", "folhas", "restricoes", "pend"] };
function M(T, U) {
(U ? I : J).forEach(function (V) { if (i(T, V) && !h(T[V])) T[V] = {}; });
if (i(T, "sub") && !h(T.sub)) T.sub = {};
if (h(T.sub)) K.forEach(function (V) { if (i(T.sub, V) && !h(T.sub[V])) T.sub[V] = {}; });
if (!U) Object.keys(L).forEach(function (V) {
if (!h(T[V])) return;
L[V].forEach(function (W) { if (i(T[V], W) && !h(T[V][W])) T[V][W] = {}; });
});
return T;
}
function N(T) {
if (!h(T)) return null;
var U = {};
if (T.texto === 1) U.texto = 1;
if (T.origem === 1) U.origem = 1;
if (!U.texto && !U.origem) return null;
if (typeof T.em === "string" && /^\d{4}-\d{2}-\d{2}$/.test(T.em)) U.em = T.em;
return U;
}
function O(T, U) {
var V = {};
if (h(U)) V.cronOrc = U;
if (T && T.texto) V.soMarca = true;
if (T && T.origem) V.semOrigem = true;
return V;
}
var P = "obr_sonda000000000000";
var Q = "Responsavel pela obra - planejamento - medicao - supervisao.";
var R = "2026-01-01T00:00:00.000Z";
var S = {
ENTIDADE: b,
TETO_PLANO: c,
ehLista: g,
idPlano: r,
bases: w,
ativa: x,
proximaVersao: function (T, U) { var V = x(T, U); return V ? V.versao + 1 : 1; },
plano: function (T, U) {
var V = j(U), W;
if (!g(T) || !V) return null;
for (W = 0; W < T.length; W++) {
var X = T[W];
if (u(X) && j(X.obraId) === V && X.id === r(V)) return X;
}
return null;
},
tamanho: function (T) { var U = e(); return U ? U.bytes(g(T) ? T : []) : null; },
ocupacao: C,
arquivarBase: A,
bytesPlano: G,
idAvanco: s,
ehAvanco: v,
avanco: function (T, U) {
var V = j(U), W;
if (!g(T) || !V) return null;
for (W = 0; W < T.length; W++) {
var X = T[W];
if (v(X) && j(X.obraId) === V && X.id === s(V)) return X;
}
return null;
},
salvarAvanco: function (T, U, V) {
V = V || {};
var W = e();
if (!W) return o(p);
if (T == null) T = [];
if (!g(T)) return o(q, { codigo: "nao-lista" });
if (!v(U)) return o("o registro não é um lançamento de avanço. Nada foi gravado.");
var X = j(U.obraId);
if (!X || U.id !== s(X)) return o("lançamento de avanço com identificação inválida (esperado " + s(X) + ") — nada foi gravado.");
if (!g(U.nos)) return o("o lançamento de avanço não tem a lista de tarefas — nada foi gravado.", { codigo: "forma" });
var Y = f();
if (!Y) return o("o módulo do avanço não carregou — nada foi gravado.");
var Z = null;
U.nos.forEach(function (ea, fa) {
if (Z || !h(ea)) return;
if (!i(ea, "b") || ea.b == null) return;
if (typeof ea.b !== "string" || !ea.b.length || ea.b.length > Y.B_MAX)
Z = "o lastro da tarefa " + (ea.id || "(sem id)") + " está fora da forma (texto de 1 a " + Y.B_MAX + " caracteres) — nada foi gravado.";
});
if (Z) return o(Z, { codigo: "lastro" });
var _ = null;
U.nos.forEach(function (ea) {
if (_ || !h(ea) || ea.rs === 1) return;
if (j(ea.o) !== "medicao") return;
if (i(ea, "b") && typeof ea.b === "string" && ea.b.length) return;
_ = "a tarefa " + (ea.id || "(sem id)") + " foi gravada com a procedência “medição” e sem o boletim que a sustenta — " +
"sem o lastro não há [Rever], e o aparelho leria o número como digitado. Nada foi gravado. " +
"Recarregue o app e lance de novo; se repetir, avise o suporte da RA (nenhum avanço já gravado foi apagado).";
});
if (_) return o(_, { codigo: "origem-sem-lastro", programacao: true });
var $ = {}, aa;
for (aa in U) if (i(U, aa) && aa !== "_conflitoDe") $[aa] = U[aa];
$.fmt = 1;
var ba = V.carimbo != null ? j(V.carimbo) : null;
$.atualizadoEm = ba || n(V.agora);
if (!$.criadoEm) $.criadoEm = $.atualizadoEm;
if (V.por != null) $.por = j(V.por).slice(0, 60);
var ca = Y.bytes($);
if (ca > Y.TETO) {
return o("o avanço lançado desta obra ficaria com " + Math.round(ca / 102.4) / 10 + " KB (limite " +
Math.round(Y.TETO / 1024) + " KB por obra). Nada foi gravado. Resuma o avanço das etapas já concluídas: as datas por subetapa delas passam a ser as planejadas dentro da janela real.",
{ codigo: "teto-avanco", bytes: ca, teto: Y.TETO });
}
var da = B(T, $, $.atualizadoEm);
if (!da.ok) return da;
da.registro = $;
if (ba) da.manterCarimbo = true;
return da;
},
limparAvanco: function (T, U) {
var V = j(U);
if (!g(T) || !V) return g(T) ? T.slice() : [];
return T.filter(function (W) { return !(v(W) && j(W.obraId) === V); });
},
normalizarCron: M,
normalizarIaResumo: N,
opcoesCorte: O,
maiorPedaco: F,
ROT_CRON: D,
ROT_SUB: E,
novaBase: function (T, U, V, W) {
W = W || {};
var X = e();
if (!X) return o(p);
if (T == null) T = [];
if (!g(T)) return o(q, { codigo: "nao-lista" });
var Y = j(U);
if (!Y) return o("linha de base sem obra — ela pertence a uma obra. Nada foi gravado.");
if (!h(V)) return o("nada para gravar: a linha de base não veio.");
if (V.erro) return o(String(V.erro), V.bytes != null ? { bytes: V.bytes } : null);
if (V.tipo !== "base") return o("o registro não é uma linha de base (tipo " + j(V.tipo) + "). Nada foi gravado.");
if (j(V.obraId) !== Y) return o("esta linha de base foi congelada para outra obra — congele de novo a partir desta. Nada foi gravado.");
var Z = !!(W.seloGravado === true && V.resumida && V.detalheNoSelo && !V.arquivada);
if ((V.resumida || V.arquivada) && !Z) return o("uma versão resumida não pode virar a linha de base ativa (sem as subetapas o previsto × realizado não fecha). Congele de novo. Nada foi gravado.");
if (!g(V.nos) || !V.nos.length || (!Z && !g(V.curva))) return o("linha de base sem etapas ou sem curva — congele de novo a partir do cronograma. Nada foi gravado.");
var _ = V.versao;
if (!(typeof _ === "number" && _ >= 1 && _ % 1 === 0)) return o("versão da linha de base inválida (" + _ + ") — use 1, 2, 3… Nada foi gravado.");
var $ = x(T, Y), aa = $ ? $.versao + 1 : 1;
if (_ !== aa) {
return o(_ < aa
? "a versão " + _ + " da linha de base já existe nesta obra (a ativa é a v" + $.versao + ") — linha de base não se regrava; reprogramar cria a versão " + aa + ". Nada foi gravado."
: "a próxima versão da linha de base desta obra é a " + aa + ", não a " + _ + " — congele de novo como versão " + aa + ". Nada foi gravado.",
{ codigo: "versao", proxima: aa });
}
if (_ > 1 && !j(V.motivo).trim()) return o("informe o motivo da reprogramação — a versão " + _ + " substitui a " + (_ - 1) + " na comparação da obra. Nada foi gravado.");
var ba = n(W.agora);
var ca = l(V);
var da = W.sufixo != null ? j(W.sufixo) : (ba.replace(/\D/g, "").slice(2, 17) + Math.random().toString(36).slice(2, 6));
ca.id = j(V.id) + "_" + da;
for (var ea = 0; ea < T.length; ea++) {
if (T[ea] && (T[ea].id === V.id || T[ea].id === ca.id)) return o("já existe um registro com o id da linha de base (" + j(T[ea].id) + ") — linha de base é imutável e não se regrava. Nada foi gravado.", { codigo: "versao", proxima: aa });
}
delete ca.grande;
if (W.selado === true) ca.selado = 1;
if (W.contratual === true) ca.contratual = true;
if (h(W.aprovacao)) ca.aprovacao = l(W.aprovacao);
delete ca._conflitoDe;
ca.atualizadoEm = ba;
if (!ca.criadoEm) ca.criadoEm = ba;
var fa = X.bytes(ca);
if (fa > X.TETO_BASE) {
return o("linha de base grande demais (" + k(fa) + " KB; o limite é " + k(X.TETO_BASE) + " KB por versão, porque todas as linhas de base da empresa sincronizam juntas num documento de 1 MiB). Agrupe subetapas pequenas ou encurte os nomes das etapas e subetapas e congele de novo. Nada foi gravado.", { codigo: "teto-base", bytes: fa });
}
var ga = B(T, ca, ba, W.selos);
if (!ga.ok) return ga;
ga.base = ca;
return ga;
},
FASES: y,
iniciarPlano: function (T, U, V, W, X) {
X = X || {};
var Y = X.regua === "1281";
var Z = e();
if (!Z) return { erro: p };
if (!h(T) || !j(T.id)) return { erro: "sem orçamento — o plano de execução nasce do orçamento ligado à obra. Nada foi criado." };
if (!h(U) || !j(U.id)) return { erro: "sem obra — o plano de execução pertence a uma obra. Nada foi criado." };
if (j(U.orcamentoId) !== j(T.id)) {
return j(U.orcamentoId)
? { erro: "a obra está ligada a outro orçamento — o plano de execução nasce do orçamento ligado a ela. Para planejar por este, troque o orçamento no cadastro da obra (Editar → Orçamento). Nada foi criado.", codigo: "outro-orcamento" }
: { erro: "a obra ainda não está ligada a este orçamento — escolha-o no cadastro da obra (Editar → Orçamento) e inicie o plano de novo. Nada foi criado.", codigo: "sem-orcamento" };
}
var _ = h(T.cronograma) ? M(l(T.cronograma), Y) : {};
var $ = n(V);
var aa = {
id: r(U.id), tipo: "plano", obraId: j(U.id),
orcamentoId: j(T.id), orcNumero: j(T.numero).slice(0, 40),
cronograma: _, iniciadoEm: $, criadoEm: $, atualizadoEm: $,
por: j(W).slice(0, 60)
};
var ba = Y ? null : N(X.iaResumo);
if (ba) { if (!ba.em) ba.em = $.slice(0, 10); aa.iaResumo = ba; }
var ca = G(aa);
if (ca > c) {
var da = l(aa);
Z.cortarMotivos(da.cronograma, Y ? { regua: "1281" } : O(ba, T.cronograma));
var ea = G(da);
if (ea > c) return { erro: H(da, ea), codigo: "teto-plano", bytes: ea };
}
return aa;
},
medirIniciar: function (T, U, V) {
V = V || {};
var W = e();
if (!W) return { erro: p };
if (!h(T) || !j(T.id)) return { erro: "sem orçamento para medir." };
var X = V.regua === "1281", Y = {}, Z;
if (h(U) && j(U.id)) { for (Z in U) if (i(U, Z)) Y[Z] = U[Z]; }
else Y.id = P;
Y.orcamentoId = j(T.id);
var _ = this.iniciarPlano(T, Y, V.agora || R, V.por != null ? V.por : Q,
X ? { regua: "1281" } : { iaResumo: V.iaResumo });
var $ = X ? "1281" : "nova";
if (_ && _.erro) {
if (_.codigo === "teto-plano") return { bytes: _.bytes, cabe: false, teto: c, regua: $ };
return { erro: _.erro, codigo: _.codigo || null, regua: $ };
}
var aa = l(_);
W.cortarMotivos(aa.cronograma, X ? { regua: "1281" } : O(N(_.iaResumo), T.cronograma));
var ba = G(aa);
return { bytes: ba, cabe: ba <= c, teto: c, regua: $ };
},
salvarPlano: function (T, U, V) {
V = V || {};
var W = e();
if (!W) return o(p);
if (T == null) T = [];
if (!g(T)) return o(q, { codigo: "nao-lista" });
if (!u(U)) return o("o registro não é um plano de execução. Nada foi gravado.");
var X = j(U.obraId);
if (!X || U.id !== r(X)) return o("plano de execução com identificação inválida (esperado " + r(X) + ") — nada foi gravado.");
if (!h(U.cronograma)) return o("o plano de execução não tem cronograma — nada foi gravado.");
var Y = this.plano(T, X);
if (V.novo && Y && !V.substituir) {
return o("esta obra já tem plano de execução" + (Y.orcNumero ? " (do orçamento " + Y.orcNumero + ")" : "") +
" — iniciar de novo apagaria as edições feitas nele. Nada foi gravado.", { codigo: "ja-existe" });
}
var Z = {}, _;
for (_ in U) if (i(U, _) && _ !== "_conflitoDe") Z[_] = U[_];
Z.atualizadoEm = n(V.agora);
if (!Z.criadoEm) Z.criadoEm = Z.atualizadoEm;
if (V.por != null) Z.por = j(V.por).slice(0, 60);
var $ = N(Z.iaResumo);
if ($) Z.iaResumo = $; else delete Z.iaResumo;
M(Z.cronograma);
var aa = W.cortarMotivos(Z.cronograma, O($, V.cronOrc));
var ba = G(Z);
if (ba > c) return o(H(Z, ba), { codigo: "teto-plano", bytes: ba });
var ca = B(T, Z, Z.atualizadoEm);
if (!ca.ok) return ca;
ca.plano = Z;
ca.motivos = aa;
if (aa.msg) ca.msg = ca.msg ? (ca.msg + " " + aa.msg) : aa.msg;
return ca;
},
orcComPlano: function (T, U, V) {
if (!h(T) || !u(U) || !h(U.cronograma)) return null;
var W = {}, X;
for (X in T) if (i(T, X)) W[X] = T[X];
W.cronograma = U.cronograma;
W._planoDaObra = j(U.obraId);
W._avancoDaObra = (v(V) && j(V.obraId) === j(U.obraId)) ? V : null;
try {
Object.defineProperty(W, "_iaOrc", { value: (j(T.id) === j(U.orcamentoId) && h(T.cronograma)) ? T.cronograma : null,
enumerable: false, configurable: true, writable: true });
Object.defineProperty(W, "_iaResumo", { value: N(U.iaResumo), enumerable: false, configurable: true, writable: true });
} catch (Y) { }
return W;
},
orcDaObra: function (T, U, V) {
var W = null, X = null;
if (g(U)) { W = this.plano(U, V); X = this.avanco(U, V); }
else if (h(U)) { W = U.plano || null; X = U.avanco || null; }
return this.orcComPlano(T, W, X);
}
};
a.CronoBase = S;
if (typeof module !== "undefined" && module.exports) module.exports = S;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
