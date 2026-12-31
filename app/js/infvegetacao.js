/*RA:cee025fddbde647739129b57dc1d29bc:abee082c1b07c1b06948512c3aad0bce*/
(function (a) {
"use strict";
var b = 1;
var c = 64;
function d(M) { return typeof M === "number" && isFinite(M); }
function e(M, N) { if (M == null || M === "") return N; var O = Number(String(M).replace(",", ".")); return isFinite(O) ? O : N; }
function f(M, N, O) { return M < N ? N : (M > O ? O : M); }
function g(M) { return Array.isArray(M) ? M : []; }
function h() { return a.IcarGeo || (typeof require === "function" ? (function () { try { return require("./icargeo.js"); } catch (M) { return null; } })() : null); }
function i(M) { M = Math.imul(M ^ (M >>> 16), 2246822519) >>> 0; M = Math.imul(M ^ (M >>> 13), 3266489917) >>> 0; return (M ^ (M >>> 16)) >>> 0; }
function j(M, N, O) { return i((Math.imul(M | 0, 73856093) ^ Math.imul(N | 0, 19349663) ^ Math.imul(O | 0, 83492791) ^ 0x9e3779b9) >>> 0); }
function k(M) { return function () { M = (M + 0x6D2B79F5) | 0; var N = Math.imul(M ^ (M >>> 15), 1 | M); N = (N + Math.imul(N ^ (N >>> 7), 61 | N)) ^ N; return ((N ^ (N >>> 14)) >>> 0) / 4294967296; }; }
function l(M, N, O) {
var P = Math.floor(N), Q = Math.floor(O), R = N - P, S = O - Q;
function T(U, V) { return j(M, U, V) / 4294967296; }
R = R * R * (3 - 2 * R); S = S * S * (3 - 2 * S);
return T(P, Q) * (1 - R) * (1 - S) + T(P + 1, Q) * R * (1 - S) + T(P, Q + 1) * (1 - R) * S + T(P + 1, Q + 1) * R * S;
}
var m = {
baixa: { id: "baixa", nome: "Baixa", dFull: 14, dLeve: 55, dMedio: 280, maxFull: 24, maxLeve: 260, maxMedio: 2500, sombra: false, densidadeEsc: 0.6 },
media: { id: "media", nome: "Média", dFull: 24, dLeve: 85, dMedio: 520, maxFull: 70, maxLeve: 700, maxMedio: 9000, sombra: true, densidadeEsc: 0.85 },
alta: { id: "alta", nome: "Alta", dFull: 38, dLeve: 130, dMedio: 850, maxFull: 160, maxLeve: 1300, maxMedio: 22000, sombra: true, densidadeEsc: 1.0 }
};
Object.keys(m).forEach(function (M) { var N = m[M]; N.dPerto = N.dLeve; N.maxPerto = N.maxFull + N.maxLeve; });
function n(M) { return m[M] || m.media; }
function o(M, N) { return N < M.dFull ? 0 : (N < M.dLeve ? 1 : (N < M.dMedio ? 2 : 3)); }
var p = [
{ id: "pequi", nome: "Pequi", h: [5.5, 10.5], rn: 0.433 },
{ id: "ipe", nome: "Ipê-amarelo", h: [7.0, 13.0], rn: 0.508 },
{ id: "jatoba", nome: "Jatobá", h: [13.0, 21.0], rn: 0.483 },
{ id: "galeria", nome: "Mata de galeria", h: [14.0, 24.0], rn: 0.300 },
{ id: "eucalipto", nome: "Eucalipto (talhão)", h: [20.0, 29.0], rn: 0.102 },
{ id: "cerrado", nome: "Árvore baixa de cerrado", h: [2.6, 5.4], rn: 0.467 }
];
var q = [
{ id: "cerrado", nome: "Cerrado", mult: 0.50, piso: 0.10, alt: 1.00, pesos: [0.26, 0.15, 0.05, 0.00, 0.00, 0.54] },
{ id: "mata", nome: "Mata seca", mult: 1.00, piso: 0.30, alt: 1.00, pesos: [0.07, 0.22, 0.40, 0.27, 0.00, 0.04] },
{ id: "ciliar", nome: "Mata ciliar", mult: 1.30, piso: 0.90, alt: 1.14, pesos: [0.00, 0.12, 0.22, 0.66, 0.00, 0.00] },
{ id: "talhao", nome: "Talhão de eucalipto", mult: 1.00, piso: 1.00, alt: 1.00, pesos: [0, 0, 0, 0, 1, 0] }
];
var r = 0.55;
var s = 38;
function t(M, N) { var O = q[N].pesos, P = 0, Q; for (Q = 0; Q < O.length; Q++) { P += O[Q]; if (M < P) return Q; } for (Q = O.length - 1; Q >= 0; Q--) if (O[Q] > 0) return Q; return 0; }
function u(M, N, O) {
var P = false, Q, R;
for (Q = 0, R = M.length - 1; Q < M.length; R = Q++) if (((M[Q][1] > O) !== (M[R][1] > O)) && (N < (M[R][0] - M[Q][0]) * (O - M[Q][1]) / (M[R][1] - M[Q][1]) + M[Q][0])) P = !P;
return P;
}
function v(M, N, O, P) {
var Q = P[0] - O[0], R = P[1] - O[1], S = Q * Q + R * R, T = S > 0 ? f(((M - O[0]) * Q + (N - O[1]) * R) / S, 0, 1) : 0, U = O[0] + T * Q, V = O[1] + T * R;
return Math.sqrt((M - U) * (M - U) + (N - V) * (N - V));
}
function w(M, N, O) { var P = Infinity, Q; for (Q = 0; Q < M.length; Q++) { var R = v(N, O, M[Q], M[(Q + 1) % M.length]); if (R < P) P = R; } return P; }
function x(M) { return g(M).map(function (N) { return Array.isArray(N) ? [e(N[0], 0), e(N[1], 0)] : [e(N && N.x, 0), e(N && (N.y != null ? N.y : N.z), 0)]; }); }
function y(M, N) { var O = Infinity, P = -Infinity, Q = Infinity, R = -Infinity, S; for (S = 0; S < M.length; S++) { if (M[S][0] < O) O = M[S][0]; if (M[S][0] > P) P = M[S][0]; if (M[S][1] < Q) Q = M[S][1]; if (M[S][1] > R) R = M[S][1]; } return { x0: O - N, x1: P + N, y0: Q - N, y1: R + N }; }
var z = 32;
function A(M) {
var N = {}, O;
function P(Q, R) { (N[Q] || (N[Q] = [])).push(R); }
M.forEach(function (Q, R) {
var S = Q.cx, T, U;
for (T = Math.floor(S.x0 / z); T <= Math.floor(S.x1 / z); T++) for (U = Math.floor(S.y0 / z); U <= Math.floor(S.y1 / z); U++) P(T + "," + U, R);
});
return { H: N, formas: M, perto: function (Q, R) { return N[Math.floor(Q / z) + "," + Math.floor(R / z)] || []; } };
}
function B(M) {
M = M || {};
var N = [];
g(M.poligonos).forEach(function (Q) { var R = x(Q && Q.pts ? Q.pts : Q); if (R.length >= 3) N.push({ t: "p", P: R, folga: e(Q && Q.folga, 1.2), cx: y(R, e(Q && Q.folga, 1.2) + 1), rot: (Q && Q.rot) || "" }); });
g(M.linhas).forEach(function (Q) { var R = x(Q && Q.pts); if (R.length >= 2) { var S = e(Q.larg, 6) / 2 + e(Q.folga, 1.2); N.push({ t: "l", P: R, raio: S, cx: y(R, S + 1), rot: Q.rot || "" }); } });
var O = A(N);
function P(Q, R, S) {
var T = O.perto(Q, R), U, V = S || 0;
for (U = 0; U < T.length; U++) {
var W = N[T[U]], X = W.cx;
if (Q < X.x0 - V || Q > X.x1 + V || R < X.y0 - V || R > X.y1 + V) continue;
if (W.t === "p") { if (u(W.P, Q, R) || w(W.P, Q, R) < W.folga + V) return W.rot || "poligono"; }
else { var Y = Infinity, Z; for (Z = 0; Z + 1 < W.P.length; Z++) { var _ = v(Q, R, W.P[Z], W.P[Z + 1]); if (_ < Y) Y = _; } if (Y < W.raio + V) return W.rot || "linha"; }
}
return "";
}
return { barra: P, n: N.length };
}
function C(M) {
if (typeof atob === "function") { var N = atob(M), O = new Uint8Array(N.length), P; for (P = 0; P < N.length; P++) O[P] = N.charCodeAt(P); return O; }
var Q = Buffer.from(M, "base64"); return new Uint8Array(Q.buffer, Q.byteOffset, Q.length);
}
function D(M, N) {
var O = h(); if (!M || !M.b64 || !(M.nc > 0) || !(M.nl > 0) || !O || !N) return null;
var P = C(M.b64), Q = M.nc * M.nl; if (P.length < Math.ceil(Q / 4)) return null;
var R = 0, S = 0, T;
for (T = 0; T < Q; T++) { var U = (P[T >> 2] >> ((T & 3) * 2)) & 3; if (U === 1) R++; else if (U === 2) S++; }
function V(W, X) {
var Y = O.deMotor(N, W, X), Z = Math.floor((Y.lon - M.oeste) / M.dLon), _ = Math.floor((M.norte - Y.lat) / M.dLat);
if (Z < 0 || _ < 0 || Z >= M.nc || _ >= M.nl) return 0;
var $ = _ * M.nc + Z; return (P[$ >> 2] >> (($ & 3) * 2)) & 3;
}
return { classe: V, nArvore: R, nConstruido: S, nl: M.nl, nc: M.nc, pixelM: Math.round(M.dLon * 111320 * Math.cos(M.norte * Math.PI / 180) * 10) / 10 };
}
function E(M) {
M = M || {};
var N = (M.semente | 0) || 20261206, O = f(e(M.densidade, 140), 5, 900), P = f(e(M.densidade50, 0), 0, 1), Q = f(e(M.alturaMedia, 12), 3, 40),
R = f(e(M.variacao, 0.35), 0, 0.8), S = f(e(M.tamanho, 1), 0.4, 2.5), T = typeof M.cota === "function" ? M.cota : null, U = typeof M.mascara === "function" ? M.mascara : null;
var V = Q / 12;
var W = M.area && d(M.area.xmin) ? M.area : null;
var X = g(M.marcar).map(x).filter(function (za) { return za.length >= 3; }), Y = g(M.desmarcar).map(x).filter(function (za) { return za.length >= 3; });
var Z = X.map(function (za) { return y(za, 0); }), _ = Y.map(function (za) { return y(za, 0); });
var $ = M.agua || {}, aa = M.excluir || {};
var ba = g($.linhas).map(function (za) { return { pts: x(za && za.pts), larg: e(za && za.larg, 3), plantar: !!(za && za.plantar) }; }).filter(function (za) { return za.pts.length >= 2; });
var ca = g($.poligonos).map(function (za) { return x(za && za.pts ? za.pts : za); }).filter(function (za) { return za.length >= 3; });
var da = B({
poligonos: g(aa.poligonos).concat(ca.map(function (za) { return { pts: za, folga: 2.6, rot: "água" }; })),
linhas: g(aa.linhas).concat(ba.map(function (za) { return { pts: za.pts, larg: za.larg, folga: 2.6, rot: "água" }; }))
});
var ea = [];
ba.forEach(function (za) { ea.push({ t: "l", P: za.pts, larg: za.larg, plantar: za.plantar, cx: y(za.pts, s + za.larg) }); });
ca.forEach(function (za) { ea.push({ t: "p", P: za, plantar: false, cx: y(za, s + 2) }); });
var fa = A(ea);
function ga(za, Aa, Ba) {
var Ca = fa.perto(za, Aa), Da = Infinity, Ea;
for (Ea = 0; Ea < Ca.length; Ea++) {
var Fa = ea[Ca[Ea]], Ga = Fa.cx; if (Ba && !Fa.plantar) continue;
if (za < Ga.x0 || za > Ga.x1 || Aa < Ga.y0 || Aa > Ga.y1) continue;
var Ha;
if (Fa.t === "p") Ha = u(Fa.P, za, Aa) ? 0 : w(Fa.P, za, Aa);
else { Ha = Infinity; var Ia; for (Ia = 0; Ia + 1 < Fa.P.length; Ia++) { var Ja = v(za, Aa, Fa.P[Ia], Fa.P[Ia + 1]); if (Ja < Ha) Ha = Ja; } Ha = Math.max(0, Ha - Fa.larg / 2); }
if (Ha < Da) Da = Ha;
}
return Da;
}
var ha = g(M.talhoes).map(x).filter(function (za) { return za.length >= 3; }).map(function (za) {
var Aa = Math.atan2(za[1][1] - za[0][1], za[1][0] - za[0][0]); return { P: za, cx: y(za, 0), c: Math.cos(Aa), s: Math.sin(Aa), o: za[0] };
});
var ia = ha.map(function (za) { return za.P; }), ja = ha.map(function (za) { return za.cx; });
var ka = 4.6, la = 3.4;
var ma = 0.78, na = Math.sqrt(10000 / (O / ma)), oa = Math.max(1, Math.round(c / na)), pa = c / oa;
function qa(za, Aa, Ba, Ca) { var Da; for (Da = 0; Da < za.length; Da++) { var Ea = Aa[Da]; if (Ba >= Ea.x0 && Ba <= Ea.x1 && Ca >= Ea.y0 && Ca <= Ea.y1 && u(za[Da], Ba, Ca)) return true; } return false; }
function ra(za, Aa) {
if (qa(Y, _, za, Aa)) return { rel: 0, fonte: "desmarcada" };
if (qa(X, Z, za, Aa)) return { rel: 1, fonte: "marcada" };
var Ba = U ? U(za, Aa) : 0;
if (Ba === 1) return { rel: 1, fonte: "worldcover" };
if (Ba === 2 && P > 0) return { rel: P, fonte: "construida" };
if (ea.length && ga(za, Aa, true) < 22) return { rel: 0.78, fonte: "ciliar-desenhada" };
return { rel: 0, fonte: "" };
}
function sa(za, Aa) {
if (ea.length && ga(za, Aa, false) < s) return 2;
return l(N + 7, za / 260, Aa / 260) > 0.55 ? 1 : 0;
}
function ta(za, Aa, Ba) {
var Ca = ra(za, Aa);
if (Ca.rel <= 0) return { ok: false, motivo: Ca.fonte === "desmarcada" ? "desmarcada" : "fora da mata" };
if (W && (za < W.xmin || za > W.xmax || Aa < W.ymin || Aa > W.ymax)) return { ok: false, motivo: "fora da área" };
var Da = da.barra(za, Aa, Ba || 0); if (Da) return { ok: false, motivo: Da };
return { ok: true, motivo: Ca.fonte };
}
function ua(za, Aa, Ba, Ca, Da, Ea, Fa, Ga, Ha, Ia) { za.x.push(Aa); za.y.push(Ba); za.z.push(Ca); za.h.push(Da); za.r.push(Ea); za.esp.push(Fa); za.tom.push(Ga); za.yaw.push(Ha); za.cls.push(Ia); za.n++; }
function va(za, Aa, Ba) { return f(za * (p[Aa].rn + 0.05) * (0.92 + 0.16 * Ba) * S, 0.8, 16); }
function wa(za, Aa) {
var Ba = { ci: za, cj: Aa, n: 0, x: [], y: [], z: [], h: [], r: [], esp: [], tom: [], yaw: [], cls: [] };
if (!T) return Ba;
var Ca = k(j(N, za, Aa)), Da = za * c, Ea = Aa * c, Fa, Ga;
if (W && (Da > W.xmax || Da + c < W.xmin || Ea > W.ymax || Ea + c < W.ymin)) return Ba;
for (Fa = 0; Fa < oa; Fa++) for (Ga = 0; Ga < oa; Ga++) {
var Ha = Ca(), Ia = Ca(), Ja = Ca(), Ka = Ca(), La = Ca(), Ma = Ca(), Na = Ca();
var Oa = Da + (Fa + 0.5 + (Ha - 0.5) * 0.9) * pa, Pa = Ea + (Ga + 0.5 + (Ia - 0.5) * 0.9) * pa;
var Qa = ra(Oa, Pa); if (Qa.rel <= 0) continue;
if (ha.length && qa(ia, ja, Oa, Pa)) continue;
var Ra = sa(Oa, Pa), Sa = q[Ra];
var Ta = f(0.30 + 1.15 * l(N, Oa / 38, Pa / 38), Sa.piso, 1);
if (Ja > Math.min(1, Qa.rel * Sa.mult * Ta)) continue;
if (W && (Oa < W.xmin || Oa > W.xmax || Pa < W.ymin || Pa > W.ymax)) continue;
var Ua = t(Ka, Ra), Va = p[Ua], Wa = V * Sa.alt * (Va.h[0] + (Va.h[1] - Va.h[0]) * La) * (1 + (Ma - 0.5) * 2 * R * 0.5), Xa = va(Wa, Ua, Na);
if (da.barra(Oa, Pa, Xa * 0.6)) continue;
var Ya = T(Oa, Pa); if (!d(Ya)) continue;
ua(Ba, Oa, Pa, Ya, Wa, Xa, Ua, Ma, Na * 6.2832, Ra);
}
if (ea.length) {
var Za = k(j(N + 101, za, Aa));
for (Fa = 0; Fa < oa; Fa++) for (Ga = 0; Ga < oa; Ga++) {
var _a = Za(), $a = Za(), ab = Za(), bb = Za(), cb = Za(), db = Za(), eb = Za();
var fb = Da + (Fa + 1 + (_a - 0.5) * 0.9) * pa, gb = Ea + (Ga + 1 + ($a - 0.5) * 0.9) * pa;
if (sa(fb, gb) !== 2) continue;
var hb = ra(fb, gb); if (hb.rel <= 0 || (ha.length && qa(ia, ja, fb, gb))) continue;
var ib = q[2], jb = f(0.30 + 1.15 * l(N, fb / 38, gb / 38), ib.piso, 1);
if (ab > r * Math.min(1, hb.rel * ib.mult * jb)) continue;
if (W && (fb < W.xmin || fb > W.xmax || gb < W.ymin || gb > W.ymax)) continue;
var kb = t(bb, 2), lb = p[kb], mb = V * 0.72 * (lb.h[0] + (lb.h[1] - lb.h[0]) * cb) * (1 + (db - 0.5) * 2 * R * 0.5), nb = va(mb, kb, eb);
if (da.barra(fb, gb, nb * 0.6)) continue;
var ob = T(fb, gb); if (!d(ob)) continue;
ua(Ba, fb, gb, ob, mb, nb, kb, db, eb * 6.2832, 2);
}
}
ha.forEach(function (pb, qb) {
var rb = pb.cx, sb = Math.max(rb.x0, Da), tb = Math.min(rb.x1, Da + c), ub = Math.max(rb.y0, Ea), vb = Math.min(rb.y1, Ea + c); if (sb >= tb || ub >= vb) return;
var wb = Infinity, xb = -Infinity, yb = Infinity, zb = -Infinity;
[[sb, ub], [tb, ub], [sb, vb], [tb, vb]].forEach(function (Ob) { var Pb = Ob[0] - pb.o[0], Qb = Ob[1] - pb.o[1], Rb = (Pb * pb.c + Qb * pb.s) / ka, Sb = (-Pb * pb.s + Qb * pb.c) / la; if (Rb < wb) wb = Rb; if (Rb > xb) xb = Rb; if (Sb < yb) yb = Sb; if (Sb > zb) zb = Sb; });
var Ab, Bb;
for (Ab = Math.floor(wb) - 1; Ab <= Math.ceil(xb) + 1; Ab++) for (Bb = Math.floor(yb) - 1; Bb <= Math.ceil(zb) + 1; Bb++) {
var Cb = j(N + 31 + qb, Ab, Bb), Db = (Cb & 1023) / 1023, Eb = ((Cb >>> 10) & 1023) / 1023, Fb = ((Cb >>> 20) & 1023) / 1023;
var Gb = Ab * ka + (Db - 0.5) * 0.5, Hb = Bb * la + (Eb - 0.5) * 0.4, Ib = pb.o[0] + Gb * pb.c - Hb * pb.s, Jb = pb.o[1] + Gb * pb.s + Hb * pb.c;
if (Ib < Da || Ib >= Da + c || Jb < Ea || Jb >= Ea + c) continue;
if (Fb < 0.04 || !u(pb.P, Ib, Jb) || w(pb.P, Ib, Jb) < 2.2) continue;
if (qa(Y, _, Ib, Jb)) continue;
if (W && (Ib < W.xmin || Ib > W.xmax || Jb < W.ymin || Jb > W.ymax)) continue;
var Kb = p[4], Lb = V * (Kb.h[0] + (Kb.h[1] - Kb.h[0]) * (0.35 + 0.3 * Db)) * (0.97 + 0.06 * Eb), Mb = va(Lb, 4, Fb);
if (da.barra(Ib, Jb, Mb * 0.6)) continue;
var Nb = T(Ib, Jb); if (!d(Nb)) continue;
ua(Ba, Ib, Jb, Nb, Lb, Mb, 4, Eb, Db * 6.2832, 3);
}
});
return Ba;
}
function xa(za, Aa, Ba) {
var Ca = [], Da = Math.floor((za - Ba) / c), Ea = Math.floor((za + Ba) / c), Fa = Math.floor((Aa - Ba) / c), Ga = Math.floor((Aa + Ba) / c), Ha, Ia;
for (Ha = Da; Ha <= Ea; Ha++) for (Ia = Fa; Ia <= Ga; Ia++) {
var Ja = f(za, Ha * c, (Ha + 1) * c), Ka = f(Aa, Ia * c, (Ia + 1) * c); if ((Ja - za) * (Ja - za) + (Ka - Aa) * (Ka - Aa) <= Ba * Ba) Ca.push([Ha, Ia]);
}
return Ca;
}
function ya(za, Aa) {
var Ba = za || W; if (!Ba) return [];
var Ca = [], Da, Ea, Fa, Ga;
for (Da = Math.floor(Ba.xmin / c); Da <= Math.floor(Ba.xmax / c); Da++) for (Ea = Math.floor(Ba.ymin / c); Ea <= Math.floor(Ba.ymax / c); Ea++) {
Fa = wa(Da, Ea);
for (Ga = 0; Ga < Fa.n; Ga++) { Ca.push({ x: Fa.x[Ga], y: Fa.y[Ga], z: Fa.z[Ga], h: Fa.h[Ga], r: Fa.r[Ga], esp: Fa.esp[Ga], tom: Fa.tom[Ga], yaw: Fa.yaw[Ga], cls: Fa.cls[Ga] }); if (Aa && Ca.length >= Aa) return Ca; }
}
return Ca;
}
return { celula: wa, celulasEm: xa, tudo: ya, ondeNasce: ta, fonteDe: ra, classeDe: sa, dAgua: ga, passo: pa, CEL: c, semente: N, densidade: O, nExcluidas: da.n, nAgua: ea.length, nTalhoes: ha.length,
config: { densidade: O, densidade50: P, alturaMedia: Q, variacao: R, tamanho: S, semente: N } };
}
var F = { motorway: 14, trunk: 12, primary: 10, secondary: 8.5, tertiary: 7.5, unclassified: 6, residential: 6.5, living_street: 5, service: 4, track: 3.5, path: 1.5, footway: 1.5, cycleway: 2, pedestrian: 4, steps: 1.5 };
var G = { river: 8, canal: 5, stream: 2, brook: 2, drain: 1.5, ditch: 1.5 };
function H(M) {
var N = e(String(M.width || "").replace(/[^0-9.,]/g, ""), 0); if (N > 0) return N;
var O = G[M.waterway], P = String(M.name || "");
if ((M.waterway === "stream" || M.waterway === "brook") && /^\s*rio(\s|$)/i.test(P)) return G.river;
if ((M.waterway === "stream" || M.waterway === "brook") && /^\s*ribeir[aã]o(\s|$)/i.test(P)) return 4;
return O;
}
var I = { river: "rio", canal: "canal", stream: "córrego", brook: "córrego", drain: "dreno", ditch: "vala" };
function J(M, N) {
var O = h(), P = { poligonos: [], linhas: [], matas: [], lagos: [], rios: [], riosPoligonos: [], talhoes: [], nPredios: 0, nVias: 0, nAgua: 0, nMatas: 0, nRios: 0, nTalhoes: 0 };
if (!O || !N || !M) return P;
g(M.elementos).forEach(function (Q) {
var R = (Q && Q.tags) || {}, S = g(Q && Q.g); if (S.length < 2) return;
var T = S.map(function (X) { var Y = O.paraMotor(N, +X[0], +X[1]); return [Y.x, Y.y]; });
var U = S.length >= 4 && S[0][0] === S[S.length - 1][0] && S[0][1] === S[S.length - 1][1], V = U ? T.slice(0, -1) : T;
if (R.natural === "wood" || R.landuse === "forest") {
if (U) {
P.matas.push(V); P.nMatas++;
if (/eucalyp/i.test(String(R.species || "") + " " + String(R.genus || "") + " " + String(R["species:en"] || "") + " " + String(R.plant || ""))) { P.talhoes.push(V); P.nTalhoes++; }
}
return;
}
if (R.building) { if (U) { P.poligonos.push({ pts: V, folga: 1.8, rot: "edificação" }); P.nPredios++; } return; }
if (R.natural === "water" || R.waterway === "riverbank" || R.landuse === "reservoir" || R.landuse === "basin") {
if (U) {
P.poligonos.push({ pts: V, folga: 2, rot: "água" }); P.nAgua++;
if (R.waterway === "riverbank" || R.water === "river" || R.water === "stream" || R.water === "canal") P.riosPoligonos.push(V); else P.lagos.push(V);
}
return;
}
if (R.waterway && G[R.waterway]) {
var W = H(R);
P.linhas.push({ pts: T, larg: W, folga: 1.5, rot: "água" }); P.rios.push({ pts: T, larg: W, tipo: I[R.waterway] || "curso", nome: R.name || "", larguraDaTag: !!R.width, osm: true }); P.nAgua++; P.nRios++; return;
}
if (R.highway && R.highway !== "proposed") { P.linhas.push({ pts: T, larg: e(String(R.width || "").replace(/[^0-9.,]/g, ""), F[R.highway] || 5), folga: 1.2, rot: "via" }); P.nVias++; }
});
return P;
}
function K(M) {
M = M || {}; var N = [];
if (M.nArvoreHa > 0) N.push(M.nArvoreHa.toFixed(1).replace(".", ",") + " ha de copa na WorldCover");
if (M.nMatasOsm) N.push(M.nMatasOsm + " mata(s) do mapa");
if (M.nMarcadas) N.push(M.nMarcadas + " marcada(s) por você");
if (M.nExcluidas) N.push(M.nExcluidas + " forma(s) barrando (via, lote, edificação, água)");
return N.length ? "Vegetação 3D nasce em: " + N.join("; ") : "Vegetação 3D: não há mata marcada nesta área (sem WorldCover, sem mata do mapa e sem marcação sua).";
}
var L = { VERSAO: b, CEL: c, PERFIS: m, ESPECIES: p, perfil: n, lod: o, novo: E, mascaraDeRaster: D, montarExclusao: B, exclusaoDeOsm: J, largDeAgua: H, resumo: K, CLASSES: q, FAIXA_CILIAR: s, LARG_AGUA: G, rng: k, semente3: j, dentroPoli: u };
a.InfVegetacao = L;
if (typeof module !== "undefined" && module.exports) module.exports = L;
})(typeof window !== "undefined" ? window : this);
