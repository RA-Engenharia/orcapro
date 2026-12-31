/*RA:9f90ad4a0b48e00b376c70d0048e5eed:8241c5bb166cf205d69c6843c68a9ae4*/
(function (a) {
"use strict";
function b(J) {
var K = ["IFCLINEARPLACEMENT", "IFCSECTIONEDSOLIDHORIZONTAL", "IFCCURVESEGMENT"], L = J.indexOf(73), M, N;
while (L >= 0) {
if (J[L + 1] === 70 && J[L + 2] === 67 && (J[L + 3] === 76 || J[L + 3] === 83 || J[L + 3] === 67)) {
for (M = 0; M < 3; M++) {
for (N = 3; N < K[M].length && J[L + N] === K[M].charCodeAt(N); N++) {}
if (N === K[M].length) return true;
}
}
L = J.indexOf(73, L + 1);
}
return false;
}
function c(J) {
var K = new Map(), L = 0, M = J.length, N = 0, O = -1;
while (L < M) {
var P = J[L];
if (P === 32 || P === 10 || P === 13 || P === 9) { L++; continue; }
if (P === 47 && J[L + 1] === 42) { L += 2; while (L < M && !(J[L] === 42 && J[L + 1] === 47)) L++; L += 2; continue; }
var Q = L, R = false;
while (L < M) {
var S = J[L];
if (S === 39) R = !R;
else if (!R && S === 59) { L++; break; }
else if (!R && S === 47 && J[L + 1] === 42) { L += 2; while (L < M && !(J[L] === 42 && J[L + 1] === 47)) L++; L++; }
L++;
}
if (J[Q] === 35) {
var T = Q + 1, U = 0;
while (J[T] >= 48 && J[T] <= 57) { U = U * 10 + (J[T] - 48); T++; }
if (U) { K.set(U, { a: Q, z: L }); if (U > N) N = U; }
} else if (J[Q] === 69 && J[Q + 1] === 78 && J[Q + 2] === 68 && J[Q + 3] === 83) {
if (K.size) O = Q;
}
}
return { mapa: K, max: N, fimDados: O };
}
function d(J, K, L) {
var M = "", N;
for (N = K; N < L; N += 8192) M += String.fromCharCode.apply(null, J.subarray(N, Math.min(L, N + 8192)));
return M;
}
function e(J) {
var K = 0;
function L() { while (K < J.length && " \r\n\t".indexOf(J.charAt(K)) >= 0) K++; }
function M() {
L();
var N = J.charAt(K), O, P;
if (N === "(") {
K++; O = []; L();
if (J.charAt(K) === ")") { K++; return O; }
while (K < J.length) { O.push(M()); L(); if (J.charAt(K++) !== ",") break; }
return O;
}
if (N === "'") {
K++; O = "";
while (K < J.length) {
if (J.charAt(K) === "'") { if (J.charAt(K + 1) === "'") { O += "'"; K += 2; continue; } K++; break; }
O += J.charAt(K++);
}
return O;
}
if (N === "#") { P = ++K; while (/[0-9]/.test(J.charAt(K))) K++; return { r: +J.slice(P, K) }; }
if (N === "$" || N === "*") { K++; return null; }
if (N === ".") { P = K; K = J.indexOf(".", K + 1) + 1; return J.slice(P, K); }
if (/[A-Za-z]/.test(N)) { P = K; while (/[A-Za-z0-9_]/.test(J.charAt(K))) K++; var Q = J.slice(P, K).toUpperCase(); var R = M(); return { t: Q, v: R.length === 1 ? R[0] : R }; }
P = K; while (K < J.length && "+-.eE0123456789".indexOf(J.charAt(K)) >= 0) K++;
if (K === P) { K++; return null; }
return parseFloat(J.slice(P, K));
}
return M();
}
function f(J, K) {
var L = new Map();
function M(N) {
var O = N && typeof N === "object" ? N.r : N;
if (!O) return null;
if (L.has(O)) return L.get(O);
var P = K.mapa.get(O), Q = null;
if (P) {
var R = d(J, P.a, P.z), S = R.indexOf("="), T = R.indexOf("(", S);
if (S > 0 && T > 0) Q = { id: O, tipo: R.slice(S + 1, T).trim().toUpperCase(), a: e(R.slice(T)) };
}
L.set(O, Q);
return Q;
}
return M;
}
function g(J, K) { if (J && typeof J === "object") J = J.v; return typeof J === "number" && isFinite(J) ? J : (K === undefined ? NaN : K); }
function h(J, K, L) { return [J[0] + K[0] * L, J[1] + K[1] * L, J[2] + K[2] * L]; }
function i(J, K) { return [J[1] * K[2] - J[2] * K[1], J[2] * K[0] - J[0] * K[2], J[0] * K[1] - J[1] * K[0]]; }
function j(J, K) { return J[0] * K[0] + J[1] * K[1] + J[2] * K[2]; }
function k(J) { var K = Math.sqrt(j(J, J)); return K > 1e-12 ? [J[0] / K, J[1] / K, J[2] / K] : null; }
var l = [-0.9602898564975363, -0.7966664774136267, -0.525532409916329, -0.1834346424956498, 0.1834346424956498, 0.525532409916329, 0.7966664774136267, 0.9602898564975363];
var m = [0.1012285362903763, 0.2223810344533745, 0.3137066458778873, 0.362683783378362, 0.362683783378362, 0.3137066458778873, 0.2223810344533745, 0.1012285362903763];
function n(J, K, L, M) {
var N = 0, O = (L - K) / M, P, Q;
for (P = 0; P < M; P++) {
var R = K + O * (P + 0.5), S = O / 2;
for (Q = 0; Q < 8; Q++) N += m[Q] * S * J(R + S * l[Q]);
}
return N;
}
function o(J, K) { var L = J(K); if (!L || L.tipo !== "IFCCARTESIANPOINT") return null; var M = L.a[0]; return [g(M[0], 0), g(M[1], 0), g(M[2], 0)]; }
function p(J, K) { var L = J(K); if (!L || L.tipo !== "IFCDIRECTION") return null; var M = L.a[0]; return k([g(M[0], 0), g(M[1], 0), g(M[2], 0)]); }
function q(J, K) {
var L = J(K); if (!L) return null;
var M = o(J, L.a[0]); if (!M) return null;
var N = p(J, L.tipo === "IFCAXIS2PLACEMENT3D" ? L.a[2] : L.a[1]) || [1, 0, 0];
return { x: M[0], y: M[1], ang: Math.atan2(N[1], N[0]) };
}
function r(J, K, L) {
var M = J(K); if (!M) return null;
if (M.tipo === "IFCLINE") {
var N = o(J, M.a[0]), O = J(M.a[1]), P = O && p(J, O.a[0]);
if (!N || !P) return null;
var Q = Math.atan2(P[1], P[0]), R = g(O.a[1], 1);
return { porParametro: function (ca) { return ca * R; }, em: function (ca) { return [N[0] + P[0] * ca, N[1] + P[1] * ca, Q]; } };
}
if (M.tipo === "IFCCIRCLE") {
var S = q(J, M.a[0]), T = g(M.a[1]);
if (!S || !(T > 0)) return null;
return { porParametro: function (ca) { return ca * L * T; }, em: function (ca) { var da = S.ang + ca / T; return [S.x + T * Math.cos(da), S.y + T * Math.sin(da), da + Math.PI / 2]; } };
}
if (M.tipo === "IFCCLOTHOID") {
var U = q(J, M.a[0]), V = g(M.a[1]);
if (!U || !V) return null;
var W = 1 / (V * Math.abs(V)), X = function (ca) { return W * ca * ca / 2; };
return {
porParametro: null,
em: function (ca) {
var da = 1 + Math.floor(Math.abs(X(ca)) / 0.5) + Math.floor(Math.abs(ca / V));
var ea = n(function (ia) { return Math.cos(X(ia)); }, 0, ca, da), fa = n(function (ia) { return Math.sin(X(ia)); }, 0, ca, da);
var ga = Math.cos(U.ang), ha = Math.sin(U.ang);
return [U.x + ea * ga - fa * ha, U.y + ea * ha + fa * ga, U.ang + X(ca)];
}
};
}
if (M.tipo === "IFCPOLYNOMIALCURVE") {
var Y = q(J, M.a[0]) || { x: 0, y: 0, ang: 0 }, Z = M.a[1] || [0], _ = M.a[2] || [0];
var $ = function (ca, da) { var ea = 0, fa; for (fa = ca.length - 1; fa >= 0; fa--) ea = ea * da + g(ca[fa], 0); return ea; };
var aa = function (ca, da) { var ea = 0, fa; for (fa = ca.length - 1; fa >= 1; fa--) ea = ea * da + fa * g(ca[fa], 0); return ea; };
var ba = function (ca) { var da = aa(Z, ca), ea = aa(_, ca); return Math.sqrt(da * da + ea * ea); };
return {
porParametro: null,
em: function (ca) {
var da = ca / (ba(0) || 1), ea;
for (ea = 0; ea < 30; ea++) {
var fa = n(ba, 0, da, 4) - ca;
if (Math.abs(fa) < 1e-9 * (1 + Math.abs(ca))) break;
da -= fa / (ba(da) || 1);
}
var ga = $(Z, da), ha = $(_, da), ia = Math.cos(Y.ang), ja = Math.sin(Y.ang);
return [Y.x + ga * ia - ha * ja, Y.y + ga * ja + ha * ia, Y.ang + Math.atan2(aa(_, da), aa(Z, da))];
}
};
}
return null;
}
function s(J, K, L) {
var M = J(K); if (!M || M.tipo !== "IFCCURVESEGMENT") return null;
var N = q(J, M.a[1]), O = r(J, M.a[4], L);
if (!N || !O) return null;
function P(X) {
if (X && X.t === "IFCPARAMETERVALUE") return O.porParametro ? O.porParametro(g(X)) : NaN;
return g(X);
}
var Q = P(M.a[2]), R = P(M.a[3]);
if (!isFinite(Q) || !isFinite(R)) return null;
var S = R < 0 ? -1 : 1, T = O.em(Q), U = N.ang - (T[2] + (S < 0 ? Math.PI : 0));
var V = Math.cos(U), W = Math.sin(U);
return {
comp: Math.abs(R), x0: N.x,
em: function (X) {
var Y = O.em(Q + S * X), Z = Y[0] - T[0], _ = Y[1] - T[1];
return [N.x + Z * V - _ * W, N.y + Z * W + _ * V, Y[2] + (S < 0 ? Math.PI : 0) + U];
}
};
}
function t(J, K, L) {
var M = J(K); if (!M || (M.tipo !== "IFCCOMPOSITECURVE" && M.tipo !== "IFCGRADIENTCURVE")) return null;
var N = [], O = 0, P, Q = M.a[0] || [];
for (P = 0; P < Q.length; P++) {
var R = s(J, Q[P], L); if (!R) return null;
if (R.comp > 1e-9) { R.ini = O; O += R.comp; N.push(R); }
}
if (!N.length) return null;
S.comp = O;
return S;
function S(T) {
var U = 0; while (U < N.length - 1 && T > N[U].ini + N[U].comp) U++;
var V = N[U].em(T - N[U].ini);
return { x: V[0], y: V[1], z: 0, rumo: V[2], rampa: 0 };
}
}
function u(J, K, L) {
var M = [], N, O = K.a[0] || [];
for (N = 0; N < O.length; N++) {
var P = s(J, O[N], L); if (!P) return null;
if (P.comp > 1e-9) M.push(P);
}
if (!M.length) return null;
M.sort(function (Q, R) { return Q.x0 - R.x0; });
return function (Q) {
var R = 0; while (R < M.length - 1 && Q >= M[R + 1].x0) R++;
var S = M[R], T = 0, U = S.comp, V, W;
for (V = 0; V < 60; V++) { var X = (T + U) / 2; if (S.em(X)[0] < Q) T = X; else U = X; }
W = S.em((T + U) / 2);
var Y = Math.tan(W[2]);
return { z: W[1] + Y * (Q - W[0]), rampa: Y };
};
}
function v(J) {
var K = [0], L;
for (L = 1; L < J.length; L++) { var M = h(J[L], J[L - 1], -1); K.push(K[L - 1] + Math.sqrt(j(M, M))); }
return function (N) {
var O = 1; while (O < J.length - 1 && N > K[O]) O++;
var P = J[O - 1], Q = h(J[O], P, -1), R = K[O] - K[O - 1], S = R > 0 ? (N - K[O - 1]) / R : 0;
var T = Math.sqrt(Q[0] * Q[0] + Q[1] * Q[1]);
return { x: P[0] + Q[0] * S, y: P[1] + Q[1] * S, z: P[2] + Q[2] * S, rumo: Math.atan2(Q[1], Q[0]), rampa: T > 0 ? Q[2] / T : 0 };
};
}
function w(J, K, L, M) {
var N = J(K); if (!N) return null;
if (N.tipo === "IFCSEGMENTEDREFERENCECURVE") {
M.cant = true;
return w(J, N.a[2], L, M);
}
if (N.tipo === "IFCGRADIENTCURVE") {
var O = t(J, N.a[2], L), P = u(J, N, L);
if (!O || !P) return null;
var Q = function (U) { var V = O(U), W = P(U); V.z = W.z; V.rampa = W.rampa; return V; };
Q.comp = O.comp;
return Q;
}
if (N.tipo === "IFCCOMPOSITECURVE") return t(J, K, L);
if (N.tipo === "IFCPOLYLINE") {
var R = (N.a[0] || []).map(function (U) { return o(J, U); });
return R.length > 1 && R.every(Boolean) ? v(R) : null;
}
if (N.tipo === "IFCINDEXEDPOLYCURVE") {
if (N.a[1] && JSON.stringify(N.a[1]).indexOf("IFCARCINDEX") >= 0) return null;
var S = J(N.a[0]), T = S && S.a[0];
return T && T.length > 1 ? v(T.map(function (U) { return [g(U[0], 0), g(U[1], 0), g(U[2], 0)]; })) : null;
}
return null;
}
function x(J, K, L, M, N) {
var O = J(K), P = Math.cos(O.rumo), Q = Math.sin(O.rumo);
var R = k([P, Q, O.rampa]), S = [-Q, P, 0], T = k(i(R, S));
var U = [O.x, O.y, O.z];
U = h(U, S, L || 0); U = h(U, T, M || 0); U = h(U, R, N || 0);
return { o: U, x: R, y: S, z: T };
}
function y(J, K) {
var L = J.ent, M = L(K); if (!M || M.tipo !== "IFCAXIS2PLACEMENTLINEAR") return null;
var N = L(M.a[0]); if (!N || N.tipo !== "IFCPOINTBYDISTANCEEXPRESSION") return null;
var O = g(N.a[0]);
if (!isFinite(O) || (N.a[0] && N.a[0].t === "IFCPARAMETERVALUE")) return null;
var P = C(J, N.a[4]); if (!P) return null;
var Q = x(P, O, g(N.a[1], 0), g(N.a[2], 0), g(N.a[3], 0));
var R = p(L, M.a[1]), S = p(L, M.a[2]);
if (R || S) {
Q.z = R || Q.z;
var T = S || Q.x;
Q.x = k(h(T, Q.z, -j(T, Q.z))) || Q.x;
Q.y = i(Q.z, Q.x);
}
Q.s = O;
return Q;
}
function z(J, K) {
var L = J(K); if (!L) return null;
if (L.tipo === "IFCRECTANGLEPROFILEDEF") {
var M = L.a[2] ? q(J, L.a[2]) : null, N = g(L.a[3]) / 2, O = g(L.a[4]) / 2;
M = M || { x: 0, y: 0, ang: 0 };
var P = Math.cos(M.ang), Q = Math.sin(M.ang);
return [[-N, -O], [N, -O], [N, O], [-N, O]].map(function (aa) { return [M.x + aa[0] * P - aa[1] * Q, M.y + aa[0] * Q + aa[1] * P]; });
}
if (L.tipo === "IFCDERIVEDPROFILEDEF") {
var R = z(J, L.a[2]), S = J(L.a[3]);
if (!R || !S || S.tipo !== "IFCCARTESIANTRANSFORMATIONOPERATOR2D") return null;
var T = o(J, S.a[2]), U = S.a[0] ? p(J, S.a[0]) : null, V = S.a[1] ? p(J, S.a[1]) : null, W = g(S.a[3], 1);
U = U || (V ? [V[1], -V[0]] : [1, 0]);
var X = V && U[0] * V[1] - U[1] * V[0] < 0 ? -1 : 1;
return T && R.map(function (aa) { return [T[0] + W * (U[0] * aa[0] - X * U[1] * aa[1]), T[1] + W * (U[1] * aa[0] + X * U[0] * aa[1])]; });
}
if (L.tipo !== "IFCARBITRARYCLOSEDPROFILEDEF") return null;
var Y = J(L.a[2]), Z = null;
if (Y && Y.tipo === "IFCPOLYLINE") Z = (Y.a[0] || []).map(function (aa) { var ba = o(J, aa); return ba && [ba[0], ba[1]]; });
if (Y && Y.tipo === "IFCINDEXEDPOLYCURVE" && !(Y.a[1] && JSON.stringify(Y.a[1]).indexOf("IFCARCINDEX") >= 0)) {
var _ = J(Y.a[0]);
Z = _ && (_.a[0] || []).map(function (aa) { return [g(aa[0], 0), g(aa[1], 0)]; });
}
if (!Z || !Z.every(Boolean)) return null;
var $ = Z[Z.length - 1];
if (Z.length > 1 && Math.abs(Z[0][0] - $[0]) < 1e-9 && Math.abs(Z[0][1] - $[1]) < 1e-9) Z.pop();
return Z.length > 2 ? Z : null;
}
function A(J, K) {
var L = J.ent, M = (K.a[1] || []).map(function (O) { return z(L, O); });
var N = (K.a[2] || []).map(function (O) {
var P = L(O), Q = P && L(P.a[0]);
return Q && Q.tipo === "IFCPOINTBYDISTANCEEXPRESSION" ? { s: g(Q.a[0]), lat: g(Q.a[1], 0), vert: g(Q.a[2], 0) } : null;
});
return D(J, K.a[0], M, N);
}
function B(J, K) {
var L = J.ent, M = z(L, K.a[0]), N = p(L, K.a[5]), O = K.a[1] && L(K.a[1]);
if (!M || !N || Math.abs(N[2] - 1) > 1e-9) return null;
if (O) {
var P = o(L, O.a[0]), Q = O.a[1] ? p(L, O.a[1]) : [0, 0, 1], R = O.a[2] ? p(L, O.a[2]) : [1, 0, 0];
if (!P || !Q || !R || Math.abs(P[0]) + Math.abs(P[1]) + Math.abs(P[2]) > 1e-9 || Math.abs(Q[2] - 1) > 1e-9 || Math.abs(R[0] - 1) > 1e-9) return null;
}
var S = C(J, K.a[2]); if (!S) return null;
function T(X, Y) { return X === null || X === undefined ? Y : (X.t === "IFCPARAMETERVALUE" ? NaN : g(X)); }
var U = T(K.a[3], 0), V = T(K.a[4], S.comp);
if (!isFinite(U) || !isFinite(V)) return null;
var W = M.map(function (X) { return [-X[1], X[0]]; });
return D(J, K.a[2], [W, W], [{ s: U, lat: 0, vert: 0 }, { s: V, lat: 0, vert: 0 }]);
}
function C(J, K) {
var L = K && K.r;
if (!J.curvas.has(L)) J.curvas.set(L, w(J.ent, K, J.angRad, J.avisos));
return J.curvas.get(L);
}
function D(J, K, L, M) {
if (L.length < 2 || L.length !== M.length || !L.every(Boolean) || !M.every(Boolean)) return null;
var N = L[0].length;
if (!L.every(function (ga) { return ga.length === N; })) return null;
var O = C(J, K); if (!O) return null;
var P = [], Q, R, S;
for (Q = 0; Q < M.length - 1; Q++) {
var T = M[Q], U = M[Q + 1];
if (!(U.s > T.s)) return null;
var V = 0, W = O(T.s).rumo;
for (R = 1; R <= 8; R++) { var X = O(T.s + (U.s - T.s) * R / 8).rumo, Y = Math.atan2(Math.sin(X - W), Math.cos(X - W)); V += Math.abs(Y); W = X; }
var Z = Math.min(400, Math.max(25, Math.ceil(V / (Math.PI / 60))));
for (R = Q ? 1 : 0; R <= Z; R++) {
var _ = R / Z, $ = x(O, T.s + (U.s - T.s) * _, T.lat + (U.lat - T.lat) * _, T.vert + (U.vert - T.vert) * _, 0);
var aa = [];
for (S = 0; S < N; S++) {
var ba = L[Q][S][0] + (L[Q + 1][S][0] - L[Q][S][0]) * _, ca = L[Q][S][1] + (L[Q + 1][S][1] - L[Q][S][1]) * _;
aa.push(h(h($.o, $.y, ba), $.z, ca));
}
P.push(aa);
}
}
var da = 0;
for (S = 0; S < N; S++) { var ea = L[0][S], fa = L[0][(S + 1) % N]; da += ea[0] * fa[1] - fa[0] * ea[1]; }
return { aneis: P, horario: da < 0 };
}
function E(J) {
if (Math.abs(J) < 1e-12) return "0.";
var K = String(+J.toPrecision(15)), L = "";
var M = K.indexOf("e");
if (M >= 0) { L = "E" + K.slice(M + 1); K = K.slice(0, M); }
return (K.indexOf(".") < 0 ? K + "." : K) + L;
}
var F = { IFCFIXEDREFERENCESWEPTAREASOLID: 2, IFCDIRECTRIXDERIVEDREFERENCESWEPTAREASOLID: 2, IFCSURFACECURVESWEPTAREASOLID: 2,
IFCSWEPTDISKSOLID: 0, IFCSWEPTDISKSOLIDPOLYGONAL: 0, IFCSECTIONEDSURFACE: 0 };
function G(J) {
var K = { dados: J, posicoes: 0, solidos: 0, pendentes: 0, cant: false };
var L = J instanceof Uint8Array ? J : new Uint8Array(J);
if (!b(L)) return K;
var M = c(L), N = f(L, M), O = M.max, P = [], Q = [], R = {};
if (M.fimDados < 0) return K;
var S = [], T = [], U = [], V = [];
M.mapa.forEach(function (ga, ha) {
var ia = d(L, ga.a, Math.min(ga.z, ga.a + 80)).toUpperCase(), ja = /=\s*([A-Z0-9_]+)\s*\(/.exec(ia);
if (!ja) return;
if (ja[1] === "IFCLINEARPLACEMENT" || ja[1] === "IFCSECTIONEDSOLIDHORIZONTAL") S.push(ha);
else if (F[ja[1]] !== undefined) T.push(ha);
else if (ja[1] === "IFCSHAPEREPRESENTATION") U.push(ha);
else if (ja[1] === "IFCCONVERSIONBASEDUNIT") V.push(ha);
});
T.forEach(function (ga) {
var ha = N(ga), ia = ha && ha.a[F[ha.tipo]] && N(ha.a[F[ha.tipo]]);
if (ia && (/^IFC(GRADIENT|SEGMENTEDREFERENCE)CURVE$/.test(ia.tipo) || (ia.tipo === "IFCCOMPOSITECURVE" && ia.a[0] && ia.a[0][0] && (N(ia.a[0][0]) || {}).tipo === "IFCCURVESEGMENT"))) S.push(ga);
});
var W = 1;
V.forEach(function (ga) { var ha = N(ga); if (ha && ha.a[1] === ".PLANEANGLEUNIT.") W = Math.PI / 180; });
var X = { ent: N, curvas: new Map(), angRad: W, avisos: K };
function Y(ga) { var ha = ++O; P.push("#" + ha + "=" + ga + ";\n"); return "#" + ha; }
function Z(ga) { return Y("IFCCARTESIANPOINT((" + E(ga[0]) + "," + E(ga[1]) + "," + E(ga[2]) + "))"); }
function _(ga) { return Y("IFCDIRECTION((" + E(ga[0]) + "," + E(ga[1]) + "," + E(ga[2]) + "))"); }
function $(ga, ha) { var ia = M.mapa.get(ga); Q.push({ a: ia.a, z: ia.z, txt: "#" + ga + "=" + ha + ";" }); R[ga] = true; }
S.forEach(function (ga) {
var ha = N(ga); if (!ha) return;
try {
if (ha.tipo === "IFCLINEARPLACEMENT") {
var ia = ha.a[0] && ha.a[0].r ? "#" + ha.a[0].r : "$", ja;
if (ha.a[2] && ha.a[2].r && N(ha.a[2])) ja = "#" + ha.a[2].r;
else {
var ka = y(X, ha.a[1]);
if (!ka) { K.pendentes++; return; }
ja = Y("IFCAXIS2PLACEMENT3D(" + Z(ka.o) + "," + _(ka.z) + "," + _(ka.x) + ")");
}
$(ga, "IFCLOCALPLACEMENT(" + ia + "," + ja + ")");
K.posicoes++;
} else {
var la = ha.tipo === "IFCSECTIONEDSOLIDHORIZONTAL" ? A(X, ha) : (ha.tipo === "IFCFIXEDREFERENCESWEPTAREASOLID" ? B(X, ha) : null);
if (!la) { K.pendentes++; return; }
var ma = la.aneis.map(function (ta) { return ta.map(Z); }), na = [], oa, pa, qa = ma[0].length;
var ra = function (ta) {
if (la.horario) ta = ta.slice().reverse();
na.push(Y("IFCFACE((" + Y("IFCFACEOUTERBOUND(" + Y("IFCPOLYLOOP((" + ta.join(",") + "))") + ",.T.)") + "))"));
};
ra(ma[0].slice().reverse());
ra(ma[ma.length - 1]);
for (oa = 0; oa < ma.length - 1; oa++) {
for (pa = 0; pa < qa; pa++) {
var sa = (pa + 1) % qa;
ra([ma[oa][pa], ma[oa][sa], ma[oa + 1][sa]]);
ra([ma[oa][pa], ma[oa + 1][sa], ma[oa + 1][pa]]);
}
}
$(ga, "IFCFACETEDBREP(" + Y("IFCCLOSEDSHELL((" + na.join(",") + "))") + ")");
K.solidos++;
}
} catch (ta) { K.pendentes++; }
});
if (!Q.length) return K;
U.forEach(function (ga) {
var ha = N(ga); if (!ha) return;
var ia = ha.a[3] || [];
if (!ia.length || !ia.every(function (la) { var ma = la && N(la); return ma && R[ma.id]; })) return;
var ja = M.mapa.get(ga), ka = d(L, ja.a, ja.z);
Q.push({ a: ja.a, z: ja.z, txt: ka.replace(/'AdvancedSweptSolid'|'SweptSolid'|'SolidModel'/, "'Brep'") });
});
Q.push({ a: M.fimDados, z: M.fimDados, txt: P.join("") });
Q.sort(function (ga, ha) { return ga.a - ha.a; });
var aa = [], ba = 0, ca = 0;
Q.forEach(function (ga) {
var ha = new Uint8Array(ga.txt.length), ia;
for (ia = 0; ia < ga.txt.length; ia++) ha[ia] = ga.txt.charCodeAt(ia) & 255;
var ja = L.subarray(ca, ga.a);
aa.push(ja, ha); ba += ja.length + ha.length; ca = ga.z;
});
var da = L.subarray(ca); aa.push(da); ba += da.length;
var ea = new Uint8Array(ba), fa = 0;
aa.forEach(function (ga) { ea.set(ga, fa); fa += ga.length; });
K.dados = ea;
return K;
}
function H(J) {
if (!J) return "";
var K = [];
if (J.pendentes) K.push("Este IFC 4.3 tem " + J.pendentes + (J.pendentes > 1 ? " itens posicionados" : " item posicionado") +
" ao longo do eixo da via que o visualizador não sabe calcular: " + (J.pendentes > 1 ? "eles podem" : "ele pode") +
" aparecer fora do lugar ou com a forma errada. Não meça nem confira interferência " + (J.pendentes > 1 ? "neles." : "nele."));
if (J.cant) K.push("A superelevação da ferrovia não é aplicada: a inclinação lateral e até alguns centímetros de altura das peças do eixo ficam diferentes do projeto.");
return K.join(" ");
}
var I = { resolver: G, aviso: H, curvaDoEixo: w, indexar: c, leitor: f };
a.IfcLinear = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
