/*RA:7fa473f4cbb53f0fb6458872fb98733c:f5aa068cb9d3846cba9faa9af3dea446*/
(function (a) {
"use strict";
function b(A) { return Math.round(A * 1e5) / 1e5 + 0; }
function c(A) { return A * Math.PI / 180; }
function d(A) { return typeof A === "number" && isFinite(A); }
function e(A, B) { return (A === undefined || A === null) ? B : !!A; }
function f() { this.v = []; this.grupos = {}; this.ordem = []; }
f.prototype._grupo = function (A) {
if (!Object.prototype.hasOwnProperty.call(this.grupos, A)) { this.grupos[A] = []; this.ordem.push(A); }
return this.grupos[A];
};
f.prototype.pts = function (A) {
var B = this.v.length;
for (var C = 0; C < A.length; C++) this.v.push([+A[C][0], +A[C][1], +A[C][2]]);
return B;
};
f.prototype.tri = function (A, B, C, D) {
var E = this.v[B], F = this.v[C], G = this.v[D];
var H = F[0] - E[0], I = F[1] - E[1], J = F[2] - E[2], K = G[0] - E[0], L = G[1] - E[1], M = G[2] - E[2];
var N = I * M - J * L, O = J * K - H * M, P = H * L - I * K;
if (N * N + O * O + P * P < 1e-16) return;
var Q = this._grupo(A); Q.push(B, C, D);
};
f.prototype.quad = function (A, B, C, D, E) {
var F = this.pts([B, C, D, E]); this.tri(A, F, F + 1, F + 2); this.tri(A, F, F + 2, F + 3);
};
f.prototype.dupla = function (A, B, C, D, E) { this.quad(A, B, C, D, E); this.quad(A, E, D, C, B); };
f.prototype.costura = function (A, B, C, D) {
var E = B.length, F = this.pts(B), G = this.pts(C);
for (var H = 0; H < E; H++) {
var I = F + H, J = F + (H + 1) % E, K = G + H, L = G + (H + 1) % E;
if (D) { this.tri(A, I, J, L); this.tri(A, I, L, K); }
else { this.tri(A, I, K, L); this.tri(A, I, L, J); }
}
};
f.prototype.tampa = function (A, B, C) {
var D = B.length, E = 0, F = 0, G;
for (G = 0; G < D; G++) { E += B[G][0]; F += B[G][1]; }
var H = this.pts([[E / D, F / D, B[0][2]]]), I = this.pts(B);
for (G = 0; G < D; G++) {
if (C) this.tri(A, H, I + G, I + (G + 1) % D);
else this.tri(A, H, I + (G + 1) % D, I + G);
}
};
f.prototype.prisma = function (A, B, C) {
var D = B.length, E, F;
for (E = 0; E < D; E++) { F = (E + 1) % D; this.quad(A, B[E], B[F], C[F], C[E]); }
this.quadFan(A, B.slice().reverse()); this.quadFan(A, C);
};
f.prototype.caixa = function (A, B, C, D, E, F, G, H) {
var I = H || 0;
this.prisma(A, [[B, D, F], [C, D, F], [C, E, F], [B, E, F]],
[[B + I, D + I, G], [C - I, D + I, G], [C - I, E - I, G], [B + I, E - I, G]]);
};
f.prototype.quadFan = function (A, B) {
var C = this.pts(B);
for (var D = 1; D < B.length - 1; D++) this.tri(A, C, C + D, C + D + 1);
};
f.prototype.revolucao = function (A, B, C, D, E, F, G) {
E = E || 28; F = F || "z"; G = G || 0;
function H(U, V, W) {
var X = U * Math.cos(W), Y = U * Math.sin(W);
if (F === "z") return [B + X, C + Y, V];
if (F === "x") return [V, C + Y, G + X];
return [B + X, V, G + Y];
}
for (var I = 0; I < D.length - 1; I++) {
var J = D[I][0], K = D[I][1], L = D[I + 1][0], M = D[I + 1][1];
for (var N = 0; N < E; N++) {
var O = 2 * Math.PI * N / E, P = 2 * Math.PI * (N + 1) / E;
var Q = H(J, K, O), R = H(J, K, P), S = H(L, M, P), T = H(L, M, O);
if (F === "z" || F === "y") this.quad(A, Q, R, S, T); else this.quad(A, T, S, R, Q);
}
}
};
f.prototype.tubo = function (A, B, C, D) {
D = D || 12;
var E = this;
for (var F = 0; F < B.length - 1; F++) {
var G = B[F], H = B[F + 1];
var I = [H[0] - G[0], H[1] - G[1], H[2] - G[2]], J = Math.sqrt(I[0] * I[0] + I[1] * I[1] + I[2] * I[2]);
if (J < 1e-6) continue;
I = [I[0] / J, I[1] / J, I[2] / J];
var K = Math.abs(I[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
var L = [I[1] * K[2] - I[2] * K[1], I[2] * K[0] - I[0] * K[2], I[0] * K[1] - I[1] * K[0]];
var M = Math.sqrt(L[0] * L[0] + L[1] * L[1] + L[2] * L[2]); L = [L[0] / M, L[1] / M, L[2] / M];
var N = [I[1] * L[2] - I[2] * L[1], I[2] * L[0] - I[0] * L[2], I[0] * L[1] - I[1] * L[0]];
var O = (function (S, T) {
return function (U, V) {
var W = 2 * Math.PI * V / D, X = Math.cos(W) * C, Y = Math.sin(W) * C;
return [U[0] + S[0] * X + T[0] * Y, U[1] + S[1] * X + T[1] * Y, U[2] + S[2] * X + T[2] * Y];
};
})(L, N);
for (var P = 0; P < D; P++) E.quad(A, O(G, P), O(H, P), O(H, P + 1), O(G, P + 1));
}
for (var Q = 0; Q < B.length; Q++) {
var R = B[Q];
this.revolucao(A, R[0], R[1], [[0, R[2] - C], [C * 0.8, R[2] - C * 0.6], [C, R[2]], [C * 0.8, R[2] + C * 0.6], [0, R[2] + C]], D);
}
};
f.prototype.extrusaoY = function (A, B, C, D) {
var E = [], F = [], G = [];
for (var H = 0; H < B.length; H++) { E.push([B[H][0], C, B[H][1]]); F.push([B[H][0], D, B[H][1]]); G.push([B[H][0], B[H][1]]); }
this._ext(A, E, F, G);
};
f.prototype.extrusaoX = function (A, B, C, D) {
var E = [], F = [], G = [];
for (var H = 0; H < B.length; H++) { E.push([C, B[H][0], B[H][1]]); F.push([D, B[H][0], B[H][1]]); G.push([B[H][0], B[H][1]]); }
this._ext(A, E, F, G);
};
f.prototype._ext = function (A, B, C, D) {
var E = g(D), F = B.length, G = this.pts(B), H = this.pts(C), I, J, K, L;
for (I = 0; I < E.length; I++) {
J = E[I];
this.tri(A, G + J[0], G + J[1], G + J[2]); this.tri(A, G + J[2], G + J[1], G + J[0]);
this.tri(A, H + J[0], H + J[1], H + J[2]); this.tri(A, H + J[2], H + J[1], H + J[0]);
}
for (K = 0; K < F; K++) {
L = (K + 1) % F;
this.tri(A, G + K, G + L, H + L); this.tri(A, G + K, H + L, H + K);
this.tri(A, H + L, G + L, G + K); this.tri(A, H + K, H + L, G + K);
}
};
f.prototype.transladar = function (A, B, C) {
for (var D = 0; D < this.v.length; D++) { this.v[D][0] += A; this.v[D][1] += B; this.v[D][2] += C; }
};
f.prototype.saida = function (A) {
var B = [];
for (var C = 0; C < this.ordem.length; C++) {
var D = this.ordem[C], E = this.grupos[D];
if (!E.length) continue;
var F = {}, G = [], H = [];
for (var I = 0; I < E.length; I += 3) {
var J = [E[I], E[I + 1], E[I + 2]];
if (A) J = [J[0], J[2], J[1]];
for (var K = 0; K < 3; K++) {
var L = J[K];
if (F[L] === undefined) {
var M = this.v[L], N = A ? -M[1] : M[1];
F[L] = G.length / 3;
G.push(b(M[0]), b(M[2]), b(-N));
}
H.push(F[L]);
}
}
B.push({ material: D, v: G, f: H });
}
return B;
};
function g(A) {
var B = A.length, C = 0, D, E;
for (D = 0; D < B; D++) { E = (D + 1) % B; C += A[D][0] * A[E][1] - A[E][0] * A[D][1]; }
C /= 2;
var F = []; for (D = 0; D < B; D++) F.push(D);
if (!(C > 0)) F.reverse();
function G(V, W, X) { return (W[0] - V[0]) * (X[1] - V[1]) - (W[1] - V[1]) * (X[0] - V[0]); }
var H = [], I = 0;
while (F.length > 3 && I < 20000) {
I++;
var J = false;
for (var K = 0; K < F.length; K++) {
var L = F[(K - 1 + F.length) % F.length], M = F[K], N = F[(K + 1) % F.length];
var O = A[L], P = A[M], Q = A[N];
if (G(O, P, Q) <= 1e-12) continue;
var R = false;
for (var S = 0; S < F.length; S++) {
var T = F[S];
if (T === L || T === M || T === N) continue;
var U = A[T];
if (G(O, P, U) >= -1e-12 && G(P, Q, U) >= -1e-12 && G(Q, O, U) >= -1e-12) { R = true; break; }
}
if (R) continue;
H.push([L, M, N]); F.splice(K, 1); J = true; break;
}
if (!J) throw new Error("poligono nao triangulou");
}
H.push(F.slice());
return H;
}
function h(A, B, C, D, E, F, G, H) {
G = G || 6;
if (H === undefined || H === null) H = -C;
var I = [], J = [[B - E, C - E, E, 0], [A + D, C - D, D, 90], [A + D, H + D, D, 180], [B - E, H + E, E, 270]];
for (var K = 0; K < 4; K++) {
for (var L = 0; L <= G; L++) {
var M = c(J[K][3] + 90.0 * L / G);
I.push([J[K][0] + J[K][2] * Math.cos(M), J[K][1] + J[K][2] * Math.sin(M), F]);
}
}
return I;
}
var i = {
Comprimento: 4.0, Largura: 2.0, Profundidade: 1.4, Borda_fibra: 0.10, Aba: 0.04, Raio_borda: 0.21, Linha_agua: 0.17,
Rampa_fundo: 0.37, Alt_degrau: 0.28, Piso_degrau: 0.28, Espelho_avanco: 0.055, Assento_abaixo: 0.56,
Borda_atermica: 0.30, Esp_atermica: 0.06, Folga_cava: 0.20, Lastro: 0.10
};
var j = {
Comprimento: 1.0, Largura: 1.0, Profundidade: 0.6, Borda_fibra: 0.03, Aba: 0, Raio_borda: 0.01, Linha_agua: 0.05,
Rampa_fundo: 0.15, Alt_degrau: 0.1, Piso_degrau: 0.05, Espelho_avanco: 0, Assento_abaixo: 0.3,
Borda_atermica: 0, Esp_atermica: 0.005, Folga_cava: 0, Lastro: 0
};
function k(A) {
A = A || {};
var B = [], C = {}, D;
for (D in i) {
if (!Object.prototype.hasOwnProperty.call(i, D)) continue;
var E = A[D];
if (E === undefined || E === null) { C[D] = i[D]; continue; }
if (!d(E) || E < j[D]) {
B.push("Parâmetro " + D + " inválido (" + E + "): usei o padrão " + i[D] + ".");
C[D] = i[D];
} else C[D] = E;
}
C.Com_agua = e(A.Com_agua, true);
C.Com_dispositivos = e(A.Com_dispositivos, true);
C.Espelhar = e(A.Espelhar, false);
C.Com_degrau_escada = e(A.Com_degrau_escada, true);
var F = C.Profundidade, G = C.Largura / 2;
if (C.Linha_agua > F - 0.3) { B.push("Linha_agua incompatível com a Profundidade: ajustada."); C.Linha_agua = Math.max(0.05, F - 0.3); }
if (C.Assento_abaixo < C.Linha_agua + 0.1) { B.push("Assento_abaixo muito perto da linha d'água: ajustado."); C.Assento_abaixo = C.Linha_agua + 0.1; }
if (C.Assento_abaixo > F - 0.15) { B.push("Assento_abaixo muito fundo para a Profundidade: ajustado."); C.Assento_abaixo = F - 0.15; }
if (C.Rampa_fundo < C.Borda_fibra + 0.05) { B.push("Rampa_fundo menor que a borda: ajustada."); C.Rampa_fundo = C.Borda_fibra + 0.05; }
if (G - C.Rampa_fundo < 0.3) { B.push("Rampa_fundo come a largura do fundo: ajustada."); C.Rampa_fundo = G - 0.3; }
C.avisos = B;
return C;
}
function l(A) {
var B = A.Comprimento / 2, C = A.Largura / 2, D = A.Profundidade, E = A.Linha_agua, F = A.Assento_abaixo;
var G = B - A.Borda_fibra, H = C - A.Borda_fibra;
var I = (A.Rampa_fundo - A.Borda_fibra - 0.025) / (D - E);
var J = { hc: B, hl: C, P: D, LA: E, A: F, a: G, b: H, incl: I, avisos: [] };
J.meiaLarg = function (W) { return (H - 0.025) - (Math.abs(W) - E) * I; };
J.fundoX = function (W) { return (G - 0.025) - (Math.abs(W) - E) * I; };
J.paredeEscada = function (W) { return (B - 0.125) - (Math.abs(W) - E) * (0.075 / (F - E)); };
var K = Math.max(1, Math.round((D - F) / A.Alt_degrau)), L = (D - F) / K;
var M = B - 0.754, N = A.Espelho_avanco, O = A.Piso_degrau;
var P = -(B - A.Rampa_fundo) + 0.3, Q = M - K * N - (K - 1) * O;
if (Q < P) {
if (K > 1) {
var R = (M - K * N - P) / (K - 1);
if (R < 0.05) R = 0.05;
J.avisos.push("Escada do fundo não cabe no comprimento: Piso_degrau reduzido de " + O.toFixed(3) + " para " + R.toFixed(3) + " m.");
O = R;
} else J.avisos.push("Escada do fundo não cabe no comprimento: aumente Comprimento ou reduza Rampa_fundo.");
}
var S = [
{ z: 0, xd: G, rR: 0.12 },
{ z: -E, xd: B - 0.125, rR: 0.12 },
{ z: -F, xd: B - 0.20, rR: 0.10 },
{ z: -F, xd: M, rR: 0.03 }
];
var T = M;
for (var U = 1; U <= K; U++) {
var V = (U === K) ? -D : -F - U * L;
T -= N; S.push({ z: V, xd: T, rR: 0.03 });
if (U < K) { T -= O; S.push({ z: V, xd: T, rR: 0.03 }); }
}
J.rows = S; J.N = K; J.h = L; J.piso = O;
J.esc = {
xTopo: B - 0.44, xBase: B - 0.495, yTopo: -(C - 0.73), yBase: -(C - 0.70),
zBase: -F, zTopo: -(F - A.Alt_degrau)
};
return J;
}
function m(A, B) {
var C = [];
for (var D = 0; D < A.rows.length; D++) {
var E = A.rows[D], F = E.z < -0.01 ? E.z - B : E.z;
var G = (D === 0) ? A.a : A.fundoX(E.z), H = (D === 0) ? A.b : A.meiaLarg(E.z);
C.push(h(-G - B, E.xd + B, H + B, 0.12 + B, E.rR + B, F));
}
return C;
}
function n(A, B) {
var C = B.esc, D = -(B.A - A.Alt_degrau / 2), E = A.Espelhar ? 1 : -1, F;
F = { secoes: m(B, 0).map(function (G) { return { y: G[0][2], pts: G.map(function (H) { return [H[0], E * H[1]]; }) }; }).reverse(), descontos: [] };
if (A.Com_degrau_escada) F.descontos.push({ y0: C.zBase, y1: C.zTopo, area: (B.paredeEscada(D) - (C.xTopo + C.xBase) / 2) * (B.meiaLarg(D) - (Math.abs(C.yTopo) + Math.abs(C.yBase)) / 2) });
return F;
}
function o(A, B) {
var C = B.rows;
function D(L) {
for (var M = 1; M < C.length - 1; M++) {
var N = C[M].z, O = C[M + 1].z;
if (N > O && L <= N && L >= O) return C[M].xd + (C[M + 1].xd - C[M].xd) * (N - L) / (N - O);
}
return C[C.length - 1].xd;
}
var E = Math.max(100, Math.round((B.P - B.LA) * 1000)), F = (B.P - B.LA) / E, G = 0;
for (var H = 0; H < E; H++) {
var I = -B.LA - (H + 0.5) * F;
G += (B.fundoX(I) + D(I)) * (B.meiaLarg(I) * 2) * F;
}
if (A.Com_degrau_escada) {
var J = B.esc, K = -(B.A - A.Alt_degrau / 2);
G -= (B.paredeEscada(K) - (J.xTopo + J.xBase) / 2) * (B.meiaLarg(K) - (Math.abs(J.yTopo) + Math.abs(J.yBase)) / 2) * A.Alt_degrau;
}
return G * 1000.0;
}
function p(A) { var B = {}, C; for (C in A) if (Object.prototype.hasOwnProperty.call(A, C)) B[C] = (typeof A[C] === "number") ? b(A[C]) : A[C]; return B; }
function q(A, B) {
var C = B.hc, D = B.hl, E = A.Espelhar ? -1 : 1;
return {
skimmer: p({ x: C - 1.145, y: -0.60, z: E * (D + 0.15) }),
ralo: p({ x: -C + 1.45, y: -B.P, z: 0 }),
retornos: [p({ x: C - 1.46, y: -0.40, z: E * B.meiaLarg(-0.40) }), p({ x: -C + 0.84, y: -0.40, z: E * B.meiaLarg(-0.40) })],
aspiracao: p({ x: -0.36 * (C / 2), y: -0.35, z: E * B.meiaLarg(-0.35) }),
lado: E
};
}
function r(A) { return { hC: b(A.Comprimento / 2 + A.Borda_atermica), hL: b(A.Largura / 2 + A.Borda_atermica) }; }
function s(A) { var B = k(A); return q(B, l(B)); }
function t(A) { return r(k(A)); }
function u(A) {
var B = k(A), C = l(B), D = B.avisos.concat(C.avisos);
var E = new f(), F = "Fibra Splash azul", G = "Borda atermica", H = "Dispositivo branco", I = "Dispositivo preto";
var J = C.hc, K = C.hl, L = C.P, M = C.LA, N, O, P, Q;
var R = m(C, 0);
for (N = 0; N < R.length - 1; N++) E.costura(F, R[N], R[N + 1], true);
E.tampa(F, R[R.length - 1], true);
if (B.Com_degrau_escada) {
var S = C.esc, T = S.zBase, U = S.zTopo;
var V = C.paredeEscada(T) + 0.03, W = C.paredeEscada(U) + 0.03;
var X = -C.meiaLarg(T) - 0.03, Y = -C.meiaLarg(U) - 0.03;
E.quad(F, [S.xTopo, Y, U], [W, Y, U], [W, S.yTopo, U], [S.xTopo, S.yTopo, U]);
E.quad(F, [S.xBase, X, T], [S.xTopo, Y, U], [S.xTopo, S.yTopo, U], [S.xBase, S.yBase, T]);
E.quad(F, [S.xBase, S.yBase, T], [S.xTopo, S.yTopo, U], [W, S.yTopo, U], [V, S.yBase, T]);
}
var Z = m(C, 0.015);
Z[0] = Z[0].map(function (ta) { return [ta[0], ta[1], -B.Aba]; });
for (N = 0; N < Z.length - 1; N++) E.costura(F, Z[N], Z[N + 1], false);
E.tampa(F, Z[Z.length - 1], false);
var _ = h(-J, J, K, B.Raio_borda, B.Raio_borda, 0);
var $ = _.map(function (ta) { return [ta[0], ta[1], -B.Aba]; });
Q = _.length;
for (O = 0; O < Q; O++) { P = (O + 1) % Q; E.quad(F, _[O], _[P], R[0][P], R[0][O]); }
E.costura(F, _, $, false);
for (O = 0; O < Q; O++) { P = (O + 1) % Q; E.quad(F, $[P], $[O], Z[0][O], Z[0][P]); }
if (B.Borda_atermica > 0) {
var aa = J + B.Borda_atermica, ba = K + B.Borda_atermica, ca = -B.Esp_atermica;
var da = h(-aa, aa, ba, 0.001, 0.001, 0), ea = da.map(function (ta) { return [ta[0], ta[1], ca]; });
var fa = _.map(function (ta) { return [ta[0], ta[1], ca]; });
for (O = 0; O < Q; O++) {
P = (O + 1) % Q;
E.quad(G, da[O], da[P], _[P], _[O]);
E.quad(G, fa[O], fa[P], ea[P], ea[O]);
}
E.costura(G, da, ea, false);
E.costura(G, _, fa, true);
}
if (B.Com_agua) {
var ga = h(-C.fundoX(-M) - 0.002, (J - 0.125) + 0.002, C.meiaLarg(-M) + 0.002, 0.12, 0.12, -M);
E.tampa("Agua da piscina RA", ga, true); E.tampa("Agua da piscina RA", ga, false);
}
var ha = J - 1.145, ia = J - 1.46, ja = -J + 0.84, ka = -0.36 * (J / 2), la = -J + 1.45;
var ma = -C.meiaLarg(-(M + 0.02));
if (B.Com_dispositivos) {
E.caixa(H, ha - 0.11, ha + 0.11, ma - 0.02, ma + 0.006, -M - 0.09, -M + 0.05);
E.caixa(I, ha - 0.09, ha + 0.09, ma + 0.0035, ma + 0.0075, -M - 0.075, -M + 0.035);
E.caixa(H, ha - 0.13, ha + 0.13, -(K + 0.30), -(K - 0.10), -0.60, -0.05);
E.revolucao(H, ha, -(K + 0.15), [[0, -0.05], [0.115, -0.05], [0.115, 0.008], [0.10, 0.012], [0, 0.012]]);
var na = [[ia, 0.028, -0.40], [ja, 0.028, -0.40], [ka, 0.036, -0.35]];
for (N = 0; N < na.length; N++) {
var oa = na[N][0], pa = na[N][1], qa = na[N][2], ra = -C.meiaLarg(qa);
E.revolucao(H, oa, 0, [[0, ra + 0.018], [pa * 0.55, ra + 0.018], [pa, ra + 0.006], [pa, ra - 0.01], [0, ra - 0.01]], 28, "y", qa);
}
E.revolucao(H, la, 0, [[0, -L], [0.11, -L], [0.11, -L + 0.008], [0.09, -L + 0.013], [0, -L + 0.013]]);
}
var sa = q(B, C);
return {
grupos: E.saida(B.Espelhar), portas: sa,
recorte: r(B),
cava: { C: b(B.Comprimento + 2 * B.Folga_cava), L: b(B.Largura + 2 * B.Folga_cava), H: b(L + B.Lastro) },
volumeAguaL: Math.round(o(B, C) * 10) / 10,
interior: n(B, C),
avisos: D
};
}
function v(A) {
A = A || {};
var B = [], C = { Base_C: 0.86, Base_L: 0.50, Base_esp: 0.07, Base_acima: 0.01 }, D;
var E = { Com_base: e(A.Com_base, true) };
for (D in C) {
if (!Object.prototype.hasOwnProperty.call(C, D)) continue;
var F = A[D];
if (F === undefined || F === null) E[D] = C[D];
else if (!d(F) || F <= 0) { B.push("Parâmetro " + D + " inválido (" + F + "): usei o padrão " + C[D] + "."); E[D] = C[D]; }
else E[D] = F;
}
E.avisos = B;
return E;
}
function w(A) {
function B(F) { return F / 1000.0; }
var C = A.Com_base ? A.Base_acima : 0, D = b(-(B(135) - 0.2215)), E = function (F) { return B(F) - 0.258; };
return {
succao: { x: b(E(733)), y: b(C + B(12)), z: 0 },
retorno: { x: b(E(168)), y: b(C + B(93)), z: D },
hidroterapia: { x: b(E(248)), y: b(C + B(93)), z: D },
drenagem: { x: b(E(327)), y: b(C + B(93)), z: D }
};
}
function x(A) { return w(v(A)); }
function y(A) {
var B = v(A), C = B.avisos;
var D = new f(), E = "Tampa Dry Pump", F = "Equipamento cinza escuro", G = "Equipamento preto RA", H = "Equipamento cinza claro", I = "PVC branco", J = "Etiqueta Dry Pump";
var K = 0.258, L = 0.2215;
function M(Da) { return Da / 1000.0; }
function N(Da) { return M(Da) - K; }
function O(Da) { return M(Da) - L; }
var P = M, Q = 4;
function R(Da, Ea, Fa, Ga, Ha, Ia) {
Ia = Ia || 6; var Ja = [];
for (var Ka = 0; Ka <= Ia; Ka++) { var La = c(Ga + (Ha - Ga) * Ka / Ia); Ja.push([Da + Fa * Math.cos(La), Ea + Fa * Math.sin(La)]); }
return Ja;
}
function S(Da, Ea, Fa) { return Da.map(function (Ga) { return [Ea(Ga[0]), Fa(Ga[1])]; }); }
var T, U;
var V = [[20, 0], [73, 0]].concat(R(125, 215, 34, 180, 90), R(403, 215, 34, 90, 0), [[456, 0], [500, 0], [500, 282], [20, 282]]);
D.extrusaoY(E, S(V, N, P), O(15), O(15 + Q));
D.extrusaoY(E, S([[20, 0], [500, 0], [500, 329], [20, 329]], N, P), O(426 - Q), O(426));
var W = [[15, 0], [426, 0], [426, 329], [203, 329], [57, 325], [15, 282]];
D.extrusaoX(E, S(W, O, P), N(16), N(20));
var X = [[15, 0], [113, 0]].concat(R(221, 150, 91, 180, 0, 10), [[327, 0], [426, 0], [426, 329], [203, 329], [57, 325], [15, 282]]);
D.extrusaoX(E, S(X, O, P), N(500), N(500 + Q));
function Y(Da, Ea, Fa) { return [N(Da), O(Ea), P(Fa)]; }
var Z = 16, _ = 504;
D.dupla(E, Y(Z, 15, 282), Y(_, 15, 282), Y(_, 57, 325), Y(Z, 57, 325));
D.dupla(E, Y(Z, 57, 325), Y(_, 57, 325), Y(_, 203, 329), Y(Z, 203, 329));
var $ = 127, aa = 403, ba = 246, ca = 382, da = 329, ea = 383;
D.dupla(E, Y(Z, 203, da), Y(_, 203, da), Y(aa, ba, ea), Y($, ba, ea));
D.dupla(E, Y(_, 203, da), Y(_, 426, da), Y(aa, ca, ea), Y(aa, ba, ea));
D.dupla(E, Y(_, 426, da), Y(Z, 426, da), Y($, ca, ea), Y(aa, ca, ea));
D.dupla(E, Y(Z, 426, da), Y(Z, 203, da), Y($, ba, ea), Y($, ca, ea));
D.dupla(E, Y($, ba, ea), Y(aa, ba, ea), Y(aa, ca, ea), Y($, ca, ea));
D.caixa(J, N(180), N(341), O(282), O(353), P(383), P(385));
D.caixa(E, N(16), N(504), O(13), O(15), P(278), P(282));
var fa = [[0, 516, 426, 443], [0, 73, 0, 15], [456, 516, 0, 15], [0, 16, 15, 426], [504, 516, 15, 113], [504, 516, 327, 426]];
for (T = 0; T < fa.length; T++) D.caixa(E, N(fa[T][0]), N(fa[T][1]), O(fa[T][2]), O(fa[T][3]), P(0), P(8));
var ga = [40, 450];
for (T = 0; T < 2; T++) {
D.caixa(E, N(ga[T]), N(ga[T] + 26), O(0), O(15), P(0), P(157));
D.caixa(E, N(ga[T]), N(ga[T] + 26), O(426), O(443), P(0), P(247));
}
D.caixa(F, N(136), N(660), O(129.5), O(313.5), P(0), P(43), M(6));
D.caixa(F, N(238), N(337), O(165), O(278), P(43), P(58), M(6));
D.caixa(F, N(262), N(313), O(190), O(253), P(58), P(80), M(6));
var ha = O(221.5), ia = P(135);
D.revolucao(G, 0, ha, [[0, N(200)], [M(52), N(200)], [M(60), N(214)], [M(60), N(372)], [M(52), N(384)], [0, N(384)]], 28, "x", ia);
for (U = 0; U < 16; U++) {
var ja = 2 * Math.PI * U / 16;
D.caixa(G, N(218), N(368), ha + M(62) * Math.cos(ja) - M(2.5), ha + M(62) * Math.cos(ja) + M(2.5), ia + M(62) * Math.sin(ja) - M(2.5), ia + M(62) * Math.sin(ja) + M(2.5));
}
D.revolucao(F, 0, ha, [[0, N(384)], [M(58), N(384)], [M(58), N(397)], [M(92), N(397)], [M(92), N(403)], [M(70), N(403)], [M(70), N(425)], [M(92), N(425)], [M(92), N(431)], [M(86), N(445)], [M(66), N(535)], [0, N(535)]], 28, "x", ia);
var ka = [[60, 60], [-60, 60], [60, -60], [-60, -60]];
for (T = 0; T < 4; T++) D.revolucao(G, 0, ha + M(ka[T][0]), [[0, N(392)], [M(7), N(392)], [M(7), N(436)], [0, N(436)]], 8, "x", ia + M(ka[T][1]));
var la = [34, -34];
for (T = 0; T < 2; T++) D.caixa(F, N(505), N(590), ha - M(55), ha + M(55), ia + M(la[T]) - M(5), ia + M(la[T]) + M(5));
var ma = N(589), na = O(221.5);
D.revolucao(F, ma, na, [[0, P(43)], [M(64), P(43)], [M(63.5), P(60)], [M(60), P(268)], [M(64), P(273)], [0, P(273)]]);
D.revolucao(G, ma, na, [[0, P(268)], [M(75.5), P(273)], [M(75.5), P(299)], [M(68), P(303)], [M(50), P(311)], [M(25), P(314)], [0, P(314)]], 36);
for (U = 0; U < 20; U++) {
var oa = 2 * Math.PI * U / 20, pa = ma + M(75.5) * Math.cos(oa), qa = na + M(75.5) * Math.sin(oa);
D.caixa(G, pa - M(3), pa + M(3), qa - M(3), qa + M(3), P(275), P(298));
}
D.revolucao(H, ma, na, [[M(40), P(310.5)], [M(40), P(312.5)], [0, P(315)]], 24);
var ra = P(233), sa = N(733);
D.revolucao(F, 0, na, [[0, N(640)], [M(29.5), N(640)], [M(29.5), N(679)], [M(33), N(679)], [M(33), N(688)], [M(29.5), N(688)], [M(29.5), N(703)], [0, N(703)]], 28, "x", ra);
var ta = [];
for (var ua = 0; ua <= 90; ua += 15) ta.push([N(703) + M(30) * Math.sin(c(ua)), na, ra - M(30) + M(30) * Math.cos(c(ua))]);
for (T = 0; T < ta.length - 1; T++) D.tubo(F, [ta[T], ta[T + 1]], M(28), 16);
D.revolucao(F, sa, na, [[0, P(185)], [M(28), P(185)], [M(28), P(203)], [0, P(203)]]);
D.revolucao(G, sa, na, [[0, P(166)], [M(24), P(166)], [M(24), P(185)], [0, P(185)]]);
D.revolucao(G, sa, na, [[0, P(135)], [M(45), P(135)], [M(45), P(165)], [0, P(165)]], 32);
D.revolucao(G, sa, na, [[0, P(116)], [M(26), P(116)], [M(26), P(135)], [0, P(135)]]);
D.revolucao(I, sa, na, [[0, P(12)], [M(20), P(12)], [M(20), P(116)], [0, P(116)]]);
var va = O(135), wa = [168, 248, 327];
for (T = 0; T < 3; T++) {
var xa = N(wa[T]);
D.revolucao(F, xa, va, [[0, P(237)], [M(22), P(242)], [0, P(242)]]);
D.revolucao(F, xa, va, [[M(34.5), P(218)], [M(34.5), P(237)], [0, P(237)]], 24);
D.revolucao(H, xa, va, [[0, P(183)], [M(28), P(183)], [M(35.5), P(195)], [M(35.5), P(206)], [M(28), P(218)], [0, P(218)]], 24);
D.revolucao(H, xa, va, [[0, P(157)], [M(19), P(157)], [M(19), P(183)], [0, P(183)]]);
D.revolucao(F, xa, va, [[0, P(138)], [M(34.5), P(138)], [M(34.5), P(157)], [0, P(157)]], 24);
D.revolucao(G, xa, va, [[0, P(117)], [M(14), P(117)], [M(14), P(138)], [0, P(138)]]);
D.revolucao(I, xa, va, [[0, P(93)], [M(13), P(93)], [M(13), P(117)], [0, P(117)]]);
D.caixa(G, xa - M(22), xa + M(22), va - M(37), va - M(33), P(192), P(209));
D.tubo(F, [[xa, va, P(226)], [xa, O(172), P(226)]], M(15), 10);
}
D.tubo(F, [[N(150), O(172), P(226)], [N(345), O(172), P(226)], [N(345), O(172), P(160)], [N(345), na, P(160)]], M(16), 10);
D.caixa(F, N(148), N(199), O(115), O(160), P(43), P(92));
var ya = 0;
if (B.Com_base) {
ya = B.Base_acima;
D.transladar(0, 0, ya);
var za = 0.12, Aa = B.Base_C / 0.86, Ba = B.Base_L / 0.50;
D.caixa("Concreto base", za + (-0.31 - za) * Aa, za + (0.55 - za) * Aa, -0.25 * Ba, 0.25 * Ba, ya - B.Base_esp, ya);
}
var Ca = w(B);
return { grupos: D.saida(false), portas: Ca, avisos: C };
}
var z = { piscina: u, dryPump: y, portasPiscina: s, portasDryPump: x, recortePiscina: t, padrao: i, _anel: h, _orelhas: g };
a.PiscinaGeo = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
