/*RA:3f7697fcf5942a9a2f37c5fe5a7efd58:4f54590b57ce7e8a77be48e2862aa66e*/
(function (a) {
"use strict";
function b(u, v) {
if (a[u]) return a[u];
if (typeof require === "function") { try { return require(v); } catch (w) {} }
return null;
}
function c(u) { return Array.isArray(u) ? u : []; }
var d = { agua_fria: 1, esgoto: 1, ventilacao: 1, agua_quente: 1 };
function e(u) {
var v = {};
c(u && u.ops).forEach(function (w) { if (w && w.op === "instAlterar" && w.id != null && w.dn != null && isFinite(Number(w.dn))) v[String(w.id)] = Number(w.dn); });
return v;
}
function f(u) {
var v = {}, w = u && u.instalacoes;
["pecas", "acessorios", "trechos"].forEach(function (x) { c(w && w[x]).forEach(function (y) { if (y && y.id != null) v[String(y.id)] = y; }); });
return v;
}
function g(u, v) {
c(u).forEach(function (w) {
if (!w) return;
if (w.op === "lote") { g(w.ops, v); return; }
if (w.op === "trecho") v(w);
});
}
function h(u, v, w) {
w = w || {};
var x = b("HidDimensionar", "./hiddimensionar.js");
if (!x || typeof v !== "function") return { ok: false, motivo: "O dimensionamento não está disponível para ajustar os diâmetros do traçado.", alterados: [], mantidos: [], resultado: null };
var y, z;
try { y = v(u); z = x.calcular(y); } catch (R) { return { ok: false, motivo: "O cálculo dos diâmetros falhou (" + (R && R.message ? R.message : R) + ").", alterados: [], mantidos: [], resultado: null }; }
var A = e(z), B = {};
c(y && y.opcoes && y.opcoes.travados).forEach(function (R) { B[String(R)] = 1; });
var C = [], D = [], E = {}, F = {};
c(w.existentes).forEach(function (R) { F[String(R)] = 1; });
var G = w.dnExistente || {}, H = {};
(function R(S) { c(S).forEach(function (T) { if (!T) return; if (T.op === "lote") R(T.ops); else if (T.op === "apagar" && T.id != null) H[String(T.id)] = 1; }); })(u);
g(u, function (R) {
var S = String(R.id);
E[S] = 1;
if (F[S] && !H[S]) { if (G[S] != null && Number(R.dn) !== Number(G[S])) R.dn = G[S]; D.push({ id: S, dn: R.dn, motivo: "trecho já desenhado" }); return; }
if (A[S] == null) return;
if (R.sistema != null && !d[R.sistema]) return;
if (B[S]) { D.push({ id: S, dn: R.dn, motivo: "travado" }); return; }
if (Number(R.dn) === A[S]) return;
C.push({ id: S, de: R.dn, para: A[S], sistema: R.sistema });
R.dn = A[S];
});
var I = {};
(function R(S) { c(S).forEach(function (T) { if (!T) return; if (T.op === "lote") R(T.ops); else if (T.novoId != null && T.trecho != null) I[String(T.novoId)] = String(T.trecho); }); })(u);
var J = f(y && y.modelo && y.modelo.estado);
Object.keys(A).forEach(function (R) {
var S = J[R];
if (E[R] || F[R] || !S || (S.sistema != null && !d[S.sistema]) || B[R]) return;
var T = I[R], U = {};
while (T != null && !F[T] && !U[T]) { U[T] = 1; T = I[T]; }
if (T != null && F[T] && !H[T]) { D.push({ id: R, dn: S.dn, motivo: "pedaço de tubo já desenhado" }); return; }
u.push({ op: "instAlterar", id: R, dn: A[R] });
if (Number(S.dn) !== A[R]) C.push({ id: R, de: S.dn, para: A[R], sistema: S.sistema, divisao: true });
});
var K = {}, L = [];
g(u, function (R) { if (R.sistema === "agua_fria" && !B[String(R.id)]) K[String(R.id)] = 1; });
var M = {}; c(z && z.sistemas && z.sistemas.agua_fria && z.sistemas.agua_fria.trechos).forEach(function (R) { M[String(R.id)] = 1; });
Object.keys(K).forEach(function (R) { if (!M[R]) L.push(R); });
var N = null;
if (L.length && !Object.keys(M).length) {
var O = z && z.sistemas && z.sistemas.agua_fria, P = c(O && O.pendencias).concat(c(z && z.pendencias).filter(function (R) { return /alimenta|press|entrada\./i.test(JSON.stringify(R)); }));
var Q = P[0]; N = Q ? String(Q.motivo || Q.texto || Q.chave || "").slice(0, 160) : "o cálculo da água fria não rodou (confira a alimentação)";
}
return { ok: true, motivo: null, alterados: C, mantidos: D, resultado: z, afSemCalculo: L.length, afMotivo: N };
}
function i(u, v, w) {
var x = {}, y = k(u), z = [], A = c(u && u.sistemas && u.sistemas.agua_fria && u.sistemas.agua_fria.trechos).length > 0;
if (A) return z;
c(w).forEach(function (B) { x[String(B)] = 1; });
c(v && v.instalacoes && v.instalacoes.trechos).forEach(function (B) {
if (!B || B.sistema !== "agua_fria" || x[String(B.id)]) return;
if (!y[String(B.id)]) z.push(String(B.id));
});
return z;
}
function j(u, v) {
var w = f(v), x = [];
c(u && u.ops).forEach(function (y) {
if (!y || y.op !== "instAlterar" || y.dn == null) return;
var z = w[String(y.id)];
if (z && Number(z.dn) !== Number(y.dn)) x.push({ id: String(y.id), sistema: z.sistema, desenhado: Number(z.dn), calculado: Number(y.dn) });
});
return x;
}
function k(u) {
var v = {};
["agua_fria", "esgoto", "ventilacao", "agua_quente"].forEach(function (w) {
c(u && u.sistemas && u.sistemas[w] && u.sistemas[w].trechos).forEach(function (x) {
var y = String(x.id), z = Number(x.dn), A = v[y] || (v[y] = { dn: null, travado: false });
if (isFinite(z) && (A.dn == null || z > A.dn)) A.dn = z;
if (x.travado) A.travado = true;
});
});
return v;
}
function l(u, v, w) {
var x = k(u), y = {}, z = {};
c(w).forEach(function (A) { y[String(A)] = 1; });
c(v && v.instalacoes && v.instalacoes.trechos).forEach(function (A) {
var B = String(A.id), C = x[B], D = Number(A.dn), E;
if (y[B] || (C && C.travado)) E = "Travado";
else if (!C || C.dn == null) E = "Não calculado";
else E = D === C.dn ? "Sim" : (D > C.dn ? "Maior que o calculado" : "Não");
z[B] = { desenhado: D, calculado: C && C.dn != null ? C.dn : null, situacao: E, igual: E === "Sim" };
});
return z;
}
function m(u) {
u = c(u); if (!u.length) return "";
var v = u.slice(0, 3).map(function (w) { return w.id + " (DN " + w.desenhado + " no modelo, DN " + w.calculado + " no cálculo)"; }).join("; ");
return "Diâmetros ainda não aplicados: " + u.length + " trecho(s) do modelo têm DN diferente do calculado — " + v + (u.length > 3 ? "; …" : "") + ". Memorial, planilhas, caderno e orçamento sairiam com o tubo do desenho, diferente do cálculo. Aplique os diâmetros (Ctrl+Z desfaz) e emita de novo.";
}
function n(u, v, w) {
var x = l(u, v, w), y = {}, z = { "Sim": 0, "Maior que o calculado": 0.5, "Travado": 1, "Não calculado": 2, "Não": 3 };
c(v && v.instalacoes && v.instalacoes.trechos).forEach(function (A) {
var B = String(A.sistema) + "|" + Number(A.dn), C = x[String(A.id)];
if (C && (y[B] == null || z[C.situacao] > z[y[B]])) y[B] = C.situacao;
});
return y;
}
var o = { bacia_caixa_acoplada: "vaso com caixa acoplada", bacia_valvula_descarga: "vaso com válvula de descarga", bacia_caixa_suspensa: "vaso com caixa suspensa" };
function p(u) { return String(u).replace(/\b[a-z]+(_[a-z0-9]+)+\b/g, function (v) { return o[v] || v.replace(/_/g, " "); }); }
var q = { agua_fria: "água fria", agua_quente: "água quente", esgoto: "esgoto", ventilacao: "ventilação", pluvial: "pluvial", incendio: "incêndio", industrial: "fluido industrial" };
function r(u, v, w) {
var x = f(w), y = {}, z = [];
function A(D, E, F) {
var G = D && D.sistemas, H = E === "ventilacao" ? G && G.esgoto && G.esgoto.ventilacao : G && G[E] && G[E].trechos;
return c(H).filter(function (I) { return String(I.id) === F; })[0] || null;
}
function B(D, E, F) {
var G = A(u, D, E) || A(v, D, E);
if (G && c(G.passos).length && D !== "agua_fria" && D !== "agua_quente") return p(c(G.passos).join("; "));
if (G && G.vazao_ls != null) return "vazão de projeto de " + String(Math.round(G.vazao_ls * 100) / 100).replace(".", ",") + " L/s: o cálculo precisa de DN " + F + " para a velocidade e a pressão nos pontos";
return "o cálculo pede DN " + F;
}
function C(D, E) {
var F = x[D], G = F ? Number(F.dn) : NaN; E = Number(E);
if (!F || !isFinite(G) || !isFinite(E) || !(E > G)) return;
var H = F.sistema || "agua_fria";
if (!y[D]) { y[D] = { id: D, sistema: H, sistemaNome: q[H] || H, desenhado: G, exigido: E, motivo: "" }; z.push(D); }
else if (E > y[D].exigido) y[D].exigido = E;
}
c(u && u.ops).forEach(function (D) { if (D && D.op === "instAlterar" && D.id != null && D.dn != null) C(String(D.id), D.dn); });
["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial"].forEach(function (D) {
var E = v && v.sistemas, F = D === "ventilacao" ? E && E.esgoto && E.esgoto.ventilacao : E && E[D] && E[D].trechos;
c(F).forEach(function (G) { if (G && G.dnReq != null) C(String(G.id), G.dnReq); });
});
return z.map(function (D) { var E = y[D]; E.motivo = B(E.sistema, D, E.exigido); return E; });
}
function s(u) {
u = c(u); if (!u.length) return "";
var v = u.slice(0, 3).map(function (w) { return w.id + " (DN " + w.desenhado + " no desenho, DN " + w.exigido + " exigido)"; }).join("; ");
return u.length + " trecho(s) do desenho têm DN menor que o exigido pelo cálculo: " + v + (u.length > 3 ? "; …" : "") + ". Nada no desenho é alterado sem você mandar.";
}
var t = { VERSAO: 2, abaixo: r, textoAbaixo: s, passada: h, pendentes: j, afSemCalculo: i, mapaConferencia: l, textoTrava: m, conferenciaPorGrupo: n };
a.HidDnCoerente = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
