/*RA:55a3f10170a5ae45df15827d5f81cb39:16953cea50151a81882db5f4636fc4c6*/
(function (a) {
"use strict";
function b(w, x) { x = x == null ? 0 : x; return (Math.round(w * Math.pow(10, x)) / Math.pow(10, x)).toFixed(x).replace(".", ","); }
function c(w) { return Math.round(w * 10) / 10; }
var d = "#5f6b78", e = "#c0392b", f = "#e9ecef", g = "#1b4f8a";
function h(w, x) { if (a[w]) return a[w]; if (typeof require === "function") { try { return require(x); } catch (y) { } } return null; }
function i(w, x, y, z, A, B, C) { return '<line x1="' + c(w) + '" y1="' + c(x) + '" x2="' + c(y) + '" y2="' + c(z) + '" stroke="' + A + '" stroke-width="' + (B || 1) + '"' + (C || "") + "/>"; }
function j(w, x, y, z) { return '<text x="' + c(w) + '" y="' + c(x) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (z || ' text-anchor="middle"') + ">" + y + "</text>"; }
function k(w, x, y, z) { return '<polygon points="' + w.map(function (A) { return c(A[0]) + "," + c(A[1]); }).join(" ") + '" fill="' + x + '" stroke="' + y + '" stroke-width="' + (z || 1) + '"/>'; }
function l(w, x, y) { return '<polyline points="' + w.map(function (z) { return c(z[0]) + "," + c(z[1]); }).join(" ") + '" fill="none" stroke="' + x + '" stroke-width="' + (y || 1.6) + '"/>'; }
function m(w, x, y, z) { return i(w, y, x, y, d) + i(w, y - 4, w, y + 4, d) + i(x, y - 4, x, y + 4, d) + j((w + x) / 2, y - 4, z); }
function n(w, x, y, z) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + c(w) + " " + c(x) + '" width="' + c(w) + '" height="' + c(x) + '" role="img" aria-label="' + z + '" style="max-width:100%;height:auto;background:#fff">' + y + "</svg>"; }
var o = 760, p = 46;
function q(w) {
var x = w.geo, y = x.vaos.reduce(function (B, C) { return B + C * 100; }, 0), z = (o - 2 * p) / (y + x.apoio), A = p + x.apoio / 2 * z;
return { total: y, k: z, X: function (B) { return A + B * z; }, eixos: x.vaos.reduce(function (B, C) { B.push(B[B.length - 1] + C * 100); return B; }, [0]) };
}
function r(w) {
var x = w.geo, y = q(w), z = y.X, A = 64, B = 22, C = B + A, D = "";
var E = w.detalhamento ? h("FundBaldrame", "./fundbaldrame.js").barrasDosVaos(x, w.detalhamento) : [];
var F = A / x.h, G = w.tramos[0].entrada.cobrimento;
D += k([[z(-x.apoio / 2), B], [z(y.total + x.apoio / 2), B], [z(y.total + x.apoio / 2), C], [z(-x.apoio / 2), C]], f, "#1d2733", 1.4);
y.eixos.forEach(function (M, N) {
D += k([[z(M - x.apoio / 2), C], [z(M + x.apoio / 2), C], [z(M + x.apoio / 2), C + 16], [z(M - x.apoio / 2), C + 16]], "#c8ced6", d) + i(z(M), B - 8, z(M), C + 22, d, 0.8, ' stroke-dasharray="6 3 1 3"') + j(z(M), 11, "P" + (N + 1));
});
E.forEach(function (M) {
if (M.p.tipo === "estribo" && M.p.zonas) M.p.zonas.forEach(function (O) { for (var P = 0; P < O.n; P++) { var Q = z(M.x0 + O.x0 + Math.min(O.len, P * M.p.s)); D += i(Q, B + G * F, Q, C - G * F, e, 0.5); } });
else if (M.trecho) { var N = /positiva/.test(M.p.tipo) ? C - (G + 1) * F : B + (G + 1) * F; D += i(z(M.trecho[0]), N, z(M.trecho[1]), N, e, 1.8); }
});
var H = C + 34;
x.vaos.forEach(function (M, N) { D += m(z(y.eixos[N]), z(y.eixos[N + 1]), H, b(M * 100)); });
var I = {}, J = 1;
E.forEach(function (M) { if (M.p.tipo === "estribo") { I[M.tramo] = (I[M.tramo] || 0) + 1; J = Math.max(J, I[M.tramo]); } });
var K = H + 44 + (J - 1) * 14, L = {};
E.forEach(function (M) {
var N = M.p, O = M.qtd != null ? M.qtd : N.qtd;
if (N.tipo === "estribo") { var P = L[M.tramo] = (L[M.tramo] || 0) + 1; D += j(z(M.x0 + x.vaos[M.tramo] * 50), H + 4 + 14 * P, N.id + " — " + O + " Ø" + b(N.phi) + " c/" + b(N.s, N.s % 1 ? 1 : 0) + " C=" + b(N.comprimentoCm)); return; }
if (!M.trecho) return;
var Q = z(M.trecho[0]), R = z(M.trecho[1]), S = /positiva/.test(N.tipo) ? -7 : 7, T = [[Q, K], [R, K]];
(N.ganchos || []).forEach(function (U) { if (U.lado === "esq") T.unshift([Q, K + S]); else if (U.lado === "dir") T.push([R, K + S]); });
D += l(T, e) + j((Q + R) / 2, K - 4, N.id + " — " + O + " Ø" + b(N.phi, N.phi % 1 ? 1 : 0) + " C=" + b(N.comprimentoCm));
K += 22;
});
D += j(o / 2, K + 6, "ELEVAÇÃO — baldrame " + b(x.bw) + "×" + b(x.h) + " cm (comprimentos sem perdas)");
return n(o, K + 14, D, "Elevação do baldrame com a armadura");
}
function s(w, x, y, z) {
var A = q(w), B = A.X, C = "", D = 1e-9, E = 78;
w.diags.forEach(function (G) { x.forEach(function (H) { G[H[0]].forEach(function (I) { D = Math.max(D, Math.abs(I)); }); }); });
var F = 55 / D;
x.forEach(function (G) {
w.diags.forEach(function (H, I) {
var J = A.eixos[I], K = [[B(J), E]].concat(H.x.map(function (M, N) { return [B(J + M * 100), E + G[1] * H[G[0]][N] * F]; }), [[B(A.eixos[I + 1]), E]]);
C += k(K, "rgba(27,79,138,0.14)", g, 1.2);
var L = 0; H[G[0]].forEach(function (M, N) { if (M > H[G[0]][L]) L = N; });
if (H[G[0]][L] > 0.05) C += j(B(J + H.x[L] * 100), E + G[1] * H[G[0]][L] * F + (G[1] > 0 ? 12 : -4), b(H[G[0]][L], 1));
});
});
C += i(B(0), E, B(A.total), E, "#1d2733", 1.2);
C += j(o / 2, 152, y + " (" + z + ", valores de cálculo)");
return n(o, 160, C, y);
}
function t(w) {
var x = w.geo, y = w.tramos[0].entrada.cobrimento, z = 150 / Math.max(x.h, x.bw), A = 70, B = 20, C = "";
var D = function (G) { return A + (G + x.bw / 2) * z; }, E = function (G) { return B + (x.h - G) * z; };
C += k([[D(-x.bw / 2), E(0)], [D(x.bw / 2), E(0)], [D(x.bw / 2), E(x.h)], [D(-x.bw / 2), E(x.h)]], f, "#1d2733", 1.4);
C += k([[D(-x.bw / 2 + y), E(y)], [D(x.bw / 2 - y), E(y)], [D(x.bw / 2 - y), E(x.h - y)], [D(-x.bw / 2 + y), E(x.h - y)]], "none", e, 1.6);
var F = {};
(w.detalhe.posicoes || []).forEach(function (G) {
if (G.tipo === "estribo" || G.tramo !== 0) return;
G.barras.forEach(function (H) { var I = H[Math.floor(H.length / 2)], J = Math.round(I[1]) + "|" + Math.round(I[2]); if (F[J]) return; F[J] = 1; C += '<circle cx="' + c(D(I[2])) + '" cy="' + c(E(I[1])) + '" r="' + c(Math.max(2.4, G.phi / 20 * z)) + '" fill="' + e + '"/>'; });
});
C += m(D(-x.bw / 2), D(x.bw / 2), E(0) + 22, "bw = " + b(x.bw)) + j(D(x.bw / 2) + 10, E(x.h / 2) + 4, "h = " + b(x.h), ' text-anchor="start"');
C += j(A + x.bw * z / 2, E(0) + 40, "SEÇÃO no vão 1 · cobrimento " + b(y, 1) + " cm");
return n(A + x.bw * z + 100, E(0) + 50, C, "Seção transversal do baldrame");
}
function u(w) {
var x = [];
if (w.detalhamento) x.push({ titulo: "Elevação com a armadura", svg: r(w) }, { titulo: "Seção", svg: t(w) });
x.push({ titulo: "Momento fletor (envoltória)", svg: s(w, [["Mpos", 1], ["Mneg", -1]], "Momento fletor: tração embaixo para baixo", "kN·m") });
x.push({ titulo: "Cortante (envoltória)", svg: s(w, [["V", -1]], "Cortante máximo em módulo", "kN") });
return x;
}
var v = { figuras: u, elevacao: r, secao: t, envoltoria: s };
a.FundBaldrameDesenho = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
