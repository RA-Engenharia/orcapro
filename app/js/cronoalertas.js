/*RA:f322d65bcd23ff1ee7eccbc18869daad:a6b32a830ce6f75bab05979d04b97749*/
(function (a) {
"use strict";
function b(t, u) {
var v = a[t];
if (!v && typeof require !== "undefined") { try { v = require(u); } catch (w) { v = null; } }
return v || null;
}
function c(t, u) { return !!t && Object.prototype.hasOwnProperty.call(t, u); }
function d(t) { return Object.prototype.toString.call(t) === "[object Array]" ? t : []; }
function e(t) { return Object.prototype.toString.call(t) === "[object Date]" && !isNaN(t.getTime()); }
function f(t) { return (t < 10 ? "0" : "") + t; }
function g(t) {
if (e(t)) return t.getFullYear() + "-" + f(t.getMonth() + 1) + "-" + f(t.getDate());
var u = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(t == null ? "" : t));
return u ? u[0] : null;
}
function h(t) { return t ? t.slice(8, 10) + "/" + t.slice(5, 7) + "/" + t.slice(0, 4) : ""; }
function i(t) { return t ? t.slice(8, 10) + "/" + t.slice(5, 7) : ""; }
function j(t) { return Date.UTC(+t.slice(0, 4), +t.slice(5, 7) - 1, +t.slice(8, 10)); }
function k(t, u) { return Math.round((j(u) - j(t)) / 86400000); }
function l(t, u) {
var v = new Date(j(t) + u * 86400000);
return v.getUTCFullYear() + "-" + f(v.getUTCMonth() + 1) + "-" + f(v.getUTCDate());
}
function m(t) {
var u = Math.round(Number(t) * 10) / 10;
return (String(u).replace(".", ",")) + "%";
}
function n(t) { return t + " dia" + (t === 1 ? "" : "s") + " út" + (t === 1 ? "il" : "eis"); }
function o(t, u) { t = String(t == null ? "" : t); return t.length > u ? t.slice(0, u - 1) + "…" : t; }
var p = {
"crono-base": { rotulo: "Cronograma: término depois da linha de base", prioridade: 1, ordem: 0, pre: "cb" },
"crono-critica": { rotulo: "Cronograma: tarefas críticas atrasadas", prioridade: 1, ordem: 1, pre: "cc" },
"crono-marco": { rotulo: "Cronograma: marcos e datas de término", prioridade: 2, ordem: 2, pre: "cm" },
"crono-folga": { rotulo: "Cronograma: folga consumida", prioridade: 2, ordem: 3, pre: "cf" },
"crono-falha": { rotulo: "Cronograma: não conferido", prioridade: 2, ordem: 4, pre: "cx" }
};
var q = 2, r = 7;
var s = {
pronto: true,
TIPOS: p,
DIAS_DISPENSA: r,
daObra: function (t) {
var u = t || {}, v = u.obra || {}, w = u.painel, x = u.r, y = g(u.hoje);
var z = String(v.nome || "sem nome"), A = String(v.id == null ? "" : v.id), B = [];
function C(O, P, Q, R, S, T, U) {
var V = p[O];
B.push({ tipo: O, chave: V.pre + "|" + A + "|" + P, nivel: Math.max(0, Math.round(Number(Q) || 0)),
prioridade: V.prioridade, titulo: R, detalhe: S, obraId: A, obraNome: z,
noId: T == null ? null : String(T), etapaId: U == null ? null : String(U) });
}
if (!w || !y || (w.estado !== "ok" && w.estado !== "sem-diarios")) {
C("crono-falha", "painel", 0, "Não consegui conferir o cronograma da obra " + z + " — abra a obra para ver o motivo.",
w && w.erro ? o(w.erro, 140) : "", null, null);
return B;
}
var D = {};
d(x && x.atividades).forEach(function (O) { if (O && O.id != null) D[String(O.id)] = O; });
var E = {};
d(x && x.etapas).forEach(function (O) { if (O && O.foraDoPrazo) E[String(O.id)] = true; });
var F = g(w.dataCorte), G = F ? " em " + i(F) + (w.fonteCorte === "ultimoDiario" ? " (último diário)" : "") : "";
var H = {};
d(w.nos).forEach(function (O) { if (O && O.id != null) H[String(O.id)] = O.numero; });
d(w.nos).forEach(function (O) {
if (!O || !O.folha) return;
var P = String(O.situacao || "");
if (!/^atrasada/.test(P)) return;
var Q = D[String(O.id)];
if (!Q) return;
var R = Math.max(0, Number(Q.duracao) || 0);
var S = Number(O.previstoPct) || 0, T = Number(O.realPct) || 0;
var U = P === "atrasada (não iniciada)" ? Math.ceil(S / 100 * R) : Math.ceil((S - T) / 100 * R);
var V = String((O.numero ? O.numero + " " : "") + o(O.nome || Q.nome || "", 60));
var W = "previsto " + m(S) + " × executado " + m(T) + G;
if (Q.critico === true) {
C("crono-critica", O.id, U, V + " — atrasada no caminho crítico",
"Obra " + z + " · " + W + " · sem folga: atrasa a entrega", O.id, O.etapaId);
} else {
var X = Math.max(0, Number(Q.folga) || 0);
if (X > 0 && U >= X) {
C("crono-folga", O.id, U - X, V + " — consumiu a folga",
"Obra " + z + " · folga de " + n(X) + "; atraso estimado de " + n(U) + " (" + W + ")", O.id, O.etapaId);
}
}
});
var I = l(y, 7), J = {};
d(w.nos).forEach(function (O) { if (O && O.id != null) J[String(O.id)] = O.realPct; });
d(x && x.atividades).forEach(function (O) {
if (!O || O.marco !== true) return;
var P = O.etapaId != null ? String(O.etapaId) : String(O.id);
if (O.foraDoPrazo === true || c(E, P)) return;
var Q = g(O.dataInicio); if (!Q) return;
var R = c(J, String(O.id)) ? Number(J[String(O.id)]) : null;
if (R != null && R >= 100) return;
var S = "Marco " + String((O.numero ? O.numero + " " : "") + o(O.nome || "", 60));
if (Q < y) {
var T = k(Q, y);
C("crono-marco", O.id, T, S + " venceu há " + T + " dia" + (T === 1 ? "" : "s") + " (" + i(Q) + ") e não está concluído",
"Obra " + z, O.id, O.etapaId);
} else if (Q <= I) {
var U = k(y, Q);
C("crono-marco", O.id, 0, S + (U === 0 ? " vence hoje" : " vence em " + U + " dia" + (U === 1 ? "" : "s")) + " (" + i(Q) + ") e não está concluído",
"Obra " + z, O.id, O.etapaId);
}
});
d(x && x.restricoes && x.restricoes.avisos).forEach(function (O, P) {
if (!O || !O.msg) return;
var Q = O.id != null ? String(O.id) : (O.etapaId != null ? String(O.etapaId) : "r" + P);
C("crono-marco", "tae|" + Q, 1, o(String(O.msg), 160), "Obra " + z, O.id != null ? O.id : null, O.etapaId != null ? O.etapaId : O.id);
});
var K = w.kpis ? Number(w.kpis.desvioTerminoDias) : NaN;
if (w.base && isFinite(K) && K > 0) {
var L = w.base.versao != null ? "v" + w.base.versao : "";
var M = g(x && x.dataFim), N = g(w.base.dataFim);
C("crono-base", L || "base", K, "Obra " + z + " — o plano termina " + n(K) + " depois da linha de base " + L,
(M ? (w.plano ? "plano de execução " : "cronograma ") + h(M) : "") + (N ? " × linha de base " + L + " " + h(N) : "") +
(F ? " · corte " + i(F) : ""), null, null);
}
B.sort(function (O, P) {
return (p[O.tipo].ordem - p[P.tipo].ordem) || (P.nivel - O.nivel) || (O.chave < P.chave ? -1 : (O.chave > P.chave ? 1 : 0));
});
return B;
},
dispensado: function (t, u, v) {
var w = u && c(u, t.chave) ? u[t.chave] : null;
if (!w || !w.ate) return false;
if (String(w.ate) < String(g(v) || "")) return false;
if (Number(t.nivel) >= (Number(w.nivel) || 0) + q) return false;
return true;
},
marcaDispensa: function (t, u) {
return { ate: l(g(u), r), nivel: Math.max(0, Number(t && t.nivel) || 0) };
},
podarDispensas: function (t, u) {
var v = {}, w = g(u) || "";
Object.keys(t || {}).forEach(function (x) { var y = t[x]; if (y && y.ate && String(y.ate) >= w) v[x] = { ate: String(y.ate), nivel: Number(y.nivel) || 0 }; });
return v;
},
agrupar: function (t, u, v) {
var w = {}, x = 0, y = this;
d(t).forEach(function (B) {
if (!B || !c(p, B.tipo)) return;
if (y.dispensado(B, u, v)) { x++; return; }
var C = w[B.tipo] = w[B.tipo] || { ordemObras: [], porObra: {} };
if (!c(C.porObra, B.obraId)) { C.porObra[B.obraId] = []; C.ordemObras.push(B.obraId); }
C.porObra[B.obraId].push(B);
});
var z = [], A = 0;
Object.keys(w).sort(function (B, C) { return p[B].ordem - p[C].ordem; }).forEach(function (B) {
var C = w[B], D = p[B], E = [];
C.ordemObras.forEach(function (F) {
var G = C.porObra[F], H = G[0];
A++;
var I = { tipo: "crono-no", obraId: H.obraId, noId: H.noId, etapaId: H.etapaId };
if (G.length === 1) { E.push({ id: H.chave, chave: H.chave, titulo: H.titulo, detalhe: H.detalhe, prioridade: D.prioridade, nivel: H.nivel, acao: I, n: 1 }); return; }
var J = { "crono-critica": "tarefas críticas atrasadas", "crono-folga": "tarefas que consumiram a folga", "crono-marco": "marcos ou datas de término em risco" };
var K = /^(\S+)/.exec(String(H.titulo || "")), L = K ? K[1] : "";
E.push({ id: H.chave, chave: H.chave, titulo: "Obra " + H.obraNome + ": " + G.length + " " + (J[B] || "alertas") + (L ? " (" + L + " e mais " + (G.length - 1) + ")" : ""),
detalhe: H.titulo + (H.detalhe ? " · " + H.detalhe : ""), prioridade: D.prioridade, nivel: H.nivel, acao: I, n: G.length,
chaves: G.map(function (M) { return M.chave; }), niveis: G.map(function (M) { return M.nivel; }) });
});
z.push({ tipo: B, rotulo: D.rotulo, prioridade: D.prioridade, itens: E });
});
return { grupos: z, unidades: A, dispensados: x };
},
textos: function (t) {
var u = t || {};
var v = u.em ? (function () { var y = new Date(u.em); return isNaN(y.getTime()) ? "" : f(y.getHours()) + ":" + f(y.getMinutes()); })() : "";
var w = "";
if (u.conferindo) w = "Cronogramas: conferindo " + (u.conferidas || 0) + " de " + (u.total || 0) + " obra" + (u.total === 1 ? "" : "s") + "…";
else if (u.pronto) w = u.total ? "Cronogramas conferidos às " + v + " (corte: último diário de cada obra; previsto × realizado dos diários)." : "Nenhuma obra em andamento com cronograma para conferir.";
var x = u.pronto ? "Nenhuma pendência: medições, tarefas, restrições e cronogramas em dia."
: "Nenhuma pendência em medições, tarefas e restrições — cronogramas ainda sendo conferidos.";
return { rodape: w, zen: x };
},
_dep: b
};
a.CronoAlertas = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
