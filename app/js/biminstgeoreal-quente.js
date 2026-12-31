/*RA:3a709af4f8a874aac8e9f085ce7aa4f9:0e043f319de8541817bd94a78ff1a6f3*/
(function (a) {
"use strict";
function b(O, P) {
if (a[O]) return a[O];
if (typeof require === "function") { try { return require(P); } catch (Q) { } }
return null;
}
var c = 0.001;
function d(O) { O = Number(O); return isFinite(O) ? O : 0; }
function e(O, P) { return [O[0] + P[0], O[1] + P[1], O[2] + P[2]]; }
function f(O, P) { return [O[0] * P, O[1] * P, O[2] * P]; }
function g(O) { var P = Math.sqrt(O[0] * O[0] + O[1] * O[1] + O[2] * O[2]); return P > 1e-12 ? f(O, 1 / P) : [0, 0, 0]; }
function h(O) { return Array.isArray(O) ? O : [d(O.x), d(O.y), d(O.z)]; }
var i = { "1/2": [20.955, 1.814], "3/4": [26.441, 1.814], "1": [33.249, 2.309], "1 1/4": [41.910, 2.309], "1 1/2": [47.803, 2.309], "2": [59.614, 2.309],
"2 1/2": [75.184, 2.309], "3": [87.884, 2.309], "4": [113.030, 2.309] };
function j(O) { return String(O || "").replace(/[”"″]/g, "").replace(/\./g, " ").replace(/\s+/g, " ").trim(); }
function k(O, P, Q, R, S, T) {
var U = ((((O.dados ? O.dados() : {}).conexoes || {})[P] || {})[Q]) || {};
var V = String(R) + "x" + (Q === "bucha" ? String(S) : j(T));
var W = Object.keys(U).filter(function (X) { return j(X).replace(/ /g, "") === V.replace(/ /g, ""); })[0];
return W && U[W].det ? { v: U[W], k: W } : null;
}
function l(O, P, Q, R, S, T, U) {
var V = S.concat(T.slice().reverse()).map(function (W) { return [W[0] * c, W[1] * c]; });
O.varrer(P, O.reta(Q, R), V, U, true);
}
function m(O, P, Q, R, S, T, U) { var V = new O.Malha(); l(O, V, Q, R, S, T, U); return { papel: P, malha: V }; }
function n(O, P, Q, R, S) { return { trecho: null, lado: 0, dir: O, recuo: (P - Q) * c, z: P * c, pb: Q * c, dn: R, ramal: !!S }; }
function o(O, P, Q, R, S, T, U) {
var V = i[j(R)]; if (!V) return null;
var W = V[1], X = V[0] / 2, Y = X - 0.640327 * W, Z = X + 1.6, _ = [[0.3, X + 0.2]];
for (var $ = 0; 0.8 + $ * W / 2 < S - 0.4; $++) _.push([0.8 + $ * W / 2, $ % 2 ? X : Y]);
_.push([S, Y]);
return m(O, U || "latao", P, Q, [[0.3, Z - 0.3], [0.6, Z], [S, Z]], _, T);
}
function p(O, P, Q, R, S, T, U, V) {
var W = P.espiga / 2, X = P.boca / 2, Y = X - Math.min(2.2, Math.max(1, W - X)), Z = f(R, Q / 2 * c), _ = f(R, -1), $;
if (P.aro) $ = [[0, P.aro / 2 - 0.6], [0.6, P.aro / 2], [Math.min(4, Q * 0.12), P.aro / 2], [Math.min(4, Q * 0.12) + 0.8, W], [Q - 0.8, W], [Q, W - 0.8]];
else if (P.colar) $ = P.colar > P.espiga ? [[0, P.colar / 2 - 0.6], [0.6, P.colar / 2], [P.prof, P.colar / 2], [P.prof + 1.5, W], [Q - 0.8, W], [Q, W - 0.8]]
: [[0, P.colar / 2 - 0.6], [0.6, P.colar / 2], [Math.max(1, Q - P.prof - 2), P.colar / 2], [Math.max(2, Q - P.prof - 1), W], [Q - 0.8, W], [Q, W - 0.8]];
else $ = [[0, W - 0.8], [0.8, W], [Q - 0.8, W], [Q, W - 0.8]];
var aa = [[0, X + 0.4], [0.4, X], [P.prof, X], [P.prof, Y], [Q, Y]];
return { partes: [m(O, "corpo", Z, _, $, aa, V)], portas: [n(R, Q / 2, P.prof, S, false), n(f(R, -1), Q / 2, 0, T, false)] };
}
function q(O, P, Q, R, S, T) {
var U = P.L, V = P.odBolsa / 2, W = P.odRosca / 2, X = P.boca / 2, Y = Math.min(P.profRosca, U - P.prof - 1.5);
var Z = i[j(Q)]; if (!Z || !(Y > 4)) return null;
var _ = U - Y - Math.min(5, (U - Y) * 0.25);
var $ = f(R, U / 2 * c), aa = f(R, -1), ba = Z[0] / 2 + 1.55, ca = Math.min(X - 1.2, Z[0] / 2 - 1.5);
var da = [[0, V - 0.6], [0.6, V], [_, V], [_ + Math.max(1.5, (W - V) * 0.7), W], [U - 0.8, W], [U, W - 0.8]];
var ea = [[0, X + 0.4], [0.4, X], [P.prof, X], [P.prof, ca], [U - Y, ca], [U - Y, ba], [U, ba]];
var fa = [m(O, "corpo", $, aa, da, ea, T)], ga = o(O, f(R, -U / 2 * c), R, Q, Y, T);
if (ga) fa.push(ga);
return { partes: fa, portas: [n(R, U / 2, P.prof, S, false)] };
}
function r(O, P, Q, R, S, T, U, V) {
var W = P.L, X = P.odBolsa / 2, Y = P.boca / 2, Z = P.odRosca / 2, _ = P.alt - X, $ = i[j(Q)];
if (!$ || !(_ > X + 4)) return null;
var aa = Math.min(16.5, _ - X - 1), ba = Math.min(Y - 1.2, $[0] / 2 - 1.5), ca = $[0] / 2 + 1.55;
var da = f(R, W / 2 * c), ea = f(R, -1);
var fa = [[0, X - 0.6], [0.6, X], [W - 0.6, X], [W, X - 0.6]];
var ga = [[0, Y + 0.4], [0.4, Y], [P.prof, Y], [P.prof, Y - 1.5], [W - P.prof, Y - 1.5], [W - P.prof, Y], [W - 0.4, Y], [W, Y + 0.4]];
var ha = [m(O, "corpo", da, ea, fa, ga, V)];
var ia = Math.min(X, Z);
ha.push(m(O, "corpo", f(T, (Y - 1) * c), T, [[0, ia], [_ - aa - 2 - (Y - 1), ia], [_ - aa - (Y - 1), Z], [_ - 0.8 - (Y - 1), Z], [_ - (Y - 1), Z - 0.8]],
[[0, ba], [_ - aa - (Y - 1), ba], [_ - aa - (Y - 1), ca], [_ - (Y - 1), ca]], V));
var ja = o(O, f(T, _ * c), f(T, -1), Q, aa, V); if (ja) ha.push(ja);
return { partes: ha, portas: [n(R, W / 2, P.prof, U, false), n(S, W / 2, P.prof, U, false)] };
}
function s(O, P, Q, R, S) {
var T = P.L, U = P.colarOd / 2, V = P.corpo / 2, W = P.colarL, X = P.boca / 2, Y = f(Q, T / 2 * c), Z = f(Q, -1);
var _ = [[0, U - 0.8], [0.8, U], [W, U], [W + 1.5, V], [T - W - 1.5, V], [T - W, U], [T - 0.8, U], [T, U - 0.8]];
var $ = Math.max(1.5, (V - X) * 0.5), aa = [[0, X + 1], [2, X + 1], [2, X + $], [6, X + $], [6, X], [T - 6, X], [T - 6, X + $], [T - 2, X + $], [T - 2, X + 1], [T, X + 1]];
var ba = [m(O, "corpo", Y, Z, _, aa, S)];
[[Y, Z], [f(Q, -T / 2 * c), Q]].forEach(function (ca) { ba.push(m(O, "anel", ca[0], ca[1], [[1.6, X + $], [5.6, X + $]], [[1.6, X + 0.2], [5.6, X + 0.2]], S)); });
return { partes: ba };
}
function t(O) { var P = Math.abs(O[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]; var Q = P[0] * O[0] + P[1] * O[1] + P[2] * O[2]; return g(e(P, f(O, -Q))); }
function u(O, P) { return [O[1] * P[2] - O[2] * P[1], O[2] * P[0] - O[0] * P[2], O[0] * P[1] - O[1] * P[0]]; }
function v(O, P, Q) { return e(O, f(P, Q * c)); }
function w(O, P, Q, R, S, T, U, V, W, X) {
var Y = X == null ? 0.8 : X;
return m(O, P, Q, R, [[S, U - Y], [S + Y, U], [T - Y, U], [T, U - Y]], [[S, Math.max(0.05, V)], [T, Math.max(0.05, V)]], W);
}
function x(O, P, Q, R, S, T, U, V) {
return m(O, "corpo", P, Q, [[0, R - 0.7], [0.7, R], [U, R]], [[0, S + 0.4], [0.4, S], [Math.min(T, U - 0.2), S], [Math.min(T, U - 0.2), S - 2], [U, S - 2]], V);
}
function y(O, P, Q, R, S) {
var T = [], U, V;
for (U = 1; U < 12; U++) { V = Math.PI * U / 12; T.push([-R * Math.cos(V), R * Math.sin(V)]); }
return m(O, "corpo", P, Q, T, [[T[0][0], 0.05], [T[10][0], 0.05]], S);
}
function z(O, P, Q, R, S, T, U, V) {
var W = t(R), X = u(R, W), Y, Z, _;
for (Y = 0; Y < V; Y++) {
Z = 2 * Math.PI * Y / V; _ = e(f(W, Math.cos(Z) * U), f(X, Math.sin(Z) * U));
P.push(w(O, "corpo", e(Q, f(_, c)), R, S, T, 1.4, 0, 8, 0.5));
}
}
function A(O, P, Q, R, S, T, U, V) { return w(O, P || "cromado", Q, R, S, T, U, V, 6, 1.2); }
function B(O, P, Q, R, S, T) {
var U = i[j(R)]; if (!U) return null;
var V = U[1], W = U[0] / 2, X = W - 0.640327 * V, Y = [[0, X - 0.8]], Z;
for (Z = 1; Z * V / 2 < S - 0.4; Z++) Y.push([Z * V / 2, Z % 2 ? W : X]);
Y.push([S, X]);
return m(O, "cromado", P, Q, Y, [[0, X - 2.2], [S, X - 2.2]], T);
}
function C(O, P, Q, R, S, T, U, V, W, X, Y) {
var Z = i[j(W)]; if (!Z) return false;
var _ = Z[0] / 2 + 1.55, $ = Math.max(6, Math.min(15, T - S - 1)), aa = T - Math.max(8, (T - S) * 0.65);
V = Math.max(V, _ + 2);
P.push(w(O, "corpo", Q, R, 0, aa + 1, U, Z[0] / 2 - 1.5, X));
P.push(w(O, "corpo", Q, R, aa, T, V, _, X, 1.5));
z(O, P, Q, R, aa + 1.5, T - 1.5, V - 0.2, 6);
if (Y) { P.push(w(O, "cromado", Q, R, T - 0.3, T + 2, _, Z[0] / 2 - 2.5, X)); P.push(B(O, v(Q, R, T + 2 + Y), f(R, -1), W, Y, X)); }
else P.push(o(O, v(Q, R, T), f(R, -1), W, $, X, "cromado"));
return true;
}
var D = {};
D.trans_f = function (O, P, Q, R, S) {
var T = R[0], U = f(T, -1), V = P.L / 2, W = P.odBolsa / 2, X = Math.max(P.od / 2, W), Y = P.boca / 2, Z = i[j(Q.rosca)];
if (!Z) return null;
var _ = f(T, V * c), $ = Z[0] / 2 + 1.55, aa = Math.min(P.rosca, P.L - P.prof - 2), ba = Math.max(P.prof - 2, P.L - aa - 8), ca = [];
ca.push(x(O, _, U, W, Y, P.prof, ba + 1, S));
ca.push(m(O, "corpo", _, U, [[ba, W], [ba + 2, X], [P.L - 1.5, X], [P.L, X - 1.5]], [[ba, Z[0] / 2 - 1.5], [P.L - aa, Z[0] / 2 - 1.5], [P.L - aa, $], [P.L, $]], S));
z(O, ca, _, U, ba + 3, P.L - 3, X - 0.2, 6);
ca.push(o(O, f(U, V * c), T, Q.rosca, aa, S, "cromado"));
return { partes: ca, portas: [n(T, V, P.prof, Q.dn, false)] };
};
D.trans_m = function (O, P, Q, R, S) {
var T = R[0], U = f(T, -1), V = P.L / 2, W = P.odBolsa / 2, X = W * 1.32, Y = P.boca / 2, Z = i[j(Q.rosca)];
if (!Z) return null;
var _ = P.L - P.rosca, $ = Math.max(P.prof - 1, _ * 0.45), aa = f(T, V * c), ba = [], ca = Math.max(3, Math.min(P.furo / 2, Z[0] / 2 - 2.5));
ba.push(x(O, aa, U, W, Y, P.prof, $ + 1, S));
ba.push(m(O, "corpo", aa, U, [[$, W], [$ + 2, X], [_ - 3.5, X], [_ - 2, W * 0.9]], [[$, ca], [_ - 2, ca]], S));
z(O, ba, aa, U, $ + 3, _ - 5, X - 0.2, 6);
ba.push(w(O, "cromado", aa, U, _ - 2.5, _ + 0.5, Z[0] / 2 + 1, ca, S));
ba.push(B(O, f(U, V * c), T, Q.rosca, P.rosca - 0.5, S));
return { partes: ba, portas: [n(T, V, P.prof, Q.dn, false)] };
};
D.drywall = function (O, P, Q, R, S) {
var T = R[0], U = f(T, -1), V = P.L / 2, W = P.od / 2, X = P.ponta / 2, Y = i[j(Q.rosca)];
if (!Y) return null;
var Z = f(T, V * c), _ = Math.min(P.L * 0.55, P.rosca + 10), $ = P.L - _, aa = [], ba = Y[0] / 2 + 1.55, ca = t(T);
aa.push(w(O, "corpo", Z, U, 0, $ + 0.5, X, P.furo / 2, S));
aa.push(w(O, "corpo", Z, U, $, P.L, W, ba, S, 1.2));
aa.push(o(O, f(U, V * c), T, Q.rosca, P.rosca, S, "cromado"));
aa.push(w(O, "corpo", Z, U, $, $ + 4.5, W * 1.45, X, S, 1));
aa.push(w(O, "corpo", e(Z, f(ca, -W * 1.35 * c)), U, $, P.L, 4, 0, 4, 0.5));
return { partes: aa, portas: [n(T, V, 0, Q.dn, false)] };
};
D.porca_f = function (O, P, Q, R, S) {
var T = R[0], U = f(T, -1), V = P.L / 2, W = P.odBolsa / 2, X = P.od / 2, Y = P.boca / 2, Z = i[j(Q.rosca)];
if (!Z) return null;
var _ = f(T, V * c), $ = P.prof + 1, aa = Math.min(P.rosca + 8, (P.L - P.corpo) * 0.75), ba = Z[0] / 2, ca = [];
ca.push(x(O, _, U, W, Y, P.prof, $ + 1, S));
ca.push(w(O, "corpo", _, U, $, P.corpo, X, Y - 3, S, 1.5));
z(O, ca, _, U, $ + 2, P.corpo - 2, X - 0.2, 6);
ca.push(w(O, "cromado", _, U, P.corpo - 0.5, P.L - aa + 0.5, Math.min(X * 0.62, ba + 3), ba - 3, S));
ca.push(A(O, "cromado", _, U, P.L - aa, P.L - aa * 0.35, Math.min(X * 0.95, ba + 8), ba));
ca.push(w(O, "cromado", _, U, P.L - aa * 0.4, P.L, ba + 3, ba, S));
return { partes: ca, portas: [n(T, V, P.prof, Q.dn, false)] };
};
D.joelho_f = function (O, P, Q, R, S, T) {
var U = R[0], V = R[1], W = P.od / 2, X = P.boca / 2, Y = [];
if (!V) return null;
Y.push(x(O, f(U, P.face * c), f(U, -1), W, X, P.prof, P.face, S));
Y.push(y(O, [0, 0, 0], U, W, S));
if (!C(O, Y, [0, 0, 0], V, W * 0.6, P.rosca, W, W * 1.28, Q.rosca, S, T ? 14 : 0)) return null;
return { partes: Y, portas: [n(U, P.face, P.prof, Q.dn, false)] };
};
D.joelho_m = function (O, P, Q, R, S) { return D.joelho_f(O, P, Q, R, S, true); };
D.joelho_porca = function (O, P, Q, R, S) {
var T = R[0], U = R[1], V = P.odBolsa / 2, W = P.boca / 2, X = i[j(Q.rosca)], Y = [];
if (!U || !X) return null;
var Z = P.larg - V, _ = P.alt - V, $ = X[0] / 2, aa = 14, ba = Math.max(V + 6, _ - aa - 7);
if (!(Z > V * 0.6 && _ - aa > ba)) return null;
Y.push(x(O, f(T, Z * c), f(T, -1), V, W, P.prof, Z, S));
Y.push(y(O, [0, 0, 0], T, V, S));
Y.push(w(O, "corpo", [0, 0, 0], U, 0, V + 2, V, W - 3, S, 0.3));
Y.push(w(O, "corpo", [0, 0, 0], U, V, ba, V * 1.2, W - 3, S, 1.5));
z(O, Y, [0, 0, 0], U, V + 2, ba - 2, V * 1.2 - 0.2, 6);
Y.push(w(O, "cromado", [0, 0, 0], U, ba - 0.5, _ - aa + 0.5, Math.min(V * 0.75, $ + 3), $ - 3, S));
Y.push(A(O, "cromado", [0, 0, 0], U, _ - aa, _ - aa * 0.35, Math.max(V * 1.05, $ + 4), $));
Y.push(w(O, "cromado", [0, 0, 0], U, _ - aa * 0.4, _, $ + 3, $, S));
return { partes: Y, portas: [n(T, Z, P.prof, Q.dn, false)] };
};
D.misto90 = function (O, P, Q, R, S) {
var T = R[0], U = R[1], V = P.od / 2, W = P.boca / 2, X = P.dePonta / 2, Y = [];
if (!U) return null;
var Z = Math.max(V * 0.9, P.ponta - P.prof - 1);
Y.push(x(O, f(T, P.face * c), f(T, -1), V, W, P.prof, P.face, S));
Y.push(y(O, [0, 0, 0], T, V, S));
Y.push(w(O, "corpo", [0, 0, 0], U, 0, Z, V, X * 0.66, S, 0.6));
Y.push(w(O, "corpo", [0, 0, 0], U, Z - 0.5, P.ponta, X, X * 0.66, S));
return { partes: Y, portas: [n(T, P.face, P.prof, Q.dn, false), n(U, P.ponta, 0, Q.dn, false)] };
};
D.misto45 = function (O, P, Q, R, S) {
var T = P.face; if (!(T > 0)) return null;
var U = R[0], V = R[1], W = P.od / 2, X = P.boca / 2, Y = P.dePonta / 2, Z = [];
if (!V) return null;
var _ = Math.max(W * 0.55, T - P.prof + 2), $ = _ + P.ponta;
Z.push(x(O, f(U, T * c), f(U, -1), W, X, P.prof, T, S));
Z.push(y(O, [0, 0, 0], U, W, S));
Z.push(w(O, "corpo", [0, 0, 0], V, 0, _, W, Y * 0.66, S, 0.6));
Z.push(w(O, "corpo", [0, 0, 0], V, _ - 0.5, $, Y, Y * 0.66, S));
return { partes: Z, portas: [n(U, T, P.prof, Q.dn, false), n(V, $, 0, Q.dn, false)] };
};
function E(O, P, Q, R, S, T) {
var U = R[0], V = R[1], W = R[2], X = P.L / 2, Y = P.od / 2, Z = P.boca / 2, _ = [];
if (!W) return null;
var $ = Y + Math.max(10, P.odSaida * 0.32);
_.push(x(O, f(U, X * c), f(U, -1), Y, Z, P.prof, X + 0.3, S));
_.push(x(O, f(V, X * c), f(V, -1), Y, Z, P.prof, X + 0.3, S));
if (!C(O, _, [0, 0, 0], W, Z, $, Math.min(Y, P.odSaida / 2) * 0.92, P.odSaida / 2, Q.rosca, S, T ? 14 : 0)) return null;
return { partes: _, portas: [n(U, X, P.prof, Q.dn, false), n(V, X, P.prof, Q.dn, false)], zr: X, zb: $ };
}
D.te_f = function (O, P, Q, R, S) { return E(O, P, Q, R, S, false); };
D.te_m = function (O, P, Q, R, S) { return E(O, P, Q, R, S, true); };
D.te_red = function (O, P, Q, R, S) {
var T = R[0], U = R[1], V = R[2], W = P.L / 2, X = P.od / 2, Y = P.boca / 2, Z = P.odRam / 2, _ = [];
if (!V) return null;
_.push(x(O, f(T, W * c), f(T, -1), X, Y, P.prof, W + 0.3, S));
_.push(x(O, f(U, W * c), f(U, -1), X, Y, P.prof, W + 0.3, S));
_.push(x(O, f(V, P.zb * c), f(V, -1), Z, P.bocaRam / 2, P.profRam, P.zb - Y + 1, S));
return { partes: _, portas: [n(T, W, P.prof, Q.dn, false), n(U, W, P.prof, Q.dn, false), n(V, P.zb, P.profRam, Q.dn2, true)], zr: W, zb: P.zb };
};
function F(O, P, Q, R, S, T) {
var U = R[0], V = f(U, -1), W = P.L / 2, X = P.odBolsa / 2, Y = P.odPorca / 2, Z = P.boca / 2, _ = f(U, W * c), $ = [];
var aa = P.saliencia, ba = aa + P.porca;
$.push(x(O, _, V, X, Z, P.prof, aa + 2, S));
$.push(w(O, "corpo", _, V, aa, ba, Y, Z - 2, S, 2.5));
z(O, $, _, V, aa + 2.5, ba - 2.5, Y - 0.2, 8);
$.push(w(O, "anel", _, V, ba - 1, ba + 0.8, X * 1.12, Z - 2, S, 0.2));
if (T && i[j(Q.rosca)]) {
var ca = i[j(Q.rosca)][0] / 2 + 1.55;
$.push(w(O, "corpo", _, V, ba + 0.8, P.L, Math.max(X, ca + 2.5), ca, S, 1));
$.push(o(O, f(V, W * c), U, Q.rosca, Math.max(6, P.L - ba - 1), S, "cromado"));
return { partes: $, portas: [n(U, W, P.prof, Q.dn, false)] };
}
$.push(x(O, f(V, W * c), U, X, Z, P.prof, P.L - ba, S));
return { partes: $, portas: [n(U, W, P.prof, Q.dn, false), n(V, W, P.prof, Q.dn, false)] };
}
D.uniao = function (O, P, Q, R, S) { return F(O, P, Q, R, S, false); };
D.uniao_mista = function (O, P, Q, R, S) { return F(O, P, Q, R, S, true); };
function G(O, P, Q, R, S, T) {
var U = R[0], V = f(U, -1), W = P.L / 2, X = P.odBolsa / 2, Y = P.odFlange / 2, Z = P.boca / 2, _ = f(U, W * c), $ = [];
var aa = Math.max(8, Math.min(16, P.L * 0.14)), ba = Math.max(aa + 2, P.face), ca = P.L - ba, da = P.odFlange > 150 ? 8 : 4;
$.push(x(O, _, V, X, Z, P.prof || P.face, W + 0.3, S));
if (T && i[j(Q.rosca)]) {
var ea = i[j(Q.rosca)][0] / 2 + 1.55;
$.push(w(O, "cromado", _, V, W, P.L, Math.max(X * 0.92, ea + 3), ea, S, 1));
$.push(o(O, f(V, W * c), U, Q.rosca, Math.min(P.face, W - 2), S, "cromado"));
} else $.push(x(O, f(V, W * c), U, X, Z, P.prof || P.face, W + 0.3, S));
$.push(w(O, "anel", _, V, W - 2.5, W + 2.5, X * 1.08, Z - 2, S, 0.5));
[ba - aa, ca].forEach(function (oa) { $.push(w(O, T ? "cromado" : "grelha", _, V, oa, oa + aa, Y, X * 0.98, S, 1.5)); });
var fa = t(U), ga = u(U, fa), ha = (X + Y) / 2, ia = aa * 0.34, ja, ka, la, ma;
for (ja = 0; ja < da; ja++) {
ka = 2 * Math.PI * (ja + 0.5) / da; la = e(f(fa, Math.cos(ka) * ha), f(ga, Math.sin(ka) * ha)); ma = e(_, f(la, c));
$.push(w(O, "porca", ma, V, ba - aa - 9, ca + aa + 9, ia, 0, 10, 0.6));
$.push(A(O, "porca", ma, V, ba - aa - 5.5, ba - aa, ia * 1.8, 0));
$.push(A(O, "porca", ma, V, ca + aa, ca + aa + 5.5, ia * 1.8, 0));
}
var na = [n(U, W, P.prof || P.face, Q.dn, false)];
if (!T) na.push(n(V, W, P.prof || P.face, Q.dn, false));
return { partes: $, portas: na };
}
D.flange = function (O, P, Q, R, S) { return G(O, P, Q, R, S, false); };
D.flange_mista = function (O, P, Q, R, S) { return G(O, P, Q, R, S, true); };
D.sela = function (O, P, Q, R, S) {
var T = R[0], U = f(T, -1), V = P.od / 2, W = P.boca / 2, X = P.odSela / 2, Y = P.odFuro / 2, Z = Q.dn / 2, _ = P.alt;
var $ = f(T, (Z + _ * 0.85) * c), aa = _ * 0.55, ba = [];
ba.push(x(O, $, U, V, W, P.prof, _ - aa + 0.5, S));
var ca = m(O, "corpo", $, U, [[_ - aa, X - 1], [_ - aa + 1, X], [_, X]], [[_ - aa, W - 2], [_ - 0.5, W - 2], [_ - 0.5, Y], [_, Y]], S < 24 ? 24 : S);
var da = t(T), ea = ca.malha.pos, fa, ga, ha, ia;
for (fa = 0; fa + 2 < ea.length; fa += 3) {
ha = ($[0] - ea[fa]) * T[0] + ($[1] - ea[fa + 1]) * T[1] + ($[2] - ea[fa + 2]) * T[2];
if (ha / c < _ - aa / 2) continue;
ga = Math.min(Z * 0.98, Math.abs(ea[fa] * da[0] + ea[fa + 1] * da[1] + ea[fa + 2] * da[2]) / c);
ia = (Z - Math.sqrt(Z * Z - ga * ga)) * c;
ea[fa] += U[0] * ia; ea[fa + 1] += U[1] * ia; ea[fa + 2] += U[2] * ia;
}
ba.push(ca);
return { partes: ba, portas: [n(T, Z + _ * 0.85, P.prof, Q.dn2, true)] };
};
D.curva = function (O, P, Q, R, S, T) {
var U = R[0], V = R[1] || f(R[0], -1), W = g(e(V, f(U, -1))), X = t(W), Y = P.L / 2;
if (T && T.cima) { var Z = h(T.cima), _ = Z[0] * W[0] + Z[1] * W[1] + Z[2] * W[2], $ = e(Z, f(W, -_)); if (Math.sqrt($[0] * $[0] + $[1] * $[1] + $[2] * $[2]) > 0.5) X = g($); }
var aa = P.R, ba = Math.max(2 * aa * (1 - Math.cos(40 * Math.PI / 180)), P.de + 4), ca = Math.acos(1 - ba / (2 * aa)), da = aa * Math.sin(ca);
var ea = u(W, X), fa = f(U, Y * c), ga = [0], ha;
for (ha = 0; ha <= 48; ha++) ga.push(Y - 2 * da + 4 * da * ha / 48);
ga.push(P.L);
function ia(oa) { var pa = Math.abs(oa); if (pa <= da) return ba - aa + Math.sqrt(aa * aa - pa * pa); if (pa >= 2 * da) return 0; return aa - Math.sqrt(aa * aa - (pa - 2 * da) * (pa - 2 * da)); }
var ja = { estacoes: ga.map(function (oa) { return oa * c; }), em: function (oa) {
var pa = oa / c - Y, qa = ia(pa), ra = (ia(pa + 0.5) - ia(pa - 0.5)), sa = g(e(W, f(X, ra)));
return { p: e(e(fa, f(W, oa)), f(X, qa * c)), t: sa, u: ea, v: u(sa, ea) };
} };
var ka = new O.Malha(), la = P.de / 2, ma = P.di / 2;
var na = [[0, la - 0.6], [0.6, la]].concat(ga.slice(1, -1).map(function (oa) { return [oa, la]; }), [[P.L - 0.6, la], [P.L, la - 0.6], [P.L, ma]], ga.slice(1, -1).reverse().map(function (oa) { return [oa, ma]; }), [[0, ma]]);
O.varrer(ka, ja, na.map(function (oa) { return [oa[0] * c, oa[1] * c]; }), S < 24 ? S : 24, true);
return { partes: [{ papel: "corpo", malha: ka }], portas: [n(U, Y, 0, Q.dn, false), n(V, Y, 0, Q.dn, false)] };
};
var H = { transicao: "trans_f", joelho90_transicao: "joelho_f", te_transicao: "te_f", uniao: "uniao", uniao_mista: "uniao_mista", uniao_flangeada: "flange",
joelho90_misto: "misto90", joelho45_misto: "misto45", curva_transposicao: "curva", te_reducao: "te_red", sela_derivacao: "sela" };
var I = { trans_f: "transicao", trans_m: "transicao", drywall: "transicao", porca_f: "transicao", joelho_f: "joelho90_transicao", joelho_m: "joelho90_transicao",
joelho_porca: "joelho90_transicao", te_f: "te_transicao", te_m: "te_transicao", uniao: "uniao", uniao_mista: "uniao_mista", flange: "uniao_flangeada",
flange_mista: "uniao_flangeada", misto90: "joelho90_misto", misto45: "joelho45_misto", curva: "curva_transposicao", te_red: "te_reducao", sela: "sela_derivacao" };
function J(O, P) {
var Q = (((O.dados ? O.dados() : {}).ft || {})[P.material]) || {}, R, S;
if (P.variante && Q[P.variante] && I[Q[P.variante].forma] === P.tipo) return { cod: P.variante, e: Q[P.variante] };
if (P.variante && Q[P.variante]) return null;
var T = P.rosca ? j(P.rosca).replace(/ /g, "") : null;
for (R in Q) {
S = Q[R];
if (S.forma !== H[P.tipo] || S.dn !== d(P.dn)) continue;
if (S.rosca && (!T || j(S.rosca).replace(/ /g, "") !== T)) continue;
if (S.dn2 && d(P.dn2) !== S.dn2) continue;
return { cod: R, e: S };
}
return null;
}
function K(O, P, Q, R, S) {
var T = J(O, P); if (!T) return null;
var U = T.e, V = U.det, W = Q.map(function (aa) { return g(h(aa.dir)); });
var X = D[U.forma] ? D[U.forma](O, V, U, W, S, P) : null; if (!X) return null;
var Y = {}; Object.keys(R || {}).forEach(function (aa) { Y[aa] = R[aa]; }); Y.semReal = true;
var Z = null; try { Z = O.conexao(P, Q, Y); } catch (aa) { Z = null; }
var _ = {}; Object.keys((Z && Z.cotas) || {}).forEach(function (aa) { _[aa] = Z.cotas[aa]; });
_.tipo = P.tipo; _.material = P.material; _.dn = d(P.dn); _.codigo = T.cod; _.L = V.L || V.alt || _.L; _.od = V.od || V.odBolsa; _.pb = V.prof; _.junta = "soldavel";
var $ = { L: "catalogo", od: "catalogo", pb: "catalogo" };
if (/^joelho/.test(P.tipo)) { _.z = V.face || V.rosca || V.larg; $.z = "catalogo"; }
if (/^te_/.test(P.tipo)) { _.zr = X.zr; _.zb = X.zb; $.zr = "catalogo"; $.zb = U.forma === "te_red" && !V.zbForma ? "catalogo" : "proporcao"; }
_.origem = $; _.fontes = [U.f];
return { partes: X.partes, portas: Z && Z.portas ? Z.portas : X.portas, cotas: _, aConferir: $.zb === "proporcao", real: true };
}
function L(O, P) {
O.forEach(function (Q) { var R = Q.malha.pos, S; for (S = 0; S + 2 < R.length; S += 3) { R[S] += P[0]; R[S + 1] += P[1]; R[S + 2] += P[2]; } });
return O;
}
function M(O, P, Q, R) {
if (!P || (P.material !== "cpvc" && P.material !== "ppr") || !Q || Q.length < 1) return null;
var S = P.tipo, T = d(P.dn), U = (R || {}).lod, V = U === "longe" ? 10 : (U === "icone" ? 64 : 32);
var W = Q.map(function (pa) { return g(h(pa.dir)); }), X = null, Y = null, Z = null;
if (P.material === "ppr") {
var _ = K(O, P, Q, R, V);
if (_) { L(_.partes, h(P)); return _; }
}
if (S === "uniao" && P.material === "cpvc" && W.length >= 2) {
var $ = {}; Object.keys(R || {}).forEach(function (pa) { $[pa] = R[pa]; }); $.semReal = true;
var aa = O.conexao(P, Q, $); if (!aa || !aa.cotas || !(aa.cotas.L > 0 && aa.cotas.pb > 0)) return null;
var ba = aa.cotas, ca = { L: ba.L, porca: ba.L * 0.56, saliencia: ba.L * 0.22, odPorca: ba.odPorca || ba.od * 1.3, odBolsa: ba.od, prof: ba.pb, boca: ba.de };
var da = F(O, ca, { dn: T }, W, V, false), ea = da.partes.filter(function (pa) { return pa.papel !== "anel"; });
var fa = {}; Object.keys(aa).forEach(function (pa) { fa[pa] = aa[pa]; }); fa.partes = L(ea, h(P)); return fa;
}
if (S === "bucha" && Q.length === 2) {
var ga = d(Q[0].dn) <= d(Q[1].dn) ? 0 : 1, ha = d(Q[ga].dn) || d(P.dn2), ia = d(Q[1 - ga].dn) || T;
Y = k(O, P.material, "bucha", Math.max(ia, ha), Math.min(ia, ha));
if (!Y) return null;
Z = p(O, Y.v.det, Y.v.L, W[ga], Math.min(ha, ia), Math.max(ha, ia), W[ga], V);
} else if (S === "transicao" && P.material === "cpvc") {
Y = k(O, "cpvc", "transicao", T, null, P.rosca); if (!Y) return null;
Z = q(O, Y.v.det, P.rosca, W[0], T, V);
} else if (S === "te_transicao" && P.material === "cpvc" && Q.length === 3) {
Y = k(O, "cpvc", "te_transicao", T, null, P.rosca); if (!Y) return null;
Z = r(O, Y.v.det, P.rosca, W[0], W[1], W[2], T, V);
} else if (S === "luva_correr" && P.material === "cpvc" && Q.length >= 1) {
var ja = ((((O.dados ? O.dados() : {}).conexoes || {}).cpvc || {}).luva_correr || {})[String(T)];
if (!ja || !ja.det) return null;
var ka = {}; Object.keys(R || {}).forEach(function (pa) { ka[pa] = R[pa]; }); ka.semReal = true;
X = O.conexao(P, Q, ka); if (!X) return null;
Z = s(O, ja.det, W[0], T, V);
var la = {}; Object.keys(X.cotas || {}).forEach(function (pa) { la[pa] = X.cotas[pa]; }); la.tipo = S; la.codigo = ja.codigo; la.L = ja.det.L; la.od = ja.det.colarOd;
la.origem = { L: "catalogo", od: "catalogo", pb: "catalogo" };
var ma = ja.det.L / 2000, na = X.portas.map(function (pa) { var qa = {}; Object.keys(pa).forEach(function (ra) { qa[ra] = pa[ra]; }); if (ma >= qa.recuo) { qa.z = ma; qa.pb = ma - qa.recuo; } return qa; });
return { partes: L(Z.partes, h(P)), portas: na, cotas: la, aConferir: !!X.aConferir, real: true };
}
if (!Z) return null;
var oa = { tipo: S, material: P.material, dn: T, codigo: Y.v.codigo, L: Y.v.det.L || Y.v.L, od: Y.v.det.odRosca || Y.v.det.aro || Y.v.det.colar || Y.v.det.espiga, pb: Y.v.det.prof,
junta: "soldavel", origem: { L: "catalogo", od: "catalogo", pb: "catalogo" }, fontes: [Y.v.f] };
if (S === "te_transicao") { oa.zr = Y.v.det.L / 2; oa.zb = Y.v.det.alt - Y.v.det.odBolsa / 2; oa.origem.zr = "catalogo"; oa.origem.zb = "catalogo"; }
return { partes: L(Z.partes, h(P)), portas: Z.portas, cotas: oa, aConferir: false, real: true };
}
var N = { VERSAO: 1, conexao: M, ferramentas: { parte: m, porta: n, tubo: w, perp: t, cruz: u, em: v, mover: L, add: e, mul: f, nrmz: g, pv: h, n: d } };
a.HidGeoRealQuente = N;
if (typeof module !== "undefined" && module.exports) module.exports = N;
})(typeof window !== "undefined" ? window : this);
