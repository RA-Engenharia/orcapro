/*RA:7223c4bfc36dcf8aff45b59d274753c1:88bd1bc0a7f96a3c2b1244083476ab20*/
(function (a) {
"use strict";
function b(B) { return Array.isArray(B) ? B : []; }
function c(B, C) { var D = Number(B); return isFinite(D) ? D : C; }
function d(B) { return B == null ? "" : String(B); }
function e(B, C) { if (a[B]) return a[B]; if (typeof require === "function") { try { return require(C); } catch (D) { return null; } } return null; }
var f = {
tolNo_m: 0.05,
colunaRealMin_m: 1.5,
colunaMin_m: 1.0,
topo_m: 0.05,
quedaMin_m: 2.0,
eps: 1e-9
};
var g = { agua_fria: "AF", agua_quente: "AQ", esgoto: "TQ", ventilacao: "TV", pluvial: "AP" };
var h = { AF: "Coluna de água fria", SR: "Sub-ramal de água fria", AQ: "Coluna de água quente", TQ: "Tubo de queda", TV: "Coluna de ventilação", AP: "Condutor vertical de águas pluviais" };
function i(B, C, D) {
var E = B.length, F = [], G = {}, H, I;
for (H = 0; H < E; H++) F.push(H);
function J(V) { while (F[V] !== V) { F[V] = F[F[V]]; V = F[V]; } return V; }
function K(V, W) { V = J(V); W = J(W); if (V !== W) F[W] = V; }
function L(V) { return Math.floor(V / C); }
for (H = 0; H < E; H++) { var M = L(B[H].p1.x) + "|" + L(B[H].p1.z); (G[M] = G[M] || []).push(H); }
for (H = 0; H < E; H++) {
var N = L(B[H].p1.x), O = L(B[H].p1.z);
for (var P = -1; P <= 1; P++) for (var Q = -1; Q <= 1; Q++) {
var R = G[(N + P) + "|" + (O + Q)]; if (!R) continue;
for (var S = 0; S < R.length; S++) {
I = R[S]; if (I <= H) continue;
if (Math.abs(B[H].p1.x - B[I].p1.x) < C && Math.abs(B[H].p1.z - B[I].p1.z) < C) K(H, I);
}
}
}
var T = {}, U = [];
B.forEach(function (V, W) {
var X = J(W);
if (!T[X]) { T[X] = { ids: [], x: V.p1.x, z: V.p1.z, ymin: Infinity, ymax: -Infinity, L: 0, dn: 0, trechos: [] }; U.push(X); }
var Y = T[X]; Y.ids.push(V.id); Y.trechos.push(V); Y.L += Math.abs(V.p2.y - V.p1.y);
Y.ymin = Math.min(Y.ymin, V.p1.y, V.p2.y); Y.ymax = Math.max(Y.ymax, V.p1.y, V.p2.y);
if (c(V.dn, 0) > Y.dn) Y.dn = c(V.dn, 0);
});
return U.map(function (V) { return T[V]; });
}
function j(B, C) { return B.x - C.x || B.z - C.z; }
var k = { R: null, G: null };
function l(B, C) {
var D = e("BimInst", "./biminst.js"), E = e("HidGrafo", "./hidgrafo.js");
if (!D || !D.rede || !E || !E.montar) return null;
var F = a.HidCalcUI, G = !C && F && F.modeloAtual ? F.modeloAtual() : null;
var H = C || (G && G.avaliarFam) || null;
var I = a.BIM, J = !C && D.redeDesenho && I && I.familiaAvaliar && I.familiaVersao, K;
try {
K = J ? D.redeDesenho(B, I.familiaAvaliar, I.familiaVersao()) : D.rede(B, H);
if (J && k.R === K) return k.G;
var L = E.montar(K, B, ["esgoto"]);
if (J) { k.R = K; k.G = L; }
return L;
} catch (M) { return null; }
}
function m(B, C, D) {
var E = {}, F = {}, G = {}, H = {};
b(D).forEach(function (L) { if (L) E[String(L.id)] = L; });
b(C).forEach(function (L) { F[L] = 1; G[L] = L; });
b(B.ordemA).forEach(function (L) { var M = B.arestas[L]; [M.a, M.b].forEach(function (N) { (H[N] = H[N] || []).push(L); }); });
function I(L) { while (G[L] !== L) { G[L] = G[G[L]]; L = G[L]; } return L; }
Object.keys(H).forEach(function (L) { var M = H[L].filter(function (O) { return F[O]; }); for (var N = 1; N < M.length; N++) G[I(M[N])] = I(M[0]); });
var J = {}, K = [];
b(C).forEach(function (L) { var M = I(L); if (!J[M]) { J[M] = []; K.push(M); } J[M].push(L); });
return K.map(function (L) {
var M = J[L], N = {}, O = {}, P = Infinity, Q = -Infinity, R = null, S = null;
M.forEach(function (Z) { var _ = B.arestas[Z]; N[Z] = 1; [_.a, _.b].forEach(function ($) { O[$] = 1; var aa = B.nos[$].y; if (aa < P) { P = aa; S = $; } if (aa > Q) { Q = aa; R = $; } }); });
var T = M.map(function (Z) { return B.arestas[Z].trecho; });
var U = T.some(function (Z) { var _ = E[String(Z)]; return !!_ && _.aplicacaoAuto === false && _.aplicacao === "prumada"; });
var V = Object.keys(O).some(function (Z) { return Z !== String(S) && b(H[Z]).some(function (_) { return !N[_]; }); });
var W = B.nos[R];
var X = b(D).some(function (Z) {
if (!Z || Z.sistema !== "ventilacao" || !Z.p1 || !Z.p2) return false;
return [[Z.p1, Z.p2], [Z.p2, Z.p1]].some(function (_) {
return Math.abs(_[0].x - W.x) < f.tolNo_m && Math.abs(_[0].z - W.z) < f.tolNo_m && Math.abs(_[0].y - Q) < f.tolNo_m && _[1].y - _[0].y > f.tolNo_m && Math.abs(_[1].x - _[0].x) < f.tolNo_m && Math.abs(_[1].z - _[0].z) < f.tolNo_m;
});
});
var Y = Q - P >= f.quedaMin_m - f.eps;
return { eids: M, ids: T, ymin: P, ymax: Q, topo: R, queda: U || Y || X || V };
});
}
function n(B, C, D) {
var E = {}; b(B.ids).forEach(function (G) { E[String(G)] = 1; });
var F = b(D.ordemA).filter(function (G) { var H = D.arestas[G]; return H.vertical && H.aplicacao !== "ramal" && E[String(H.trecho)]; });
return m(D, F, C);
}
function o(B, C, D) {
if (!D) return true;
return n(B, C, D).some(function (E) { return E.queda; });
}
function p(B, C, D, E) {
if (!D) return [B];
var F = n(B, C, D);
if (F.length === 1) return F[0].queda ? [B] : [];
return F.filter(function (G) { return G.queda; }).map(function (G) {
var H = {}; G.ids.forEach(function (J) { H[String(J)] = 1; });
var I = { ids: B.ids.filter(function (J) { return H[String(J)]; }), x: B.x, z: B.z, ymin: Infinity, ymax: -Infinity, L: 0, dn: 0, trechos: B.trechos.filter(function (J) { return H[String(J.id)]; }) };
I.trechos.forEach(function (J) { I.L += Math.abs(J.p2.y - J.p1.y); I.ymin = Math.min(I.ymin, J.p1.y, J.p2.y); I.ymax = Math.max(I.ymax, J.p1.y, J.p2.y); if (c(J.dn, 0) > I.dn) I.dn = c(J.dn, 0); });
return I;
}).filter(function (G) { return G.L >= E - f.eps; });
}
function q(B) {
if (B && B.barParte) return String(B.barParte);
var C = /^bar-.+-(tomada|saida|barrilete|coluna|ventilacao|extravasor|limpeza|alimentacao|respiro)-\d+b?$/.exec(String(B && B.id));
return C ? C[1] : "";
}
var r = { tomada: 1, saida: 1, ventilacao: 1, extravasor: 1, limpeza: 1, alimentacao: 1, respiro: 1 };
function s(B, C, D) {
D = D || f;
var E = c(D.tolNo_m, f.tolNo_m), F = c(D.colunaRealMin_m, f.colunaRealMin_m), G = c(D.eps, f.eps);
var H = b(B).filter(function (O) { return O.vertical && !r[q(O)]; });
var I = i(H, E, D).filter(function (O) { return O.L >= C - G; });
I.sort(j);
var J = {}, K = 0, L = 0, M = -Infinity;
b(B).forEach(function (O) { M = Math.max(M, O.p1.y, O.p2.y); });
function N(O) {
if (O.trechos.some(function (Q) { return q(Q) === "coluna"; })) return true;
if (O.L < F - G) return false;
if (O.ids.some(function (Q) { return /^bar-/.test(String(Q)); })) return true;
var P = b(B).some(function (Q) { return /^bar-/.test(String(Q.id)) && !Q.vertical && [Q.p1, Q.p2].some(function (R) { return Math.abs(R.x - O.x) < E && Math.abs(R.z - O.z) < E && Math.abs(R.y - O.ymax) < f.topo_m; }); });
return P || O.ymax >= M - f.topo_m;
}
I.forEach(function (O) { O.coluna = N(O); O.nome = O.coluna ? "AF-" + (++K) : "SR-" + (++L); O.ids.forEach(function (P) { J[P] = O; }); });
return J;
}
function t(B, C, D) {
var E = {}; b(D).forEach(function (L) { E[String(L)] = 1; });
var F = Object.keys(B || {});
for (var G = 0; G < F.length; G++) {
var H = F[G], I = B[H] != null ? d(B[H]).trim() : ""; if (!I) continue;
if (E[H]) return I;
var J = b(C && C[H]); for (var K = 0; K < J.length; K++) if (E[String(J[K])]) return I;
}
return "";
}
function u(B, C) {
var D = f.tolNo_m, E = {}, F = B.map(function (K, L) { K.ids.forEach(function (M) { E[String(M)] = L; }); return L; });
function G(K, L) { return Math.abs(K.x - L.x) < D && Math.abs(K.y - L.y) < D && Math.abs(K.z - L.z) < D; }
function H(K, L) {
if (G(K, L.p1) || G(K, L.p2)) return false;
var M = [L.p2.x - L.p1.x, L.p2.y - L.p1.y, L.p2.z - L.p1.z], N = M[0] * M[0] + M[1] * M[1] + M[2] * M[2]; if (!(N > 0)) return false;
var O = ((K.x - L.p1.x) * M[0] + (K.y - L.p1.y) * M[1] + (K.z - L.p1.z) * M[2]) / N; if (O <= 0 || O >= 1) return false;
return G(K, { x: L.p1.x + M[0] * O, y: L.p1.y + M[1] * O, z: L.p1.z + M[2] * O });
}
function I(K, L) {
var M = null, N = 0; C.forEach(function (O) { if (O === L) return; if (G(K, O.p1) || G(K, O.p2)) { N++; M = O; } else if (H(K, O)) N += 2; });
return N === 1 ? M : null;
}
function J(K) { return C.some(function (L) { return L !== K && (H(L.p1, K) || H(L.p2, K)); }); }
B.forEach(function (K, L) {
var M = K.trechos.reduce(function (V, W) { return Math.max(W.p1.y, W.p2.y) > Math.max(V.p1.y, V.p2.y) ? W : V; }), N = M.p1.y > M.p2.y ? M.p1 : M.p2;
if (K.trechos.some(J)) return;
for (var O = 0; O < C.length; O++) {
var P = I(N, M); if (!P || J(P)) return;
var Q = E[String(P.id)], R = G(N, P.p1) ? P.p2 : P.p1;
if (R.y < N.y - D) return;
if (Q != null) { if (Q !== L) { var S = F[Q], T = F[L], U = Math.min(S, T); F = F.map(function (V) { return V === S || V === T ? U : V; }); } return; }
M = P; N = R;
}
});
return F;
}
function v(B, C, D) {
var E = {}, F = []; b(B).forEach(function (G) { E[String(G)] = 1; });
b(C).filter(function (G) { return G && E[String(G.id)] && G.p1 && G.p2; }).map(function (G) { return { dn: c(D ? D(G) : G.dn, 0), y0: Math.min(G.p1.y, G.p2.y), y1: Math.max(G.p1.y, G.p2.y) }; })
.sort(function (G, H) { return H.y1 - G.y1; }).forEach(function (G) {
var H = F[F.length - 1]; if (!(G.dn > 0)) return;
if (H && H.dn === G.dn) { H.y0 = Math.min(H.y0, G.y0); return; } F.push(G);
});
return F;
}
function w(B) { B = b(B); return B.length > 3 ? B[0].dn + " a " + B[B.length - 1].dn : B.map(function (C) { return C.dn; }).join("/"); }
function x(B, C, D) {
D = D || {};
var E = null, F = false;
function G() { if (!F) { F = true; E = l(B, D.avaliarFam || C); } return E; }
var H = (B && B.instalacoes) || {};
var I = b(D.trechos || H.trechos), J = c(D.minimo, f.colunaMin_m), K = D.nomes || H.nomesPrumada || {}, L = D.nomesIds || H.nomesPrumadaIds || {};
var M = [], N = {};
function O(P, Q, R, S, T, U, V) {
var W = t(K, L, U || P.ids);
var X = { id: "pr:" + P.ids[0], chave: P.ids[0], sistema: Q, prefixo: R, codigo: S, nome: W || S, auto: !W, coluna: !!T,
x: P.x, z: P.z, ymin: P.ymin, ymax: P.ymax, L: P.L, dn: P.dn, ids: P.ids.slice(), idsColuna: (U || P.ids).slice() };
if (V) X.segue = V;
M.push(X); P.ids.forEach(function (Y) { N[Y] = X; });
}
Object.keys(g).forEach(function (P) {
var Q = I.filter(function (Y) { return Y && Y.sistema === P && Y.p1 && Y.p2; });
if (!Q.length) return;
if (P === "agua_fria") {
var R = s(Q, J), S = {};
Q.forEach(function (Y) { var Z = R[Y.id]; if (!Z || S[Z.nome]) return; S[Z.nome] = 1; O(Z, P, Z.coluna ? "AF" : "SR", Z.nome, Z.coluna); });
return;
}
var T = i(Q.filter(function (Y) { return Y.vertical; }), f.tolNo_m).filter(function (Y) { return Y.L >= J - f.eps; });
if (P === "esgoto") { var U = []; T.forEach(function (Y) { U = U.concat(t(K, L, Y.ids) ? [Y] : p(Y, H.trechos ? H.trechos : I, G(), J)); }); T = U; }
T.sort(function (Y, Z) { return j(Y, Z) || Y.ymin - Z.ymin; });
var V = P === "ventilacao" ? u(T, Q) : T.map(function (Y, Z) { return Z; }), W = {}, X = 0;
T.forEach(function (Y, Z) {
var _ = V[Z], $ = []; if (W[_] == null) W[_] = ++X;
T.forEach(function (aa, ba) { if (V[ba] === _) $ = $.concat(aa.ids); });
O(Y, P, g[P], g[P] + "-" + W[_], true, $, _ !== Z ? "pr:" + T[_].ids[0] : null);
});
});
return { lista: M, porTrecho: N, nomeDe: function (P) { return N[P] ? N[P].nome : null; }, de: function (P) { return N[P] || null; } };
}
function y(B, C, D, E, F) {
var G = x(B, C, F), H = G.de(D);
if (!H) return { ok: false, ops: [], motivo: "Este trecho não é uma prumada (vertical com pelo menos " + String(f.colunaMin_m).replace(".", ",") + " m)." };
var I = (B && B.instalacoes) || {}, J = I.nomesPrumada || {}, K = I.nomesPrumadaIds || {}, L = d(E).trim().slice(0, 60), M = [], N = {};
H.idsColuna.forEach(function (O) { N[String(O)] = 1; });
Object.keys(J).forEach(function (O) {
if (O === H.chave || !d(J[O]).trim()) return;
if (N[O] || b(K[O]).some(function (P) { return N[String(P)]; })) M.push({ op: "instPrumada", id: O, nome: "" });
});
M.push({ op: "instPrumada", id: H.chave, nome: L, ids: H.idsColuna.slice() });
return { ok: true, ops: M, prumada: H, nome: L || H.codigo };
}
function z(B, C, D) {
var E = x(B, null, {}), F = {}, G = {}, H = b(B && B.instalacoes && B.instalacoes.trechos);
function I(J) { var K = D && D[J.sistema] && D[J.sistema][J.id]; return K && K.dn != null ? K.dn : J.dn; }
E.lista.forEach(function (J) {
if (J.coluna) { var K = v(J.idsColuna, H, I); if (K.length > 1) J.ids.forEach(function (L) { G[L] = K; }); }
if (!J.auto) {
if (J.sistema === "agua_fria" && C) J.ids.forEach(function (L) { if (C[L]) C[L].nome = J.nome; });
if (J.sistema === "esgoto" && D) { D.tq = D.tq || {}; J.ids.forEach(function (L) { D.tq[L] = J.nome; }); }
}
if (J.sistema === "agua_quente" || J.sistema === "ventilacao" || J.sistema === "pluvial") J.ids.forEach(function (L) { F[L] = J.nome; });
});
if (D) { D.prum = F; D.faixas = G; }
return F;
}
var A = { VERSAO: 2, ehTuboQueda: o, descidas: m, nomeDaCadeia: t, K: f, PREFIXO: g, NOME_PREFIXO: h, nomear: x, colunasAF: s, parteDaCaixa: q, AUX_CAIXA: r, aplicarNomes: z, faixas: v, textoFaixas: w, cadeias: i, opNome: y };
a.HidPrumadas = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
