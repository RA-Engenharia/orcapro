/*RA:09495fc886ac1773a94a95675b872df8:e65f51e171d79c3ae232b9fa2f884da5*/
(function (a) {
"use strict";
function b(A) { return typeof A === "number" && isFinite(A); }
function c(A, B) { if (A == null || A === "") return B; var C = Number(A); return isFinite(C) ? C : B; }
function d(A) { return Array.isArray(A) ? A : []; }
function e() { return a.InfSuperficie || (typeof require === "function" ? (function () { try { return require("./infsuperficie.js"); } catch (A) { return null; } })() : null); }
function f(A, B, C) {
var D = c(A && A.K, NaN), E = c(A && A.a, NaN), F = c(A && A.b, NaN), G = c(A && A.c, NaN);
if (!b(D) || !b(E) || !b(F) || !b(G) || !(B > 0) || !(C + F > 0)) return NaN;
return D * Math.pow(B, E) / Math.pow(C + F, G);
}
function g(A, B) {
var C = [];
if (!A || !b(c(A.K, NaN)) || !b(c(A.a, NaN)) || !b(c(A.b, NaN)) || !b(c(A.c, NaN))) C.push("pendente: informe a IDF da cidade com a fonte (K, a, b, c; ex.: Atlas Pluviometrico do SGB/CPRM, estudo local ou concessionaria).");
else if (!A.fonte || !String(A.fonte).trim()) C.push("Informar a FONTE da equacao IDF (cidade, autor, ano).");
if (!(c(B, 0) > 0)) C.push("pendente: informe o tempo de retorno (Tr) do projeto, em anos, com a fonte.");
return C;
}
function h(A) {
var B = 0, C = 0, D = 0, E = [], F = [], G = 0, H = 0;
d(A).forEach(function (I) {
var J = c(I.area, 0); if (!(J > 0)) return; B += J;
if (b(c(I.C, NaN))) { C += J * Number(I.C); G += J; } else E.push(I.id || I.nome);
if (b(c(I.CN, NaN))) { D += J * Number(I.CN); H += J; } else F.push(I.id || I.nome);
});
return { area: B, C: G > 0 && !E.length ? C / G : null, CN: H > 0 && !F.length ? D / H : null, faltaC: E, faltaCN: F };
}
var i = 5.5;
function j(A, B, C, D) {
if (!(A > 0 && B > 0 && C > 0 && D > 0)) return NaN;
return i * Math.pow(A * B, 0.8) / (Math.sqrt(C) * Math.pow(D, 0.4));
}
var k = { naoPavimentado: 0.4918, pavimentado: 0.6196 };
function l(A, B) { return (B === true ? k.pavimentado : (b(B) ? B : k.naoPavimentado)) * Math.sqrt(A * 100); }
function m(A, B, C) { var D = l(B, C); return D > 0 ? A / D / 60 : NaN; }
function n(A, B) { return B > 0 ? A / (60 * B) : NaN; }
function o(A, B) {
B = B || {}; var C = [], D = 0, E = [], F = [];
d(A).forEach(function (I, J) {
var K = NaN, L = "Segmento " + (J + 1) + " (" + I.tipo + ")";
if (I.tipo === "laminar") {
K = j(c(I.n, NaN), c(I.L, NaN), c(I.P2, NaN), c(I.S, NaN));
if (!b(K)) F.push(L + ": informar n (TR-55 tabela 3-1), comprimento, declividade e a chuva de 2 anos/24 h (P2).");
if (c(I.L, 0) > 91.44) E.push(L + ": comprimento laminar " + I.L + " m acima de 91,44 m (300 ft): a equacao 3-3 do TR-55 vale para menos de 300 ft; passar o excedente para escoamento concentrado.");
} else if (I.tipo === "concentrado") { K = m(c(I.L, NaN), c(I.S, NaN), b(c(I.k, NaN)) ? Number(I.k) : !!I.pav); if (!b(K)) F.push(L + ": informar comprimento e declividade."); }
else if (I.tipo === "canal") { K = n(c(I.L, NaN), c(I.V, NaN)); if (!b(K)) F.push(L + ": informar comprimento e velocidade."); }
else if (I.tipo === "fixo") { K = c(I.min, NaN); if (!b(K)) F.push(L + ": informar o tempo (min)."); }
if (b(K)) { C.push({ tipo: I.tipo, min: K }); D += K; }
});
var G = c(B.tcMin, null), H = D;
if (G != null && D < G) { E.push("tc calculado " + D.toFixed(2) + " min abaixo do minimo adotado (" + G + " min): usado o minimo."); H = G; }
return { tcMin: H, tcCalculado: D, partes: C, avisos: E, pendencias: F, metodo: "metodo das velocidades (TR-55 cap. 3; HEC-22 4.2.2.3)" };
}
function p(A, B) {
B = B || {}; var C = [], D = g(B.idf, B.Tr), E = c(A.areaHa, NaN), F = c(A.C, NaN), G = c(A.tc, NaN), H = c(B.areaMaxHa, null);
if (!(E > 0)) D.push("Bacia " + (A.id || "") + " sem area."); if (!b(F)) D.push("Bacia " + (A.id || "") + " sem coeficiente de escoamento C (padroes com fonte em js/infdrentabelas.js).");
if (!b(G)) D.push("Bacia " + (A.id || "") + " sem tempo de concentracao.");
if (D.length) return { ok: false, motivo: D[0], pendencias: D, avisos: C };
var I = c(B.tcMin, null); if (I != null && G < I) { C.push("Bacia " + (A.id || "") + ": tc " + G.toFixed(1) + " min abaixo do minimo adotado (" + I + " min): usado o minimo."); G = I; }
var J = f(B.idf, Number(B.Tr), G); if (!b(J)) return { ok: false, motivo: "IDF invalida para tc = " + G + " min.", pendencias: ["IDF invalida"], avisos: C };
if (H != null && E > H) C.push("Bacia " + (A.id || "") + ": " + E.toFixed(1) + " ha acima do limite do metodo racional (" + H + " ha, HEC-22 p. 25): use o hidrograma SCS/TR-55.");
var K = 1; if (B.distribuicao && E > 1) K = Math.pow(E, -0.15);
return { ok: true, Q: K * F * J * E / 360, i: J, tc: G, C: F, areaHa: E, n: K, avisos: C, pendencias: [], metodo: "racional: Q = C i A / 360" + (B.distribuicao ? " x coef. de distribuicao n = A^-0,15 (IPR-724 p. 297)" : "") };
}
function q(A) { return 25400 / A - 254; }
function r(A, B, C) { var D = q(B), E = (C == null ? 0.2 : C) * D; if (A <= E) return 0; return (A - E) * (A - E) / (A - E + D); }
function s(A, B, C, D) {
var E = B * 60 * 2 / 3, F = (D == null ? 484 : D) / 484;
var G = A * 1e6 * 1e-3, H = 0.75 * G / E * F;
var I = 2 * G / H, J = [], K, L = 0, M = 0;
for (K = 0; K <= I + 1e-9; K += C, L++) { var N = K <= E ? H * K / E : H * (I - K) / (I - E); J.push(Math.max(0, N)); M += Math.max(0, N) * C; }
if (!(M > 0)) return { u: [0], qp: H, tp: E, tb: I };
var O = G / M; J = J.map(function (P) { return P * O; });
return { u: J, qp: H, tp: E, tb: I, base: J.length };
}
function t(A, B, C) {
C = C || {}; var D = [], E = c(A.areaHa, NaN), F = c(A.CN, NaN), G = c(A.tc, NaN);
if (!(E > 0) || !(F > 0 && F <= 100) || !(G > 0)) return { ok: false, motivo: "Bacia sem area, CN ou tc.", avisos: D };
if (!B || !d(B.mmh).length || !(B.passoS > 0)) return { ok: false, motivo: "Chuva de projeto ausente.", avisos: D };
var H = B.passoS, I = E / 100, J = G * 60 * 2 / 3;
if (H > J / 3 + 1e-9) D.push("Passo da chuva (" + (H / 60).toFixed(1) + " min) maior que 1/3 do tempo de pico (" + (J / 60).toFixed(1) + " min): o pico do hidrograma fica amortecido; reduzir o passo.");
var K = 0, L = [0], M = [0], N, O = [];
for (N = 0; N < B.mmh.length; N++) { K += B.mmh[N] * H / 3600; L.push(K); M.push(r(K, F, C.lambda)); }
for (N = 0; N < B.mmh.length; N++) O.push(M[N + 1] - M[N]);
var P = s(I, G, H, C.prf), Q = O.length + P.u.length, R = new Array(Q), S;
for (N = 0; N < Q; N++) R[N] = 0;
for (N = 0; N < O.length; N++) { if (!(O[N] > 0)) continue; for (S = 0; S < P.u.length; S++) R[N + S] += O[N] * P.u[S]; }
var T = 0, U = 0, V = 0; for (N = 0; N < Q; N++) { V += R[N] * H; if (R[N] > T) { T = R[N]; U = N * H; } }
var W = []; for (N = 0; N < Q; N++) W.push(N * H);
return { ok: true, t: W, q: R, pico: T, tPico: U, volume: V, excessoMm: M[M.length - 1], chuvaMm: K, areaHa: E, CN: F, tc: G, tpMin: J / 60, picoUnitario: P.qp, avisos: D,
metodo: "SCS/TR-55: Q = (P - 0,2S)^2/(P + 0,8S), S = 25400/CN - 254 (TR-55 p. 2-1); HU triangular tp = 2/3 tc, base 8/3 tp, fator de pico 484 (HEC-22 p. 33-34)" };
}
function u(A, B) { return A <= (B == null ? 80 : B) ? "racional" : "scs"; }
function v(A, B) { var C = A[B[0]], D = A[B[1]], E = A[B[2]]; return Math.abs((D[0] - C[0]) * (E[1] - C[1]) - (D[1] - C[1]) * (E[0] - C[0])) / 2; }
function w(A, B, C) { var D = false, E, F; for (E = 0, F = A.length - 1; E < A.length; F = E++) if (((A[E][1] > C) !== (A[F][1] > C)) && (B < (A[F][0] - A[E][0]) * (C - A[E][1]) / (A[F][1] - A[E][1]) + A[E][0])) D = !D; return D; }
function x(A, B, C, D) {
var E = e(), F = [], G = { bacias: [], avisos: F };
if (!E || !A || !A.ok) { F.push("Sem superficie do terreno: desenhe as bacias ou informe as areas."); return G; }
var H = d(B).map(function (M) { var N = E.bacia(A, M.x, M.z); return { id: String(M.id), e: M, b: N, set: null }; });
H.forEach(function (M) { M.set = {}; M.b.triangulos.forEach(function (N) { M.set[N] = 1; }); M.n = M.b.triangulos.length; });
var I = H.slice().sort(function (M, N) { return M.n - N.n; }), J = {};
I.forEach(function (M) { M.b.triangulos.forEach(function (N) { if (J[N] == null) J[N] = M.id; }); });
var K = {}; H.forEach(function (M) { K[M.id] = { id: M.id, exutorio: M.b.exutorio, areaM2: 0, areaTotalM2: M.b.area, triangulos: [], usos: {}, montante: [], _cx: 0, _cz: 0 }; });
A.T.forEach(function (M, N) {
var O = J[N]; if (O == null) return; var P = K[O], Q = v(A.P, M), R = (A.P[M[0]][0] + A.P[M[1]][0] + A.P[M[2]][0]) / 3, S = (A.P[M[0]][1] + A.P[M[1]][1] + A.P[M[2]][1]) / 3;
P.areaM2 += Q; P.triangulos.push(N); P._cx += R * Q; P._cz += S * Q;
var T = null; d(C).forEach(function (V) { if (!T && d(V.poligono).length >= 3 && w(V.poligono, R, S)) T = V; });
var U = T ? (T.id || T.nome) : (D ? (D.id || "restante") : "sem-uso"); P.usos[U] = (P.usos[U] || 0) + Q;
});
I.forEach(function (M) { H.forEach(function (N) { if (N.id !== M.id && N.n < M.n && N.n > 0 && N.b.triangulos.every(function (O) { return M.set[O] === 1; })) K[M.id].montante.push(N.id); }); });
var L = {}; d(C).forEach(function (M) { L[M.id || M.nome] = M; }); if (D) L[D.id || "restante"] = D;
H.forEach(function (M) {
var N = K[M.id]; if (N.areaM2 > 0) { N.centro = [N._cx / N.areaM2, N._cz / N.areaM2]; } delete N._cx; delete N._cz;
var O = Object.keys(N.usos).map(function (Q) { var R = L[Q] || {}; return { id: Q, nome: R.nome || Q, area: N.usos[Q], C: R.C, CN: R.CN }; });
N.usos = O; var P = h(O); N.C = P.C; N.CN = P.CN;
if (P.faltaC.length) F.push("Bacia " + N.id + ": faltam C para " + P.faltaC.join(", ") + ".");
G.bacias.push(N);
});
G.areaTotalM2 = G.bacias.reduce(function (M, N) { return M + N.areaM2; }, 0);
return G;
}
function y(A, B) {
B = B || {}; var C = B.metodo && B.metodo !== "auto" ? B.metodo : u(c(A.areaHa, 0), B.areaMaxHa);
if (C === "racional") { var D = p(A, B); D.escolha = "racional" + (B.metodo && B.metodo !== "auto" ? " (escolhido)" : " (area <= " + (B.areaMaxHa == null ? 80 : B.areaMaxHa) + " ha)"); return D; }
var E = t(A, B.chuva, B.scs || {}); if (E.ok) { E.Q = E.pico; E.escolha = "SCS/TR-55 " + (B.metodo && B.metodo !== "auto" ? "(escolhido)" : "(area acima do limite do racional)"); } return E;
}
var z = { VERSAO: 1, intensidade: f, pendenciasChuva: g, ponderar: h, tLaminar: j, tConcentrado: m, velConcentrado: l, tTrecho: n, tempoConcentracao: o,
racional: p, scsS: q, scsQ: r, hidrogramaUnitario: s, hidrogramaSCS: t, metodoPara: u, baciasDaSuperficie: x, vazaoDaBacia: y, K_LAMINAR: i, K_CONC: k };
a.InfDren = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
