/*RA:5cc1467bac0b7ff43cbcdff5a3b86c79:05112035ac4fc0eced646eef7d5b5a9d*/
(function (a) {
"use strict";
function b(J, K) { K = K == null ? 0 : K; return (Math.round(J * Math.pow(10, K)) / Math.pow(10, K)).toFixed(K).replace(".", ","); }
function c(J) { return Math.round(J * 10) / 10; }
function d(J, K, L, M) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + c(J) + " " + c(K) + '" width="' + c(J) + '" height="' + c(K) + '" role="img" aria-label="' + M + '" style="max-width:100%;height:auto;background:#fff">' + L + "</svg>"; }
function e(J, K, L, M) { return '<text x="' + c(J) + '" y="' + c(K) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (M || ' text-anchor="middle"') + ">" + L + "</text>"; }
function f(J) { return b(J, J % 1 ? 1 : 0); }
function g(J) {
var K = J.a, L = J.b, M = J.p, N = J.e, O = J.n, P = J.h, Q = (O - 1) * M, R = K + Q + L, S = O * N, T;
var U = N / M, V = P / J.cos;
var W = [[0, P]];
if (K > 0) W.push([K, P]);
for (T = 0; T < O - 1; T++) { W.push([K + T * M, P + (T + 1) * N]); W.push([K + (T + 1) * M, P + (T + 1) * N]); }
W.push([K + Q, P + S]);
if (L > 0) W.push([R, P + S]);
var X = P - V;
var Y = [], Z = K + (0 - X) / U, _ = K + (S - X) / U;
if (K > 0) { Y.push([0, 0]); Y.push([Math.min(R, Z), 0]); } else Y.push([0, X]);
var $ = L > 0 && _ <= R - 10;
if ($) { Y.push([_, S]); Y.push([R, S]); } else Y.push([R, X + (R - K) * U]);
var aa = (J.apoio || 14) / 2, ba = Math.max(0, aa - J.cob);
return { cantoCima: $, meioApoio: aa, xi: -ba, xf: R + ba, L: R, L1: Q, H: S, topo: W, baixo: Y, contorno: W.concat(Y.slice().reverse()), y0: X, tg: U };
}
function h(J, K) {
var L = J.baixo, M;
for (M = 1; M < L.length; M++) if (K <= L[M][0] + 1e-9) return L[M - 1][1] + (L[M][1] - L[M - 1][1]) * (K - L[M - 1][0]) / ((L[M][0] - L[M - 1][0]) || 1);
return L[L.length - 1][1];
}
function i(J, K, L, M, N) {
var O = J.baixo, P, Q = [];
for (P = 1; P < O.length; P++) { var R = (O[P][1] - O[P - 1][1]) / ((O[P][0] - O[P - 1][0]) || 1); Q.push({ t: R, k: O[P - 1][1] - R * O[P - 1][0] + K / (Math.abs(R) < 1e-9 ? 1 : L) }); }
return O.map(function (S, T) {
var U = Q[Math.max(0, T - 1)], V = Q[Math.min(T, Q.length - 1)], W = T === 0 ? (M != null ? M : S[0] + 2) : (T === O.length - 1 ? (N != null ? N : S[0] - 2) : (Math.abs(U.t - V.t) < 1e-9 ? S[0] : (V.k - U.k) / (U.t - V.t)));
return [W, U.t * W + U.k];
});
}
function j(J, K) { return a[J] || (typeof require === "function" ? require(K) : null); }
function k(J, K) { var L = j("ConcViga", "./concviga.js"), M = L.ancoragemBasica(J, L.material(K.fck || 25), { aderencia: "boa" }); return Math.ceil(M.lb / 5 - 1e-9) * 5; }
function l(J, K, L, M) { var N = J.y0 + (M ? K.h - L : L) / K.cos; return { y: function (O) { return N + (O - K.a) * J.tg; }, x: function (O) { return K.a + (O - N) / J.tg; } }; }
var m = 10;
function n(J, K, L) {
var M = K.cob + L / 20, N = i(J, M, K.cos, J.xi, J.xf);
var O = l(J, K, M, false), P = l(J, K, M, true), Q = k(L, K), R = J.H + M, S = J.H + K.h - M - (K.negativa ? K.negativa.phi / 10 : 0), T = J.xf;
var U = Math.min(O.x(S), T), V = [U, O.y(U)], W = (U - O.x(R)) / K.cos, X = N.slice(0, N.length - 2).concat([V]);
if (!J.cantoCima) {
if (N[N.length - 1][1] > S && O.x(S) > N[N.length - 2][0]) { var Y = O.x(S); N[N.length - 1] = [Y, S]; if (T - Y >= 5) N.push([T, S]); }
return [N];
}
if (Q > W) {
var Z = Math.min(T, U + Math.max(m, Q - W)), _ = Q - W - (Z - U);
if (Z - U >= 5) X.push([Z, S]); else _ = Q - W;
if (_ > 0.5) {
var $ = Z - U >= 5 ? Math.min(Math.max(5, _), S - R) : 0;
if ($ > 1) X.push([X[X.length - 1][0], S - $]);
if (_ - $ > 0.5) X.falta = _ - $;
}
}
var aa = l(J, K, M + (K.negativa ? K.negativa.phi / 10 : 0), true);
var ba = Math.max(aa.x(R), K.a), ca = O.x(R) - ba, da = [[ba, R], [T, R]];
if (Q > ca) { var ea = Math.max(K.a, ba - Math.max(m, Q - ca) * K.cos), fa = Q - ca - (ba - ea) / K.cos; da.unshift([ea, aa.y(ea)]); if (fa > 0.5) da.falta = fa; }
return [X, da];
}
function o(J, K, L) {
var M = K.cob + L / 20, N = J.L / 4, O = l(J, K, M + (K.armadura ? K.armadura.phi / 10 : 0), false), P = l(J, K, M, true), Q = k(L, K), R = K.h - M, S = [], T = J.xf;
var U = K.h - 2 * M;
function V(ia) { if (U > 1.5) ia.unshift([ia[0][0], ia[0][1] - U]); return ia; }
function W(ia) { var ja = ia[ia.length - 1]; if (U > 1.5) ia.push([ja[0], ja[1] - U]); return ia; }
if (!(K.a > 0)) S.push(V([[J.xi, P.y(J.xi)], [N, P.y(N)]]));
else if (N <= P.x(R) - Q) S.push(V([[J.xi, R], [N, R]]));
else {
var X = P.x(R), Y = O.x(R), Z = [[J.xi, R], [Y, R]];
if (Q > Y - X) { var _ = Y + Math.max(m, Q - (Y - X)) * K.cos; Z.push([_, O.y(_)]); }
var $ = M + (K.armadura ? K.armadura.phi / 10 : 0), aa = Math.max(J.xi, P.x($)), ba = Math.max(N, X + Q * K.cos), ca = [[aa, P.y(aa)], [ba, P.y(ba)]], da = (X - aa) / K.cos;
if (Q > da && aa - J.xi >= 5) { var ea = Math.max(J.xi, aa - Math.max(m, Q - da)); ca.unshift([ea, $]); if (Q - da - (aa - ea) > 0.5) ca.falta = Q - da - (aa - ea); }
else if (Q > da) ca.falta = Q - da;
S.push(V(Z), ca);
}
var fa = J.H + K.h - M, ga = P.x(fa), ha = J.L - N;
if (ha < ga && ga - ha < 10) ha = ga - 10;
if (!(K.b > 0)) S.push(W([[ha, P.y(ha)], [T, P.y(T)]]));
else if (ga > J.xf - 5) S.push(W([[ha, P.y(ha)], [T, P.y(T)]]));
else if (ha >= ga) S.push(W([[ha, fa], [T, fa]]));
else S.push(W([[ha, P.y(ha)], [ga, fa], [T, fa]]));
return S;
}
function p(J, K) { return Math.sqrt(Math.pow(K[0] - J[0], 2) + Math.pow(K[1] - J[1], 2)); }
function q(J) { var K = [J[0]], L; for (L = 1; L < J.length; L++) if (p(K[K.length - 1], J[L]) >= 1.5 || (L === J.length - 1 && K.length === 1)) K.push(J[L]); return K; }
function r(J) { var K = 0, L; for (L = 1; L < J.length; L++) K += p(J[L - 1], J[L]); return K; }
function s(J, K) {
var L = r(J), M = Math.max(2, Math.ceil(L / K - 1e-9) + 1), N = [], O, P, Q;
for (O = 0; O < M; O++) {
var R = L * O / (M - 1); Q = 0;
for (P = 1; P < J.length; P++) { var S = p(J[P - 1], J[P]); if (Q + S >= R - 1e-9 || P === J.length - 1) { var T = S ? (R - Q) / S : 0; N.push([J[P - 1][0] + T * (J[P][0] - J[P - 1][0]), J[P - 1][1] + T * (J[P][1] - J[P - 1][1])]); break; } Q += S; }
}
return N;
}
function t(J, K, L) { return Math.max(2, Math.ceil((J - 2 * K) / L - 1e-9) + 1); }
function u(J, K, L, M, N) {
var O = l(J, K, L, true), P = K.h - L, Q = J.H + K.h - L;
function R(V) { var W = O.y(V); if (K.a > 0) W = Math.max(W, P); if (K.b > 0) W = Math.min(W, Q); return W; }
var S = [M], T = O.x(P), U = O.x(Q);
if (K.a > 0 && T > M && T < N) S.push(T);
if (K.b > 0 && U > M && U < N) S.push(U);
S.push(N);
return S.map(function (V) { return [V, R(V)]; });
}
function v(J) {
var K = J && J.armadura; if (!K) return null;
var L = j("ConcDetalhe", "./concdetalhe.js"), M = [], N = [], O = {}, P = J.cob;
function Q(ta, ua, va, wa, xa, ya) {
var za = q(xa), Aa = [], Ba, Ca = 0;
for (Ba = 1; Ba < za.length; Ba++) { var Da = Math.max(1, Math.round(p(za[Ba - 1], za[Ba]))); Aa.push(Da); Ca += Da; }
var Ea = L.criarPos(M, { elemento: "Escada", tipo: "escada", nome: ta, phi: va, qtd: wa, comprimentoCm: Ca });
Ea.onde = ua; Ea.forma = za; Ea.cotas = Aa; var Fa; for (Fa in ya || {}) Ea[Fa] = ya[Fa];
O[va] = k(va, J);
if (xa.falta) N.push(Ea.id + ": faltam " + b(xa.falta, 0) + " cm de ancoragem (lb = " + b(k(va, J), 0) + " cm) dentro da escada: levar a barra para dentro da viga ou parede do apoio.");
return Ea;
}
var R = "por escada (um lance)", S = [], T = 0, U = 0;
if (J.tipo === "longitudinal") {
var V = g(J), W = J.largura, X = t(W, P, K.s), Y = n(V, J, K.phi);
Y.forEach(function (ta, ua) { Q(ua ? "embaixo, patamar de cima" : (V.cantoCima ? "embaixo, lance" : "embaixo, corrida"), "baixo", K.phi, X, ta, { s: K.s }); });
var Z = J.negativa, _ = [];
if (Z) {
var $ = t(W, P, Z.s); _ = o(V, J, Z.phi);
_.forEach(function (ta, ua) { Q(ua === _.length - 1 ? "em cima, apoio de cima" : (_.length === 2 ? "em cima, apoio de baixo" : (ua ? "em cima, apoio de baixo (lance)" : "em cima, apoio de baixo (patamar)")), "cima", Z.phi, $, ta, { s: Z.s }); });
}
var aa = J.distribuicao;
if (aa) {
var ba = s(i(V, P + K.phi / 10 + aa.phi / 20, J.cos), aa.s), ca = [];
if (Z) { var da = P + Z.phi / 10 + aa.phi / 20, ea = V.L / 4; ca = s(u(V, J, da, 4, ea), aa.s).concat(s(u(V, J, da, V.L - ea, V.L - 4), aa.s)); }
var fa = Math.floor(W - 2 * P);
Q("distribuição (atravessada)", "distribuicao", aa.phi, ba.length + ca.length, [[0, 0], [fa, 0]], { s: aa.s, pontos: ba.concat(ca), nBaixo: ba.length, nCima: ca.length });
}
var ga = 0, ha = V.contorno, ia; for (ia = 0; ia < ha.length; ia++) { var ja = ha[ia], ka = ha[(ia + 1) % ha.length]; ga += ja[0] * ka[1] - ka[0] * ja[1]; }
ga = Math.abs(ga) / 2; T = ga * W / 1e6; U = (r(V.baixo) * W + J.n * J.e * W + 2 * ga) / 1e4;
} else if (J.tipo === "transversal") {
R = "por metro de escada (medido na rampa)";
var la = Math.round(J.L), ma = Math.ceil(100 / K.s - 1e-9), na = J.distribuicao;
Q("embaixo, na largura", "baixo", K.phi, ma, [[-Math.max(0, (J.apoio || 14) / 2 - P), 0], [la + Math.max(0, (J.apoio || 14) / 2 - P), 0]], { s: K.s });
if (na) Q("distribuição (ao longo da escada)", "distribuicao", na.phi, t(la, P, na.s), [[0, 0], [100, 0]], { s: na.s });
T = (J.h + J.e * J.cos / 2) * 100 * la / 1e6;
} else {
R = "por degrau";
var oa = k(K.phi, J), pa = Math.round(J.L - P), qa = Math.max(0, J.h - 2 * P - K.phi / 10);
Q("em cima do degrau, em balanço", "cima", K.phi, K.n, qa >= m / 2 ? [[-oa, 0], [pa, 0], [pa, -qa]] : [[-oa, 0], [pa, 0]], { lbNoApoio: oa });
N.push("Cada barra entra " + b(oa, 0) + " cm retos dentro da viga ou parede; se o apoio for mais estreito, dobrar a ponta para baixo e completar os " + b(oa, 0) + " cm.");
T = J.p * J.h * J.L / 1e6;
}
var ra = L.tabelaAco(M), sa = [];
M.forEach(function (ta) { if (sa.indexOf(ta.phi) < 0) sa.push(ta.phi); });
S.push(["Quantidades", R], ["Concreto", b(T, 2) + " m³"]);
if (U) S.push(["Fôrma (fundo, espelhos e lados)", b(U, 1) + " m²"]);
S.push(["Aço sem perdas / com " + b(ra.perda * 100, 0) + " % de perdas", b(ra.totalKg, 1) + " / " + b(ra.totalKgComPerda, 1) + " kg"],
["Taxa de aço", b(T ? ra.totalKg / T : 0, 0) + " kg/m³"],
["Bitolas na obra", sa.sort(function (ta, ua) { return ta - ua; }).map(function (ta) { return "Ø" + f(ta); }).join(" e ") + " (CA-50)"],
[J.tipo === "longitudinal" ? "Ancoragem lb (reta, depois do cruzamento)" : "Ancoragem lb (reta)", sa.map(function (ta) { return "Ø" + f(ta) + ": " + b(k(ta, J), 0) + " cm"; }).join(" · ")]);
if (J.entraNoApoio) S.push(["Barras de baixo dentro do apoio, desde a face", "pelo menos " + b(J.entraNoApoio, 0) + " cm (há " + b(J.apoio - P, 0) + " cm no apoio de " + b(J.apoio, 0) + ")"]);
return { posicoes: M, tabela: ra, quantitativos: S, avisos: N, unidade: R, lb: O, anguloGraus: Math.acos(J.cos) * 180 / Math.PI };
}
function w(J) { return J.id + " — " + J.qtd + " Ø" + f(J.phi) + (J.s ? " c/ " + b(J.s, 1) : "") + " — C = " + b(J.comprimentoCm, 0); }
function x(J, K, L, M) { return '<circle cx="' + c(J) + '" cy="' + c(K) + '" r="10" fill="#fff" stroke="' + M + '" stroke-width="1.4"/>' + e(J, K + 3.6, L, ' text-anchor="middle" font-weight="bold"'); }
function y(J, K, L, M, N) {
var O = Math.abs(J - L) < 0.5, P = '<path d="M' + c(J) + " " + c(K) + " L" + c(L) + " " + c(M) + '" stroke="#5b6773" stroke-width="0.8" fill="none"/>';
[[J, K], [L, M]].forEach(function (S) { P += '<path d="M' + c(S[0] - 3) + " " + c(S[1] + 3) + " l6 -6" + '" stroke="#5b6773" stroke-width="1" fill="none"/>'; });
var Q = (J + L) / 2, R = (K + M) / 2;
return P + (O ? '<text transform="translate(' + c(Q - 5) + " " + c(R) + ') rotate(-90)" font-family="Arial, sans-serif" font-size="11" fill="#1d2733" text-anchor="middle">' + N + "</text>" : e(Q, R - 4, N));
}
function z(J) { return J.onde === "baixo" ? "#c0392b" : (J.onde === "cima" ? "#1b4f8a" : "#2e7d32"); }
function A(J, K) { return '<polygon points="' + K(J.contorno) + '" fill="#e3e8ee" stroke="#1d2733" stroke-width="1.2"/>'; }
function B(J) {
var K = g(J), L = v(J), M = Math.min(820 / K.L, 480 / (K.H + J.h)), N = 66, O = 86, P = 50;
var Q = K.L * M + N + O, R = (K.H + J.h) * M, S = L ? L.posicoes : [], T = P + R + 78 + S.length * 16 + 22;
function U(ba) { return N + ba * M; }
function V(ba) { return P + (K.H + J.h - ba) * M; }
function W(ba) { return ba.map(function (ca) { return c(U(ca[0])) + "," + c(V(ca[1])); }).join(" "); }
var X = A(K, W);
[[0, K.baixo[0][1]], [K.L, K.baixo[K.baixo.length - 1][1]]].forEach(function (ba) { var ca = K.meioApoio; X = '<rect x="' + c(U(ba[0] - ca)) + '" y="' + c(V(ba[0] ? K.H + J.h : (J.a > 0 ? J.h : ba[1] + J.h / J.cos))) + '" width="' + c(2 * ca * M) + '" height="' + c(((ba[0] ? K.H + J.h : (J.a > 0 ? J.h : ba[1] + J.h / J.cos)) - ba[1] + 16) * M) + '" fill="#b9c3ce" stroke="#1d2733" stroke-width="0.8"/>' + X; });
var Y = [];
(L ? L.posicoes : []).forEach(function (ba) {
var ca = z(ba);
if (ba.onde === "distribuicao") {
ba.pontos.forEach(function (na) { X += '<circle cx="' + c(U(na[0])) + '" cy="' + c(V(na[1])) + '" r="2.6" fill="' + ca + '"/>'; });
var da = ba.pontos[Math.floor(ba.nBaixo / 2)]; Y.push({ de: [U(da[0]), V(da[1])], x: U(da[0]) + 16, y: V(da[1]) + 46, id: ba.id, cor: ca });
return;
}
X += '<polyline fill="none" stroke="' + ca + '" stroke-width="2.2" stroke-linejoin="round" points="' + W(ba.forma) + '"/>';
var ea, fa = 1, ga = 0; for (ea = 1; ea < ba.forma.length; ea++) { var ha = p(ba.forma[ea - 1], ba.forma[ea]); if (ha > ga) { ga = ha; fa = ea; } }
var ia = ba.forma[fa - 1], ja = ba.forma[fa], ka = ba.onde === "baixo" ? 0.62 : 0.5, la = ia[0] + (ja[0] - ia[0]) * ka, ma = ia[1] + (ja[1] - ia[1]) * ka;
Y.push({ de: [U(la), V(ma)], x: U(la) + (ba.onde === "baixo" ? 14 : -10), y: V(ma) + (ba.onde === "baixo" ? 34 : -32), id: ba.id, cor: ca });
});
Y.sort(function (ba, ca) { return ba.x - ca.x; });
Y.forEach(function (ba, ca) {
var da; for (da = 0; da < ca; da++) if (Math.abs(Y[da].x - ba.x) < 24 && Math.abs(Y[da].y - ba.y) < 22) ba.x = Y[da].x + 25;
X += '<path d="M' + c(ba.de[0]) + " " + c(ba.de[1]) + " L" + c(ba.x) + " " + c(ba.y) + '" stroke="' + ba.cor + '" stroke-width="0.8" fill="none"/>' + x(ba.x, ba.y, ba.id, ba.cor);
});
var Z = V(0) + 46, _ = [0]; if (J.a > 0) _.push(J.a); if (J.b > 0) _.push(J.a + K.L1); _.push(K.L);
var $; for ($ = 1; $ < _.length; $++) X += y(U(_[$ - 1]), Z, U(_[$]), Z, b(_[$] - _[$ - 1], 0));
if (_.length > 2) X += y(U(0), Z + 20, U(K.L), Z + 20, b(K.L, 0) + " (eixo a eixo dos apoios)");
X += y(U(K.L + K.meioApoio) + 24, V(K.H + J.h), U(K.L + K.meioApoio) + 24, V(J.h), b(K.H, 0) + " (" + J.n + " × " + b(J.e, 1) + ")");
X += y(U(-K.meioApoio) - 14, V(J.h), U(-K.meioApoio) - 14, V(0), "h " + b(J.h, 0));
X += e(N, 20, "Espelho " + b(J.e, 1) + " × piso " + b(J.p, 1) + " cm · largura " + b(J.largura, 0) + " cm · cobrimento " + b(J.cob, 1) + " cm · dobras no ângulo da escada, " + b(L ? L.anguloGraus : Math.acos(J.cos) * 180 / Math.PI, 0) + "°", ' text-anchor="start"');
var aa = Z + (_.length > 2 ? 42 : 24);
S.forEach(function (ba) { X += '<rect x="' + N + '" y="' + c(aa - 9) + '" width="10" height="10" fill="' + z(ba) + '"/>' + e(N + 16, aa, w(ba) + " cm · " + ba.nome, ' text-anchor="start"'); aa += 16; });
return d(Q, Math.max(T, aa + 6), X, "Corte da escada");
}
function C(J, K, L) {
var M, N = null, O = 0, P = r(J);
for (M = 1; M < J.length; M++) {
var Q = J[M - 1], R = J[M], S = p(Q, R), T = S ? Math.max(0, Math.min(1, ((K[0] - Q[0]) * (R[0] - Q[0]) + (K[1] - Q[1]) * (R[1] - Q[1])) / (S * S))) : 0;
var U = p(K, [Q[0] + T * (R[0] - Q[0]), Q[1] + T * (R[1] - Q[1])]);
if (!N || U < N.e) N = { e: U, s: O + T * S };
O += S;
}
if (!N || N.e > 6) return null;
var V = N.s > P / 2 ? N.s + L : N.s - L; if (V < -1 || V > P + 1) return null;
V = Math.max(0, Math.min(P, V)); O = 0;
for (M = 1; M < J.length; M++) {
var W = J[M - 1], X = J[M], Y = p(W, X);
if (O + Y >= V - 1e-9 || M === J.length - 1) { var Z = Y ? (V - O) / Y : 0, _ = (X[0] - W[0]) / (Y || 1), $ = (X[1] - W[1]) / (Y || 1); return { p: [W[0] + Z * (X[0] - W[0]), W[1] + Z * (X[1] - W[1])], n: $ > 0 || ($ === 0 && _ < 0) ? [-$, _] : [$, -_] }; }
O += Y;
}
return null;
}
function D(J) {
var K = g(J), L = v(J); if (!L) return null;
var M = J.cob + J.armadura.phi / 20, N = [];
var O = l(K, J, M, false);
if (K.cantoCima) N.push({ titulo: "Lance com o patamar de cima: barras de baixo cruzadas", x: O.x(K.H + M), y: K.H + M, onde: "baixo", phi: J.armadura.phi });
if (J.a > 0 && J.negativa) {
var P = J.cob + J.negativa.phi / 20, Q = l(K, J, P, true).x(J.h - P);
if (K.L / 4 > Q - k(J.negativa.phi, J)) N.push({ titulo: "Patamar de baixo com o lance: barras de cima cruzadas", x: Q, y: J.h - P, onde: "cima", phi: J.negativa.phi });
}
if (!N.length) return null;
var R = 400, S = 300, T = "";
N.forEach(function (U, V) {
var W = L.lb[U.phi] || k(U.phi, J), X = Math.max(100, 2.4 * W), Y = R / X, Z = S / Y;
var _ = U.x - X / 2, $ = U.y + Z / 2, aa = 10 + V * (R + 20);
function ba(fa) { return c((fa - _) * Y); }
function ca(fa) { return c(($ - fa) * Y); }
function da(fa) { return fa.map(function (ga) { return ba(ga[0]) + "," + ca(ga[1]); }).join(" "); }
var ea = A(K, da);
L.posicoes.forEach(function (fa) {
if (fa.onde === "distribuicao") fa.pontos.forEach(function (ga) { ea += '<circle cx="' + ba(ga[0]) + '" cy="' + ca(ga[1]) + '" r="3.2" fill="#2e7d32"/>'; });
else ea += '<polyline fill="none" stroke="' + z(fa) + '" stroke-width="2.6" stroke-linejoin="round" points="' + da(fa.forma) + '"/>';
});
L.posicoes.forEach(function (fa) {
if (fa.onde !== U.onde) return;
var ga = C(fa.forma, [U.x, U.y], W); if (ga) ea += '<path d="M' + ba(ga.p[0] - ga.n[0] * 6 / Y) + " " + ca(ga.p[1] - ga.n[1] * 6 / Y) + " L" + ba(ga.p[0] + ga.n[0] * 6 / Y) + " " + ca(ga.p[1] + ga.n[1] * 6 / Y) + '" stroke="#1d2733" stroke-width="1.6"/>' + e(+ba(ga.p[0]) + ga.n[0] * 16, +ca(ga.p[1]) - ga.n[1] * 16 + 4, "lb " + b(W, 0));
});
ea += '<circle cx="' + ba(U.x) + '" cy="' + ca(U.y) + '" r="7" fill="none" stroke="#1d2733" stroke-width="1.2" stroke-dasharray="3 2"/>';
T += '<svg x="' + aa + '" y="30" width="' + R + '" height="' + S + '" viewBox="0 0 ' + R + " " + S + '">' + ea +
e(R / 2, S - 26, "No círculo as duas se cruzam: cada uma segue reta") + e(R / 2, S - 11, "pelo menos lb = " + b(W, 0) + " cm além dele (Ø" + f(U.phi) + ")") + "</svg>";
T += '<rect x="' + aa + '" y="30" width="' + R + '" height="' + S + '" fill="none" stroke="#c5cdd6"/>' + e(aa + R / 2, 20, U.titulo, ' text-anchor="middle" font-weight="bold"');
});
return d(20 + N.length * (R + 20) - 20, S + 40, T, "Encontros do lance com os patamares");
}
function E(J) {
var K = v(J); if (!K) return null;
var L = 0; K.posicoes.forEach(function (R) { var S = R.forma.map(function (T) { return T[0]; }); L = Math.max(L, Math.max.apply(null, S) - Math.min.apply(null, S)); });
var M = Math.min(2.2, 560 / (L || 1)), N = 40, O = 560 + 2 * N + 60, P = 10, Q = "";
K.posicoes.forEach(function (R) {
var S = R.forma.map(function (ha) { return ha[0]; }), T = R.forma.map(function (ha) { return ha[1]; });
var U = Math.min.apply(null, S), V = Math.max.apply(null, T), W = Math.min.apply(null, T), X = Math.max(10, (V - W) * M);
P += 16; Q += x(16, P - 4, R.id, z(R)) + e(32, P, R.qtd + " Ø" + f(R.phi) + " mm " + R.aco + " · C = " + b(R.comprimentoCm, 0) + " cm cada · " + R.nome, ' text-anchor="start" font-weight="bold"');
P += 26;
var Y = R.forma.map(function (ha) { return [N + (ha[0] - U) * M, P + (V - ha[1]) * M]; });
Q += '<polyline fill="none" stroke="' + z(R) + '" stroke-width="2.6" stroke-linejoin="round" points="' + Y.map(function (ha) { return c(ha[0]) + "," + c(ha[1]); }).join(" ") + '"/>';
var Z; for (Z = 1; Z < Y.length; Z++) {
var _ = Y[Z - 1], $ = Y[Z], aa = (_[0] + $[0]) / 2, ba = (_[1] + $[1]) / 2, ca = $[0] - _[0], da = $[1] - _[1], ea = Math.sqrt(ca * ca + da * da) || 1;
if (Math.abs(ca) < 1) Q += e(aa + (Z === 1 ? -5 : 5), ba + 4, b(R.cotas[Z - 1], 0), Z === 1 ? ' text-anchor="end"' : ' text-anchor="start"');
else { var fa = da / ea, ga = -ca / ea; if (ga > 0) { fa = -fa; ga = -ga; } Q += e(aa + fa * 10, ba + ga * 10, b(R.cotas[Z - 1], 0)); }
}
P += X + 14;
Q += '<line x1="4" y1="' + c(P) + '" x2="' + c(O - 4) + '" y2="' + c(P) + '" stroke="#dde2e8"/>'; P += 4;
});
Q += e(8, P + 14, "Medidas em cm, no eixo da barra. Pino de dobramento: 5 vezes a bitola.", ' text-anchor="start"'); P += 22;
return d(O, P, Q, "Ferros dobrados, um por um");
}
function F(J) {
var K = J.tipo === "degraus", L = J.L, M = J.h, N = 420 / L, O = 50, P = 420 + 2 * O, Q = 50, R = Math.max(14, M * N), S = Q + R + 80;
var T = '<rect x="' + O + '" y="' + Q + '" width="420" height="' + c(R) + '" fill="#dbe2ea" stroke="#1d2733"/>';
T += '<rect x="' + (O - 18) + '" y="' + (Q - 14) + '" width="18" height="' + c(R + 40) + '" fill="#8b97a6"/>';
if (!K) T += '<rect x="' + (O + 420) + '" y="' + (Q - 14) + '" width="18" height="' + c(R + 40) + '" fill="#8b97a6"/>';
var U = J.armadura, V = K ? Q + R * J.cob / M : Q + R - R * J.cob / M;
if (U) T += '<line x1="' + (O - (K ? 16 : 6)) + '" y1="' + c(V) + '" x2="' + (O + 420 + (K ? -6 : 6)) + '" y2="' + c(V) + '" stroke="#c0392b" stroke-width="2.5"/>' +
e(O + 210, K ? Q - 8 : Q + R + 18, K ? U.n + " Ø" + f(U.phi) + " em cima, em cada degrau" : "Ø" + f(U.phi) + " c/ " + b(U.s, 1) + " (embaixo, na largura)");
if (K) T += '<line x1="' + (O + 420) + '" y1="10" x2="' + (O + 420) + '" y2="' + (Q - 4) + '" stroke="#1d2733"/><polygon points="' + (O + 420) + "," + Q + " " + (O + 415) + "," + (Q - 10) + " " + (O + 425) + "," + (Q - 10) + '" fill="#1d2733"/>' + e(O + 410, 20, "2,5 kN", ' text-anchor="end"');
T += e(O + 210, S - 30, (K ? "Balanço " : "Vão ") + b(L / 100, 2) + " m · " + (K ? "degrau " + b(J.p, 0) + " × " + b(M, 0) + " cm" : "laje " + b(M, 0) + " cm"));
if (J.distribuicao) T += e(O + 210, S - 12, "Distribuição (ao longo da escada): Ø" + f(J.distribuicao.phi) + " c/ " + b(J.distribuicao.s, 1));
return d(P, S, T, K ? "Degrau em balanço" : "Corte na largura");
}
function G(J) {
var K = J.L / 100, L = [], M, N = 60, O = J.M, P = J.tipo === "degraus";
var Q = 520, R = 190, S = 40, T = (Q - 2 * S) / K, U = 110 / (O || 1);
for (M = 0; M <= N; M++) {
var V = K * M / N, W;
if (P) W = O * Math.pow((K - V) / K, J.ponta ? 1 : 2);
else if (J.tipo === "transversal") W = 4 * O * V * (K - V) / (K * K);
else {
var X = 0, Y = 0; J.trechos.forEach(function ($) { var aa = 1.4 * $.p * ($.x1 - $.x0); Y += aa; X += aa * (K - ($.x0 + $.x1) / 2) / K; });
W = X * V; J.trechos.forEach(function ($) { var aa = Math.min($.x1, V) - $.x0; if (aa > 0) W -= 1.4 * $.p * aa * (V - $.x0 - aa / 2); });
}
L.push(c(S + V * T) + "," + c(40 + (P ? -W : W) * U + (P ? 110 : 0)));
}
var Z = P ? 150 : 40;
var _ = '<polygon points="' + S + "," + Z + " " + L.join(" ") + " " + (Q - S) + "," + Z + '" fill="#cfe0f3" stroke="#1b4f8a"/><line x1="' + S + '" y1="' + Z + '" x2="' + (Q - S) + '" y2="' + Z + '" stroke="#1d2733"/>';
_ += e(Q / 2, 20, "Momento de cálculo: máximo " + b(O, 2) + (P ? " kN·m por degrau" : " kN·m por metro"));
return d(Q, R, _, "Momento fletor");
}
function H(J) {
var K = [J.tipo === "longitudinal" ? { titulo: "Corte com as barras", svg: B(J) } : { titulo: J.tipo === "degraus" ? "Degrau engastado" : "Corte na largura", svg: F(J) }];
var L = E(J); if (L) K.push({ titulo: "Ferros dobrados, um por um", svg: L });
var M = J.tipo === "longitudinal" ? D(J) : null; if (M) K.push({ titulo: "Dobras nos encontros (contra a trinca)", svg: M });
K.push({ titulo: "Diagrama de momento", svg: G(J) });
return K;
}
var I = { geometria: g, yBaixo: h, barraBaixo: i, barrasBaixo: n, barrasCima: o, detalhar: v, ancora: k, ferros: E, encontros: D, figuras: H, corteLongitudinal: B, corteLargura: F, momento: G };
a.ConcEscadaDesenho = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
