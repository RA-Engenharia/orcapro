/*RA:9ac1e25a3af919629a4f923a79da6f10:b4b939adf6c9916566acbec5477b1794*/
(function (a) {
"use strict";
function b(q) { return Array.isArray(q) ? q : []; }
function c(q) { return typeof q === "number" && isFinite(q); }
function d(q) { return q == null ? "" : String(q); }
function e(q) { return Math.round(q * 1e4) / 1e4; }
var f = 40000;
function g(q) {
var r = d(q).replace(/[,;]/g, " ").split(/\s+/), s = [], t, u;
for (t = 0; t < r.length; t++) { if (r[t] === "") continue; u = Number(r[t]); if (!isFinite(u)) return null; s.push(u); }
return s;
}
function h(q) {
if (q.length <= 1) return "revolucao";
var r = q[0], s = q[q.length - 1];
if (r === 0 && s === 90) return "quadrantes";
if (r === 0 && s === 180) return "plano0-180";
if (r === 90 && s === 270) return "plano90-270";
return "completa";
}
function i(q) { for (var r = 1; r < q.length; r++) if (!(q[r] > q[r - 1])) return false; return true; }
function j(q, r) {
var s = d(q).replace(/\r/g, "").split("\n"), t = 0, u = null, v = [], w = { ok: false, formato: "IES", avisos: v };
for (; t < s.length; t++) { var x = s[t].trim(); if (/^TILT\s*=/i.test(x)) { u = x.replace(/^TILT\s*=\s*/i, "").trim().toUpperCase(); t++; break; } }
if (u == null) { w.erro = "Não achei a linha TILT= (não parece um arquivo IES LM-63)."; return w; }
var y = s.slice(t).join(" "), z = g(y);
if (!z) { w.erro = "O arquivo tem texto onde deviam estar números (cabeçalho fotométrico)."; return w; }
var A = 0;
if (u === "INCLUDE") {
A = 1; var B = Math.round(z[A++]); if (!(B >= 0 && B < 200)) { w.erro = "TILT=INCLUDE com contagem inválida."; return w; }
A += B * 2; v.push("TILT=INCLUDE: os fatores de tilt da lâmpada foram ignorados.");
} else if (u !== "NONE") { v.push("TILT=" + u + " (arquivo de tilt externo) não é lido: tratado como NONE."); }
if (z.length - A < 13) { w.erro = "Cabeçalho fotométrico incompleto."; return w; }
var C = z[A++], D = z[A++], E = z[A++], F = Math.round(z[A++]), G = Math.round(z[A++]), H = Math.round(z[A++]), I = Math.round(z[A++]);
A += 3;
var J = z[A++]; A++; var K = z[A++];
if (H !== 1) { w.erro = "Tipo fotométrico " + H + " (" + (H === 2 ? "B" : H === 3 ? "A" : "?") + "): só o tipo C (luminária de via) é aceito. Peça ao fabricante o arquivo no tipo C."; return w; }
if (!(F >= 2 && F <= 361 && G >= 1 && G <= 361)) { w.erro = "Número de ângulos fora do possível (" + F + " verticais, " + G + " horizontais)."; return w; }
if (F * G > f) { w.erro = "Matriz grande demais (" + F * G + " valores)."; return w; }
if (!(E > 0)) { w.erro = "Fator multiplicador de candela inválido."; return w; }
if (z.length - A < F + G + F * G) { w.erro = "O arquivo tem menos números que o cabeçalho promete (" + (z.length - A) + " em vez de " + (F + G + F * G) + ")."; return w; }
var L = z.slice(A, A + F); A += F; var M = z.slice(A, A + G); A += G;
if (!i(L) || !i(M)) { w.erro = "Os ângulos não estão em ordem crescente."; return w; }
if (L[0] < 0 || L[F - 1] > 180 || M[0] < 0 || M[G - 1] > 360) { w.erro = "Ângulo fora de 0..180 (vertical) ou 0..360 (horizontal)."; return w; }
var N = c(J) && J > 0 ? J : 1;
if (N !== 1) v.push("Fator de balastro " + N + " do arquivo aplicado às candelas (LM-63): as intensidades já saem multiplicadas por ele.");
var O = [], P, Q; for (P = 0; P < F * G; P++) { Q = z[A + P] * E * N; if (!(Q >= 0)) { w.erro = "Candela negativa ou inválida na posição " + P + "."; return w; } O.push(e(Q)); }
var R = D < 0, S = R ? null : C * D;
if (I === 2) v.push("Dimensões do luminoso em metros (unidade 2); não entram no cálculo.");
if (L[0] > 0 && L[0] < 90) v.push("O primeiro ângulo vertical é " + L[0] + "° (não 0°): abaixo dele a intensidade é tomada como 0.");
w.fot = { formato: "IES", nome: d(r).slice(0, 120), tipo: "C", angV: L, angH: M, cd: O, lm: S, pot: c(K) && K > 0 ? K : null, mult: E, fBal: c(J) ? J : null, absoluta: R, simetria: h(M) };
w.ok = true; return w;
}
function k(q, r) {
var s = d(q).replace(/\r/g, "").split("\n"), t = [], u = { ok: false, formato: "LDT", avisos: t };
if (s.length < 30) { u.erro = "Arquivo curto demais para ser EULUMDAT."; return u; }
function v(W) { return d(s[W - 1]).trim(); }
var w = Number(v(2)), x = Number(v(3)), y = Math.round(Number(v(4))), z = Math.round(Number(v(6))), A = Number(v(24)), B = Math.round(Number(v(26)));
if (![w, x, y, z, A, B].every(c) || y < 1 || z < 2 || B < 1 || B > 20) { u.erro = "Cabeçalho EULUMDAT inválido (linhas 2 a 26)."; return u; }
var C = 0, D = 0, E = 26, F, G = 0;
for (F = 0; F < B; F++) { var H = Number(v(E + 1)), I = Number(v(E + 3)), J = Number(v(E + 6)); if (!c(H) || !c(I) || !c(J)) { u.erro = "Conjunto de lâmpadas " + (F + 1) + " inválido."; return u; } if (F === 0) { C = I; D = J; G = Math.abs(H); } E += 6; }
if (B > 1) t.push("O arquivo tem " + B + " conjuntos de lâmpadas: foi usado o fluxo do 1º conjunto, como está no arquivo (sem somar nem multiplicar pelo número de lâmpadas).");
var K = g(s.slice(E).join(" "));
if (!K) { u.erro = "Texto onde deviam estar números (razões diretas, ângulos ou intensidades)."; return u; }
var L = x === 0 ? y : x === 1 ? 1 : x === 4 ? y / 4 + 1 : y / 2 + 1;
if (L !== Math.floor(L)) { u.erro = "Mc = " + y + " não combina com a simetria " + x + "."; return u; }
var M = 10;
if (K.length < M + y + z + L * z) { u.erro = "Há menos números que o cabeçalho promete."; return u; }
var N = K.slice(M, M + y), O = K.slice(M + y, M + y + z), P = K.slice(M + y + z, M + y + z + L * z);
var Q = x === 3 ? y / 4 : 0;
if (x === 3 && Q !== Math.floor(Q)) { u.erro = "Mc = " + y + " não combina com a simetria 3."; return u; }
var R = x === 1 ? [0] : N.slice(Q, Q + L);
if (x !== 1 && R.length !== L) { u.erro = "Faltam ângulos C para a simetria " + x + "."; return u; }
if (!i(O) || !i(R)) { u.erro = "Ângulos fora de ordem."; return u; }
if (!(C > 0)) { u.erro = "Fluxo luminoso das lâmpadas zero: não dá para converter cd/klm em cd."; return u; }
var S = C / 1000 * (A > 0 ? A : 1), T = [], U;
for (U = 0; U < P.length; U++) { if (!(P[U] >= 0)) { u.erro = "Intensidade inválida."; return u; } T.push(e(P[U] * S)); }
if (w === 0 || w > 3) t.push("Tipo de simetria Ityp = " + w + " fora de 1 a 3.");
var V = x === 1 ? "revolucao" : x === 4 ? "quadrantes" : x === 2 ? "plano0-180" : x === 3 ? "plano90-270" : "completa";
u.fot = { formato: "LDT", nome: d(r).slice(0, 120), tipo: "C", angV: O, angH: R, cd: T, lm: C, pot: D > 0 ? D : null, mult: A > 0 ? A : 1, fBal: null, absoluta: false, simetria: V, isym: x, lampadas: G };
u.ok = true; return u;
}
function l(q, r) {
var s = d(q), t = d(r).toLowerCase();
if (/\.ldt$/.test(t)) return k(s, r);
if (/\.ies$/.test(t) || /^\s*IESNA/i.test(s) || /TILT\s*=/i.test(s)) return j(s, r);
return { ok: false, avisos: [], erro: "Formato não reconhecido: use um arquivo .ies (IESNA LM-63) ou .ldt (EULUMDAT)." };
}
function m(q, r) {
var s = q[0], t = q[q.length - 1];
r = ((r % 360) + 360) % 360;
if (q.length === 1) return 0;
if (s === 0 && t === 90) { if (r > 180) r = 360 - r; if (r > 90) r = 180 - r; return r; }
if (s === 0 && t === 180) { if (r > 180) r = 360 - r; return r; }
if (s === 90 && t === 270) { if (r < 90 || r > 270) r = (((180 - r) % 360) + 360) % 360; return Math.min(270, Math.max(90, r)); }
return r;
}
function n(q, r) {
var s = q.length, t = 0, u = s - 1;
if (r <= q[0]) return { i: 0, t: 0 };
if (r >= q[s - 1]) return { i: s - 2 >= 0 ? s - 2 : 0, t: 1 };
while (u - t > 1) { var v = (t + u) >> 1; if (q[v] <= r) t = v; else u = v; }
return { i: t, t: (r - q[t]) / (q[t + 1] - q[t]) };
}
function o(q, r, s) {
if (!q || !b(q.angV).length || !b(q.cd).length) return 0;
var t = q.angV, u = q.angH, v = t.length, w = u.length;
if (r < t[0] - 1e-9 || r > t[v - 1] + 1e-9) return 0;
var x = n(t, r), y = m(u, s, q.isym), z, A, B, C;
function D(H, I) { return q.cd[H * v + I]; }
if (w === 1) { A = 0; B = 0; C = 0; }
else if (q.isym === 0 || (q.isym === undefined && h(u) === "completa")) {
var E = u[w - 1];
if (E < 360 - 1e-9) { if (y < u[0]) y += 360; }
if (E < 360 - 1e-9 && y >= E) { A = w - 1; B = 0; C = (y - E) / (u[0] + 360 - E); }
else { z = n(u, y); A = z.i; B = Math.min(w - 1, z.i + 1); C = z.t; }
} else {
z = n(u, Math.min(u[w - 1], Math.max(u[0], y))); A = z.i; B = Math.min(w - 1, z.i + 1); C = z.t;
}
var F = D(A, x.i) * (1 - x.t) + D(A, Math.min(v - 1, x.i + 1)) * x.t, G = D(B, x.i) * (1 - x.t) + D(B, Math.min(v - 1, x.i + 1)) * x.t;
return F * (1 - C) + G * C;
}
var p = { VERSAO: 1, parse: l, parseIES: j, parseLDT: k, candela: o, dobrar: m, simetriaDe: h };
a.InfIlumIES = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
