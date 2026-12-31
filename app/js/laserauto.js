/*RA:484489ec77ce07de8e0b1908d58c7f56:debcb1a4fa985ca93e2063dae6f702b8*/
(function (a) {
"use strict";
var b = 0.02, c = 0.30, d = 0.35, e = 200, f = 220, g = 60000;
function h(p) { return !!(p && p.userData && /^IFC(WINDOW|DOOR)/.test(String(p.userData.tipo || "").toUpperCase())); }
function i(p) { var q = p && p.userData; return q && q.expressID != null ? q.mid + ":" + q.expressID : null; }
var j = { teto: true };
function k(p) {
var q = new p.Vector3(0, 1, 0);
function r(E, F, G) { return E.clone().add(F.clone().multiplyScalar(G)); }
function s(E, F) { var G = E.matrixWorld; if (E.isInstancedMesh && F != null) { var H = new p.Matrix4(); E.getMatrixAt(F, H); G = new p.Matrix4().multiplyMatrices(G, H); } return G; }
function t(E, F, G) { var H = E.geometry && E.geometry.attributes && E.geometry.attributes.position, I = s(E, F), J = new p.Vector3(); for (var K = 0; H && K < H.count; K++) { J.fromBufferAttribute(H, K).applyMatrix4(I); G(J); } }
function u(E) {
var F = {}, G = []; (E || []).forEach(function (H) {
if (!h(H)) return; var I = i(H); if (I == null) return; var J = F[I]; if (!J) { J = F[I] = { k: I, objs: [], cx: new p.Box3(), nome: H }; G.push(J); }
J.objs.push(H); if (H.isInstancedMesh) { for (var K = 0; K < H.count; K++) t(H, K, function (L) { J.cx.expandByPoint(L); }); } else J.cx.union(new p.Box3().setFromObject(H));
}); return G;
}
function v(E) {
if (E.rumo != null) return E.rumo; var F = [], G, H = new p.Vector3(), I = new p.Vector3(), J = new p.Vector3(); for (G = 0; G < 180; G++) F.push(0);
E.objs.forEach(function (L) {
var M = L.geometry, N = M && M.attributes && M.attributes.position, O = M && M.index, P = s(L, 0), Q = O ? O.count : N ? N.count : 0, R = Math.max(1, Math.floor(Q / 3 / 4000)) * 3;
for (var S = 0; S + 2 < Q; S += R) {
H.fromBufferAttribute(N, O ? O.getX(S) : S).applyMatrix4(P); I.fromBufferAttribute(N, O ? O.getX(S + 1) : S + 1).applyMatrix4(P); J.fromBufferAttribute(N, O ? O.getX(S + 2) : S + 2).applyMatrix4(P);
I.sub(H); J.sub(H); I.cross(J); var T = I.length(); if (T < 1e-9 || Math.abs(I.y) > T * 0.2) continue; var U = Math.atan2(I.z, I.x) * 180 / Math.PI; U = ((U % 90) + 90) % 90; F[Math.round(U * 2) % 180] += T;
}
});
var K = 0; for (G = 1; G < 180; G++) if (F[G] > F[K]) K = G; E.rumo = K / 2 * Math.PI / 180; return E.rumo;
}
function w(E, F) { var G = Infinity, H = -Infinity; E.objs.forEach(function (I) { var J = I.isInstancedMesh ? I.count : 1; for (var K = 0; K < J; K++) t(I, K, function (L) { var M = L.dot(F); if (M < G) G = M; if (M > H) H = M; }); }); return [G, H]; }
function x(E, F, G, H, I) {
var J = function (Z) { return i(Z) === E.k; }, K = v(E), L, M = Math.min(Math.max(G.y, E.cx.min.y + 0.05), E.cx.max.y - 0.05), N = null, O, P;
if (H) L = [new p.Vector3().crossVectors(q, H).normalize()];
else L = [new p.Vector3(Math.cos(K), 0, Math.sin(K)), new p.Vector3(-Math.sin(K), 0, Math.cos(K))];
L.forEach(function (Z) {
var _ = new p.Vector3().crossVectors(Z, q), $ = w(E, Z), aa = w(E, _), ba = ($[0] + $[1]) / 2, ca = [(aa[0] + aa[1]) / 2, aa[0] + 0.03, aa[1] - 0.03, aa[0] + 0.08, aa[1] - 0.08];
for (O = 0; O < ca.length; O++) {
var da = new p.Vector3().addScaledVector(Z, ba).addScaledVector(_, ca[O]); da.y = M;
var ea = I(da, Z.clone().negate(), e, J)[0], fa = I(da, Z, e, J)[0]; if (!ea || !fa) continue;
var ga = ($[1] - $[0]) / 2 + 0.25; if (ea.d > ga || fa.d > ga) continue;
if (!N || ea.d + fa.d < N.w - 0.002) N = { w: ea.d + fa.d, c: da, t: Z, A: ea, B: fa };
}
});
if (!N) return null;
var Q, R, S = N.w, T = [N.A.o, N.B.o];
if (F === "v") {
var U = N.c.clone(), V = Math.min(Math.max(G.clone().sub(U).dot(N.t), -N.A.d + 0.04), N.B.d - 0.04); U.add(N.t.clone().multiplyScalar(V)); U.y = (E.cx.min.y + E.cx.max.y) / 2;
var W = I(U, q.clone().negate(), e, J)[0], X = I(U, q, e, J)[0], Y = (E.cx.max.y - E.cx.min.y) / 2 + 0.25; if (!W || !X || W.d > Y || X.d > Y) return null;
Q = r(U, q, -W.d); R = r(U, q, X.d); S = W.d + X.d; T = [W.o, X.o]; P = G.y > U.y;
} else { Q = r(N.c, N.t, -N.A.d); R = r(N.c, N.t, N.B.d); P = G.distanceTo(R) < G.distanceTo(Q); }
return { ok: true, a: P ? R : Q, b: P ? Q : R, d: S, rot: F === "v" ? "altura do vão" : "largura do vão", alvo: E.nome, toca: T, tipo: "abertura" };
}
function y(E, F, G) { var H = G(E, F.clone().negate(), b + 0.012, null)[0]; return H && Math.abs(H.d - b) < 0.009 ? H : null; }
function z(E, F, G, H, I, J) {
for (var K = 0; K < (I || []).length; K++) {
var L = I[K].cx.clone().expandByScalar(0.12), M = H + 0.05; if (!L.containsPoint(r(r(E, F, -b - 0.03), G, M))) continue;
while (M < H + 12 && L.containsPoint(r(r(E, F, -b - 0.03), G, M))) M += 0.05;
for (var N = -0.1; N < 0.12; N += 0.05) { var O = y(r(E, G, M + N), F, J); if (O) return O; }
}
return null;
}
function A(E, F, G, H, I, J, K) {
var L = E.dot(H) - b, M = E.dot(I), N = 0, O = 0, P = {};
while (F && O++ < 90) {
var Q = F.id + ":" + (G == null ? "" : G); if (P[Q]) break; P[Q] = 1; var R = -Infinity; t(F, G, function (Y) { if (Math.abs(Y.dot(H) - L) < 0.01) { var Z = Y.dot(I) - M; if (Z > R) R = Z; } });
if (R > N) N = R; if (N > e) return e; var S = y(r(E, I, N + 0.02), H, K) || z(E, H, I, N, J, K); if (!S) break; F = S.o; G = S.i;
}
if (N > 0.03 && !y(r(E, I, N - 0.01), H, K)) {
var T = 0, U = null, V, W = Math.max(0.1, N / 40); for (V = W; V < N; V += W) { if (y(r(E, I, V), H, K)) T = V; } U = Math.min(N, T + W); for (V = 0; V < 9; V++) { var X = (T + U) / 2; if (y(r(E, I, X), H, K)) T = X; else U = X; } N = T;
}
return N;
}
function B(E, F, G, H, I) {
var J = r(E.p, F, b), K = I(J, G, e, null)[0], L = A(J, E.o, E.i, F, G, H, I);
return K && K.d <= L + 0.03 ? { d: K.d, o: K.o } : { d: L, o: null };
}
function C(E, F, G, H, I) {
if (!E || !E.n) return null;
if (E.o.geometry && E.o.geometry.attributes.position && E.o.geometry.attributes.position.count > g && !h(E.o)) return null;
var J = H, K = 0; H = function (L, M, N, O) { if (++K > f) throw j; return J(L, M, N, O); };
try { return D(E, F, G, H, I); } catch (L) { if (L === j) return null; throw L; }
}
function D(E, F, G, H, I) {
var J = Math.abs(E.n.y) < 0.3, K = Math.max(d, I || 0), L = null, M = Infinity, N = h(E.o) ? i(E.o) : null;
(G || []).forEach(function (aa) { var ba = aa.k === N ? 0 : J ? aa.cx.distanceToPoint(E.p) : Infinity; if (ba < M) { M = ba; L = aa; } });
if (!N && M > c) L = null;
var O = null;
if (J && !N) {
var P = E.n.clone(); P.y = 0; P.normalize(); var Q = new p.Vector3().crossVectors(q, P).normalize(), R = {};
[["h", Q], ["v", q]].forEach(function (aa) { var ba = B(E, P, aa[1].clone().negate(), G, H), ca = B(E, P, aa[1], G, H); R[aa[0]] = { A: ba, B: ca, dir: aa[1], m: Math.min(ba.d, ca.d) }; });
var S = R.h.m <= K, T = R.v.m <= K, U = S && T ? F : S ? "h" : T ? "v" : null; if (U) { O = R[U]; O.q = U; O.n = P; }
}
if (L && (!O || N || M <= O.m || O.A.d + O.B.d < 0.30)) { var V = x(L, F, E.p, N ? null : E.n, H); if (V) return V; }
if (!O || O.A.d + O.B.d < 0.05) return null;
var W = r(E.p, O.n, 0.004), X = r(W, O.dir, -O.A.d), Y = r(W, O.dir, O.B.d), Z = O.B.d < O.A.d, _ = Z ? O.A : O.B, $ = Z ? O.B : O.A;
return { ok: true, a: Z ? Y : X, b: Z ? X : Y, d: O.A.d + O.B.d, rot: O.q === "v" ? "altura" : "horizontal", alvo: _.o, de: $.o, livre: !_.o, tipo: "parede" };
}
return { medir: C, aberturas: u };
}
var l = 30, m = 15;
function n() { this.dir = "v"; this.x = this.y = 0; }
n.prototype.mexeu = function (p, q) {
p = Math.abs(p); q = Math.abs(q); var r = Math.sqrt(p * p + q * q); if (!r) return false;
var s = Math.exp(-r / l), t = l * (1 - s) / r; this.x = this.x * s + p * t; this.y = this.y * s + q * t;
var u = this.x > m && this.x > this.y * 2 ? "h" : this.y > m && this.y > this.x * 2 ? "v" : this.dir, v = u !== this.dir; this.dir = u; return v;
};
var o = { criar: k, Mao: n, abertura: h, PERTO_JANELA: c, PERTO_QUINA: d };
a.LaserAuto = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
