/*RA:e7fbfb472382d2d49846b251e26777e7:5b255871fe47ad300e5f1bef6498fef5*/
(function (a) {
"use strict";
function b(E) { return Array.isArray(E) ? E : []; }
function c(E) { return E == null ? "" : String(E); }
function d(E) { return String(Math.round(E * 1000) / 1000); }
function e(E, F, G) {
if (/d2-acima/.test(G)) return "ARQ-PROJECAO";
if (/d2-chao/.test(G)) return "ARQ-TERRENO";
if (/Topography|Site|Toposolid/i.test(E)) return F ? "ARQ-TERRENO" : "ARQ-VISTA";
if (/Doors|Windows|Curtain|Mullion|Panels/i.test(E)) return "ARQ-VAO";
if (/Plumbing|SpecialityEquipment/i.test(E)) return "ARQ-LOUCA";
if (/Furniture|Casework|Planting|Entourage|GenericModel|Lighting|Appliance|Mechanical|Electrical/i.test(E)) return "ARQ-MOVEL";
return F ? "ARQ-PAREDE" : "ARQ-VISTA";
}
function f(E) { var F = {}; E.replace(/([\w:-]+)="([^"]*)"/g, function (G, H, I) { F[H] = I; return ""; }); return F; }
function g(E, F) {
var G = new RegExp("(?:^|;)\\s*" + F + "\\s*:\\s*([^;]+)").exec(c(E.style)), H = G ? G[1] : E[F];
if (H == null) return null;
var I = /var\(\s*--[\w-]+\s*,\s*([^)]+)\)/.exec(H); H = (I ? I[1] : H).trim();
if (/^url\(/.test(H)) return "url";
return H;
}
function h(E, F, G, H, I, J, K) {
F = Math.abs(F); G = Math.abs(G);
if (!(F > 1e-9) || !(G > 1e-9) || (E[0] === K[0] && E[1] === K[1])) return [K];
var L = H * Math.PI / 180, M = Math.cos(L), N = Math.sin(L), O = (E[0] - K[0]) / 2, P = (E[1] - K[1]) / 2;
var Q = M * O + N * P, R = -N * O + M * P, S = Q * Q / (F * F) + R * R / (G * G);
if (S > 1) { F *= Math.sqrt(S); G *= Math.sqrt(S); }
var T = F * F * G * G - F * F * R * R - G * G * Q * Q, U = F * F * R * R + G * G * Q * Q, V = (I === J ? -1 : 1) * Math.sqrt(Math.max(0, T / U));
var W = V * F * R / G, X = -V * G * Q / F, Y = M * W - N * X + (E[0] + K[0]) / 2, Z = N * W + M * X + (E[1] + K[1]) / 2;
var _ = Math.atan2((R - X) / G, (Q - W) / F), $ = Math.atan2((-R - X) / G, (-Q - W) / F), aa = $ - _;
if (J && aa < 0) aa += 2 * Math.PI; if (!J && aa > 0) aa -= 2 * Math.PI;
var ba = Math.max(3, Math.ceil(Math.abs(aa) / (Math.PI / 18))), ca = [], da, ea;
for (da = 1; da < ba; da++) { ea = _ + aa * da / ba; ca.push([Y + F * Math.cos(ea) * M - G * Math.sin(ea) * N, Z + F * Math.cos(ea) * N + G * Math.sin(ea) * M]); }
ca.push(K); return ca;
}
function i(E) {
var F = [], G = null, H = [0, 0], I = [0, 0], J = c(E).match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g) || [], K = 0, L = "", M = true;
function N() { var Z = parseFloat(J[K++]); if (!isFinite(Z)) M = false; return Z; }
function O() { if (G && G.p.length > 1) F.push(G); G = null; }
function P(Z, _) {
if (!G) G = { p: [H], f: false };
if (Math.abs(Z - H[0]) > 1e-7 || Math.abs(_ - H[1]) > 1e-7) G.p.push([Z, _]);
H = [Z, _];
}
while (K < J.length && M) {
if (/[a-zA-Z]/.test(J[K])) L = J[K++]; else if (!L) return null;
var Q = L === L.toLowerCase(), R = L.toUpperCase(), S, T;
if (R === "Z") { if (G) { G.f = true; O(); } H = I.slice(); L = ""; continue; }
if (R === "M") {
S = N() + (Q ? H[0] : 0); T = N() + (Q ? H[1] : 0);
if (!(G && Math.abs(S - H[0]) < 1e-7 && Math.abs(T - H[1]) < 1e-7)) { O(); H = [S, T]; I = [S, T]; }
L = Q ? "l" : "L"; continue;
}
if (R === "L") { S = N() + (Q ? H[0] : 0); T = N() + (Q ? H[1] : 0); P(S, T); }
else if (R === "H") { S = N() + (Q ? H[0] : 0); P(S, H[1]); }
else if (R === "V") { T = N() + (Q ? H[1] : 0); P(H[0], T); }
else if (R === "A") {
var U = N(), V = N(), W = N(), X = N(), Y = N(); S = N() + (Q ? H[0] : 0); T = N() + (Q ? H[1] : 0);
h(H, U, V, W, X, Y, [S, T]).forEach(function (Z) { P(Z[0], Z[1]); });
} else return null;
}
O();
return M ? F : null;
}
var j = "#c9c9c9";
function k(E) {
var F = /<(\/?)(g|defs|path|pattern|text|clipPath)\b([^>]*?)(\/?)>/g, G, H = [], I = [], J = [], K = [Infinity, Infinity, -Infinity, -Infinity], L = 0;
function M() { for (var Z = 0; Z < H.length; Z++) if (H[Z]) return true; return false; }
while ((G = F.exec(c(E)))) {
var N = G[2], O;
if (N !== "path") {
if (N === "text" && !G[1] && /d2-esc-tx/.test(G[3]) && !M()) {
var P = /translate\(([-\d.e]+) ([-\d.e]+)\).*?scale\((?:[-\d.e]+ )?([-\d.e]+)\)/.exec(G[3]), Q = c(E).slice(F.lastIndex, c(E).indexOf("<", F.lastIndex));
if (P && Q) J.push({ x: +P[1], y: +P[2], h: +P[3] * 100, t: Q, cor: g(f(G[3]), "fill"), quebra: /d2-esc-fundo/.test(c(E).slice(Math.max(0, G.index - 260), G.index).split("</").pop()) });
}
if (G[1]) H.pop();
else if (!G[4]) H.push(N !== "g" || /d2-acima-rot|d2-proj-legenda|d2-amb|d2-cota|d2-nivel|d2-tit|d2-marca|d2-norte/.test(G[3]));
continue;
}
if (M()) continue;
O = f(G[3]);
var R = i(O.d); if (!R) { L++; continue; }
R = R.filter(function (Z) { return Z.p.length > 1; }); if (!R.length) continue;
var S = c(O["class"]), T = c(O["data-cat"]), U = /d2-corte|d2-p6-contorno/.test(S), V = g(O, "stroke"), W = g(O, "fill");
if (V == null) V = "#111111"; if (V === "none" || O["stroke-opacity"] === "0") V = null;
if (W === "url") W = j;
if (W == null || W === "none") W = null;
if (!V && !W) continue;
R.forEach(function (Z) { Z.p.forEach(function (_) { if (_[0] < K[0]) K[0] = _[0]; if (_[1] < K[1]) K[1] = _[1]; if (_[0] > K[2]) K[2] = _[0]; if (_[1] > K[3]) K[3] = _[1]; }); });
var X = c(O["data-traco"]).trim().split(/[\s,]+/).map(Number);
I.push({ cam: e(T, U, S), cat: T, corte: U, mm: +O["data-mm"] || 0.13, cor: V, fill: W, traco: X.length >= 2 && X[0] > 0 && X[1] > 0 ? X : null, partes: R });
if (/d2-vs-chao/.test(S)) { var Y = I[I.length - 1]; Y.cam = "ARQ-TERRENO"; Y.solo = true; if (/url\(/.test(c(O.fill))) { Y.fill = null; Y.pontos = true; } }
}
return { caminhos: I, caixa: I.length ? K : null, descartados: L, textos: J };
}
function l(E, F, G) {
var H = 0, I = 1, J = F[0] - E[0], K = F[1] - E[1], L = [-J, J, -K, K], M = [E[0] - G[0], G[2] - E[0], E[1] - G[1], G[3] - E[1]];
for (var N = 0; N < 4; N++) {
if (Math.abs(L[N]) < 1e-12) { if (M[N] < 0) return null; continue; }
var O = M[N] / L[N]; if (L[N] < 0) { if (O > I) return null; if (O > H) H = O; } else { if (O < H) return null; if (O < I) I = O; }
}
return [[E[0] + H * J, E[1] + H * K], [E[0] + I * J, E[1] + I * K]];
}
function m(E, F) {
[[0, F[0], 1], [0, F[2], -1], [1, F[1], 1], [1, F[3], -1]].forEach(function (G) {
var H = G[0], I = G[1], J = G[2], K = [], L;
for (L = 0; L < E.length; L++) {
var M = E[L], N = E[(L + 1) % E.length], O = (M[H] - I) * J, P = (N[H] - I) * J;
if (O >= 0) K.push(M);
if ((O >= 0) !== (P >= 0)) { var Q = O / (O - P); K.push([M[0] + (N[0] - M[0]) * Q, M[1] + (N[1] - M[1]) * Q]); }
}
E = K;
});
return E;
}
function n(E, F, G) { F.textos = ((E && E.textos) || []).filter(function (H) { return !G || (H.x > G[0] && H.x < G[2] && H.y > G[1] && H.y < G[3]); }); if (E && E.visual) { F.visual = E.visual; F.fundo = E.fundo; F.janela = G || E.janela; } return F; }
function o(E, F) {
if (!E) return null;
var G = [];
E.caminhos.forEach(function (H) {
var I = H.partes.every(function (M) { return M.p.every(function (N) { return N[0] >= F[0] && N[0] <= F[2] && N[1] >= F[1] && N[1] <= F[3]; }); });
if (I) { G.push(H); return; }
function J(M, N, O) { if (M.length) G.push({ cam: H.cam, cat: H.cat, corte: H.corte, mm: H.mm, cor: N, fill: O, traco: H.traco, partes: M, solo: H.solo, pontos: H.pontos }); }
if (H.fill || H.pontos) { var K = []; H.partes.forEach(function (M) { var N = m(M.p, F); if (N.length > 2) K.push({ p: N, f: true }); }); J(K, null, H.fill); }
if (H.cor) {
var L = [];
H.partes.forEach(function (M) {
var N = null, O, P = M.p.length;
for (O = 0; O + 1 < P + (M.f ? 1 : 0); O++) {
var Q = l(M.p[O], M.p[(O + 1) % P], F);
if (!Q) { N = null; continue; }
if (N && Math.abs(N.p[N.p.length - 1][0] - Q[0][0]) < 1e-7 && Math.abs(N.p[N.p.length - 1][1] - Q[0][1]) < 1e-7) N.p.push(Q[1]);
else { N = { p: Q, f: false }; L.push(N); }
}
});
J(L.filter(function (M) { return M.p.length > 1; }), H.cor, null);
}
});
return n(E, { caminhos: G, caixa: E.caixa, descartados: E.descartados }, F);
}
function p(E, F) {
if (!E) return null;
var G = [];
E.caminhos.forEach(function (H) {
var I = H.partes.filter(function (J) { return F(J, H); }); if (!I.length) return;
if (I.length === H.partes.length) { G.push(H); return; }
G.push({ cam: H.cam, cat: H.cat, corte: H.corte, mm: H.mm, cor: H.cor, fill: H.fill, traco: H.traco, partes: I, solo: H.solo, pontos: H.pontos });
});
return n(E, { caminhos: G, caixa: E.caixa, descartados: E.descartados });
}
function q(E) { var F = [Infinity, Infinity, -Infinity, -Infinity]; E.p.forEach(function (G) { if (G[0] < F[0]) F[0] = G[0]; if (G[1] < F[1]) F[1] = G[1]; if (G[0] > F[2]) F[2] = G[0]; if (G[1] > F[3]) F[3] = G[1]; }); return F; }
function r(E, F) {
F = F || 0.07;
var G = [];
E.caminhos.forEach(function (J) {
if (J.cam !== "ARQ-PAREDE") return;
J.partes.forEach(function (K) { var L = K.p.length, M; for (M = 0; M + 1 < L + (K.f ? 1 : 0); M++) { var N = K.p[M], O = K.p[(M + 1) % L]; if (Math.abs(N[0] - O[0]) + Math.abs(N[1] - O[1]) > 0.02) G.push([N, O]); } });
});
if (!G.length) return E;
function H(J) {
for (var K = 0; K < G.length; K++) {
var L = G[K][0], M = G[K][1];
if (J[0] < Math.min(L[0], M[0]) - F || J[0] > Math.max(L[0], M[0]) + F || J[1] < Math.min(L[1], M[1]) - F || J[1] > Math.max(L[1], M[1]) + F) continue;
var N = M[0] - L[0], O = M[1] - L[1], P = N * N + O * O, Q = Math.max(0, Math.min(1, ((J[0] - L[0]) * N + (J[1] - L[1]) * O) / P)), R = J[0] - L[0] - Q * N, S = J[1] - L[1] - Q * O;
if (R * R + S * S <= F * F) return true;
}
return false;
}
var I = [];
E.caminhos.forEach(function (J) {
if (J.cam !== "ARQ-PROJECAO" || J.fill) { I.push(J); return; }
var K = [];
J.partes.forEach(function (L) {
var M = L.p.length, N = null, O, P;
for (O = 0; O + 1 < M + (L.f ? 1 : 0); O++) {
var Q = L.p[O], R = L.p[(O + 1) % M], S = Math.sqrt((R[0] - Q[0]) * (R[0] - Q[0]) + (R[1] - Q[1]) * (R[1] - Q[1])), T = Math.max(1, Math.ceil(S / 0.15)), U = Q, V = H(Q);
for (P = 1; P <= T; P++) {
var W = [Q[0] + (R[0] - Q[0]) * P / T, Q[1] + (R[1] - Q[1]) * P / T], X = H(W);
if (X && V) N = null;
else if (N) { if (P > 1) N.p[N.p.length - 1] = W; else N.p.push(W); }
else { N = { p: [U, W], f: false }; K.push(N); }
U = W; V = X;
}
}
});
K = K.filter(function (L) { var M = q(L); return M[2] - M[0] + M[3] - M[1] > 0.12; });
if (K.length) I.push({ cam: J.cam, cat: J.cat, corte: J.corte, mm: J.mm, cor: J.cor, fill: null, traco: J.traco, partes: K });
});
return n(E, { caminhos: I, caixa: E.caixa, descartados: E.descartados });
}
var s = 0.2;
function t(E, F) {
var G, H, I = null, J = [], K = 0;
for (G = 0; G < F.length; G++) {
var L = F[G].split(" "), M = [+L[0], +L[1]];
if (I) { var N = Math.sqrt((M[0] - I[0]) * (M[0] - I[0]) + (M[1] - I[1]) * (M[1] - I[1])), O = Math.max(1, Math.ceil(N / s)); for (H = 0; H <= O; H++) { var P = Math.round((I[0] + (M[0] - I[0]) * H / O) / s) + "," + Math.round((I[1] + (M[1] - I[1]) * H / O) / s); K++; if (!E[P]) J.push(P); } }
I = M;
}
if (!K || J.length / K < 0.34) return false;
J.forEach(function (Q) { E[Q] = 1; }); return true;
}
function u(E) {
var F = [];
E.forEach(function (G) {
if (!/GenericModel|Railing/i.test(G.cat) || G.corte || !G.cor || G.fill) { F.push(G); return; }
var H = [], I = [];
G.partes.forEach(function (K) {
var L = 0, M, N = K.p.length;
for (M = 0; M < N - 1; M++) { var O = Math.abs(K.p[M + 1][0] - K.p[M][0]), P = Math.abs(K.p[M + 1][1] - K.p[M][1]); if (P < 0.005) L = Math.max(L, O / 0.8); else if (O < 0.005) L = Math.max(L, P / 1.3); }
(L >= 1 ? H : I).push(K);
});
function J(K, L) { var M = {}, N; for (N in G) if (Object.prototype.hasOwnProperty.call(G, N)) M[N] = G[N]; M.partes = K; M.daCasa = L; return M; }
if (I.length) F.push(J(I, false)); if (H.length) F.push(J(H, true));
});
return F;
}
function v(E) { var F = 0, G = null; E.forEach(function (H) { var I = H.split(" "), J = [+I[0], +I[1]]; if (G) F += Math.abs(J[0] - G[0]) + Math.abs(J[1] - G[1]); G = J; }); return F; }
function w(E, F) {
var G = "", H = 1.3;
E.forEach(function (I) {
var J = Infinity, K = -Infinity, L, M = 0; I.forEach(function (S) { J = Math.min(J, S[1]); K = Math.max(K, S[1]); });
for (L = J + 0.5; L < K; L += H, M++) {
var N = [], O, P; for (O = 0; O < I.length; O++) { var Q = I[O], R = I[(O + 1) % I.length]; if ((Q[1] > L) !== (R[1] > L)) N.push(Q[0] + (L - Q[1]) * (R[0] - Q[0]) / (R[1] - Q[1])); }
N.sort(function (S, T) { return S - T; });
for (O = 0; O + 1 < N.length; O += 2) for (P = Math.ceil((N[O] + 0.2) / H) * H + (M % 2 ? 0.65 : 0); P < N[O + 1] - 0.2; P += H) G += "M" + d(P) + " " + d(L) + "L" + d(P + 0.02) + " " + d(L);
}
});
return G ? '<path d="' + G + '" fill="none" stroke="' + F + '" stroke-width="0.26" stroke-linecap="round" data-cam="ARQ-TERRENO" data-vs="1"/>' : "";
}
function x(E, F, G) {
if (!F.fundo) return; var H = Infinity, I = Infinity, J = -Infinity, K = -Infinity, L = F.janela;
F.caminhos.forEach(function (P) { P.partes.forEach(function (Q) { var R = q(Q); H = Math.min(H, R[0]); I = Math.min(I, R[1]); J = Math.max(J, R[2]); K = Math.max(K, R[3]); }); });
if (L) { H = Math.max(H, L[0]); I = Math.max(I, L[1]); J = Math.min(J, L[2]); K = Math.min(K, L[3]); }
if (!(J - H > 0.05 && K - I > 0.05)) return;
var M = F.fundo({ x0: H, y0: I, x1: J, y1: K }); if (!M) return;
var N = G(M.x, M.y), O = G(M.x + M.w, M.y + M.h);
E.add('<image' + (M.chave ? ' data-im="' + M.chave + '"' : "") + ' x="' + d(Math.min(N[0], O[0])) + '" y="' + d(Math.min(N[1], O[1])) + '" width="' + d(Math.abs(O[0] - N[0])) + '" height="' + d(Math.abs(O[1] - N[1])) + '" preserveAspectRatio="none" href="' + M.url + '"/>');
}
function y(E, F) {
var G = [], H = {}, I = 0.03 * F, J = {};
function K(L) { while (G[L] !== L) L = G[L] = G[G[L]]; return L; }
E.forEach(function (L, M) {
G[M] = M;
[L[0], L[L.length - 1]].forEach(function (N) {
var O = Math.round(N[0] / I), P = Math.round(N[1] / I), Q, R, S;
for (Q = -1; Q <= 1; Q++) for (R = -1; R <= 1; R++) { S = H[(O + Q) + ":" + (P + R)]; if (S != null) G[K(M)] = K(S); }
H[O + ":" + P] = M;
});
});
E.forEach(function (L, M) { var N = K(M), O = J[N] || (J[N] = [Infinity, Infinity, -Infinity, -Infinity]); L.forEach(function (P) { O[0] = Math.min(O[0], P[0]); O[1] = Math.min(O[1], P[1]); O[2] = Math.max(O[2], P[0]); O[3] = Math.max(O[3], P[1]); }); });
return Object.keys(J).map(function (L) { return J[L]; }).filter(function (L) { var M = (L[2] - L[0]) * (L[3] - L[1]) / (F * F); return M > 0.3 && M < 5; });
}
function z(E, F, G, H, I) {
if (!F) return 0;
I = I || {}; var J = [], K = {}, L = I.humanizada ? null : F.visual;
if (L && !I.apoio) x(E, F, G);
var M = 0, N = I.livre === false ? null : (a.ArqDesenho || (typeof require === "function" ? require("./arqdesenho.js") : null)); N = N && N.ocupar;
(I.fachada && !L ? u(F.caminhos) : F.caminhos).forEach(function (O) {
var P = O.mm, Q = O.cor, R = O.fill;
var S = O.cam === "ARQ-MOVEL" || O.cam === "ARQ-LOUCA";
if (O.daCasa) { S = false; if (Q) Q = "#50565c"; }
if (L) {
if (O.cam === "ARQ-PROJECAO" && Q) Q = L.meio;
if (I.apoio) { P = Math.min(P, O.corte ? 0.25 : 0.1); Q = Q ? L.meio : null; if (R || O.solo) R = O.corte && !O.solo ? L.papel : null; if (!Q && !R) return; }
} else {
if (I.fachada) P = S ? 0.07 : (/Walls|Roofs|Framing|Columns/i.test(O.cat) ? (H > 10.5 ? 0.25 : 0.18) : (O.cam === "ARQ-VAO" ? 0.15 : 0.13));
if (I.fachada && S && Q) Q = "#9aa1a8";
if (I.fundo && S && !O.corte) { P = 0.09; if (Q) Q = "#80868d"; }
if (I.deCima) { P = S ? 0.09 : (/Walls|Roofs|Framing|Columns/i.test(O.cat) ? 0.25 : 0.13); if (S && Q) Q = "#8d949b"; }
if (I.humanizada) { R = null; P = 0.1; if (!Q) return; Q = O.cam === "ARQ-VAO" ? "#2b2b2b" : "#4d5157"; }
if (I.apoio) { P = Math.min(P, O.corte ? 0.25 : 0.13); if (Q) Q = O.corte ? "#4a4f55" : "#8d949b"; if (R && !/^#f+$/i.test(R)) R = "#e9e9e9"; }
}
var T = ' fill="' + (R || "none") + '"' + (R && O.partes.length > 1 ? ' fill-rule="evenodd"' : "") +
(Q ? ' stroke="' + Q + '" stroke-width="' + d(P) + '" stroke-linejoin="miter" stroke-miterlimit="4"' + (O.traco ? ' stroke-dasharray="' + d(Math.max(1, Math.min(3, O.traco[0] * H))) + " " + d(Math.max(0.7, Math.min(2, O.traco[1] * H))) + '"' : "") : ' stroke="none"') + ' data-cam="' + O.cam + '"' + (L ? ' data-vs="1"' : "");
var U = [];
O.partes.forEach(function (V) {
var W = [], X = null, Y, Z = V.p.length, _ = S && (I.fachada || I.fundo) ? 0.12 : 0.02;
if (_ > 0.1) { var $ = q(V); if (($[2] - $[0]) * H < 0.3 && ($[3] - $[1]) * H < 0.3) return; }
for (Y = 0; Y < Z; Y++) { var aa = G(V.p[Y][0], V.p[Y][1]); if (X && Y < Z - 1 && Math.abs(aa[0] - X[0]) < _ && Math.abs(aa[1] - X[1]) < _) continue; W.push(d(aa[0]) + " " + d(aa[1])); X = aa; }
if (W.length > 1 && !(W.length === 2 && W[0] === W[1])) U.push({ u: W, f: V.f });
});
if (S && (I.fachada || I.fundo) && !R && !O.corte && U.length > 1) {
U.forEach(function (V) { V.L = v(V.u); }); U.sort(function (V, W) { return W.L - V.L; });
U = U.filter(function (V) { return t(K, V.u); });
}
if (!U.length) return;
if (O.pontos) { if (!I.apoio) E.add(w(U.map(function (V) { return V.u.map(function (W) { W = W.split(" "); return [+W[0], +W[1]]; }); }), L ? L.chao.cor : "#8a8a8a")); return; }
if (N && !O.solo && !/Floors|Topography|Site/i.test(O.cat)) U.forEach(function (V) {
var W = null, X, Y = V.u.length;
for (X = 0; X < Y + (V.f ? 1 : 0); X++) { var Z = V.u[X % Y].split(" "), _ = [+Z[0], +Z[1]]; if (W) N(E, W[0], W[1], _[0], _[1]); W = _; }
});
if (/Furniture|Casework/i.test(O.cat) && !I.fachada && !I.fundo && !I.deCima) U.forEach(function (V) { J.push(V.u.map(function (W) { W = W.split(" "); return [+W[0], +W[1]]; })); });
if (U.length === 1) E.add("<" + (U[0].f ? "polygon" : "polyline") + ' points="' + U[0].u.map(function (V) { return V.replace(" ", ","); }).join(" ") + '"' + T + "/>");
else E.add('<path d="' + U.map(function (V) { return "M" + V.u.join("L") + (V.f ? "Z" : ""); }).join("") + '"' + T + "/>");
M++;
});
if (!I.fachada && !I.fundo && !I.deCima) E._moveis = (E._moveis || []).concat(y(J, H));
(I.fachada || I.fundo || I.deCima ? [] : F.textos || []).forEach(function (O) {
var P = G(O.x, O.y), Q = O.h * H, R = String(O.t).length * Q * 0.3 + 0.3, S = [P[0] - R, P[1] - Q * 0.95, P[0] + R, P[1] + Q * 0.22];
if (O.quebra) E.add('<rect x="' + d(S[0]) + '" y="' + d(S[1]) + '" width="' + d(S[2] - S[0]) + '" height="' + d(S[3] - S[1]) + '" fill="' + (L ? L.papel : "#ffffff") + '" stroke="none"/>');
(E.mascaras = E.mascaras || []).push(S); E.texto(P[0], P[1], O.t, Q, { al: "C", cor: L ? L.meio : I.apoio ? "#8d949b" : null, peso: 0 });
});
return M;
}
var A = "d2v-arq-vista-prancha", B = /^IFC(PIPE|DUCT|CABLE|VALVE|FLOWFITTING|FLOWSEGMENT|FLOWCONTROLLER)/i;
function C(E, F, G) {
var H = a.Bim2D, I = a.Desenho2D, J = a.BIM, K = a.BimModeloVista, L = a.BimFolhaUI;
if (!H || !I || !I.svg || !J || !J.vista2d || !K || !K.ativo || !K.ativo() || !L || !L.semTuboDados) return null;
var M = {}, N = {}, O = {}, P = a.BimVisual, Q = E && P && P.existe(E.id) ? E.id : null, R;
function S(V) {
var W = JSON.stringify([V.tipo, V.y, V.corte, V.abaixo, V.semAcima, V.ax, V.az, V.bx, V.bz, V.prof, V.elevacao, V.ocultar ? Object.keys(V.ocultar) : null]);
if (M[W]) return M[W];
var X = K.estado(), Y = V.tipo === "planta" ? "planta" : (V.elevacao ? "elevacao" : "corte"), Z = X.vistas[A], _ = null;
var $ = K.normVista ? K.normVista(K.vistaPadrao(Y)) : K.vistaPadrao(Y); $.id = A; $.disciplina = "arquitetura"; $.discExp = true; $.nivelDetalhe = "medio"; $.escala = V.den || 50;
if (G) { $.vg = $.vg || {}; $.vg.OST_StructuralColumns = { visivel: true }; }
X.vistas[A] = $;
try {
var aa = K.defExtracao(A), ba, ca = V.y + V.corte;
if (V.tipo === "planta") {
ba = { tipo: "planta", yPiso: V.y, yCorte: ca, yFundo: V.y - (V.abaixo > 0 ? V.abaixo : 0.05) };
var da = { id: A, tipo: "planta", nome: "", nivel: { id: "", nome: "", y: V.y }, altura: V.corte, abaixo: 0.05 };
if (V.semAcima) { if (!(V.abaixo > 1)) ba.instTopo = H.acimaTopo(da, ca); } else { ba.acimaTopo = H.acimaTopo(da, ca); ba.acimaTopoCob = H.acimaTopoCob(da, ca); }
} else ba = { tipo: "corte", ax: V.ax, az: V.az, bx: V.bx, bz: V.bz, inv: false, prof: V.prof > 0 ? V.prof : null, elevacao: !!V.elevacao };
Object.keys(aa).forEach(function (ha) { ba[ha] = aa[ha]; });
ba.disciplina = "arquitetura"; if (V.abaixo > 0.05 && V.abaixo < 1) ba.telhadoAbaixo = V.abaixo - 0.05;
ba.nivelInst = V.tipo === "planta" ? "alto" : "baixo"; ba.instSombra = false;
var ea = ba.p6Ocultar, fa = V.ocultar || {};
ba.p6Ocultar = function (ha) { ha = ha || {}; return B.test(c(ha.tipo)) || (ha.expressID != null && !!fa[c(ha.expressID).replace(/^CAPA-/, "")]) || (typeof ea === "function" ? ea(ha) : false); };
var ga = J.vista2d(ba);
if (ga && ga.ok) { _ = K.posExtracao(A, ga, null); _ = { b: _, p6: K.extraSvg(A, _, { titulo: "" }).p6, oculta: ba.p6Ocultar }; }
} finally { if (Z) X.vistas[A] = Z; else delete X.vistas[A]; }
return (M[W] = _);
}
function T(V) {
var W = JSON.stringify([V.tipo, V.y, V.corte, V.abaixo, V.semAcima, V.ax, V.az, V.bx, V.bz, V.prof, V.elevacao, V.den, V.ocultar ? Object.keys(V.ocultar) : null]);
if (!N[W]) {
var X = S(V); if (!X || !X.b) return null;
var Y = X.b, Z = L.semTuboDados({ tipo: Y.tipo, cortes: Y.cortes, linhas: Y.linhas, linhasK: Y.linhasK, linhasIfc: Y.linhasIfc, portas: Y.portas, escadas: Y.escadas, acima: Y.acima, chao: Y.chao }, true);
var _ = { titulo: "", porCategoria: true, p6: L._semFita ? L._semFita(X.p6, A, true) : X.p6 }; Z.p6Estilos = _.p6 && _.p6.estilos;
var $ = { escala: V.den || 50, cotas: false, niveis: false, titulo: false, marcasCorte: false, identAmbiente: false, parede: "cinza", grafico: 1 };
var aa = !!(F && !Q && L.paredeDaTela);
if (aa) { L.paredeDaTela($); if (_.p6) { _.p6 = L.linhasDaTela(_.p6); Z.p6Estilos = _.p6.estilos; } }
if (Q) { $.visual = Q; $.visualTipo = V.tipo === "planta" ? "planta" : V.elevacao ? "elevacao" : "corte"; $.visualCotas = false; }
var ba = I.svg(Z, $, _);
N[W] = k(aa && ba ? L.projecaoDaTela(ba.svg) : ba && ba.svg);
if (Q) { N[W].visual = P.ler(Q, $.visualTipo); if (N[W].visual.fundo) N[W].fundo = U(X, N[W].visual, V, W); }
}
var ca = N[W]; if (!ca.caminhos.length) return null;
if (!V.so) return ca;
return n(ca, { caminhos: ca.caminhos.filter(function (da) { return V.so.test(da.cat); }), caixa: ca.caixa, descartados: ca.descartados });
}
function U(V, W, X, Y) {
return function (Z) {
var _ = V.b, $ = Y + JSON.stringify(Z), aa, ba; if (O[$] !== undefined) return O[$]; O[$] = null; if (!_.quadro || !J.fundoVista) return null;
aa = { jpeg: true, escala: X.den || 50, papel: W.papel, oculta: function (ca) { return !!(V.oculta && V.oculta(ca)); } };
if (_.chao && _.chao.segs && _.chao.segs.length) aa.chaoY = _.quadro.O[1] - Math.max.apply(null, _.chao.segs.map(function (ca) { return Math.max(ca[1], ca[3]); }));
else if (X.elevacao && H._chaoFachada && H._chaoFachada() != null) aa.chaoY = H._chaoFachada();
aa.aguaCortada = !!(_.chao && _.chao.segs && _.chao.segs.some(function (ca) { return ca[4]; }));
try { ba = J.fundoVista(_.quadro, Z, W.fundo, aa); } catch (ca) { ba = null; }
if (ba && ba.ok) { ba.chave = R.guardar ? R.guardar(ba.url, ba.px[0], ba.px[1]) : null; O[$] = ba; }
return O[$];
};
}
R = {
visual: Q ? { id: Q, cotas: E.cotas } : null, daTela: !!(F && !Q),
semModelo: function () { return Q ? C(null, F, G) : R; },
planta: function (V) { return T({ tipo: "planta", y: +V.y || 0, corte: V.corte > 0 ? V.corte : 1.2, abaixo: V.abaixo, semAcima: !!V.semAcima, den: V.den, so: V.so, ocultar: V.ocultar }); },
corte: function (V) { return T({ tipo: "corte", ax: V.ax, az: V.az, bx: V.bx, bz: V.bz, prof: V.prof, elevacao: !!V.elevacao, den: V.den, so: V.so }); }
};
return R;
}
var D = { provedor: C, achatar: k, partes: i, recortar: o, filtrar: p, caixaParte: q, semProjecaoColada: r, desenhar: z, camada: e };
a.ArqVista = D;
if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
