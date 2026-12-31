/*RA:b7409dd0d9a1f0df8f56aeee0435dd9c:d00f91ee53c97e7b0bc9dc542a40c5fa*/
(function (a) {
"use strict";
var b = Math.PI, c = b * 2, d = b / 180;
function e(z, A) { if (a[z]) return a[z]; if (typeof require === "function") { try { return require(A); } catch (B) { return null; } } return null; }
function f() { return e("HidPecaFoto", "./hidpecafoto.js"); }
function g() { return e("EleFotoDin", "./elefotodin.js"); }
function h() { return e("EleFotoLum", "./elefotolum.js").util; }
function i(z, A, B) { return z.map(function (C) { return B.indexOf(C[0]) < 0 || !A ? C : [C[0], C[1], C[2], A].concat(C.slice(4)); }); }
var j = { 1: "polipropileno preto da caixa", 2: "plástico marrom da arandela" };
function k(z, A) {
var B = f(), C, D; B.abrir(z); z.luz = true;
function E(H) { return Math.max.apply(null, H.map(function (I) { return Math.abs(I[0]); })); }
C = A.map(function (H) { var I = H[0](H[1]); return { p: I, a: B.anel(z, I.map(function (J) { return [J[0], J[1], H[2], H[3] || 0]; })) }; });
for (D = 0; D < C.length; D++) {
var F = C[D], G = C[(D + 1) % C.length]; if (F.p.length === G.p.length) { B.liga(z, F.a, G.a); continue; }
(function (H, I) {
var J = E(H.p) >= E(I.p), K = J ? H : I, L = J ? I : H, M = K.p.length;
B.chapa.triangular(K.p.concat(L.p), K.p.map(function (N, O) { return O; }), [L.p.map(function (N, O) { return M + O; })]).forEach(function (N) { var O = N.map(function (P) { return P < M ? K.a.i + P : L.a.i + P - M; }); if (J) B.tri(z, O[0], O[1], O[2]); else B.tri(z, O[0], O[2], O[1]); });
})(F, G);
}
B.fechar(z);
}
function l(z, A, B, C) {
var D = f(), E = f().chapa, F = E.area(A) < 0 ? A.slice().reverse() : A; D.abrir(z);
var G = D.anel(z, F.map(function (I) { return [I[0], B, I[1], 0]; })), H = D.anel(z, F.map(function (I) { return [I[0], C, I[1], 0]; })); D.liga(z, G, H);
E.triangular(F, F.map(function (I, J) { return J; }), []).forEach(function (I) { D.tri(z, G.i + I[0], G.i + I[2], G.i + I[1]); D.tri(z, H.i + I[0], H.i + I[1], H.i + I[2]); }); D.fechar(z);
}
var m = [["corpo", "corpo", "Perfil de trás", "Plástico branco"], ["difusor", "difusor", "Difusor", "difusor leitoso"], ["ponta", "ponta", "Ponteiras", "Plástico branco"], ["metal", "parafusos", "Parafusos das ponteiras", "aço galvanizado estampado"], ["escuro", "gravacao", "Fendas", "borracha preta", "plana"], ["cabo", "cabo", "Cabo de alimentação", "borracha preta"]];
function n(z, A) {
var B = h(), C = B.novas(m), D = z.L * 1000, E = z.W * 1000, F = z.H * 1000, G = f().chapa.virado, H = g().barra, I = A === 0 ? 12 : A === 1 ? 5 : 2;
B.mede({ comprimento: [D, 250, 3200], largura: [E, 25, 200], altura: [F, 15, 120] });
var J = A === 2 ? [[0, 0.335], [0.86, 0.5]] : [[0, 0.335], [0.3, 0.372], [0.55, 0.42], [0.78, 0.48], [0.84, 0.497], [0.87, 0.5]];
function K(S) { for (var T = 1; T < J.length; T++) if (S <= J[T][0] + 1e-9) { var U = J[T - 1], V = J[T], W = (S - U[0]) / (V[0] - U[0]); return U[1] + (V[1] - U[1]) * W; } return 0.5; }
function L(S, T) {
var U = [], V, W; J.forEach(function (_) { if (_[0] > S + 0.01) U.push([_[0] * F, _[1] * E - T]); });
V = [[S * F, K(S) * E - T], [S * F, -K(S) * E + T]]; U.forEach(function (_) { V.push([_[0], -_[1]]); });
var X = E / 2 - T, Y = 0.87 * F; for (W = 1; W < I; W++) { var Z = -1 + 2 * W / I; V.push([Y + (F - T - Y) * (1 - Math.pow(Math.abs(Z), 2.4)), X * Z]); }
U.slice().reverse().forEach(function (_) { V.push([_[0], _[1]]); });
return G(V);
}
var M = Math.min(64.5, D * 0.14), N = D / 2, O = N - M, P = 0.38;
if (A === 2) { H(C.ponta, L(0, 0), -N, N, 0); H(C.difusor, L(0.5, 0), -O, O, 0); C.difusor.v.forEach(function (S) { S[2] += 0.4; }); return [B.noTeto(C), m]; }
H(C.difusor, L(P, 0.7), -O - 1, O + 1, 0);
var Q = [[0, 0.33], [0.1, 0.34], [0.1, 0.26], [0.2, 0.26], [0.2, 0.355], [0.27, 0.363], [0.27, 0.31], [0.33, 0.31], [0.33, 0.375], [0.379, 0.385]].map(function (S) { return [S[0] * F, S[1] * E]; });
H(C.corpo, G((A === 0 ? Q : [Q[0], Q[9]]).concat((A === 0 ? Q.slice().reverse() : [Q[9], Q[0]]).map(function (S) { return [S[0], -S[1]]; }))), -O - 1, O + 1, 0);
[-1, 1].forEach(function (S) {
var T = S * O, U = S * (N - 4.2), V = S * (N - 3.9), W = S * N, X = L(0, 0);
H(C.ponta, X, Math.min(T, U), Math.max(T, U), 0); H(C.ponta, L(0, 0.6), Math.min(U, V), Math.max(U, V), 0); H(C.ponta, X, Math.min(V, W), Math.max(V, W), A === 0 ? 0.6 : 0);
if (A === 0) [[0.76, 0.4], [0.27, 0.26]].forEach(function (Y) { [-1, 1].forEach(function (Z) {
var _ = Z * Y[1] * E, $ = Y[0] * F; f().torno(C.metal, [[-0.4, 2.5], [0.25, 2.5], [0.55, 1.9]], 12, { eixo: [S, 0, 0], c: [W, _, $] });
[[1.7, 0.38], [0.38, 1.7]].forEach(function (aa) { B.chapado(C.escuro, [[-aa[0], -aa[1]], [aa[0], -aa[1]], [aa[0], aa[1]], [-aa[0], aa[1]]], function (ba, ca) { return [W + S * 0.6, _ + S * ba, $ + ca]; }); });
}); });
});
var R = F * 0.5; f().torno(C.ponta, [[-0.5, 6.4], [2.5, 6.4], [3.2, 5.2], [8, 4.8], [9, 3.6]], A === 0 ? 16 : 8, { eixo: [1, 0, 0], c: [N, 0, R] });
B.cano(C.cabo, [[N + 8, 0, R], [N + 14, 0, R], [N + 19, 0, R * 0.86], [N + 21, 0, R * 0.55], [N + 21, 0, 0.3]], 2.6, A === 0 ? 8 : 5, [0, 1, 0]);
return [B.noTeto(C), m];
}
var o = [["corpo", "corpo", "Corpo e faróis", "Plástico branco"], ["cromo", "refletor", "Refletores", "alumínio facetado do refletor"], ["led", "led", "LEDs", "acrílico creme do led"], ["lente", "lente", "Lentes", "lente cristal", "vidro"], ["costura", "relevo", "Relevos", "Plástico branco", "plana"], ["escuro", "gravacao", "Gravação e furos", "borracha preta", "plana"]];
function p(z, A) {
var B = h(), C = B.novas(o), D = z.W * 1000, E = z.H * 1000, F = z.D * 1000, G = A === 0 ? 5 : A === 1 ? 2 : 0, H = A === 0 ? 36 : A === 1 ? 14 : 8, I;
B.mede({ largura: [D, 70, 400], altura: [E, 80, 450], profundidade: [F, 25, 200] });
var J = E * 0.556, K = -E / 2 + J / 2, L = K + J / 2, M = B.fRet(D, J, D * 0.062, G), N = E * 0.194, O = E / 2 - N, P = D * 0.282, Q = F * 0.94;
F -= 2.25;
B.pele(C.corpo, A === 2 ? [[M, 0, 0], [M, 0, F * 0.9], [M, 4, F]] : [[M, 1, 0], [M, 0, 1], [M, 0, F * 0.42], [M, 0.7, F * 0.425, -0.2], [M, 0.7, F * 0.44, -0.2], [M, 0, F * 0.445], [M, 0, F * 0.86], [M, 1.2, F * 0.905], [M, 6.2, F * 0.985, 0.03], [M, 7.6, F]], { y: K });
[-1, 1].forEach(function ($) {
var aa = $ * P, ba = { eixo: [0, 0, 1], c: [aa, O, 0] }, ca = N * 1.52, da = Q - ca;
var ea = A === 0 ? [[da, N * 0.5], [da + 2, N * 0.74], [da + 6, N * 0.88], [da + 13, N * 0.945], [Q - 17, N * 0.97], [Q - 16.4, N * 0.955], [Q - 15.8, N * 0.98], [Q - 3, N], [Q - 0.8, N * 0.985], [Q, N * 0.95]] : A === 1 ? [[da, N * 0.5], [da + 6, N * 0.88], [Q - 2, N], [Q, N * 0.95]] : [[da, N * 0.7], [da + 8, N], [Q, N]];
f().torno(C.corpo, A === 2 ? ea : ea.concat([[Q, N * 0.82], [Q - 2.4, N * 0.79], [Q - 17, N * 0.42]]), H, ba);
if (A === 2) { B.disco(C.lente, aa, O, N * 0.8, Q - 1, Q + 0.2, H); return; }
f().torno(C.cromo, [[Q - 16.8, N * 0.415], [Q - 2.6, N * 0.785], [Q - 2.6, N * 0.765], [Q - 9, N * 0.6], [Q - 15, N * 0.4]], H, ba);
B.disco(C.led, aa, O, N * 0.2, Q - 15.4, Q - 13.6, A === 0 ? 16 : 8);
f().torno(C.lente, [[Q - 2.2, N * 0.79], [Q - 0.9, N * 0.79], [Q - 0.7, N * 0.6]], H, ba);
f().torno(C.corpo, [[L - 1, 4.3], [O - N * 0.9, 4.3]], A === 0 ? 14 : 8, { eixo: [0, 1, 0], c: [aa, 0, Q - ca * 0.62] });
f().torno(C.corpo, [[L - 1, 8.2], [L + 2.6, 8.2], [L + 3.4, 7.2]], 6, { eixo: [0, 1, 0], c: [aa, 0, Q - ca * 0.62] });
});
if (A < 2) {
var R = D * 0.335, S = K, T = J * 0.6, U = B.fOval(14.5, T, A === 0 ? 6 : 3), V = B.fOval(8.6, T * 0.46, A === 0 ? 6 : 3);
B.pele(C.corpo, [[U, 0, F - 0.6], [U, 0, F + 0.5, -0.04], [U, 0.9, F + 1], [U, 1.8, F + 0.7, -0.1]], { x: R, y: S }); B.pele(C.corpo, [[V, 0, F + 0.3], [V, 0, F + 1.6, -0.08], [V, 0.8, F + 2.2]], { x: R, y: S });
if (A === 0) {
var W = g(), X = F + 0.05, Y = F + 0.78, Z = R - 11.5, _ = T * 0.36;
for (I = -4; I <= 4; I++) B.chapado(C.costura, B.pil(R, S + I * 1.7, 5.2, 0.7, 1), B.emZ(F + 2.25), -0.2);
[_, -_].forEach(function ($) { B.chapado(C.costura, B.pil(R, S + $, 6.4, 6.4, 5), B.emZ(Y), -0.16); B.chapado(C.escuro, B.pil(R, S + $, 4.2, 4.2, 5), B.emZ(Y + 0.05)); });
B.marca(C.escuro, -D * 0.285, K + J * 0.29, 5, B.emZ(X));
[["TESTE", _], ["DESLIGADO", 0], ["CARREGANDO", -_]].forEach(function ($) { W.texto(C.escuro, $[0], Z, S + $[1], 1.5, B.emZ(X), { alinha: "direita", lx: 0.85 }); });
[[1, _ / 2], [2, -_ / 2]].forEach(function ($) { for (I = 0; I < $[0]; I++) B.chapado(C.escuro, B.pil(Z - 1.2 - I * 3.2, S + $[1], 1.9, 2.6, 3), B.emZ(X)); });
}
}
return [C, o];
}
var q = [["corpo", "corpo", "Aba, funil e corpo", "Plástico branco"], ["fundo", "modulo", "Módulo de LED", "Plástico branco"], ["lente", "lente", "Lente facetada", "alumínio facetado do refletor"], ["led", "led", "LED", "acrílico creme do led"], ["metal", "molas", "Molas", "aço galvanizado estampado"], ["escuro", "vao", "Vão da lente e gravação", "borracha preta", "plana"]];
function r(z, A) {
var B = h(), C = i(q, j[Math.round(z.cor || 0)], ["corpo"]), D = B.novas(C), E = z.W * 1000, F = z.H * 1000, G = z.nicho * 1000, H = z.red === 1, I = A === 0 ? 48 : A === 1 ? 20 : 10, J = A === 0 ? 3 : 1, K;
B.mede({ lado: [E, 50, 300], altura: [F, 25, 200], nicho: [G, 30, E] });
var L = 2.4, M = E / 93, N = H ? B.fCirc(E / 2, I) : B.fRet(E, E, 2.4, J), O = 8 * M, P = 27.4 * M, Q = L - 19.5, R = B.fCirc(P + 1.4, H ? I : I + 1), S = 32.8 * M;
if (A === 2) { B.pele(D.corpo, [[N, 13 * M, Q - 6], [N, 6.5 * M, 0], [N, 0, 0], [N, 0, L], [N, O, L], [R, 0, Q - 1, -0.12]]); B.disco(D.lente, 0, 0, P, Q - 1.2, Q, I); B.disco(D.corpo, 0, 0, S, L - F + 12, Q - 4, I); return [B.noTeto(D), C]; }
k(D.corpo, (H ? [[N, 13.4 * M, Q - 2.4], [N, 12.6 * M, Q + 1]] : [[B.fCirc(33.4 * M, I + 1), 0, Q - 2.4], [B.fCirc(33.8 * M, I + 1), 0, Q + 1]]).concat([[N, 6.6 * M, -0.6], [N, 6.4 * M, 0], [N, 0.4, 0], [N, 0, 0.4], [N, 0, L - 0.5], [N, 0.5, L, 0.04], [N, O, L], [N, O + 0.5, L - 0.6, -0.05], [R, 0, Q + 0.4, -0.1], [R, 0, Q - 2.4, -0.3]]));
B.aneis(D.corpo, [[Q - 1, S], [L - 30.5, S], [L - 30.5, S - 2], [Q - 1, S - 2]], I);
B.disco(D.fundo, 0, 0, 28.6 * M, L - 35, Q - 4, I);
if (A === 0) B.aneis(D.fundo, [[L - 35.2, 25 * M], [L - 35.8, 25 * M], [L - 35.8, 26.4 * M], [L - 35.2, 26.4 * M]], I);
B.lente(D, P, Q, A);
[-1, 1].forEach(function (U) {
var V = 32.1 * M, W = 4, X = L - F + W + 0.45, Y = E / 2 + 9 * M, Z = V + 0.7;
B.caixinha(D.corpo, U * V, 0, 4.4, 11, A === 0 ? X - 0.6 : L - F, -15, 0.6, 0);
l(D.corpo, [[V + 9.6 * M, -11.4], [Y - 6.4 * M, -1.7], [Y, -1.5], [Y, -0.4], [Y - 7.4 * M, -0.6], [V + 8.2 * M, -10.8]].map(function (ba) { return [U * ba[0], ba[1]]; }), -8.6 * M, 8.6 * M);
if (A === 0) {
var _ = [], $ = 6 * 8; for (K = 0; K <= $; K++) { var aa = c * K / 8; _.push([U * (Z + W * Math.cos(aa)), -8.4 + 16.8 * K / $, X + W * Math.sin(aa)]); }
B.cano(D.metal, _, 0.42, 4, [0, 0.9, 0.43]);
[-1, 1].forEach(function (ba) { B.cano(D.metal, [[U * (Z + W), ba * 8.4, X], [U * (Z + W + 0.6), ba * 8, X + 3], [U * (V + 10.8 * M), ba * 6.4, -9.6]], 0.5, 5, [0, 1, 0]); });
}
});
if (A === 0) {
for (K = 0; K < 2; K++) { var T = K * b; B.chapado(D.escuro, B.pil(0, 0, 1.1, 6, 2), (function (U) { return function (V, W) { var X = P + 0.75; return [(X + V * 0.5) * Math.cos(U) - W * Math.sin(U), (X + V * 0.5) * Math.sin(U) + W * Math.cos(U), Q + 0.46]; }; })(T)); }
B.marca(D.escuro, 0, 7, 4, function (U, V) { return [-U, V, L - 35.05]; });
}
return [B.noTeto(D), C];
}
var s = [["corpo", "corpo", "Corpo", "Plástico branco"], ["quadro", "moldura", "Molduras do vidro", "borracha preta"], ["placa", "placa", "Placas de LED", "plástico branco azulado"], ["led", "led", "LEDs", "acrílico creme do led"], ["vidro", "vidro", "Vidros", "vidro fosco da arandela", "vidro"]];
function t(z, A) {
var B = h(), C = i(s, j[Math.round(z.cor || 0)], ["corpo"]), D = B.novas(C), E = z.W * 1000, F = z.D * 1000, G = z.H * 1000, H = A === 0 ? 2 : A === 1 ? 1 : 0, I = G / 2;
B.mede({ largura: [E, 40, 400], saliencia: [F, 15, 200], altura: [G, 50, 600] });
var J = B.fRet(E, F, A === 2 ? 0 : 0.8, H), K = 1.5, L = B.fRet(E * 0.745, F * 0.47, 0.8, H);
if (A === 2) { B.pele(D.corpo, [[J, 0, -I], [J, 0, I]]); [-1, 1].forEach(function (M) { B.pele(D.quadro, [[J, K, M * I - 0.15], [J, K, M * I + 0.15]]); B.pele(D.vidro, [[L, 0, M * I - 0.3], [L, 0, M * I + 0.3]]); }); }
else {
B.pele(D.corpo, [[J, K, -I + 9], [J, K, -I], [J, 0.3, -I], [J, 0, -I + 0.3], [J, 0, I - 0.3], [J, 0.3, I], [J, K, I], [J, K, I - 9]]);
[-1, 1].forEach(function (M) {
var N = M * (I - 2.6), O = M * (I - 0.5), P = [[J, K, N], [J, K, O], [L, 0, O - M * 0.1, -0.05], [L, 0, N]];
B.pele(D.quadro, P, { furo: true });
var Q = M * (I - 2.2), R = M * (I - 1.3), S = M * (I - 8.8), T = M * (I - 7.2); function U(V, W, X, Y, Z) { B.pele(V, X < Y ? [[W, 0, X], [W, 0, Y]] : [[W, 0, Y], [W, 0, X]], Z); }
U(D.vidro, L, Q, R); U(D.placa, B.fRet(E * 0.86, F * 0.72, 0.6, H), S, T); U(D.led, B.fRet(7, 7, 0.5, H), T - M * 0.1, T + M * 0.9);
});
}
B.cada(D, function (M) { return [M[0], -M[1], M[2]]; });
B.cada(D, function (M) { return [M[0], M[2], M[1] + F / 2]; });
return [D, C];
}
var u = [["corpo", "corpo", "Disco, hastes e chapa de parede", "aço pintado branco"], ["led", "led", "Cúpula difusora do LED", "acrílico leitoso cinza"], ["metal", "parafusos", "Parafusos das hastes", "aço galvanizado estampado"], ["escuro", "gravacao", "Fendas", "borracha preta", "plana"]];
function v(z, A) {
var B = h(), C = i(u, Math.round(z.cor || 0) === 1 ? "alumínio pintado preto" : "", ["corpo"]), D = B.novas(C), E = z.W * 1000, F = z.D * 1000, G = A === 0 ? 72 : A === 1 ? 32 : 16, H = A === 0 ? 6 : A === 1 ? 2 : 0;
B.mede({ diametro: [E, 146, 600], saliencia: [F, 24, 120] });
var I = 1.5, J = F - I, K = B.fRet(111, 80, 12, H), L = B.fCirc(E / 2, G), M = 54, N = 11;
B.pele(D.corpo, A === 2 ? [[L, 0, J], [L, 0, F]] : [[L, 0.25, J], [L, 0, J + 0.25], [L, 0, F - 0.35], [L, 0.35, F]]);
B.pele(D.corpo, A === 2 ? [[K, 0, 0], [K, 0, 1.2]] : [[K, 0, 0], [K, 0, 0.9], [K, 0.3, 1.2]]);
[-1, 1].forEach(function (T) {
var U = [[M, 1], [M, J - 1.4], [M + 14, J - 1.4], [M + 14, J + 0.1], [M - 1.4, J + 0.1], [M - 1.4, 1]].map(function (V) { return [T * V[0], V[1]]; }); l(D.corpo, U, -N, N);
if (A < 2) l(D.corpo, [[M, 0.4], [M + 1.3, 0.4], [M + 1.3, 14], [M, 14]].map(function (V) { return [T * V[0], V[1]]; }), -N, N);
if (A === 0) {
f().torno(D.metal, [[-8, 1.5], [0, 1.5], [0, 3], [0.7, 3], [1.6, 2]], 12, { eixo: [T, 0, 0], c: [T * (M + 1.3), 0, 9.5] });
[[2, 0.42], [0.42, 2]].forEach(function (V) { B.chapado(D.escuro, [[-V[0], -V[1]], [V[0], -V[1]], [V[0], V[1]], [-V[0], V[1]]], function (W, X) { return [T * (M + 2.95), T * W, 9.5 + X]; }); });
}
});
var O = [[1, 31.5], [3.2, 31.5], [3.6, 28.6]], P = 21, Q, R = A === 0 ? 7 : A === 1 ? 3 : 2; for (Q = 1; Q < R; Q++) { var S = b / 2 * Q / R; O.push([3.6 + P * Math.sin(S), 28.4 * Math.cos(S)]); } O.push([3.6 + P, 0]);
f().torno(D.led, O, A === 0 ? 32 : A === 1 ? 16 : 10, { eixo: [0, 0, 1] });
if (A === 0) [100, 220, 340].forEach(function (T) { B.disco(D.led, 34 * Math.cos(T * d), 34 * Math.sin(T * d), 3.6, 1, 6.4, 12); });
return [D, C];
}
function w() { return 0.35; }
var x = { ele_vedada_tita: n, ele_farol_250: p, ele_spot_recuado: r, ele_quadre: t, ele_luna: v };
var y = {
VERSAO: 1, GERADORES: x, TOM_A_PARTE: true,
ORCAMENTO: { ele_vedada_tita: 2600, ele_farol_250: 6200, ele_spot_recuado: 5200, ele_quadre: 900, ele_luna: 2200 },
SOMBRA: { ele_vedada_tita: w, ele_farol_250: function () { return 0.55; }, ele_spot_recuado: function (z) { return z.cor === 1 ? 0.5 : 0.25; }, ele_quadre: w, ele_luna: w }
};
if (typeof module !== "undefined" && module.exports) module.exports = y;
a.EleFotoLuz = y;
})(typeof window !== "undefined" ? window : globalThis);
