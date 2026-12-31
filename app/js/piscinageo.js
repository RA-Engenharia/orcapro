/*RA:3b6fdb52f5088faf046b1aed87b5008c:ae769d71809cc07fb7aeb5071528eb60*/
(function (a) {
"use strict";
function b(z) { return Math.round(z * 1e5) / 1e5 + 0; }
function c(z) { return z * Math.PI / 180; }
function d(z) { return typeof z === "number" && isFinite(z); }
function e(z, A) { return (z === undefined || z === null) ? A : !!z; }
function f() { this.v = []; this.grupos = {}; this.ordem = []; }
f.prototype._grupo = function (z) {
if (!Object.prototype.hasOwnProperty.call(this.grupos, z)) { this.grupos[z] = []; this.ordem.push(z); }
return this.grupos[z];
};
f.prototype.pts = function (z) {
var A = this.v.length;
for (var B = 0; B < z.length; B++) this.v.push([+z[B][0], +z[B][1], +z[B][2]]);
return A;
};
f.prototype.tri = function (z, A, B, C) {
var D = this.v[A], E = this.v[B], F = this.v[C];
var G = E[0] - D[0], H = E[1] - D[1], I = E[2] - D[2], J = F[0] - D[0], K = F[1] - D[1], L = F[2] - D[2];
var M = H * L - I * K, N = I * J - G * L, O = G * K - H * J;
if (M * M + N * N + O * O < 1e-16) return;
var P = this._grupo(z); P.push(A, B, C);
};
f.prototype.quad = function (z, A, B, C, D) {
var E = this.pts([A, B, C, D]); this.tri(z, E, E + 1, E + 2); this.tri(z, E, E + 2, E + 3);
};
f.prototype.dupla = function (z, A, B, C, D) { this.quad(z, A, B, C, D); this.quad(z, D, C, B, A); };
f.prototype.costura = function (z, A, B, C) {
var D = A.length, E = this.pts(A), F = this.pts(B);
for (var G = 0; G < D; G++) {
var H = E + G, I = E + (G + 1) % D, J = F + G, K = F + (G + 1) % D;
if (C) { this.tri(z, H, I, K); this.tri(z, H, K, J); }
else { this.tri(z, H, J, K); this.tri(z, H, K, I); }
}
};
f.prototype.tampa = function (z, A, B) {
var C = A.length, D = 0, E = 0, F;
for (F = 0; F < C; F++) { D += A[F][0]; E += A[F][1]; }
var G = this.pts([[D / C, E / C, A[0][2]]]), H = this.pts(A);
for (F = 0; F < C; F++) {
if (B) this.tri(z, G, H + F, H + (F + 1) % C);
else this.tri(z, G, H + (F + 1) % C, H + F);
}
};
f.prototype.prisma = function (z, A, B) {
var C = A.length, D, E;
for (D = 0; D < C; D++) { E = (D + 1) % C; this.quad(z, A[D], A[E], B[E], B[D]); }
this.quadFan(z, A.slice().reverse()); this.quadFan(z, B);
};
f.prototype.caixa = function (z, A, B, C, D, E, F, G) {
var H = G || 0;
this.prisma(z, [[A, C, E], [B, C, E], [B, D, E], [A, D, E]],
[[A + H, C + H, F], [B - H, C + H, F], [B - H, D - H, F], [A + H, D - H, F]]);
};
f.prototype.quadFan = function (z, A) {
var B = this.pts(A);
for (var C = 1; C < A.length - 1; C++) this.tri(z, B, B + C, B + C + 1);
};
f.prototype.revolucao = function (z, A, B, C, D, E, F) {
D = D || 28; E = E || "z"; F = F || 0;
function G(T, U, V) {
var W = T * Math.cos(V), X = T * Math.sin(V);
if (E === "z") return [A + W, B + X, U];
if (E === "x") return [U, B + X, F + W];
return [A + W, U, F + X];
}
for (var H = 0; H < C.length - 1; H++) {
var I = C[H][0], J = C[H][1], K = C[H + 1][0], L = C[H + 1][1];
for (var M = 0; M < D; M++) {
var N = 2 * Math.PI * M / D, O = 2 * Math.PI * (M + 1) / D;
var P = G(I, J, N), Q = G(I, J, O), R = G(K, L, O), S = G(K, L, N);
if (E === "z" || E === "y") this.quad(z, P, Q, R, S); else this.quad(z, S, R, Q, P);
}
}
};
f.prototype.tubo = function (z, A, B, C) {
C = C || 12;
var D = this;
for (var E = 0; E < A.length - 1; E++) {
var F = A[E], G = A[E + 1];
var H = [G[0] - F[0], G[1] - F[1], G[2] - F[2]], I = Math.sqrt(H[0] * H[0] + H[1] * H[1] + H[2] * H[2]);
if (I < 1e-6) continue;
H = [H[0] / I, H[1] / I, H[2] / I];
var J = Math.abs(H[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
var K = [H[1] * J[2] - H[2] * J[1], H[2] * J[0] - H[0] * J[2], H[0] * J[1] - H[1] * J[0]];
var L = Math.sqrt(K[0] * K[0] + K[1] * K[1] + K[2] * K[2]); K = [K[0] / L, K[1] / L, K[2] / L];
var M = [H[1] * K[2] - H[2] * K[1], H[2] * K[0] - H[0] * K[2], H[0] * K[1] - H[1] * K[0]];
var N = (function (R, S) {
return function (T, U) {
var V = 2 * Math.PI * U / C, W = Math.cos(V) * B, X = Math.sin(V) * B;
return [T[0] + R[0] * W + S[0] * X, T[1] + R[1] * W + S[1] * X, T[2] + R[2] * W + S[2] * X];
};
})(K, M);
for (var O = 0; O < C; O++) D.quad(z, N(F, O), N(G, O), N(G, O + 1), N(F, O + 1));
}
for (var P = 0; P < A.length; P++) {
var Q = A[P];
this.revolucao(z, Q[0], Q[1], [[0, Q[2] - B], [B * 0.8, Q[2] - B * 0.6], [B, Q[2]], [B * 0.8, Q[2] + B * 0.6], [0, Q[2] + B]], C);
}
};
f.prototype.extrusaoY = function (z, A, B, C) {
var D = [], E = [], F = [];
for (var G = 0; G < A.length; G++) { D.push([A[G][0], B, A[G][1]]); E.push([A[G][0], C, A[G][1]]); F.push([A[G][0], A[G][1]]); }
this._ext(z, D, E, F);
};
f.prototype.extrusaoX = function (z, A, B, C) {
var D = [], E = [], F = [];
for (var G = 0; G < A.length; G++) { D.push([B, A[G][0], A[G][1]]); E.push([C, A[G][0], A[G][1]]); F.push([A[G][0], A[G][1]]); }
this._ext(z, D, E, F);
};
f.prototype._ext = function (z, A, B, C) {
var D = g(C), E = A.length, F = this.pts(A), G = this.pts(B), H, I, J, K;
for (H = 0; H < D.length; H++) {
I = D[H];
this.tri(z, F + I[0], F + I[1], F + I[2]); this.tri(z, F + I[2], F + I[1], F + I[0]);
this.tri(z, G + I[0], G + I[1], G + I[2]); this.tri(z, G + I[2], G + I[1], G + I[0]);
}
for (J = 0; J < E; J++) {
K = (J + 1) % E;
this.tri(z, F + J, F + K, G + K); this.tri(z, F + J, G + K, G + J);
this.tri(z, G + K, F + K, F + J); this.tri(z, G + J, G + K, F + J);
}
};
f.prototype.transladar = function (z, A, B) {
for (var C = 0; C < this.v.length; C++) { this.v[C][0] += z; this.v[C][1] += A; this.v[C][2] += B; }
};
f.prototype.saida = function (z) {
var A = [];
for (var B = 0; B < this.ordem.length; B++) {
var C = this.ordem[B], D = this.grupos[C];
if (!D.length) continue;
var E = {}, F = [], G = [];
for (var H = 0; H < D.length; H += 3) {
var I = [D[H], D[H + 1], D[H + 2]];
if (z) I = [I[0], I[2], I[1]];
for (var J = 0; J < 3; J++) {
var K = I[J];
if (E[K] === undefined) {
var L = this.v[K], M = z ? -L[1] : L[1];
E[K] = F.length / 3;
F.push(b(L[0]), b(L[2]), b(-M));
}
G.push(E[K]);
}
}
A.push({ material: C, v: F, f: G });
}
return A;
};
function g(z) {
var A = z.length, B = 0, C, D;
for (C = 0; C < A; C++) { D = (C + 1) % A; B += z[C][0] * z[D][1] - z[D][0] * z[C][1]; }
B /= 2;
var E = []; for (C = 0; C < A; C++) E.push(C);
if (!(B > 0)) E.reverse();
function F(U, V, W) { return (V[0] - U[0]) * (W[1] - U[1]) - (V[1] - U[1]) * (W[0] - U[0]); }
var G = [], H = 0;
while (E.length > 3 && H < 20000) {
H++;
var I = false;
for (var J = 0; J < E.length; J++) {
var K = E[(J - 1 + E.length) % E.length], L = E[J], M = E[(J + 1) % E.length];
var N = z[K], O = z[L], P = z[M];
if (F(N, O, P) <= 1e-12) continue;
var Q = false;
for (var R = 0; R < E.length; R++) {
var S = E[R];
if (S === K || S === L || S === M) continue;
var T = z[S];
if (F(N, O, T) >= -1e-12 && F(O, P, T) >= -1e-12 && F(P, N, T) >= -1e-12) { Q = true; break; }
}
if (Q) continue;
G.push([K, L, M]); E.splice(J, 1); I = true; break;
}
if (!I) throw new Error("poligono nao triangulou");
}
G.push(E.slice());
return G;
}
function h(z, A, B, C, D, E, F, G) {
F = F || 6;
if (G === undefined || G === null) G = -B;
var H = [], I = [[A - D, B - D, D, 0], [z + C, B - C, C, 90], [z + C, G + C, C, 180], [A - D, G + D, D, 270]];
for (var J = 0; J < 4; J++) {
for (var K = 0; K <= F; K++) {
var L = c(I[J][3] + 90.0 * K / F);
H.push([I[J][0] + I[J][2] * Math.cos(L), I[J][1] + I[J][2] * Math.sin(L), E]);
}
}
return H;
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
function k(z) {
z = z || {};
var A = [], B = {}, C;
for (C in i) {
if (!Object.prototype.hasOwnProperty.call(i, C)) continue;
var D = z[C];
if (D === undefined || D === null) { B[C] = i[C]; continue; }
if (!d(D) || D < j[C]) {
A.push("Parâmetro " + C + " inválido (" + D + "): usei o padrão " + i[C] + ".");
B[C] = i[C];
} else B[C] = D;
}
B.Com_agua = e(z.Com_agua, true);
B.Com_dispositivos = e(z.Com_dispositivos, true);
B.Espelhar = e(z.Espelhar, false);
B.Com_degrau_escada = e(z.Com_degrau_escada, true);
var E = B.Profundidade, F = B.Largura / 2;
if (B.Linha_agua > E - 0.3) { A.push("Linha_agua incompatível com a Profundidade: ajustada."); B.Linha_agua = Math.max(0.05, E - 0.3); }
if (B.Assento_abaixo < B.Linha_agua + 0.1) { A.push("Assento_abaixo muito perto da linha d'água: ajustado."); B.Assento_abaixo = B.Linha_agua + 0.1; }
if (B.Assento_abaixo > E - 0.15) { A.push("Assento_abaixo muito fundo para a Profundidade: ajustado."); B.Assento_abaixo = E - 0.15; }
if (B.Rampa_fundo < B.Borda_fibra + 0.05) { A.push("Rampa_fundo menor que a borda: ajustada."); B.Rampa_fundo = B.Borda_fibra + 0.05; }
if (F - B.Rampa_fundo < 0.3) { A.push("Rampa_fundo come a largura do fundo: ajustada."); B.Rampa_fundo = F - 0.3; }
B.avisos = A;
return B;
}
function l(z) {
var A = z.Comprimento / 2, B = z.Largura / 2, C = z.Profundidade, D = z.Linha_agua, E = z.Assento_abaixo;
var F = A - z.Borda_fibra, G = B - z.Borda_fibra;
var H = (z.Rampa_fundo - z.Borda_fibra - 0.025) / (C - D);
var I = { hc: A, hl: B, P: C, LA: D, A: E, a: F, b: G, incl: H, avisos: [] };
I.meiaLarg = function (V) { return (G - 0.025) - (Math.abs(V) - D) * H; };
I.fundoX = function (V) { return (F - 0.025) - (Math.abs(V) - D) * H; };
I.paredeEscada = function (V) { return (A - 0.125) - (Math.abs(V) - D) * (0.075 / (E - D)); };
var J = Math.max(1, Math.round((C - E) / z.Alt_degrau)), K = (C - E) / J;
var L = A - 0.754, M = z.Espelho_avanco, N = z.Piso_degrau;
var O = -(A - z.Rampa_fundo) + 0.3, P = L - J * M - (J - 1) * N;
if (P < O) {
if (J > 1) {
var Q = (L - J * M - O) / (J - 1);
if (Q < 0.05) Q = 0.05;
I.avisos.push("Escada do fundo não cabe no comprimento: Piso_degrau reduzido de " + N.toFixed(3) + " para " + Q.toFixed(3) + " m.");
N = Q;
} else I.avisos.push("Escada do fundo não cabe no comprimento: aumente Comprimento ou reduza Rampa_fundo.");
}
var R = [
{ z: 0, xd: F, rR: 0.12 },
{ z: -D, xd: A - 0.125, rR: 0.12 },
{ z: -E, xd: A - 0.20, rR: 0.10 },
{ z: -E, xd: L, rR: 0.03 }
];
var S = L;
for (var T = 1; T <= J; T++) {
var U = (T === J) ? -C : -E - T * K;
S -= M; R.push({ z: U, xd: S, rR: 0.03 });
if (T < J) { S -= N; R.push({ z: U, xd: S, rR: 0.03 }); }
}
I.rows = R; I.N = J; I.h = K; I.piso = N;
I.esc = {
xTopo: A - 0.44, xBase: A - 0.495, yTopo: -(B - 0.73), yBase: -(B - 0.70),
zBase: -E, zTopo: -(E - z.Alt_degrau)
};
return I;
}
function m(z, A) {
var B = [];
for (var C = 0; C < z.rows.length; C++) {
var D = z.rows[C], E = D.z < -0.01 ? D.z - A : D.z;
var F = (C === 0) ? z.a : z.fundoX(D.z), G = (C === 0) ? z.b : z.meiaLarg(D.z);
B.push(h(-F - A, D.xd + A, G + A, 0.12 + A, D.rR + A, E));
}
return B;
}
function n(z, A) {
var B = A.rows;
function C(K) {
for (var L = 1; L < B.length - 1; L++) {
var M = B[L].z, N = B[L + 1].z;
if (M > N && K <= M && K >= N) return B[L].xd + (B[L + 1].xd - B[L].xd) * (M - K) / (M - N);
}
return B[B.length - 1].xd;
}
var D = Math.max(100, Math.round((A.P - A.LA) * 1000)), E = (A.P - A.LA) / D, F = 0;
for (var G = 0; G < D; G++) {
var H = -A.LA - (G + 0.5) * E;
F += (A.fundoX(H) + C(H)) * (A.meiaLarg(H) * 2) * E;
}
if (z.Com_degrau_escada) {
var I = A.esc, J = -(A.A - z.Alt_degrau / 2);
F -= (A.paredeEscada(J) - (I.xTopo + I.xBase) / 2) * (A.meiaLarg(J) - (Math.abs(I.yTopo) + Math.abs(I.yBase)) / 2) * z.Alt_degrau;
}
return F * 1000.0;
}
function o(z) { var A = {}, B; for (B in z) if (Object.prototype.hasOwnProperty.call(z, B)) A[B] = (typeof z[B] === "number") ? b(z[B]) : z[B]; return A; }
function p(z, A) {
var B = A.hc, C = A.hl, D = z.Espelhar ? -1 : 1;
return {
skimmer: o({ x: B - 1.145, y: -0.60, z: D * (C + 0.15) }),
ralo: o({ x: -B + 1.45, y: -A.P, z: 0 }),
retornos: [o({ x: B - 1.46, y: -0.40, z: D * A.meiaLarg(-0.40) }), o({ x: -B + 0.84, y: -0.40, z: D * A.meiaLarg(-0.40) })],
aspiracao: o({ x: -0.36 * (B / 2), y: -0.35, z: D * A.meiaLarg(-0.35) }),
lado: D
};
}
function q(z) { return { hC: b(z.Comprimento / 2 + z.Borda_atermica), hL: b(z.Largura / 2 + z.Borda_atermica) }; }
function r(z) { var A = k(z); return p(A, l(A)); }
function s(z) { return q(k(z)); }
function t(z) {
var A = k(z), B = l(A), C = A.avisos.concat(B.avisos);
var D = new f(), E = "Fibra Splash azul", F = "Borda atermica", G = "Dispositivo branco", H = "Dispositivo preto";
var I = B.hc, J = B.hl, K = B.P, L = B.LA, M, N, O, P;
var Q = m(B, 0);
for (M = 0; M < Q.length - 1; M++) D.costura(E, Q[M], Q[M + 1], true);
D.tampa(E, Q[Q.length - 1], true);
if (A.Com_degrau_escada) {
var R = B.esc, S = R.zBase, T = R.zTopo;
var U = B.paredeEscada(S) + 0.03, V = B.paredeEscada(T) + 0.03;
var W = -B.meiaLarg(S) - 0.03, X = -B.meiaLarg(T) - 0.03;
D.quad(E, [R.xTopo, X, T], [V, X, T], [V, R.yTopo, T], [R.xTopo, R.yTopo, T]);
D.quad(E, [R.xBase, W, S], [R.xTopo, X, T], [R.xTopo, R.yTopo, T], [R.xBase, R.yBase, S]);
D.quad(E, [R.xBase, R.yBase, S], [R.xTopo, R.yTopo, T], [V, R.yTopo, T], [U, R.yBase, S]);
}
var Y = m(B, 0.015);
Y[0] = Y[0].map(function (sa) { return [sa[0], sa[1], -A.Aba]; });
for (M = 0; M < Y.length - 1; M++) D.costura(E, Y[M], Y[M + 1], false);
D.tampa(E, Y[Y.length - 1], false);
var Z = h(-I, I, J, A.Raio_borda, A.Raio_borda, 0);
var _ = Z.map(function (sa) { return [sa[0], sa[1], -A.Aba]; });
P = Z.length;
for (N = 0; N < P; N++) { O = (N + 1) % P; D.quad(E, Z[N], Z[O], Q[0][O], Q[0][N]); }
D.costura(E, Z, _, false);
for (N = 0; N < P; N++) { O = (N + 1) % P; D.quad(E, _[O], _[N], Y[0][N], Y[0][O]); }
if (A.Borda_atermica > 0) {
var $ = I + A.Borda_atermica, aa = J + A.Borda_atermica, ba = -A.Esp_atermica;
var ca = h(-$, $, aa, 0.001, 0.001, 0), da = ca.map(function (sa) { return [sa[0], sa[1], ba]; });
var ea = Z.map(function (sa) { return [sa[0], sa[1], ba]; });
for (N = 0; N < P; N++) {
O = (N + 1) % P;
D.quad(F, ca[N], ca[O], Z[O], Z[N]);
D.quad(F, ea[N], ea[O], da[O], da[N]);
}
D.costura(F, ca, da, false);
D.costura(F, Z, ea, true);
}
if (A.Com_agua) {
var fa = h(-B.fundoX(-L) - 0.002, (I - 0.125) + 0.002, B.meiaLarg(-L) + 0.002, 0.12, 0.12, -L);
D.tampa("Agua da piscina RA", fa, true); D.tampa("Agua da piscina RA", fa, false);
}
var ga = I - 1.145, ha = I - 1.46, ia = -I + 0.84, ja = -0.36 * (I / 2), ka = -I + 1.45;
var la = -B.meiaLarg(-(L + 0.02));
if (A.Com_dispositivos) {
D.caixa(G, ga - 0.11, ga + 0.11, la - 0.02, la + 0.006, -L - 0.09, -L + 0.05);
D.caixa(H, ga - 0.09, ga + 0.09, la + 0.0035, la + 0.0075, -L - 0.075, -L + 0.035);
D.caixa(G, ga - 0.13, ga + 0.13, -(J + 0.30), -(J - 0.10), -0.60, -0.05);
D.revolucao(G, ga, -(J + 0.15), [[0, -0.05], [0.115, -0.05], [0.115, 0.008], [0.10, 0.012], [0, 0.012]]);
var ma = [[ha, 0.028, -0.40], [ia, 0.028, -0.40], [ja, 0.036, -0.35]];
for (M = 0; M < ma.length; M++) {
var na = ma[M][0], oa = ma[M][1], pa = ma[M][2], qa = -B.meiaLarg(pa);
D.revolucao(G, na, 0, [[0, qa + 0.018], [oa * 0.55, qa + 0.018], [oa, qa + 0.006], [oa, qa - 0.01], [0, qa - 0.01]], 28, "y", pa);
}
D.revolucao(G, ka, 0, [[0, -K], [0.11, -K], [0.11, -K + 0.008], [0.09, -K + 0.013], [0, -K + 0.013]]);
}
var ra = p(A, B);
return {
grupos: D.saida(A.Espelhar), portas: ra,
recorte: q(A),
cava: { C: b(A.Comprimento + 2 * A.Folga_cava), L: b(A.Largura + 2 * A.Folga_cava), H: b(K + A.Lastro) },
volumeAguaL: Math.round(n(A, B) * 10) / 10,
avisos: C
};
}
function u(z) {
z = z || {};
var A = [], B = { Base_C: 0.86, Base_L: 0.50, Base_esp: 0.07, Base_acima: 0.01 }, C;
var D = { Com_base: e(z.Com_base, true) };
for (C in B) {
if (!Object.prototype.hasOwnProperty.call(B, C)) continue;
var E = z[C];
if (E === undefined || E === null) D[C] = B[C];
else if (!d(E) || E <= 0) { A.push("Parâmetro " + C + " inválido (" + E + "): usei o padrão " + B[C] + "."); D[C] = B[C]; }
else D[C] = E;
}
D.avisos = A;
return D;
}
function v(z) {
function A(E) { return E / 1000.0; }
var B = z.Com_base ? z.Base_acima : 0, C = b(-(A(135) - 0.2215)), D = function (E) { return A(E) - 0.258; };
return {
succao: { x: b(D(733)), y: b(B + A(12)), z: 0 },
retorno: { x: b(D(168)), y: b(B + A(93)), z: C },
hidroterapia: { x: b(D(248)), y: b(B + A(93)), z: C },
drenagem: { x: b(D(327)), y: b(B + A(93)), z: C }
};
}
function w(z) { return v(u(z)); }
function x(z) {
var A = u(z), B = A.avisos;
var C = new f(), D = "Tampa Dry Pump", E = "Equipamento cinza escuro", F = "Equipamento preto RA", G = "Equipamento cinza claro", H = "PVC branco", I = "Etiqueta Dry Pump";
var J = 0.258, K = 0.2215;
function L(Ca) { return Ca / 1000.0; }
function M(Ca) { return L(Ca) - J; }
function N(Ca) { return L(Ca) - K; }
var O = L, P = 4;
function Q(Ca, Da, Ea, Fa, Ga, Ha) {
Ha = Ha || 6; var Ia = [];
for (var Ja = 0; Ja <= Ha; Ja++) { var Ka = c(Fa + (Ga - Fa) * Ja / Ha); Ia.push([Ca + Ea * Math.cos(Ka), Da + Ea * Math.sin(Ka)]); }
return Ia;
}
function R(Ca, Da, Ea) { return Ca.map(function (Fa) { return [Da(Fa[0]), Ea(Fa[1])]; }); }
var S, T;
var U = [[20, 0], [73, 0]].concat(Q(125, 215, 34, 180, 90), Q(403, 215, 34, 90, 0), [[456, 0], [500, 0], [500, 282], [20, 282]]);
C.extrusaoY(D, R(U, M, O), N(15), N(15 + P));
C.extrusaoY(D, R([[20, 0], [500, 0], [500, 329], [20, 329]], M, O), N(426 - P), N(426));
var V = [[15, 0], [426, 0], [426, 329], [203, 329], [57, 325], [15, 282]];
C.extrusaoX(D, R(V, N, O), M(16), M(20));
var W = [[15, 0], [113, 0]].concat(Q(221, 150, 91, 180, 0, 10), [[327, 0], [426, 0], [426, 329], [203, 329], [57, 325], [15, 282]]);
C.extrusaoX(D, R(W, N, O), M(500), M(500 + P));
function X(Ca, Da, Ea) { return [M(Ca), N(Da), O(Ea)]; }
var Y = 16, Z = 504;
C.dupla(D, X(Y, 15, 282), X(Z, 15, 282), X(Z, 57, 325), X(Y, 57, 325));
C.dupla(D, X(Y, 57, 325), X(Z, 57, 325), X(Z, 203, 329), X(Y, 203, 329));
var _ = 127, $ = 403, aa = 246, ba = 382, ca = 329, da = 383;
C.dupla(D, X(Y, 203, ca), X(Z, 203, ca), X($, aa, da), X(_, aa, da));
C.dupla(D, X(Z, 203, ca), X(Z, 426, ca), X($, ba, da), X($, aa, da));
C.dupla(D, X(Z, 426, ca), X(Y, 426, ca), X(_, ba, da), X($, ba, da));
C.dupla(D, X(Y, 426, ca), X(Y, 203, ca), X(_, aa, da), X(_, ba, da));
C.dupla(D, X(_, aa, da), X($, aa, da), X($, ba, da), X(_, ba, da));
C.caixa(I, M(180), M(341), N(282), N(353), O(383), O(385));
C.caixa(D, M(16), M(504), N(13), N(15), O(278), O(282));
var ea = [[0, 516, 426, 443], [0, 73, 0, 15], [456, 516, 0, 15], [0, 16, 15, 426], [504, 516, 15, 113], [504, 516, 327, 426]];
for (S = 0; S < ea.length; S++) C.caixa(D, M(ea[S][0]), M(ea[S][1]), N(ea[S][2]), N(ea[S][3]), O(0), O(8));
var fa = [40, 450];
for (S = 0; S < 2; S++) {
C.caixa(D, M(fa[S]), M(fa[S] + 26), N(0), N(15), O(0), O(157));
C.caixa(D, M(fa[S]), M(fa[S] + 26), N(426), N(443), O(0), O(247));
}
C.caixa(E, M(136), M(660), N(129.5), N(313.5), O(0), O(43), L(6));
C.caixa(E, M(238), M(337), N(165), N(278), O(43), O(58), L(6));
C.caixa(E, M(262), M(313), N(190), N(253), O(58), O(80), L(6));
var ga = N(221.5), ha = O(135);
C.revolucao(F, 0, ga, [[0, M(200)], [L(52), M(200)], [L(60), M(214)], [L(60), M(372)], [L(52), M(384)], [0, M(384)]], 28, "x", ha);
for (T = 0; T < 16; T++) {
var ia = 2 * Math.PI * T / 16;
C.caixa(F, M(218), M(368), ga + L(62) * Math.cos(ia) - L(2.5), ga + L(62) * Math.cos(ia) + L(2.5), ha + L(62) * Math.sin(ia) - L(2.5), ha + L(62) * Math.sin(ia) + L(2.5));
}
C.revolucao(E, 0, ga, [[0, M(384)], [L(58), M(384)], [L(58), M(397)], [L(92), M(397)], [L(92), M(403)], [L(70), M(403)], [L(70), M(425)], [L(92), M(425)], [L(92), M(431)], [L(86), M(445)], [L(66), M(535)], [0, M(535)]], 28, "x", ha);
var ja = [[60, 60], [-60, 60], [60, -60], [-60, -60]];
for (S = 0; S < 4; S++) C.revolucao(F, 0, ga + L(ja[S][0]), [[0, M(392)], [L(7), M(392)], [L(7), M(436)], [0, M(436)]], 8, "x", ha + L(ja[S][1]));
var ka = [34, -34];
for (S = 0; S < 2; S++) C.caixa(E, M(505), M(590), ga - L(55), ga + L(55), ha + L(ka[S]) - L(5), ha + L(ka[S]) + L(5));
var la = M(589), ma = N(221.5);
C.revolucao(E, la, ma, [[0, O(43)], [L(64), O(43)], [L(63.5), O(60)], [L(60), O(268)], [L(64), O(273)], [0, O(273)]]);
C.revolucao(F, la, ma, [[0, O(268)], [L(75.5), O(273)], [L(75.5), O(299)], [L(68), O(303)], [L(50), O(311)], [L(25), O(314)], [0, O(314)]], 36);
for (T = 0; T < 20; T++) {
var na = 2 * Math.PI * T / 20, oa = la + L(75.5) * Math.cos(na), pa = ma + L(75.5) * Math.sin(na);
C.caixa(F, oa - L(3), oa + L(3), pa - L(3), pa + L(3), O(275), O(298));
}
C.revolucao(G, la, ma, [[L(40), O(310.5)], [L(40), O(312.5)], [0, O(315)]], 24);
var qa = O(233), ra = M(733);
C.revolucao(E, 0, ma, [[0, M(640)], [L(29.5), M(640)], [L(29.5), M(679)], [L(33), M(679)], [L(33), M(688)], [L(29.5), M(688)], [L(29.5), M(703)], [0, M(703)]], 28, "x", qa);
var sa = [];
for (var ta = 0; ta <= 90; ta += 15) sa.push([M(703) + L(30) * Math.sin(c(ta)), ma, qa - L(30) + L(30) * Math.cos(c(ta))]);
for (S = 0; S < sa.length - 1; S++) C.tubo(E, [sa[S], sa[S + 1]], L(28), 16);
C.revolucao(E, ra, ma, [[0, O(185)], [L(28), O(185)], [L(28), O(203)], [0, O(203)]]);
C.revolucao(F, ra, ma, [[0, O(166)], [L(24), O(166)], [L(24), O(185)], [0, O(185)]]);
C.revolucao(F, ra, ma, [[0, O(135)], [L(45), O(135)], [L(45), O(165)], [0, O(165)]], 32);
C.revolucao(F, ra, ma, [[0, O(116)], [L(26), O(116)], [L(26), O(135)], [0, O(135)]]);
C.revolucao(H, ra, ma, [[0, O(12)], [L(20), O(12)], [L(20), O(116)], [0, O(116)]]);
var ua = N(135), va = [168, 248, 327];
for (S = 0; S < 3; S++) {
var wa = M(va[S]);
C.revolucao(E, wa, ua, [[0, O(237)], [L(22), O(242)], [0, O(242)]]);
C.revolucao(E, wa, ua, [[L(34.5), O(218)], [L(34.5), O(237)], [0, O(237)]], 24);
C.revolucao(G, wa, ua, [[0, O(183)], [L(28), O(183)], [L(35.5), O(195)], [L(35.5), O(206)], [L(28), O(218)], [0, O(218)]], 24);
C.revolucao(G, wa, ua, [[0, O(157)], [L(19), O(157)], [L(19), O(183)], [0, O(183)]]);
C.revolucao(E, wa, ua, [[0, O(138)], [L(34.5), O(138)], [L(34.5), O(157)], [0, O(157)]], 24);
C.revolucao(F, wa, ua, [[0, O(117)], [L(14), O(117)], [L(14), O(138)], [0, O(138)]]);
C.revolucao(H, wa, ua, [[0, O(93)], [L(13), O(93)], [L(13), O(117)], [0, O(117)]]);
C.caixa(F, wa - L(22), wa + L(22), ua - L(37), ua - L(33), O(192), O(209));
C.tubo(E, [[wa, ua, O(226)], [wa, N(172), O(226)]], L(15), 10);
}
C.tubo(E, [[M(150), N(172), O(226)], [M(345), N(172), O(226)], [M(345), N(172), O(160)], [M(345), ma, O(160)]], L(16), 10);
C.caixa(E, M(148), M(199), N(115), N(160), O(43), O(92));
var xa = 0;
if (A.Com_base) {
xa = A.Base_acima;
C.transladar(0, 0, xa);
var ya = 0.12, za = A.Base_C / 0.86, Aa = A.Base_L / 0.50;
C.caixa("Concreto base", ya + (-0.31 - ya) * za, ya + (0.55 - ya) * za, -0.25 * Aa, 0.25 * Aa, xa - A.Base_esp, xa);
}
var Ba = v(A);
return { grupos: C.saida(false), portas: Ba, avisos: B };
}
var y = { piscina: t, dryPump: x, portasPiscina: r, portasDryPump: w, recortePiscina: s, padrao: i, _anel: h, _orelhas: g };
a.PiscinaGeo = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
