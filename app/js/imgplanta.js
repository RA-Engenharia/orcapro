/*RA:a12aed530619947a53df162d961bf4c7:e80cb4a6556be6c53913ec9e32b9299a*/
(function (a) {
"use strict";
function b(A) { return typeof A === "number" && isFinite(A) ? A : 0; }
function c(A) { return Math.round(b(A) * 1000) / 1000; }
function d(A, B, C) {
var D = new Uint8Array(B * C);
for (var E = 0, F = 0; E < D.length; E++, F += 4) {
D[E] = (77 * A[F] + 150 * A[F + 1] + 29 * A[F + 2]) >> 8;
}
return D;
}
function e(A, B, C) {
var D = 2 * C + 1, E;
if (D >= B) {
var F = 0; for (E = 0; E < B; E++) if (A[E] > F) F = A[E];
var G = new Uint8Array(B); for (E = 0; E < B; E++) G[E] = F; return G;
}
var H = new Uint8Array(B), I = new Uint8Array(B);
for (E = 0; E < B; E++) H[E] = (E % D === 0) ? A[E] : (A[E] > H[E - 1] ? A[E] : H[E - 1]);
for (E = B - 1; E >= 0; E--) I[E] = (E === B - 1 || (E + 1) % D === 0) ? A[E] : (A[E] > I[E + 1] ? A[E] : I[E + 1]);
var J = new Uint8Array(B);
for (E = 0; E < B; E++) {
var K = E - C, L = E + C;
if (K < 0) K = 0;
if (L > B - 1) L = B - 1;
var M = I[K];
if (H[L] > M) M = H[L];
J[E] = M;
}
return J;
}
function f(A, B, C, D) {
var E = new Uint8Array(B * C), F = new Uint8Array(B * C), G, H, I;
var J = new Uint8Array(B > C ? B : C);
for (H = 0; H < C; H++) {
for (G = 0; G < B; G++) J[G] = A[H * B + G];
var K = e(J, B, D);
for (G = 0; G < B; G++) E[H * B + G] = K[G];
}
for (G = 0; G < B; G++) {
for (H = 0; H < C; H++) J[H] = E[H * B + G];
var L = e(J, C, D);
for (H = 0; H < C; H++) F[H * B + G] = L[H];
}
return F;
}
function g(A, B, C, D) {
var E = f(A, B, C, D), F = new Uint8Array(A.length);
for (var G = 0; G < A.length; G++) {
var H = E[G] < 1 ? 1 : E[G];
var I = (255 * A[G] / H) | 0;
F[G] = I > 255 ? 255 : I;
}
return F;
}
function h(A) {
var B = new Float64Array(256), C, D = A.length;
for (C = 0; C < D; C++) B[A[C]]++;
var E = 0, F = 0;
for (C = 0; C < 256; C++) { E += B[C]; F += C * B[C]; }
var G = F / E, H = 0;
for (C = 0; C < 256; C++) H += B[C] * (C - G) * (C - G);
H /= E;
var I = 0, J = 0, K = -1, L = 128, M = 128;
for (C = 0; C < 256; C++) {
I += B[C]; if (I === 0) continue;
var N = E - I; if (N === 0) break;
J += C * B[C];
var O = J / I, P = (F - J) / N;
var Q = (I / E) * (N / E) * (O - P) * (O - P);
if (Q > K + 1e-12) { K = Q; L = M = C; }
else if (Q > K - 1e-12) { M = C; }
}
return { t: Math.round((L + M) / 2), eta: H > 0 ? K / H : 0,
platô: M - L };
}
function i(A, B, C) {
var D = new Float64Array((B + 1) * (C + 1));
for (var E = 0; E < C; E++) {
var F = 0;
for (var G = 0; G < B; G++) {
F += A[E * B + G];
D[(E + 1) * (B + 1) + (G + 1)] = D[E * (B + 1) + (G + 1)] + F;
}
}
return D;
}
function j(A, B, C, D, E, F) {
var G = new Uint8Array(B * C), H = E >> 1;
for (var I = 0; I < C; I++) {
var J = I - H < 0 ? 0 : I - H, K = I + H >= C ? C - 1 : I + H;
for (var L = 0; L < B; L++) {
var M = L - H < 0 ? 0 : L - H, N = L + H >= B ? B - 1 : L + H;
var O = (N - M + 1) * (K - J + 1);
var P = D[(K + 1) * (B + 1) + (N + 1)] - D[J * (B + 1) + (N + 1)] -
D[(K + 1) * (B + 1) + M] + D[J * (B + 1) + M];
G[I * B + L] = (A[I * B + L] * O < P * (1 - F)) ? 1 : 0;
}
}
return G;
}
function k(A, B) {
var C = new Uint8Array(A.length);
for (var D = 0; D < A.length; D++) C[D] = A[D] < B ? 1 : 0;
return C;
}
function l(A) {
var B = 0;
for (var C = 0; C < A.length; C++) if (A[C]) B++;
return B / A.length;
}
function m(A, B, C) {
var D = p(A, B, C), E = [], F, G = 0, H = 0;
for (F = 0; F < D.length; F++) if (D[F] > 0) { var I = (D[F] / 3) | 0; if (I > H) H = I; E[I] = (E[I] || 0) + 1; G++; }
if (!G) return 0;
var J = G * 0.001, K = 0;
for (F = H; F >= 0; F--) { K += E[F] || 0; if (K >= J) return F; }
return H;
}
function n(A, B, C) {
var D = new Int32Array(B * C), E = [], F = 0;
var G = new Int32Array(B * C), H = [1, -1, 0, 0, 1, 1, -1, -1], I = [0, 0, 1, -1, 1, -1, 1, -1];
for (var J = 0; J < A.length; J++) {
if (!A[J] || D[J]) continue;
F++;
var K = 0, L = 0, M = 1e9, N = -1e9, O = 1e9, P = -1e9;
G[K++] = J; D[J] = F;
while (K > 0) {
var Q = G[--K], R = Q % B, S = (Q - R) / B;
L++;
if (R < M) M = R; if (R > N) N = R;
if (S < O) O = S; if (S > P) P = S;
for (var T = 0; T < 8; T++) {
var U = R + H[T], V = S + I[T];
if (U < 0 || V < 0 || U >= B || V >= C) continue;
var W = V * B + U;
if (A[W] && !D[W]) { D[W] = F; G[K++] = W; }
}
}
E.push({ id: F, area: L, x0: M, x1: N, y0: O, y1: P,
l: N - M + 1, c: P - O + 1 });
}
return { rot: D, comps: E };
}
function o(A, B, C, D) {
var E = n(A, B, C);
var F = Math.sqrt(B * B + C * C);
var G = D.minArea != null ? D.minArea : 12;
var H = D.maxTexto != null ? D.maxTexto : 0.025 * F;
var I = {}, J = 0, K = 0;
E.comps.forEach(function (N) {
if (N.area < G) { I[N.id] = 1; J++; return; }
var O = N.l > N.c ? N.l : N.c;
var P = N.area / (N.l * N.c);
if (O < H && P > 0.25) { I[N.id] = 1; K++; }
});
var L = new Uint8Array(A.length);
for (var M = 0; M < A.length; M++) L[M] = (A[M] && !I[E.rot[M]]) ? 1 : 0;
return { bin: L, sujeira: J, texto: K, comps: E.comps.length };
}
function p(A, B, C) {
var D = 1 << 28, E = new Int32Array(B * C), F, G, H;
for (H = 0; H < E.length; H++) E[H] = A[H] ? D : 0;
for (G = 0; G < C; G++) {
for (F = 0; F < B; F++) {
H = G * B + F; if (!A[H]) continue;
var I = E[H];
if (G > 0) { if (E[H - B] + 3 < I) I = E[H - B] + 3;
if (F > 0 && E[H - B - 1] + 4 < I) I = E[H - B - 1] + 4;
if (F < B - 1 && E[H - B + 1] + 4 < I) I = E[H - B + 1] + 4; }
if (F > 0 && E[H - 1] + 3 < I) I = E[H - 1] + 3;
E[H] = I;
}
}
for (G = C - 1; G >= 0; G--) {
for (F = B - 1; F >= 0; F--) {
H = G * B + F; if (!A[H]) continue;
var J = E[H];
if (G < C - 1) { if (E[H + B] + 3 < J) J = E[H + B] + 3;
if (F > 0 && E[H + B - 1] + 4 < J) J = E[H + B - 1] + 4;
if (F < B - 1 && E[H + B + 1] + 4 < J) J = E[H + B + 1] + 4; }
if (F < B - 1 && E[H + 1] + 3 < J) J = E[H + 1] + 3;
E[H] = J;
}
}
return E;
}
function q(A, B, C) {
var D = new Uint8Array(A), E = true, F, G, H, I;
var J = new Uint8Array(8);
function K(R, S, T) {
J[0] = R[(T - 1) * B + S];
J[1] = R[(T - 1) * B + S + 1];
J[2] = R[T * B + S + 1];
J[3] = R[(T + 1) * B + S + 1];
J[4] = R[(T + 1) * B + S];
J[5] = R[(T + 1) * B + S - 1];
J[6] = R[T * B + S - 1];
J[7] = R[(T - 1) * B + S - 1];
}
var L = 0;
while (E && L++ < 200) {
E = false;
for (F = 0; F < 2; F++) {
var M = [];
for (I = 1; I < C - 1; I++) {
for (H = 1; H < B - 1; H++) {
G = I * B + H;
if (!D[G]) continue;
K(D, H, I);
var N = J[0] + J[1] + J[2] + J[3] + J[4] + J[5] + J[6] + J[7];
if (N < 2 || N > 6) continue;
var O = 0;
for (var P = 0; P < 8; P++) if (!J[P] && J[(P + 1) & 7]) O++;
if (O !== 1) continue;
if (F === 0) {
if (J[0] && J[2] && J[4]) continue;
if (J[2] && J[4] && J[6]) continue;
} else {
if (J[0] && J[2] && J[6]) continue;
if (J[0] && J[4] && J[6]) continue;
}
M.push(G);
}
}
if (M.length) { E = true; for (var Q = 0; Q < M.length; Q++) D[M[Q]] = 0; }
}
}
return D;
}
var r = [1, 1, 0, -1, -1, -1, 0, 1], s = [0, 1, 1, 1, 0, -1, -1, -1];
function t(A, B, C, D, E) {
var F = [0, 0, 0, 0, 0, 0, 0, 0], G, H = 0, I = 0;
for (G = 0; G < 8; G++) {
var J = D + r[G], K = E + s[G];
F[G] = (J < 0 || K < 0 || J >= B || K >= C) ? 0 : (A[K * B + J] ? 1 : 0);
I += F[G];
}
if (!I) return 0;
for (G = 0; G < 8; G++) if (!F[G] && F[(G + 1) & 7]) H++;
return H;
}
function u(A, B, C, D) {
var E = new Uint8Array(B * C), F, G, H;
for (G = 0; G < C; G++) for (F = 0; F < B; F++) {
H = G * B + F; if (A[H]) E[H] = t(A, B, C, F, G);
}
var I = new Uint8Array(B * C), J = [];
function K(S, T, U) {
var V = (T + s[U]) * B + (S + r[U]);
var W = [[S, T]], X = [D[T * B + S] / 3];
var Y = S, Z = T, _ = S + r[U], $ = T + s[U];
for (var aa = 0; aa < 400000; aa++) {
if (_ < 0 || $ < 0 || _ >= B || $ >= C) break;
var ba = $ * B + _;
if (!A[ba]) break;
W.push([_, $]); X.push(D[ba] / 3);
if (E[ba] !== 2) break;
I[ba] = 1;
var ca = -1, da = -1, ea = 0, fa = 0;
for (var ga = 0; ga < 8; ga++) {
var ha = _ + r[ga], ia = $ + s[ga];
if (ha < 0 || ia < 0 || ha >= B || ia >= C) continue;
var ja = ia * B + ha;
if (!A[ja] || I[ja]) continue;
if (ha === Y && ia === Z) continue;
var ka = (ha - Y) * (ha - Y) + (ia - Z) * (ia - Z);
if (ka > da) { da = ka; ca = ja; ea = ha; fa = ia; }
}
if (ca < 0) break;
Y = _; Z = $; _ = ea; $ = fa;
}
return { pts: W, raios: X, ini: V };
}
for (G = 0; G < C; G++) for (F = 0; F < B; F++) {
H = G * B + F;
if (!A[H] || E[H] === 2) continue;
I[H] = 1;
for (var L = 0; L < 8; L++) {
var M = F + r[L], N = G + s[L];
if (M < 0 || N < 0 || M >= B || N >= C) continue;
var O = N * B + M;
if (!A[O] || I[O]) continue;
J.push(K(F, G, L));
}
}
for (G = 0; G < C; G++) for (F = 0; F < B; F++) {
H = G * B + F;
if (!A[H] || I[H] || E[H] !== 2) continue;
I[H] = 1;
for (var P = 0; P < 8; P++) {
var Q = F + r[P], R = G + s[P];
if (Q < 0 || R < 0 || Q >= B || R >= C) continue;
if (!A[R * B + Q] || I[R * B + Q]) continue;
J.push(K(F, G, P));
break;
}
}
return J;
}
function v(A, B) {
if (A.length < 3) return A.slice();
var C = new Uint8Array(A.length);
C[0] = C[A.length - 1] = 1;
var D = [[0, A.length - 1]];
while (D.length) {
var E = D.pop(), F = E[0], G = E[1];
if (G - F < 2) continue;
var H = A[F][0], I = A[F][1], J = A[G][0], K = A[G][1];
var L = J - H, M = K - I, N = Math.sqrt(L * L + M * M);
var O = -1, P = -1;
for (var Q = F + 1; Q < G; Q++) {
var R;
if (N < 1e-9) {
R = Math.sqrt((A[Q][0] - H) * (A[Q][0] - H) + (A[Q][1] - I) * (A[Q][1] - I));
} else {
R = Math.abs(M * (A[Q][0] - H) - L * (A[Q][1] - I)) / N;
}
if (R > P) { P = R; O = Q; }
}
if (P > B) { C[O] = 1; D.push([F, O]); D.push([O, G]); }
}
var S = [];
for (var T = 0; T < A.length; T++) if (C[T]) S.push(A[T]);
return S;
}
function w(A) {
if (!A.length) return 0;
var B = A.slice().sort(function (D, E) { return D - E; });
var C = B.length >> 1;
return B.length % 2 ? B[C] : (B[C - 1] + B[C]) / 2;
}
function x(A) {
var B = 0, C = 0, D = 0;
A.forEach(function (G) {
var H = G.x2 - G.x1, I = G.y2 - G.y1, J = Math.sqrt(H * H + I * I);
if (J < 1e-9) return;
var K = Math.atan2(I, H);
B += J * Math.cos(4 * K); C += J * Math.sin(4 * K); D += J;
});
if (!D) return { theta: 0, fracao: 0 };
var E = Math.atan2(C, B) / 4;
var F = 0;
A.forEach(function (G) {
var H = G.x2 - G.x1, I = G.y2 - G.y1, J = Math.sqrt(H * H + I * I);
if (J < 1e-9) return;
var K = Math.atan2(I, H) - E;
K = Math.abs(((K % (Math.PI / 2)) + Math.PI / 2) % (Math.PI / 2));
if (K > Math.PI / 4) K = Math.PI / 2 - K;
if (K <= 4 * Math.PI / 180) F += J;
});
return { theta: E, fracao: F / D, comprimento: D };
}
function y(A, B, C) {
var D = (C || 4) * Math.PI / 180, E = 0;
var F = A.map(function (G) {
var H = G.x2 - G.x1, I = G.y2 - G.y1, J = Math.sqrt(H * H + I * I);
if (J < 1e-9) return G;
var K = Math.atan2(I, H);
var L = K - B;
var M = Math.round(L / (Math.PI / 2));
var N = B + M * (Math.PI / 2);
var O = Math.abs(L - M * (Math.PI / 2));
if (O > D) return G;
E++;
var P = (G.x1 + G.x2) / 2, Q = (G.y1 + G.y2) / 2;
var R = Math.cos(N) * J / 2, S = Math.sin(N) * J / 2;
var T = {}; for (var U in G) T[U] = G[U];
T.x1 = P - R; T.y1 = Q - S; T.x2 = P + R; T.y2 = Q + S;
return T;
});
return { segmentos: F, ajustados: E };
}
var z = {
FRACAO_RAIO: 0.02,
ETA_MIN: 0.60,
processar: function (A, B) {
B = B || {};
if (!A || !A.data || !(A.width > 0) || !(A.height > 0)) {
return { ok: false, motivo: "Imagem inválida." };
}
var C = A.width | 0, D = A.height | 0;
if (C * D > 4200000) {
return { ok: false, motivo: "Imagem de " + C + "×" + D + " px é grande demais. " +
"Reduza para no máximo 2000 px no lado maior antes de processar." };
}
var E = !!B.croqui;
var F = [];
var G = d(A.data, C, D);
var H = C > D ? C : D;
var I = false, J = 0;
if (B.achatar !== false) {
var K = Math.max(15, (Math.round(H / 8) | 1));
var L = j(G, C, D, i(G, C, D), K, 0.15);
var M = m(L, C, D);
var N = Math.max(6, Math.round(this.FRACAO_RAIO * H));
var O = Math.ceil(M) + 3;
var P = Math.round(H / 6);
var Q = N > O ? N : O;
if (Q <= P) {
var R = g(G, C, D, Q);
var S = m(k(R, h(R).t), C, D);
if (S >= M * 0.85) {
G = R; J = Q; I = true;
F.push("Iluminação achatada com raio de " + Q + " px" +
(Q > N ? " (subi de " + N + " px: o traço mais grosso tem " +
Math.round(M * 2) + " px e a janela precisa passar dele)" : "") + ".");
} else {
F.push("NÃO achatei a iluminação: com raio " + Q + " px o traço encolheu de " +
Math.round(M * 2) + " px para " + Math.round(S * 2) + " px. Sigo com a imagem crua; " +
"se houver sombra forte, recorte só o desenho e tente de novo.");
}
} else {
F.push("NÃO achatei a iluminação: o desenho tem área cheia de " + Math.round(M * 2) +
" px (poché largo, carimbo sólido) e a correção precisaria de uma janela de " + (2 * O) +
" px, maior que o próprio desenho comporta. Sigo com a imagem crua — o que exige foto sem sombra.");
}
}
var T = h(G), U, V = "otsu", W = 0;
U = k(G, T.t);
var X = l(U);
if (T.eta < this.ETA_MIN || X < 0.002 || X > 0.35) {
W = Math.max(15, (Math.round(H / 8) | 1));
U = j(G, C, D, i(G, C, D), W, 0.15);
V = "bradley";
X = l(U);
F.push("O limiar global não separou papel de tinta (separabilidade " +
(Math.round(T.eta * 100) / 100) + "); usei limiar adaptativo por janela de " + W + " px.");
}
if (X < 0.0005) return { ok: false, motivo: "Não achei traço nenhum na imagem. Confira o contraste e o recorte." };
if (X > 0.5) return { ok: false, motivo: "Metade da imagem virou traço (" + Math.round(X * 100) +
" %). Provavelmente é foto escura ou fundo colorido — clareie ou recorte só o desenho." };
var Y = o(U, C, D, { minArea: E ? 8 : 12 });
U = Y.bin;
for (var Z = 0; Z < C; Z++) { U[Z] = 0; U[(D - 1) * C + Z] = 0; }
for (var _ = 0; _ < D; _++) { U[_ * C] = 0; U[_ * C + C - 1] = 0; }
var $ = p(U, C, D);
var aa = q(U, C, D);
var ba = B.compMin != null ? B.compMin : 12;
var ca = B.eps != null ? B.eps : (E ? 3.5 : 1.5);
var da = B.espGrossa != null ? B.espGrossa : 4;
var ea = u(aa, C, D, $);
var fa = [], ga = [], ha = 0, ia = 0;
ea.forEach(function (oa) {
var pa = oa.pts;
if (pa.length < 2) return;
var qa = 0, ra;
for (ra = 1; ra < pa.length; ra++) {
qa += Math.sqrt((pa[ra][0] - pa[ra - 1][0]) * (pa[ra][0] - pa[ra - 1][0]) +
(pa[ra][1] - pa[ra - 1][1]) * (pa[ra][1] - pa[ra - 1][1]));
}
var sa = w(oa.raios);
if (qa < Math.max(4, 1.2 * sa * 2)) { ha++; return; }
if (qa < ba) { ia++; return; }
var ta = v(pa, ca);
for (ra = 1; ra < ta.length; ra++) {
var ua = {
x1: ta[ra - 1][0], y1: ta[ra - 1][1], x2: ta[ra][0], y2: ta[ra][1],
layer: sa > da ? "eixo" : "face", raio: c(sa)
};
var va = Math.sqrt((ua.x2 - ua.x1) * (ua.x2 - ua.x1) + (ua.y2 - ua.y1) * (ua.y2 - ua.y1));
if (va < 2) continue;
if (sa > da) ga.push({ x1: ua.x1, y1: ua.y1, x2: ua.x2, y2: ua.y2,
espessuraPx: c(2 * sa), comprimentoPx: c(va) });
else fa.push(ua);
}
});
var ja = x(fa.concat(ga));
var ka = false, la = 0;
if (ja.fracao >= 0.60) {
var ma = y(fa, ja.theta, E ? 12 : 4);
fa = ma.segmentos; la = ma.ajustados;
var na = y(ga, ja.theta, E ? 12 : 4);
ga = na.segmentos; la += na.ajustados;
ka = true;
} else {
F.push("Só " + Math.round(ja.fracao * 100) + " % do traço segue um par de eixos perpendiculares — " +
"esta planta tem parede diagonal, então NÃO alinhei nada. Alinhar destruiria o projeto.");
}
if (!fa.length && !ga.length) {
return { ok: false, motivo: "Achei traço, mas nenhuma linha com comprimento de parede. " +
"Se for croqui de traço fino, marque a opção de croqui; se for foto, aproxime e recorte." };
}
return {
ok: true,
segmentos: fa,
paredesDiretas: ga,
largura: C, altura: D,
limiar: { metodo: V, valor: T.t, separabilidade: c(T.eta), fracaoTinta: c(X), janela: W },
iluminacao: { achatada: I, raio: J },
orientacao: { grausDominante: Math.round(ja.theta * 180 / Math.PI * 10) / 10,
aderencia: c(ja.fracao), alinhada: ka, ajustados: la },
stats: { ramos: ea.length, segmentos: fa.length, diretas: ga.length,
spur: ha, curtos: ia, componentes: Y.comps,
sujeiraRemovida: Y.sujeira, textoRemovido: Y.texto },
avisos: F,
escopo: "devolve PIXEL. Sem calibrar dois pontos com uma medida real, não há metro — e sem metro não há volumetria."
};
},
DIST_MIN_PX: 300,
calibrar: function (A, B, C, D) {
D = D || {};
var E = b(B.x) - b(A.x), F = b(B.y) - b(A.y);
var G = Math.sqrt(E * E + F * F);
var H = b(C);
if (!(H > 0)) return { ok: false, motivo: "Informe a medida real, em metros." };
var I = D.distMin != null ? b(D.distMin) : this.DIST_MIN_PX;
if (G < I) {
return { ok: false, motivo: "Os dois pontos estão a " + Math.round(G) + " px. Use uma medida MAIOR " +
"(pelo menos " + I + " px na imagem): com " + Math.round(G) + " px, 2 px de erro no clique já " +
"deslocam a escala em " + (Math.round(2 * Math.SQRT2 / G * 1000) / 10) + " %." };
}
var J = D.distTelaPx != null ? b(D.distTelaPx) : 0;
if (J > 0 && J < 300) {
return { ok: false, motivo: "Os dois cliques ficaram a " + Math.round(J) + " pixels de TELA. " +
"Amplie o desenho ou use uma medida maior: assim perto, 2 px de erro no dedo mudam a escala em " +
(Math.round(2 * Math.SQRT2 / J * 1000) / 10) + " %." };
}
var K = G / H;
var L = Math.round(2 * Math.SQRT2 / (J > 0 ? J : G) * 1000) / 10;
return {
medidoNaTela: J > 0,
ok: true, pxPorMetro: c(K), distanciaPx: Math.round(G), metros: H,
erroEstimadoPct: L,
nota: "Escala " + Math.round(K) + " px/m, com incerteza de cerca de " + L +
" % vinda da precisão do clique. Toda medida da volumetria carrega essa incerteza."
};
},
paraMetros: function (A, B) {
if (!A || !A.ok) return { ok: false, motivo: "Processe a imagem antes." };
var C = b(B);
if (!(C > 0)) return { ok: false, motivo: "Calibre a escala antes." };
var D = A.altura;
function E(F) {
var G = {};
for (var H in F) G[H] = F[H];
G.x1 = c(F.x1 / C); G.y1 = c((D - F.y1) / C);
G.x2 = c(F.x2 / C); G.y2 = c((D - F.y2) / C);
return G;
}
return {
ok: true,
segmentos: A.segmentos.map(E),
paredesDiretas: A.paredesDiretas.map(function (F) {
var G = E(F);
G.espessura = c(F.espessuraPx / C);
G.comprimento = c(F.comprimentoPx / C);
return G;
}),
pxPorMetro: c(C)
};
},
_int: { cinza: d, achatar: g, otsu: h, bradley: j, integral: i,
limiarFixo: k, componentes: n, limpar: o,
distancia: p, zhangSuen: q, rastrear: u, rdp: v,
orientacaoDominante: x, ortogonalizar: y,
fracaoTinta: l, mediana: w }
};
a.ImgPlanta = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
