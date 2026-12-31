/*RA:774b576aa2b2ba7d356640a5bb6572c3:b8110ae0d76bde2e35e8aa3b63d048d1*/
(function (a) {
"use strict";
function b(o) { return Array.isArray(o) ? o : []; }
function c(o, p) { var q = Number(o); return o != null && o !== "" && isFinite(q) ? q : p; }
function d(o, p) { return (Math.round(o * Math.pow(10, p)) / Math.pow(10, p)).toFixed(p).replace(".", ","); }
function e(o, p) { return Math.sqrt(o * o + p * p); }
function f(o, p) { if (a[o]) return a[o]; if (typeof require === "function") { try { return require(p); } catch (q) { } } return null; }
function g(o, p) { var q = f("ArqDesenho", "./arqdesenho.js"); return q ? q.largTexto(o, p) : String(o).length * p * 0.6; }
function h(o) { var p = (o.escada || o.rampa || {}).par || {}; return c(p.base, c(o.cy, 0) - c(o.altura, 0) / 2); }
function i(o) { var p = (o.escada || o.rampa || {}).par || {}; return c(p.desnivel, c(o.altura, 0)); }
function j(o, p, q) {
var r = { sobe: [], desce: [] };
b(o && o.caixas).forEach(function (s) {
if (!s || s.tipo !== (q || "escada") || !(s.escada || s.rampa)) return;
var t = h(s), u = t + i(s);
if (Math.abs(t - p) < 0.35) r.sobe.push(s); else if (Math.abs(u - p) < 0.35) r.desce.push(s);
});
return r;
}
function k(o) {
var p = f("EscadaFormas", "./escadaformas.js"), q = o.escada.par && o.escada.par.forma; if (p && p.FORMAS[q]) return p.eixo(o);
var r = o.escada, s = b(r.lances), t = c(r.calc && r.calc.p, 0.28), u = [];
s.forEach(function (v, w) { var x = [Math.cos(v.ang), Math.sin(v.ang)], y = Math.max(1, v.k - 1) * t; if (w && u.length) { var z = u[u.length - 1], A = [Math.cos(s[w - 1].ang), Math.sin(s[w - 1].ang)], B = v.largura; void z;
var C = [z[0] + A[0] * B / 2, z[1] + A[1] * B / 2]; u.push(C); if (x[0] * A[0] + x[1] * A[1] < -0.5) u.push([v.x - x[0] * B / 2, v.z - x[1] * B / 2]); }
u.push([v.x, v.z], [v.x + x[0] * y, v.z + x[1] * y]); });
return u;
}
function l(o, p, q, r) {
r = r || {}; var s = q.escada; if (!s || !(b(s.lances).length || b(s.prismas).length)) return null;
var t = c(s.calc && s.calc.p, 0.28), u = c(s.calc && s.calc.e, 0.17), v = c(s.calc && s.calc.n, 0), w = h(q), x = r.cota != null && w < r.cota - 0.35, y = w + c(r.corte, 1.2), z = 0, A = r.cam || "ARQ-VAO", B = r.camOculta || "ARQ-OCULTA", C = null;
function D(ba, ca) { return p.P(ba, ca); }
function E(ba, ca, da) { o.linha(ba[0], ba[1], ca[0], ca[1], da); }
var F = s.geo || {}, G = b(s.prismas).filter(function (ba) { return ba.papel === "degrau"; }), H = G.length && b(s.lances).length ? G.length - 1 : 0, I = null;
G.forEach(function (ba) {
var ca = !x && c(ba.y1, 0) > y + 1e-6, da = F.centro, ea = ba.pts[0], fa = ba.pts[Math.floor((ba.pts.length / 2) - 1)] || ba.pts[1], ga, ha, ia; o.poli(ba.pts.map(function (ta) { return D(ta.x, ta.z); }), ca ? B : A, true);
if (ca && !I && !(H && w + c(s.lances[0].k, 0) * u > y + 1e-6)) { I = 1; var ja = ba.pts[ba.pts.length - 1], ka = D(ja.x, ja.z), la = D(ea.x, ea.z), ma = la[0] - ka[0], na = la[1] - ka[1], oa = e(ma, na) || 1, pa = -na / oa, qa = ma / oa;
[0, 0.9].forEach(function (ta) { function ua(va, wa) { return [ka[0] + ma * va + pa * (wa + ta), ka[1] + na * va + qa * (wa + ta)]; } o.poli([ua(-0.05, 0), ua(0.42, 0), ua(0.47, 1.4), ua(0.53, -1.4), ua(0.58, 0), ua(1.05, 0)], A, false); }); }
if (r.numeros === false || !da || (ca && !r.numerosTodos) || p.k * t <= 2.4) return; ga = (ea.x + fa.x) / 2 - da.x; ha = (ea.z + fa.z) / 2 - da.z; ia = e(ga, ha) || 1; var ra = Math.min(F.re - 0.15, F.ri + 0.80), sa = D(da.x + ga / ia * ra, da.z + ha / ia * ra); o.texto(sa[0], sa[1], String(ba.n), Math.min(1.8, p.k * t * 0.55), { al: "C", meio: true, semCaixa: true });
});
b(s.prismas).forEach(function (ba) { if (ba.papel === "patamar" || ba.papel === "coluna") o.poli(ba.pts.map(function (ca) { return D(ca.x, ca.z); }), ba.papel === "patamar" && !x && c(ba.y1, 0) > y ? B : A, true); });
s.lances.forEach(function (ba, ca) {
if (ca && H) z += H;
var da = [Math.cos(ba.ang), Math.sin(ba.ang)], ea = [-da[1], da[0]], fa = ba.largura / 2, ga = ba.k, ha;
function ia(ma, na) { return D(ba.x + da[0] * ma + ea[0] * na, ba.z + da[1] * ma + ea[1] * na); }
for (ha = 0; ha < ga; ha++) {
z++; var ja = w + z * u, ka = !x && ja > y + 1e-6;
E(ia(ha * t, -fa), ia(ha * t, fa), ka ? B : A);
if (ka && !C && !I) C = { l: ba, t: ha * t - t / 2, Q: ia, h: fa };
if (ha < ga - 1) { E(ia(ha * t, -fa), ia((ha + 1) * t, -fa), ka ? B : A); E(ia(ha * t, fa), ia((ha + 1) * t, fa), ka ? B : A);
if (r.numeros !== false && p.k * t > 2.4) { var la = ia(ha * t + t / 2, r.numeroEm != null ? fa * r.numeroEm : fa - 0.12); if (!ka || r.numerosTodos) o.texto(la[0], la[1], String(z), Math.min(1.8, p.k * t * 0.55), { al: "C", meio: true, semCaixa: true }); } }
}
});
if (s.patamar) o.poli(s.patamar.pts.map(function (ba) { return D(ba.x, ba.z); }), !x && c(s.patamar.y1, 0) > y ? B : A, true);
if (C) {
[0, 0.09].forEach(function (ba) { var ca = C.t + ba, da = C.Q(ca - 0.18, -C.h - 0.05), ea = C.Q(ca + 0.18, C.h + 0.05), fa = C.Q(ca - 0.04, -0.08), ga = C.Q(ca + 0.12, -0.02), ha = C.Q(ca - 0.12, 0.02), ia = C.Q(ca + 0.04, 0.08); o.poli([da, fa, ga, ha, ia, ea], A, false); });
}
var J = k(q).map(function (ba) { return D(ba[0], ba[1]); }), K, L = J[0], M = J[J.length - 1], N = J[J.length - 2];
for (K = 0; K + 1 < J.length; K++) E(J[K], J[K + 1], "ARQ-FINA");
o.circ(L[0], L[1], 0.9, "ARQ-FINA"); var O = e(M[0] - N[0], M[1] - N[1]) || 1, P = (M[0] - N[0]) / O, Q = (M[1] - N[1]) / O;
o.cheio([[M[0], M[1]], [M[0] - P * 2.6 - Q * 0.9, M[1] - Q * 2.6 + P * 0.9], [M[0] - P * 2.6 + Q * 0.9, M[1] - Q * 2.6 - P * 0.9]], "#000");
var R = x ? "DESCE" : "SOBE", S = k(q), T = s.lances[0] || { largura: c(s.par && s.par.largura, 0) }, U = x ? S[S.length - 1] : S[0], V = x ? S[S.length - 2] : S[1], W = e(V[0] - U[0], V[1] - U[1]) || 1, X = [(V[0] - U[0]) / W, (V[1] - U[1]) / W], Y = D(U[0] - X[0] * 0.05, U[1] - X[1] * 0.05), Z = g(R, 2.2);
var _ = Math.abs(X[1]) > Math.abs(X[0]), $ = Y[0] - X[0] * (Z / 2 + 1.6), aa = Y[1] - X[1] * 2.6;
o.texto(_ ? Y[0] : $, _ ? aa + 0.8 : Y[1] + 0.8, R, 2.2, { al: "C" });
return { espelhos: v, espelho: u, pisos: v - 1, piso: t, largura: c(T.largura, 0), desnivel: i(q), texto: [v + " espelhos de " + d(u * 100, 1) + " cm", (v - 1) + " pisos de " + d(t * 100, 1) + " cm", "largura " + d(c(T.largura, 0), 2) + " m"], caixa: q };
}
function m(o, p, q, r) {
r = r || {}; var s = q.rampa; if (!s || !b(s.lances).length) return null; var t = r.cam || "ARQ-VAO", u = s.calc || {}, v = i(q), w = c(u.comprimentoSegmento, 0), x = s.lances.length, y = c(u.inclinacao, c(s.par && s.par.inclinacao, 0)), z = null, A = c(s.lances[0].largura, 0), B = r.cota != null && h(q) < r.cota - 0.35;
s.lances.forEach(function (D, E) {
if (D.curvo) { C(D, E); return; }
var F = [Math.cos(D.ang), Math.sin(D.ang)], G = [-F[1], F[0]], H = D.largura / 2, I = v / x; function J(W, X) { return p.P(D.x + F[0] * W + G[0] * X, D.z + F[1] * W + G[1] * X); }
o.poli([J(0, -H), J(w, -H), J(w, H), J(0, H)], t, true); var K = J(0.1, 0), L = J(w - 0.1, 0); if (!E) o.circ(K[0], K[1], 0.9, "ARQ-FINA"); o.linha(K[0], K[1], L[0], L[1], "ARQ-FINA");
var M = e(L[0] - K[0], L[1] - K[1]) || 1, N = (L[0] - K[0]) / M, O = (L[1] - K[1]) / M, P = Math.atan2(O, N) * 180 / Math.PI, Q = J(w / 2, 0), R, S; z = L; if (P > 90.5) P -= 180; if (P < -89.5) P += 180; if (Math.abs(Math.abs(P) - 90) < 1) P = -90;
o.cheio([[L[0], L[1]], [L[0] - N * 2.6 - O * 0.9, L[1] - O * 2.6 + N * 0.9], [L[0] - N * 2.6 + O * 0.9, L[1] - O * 2.6 - N * 0.9]], "#000");
R = Math.sin(P * Math.PI / 180); S = -Math.cos(P * Math.PI / 180); var T = (B ? "DESCE" : "SOBE") + " i = " + d(y, 2) + "%", U = 2.2; while (U > 1.6 && g(T, U) > M - 3) U -= 0.1; o.texto(Q[0] + R * 1.1, Q[1] + S * 1.1, T, U, { al: "C", rot: P, semCaixa: true }); var V = d(w, 2) + " m, h = " + d(I, 2) + " m"; if (M > g(V, U)) o.texto(Q[0] - R * (U + 0.9), Q[1] - S * (U + 0.9), V, U, { al: "C", rot: P, semCaixa: true });
});
function C(D, E) {
var F = u.centro, G = u.ex, H = u.ey, I = u.raio, J = D.largura, K = Math.max(4, Math.ceil(D.da / 0.08)), L, M = [], N = [], O = [], P = v / x;
function Q(ea, fa) { return p.P(F.x + ea * (Math.cos(fa) * G[0] + Math.sin(fa) * H[0]), F.z + ea * (Math.cos(fa) * G[1] + Math.sin(fa) * H[1])); }
for (L = 0; L <= K; L++) { var R = D.a0 + D.da * L / K; M.push(Q(I + J, R)); N.push(Q(I, R)); O.push(Q(I + J / 2, R)); }
o.poli(M.concat(N.slice().reverse()), t, true); if (!E) o.circ(O[0][0], O[0][1], 0.9, "ARQ-FINA"); for (L = 0; L < K; L++) o.linha(O[L][0], O[L][1], O[L + 1][0], O[L + 1][1], "ARQ-FINA");
var S = O[K], T = O[K - 1], U = e(S[0] - T[0], S[1] - T[1]) || 1, V = (S[0] - T[0]) / U, W = (S[1] - T[1]) / U; o.cheio([[S[0], S[1]], [S[0] - V * 2.6 - W * 0.9, S[1] - W * 2.6 + V * 0.9], [S[0] - V * 2.6 + W * 0.9, S[1] - W * 2.6 - V * 0.9]], "#000");
var X = D.a0 + D.da / 2, Y = Q(I + J * 0.78, X), Z = Q(I + J * 0.28, X), _ = Q(I + J / 2, X - 0.05), $ = Q(I + J / 2, X + 0.05), aa = Math.atan2($[1] - _[1], $[0] - _[0]) * 180 / Math.PI; if (aa > 90.5) aa -= 180; if (aa < -89.5) aa += 180;
var ba = e(O[K][0] - O[0][0], O[K][1] - O[0][1]), ca = (B ? "DESCE" : "SOBE") + " i = " + d(y, 2) + "%", da = d(w, 2) + " m, h = " + d(P, 2) + " m"; if (ba > g(ca, 1.8)) o.texto(Y[0], Y[1], ca, 1.8, { al: "C", rot: aa, meio: true, semCaixa: true }); if (ba > g(da, 1.8)) o.texto(Z[0], Z[1], da, 1.8, { al: "C", rot: aa, meio: true, semCaixa: true });
}
b(s.patamares).forEach(function (D) { o.poli(D.pts.map(function (E) { return p.P(E.x, E.z); }), t, true); });
void z; return { inclinacao: y, comprimento: w * x, segmentos: x, largura: A, desnivel: v, texto: [x + (x > 1 ? " segmentos" : " segmento") + " de " + d(w, 2) + " m", "inclinação " + d(y, 2) + "%", "desnível " + d(v, 2) + " m, largura " + d(A, 2) + " m"], caixa: q };
}
var n = { escada: l, rampa: m, doPavimento: j, eixo: k, base: h, desnivel: i };
a.EscadaPlanta = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
