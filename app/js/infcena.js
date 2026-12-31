/*RA:3c76f1d638bfda7aa84087e350fd625e:6d84444171babab9773fa4005436f494*/
(function (a) {
"use strict";
var b = 1;
function c(W, X) { if (a[W]) return a[W]; if (typeof require === "function") { try { return require("./" + X); } catch (Y) { return null; } } return null; }
function d() { return c("BimTerreno", "bimterreno.js"); }
function e(W) { return Array.isArray(W) ? W : []; }
function f(W) { return typeof W === "number" && isFinite(W); }
function g(W, X) { if (W == null || W === "") return X; var Y = Number(String(W).replace(",", ".")); return isFinite(Y) ? Y : X; }
function h(W, X, Y) { return W < X ? X : (W > Y ? Y : W); }
function i(W, X, Y) { var Z = h((Y - W) / (X - W), 0, 1); return Z * Z * (3 - 2 * Z); }
function j(W) { return function () { W |= 0; W = W + 0x6D2B79F5 | 0; var X = Math.imul(W ^ W >>> 15, 1 | W); X = X + Math.imul(X ^ X >>> 7, 61 | X) ^ X; return ((X ^ X >>> 14) >>> 0) / 4294967296; }; }
var k = {
leve: { passo: 3.0, maxCel: 30000, arvores: 140, isoladas: 8, curvas: false, ondas: false, aniso: 4, fotoMax: 2048, moldura: 600 },
alta: { passo: 2.0, maxCel: 80000, arvores: 700, isoladas: 36, curvas: true, ondas: true, aniso: 8, fotoMax: 4096, moldura: 1200 },
ultra: { passo: 1.5, maxCel: 150000, arvores: 1800, isoladas: 70, curvas: true, ondas: true, aniso: 16, fotoMax: 4096, moldura: 2000 }
};
function l(W) { return k[W] || k.alta; }
function m(W) { var X = 0, Y; for (Y = 0; Y < W.length; Y++) { var Z = W[Y], _ = W[(Y + 1) % W.length]; X += Z[0] * _[1] - _[0] * Z[1]; } return X / 2; }
function n(W, X, Y) {
var Z = false, _, $;
for (_ = 0, $ = W.length - 1; _ < W.length; $ = _++) {
if (((W[_][1] > Y) !== (W[$][1] > Y)) && (X < (W[$][0] - W[_][0]) * (Y - W[_][1]) / (W[$][1] - W[_][1]) + W[_][0])) Z = !Z;
}
return Z;
}
function o(W, X, Y, Z) {
var _ = Z[0] - Y[0], $ = Z[1] - Y[1], aa = _ * _ + $ * $, ba = aa > 0 ? h(((W - Y[0]) * _ + (X - Y[1]) * $) / aa, 0, 1) : 0;
var ca = Y[0] + ba * _, da = Y[1] + ba * $; return Math.sqrt((W - ca) * (W - ca) + (X - da) * (X - da));
}
function p(W, X, Y, Z) { var _ = Infinity, $, aa = W.length; for ($ = 0; $ < aa - (Z ? 0 : 1); $++) { var ba = o(X, Y, W[$], W[($ + 1) % aa]); if (ba < _) _ = ba; } return _; }
function q(W) { return e(W).map(function (X) { return Array.isArray(X) ? [g(X[0], 0), g(X[1], 0)] : [g(X && X.x, 0), g(X && X.z, 0)]; }); }
function r(W, X) {
X = X || {};
var Y = d(); if (!W || !W.ok || !Y || !e(W.P).length) return { ok: false, motivo: "Sem superfície." };
var Z = Infinity, _ = -Infinity, $ = Infinity, aa = -Infinity, ba;
W.P.forEach(function (Ia) { if (Ia[0] < Z) Z = Ia[0]; if (Ia[0] > _) _ = Ia[0]; if (Ia[1] < $) $ = Ia[1]; if (Ia[1] > aa) aa = Ia[1]; });
var ca = _ - Z, da = aa - $; if (!(ca > 0 && da > 0)) return { ok: false, motivo: "A superfície não tem extensão." };
var ea = Math.max(g(X.passo, 2), 0.25), fa = g(X.maxCel, 80000);
if ((ca / ea + 1) * (da / ea + 1) > fa) ea = Math.sqrt(ca * da / fa);
var ga = Math.ceil(ca / ea) + 1, ha = Math.ceil(da / ea) + 1, ia = ga * ha;
var ja = new Float32Array(ia), ka = new Uint8Array(ia), la, ma, na, oa = Infinity, pa = -Infinity;
for (ma = 0; ma < ha; ma++) for (la = 0; la < ga; la++) {
na = ma * ga + la; var qa = Math.min(_, Z + la * ea), ra = Math.min(aa, $ + ma * ea), sa = Y.cota(W, qa, ra);
if (sa == null || !f(sa)) { ja[na] = NaN; } else { ja[na] = sa; ka[na] = 1; }
}
var ta = 0; for (na = 0; na < ia; na++) if (!ka[na]) ta++;
if (ta === ia) return { ok: false, motivo: "Nenhum nó da grade caiu dentro da superfície." };
for (var ua = 0; ua < ga + ha && ta; ua++) {
ta = 0;
for (ma = 0; ma < ha; ma++) for (la = 0; la < ga; la++) {
na = ma * ga + la; if (f(ja[na])) continue;
var va = (la > 0 && f(ja[na - 1])) ? ja[na - 1] : ((la < ga - 1 && f(ja[na + 1])) ? ja[na + 1] : ((ma > 0 && f(ja[na - ga])) ? ja[na - ga] : ((ma < ha - 1 && f(ja[na + ga])) ? ja[na + ga] : NaN)));
if (f(va)) ja[na] = va; else ta++;
}
}
for (na = 0; na < ia; na++) if (!f(ja[na])) ja[na] = 0;
var wa = []; for (na = 0; na < ia; na++) if (!ka[na]) wa.push(na);
if (wa.length) for (var xa = 0; xa < 500; xa++) {
for (var ya = 0; ya < wa.length; ya++) {
na = wa[ya]; la = na % ga; ma = (na - la) / ga; var za = 0, Aa = 0;
if (la > 0) { za += ja[na - 1]; Aa++; } if (la < ga - 1) { za += ja[na + 1]; Aa++; } if (ma > 0) { za += ja[na - ga]; Aa++; } if (ma < ha - 1) { za += ja[na + ga]; Aa++; }
ja[na] = za / Aa;
}
}
var Ba = new Float32Array(ia), Ca = X.suavizar == null ? 1 : X.suavizar;
if (Ca === "auto") {
var Da = Math.sqrt((W.areaProjetada || ca * da) / Math.max(1, W.P.length)), Ea = h(Math.round(0.5 * Da / ea), 1, 14);
s(ja, ga, ha, ka, Ea, 3); Ca = 0;
}
for (ba = 0; ba < Ca; ba++) {
Ba.set(ja);
for (ma = 1; ma < ha - 1; ma++) for (la = 1; la < ga - 1; la++) {
na = ma * ga + la; if (!ka[na]) continue;
Ba[na] = (4 * ja[na] + 2 * (ja[na - 1] + ja[na + 1] + ja[na - ga] + ja[na + ga]) + ja[na - ga - 1] + ja[na - ga + 1] + ja[na + ga - 1] + ja[na + ga + 1]) / 16;
}
ja.set(Ba);
}
var Fa = e(X.mod);
if (Fa.length) for (ma = 0; ma < ha; ma++) for (la = 0; la < ga; la++) { na = ma * ga + la; var Ga = Z + la * ea, Ha = $ + ma * ea; Fa.forEach(function (Ia) { var Ja = Ia(Ga, Ha, ja[na]); if (f(Ja)) ja[na] = Ja; }); }
for (na = 0; na < ia; na++) { if (ja[na] < oa) oa = ja[na]; if (ja[na] > pa) pa = ja[na]; }
return { ok: true, x0: Z, z0: $, dx: ea, nx: ga, nz: ha, y: ja, dentro: ka, zmin: oa, zmax: pa, area: ca * da };
}
function s(W, X, Y, Z, _, $) {
var aa = X * Y, ba = new Float32Array(aa), ca = new Float32Array(aa), da, ea, fa, ga, ha, ia;
ba.set(W);
for (da = 0; da < $; da++) {
for (fa = 0; fa < Y; fa++) for (ea = 0; ea < X; ea++) {
ha = 0; ia = 0; for (ga = Math.max(0, ea - _); ga <= Math.min(X - 1, ea + _); ga++) { ha += ba[fa * X + ga]; ia++; }
ca[fa * X + ea] = ha / ia;
}
for (fa = 0; fa < Y; fa++) for (ea = 0; ea < X; ea++) {
ha = 0; ia = 0; for (ga = Math.max(0, fa - _); ga <= Math.min(Y - 1, fa + _); ga++) { ha += ca[ga * X + ea]; ia++; }
ba[fa * X + ea] = ha / ia;
}
}
for (ea = 0; ea < aa; ea++) if (Z[ea]) W[ea] = ba[ea];
}
function t(W, X, Y) {
var Z = (X - W.x0) / W.dx, _ = (Y - W.z0) / W.dx, $ = Math.floor(Z), aa = Math.floor(_);
if ($ < 0 || aa < 0 || $ >= W.nx - 1 || aa >= W.nz - 1) { $ = h($, 0, W.nx - 2); aa = h(aa, 0, W.nz - 2); Z = h(Z, 0, W.nx - 1); _ = h(_, 0, W.nz - 1); }
var ba = Z - $, ca = _ - aa, da = aa * W.nx + $, ea = W.y;
return (ea[da] * (1 - ba) + ea[da + 1] * ba) * (1 - ca) + (ea[da + W.nx] * (1 - ba) + ea[da + W.nx + 1] * ba) * ca;
}
function u(W, X, Y) {
var Z = W.dx, _ = (t(W, X + Z, Y) - t(W, X - Z, Y)) / (2 * Z), $ = (t(W, X, Y + Z) - t(W, X, Y - Z)) / (2 * Z);
return Math.atan(Math.sqrt(_ * _ + $ * $)) * 180 / Math.PI;
}
function v(W, X) {
X = X || {};
var Y = X.origem || [0, 0, 0], Z = W.nx, _ = W.nz, $ = Z * _, aa, ba, ca;
var da = new Float32Array($ * 3), ea = new Float32Array($ * 3), fa = new Float32Array($ * 4), ga = new Float32Array($), ha = X.foto && X.foto.uv ? new Float32Array($ * 2) : null;
var ia = e(X.vias), ja = e(X.cortes).map(q), ka = e(X.brita).map(q), la = e(X.aguas);
var ma = new Float32Array($), na = new Float32Array($), oa = new Uint8Array($);
ia.forEach(function (Pa) {
var Qa = q(Pa.linha), Ra = Math.max(0.5, g(Pa.larg, 7) / 2), Sa = g(Pa.ombro, 1.0), Ta = Ra + Sa + W.dx;
for (var Ua = 0; Ua < Qa.length - 1; Ua++) {
var Va = Qa[Ua], Wa = Qa[Ua + 1], Xa = Math.max(0, Math.floor((Math.min(Va[0], Wa[0]) - Ta - W.x0) / W.dx)), Ya = Math.min(Z - 1, Math.ceil((Math.max(Va[0], Wa[0]) + Ta - W.x0) / W.dx));
var Za = Math.max(0, Math.floor((Math.min(Va[1], Wa[1]) - Ta - W.z0) / W.dx)), _a = Math.min(_ - 1, Math.ceil((Math.max(Va[1], Wa[1]) + Ta - W.z0) / W.dx));
for (ba = Za; ba <= _a; ba++) for (aa = Xa; aa <= Ya; aa++) {
var $a = o(W.x0 + aa * W.dx, W.z0 + ba * W.dx, Va, Wa), ab = ba * Z + aa;
var bb = 1 - i(Ra - 0.35, Ra + 0.35, $a), cb = (1 - i(Ra + Sa - 0.4, Ra + Sa + 0.4, $a)) * (1 - bb);
if (bb > ma[ab]) ma[ab] = bb; if (cb > na[ab]) na[ab] = cb;
}
}
});
ka.forEach(function (Pa) { for (ba = 0; ba < _; ba++) for (aa = 0; aa < Z; aa++) { if (n(Pa, W.x0 + aa * W.dx, W.z0 + ba * W.dx)) na[ba * Z + aa] = 1; } });
ja.forEach(function (Pa) { for (ba = 0; ba < _; ba++) for (aa = 0; aa < Z; aa++) { if (n(Pa, W.x0 + aa * W.dx, W.z0 + ba * W.dx)) oa[ba * Z + aa] = 1; } });
var pa = -Infinity; la.forEach(function (Pa) { if (f(Pa.nivel) && Pa.nivel > pa) pa = Pa.nivel; });
for (ba = 0; ba < _; ba++) for (aa = 0; aa < Z; aa++) {
ca = ba * Z + aa; var qa = W.x0 + aa * W.dx, ra = W.z0 + ba * W.dx, sa = W.y[ca];
da[3 * ca] = qa - Y[0]; da[3 * ca + 1] = sa - Y[1]; da[3 * ca + 2] = ra - Y[2];
var ta = W.y[ba > 0 ? ca - Z : ca], ua = W.y[ba < _ - 1 ? ca + Z : ca], va = W.y[aa > 0 ? ca - 1 : ca], wa = W.y[aa < Z - 1 ? ca + 1 : ca];
var xa = (wa - va) / ((aa > 0 && aa < Z - 1 ? 2 : 1) * W.dx), ya = (ua - ta) / ((ba > 0 && ba < _ - 1 ? 2 : 1) * W.dx), za = Math.sqrt(xa * xa + ya * ya + 1);
ea[3 * ca] = -xa / za; ea[3 * ca + 1] = 1 / za; ea[3 * ca + 2] = -ya / za;
var Aa = Math.atan(Math.sqrt(xa * xa + ya * ya)) * 180 / Math.PI;
var Ba = Math.max(i(16, 30, Aa), oa[ca] ? 1 : 0), Ca = 0;
if (f(pa)) { Ca = 1 - i(0.05, 0.9, sa - pa); if (Ca > 0) Ba = Math.max(Ba, Ca * 0.85); }
var Da = ma[ca], Ea = Math.min(1 - Da, na[ca]), Fa = 1 - Da - Ea, Ga = Math.min(Fa, Ba), Ha = Math.max(0, Fa - Ga);
fa[4 * ca] = Ha; fa[4 * ca + 1] = Ga; fa[4 * ca + 2] = Ea; fa[4 * ca + 3] = Da; ga[ca] = Ca;
if (ha) { var Ia = X.foto.uv(qa, ra); ha[2 * ca] = Ia.u; ha[2 * ca + 1] = Ia.v; }
}
var Ja = new Uint32Array((Z - 1) * (_ - 1) * 6), Ka = 0;
for (ba = 0; ba < _ - 1; ba++) for (aa = 0; aa < Z - 1; aa++) {
var La = ba * Z + aa, Ma = La + 1, Na = La + Z, Oa = Na + 1;
if (((aa + ba) & 1) === 0) { Ja[Ka++] = La; Ja[Ka++] = Na; Ja[Ka++] = Ma; Ja[Ka++] = Ma; Ja[Ka++] = Na; Ja[Ka++] = Oa; }
else { Ja[Ka++] = La; Ja[Ka++] = Na; Ja[Ka++] = Oa; Ja[Ka++] = La; Ja[Ka++] = Oa; Ja[Ka++] = Ma; }
}
return { pos: da, nor: ea, cls: fa, umid: ga, uv: ha, idx: Ja, n: $, tris: Ja.length / 3, nx: Z, nz: _ };
}
function w(W, X, Y) {
var Z = Y || [0, 0, 0], _ = W.nx, $ = W.nz, aa = X || 1200, ba = [], ca = [], da, ea, fa;
var ga = W.x0, ha = W.x0 + (_ - 1) * W.dx, ia = W.z0, ja = W.z0 + ($ - 1) * W.dx;
var ka = 0, la = 0;
for (da = 0; da < _; da++) { ka += W.y[da] + W.y[($ - 1) * _ + da]; la += 2; }
for (ea = 0; ea < $; ea++) { ka += W.y[ea * _] + W.y[ea * _ + _ - 1]; la += 2; }
var ma = ka / la;
var na = [0, 6, 16, 34, 62, 100, 150, 220, 320, 470, 700, 1000, 1400, 2000].filter(function (Ma) { return Ma < aa; }); na.push(aa);
function oa(Ma, Na) { var Oa = Math.min(1, Na / 350); Oa = Oa * Oa * (3 - 2 * Oa); return Ma + (ma - Ma) * Oa; }
var pa = [];
function qa(Ma, Na, Oa, Pa, Qa) { pa.push({ x: Ma, z: Na, y: Oa, dx: Pa, dz: Qa }); }
for (da = 0; da < _; da++) qa(W.x0 + da * W.dx, ia, W.y[da], 0, -1);
qa(ha, ia, W.y[_ - 1], 1, -1);
for (ea = 0; ea < $; ea++) qa(ha, W.z0 + ea * W.dx, W.y[ea * _ + _ - 1], 1, 0);
qa(ha, ja, W.y[$ * _ - 1], 1, 1);
for (da = _ - 1; da >= 0; da--) qa(W.x0 + da * W.dx, ja, W.y[($ - 1) * _ + da], 0, 1);
qa(ga, ja, W.y[($ - 1) * _], -1, 1);
for (ea = $ - 1; ea >= 0; ea--) qa(ga, W.z0 + ea * W.dx, W.y[ea * _], -1, 0);
qa(ga, ia, W.y[0], -1, -1);
var ra = pa.length, sa = [];
for (fa = 0; fa < na.length; fa++) {
sa.push(ba.length / 3);
for (da = 0; da < ra; da++) { var ta = pa[da], ua = na[fa]; ba.push(ta.x + ta.dx * ua - Z[0], oa(ta.y, ua) - Z[1], ta.z + ta.dz * ua - Z[2]); }
}
for (fa = 0; fa < na.length - 1; fa++) for (da = 0; da < ra; da++) {
var va = (da + 1) % ra, wa = sa[fa] + da, xa = sa[fa] + va, ya = sa[fa + 1] + da, za = sa[fa + 1] + va;
ca.push(wa, ya, xa, xa, ya, za);
}
var Aa = [];
for (var Ba = 0; Ba < ca.length; Ba += 3) {
var Ca = ca[Ba] * 3, Da = ca[Ba + 1] * 3, Ea = ca[Ba + 2] * 3, Fa = ba[Da] - ba[Ca], Ga = ba[Da + 2] - ba[Ca + 2], Ha = ba[Ea] - ba[Ca], Ia = ba[Ea + 2] - ba[Ca + 2], Ja = Ga * Ha - Fa * Ia;
if (Math.abs(Ja) < 1e-9) continue;
if (Ja < 0) Aa.push(ca[Ba], ca[Ba + 2], ca[Ba + 1]); else Aa.push(ca[Ba], ca[Ba + 1], ca[Ba + 2]);
}
var Ka = new Float32Array(ba), La = new Float32Array(ba.length); for (da = 1; da < La.length; da += 3) La[da] = 1;
return { pos: Ka, nor: La, idx: new Uint32Array(Aa), n: ba.length / 3 };
}
function x(W, X) {
X = X || {};
var Y = g(X.passo, 0), Z = W.zmax - W.zmin; if (!(Y > 0)) { var _ = [0.25, 0.5, 1, 2, 5, 10]; Y = 10; for (var $ = 0; $ < _.length; $++) if (Z / _[$] <= 40) { Y = _[$]; break; } }
var aa = Math.max(1, Math.round(g(X.mestraCada, 5))), ba = g(X.subir, 0.12), ca = X.origem || [0, 0, 0], da = W.nx, ea = W.nz;
var fa = Math.ceil(W.zmin / Y), ga = Math.floor(W.zmax / Y), ha = { finas: [], mestras: [] }, ia, ja, ka;
if (ga - fa > 200) fa = ga - 200;
function la(wa, xa, ya, za, Aa, Ba, Ca) { var Da = (Ca - Aa) / (Ba - Aa); return [W.x0 + (wa + (ya - wa) * Da) * W.dx, W.z0 + (xa + (za - xa) * Da) * W.dx]; }
for (ia = fa; ia <= ga; ia++) {
var ma = ia * Y + 1e-6, na = [];
for (ka = 0; ka < ea - 1; ka++) for (ja = 0; ja < da - 1; ja++) {
var oa = ka * da + ja, pa = [W.y[oa], W.y[oa + 1], W.y[oa + da + 1], W.y[oa + da]], qa = [[ja, ka], [ja + 1, ka], [ja + 1, ka + 1], [ja, ka + 1]], ra = [], sa;
for (sa = 0; sa < 4; sa++) { var ta = (sa + 1) % 4; if ((pa[sa] - ma) * (pa[ta] - ma) < 0) ra.push(la(qa[sa][0], qa[sa][1], qa[ta][0], qa[ta][1], pa[sa], pa[ta], ma)); }
if (ra.length === 2) na.push(ra); else if (ra.length === 4) { na.push([ra[0], ra[1]]); na.push([ra[2], ra[3]]); }
}
var ua = y(na), va = (ia % aa === 0) ? ha.mestras : ha.finas;
ua.forEach(function (wa) {
var xa = z(wa.pts, wa.fechada, 2);
for (var ya = 0; ya < xa.length - 1; ya++) {
var za = xa[ya], Aa = xa[ya + 1];
va.push(za[0] - ca[0], ia * Y + ba - ca[1], za[1] - ca[2], Aa[0] - ca[0], ia * Y + ba - ca[1], Aa[1] - ca[2]);
}
if (wa.fechada && xa.length > 2) { var Ba = xa[xa.length - 1], Ca = xa[0]; va.push(Ba[0] - ca[0], ia * Y + ba - ca[1], Ba[1] - ca[2], Ca[0] - ca[0], ia * Y + ba - ca[1], Ca[1] - ca[2]); }
});
}
return { finas: new Float32Array(ha.finas), mestras: new Float32Array(ha.mestras), nFinas: ha.finas.length / 6, nMestras: ha.mestras.length / 6, passo: Y, mestraCada: aa };
}
function y(W) {
function X(aa) { return Math.round(aa[0] * 1e4) + "|" + Math.round(aa[1] * 1e4); }
var Y = {}, Z = [];
W.forEach(function (aa, ba) { [0, 1].forEach(function (ca) { var da = X(aa[ca]); (Y[da] = Y[da] || []).push(ba); }); });
function _(aa) { var ba = Y[aa] || []; for (var ca = 0; ca < ba.length; ca++) if (!Z[ba[ca]]) return ba[ca]; return -1; }
var $ = [];
W.forEach(function (aa, ba) {
if (Z[ba]) return; Z[ba] = true;
var ca = [aa[0], aa[1]], da = aa[1], ea;
while ((ea = _(X(da))) >= 0) { Z[ea] = true; var fa = W[ea], ga = X(fa[0]) === X(da) ? fa[1] : fa[0]; ca.push(ga); da = ga; }
var ha = aa[0];
while ((ea = _(X(ha))) >= 0) { Z[ea] = true; var ia = W[ea], ja = X(ia[0]) === X(ha) ? ia[1] : ia[0]; ca.unshift(ja); ha = ja; }
var ka = ca.length > 3 && X(ca[0]) === X(ca[ca.length - 1]); if (ka) ca.pop();
$.push({ pts: ca, fechada: ka });
});
return $;
}
function z(W, X, Y) {
var Z = W.slice(), _, $;
if (Z.length < 3) return Z;
for (_ = 0; _ < Y; _++) {
var aa = [], ba = Z.length;
if (!X) aa.push(Z[0]);
for ($ = 0; $ < (X ? ba : ba - 1); $++) {
var ca = Z[$], da = Z[($ + 1) % ba];
aa.push([0.75 * ca[0] + 0.25 * da[0], 0.75 * ca[1] + 0.25 * da[1]], [0.25 * ca[0] + 0.75 * da[0], 0.25 * ca[1] + 0.75 * da[1]]);
}
if (!X) aa.push(Z[ba - 1]);
Z = aa;
}
return Z;
}
var A = {
carvalho: { tipo: "arvore", alt: [7.5, 10.5], r: 0.34 }, freixo: { tipo: "arvore", alt: [8.5, 12.0], r: 0.28 }, choupo: { tipo: "arvore", alt: [6.5, 9.0], r: 0.30 },
palmeira: { tipo: "arvore", alt: [5.0, 7.5], r: 0.22 }, arbusto1: { tipo: "arbusto", alt: [1.0, 1.7], r: 0.45 }, arbusto2: { tipo: "arbusto", alt: [0.9, 1.5], r: 0.45 }
};
var B = 24, C = 40;
function D(W) {
var X = W && typeof W === "object" ? W : {}, Y = q(X.poly).slice(0, C);
var Z = e(X.especies).filter(function ($) { return A[$]; });
var _ = String(X.id == null ? "" : X.id).replace(/[^a-zA-Z0-9_\-]/g, "").slice(0, 40);
if (Y.length < 3 || Math.abs(m(Y)) < 4 || !_) return null;
return { id: _, nome: String(X.nome || "Vegetação").replace(/[\u0000-\u001f]/g, " ").slice(0, 60), poly: Y.map(function ($) { return [Math.round($[0] * 100) / 100, Math.round($[1] * 100) / 100]; }),
dens: h(g(X.dens, 60), 2, 1500), especies: Z.length ? Z : ["carvalho", "freixo", "arbusto1"], arbustos: h(g(X.arbustos, 0.25), 0, 1), semente: (g(X.semente, 1) | 0) || 1 };
}
function E(W) {
var X = {}; return e(W).map(D).filter(function (Y) { if (!Y || X[Y.id]) return false; X[Y.id] = 1; return true; }).slice(0, B);
}
function F(W, X) {
var Y = D(W); X = X || {};
if (!Y) return { ok: false, motivo: "Plantio inválido (polígono com menos de 3 vértices ou área menor que 4 m²).", itens: [] };
var Z = X.cota || (X.G ? function (Da, Ea) { return t(X.G, Da, Ea); } : null); if (!Z) return { ok: false, motivo: "Sem terreno para assentar as árvores.", itens: [] };
var _ = X.G ? function (Da, Ea) { return u(X.G, Da, Ea); } : function () { return 0; }, $ = g(X.declMax, 32);
var aa = e(X.vias).map(function (Da) { return { L: q(Da.linha), meio: g(Da.larg, 7) / 2 + g(Da.margem, 2.5) }; });
var ba = e(X.evitar).map(q), ca = e(X.aguas);
var da = Y.poly, ea = Infinity, fa = -Infinity, ga = Infinity, ha = -Infinity;
da.forEach(function (Da) { ea = Math.min(ea, Da[0]); fa = Math.max(fa, Da[0]); ga = Math.min(ga, Da[1]); ha = Math.max(ha, Da[1]); });
var ia = Math.abs(m(da)), ja = ia / 10000, ka = Math.round(Y.dens * ja), la = Math.max(0, g(X.teto, 100000)), ma = 0;
if (ka > la) { ma = ka - la; ka = la; }
var na = j(Y.semente * 7919 + 13), oa = [], pa = 6, qa = {}, ra = 0, sa = { fora: 0, via: 0, evitar: 0, agua: 0, declive: 0, perto: 0 };
var ta = Math.round(ka * Y.arbustos), ua = ka - ta, va = Y.especies.map(function (Da) { return { id: Da, d: A[Da] }; });
var wa = va.filter(function (Da) { return Da.d.tipo === "arvore"; }), xa = va.filter(function (Da) { return Da.d.tipo === "arbusto"; });
if (!wa.length) { ta = ka; ua = 0; } if (!xa.length) { ua = ka; ta = 0; }
function ya(Da, Ea, Fa) {
if (!n(da, Da, Ea)) { sa.fora++; return false; }
var Ga;
for (Ga = 0; Ga < aa.length; Ga++) if (p(aa[Ga].L, Da, Ea, false) < aa[Ga].meio + Fa * 0.5) { sa.via++; return false; }
for (Ga = 0; Ga < ba.length; Ga++) if (n(ba[Ga], Da, Ea) || p(ba[Ga], Da, Ea, true) < 1.5 + Fa * 0.3) { sa.evitar++; return false; }
var Ha = Z(Da, Ea);
for (Ga = 0; Ga < ca.length; Ga++) if (f(ca[Ga].nivel) && Ha < ca[Ga].nivel + 0.35) { sa.agua++; return false; }
if (_(Da, Ea) > $) { sa.declive++; return false; }
var Ia = Math.floor(Da / pa), Ja = Math.floor(Ea / pa), Ka, La;
for (Ka = Ia - 1; Ka <= Ia + 1; Ka++) for (La = Ja - 1; La <= Ja + 1; La++) { var Ma = qa[Ka + "|" + La]; if (!Ma) continue; for (Ga = 0; Ga < Ma.length; Ga++) { var Na = Ma[Ga]; if (Math.hypot(Na.x - Da, Na.z - Ea) < (Na.r + Fa) * 0.55) { sa.perto++; return false; } } }
return true;
}
function za(Da) { var Ea = Da[Math.floor(na() * Da.length) % Da.length], Fa = Ea.d.alt[0] + (Ea.d.alt[1] - Ea.d.alt[0]) * na(); return { e: Ea, h: Fa, r: Fa * Ea.d.r }; }
function Aa(Da, Ea, Fa) {
var Ga = 0, Ha = Da * 40 + 400;
for (var Ia = 0; Ia < Ha && Ga < Da; Ia++, ra++) {
var Ja = za(Ea), Ka = ea + na() * (fa - ea), La = ga + na() * (ha - ga);
if (Fa === "arbusto" && na() < 0.72 && n(da, Ka, La) && p(da, Ka, La, true) > 7) continue;
if (!ya(Ka, La, Ja.r)) continue;
var Ma = { sp: Ja.e.id, tipo: Fa, x: Ka, y: Z(Ka, La), z: La, h: Ja.h, r: Ja.r, yaw: na() * Math.PI * 2, esc: 0.78 + 0.5 * na(), ref: "plantio:" + Y.id + ":" + oa.length };
oa.push(Ma); var Na = Math.floor(Ka / pa) + "|" + Math.floor(La / pa); (qa[Na] = qa[Na] || []).push(Ma); Ga++;
}
return Ga;
}
var Ba = ua ? Aa(ua, wa, "arvore") : 0, Ca = ta ? Aa(ta, xa, "arbusto") : 0;
return { ok: true, itens: oa, pedidas: ka, plantadas: Ba + Ca, arvores: Ba, arbustos: Ca, areaM2: ia, cortadas: ma, rejeitadas: sa, tentativas: ra };
}
function G(W, X, Y) {
var Z = E(W), _ = [], $ = g(Y, 100000), aa = [];
Z.forEach(function (ba) {
var ca = Object.assign({}, X, { teto: Math.max(0, $) }), da = F(ba, ca);
aa.push({ id: ba.id, nome: ba.nome, ok: da.ok, plantadas: da.plantadas || 0, cortadas: da.cortadas || 0, motivo: da.motivo || "" });
(da.itens || []).forEach(function (ea) { _.push(ea); }); $ -= (da.plantadas || 0);
});
return { itens: _, plantios: aa };
}
function H(W, X, Y) {
W = W || {}; if (!W.G || !(X > 0)) return [];
var Z = W.G, _ = j((g(Y, 7) | 0) * 104729 + 31), $ = [], aa = e(W.vias).map(function (sa) { return { L: q(sa.linha), meio: g(sa.larg, 7) / 2 + 4 }; });
var ba = e(W.evitar).map(q), ca = e(W.aguas), da = ["carvalho", "freixo", "choupo", "palmeira"], ea = Z.x0 + 10, fa = Z.x0 + (Z.nx - 1) * Z.dx - 10, ga = Z.z0 + 10, ha = Z.z0 + (Z.nz - 1) * Z.dx - 10;
for (var ia = 0, ja = X * 60; ia < ja && $.length < X; ia++) {
var ka = ea + _() * (fa - ea), la = ga + _() * (ha - ga), ma = true, na, oa = t(Z, ka, la);
if (u(Z, ka, la) > g(W.declMax, 24)) continue;
for (na = 0; na < aa.length && ma; na++) if (p(aa[na].L, ka, la, false) < aa[na].meio) ma = false;
for (na = 0; na < ba.length && ma; na++) if (n(ba[na], ka, la) || p(ba[na], ka, la, true) < 5) ma = false;
for (na = 0; na < ca.length && ma; na++) if (f(ca[na].nivel) && oa < ca[na].nivel + 0.6) ma = false;
for (na = 0; na < $.length && ma; na++) if (Math.hypot($[na].x - ka, $[na].z - la) < 14) ma = false;
if (!ma) continue;
var pa = da[Math.floor(_() * da.length) % da.length], qa = A[pa], ra = qa.alt[0] + (qa.alt[1] - qa.alt[0]) * _();
$.push({ sp: pa, tipo: "arvore", x: ka, y: oa, z: la, h: ra, r: ra * qa.r, yaw: _() * Math.PI * 2, esc: 0.8 + 0.55 * _(), ref: "isolada:" + $.length });
}
return $;
}
function I(W, X, Y) {
var Z = q(X.poly), _ = g(X.nivel, NaN); if (Z.length < 3 || !f(_)) return null;
var $ = Infinity, aa = -Infinity, ba = Infinity, ca = -Infinity; Z.forEach(function (ta) { $ = Math.min($, ta[0]); aa = Math.max(aa, ta[0]); ba = Math.min(ba, ta[1]); ca = Math.max(ca, ta[1]); });
var da = Math.max(0, Math.floor(($ - W.x0) / W.dx) - 2), ea = Math.min(W.nx - 1, Math.ceil((aa - W.x0) / W.dx) + 2), fa = Math.max(0, Math.floor((ba - W.z0) / W.dx) - 2), ga = Math.min(W.nz - 1, Math.ceil((ca - W.z0) / W.dx) + 2);
var ha = ea - da + 1, ia = ga - fa + 1, ja = new Float32Array(ha * ia), ka = 0, la = 0, ma = 0, na, oa, pa = Y || [0, 0, 0];
for (oa = 0; oa < ia; oa++) for (na = 0; na < ha; na++) {
var qa = W.x0 + (da + na) * W.dx, ra = W.z0 + (fa + oa) * W.dx, sa = n(Z, qa, ra) ? Math.max(0, _ - W.y[(fa + oa) * W.nx + da + na]) : 0;
ja[oa * ha + na] = sa; if (sa > ka) ka = sa; if (sa > 0.01) { la += W.dx * W.dx; ma += sa * W.dx * W.dx; }
}
return { x0: W.x0 + da * W.dx - pa[0], z0: W.z0 + fa * W.dx - pa[2], dx: W.dx, nx: ha, nz: ia, nivel: _ - pa[1], prof: ja, pMax: ka, area: la, volume: ma, tipo: "lago" };
}
function J(W, X, Y) {
if (!W || !X || !W.nx) return null;
var Z = W.nx, _ = W.nz, $ = Z * _, aa = new Float32Array($), ba = new Float32Array($), ca = 0, da = 0, ea = 0, fa, ga = Y || [0, 0, 0];
for (fa = 0; fa < $; fa++) {
var ha = W.ativo && !W.ativo[fa] ? 0 : X.h[fa] / 2000;
if (ha >= 0.01) { aa[fa] = ha; ba[fa] = W.zb[fa] + ha - ga[1]; if (ha > ca) ca = ha; da += W.dx * W.dx; ea += ha * W.dx * W.dx; } else ba[fa] = W.zb[fa] - ga[1] - 0.2;
}
return { x0: W.x0 - ga[0], z0: W.z0 - ga[2], dx: W.dx, nx: Z, nz: _, nivelPorNo: ba, prof: aa, pMax: ca, area: da, volume: ea, tipo: "chuva", ativo: W.ativo || null };
}
function K(W) {
var X = W.nx, Y = W.nz, Z = X * Y, _ = new Float32Array(Z * 3), $ = new Float32Array(Z), aa = [], ba, ca, da;
for (ca = 0; ca < Y; ca++) for (ba = 0; ba < X; ba++) {
da = ca * X + ba; _[3 * da] = W.x0 + ba * W.dx; _[3 * da + 1] = W.nivelPorNo ? W.nivelPorNo[da] : W.nivel; _[3 * da + 2] = W.z0 + ca * W.dx; $[da] = W.prof[da];
}
for (ca = 0; ca < Y - 1; ca++) for (ba = 0; ba < X - 1; ba++) {
var ea = ca * X + ba, fa = ea + 1, ga = ea + X, ha = ga + 1;
if (W.prof[ea] > 0.005 || W.prof[fa] > 0.005 || W.prof[ga] > 0.005 || W.prof[ha] > 0.005) aa.push(ea, ga, fa, fa, ga, ha);
}
return { pos: _, prof: $, idx: new Uint32Array(aa), n: Z, tris: aa.length / 3 };
}
function L() { return a.BIM || null; }
function M() { try { var W = L(), X = W && W.editarEstado ? W.editarEstado() : null; return X ? X.estado : null; } catch (Y) { return null; } }
function N() { try { var W = L(); return W && W.editarOps ? e(W.editarOps()) : []; } catch (X) { return []; } }
var O = { final: 3, projeto: 2, existente: 1, camada: 0 };
function P(W) {
var X = a.InfSuperficie, Y = M(); if (!X || !X.listar || !Y || !Y.terreno) return null;
var Z = X.listar(Y.terreno); if (!Z.length) return null;
if (W != null) { var _ = Z.filter(function ($) { return String($.id) === String(W); })[0]; if (_) return _; }
return Z.slice().sort(function ($, aa) { return (O[aa.papel] || 0) - (O[$.papel] || 0); })[0];
}
function Q() {
var W = P(); var X = W && W.el && W.el.geo; if (!X || !f(Number(X.lat0)) || !f(Number(X.lon0))) return null;
return { lat: Number(X.lat0), lon: Number(X.lon0), norte: 0, fonte: "georreferência da superfície (" + (X.fonte || "INF") + ")" };
}
function R() {
var W = a.InfEixoUI, X = [];
N().forEach(function (_) { return _; });
var Y = {}, Z = {}; N().forEach(function (_) { if (_ && _.op === "infEixo" && _.id != null) Y[_.id] = _; else if (_ && _.op === "infEixoApagar" && _.alvo != null) Z[_.alvo] = 1; });
Object.keys(Y).forEach(function (_) {
if (Z[_]) return; var $ = Y[_], aa = $.secao || {}, ba = g(aa.larguraE, 3.5) + g(aa.larguraD, 3.5);
X.push({ id: _, nome: $.nome, linha: e($.pis).map(function (ca) { return [g(ca.x, 0), g(ca.z, 0)]; }), larg: ba });
});
void W; return X;
}
function S() {
var W = a.InfTanqueUI, X = a.InfTanque, Y = W && W._U ? W._U.res : null; if (!Y || !Y.ok || !Y.g || !X) return null;
var Z = Y.g, _ = X.nivel(Z, Z.NA);
return { g: Z, NA: Z.NA, poly: _.poly, dique: Z.Cout || Z.C, mod: function ($, aa, ba) { var ca = X.projetoZ(Z, $, aa, ba); return f(ca) ? ca : ba; } };
}
function T() {
var W = a.InfAguaUI, X = W && W._U; if (!X || !X.grade || !e(X.quadros).length) return null;
var Y = X.quadros, Z = f(X.tempoS) ? X.tempoS : Y[Y.length - 1].t, _ = 0; while (_ < Y.length - 1 && Y[_ + 1].t <= Z) _++;
return { grade: X.grade, quadro: Y[_], t: Y[_].t };
}
function U(W) {
W = W || {};
var X = P(W.topoId); if (!X) return null;
var Y = l(W.nivel), Z = W.origem || [0, 0, 0], _ = [], $ = null;
try { $ = S(); } catch (na) { _.push("tanque: " + na.message); }
var aa = $ ? [$.mod] : [];
var ba = r(X.S, { passo: Y.passo, maxCel: Y.maxCel, mod: aa, suavizar: "auto" }); if (!ba.ok) return { ok: false, motivo: ba.motivo };
var ca = e(W.vias).length ? W.vias : R(), da = e(W.cortes), ea = e(W.lagos).slice();
if ($) ea.push({ poly: $.poly, nivel: $.NA, origem: "tanque" });
var fa = null, ga = a.InfMapaUI && a.InfMapaUI.imagemDe ? a.InfMapaUI.imagemDe(X.id) : null;
if (ga && ga.canvas && ga.ctx && a.InfMapa && W.semFoto !== true) fa = { canvas: ga.canvas, ctx: ga.ctx, uv: function (na, oa) { return a.InfMapa.uvDe(na, oa, ga.ctx); } };
else if (W.semFoto !== true) _.push("foto de satélite (use 'Terreno pelo mapa' para a superfície): o terreno usa material por classe");
var ha = v(ba, { origem: Z, vias: ca, cortes: da, aguas: ea, foto: fa });
var ia = []; ea.forEach(function (na) { var oa = I(ba, na, Z); if (oa && oa.pMax > 0.02) ia.push(oa); });
var ja = null; try { ja = T(); } catch (na) {}
if (ja) { var ka = J(ja.grade, ja.quadro, Z); if (ka && ka.pMax > 0.02) { ka.t = ja.t; ia.push(ka); } }
var la = []; if ($ && $.dique) la.push($.dique); da.forEach(function (na) { la.push(na); });
var ma = Y.curvas ? x(ba, { origem: Z, passo: W.passoCurvas, mestraCada: W.mestraCada }) : null;
return {
ok: true, versao: b, nivel: W.nivel || "alta", perfil: Y, superficie: { id: X.id, nome: X.nome, papel: X.papel }, G: ba, malha: ha,
moldura: w(ba, Y.moldura, Z), curvas: ma, laminas: ia, foto: fa, vias: ca, evitar: la, aguas: ea.map(function (na) { return { nivel: na.nivel }; }),
plantios: E(W.plantios), local: Q(), ausentes: _, origem: Z,
caixa: { x0: ba.x0, z0: ba.z0, x1: ba.x0 + (ba.nx - 1) * ba.dx, z1: ba.z0 + (ba.nz - 1) * ba.dx, zmin: ba.zmin, zmax: ba.zmax }
};
}
var V = {
VERSAO: b, PERFIL: k, ESPECIES: A, TETO_PLANTIOS: B, perfil: l,
amostrarGrade: r, cotaGrade: t, declGrade: u, malhaTerreno: v, moldura: w, curvasSuaves: x, chaikin: z,
normalizarPlantio: D, normalizarPlantios: E, isoladas: H, plantar: F, plantarTodos: G,
laminaDeLago: I, laminaDeChuva: J, malhaLamina: K,
dentroPoli: n, areaPoli: m, distPoli: p, mulberry32: j,
superficieDaObra: P, localGeo: Q, viasDaObra: R, dadosCena: U
};
a.InfCena = V;
if (typeof module !== "undefined" && module.exports) module.exports = V;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
