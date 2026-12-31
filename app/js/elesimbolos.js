/*RA:4322cd7ca736c94a95e34110fabd4537:a16a738693d44c28d5c30d408354ee28*/
(function (a) {
"use strict";
function b(I, J) { if (a[I]) return a[I]; if (typeof require === "function") { try { return require(J); } catch (K) {} } return null; }
function c(I) { return I == null ? "" : String(I); }
function d(I) { return typeof I === "number" && isFinite(I); }
function e(I, J) {
var K = [["baixa", J.alturaBaixa], ["media", J.alturaMedia], ["alta", J.alturaAlta]].filter(function (N) { return N[1] && d(N[1].valor); }), L = K[0] || ["baixa", { valor: I }], M = 1e9;
K.forEach(function (N) { var O = Math.abs(I - N[1].valor); if (O < M) { M = O; L = N; } });
return { classe: L[0], alt: L[1].valor };
}
function f(I) { var J = /^t(\d+)/.exec(c(I.tipoId)); return J ? +J[1] : 10; }
function g(I) { var J = c(I.tipoId); return { tipo: /^p/.test(J) ? "p" : (/^i/.test(J) ? "i" : (/^m/.test(J) ? "m" : "s")), nm: Number(J.replace(/\D/g, "")) || 1 }; }
function h(I) {
var J = I.L, K = I.T, L = I.cm, M = I.hPl, N = I.C_TOM, O = I.C_INT, P = I.C_LUZ, Q = I.C_QD;
function R(da, ea, fa) { var ga = Math.cos(fa || 0), ha = Math.sin(fa || 0); return function (ia, ja) { return [da + ia * ga - ja * ha, ea + ia * ha + ja * ga]; }; }
function S(da, ea, fa, ga, ha) { da.poli(fa.map(function (ia) { return ea(ia[0], ia[1]); }), ha, ga, L(ha)); }
function T(da, ea, fa, ga, ha) { da.cheio(fa.map(function (ia) { return ea(ia[0], ia[1]); }), ga, L(ha)); }
function U(da, ea, fa, ga, ha, ia) { var ja = ea(fa, ga); da.circ(ja[0], ja[1], ha, ia, L(ia)); }
function V(da, ea, fa, ga, ha, ia, ja) { var ka = ea(fa, ga), la = ea(ha, ia); J(da, ka[0], ka[1], la[0], la[1], ja); }
function W(da, ea, fa, ga, ha, ia, ja) { S(da, ea, [[fa, ga], [fa + ha, ga], [fa + ha, ga + ia], [fa, ga + ia]], true, ja); }
function X(da, ea, fa, ga, ha, ia, ja) { var ka = []; for (var la = 0; la < 20; la++) ka.push([fa + ha * Math.cos(la * Math.PI / 10), ga + ha * Math.sin(la * Math.PI / 10)]); T(da, ea, ka, ia || N, ja || "ELE-PONTO-TOM"); }
function Y(da, ea, fa, ga, ha, ia, ja, ka, la) {
var ma = R(ea, fa, ja), na = [[2.25, -1.65], [5.3, 0], [2.25, 1.65]];
if (!ka) { var oa = la ? 0.45 : 0; W(da, ma, oa, -0.75, 1.1, 1.5, "ELE-PONTO-TOM"); V(da, ma, oa + 1.1, 0, 2.25, 0, "ELE-PONTO-TOM"); }
if (ga === "alta" || (ia && ha >= 20)) T(da, ma, na, N, "ELE-PONTO-TOM"); else if (ga === "media") T(da, ma, [[2.25, 0], [5.3, 0], [2.25, 1.65]], N, "ELE-PONTO-TOM");
S(da, ma, na, true, "ELE-PONTO-TOM");
if (ha >= 20 && !ia) U(da, ma, 3.4, 0, 1.9, "ELE-PONTO-TOM");
if (ia) S(da, ma, [[1.7, -2.1], [5.9, -2.1], [5.9, 2.1], [1.7, 2.1]], true, "ELE-PONTO-TOM");
}
function Z(da, ea, fa, ga, ha, ia, ja) {
var ka = R(ea, fa, ha);
if (!ia) { var la = ja ? 0.45 : 0; W(da, ka, la, -0.75, 1.1, 1.5, "ELE-PONTO-TOM"); V(da, ka, la + 1.1, 0, 2.0, 0, "ELE-PONTO-TOM"); }
if (!ga) { X(da, ka, 3.4, 0, 1.4, N); T(da, ka, [[2.05, -0.5], [4.75, -0.5], [4.75, 0.5], [2.05, 0.5]], "#ffffff", "ELE-PONTO-TOM"); }
U(da, ka, 3.4, 0, 1.4, "ELE-PONTO-TOM"); V(da, ka, 2.1, -0.5, 4.7, -0.5, "ELE-PONTO-TOM"); V(da, ka, 2.1, 0.5, 4.7, 0.5, "ELE-PONTO-TOM");
V(da, ka, 4.8, 0, 5.3, 0, "ELE-PONTO-TOM"); V(da, ka, 5.3, -1.0, 5.3, 1.0, "ELE-PONTO-TOM");
}
function _(da, ea, fa, ga, ha, ia, ja, ka, la, ma, na) {
var oa = 3.4;
if (ja) {
var pa = R(ea, fa, ka), qa = []; for (var ra = 0; ra <= 14; ra++) qa.push([1.9 + 2.8 * Math.sin(ra * Math.PI / 14), -2.8 * Math.cos(ra * Math.PI / 14)]);
if (!ma) { var sa = na ? 0.45 : 0; W(da, pa, sa, -0.8, 0.9, 1.6, "ELE-PONTO-LUZ"); V(da, pa, sa + 0.9, 0, 1.9, 0, "ELE-PONTO-LUZ"); } T(da, pa, qa, P, "ELE-PONTO-LUZ");
if (!la) { var ta = pa(5.2, 0); K(da, ta[0], ta[1] - 0.8, ga, 3.0); K(da, ta[0], ta[1] + 2.8, ha + " " + ia, 3.0); }
return;
}
da.circ(ea, fa, oa, "ELE-PONTO-LUZ", L("ELE-PONTO-LUZ")); J(da, ea - oa, fa, ea + oa, fa, "ELE-PONTO-LUZ"); J(da, ea, fa, ea, fa + oa, "ELE-PONTO-LUZ");
K(da, ea, fa - 1.6, ga, 2.8, { al: "C", meio: true }); K(da, ea - 1.7, fa + 1.8, ha, ha.length > 1 ? 2.2 : 2.8, { al: "C", meio: true }); K(da, ea + 1.7, fa + 1.8, ia, 2.8, { al: "C", meio: true });
}
function $(da, ea, fa) {
var ga = fa[0] - ea[0], ha = fa[1] - ea[1], ia = Math.hypot(ga, ha); if (!(ia > 0.2)) return;
var ja = R(ea[0], ea[1], Math.atan2(ha, ga)), ka = Math.max(1, Math.round(ia / 2.5)), la;
W(da, ja, 0, -0.5, ia, 1.0, "ELE-PONTO-LUZ");
for (la = 0; la < ka; la++) V(da, ja, (la + 0.5) * ia / ka, -0.5, (la + 0.5) * ia / ka, 0.5, "ELE-PONTO-LUZ");
}
function aa(da, ea, fa, ga, ha, ia, ja, ka, la, ma, na) {
var oa = R(ea, fa, ia);
function pa(Ea, Fa, Ga) { if (ha !== "i") return; V(da, oa, Ea - Ga * 0.72, Fa - Ga * 0.72, Ea + Ga * 0.72, Fa + Ga * 0.72, "ELE-PONTO-INT"); V(da, oa, Ea - Ga * 0.72, Fa + Ga * 0.72, Ea + Ga * 0.72, Fa - Ga * 0.72, "ELE-PONTO-INT"); }
if (ga.length === 1 && ha !== "p" && na && na.lat) {
var qa = ja ? 1 : -1, ra = ma ? 0.45 : 0, sa = (la ? la : "") + ga[0], ta = I.largTexto(sa, 1) || 1, ua = Math.min(2.0, 2.6 / ta), va = M(ua), wa = va > ua + 1e-9 ? Math.max(1.5, ta * va / 2 + 0.3) : 1.5, xa = 2.7 + wa, ya = (1.0 + wa) * qa, za = oa(xa, ya);
if (!ka) { W(da, oa, ra, -0.7, 1.0, 1.4, "ELE-PONTO-INT"); V(da, oa, ra + 1.0, 0, 1.8, 0, "ELE-PONTO-INT"); }
V(da, oa, 1.8, 0, 1.8, ya, "ELE-PONTO-INT"); V(da, oa, 1.8, ya, xa - wa, ya, "ELE-PONTO-INT"); U(da, oa, xa, ya, wa, "ELE-PONTO-INT"); pa(xa, ya, wa);
K(da, za[0], za[1], sa, va, { al: "C", meio: true });
return { c: za, r: wa, texto: sa, tam: va };
}
if (!ka) { var Aa = ma ? 0.45 : 0; W(da, oa, Aa, -0.7, 1.0, 1.4, "ELE-PONTO-INT"); V(da, oa, Aa + 1.0, 0, 2.3, 0, "ELE-PONTO-INT"); } U(da, oa, 3.8, 0, 1.45, "ELE-PONTO-INT"); pa(3.8, 0, 1.45);
if (ha === "p") X(da, oa, 3.8, 0, 1.45, O, "ELE-PONTO-INT");
if (ga.length > 1 && ha !== "p") { if (ga.length === 2) V(da, oa, 2.35, 0, 5.25, 0, "ELE-PONTO-INT"); else { V(da, oa, 3.8, 0, 3.8, -1.45, "ELE-PONTO-INT"); V(da, oa, 3.8, 0, 5.0, 0.7, "ELE-PONTO-INT"); V(da, oa, 3.8, 0, 2.6, 0.7, "ELE-PONTO-INT"); } }
var Ba = ga.length, Ca = ja ? -1 : 1, Da = Ba === 1 ? [[4.9, -(ha === "p" ? 3.5 : 2.3) * Ca]] : (Ba === 2 ? (na && na.pos2 ? na.pos2 : [[4.9, -2.1 * Ca], [4.9, 2.4 * Ca]]) : [[2.4, -2.4], [1.6, 2.2], [6.1, 0.2]]);
ga.forEach(function (Ea, Fa) {
var Ga = Da[Math.min(Fa, Da.length - 1)], Ha = (la ? la : "") + Ea;
if (Ba === 1 && na) Ga = na.dentro ? [3.8, 0] : [na.x, Ga[1]];
var Ia = oa(Ga[0], Ga[1]); K(da, Ia[0], Ia[1], Ha, M(la ? 1.25 : 1.5), { al: "C", meio: true });
});
}
function ba(da, ea, fa, ga, ha, ia) {
var ja = R(ea, fa, ga), ka = ha || 3, la = (ia || 7) / 2;
S(da, ja, [[-ka, -la], [0, -la], [0, la], [-ka, la]], true, "ELE-PONTO"); T(da, ja, [[-ka, la], [0, -la], [0, la]], Q, "ELE-PONTO");
V(da, ja, -ka - 3, 0, -ka, 0, "ELE-PONTO"); V(da, ja, 0, 0, 3, 0, "ELE-PONTO");
}
function ca(da, ea, fa, ga, ha, ia, ja) {
var ka = R(ea, fa, ha), la = 2.6, ma = 2.0 + la;
if (!ia) { var na = ja ? 0.45 : 0; W(da, ka, na, -0.75, 1.1, 1.5, "ELE-PONTO-TOM"); V(da, ka, na + 1.1, 0, 2.0, 0, "ELE-PONTO-TOM"); }
U(da, ka, ma, 0, la, "ELE-PONTO-TOM");
var oa = c(ga), pa = oa.length, qa = pa > 2 ? 0.95 : 1.2, ra = 0.35, sa = pa > 2 ? 1.7 : 2.1, ta = pa * qa + (pa - 1) * ra, ua;
for (ua = 0; ua < pa; ua++) (i[oa.charAt(ua)] || []).forEach(function (va) {
var wa = -ta / 2 + ua * (qa + ra), xa;
for (xa = 0; xa + 1 < va.length; xa++) V(da, ka, ma - (va[xa][1] - 0.5) * sa, -(wa + va[xa][0] * qa), ma - (va[xa + 1][1] - 0.5) * sa, -(wa + va[xa + 1][0] * qa), "ELE-PONTO-TOM");
});
}
return { simSinal: ca, xfm: R, plL: S, flL: T, ciL: U, lnL: V, sqL: W, discoL: X, simTomada: Y, simPontoForca: Z, simLuz: _, simFita: $, simInt: aa, simQuadro: ba };
}
var i = {
B: [[[0, 0], [0, 1], [0.7, 1], [1, 0.75], [0.7, 0.5], [0, 0.5]], [[0.7, 0.5], [1, 0.25], [0.7, 0], [0, 0]]], C: [[[1, 0.85], [0.7, 1], [0.3, 1], [0, 0.7], [0, 0.3], [0.3, 0], [0.7, 0], [1, 0.15]]],
F: [[[0, 0], [0, 1], [1, 1]], [[0, 0.5], [0.75, 0.5]]], J: [[[1, 1], [1, 0.25], [0.75, 0], [0.3, 0], [0, 0.25]]], P: [[[0, 0], [0, 1], [0.8, 1], [1, 0.75], [0.8, 0.5], [0, 0.5]]],
R: [[[0, 0], [0, 1], [0.8, 1], [1, 0.75], [0.8, 0.5], [0, 0.5]], [[0.5, 0.5], [1, 0]]], S: [[[1, 0.85], [0.7, 1], [0.3, 1], [0, 0.75], [0.3, 0.5], [0.7, 0.5], [1, 0.25], [0.7, 0], [0.3, 0], [0, 0.15]]],
T: [[[0, 1], [1, 1]], [[0.5, 1], [0.5, 0]]], U: [[[0, 1], [0, 0.25], [0.25, 0], [0.75, 0], [1, 0.25], [1, 1]]], V: [[[0, 1], [0.5, 0], [1, 1]]] };
var j = { "ele-pulsador-campainha": "CP", "ele-saida-fio": "SF", "ele-tomada-tv": "TV", "ele-tomada-rj45": "RJ", "ele-tomada-usb-c": "USB", "ele-sensor-presenca-parede": "SP" };
var k = 0.05;
var l = 0.08;
var m = { "ra-ilum-arandela": 1, "ele-lum-emergencia": 1, "ele-lum-refletor": 1, "ele-lum-balizador": 1, "ele-lum-tartaruga": 1 };
var n = { "ra-tomada": "tomada", "ra-interruptor": "interruptor", "ra-luminaria": "luminaria", "ele-quadro": "quadro", "ra-quadro-distribuicao": "quadro",
"hid-pz-ponto-forca": "forca", "ele-caixa-passagem-pvc": "passagem", "ele-caixa-passagem-parede": "passagem", "ele-condulete": "passagem", "ele-caixa-sobrepor": "passagem" };
var o = { tomada: "tomada", interruptor: "interruptor", luminaria: "luminaria", quadro: "quadro" };
function p(I, J) { return Object.prototype.hasOwnProperty.call(I, J); }
function q(I) { return p(m, c(I)); }
function r(I) { return c(I) === "ra-ilum-fita"; }
function s(I, J) { return q(I) === q(J) && r(I) === r(J); }
function t(I) {
var J = (I && I.inst) || {}, K = Number(J.Comprimento), L = Number(I && I.rotY) || 0, M = Number(I && I.x) || 0, N = Number(I && I.z) || 0;
if (!(K > 0)) K = 1; K = Math.min(50, Math.max(0.05, K));
return [[M, N], [M + Math.cos(L) * K, N - Math.sin(L) * K]];
}
function u(I, J) {
var K = c(I);
if (p(j, K)) return "sinal";
if (p(n, K)) return n[K];
if (/^(ra-ilum-|ele-lum-)/.test(K)) return "luminaria";
return p(o, c(J)) ? o[J] : "";
}
function v() {
var I = [], J = [];
function K(L, M) { I.push([L[0], L[1], M[0], M[1]]); }
return { segs: I, cheios: J,
linha: function (L, M, N, O) { K([L, M], [N, O]); },
poli: function (L, M, N) { for (var O = 0; O + 1 < L.length; O++) K(L[O], L[O + 1]); if (N && L.length > 2) K(L[L.length - 1], L[0]); },
circ: function (L, M, N) { var O = 24; for (var P = 0; P < O; P++) K([L + N * Math.cos(P * 2 * Math.PI / O), M + N * Math.sin(P * 2 * Math.PI / O)], [L + N * Math.cos((P + 1) * 2 * Math.PI / O), M + N * Math.sin((P + 1) * 2 * Math.PI / O)]); },
cheio: function (L, M) { J.push({ pts: L, branco: c(M).toLowerCase() === "#ffffff" }); },
texto: function () { return 0; }, fundo: function () {}, ponto: function () {} };
}
function w(I, J) {
var K = [];
for (var L = 0, M = I.length - 1; L < I.length; M = L++) {
var N = I[L], O = I[M];
if ((N[1] > J) !== (O[1] > J)) K.push(N[0] + (O[0] - N[0]) * (J - N[1]) / (O[1] - N[1]));
}
K.sort(function (R, S) { return R - S; });
var P = []; for (var Q = 0; Q + 1 < K.length; Q += 2) P.push([K[Q], K[Q + 1]]);
return P;
}
function x(I, J, K) {
var L = [];
I.forEach(function (M) { if (K <= M[0] || J >= M[1]) { L.push(M); return; } if (J > M[0]) L.push([M[0], J]); if (K < M[1]) L.push([K, M[1]]); });
return L;
}
function y(I) {
I.cheios.forEach(function (J, K) {
if (J.branco) return;
var L = 1e9, M = -1e9; J.pts.forEach(function (Q) { L = Math.min(L, Q[1]); M = Math.max(M, Q[1]); });
for (var N = L + l / 2; N < M; N += l) {
var O = w(J.pts, N);
for (var P = K + 1; P < I.cheios.length; P++) if (I.cheios[P].branco) w(I.cheios[P].pts, N).forEach(function (Q) { O = x(O, Q[0], Q[1]); });
O.forEach(function (Q) { if (Q[1] - Q[0] > 0.02) I.segs.push([Q[0], N, Q[1], N]); });
}
});
}
function z() {
var I = b("EleRegras", "./eleregras.js"), J = null;
try { J = I && I.criteriosObra ? I.criteriosObra() : null; } catch (K) { J = null; }
if (!J || !J.alturaBaixa) J = I && I.criterios ? I.criterios() : {};
return J;
}
function A(I, J, K, L) {
L = L || {};
var M = u(I, L.peca), N = J;
if (!M || !N || !(d(N.x0) && d(N.x1) && d(N.y0) && d(N.y1) && d(N.z0) && d(N.z1))) return null;
var O = v(), P = function () {};
var Q = h({ L: function (fa, ga, ha, ia, ja) { fa.linha(ga, ha, ia, ja); }, T: P, cm: function () { return ""; }, hPl: function (fa) { return fa; },
largTexto: function (fa, ga) { return c(fa).length * ga * 0.6; }, C_TOM: "#000000", C_INT: "#000000", C_LUZ: "#000000", C_QD: "#000000" });
var R = Number((L.inst && L.inst.Altura_montagem) != null && L.inst.Altura_montagem !== "" ? L.inst.Altura_montagem : (K && K.Altura_montagem));
var S = c(L.tipoId), T = (N.x0 + N.x1) / 2, U = (N.z0 + N.z1) / 2;
var V = -1.55, W = [0, 0];
if (M === "tomada") {
var X = /piso/.test(c(I)) || (d(R) && R < 0.1);
var Y = e(d(R) ? R : 0.3, z());
Q.simTomada(O, V, 0, Y.classe, f({ tipoId: S }), X, 0, false, true);
} else if (M === "sinal") Q.simSinal(O, V, 0, j[c(I)], 0, false, true);
else if (M === "forca") Q.simPontoForca(O, V, 0, false, 0, false, true);
else if (M === "interruptor") {
var Z = g({ tipoId: S }), _ = [], $ = Math.min(3, Math.max(1, Z.nm)), aa;
for (aa = 0; aa < $; aa++) _.push("");
Q.simInt(O, V, 0, _, Z.tipo, 0, false, false, "", true, $ === 1 && Z.tipo !== "p" ? { lat: true } : null);
} else if (M === "luminaria") {
if (r(I)) { var ba = (N.x1 - N.x0) / 2 / k; Q.simFita(O, [0, -ba], [0, ba]); W = [T, U]; }
else if (q(I)) Q.simLuz(O, V, 0, "", "", "", true, 0, true, false, true);
else { Q.simLuz(O, 0, 0, "", "", "", false, 0, true); W = [T, U]; }
} else if (M === "quadro") {
var ca = N.x1 - N.x0, da = N.z1 - N.z0;
if (!(ca > 1e-4 && da > 1e-4)) return null;
Q.simQuadro(O, N.z1 / k, 0, 0, da / k, ca / k); W = [T, 0];
} else if (M === "passagem") { O.poli([[-1.1, -1.1], [1.1, -1.1], [1.1, 1.1], [-1.1, 1.1]], "", true); W = [T, U]; }
y(O);
var ea = [];
O.segs.forEach(function (fa) { ea.push(W[0] - fa[1] * k, W[1] + fa[0] * k, W[0] - fa[3] * k, W[1] + fa[2] * k); });
return ea.length ? ea : null;
}
function B(I, J, K) {
var L = {}; Object.keys(I).forEach(function (M) { L[M] = I[M]; });
if (I.pts) L.pts = I.pts.map(function (M) { return [M[0] + J, M[1] + K]; });
if (I.c) L.c = [I.c[0] + J, I.c[1] + K];
if (I.x != null) { L.x = I.x + J; L.z = I.z + K; }
if (I.caixa) L.caixa = [I.caixa[0] + J, I.caixa[1] + K, I.caixa[2] + J, I.caixa[3] + K];
return L;
}
function C(I) {
var J = [], K, L;
if (I.pts) { L = I.pts.length; for (K = 0; K + 1 < L; K++) J.push([I.pts[K][0], I.pts[K][1], I.pts[K + 1][0], I.pts[K + 1][1]]); if ((I.fechado || I.tipo === "poligono") && L > 2) J.push([I.pts[L - 1][0], I.pts[L - 1][1], I.pts[0][0], I.pts[0][1]]); }
else if (I.c) { var M = Number(I.r) || 0; for (K = 0; K < 20; K++) J.push([I.c[0] + M * Math.cos(K * Math.PI / 10), I.c[1] + M * Math.sin(K * Math.PI / 10), I.c[0] + M * Math.cos((K + 1) * Math.PI / 10), I.c[1] + M * Math.sin((K + 1) * Math.PI / 10)]); }
return J;
}
function D(I, J, K) { if (!I) return [J, K, J, K]; if (J < I[0]) I[0] = J; if (K < I[1]) I[1] = K; if (J > I[2]) I[2] = J; if (K > I[3]) I[3] = K; return I; }
function E(I) { var J = 0.24, K = (I[0] + I[2]) / 2, L = (I[1] + I[3]) / 2, M = Math.max(J, I[2] - I[0]), N = Math.max(J, I[3] - I[1]); return [K - M / 2, L - N / 2, K + M / 2, L + N / 2]; }
function F(I, J) {
return I.famId === c(J.famId || J.peca) && I.tipoId === c(J.tipoId) && I.inst === JSON.stringify(J.inst || {}) && Math.abs(I.rotY - (Number(J.rotY) || 0)) < 1e-6 && Math.abs(I.y - (Number(J.y) || 0)) < 1e-6;
}
function G(I) {
var J = I.estado || {}, K = J.instalacoes || {}, L = {}, M = {}, N = I.itens || [], O = I.pecas || {}, P = I.poses || {};
(J.familias || []).concat(K.pecas || []).forEach(function (da) { if (da && da.id != null) L[c(da.id)] = da; });
(I.ligacoes || []).forEach(function (da) { if (da && da.pelaCaixa && da.famInst) M[c(da.pelaCaixa)] = c(da.famInst); });
(K.pecas || []).forEach(function (da) { var ea = da && /^(.+)-cx$/.exec(c(da.id)); if (ea && L[ea[1]]) M[c(da.id)] = ea[1]; });
var Q = {}, R = {};
if (I.desenhando) Object.keys(P).forEach(function (da) {
var ea = P[da], fa = L[da];
if (!fa || !F(ea, fa)) { R[da] = 1; return; }
var ga = (Number(fa.x) || 0) - ea.x, ha = (Number(fa.z) || 0) - ea.z;
if (Math.abs(ga) > 1e-6 || Math.abs(ha) > 1e-6) Q[da] = [ga, ha];
});
var S = [], T = {}, U = {}, V = {}, W = {};
N.forEach(function (da) {
var ea = da.peca;
if (ea != null && R[ea]) return;
if (ea != null && Q[ea]) da = B(da, Q[ea][0], Q[ea][1]);
S.push(da);
if (ea == null) return;
var fa = "edit:" + ea, ga = T[fa] || (T[fa] = { caixas: [], segs: [], simb: null });
if (da.tipo === "texto") { if (da.camada !== "simbolos" && da.caixa) ga.caixas.push(da.caixa.slice()); else ga.simb = D(ga.simb, da.x, da.z); }
if (da.camada !== "simbolos") return;
W[ea] = 1;
C(da).forEach(function (ha) { ga.segs.push(ha); ga.simb = D(D(ga.simb, ha[0], ha[1]), ha[2], ha[3]); });
});
Object.keys(O).forEach(function (da) { var ea = O[da]; if (!W[ea]) return; U["edit:" + da] = 1; if (da !== ea) V["edit:" + da] = "edit:" + ea; });
var X = I.linhas || [], Y = I.linhasUd || [], Z = {};
for (var _ = 0; _ < X.length && _ < Y.length; _++) {
var $ = Y[_] && Y[_].u; if (!$ || $.indexOf("edit:") !== 0 || U[$]) continue;
var aa = $.slice(5), ba = L[aa];
if (!ba || !ba.famId || !u(ba.famId)) continue;
var ca = Z[$] || (Z[$] = { caixas: [], segs: [], simb: null });
ca.segs.push([X[_][0], X[_][1], X[_][2], X[_][3]]); ca.simb = D(D(ca.simb, X[_][0], X[_][1]), X[_][2], X[_][3]);
}
Object.keys(Z).forEach(function (da) { T[da] = Z[da]; W[da.slice(5)] = 1; });
Object.keys(M).forEach(function (da) {
var ea = M[da]; ea = O[ea] || ea;
if (da === ea || !W[ea]) return;
U["edit:" + da] = 1; V["edit:" + da] = "edit:" + ea;
});
Object.keys(T).forEach(function (da) { var ea = T[da], fa = L[da.slice(5)]; if (ea.simb && !(fa && r(fa.famId))) ea.caixas.unshift(E(ea.simb)); delete ea.simb; if (!ea.caixas.length && !ea.segs.length) delete T[da]; });
return { itens: S, ocultar: U, hit: T, alias: V };
}
var H = { naVista: G, criar: h, classeAlt: e, ampDe: f, intTipo: g, tipoDe: u, ehParede: q, mesmaMontagem: s, ehFita: r, pontasFita: t, familia: A, ESC_FAM: k };
a.EleSimbolos = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
