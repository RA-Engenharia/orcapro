/*RA:d6844ed7044432692e134ec4aa9d8d38:03d5b16de1a03953f0cae2b861d0ff8b*/
(function (a) {
"use strict";
var b = 9.81;
function c(q) { return Array.isArray(q) ? q : []; }
function d(q) { return typeof q === "number" && isFinite(q); }
function e(q, r) { if (q == null || q === "") return r; var s = Number(String(q).replace(",", ".")); return isFinite(s) ? s : r; }
function f(q) { return q * Math.PI / 180; }
var g = Math.sin, h = Math.cos, i = Math.tan, j = Math.sqrt;
function k(q, r, s) {
var t = f(q), u = f(r || 0);
if (!r) return s === "passivo" ? Math.pow(i(Math.PI / 4 + t / 2), 2) : Math.pow(i(Math.PI / 4 - t / 2), 2);
var v = h(u) * h(u) - h(t) * h(t); if (v < 0) return null;
var w = j(v); return s === "passivo" ? h(u) * (h(u) + w) / (h(u) - w) : h(u) * (h(u) - w) / (h(u) + w);
}
function l(q, r, s, t, u) {
var v = f(q), w = f(r), x = f(s), y = f(t || 0), z;
if (u === "passivo") { z = g(v + w) * g(v + y) / (g(x + w) * g(x + y)); if (z < 0) return null; var A = 1 - j(z); if (A <= 1e-9) return null; return g(x - v) * g(x - v) / (g(x) * g(x) * g(x + w) * A * A); }
z = g(v + w) * g(v - y) / (g(x - w) * g(x + y)); if (z < 0) return null; var B = 1 + j(z); return g(x + v) * g(x + v) / (g(x) * g(x) * g(x - w) * B * B);
}
function m(q, r) { var s; for (s = q.length - 1; s >= 0; s--) if (r <= q[s].topo + 1e-12) return q[s]; return q[0]; }
function n(q) {
q = q || {}; var r = [], s = [], t = q.teoria === "coulomb" ? "coulomb" : "rankine", u = q.modo === "passivo" ? "passivo" : "ativo";
var v = e(q.cotaTopo, NaN), w = e(q.cotaBase, NaN), x = e(q.q, 0), y = e(q.beta, 0), z = e(q.alfa, 90), A = e(q.delta, NaN), B = q.semTracao !== false;
if (!d(v) || !d(w) || v <= w) return { ok: false, pendencias: ["pendente: cota do topo e da base do retroaterro (topo acima da base)."], avisos: [] };
var C = c(q.camadas).map(function (za) { return { nome: String(za && za.nome || ""), topo: e(za && za.topo, null), gamma: e(za && za.gamma, null), gsat: e(za && za.gsat, null), c: e(za && za.c, null), phi: e(za && za.phi, null) }; });
C.sort(function (za, Aa) { return (Aa.topo == null ? Infinity : Aa.topo) - (za.topo == null ? Infinity : za.topo); }); if (C.length) C[0].topo = Infinity;
if (!C.length) return { ok: false, pendencias: ["pendente: camadas do retroaterro (γ, c', φ')."], avisos: [] };
var D = v - w, E = e(q.nivelAgua, null), F = E != null && E > w ? Math.min(E, v) - w : 0, G = E != null ? v - Math.max(Math.min(E, v), w) : null , H = false;
C.forEach(function (za, Aa) { var Ba = za.nome || ("camada " + (Aa + 1)); if (za.gamma == null) r.push("pendente: γ da camada \"" + Ba + "\"."); if (za.phi == null) r.push("pendente: φ' da camada \"" + Ba + "\"."); if (za.c == null && t === "rankine" && !y) r.push("pendente: c' da camada \"" + Ba + "\"."); if (za.c > 0) H = true; if (G != null && za.gsat == null) r.push("pendente: γ saturado da camada \"" + Ba + "\" (há nível d'água)."); });
if (t === "coulomb" && !d(A)) r.push("pendente: atrito solo–muro δ (Coulomb).");
if (r.length) return { ok: false, pendencias: r, avisos: s };
if (t === "rankine" && y && H) s.push("Rankine com retroaterro inclinado: a coesão foi desprezada (a favor da segurança no ativo).");
if (t === "rankine" && !y && H && u === "ativo") s.push(q.desprezarCoesao ? "Coesão DESPREZADA no empuxo ativo (opção do projetista): a favor da segurança." : "O empuxo ativo usa a coesão (c' > 0): a fenda de tração no topo pode encher de água (empuxo hidrostático extra) e a coesão do aterro pode não se manter. Considere desprezar c' (opção \"desprezar coesão no empuxo\").");
if (t === "coulomb" && H) s.push("Coulomb: a coesão foi desprezada (a favor da segurança no ativo).");
if (u === "passivo" && t === "coulomb" && Math.abs(z - 90) > 1e-9) s.push("Empuxo passivo de Coulomb com tardoz inclinado: confira a componente vertical (não considerada).");
var I = [0, D], J; for (J = 1; J < C.length; J++) { var K = v - C[J].topo; if (K > 1e-9 && K < D - 1e-9) I.push(K); } if (G != null && G > 1e-9 && G < D - 1e-9) I.push(G);
I.sort(function (za, Aa) { return za - Aa; }); var L = [], M; for (M = 0; M < I.length; M++) if (!M || I[M] - I[M - 1] > 1e-9) L.push(I[M]); I = L;
var N = (t === "coulomb" && y) ? x * g(f(z)) / g(f(z + y)) : x;
var O = [], P = [], Q = N, R = 0, S = 0, T = 0, U;
for (M = 0; M + 1 < I.length; M++) {
var V = I[M], W = I[M + 1], X = (V + W) / 2, Y = v - X, Z = m(C, Y), _ = G != null && X > G, $ = _ ? Z.gsat - b : Z.gamma;
var aa = t === "coulomb" ? l(Z.phi, A, z, y, u) : k(Z.phi, y, u);
if (aa == null || !d(aa)) { r.push("pendente: Ka/Kp indefinido (β maior que φ' ou ângulos incompatíveis) na camada \"" + (Z.nome || "?") + "\"."); return { ok: false, pendencias: r, avisos: s }; }
if (P.filter(function (za) { return za.camada === Z.nome; }).length === 0) P.push({ camada: Z.nome, K: aa });
var ba = (t === "rankine" && !y && Z.c && !q.desprezarCoesao) ? Z.c : 0, ca = j(aa), da = u === "passivo" ? 1 : -1;
var ea = Q, fa = Q + $ * (W - V), ga = aa * ea + da * 2 * ba * ca, ha = aa * fa + da * 2 * ba * ca;
var ia = G != null && W > G ? b * (W - G) : 0, ja = G != null && V > G ? b * (V - G) : 0;
O.push({ z: V, sEf: ga, u: ja, camada: Z.nome }, { z: W, sEf: ha, u: ia, camada: Z.nome });
var ka = W - V, la = ga, ma = ha, na = 0, oa = 0;
if (u === "ativo" && B) {
if (la >= 0 && ma >= 0) { na = (la + ma) / 2 * ka; oa = na > 0 ? V + ka * (la + 2 * ma) / (3 * (la + ma)) : 0; }
else if (la <= 0 && ma <= 0) { na = 0; }
else if (la < 0 && ma > 0) { var pa = ka * ma / (ma - la); na = ma * pa / 2; oa = W - pa / 3; }
else { var qa = ka * la / (la - ma); na = la * qa / 2; oa = V + qa / 3; }
} else { na = (la + ma) / 2 * ka; oa = (la + ma) !== 0 ? V + ka * (la + 2 * ma) / (3 * (la + ma)) : V + ka / 2; }
R += na; S += na * (D - oa); Q = fa; U = fa;
}
var ra = F > 0 && u === "ativo" ? 0.5 * b * F * F : 0, sa = F / 3, ta = R > 1e-12 ? S / R : D / 3, ua, va;
if (t === "coulomb") { var wa = f(z), xa = f(A); if (u === "ativo") { ua = R * g(wa - xa); va = R * h(wa - xa); } else { ua = R * h(xa); va = 0; } }
else { var ya = f(y || 0); ua = R * h(ya); va = R * g(ya); if (u === "passivo") { va = 0; ua = R; } }
return { ok: true, pendencias: [], avisos: s, teoria: t, modo: u, K: P, diagrama: O, H: D, E: R, Eh: ua, Ev: va, Ew: ra, yE: ta, yW: sa, momento: ua * ta + ra * sa, hw: F, beta: y, alfa: z, delta: A, q: x,
fonte: t === "coulomb" ? "Coulomb (Gerscovich 2010, p. 31-36)" : "Rankine (Gerscovich 2010, p. 15-26)" };
}
function o(q, r, s, t, u, v) {
var w = f(r), x = f(s), y = Math.PI - f(t), z = f(u || 0), A = 0, B, C = q / i(y), D = q, E = i(z);
for (B = w + f(0.02); B < y - f(0.02); B += f(0.01)) {
var F = g(B) - h(B) * E; if (Math.abs(F) < 1e-12) continue;
var G = (D - C * E) / F; if (G <= 0) continue; var H = G * h(B), I = G * g(B);
var J = v * Math.abs(C * I - D * H) / 2, K = g(y + x - (B - w)); if (K <= 1e-9) continue;
var L = J * g(B - w) / K; if (isFinite(L) && L > A) A = L;
}
return A;
}
var p = { VERSAO: 1, calcular: n, KRankine: k, KCoulomb: l, cunhaCoulombAtivo: o, GAMMA_AGUA: b };
a.InfContEmpuxo = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
