/*RA:7e20b42ac0e38e7224ad1de1f4988c0f:c0be0850bc0922ed659d00689b94a01d*/
(function (a) {
"use strict";
var b = "OrcaPRO_Tarefa";
var c = { tarefa: "OrcaPRO_Tarefa", codOrc: "OrcaPRO_CodOrc", etapa: "OrcaPRO_Etapa", categoria: "categoria", tipo: "tipo IFC" };
var d = {
tarefa: "Pela tarefa do plano",
etapa: "Só pela etapa (a etapa tem tarefas; a peça sobe na janela dela inteira)",
categoria: "Pela categoria (estimado)",
tipo: "Pelo tipo de peça (estimado)",
existente: "Existente (reforma) — não é obra"
};
function e(D, E) { return !!D && Object.prototype.hasOwnProperty.call(D, E); }
function f(D) { return (D && typeof D.length === "number") ? D : []; }
function g(D) { var E = +D; return isFinite(E) ? E : 0; }
function h(D) { return String(D == null ? "" : D).trim(); }
function i(D) { return h(D).toLowerCase().replace(/\s+/g, " "); }
function j(D) { return h(D).toUpperCase().replace(/\s+/g, ""); }
function k(D) { return (D < 10 ? "0" : "") + D; }
function l(D) {
if (!D) return "";
if (typeof D === "string") { var E = /^(\d{4})-(\d{2})-(\d{2})/.exec(D); return E ? E[1] + "-" + E[2] + "-" + E[3] : ""; }
if (typeof D.getFullYear !== "function" || !isFinite(D.getTime())) return "";
return D.getFullYear() + "-" + k(D.getMonth() + 1) + "-" + k(D.getDate());
}
function m(D) {
if (D) return D;
if (a.Cronograma) return a.Cronograma;
if (typeof require !== "undefined") { try { return require("./cronograma.js"); } catch (E) {} }
return null;
}
function n(D) {
var E = { ok: false, porId: {}, porNumero: {}, nomeFolha: {}, nomeEtapa: {}, servPorCod: {}, folhas: [], etapas: [], filhos: {} };
var F = f(D && D.atividades);
if (!F.length) return E;
E.ok = true;
F.forEach(function (G) {
if (!G || G.id == null) return;
var H = String(G.id);
E.porId[H] = G;
if (G.numero != null && h(G.numero) && !e(E.porNumero, h(G.numero))) E.porNumero[h(G.numero)] = H;
if (G.tipo === "etapa") {
E.etapas.push(H);
var I = i(G.nome); if (I) (E.nomeEtapa[I] = E.nomeEtapa[I] || []).push(H);
}
if (G.papel === "folha") {
E.folhas.push(H);
var J = i(G.nome); if (J) (E.nomeFolha[J] = E.nomeFolha[J] || []).push(H);
if (G.tipo !== "etapa" && G.paiId != null) (E.filhos[String(G.paiId)] = E.filhos[String(G.paiId)] || []).push(H);
}
if (G.tipo === "servico") {
var K = j(G.codigo); if (K) (E.servPorCod[K] = E.servPorCod[K] || []).push(H);
}
});
return E;
}
function o(D, E) {
var F = D.porId[String(E)], G = 0;
while (F && F.papel !== "folha" && F.paiId != null && G++ < 6) F = D.porId[String(F.paiId)];
return (F && F.papel === "folha") ? String(F.id) : null;
}
function p(D, E) {
var F = D.porId[String(E)];
return F ? String(F.etapaId != null ? F.etapaId : F.id) : null;
}
var q = /^\s*(\d+(?:\.(?:\d+|g))*)(?:\s*[-–—·:|]\s*|\s+|$)(.*)$/i;
function r(D) {
var E = h(D), F = q.exec(E);
if (F) return { numero: F[1].toLowerCase(), nome: h(F[2]) };
return { numero: "", nome: E };
}
function s(D, E) {
var F = i(E), G = D.nomeFolha[F] || [];
if (G.length === 1) return { id: G[0] };
if (G.length > 1) return { erro: "há " + G.length + " tarefas com o nome “" + h(E) + "” (" + G.map(function (I) { return D.porId[I].numero; }).join(", ") + ") — use o número da tarefa no carimbo" };
var H = D.nomeEtapa[F] || [];
if (H.length === 1) return { id: H[0] };
if (H.length > 1) return { erro: "há " + H.length + " etapas com o nome “" + h(E) + "” — use o número no carimbo" };
return null;
}
function t(D, E) {
var F = h(E);
if (!F) return null;
if (e(D.porId, F)) return u(D, F, "");
var G = r(F);
if (G.numero) {
var H = e(D.porNumero, G.numero) ? D.porNumero[G.numero] : null;
if (H && (!G.nome || i(G.nome) === i(D.porId[H].nome))) return u(D, H, "");
var I = s(D, F);
if (I && I.id) return u(D, I.id, "");
if (G.nome) {
var J = s(D, G.nome);
if (J && J.id) {
return u(D, J.id, H
? "o carimbo diz “" + F + "”, mas o nº " + G.numero + " agora é “" + D.porId[H].nome + "”: liguei pelo nome, à tarefa " + D.porId[J.id].numero + " (o plano foi renumerado — recarimbe pelo plugin)"
: "o nº " + G.numero + " não existe mais neste plano: liguei pelo nome, à tarefa " + D.porId[J.id].numero + " (recarimbe pelo plugin)");
}
if (J && J.erro) return { erro: J.erro };
return { erro: H
? "o nº " + G.numero + " é “" + D.porId[H].nome + "” e o carimbo diz “" + G.nome + "”; nenhuma tarefa tem esse nome — o plano foi renumerado? Recarimbe pelo plugin"
: "não há tarefa nº " + G.numero + " nem com o nome “" + G.nome + "” neste plano" };
}
return { erro: "não há tarefa nº " + G.numero + " neste plano" };
}
var K = s(D, G.nome);
if (K && K.id) return u(D, K.id, "");
if (K && K.erro) return { erro: K.erro };
return { erro: "nenhuma tarefa nem etapa se chama “" + F + "” neste plano (o nome tem de ser igual — use o número, ex.: 3.2)" };
}
function u(D, E, F) {
var G = D.porId[E];
if (G.tipo === "servico") { var H = o(D, E); return H ? { no: H, servicoId: E, aviso: F } : { erro: "o serviço " + G.numero + " não está em nenhuma tarefa" }; }
return { no: E, servicoId: null, aviso: F };
}
function v(D, E, F) {
var G = j(E); if (!G) return null;
var H = D.servPorCod[G] || [];
if (!H.length) return { erro: "o código " + h(E) + " não está em nenhum serviço deste orçamento" };
if (F != null) {
var I = H.filter(function (L) { return p(D, L) === String(F); });
if (!I.length) return { erro: "o código " + h(E) + " não está na etapa carimbada (" + (D.porId[String(F)] ? D.porId[String(F)].nome : F) + ")" };
H = I;
}
var J = {}, K = [];
H.forEach(function (L) { var M = o(D, L); if (M && !e(J, M)) { J[M] = true; K.push(M); } });
if (K.length === 1) return { no: K[0], servicoId: H.length === 1 ? H[0] : null, aviso: "" };
return { erro: "o código " + h(E) + " está em " + K.length + " tarefas (" + K.map(function (L) { return D.porId[L].numero; }).join(", ") + ") — carimbe OrcaPRO_Tarefa para dizer qual" };
}
function w(D, E, F) {
F = F || {};
var G = n(E);
var H = {};
f(F.plano && F.plano.elementos).forEach(function (P) { if (P && P.id != null) H[String(P.id)] = P; });
var I = {}, J = { tarefa: 0, etapa: 0, categoria: 0, tipo: 0, existente: 0, total: 0 };
var K = {}, L = {}, M = {};
function N(P, Q, R) { if (!e(P, Q)) { R.n = 0; P[Q] = R; } P[Q].n++; }
f(D).forEach(function (P) {
if (!P || P.id == null) return;
var Q = String(P.id), R = H[Q] || null;
J.total++;
var S = String(P.fase || (R && R.fase) || "").toLowerCase();
if (S === "existente") { I[Q] = { nivel: "existente", fonte: "OrcaPRO_Fase", noId: null, etapaId: null, servicoId: null, numero: "", nome: "", aviso: "" }; J.existente++; return; }
var T = (R && R.etapaId != null) ? String(R.etapaId) : null;
var U = null, V = "";
if (G.ok && h(P.tarefa)) {
U = t(G, P.tarefa); V = c.tarefa;
if (U && U.erro) { N(K, "t|" + h(P.tarefa), { campo: c.tarefa, valor: h(P.tarefa), motivo: U.erro }); U = null; }
}
if (!U && G.ok && h(P.codOrc)) {
var W = v(G, P.codOrc, T); V = c.codOrc;
if (W && W.erro) N(K, "c|" + j(P.codOrc) + "|" + (T || ""), { campo: c.codOrc, valor: h(P.codOrc), motivo: W.erro });
else U = W;
}
var X;
if (U && U.no) {
var Y = G.porId[U.no], Z = p(G, U.no);
X = { nivel: "tarefa", fonte: V, noId: U.no, etapaId: Z, servicoId: U.servicoId || null,
numero: h(Y.numero), nome: h(Y.nome), aviso: U.aviso || "" };
if (U.aviso) N(M, U.aviso, { msg: U.aviso });
if (T && Z && T !== Z) {
N(L, V + "|" + U.no + "|" + T, { campo: V, valor: h(V === c.tarefa ? P.tarefa : P.codOrc),
tarefa: X.numero + " " + X.nome, etapaCarimbo: (G.porId[T] && G.porId[T].nome) || h(P.etapa) });
}
} else if (T) {
var _ = G.porId[T];
var $ = !!(G.ok && _ && _.papel === "folha");
X = { nivel: $ ? "tarefa" : "etapa", fonte: c.etapa, noId: T, etapaId: T, servicoId: null,
numero: _ ? h(_.numero) : "", nome: _ ? h(_.nome) : h(P.etapa), aviso: "" };
} else if (R && R.exato) {
X = { nivel: "categoria", fonte: c.categoria, noId: null, etapaId: null, servicoId: null, numero: "", nome: String(R.cat || ""), aviso: "" };
} else {
X = { nivel: "tipo", fonte: c.tipo, noId: null, etapaId: null, servicoId: null, numero: "", nome: String((R && R.cat) || ""), aviso: "" };
}
I[Q] = X;
J[X.nivel]++;
});
function O(P) { return Object.keys(P).map(function (Q) { return P[Q]; }).sort(function (Q, R) { return R.n - Q.n; }); }
return { porEl: I, n: J, semPar: O(K), conflitos: O(L), avisos: O(M), temArvore: G.ok, _I: G };
}
function x(D, E) {
var F = n(E), G = {};
function H(I, J) { if (I == null) return; G[String(I)] = (G[String(I)] || 0) + J; }
Object.keys(F.porId).forEach(function (I) {
var J = F.porId[I];
if (J.tipo !== "servico") return;
var K = f(D && D.etapas)[J.etapaIdx], L = K ? f(K.itens)[J.itemIdx] : null;
var M = L ? g(L.quantidade) * g(L.custoUnitario) : 0;
H(I, M);
var N = o(F, I); if (N && N !== I) H(N, M);
var O = p(F, I); if (O && O !== N) H(O, M);
});
return G;
}
function y(D, E) {
var F = (D && D._I) || n(E);
var G = {};
Object.keys((D && D.porEl) || {}).forEach(function (N) {
var O = D.porEl[N];
if (O && O.noId != null) G[O.noId] = (G[O.noId] || 0) + 1;
});
var H = false, I = 0, J = 0, K = [];
F.folhas.forEach(function (N) {
var O = F.porId[N], P = (O.valor == null) ? null : g(O.valor);
if (P != null) H = true;
var Q = G[N] || 0;
if (P != null) { I += P; if (Q) J += P; }
K.push({ id: N, numero: h(O.numero), nome: h(O.nome), etapaId: p(F, N), venda: P, nPecas: Q, marco: !!O.marco });
});
var L = {};
Object.keys((D && D.porEl) || {}).forEach(function (N) { var O = D.porEl[N]; if (O && O.nivel === "etapa") L[O.noId] = (L[O.noId] || 0) + 1; });
var M = K.filter(function (N) { return !N.nPecas && !N.marco; }).sort(function (N, O) { return g(O.venda) - g(N.venda); });
return {
tarefas: K, semPeca: M, soEtapa: Object.keys(L).map(function (N) { var O = F.porId[N]; return { id: N, numero: O ? h(O.numero) : "", nome: O ? h(O.nome) : N, nPecas: L[N], nTarefas: (F.filhos[N] || []).length }; }),
vendaTotal: H ? I : null, vendaComPeca: H ? J : null,
pctVenda: H && I > 0 ? J / I : null,
n: (D && D.n) || null, semPar: (D && D.semPar) || [], conflitos: (D && D.conflitos) || [], avisos: (D && D.avisos) || [],
temArvore: F.ok
};
}
function z(D, E, F, G) {
G = G || {};
var H = E && E.porEl ? E.porEl[String(D)] : null;
if (!H) return null;
var I = (E && E._I) || n(F);
var J = { nivel: H.nivel, nivelRot: d[H.nivel] || H.nivel, fonte: H.fonte, aviso: H.aviso || "", numero: H.numero, nome: H.nome, etapa: null, servico: null,
inicio: "", termino: "", critica: false, folga: null, venda: null, custo: null, nPecas: 0, avanco: null };
if (H.noId == null) return J;
var K = I.porId[String(H.noId)];
var L = H.etapaId != null ? I.porId[String(H.etapaId)] : null;
if (L && L !== K) J.etapa = { numero: h(L.numero), nome: h(L.nome) };
if (H.servicoId && I.porId[H.servicoId]) { var M = I.porId[H.servicoId]; J.servico = { numero: h(M.numero), nome: h(M.nome), codigo: h(M.codigo), unidade: h(M.unidade) }; }
if (K) {
J.inicio = l(K.dataInicio);
J.termino = A(F, K, G.Cronograma);
J.critica = !!K.critico; J.folga = K.folga == null ? null : g(K.folga);
J.venda = K.valor == null ? null : g(K.valor);
if (G.custos && e(G.custos, String(H.noId))) J.custo = g(G.custos[String(H.noId)]);
if (K.avanco) J.avanco = { estado: K.avanco.estado, pct: g(K.avanco.pct), iniReal: K.avanco.iniReal || null, fimReal: K.avanco.fimReal || null };
}
Object.keys(E.porEl).forEach(function (N) { if (E.porEl[N] && E.porEl[N].noId === H.noId) J.nPecas++; });
return J;
}
function A(D, E, F) {
if (!E || !E.dataInicio) return "";
if (E.marco || !(g(E.fim) > g(E.inicio))) return l(E.dataInicio);
var G = m(F);
try { if (G && typeof G.calendario === "function") return l(G.calendario(D).dia(g(E.fim) - 1)); } catch (H) {}
return l(E.dataFim);
}
function B(D, E) {
var F = n(D), G = [];
if (!F.ok) return G;
f(D.atividades).forEach(function (H) {
if (!H || H.papel !== "folha") return;
var I = H.tipo === "etapa" ? H : F.porId[String(H.etapaId)];
G.push({ numero: h(H.numero), nome: h(H.nome), etapa: I ? h(I.nome) : "", etapaNumero: I ? h(I.numero) : "",
tipo: H.tipo === "etapa" ? "etapa" : (H.tipo === "soltos" ? "soltos" : "subetapa"),
inicio: l(H.dataInicio), fim: A(D, H, E), critica: !!H.critico, marco: !!H.marco,
carimbo: h(H.numero) + " " + h(H.nome) });
});
return G;
}
var C = {
PARAM: b, FONTE: c, NIVEL_ROT: d,
indice: n, lerCarimbo: r, casaTarefa: t, casaCodigo: v,
resolver: w, custos: x, conferir: y, ficha: z, tarefasRevit: B,
folhaDe: o, terminoIncl: A
};
a.BIMElo = C;
if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
