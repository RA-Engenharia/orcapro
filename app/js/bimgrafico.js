/*RA:1171fb78474ac4e8e9606ab2545c43fb:cff8d5ed644bda4b2a3e3f9180293d18*/
(function (a) {
"use strict";
var b = "orcapro:bim:padraografico:v1", c = "#000000", d = "cinza";
var e = null;
function f() { try { return a.localStorage || null; } catch (I) { return null; } }
function g(I) {
if (I === "preto" || I === "hierarquia") {
e = I; var J = f();
try { if (J) { if (I === "preto") J.setItem(b, "preto"); else J.removeItem(b); } } catch (M) { }
return I;
}
if (e === null) { var K = f(), L = null; try { L = K && K.getItem(b); } catch (M) { L = null; } e = L === "preto" ? "preto" : "hierarquia"; }
return e;
}
function h() { return g() === "hierarquia"; }
function i(I) {
if (!I || !I.categorias) return I;
var J = {}, K; for (K in I) if (Object.prototype.hasOwnProperty.call(I, K)) J[K] = I[K];
J.categorias = {};
Object.keys(I.categorias).forEach(function (L) {
var M = I.categorias[L], N = {}, O;
for (O in M) if (Object.prototype.hasOwnProperty.call(M, O) && O !== "corCorte") N[O] = M[O];
if (!M.meioTom) N.cor = c;
J.categorias[L] = N;
});
return J;
}
function j(I) { return h() ? I : i(I); }
function k(I) { return I && I.parede ? I.parede : h() ? d : null; }
function l(I) {
var J = k(I), K = h(); if (!I || (!K && !J) || (I.parede === J && !!I.grafico === K)) return I;
var L = {}; Object.keys(I).forEach(function (M) { L[M] = I[M]; }); if (J) L.parede = J; if (K) L.grafico = 1; else delete L.grafico; return L;
}
function m(I) { if (I) { delete I.parede; delete I.grafico; delete I.visual; delete I.visualTipo; delete I.visualTudo; delete I.visualCotas; } return I; }
var n = { instalacoes: 1, eletrica: 1, infraestrutura: 1 }, o = { arquitetura: 1, cobertura: 1, alvenaria: 1, estrutura: 1, metalica: 1, marcenaria: 1, acabamentos: 1, volume: 1, "massa-terreno": 1 };
function p(I, J) {
if (!I || !I.setAttribute) return null;
if (n[J]) I.setAttribute("data-rv-inst", "1"); else if (o[J]) I.removeAttribute("data-rv-inst");
return !!I.getAttribute("data-rv-inst");
}
function q(I, J) { return !!(h() && I && I.discExp !== true && !(I.travados && I.travados.disciplina) && (!J || J(I.disciplina) === "coordenacao")); }
var r = { aparelhos: 1, reservatorios: 1, equipclima: 1 };
function s(I, J) {
if (!h() || !I || I.detalhe || !J || !J.daVista || J.daVista(I.disciplina) !== "arquitetura") return null;
var K = I.tipo === "forro";
return function (L, M, N) {
var O = J.disciplinaDe(M, N); if (O === "arquitetura" || O === "estrutura") return false;
var P = J.categoriaDe(M, N).id; if (r[P] || /WASTETERMINAL/i.test(String(M || ""))) return false;
return !(K && (P === "luminarias" || P === "difusores"));
};
}
var t = /^IFC(GEOGRAPHICELEMENT|SITE|BUILDINGELEMENTPROXY|BUILTELEMENT|EARTHWORKS|GEOTECHNICAL|PAVEMENT|COURSE)/, u = /^IFC(FOOTING|PILE|DEEPFOUNDATION|CAISSON|PIPE|FLOW|DUCT|CABLE|JUNCTION|DISTRIBUTIONCHAMBER|VALVE|TANK)/;
var v = 0.3, w = 0.3, x = 1.2, y = 0.6;
function z(I, J, K) {
if (!h() || !I || (J !== "corte" && J !== "elevacao") || K === "estrutural") return null;
var L = -Infinity, M = -Infinity, N = -Infinity, O = I.linhas || [], P = I.linhasIfc || [], Q, R, S;
function T(U, V) { S = String(U || "").toUpperCase(); if (V > N) N = V; if (!S || t.test(S)) return; if (u.test(S)) { if (V > M) M = V; } else if (V > L) L = V; }
for (Q = 0; Q < O.length; Q++) T(P[Q], Math.max(O[Q][1], O[Q][3]));
(I.cortes || []).forEach(function (U) { (U.pts || []).forEach(function (V) { T(U.t, V[1]); }); });
if (!isFinite(L)) return null;
R = J === "elevacao" ? L + w : Math.max(L, Math.min(M, L + x)) + v;
return N - R >= y ? R : null;
}
var A = 3, B = 0.25;
function C(I) {
if (!h() || !I) return null;
var J = I.cortes || [], K = -Infinity, L = [], M = [], N = [], O = Infinity;
function P(U) { var V = [Infinity, -Infinity, Infinity, -Infinity]; (U.pts || []).forEach(function (W) { V[0] = Math.min(V[0], W[0]); V[1] = Math.max(V[1], W[0]); V[2] = Math.min(V[2], W[1]); V[3] = Math.max(V[3], W[1]); }); return V; }
function Q(U) { return String(U.t || U.ifc || "").toUpperCase(); }
J.forEach(function (U) { var V = Q(U); if (V && !t.test(V) && !u.test(V)) K = Math.max(K, P(U)[3]); });
if (!isFinite(K)) return null;
J.forEach(function (U) { var V = P(U); if (U.fechado && t.test(Q(U)) && V[1] - V[0] >= A && V[3] >= K + B) L.push(U); });
if (!L.length) return null;
var R = L.map(function (U) { return P(U)[3]; });
J.forEach(function (U) { if (L.indexOf(U) >= 0 || !U.fechado || !t.test(Q(U))) return; var V = P(U); if (V[1] - V[0] >= 0.3 && V[3] - V[2] >= B && R.some(function (W) { return Math.abs(W - V[3]) < 0.02; })) L.push(U); });
function S(U, V, W) { var X = false, Y, Z, _, $; for (Y = 0, Z = U.length - 1; Y < U.length; Z = Y++) { _ = U[Y]; $ = U[Z]; if ((_[1] > W) !== ($[1] > W) && V < ($[0] - _[0]) * (W - _[1]) / ($[1] - _[1]) + _[0]) X = !X; } return X; }
function T(U, V) { return L.some(function (W) { return S(W.pts, U, V); }); }
L.forEach(function (U) {
U.pts.forEach(function (V, W) {
var X = U.pts[(W + 1) % U.pts.length], Y = (V[0] + X[0]) / 2, Z = (V[1] + X[1]) / 2;
if (Math.abs(X[0] - V[0]) < 0.02 || !T(Y, Z + 0.01) || T(Y, Z - 0.01)) return;
var _ = V[0] < X[0] ? [V[0], V[1], X[0], X[1]] : [X[0], X[1], V[0], V[1]]; if (U.agua) _.push(1);
M.push(_); O = Math.min(O, V[1], X[1]);
});
});
if (!M.length) return null;
J.forEach(function (U) { if (L.indexOf(U) >= 0 || t.test(Q(U))) return; var V = P(U); if (V[3] > O - 0.05) N.push(V); });
return { segs: M, tira: N, terra: L };
}
function D(I, J, K) {
if (!t.test(String(J || "").toUpperCase())) return false;
var L = Math.min(I[0], I[2]), M = Math.max(I[0], I[2]); if (K.segs.some(function (Q) { return Q[4] && M - L > 0.3 && L >= Q[0] - 0.5 && M <= Q[2] + 0.5; })) return false;
function N(Q) { var R, S; for (R = 0; R < K.segs.length; R++) { S = K.segs[R]; if (Q >= S[0] - 0.05 && Q <= S[2] + 0.05) return S[1] + (S[3] - S[1]) * Math.max(0, Math.min(1, (Q - S[0]) / (S[2] - S[0]))); } return null; }
var O = N(I[0]), P = N(I[2]); return O != null && P != null && Math.max(I[1], I[3]) > Math.max(O, P) + 0.02 && Math.min(I[1] - O, I[3] - P) > -0.02;
}
var E = { OST_Floors: "#3d4248", OST_Ramps: "#3d4248" };
function F(I, J, K) { return h() && (J === "corte" || J === "elevacao") && E[I] ? E[I] : K; }
function G(I) {
var J = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(I || "")); if (!J) return 0;
return Math.round((parseInt(J[1], 16) * 299 + parseInt(J[2], 16) * 587 + parseInt(J[3], 16) * 114) / 1000);
}
var H = { CHAVE: b, modo: g, ativo: h, estilos: j, emPreto: i, parede: k, vestirVista: l, despir: m, marcarAba: p, instLeve: q, foraDaArquitetura: s, fimDoSolo: z, corDaVista: F, chao: C, enterrada: D, claridade: G, _esquecer: function () { e = null; } };
a.BimGrafico = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
