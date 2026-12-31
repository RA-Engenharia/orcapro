/*RA:465981cbbe9f7a127aab5e36c5debfd9:9904a7e28f1b96f8ef6335335b9010e9*/
(function (a) {
"use strict";
function b(E, F) { if (a[E]) return a[E]; if (typeof require === "function") { try { return require(F); } catch (G) {} } return null; }
function c(E) { return Array.isArray(E) ? E : []; }
function d(E) { return E == null ? "" : String(E); }
function e(E) { return typeof E === "number" && isFinite(E); }
function f(E) { return Math.round(E * 10000) / 10000; }
function g(E) { return (E < 10 ? "0" : "") + E; }
var h = { tol: 0.45, passo: 0.05, minimo: 0.15, paralelo: 0.94, dobra: 0.12, casa: 0.06, ponta: 0.6 };
var i = { dn: 100, prof: 0.4, fundo: 0.04 };
var j = /^caixa_(inspecao|gordura|passagem|areia)/, k = [["esgoto"], ["pluvial"], ["ventilacao"], ["agua_fria", "agua_quente"]];
function l(E) { var F = [0]; for (var G = 1; G < E.length; G++) F.push(F[G - 1] + Math.sqrt(Math.pow(E[G].x - E[G - 1].x, 2) + Math.pow(E[G].z - E[G - 1].z, 2))); return { P: E, s: F, L: F[F.length - 1] }; }
function m(E, F) {
var G = null; for (var H = 1; H < E.P.length; H++) {
var I = E.P[H - 1], J = E.P[H], K = J.x - I.x, L = J.z - I.z, M = Math.sqrt(K * K + L * L); if (!(M > 0)) continue;
var N = Math.max(0, Math.min(1, ((F.x - I.x) * K + (F.z - I.z) * L) / (M * M))), O = I.x + K * N, P = I.z + L * N, Q = Math.sqrt(Math.pow(F.x - O, 2) + Math.pow(F.z - P, 2));
if (!G || Q < G.d - 1e-9) G = { d: Q, s: E.s[H - 1] + M * N, ux: K / M, uz: L / M, i: H };
} return G;
}
function n(E, F) { for (var G = 1; G < E.P.length; G++) if (F <= E.s[G] + 1e-9 || G === E.P.length - 1) { var H = E.s[G] - E.s[G - 1], I = H > 0 ? Math.max(0, Math.min(1, (F - E.s[G - 1]) / H)) : 0; return { x: E.P[G - 1].x + (E.P[G].x - E.P[G - 1].x) * I, z: E.P[G - 1].z + (E.P[G].z - E.P[G - 1].z) * I }; } }
function o(E) { var F = []; c(E).forEach(function (G) { if (!G || !e(G.x) || !e(G.z)) return; var H = F[F.length - 1]; if (!H || Math.abs(H.x - G.x) + Math.abs(H.z - G.z) > 1e-3) F.push({ x: G.x, z: G.z }); }); return F; }
function p(E, F) {
if (!F.p1 || !F.p2) return null; var G = F.p2.x - F.p1.x, H = F.p2.z - F.p1.z, I = Math.sqrt(G * G + H * H); if (I < h.minimo || Math.abs(F.p2.y - F.p1.y) > I) return null;
var J = Math.max(2, Math.ceil(I / h.passo)), K = null, L = null, M = 0; for (var N = 0; N <= J; N++) {
var O = N / J, P = m(E, { x: F.p1.x + G * O, z: F.p1.z + H * O }), Q = P ? (G * P.ux + H * P.uz) / I : 0, R = P && P.d <= h.tol && Math.abs(Q) >= h.paralelo;
if (R) { if (!K) K = { f0: O, sA: P.s, soma: 0, n: 0 }; K.f1 = O; K.sB = P.s; K.soma += P.d; K.n++; M += Q; }
if ((!R || N === J) && K) { if (!L || K.f1 - K.f0 > L.f1 - L.f0) L = K; K = null; }
}
if (!L || Math.abs(L.sB - L.sA) < h.minimo) return null; var S = function (T) { return F.p1.y + (F.p2.y - F.p1.y) * T; };
return L.sA <= L.sB ? { s0: L.sA, s1: L.sB, y0: S(L.f0), y1: S(L.f1), f0: L.f0, f1: L.f1, d: L.soma / L.n, dir: 1, t: F } : { s0: L.sB, s1: L.sA, y0: S(L.f1), y1: S(L.f0), f0: L.f0, f1: L.f1, d: L.soma / L.n, dir: -1, t: F };
}
function q(E, F) {
for (var G = 0; G < k.length; G++) {
var H = F.filter(function (J) { return k[G].indexOf(J.sistema) >= 0; }).map(function (J) { return p(E, J); }).filter(Boolean); if (!H.length) continue;
H.sort(function (J, K) { return Math.abs(J.d - K.d) > h.casa ? J.d - K.d : (K.s1 - K.s0) - (J.s1 - J.s0); }); var I = [];
H.forEach(function (J) { if (!I.some(function (K) { return Math.min(K.s1, J.s1) - Math.max(K.s0, J.s0) > h.dobra; })) I.push(J); });
return I.sort(function (J, K) { return J.s0 - K.s0; });
} return [];
}
function r(E) {
var F = [], G = 0, H = E.map(function (I) {
var J = [], K = I.t.p2.x - I.t.p1.x, L = I.t.p2.z - I.t.p1.z, M = Math.sqrt(K * K + L * L), N = I.f0 * M <= h.ponta ? 0 : I.f0, O = (1 - I.f1) * M <= h.ponta ? 1 : I.f1, P = { x: I.t.p1.x + K * N, z: I.t.p1.z + L * N }, Q = { x: I.t.p1.x + K * O, z: I.t.p1.z + L * O };
[I.dir > 0 ? P : Q, I.dir > 0 ? Q : P].forEach(function (T) { var U = F[F.length - 1]; var V = U ? Math.sqrt(Math.pow(U.x - T.x, 2) + Math.pow(U.z - T.z, 2)) : 0; if (!U || V > 1e-3) { G += V; F.push(T); } J.push(G); });
var R = I.t.p1.y + (I.t.p2.y - I.t.p1.y) * N, S = I.t.p1.y + (I.t.p2.y - I.t.p1.y) * O; return { s0: J[0], s1: J[1], y0: I.dir > 0 ? R : S, y1: I.dir > 0 ? S : R, d: I.d, dir: I.dir, t: I.t };
});
return F.length > 1 ? { P: F, tubos: H } : null;
}
function s(E, F) { var G = b("BimInst", "./biminst.js"), H = null; try { H = G && G.declMinDn ? G.declMinDn(F || "esgoto", E) : null; } catch (I) { H = null; } return e(H) ? H : null; }
function t() { return 25; }
function u(E, F, G) {
var H = o(G && G.pontos); if (H.length < 2) return null; var I = l(H); if (!(I.L >= h.minimo)) return null;
var J = (E && E.instalacoes) || {}, K = q(I, c(J.trechos)); if (!K.length) return w(H, G);
var L = 0, M = 0; K.forEach(function (W) { L += W.y0 - W.y1; M += W.dir * (W.s1 - W.s0); });
if (K[0].t.sistema !== "agua_fria" && K[0].t.sistema !== "agua_quente" && (Math.abs(L) > 1e-3 ? L < 0 : M < 0)) { H.reverse(); I = l(H); K = q(I, c(J.trechos)); }
var N = r(K); if (N) { H = N.P; I = l(H); K = N.tubos; }
var O = K[0].t.sistema, P = c(J.pecas).filter(function (W) { return j.test(d(W.peca)); }).map(function (W) { var X = m(I, W), Y = e(W.prof) ? W.prof : null; return { id: W.id, peca: W.peca, nome: d(W.nome) || d(W.id), x: W.x, z: W.z, s: X.s, d: X.d, tampa: W.y, prof: Y, fundo: Y == null ? null : W.y - Y }; })
.filter(function (W) { return W.d <= h.tol; }).sort(function (W, X) { return W.s - X.s; });
K.forEach(function (W) { P.forEach(function (X) { ["s0", "s1"].forEach(function (Y) { if (Math.abs(W[Y] - X.s) < h.tol) W[Y] = X.s; }); }); });
var Q = K.filter(function (W) { return W.s1 - W.s0 > h.casa; }).map(function (W) {
var X = (F && F[O] && F[O][W.t.id]) || {}, Y = W.s1 - W.s0, Z = /esgoto|pluvial/.test(O), _ = e(X.declividade_pct) ? X.declividade_pct : Z ? (W.y0 - W.y1) / Y * 100 : null, $ = X.dn != null ? X.dn : W.t.dn, aa = e(X.declividadeMin_pct) ? X.declividadeMin_pct : Z ? s($, O) : null;
return { id: W.t.id, sistema: O, sit: !Z ? "ok" : !e(_) || !e(aa) ? "pendente" : _ < aa - 0.005 ? "abaixo" : "ok", dn: $, decl_pct: _, declMin_pct: aa, comp_m: Y, yMont: W.y0, yJus: W.y1, s0: W.s0, s1: W.s1, saida: false, p1: n(I, W.s0), p2: n(I, W.s1) };
});
if (!Q.length) return null; var R = Q[Q.length - 1], S = P.length ? null : e(G.terreno) ? G.terreno : 0;
var T = Math.min.apply(null, Q.map(function (W) { return W.s0; }).concat(P.map(function (W) { return W.s; })));
Q.forEach(function (W) { W.s0 -= T; W.s1 -= T; }); P.forEach(function (W) { W.s -= T; });
Q.forEach(function (W, X) { W.nome = "T" + (X + 1); });
var U = Math.max(R.s1, P.length ? P[P.length - 1].s : 0), V = R.p2;
return v(G, { caixas: P, trechos: Q, vertices: H.map(function (W, X) { return { x: W.x, z: W.z, s: I.s[X] - T }; }), comprimento_m: U, terreno: S, sistema: O, ligacao: { x: V.x, z: V.z, y: R.yJus, s: R.s1, livre: true, dn: R.dn, cotaPublica: null } });
}
function v(E, F) { F.id = E.id; F.nome = d(E.nome) || "PERFIL"; F.manual = true; return F; }
function w(E, F) {
var G = l(E), H = e(F.dn) ? F.dn : i.dn, I = s(H, "esgoto"), J = e(F.decl) ? F.decl : I, K = e(F.terreno) ? F.terreno : 0, L = e(F.prof) ? F.prof : i.prof; if (!e(J)) return null;
var M = [0]; for (var N = 1; N < G.s.length; N++) { var O = G.s[N - 1], P = G.s[N] - O, Q = Math.ceil(P / t() - 1e-9); for (var R = 1; R <= Q; R++) M.push(O + P * R / Q); }
function S(W) { return K - L + i.fundo + H / 2000 - J / 100 * W; }
var T = M.map(function (W, X) { var Y = n(G, W), Z = f(L + J / 100 * W); return { id: F.id + "-ci" + (X + 1), peca: "caixa_inspecao", nome: "CI-" + g(X + 1), x: Y.x, z: Y.z, s: W, tampa: K, prof: Z, fundo: K - Z }; }), U = [];
for (N = 1; N < M.length; N++) U.push({ id: F.id + "-c" + N, nome: "T" + N, sistema: "esgoto", sit: e(I) ? (J < I - 0.005 ? "abaixo" : "ok") : "pendente", dn: H, decl_pct: J, declMin_pct: I, comp_m: M[N] - M[N - 1], yMont: S(M[N - 1]), yJus: S(M[N]), s0: M[N - 1], s1: M[N], saida: false, p1: n(G, M[N - 1]), p2: n(G, M[N]) });
var V = U[U.length - 1];
return v(F, { proposta: true, caixas: T, trechos: U, vertices: E.map(function (W, X) { return { x: W.x, z: W.z, s: G.s[X] }; }), comprimento_m: G.L, terreno: K, sistema: "esgoto", ligacao: { x: V.p2.x, z: V.p2.z, y: V.yJus, s: V.s1, livre: true, dn: H, cotaPublica: null } });
}
function x(E, F) {
var G = {}, H; for (H in E || {}) G[H] = E[H];
G.trechos = c(G.trechos).concat(F.trechos.map(function (I) { return { id: I.id, sistema: "esgoto", material: "pvc_esgoto", dn: I.dn, p1: { x: I.p1.x, y: I.yMont, z: I.p1.z }, p2: { x: I.p2.x, y: I.yJus, z: I.p2.z } }; }));
G.pecas = c(G.pecas).concat(F.caixas.map(function (I) { return { id: I.id, peca: "caixa_inspecao", sistema: "esgoto", x: I.x, y: I.tampa, z: I.z, prof: I.prof, nome: I.nome, tipoCaixa: I.prof <= 1 ? "tigre" : "alvenaria", rotY: 0 }; }));
G.ligacoes = c(G.ligacoes).slice(); F.caixas.forEach(function (I) { F.trechos.forEach(function (J) { [[J.p1, J.yMont, J.s0], [J.p2, J.yJus, J.s1]].forEach(function (K) { if (Math.abs(K[2] - I.s) < 1e-6) G.ligacoes.push({ tipo: "peca", alvo: I.id, trecho: J.id, x: K[0].x, y: K[1], z: K[0].z }); }); }); });
return G;
}
function y(E, F) {
if (!E || !(F > 0) || E.comprimento_m <= F || E.trechos.length < 2) return [E];
var G = [], H = null; E.trechos.forEach(function (I) { if (!H || I.s1 - H[0].s0 > F + 1e-6) { H = []; G.push(H); } H.push(I); }); if (G.length < 2) return [E];
return G.map(function (I, J) {
var K = I[0].s0, L = I[I.length - 1].s1, M = {}, N; for (N in E) M[N] = E[N]; function O(Q, R) { var S = {}, T; for (T in Q) S[T] = Q[T]; for (T in R) S[T] = R[T]; return S; }
M.parte = { k: J + 1, n: G.length }; M.sIni = K; M.comprimento_m = L - K; M.trechos = I.map(function (Q) { return O(Q, { s0: Q.s0 - K, s1: Q.s1 - K }); });
M.caixas = E.caixas.filter(function (Q) { return Q.s >= K - h.casa && Q.s <= L + h.casa; }).map(function (Q) { return O(Q, { s: Q.s - K }); });
M.vertices = [{ x: I[0].p1.x, z: I[0].p1.z, s: 0 }].concat(E.vertices.filter(function (Q) { return Q.s > K + 1e-3 && Q.s < L - 1e-3; }).map(function (Q) { return { x: Q.x, z: Q.z, s: Q.s - K }; }), [{ x: I[I.length - 1].p2.x, z: I[I.length - 1].p2.z, s: L - K }]);
var P = I[I.length - 1]; M.ligacao = { x: P.p2.x, z: P.p2.z, y: P.yJus, s: L - K, livre: true, dn: P.dn, cotaPublica: null }; return M;
});
}
function z(E) { return c(E && E.instalacoes && E.instalacoes.referencias).filter(function (F) { return !!(F && F.perfil && !F.perfil.ele); }).map(function (F) { var G = { id: F.id, nome: F.nome, pontos: c(F.pts).map(function (I) { return { x: I.x, z: I.z }; }) }; for (var H in F.perfil) G[H] = F.perfil[H]; return G; }); }
function A(E) { var F = {}, G = 1; z(E).forEach(function (H) { F[H.nome] = 1; }); while (F["PERFIL " + G]) G++; return "PERFIL " + G; }
function B(E, F) { return z(E).map(function (G) { return u(E, F, G); }).filter(Boolean); }
function C(E) {
if (!E) return "O caminho é curto demais para um perfil."; var F = E.comprimento_m.toFixed(2).replace(".", ","), G = E.trechos.filter(function (H) { return H.sit === "abaixo"; }).length;
return E.nome + ": " + F + " m, " + E.trechos.length + " trecho(s), " + E.caixas.length + " caixa(s)" + (E.proposta ? ". Não há tubo nesse caminho: a folha sai como PROPOSTA, com DN " + E.trechos[0].dn + " e caimento de " + E.trechos[0].decl_pct.toFixed(1).replace(".", ",") + " %" : " do projeto") + (G ? "; " + G + " trecho(s) com caimento abaixo do mínimo" : "") + ".";
}
var D = { VERSAO: 1, K: h, PADRAO: i, montar: u, todos: B, partes: y, linhas: z, proximoNome: A, minimoDe: s, resumo: C, redeDaProposta: x, _int: { linha: l, projetar: m, juntoDoCaminho: p } };
a.HidPerfil = D;
if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
