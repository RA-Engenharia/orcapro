/*RA:c1ce40d064a37549c77e98a9e2e052ce:55148412e2087a09ff66b7a760adc073*/
(function (a) {
"use strict";
var b = { folgaM: 30, profLeito: 1.0, largMargem: 30, iMinLeito: 0.0005, iterMax: 6000, tol: 0.0005, omega: 1.75 };
function c(w) { return typeof w === "number" && isFinite(w); }
function d(w) { return Math.round(w * 100) / 100; }
function e(w) { return Math.round(w * 1000) / 1000; }
function f(w, x, y) {
var z = y ? y.length : 0, A = false, B, C;
for (B = 0, C = z - 1; B < z; C = B++) {
if (((y[B].z > x) !== (y[C].z > x)) && (w < (y[C].x - y[B].x) * (x - y[B].z) / (y[C].z - y[B].z) + y[B].x)) A = !A;
}
return A;
}
function g(w, x) {
var y = {}, z;
for (z = 0; z < w.length; z++) { var A = Math.floor(w[z].x / x) + "," + Math.floor(w[z].z / x); (y[A] || (y[A] = [])).push(z); }
return { H: y, cel: x };
}
function h(w, x, y, z, A, B) {
var C = w.cel, D = Math.floor((y - A) / C), E = Math.floor((y + A) / C), F = Math.floor((z - A) / C), G = Math.floor((z + A) / C), H, I, J, K, L = A * A;
for (H = D; H <= E; H++) for (I = F; I <= G; I++) {
K = w.H[H + "," + I]; if (!K) continue;
for (J = 0; J < K.length; J++) { var M = x[K[J]], N = M.x - y, O = M.z - z, P = N * N + O * O; if (P <= L) B(K[J], Math.sqrt(P)); }
}
}
function i(w) {
var x = w.length; if (x < 2) return 0;
var y = Infinity, z = -Infinity, A = Infinity, B = -Infinity, C;
w.forEach(function (J) { y = Math.min(y, J.x); z = Math.max(z, J.x); A = Math.min(A, J.z); B = Math.max(B, J.z); });
var D = Math.max(1, Math.sqrt(Math.max(1, (z - y) * (B - A)) / x) * 2), E = g(w, D), F = Math.max(1, Math.floor(x / 400)), G = [];
for (C = 0; C < x; C += F) {
var H = Infinity, I = w[C];
h(E, w, I.x, I.z, D * 3, function (J, K) { if (J !== C && K < H) H = K; });
if (isFinite(H)) G.push(H);
}
G.sort(function (J, K) { return J - K; });
return G.length ? G[Math.floor(G.length / 2)] : D / 2;
}
function j(w, x, y) {
y = y || {};
return w.map(function (z, A) {
var B = !!(x && x[A]);
(y.mata || []).forEach(function (C) { if (!B && C && C.length >= 3 && f(z.x, z.z, C)) B = true; });
(y.desmarca || []).forEach(function (C) { if (B && C && C.length >= 3 && f(z.x, z.z, C)) B = false; });
return B;
});
}
function k(w, x, y) {
y = y || {};
var z = w.length, A = w.map(function (ba) { return ba.y; }), B = x.map(function (ba) { return !ba; }), C = y.espacamento || i(w), D, E;
var F = 0; x.forEach(function (ba) { if (ba) F++; });
var G = { y: A, resolvido: B.slice(), semChao: 0, iter: 0, residuo: 0, nRemovidos: F, espacamento: C };
if (!F || !C) return G;
var H = C * 1.5, I = g(w, H), J = [];
for (D = 0; D < z; D++) {
var K = [];
if (x[D]) h(I, w, w[D].x, w[D].z, H, function (ba, ca) { if (ba !== D && ca > 1e-9) K.push([ba, 1 / ca]); });
J.push(K);
}
var L = [], M = B.slice();
for (D = 0; D < z; D++) if (x[D]) L.push(D);
var N = true;
while (N && L.length) {
N = false; var O = [], P = [];
L.forEach(function (ba) {
var ca = 0, da = 0; J[ba].forEach(function (ea) { if (M[ea[0]]) { ca += A[ea[0]] * ea[1]; da += ea[1]; } });
if (da > 0) { A[ba] = ca / da; O.push(ba); } else P.push(ba);
});
O.forEach(function (ba) { M[ba] = true; G.resolvido[ba] = true; });
if (O.length) N = true;
L = P;
}
G.semChao = L.length;
L.forEach(function (ba) { G.resolvido[ba] = false; });
var Q = []; for (D = 0; D < z; D++) if (x[D] && G.resolvido[D]) Q.push(D);
var R = y.omega || b.omega, S = y.tol || b.tol, T = y.iterMax || b.iterMax, U, V;
for (U = 0; U < T; U++) {
V = 0;
for (E = 0; E < Q.length; E++) {
var W = Q[E], X = 0, Y = 0, Z = J[W];
for (var _ = 0; _ < Z.length; _++) if (M[Z[_][0]]) { X += A[Z[_][0]] * Z[_][1]; Y += Z[_][1]; }
if (Y > 0) { var $ = A[W] + R * (X / Y - A[W]); V = Math.max(V, Math.abs($ - A[W])); A[W] = $; }
}
if (V < S) { U++; break; }
}
G.iter = U; G.residuo = V;
if (y.limitarPeloDsm !== false) for (E = 0; E < Q.length; E++) { var aa = Q[E]; if (A[aa] > w[aa].y) { A[aa] = w[aa].y; G.mantidos = (G.mantidos || 0) + 1; } }
return G;
}
function l(w) { var x = [0], y; for (y = 1; y < w.length; y++) x.push(x[y - 1] + Math.sqrt(Math.pow(w[y].x - w[y - 1].x, 2) + Math.pow(w[y].z - w[y - 1].z, 2))); return x; }
function m(w, x, y, z) {
var A = { d: Infinity, s: 0 }, B;
for (B = 0; B + 1 < y.length; B++) {
var C = y[B].x, D = y[B].z, E = y[B + 1].x, F = y[B + 1].z, G = E - C, H = F - D, I = (G * G + H * H) > 0 ? ((w - C) * G + (x - D) * H) / (G * G + H * H) : 0;
I = Math.max(0, Math.min(1, I));
var J = C + I * G, K = D + I * H, L = Math.sqrt(Math.pow(w - J, 2) + Math.pow(x - K, 2));
if (L < A.d) A = { d: L, s: z[B] + I * Math.sqrt(G * G + H * H) };
}
return A;
}
function n(w) { w = Math.max(0, Math.min(1, w)); return w * w * (3 - 2 * w); }
function o(w, x, y, z) {
z = z || {};
var A = c(z.profLeito) ? z.profLeito : b.profLeito, B = c(z.largMargem) ? z.largMargem : b.largMargem, C = c(z.iMinLeito) ? z.iMinLeito : b.iMinLeito;
var D = z.espacamento || i(w), E = (y && y.pts) || [];
if (E.length < 2 || !D) return { ok: false, motivo: "O curso d'água precisa de 2 pontos ou mais." };
var F = l(E), G = F[F.length - 1], H = g(w, Math.max(1, D * 1.5)), I = {}, J = Math.max(2, Math.ceil(G / (D / 2))), K, L;
for (K = 0; K <= J; K++) {
var M = G * K / J, N = p(E, F, M), O = Infinity, P = -1;
h(H, w, N.x, N.z, D * 1.2, function (ra, sa) { if (sa < O) { O = sa; P = ra; } });
if (P >= 0) I[P] = true;
}
var Q = Object.keys(I).map(Number);
if (Q.length < 2) return { ok: false, motivo: "O curso d'água quase não cai sobre a superfície (menos de 2 pontos da grade): desenhe-o dentro da área." };
var R = Q.map(function (ra) { var sa = m(w[ra].x, w[ra].z, E, F); return { j: ra, s: sa.s, ref: x[ra] }; }).sort(function (ra, sa) { return ra.s - sa.s; });
var S = y.sentido === -1 ? -1 : y.sentido === 1 ? 1 : 0, T = false, U = null;
var V = Math.max(1, Math.floor(R.length / 3)), W = 0, X = 0;
for (L = 0; L < V; L++) { W += R[L].ref; X += R[R.length - 1 - L].ref; }
W /= V; X /= V;
if (!S) {
T = true;
if (Math.abs(W - X) < 0.05) { S = 1; U = "Não deu para deduzir o sentido da água (as pontas do curso estão na mesma cota): confira a seta."; }
else S = X < W ? 1 : -1;
} else if (y.conferir && Math.abs(W - X) >= 2 && ((S === 1) !== (X < W))) {
if (y.trocarSeContra) { S = -S; T = true; U = "O sentido do OSM (" + (y.nome || "curso") + ") ia contra o terreno (jusante " + d(Math.abs(W - X)) + " m mais alta): usei o sentido do terreno. Confira a seta."; }
else U = "O sentido da água dado (" + (y.nome || "OSM") + ") vai contra o terreno: a ponta de jusante é " + d(Math.abs(W - X)) + " m mais alta. Confira a seta (botão Inverter).";
}
var Y = S === 1 ? R.slice() : R.slice().reverse();
var Z = [], _ = [], $ = null, aa = 0;
Y.forEach(function (ra, sa) {
var ta = ra.ref - A;
if (sa > 0) { var ua = Math.max(1, Math.abs(ra.s - aa)); ta = Math.min(ta, $ - C * ua); }
Z.push(ta); $ = ta; aa = ra.s;
});
var ba = x.slice(), ca = [], da = 0, ea = [];
Y.forEach(function (ra, sa) { ba[ra.j] = Z[sa]; ca.push(ra.j); _.push({ s: ra.s, delta: ra.ref - Z[sa] }); da = Math.max(da, ra.ref - Z[sa]); });
var fa = _.slice().sort(function (ra, sa) { return ra.s - sa.s; });
function ga(ra) {
if (ra <= fa[0].s) return fa[0].delta; if (ra >= fa[fa.length - 1].s) return fa[fa.length - 1].delta;
for (var sa = 0; sa + 1 < fa.length; sa++) if (ra >= fa[sa].s && ra <= fa[sa + 1].s) { var ta = fa[sa + 1].s > fa[sa].s ? (ra - fa[sa].s) / (fa[sa + 1].s - fa[sa].s) : 0; return fa[sa].delta + ta * (fa[sa + 1].delta - fa[sa].delta); }
return fa[0].delta;
}
if (B > 0) {
var ha = {}; ca.forEach(function (ra) { ha[ra] = true; });
var ia = Infinity, ja = -Infinity, ka = Infinity, la = -Infinity;
E.forEach(function (ra) { ia = Math.min(ia, ra.x); ja = Math.max(ja, ra.x); ka = Math.min(ka, ra.z); la = Math.max(la, ra.z); });
for (K = 0; K < w.length; K++) {
var ma = w[K]; if (ha[K] || ma.x < ia - B || ma.x > ja + B || ma.z < ka - B || ma.z > la + B) continue;
var na = m(ma.x, ma.z, E, F); if (na.d >= B) continue;
var oa = ga(na.s) * (1 - n(na.d / B));
if (oa > 0.02) { ba[K] = x[K] - oa; ea.push(K); }
}
}
if (da > Math.max(3, 3 * A)) U = (U ? U + " " : "") + "O leito ficou até " + d(da) + " m abaixo das margens (o terreno de referência sobe a jusante ou o sentido está errado): confira a seta e a profundidade.";
var pa = 0; if (Y.length > 1) { var qa = Math.abs(Y[Y.length - 1].s - Y[0].s); pa = qa > 0 ? (Z[0] - Z[Z.length - 1]) / qa : 0; }
return { ok: true, y: ba, leito: ca, marg: ea, ordem: Y.map(function (ra) { return ra.j; }), cotas: Z, sentido: S, deduzido: T, aviso: U, nLeito: ca.length, declMedia: pa, maiorFundura: da };
}
function p(w, x, y) {
var z; for (z = 0; z + 1 < w.length; z++) if (y <= x[z + 1] || z + 2 === w.length) { var A = x[z + 1] - x[z], B = A > 0 ? Math.max(0, Math.min(1, (y - x[z]) / A)) : 0; return { x: w[z].x + B * (w[z + 1].x - w[z].x), z: w[z].z + B * (w[z + 1].z - w[z].z) }; }
return w[0];
}
function q(w, x) {
x = x || {};
var y = w.length, z = j(w, x.remover, x.marcas), A = i(w);
var B = k(w, z, { espacamento: A }), C = B.y, D = [], E;
var F = 0; for (E = 0; E < y; E++) { D.push(z[E] && B.resolvido[E] ? "r" : ""); if (D[E]) F++; }
var G = (x.cursos || []).filter(function (N) { return N && N.pts && N.pts.length >= 2; }), H = [], I = 0, J = 0, K = [], L = {};
G.forEach(function (N, O) {
var P = o(w, C, N, { profLeito: x.profLeito, largMargem: x.largMargem, iMinLeito: x.iMinLeito, espacamento: A });
if (!P.ok) { if (!N.silencioso) H.push("Curso d'água " + (O + 1) + ": " + P.motivo); return; }
if (P.aviso) H.push("Curso d'água " + (N.nome ? N.nome + " " : "") + (O + 1) + ": " + P.aviso);
for (E = 0; E < y; E++) if (P.y[E] < C[E]) C[E] = P.y[E];
P.leito.forEach(function (Q) { D[Q] = "l"; L[Q] = 1; }); P.marg.forEach(function (Q) { if (D[Q] !== "l") D[Q] = "l"; });
I += P.nLeito; J += P.marg.length; K.push({ ordem: P.ordem, cotas: P.cotas, sentido: P.sentido, deduzido: P.deduzido, maiorFundura: d(P.maiorFundura), declMedia: P.declMedia });
});
var M = w.map(function (N, O) { var P = { x: N.x, z: N.z, y: d(C[O]) }; if (D[O]) P.o = D[O]; if (L[O]) P.e = 1; return P; });
if (B.semChao) H.push(B.semChao + " ponto(s) sob mata sem chão aberto em volta ficaram com a cota do satélite (copa).");
return { pontos: M, stats: { nPontos: y, nMascara: B.nRemovidos, nReinterpolados: F, nMantidosDsm: B.mantidos || 0, nSemChao: B.semChao, nLeito: I, nMargem: J, nCursos: G.length, iter: B.iter, residuo: B.residuo, espacamento: A, leitos: K, avisos: H } };
}
function r(w, x, y) {
var z, A;
for (z = 0; z < x; z++) {
var B = [], C = w.length;
if (C < 3) return w;
for (A = 0; A < C; A++) {
var D = w[A], E = w[(A + 1) % C];
if (!y && A === C - 1) break;
B.push({ x: 0.75 * D.x + 0.25 * E.x, z: 0.75 * D.z + 0.25 * E.z }, { x: 0.25 * D.x + 0.75 * E.x, z: 0.25 * D.z + 0.75 * E.z });
}
if (!y) { B.unshift(w[0]); B.push(w[C - 1]); }
w = B;
}
return w;
}
function s(w, x, y) {
if (!w.length || !(x > 0) || !(y > 0)) return [];
var z = w[0].x, A = w[0].z, B = {}, C, D;
w.forEach(function (T) { B[Math.round((T.x - z) / x) + "," + Math.round((T.z - A) / y)] = [Math.round((T.x - z) / x), Math.round((T.z - A) / y)]; });
var E = {}, F = 0;
function G(T, U, V, W) { var X = T + "," + U; (E[X] || (E[X] = [])).push([V, W, false]); F++; }
Object.keys(B).forEach(function (T) {
var U = B[T][0], V = B[T][1];
if (!B[U + "," + (V - 1)]) G(U, V, U + 1, V);
if (!B[(U + 1) + "," + V]) G(U + 1, V, U + 1, V + 1);
if (!B[U + "," + (V + 1)]) G(U + 1, V + 1, U, V + 1);
if (!B[(U - 1) + "," + V]) G(U, V + 1, U, V);
});
var H = [];
for (D in E) {
if (!E.hasOwnProperty(D)) continue;
var I = true;
while (I) {
I = false;
var J = E[D].filter(function (T) { return !T[2]; })[0]; if (!J) break;
var K = D.split(","), L = +K[0], M = +K[1], N = [{ a: L, b: M }], O = J, P = 0;
O[2] = true;
while (P++ < F + 2) {
var Q = O[0], R = O[1];
if (Q === L && R === M) break;
N.push({ a: Q, b: R });
var S = (E[Q + "," + R] || []).filter(function (T) { return !T[2]; })[0];
if (!S) break;
S[2] = true; O = S;
}
if (N.length >= 3) H.push(N);
I = true;
}
}
return H.map(function (T) {
var U = T.length, V = T.filter(function (X, Y) { var Z = T[(Y + U - 1) % U], _ = T[(Y + 1) % U]; return (X.a - Z.a) * (_.b - X.b) - (X.b - Z.b) * (_.a - X.a) !== 0; });
var W = V.map(function (X) { return { x: z + (X.a - 0.5) * x, z: A + (X.b - 0.5) * y }; });
return r(W, 2, true).map(function (X) { return { x: d(X.x), z: d(X.z) }; });
});
}
function t(w, x) {
var y = w.length, z = [], A, B;
for (A = 0; A < y; A++) for (B = A + 1; B < y; B++) { var C = Math.sqrt(Math.pow(w[A].x - w[B].x, 2) + Math.pow(w[A].z - w[B].z, 2)); if (C <= x * 1.6) z.push([C, A, B]); }
z.sort(function (N, O) { return N[0] - O[0]; });
var D = w.map(function (N, O) { return O; }), E = w.map(function () { return 0; }), F = w.map(function () { return []; });
function G(N) { while (D[N] !== N) { D[N] = D[D[N]]; N = D[N]; } return N; }
z.forEach(function (N) { var O = G(N[1]), P = G(N[2]); if (O === P || E[N[1]] >= 2 || E[N[2]] >= 2) return; D[O] = P; E[N[1]]++; E[N[2]]++; F[N[1]].push(N[2]); F[N[2]].push(N[1]); });
var H = {}, I = [];
for (A = 0; A < y; A++) {
if (H[A] || E[A] > 1) continue;
var J = [], K = A, L = -1;
while (K >= 0 && !H[K]) { H[K] = true; J.push({ x: w[K].x, z: w[K].z }); var M = F[K].filter(function (N) { return N !== L; })[0]; L = K; K = M == null ? -1 : M; }
if (J.length >= 2) I.push(r(J, 2, false).map(function (N) { return { x: d(N.x), z: d(N.z) }; }));
}
return I;
}
function u(w, x, y) {
var z = [], A = [], B = [];
(w || []).forEach(function (C) { if (!C) return; if (C.o === "r") z.push(C); else if (C.o === "l") { A.push(C); if (C.e) B.push(C); } });
return { r: s(z, x, y), l: s(A, x, y), eixos: t(B, Math.max(x, y)) };
}
var v = { contornos: u, uniaoDeCelulas: s, linhasDoEixo: t, PADRAO: b, dentro: f, espacamento: i, mascara: j, reinterpolar: k, forcarLeito: o, corrigir: q, projetar: m, comprimentos: l };
a.InfRelevoMata = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
