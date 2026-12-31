/*RA:3e3714fc80a304d7b357bd20fbffa44a:95e22e7f253cace21df57fd2ad1c54f7*/
(function (a) {
"use strict";
var b = 0.716;
var c = 2.5;
var d = 3.58;
var e = 0.5;
function f(K) { return Math.round(K * 10000) / 10000; }
function g(K, L) { return isFinite(+K) ? +K : L; }
function h(K, L) { if (a[K]) return a[K]; if (typeof require === "function") { try { return require(L); } catch (M) {} } return null; }
function i(K) { return String(K).replace(/<[^>]*>/g, "").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#160;/g, " ").replace(/&amp;/g, "&"); }
function j(K, L, M) { var N = h("SvgPdf", "./svgpdf.js"); return N && N.largura ? N.largura(K, L, !!M) : K.length * L * 0.56; }
function k(K, L) { var M = new RegExp("(?:^|\\s)" + L + '="([^"]*)"').exec(K); return M ? M[1] : null; }
function l(K) { return " " + (k(K, "class") || "") + " "; }
function m(K, L) { return [K[0] * L[0] + K[2] * L[1], K[1] * L[0] + K[3] * L[1], K[0] * L[2] + K[2] * L[3], K[1] * L[2] + K[3] * L[3], K[0] * L[4] + K[2] * L[5] + K[4], K[1] * L[4] + K[3] * L[5] + K[5]]; }
function n(K) {
var L = [1, 0, 0, 1, 0, 0];
String(K || "").replace(/(translate|rotate|scale|matrix)\(([^)]*)\)/g, function (M, N, O) {
var P = O.split(/[\s,]+/).filter(function (R) { return R !== ""; }).map(Number), Q;
if (N === "translate") L = m(L, [1, 0, 0, 1, P[0], P[1] || 0]);
else if (N === "scale") L = m(L, [P[0], 0, 0, P.length > 1 ? P[1] : P[0], 0, 0]);
else if (N === "matrix") L = m(L, P);
else { Q = P[0] * Math.PI / 180; if (P.length > 2) L = m(L, [1, 0, 0, 1, P[1], P[2]]); L = m(L, [Math.cos(Q), Math.sin(Q), -Math.sin(Q), Math.cos(Q), 0, 0]); if (P.length > 2) L = m(L, [1, 0, 0, 1, -P[1], -P[2]]); }
return "";
});
return L;
}
function o(K) {
var L = /<(\/?)([a-zA-Z]+)\b([^>]*?)(\/?)>/g, M, N = [], O = [[1, 0, 0, 1, 0, 0]], P = [], Q = [], R = 0;
K = String(K || "");
while ((M = L.exec(K))) {
var S = M[2], T = M[3], U = O[O.length - 1];
if (S === "defs" || S === "pattern") { if (M[1]) R--; else if (!M[4]) R++; continue; }
if (R > 0) continue;
if (S === "g") {
if (M[1]) { N.pop(); O.pop(); }
else if (!M[4]) { N.push({ cls: l(T), at: T, ini: M.index, corpo: L.lastIndex }); O.push(m(U, n(k(T, "transform")))); }
continue;
}
if (M[1]) continue;
if (S === "text") {
var V = K.indexOf("</text>", L.lastIndex); if (V < 0) break;
var W = i(K.slice(L.lastIndex, V)); V += 7;
var X = m(U, n(k(T, "transform"))), Y = g(k(T, "font-size"), 0), Z = Math.sqrt(X[2] * X[2] + X[3] * X[3]), _ = Math.sqrt(X[0] * X[0] + X[1] * X[1]) || 1;
var $ = g(k(T, "x"), 0), aa = g(k(T, "y"), 0), ba = l(T), ca = /bold|700/.test(k(T, "font-weight") || "") || /d2-(tit|marca|ident)-tx|d2-amb-nome/.test(ba);
var da = j(W, Y, ca), ea = k(T, "text-anchor") || "start", fa = k(T, "dominant-baseline") === "central" ? Y * b / 2 : 0;
var ga = $ + (ea === "middle" ? 0 : ea === "end" ? -da / 2 : da / 2), ha = aa + fa - Y * b / 2;
if (W.trim() && Y > 0) P.push({ ini: M.index, corpo: L.lastIndex, fim: V, at: T, s: W, cls: ba, pais: N.slice(), h: Y * Z, neg: ca, fs: Y, ey: Z,
cx: X[0] * ga + X[2] * ha + X[4], cy: X[1] * ga + X[3] * ha + X[5], ux: X[0] / _, uy: X[1] / _, a: da * _ / 2, b: Y * b * Z / 2, pai: U });
L.lastIndex = V; continue;
}
if (/ (d2-marca-circ|d2-esq-c) /.test(l(T))) {
var ia = / d2-marca-circ /.test(l(T)) ? 1.75 : 0.9, ja = g(k(T, "r"), 0), ka = S === "circle" ? { cx: g(k(T, "cx"), 0), cy: g(k(T, "cy"), 0), a: ja * ia, b: ja * ia }
: { cx: g(k(T, "x"), 0) + g(k(T, "width"), 0) / 2, cy: g(k(T, "y"), 0) + g(k(T, "height"), 0) / 2, a: g(k(T, "width"), 0) / 2, b: g(k(T, "height"), 0) / 2 };
ka.ux = 1; ka.uy = 0; ka.balao = true; ka.grupo = N.length ? N[N.length - 1].ini : -1;
if (U[0] === 1 && U[1] === 0) { ka.cx += U[4]; ka.cy += U[5]; Q.push(ka); }
}
}
return { textos: P, simbolos: Q };
}
function p(K, L, M) {
var N = L.cx - K.cx, O = L.cy - K.cy, P = [[K.ux, K.uy], [-K.uy, K.ux], [L.ux, L.uy], [-L.uy, L.ux]], Q, R, S, T;
for (Q = 0; Q < 4; Q++) {
R = P[Q];
S = K.a * Math.abs(K.ux * R[0] + K.uy * R[1]) + K.b * Math.abs(-K.uy * R[0] + K.ux * R[1]);
T = L.a * Math.abs(L.ux * R[0] + L.uy * R[1]) + L.b * Math.abs(-L.uy * R[0] + L.ux * R[1]);
if (Math.abs(N * R[0] + O * R[1]) >= S + T + (M || 0)) return false;
}
return true;
}
function q(K) { return Math.sqrt(K.a * K.a + K.b * K.b); }
function r(K, L) {
function M(X, Y) { X -= L.cx; Y -= L.cy; return [X * L.ux + Y * L.uy, -X * L.uy + Y * L.ux]; }
var N = M(K[0], K[1]), O = M(K[2], K[3]), P = O[0] - N[0], Q = O[1] - N[1], R = [-P, P, -Q, Q], S = [N[0] + L.a, L.a - N[0], N[1] + L.b, L.b - N[1]], T = 0, U = 1, V, W;
for (V = 0; V < 4; V++) {
if (Math.abs(R[V]) < 1e-12) { if (S[V] < 0) return false; continue; }
W = S[V] / R[V]; if (R[V] < 0) { if (W > U) return false; if (W > T) T = W; } else { if (W < T) return false; if (W < U) U = W; }
}
return true;
}
function s(K, L, M) {
var N = false, O, P;
for (O = 0, P = K.length - 1; O < K.length; P = O++) if ((K[O][1] > M) !== (K[P][1] > M) && L < (K[P][0] - K[O][0]) * (M - K[O][1]) / (K[P][1] - K[O][1]) + K[O][0]) N = !N;
return N;
}
function t(K) {
var L = {};
function M(N, O, P, Q, R) { var S, T, U = Math.floor(N / K), V = Math.floor(P / K), W = Math.floor(O / K), X = Math.floor(Q / K); for (S = U; S <= V; S++) for (T = W; T <= X; T++) R(S + ":" + T); }
return {
por: function (N) {
var O = N[2] - N[0], P = N[3] - N[1], Q = Math.min(400, Math.max(1, Math.ceil(Math.sqrt(O * O + P * P) / K))), R;
for (R = 0; R < Q; R++) (function (S, T, U, V) { M(Math.min(S, U), Math.min(T, V), Math.max(S, U), Math.max(T, V), function (W) { var X = L[W] || (L[W] = []); if (X[X.length - 1] !== N) X.push(N); }); })(N[0] + O * R / Q, N[1] + P * R / Q, N[0] + O * (R + 1) / Q, N[1] + P * (R + 1) / Q);
},
conta: function (N, O) {
var P = N.a * Math.abs(N.ux) + N.b * Math.abs(N.uy), Q = N.a * Math.abs(N.uy) + N.b * Math.abs(N.ux), R = [], S = 0;
M(N.cx - P, N.cy - Q, N.cx + P, N.cy + Q, function (T) { if (S >= O) return; (L[T] || []).forEach(function (U) { if (S < O && R.indexOf(U) < 0 && r(U, N)) { R.push(U); S++; } }); });
return S;
},
corta: function (N, O) {
var P = [], Q = 0, R = N[2] - N[0], S = N[3] - N[1], T = Math.sqrt(R * R + S * S); if (!(T > 1e-9)) return 0;
var U = { cx: (N[0] + N[2]) / 2, cy: (N[1] + N[3]) / 2, ux: R / T, uy: S / T, a: T / 2, b: 1e-6 };
M(Math.min(N[0], N[2]), Math.min(N[1], N[3]), Math.max(N[0], N[2]), Math.max(N[1], N[3]), function (V) { if (Q >= O) return; (L[V] || []).forEach(function (W) { if (Q < O && P.indexOf(W) < 0 && r(W, U)) { P.push(W); Q++; } }); });
return Q;
}
};
}
function u(K, L) {
var M = h("Desenho2D", "./desenho2d.js"), N = (M && M.DENTRO_DO_COMODO) || null, O = t(L);
var P = t(L), Q = t(L), R = (K && K.p6Estilos) || {}, S = (K && K.linhasK) || [];
function T(U) { var V = R[U]; return !!(V && V.visivel === false); }
((K && K.cortes) || []).forEach(function (U) { var V = U.pts || [], W, X, Y; if (T(U.k)) return; for (W = 0; W < V.length; W++) { X = V[W]; Y = V[(W + 1) % V.length]; if (W + 1 < V.length || U.fechado) P.por([X[0], X[1], Y[0], Y[1]]); } });
((K && K.linhas) || []).forEach(function (U, V) { if (T(S[V])) return; (N && N.test(S[V] || "") ? O : Q).por(U); });
return { forte: P, fraco: Q, movel: O };
}
function v(K, L) {
var M = [], N = {};
K.textos.forEach(function (O) {
var P = null, Q, R, S = "", T;
for (Q = O.pais.length - 1; Q >= 0 && !P; Q--) {
if (/ d2-parado /.test(O.pais[Q].cls)) return;
if (/ d2-amb-tag /.test(O.pais[Q].cls)) { if (/ d2-amb-cad /.test(O.pais[Q].cls)) return; P = O.pais[Q]; S = "ambiente"; }
else if (/ d2-esq-g /.test(O.pais[Q].cls)) { P = O.pais[Q]; S = "esquadria"; }
}
if (P) {
if (!N[P.ini]) { R = k(P.at, "data-d2-amb"); T = k(P.at, "data-d2-vao"); N[P.ini] = { grupo: P, ts: [], tipo: S, poli: (L && L[R]) || null, vao: T ? T.split(" ").map(Number) : null }; M.push(N[P.ini]); }
N[P.ini].ts.push(O); O.u = N[P.ini]; return;
}
if (/ d2-cota-tx /.test(O.cls)) S = "cota";
else if (/ d2-acima-tx /.test(O.cls) && !/ d2-proj-seta-tx /.test(O.cls)) S = "peca";
else if (/ d2-inst-tx /.test(O.cls)) S = "tubo";
else if (/ d2-cad-tx /.test(O.cls)) S = "cad";
if (!S) return;
O.u = { ts: [O], tipo: S };
if (S === "cota" && (T = k(O.at, "data-d2-alvo"))) O.u.vao = T.split(" ").map(Number);
if (S === "peca" && (T = k(O.at, "data-d2-peca"))) { T = T.split(" ").map(Number); if (T.length === 6 && T.every(isFinite)) O.u.peca = { cx: T[0], cy: T[1], ux: T[2], uy: T[3], L: T[4], W: T[5] }; }
M.push(O.u);
});
K.simbolos.forEach(function (O) { if (N[O.grupo]) { O.u = N[O.grupo]; O.u.ts.push(O); } });
return M;
}
function w(K, L, M) { return { cx: K.cx + L, cy: K.cy + M, ux: K.ux, uy: K.uy, a: K.a, b: K.b }; }
function x(K, L, M) {
var N = o(K), O = (M || 0) * (L || 0), P = [], Q, R, S = N.textos.concat(N.simbolos);
v(N);
function T(U, V) { return (U.u && U.u === V.u) || (U.balao && V.balao) || (V.balao && U.pais && U.pais.length && U.pais[U.pais.length - 1].ini === V.grupo); }
for (Q = 0; Q < S.length; Q++) for (R = Q + 1; R < S.length; R++) if (!T(S[Q], S[R]) && p(S[Q], S[R], O)) P.push([S[Q].s || "(balão)", S[R].s || "(balão)"]);
return P;
}
function y(K, L, M, N) {
var O = o(K), P = u(M, 8 * L), Q = [];
O.textos.forEach(function (R) { if (N && !(R.cx > N.x0 && R.cx < N.x1 && R.cy > N.y0 && R.cy < N.y1)) return; if (P.forte.conta(R, 1)) Q.push(R.s); });
return Q;
}
function z(K, L, M) {
var N = (M || d) * L, O = o(K).textos, P = "", Q = 0, R = 0;
O.forEach(function (S) {
if (S.h >= N * 0.999) return;
var T = S.fs * N / S.h, U = String(K).slice(S.ini, S.corpo);
P += String(K).slice(Q, S.ini) + U.replace(/font-size="[^"]*"/, 'font-size="' + (Math.round(T * 1e5) / 1e5) + '"'); Q = S.corpo; R++;
});
return { svg: R ? P + String(K).slice(Q) : String(K || ""), cresceu: R };
}
function A(K) {
var L = K.s.indexOf(" \u00b7 "), M, N, O = K.s.length / 2, P = -1;
if (L > 0) { M = K.s.slice(0, L); N = K.s.slice(L + 3); }
else { if (K.s.length < 14) return null; K.s.replace(/ /g, function (Q, R) { if (P < 0 || Math.abs(R - O) < Math.abs(P - O)) P = R; return Q; }); if (P < 0) return null; M = K.s.slice(0, P); N = K.s.slice(P + 1); }
return [M, N];
}
function B(K) { return String(K).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function C(K, L) {
L = L || {}; K = String(K || "");
var M = +L.k || 0.05, N = o(K), O = {}, P = e * M, Q = 0;
(((L.dados || {}).ambientes || {}).itens || []).forEach(function (ma) { if (ma && ma.pts && ma.pts.length > 2) O[String(ma.id)] = ma.pts; });
var R = v(N, O), S = u(L.dados, 8 * M), T = [], U = [], V, W = "", X = 0, Y = 0, Z = L.limite || null;
N.textos.concat(N.simbolos).forEach(function (ma) { if (!ma.u) T.push(ma); Q = Math.max(Q, q(ma)); });
function _(ma, na) { return Math.abs(ma.cx - na.cx) < 2 * Q + P && Math.abs(ma.cy - na.cy) < 2 * Q + P; }
function $(ma, na) {
var oa, pa, qa, ra;
for (pa = 0; pa < ma.length; pa++) {
for (oa = 0; oa < T.length; oa++) if (_(T[oa], ma[pa]) && p(ma[pa], T[oa], P)) return T[oa];
for (qa = 0; qa < R.length; qa++) if (R[qa] !== na && (ra = R[qa].em)) for (oa = 0; oa < ra.cs.length; oa++) if (_(ra.cs[oa], ma[pa]) && p(ma[pa], ra.cs[oa], P)) return ra.cs[oa];
}
return null;
}
function aa(ma, na) { return ma > Z.x0 && ma < Z.x1 && na > Z.y0 && na < Z.y1; }
function ba(ma, na) {
var oa = 0;
ma.forEach(function (pa) {
var qa = pa.a * Math.abs(pa.ux) + pa.b * Math.abs(pa.uy), ra = pa.a * Math.abs(pa.uy) + pa.b * Math.abs(pa.ux), sa = pa.cx + qa > Z.x0 && pa.cx - qa < Z.x1 && pa.cy + ra > Z.y0 && pa.cy - ra < Z.y1;
if (na ? pa.cx - qa < Z.x0 || pa.cx + qa > Z.x1 || pa.cy - ra < Z.y0 || pa.cy + ra > Z.y1 : sa) oa++;
});
return oa;
}
function ca(ma) {
var na = ma.peca, oa, pa = 8;
if (na) { for (oa = 0; oa <= pa; oa++) if (aa(na.cx + na.ux * na.L * (oa / pa - 0.5), na.cy + na.uy * na.L * (oa / pa - 0.5))) return true; return false; }
return ma.vao ? aa(ma.vao[0], ma.vao[1]) : aa(ma.ts[0].cx, ma.ts[0].cy);
}
function da(ma, na) {
var oa = 0, pa, qa;
for (pa = 0; pa < T.length; pa++) if (r(ma, T[pa])) oa++;
for (qa = 0; qa < R.length; qa++) if (R[qa] !== na && R[qa].em) R[qa].em.cs.forEach(function (ra) { if (r(ma, ra)) oa++; });
return oa;
}
function ea(ma, na, oa) {
var pa = na, qa = ma[0], ra = oa[0], sa = oa[1], ta = 0, ua = 0;
ma.forEach(function (Aa) { var Ba = Aa.cx - ra, Ca = Aa.cy - sa; ta = Math.max(ta, Math.abs(Ba * qa.ux + Ca * qa.uy) + Aa.a); ua = Math.max(ua, Math.abs(-Ba * qa.uy + Ca * qa.ux) + Aa.b); });
var va = pa[0] - ra, wa = pa[1] - sa, xa = Math.abs(va * qa.ux + wa * qa.uy), ya = Math.abs(-va * qa.uy + wa * qa.ux), za = Math.min(xa > 1e-9 ? (ta + 0.5 * M) / xa : 1e9, ya > 1e-9 ? (ua + 0.5 * M) / ya : 1e9);
return za < 1 ? [ra + va * za, sa + wa * za, pa[0], pa[1]] : null;
}
function fa(ma) {
var na = ma.ts[0], oa = [[{ dv: 0, a: na.a, b: na.b, s: null }]], pa = ma.tipo === "peca" ? A(na) : null, qa = na.b * 2 * 1.42;
if (pa) oa.push(pa.map(function (ra, sa) { return { dv: (sa - 0.5) * qa, a: j(ra, na.fs, na.neg) / j(na.s, na.fs, na.neg) * na.a, b: na.b, s: ra }; }));
return oa;
}
function ga(ma) {
var na = ma.ts[0], oa = ma.peca, pa = na.ux, qa = na.uy, ra = -qa, sa = pa, ta = oa.ux * pa + oa.uy * qa < 0 ? -1 : 1, ua = [];
fa(ma).forEach(function (va, wa) {
var xa = 0, ya = 0; va.forEach(function (Na) { xa = Math.max(xa, Na.a); ya = Math.max(ya, Math.abs(Na.dv) + Na.b); });
function za(Na, Oa, Pa, Qa) { ua.push({ v: Pa + wa * 1.5, alvo: Qa, meio: [Na, Oa], cs: function () { return va.map(function (Ra) { return { cx: Na + ra * Ra.dv, cy: Oa + sa * Ra.dv, ux: pa, uy: qa, a: Ra.a, b: Ra.b, s: Ra.s }; }); } }); }
var Aa = oa.L / 2, Ba = Math.max(0, Aa - xa * 0.4), Ca, Da, Ea = 2 * M, Fa = oa.W / 2 + 1 * M + ya, Ga, Ha, Ia = 34;
for (Ca = 0; Ca <= Ba + 1e-9; Ca += Ea) [1, -1].forEach(function (Na) { if (Ca === 0 && Na < 0) return; [1, -1].forEach(function (Oa) { za(oa.cx + (oa.ux * Ca * Na) * ta + ra * Fa * Oa, oa.cy + (oa.uy * Ca * Na) * ta + sa * Fa * Oa, Ca / M * 0.12 + (Oa < 0 ? 0.5 : 0), null); }); });
for (Ga = -Ia; Ga <= Ia; Ga += 2) for (Ha = -Ia; Ha <= Ia; Ha += 2) {
var Ja = oa.cx + Ga * M, Ka = oa.cy + Ha * M, La = (Ja - oa.cx) * oa.ux + (Ka - oa.cy) * oa.uy, Ma = Math.abs(-(Ja - oa.cx) * oa.uy + (Ka - oa.cy) * oa.ux);
if (Ma < Fa + 1.5 * M && Math.abs(La) < Aa) continue;
La = Math.max(-Aa * 0.85, Math.min(Aa * 0.85, La)); Da = [oa.cx + oa.ux * La, oa.cy + oa.uy * La];
za(Ja, Ka, 9 + Math.sqrt((Ja - Da[0]) * (Ja - Da[0]) + (Ka - Da[1]) * (Ka - Da[1])) / M * 0.7, Da);
}
});
return ua;
}
function ha(ma) {
var na = ma.ts[0], oa = { ambiente: 34, tubo: 24, esquadria: 18, cota: 14, cad: 14 }[ma.tipo], pa = ma.tipo === "cota" ? 1 : 1.5, qa, ra, sa = ma.tipo === "ambiente" ? 0.5 : 1, ta = 0, ua = 0, va = [];
ma.ts.forEach(function (xa) { ua += xa.cx / ma.ts.length; ta += xa.cy / ma.ts.length; });
function wa(xa, ya) {
var za = (na.ux * xa - na.uy * ya) * M, Aa = (na.uy * xa + na.ux * ya) * M, Ba = Math.sqrt(xa * xa + ya * ya), Ca = Ba * sa, Da = 0;
function Ea() { return ma.ts.map(function (Ga) { var Ha = w(Ga, za, Aa); Ha.s = Ga.s; return Ha; }); }
if (ma.poli) { Ea().forEach(function (Ga) { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (Ha) { if (!s(ma.poli, Ga.cx + Ga.ux * Ga.a * Ha[0] - Ga.uy * Ga.b * Ha[1], Ga.cy + Ga.uy * Ga.a * Ha[0] + Ga.ux * Ga.b * Ha[1])) Da++; }); }); Ca += Da * 8; }
var Fa = ma.tipo === "cad" ? false : ma.tipo === "ambiente" ? !!(ma.poli && !s(ma.poli, ua + za, ta + Aa)) : Ba > { tubo: 9, esquadria: 7, cota: 3 }[ma.tipo];
va.push({ v: Ca, alvo: Fa ? ma.vao || [ua, ta] : null, meio: [ua + za, ta + Aa], d: [za, Aa], cs: Ea });
}
wa(0, 0); for (qa = -oa; qa <= oa; qa += pa) for (ra = -oa; ra <= oa; ra += pa) wa(qa, ra);
return va;
}
var ia = { ambiente: 1, peca: 1, tubo: 1 };
function ja(ma) {
var na = null, oa = ma.cand || (ma.cand = (ma.peca ? ga(ma) : ha(ma)).sort(function (ua, va) { return ua.v - va.v; })), pa, qa, ra, sa, ta;
if (Z && ma.vis === undefined) ma.vis = ca(ma);
for (pa = 0; pa < oa.length; pa++) {
qa = oa[pa]; ra = qa.v; if (na && ra >= na.v) break;
sa = qa.cs();
if (Z && (ia[ma.tipo] || ma.tipo === "esquadria")) { ra += ba(sa, ma.vis) * 300; if (na && ra >= na.v) continue; }
if ($(sa, ma)) { ra += 1000; if (na && ra >= na.v) continue; }
if (ia[ma.tipo] || ra > 0) sa.forEach(function (ua) { ra += S.forte.conta(ua, 8) * 10 + S.fraco.conta(ua, 10) * (ma.tipo === "ambiente" ? 0.4 : 0.6) + S.movel.conta(ua, 8) * (ma.tipo === "ambiente" ? 2.5 : 0.6); });
if (na && ra >= na.v) continue;
ta = qa.alvo ? ea(sa, qa.alvo, qa.meio) : null;
if (ta) ra += da(ta, ma) * 25 + S.forte.corta(ta, 6) * 4;
if (!na || ra < na.v) na = { v: ra, cs: sa, ch: ta, d: qa.d || null };
}
ma.em = na;
}
var ka = { cad: 0, cota: 1, esquadria: 2, ambiente: 3, tubo: 4, peca: 5 }, la;
R.forEach(function (ma, na) { ma.i = na; ma.em = null; });
R.sort(function (ma, na) { return ka[ma.tipo] - ka[na.tipo] || ((ma.peca ? ma.peca.L : 0) - (na.peca ? na.peca.L : 0)) || ma.i - na.i; });
for (la = 0; la < 3; la++) R.forEach(ja);
R.forEach(function (ma) {
var na = ma.ts[0], oa = ma.em, pa;
function qa(ta, ua) { var va = na.pai, wa = va[0] * va[3] - va[1] * va[2] || 1; return "translate(" + f((va[3] * ta - va[2] * ua) / wa) + " " + f((-va[1] * ta + va[0] * ua) / wa) + ") "; }
if (ma.grupo) { if (!oa.d[0] && !oa.d[1]) return; Y++; U.push({ em: ma.grupo.ini, tam: 2, txt: '<g transform="translate(' + f(oa.d[0]) + " " + f(oa.d[1]) + ')"' }); }
else {
var ra = K.slice(na.ini, na.fim), sa = K.slice(na.ini, na.corpo);
if (oa.cs.length === 1 && Math.abs(oa.cs[0].cx - na.cx) < 1e-6 && Math.abs(oa.cs[0].cy - na.cy) < 1e-6) return;
Y++;
U.push({ em: na.ini, tam: na.fim - na.ini, txt: oa.cs.map(function (ta) { return (ta.s && oa.cs.length > 1 ? sa + B(ta.s) + "</text>" : ra).replace(/transform="/, 'transform="' + qa(ta.cx - na.cx, ta.cy - na.cy)); }).join("") });
}
if (oa.ch) {
X++; pa = oa.ch;
W += '<line x1="' + f(pa[0]) + '" y1="' + f(pa[1]) + '" x2="' + f(pa[2]) + '" y2="' + f(pa[3]) + '" stroke="#000000" stroke-width="' + (L.pena || 0.8) + '" vector-effect="non-scaling-stroke" class="d2-rotulo-chamada"/>' +
'<circle cx="' + f(pa[2]) + '" cy="' + f(pa[3]) + '" r="' + f(0.45 * M) + '" fill="#000000" class="d2-rotulo-ponto"/>';
}
});
U.sort(function (ma, na) { return na.em - ma.em; }).forEach(function (ma) { K = K.slice(0, ma.em) + ma.txt + K.slice(ma.em + ma.tam); });
if (W) K = K.replace(/<\/svg>\s*$/, '<g class="d2-letra-chamadas">' + W + "</g></svg>");
V = x(K, M);
return { svg: K, movidos: Y, chamadas: X, restou: V };
}
function D(K) {
return String(K).replace(/<text\b[^>]*>/g, function (L) {
var M = L.slice(5, -1), N = k(M, "transform") || "", O, P, Q, R, S; if (!/translate\([^)]*\)\s*(translate|rotate\(\s*[-\d.]+[\s,]+[-\d.])/.test(N)) return L;
O = n(N); P = Math.sqrt(O[0] * O[0] + O[1] * O[1]); Q = g(k(M, "x"), 0); R = g(k(M, "y"), 0); S = f(Math.atan2(O[1], O[0]) * 180 / Math.PI);
return L.replace(/(\s)x="[^"]*"/, '$1x="0"').replace(/(\s)y="[^"]*"/, '$1y="0"').replace(/(\s)transform="[^"]*"/, function (T, U) {
return U + 'transform="translate(' + f(O[0] * Q + O[2] * R + O[4]) + " " + f(O[1] * Q + O[3] * R + O[5]) + ")" + (S ? " rotate(" + S + ")" : "") + " scale(" + Math.round(P * 1e7) / 1e7 + ')"'; });
});
}
function E(K, L) { var M = z(K, L.k), N = C(M.svg, L); N.cresceu = M.cresceu; N.svg = D(N.svg); return N; }
var F = 5, G = 4.3;
function H(K, L, M, N) {
var O = [], P = "";
function Q(R) { return M(R, d, N) <= L; }
String(K == null ? "" : K).split(/\s+/).forEach(function (R) {
var S = P ? P + " " + R : R; if (Q(S)) { P = S; return; }
if (P) O.push(P);
while (R.length > 1 && !Q(R)) { var T = R.length - 1; while (T > 1 && !Q(R.slice(0, T))) T--; O.push(R.slice(0, T)); R = R.slice(T); }
P = R;
});
O.push(P); return O;
}
function I(K, L, M, N) {
var O = N || function (S, T, U) { return j(String(S), T, U); }, P = K.cabecalho || [], Q = M(K, L, function (S, T, U) { return O(String(S), d, U); });
function R(S, T) { var U = 1, V = Q.map(function (W, X) { var Y = H(S[X], Math.max(1, W - 1.6), O, T); U = Math.max(U, Y.length); return Y; }); return { cab: T, h: F + (U - 1) * G, cels: V }; }
return { corpo: d, passo: G, cws: Q, linhas: (P.length ? [R(P, true)] : []).concat((K.linhas || []).map(function (S) { return R(S || [], false); })) };
}
var J = { tabela: I, MIN_MM: c, CORPO: d, ALT: b, ler: o, piso: z, arrumar: C, sobrepostos: x, sobreParede: y, naFolha: E, plano: D, bate: p };
a.FolhaLetra = J;
if (typeof module !== "undefined" && module.exports) module.exports = J;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
