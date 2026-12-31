/*RA:e87ba29aac1c58fafebdf5b0d1b87ae3:c93ab54a4b7809ef5340adc939f84b14*/
(function (a) {
"use strict";
function b(o, p) { if (a[o]) return a[o]; if (typeof require === "function") { try { return require(p); } catch (q) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d(o, p) { if (o == null || o === "") return p; var q = Number(String(o).replace(",", ".")); return isFinite(q) ? q : p; }
function e(o, p) { return (Math.round(o * Math.pow(10, p)) / Math.pow(10, p)).toFixed(p).replace(".", ","); }
var f = 10, g = 0.25, h = 1 / 500, i = 1.1;
function j(o, p, q) {
if (!(o > 0 && p > 0)) return 0;
if (!(q > 0)) return 0.25;
var r = o / q, s = p / q, t = r * r + s * s + 1, u = r * r * s * s, v = Math.sqrt(t);
return (2 * r * s * v / (t + u) * (t + 1) / t + Math.atan2(2 * r * s * v, t - u)) / (4 * Math.PI);
}
function k(o, p, q, r, s, t, u, v) {
function w(x, y) { return (x < 0 ? -1 : 1) * (y < 0 ? -1 : 1) * j(Math.abs(x), Math.abs(y), v); }
return o * (w(q - t, s - u) - w(p - t, s - u) - w(q - t, r - u) + w(p - t, r - u));
}
function l(o) {
return String(o || "").split(/[;\n]+/).map(function (p) { return p.trim(); }).filter(Boolean).map(function (p) {
var q = p.split(/\s+/).map(function (r) { return d(r, NaN); });
return { H: q[0], E: q[1], g: q[2] == null ? 18 : q[2], Cc: q[3] || 0, e0: q[4] || 0, Cr: q[5] || 0, sp: q[6] || 0 };
});
}
function m(o) {
o = o || {};
var p = c(), q = d(o.Df, 0), r = o.camadas || [], s = (o.sapatas || []).filter(function (E) { return E && E.N > 0; }), t = o.NA === "" || o.NA == null ? null : d(o.NA, null);
if (!s.length) return p.invalido("recalque", "Informe a carga e os lados da sapata.");
if (s.some(function (E) { return !(E.B > 0 && E.L > 0); })) return p.invalido("recalque", "Informe os lados B e L da sapata.");
if (!r.length) return p.invalido("recalque", "Informe as camadas de solo abaixo da base (espessura, Es, peso específico).");
if (r.some(function (E) { return !(E.H > 0 && E.H <= 60) || !(E.g > 0) || !(E.E > 0 || E.Cc > 0) || (E.Cc > 0 && !(E.e0 > 0)); })) return p.invalido("recalque", "Camada incompleta: espessura, peso específico e Es (ou Cc com e0).");
var u = d(o.dist, 0);
if (s.length > 1 && !(u >= (s[0].B + s[1].B) / 2)) return p.invalido("recalque", "Informe a distância entre os centros das sapatas (maior que a soma das meias larguras).");
var v = r[0].g, w = o.alivio ? v * q : 0;
s = s.map(function (E, F) { return { B: E.B, L: E.L, N: E.N, x: F ? u : 0, q: Math.max(0, i * E.N / (E.B * E.L) - w) }; });
function x(E) {
var F = 0, G = 0, H = 0, I = E, J = Math.min(I, q); G += v * J; I -= J;
while (I > 1e-9 && H < r.length) { J = Math.min(I, r[H].H); G += r[H].g * J; I -= J; H++; }
if (I > 1e-9) G += r[r.length - 1].g * I;
F = t == null ? 0 : Math.max(0, E - t);
return G - f * F;
}
function y(E, F) { return s.reduce(function (G, H) { return G + k(H.q, H.x - H.B / 2, H.x + H.B / 2, -H.L / 2, H.L / 2, E, 0, F); }, 0); }
var z = p.novo("recalque");
z.norma("ABNT NBR 6122 (recalques)");
var A = s.map(function (E) {
var F = 0, G = 0, H = 0, I = [], J = [];
r.forEach(function (K) {
var L = Math.max(1, Math.ceil(K.H / g)), M = K.H / L, N, O = 0, P = 0, Q = 0;
for (N = 0; N < L; N++) {
var R = F + (N + 0.5) * M, S = y(E.x, R), T = x(q + R), U = T + S;
Q = Math.max(Q, S); J.push({ z: R, ds: S, s0: T });
if (K.E > 0) O += S * M / (K.E * 1000);
if (K.Cc > 0 && T > 0) {
var V = 1 / (1 + K.e0);
if (K.sp > T && K.Cr > 0) P += M * V * (K.Cr * Math.log(Math.min(U, K.sp) / T) + (U > K.sp ? K.Cc * Math.log(U / K.sp) : 0)) / Math.LN10;
else P += M * V * K.Cc * Math.log(U / T) / Math.LN10;
}
}
I.push({ de: F, ate: F + K.H, imediato: O * 1000, adensamento: P * 1000, dsMax: Q }); G += O; H += P; F += K.H;
});
return { B: E.B, L: E.L, N: E.N, x: E.x, q: E.q, imediato: G * 1000, adensamento: H * 1000, total: (G + H) * 1000, camadas: I, perfil: J, fundo: y(E.x, F) };
});
z.premissa("Pressão líquida", A.map(function (E) { return e(E.q, 0) + " kPa"; }).join(" e ") + " (carga × 1,1 de peso próprio" + (o.alivio ? ", menos o solo escavado" : "") + ")", "projetista");
z.premissa("Tensões", "Newmark (Boussinesq), " + (s.length > 1 ? "com a influência da sapata vizinha" : "sapata isolada") + "; ponto no centro", "Newmark (1935)");
z.premissa("Recalque imediato", "Σ Δσ·H/Es, sem o confinamento lateral", "a favor da segurança");
if (A.some(function (E) { return E.adensamento > 0; })) z.premissa("Adensamento", "primário (Terzaghi), sem a evolução no tempo", "Terzaghi");
z.pendencia("Es, Cc e e0 são do laudo ou de ensaio: o app não os tira do SPT.");
z.pendencia("Rigidez da estrutura e recalque secundário não considerados.");
var B = d(o.admissivel, 0);
A.forEach(function (E, F) {
var G = A.length > 1 ? "Sapata " + (F + 1) : "Sapata";
z.ver(G + ": recalque total", E.total, B > 0 ? B : null, "mm", { fonte: B > 0 ? "limite informado pelo projetista" : "" });
if (E.fundo > 0.1 * E.q) z.pendencia(G + ": abaixo da última camada o acréscimo ainda é " + e(100 * E.fundo / E.q, 0) + " % da pressão: informe camadas mais fundas (ou o impenetrável).");
});
if (!(B > 0)) z.pendencia("Informe o recalque admissível da obra para o app conferir.");
var C = null;
if (A.length > 1) {
var D = Math.abs(A[0].total - A[1].total) / 1000 / u;
C = { dr: Math.abs(A[0].total - A[1].total), v: D, L: u };
z.ver("Distorção angular entre as sapatas (×1000)", D * 1000, h * 1000, "", { soAviso: true, fonte: "limite usual 1/500 (Bjerrum, 1963)" });
}
return z.fechar({ assinatura: p.assinatura(o), Df: q, NA: t, camadas: r, sapatas: A, dist: u, distorcao: C, admissivel: B });
}
var n = { calcular: m, lerCamadas: l, newmark: j, sigmaRet: k };
a.FundRecalque = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
