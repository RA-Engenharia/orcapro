/*RA:2fa2a5b41aef6afa01b7f58dc6ade8ba:7be0dd6d86788cc46606208196a256a9*/
(function (a) {
"use strict";
var b = 0.01;
var c = 0.001;
var d = 0.003;
function e(y) { return typeof y === "number" && isFinite(y); }
function f(y, z) { if (y == null || y === "") return z; var A = Number(y); return isFinite(A) ? A : z; }
function g(y) { return Array.isArray(y) ? y : []; }
function h(y) {
var z = 0;
for (var A = 0, B = y.length; A < B; A++) { var C = y[A], D = y[(A + 1) % B]; z += C[0] * D[1] - D[0] * C[1]; }
return z / 2;
}
function i(y, z, A) {
var B = A[0] - z[0], C = A[1] - z[1], D = B * B + C * C, E = D > 0 ? ((y[0] - z[0]) * B + (y[1] - z[1]) * C) / D : 0;
E = Math.max(0, Math.min(1, E));
var F = z[0] + E * B - y[0], G = z[1] + E * C - y[1];
return Math.sqrt(F * F + G * G);
}
function j(y, z) {
var A = y[0], B = y[1], C = false;
for (var D = 0, E = z.length - 1; D < z.length; E = D++) {
var F = z[D], G = z[E];
if (((F[1] > B) !== (G[1] > B)) && (A < (G[0] - F[0]) * (B - F[1]) / (G[1] - F[1]) + F[0])) C = !C;
}
return C;
}
function k(y, z, A) {
var B = A && e(A.tol) ? A.tol : b;
if (!y || !z || !y.E || !z.E || !y.d || !z.d) return null;
var C = y.d[0] * z.d[1] - y.d[1] * z.d[0], D = Math.abs(C);
if (!(D >= 0.17)) return null;
var E = z.E[0] - y.E[0], F = z.E[1] - y.E[1];
var G = (E * z.d[1] - F * z.d[0]) / C, H = (E * y.d[1] - F * y.d[0]) / C;
var I = f(z.t, 0) / 2 / D + B, J = f(y.t, 0) / 2 / D + B;
if (Math.abs(G) > I || Math.abs(H) > J) return null;
return { X: [y.E[0] + G * y.d[0], y.E[1] + G * y.d[1]], lamA: G, lamB: H };
}
function l(y, z) { return Math.max(f(z, 0.03), f(y, 0) / 2 + b); }
function m(y, z) {
var A = z && z.tol > 0 ? z.tol : c;
var B = z && z.tolArco > 0 ? z.tolArco : d;
var C = [], D = {};
function E(Y) {
var Z = Math.round(Y[0] / A), _ = Math.round(Y[1] / A);
for (var $ = -1; $ <= 1; $++) for (var aa = -1; aa <= 1; aa++) {
var ba = D[(Z + $) + "," + (_ + aa)]; if (!ba) continue;
for (var ca = 0; ca < ba.length; ca++) { var da = C[ba[ca]]; if (Math.abs(da[0] - Y[0]) <= A && Math.abs(da[1] - Y[1]) <= A) return ba[ca]; }
}
C.push([Y[0], Y[1]]); var ea = Z + "," + _; (D[ea] = D[ea] || []).push(C.length - 1);
return C.length - 1;
}
var F = [];
g(y).forEach(function (Y, Z) {
var _ = g(Y && Y.pts).filter(function (la) { return la && e(la[0]) && e(la[1]); });
if (_.length > 1 && Math.abs(_[0][0] - _[_.length - 1][0]) < 1e-12 && Math.abs(_[0][1] - _[_.length - 1][1]) < 1e-12) _ = _.slice(0, -1);
var $ = _.length; if ($ < 3) return;
var aa = [], ba = Y.arcos || null, ca, da;
for (ca = 0; ca < $; ca++) aa[ca] = null;
if (ba) for (ca = 0; ca < $; ca++) { var ea = ba[ca]; if (ea && ea.n > 0 && ea.r > 0) for (da = 0; da < ea.n; da++) aa[(ca + da) % $] = { r: ea.r, horario: !!ea.horario }; }
var fa = _.map(E), ga = h(_) < 0;
for (ca = 0; ca < $; ca++) {
var ha = fa[ca], ia = fa[(ca + 1) % $], ja = aa[ca];
if (ha === ia) continue;
if (ga) { var ka = ha; ha = ia; ia = ka; if (ja) ja = { r: ja.r, horario: !ja.horario }; }
F.push({ u: ha, v: ia, tag: ja, p: Z });
}
});
var G = [];
F.forEach(function (Y) {
var Z = C[Y.u], _ = C[Y.v], $ = _[0] - Z[0], aa = _[1] - Z[1], ba = $ * $ + aa * aa, ca = [], da = Y.tag ? B : A;
var ea = Math.min(Z[0], _[0]) - da, fa = Math.max(Z[0], _[0]) + da, ga = Math.min(Z[1], _[1]) - da, ha = Math.max(Z[1], _[1]) + da;
for (var ia = 0; ia < C.length; ia++) {
if (ia === Y.u || ia === Y.v) continue;
var ja = C[ia]; if (ja[0] < ea || ja[0] > fa || ja[1] < ga || ja[1] > ha) continue;
var ka = ((ja[0] - Z[0]) * $ + (ja[1] - Z[1]) * aa) / ba;
if (!(ka > 0 && ka < 1) || i(ja, Z, _) > da) continue;
ca.push({ t: ka, w: ia });
}
if (!ca.length) { G.push(Y); return; }
ca.sort(function (ma, na) { return ma.t - na.t; });
var la = Y.u;
ca.forEach(function (ma) { if (ma.w !== la) G.push({ u: la, v: ma.w, tag: Y.tag, p: Y.p }); la = ma.w; });
if (la !== Y.v) G.push({ u: la, v: Y.v, tag: Y.tag, p: Y.p });
});
var H = {};
G.forEach(function (Y, Z) {
var _ = H[Y.v + ">" + Y.u];
if (_ && _.length) { G[_.pop()].morta = true; Y.morta = true; return; }
(H[Y.u + ">" + Y.v] = H[Y.u + ">" + Y.v] || []).push(Z);
});
var I = G.filter(function (Y) { return !Y.morta; }), J = {};
I.forEach(function (Y, Z) { (J[Y.u] = J[Y.u] || []).push(Z); });
var K = [], L = [], M = false;
for (var N = 0; N < I.length; N++) {
if (K[N]) continue;
var O = [N], P = N; K[N] = true;
for (var Q = 0; Q <= I.length; Q++) {
var R = I[P], S = R.v;
if (S === I[N].u) break;
var T = (J[S] || []).filter(function (Y) { return !K[Y]; });
if (!T.length) { M = true; break; }
var U = [C[R.v][0] - C[R.u][0], C[R.v][1] - C[R.u][1]], V = T[0], W = -Infinity;
T.forEach(function (Y) {
var Z = I[Y], _ = [C[Z.v][0] - C[Z.u][0], C[Z.v][1] - C[Z.u][1]];
var $ = Math.atan2(U[0] * _[1] - U[1] * _[0], U[0] * _[0] + U[1] * _[1]);
if ($ > W) { W = $; V = Y; }
});
K[V] = true; O.push(V); P = V;
}
L.push(O);
}
var X = [];
L.forEach(function (Y) {
var Z = Y.map(function (za) { return C[I[za].u].slice(); }), _ = Y.map(function (za) { return I[za].tag; }), $ = {};
Y.forEach(function (za) { $[I[za].p] = 1; });
var aa = true;
while (aa && Z.length > 3) {
aa = false;
for (var ba = 0; ba < Z.length && Z.length > 3; ba++) {
var ca = (ba - 1 + Z.length) % Z.length, da = (ba + 1) % Z.length;
if (_[ca] || _[ba]) continue;
var ea = Z[ca], fa = Z[ba], ga = Z[da];
if (i(fa, ea, ga) <= A / 2 || (Math.abs(ea[0] - ga[0]) <= A && Math.abs(ea[1] - ga[1]) <= A)) { Z.splice(ba, 1); _.splice(ba, 1); aa = true; ba--; }
}
}
if (Z.length < 3) return;
var ha = h(Z); if (Math.abs(ha) < A * A) return;
var ia = Z.length, ja = -1;
function ka(za) { return za ? Math.round(za.r * 1e6) + (za.horario ? "h" : "a") : null; }
for (var la = 0; la < ia; la++) { var ma = ka(_[(la - 1 + ia) % ia]), na = ka(_[la]); if (na == null || ma !== na) { ja = la; break; } }
var oa = [], pa = false;
if (ja >= 0) {
if (ja) { Z = Z.slice(ja).concat(Z.slice(0, ja)); _ = _.slice(ja).concat(_.slice(0, ja)); }
for (var qa = 0; qa < ia; qa++) oa[qa] = null;
for (qa = 0; qa < ia;) {
var ra = ka(_[qa]); if (ra == null) { qa++; continue; }
var sa = 1; while (qa + sa < ia && ka(_[qa + sa]) === ra) sa++;
var ta = 0; for (var ua = 0; ua < sa; ua++) { var va = Z[qa + ua], wa = Z[(qa + ua + 1) % ia], xa = Math.sqrt((wa[0] - va[0]) * (wa[0] - va[0]) + (wa[1] - va[1]) * (wa[1] - va[1])); ta += 2 * Math.asin(Math.min(1, xa / (2 * _[qa].r))); }
oa[qa] = { r: _[qa].r, grande: ta > Math.PI + 1e-9, horario: _[qa].horario, n: sa }; pa = true;
qa += sa;
}
}
var ya = { pts: Z, area: ha, de: Object.keys($).map(Number).sort(function (za, Aa) { return za - Aa; }) };
if (pa) ya.arcos = oa;
X.push(ya);
});
if (M) X.quebrou = true;
return X;
}
function n(y) { return g(y).reduce(function (z, A) { return z + h(A.pts || A); }, 0); }
function o(y) { var z = 0; for (var A = 0; A < y.length; A++) { var B = y[A], C = y[(A + 1) % y.length]; z += Math.sqrt((C[0] - B[0]) * (C[0] - B[0]) + (C[1] - B[1]) * (C[1] - B[1])); } return z; }
function p(y) { return y && y.tipoParede && y.tipoParede.id ? "tipo:" + y.tipoParede.id : "generica"; }
function q(y, z) {
var A = z && typeof z.chave === "function" ? z.chave : p;
var B = {}, C = {}, D = {};
g(y).forEach(function (H) { if (H && H.id != null) { var I = String(H.id); B[I] = I; C[I] = H; D[I] = A(H); } });
function E(H) { while (B[H] !== H) { B[H] = B[B[H]]; H = B[H]; } return H; }
function F(H, I) { var J = E(H), K = E(I); if (J === K) return; if (J < K) B[K] = J; else B[J] = K; }
Object.keys(C).forEach(function (H) {
g(C[H].juntas).forEach(function (I) {
var J = I && I.com != null ? String(I.com) : null;
if (J == null || !C[J] || D[H] !== D[J]) return;
if (I.tipo === "I" && Math.abs(f(C[H].espessura, 0) - f(C[J].espessura, 0)) > 5e-4) return;
F(H, J);
});
});
var G = {}; Object.keys(C).forEach(function (H) { G[H] = E(H); });
return G;
}
function r(y, z, A) {
var B = A && A.tol > 0 ? A.tol : c, C = {}, D = [], E = 0, F = {};
g(y).forEach(function (H) {
var I = H && H.fechado && g(H.pts).length >= 3 ? z(H) : null;
if (I == null) { D.push({ c: H }); return; }
if (!C[I]) { C[I] = []; D.push({ g: I }); }
C[I].push(H);
});
var G = [];
D.forEach(function (H) {
if (!H.g) { G.push(H.c); return; }
var I = C[H.g];
if (I.length < 2) { G.push(I[0]); F[H.g] = [I[0].pts]; return; }
var J = m(I, { tol: B }), K = 0, L = 0;
I.forEach(function (P) { K += Math.abs(h(P.pts)); L += o(P.pts); });
var M = !J.quebrou && J.length && Math.abs(n(J) - K) <= Math.max(1e-6, B * L);
if (!M) { I.forEach(function (P) { G.push(P); }); F[H.g] = I.map(function (P) { return P.pts; }); return; }
var N = I[0];
var O = I.filter(function (P) { return P && P.u != null; }).map(function (P) { return { u: P.u, pts: P.pts }; });
J.forEach(function (P) {
var Q = {}; Object.keys(N).forEach(function (R) { if (R !== "pts" && R !== "arcos" && R !== "fechado") Q[R] = N[R]; });
Q.pts = P.pts; Q.fechado = true; if (P.arcos) Q.arcos = P.arcos;
Q.unidos = I.length;
if (O.length) Q.partes = O;
G.push(Q);
});
F[H.g] = J.map(function (P) { return P.pts; });
E += I.length - 1;
});
return { cortes: G, regioes: Object.keys(F).map(function (H) { return F[H]; }), unidos: E };
}
function s(y, z, A) {
var B = A && A.tol > 0 ? A.tol : c;
var C = g(z).map(function (G) {
var H = [Infinity, Infinity, -Infinity, -Infinity], I = [];
g(G).forEach(function (J) { J.forEach(function (K, L) { H[0] = Math.min(H[0], K[0]); H[1] = Math.min(H[1], K[1]); H[2] = Math.max(H[2], K[0]); H[3] = Math.max(H[3], K[1]); I.push([K, J[(L + 1) % J.length]]); }); });
return { lacos: G, caixa: H, arestas: I };
}).filter(function (G) { return G.arestas.length; });
function D(G, H) {
return H.some(function (I) {
var J = false; I.lacos.forEach(function (L) { if (j(G, L)) J = !J; });
if (!J) return false;
for (var K = 0; K < I.arestas.length; K++) if (i(G, I.arestas[K][0], I.arestas[K][1]) <= B) return false;
return true;
});
}
var E = [], F = [];
g(y).forEach(function (G, H) {
var I = [G[0], G[1]], J = [G[2], G[3]];
var K = Math.min(I[0], J[0]), L = Math.max(I[0], J[0]), M = Math.min(I[1], J[1]), N = Math.max(I[1], J[1]);
var O = C.filter(function ($) { return !(L < $.caixa[0] - B || K > $.caixa[2] + B || N < $.caixa[1] - B || M > $.caixa[3] + B); });
if (!O.length) { E.push(G); F.push(H); return; }
var P = J[0] - I[0], Q = J[1] - I[1], R = P * P + Q * Q;
if (R < B * B) { if (!D([(I[0] + J[0]) / 2, (I[1] + J[1]) / 2], O)) { E.push(G); F.push(H); } return; }
var S = [0, 1];
O.forEach(function ($) {
$.arestas.forEach(function (aa) {
[aa[0], aa[1]].forEach(function (ga) { if (i(ga, I, J) <= B) { var ha = ((ga[0] - I[0]) * P + (ga[1] - I[1]) * Q) / R; if (ha > 0 && ha < 1) S.push(ha); } });
var ba = aa[1][0] - aa[0][0], ca = aa[1][1] - aa[0][1], da = P * ca - Q * ba;
if (Math.abs(da) < 1e-15) return;
var ea = ((aa[0][0] - I[0]) * ca - (aa[0][1] - I[1]) * ba) / da, fa = ((aa[0][0] - I[0]) * Q - (aa[0][1] - I[1]) * P) / da;
if (ea > 0 && ea < 1 && fa >= 0 && fa <= 1) S.push(ea);
});
});
S.sort(function ($, aa) { return $ - aa; });
var T = null, U = null, V = [];
for (var W = 0; W + 1 < S.length; W++) {
var X = S[W], Y = S[W + 1]; if (Y - X < 1e-12) continue;
var Z = (X + Y) / 2, _ = !D([I[0] + P * Z, I[1] + Q * Z], O);
if (_) { if (T == null) T = X; U = Y; }
else if (T != null) { V.push([T, U]); T = null; }
}
if (T != null) V.push([T, U]);
if (V.length === 1 && V[0][0] === 0 && V[0][1] === 1) { E.push(G); F.push(H); return; }
V.forEach(function ($) {
if (($[1] - $[0]) * Math.sqrt(R) < B) return;
E.push([I[0] + P * $[0], I[1] + Q * $[0], I[0] + P * $[1], I[1] + Q * $[1]]); F.push(H);
});
});
return { linhas: E, idx: F };
}
function t(y, z, A) {
A = A || {};
var B = g(z && z.caixas).filter(function (H) { return H && H.tipo === "parede"; });
if (!B.length || !y) return { unidos: 0, linhasFora: 0 };
var C = g(y.cortes).some(function (H) { return H && H._pid != null; });
var D = C ? q(B, A) : {};
var E = r(y.cortes, function (H) {
if (H._pid == null) return null;
var I = D[String(H._pid)]; if (I == null) return null;
return I + "|" + (H.fase || "");
}, A);
y.cortes = E.cortes;
var F = g(y.linhas).length, G = s(y.linhas, E.regioes, A);
y.linhas = G.linhas;
(A.vizinhas || []).forEach(function (H) { var I = y[H]; if (Array.isArray(I)) y[H] = G.idx.map(function (J) { return I[J]; }); });
return { unidos: E.unidos, linhasFora: F - G.idx.length };
}
function u(y) {
var z = f(y.comprimento, 0) / 2, A = f(y.rotY, 0), B = Math.cos(A), C = Math.sin(A), D = f(y.cx, 0), E = f(y.cz, 0);
return [[D - z * B, E + z * C], [D + z * B, E - z * C]];
}
function v(y, z, A) {
if (A === "X") return "ATPATH";
var B = u(y), C = u(z), D = f(z.espessura, 0) / 2 + f(y.espessura, 0) / 2 + 0.05;
var E = i(B[0], C[0], C[1]), F = i(B[1], C[0], C[1]);
if (Math.min(E, F) > D) return "ATPATH";
return E <= F ? "ATSTART" : "ATEND";
}
function w(y) {
var z = {}, A = {}, B = [];
g(y).forEach(function (C) { if (C && C.id != null) z[String(C.id)] = C; });
g(y).forEach(function (C) {
if (!C) return;
g(C.juntas).forEach(function (D) {
var E = D && D.com != null ? z[String(D.com)] : null; if (!E) return;
var F = [String(C.id), String(E.id)].sort().join("|"); if (A[F]) return; A[F] = 1;
var G = C, H = E;
if (D.tipo === "L" && D.passa === false) { G = E; H = C; }
var I = v(G, H, D.tipo), J = v(H, G, D.tipo);
if (D.tipo === "T" && I !== "ATPATH" && J === "ATPATH") { var K = G; G = H; H = K; var L = I; I = J; J = L; }
B.push({ a: G.id, b: H.id, tipo: D.tipo, modo: D.modo || null, ondeA: I, ondeB: J });
});
});
return B;
}
var x = {
TOL_UNIAO: b, TOL_PLANTA: c, TOL_ARCO: d,
encontroL: k, folgaT: l,
unirContornos: m, areaContornos: n,
assinatura: p, grupos: q,
unirCortes: r, limparLinhas: s, planta: t,
pontas: u, conexoes: w
};
a.BimUniao = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
