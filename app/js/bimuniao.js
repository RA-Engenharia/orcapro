/*RA:5a1984d169988729a70c3d28909dcabe:df1045827152febe7804d835d4652d19*/
(function (a) {
"use strict";
var b = 0.01;
var c = 0.001;
var d = 0.003;
function e(A) { return typeof A === "number" && isFinite(A); }
function f(A, B) { if (A == null || A === "") return B; var C = Number(A); return isFinite(C) ? C : B; }
function g(A) { return Array.isArray(A) ? A : []; }
function h(A) {
var B = 0;
for (var C = 0, D = A.length; C < D; C++) { var E = A[C], F = A[(C + 1) % D]; B += E[0] * F[1] - F[0] * E[1]; }
return B / 2;
}
function i(A, B, C) {
var D = C[0] - B[0], E = C[1] - B[1], F = D * D + E * E, G = F > 0 ? ((A[0] - B[0]) * D + (A[1] - B[1]) * E) / F : 0;
G = Math.max(0, Math.min(1, G));
var H = B[0] + G * D - A[0], I = B[1] + G * E - A[1];
return Math.sqrt(H * H + I * I);
}
function j(A, B) {
var C = A[0], D = A[1], E = false;
for (var F = 0, G = B.length - 1; F < B.length; G = F++) {
var H = B[F], I = B[G];
if (((H[1] > D) !== (I[1] > D)) && (C < (I[0] - H[0]) * (D - H[1]) / (I[1] - H[1]) + H[0])) E = !E;
}
return E;
}
function k(A, B, C) {
var D = C && e(C.tol) ? C.tol : b;
if (!A || !B || !A.E || !B.E || !A.d || !B.d) return null;
var E = A.d[0] * B.d[1] - A.d[1] * B.d[0], F = Math.abs(E);
if (!(F >= 0.17)) return null;
var G = B.E[0] - A.E[0], H = B.E[1] - A.E[1];
var I = (G * B.d[1] - H * B.d[0]) / E, J = (G * A.d[1] - H * A.d[0]) / E;
var K = f(B.t, 0) / 2 / F + D, L = f(A.t, 0) / 2 / F + D;
if (Math.abs(I) > K || Math.abs(J) > L) return null;
return { X: [A.E[0] + I * A.d[0], A.E[1] + I * A.d[1]], lamA: I, lamB: J };
}
function l(A, B) { return Math.max(f(B, 0.03), f(A, 0) / 2 + b); }
function m(A, B) {
var C = B && B.tol > 0 ? B.tol : c;
var D = B && B.tolArco > 0 ? B.tolArco : d;
var E = [], F = {};
function G(_) {
var $ = Math.round(_[0] / C), aa = Math.round(_[1] / C);
for (var ba = -1; ba <= 1; ba++) for (var ca = -1; ca <= 1; ca++) {
var da = F[($ + ba) + "," + (aa + ca)]; if (!da) continue;
for (var ea = 0; ea < da.length; ea++) { var fa = E[da[ea]]; if (Math.abs(fa[0] - _[0]) <= C && Math.abs(fa[1] - _[1]) <= C) return da[ea]; }
}
E.push([_[0], _[1]]); var ga = $ + "," + aa; (F[ga] = F[ga] || []).push(E.length - 1);
return E.length - 1;
}
var H = [];
g(A).forEach(function (_, $) {
var aa = g(_ && _.pts).filter(function (na) { return na && e(na[0]) && e(na[1]); });
if (aa.length > 1 && Math.abs(aa[0][0] - aa[aa.length - 1][0]) < 1e-12 && Math.abs(aa[0][1] - aa[aa.length - 1][1]) < 1e-12) aa = aa.slice(0, -1);
var ba = aa.length; if (ba < 3) return;
var ca = [], da = _.arcos || null, ea, fa;
for (ea = 0; ea < ba; ea++) ca[ea] = null;
if (da) for (ea = 0; ea < ba; ea++) { var ga = da[ea]; if (ga && ga.n > 0 && ga.r > 0) for (fa = 0; fa < ga.n; fa++) ca[(ea + fa) % ba] = { r: ga.r, horario: !!ga.horario }; }
var ha = aa.map(G), ia = h(aa) < 0;
for (ea = 0; ea < ba; ea++) {
var ja = ha[ea], ka = ha[(ea + 1) % ba], la = ca[ea];
if (ja === ka) continue;
if (ia) { var ma = ja; ja = ka; ka = ma; if (la) la = { r: la.r, horario: !la.horario }; }
H.push({ u: ja, v: ka, tag: la, p: $ });
}
});
var I = [];
H.forEach(function (_) {
var $ = E[_.u], aa = E[_.v], ba = aa[0] - $[0], ca = aa[1] - $[1], da = ba * ba + ca * ca, ea = [], fa = _.tag ? D : C;
var ga = Math.min($[0], aa[0]) - fa, ha = Math.max($[0], aa[0]) + fa, ia = Math.min($[1], aa[1]) - fa, ja = Math.max($[1], aa[1]) + fa;
for (var ka = 0; ka < E.length; ka++) {
if (ka === _.u || ka === _.v) continue;
var la = E[ka]; if (la[0] < ga || la[0] > ha || la[1] < ia || la[1] > ja) continue;
var ma = ((la[0] - $[0]) * ba + (la[1] - $[1]) * ca) / da;
if (!(ma > 0 && ma < 1) || i(la, $, aa) > fa) continue;
ea.push({ t: ma, w: ka });
}
if (!ea.length) { I.push(_); return; }
ea.sort(function (oa, pa) { return oa.t - pa.t; });
var na = _.u;
ea.forEach(function (oa) { if (oa.w !== na) I.push({ u: na, v: oa.w, tag: _.tag, p: _.p }); na = oa.w; });
if (na !== _.v) I.push({ u: na, v: _.v, tag: _.tag, p: _.p });
});
var J = {};
I.forEach(function (_, $) {
var aa = J[_.v + ">" + _.u];
if (aa && aa.length) { I[aa.pop()].morta = true; _.morta = true; return; }
(J[_.u + ">" + _.v] = J[_.u + ">" + _.v] || []).push($);
});
var K = I.filter(function (_) { return !_.morta; }), L = {};
K.forEach(function (_, $) { (L[_.u] = L[_.u] || []).push($); });
var M = [], N = [], O = false;
for (var P = 0; P < K.length; P++) {
if (M[P]) continue;
var Q = [P], R = P; M[P] = true;
for (var S = 0; S <= K.length; S++) {
var T = K[R], U = T.v;
if (U === K[P].u) break;
var V = (L[U] || []).filter(function (_) { return !M[_]; });
if (!V.length) { O = true; break; }
var W = [E[T.v][0] - E[T.u][0], E[T.v][1] - E[T.u][1]], X = V[0], Y = -Infinity;
V.forEach(function (_) {
var $ = K[_], aa = [E[$.v][0] - E[$.u][0], E[$.v][1] - E[$.u][1]];
var ba = Math.atan2(W[0] * aa[1] - W[1] * aa[0], W[0] * aa[0] + W[1] * aa[1]);
if (ba > Y) { Y = ba; X = _; }
});
M[X] = true; Q.push(X); R = X;
}
N.push(Q);
}
var Z = [];
N.forEach(function (_) {
var $ = _.map(function (Ba) { return E[K[Ba].u].slice(); }), aa = _.map(function (Ba) { return K[Ba].tag; }), ba = {};
_.forEach(function (Ba) { ba[K[Ba].p] = 1; });
var ca = true;
while (ca && $.length > 3) {
ca = false;
for (var da = 0; da < $.length && $.length > 3; da++) {
var ea = (da - 1 + $.length) % $.length, fa = (da + 1) % $.length;
if (aa[ea] || aa[da]) continue;
var ga = $[ea], ha = $[da], ia = $[fa];
if (i(ha, ga, ia) <= C / 2 || (Math.abs(ga[0] - ia[0]) <= C && Math.abs(ga[1] - ia[1]) <= C)) { $.splice(da, 1); aa.splice(da, 1); ca = true; da--; }
}
}
if ($.length < 3) return;
var ja = h($); if (Math.abs(ja) < C * C) return;
var ka = $.length, la = -1;
function ma(Ba) { return Ba ? Math.round(Ba.r * 1e6) + (Ba.horario ? "h" : "a") : null; }
for (var na = 0; na < ka; na++) { var oa = ma(aa[(na - 1 + ka) % ka]), pa = ma(aa[na]); if (pa == null || oa !== pa) { la = na; break; } }
var qa = [], ra = false;
if (la >= 0) {
if (la) { $ = $.slice(la).concat($.slice(0, la)); aa = aa.slice(la).concat(aa.slice(0, la)); }
for (var sa = 0; sa < ka; sa++) qa[sa] = null;
for (sa = 0; sa < ka;) {
var ta = ma(aa[sa]); if (ta == null) { sa++; continue; }
var ua = 1; while (sa + ua < ka && ma(aa[sa + ua]) === ta) ua++;
var va = 0; for (var wa = 0; wa < ua; wa++) { var xa = $[sa + wa], ya = $[(sa + wa + 1) % ka], za = Math.sqrt((ya[0] - xa[0]) * (ya[0] - xa[0]) + (ya[1] - xa[1]) * (ya[1] - xa[1])); va += 2 * Math.asin(Math.min(1, za / (2 * aa[sa].r))); }
qa[sa] = { r: aa[sa].r, grande: va > Math.PI + 1e-9, horario: aa[sa].horario, n: ua }; ra = true;
sa += ua;
}
}
var Aa = { pts: $, area: ja, de: Object.keys(ba).map(Number).sort(function (Ba, Ca) { return Ba - Ca; }) };
if (ra) Aa.arcos = qa;
Z.push(Aa);
});
if (O) Z.quebrou = true;
return Z;
}
function n(A) { return g(A).reduce(function (B, C) { return B + h(C.pts || C); }, 0); }
function o(A) { var B = 0; for (var C = 0; C < A.length; C++) { var D = A[C], E = A[(C + 1) % A.length]; B += Math.sqrt((E[0] - D[0]) * (E[0] - D[0]) + (E[1] - D[1]) * (E[1] - D[1])); } return B; }
function p(A) { return A && A.tipoParede && A.tipoParede.id ? "tipo:" + A.tipoParede.id : "generica"; }
function q(A, B) {
var C = B && typeof B.chave === "function" ? B.chave : p;
var D = {}, E = {}, F = {};
g(A).forEach(function (J) { if (J && J.id != null) { var K = String(J.id); D[K] = K; E[K] = J; F[K] = C(J); } });
function G(J) { while (D[J] !== J) { D[J] = D[D[J]]; J = D[J]; } return J; }
function H(J, K) { var L = G(J), M = G(K); if (L === M) return; if (L < M) D[M] = L; else D[L] = M; }
Object.keys(E).forEach(function (J) {
g(E[J].juntas).forEach(function (K) {
var L = K && K.com != null ? String(K.com) : null;
if (L == null || !E[L] || F[J] !== F[L]) return;
if (K.tipo === "I" && Math.abs(f(E[J].espessura, 0) - f(E[L].espessura, 0)) > 5e-4) return;
H(J, L);
});
});
var I = {}; Object.keys(E).forEach(function (J) { I[J] = G(J); });
return I;
}
function r(A, B, C) {
var D = C && C.tol > 0 ? C.tol : c, E = {}, F = [], G = 0, H = {};
g(A).forEach(function (J) {
var K = J && J.fechado && g(J.pts).length >= 3 ? B(J) : null;
if (K == null) { F.push({ c: J }); return; }
if (!E[K]) { E[K] = []; F.push({ g: K }); }
E[K].push(J);
});
var I = [];
F.forEach(function (J) {
if (!J.g) { I.push(J.c); return; }
var K = E[J.g];
if (K.length < 2) { I.push(K[0]); H[J.g] = [K[0].pts]; return; }
var L = m(K, { tol: D }), M = 0, N = 0;
K.forEach(function (R) { M += Math.abs(h(R.pts)); N += o(R.pts); });
var O = !L.quebrou && L.length && Math.abs(n(L) - M) <= Math.max(1e-6, D * N);
if (!O) { K.forEach(function (R) { I.push(R); }); H[J.g] = K.map(function (R) { return R.pts; }); return; }
var P = K[0];
var Q = K.filter(function (R) { return R && R.u != null; }).map(function (R) { return { u: R.u, pts: R.pts }; });
L.forEach(function (R) {
var S = {}; Object.keys(P).forEach(function (T) { if (T !== "pts" && T !== "arcos" && T !== "fechado") S[T] = P[T]; });
S.pts = R.pts; S.fechado = true; if (R.arcos) S.arcos = R.arcos;
S.unidos = K.length;
if (Q.length) S.partes = Q;
I.push(S);
});
H[J.g] = L.map(function (R) { return R.pts; });
G += K.length - 1;
});
return { cortes: I, regioes: Object.keys(H).map(function (J) { return H[J]; }), unidos: G };
}
function s(A, B, C) {
var D = C && C.tol > 0 ? C.tol : c;
var E = g(B).map(function (I) {
var J = [Infinity, Infinity, -Infinity, -Infinity], K = [];
g(I).forEach(function (L) { L.forEach(function (M, N) { J[0] = Math.min(J[0], M[0]); J[1] = Math.min(J[1], M[1]); J[2] = Math.max(J[2], M[0]); J[3] = Math.max(J[3], M[1]); K.push([M, L[(N + 1) % L.length]]); }); });
return { lacos: I, caixa: J, arestas: K };
}).filter(function (I) { return I.arestas.length; });
function F(I, J) {
return J.some(function (K) {
var L = false; K.lacos.forEach(function (N) { if (j(I, N)) L = !L; });
if (!L) return false;
for (var M = 0; M < K.arestas.length; M++) if (i(I, K.arestas[M][0], K.arestas[M][1]) <= D) return false;
return true;
});
}
var G = [], H = [];
g(A).forEach(function (I, J) {
var K = [I[0], I[1]], L = [I[2], I[3]];
var M = Math.min(K[0], L[0]), N = Math.max(K[0], L[0]), O = Math.min(K[1], L[1]), P = Math.max(K[1], L[1]);
var Q = E.filter(function (ba) { return !(N < ba.caixa[0] - D || M > ba.caixa[2] + D || P < ba.caixa[1] - D || O > ba.caixa[3] + D); });
if (!Q.length) { G.push(I); H.push(J); return; }
var R = L[0] - K[0], S = L[1] - K[1], T = R * R + S * S;
if (T < D * D) { if (!F([(K[0] + L[0]) / 2, (K[1] + L[1]) / 2], Q)) { G.push(I); H.push(J); } return; }
var U = [0, 1];
Q.forEach(function (ba) {
ba.arestas.forEach(function (ca) {
[ca[0], ca[1]].forEach(function (ia) { if (i(ia, K, L) <= D) { var ja = ((ia[0] - K[0]) * R + (ia[1] - K[1]) * S) / T; if (ja > 0 && ja < 1) U.push(ja); } });
var da = ca[1][0] - ca[0][0], ea = ca[1][1] - ca[0][1], fa = R * ea - S * da;
if (Math.abs(fa) < 1e-15) return;
var ga = ((ca[0][0] - K[0]) * ea - (ca[0][1] - K[1]) * da) / fa, ha = ((ca[0][0] - K[0]) * S - (ca[0][1] - K[1]) * R) / fa;
if (ga > 0 && ga < 1 && ha >= 0 && ha <= 1) U.push(ga);
});
});
U.sort(function (ba, ca) { return ba - ca; });
var V = null, W = null, X = [];
for (var Y = 0; Y + 1 < U.length; Y++) {
var Z = U[Y], _ = U[Y + 1]; if (_ - Z < 1e-12) continue;
var $ = (Z + _) / 2, aa = !F([K[0] + R * $, K[1] + S * $], Q);
if (aa) { if (V == null) V = Z; W = _; }
else if (V != null) { X.push([V, W]); V = null; }
}
if (V != null) X.push([V, W]);
if (X.length === 1 && X[0][0] === 0 && X[0][1] === 1) { G.push(I); H.push(J); return; }
X.forEach(function (ba) {
if ((ba[1] - ba[0]) * Math.sqrt(T) < D) return;
G.push([K[0] + R * ba[0], K[1] + S * ba[0], K[0] + R * ba[1], K[1] + S * ba[1]]); H.push(J);
});
});
return { linhas: G, idx: H };
}
var t = 0.02;
function u(A, B, C) {
var D = [];
A.forEach(function (E) {
var F = E && E.fechado && !E.unidos && E._pid != null && B[String(E._pid)] ? E.pts : null; if (!F || F.length < 3) return;
var G = null;
A.forEach(function (K) {
if (K === E || !K.fechado || K._pid == null || B[String(K._pid)] || (K.fase || "") !== (E.fase || "")) return;
K.pts.forEach(function (L, M) {
var N = K.pts[(M + 1) % K.pts.length], O = N[0] - L[0], P = N[1] - L[1], Q = Math.sqrt(O * O + P * P); if (Q < 0.03) return; O /= Q; P /= Q;
F.forEach(function (R, S) {
var T = F[(S + 1) % F.length], U = (R[0] - L[0]) * O + (R[1] - L[1]) * P, V = (T[0] - L[0]) * O + (T[1] - L[1]) * P, W = Math.abs((R[0] - L[0]) * P - (R[1] - L[1]) * O), X = Math.abs((T[0] - L[0]) * P - (T[1] - L[1]) * O);
if (W > t || X > t) return; var Y = Math.min(Q, Math.max(U, V)) - Math.max(0, Math.min(U, V)); if (!(Y > 0.03) || (G && Y <= G.comum)) return;
G = { comum: Y, w: K, i: M, k: S, volta: V < U, p: [L[0] + O * U, L[1] + P * U], q: [L[0] + O * V, L[1] + P * V] };
});
});
});
if (!G) return;
var H = F.length, I = [G.q], J; for (J = 2; J < H; J++) I.push(F[(G.k + J) % H]); I.push(G.p); if (!G.volta) I.reverse();
if (E.u != null) { if (!G.w.partes) G.w.partes = G.w.u != null ? [{ u: G.w.u, pts: G.w.pts.slice() }] : []; G.w.partes.push({ u: E.u, pts: F }); }
(G.w.dentes = G.w.dentes || []).push([G.p, G.q]);
Array.prototype.splice.apply(G.w.pts, [G.i + 1, 0].concat(I)); D.push(E);
for (J = C.length - 1; J >= 0; J--) if (C[J].length === 1 && C[J][0] === F) C.splice(J, 1);
});
return D.length ? A.filter(function (E) { return D.indexOf(E) < 0; }) : A;
}
function v(A, B, C) {
C = C || {};
var D = g(B && B.caixas).filter(function (K) { return K && K.tipo === "parede"; });
if (!D.length || !A) return { unidos: 0, linhasFora: 0 };
var E = g(A.cortes).some(function (K) { return K && K._pid != null; });
var F = E ? q(D, C) : {};
var G = r(A.cortes, function (K) {
if (K._pid == null) return null;
var L = F[String(K._pid)]; if (L == null) return null;
return L + "|" + (K.fase || "");
}, C);
if (C.capas && E) { var H = {}; D.forEach(function (K) { if (K.shaft === true) H[String(K.id)] = 1; }); G.cortes = u(G.cortes, H, G.regioes); }
A.cortes = G.cortes;
var I = g(A.linhas).length, J = s(A.linhas, G.regioes, C);
A.linhas = J.linhas;
(C.vizinhas || []).forEach(function (K) { var L = A[K]; if (Array.isArray(L)) A[K] = J.idx.map(function (M) { return L[M]; }); });
return { unidos: G.unidos, linhasFora: I - J.idx.length };
}
function w(A) {
var B = f(A.comprimento, 0) / 2, C = f(A.rotY, 0), D = Math.cos(C), E = Math.sin(C), F = f(A.cx, 0), G = f(A.cz, 0);
return [[F - B * D, G + B * E], [F + B * D, G - B * E]];
}
function x(A, B, C) {
if (C === "X") return "ATPATH";
var D = w(A), E = w(B), F = f(B.espessura, 0) / 2 + f(A.espessura, 0) / 2 + 0.05;
var G = i(D[0], E[0], E[1]), H = i(D[1], E[0], E[1]);
if (Math.min(G, H) > F) return "ATPATH";
return G <= H ? "ATSTART" : "ATEND";
}
function y(A) {
var B = {}, C = {}, D = [];
g(A).forEach(function (E) { if (E && E.id != null) B[String(E.id)] = E; });
g(A).forEach(function (E) {
if (!E) return;
g(E.juntas).forEach(function (F) {
var G = F && F.com != null ? B[String(F.com)] : null; if (!G) return;
var H = [String(E.id), String(G.id)].sort().join("|"); if (C[H]) return; C[H] = 1;
var I = E, J = G;
if (F.tipo === "L" && F.passa === false) { I = G; J = E; }
var K = x(I, J, F.tipo), L = x(J, I, F.tipo);
if (F.tipo === "T" && K !== "ATPATH" && L === "ATPATH") { var M = I; I = J; J = M; var N = K; K = L; L = N; }
D.push({ a: I.id, b: J.id, tipo: F.tipo, modo: F.modo || null, ondeA: K, ondeB: L });
});
});
return D;
}
var z = {
TOL_UNIAO: b, TOL_PLANTA: c, TOL_ARCO: d,
encontroL: k, folgaT: l,
unirContornos: m, areaContornos: n,
assinatura: p, grupos: q,
unirCortes: r, limparLinhas: s, planta: v,
pontas: w, conexoes: y
};
a.BimUniao = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
