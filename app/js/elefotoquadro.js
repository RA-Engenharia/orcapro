/*RA:bd906f295f076ebab5c2fff3eba57367:15b9cf1cebcbc6d1068dea823350b12d*/
(function (a) {
"use strict";
var b = Math.PI, c = b * 2;
function d() { if (a.HidPecaFoto) return a.HidPecaFoto; if (typeof require === "function") { try { return require("./hidpecafoto.js"); } catch (X) { return null; } } return null; }
function e() { if (a.EleFotoDin) return a.EleFotoDin; if (typeof require === "function") { try { return require("./elefotodin.js"); } catch (X) { return null; } } return null; }
function f(X, Y, Z, _) { return [[X - Z / 2, Y - _ / 2], [X + Z / 2, Y - _ / 2], [X + Z / 2, Y + _ / 2], [X - Z / 2, Y + _ / 2]]; }
function g(X, Y, Z, _, $, aa) {
$ = Math.min($, Z / 2 - 0.01, _ / 2 - 0.01); if (!($ > 0.05) || !aa) return f(X, Y, Z, _); var ba = [];
[[1, -1, -b / 2], [1, 1, 0], [-1, 1, b / 2], [-1, -1, b]].forEach(function (ca) { for (var da = 0; da <= aa; da++) { var ea = ca[2] + b / 2 * da / aa; ba.push([X + ca[0] * (Z / 2 - $) + $ * Math.cos(ea), Y + ca[1] * (_ / 2 - $) + $ * Math.sin(ea)]); } }); return ba;
}
function h(X, Y, Z, _, $, aa) {
var ba = d(), ca = [], da, ea = []; Z = Z || [];
function fa(na) { var oa = ca.length; na.forEach(function (pa) { ca.push(pa); }); return na.map(function (pa, qa) { return oa + qa; }); }
da = fa(Y); Z.forEach(function (na) { ea.push(fa(na)); });
var ga = ba.chapa.triangular(ca, da, ea); ba.abrir(X);
var ha = X.v.length, ia = ha + ca.length; ca.forEach(function (na) { X.v.push([na[0], na[1], _, 0]); }); ca.forEach(function (na) { X.v.push([na[0], na[1], $, 0]); });
ga.forEach(function (na) { if (!aa) ba.tri(X, ia + na[0], ia + na[1], ia + na[2]); ba.tri(X, ha + na[0], ha + na[2], ha + na[1]); });
if (aa) { var ja = X.v.length, ka = ca.concat(aa), la = aa.map(function (na, oa) { X.v.push([na[0], na[1], $, 0]); return ca.length + oa; }); void ja; ba.chapa.triangular(ka, da, [la]).concat(ba.chapa.triangular(ka, la, ea)).forEach(function (na) { ba.tri(X, ia + na[0], ia + na[1], ia + na[2]); }); }
function ma(na, oa) { for (var pa = 0; pa < na.length; pa++) { var qa = na[pa], ra = na[(pa + 1) % na.length]; if (oa) { var sa = qa; qa = ra; ra = sa; } ba.tri(X, ha + qa, ha + ra, ia + ra); ba.tri(X, ha + qa, ia + ra, ia + qa); } }
ma(da, false); ea.forEach(function (na) { ma(na, true); }); ba.fechar(X);
}
function i(X, Y, Z, _, $, aa, ba) { h(X, d().chapa.circulo(_, ba).map(function (ca) { return [Y + ca[0], Z + ca[1]]; }), [], $, aa); }
function j(X, Y, Z, _, $) { d().torno(X, _, $, { volta: true, eixo: [0, 0, 1], c: [Y, Z, 0] }); }
function k(X, Y, Z, _, $, aa, ba) {
var ca = d(), da, ea = X.v.length; for (da = 0; da < $; da++) { var fa = c * da / $; [Z - _, Z + _].forEach(function (ha) { var ia = Y(ha * Math.cos(fa), ha * Math.sin(fa)); X.v.push([ia[0], ia[1], ia[2], aa]); }); }
for (da = 0; da < $; da++) { if (ba && da % ($ / 4) === 1) continue; var ga = (da + 1) % $; ca.tri(X, ea + 2 * da, ea + 2 * da + 1, ea + 2 * ga + 1); ca.tri(X, ea + 2 * da, ea + 2 * ga + 1, ea + 2 * ga); }
}
function l(X, Y, Z, _, $, aa, ba) { var ca = X.v.length; [[Z, $], [_, $], [_, aa], [Z, aa]].forEach(function (da) { var ea = Y(da[0], da[1]); X.v.push([ea[0], ea[1], ea[2], ba || 0]); }); d().tri(X, ca, ca + 1, ca + 2); d().tri(X, ca, ca + 2, ca + 3); }
function m(X) {
var Y = Math.round(X.mod || 0), Z = X.W * 1000, _ = X.H * 1000, $ = X.D * 1000, aa = Math.max(1, Math.round(X.rows || 1)), ba = Math.max(1, Math.round(X.cap || 12)), ca, da = [], ea = {};
ea.mudo = X.mudo === 1; ea.mod = Y; ea.W = Z; ea.H = _; ea.D = $; ea.rows = aa; ea.cap = ba; ea.df = Y === 2 ? 3 : Math.min(X.df > 0 ? X.df * 1000 : 22, $ * 0.5); ea.sob = Math.max(0, X.sob * 1000 || 0); ea.t = Math.max(0.8, X.t * 1000 || 2.5);
ea.zd = Math.min(20, Math.max(4, $ - 85)); ea.zp = ea.zd + 64; ea.zb = $ - ea.df;
var fa = aa > 1 ? (_ - (Y === 2 ? 185 : Y === 1 || Y === 3 ? 190 : 110)) / (aa - 1) : 0; if (aa > 1 && fa < 96) fa = Math.min(96, (_ - 100) / (aa - 1)); ea.aperto = aa > 1 && fa < 92;
var ga = aa > 1 ? Math.min(Y === 0 ? 133 : Y === 1 || Y === 3 ? 139 : 115, fa) : 0, ha = Y === 2 ? Math.min(18, Math.max(0, _ / 2 - 60 - ga * (aa - 1) / 2) * 0.35) : 0;
for (ca = 0; ca < aa; ca++) da.push(ha + ga * (aa - 1) / 2 - ca * ga); ea.y = da; ea.passo = ga;
ea.jw = Math.min(ba * 17.7 + 6, Z - 2 * ea.sob - 2 * ea.t - 8); ea.jh = 48.5; ea.dh = Math.min(Y === 1 ? 127 : Y === 3 ? _ * 0.675 : 89.6, _ - 30, aa > 1 ? ga - 6 : 1e9); ea.dw = Y === 1 ? Math.min(ba * 17.7 + 9, Z - 32) : Z;
ea.bw = Z - 2 * ea.sob; ea.bh = _ - 2 * ea.sob; ea.et = Y === 2 ? -34 : 34;
ea.ct = Math.min(ba * 17.7 / 2 + 11, ea.bw / 2 - ea.t - 15.6); ea.av = Y === 0 && ea.sob >= 11 && ea.zb >= 45 ? Math.min(17, ea.sob - 5) : 0;
if (!(Z > 100 && _ > 100 && $ > 50 && ea.bw > 90 && ea.bh > 90)) throw new Error("medida fora do esperado (largura " + Z + ", altura " + _ + ", profundidade " + $ + " mm)");
return ea;
}
function n(X, Y) {
if (X.av > 6) return { vert: 1, x: X.bw / 2 + X.av - X.t - 6, y: 0, z: Math.max(X.t + 6, X.zb - 28) + 0.2 };
if (2 * Y + 30 <= X.bw - 2 * X.t) return { vert: 0, x: Math.min(X.bw / 2 - X.t - 10 - Y / 2, X.bw * 0.24), y: -(X.bh / 2 - X.t - 11), z: X.t };
return { vert: 1, x: X.bw / 2 - X.t - 6.5, y: 0, z: X.t };
}
function o() { var X = {}, Y = d(); ["corpo", "frente", "torre", "vidro", "fecho", "metal", "escuro", "costura", "marca", "pino"].forEach(function (Z) { X[Z] = Y.Bruta(); X[Z].luz = true; }); return X; }
function p(X, Y, Z) {
var _ = Y.bw / 2, $ = Y.bh / 2, aa = Y.t, ba = Y.zb, ca = Math.max(aa + 6, ba - 28), da = Y.av, ea = 38.5; if (!Z || da < 6) { q(X, Y.bw, Y.bh, aa, ba); return; }
var fa = Math.min(ea, _ - 24), ga = Math.min(Math.max(43, ea * Y.rows * 0.95), $ - 24), ha = d();
function ia(Ba, Ca) { var Da = _ - Ba, Ea = $ - Ba, Fa = fa - Ca, Ga = ga - Ca; return [[-Da, -Ea], [-Fa, -Ea], [Fa, -Ea], [Da, -Ea], [Da, -Ga], [Da, Ga], [Da, Ea], [Fa, Ea], [-Fa, Ea], [-Da, Ea], [-Da, Ga], [-Da, -Ga]]; }
function ja(Ba, Ca) { var Da = _ - Ba, Ea = $ - Ba, Fa = fa - Ca, Ga = ga - Ca, Ha = da; return [[-Da, -Ea], [-Fa, -Ea], [-Fa, -Ea - Ha], [Fa, -Ea - Ha], [Fa, -Ea], [Da, -Ea], [Da, -Ga], [Da + Ha, -Ga], [Da + Ha, Ga], [Da, Ga], [Da, Ea], [Fa, Ea], [Fa, Ea + Ha], [-Fa, Ea + Ha], [-Fa, Ea], [-Da, Ea], [-Da, Ga], [-Da - Ha, Ga], [-Da - Ha, -Ga], [-Da, -Ga]]; }
ha.abrir(X);
function ka(Ba, Ca) { var Da = X.v.length; Ba.forEach(function (Ea) { X.v.push([Ea[0], Ea[1], Ca, 0]); }); return { i: Da, n: Ba.length }; }
function la(Ba, Ca, Da) { for (var Ea = 0; Ea < Ba.n; Ea++) { var Fa = (Ea + 1) % Ba.n; if (Da) { ha.tri(X, Ba.i + Fa, Ba.i + Ea, Ca.i + Ea); ha.tri(X, Ba.i + Fa, Ca.i + Ea, Ca.i + Fa); } else { ha.tri(X, Ba.i + Ea, Ba.i + Fa, Ca.i + Fa); ha.tri(X, Ba.i + Ea, Ca.i + Fa, Ca.i + Ea); } } }
function ma(Ba, Ca, Da) { ha.chapa.triangular(Ba, Ba.map(function (Ea, Fa) { return Fa; }), []).forEach(function (Ea) { if (Da) ha.tri(X, Ca.i + Ea[0], Ca.i + Ea[1], Ca.i + Ea[2]); else ha.tri(X, Ca.i + Ea[0], Ca.i + Ea[2], Ca.i + Ea[1]); }); }
function na(Ba, Ca) {
var Da = Math.min(34, _ * 0.4), Ea = f(0, 0, 2 * (_ - Da), 2 * ($ - Da)), Fa = X.v.length, Ga = Ba.concat(Ea), Ha = Ea.map(function (Ia, Ja) { X.v.push([Ia[0], Ia[1], aa, 0]); return Ba.length + Ja; });
ha.chapa.triangular(Ga, Ba.map(function (Ia, Ja) { return Ja; }), [Ha]).forEach(function (Ia) { var Ja = Ia.map(function (Ka) { return Ka < Ba.length ? Ca.i + Ka : Fa + Ka - Ba.length; }); ha.tri(X, Ja[0], Ja[1], Ja[2]); }); ha.tri(X, Fa, Fa + 1, Fa + 2); ha.tri(X, Fa, Fa + 2, Fa + 3);
}
var oa = ia(0, 0), pa = ia(aa, aa), qa = ja(0, 0), ra = ja(aa, aa), sa = ka(oa, 0), ta = ka(oa, ca - aa), ua = ka(qa, ca - aa), va = ka(qa, ba), wa = ka(pa, aa), xa = ka(pa, ca), ya = ka(ra, ca), za = ka(ra, ba);
ma(oa, sa, false); la(sa, ta, false); la(ua, va, false); na(pa, wa); la(wa, xa, true); la(ya, za, true);
[[1, 2, 3, 4], [6, 7, 8, 9], [11, 12, 13, 14], [16, 17, 18, 19]].forEach(function (Ba) {
ha.tri(X, ua.i + Ba[0], ua.i + Ba[2], ua.i + Ba[1]); ha.tri(X, ua.i + Ba[0], ua.i + Ba[3], ua.i + Ba[2]); ha.tri(X, ya.i + Ba[0], ya.i + Ba[1], ya.i + Ba[2]); ha.tri(X, ya.i + Ba[0], ya.i + Ba[2], ya.i + Ba[3]);
});
var Aa = ha.chapa.triangular(qa.concat(ra), qa.map(function (Ba, Ca) { return Ca; }), [ra.map(function (Ba, Ca) { return qa.length + Ca; })]);
Aa.forEach(function (Ba) { var Ca = Ba.map(function (Da) { return Da < qa.length ? va.i + Da : za.i + Da - qa.length; }); ha.tri(X, Ca[0], Ca[1], Ca[2]); });
ha.fechar(X);
}
function q(X, Y, Z, _, $, aa, ba) {
var ca = d(), da = g(0, 0, Y, Z, aa || 0, ba || 0), ea = g(0, 0, Y - 2 * _, Z - 2 * _, aa ? Math.max(0.3, aa - _) : 0, ba || 0); ca.abrir(X);
function fa(na, oa) { return ca.anel(X, na.map(function (pa) { return [pa[0], pa[1], oa, 0]; })); }
var ga = fa(da, 0), ha = fa(da, $), ia = fa(ea, $), ja = fa(ea, _), ka = da.length, la, ma = ca.chapa.triangular(da, da.map(function (na, oa) { return oa; }), []);
ca.liga(X, ga, ha); ca.liga(X, ha, ia); ca.liga(X, ia, ja); ma.forEach(function (na) { ca.tri(X, ga.i + na[0], ga.i + na[2], ga.i + na[1]); ca.tri(X, ja.i + na[0], ja.i + na[1], ja.i + na[2]); }); ca.fechar(X);
}
function r(X, Y, Z) {
var _ = Y.mod === 2, $; if (_) q(X.corpo, Y.bw, Y.bh, Y.t, Y.zb + (Y.sob ? 0 : Y.df)); else p(X.corpo, Y, Y.mod === 0 && Z < 2);
if (Z === 2) return;
var aa = Y.bw / 2, ba = Y.bh / 2, ca = Y.zb * 0.46, da = Z === 0 ? 24 : 12, ea = Z === 0 ? 0.35 : 0.5, fa = -0.5;
function ga(ma, na, oa) { k(X.costura, na, ma, ea, da, fa, true); if (Z === 0) k(X.costura, oa, ma, ea, da, fa, true); }
var ha = Y.rows > 1 ? [[-108.5, 14.5], [-65, 11.6], [-22, 14.5], [22, 14.5], [65, 11.6], [108.5, 14.5]] : [[-Math.min(58, ba - 18), 14.5], [-19, 11.6], [19, 11.6], [Math.min(58, ba - 18), 14.5]], ia = 0.05, ja = Y.t;
if (Y.mod === 0) ha = ha.filter(function (ma) { return Math.abs(ma[0]) < ba - 15; });
[-1, 1].forEach(function (ma) {
ha.forEach(function (na) { ga(na[1], function (oa, pa) { return [ma * (aa + ia), na[0] + pa, ca + (ma > 0 ? -oa : oa)]; }, function (oa, pa) { return [ma * (aa - ja - ia), na[0] + pa, ca + (ma > 0 ? oa : -oa)]; }); });
[[aa - 20, 11.6], [aa - 61, 14.5], [-(aa - 61), 14.5], [-(aa - 20), 11.6]].forEach(function (na) { if (Math.abs(na[0]) < 12 && na[0] < 0 || aa < 60 && na[1] > 12) return; ga(na[1], function (oa, pa) { return [na[0] + oa, ma * (ba + ia), ca + (ma > 0 ? -pa : pa)]; }, function (oa, pa) { return [na[0] + oa, ma * (ba - ja - ia), ca + (ma > 0 ? pa : -pa)]; }); if (!_) ga(na[1], function (oa, pa) { return [na[0] - oa, ma * (ba - 21.6) + pa, -ia]; }, function (oa, pa) { return [na[0] + oa, ma * (ba - 21.6) + pa, ja + ia]; }); });
});
if (Y.mod === 0 && Z === 0) { s(X.costura, 0, 0, 42, u(ja), -0.3); }
var ka = Y.zd + 5.5 - 7.5, la = Y.ct; if (ka > ja + 1.5) Y.y.forEach(function (ma) { [-1, 1].forEach(function (na) {
var oa = na * la; if (_ || ka < 8) { h(X.torre, f(oa, ma, 14, 22), [], ja - 0.2, ka); return; }
var pa = Math.min(23, aa - ja - 0.6 - la); j(X.torre, oa, ma, [[ja - 0.2, pa], [ka - 2.5, Math.min(14, pa - 1)], [ka - 2.5, Math.min(11.6, pa - 3)], [ja - 0.2, pa - 2.4]], Z === 0 ? 28 : 12); h(X.torre, f(oa, ma, 16, 20), [], ja - 0.2, ka);
if (Z === 0) [-1, 1].forEach(function (qa) { h(X.torre, f(oa + na * 6.5, ma + qa * 13.4, 5, 5), [], ka - 6, ka + 5.5); });
}); });
if (Y.mod === 0 && Z === 0 && Y.sob > 14) [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (ma) {
var na = [ma[0] * (aa + 8.5), ma[1] * (ba + 8.5)];
i(X.corpo, na[0], na[1], 6.6, Y.zb - 5, Y.zb - 0.4, 14); h(X.corpo, d().chapa.virado([[na[0] - ma[0] * 17, na[1] - ma[1] * 8.4], [na[0] - ma[0] * 8.4, na[1] - ma[1] * 17], [na[0] - ma[0] * 8.4, na[1] - ma[1] * 13], [na[0] + ma[0] * 4.6, na[1] - ma[1] * 4.6], [na[0] - ma[0] * 4.6, na[1] + ma[1] * 4.6], [na[0] - ma[0] * 13, na[1] - ma[1] * 8.4]]), [], Y.zb - 4.9, Y.zb - 0.5);
h(X.escuro, d().chapa.circulo(2.4, 10).map(function (oa) { return [na[0] + oa[0], na[1] + oa[1]]; }), [], Y.zb - 0.42, Y.zb - 0.34);
});
}
function s(X, Y, Z, _, $, aa) {
var ba = _ / 38, ca, da, ea = 8, fa = d(), ga = Y - _ / 2;
[[0, 6.4, 7.6, 0.75], [2.7, 5.6, 6.6, 0.65], [5.1, 4.4, 5.6, 0.55]].forEach(function (ha) {
var ia = X.v.length; for (ca = 0; ca <= ea; ca++) { var ja = ca / ea, ka = ha[3] * Math.sin(b * Math.max(0.03, Math.min(0.97, ja))), la = ha[0] + ha[1] * ja * ja, ma = ha[2] * (ja - 0.5), na = 2 * ha[1] * ja, oa = ha[2], pa = Math.sqrt(na * na + oa * oa); [-1, 1].forEach(function (qa) { var ra = $(ga + ba * (la + qa * ka * oa / pa), Z + ba * (ma - qa * ka * na / pa)); X.v.push([ra[0], ra[1], ra[2], aa || 0]); }); }
for (da = 0; da < ea; da++) { fa.tri(X, ia + 2 * da, ia + 2 * da + 1, ia + 2 * da + 3); fa.tri(X, ia + 2 * da, ia + 2 * da + 3, ia + 2 * da + 2); }
});
e().texto(X, "AMANCO", ga + 11 * ba, Z - 0.4 * ba, 4.9 * ba, $, { luz: aa, peso: 0.17, esp: 0.24 });
}
function t(X, Y, Z, _, $) {
[[0, 1, 0.93, 1], [0, 0.08, 0.3, 1], [0, 1, 0, 0.07], [0.92, 1, 0, 0.72], [0.14, 0.21, 0.3, 0.72], [0.28, 0.35, 0.3, 0.72], [0, 0.35, 0.3, 0.37], [0.43, 0.5, 0.3, 0.72], [0.43, 0.64, 0.65, 0.72], [0.43, 0.64, 0.3, 0.37], [0.5, 0.64, 0.47, 0.54], [0.57, 0.64, 0.47, 0.72], [0.72, 0.79, 0.3, 0.72], [0.72, 1, 0.65, 0.72], [0.72, 1, 0.3, 0.37]]
.forEach(function (aa) { l(X, $, Y + _ * aa[0], Y + _ * aa[1], Z + _ * 0.92 * aa[2], Z + _ * 0.92 * aa[3]); });
}
function u(X) { return function (Y, Z) { return [Y, Z, X + 0.05]; }; }
function v(X, Y, Z, _, $) {
if ($ === 2) return; var aa = $ === 0 ? 28 : 12, ba = u(_ + 0.8), ca = e();
i(X.fecho, Y, Z, 10.4, _ - 0.4, _ + 0.8, aa); k(X.costura, function (ea, fa) { return [Y + ea, Z + fa, _ + 0.05]; }, 12.2, 0.35, aa, -0.45);
l(X.escuro, ba, Y - 5.2, Y + 5.2, Z - 0.7, Z + 0.7); l(X.escuro, ba, Y - 0.7, Y + 0.7, Z - 5.2, Z + 5.2);
if ($ === 0 && ca) { var da = Y < 0 ? -1 : 1; ca.texto(X.escuro, "ABERTO", Y, Z + 13.8, 2.3, u(_), { alinha: "centro", peso: 0.14 }); ca.texto(X.escuro, "TRAVADO", 0, 0, 2.3, function (ea, fa) { return [Y + da * (16.6 + fa), Z - da * ea, _ + 0.05]; }, { alinha: "centro", peso: 0.14 }); }
}
function w(X, Y) { X.y.forEach(function (Z, _) { Y(Z, _); }); }
function x(X, Y, Z) {
var _ = Y.W, $ = Y.H, aa = Y.D, ba = Z === 0 ? 3 : 0, ca = [$ / 2], da, ea = Z === 2 ? 0 : 0.8;
w(Y, function (ha) { ca.push(ha + Y.dh / 2, ha - Y.dh / 2); }); ca.push(-$ / 2);
for (da = 0; da < ca.length; da += 2) { var fa = ca[da], ga = ca[da + 1]; if (fa - ga < 1) continue;
e().barra(X.frente, d().chapa.virado(ea ? [[Y.zb, ga], [aa - ea, ga], [aa, ga + ea], [aa, fa - ea], [aa - ea, fa], [Y.zb, fa]] : [[Y.zb, ga], [aa, ga], [aa, fa], [Y.zb, fa]]), -_ / 2, _ / 2, ea); }
w(Y, function (ha, ia) {
h(X.frente, f(0, ha, _ - 0.6, Y.dh), [g(0, ha, Y.jw, Y.jh, 1.5, ba ? 2 : 0)], Y.zp - 2.5, Y.zp, Z < 2 ? f(0, ha, _ - 14, Y.jh + (Y.dh - Y.jh) * 0.5) : null);
if (Z === 2) return;
[-1, 1].forEach(function (pa) { h(X.frente, f(pa * (_ / 2 - 1.5), ha, 2.4, Y.dh), [], Y.zb, Y.zp + 4); if (_ / 2 - Y.jw / 2 > 46) h(X.frente, f(pa * (_ / 2 - 23.5 - 9.7), ha, 19.5, Y.dh), [], Y.zp - 0.4, Y.zp + 1.2); });
if (Y.dh > 84) { var ja = -0.3, ka = u(Y.zp), la = Y.jw / 2, ma = ha + Y.et - 9.5, na = ma + 19; if (na < ha + Y.dh / 2 - 0.5) [[-la, la, ma - 0.2, ma + 0.2], [-la, la, na - 0.2, na + 0.2], [-la - 0.2, -la + 0.2, ma, na], [la - 0.2, la + 0.2, ma, na]].forEach(function (pa) { l(X.costura, ka, pa[0], pa[1], pa[2], pa[3], ja); }); }
var oa = Y.jw / 2 + 13.8; if (oa + 12 < _ / 2 - 4) [-1, 1].forEach(function (pa) { v(X, pa * oa, ha, Y.zp, Z); });
});
if (Z === 0) s(X.costura, 0, -$ / 2 + ($ / 2 - Y.dh / 2 + Y.y[Y.rows - 1]) * 0.58, 42, u(aa), -0.2);
}
function y(X) { var Y = X.zb + 9, Z = X.D - 9; return function (_) { var $ = _ / (X.H / 2); return Z - (Z - Y) * $ * $; }; }
function z(X, Y, Z, _, $, aa) {
var ba = [], ca = [], da, ea = aa || y(X), fa = Array.isArray(_) ? _.filter(function (ga) { return ga > Y - 0.01 && ga < Z + 0.01; }) : null; if (!fa) { fa = []; for (da = 0; da <= _; da++) fa.push(Y + (Z - Y) * da / _); }
fa.forEach(function (ga) { ba.push([ea(ga), ga]); ca.unshift([ea(ga) - $, ga]); }); return d().chapa.virado(ba.concat(ca));
}
function A(X, Y) {
var Z = [-X.H / 2, X.H / 2], _, $, aa; X.y.forEach(function (ba) { Z.push(ba - X.dh / 2, ba + X.dh / 2); }); aa = Z.length;
for (_ = 1; _ < Y; _++) { $ = -X.H / 2 + X.H * _ / Y; if (!Z.slice(0, aa).some(function (ba) { return Math.abs(ba - $) < 2; })) Z.push($); } return Z.sort(function (ba, ca) { return ba - ca; });
}
function B(X, Y, Z) {
var _ = Y.W, $ = Y.H, aa = Z === 0 ? 14 : Z === 1 ? 6 : 2, ba = y(Y), ca = e().barra, da = (_ - Y.dw) / 2, ea = Y.y[0] + Y.dh / 2, fa = Y.y[Y.rows - 1] - Y.dh / 2, ga, ha = A(Y, aa);
if (da > 0.5) [-1, 1].forEach(function (ia) { var ja = ia < 0 ? -_ / 2 : _ / 2 - da; ca(X.frente, z(Y, -$ / 2, $ / 2, ha, 2.5), ja, ja + da, 0); });
ca(X.frente, z(Y, ea, $ / 2, ha, 2.5), -Y.dw / 2, Y.dw / 2, 0); ca(X.frente, z(Y, -$ / 2, fa, ha, 2.5), -Y.dw / 2, Y.dw / 2, 0);
for (ga = 1; ga < Y.rows; ga++) ca(X.frente, z(Y, Y.y[ga] + Y.dh / 2, Y.y[ga - 1] - Y.dh / 2, ha, 2.5), -Y.dw / 2, Y.dw / 2, 0);
if (Z < 2) { [-1, 1].forEach(function (ia) { h(X.frente, f(0, ia * ($ / 2 - 1.25), _, 2.5), [], Y.zb, ba($ / 2) - 1); ca(X.frente, d().chapa.virado(C(Y, Z === 0 ? 10 : 4)), ia < 0 ? -_ / 2 : _ / 2 - 2.5, ia < 0 ? -_ / 2 + 2.5 : _ / 2, 0); }); }
w(Y, function (ia, ja) {
var ka = Y.mod === 3, la = ka ? _ - 5.4 : Y.dw + 3; h(X.frente, f(0, ia, la, Y.dh + 3), [g(0, ia, Y.jw, Y.jh, 1.2, Z === 0 ? 2 : 0)], Y.zp - 2.5, Y.zp, Z < 2 ? f(0, ia, (Y.jw + Y.dw) / 2, Y.jh + (Y.dh - Y.jh) * 0.6) : null);
if (Z === 2) return;
[-1, 1].forEach(function (ta) { if (!ka) h(X.frente, f(ta * (Y.dw / 2 + 0.75), ia, 1.5, Y.dh), [], Y.zp - 2, ba(Math.abs(ia) + Y.dh / 2) - 0.6); h(X.frente, f(0, ia + ta * (Y.dh / 2 + 0.75), la, 1.5), [], Y.zp - 2, ba(Math.abs(ia + ta * Y.dh / 2)) - 0.9); });
if (ka) { [-1, 1].forEach(function (ta) { i(X.fecho, ta * (_ / 2 - 13), ia, 5, Y.zp - 0.2, Y.zp + 1.4, Z === 0 ? 20 : 10); if (Z === 0) l(X.escuro, u(Y.zp + 1.4), ta * (_ / 2 - 13) - 3.4, ta * (_ / 2 - 13) + 3.4, ia - 0.6, ia + 0.6); }); return; }
var ma = ia - Y.dh / 2 - 0.4, na = Math.min(30, Y.dw * 0.37), oa = Math.min(11, ja < Y.rows - 1 ? Y.passo - Y.dh - 1.5 : 11), pa = [], qa; if (ma - 14 > -$ / 2) { pa = g(0, ma, 2 * na, 2 * oa, oa * 0.9, Z === 0 ? 5 : 3).filter(function (ta) { return ta[1] <= ma + 0.01; }).sort(function (ta, ua) { return ta[0] - ua[0]; }); pa.unshift([-na, ma]); pa.push([na, ma]); qa = pa.length - 1;
for (ga = 0; ga < qa; ga++) { var ra = [pa[ga], pa[ga + 1]], sa = X.costura.v.length; [[0, ma], ra[0], ra[1]].forEach(function (ta, ua) { X.costura.v.push([ta[0], ta[1], ba(ta[1]) + 0.06, ua ? -0.3 : -0.1]); }); d().tri(X.costura, sa, sa + 1, sa + 2); } }
if (Z === 0) { l(X.costura, u(Y.zp), -Y.jw / 2, Y.jw / 2, ia + 44, ia + 44.4, -0.3); if (!ja && !Y.mudo) e().texto(X.marca, "QDW02-" + Y.cap * Y.rows, -Y.jw / 2 + 2, ia + 52, 4.6, u(Y.zp), { peso: 0.2 }); }
});
if (Z === 0 && Y.mod === 3 && !Y.mudo) e().texto(X.costura, "Easy9", -_ / 2 + 12, $ / 2 - Math.min(24, ($ / 2 - ea) * 0.55), 6, function (ia, ja) { return [ia, ja, ba(ja) + 0.08]; }, { peso: 0.16 });
if (Z === 0 && Y.mod === 1 && !Y.mudo) t(X.marca, -_ / 2 + 16, $ / 2 - Math.min(30, ($ / 2 - ea) * 0.5) - 5, 14, function (ia, ja) { return [ia, ja, ba(ja) + 0.08]; });
}
function C(X, Y) { var Z = y(X), _ = [], $; for ($ = 0; $ <= Y; $++) { var aa = -X.H / 2 + X.H * $ / Y; _.push([Z(aa) - 1, aa]); } _.push([X.zb, X.H / 2], [X.zb, -X.H / 2]); return _; }
function D(X, Y, Z) {
var _ = Y.bw - 2 * Y.t - 3, $ = Y.bh - 2 * Y.t - 3, aa = Z === 0 ? 14 : 8;
h(X.frente, f(0, 0, _, $), Y.y.map(function (ba) { return f(0, ba, Y.jw, Y.jh); }), Y.zp - 1.2, Y.zp, Z < 2 ? f(0, 0, Math.max(_ - 36, (_ + Y.jw) / 2), $ - 36) : null);
if (Y.sob > 0.5) h(X.corpo, f(0, 0, Y.W, Y.H), [f(0, 0, Y.bw - 2 * Y.t, Y.bh - 2 * Y.t)], Y.D - 4.6, Y.D - 3.4);
if (Z < 2) [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (ba) { var ca = ba[0] * (_ / 2 - 9), da = ba[1] * ($ / 2 - 9); i(X.metal, ca, da, 4, Y.zp - 0.2, Y.zp + 1.6, aa); l(X.escuro, u(Y.zp + 1.6), ca - 3, ca + 3, da - 0.5, da + 0.5); });
}
function E(X, Y, Z, _, $, aa) {
var ba = Math.cos(aa), ca = Math.sin(aa); for (var da = Y; da < X.v.length; da++) { var ea = X.v[da], fa = (Z ? ea[0] : ea[1]) - _, ga = ea[2] - $, ha = fa * ba + ga * ca, ia = -fa * ca + ga * ba; if (Z) ea[0] = _ + ha; else ea[1] = _ + ha; ea[2] = $ + ia; }
}
var F = 150, G = 130;
function H(X) {
if (X.mod === 3) return { vertical: true, x: -X.W / 2, z: X.D - 14, ang: -b * G / 180 };
if (X.mod === 1) return { vertical: false, z: X.D - 14, ang: b * F / 180 };
return { vertical: true, x: X.mod === 2 ? -(X.sob ? X.bw / 2 + 4 : X.W / 2) : -X.W / 2, z: X.D - 1, ang: -b * G / 180 };
}
function I(X, Y) {
var Z = y(X)(Math.abs(Y) + X.dh / 2) + 1.6, _ = X.dh / 2 - 0.4; return { h2: _, zi: Z, z: function ($) { var aa = ($ - Y) / _; return X.D - (X.D - Z) * aa * aa; } };
}
function J(X, Y, Z, _, $, aa) {
var ba = {}, ca; function da(ka) { w(Y, function (la, ma) { if (aa == null || aa === ma) ka(la, ma); }); } for (ca in X) ba[ca] = X[ca].v.length;
function ea(ka) { var la = H(Y); for (var ma in X) { if ($) E(X[ma], ba[ma], la.vertical, la.vertical ? la.x : ka + Y.dh / 2, la.z, la.ang); ba[ma] = X[ma].v.length; } }
if (Y.mod === 0) da(function (ka) {
var la = Y.W, ma = Y.dh - 1.2, na = Y.D, oa = 13;
if (_) { h(X.frente, f(0, ka, la, ma), [g(0, ka, la - 30, ma - 24, 3, Z === 0 ? 3 : 0)], na - 2, na); h(X.vidro, f(0, ka, la - 29, ma - 23), [], na - 1.8, na - 0.6); }
else h(X.frente, f(0, ka, la, ma), [], na - 2, na);
if (Z < 2) { [-1, 1].forEach(function (pa) { h(X.frente, f(pa * (la / 2 - 1), ka, 2, ma), [], na - oa, na - 1.9); }); [-1, 1].forEach(function (pa) { h(X.frente, f(0, ka + pa * (ma / 2 - 0.8), la - 4, 1.6), [], na - 5, na - 1.9); });
[-1, 1].forEach(function (pa) { l(X.costura, u(na - 0.45), -la / 2, la / 2, ka + pa * (ma / 2 + 0.3) - 0.45, ka + pa * (ma / 2 + 0.3) + 0.45, -0.72); }); }
ea(ka);
});
else if (Y.mod === 1 || Y.mod === 3) da(function (ka) {
var la = I(Y, ka), ma = la.zi, na = la.z, oa = la.h2, pa = Z === 0 ? 12 : Z === 1 ? 6 : 3, qa = _ ? X.vidro : X.frente, ra = Y.dw - 0.8;
e().barra(qa, z(Y, ka - oa, ka + oa, pa, 2.2, na), -ra / 2, ra / 2, 0);
if (Z < 2) [-1, 1].forEach(function (Ba) { var Ca = [], Da; for (Da = 0; Da <= pa; Da++) { var Ea = ka - oa + 2 * oa * Da / pa; Ca.push([na(Ea) - 1.5, Ea]); } Ca.push([ma - 5, ka + oa], [ma - 5, ka - oa]); e().barra(qa, d().chapa.virado(Ca), Ba < 0 ? -ra / 2 : ra / 2 - 2, Ba < 0 ? -ra / 2 + 2 : ra / 2, 0); });
if (Z === 0 && Y.mod === 3) {
var sa = Math.min(46, oa * 0.72), ta = [], ua = [], va = X.escuro.v.length, wa = 14, xa; for (xa = 0; xa <= wa; xa++) { var ya = -1 + 2 * xa / wa, za = ka + sa * ya, Aa = ra / 2 - 2 - 9 * (1 - ya * ya); ta.push([Aa, za]); ua.push([Aa - 1.1, za]); }
ta.concat(ua).forEach(function (Ba) { X.escuro.v.push([Ba[0], Ba[1], na(Ba[1]) + 0.06, 0]); }); for (xa = 0; xa < wa; xa++) { d().tri(X.escuro, va + xa, va + xa + 1, va + wa + 1 + xa); d().tri(X.escuro, va + xa + 1, va + wa + 2 + xa, va + wa + 1 + xa); }
}
ea(ka);
});
else {
var fa = Y.sob > 0.5, ga = fa ? Y.bw + 8 : Y.W, ha = fa ? Y.bh + 8 : Y.H, ia = ga / 2 - 16, ja = Y.D;
h(X.frente, g(0, 0, ga, ha, 2, Z === 0 ? 2 : 0), [], ja - 1.2, ja);
if (Z < 2) { [-1, 1].forEach(function (ka) { h(X.frente, f(ka * (ga / 2 - 0.7), 0, 1.2, ha - 1), [], ja - (fa ? 3.2 : 12), ja - 1.1); h(X.frente, f(0, ka * (ha / 2 - 0.7), ga - 3, 1.2), [], ja - (fa ? 3.2 : 12), ja - 1.1); });
i(X.metal, ia, 0, 9, ja - 0.2, ja + 1.4, Z === 0 ? 24 : 12); i(X.metal, ia, 0, 6.4, ja + 1.3, ja + 2.6, Z === 0 ? 24 : 12); l(X.escuro, u(ja + 2.6), ia - 5, ia + 5, -0.8, 0.8);
if (Z === 0) h(X.metal, f(ia, -9, 9, 30), [], ja - 6, ja - 3.5); }
ea(0);
}
}
function K(X, Y, Z) {
var _ = d().vincar(X, 34); return { material: Y, nome: Z, v: _.pos.map(function ($) { return Math.round($ * 1e6) / 1e6; }), f: _.idx };
}
function L(X, Y) {
var Z = m(X), _ = d(), $ = _.Bruta(), aa = _.Bruta(), ba = e(), ca = Z.zp + 0.12; Y.forEach(function (da) {
if (!da.etiqueta || Z.y[da.fileira] == null) return; var ea = (-Z.cap / 2 + da.coluna + da.modulos / 2) * 17.7, fa = Z.y[da.fileira] + Z.et, ga = da.modulos * 17.7 - 1.2, ha = 4.4, ia = ba.larguraTexto(da.etiqueta, ha), ja = 1;
ga = Math.min(ga, Math.max(16.5, ia + 5)); if (ia > ga - 1.6) { ha = Math.max(2.6, ha * (ga - 1.6) / ia); ia = ba.larguraTexto(da.etiqueta, ha); if (ia > ga - 1.6) ja = Math.max(0.5, 1 - (ia - ga + 1.6) / (da.etiqueta.length * ha * 4 / 6)); }
l($, function (ka, la) { return [ea + ka, fa + la, ca]; }, -ga / 2, ga / 2, -4.6, 4.6); ba.texto(aa, da.etiqueta, ea, fa, ha, function (ka, la) { return [ka, la, ca + 0.08]; }, { alinha: "centro", peso: 0.17, lx: ja });
});
return $.f.length ? [K($, "isolação branca", "Etiquetas"), K(aa, "borracha preta", "Texto das etiquetas")] : [];
}
function M(X, Y, Z) {
var _ = m(X), $ = d(), aa = $.Bruta(), ba = $.Bruta(), ca = H(_), da = _.mod === 2;
(da ? [0] : _.y).forEach(function (ea, fa) {
if (Z != null && Z !== fa) return; var ga = Y.linhas.filter(function (na) { return da || (na.fileira || 0) === fa; }); if (!ga.length && fa) return;
var ha = da ? (_.sob > 0.5 ? _.bw + 8 : _.W) - 44 : _.mod === 1 ? _.dw - 14 : _.W - 24, ia = da ? (_.sob > 0.5 ? _.bh + 8 : _.H) - 44 : _.mod === 1 ? _.dh - 22 : _.dh - 13; if (ha < 50 || ia < 35) return;
var ja = _.mod === 1 ? I(_, ea) : null, ka = aa.v.length, la = ba.v.length;
function ma(na) { return function (oa, pa) { return _.mod === 1 ? [-ha / 2 + oa, ea - pa, ja.z(ea - pa) - 2.35 - na] : [ha / 2 - oa, ea + pa, _.D - (da ? 1.35 : 2.15) - na]; }; }
N(aa, ba, ha, ia, ma(0), ma(0.08), (da || !fa ? Y.titulo : "DIAGRAMA DO QUADRO") + (!da && _.rows > 1 ? " - FILEIRA " + (fa + 1) : ""), ga, _.mod === 1);
if (X.ab !== 0) [[aa, ka], [ba, la]].forEach(function (na) { E(na[0], na[1], ca.vertical, ca.vertical ? ca.x : ea + _.dh / 2, ca.z, ca.ang); });
});
return aa.f.length ? [K(aa, "isolação branca", "Diagrama da porta"), K(ba, "borracha preta", "Texto do diagrama")] : [];
}
function N(X, Y, Z, _, $, aa, ba, ca, da) {
var ea = e(), fa, ga = da ? 10 : 1, ha = 7.5; for (fa = 0; fa < ga; fa++) l(X, $, 0, Z, -_ / 2 + _ * fa / ga, -_ / 2 + _ * (fa + 1) / ga);
function ia(Ba, Ca, Da) { var Ea = Ca * (0.85 * 4 / 6 + 0.28), Fa = Math.max(0, Math.floor((Da + Ca * 0.28) / Ea)); return Ba.length > Fa ? Ba.slice(0, Fa) : Ba; }
function ja(Ba, Ca, Da, Ea, Fa) { ea.texto(Y, ia(String(Ba == null ? "" : Ba), Ea, Fa), Ca, Da, Ea, aa, { lx: 0.85, esp: 0.28, peso: 0.18 }); }
function ka(Ba, Ca, Da, Ea) { var Fa = da ? Math.max(1, Math.ceil((Ea - Da) / 8)) : 1, Ga; for (Ga = 0; Ga < Fa; Ga++) l(Y, aa, Ba, Ca, Da + (Ea - Da) * Ga / Fa, Da + (Ea - Da) * (Ga + 1) / Fa); }
ja(ba, 4, _ / 2 - 5, Math.min(4.4, Z / 40), Z - 8); ka(4, Z - 4, _ / 2 - 8.6, _ / 2 - 8.1);
if (!ca.length) return;
var la = _ - 10 - ha, ma = Math.max(1, Math.ceil(ca.length * 4.6 / la)); if (Z > 2.4 * _ && ca.length > 5) ma = Math.max(ma, 2); var na = Math.ceil(ca.length / ma), oa = Math.min(9.5, la / na), pa = Math.max(2.5, Math.min(4.2, oa * 0.56)), qa = (Z - 6) / ma, ra = pa * 0.847, sa;
for (sa = 0; sa < ma; sa++) {
var ta = ca.slice(sa * na, (sa + 1) * na); if (!ta.length) continue; var ua = 4 + sa * qa, va = _ / 2 - 10 - ha, wa = Math.min(2.6, pa), xa = [ua + 11, ua + 11 + 4.2 * ra, ua + 11 + 9 * ra, ua + 11 + 14 * ra], ya = ua + qa - 5, za = ta.some(function (Ba) { return Ba.dr; }), Aa = za ? ya - 4.4 * ra : ya;
[["CIRC", xa[0], xa[1]], ["DISJ", xa[1], xa[2]], ["MM2", xa[2], xa[3]], ["USO", xa[3], Aa]].concat(za ? [["DR", Aa, ya]] : []).forEach(function (Ba) { ja(Ba[0], Ba[1], va + 3.4, wa, Ba[2] - Ba[1] - 0.6); });
ka(ua, ua + 0.9, va - (ta.length - 0.5) * oa - 0.3, va + 0.5);
ta.forEach(function (Ba, Ca) {
var Da = va - (Ca + 0.5) * oa; ka(ua + 0.9, ua + 3.6, Da - 0.22, Da + 0.22); ka(ua + 6.6, ua + 9.4, Da - 0.22, Da + 0.22);
var Ea = Y.v.length; [[3.6, -0.22], [3.6, 0.22], [6.5, 1.9], [6.7, 1.5]].forEach(function (Fa) { var Ga = aa(ua + Fa[0], Da + Fa[1]); Y.v.push([Ga[0], Ga[1], Ga[2], 0]); }); d().tri(Y, Ea, Ea + 3, Ea + 2); d().tri(Y, Ea, Ea + 2, Ea + 1);
ja(Ba.id, xa[0], Da, pa, xa[1] - xa[0] - 0.6); ja(Ba.rotulo, xa[1], Da, pa, xa[2] - xa[1] - 0.6); ja(Ba.secao, xa[2], Da, pa, xa[3] - xa[2] - 0.6); ja(Ba.nome, xa[3], Da, pa, Aa - xa[3] - 1); if (Ba.dr) ja(Ba.dr, Aa, Da, pa, ya - Aa);
});
}
}
function O(X, Y) {
var Z = X === 2 ? "chapa pintada" : "plástico branco din";
return [["corpo", "caixa", "Caixa", X === 3 ? "plástico verde da caixa" : Z], ["torre", "torre", "Suportes do trilho", Z], ["frente", "frente", "Frente", Z], ["fecho", "fecho", "Fecho", Z], ["metal", "metal", "Fecho e parafusos", "metal cromado"], ["vidro", "vidro", "Porta fumê", X === 3 ? "policarbonato fumê escuro" : "policarbonato fumê"],
["costura", "costura", "Riscos e relevos", Z, "plana"], ["escuro", "gravacao", "Fendas e gravação", "borracha preta", "plana"], ["marca", "marca", "Marca", "isolação azul", "plana"]];
}
function P(X, Y) {
var Z = m(X), _ = o(); if (!e()) throw new Error("as letras e os perfis (js/elefotodin.js) não carregaram");
if (X.parte === 1) { if (X.frente !== 0 || Z.mod === 2) J(_, Z, Y, X.fume === 1, X.ab === 1, X.fil); }
else { r(_, Z, Y); if (X.frente !== 0) (Z.mod === 0 ? x : Z.mod === 2 ? D : B)(_, Z, Y); }
return [_, O(Z.mod, X.fume)];
}
var Q = { tp: 0, n: 1, W: 0.0177, alt: 0.0828, Dc: 0.044, Dt: 0.0745, Hf: 0.045, "in": 0, cv: 0, ka: 0, lig: 1, vm: 0 };
function R(X) {
var Y = m(X), Z = Math.max(0, Math.min(Math.round(X.nd || 0), Y.cap * Y.rows)), _ = [], $; for ($ = 0; $ < Z; $++) { var aa = Math.floor($ / Y.cap), ba = Math.min(Y.cap, Z - aa * Y.cap); _.push({ x: ($ - aa * Y.cap - (ba - 1) / 2) * 17.7, y: Y.y[aa], z: Y.zd, fileira: aa }); } return _;
}
function S(X, Y, Z, _, $) {
var aa = X.v.length, ba = X.f.length; Y.v.forEach(function (ca) { X.v.push([ca[0] + Z, ca[1] + _, ca[2] + $, ca[3] || 0]); }); Y.f.forEach(function (ca) { X.f.push([ca[0] + aa, ca[1] + aa, ca[2] + aa]); });
if (Y.cascas) X.cascas = (X.cascas || []).concat(Y.cascas.map(function (ca) { return [ca[0] + ba, ca[1] + ba]; }));
}
function T(X, Y) {
var Z = m(X), _ = P({ mod: X.mod, W: X.W, H: X.H, D: X.D, df: X.df, sob: X.sob, t: X.t, rows: X.rows, cap: X.cap, mudo: X.mudo, parte: 0 }, Y), $ = P({ mod: X.mod, W: X.W, H: X.H, D: X.D, df: X.df, sob: X.sob, t: X.t, rows: X.rows, cap: X.cap, mudo: X.mudo, parte: 1, fume: X.fume }, Y), aa = _[0], ba = _[1].slice(), ca;
for (ca in $[0]) S(aa[ca], $[0][ca], 0, 0, 0);
if (Z.mod === 2) ba[0] = ["corpo", "caixa", "Caixa", "@"];
if (X.fume === 1 && Z.mod !== 2 && Y < 2) {
aa.trilho = d().Bruta(); Z.y.forEach(function (ea) { h(aa.trilho, f(0, ea, 2 * (Z.ct + 7), 35), [], Z.zd - 1, Z.zd); }); ba.push(["trilho", "trilho", "Trilho DIN", "aço galvanizado estampado"]);
var da = e().GERADORES.ele_din(Q, Y + 1); da[1].forEach(function (ea) { if (!da[0][ea[0]]) return; var fa = "dj_" + ea[0]; aa[fa] = d().Bruta(); aa[fa].luz = true; ba.push([fa, "disjuntor_" + ea[1], "Disjuntores", ea[3], ea[4]]); });
R(X).forEach(function (ea) { for (var fa in da[0]) if (aa["dj_" + fa]) S(aa["dj_" + fa], da[0][fa], ea.x, ea.y, ea.z); });
}
return [aa, ba];
}
function U(X, Y) {
var Z = X.L * 1000, _ = X.B * 1000, $ = X.C * 1000, aa = X.D * 1000, ba = X.E * 1000, ca = Y, da = d(), ea = o(), fa = X.vert === 1, ga = 4.4, ha = 5, ia, ja, ka = [];
if (!(Z > 30 && Z < 600 && _ > 5 && _ < 40 && $ > 3 && $ < 40 && aa < $ && ba > 1 && ba < $)) throw new Error("medida fora do esperado (comprimento " + Z + ", seção " + _ + " × " + $ + " mm)");
var la = Math.max(1, Math.floor((Z - 24.5 - 12.9) / ga) + 1), ma = -Z / 2 + 12; for (ia = 0; ia < la; ia++) ka.push([ma + ia * ga, ba]); ma = Z / 2 - 12.5; ka.unshift.apply(ka, []); ka.push([ma - 6.5, aa], [ma, aa]);
var na = ea.corpo.v.length;
e().barra(ea.metal, da.chapa.virado(ca === 2 ? [[ha, -$ / 2], [ha + _, -$ / 2], [ha + _, $ / 2], [ha, $ / 2]] : [[ha, -$ / 2], [ha + _, -$ / 2], [ha + _, $ / 2], [ha, $ / 2]]), -Z / 2 + 0.2, Z / 2 - 0.2, ca === 0 ? 0.3 : 0);
if (ca < 2) ka.forEach(function (pa) {
var qa = pa[1] / 2, ra = ca === 0 ? 12 : 6, sa = ha + _ * 0.5; ja = pa[0];
[-1, 1].forEach(function (va) { V(ea.escuro, ja, va * ($ / 2 + 0.05), sa, qa, ra, va); });
var ta = pa[1] === aa ? 2.75 : 1.95, ua = ha + _ + (pa[1] === aa ? 2.4 : 1.6); if (ca === 0) i(ea.metal, ja, 0, ta * 0.68, ha + _ - 0.2, ua + 0.1, 8); i(ea.metal, ja, 0, ta, ca === 0 ? ua : ha + _ - 0.2, ua + 2.6, ra); if (ca === 0) l(ea.escuro, u(ua + 2.6), ja - ta * 0.8, ja + ta * 0.8, -0.35, 0.35);
});
[-1, 1].forEach(function (pa) { h(ea.corpo, f(pa * (Z / 2 - 3.6), 0, 7.4, $ + 5), [], 0, ha + _ + 1.6); });
if (fa) for (var oa in ea) ea[oa].v.forEach(function (pa) { var qa = pa[0]; pa[0] = -pa[1]; pa[1] = qa; });
return [ea, [["corpo", "suporte", "Suportes isolantes", X.cor === 1 ? "isolação verde-amarela" : "isolação azul"], ["metal", "barra", "Barra e parafusos", "latão borne"], ["escuro", "vao", "Furos e fendas", "borracha preta", "plana"]]];
}
function V(X, Y, Z, _, $, aa, ba) { var ca = d(), da = X.v.length, ea; X.v.push([Y, Z, _, 0]); for (ea = 0; ea < aa; ea++) X.v.push([Y + $ * Math.cos(c * ea / aa), Z, _ + $ * Math.sin(c * ea / aa), 0]); for (ea = 0; ea < aa; ea++) { var fa = da + 1 + ea, ga = da + 1 + (ea + 1) % aa; if (ba > 0) ca.tri(X, da, ga, fa); else ca.tri(X, da, fa, ga); } }
var W = { VERSAO: 1, GERADORES: { ele_quadro: P, ele_quadro_cheio: T, ele_barra_nt: U }, posicoes: R, ORCAMENTO: { ele_quadro: 9000, ele_quadro_cheio: 16000, ele_barra_nt: 4000 },
SOMBRA: { ele_quadro_cheio: 0.32, ele_quadro: function (X) { return X.frente === 0 ? 0.7 : 0.32; } }, lugares: m, barras: n, dobradica: H, etiquetas: L, diagrama: M, placa: h };
if (typeof module !== "undefined" && module.exports) module.exports = W;
a.EleFotoQuadro = W;
})(typeof window !== "undefined" ? window : globalThis);
