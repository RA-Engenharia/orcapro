/*RA:5dc29200373d32c6cbcb2916898608d5:782a31cce0475b7f830444a718818a6c*/
(function (a) {
"use strict";
var b = 0.17;
var c = 0.01;
var d = 0.30;
var e = 0.0015;
var f = 15;
function g(E, F) {
if (a[E]) return a[E];
if (typeof require === "function") { try { return require(F); } catch (G) {} }
return null;
}
function h() { return g("BimArq", "./bimarq.js"); }
function i() { return g("BimPrecisao", "./bimprecisao.js"); }
function j(E, F) { if (E == null || E === "") return F; var G = Number(E); return isFinite(G) ? G : F; }
function k(E) { return Array.isArray(E) ? E : []; }
function l(E) { return Math.round(E * 10000) / 10000; }
function m(E) { return E === "a" ? "b" : "a"; }
function n(E, F) { return Math.sqrt((E[0] - F[0]) * (E[0] - F[0]) + (E[1] - F[1]) * (E[1] - F[1])); }
function o(E) { return (Math.round(E * 100) / 100).toFixed(2).replace(".", ","); }
function p(E) {
if (!E || E.tipo !== "parede" || E.id == null || E.arco) return null;
var F = j(E.comprimento, 0), G = j(E.espessura, 0), H = j(E.rotY, 0), I = Math.cos(H), J = Math.sin(H);
if (!(F > 0.01) || !(G > 0)) return null;
var K = j(E.cx, 0), L = j(E.cz, 0), M = j(E.altura, 0);
var N = [K - I * F / 2, L + J * F / 2], O = [K + I * F / 2, L - J * F / 2];
return { id: String(E.id), el: E, a: N, b: O, u: [(O[0] - N[0]) / F, (O[1] - N[1]) / F], L: F, t: G,
y0: j(E.cy, 0) - M / 2, y1: j(E.cy, 0) + M / 2 };
}
function q(E, F) { return F === "b" ? E.u : [-E.u[0], -E.u[1]]; }
function r(E) { return !!E && E.el.unir !== false && !E.el.linhaLoc; }
function s(E, F) {
var G = h(); if (!G || !G.geoUniao) return false;
try { return G.geoUniao(E.el, F.el).unida === false; } catch (H) { return false; }
}
function t(E, F) { return Math.min(E.y1, F.y1) - Math.max(E.y0, F.y0) > 0.05; }
function u(E, F) { return !!(E.el.vinculoSolto && E.el.vinculoSolto[F]); }
function v(E, F, G, H, I) {
var J = q(E, F), K = J[0] * H.u[1] - J[1] * H.u[0], L = Math.abs(K);
if (!(L >= b)) return null;
var M = H.a[0] - G[0], N = H.a[1] - G[1];
var O = (M * H.u[1] - N * H.u[0]) / K, P = (M * J[1] - N * J[0]) / K;
var Q = [G[0] + O * J[0], G[1] + O * J[1]];
var R = E.t / 2 / L + c;
var S = P, T = P - H.L;
var U = null;
function V(_) { if (!U || _.corr < U.corr - 1e-9) U = _; }
var W = Math.max(I, R);
var X = S >= -I && S <= W, Y = T <= I && T >= -W;
if ((X || Y) && Math.abs(O) <= I) V({ p: Q, tipo: "L", com: H.id, corr: Math.abs(O) });
if (S > R && T < -R) {
var Z = O - H.t / 2 / L;
if (Math.abs(Z) <= I) V({ p: [G[0] + Z * J[0], G[1] + Z * J[1]], tipo: "T", com: H.id, corr: Math.abs(Z) });
}
return U;
}
function w(E) {
var F = [];
k(E && E.caixas).forEach(function (G) { var H = p(G); if (H) F.push(H); });
return F;
}
function x(E, F, G, H, I, J) {
var K = null;
H.forEach(function (L) {
if (L === E || !r(L) || !t(E, L) || s(E, L)) return;
var M = typeof J === "function" ? J(L) : I;
var N = v(E, F, G, L, M);
if (N && (!K || N.corr < K.corr - 1e-9)) K = N;
});
return K;
}
function y(E, F, G, H, I) {
I = I || {};
if (!H || !isFinite(H.x) || !isFinite(H.z) || (G !== "a" && G !== "b")) return null;
var J = w(E), K = null;
J.forEach(function (S) { if (S.id === String(F)) K = S; });
if (!K || !r(K) || K.el.fixo || u(K, G)) return null;
var L = j(I.raio, 0.15);
var M = K[m(G)], N = H.x - M[0], O = H.z - M[1], P = Math.sqrt(N * N + O * O);
if (!(P > 0.01)) return null;
var Q = { id: K.id, el: K.el, a: G === "b" ? M : [H.x, H.z], b: G === "b" ? [H.x, H.z] : M, t: K.t, y0: K.y0, y1: K.y1, L: P };
Q.u = [(Q.b[0] - Q.a[0]) / P, (Q.b[1] - Q.a[1]) / P];
var R = x(Q, G, [H.x, H.z], J, 0, function (S) { return Math.max(S.t / 2 + c, L); });
if (!R) return null;
return { x: l(R.p[0]), z: l(R.p[1]), tipo: R.tipo, com: R.com, dist: n([H.x, H.z], R.p) };
}
function z(E, F) {
F = F || {};
var G = F.dist > 0 ? F.dist : d, H = w(E), I = null, J = [], K = [];
if (k(F.ids).length) { I = {}; F.ids.forEach(function (L) { I[String(L)] = 1; }); }
H.forEach(function (L) {
if (I && !I[L.id]) return;
if (L.el.unir === false) { K.push({ id: L.id, motivo: "Unir nos cantos = Não" }); return; }
if (L.el.linhaLoc) { K.push({ id: L.id, motivo: "linha de localização fora do eixo" }); return; }
["a", "b"].forEach(function (M) {
if (u(L, M)) { K.push({ id: L.id, ponta: M, motivo: "ponta desunida de propósito" }); return; }
var N = L[M], O = x(L, M, N, H, G);
if (!O || O.corr < e) return;
if (L.el.fixo) { K.push({ id: L.id, ponta: M, motivo: "parede fixada" }); return; }
J.push({ id: L.id, ponta: M, de: [l(N[0]), l(N[1])], para: [l(O.p[0]), l(O.p[1])], tipo: O.tipo, com: O.com, dist: l(O.corr) });
});
});
return { itens: J, pulados: K, dist: G };
}
function A(E, F) {
var G = {}; k(E && E.caixas).forEach(function (H) { if (H && H.id != null) G[String(H.id)] = (H.marca ? H.marca : (H.nome ? H.nome : "parede " + H.id)); });
return k(F && F.itens).map(function (H) {
return (G[H.id] || H.id) + " (ponta " + H.ponta.toUpperCase() + ") " + (H.tipo === "T" ? "até a face de " : "até o canto com ") + (G[H.com] || H.com) + ": " + o(H.dist) + " m";
});
}
function B(E, F, G) {
G = G || {};
var H = i(), I = [];
k(F).forEach(function (K) {
var L = k(E && E.caixas).filter(function (M) { return String(M.id) === String(K.id); })[0];
if (!L || L.fixo) return;
if (H && H.esticarCaixa && !H.esticarCaixa(L, K.ponta, { x: K.para[0], z: K.para[1] })) return;
I.push({ op: "esticar", id: L.id, ponta: K.ponta, x: K.para[0], z: K.para[1] });
});
if (!I.length) return { erro: "Nenhum canto aberto para fechar." };
var J = typeof G.novoId === "function" ? G.novoId("l") : "l" + Date.now().toString(36);
return { op: { op: "lote", id: J, origem: "modificar", pedido: "Fechar cantos abertos", ops: I }, n: I.length };
}
function C(E) { return Math.max(0.01, Math.min(1, j(E, 0) * f)); }
var D = {
DIST_PADRAO: d, RAIO_PX: f, JA_FECHADO: e,
quadro: p, candidato: v, encaixar: y, propor: z, descrever: A, aplicar: B, raioEmMetros: C
};
a.BimFechar = D;
if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
