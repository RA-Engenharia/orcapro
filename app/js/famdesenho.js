/*RA:52cdb72c95aa33264fade3ae2fb037b6:62aad4938d26cb827015bc762dea5dd2*/
(function (a) {
"use strict";
function b(B) { return Array.isArray(B) ? B : []; }
function c(B) { var C = (Math.round(B * 10) / 10).toFixed(1); return C.replace(/\.0$/, "").replace(".", ","); }
function d(B, C) {
var D = (B.rot || 0) * Math.PI / 180; if (!D) return [B.x + C[0], B.y + C[1], B.z + C[2]];
var E = Math.cos(D), F = Math.sin(D);
return [B.x + C[0] * E + C[2] * F, B.y + C[1], B.z - C[0] * F + C[2] * E];
}
function e(B) {
var C = B.dx / 2, D = B.dy, E = B.dz / 2;
var F = [[-C, 0, -E], [C, 0, -E], [C, 0, E], [-C, 0, E], [-C, D, -E], [C, D, -E], [C, D, E], [-C, D, E]].map(function (I) { return d(B, I); });
var G = [[0, 1, 2, 3], [4, 7, 6, 5], [0, 4, 5, 1], [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0]], H = [];
G.forEach(function (I) { H.push([F[I[0]], F[I[1]], F[I[2]]], [F[I[0]], F[I[2]], F[I[3]]]); });
return H;
}
function f(B) {
var C = 36, D = [], E, F = [], G = [];
for (E = 0; E < C; E++) {
var H = 2 * Math.PI * E / C, I = Math.cos(H) * B.raio, J = Math.sin(H) * B.raio, K = B.altura;
if (B.eixo === "x") { F.push(d(B, [0, I, J])); G.push(d(B, [K, I, J])); }
else if (B.eixo === "z") { F.push(d(B, [I, J, 0])); G.push(d(B, [I, J, K])); }
else { F.push(d(B, [I, 0, J])); G.push(d(B, [I, K, J])); }
}
for (E = 0; E < C; E++) {
var L = (E + 1) % C;
D.push([F[E], F[L], G[L]], [F[E], G[L], G[E]]);
if (E > 0 && L) D.push([F[0], F[L], F[E]], [G[0], G[E], G[L]]);
}
return D;
}
function g(B) {
var C = B.map(function (Q, R) { return R; }), D = [], E = 0, F;
for (F = 0; F < B.length; F++) { var G = B[F], H = B[(F + 1) % B.length]; E += G[0] * H[1] - H[0] * G[1]; }
var I = E >= 0 ? 1 : -1;
function J(Q, R, S) { return I * ((R[0] - Q[0]) * (S[1] - Q[1]) - (R[1] - Q[1]) * (S[0] - Q[0])); }
var K = 0;
while (C.length > 3 && K < 2000) {
K++; var L = false;
for (F = 0; F < C.length; F++) {
var M = B[C[(F + C.length - 1) % C.length]], N = B[C[F]], O = B[C[(F + 1) % C.length]];
if (J(M, N, O) <= 0) continue;
var P = C.some(function (Q) { var R = B[Q]; return R !== M && R !== N && R !== O && J(M, N, R) > 0 && J(N, O, R) > 0 && J(O, M, R) > 0; });
if (P) continue;
D.push([C[(F + C.length - 1) % C.length], C[F], C[(F + 1) % C.length]]); C.splice(F, 1); L = true; break;
}
if (!L) break;
}
if (C.length === 3) D.push([C[0], C[1], C[2]]);
return D;
}
function h(B) {
var C = b(B.contorno), D = B.altura, E = B.plano === "frente", F = [];
function G(H, I) { return d(B, E ? [H[0], H[1], I] : [H[0], I, H[1]]); }
g(C).forEach(function (H) { F.push([G(C[H[0]], 0), G(C[H[1]], 0), G(C[H[2]], 0)], [G(C[H[0]], D), G(C[H[1]], D), G(C[H[2]], D)]); });
C.forEach(function (H, I) { var J = C[(I + 1) % C.length]; F.push([G(H, 0), G(J, 0), G(J, D)], [G(H, 0), G(J, D), G(H, D)]); });
return F;
}
function i(B) {
var C = B.lod && B.lod[0] && B.f.length > 24000 ? B.lod[0] : B, D = [], E;
function F(G) { return d(B, [C.v[3 * G], C.v[3 * G + 1], C.v[3 * G + 2]]); }
for (E = 0; E + 2 < C.f.length; E += 3) D.push([F(C.f[E]), F(C.f[E + 1]), F(C.f[E + 2])]);
return D;
}
function j(B) {
return b(B && B.solidos).map(function (C) {
var D = C.forma === "caixa" ? e(C) : C.forma === "cilindro" ? f(C) : C.forma === "malha" ? i(C) : C.forma === "extrusao" ? h(C) : [];
return D;
}).filter(function (C) { return C.length; });
}
function k(B) {
var C = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
B.forEach(function (D) { D.forEach(function (E) { E.forEach(function (F) { for (var G = 0; G < 3; G++) { if (F[G] < C[G]) C[G] = F[G]; if (F[G] > C[G + 3]) C[G + 3] = F[G]; } }); }); });
return C;
}
function l(B) {
var C = B[0], D = B[1], E = B[2], F = [D[0] - C[0], D[1] - C[1], D[2] - C[2]], G = [E[0] - C[0], E[1] - C[1], E[2] - C[2]];
var H = [F[1] * G[2] - F[2] * G[1], F[2] * G[0] - F[0] * G[2], F[0] * G[1] - F[1] * G[0]], I = Math.sqrt(H[0] * H[0] + H[1] * H[1] + H[2] * H[2]);
return I > 1e-14 ? [H[0] / I, H[1] / I, H[2] / I] : null;
}
function m(B) {
var C = [];
B.forEach(function (D) {
var E = {};
function F(G) { return Math.round(G[0] * 2e4) + "," + Math.round(G[1] * 2e4) + "," + Math.round(G[2] * 2e4); }
D.forEach(function (G) {
var H = l(G); if (!H) return;
for (var I = 0; I < 3; I++) {
var J = G[I], K = G[(I + 1) % 3], L = F(J), M = F(K); if (L === M) continue;
var N = L < M ? L + "|" + M : M + "|" + L, O = E[N] || (E[N] = { a: J, b: K, n: [] });
O.n.push(H);
}
});
Object.keys(E).forEach(function (G) { C.push(E[G]); });
});
return C;
}
var n = Math.cos(32 * Math.PI / 180);
function o(B, C) {
if (B.n.length === 1) return true;
var D, E;
for (D = 0; D < B.n.length; D++) for (E = D + 1; E < B.n.length; E++) {
var F = B.n[D], G = B.n[E], H = F[0] * G[0] + F[1] * G[1] + F[2] * G[2];
if (Math.abs(H) < n) return true;
var I = F[0] * C[0] + F[1] * C[1] + F[2] * C[2], J = G[0] * C[0] + G[1] * C[1] + G[2] * C[2];
if (B.n.length === 2 && (I > 1e-3) !== (J > 1e-3)) return true;
}
return false;
}
var p = {
frente: { u: function (B) { return B[0]; }, v: function (B) { return B[1]; }, d: function (B) { return B[2]; }, dir: [0, 0, 1] },
lado: { u: function (B) { return B[2]; }, v: function (B) { return B[1]; }, d: function (B) { return -B[0]; }, dir: [-1, 0, 0] },
planta: { u: function (B) { return B[0]; }, v: function (B) { return -B[2]; }, d: function (B) { return B[1]; }, dir: [0, 1, 0] }
};
var q = 2;
function r(B, C, D, E, F) {
var G = Infinity, H = -Infinity, I = Infinity, J = -Infinity;
[[E[0], E[1], E[2]], [E[3], E[4], E[5]]].forEach(function (U) { var V = D.u(U), W = D.v(U); G = Math.min(G, V); H = Math.max(H, V); I = Math.min(I, W); J = Math.max(J, W); });
var K = F * q, L = Math.ceil((H - G) * K) + 3, M = Math.ceil((J - I) * K) + 3, N = [], O;
for (O = 0; O < L * M; O++) N.push(-Infinity);
function P(U) { return [(D.u(U) - G) * K + 1, (J - D.v(U)) * K + 1, D.d(U)]; }
B.forEach(function (U) {
U.forEach(function (V) {
var W = P(V[0]), X = P(V[1]), Y = P(V[2]);
var Z = (X[1] - Y[1]) * (W[0] - Y[0]) + (Y[0] - X[0]) * (W[1] - Y[1]); if (Math.abs(Z) < 1e-9) return;
var _ = Math.max(0, Math.floor(Math.min(W[0], X[0], Y[0]))), $ = Math.min(L - 1, Math.ceil(Math.max(W[0], X[0], Y[0])));
var aa = Math.max(0, Math.floor(Math.min(W[1], X[1], Y[1]))), ba = Math.min(M - 1, Math.ceil(Math.max(W[1], X[1], Y[1])));
for (var ca = aa; ca <= ba; ca++) for (var da = _; da <= $; da++) {
var ea = ((X[1] - Y[1]) * (da - Y[0]) + (Y[0] - X[0]) * (ca - Y[1])) / Z, fa = ((Y[1] - W[1]) * (da - Y[0]) + (W[0] - Y[0]) * (ca - Y[1])) / Z, ga = 1 - ea - fa;
if (ea < -0.001 || fa < -0.001 || ga < -0.001) continue;
var ha = ea * W[2] + fa * X[2] + ga * Y[2], ia = ca * L + da; if (ha > N[ia]) N[ia] = ha;
}
});
});
var Q = 2.2 / K;
function R(U, V, W) {
var X = Math.round(U), Y = Math.round(V), Z = Infinity, _, $;
for ($ = -1; $ <= 1; $++) for (_ = -1; _ <= 1; _++) { var aa = X + _, ba = Y + $; if (aa < 0 || ba < 0 || aa >= L || ba >= M) return true; if (N[ba * L + aa] < Z) Z = N[ba * L + aa]; }
return W >= Z - Q;
}
var S = [], T = {};
C.forEach(function (U) {
if (!o(U, D.dir)) return;
var V = P(U.a), W = P(U.b), X = Math.sqrt(Math.pow(W[0] - V[0], 2) + Math.pow(W[1] - V[1], 2));
if (X < 0.6) return;
var Y = Math.max(2, Math.ceil(X / 2)), Z = null, _ = null, $;
function aa() {
if (Z && _ && (Math.abs(_[0] - Z[0]) + Math.abs(_[1] - Z[1])) > 0.8) {
var ea = [Z[0] / q, Z[1] / q, _[0] / q, _[1] / q].map(function (ga) { return (Math.round(ga * 10) / 10); }), fa = ea.join(" ");
if (!T[fa]) { T[fa] = 1; S.push("M" + ea[0] + " " + ea[1] + "L" + ea[2] + " " + ea[3]); }
}
Z = _ = null;
}
for ($ = 0; $ <= Y; $++) {
var ba = $ / Y, ca = V[0] + (W[0] - V[0]) * ba, da = V[1] + (W[1] - V[1]) * ba;
if (R(ca, da, V[2] + (W[2] - V[2]) * ba)) { if (!Z) Z = [ca, da]; _ = [ca, da]; } else aa();
}
aa();
});
return { d: S.join(""), w: (H - G) * F, h: (J - I) * F };
}
var s = 0.3;
function t(B, C) {
var D = C[3] - C[0], E = C[4] - C[1], F = C[5] - C[2], G = 0.12;
if (!(E > 1.2 && E > 6 * Math.max(D, F))) return null;
var H = C[1] + s, I = C[4] - s, J = I - H;
var K = B.map(function (L) {
return L.map(function (M) { return M.map(function (N) { var O = N[1] <= H ? N[1] : N[1] >= I ? N[1] - J + G : H + (N[1] - H) / J * G; return [N[0], O, N[2]]; }); });
});
return { S: K, y: H + G / 2 };
}
function u(B, C, D) {
var E = null;
b(C).forEach(function (F) {
var G = D && D[F.nome] != null ? +D[F.nome] : NaN; if (!isFinite(G)) return;
var H = F.tipoDado === "comprimento" ? G * 1000 : /_mm$/i.test(F.nome) ? G : NaN;
if (isFinite(H) && Math.abs(H - B) <= Math.max(0.6, B * 0.004) && (E == null || Math.abs(H - B) < Math.abs(E - B))) E = H;
});
return E;
}
var v = 520, w = 420, x = 34, y = 46;
function z(B, C) {
var D = j(B); if (!D.length) return null;
var E = k(D), F = [E[3] - E[0], E[4] - E[1], E[5] - E[2]];
var G = t(D, E); if (G) { D = G.S; E = k(D); }
var H = E[3] - E[0], I = E[4] - E[1], J = E[5] - E[2]; if (!(H > 0 || I > 0 || J > 0)) return null;
var K = Math.min((v - y - x - 10) / Math.max(H + J, 1e-4), (w - y - x - 10) / Math.max(I + J, 1e-4));
var L = m(D), M = r(D, L, p.frente, E, K), N = r(D, L, p.lado, E, K), O = r(D, L, p.planta, E, K);
var P = Math.max(M.w, O.w, 30), Q = Math.max(M.h, 12), R = y, S = y, T = R + P + x, U = S + Q + x;
var V = Math.ceil(T + Math.max(N.w, 30) + 14), W = Math.max(V, v), X = Math.ceil(U + O.h + 22), Y = Math.round((W - V) / 2);
R += Y; T += Y;
var Z = [["largura", F[0]], ["altura", F[1]], ["profundidade", F[2]]].map(function (fa) {
var ga = fa[1] * 1000, ha = u(ga, C, B.valores); return { eixo: fa[0], mm: Math.round((ha == null ? ga : ha) * 10) / 10, doCatalogo: ha != null };
});
function _(fa) { return (fa.doCatalogo ? "" : "≈ ") + c(fa.mm) + " mm"; }
function $(fa, ga, ha, ia) { return '<path class="c" d="M' + fa + " " + ha + "h" + ga + "M" + fa + " " + (ha - 4) + "v8M" + (fa + ga) + " " + (ha - 4) + 'v8"/><text x="' + (fa + ga / 2) + '" y="' + (ha - 6) + '" text-anchor="middle">' + ia + "</text>"; }
function aa(fa, ga, ha, ia) { var ja = fa + ga / 2; return '<path class="c" d="M' + ha + " " + fa + "v" + ga + "M" + (ha - 4) + " " + fa + "h8M" + (ha - 4) + " " + (fa + ga) + 'h8"/><text transform="translate(' + (ha - 6) + " " + ja + ') rotate(-90)" text-anchor="middle">' + ia + "</text>"; }
function ba(fa, ga, ha) { return '<g transform="translate(' + Math.round(ga * 10) / 10 + " " + Math.round(ha * 10) / 10 + ')"><path class="l" d="' + fa.d + '"/></g>'; }
function ca(fa, ga, ha) { return '<text class="n" x="' + fa + '" y="' + ga + '">' + ha + "</text>"; }
var da = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + X + '" role="img" aria-label="Vista frontal, lateral e planta com as medidas" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="11">' +
'<style>.l{fill:none;stroke:#111827;stroke-width:.9;stroke-linecap:round}.c{fill:none;stroke:#1d4ed8;stroke-width:.8}text{fill:#1d4ed8}.n{fill:#4b5563;font-size:10.5px}.k{stroke:#111827;fill:none;stroke-width:.8}</style>' +
ba(M, R, S) + ba(N, T, S) + ba(O, R, U) +
$(R, M.w, S - 14, _(Z[0])) + aa(S, M.h, R - 14, _(Z[1])) + $(T, N.w, S - 14, _(Z[2])) +
ca(R, S + M.h + 14, "Frente") + ca(T, S + N.h + 14, "Lado") + ca(R, U + O.h + 14, "Planta");
if (G) {
var ea = S + (E[4] - G.y) * K;
[[R, M.w], [T, N.w]].forEach(function (fa) { var ga = fa[0] - 5, ha = fa[0] + fa[1] + 5, ia = (ga + ha) / 2; da += '<path class="k" d="M' + ga + " " + (ea - 2) + "H" + (ia - 3) + "l3 -6l3 12l3 -6H" + ha + '"/>'; });
}
return { svg: da + "</svg>", cotas: Z, cortado: !!G };
}
var A = { VERSAO: 1, svg: z };
a.FamDesenho = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
