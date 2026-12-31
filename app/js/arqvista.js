/*RA:ebb0fd5f88e67a9d7789fa5b20e0ef5d:4f4544a1c6d50040de099462748225be*/
(function (a) {
"use strict";
function b(D) { return Array.isArray(D) ? D : []; }
function c(D) { return D == null ? "" : String(D); }
function d(D) { return String(Math.round(D * 1000) / 1000); }
function e(D, E, F) {
if (/d2-acima/.test(F)) return "ARQ-PROJECAO";
if (/d2-chao/.test(F)) return "ARQ-TERRENO";
if (/Topography|Site|Toposolid/i.test(D)) return E ? "ARQ-TERRENO" : "ARQ-VISTA";
if (/Doors|Windows|Curtain|Mullion|Panels/i.test(D)) return "ARQ-VAO";
if (/Plumbing|SpecialityEquipment/i.test(D)) return "ARQ-LOUCA";
if (/Furniture|Casework|Planting|Entourage|GenericModel|Lighting|Appliance|Mechanical|Electrical/i.test(D)) return "ARQ-MOVEL";
return E ? "ARQ-PAREDE" : "ARQ-VISTA";
}
function f(D) { var E = {}; D.replace(/([\w:-]+)="([^"]*)"/g, function (F, G, H) { E[G] = H; return ""; }); return E; }
function g(D, E) {
var F = new RegExp("(?:^|;)\\s*" + E + "\\s*:\\s*([^;]+)").exec(c(D.style)), G = F ? F[1] : D[E];
if (G == null) return null;
var H = /var\(\s*--[\w-]+\s*,\s*([^)]+)\)/.exec(G); G = (H ? H[1] : G).trim();
if (/^url\(/.test(G)) return "url";
return G;
}
function h(D, E, F, G, H, I, J) {
E = Math.abs(E); F = Math.abs(F);
if (!(E > 1e-9) || !(F > 1e-9) || (D[0] === J[0] && D[1] === J[1])) return [J];
var K = G * Math.PI / 180, L = Math.cos(K), M = Math.sin(K), N = (D[0] - J[0]) / 2, O = (D[1] - J[1]) / 2;
var P = L * N + M * O, Q = -M * N + L * O, R = P * P / (E * E) + Q * Q / (F * F);
if (R > 1) { E *= Math.sqrt(R); F *= Math.sqrt(R); }
var S = E * E * F * F - E * E * Q * Q - F * F * P * P, T = E * E * Q * Q + F * F * P * P, U = (H === I ? -1 : 1) * Math.sqrt(Math.max(0, S / T));
var V = U * E * Q / F, W = -U * F * P / E, X = L * V - M * W + (D[0] + J[0]) / 2, Y = M * V + L * W + (D[1] + J[1]) / 2;
var Z = Math.atan2((Q - W) / F, (P - V) / E), _ = Math.atan2((-Q - W) / F, (-P - V) / E), $ = _ - Z;
if (I && $ < 0) $ += 2 * Math.PI; if (!I && $ > 0) $ -= 2 * Math.PI;
var aa = Math.max(3, Math.ceil(Math.abs($) / (Math.PI / 18))), ba = [], ca, da;
for (ca = 1; ca < aa; ca++) { da = Z + $ * ca / aa; ba.push([X + E * Math.cos(da) * L - F * Math.sin(da) * M, Y + E * Math.cos(da) * M + F * Math.sin(da) * L]); }
ba.push(J); return ba;
}
function i(D) {
var E = [], F = null, G = [0, 0], H = [0, 0], I = c(D).match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g) || [], J = 0, K = "", L = true;
function M() { var Y = parseFloat(I[J++]); if (!isFinite(Y)) L = false; return Y; }
function N() { if (F && F.p.length > 1) E.push(F); F = null; }
function O(Y, Z) {
if (!F) F = { p: [G], f: false };
if (Math.abs(Y - G[0]) > 1e-7 || Math.abs(Z - G[1]) > 1e-7) F.p.push([Y, Z]);
G = [Y, Z];
}
while (J < I.length && L) {
if (/[a-zA-Z]/.test(I[J])) K = I[J++]; else if (!K) return null;
var P = K === K.toLowerCase(), Q = K.toUpperCase(), R, S;
if (Q === "Z") { if (F) { F.f = true; N(); } G = H.slice(); K = ""; continue; }
if (Q === "M") {
R = M() + (P ? G[0] : 0); S = M() + (P ? G[1] : 0);
if (!(F && Math.abs(R - G[0]) < 1e-7 && Math.abs(S - G[1]) < 1e-7)) { N(); G = [R, S]; H = [R, S]; }
K = P ? "l" : "L"; continue;
}
if (Q === "L") { R = M() + (P ? G[0] : 0); S = M() + (P ? G[1] : 0); O(R, S); }
else if (Q === "H") { R = M() + (P ? G[0] : 0); O(R, G[1]); }
else if (Q === "V") { S = M() + (P ? G[1] : 0); O(G[0], S); }
else if (Q === "A") {
var T = M(), U = M(), V = M(), W = M(), X = M(); R = M() + (P ? G[0] : 0); S = M() + (P ? G[1] : 0);
h(G, T, U, V, W, X, [R, S]).forEach(function (Y) { O(Y[0], Y[1]); });
} else return null;
}
N();
return L ? E : null;
}
var j = "#c9c9c9";
function k(D) {
var E = /<(\/?)(g|defs|path|pattern|text|clipPath)\b([^>]*?)(\/?)>/g, F, G = [], H = [], I = [Infinity, Infinity, -Infinity, -Infinity], J = 0;
function K() { for (var V = 0; V < G.length; V++) if (G[V]) return true; return false; }
while ((F = E.exec(c(D)))) {
var L = F[2], M;
if (L !== "path") {
if (F[1]) G.pop();
else if (!F[4]) G.push(L !== "g" || /d2-acima-rot|d2-proj-legenda|d2-amb|d2-cota|d2-nivel|d2-tit|d2-marca|d2-norte/.test(F[3]));
continue;
}
if (K()) continue;
M = f(F[3]);
var N = i(M.d); if (!N) { J++; continue; }
N = N.filter(function (V) { return V.p.length > 1; }); if (!N.length) continue;
var O = c(M["class"]), P = c(M["data-cat"]), Q = /d2-corte|d2-p6-contorno/.test(O), R = g(M, "stroke"), S = g(M, "fill");
if (R == null) R = "#111111"; if (R === "none" || M["stroke-opacity"] === "0") R = null;
if (S === "url") S = j;
if (S == null || S === "none") S = null;
if (!R && !S) continue;
N.forEach(function (V) { V.p.forEach(function (W) { if (W[0] < I[0]) I[0] = W[0]; if (W[1] < I[1]) I[1] = W[1]; if (W[0] > I[2]) I[2] = W[0]; if (W[1] > I[3]) I[3] = W[1]; }); });
var T = c(M["data-traco"]).trim().split(/[\s,]+/).map(Number);
H.push({ cam: e(P, Q, O), cat: P, corte: Q, mm: +M["data-mm"] || 0.13, cor: R, fill: S, traco: T.length >= 2 && T[0] > 0 && T[1] > 0 ? T : null, partes: N });
if (/d2-vs-chao/.test(O)) { var U = H[H.length - 1]; U.cam = "ARQ-TERRENO"; U.solo = true; if (/url\(/.test(c(M.fill))) { U.fill = null; U.pontos = true; } }
}
return { caminhos: H, caixa: H.length ? I : null, descartados: J };
}
function l(D, E, F) {
var G = 0, H = 1, I = E[0] - D[0], J = E[1] - D[1], K = [-I, I, -J, J], L = [D[0] - F[0], F[2] - D[0], D[1] - F[1], F[3] - D[1]];
for (var M = 0; M < 4; M++) {
if (Math.abs(K[M]) < 1e-12) { if (L[M] < 0) return null; continue; }
var N = L[M] / K[M]; if (K[M] < 0) { if (N > H) return null; if (N > G) G = N; } else { if (N < G) return null; if (N < H) H = N; }
}
return [[D[0] + G * I, D[1] + G * J], [D[0] + H * I, D[1] + H * J]];
}
function m(D, E) {
[[0, E[0], 1], [0, E[2], -1], [1, E[1], 1], [1, E[3], -1]].forEach(function (F) {
var G = F[0], H = F[1], I = F[2], J = [], K;
for (K = 0; K < D.length; K++) {
var L = D[K], M = D[(K + 1) % D.length], N = (L[G] - H) * I, O = (M[G] - H) * I;
if (N >= 0) J.push(L);
if ((N >= 0) !== (O >= 0)) { var P = N / (N - O); J.push([L[0] + (M[0] - L[0]) * P, L[1] + (M[1] - L[1]) * P]); }
}
D = J;
});
return D;
}
function n(D, E, F) { if (D && D.visual) { E.visual = D.visual; E.fundo = D.fundo; E.janela = F || D.janela; } return E; }
function o(D, E) {
if (!D) return null;
var F = [];
D.caminhos.forEach(function (G) {
var H = G.partes.every(function (L) { return L.p.every(function (M) { return M[0] >= E[0] && M[0] <= E[2] && M[1] >= E[1] && M[1] <= E[3]; }); });
if (H) { F.push(G); return; }
function I(L, M, N) { if (L.length) F.push({ cam: G.cam, cat: G.cat, corte: G.corte, mm: G.mm, cor: M, fill: N, traco: G.traco, partes: L, solo: G.solo, pontos: G.pontos }); }
if (G.fill || G.pontos) { var J = []; G.partes.forEach(function (L) { var M = m(L.p, E); if (M.length > 2) J.push({ p: M, f: true }); }); I(J, null, G.fill); }
if (G.cor) {
var K = [];
G.partes.forEach(function (L) {
var M = null, N, O = L.p.length;
for (N = 0; N + 1 < O + (L.f ? 1 : 0); N++) {
var P = l(L.p[N], L.p[(N + 1) % O], E);
if (!P) { M = null; continue; }
if (M && Math.abs(M.p[M.p.length - 1][0] - P[0][0]) < 1e-7 && Math.abs(M.p[M.p.length - 1][1] - P[0][1]) < 1e-7) M.p.push(P[1]);
else { M = { p: P, f: false }; K.push(M); }
}
});
I(K.filter(function (L) { return L.p.length > 1; }), G.cor, null);
}
});
return n(D, { caminhos: F, caixa: D.caixa, descartados: D.descartados }, E);
}
function p(D, E) {
if (!D) return null;
var F = [];
D.caminhos.forEach(function (G) {
var H = G.partes.filter(function (I) { return E(I, G); }); if (!H.length) return;
if (H.length === G.partes.length) { F.push(G); return; }
F.push({ cam: G.cam, cat: G.cat, corte: G.corte, mm: G.mm, cor: G.cor, fill: G.fill, traco: G.traco, partes: H, solo: G.solo, pontos: G.pontos });
});
return n(D, { caminhos: F, caixa: D.caixa, descartados: D.descartados });
}
function q(D) { var E = [Infinity, Infinity, -Infinity, -Infinity]; D.p.forEach(function (F) { if (F[0] < E[0]) E[0] = F[0]; if (F[1] < E[1]) E[1] = F[1]; if (F[0] > E[2]) E[2] = F[0]; if (F[1] > E[3]) E[3] = F[1]; }); return E; }
function r(D, E) {
E = E || 0.07;
var F = [];
D.caminhos.forEach(function (I) {
if (I.cam !== "ARQ-PAREDE") return;
I.partes.forEach(function (J) { var K = J.p.length, L; for (L = 0; L + 1 < K + (J.f ? 1 : 0); L++) { var M = J.p[L], N = J.p[(L + 1) % K]; if (Math.abs(M[0] - N[0]) + Math.abs(M[1] - N[1]) > 0.02) F.push([M, N]); } });
});
if (!F.length) return D;
function G(I) {
for (var J = 0; J < F.length; J++) {
var K = F[J][0], L = F[J][1];
if (I[0] < Math.min(K[0], L[0]) - E || I[0] > Math.max(K[0], L[0]) + E || I[1] < Math.min(K[1], L[1]) - E || I[1] > Math.max(K[1], L[1]) + E) continue;
var M = L[0] - K[0], N = L[1] - K[1], O = M * M + N * N, P = Math.max(0, Math.min(1, ((I[0] - K[0]) * M + (I[1] - K[1]) * N) / O)), Q = I[0] - K[0] - P * M, R = I[1] - K[1] - P * N;
if (Q * Q + R * R <= E * E) return true;
}
return false;
}
var H = [];
D.caminhos.forEach(function (I) {
if (I.cam !== "ARQ-PROJECAO" || I.fill) { H.push(I); return; }
var J = [];
I.partes.forEach(function (K) {
var L = K.p.length, M = null, N, O;
for (N = 0; N + 1 < L + (K.f ? 1 : 0); N++) {
var P = K.p[N], Q = K.p[(N + 1) % L], R = Math.sqrt((Q[0] - P[0]) * (Q[0] - P[0]) + (Q[1] - P[1]) * (Q[1] - P[1])), S = Math.max(1, Math.ceil(R / 0.15)), T = P, U = G(P);
for (O = 1; O <= S; O++) {
var V = [P[0] + (Q[0] - P[0]) * O / S, P[1] + (Q[1] - P[1]) * O / S], W = G(V);
if (W && U) M = null;
else if (M) { if (O > 1) M.p[M.p.length - 1] = V; else M.p.push(V); }
else { M = { p: [T, V], f: false }; J.push(M); }
T = V; U = W;
}
}
});
J = J.filter(function (K) { var L = q(K); return L[2] - L[0] + L[3] - L[1] > 0.12; });
if (J.length) H.push({ cam: I.cam, cat: I.cat, corte: I.corte, mm: I.mm, cor: I.cor, fill: null, traco: I.traco, partes: J });
});
return n(D, { caminhos: H, caixa: D.caixa, descartados: D.descartados });
}
var s = 0.2;
function t(D, E) {
var F, G, H = null, I = [], J = 0;
for (F = 0; F < E.length; F++) {
var K = E[F].split(" "), L = [+K[0], +K[1]];
if (H) { var M = Math.sqrt((L[0] - H[0]) * (L[0] - H[0]) + (L[1] - H[1]) * (L[1] - H[1])), N = Math.max(1, Math.ceil(M / s)); for (G = 0; G <= N; G++) { var O = Math.round((H[0] + (L[0] - H[0]) * G / N) / s) + "," + Math.round((H[1] + (L[1] - H[1]) * G / N) / s); J++; if (!D[O]) I.push(O); } }
H = L;
}
if (!J || I.length / J < 0.34) return false;
I.forEach(function (P) { D[P] = 1; }); return true;
}
function u(D) {
var E = [];
D.forEach(function (F) {
if (!/GenericModel|Railing/i.test(F.cat) || F.corte || !F.cor || F.fill) { E.push(F); return; }
var G = [], H = [];
F.partes.forEach(function (J) {
var K = 0, L, M = J.p.length;
for (L = 0; L < M - 1; L++) { var N = Math.abs(J.p[L + 1][0] - J.p[L][0]), O = Math.abs(J.p[L + 1][1] - J.p[L][1]); if (O < 0.005) K = Math.max(K, N / 0.8); else if (N < 0.005) K = Math.max(K, O / 1.3); }
(K >= 1 ? G : H).push(J);
});
function I(J, K) { var L = {}, M; for (M in F) if (Object.prototype.hasOwnProperty.call(F, M)) L[M] = F[M]; L.partes = J; L.daCasa = K; return L; }
if (H.length) E.push(I(H, false)); if (G.length) E.push(I(G, true));
});
return E;
}
function v(D) { var E = 0, F = null; D.forEach(function (G) { var H = G.split(" "), I = [+H[0], +H[1]]; if (F) E += Math.abs(I[0] - F[0]) + Math.abs(I[1] - F[1]); F = I; }); return E; }
function w(D, E) {
var F = "", G = 1.3;
D.forEach(function (H) {
var I = Infinity, J = -Infinity, K, L = 0; H.forEach(function (R) { I = Math.min(I, R[1]); J = Math.max(J, R[1]); });
for (K = I + 0.5; K < J; K += G, L++) {
var M = [], N, O; for (N = 0; N < H.length; N++) { var P = H[N], Q = H[(N + 1) % H.length]; if ((P[1] > K) !== (Q[1] > K)) M.push(P[0] + (K - P[1]) * (Q[0] - P[0]) / (Q[1] - P[1])); }
M.sort(function (R, S) { return R - S; });
for (N = 0; N + 1 < M.length; N += 2) for (O = Math.ceil((M[N] + 0.2) / G) * G + (L % 2 ? 0.65 : 0); O < M[N + 1] - 0.2; O += G) F += "M" + d(O) + " " + d(K) + "L" + d(O + 0.02) + " " + d(K);
}
});
return F ? '<path d="' + F + '" fill="none" stroke="' + E + '" stroke-width="0.26" stroke-linecap="round" data-cam="ARQ-TERRENO" data-vs="1"/>' : "";
}
function x(D, E, F) {
if (!E.fundo) return; var G = Infinity, H = Infinity, I = -Infinity, J = -Infinity, K = E.janela;
E.caminhos.forEach(function (O) { O.partes.forEach(function (P) { var Q = q(P); G = Math.min(G, Q[0]); H = Math.min(H, Q[1]); I = Math.max(I, Q[2]); J = Math.max(J, Q[3]); }); });
if (K) { G = Math.max(G, K[0]); H = Math.max(H, K[1]); I = Math.min(I, K[2]); J = Math.min(J, K[3]); }
if (!(I - G > 0.05 && J - H > 0.05)) return;
var L = E.fundo({ x0: G, y0: H, x1: I, y1: J }); if (!L) return;
var M = F(L.x, L.y), N = F(L.x + L.w, L.y + L.h);
D.add('<image' + (L.chave ? ' data-im="' + L.chave + '"' : "") + ' x="' + d(Math.min(M[0], N[0])) + '" y="' + d(Math.min(M[1], N[1])) + '" width="' + d(Math.abs(N[0] - M[0])) + '" height="' + d(Math.abs(N[1] - M[1])) + '" preserveAspectRatio="none" href="' + L.url + '"/>');
}
function y(D, E, F, G, H) {
if (!E) return 0;
H = H || {}; var I = {}, J = H.humanizada ? null : E.visual;
if (J && !H.apoio) x(D, E, F);
var K = 0, L = H.livre === false ? null : (a.ArqDesenho || (typeof require === "function" ? require("./arqdesenho.js") : null)); L = L && L.ocupar;
(H.fachada && !J ? u(E.caminhos) : E.caminhos).forEach(function (M) {
var N = M.mm, O = M.cor, P = M.fill;
var Q = M.cam === "ARQ-MOVEL" || M.cam === "ARQ-LOUCA";
if (M.daCasa) { Q = false; if (O) O = "#50565c"; }
if (J) {
if (M.cam === "ARQ-PROJECAO" && O) O = J.meio;
if (H.apoio) { N = Math.min(N, M.corte ? 0.25 : 0.1); O = O ? J.meio : null; if (P || M.solo) P = M.corte && !M.solo ? J.papel : null; if (!O && !P) return; }
} else {
if (H.fachada) N = Q ? 0.07 : (/Walls|Roofs|Framing|Columns/i.test(M.cat) ? (G > 10.5 ? 0.25 : 0.18) : (M.cam === "ARQ-VAO" ? 0.15 : 0.13));
if (H.fachada && Q && O) O = "#9aa1a8";
if (H.fundo && Q && !M.corte) { N = 0.09; if (O) O = "#80868d"; }
if (H.deCima) { N = Q ? 0.09 : (/Walls|Roofs|Framing|Columns/i.test(M.cat) ? 0.25 : 0.13); if (Q && O) O = "#8d949b"; }
if (H.humanizada) { P = null; N = 0.1; if (!O) return; O = M.cam === "ARQ-VAO" ? "#2b2b2b" : "#4d5157"; }
if (H.apoio) { N = Math.min(N, M.corte ? 0.25 : 0.13); if (O) O = M.corte ? "#4a4f55" : "#8d949b"; if (P && !/^#f+$/i.test(P)) P = "#e9e9e9"; }
}
var R = ' fill="' + (P || "none") + '"' + (P && M.partes.length > 1 ? ' fill-rule="evenodd"' : "") +
(O ? ' stroke="' + O + '" stroke-width="' + d(N) + '" stroke-linejoin="miter" stroke-miterlimit="4"' + (M.traco ? ' stroke-dasharray="' + d(Math.max(1, Math.min(3, M.traco[0] * G))) + " " + d(Math.max(0.7, Math.min(2, M.traco[1] * G))) + '"' : "") : ' stroke="none"') + ' data-cam="' + M.cam + '"' + (J ? ' data-vs="1"' : "");
var S = [];
M.partes.forEach(function (T) {
var U = [], V = null, W, X = T.p.length, Y = Q && (H.fachada || H.fundo) ? 0.12 : 0.02;
if (Y > 0.1) { var Z = q(T); if ((Z[2] - Z[0]) * G < 0.3 && (Z[3] - Z[1]) * G < 0.3) return; }
for (W = 0; W < X; W++) { var _ = F(T.p[W][0], T.p[W][1]); if (V && W < X - 1 && Math.abs(_[0] - V[0]) < Y && Math.abs(_[1] - V[1]) < Y) continue; U.push(d(_[0]) + " " + d(_[1])); V = _; }
if (U.length > 1 && !(U.length === 2 && U[0] === U[1])) S.push({ u: U, f: T.f });
});
if (Q && (H.fachada || H.fundo) && !P && !M.corte && S.length > 1) {
S.forEach(function (T) { T.L = v(T.u); }); S.sort(function (T, U) { return U.L - T.L; });
S = S.filter(function (T) { return t(I, T.u); });
}
if (!S.length) return;
if (M.pontos) { if (!H.apoio) D.add(w(S.map(function (T) { return T.u.map(function (U) { U = U.split(" "); return [+U[0], +U[1]]; }); }), J ? J.chao.cor : "#8a8a8a")); return; }
if (L && !M.solo && !/Floors|Topography|Site/i.test(M.cat)) S.forEach(function (T) {
var U = null, V, W = T.u.length;
for (V = 0; V < W + (T.f ? 1 : 0); V++) { var X = T.u[V % W].split(" "), Y = [+X[0], +X[1]]; if (U) L(D, U[0], U[1], Y[0], Y[1]); U = Y; }
});
if (S.length === 1) D.add("<" + (S[0].f ? "polygon" : "polyline") + ' points="' + S[0].u.map(function (T) { return T.replace(" ", ","); }).join(" ") + '"' + R + "/>");
else D.add('<path d="' + S.map(function (T) { return "M" + T.u.join("L") + (T.f ? "Z" : ""); }).join("") + '"' + R + "/>");
K++;
});
return K;
}
var z = "d2v-arq-vista-prancha", A = /^IFC(PIPE|DUCT|CABLE|VALVE|FLOWFITTING|FLOWSEGMENT|FLOWCONTROLLER)/i;
function B(D) {
var E = a.Bim2D, F = a.Desenho2D, G = a.BIM, H = a.BimModeloVista, I = a.BimFolhaUI;
if (!E || !F || !F.svg || !G || !G.vista2d || !H || !H.ativo || !H.ativo() || !I || !I.semTuboDados) return null;
var J = {}, K = {}, L = {}, M = a.BimVisual, N = D && M && M.existe(D.id) ? D.id : null, O;
function P(S) {
var T = JSON.stringify([S.tipo, S.y, S.corte, S.abaixo, S.semAcima, S.ax, S.az, S.bx, S.bz, S.prof, S.elevacao, S.ocultar ? Object.keys(S.ocultar) : null]);
if (J[T]) return J[T];
var U = H.estado(), V = S.tipo === "planta" ? "planta" : (S.elevacao ? "elevacao" : "corte"), W = U.vistas[z], X = null;
var Y = H.normVista ? H.normVista(H.vistaPadrao(V)) : H.vistaPadrao(V); Y.id = z; Y.disciplina = "arquitetura"; Y.discExp = true; Y.nivelDetalhe = "medio"; Y.escala = S.den || 50;
U.vistas[z] = Y;
try {
var Z = H.defExtracao(z), _, $ = S.y + S.corte;
if (S.tipo === "planta") {
_ = { tipo: "planta", yCorte: $, yFundo: S.y - (S.abaixo > 0 ? S.abaixo : 0.05) };
if (!S.semAcima) { var aa = { id: z, tipo: "planta", nome: "", nivel: { id: "", nome: "", y: S.y }, altura: S.corte, abaixo: 0.05 }; _.acimaTopo = E.acimaTopo(aa, $); _.acimaTopoCob = E.acimaTopoCob(aa, $); }
} else _ = { tipo: "corte", ax: S.ax, az: S.az, bx: S.bx, bz: S.bz, inv: false, prof: S.prof > 0 ? S.prof : null, elevacao: !!S.elevacao };
Object.keys(Z).forEach(function (ea) { _[ea] = Z[ea]; });
_.disciplina = "arquitetura";
_.nivelInst = "baixo"; _.instSombra = false;
var ba = _.p6Ocultar, ca = S.ocultar || {};
_.p6Ocultar = function (ea) { ea = ea || {}; return A.test(c(ea.tipo)) || (ea.expressID != null && !!ca[c(ea.expressID).replace(/^CAPA-/, "")]) || (typeof ba === "function" ? ba(ea) : false); };
var da = G.vista2d(_);
if (da && da.ok) { X = H.posExtracao(z, da, null); X = { b: X, p6: H.extraSvg(z, X, { titulo: "" }).p6, oculta: _.p6Ocultar }; }
} finally { if (W) U.vistas[z] = W; else delete U.vistas[z]; }
return (J[T] = X);
}
function Q(S) {
var T = JSON.stringify([S.tipo, S.y, S.corte, S.abaixo, S.semAcima, S.ax, S.az, S.bx, S.bz, S.prof, S.elevacao, S.den, S.ocultar ? Object.keys(S.ocultar) : null]);
if (!K[T]) {
var U = P(S); if (!U || !U.b) return null;
var V = U.b, W = I.semTuboDados({ tipo: V.tipo, cortes: V.cortes, linhas: V.linhas, linhasK: V.linhasK, linhasIfc: V.linhasIfc, portas: V.portas, acima: V.acima, chao: V.chao }, true);
var X = { titulo: "", porCategoria: true, p6: I._semFita ? I._semFita(U.p6, z, true) : U.p6 }; W.p6Estilos = X.p6 && X.p6.estilos;
var Y = { escala: S.den || 50, cotas: false, niveis: false, titulo: false, marcasCorte: false, identAmbiente: false, parede: "cinza", grafico: 1 };
if (N) { Y.visual = N; Y.visualTipo = S.tipo === "planta" ? "planta" : S.elevacao ? "elevacao" : "corte"; Y.visualCotas = false; }
var Z = F.svg(W, Y, X);
K[T] = k(Z && Z.svg);
if (N) { K[T].visual = M.ler(N, Y.visualTipo); if (K[T].visual.fundo) K[T].fundo = R(U, K[T].visual, S, T); }
}
var _ = K[T]; if (!_.caminhos.length) return null;
if (!S.so) return _;
return n(_, { caminhos: _.caminhos.filter(function ($) { return S.so.test($.cat); }), caixa: _.caixa, descartados: _.descartados });
}
function R(S, T, U, V) {
return function (W) {
var X = S.b, Y = V + JSON.stringify(W), Z, _; if (L[Y] !== undefined) return L[Y]; L[Y] = null; if (!X.quadro || !G.fundoVista) return null;
Z = { jpeg: true, escala: U.den || 50, papel: T.papel, oculta: function ($) { return !!(S.oculta && S.oculta($)); } };
if (X.chao && X.chao.segs && X.chao.segs.length) Z.chaoY = X.quadro.O[1] - Math.max.apply(null, X.chao.segs.map(function ($) { return Math.max($[1], $[3]); }));
else if (U.elevacao && E._chaoFachada && E._chaoFachada() != null) Z.chaoY = E._chaoFachada();
Z.aguaCortada = !!(X.chao && X.chao.segs && X.chao.segs.some(function ($) { return $[4]; }));
try { _ = G.fundoVista(X.quadro, W, T.fundo, Z); } catch ($) { _ = null; }
if (_ && _.ok) { _.chave = O.guardar ? O.guardar(_.url, _.px[0], _.px[1]) : null; L[Y] = _; }
return L[Y];
};
}
O = {
visual: N ? { id: N, cotas: D.cotas } : null,
semModelo: function () { return N ? B(null) : O; },
planta: function (S) { return Q({ tipo: "planta", y: +S.y || 0, corte: S.corte > 0 ? S.corte : 1.2, abaixo: S.abaixo, semAcima: !!S.semAcima, den: S.den, so: S.so, ocultar: S.ocultar }); },
corte: function (S) { return Q({ tipo: "corte", ax: S.ax, az: S.az, bx: S.bx, bz: S.bz, prof: S.prof, elevacao: !!S.elevacao, den: S.den, so: S.so }); }
};
return O;
}
var C = { provedor: B, achatar: k, partes: i, recortar: o, filtrar: p, caixaParte: q, semProjecaoColada: r, desenhar: y, camada: e };
a.ArqVista = C;
if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
