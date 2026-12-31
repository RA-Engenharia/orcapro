/*RA:deea6f7da723f4da824eed1c2a88e776:9f5e01e8cdb2fa1469e81855d72f778c*/
(function (a) {
"use strict";
function b(P) { return Array.isArray(P) ? P : []; }
function c(P) { var Q = Number(P); return P !== null && P !== undefined && P !== "" && isFinite(Q) ? Q : null; }
function d(P, Q) { if (typeof P !== "number" || !isFinite(P)) return "—"; return P.toFixed(Q == null ? 1 : Q).replace(".", ","); }
var e = Math.PI / 180, f = 180 / Math.PI, g = 273.15, h = 5.670374419e-8;
var i = 365, j = 4, k = 60, l = 4, m = 180, n = 360, o = 24, p = 12;
var q = 2001, r = 86400000, s = 21;
var t = [229.18, 0.000075, 0.001868, -0.032077, -0.014615, -0.040849];
var u = [0.006918, -0.399912, 0.070257, -0.006758, 0.000907, -0.002697, 0.00148];
var v = 1367, w = 0.033, x = 3;
var y = [0.50572, 6.07995, -1.6364];
var z = [1.454, -0.406, -0.268, 0.021], A = [0.507, 0.205, -0.080, -0.190];
function B(P, Q) { return Math.round((Date.UTC(q, P - 1, Q) - Date.UTC(q, 0, 1)) / r) + 1; }
function C(P, Q, R, S, T) {
var U = T - R, V = 2 * Math.PI / i * (S - 1 + (U - p) / o);
var W = t[0] * (t[1] + t[2] * Math.cos(V) + t[3] * Math.sin(V) + t[4] * Math.cos(2 * V) + t[5] * Math.sin(2 * V));
var X = u[0] + u[1] * Math.cos(V) + u[2] * Math.sin(V) + u[3] * Math.cos(2 * V) + u[4] * Math.sin(2 * V) + u[5] * Math.cos(3 * V) + u[6] * Math.sin(3 * V);
var Y = T * k + W + j * Q - k * R;
var Z = Y / l - m, _ = P * e, $ = Z * e;
var aa = Math.sin(_) * Math.sin(X) + Math.cos(_) * Math.cos(X) * Math.cos($);
aa = Math.max(-1, Math.min(1, aa));
var ba = Math.acos(aa) * f;
var ca = (Math.atan2(Math.sin($), Math.cos($) * Math.sin(_) - Math.tan(X) * Math.cos(_)) * f + m) % n;
return { n: S, declinacao: X * f, eqTempo_min: W, anguloHorario: Z, zenite: ba, altura: 90 - ba, azimute: ca < 0 ? ca + n : ca };
}
function D(P) { return v * (1 + w * Math.cos(n * e * (P - x) / i)); }
function E(P) { return 1 / (Math.sin(P * e) + y[0] * Math.pow(y[1] + P, y[2])); }
function F(P, Q, R, S) {
if (!(P > 0)) return { Ebn: 0, Edh: 0, m: null };
var T = E(P), U = D(Q);
var V = z[0] + z[1] * R + z[2] * S + z[3] * R * S, W = A[0] + A[1] * R + A[2] * S + A[3] * R * S;
return { Ebn: U * Math.exp(-R * Math.pow(T, V)), Edh: U * Math.exp(-S * Math.pow(T, W)), m: T, E0: U };
}
function G(P, Q, R) {
var S = P.zenite * e, T = Q * e;
return Math.cos(S) * Math.cos(T) + Math.sin(S) * Math.sin(T) * Math.cos((P.azimute - R) * e);
}
function H(P, Q, R, S, T, U) {
var V = G(P, S, T), W = S * e, X = Q.Ebn * Math.max(0, Math.cos(P.zenite * e)) + Q.Edh;
var Y = P.altura > 0 && V > 0 ? Q.Ebn * V * (U == null ? 1 : U) : 0;
var Z = Q.Edh * (1 + Math.cos(W)) / 2, _ = (R || 0) * X * (1 - Math.cos(W)) / 2;
return { direta: Y, difusa: Z, refletida: _, total: Y + Z + _, cosTheta: V };
}
function I(P) { return (1 + Math.cos(P * e)) / 2; }
function J(P, Q, R) { return I(R) * (h * Math.pow(P + g, 4) - Q); }
function K(P, Q, R, S, T, U) { return P + R * Q * U - (S == null ? 0 : S * T * U); }
function L(P, Q, R, S) {
if (!R || !(c(R.projecao_m) > 0) || !(S > 0) || !(P.altura > 0)) return 1;
var T = Math.cos((P.azimute - Q) * e); if (T <= 0) return 1;
var U = c(R.projecao_m) * Math.tan(P.altura * e) / T, V = c(R.afastamento_m) || 0;
return 1 - Math.max(0, Math.min(S, U - V)) / S;
}
function M(P, Q, R) {
var S = Q - 1, T = P.mensal || {}, U = P.horario || {};
var V = b(U.tbs_c)[S], W = b(U.ir_ceu_wm2)[S], X = c(b(T.tbs_projeto_04pct)[S]), Y = c(b(T.amplitude_tbs_5pct)[S]);
var Z = c(b(T.taub)[S]), _ = c(b(T.taud)[S]), $ = c(b(T.albedo)[S]);
var aa = [];
if (!Array.isArray(V) || V.length !== o) aa.push("horario.tbs_c");
if (!Array.isArray(W) || W.length !== o) aa.push("horario.ir_ceu_wm2");
if (X == null) aa.push("mensal.tbs_projeto_04pct"); if (Y == null) aa.push("mensal.amplitude_tbs_5pct");
if (Z == null || _ == null) aa.push("mensal.taub/taud"); if (c(R) == null) aa.push("tbs anual de projeto");
if (aa.length) return { ok: false, faltam: aa };
var ba = Math.max.apply(null, V), ca = Math.min.apply(null, V), da = ba - ca;
var ea = Math.min(c(R), X), fa = B(Q, s), ga = [];
for (var ha = 0; ha < o; ha++) {
var ia = da > 0 ? (ba - V[ha]) / da : 0, ja = ea - Y * ia;
var ka = C(P.latitude, P.longitude, P.fuso_h, fa, ha), la = F(ka.altura, fa, Z, _);
ga.push({ hora: ha, To: ja, sol: ka, ceu: la, irCeu: c(W[ha]) });
}
return { ok: true, mes: Q, dia: s, n: fa, picoTBS: ea, tbsAnual: c(R), tbsMensal04: X, amplitude: Y, albedo: $ == null ? 0 : $, albedoOrigem: $ == null ? "sem albedo no EPW: 0 (sem refletida)" : "albedo médio do mês no EPW", taub: Z, taud: _, horas: ga };
}
function N(P) {
var Q = b(P.meses).length ? P.meses : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
var R = [], S = {}, T = [];
Q.forEach(function (aa) { var ba = M(P.clima, aa, P.tbsAnual); if (ba.ok) S[aa] = ba; else ba.faltam.forEach(function (ca) { if (T.indexOf(ca) < 0) T.push(ca); }); });
if (!Object.keys(S).length) return { ok: false, faltam: T };
function U(aa, ba) {
var ca = ba.horas.map(function (ga) { var ha = H(ga.sol, ga.ceu, ba.albedo, aa.inclinacao, aa.azimute, 1); return K(ga.To, ha.total, aa.alfa, aa.eps, ga.irCeu == null ? 0 : J(ga.To, ga.irCeu, aa.inclinacao), aa.Rse); });
var da = ca.reduce(function (ga, ha) { return ga + ha; }, 0) / o, ea = c(aa.f) == null ? 1 : c(aa.f), fa = Math.round(c(aa.atraso_h) || 0);
return { tsa: ca, media: da, W: ca.map(function (ga, ha) { var ia = ((ha - fa) % o + o) % o; return aa.U * aa.A * ((da - P.ti) + ea * (ca[ia] - da)); }) };
}
function V(aa, ba) {
var ca = [], da = [];
ba.horas.forEach(function (ea) {
var fa = L(ea.sol, aa.azimute, aa.beiral, c(aa.altura_m)), ga = H(ea.sol, ea.ceu, ba.albedo, aa.inclinacao, aa.azimute, fa);
ca.push({ W: aa.A * aa.FS * ga.total, I: ga.total, fSol: fa }); da.push(aa.U == null ? null : aa.U * aa.A * (ea.To - P.ti));
});
return { sol: ca, cond: da };
}
var W = null;
Object.keys(S).forEach(function (aa) {
var ba = S[aa], ca = []; for (var da = 0; da < o; da++) ca.push(0);
b(P.opacos).forEach(function (fa) { U(fa, ba).W.forEach(function (ga, ha) { ca[ha] += Math.max(0, ga); }); });
b(P.vidros).forEach(function (fa) { var ga = V(fa, ba); ga.sol.forEach(function (ha, ia) { ca[ia] += ha.W; if (ga.cond[ia] != null) ca[ia] += Math.max(0, ga.cond[ia]); }); });
var ea = 0; ca.forEach(function (fa, ga) { if (fa > ca[ea]) ea = ga; });
R.push({ mes: ba.mes, hora: ea, W: ca[ea] });
if (!W || ca[ea] > W.W) W = { mes: ba.mes, hora: ea, W: ca[ea], serie: ca, dia: ba };
});
var X = W.dia, Y = W.hora, Z = X.horas[Y], _ = [];
var $ = "pico " + X.dia + "/" + X.mes + " às " + Y + " h (hora padrão), céu claro (τb " + d(X.taub, 3) + ", τd " + d(X.taud, 3) + "): To = " + d(Z.To) + " °C (pico do mês " + d(X.picoTBS) + " °C = menor entre anual " + d(X.tbsAnual) + " e mensal 0,4 % " + d(X.tbsMensal04) + "; amplitude " + d(X.amplitude) + " K), sol a " + d(Z.sol.altura) + "° de altura e azimute " + d(Z.sol.azimute) + "°";
b(P.opacos).forEach(function (aa) {
var ba = U(aa, X), ca = H(Z.sol, Z.ceu, X.albedo, aa.inclinacao, aa.azimute, 1), da = Z.irCeu == null ? 0 : J(Z.To, Z.irCeu, aa.inclinacao), ea = Math.max(0, ba.W[Y]);
var fa = [$,
"It = " + d(ca.direta, 0) + " (direta, cos θ " + d(ca.cosTheta, 2) + ") + " + d(ca.difusa, 0) + " (difusa) + " + d(ca.refletida, 0) + " (solo, albedo " + d(X.albedo, 2) + ") = " + d(ca.total, 0) + " W/m²",
"Tsa = To + α·It·Rse − ε·ΔR·Rse = " + d(Z.To) + " + " + d(aa.alfa, 2) + " × " + d(ca.total, 0) + " × " + d(aa.Rse, 2) + (aa.eps == null ? " (sem ε na fonte: sem perda de onda longa, lado seguro)" : " − " + d(aa.eps, 2) + " × " + d(da, 0) + " × " + d(aa.Rse, 2)) + " = " + d(ba.tsa[Y]) + " °C (média do dia " + d(ba.media) + " °C)",
(c(aa.f) == null && c(aa.atraso_h) == null ? "sem amortecimento informado: f = 1, φ = 0 (sol-ar instantânea, limite superior)" : "amortecimento f = " + d(c(aa.f) == null ? 1 : c(aa.f), 2) + ", atraso " + (c(aa.atraso_h) || 0) + " h (informado pelo RT, com fonte)"),
"Q = U·A·[(T̄sa − Ti) + f·(Tsa(t−φ) − T̄sa)] = " + d(aa.U, 2) + " × " + d(aa.A, 2) + " × [(" + d(ba.media) + " − " + d(P.ti) + ") + " + d(c(aa.f) == null ? 1 : c(aa.f), 2) + " × (" + d(ba.tsa[((Y - Math.round(c(aa.atraso_h) || 0)) % o + o) % o]) + " − " + d(ba.media) + ")] = " + d(ba.W[Y]) + " W" + (ba.W[Y] < 0 ? " → 0 (perde calor na hora de pico: não abate a carga)" : "")];
_.push({ tipo: aa.tipo, alvo: aa.id, W: ea, serie: ba.W, passos: fa, tsa: ba.tsa[Y], It: ca.total });
});
b(P.vidros).forEach(function (aa) {
var ba = V(aa, X), ca = ba.sol[Y], da = H(Z.sol, Z.ceu, X.albedo, aa.inclinacao, aa.azimute, ca.fSol);
_.push({ tipo: "vidro_solar", alvo: aa.id, W: ca.W, serie: ba.sol.map(function (ea) { return ea.W; }), It: ca.I,
passos: [$, "It = " + d(da.direta, 0) + " (direta, cos θ " + d(da.cosTheta, 2) + (ca.fSol < 1 ? ", " + d(ca.fSol * 100, 0) + " % ao sol sob o beiral" : "") + ") + " + d(da.difusa, 0) + " + " + d(da.refletida, 0) + " = " + d(ca.I, 0) + " W/m²",
"Q = A·FS·It = " + d(aa.A, 2) + " × " + d(aa.FS, 2) + " × " + d(ca.I, 0) + " = " + d(ca.W) + " W (ganho instantâneo = carga; FS de incidência normal — os dois a maior)"] });
if (ba.cond[Y] != null) _.push({ tipo: "vidro_conducao", alvo: aa.id, W: Math.max(0, ba.cond[Y]), serie: ba.cond,
passos: ["Q = U·A·(To − Ti) = " + d(aa.U, 2) + " × " + d(aa.A, 2) + " × (" + d(Z.To) + " − " + d(P.ti) + ") = " + d(ba.cond[Y]) + " W às " + Y + " h de " + X.dia + "/" + X.mes + (ba.cond[Y] < 0 ? " → 0" : "")] });
});
return { ok: true, pico: { mes: W.mes, hora: Y, W: W.W }, serie: W.serie, meses: R, componentes: _, dia: { mes: X.mes, dia: X.dia, picoTBS: X.picoTBS, To: X.horas.map(function (aa) { return aa.To; }) }, faltam: T };
}
var O = {
VERSAO: 1, DIA_PROJETO: s,
diaDoAno: B, posicao: C, E0: D, massaAr: E, ceuClaro: F, cosIncidencia: G, radiacaoPlano: H,
fatorCeu: I, deltaR: J, solAr: K, fracaoSolBeiral: L, diaProjeto: M, envoltoria: N
};
a.ClimSolar = O;
if (typeof module !== "undefined" && module.exports) module.exports = O;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
