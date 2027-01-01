/*RA:263a07f2dd46572485135c35b9487317:42f6c24efbe34f2bfaf0b0db435abda9*/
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
return { fibra: C.fibra || "", soPeca: !!C.fibra && (C.cat === "pedra" || C.cat === "concreto"), junta: !!C.junta };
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
function W($) { return i([D[0] * $[0] + D[4] * $[1] + D[8] * $[2], D[1] * $[0] + D[5] * $[1] + D[9] * $[2], D[2] * $[0] + D[6] * $[1] + D[10] * $[2]]); }
function X($, aa) { var ba = A[$ * 3], ca = A[$ * 3 + 1], da = A[$ * 3 + 2]; return [D[0] * ba + D[4] * ca + D[8] * da + D[12] - aa[0], D[1] * ba + D[5] * ca + D[9] * da + D[13] - aa[1], D[2] * ba + D[6] * ca + D[10] * da + D[14] - aa[2]]; }
function Y($) { return C ? C[$] : $; }
function Z($, aa, ba) { P[O + $ * 2] = aa / R; P[O + $ * 2 + 1] = ba / S; U[$] = 1; }
function _($, aa, ba, ca) {
var da, ea;
if (aa) {
da = j(aa, $); if (g(da, da) < 0.03) da = j(ba, $); da = i(da);
if (da) {
if (Math.abs(da[1]) > 0.05 ? da[1] < 0 : (Math.abs(da[0]) > 0.05 ? da[0] < 0 : da[2] < 0)) da = [-da[0], -da[1], -da[2]];
return M === "u" ? [da, h($, da)] : [h(da, $), da];
}
}
ea = Math.sqrt($[0] * $[0] + $[2] * $[2]);
da = ea < 0.05 ? [Math.cos(ca || 0), 0, Math.sin(ca || 0)] : [$[2] / ea, 0, -$[0] / ea];
return [da, h($, da)];
}
T.pecas.forEach(function ($, aa) {
var ba = $.ex.map(W), ca = $.ex.map(function ($a) { return Math.sqrt(Math.pow(D[0] * $a[0] + D[4] * $a[1] + D[8] * $a[2], 2) + Math.pow(D[1] * $a[0] + D[5] * $a[1] + D[9] * $a[2], 2) + Math.pow(D[2] * $a[0] + D[6] * $a[1] + D[10] * $a[2], 2)); });
if (!ba[0] || !ba[1] || !ba[2]) return;
var da = $.tam[0] * ca[0], ea = $.tam[1] * ca[1], fa = $.meio, ga = [D[0] * fa[0] + D[4] * fa[1] + D[8] * fa[2] + D[12], D[1] * fa[0] + D[5] * fa[1] + D[9] * fa[2] + D[13], D[2] * fa[0] + D[6] * fa[1] + D[10] * fa[2] + D[14]];
var ha = null, ia = null, ja = Q, ka = 0, la = 0, ma = 0;
if (M) {
if (L && !(ea < 0.25 && da > 4 * ea)) { ha = [0, 1, 0]; ia = Math.abs(ba[0][1]) < 0.3 ? ba[0] : (Math.abs(ba[1][1]) < 0.3 ? ba[1] : [1, 0, 0]); }
else {
ha = ba[0]; ia = ba[1];
var na = Math.abs(ba[2][1]) < 0.35 && Math.abs(ba[0][1]) < 0.35;
if ($.semEixo) { var oa = W([1, 0, 0]); ha = Math.abs(ba[2][1]) < 0.35 ? [0, 1, 0] : oa; ia = Math.abs(ba[2][1]) < 0.35 ? oa : ba[1]; }
else if (na && !K.soPeca && !$.dobra && (ea > e || da < 1.15 * ea)) { ha = ba[1]; ia = ba[0]; }
ja = ga; var pa = Math.abs(Math.sin((aa + 1) * 12.9898 + da * 78.233 + ea * 37.719) * 43758.5453); ka = (pa % 1) * R; la = ((pa * 7.13) % 1) * S;
}
} else if (K.junta && !$.curva) ma = w($.bordas, W);
var qa = $.tris, ra, sa;
if ($.curva && $.regua && $.fechada && $.raio > 0) {
var ta = W($.regua), ua = null; if (!ta) return; if (ta[1] < -0.05 || (Math.abs(ta[1]) <= 0.05 && ta[0] < 0)) ta = [-ta[0], -ta[1], -ta[2]];
var va = i(j(Math.abs(ta[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], ta)), wa = h(ta, va), xa = $.raio * ca[0];
var ya = 0; $.ex.forEach(function ($a, ab) { if (Math.abs(g($a, $.regua)) > 0.9) ya = $.tam[ab] * ca[ab]; });
var za = M ? (ya > 0.5 * xa) === (M === "v") : Math.abs(ta[1]) > 0.5;
for (ra = 0; ra < qa.length; ra++) for (sa = 0; sa < 3; sa++) {
ua = Y(qa[ra] * 3 + sa); if (U[ua]) continue;
var Aa = W([T.fn[qa[ra] * 3], T.fn[qa[ra] * 3 + 1], T.fn[qa[ra] * 3 + 2]]); if (!Aa) continue;
var Ba = X(ua, ga);
if (Math.abs(g(Aa, ta)) > 0.7) { var Ca = _(Aa, ha, ia, 0); Z(ua, g(Ba, Ca[0]) + ka, g(Ba, Ca[1]) + la); continue; }
var Da = g(Ba, ta), Ea = xa * Math.abs(Math.atan2(g(Ba, wa), g(Ba, va)));
if (za) Z(ua, Ea + ka, Da + la); else Z(ua, Da + ka, Ea + la);
}
return;
}
if ($.curva && $.regua) {
var Fa = {}, Ga = [], Ha, Ia = M && !L ? ga : Q;
for (ra = 0; ra < qa.length; ra++) {
if (Fa[qa[ra]]) continue; Fa[qa[ra]] = { du: ka, dv: la }; Ga.push(qa[ra]);
for (Ha = 0; Ha < Ga.length; Ha++) {
var Ja = Ga[Ha], Ka = Fa[Ja], La = W([T.fn[Ja * 3], T.fn[Ja * 3 + 1], T.fn[Ja * 3 + 2]]); if (!La) continue;
var Ma = B && [B[Y(Ja * 3) * 3], B[Y(Ja * 3) * 3 + 1], B[Y(Ja * 3) * 3 + 2]], Na = Ma && W(Ma); if (Na && g(Na, La) < 0) La = [-La[0], -La[1], -La[2]];
var Oa = _(La, ha, ia, 0), Pa = [X(Y(Ja * 3), Ia), X(Y(Ja * 3 + 1), Ia), X(Y(Ja * 3 + 2), Ia)];
if (Ka.l) {
if (g(Ka.l[0], Oa[0]) > 0.5 && g(Ka.l[1], Oa[1]) > 0.5) { Ka.du += g(Ka.pm, Ka.l[0]) - g(Ka.pm, Oa[0]); Ka.dv += g(Ka.pm, Ka.l[1]) - g(Ka.pm, Oa[1]); } else { Ka.du = ka; Ka.dv = la; }
}
for (sa = 0; sa < 3; sa++) {
var Qa = Y(Ja * 3 + sa); if (!U[Qa]) Z(Qa, g(Pa[sa], Oa[0]) + Ka.du, g(Pa[sa], Oa[1]) + Ka.dv);
var Ra = T.viz[Ja * 3 + sa]; if (Ra < 0 || Fa[Ra]) continue;
var Sa = Pa[(sa + 1) % 3]; Fa[Ra] = { du: Ka.du, dv: Ka.dv, l: Oa, pm: [(Pa[sa][0] + Sa[0]) / 2, (Pa[sa][1] + Sa[1]) / 2, (Pa[sa][2] + Sa[2]) / 2] }; Ga.push(Ra);
}
}
Ga.length = 0;
}
return;
}
if ($.curva && !M) ja = ga;
for (ra = 0; ra < qa.length; ra++) {
var Ta = ha, Ua = ia, Va = qa[ra];
if (M && !L && $.dobra && T.qTri[Va * 4 + 3] > 0) { var Wa = W([T.qTri[Va * 4], T.qTri[Va * 4 + 1], T.qTri[Va * 4 + 2]]); if (Wa) { Ua = ha; Ta = Wa; } }
for (sa = 0; sa < 3; sa++) {
var Xa = Y(Va * 3 + sa); if (U[Xa]) continue;
var Ya = B ? W([B[Xa * 3], B[Xa * 3 + 1], B[Xa * 3 + 2]]) : null; if (!Ya) Ya = W([T.fn[Va * 3], T.fn[Va * 3 + 1], T.fn[Va * 3 + 2]]) || [0, 1, 0];
var Za = _(Ya, Ta, Ua, ma), _a = X(Xa, ja);
Z(Xa, g(_a, Za[0]) + ka, g(_a, Za[1]) + la);
}
}
});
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
