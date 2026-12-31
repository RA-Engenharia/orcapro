/*RA:69e5b1efa4334dba6dabefd1f9fe2ec2:c9553c69e28c3db0728edb11047ae1de*/
(function (a) {
"use strict";
function b(u) { return Array.isArray(u) ? u : []; }
function c(u, v) { var w = +u; return u == null || u === "" || !isFinite(w) ? v : w; }
function d(u) { return Math.round(u * 1e4) / 1e4; }
function e(u, v) { if (a[u]) return a[u]; if (typeof require === "function") { try { return require(v); } catch (w) { return null; } } return null; }
function f(u, v) { return Math.sqrt((u.x - v.x) * (u.x - v.x) + (u.z - v.z) * (u.z - v.z)); }
function g(u, v) { return Math.sqrt((u.x - v.x) * (u.x - v.x) + (u.y - v.y) * (u.y - v.y) + (u.z - v.z) * (u.z - v.z)); }
function h(u, v, w) {
var x = w.x - v.x, y = w.y - v.y, z = w.z - v.z, A = x * x + y * y + z * z, B = A > 0 ? ((u.x - v.x) * x + (u.y - v.y) * y + (u.z - v.z) * z) / A : 0;
B = Math.max(0, Math.min(1, B)); return g(u, { x: v.x + x * B, y: v.y + y * B, z: v.z + z * B });
}
var i = 1e-6;
var j = {
pecaAltura: 1.5,
no: 0.03,
quedaTQ: 1.5,
bocaPlanta: 0.05,
bocaAltura: 0.45,
declMaxCorrige: 0.05
};
var k = { caixa_inspecao: 1, caixa_gordura: 1 }, l = { caixa_sifonada: 1, ralo_sifonado: 1, ralo_seco: 1 };
function m(u) { return Math.abs(u.p1.y - u.p2.y) > f(u.p1, u.p2); }
function n(u, v, w) { return g(u, v) <= g(u, w) ? v : w; }
function o(u, v) { return v === u.p1 ? u.p2 : u.p1; }
function p(u) {
u = u || {};
var v = u.estado || {}, w = u.avaliarFam, x = u.gerados || {}, y = e("BimInst", "./biminst.js"), z = e("HidAmbiente", "./hidambiente.js");
var A = { aparelhos: {}, pecas: {}, tubos: {}, descidas: {}, trechos: [], quase: [], sobe: {} };
if (!y || !z || !z.dispositivosFamilia || typeof w !== "function") return A;
var B = b(v.instalacoes && v.instalacoes.trechos).filter(function (P) { return P && P.sistema === "esgoto" && P.p1 && P.p2 && !x[String(P.id)]; });
if (!B.length) return A;
var C = y.rede(v, w), D = {}, E = {}, F = {}, G = {}, H = {}, I = {};
B.forEach(function (P) { D[String(P.id)] = P; });
z.dispositivosFamilia(v).forEach(function (P) { if (!x[P.id]) E[P.id] = P; });
b(C.conectores).forEach(function (P) { if (P.sistema !== "esgoto") return; H[String(P.id)] = P; (I[String(P.famInst)] = I[String(P.famInst)] || []).push(P); });
b(C.ligacoes).forEach(function (P) {
if (!D[String(P.trecho)] || P.famInst == null) return;
(F[String(P.trecho)] = F[String(P.trecho)] || []).push(P); (G[String(P.famInst)] = G[String(P.famInst)] || []).push(P);
});
function J(P) { return String(P.alvo || "").split(":").pop(); }
function K(P) { return /^saida/.test(J(P)); }
var L = b(v.instalacoes && v.instalacoes.pecas).filter(function (P) { return P && P.sistema === "esgoto" && !x[String(P.id)] && (k[P.peca] || l[P.peca]); });
function M(P) {
return L.filter(function (Q) { return f(Q, P) <= c((y.PECAS[Q.peca] || {}).captura, 0) && P.y <= c(Q.y, 0) + j.no && c(Q.y, 0) - P.y <= j.pecaAltura; })
.sort(function (Q, R) { return c(Q.y, 0) - c(R.y, 0) || f(Q, P) - f(R, P) || (String(Q.id) < String(R.id) ? -1 : 1); })[0] || null;
}
function N(P, Q) {
var R = {}, S = { ok: false, via: [], sobe: [], tubos: [], cadeia: [], pecas: [], fim: null, contra: false, boca: null, parou: null };
(function T(U, V, W, X) {
if (S.ok || R[U.id]) return; R[U.id] = 1; S.tubos.push(String(U.id));
X = X.concat([{ t: U, sobe: o(U, V).y > V.y + 0.001 }]);
function Y() { S.ok = true; S.via = X; }
var Z = o(U, V), _ = W ? W.concat([{ t: U, entra: V, sai: Z }]) : null, $ = null, aa = null;
if (m(U) && V.y - Z.y >= j.quedaTQ) { Y(); S.fim = { tipo: "tubo_queda", id: String(U.id) }; if (_) S.cadeia = _; return; }
b(F[String(U.id)]).forEach(function (fa) { var ga = E[String(fa.famInst)]; if (ga && !K(fa) && g(fa, Z) <= j.no * 2) { $ = { id: ga.id, tipo: ga.tipo, fam: true }; aa = fa; } });
if (!$) { var ba = M(Z); if (ba && M(V) !== ba) $ = { id: String(ba.id), tipo: ba.peca, k: ba }; }
if ($) {
if (_) { S.cadeia = _; S.boca = aa; if (!aa) S.naPeca = { id: $.id, p: Z }; }
S.pecas.push($.id);
if (k[$.tipo]) { Y(); S.fim = { tipo: $.tipo, id: $.id }; return; }
if ($.fam) b(G[$.id]).filter(K).forEach(function (fa) { var ga = D[String(fa.trecho)]; if (ga) T(ga, n(fa, ga.p1, ga.p2), null, X); });
else B.forEach(function (fa) { if (R[fa.id]) return; [fa.p1, fa.p2].forEach(function (ga) { if (M(ga) === $.k && M(o(fa, ga)) !== $.k) T(fa, ga, null, X); }); });
return;
}
var ca = B.filter(function (fa) { return !R[fa.id] && h(Z, fa.p1, fa.p2) <= j.no; }).map(function (fa) {
var ga = n(Z, fa.p1, fa.p2); if (g(ga, Z) > j.no) ga = fa.p1.y >= fa.p2.y ? fa.p1 : fa.p2;
return { t: fa, en: ga, desce: o(fa, ga).y <= ga.y + 1e-4 };
});
var da = ca.filter(function (fa) { return fa.desce; }), ea = da.length ? da : ca;
if (!ea.length) { if (_) S.cadeia = _; S.parou = Z; return; }
if (ca.length > 1) { if (_) S.cadeia = _; _ = null; }
ea.forEach(function (fa) { T(fa.t, fa.en, _, X); });
})(P, n(Q, P.p1, P.p2), [], []);
S.sobe = S.via.filter(function (T) { return T.sobe; }).map(function (T) { return T.t; });
S.contra = S.cadeia.some(function (T) { return T.sai.y > T.entra.y + 0.001; });
return S;
}
function O(P, Q) { P.sobe.forEach(function (R) { if (!P.cadeia.some(function (S) { return S.t === R; })) (A.sobe[String(R.id)] = A.sobe[String(R.id)] || []).push(String(Q)); }); P.tubos.forEach(function (R) { A.tubos[R] = 1; }); P.pecas.forEach(function (R) { A.pecas[R] = 1; }); }
Object.keys(I).forEach(function (P) {
var Q = E[P]; if (Q && k[Q.tipo]) return;
var R = I[P].filter(function (T) { return !Q || K({ alvo: T.id }); }), S = [];
R.forEach(function (T) {
var U = b(G[P]).filter(function (X) { return g(X, T) <= j.no; })[0], V = U ? D[String(U.trecho)] : null;
if (!V) V = B.filter(function (X) { return !b(F[String(X.id)]).length && Math.min(g(X.p1, T), g(X.p2, T)) <= j.bocaPlanta; })[0];
if (!V) return;
var W = N(V, T); W.con = T; W.longe = !U; S.push(W);
W.cadeia.forEach(function (X) { if (m(X.t) && Math.abs(X.t.p1.y - X.t.p2.y) < j.quedaTQ) A.descidas[String(X.t.id)] = 1; });
});
if (!S.length) return;
if (S.length === R.length && S.every(function (T) { return T.ok; })) {
S.forEach(function (T) { O(T, P); }); if (Q) A.pecas[P] = 1; else A.aparelhos[P] = { fim: S[0].fim };
}
S.forEach(function (T) {
var U = T.boca, V = null, W = T.parou;
if (T.ok && !T.contra && !T.longe) return;
if (T.ok && U) { b(I[String(U.famInst)]).forEach(function (X) { if (g(X, U) <= j.no) V = { k: X, id: String(U.famInst) }; }); }
else if (T.ok && T.contra && T.naPeca) V = { k: { id: T.naPeca.id, x: T.naPeca.p.x, y: T.naPeca.p.y, z: T.naPeca.p.z }, id: T.naPeca.id };
else if (!T.ok && W) {
Object.keys(E).forEach(function (X) {
b(I[X]).forEach(function (Y) {
if (K({ alvo: Y.id }) || b(G[X]).some(function (_) { return g(_, Y) <= j.no; })) return;
var Z = f(Y, W); if (Z <= j.bocaPlanta && Math.abs(Y.y - W.y) <= j.bocaAltura && (!V || Z < V.h)) V = { h: Z, k: Y, id: X };
});
});
}
if (V && T.cadeia.length) A.quase.push({ aparelho: P, ligado: T.ok, contra: T.contra, longe: T.longe, caixa: V.id, boca: { id: String(V.k.id), x: V.k.x, y: V.k.y, z: V.k.z }, de: { x: T.con.x, y: T.con.y, z: T.con.z }, cadeia: T.cadeia, falta: W ? d(V.k.y - W.y) : 0,
outros: b(v.instalacoes.trechos).filter(function (X) { return X && X.sistema === "ventilacao" && X.p1 && X.p2 && !x[String(X.id)]; }).concat(B).filter(function (X) { return !T.cadeia.some(function (Y) { return Y.t === X; }); }) });
});
});
L.forEach(function (P) {
if (!l[P.peca] || A.pecas[String(P.id)]) return;
B.some(function (Q) {
var R = M(Q.p1) === P ? Q.p1 : (M(Q.p2) === P ? Q.p2 : null); if (!R || M(o(Q, R)) === P || o(Q, R).y > R.y + 0.001) return false;
var S = N(Q, R); if (!S.ok) return false; O(S, P.id); A.pecas[String(P.id)] = 1; return true;
});
});
b(v.instalacoes && v.instalacoes.pecas).forEach(function (P) {
if (!P || P.peca !== "espera_maquina" || x[String(P.id)]) return;
B.some(function (Q) {
var R = [Q.p1, Q.p2].filter(function (T) { return f(T, P) <= j.bocaPlanta && Math.abs(T.y - c(P.y, 0)) <= j.pecaAltura && o(Q, T).y <= T.y + 0.001; })[0]; if (!R) return false;
var S = N(Q, R); if (!S.ok) return false; O(S, P.id); A.pecas[String(P.id)] = 1; return true;
});
});
Object.keys(A.tubos).forEach(function (P) { var Q = D[P], R = {}; Object.keys(Q).forEach(function (S) { R[S] = Q[S]; }); R.op = "trecho"; if (Q.p1.y < Q.p2.y - i) { R.p1 = Q.p2; R.p2 = Q.p1; } A.trechos.push(R); });
return A;
}
var q = ["nivelId", "aplicacao", "aplicacaoAuto", "aparente", "comentarios", "faseCriada", "faseDemolida", "predio", "pecaIni", "pecaFim", "tag", "nome"];
function r(u) {
var v = e("BimInst", "./biminst.js"), w = b(u && u.cadeia), x = w.length; if (!v || !x || !u.boca || !u.de) return [];
var y = [{ x: u.de.x, y: u.de.y, z: u.de.z }], z = -1, A;
for (A = 0; A < x; A++) { y.push({ x: w[A].sai.x, y: w[A].sai.y, z: w[A].sai.z }); if (m(w[A].t)) z = A; }
y[x] = { x: u.boca.x, y: u.boca.y, z: u.boca.z };
function B(M) { return v.declMinDn("esgoto", w[M].t.dn) / 100 + 0.0005; }
if (z < 0) return [];
for (A = 0; A < z; A++) y[A + 1].y = Math.min(y[A + 1].y, y[A].y - B(A) * f(y[A], y[A + 1]));
var C = 0, D = 0; for (A = z + 1; A < x; A++) { C += f(y[A], y[A + 1]); D += B(A) * f(y[A], y[A + 1]); }
var E = y[z + 1].y, F = E - y[x].y;
if (!(F >= D && F <= C * j.declMaxCorrige)) { F = D; E = y[x].y + F; }
if (E > y[z].y + i) return [];
y[z + 1].y = E;
var G = D > 0 ? F / D : 1; for (A = z + 1; A < x - 1; A++) y[A + 1].y = y[A].y - B(A) * G * f(y[A], y[A + 1]);
y.forEach(function (M) { M.x = d(M.x); M.y = d(M.y); M.z = d(M.z); });
function H(M, N) { return g(M, y[N]) <= 0.001; }
for (A = 0; A < x; A++) {
var I = w[A], J = H(I.entra, A), K = H(I.sai, A + 1); if (J && K) continue;
if (b(u.outros).some(function (M) { return [M.p1, M.p2].some(function (N) {
if ((J && g(N, I.entra) <= j.no) || (K && g(N, I.sai) <= j.no)) return false;
return h(N, I.entra, I.sai) <= j.no;
}); })) return [];
}
var L = [];
w.forEach(function (M, N) {
if (g(y[N], y[N + 1]) < 0.006) { L.push({ op: "apagar", id: M.t.id }); y[N + 1] = y[N]; return; }
if (g(y[N], M.entra) <= 0.0005 && g(y[N + 1], M.sai) <= 0.0005) return;
var O = { op: "trecho", id: M.t.id, sistema: M.t.sistema, material: M.t.material, dn: M.t.dn, p1: { x: y[N].x, y: y[N].y, z: y[N].z }, p2: { x: y[N + 1].x, y: y[N + 1].y, z: y[N + 1].z } };
q.forEach(function (Q) { if (M.t[Q] != null && M.t[Q] !== "") O[Q] = M.t[Q]; });
if (M.entra === M.t.p2 && (O.pecaIni != null || O.pecaFim != null)) { var P = O.pecaIni; O.pecaIni = O.pecaFim; O.pecaFim = P; if (O.pecaIni == null) delete O.pecaIni; if (O.pecaFim == null) delete O.pecaFim; }
L.push(O);
});
return L;
}
function s(u) {
u = u || {};
var v = u.estado || {}, w = u.avaliarFam, x = u.gerados || {}, y = e("BimInst", "./biminst.js"), z = { aparelhos: {}, tubos: {} };
if (!y || typeof w !== "function") return z;
var A = b(v.instalacoes && v.instalacoes.trechos).filter(function (Q) { return Q && Q.sistema === "agua_fria" && Q.p1 && Q.p2 && !x[String(Q.id)]; }); if (!A.length) return z;
var B = y.rede(v, w), C = {}, D = {}, E = {}, F = {}, G = {}, H = {};
A.forEach(function (Q) { C[String(Q.id)] = Q; });
var I = {};
b(v.familias).forEach(function (Q) { if (/^hid-caixa-dagua|reservatorio/.test(String(Q.famId))) G[String(Q.id)] = 1; if (/valvula-descarga/.test(String(Q.famId))) I[String(Q.id)] = 1; });
b(B.ligacoes).forEach(function (Q) {
if (!C[String(Q.trecho)] || Q.famInst == null) return;
if (Q.tipo === "acessorio" || I[String(Q.famInst)]) { (D[String(Q.famInst)] = D[String(Q.famInst)] || []).push(String(Q.trecho)); (E[String(Q.trecho)] = E[String(Q.trecho)] || []).push(String(Q.famInst)); }
else (F[String(Q.alvo)] = F[String(Q.alvo)] || []).push(String(Q.trecho));
});
b(B.conectores).forEach(function (Q) { if (Q.sistema === "agua_fria" && Q.origem !== "acessorio" && Q.famInst != null && !G[String(Q.famInst)] && !I[String(Q.famInst)]) (H[String(Q.famInst)] = H[String(Q.famInst)] || []).push(String(Q.id)); });
var J = {}; b(B.ligacoes).forEach(function (Q) { if (C[String(Q.trecho)] && G[String(Q.famInst)]) J[String(Q.trecho)] = 1; });
var K = y.conectividade ? y.conectividade(v, w) : null, L = {}, M = b(v.instalacoes && v.instalacoes.trechos).filter(function (Q) { return Q && Q.p1 && Q.p2 && u.barrilete && u.barrilete[String(Q.id)]; });
if (K) b(K.esperas).concat(b(K.colunasSoltas)).forEach(function (Q) { if (Q.sistema === "agua_fria") L[String(Q.trecho)] = 1; });
function N(Q) { return M.some(function (R) { return [Q.p1, Q.p2].some(function (S) { return h(S, R.p1, R.p2) <= j.no; }) || [R.p1, R.p2].some(function (S) { return h(S, Q.p1, Q.p2) <= j.no; }); }); }
function O(Q) { return !!J[String(Q.id)] || !!Q.continua || !!L[String(Q.id)] || N(Q) || (m(Q) && Math.abs(Q.p1.y - Q.p2.y) >= j.quedaTQ && !!Q.prumada); }
function P(Q) {
var R = {}, S = Q.slice(), T = {}, U = null; Q.forEach(function (_) { R[_] = 1; });
while (S.length && !U) {
var V = S.shift(), W = C[V]; if (!W) continue;
if (O(W)) { U = V; break; }
var X = []; b(E[V]).forEach(function (_) { D[_].forEach(function ($) { X.push($); }); });
A.forEach(function (_) { if (_ !== W && ([W.p1, W.p2].some(function ($) { return h($, _.p1, _.p2) <= j.no; }) || [_.p1, _.p2].some(function ($) { return h($, W.p1, W.p2) <= j.no; }))) X.push(String(_.id)); });
X.forEach(function (_) { if (!R[_]) { R[_] = 1; T[_] = V; S.push(_); } });
}
if (U == null) return null;
var Y = [], Z = U; while (Z != null) { Y.push(Z); Z = T[Z]; } return Y;
}
Object.keys(H).forEach(function (Q) {
var R = H[Q].map(function (S) { return F[S] ? P(F[S]) : null; });
if (!R.length || R.some(function (S) { return !S; })) return;
z.aparelhos[Q] = { fim: R[0][0] }; R.forEach(function (S) { S.forEach(function (T) { z.tubos[T] = 1; }); });
});
return z;
}
var t = { analisar: p, agua: s, corrigir: r, GEO: j };
a.HidJaLigado = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
