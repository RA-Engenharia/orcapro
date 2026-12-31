/*RA:202f1658ab169f0ff7882e75dafc9790:89c91e633003e4c4ebdb435fe29e54e8*/
(function (a) {
"use strict";
function b(G, H) { if (a[G]) return a[G]; if (typeof require === "function") { try { return require(H); } catch (I) {} } return null; }
function c(G) { return G == null ? "" : String(G); }
function d(G) { return typeof G === "number" && isFinite(G); }
function e(G, H) {
var I = [["baixa", H.alturaBaixa], ["media", H.alturaMedia], ["alta", H.alturaAlta]].filter(function (L) { return L[1] && d(L[1].valor); }), J = I[0] || ["baixa", { valor: G }], K = 1e9;
I.forEach(function (L) { var M = Math.abs(G - L[1].valor); if (M < K) { K = M; J = L; } });
return { classe: J[0], alt: J[1].valor };
}
function f(G) { var H = /^t(\d+)/.exec(c(G.tipoId)); return H ? +H[1] : 10; }
function g(G) { var H = c(G.tipoId); return { tipo: /^p/.test(H) ? "p" : (/^i/.test(H) ? "i" : (/^m/.test(H) ? "m" : "s")), nm: Number(H.replace(/\D/g, "")) || 1 }; }
function h(G) {
var H = G.L, I = G.T, J = G.cm, K = G.hPl, L = G.C_TOM, M = G.C_INT, N = G.C_LUZ, O = G.C_QD;
function P(aa, ba, ca) { var da = Math.cos(ca || 0), ea = Math.sin(ca || 0); return function (fa, ga) { return [aa + fa * da - ga * ea, ba + fa * ea + ga * da]; }; }
function Q(aa, ba, ca, da, ea) { aa.poli(ca.map(function (fa) { return ba(fa[0], fa[1]); }), ea, da, J(ea)); }
function R(aa, ba, ca, da, ea) { aa.cheio(ca.map(function (fa) { return ba(fa[0], fa[1]); }), da, J(ea)); }
function S(aa, ba, ca, da, ea, fa) { var ga = ba(ca, da); aa.circ(ga[0], ga[1], ea, fa, J(fa)); }
function T(aa, ba, ca, da, ea, fa, ga) { var ha = ba(ca, da), ia = ba(ea, fa); H(aa, ha[0], ha[1], ia[0], ia[1], ga); }
function U(aa, ba, ca, da, ea, fa, ga) { Q(aa, ba, [[ca, da], [ca + ea, da], [ca + ea, da + fa], [ca, da + fa]], true, ga); }
function V(aa, ba, ca, da, ea, fa, ga) { var ha = []; for (var ia = 0; ia < 20; ia++) ha.push([ca + ea * Math.cos(ia * Math.PI / 10), da + ea * Math.sin(ia * Math.PI / 10)]); R(aa, ba, ha, fa || L, ga || "ELE-PONTO-TOM"); }
function W(aa, ba, ca, da, ea, fa, ga, ha, ia) {
var ja = P(ba, ca, ga), ka = [[2.25, -1.65], [5.3, 0], [2.25, 1.65]];
if (!ha) { var la = ia ? 0.45 : 0; U(aa, ja, la, -0.75, 1.1, 1.5, "ELE-PONTO-TOM"); T(aa, ja, la + 1.1, 0, 2.25, 0, "ELE-PONTO-TOM"); }
if (da === "alta" || (fa && ea >= 20)) R(aa, ja, ka, L, "ELE-PONTO-TOM"); else if (da === "media") R(aa, ja, [[2.25, 0], [5.3, 0], [2.25, 1.65]], L, "ELE-PONTO-TOM");
Q(aa, ja, ka, true, "ELE-PONTO-TOM");
if (ea >= 20 && !fa) S(aa, ja, 3.4, 0, 1.9, "ELE-PONTO-TOM");
if (fa) Q(aa, ja, [[1.7, -2.1], [5.9, -2.1], [5.9, 2.1], [1.7, 2.1]], true, "ELE-PONTO-TOM");
}
function X(aa, ba, ca, da, ea, fa, ga) {
var ha = P(ba, ca, ea);
if (!fa) { var ia = ga ? 0.45 : 0; U(aa, ha, ia, -0.75, 1.1, 1.5, "ELE-PONTO-TOM"); T(aa, ha, ia + 1.1, 0, 2.0, 0, "ELE-PONTO-TOM"); }
if (!da) { V(aa, ha, 3.4, 0, 1.4, L); R(aa, ha, [[2.05, -0.5], [4.75, -0.5], [4.75, 0.5], [2.05, 0.5]], "#ffffff", "ELE-PONTO-TOM"); }
S(aa, ha, 3.4, 0, 1.4, "ELE-PONTO-TOM"); T(aa, ha, 2.1, -0.5, 4.7, -0.5, "ELE-PONTO-TOM"); T(aa, ha, 2.1, 0.5, 4.7, 0.5, "ELE-PONTO-TOM");
T(aa, ha, 4.8, 0, 5.3, 0, "ELE-PONTO-TOM"); T(aa, ha, 5.3, -1.0, 5.3, 1.0, "ELE-PONTO-TOM");
}
function Y(aa, ba, ca, da, ea, fa, ga, ha, ia, ja, ka) {
var la = 3.4;
if (ga) {
var ma = P(ba, ca, ha), na = []; for (var oa = 0; oa <= 14; oa++) na.push([1.9 + 2.8 * Math.sin(oa * Math.PI / 14), -2.8 * Math.cos(oa * Math.PI / 14)]);
if (!ja) { var pa = ka ? 0.45 : 0; U(aa, ma, pa, -0.8, 0.9, 1.6, "ELE-PONTO-LUZ"); T(aa, ma, pa + 0.9, 0, 1.9, 0, "ELE-PONTO-LUZ"); } R(aa, ma, na, N, "ELE-PONTO-LUZ");
if (!ia) { var qa = ma(5.2, 0); I(aa, qa[0], qa[1] - 0.8, da, 3.0); I(aa, qa[0], qa[1] + 2.8, ea + " " + fa, 3.0); }
return;
}
aa.circ(ba, ca, la, "ELE-PONTO-LUZ", J("ELE-PONTO-LUZ")); H(aa, ba - la, ca, ba + la, ca, "ELE-PONTO-LUZ"); H(aa, ba, ca, ba, ca + la, "ELE-PONTO-LUZ");
I(aa, ba, ca - 1.6, da, 2.8, { al: "C", meio: true }); I(aa, ba - 1.7, ca + 1.8, ea, ea.length > 1 ? 2.2 : 2.8, { al: "C", meio: true }); I(aa, ba + 1.7, ca + 1.8, fa, 2.8, { al: "C", meio: true });
}
function Z(aa, ba, ca) {
var da = ca[0] - ba[0], ea = ca[1] - ba[1], fa = Math.hypot(da, ea); if (!(fa > 0.2)) return;
var ga = P(ba[0], ba[1], Math.atan2(ea, da)), ha = Math.max(1, Math.round(fa / 2.5)), ia;
U(aa, ga, 0, -0.5, fa, 1.0, "ELE-PONTO-LUZ");
for (ia = 0; ia < ha; ia++) T(aa, ga, (ia + 0.5) * fa / ha, -0.5, (ia + 0.5) * fa / ha, 0.5, "ELE-PONTO-LUZ");
}
function _(aa, ba, ca, da, ea, fa, ga, ha, ia, ja, ka) {
var la = P(ba, ca, fa);
function ma(Ba, Ca, Da) { if (ea !== "i") return; T(aa, la, Ba - Da * 0.72, Ca - Da * 0.72, Ba + Da * 0.72, Ca + Da * 0.72, "ELE-PONTO-INT"); T(aa, la, Ba - Da * 0.72, Ca + Da * 0.72, Ba + Da * 0.72, Ca - Da * 0.72, "ELE-PONTO-INT"); }
if (da.length === 1 && ea !== "p" && ka && ka.lat) {
var na = ga ? 1 : -1, oa = ja ? 0.45 : 0, pa = (ia ? ia : "") + da[0], qa = G.largTexto(pa, 1) || 1, ra = Math.min(2.0, 2.6 / qa), sa = K(ra), ta = sa > ra + 1e-9 ? Math.max(1.5, qa * sa / 2 + 0.3) : 1.5, ua = 2.7 + ta, va = (1.0 + ta) * na, wa = la(ua, va);
if (!ha) { U(aa, la, oa, -0.7, 1.0, 1.4, "ELE-PONTO-INT"); T(aa, la, oa + 1.0, 0, 1.8, 0, "ELE-PONTO-INT"); }
T(aa, la, 1.8, 0, 1.8, va, "ELE-PONTO-INT"); T(aa, la, 1.8, va, ua - ta, va, "ELE-PONTO-INT"); S(aa, la, ua, va, ta, "ELE-PONTO-INT"); ma(ua, va, ta);
I(aa, wa[0], wa[1], pa, sa, { al: "C", meio: true });
return { c: wa, r: ta, texto: pa, tam: sa };
}
if (!ha) { var xa = ja ? 0.45 : 0; U(aa, la, xa, -0.7, 1.0, 1.4, "ELE-PONTO-INT"); T(aa, la, xa + 1.0, 0, 2.3, 0, "ELE-PONTO-INT"); } S(aa, la, 3.8, 0, 1.45, "ELE-PONTO-INT"); ma(3.8, 0, 1.45);
if (ea === "p") V(aa, la, 3.8, 0, 1.45, M, "ELE-PONTO-INT");
if (da.length > 1 && ea !== "p") { if (da.length === 2) T(aa, la, 2.35, 0, 5.25, 0, "ELE-PONTO-INT"); else { T(aa, la, 3.8, 0, 3.8, -1.45, "ELE-PONTO-INT"); T(aa, la, 3.8, 0, 5.0, 0.7, "ELE-PONTO-INT"); T(aa, la, 3.8, 0, 2.6, 0.7, "ELE-PONTO-INT"); } }
var ya = da.length, za = ga ? -1 : 1, Aa = ya === 1 ? [[4.9, -(ea === "p" ? 3.5 : 2.3) * za]] : (ya === 2 ? (ka && ka.pos2 ? ka.pos2 : [[4.9, -2.1 * za], [4.9, 2.4 * za]]) : [[2.4, -2.4], [1.6, 2.2], [6.1, 0.2]]);
da.forEach(function (Ba, Ca) {
var Da = Aa[Math.min(Ca, Aa.length - 1)], Ea = (ia ? ia : "") + Ba;
if (ya === 1 && ka) Da = ka.dentro ? [3.8, 0] : [ka.x, Da[1]];
var Fa = la(Da[0], Da[1]); I(aa, Fa[0], Fa[1], Ea, K(ia ? 1.25 : 1.5), { al: "C", meio: true });
});
}
function $(aa, ba, ca, da, ea, fa) {
var ga = P(ba, ca, da), ha = ea || 3, ia = (fa || 7) / 2;
Q(aa, ga, [[-ha, -ia], [0, -ia], [0, ia], [-ha, ia]], true, "ELE-PONTO"); R(aa, ga, [[-ha, ia], [0, -ia], [0, ia]], O, "ELE-PONTO");
T(aa, ga, -ha - 3, 0, -ha, 0, "ELE-PONTO"); T(aa, ga, 0, 0, 3, 0, "ELE-PONTO");
}
return { xfm: P, plL: Q, flL: R, ciL: S, lnL: T, sqL: U, discoL: V, simTomada: W, simPontoForca: X, simLuz: Y, simFita: Z, simInt: _, simQuadro: $ };
}
var i = 0.05;
var j = 0.08;
var k = { "ra-ilum-arandela": 1, "ele-lum-emergencia": 1, "ele-lum-refletor": 1, "ele-lum-balizador": 1, "ele-lum-tartaruga": 1 };
var l = { "ra-tomada": "tomada", "ra-interruptor": "interruptor", "ra-luminaria": "luminaria", "ele-quadro": "quadro", "ra-quadro-distribuicao": "quadro",
"hid-pz-ponto-forca": "forca", "ele-caixa-passagem-pvc": "passagem", "ele-caixa-passagem-parede": "passagem" };
var m = { tomada: "tomada", interruptor: "interruptor", luminaria: "luminaria", quadro: "quadro" };
function n(G, H) { return Object.prototype.hasOwnProperty.call(G, H); }
function o(G) { return n(k, c(G)); }
function p(G) { return c(G) === "ra-ilum-fita"; }
function q(G, H) { return o(G) === o(H) && p(G) === p(H); }
function r(G) {
var H = (G && G.inst) || {}, I = Number(H.Comprimento), J = Number(G && G.rotY) || 0, K = Number(G && G.x) || 0, L = Number(G && G.z) || 0;
if (!(I > 0)) I = 1; I = Math.min(50, Math.max(0.05, I));
return [[K, L], [K + Math.cos(J) * I, L - Math.sin(J) * I]];
}
function s(G, H) {
var I = c(G);
if (n(l, I)) return l[I];
if (/^(ra-ilum-|ele-lum-)/.test(I)) return "luminaria";
return n(m, c(H)) ? m[H] : "";
}
function t() {
var G = [], H = [];
function I(J, K) { G.push([J[0], J[1], K[0], K[1]]); }
return { segs: G, cheios: H,
linha: function (J, K, L, M) { I([J, K], [L, M]); },
poli: function (J, K, L) { for (var M = 0; M + 1 < J.length; M++) I(J[M], J[M + 1]); if (L && J.length > 2) I(J[J.length - 1], J[0]); },
circ: function (J, K, L) { var M = 24; for (var N = 0; N < M; N++) I([J + L * Math.cos(N * 2 * Math.PI / M), K + L * Math.sin(N * 2 * Math.PI / M)], [J + L * Math.cos((N + 1) * 2 * Math.PI / M), K + L * Math.sin((N + 1) * 2 * Math.PI / M)]); },
cheio: function (J, K) { H.push({ pts: J, branco: c(K).toLowerCase() === "#ffffff" }); },
texto: function () { return 0; }, fundo: function () {}, ponto: function () {} };
}
function u(G, H) {
var I = [];
for (var J = 0, K = G.length - 1; J < G.length; K = J++) {
var L = G[J], M = G[K];
if ((L[1] > H) !== (M[1] > H)) I.push(L[0] + (M[0] - L[0]) * (H - L[1]) / (M[1] - L[1]));
}
I.sort(function (P, Q) { return P - Q; });
var N = []; for (var O = 0; O + 1 < I.length; O += 2) N.push([I[O], I[O + 1]]);
return N;
}
function v(G, H, I) {
var J = [];
G.forEach(function (K) { if (I <= K[0] || H >= K[1]) { J.push(K); return; } if (H > K[0]) J.push([K[0], H]); if (I < K[1]) J.push([I, K[1]]); });
return J;
}
function w(G) {
G.cheios.forEach(function (H, I) {
if (H.branco) return;
var J = 1e9, K = -1e9; H.pts.forEach(function (O) { J = Math.min(J, O[1]); K = Math.max(K, O[1]); });
for (var L = J + j / 2; L < K; L += j) {
var M = u(H.pts, L);
for (var N = I + 1; N < G.cheios.length; N++) if (G.cheios[N].branco) u(G.cheios[N].pts, L).forEach(function (O) { M = v(M, O[0], O[1]); });
M.forEach(function (O) { if (O[1] - O[0] > 0.02) G.segs.push([O[0], L, O[1], L]); });
}
});
}
function x() {
var G = b("EleRegras", "./eleregras.js"), H = null;
try { H = G && G.criteriosObra ? G.criteriosObra() : null; } catch (I) { H = null; }
if (!H || !H.alturaBaixa) H = G && G.criterios ? G.criterios() : {};
return H;
}
function y(G, H, I, J) {
J = J || {};
var K = s(G, J.peca), L = H;
if (!K || !L || !(d(L.x0) && d(L.x1) && d(L.y0) && d(L.y1) && d(L.z0) && d(L.z1))) return null;
var M = t(), N = function () {};
var O = h({ L: function (da, ea, fa, ga, ha) { da.linha(ea, fa, ga, ha); }, T: N, cm: function () { return ""; }, hPl: function (da) { return da; },
largTexto: function (da, ea) { return c(da).length * ea * 0.6; }, C_TOM: "#000000", C_INT: "#000000", C_LUZ: "#000000", C_QD: "#000000" });
var P = Number((J.inst && J.inst.Altura_montagem) != null && J.inst.Altura_montagem !== "" ? J.inst.Altura_montagem : (I && I.Altura_montagem));
var Q = c(J.tipoId), R = (L.x0 + L.x1) / 2, S = (L.z0 + L.z1) / 2;
var T = -1.55, U = [0, 0];
if (K === "tomada") {
var V = /piso/.test(c(G)) || (d(P) && P < 0.1);
var W = e(d(P) ? P : 0.3, x());
O.simTomada(M, T, 0, W.classe, f({ tipoId: Q }), V, 0, false, true);
} else if (K === "forca") O.simPontoForca(M, T, 0, false, 0, false, true);
else if (K === "interruptor") {
var X = g({ tipoId: Q }), Y = [], Z = Math.min(3, Math.max(1, X.nm)), _;
for (_ = 0; _ < Z; _++) Y.push("");
O.simInt(M, T, 0, Y, X.tipo, 0, false, false, "", true, Z === 1 && X.tipo !== "p" ? { lat: true } : null);
} else if (K === "luminaria") {
if (p(G)) { var $ = (L.x1 - L.x0) / 2 / i; O.simFita(M, [0, -$], [0, $]); U = [R, S]; }
else if (o(G)) O.simLuz(M, T, 0, "", "", "", true, 0, true, false, true);
else { O.simLuz(M, 0, 0, "", "", "", false, 0, true); U = [R, S]; }
} else if (K === "quadro") {
var aa = L.x1 - L.x0, ba = L.z1 - L.z0;
if (!(aa > 1e-4 && ba > 1e-4)) return null;
O.simQuadro(M, L.z1 / i, 0, 0, ba / i, aa / i); U = [R, 0];
} else if (K === "passagem") { M.poli([[-1.1, -1.1], [1.1, -1.1], [1.1, 1.1], [-1.1, 1.1]], "", true); U = [R, S]; }
w(M);
var ca = [];
M.segs.forEach(function (da) { ca.push(U[0] - da[1] * i, U[1] + da[0] * i, U[0] - da[3] * i, U[1] + da[2] * i); });
return ca.length ? ca : null;
}
function z(G, H, I) {
var J = {}; Object.keys(G).forEach(function (K) { J[K] = G[K]; });
if (G.pts) J.pts = G.pts.map(function (K) { return [K[0] + H, K[1] + I]; });
if (G.c) J.c = [G.c[0] + H, G.c[1] + I];
if (G.x != null) { J.x = G.x + H; J.z = G.z + I; }
if (G.caixa) J.caixa = [G.caixa[0] + H, G.caixa[1] + I, G.caixa[2] + H, G.caixa[3] + I];
return J;
}
function A(G) {
var H = [], I, J;
if (G.pts) { J = G.pts.length; for (I = 0; I + 1 < J; I++) H.push([G.pts[I][0], G.pts[I][1], G.pts[I + 1][0], G.pts[I + 1][1]]); if ((G.fechado || G.tipo === "poligono") && J > 2) H.push([G.pts[J - 1][0], G.pts[J - 1][1], G.pts[0][0], G.pts[0][1]]); }
else if (G.c) { var K = Number(G.r) || 0; for (I = 0; I < 20; I++) H.push([G.c[0] + K * Math.cos(I * Math.PI / 10), G.c[1] + K * Math.sin(I * Math.PI / 10), G.c[0] + K * Math.cos((I + 1) * Math.PI / 10), G.c[1] + K * Math.sin((I + 1) * Math.PI / 10)]); }
return H;
}
function B(G, H, I) { if (!G) return [H, I, H, I]; if (H < G[0]) G[0] = H; if (I < G[1]) G[1] = I; if (H > G[2]) G[2] = H; if (I > G[3]) G[3] = I; return G; }
function C(G) { var H = 0.24, I = (G[0] + G[2]) / 2, J = (G[1] + G[3]) / 2, K = Math.max(H, G[2] - G[0]), L = Math.max(H, G[3] - G[1]); return [I - K / 2, J - L / 2, I + K / 2, J + L / 2]; }
function D(G, H) {
return G.famId === c(H.famId || H.peca) && G.tipoId === c(H.tipoId) && G.inst === JSON.stringify(H.inst || {}) && Math.abs(G.rotY - (Number(H.rotY) || 0)) < 1e-6 && Math.abs(G.y - (Number(H.y) || 0)) < 1e-6;
}
function E(G) {
var H = G.estado || {}, I = H.instalacoes || {}, J = {}, K = {}, L = G.itens || [], M = G.pecas || {}, N = G.poses || {};
(H.familias || []).concat(I.pecas || []).forEach(function (ba) { if (ba && ba.id != null) J[c(ba.id)] = ba; });
(G.ligacoes || []).forEach(function (ba) { if (ba && ba.pelaCaixa && ba.famInst) K[c(ba.pelaCaixa)] = c(ba.famInst); });
(I.pecas || []).forEach(function (ba) { var ca = ba && /^(.+)-cx$/.exec(c(ba.id)); if (ca && J[ca[1]]) K[c(ba.id)] = ca[1]; });
var O = {}, P = {};
if (G.desenhando) Object.keys(N).forEach(function (ba) {
var ca = N[ba], da = J[ba];
if (!da || !D(ca, da)) { P[ba] = 1; return; }
var ea = (Number(da.x) || 0) - ca.x, fa = (Number(da.z) || 0) - ca.z;
if (Math.abs(ea) > 1e-6 || Math.abs(fa) > 1e-6) O[ba] = [ea, fa];
});
var Q = [], R = {}, S = {}, T = {}, U = {};
L.forEach(function (ba) {
var ca = ba.peca;
if (ca != null && P[ca]) return;
if (ca != null && O[ca]) ba = z(ba, O[ca][0], O[ca][1]);
Q.push(ba);
if (ca == null) return;
var da = "edit:" + ca, ea = R[da] || (R[da] = { caixas: [], segs: [], simb: null });
if (ba.tipo === "texto") { if (ba.camada !== "simbolos" && ba.caixa) ea.caixas.push(ba.caixa.slice()); else ea.simb = B(ea.simb, ba.x, ba.z); }
if (ba.camada !== "simbolos") return;
U[ca] = 1;
A(ba).forEach(function (fa) { ea.segs.push(fa); ea.simb = B(B(ea.simb, fa[0], fa[1]), fa[2], fa[3]); });
});
Object.keys(M).forEach(function (ba) { var ca = M[ba]; if (!U[ca]) return; S["edit:" + ba] = 1; if (ba !== ca) T["edit:" + ba] = "edit:" + ca; });
var V = G.linhas || [], W = G.linhasUd || [], X = {};
for (var Y = 0; Y < V.length && Y < W.length; Y++) {
var Z = W[Y] && W[Y].u; if (!Z || Z.indexOf("edit:") !== 0 || S[Z]) continue;
var _ = Z.slice(5), $ = J[_];
if (!$ || !$.famId || !s($.famId)) continue;
var aa = X[Z] || (X[Z] = { caixas: [], segs: [], simb: null });
aa.segs.push([V[Y][0], V[Y][1], V[Y][2], V[Y][3]]); aa.simb = B(B(aa.simb, V[Y][0], V[Y][1]), V[Y][2], V[Y][3]);
}
Object.keys(X).forEach(function (ba) { R[ba] = X[ba]; U[ba.slice(5)] = 1; });
Object.keys(K).forEach(function (ba) {
var ca = K[ba]; ca = M[ca] || ca;
if (ba === ca || !U[ca]) return;
S["edit:" + ba] = 1; T["edit:" + ba] = "edit:" + ca;
});
Object.keys(R).forEach(function (ba) { var ca = R[ba], da = J[ba.slice(5)]; if (ca.simb && !(da && p(da.famId))) ca.caixas.unshift(C(ca.simb)); delete ca.simb; if (!ca.caixas.length && !ca.segs.length) delete R[ba]; });
return { itens: Q, ocultar: S, hit: R, alias: T };
}
var F = { naVista: E, criar: h, classeAlt: e, ampDe: f, intTipo: g, tipoDe: s, ehParede: o, mesmaMontagem: q, ehFita: p, pontasFita: r, familia: y, ESC_FAM: i };
a.EleSimbolos = F;
if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
