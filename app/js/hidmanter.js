/*RA:bd7b7f0c5511ed55d15e6f60870d7832:7be73b9294ae603e83c2888e1b75bb2c*/
(function (a) {
"use strict";
function b(r) { return Array.isArray(r) ? r : []; }
function c(r, s) { if (a[r]) return a[r]; if (typeof require === "function") { try { return require(s); } catch (t) { return null; } } return null; }
var d = ["amb", "kit", "rede", "bar", "aq", "predio", "lig"], e = { instAlterar: 1, mover: 1, apagar: 1, acessorio: 1, trecho: 1 };
function f(r) { return d.some(function (s) { return r[s] != null; }); }
function g(r, s) { return Math.sqrt((r.x - s.x) * (r.x - s.x) + (r.y - s.y) * (r.y - s.y) + (r.z - s.z) * (r.z - s.z)); }
function h(r, s, t) { var u = t.x - s.x, v = t.y - s.y, w = t.z - s.z, x = u * u + v * v + w * w, y = x ? Math.max(0, Math.min(1, ((r.x - s.x) * u + (r.y - s.y) * v + (r.z - s.z) * w) / x)) : 0; return g(r, { x: s.x + u * y, y: s.y + v * y, z: s.z + w * y }); }
function i(r, s) { return h(r, s.p1, s.p2) <= 0.03; }
function j(r, s) {
var t = [];
(function u(v, w) { b(v).forEach(function (x) { if (!x) return; if (x.op === "lote") { u(x.ops, w || (s ? !!s(x) : /^hid/.test(String(x.origem || "")))); return; } t.push({ o: x, mao: !w && !f(x) }); }); })(r, false);
return t;
}
function k(r) { return r.op === "instAlterar" && r.travaTraco !== undefined && Object.keys(r).every(function (s) { return s === "op" || s === "id" || s === "travaTraco"; }); }
function l(r) { return r.rede != null ? "rede" : (r.bar != null ? "bar" : (r.aq != null ? "aq" : (r.amb != null ? "amb" : null))); }
function m(r) {
var s = {}, t = {}, u = {}, v = {};
j(r && r.ops, r && r.inteligente).forEach(function (x) {
var y = x.o, z = y.id != null ? String(y.id) : null;
if (y.op === "acessorio" && y.novoId != null) u[String(y.novoId)] = String(y.trecho);
if (!x.mao) {
if (z == null || y.mist != null || y.mistDe != null) return;
if (y.op === "apagar") { delete s[z]; delete v[z]; return; }
var A = l(y); if (A && (y.op === "trecho" || y.op === "peca")) { t[z] = A; delete s[z]; delete v[z]; }
return;
}
if (y.op === "instAlterar" && y.travaTraco !== undefined && z != null) { if (String(y.travaTraco) === "1") { s[z] = "travado"; delete v[z]; } else { delete s[z]; v[z] = 1; } if (k(y)) return; }
if (!e[y.op]) return;
if (y.op === "acessorio") { var B = y.trecho != null ? String(y.trecho) : null; B = u[B] || B; if (B && t[B] && !s[B]) { s[B] = "editado"; delete v[B]; } return; }
if (z == null) return;
var C = t[z] ? z : (u[z] && t[u[z]] ? u[z] : null); if (C && s[z] !== "travado") { s[z] = "editado"; delete v[z]; }
});
var w = { amb: {}, rede: {}, bar: {}, aq: {}, livres: v };
Object.keys(s).forEach(function (x) { var y = t[x] || t[u[x]]; if (y) w[y][x] = s[x]; });
return w;
}
function n(r) {
r = r || {};
var s = { ids: {}, conta: {}, esperas: {}, sistemas: [], ventilacao: [], naRede: {}, algum: false }, t = c("HidKit", "./hidkit.js"), u = c("HidJaLigado", "./hidjaligado.js");
var v = (r.editados && r.editados.amb) || {}, w = Object.keys((r.editados && r.editados.rede) || {}).length > 0, x = {}, y = {}, z = {}, A = {}, B = {}; b(r.alvos).forEach(function (U) { x[String(U)] = 1; });
var C = {}; b(r.aparelhos).forEach(function (U) { C[String(U)] = 1; });
if (!t || !u || !(Object.keys(v).length || w)) return s;
var D = r.estado || {}, E = D.instalacoes || {}, F = {}, G = {}, H = {};
b(E.trechos).concat(b(E.pecas), b(E.acessorios), b(D.familias)).forEach(function (U) { if (U && U.id != null) H[String(U.id)] = U; });
b(t.achatar(r.ops)).forEach(function (U) {
if (!U || U.id == null || U.op === "apagar") return;
if (U.op === "acessorio" && U.novoId != null) G[String(U.novoId)] = String(U.trecho);
if (U.kit != null && C[String(U.kit)]) [U.id, U.novoId].forEach(function (V) { if (V != null) y[String(V)] = 1; });
if (U.bar != null) [U.id, U.novoId].forEach(function (V) { if (V != null) A[String(V)] = 1; });
if (U.rede != null) [U.id, U.novoId].forEach(function (V) { if (V != null) z[String(V)] = 1; });
if (U.amb != null && U.ambParte !== "reaproveitada" && x[String(U.amb)] && (U.op === "trecho" || U.op === "peca" || U.op === "acessorio" || U.op === "familia" || U.op === "anotar" || U.op === "criar")) F[String(U.id)] = U;
if (U.op === "trecho" && U.redeParte === "espera" && U.esperaOriginal) B[String(U.id)] = U.esperaOriginal; else if (U.op === "trecho") delete B[String(U.id)];
});
function I(U) { var V = H[U] || F[U]; if (!V) return null; if (V.sistema) return String(V.sistema); if (F[U] && F[U].op === "familia") return "esgoto";
var W = V.trecho != null ? String(V.trecho) : null; W = W && (H[W] || F[W] || H[G[W]]); return W && W.sistema ? String(W.sistema) : null; }
function J(U) { return !!F[U] || (G[U] != null && !!F[K(U)]); }
function K(U) { var V = 0; while (G[U] != null && V++ < 20) U = G[U]; return U; }
function L(U) { return !!H[U] && I(U) === "ventilacao" && F[U].op === "trecho" && (F[U].ambParte !== "ventilacao_primaria" || !!v[U]); }
var M = {}; Object.keys(v).forEach(function (U) { if (!J(U)) return; var V = I(U); if (V) (M[V] = M[V] || []).push(U); });
if (w && !M.esgoto) M.esgoto = [];
if (!Object.keys(M).length) return s;
s.algum = true;
if (M.ventilacao && !M.esgoto && Object.keys(F).some(L)) M.esgoto = [];
var N = {}; b(t.achatar(r.ops)).forEach(function (U) {
if (!U || U.id == null || U.op === "apagar" || U.ambParte === "reaproveitada" || !f(U)) return;
[U.id, U.novoId].forEach(function (V) { if (V == null) return; V = String(V); var W = I(V), X = !!W && !!M[W] && (J(V) || !!y[V] || (W === "esgoto" && !!z[V])); if (!X) N[V] = 1; else if (!J(V)) s.conta[V] = 1; });
});
var O = u.analisar({ estado: D, avaliarFam: r.avaliarFam, gerados: N }), P = u.agua ? u.agua({ estado: D, avaliarFam: r.avaliarFam, gerados: N, barrilete: A }) : { aparelhos: {}, tubos: {} };
function Q(U) { U = String(U); if (!J(U)) return; s.ids[U] = 1; s.ids[K(U)] = 1; }
var R = null; function S() { var U = c("BimInst", "./biminst.js"); if (!R) R = U ? { lig: b(U.rede(D, r.avaliarFam).ligacoes), PC: U.PECAS || {} } : { lig: [], PC: {} }; return R; }
function T(U, V) {
var W = b(E.trechos).filter(function (ba) { return ba && ba.p1 && ba.p2 && ba.sistema === U; }), X = {}, Y = true, Z = b(E.pecas).filter(function (ba) { return ba && ba.sistema === U; }), _ = {}, $ = {};
W.forEach(function (ba) { var ca = String(ba.id); if (V[ca] || (s.ids[ca] && J(ca))) X[ca] = ba; });
S().lig.forEach(function (ba) { if (ba.famInst == null) return; ($[String(ba.famInst)] = $[String(ba.famInst)] || []).push(String(ba.trecho)); });
function aa(ba, ca) { return Math.sqrt((ba.x - ca.x) * (ba.x - ca.x) + (ba.z - ca.z) * (ba.z - ca.z)) <= Number((R.PC[ba.peca] || {}).captura || 0) && Math.abs(Number(ba.y || 0) - ca.y) <= 1.5; }
while (Y) {
Y = false;
Z.forEach(function (ba) { var ca = String(ba.id); if (s.ids[ca] || !J(ca)) return; if (Object.keys(X).some(function (da) { return aa(ba, X[da].p1) || aa(ba, X[da].p2); })) { Q(ca); Y = true; } });
Object.keys($).forEach(function (ba) { if (_[ba] || !(J(ba) || s.conta[ba]) || !$[ba].some(function (ca) { return X[ca]; })) return; _[ba] = 1; Q(ba); Y = true; });
W.forEach(function (ba) {
var ca = String(ba.id); if (X[ca] || !(J(ca) || s.conta[ca])) return;
var da = Object.keys(X).some(function (ea) { var fa = X[ea]; return i(ba.p1, fa) || i(ba.p2, fa) || i(fa.p1, ba) || i(fa.p2, ba); }) || Z.some(function (ea) { return s.ids[String(ea.id)] && (aa(ea, ba.p1) || aa(ea, ba.p2)); }) || Object.keys(_).some(function (ea) { return $[ea].indexOf(ca) >= 0; });
if (da) { X[ca] = ba; if (J(ca)) Q(ca); Y = true; }
});
}
Y = true;
while (Y) {
Y = false;
Object.keys(X).forEach(function (ba) {
var ca = X[ba]; if (V[ba] || !J(ba) || v[ba] || v[K(ba)]) return;
var da = [ca.p1, ca.p2].some(function (ea, fa) {
if (ca.continua === (fa ? "p2" : "p1") || ca.continua === true) return false;
return !W.some(function (ga) { return ga !== ca && (X[String(ga.id)] || !N[String(ga.id)] || A[String(ga.id)]) && (i(ea, ga) || (i(ga.p1, ca) && g(ga.p1, ea) <= 0.03) || (i(ga.p2, ca) && g(ga.p2, ea) <= 0.03)); })
&& !S().lig.some(function (ga) { return String(ga.trecho) === ba && g(ga, ea) <= 0.06; }) && !Z.some(function (ga) { return aa(ga, ea); });
});
if (da) { delete X[ba]; delete s.ids[ba]; Y = true; }
});
}
}
if (M.esgoto) {
Object.keys(O.tubos).forEach(Q); Object.keys(O.pecas).forEach(Q); T("esgoto", O.tubos);
Object.keys(F).forEach(function (U) { if (F[U].op === "anotar" || F[U].op === "criar") s.ids[U] = 1; });
Object.keys(B).forEach(function (U) { if (s.ids[U] && !v[U]) s.esperas[U] = B[U]; });
Object.keys(O.aparelhos).forEach(function (U) { var V = O.aparelhos[U].fim; if (V && z[String(V.id)]) s.naRede[U] = 1; });
}
if (M.agua_fria) { Object.keys(P.tubos).forEach(Q); T("agua_fria", P.tubos); }
if (M.ventilacao) { s.ventilacao = Object.keys(F).filter(L); if (s.ventilacao.length) Object.keys(F).forEach(function (U) { if (H[U] && I(U) === "ventilacao" && F[U].ambParte !== "ventilacao_primaria") Q(U); }); }
Object.keys(M).forEach(function (U) { M[U].forEach(function (V) { if (H[V]) Q(V); }); });
Object.keys(F).forEach(function (U) { var V = F[U]; if (V.op === "acessorio" && H[U] && (s.ids[String(V.trecho)] || s.ids[K(String(V.trecho))])) s.ids[U] = 1; });
["agua_fria", "esgoto", "ventilacao"].concat(Object.keys(M)).filter(function (U, V, W) { return M[U] && W.indexOf(U) === V; }).forEach(function (U) {
var V = U === "agua_fria" ? P : (U === "esgoto" ? O : null), W = V ? V.tubos : null;
s.sistemas.push({ sistema: U, mexidos: M[U].filter(function (X) { return !!H[X]; }), apagados: M[U].filter(function (X) { return !H[X]; }),
fica: Object.keys(s.ids).filter(function (X) { return !!H[X] && I(X) === U; }).length, soltos: W ? M[U].filter(function (X) { return H[X] && (E.trechos || []).indexOf(H[X]) >= 0 && !W[X]; }) : [] });
});
return s;
}
var o = { trecho: 1, peca: 1, acessorio: 1, familia: 1, anotar: 1, criar: 1 };
function p(r, s, t) {
var u = {}, v = false, w = {}, x = c("HidKit", "./hidkit.js");
if (!r || !s || !b(r.ops).length || !x) return u;
b(x.achatar(b(t).concat(r.ops))).forEach(function (A) { if (A) [A.id, A.novoId].forEach(function (B) { if (B != null) w[String(B)] = 1; }); });
function y(A) { var B = /^(.*?)(\d+)([a-z]*)$/.exec(A), C = B ? Number(B[2]) : 1, D; do { C++; D = B ? B[1] + C + B[3] : A + "-" + C; } while (w[D]); w[D] = 1; return D; }
function z(A) { if (Array.isArray(A)) { for (var B = 0; B < A.length; B++) A[B] = z(A[B]); return A; } if (A && typeof A === "object") { Object.keys(A).forEach(function (C) { A[C] = z(A[C]); }); return A; } return typeof A === "string" && u[A] ? u[A] : A; }
(function A(B) { b(B).forEach(function (C) {
if (!C) return; if (C.op === "lote") { A(C.ops); return; }
if (o[C.op] && C.ambParte !== "reaproveitada") ["id", "novoId"].forEach(function (D) { var E = C[D] != null ? String(C[D]) : null; if (E && s[E] && !u[E]) { u[E] = y(E); v = true; } });
if (v && C.ambParte !== "reaproveitada") z(C);
}); })(r.ops);
if (v) [r.avisos, r.pendencias].forEach(function (A) { b(A).forEach(function (B) { if (B) { z(B.elementos); z(B.acao); } }); });
return u;
}
var q = { VERSAO: 1, editados: m, manter: n, desencontrar: p, soTrava: k };
a.HidManter = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
