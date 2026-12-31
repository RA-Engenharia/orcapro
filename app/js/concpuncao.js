/*RA:291792b3989af5f21aab3bc834214ac6:40b9f60a92f27c2d5de367bac22c40cd*/
(function (a) {
"use strict";
function b(n, o) { if (a[n]) return a[n]; if (typeof require === "function") { try { return require(o); } catch (p) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d(n, o) { if (n == null || n === "") return o; var p = Number(String(n).replace(",", ".")); return isFinite(p) ? p : o; }
function e(n, o) { return (Math.round(n * Math.pow(10, o)) / Math.pow(10, o)).toFixed(o).replace(".", ","); }
var f = Math.PI, g = [6.3, 8, 10, 12.5, 16];
function h(n) { return f * n * n / 400; }
function i(n) {
var o = [[0.5, 0.45], [1, 0.6], [2, 0.7], [3, 0.8]], p;
if (n <= 0.5) return 0.45;
for (p = 1; p < o.length; p++) if (n <= o[p][0]) return o[p - 1][1] + (o[p][1] - o[p - 1][1]) * (n - o[p - 1][0]) / (o[p][0] - o[p - 1][0]);
return 0.8;
}
function j(n, o, p) {
var q = n.c1, r = n.c2;
if (n.forma === "circ") return { u: f * (n.D + 2 * o), termos: [[{ eixo: "R", K: 0.6, Wp: Math.pow(n.D + 2 * o, 2), estar: 0 }]] };
if (n.posicao === "interno") return { u: 2 * (q + r) + 2 * f * o, termos: [[
{ eixo: "1", K: i(q / r), Wp: q * q / 2 + q * r + 2 * o * r + 4 * o * o + f * o * q, estar: 0 },
{ eixo: "2", K: i(r / q), Wp: r * r / 2 + q * r + 2 * o * q + 4 * o * o + f * o * r, estar: 0 }]] };
var s = Math.min(1.5 * p, 0.5 * q), t = Math.min(1.5 * p, 0.5 * r), u = function (A) { return f * o * A / 4 + o * o; };
if (n.posicao === "borda") {
var v = 2 * s + r + f * o, w = (2 * s * (q / 2 - s / 2) + 2 * u(q) + r * (q / 2 + o)) / v;
return { u: v, termos: [[
{ eixo: "1", K: i(q / r), Wp: q * q / 2 + q * r / 2 + r * o + 2 * o * o + f * o * q / 2, estar: w },
{ eixo: "2", K: i(r / (2 * q)), Wp: r * r / 4 + q * r + 2 * o * q + 2 * o * o + f * o * r / 2, estar: 0 }]] };
}
var x = s + t + f * o / 2;
var y = (s * (q / 2 - s / 2) + u(q) + t * (q / 2 + o)) / x, z = (t * (r / 2 - t / 2) + u(r) + s * (r / 2 + o)) / x;
return { u: x, termos: [
[{ eixo: "1", K: i(q / r), Wp: q * q / 4 + q * r / 2 + o * r + o * o + f * o * q / 4, estar: y }],
[{ eixo: "2", K: i(r / q), Wp: r * r / 4 + q * r / 2 + o * q + o * o + f * o * r / 4, estar: z }]] };
}
function k(n, o, p, q, r, s) {
var t = j(n, o, p), u = t.u * (1 - (s || 0)), v = null;
t.termos.forEach(function (w) {
var x = q / (u * p), y = [];
w.forEach(function (z) {
var A = z.eixo === "R" ? Math.sqrt(r[0] * r[0] + r[1] * r[1]) : r[z.eixo === "1" ? 0 : 1], B = z.estar > 0 ? A : Math.abs(A);
var C = B >= 0 ? Math.max(0, B - q * z.estar) : -B + q * z.estar, D = z.K * C / (z.Wp * p);
x += D; y.push({ eixo: z.eixo, K: z.K, Wp: z.Wp, estar: z.estar, MSd: B, liquido: C, tau: D });
});
if (!v || x > v.tau) v = { tau: x, u: u, termos: y, a: o };
});
return v;
}
function l(n) {
n = n || {};
var o = c(), p = n.posicao || "interno", q = n.forma || "ret", r = d(n.N, 0), s = d(n.h, 0), t = d(n.fck, 25);
var u = d(n.c1, 0), v = d(n.c2, 0), w = d(n.D, 0), x = d(n.Asx, 0), y = d(n.Asy, 0), z = d(n.cob, 2.5);
if (q === "circ") { if (!(w > 0)) return o.invalido("puncao", "Informe o diâmetro do pilar."); if (p !== "interno") return o.invalido("puncao", "Pilar circular de borda ou canto não é tratado: use a seção retangular equivalente."); }
else if (!(u > 0 && v > 0)) return o.invalido("puncao", "Informe os dois lados do pilar.");
if (!(r > 0)) return o.invalido("puncao", "Informe a força normal que a laje entrega ao pilar.");
if (!(s > 0)) return o.invalido("puncao", "Informe a espessura da laje (no capitel, se houver).");
if (!(x > 0 && y > 0)) return o.invalido("puncao", "Informe a armadura de flexão sobre o pilar nas duas direções (cm²/m): a resistência depende dela.");
if (!(t >= 20 && t <= 50)) return o.invalido("puncao", "fck fora do intervalo do motor (C20 a C50).");
var A = d(n.d, 0) || s - z - 1.25; if (!(A > 3)) return o.invalido("puncao", "Altura útil pequena demais.");
var B = 1.4, C = B * r, D = [B * d(n.M1, 0) * 100, B * d(n.M2, 0) * 100], E = Math.max(0, d(n.furo, 0));
var F = { posicao: p, forma: q, c1: u, c2: v, D: w }, G = 2 * A, H = E > 0 ? Math.min(0.9, E / j(F, G, A).u) : 0;
var I = Math.min(0.02, Math.sqrt((x / (100 * A)) * (y / (100 * A)))), J = Math.min(2, 1 + Math.sqrt(20 / A));
var K = t / 1.4, L = 0.27 * (1 - t / 250) * K / 10, M = 0.13 * J * Math.pow(100 * I * t, 1 / 3) / 10;
var N = k(F, 0, A, C, D, 0), O = k(F, G, A, C, D, H);
var P = o.novo("puncao");
P.norma("ABNT NBR 6118 (19.5)");
P.premissa("Pilar", (q === "circ" ? "circular Ø " + e(w, 0) : e(u, 0) + " × " + e(v, 0)) + " cm, " + { interno: "interno", borda: "de borda", canto: "de canto" }[p], "projetista");
P.premissa("Altura útil d", e(A, 1) + " cm" + (d(n.d, 0) ? "" : " (h − cobrimento − 1,25)"), d(n.d, 0) ? "projetista" : "adotado");
P.premissa("Taxa de flexão ρ = √(ρx·ρy)", e(100 * I, 3) + " % (limite 2 %)", "NBR 6118 19.5.3.2");
P.premissa("Força de cálculo", "FSd = 1,4·N = " + e(C, 0) + " kN, sem descontar a carga dentro do contorno (a favor da segurança)", "NBR 6118");
if (p !== "interno") P.premissa("Sentido do momento", "positivo = do vão interno (traciona a laje em cima, na face de dentro do pilar); negativo = contrário, sem o alívio FSd·e*", "NBR 6118 19.5.2.3 e 19.5.2.4");
if (p !== "interno") P.pendencia("Borda e canto: contornos e Wp calculados pela definição, sem comparação com exemplo resolvido.");
P.ver("Compressão diagonal no contorno C (face do pilar)", N.tau * 10, L * 10, "MPa", { norma: "NBR 6118", item: "19.5.3.1" });
var Q = O.tau > M + 1e-12, R = null, S = null;
if (!Q) P.ver("Punção no contorno C' (2d), sem armadura", O.tau * 10, M * 10, "MPa", { norma: "NBR 6118", item: "19.5.3.2" });
else {
var T = n.tipoArm === "estribo" ? "estribo" : "conector", U = T === "estribo" ? 25 : 30;
var V = Math.floor(0.75 * A * 2) / 2, W = Math.floor(0.5 * A * 2) / 2, X = 0.10 * J * Math.pow(100 * I * t, 1 / 3) / 10;
var Y = Math.max(0, O.tau - X) * O.u * A * V / (1.5 * A * U);
P.premissa("Armadura de punção", (T === "estribo" ? "estribos" : "conectores (studs)") + ", fywd = " + U * 10 + " MPa (sem o aumento permitido em laje espessa)", "NBR 6118 19.4.2");
var Z = 3, _, $, aa = null;
while (Z <= 40) { _ = W + (Z - 1) * V; if (k(F, _ + G, A, C, D, H).tau <= M) break; Z++; }
if (Z > 40) P.ver("Contorno C'' além da armadura", k(F, _ + G, A, C, D, H).tau * 10, M * 10, "MPa", { obs: "a armadura não resolve: aumente a laje, o pilar ou use capitel" });
else {
var ba = j(F, _, A).u, ca = Math.max(p === "interno" ? 8 : p === "borda" ? 6 : 4, Math.ceil(ba / (2 * A)));
for ($ = 0; $ < g.length; $++) {
var da = Math.max(ca, Math.ceil(Y / h(g[$]) - 1e-9));
aa = { phi: g[$], porLinha: da, Asw: da * h(g[$]) };
if (j(F, W, A).u / da >= 4) break;
}
S = k(F, _ + G, A, C, D, H);
var ea = X + 1.5 * (A / V) * aa.Asw * U / (O.u * A);
R = { tipo: T, phi: aa.phi, porLinha: aa.porLinha, linhas: Z, s0: W, sr: V, Asw: aa.Asw, AswNec: Y, rUltima: _, tauRd3: ea * 10, total: Z * aa.porLinha, comprimento: Math.max(5, s - 2 * z) };
P.ver("Punção no contorno C' (2d), com armadura", O.tau * 10, ea * 10, "MPa", { norma: "NBR 6118", item: "19.5.3.3" });
P.ver("Contorno C'' (2d além da última linha), sem armadura", S.tau * 10, M * 10, "MPa", { norma: "NBR 6118", item: "19.5.3.4" });
P.ver("Espaçamento das barras na primeira linha", 4, j(F, W, A).u / aa.porLinha, "cm", { soAviso: true, fonte: "folga mínima adotada para montar" });
P.ver("Espaçamento na última linha (se ≤ 2d)", ba / aa.porLinha, 2 * A, "cm", { norma: "NBR 6118", item: "20.4" });
}
}
var fa = 1.5 * 1.2 * r / (50 / 1.15), ga = d(n.AsInf, 0);
if (ga > 0) P.ver("Colapso progressivo: barras inferiores pelo pilar (fyd·As ≥ 1,5·FSd)", fa, ga, "cm²", { norma: "NBR 6118", item: "19.5.4", fonte: "FSd com γf = 1,2; soma das faces atravessadas" });
else P.pendencia("Colapso progressivo: precisam atravessar o pilar " + e(fa, 2) + " cm² de barras inferiores ancoradas (soma das faces). Informe o que há para conferir.");
P.ver("Espessura mínima da laje lisa", 16, s, "cm", { soAviso: true, fonte: "NBR 6118 13.2.4.1 (16 cm lisa; 14 cm cogumelo) — valor não conferido no texto" });
P.pendencia("Se a estabilidade do edifício depender da laje lisa, a norma pede armadura de punção mesmo sem necessidade: não conferido.");
P.pendencia("A armadura de flexão e a flecha da laje não são calculadas aqui.");
return P.fechar({ assinatura: o.assinatura(n), posicao: p, forma: q, geo: F, d: A, h: s, cob: z, FSd: C, M: D, rho: I, ke: J, tauRd1: M * 10, tauRd2: L * 10,
C: N, Cl: O, Cll: S, armadura: R, precisaArmadura: Q, AsColapso: fa, N: r, fck: t });
}
var m = { calcular: l, contorno: j, tensao: k, coefK: i };
a.ConcPuncao = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
