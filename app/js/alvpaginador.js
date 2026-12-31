/*RA:613f51e28dbef0f69aa32162dd33a9db:2c48c72e0dfec0a4352efa4092be2a75*/
(function (a) {
"use strict";
function b(z, A) { if (z == null || z === "") return A; var B = Number(z); return isFinite(B) ? B : A; }
function c(z) { return Array.isArray(z) ? z : []; }
var d = 3, e = 10, f = 10, g = 4;
var h = 1e15;
function i(z) { return z < 25 ? 40 : (z < 75 ? 14 : (z < 125 ? 5 : (z < 175 ? 1 : 0))); }
function j(z, A, B, C) {
var D = Math.max(0, A - 1) + (B === "junta" ? 1 : 0) + (C === "junta" ? 1 : 0);
var E = (B === "vao" || B === "livre" ? 1 : 0) + (C === "vao" || C === "livre" ? 1 : 0);
if (Math.abs(z) <= D * d + 1e-6) return { d: D ? z / D : 0, g: 0, ok: true, flex: D };
if (z > 0) {
var F = z - D * d;
if (E && F <= E * e + 1e-6) return { d: D ? d : 0, g: F / E, ok: true, flex: D };
var G = E ? e : 0;
return { d: D ? (z - E * G) / D : h, g: G, ok: false, flex: D };
}
return { d: D ? z / D : -h, g: 0, ok: false, flex: D };
}
function k(z, A, B, C) {
var D = j(z, A, B, C);
if (D.ok) return Math.abs(D.d) * 0.5 + D.g * 0.4;
if (D.d > f || D.d < -g) return null;
return D.d > 0 ? 30 + 6 * (D.d - d) : 40 + 12 * (-D.d - d);
}
function l(z, A, B) {
var C = [], D = [];
function E(J, K) { C.push({ x: J, q: K, sai: [], e: K == null ? 0 : F(K) }); return C.length - 1; }
function F(J) {
var K = 0, L;
c(B && B.viz).forEach(function (N) { var O = 1e9; for (L = 0; L < N.length; L++) O = Math.min(O, Math.abs(N[L] - J)); K += i(O); });
if (B && B.igual && B.igual.length) { var M = 1e9; for (L = 0; L < B.igual.length; L++) M = Math.min(M, Math.abs(B.igual[L] - J)); if (M > 25) K += 1.5; }
c(B && B.cobrir).forEach(function (N) { if (Math.abs(N - J) < 70) K += 30; });
return K;
}
var G = A.j, H = E(z.length ? z[0].x0 : 0, z.length && z[0].ini === "junta" ? z[0].x0 - G / 2 : null), I = H;
z.forEach(function (J, K) {
if (K) {
var L = E(J.x0, J.ini === "junta" && !J.colado ? J.x0 - G / 2 : null);
C[I].sai.push({ p: L, custo: 0, pecas: null }); I = L;
}
var M = J.fim === "junta" ? J.x1 + G / 2 : null, N = J.x1 - J.x0;
if (J.fixa) { var O = E(J.x1, M); C[I].sai.push({ p: O, custo: 0, pecas: [{ papel: J.fixa, c: J.c }], item: K }); I = O; return; }
var P, Q = [];
if (N < 25) { Q.push({ de: I, custo: 0.5, pecas: null }); }
else {
var R = A.grade, S = 0, T = (A.mod - 10 + G) / A.mod, U = (N + G) / T, V = Math.round(U / R) * R;
[V, (U > V ? V + R : V - R)].forEach(function (X) {
if (X < R) return;
var Y = Math.max(1, Math.ceil(X / A.mod)), Z = N - (X - 10 * Y + (Y - 1) * G), _ = k(Z, Y, J.ini, J.fim);
if (_ == null) return;
W(X, (N + G) / X, _, false); S++;
});
if (!S) W(Math.floor(U / R) * R + R, T, 60, true);
}
function W(X, Y, Z, _) {
var $ = A.grade, aa = {}, ba; aa[0] = I;
for (ba = 0; ba < X; ba += $) {
if (aa[ba] == null) continue;
var ca = aa[ba];
for (var da = 0; da < A.pecas.length; da++) {
var ea = A.pecas[da], fa = ba + ea.m; if (fa > X || (_ && fa >= X)) continue;
var ga = ba === 0, ha = fa === X, ia = ga && (J.ini === "livre" || J.ini === "vao"), ja = ha && (J.fim === "livre" || J.fim === "vao"), ka = ea.custo;
if (ea.papel === "meio" && (ia || ja)) ka = 1;
if (ea.papel === "compensador" && (ga || ha)) ka += 8;
if (ea.papel === "amarracao-l") { if ((ga && J.pecaIni === "amarracao-l") || (ha && J.pecaFim === "amarracao-l")) ka = 0; else if (ia || ja) ka += 4; }
if (ga && J.pecaIni && J.pecaIni !== ea.papel) ka += 25;
if (ha && J.pecaFim && J.pecaFim !== ea.papel) ka += 25;
var la = [{ papel: ea.papel, c: ea.c }];
if (ha) { Q.push({ de: ca, custo: ka + Z, pecas: la }); continue; }
if (aa[fa] == null) aa[fa] = E(J.x0 + fa * Y, J.x0 + fa * Y - G / 2);
C[ca].sai.push({ p: aa[fa], custo: ka, pecas: la, item: K });
}
if (_) { var ma = N - ba * Y; if (ma >= 25 && ma <= A.pecas[0].c + 1) Q.push({ de: ca, custo: 60 + Z + (ma < 90 ? 20 : 0), pecas: [{ papel: "cortado", c: ma }] }); }
}
}
P = E(J.x1, M);
Q.forEach(function (X) { C[X.de].sai.push({ p: P, custo: X.custo, pecas: X.pecas, item: K }); });
I = P;
});
C.fim = I;
return C;
}
function m(z, A) {
if (!A) A = [{ x: 0, q: null, sai: [], e: 0 }], A.fim = 0;
var B = z.length, C = A.length, D = new Array(B * C), E = new Array(B * C), F, G, H;
for (F = 0; F < D.length; F++) D[F] = h;
D[0] = 0;
for (F = 0; F < B; F++) for (G = 0; G < C; G++) {
H = F * C + G; var I = D[H]; if (I >= h) continue;
var J = z[F], K = A[G], L = G === A.fim || (F !== z.fim && J.x <= K.x), M = L ? J.sai : K.sai;
for (var N = 0; N < M.length; N++) {
var O = M[N], P = L ? z[O.p] : A[O.p], Q = L ? K : J, R = I + O.custo + P.e;
if (P.q != null && Q.q != null) R += i(Math.abs(P.q - Q.q));
var S = L ? O.p * C + G : F * C + O.p;
if (R < D[S] - 1e-9) { D[S] = R; E[S] = [H, L ? 0 : 1, O]; }
}
}
H = z.fim * C + A.fim; var T = { custo: D[H], a: [], b: [] };
if (D[H] >= h) return T;
while (E[H]) { var U = E[H]; (U[1] ? T.b : T.a).push(U[2]); H = U[0]; }
T.a.reverse(); T.b.reverse();
return T;
}
function n(z, A, B) {
var C = { pecas: [], juntas: [], fora: [] }, D = {};
A.forEach(function (E) { if (E.pecas) (D[E.item] = D[E.item] || []).push(E.pecas[0]); });
z.forEach(function (E, F) {
if (E.ini === "junta" && !E.colado) C.juntas.push(E.x0 - B.j / 2);
if (E.fim === "junta") C.juntas.push(E.x1 + B.j / 2);
var G = D[F] || []; if (!G.length) return;
if (E.fixa) { C.pecas.push({ papel: E.fixa, c: E.c, x: E.x0, item: F, ponta: E.ponta || "" }); return; }
var H = 0; G.forEach(function (M) { H += M.c; });
var I = G.length, J = (E.x1 - E.x0) - H - (I - 1) * B.j, K = j(J, I, E.ini, E.fim);
if (Math.abs(K.d) >= h) K = { d: 0, g: 0, ok: true };
var L = E.x0 + (E.ini === "junta" ? K.d : (E.ini === "face" ? 0 : K.g));
G.forEach(function (M, N) {
C.pecas.push({ papel: M.papel, c: M.c, x: L, item: F, ponta: (N === 0 && E.pecaIni ? "ini" : (N === I - 1 && E.pecaFim ? "fim" : "")) });
L += M.c + B.j + K.d;
if (N < I - 1) C.juntas.push(L - (B.j + K.d) / 2);
});
if (!K.ok) C.fora.push({ x0: E.x0, x1: E.x1, junta: B.j + K.d, sobra: J, limite: K.flex * d });
});
C.juntas.sort(function (E, F) { return E - F; });
return C;
}
function o(z, A) { while (A) { var B = z % A; z = A; A = B; } return z; }
function p(z, A, B) {
var C = A.unidade(z.pecas.inteiro); if (!C) return null;
var D = { j: B, mod: Math.round(C.c * 1000) + 10, pecas: [], ids: {}, grade: 0, L: 0 };
function E(G, H, I) {
var J = z.pecas[G] && A.unidade(z.pecas[G]); if (!J) return;
var K = Math.round(J.c * 1000), L = K + 10;
if (H === "amarracao-l") { D.L = K; if (L % 50) { D.ids[H + "|" + K] = J.id; D.Lfixo = true; return; } }
D.grade = o(D.grade, L); D.ids[H + "|" + K] = J.id; D.pecas.push({ papel: H, c: K, m: L, custo: I });
}
E("inteiro", "inteiro", 0); E("amarracao-l", "amarracao-l", 8); E("meio", "meio", 6); E("comp9", "compensador", 14); E("comp4", "compensador", 18);
var F = z.pecas["amarracao-t"] && A.unidade(z.pecas["amarracao-t"]);
D.T = F ? Math.round(F.c * 1000) : 0; if (F) D.ids["amarracao-t|" + D.T] = F.id;
return D.grade >= 25 ? D : null;
}
function q(z, A) {
var B = [], C = new Array(z.length), D = 0;
z.forEach(function (E, F) { var G = B[B.length - 1]; if (G && G.sig === E.sig) G.fim = F; else B.push({ sig: E.sig, ini: F, fim: F, n: E.itens.length }); });
B.slice().sort(function (E, F) { return F.n - E.n || E.ini - F.ini; }).forEach(function (E) {
var F = E.ini, G = E.fim > E.ini;
function H(N) {
var O = { viz: [], igual: null, cobrir: z[F + N].cobrir }, P = (E.fim - E.ini) % 2;
if (N === 0 && C[E.ini - 1]) O.viz.push(C[E.ini - 1].juntas);
if (P === N && C[E.fim + 1]) O.viz.push(C[E.fim + 1].juntas);
[E.ini - 1, E.ini - 2, E.fim + 1, E.fim + 2].forEach(function (Q) { if (!O.igual && C[Q] && z[Q].par === z[F + N].par) O.igual = C[Q].juntas; });
return O;
}
var I = l(z[F].itens, A, H(0)), J = G ? l(z[F + 1].itens, A, H(1)) : null, K = m(I, J);
D += K.custo;
for (var L = E.ini; L <= E.fim; L++) { var M = (L - E.ini) % 2; C[L] = n(z[L].itens, M ? K.b : K.a, A); }
});
return { fiadas: C, custo: D };
}
function r(z, A, B, C, D, E) {
var F = E.j, G = [{ x0: z.x, x1: A.x, ini: z.tipo, fim: A.tipo, pecaIni: z.peca, pecaFim: A.peca }], H = [];
B.forEach(function (J) {
var K = [];
G.forEach(function (L) {
if (J[1] <= L.x0 || J[0] >= L.x1) { K.push(L); return; }
if (J[0] > L.x0 + 1) K.push({ x0: L.x0, x1: J[0], ini: L.ini, fim: J[2], pecaIni: L.pecaIni, pecaFim: null });
if (J[1] < L.x1 - 1) K.push({ x0: J[1], x1: L.x1, ini: J[2], fim: L.fim, pecaIni: null, pecaFim: L.pecaFim });
});
G = K;
});
var I = [];
G.forEach(function (J) {
function K(P) { return P === "amarracao-t" ? E.T : (P === "amarracao-l" && E.Lfixo ? E.L : 0); }
var L = J.pecaIni, M = J.pecaFim, N = K(L), O = K(M);
if (L === "amarracao-t" || N || (L && !E.L)) J.pecaIni = null;
if (M === "amarracao-t" || O || (M && !E.L)) J.pecaFim = null;
if (N && J.x1 - J.x0 >= N + 60) { I.push({ fixa: L, c: N, x0: J.x0, x1: J.x0 + N, ini: J.ini, fim: "junta", ponta: "ini" }); J = { x0: J.x0 + N + F, x1: J.x1, ini: "junta", fim: J.fim, pecaFim: J.pecaFim, colado: true }; }
if (O && J.x1 - J.x0 >= O + 60) { I.push({ x0: J.x0, x1: J.x1 - O - F, ini: J.ini, fim: "junta", pecaIni: J.pecaIni, colado: J.colado }); I.push({ fixa: M, c: O, x0: J.x1 - O, x1: J.x1, ini: "junta", colado: true, fim: J.fim, ponta: "fim" }); return; }
I.push(J);
});
G = I;
C.forEach(function (J) {
var K = J - E.T / 2, L = J + E.T / 2, M = false;
if (E.T && !D.some(function (N) { return N[0] < L && N[1] > K; })) G = [].concat.apply([], G.map(function (N) {
if (M || N.fixa || K < N.x0 - 1 || L > N.x1 + 1) return [N];
var O = K - N.x0, P = N.x1 - L, Q = N.pecaIni ? 350 : 50, R = N.pecaFim ? 350 : 50;
if ((O > 13 && O < Q) || (P > 13 && P < R)) return [N];
M = true; var S = [];
if (O > 13) S.push({ x0: N.x0, x1: K - F, ini: N.ini, fim: "junta", pecaIni: N.pecaIni, colado: N.colado });
S.push({ fixa: "amarracao-t", c: E.T, x0: K, x1: L, ini: O > 13 ? "junta" : N.ini, colado: O > 13 || N.colado, fim: P > 13 ? "junta" : N.fim });
if (P > 13) S.push({ x0: L + F, x1: N.x1, ini: "junta", colado: true, fim: N.fim, pecaFim: N.pecaFim });
return S;
}));
if (!M) H.push(J);
});
return { itens: G, cobrir: H };
}
function s(z) {
var A = [], B = [];
function C(R) { var S = R.p2.x - R.p1.x, T = R.p2.y - R.p1.y, U = Math.sqrt(S * S + T * T) || 1; return { x: S / U, y: T / U, L: U }; }
function D(R, S) { var T = C(R), U = C(S); return Math.abs(T.x * U.y - T.y * U.x) < 0.17; }
function E(R, S) {
var T = C(R), U = C(S), V = T.x * U.y - T.y * U.x; if (Math.abs(V) < 0.17) return null;
var W = ((S.p1.x - R.p1.x) * U.y - (S.p1.y - R.p1.y) * U.x) / V, X = ((S.p1.x - R.p1.x) * T.y - (S.p1.y - R.p1.y) * T.x) / V;
return { x: R.p1.x + T.x * W, y: R.p1.y + T.y * W, sa: W, sb: X, La: T.L, Lb: U.L };
}
function F(R, S) {
var T = R.info, U = S.info; if (R === S || !T || !U || !(T.H > 0) || !(U.H > 0)) return true;
return Math.min(T.y0 + T.H, U.y0 + U.H) - Math.max(T.y0, U.y0) >= Math.min(0.4, Math.min(T.H, U.H) / 2) - 1e-6;
}
function G(R, S, T, U, V, W, X) {
var Y = null; A.forEach(function (Z) {
if (!Y && Math.sqrt((Z.x - R.x) * (Z.x - R.x) + (Z.y - R.y) * (Z.y - R.y)) < 0.11 && Z.r.every(function (_) { return F(_.w, S) && F(_.w, V); })) Y = Z;
});
if (!Y) { Y = { x: R.x, y: R.y, r: [] }; A.push(Y); }
[{ w: S, q: T, s: U }, { w: V, q: W, s: X }].forEach(function (Z) { if (!Y.r.some(function (_) { return _.w === Z.w; })) Y.r.push(Z); });
}
for (var H = 0; H < z.length; H++) for (var I = H + 1; I < z.length; I++) {
var J = z[H], K = z[I]; if (!F(J, K)) continue;
var L = E(J, K);
if (!L) {
["p1", "p2"].forEach(function (R) { ["p1", "p2"].forEach(function (S) {
if (J.solto && K.solto && J.solto[R] && K.solto[S]) return;
var T = J[R], U = K[S]; if (Math.sqrt((T.x - U.x) * (T.x - U.x) + (T.y - U.y) * (T.y - U.y)) < 0.05) G(T, J, R, null, K, S, null);
}); });
continue;
}
var M = K.l / 2 + 0.03, N = J.l / 2 + 0.03;
if (L.sa < -M || L.sa > L.La + M || L.sb < -N || L.sb > L.Lb + N) continue;
var O = Math.abs(L.sa) <= M ? "p1" : (Math.abs(L.sa - L.La) <= M ? "p2" : null), P = Math.abs(L.sb) <= N ? "p1" : (Math.abs(L.sb - L.Lb) <= N ? "p2" : null);
G(L, J, O, L.sa, K, P, L.sb);
}
A.forEach(function (R) {
var S = [];
R.r.forEach(function (X) {
var Y = S.filter(function (Z) { return D(Z[0].w, X.w); })[0];
if (Y) Y.push(X); else S.push([X]);
});
S = S.map(function (X) {
var Y = X.filter(function (Z) { return !Z.q; })[0];
if (Y) return { tipo: "corpo", w: Y.w, s: Q(Y.w, R), l: Y.w.l };
if (X.length > 1 && T(X[0], X[1]) < 0) return { tipo: "par", a: X[0], b: X[1], l: X[0].w.l };
return { tipo: "ponta", a: X[0], l: X[0].w.l };
});
function T(X, Y) { var Z = U(X), _ = U(Y); return Z.x * _.x + Z.y * _.y; }
function U(X) { var Y = C(X.w), Z = X.q === "p1" ? 1 : -1; return { x: Y.x * Z, y: Y.y * Z }; }
function V(X) { return X.tipo === "ponta" ? 1 : 0; }
S.sort(function (X, Y) { return V(X) - V(Y); });
if (S.length === 1) { if (S[0].tipo === "par") B.push({ tipo: "C", x: R.x, y: R.y, linhas: S, v: 0 }); return; }
var W = S[0].tipo === "ponta" ? "L" : (S[1].tipo === "ponta" ? "T" : "X");
B.push({ tipo: W, x: R.x, y: R.y, linhas: S, v: 0 });
});
function Q(R, S) { var T = C(R); return (S.x - R.p1.x) * T.x + (S.y - R.p1.y) * T.y; }
B.sNo = Q;
u(B);
return B;
}
function t(z) { var A = []; z.linhas.forEach(function (B, C) { [B.w, B.a && B.a.w, B.b && B.b.w].forEach(function (D, E) { if (D) A.push({ w: D, i: C, b: E === 2 }); }); }); return A; }
function u(z) {
z.forEach(function (A, B) {
var C = t(A), D = Math.min.apply(null, C.map(function (L) { return L.w.info ? L.w.info.y0 : 0; }));
for (var E = 0; E < z.length && !A.segue; E++) {
var F = z[E]; if (E === B || F.tipo !== A.tipo || Math.abs(F.x - A.x) > 0.02 || Math.abs(F.y - A.y) > 0.02) continue;
var G = t(F), H = Math.min.apply(null, G.map(function (L) { return L.w.info ? L.w.info.y0 : 0; }));
if (H > D + 0.01 || (H > D - 0.01 && E > B)) continue;
var I = C.map(function (L) { return G.filter(function (M) { return M.w === L.w || (L.w.chave && M.w.chave === L.w.chave); })[0]; });
var J = C.map(function (L, M) { return M; }).filter(function (L) { return I[L] && I[L].w === C[L].w; })[0];
if (J == null && (G.length !== C.length || I.some(function (L) { return !L; }))) continue;
var K = J == null ? 0 : J;
A.segue = { n: F, inv: A.tipo === "C" ? C[K].b !== I[K].b : C[K].i !== I[K].i };
}
});
}
function v(z) { z.forEach(function (A) { var B = false, C = A, D = 0; while (C.segue && D++ < 200) { if (C.segue.inv) B = !B; C = C.segue.n; } if (C !== A) A.v = B ? 1 - C.v : C.v; }); }
function w(z, A) {
v(z);
Object.keys(A).forEach(function (F) { var G = A[F].entrada; G.ini = { tipo: "livre" }; G.fim = { tipo: "livre" }; G.interrupcoes = []; G.fixas = []; G.telas = []; });
z.forEach(function (F) {
if (F.tela) { C(F); return; }
F.linhas.slice(0, 2).forEach(function (G, H) {
var I = F.linhas[1 - H], J = H === 0 ? F.v : 1 - F.v;
if (F.tipo === "C") {
var K = 0.0975;
E(F, G.a, J, K * 2, "C", null, K, -K); E(F, G.b, 1 - J, K * 2, "C", null, K, -K); return;
}
if (G.tipo === "corpo") {
var L = A[G.w.id].entrada, M = G.w.junta || 0.01;
L.interrupcoes.push({ x0: G.s - I.l / 2 - M, x1: G.s + I.l / 2 + M, paridade: 1 - J }); L.fixas.push({ x: G.s, paridade: J, papel: "amarracao-t" });
} else if (G.tipo === "par") {
var N = G.a.w.T || 0.39, O = N / 2;
E(F, G.a, J, I.l, F.tipo, "amarracao-t", O, -I.l / 2); E(F, G.b, 9, I.l, F.tipo, null, 0, -I.l / 2, J, -O);
} else E(F, G.a, J, I.l, F.tipo, "amarracao-l", I.l / 2, -I.l / 2);
});
B(F);
});
function B(F) { F.linhas.slice(2).forEach(function (G) { [G.a, G.b].forEach(function (H) { if (H) { E(F, H, 9, F.linhas[0].l, F.tipo, null, 0, -F.linhas[0].l / 2); if (F.telaExtra) D(H.w, H, F.linhas[0], F.telaExtra, F); } }); }); }
function C(F) {
var G = F.tela.motivo;
if (F.tipo === "C") { var H = F.linhas[0], I = (H.a.w.junta || 0.01) / 2; E(F, H.a, 9, 0, "C", null, 0, I); E(F, H.b, 9, 0, "C", null, 0, I); D(H.a.w, H.a, H, G, F, true, H.b.w); return; }
var J = F.linhas[F.tela.dom], K = F.linhas[1 - F.tela.dom];
if (J.tipo === "ponta") E(F, J.a, 2, K.l, F.tipo, null, K.l / 2, 0);
else if (J.tipo === "par") { E(F, J.a, 0, J.l, "C", null, 0.0975, -0.0975); E(F, J.b, 1, J.l, "C", null, 0.0975, -0.0975); }
if (K.tipo === "corpo") {
var L = K.w.junta || 0.01; A[K.w.id].entrada.interrupcoes.push({ x0: K.s - J.l / 2 - L, x1: K.s + J.l / 2 + L });
D(K.w, { s: K.s, sent: 1 }, J, G, F); D(K.w, { s: K.s, sent: -1 }, J, G, F);
} else [K.a, K.b].forEach(function (M) { if (M) { E(F, M, 9, J.l, F.tipo, null, 0, -J.l / 2); D(M.w, M, J, G, F); } });
B(F);
}
function D(F, G, H, I, J, K, L) {
var M = a.AlvTela || (typeof require === "function" ? require("./alvtela.js") : null); if (!M) return;
var N = L || (H.w || H.a.w), O = F.info || {}, P = N.info || {}, Q = (P.y0 || 0) - (O.y0 || 0);
A[F.id].entrada.telas.push(M.noEncontro({ s: G.s != null && G.sent ? G.s : z.sNo(F, J), sent: G.sent || (G.q === "p1" ? 1 : -1), meia: H.l / 2, l: F.l, l2: N.l, motivo: I, com: N.id, emLinha: !!K,
dobra: Math.abs((O.a || 0) - (P.a || 0)) > 0.002 || (O.a && Math.abs(Q / (O.a + 0.01) - Math.round(Q / (O.a + 0.01))) > 0.05), desde: Math.max(0, Q), ate: P.H ? Q + P.H : null,
semY: K ? [] : ((A[N.id] && A[N.id].entrada.vaos) || []).filter(function (R) { var S = z.sNo(N, J); return S > R.x0 - F.l / 2 && S < R.x1 + F.l / 2; }).map(function (R) { return { y0: Q + (R.y0 || 0), y1: Q + R.y1 }; }) }));
}
function E(F, G, H, I, J, K, L, M, N, O) {
var P = G.w, Q = z.sNo(P, F), R = Math.sqrt((P.p2.x - P.p1.x) * (P.p2.x - P.p1.x) + (P.p2.y - P.p1.y) * (P.p2.y - P.p1.y));
var S = G.q === "p1" ? -Q : Q - R;
var T = { tipo: J, passa: H === 2 ? "sempre" : H === 0 ? "par" : (H === 1 ? "impar" : "nunca"), t: I, d: S, fiadas: [0, 1].map(function (U) {
if (H === 2) return { e: S + L, tipo: "livre", peca: null };
return U === H ? { e: S + L, tipo: "face", peca: K } : { e: S + (U === N ? O : M), tipo: "junta", peca: null };
}) };
A[P.id].entrada[G.q === "p1" ? "ini" : "fim"] = T;
}
}
function x(z, A, B) {
var C = {}, D = {};
z.forEach(function (L, M) { L.linhas.forEach(function (N) { [N.w, N.a && N.a.w, N.b && N.b.w].forEach(function (O) { if (O) { var P = D[O.id] = D[O.id] || []; if (P.indexOf(M) < 0) P.push(M); } }); }); });
function E(L) {
var M = L + ":" + (D[L] || []).map(function (N) { return z[N].v; }).join("");
if (C[M] == null) C[M] = B(A[L].entrada);
return C[M];
}
function F(L) { return Object.keys(D).filter(function (M) { return D[M].indexOf(L) >= 0; }); }
function G(L) { w(z, A); return L.reduce(function (M, N) { return M + E(N); }, 0); }
var H = Object.keys(D), I = true, J = 0;
function K(L) {
var M = {}; L.forEach(function (O) { F(O).forEach(function (P) { M[P] = 1; }); }); M = Object.keys(M);
var N = G(M); L.forEach(function (O) { z[O].v = 1 - z[O].v; });
if (G(M) < N - 0.5) { I = true; return; }
L.forEach(function (O) { z[O].v = 1 - z[O].v; });
}
while (I && J++ < 8) {
I = false;
z.forEach(function (L, M) { if (!L.segue) K([M]); });
H.forEach(function (L) { var M = D[L].filter(function (O) { return !z[O].segue; }); if (M.length > 1) { K(M.slice()); for (var N = 0; N < M.length - 1; N++) K([M[N], M[N + 1]]); } });
}
w(z, A);
return G(H);
}
var y = { TOL_J: d, custoJunta: i, catalogo: p, itensDe: r, resolver: q, nos: s, aplicar: w, acertarParidades: x };
a.AlvPaginador = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
