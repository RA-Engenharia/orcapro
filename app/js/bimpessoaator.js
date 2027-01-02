/*RA:77dbb2c38a70146ada8126a125ffcc15:9a484cf2d33510ce96fe66d0e969b974*/
(function (a) {
"use strict";
var b = a.BimPessoa || (typeof require !== "undefined" ? require("./bimpessoa.js") : null);
var c = Math.PI / 180, d = Math.sin, e = Math.cos, f = Math.sqrt, g = b.lim, h = b.suave;
var i = { E: "L", D: "R" };
var j = /Eye|MJaw|Lip|Mouth|Cheek|Caninus|Masseter|Nose|Tongue|brow/, k = /Spine[12]|Neck|Head|Clavicle|Arm|Forearm|Hand|Finger/, l = /Clavicle|UpperArm|Forearm|Hand|Finger/;
function m(H, I) { return [H[3] * I[0] + H[0] * I[3] + H[1] * I[2] - H[2] * I[1], H[3] * I[1] - H[0] * I[2] + H[1] * I[3] + H[2] * I[0], H[3] * I[2] + H[0] * I[1] - H[1] * I[0] + H[2] * I[3], H[3] * I[3] - H[0] * I[0] - H[1] * I[1] - H[2] * I[2]]; }
function n(H) { return [-H[0], -H[1], -H[2], H[3]]; }
function o(H, I) { var J = H[0], K = H[1], L = H[2], M = H[3], N = 2 * (K * I[2] - L * I[1]), O = 2 * (L * I[0] - J * I[2]), P = 2 * (J * I[1] - K * I[0]); return [I[0] + M * N + K * P - L * O, I[1] + M * O + L * N - J * P, I[2] + M * P + J * O - K * N]; }
function p(H, I) { var J = d(I / 2); return [H[0] * J, H[1] * J, H[2] * J, e(I / 2)]; }
function q(H) { var I = f(H[0] * H[0] + H[1] * H[1] + H[2] * H[2] + H[3] * H[3]) || 1; return [H[0] / I, H[1] / I, H[2] / I, H[3] / I]; }
function r(H, I, J) { var K = H[0] * I[0] + H[1] * I[1] + H[2] * I[2] + H[3] * I[3] < 0 ? -J : J, L = 1 - J; return q([H[0] * L + I[0] * K, H[1] * L + I[1] * K, H[2] * L + I[2] * K, H[3] * L + I[3] * K]); }
function s(H, I) { return [H[0] - I[0], H[1] - I[1], H[2] - I[2]]; } function t(H, I) { return [H[0] + I[0], H[1] + I[1], H[2] + I[2]]; } function u(H, I) { return [H[0] * I, H[1] * I, H[2] * I]; }
function v(H, I) { return H[0] * I[0] + H[1] * I[1] + H[2] * I[2]; } function w(H) { return f(v(H, H)); } function x(H) { return u(H, 1 / (w(H) || 1)); }
function y(H, I) { return [H[1] * I[2] - H[2] * I[1], H[2] * I[0] - H[0] * I[2], H[0] * I[1] - H[1] * I[0]]; }
function z(H, I) { var J = y(H, I), K = v(H, I); if (K < -0.99999) return [1, 0, 0, 0]; return q([J[0], J[1], J[2], 1 + K]); }
function A(H, I) { var J = y(H, I), K = [H[0], I[0], J[0], H[1], I[1], J[1], H[2], I[2], J[2]], L = K[0] + K[4] + K[8], M; if (L > 0) { M = f(L + 1) * 2; return [(K[7] - K[5]) / M, (K[2] - K[6]) / M, (K[3] - K[1]) / M, M / 4]; } if (K[0] > K[4] && K[0] > K[8]) { M = f(1 + K[0] - K[4] - K[8]) * 2; return [M / 4, (K[1] + K[3]) / M, (K[2] + K[6]) / M, (K[7] - K[5]) / M]; } if (K[4] > K[8]) { M = f(1 + K[4] - K[0] - K[8]) * 2; return [(K[1] + K[3]) / M, M / 4, (K[5] + K[7]) / M, (K[2] - K[6]) / M]; } M = f(1 + K[8] - K[0] - K[4]) * 2; return [(K[2] + K[6]) / M, (K[5] + K[7]) / M, M / 4, (K[3] - K[1]) / M]; }
function B(H, I) { this.perna = H.perna; this.c = H.clipes; var J = this; Object.keys(this.c).forEach(function (K) { var L = J.c[K]; Object.keys(L.ossos).forEach(function (M) { var N = L.ossos[M]; if (N.q !== undefined) N.Q = new Int16Array(I, N.q, L.nf * 4); if (N.p !== undefined) N.P = new Int16Array(I, N.p, L.nf * 3); }); }); }
B.prototype.em = function (H, I, J) {
var K = this.c[H], L = K.nf - 1, M = I * K.qps; if (J === false) M = g(M, 0, L - 1e-4); else { M = M % L; if (M < 0) M += L; } var N = Math.floor(M), O = M - N, P = J === false || K.marcha ? 0 : g((M - L) / (0.8 * K.qps) + 1, 0, 1);
return { c: K, i: N, f: O, v: P ? P * P * (3 - 2 * P) : 0 };
};
function C(H, I) { var J = H.c.ossos[I]; if (!J) return null; if (!J.Q) return J.r || null; var K = H.i * 4, L = K + 4, M = J.Q, N = r([M[K], M[K + 1], M[K + 2], M[K + 3]], [M[L], M[L + 1], M[L + 2], M[L + 3]], H.f); if (H.v) N = r(N, q([M[0], M[1], M[2], M[3]]), H.v); return N; }
function D(H, I, J) { var K = H.c.ossos[I]; if (!K || !K.P) return null; var L = H.i * 3, M = K.P, N = [0, 0, 0]; for (var O = 0; O < 3; O++) { N[O] = M[L + O] * (1 - H.f) + M[L + 3 + O] * H.f; if (H.v) N[O] += (M[O] - N[O]) * H.v; N[O] *= J; } return N; }
function E(H, I) {
var J = this, K; this.d = H; this.cl = I; this.nb = H.ossos.length; this.ix = {}; this.M = new Float64Array(this.nb * 12); H.ossos.forEach(function (N, O) { J.ix[N] = O; });
this.W0 = []; this.Q0 = []; for (K = 0; K < this.nb; K++) { var L = H.pai[K]; if (L < 0) { this.W0[K] = H.lp[K]; this.Q0[K] = q(H.lq[K]); } else { this.W0[K] = t(this.W0[L], o(this.Q0[L], H.lp[K])); this.Q0[K] = q(m(this.Q0[L], H.lq[K])); } }
this.cima = H.ossos.map(function (N) { return k.test(N); }); this.rosto = H.ossos.map(function (N) { return j.test(N); });
this.L = {}; ["E", "D"].forEach(function (N) { var O = "Bip01_" + i[N] + "_"; J.L[N] = { coxa: J.ix[O + "Thigh"], perna: J.ix[O + "Calf"], pe: J.ix[O + "Foot"], dedo: J.ix[O + "Toe0"], braco: J.ix[O + "UpperArm"], ante: J.ix[O + "Forearm"], mao: J.ix[O + "Hand"] }; });
var M = this.L.E; this.l1 = w(s(this.W0[M.perna], this.W0[M.coxa])); this.l2 = w(s(this.W0[M.pe], this.W0[M.perna])); this.b1 = w(s(this.W0[M.ante], this.W0[M.braco])); this.b2 = w(s(this.W0[M.mao], this.W0[M.ante]));
this.dm = (this.l1 + this.l2) * 0.9975; this.k = (this.l1 + this.l2) / 0.85; this.off = -(H.pe.E.tornC[2] + H.pe.D.tornC[2]) / 2 - 0.012; this.esc = this.W0[M.coxa][1] / I.perna; this.coxaR = H.coxaR || 0.085; H.salto = 0;
this.mao = {}; ["E", "D"].forEach(function (N) {
var O = "Bip01_" + i[N] + "_Finger", P = J.L[N].mao, Q = J.W0[J.ix[O + "1"]], R = J.W0[J.ix[O + "4"]], S = J.W0[J.ix[O + "2"]], T = x(s(S, J.W0[P])), U = s(Q, R), V = o(J.Q0[J.ix[O + "2"]], [1, 0, 0]), W = o(J.Q0[J.ix[O + "22"]], [1, 0, 0]), X = x(y(T, U)); if (v(X, s(W, V)) < 0) X = u(X, -1);
var Y = o(J.Q0[J.ix[O + "2"]], [0, 0, 1]), Z = n(J.Q0[P]); X = x(s(X, u(T, v(X, T)))); J.mao[N] = { ax: o(Z, T), pa: o(Z, X), dobra: v(y(V, X), Y) > 0 ? 1 : -1 };
});
this.J = { cabeca: this.W0[this.ix.Bip01_Head], pelve: this.W0[0] }; this.marcha = this._marcha(I.c.anda.marcha); this.A = { passo: g(this.marcha.passo * 0.95, 0.58, 0.7), v: 1.06 };
}
E.prototype._marcha = function (H) {
var I = H.lados.E, J = H.lados.D, K = I.apoio.length, L; function M(P, Q) { return P.map(function (R, S) { return (R + Q[S]) / 2; }); } var N = M(I.apoio, J.apoio), O = { passo: H.passo, fase: I.toque, apoio: N, th0: N[0], th1: N[K - 1], ar: { s: M(I.ar.s, J.ar.s), h: M(I.ar.h, J.ar.h), x: I.ar.x.map(function (P, Q) { return (P - J.ar.x[Q]) / 2; }), th: M(I.ar.th, J.ar.th) } };
O.rola = []; for (L = 0; L <= 8; L++) O.rola.push(g((N[8 + L] - N[8]) / (N[16] - N[8]), 0, 1)); O.bal = 2 * (1 - ((I.saida - I.toque) + (J.saida - J.toque)) / 2); return O;
};
function F(H, I) { I = g(I, 0, 1) * (H.length - 1); var J = Math.min(H.length - 2, Math.floor(I)); return H[J] + (H[J + 1] - H[J]) * (I - J); }
E.prototype.tab = F;
E.prototype.peEm = b.Boneco.prototype.peEm;
E.prototype._kAnda = function (H) { return this.cl.em("anda", (((H + this.marcha.fase) % 1 + 1) % 1) * this.cl.c.anda.dur); };
E.prototype.altura = function (H, I) { var J = g(I, 0, 1), K = D(this.cl.em("parada", 0), "Bip01", 1e-4 * this.esc), L = J > 0 ? D(this._kAnda(H), "Bip01", 1e-4 * this.esc) : K; return K[1] + (L[1] - K[1]) * J - 0.004; };
E.prototype.ciclo = function (H, I) { var J = 2 * Math.PI * H; return { x: 0.018 * d(J - 0.19) * I, y: 0, z: 0, pelve: { inc: 0, obl: 0, rot: 0 }, torax: { inc: 0, obl: 0, rot: 0 }, cabeca: { g: 0, p: 0, r: 0 }, braco: function () { return {}; }, clav: function () { return [0, 0]; } }; };
E.prototype._camadas = function (H) { var I = [{ k: this.cl.em("parada", H.t || 0), w: 1 }], J = g(H.a, 0, 1); if (J > 0.001) I.push({ k: this._kAnda(H.f), w: h(J) * 0.4 + J * 0.6 }); if (H.st && H.st.s > 0) I.push({ k: this.cl.em("sentada", H.t || 0), w: H.st.s }); return I; };
E.prototype._raiz = function (H, I) { var J = null; H.forEach(function (K) { var L = C(K.k, "Bip01"); J = J ? r(J, L, K.w) : L; }); return q(m(p([0, 1, 0], I * c), J)); };
E.prototype.alturaMax = function (H) {
var I = this._raiz(this._camadas(H), H.g), J = 9, K = this, L = this.ix.Bip01_Pelvis, M = q(m(I, K.cl.c.parada.ossos.Bip01_Pelvis.r || K.d.lq[L])); void M;
["E", "D"].forEach(function (N) { var O = o(m(I, n(K.Q0[0])), s(K.W0[K.L[N].coxa], K.W0[0])), P = H["pe" + N].torn, Q = P[0] - H.raiz[0] - O[0], R = P[2] - H.raiz[2] - O[2], S = K.dm * K.dm - Q * Q - R * R; J = Math.min(J, P[1] + f(Math.max(0.01, S)) - O[1]); }); return J;
};
E.prototype._membro = function (H, I, J, K, L, M, N, O, P, Q) {
var R = H[J], S = H[K], T = H[L], U = s(S, R), V = s(T, S), W = y(U, V), X = Math.min(w(s(M, R)), (N + O) * 0.9985), Y = g((N * N + O * O - X * X) / (2 * N * O), -1, 1), Z = I[J], _ = I[K]; if (w(W) < 1e-5) W = y(U, P ? y(P, U) : [0, 0, 1]); W = x(W);
var $ = Math.acos(g(v(x(U), x(V)), -1, 1)), aa = Math.PI - Math.acos(Y), ba = p(W, aa - $); _ = m(ba, _); V = o(ba, V); T = t(S, V); var ca = z(x(s(T, R)), x(s(M, R))); Z = m(ca, Z); _ = m(ca, _);
if (P) { var da = x(s(M, R)), ea = o(ca, U), fa = s(ea, u(da, v(ea, da))), ga = s(P, u(da, v(P, da))); if (w(fa) > 1e-3 && w(ga) > 1e-3) { fa = x(fa); ga = x(ga); var ha = Math.atan2(v(y(fa, ga), da), v(fa, ga)), ia = p(da, ha); Z = m(ia, Z); _ = m(ia, _); } }
if (Q !== undefined && Q < 1) { Z = r(I[J], Z, Q); _ = r(I[K], _, Q); } I[J] = q(Z); I[K] = q(_); H[K] = t(R, o(I[J], this.d.lp[K])); H[L] = t(H[K], o(I[K], this.d.lp[L]));
};
E.prototype.monta = function (H) {
var I = this, J = this.d, K = this.nb, L = [], M = [], N = [], O, P = this._camadas(H), Q = H.gestos || [], R = H.st || { s: 0, lean: 0 }, S = o(p([0, 1, 0], H.g * c), [1, 0, 0]), T = this.ix.Bip01_Head, U = this.ix.Bip01_Neck, V = this.ix.Bip01_Spine1, W = this.ix.Bip01_Spine;
for (O = 0; O < K; O++) {
var X = J.ossos[O], Y = null, Z, _, $ = J.lp[O]; for (Z = 0; Z < P.length; Z++) { _ = C(P[Z].k, X); if (_) Y = Y ? r(Y, _, P[Z].w) : _; } if (!Y) Y = J.lq[O];
if (I.rosto[O]) { var aa = D(P[0].k, X, 1e-5 * this.esc); if (aa) $ = t($, aa); }
for (Z = 0; Z < Q.length; Z++) if (Q[Z].so ? Q[Z].so.test(X) : I.cima[O] || I.rosto[O]) { _ = C(Q[Z].k, X); if (_) Y = r(Y, _, Q[Z].f); }
N[O] = Y; var ba = J.pai[O]; if (ba < 0) { M[O] = this._raiz(P, H.g); L[O] = H.raiz.slice(); continue; } L[O] = t(L[ba], o(M[ba], $)); M[O] = q(m(M[ba], Y));
if ((O === W || O === V) && (R.lean || H.torax.inc || H.torax.rot)) M[O] = q(m(m(p(S, H.torax.inc * 0.5 * c), p([0, 1, 0], H.torax.rot * 0.5 * c)), M[O]));
if (O === U || O === T) { var ca = O === U ? 0.4 : 0.6; if (H.cabeca.g || H.cabeca.p) M[O] = q(m(m(p([0, 1, 0], H.cabeca.g * ca * c), p(S, H.cabeca.p * ca * c)), M[O])); }
}
this.falta = 0;
["E", "D"].forEach(function (da) {
var ea = I.L[da], fa = H["pe" + da], ga = w(s(fa.torn, L[ea.coxa])); I.falta = Math.max(I.falta, ga - I.dm / 0.9975);
I._membro(L, M, ea.coxa, ea.perna, ea.pe, fa.torn, I.l1, I.l2, o(p([0, 1, 0], (H.g + b.volta180(fa.g - H.g) * 0.6) * c), [0, 0, 1]));
var ha = m(p([0, 1, 0], fa.g * c), p([1, 0, 0], fa.th * c)), ia = p([0, 1, 0], -J.pe[da].yaw); M[ea.pe] = q(m(m(ha, ia), I.Q0[ea.pe])); L[ea.pe] = t(L[ea.perna], o(M[ea.perna], J.lp[ea.pe]));
L[ea.dedo] = t(L[ea.pe], o(M[ea.pe], J.lp[ea.dedo])); M[ea.dedo] = q(m(m(m(p([0, 1, 0], fa.g * c), p([1, 0, 0], (fa.th + fa.dedo) * c)), ia), I.Q0[ea.dedo]));
(H["alvo" + da] || []).forEach(function (ja) {
if (ja.em === "coxa" && ja.f > 0) {
var ka = L[ea.coxa], la = x(s(L[ea.perna], ka)), ma = x(s([0, 1, 0], u(la, la[1]))), na = o(p([0, 1, 0], H.g * c), [da === "E" ? -1 : 1, 0, 0]); ja = { f: ja.f, mao: ja.mao, p: t(t(t(ka, u(la, I.l1 * 0.7)), u(ma, I.coxaR)), u(na, 0.012)), ax: x(t(la, u(na, 0.22))), pa: u(ma, -1) };
}
var oa = ja.p && ja.p.n, pa = null; if (oa && ja.f > 0) {
var qa = L[ea.braco], ra = v(s(qa, ja.p), oa) < 0 ? -1 : 1, sa = u(oa, ra), ta = s(ja.p, qa), ua = x([ta[0], 0, ta[2]]); ja.p = t(ja.p, u(sa, ja.p.e)); ja.barra = sa; pa = x(t(u(sa, -1), u(ua, 0.45))); ja = { f: ja.f, mao: "barra", p: t(t(ja.p, u(pa, -0.082)), [0, 0.047, 0]), punho: true, ax: pa, pa: [0, -1, 0], polo: ja.polo };
}
if (ja.em || ja.f <= 0) return; var va = L[ea.braco], wa = s(ja.p, va), xa = ja.f, ya = ja.ax || x([wa[0], Math.min(0, wa[1]) * 0.25, wa[2]]), za = ja.pa || [0, -1, 0], Aa = ja.punho ? ja.p : t(t(ja.p, u(ya, -0.085)), [0, 0.03, 0]), Ba = da === "E" ? 1 : -1;
xa *= 1 - h((w(s(Aa, va)) / (I.b1 + I.b2) - 0.96) / 0.14); if (xa <= 0) return;
I._membro(L, M, ea.braco, ea.ante, ea.mao, Aa, I.b1, I.b2, o(p([0, 1, 0], H.g * c), ja.polo || [Ba * 0.55, -0.8, -0.3]), xa);
ya = x(ya); za = x(s(za, u(ya, v(za, ya)))); var Ca = I.mao[da], Da = q(m(A(ya, za), n(A(Ca.ax, Ca.pa)))); M[ea.mao] = r(q(m(M[ea.ante], N[ea.mao])), Da, xa); I._dedos(N, da, b.MAO[ja.mao || "pega"], xa);
});
I._desce(L, M, N, ea.mao);
});
this.W = L; this.Q = M; return this;
};
E.prototype._dedos = function (H, I, J, K) { var L = this.mao[I], M = "Bip01_" + i[I] + "_Finger", N = this; for (var O = 1; O < 5; O++) ["", "1", "2"].forEach(function (P, Q) { var R = N.ix[M + O + P]; if (R === undefined) return; H[R] = r(H[R], q(m(N.d.lq[R], p([0, 0, 1], L.dobra * J.c[O - 1][Q] * c))), K); }); };
E.prototype._desce = function (H, I, J, K) { var L = {}, M = this.d; L[K] = 1; for (var N = K + 1; N < this.nb; N++) if (L[M.pai[N]]) { L[N] = 1; var O = M.pai[N]; H[N] = t(H[O], o(I[O], M.lp[N])); I[N] = q(m(I[O], J[N])); } };
E.prototype.matrizes = function () {
var H = this.M, I, J = this.nb; for (I = 0; I < J; I++) {
var K = q(m(this.Q[I], n(this.Q0[I]))), L = K[0], M = K[1], N = K[2], O = K[3], P = I * 12, Q = this.W0[I], R = this.W[I]; H[P] = 1 - 2 * (M * M + N * N); H[P + 1] = 2 * (L * M - N * O); H[P + 2] = 2 * (L * N + M * O); H[P + 4] = 2 * (L * M + N * O); H[P + 5] = 1 - 2 * (L * L + N * N); H[P + 6] = 2 * (M * N - L * O); H[P + 8] = 2 * (L * N - M * O); H[P + 9] = 2 * (M * N + L * O); H[P + 10] = 1 - 2 * (L * L + M * M);
for (var S = 0; S < 3; S++) H[P + S * 4 + 3] = R[S] - (H[P + S * 4] * Q[0] + H[P + S * 4 + 1] * Q[1] + H[P + S * 4 + 2] * Q[2]);
} return H;
};
E.prototype.leva = function (H, I) { var J = H === "cabeca" ? this.ix.Bip01_Head : this.ix[H], K = J * 12, L = this.M; return [L[K] * I[0] + L[K + 1] * I[1] + L[K + 2] * I[2] + L[K + 3], L[K + 4] * I[0] + L[K + 5] * I[1] + L[K + 6] * I[2] + L[K + 7], L[K + 8] * I[0] + L[K + 9] * I[1] + L[K + 10] * I[2] + L[K + 11]]; };
var G = { Ator: E, Clipes: B, BRACO: l, CIMA: k }; a.BimPessoaAtor = G; if (typeof module !== "undefined" && module.exports) module.exports = G;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
