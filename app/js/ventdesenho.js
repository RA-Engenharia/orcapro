/*RA:d195aa55b8a90d1c8942109c5fc9ad1e:a0dc2776d2fcdcd98780db0625d15add*/
(function (a) {
"use strict";
function b(D) { return String(D == null ? "" : D).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function c(D) { return D == null || !isFinite(D) ? "-" : String(Math.round(D)); }
function d(D) { return D == null || !isFinite(D) ? "-" : (Math.round(D * 10) / 10).toFixed(1).replace(".", ","); }
function e(D, E, F, G) { G = G || {}; return '<text x="' + D + '" y="' + E + '" font-size="' + (G.s || 11) + '" text-anchor="' + (G.a || "start") + '" fill="' + (G.c || "#1d2733") + '"' + (G.b ? ' font-weight="bold"' : "") + ">" + b(F) + "</text>"; }
function f(D, E, F) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + D + " " + E + '" width="100%" style="max-width:' + D + 'px;background:#fff;font-family:Arial,Helvetica,sans-serif">' + F + "</svg>"; }
var g = "#2b6cb0", h = "#c0392b", i = "#e67e22", j = "#1f9d55", k = "#8a8f98";
function l(D, E) { D = String(D == null ? "" : D); return D.length > E ? D.slice(0, E - 1) + "…" : D; }
function m(D, E, F) { return l(D, Math.max(4, 22 - E.length - F.length)) + F + E; }
function n(D) {
if (D.modo === "exaustao") return (D.linhas || []).map(function (E) { return { nome: E.nome, q: E.m3h, area: E.area, cor: E.dispensada ? k : h }; });
if (D.metodo === "residencial") return [{ nome: "Residência", q: D.total_m3h, area: D.area, cor: g }];
return (D.zonas || []).map(function (E) { return { nome: E.nome, q: E.m3h, area: E.area, cor: E.dco2 > 700 + 1e-6 ? i : g }; });
}
function o(D) {
var E = n(D), F = 560, G = 0, H; E.forEach(function (M) { G = Math.max(G, M.q); });
var I = 40 + E.length * 26 + 24, J = e(10, 18, D.modo === "exaustao" ? "Vazão de exaustão por ambiente (m³/h)" : "Ar externo por ambiente (m³/h)", { b: 1, s: 13 }), K = 300 / (G || 1);
for (H = 0; H < E.length; H++) {
var L = 34 + H * 26;
J += e(10, L + 12, l(E[H].nome, 24)) + '<rect x="170" y="' + L + '" width="' + Math.max(1, E[H].q * K).toFixed(1) + '" height="16" rx="2" fill="' + E[H].cor + '"/>' + e((176 + E[H].q * K).toFixed(1), L + 12, c(E[H].q), { s: 11 });
}
J += e(F - 10, I - 8, "Total " + c(D.total_m3h) + " m³/h", { a: "end", b: 1, s: 12 });
return f(F, I, J);
}
function p(D) {
var E = n(D), F = [], G = [], H = [], I = 0, J, K = 270;
var L = E.map(function (U) { return Math.sqrt(U.area > 0 ? U.area : 10) * 100; }), M = 0, N = Math.ceil(Math.sqrt(E.length || 1));
for (J = 0; J < E.length; J++) M += L[J];
var O = 0, P = 0, Q = 0;
for (J = 0; J < E.length; J++) {
var R = L[J], S = E[J];
F.push({ base: [[I, O], [I + R, O], [I + R, O + R], [I, O + R]], y0: 0, y1: 8, cor: "#c9ced4", grupo: "solo" });
F.push({ base: [[I + 6, O + 6], [I + R - 6, O + 6], [I + R - 6, O + R - 6], [I + 6, O + R - 6]], y0: 8, y1: K, cor: S.cor, opacidade: 0.22, grupo: "concreto" });
var T = D.modo === "exaustao";
if (S.q > 0) G.push({ x: I + R / 2, y: T ? K + 150 : K, z: O + R / 2, dir: T ? [0, 1, 0] : [0, -1, 0], texto: "" });
H.push({ x: I + R / 2, y: K + 190, z: O + R / 2, texto: m(S.nome, c(S.q) + " m³/h", " · "), escala: Math.max(2, Math.min(3.5, R / 130)), grupo: "solo" });
I += R + 60; P++; Q = Math.max(Q, R);
if (P >= N) { I = 0; O += Q + 90; Q = 0; P = 0; }
}
return { solidos: F, barras: [], cargas: G, rotulos: H };
}
function q(D, E, F, G, H) { H = H || {}; return '<rect x="' + D.toFixed(1) + '" y="' + E.toFixed(1) + '" width="' + F.toFixed(1) + '" height="' + G.toFixed(1) + '" fill="' + (H.f || "none") + '" stroke="' + (H.c || "#1d2733") + '"' + (H.d ? ' stroke-dasharray="5 4"' : "") + "/>"; }
function r(D) { return (Math.round(D * 100) / 100).toFixed(2).replace(".", ",") + " m"; }
function s(D) {
var E = D.L, F = D.b || 0.8, G = D.h || 1, H = D.La || Math.max(0.2, E - 0.3), I = D.ba || Math.max(0.2, F - 0.3), J = D.coifa === "ilha" || D.coifa === "ilha_dupla";
return { L: E, b: F, h: G, La: H, ba: I, ilha: J, temLa: !!D.La, temBa: !!D.ba, temB: !!D.b, temH: !!D.h };
}
function t(D) {
var E = s(D), F = 560, G = 330, H = Math.min(250 / Math.max(E.L, E.La, 1), 110 / Math.max(E.h + 0.6, 1)), I = "";
var J = 30, K = 230, L = 0.85, M = K - L * H, N = M - E.h * H;
I += e(10, 18, "Vista de frente", { b: 1, s: 13 });
I += q(J + (E.L - E.La) / 2 * H, M, E.La * H, L * H, { f: "#dde1e6" });
I += '<polygon points="' + [J, N, J + E.L * H, N, J + E.L * H * 0.82, N - 0.45 * H, J + E.L * H * 0.18, N - 0.45 * H].map(function (T) { return T.toFixed(1); }).join(" ") + '" fill="#cfe0f2" stroke="#1d2733"/>';
I += q(J + E.L * H / 2 - 14, N - 0.45 * H - 26, 28, 26, { f: "#cfe0f2" });
I += e(J + E.L * H / 2, N - 0.45 * H - 32, "↑ " + c(D.total_m3h) + " m³/h", { a: "middle", b: 1, c: h });
I += e(J + E.L * H / 2, N + 14, "coifa " + r(E.L), { a: "middle" });
if (E.temH) {
var O = J + E.L * H + 8, P = function (T) { return '<line x1="' + (O - 4) + '" y1="' + T.toFixed(1) + '" x2="' + (O + 4) + '" y2="' + T.toFixed(1) + '" stroke="#1d2733"/>'; };
I += '<line x1="' + O + '" y1="' + N.toFixed(1) + '" x2="' + O + '" y2="' + M.toFixed(1) + '" stroke="#1d2733"/>' + P(N) + P(M) + e(O + 8, (N + M) / 2 + 4, "h " + r(E.h));
}
if (E.temLa) I += e(J + E.L * H / 2, K + 16, "equipamentos " + r(E.La), { a: "middle" });
I += '<line x1="10" y1="' + K + '" x2="' + (J + E.L * H + 30) + '" y2="' + K + '" stroke="#1d2733"/>';
var Q = 350, R = 60, S = Math.min(180 / Math.max(E.L, 1), 150 / Math.max(E.b, E.ba, 1));
I += e(Q, 18, "Vista de cima", { b: 1, s: 13 });
I += q(Q, R, E.L * S, E.b * S, { d: 1 });
I += q(Q + (E.L - E.La) / 2 * S, E.ilha ? R + (E.b - E.ba) / 2 * S : R, E.La * S, E.ba * S, { f: "#dde1e6" });
if (!E.ilha) I += '<line x1="' + (Q - 8) + '" y1="' + R + '" x2="' + (Q + E.L * S + 8) + '" y2="' + R + '" stroke="#1d2733" stroke-width="4"/>' + e(Q + E.L * S / 2, R - 8, "parede", { a: "middle", c: k });
I += e(Q + E.L * S / 2, R + Math.max(E.b, E.ba) * S + 16, r(E.L) + (E.temB ? " × " + r(E.b) : ""), { a: "middle" });
I += e(10, 266, D.nomeCoifa + " · método " + D.metodo, { s: 12 });
I += e(10, 282, "Exaustão " + c(D.total_m3h) + " m³/h · reposição " + c(D.reposicao[0]) + " a " + c(D.reposicao[1]) + " m³/h", { s: 12 });
I += e(10, 298, D.duto.v != null ? "Duto " + (D.duto.d ? "Ø " + D.duto.d + " mm" : D.duto.dl + " × " + D.duto.da + " mm") + " · " + d(D.duto.v) + " m/s" : "Duto sugerido Ø " + D.duto.dSugerido + " mm", { s: 12 });
I += e(10, 318, "Sem escala.", { c: k });
return f(F, G, I);
}
function u(D) {
var E = s(D), F = E.L * 100, G = E.b * 100, H = E.La * 100, I = E.ba * 100, J = 85, K = J + E.h * 100, L = [], M = [];
function N(R, S, T, U, V, W, X, Y, Z) { L.push({ base: [[R, S], [T, S], [T, U], [R, U]], y0: V, y1: W, cor: X, grupo: Y, opacidade: Z }); }
N(-60, -40, F + 60, Math.max(G, I) + 80, -6, 0, "#c9ced4", "solo");
if (!E.ilha) N(-60, -20, F + 60, -2, 0, K + 120, "#e5e0d8", "solo", 0.6);
var O = E.ilha ? (G - I) / 2 : 0;
N((F - H) / 2, O, (F + H) / 2, O + I, 0, J, "#8a8f98", "aco");
N(0, 0, F, G, K, K + 45, "#2b6cb0", "concreto", 0.55);
var P = (D.duto.d || D.duto.dSugerido) / 10, Q = E.ilha ? G / 2 : Math.max(P / 2, G * 0.3);
L.push({ tipo: "cilindro", cx: F / 2, cz: Q, r: P / 2, y0: K + 45, y1: K + 165, cor: "#9aa4ae", grupo: "aco" });
M.push({ x: F / 2, y: K + 200, z: Q, texto: c(D.total_m3h) + " m³/h", escala: 2.2, grupo: "solo" });
return { solidos: L, barras: [], cargas: [{ x: F / 2, y: K - 5, z: Q, dir: [0, 1, 0], texto: "" }], rotulos: M };
}
function v(D) {
var E = {}, F = [], G;
D.trechos.forEach(function (J) { E["$" + J.nome] = { t: J, f: [] }; });
for (G = 0; G < D.trechos.length; G++) { var H = D.trechos[G], I = E["$" + H.nome]; if (H.pai && E["$" + H.pai]) E["$" + H.pai].f.push(I); else F.push(I); }
return F;
}
function w(D) {
var E = v(D), F = 0, G = 0, H = 170, I = 46;
function J(Q, R) { G = Math.max(G, R); Q.d = R; if (!Q.f.length) { Q.y = F++; return; } Q.f.forEach(function (S) { J(S, R + 1); }); Q.y = (Q.f[0].y + Q.f[Q.f.length - 1].y) / 2; }
E.forEach(function (Q) { J(Q, 0); });
var K = 90 + (G + 1) * H + 40, L = 40 + Math.max(1, F) * I + 30, M = e(10, 18, "Rede de dutos (sem escala)", { b: 1, s: 13 });
function N(Q) { return 52 + Q * I; }
function O(Q, R, S) {
var T = Q.t, U = 70 + (Q.d + 1) * H, V = N(Q.y), W = D.caminho.indexOf(T.nome) >= 0, X = W ? h : g, Y = Math.max(2, Math.min(9, T.De_mm / 80));
M += '<polyline points="' + R + "," + S.toFixed(1) + " " + R + "," + V.toFixed(1) + " " + U + "," + V.toFixed(1) + '" fill="none" stroke="' + X + '" stroke-width="' + Y.toFixed(1) + '"/>';
M += e(R + 8, V - 8, l(T.nome, 14) + " · " + T.medida, { b: 1 }) + e(R + 8, V + 15, c(T.Q) + " m³/h · " + d(T.v) + " m/s", { s: 10, c: k });
if (T.boca > 0) M += '<circle cx="' + U + '" cy="' + V.toFixed(1) + '" r="5" fill="#fff" stroke="' + X + '" stroke-width="2"/>';
Q.f.forEach(function (Z) { O(Z, U, V); });
}
E.forEach(function (Q) { O(Q, 62, N(Q.y)); });
var P = E.length ? N(E[0].y) : 52;
M += '<circle cx="40" cy="' + P.toFixed(1) + '" r="20" fill="#dde1e6" stroke="#1d2733"/>' + e(40, P + 4, "vent.", { a: "middle" });
M += e(10, L - 8, "Ventilador: " + c(D.total_m3h) + " m³/h · " + c(D.dpTotal) + " Pa" + (D.motorCv ? " · motor " + String(D.motorCv).replace(".", ",") + " cv" : ""), { b: 1 });
return f(K, L, M);
}
function x(D) {
var E = [], F = [], G = [], H = [], I = 300, J = v(D);
function K(L, M, N, O, P) {
var Q = L.t, R = Math.max(60, Q.L * 100), S = M + O * R, T = N + P * R;
F.push({ pontos: [[M, I, N], [S, I, T]], phi: Q.De_mm, cor: D.caminho.indexOf(Q.nome) >= 0 ? "#c0392b" : "#8fa9c4", grupo: "aco" });
G.push({ x: (M + S) / 2, y: I + 55 + Q.De_mm / 20, z: (N + T) / 2, texto: m(Q.nome, Q.medida, " "), escala: 3, grupo: "solo" });
if (Q.boca > 0) {
E.push({ base: [[S - 22, T - 22], [S + 22, T - 22], [S + 22, T + 22], [S - 22, T + 22]], y0: I - 45, y1: I - 10, cor: "#e9edf1", grupo: "solo" });
H.push({ x: S, y: I - 55, z: T, dir: [0, -1, 0], texto: "" });
}
var U = L.f.slice().sort(function (W, X) { return X.t.Q - W.t.Q; }), V = 1;
U.forEach(function (W, X) {
if (X === 0 && !(Q.boca > 0 && U.length === 1)) K(W, S, T, O, P);
else { K(W, S, T, -P * V, O * V); V = -V; }
});
}
J.forEach(function (L, M) { if (M === 0) K(L, 0, 0, 1, 0); else K(L, 0, 0, 0, M % 2 ? 1 : -1); });
E.push({ base: [[-80, -40], [0, -40], [0, 40], [-80, 40]], y0: I - 40, y1: I + 40, cor: "#4a5568", grupo: "solo" });
G.push({ x: -40, y: I + 170, z: 0, texto: m("Ventilador", c(D.total_m3h) + " m³/h", " "), escala: 3, grupo: "solo" });
return { solidos: E, barras: F, cargas: H, rotulos: G };
}
function y(D, E, F, G) {
var H = [], I, J = F / G;
for (I = 0; I < G; I++) { var K = E + J * (I + 0.5), L = D + 6, M = D + F - 6; H.push([I % 2 ? M : L, K], [I % 2 ? L : M, K]); }
return H;
}
function z(D, E) { return Math.max(2, Math.min(40, Math.round(Math.sqrt(D.area) / (E / 100)))); }
function A(D) {
var E = 3, F = 180, G = E * F + 20, H = Math.ceil(D.ambientes.length / E), I = 34 + H * (F + 50), J = e(10, 18, "Piso radiante: serpentina por ambiente (esquema)", { b: 1, s: 13 });
D.ambientes.forEach(function (K, L) {
var M = 10 + (L % E) * F, N = 34 + Math.floor(L / E) * (F + 50), O = F - 20, P = K.q > K.qLim + 1e-6;
J += q(M, N, O, O, { f: "#f4f1ea" });
J += '<polyline points="' + y(M, N, O, z(K, D.passo)).map(function (Q) { return Q[0].toFixed(1) + "," + Q[1].toFixed(1); }).join(" ") + '" fill="none" stroke="' + (P ? h : i) + '" stroke-width="2"/>';
J += e(M, N + O + 16, l(K.nome, 22), { b: 1 }) + e(M, N + O + 30, c(K.q) + " W/m² · piso " + d(K.tPiso) + " °C", { c: P ? h : "#1d2733" }) + e(M, N + O + 43, K.circuitos + " circuito(s) de " + c(K.comprimento) + " m", { s: 10, c: k });
});
return f(G, I, J);
}
function B(D) {
var E = [], F = [], G = [], H = 0, I = 0, J = 0, K = Math.ceil(Math.sqrt(D.ambientes.length));
D.ambientes.forEach(function (L, M) {
var N = Math.sqrt(L.area) * 100;
if (M && M % K === 0) { H = 0; I += J + 100; J = 0; }
E.push({ base: [[H, I], [H + N, I], [H + N, I + N], [H, I + N]], y0: 0, y1: 10, cor: "#cfc9bd", grupo: "solo" });
F.push({ pontos: y(H, I, N, z(L, D.passo)).map(function (O) { return [O[0], 14, O[1]]; }), phi: 40, cor: L.q > L.qLim + 1e-6 ? "#c0392b" : "#e67e22", grupo: "aco" });
G.push({ x: H + N / 2, y: 90, z: I + N / 2, texto: m(L.nome, c(L.q) + " W/m²", " · "), escala: 2, grupo: "solo" });
H += N + 100; J = Math.max(J, N);
});
return { solidos: E, barras: F, cargas: [], rotulos: G };
}
var C = { piso: A, cenaPiso: B, rede: w, cenaRede: x, coifa: t, cenaCoifa: u, barras: o, cena: p, itens: n, _: { esc: b, f0: c, f1: d, T: e, svg: f, cortar: l } };
a.VentDesenho = C;
if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
