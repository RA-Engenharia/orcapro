/*RA:f96352e6a693a09a0bccef8998cd8a57:67a3ff13b31254aa61b714233866d1aa*/
(function (a) {
"use strict";
function b(B, C) { if (a[B]) return a[B]; if (typeof require === "function") { try { return require(C); } catch (D) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d(B, C) { if (B == null || B === "") return C; var D = Number(String(B).replace(",", ".")); return isFinite(D) ? D : C; }
function e(B, C) { if (B == null || !isFinite(B)) return "-"; C = C == null ? 2 : C; return (Math.round(B * Math.pow(10, C)) / Math.pow(10, C)).toFixed(C).replace(".", ","); }
var f = 200000, g = 77000, h = 7850;
var i = [[20, 1, 1], [100, 1, 1], [200, 1, 0.9], [300, 1, 0.8], [400, 1, 0.7], [500, 0.78, 0.6], [600, 0.47, 0.31], [700, 0.23, 0.13],
[800, 0.11, 0.09], [900, 0.06, 0.0675], [1000, 0.04, 0.045], [1100, 0.02, 0.0225], [1200, 0, 0]];
function j(B, C) {
if (B <= 20) return 1; if (B >= 1200) return 0;
for (var D = 1; D < i.length; D++) if (B <= i[D][0]) { var E = i[D - 1], F = i[D]; return E[C] + (F[C] - E[C]) * (B - E[0]) / (F[0] - E[0]); }
return 0;
}
function k(B) { return j(B, 1); }
function l(B) { return j(B, 2); }
function m(B) { return 20 + 345 * Math.log(8 * B + 1) / Math.LN10; }
function n(B) {
if (B < 600) return 425 + 0.773 * B - 1.69e-3 * B * B + 2.22e-6 * B * B * B;
if (B < 735) return 666 + 13002 / (738 - B);
if (B < 900) return 545 + 17820 / (B - 731);
return 650;
}
function o(B, C, D) {
var E = B.prot ? 15 : 5, F = 20, G = 0, H = 20, I = (D != null ? 360 : C) * 60;
while (G < I - 1e-9) {
var J = Math.min(E, I - G), K = G + J, L = m(K / 60), M;
if (!B.prot) {
var N = 25 * (L - F) + 0.7 * 5.67e-8 * (Math.pow(L + 273, 4) - Math.pow(F + 273, 4));
M = B.ksh * B.uA / (n(F) * h) * N * J;
} else {
var O = B.prot, P = n(F), Q = O.c * O.rho * O.t * O.um / (P * h);
M = O.lambda * O.um / (O.t * P * h) * (L - F) * J / (1 + Q / 4) - (L - H) / (4 / Q + 1);
if (M < 0 && L > H) M = 0;
}
F += M; H = L; G = K;
if (D != null && F >= D) return G / 60;
}
return D != null ? null : F;
}
function p(B, C) {
var D = 0.022 * Math.sqrt(f / C), E = 0.5 * (1 + D * B + B * B);
return 1 / (E + Math.sqrt(Math.max(0, E * E - B * B)));
}
function q(B, C) {
var D = Math.sqrt(f / C), E = !!B.soldado, F = E ? B.hw : B.h, G = B.bf / (2 * B.tf), H = F / B.tw;
var I = Math.min(0.76, Math.max(0.35, 4 / Math.sqrt(B.hw / B.tw)));
var J = 0.85 * 0.38 * D, K = 0.85 * (E ? 0.95 * Math.sqrt(I * f / (0.7 * C)) : 0.83 * Math.sqrt(f / (0.7 * C)));
var L = 0.85 * 3.76 * D, M = 0.85 * 5.70 * D;
var N = 0.85 * (E ? 0.64 * Math.sqrt(I * f / C) : 0.56 * D), O = 0.85 * 1.49 * D;
var P = 0.85 * 1.10 * Math.sqrt(5 * f / C), Q = (E ? B.hw : B.h) / B.tw;
return { mesa: G, alma: H, flp: J, flr: K, alp: L, alr: M, flexao: (G > K || H > M) ? "esbelta" : ((G > J || H > L) ? "semi" : "compacta"),
compOk: G <= N && H <= O, flc: N, alc: O, cortOk: Q <= P, alv: P };
}
function r(B, C, D) {
return D * Math.PI * Math.PI * f * B.Iy / (C * C) * Math.sqrt(B.Cw / B.Iy * (1 + 0.039 * B.J * C * C / B.Cw));
}
function s(B, C) {
var D = B.sec, E = B.fy, F = B.o, G = k(C), H = l(C), I = B.cl, J = [];
var K = { th: C, ky: G, kE: H, NtRd: G * D.A * E / 1000, NcRd: null, MRd: null, VRd: null, falta: J };
if (F.Nc > 0) {
if (!I.compOk) J.push("Compressão: mesa ou alma esbelta em incêndio (flambagem local não calculada).");
else {
var L = Math.PI * Math.PI * f * D.Ix / Math.pow(F.KLx * 1000, 2), M = Math.PI * Math.PI * f * D.Iy / Math.pow(F.KLy * 1000, 2);
var N = (Math.PI * Math.PI * f * D.Cw / Math.pow(F.KLz * 1000, 2) + g * D.J) / (D.r0 * D.r0);
var O = Math.min(L, M, N), P = Math.sqrt(D.A * E / O), Q = P / 0.85;
K.Ne = O / 1000; K.l0 = P; K.l0fi = Q; K.chi = p(Q, E);
K.NcRd = K.chi * G * D.A * E / 1000;
}
}
if (F.M > 0) {
if (I.flexao === "esbelta") J.push("Flexão: mesa ou alma esbelta em incêndio (não calculada).");
else {
var R = D.Zx * E / 1e6, S = D.Wx * E / 1e6, T = B.kappa;
var U = Math.min(R, T * G * (I.flexao === "compacta" ? R : S));
K.Mlocal = U; K.MRd = U;
if (F.Lb > 0) {
var V = r(D, F.Lb * 1000, F.Cb) / 1e6;
var W = Math.sqrt(R / V) * Math.max(H > 0 ? Math.sqrt(G / H) : 10, 1 / Math.sqrt(0.85));
K.Mcr = V; K.l0fiFLT = W; K.chiFLT = p(W, E);
K.MFLT = K.chiFLT * G * R; K.MRd = Math.min(U, K.MFLT);
}
}
}
if (F.V > 0) {
if (!I.cortOk) J.push("Cortante: alma esbelta em incêndio (não calculada).");
else K.VRd = G * 0.6 * D.d * D.tw * E / 1000;
}
return K;
}
function t(B, C) { if (B >= 0.2) return B + 8 / 9 * C; return B / 2 + C; }
function u(B, C) {
var D = s(B, C), E = B.o, F = [], G = function (L, M) { return M > 0 ? L / M : Infinity; };
if (E.Nt > 0) F.push({ k: "tracao", nome: "Tração", s: E.Nt, r: D.NtRd, u: "kN" });
if (D.NcRd != null) F.push({ k: "compressao", nome: "Compressão", s: E.Nc, r: D.NcRd, u: "kN" });
if (D.MRd != null) F.push({ k: "flexao", nome: "Momento fletor", s: E.M, r: D.MRd, u: "kN·m" });
if (D.VRd != null) F.push({ k: "cortante", nome: "Força cortante", s: E.V, r: D.VRd, u: "kN" });
var H = 0; F.forEach(function (L) { L.z = G(L.s, L.r); H = Math.max(H, L.z); });
var I = E.Nt > 0 ? G(E.Nt, D.NtRd) : (E.Nc > 0 && D.NcRd != null ? G(E.Nc, D.NcRd) : null), J = D.MRd != null ? G(E.M, D.MRd) : null;
if (I != null && J != null && E.M > 0) { var K = t(I, J); F.push({ k: "combinacao", nome: "Força axial + momento", s: K, r: 1, u: "", z: K }); H = Math.max(H, K); }
return { R: D, lista: F, pior: H };
}
function v(B) {
if (u(B, 20).pior > 1) return 20;
var C = 20, D = 1199, E;
if (u(B, D).pior <= 1) return D;
for (E = 0; E < 50; E++) { var F = (C + D) / 2; if (u(B, F).pior <= 1) C = F; else D = F; }
return C;
}
function w(B, C) {
var D = 4 * B.bf + 2 * B.d - 2 * B.tw, E = 2 * (B.bf + B.d);
if (C === 3) { D -= B.bf; E -= B.bf; }
return { contorno: D, caixa: E };
}
function x(B) {
var C = B.tipo || "viga", D = d(B.N, 0);
var E = { perfil: B.perfil || "", aco: B.aco || "ASTM A572 Gr.50", trrf: d(B.trrf, 30), faces: Math.round(d(B.faces, 4)), laje: B.laje === "sim" || B.laje === true,
prot: B.prot || "nao", lambda: d(B.lambda, NaN), rho: d(B.rho, NaN), cp: d(B.cp, NaN), esp: d(B.esp, NaN),
tipo: C, Nc: C === "pilar" ? Math.max(0, D) : 0, Nt: C === "tirante" ? Math.max(0, D) : 0,
M: C === "tirante" ? 0 : Math.abs(d(B.M, 0)), V: C === "tirante" ? 0 : Math.abs(d(B.V, 0)),
KLx: d(B.KLx, 0), KLy: d(B.KLy, 0), KLz: d(B.KLz, 0), Lb: d(B.Lb, 0), Cb: d(B.Cb, 1) };
if (!(E.KLz > 0)) E.KLz = E.KLy;
if (E.faces !== 3) E.faces = 4;
return E;
}
function y(B, C, D) {
if (!C) return "Escolha um perfil I ou H.";
if (!D) return "Escolha o aço.";
if (!(B.trrf >= 15 && B.trrf <= 240)) return "TRRF entre 15 e 240 minutos.";
if (B.prot !== "nao" && !(B.lambda > 0 && B.rho > 0 && B.cp > 0 && B.esp > 0)) return "Informe a condutividade, a massa específica, o calor específico e a espessura do revestimento (laudo do fabricante).";
if (!(B.Nc + B.Nt + B.M + B.V > 0)) return "Informe os esforços na situação de incêndio.";
if (B.Nc > 0 && !(B.KLx > 0 && B.KLy > 0)) return "Pilar: informe os comprimentos de flambagem nos dois eixos.";
if (!(B.Lb >= 0 && B.Cb >= 1)) return "Lb não pode ser negativo e Cb não pode ser menor que 1.";
return null;
}
function z(B) {
var C = c(), D = x(B || {});
var E = b("PerfisAco", "./perfisaco.js"), F = b("AcoSecao", "./acosecao.js"), G = b("AcoMateriais", "./acomateriais.js");
if (!E || !F || !G) return C.invalido("aco-incendio", "Falta o catálogo de perfis.");
var H = D.perfil ? E.obter(D.perfil) : null, I = H && H.forma === "I" ? F.dePerfil(H) : null, J = G.aco(D.aco);
var K = y(D, I, J); if (K) return C.invalido("aco-incendio", K);
var L = C.novo("aco-incendio"), M = J.fy, N = q(I, M);
var O = w(I, D.faces), P = O.contorno / I.A * 1000, Q = O.caixa / I.A * 1000;
var R = Math.min(1, 0.9 * Q / P);
var S = D.prot === "nao" ? null : { um: D.prot === "caixa" ? Q : P, lambda: D.lambda, rho: D.rho, c: D.cp, t: D.esp / 1000 };
var T = { uA: Math.max(10, P), ksh: R, prot: S };
var U = D.faces === 3 ? (S ? 1.15 : 1.40) : 1.0;
var V = { sec: I, fy: M, o: D, cl: N, kappa: U };
var W = o(T, D.trrf), X = u(V, W), Y = v(V), Z = Y >= 1199 ? null : o(T, D.trrf, Y), _ = X.R.falta.length > 0;
X.lista.forEach(function (ia) {
var ja = ia.k === "compressao" ? "χfi = " + e(X.R.chi, 3) + " · λ0,fi = " + e(X.R.l0fi, 2) :
(ia.k === "flexao" ? (X.R.MFLT != null ? "local " + e(X.R.Mlocal, 1) + " · lateral " + e(X.R.MFLT, 1) + " kN·m" : "mesa comprimida travada (sem flambagem lateral) · κ = " + e(U, 2)) : (ia.k === "combinacao" ? "N/NRd + 8/9·M/MRd (ou N/2NRd + M/MRd)" : ""));
L.ver(ia.nome + " em incêndio (θ = " + e(W, 0) + " °C)", ia.s, ia.r, ia.u, { item: "NBR 14323:2013", obs: ja });
});
X.R.falta.forEach(function (ia) { L.ver(ia.split(":")[0] + " em incêndio: não calculada", null, null, "", {}); L.pendencia(ia); });
if (_) L.ver("Tempo de resistência ao fogo ≥ TRRF", null, null, "min", { obs: "não avaliado: falta uma das resistências em incêndio", item: "NBR 14323:2013" });
else L.ver("Tempo de resistência ao fogo ≥ TRRF", D.trrf, Z == null ? 360 : Z, "min", { obs: Z == null ? "a peça não chega à temperatura crítica em 360 min" : "temperatura crítica " + e(Y, 0) + " °C aos " + e(Z, 0) + " min", item: "NBR 14323:2013" });
var $ = null;
if (S && !X.R.falta.length && Y > 20) {
var aa = function (ia) { var ja = { uA: T.uA, ksh: R, prot: { um: S.um, lambda: S.lambda, rho: S.rho, c: S.c, t: ia / 1000 } }; return o(ja, D.trrf) <= Y; };
if (aa(150)) { var ba = 0.5, ca = 150, da; for (da = 0; da < 18; da++) { var ea = (ba + ca) / 2; if (aa(ea)) ca = ea; else ba = ea; } $ = ca; }
}
L.premissa("Incêndio", "curva-padrão ISO 834 (NBR 5628) até o TRRF de " + e(D.trrf, 0) + " min", "TRRF informado (NBR 14432)");
L.premissa("Aquecimento", D.faces + " faces expostas · u/A = " + e(P, 0) + " m⁻¹" + (S ? " · revestimento " + (D.prot === "caixa" ? "em caixa" : "no contorno") + " " + e(D.esp, 1) + " mm, λ = " + e(D.lambda, 3) + " W/m·°C" : " · ksh = " + e(R, 2)), "NBR 14323:2013");
L.premissa("Esforços", "em situação de incêndio, já combinados (combinação excepcional)", "informados");
if (D.M > 0 && D.faces === 3) L.premissa("κ da flambagem local", e(U, 2) + " (laje apoiada na mesa superior); não aplicado na flambagem lateral", "NBR 14323:2013");
if (D.M > 0 && D.Lb <= 0) L.premissa("Flambagem lateral", "impedida (Lb = 0: mesa comprimida travada de forma contínua)", "informado");
if (D.tipo === "viga" && Math.abs(d(B.N, 0)) > 0) L.ver("Força axial na viga em incêndio: não calculada", null, null, "", { obs: "N = " + e(Math.abs(d(B.N, 0)), 1) + " kN: use a peça Pilar (compressão com flexão)" });
if (D.tipo === "tirante" && (d(B.M, 0) !== 0 || d(B.V, 0) !== 0)) L.ver("Momento ou cortante no tirante em incêndio: não calculado", null, null, "", { obs: "o tirante aqui é só tração" });
if (D.Nc > 0) L.premissa("Esbeltez em incêndio", "λ0,fi = λ0/0,85 (forma da norma brasileira; não usa √(ky/kE) da norma europeia)", "NBR 14323:2013");
if (D.M > 0) L.pendencia("Momento em torno do eixo fraco não considerado.");
L.pendencia("Ligações, apoios e efeitos da dilatação térmica não verificados.");
if (S) L.pendencia("Revestimento: a aderência e as propriedades têm de ser as do laudo do produto.");
L.norma("NBR 14323:2013"); L.norma("NBR 14432"); L.norma("NBR 8800");
var fa = [], ga = Math.max(1, Math.round(D.trrf / 30)), ha;
for (ha = 0; ha <= Math.max(D.trrf, 30) + 1e-9; ha += ga) fa.push({ t: ha, gas: m(ha), aco: ha === 0 ? 20 : o(T, ha) });
return L.fechar({
assinatura: C.assinatura(B),
dados: { entrada: D, sec: I, perfil: H.nome, fy: M, cl: N, uA: P, uAb: Q, ksh: R, kappa: U, temperatura: W, gas: m(D.trrf),
critica: Y, tempo: Z, naoAvaliado: _, espMin: $, razoes: X.lista, R: X.R, curva: fa, pior: X.pior }
});
}
var A = { calcular: z, gas: m, calorAco: n, ky: k, kE: l, aquecer: o, chiFi: p, classificar: q, perimetros: w };
a.AcoIncendio = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
