/*RA:1d9e0fa3850122c86c88055bba6ce64c:1becf2a94a06d0d2a5a6576f688e09a4*/
(function (a) {
"use strict";
function b(q) { return Array.isArray(q) ? q : []; }
function c(q, r) { if (q == null || q === "") return r; var s = Number(q); return isFinite(s) ? s : r; }
function d(q, r) {
if (a[q]) return a[q];
if (typeof require === "function") { try { return require(r); } catch (s) {} }
return null;
}
var e = { negativa: 1, "negativa-meia-barra": 1, "porta-estribo": 1, "armadura-comprimida": 1 };
var f = { "positiva-corrida": 0, "armadura-comprimida": 0, negativa: 1, "negativa-meia-barra": 1, "porta-estribo": 2, "positiva-cortada": 3 };
function g() { return d("BimArmadura", "./bimarmadura.js"); }
function h() { return { semLugar: 0, barrasSemLugar: 0, cortadas: 0, esperaFora: 0 }; }
function i(q, r) { q.semLugar++; q.barrasSemLugar += c(r.qtd, 0); }
function j(q, r, s) {
var t = g(), u = [], v = [], w = c(q.comprimento, 0);
if (!t || !(w > 0) || !r.length) return "";
var x = 0, y = 0, z = 0, A = 0;
r.forEach(function (B) {
var C = B.det, D = C.entrada, E = D.bw, F = D.h, G = D.cob, H = D.phiEstribo, I = B.s1 >= B.s0 ? 1 : -1;
x = E; y = F; z = G; A = Math.max(A, H);
function J(L) { return (B.s0 + I * L / 100 - w / 2) * 1000; }
var K = B.apoios || {};
C.posicoes.forEach(function (L) {
if (L.tipo === "estribo") {
var M = b(L.ganchos)[0], N = M ? c(M.pontaCm, 5) * 10 : 50;
b(L.zonas).forEach(function (ca) {
var da = ca.len / ca.n, ea = J(ca.x0 + da / 2);
u.push(t.estribo(L.phi, ea, (E - 2 * G) * 10 - L.phi, (F - 2 * G) * 10 - L.phi, G * 10 + L.phi / 2, 0, [[ca.n, I * da * 10, 0, 0]], N));
});
if (!b(L.zonas).length) i(s, L);
return;
}
if (L.tipo === "pele") {
var O = Math.round(L.qtd / 2), P, Q, R = G * 10 + H + L.phi / 2, S = F * 10 - R, T = E * 5 - G * 10 - H - L.phi / 2;
if (!L.trecho) { i(s, L); return; }
for (Q = -1; Q <= 1; Q += 2) for (P = 0; P < O; P++) {
var U = R + (S - R) * (P + 1) / (O + 1);
u.push(t.item(L.phi, "P", [[J(L.trecho[0]), U, Q * T], [J(L.trecho[1]), U, Q * T]]));
}
return;
}
if (!L.trecho || f[L.tipo] == null) { i(s, L); return; }
var V = L.trecho[0], W = L.trecho[1], X = D.ext || { esq: 0, dir: 0 };
if (L.tipo === "porta-estribo") {
if (!K.esq || K.esq.tipo !== "intermediario") V = Math.max(V, -X.esq);
if (!K.dir || K.dir.tipo !== "intermediario") W = Math.min(W, D.L + X.dir);
}
var Y = 0, Z = 0;
b(L.ganchos).forEach(function (ca) { if (ca.lado === "dir") Z = c(ca.pontaCm, 0); else if (ca.lado === "esq") Y = c(ca.pontaCm, 0); });
if (L.tipo === "positiva-cortada" && D.gancho) {
if (V <= -X.esq + 0.5) Y = D.gancho.esq || 0;
if (W >= D.L + X.dir - 0.5) Z = D.gancho.dir || 0;
}
var _ = J(V), $ = J(W), aa = _ > $, ba;
for (ba = 0; ba < L.qtd; ba++) v.push({ p: L, topo: !!e[L.tipo], x0: aa ? $ : _, x1: aa ? _ : $, g0: (aa ? Z : Y) * 10, g1: (aa ? Y : Z) * 10 });
});
});
[false, true].forEach(function (B) {
var C = v.filter(function (K) { return K.topo === B; });
if (!C.length) return;
var D = Math.max.apply(null, C.map(function (K) { return K.p.phi; }));
var E = Math.max(2, Math.floor((x - 2 * (z + A / 10)) / (D / 10 + 2)) + 1), F = [], G;
for (G = 0; F.length < E; G++) { F.push(G); if (F.length < E) F.push(E - 1 - G); }
C.sort(function (K, L) { return (f[K.p.tipo] - f[L.p.tipo]) || ((L.x1 - L.x0) - (K.x1 - K.x0)) || (K.x0 - L.x0); });
var H = [];
function I(K, L) { return Math.min(K.x1, L.x1) - Math.max(K.x0, L.x0); }
function J(K, L) {
var M = I(K, L), N = (K.x0 < L.x0 && K.x1 < L.x1) || (L.x0 < K.x0 && L.x1 < K.x1);
return M > 1 && N && M <= Math.max(450, 0.35 * Math.min(K.x1 - K.x0, L.x1 - L.x0));
}
C.forEach(function (K) {
var L, M, N;
for (L = 0; L < 20; L++) {
H[L] = H[L] || {};
for (N = 0; N < F.length; N++) {
M = F[N];
var O = H[L][M] || [];
if (O.every(function (P) { return I(P, K) <= 1 || J(P, K); })) {
K.cam = L; K.slot = M; K.lado = 0;
O.forEach(function (P) { if (J(P, K) && P.lado === 0) K.lado = (P.p.phi + K.p.phi) / 2; });
O.push(K); H[L][M] = O;
return;
}
}
}
K.cam = 19; K.slot = F[0]; K.lado = 0;
});
H.forEach(function (K, L) {
var M = Object.keys(K).map(Number).sort(function (N, O) { return N - O; });
M.forEach(function (N, O) {
K[N].forEach(function (P) {
var Q = P.p.phi, R = x * 5 - z * 10 - A - Q / 2, S = M.length === 1 ? 0 : -R + 2 * R * O / (M.length - 1);
if (P.lado) S += S <= 0 ? P.lado : -P.lado;
var T = z * 10 + A + Q / 2, U = y * 10 - T, V = B ? U - L * (D + 20) : T + L * (D + 20);
var W = B ? -1 : 1, X = [];
function Y(Z) { return Math.max(T, Math.min(U, V + W * Z)); }
if (P.g0) X.push([P.x0, Y(P.g0), S]);
X.push([P.x0, V, S]); X.push([P.x1, V, S]);
if (P.g1) X.push([P.x1, Y(P.g1), S]);
u.push(t.item(Q, B ? "S" : "L", X));
});
});
});
});
return t.juntar(u);
}
function k(q, r, s) {
var t = g(), u = d("ConcDetalhe", "./concdetalhe.js"), v = [], w = c(q.altura, 0) * 1000;
if (!t || !u || !(w > 0) || !r.length) return "";
r.forEach(function (x) {
var y = x.det, z = x.q, A = y.entrada, B = A.cobrimento * 10, C = A.LCm, D = x.base * 1000, E = z.secao.hx * 10, F = z.secao.hy * 10;
y.posicoes.forEach(function (G) {
var H, I, J, K, L, M;
if (G.tipo === "longitudinal") {
var N = b(z.armadura && z.armadura.posicoes);
if (N.length !== G.qtd) { i(s, G); return; }
var O = x.abaixo ? D : D + B, P = D + G.comprimentoCm * 10, Q = x.acima ? P : w - B;
if (P > Q + 0.5) { P = Q; s.cortadas += G.qtd; }
N.forEach(function (fa) {
var ga = P;
var ha = fa.x * 10, ia = fa.y * 10, ja = x.nivel % 2 ? G.phi : 0;
if (ja && fa.lado !== "y" && ia) ia -= ia > 0 ? ja : -ja;
if (ja && fa.lado !== "x" && ha) ha -= ha > 0 ? ja : -ja;
if (x.deCima && !l(x.deCima, q, ha / 1000, ia / 1000)) { ga = Math.min(P, w - B); s.esperaFora++; }
v.push(t.item(G.phi, "L", [[ha, O, ia], [ha, ga, ia]]));
});
return;
}
if (G.tipo !== "estribo" && G.tipo !== "grampo") { i(s, G); return; }
var R = z.estribos || {}, S = c(R.s, G.s), T = u.conta(C, S), U = G.phi, V = C * 10 / T;
var W = y.posicoes.filter(function (fa) { return fa.tipo === "estribo"; })[0], X = W ? W.qtd - T : 0;
var Y = [[D + V / 2, T]];
if (X > 0) {
var Z = A.l0c * 10, _ = z.armadura.phi, $ = [];
$.push(x.abaixo ? D - 4 * _ : D + B);
if (X > 1) $.push(D + Z + 4 * _);
var aa = X - $.length, ba = Math.ceil(aa / 2), ca = aa - ba;
for (H = 0; H < ba; H++) $.push(D + Z / 3 * (H + 0.5) / ba);
for (H = 0; H < ca; H++) $.push(D + Z * 2 / 3 + Z / 3 * (H + 0.5) / ca);
$.forEach(function (fa) { Y.push([Math.max(B + U / 2, Math.min(w - B - U / 2, fa)), 1]); });
}
L = (b(G.ganchos)[0] ? c(G.ganchos[0].pontaCm, 5) * 10 : 50) * 0.7071;
J = E / 2 - B - U / 2; K = F / 2 - B - U / 2;
if (G.tipo === "estribo") {
if (G.qtd !== T + Math.max(X, 0)) { i(s, G); return; }
Y.forEach(function (fa) {
var ga = fa[0];
v.push(t.item(U, "E", [[-J + L, ga, -K + L], [-J, ga, -K], [J, ga, -K], [J, ga, K], [-J, ga, K], [-J, ga + U, -K], [-J + L, ga + U, -K + L]], [[fa[1], 0, V, 0]]));
});
return;
}
var da = {}, ea = [];
b(R.semProtecao).forEach(function (fa) {
var ga = Math.abs(fa.x) / (z.secao.hx / 2), ha = Math.abs(fa.y) / (z.secao.hy / 2), ia = ha >= ga ? "x" : "y", ja = ia === "x" ? fa.x : fa.y, ka = ia + Math.round(ja * 100);
if (ia === G.dir && !da[ka]) { da[ka] = 1; ea.push(ja * 10); }
});
I = ea.length;
if (!I || I * (T + Math.max(X, 0)) !== G.qtd) { i(s, G); return; }
ea.forEach(function (fa) {
Y.forEach(function (ga) {
M = ga[0] + U;
var ha = G.dir === "x"
? [[fa + L, M, -K + L], [fa, M, -K], [fa, M, K], [fa + L, M, K - L]]
: [[-J + L, M, fa + L], [-J, M, fa], [J, M, fa], [J - L, M, fa + L]];
v.push(t.item(U, "E", ha, [[ga[1], 0, V, 0]]));
});
});
});
});
return t.juntar(v);
}
function l(q, r, s, t) {
var u = Math.cos(c(r.rotY, 0)), v = Math.sin(c(r.rotY, 0));
var w = c(r.cx, 0) + u * s + v * t - q.cx, x = c(r.cz, 0) - v * s + u * t - q.cz, y = Math.cos(q.rotY), z = Math.sin(q.rotY);
return Math.abs(w * y - x * z) <= q.comp / 2 - 0.005 && Math.abs(w * z + x * y) <= q.esp / 2 - 0.005;
}
function m(q) {
var r = b(q.poli), s = b(q.ed); if (r.length !== 4 || s.length !== 4) return null;
var t = s.map(function (C) { return C.L; }), u = t[0] <= t[1] ? [0, 2] : [1, 3], v = t[0] <= t[1] ? [1, 3] : [0, 2], w = { x1: v[0], x2: v[1], y1: u[0], y2: u[1] }, x = {}, y = [0, 0];
r.forEach(function (C) { y[0] += C.x / 4; y[1] += C.z / 4; });
Object.keys(w).forEach(function (C) {
var D = w[C], E = r[D], F = r[(D + 1) % 4], G = F.x - E.x, H = F.z - E.z, I = Math.sqrt(G * G + H * H) || 1, J = [(E.x + F.x) / 2, (E.z + F.z) / 2];
var K = [G / I, H / I], L = [-K[1], K[0]];
if (L[0] * (y[0] - J[0]) + L[1] * (y[1] - J[1]) < 0) L = [-L[0], -L[1]];
x[C] = { a: [E.x, E.z], m: J, t: K, n: L, L: I, apoios: b(s[D].apoios).length, engastada: s[D].tipo === "engastada" };
});
function z(C, D) { var E = D[0] - C[0], F = D[1] - C[1], G = Math.sqrt(E * E + F * F) || 1; return [E / G, F / G, G]; }
var A = z(x.x1.m, x.x2.m), B = z(x.y1.m, x.y2.m);
return { E: x, ux: [A[0], A[1]], uy: [B[0], B[1]], lx: A[2], ly: B[2] };
}
function n(q, r, s, t, u) {
var v = g(), w = m(t), x = [];
if (!v || !w || !r || !r.entrada || !s) return "";
var y = r.entrada, z = y.h * 10, A = y.cobrimentoPos * 10, B = y.cobrimentoNeg * 10, C = c(s.bwCm, 15) / 100, D = s.bordas || {};
var E = Math.cos(c(q.rotY, 0)), F = Math.sin(c(q.rotY, 0));
function G(P) { var Q = D[P] || {}; return c(Q.bwCm, C * 100) / 100; }
function H(P, Q) { var R = P[0] - c(q.cx, 0), S = P[1] - c(q.cz, 0); return [(R * E - S * F) * 1000, Q, (R * F + S * E) * 1000]; }
function I(P, Q) { return [(P[0] * E - P[1] * F) * Q * 1000, 0, (P[0] * F + P[1] * E) * Q * 1000]; }
function J(P, Q, R) { return [P[0] + Q[0] * R, P[1] + Q[1] * R]; }
var K = 0, L = 0, M = 0;
r.posicoes.forEach(function (P) {
if ((P.tipo === "positiva" || P.tipo === "distribuicao") && P.dir === "x") K = Math.max(K, P.phi);
if (P.tipo === "negativa-balanco") M = Math.max(M, P.phi);
if ((P.tipo === "negativa" || P.tipo === "negativa-borda") && P.borda && P.borda.charAt(0) === "x") L = Math.max(L, P.phi);
});
function N(P, Q, R, S, T, U) {
var V = P.qtd, W = (U - T) / V, X = I(S, T + W / 2), Y = I(S, W);
x.push(v.item(P.phi, Q, R.map(function (Z) { return [Z[0] + X[0], Z[1], Z[2] + X[2]]; }), [[V, Y[0], 0, Y[2]]]));
}
function O() { return w.E.x2.apoios && !w.E.x1.apoios ? w.E.x2 : w.E.x1; }
r.posicoes.forEach(function (P) {
if (!(P.qtd > 0)) return;
var Q = P.comprimentoCm / 100, R, S, T, U, V, W, X, Y, Z;
if ((P.tipo === "positiva" || P.tipo === "distribuicao") && P.trecho) {
var _ = P.dir === "y" ? "y" : "x", $ = _ === "x" ? w.ux : w.uy, aa = _ === "x" ? w.uy : w.ux, ba = _ === "x" ? w.E.x1.m : w.E.y1.m, ca = _ === "x" ? w.ly : w.lx;
R = A + (_ === "x" ? P.phi / 2 : K + P.phi / 2);
W = J(ba, $, P.trecho[0] / 100); X = J(ba, $, P.trecho[1] / 100);
N(P, "L", [H(W, R), H(X, R)], aa, -ca / 2 + G(_ === "x" ? "y1" : "x1") / 2, ca / 2 - G(_ === "x" ? "y2" : "x2") / 2);
return;
}
if (P.tipo === "distribuicao") {
U = O(); R = z - B - M - P.phi / 2; Z = U.m;
W = J(Z, U.t, -Q / 2); X = J(Z, U.t, Q / 2);
N(P, "S", [H(W, R), H(X, R)], U.n, 0, w.lx - B / 1000);
return;
}
if (P.tipo === "anticolapso") {
U = O(); R = A + P.phi / 2;
W = J(U.m, U.n, w.lx - A / 1000); X = J(W, U.n, -Q);
N(P, "L", [H(W, R), H(X, R)], U.t, -U.L / 2 + C / 2, U.L / 2 - C / 2);
return;
}
if (P.tipo === "negativa-balanco") {
U = O(); R = z - B - P.phi / 2; Y = b(P.ganchos)[0] ? c(P.ganchos[0].pontaCm, 0) : 0; V = Math.max(Q - Y / 100, 0.2);
W = J(U.m, U.n, w.lx - B / 1000); X = J(W, U.n, -V); S = Math.max(A + P.phi / 2, R - Y * 10);
N(P, "S", [H(W, S), H(W, R), H(X, R)], U.t, -U.L / 2 + C / 2, U.L / 2 - C / 2);
return;
}
if ((P.tipo === "negativa" || P.tipo === "negativa-borda") && w.E[P.borda]) {
T = P.borda; U = w.E[T];
R = z - B - (T.charAt(0) === "x" ? 0 : L) - P.phi / 2;
var da = b(P.ganchos), ea, fa, ga, ha, ia = G(T);
if (P.tipo === "negativa") {
ea = da[0] ? c(da[0].pontaCm, 0) : 0; fa = da[1] ? c(da[1].pontaCm, 0) : 0;
V = Math.max(Q - (ea + fa) / 100, 0.2);
ha = V / 3; ga = 2 * V / 3;
} else {
ea = 0; fa = Math.max((z - A - B) / 10, 0);
V = Math.max(Q - fa / 100, 0.2);
ha = ia / 2 - B / 1000; ga = V - ha;
}
W = J(U.m, U.n, -ha); X = J(U.m, U.n, ga);
var ja = [], ka = A + P.phi / 2;
if (fa) ja.push(H(W, Math.max(ka, R - fa * 10)));
ja.push(H(W, R)); ja.push(H(X, R));
if (ea) ja.push(H(X, Math.max(ka, R - ea * 10)));
var la = C / 2, ma = U.L - C / 2;
if (P.iniBordaCm != null) {
var na = b(P.trechosBorda).reduce(function (oa, pa) { return oa + pa.cotaCm; }, 0) / 100;
la = Math.max(la, P.iniBordaCm / 100); ma = Math.min(ma, P.iniBordaCm / 100 + na);
}
N(P, "S", ja, U.t, la - U.L / 2, ma - U.L / 2);
return;
}
i(u, P);
});
return v.juntar(x);
}
function o(q, r) {
var s = g(), t = d("ConcDetalhe", "./concdetalhe.js"), u = d("ConcMemorial", "./concmemorial.js");
var v = { ok: false, ops: [], resumo: { pecas: 0, barras: 0, kg: 0, semLugar: 0, barrasSemLugar: 0, cortadas: 0, esperaFora: 0, grandes: 0 }, det: null, textos: {} };
var w = u && r && u.pacoteDe ? u.pacoteDe(r) : null;
if (!s || !t || !w) return v;
var x = w.an, y = x.modelo, z = b(w.lajes).map(function (S) { return { res: S.res, lm: S.lm, g: S.lm ? t.gDeLajeModelo(x, S.lm) : null }; }).filter(function (S) { return S.g; });
var A = t.detalharDeAnalise(x, w.dv, w.dp, z, { caa: w.projeto && w.projeto.caa });
v.det = A;
var B = {}, C = h(), D = {}, E = {};
b(q && q.caixas).forEach(function (S) { if (S && S.id != null) B[String(S.id)] = S; });
b(r.pecas).forEach(function (S) { E[String(S.id)] = S.estado; });
function F(S) { return E[S] === "ok" || E[S] === "fora-norma"; }
var G = {}, H = {};
b(y.barras).forEach(function (S) { G[S.id] = S; });
b(y.nos).forEach(function (S) { H[S.id] = S; });
var I = {}, J = {};
b(w.dv && w.dv.vigas).forEach(function (S) { I[S.id] = S; });
b(A.vigas).forEach(function (S) { J[S.id] = S; });
var K = {};
b(y.barras).forEach(function (S) { if (S.tipo === "viga" && !S.rigida) (K[S.peca] || (K[S.peca] = [])).push(S); });
Object.keys(K).forEach(function (S) {
var T = B[S]; if (!T || T.arco || !F(S)) return;
var U = c(T.rotY, 0), V = Math.cos(U), W = -Math.sin(U), X = c(T.cx, 0) - c(T.comprimento, 0) / 2 * V, Y = c(T.cz, 0) - c(T.comprimento, 0) / 2 * W, Z = [];
var _ = K[S].every(function ($) {
var aa = I[$.id], ba = J[$.id], ca = H[$.ni], da = H[$.nj];
if (!aa || !ba || !ca || !da || u.reprovada(aa, "viga")) return false;
Z.push({ det: ba, apoios: aa.tramos[0] && aa.tramos[0].apoios, s0: (ca.x - X) * V + (ca.z - Y) * W, s1: (da.x - X) * V + (da.z - Y) * W });
return true;
});
if (_) D[S] = j(T, Z, C);
});
var L = {}, M = {}, N = {};
b(w.dp && w.dp.pilares).forEach(function (S) { M[S.id] = S; });
b(A.pilares).forEach(function (S) { N[S.id] = S; });
b(y.barras).forEach(function (S) { if (S.tipo === "pilar") (L[S.peca] || (L[S.peca] = [])).push(S); });
var O = y.pecas && y.pecas.pilares ? y.pecas.pilares : {};
function P(S, T) {
var U = O[S], V = null;
if (U) Object.keys(O).forEach(function (W) {
var X = O[W];
if (W !== S && Math.abs(X.cx - U.cx) < 0.05 && Math.abs(X.cz - U.cz) < 0.05 && Math.abs(T ? X.base - U.top : X.top - U.base) < 0.05) V = W;
});
return V;
}
function Q(S) { var T = 0, U = S; while (T < 60 && (U = P(U, false))) T += (L[U] || []).length; return T; }
Object.keys(L).forEach(function (S) {
var T = B[S]; if (!T || !F(S)) return;
var U = c(T.cy, 0) - c(T.altura, 0) / 2, V = Q(S), W = P(S, true), X = !!W, Y = !!P(S, false);
var Z = L[S].slice().sort(function (aa, ba) { return Math.min(H[aa.ni].y, H[aa.nj].y) - Math.min(H[ba.ni].y, H[ba.nj].y); }), _ = [];
var $ = Z.every(function (aa, ba) {
var ca = M[aa.id], da = N[aa.id];
if (!ca || !da || u.reprovada(ca, "pilar")) return false;
_.push({ det: da, q: ca, base: Math.min(H[aa.ni].y, H[aa.nj].y) - U, acima: X || ba < Z.length - 1, abaixo: Y || ba > 0, nivel: V + ba, deCima: X && ba === Z.length - 1 ? O[W] : null });
return true;
});
if ($) D[S] = k(T, _, C);
});
var R = {};
b(A.lajes).forEach(function (S) { R[S.id] = S; });
z.forEach(function (S) {
var T = String(S.res.id), U = B[T];
if (!U || !F(T) || !R[T] || u.reprovada(S.res, "laje")) return;
D[T] = n(U, R[T], S.g, S.lm, C);
});
Object.keys(E).forEach(function (S) {
var T = B[S]; if (!T) return;
var U = D[S] || "", V = s.medidas(T), W = T.armadura;
if (U && !s.validaOp(s.op(S, U, V))) { v.resumo.grandes++; U = ""; }
if (U) {
var X = s.resumo(U);
v.resumo.pecas++; v.resumo.barras += X.barras; v.resumo.kg += X.kg; v.textos[S] = U;
if (!W || W.arm !== U || W.de !== V) v.ops.push(s.op(S, U, V));
} else if (W) v.ops.push(s.op(S, null));
});
v.resumo.kg = Math.round(v.resumo.kg * 10) / 10;
v.resumo.semLugar = C.semLugar; v.resumo.barrasSemLugar = C.barrasSemLugar; v.resumo.cortadas = C.cortadas; v.resumo.esperaFora = C.esperaFora;
v.ok = true;
return v;
}
var p = { doCalculo: o, ferroViga: j, ferroPilar: k, ferroLaje: n, geomLaje: m };
a.ConcArm3D = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
