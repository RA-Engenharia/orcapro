/*RA:bacdf9030b9387210be29ff23eac55d6:8b03b8717919db113d2d422fe3b5c6c3*/
(function (a) {
"use strict";
var b = {};
var c = { "Dicotiledônea C40, 2ª categoria": 19.5e6, "Conífera C25": 8.5e6 };
var d = { "Dicotiledônea C40, 2ª categoria": 10.0, "Conífera C25": 6.0 };
var e = { "+X": [0, 1], "-X": [0, -1], "+Y": [1, 1], "-Y": [1, -1], "+Z": [2, 1], "-Z": [2, -1] };
function f(T, U) { return [T[0] - U[0], T[1] - U[1], T[2] - U[2]]; }
function g(T, U) { return T[0] * U[0] + T[1] * U[1] + T[2] * U[2]; }
function h(T, U) {
return [T[1] * U[2] - T[2] * U[1], T[2] * U[0] - T[0] * U[2], T[0] * U[1] - T[1] * U[0]];
}
function i(T) { return Math.sqrt(g(T, T)); }
function j(T) { var U = i(T); return [T[0] / U, T[1] / U, T[2] / U]; }
function k(T, U, V) {
var W = T.secoes[U];
if (!W) throw new Error("Seção '" + U + "' não existe em modelo.secoes");
var X = (W.E_MPa || 0) * 1000.0;
if (!X) {
X = V[W.material];
if (!X) throw new Error("Seção '" + U + "': sem E_MPa e material '" + W.material + "' sem E na tabela");
}
var Y = (W.nu !== undefined && W.nu !== null) ? X / (2 * (1 + W.nu)) : X / 16.0;
return { E: X, G: Y, b: W.b_cm / 100.0, h: W.h_cm / 100.0 };
}
function l() {
var T = [], U;
for (U = 0; U < 12; U++) T.push(new Float64Array(12));
return T;
}
function m(T, U) {
var V = T.length, W = U[0].length, X, Y, Z, _, $, aa;
var ba = [], ca = [];
for (X = 0; X < V; X++) { ba.push(T[X].slice()); ca.push(U[X].slice()); }
for (X = 0; X < V; X++) {
_ = X;
for (Y = X + 1; Y < V; Y++) if (Math.abs(ba[Y][X]) > Math.abs(ba[_][X])) _ = Y;
if (Math.abs(ba[_][X]) < 1e-300) throw new Error("Liberação singular na condensação da barra");
$ = ba[X]; ba[X] = ba[_]; ba[_] = $; $ = ca[X]; ca[X] = ca[_]; ca[_] = $;
for (Y = X + 1; Y < V; Y++) {
aa = ba[Y][X] / ba[X][X];
for (Z = X; Z < V; Z++) ba[Y][Z] -= aa * ba[X][Z];
for (Z = 0; Z < W; Z++) ca[Y][Z] -= aa * ca[X][Z];
}
}
for (X = V - 1; X >= 0; X--) {
for (Z = 0; Z < W; Z++) {
$ = ca[X][Z];
for (Y = X + 1; Y < V; Y++) $ -= ba[X][Y] * ca[Y][Z];
ca[X][Z] = $ / ba[X][X];
}
}
return ca;
}
function n(T, U, V, W, X, Y, Z) {
var _ = W * X, $ = W * X * X * X / 12, aa = X * W * W * W / 12;
var ba = Math.max(W, X), ca = Math.min(W, X);
var da = ba * Math.pow(ca, 3) * (1 / 3 - 0.21 * ca / ba * (1 - Math.pow(ca, 4) / (12 * Math.pow(ba, 4))));
var ea = l(), fa, ga;
function ha(Da, Ea) {
for (fa = 0; fa < Da.length; fa++) for (ga = 0; ga < Da.length; ga++) ea[Da[fa]][Da[ga]] += Ea[fa][ga];
}
var ia = U * _ / T, ja = V * da / T;
ha([0, 6], [[ia, -ia], [-ia, ia]]);
ha([3, 9], [[ja, -ja], [-ja, ja]]);
var ka = [[aa, [1, 5, 7, 11], 1], [$, [2, 4, 8, 10], -1]], la, ma, na, oa, pa, qa;
for (la = 0; la < 2; la++) {
ma = ka[la][0]; na = ka[la][1]; oa = ka[la][2];
var ra = Z ? 12 * U * ma / (5 / 6 * V * _ * T * T) : 0;
pa = U * ma / ((1 + ra) * T * T * T);
qa = [[12, 6 * T * oa, -12, 6 * T * oa], [6 * T * oa, (4 + ra) * T * T, -6 * T * oa, (2 - ra) * T * T],
[-12, -6 * T * oa, 12, -6 * T * oa], [6 * T * oa, (2 - ra) * T * T, -6 * T * oa, (4 + ra) * T * T]];
for (fa = 0; fa < 4; fa++) for (ga = 0; ga < 4; ga++) qa[fa][ga] *= pa;
ha(na, qa);
}
if (Y && Y.length) {
var sa = [], ta, ua;
for (ta = 0; ta < 12; ta++) if (Y.indexOf(ta) < 0) sa.push(ta);
var va = [], wa = [], xa;
for (ta = 0; ta < Y.length; ta++) {
xa = [];
for (ua = 0; ua < Y.length; ua++) xa.push(ea[Y[ta]][Y[ua]]);
va.push(xa);
}
var ya = [];
for (ta = 0; ta < Y.length; ta++) {
xa = [];
for (ua = 0; ua < sa.length; ua++) xa.push(ea[Y[ta]][sa[ua]]);
ya.push(xa);
}
var za = m(va, ya), Aa = l(), Ba, Ca;
for (ta = 0; ta < sa.length; ta++) {
for (ua = 0; ua < sa.length; ua++) {
Ba = ea[sa[ta]][sa[ua]];
for (Ca = 0; Ca < Y.length; Ca++) Ba -= ea[sa[ta]][Y[Ca]] * za[Ca][ua];
Aa[sa[ta]][sa[ua]] = Ba;
}
}
ea = Aa;
}
return ea;
}
function o(T, U, V) {
var W = f(U, T), X = i(W), Y = [W[0] / X, W[1] / X, W[2] / X], Z;
if (V) {
var _ = [V[0], V[1], V[2]], $ = g(_, Y);
Z = [_[0] - $ * Y[0], _[1] - $ * Y[1], _[2] - $ * Y[2]];
} else {
var aa = Math.abs(Y[2]) < 0.95 ? [0, 0, 1.0] : [1.0, 0, 0];
Z = h(aa, Y);
}
Z = j(Z);
var ba = h(Y, Z);
return { R: [Y, Z, ba], L: X };
}
function p(T, U) {
var V = l(), W = l(), X, Y, Z, _, $, aa, ba, ca;
for (X = 0; X < 12; X++) {
for (Y = 0; Y < 12; Y++) {
$ = Y - (Y % 3); aa = 0;
for (Z = 0; Z < 3; Z++) aa += T[X][$ + Z] * U[Z][Y % 3];
V[X][Y] = aa;
}
}
for (X = 0; X < 12; X++) {
_ = X - (X % 3);
for (Y = 0; Y < 12; Y++) {
aa = 0;
for (Z = 0; Z < 3; Z++) aa += U[Z][X % 3] * V[_ + Z][Y];
W[X][Y] = aa;
}
}
return W;
}
function q(T, U, V) {
var W = 3 * V, X = [], Y = [], Z, _, $, aa, ba, ca;
for (Z = 0; Z < W; Z++) { X.push(new Float64Array(W)); Y.push(new Float64Array(W)); }
for (Z = 0; Z < W; Z++) {
for (_ = 0; _ < W; _++) {
ca = _ - (_ % 3); aa = 0;
for ($ = 0; $ < 3; $++) aa += T[Z][ca + $] * U[$][_ % 3];
X[Z][_] = aa;
}
}
for (Z = 0; Z < W; Z++) {
ba = Z - (Z % 3);
for (_ = 0; _ < W; _++) {
aa = 0;
for ($ = 0; $ < 3; $++) aa += U[$][Z % 3] * X[ba + $][_];
Y[Z][_] = aa;
}
}
return Y;
}
var r = 1 / Math.sqrt(3), s = [[-r, -r], [r, -r], [r, r], [-r, r]];
var t = [-1, 1, 1, -1], u = [-1, -1, 1, 1];
function v(T, U, V, W) {
var X = [], Y = [], Z = [], _, $ = 0, aa = 0, ba = 0, ca = 0;
for (_ = 0; _ < 4; _++) {
X.push(0.25 * (1 + t[_] * T) * (1 + u[_] * U));
Y.push(0.25 * t[_] * (1 + u[_] * U));
Z.push(0.25 * u[_] * (1 + t[_] * T));
}
for (_ = 0; _ < 4; _++) { $ += Y[_] * V[_]; aa += Y[_] * W[_]; ba += Z[_] * V[_]; ca += Z[_] * W[_]; }
var da = $ * ca - aa * ba;
if (!(da > 0)) throw new Error("Elemento de casca distorcido ou com nós fora de ordem (det J = " + da + ")");
var ea = ca / da, fa = -aa / da, ga = -ba / da, ha = $ / da, ia = [], ja = [];
for (_ = 0; _ < 4; _++) { ia.push(ea * Y[_] + fa * Z[_]); ja.push(ga * Y[_] + ha * Z[_]); }
return { N: X, Nxi: Y, Neta: Z, j11: $, j12: aa, j21: ba, j22: ca, det: da,
i11: ea, i12: fa, i21: ga, i22: ha, Nx: ia, Ny: ja };
}
function w(T, U, V, W) {
var X = U.det / T.det;
var Y = U.i11 * (-2 * V) * X, Z = U.i21 * (-2 * V) * X;
var _ = U.i12 * (-2 * W) * X, $ = U.i22 * (-2 * W) * X;
return [[Y, _, 0, 0], [0, 0, Z, $], [Z, $, Y, _]];
}
function x(T) {
var U = [new Float64Array(8), new Float64Array(8), new Float64Array(8)], V;
for (V = 0; V < 4; V++) {
U[0][2 * V] = T.Nx[V]; U[1][2 * V + 1] = T.Ny[V];
U[2][2 * V] = T.Ny[V]; U[2][2 * V + 1] = T.Nx[V];
}
return U;
}
function y(T) {
var U = [new Float64Array(12), new Float64Array(12), new Float64Array(12)], V;
for (V = 0; V < 4; V++) {
U[0][3 * V + 2] = T.Nx[V];
U[1][3 * V + 1] = -T.Ny[V];
U[2][3 * V + 1] = -T.Nx[V]; U[2][3 * V + 2] = T.Ny[V];
}
return U;
}
function z(T, U, V, W, X) {
var Y = v(T, U, V, W), Z = new Float64Array(12), _;
var $ = X === 0 ? Y.j11 : Y.j21, aa = X === 0 ? Y.j12 : Y.j22;
for (_ = 0; _ < 4; _++) {
Z[3 * _] = X === 0 ? Y.Nxi[_] : Y.Neta[_];
Z[3 * _ + 1] = -Y.N[_] * aa;
Z[3 * _ + 2] = Y.N[_] * $;
}
return Z;
}
function A(T, U) {
return { A: z(0, 1, T, U, 0), C: z(0, -1, T, U, 0), D: z(1, 0, T, U, 1), B: z(-1, 0, T, U, 1) };
}
function B(T, U, V, W) {
var X = new Float64Array(12), Y = new Float64Array(12), Z, _, $;
for (Z = 0; Z < 12; Z++) {
_ = 0.5 * (1 - W) * U.C[Z] + 0.5 * (1 + W) * U.A[Z];
$ = 0.5 * (1 - V) * U.B[Z] + 0.5 * (1 + V) * U.D[Z];
X[Z] = T.i11 * _ + T.i12 * $;
Y[Z] = T.i21 * _ + T.i22 * $;
}
return [X, Y];
}
function C(T, U, V, W, X) {
var Y = U.length, Z = U[0].length, _ = [], $, aa, ba, ca, da;
for ($ = 0; $ < Y; $++) {
_.push(new Float64Array(Z));
for (ba = 0; ba < Z; ba++) { da = 0; for (aa = 0; aa < Y; aa++) da += V[$][aa] * U[aa][ba]; _[$][ba] = da; }
}
for (ba = 0; ba < Z; ba++) {
for (ca = 0; ca < Z; ca++) {
da = 0;
for ($ = 0; $ < Y; $++) da += U[$][ba] * _[$][ca];
if (da !== 0) T[X ? X[ba] : ba][X ? X[ca] : ca] += W * da;
}
}
}
function D(T, U, V, W, X) {
var Y = [T[1][0] - T[0][0] + T[2][0] - T[3][0], T[1][1] - T[0][1] + T[2][1] - T[3][1], T[1][2] - T[0][2] + T[2][2] - T[3][2]];
var Z = [T[2][0] - T[1][0] + T[3][0] - T[0][0], T[2][1] - T[1][1] + T[3][1] - T[0][1], T[2][2] - T[1][2] + T[3][2] - T[0][2]];
var _ = j(h(Y, Z)), $ = j(Y), aa = h(_, $), ba = [0, 0, 0], ca = [], da = [], ea, fa, ga;
for (ea = 0; ea < 4; ea++) for (fa = 0; fa < 3; fa++) ba[fa] += T[ea][fa] / 4;
for (ea = 0; ea < 4; ea++) { ca.push(g(f(T[ea], ba), $)); da.push(g(f(T[ea], ba), aa)); }
var ha = U / (1 - V * V) * W, ia = U / (2 * (1 + V)), ja = U * W * W * W / (12 * (1 - V * V)), ka = 5 / 6 * ia * W;
var la = [[ha, V * ha, 0], [V * ha, ha, 0], [0, 0, (1 - V) / 2 * ha]];
var ma = [[ja, V * ja, 0], [V * ja, ja, 0], [0, 0, (1 - V) / 2 * ja]];
var na = [[ka, 0], [0, ka]], oa = (X === undefined ? 1e-3 : X) * ia * W;
var pa = v(0, 0, ca, da), qa = A(ca, da);
var ra = [], sa = [], ta = [], ua = [];
for (ea = 0; ea < 8; ea++) ra.push(new Float64Array(8));
for (ea = 0; ea < 24; ea++) ua.push(new Float64Array(24));
for (ea = 0; ea < 4; ea++) ta.push(new Float64Array(4));
var va = [];
for (ea = 0; ea < 12; ea++) va.push(new Float64Array(12));
var wa = [], xa = [];
for (ea = 0; ea < 4; ea++) { wa.push(6 * ea + 2, 6 * ea + 3, 6 * ea + 4); xa.push(6 * ea, 6 * ea + 1, 6 * ea + 5); }
for (ga = 0; ga < 4; ga++) {
var ya = s[ga][0], za = s[ga][1], Aa = v(ya, za, ca, da), Ba = x(Aa), Ca = w(Aa, pa, ya, za);
var Da = [], Ea;
for (Ea = 0; Ea < 3; Ea++) {
var Fa = new Float64Array(12);
for (fa = 0; fa < 8; fa++) Fa[fa] = Ba[Ea][fa];
for (fa = 0; fa < 4; fa++) Fa[8 + fa] = Ca[Ea][fa];
Da.push(Fa);
}
C(va, Da, la, Aa.det, null);
C(ua, y(Aa), ma, Aa.det, wa);
C(ua, B(Aa, qa, ya, za), na, Aa.det, wa);
var Ga = new Float64Array(12);
for (ea = 0; ea < 4; ea++) { Ga[3 * ea] = 0.5 * Aa.Ny[ea]; Ga[3 * ea + 1] = -0.5 * Aa.Nx[ea]; Ga[3 * ea + 2] = Aa.N[ea]; }
C(ua, [Ga], [[oa]], Aa.det, xa);
}
var Ha = [], Ia, Ja;
for (ea = 0; ea < 4; ea++) {
Ha.push([]);
for (Ja = 0; Ja < 4; Ja++) ta[ea][Ja] = va[8 + ea][8 + Ja];
for (Ja = 0; Ja < 8; Ja++) Ha[ea].push(va[8 + ea][Ja]);
}
var Ka = []; for (ea = 0; ea < 4; ea++) Ka.push(Array.prototype.slice.call(ta[ea]));
Ia = m(Ka, Ha);
for (ea = 0; ea < 8; ea++) {
for (Ja = 0; Ja < 8; Ja++) {
var La = va[ea][Ja];
for (fa = 0; fa < 4; fa++) La -= va[ea][8 + fa] * Ia[fa][Ja];
ua[6 * (ea >> 1) + (ea & 1)][6 * (Ja >> 1) + (Ja & 1)] += La;
}
}
var Ma = [$, aa, _];
return { K: q(ua, Ma, 8), R: Ma, xl: ca, yl: da, Xc: Ia, DM: la, DB: ma, DS: na, tp: qa, q0: pa, t: W };
}
function E(T, U, V, W) {
V = V || 0; W = W || 0;
var X = new Float64Array(24), Y, Z, _, $, aa;
for (Y = 0; Y < 8; Y++) for (Z = 0; Z < 3; Z++) { var ba = 0; for (_ = 0; _ < 3; _++) ba += T.R[Z][_] * U[3 * Y + _]; X[3 * Y + Z] = ba; }
var ca = v(V, W, T.xl, T.yl), da = [], ea = [];
for (Y = 0; Y < 4; Y++) { da.push(X[6 * Y], X[6 * Y + 1]); ea.push(X[6 * Y + 2], X[6 * Y + 3], X[6 * Y + 4]); }
var fa = [];
for (aa = 0; aa < 4; aa++) { var ga = 0; for (Y = 0; Y < 8; Y++) ga -= T.Xc[aa][Y] * da[Y]; fa.push(ga); }
var ha = x(ca), ia = w(ca, T.q0, V, W), ja = [0, 0, 0], ka = [0, 0, 0], la = [0, 0];
for ($ = 0; $ < 3; $++) {
for (Y = 0; Y < 8; Y++) ja[$] += ha[$][Y] * da[Y];
for (Y = 0; Y < 4; Y++) ja[$] += ia[$][Y] * fa[Y];
}
var ma = y(ca), na = B(ca, T.tp, V, W);
for ($ = 0; $ < 3; $++) for (Y = 0; Y < 12; Y++) ka[$] += ma[$][Y] * ea[Y];
for ($ = 0; $ < 2; $++) for (Y = 0; Y < 12; Y++) la[$] += na[$][Y] * ea[Y];
function oa(pa, qa) { return pa.map(function (ra) { var sa = 0; for (var ta = 0; ta < qa.length; ta++) sa += ra[ta] * qa[ta]; return sa; }); }
return { N: oa(T.DM, ja), M: oa(T.DB, ka), Q: oa(T.DS, la), eps: ja, kap: ka, gam: la };
}
function F(T, U, V) {
var W = U.length, X, Y, Z, _;
for (X = 0; X < W; X++) {
_ = T[U[X]];
for (Y = 0; Y < W; Y++) {
Z = V[X][Y];
if (Z !== 0) _.set(U[Y], (_.get(U[Y]) || 0) + Z);
}
}
}
function G(T, U, V, W) {
var X = f(V[T[T.length - 1]], V[T[0]]);
X[2] = 0; X = j(X);
function Y(Ea) { return g(V[Ea], X); }
function Z(Ea, Fa) { return Y(Ea) - Y(Fa); }
T = T.slice().sort(Z); U = U.slice().sort(Z);
function _(Ea) {
var Fa = Y(Ea[0]), Ga = Y(Ea[Ea.length - 1]) - Fa;
return Ea.map(function (Ha) { return Ga > 0 ? (Y(Ha) - Fa) / Ga : 0; });
}
var $ = _(T), aa = _(U), ba = T.length, ca = U.length, da, ea, fa;
var ga = 0.5 * (Y(T[ba - 1]) - Y(T[0]) + Y(U[ca - 1]) - Y(U[0])), ha = Math.min(0.3 * W, 0.06);
var ia = [], ja = new Int32Array(ba).fill(-1), ka = new Int32Array(ca).fill(-1);
for (ea = 0; ea < ba; ea++) for (fa = 0; fa < ca; fa++) {
var la = Math.abs($[ea] - aa[fa]) * ga;
if (la < ha || (ea === 0 && fa === 0) || (ea === ba - 1 && fa === ca - 1)) ia.push([((ea === 0 && fa === 0) || (ea === ba - 1 && fa === ca - 1)) ? -1 : la, ea, fa]);
}
ia.sort(function (Ea, Fa) { return Ea[0] - Fa[0]; });
for (da = 0; da < ia.length; da++) {
ea = ia[da][1]; fa = ia[da][2];
if (ja[ea] >= 0 || ka[fa] >= 0) continue;
var ma = false, na;
for (na = 0; na < ba && !ma; na++) if (ja[na] >= 0 && ((na < ea) !== (ja[na] < fa))) ma = true;
if (!ma) { ja[ea] = fa; ka[fa] = ea; }
}
var oa = [];
var pa = [];
for (ea = 0; ea < ba; ea++) if (ja[ea] >= 0) pa.push([ea, ja[ea]]);
for (da = 0; da < pa.length; da++) {
var qa = pa[da];
oa.push({ xib: $[qa[0]], xit: aa[qa[1]], nb: T[qa[0]], nt: U[qa[1]] });
if (da === pa.length - 1) break;
var ra = pa[da + 1], sa = [];
for (ea = qa[0] + 1; ea < ra[0]; ea++) sa.push({ u: ($[ea] - $[qa[0]]) / ($[ra[0]] - $[qa[0]]), b: ea, t: -1 });
for (fa = qa[1] + 1; fa < ra[1]; fa++) sa.push({ u: (aa[fa] - aa[qa[1]]) / (aa[ra[1]] - aa[qa[1]]), b: -1, t: fa });
sa.sort(function (Ea, Fa) { return Ea.u - Fa.u; });
for (ea = 0; ea < sa.length; ea++) {
var ta = sa[ea], ua = Math.min(Math.max(ta.u, 1e-6), 1 - 1e-6);
oa.push({ xib: ta.b >= 0 ? $[ta.b] : $[qa[0]] + ua * ($[ra[0]] - $[qa[0]]),
xit: ta.t >= 0 ? aa[ta.t] : aa[qa[1]] + ua * (aa[ra[1]] - aa[qa[1]]),
nb: ta.b >= 0 ? T[ta.b] : -1, nt: ta.t >= 0 ? U[ta.t] : -1 });
}
}
function va(Ea, Fa, Ga) {
var Ha = 0;
while (Ha < Fa.length - 2 && Ga > Fa[Ha + 1]) Ha++;
var Ia = Fa[Ha + 1] > Fa[Ha] ? (Ga - Fa[Ha]) / (Fa[Ha + 1] - Fa[Ha]) : 0, Ja = V[Ea[Ha]], Ka = V[Ea[Ha + 1]];
return [Ja[0] + Ia * (Ka[0] - Ja[0]), Ja[1] + Ia * (Ka[1] - Ja[1]), Ja[2] + Ia * (Ka[2] - Ja[2])];
}
var wa = [];
for (da = 0; da < oa.length; da++) {
var xa = oa[da];
xa.pb = xa.nb >= 0 ? V[xa.nb] : va(T, $, xa.xib);
xa.pt = xa.nt >= 0 ? V[xa.nt] : va(U, aa, xa.xit);
if (da > 0) {
var ya = oa[da - 1], za = 0.5 * (i(f(xa.pb, ya.pb)) + i(f(xa.pt, ya.pt))), Aa = Math.max(1, Math.ceil(za / W - 1e-9)), Ba;
for (Ba = 1; Ba < Aa; Ba++) {
var Ca = Ba / Aa;
wa.push({ pb: va(T, $, ya.xib + Ca * (xa.xib - ya.xib)), pt: va(U, aa, ya.xit + Ca * (xa.xit - ya.xit)), nb: -1, nt: -1 });
}
}
wa.push(xa);
}
var Da = 0;
for (da = 0; da < wa.length; da++) Da += i(f(wa[da].pt, wa[da].pb)) / wa.length;
return { colunas: wa, ny: Math.max(1, Math.ceil(Da / W - 1e-9)) };
}
b.montar = function (T, U, V) {
V = V || {};
var W = V.E_MAT || c;
var X = V.regularizacao === undefined ? 1e-6 : V.regularizacao;
var Y = V.placa || "barras";
if (Y !== "barras" && Y !== "casca") throw new Error("opcoes.placa deve ser \"barras\" ou \"casca\"");
var Z = T.nos.length, _ = 6 * Z, $ = {}, aa = [], ba, ca, da;
for (da = 0; da < Z; da++) {
var ea = T.nos[da];
$[ea.id] = da;
aa.push([ea.x, ea.y, ea.z]);
}
var fa = [];
for (da = 0; da < _; da++) fa.push(new Map());
var ga = [], ha = 0, ia = {}, ja = [], ka = [];
var la = !!V.cortante;
function ma(gb, hb, ib, jb, kb, lb, mb, nb) {
var ob = o(aa[gb], aa[hb], nb);
var pb = p(n(ob.L, ib, jb, kb, lb, mb, la), ob.R);
var qb = [], rb, sb, tb, ub;
for (rb = 0; rb < 6; rb++) qb.push(6 * gb + rb);
for (rb = 0; rb < 6; rb++) qb.push(6 * hb + rb);
for (rb = 0; rb < 12; rb++) {
ub = fa[qb[rb]];
for (sb = 0; sb < 12; sb++) {
tb = pb[rb][sb];
if (tb !== 0) ub.set(qb[sb], (ub.get(qb[sb]) || 0) + tb);
}
}
ga.push([gb, hb]);
ha++;
}
var na = {};
for (da = 0; da < T.barras.length; da++) {
var oa = T.barras[da];
na[oa.id] = oa;
if ($[oa.i] === undefined || $[oa.j] === undefined) throw new Error("Barra " + oa.id + " liga nó inexistente");
ba = $[oa.i]; ca = $[oa.j];
var pa = k(T, oa.grupo, W);
if (oa.garfo_fim) ma(ba, ca, pa.E, pa.G, pa.b, pa.h, [10], oa.rot_livre);
else if (oa.art_ini) ma(ba, ca, pa.E, pa.G, pa.b, pa.h, [4, 5], null);
else ma(ba, ca, pa.E, pa.G, pa.b, pa.h, [], null);
}
var qa = U ? (U.placas || U) : [];
var ra = 0, sa;
for (sa = 0; sa < qa.length; sa++) {
var ta = qa[sa], ua = [], va = Infinity, wa = -Infinity;
for (da = 0; da < ta.vertices.length; da++) {
if ($[ta.vertices[da]] === undefined) throw new Error("Placa " + ta.painel + ": vértice " + ta.vertices[da] + " inexistente");
ua.push($[ta.vertices[da]]);
va = Math.min(va, aa[ua[da]][2]); wa = Math.max(wa, aa[ua[da]][2]);
}
var xa = (va + wa) / 2, ya = [], za = [];
for (da = 0; da < ua.length; da++) { if (aa[ua[da]][2] < xa) ya.push(ua[da]); else za.push(ua[da]); }
var Aa = f(aa[ya[ya.length - 1]], aa[ya[0]]);
Aa[2] = 0; Aa = j(Aa);
var Ba = function (gb) { return g(aa[gb], Aa); };
var Ca = function (gb, hb) { return Ba(gb) - Ba(hb); };
ya.sort(Ca); za.sort(Ca);
var Da = ta.E_MPa * 1000.0, Ea = Da / 2.6, Fa = ta.t_m, Ga = 0, Ha = 0, Ia = [];
if (Y === "casca") {
var Ja = (ta.nu === undefined || ta.nu === null) ? 0.3 : ta.nu;
var Ka = G(ya, za, aa, V.malha || 0.3), La = Ka.colunas, Ma = Ka.ny, Na = [], Oa, Pa;
for (Oa = 0; Oa < La.length; Oa++) {
Na.push([]);
for (Pa = 0; Pa <= Ma; Pa++) {
if (Pa === 0 && La[Oa].nb >= 0) Na[Oa].push(La[Oa].nb);
else if (Pa === Ma && La[Oa].nt >= 0) Na[Oa].push(La[Oa].nt);
else {
var Qa = Pa / Ma, Ra = La[Oa].pb, Sa = La[Oa].pt;
aa.push([Ra[0] + Qa * (Sa[0] - Ra[0]), Ra[1] + Qa * (Sa[1] - Ra[1]), Ra[2] + Qa * (Sa[2] - Ra[2])]);
for (da = 0; da < 6; da++) fa.push(new Map());
ia[aa.length - 1] = "placa PN-" + ta.painel + " (nó interno " + Oa + "," + Pa + ")";
Na[Oa].push(aa.length - 1);
}
}
}
var Ta = [];
for (Oa = 0; Oa < La.length - 1; Oa++) {
for (Pa = 0; Pa < Ma; Pa++) {
var Ua = [Na[Oa][Pa], Na[Oa + 1][Pa], Na[Oa + 1][Pa + 1], Na[Oa][Pa + 1]];
var Va = D([aa[Ua[0]], aa[Ua[1]], aa[Ua[2]], aa[Ua[3]]], Da, Ja, Fa, V.drilling);
var Wa = [];
for (da = 0; da < 4; da++) for (Za = 0; Za < 6; Za++) Wa.push(6 * Ua[da] + Za);
F(fa, Wa, Va.K);
Ta.push({ nos: Ua, el: Va });
ga.push([Ua[0], Ua[1]], [Ua[1], Ua[2]], [Ua[2], Ua[3]]);
ha++;
}
}
ja.push({ painel: ta.painel, elementos: Ta, colunas: La.length, linhas: Ma });
ra++;
continue;
}
while (Ga < ya.length - 1 || Ha < za.length - 1) {
if (Ha === za.length - 1 || (Ga < ya.length - 1 && Ba(ya[Ga + 1]) <= Ba(za[Ha + 1]))) {
Ia.push([ya[Ga], ya[Ga + 1], za[Ha]]); Ga++;
} else {
Ia.push([ya[Ga], za[Ha + 1], za[Ha]]); Ha++;
}
}
var Xa = {}, Ya, Za, _a, $a, ab, bb, cb;
for (da = 0; da < Ia.length; da++) {
Ya = Ia[da];
for (Za = 0; Za < 3; Za++) {
$a = Ya[Za]; ab = Ya[(Za + 1) % 3];
bb = $a + "," + ab; cb = ab + "," + $a;
if (Xa[bb] || Xa[cb] || $a === ab) continue;
Xa[bb] = true;
ma($a, ab, Da, Ea, Fa, Fa, [], null);
ka.push([$a, ab, Da, Ea, Fa]);
}
}
ra++;
}
Z = aa.length; _ = 6 * Z;
var db = new Uint8Array(_), eb = [];
for (da = 0; da < T.apoios.length; da++) {
var fb = $[T.apoios[da].no];
if (fb === undefined) throw new Error("Apoio no nó inexistente " + T.apoios[da].no);
for (ca = 0; ca < 6; ca++) db[6 * fb + ca] = 1;
eb.push(fb);
}
return { modelo: T, nn: Z, nd: _, X: aa, ID: $, rows: fa, arestas: ga, barraPorId: na,
fixo: db, apoiadas: eb, nPlacas: ra, nElementos: ha, reg: X,
gama: V.gama || d, E_MAT: W, placa: Y, cascas: ja, rotulo: ia, cortante: la,
barrasPlaca: ka };
};
b.cargas = function (T, U, V) {
V = V || {};
var W = V.gama || T.gama, X = T.modelo, Y = T.X, Z = T.ID;
var _ = Object.keys(U.hipoteses).sort(function (Ba, Ca) { return parseInt(Ba, 10) - parseInt(Ca, 10); });
var $ = ["PP"], aa, ba;
for (aa = 0; aa < _.length; aa++) $.push(U.hipoteses[_[aa]]);
var ca = [], da = {}, ea = [], fa = [];
for (ba = 0; ba < $.length; ba++) { ca.push(new Float64Array(T.nd)); da[$[ba]] = 0; ea.push({}); fa.push({}); }
var ga = V.cargaNodal === "consistente";
if (V.cargaNodal && !ga && V.cargaNodal !== "alavanca") throw new Error("opcoes.cargaNodal deve ser \"alavanca\" ou \"consistente\"");
function ha(Ba, Ca, Da, Ea) {
var Fa = T.barraPorId[Ba];
if (!Fa) throw new Error("Carga em barra inexistente: " + Ba);
var Ga = Z[Fa.i], Ha = Z[Fa.j], Ia = i(f(Y[Ha], Y[Ga]));
var Ja = Math.min(Math.max(Ca / Ia, 0.0), 1.0), Ka;
for (Ka = 0; Ka < 3; Ka++) { ca[Ea][6 * Ga + Ka] += Da[Ka] * (1 - Ja); ca[Ea][6 * Ha + Ka] += Da[Ka] * Ja; }
}
function ia(Ba, Ca, Da) {
var Ea = T.barraPorId[Ba];
if (!Ea) throw new Error("Carga em barra inexistente: " + Ba);
var Fa = Z[Ea.i], Ga = Z[Ea.j], Ha = o(Y[Fa], Y[Ga], Ea.garfo_fim ? Ea.rot_livre : null), Ia = Ha.L, Ja = Ha.R;
var Ka = new Float64Array(12), La, Ma, Na, Oa;
for (La = 0; La < Ca.length; La++) {
var Pa = Math.min(Math.max(Ca[La][0] / Ia, 0), 1), Qa = Ca[La][1], Ra = [0, 0, 0];
for (Ma = 0; Ma < 3; Ma++) for (Na = 0; Na < 3; Na++) Ra[Ma] += Ja[Ma][Na] * Qa[Na];
var Sa = 1 - 3 * Pa * Pa + 2 * Pa * Pa * Pa, Ta = Ia * (Pa - 2 * Pa * Pa + Pa * Pa * Pa),
Ua = 3 * Pa * Pa - 2 * Pa * Pa * Pa, Va = Ia * (-Pa * Pa + Pa * Pa * Pa);
Ka[0] += Ra[0] * (1 - Pa); Ka[6] += Ra[0] * Pa;
Ka[1] += Ra[1] * Sa; Ka[5] += Ra[1] * Ta; Ka[7] += Ra[1] * Ua; Ka[11] += Ra[1] * Va;
Ka[2] += Ra[2] * Sa; Ka[4] -= Ra[2] * Ta; Ka[8] += Ra[2] * Ua; Ka[10] -= Ra[2] * Va;
}
var Wa = Ea.garfo_fim ? [10] : (Ea.art_ini ? [4, 5] : []);
if (Wa.length) {
var Xa = k(X, Ea.grupo, V.E_MAT || c), Ya = n(Ia, Xa.E, Xa.G, Xa.b, Xa.h, [], T.cortante), Za = [], _a = [];
for (Oa = 0; Oa < Wa.length; Oa++) { Za.push(Wa.map(function (fb) { return Ya[Wa[Oa]][fb]; })); _a.push([Ka[Wa[Oa]]]); }
var $a = m(Za, _a);
for (Ma = 0; Ma < 12; Ma++) {
if (Wa.indexOf(Ma) >= 0) continue;
for (Oa = 0; Oa < Wa.length; Oa++) Ka[Ma] -= Ya[Ma][Wa[Oa]] * $a[Oa][0];
}
for (Oa = 0; Oa < Wa.length; Oa++) Ka[Wa[Oa]] = 0;
}
var ab = fa[Da][Ba] || (fa[Da][Ba] = new Float64Array(12));
for (Ma = 0; Ma < 12; Ma++) ab[Ma] += Ka[Ma];
for (var bb = 0; bb < 4; bb++) {
var cb = bb < 2 ? Fa : Ga, db = (bb % 2) * 3;
for (Na = 0; Na < 3; Na++) {
var eb = 0;
for (Ma = 0; Ma < 3; Ma++) eb += Ja[Ma][Na] * Ka[3 * bb + Ma];
ca[Da][6 * cb + db + Na] += eb;
}
}
}
var ja = [[-Math.sqrt(0.6), 5 / 9], [0, 8 / 9], [Math.sqrt(0.6), 5 / 9]];
function ka(Ba, Ca, Da, Ea, Fa) {
var Ga = [], Ha = 0.5 * (Ca + Da), Ia = 0.5 * (Da - Ca), Ja;
(ea[Fa][Ba] = ea[Fa][Ba] || []).push({ t: "d", a0: Ca, a1: Da, q: Ea.slice() });
for (Ja = 0; Ja < 3; Ja++) Ga.push([Ha + ja[Ja][0] * Ia, [Ea[0] * ja[Ja][1] * Ia, Ea[1] * ja[Ja][1] * Ia, Ea[2] * ja[Ja][1] * Ia]]);
ia(Ba, Ga, Fa);
}
var la, ma, na, oa, pa;
for (aa = 0; aa < X.barras.length; aa++) {
la = X.barras[aa];
ma = X.secoes[la.grupo];
na = W[ma.material];
if (!na) continue;
oa = i(f(Y[Z[la.j]], Y[Z[la.i]]));
pa = na * ma.b_cm * ma.h_cm / 1e4 * oa;
if (ga) ka(la.id, 0, oa, [0, 0, -pa / oa], 0);
else ha(la.id, oa / 2, [0, 0, -pa], 0);
da.PP += pa;
}
var qa, ra, sa, ta, ua, va, wa, xa, ya, za;
for (aa = 0; aa < U.ops.length; aa++) {
qa = U.ops[aa];
za = U.hipoteses[String(qa.hip)];
ba = $.indexOf(za);
if (ba < 0) throw new Error("Operação de carga com hipótese desconhecida: " + qa.hip);
ra = e[qa.dir];
if (!ra) throw new Error("Direção de carga desconhecida: " + qa.dir);
sa = ra[0]; ta = ra[1];
for (ua = 0; ua < qa.barras.length; ua++) {
la = T.barraPorId[qa.barras[ua]];
if (!la) throw new Error("Carga em barra inexistente: " + qa.barras[ua]);
oa = i(f(Y[Z[la.j]], Y[Z[la.i]]));
if (qa.tipo === "uniforme") { va = 0.0; wa = oa; xa = qa.q * oa; }
else if (qa.tipo === "faixa") { va = qa.a; wa = qa.b; xa = qa.q * (qa.b - qa.a); }
else { va = wa = qa.a; xa = qa.F; }
ya = [0, 0, 0]; ya[sa] = ta * xa;
if (!ga) ha(qa.barras[ua], (va + wa) / 2, ya, ba);
else if (qa.tipo === "uniforme" || qa.tipo === "faixa") {
var Aa = [0, 0, 0]; Aa[sa] = ta * qa.q;
ka(qa.barras[ua], Math.max(0, va), Math.min(oa, wa), Aa, ba);
} else {
(ea[ba][qa.barras[ua]] = ea[ba][qa.barras[ua]] || []).push({ t: "p", a: Math.min(Math.max(va, 0), oa), f: ya.slice() });
ia(qa.barras[ua], [[va, ya]], ba);
}
da[$[ba]] += xa;
}
}
return { hips: $, F: ca, tot: da, consistente: ga, vao: ea, feq: fa };
};
function H(T) {
var U = [], V;
for (V = 0; V < T.nn; V++) U.push(V);
function W($) { while (U[$] !== $) { U[$] = U[U[$]]; $ = U[$]; } return $; }
for (V = 0; V < T.arestas.length; V++) U[W(T.arestas[V][0])] = W(T.arestas[V][1]);
var X = {}, Y;
for (V = 0; V < T.nn; V++) { Y = W(V); (X[Y] = X[Y] || []).push(V); }
var Z = {};
for (V = 0; V < T.apoiadas.length; V++) Z[W(T.apoiadas[V])] = true;
var _ = [];
Object.keys(X).forEach(function ($) { if (!Z[$]) _.push(X[$]); });
return _;
}
function I(T, U) {
return (T.modelo && U < T.modelo.nos.length) ? T.modelo.nos[U].id : "#" + U;
}
function J(T, U) {
var V = T.X[U], W = (T.modelo && U < T.modelo.nos.length) ? "nó " + T.modelo.nos[U].id
: ((T.rotulo && T.rotulo[U]) || "nó #" + U);
return W + " (" + V[0].toFixed(3) + ", " + V[1].toFixed(3) + ", " + V[2].toFixed(3) + ")";
}
function K(T) {
var U = T.length, V = new Int32Array(U), W, X;
for (W = 0; W < U; W++) V[W] = T[W].length;
var Y = new Uint8Array(U), Z = new Int32Array(U).fill(-1), _ = [];
function $(ja) {
var ka = [ja], la = 0, ma = [ja];
Z[ja] = 0;
var na = [ja], oa = 0, pa, qa, ra;
while (la < ka.length) {
pa = ka[la++];
if (Z[pa] > oa) { oa = Z[pa]; na = []; }
if (Z[pa] === oa) na.push(pa);
for (ra = 0; ra < T[pa].length; ra++) {
qa = T[pa][ra];
if (Z[qa] < 0) { Z[qa] = Z[pa] + 1; ka.push(qa); ma.push(qa); }
}
}
for (ra = 0; ra < ma.length; ra++) Z[ma[ra]] = -1;
return { ult: na, ecc: oa };
}
for (W = 0; W < U; W++) {
if (Y[W]) continue;
var aa = W, ba = $(aa), ca, da, ea;
for (ca = 0; ca < 6; ca++) {
da = ba.ult[0];
for (X = 1; X < ba.ult.length; X++) if (V[ba.ult[X]] < V[da]) da = ba.ult[X];
ea = $(da);
if (ea.ecc > ba.ecc) { aa = da; ba = ea; } else break;
}
var fa = [aa], ga = 0, ha, ia;
Y[aa] = 1;
while (ga < fa.length) {
ha = fa[ga++]; _.push(ha);
ia = [];
for (X = 0; X < T[ha].length; X++) if (!Y[T[ha][X]]) { Y[T[ha][X]] = 1; ia.push(T[ha][X]); }
ia.sort(function (ja, ka) { return V[ja] - V[ka]; });
for (X = 0; X < ia.length; X++) fa.push(ia[X]);
}
}
_.reverse();
return _;
}
function L(T, U, V) {
var W = [], X = new Int32Array(T.nd).fill(-1), Y;
for (Y = 0; Y < T.nd; Y++) if (!T.fixo[Y]) { X[Y] = W.length; W.push(Y); }
var Z = W.length, _ = [], $, aa, ba, ca;
for ($ = 0; $ < Z; $++) {
ca = [];
T.rows[W[$]].forEach(function (Aa, Ba) {
var Ca = X[Ba];
if (Ca >= 0 && Ca !== $ && Aa !== 0) ca.push(Ca);
});
_.push(ca);
}
var da = K(_), ea = new Int32Array(Z);
for ($ = 0; $ < Z; $++) ea[da[$]] = $;
var fa = new Int32Array(Z), ga = new Float64Array(Z + 1), ha, ia, ja = 0;
for (ha = 0; ha < Z; ha++) {
ia = ha;
for (aa = 0; aa < _[da[ha]].length; aa++) { var ka = ea[_[da[ha]][aa]]; if (ka < ia) ia = ka; }
fa[ha] = ia; ga[ha] = ja; ja += ha - ia + 1;
}
var la = new Float64Array(ja);
for (ha = 0; ha < Z; ha++) {
var ma = W[da[ha]], na = fa[ha], oa = ga[ha];
T.rows[ma].forEach(function (Aa, Ba) {
var Ca = X[Ba];
if (Ca < 0) return;
var Da = ea[Ca];
if (Da <= ha) la[oa + Da - na] += Aa;
});
la[oa + ha - na] += U + (V ? V(ma) : 0);
}
var pa, qa, ra, sa, ta, ua, va, wa;
for ($ = 0; $ < Z; $++) {
var xa = fa[$], ya = ga[$];
for (pa = xa; pa <= $; pa++) {
ua = fa[pa]; ta = ga[pa];
va = xa > ua ? xa : ua;
sa = la[ya + pa - xa];
for (ra = va; ra < pa; ra++) sa -= la[ya + ra - xa] * la[ta + ra - ua];
if (pa < $) la[ya + pa - xa] = sa / la[ta + pa - ua];
else {
if (!(sa > 0)) {
var za = new Error("Matriz singular (mecanismo) no " + J(T, Math.floor(W[da[$]] / 6)) +
", gdl " + (W[da[$]] % 6) + " (pivô " + sa + ")");
za.mecanismo = true; throw za;
}
la[ya + $ - xa] = Math.sqrt(sa);
}
}
}
return {
livres: W, n: Z,
resolver: function (Aa) {
var Ba = new Float64Array(Z), Ca, Da, Ea, Fa, Ga;
for (Ca = 0; Ca < Z; Ca++) {
Ea = Aa[W[da[Ca]]]; Fa = fa[Ca]; Ga = ga[Ca];
for (Da = Fa; Da < Ca; Da++) Ea -= la[Ga + Da - Fa] * Ba[Da];
Ba[Ca] = Ea / la[Ga + Ca - Fa];
}
for (Ca = Z - 1; Ca >= 0; Ca--) {
Fa = fa[Ca]; Ga = ga[Ca];
Ba[Ca] = Ba[Ca] / la[Ga + Ca - Fa];
for (Da = Fa; Da < Ca; Da++) Ba[Da] -= la[Ga + Da - Fa] * Ba[Ca];
}
var Ha = new Float64Array(T.nd);
for (Ca = 0; Ca < Z; Ca++) Ha[W[da[Ca]]] = Ba[Ca];
return Ha;
}
};
}
function M(T, U) {
var V = new Float64Array(T.nn), W;
for (W = 0; W < T.nn; W++) V[W] = Math.sqrt(U[6 * W] * U[6 * W] + U[6 * W + 1] * U[6 * W + 1] + U[6 * W + 2] * U[6 * W + 2]);
return V;
}
function N(T, U) {
var V = U.slice(0, 15).map(function (X) { return J(T, X[0]) + " desloc " + X[1].toExponential(1) + " m"; });
var W = new Error("MECANISMO: " + U.length + " nó(s) com deslocamento > 100 m (só a mola de 1e-6 os segura). Suspeitos: " + V.join("; "));
W.mecanismo = true; W.nos = U.map(function (X) { return I(T, X[0]); });
return W;
}
function O(T, U) {
var V = U.slice(0, 10).map(function (X) { return X.length + " nó(s), ex. " + J(T, X[0]); });
var W = new Error("MECANISMO: " + U.length + " parte(s) sem apoio: " + V.join("; "));
W.mecanismo = true; W.nos = [].concat.apply([], U.map(function (X) { return X.map(function (Y) { return I(T, Y); }); }));
return W;
}
b.resolver = function (T, U) {
var V = Date.now(), W = H(T);
if (W.length) throw O(T, W);
var X = L(T, T.reg, null), Y = U.hips.length, Z, _ = [], $, aa = [], ba, ca;
for (Z = 0; Z < Y; Z++) {
ba = X.resolver(U.F[Z]);
ca = M(T, ba);
for ($ = 0; $ < T.nn; $++) if (ca[$] > 100.0) aa.push([$, ca[$]]);
if (aa.length) throw N(T, aa.sort(function (ra, sa) { return sa[1] - ra[1]; }));
_.push(ba);
}
var da = {}, ea, fa, ga, ha, ia;
for ($ = 0; $ < T.apoiadas.length; $++) {
var ja = T.apoiadas[$];
if (da[ja]) continue;
da[ja] = [];
for (Z = 0; Z < Y; Z++) da[ja].push([0, 0, 0, 0, 0, 0]);
for (ea = 0; ea < 6; ea++) {
ga = T.rows[6 * ja + ea];
for (Z = 0; Z < Y; Z++) {
ia = 0;
ga.forEach(function (ra, sa) { if (!T.fixo[sa]) ia += ra * _[Z][sa]; });
da[ja][Z][ea] = ia - U.F[Z][6 * ja + ea];
}
}
}
var ka = {}, la = [], ma, na;
for ($ = 0; $ < T.modelo.apoios.length; $++) {
ma = T.modelo.apoios[$]; na = ma.pilarete;
if (!ka[na]) {
ka[na] = []; la.push(na);
for (Z = 0; Z < Y; Z++) ka[na].push([0, 0, 0, 0, 0, 0]);
}
var oa = T.ID[ma.no];
for (Z = 0; Z < Y; Z++) for (ea = 0; ea < 6; ea++) ka[na][Z][ea] += da[oa][Z][ea];
}
la.sort(function (ra, sa) {
var ta = ra.slice(3), ua = sa.slice(3);
if (ta !== ua) return ta < ua ? -1 : 1;
return ra < sa ? -1 : (ra > sa ? 1 : 0);
});
var pa = la.map(function (ra) {
var sa = {};
U.hips.forEach(function (ta, ua) {
var va = ka[ra][ua];
sa[ta] = { N: va[2], Vx: va[0], Vy: va[1], Mx: va[3], My: va[4] };
});
return { id: ra, casos: sa };
});
var qa = U.hips.map(function (ra, sa) {
var ta = 0, ua = 0, va = 0, wa = 0, xa = M(T, _[sa]);
la.forEach(function (ya) { ta += ka[ya][sa][2]; ua += ka[ya][sa][0]; va += ka[ya][sa][1]; });
for ($ = 0; $ < T.nn; $++) if (xa[$] > wa) wa = xa[$];
return { hip: ra, cargas: U.tot[ra], Rz: ta, Rx: ua, Ry: va, deslocMaxMm: wa * 1000 };
});
return { hips: U.hips, U: _, reacoes: pa, somas: qa, ms: Date.now() - V, gdlLivres: X.n };
};
var P = ["N", "Vy", "Vz", "T", "My", "Mz"];
b.esforcos = function (T, U, V, W) {
W = W || {};
var X = Math.max(2, Math.floor(W.estacoes || 5)), Y = T.modelo, Z = T.X, _ = T.ID;
var $ = T.E_MAT || c, aa = W.hips || U.hips, ba = [], ca, da, ea, fa, ga;
for (ca = 0; ca < aa.length; ca++) {
ga = U.hips.indexOf(aa[ca]);
if (ga < 0) throw new Error("Hipótese desconhecida em esforcos: " + aa[ca]);
ba.push(ga);
}
var ha = [], ia = {}, ja = new Float64Array(12), ka = new Float64Array(12);
function la(Xa, Ya) {
return [Xa[0][0] * Ya[0] + Xa[0][1] * Ya[1] + Xa[0][2] * Ya[2], Xa[1][0] * Ya[0] + Xa[1][1] * Ya[1] + Xa[1][2] * Ya[2],
Xa[2][0] * Ya[0] + Xa[2][1] * Ya[1] + Xa[2][2] * Ya[2]];
}
function ma(Xa) { var Ya = {}, Za; for (Za = 0; Za < 6; Za++) Ya[P[Za]] = Xa[Za]; return Ya; }
for (da = 0; da < Y.barras.length; da++) {
var na = Y.barras[da], oa = _[na.i], pa = _[na.j], qa = k(Y, na.grupo, $);
var ra = o(Z[oa], Z[pa], na.garfo_fim ? na.rot_livre : null), sa = ra.L, ta = ra.R;
var ua = na.garfo_fim ? [10] : (na.art_ini ? [4, 5] : []);
var va = n(sa, qa.E, qa.G, qa.b, qa.h, ua, T.cortante), wa = {};
for (ca = 0; ca < aa.length; ca++) {
var xa = ba[ca], ya = V.U[xa], za, Aa;
for (za = 0; za < 4; za++) {
var Ba = za < 2 ? oa : pa, Ca = 6 * Ba + 3 * (za % 2);
for (ea = 0; ea < 3; ea++) ja[3 * za + ea] = ta[ea][0] * ya[Ca] + ta[ea][1] * ya[Ca + 1] + ta[ea][2] * ya[Ca + 2];
}
for (Aa = 0; Aa < 12; Aa++) { var Da = 0; for (fa = 0; fa < 12; fa++) Da += va[Aa][fa] * ja[fa]; ka[Aa] = Da; }
var Ea = U.feq && U.feq[xa] ? U.feq[xa][na.id] : null;
if (Ea) for (Aa = 0; Aa < 12; Aa++) ka[Aa] -= Ea[Aa];
var Fa = (U.vao && U.vao[xa] && U.vao[xa][na.id]) || [], Ga = [];
for (Aa = 0; Aa < Fa.length; Aa++) {
if (Fa[Aa].t === "p") Ga.push({ t: "p", a: Fa[Aa].a, f: la(ta, Fa[Aa].f) });
else Ga.push({ t: "d", a0: Fa[Aa].a0, a1: Fa[Aa].a1, q: la(ta, Fa[Aa].q) });
}
var Ha = [], Ia = [0, 0, 0, 0, 0, 0], Ja;
for (Ja = 0; Ja < X; Ja++) {
var Ka = sa * Ja / (X - 1), La = [-ka[0], -ka[1], -ka[2]], Ma = [-ka[3], -ka[4], -ka[5]], Na;
Ma[1] -= Ka * ka[2]; Ma[2] += Ka * ka[1];
for (Na = 0; Na < Ga.length; Na++) {
var Oa = Ga[Na], Pa, Qa;
if (Oa.t === "p") { if (Oa.a > Ka || Ka === 0) continue; Pa = Oa.f; Qa = Oa.a; }
else {
var Ra = Math.min(Math.max(Ka - Oa.a0, 0), Oa.a1 - Oa.a0);
if (Ra <= 0) continue;
Pa = [Oa.q[0] * Ra, Oa.q[1] * Ra, Oa.q[2] * Ra]; Qa = Oa.a0 + Ra / 2;
}
La[0] -= Pa[0]; La[1] -= Pa[1]; La[2] -= Pa[2];
Ma[1] -= (Qa - Ka) * (-Pa[2]); Ma[2] -= (Qa - Ka) * Pa[1];
}
var Sa = [La[0], La[1], La[2], Ma[0], Ma[1], Ma[2]], Ta = ma(Sa);
Ta.x = Ka; Ha.push(Ta);
for (Aa = 0; Aa < 6; Aa++) if (Math.abs(Sa[Aa]) > Ia[Aa]) Ia[Aa] = Math.abs(Sa[Aa]);
}
var Ua = ma([-ka[0], -ka[1], -ka[2], -ka[3], -ka[4], -ka[5]]), Va = ma([ka[6], ka[7], ka[8], ka[9], ka[10], ka[11]]);
for (Aa = 0; Aa < 6; Aa++) Ia[Aa] = Math.max(Ia[Aa], Math.abs(Ua[P[Aa]]), Math.abs(Va[P[Aa]]));
wa[aa[ca]] = { ini: Ua, fim: Va, est: Ha, max: ma(Ia) };
}
var Wa = { id: na.id, grupo: na.grupo, L: sa, nos: [na.i, na.j], R: ta, casos: wa };
ha.push(Wa); ia[na.id] = Wa;
}
return { hips: aa.slice(), estacoes: X, barras: ha, porId: ia };
};
b.combinar = function (T, U) {
var V = U.map(function (ma) { return ma.nome; }), W = [], X = {}, Y, Z, _, $, aa;
U.forEach(function (ma) {
Object.keys(ma.fatores).forEach(function (na) {
if (T.hips.indexOf(na) < 0) throw new Error("Combinação " + ma.nome + ": hipótese '" + na + "' não está nos esforços");
});
});
function ba(ma, na, oa) {
var pa = { N: 0, Vy: 0, Vz: 0, T: 0, My: 0, Mz: 0 }, qa;
for (qa in na) for (_ = 0; _ < 6; _++) pa[P[_]] += na[qa] * oa(ma[qa])[P[_]];
return pa;
}
for (Y = 0; Y < T.barras.length; Y++) {
var ca = T.barras[Y], da = {};
for (Z = 0; Z < U.length; Z++) {
var ea = U[Z], fa = ea.fatores, ga = [], ha = { N: 0, Vy: 0, Vz: 0, T: 0, My: 0, Mz: 0 };
for ($ = 0; $ < T.estacoes; $++) {
var ia = ba(ca.casos, fa, function (ma) { return ma.est[$]; });
ia.x = ca.L * $ / (T.estacoes - 1);
ga.push(ia);
}
var ja = ba(ca.casos, fa, function (ma) { return ma.ini; }), ka = ba(ca.casos, fa, function (ma) { return ma.fim; });
[ja, ka].concat(ga).forEach(function (ma) { for (aa = 0; aa < 6; aa++) if (Math.abs(ma[P[aa]]) > ha[P[aa]]) ha[P[aa]] = Math.abs(ma[P[aa]]); });
da[ea.nome] = { ini: ja, fim: ka, est: ga, max: ha };
}
var la = { id: ca.id, grupo: ca.grupo, L: ca.L, nos: ca.nos, R: ca.R, casos: da };
W.push(la); X[ca.id] = la;
}
return { hips: V, estacoes: T.estacoes, barras: W, porId: X };
};
function Q(T, U, V) {
var W = T.length, X, Y, Z, _, $, aa, ba, ca, da, ea, fa, ga, ha;
for (Y = 0; Y < W; Y++) {
Z = 0;
do {
for (X = Y; X < W - 1; X++) { fa = Math.abs(T[X]) + Math.abs(T[X + 1]); if (Math.abs(U[X]) <= 1e-16 * fa) break; }
if (X !== Y) {
if (Z++ === 80) throw new Error("tqli: sem convergência");
da = (T[Y + 1] - T[Y]) / (2 * U[Y]); ga = Math.sqrt(da * da + 1);
da = T[X] - T[Y] + U[Y] / (da + (da >= 0 ? Math.abs(ga) : -Math.abs(ga)));
aa = 1; ba = 1; ca = 0;
for (_ = X - 1; _ >= Y; _--) {
ea = aa * U[_]; ha = ba * U[_];
ga = Math.sqrt(ea * ea + da * da); U[_ + 1] = ga;
if (ga === 0) { T[_ + 1] -= ca; U[X] = 0; break; }
aa = ea / ga; ba = da / ga; da = T[_ + 1] - ca;
ga = (T[_] - da) * aa + 2 * ba * ha; ca = aa * ga; T[_ + 1] = da + ca; da = ba * ga - ha;
if (V) for ($ = 0; $ < V.length; $++) { ea = V[$][_ + 1]; V[$][_ + 1] = aa * V[$][_] + ba * ea; V[$][_] = ba * V[$][_] - aa * ea; }
}
if (ga === 0 && _ >= Y) continue;
T[Y] -= ca; U[Y] = da; U[X] = 0;
}
} while (X !== Y);
}
}
function R(T, U, V, W, X, Y, Z) {
var _ = [], $ = [], aa = [], ba = [], ca, da, ea, fa;
function ga(wa, xa) { var ya = 0, za; for (za = 0; za < T; za++) ya += wa[za] * xa[za]; return ya; }
var ha = new Float64Array(T);
for (ca = 0; ca < T; ca++) ha[ca] = 1 + 0.37 * Math.sin(1.7 * ca + 3);
var ia = U(ha), ja = Math.sqrt(ga(ha, ia));
for (ca = 0; ca < T; ca++) { ha[ca] /= ja; ia[ca] /= ja; }
Y = Math.min(Y, T);
var ka = null, la = 0;
function ma(wa, xa, ya) {
var za = new Float64Array(wa), Aa = new Float64Array(wa), Ba = [new Float64Array(wa)], Ca;
for (Ca = 0; Ca < wa; Ca++) { za[Ca] = aa[Ca]; Aa[Ca] = Ca < wa - 1 ? ba[Ca] : 0; }
Ba[0][wa - 1] = 1;
Q(za, Aa, Ba);
var Da = [];
for (Ca = 0; Ca < wa; Ca++) if (za[Ca] > 1e-9) Da.push({ mu: za[Ca], idx: Ca, res: xa ? 0 : Math.abs(ba[wa - 1] * Ba[0][Ca]) });
Da.sort(function (Ka, La) { return La.mu - Ka.mu; });
var Ea = Da.slice(0, X), Fa = Ea.length > 0 && Ea.every(function (Ka) { return Ka.res <= Z * Ka.mu; });
if (Fa && Ea.length < X && !xa && !ya) Fa = false;
if (Fa || xa || ya) {
var Ga = new Float64Array(wa), Ha = new Float64Array(wa), Ia = [];
for (Ca = 0; Ca < wa; Ca++) { Ga[Ca] = aa[Ca]; Ha[Ca] = Ca < wa - 1 ? ba[Ca] : 0; var Ja = new Float64Array(wa); Ja[Ca] = 1; Ia.push(Ja); }
Q(Ga, Ha, Ia);
ka = { m: wa, convergiu: Fa, modos: Ea.map(function (Ka) {
return { alpha: 1 / Ga[Ka.idx], mu: Ga[Ka.idx], res: Ka.res, col: Ka.idx };
}), Z: Ia, positivos: Da.length };
return true;
}
return false;
}
for (ea = 0; ea < Y; ea++) {
_.push(ha); $.push(ia);
var na = V(ha), oa = ga(ha, na), pa;
for (ca = 0; ca < T; ca++) if (Math.abs(na[ca]) > la) la = Math.abs(na[ca]);
if (ea === 0 && la === 0) return { m: 0, convergiu: true, modos: [], Q: _, Z: null, positivos: 0 };
pa = W(na);
aa.push(oa);
for (ca = 0; ca < T; ca++) pa[ca] -= oa * ha[ca] + (ea > 0 ? ba[ea - 1] * _[ea - 1][ca] : 0);
for (fa = 0; fa < 2; fa++) for (da = 0; da <= ea; da++) { var qa = ga($[da], pa); for (ca = 0; ca < T; ca++) pa[ca] -= qa * _[da][ca]; }
var ra = U(pa), sa = Math.sqrt(Math.max(0, ga(pa, ra))), ta = 0;
for (ca = 0; ca <= ea; ca++) ta = Math.max(ta, Math.abs(aa[ca]));
var ua = sa <= 1e-11 * Math.max(ta, 1e-300), va = (ea + 1 === Y);
ba.push(ua ? 0 : sa);
if (ua || va || (ea + 1 >= 20 && (ea + 1) % 10 === 0)) if (ma(ea + 1, ua, va)) break;
for (ca = 0; ca < T; ca++) { pa[ca] /= sa; ra[ca] /= sa; }
ha = pa; ia = ra;
}
ka.Q = _;
return ka;
}
var S = [
{ nome: "1,4G+1,4Q+0,84V", fatores: { PP: 1.4, CP: 1.4, SCpiso: 1.4, SCcob: 1.4 }, vento: 0.84 },
{ nome: "1,4G+0,98Q+1,4V", fatores: { PP: 1.4, CP: 1.4, SCpiso: 0.98, SCcob: 0.98 }, vento: 1.4 }];
b.estabilidade = function (T, U, V, W) {
W = W || {};
var X = Date.now(), Y = T.modelo, Z = T.X, _ = T.ID, $ = T.E_MAT || c, aa = T.nd;
var ba = Math.max(1, Math.floor(W.modos || 40)), ca = Math.floor(W.maxIter || 400), da = W.tol || 1e-7;
var ea = W.grupos ? {} : null;
if (W.grupos) W.grupos.forEach(function (lb) { ea[lb] = true; });
var fa = W.grupoPilar || "PILAR", ga = W.Nmin === undefined ? 0.5 : W.Nmin, ha = !!W.kgPlacas;
var ia = U.hips, ja, ka, la, ma;
var na = [];
if (T.placa === "casca") na.push("placa = casca: a casca entra só na rigidez K; não há Kg da casca (membrana sob compressão não implementada)");
if (ha && T.placa === "casca") na.push("kgPlacas ignorado com placa = casca");
var oa = [];
if (W.combinacoes) oa = W.combinacoes.map(function (lb) { return { nome: lb.nome, fatores: lb.fatores }; });
else {
var pa = ia.filter(function (lb) { return /^V[0-9]+$/.test(lb); });
S.forEach(function (lb) {
pa.forEach(function (mb) {
var nb = {};
Object.keys(lb.fatores).forEach(function (ob) { if (ia.indexOf(ob) >= 0) nb[ob] = lb.fatores[ob]; });
nb[mb] = lb.vento;
oa.push({ nome: lb.nome + "/" + mb, fatores: nb });
});
});
}
oa.forEach(function (lb) {
Object.keys(lb.fatores).forEach(function (mb) { if (ia.indexOf(mb) < 0) throw new Error("Combinação " + lb.nome + ": hipótese '" + mb + "' desconhecida"); });
});
var qa = [], ra, sa = new Float64Array(12);
function ta(lb, mb, nb, ob, pb) {
qa.push({ i: lb, j: mb, L: nb.L, R: nb.R, k6: new Float64Array(ob[6]), ex: nb.R[0], x: pb });
}
for (ra = 0; ra < Y.barras.length; ra++) {
var ua = Y.barras[ra], va = k(Y, ua.grupo, $);
var wa = o(Z[_[ua.i]], Z[_[ua.j]], ua.garfo_fim ? ua.rot_livre : null);
var xa = ua.garfo_fim ? [10] : (ua.art_ini ? [4, 5] : []);
ta(_[ua.i], _[ua.j], wa, n(wa.L, va.E, va.G, va.b, va.h, xa, T.cortante), { b: ua, s: va });
}
var ya = qa.length;
if (ha && T.placa !== "casca") {
for (ra = 0; ra < (T.barrasPlaca || []).length; ra++) {
var za = T.barrasPlaca[ra], Aa = o(Z[za[0]], Z[za[1]], null);
ta(za[0], za[1], Aa, n(Aa.L, za[2], za[3], za[4], za[4], [], T.cortante), null);
}
}
var Ba = [];
for (ka = 0; ka < ia.length; ka++) {
var Ca = V.U[ka], Da = U.feq && U.feq[ka] ? U.feq[ka] : null, Ea = new Float64Array(qa.length);
for (ja = 0; ja < qa.length; ja++) {
var Fa = qa[ja], Ga = 0, Ha, Ia;
for (Ha = 0; Ha < 4; Ha++) {
var Ja = Ha < 2 ? Fa.i : Fa.j; Ia = 6 * Ja + 3 * (Ha % 2);
for (ma = 0; ma < 3; ma++) sa[3 * Ha + ma] = Fa.R[ma][0] * Ca[Ia] + Fa.R[ma][1] * Ca[Ia + 1] + Fa.R[ma][2] * Ca[Ia + 2];
}
for (la = 0; la < 12; la++) Ga += Fa.k6[la] * sa[la];
if (Da && Fa.x && Da[Fa.x.b.id]) Ga -= Da[Fa.x.b.id][6];
Ea[ja] = Ga;
}
Ba.push(Ea);
}
function Ka(lb) { var mb = T.rows[lb].get(lb) || 0; return mb < 1e-6 ? 1e-3 : 0; }
var La = L(T, T.reg, Ka), Ma = La.livres, Na = La.n, Oa = new Int32Array(aa).fill(-1);
for (ja = 0; ja < Na; ja++) Oa[Ma[ja]] = ja;
var Pa = new Int32Array(Na + 1), Qa = [], Ra = [], Sa = new Float64Array(Na);
for (ja = 0; ja < Na; ja++) {
Pa[ja] = Qa.length;
T.rows[Ma[ja]].forEach(function (lb, mb) { var nb = Oa[mb]; if (nb >= 0 && lb !== 0) { Qa.push(nb); Ra.push(lb); } });
Sa[ja] = T.reg + Ka(Ma[ja]);
}
Pa[Na] = Qa.length;
Qa = new Int32Array(Qa); Ra = new Float64Array(Ra);
function Ta(lb) {
var mb = new Float64Array(Na), nb, ob, pb;
for (nb = 0; nb < Na; nb++) { pb = Sa[nb] * lb[nb]; for (ob = Pa[nb]; ob < Pa[nb + 1]; ob++) pb += Ra[ob] * lb[Qa[ob]]; mb[nb] = pb; }
return mb;
}
var Ua = new Float64Array(aa);
function Va(lb) {
var mb, nb, ob = new Float64Array(Na);
for (mb = 0; mb < Na; mb++) Ua[Ma[mb]] = lb[mb];
nb = La.resolver(Ua);
for (mb = 0; mb < Na; mb++) ob[mb] = nb[Ma[mb]];
return ob;
}
var Wa = {}, Xa = {}, Ya = [];
for (ja = 0; ja < ya; ja++) {
var Za = qa[ja];
if (Za.x.b.grupo !== fa) continue;
Wa[Za.i] = true; Wa[Za.j] = true;
var _a = Za.x.b, $a = _a.desc ? String(_a.desc).split(/\s+/).pop() : (fa + "#" + _a.id);
if (!Xa[$a]) { Xa[$a] = { nome: $a, grupo: _a.grupo, elems: [], L: 0, s: Za.x.s }; Ya.push($a); }
Xa[$a].elems.push(ja); Xa[$a].L += Za.L;
}
function ab(lb) {
var mb = 0, nb = 0, ob, pb, qb;
for (ob = 0; ob < T.nn; ob++) {
pb = 0;
for (la = 0; la < 3; la++) { qb = Oa[6 * ob + la]; if (qb >= 0) pb += lb[qb] * lb[qb]; }
mb += pb; if (Wa[ob]) nb += pb;
}
return mb > 0 ? nb / mb : 0;
}
function bb(lb) {
var mb = 0, nb, ob, pb = { nos: [], u: [] };
for (nb = 0; nb < T.nn; nb++) for (la = 0; la < 3; la++) { ob = Oa[6 * nb + la]; if (ob >= 0 && Math.abs(lb[ob]) > mb) mb = Math.abs(lb[ob]); }
for (nb = 0; nb < Y.nos.length; nb++) {
var qb = [0, 0, 0];
for (la = 0; la < 3; la++) { ob = Oa[6 * nb + la]; qb[la] = ob >= 0 && mb > 0 ? lb[ob] / mb : 0; }
pb.nos.push(Y.nos[nb].id); pb.u.push(qb);
}
return pb;
}
var cb = {};
for (ja = 0; ja < ya; ja++) [qa[ja].i, qa[ja].j].forEach(function (lb) { (cb[lb] = cb[lb] || {})[qa[ja].x.b.grupo] = true; });
function db(lb) {
var mb, nb = [], ob, pb, qb;
for (mb = 0; mb < Y.nos.length; mb++) {
pb = 0;
for (la = 0; la < 3; la++) { ob = Oa[6 * mb + la]; if (ob >= 0) pb += lb[ob] * lb[ob]; }
nb.push([pb, mb]);
}
nb.sort(function (rb, sb) { return sb[0] - rb[0]; });
qb = nb.slice(0, 5).map(function (rb) { return { no: Y.nos[rb[1]].id, grupos: Object.keys(cb[rb[1]] || {}).sort() }; });
return qb;
}
function eb(lb) { return Math.min(lb.b * lb.h * lb.h * lb.h / 12, lb.h * lb.b * lb.b * lb.b / 12); }
var fb = [], gb = Infinity, hb = {};
oa.forEach(function (lb) {
var mb = Date.now(), nb = new Float64Array(qa.length), ob, pb;
for (ob in lb.fatores) {
pb = ia.indexOf(ob);
for (ja = 0; ja < qa.length; ja++) nb[ja] += lb.fatores[ob] * Ba[pb][ja];
}
var qb = [], rb = [], sb = [];
function tb(Sb, Tb, Ub) {
var Vb, Wb, Xb, Yb;
for (Vb = 0; Vb < 3; Vb++) {
Xb = Oa[Sb + Vb]; if (Xb < 0) continue;
for (Wb = 0; Wb < 3; Wb++) {
Yb = Oa[Tb + Wb]; if (Yb < 0) continue;
if (Math.abs(Ub[Vb][Wb]) > 1e-12) { qb.push(Xb); rb.push(Yb); sb.push(Ub[Vb][Wb]); }
}
}
}
var ub = false;
for (ja = 0; ja < qa.length; ja++) {
var vb = qa[ja], wb = -nb[ja] / vb.L, xb = vb.ex, yb = [], zb = [], Ab, Bb;
if (wb === 0) continue;
if (ea && !(vb.x && ea[vb.x.b.grupo])) continue;
if (wb > 0) ub = true;
for (Ab = 0; Ab < 3; Ab++) {
yb.push([]); zb.push([]);
for (Bb = 0; Bb < 3; Bb++) { yb[Ab].push(wb * ((Ab === Bb ? 1 : 0) - xb[Ab] * xb[Bb])); zb[Ab].push(-yb[Ab][Bb]); }
}
tb(6 * vb.i, 6 * vb.i, yb); tb(6 * vb.j, 6 * vb.j, yb); tb(6 * vb.i, 6 * vb.j, zb); tb(6 * vb.j, 6 * vb.i, zb);
}
var Cb = new Int32Array(qb), Db = new Int32Array(rb), Eb = new Float64Array(sb);
function Fb(Sb) {
var Tb = new Float64Array(Na), Ub;
for (Ub = 0; Ub < Eb.length; Ub++) Tb[Cb[Ub]] += Eb[Ub] * Sb[Db[Ub]];
return Tb;
}
var Gb = { nome: lb.nome, fatores: lb.fatores, alphaCr: null, alphaCrPilares: null, alphaRef: null, modo: null, modoNos: null, modoPilares: null,
modos: [], convergiu: true, iteracoes: 0, pilares: [] };
var Hb = {};
Ya.forEach(function (Sb) {
var Tb = 0;
Xa[Sb].elems.forEach(function (Ub) { Tb = Math.max(Tb, -nb[Ub]); });
Hb[Sb] = Tb;
});
if (ub) {
var Ib = R(Na, Ta, Fb, Va, ba, ca, da);
Gb.convergiu = Ib.convergiu; Gb.iteracoes = Ib.m;
var Jb = Ib.modos, Kb;
for (Kb = 0; Kb < Jb.length; Kb++) {
var Lb = new Float64Array(Na), Mb = Ib.Z, Nb, Ob;
for (Ob = 0; Ob < Ib.m; Ob++) {
var Pb = Mb[Ob][Jb[Kb].col];
if (Pb !== 0) { var Qb = Ib.Q[Ob]; for (Nb = 0; Nb < Na; Nb++) Lb[Nb] += Pb * Qb[Nb]; }
}
var Rb = ab(Lb);
Gb.modos.push({ alpha: Jb[Kb].alpha, fracPilares: Rb, residuo: Jb[Kb].res });
if (Kb === 0) { Gb.alphaCr = Jb[0].alpha; Gb.modo = bb(Lb); Gb.modoNos = db(Lb); }
if (Gb.alphaCrPilares === null && Rb >= 0.30) { Gb.alphaCrPilares = Jb[Kb].alpha; Gb.modoPilares = bb(Lb); }
}
Gb.alphaRef = Gb.alphaCrPilares !== null ? Gb.alphaCrPilares : Gb.alphaCr;
}
Ya.forEach(function (Sb) {
var Tb = Xa[Sb], Ub = Hb[Sb], Vb = W.Eef || Tb.s.E, Wb = eb(Tb.s);
var Xb = { barra: Sb, barras: Tb.elems.map(function (Yb) { return qa[Yb].x.b.id; }), grupo: Tb.grupo, N: Ub, L: Tb.L, I: Wb, E: Vb, L0: null, beta: null };
if (Gb.alphaRef !== null && Ub > 0) { Xb.L0 = Math.PI * Math.sqrt(Vb * Wb / (Gb.alphaRef * Ub)); Xb.beta = Xb.L0 / Tb.L; }
Gb.pilares.push(Xb);
hb[Sb] = Math.max(hb[Sb] || 0, Ub);
});
if (Gb.alphaRef !== null && Gb.alphaRef < gb) gb = Gb.alphaRef;
Gb.ms = Date.now() - mb;
fb.push(Gb);
});
var ib = null, jb = null;
fb.forEach(function (lb) { if (lb.alphaCr !== null && (ib === null || lb.alphaCr < ib)) { ib = lb.alphaCr; jb = lb.nome; } });
var kb = {};
Ya.forEach(function (lb) {
var mb = Xa[lb], nb = hb[lb], ob = W.Eef || mb.s.E, pb = eb(mb.s);
if (nb > ga && isFinite(gb)) {
var qb = Math.PI * Math.sqrt(ob * pb / (gb * nb));
kb[lb] = { N: nb, L: mb.L, I: pb, E: ob, L0: qb, beta: qb / mb.L };
}
});
return { combinacoes: fb, alphaCrMin: ib, combinacaoCritica: jb, alphaRefPilares: isFinite(gb) ? gb : null,
betaPorPilar: kb, kgPlacas: ha && T.placa !== "casca", placa: T.placa, gdlLivres: Na, avisos: na, ms: Date.now() - X };
};
b.checarMecanismo = function (T) {
var U = H(T), V, W;
var X = function (ca) {
var da = T.rows[ca].get(ca) || 0;
return da < 1e-6 ? 1e-3 : 0;
};
var Y = L(T, T.reg, X), Z = [new Float64Array(T.nd), new Float64Array(T.nd), new Float64Array(T.nd)];
for (V = 0; V < T.nn; V++) { Z[0][6 * V + 2] = -1.0; Z[1][6 * V] = 1.0; Z[2][6 * V + 1] = 1.0; }
var _ = {}, $ = [];
for (W = 0; W < 3; W++) {
var aa = M(T, Y.resolver(Z[W]));
for (V = 0; V < T.nn; V++) {
if (aa[V] > 100.0) _[V] = Math.max(_[V] || 0, aa[V]);
else if (aa[V] > 0.5) $.push(V);
}
}
var ba = Object.keys(_).map(function (ca) { return [parseInt(ca, 10), _[ca]]; })
.sort(function (ca, da) { return da[1] - ca[1]; });
return { partesSoltas: U.map(function (ca) { return ca.map(function (da) { return I(T, da); }); }),
nosMecanismo: ba.map(function (ca) { return { no: I(T, ca[0]), desloc: ca[1] }; }),
nosFlexiveis: $.length, ok: !U.length && !ba.length };
};
b.casca = {
elemento: D,
sistema: function (T, U, V) {
var W = T.length, X = [], Y, Z, _ = [], $ = [];
for (Y = 0; Y < 6 * W; Y++) X.push(new Map());
for (Z = 0; Z < U.length; Z++) {
var aa = U[Z], ba = D(aa.map(function (ea) { return T[ea]; }), V.E, V.nu, V.t, V.drilling), ca = [];
for (Y = 0; Y < 4; Y++) for (var da = 0; da < 6; da++) ca.push(6 * aa[Y] + da);
F(X, ca, ba.K);
_.push({ nos: aa, el: ba });
$.push([aa[0], aa[1]], [aa[1], aa[2]], [aa[2], aa[3]]);
}
return { modelo: null, nn: W, nd: 6 * W, X: T, rows: X, arestas: $, elementos: _, fixo: new Uint8Array(6 * W) };
},
resolver: function (T, U, V) {
var W = new Uint8Array(T.nd), X = new Float64Array(T.nd), Y = new Float64Array(T.nd), Z;
Object.keys(V || {}).forEach(function (ca) { W[+ca] = 1; X[+ca] = V[ca]; });
for (Z = 0; Z < T.nd; Z++) Y[Z] = U[Z] || 0;
for (Z = 0; Z < T.nd; Z++) {
if (!W[Z] || X[Z] === 0) continue;
T.rows[Z].forEach(function (ca, da) { if (!W[da]) Y[da] -= ca * X[Z]; });
}
var _ = { modelo: null, nn: T.nn, nd: T.nd, X: T.X, rows: T.rows, fixo: W };
var $ = L(_, 0, null).resolver(Y), aa = {};
for (Z = 0; Z < T.nd; Z++) if (W[Z]) $[Z] = X[Z];
for (Z = 0; Z < T.nd; Z++) {
if (!W[Z]) continue;
var ba = -(U[Z] || 0);
T.rows[Z].forEach(function (ca, da) { ba += ca * $[da]; });
aa[Z] = ba;
}
return { u: $, R: aa };
},
esforcos: function (T, U, V, W, X) {
var Y = T.elementos[U], Z = new Float64Array(24), _, $;
for (_ = 0; _ < 4; _++) for ($ = 0; $ < 6; $++) Z[6 * _ + $] = V[6 * Y.nos[_] + $];
return E(Y.el, Z, W, X);
}
};
a.MadAnalise = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : this);
