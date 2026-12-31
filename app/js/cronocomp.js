/*RA:98b4cca5e4a21eb35969c6ff3731d15e:b98e7179add1a298a8a46a9f2535ef5e*/
(function (a) {
"use strict";
function b(D, E) {
var F = a[D];
if (!F && typeof require !== "undefined") { try { F = require(E); } catch (G) { F = null; } }
return F || null;
}
function c() { return b("CronoPlan", "./cronoplan.js"); }
function d() { return b("Cronograma", "./cronograma.js"); }
function e(D) { return Object.prototype.toString.call(D) === "[object Array]"; }
function f(D) { return !!D && typeof D === "object" && !e(D); }
function g(D, E) { return !!D && typeof D === "object" && Object.prototype.hasOwnProperty.call(D, E); }
function h(D) { return D == null ? "" : String(D); }
function i(D) { return e(D) ? D : []; }
function j(D) { return (D < 10 ? "0" : "") + D; }
function k(D) { return (D && typeof D.getTime === "function" && !isNaN(D.getTime())) ? D.getFullYear() + "-" + j(D.getMonth() + 1) + "-" + j(D.getDate()) : null; }
function l(D) {
var E = /^(\d{4})-(\d{2})-(\d{2})/.exec(h(D));
if (!E) return null;
var F = new Date(+E[1], +E[2] - 1, +E[3]);
return (F.getFullYear() === +E[1] && F.getMonth() === +E[2] - 1 && F.getDate() === +E[3]) ? F : null;
}
function m(D, E) {
var F = l(D), G = l(E);
if (!F || !G) return null;
return Math.round((Date.UTC(G.getFullYear(), G.getMonth(), G.getDate()) - Date.UTC(F.getFullYear(), F.getMonth(), F.getDate())) / 86400000);
}
function n(D) { var E = /^(\d{4})-(\d{2})-(\d{2})/.exec(h(D)); return E ? E[3] + "/" + E[2] + "/" + E[1] : h(D); }
function o(D) {
return h(D).toLowerCase().replace(/[áàâãä]/g, "a").replace(/[éèêë]/g, "e").replace(/[íìîï]/g, "i")
.replace(/[óòôõö]/g, "o").replace(/[úùûü]/g, "u").replace(/ç/g, "c").replace(/\s+/g, " ").trim();
}
function p(D) { return { ok: false, erro: D }; }
var q = { ultimoDia: 1, exclusivo: 1 };
var r = { etapa: 1, folha: 1, servico: 1 };
var s = { tudo: 1, mudou: 1, critico: 1, atrasadas: 1 };
function t(D) {
if (!f(D)) return { erro: "lado da comparação ausente." };
var E = { tipo: D.tipo, rot: h(D.rot), porId: {}, ordem: [], temServ: false, soEtapas: false, cab: null, cal: null, id: "" };
if (D.tipo === "plano") {
var F = D.r, G = d();
if (!F || !e(F.atividades)) return { erro: "o plano atual não tem a árvore EAP — calcule com {eap: true}." };
E.cal = G ? G.calendario(F) : null;
if (!E.cal) return { erro: "o plano atual não tem data de início — sem ela não há data para comparar." };
E.id = "plano";
E.cab = { tipo: "plano", totalDias: F.totalDias, dataInicio: k(F.dataInicio), orcamentoId: h(D.orcamentoId) };
i(F.atividades).forEach(function (M) {
if (!M || M.id == null || M.inicio == null || M.fim == null) return;
var N = M.tipo === "etapa" ? "etapa" : (M.tipo === "servico" ? "servico" : (M.tipo === "subetapa" || M.tipo === "soltos" ? "folha" : null));
if (!N) return;
if (N === "servico" && M.semBase) return;
var O = h(M.id);
E.porId[O] = { id: O, tipo: N, num: h(M.numero), nome: h(M.nome), e: h(M.etapaId), folha: N === "servico" ? h(M.paiId) : (N === "folha" ? O : ""),
i: M.inicio, f: M.fim, crit: !!M.critico, marco: !!M.marco };
E.ordem.push(O);
});
E.temServ = true;
return E;
}
if (D.tipo !== "base" || !f(D.base)) return { erro: "lado da comparação sem a linha de base." };
var H = D.base, I = c();
if (H.arquivada || !e(H.nos) || !H.nos.length) return { erro: "a linha de base v" + h(H.versao) + " foi arquivada e não guarda as etapas neste aparelho — o selo dela não chegou ou está ilegível." };
E.cal = I && I.calendarioDaBase ? I.calendarioDaBase(H) : null;
if (!E.cal) return { erro: "a linha de base v" + h(H.versao) + " não tem calendário legível." };
E.id = h(H.id);
E.cab = { tipo: "base", id: h(H.id), versao: H.versao, totalDias: H.totalDias, dataInicio: H.cal ? h(H.cal.dataInicio) : "",
orcamentoId: h(H.orcamentoId), criadaEm: h(H.criadaEm), opcionaisFora: i(H.opcionaisFora).slice() };
var J = {}, K = D.selo && !D.selo.erro ? D.selo : null;
if (K) i(K.nos).forEach(function (M) { if (M.c) J[h(M.id)] = true; });
var L = {};
i(H.nos).forEach(function (M) {
if (!M || M.id == null) return;
var N = h(M.id);
L[N] = h(M.n);
E.porId[N] = { id: N, tipo: M.t === "e" ? "etapa" : "folha", num: h(M.n), nome: h(M.nm), e: h(M.e), folha: M.t === "e" ? "" : N,
i: Number(M.i), f: Number(M.f), crit: !!J[N], marco: Number(M.f) === Number(M.i) };
E.ordem.push(N);
});
E.soEtapas = !E.ordem.some(function (M) { return E.porId[M].tipo === "folha"; });
if (K && e(K.serv)) {
E.temServ = true;
K.serv.forEach(function (M) {
var N = h(M.id);
if (g(E.porId, N)) return;
E.porId[N] = { id: N, tipo: "servico", num: "", nome: "", e: h(M.etapa), folha: h(M.folha), folhaNum: L[h(M.folha)] || "",
i: Number(M.i), f: Number(M.f), crit: false, marco: Number(M.f) === Number(M.i), q: M.q, u: M.u };
E.ordem.push(N);
});
}
return E;
}
function u(D, E, F) {
var G = D.cal.dia(Math.max(0, E.i)), H;
if (E.f > E.i) H = F === "exclusivo" ? E.f : E.f - 1;
else H = E.i;
var I = D.cal.dia(Math.max(0, H));
return { ini: k(G), fim: k(I), du: E.f - E.i, crit: !!E.crit, marco: E.f <= E.i };
}
function v(D, E, F) {
var G = l(E);
if (!G) return null;
return D.cal.indice(G.getTime(), Math.max(0, F || 0) + 4000);
}
function w(D, E) {
var F = Number(D.cab.totalDias) || 0;
return u(D, { i: 0, f: F, crit: false }, E);
}
function x(D, E) {
if (!f(D) || !f(E) || D.tipo !== E.tipo) return false;
if (D.tipo === "plano") return true;
return !!(D.base && E.base && h(D.base.id) === h(E.base.id));
}
function y(D, E, F, G) {
function H(L, M) { var N = L.porId[M]; return !!N && (G === "servico" || (G === "folha" ? N.tipo !== "servico" : N.tipo === "etapa")); }
var I = [], J = {};
function K(L) { if (!g(J, L) && (H(E, L) || H(F, L))) { J[L] = true; I.push(L); } }
if (D) i(D.ordem).forEach(K);
[E, F].forEach(function (L) {
L.ordem.forEach(function (M) {
if (g(J, M) || !H(L, M)) return;
var N = L.porId[M].e, O = -1, P;
for (P = I.length - 1; P >= 0; P--) {
var Q = E.porId[I[P]] || F.porId[I[P]] || (D && D.porId[I[P]]);
if (Q && (Q.e === N || I[P] === N)) { O = P; break; }
}
J[M] = true;
if (O < 0) I.push(M); else I.splice(O + 1, 0, M);
});
});
return I;
}
function z(D, E, F, G) {
var H = f(E) && g(E, D) ? E[D] : null;
if (!H || !(H.ini || H.fim)) return null;
var I = { ini: h(H.ini) || null, fim: h(H.fim) || null, pct: H.pct == null ? null : Number(H.pct) };
if (!I.fim) {
I.estado = "andamento";
var J = F && F.porId[D];
if (J) { I.fimProj = u(F, J, G).fim; I.rotulo = "previsto pelo plano atual"; }
} else I.estado = "concluido";
return I;
}
function A(D) {
D = D || {};
var E = g(q, D.termino) ? D.termino : "ultimoDia";
var F = g(r, D.detalhe) ? D.detalhe : "folha";
var G = g(s, D.filtro) ? D.filtro : "tudo";
if (!D.A || !D.B) return p("escolha as duas linhas de base da comparação.");
if (x(D.A, D.B)) return p("escolha duas linhas de base diferentes.");
if (!c() || !d()) return p("motores do cronograma não carregados (cronograma.js / cronoplan.js).");
var H = t(D.A), I = t(D.B);
if (H.erro) return p(H.erro);
if (I.erro) return p(I.erro);
var J = null;
if (D.planoAtual) { J = t({ tipo: "plano", r: D.planoAtual }); if (J.erro) J = null; }
var K = [];
function L(ea, fa) { K.push({ tipo: ea, msg: fa }); }
if (F !== "etapa") {
[H, I].forEach(function (ea) { if (ea.soEtapas) L("so-etapas", "a " + ea.rot + " guarda só as etapas (selo de uma versão antiga, já resumida) — nas subetapas e nos serviços ela não aparece."); });
}
var M = [];
if (F === "servico") {
[H, I].forEach(function (ea) {
if (!ea.temServ) { M.push(ea); L("sem-servico", "a " + ea.rot + " não guarda o detalhe por serviço — a comparação por serviço mostra só as subetapas dela."); }
});
}
if (H.cab.orcamentoId && I.cab.orcamentoId && H.cab.orcamentoId !== I.cab.orcamentoId) {
L("outro-orcamento", "as duas versões foram congeladas sobre orçamentos diferentes — só o que tem o mesmo id é comparado.");
}
var N = (function () {
var ea = D.A.base ? D.A.base.cal : null, fa = D.B.base ? D.B.base.cal : null;
if (!ea || !fa) return false;
return Number(ea.diasUteisSemana || 5) === Number(fa.diasUteisSemana || 5) && JSON.stringify(i(ea.feriados)) === JSON.stringify(i(fa.feriados));
})();
var O = y(J, H, I, F);
var P = {};
i(H.cab.opcionaisFora).forEach(function (ea) { P[h(ea)] = true; });
var Q = {};
i(I.cab.opcionaisFora).forEach(function (ea) { Q[h(ea)] = true; });
var R = Math.max(Number(H.cab.totalDias) || 0, Number(I.cab.totalDias) || 0) * 4 + 400;
var S = O.map(function (ea) {
var fa = H.porId[ea] || null, ga = I.porId[ea] || null, ha = J ? J.porId[ea] : null, ia = ha || ga || fa;
if (fa && F !== "servico" && fa.tipo === "servico") fa = null;
if (ga && F !== "servico" && ga.tipo === "servico") ga = null;
var ja = { id: ea, tipo: ia.tipo, numero: ha ? ha.num : (ia.num || ""), nome: ha ? ha.nome : (ia.nome || ""), e: ia.e,
A: fa ? u(H, fa, E) : null, B: ga ? u(I, ga, E) : null, R: z(ea, D.real, J, E),
presenca: fa && ga ? "ambas" : (fa ? "so-A" : "so-B") };
if (!ja.nome && ia.tipo === "servico") ja.nome = "serviço que não está mais no orçamento";
if (ia.tipo === "servico") {
if (!fa && H.temServ === false) ja.semServico = "A";
if (!ga && I.temServ === false) ja.semServico = ja.semServico ? "AB" : "B";
if (ja.semServico) ja.presenca = "sem-servico";
}
if (fa && ga) {
ja.dIniDC = m(ja.A.ini, ja.B.ini); ja.dFimDC = m(ja.A.fim, ja.B.fim);
var ka = v(H, ja.B.fim, R), la = v(H, ja.A.fim, R);
ja.dFimDU = (ka == null || la == null) ? null : ka - la;
ja.dDurDU = (ga.f - ga.i) - (fa.f - fa.i);
ja.mudou = ja.dIniDC !== 0 || ja.dFimDC !== 0 || ja.dDurDU !== 0;
if (fa.e !== ga.e) { ja.mudouDeEtapa = true; ja.mudou = true; }
if (ia.tipo === "servico" && fa.folha !== ga.folha) {
ja.mudouDeFolha = [fa.folhaNum || (H.porId[fa.folha] ? H.porId[fa.folha].num : ""), ga.folhaNum || (I.porId[ga.folha] ? I.porId[ga.folha].num : "")];
ja.mudou = true;
}
} else if (ja.presenca !== "sem-servico") ja.mudou = true;
if (ja.presenca === "so-B" && g(P, ja.e)) ja.opcional = "so-B";
if (ja.presenca === "so-A" && g(Q, ja.e)) ja.opcional = "so-A";
if (ja.R && fa) {
var ma = ja.R.fim || ja.R.fimProj || null;
ja.dRealA = ma ? m(ja.A.fim, ma) : null;
ja.atrasada = ja.dRealA != null && ja.dRealA > 0;
} else if (fa && D.dataCorte && !(ja.R && ja.R.fim)) {
ja.atrasada = h(D.dataCorte) > ja.A.fim;
}
return ja;
});
var T = w(H, E), U = w(I, E);
var V = {
A: { ini: T.ini, fim: T.fim, du: Number(H.cab.totalDias) || 0 },
B: { ini: U.ini, fim: U.fim, du: Number(I.cab.totalDias) || 0 },
difTermino: { dc: m(T.fim, U.fim), du: (function () { var ea = v(H, U.fim, R), fa = v(H, T.fim, R); return (ea == null || fa == null) ? null : ea - fa; })() },
difPrazo: (Number(I.cab.totalDias) || 0) - (Number(H.cab.totalDias) || 0),
mudaram: 0, terminamDepois: 0, terminamAntes: 0, soA: 0, soB: 0, total: S.length, semServico: 0,
critico: { n: 0, maiorAtraso: null },
real: null, cobertura: null
};
S.forEach(function (ea) {
if (ea.presenca === "so-A") V.soA++;
else if (ea.presenca === "so-B") V.soB++;
else if (ea.presenca === "sem-servico") V.semServico++;
else {
if (ea.dIniDC !== 0 || ea.dFimDC !== 0 || ea.dDurDU !== 0 || ea.mudouDeEtapa || ea.mudouDeFolha) V.mudaram++;
if (ea.dFimDC > 0) V.terminamDepois++;
if (ea.dFimDC < 0) V.terminamAntes++;
}
if (ea.A && ea.A.crit) {
V.critico.n++;
if (ea.dFimDU != null && (!V.critico.maiorAtraso || ea.dFimDU > V.critico.maiorAtraso.du)) V.critico.maiorAtraso = { du: ea.dFimDU, id: ea.id, numero: ea.numero, nome: ea.nome };
}
});
var W = null, X = null, Y = false, Z = false;
S.forEach(function (ea) {
if (ea.tipo !== "etapa") return;
if (!ea.R) { Y = true; return; }
Z = true;
if (ea.R.ini && (!W || ea.R.ini < W)) W = ea.R.ini;
if (!ea.R.fim) Y = true; else if (!X || ea.R.fim > X) X = ea.R.fim;
});
if (Z) {
V.real = { ini: W, fim: Y ? null : X };
if (Y && J) {
var _ = w(J, E);
V.real.fimProj = _.fim; V.real.rotulo = "projeção do plano atual — a obra não terminou";
}
var $ = V.real.fim || V.real.fimProj || null;
V.difRealA = $ ? m(T.fim, $) : null;
} else if (!f(D.real) || !Object.keys(D.real).length) {
L("sem-diarios", "nenhum diário publicado — a coluna Real sai vazia.");
}
if (f(D.aditivos)) {
var aa = D.aditivos;
V.cobertura = { prazoDiasAprovado: Number(aa.prazoDiasAprovado) || 0, prazoDiasPendente: Number(aa.prazoDiasPendente) || 0,
nAprovados: Number(aa.nAprovados) || 0, nPendentes: Number(aa.nPendentes) || 0, difTerminoDC: V.difTermino.dc,
texto: (Number(aa.nAprovados) || 0)
? "Aditivos de prazo aprovados: +" + (Number(aa.prazoDiasAprovado) || 0) + " dia(s) em " + aa.nAprovados + " termo(s). A B termina " + Math.abs(V.difTermino.dc || 0) + " dia(s) corrido(s) " + ((V.difTermino.dc || 0) >= 0 ? "depois" : "antes") + " da A. Confira a unidade do prazo no contrato (corridos ou úteis) — o cadastro não diz, e por isso esta tela não afirma se o aditivo cobre a diferença."
: "Nenhum aditivo de prazo aprovado nos contratos desta obra." + ((Number(aa.nPendentes) || 0) ? " Há " + aa.nPendentes + " aguardando aprovação (+" + (Number(aa.prazoDiasPendente) || 0) + " dia(s)) — não contam." : "") };
}
var ba = o(D.busca);
var ca = S.filter(function (ea) {
if (G === "mudou" && !ea.mudou) return false;
if (G === "critico" && !(ea.A && ea.A.crit)) return false;
if (G === "atrasadas" && !ea.atrasada) return false;
if (ba && o(ea.numero + " " + ea.nome).indexOf(ba) < 0) return false;
return true;
});
var da = [
"Término = último dia trabalhado (a convenção do MS Project); o motor guarda o dia seguinte, e a data aqui é a de antes dele.",
"Δ em dias corridos = diferença de datas. Δ em dias úteis contado no calendário da " + H.rot + (N ? "." : " (as duas versões têm calendários diferentes: uma data num dia sem obra na " + H.rot + " conta como o dia útil anterior).")
];
return {
ok: true, detalhe: F, termino: E, filtro: G,
cab: { A: H.cab, B: I.cab, rotA: H.rot, rotB: I.rot, temServA: H.temServ, temServB: I.temServ },
linhas: ca, omitidas: S.length - ca.length, totais: V, avisos: K, rodape: da
};
}
function B(D) {
var E = {}, F = {};
if (!D || !D.ok) return { A: E, B: F };
i(D.linhas).forEach(function (G) {
if (G.A) E[G.id] = { ini: G.A.ini, fim: G.A.fim, marco: G.A.marco };
if (G.B) F[G.id] = { ini: G.B.ini, fim: G.B.fim, marco: G.B.marco };
});
return { A: E, B: F };
}
var C = {
pronto: true,
TERMINO_PADRAO: "ultimoDia",
comparar: A,
lado: t,
ordemDasLinhas: y,
datas: u,
realDe: z,
janelas: B,
diasCorridos: m,
_norm: o,
_br: n,
_dep: b
};
a.CronoComp = C;
if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
