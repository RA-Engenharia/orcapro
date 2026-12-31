/*RA:07c3b195d9fc54208857cf88b19d1d0b:238aa108d30356993d46608b8353282f*/
(function (a) {
"use strict";
function b(o, p) { if (a[o]) return a[o]; if (typeof require === "function") { try { return require(p); } catch (q) {} } return null; }
function c() { return b("InfSuperficie", "./infsuperficie.js"); }
function d(o, p) { if (o == null || o === "") return p; var q = Number(String(o).replace(",", ".")); return isFinite(q) ? q : p; }
var e = 10;
function f(o, p, q, r) {
var s = -1, t = Infinity, u = Infinity, v, w = r * r;
for (v = 0; v < o.P.length; v++) {
var x = o.P[v][0] - p, y = o.P[v][1] - q, z = x * x + y * y; if (z > w) continue;
var A = o.P[v][2]; if (A < t - 1e-12 || (Math.abs(A - t) <= 1e-12 && z < u)) { t = A; u = z; s = v; }
}
return s;
}
var g = 1e-5;
function h(o, p) { o.push(p); var q = o.length - 1; while (q > 0) { var r = (q - 1) >> 1; if (o[r][0] <= o[q][0]) break; var s = o[r]; o[r] = o[q]; o[q] = s; q = r; } }
function i(o) {
var p = o[0], q = o.pop(); if (o.length) { o[0] = q; var r = 0, s = o.length; for (;;) { var t = 2 * r + 1, u = t + 1, v = r; if (t < s && o[t][0] < o[v][0]) v = t; if (u < s && o[u][0] < o[v][0]) v = u; if (v === r) break; var w = o[v]; o[v] = o[r]; o[r] = w; r = v; } }
return p;
}
function j(o, p) {
var q = c(), r = q.drenagem(o), s = r.viz, t = o.P.length, u = new Array(t), v = new Array(t), w = new Array(t), x = new Array(t), y, z = {};
for (y = 0; y < t; y++) { u[y] = o.P[y][2]; v[y] = u[y]; w[y] = false; x[y] = false; }
o.T.forEach(function (E) { for (var F = 0; F < 3; F++) { var G = E[F], H = E[(F + 1) % 3], I = G < H ? G + "_" + H : H + "_" + G; (z[I] = z[I] || [G, H, 0])[2]++; } });
Object.keys(z).forEach(function (E) { if (z[E][2] === 1) { x[z[E][0]] = true; x[z[E][1]] = true; } });
var A = [];
for (y = 0; y < t; y++) if (x[y]) { w[y] = true; h(A, [u[y], y]); }
if (!A.length) { return { S2: o, subida: u.map(function () { return 0; }), borda: x, viz: s, semBorda: true }; }
while (A.length) {
var B = i(A), C = B[1];
s[C].forEach(function (E) { if (w[E]) return; w[E] = true; v[E] = Math.max(u[E], v[C] + p); h(A, [v[E], E]); });
}
var D = {}; Object.keys(o).forEach(function (E) { D[E] = o[E]; });
D.P = o.P.map(function (E, F) { return [E[0], E[1], v[F]]; });
return { S2: D, subida: v.map(function (E, F) { return E - u[F]; }), borda: x, viz: s, semBorda: false };
}
function k(o, p) {
var q = {}, r = [], s = 0, t = Object.keys(p).map(Number);
t.forEach(function (u) {
if (q[u] || !(o.subida[u] > 1e-9) || o.borda[u]) return;
var v = [u], w = 0, x = 0, y = u; q[u] = 1;
while (v.length) { var z = v.pop(); x++; if (o.subida[z] > w) { w = o.subida[z]; y = z; } o.viz[z].forEach(function (A) { if (!q[A] && p[A] && o.subida[A] > 1e-9 && !o.borda[A]) { q[A] = 1; v.push(A); } }); }
if (w > 1e-3) r.push({ vertices: x, profundidade: w, vertice: y }); else s++;
});
return { depressoes: r, planos: s };
}
function l(o) {
var p = {}, q;
function r(D) { return D[0].toFixed(6) + "|" + D[1].toFixed(6); }
o.forEach(function (D, E) { [0, 1].forEach(function (F) { var G = r(D[F]); (p[G] = p[G] || []).push(E); }); });
var s = {}, t = [];
for (q = 0; q < o.length; q++) {
if (s[q]) continue;
var u = [o[q][0]], v = o[q][1], w = q; s[q] = 1; u.push(v);
for (var x = 0; x < o.length + 2; x++) {
var y = r(v), z = (p[y] || []).filter(function (D) { return !s[D]; });
if (!z.length) break; w = z[0]; s[w] = 1;
var A = o[w], B = r(A[0]) === y ? A[1] : A[0]; u.push(B); v = B;
if (r(v) === r(u[0])) break;
}
t.push(u);
}
function C(D) { var E = 0, F; for (F = 0; F < D.length - 1; F++) E += D[F][0] * D[F + 1][1] - D[F + 1][0] * D[F][1]; return Math.abs(E) / 2; }
t.sort(function (D, E) { return C(E) - C(D); });
return t.length ? t[0] : [];
}
function m(o, p, q, r) {
r = r || {}; var s = c(), t = [], u = d(r.raio, e);
if (!s) return { ok: false, motivo: "Motor de superfície (js/infsuperficie.js) não carregou.", avisos: t };
if (!o || !o.ok || !o.P || !o.P.length) return { ok: false, motivo: "Sem superfície do terreno: importe ou crie o terreno antes de delimitar a bacia.", avisos: t };
if (!isFinite(p) || !isFinite(q)) return { ok: false, motivo: "Clique inválido no eixo da via.", avisos: t };
var v = r.preencher === false ? null : j(o, g), w = v ? v.S2 : o, x = o;
var y = f(w, p, q, u);
if (y < 0) return { ok: false, motivo: "Nenhum ponto do terreno a menos de " + u + " m do clique: o clique está fora do levantamento ou o raio é pequeno.", avisos: t };
var z = [w.P[y][0], w.P[y][1], x.P[y][2]], A = s.bacia(w, z[0], z[1]);
if (!A.triangulos.length) return { ok: false, motivo: "O exutório escolhido não recebe água de nenhum triângulo (bacia vazia).", avisos: t };
var B = w._drn || s.drenagem(w), C = {};
A.triangulos.forEach(function (Q) { o.T[Q].forEach(function (R) { C[R] = 1; }); });
var D = {}; D[y] = 0;
function E(Q) {
var R = [], S = Q, T = 0;
while (D[S] == null && B.para[S] >= 0 && T++ < w.P.length) { R.push(S); S = B.para[S]; }
var U = D[S] == null ? null : D[S]; if (U == null) return null;
for (var V = R.length - 1; V >= 0; V--) { var W = w.P[R[V]], X = w.P[B.para[R[V]]]; U += Math.sqrt((W[0] - X[0]) * (W[0] - X[0]) + (W[1] - X[1]) * (W[1] - X[1])); D[R[V]] = U; }
return D[Q];
}
var F = y, G = 0, H;
Object.keys(C).forEach(function (Q) { H = Number(Q); var R = E(H); if (R != null && R > G + 1e-12) { G = R; F = H; } });
var I = [], J = F, K = 0; I.push([x.P[J][0], x.P[J][1], x.P[J][2]]);
while (J !== y && B.para[J] >= 0 && K++ < w.P.length) { J = B.para[J]; I.push([x.P[J][0], x.P[J][1], x.P[J][2]]); }
var L = x.P[F][2] - x.P[y][2];
var M = v ? k(v, C) : { depressoes: [], planos: 0 };
if (M.depressoes.length) t.push(M.depressoes.length + " depressão(ões) dentro da bacia foram PREENCHIDAS até o transbordo (a maior com " + (Math.max.apply(null, M.depressoes.map(function (Q) { return Q.profundidade; })) * 100).toFixed(1).replace(".", ",") + " cm): se forem REAIS (lagoa, barragem existente), a água não passa e a bacia de projeto é outra; se forem ruído do levantamento, nada a fazer.");
if (M.planos) t.push(M.planos + " trecho(s) plano(s) dentro da bacia receberam gradiente mínimo para a água seguir o talvegue.");
var N = {}; o.T.forEach(function (Q) { for (var R = 0; R < 3; R++) { var S = Q[R], T = Q[(R + 1) % 3], U = S < T ? S + "_" + T : T + "_" + S; N[U] = (N[U] || 0) + 1; } });
var O = A.triangulos.some(function (Q) { var R = o.T[Q]; for (var S = 0; S < 3; S++) { var T = R[S], U = R[(S + 1) % 3], V = T < U ? T + "_" + U : U + "_" + T; if (N[V] === 1) return true; } return false; });
if (O) t.push("A bacia encosta no limite do levantamento: ela pode ser MAIOR que a calculada (área a montante fora do terreno). Amplie o terreno ou confira em planta.");
var P = Math.sqrt((z[0] - p) * (z[0] - p) + (z[1] - q) * (z[1] - q));
if (P > 0.5) t.push("Exutório tomado no ponto mais baixo a " + P.toFixed(1).replace(".", ",") + " m do clique (raio de busca " + u + " m): conferir na planta se é o talvegue certo.");
if (!(L > 0) || !(G > 0)) t.push("Talvegue sem desnível: a bacia é praticamente plana e o tempo de concentração não é confiável.");
return { ok: true, clique: [p, q], exutorio: [z[0], z[1], z[2]], raioBusca: u, vertices: A.vertices, triangulos: A.triangulos, areaM2: A.area, areaKm2: A.area / 1e6, areaHa: A.area / 1e4,
contorno: l(A.borda), borda: A.borda, sumidouros: M.depressoes, planosResolvidos: M.planos, preenchida: !!v, talvegue: { pts: I, L_m: G, L_km: G / 1000, H_m: L > 0 ? L : 0, declividade: G > 0 ? L / G : 0 }, cortada: O, avisos: t,
metodo: "D8 sobre o TIN do terreno (cada vértice escoa pela aresta de maior descida; bacia = tudo o que chega ao exutório); exutório = vértice mais baixo no raio de busca do clique", fonte: "InfSuperficie.bacia/drenagem (INF-6)" };
}
var n = { VERSAO: 2, EPS: g, preencher: j, sumidouros: k, RAIO_PADRAO: e, delimitar: m, exutorioPerto: f, lacos: l };
a.InfBueiroBacia = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
