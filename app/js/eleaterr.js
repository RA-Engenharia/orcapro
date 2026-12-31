/*RA:ed3b74cde8f39cf4425255fadc3a30cf:3237c9d0e53cfb07af2e59f120e3df27*/
(function (a) {
"use strict";
function b(s, t) { if (a[s]) return a[s]; if (typeof require === "function") { try { return require(t); } catch (u) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d(s, t) { var u = typeof s === "string" ? Number(s.trim().replace(",", ".")) : Number(s); return s != null && s !== "" && isFinite(u) ? u : t; }
function e(s) { return Math.round(s * 100) / 100; }
function f(s) { return (Math.round(s * 100) / 100).toFixed(2).replace(".", ","); }
function g(s) { return String(Math.round(s)); }
var h = { exotermica: { Tm: 1083, nome: "solda exotérmica" }, brasagem: { Tm: 450, nome: "brasagem" }, compressao: { Tm: 250, nome: "conector de pressão" } };
var i = { alfa: 0.00393, K0: 234, rhoR: 1.72, TCAP: 3.42 };
var j = [25, 35, 50, 70, 95, 120, 150, 185, 240, 300];
var k = 50;
function l(s) {
var t = String(s || "").split(/[;\n]+/), u = [], v = [];
t.forEach(function (y) {
var z = /a\s*=?\s*([\d.,]+)\s*(?:m)?[\s,:/]+R?\s*=?\s*([\d.,]+)/i.exec(y.trim());
if (!z) { if (y.trim()) v.push(y.trim()); return; }
if (z) { var A = d(z[1].replace(",", "."), null), B = d(z[2].replace(",", "."), null); if (A > 0 && B > 0) u.push({ a: A, R: B, rho: 2 * Math.PI * A * B }); else v.push(y.trim()); }
});
var w = u.length ? u.reduce(function (y, z) { return y + z.rho; }, 0) / u.length : null;
var x = u.length ? Math.max.apply(null, u.map(function (y) { return Math.abs(y.rho - w) / w; })) : 0;
return { rho: w, leituras: u, variacao: x, ignoradas: v };
}
function m(s, t, u) {
var v = Math.max(2, Math.ceil(s / u - 1e-6) + 1), w = Math.max(2, Math.ceil(t / u - 1e-6) + 1), x, y = [];
for (x = 0; x < w; x++) { var z = -t / 2 + t * x / (w - 1); y.push([-s / 2, z, s / 2, z]); }
for (x = 0; x < v; x++) { var A = -s / 2 + s * x / (v - 1); y.push([A, -t / 2, A, t / 2]); }
return { linhas: y, nx: v, ny: w, Dx: s / (v - 1), Dy: t / (w - 1), Lc: w * s + v * t };
}
function n(s, t, u) {
var v = 2 * (s + t), w = [], x = [[-s / 2, -t / 2], [s / 2, -t / 2], [s / 2, t / 2], [-s / 2, t / 2]];
if (u <= 0) return w;
if (u <= 4) return x.slice(0, u);
for (var y = 0; y < u; y++) {
var z = v * y / u;
if (z <= s) w.push([-s / 2 + z, -t / 2]); else if (z <= s + t) w.push([s / 2, -t / 2 + (z - s)]);
else if (z <= 2 * s + t) w.push([s / 2 - (z - s - t), t / 2]); else w.push([-s / 2, t / 2 - (z - 2 * s - t)]);
}
return w;
}
function o(s, t, u, v, w, x, y) {
var z = [];
s.linhas.forEach(function (O) {
var P = Math.sqrt(Math.pow(O[2] - O[0], 2) + Math.pow(O[3] - O[1], 2)), Q = Math.max(1, Math.ceil(P / Math.max(0.5, Math.min(s.Dx, s.Dy) / 4)));
for (var R = 0; R < Q; R++) { var S = (R + 0.5) / Q; z.push([O[0] + (O[2] - O[0]) * S, O[1] + (O[3] - O[1]) * S, v, P / Q]); }
});
x.forEach(function (O) { for (var P = 0; P < 3; P++) z.push([O[0], O[1], v + y * (P + 0.5) / 3, y / 3]); });
function A(O, P) { var Q = 0; for (var R = 0; R < z.length; R++) { var S = z[R], T = O - S[0], U = P - S[1], V = Math.sqrt(T * T + U * U + S[2] * S[2]); Q += S[3] / Math.max(V, 0.25); } return Q; }
var B = 32, C = t * 1.2, D = u * 1.2, E = [], F, G, H = 0, I = Infinity;
for (F = 0; F <= B; F++) for (G = 0; G <= B; G++) {
var J = -C / 2 + C * F / B, K = -D / 2 + D * G / B, L = A(J, K); E.push(L);
if (Math.abs(J) <= t / 2 + 1e-9 && Math.abs(K) <= u / 2 + 1e-9) { if (L > H) H = L; if (L < I) I = L; }
}
[[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (O) { var P = A(O[0] * (t / 2 - s.Dx / 2), O[1] * (u / 2 - s.Dy / 2)); if (P < I) I = P; });
var M = Math.max(H - I, 1e-9);
var N = Infinity;
[[0, 1], [1, 0], [1, 1]].forEach(function (O) { N = Math.min(N, A(O[0] * (t / 2 + (O[1] ? 0.7071 : 1)), O[1] * (u / 2 + (O[0] ? 0.7071 : 1)))); });
return { n: B, A: C, B: D, fora1m: Math.max(0, w * (H - N) / M), toque: E.map(function (O) { return Math.max(0, w * (H - O) / M); }) };
}
var p = { rhos: 3000, hs: 0.10, h: 0.5, D: 5, nH: 4, Lr: 2.4, hastesPerimetro: true, Sf: 1, ts: 0.5, peso: "50", conexao: "exotermica", secao: 50, Ta: 40, XR: 10 };
function q(s) {
var t = c(), u = {};
Object.keys(p).forEach(function (wa) { u[wa] = p[wa]; });
Object.keys(s || {}).forEach(function (wa) { if (s[wa] !== "" && s[wa] != null) u[wa] = s[wa]; });
var v = d(u.rho, null), w = null;
if (!(v > 0) && u.medicoes) { w = l(u.medicoes); v = w.rho; }
var x = d(u.Lx, null), y = d(u.Ly, null), z = d(u.D, null), A = d(u.h, null), B = d(u.secao, null), C = d(u.If, null), D = d(u.ts, null);
var E = d(u.rhos, null), F = d(u.hs, null), G = Math.max(0, Math.round(d(u.nH, 0))), H = d(u.Lr, 0), I = d(u.Sf, 1);
if (!(v > 0)) return t.invalido("ele-aterr", "Informe a resistividade do solo (Ω·m) ou as medições de Wenner (ex.: a=2 R=35; a=4 R=18).");
if (!(x > 0 && y > 0)) return t.invalido("ele-aterr", "Informe as dimensões da malha (m).");
if (!(z > 0 && z <= Math.max(x, y))) return t.invalido("ele-aterr", "Espaçamento entre condutores inválido.");
if (!(A > 0)) return t.invalido("ele-aterr", "Informe a profundidade da malha (m).");
if (!(C > 0)) return t.invalido("ele-aterr", "Informe a corrente de falta fase-terra na média tensão (3I0, A) — a concessionária fornece.");
if (!(D >= 0.03 && D <= 3)) return t.invalido("ele-aterr", "Tempo de eliminação da falta entre 0,03 e 3 s (faixa em que vale o limite de corrente no corpo).");
if (!(B > 0)) return t.invalido("ele-aterr", "Informe a seção do condutor da malha (mm²).");
if (!(E > 0 && F >= 0)) return t.invalido("ele-aterr", "Informe a resistividade e a espessura da camada superficial.");
if (!(I > 0 && I <= 1)) return t.invalido("ele-aterr", "Fator de divisão da corrente entre 0 e 1.");
var J = t.novo("ele-aterr");
var K = d(u.XR, 10), L = K / (2 * Math.PI * 60), M = Math.sqrt(1 + L / D * (1 - Math.exp(-2 * D / L)));
var N = M * I * C;
var O = m(x, y, z), P = Math.max(O.Dx, O.Dy), Q = Math.min(O.Dx, O.Dy), R = x * y, S = O.Lc, T = G * H, U = S + T, V = 2 * (x + y);
var W = Math.sqrt(4 * B / Math.PI) / 1000;
var X = 1 - 0.09 * (1 - v / E) / (2 * F + 0.09);
var Y = String(u.peso) === "70" ? 0.157 : 0.116;
var Z = (1000 + 1.5 * X * E) * Y / Math.sqrt(D), _ = (1000 + 6 * X * E) * Y / Math.sqrt(D);
var $ = v * (1 / U + 1 / Math.sqrt(20 * R) * (1 + 1 / (1 + A * Math.sqrt(20 / R))));
var aa = N * $;
var ba = 2 * S / V, ca = Math.sqrt(V / (4 * Math.sqrt(R))), da = ba * ca;
var ea = !!u.hastesPerimetro && G > 0;
var fa = ea ? 1 : 1 / Math.pow(2 * da, 2 / da), ga = Math.sqrt(1 + A / 1);
var ha = 1 / (2 * Math.PI) * (Math.log(P * P / (16 * A * W) + Math.pow(P + 2 * A, 2) / (8 * P * W) - A / (4 * W)) + fa / ga * Math.log(8 / (Math.PI * (2 * da - 1))));
var ia = 0.644 + 0.148 * da;
var ja = ea ? S + (1.55 + 1.22 * (H / Math.sqrt(x * x + y * y))) * T : S + T;
var ka = v * N * ha * ia / ja;
var la = (1 / Math.PI) * (1 / (2 * A) + 1 / (Q + A) + (1 / Q) * (1 - Math.pow(0.5, da - 2)));
var ma = 0.75 * S + 0.85 * T;
var na = v * N * la * ia / ma;
var oa = h[u.conexao] || h.exotermica, pa = d(u.Ta, 40);
var qa = M * C / 1000 / Math.sqrt((i.TCAP * 1e-4) / (D * i.alfa * i.rhoR) * Math.log((i.K0 + oa.Tm) / (i.K0 + pa)));
var ra = aa <= Z;
var sa = function (wa) { return { norma: "IEEE Std 80", obs: wa }; };
J.ver("Tensão de malha (toque dentro da malha) ≤ tolerável", e(ka), e(Z), "V", sa("pessoa de " + (Y === 0.157 ? "70" : "50") + " kg" + (ra ? "; o GPR já é menor que o toque tolerável" : "")));
J.ver("Tensão de passo ≤ tolerável", e(na), e(_), "V", sa(""));
J.ver("Condutor suporta a corrente de falta (fusão)", e(qa), B, "mm²", sa(oa.nome + " (Tm " + oa.Tm + " °C), " + f(D) + " s, corrente com decremento " + g(M * C) + " A"));
J.ver("Condutor mínimo da malha", k, B, "mm²", { norma: "critério de projeto (NBR 15751 / NBR 5419: cobre nu 50 mm²)" });
var ta = d(u.rgMax, null);
if (ta > 0) J.ver("Resistência da malha ≤ exigida", e($), ta, "Ω", { norma: "exigência informada (concessionária)" });
if (aa > Z) J.aviso("A elevação da malha (" + g(aa) + " V) passa do toque tolerável: cercas, tubulações, neutro da baixa e cabos de comunicação que saem da área levam essa tensão para fora — isolar, seccionar ou incluir na malha.");
var ua = o(O, x, y, A, ka, n(x, y, G), H);
if (ua.fora1m > Z) J.aviso("Do lado de fora, a 1 m da borda da malha, o toque chega a cerca de " + g(ua.fora1m) + " V, acima do tolerável (" + g(Z) + " V): cerca ou portão metálico ligado à malha deve ficar pelo menos 1 m para dentro da borda dela.");
if (w && w.ignoradas.length) J.pendencia("Medição não lida: \"" + w.ignoradas.join("\"; \"") + "\". Escreva como a=2 R=35.");
if (A < 0.25 || A > 2.5) J.pendencia("Profundidade fora de 0,25 a 2,5 m: faixa de validade das fórmulas simplificadas.");
if (W >= 0.25 * A) J.pendencia("Diâmetro do condutor acima de h/4: faixa de validade das fórmulas simplificadas.");
if (Q < 2.5) J.pendencia("Espaçamento abaixo de 2,5 m: faixa de validade das fórmulas simplificadas.");
if (w && w.variacao > 0.3) J.pendencia("As medições variam " + g(w.variacao * 100) + " % em relação à média: o solo é estratificado e o modelo de camada única não serve sozinho — fazer a estratificação (duas camadas).");
if (u.peso !== "70") J.aviso("Limite para 50 kg (público ou acesso não controlado). Área restrita a adultos pode usar 70 kg.");
else J.aviso("Limite para 70 kg, 35 % acima do de 50 kg: só para área restrita a trabalhadores. A NBR 15751 usa 50 kg — confirmar com a concessionária.");
J.premissa("Solo", "ρ = " + f(v) + " Ω·m" + (w ? " (média de " + w.leituras.length + " leituras Wenner)" : " (informada)"), "");
J.premissa("Camada superficial", "ρs = " + g(E) + " Ω·m, " + f(F) + " m; Cs = " + f(X), "IEEE 80 eq. 27");
J.premissa("Falta", "3I0 = " + g(C) + " A; divisão Sf " + f(I) + "; decremento Df " + f(M) + " (X/R " + g(K) + "); corrente na malha IG = " + g(N) + " A; t = " + f(D) + " s", "IEEE 80");
J.premissa("Malha", f(x) + " × " + f(y) + " m, " + O.ny + " × " + O.nx + " condutores (" + f(O.Dx) + " × " + f(O.Dy) + " m), h " + f(A) + " m, " + g(B) + " mm², " + G + " haste(s) de " + f(H) + " m; cabo " + g(S) + " m", "");
J.premissa("Resistência e GPR", "Rg = " + f($) + " Ω; GPR = " + g(aa) + " V", "Sverak");
J.premissa("Toleráveis", "toque " + g(Z) + " V; passo " + g(_) + " V", "");
J.premissa("Fatores", "n " + f(da) + "; Km " + f(ha) + "; Ks " + f(la) + "; Ki " + f(ia), "Thapar–Gerez");
var va = n(x, y, G);
return J.fechar({ assinatura: t.assinatura(u), e: u, rho: v, Cs: X, Etoque: Z, Epasso: _, Rg: $, GPR: aa, IG: N, Df: M, Em: ka, Es: na, Amin: qa,
n: da, Km: ha, Ks: la, Ki: ia, Lc: S, LR: T, G: O, Lx: x, Ly: y, h: A, secao: B, nH: G, Lr: H, hastes: va, mapa: ua });
}
var r = { calcular: q, wenner: l, geometria: m, CONEXAO: h, SECOES: j, PADRAO: p };
a.EleAterr = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
