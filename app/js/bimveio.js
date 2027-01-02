/*RA:0bb4dce11a8000c47a752fd12ada3f0b:241777a33a9ed84f081204fa38f5cd2b*/
(function (a) {
"use strict";
var b = Math.cos(20 * Math.PI / 180);
var c = Math.cos(62 * Math.PI / 180);
var d = 0.9998;
var e = 1.85;
function f() { return a.BimTextura || (typeof require === "function" ? require("./bimtextura.js") : null); }
function g(A, B) { return A[0] * B[0] + A[1] * B[1] + A[2] * B[2]; }
function h(A, B) { return [A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]]; }
function i(A) { var B = Math.sqrt(g(A, A)); return B > 1e-12 ? [A[0] / B, A[1] / B, A[2] / B] : null; }
function j(A, B) { var C = g(A, B); return [A[0] - C * B[0], A[1] - C * B[1], A[2] - C * B[2]]; }
function k(A, B, C) {
var D, E;
for (D = 0; D < A.length; D++) { E = B[0] * A[D].d[0] + B[1] * A[D].d[1] + B[2] * A[D].d[2]; if (E > 0.9986 || E < -0.9986) { A[D].p += C; return; } }
if (A.length < 40) A.push({ d: B, p: C });
}
function l(A, B) { var C = null; A.forEach(function (D) { if (B && Math.abs(g(D.d, B)) > 0.3) return; if (!C || D.p > C.p) C = D; }); return C; }
function m(A, B) { while (A[B] !== B) { A[B] = A[A[B]]; B = A[B]; } return B; }
function n(A) {
var B = [[A[0], A[1], A[2]], [A[1], A[3], A[4]], [A[2], A[4], A[5]]], C = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], D, E, F, G;
for (D = 0; D < 24; D++) {
E = 0; F = 1; if (Math.abs(B[0][2]) > Math.abs(B[E][F])) F = 2; if (Math.abs(B[1][2]) > Math.abs(B[E][F])) { E = 1; F = 2; }
if (Math.abs(B[E][F]) < 1e-18) break;
var H = 0.5 * Math.atan2(2 * B[E][F], B[E][E] - B[F][F]), I = Math.cos(H), J = Math.sin(H);
for (G = 0; G < 3; G++) { var K = B[G][E], L = B[G][F]; B[G][E] = I * K + J * L; B[G][F] = -J * K + I * L; }
for (G = 0; G < 3; G++) { var M = B[E][G], N = B[F][G]; B[E][G] = I * M + J * N; B[F][G] = -J * M + I * N; }
for (G = 0; G < 3; G++) { var O = C[G][E], P = C[G][F]; C[G][E] = I * O + J * P; C[G][F] = -J * O + I * P; }
}
return [0, 1, 2].map(function (Q) { return { v: [C[0][Q], C[1][Q], C[2][Q]], e: Math.max(0, B[Q][Q]) }; }).sort(function (Q, R) { return R.e - Q.e; });
}
function o(A, B, C) {
var D = (A.length / 3) | 0, E = ((B ? B.length : D) / 3) | 0, F, G, H;
function I(Ia) { return B ? B[Ia] : Ia; }
var J = [Infinity, Infinity, Infinity], K = [-Infinity, -Infinity, -Infinity];
for (F = 0; F < D; F++) for (G = 0; G < 3; G++) { var L = A[F * 3 + G]; if (L < J[G]) J[G] = L; if (L > K[G]) K[G] = L; }
var M = Math.sqrt((K[0] - J[0]) * (K[0] - J[0]) + (K[1] - J[1]) * (K[1] - J[1]) + (K[2] - J[2]) * (K[2] - J[2])) || 1;
var N = Math.min(1e-3, Math.max(1e-5, M * 1e-5)), O = 16; while (O < D * 2) O *= 2;
var P = new Int32Array(O).fill(-1), Q = new Int32Array(D), R = new Int32Array(D * 3);
for (F = 0; F < D; F++) {
var S = Math.floor((A[F * 3] - J[0]) / N + 0.37), T = Math.floor((A[F * 3 + 1] - J[1]) / N + 0.37), U = Math.floor((A[F * 3 + 2] - J[2]) / N + 0.37);
R[F * 3] = S; R[F * 3 + 1] = T; R[F * 3 + 2] = U;
var V = ((S * 73856093) ^ (T * 19349663) ^ (U * 83492791)) & (O - 1);
while (P[V] >= 0 && !(R[P[V] * 3] === S && R[P[V] * 3 + 1] === T && R[P[V] * 3 + 2] === U)) V = (V + 1) & (O - 1);
if (P[V] < 0) P[V] = F; Q[F] = P[V];
}
var W = new Float32Array(E * 3), X = new Float32Array(E);
for (H = 0; H < E; H++) {
var Y = I(H * 3) * 3, Z = I(H * 3 + 1) * 3, _ = I(H * 3 + 2) * 3;
var $ = h([A[Z] - A[Y], A[Z + 1] - A[Y + 1], A[Z + 2] - A[Y + 2]], [A[_] - A[Y], A[_ + 1] - A[Y + 1], A[_ + 2] - A[Y + 2]]), aa = Math.sqrt(g($, $));
X[H] = aa / 2; if (aa > 1e-14) { W[H * 3] = $[0] / aa; W[H * 3 + 1] = $[1] / aa; W[H * 3 + 2] = $[2] / aa; }
}
var ba = 16; while (ba < E * 6) ba *= 2;
var ca = new Int32Array(ba).fill(-1), da = new Int32Array(E * 3).fill(-1), ea = new Uint8Array(E * 3), fa = new Int32Array(E), ga = new Int32Array(E * 3).fill(-1), ha = new Int32Array(E * 3);
for (H = 0; H < E; H++) fa[H] = H;
function ia(Ia) { var Ja = Q[I(Ia)], Ka = Q[I(Ia % 3 === 2 ? Ia - 2 : Ia + 1)]; return Ja < Ka ? [Ja, Ka] : [Ka, Ja]; }
for (F = 0; F < E * 3; F++) {
var ja = ia(F); if (ja[0] === ja[1]) { ha[F] = -1; continue; }
var ka = ((ja[0] * 73856093) ^ (ja[1] * 19349663)) & (ba - 1);
for (;;) { var la = ca[ka]; if (la < 0) { ca[ka] = F; ha[F] = F; ea[F] = 1; break; } var ma = ia(la); if (ma[0] === ja[0] && ma[1] === ja[1]) { ha[F] = la; if (ea[la] < 9) ea[la]++; if (ea[la] === 2) da[la] = F; break; } ka = (ka + 1) & (ba - 1); }
}
for (F = 0; F < E * 3; F++) if (ha[F] === F && ea[F] === 2) { var na = m(fa, (F / 3) | 0), oa = m(fa, (da[F] / 3) | 0); if (na !== oa) fa[oa] = na; }
var pa = {}, qa = [];
for (H = 0; H < E; H++) { var ra = m(fa, H); if (pa[ra] == null) { pa[ra] = qa.length; qa.push({ tris: [], duras: [], curvas: [], lc: 0, aCurva: 0, area: 0 }); } }
var sa = new Int32Array(E); for (H = 0; H < E; H++) { sa[H] = pa[m(fa, H)]; qa[sa[H]].tris.push(H); qa[sa[H]].area += X[H]; }
function ta(Ia, Ja) {
if (!C) return false;
var Ka = I(Ia) * 3, La = I(Ia % 3 === 2 ? Ia - 2 : Ia + 1) * 3, Ma = I(Ja % 3 === 2 ? Ja - 2 : Ja + 1) * 3, Na = I(Ja) * 3, Oa; if (Q[Ka / 3] !== Q[Ma / 3]) { Oa = Ma; Ma = Na; Na = Oa; }
return C[Ka] * C[Ma] + C[Ka + 1] * C[Ma + 1] + C[Ka + 2] * C[Ma + 2] > 0.98 && C[La] * C[Na] + C[La + 1] * C[Na + 1] + C[La + 2] * C[Na + 2] > 0.98;
}
function ua(Ia, Ja, Ka, La) { if (La > Ia[Ja * 4 + 3]) { Ia[Ja * 4] = Ka[0]; Ia[Ja * 4 + 1] = Ka[1]; Ia[Ja * 4 + 2] = Ka[2]; Ia[Ja * 4 + 3] = La; } }
var va = new Float32Array(E * 4), wa = new Float32Array(E * 4), xa = new Uint8Array(E);
for (F = 0; F < E * 3; F++) {
if (ha[F] !== F) continue;
var ya = (F / 3) | 0, za = da[F] < 0 ? -1 : (da[F] / 3) | 0, Aa = I(F) * 3, Ba = I(F % 3 === 2 ? F - 2 : F + 1) * 3, Ca = [A[Ba] - A[Aa], A[Ba + 1] - A[Aa + 1], A[Ba + 2] - A[Aa + 2]], Da = Math.sqrt(g(Ca, Ca)), Ea = true;
if (Da < 1e-9) continue; Ca = [Ca[0] / Da, Ca[1] / Da, Ca[2] / Da];
if (ea[F] === 2) {
if (X[ya] < 1e-12 || X[za] < 1e-12) { ga[F] = za; ga[da[F]] = ya; continue; }
var Fa = Math.abs(W[ya * 3] * W[za * 3] + W[ya * 3 + 1] * W[za * 3 + 1] + W[ya * 3 + 2] * W[za * 3 + 2]);
if (Fa > b || (Fa > c && ta(F, da[F]))) { Ea = false; ga[F] = za; ga[da[F]] = ya; if (Fa < d) { var Ga = qa[sa[ya]]; k(Ga.curvas, Ca, Da); Ga.lc += Da; xa[ya] = xa[za] = 1; ua(va, ya, Ca, Da); ua(va, za, Ca, Da); } }
}
if (!Ea) continue;
k(qa[sa[ya]].duras, Ca, Da);
ua(wa, ya, Ca, Da); if (za >= 0) ua(wa, za, Ca, Da);
}
for (H = 0; H < E; H++) if (va[H * 4 + 3] > 4 * wa[H * 4 + 3]) for (G = 0; G < 4; G++) wa[H * 4 + G] = va[H * 4 + G];
for (H = 0; H < E; H++) if (xa[H]) qa[sa[H]].aCurva += X[H];
function Ha(Ia, Ja) {
var Ka = [Infinity, Infinity, Infinity], La = [-Infinity, -Infinity, -Infinity], Ma, Na, Oa;
for (Ma = 0; Ma < Ia.tris.length; Ma++) for (Na = 0; Na < 3; Na++) { var Pa = I(Ia.tris[Ma] * 3 + Na) * 3; for (Oa = 0; Oa < 3; Oa++) { var Qa = A[Pa] * Ja[Oa][0] + A[Pa + 1] * Ja[Oa][1] + A[Pa + 2] * Ja[Oa][2]; if (Qa < Ka[Oa]) Ka[Oa] = Qa; if (Qa > La[Oa]) La[Oa] = Qa; } }
return { tam: [La[0] - Ka[0], La[1] - Ka[1], La[2] - Ka[2]], meio: [0, 1, 2].map(function (Ra) { return Ja[0][Ra] * (Ka[0] + La[0]) / 2 + Ja[1][Ra] * (Ka[1] + La[1]) / 2 + Ja[2][Ra] * (Ka[2] + La[2]) / 2; }) };
}
qa.forEach(function (Ia) {
var Ja = 0, Ka = Ia.duras, La = l(Ka), Ma, Na; Ka.forEach(function (Za) { Ja += Za.p; });
if (!La || La.p / Ja < 0.12) { Ka = Ia.duras.map(function (Za) { return { d: Za.d, p: Za.p }; }); Ia.curvas.forEach(function (Za) { k(Ka, Za.d, Za.p); Ja += Za.p; }); La = l(Ka); }
if (La && La.p / Ja >= 0.12) {
La = La.d; Ma = l(Ka, La); Ma = Ma && i(j(Ma.d, La));
if (!Ma) { Ma = i(j(Math.abs(La[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], La)); }
Na = [La, Ma, h(La, Ma)];
} else {
var Oa = [0, 0, 0], Pa = 0, Qa = [0, 0, 0, 0, 0, 0];
Ia.tris.forEach(function (Za) { for (var _a = 0; _a < 3; _a++) { var $a = I(Za * 3 + _a) * 3; Pa += X[Za]; for (var ab = 0; ab < 3; ab++) Oa[ab] += X[Za] * A[$a + ab]; } });
if (Pa > 0) Oa = Oa.map(function (Za) { return Za / Pa; });
Ia.tris.forEach(function (Za) { for (var _a = 0; _a < 3; _a++) { var $a = I(Za * 3 + _a) * 3, ab = A[$a] - Oa[0], bb = A[$a + 1] - Oa[1], cb = A[$a + 2] - Oa[2], db = X[Za]; Qa[0] += db * ab * ab; Qa[1] += db * ab * bb; Qa[2] += db * ab * cb; Qa[3] += db * bb * bb; Qa[4] += db * bb * cb; Qa[5] += db * cb * cb; } });
var Ra = n(Qa); Na = Ra.map(function (Za) { return Za.v; });
Ia.semEixo = !(Ra[0].e > 1.69 * Ra[1].e);
}
var Sa = Ha(Ia, Na), Ta = [0, 1, 2].sort(function (Za, _a) { return Sa.tam[_a] - Sa.tam[Za]; });
Ia.ex = Ta.map(function (Za) { return Na[Za]; }); Ia.tam = Ta.map(function (Za) { return Sa.tam[Za]; }); Ia.meio = Sa.meio;
if (Ia.tam[0] < Ia.tam[1] * 1.02) Ia.semEixo = Ia.semEixo || Ia.tam[0] < Ia.tam[1] * 1.0001;
var Ua = 0, Va = 0;
Ia.tris.forEach(function (Za) {
var _a = [W[Za * 3], W[Za * 3 + 1], W[Za * 3 + 2]], $a = [wa[Za * 4], wa[Za * 4 + 1], wa[Za * 4 + 2]];
if (Math.abs(g(_a, Ia.ex[2])) > 0.7) Ua += X[Za] * Math.abs(g(_a, Ia.ex[2]));
if (wa[Za * 4 + 3] > 0 && Math.abs(g(_a, Ia.ex[0])) < 0.5 && Math.abs(g($a, Ia.ex[0])) < 0.5) Va += X[Za];
});
Ia.dobra = Ia.tam[1] > 1e-6 && Ua / 2 / (Ia.tam[0] * Ia.tam[1]) < 0.55 && Va > 0.005 * Ia.area && Ia.aCurva < 0.3 * Ia.area;
if (Ia.aCurva > 0.3 * Ia.area) {
Ia.curva = true; var Wa = l(Ia.curvas), Xa = [0, 0, 0], Ya = 0;
if (Wa && Wa.p > 0.9 * Ia.lc) Ia.regua = Wa.d;
Ia.tris.forEach(function (Za) { if (!xa[Za]) return; Ya += X[Za]; for (var _a = 0; _a < 3; _a++) Xa[_a] += X[Za] * W[Za * 3 + _a]; });
if (Math.sqrt(g(Xa, Xa)) < 0.35 * Ya) (Ia.regua ? [Ia.regua] : Ia.ex).some(function (Za) {
var _a = 0, $a = 0, ab = 0, bb = 0;
Ia.tris.forEach(function (cb) {
var db = j([W[cb * 3], W[cb * 3 + 1], W[cb * 3 + 2]], Za), eb = [-Ia.meio[0], -Ia.meio[1], -Ia.meio[2]], fb = Math.sqrt(g(db, db)), gb, hb; if (fb < 0.3) return;
for (gb = 0; gb < 3; gb++) { hb = I(cb * 3 + gb) * 3; eb[0] += A[hb] / 3; eb[1] += A[hb + 1] / 3; eb[2] += A[hb + 2] / 3; }
eb = j(eb, Za); var ib = Math.sqrt(g(eb, eb)); if (ib < 1e-9) return;
_a += X[cb] * Math.abs(g(db, eb)) / ib; $a += X[cb] * fb; ab += X[cb] * ib; bb += X[cb];
});
if (!(bb > 0.3 * Ia.area && _a > 0.97 * $a)) return false;
Ia.regua = Za; Ia.fechada = true; Ia.raio = ab / bb; return true;
});
}
Ia.bordas = Ia.duras.slice().sort(function (Za, _a) { return _a.p - Za.p; }).slice(0, 8); Ia.duras = Ia.curvas = null;
});
return { nt: E, dono: sa, pecas: qa, viz: ga, fn: W, qTri: wa };
}
var p = typeof WeakMap !== "undefined" ? new WeakMap() : null;
function q(A, B, C) {
var D = p && p.get(A); if (D && D.idx === (B || null)) return D.a;
var E = o(A, B, C); if (p) p.set(A, { idx: B || null, a: E });
return E;
}
function r(A) {
var B = f(), C = B && B.BIB && B.BIB[A]; if (!C) return { fibra: "", soPeca: false, junta: false };
return { corte: C.corte || null, fibra: C.fibra || "", soPeca: !!C.fibra && (C.cat === "pedra" || C.cat === "concreto"), junta: !!C.junta };
}
var s = /^IFC(WALL|WALLSTANDARDCASE|WALLELEMENTEDCASE|SLAB|SLABSTANDARDCASE|ROOF|CURTAINWALL|SITE|GEOGRAPHICELEMENT|COVERING)$/;
function t(A) {
A = A || {};
if (A.rodapePiso != null || A.rodape) return false;
if (A.p4Pintura != null || A.acabPiso != null || A.acabForro != null) return true;
if (A.famSolido != null || A.fechamento != null) return false;
return A.expressID == null ? true : s.test(String(A.tipo || "").toUpperCase());
}
function u(A) {
if (!A) return true;
var B = [], C, D, E = A.length;
for (C = 0; C < E; C += 3) {
for (D = 0; D < B.length; D += 3) if (Math.abs(A[C] - B[D]) + Math.abs(A[C + 1] - B[D + 1]) + Math.abs(A[C + 2] - B[D + 2]) < 0.01) break;
if (D < B.length) continue;
if (B.length >= 24) return false; B.push(A[C], A[C + 1], A[C + 2]);
}
return true;
}
function v(A, B) { if (!A) return true; for (var C = 0; C < A.length; C += 3) if (Math.abs(B[1] * A[C] + B[5] * A[C + 1] + B[9] * A[C + 2]) > 0.998) return true; return false; }
function w(A, B) {
var C = [], D = 0;
A.forEach(function (E) {
var F = B(E.d); if (!F || Math.abs(F[1]) > 0.1) return;
var G = Math.atan2(F[2], F[0]), H = Math.PI / 2; G = G - Math.round(G / H) * H; D += E.p;
for (var I = 0; I < C.length; I++) { var J = Math.abs(C[I].g - G); if (Math.min(J, H - J) < 0.05) { C[I].p += E.p; return; } }
C.push({ g: G, p: E.p });
});
C.sort(function (E, F) { return F.p - E.p; });
return C.length && C[0].p > 0.5 * D && Math.abs(C[0].g) > 0.009 ? C[0].g : 0;
}
function x(A, B, C, D, E, F, G, H, I) {
var J = f(), K = E.tipo || r(E.slug), L = !!(G && G.superficie), M = K.soPeca && L ? "" : K.fibra;
D = D || [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
if (!M && u(B) && !(K.junta && v(B, D))) return J.uvDeMalha(A, B, D, E.escala, E.asp, F, H, I);
var N = (A.length / 3) | 0, O = (I | 0) * 2, P = H || new Float32Array(N * 2), Q = F || [0, 0, 0];
var R = E.escala > 0 ? E.escala : 1, S = R * (E.asp > 0 ? E.asp : 1), T = q(A, C, B), U = new Uint8Array(N), V;
function W(ea) { return i([D[0] * ea[0] + D[4] * ea[1] + D[8] * ea[2], D[1] * ea[0] + D[5] * ea[1] + D[9] * ea[2], D[2] * ea[0] + D[6] * ea[1] + D[10] * ea[2]]); }
function X(ea, fa) { var ga = A[ea * 3], ha = A[ea * 3 + 1], ia = A[ea * 3 + 2]; return [D[0] * ga + D[4] * ha + D[8] * ia + D[12] - fa[0], D[1] * ga + D[5] * ha + D[9] * ia + D[13] - fa[1], D[2] * ga + D[6] * ha + D[10] * ia + D[14] - fa[2]]; }
function Y(ea) { return C ? C[ea] : ea; }
function Z(ea, fa, ga) { P[O + ea * 2] = fa / R; P[O + ea * 2 + 1] = ga / S; U[ea] = 1; }
function _(ea, fa, ga, ha) {
var ia, ja;
if (fa) {
ia = j(fa, ea); if (g(ia, ia) < 0.03) ia = j(ga, ea); ia = i(ia);
if (ia) {
if (Math.abs(ia[1]) > 0.05 ? ia[1] < 0 : (Math.abs(ia[0]) > 0.05 ? ia[0] < 0 : ia[2] < 0)) ia = [-ia[0], -ia[1], -ia[2]];
return M === "u" ? [ia, h(ea, ia)] : [h(ia, ea), ia];
}
}
ja = Math.sqrt(ea[0] * ea[0] + ea[2] * ea[2]);
ia = ja < 0.05 ? [Math.cos(ha || 0), 0, Math.sin(ha || 0)] : [ea[2] / ja, 0, -ea[0] / ja];
return [ia, h(ea, ia)];
}
function $(ea) {
var fa = ea.meio, ga = D[0] * fa[0] + D[4] * fa[1] + D[8] * fa[2] + D[12] - Q[0], ha = D[1] * fa[0] + D[5] * fa[1] + D[9] * fa[2] + D[13] - Q[1], ia = D[2] * fa[0] + D[6] * fa[1] + D[10] * fa[2] + D[14] - Q[2], ja = (ga * 0.617 + ha * 1.37 + ia * 0.831) % 1;
return ja < 0 ? ja + 1 : ja;
}
function aa(ea, fa, ga) {
var ha = {}, ia = {}, ja = ea.tris, ka, la, ma;
function na(sa) { while (ia[sa] !== sa) { ia[sa] = ia[ia[sa]]; sa = ia[sa]; } return sa; }
function oa(sa) {
if (ea.curva) { var ta = [T.fn[sa * 3], T.fn[sa * 3 + 1], T.fn[sa * 3 + 2]]; return ea.regua && Math.abs(g(ta, ea.regua)) > 0.7 ? "topo" : "larga"; }
var ua = W([T.fn[sa * 3], T.fn[sa * 3 + 1], T.fn[sa * 3 + 2]]); if (!ua) return "larga";
var va = ea.dobra && T.qTri[sa * 4 + 3] > 0 ? W([T.qTri[sa * 4], T.qTri[sa * 4 + 1], T.qTri[sa * 4 + 2]]) : null;
if (!va && Math.abs(g(ua, fa[0])) > 0.7) return "topo";
return Math.abs(g(ua, fa[2])) > 0.7 ? "larga" : "lateral";
}
var pa = {}, qa = {};
ja.forEach(function (sa) { ia[sa] = sa; pa[sa] = oa(sa); qa[sa] = 1; });
ja.forEach(function (sa) { for (la = 0; la < 3; la++) { var ta = T.viz[sa * 3 + la]; if (ta >= 0 && qa[ta] && pa[ta] === pa[sa]) {
if (ea.dobra && T.qTri[sa * 4 + 3] > 0 && T.qTri[ta * 4 + 3] > 0 && Math.abs(T.qTri[sa * 4] * T.qTri[ta * 4] + T.qTri[sa * 4 + 1] * T.qTri[ta * 4 + 1] + T.qTri[sa * 4 + 2] * T.qTri[ta * 4 + 2]) < 0.7) continue;
ia[na(ta)] = na(sa); } } });
ja.forEach(function (sa) { var ta = na(sa), ua = ha[ta] || (ha[ta] = { c: pa[sa], lo: Infinity, hi: -Infinity, v: [] }); for (la = 0; la < 3; la++) { ma = Y(sa * 3 + la); var va = P[O + ma * 2 + 1]; if (va < ua.lo) ua.lo = va; if (va > ua.hi) ua.hi = va; ua.v.push(ma); } });
var ra = {};
Object.keys(ha).sort(function (sa, ta) { return sa - ta; }).forEach(function (sa, ta) {
var ua = ha[sa], va = K.corte[ua.c], wa = va[1] - va[0], xa = ua.hi - ua.lo, ya = xa > wa ? wa / xa : 1, za = wa - xa * ya, Aa = (ga * (3.7 + ta * 1.31)) % 1;
var Ba = ua.c === "topo" ? va[1] - xa * ya : va[0] + za * Aa;
for (ka = 0; ka < ua.v.length; ka++) { ma = ua.v[ka]; if (ra[ma]) continue; ra[ma] = 1; P[O + ma * 2] *= ya; P[O + ma * 2 + 1] = Ba + (P[O + ma * 2 + 1] - ua.lo) * ya; }
});
}
function ba(ea, fa, ga, ha) {
var ia = ea.tris, ja, ka, la, ma = 0, na = 0, oa = [], pa = {}, qa = 0, ra = ea.meio, sa = [D[0] * ra[0] + D[4] * ra[1] + D[8] * ra[2] + D[12], D[1] * ra[0] + D[5] * ra[1] + D[9] * ra[2] + D[13], D[2] * ra[0] + D[6] * ra[1] + D[10] * ra[2] + D[14]];
for (ja = 0; ja < ia.length; ja++) {
var ta = X(Y(ia[ja] * 3), sa), ua = X(Y(ia[ja] * 3 + 1), sa), va = X(Y(ia[ja] * 3 + 2), sa), wa = h([ua[0] - ta[0], ua[1] - ta[1], ua[2] - ta[2]], [va[0] - ta[0], va[1] - ta[1], va[2] - ta[2]]), xa = Math.sqrt(g(wa, wa)); if (!(xa > 0)) continue;
var ya = 0, za = 0; for (la = 0; la < 3; la++) { var Aa = Math.abs(g(wa, fa[la])) / xa; if (Aa > za) { za = Aa; ya = la; } }
ma += xa; if (za > 0.99) na += xa;
oa.push([ia[ja], ya, za, xa]);
}
if (!(na > 0.7 * ma)) return false;
fa = fa.map(function (Ea) { return (Math.abs(Ea[1]) > 0.05 ? Ea[1] < 0 : Math.abs(Ea[0]) > 0.05 ? Ea[0] < 0 : Ea[2] < 0) ? [-Ea[0], -Ea[1], -Ea[2]] : Ea; });
for (la = 1; la < 3; la++) if (Math.abs(g(fa[la], ga)) > Math.abs(g(fa[qa], ga)) + 1e-6) qa = la;
oa.forEach(function (Ea) { for (ka = 0; ka < 3; ka++) { var Fa = Y(Ea[0] * 3 + ka), Ga = pa[Fa]; if (!Ga || Ea[2] > Ga[1] + 1e-4 || (Ea[2] > Ga[1] - 1e-4 && Ea[3] > Ga[2])) pa[Fa] = [Ea[1], Ea[2], Ea[3]]; } });
var Ba = qa === 2 ? 1 : 2, Ca = 3 - qa - Ba, Da = {};
Object.keys(pa).forEach(function (Ea) {
var Fa = +Ea, Ga = pa[Ea][0], Ha = X(Fa, sa), Ia = Ga === qa ? Ca : qa, Ja = 3 - Ga - Ia, Ka = g(Ha, fa[Ga]) < 0 ? 1 : 0, La = Ga * 2 + Ka, Ma = Da[La] || (Da[La] = { c: Ga === qa ? "topo" : Ga === Ba ? "larga" : "lateral", lo: Infinity, hi: -Infinity, v: [] });
var Na = g(Ha, fa[Ja]); if (Na < Ma.lo) Ma.lo = Na; if (Na > Ma.hi) Ma.hi = Na; Ma.v.push([Fa, g(Ha, fa[Ia]), Na]);
});
Object.keys(Da).forEach(function (Ea) {
var Fa = Da[Ea], Ga = K.corte[Fa.c], Ha = (Ga[1] - Ga[0]) * S, Ia = Fa.hi - Fa.lo, Ja = Ia > Ha ? Ha / Ia : 1, Ka = (ha * (3.7 + Ea * 1.31)) % 1, La = Fa.c === "topo" ? Ga[1] * S - Ia * Ja : Ga[0] * S + (Ha - Ia * Ja) * Ka, Ma = Fa.c === "topo" ? 0 : ((ha * 7.13 + Ea * 0.37) % 1) * R;
Fa.v.forEach(function (Na) { Z(Na[0], Na[1] * Ja + Ma, La + (Na[2] - Fa.lo) * Ja); });
});
return true;
}
T.pecas.forEach(function (ea, fa) {
var ga = K.corte && M === "u" ? ea.ex.map(W) : null, ha = ga && ga[0] && ga[1] && ga[2], ia = ha && !ea.dobra ? ca(ea, ga) : null;
if (ia && ba(ea, ga, ia, $(ea))) return;
da(ea, fa); if (ha) aa(ea, ga, $(ea));
});
function ca(ea, fa) {
if (L) return [0, 1, 0];
var ga = ea.tam[1] * Math.sqrt(D[0] * D[0] + D[1] * D[1] + D[2] * D[2]), ha = ea.tam[0] * ga / (ea.tam[1] || 1);
if (ea.semEixo) return Math.abs(fa[2][1]) < 0.35 ? [0, 1, 0] : W([1, 0, 0]);
return Math.abs(fa[2][1]) < 0.35 && Math.abs(fa[0][1]) < 0.35 && (ga > e || ha < 1.15 * ga) ? fa[1] : fa[0];
}
function da(ea, fa) {
var ga = ea.ex.map(W), ha = ea.ex.map(function (eb) { return Math.sqrt(Math.pow(D[0] * eb[0] + D[4] * eb[1] + D[8] * eb[2], 2) + Math.pow(D[1] * eb[0] + D[5] * eb[1] + D[9] * eb[2], 2) + Math.pow(D[2] * eb[0] + D[6] * eb[1] + D[10] * eb[2], 2)); });
if (!ga[0] || !ga[1] || !ga[2]) return;
var ia = ea.tam[0] * ha[0], ja = ea.tam[1] * ha[1], ka = ea.meio, la = [D[0] * ka[0] + D[4] * ka[1] + D[8] * ka[2] + D[12], D[1] * ka[0] + D[5] * ka[1] + D[9] * ka[2] + D[13], D[2] * ka[0] + D[6] * ka[1] + D[10] * ka[2] + D[14]];
var ma = null, na = null, oa = Q, pa = 0, qa = 0, ra = 0;
if (M) {
if (L && !(ja < 0.25 && ia > 4 * ja)) { ma = [0, 1, 0]; na = Math.abs(ga[0][1]) < 0.3 ? ga[0] : (Math.abs(ga[1][1]) < 0.3 ? ga[1] : [1, 0, 0]); }
else {
ma = ga[0]; na = ga[1];
var sa = Math.abs(ga[2][1]) < 0.35 && Math.abs(ga[0][1]) < 0.35;
if (ea.semEixo) { var ta = W([1, 0, 0]); ma = Math.abs(ga[2][1]) < 0.35 ? [0, 1, 0] : ta; na = Math.abs(ga[2][1]) < 0.35 ? ta : ga[1]; }
else if (sa && !K.soPeca && !ea.dobra && (ja > e || ia < 1.15 * ja)) { ma = ga[1]; na = ga[0]; }
oa = la; var ua = Math.abs(Math.sin((fa + 1) * 12.9898 + ia * 78.233 + ja * 37.719) * 43758.5453); pa = (ua % 1) * R; qa = ((ua * 7.13) % 1) * S;
}
} else if (K.junta && !ea.curva) ra = w(ea.bordas, W);
var va = ea.tris, wa, xa;
if (ea.curva && ea.regua && ea.fechada && ea.raio > 0) {
var ya = W(ea.regua), za = null; if (!ya) return; if (ya[1] < -0.05 || (Math.abs(ya[1]) <= 0.05 && ya[0] < 0)) ya = [-ya[0], -ya[1], -ya[2]];
var Aa = i(j(Math.abs(ya[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], ya)), Ba = h(ya, Aa), Ca = ea.raio * ha[0];
var Da = 0; ea.ex.forEach(function (eb, fb) { if (Math.abs(g(eb, ea.regua)) > 0.9) Da = ea.tam[fb] * ha[fb]; });
var Ea = M ? (Da > 0.5 * Ca) === (M === "v") : Math.abs(ya[1]) > 0.5;
for (wa = 0; wa < va.length; wa++) for (xa = 0; xa < 3; xa++) {
za = Y(va[wa] * 3 + xa); if (U[za]) continue;
var Fa = W([T.fn[va[wa] * 3], T.fn[va[wa] * 3 + 1], T.fn[va[wa] * 3 + 2]]); if (!Fa) continue;
var Ga = X(za, la);
if (Math.abs(g(Fa, ya)) > 0.7) { var Ha = _(Fa, ma, na, 0); Z(za, g(Ga, Ha[0]) + pa, g(Ga, Ha[1]) + qa); continue; }
var Ia = g(Ga, ya), Ja = Ca * Math.abs(Math.atan2(g(Ga, Ba), g(Ga, Aa)));
if (Ea) Z(za, Ja + pa, Ia + qa); else Z(za, Ia + pa, Ja + qa);
}
return;
}
if (ea.curva && ea.regua) {
var Ka = {}, La = [], Ma, Na = M && !L ? la : Q;
for (wa = 0; wa < va.length; wa++) {
if (Ka[va[wa]]) continue; Ka[va[wa]] = { du: pa, dv: qa }; La.push(va[wa]);
for (Ma = 0; Ma < La.length; Ma++) {
var Oa = La[Ma], Pa = Ka[Oa], Qa = W([T.fn[Oa * 3], T.fn[Oa * 3 + 1], T.fn[Oa * 3 + 2]]); if (!Qa) continue;
var Ra = B && [B[Y(Oa * 3) * 3], B[Y(Oa * 3) * 3 + 1], B[Y(Oa * 3) * 3 + 2]], Sa = Ra && W(Ra); if (Sa && g(Sa, Qa) < 0) Qa = [-Qa[0], -Qa[1], -Qa[2]];
var Ta = _(Qa, ma, na, 0), Ua = [X(Y(Oa * 3), Na), X(Y(Oa * 3 + 1), Na), X(Y(Oa * 3 + 2), Na)];
if (Pa.l) {
if (g(Pa.l[0], Ta[0]) > 0.5 && g(Pa.l[1], Ta[1]) > 0.5) { Pa.du += g(Pa.pm, Pa.l[0]) - g(Pa.pm, Ta[0]); Pa.dv += g(Pa.pm, Pa.l[1]) - g(Pa.pm, Ta[1]); } else { Pa.du = pa; Pa.dv = qa; }
}
for (xa = 0; xa < 3; xa++) {
var Va = Y(Oa * 3 + xa); if (!U[Va]) Z(Va, g(Ua[xa], Ta[0]) + Pa.du, g(Ua[xa], Ta[1]) + Pa.dv);
var Wa = T.viz[Oa * 3 + xa]; if (Wa < 0 || Ka[Wa]) continue;
var Xa = Ua[(xa + 1) % 3]; Ka[Wa] = { du: Pa.du, dv: Pa.dv, l: Ta, pm: [(Ua[xa][0] + Xa[0]) / 2, (Ua[xa][1] + Xa[1]) / 2, (Ua[xa][2] + Xa[2]) / 2] }; La.push(Wa);
}
}
La.length = 0;
}
return;
}
if (ea.curva && !M) oa = la;
for (wa = 0; wa < va.length; wa++) {
var Ya = ma, Za = na, _a = va[wa];
if (M && !L && ea.dobra && T.qTri[_a * 4 + 3] > 0) { var $a = W([T.qTri[_a * 4], T.qTri[_a * 4 + 1], T.qTri[_a * 4 + 2]]); if ($a) { Za = ma; Ya = $a; } }
for (xa = 0; xa < 3; xa++) {
var ab = Y(_a * 3 + xa); if (U[ab]) continue;
var bb = B ? W([B[ab * 3], B[ab * 3 + 1], B[ab * 3 + 2]]) : null; if (!bb) bb = W([T.fn[_a * 3], T.fn[_a * 3 + 1], T.fn[_a * 3 + 2]]) || [0, 1, 0];
var cb = _(bb, Ya, Za, ra), db = X(ab, oa);
Z(ab, g(db, cb[0]) + pa, g(db, cb[1]) + qa);
}
}
}
return P;
}
function y(A, B, C, D, E) {
var F = B ? B[D * 3] : D * 3, G = B ? B[D * 3 + 1] : D * 3 + 1, H = B ? B[D * 3 + 2] : D * 3 + 2;
var I = [A[G * 3] - A[F * 3], A[G * 3 + 1] - A[F * 3 + 1], A[G * 3 + 2] - A[F * 3 + 2]], J = [A[H * 3] - A[F * 3], A[H * 3 + 1] - A[F * 3 + 1], A[H * 3 + 2] - A[F * 3 + 2]];
var K = C[G * 2] - C[F * 2], L = C[G * 2 + 1] - C[F * 2 + 1], M = C[H * 2] - C[F * 2], N = C[H * 2 + 1] - C[F * 2 + 1], O = K * N - M * L;
if (Math.abs(O) < 1e-12) return null;
return [0, 1, 2].map(function (P) { return (E === "u" ? I[P] * N - J[P] * L : J[P] * K - I[P] * M) / O; });
}
var z = { uv: x, analisar: o, tipoDe: r, ehSuperficie: t, sentido: y, LARGURA_CHAPA: e };
a.BimVeio = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
