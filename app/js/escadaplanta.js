/*RA:8a8d0cff9282918e886ce08b3c48c683:ec7c6a97c4ed62137a597effc7245900*/
(function (a) {
"use strict";
function b(s) { return Array.isArray(s) ? s : []; }
function c(s, t) { var u = Number(s); return s != null && s !== "" && isFinite(u) ? u : t; }
function d(s, t) { return (Math.round(s * Math.pow(10, t)) / Math.pow(10, t)).toFixed(t).replace(".", ","); }
function e(s, t) { return Math.sqrt(s * s + t * t); }
function f(s, t) { if (a[s]) return a[s]; if (typeof require === "function") { try { return require(t); } catch (u) { } } return null; }
function g(s, t) { var u = f("ArqDesenho", "./arqdesenho.js"); return u ? u.largTexto(s, t) : String(s).length * t * 0.6; }
function h(s) { var t = (s.escada || s.rampa || {}).par || {}; return c(t.base, c(s.cy, 0) - c(s.altura, 0) / 2); }
function i(s) { var t = (s.escada || s.rampa || {}).par || {}; return c(t.desnivel, c(s.altura, 0)); }
function j(s, t, u) {
var v = { sobe: [], desce: [] };
b(s && s.caixas).forEach(function (w) {
if (!w || w.tipo !== (u || "escada") || !(w.escada || w.rampa)) return;
var x = h(w), y = x + i(w);
if (Math.abs(x - t) < 0.35) v.sobe.push(w); else if (Math.abs(y - t) < 0.35) v.desce.push(w);
});
return v;
}
function k(s) {
var t = f("EscadaFormas", "./escadaformas.js"), u = s.escada.par && s.escada.par.forma; if (t && t.FORMAS[u]) return t.eixo(s);
var v = s.escada, w = b(v.lances), x = c(v.calc && v.calc.p, 0.28), y = [];
w.forEach(function (z, A) { var B = [Math.cos(z.ang), Math.sin(z.ang)], C = Math.max(1, z.k - 1) * x; if (A && y.length) { var D = y[y.length - 1], E = [Math.cos(w[A - 1].ang), Math.sin(w[A - 1].ang)], F = z.largura; void D;
var G = [D[0] + E[0] * F / 2, D[1] + E[1] * F / 2]; y.push(G); if (B[0] * E[0] + B[1] * E[1] < -0.5) y.push([z.x - B[0] * F / 2, z.z - B[1] * F / 2]); }
y.push([z.x, z.z], [z.x + B[0] * C, z.z + B[1] * C]); });
return y;
}
function l(s, t, u, v) {
v = v || {}; var w = u.escada; if (!w || !(b(w.lances).length || b(w.prismas).length)) return null;
var x = c(w.calc && w.calc.p, 0.28), y = c(w.calc && w.calc.e, 0.17), z = c(w.calc && w.calc.n, 0), A = h(u), B = v.cota != null && A < v.cota - 0.35, C = A + c(v.corte, 1.2), D = 0, E = v.cam || "ARQ-VAO", F = v.camOculta || "ARQ-OCULTA", G = null;
function H(ua, va) { return t.P(ua, va); }
function I(ua, va, wa) { s.linha(ua[0], ua[1], va[0], va[1], wa); }
var J = t.k * x, K = J > 2.4 ? 1 : J * 2 > 2.9 ? 2 : 5, L = Math.min(1.8, J * K * 0.55), M = z - 1;
function N(ua) { return K === 1 || ua === 1 || ua === M || (ua % K === 0 && M - ua >= K / 2); }
var O = [];
function P(ua, va, wa) { var xa = g(String(wa), L) / 2 + 0.3, ya = L * 0.4 + 0.3; O.push([ua - xa, va - ya, ua + xa, va + ya, ua, va, String(wa)]); }
function Q(ua, va, wa) {
var xa = 0, ya = 1, za = va[0] - ua[0], Aa = va[1] - ua[1], Ba = [-za, za, -Aa, Aa], Ca = [ua[0] - wa[0], wa[2] - ua[0], ua[1] - wa[1], wa[3] - ua[1]], Da, Ea;
for (Da = 0; Da < 4; Da++) { if (Math.abs(Ba[Da]) < 1e-9) { if (Ca[Da] < 0) return null; continue; } Ea = Ca[Da] / Ba[Da]; if (Ba[Da] < 0) xa = Math.max(xa, Ea); else ya = Math.min(ya, Ea); }
return ya - xa > 1e-6 ? [xa, ya] : null;
}
function R(ua, va, wa) {
var xa = O.map(function (Aa) { return Q(ua, va, Aa); }).filter(Boolean).sort(function (Aa, Ba) { return Aa[0] - Ba[0]; }), ya = 0;
if (!xa.length) { I(ua, va, wa); return; }
function za(Aa) { return [ua[0] + (va[0] - ua[0]) * Aa, ua[1] + (va[1] - ua[1]) * Aa]; }
xa.concat([[1, 1]]).forEach(function (Aa) { if (Aa[0] - ya > 1e-3) I(za(ya), za(Aa[0]), wa); ya = Math.max(ya, Aa[1]); });
}
function S(ua, va) { var wa; if (!O.some(function (xa) { return ua.some(function (ya, za) { return Q(ya, ua[(za + 1) % ua.length], xa); }); })) { s.poli(ua, va, true); return; } for (wa = 0; wa < ua.length; wa++) R(ua[wa], ua[(wa + 1) % ua.length], va); }
var T = w.geo || {}, U = b(w.prismas).filter(function (ua) { return ua.papel === "degrau"; }), V = U.length && b(w.lances).length ? U.length - 1 : 0, W = null;
U.forEach(function (ua) {
var va = !B && c(ua.y1, 0) > C + 1e-6, wa = T.centro, xa = ua.pts[0], ya = ua.pts[Math.floor((ua.pts.length / 2) - 1)] || ua.pts[1], za, Aa, Ba, Ca, Da;
if (v.numeros === false || !wa || (va && !v.numerosTodos) || !N(c(ua.n, 0))) return; za = (xa.x + ya.x) / 2 - wa.x; Aa = (xa.z + ya.z) / 2 - wa.z; Ba = e(za, Aa) || 1; Ca = Math.min(T.re - 0.15, T.ri + 0.80); Da = H(wa.x + za / Ba * Ca, wa.z + Aa / Ba * Ca); P(Da[0], Da[1], ua.n);
});
if (v.numeros !== false) b(w.lances).forEach(function (ua, va) {
if (va && V) D += V; var wa = [Math.cos(ua.ang), Math.sin(ua.ang)], xa = ua.largura / 2, ya = v.numeroEm != null ? xa * v.numeroEm : xa - 0.12, za, Aa;
for (za = 0; za < ua.k; za++) { D++; if ((za < ua.k - 1 || (!V && va + 1 < w.lances.length)) && N(D) && (B || A + D * y <= C + 1e-6 || v.numerosTodos)) { Aa = H(ua.x + wa[0] * (za * x + x / 2) - wa[1] * ya, ua.z + wa[1] * (za * x + x / 2) + wa[0] * ya); P(Aa[0], Aa[1], D); } }
});
D = 0;
U.forEach(function (ua) {
var va = !B && c(ua.y1, 0) > C + 1e-6, wa = ua.pts[0]; S(ua.pts.map(function (Fa) { return H(Fa.x, Fa.z); }), va ? F : E);
if (va && !W && !(V && A + c(w.lances[0].k, 0) * y > C + 1e-6)) { W = 1; var xa = ua.pts[ua.pts.length - 1], ya = H(xa.x, xa.z), za = H(wa.x, wa.z), Aa = za[0] - ya[0], Ba = za[1] - ya[1], Ca = e(Aa, Ba) || 1, Da = -Ba / Ca, Ea = Aa / Ca;
[0, 0.9].forEach(function (Fa) { function Ga(Ha, Ia) { return [ya[0] + Aa * Ha + Da * (Ia + Fa), ya[1] + Ba * Ha + Ea * (Ia + Fa)]; } s.poli([Ga(-0.05, 0), Ga(0.42, 0), Ga(0.47, 1.4), Ga(0.53, -1.4), Ga(0.58, 0), Ga(1.05, 0)], E, false); }); }
});
b(w.prismas).forEach(function (ua) { if (ua.papel === "patamar" || ua.papel === "coluna") s.poli(ua.pts.map(function (va) { return H(va.x, va.z); }), ua.papel === "patamar" && !B && c(ua.y1, 0) > C ? F : E, true); });
w.lances.forEach(function (ua, va) {
if (va && V) D += V;
var wa = [Math.cos(ua.ang), Math.sin(ua.ang)], xa = [-wa[1], wa[0]], ya = ua.largura / 2, za = ua.k, Aa;
function Ba(Ea, Fa) { return H(ua.x + wa[0] * Ea + xa[0] * Fa, ua.z + wa[1] * Ea + xa[1] * Fa); }
for (Aa = 0; Aa < za; Aa++) {
D++; var Ca = A + D * y, Da = !B && Ca > C + 1e-6;
R(Ba(Aa * x, -ya), Ba(Aa * x, ya), Da ? F : E);
if (Da && !G && !W) G = { l: ua, t: Aa * x - x / 2, Q: Ba, h: ya };
if (Aa < za - 1) { I(Ba(Aa * x, -ya), Ba((Aa + 1) * x, -ya), Da ? F : E); I(Ba(Aa * x, ya), Ba((Aa + 1) * x, ya), Da ? F : E); }
}
});
O.forEach(function (ua) { s.texto(ua[4], ua[5], ua[6], L, { al: "C", meio: true, semCaixa: true }); });
if (w.patamar) s.poli(w.patamar.pts.map(function (ua) { return H(ua.x, ua.z); }), !B && c(w.patamar.y1, 0) > C ? F : E, true);
if (G) {
[0, 0.09].forEach(function (ua) { var va = G.t + ua, wa = G.Q(va - 0.18, -G.h - 0.05), xa = G.Q(va + 0.18, G.h + 0.05), ya = G.Q(va - 0.04, -0.08), za = G.Q(va + 0.12, -0.02), Aa = G.Q(va - 0.12, 0.02), Ba = G.Q(va + 0.04, 0.08); s.poli([wa, ya, za, Aa, Ba, xa], E, false); });
}
var X = k(u).map(function (ua) { return H(ua[0], ua[1]); }), Y, Z = X[0], _ = X[X.length - 1], $ = X[X.length - 2];
for (Y = 0; Y + 1 < X.length; Y++) I(X[Y], X[Y + 1], "ARQ-FINA");
s.circ(Z[0], Z[1], 0.9, "ARQ-FINA"); var aa = e(_[0] - $[0], _[1] - $[1]) || 1, ba = (_[0] - $[0]) / aa, ca = (_[1] - $[1]) / aa;
s.cheio([[_[0], _[1]], [_[0] - ba * 2.6 - ca * 0.9, _[1] - ca * 2.6 + ba * 0.9], [_[0] - ba * 2.6 + ca * 0.9, _[1] - ca * 2.6 - ba * 0.9]], "#000");
var da = B ? "DESCE" : "SOBE", ea = k(u), fa = w.lances[0] || { largura: c(w.par && w.par.largura, 0) }, ga = B ? ea[ea.length - 1] : ea[0], ha = B ? ea[ea.length - 2] : ea[1], ia = e(ha[0] - ga[0], ha[1] - ga[1]) || 1, ja = [(ha[0] - ga[0]) / ia, (ha[1] - ga[1]) / ia], ka = H(ga[0] - ja[0] * 0.05, ga[1] - ja[1] * 0.05), la = g(da, 2.2);
var ma = Math.abs(ja[1]) > Math.abs(ja[0]), na = ka[0] - ja[0] * (la / 2 + 1.6), oa = ka[1] - ja[1] * 2.6;
var pa = ma ? ka[0] : na, qa = ma ? oa + 0.8 : ka[1] + 0.8, ra = (c(fa.largura, 0) * t.k / 2 + la / 2 + 0.8), sa = [[0, 0], [ra, 0], [-ra, 0], [0, 3], [la / 2 + 1, 0], [-la / 2 - 1, 0], [0, 6], [ra, 3], [-ra, 3]].map(function (ua) { return ma ? [pa + ua[0], qa - ja[1] * ua[1]] : [pa - ja[0] * ua[1] * 2, qa + ua[0]]; });
var ta = typeof s.livre !== "function" ? sa[0] : sa.filter(function (ua) { return s.livre([ua[0] - la / 2 - 0.3, ua[1] - 2.2, ua[0] + la / 2 + 0.3, ua[1] + 0.5], 0.1); })[0] || sa[0];
s.texto(ta[0], ta[1], da, 2.2, { al: "C" });
return { espelhos: z, espelho: y, pisos: z - 1, piso: x, largura: c(fa.largura, 0), desnivel: i(u), texto: [z + " espelhos de " + d(y * 100, 1) + " cm", (z - 1) + " pisos de " + d(x * 100, 1) + " cm", "largura " + d(c(fa.largura, 0), 2) + " m"], caixa: u };
}
function m(s, t, u, v) {
v = v || {}; var w = u.rampa; if (!w || !b(w.lances).length) return null; var x = v.cam || "ARQ-VAO", y = w.calc || {}, z = i(u), A = c(y.comprimentoSegmento, 0), B = w.lances.length, C = c(y.inclinacao, c(w.par && w.par.inclinacao, 0)), D = null, E = c(w.lances[0].largura, 0), F = v.cota != null && h(u) < v.cota - 0.35;
w.lances.forEach(function (H, I) {
if (H.curvo) { G(H, I); return; }
var J = [Math.cos(H.ang), Math.sin(H.ang)], K = [-J[1], J[0]], L = H.largura / 2, M = z / B; function N(_, $) { return t.P(H.x + J[0] * _ + K[0] * $, H.z + J[1] * _ + K[1] * $); }
s.poli([N(0, -L), N(A, -L), N(A, L), N(0, L)], x, true); var O = N(0.1, 0), P = N(A - 0.1, 0); if (!I) s.circ(O[0], O[1], 0.9, "ARQ-FINA"); s.linha(O[0], O[1], P[0], P[1], "ARQ-FINA");
var Q = e(P[0] - O[0], P[1] - O[1]) || 1, R = (P[0] - O[0]) / Q, S = (P[1] - O[1]) / Q, T = Math.atan2(S, R) * 180 / Math.PI, U = N(A / 2, 0), V, W; D = P; if (T > 90.5) T -= 180; if (T < -89.5) T += 180; if (Math.abs(Math.abs(T) - 90) < 1) T = -90;
s.cheio([[P[0], P[1]], [P[0] - R * 2.6 - S * 0.9, P[1] - S * 2.6 + R * 0.9], [P[0] - R * 2.6 + S * 0.9, P[1] - S * 2.6 - R * 0.9]], "#000");
V = Math.sin(T * Math.PI / 180); W = -Math.cos(T * Math.PI / 180); var X = (F ? "DESCE" : "SOBE") + " i = " + d(C, 2) + "%", Y = 2.2; while (Y > 1.6 && g(X, Y) > Q - 3) Y -= 0.1; s.texto(U[0] + V * 1.1, U[1] + W * 1.1, X, Y, { al: "C", rot: T, semCaixa: true }); var Z = d(A, 2) + " m, h = " + d(M, 2) + " m"; if (Q > g(Z, Y)) s.texto(U[0] - V * (Y + 0.9), U[1] - W * (Y + 0.9), Z, Y, { al: "C", rot: T, semCaixa: true });
});
function G(H, I) {
var J = y.centro, K = y.ex, L = y.ey, M = y.raio, N = H.largura, O = Math.max(4, Math.ceil(H.da / 0.08)), P, Q = [], R = [], S = [], T = z / B;
function U(ia, ja) { return t.P(J.x + ia * (Math.cos(ja) * K[0] + Math.sin(ja) * L[0]), J.z + ia * (Math.cos(ja) * K[1] + Math.sin(ja) * L[1])); }
for (P = 0; P <= O; P++) { var V = H.a0 + H.da * P / O; Q.push(U(M + N, V)); R.push(U(M, V)); S.push(U(M + N / 2, V)); }
s.poli(Q.concat(R.slice().reverse()), x, true); if (!I) s.circ(S[0][0], S[0][1], 0.9, "ARQ-FINA"); for (P = 0; P < O; P++) s.linha(S[P][0], S[P][1], S[P + 1][0], S[P + 1][1], "ARQ-FINA");
var W = S[O], X = S[O - 1], Y = e(W[0] - X[0], W[1] - X[1]) || 1, Z = (W[0] - X[0]) / Y, _ = (W[1] - X[1]) / Y; s.cheio([[W[0], W[1]], [W[0] - Z * 2.6 - _ * 0.9, W[1] - _ * 2.6 + Z * 0.9], [W[0] - Z * 2.6 + _ * 0.9, W[1] - _ * 2.6 - Z * 0.9]], "#000");
var $ = H.a0 + H.da / 2, aa = U(M + N * 0.78, $), ba = U(M + N * 0.28, $), ca = U(M + N / 2, $ - 0.05), da = U(M + N / 2, $ + 0.05), ea = Math.atan2(da[1] - ca[1], da[0] - ca[0]) * 180 / Math.PI; if (ea > 90.5) ea -= 180; if (ea < -89.5) ea += 180;
var fa = e(S[O][0] - S[0][0], S[O][1] - S[0][1]), ga = (F ? "DESCE" : "SOBE") + " i = " + d(C, 2) + "%", ha = d(A, 2) + " m, h = " + d(T, 2) + " m"; if (fa > g(ga, 1.8)) s.texto(aa[0], aa[1], ga, 1.8, { al: "C", rot: ea, meio: true, semCaixa: true }); if (fa > g(ha, 1.8)) s.texto(ba[0], ba[1], ha, 1.8, { al: "C", rot: ea, meio: true, semCaixa: true });
}
b(w.patamares).forEach(function (H) { s.poli(H.pts.map(function (I) { return t.P(I.x, I.z); }), x, true); });
void D; return { inclinacao: C, comprimento: A * B, segmentos: B, largura: E, desnivel: z, texto: [B + (B > 1 ? " segmentos" : " segmento") + " de " + d(A, 2) + " m", "inclinação " + d(C, 2) + "%", "desnível " + d(z, 2) + " m, largura " + d(E, 2) + " m"], caixa: u };
}
var n = 1.2;
function o(s, t) {
t = t || {}; var u = s && s.escada; if (!u || !(b(u.lances).length || b(u.prismas).length)) return null;
var v = c(u.calc && u.calc.p, 0.28), w = c(u.calc && u.calc.e, 0.17), x = h(s), y = !!t.desce, z = t.corte != null ? +t.corte : Infinity, A = 0, B = null, C = false;
var D = { id: s.id, desce: y, p: v, largura: 0, linhas: [], trac: [], corte: [], eixo: [], inicio: null, seta: null, palavra: null, numeros: [] };
function E(U) { return !y && U > z + 1e-6; }
function F(U, V, W) { (W ? D.trac : D.linhas).push([U[0], U[1], V[0], V[1]]); }
function G(U, V) { U.forEach(function (W, X) { F([W.x, W.z], [U[(X + 1) % U.length].x, U[(X + 1) % U.length].z], V); }); }
function H(U) { for (var V = 0; V + 1 < U.length; V++) D.corte.push([U[V][0], U[V][1], U[V + 1][0], U[V + 1][1]]); }
var I = u.geo || {}, J = b(u.lances), K = b(u.prismas), L = K.filter(function (U) { return U.papel === "degrau" && b(U.pts).length > 2; }), M = L.length && J.length ? L.length - 1 : 0;
L.forEach(function (U) {
var V = E(c(U.y1, 0)), W = I.centro, X = U.pts[0], Y = U.pts[Math.floor(U.pts.length / 2 - 1)] || U.pts[1], Z = U.pts[U.pts.length - 1], _ = false; G(U.pts, V);
if (V && !C && !(M && J.length && x + c(J[0].k, 0) * w > z + 1e-6)) {
C = true; _ = true; var $ = X.x - Z.x, aa = X.z - Z.z, ba = e($, aa) || 1, ca = -aa / ba, da = $ / ba;
[0, 0.05].forEach(function (ja) { function ka(la, ma) { return [Z.x + $ * la + ca * (ma + ja), Z.z + aa * la + da * (ma + ja)]; } H([ka(-0.05, 0), ka(0.42, 0), ka(0.47, 0.07), ka(0.53, -0.07), ka(0.58, 0), ka(1.05, 0)]); });
}
if (!W) return; var ea = (X.x + Y.x) / 2 - W.x, fa = (X.z + Y.z) / 2 - W.z, ga = e(ea, fa) || 1, ha = Math.min(I.re - 0.15, I.ri + 0.80), ia = I.ri + Math.min(0.32, (I.re - I.ri) * 0.3); ea /= ga; fa /= ga;
D.numeros.push({ n: U.n, x: W.x + ea * ha, z: W.z + fa * ha, x2: W.x + ea * ia, z2: W.z + fa * ia, ux: -fa, uz: ea, quebra: _ });
});
K.forEach(function (U) { if (U.papel === "patamar" || U.papel === "coluna") G(U.pts, U.papel === "patamar" && E(c(U.y1, 0))); });
if (u.patamar && b(u.patamar.pts).length > 2) G(u.patamar.pts, E(c(u.patamar.y1, 0)));
J.forEach(function (U, V) {
if (V && M) A += M;
var W = [Math.cos(U.ang), Math.sin(U.ang)], X = [-W[1], W[0]], Y = U.largura / 2, Z = U.k, _, $ = V === J.length - 1 && !(M && !V); D.largura = Math.max(D.largura, U.largura);
function aa(fa, ga) { return [U.x + W[0] * fa + X[0] * ga, U.z + W[1] * fa + X[1] * ga]; }
for (_ = 0; _ < Z; _++) {
A++; var ba = x + A * w, ca = E(ba), da, ea;
F(aa(_ * v, -Y), aa(_ * v, Y), ca);
if (ca && !B && !C) { B = { Q: aa, t: _ * v - v / 2, h: Y }; C = true; if (D.numeros.length) D.numeros[D.numeros.length - 1].quebra = true; }
if (_ < Z - 1) { F(aa(_ * v, -Y), aa((_ + 1) * v, -Y), ca); F(aa(_ * v, Y), aa((_ + 1) * v, Y), ca); }
else if ($ || (M && !V)) break;
da = aa(_ * v + v / 2, Y / 2); ea = aa(_ * v + v / 2, -Y / 2);
D.numeros.push({ n: A, x: da[0], z: da[1], x2: ea[0], z2: ea[1], ux: W[0], uz: W[1] });
}
});
if (B) [0, 0.05].forEach(function (U) {
var V = B.t + U - 0.025, W = B.Q, X = B.h; H([W(V - 0.10, -X - 0.06), W(V - 0.02, -0.10), W(V + 0.10, -0.03), W(V - 0.10, 0.03), W(V + 0.02, 0.10), W(V + 0.10, X + 0.06)]);
});
var N = k(s), O, P = N[0], Q = N[N.length - 1]; if (!P || N.length < 2) return D;
for (O = 0; O + 1 < N.length; O++) if (e(N[O + 1][0] - N[O][0], N[O + 1][1] - N[O][1]) > 1e-4) D.eixo.push([N[O][0], N[O][1], N[O + 1][0], N[O + 1][1]]);
if (!D.eixo.length) return D;
function R(U) { var V = e(U[2] - U[0], U[3] - U[1]) || 1; return [(U[2] - U[0]) / V, (U[3] - U[1]) / V]; }
var S = R(D.eixo[0]), T = R(D.eixo[D.eixo.length - 1]);
D.inicio = [P[0], P[1]]; D.seta = [Q[0], Q[1], T[0], T[1]];
D.palavra = y ? { t: "DESCE", x: Q[0], z: Q[1], ux: T[0], uz: T[1] } : { t: "SOBE", x: P[0], z: P[1], ux: -S[0], uz: -S[1] };
return D;
}
function p(s, t) {
var u = s && s.rampa; if (!u || !b(u.lances).length) return null;
var v = u.calc || {}, w = c(v.comprimentoSegmento, 0), x = [], y, z, A;
u.lances.forEach(function (G) {
if (!G.curvo) { var H = [Math.cos(G.ang), Math.sin(G.ang)]; x.push([G.x + H[0] * 0.1, G.z + H[1] * 0.1], [G.x + H[0] * (w - 0.1), G.z + H[1] * (w - 0.1)]); return; }
var I = Math.max(4, Math.ceil(Math.abs(G.da) / 0.08)), J = c(v.raio, 0) + G.largura / 2, K; A = v.centro; if (!A) return;
for (y = 0; y <= I; y++) { K = G.a0 + G.da * y / I; x.push([A.x + J * (Math.cos(K) * v.ex[0] + Math.sin(K) * v.ey[0]), A.z + J * (Math.cos(K) * v.ex[1] + Math.sin(K) * v.ey[1])]); }
});
if (x.length < 2) return null;
z = { id: s.id, desce: !!t, p: 0, largura: c(u.lances[0].largura, 0), rampa: true, linhas: [], trac: [], corte: [], eixo: [], numeros: [] };
for (y = 0; y + 1 < x.length; y++) z.eixo.push([x[y][0], x[y][1], x[y + 1][0], x[y + 1][1]]);
var B = z.eixo[0], C = z.eixo[z.eixo.length - 1], D = e(B[2] - B[0], B[3] - B[1]) || 1, E = e(C[2] - C[0], C[3] - C[1]) || 1, F = " i = " + d(c(v.inclinacao, c(u.par && u.par.inclinacao, 0)), 2) + "%";
z.inicio = [B[0], B[1]]; z.seta = [C[2], C[3], (C[2] - C[0]) / E, (C[3] - C[1]) / E];
z.palavra = t ? { t: "DESCE" + F, x: C[2], z: C[3], ux: z.seta[2], uz: z.seta[3] } : { t: "SOBE" + F, x: B[0], z: B[1], ux: -(B[2] - B[0]) / D, uz: -(B[3] - B[1]) / D };
return z;
}
function q(s, t, u) {
var v = [], w = {}, x = {}, y = b(t && t.caixas).filter(function (J) { return J && (J.escada || J.rampa) && (J.tipo === "escada" || J.tipo === "rampa"); }); if (!y.length) return v;
b(s.linhasUd).forEach(function (J) { if (J && J.u != null) w[J.u] = 1; }); b(s.cortes).forEach(function (J) { if (J && J.u != null) w[J.u] = 1; });
function z(J, K) { return u.x ? u.x(J, K) : J; } function A(J, K) { return u.y ? u.y(J, K) : K; }
function B(J) { return [z(J[0], J[1]), A(J[0], J[1])]; } function C(J) { return [z(J[0], J[1]), A(J[0], J[1]), z(J[2], J[3]), A(J[2], J[3])]; }
y.forEach(function (J) {
var K = "edit:" + J.id, L = h(J), M = L + i(J), N = u.fase ? u.fase(J) || "" : "", O = M <= u.piso + 0.35 && L < u.piso - 0.35 && i(J) > n, P;
if (u.visivel && !u.visivel(J)) return;
if (O ? M < u.piso - 0.35 : !(w[K] || N)) return;
if (!O && (L > u.corte || M < u.piso - 1.5)) return;
P = J.escada ? o(J, { corte: u.corte, desce: O }) : w[K] ? p(J, O) : null; if (!P) return;
var Q = { t: "IFCSTAIR", u: K, id: J.id, desce: P.desce, rampa: P.rampa, p: P.p, largura: P.largura, trac: N ? [] : P.trac.map(C), corte: P.corte.map(C), eixo: P.eixo.map(C), inicio: P.inicio && B(P.inicio), seta: null, palavra: null, numeros: [] }, R = B([0, 0]);
function S(W, X) { var Y = B([W, X]); return [Y[0] - R[0], Y[1] - R[1]]; }
if (J.rampa) Q.t = "IFCRAMP"; if (N) Q.fase = N;
if (P.seta) { var T = S(P.seta[2], P.seta[3]); Q.seta = B(P.seta).concat(T); }
if (P.palavra) { var U = S(P.palavra.ux, P.palavra.uz), V = B([P.palavra.x, P.palavra.z]); Q.palavra = { t: P.palavra.t, x: V[0], y: V[1], ux: U[0], uy: U[1] }; }
Q.numeros = P.numeros.map(function (W) { var X = B([W.x, W.z]), Y = B([W.x2, W.z2]), Z = S(W.ux, W.uz); return { n: W.n, x: X[0], y: X[1], x2: Y[0], y2: Y[1], ux: Z[0], uy: Z[1], quebra: !!W.quebra }; });
if (J.escada && !N) { x[K] = P.linhas.map(C); }
v.push(Q);
});
var D = Object.keys(x);
if (D.length) {
var E = [], F = [], G = [], H = Array.isArray(s.linhasUd), I = Array.isArray(s.linhasIfc);
b(s.linhas).forEach(function (J, K) { var L = H ? s.linhasUd[K] : null; if (L && x[L.u]) return; E.push(J); if (I) F.push(s.linhasIfc[K]); if (H) G.push(L); });
D.forEach(function (J) { x[J].forEach(function (K) { E.push(K); if (I) F.push("IFCSTAIR"); if (H) G.push({ t: "IFCSTAIR", u: J }); }); });
s.linhas = E; if (I) s.linhasIfc = F; if (H) s.linhasUd = G;
s.cortes = b(s.cortes).filter(function (J) { return !(J && x[J.u]); });
}
return v;
}
var r = { escada: l, rampa: m, doPavimento: j, eixo: k, base: h, desnivel: i, simbolo: o, simboloRampa: p, naVista: q };
a.EscadaPlanta = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
