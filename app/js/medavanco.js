/*RA:aac4dd3a592653714875a6eb20da0f06:5c721fef8800551f4a03e4f8559d70e4*/
(function (a) {
"use strict";
function b(s, t) {
var u = a[s];
if (!u && typeof require !== "undefined") { try { u = require(t); } catch (v) { u = null; } }
return u || null;
}
function c(s, t) { return !!s && typeof s === "object" && Object.prototype.hasOwnProperty.call(s, t); }
function d(s) { return Object.prototype.toString.call(s) === "[object Array]"; }
function e(s) { return !!s && typeof s === "object" && !d(s); }
function f(s) { return d(s) ? s : []; }
function g(s) { return s == null ? "" : String(s); }
function h(s) {
if (typeof s === "number") return isFinite(s) ? s : 0;
var t = parseFloat(String(s == null ? "" : s).replace(",", "."));
return isFinite(t) ? t : 0;
}
function i(s) {
var t = g(s).slice(0, 10);
return /^\d{4}-\d{2}-\d{2}$/.test(t) ? t : "";
}
function j(s) { return Math.round(s * 10) / 10; }
function k(s) { return Math.round(s * 100) / 100; }
function l(s) {
var t = {}, u;
for (u in s) if (c(s, u)) t[u] = s[u];
return t;
}
function m(s, t, u, v) {
var w = (t && t.pMed != null) ? j(t.pMed) : null;
if (w == null) return false;
var x = i(t.i), y = i(t.f);
if (!x || x > u) return false;
if (y && (y < x || y > u)) y = null;
s.p = y ? 100 : w;
s.i = x;
s.f = y || null;
s.em = u;
if (v) { delete s.o; delete s.b; }
else {
s.o = "medicao";
if (t.b) s.b = g(t.b);
else delete s.o;
}
return true;
}
function n(s) {
return { p: s.p == null ? null : s.p, i: s.i || null, f: s.f || null, o: s.o || null, b: s.b || null };
}
function o(s, t) {
return s.p === t.p && s.i === t.i && s.f === t.f && s.o === t.o && s.b === t.b;
}
var p = 99.95;
var q = 0.5;
var r = {
pronto: true,
_dep: b,
FECHA: p,
EPS_PP: q,
dataRef: function (s) {
if (!e(s)) return "";
return i(s.periodoFim) || i(s.data) || "";
},
ordem: function (s) {
if (!e(s)) return "￿|￿|￿";
var t = g(s.numero);
var u = t.replace(/\d+/g, function (v) { return ("0000000000" + v).slice(-10); });
return this.dataRef(s) + "|" + u + "|" + g(s.id);
},
contam: function (s, t, u, v) {
var w = this, x = t || {}, y = g(u), z = [];
var A = e(v) ? v : null;
f(s).forEach(function (B) {
if (!e(B) || B.id == null) return;
if (g(B.obraId) !== y) return;
if (typeof x.ehAprovado !== "function" || !x.ehAprovado(B.status)) return;
if (typeof x.modoDe !== "function" || x.modoDe(B) !== "orcamento") return;
if (B.lancarAvanco === false) return;
if (A && !c(A, g(B.orcamentoId))) return;
z.push(B);
});
z.sort(function (B, C) { var D = w.ordem(B), E = w.ordem(C); return D < E ? -1 : (D > E ? 1 : 0); });
return z;
},
mapasB: function (s, t) {
var u = this, v = g(t), w = [];
f(s).forEach(function (A) {
if (!e(A) || A.id == null) return;
if (g(A.obraId) !== v) return;
w.push(A);
});
w.sort(function (A, B) { var C = u.ordem(A), D = u.ordem(B); return C < D ? -1 : (C > D ? 1 : 0); });
var x = {}, y = {}, z;
for (z = 0; z < w.length; z++) {
x[g(w[z].id)] = z;
if (w[z].numero != null && w[z].numero !== "") y[g(w[z].id)] = g(w[z].numero);
}
return { ordemB: x, numeroB: y };
},
acumuladoPorItem: function (s, t) {
t = t || {};
var u = i(t.corte), v = typeof t.itemExiste === "function" ? t.itemExiste : null;
var w = this, x = {}, y = {}, z = {}, A = {}, B = [], C = {};
f(s).forEach(function (D) {
var E = w.dataRef(D);
if (u && E && E > u) return;
f(D.itens).forEach(function (F) {
if (!e(F)) return;
var G = g(F.itemId);
if (!G) return;
if (v && !v(G)) {
var H = G + "|" + g(D.id);
if (!c(C, H)) {
C[H] = 1;
B.push({ itemId: G, boletim: g(D.id), numero: g(D.numero), motivo: "fora-do-orcamento" });
}
return;
}
var I = h(F.pctPeriodo);
if (!(I > 0)) return;
var J = c(x, G) ? x[G] : 0;
var K = Math.min(100, j(J + I));
x[G] = K;
if (!c(y, G)) y[G] = E;
z[G] = { b: g(D.id), dataRef: E };
if (J < p && K >= p) A[G] = E;
});
});
return { acum: x, primeiro: y, ultimo: z, fechouEm: A, fora: B };
},
linhasSinteticas: function (s, t, u) {
u = u || {};
var v = u.chaveServico;
if (typeof v !== "function" || !e(t) || !e(t.acum)) return [];
var w = [];
f(s).forEach(function (x) {
if (!e(x) || x.itemId == null || x.itemId === "") return;
var y = g(x.itemId);
if (!c(t.acum, y)) return;
var z = t.acum[y];
if (!(z > 0)) return;
var A = h(x.quantidade);
if (!(A > 0)) return;
var B = (t.ultimo && t.ultimo[y]) || { dataRef: "" };
w.push({ chave: v({ origem: "orcamento", refId: y, unidade: x.unidade }),
refId: y, origem: "orcamento", unidade: g(x.unidade), numero: g(x.numero), descricao: g(x.nome),
previsto: A, lancamentos: [{ data: B.dataRef, qtd: k(A * z / 100) }] });
});
return w;
},
porNo: function (s, t, u) {
u = u || {};
var v = this, w = [], x = [];
var y = u.CronoPlan || b("CronoPlan", "./cronoplan.js");
var z = u.Cronograma || b("Cronograma", "./cronograma.js");
var A = u.Avanco || b("Avanco", "./avancoservico.js");
if (!y || typeof y.realizadoPorNo !== "function" || !z || typeof z.eap !== "function" || !A || typeof A.chaveServico !== "function") {
return { ok: false, porNo: {}, fora: [], avisos: [{ tipo: "medavanco-sem-modulo",
msg: "os módulos do cronograma não carregaram — a medição não entra no avanço." }] };
}
if (!e(t) || !f(t.etapas).length) {
return { ok: false, porNo: {}, fora: [], avisos: [{ tipo: "medavanco-sem-orcamento",
msg: "o plano da obra não tem orçamento com etapas — a medição não entra no avanço." }] };
}
var B = i(u.corte);
var C = this.contam(s, { ehAprovado: u.ehAprovado, modoDe: u.modoDe }, u.obraId, u.familia);
var D = [];
try { D = z.eap(t, u.calc || null) || []; } catch (M) { D = []; }
var E = [], F = {};
f(D).forEach(function (M) {
if (!M || M.tipo !== "servico") return;
E.push(M);
if (M.itemId != null && M.itemId !== "") F[g(M.itemId)] = M;
});
var G = this.acumuladoPorItem(C, { corte: B, itemExiste: function (M) { return c(F, M); } });
G.fora.forEach(function (M) {
x.push(M);
w.push({ tipo: "medavanco-item-fora", msg: "o item " + M.itemId + " do boletim " + (M.numero || M.boletim) +
" não existe mais no orçamento do plano: não entra no avanço." });
});
var H = this.linhasSinteticas(E, G, { chaveServico: A.chaveServico });
var I = y.realizadoPorNo(t, H, { valores: u.valores, dataCorte: B,
opcionaisIncluidos: u.opcionaisIncluidos, calc: u.calc || null });
if (!I || I.erro) {
return { ok: false, porNo: {}, fora: x, avisos: w.concat([{ tipo: "medavanco-sem-realizado",
msg: (I && I.erro) || "não consegui apurar o que as medições dizem por tarefa." }]) };
}
var J = {};
f(I.ordem).forEach(function (M) { J[M] = { lista: [], vistos: {} }; });
f(I.ordem).forEach(function (M) {
var N = I.porNo[M];
if (!N || N.tipo !== "servico" || N.itemId == null || N.itemId === "") return;
var O = g(N.itemId), P = M, Q = 0;
while (P && c(J, P) && Q++ < 60) {
if (!c(J[P].vistos, O)) { J[P].vistos[O] = 1; J[P].lista.push(O); }
P = I.porNo[P] ? I.porNo[P].paiId : null;
}
});
var K = e(u.realD) ? u.realD : null;
var L = {};
f(I.ordem).forEach(function (M) {
var N = I.porNo[M];
if (!N) return;
var O = (J[M] || { lista: [] }).lista, P = [], Q;
for (Q = 0; Q < O.length; Q++) if (c(G.acum, O[Q]) && G.acum[O[Q]] > 0) P.push(O[Q]);
if (!P.length) return;
var R = null;
for (Q = 0; Q < P.length; Q++) {
var S = G.ultimo[P[Q]];
if (!S) continue;
if (R == null || v._maisNovo(S.b, R.b, u.ordemB)) R = S;
}
var T = null;
for (Q = 0; Q < P.length; Q++) {
var U = G.primeiro[P[Q]];
if (U && (T == null || U < T)) T = U;
}
var V = (e(u.iniPlan) && c(u.iniPlan, M)) ? i(u.iniPlan[M]) : "";
if (V && T && V < T) T = V;
var W = i(u.iniObra);
if (W && T && T < W) T = W;
var X = P.length === O.length, Y = null;
for (Q = 0; X && Q < P.length; Q++) {
if (!(G.acum[P[Q]] >= p)) { X = false; break; }
var Z = G.fechouEm[P[Q]];
if (Z && (Y == null || Z > Y)) Y = Z;
}
L[M] = { p: N.pct == null ? null : j(N.pct), i: T, f: (X && Y) ? Y : null,
b: R ? R.b : null,
bNumero: (R && e(u.numeroB) && c(u.numeroB, R.b)) ? u.numeroB[R.b] : null,
itens: O.length, itensMedidos: P.length,
semDiario: v.semDiario(K, M) };
});
return { ok: true, porNo: L, fora: x, avisos: w, real: I, acumulado: G, boletins: C };
},
_maisNovo: function (s, t, u) {
if (e(u) && c(u, s) && c(u, t)) return u[s] > u[t];
return g(s) > g(t);
},
semDiario: function (s, t) {
if (!e(s) || !e(s.porNo)) return null;
var u = s.porNo[t];
if (!u) return null;
if (u.tipo === "servico") return u.ligado !== true;
var v = f(s.ordem), w, x = false;
for (w = 0; w < v.length; w++) {
var y = s.porNo[v[w]];
if (!y || y.tipo !== "servico") continue;
var z = y.paiId, A = 0, B = false;
while (z && A++ < 60) {
if (z === t) { B = true; break; }
z = s.porNo[z] ? s.porNo[z].paiId : null;
}
if (!B) continue;
x = true;
if (y.ligado === true) return false;
}
return x;
},
sugestoes: function (s, t, u, v) {
v = v || {};
var w = v.CronoAvanco || b("CronoAvanco", "./cronoavanco.js");
var x = [], y = e(v.nomes) ? v.nomes : {}, z = e(v.numeroB) ? v.numeroB : {};
var A = e(v.contam) ? v.contam : null;
var B = v.modo === "aprovar", C = g(v.gatilho);
var D = e(v.marcadas) ? v.marcadas : null;
var E = (w && typeof w.ler === "function") ? w.ler(s, {}) : { porId: {}, lista: [] };
var F = E.porId || {};
var G = {}, H = i(s && s.corte);
f(s && s.nos).forEach(function (P) { if (e(P) && P.id != null) G[g(P.id)] = P; });
var I = {};
f(E.lista).forEach(function (P) { if (P && P.rs === 1) I[P.id] = 1; });
var J = e(v.paiDe) ? v.paiDe : {};
function K(P) {
if (c(I, P)) return true;
var Q = J[P], R = 0;
while (Q && R++ < 60) { if (c(I, Q)) return true; Q = J[Q]; }
return false;
}
var L = (t && e(t.porNo)) ? t.porNo : {};
var M = [], N;
for (N in L) if (c(L, N)) M.push(N);
M.sort();
M.forEach(function (P) {
var Q = L[P];
if (!Q || Q.p == null) return;
var R = c(F, P) ? F[P] : null;
var S = y[P] || {};
var T = { id: P, numero: g(S.numero), nome: g(S.nome) || P, acao: null, pMed: Q.p,
pDiario: null, pAvanco: R ? (R.f ? 100 : (R.p == null ? 0 : R.p)) : null,
origemAvanco: R ? (R.o || "digitado") : null, i: Q.i, f: Q.f, b: Q.b,
bNumero: Q.b && c(z, Q.b) ? z[Q.b] : null, marcada: false, motivo: null };
if (u && e(u.porNo) && u.porNo[P] && u.porNo[P].pct != null) T.pDiario = j(u.porNo[P].pct);
if (K(P)) { T.acao = "coberta-rs"; x.push(T); return; }
if (R && (R.p === 0 || R.p == null) && !R.i && !R.o && !R.b) { T.acao = "lapide"; x.push(T); return; }
if (R && R.o === "medicao" && R.b && A && !c(A, R.b)) { T.acao = "sem-lastro"; x.push(T); return; }
if (R && R.o === "medicao" && Q.semDiario === null) { T.acao = "diario-ilegivel"; x.push(T); return; }
if (R && R.o === "medicao" && Q.semDiario === false) { T.acao = "diario-chegou"; x.push(T); return; }
if (R && R.o === "medicao") {
var U = c(G, P) ? G[P] : null;
if (U && H) {
var V = l(U);
if (m(V, T, H, false) && o(n(U), n(V))) {
T.acao = "igual"; x.push(T); return;
}
}
T.acao = "recalcular";
T.marcada = D ? !!D[P] : true;
if (T.pAvanco != null && T.pMed < T.pAvanco) T.motivo = "baixa";
x.push(T); return;
}
if (R) {
if (T.pAvanco != null && T.pMed > T.pAvanco + q) {
T.acao = "conflito"; T.marcada = D ? !!D[P] : false; x.push(T);
}
return;
}
if (Q.semDiario !== true) {
if (Q.semDiario === null) { T.acao = "diario-ilegivel"; x.push(T); return; }
if (T.pDiario != null && T.pMed > T.pDiario + q) {
T.acao = "conflito"; T.marcada = D ? !!D[P] : false; x.push(T);
}
return;
}
T.acao = "criar";
T.marcada = D ? !!D[P] : true;
x.push(T);
});
if (B) {
var O = e(v.nosDoGatilho) ? v.nosDoGatilho : null;
x.forEach(function (P) {
if (P.acao !== "criar" && P.acao !== "recalcular") { P.marcada = false; return; }
if (C && O && !c(O, P.id)) { P.marcada = false; P.motivo = P.motivo || "fora-do-gatilho"; return; }
if (P.motivo === "baixa") P.marcada = false;
});
}
return x;
},
lastro: function (s, t, u, v) {
v = v || {};
var w = v.CronoAvanco || b("CronoAvanco", "./cronoavanco.js");
var x = (w && typeof w.ler === "function") ? w.ler(s, {}) : { lista: [] };
var y = {}, z = [];
f(t).forEach(function (B) { if (e(B) && B.id != null) y[g(B.id)] = B; });
var A = u || {};
f(x.lista).forEach(function (B) {
if (!B || B.rs === 1 || !B.b || B.o !== "medicao") return;
var C = c(y, B.b) ? y[B.b] : null;
var D = null;
if (!C) D = "excluida";
else if (C.status === "rejeitada") D = "rejeitada";
else if (typeof A.ehAprovado === "function" && !A.ehAprovado(C.status)) D = "reaberta";
else if (C.lancarAvanco === false) D = "fora-da-conta";
if (!D) return;
z.push({ id: B.id, b: B.b, bNumero: (e(v.numeroB) && c(v.numeroB, B.b)) ? v.numeroB[B.b] : null, situacao: D });
});
z.sort(function (B, C) { return B.id < C.id ? -1 : (B.id > C.id ? 1 : 0); });
return z;
},
aplicar: function (s, t, u) {
u = u || {};
var v = !!u.semOrigem;
var w = { rec: null, mudou: false, resumo: { criadas: 0, recalculadas: 0, baixadas: [], ids: [] } };
if (!e(s)) return w;
var x = i(s.corte);
if (!x) return w;
var y = {}, z;
for (z in s) if (c(s, z)) y[z] = s[z];
var A = [], B = {};
f(s.nos).forEach(function (C) {
if (!e(C)) { A.push(C); return; }
var D = l(C);
B[g(D.id)] = A.length;
A.push(D);
});
f(t).forEach(function (C) {
if (!C || !C.marcada) return;
if (C.acao !== "criar" && C.acao !== "recalcular" && C.acao !== "conflito") return;
if (v && C.acao !== "criar") return;
var D = g(C.id);
if (!D) return;
var E = c(B, D) ? B[D] : -1;
var F = E > -1 ? A[E] : { id: D };
var G = E > -1 ? n(F) : null;
if (!m(F, C, x, v)) return;
if (E < 0) { B[D] = A.length; A.push(F); w.resumo.criadas++; w.resumo.ids.push(D); }
else {
if (o(G, n(F))) return;
w.resumo.recalculadas++;
w.resumo.ids.push(D);
if (G && G.p != null && F.p < G.p) {
w.resumo.baixadas.push({ id: D, de: G.p, para: F.p, motivo: C.motivo || "recalculo",
numero: g(C.numero), nome: g(C.nome), bNumero: C.bNumero || null });
}
}
w.mudou = true;
});
if (!w.mudou) return w;
y.nos = A;
w.rec = y;
return w;
}
};
a.MedAvanco = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
