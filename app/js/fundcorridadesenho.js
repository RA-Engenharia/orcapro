/*RA:6035ba64fb0f7a455f6c09c475f0aaac:a23835d7802b0f2a9ac223c35e83542a*/
(function (a) {
"use strict";
function b(y, z) { z = z == null ? 0 : z; return (Math.round(y * Math.pow(10, z)) / Math.pow(10, z)).toFixed(z).replace(".", ","); }
function c(y) { return Math.round(y * 10) / 10; }
var d = "#5f6b78", e = "#c0392b", f = "#e9ecef", g = "#1b4f8a";
function h(y, z, A, B, C, D, E) { return '<line x1="' + c(y) + '" y1="' + c(z) + '" x2="' + c(A) + '" y2="' + c(B) + '" stroke="' + C + '" stroke-width="' + (D || 1) + '"' + (E || "") + "/>"; }
function i(y, z, A, B) { return '<text x="' + c(y) + '" y="' + c(z) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (B || ' text-anchor="middle"') + ">" + A + "</text>"; }
function j(y, z, A, B) { return '<polygon points="' + y.map(function (C) { return c(C[0]) + "," + c(C[1]); }).join(" ") + '" fill="' + z + '" stroke="' + A + '" stroke-width="' + (B || 1) + '"/>'; }
function k(y, z, A, B, C) { return '<circle cx="' + c(y) + '" cy="' + c(z) + '" r="' + c(A) + '" fill="' + B + '" stroke="' + C + '" stroke-width="1"/>'; }
function l(y, z, A, B) { return h(y, A, z, A, d) + h(y, A - 4, y, A + 4, d) + h(z, A - 4, z, A + 4, d) + i((y + z) / 2, A - 4, B); }
function m(y, z, A, B) { return h(A, y, A, z, d) + h(A - 4, y, A + 4, y, d) + h(A - 4, z, A + 4, z, d) + '<text transform="translate(' + c(A - 4) + "," + c((y + z) / 2) + ') rotate(-90)" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#1d2733">' + B + "</text>"; }
function n(y, z, A, B) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + c(y) + " " + c(z) + '" width="' + c(y) + '" height="' + c(z) + '" role="img" aria-label="' + B + '" style="max-width:100%;height:auto;background:#fff">' + A + "</svg>"; }
function o(y) { return y.barras || y.copias.map(function (z) { return y.pontos.map(function (A) { return [A[0] + z[0], A[1] + z[1], A[2] + z[2]]; }); }); }
function p(y, z, A, B, C, D, E) { return j([[y, z], [y + A, z], [y + A, z + B], [y, z + B]], C, D || "#1d2733", E || 1.2); }
function q(y) {
var z = y.dims, A = 380 / Math.max(z.A, 2 * z.h), B = z.A * A + 120, C = 30 + (z.h + 45) * A, D = 60;
function E(M, N) { return [D + M * A, C - N * A]; }
var F = z.A / 2 - z.ap / 2 - 3, G = j([E(0, 0), E(z.A, 0), E(z.A, z.h0), E(z.A - F, z.h), E(F, z.h), E(0, z.h0)], f, "#1d2733", 1.4);
G += j([E(z.A / 2 - z.ap / 2, z.h), E(z.A / 2 + z.ap / 2, z.h), E(z.A / 2 + z.ap / 2, z.h + 45), E(z.A / 2 - z.ap / 2, z.h + 45)], "#dfe3e8", d);
var H = z.cob + 0.6, I, J = Math.max(2, Math.floor((z.A - 2 * z.cob) / y.dist.s) + 1), K = z.h0 - 6;
G += '<polyline points="' + [E(z.cob, K), E(z.cob, H), E(z.A - z.cob, H), E(z.A - z.cob, K)].map(function (M) { return c(M[0]) + "," + c(M[1]); }).join(" ") + '" fill="none" stroke="' + e + '" stroke-width="2"/>';
for (I = 0; I < J; I++) { var L = E(z.cob + 1 + I * (z.A - 2 * z.cob - 2) / (J - 1), H + 1.4); G += k(L[0], L[1], 2.2, e, e); }
G += i(D + z.A * A / 2, E(0, z.h + 45)[1] - 6, "parede " + b(z.ap) + " cm");
G += l(E(0, 0)[0], E(z.A, 0)[0], C + 22, "A = " + b(z.A));
G += m(E(0, z.h)[1], E(0, 0)[1], 30, "h = " + b(z.h));
G += m(E(0, z.h0)[1], E(0, 0)[1], B - 30, "h0 = " + b(z.h0));
G += i(D + z.A * A / 2, C + 40, "CORTE — principal φ" + b(y.barras.phi, 1) + " c/" + b(y.barras.s) + " · distribuição φ" + b(y.dist.phi, 1) + " c/" + b(y.dist.s));
return n(B, C + 52, G, "Corte da sapata corrida");
}
function r(y) {
var z = y.dims, A = y.sapata2 && y.sapata2.ok ? y.sapata2.dims : null, B = z.z + z.bp1 / 2 + z.f + (A ? A.A / 2 : 60);
var C = Math.max(z.A1, A ? A.B : 100), D = Math.min(560 / B, 330 / C), E = 40 + (z.bp1 / 2 + z.f) * D, F = 30 + C * D / 2;
function G(K) { return E + K * D; } function H(K) { return F + K * D; }
var I = -z.bp1 / 2 - z.f, J = "";
J += h(G(I), 8, G(I), 40 + C * D, "#b3261e", 1.4, ' stroke-dasharray="9 4 2 4"') + i(G(I) + 4, 16, "divisa", ' text-anchor="start"');
J += p(G(I), H(-z.A1 / 2), z.B1 * D, z.A1 * D, f);
if (A) J += p(G(z.z - A.A / 2), H(-A.B / 2), A.A * D, A.B * D, f);
J += p(G(I), H(-z.bw / 2), (z.z - I) * D, z.bw * D, "rgba(27,79,138,0.14)", "#1b4f8a");
J += p(G(-z.bp1 / 2), H(-z.ap1 / 2), z.bp1 * D, z.ap1 * D, "#8b97a6") + p(G(z.z - z.ap2 / 2), H(-z.bp2 / 2), z.ap2 * D, z.bp2 * D, "#8b97a6");
J += i(G(0), H(-z.ap1 / 2) - 4, "P1") + i(G(z.z), H(-z.bp2 / 2) - 4, "P2") + i(G(z.z / 2 + z.B1 / 2), H(0) + 4, "viga " + b(z.bw) + "×" + b(z.h));
J += l(G(0), G(z.z), 42 + C * D, "z = " + b(z.z)) + l(G(I), G(I + z.B1), 62 + C * D, "B1 = " + b(z.B1));
J += m(H(-z.A1 / 2), H(z.A1 / 2), 24, "A1 = " + b(z.A1));
J += i(G(z.z / 2), 82 + C * D, "PLANTA — sapata de divisa P1, viga de equilíbrio e sapata P2" + (A ? " " + b(A.A) + "×" + b(A.B) + " h=" + b(A.h) : ""));
return n(Math.max(640, G(B) + 40), 92 + C * D, J, "Planta da divisa com viga de equilíbrio");
}
function s(y, z, A, B, C) {
var D = y[y.length - 1].x, E = 1e-9, F; for (F = 0; F < y.length; F++) E = Math.max(E, Math.abs(y[F].v));
var G = (z - 80) / D, H = 55 / E, I = 75;
var J = [[40, I]].concat(y.map(function (N) { return [40 + N.x * G, I + C * N.v * H]; })).concat([[40 + D * G, I]]);
var K = j(J, "rgba(27,79,138,0.14)", "#1b4f8a", 1.4) + h(40, I, z - 40, I, "#1d2733", 1.2);
var L = y[0], M = y[0]; y.forEach(function (N) { if (N.v < L.v) L = N; if (N.v > M.v) M = N; });
[L, M].forEach(function (N) { if (Math.abs(N.v) > 1e-6) K += i(40 + N.x * G, I + C * N.v * H + (C * N.v > 0 ? 12 : -4), b(N.v, 0)); });
K += i(z / 2, 148, A + " (" + B + ")");
return n(z, 156, K, A);
}
function t(y) {
var z = y.esforcos, A = y.dims, B = [], C, D = 60, E = z.p, F = z.q1;
for (C = 0; C <= D; C++) {
var G = A.z * C / D, H, I;
if (G <= A.bp1) { H = G * (E - F); I = G * G / 2 * (E - F); }
else if (G <= A.B1) { H = E * G - F * A.bp1; I = E * G * G / 2 - F * A.bp1 * (G - A.bp1 / 2); }
else { H = E * A.B1 - F * A.bp1; I = E * A.B1 * (G - A.B1 / 2) - F * A.bp1 * (G - A.bp1 / 2); }
B.push({ x: G, V: H, M: I });
}
return [s(B.map(function (J) { return { x: J.x, v: J.V }; }), 620, "Cortante na viga, a partir da face do P1", "kN", -1),
s(B.map(function (J) { return { x: J.x, v: J.M / 100 }; }), 620, "Momento fletor na viga (tração em cima)", "kN·m", 1)];
}
function u(y) {
var z = y.dims, A = z.B1 || z.B, B = z.B2 || z.B, C = Math.max(A, B), D = Math.min(560 / z.A, 280 / C), E = 70, F = 30, G = z.A * D + 150;
function H(M) { return E + M * D; } function I(M) { return F + (M + C / 2) * D; }
function J(M) { return A + (B - A) * M / z.A; }
var K = j([[H(0), I(-A / 2)], [H(z.A), I(-B / 2)], [H(z.A), I(B / 2)], [H(0), I(A / 2)]], f, "#1d2733", 1.2);
if (y.comVR) {
K += p(H(0), I(-z.bw / 2), z.A * D, z.bw * D, "rgba(27,79,138,0.14)", g, 1);
K += i(H(z.A / 2), I(-z.bw / 2) - 5, "viga de rigidez " + b(z.bw) + " × " + b(z.hv));
} else y.faixas.forEach(function (M, N) {
var O = N === 0 && z.x1 - z.ap1 / 2 < z.d / 2 ? 0 : M.x - M.w / 2, P = Math.min(z.A, M.x + M.w / 2);
K += j([[H(O), I(-J(O) / 2)], [H(P), I(-J(P) / 2)], [H(P), I(J(P) / 2)], [H(O), I(J(O) / 2)]], "rgba(192,57,43,0.08)", e, 0.8);
});
K += p(H(z.x1 - z.ap1 / 2), I(-z.bp1 / 2), z.ap1 * D, z.bp1 * D, "#8b97a6") + p(H(z.x2 - z.ap2 / 2), I(-z.bp2 / 2), z.ap2 * D, z.bp2 * D, "#8b97a6");
K += i(H(z.x1), I(z.bp1 / 2) + 13, "P1") + i(H(z.x2), I(z.bp2 / 2) + 13, "P2");
var L = F + C * D;
K += l(H(z.x1), H(z.x2), L + 18, b(z.z)) + l(H(0), H(z.A), L + 40, "A = " + b(z.A));
if (y.forma === "trapezoidal") K += m(I(-A / 2), I(A / 2), 34, "B1 = " + b(A)) + m(I(-B / 2), I(B / 2), G - 30, "B2 = " + b(B));
else K += m(F, L, 34, "B = " + b(z.B));
K += i(H(z.A / 2), L + 58, "PLANTA — " + (y.comVR ? "sapata armada na transversal a partir da viga" : "faixas sob os pilares com armadura transversal calculada") + " · h = " + b(z.h));
return n(G, L + 68, K, "Planta da sapata associada");
}
function v(y) {
var z = y.esforcos.diagrama;
return [s(z.map(function (A) { return { x: A.x, v: A.V }; }), 620, "Cortante longitudinal", "kN", -1),
s(z.map(function (A) { return { x: A.x, v: A.M / 100 }; }), 620, "Momento longitudinal (negativo = tração em cima)", "kN·m", 1)];
}
function w(y) {
if (y.tipo === "divisa") { var z = t(y); return [{ titulo: "Planta", svg: r(y) }, { titulo: "Cortante", svg: z[0] }, { titulo: "Momento", svg: z[1] }]; }
if (y.tipo === "associada") { var A = v(y); return [{ titulo: "Planta", svg: u(y) }, { titulo: "Cortante", svg: A[0] }, { titulo: "Momento", svg: A[1] }]; }
return [{ titulo: "Corte", svg: q(y) }];
}
var x = { figuras: w };
a.FundCorridaDesenho = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
