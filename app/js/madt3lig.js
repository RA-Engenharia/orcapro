/*RA:3650af74f0a76eb567d6dc4c76ce5e3b:c12ed3f81ef0b144234508e17442ed61*/
(function (a) {
"use strict";
function b(J, K) { return a[J] || (typeof require === "function" ? require("./" + K) : null); }
var c = b("MadT3", "madt3.js"), d = b("MadT3Calc", "madt3calc.js"), e = c._util, f = e.D, g = e.ext, h = e.hyp, i = e.br, j = e.copia, k = e.norm, l = e.rd;
var m = c.FOLGA;
function n(J, K) { return J[0] * K[0] + J[1] * K[1] + J[2] * K[2]; }
function o(J, K) { return [J[0] - K[0], J[1] - K[1], J[2] - K[2]]; }
function p(J) { var K = Math.sqrt(n(J, J)) || 1; return [J[0] / K, J[1] / K, J[2] / K]; }
function q(J, K) { return [J[1] * K[2] - J[2] * K[1], J[2] * K[0] - J[0] * K[2], J[0] * K[1] - J[1] * K[0]]; }
function r(J, K, L, M, N) {
var O = p(o(K, J)), P = L || [0, 0, 1], Q = p(o(P, [O[0] * n(P, O), O[1] * n(P, O), O[2] * n(P, O)])), R = q(O, Q), S = k(J, K);
if (!isFinite(Q[0]) || Math.abs(n(Q, Q) - 1) > 1e-6) { Q = [0, 0, 1]; R = q(O, Q); }
return { c: [(J[0] + K[0]) / 2, (J[1] + K[1]) / 2, (J[2] + K[2]) / 2], e: [O, Q, R], s: [S / 2, N / 2, M / 2] };
}
function s(J, K) { var L = o(J, K.c), M = [n(L, K.e[0]), n(L, K.e[1]), n(L, K.e[2])], N = 0, O; for (O = 0; O < 3; O++) { var P = Math.max(Math.abs(M[O]) - K.s[O], 0); N += P * P; } return Math.sqrt(N); }
function t(J, K, L, M) {
var N = [], O, P, Q, R, S, T, U = Math.max(L, -J.s[0]), V = Math.min(M, J.s[0]);
function W(aa, ba, ca) { return [J.c[0] + J.e[0][0] * aa + J.e[1][0] * ba + J.e[2][0] * ca, J.c[1] + J.e[0][1] * aa + J.e[1][1] * ba + J.e[2][1] * ca, J.c[2] + J.e[0][2] * aa + J.e[1][2] * ba + J.e[2][2] * ca]; }
R = Math.max(1, Math.ceil((V - U) / K)); S = Math.max(1, Math.ceil(2 * J.s[1] / K)); T = Math.max(1, Math.ceil(2 * J.s[2] / K));
for (P = 0; P <= R; P++) { var X = U + (V - U) * P / R; for (Q = 0; Q <= S; Q++) { var Y = -J.s[1] + 2 * J.s[1] * Q / S; N.push(W(X, Y, J.s[2]), W(X, Y, -J.s[2])); } for (Q = 0; Q <= T; Q++) { var Z = -J.s[2] + 2 * J.s[2] * Q / T; N.push(W(X, J.s[1], Z), W(X, -J.s[1], Z)); } }
for (Q = 0; Q <= S; Q++) for (O = 0; O <= T; O++) { var _ = -J.s[1] + 2 * J.s[1] * Q / S, $ = -J.s[2] + 2 * J.s[2] * O / T; N.push(W(U, _, $), W(V, _, $)); }
return N;
}
function u(J, K, L, M, N) {
N = N || 0.003; var O = Infinity, P = t(J, N, L[0], L[1]), Q = t(K, N, M[0], M[1]), R;
for (R = 0; R < P.length; R++) { var S = s(P[R], K); if (S < O) O = S; if (O === 0) return 0; }
for (R = 0; R < Q.length; R++) { var T = s(Q[R], J); if (T < O) O = T; if (O === 0) return 0; }
return O;
}
function v(J, K) {
var L = f().MT, M = J.info, N = J.p, O = N.a, P = N.b, Q = J.membros.map(function (Z) { var _ = {}; Object.keys(Z).forEach(function ($) { _[$] = Z[$]; }); _.eixo0 = Z.p0.slice(); _.eixo1 = Z.p1.slice(); return _; }), R = [];
function S(Z) { return K[Z.g === "DV" ? "DX" : Z.g] || { b: 0.1, h: 0.2 }; }
function T(Z) { return r(Z.p0, Z.p1, c.upDe(Z), S(Z).b, S(Z).h); }
function U(Z) { return Q.filter(function (_) { return _.id === Z; })[0]; }
if (M.tesouraTipo === "howe" && K.DG && K.BS && K.BI && K.PD) {
var V = { p: { b: P, incl: N.incl }, info: { yT: M.yT, Hp: M.Hp, sc: M.sc }, membros: Q.filter(function (Z) { return Z.tes != null; }) };
Q.forEach(function (Z) { if (Z.g !== "DG") return; var _ = L.T2.howeAparar(Z, V, K); Z.p0 = _.p0; Z.p1 = _.p1; Z.folga = _.folga; Z.bisel = { tipo: "howe", aparo: _.aparo }; R.push({ peca: Z.id, contra: "BS/BI/PD", folga_mm: Math.min(_.folga.BS, _.folga.BI, _.folga.PD) * 1000 }); });
[["W", 0, 1], ["E", O, -1]].forEach(function (Z) {
var _ = Z[0], $ = Z[1], aa = Z[2], ba = function (ga) { return aa > 0 ? $ + ga : $ - ga; }, ca = { MS: "BS", MI: "BI", MP: "PD", MG: "DG" }, da = [];
Q.forEach(function (ga) { if (ga.agua !== _ || !ca[ga.g]) return; var ha = { id: ga.id, g: ca[ga.g], tes: 0, agua: "F", p0: [0, aa > 0 ? ga.p0[0] - $ : $ - ga.p0[0], ga.p0[2]], p1: [0, aa > 0 ? ga.p1[0] - $ : $ - ga.p1[0], ga.p1[2]], orig: ga }; da.push(ha); });
var ea = { p: { b: P, incl: N.incl }, info: { yT: M.yT, Hp: M.Hp, sc: M.sc }, membros: da }, fa = { BS: K.MS, BI: K.MI, PD: K.MP, DG: K.MG };
da.forEach(function (ga) { if (ga.g !== "DG") return; var ha = L.T2.howeAparar(ga, ea, fa), ia = ga.orig; ia.p0 = [ba(ha.p0[1]), P / 2, ha.p0[2]]; ia.p1 = [ba(ha.p1[1]), P / 2, ha.p1[2]]; ia.folga = ha.folga; ia.bisel = { tipo: "howe", aparo: ha.aparo }; R.push({ peca: ia.id, contra: "MS/MI/MP", folga_mm: Math.min(ha.folga.BS, ha.folga.BI, ha.folga.PD) * 1000 }); });
});
}
Q.filter(function (Z) { return Z.g === "E"; }).forEach(function (Z) {
var _ = Z.eixo1, $ = p(o(Z.eixo1, Z.eixo0)), aa = Q.filter(function (ia) {
if (ia === Z || ia.g === "P" || ia.g === "PO" || ia.g === "DX" || ia.g === "DV" || ia.g === "DP" || ia.g === "LB" || ia.g === "T" || ia.g === "FR" || ia.g === "BI" || ia.g === "MI") return false;
var ja = o(ia.eixo1, ia.eixo0), ka = n(ja, ja), la = Math.max(0, Math.min(1, n(o(_, ia.eixo0), ja) / ka)), ma = [ia.eixo0[0] + ja[0] * la, ia.eixo0[1] + ja[1] * la, ia.eixo0[2] + ja[2] * la]; return k(ma, _) < 0.45; });
var ba = 0, ca = S(Z), da = 0, ea;
for (ea = 0; ea < 400; ea++) {
var fa = [Z.eixo1[0] - $[0] * ba, Z.eixo1[1] - $[1] * ba, Z.eixo1[2] - $[2] * ba], ga = r(Z.eixo0, fa, c.upDe(Z), ca.b, ca.h), ha = k(Z.eixo0, fa);
da = Infinity; aa.forEach(function (ia) { var ja = T(ia), ka = u(ga, ja, [ha / 2 - 0.5, ha / 2], [-ja.s[0], ja.s[0]], 0.004); if (ka < da) da = ka; });
if (da >= m - 1e-9) break; ba += 0.002;
}
Z.p1 = [Z.eixo1[0] - $[0] * ba, Z.eixo1[1] - $[1] * ba, Z.eixo1[2] - $[2] * ba]; Z.bisel = { tipo: "espigao-cumeeira", aparo: ba }; R.push({ peca: Z.id, contra: aa.map(function (ia) { return ia.id; }).join(","), folga_mm: da * 1000, aparo_mm: ba * 1000 });
});
var W = Q.filter(function (Z) { return Z.g === "FR"; }), X = Q.filter(function (Z) { return Z.g === "E"; });
W.forEach(function (Z) {
var _ = S(Z), $ = k(Z.eixo0, Z.eixo1), aa = p(o(Z.eixo1, Z.eixo0)), ba = { i: 0, j: 0 };
[["i", Z.eixo0, 1], ["j", Z.eixo1, -1]].forEach(function (ea) {
var fa = ea[1], ga = X.filter(function (qa) { return Math.abs(qa.canto[0] - fa[0]) < 1e-3 && Math.abs(qa.canto[1] - fa[1]) < 1e-3; })[0]; if (!ga) return;
var ha = T(ga), ia = 0, ja, ka = 0;
for (ja = 0; ja < 300; ja++) {
var la = ea[0] === "i" ? [Z.eixo0[0] + aa[0] * ia, Z.eixo0[1] + aa[1] * ia, Z.eixo0[2] + aa[2] * ia] : Z.eixo0, ma = ea[0] === "j" ? [Z.eixo1[0] - aa[0] * ia, Z.eixo1[1] - aa[1] * ia, Z.eixo1[2] - aa[2] * ia] : Z.eixo1, na = r(la, ma, c.upDe(Z), _.b, _.h), oa = k(la, ma);
var pa = ea[0] === "i" ? [-oa / 2, -oa / 2 + 0.6] : [oa / 2 - 0.6, oa / 2];
ka = u(na, ha, pa, [-ha.s[0], ha.s[0]], 0.004); if (ka >= m - 1e-9) break; ia += 0.002;
}
ba[ea[0]] = ia; R.push({ peca: Z.id + (ea[0] === "i" ? "/ini" : "/fim"), contra: ga.id, folga_mm: ka * 1000, aparo_mm: ia * 1000 });
});
var ca = [Z.eixo0[0] + aa[0] * ba.i, Z.eixo0[1] + aa[1] * ba.i, Z.eixo0[2] + aa[2] * ba.i], da = [Z.eixo1[0] - aa[0] * ba.j, Z.eixo1[1] - aa[1] * ba.j, Z.eixo1[2] - aa[2] * ba.j]; Z.p0 = ca; Z.p1 = da; Z.bisel = { tipo: "frechal-canto", aparo: [ba.i, ba.j] };
});
Q.filter(function (Z) { return Z.g === "T"; }).forEach(function (Z) {
var _ = S(Z), $ = p(o(Z.eixo1, Z.eixo0)), aa = { i: 0, j: 0 };
[["i", Z.eixo0], ["j", Z.eixo1]].forEach(function (ba) {
var ca = X.filter(function (na) { var oa = o(ba[1], na.eixo0), pa = p(o(na.eixo1, na.eixo0)), qa = n(oa, pa), ra = [na.eixo0[0] + pa[0] * qa, na.eixo0[1] + pa[1] * qa, na.eixo0[2] + pa[2] * qa]; return k(ra, ba[1]) < 0.02; })[0]; if (!ca) return;
var da = T(ca), ea = 0, fa, ga = 0;
for (fa = 0; fa < 400; fa++) {
var ha = ba[0] === "i" ? [Z.eixo0[0] + $[0] * ea, Z.eixo0[1] + $[1] * ea, Z.eixo0[2] + $[2] * ea] : Z.eixo0, ia = ba[0] === "j" ? [Z.eixo1[0] - $[0] * ea, Z.eixo1[1] - $[1] * ea, Z.eixo1[2] - $[2] * ea] : Z.eixo1, ja = r(ha, ia, [0, 0, 1], _.b, _.h), ka = k(ha, ia);
var la = ba[0] === "i" ? [-ka / 2, -ka / 2 + 0.5] : [ka / 2 - 0.5, ka / 2], ma = [-da.s[0], da.s[0]];
ga = u(ja, da, la, ma, 0.006); if (ga >= m - 1e-9) break; ea += 0.002;
}
aa[ba[0]] = ea; R.push({ peca: Z.id + (ba[0] === "i" ? "/ini" : "/fim"), contra: ca.id, folga_mm: ga * 1000, aparo_mm: ea * 1000 });
});
Z.p0 = [Z.eixo0[0] + $[0] * aa.i, Z.eixo0[1] + $[1] * aa.i, Z.eixo0[2] + $[2] * aa.i]; Z.p1 = [Z.eixo1[0] - $[0] * aa.j, Z.eixo1[1] - $[1] * aa.j, Z.eixo1[2] - $[2] * aa.j]; Z.bisel = { tipo: "terca-espigao", angulo_graus: 45, aparo: [aa.i, aa.j] };
});
var Y = Infinity; R.forEach(function (Z) { if (Z.folga_mm < Y) Y = Z.folga_mm; });
return { membros: Q, folgas: R, resumo: { n: R.length, minimo_mm: Y, ok: R.length > 0 && Y >= m * 1000 - 0.5 } };
}
function w(J, K) {
var L = J.p, M = L.b / 2, N = 0, O = 0;
J.membros.forEach(function (P) {
if (P.g !== "DG" || P.tes !== 0) return;
var Q = P.p0[2] > P.p1[2] ? P.p0 : P.p1, R = Q === P.p0 ? P.p1 : P.p0, S = R[1] - Q[1], T = R[2] - Q[2], U = Math.sqrt(S * S + T * T) || 1, V = Q[1] < M ? 1 : -1, W = V, X = L.incl, Y = Math.sqrt(W * W + X * X);
N = Math.max(N, Math.acos(Math.min(1, Math.abs(S * W + T * X) / (U * Y)))); O = Math.max(O, Math.acos(Math.min(1, Math.abs(S) / U)));
});
return { betaBS: N, betaBI: O };
}
function x(J, K, L, M) { var N = K * L * J.fy * 1e3 / J.gamaA1, O = M / N; return { Rd: N, eta: O, ok: O <= 1 + 1e-9, t_mm: Math.round(K * 1000), largura_mm: Math.round(L * 1000), passos: ["Chapa " + i(K * 1000, 0) + " × " + i(L * 1000, 0) + " mm: N,Rd = t·h·fy/γa1 = " + i(N) + " kN ≥ N = " + i(M) + " kN → η = " + i(O, 3) + "."] }; }
function y(J, K, L, M, N, O) {
var P = K.d || 0.012, Q = P + 0.0035, R = P + 0.0015, S = K.nc || 1, T = L * M * J.fy * 1e3 / J.gamaA1, U = L * Math.max(0.001, M - S * Q), V = U * J.fu * 1e3 / 1.35;
var W = K.a1 || (5 * P), X = K.a3 || (7 * P), Y = Math.max(0.001, Math.min(W - R, X - R / 2)), Z = Math.min(1.2 * Y * L, 2.4 * P * L) * J.fu * 1e3 / 1.35, _ = (K.Fmax || 0) * (O > 0 ? N / O : 1);
var $ = N / T, aa = N / V, ba = _ / Z, ca = Math.max($, aa, ba);
return { Rd: Math.min(T, V), Rd_bruta: T, Rd_liquida: V, Rd_esmagamento_por_pino: Z, eta_bruta: $, eta_liquida: aa, eta_esmagamento: ba, eta: ca, ok: ca <= 1 + 1e-9, t_mm: Math.round(L * 1000), largura_mm: Math.round(M * 1000), furo_mm: Q * 1000, F_pino_aco: _,
passos: ["Chapa " + i(L * 1000, 0) + " × " + i(M * 1000, 0) + " mm (NBR 8800): bruta N,Rd = t·h·fy/γa1 = " + i(T) + " kN → η = " + i($, 3) + "; LÍQUIDA Ae·fu/γa2 = " + i(U * 1e4, 2) + " cm² × " + i(J.fu, 0) + " MPa / 1,35 = " + i(V) + " kN (" + S + " furo(s) de Ø" + i(Q * 1000, 1) + " mm na seção) → η = " + i(aa, 3) + "; ESMAGAMENTO por pino (lf = " + i(Y * 1000, 0) + " mm) mín(1,2·lf·t·fu; 2,4·d·t·fu)/1,35 = " + i(Z) + " kN, pino mais carregado " + i(_) + " kN → η = " + i(ba, 3) + "."] };
}
function z(J, K, L, M, N, O, P, Q, R) {
var S = [0.016, 0.012, 0.010], T = null, U, V;
function W($, aa) { return function (ba) { return J.chapaInterna($, aa, ba, K.rhok, K.fu, K.k90Tipo); }; }
for (U = 0; U < S.length; U++) for (V = 2; V >= 1; V--) {
var X = S[U], Y = (P - R) / 2, Z = V === 1 ? 0 : Q / 2 - 4 * X, _;
if (V === 2 && Z <= 0) continue; if (V === 2 && 2 * Z < J.bordas(X, Math.PI / 2, K.pinoTipo).a2 - 1e-9) continue;
_ = J.dimGrupo({ nome: L + " (pinos Ø" + Math.round(X * 1000) + ", " + V + " coluna" + (V > 1 ? "s" : "") + ")", cap: W(X, Y), nc: V, a: Z, d: X, M: O || 0, N: M, H: N || 0, nrMax: 16, nrMin: 2, kmod: K.kmod, gLig: K.gLig, pinoTipo: K.pinoTipo, tMadeira: Y });
if (_.ok) { _.chapa = R; _.M_kNm = O || 0; return _; }
if (!T || (_.d || 0) > (T.d || 0)) T = _;
}
return T || { nome: L, ok: false, eta: Infinity, passos: [L + ": peça estreita demais para a chapa (b = " + i(P * 100, 0) + " cm)."] };
}
function A(J, K, L, M, N, O, P, Q, R, S) {
var T = 0.008, U = z(J, K, L, N, P, Q, R.b, R.h, T), V = Math.max(0.03, R.h - 0.05), W = Math.sqrt(M * M + O * O), X = y(K, U, T, V, W, Math.sqrt(N * N + P * P));
var Y = { pinos: U, chapa: X, F_d: M, F_eq: N, S_d: O, M_eq_kNm: Q, ok: U.ok && X.ok, eta: Math.max(U.eta, X.eta), passos: U.passos.concat(X.passos) }; if (S) Object.keys(S).forEach(function (Z) { Y[Z] = S[Z]; }); return Y;
}
function B(J, K, L, M, N, O, P, Q, R, S) {
var T = 0.008, U = J.pinosAxiais(K, L, N, P, Q.b, Q.h, T, S), V = x(K, T, Math.max(0.03, Q.h - 0.05), Math.sqrt(M * M + O * O));
var W = { pinos: U, chapa: V, F_d: M, F_eq: N, S_d: O, ok: U.ok && V.ok, eta: Math.max(U.eta, V.eta), passos: U.passos.concat(V.passos) }; if (R) Object.keys(R).forEach(function (X) { W[X] = R[X]; }); return W;
}
function C(J, K, L, M, N, O, P) {
var Q = (P && P.d) || 0.012, R = (P && P.nc) || 1, S = (P && P.centroGrupo && P.centroGrupo.a) || 0, T = Q + 0.0035, U = O * N * N / 6, V = U * J.fy * 1e3 / J.gamaA1, W = O * N * J.fy * 1e3 / J.gamaA1, X = K * M, Y = L / W + X / V;
var Z = O * Math.max(0.001, N - R * T), _ = O * N * N * N / 12 - (R > 1 ? R * T * O * S * S : 0) - (R === 1 ? 0 : 0), $ = Math.max(1e-9, _ / (N / 2)), aa = J.fu, ba = Z * aa * 1e3 / 1.35, ca = $ * aa * 1e3 / 1.35, da = L / ba + X / ca;
var ea = 0.6 * J.fy * N * O * 1e3 / J.gamaA1, fa = 0.6 * aa * Z * 1e3 / 1.35, ga = K / Math.min(ea, fa), ha = P ? Math.max(Y, da, ga) : Y, ia = O + 0.002;
return { H_kN: K, N_kN: L, e_v_m: M, M_kNm: X, M_Rd_kNm: V, N_Rd_kN: W, t_mm: Math.round(O * 1000), fenda_mm: Math.round(ia * 1000), largura_mm: Math.round(N * 1000), d_furo_mm: T * 1000, nc_furos: R, A_liq_cm2: Z * 1e4,
eta_bruta: Y, eta_liquida: da, eta_cortante: ga, eta: ha, ok: ha <= 1 + 1e-9, hp_t: N / O,
passos: ["Chapa única sela + cinta (t = " + i(O * 1000, 0) + " × " + i(N * 1000, 0) + " mm; fenda de " + i(ia * 1000, 0) + " mm no espigão e nos dois frechais): M = H·e_v = " + i(K) + " × " + i(M, 3) + " = " + i(X, 3) + " kN·m.",
"Seção BRUTA: M,Rd = W·fy/γa1 = " + i(V, 3) + " kN·m; N,Rd = " + i(W) + " kN; η = " + i(L) + "/" + i(W) + " + " + i(X, 3) + "/" + i(V, 3) + " = " + i(Y, 3) + ".",
"Seção LÍQUIDA (" + R + " furo(s) Ø" + i(T * 1000, 1) + " mm = d + 3,5): An = " + i(Z * 1e4, 2) + " cm², Wn = " + i($ * 1e6, 1) + " cm³; N/(An·fu/1,35) + M/(Wn·fu/1,35) = " + i(L) + "/" + i(ba) + " + " + i(X, 3) + "/" + i(ca, 3) + " = " + i(da, 3) + ".",
"CORTANTE: V = H = " + i(K) + " kN ≤ Vrd = min(0,6·fy·hp·t/γa1; 0,6·fu·An/1,35) = " + i(Math.min(ea, fa)) + " kN → η = " + i(ga, 3) + ".",
"Flambagem local dispensada: a chapa é interna, em fenda, TRAVADA nas duas faces pela madeira (apoio contínuo), hp/t = " + i(N / O, 1) + "; a compressão axial da cinta é de tração/compressão da madeira pelos pinos, não de coluna de chapa livre. η = " + i(ha, 3) + " (a madeira do frechal fica sem torção)."] };
}
function D(J, K, L, M) {
var N = (L && L.comprimento) || 0, O = (M && M.comprimento) || 0, P = Math.max(0.001, J - K), Q = (N + O) / P;
return { L_cinta_m: N, L_sela_m: O, livre_m: P, eta: Q, ok: Q <= 1 + 1e-9, passos: ["Ponta do frechal: grupo da cinta " + i(N * 1000, 0) + " mm + grupo da sela " + i(O * 1000, 0) + " mm = " + i((N + O) * 1000, 0) + " mm ≤ trecho livre " + i(P * 1000, 0) + " mm (segmento " + i(J, 2) + " m menos aparo " + i(K * 1000, 0) + " mm) → η = " + i(Q, 3) + "; espaçamentos a1, a2, a3, a4 pelos mínimos da NBR 7190-1:2022 (ML.dimGrupo)."] };
}
function E(J, K, L) {
var M = L.info, N = L.p, O = (K.vento && K.vento.q) || 0, P = K.vento && K.vento.cpiMax != null ? K.vento.cpiMax : 0, Q = N.peDireito + M.incl * M.b / 2, R = Math.min(M.b, 2 * Q) / 10, S = O * (1.2 + P), T = N.telha.peso + ((J.cargas && J.cargas.outros) || 0);
var U = Math.max(0, 1.4 * S - T * M.sc), V = R * Math.SQRT2, W = V * M.dz, X = Math.SQRT2 * (M.b / 2 + M.beiral), Y = 2 * R * X / 2;
return { fonte: "EN 1991-1-4, Tabela 7.5 (cobertura em 4 águas, zonas de aresta) — SECUNDÁRIA, a confirmar pelo RT", cpe: -1.2, cpi: P, q: O, h_m: Q, wf_m: R, wf: R, p_loc_kN_m2: S, g2_plano_kN_m2: T * M.sc, vNet_kN_m2: U, ell_m: V, A_terca_m2: W, A_sela_m2: Y, V_terca: U * W, V_sela: U * Y,
passos: ["Vento local de aresta: wf = mín(b; 2h)/10 = mín(" + i(M.b) + "; " + i(2 * Q) + ")/10 = " + i(R, 2) + " m ao longo de cada espigão; cpe = −1,2 (EN 1991-1-4, Tab. 7.5, SECUNDÁRIA — a confirmar pelo RT); p = q·(1,2 + cpi) = " + i(O, 3) + " × " + i(1.2 + P, 2) + " = " + i(S, 3) + " kN/m²; líquido por m² de planta: 1,4·p − g2·√(1+i²) = " + i(1.4 * S, 3) + " − " + i(T * M.sc, 3) + " = " + i(U, 3) + " kN/m².", "Ponta da terça: ℓ = wf·√2 = " + i(V, 2) + " m × dz = " + i(M.dz, 2) + " m → " + i(W, 2) + " m² → V = " + i(U * W) + " kN; sela: metade da faixa dos dois lados (" + i(Y, 2) + " m²) → V = " + i(U * Y) + " kN."] };
}
function F(J, K, L, M, N) {
var O = f(), P = O.ML, Q = O.MM, R = Q.classe2022(J.classe), S = {}, T = d.perfilFn(J), U = J.params;
Object.keys(L.reacoes).forEach(function (fb) { var gb = L.reacoes[fb], hb = "P", ib = S[hb] || (S[hb] = { Nmax: -1e9, Nmin: 1e9, Hmax: 0, NminEq: 1e9, HmaxEq: 0 }); ib.Nmax = Math.max(ib.Nmax, gb.Nmax); ib.Nmin = Math.min(ib.Nmin, gb.Nmin); ib.Hmax = Math.max(ib.Hmax, gb.Hmax); ib.NminEq = Math.min(ib.NminEq, gb.NminEq); ib.HmaxEq = Math.max(ib.HmaxEq, gb.HmaxEq); });
var V = { kmod: L.kmodRef, kmod1: L.kmod1Ref, kmod2: L.kmod2Ref, rhok: R.rhok, k90Tipo: R.grupo === "dicotiledonea" ? "folhosa" : "conifera" }, W = P.cfg(V), X = Math.abs(U.peDireito), Y = { P: Math.max(K.P.b * K.P.h * X * J.pesoMLC, K.PO.b * K.PO.h * X * J.pesoMLC) };
var Z = U.tesoura.tipo === "howe" ? w(M) : null, _ = j(L.esf);
["BS", "BI", "PD", "DG", "T"].forEach(function (fb) { if (!_[fb]) _[fb] = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }; });
var $ = P.pacoteT2({ howe: Z, sistema: "tesoura", pesoPilar: Y, secoes: K, cfg: V, esf: _, reacoes: S, incl: U.incl, contrav: L.contrav || null, f90Perp: L.f90Perp || null, mat: { fc90k: R.fc90k, fc0k: R.fc0k, kmod90: T("longa").kmod } });
$.tipologia = "T3";
function aa(fb, gb) { return fb && fb[gb + "Eq"] != null ? fb[gb + "Eq"] : (fb && fb[gb]) || 0; }
var ba = L.espigao, ca = U.incl, da = P.PARAFUSOS["WT-T-8,2"], ea = P.roscaRaxd({ Rk_ref: da.RaxK_cruzado150, lefRef: da.lefRef, lefA: da.lefRef * 0.8, lefB: da.lefRef * 0.8, kmod: W.kmod }).Rd;
var fa = Math.max(0.05, ba.apice.S || 0), ga = Math.max(0.05, ba.apice.SEq || 0);
$.ligacoes.espigaoCumeeira = B(P, W, "espigão × cumeeira (ponta)", Math.max(0.05, ba.apice.N), Math.max(0.05, ba.apice.NEq), fa, ga, K.E, { descricao: "Espigão na ponta da cumeeira: chapa interna de aço t = 8 mm em fenda + pinos inox no espigão; a ponta é cortada em bisel com folga ≥ 10 mm das faces de cumeeira, banzos e meia-tesoura (carga SÓ por chapa e pinos); a chapa se prende à cumeeira/tesoura por pinos no grupo do nó." });
var ha = E(J, L, M);
$.ventoLocal = ha;
var ia = K.FR.h / 2, ja = ca / Math.SQRT2, ka = 1 / Math.sqrt(1 + ja * ja);
var la = Math.max(0.05, ba.heel.S || 0, ha.V_sela * ka), ma = Math.max(0.05, ba.heel.SEq || 0, ha.V_sela * ka), na = Math.max(0.05, ba.heel.N), oa = Math.max(0.05, ba.heel.NEq), pa = L.excent ? L.excent.dFR + L.excent.evE : ia;
$.ligacoes.espigaoCanto = B(P, W, "espigão × canto (assentado no cruzamento dos frechais)", na, oa, la, ma, K.E, { descricao: "Espigão no canto: assentado no cruzamento dos frechais (bico de pássaro raso, sem sela-calço) + chapa única interna (t = 8 mm) e pinos inox no espigão; resiste ao empuxo (componente horizontal da compressão do espigão) e ao arrancamento do vento (inclusive a faixa de aresta, cpe local −1,2). O MOMENTO da excentricidade e_v entra na chapa única (ver chapaUnicaCanto), não no grupo de pinos.", momentoSela: { delta_m: pa, M_d_kNm: 0, M_eq_kNm: 0, nota: "momento H·e_v verificado na chapa única" } });
$.ligacoes.espigaoCanto.arrancamento_kN = Math.max(ba.heel.V, ha.V_sela); $.ligacoes.espigaoCanto.empuxo_kN = ba.heel.H; $.ligacoes.espigaoCanto.arrancamento_local_kN = ha.V_sela;
$.ligacoes.espigaoCanto.passos = ["Excentricidade do arranjo de carpinteiro: o espigão assenta no cruzamento dos frechais; e_v = dFR + evE = " + i(pa * 100, 1) + " cm entre o eixo do espigão e o do frechal. O momento H·e_v NÃO vai ao grupo de pinos do espigão (que leva N = " + i(na) + " kN e S): é verificado na chapa única sela + cinta (ligação chapaUnicaCanto).", "Vento local de aresta (cpe = −1,2, faixa de " + i(ha.wf, 2) + " m ao longo do espigão; EN 1991-1-4, Tab. 7.5, SECUNDÁRIA — a confirmar pelo RT): arrancamento líquido na sela V = " + i(ha.V_sela) + " kN, somado ao cortante transversal do grupo (V·cos α = " + i(ha.V_sela * ka) + " kN)."].concat($.ligacoes.espigaoCanto.passos);
var qa = L.cinta.fim || { N: L.cinta.N, NEq: L.cinta.NEq, S: 0, SEq: 0 }, ra = Math.max(0.05, qa.N), sa = Math.max(0.05, qa.NEq), ta = Math.max(0.05, qa.S), ua = Math.max(0.05, qa.SEq);
$.ligacoes.cintaCanto = A(P, W, "cinta do canto (frechal × frechal)", ra, sa, ta, ua, 0, K.FR, { descricao: "Cinta de aço no canto do anel: os dois frechais param a ≥ 10 mm do espigão; a tração do anel (empuxo horizontal dos espigões e das tesouras) passa pela cinta (chapa interna t = 8 mm + pinos inox nos dois frechais). Chapa verificada pela seção bruta, LÍQUIDA (fu/γa2, γa2 = 1,35) e pelo esmagamento dos furos (NBR 8800)." });
$.ligacoes.cintaCanto.passos = ["O empuxo horizontal do espigão no canto (" + i(ba.heel.H) + " kN, componente horizontal da força de extremidade) é resolvido pela tração do ANEL do frechal. A cinta transmite a força de EXTREMIDADE do frechal no canto: N,fim = " + i(ra) + " kN (máximo ELU entre as 4 pontas de canto, análise 3D; o máximo ao longo do frechal é " + i(L.cinta.N) + " kN) e cortante de ponta " + i(ta) + " kN."].concat($.ligacoes.cintaCanto.passos);
$.ligacoes.cintaCanto.N_fim_kN = ra; $.ligacoes.cintaCanto.N_max_barra_kN = L.cinta.N;
var va = L.torcaoFR || d.torcaoFR(K, ba, L.cinta, f().MD.perfilEResist(J.classe, T("curta")).f.fvd);
$.ligacoes.torcaoFrechal = { descricao: "Torção nas pontas do frechal no canto: o empuxo horizontal do espigão atua na sela (no topo do frechal), a δ = " + i(va.delta * 100, 0) + " cm do eixo; a componente perpendicular ao eixo de cada frechal gira a ponta.", T_kNm: va.T, tau_T_MPa: va.tau_T, tau_V_MPa: va.tau_V, fvd_MPa: va.fvd, alfa: va.alfa, eta: va.eta, ok: va.ok,
passos: ["Torção na ponta do frechal: T = (H/√2)·δ = (" + i(va.H) + "/√2) × " + i(va.delta, 3) + " = " + i(va.T, 3) + " kN·m; τT = T/(α·a·c²) = " + i(va.T, 3) + "/(" + i(va.alfa, 3) + " × " + i(va.a, 3) + " × " + i(va.c, 3) + "²) = " + i(va.tau_T, 3) + " MPa (α = 1/(3 + 1,8·c/a)); τV = 1,5·V/(b·h) = " + i(va.tau_V, 3) + " MPa; (τV + τT)/fv,d = (" + i(va.tau_V, 3) + " + " + i(va.tau_T, 3) + ")/" + i(va.fvd, 3) + " → η = " + i(va.eta, 3) + " (NBR 7190-1:2022, cisalhamento por torção; soma linear, a favor; a seção do frechal cresce no laço se reprovar)."] };
$.detalheSela = L.detalheSela || "chapa";
if ($.detalheSela === "chapa") {
var wa = $.ligacoes.torcaoFrechal;
$.ligacoes.torcaoFrechal = { descricao: "Torção nas pontas do frechal: NÃO se aplica ao detalhe padrão (sela + cinta numa chapa única, madeira sem torção); o valor abaixo é a referência do detalhe alternativo (sela só sobre o frechal).", referencia: { T_kNm: wa.T_kNm, tau_T_MPa: wa.tau_T_MPa, eta: wa.eta }, eta: 0, ok: true, passos: ["Detalhe padrão: sela + cinta em chapa única — torção do frechal não considerada (referência do detalhe alternativo: η = " + i(wa.eta, 3) + ")."] };
var xa = Math.max(ba.heel.HEq || 0, ba.heel.H || 0), ya = null, za; [0.008, 0.010, 0.012, 0.016, 0.020].some(function (fb) { za = fb; ya = C(W, xa, Math.max(0.05, L.cinta.fim.N), pa, Math.max(0.03, K.FR.h - 0.05), fb, $.ligacoes.cintaCanto.pinos); return ya.ok; });
$.ligacoes.chapaUnicaCanto = g({ descricao: "Chapa única sela + cinta (t = " + ya.t_mm + " mm, fenda de " + ya.fenda_mm + " mm): entra em fenda no espigão e nos dois frechais; pinos da cinta no eixo do frechal; verificada por M = H·e_v no plano, seção bruta, líquida e cortante (NBR 8800)." }, ya);
["espigaoCanto", "cintaCanto"].forEach(function (fb) { if ($.ligacoes[fb] && $.ligacoes[fb].descricao) $.ligacoes[fb].descricao = $.ligacoes[fb].descricao.replace(/t = 8 mm/g, "t = " + ya.t_mm + " mm"); });
var Aa = M.membros.filter(function (fb) { return fb.id === "FR1"; })[0], Ba = M.info.pX, Ca = N && N.membros ? N.membros.filter(function (fb) { return fb.id === "FR1"; })[0] : null;
$.ligacoes.pontaFrechalCabe = g({ descricao: "Os grupos de pinos da sela e da cinta cabem na ponta do frechal." }, D(Ba[1] - Ba[0], Ca && Ca.bisel ? Ca.bisel.aparo[0] : 0, $.ligacoes.cintaCanto.pinos, $.ligacoes.espigaoCanto.pinos));
}
(function () {
var fb = L.esf.T || { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }, gb = Math.max(0.05, fb.V, ha.V_terca), hb = Math.max(0.05, fb.VEq, ha.V_terca);
$.ligacoes.emendaTerca = B(P, W, "emenda passante da terça no banzo (chapa em fenda; só força axial)", Math.max(0.05, fb.Nt, fb.Nc), Math.max(0.05, fb.NtEq, fb.NcEq), gb, hb, K.T, { descricao: "Terça BIAPOIADA entre tesouras, interrompida em cada tesoura e encostada nas faces do banzo (estribo); a emenda passante (chapa interna em fenda que atravessa o banzo, com pinos inox nos dois trechos) transmite SÓ a força axial (tirante do arco do espigão); não é emenda rígida (não transmite momento). V do estribo = máx(V da envolvente, V_terca do vento local) = " + i(gb) + " kN." });
var ib = K.BS, jb = Math.max(ib.b, ib.h), kb = Math.min(ib.b, ib.h), lb = 1 / (3 + 1.8 * kb / jb), mb = gb, nb = mb * ib.b / 2, ob = f().MD.perfilEResist(J.classe, T("curta")).f.fvd, pb = nb / (lb * jb * kb * kb) / 1e3, qb = 1.5 * Math.max(0.05, (L.esf.BS && (L.esf.BS.VEq || L.esf.BS.V)) || 0) / (ib.b * ib.h) / 1e3, rb = (qb + pb) / ob;
$.ligacoes.torcaoResidualBanzo = { descricao: "Torção residual do banzo superior pela diferença das reações das terças dos dois lados (ΔR × b_BS/2).", dR_kN: mb, T_kNm: nb, tau_T_MPa: pb, tau_V_MPa: qb, fvd_MPa: ob, eta: rb, ok: rb <= 1 + 1e-9, passos: ["T = ΔR·b_BS/2 = " + i(mb) + " × " + i(ib.b / 2, 3) + " = " + i(nb, 3) + " kN·m; τT = T/(α·a·c²) = " + i(pb, 3) + " MPa; τV = " + i(qb, 3) + " MPa; (τV + τT)/fv,d = " + i(rb, 3) + "."] };
})();
var Da = L.meia, Ea = Math.max(0.05, Da.V || 0), Fa = Math.max(0.05, Da.VEq || 0);
$.ligacoes.meiaTesoura = B(P, W, "meia-tesoura × tesoura de extremidade (cume)", Math.max(0.05, Da.N), Math.max(0.05, Da.NEq), Ea, Fa, K.MS, { descricao: "Banzo superior da meia-tesoura na tesoura de extremidade: chapa interna 8 mm + pinos; a ponta da MS fica a ≥ 10 mm das faces dos banzos da tesoura (bisel) e a carga passa só por chapa e pinos." });
var Ga = L.pontaMI || { N: 0, NEq: 0, S: 0, SEq: 0, PD: 0, PDEq: 0, R: 0, REq: 0 }, Ha = 0.008;
var Ia = A(P, W, "ponta da MI (grupo na MI, axial)", Math.max(0.05, Ga.N), Math.max(0.05, Ga.NEq), Math.max(0.05, Ga.S), Math.max(0.05, Ga.SEq), 0, K.MI, {});
var Ja = z(P, W, "ponta da MI no BI (força ⊥ às fibras: MI ⊕ montante)", 0, Math.max(0.05, Ga.REq), 0, K.BI.b, K.BI.h, Ha), Ka = y(W, Ja, Ha, Math.max(0.03, K.BI.h - 0.05), Math.max(0.05, Ga.R), Math.max(0.05, Ga.REq));
var La = K.BI.h / 2, Ma = P.fendilhamentoF90Rk(K.BI.b, La, K.BI.h), Na = Ma * W.kmod / W.gLig, Oa = Math.max(0.05, Ga.REq) / Na, Pa = null, Qa = Oa, Ra = La / K.BI.h, Sa = (1 - 3 * Ra * Ra + 2 * Math.pow(Ra, 3)) * Math.max(0.05, Ga.REq);
if (Oa > 1) { var Ta = Math.max(2, Math.ceil(Sa / ea)); Ta += Ta % 2; Pa = { parafusos: Ta, Rax_d: ea, Ft90_d: Sa, ok: Ta <= 12, eta: Sa / (Ta * ea) }; Qa = Pa.ok ? Pa.eta : Oa; }
$.ligacoes.pontaMI = { descricao: "Ponta da MI no nó central do BI da tesoura de extremidade (ligação própria): chapa interna na MI + pinos; no BI, grupo de pinos para a força ⊥ às fibras (tração da MI ⊕ carga do montante no mesmo nó) e chapa de nó pela NBR 8800. O detalhe da chapa cruzada (MI no plano X, BI no plano Z) é do fabricante/RT.",
pinos: Ia.pinos, chapa: Ia.chapa, banzo: { BI: { pinos: Ja, chapa: Ka, eta: Math.max(Ja.eta, Ka.eta), ok: Ja.ok && Ka.ok, F_perp_d: Ga.R } }, f90: { F_perp_d: Ga.R, F_perp_eq: Ga.REq, F90Rd: Na, he_mm: La * 1000, eta_direto: Oa, reforco: Pa, eta: Qa, ok: Oa <= 1 || (Pa && Pa.ok) },
F_d: Ga.N, F_eq: Ga.NEq, S_d: Ga.S, montante_kN: Ga.PD, resultante_perp_kN: Ga.R, ok: Ia.ok && Ja.ok && Ka.ok && (Oa <= 1 || (Pa && Pa.ok)), eta: Math.max(Ia.eta, Ja.eta, Ka.eta, Qa),
passos: ["Ponta da MI: força real de extremidade N = " + i(Ga.N) + " kN (tração; cortante " + i(Ga.S) + " kN) e montante central da tesoura de extremidade no mesmo nó = " + i(Ga.PD) + " kN; resultante ⊥ às fibras do BI (por combinação) R = √(N_MI² + N_PD²) = " + i(Ga.R) + " kN (equivalente da madeira " + i(Ga.REq) + " kN)."].concat(Ia.passos, Ja.passos || [], Ka.passos, ["BI: fendilhamento F⊥,d = " + i(Ga.REq) + " kN × F90,Rd = " + i(Na) + " kN (he = " + i(La * 100, 0) + " cm) → η = " + i(Oa, 3) + (Pa ? "; REFORÇO por " + Pa.parafusos + " parafusos de rosca total ⊥ (η = " + i(Pa.eta, 3) + "; comprimento efetivo a confirmar pelo RT)" : "") + " (NBR 7190-1:2022, 7.1.1)."]) };
[["MS", "nó do banzo superior da meia-tesoura"], ["MI", "nó do banzo inferior da meia-tesoura (tirante)"], ["MP", "nó do montante da meia-tesoura"], ["MG", "nó da diagonal da meia-tesoura"]].forEach(function (fb) {
var gb = L.esf[fb[0]]; if (!gb) return; var hb = Math.max(gb.Nt, gb.Nc), ib = Math.max(aa(gb, "Nt"), aa(gb, "Nc"));
$.ligacoes["no" + fb[0]] = B(P, W, fb[1], Math.max(hb, 0.05), Math.max(ib, 0.05), 0.05, 0.05, K[fb[0]], { descricao: fb[1] + ": chapa interna 8 mm + pinos inox." });
});
var Ua = L.esf.T, Va = Ua ? (Ua.VEq != null ? Ua.VEq : Ua.V) : 0, Wa, Xa;
var Ya = Math.max(Va, ha.V_terca);
for (Wa = 2; Wa <= 24; Wa += 2) { Xa = P.roscaInclinada({ F: Ya + Ya * ca, n: Wa, anguloGraus: 45, Rax_d: ea }); if (Xa.ok) break; }
$.ligacoes.tercaEspigao = { descricao: "Terça com ponta em bisel de 45° assentada no espigão em estribo de aço; parafusos de rosca total a 45° (par cruzado).", parafuso: "SFS WT-T 8,2 × 300 (ETA-12/0063)", porApoio: Wa, Rax_d: ea, F_d: Va, H_d: Va * ca, eta: Xa.eta, ok: Xa.ok, vento_local: { V_terca: ha.V_terca, wf_m: ha.wf_m, cpe: -1.2, fonte: ha.fonte }, passos: ["Reação do apoio da terça no espigão = " + i(Va) + " kN; componente ao longo da água H = V·tgθ = " + i(Va * ca) + " kN; arrancamento líquido da faixa de aresta (cpe local −1,2, " + i(ha.wf_m, 2) + " m; EN 1991-1-4, Tab. 7.5, SECUNDÁRIA — a confirmar pelo RT) = " + i(ha.V_terca) + " kN; dimensionado para V = " + i(Ya) + " kN."].concat(Xa.passos) };
var Za = L.esf.T || { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 };
$.ligacoes.tercaEspigaoAxial = B(P, W, "terça × espigão (esforço axial da terça pelo estribo)", Math.max(0.05, Za.Nt, Za.Nc), Math.max(0.05, aa(Za, "Nt"), aa(Za, "Nc")), Math.max(0.05, Za.V, ha.V_terca), Math.max(0.05, aa(Za, "V"), ha.V_terca), K.T, { descricao: "Estribo de aço na ponta da terça (chapa interna t = 8 mm + pinos inox): transmite ao espigão o esforço axial N da terça (escora/tirante entre espigões opostos) sem contato de madeira." });
var _a = Math.max(ba.heel.V, 0.001), $a = K.E.b * 0.20, ab = P.alfaN(20), bb = T("longa").kmod, cb = Math.min(R.fc90k * bb / 1.4 * ab, 0.25 * R.fc0k * bb / 1.4 * ab), db = _a / $a / 1000, eb = db / cb;
$.apoios90.apoioEspigaoSela = { descricao: "Compressão ⊥ às fibras do frechal sob a sela do espigão (200 mm)", R_d: _a, area_cm2: $a * 1e4, sigma_c90_MPa: db, fc90d_MPa: cb, alphaN: ab, eta: eb, ok: eb <= 1 + 1e-9, passos: ["Sela do espigão sobre o frechal: σc,90 = " + i(_a) + " kN / " + i($a * 1e4, 0) + " cm² = " + i(db, 3) + " MPa ≤ fc90,d·αn = " + i(cb, 3) + " MPa → η = " + i(eb, 3) + " (NBR 7190-1:2022, 6.3.3)."] };
if (N && N.folgas) $.folgas = N.resumo;
$.verificacoes = Object.keys($.ligacoes).map(function (fb) { return { nome: fb, eta: $.ligacoes[fb].eta, ok: $.ligacoes[fb].ok !== false && $.ligacoes[fb].eta <= 1 + 1e-9 }; }).concat(Object.keys($.apoios90).map(function (fb) { return { nome: fb, eta: $.apoios90[fb].eta, ok: $.apoios90[fb].ok !== false && $.apoios90[fb].eta <= 1 + 1e-9 }; }));
$.eta = Math.max.apply(null, $.verificacoes.map(function (fb) { return fb.eta; })); $.ok = $.verificacoes.every(function (fb) { return fb.ok; });
$.passos = []; Object.keys($.ligacoes).forEach(function (fb) { if ($.ligacoes[fb].passos) $.passos = $.passos.concat($.ligacoes[fb].passos); }); Object.keys($.apoios90).forEach(function (fb) { $.passos = $.passos.concat($.apoios90[fb].passos); });
return $;
}
function G(J) {
var K = [], L = J.G, M = L.info, N = J.sec, O = J.aparo;
function P(S, T, U, V) { K.push({ regra: S, peca: T, mensagem: U, correcao: V }); }
var Q = {}; L.membros.forEach(function (S) { Q[S.id] = 1; });
L.membros.filter(function (S) { return S.g === "E"; }).forEach(function (S) { if (!(S.nos && S.nos.length)) P("espigao-sem-no", S.id, "Espigão sem nós de apoio das terças.", "Revisar a geometria (nH ≥ 2)."); });
if (O && O.folgas) O.folgas.forEach(function (S) { if (S.folga_mm < m * 1000 - 0.5) P("folga-construtiva", S.peca, "Folga de " + S.folga_mm.toFixed(1).replace(".", ",") + " mm contra " + S.contra + " (mínimo 10 mm).", "Aumentar o aparo da ponta."); });
if (!O || !O.folgas || !O.folgas.length) P("folga-nao-medida", "T3", "As folgas construtivas não foram medidas.", "Rodar o aparo (aparar).");
if (J.res && J.res.contrav && !J.res.contrav.ok) P("kbr", "contraventamento", "A rigidez K_br,1 (6.6.2) do contraventamento não atende — o comprimento de flambagem fora do plano não está provado.", "Engrossar as diagonais/pinos ou acrescentar contraventamento.");
if (J.res && J.res.cinta && J.res.cinta.N > 0 && J.lig && J.lig.ligacoes.cintaCanto && J.lig.ligacoes.cintaCanto.ok === false) P("cinta", "cinta do canto", "A cinta do canto não atende a tração do anel.", "Aumentar a chapa/pinos da cinta ou a seção do frechal.");
Object.keys((J.res && J.res.esbeltez) || {}).forEach(function (S) { if (J.res.esbeltez[S].lambdaMax > 140) P("esbeltez", S, "Esbeltez " + J.res.esbeltez[S].lambdaMax.toFixed(0) + " > 140 no grupo " + S + ".", "Engrossar a peça."); });
var R = {}; K.forEach(function (S) { R[S.regra] = (R[S.regra] || 0) + 1; });
return { achados: K, porRegra: R, ok: K.length === 0 };
}
function H(J, K, L) {
L = L || {};
var M = J.krBase != null ? J.krBase : (L.kr0 || 8000), N = null, O = [], P, Q, R, S = false;
for (R = 0; R < (L.voltasBase || 3); R++) {
J._krBase = N || M; P = d.dimensionar(J, R ? P.secoes : K, L); Q = d.base(J, P.resultado, P.secoes);
O.push({ krUsado: N ? j(N) : M, Ktheta: Q.Ktheta, porGrupo: Object.keys(Q.porGrupo).reduce(function (da, ea) { da[ea] = Q.porGrupo[ea].Ktheta; return da; }, {}) });
if (J.krBase != null) { S = true; break; }
var T = {}, U = true; Object.keys(Q.porGrupo).forEach(function (da) { var ea = N && N[da] != null ? N[da] : M, fa = Q.porGrupo[da].Ktheta; if (fa && Math.abs(fa - ea) / ea >= 0.12) U = false; T[da] = !fa ? ea : (Math.min(ea, fa) === ea ? 0.5 * (ea + fa) : fa); });
if (U) { S = true; break; } N = T;
}
var V = Q.grupoGov, W = N && N[V] != null ? N[V] : M, X = { auto: J.krBase == null, krBase: W, Ktheta: Q.Ktheta, convergiu: S, voltas: O, porGrupo: Object.keys(Q.porGrupo).reduce(function (da, ea) { da[ea] = { krBase: N && N[ea] != null ? N[ea] : M, Ktheta: Q.porGrupo[ea].Ktheta }; return da; }, {}) };
var Y = 0; while (Q.LG && Q.LG.ok === false && Y < 8) { var Z = false; ["P", "PO"].forEach(function (da) { if (d.crescer(J._pad3, P.secoes, da, P.resultado)) Z = true; }); if (!Z) break; Y++; J._krBase = N || M; P = d.dimensionar(J, P.secoes, L); Q = d.base(J, P.resultado, P.secoes); P.resultado.avisos.push("T3: base reprovada — pilar crescido para " + Math.round(P.secoes.P.b * 100) + " cm (volta " + Y + ")."); }
if (!S) P.resultado.avisos.push("N6/T3: a rigidez da base não convergiu em " + O.length + " voltas — conferir.");
J._krBase = null;
var _ = J._pad3, $ = c.geometria(_.params), aa = v($, P.secoes), ba = c.fonte(_.params, P.secoes, { classe: _.classe }, aa);
var ca = { secoes: P.secoes, resultado: P.resultado, historico: P.historico, semSolucao: P.semSolucao, pior: P.pior, ligacoes: Q.LG, rigidezBase: X, tipologia: "T3", aparo: { folgas: aa.folgas, resumo: aa.resumo } };
ca.fonte = { pecas: ba.pecas, volume_por_material_m3: c.volumePorMaterial(ba.pecas) };
ca.t3 = { params: _.params, info: { tesouraTipo: $.info.tesouraTipo, xs: $.info.xs, nH: $.info.nH, dz: $.info.dz, lp: $.info.lp, sc: $.info.sc, Hp: $.info.Hp, a: $.info.a, b: $.info.b, incl: $.info.incl, beiral: $.info.beiral, pX: $.info.pX, pZ: $.info.pZ, pir: $.info.pir, La: $.info.La },
membros: aa.membros.map(function (da) { return { id: da.id, g: da.g, agua: da.agua || null, tes: da.tes == null ? null : da.tes, p0: da.p0, p1: da.p1, eixo0: da.eixo0, eixo1: da.eixo1, nos: da.nos || [], bisel: da.bisel || null, canto: da.canto || null, plano: da.plano || null, ws: da.ws || null }; }), folgas: aa.folgas };
ca.ligacoesT3 = F(_, P.secoes, P.resultado, $, aa);
ca.auditoria = G({ G: $, sec: P.secoes, res: P.resultado, lig: ca.ligacoesT3, aparo: aa });
return ca;
}
var I = { chapaUnica: C, pontaFrechalCabe: D, noChapa: B, noChapaM: A, pinosMom: z, chapaNBR8800: y, chapaRd: x, caixa: r, distCaixas: u, distPtCaixa: s, aparar: v, ligacoes: F, auditar: G, projetar: H, howeAngulos: w };
if (typeof module !== "undefined" && module.exports) module.exports = I;
else a.MadT3Lig = I;
})(typeof window !== "undefined" ? window : this);
