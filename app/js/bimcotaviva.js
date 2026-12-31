/*RA:c27803c317346a6d9a8d85309330daf9:bd7b0b58265f006a6cbb32a49dbbae1f*/
(function (a) {
"use strict";
var b = 0.05, c = 36, d = 16, e = 13, f = 3, g = 1.25, h = 1e-9;
function i(H) { return Object.prototype.toString.call(H) === "[object Array]"; }
function j(H) { return typeof H === "number" && isFinite(H); }
function k(H, I) { return [H[0] - I[0], H[1] - I[1], H[2] - I[2]]; }
function l(H, I) { return H[0] * I[0] + H[1] * I[1] + H[2] * I[2]; }
function m(H) {
var I = (+H).toFixed(2), J = I.charAt(0) === "-"; if (J) I = I.slice(1);
if (I.slice(0, 2) === "0.") I = I.slice(1);
return (J ? "-" : "") + I;
}
function n(H, I, J, K) {
var L = H[0] * K[0] + H[4] * K[1] + H[8] * K[2] + H[12],
M = H[1] * K[0] + H[5] * K[1] + H[9] * K[2] + H[13],
N = H[2] * K[0] + H[6] * K[1] + H[10] * K[2] + H[14],
O = H[3] * K[0] + H[7] * K[1] + H[11] * K[2] + H[15];
if (!(O > 1e-9)) return { atras: true, x: 0, y: 0 };
var P = N / O;
if (P < -1 || P > 1) return { atras: true, x: 0, y: 0 };
return { atras: false, x: (L / O * 0.5 + 0.5) * I, y: (1 - (M / O * 0.5 + 0.5)) * J };
}
function o(H) { return [H.u, H.v, H.w]; }
function p(H, I, J, K, L, M, N, O) {
var P = o(H), Q = H.meia, R = [H.c[0] + I[0], H.c[1] + I[1], H.c[2] + I[2]], S;
for (S = 0; S < 3; S++) R[S] += J * Q[N] * P[N][S] + K * Q[O] * P[O][S] + L * Q[M] * P[M][S];
return R;
}
function q(H, I, J, K, L) {
var M = o(H)[J], N = [M[0] * K, M[1] * K, M[2] * K];
var O = [H.c[0] + I[0] + N[0] * H.meia[J], H.c[1] + I[1] + N[1] * H.meia[J], H.c[2] + I[2] + N[2] * H.meia[J]];
var P = (L.orto && i(L.dir)) ? [-L.dir[0], -L.dir[1], -L.dir[2]] : k(L.pos, O);
return l(N, P) > h;
}
function r(H, I, J, K) {
var L = H.caixa, M = i(H.desl) ? H.desl : [0, 0, 0], N = I.w, O = I.h;
var P = n(I.vp, N, O, [L.c[0] + M[0], L.c[1] + M[1], L.c[2] + M[2]]);
var Q = null, R;
var S = [], T = true;
for (var U = -1; U <= 1; U += 2) for (var V = -1; V <= 1; V += 2) for (var W = -1; W <= 1; W += 2) {
var X = p(L, M, U, V, W, 2, 0, 1), Y = n(I.vp, N, O, X);
if (Y.atras) T = false; else S.push(Y);
}
if (T && S.length) {
Q = [Infinity, Infinity, -Infinity, -Infinity];
S.forEach(function (wa) { Q[0] = Math.min(Q[0], wa.x); Q[1] = Math.min(Q[1], wa.y); Q[2] = Math.max(Q[2], wa.x); Q[3] = Math.max(Q[3], wa.y); });
}
var Z = [], _ = [], $ = 0;
for (R = 0; R < 3; R++) {
var aa = 2 * L.meia[R];
if (!(aa >= J)) continue;
var ba = (R + 1) % 3, ca = (R + 2) % 3, da = [], ea = [], fa = [], ga = 0;
for (var ha = 0; ha < 4; ha++) {
var ia = (ha & 1) ? 1 : -1, ja = (ha & 2) ? 1 : -1;
var ka = p(L, M, ia, ja, -1, R, ba, ca), la = p(L, M, ia, ja, 1, R, ba, ca);
var ma = q(L, M, ba, ia, I), na = q(L, M, ca, ja, I);
if (ma !== na) ga++;
var oa = n(I.vp, N, O, ka), pa = n(I.vp, N, O, la);
if (oa.atras || pa.atras) continue;
var qa = Math.sqrt((pa.x - oa.x) * (pa.x - oa.x) + (pa.y - oa.y) * (pa.y - oa.y));
if (qa < K) continue;
var ra = [(oa.x + pa.x) / 2, (oa.y + pa.y) / 2], sa = 0;
if (Q) {
var ta = Math.max(0, Math.min(ra[0] - Q[0], Q[2] - ra[0], ra[1] - Q[1], Q[3] - ra[1]));
sa = 1 - Math.min(1, ta / (0.5 * Math.min(Q[2] - Q[0], Q[3] - Q[1]) + 1));
}
var ua = { eixo: R, aresta: ha, A: ka, B: la, pa: oa, pb: pa, len: qa, score: qa * (1 + 0.25 * sa), medida: aa, silhueta: ma !== na };
fa.push(ua); if (ua.silhueta) ea.push(ua);
}
_.push({ eixo: R, medida: aa, sil: ea, todas: fa });
$ += ga;
}
var va = [];
_.forEach(function (wa) {
var xa = $ ? wa.sil : wa.todas;
xa.sort(function (za, Aa) { return (Aa.score - za.score) || (za.aresta - Aa.aresta); });
if (xa.length) Z.push({ eixo: wa.eixo, medida: wa.medida, cands: xa });
var ya = wa.todas.slice().sort(function (za, Aa) { return (Aa.score - za.score) || (za.aresta - Aa.aresta); });
if (ya.length) va.push({ eixo: wa.eixo, medida: wa.medida, cands: ya });
});
Z.sort(function (wa, xa) { return (xa.medida - wa.medida) || (wa.eixo - xa.eixo); });
va.sort(function (wa, xa) { return (xa.medida - wa.medida) || (wa.eixo - xa.eixo); });
return { eixos: Z, extras: va, centro: P };
}
function s(H) { while (H <= -90) H += 180; while (H > 90) H -= 180; return H; }
function t(H, I, J) { return H[0] < I[2] + J && H[2] > I[0] - J && H[1] < I[3] + J && H[3] > I[1] - J; }
function u(H, I, J, K) { return H[0] >= K && H[1] >= K && H[2] <= I - K && H[3] <= J - K; }
function v(H, I, J, K, L, M, N, O) {
var P = O > 0;
var Q = L.w, R = L.h, S = J.pa, T = J.pb;
var U = T.x - S.x, V = T.y - S.y, W = Math.sqrt(U * U + V * V);
var X = -V / W, Y = U / W;
var Z = (S.x + T.x) / 2 - K.x, _ = (S.y + T.y) / 2 - K.y;
if (X * Z + Y * _ < 0) { X = -X; Y = -Y; }
var $ = (i(H.dims) && j(H.dims[J.eixo]) ? m(H.dims[J.eixo]) : m(J.medida));
var aa = $.length * N.fontePx * 0.6 + 8, ba = N.fontePx * 1.25 + 4;
var ca = P ? [0] : [1, 1.9, 2.8], da = [0.5, 0.25, 0.75], ea = [1, -1];
for (var fa = 0; fa < ca.length; fa++) {
var ga = N.folgaPx * ca[fa];
var ha = S.x + X * ga, ia = S.y + Y * ga, ja = T.x + X * ga, ka = T.y + Y * ga;
var la = s(Math.atan2(-(ka - ia), ja - ha) * 180 / Math.PI), ma = la * Math.PI / 180;
var na = Math.sin(ma), oa = Math.cos(ma);
var pa = Math.abs(oa) * aa / 2 + Math.abs(na) * ba / 2, qa = Math.abs(na) * aa / 2 + Math.abs(oa) * ba / 2;
for (var ra = 0; ra < ea.length; ra++) for (var sa = 0; sa < da.length; sa++) {
var ta = da[sa], ua = ha + (ja - ha) * ta, va = ia + (ka - ia) * ta;
var wa = ea[ra] * (ba / 2 + 3);
var xa = ua + (-na) * wa, ya = va + (-oa) * wa;
if (P) { xa = Math.max(pa + 1, Math.min(Q - pa - 1, xa)); ya = Math.max(qa + 1, Math.min(R - qa - 1, ya)); }
var za = [xa - pa, ya - qa, xa + pa, ya + qa];
if (!u(za, Q, R, 1)) continue;
if (ha < 0 || ja < 0 || ha > Q || ja > Q || ia < 0 || ka < 0 || ia > R || ka > R) continue;
var Aa = false;
for (var Ba = 0; Ba < M.length; Ba++) if (t(za, M[Ba], 2)) { Aa = true; break; }
if (Aa && O !== 2) continue;
return { alvo: H.id, eixo: J.eixo, aresta: J.aresta, chave: H.id + ":" + J.eixo, a: [ha, ia], b: [ja, ka],
ea: [S.x, S.y], eb: [T.x, T.y], pa: J.A, pb: J.B, medida: J.medida, txt: $, ang: la, xy: [xa, ya], caixaTexto: za,
comp: J.len };
}
}
return null;
}
function w(H, I) {
if (I == null || !H.length) return H;
var J = null, K;
for (K = 0; K < H.length; K++) if (H[K].aresta === I) J = H[K];
if (!J || J === H[0]) return H;
if (H[0].score <= J.score * g) return [J].concat(H.filter(function (L) { return L !== J; }));
return H;
}
function x(H, I, J) {
J = J || {};
var K = { minM: j(J.minM) ? J.minM : b, minPx: j(J.minPx) ? J.minPx : c,
folgaPx: j(J.folgaPx) ? J.folgaPx : d, fontePx: j(J.fontePx) ? J.fontePx : e,
maxPorAlvo: j(J.maxPorAlvo) ? J.maxPorAlvo : f };
var L = J.anterior || {};
if (!I || !i(I.vp) || I.vp.length !== 16 || !(I.w > 0) || !(I.h > 0) || !i(I.pos)) return [];
var M = (i(H) ? H : []).filter(function (T) { return T && T.caixa && T.caixa.meia && T.id != null; });
M.sort(function (T, U) { return ((U.prioridade || 0) - (T.prioridade || 0)) || (String(T.id) < String(U.id) ? -1 : (String(T.id) > String(U.id) ? 1 : 0)); });
var N = M.map(function (T) { var U = r(T, I, K.minM, K.minPx); U.alvo = T; U.feitos = {}; U.n = 0; return U; });
var O = [], P = [];
function Q(T, U) {
var V = w(U.cands, L[T.alvo.id + ":" + U.eixo]);
for (var W = 0; W < V.length; W++) {
var X = v(T.alvo, U, V[W], T.centro, I, O, K, 0);
if (X) { P.push(X); O.push(X.caixaTexto); T.feitos[U.eixo] = true; T.n++; return true; }
}
return false;
}
N.forEach(function (T) { for (var U = 0; U < T.eixos.length; U++) if (Q(T, T.eixos[U])) break; });
N.forEach(function (T) {
for (var U = 0; U < T.eixos.length && T.n < K.maxPorAlvo; U++) if (!T.feitos[T.eixos[U].eixo]) Q(T, T.eixos[U]);
});
N.forEach(function (T) {
if (T.n) return;
[T.eixos, T.extras].forEach(function (U) {
for (var V = 0; V < U.length && !T.n; V++) {
var W = U[V].cands;
for (var X = 0; X < W.length && !T.n; X++) {
var Y = v(T.alvo, U[V], W[X], T.centro, I, O, K, 1);
if (Y) { P.push(Y); O.push(Y.caixaTexto); T.feitos[U[V].eixo] = true; T.n++; }
}
}
});
});
if (!P.length) {
for (var R = 0; R < N.length && !P.length; R++) {
var S = N[R];
[S.eixos, S.extras].forEach(function (T) {
for (var U = 0; U < T.length && !P.length; U++) {
var V = T[U].cands[0], W = (V.pa.x + V.pb.x) / 2, X = (V.pa.y + V.pb.y) / 2;
if (!(W >= 0 && W <= I.w && X >= 0 && X <= I.h)) continue;
var Y = v(S.alvo, T[U], V, S.centro, I, [], K, 2);
if (Y) P.push(Y);
}
});
}
}
return P;
}
function y(H) { var I = {}; (H || []).forEach(function (J) { I[J.chave] = J.aresta; }); return I; }
var z = {
"0": [[[0.15, 0], [0.85, 0], [1, 0.15], [1, 1.85], [0.85, 2], [0.15, 2], [0, 1.85], [0, 0.15], [0.15, 0]]],
"1": [[[0.15, 1.6], [0.55, 2], [0.55, 0]], [[0.15, 0], [0.95, 0]]],
"2": [[[0, 1.7], [0.2, 2], [0.8, 2], [1, 1.7], [1, 1.3], [0, 0], [1, 0]]],
"3": [[[0, 1.85], [0.15, 2], [0.85, 2], [1, 1.85], [1, 1.15], [0.85, 1], [0.35, 1]], [[0.85, 1], [1, 0.85], [1, 0.15], [0.85, 0], [0.15, 0], [0, 0.15]]],
"4": [[[0.8, 0], [0.8, 2], [0, 0.6], [1, 0.6]]],
"5": [[[1, 2], [0.1, 2], [0, 1.1], [0.7, 1.2], [1, 0.9], [1, 0.2], [0.8, 0], [0.15, 0], [0, 0.2]]],
"6": [[[0.9, 2], [0.3, 2], [0, 1.6], [0, 0.2], [0.2, 0], [0.8, 0], [1, 0.2], [1, 0.8], [0.8, 1], [0, 1]]],
"7": [[[0, 2], [1, 2], [0.35, 0]]],
"8": [[[0.2, 1], [0, 1.15], [0, 1.85], [0.15, 2], [0.85, 2], [1, 1.85], [1, 1.15], [0.8, 1], [0.2, 1], [0, 0.85], [0, 0.15], [0.15, 0], [0.85, 0], [1, 0.15], [1, 0.85], [0.8, 1]]],
"9": [[[0.1, 0], [0.7, 0], [1, 0.4], [1, 1.8], [0.8, 2], [0.2, 2], [0, 1.8], [0, 1.2], [0.2, 1], [1, 1]]],
".": [[[0.4, 0.1], [0.6, 0.1]]],
"-": [[[0.1, 1], [0.9, 1]]],
" ": []
};
var A = 1.5, B = 0.3, C = 2;
function D(H, I) {
I = I || {};
var J = String(H == null ? "" : H), K = i(I.centro) ? I.centro : [0, 0, 0];
var L = j(I.altura) && I.altura > 0 ? I.altura : 0.1, M = L / C;
var N = i(I.cor) ? I.cor : [0.08, 0.08, 0.1], O = i(I.fundo) ? I.fundo : [0.97, 0.96, 0.88];
var P = J.split("").filter(function (ba) { return z[ba] != null; });
if (!P.length) return [];
var Q = (P.length * A - (A - 1)) * M, R = 0.35 * M * 2;
var S = [], T = -Q / 2, U = B * M / 2;
P.forEach(function (ba, ca) {
var da = T + ca * A * M;
z[ba].forEach(function (ea) {
var fa = ea.map(function (oa) { return [da + oa[0] * M, -L / 2 + oa[1] * M]; });
fa.forEach(function (oa) { S.push([[oa[0] - U, oa[1] - U], [oa[0] + U, oa[1] - U], [oa[0] + U, oa[1] + U], [oa[0] - U, oa[1] + U]]); });
for (var ga = 0; ga + 1 < fa.length; ga++) {
var ha = fa[ga], ia = fa[ga + 1], ja = ia[0] - ha[0], ka = ia[1] - ha[1], la = Math.sqrt(ja * ja + ka * ka); if (la < 1e-12) continue;
var ma = -ka / la * U, na = ja / la * U;
S.push([[ha[0] + ma, ha[1] + na], [ia[0] + ma, ia[1] + na], [ia[0] - ma, ia[1] - na], [ha[0] - ma, ha[1] - na]]);
}
});
});
var V = [[-Q / 2 - R, -L / 2 - R], [Q / 2 + R, -L / 2 - R], [Q / 2 + R, L / 2 + R], [-Q / 2 - R, L / 2 + R]];
var W = { fundo: { cor: O, pos: [], nor: [], idx: [] }, traco: { cor: N, pos: [], nor: [], idx: [] } };
var X = L * 0.012;
function Y(ba, ca, da, ea) {
var fa = 0, ga;
for (ga = 0; ga < 4; ga++) { var ha = ca[ga], ia = ca[(ga + 1) % 4]; fa += ha[0] * ia[1] - ia[0] * ha[1]; }
var ja = fa < 0 ? [ca[0], ca[3], ca[2], ca[1]] : ca, ka = ba.pos.length / 3;
for (ga = 0; ga < 4; ga++) {
ba.pos.push(K[0] + da.r[0] * ja[ga][0] + da.n[0] * ea, K[1] + ja[ga][1] + da.n[1] * ea, K[2] + da.r[2] * ja[ga][0] + da.n[2] * ea);
ba.nor.push(da.n[0], da.n[1], da.n[2]);
}
ba.idx.push(ka, ka + 1, ka + 2, ka, ka + 2, ka + 3);
}
for (var Z = 0; Z < 4; Z++) {
var _ = Z * Math.PI / 2, $ = [Math.round(Math.cos(_)), 0, Math.round(Math.sin(_))];
var aa = { n: $, r: [$[2], 0, -$[0]] };
Y(W.fundo, V, aa, 0);
S.forEach(function (ba) { Y(W.traco, ba, aa, X); });
}
return [W.fundo, W.traco].map(function (ba, ca) {
return { cor: [ba.cor[0], ba.cor[1], ba.cor[2], 1], pos: new Float32Array(ba.pos), nor: new Float32Array(ba.nor), idx: new Uint32Array(ba.idx), umaFace: true, papel: ca ? "traco" : "fundo" };
});
}
function E(H) { return !!H && (H.isSprite === true || H.name === "cotas-vivas" || (H.userData && H.userData.ui === true)); }
function F(H, I) {
var J = [];
(I || []).forEach(function (K) { if (K && K.visible !== false) { J.push([K, K.visible]); K.visible = false; } });
(function K(L) {
if (!L) return;
if (E(L)) { if (L.visible !== false) { J.push([L, L.visible]); L.visible = false; } return; }
var M = L.children || [];
for (var N = 0; N < M.length; N++) K(M[N]);
})(H);
return function () { for (var K = J.length - 1; K >= 0; K--) J[K][0].visible = J[K][1]; J = []; };
}
var G = { ocultarUI: F, ehInterface: E, escolher: x, memoria: y, fmtM: m, numeroPecas: D, projetar: n, normalizaAng: s,
MIN_M: b, MIN_PX: c, FOLGA_PX: d, HISTERESE: g };
a.BimCotaViva = G;
if (typeof module !== "undefined" && module.exports) module.exports = G;
})(typeof window !== "undefined" ? window : this);
