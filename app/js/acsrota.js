/*RA:23cde04bfd1b771a245d9dd9cd3dd773:341dc284083d6eaf5443eb9363b00b2f*/
(function (a) {
"use strict";
function b(I, J) { if (a[I]) return a[I]; if (typeof require === "function") { try { return require(J); } catch (K) { } } return null; }
function c() { return b("EsqAuto", "./esqauto.js"); }
function d() { return b("IncRegras", "./incregras.js"); }
function e(I) { return Array.isArray(I) ? I : []; }
function f(I, J) { var K = Number(I); return I != null && I !== "" && typeof I !== "boolean" && isFinite(K) ? K : J; }
function g(I) { return I == null ? "" : String(I); }
function h(I) { return (Math.round(I * 100) / 100).toFixed(2).replace(".", ","); }
function i(I, J) { var K = I[0] - J[0], L = I[1] - J[1]; return Math.sqrt(K * K + L * L); }
var j = 0.90, k = 1.50, l = "NBR 9050:2020 6.11.1", m = "NBR 9050:2020 4.3.4";
var n = 0.05;
var o = /ralo|chuveiro|tomada|interruptor|luminaria|registro|lampada|sensor|detector|placa|grelha|exaustor|tapete|piso-tatil|acs-(vaga|rebaixo|resgate|cadeira|alarme|placa|porta)|^inc-(placa|ilum|sirene|acionador|avisador|detector)/i;
function p(I, J) { var K = false; for (var L = 0, M = J.length - 1; L < J.length; M = L++) if ((J[L][1] > I[1]) !== (J[M][1] > I[1]) && I[0] < (J[M][0] - J[L][0]) * (I[1] - J[L][1]) / (J[M][1] - J[L][1]) + J[L][0]) K = !K; return K; }
function q(I, J) {
var K = [], L = c(); I.vaos.forEach(function (M) {
if (M.pav !== J || M.tipo === "janela" || f(M.peitoril, 0) > 0.05) return; var N = I.porParede[M.parede]; if (!N) return;
var O = L.ptParede(N, M.t, 0), P = L.ptParede(N, M.t + 1, 0), Q = [P[0] - O[0], P[1] - O[1]], R = [-Q[1], Q[0]], S = M.largura / 2, T = f(N.espessura, 0.15) / 2 + 0.06, U = M.tipo === "porta";
K.push({ id: M.id, v: M, c: O, u: Q, n: R, vl: U ? (M.correr ? M.largura : f(M.folha, M.largura)) - n : M.largura, porta: U,
pts: [[-S, -T], [S, -T], [S, T], [-S, T]].map(function (V) { return [O[0] + Q[0] * V[0] + R[0] * V[1], O[1] + Q[1] * V[0] + R[1] * V[1]]; }) });
}); return K;
}
function r(I, J) {
var K = f(I.rotY, 0), L = [Math.cos(K), -Math.sin(K)], M = [Math.sin(K), Math.cos(K)], N = I.comprimento / 2, O = f(I.espessura, 0.15) / 2, P = -N, Q = [];
J.map(function (R) { var S = (R.c[0] - I.cx) * L[0] + (R.c[1] - I.cz) * L[1]; return [S - R.v.largura / 2, S + R.v.largura / 2]; }).sort(function (R, S) { return R[0] - S[0]; }).concat([[N, N]]).forEach(function (R) {
if (R[0] - P > 0.005) Q.push([[P, -O], [R[0], -O], [R[0], O], [P, O]].map(function (S) { return [I.cx + L[0] * S[0] + M[0] * S[1], I.cz + L[1] * S[0] + M[1] * S[1]]; })); P = Math.max(P, R[1]);
}); return Q;
}
function s(I, J) { return e(I.moveis).filter(function (K) { var L = f(I.pavs[J] && I.pavs[J].cota, 0), M = I.pavDe ? I.pavDe(f(K.y, L)) : J; return M === J && e(K.pts).length > 2 && !o.test(g(K.famId)) && f(K.h0, 0) - 0 < 2.0 + (f(K.h0, 0) > 2.5 ? L : 0) && f(K.h1, 1) - f(K.h0, 0) > 0.03; }); }
function t(I, J) {
var K = q(I, J), L = [], M = [1e9, 1e9, -1e9, -1e9], N, O;
Object.keys(I.porParede).forEach(function (X) { var Y = I.porParede[X]; if (Y.pav !== J || Y.muro) return; r(Y, K.filter(function (Z) { return Z.v.parede === Y.id; })).forEach(function (Z) { L.push(Z); }); });
e(I.pilaresPlanta).forEach(function (X) { if (X && X.pav === J && e(X.pts).length > 2) L.push(X.pts); });
s(I, J).forEach(function (X) { L.push(X.pts); });
L.forEach(function (X) { X.forEach(function (Y) { M[0] = Math.min(M[0], Y[0]); M[1] = Math.min(M[1], Y[1]); M[2] = Math.max(M[2], Y[0]); M[3] = Math.max(M[3], Y[1]); }); }); if (M[0] > M[2]) return null;
M = [M[0] - 1.2, M[1] - 1.2, M[2] + 1.2, M[3] + 1.2]; var P = 0.05; while ((M[2] - M[0]) * (M[3] - M[1]) / (P * P) > 700000) P *= 1.5;
var Q = Math.ceil((M[2] - M[0]) / P), R = Math.ceil((M[3] - M[1]) / P), S = Q * R, T = new Uint8Array(S), U = [];
L.forEach(function (X) {
var Y = 1e9, Z = 1e9, _ = -1e9, $ = -1e9; X.forEach(function (aa, ba) { Y = Math.min(Y, aa[0]); _ = Math.max(_, aa[0]); Z = Math.min(Z, aa[1]); $ = Math.max($, aa[1]); var ca = X[(ba + 1) % X.length]; if (i(aa, ca) > 1e-4) U.push([aa[0], aa[1], ca[0], ca[1]]); });
for (O = Math.max(0, Math.floor((Z - M[1]) / P)); O <= Math.min(R - 1, Math.floor(($ - M[1]) / P)); O++) for (N = Math.max(0, Math.floor((Y - M[0]) / P)); N <= Math.min(Q - 1, Math.floor((_ - M[0]) / P)); N++) if (!T[O * Q + N] && p([M[0] + (N + 0.5) * P, M[1] + (O + 0.5) * P], X)) T[O * Q + N] = 1;
});
var V = { b: M, s: P, nx: Q, nz: R, cheio: T, seg: U, portas: K, dono: new Int16Array(S), naPorta: new Int16Array(S) }; V.dono.fill(-1); V.naPorta.fill(-1);
function W(X, Y, Z) { var _ = 1e9, $ = 1e9, aa = -1e9, ba = -1e9; Y.forEach(function (ea) { _ = Math.min(_, ea[0]); aa = Math.max(aa, ea[0]); $ = Math.min($, ea[1]); ba = Math.max(ba, ea[1]); }); for (var ca = Math.max(0, Math.floor(($ - M[1]) / P)); ca <= Math.min(R - 1, Math.floor((ba - M[1]) / P)); ca++) for (var da = Math.max(0, Math.floor((_ - M[0]) / P)); da <= Math.min(Q - 1, Math.floor((aa - M[0]) / P)); da++) if (p([M[0] + (da + 0.5) * P, M[1] + (ca + 0.5) * P], Y)) X[ca * Q + da] = Z; }
V.amb = I.ambientes.filter(function (X) { return X.pav === J; }); V.amb.forEach(function (X, Y) { W(V.dono, X.pts, Y); }); K.forEach(function (X, Y) { W(V.naPorta, X.pts, Y); });
V.folga = u(V); return V;
}
function u(I) {
var J = I.nx, K = I.nz, L = 1e12, M = new Float64Array(J * K), N, O, P = Math.max(J, K), Q = new Float64Array(P), R = new Float64Array(P), S = new Int32Array(P), T = new Float64Array(P + 1);
function U(V) { var W, X = 0, Y; S[0] = 0; T[0] = -L; T[1] = L; for (W = 1; W < V; W++) { Y = ((Q[W] + W * W) - (Q[S[X]] + S[X] * S[X])) / (2 * W - 2 * S[X]); while (Y <= T[X]) { X--; Y = ((Q[W] + W * W) - (Q[S[X]] + S[X] * S[X])) / (2 * W - 2 * S[X]); } X++; S[X] = W; T[X] = Y; T[X + 1] = L; } X = 0; for (W = 0; W < V; W++) { while (T[X + 1] < W) X++; R[W] = (W - S[X]) * (W - S[X]) + Q[S[X]]; } }
for (N = 0; N < J * K; N++) M[N] = I.cheio[N] ? 0 : 1e9;
for (N = 0; N < J; N++) { for (O = 0; O < K; O++) Q[O] = M[O * J + N]; U(K); for (O = 0; O < K; O++) M[O * J + N] = R[O]; }
for (O = 0; O < K; O++) { for (N = 0; N < J; N++) Q[N] = M[O * J + N]; U(J); for (N = 0; N < J; N++) M[O * J + N] = Math.sqrt(R[N]) * I.s; }
return M;
}
function v(I, J) { var K = Math.floor((J[0] - I.b[0]) / I.s), L = Math.floor((J[1] - I.b[1]) / I.s); return K < 0 || L < 0 || K >= I.nx || L >= I.nz ? -1 : L * I.nx + K; }
function w(I, J) { return [I.b[0] + (J % I.nx + 0.5) * I.s, I.b[1] + (Math.floor(J / I.nx) + 0.5) * I.s]; }
function x() {
var I = []; return { n: function () { return I.length; },
poe: function (J, K) { I.push([J, K]); var L = I.length - 1; while (L > 0) { var M = (L - 1) >> 1; if (I[M][0] <= I[L][0]) break; var N = I[M]; I[M] = I[L]; I[L] = N; L = M; } },
tira: function () { var J = I[0], K = I.pop(); if (I.length) { I[0] = K; var L = 0; for (;;) { var M = 2 * L + 1, N = L; if (M < I.length && I[M][0] < I[N][0]) N = M; if (M + 1 < I.length && I[M + 1][0] < I[N][0]) N = M + 1; if (N === L) break; var O = I[N]; I[N] = I[L]; I[L] = O; L = N; } } return J; } };
}
function y(I, J) {
var K = I.nx * I.nz, L = new Float64Array(K), M = new Int32Array(K), N = x(), O = I.nx, P = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]; L.fill(Infinity); M.fill(-1); L[J] = 0; N.poe(0, J);
function Q($) { var aa = I.folga[$]; if (aa < 0.12) return Infinity; if (aa < (I.naPorta[$] >= 0 ? 0.36 : j / 2 - I.s)) return 40; return 1 + 2.2 * Math.max(0, 1 - aa / 0.8); }
while (N.n()) { var R = N.tira(), S = R[1]; if (R[0] > L[S]) continue; var T = S % O, U = (S - T) / O; for (var V = 0; V < 8; V++) { var W = T + P[V][0], X = U + P[V][1]; if (W < 0 || X < 0 || W >= O || X >= I.nz) continue; var Y = X * O + W; if (I.cheio[Y]) continue; var Z = Q(Y); if (Z === Infinity) continue; var _ = R[0] + Z * (V < 4 ? 1 : 1.41421356); if (_ < L[Y] - 1e-9) { L[Y] = _; M[Y] = S; N.poe(_, Y); } } }
return { d: L, pai: M };
}
function z(I, J, K, L) { var M = i(J, K), N = Math.max(1, Math.ceil(M / (I.s * 0.8))); for (var O = 0; O <= N; O++) { var P = v(I, [J[0] + (K[0] - J[0]) * O / N, J[1] + (K[1] - J[1]) * O / N]); if (P < 0 || I.folga[P] < L) return false; } return true; }
function A(I, J) {
var K = J.map(function (Y) { return w(I, Y); }), L = J.map(function (Y) { return I.folga[Y]; }), M = [], N, O;
for (N = 0; N < J.length;) { var P = I.naPorta[J[N]]; if (P < 0) { N++; continue; } O = N; while (O < J.length && I.naPorta[J[O]] === P) O++; if (N > 0 && O < J.length) M.push({ i: N, j: O - 1, p: I.portas[P] }); N = O; }
function Q(Y, Z) { var _ = [K[Y]], $ = Y; while ($ < Z) { var aa = Z, ba; for (; aa > $ + 1; aa--) { ba = 1; for (var ca = $; ca <= aa; ca++) ba = Math.min(ba, L[ca]); if (z(I, K[$], K[aa], Math.min(j / 2, ba) - I.s * 0.6)) break; } _.push(K[aa]); $ = aa; } return _; }
var R = [], S = 0; M.forEach(function (Y) {
var Z = (K[Y.i][0] - K[Y.j][0]) * Y.p.n[0] + (K[Y.i][1] - K[Y.j][1]) * Y.p.n[1] >= 0 ? 1 : -1, _ = 0.32, $ = [Y.p.c[0] + Y.p.n[0] * _ * Z, Y.p.c[1] + Y.p.n[1] * _ * Z], aa = [Y.p.c[0] - Y.p.n[0] * _ * Z, Y.p.c[1] - Y.p.n[1] * _ * Z];
if (Y.i > S) R = R.concat(Q(S, Y.i - 1)); R.push($, aa); S = Math.min(J.length - 1, Y.j + 1); });
R = R.concat(Q(S, J.length - 1));
var T = [R[0]]; for (N = 1; N < R.length; N++) if (i(R[N], T[T.length - 1]) > 0.12) T.push(R[N]);
for (N = 1; N + 1 < T.length;) { var U = T[N - 1], V = T[N], W = T[N + 1], X = Math.abs((V[0] - U[0]) * (W[1] - U[1]) - (V[1] - U[1]) * (W[0] - U[0])) / (i(U, W) || 1); if (X < 0.05 || (i(U, V) < 0.35 && z(I, U, W, j / 2 - I.s))) T.splice(N, 1); else N++; }
return T;
}
function B(I, J) { var K = null; I.forEach(function (L) { for (var M = 0; M + 1 < L.pts.length; M++) { var N = L.pts[M], O = L.pts[M + 1], P = O[0] - N[0], Q = O[1] - N[1], R = P * P + Q * Q, S = R > 0 ? Math.max(0, Math.min(1, ((J[0] - N[0]) * P + (J[1] - N[1]) * Q) / R)) : 0, T = [N[0] + P * S, N[1] + Q * S], U = i(J, T); if (!K || U < K.d) K = { d: U, p: T }; } }); return K && K.p; }
function C(I, J, K) {
var L = J.map(function (T, U) { var V = v(I, T); return U === 0 || I.portas.some(function (W) { return Math.abs(i(T, W.c) - 0.32) < 0.02; }) || V < 0; }); void K;
for (var M = 0; M < 2; M++) for (var N = 0; N + 1 < J.length; N++) { var O = J[N], P = J[N + 1], Q = Math.abs(O[0] - P[0]), R = Math.abs(O[1] - P[1]), S = R < Q * 0.14 ? 1 : (Q < R * 0.14 ? 0 : -1); if (S < 0 || Math.abs(O[S] - P[S]) < 1e-6) continue;
[[N + 1, N], [N, N + 1]].some(function (T) { if (L[T[0]]) return false; var U = J[T[0]].slice(); U[S] = J[T[1]][S]; var V = J[T[0] + (T[0] > T[1] ? 1 : -1)]; if (!z(I, U, J[T[1]], j / 2 - I.s) || (V && !z(I, U, V, 0.3))) return false; J[T[0]] = U; return true; }); }
}
function D(I, J) {
var K = Infinity, L = I.seg.filter(function (R) { return Math.min(R[0], R[2]) < J[0] + 1.6 && Math.max(R[0], R[2]) > J[0] - 1.6 && Math.min(R[1], R[3]) < J[1] + 1.6 && Math.max(R[1], R[3]) > J[1] - 1.6; });
for (var M = 0; M < 24; M++) {
var N = M * Math.PI / 24, O = [Math.cos(N), Math.sin(N)], P = 1.6, Q = 1.6;
L.forEach(function (R) { var S = R[2] - R[0], T = R[3] - R[1], U = O[0] * T - O[1] * S; if (Math.abs(U) < 1e-9) return; var V = R[0] - J[0], W = R[1] - J[1], X = (V * T - W * S) / U, Y = (V * O[1] - W * O[0]) / U; if (Y < -1e-6 || Y > 1 + 1e-6) return; if (X >= 0) P = Math.min(P, X); else Q = Math.min(Q, -X); });
K = Math.min(K, P + Q);
} return K;
}
function E(I, J, K) {
var L = null, M; for (M = 0; M < I.dono.length; M++) { if (I.dono[M] !== J || K.d[M] === Infinity) continue; var N = Math.min(I.folga[M], 1.1); if (!L || N > L.g + 1e-6 || (N > L.g - 1e-6 && K.d[M] < L.d)) L = { g: N, i: M, d: K.d[M], f: I.folga[M] }; } return L;
}
function F(I, J, K) {
var L = e(I.saidas && I.saidas[J]).filter(function (S) { return S.interno && S.centro && !S.escada; }), M = L.filter(function (S) { return S.principal; })[0] || L[0];
if (M && (J === f(I.acesso, 0) || M.final)) { var N = [M.centro[0] - M.interno[0], M.centro[1] - M.interno[1]], O = Math.sqrt(N[0] * N[0] + N[1] * N[1]) || 1; return { p: [M.centro[0] + N[0] / O * 0.85, M.centro[1] + N[1] / O * 0.85], tipo: "entrada", id: M.id }; }
var P = e(I.moveis).filter(function (S) { return /plataforma|elevador/i.test(g(S.famId)); })[0]; if (P) { var Q = [f(P.x, 0) + Math.sin(f(P.rotY, 0)) * 1.3, f(P.z, 0) + Math.cos(f(P.rotY, 0)) * 1.3], R = v(K, Q); if (R >= 0 && !K.cheio[R]) return { p: Q, tipo: "plataforma", id: P.id || "" }; }
return null;
}
function G(I) {
var J = I.L, K = f(I.ip, 0), L = t(J, K), M = { ok: false, motivo: "", inicio: null, linhas: [], destinos: [], estreitos: [], semCaminho: [], porta: j, giro: k }; if (!L) { M.motivo = "Não há parede neste pavimento."; return M; }
var N = I.inicio || F(J, K, L); if (!N) { M.motivo = K === f(J.acesso, 0) ? "Não achei a porta de entrada: sem ela não há onde a rota começa." : "Este pavimento não tem elevador, plataforma ou rampa: a cadeira de rodas não chega até ele."; return M; }
var O = v(L, N.p); if (O < 0 || L.cheio[O]) { M.motivo = "A entrada está encoberta por parede ou móvel."; return M; } M.inicio = N;
var P = y(L, O), Q = new Uint8Array(L.nx * L.nz), R = [], S = 0.8; try { S = d().ACS.vaoLivre().valor; } catch (V) { S = 0.8; }
L.amb.forEach(function (V, W) { if (V.tipo && /^(tecnico|poco)$/.test(V.tipo.id)) return; var X = E(L, W, P); if (!X) { M.semCaminho.push({ id: V.id, nome: V.nome }); return; } R.push({ a: V, m: X }); });
R.sort(function (V, W) { return W.m.d - V.m.d; }); var T = [], U = {};
R.forEach(function (V) {
var W = [], X = V.m.i, Y = false; while (X >= 0) { W.push(X); if (Q[X]) { Y = true; break; } X = P.pai[X]; } W.forEach(function (_) { Q[_] = 1; }); W.reverse();
M.destinos.push({ amb: V.a.id, nome: V.a.nome, p: w(L, V.m.i), giro: V.m.f >= k / 2 - L.s * 0.6, folga: V.m.f }); if (W.length < 3 || U[V.a.id]) return;
W.forEach(function (_) { if (L.dono[_] >= 0) U[L.amb[L.dono[_]].id] = true; });
var Z = A(L, W); if (!Y) Z[0] = N.p.slice(); else Z[0] = B(M.linhas, Z[1]) || Z[0]; C(L, Z, Y); M.linhas.push({ amb: V.a.id, nome: V.a.nome, pts: Z, ramo: Y, trechos: [] });
});
M.linhas.forEach(function (V) {
for (var W = 0; W + 1 < V.pts.length; W++) {
var X = V.pts[W], Y = V.pts[W + 1], Z = i(X, Y), _ = Math.max(1, Math.round(Z / 0.1)), $ = 0, aa = null;
for (var ba = 0; ba <= _; ba++) {
var ca = [X[0] + (Y[0] - X[0]) * ba / _, X[1] + (Y[1] - X[1]) * ba / _], da = v(L, ca), ea = true, fa = da >= 0 ? L.naPorta[da] : -1;
if (fa >= 0) { var ga = L.portas[fa]; if (ga.vl < S - 0.02 - 1e-6) { ea = false; T.push({ p: ga.c, largura: ga.vl, minimo: S, tipo: "porta", id: ga.id }); } }
else if (da >= 0 && L.folga[da] < j / 2 + L.s) { var ha = D(L, ca); if (ha < j - 0.005 && !L.portas.some(function (ia) { return i(ia.c, ca) < ia.v.largura / 2 + 0.25; })) { ea = false; T.push({ p: ca, largura: ha, minimo: j, tipo: "passagem", id: L.dono[da] >= 0 ? "amb:" + L.amb[L.dono[da]].id : "" }); } }
if (aa === null) aa = ea; if (ea !== aa || ba === _) { V.trechos.push({ a: [X[0] + (Y[0] - X[0]) * $, X[1] + (Y[1] - X[1]) * $], b: ba === _ && ea === aa ? Y : ca, bom: aa }); $ = ba / _; aa = ea; }
}
}
});
T.sort(function (V, W) { return V.largura - W.largura; }).forEach(function (V) { if (M.estreitos.some(function (X) { return X.id && X.id === V.id || (!X.id && !V.id && i(X.p, V.p) < 1.5); })) return; var W = L.amb.filter(function (X) { return "amb:" + X.id === V.id; })[0]; V.fonte = V.tipo === "porta" ? "NBR 9050:2020 6.11.2.4" : l; V.texto = V.tipo === "porta" ? "Porta " + V.id + ": vão livre de " + h(V.largura) + " m; a cadeira precisa de " + h(V.minimo) + " m." : "Passagem de " + h(V.largura) + " m" + (W ? " em " + W.nome : "") + "; a rota precisa de " + h(V.minimo) + " m."; M.estreitos.push(V); });
M.ok = true; return M;
}
var H = { VERSAO: 1, simular: G, ROTA: j, GIRO: k, FONTE: l, FONTE_GIRO: m, _int: { malha: t, largura: D, portas: q } };
a.AcsRota = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
