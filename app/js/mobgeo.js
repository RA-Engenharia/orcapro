/*RA:f9e8b6a8783931c0d639d41095f7255d:d69277e9785760025bed6b4d09920399*/
(function (a) {
"use strict";
var b = Math.PI * 2, c = Math.PI / 180;
function d(O, P) { return typeof O === "number" && isFinite(O) ? O : P; }
function e(O, P, Q) { return O < P ? P : (O > Q ? Q : O); }
function f(O) { return Math.round(O * 1e6) / 1e6; }
function g(O) { return Array.isArray(O) ? O : []; }
function h() { return { r: [1, 0, 0, 0, 1, 0, 0, 0, 1], t: [0, 0, 0] }; }
function i(O, P) {
var Q = [], R, S, T, U;
for (R = 0; R < 3; R++) for (S = 0; S < 3; S++) { U = 0; for (T = 0; T < 3; T++) U += O[R * 3 + T] * P[T * 3 + S]; Q.push(U); }
return Q;
}
function j(O, P) {
var Q = i(O.r, P.r), R = [0, 0, 0], S;
for (S = 0; S < 3; S++) R[S] = O.r[S * 3] * P.t[0] + O.r[S * 3 + 1] * P.t[1] + O.r[S * 3 + 2] * P.t[2] + O.t[S];
return { r: Q, t: R };
}
function k(O) { var P = Math.cos(O * c), Q = Math.sin(O * c); return [1, 0, 0, 0, P, -Q, 0, Q, P]; }
function l(O) { var P = Math.cos(O * c), Q = Math.sin(O * c); return [P, 0, Q, 0, 1, 0, -Q, 0, P]; }
function m(O) { var P = Math.cos(O * c), Q = Math.sin(O * c); return [P, -Q, 0, Q, P, 0, 0, 0, 1]; }
function n(O, P, Q, R) {
R = R || {};
var S = i(l(d(R.rotY, 0)), i(k(d(R.rotX, 0)), m(d(R.rotZ, 0))));
return { r: S, t: [O, P, Q] };
}
function o(O) {
var P = (O | 0) || 1;
function Q() { P = (P + 0x6D2B79F5) | 0; var R = Math.imul(P ^ (P >>> 15), 1 | P); R = (R + Math.imul(R ^ (R >>> 7), 61 | R)) ^ R; return ((R ^ (R >>> 14)) >>> 0) / 4294967296; }
Q.entre = function (R, S) { return R + (S - R) * Q(); };
return Q;
}
function p() {
this.M = h(); this.pilha = []; this.grupos = {}; this.ordem = []; this.tri = 0; this.env = null;
this.parteAtual = ""; this.partes = []; this.errosPartes = [];
}
var q = p.prototype;
q.empilhar = function (O, P, Q, R) { this.pilha.push(this.M); this.M = j(this.M, n(d(O, 0), d(P, 0), d(Q, 0), { rotY: d(R, 0) })); return this; };
q.desempilhar = function () { if (this.pilha.length) this.M = this.pilha.pop(); return this; };
q.grupo = function (O, P, Q, R, S) { this.empilhar(O, P, Q, R); try { S(this); } finally { this.desempilhar(); } return this; };
q.parte = function (O, P, Q) {
var R = a.PartesMoveis || (typeof require === "function" ? (function () { try { return require("./partesmoveis.js"); } catch (_) { return null; } })() : null);
if (!R) { this.errosPartes.push("o motor de partes móveis (js/partesmoveis.js) não carregou"); Q(this); return this; }
var S = {}; Object.keys(P || {}).forEach(function (_) { S[_] = P[_]; });
S.id = O;
if (this.pilha.length) {
var T = this.M, U = T.r;
var V = function (_) { return [U[0] * _[0] + U[1] * _[1] + U[2] * _[2] + T.t[0], U[3] * _[0] + U[4] * _[1] + U[5] * _[2] + T.t[1], U[6] * _[0] + U[7] * _[1] + U[8] * _[2] + T.t[2]]; };
var W = function (_) { return [U[0] * _[0] + U[1] * _[1] + U[2] * _[2], U[3] * _[0] + U[4] * _[1] + U[5] * _[2], U[6] * _[0] + U[7] * _[1] + U[8] * _[2]]; };
if (Array.isArray(S.eixo)) S.eixo = V(S.eixo);
if (Array.isArray(S.vetor)) S.vetor = W(S.vetor);
if (Array.isArray(S.dir)) S.dir = W(S.dir);
}
var X = this.partes.filter(function (_) { return _.id === O; })[0], Y = this.parteAtual;
if (!X) {
var Z = R.normalizar(S);
if (!Z.ok) this.errosPartes = this.errosPartes.concat(Z.erros); else this.partes.push(Z.parte);
}
this.parteAtual = String(O);
try { Q(this); } finally { this.parteAtual = Y; }
return this;
};
q._add = function (O, P, Q, R) {
if (!P.length || !Q.length) return;
R = R || {};
var S = j(this.M, n(d(R.x, 0), d(R.y, 0), d(R.z, 0), R)), T = S.r, U = S.t, V = X(P), W;
function X(ga) {
var ha = new Array(ga.length), ia;
for (ia = 0; ia + 2 < ga.length; ia += 3) {
var ja = ga[ia], ka = ga[ia + 1], la = ga[ia + 2];
ha[ia] = T[0] * ja + T[1] * ka + T[2] * la + U[0];
ha[ia + 1] = T[3] * ja + T[4] * ka + T[5] * la + U[1];
ha[ia + 2] = T[6] * ja + T[7] * ka + T[8] * la + U[2];
}
return ha;
}
var Y = 0, Z, _, $;
for (W = 0; W + 2 < Q.length; W += 3) {
Z = Q[W] * 3; _ = Q[W + 1] * 3; $ = Q[W + 2] * 3;
Y += V[Z] * (V[_ + 1] * V[$ + 2] - V[_ + 2] * V[$ + 1]) - V[Z + 1] * (V[_] * V[$ + 2] - V[_ + 2] * V[$]) + V[Z + 2] * (V[_] * V[$ + 1] - V[_ + 1] * V[$]);
}
Y /= 6;
var aa = Q;
if (R.aberta) Y = d(R.volume, 0);
else if (Y < 0) { aa = Q.slice(); for (W = 0; W + 2 < aa.length; W += 3) { var ba = aa[W + 1]; aa[W + 1] = aa[W + 2]; aa[W + 2] = ba; } Y = -Y; }
var ca = String(O || "") + (this.parteAtual ? "|@" + this.parteAtual : "");
var da = this.grupos[ca];
if (!da) { da = this.grupos[ca] = { material: String(O || ""), v: [], f: [], volume: 0 }; if (this.parteAtual) da.parte = this.parteAtual; this.ordem.push(ca); }
function ea(ga, ha, ia, ja) {
var ka = ga.v.length / 3, la, ma = ha.length / 3;
if (ja && !ga.esc) { ga.esc = []; for (la = 0; la < ka; la++) ga.esc.push(0); }
if (ga.esc) for (la = 0; la < ma; la++) ga.esc.push(ja ? ja[la] : 0);
for (la = 0; la < ha.length; la++) ga.v.push(f(ha[la]));
for (la = 0; la < ia.length; la++) ga.f.push(ia[la] + ka);
}
if (R.lod && !da.lod) da.lod = [0, 1].map(function () { var ga = { v: da.v.slice(), f: da.f.slice() }; if (da.esc) ga.esc = da.esc.slice(); return ga; });
if (da.lod) da.lod.forEach(function (ga, ha) { var ia = R.lod ? R.lod[ha] || { v: [], f: [] } : null; if (ia) ea(ga, X(ia.v), ia.f, ia.esc); else ea(ga, V, aa, R.esc); });
ea(da, V, aa, R.esc);
da.volume += Y; this.tri += aa.length / 3;
var fa = this.env || (this.env = { x0: Infinity, y0: Infinity, z0: Infinity, x1: -Infinity, y1: -Infinity, z1: -Infinity });
for (W = 0; W + 2 < V.length; W += 3) {
if (V[W] < fa.x0) fa.x0 = V[W]; if (V[W] > fa.x1) fa.x1 = V[W];
if (V[W + 1] < fa.y0) fa.y0 = V[W + 1]; if (V[W + 1] > fa.y1) fa.y1 = V[W + 1];
if (V[W + 2] < fa.z0) fa.z0 = V[W + 2]; if (V[W + 2] > fa.z1) fa.z1 = V[W + 2];
}
};
function r(O, P, Q) {
var R = O / 2, S = Q / 2, T = [], U = [];
function V(W, X, Y, Z) { var _ = T.length / 3; T.push(W[0], W[1], W[2], X[0], X[1], X[2], Y[0], Y[1], Y[2], Z[0], Z[1], Z[2]); U.push(_, _ + 1, _ + 2, _, _ + 2, _ + 3); }
V([-R, P, S], [R, P, S], [R, P, -S], [-R, P, -S]);
V([-R, 0, -S], [R, 0, -S], [R, 0, S], [-R, 0, S]);
V([-R, 0, S], [R, 0, S], [R, P, S], [-R, P, S]);
V([R, 0, -S], [-R, 0, -S], [-R, P, -S], [R, P, -S]);
V([R, 0, S], [R, 0, -S], [R, P, -S], [R, P, S]);
V([-R, 0, -S], [-R, 0, S], [-R, P, S], [-R, P, -S]);
return { v: T, f: U };
}
q.caixa = function (O, P, Q, R, S, T, U, V) {
S = Math.max(1e-4, d(S, 0.1)); T = Math.max(1e-4, d(T, 0.1)); U = Math.max(1e-4, d(U, 0.1));
var W = r(S, T, U); V = V || {};
this._add(O, W.v, W.f, { x: P, y: Q, z: R, rotX: V.rotX, rotY: V.rotY, rotZ: V.rotZ }); return this;
};
q.tronco = function (O, P, Q, R, S, T, U, V, W, X) {
var Y = S / 2, Z = T / 2, _ = U / 2, $ = V / 2, aa = [], ba = [];
function ca(da, ea, fa, ga) { var ha = aa.length / 3; aa.push(da[0], da[1], da[2], ea[0], ea[1], ea[2], fa[0], fa[1], fa[2], ga[0], ga[1], ga[2]); ba.push(ha, ha + 1, ha + 2, ha, ha + 2, ha + 3); }
ca([-_, W, $], [_, W, $], [_, W, -$], [-_, W, -$]); ca([-Y, 0, -Z], [Y, 0, -Z], [Y, 0, Z], [-Y, 0, Z]);
ca([-Y, 0, Z], [Y, 0, Z], [_, W, $], [-_, W, $]); ca([Y, 0, -Z], [-Y, 0, -Z], [-_, W, -$], [_, W, -$]);
ca([Y, 0, Z], [Y, 0, -Z], [_, W, -$], [_, W, $]); ca([-Y, 0, -Z], [-Y, 0, Z], [-_, W, $], [-_, W, -$]);
X = X || {};
this._add(O, aa, ba, { x: P, y: Q, z: R, rotX: X.rotX, rotY: X.rotY, rotZ: X.rotZ }); return this;
};
function s(O, P, Q, R, S) {
var T = [O / 2, P / 2, Q / 2], U = Math.max(1e-4, Math.min(R, Math.min(T[0], T[1], T[2]) - 1e-4)), V = [T[0] - U, T[1] - U, T[2] - U];
var W = [], X = [], Y = {};
function Z(pa) {
var qa = [], ra;
for (ra = 0; ra <= S; ra++) qa.push(-T[pa] + U * ra / S);
for (ra = S; ra >= 0; ra--) qa.push(T[pa] - U * ra / S);
return qa;
}
var _ = [Z(0), Z(1), Z(2)];
function $(pa) {
var qa = [e(pa[0], -V[0], V[0]), e(pa[1], -V[1], V[1]), e(pa[2], -V[2], V[2])], ra = [pa[0] - qa[0], pa[1] - qa[1], pa[2] - qa[2]], sa = Math.sqrt(ra[0] * ra[0] + ra[1] * ra[1] + ra[2] * ra[2]);
return sa > 1e-9 ? [qa[0] + ra[0] / sa * U, qa[1] + ra[1] / sa * U, qa[2] + ra[2] / sa * U] : qa;
}
function aa(pa) {
var qa = Math.round(pa[0] * 1e5) + "," + Math.round(pa[1] * 1e5) + "," + Math.round(pa[2] * 1e5);
if (Y[qa] == null) { Y[qa] = W.length / 3; W.push(pa[0], pa[1] + P / 2, pa[2]); }
return Y[qa];
}
var ba, ca, da, ea;
for (ba = 0; ba < 3; ba++) for (ca = -1; ca <= 1; ca += 2) {
var fa = (ba + 1) % 3, ga = (ba + 2) % 3, ha = _[fa], ia = _[ga], ja = [];
for (da = 0; da < ha.length; da++) { ja.push([]); for (ea = 0; ea < ia.length; ea++) { var ka = [0, 0, 0]; ka[ba] = ca * T[ba]; ka[fa] = ha[da]; ka[ga] = ia[ea]; ja[da].push(aa($(ka))); } }
for (da = 0; da + 1 < ha.length; da++) for (ea = 0; ea + 1 < ia.length; ea++) {
var la = ja[da][ea], ma = ja[da + 1][ea], na = ja[da + 1][ea + 1], oa = ja[da][ea + 1];
if (la === ma || ma === na || na === oa || oa === la) continue;
if (ca > 0) X.push(la, ma, na, la, na, oa); else X.push(la, na, ma, la, oa, na);
}
}
return { v: W, f: X };
}
q.caixaR = function (O, P, Q, R, S, T, U, V, W) {
W = W || {};
var X = s(Math.max(1e-3, S), Math.max(1e-3, T), Math.max(1e-3, U), Math.max(1e-4, d(V, 0.01)), W.k || 1);
this._add(O, X.v, X.f, { x: P, y: Q, z: R, rotX: W.rotX, rotY: W.rotY, rotZ: W.rotZ }); return this;
};
function t(O, P, Q, R, S, T) {
var U = [], V = [], W, X = T ? -P / 2 : 0;
for (W = 0; W < R; W++) { var Y = b * W / R; U.push(Math.cos(Y) * O, X, Math.sin(Y) * O); }
for (W = 0; W < R; W++) { var Z = b * W / R; U.push(Math.cos(Z) * Q, X + P, Math.sin(Z) * Q); }
for (W = 0; W < R; W++) { var _ = (W + 1) % R; V.push(W, R + W, R + _, W, R + _, _); }
if (!S) {
var $ = U.length / 3; U.push(0, X, 0);
for (W = 0; W < R; W++) { var aa = b * W / R; U.push(Math.cos(aa) * O, X, Math.sin(aa) * O); }
for (W = 0; W < R; W++) V.push($, $ + 1 + W, $ + 1 + (W + 1) % R);
var ba = U.length / 3; U.push(0, X + P, 0);
for (W = 0; W < R; W++) { var ca = b * W / R; U.push(Math.cos(ca) * Q, X + P, Math.sin(ca) * Q); }
for (W = 0; W < R; W++) V.push(ba, ba + 1 + (W + 1) % R, ba + 1 + W);
}
return { v: U, f: V };
}
q.cil = function (O, P, Q, R, S, T, U) {
U = U || {};
var V = Math.max(1e-4, d(S, 0.05)), W = U.r2 == null ? V : Math.max(0, U.r2), X = e(Math.round(U.seg || 18), 6, 48);
var Y = t(V, Math.max(1e-4, d(T, 0.1)), W, X, !!U.semTampa, !!U.centro);
this._add(O, Y.v, Y.f, { x: P, y: Q, z: R, rotX: U.rotX, rotY: U.rotY, rotZ: U.rotZ, lod: U.lod }); return this;
};
q.cilH = function (O, P, Q, R, S, T, U, V) {
V = V || {};
var W = { seg: V.seg, r2: V.r2, semTampa: V.semTampa, centro: true };
if (U === "z") W.rotX = 90; else W.rotZ = 90;
return this.cil(O, P, Q, R, S, T, W);
};
q.elipsoide = function (O, P, Q, R, S, T, U, V) {
V = V || {};
var W = e(Math.round(V.seg || 14), 6, 40), X = e(Math.round(V.aneis || Math.max(4, Math.round(W / 2))), 3, 24), Y = [], Z = [], _, $;
var aa = V.meia ? Math.PI / 2 : Math.PI;
Y.push(0, T, 0);
for (_ = 1; _ < X; _++) {
var ba = aa * _ / X, ca = Math.cos(ba), da = Math.sin(ba);
for ($ = 0; $ < W; $++) { var ea = b * $ / W; Y.push(Math.cos(ea) * da * S, ca * T, Math.sin(ea) * da * U); }
}
var fa = -1;
if (!V.meia) { fa = Y.length / 3; Y.push(0, -T, 0); }
for ($ = 0; $ < W; $++) Z.push(0, 1 + ($ + 1) % W, 1 + $);
for (_ = 0; _ + 1 < X - 1; _++) for ($ = 0; $ < W; $++) {
var ga = 1 + _ * W + $, ha = 1 + _ * W + ($ + 1) % W, ia = 1 + (_ + 1) * W + $, ja = 1 + (_ + 1) * W + ($ + 1) % W;
Z.push(ga, ha, ja, ga, ja, ia);
}
var ka = 1 + (X - 2) * W;
if (!V.meia) { for ($ = 0; $ < W; $++) Z.push(fa, ka + $, ka + ($ + 1) % W); }
else {
var la = Y.length / 3; Y.push(0, 0, 0);
var ma = Y.length / 3;
for ($ = 0; $ < W; $++) { var na = b * $ / W; Y.push(Math.cos(na) * S, 0, Math.sin(na) * U); }
for ($ = 0; $ < W; $++) Z.push(la, ma + $, ma + ($ + 1) % W);
for ($ = 0; $ < W; $++) { var oa = ($ + 1) % W; Z.push(ka + $, ka + oa, ma + oa, ka + $, ma + oa, ma + $); }
}
this._add(O, Y, Z, { x: P, y: Q, z: R, rotX: V.rotX, rotY: V.rotY, rotZ: V.rotZ }); return this;
};
q.torno = function (O, P, Q, R, S, T) {
T = T || {};
var U = g(S).map(function (ha) { return [Math.max(0, d(ha[0], 0)), d(ha[1], 0)]; });
if (U.length < 2) return this;
var V = e(Math.round(T.seg || 20), 6, 48), W = d(T.ex, 1), X = d(T.ez, 1), Y = [], Z = [], _ = U.length, $, aa;
function ba(ha) {
var ia = U[ha - 1], ja = U[ha], ka = U[ha + 1], la = [ja[0] - ia[0], ja[1] - ia[1]], ma = [ka[0] - ja[0], ka[1] - ja[1]], na = Math.sqrt(la[0] * la[0] + la[1] * la[1]), oa = Math.sqrt(ma[0] * ma[0] + ma[1] * ma[1]);
if (na < 1e-9 || oa < 1e-9) return 0;
return Math.acos(e((la[0] * ma[0] + la[1] * ma[1]) / (na * oa), -1, 1)) / c;
}
var ca = [];
function da(ha) { var ia = Y.length / 3; for (var ja = 0; ja < V; ja++) { var ka = b * ja / V; Y.push(Math.cos(ka) * ha[0] * W, ha[1], Math.sin(ka) * ha[0] * X); } return ia; }
var ea = null;
for (aa = 0; aa + 1 < _; aa++) {
var fa = (ea != null && aa > 0 && ba(aa) <= 38) ? ea : da(U[aa]);
var ga = da(U[aa + 1]);
ca.push([fa, ga, U[aa][0], U[aa + 1][0]]);
ea = ga;
}
ca.forEach(function (ha) {
var ia = ha[0], ja = ha[1], ka = ha[2], la = ha[3];
for (var ma = 0; ma < V; ma++) {
var na = (ma + 1) % V;
if (ka > 1e-9 && la > 1e-9) Z.push(ia + ma, ja + ma, ja + na, ia + ma, ja + na, ia + na);
else if (ka <= 1e-9) Z.push(ia + ma, ja + ma, ja + na);
else Z.push(ia + ma, ja + ma, ia + na);
}
});
if (!T.aberto) {
[[0, true], [_ - 1, false]].forEach(function (ha) {
var ia = U[ha[0]]; if (ia[0] <= 1e-9) return;
var ja = Y.length / 3; Y.push(0, ia[1], 0); var ka = da(ia);
for (var la = 0; la < V; la++) { var ma = (la + 1) % V; if (ha[1]) Z.push(ja, ka + la, ka + ma); else Z.push(ja, ka + ma, ka + la); }
});
}
this._add(O, Y, Z, { x: P, y: Q, z: R, rotX: T.rotX, rotY: T.rotY, rotZ: T.rotZ }); return this;
};
function u(O) { var P = 0, Q = O.length, R; for (R = 0; R < Q; R++) { var S = O[R], T = O[(R + 1) % Q]; P += S[0] * T[1] - T[0] * S[1]; } return P / 2; }
function v(O) {
var P = [], Q = O.length, R, S = 0;
for (R = 0; R < Q; R++) P.push(R);
var T = u(O) >= 0 ? 1 : -1, U = [];
function V(fa, ga, ha, ia) {
var ja = (fa[0] - ha[0]) * (ga[1] - ha[1]) - (ga[0] - ha[0]) * (fa[1] - ha[1]);
var ka = (fa[0] - ia[0]) * (ha[1] - ia[1]) - (ha[0] - ia[0]) * (fa[1] - ia[1]);
var la = (fa[0] - ga[0]) * (ia[1] - ga[1]) - (ia[0] - ga[0]) * (fa[1] - ga[1]);
return !((ja < 0 || ka < 0 || la < 0) && (ja > 0 || ka > 0 || la > 0));
}
while (P.length > 3 && S++ < 5000) {
var W = false;
for (R = 0; R < P.length; R++) {
var X = P[(R + P.length - 1) % P.length], Y = P[R], Z = P[(R + 1) % P.length], _ = O[X], $ = O[Y], aa = O[Z];
var ba = (($[0] - _[0]) * (aa[1] - _[1]) - ($[1] - _[1]) * (aa[0] - _[0])) * T;
if (ba <= 1e-12) continue;
var ca = true;
for (var da = 0; da < P.length; da++) { var ea = P[da]; if (ea === X || ea === Y || ea === Z) continue; if (V(O[ea], _, $, aa)) { ca = false; break; } }
if (!ca) continue;
U.push([X, Y, Z]); P.splice(R, 1); W = true; break;
}
if (!W) break;
}
if (P.length === 3) U.push([P[0], P[1], P[2]]);
return U;
}
function w(O, P, Q, R, S, T) {
var U = Q * 3, V = R * 3, W = S * 3;
var X = O[V] - O[U], Y = O[V + 1] - O[U + 1], Z = O[V + 2] - O[U + 2], _ = O[W] - O[U], $ = O[W + 1] - O[U + 1], aa = O[W + 2] - O[U + 2];
var ba = Y * aa - Z * $, ca = Z * _ - X * aa, da = X * $ - Y * _;
if (ba * T[0] + ca * T[1] + da * T[2] >= 0) P.push(Q, R, S); else P.push(Q, S, R);
}
q.prisma = function (O, P, Q, R, S, T, U) {
U = U || {};
var V = g(S).map(function (ia) { return [d(ia[0], 0), d(ia[1], 0)]; });
if (V.length < 3) return this;
var W = [], X = [], Y = V.length, Z, _ = Math.max(1e-4, d(T, 0.1));
var $ = v(V);
var aa = W.length / 3; for (Z = 0; Z < Y; Z++) W.push(V[Z][0], _, V[Z][1]);
$.forEach(function (ia) { w(W, X, aa + ia[0], aa + ia[1], aa + ia[2], [0, 1, 0]); });
var ba = W.length / 3; for (Z = 0; Z < Y; Z++) W.push(V[Z][0], 0, V[Z][1]);
$.forEach(function (ia) { w(W, X, ba + ia[0], ba + ia[1], ba + ia[2], [0, -1, 0]); });
var ca = u(V) >= 0 ? 1 : -1;
for (Z = 0; Z < Y; Z++) {
var da = V[Z], ea = V[(Z + 1) % Y], fa = W.length / 3, ga = (ea[1] - da[1]) * ca, ha = -(ea[0] - da[0]) * ca;
W.push(da[0], 0, da[1], ea[0], 0, ea[1], ea[0], _, ea[1], da[0], _, da[1]);
w(W, X, fa, fa + 1, fa + 2, [ga, 0, ha]); w(W, X, fa, fa + 2, fa + 3, [ga, 0, ha]);
}
this._add(O, W, X, { x: P, y: Q, z: R, rotX: U.rotX, rotY: U.rotY, rotZ: U.rotZ }); return this;
};
function x(O, P, Q, R) {
var S = O / 2, T = P / 2, U = e(Q, 0, Math.min(S, T) - 1e-5), V = [], W, X;
R = Math.max(1, R || 4);
if (U < 1e-4) return [[-S, -T], [S, -T], [S, T], [-S, T]];
var Y = [[S - U, T - U, 0], [-S + U, T - U, 90], [-S + U, -T + U, 180], [S - U, -T + U, 270]];
for (W = 0; W < 4; W++) for (X = 0; X <= R; X++) { var Z = (Y[W][2] + 90 * X / R) * c; V.push([Y[W][0] + Math.cos(Z) * U, Y[W][1] + Math.sin(Z) * U]); }
return V;
}
function y(O, P, Q) { var R = [], S; Q = Math.max(8, Q || 24); for (S = 0; S < Q; S++) { var T = b * S / Q; R.push([Math.cos(T) * O, Math.sin(T) * P]); } return R; }
q.bandeja = function (O, P, Q, R, S, T, U, V, W, X) {
X = X || {};
var Y = g(T), Z = g(U), _ = Y.length;
if (_ < 3 || Z.length !== _) return this;
var $ = Math.max(1e-3, d(V, 0.5)), aa = e(d(W, 0.05), 1e-3, $ - 1e-3);
var ba = Y.reduce(function (ma, na) { return [ma[0] + na[0] / _, ma[1] + na[1] / _]; }, [0, 0]);
function ca(ma, na) {
var oa = ma[(na + _ - 1) % _], pa = ma[na], qa = ma[(na + 1) % _], ra = [pa[0] - oa[0], pa[1] - oa[1]], sa = [qa[0] - pa[0], qa[1] - pa[1]], ta = Math.sqrt(ra[0] * ra[0] + ra[1] * ra[1]), ua = Math.sqrt(sa[0] * sa[0] + sa[1] * sa[1]);
if (ta < 1e-9 || ua < 1e-9) return 0;
return Math.acos(e((ra[0] * sa[0] + ra[1] * sa[1]) / (ta * ua), -1, 1)) / c;
}
function da(ma, na, oa, pa) {
var qa = [], ra = [], sa = {}, ta;
function ua(Ca, Da, Ea) {
var Fa = ca(ma, Ca) <= 38, Ga = (Fa ? "p" + Ca : "p" + Ca + "s" + Da) + "n" + Ea;
if (sa[Ga] == null) { sa[Ga] = qa.length / 3; qa.push(ma[Ca][0], Ea ? oa : na, ma[Ca][1]); }
return sa[Ga];
}
for (ta = 0; ta < _; ta++) {
var va = (ta + 1) % _, wa = ua(ta, ta, 0), xa = ua(va, ta, 0), ya = ua(ta, ta, 1), za = ua(va, ta, 1);
var Aa = ((ma[ta][0] + ma[va][0]) / 2 - ba[0]) * pa, Ba = ((ma[ta][1] + ma[va][1]) / 2 - ba[1]) * pa;
w(qa, ra, wa, xa, za, [Aa, 0, Ba]); w(qa, ra, wa, za, ya, [Aa, 0, Ba]);
}
return { v: qa, f: ra };
}
var ea = Math.abs(u(Y)) * $ - Math.abs(u(Z)) * ($ - aa);
var fa = { x: Q, y: R, z: S, rotX: X.rotX, rotY: X.rotY, rotZ: X.rotZ, aberta: true, volume: ea }, ga;
ga = da(Y, 0, $, +1); this._add(O, ga.v, ga.f, fa); fa = { x: Q, y: R, z: S, rotX: X.rotX, rotY: X.rotY, rotZ: X.rotZ, aberta: true, volume: 0 };
ga = da(Z, aa, $, -1); this._add(P || O, ga.v, ga.f, fa);
var ha = [], ia = [], ja;
for (ja = 0; ja < _; ja++) ha.push(Y[ja][0], $, Y[ja][1]);
for (ja = 0; ja < _; ja++) ha.push(Z[ja][0], $, Z[ja][1]);
for (ja = 0; ja < _; ja++) { var ka = (ja + 1) % _; w(ha, ia, ja, ka, _ + ka, [0, 1, 0]); w(ha, ia, ja, _ + ka, _ + ja, [0, 1, 0]); }
this._add(O, ha, ia, fa);
function la(ma, na, oa, pa, qa) {
var ra = [], sa = [], ta, ua = ma.reduce(function (va, wa) { return [va[0] + wa[0] / _, va[1] + wa[1] / _]; }, [0, 0]);
ra.push(ua[0], na, ua[1]); for (ta = 0; ta < _; ta++) ra.push(ma[ta][0], na, ma[ta][1]);
for (ta = 0; ta < _; ta++) w(ra, sa, 0, 1 + ta, 1 + (ta + 1) % _, [0, oa ? 1 : -1, 0]);
qa._add(pa, ra, sa, fa);
}
la(Z, aa, true, P || O, this);
la(Y, 0, false, O, this);
return this;
};
q.lamina = function (O, P, Q, R, S, T, U) {
U = U || {};
var V = e(Math.round(U.seg || 8), 3, 40), W = Math.max(0.0008, d(U.esp, 0.003)), X = d(U.inclina, 30) * c, Y = d(U.curva, 60) * c;
var Z = U.perfil && U.perfil.length > 1 ? U.perfil : null, _;
var $ = S / V, aa = 0, ba = 0, ca = [];
for (_ = 0; _ <= V; _++) {
var da = X - Y * Math.pow(_ / V, 1.3);
ca.push([aa, ba, da]);
var ea = X - Y * Math.pow((_ + 0.5) / V, 1.3);
aa += Math.sin(ea) * $; ba += Math.cos(ea) * $;
}
function fa(qa) {
if (Z) { var ra = qa * (Z.length - 1), sa = Math.min(Z.length - 2, Math.floor(ra)), ta = ra - sa; return T * (Z[sa] * (1 - ta) + Z[sa + 1] * ta) / 2; }
return T / 2 * (0.12 + 0.88 * Math.sin(Math.PI * Math.pow(Math.max(qa, 0.0001), 0.7)));
}
var ga = [], ha = [];
for (_ = 0; _ <= V; _++) {
var ia = Math.max(0.0006, fa(_ / V)), ja = ca[_], ka = Math.cos(ja[2]) * W / 2, la = -Math.sin(ja[2]) * W / 2;
ga.push(-ia, ja[0] + ka, ja[1] + la, ia, ja[0] + ka, ja[1] + la, ia, ja[0] - ka, ja[1] - la, -ia, ja[0] - ka, ja[1] - la);
}
function ma(qa, ra, sa, ta, ua) { w(ga, ha, qa, ra, sa, ua); w(ga, ha, qa, sa, ta, ua); }
for (_ = 0; _ < V; _++) {
var na = _ * 4, oa = (_ + 1) * 4;
ma(na, na + 1, oa + 1, oa, [0, 1, 0]); ma(na + 3, oa + 3, oa + 2, na + 2, [0, -1, 0]);
ma(na + 1, na + 2, oa + 2, oa + 1, [1, 0, 0]); ma(na, oa, oa + 3, na + 3, [-1, 0, 0]);
}
w(ga, ha, 0, 3, 2, [0, 0, -1]); w(ga, ha, 0, 2, 1, [0, 0, -1]);
var pa = V * 4; w(ga, ha, pa, pa + 1, pa + 2, [0, 0, 1]); w(ga, ha, pa, pa + 2, pa + 3, [0, 0, 1]);
this._add(O, ga, ha, { x: P, y: Q, z: R, rotX: U.rotX, rotY: U.rotY, rotZ: U.rotZ }); return this;
};
q.pedra = function (O, P, Q, R, S, T, U, V) {
V = V || {};
var W = o(V.semente || 7), X = e(Math.round(V.seg || 9), 6, 16), Y = e(Math.round(V.aneis || 5), 3, 10), Z = [], _ = [], $, aa;
Z.push(0, T * (0.9 + W() * 0.2), 0);
for ($ = 1; $ < Y; $++) {
var ba = Math.PI * $ / Y, ca = Math.cos(ba), da = Math.sin(ba);
for (aa = 0; aa < X; aa++) { var ea = b * aa / X, fa = 0.86 + W() * 0.28; Z.push(Math.cos(ea) * da * S * fa, ca * T, Math.sin(ea) * da * U * fa); }
}
var ga = Z.length / 3; Z.push(0, -T * 0.8, 0);
for (aa = 0; aa < X; aa++) _.push(0, 1 + (aa + 1) % X, 1 + aa);
for ($ = 0; $ + 1 < Y - 1; $++) for (aa = 0; aa < X; aa++) { var ha = 1 + $ * X + aa, ia = 1 + $ * X + (aa + 1) % X, ja = 1 + ($ + 1) * X + aa, ka = 1 + ($ + 1) * X + (aa + 1) % X; _.push(ha, ia, ka, ha, ka, ja); }
var la = 1 + (Y - 2) * X;
for (aa = 0; aa < X; aa++) _.push(ga, la + aa, la + (aa + 1) % X);
this._add(O, Z, _, { x: P, y: Q, z: R, rotX: V.rotX, rotY: V.rotY, rotZ: V.rotZ }); return this;
};
q.solidos = function (O) {
var P = this;
return this.ordem.map(function (Q, R) {
var S = P.grupos[Q];
var T = { id: (O || "m") + R, nome: S.material || "peça", forma: "malha", origemForma: "mob", suave: true, x: 0, y: 0, z: 0, rot: 0, v: S.v, f: S.f, volume: f(S.volume), material: S.material, cor: "" };
if (S.esc) T.esc = S.esc; if (S.lod) T.lod = S.lod;
if (S.parte) { T.parte = S.parte; T.nome = (S.material || "peça") + " (" + S.parte + ")"; }
return T;
});
};
q.triangulos = function () { return this.tri; };
function z() { return new p(); }
var A = (function () { var O = 35 * c, P = 30 * c; return [-Math.sin(O) * Math.cos(P), Math.sin(P), Math.cos(O) * Math.cos(P)]; })();
var B = (function () { var O = Math.sqrt(30 * 30 + 50 * 50 + 20 * 20); return [30 / O, 50 / O, 20 / O]; })();
var C = (function () { var O = Math.sqrt(40 * 40 + 25 * 25 + 30 * 30); return [-40 / O, 25 / O, -30 / O]; })();
var D = "#f4f4f2";
function E(O, P, Q) {
var R = 0.55 * (0.5 * (1 + P) + 0.5 * (1 - P) * 0.16);
var S = Math.max(0, O * B[0] + P * B[1] + Q * B[2]), T = 0.35 * 0.85 * Math.max(0, O * C[0] + P * C[1] + Q * C[2]);
return e(0.18 + (R + S + T) * 0.72, 0.3, 1.08);
}
function F(O, P) {
var Q = Math.cos(35 * c), R = Math.sin(35 * c), S = Math.cos(30 * c), T = Math.sin(30 * c);
var U = [], V = [Infinity, Infinity], W = [-Infinity, -Infinity];
function X(_, $, aa) { var ba = _ * Q + aa * R, ca = -_ * R + aa * Q, da = $ * S - ca * T, ea = $ * T + ca * S; return [ba, -da, ea]; }
var Y = 0; O.forEach(function (_) { Y += _.f.length / 3; });
if (Y > 6000 && O.some(function (_) { return _.lod && _.lod[0] && _.lod[0].f && _.lod[0].f.length; })) {
O = O.map(function (_) { return _.lod && _.lod[0] && _.lod[0].f ? { material: _.material, v: _.lod[0].v, f: _.lod[0].f } : _; });
Y = 0; O.forEach(function (_) { Y += _.f.length / 3; });
}
var Z = Math.max(1, Math.ceil(Y / 6000));
O.forEach(function (_) {
var $ = P ? P(_.material) : "#999999", aa = /^#?([0-9a-f]{6})$/i.exec($), ba = aa ? [parseInt(aa[1].substr(0, 2), 16), parseInt(aa[1].substr(2, 2), 16), parseInt(aa[1].substr(4, 2), 16)] : [150, 150, 150];
var ca = []; for (var da = 0; da + 2 < _.v.length; da += 3) ca.push(X(_.v[da], _.v[da + 1], _.v[da + 2]));
for (var ea = 0; ea + 2 < _.f.length; ea += 3 * Z) {
var fa = ca[_.f[ea]], ga = ca[_.f[ea + 1]], ha = ca[_.f[ea + 2]];
var ia = ga[0] - fa[0], ja = ga[1] - fa[1], ka = ha[0] - fa[0], la = ha[1] - fa[1];
var ma = ia * la - ja * ka;
var na = _.f[ea] * 3, oa = _.f[ea + 1] * 3, pa = _.f[ea + 2] * 3;
var qa = [_.v[oa] - _.v[na], _.v[oa + 1] - _.v[na + 1], _.v[oa + 2] - _.v[na + 2]], ra = [_.v[pa] - _.v[na], _.v[pa + 1] - _.v[na + 1], _.v[pa + 2] - _.v[na + 2]];
var sa = qa[1] * ra[2] - qa[2] * ra[1], ta = qa[2] * ra[0] - qa[0] * ra[2], ua = qa[0] * ra[1] - qa[1] * ra[0], va = Math.sqrt(sa * sa + ta * ta + ua * ua) || 1;
sa /= va; ta /= va; ua /= va;
if (sa * A[0] + ta * A[1] + ua * A[2] < 0) { sa = -sa; ta = -ta; ua = -ua; }
var wa = E(sa, ta, ua);
U.push({ p: [fa, ga, ha], z: (fa[2] + ga[2] + ha[2]) / 3, k: wa, rgb: ba });
[fa, ga, ha].forEach(function (xa) { if (xa[0] < V[0]) V[0] = xa[0]; if (xa[0] > W[0]) W[0] = xa[0]; if (xa[1] < V[1]) V[1] = xa[1]; if (xa[1] > W[1]) W[1] = xa[1]; });
}
});
U.sort(function (_, $) { return _.z - $.z; });
return { tris: U, mn: V, mx: W };
}
function G(O, P, Q) {
var R = a.document;
if (!R || !R.createElement) return "";
var S; try { S = R.createElement("canvas"); } catch ($) { return ""; }
P = P || 96; S.width = P; S.height = P;
var T = S.getContext && S.getContext("2d"); if (!T) return "";
var U = F(O, Q), V = U.tris, W = U.mn, X = U.mx;
if (!V.length) return "";
var Y = (P - 10) / Math.max(X[0] - W[0], X[1] - W[1], 1e-6), Z = (P - (X[0] - W[0]) * Y) / 2 - W[0] * Y, _ = (P - (X[1] - W[1]) * Y) / 2 - W[1] * Y;
T.clearRect(0, 0, P, P);
T.fillStyle = D; T.fillRect(0, 0, P, P);
V.forEach(function ($) {
T.beginPath(); T.moveTo($.p[0][0] * Y + Z, $.p[0][1] * Y + _); T.lineTo($.p[1][0] * Y + Z, $.p[1][1] * Y + _); T.lineTo($.p[2][0] * Y + Z, $.p[2][1] * Y + _); T.closePath();
var aa = "rgb(" + Math.round(e($.rgb[0] * $.k, 0, 255)) + "," + Math.round(e($.rgb[1] * $.k, 0, 255)) + "," + Math.round(e($.rgb[2] * $.k, 0, 255)) + ")";
T.fillStyle = aa; T.strokeStyle = aa; T.lineWidth = 0.6; T.fill(); T.stroke();
});
try { return S.toDataURL("image/png"); } catch ($) { return ""; }
}
function H(O, P) { return [O[0] - P[0], O[1] - P[1], O[2] - P[2]]; }
function I(O) { var P = Math.sqrt(O[0] * O[0] + O[1] * O[1] + O[2] * O[2]) || 1; return [O[0] / P, O[1] / P, O[2] / P]; }
function J(O, P) { return [O[1] * P[2] - O[2] * P[1], O[2] * P[0] - O[0] * P[2], O[0] * P[1] - O[1] * P[0]]; }
function K(O, P) { var Q = H(O, P); return Math.sqrt(Q[0] * Q[0] + Q[1] * Q[1] + Q[2] * Q[2]); }
function L(O, P, Q, R, S) {
S = S || {}; var T = S.seg || 12, U = [], V = [], W, X, Y = Q.length;
function Z(va) { return Array.isArray(R) ? R[va] : R; }
if (S.suave && Y > 2) { for (W = 0; W + 1 < Y; W++) { var _ = Q[Math.max(0, W - 1)], $ = Q[W], aa = Q[W + 1], ba = Q[Math.min(Y - 1, W + 2)]; for (X = 0; X < S.suave; X++) { var ca = X / S.suave, da = [0, 1, 2].map(function (va) { return 0.5 * (2 * $[va] + (aa[va] - _[va]) * ca + (2 * _[va] - 5 * $[va] + 4 * aa[va] - ba[va]) * ca * ca + (3 * $[va] - _[va] - 3 * aa[va] + ba[va]) * ca * ca * ca); }); U.push(da); V.push(Z(W) + (Z(W + 1) - Z(W)) * ca); } } U.push(Q[Y - 1]); V.push(Z(Y - 1)); }
else { U = Q.slice(); V = Q.map(function (va, wa) { return Z(wa); }); }
var ea = [], fa = U.length, ga = [0.35, 0.72, 0.94], ha = null;
function ia(va) { return I(H(U[Math.min(fa - 1, va + 1)], U[Math.max(0, va - 1)])); }
var ja = ia(0), ka = ia(fa - 1);
if (!S.reto) [0.97, 0.7, 0.35].forEach(function (va) { ea.push({ p: [0, 1, 2].map(function (wa) { return U[0][wa] - ja[wa] * V[0] * va; }), r: V[0] * Math.sqrt(1 - va * va), t: ja }); });
for (W = 0; W < fa; W++) ea.push({ p: U[W], r: V[W], t: ia(W) });
if (!S.reto) ga.forEach(function (va, wa) { var xa = [0.35, 0.7, 0.97][wa]; ea.push({ p: [0, 1, 2].map(function (ya) { return U[fa - 1][ya] + ka[ya] * V[fa - 1] * xa; }), r: V[fa - 1] * Math.sqrt(1 - xa * xa), t: ka }); });
var la = [], ma = [];
ea.forEach(function (va) {
var wa = ha || (Math.abs(va.t[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]), xa = I(J(wa, va.t)), ya = J(va.t, xa); ha = ya;
for (var za = 0; za < T; za++) { var Aa = za / T * 2 * Math.PI, Ba = Math.cos(Aa) * va.r * (S.ex ? S.ex[0] : 1), Ca = Math.sin(Aa) * va.r * (S.ex ? S.ex[1] : 1); la.push(va.p[0] + xa[0] * Ba + ya[0] * Ca, va.p[1] + xa[1] * Ba + ya[1] * Ca, va.p[2] + xa[2] * Ba + ya[2] * Ca); }
});
for (W = 0; W + 1 < ea.length; W++) for (X = 0; X < T; X++) { var na = (X + 1) % T, oa = W * T + X, pa = W * T + na, qa = (W + 1) * T + X, ra = (W + 1) * T + na; ma.push(oa, pa, ra, oa, ra, qa); }
var sa = la.length / 3; la.push(ea[0].p[0], ea[0].p[1], ea[0].p[2]); for (X = 0; X < T; X++) ma.push(sa, (X + 1) % T, X);
var ta = ea.length - 1, ua = la.length / 3; la.push(ea[ta].p[0], ea[ta].p[1], ea[ta].p[2]); for (X = 0; X < T; X++) ma.push(ua, ta * T + X, ta * T + (X + 1) % T);
O._add(P, la, ma, {});
}
function M(O, P, Q, R, S, T, U, V, W) {
var X = [], Y = [], Z, _; V = V || 36; W = W || 10;
for (Z = 0; Z < V; Z++) for (_ = 0; _ < W; _++) { var $ = Z / V * 2 * Math.PI, aa = _ / W * 2 * Math.PI, ba = T + U * Math.cos(aa); X.push(Q + U * Math.sin(aa), R + ba * Math.sin($), S + ba * Math.cos($)); }
for (Z = 0; Z < V; Z++) for (_ = 0; _ < W; _++) { var ca = (Z + 1) % V, da = (_ + 1) % W; Y.push(Z * W + _, ca * W + _, ca * W + da, Z * W + _, ca * W + da, Z * W + da); }
O._add(P, X, Y, {});
}
var N = {
cena: z, sorteio: o, contornoRR: x, contornoElipse: y, miniatura: G, _trisMini: F, _luzMini: E, num: d, cl: e,
malhaCaixaR: s, malhaCaixa: r, areaSinal: u, orelha: v, tubo: L, anel: M
};
a.Mob = N;
if (typeof module !== "undefined" && module.exports) module.exports = N;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
