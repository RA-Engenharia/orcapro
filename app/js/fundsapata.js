/*RA:ce927cdc35de2fa77216bd3efc1e5bab:1094f484e9587492169e5a9f180ef105*/
(function (a) {
"use strict";
function b(A, B) { if (a[A]) return a[A]; if (typeof require === "function") { try { return require(B); } catch (C) { } } return null; }
function c() { return b("FundDados", "./funddados.js"); }
function d() { return b("NativCalc", "./nativcalc.js"); }
function e() { return b("NativArmadura", "./nativarmadura.js"); }
function f() { return b("ConcViga", "./concviga.js"); }
function g() { return b("ConcDetalhe", "./concdetalhe.js"); }
function h(A, B) { var C = c(); return C ? C.v(A, B) : B; }
function i(A) { var B = c(); return B ? B.fonteDe(A) : ""; }
function j(A, B) { if (A == null || A === "") return B; var C = Number(String(A).replace(",", ".")); return isFinite(C) ? C : B; }
function k(A) { return Math.round(A * 100) / 100; }
function l(A, B) { return (Math.round(A * Math.pow(10, B)) / Math.pow(10, B)).toFixed(B).replace(".", ","); }
function m(A, B) { return Math.ceil(A / B - 1e-7) * B; }
function n(A) { return Math.PI * A * A / 400; }
var o = [8, 10, 12.5, 16, 20, 25];
function p(A, B) {
var C = [], D, E = A.length;
for (D = 0; D < E; D++) {
var F = A[D], G = A[(D + 1) % E], H = B(F), I = B(G);
if (H >= 0) C.push(F);
if ((H >= 0) !== (I >= 0)) { var J = H / (H - I); C.push([F[0] + J * (G[0] - F[0]), F[1] + J * (G[1] - F[1])]); }
}
return C;
}
function q(A) {
var B = 0, C = 0, D = 0, E = 0, F = 0, G = 0, H, I = A.length;
for (H = 0; H < I; H++) {
var J = A[H][0], K = A[H][1], L = A[(H + 1) % I][0], M = A[(H + 1) % I][1], N = J * M - L * K;
B += N; C += (J + L) * N; D += (K + M) * N;
E += (J * J + J * L + L * L) * N; F += (K * K + K * M + M * M) * N;
G += (J * M + 2 * J * K + 2 * L * M + L * K) * N;
}
return { S: B / 2, Sx: C / 6, Sz: D / 6, Sxx: E / 12, Szz: F / 12, Sxz: G / 24 };
}
function r(A, B) {
var C = [A[0].concat(B[0]), A[1].concat(B[1]), A[2].concat(B[2])], D, E, F;
for (D = 0; D < 3; D++) {
var G = D; for (F = D + 1; F < 3; F++) if (Math.abs(C[F][D]) > Math.abs(C[G][D])) G = F;
var H = C[D]; C[D] = C[G]; C[G] = H;
if (Math.abs(C[D][D]) < 1e-14) return null;
for (F = D + 1; F < 3; F++) { var I = C[F][D] / C[D][D]; for (E = D; E < 4; E++) C[F][E] -= I * C[D][E]; }
}
var J = [0, 0, 0];
for (D = 2; D >= 0; D--) { var K = C[D][3]; for (E = D + 1; E < 3; E++) K -= C[D][E] * J[E]; J[D] = K / C[D][D]; }
return J;
}
function s(A, B, C, D, E) {
var F = [[-A / 2, -B / 2], [A / 2, -B / 2], [A / 2, B / 2], [-A / 2, B / 2]];
if (!(C > 0) || Math.abs(D) >= A / 2 || Math.abs(E) >= B / 2) return { ok: false, motivo: "a resultante cai fora da base: a sapata tomba" };
var G = [C, C * D, C * E], H = null, I = F, J;
function K(W) { if (!W) return 0; var X = p(F, function (Z) { return W[0] + W[1] * Z[0] + W[2] * Z[1]; }); if (X.length < 3) return 1e30; var Y = q(X); return 0.5 * (W[0] * (Y.S * W[0] + Y.Sx * W[1] + Y.Sz * W[2]) + W[1] * (Y.Sx * W[0] + Y.Sxx * W[1] + Y.Sxz * W[2]) + W[2] * (Y.Sz * W[0] + Y.Sxz * W[1] + Y.Szz * W[2])) - (W[0] * G[0] + W[1] * G[1] + W[2] * G[2]); }
for (J = 0; J < 200; J++) {
var L = q(I), M = r([[L.S, L.Sx, L.Sz], [L.Sx, L.Sxx, L.Sxz], [L.Sz, L.Sxz, L.Szz]], G);
if (!M) break;
if (H) {
var N = 1, O = K(H), P = M;
while (K(P) > O + 1e-9 * Math.abs(O) && N > 1e-3) { N /= 2; P = [H[0] + N * (M[0] - H[0]), H[1] + N * (M[1] - H[1]), H[2] + N * (M[2] - H[2])]; }
M = P;
}
var Q = H ? Math.abs(M[0] - H[0]) + Math.abs(M[1] - H[1]) * A + Math.abs(M[2] - H[2]) * B : 1e30;
H = M;
I = p(F, function (W) { return H[0] + H[1] * W[0] + H[2] * W[1]; });
if (I.length < 3) return { ok: false, motivo: "não foi possível equilibrar a base" };
if (Q < 1e-7 * C / (A * B)) break;
}
var R = q(I), S = H[0] * R.S + H[1] * R.Sx + H[2] * R.Sz, T = H[0] * R.Sx + H[1] * R.Sxx + H[2] * R.Sxz, U = H[0] * R.Sz + H[1] * R.Sxz + H[2] * R.Szz;
if (Math.abs(S - C) > 1e-3 * C || Math.abs(T - G[1]) > 1e-3 * C * A || Math.abs(U - G[2]) > 1e-3 * C * B) return { ok: false, motivo: "não foi possível equilibrar a base" };
var V = F.map(function (W) { return H[0] + H[1] * W[0] + H[2] * W[1]; });
return { ok: true, a: H[0], b: H[1], c: H[2], cantos: V, max: Math.max.apply(null, V), min: Math.max(0, Math.min.apply(null, V)), areaFracao: Math.min(1, R.S / (A * B)), poligono: I, A: A, B: B };
}
function t(A, B, C) {
var D = Math.abs(A.b) > 1e-9 && Math.abs(A.c) > 1e-9, E = { M: 0, V: 0 }, F = D ? 2 : 1;
[1, -1].forEach(function (G) {
(D ? [1, -1] : [0]).forEach(function (H) {
var I = A.poligono;
I = p(I, function (M) { return (B === "A" ? M[0] : M[1]) * G - C; });
if (H) I = p(I, function (M) { return (B === "A" ? M[1] : M[0]) * H; });
if (I.length < 3) return;
var J = q(I), K = A.a * J.S + A.b * J.Sx + A.c * J.Sz, L;
if (B === "A") L = G * (A.a * J.Sx + A.b * J.Sxx + A.c * J.Sxz) - C * K;
else L = G * (A.a * J.Sz + A.b * J.Sxz + A.c * J.Szz) - C * K;
if (F * L > E.M) E = { M: F * L, V: F * K };
});
});
return E;
}
function u(A, B) {
var C = h("kTabela", [[0.5, 0.45], [1, 0.6], [2, 0.7], [3, 0.8]]), D = A / B, E;
if (D <= C[0][0]) return C[0][1];
for (E = 1; E < C.length; E++) if (D <= C[E][0]) return C[E - 1][1] + (C[E][1] - C[E - 1][1]) * (D - C[E - 1][0]) / (C[E][0] - C[E - 1][0]);
return C[C.length - 1][1];
}
function v(A, B, C) { return A * A / 2 + A * B + 2 * B * C + 4 * C * C + Math.PI * C * A; }
function w(A, B, C, D) {
var E = h("espacamentoMinCm", 10), F = h("espacamentoMaxCm", 20), G, H = null;
for (G = 0; G < o.length; G++) {
var I = o[G]; if (I < D - 1e-9) continue;
var J = B - 2 * C - I / 10, K = Math.max(Math.ceil(A / n(I) - 1e-7), Math.ceil(J / F - 1e-7) + 1, 2), L = J / (K - 1);
H = { phi: I, n: K, s: L, As: K * n(I), largura: B };
if (L >= E - 0.5) return H;
}
return H;
}
function x(A) {
A = A || {};
var B = d(), C = A.pilar || {}, D = A.cargas || {}, E = A.solo || {}, F = A.mat || {}, G = A.geo || {}, H = A.opc || {};
var I = j(C.ap, 0), J = j(C.bp, 0), K = j(D.N, 0), L = j(E.sigmaAdm, 0);
if (!(I > 0 && J > 0)) return B.invalido("sapata", "Informe as dimensões do pilar (ap e bp).");
if (!(K > 0)) return B.invalido("sapata", "Informe a carga vertical característica do pilar (compressão).");
if (!(L > 0)) return B.invalido("sapata", "Informe a tensão admissível do solo (σadm, do laudo de sondagem). O app não a calcula a partir do SPT.");
var M = j(F.fck, 25), N = f(), O = N.material(M, h("fykMPa", 500), {});
if (!O || O.ok === false) return B.invalido("sapata", (O && O.motivo) || "fck fora do intervalo do motor (C20 a C50).");
var P = j(F.cob, h("cobrimentoCm", 4.5)), Q = j(F.phiSapata, h("phiInicialMm", 10)), R = j(C.phi, 12.5), S = C.gancho !== false;
var T = j(D.MA, 0), U = j(D.MB, 0), V = j(D.HA, 0), W = j(D.HB, 0), X = h("gammaF", 1.4);
var Y = !!(T || U || V || W), Z = H.metodo === "bielas" ? "bielas" : "ceb70", _ = H.tipo || "auto";
var $ = Z === "bielas" && Y; if ($) Z = "ceb70";
var aa = N.ancoragemNecessaria(R, O, 1, 1, { gancho: S }), ba = aa.lbNec;
var ca = j(H.kmaj, _ === "flexivel" ? h("kmajFlexivel", 1.05) : h("kmajRigida", 1.1));
var da = h("dimensaoMinimaCm", 60), ea = h("multiploLadoCm", 5), fa = h("rigidezDivisor", 3);
function ga(Kb, Lb) {
if (j(G.h, 0) > 0) return j(G.h);
var Mb = Math.max((Kb - I) / 2, (Lb - J) / 2), Nb = Math.max(ba + P + Q / 10, Mb / h("cebBalancoMaxFracaoH", 2), 20);
if (_ !== "flexivel") Nb = Math.max(Nb, (Kb - I) / fa, (Lb - J) / fa);
return m(Nb, h("multiploAlturaCm", 5));
}
function ha(Kb, Lb, Mb, Nb, Ob, Pb, Qb) { return { A: (Nb + Pb * Mb / 100) / K, B: (Ob + Qb * Mb / 100) / K }; }
function ia(Kb, Lb) {
var Mb = ga(Kb, Lb), Nb = ha(Kb, Lb, Mb, T, U, V, W), Ob = ca * K, Pb = Ob / (Kb * Lb / 1e4);
if (Pb > L * (1 + 1e-9)) return false;
if (!Y) return true;
var Qb = s(Kb / 100, Lb / 100, Ob, Nb.A, Nb.B);
if (!Qb.ok) return false;
return Qb.max <= L * (1 + 1e-6) && Qb.areaFracao >= h("areaComprimidaCaracteristicaMin", 2 / 3) - 1e-6 &&
Math.pow(Nb.A / (Kb / 100), 2) + Math.pow(Nb.B / (Lb / 100), 2) <= h("tombamentoMetadeArea", 1 / 9) + 1e-9;
}
var ja = j(G.A, 0), ka = j(G.B, 0), la = ja > 0 && ka > 0;
if (!la) {
var ma = ca * K / L * 1e4, na = I - J;
var oa = -na / 2 + Math.sqrt(na * na / 4 + ma);
ka = Math.max(m(oa, ea), da); ja = Math.max(m(ka + na, ea), da);
var pa = 0;
while (!ia(ja, ka) && pa++ < 400) { ja += ea; ka += ea; }
if (pa > 400) return B.invalido("sapata", "Não foi possível achar uma sapata isolada que atenda o solo com estas ações: use viga de equilíbrio, sapata associada ou fundação profunda.");
}
var qa = ga(ja, ka);
var ra = (ja - I) / 2, sa = (ka - J) / 2, ta = Math.max(ra, sa), ua = Math.min(ra, sa);
if (!(ra > 0 && sa > 0)) return B.invalido("sapata", "A sapata precisa ser maior que o pilar nas duas direções.");
var va = j(G.h0, 0);
if (!(va > 0)) va = Math.min(qa, m(Math.max(qa * h("h0FracaoH", 1 / 3), h("h0MinimoCm", 15), qa - Math.tan(h("anguloTaludeGraus", 30) * Math.PI / 180) * ua), h("multiploAlturaCm", 5)));
var wa = j(G.d, qa - P - Q / 10);
if (!(wa > 0)) return B.invalido("sapata", "Altura menor que o cobrimento: aumente h.");
var xa = qa >= (ja - I) / fa - 1e-9 && qa >= (ka - J) / fa - 1e-9;
var ya = B.novo("sapata");
ya.norma("ABNT NBR 6118 (citada pela apostila)").norma("ABNT NBR 6122 (citada pela apostila)");
ya.premissa("Tensão admissível do solo", l(L, 0) + " kPa (informada: conferir com o laudo)", "projetista");
ya.premissa("Concreto e aço", "C" + M + ", CA-50", "projetista");
ya.premissa("Cobrimento", l(P, 1) + " cm", i("cobrimentoCm"));
ya.premissa("Majorador do peso próprio e solo (Kmaj)", l(ca, 2), i(_ === "flexivel" ? "kmajFlexivel" : "kmajRigida"));
ya.premissa("γf, γc, γs", l(X, 2) + " / " + l(h("gammaC", 1.4), 2) + " / " + l(h("gammaS", 1.15), 2), i("gammaF"));
ya.premissa("Classificação", xa ? "sapata rígida (h ≥ (A − ap)/3)" : "sapata flexível (h < (A − ap)/3)", i("rigidezDivisor"));
if ($) ya.aviso("O método das bielas é de carga centrada: com momento ou força horizontal foi usado o CEB-70.");
if (H.recalqueConferido) ya.premissa("Recalque", "conferido com o laudo pelo projetista (declarado)", "projetista");
else ya.pendencia("Recalque não calculado: conferir o estado-limite de serviço com o laudo.");
if (ca * K < K * (1 + h("pesoMinimoFracao", 0.05)) - 1e-9) ya.pendencia("Kmaj menor que 1,05: a NBR 6122 pede no mínimo 5 % da carga permanente como peso próprio.");
var za = ha(ja, ka, qa, T, U, V, W), Aa = ca * K, Ba = ja * ka / 1e4, Ca = Aa / Ba;
ya.ver("Tensão média no solo", Ca, L, "kPa", { norma: "NBR 6122", fonte: "σ = Kmaj·N/(A·B)" });
var Da = s(ja / 100, ka / 100, Aa, za.A, za.B);
if (Y) {
if (!Da.ok) ya.ver("Equilíbrio da base", 1, 0, "", { obs: Da.motivo });
else {
ya.ver("Tensão máxima de borda", Da.max, h("tensaoBordaMajoracao", 1.3) * L, "kPa", { fonte: i("tensaoBordaMajoracao"), ressalva: Da.max > L * (1 + 1e-6), obs: Da.max > L * (1 + 1e-6) ? "acima de σadm, dentro do 1,3·σadm da borda" : "" });
ya.ver("Área comprimida mínima", h("areaComprimidaCaracteristicaMin", 2 / 3), Da.areaFracao, "× A·B", { norma: "NBR 6122", item: "7.6.2", fonte: i("areaComprimidaCaracteristicaMin") });
}
ya.ver("Tombamento (metade da área comprimida)", Math.pow(za.A / (ja / 100), 2) + Math.pow(za.B / (ka / 100), 2), h("tombamentoMetadeArea", 1 / 9), "", { fonte: i("tombamentoMetadeArea") });
[["A", T, V, ja], ["B", U, W, ka]].forEach(function (Kb) {
var Lb = Math.abs(Kb[1] + Kb[2] * qa / 100); if (!(Lb > 0)) return;
ya.ver("Tombamento na direção " + Kb[0], h("fsTombamento", 1.5), K * Kb[3] / 200 / Lb, "coef. de segurança", { fonte: i("fsTombamento"), obs: "sem contar o peso próprio e o solo (a favor da segurança)" });
});
var Ea = Math.sqrt(V * V + W * W);
if (Ea > 0) {
var Fa = j(E.phi, NaN), Ga = j(E.c, 0);
if (!isFinite(Fa)) ya.pendencia("Deslizamento não conferido: informe o ângulo de atrito do solo.");
else {
var Ha = K * Math.tan(h("atritoFracaoPhi", 2 / 3) * Fa * Math.PI / 180) + Ba * h("coesaoFracao", 2 / 3) * Ga;
ya.ver("Deslizamento", h("fsDeslizamento", 1.5), Ha / Ea, "coef. de segurança", { fonte: i("fsDeslizamento"), obs: "empuxo passivo desprezado" });
}
}
if (D.MgA != null || D.MgB != null) {
var Ia = ha(ja, ka, qa, j(D.MgA, 0), j(D.MgB, 0), 0, 0);
ya.ver("Cargas permanentes: base toda comprimida", Math.abs(Ia.A) / (ja / 100) + Math.abs(Ia.B) / (ka / 100), h("nucleoCentralFracao", 1 / 6), "", { fonte: i("nucleoCentralFracao") });
} else if (T || U) ya.aviso("Informe a parcela permanente dos momentos para conferir a base toda comprimida sob cargas permanentes.");
}
ya.ver("Dimensão mínima em planta", da, Math.min(ja, ka), "cm", { norma: "NBR 6122", item: "7.7.1", fonte: i("dimensaoMinimaCm") });
ya.ver("Relação entre os lados", Math.max(ja, ka) / Math.min(ja, ka), h("relacaoLadosMax", 3), "", { soAviso: true, fonte: i("relacaoLadosMax") });
ya.ver("Altura mínima da borda (h0)", Math.max(qa * h("h0FracaoH", 1 / 3), h("h0MinimoCm", 15)), va, "cm", { soAviso: true, fonte: i("h0FracaoH") });
var Ja = Math.atan((qa - va) / ua) * 180 / Math.PI;
ya.ver("Inclinação da face superior", Ja, h("anguloTaludeGraus", 30), "°", { soAviso: true, fonte: i("anguloTaludeGraus") });
ya.ver("Ancoragem das barras do pilar na sapata", ba, wa, "cm", { norma: "NBR 6118", item: "9.4.2", obs: "φ" + l(R, 1) + (S ? " com gancho" : " reta") });
if (Z === "ceb70") {
ya.ver("CEB-70: balanço mínimo (h/2 ≤ c)", qa * h("cebBalancoMinFracaoH", 0.5), ua, "cm", { soAviso: true, fonte: i("cebBalancoMinFracaoH") });
ya.ver("CEB-70: balanço máximo (c ≤ 2h)", ta, qa * h("cebBalancoMaxFracaoH", 2), "cm", { fonte: i("cebBalancoMaxFracaoH") });
} else ya.ver("Bielas: altura útil mínima (A − ap)/4", Math.max((ja - I) / 4, (ka - J) / 4), wa, "cm", { fonte: i("bielaDivisor") });
var Ka = ha(ja, ka, qa, T, U, V, W), La = s(ja / 100, ka / 100, K, Ka.A, Ka.B);
if (!La.ok) return ya.fechar({ assinatura: B.assinatura(A), dims: { A: ja, B: ka, h: qa, h0: va, d: wa, ap: I, bp: J }, motivo: La.motivo });
var Ma = O.fyd, Na = h("cebBracoZ", 0.85), Oa = h("cebSecaoFracaoAp", 0.15);
function Pa(Kb) {
var Lb = Kb === "A" ? ja : ka, Mb = Kb === "A" ? I : J, Nb = (Lb - Mb) / 2;
if (Z === "bielas") {
var Ob = K * (Lb - Mb) / (8 * wa);
return { dir: Kb, T: Ob, As: X * Ob / Ma, d: wa, c: Nb };
}
var Pb = Mb / 2 - Oa * Mb, Qb = t(La, Kb, Pb / 100), Rb = X * Qb.M * 100;
var Sb = Math.min(wa, h("cebDMaxFracaoC", 1.5) * Nb);
return { dir: Kb, x: Nb + Oa * Mb, c: Nb, Md: Rb, Vd: X * Qb.V, d: Sb, As: Rb / (Na * Sb * Ma) };
}
var Qa = Pa("A"), Ra = Pa("B"), Sa = h("asRazaoMinima", 0.2), Ta = Math.max(Qa.As, Ra.As);
[Qa, Ra].forEach(function (Kb) { Kb.AsCalc = Kb.As; Kb.As = Math.max(Kb.As, Sa * Ta); });
var Ua = h("asMinSapataFracao", 0.001); Qa.AsMin = Ua * ka * Qa.d; Ra.AsMin = Ua * ja * Ra.d;
[Qa, Ra].forEach(function (Kb) { Kb.As = Math.max(Kb.As, Kb.AsMin); });
ya.premissa("Armadura mínima", "0,10 % de b·d: " + l(Qa.AsMin, 2) + " cm² paralela a A (cálculo: " + l(Qa.AsCalc, 2) + ") e " + l(Ra.AsMin, 2) + " cm² paralela a B (cálculo: " + l(Ra.AsCalc, 2) + ")", "escolha do OrçaPRO; a NBR 6118 não fixa mínimo para sapata");
var Va = w(Qa.As, ka, P, Q), Wa = w(Ra.As, ja, P, Q);
ya.ver("Armadura paralela ao lado A", Qa.As, Va.As, "cm²", { norma: "NBR 6118", item: "22.6.4.1.1", fonte: i(Z === "bielas" ? "bielaDivisor" : "cebBracoZ") });
ya.ver("Armadura paralela ao lado B", Ra.As, Wa.As, "cm²", { norma: "NBR 6118", item: "22.6.4.1.1", fonte: i(Z === "bielas" ? "bielaDivisor" : "cebBracoZ") });
[["A", Va], ["B", Wa]].forEach(function (Kb) { if (Kb[1].s < h("espacamentoMinCm", 10) - 0.5) ya.aviso("Armadura " + Kb[0] + ": barras a cada " + l(Kb[1].s, 1) + " cm (abaixo de 10 cm). Aumente h ou a bitola."); });
var Xa = X * K, Ya = 2 * (I + J), Za = O.fcd, _a = 1 - M / h("alphaV2Divisor", 250), $a = h("tauRd2Coef", 0.27) * _a * Za;
var ab = Xa / (Ya * wa), bb = 0, cb = X * Math.abs(T + V * qa / 100) * 100, db = X * Math.abs(U + W * qa / 100) * 100;
if (cb) bb += u(I, J) * cb / (v(I, J, 0) * wa);
if (db) bb += u(J, I) * db / (v(J, I, 0) * wa);
var eb = { u0: Ya, FSd: Xa, tauCentrado: ab * 10, tau: (ab + bb) * 10, tauRd2: $a * 10 };
ya.ver("Compressão diagonal junto ao pilar (contorno C)", eb.tau, eb.tauRd2, "MPa", { norma: "NBR 6118", item: "19.5.3.1", fonte: i("tauRd2Coef") });
var fb = function (Kb) { var Lb = h("mesaMinimaCm", 3), Mb = Math.max(0, Math.min(1, (Kb - Lb) / Math.max(1, ua - Lb))); return qa - (qa - va) * Mb - P - Q / 10; };
if (!xa) {
var gb = Math.min(1, Va.As / (ka * wa)), hb = Math.min(1, Wa.As / (ja * wa)), ib = Math.min(h("tauRd1RhoMax", 0.02), Math.sqrt(gb * hb));
var jb = null, kb = h("fcd2Coef", 0.6) * _a * Za, lb = Math.max(1, wa / 20), mb;
for (mb = wa / 2; mb <= ua + 1e-9; mb += lb) {
var nb = fb(mb); if (!(nb > 0) || mb > 2 * nb + 1e-9) break;
var ob = 2 * I + 2 * J + 2 * Math.PI * mb, pb = I * J + 2 * (I + J) * mb + Math.PI * mb * mb;
var qb = Math.max(0, Xa - X * K * pb / (ja * ka)), rb = qb / (ob * nb);
if (cb) rb += u(I, J) * cb / (v(I, J, mb) * nb);
if (db) rb += u(J, I) * db / (v(J, I, mb) * nb);
var sb = Math.min(2, 1 + Math.sqrt(20 / nb)), tb = Math.min(h("tauRd1Coef", 0.13) * sb * Math.pow(100 * ib * M, 1 / 3) / 10 * (2 * nb / mb), h("tauRd1TetoFracaoFcd2", 0.5) * kb);
if (!jb || rb / tb > jb.razao) jb = { a: mb, d: nb, u: ob, FSd: qb, tau: rb * 10, tauRd1: tb * 10, razao: rb / tb, rho: ib };
}
if (jb) {
eb.cLinha = jb;
ya.ver("Punção no contorno C' (a* = " + l(jb.a, 0) + " cm)", jb.tau, jb.tauRd1, "MPa", { norma: "NBR 6118", item: "19.5.3.2", fonte: i("tauRd1Coef"), obs: "armadura de punção não é tratada: se reprovar, aumentar h" });
}
[["A", ra, ka, Va, Qa], ["B", sa, ja, Wa, Ra]].forEach(function (Kb) {
var Lb = Kb[1], Mb = Kb[2]; if (Lb <= wa) return;
var Nb = Kb[0], Ob = Nb === "A" ? I : J, Pb = t(La, Nb, (Ob / 2 + wa) / 100), Qb = X * Pb.V, Rb = fb(wa);
var Sb = 0.25 * O.fctd, Tb = Math.max(1, 1.6 - Rb / 100), Ub = Math.min(0.02, Kb[3].As / (Mb * Rb)), Vb = Sb * Tb * (1.2 + 40 * Ub) * Mb * Rb;
ya.ver("Cortante a d do pilar, direção " + Nb, Qb, Vb, "kN", { norma: "NBR 6118", item: "19.4.1", fonte: "Bastos 1.7: VRd1 = τRd·k·(1,2 + 40ρ1)·bw·d" });
});
}
var ub = N.ancoragemBasica(Q, O, {}).fbd;
[["A", Va, Qa], ["B", Wa, Ra]].forEach(function (Kb) {
if (Kb[1].phi < h("aderenciaPhiMinMm", 20) || Kb[2].Vd == null) return;
var Lb = h("aderenciaCoef", 0.87) * N.ancoragemBasica(Kb[1].phi, O, {}).fbd * Kb[1].n * Math.PI * Kb[1].phi / 10 * wa;
ya.ver("Aderência da armadura " + Kb[0], Kb[2].Vd, Lb, "kN", { fonte: i("aderenciaCoef") });
});
var vb = y({ A: ja, B: ka, h: qa, h0: va, d: wa, ap: I, bp: J, cob: P, bA: Va, bB: Wa, fbd: ub, m: O, phiP: R, gancho: S, nPilar: j(C.n, 0), nx: j(C.nx, 0), nz: j(C.nz, 0) });
var wb = e().ret, xb = h("mesaMinimaCm", 3), yb = ja * ka, zb = (I + 2 * xb) * (J + 2 * xb), Ab = ((ja + I + 2 * xb) / 2) * ((ka + J + 2 * xb) / 2);
var Bb = (yb * va + (qa - va) / 6 * (yb + 4 * Ab + zb)) / 1e6, Cb = h("lastroMinimoCm", 5);
vb.concreto = [{ tipo: "prisma", base: wb(ja, ka), y0: 0, y1: va }, { tipo: "prisma", base: wb(ja, ka), topo: wb(I + 2 * xb, J + 2 * xb), y0: va, y1: qa }, { tipo: "prisma", base: wb(I, J), y0: qa, y1: qa + 40, esboco: true }];
var Db = vb.tabela;
if (!xa && !(j(G.h0, 0) > 0) && !H._h0Fixo && eb.cLinha && eb.cLinha.tau > eb.cLinha.tauRd1) {
for (var Eb = va + 5; Eb <= qa + 1e-9; Eb += 5) {
var Fb = {}, Gb; for (Gb in G) Fb[Gb] = G[Gb]; Fb.h0 = Eb; Fb.A = ja; Fb.B = ka; Fb.h = qa;
var Hb = {}; for (Gb in A) Hb[Gb] = A[Gb]; Hb.geo = Fb; Hb.opc = {}; for (Gb in H) Hb.opc[Gb] = H[Gb]; Hb.opc._h0Fixo = true;
var Ib = x(Hb);
if (Ib.puncao && Ib.puncao.cLinha && Ib.puncao.cLinha.tau <= Ib.puncao.cLinha.tauRd1) { Ib.assinatura = B.assinatura(A); Ib.imposto = la; return Ib; }
}
}
var Jb = { concretoM3: Bb, lastroM3: (ja + 10) * (ka + 10) * Cb / 1e6, formaM2: 2 * (ja + ka) * va / 1e4, acoKg: Db ? Db.totalKg : null, taxaKgM3: Db && Bb > 0 ? Db.totalKg / Bb : null };
return ya.fechar({
assinatura: B.assinatura(A), rigida: xa, metodo: Z, imposto: la,
dims: { A: ja, B: ka, h: qa, h0: va, d: wa, ap: I, bp: J, cA: ra, cB: sa, angulo: Ja, lastro: Cb, cob: P },
solo: { sigmaAdm: L, sigmaMed: Ca, excentrica: Y, pressao: Da, pressaoLiquida: La, eA: za.A, eB: za.B, kmaj: ca },
flexao: { A: Qa, B: Ra }, armadura: { A: Va, B: Wa }, puncao: eb, lbPilar: ba,
detalhe: vb, quantitativos: Jb
});
}
function y(A) {
var B = e(), C = g(), D = [], E = f().ancoragemBasica(A.bA.phi, A.m, {}).lb, F = f().ancoragemBasica(A.bB.phi, A.m, {}).lb;
function G(P, Q) {
var R = C ? C.ganchoTracao(P, 90) : 8 * P / 10, S = Math.max(R, A.h0 - 10, 0);
S = Math.min(S, A.h0 - 2 * A.cob);
var T = Math.max(0, Q - S);
return { v: Math.round(S), inc: T > 0 ? m(T, 5) : 0 };
}
var H = A.cob + A.bA.phi / 20, I = A.cob + A.bA.phi / 10 + A.bB.phi / 20;
var J = G(A.bA.phi, E), K = G(A.bB.phi, F);
var L = B.distribuir(A.bA.n, A.B - 2 * A.cob - A.bA.phi / 10).map(function (P) { return [0, H, P]; });
var M = B.distribuir(A.bB.n, A.A - 2 * A.cob - A.bB.phi / 10).map(function (P) { return [P, I, 0]; });
D.push(B.posicao({ id: "N1", elemento: "Sapata", nome: "paralela a A, c/" + l(A.bA.s, 1), phi: A.bA.phi, pontos: B.barraComGanchos("x", A.A - 2 * A.cob, J.v, J.inc), copias: L }));
D.push(B.posicao({ id: "N2", elemento: "Sapata", nome: "paralela a B, c/" + l(A.bB.s, 1), phi: A.bB.phi, pontos: B.barraComGanchos("z", A.B - 2 * A.cob, K.v, K.inc), copias: M }));
if (C) {
var N = m(C.traspasseComprimida(A.phiP, A.m, {}).l0c, 5);
D.push.apply(D, B.esperas({ ap: A.ap, bp: A.bp, nx: A.nx, nz: A.nz, n: A.nPilar, phi: A.phiP, yb: I + A.bB.phi / 20 + A.phiP / 20, alto: A.h + N, ys: [A.h - 10, A.h + N / 3, A.h + 2 * N / 3], elemento: "Sapata", traspasse: N }));
}
var O = C ? C.tabelaAco(D) : null;
return { posicoes: D, tabela: O, ganchos: { A: J, B: K } };
}
var z = { calcular: x, pressoes: s, alemDaSecao: t, coefK: u, wpRet: v };
a.FundSapata = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
