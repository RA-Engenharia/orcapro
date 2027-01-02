/*RA:6fbe829718c24eed8010ea9aadab3db7:8b50cb378a682289f48b15862655bbe3*/
(function (a) {
"use strict";
var b = a.BimPessoa || (typeof require !== "undefined" ? require("./bimpessoa.js") : null);
var c = 0.05, e = 0.2, f = 0.16, g = 1.72, h = 180 / Math.PI;
function i(r, s) { return Math.sqrt(r * r + s * s); }
function j() { return a.BimPessoaAcoes || (typeof require !== "undefined" ? require("./bimpessoaacoes.js") : null); }
function k(r, s, t, u) {
this.b = t || f; this.a = u || g;
this.x0 = r.x0; this.z0 = r.z0; this.y = s || 0; this.nx = Math.ceil((r.x1 - r.x0) / c) + 1; this.nz = Math.ceil((r.z1 - r.z0) / c) + 1;
this.obs = new Uint8Array(this.nx * this.nz); this.piso = new Uint8Array(this.nx * this.nz);
}
k.prototype.i = function (r, s) { var t = Math.round((r - this.x0) / c), u = Math.round((s - this.z0) / c); return t < 0 || u < 0 || t >= this.nx || u >= this.nz ? -1 : t + u * this.nx; };
k.prototype.tri = function (r, s, t, u, v, w, x, y, z) {
var A = this.y, B = Math.min(s, v, y) - A, C = Math.max(s, v, y) - A, D = null; if (C > -0.1 && C < 0.09 && C - B < 0.06) D = this.piso; else if (C > this.b && B < this.a) D = this.obs; if (!D) return;
var E = this.x0 + this.nx * c, F = this.z0 + this.nz * c; if (Math.max(r, u, x) < this.x0 || Math.min(r, u, x) > E || Math.max(t, w, z) < this.z0 || Math.min(t, w, z) > F) return;
var G = Math.sqrt((u - r) * (u - r) + (v - s) * (v - s) + (w - t) * (w - t)), H = Math.sqrt((x - r) * (x - r) + (y - s) * (y - s) + (z - t) * (z - t)), I = Math.max(1, Math.ceil(G / 0.025)), J = Math.max(1, Math.ceil(H / 0.025));
if (I * J > 4e6) { I = Math.min(I, 2000); J = Math.min(J, 2000); }
for (var K = 0; K <= I; K++) for (var L = 0, M = K / I, N = Math.floor(J * (1 - M) + 1e-6); L <= N; L++) { var O = L / J, P; if (D === this.obs) { P = s + (v - s) * M + (y - s) * O - A; if (P < this.b || P > this.a) continue; } var Q = this.i(r + (u - r) * M + (x - r) * O, t + (w - t) * M + (z - t) * O); if (Q >= 0) D[Q] = 1; }
};
k.prototype.fecha = function () {
var r = this.nx, s = this.nz, t = r * s, u = this.d = new Float32Array(t), v = c, w = c * Math.SQRT2, x, y, z, A = this.piso, B = new Uint8Array(t);
for (y = 0; y < s; y++) for (x = 0; x < r; x++) { z = x + y * r; if (A[z]) { B[z] = 1; continue; } if ((x > 2 && x < r - 3 && (A[z - 1] || A[z - 2] || A[z - 3]) && (A[z + 1] || A[z + 2] || A[z + 3])) || (y > 2 && y < s - 3 && (A[z - r] || A[z - 2 * r] || A[z - 3 * r]) && (A[z + r] || A[z + 2 * r] || A[z + 3 * r]))) B[z] = 1; }
for (z = 0; z < t; z++) u[z] = this.obs[z] || !B[z] ? 0 : 9;
for (y = 0; y < s; y++) for (x = 0; x < r; x++) { z = x + y * r; if (!u[z]) continue; var C = u[z]; if (x) C = Math.min(C, u[z - 1] + v); if (y) { C = Math.min(C, u[z - r] + v); if (x) C = Math.min(C, u[z - r - 1] + w); if (x < r - 1) C = Math.min(C, u[z - r + 1] + w); } u[z] = C; }
for (y = s - 1; y >= 0; y--) for (x = r - 1; x >= 0; x--) { z = x + y * r; if (!u[z]) continue; C = u[z]; if (x < r - 1) C = Math.min(C, u[z + 1] + v); if (y < s - 1) { C = Math.min(C, u[z + r] + v); if (x < r - 1) C = Math.min(C, u[z + r + 1] + w); if (x) C = Math.min(C, u[z + r - 1] + w); } u[z] = C; }
return this;
};
k.prototype.folga = function (r, s) { var t = this.i(r, s); return t < 0 ? 0 : this.d[t]; };
function l(r, s, t) { var u = t[2] - t[0], v = t[3] - t[1], w = u * u + v * v, x = w ? ((r - t[0]) * u + (s - t[1]) * v) / w : 0; x = x < 0 ? 0 : x > 1 ? 1 : x; return i(r - t[0] - u * x, s - t[1] - v * x); }
k.prototype.livre = function (r, s, t, u) { var v = this.folga(r, s); if (v < (u || e)) return 0; if (t) for (var w = 0; w < t.length; w++) v = Math.min(v, l(r, s, t[w]) - 0.02); return v < (u || e) ? 0 : v; };
k.prototype.perto = function (r, s, t, u) {
if (this.livre(r, s, u)) return [r, s]; for (var v = c; v <= (t || 1); v += c) { var w = Math.ceil(2 * Math.PI * v / c), x = null, y = 0; for (var z = 0; z < w; z++) { var A = z / w * 2 * Math.PI, B = [r + v * Math.cos(A), s + v * Math.sin(A)], C = this.livre(B[0], B[1], u); if (C > y) { y = C; x = B; } } if (x) return x; } return null;
};
k.prototype.reta = function (r, s, t, u) { var v = i(s[0] - r[0], s[1] - r[1]), w = Math.ceil(v / (c * 0.6)) || 1; for (var x = 0; x <= w; x++) { var y = x / w; if (!this.livre(r[0] + (s[0] - r[0]) * y, r[1] + (s[1] - r[1]) * y, t, u)) return false; } return true; };
k.prototype.caminho = function (r, s, t) {
var u = this.perto(r[0], r[1], 0.8, t), v = this.perto(s[0], s[1], 0.8, t); if (!u || !v) return null;
var w = this.nx, x = this.i(u[0], u[1]), y = this.i(v[0], v[1]), z = w * this.nz, A = new Float32Array(z), B = new Int32Array(z), C = new Uint8Array(z), D, E = this; for (D = 0; D < z; D++) { A[D] = 1e9; B[D] = -1; }
var F = [], G = []; function H(X, Y) { var Z = F.length; F.push(X); G.push(Y); while (Z) { var _ = (Z - 1) >> 1; if (G[_] <= Y) break; F[Z] = F[_]; G[Z] = G[_]; Z = _; } F[Z] = X; G[Z] = Y; }
function I() { var X = F[0], Y = F.pop(), Z = G.pop(), _ = F.length, $ = 0; if (_) { for (;;) { var aa = 2 * $ + 1; if (aa >= _) break; if (aa + 1 < _ && G[aa + 1] < G[aa]) aa++; if (G[aa] >= Z) break; F[$] = F[aa]; G[$] = G[aa]; $ = aa; } F[$] = Y; G[$] = Z; } return X; }
var J = y % w, K = Math.floor(y / w), L = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]], M = function (X) { return [E.x0 + (X % w) * c, E.z0 + Math.floor(X / w) * c]; };
A[x] = 0; H(x, 0); while (F.length) { var N = I(); if (N === y) break; if (C[N]) continue; C[N] = 1; var O = N % w, P = Math.floor(N / w);
for (D = 0; D < 8; D++) { var Q = O + L[D][0], R = P + L[D][1]; if (Q < 0 || R < 0 || Q >= w || R >= this.nz) continue; var S = Q + R * w; if (C[S]) continue; var T = M(S), U = S === y ? 1 : this.livre(T[0], T[1], t); if (!U) continue; var V = A[N] + (D < 4 ? 1 : 1.4142) * c * (1 + (U < 0.5 ? 3 * (0.5 - U) / 0.3 : 0)); if (V < A[S]) { A[S] = V; B[S] = N; H(S, V + i(Q - J, R - K) * c); } } }
if (B[y] < 0 && y !== x) return null; var W = [v]; for (N = y; N !== x && N >= 0; N = B[N]) W.push(M(N)); W.push(u); W.reverse(); return W;
};
k.prototype.alisa = function (r, s) {
var t = [r[0]], u = 0, v, w = this; while (u < r.length - 1) { v = r.length - 1; while (v > u + 1 && !this.reta(r[u], r[v], s, 0.27)) v = v - u > 40 ? v - 8 : v - 1; t.push(r[v]); u = v; }
var x = [t[0]]; for (u = 1; u < t.length; u++) { var y = i(t[u][0] - t[u - 1][0], t[u][1] - t[u - 1][1]), z = Math.max(1, Math.round(y / 0.1)); for (v = 1; v <= z; v++) x.push([t[u - 1][0] + (t[u][0] - t[u - 1][0]) * v / z, t[u - 1][1] + (t[u][1] - t[u - 1][1]) * v / z]); }
for (var A = 0; A < 60; A++) for (u = 1; u < x.length - 1; u++) { var B = [(x[u - 1][0] + x[u + 1][0]) / 2, (x[u - 1][1] + x[u + 1][1]) / 2], C = w.livre(x[u][0], x[u][1], s), D = w.livre(B[0], B[1], s); if (D >= Math.min(0.3, C) && D) x[u] = B; }
return x;
};
function m(r, s, t) {
var u = (r[0] - t.c[0]) * t.n[0] + (r[1] - t.c[1]) * t.n[1], v = (s[0] - t.c[0]) * t.n[0] + (s[1] - t.c[1]) * t.n[1]; if ((u > 0) === (v > 0)) return 0;
var w = u / (u - v), x = r[0] + (s[0] - r[0]) * w - t.c[0], y = r[1] + (s[1] - r[1]) * w - t.c[1]; return Math.abs(x * t.u[0] + y * t.u[1]) < t.larg / 2 + 0.05 ? (v > 0 ? 1 : -1) : 0;
}
function n(r, s, t, u) {
var v = r.partes[0], w = r.inst.rotY || 0, x = [Math.cos(w), -Math.sin(w)], y = [Math.sin(w), Math.cos(w)], z = v.movimento === "rotacao", A = (s[0] + s[3]) / 2, B = (s[2] + s[5]) / 2, C = Math.abs(x[0]) > 0.7 ? s[3] - s[0] : s[5] - s[2];
function D(N, O) { var P = u.poseMundo(v, O, r.inst); return [P[0] * N[0] + P[4] * N[1] + P[8] * N[2] + P[12], P[1] * N[0] + P[5] * N[1] + P[9] * N[2] + P[13], P[2] * N[0] + P[6] * N[1] + P[10] * N[2] + P[14]]; }
var E = z ? (v.eixoPonto[0] < 0 ? -1 : 1) : (v.vetor[0] > 0 ? 1 : -1), F = [A, 1, B], G = D(F, z ? 0.4 : 1), H = z ? (((G[0] - F[0]) * y[0] + (G[2] - F[2]) * y[1]) > 0 ? 1 : -1) : 0, I = r.inst.y || 0;
var J = t ? [(t[0] + t[3]) / 2, (t[1] + t[4]) / 2, (t[2] + t[5]) / 2] : [A - x[0] * E * (C / 2 - 0.07), I + 1, B - x[1] * E * (C / 2 - 0.07)], K = t ? Math.max(0.03, Math.abs(y[0]) > 0.7 ? (t[3] - t[0]) / 2 : (t[5] - t[2]) / 2) - 0.011 : 0.055, L = [A - x[0] * C / 2, 0, B - x[1] * C / 2], M = [A + x[0] * C / 2, 0, B + x[1] * C / 2];
return { id: r.id, nome: r.nome, tipo: z ? "giro" : "correr", c: [A, B], u: x, n: y, larg: C, lado: H, dobra: E, mac: function (N) { var O = D(J, N), P = D([J[0] + y[0], J[1], J[2] + y[1]], N); O.n = [P[0] - O[0], 0, P[2] - O[2]]; O.e = K; return O; }, folha: function (N) { var O = D(L, N), P = D(M, N); return [O[0], O[2], P[0], P[2]]; } };
}
function o(r, s) { this.g = r; this.portas = s || []; this.ab = {}; }
o.prototype.abertas = function (r) { var s = [], t = this; this.portas.forEach(function (u) { if (t.ab[u.id] && u.tipo === "giro" && u !== r) s.push(u.folha(t.ab[u.id])); }); return s; };
o.prototype.vai = function (r, s, t, u) {
u = u || {}; for (var v = 0; v < 12; v++) {
var w = this.abertas(), x = this.g.caminho([r.x, r.z], [s, t], w); if (!x) { x = this.g.caminho([r.x, r.z], [s, t]); if (!x) return false; w = null; }
var y = null, z = 0, A = x.length; this.portas.forEach(function (B) { for (var C = 1; C < A; C++) { var D = m(x[C - 1], x[C], B); if (D) { A = C; y = B; z = D; break; } } });
if (!y) { this._anda(r, this.g.alisa(x, w), u); return true; }
this.atravessa(r, y, z, u, x.slice(0, A));
}
return false;
};
o.prototype._anda = function (r, s, t) {
var u = 0, v = 0; while (u < s.length - 1 && v < 0.35) { v += i(s[u + 1][0] - s[u][0], s[u + 1][1] - s[u][1]); u++; } if (v < 0.1) { if (v > 0.03) r.anda(s, t); return; }
var w = Math.atan2(s[u][0] - r.x, s[u][1] - r.z) * h; if (Math.abs(b.volta180(w - r.g)) > 50) r.gira(w); r.anda(s, t);
};
o.prototype._ate = function (r, s, t, u) {
var v = this.g.caminho([r.x, r.z], [s, t], this.abertas()); if (v) { v = this.g.alisa(v, this.abertas()); v.push([s, t]); if (i(v[v.length - 2][0] - s, v[v.length - 2][1] - t) < 0.12) v.splice(v.length - 2, 1); } else v = [[s, t]]; this._anda(r, v, u);
};
o.prototype.pega = function (r, s) {
var t = j(), u = this.g.y, v = this.g, w = [], x, y, z = 6, A = Math.min(s.ate || 0.5, 0.42 * (Math.floor(s.tr / 0.8 + 1e-6) + 0.2)); if (!t) return null; function B(T) { return s.k0 + (s.k1 - s.k0) * b.suave(T / s.dA); }
for (x = 0; x <= z; x++) { var C = s.tr * x / z, D = B(C); w.push({ v: b.suave(C / s.tr), m: r.mac(D), f: r.folha(D) }); } var E = this.abertas(r);
function F(T, U) { var V = [], W, X, Y = T.m[1] - u, Z, _; for (W = T.m[0] - 0.7; W <= T.m[0] + 0.7; W += 0.07) for (X = T.m[2] - 0.7; X <= T.m[2] + 0.7; X += 0.07) { if (((W - r.c[0]) * s.N[0] + (X - r.c[1]) * s.N[1]) * s.a < U) continue; Z = i(W - T.m[0], X - T.m[2]); if (Z > 0.7 || Z < 0.24) continue; _ = t.inclina(Y, Z); if (_ === null || _ > 26 || l(W, X, T.f) < 0.2 || !v.livre(W, X, E)) continue; V.push({ x: W, z: X, n: _ * 0.03 + Math.abs(Z - 0.38) }); } return V.sort(function ($, aa) { return $.n - aa.n; }).slice(0, 40); }
var G = F(w[0], 0.2), H = F(w[z], s.entra ? -0.6 : 0.2), I = null; for (x = 0; x < G.length; x++) for (y = 0; y < H.length; y++) {
var J = G[x], K = H[y], L = i(J.x - K.x, J.z - K.z), M = J.n + K.n + L * 0.5; if (L > A || (I && M >= I.n)) continue; var N = true; for (var O = 1; O < z && N; O++) { var P = w[O], Q = J.x + (K.x - J.x) * P.v, R = J.z + (K.z - J.z) * P.v; if (l(Q, R, P.f) < 0.19 || i(Q - P.m[0], R - P.m[2]) > 0.6) N = false; } if (!N) continue;
var S = this._frente(w, J, K, u, t); if (!S) continue; M += S.inc * 0.02; if (!I || M < I.n) I = { n: M, de: [J.x, J.z], para: [K.x, K.z], g: S.g, s: S.s, inc: S.inc };
} return I;
};
o.prototype._frente = function (r, s, t, u, v) {
var w = null, x = 0, y = 0, z; r.forEach(function (A) { x += A.m[0] - s.x - (t.x - s.x) * A.v; y += A.m[2] - s.z - (t.z - s.z) * A.v; }); x /= r.length; y /= r.length;
["D", "E"].forEach(function (A) { var B = A === "E" ? 1 : -1, C = Math.atan2(x, y) - B * Math.asin(Math.min(0.8, 0.14 / (i(x, y) || 1))), D = 0; for (z = 0; z < r.length && D !== null; z++) { var E = r[z], F = v.inclina(E.m[1] - u, i(E.m[0] - s.x - (t.x - s.x) * E.v - Math.cos(C) * B * 0.17 + Math.sin(C) * 0.075, E.m[2] - s.z - (t.z - s.z) * E.v + Math.sin(C) * B * 0.17 + Math.cos(C) * 0.075) - 0.075); D = F === null || F > 30 ? null : Math.max(D, F); } if (D !== null && (!w || D < w.inc)) w = { g: C * h, s: A, inc: D }; }); return w;
};
o.prototype._puxa = function (r, s, t, u) {
var v = j(), w, x, y = this.g.y, z = s.mac(u.k0), A = (t.s === "E" ? -1 : 1) * v.torce(t.inc); r.gira(t.g); w = r.t; x = Math.max(w + 0.6, u.depois || 0); r.olha(z[0], z[2], x - w + 0.6, z[1] - y); r.marca(u.k1 > u.k0 ? "abre" : "fecha", s.id); r.porta(s.id, u.k0, u.k1, x, x + u.dA);
r.mao(t.s, w, x + u.tr + 0.5, function (B) { return s.mac(u.k0 + (u.k1 - u.k0) * b.suave((B - x) / u.dA)); }); r.inclina(w, x + u.tr + 0.45, t.inc, A); r.espera(x - w); if (i(t.para[0] - t.de[0], t.para[1] - t.de[1]) > 0.04) r.recua(t.para[0], t.para[1], u.tr); else r.espera(u.tr); return x;
};
o.prototype._leva = function (r, s, t, u, v) {
var w = this.g.y, x = s.mac(1), y = x[1] - w, z = Math.sqrt(Math.max(0, 0.535 * 0.535 - Math.pow(1.37 - y, 2))) + 0.05, A = Math.cos(v / h), B = Math.sin(v / h), C = [], D = 1 / 30, E, F = 1, G = null, H = null, I = 0, J = 0; if (!r.trilha) return null;
for (E = u; E <= r.t + 1e-6; E += D) {
var K = r.trilha(E), L = s.mac(F), M = (K[0] - s.c[0]) * t[0] + (K[2] - s.c[1]) * t[1]; if (!J) { var N = (x[0] - K[0]) * A - (x[2] - K[2]) * B; J = N > 0 ? 1 : -1; } var O = K[0] + A * J * 0.17 - B * 0.075, P = K[2] - B * J * 0.17 - A * 0.075; function d(W) { var X = s.mac(W); return i(X[0] - O, X[2] - P); }
if (G === null) { if (i(L[0] - O, L[2] - P) <= z * 0.92) { G = E; C.push(1); } continue; } var Q = F; while (F > 0.3 && d(F) > z * 0.97 && Q - F < 0.032) { if (d(F - 0.005) >= d(F)) break; F -= 0.005; } C.push(F); I = (Q - F) / D; if (F <= 0.5 || d(F) > z * 1.08 || M > 0.05) { H = E; break; }
}
if (G === null || H === null || F > 0.985) return null; var R = 0.16, S = F, T = Math.max(0.9, Math.min(2.2, 2 * (S - R) / Math.max(0.35, I))), U = G - 0.45; I = Math.min(Math.max(I, 0.35), 3 * (S - R) / T);
function V(W) { if (W <= G) return 1; if (W < H) { var X = (W - G) / D, Y = Math.min(C.length - 1, Math.floor(X)), Z = Math.min(C.length - 1, Y + 1); return C[Y] + (C[Z] - C[Y]) * (X - Y); } var _ = Math.min(1, (W - H) / T); return (2 * _ * _ * _ - 3 * _ * _ + 1) * S + (_ * _ * _ - 2 * _ * _ + _) * T * -I + (3 * _ * _ - 2 * _ * _ * _) * R; }
r.marcas.push({ t: G, nome: "fecha", dados: s.id }); r.portas.push({ id: s.id, k0: 1, k1: R, t0: G, t1: H + T, fn: V }); r.mao(J > 0 ? "E" : "D", Math.max(u, U), H + 0.4, function (W) { return s.mac(V(W)); }); r.inclina(Math.max(u, U), H + 0.3, 3, (J > 0 ? 1 : -1) * 16); this.ab[s.id] = R; return H + T;
};
o.prototype.atravessa = function (r, s, t, u) {
var v = this.g, w = [s.n[0] * t, s.n[1] * t], x = Math.atan2(w[0], w[1]) * h, y = -s.dobra, z = this.ab[s.id] || 0, A = s.lado * t > 0, B = s.tipo === "giro", C = u.fechar !== false && !(z > 0.5 && u.fechar !== "sempre"), D, E;
function F(ja, ka) { return [s.c[0] + w[0] * ja + s.u[0] * ka, s.c[1] + w[1] * ja + s.u[1] * ka]; }
function G(ja, ka, la, ma) { var na = s.mac(ja), oa = Math.cos(ma / h), pa = Math.sin(ma / h), qa = (na[0] - ka) * oa - (na[2] - la) * pa; return qa > 0.06 ? "E" : "D"; }
function H(ja) { var ka = s.larg + 0.3, la = s.larg / 2 + ja; return Math.max(0.62, Math.sqrt(Math.max(0, ka * ka - la * la))); }
var I = Math.max(0.1, s.larg / 2 - 0.27);
function J(ja, ka) { for (var la = ka; la > 0.04; la -= 0.05) { var ma = F(ja, y * la); if (v.folga(ma[0], ma[1]) >= e) return ma; } return F(ja, 0); }
var K = this, L = s.mac(0), M = s.mac(1), N = i(M[0] - L[0], M[2] - L[2]), O = null, P = null; function Q(ja, ka) { for (var la = 0; la < 1; la += 0.01) if (b.suave(la) >= ja) return Math.max(0.8, la * ka); return ka; }
if (z < 0.9) { var R = B ? 1.2 + s.larg * 0.9 : 1.3 + N * 0.45; O = { k0: z, k1: 1, dA: R, a: -1, entra: B && A, N: w, ate: B ? 0.8 : 0.5 }; [1, 0.75, 0.5, 0.3].forEach(function (ja) { if (P) return; O.tr = Math.min(R, Q((B ? (A ? 0.4 : 0.55) : Math.min(1, 0.6 / N)) * ja, R)); if (B) O.tr = Math.max(O.tr, ja > 0.5 ? 1 : 0.8); P = K.pega(s, O); }); }
if (P) { this._ate(r, P.de[0], P.de[1], u); this._puxa(r, s, P, O); var S = (B ? (A ? 0.66 : 0.86) : 0.7) * O.dA - O.tr; if (S > 0) r.espera(S); this.ab[s.id] = 1; }
else if (z < 0.9) {
var T = B ? (A ? J(-0.43, I) : J(-H(0.34), 0.34)) : J(-0.43, I); this._ate(r, T[0], T[1], u); r.gira(x); var U = s.mac(z), V = function (ja) { return s.mac(z + (1 - z) * b.suave((ja - W) / X)); }, W, X = B ? 1.6 : 1.5; D = r.t; E = G(z, r.x, r.z, r.g); W = D + 0.6;
r.olha(U[0], U[2], 1.1, U[1] - (r.y || 0)); r.marca("abre", s.id); r.porta(s.id, z, 1, W, W + X); r.mao(E, D, W + X * (A ? 0.92 : 0.8), V); r.espera(0.6 + X * (A ? 0.62 : B ? 0.96 : 0.8)); this.ab[s.id] = 1;
} else { T = F(-0.55, 0); this._ate(r, T[0], T[1], u); }
var Y = B ? 0.05 : Math.max(0, s.larg / 2 - 0.5), Z = B ? (A ? F(H(0.16), y * 0.16) : F(0.46, y * I)) : F(0.46, y * Math.max(0, s.larg / 2 - 0.36)); var _ = null, $ = null, aa = B && !A; if (C && !aa) { var ba = B ? 1.3 + s.larg * 0.95 : 1.3 + N * 0.45; _ = { k0: 1, k1: 0, dA: ba, a: 1, N: w, ate: B ? 1.2 : 0.5 }; [0.9, 0.7, 0.55, 0.42].forEach(function (ja) { if ($) return; _.tr = B ? ba * ja : Math.min(ba, Q(Math.min(1, 0.6 / N) * ja / 0.9, ba)); $ = K.pega(s, _); }); if ($) Z = $.de; } if (C && aa) Z = F(0.62, y * 0.2);
if (!v.livre(Z[0], Z[1])) { var ca = v.perto(Z[0], Z[1], 0.5); if (ca) Z = ca; }
var da = C && aa ? p([r.x, r.z], F(-0.58, -y * Math.max(0, s.larg / 2 - 0.36)), F(0.1, 0), Z) : p([r.x, r.z], F(-0.3, y * Y), F(0.3, y * Y), Z), ea = r.t; this._anda(r, da, u);
if (C && aa) { var fa = this._leva(r, s, w, ea, x); if (fa !== null) { _ = { k0: 0.16, k1: 0, dA: 0.9, tr: 0.9, a: 1, N: w, ate: 0.4, depois: fa }; $ = this.pega(s, _); if (!$) { r.porta(s.id, 0.16, 0, fa, fa + 0.5); this.ab[s.id] = 0; return; } } }
if ($) { if (i(r.x - $.de[0], r.z - $.de[1]) > 0.05) { if (aa) { r.gira(x + 180); r.recua($.de[0], $.de[1], 0.9); } else this._ate(r, $.de[0], $.de[1], u); } this._puxa(r, s, $, _); this.ab[s.id] = 0; }
else if (C) {
r.gira(x + 180); D = r.t; E = G(0.3, r.x, r.z, r.g); var ga = B ? 1.5 : 1.4, ha = B && !A ? 0.1 : 0.55; r.marca("fecha", s.id); r.porta(s.id, 1, 0, D + ha, D + ha + ga); r.mao(E, D, D + ha + ga + 0.45, function (ja) { return s.mac(1 - b.suave((ja - D - ha) / ga)); }); var ia = s.mac(0.2); r.olha(ia[0], ia[2], ga + 0.5, 1.05); r.espera(ha + ga + 0.25); this.ab[s.id] = 0;
}
};
function p(r, s, t, u) {
var v = [[2 * r[0] - s[0], 2 * r[1] - s[1]], r, s, t, u, [2 * u[0] - t[0], 2 * u[1] - t[1]]], w = []; for (var x = 1; x < 4; x++) for (var y = x > 1 ? 1 : 0; y <= 10; y++) { var z = y / 10, A = [0, 1].map(function (B) { var C = v[x - 1][B], D = v[x][B], E = v[x + 1][B], F = v[x + 2][B]; return 0.5 * (2 * D + (E - C) * z + (2 * C - 5 * D + 4 * E - F) * z * z + (3 * D - C - 3 * E + F) * z * z * z); }); w.push(A); } return w;
}
o.prototype.senta = function (r, s, t) {
var u = [Math.sin(s.g / h), Math.cos(s.g / h)], v = null, w = 0; for (var x = 1; x < 20; x++) { var y = x / 20, z = s.x0 + (s.x1 - s.x0) * y, A = s.z0 + (s.z1 - s.z0) * y, B = Math.min(y, 1 - y) * i(s.x1 - s.x0, s.z1 - s.z0); if (B < (i(s.x1 - s.x0, s.z1 - s.z0) > 0.9 ? 0.36 : 0.26) && i(s.x1 - s.x0, s.z1 - s.z0) > 0.6) continue; var C = [z + u[0] * 0.14, A + u[1] * 0.14], D = Math.min(0.6, this.g.folga(C[0] + u[0] * 0.3, C[1] + u[1] * 0.3)) - Math.abs(y - 0.5) * 0.05; if (D > w) { w = D; v = C; } }
if (!v) return false; var E = this.g.perto(v[0] + u[0] * 0.12, v[1] + u[1] * 0.12, 0.6, this.abertas()); if (!E || !this.vai(r, E[0], E[1], t)) return false;
if (i(r.x - v[0], r.z - v[1]) > 0.06) { var F = Math.atan2(v[0] - r.x, v[1] - r.z) * h; if (Math.abs(b.volta180(F - s.g)) > 120) { r.gira(s.g); this._re(r, v); } else { if (Math.abs(b.volta180(F - r.g)) > 50) r.gira(F); r.anda([v], t); } } r.gira(s.g); r.marca("senta"); r.senta({ altura: s.altura, fundo: s.recuo || 0.42 }); return true;
};
o.prototype._re = function (r, s) { r.recua(s[0], s[1]); };
var q = { Grade: k, Casa: o, CEL: c, RAIO: e, cruza: m, portaDe: n };
a.BimPessoaRota = q; if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
