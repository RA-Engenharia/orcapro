/*RA:356b2a1d79707d4062a89ef8be646925:dfb68b915dc4204e91698e0026c1af3b*/
(function (a) {
"use strict";
function b(u, v) { if (a[u]) return a[u]; if (typeof require === "function") { try { return require(v); } catch (w) {} } return null; }
function c() { return b("InfEixo", "./infeixo.js"); }
function d() { return b("BimTerreno", "./bimterreno.js"); }
function e(u) { return typeof u === "number" && isFinite(u); }
function f(u, v) { if (u == null || u === "") return v; var w = Number(String(u).replace(",", ".")); return isFinite(w) ? w : v; }
function g(u) { return Array.isArray(u) ? u : []; }
function h(u, v) { return e(u) ? (Math.round(u * Math.pow(10, v)) / Math.pow(10, v)).toFixed(v).replace(".", ",") : "—"; }
function i(u, v, w, x, y) {
if (!u || !u.ok || !u._g) return [];
var z = u._g, A = x - v, B = y - w, C = Math.sqrt(A * A + B * B); if (C < 1e-12) return [];
var D = Math.min(z.cx, z.cz) / 2, E = Math.min(40000, Math.max(1, Math.ceil(C / D))), F = {}, G = [], H = [], I, J, K, L;
for (I = 0; I <= E; I++) {
var M = v + A * I / E, N = w + B * I / E, O = Math.floor((M - z.x0) / z.cx), P = Math.floor((N - z.z0) / z.cz);
for (K = -1; K <= 1; K++) for (L = -1; L <= 1; L++) { var Q = z.g[(O + K) + "|" + (P + L)]; if (!Q) continue; for (J = 0; J < Q.length; J++) if (!F[Q[J]]) { F[Q[J]] = 1; G.push(Q[J]); } }
}
G.forEach(function (S) {
var T = u.T[S], U = [u.P[T[0]], u.P[T[1]], u.P[T[2]]];
for (var V = 0; V < 3; V++) {
var W = U[V], X = U[(V + 1) % 3], Y = X[0] - W[0], Z = X[1] - W[1], _ = A * Z - B * Y;
if (Math.abs(_) < 1e-14 * Math.max(1, C)) continue;
var $ = W[0] - v, aa = W[1] - w, ba = ($ * Z - aa * Y) / _, ca = ($ * B - aa * A) / _;
if (ba >= -1e-12 && ba <= 1 + 1e-12 && ca >= -1e-12 && ca <= 1 + 1e-12) H.push(Math.min(1, Math.max(0, ba)));
}
});
H.sort(function (S, T) { return S - T; });
var R = []; H.forEach(function (S) { if (!R.length || S - R[R.length - 1] > 1e-12) R.push(S); });
return R;
}
function j(u, v, w, x, y) {
var z = d(), A = z.cota(u, v, w); if (A != null) return A;
var B = u && u._g ? u._g.caixa : null; if (B) { x = (B[0] + B[2]) / 2; y = (B[1] + B[3]) / 2; }
var C = x - v, D = y - w, E = Math.sqrt(C * C + D * D); if (E < 1e-12) return null;
return z.cota(u, v + C / E * 1e-7, w + D / E * 1e-7);
}
function k(u, v, w) {
w = w || {};
var x = c(), y = d();
if (!u || !u.ok) return { ok: false, motivo: "Eixo inválido.", pontos: [] };
if (!v || !v.ok) return { ok: false, motivo: "Sem terreno (superfície).", pontos: [] };
var z = [], A = x.polilinha(u, w.passoCurva > 0 ? w.passoCurva : 1), B, C;
var D = x.coordenada(u, (u.def.estacaInicial + u.sFim) / 2, 0);
function E(N, O) { var P = x.coordenada(u, N, 0), Q = j(v, P.x, P.z, D.x, D.z); z.push({ s: N, y: Q, x: P.x, z: P.z, tipo: O }); }
var F = 0;
for (B = 0; B + 1 < A.length; B++) {
var G = A[B], H = A[B + 1], I = i(v, G.x, G.z, H.x, H.z);
for (C = 0; C < I.length; C++) { var J = G.s + (H.s - G.s) * I[C]; E(J, "TIN"); F++; }
E(G.s, "VERTICE");
}
if (A.length) E(A[A.length - 1].s, "VERTICE");
x.estacas(u, w.passo > 0 ? w.passo : u.estaca, true).forEach(function (N) { E(N.s, N.tipo === "ESTACA" ? "ESTACA" : N.tipo); });
z.sort(function (N, O) { return N.s - O.s; });
var K = [];
z.forEach(function (N) { var O = K[K.length - 1]; if (O && Math.abs(O.s - N.s) < 1e-9) { if (O.y == null && N.y != null) { O.y = N.y; O.x = N.x; O.z = N.z; } if (N.tipo !== "TIN" && N.tipo !== "VERTICE") O.tipo = N.tipo; } else K.push(N); });
var L = [], M = null;
K.forEach(function (N, O) { if (N.y == null) { if (M == null) M = N.s; } else if (M != null) { L.push([M, K[O - 1] ? K[O - 1].s : M]); M = null; } });
if (M != null) L.push([M, K[K.length - 1].s]);
return { ok: true, pontos: K, fora: L, cruzamentos: F, n: K.length, s0: u.def.estacaInicial, s1: u.sFim,
texto: "Perfil do terreno sob o eixo: cota da superfície em cada estaca, em cada ponto notável e em cada cruzamento do eixo com uma aresta da triangulação (" + F + " cruzamentos), de modo que a interpolação linear entre os pontos devolve a cota exata do terreno nos trechos retos; nas curvas o eixo foi tratado como polilinha de até 1 m." + (L.length ? " Em " + L.length + " trecho(s) o eixo sai da área levantada (sem cota; nada é extrapolado)." : "") };
}
function l(u, v) {
var w = u && u.pontos; if (!w || !w.length) return null;
if (v < w[0].s - 1e-9 || v > w[w.length - 1].s + 1e-9) return null;
var x = 0, y = w.length - 1;
while (y - x > 1) { var z = (x + y) >> 1; if (w[z].s <= v) x = z; else y = z; }
var A = w[x], B = w[y];
if (A.y == null || B.y == null) return Math.abs(v - A.s) < 1e-9 && A.y != null ? A.y : (Math.abs(v - B.s) < 1e-9 && B.y != null ? B.y : null);
if (B.s - A.s < 1e-12) return A.y;
return A.y + (B.y - A.y) * (v - A.s) / (B.s - A.s);
}
function m(u) {
u = u || {};
var v = u.criterio || {};
var w = g(u.pivs).map(function (x) { return { s: f(x && x.s, NaN), y: f(x && x.y, NaN), l: Math.max(0, f(x && x.l, 0)), k: Math.max(0, f(x && x.k, 0)) }; });
w.sort(function (x, y) { return x.s - y.s; });
return { id: u.id, nome: u.nome == null ? "" : String(u.nome), pivs: w, criterio: { rampaMax: f(v.rampaMax, null), rampaMin: f(v.rampaMin, null), kMinConvexa: f(v.kMinConvexa, null), kMinConcava: f(v.kMinConcava, null), fonte: v.fonte == null ? "" : String(v.fonte) } };
}
function n(u) {
var v = m(u), w = v.pivs, x = w.length, y = [], z = [], A;
var B = { ok: false, def: v, avisos: y, pendencias: z, curvas: [], segmentos: [], rampas: [], notaveis: [] };
if (x < 2) { B.motivo = "O greide precisa de pelo menos 2 PIVs (início e fim)."; return B; }
for (A = 0; A < x; A++) if (!e(w[A].s) || !e(w[A].y)) { B.motivo = "PIV " + A + " sem estaca ou cota."; return B; }
for (A = 0; A + 1 < x; A++) if (w[A + 1].s - w[A].s < 1e-9) { B.motivo = "PIVs " + A + " e " + (A + 1) + " na mesma estaca."; return B; }
var C = [];
for (A = 0; A + 1 < x; A++) C.push((w[A + 1].y - w[A].y) / (w[A + 1].s - w[A].s));
B.rampas = C.map(function (X, Y) { return { de: Y, ate: Y + 1, s0: w[Y].s, s1: w[Y + 1].s, g: X, pct: X * 100 }; });
var D = v.criterio, E = [];
for (A = 1; A < x - 1; A++) {
var F = C[A] - C[A - 1], G = F * 100, H = w[A].l;
if (!(H > 0) && w[A].k > 0) H = w[A].k * Math.abs(G);
var I = { piv: A, s: w[A].s, y: w[A].y, g1: C[A - 1], g2: C[A], A: F, Apct: G, tipo: F < 0 ? "convexa" : (F > 0 ? "concava" : "reta"), l: Math.abs(F) < 1e-12 ? 0 : H, tem: false };
if (I.l > 0 && Math.abs(F) > 1e-12) {
I.tem = true; I.k = I.l / Math.abs(G); I.pcv = w[A].s - I.l / 2; I.ptv = w[A].s + I.l / 2; I.yPCV = w[A].y - C[A - 1] * I.l / 2; I.yPTV = w[A].y + C[A] * I.l / 2; I.flecha = Math.abs(F) * I.l / 8;
if (I.g1 * I.g2 < 0) { I.xExt = -I.g1 * I.l / F; I.sExt = I.pcv + I.xExt; I.yExt = I.yPCV + I.g1 * I.xExt + F / (2 * I.l) * I.xExt * I.xExt; I.extremo = F < 0 ? "máximo" : "mínimo"; }
if (I.pcv < w[0].s - 1e-9) y.push("PIV " + A + ": a curva vertical começa antes do início do greide (PCV " + h(I.pcv, 2) + " m).");
if (I.ptv > w[x - 1].s + 1e-9) y.push("PIV " + A + ": a curva vertical termina depois do fim do greide (PTV " + h(I.ptv, 2) + " m).");
} else if (Math.abs(F) > 1e-12 && !(H > 0)) y.push("PIV " + A + ": quebra de rampa de " + h(G, 3) + " % sem curva vertical (informar L ou K).");
E.push(I);
}
var J = true;
for (A = 0; A + 1 < E.length; A++) if (E[A].tem && E[A + 1].tem && E[A].ptv > E[A + 1].pcv + 1e-9) { J = false; y.push("As curvas verticais dos PIVs " + E[A].piv + " e " + E[A + 1].piv + " se SOBREPÕEM (PTV " + h(E[A].ptv, 2) + " m passa do PCV " + h(E[A + 1].pcv, 2) + " m)."); }
for (A = 0; A < E.length; A++) {
if (!E[A].tem) continue;
var K = A === 0 ? w[0].s : (E[A - 1].tem ? E[A - 1].ptv : w[E[A].piv - 1].s), L = A === E.length - 1 ? w[x - 1].s : (E[A + 1].tem ? E[A + 1].pcv : w[E[A].piv + 1].s);
if (E[A].pcv < K - 1e-9 || E[A].ptv > L + 1e-9) { J = false; y.push("PIV " + E[A].piv + ": a curva vertical (" + h(E[A].l, 2) + " m) não cabe entre os PIVs vizinhos."); }
}
B.curvas = E;
if (!J) { B.motivo = "Curvas verticais que se sobrepõem ou não cabem."; return B; }
var M = [], N = w[0].s, O = w[0].y;
for (A = 0; A < x - 1; A++) {
var P = A >= 1 ? E[A - 1] : null, Q = A + 1 <= x - 2 ? E[A] : null;
var R = P && P.tem ? P.ptv : w[A].s, S = P && P.tem ? P.yPTV : w[A].y, T = Q && Q.tem ? Q.pcv : w[A + 1].s;
if (P && P.tem) M.push({ tipo: "curva", s0: P.pcv, s1: P.ptv, y0: P.yPCV, g0: P.g1, A: P.A, l: P.l, piv: P.piv });
if (T > R + 1e-12) M.push({ tipo: "rampa", s0: R, s1: T, y0: S, g0: C[A], piv: A });
}
var U = E.length ? E[E.length - 1] : null;
if (U && U.tem) M.push({ tipo: "curva", s0: U.pcv, s1: U.ptv, y0: U.yPCV, g0: U.g1, A: U.A, l: U.l, piv: U.piv });
M.sort(function (X, Y) { return X.s0 - Y.s0 || (X.tipo === "rampa" ? -1 : 1); });
var V = []; M.forEach(function (X) { var Y = V[V.length - 1]; if (Y && Y.tipo === X.tipo && Math.abs(Y.s0 - X.s0) < 1e-9 && Y.piv === X.piv) return; V.push(X); });
B.segmentos = V; B.s0 = w[0].s; B.s1 = w[x - 1].s; B.ok = true;
B.notaveis.push({ tipo: "PIV", rotulo: "PIV0", s: w[0].s, y: w[0].y, piv: 0 });
E.forEach(function (X) {
B.notaveis.push({ tipo: "PIV", rotulo: "PIV" + X.piv, s: X.s, y: X.y, piv: X.piv });
if (X.tem) { B.notaveis.push({ tipo: "PCV", rotulo: "PCV" + X.piv, s: X.pcv, y: X.yPCV, piv: X.piv }, { tipo: "PTV", rotulo: "PTV" + X.piv, s: X.ptv, y: X.yPTV, piv: X.piv }); if (X.sExt != null) B.notaveis.push({ tipo: X.extremo === "máximo" ? "MAX" : "MIN", rotulo: (X.extremo === "máximo" ? "MÁX" : "MÍN") + X.piv, s: X.sExt, y: X.yExt, piv: X.piv }); }
});
B.notaveis.push({ tipo: "PIV", rotulo: "PIV" + (x - 1), s: w[x - 1].s, y: w[x - 1].y, piv: x - 1 });
B.notaveis.sort(function (X, Y) { return X.s - Y.s; });
B.rampas.forEach(function (X) {
if (e(D.rampaMax) && Math.abs(X.pct) > D.rampaMax + 1e-9) y.push("Rampa PIV " + X.de + "–" + X.ate + " de " + h(X.pct, 3) + " % passa da rampa máxima informada (" + h(D.rampaMax, 2) + " %" + (D.fonte ? ", " + D.fonte : "") + ").");
if (e(D.rampaMin) && Math.abs(X.pct) < D.rampaMin - 1e-9) y.push("Rampa PIV " + X.de + "–" + X.ate + " de " + h(X.pct, 3) + " % abaixo da rampa mínima informada (" + h(D.rampaMin, 2) + " %" + (D.fonte ? ", " + D.fonte : "") + ").");
});
E.forEach(function (X) {
if (!X.tem) return;
var Y = X.tipo === "convexa" ? D.kMinConvexa : D.kMinConcava;
if (e(Y) && X.k < Y - 1e-9) y.push("PIV " + X.piv + ": K = " + h(X.k, 2) + " m/% abaixo do K mínimo informado para curva " + X.tipo + " (" + h(Y, 2) + (D.fonte ? ", " + D.fonte : "") + ").");
});
var W = e(D.rampaMax) || e(D.rampaMin) || e(D.kMinConvexa) || e(D.kMinConcava);
if (!W) z.push("Informar critério de projeto do greide (rampa máxima e mínima, K mínimo convexo e côncavo, e a fonte): o greide não foi verificado.");
return B;
}
function o(u, v) {
var w = u.segmentos, x = 0, y = w.length - 1;
if (v <= w[0].s0) return w[0];
if (v >= w[y].s1) return w[y];
while (x < y) { var z = (x + y + 1) >> 1; if (w[z].s0 <= v) x = z; else y = z - 1; }
return w[x];
}
function p(u, v) {
if (!u || !u.ok) return null;
var w = o(u, v), x = v - w.s0;
return w.tipo === "curva" ? w.y0 + w.g0 * x + w.A / (2 * w.l) * x * x : w.y0 + w.g0 * x;
}
function q(u, v) {
if (!u || !u.ok) return null;
var w = o(u, v), x = v - w.s0;
return w.tipo === "curva" ? w.g0 + w.A / w.l * x : w.g0;
}
function r(u, v, w) { var x = p(u, w), y = l(v, w); return x == null || y == null ? null : x - y; }
function s(u) {
if (!u || !u.ok) return { pivs: [], curvas: [] };
return {
pivs: u.def.pivs.map(function (v, w) { return { i: w, s: v.s, y: v.y }; }),
rampas: u.rampas,
curvas: u.curvas.filter(function (v) { return v.tem; })
};
}
var t = { VERSAO: 1, cruzamentos: i, perfilTerreno: k, cotaTol: j, cotaTerreno: l, normalizar: m, greide: n, cota: p, rampa: q, cotaVermelha: r, tabelaGreide: s };
a.InfEixoPerfil = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
