/*RA:99ae39ba8849c8f0b583f9c9cc07d18e:ea8844ac42f91282f6fe6ac65ba27205*/
(function (a) {
"use strict";
function b($, aa) { if ($ == null || $ === "") return aa; var ba = Number($); return isFinite(ba) ? ba : aa; }
function c($) { return Array.isArray($) ? $ : []; }
function d($, aa) { return [$[0] - aa[0], $[1] - aa[1], $[2] - aa[2]]; }
function e($, aa) { return [$[0] + aa[0], $[1] + aa[1], $[2] + aa[2]]; }
function f($, aa) { return [$[0] * aa, $[1] * aa, $[2] * aa]; }
function g($, aa) { return $[0] * aa[0] + $[1] * aa[1] + $[2] * aa[2]; }
function h($, aa) { return [$[1] * aa[2] - $[2] * aa[1], $[2] * aa[0] - $[0] * aa[2], $[0] * aa[1] - $[1] * aa[0]]; }
function i($) { return Math.sqrt(g($, $)); }
function j($) { var aa = i($); return aa > 0 ? f($, 1 / aa) : [0, 0, 0]; }
var k = 78.5;
function l($) { var aa = new Array($); for (var ba = 0; ba < $; ba++) { aa[ba] = new Array($); for (var ca = 0; ca < $; ca++) aa[ba][ca] = 0; } return aa; }
function m($, aa, ba, ca, da, ea, fa) {
var ga = l(12), ha = $ * ba / fa, ia = aa * ea / fa;
var ja = 12 * $ * da / (fa * fa * fa), ka = 6 * $ * da / (fa * fa), la = 4 * $ * da / fa, ma = 2 * $ * da / fa;
var na = 12 * $ * ca / (fa * fa * fa), oa = 6 * $ * ca / (fa * fa), pa = 4 * $ * ca / fa, qa = 2 * $ * ca / fa;
ga[0][0] = ha; ga[0][6] = -ha; ga[6][6] = ha;
ga[3][3] = ia; ga[3][9] = -ia; ga[9][9] = ia;
ga[1][1] = ja; ga[1][5] = ka; ga[1][7] = -ja; ga[1][11] = ka;
ga[5][5] = la; ga[5][7] = -ka; ga[5][11] = ma;
ga[7][7] = ja; ga[7][11] = -ka; ga[11][11] = la;
ga[2][2] = na; ga[2][4] = -oa; ga[2][8] = -na; ga[2][10] = -oa;
ga[4][4] = pa; ga[4][8] = oa; ga[4][10] = qa;
ga[8][8] = na; ga[8][10] = oa; ga[10][10] = pa;
for (var ra = 0; ra < 12; ra++) for (var sa = 0; sa < ra; sa++) ga[ra][sa] = ga[sa][ra];
return ga;
}
function n($, aa, ba, ca, da) {
var ea = l(12), fa = $ / aa;
var ga = 6 / 5 * fa, ha = aa / 10 * fa, ia = 2 * aa * aa / 15 * fa, ja = -aa * aa / 30 * fa;
ea[1][1] = ga; ea[1][5] = ha; ea[1][7] = -ga; ea[1][11] = ha;
ea[5][5] = ia; ea[5][7] = -ha; ea[5][11] = ja;
ea[7][7] = ga; ea[7][11] = -ha; ea[11][11] = ia;
ea[2][2] = ga; ea[2][4] = -ha; ea[2][8] = -ga; ea[2][10] = -ha;
ea[4][4] = ia; ea[4][8] = ha; ea[4][10] = ja;
ea[8][8] = ga; ea[8][10] = ha; ea[10][10] = ia;
if (da && ba > 0 && ca > 0) { var ka = $ * ba / (ca * aa); ea[3][3] = ka; ea[3][9] = -ka; ea[9][9] = ka; }
for (var la = 0; la < 12; la++) for (var ma = 0; ma < la; ma++) ea[la][ma] = ea[ma][la];
return ea;
}
function o($, aa, ba) {
for (var ca = 0; ca < ba.length; ca++) {
var da = ba[ca], ea = $[da][da];
if (!(Math.abs(ea) > 1e-30)) { for (var fa = 0; fa < 12; fa++) { $[da][fa] = 0; $[fa][da] = 0; } if (aa) aa[da] = 0; continue; }
for (var ga = 0; ga < 12; ga++) {
if (ga === da) continue;
var ha = $[ga][da]; if (ha === 0) continue;
for (var ia = 0; ia < 12; ia++) { if (ia === da) continue; $[ga][ia] -= ha * $[da][ia] / ea; }
if (aa) aa[ga] -= ha * aa[da] / ea;
}
for (var ja = 0; ja < 12; ja++) { $[da][ja] = 0; $[ja][da] = 0; }
if (aa) aa[da] = 0;
}
}
function p($, aa, ba) {
for (var ca = 0; ca < ba.length; ca++) {
var da = ba[ca].r, ea = ba[ca].s, fa = $[da].slice(), ga = aa ? aa[da] : 0, ha = fa[da] + ea;
if (!(ha > 1e-30)) continue;
for (var ia = 0; ia < 12; ia++) {
if (ia === da || fa[ia] === 0) continue;
for (var ja = 0; ja < 12; ja++) { if (ja === da) continue; $[ia][ja] -= fa[ia] * fa[ja] / ha; }
if (aa) aa[ia] -= fa[ia] * ga / ha;
}
for (var ka = 0; ka < 12; ka++) { if (ka === da) continue; $[da][ka] = ea * fa[ka] / ha; $[ka][da] = $[da][ka]; }
$[da][da] = ea * fa[da] / ha; if (aa) aa[da] = ea * ga / ha;
}
}
function q($, aa, ba) { o($, aa, ba.lib); if (ba.molas && ba.molas.length) p($, aa, ba.molas); }
function r($) { return $.lib.length || ($.molas && $.molas.length); }
function s($, aa) {
var ba = aa.length, ca = $.map(function (qa) { return qa.slice(); }), da = aa.slice();
for (var ea = 0; ea < ba; ea++) {
var fa = ea; for (var ga = ea + 1; ga < ba; ga++) if (Math.abs(ca[ga][ea]) > Math.abs(ca[fa][ea])) fa = ga;
if (!(Math.abs(ca[fa][ea]) > 1e-30)) return null;
var ha = ca[ea]; ca[ea] = ca[fa]; ca[fa] = ha; var ia = da[ea]; da[ea] = da[fa]; da[fa] = ia;
for (var ja = ea + 1; ja < ba; ja++) { var ka = ca[ja][ea] / ca[ea][ea]; if (!ka) continue; for (var la = ea; la < ba; la++) ca[ja][la] -= ka * ca[ea][la]; da[ja] -= ka * da[ea]; }
}
var ma = new Array(ba);
for (var na = ba - 1; na >= 0; na--) { var oa = da[na]; for (var pa = na + 1; pa < ba; pa++) oa -= ca[na][pa] * ma[pa]; ma[na] = oa / ca[na][na]; }
return ma;
}
function t($, aa, ba) {
var ca = aa, da = ba - aa;
if ($ <= ca) return da * da * $ * $ * (3 * ca * ba - $ * (3 * ca + da)) / (6 * ba * ba * ba);
var ea = ba - $; return ca * ca * ea * ea * (3 * da * ba - ea * (3 * da + ca)) / (6 * ba * ba * ba);
}
function u($, aa, ba) { return $ <= aa ? $ * (ba - aa) / ba : aa * (ba - $) / ba; }
var v = [[-0.9324695142, 0.1713244924], [-0.6612093865, 0.3607615730], [-0.2386191861, 0.4679139346], [0.2386191861, 0.4679139346], [0.6612093865, 0.3607615730], [0.9324695142, 0.1713244924]];
function w($, aa, ba, ca) {
var da = [0, 0, 0]; if (!ba || !ba.length || !aa) return da;
var ea = $.L;
ba.forEach(function (fa) {
var ga = Math.max(fa.xa, $.x0) - $.x0, ha = Math.min(fa.xb, $.x0 + ea) - $.x0;
if (!(ha > ga + 1e-12)) return;
var ia = [ga]; if (ca > ga && ca < ha) ia.push(ca); ia.push(ha);
for (var ja = 0; ja + 1 < ia.length; ja++) {
var ka = ia[ja], la = ia[ja + 1], ma = (la - ka) / 2, na = (la + ka) / 2;
v.forEach(function (oa) {
var pa = na + ma * oa[0], qa = ma * oa[1], ra = (fa.xb - fa.xa) > 0 ? (pa + $.x0 - fa.xa) / (fa.xb - fa.xa) : 0;
var sa = [fa.qa[0] + (fa.qb[0] - fa.qa[0]) * ra, fa.qa[1] + (fa.qb[1] - fa.qa[1]) * ra, fa.qa[2] + (fa.qb[2] - fa.qa[2]) * ra];
if (aa.EA > 0) da[0] += u(ca, pa, ea) * sa[0] * qa / aa.EA;
if (aa.EIz > 0) da[1] += t(ca, pa, ea) * sa[1] * qa / aa.EIz;
if (aa.EIy > 0) da[2] += t(ca, pa, ea) * sa[2] * qa / aa.EIy;
});
}
});
return da;
}
function x($, aa) { return [g($[0], aa), g($[1], aa), g($[2], aa)]; }
function y($, aa) { return [$[0][0] * aa[0] + $[1][0] * aa[1] + $[2][0] * aa[2], $[0][1] * aa[0] + $[1][1] * aa[1] + $[2][1] * aa[2], $[0][2] * aa[0] + $[1][2] * aa[1] + $[2][2] * aa[2]]; }
function z($, aa) { var ba = []; for (var ca = 0; ca < 4; ca++) { var da = x($, [aa[3 * ca], aa[3 * ca + 1], aa[3 * ca + 2]]); ba.push(da[0], da[1], da[2]); } return ba; }
function A($, aa) { var ba = []; for (var ca = 0; ca < 4; ca++) { var da = y($, [aa[3 * ca], aa[3 * ca + 1], aa[3 * ca + 2]]); ba.push(da[0], da[1], da[2]); } return ba; }
var B = new Float64Array(144);
function C($, aa) {
var ba = l(12), ca = B, da, ea, fa, ga, ha, ia;
for (da = 0; da < 4; da++) for (ea = 0; ea < 4; ea++) {
var ja = 3 * da, ka = 3 * ea;
for (fa = 0; fa < 3; fa++) for (ga = 0; ga < 3; ga++) { ia = 0; for (ha = 0; ha < 3; ha++) ia += aa[ja + fa][ka + ha] * $[ha][ga]; ca[(ja + fa) * 12 + ka + ga] = ia; }
}
for (da = 0; da < 4; da++) for (ea = 0; ea < 4; ea++) {
var la = 3 * da, ma = 3 * ea, na;
for (fa = 0; fa < 3; fa++) { na = ba[la + fa]; for (ga = 0; ga < 3; ga++) { ia = 0; for (ha = 0; ha < 3; ha++) ia += $[ha][fa] * ca[(la + ha) * 12 + ma + ga]; na[ma + ga] = ia; } }
}
return ba;
}
var D = [[-Math.sqrt(3 / 5), 5 / 9], [0, 8 / 9], [Math.sqrt(3 / 5), 5 / 9]];
function E($, aa, ba, ca, da) {
var ea = []; for (var fa = 0; fa < 12; fa++) ea.push(0);
if (!(ba > aa)) return ea;
var ga = (ba - aa) / 2, ha = (ba + aa) / 2;
D.forEach(function (ia) {
var ja = ha + ga * ia[0], ka = ga * ia[1], la = (ja - aa) / (ba - aa), ma = [ca[0] + (da[0] - ca[0]) * la, ca[1] + (da[1] - ca[1]) * la, ca[2] + (da[2] - ca[2]) * la];
var na = ja / $, oa = na * na, pa = oa * na;
var qa = 1 - na, ra = na, sa = 1 - 3 * oa + 2 * pa, ta = $ * (na - 2 * oa + pa), ua = 3 * oa - 2 * pa, va = $ * (-oa + pa);
ea[0] += qa * ma[0] * ka; ea[6] += ra * ma[0] * ka;
ea[1] += sa * ma[1] * ka; ea[5] += ta * ma[1] * ka; ea[7] += ua * ma[1] * ka; ea[11] += va * ma[1] * ka;
ea[2] += sa * ma[2] * ka; ea[4] += -ta * ma[2] * ka; ea[8] += ua * ma[2] * ka; ea[10] += -va * ma[2] * ka;
});
return ea;
}
function F($, aa) { this.n = $; this.b = aa; this.a = new Float64Array($ * (aa + 1)); }
F.prototype.ix = function ($, aa) { return $ * (this.b + 1) + (aa - $); };
F.prototype.soma = function ($, aa, ba) { if (aa < $) { var ca = $; $ = aa; aa = ca; } if (aa - $ > this.b) throw new Error("fora da banda"); this.a[this.ix($, aa)] += ba; };
F.prototype.get = function ($, aa) { if (aa < $) { var ba = $; $ = aa; aa = ba; } if (aa - $ > this.b) return 0; return this.a[this.ix($, aa)]; };
F.prototype.set = function ($, aa, ba) { if (aa < $) { var ca = $; $ = aa; aa = ca; } if (aa - $ > this.b) return; this.a[this.ix($, aa)] = ba; };
F.prototype.fatorar = function () {
var $ = this.n, aa = this.b, ba = this.a, ca = aa + 1;
for (var da = 0; da < $; da++) {
var ea = da * ca, fa = ba[ea];
var ga = Math.max(0, da - aa);
for (var ha = ga; ha < da; ha++) { var ia = ba[ha * ca + (da - ha)]; fa -= ia * ia; }
if (!(fa > 0)) return { ok: false, gl: da, pivo: fa };
var ja = Math.sqrt(fa); ba[ea] = ja;
var ka = Math.min($ - 1, da + aa);
for (var la = da + 1; la <= ka; la++) {
var ma = ba[ea + (la - da)];
var na = Math.max(0, la - aa);
for (var oa = Math.max(ga, na); oa < da; oa++) ma -= ba[oa * ca + (da - oa)] * ba[oa * ca + (la - oa)];
ba[ea + (la - da)] = ma / ja;
}
}
return { ok: true };
};
F.prototype.mult = function ($) {
var aa = this.n, ba = this.b, ca = this.a, da = ba + 1, ea = new Float64Array(aa);
for (var fa = 0; fa < aa; fa++) {
ea[fa] += ca[fa * da] * $[fa];
var ga = Math.min(aa - 1, fa + ba);
for (var ha = fa + 1; ha <= ga; ha++) { var ia = ca[fa * da + (ha - fa)]; if (ia !== 0) { ea[fa] += ia * $[ha]; ea[ha] += ia * $[fa]; } }
}
return ea;
};
F.prototype.resolver = function ($) {
var aa = this.n, ba = this.b, ca = this.a, da = ba + 1, ea = new Float64Array(aa);
for (var fa = 0; fa < aa; fa++) { var ga = $[fa]; for (var ha = Math.max(0, fa - ba); ha < fa; ha++) ga -= ca[ha * da + (fa - ha)] * ea[ha]; ea[fa] = ga / ca[fa * da]; }
var ia = new Float64Array(aa);
for (var ja = aa - 1; ja >= 0; ja--) { var ka = ea[ja]; var la = Math.min(aa - 1, ja + ba); for (var ma = ja + 1; ma <= la; ma++) ka -= ca[ja * da + (ma - ja)] * ia[ma]; ia[ja] = ka / ca[ja * da]; }
return ia;
};
function G($, aa) {
this.n = $; this.f = aa; this.ptr = new Int32Array($ + 1);
for (var ba = 0; ba < $; ba++) this.ptr[ba + 1] = this.ptr[ba] + (ba - aa[ba] + 1);
this.a = new Float64Array(this.ptr[$]);
this.b = 0; for (var ca = 0; ca < $; ca++) this.b = Math.max(this.b, ca - aa[ca]);
}
G.prototype.ix = function ($, aa) { return this.ptr[$] + (aa - this.f[$]); };
G.prototype.soma = function ($, aa, ba) { if (aa > $) { var ca = $; $ = aa; aa = ca; } if (aa < this.f[$]) throw new Error("fora do perfil"); this.a[this.ix($, aa)] += ba; };
G.prototype.get = function ($, aa) { if (aa > $) { var ba = $; $ = aa; aa = ba; } if (aa < this.f[$]) return 0; return this.a[this.ix($, aa)]; };
G.prototype.set = function ($, aa, ba) { if (aa > $) { var ca = $; $ = aa; aa = ca; } if (aa < this.f[$]) return; this.a[this.ix($, aa)] = ba; };
G.prototype.identidade = function ($) {
var aa = this.n, ba = this.f, ca = this.a, da = this.ptr;
for (var ea = ba[$]; ea < $; ea++) ca[da[$] + (ea - ba[$])] = 0;
for (var fa = $ + 1; fa < aa; fa++) if (ba[fa] <= $) ca[da[fa] + ($ - ba[fa])] = 0;
ca[da[$] + ($ - ba[$])] = 1;
};
G.prototype.zerar = function ($) {
var aa = this.n, ba = this.f, ca = this.a, da = this.ptr;
for (var ea = ba[$]; ea <= $; ea++) ca[da[$] + (ea - ba[$])] = 0;
for (var fa = $ + 1; fa < aa; fa++) if (ba[fa] <= $) ca[da[fa] + ($ - ba[fa])] = 0;
};
G.prototype.fatorar = function () {
var $ = this.n, aa = this.f, ba = this.a, ca = this.ptr, da = 1;
for (var ea = 0; ea < $; ea++) {
var fa = aa[ea], ga = ca[ea];
for (var ha = fa; ha < ea; ha++) {
var ia = aa[ha], ja = ca[ha], ka = fa > ia ? fa : ia, la = ba[ga + (ha - fa)];
for (var ma = ga + (ka - fa), na = ja + (ka - ia), oa = ga + (ha - fa); ma < oa; ma++, na++) la -= ba[ma] * ba[na];
ba[ga + (ha - fa)] = la / ba[ja + (ha - ia)];
}
var pa = ba[ga + (ea - fa)], qa = pa;
for (var ra = fa; ra < ea; ra++) { var sa = ba[ga + (ra - fa)]; qa -= sa * sa; }
if (!(qa > 0)) return { ok: false, gl: ea, pivo: qa };
if (pa > 0 && qa / pa < da) da = qa / pa;
ba[ga + (ea - fa)] = Math.sqrt(qa);
}
return { ok: true, pivMin: da };
};
G.prototype.resolver = function ($) {
var aa = this.n, ba = this.f, ca = this.a, da = this.ptr, ea = new Float64Array(aa);
for (var fa = 0; fa < aa; fa++) { var ga = $[fa], ha = ba[fa], ia = da[fa]; for (var ja = ha; ja < fa; ja++) ga -= ca[ia + (ja - ha)] * ea[ja]; ea[fa] = ga / ca[ia + (fa - ha)]; }
var ka = ea;
for (var la = aa - 1; la >= 0; la--) {
var ma = ba[la], na = da[la]; ka[la] = ka[la] / ca[na + (la - ma)];
var oa = ka[la]; for (var pa = ma; pa < la; pa++) ka[pa] -= ca[na + (pa - ma)] * oa;
}
return ka;
};
G.prototype.mult = function ($) {
var aa = this.n, ba = this.f, ca = this.a, da = this.ptr, ea = new Float64Array(aa);
for (var fa = 0; fa < aa; fa++) {
var ga = ba[fa], ha = da[fa];
for (var ia = ga; ia < fa; ia++) { var ja = ca[ha + (ia - ga)]; if (ja !== 0) { ea[fa] += ja * $[ia]; ea[ia] += ja * $[fa]; } }
ea[fa] += ca[ha + (fa - ga)] * $[fa];
}
return ea;
};
function H($, aa) {
var ba = [], ca, da; for (ca = 0; ca < $; ca++) { ba.push({}); for (da = 0; da < aa[ca].length; da++) if (aa[ca][da] !== ca) ba[ca][aa[ca][da]] = 1; }
var ea = new Int32Array($), fa = new Uint8Array($), ga = [], ha = [];
for (ca = 0; ca < $; ca++) ea[ca] = Object.keys(ba[ca]).length;
for (var ia = 0; ia < $; ia++) {
var ja = -1, ka = 1e9;
for (da = 0; da < $; da++) if (!fa[da] && ea[da] < ka) { ka = ea[da]; ja = da; if (ka === 0) break; }
var la = Object.keys(ba[ja]).map(Number);
ga.push(ja); ha.push(la); fa[ja] = 1;
for (var ma = 0; ma < la.length; ma++) { var na = ba[la[ma]]; delete na[ja]; for (var oa = 0; oa < la.length; oa++) if (oa !== ma) na[la[oa]] = 1; }
for (var pa = 0; pa < la.length; pa++) ea[la[pa]] = Object.keys(ba[la[pa]]).length;
}
var qa = new Array($); ga.forEach(function (ta, ua) { qa[ta] = ua; });
var ra = new Array($);
for (var sa = 0; sa < $; sa++) ra[sa] = ha[sa].map(function (ta) { return qa[ta]; }).sort(function (ta, ua) { return ta - ua; });
return { pos: qa, colunas: ra };
}
function I($, aa) {
var ba = new Int32Array($ + 1), ca = new Array($), da = new Array($), ea = 0, fa, ga;
for (fa = 0; fa < $; fa++) da[fa] = [];
for (fa = 0; fa < $; fa++) {
ba[fa] = ea; ea += 36; var ha = {};
for (ga = 0; ga < aa[fa].length; ga++) { ha[aa[fa][ga]] = ea; da[aa[fa][ga]].push(ea); ea += 36; }
ca[fa] = ha;
}
ba[$] = ea;
return { N: $, colunas: aa, off: ba, idx: ca, linhasDe: da, tam: ea };
}
function J($) { this.S = $; this.n = $.N * 6; this.a = new Float64Array($.tam); }
J.prototype.ix = function ($, aa) {
if (aa > $) { var ba = $; $ = aa; aa = ba; }
var ca = ($ / 6) | 0, da = (aa / 6) | 0, ea = $ - 6 * ca, fa = aa - 6 * da;
if (ca === da) return this.S.off[ca] + ea * 6 + fa;
var ga = this.S.idx[da][ca]; if (ga === undefined) return -1;
return ga + ea * 6 + fa;
};
J.prototype.soma = function ($, aa, ba) { var ca = this.ix($, aa); if (ca < 0) throw new Error("fora do perfil"); this.a[ca] += ba; };
J.prototype.get = function ($, aa) { var ba = this.ix($, aa); return ba < 0 ? 0 : this.a[ba]; };
J.prototype.set = function ($, aa, ba) { var ca = this.ix($, aa); if (ca >= 0) this.a[ca] = ba; };
J.prototype.zerar = function ($) {
var aa = this.S, ba = this.a, ca = ($ / 6) | 0, da = $ - 6 * ca, ea = aa.off[ca], fa, ga;
for (ga = 0; ga < 6; ga++) { if (ga >= da) ba[ea + ga * 6 + da] = 0; if (ga <= da) ba[ea + da * 6 + ga] = 0; }
var ha = aa.colunas[ca];
for (fa = 0; fa < ha.length; fa++) { var ia = aa.idx[ca][ha[fa]]; for (ga = 0; ga < 6; ga++) ba[ia + ga * 6 + da] = 0; }
var ja = aa.linhasDe[ca];
for (fa = 0; fa < ja.length; fa++) for (ga = 0; ga < 6; ga++) ba[ja[fa] + da * 6 + ga] = 0;
};
J.prototype.identidade = function ($) { this.zerar($); var aa = ($ / 6) | 0, ba = $ - 6 * aa; this.a[this.S.off[aa] + ba * 7] = 1; };
J.prototype.fatorar = function () {
var $ = this.S, aa = this.a, ba = $.N, ca = 1, da = -1, ea, fa, ga, ha, ia, ja, ka, la = new Float64Array(this.n);
for (ea = 0; ea < ba; ea++) for (ia = 0; ia < 6; ia++) la[ea * 6 + ia] = aa[$.off[ea] + ia * 7];
for (ea = 0; ea < ba; ea++) {
var ma = $.off[ea], na = $.colunas[ea], oa = na.length;
for (ia = 0; ia < 6; ia++) {
var pa = ea * 6 + ia, qa = la[pa], ra = aa[ma + ia * 7];
for (ja = 0; ja < ia; ja++) { var sa = aa[ma + ia * 6 + ja]; ra -= sa * sa; }
if (!(ra > 0)) return { ok: false, gl: pa, pivo: ra };
if (qa > 0 && ra / qa < ca) { ca = ra / qa; da = pa; }
var ta = Math.sqrt(ra); aa[ma + ia * 7] = ta;
for (ka = ia + 1; ka < 6; ka++) { var ua = aa[ma + ka * 6 + ia]; for (ja = 0; ja < ia; ja++) ua -= aa[ma + ka * 6 + ja] * aa[ma + ia * 6 + ja]; aa[ma + ka * 6 + ia] = ua / ta; }
}
for (fa = 0; fa < oa; fa++) {
var va = $.idx[ea][na[fa]];
for (ha = 0; ha < 6; ha++) for (ia = 0; ia < 6; ia++) { var wa = aa[va + ha * 6 + ia]; for (ja = 0; ja < ia; ja++) wa -= aa[va + ha * 6 + ja] * aa[ma + ia * 6 + ja]; aa[va + ha * 6 + ia] = wa / aa[ma + ia * 7]; }
}
for (fa = 0; fa < oa; fa++) {
var xa = na[fa], ya = $.idx[ea][xa], za = $.off[xa];
for (ha = 0; ha < 6; ha++) for (ia = 0; ia <= ha; ia++) { var Aa = 0; for (ja = 0; ja < 6; ja++) Aa += aa[ya + ha * 6 + ja] * aa[ya + ia * 6 + ja]; aa[za + ha * 6 + ia] -= Aa; }
var Ba = $.idx[xa];
for (ga = fa + 1; ga < oa; ga++) {
var Ca = na[ga], Da = $.idx[ea][Ca], Ea = Ba[Ca];
for (ha = 0; ha < 6; ha++) for (ia = 0; ia < 6; ia++) { var Fa = 0; for (ja = 0; ja < 6; ja++) Fa += aa[Da + ha * 6 + ja] * aa[ya + ia * 6 + ja]; aa[Ea + ha * 6 + ia] -= Fa; }
}
}
}
return { ok: true, pivMin: ca, glMin: da };
};
J.prototype.resolver = function ($) {
var aa = this.S, ba = this.a, ca = aa.N, da = Float64Array.from($), ea, fa, ga, ha;
for (ea = 0; ea < ca; ea++) {
var ia = aa.off[ea], ja = ea * 6;
for (ha = 0; ha < 6; ha++) { var ka = da[ja + ha]; for (ga = 0; ga < ha; ga++) ka -= ba[ia + ha * 6 + ga] * da[ja + ga]; da[ja + ha] = ka / ba[ia + ha * 7]; }
var la = aa.colunas[ea];
for (fa = 0; fa < la.length; fa++) { var ma = aa.idx[ea][la[fa]], na = la[fa] * 6; for (ga = 0; ga < 6; ga++) { var oa = 0; for (ha = 0; ha < 6; ha++) oa += ba[ma + ga * 6 + ha] * da[ja + ha]; da[na + ga] -= oa; } }
}
for (ea = ca - 1; ea >= 0; ea--) {
var pa = aa.off[ea], qa = ea * 6, ra = aa.colunas[ea];
for (fa = 0; fa < ra.length; fa++) { var sa = aa.idx[ea][ra[fa]], ta = ra[fa] * 6; for (ha = 0; ha < 6; ha++) { var ua = 0; for (ga = 0; ga < 6; ga++) ua += ba[sa + ga * 6 + ha] * da[ta + ga]; da[qa + ha] -= ua; } }
for (ha = 5; ha >= 0; ha--) { var va = da[qa + ha]; for (ga = ha + 1; ga < 6; ga++) va -= ba[pa + ga * 6 + ha] * da[qa + ga]; da[qa + ha] = va / ba[pa + ha * 7]; }
}
return da;
};
J.prototype.mult = function ($) {
var aa = this.S, ba = this.a, ca = aa.N, da = new Float64Array(this.n), ea, fa, ga, ha;
for (ea = 0; ea < ca; ea++) {
var ia = aa.off[ea], ja = ea * 6;
for (ga = 0; ga < 6; ga++) { da[ja + ga] += ba[ia + ga * 7] * $[ja + ga]; for (ha = 0; ha < ga; ha++) { var ka = ba[ia + ga * 6 + ha]; if (ka !== 0) { da[ja + ga] += ka * $[ja + ha]; da[ja + ha] += ka * $[ja + ga]; } } }
var la = aa.colunas[ea];
for (fa = 0; fa < la.length; fa++) { var ma = aa.idx[ea][la[fa]], na = la[fa] * 6; for (ga = 0; ga < 6; ga++) for (ha = 0; ha < 6; ha++) { var oa = ba[ma + ga * 6 + ha]; if (oa !== 0) { da[na + ga] += oa * $[ja + ha]; da[ja + ha] += oa * $[na + ga]; } } }
}
return da;
};
var K = { aoProgresso: null, solver: (typeof process !== "undefined" && process.env && process.env.ACO_SOLVER) || "esparso" };
function L($) { return $.simb ? new J($.simb) : new G($.nGL, $.primeira); }
function M($, aa) {
var ba = 0;
for (var ca = 0; ca < $.length; ca++) { var da = $[ca]; for (var ea = 0; ea < aa[ca].length; ea++) if ($[aa[ca][ea]] < da) da = $[aa[ca][ea]]; ba += $[ca] - da; }
return ba;
}
function N($, aa, ba) {
var ca = aa.map(function (ua) { return ua.length; });
function da(ua, va) {
var wa = {}, xa = [[ua]]; wa[ua] = 1;
while (true) {
var ya = [];
xa[xa.length - 1].forEach(function (za) { aa[za].forEach(function (Aa) { if (!va[Aa] && !wa[Aa]) { wa[Aa] = 1; ya.push(Aa); } }); });
if (!ya.length) break;
xa.push(ya);
}
return xa;
}
function ea(ua, va) {
var wa = da(ua, va);
for (var xa = 0; xa < 10; xa++) {
var ya = wa[wa.length - 1], za = ya[0];
for (var Aa = 1; Aa < ya.length; Aa++) if (ca[ya[Aa]] < ca[za]) za = ya[Aa];
var Ba = da(za, va);
if (Ba.length > wa.length) { ua = za; wa = Ba; } else break;
}
return ua;
}
var fa = new Array($), ga = [];
for (var ha = 0; ha < $; ha++) fa[ha] = false;
while (ga.length < $) {
var ia = -1, ja = 1e9;
for (var ka = 0; ka < $; ka++) if (!fa[ka] && ca[ka] < ja) { ja = ca[ka]; ia = ka; }
ia = ea(ia, fa);
var la = [ia]; fa[ia] = true;
while (la.length) {
var ma = la.shift(); ga.push(ma);
aa[ma].filter(function (ua) { return !fa[ua]; }).sort(function (ua, va) { return ca[ua] - ca[va]; }).forEach(function (ua) { fa[ua] = true; la.push(ua); });
}
}
ga.reverse();
var na = new Array($); ga.forEach(function (ua, va) { na[ua] = va; });
if (!ba) return na;
var oa = [1e30, 1e30, 1e30], pa = [-1e30, -1e30, -1e30];
ba.forEach(function (ua) { for (var va = 0; va < 3; va++) { oa[va] = Math.min(oa[va], ua.p[va]); pa[va] = Math.max(pa[va], ua.p[va]); } });
var qa = [0, 1, 2].sort(function (ua, va) { return (pa[va] - oa[va]) - (pa[ua] - oa[ua]); });
var ra = []; for (var sa = 0; sa < $; sa++) ra.push(sa);
ra.sort(function (ua, va) { for (var wa = 0; wa < 3; wa++) { var xa = ba[ua].p[qa[wa]] - ba[va].p[qa[wa]]; if (Math.abs(xa) > 1e-9) return xa; } return ua - va; });
var ta = new Array($); ra.forEach(function (ua, va) { ta[ua] = va; });
return M(ta, aa) < M(na, aa) ? ta : na;
}
function O($, aa) {
var ba = [], ca = {}, da = [];
c($.nos).forEach(function (sa) { ca[String(sa.id)] = ba.length; ba.push({ id: String(sa.id), p: [b(sa.x, 0), b(sa.y, 0), b(sa.z, 0)], real: true }); });
var ea = [], fa = [];
c($.barras).forEach(function (sa) {
var ta = ca[String(sa.i)], ua = ca[String(sa.j)];
if (ta == null || ua == null) { da.push("Barra " + sa.id + ": nó inexistente"); return; }
var va = ba[ta].p, wa = ba[ua].p, xa = d(wa, va), ya = i(xa);
if (!(ya > 1e-6)) { da.push("Barra " + sa.id + ": comprimento nulo"); return; }
var za = f(xa, 1 / ya), Aa = sa.vy ? sa.vy.slice() : null;
if (!Aa || i(h(za, j(Aa))) < 1e-3) Aa = Math.abs(za[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
var Ba = j(d(Aa, f(za, g(Aa, za)))), Ca = h(za, Ba);
var Da = sa.secao || {};
var Ea = Math.max(1, Math.round(b(sa.nElem, 1)));
if (sa.tracao) Ea = 1;
var Fa = { id: String(sa.id), i: ta, j: ua, L: ya, lam: [za, Ba, Ca], E: b(sa.E, 2e8), G: b(sa.G, 7.7e7), A: b(Da.A, 0), Iy: b(Da.Iy, 0), Iz: b(Da.Iz, 0), J: b(Da.J, 0),
tracao: !!sa.tracao, elems: [], gamma: b(sa.pesoEsp, k), dados: sa };
if (!(Fa.A > 0)) { da.push("Barra " + sa.id + ": seção sem área"); return; }
var Ga = sa.libera || {};
var Ha = ta;
for (var Ia = 0; Ia < Ea; Ia++) {
var Ja;
if (Ia === Ea - 1) Ja = ua;
else { Ja = ba.length; ba.push({ id: Fa.id + "#" + (Ia + 1), p: e(va, f(xa, (Ia + 1) / Ea)), real: false, barra: Fa.id }); }
var Ka = [];
if (Ia === 0) { if (Ga.i && Ga.i.rx) Ka.push(3); if (Ga.i && Ga.i.ry) Ka.push(4); if (Ga.i && Ga.i.rz) Ka.push(5); }
if (Ia === Ea - 1) { if (Ga.j && Ga.j.rx) Ka.push(9); if (Ga.j && Ga.j.ry) Ka.push(10); if (Ga.j && Ga.j.rz) Ka.push(11); }
if (Fa.tracao) Ka = [3, 4, 5, 10, 11];
var La = [], Ma = Fa.tracao ? {} : (sa.mola || {});
[[Ia === 0, Ma.i, 3], [Ia === Ea - 1, Ma.j, 9]].forEach(function (Oa) {
if (!Oa[0] || !Oa[1]) return;
[["rx", 0], ["ry", 1], ["rz", 2]].forEach(function (Pa) {
var Qa = Oa[1][Pa[0]]; if (Qa == null || Qa === "" || typeof Qa === "boolean") return; Qa = Number(Qa); var Ra = Oa[2] + Pa[1];
if (Ka.indexOf(Ra) >= 0) return;
if (Qa === Qa && Qa <= 0) Ka.push(Ra); else if (isFinite(Qa) && Qa < 1e15) La.push({ r: Ra, s: Qa });
});
});
var Na = { n: ea.length, barra: Fa, k: Ia, a: Ha, b: Ja, L: ya / Ea, x0: ya * Ia / Ea, lib: Ka, molas: La };
ea.push(Na); Fa.elems.push(Na); Ha = Ja;
}
fa.push(Fa);
});
var ga = {};
fa.forEach(function (sa) {
if (!sa.tracao) return;
var ta = ba[sa.i].p, ua = ba[sa.j].p;
var va = [0, 1, 2].map(function (wa) { return Math.round(Math.min(ta[wa], ua[wa]) * 1000) + ":" + Math.round(Math.max(ta[wa], ua[wa]) * 1000); }).join("|");
(ga[va] = ga[va] || []).push(sa);
});
Object.keys(ga).forEach(function (sa) { var ta = ga[sa]; if (ta.length === 2 && ta[0].i !== ta[1].i && ta[0].j !== ta[1].j && ta[0].i !== ta[1].j && ta[0].j !== ta[1].i) { ta[0].par = ta[1]; ta[1].par = ta[0]; } });
var ha = {}; fa.forEach(function (sa) { ha[sa.id] = sa; });
fa.forEach(function (sa) { var ta = sa.tracao && sa.dados.par != null ? ha[String(sa.dados.par)] : null; if (ta && ta !== sa && ta.tracao) { sa.par = ta; ta.par = sa; } });
var ia = ba.map(function () { return []; });
ea.forEach(function (sa) { if (ia[sa.a].indexOf(sa.b) < 0) ia[sa.a].push(sa.b); if (ia[sa.b].indexOf(sa.a) < 0) ia[sa.b].push(sa.a); });
var ja = (aa.solver || K.solver) === "perfil" ? null : H(ba.length, ia);
var ka = ja ? ja.pos : N(ba.length, ia, ba), la = 0;
ea.forEach(function (sa) { la = Math.max(la, Math.abs(ka[sa.a] - ka[sa.b])); });
var ma = (la + 1) * 6 - 1;
var na = new Int32Array(ba.length * 6);
for (var oa = 0; oa < ba.length; oa++) for (var pa = 0; pa < 6; pa++) na[ka[oa] * 6 + pa] = ka[oa] * 6;
ea.forEach(function (sa) {
var ta = Math.min(ka[sa.a], ka[sa.b]) * 6;
[sa.a, sa.b].forEach(function (ua) { for (var va = 0; va < 6; va++) { var wa = ka[ua] * 6 + va; if (ta < na[wa]) na[wa] = ta; } });
});
var qa = {}, ra = {};
c($.apoios).forEach(function (sa) {
var ta = ca[String(sa.no)]; if (ta == null) { da.push("Apoio em nó inexistente: " + sa.no); return; }
["ux", "uy", "uz", "rx", "ry", "rz"].forEach(function (ua, va) {
var wa = sa[ua], xa = ka[ta] * 6 + va;
if (wa === true) qa[xa] = true;
else if (typeof wa === "number" && wa > 0) {
ra[xa] = (ra[xa] || 0) + wa;
if (wa < (va < 3 ? 100 : 10)) da.push("Apoio no nó " + sa.no + ": " + ua + " = " + wa + " é MOLA de rigidez irrisória (" + wa + (va < 3 ? " kN/m" : " kN·m/rad") + ") — para apoio fixo use " + ua + ": true");
} else if (wa != null && wa !== false && wa !== 0) da.push("Apoio no nó " + sa.no + ": " + ua + " = " + JSON.stringify(wa) + " não reconhecido (use true para apoio fixo ou um número > 0 de rigidez de mola) — IGNORADO");
});
});
return { nos: ba, idx: ca, pos: ka, barras: fa, elems: ea, nGL: ba.length * 6, banda: ma, primeira: na, restr: qa, molas: ra, avisos: da, simb: ja ? I(ba.length, ja.colunas) : null };
}
function P($, aa, ba) {
var ca = {}, da = {}, ea = {};
function fa(ia, ja) { var ka = ca[ia.n] || (ca[ia.n] = []); while (ka.length < 12) ka.push(0); for (var la = 0; la < 12; la++) ka[la] += ja[la] * ba; }
function ga(ia, ja, ka, la, ma) {
(ea[ia.id] || (ea[ia.id] = [])).push({ xa: la, xb: ma, qa: f(ja, ba), qb: f(ka, ba) });
ia.elems.forEach(function (na) {
var oa = Math.max(la, na.x0), pa = Math.min(ma, na.x0 + na.L);
if (!(pa > oa + 1e-12)) return;
var qa = (oa - la) / (ma - la), ra = (pa - la) / (ma - la);
var sa = e(ja, f(d(ka, ja), qa)), ta = e(ja, f(d(ka, ja), ra));
fa(na, E(na.L, oa - na.x0, pa - na.x0, sa, ta));
});
}
var ha = {}; $.barras.forEach(function (ia) { ha[ia.id] = ia; });
c(aa && aa.cargas).forEach(function (ia) {
if (ia.tipo === "no") {
var ja = $.idx[String(ia.no)]; if (ja == null) return;
var ka = ia.F || []; var la = $.pos[ja] * 6;
for (var ma = 0; ma < 6; ma++) if (b(ka[ma], 0)) da[la + ma] = (da[la + ma] || 0) + b(ka[ma], 0) * ba;
} else if (ia.tipo === "barra") {
var na = ha[String(ia.barra)]; if (!na) return;
var oa = (ia.q || [0, 0, 0]).map(function (ua) { return b(ua, 0); }), pa = (ia.q2 || ia.q || [0, 0, 0]).map(function (ua) { return b(ua, 0); });
if (ia.sistema !== "local") {
if (ia.projetada) { var qa = Math.sqrt(na.lam[0][0] * na.lam[0][0] + na.lam[0][2] * na.lam[0][2]); oa = f(oa, qa); pa = f(pa, qa); }
oa = x(na.lam, oa); pa = x(na.lam, pa);
}
var ra = na.L * Math.max(0, Math.min(1, b(ia.a, 0))), sa = na.L * Math.max(0, Math.min(1, b(ia.b, 1)));
ga(na, oa, pa, ra, sa);
} else if (ia.tipo === "pesoProprio") {
var ta = b(ia.fator, 1);
$.barras.forEach(function (ua) {
if (ia.barras && ia.barras.indexOf(ua.id) < 0) return;
var va = x(ua.lam, [0, -ua.gamma * ua.A * ta, 0]);
ga(ua, va, va, 0, ua.L);
});
}
});
return { porElem: ca, nodal: da, porBarra: ea };
}
function Q($) {
var aa = { porElem: {}, nodal: {}, porBarra: {} };
$.forEach(function (ba) {
Object.keys(ba.porElem).forEach(function (ca) { var da = aa.porElem[ca] || (aa.porElem[ca] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]); for (var ea = 0; ea < 12; ea++) da[ea] += ba.porElem[ca][ea]; });
Object.keys(ba.nodal).forEach(function (ca) { aa.nodal[ca] = (aa.nodal[ca] || 0) + ba.nodal[ca]; });
Object.keys(ba.porBarra).forEach(function (ca) { aa.porBarra[ca] = (aa.porBarra[ca] || []).concat(ba.porBarra[ca]); });
});
return aa;
}
function R($, aa, ba, ca, da) {
var ea = L($), fa = new Float64Array($.nGL), ga = b(aa.reducaoRigidez, 1);
var ha = [];
$.elems.forEach(function (oa) {
var pa = oa.barra;
if (pa.tracao && ca && ca[pa.id] === false) {
var qa = (da.porElem[oa.n] || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]).slice(), ra = m(pa.E, pa.G, pa.A, pa.Iy, pa.Iz, pa.J, oa.L);
q(ra, qa, oa);
var sa = A(pa.lam, qa), ta = [];
for (var ua = 0; ua < 6; ua++) ta.push($.pos[oa.a] * 6 + ua);
for (var va = 0; va < 6; va++) ta.push($.pos[oa.b] * 6 + va);
for (var wa = 0; wa < 12; wa++) fa[ta[wa]] += sa[wa];
ha[oa.n] = null; return;
}
var xa = m(pa.E * ga, pa.G * ga, pa.A, pa.Iy, pa.Iz, pa.J, oa.L);
if (ba && ba[oa.n] && !(pa.tracao && ba[oa.n] < 0)) { var ya = n(ba[oa.n], oa.L, pa.Iy + pa.Iz, pa.A, !!aa.wagner); for (var za = 0; za < 12; za++) for (var Aa = 0; Aa < 12; Aa++) xa[za][Aa] += ya[za][Aa]; }
var Ba = (da.porElem[oa.n] || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]).slice();
var Ca = r(oa) ? xa.map(function (Ma) { return Ma.slice(); }) : null, Da = r(oa) ? Ba.slice() : null;
q(xa, Ba, oa);
ha[oa.n] = { k: xa, p: Ba, k0: Ca, p0: Da, EIz: pa.E * ga * pa.Iz, EIy: pa.E * ga * pa.Iy, EA: pa.E * ga * pa.A };
var Ea = C(pa.lam, xa), Fa = A(pa.lam, Ba);
var Ga = [];
for (var Ha = 0; Ha < 6; Ha++) Ga.push($.pos[oa.a] * 6 + Ha);
for (var Ia = 0; Ia < 6; Ia++) Ga.push($.pos[oa.b] * 6 + Ia);
for (var Ja = 0; Ja < 12; Ja++) {
fa[Ga[Ja]] += Fa[Ja];
for (var Ka = Ja; Ka < 12; Ka++) { var La = Ea[Ja][Ka]; if (La !== 0) ea.soma(Ga[Ja], Ga[Ka], La); }
}
});
Object.keys(da.nodal).forEach(function (oa) { fa[+oa] += da.nodal[oa]; });
Object.keys($.molas).forEach(function (oa) { ea.soma(+oa, +oa, $.molas[oa]); });
var ia = 0; for (var ja = 0; ja < $.nGL; ja++) ia = Math.max(ia, ea.get(ja, ja));
var ka = [];
for (var la = 0; la < $.nGL; la++) if (!$.restr[la] && !(ea.get(la, la) > ia * 1e-13)) ka.push(la);
var ma = {}; Object.keys($.restr).forEach(function (oa) { ma[oa] = true; }); ka.forEach(function (oa) { ma[oa] = true; });
var na = {};
Object.keys(ma).forEach(function (oa) { var pa = +oa; ea.identidade(pa); na[pa] = fa[pa]; fa[pa] = 0; });
return { K: ea, F: fa, info: ha, travados: ka, Fr: na };
}
function S($, aa, ba, ca) {
if (!ba) return null;
var da = aa.barra, ea = [];
for (var fa = 0; fa < 6; fa++) ea.push(ca[$.pos[aa.a] * 6 + fa]);
for (var ga = 0; ga < 6; ga++) ea.push(ca[$.pos[aa.b] * 6 + ga]);
var ha = z(da.lam, ea), ia = [];
for (var ja = 0; ja < 12; ja++) { var ka = -ba.p[ja]; for (var la = 0; la < 12; la++) ka += ba.k[ja][la] * ha[la]; ia.push(ka); }
if (ba.k0 && r(aa)) {
var ma = {}; c(aa.molas).forEach(function (wa) { ma[wa.r] = wa.s; });
var na = aa.lib.concat(c(aa.molas).map(function (wa) { return wa.r; })), oa = na.length, pa = [], qa = [];
for (var ra = 0; ra < oa; ra++) {
pa.push([]); var sa = ba.p0[na[ra]] + (ma[na[ra]] || 0) * ha[na[ra]];
for (var fa = 0; fa < 12; fa++) if (na.indexOf(fa) < 0) sa -= ba.k0[na[ra]][fa] * ha[fa];
for (var ta = 0; ta < oa; ta++) pa[ra].push(ba.k0[na[ra]][na[ta]] + (ra === ta ? (ma[na[ra]] || 0) : 0));
qa.push(sa);
}
var ua = s(pa, qa);
if (ua) for (var va = 0; va < oa; va++) ha[na[va]] = ua[va];
}
return { f: ia, d: ha };
}
function T($, aa, ba) {
var ca = {};
$.elems.forEach(function (da) { var ea = S($, da, aa[da.n], ba); if (ea) ca[da.n] = -ea.f[0]; });
return ca;
}
function U($, aa, ba, ca, da, ea) {
var fa = $.n, ga, ha = ca ? Float64Array.from(ca) : ba.resolver(aa), ia = $.mult(ha), ja = new Float64Array(fa);
for (ga = 0; ga < fa; ga++) ja[ga] = aa[ga] - ia[ga];
var ka = ba.resolver(ja), la = Float64Array.from(ka), ma = 0, na = 0;
for (ga = 0; ga < fa; ga++) { ma += ja[ga] * ka[ga]; na += ha[ga] * aa[ga]; }
var oa = da * da * Math.max(Math.abs(na), 1e-300);
for (var pa = 0; pa <= ea; pa++) {
if (!(ma === ma) || !isFinite(ma)) return null;
if (ma <= oa) return ha;
if (pa === ea) return null;
var qa = $.mult(la), ra = 0; for (ga = 0; ga < fa; ga++) ra += la[ga] * qa[ga];
if (!(ra > 0)) return null;
var sa = ma / ra; for (ga = 0; ga < fa; ga++) { ha[ga] += sa * la[ga]; ja[ga] -= sa * qa[ga]; }
ka = ba.resolver(ja); var ta = 0; for (ga = 0; ga < fa; ga++) ta += ja[ga] * ka[ga];
var ua = ta / ma; for (ga = 0; ga < fa; ga++) la[ga] = ka[ga] + ua * la[ga];
ma = ta;
na = 0; for (ga = 0; ga < fa; ga++) na += ha[ga] * aa[ga]; oa = da * da * Math.max(Math.abs(na), 1e-300);
}
return null;
}
function V($, aa, ba, ca) {
var da = [];
Object.keys(ba.fatores || {}).forEach(function (Pa) { var Qa = b(ba.fatores[Pa], 0); if (Qa && aa[Pa]) da.push(P($, aa[Pa], Qa)); });
var ea = Q(da);
if (ba.nocional && b(ba.nocional.fracao, 0)) {
var fa = b(ba.nocional.fracao, 0), ga = j(ba.nocional.dir || [1, 0, 0]);
var ha = new Float64Array($.nGL);
$.elems.forEach(function (Pa) {
var Qa = ea.porElem[Pa.n]; if (!Qa) return;
var Ra = A(Pa.barra.lam, Qa);
ha[$.pos[Pa.a] * 6 + 1] += Ra[1]; ha[$.pos[Pa.b] * 6 + 1] += Ra[7];
});
Object.keys(ea.nodal).forEach(function (Pa) { if (+Pa % 6 === 1) ha[+Pa] += ea.nodal[Pa]; });
for (var ia = 0; ia < $.nos.length; ia++) {
var ja = $.pos[ia] * 6 + 1, ka = ha[ja];
if (ka < 0) { var la = -ka * fa; for (var ma = 0; ma < 3; ma++) if (ga[ma]) ea.nodal[$.pos[ia] * 6 + ma] = (ea.nodal[$.pos[ia] * 6 + ma] || 0) + la * ga[ma]; }
}
}
var na = { reducaoRigidez: ba.reducaoRigidez || ca.reducaoRigidez || 1 };
var oa = {}; $.barras.forEach(function (Pa) { if (Pa.tracao) oa[Pa.id] = true; });
var pa = null, qa = null, ra = null, sa = null, ta = 0, ua = false, va = b(ca.maxIteracoes, 30), wa = [], xa = null, ya = [];
var za = true;
for (ta = 1; ta <= va; ta++) {
xa = R($, na, (ba.segundaOrdem && !za) ? pa : null, oa, ea);
var Aa = (ba.segundaOrdem && !za) ? null : na.reducaoRigidez + "|" + Object.keys(oa).filter(function (Pa) { return oa[Pa] === false; }).sort().join(",");
var Ba = $._cacheK || ($._cacheK = { chaves: [], K: {} }), Ca = Aa != null ? Ba.K[Aa] : null, Da = null;
var Ea = Aa == null ? $._pre : $._pre1;
if (!Ca && Ea && ca.comPCG && !$._semPCG) Da = U(xa.K, xa.F, Ea, qa, 1e-6, 12);
if (!Ca && !Da) {
var Fa = xa.K.fatorar();
if (!Fa.ok) {
var Ga = null; for (var Ha = 0; Ha < $.nos.length; Ha++) if ($.pos[Ha] === Math.floor(Fa.gl / 6)) Ga = $.nos[Ha];
return { ok: false, motivo: "Estrutura instável (mecanismo) no nó " + (Ga ? Ga.id : "?") + ", grau de liberdade " + ["ux", "uy", "uz", "rx", "ry", "rz"][Fa.gl % 6] + (ba.segundaOrdem ? " — pode ser carga acima da crítica de flambagem global." : " — faltam apoios ou travamentos."), iteracoes: ta };
}
if (Fa.pivMin < 1e-9) $._semPCG = true;
Ca = xa.K;
if (Aa != null) { Ba.K[Aa] = Ca; Ba.chaves.push(Aa); if (Ba.chaves.length > 3) delete Ba.K[Ba.chaves.shift()]; }
if (Aa == null) $._pre = Ca; else $._pre1 = Ca;
}
if (!Da) Da = Ca.resolver(xa.F);
sa = xa.info; wa = xa.travados;
var Ia = false, Ja = {}, Ka = {};
$.barras.forEach(function (Pa) {
if (!Pa.tracao) return;
var Qa = Pa.elems[0];
var Ra = [Da[$.pos[Qa.a] * 6], Da[$.pos[Qa.a] * 6 + 1], Da[$.pos[Qa.a] * 6 + 2]], Sa = [Da[$.pos[Qa.b] * 6], Da[$.pos[Qa.b] * 6 + 1], Da[$.pos[Qa.b] * 6 + 2]];
Ja[Pa.id] = g(d(Sa, Ra), Pa.lam[0]);
Ka[Pa.id] = Ja[Pa.id] > -1e-12;
});
$.barras.forEach(function (Pa) {
if (!Pa.tracao || !Pa.par || Pa.id > Pa.par.id) return;
if (!Ka[Pa.id] && !Ka[Pa.par.id]) Ka[Ja[Pa.id] >= Ja[Pa.par.id] ? Pa.id : Pa.par.id] = true;
});
$.barras.forEach(function (Pa) { if (Pa.tracao && Ka[Pa.id] !== oa[Pa.id]) { oa[Pa.id] = Ka[Pa.id]; Ia = true; } });
var La = 1;
if (qa) { var Ma = 0, Na = 0; for (var Oa = 0; Oa < $.nGL; Oa++) { Ma += (Da[Oa] - qa[Oa]) * (Da[Oa] - qa[Oa]); Na += Da[Oa] * Da[Oa]; } La = Na > 0 ? Math.sqrt(Ma / Na) : 0; }
ya.push(La);
qa = Da;
if (za) {
if (Ia) continue;
ra = Da; za = false;
if (!ba.segundaOrdem) { ua = true; break; }
pa = T($, sa, qa);
continue;
}
pa = T($, sa, qa);
if (!Ia && La < b(ca.tolerancia, 1e-4)) { ua = true; break; }
}
if (!ra) ra = qa;
return { ok: true, U: qa, U1: ra, info: sa, travados: wa, iteracoes: ta, convergiu: ua, ativos: oa, carga: ea, historico: ya, Fr: xa.Fr, segunda: !!ba.segundaOrdem };
}
function W($, aa, ba) {
var ca = Math.max(2, Math.round(b(ba.estacoes, 9)));
var da = {}, ea = {}, fa = aa.segunda && aa.U1 ? {} : null;
$.nos.forEach(function (ja, ka) {
if (!ja.real) return;
var la = $.pos[ka] * 6, ma = []; for (var na = 0; na < 6; na++) ma.push(aa.U[la + na]); da[ja.id] = ma;
if (fa) { var oa = []; for (var pa = 0; pa < 6; pa++) oa.push(aa.U1[la + pa]); fa[ja.id] = oa; }
});
var ga = {};
var ha = {};
$.elems.forEach(function (ja) {
var ka = S($, ja, aa.info[ja.n], aa.U); ha[ja.n] = ka;
if (!ka) {
var la = ja.barra; if (!(la.tracao && aa.ativos && aa.ativos[la.id] === false)) return;
var ma = (aa.carga.porElem[ja.n] || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]).slice(), na = m(la.E, la.G, la.A, la.Iy, la.Iz, la.J, ja.L);
q(na, ma, ja);
var oa = A(la.lam, ma);
[[ja.a, 0], [ja.b, 6]].forEach(function (qa) { var ra = ga[qa[0]] || (ga[qa[0]] = [0, 0, 0, 0, 0, 0]); for (var sa = 0; sa < 6; sa++) ra[sa] -= oa[qa[1] + sa]; });
return;
}
var pa = A(ja.barra.lam, ka.f);
[[ja.a, 0], [ja.b, 6]].forEach(function (qa) { var ra = ga[qa[0]] || (ga[qa[0]] = [0, 0, 0, 0, 0, 0]); for (var sa = 0; sa < 6; sa++) ra[sa] += pa[qa[1] + sa]; });
});
$.nos.forEach(function (ja, ka) {
if (!ja.real) return;
var la = $.pos[ka] * 6, ma = false, na = [0, 0, 0, 0, 0, 0];
for (var oa = 0; oa < 6; oa++) {
var pa = la + oa;
if ($.restr[pa]) { ma = true; na[oa] = (ga[ka] ? ga[ka][oa] : 0) - b(aa.carga.nodal[pa], 0); }
else if ($.molas[pa]) { ma = true; na[oa] = -$.molas[pa] * aa.U[pa]; }
}
if (ma) ea[ja.id] = na;
});
var ia = {};
$.barras.forEach(function (ja) {
var ka = [], la = aa.carga.porBarra[ja.id] || [];
if (ja.tracao && aa.ativos[ja.id] === false) {
for (var ma = 0; ma < ca; ma++) ka.push({ x: ja.L * ma / (ca - 1), N: 0, Vy: 0, Vz: 0, T: 0, My: 0, Mz: 0, u: null });
var na = ja.elems[0], oa = [aa.U[$.pos[na.a] * 6], aa.U[$.pos[na.a] * 6 + 1], aa.U[$.pos[na.a] * 6 + 2]], pa = [aa.U[$.pos[na.b] * 6], aa.U[$.pos[na.b] * 6 + 1], aa.U[$.pos[na.b] * 6 + 2]];
ia[ja.id] = { estacoes: ka, inativa: true, L: ja.L, alongamento: g(d(pa, oa), ja.lam[0]) };
return;
}
ja.elems.forEach(function (ua, va) {
var wa = ha[ua.n]; if (!wa) return;
var xa = [wa.f[0], wa.f[1], wa.f[2]], ya = [wa.f[3], wa.f[4], wa.f[5]];
var za = []; for (var Aa = 0; Aa < ca; Aa++) if (!(va > 0 && Aa === 0)) za.push(ua.L * Aa / (ca - 1));
function Ba(zb) {
var Ab = ua.x0 + zb, Bb = 0, Cb = 0, Db = 0;
for (var Eb = 0; Eb < la.length; Eb++) {
var Fb = la[Eb], Gb = Math.max(Fb.xa, ua.x0), Hb = Math.min(Fb.xb, Ab); if (!(Hb > Gb + 1e-12)) continue;
var Ib = (Hb - Gb) / 2, Jb = (Hb + Gb) / 2;
for (var Kb = 0; Kb < D.length; Kb++) { var Lb = D[Kb], Mb = Jb + Ib * Lb[0], Nb = Ib * Lb[1], Ob = (Fb.xb - Fb.xa) > 0 ? (Mb - Fb.xa) / (Fb.xb - Fb.xa) : 0;
Bb = Bb + (Fb.qa[0] + (Fb.qb[0] - Fb.qa[0]) * Ob) * Nb; Cb = Cb + (Fb.qa[1] + (Fb.qb[1] - Fb.qa[1]) * Ob) * Nb; Db = Db + (Fb.qa[2] + (Fb.qb[2] - Fb.qa[2]) * Ob) * Nb; }
}
return [(xa[0] + Bb) * -1, (xa[1] + Cb) * -1, (xa[2] + Db) * -1];
}
if (la.length) {
var Ca = 24, Da = Ba(0);
for (var Ea = 1; Ea <= Ca; Ea++) {
var Fa = ua.L * Ea / Ca, Ga = Ba(Fa);
[1, 2].forEach(function (zb) {
if (Da[zb] * Ga[zb] < 0) {
var Ab = ua.L * (Ea - 1) / Ca, Bb = Fa, Cb = Da[zb];
for (var Db = 0; Db < 40; Db++) { var Eb = (Ab + Bb) / 2, Fb = Ba(Eb)[zb]; if (Cb * Fb <= 0) Bb = Eb; else { Ab = Eb; Cb = Fb; } }
za.push((Ab + Bb) / 2);
}
});
Da = Ga;
}
za.sort(function (zb, Ab) { return zb - Ab; });
}
for (var Ha = 0; Ha < za.length; Ha++) {
var Ia = za[Ha], Ja = ua.x0 + Ia;
var Ka = 0, La = 0, Ma = 0, Na = 0, Oa = 0, Pa = 0;
for (var Qa = 0; Qa < la.length; Qa++) {
var Ra = la[Qa], Sa = Math.max(Ra.xa, ua.x0), Ta = Math.min(Ra.xb, Ja);
if (!(Ta > Sa + 1e-12)) continue;
var Ua = (Ta - Sa) / 2, Va = (Ta + Sa) / 2;
for (var Wa = 0; Wa < D.length; Wa++) {
var Xa = D[Wa], Ya = Va + Ua * Xa[0], Za = Ua * Xa[1], _a = (Ra.xb - Ra.xa) > 0 ? (Ya - Ra.xa) / (Ra.xb - Ra.xa) : 0;
var $a = Ra.qa[0] + (Ra.qb[0] - Ra.qa[0]) * _a, ab = Ra.qa[1] + (Ra.qb[1] - Ra.qa[1]) * _a, bb = Ra.qa[2] + (Ra.qb[2] - Ra.qa[2]) * _a, cb = Ya - Ja;
Ka = Ka + $a * Za; La = La + ab * Za; Ma = Ma + bb * Za;
Na = Na + (0 * bb - 0 * ab) * Za; Oa = Oa + (0 * $a - cb * bb) * Za; Pa = Pa + (cb * ab - 0 * $a) * Za;
}
}
var db = [Ka, La, Ma], eb = [Na, Oa, Pa];
var fb = f(e(xa, db), -1);
var gb = wa.d, hb = Ia / ua.L, ib = hb * hb, jb = ib * hb, kb = ua.L;
var lb = 1 - 3 * ib + 2 * jb, mb = kb * (hb - 2 * ib + jb), nb = 3 * ib - 2 * jb, ob = kb * (-ib + jb);
var pb = [gb[0] * (1 - hb) + gb[6] * hb, lb * gb[1] + mb * gb[5] + nb * gb[7] + ob * gb[11], lb * gb[2] - mb * gb[4] + nb * gb[8] - ob * gb[10]];
var qb = pb.slice();
var rb = w(ua, aa.info[ua.n], la, Ia); pb = [pb[0] + rb[0], pb[1] + rb[1], pb[2] + rb[2]];
var sb = [-Ia, 0, 0];
if (aa.segunda) {
var tb = aa.info[ua.n], ub = Math.abs(xa[0]), vb = tb ? Math.min(tb.EIz || 1e30, tb.EIy || 1e30) : 1e30;
var wb = ub * ua.L * ua.L / (Math.PI * Math.PI * vb) < 0.5, xb = wb ? pb : qb;
sb = [-Ia, -(xb[1] - gb[1]), -(xb[2] - gb[2])];
}
var yb = f(e(e(ya, h(sb, xa)), eb), -1);
if (ja.tracao) { fb[1] = 0; fb[2] = 0; yb = [0, 0, 0]; }
ka.push({ x: Ja, N: fb[0], Vy: fb[1], Vz: fb[2], T: yb[0], My: yb[1], Mz: yb[2], ul: pb, u: y(ja.lam, pb) });
}
});
if (ja.tracao && ka.length > 1) {
var qa = ka[0].ul, ra = ka[ka.length - 1].ul;
ka.forEach(function (ua) { var va = ua.x / ja.L; ua.ul = qa.map(function (wa, xa) { return wa + (ra[xa] - wa) * va; }); ua.u = y(ja.lam, ua.ul); });
}
if (ka.length) {
var sa = ka[0].ul, ta = ka[ka.length - 1].ul;
ka.forEach(function (ua) { var va = ua.x / ja.L; ua.flechaY = ua.ul[1] - (sa[1] + (ta[1] - sa[1]) * va); ua.flechaZ = ua.ul[2] - (sa[2] + (ta[2] - sa[2]) * va); });
}
ia[ja.id] = { estacoes: ka, L: ja.L, inativa: false };
});
return { desloc: da, desloc1: fa, reacoes: ea, barras: ia, iteracoes: aa.iteracoes, convergiu: aa.convergiu, travados: aa.travados.map(function (ja) { var ka = $.pos.indexOf(Math.floor(ja / 6)); return { no: $.nos[ka] ? $.nos[ka].id : "?", gl: ["ux", "uy", "uz", "rx", "ry", "rz"][ja % 6] }; }) };
}
function X($, aa) {
aa = aa || {};
var ba = Date.now();
var ca = O($, aa);
if (!ca.barras.length) return { ok: false, motivo: "Modelo sem barras.", avisos: ca.avisos };
var da = {}; c($.casos).forEach(function (pa) { da[String(pa.id)] = pa; });
var ea = c(aa.combinacoes).length ? aa.combinacoes : Object.keys(da).map(function (pa) { var qa = {}; qa[pa] = 1; return { id: pa, fatores: qa }; });
var fa = { ok: true, combinacoes: {}, avisos: ca.avisos.slice(), nGL: ca.nGL, banda: ca.banda, nNos: ca.nos.length, nElem: ca.elems.length };
for (var ga = 0; ga < ea.length; ga++) {
var ha = ea[ga], ia = V(ca, da, ha, aa);
if (!ia.ok) { fa.combinacoes[ha.id] = { ok: false, motivo: ia.motivo }; fa.ok = false; if (!fa.motivo) fa.motivo = ha.id + ": " + ia.motivo; continue; }
var ja = W(ca, ia, aa); ja.ok = true;
if (!ia.convergiu) { ja.aviso = "não convergiu em " + ia.iteracoes + " iterações"; fa.avisos.push(ha.id + ": " + ja.aviso); }
if (ja.travados.length) fa.avisos.push(ha.id + ": " + ja.travados.length + " grau(s) de liberdade sem rigidez travado(s) (ex.: rotação de nó com todas as barras rotuladas)");
fa.combinacoes[ha.id] = ja;
if (K.aoProgresso) { try { K.aoProgresso({ k: ga + 1, n: ea.length, comb: ha.id }); } catch (pa) {} }
}
var ka = [Infinity, -Infinity], la = [Infinity, -Infinity], ma = [Infinity, -Infinity];
ca.nos.forEach(function (pa) { var qa = pa.p[0], ra = pa.p[1], sa = pa.p[2]; ka = [Math.min(ka[0], qa), Math.max(ka[1], qa)]; la = [Math.min(la[0], ra), Math.max(la[1], ra)]; ma = [Math.min(ma[0], sa), Math.max(ma[1], sa)]; });
var na = Math.max(ka[1] - ka[0], la[1] - la[0], ma[1] - ma[0], 1e-6), oa = na / 50;
if (aa.sanidade !== false) Object.keys(fa.combinacoes).forEach(function (pa) {
var qa = fa.combinacoes[pa]; if (!qa || !qa.ok) return;
var ra = 0, sa = null;
Object.keys(qa.desloc || {}).forEach(function (ta) { var ua = qa.desloc[ta]; var va = Math.sqrt(b(ua[0], 0) * b(ua[0], 0) + b(ua[1], 0) * b(ua[1], 0) + b(ua[2], 0) * b(ua[2], 0)); if (va > ra) { ra = va; sa = ta; } });
if (ra > na) {
qa.ok = false; qa.motivo = "deslocamento de " + ra.toFixed(4) + " m no nó " + sa + " > L = " + na.toFixed(4) + " m (L = " + na.toFixed(2) + " m): estrutura instável (mecanismo), apoio faltando ou mola de rigidez irrisória — resultado descartado";
if (fa.ok) fa.motivo = pa + ": " + qa.motivo;
fa.ok = false; fa.sanidade = { dmax: ra, no: sa, limite: na, L: na, grave: true };
} else if (ra > oa && (!fa.sanidade || ra > fa.sanidade.dmax)) {
qa.sanidade = { dmax: ra, no: sa, limite: oa };
fa.sanidade = { dmax: ra, no: sa, limite: oa, L: na, grave: false, comb: pa };
}
});
if (fa.sanidade && !fa.sanidade.grave) fa.avisos.push("SANIDADE (AUDITORIA A9): deslocamento de " + fa.sanidade.dmax.toFixed(4) + " m no nó " + fa.sanidade.no + " (" + fa.sanidade.comb + ") > L/50 = " + fa.sanidade.limite.toFixed(4) + " m — estrutura muito flexível ou mal apoiada: o resultado NÃO pode ser aprovado");
fa.tempoMs = Date.now() - ba;
return fa;
}
function Y($, aa, ba, ca, da) {
var ea = L($);
$.elems.forEach(function (fa) {
var ga = fa.barra; if (ga.tracao && ba && ba[ga.id] === false) return;
var ha = aa[fa.n]; if (!ha || (ga.tracao && ha < 0)) return;
var ia = n(ha, fa.L, ga.Iy + ga.Iz, ga.A, !!da);
var ja = m(ga.E, ga.G, ga.A, ga.Iy, ga.Iz, ga.J, fa.L), ka = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var la = ja.map(function (wa, xa) { return wa.map(function (ya, za) { return ya + ia[xa][za]; }); });
if (r(fa)) { var ma = ja.map(function (wa) { return wa.slice(); }); q(la, ka, fa); q(ma, null, fa); for (var na = 0; na < 12; na++) for (var oa = 0; oa < 12; oa++) ia[na][oa] = la[na][oa] - ma[na][oa]; }
var pa = C(ga.lam, ia), qa = [];
for (var ra = 0; ra < 6; ra++) qa.push($.pos[fa.a] * 6 + ra);
for (var sa = 0; sa < 6; sa++) qa.push($.pos[fa.b] * 6 + sa);
for (var ta = 0; ta < 12; ta++) for (var ua = ta; ua < 12; ua++) { var va = pa[ta][ua]; if (va !== 0) ea.soma(qa[ta], qa[ua], va); }
});
Object.keys(ca).forEach(function (fa) { ea.zerar(+fa); });
return ea;
}
function Z($, aa) {
aa = aa || {};
var ba = O($, aa);
var ca = {}; c($.casos).forEach(function (va) { ca[String(va.id)] = va; });
var da = aa.combinacao || { id: "ref", fatores: {} };
var ea = V(ba, ca, { id: da.id, fatores: da.fatores, nocional: da.nocional, segundaOrdem: false }, aa);
if (!ea.ok) return { ok: false, motivo: ea.motivo };
var fa = T(ba, ea.info, ea.U);
var ga = R(ba, {}, null, ea.ativos, ea.carga), ha = ga.K.fatorar();
if (!ha.ok) return { ok: false, motivo: "Estrutura instável." };
var ia = {}; Object.keys(ba.restr).forEach(function (va) { ia[va] = true; }); ga.travados.forEach(function (va) { ia[va] = true; });
var ja = Y(ba, fa, ea.ativos, ia, !!aa.wagner);
var ka = R(ba, {}, null, ea.ativos, ea.carga).K;
var la = Math.max(1, Math.round(b(aa.modos, 3))), ma = [], na = ba.nGL;
function oa(va) { var wa = ja.mult(va); for (var xa = 0; xa < na; xa++) wa[xa] = -wa[xa]; return wa; }
function pa(va, wa) { var xa = 0; for (var ya = 0; ya < na; ya++) xa += va[ya] * wa[ya]; return xa; }
function qa(va) {
var wa = new Float64Array(na); for (var xa = 0; xa < na; xa++) wa[xa] = ia[xa] ? 0 : 1 + 0.37 * Math.sin(1.7 * xa + va);
var ya = 0, za = 0, Aa;
for (Aa = 0; Aa < b(aa.maxIteracoes, 120); Aa++) {
ma.forEach(function (Oa) { var Pa = ka.mult(Oa.v), Qa = pa(wa, Pa) / pa(Oa.v, Pa); for (var Ra = 0; Ra < na; Ra++) wa[Ra] -= Qa * Oa.v[Ra]; });
var Ba = ga.K.resolver(oa(wa));
for (var Ca = 0; Ca < na; Ca++) if (ia[Ca]) Ba[Ca] = 0;
var Da = ka.mult(Ba), Ea = oa(Ba), Fa = pa(Ba, Ea);
ya = Math.abs(Fa) > 1e-300 ? pa(Ba, Da) / Fa : Infinity;
var Ga = Math.sqrt(pa(Ba, Ba)) || 1; for (var Ha = 0; Ha < na; Ha++) wa[Ha] = Ba[Ha] / Ga;
if (Aa > 3 && Math.abs(ya - za) <= b(aa.tolerancia, 1e-6) * Math.abs(ya)) break;
za = ya;
}
var Ia = 0; for (var Ja = 0; Ja < ba.nos.length; Ja++) for (var Ka = 0; Ka < 3; Ka++) Ia = Math.max(Ia, Math.abs(wa[ba.pos[Ja] * 6 + Ka]));
var La = new Float64Array(na); for (var Ma = 0; Ma < na; Ma++) La[Ma] = wa[Ma] / (Ia || 1);
var Na = {}; ba.nos.forEach(function (Oa, Pa) { var Qa = ba.pos[Pa] * 6; Na[Oa.id] = [La[Qa], La[Qa + 1], La[Qa + 2], La[Qa + 3], La[Qa + 4], La[Qa + 5]]; });
ma.push({ lambda: ya, iteracoes: Aa, v: La, desloc: Na });
}
for (var ra = 0; ra < la; ra++) qa(ra);
var sa = 0;
while (!ma.some(function (va) { return va.lambda > 0 && isFinite(va.lambda); }) && sa < 4) { qa(la + sa); sa++; }
ma.sort(function (va, wa) { return (va.lambda > 0 ? va.lambda : 1e30) - (wa.lambda > 0 ? wa.lambda : 1e30); });
var ta = ma.filter(function (va) { return va.lambda > 0 && isFinite(va.lambda); }), ua = 0;
ma.forEach(function (va) { if (isFinite(va.lambda)) ua = Math.max(ua, Math.abs(va.lambda)); });
return { ok: true, combinacao: da.id, modos: ma.map(function (va) { return { lambda: va.lambda, desloc: va.desloc, iteracoes: va.iteracoes }; }),
lambdaCritico: ta.length ? ta[0].lambda : null, semPositivoAte: ta.length ? null : ua };
}
var _ = { OPC: K, analisar: X, flambagem: Z, GAMMA_ACO: k,
_int: { preparar: O, montar: R, Esparsa: J, Simbolico: I, ordemMinimoGrau: H, rigidezLocal: m, rigidezGeometrica: n, condensar: o, condensarMolas: p, equivalentes: E, Banda: F, Perfil: G, rcm: N } };
a.AcoAnalise = _;
if (typeof module !== "undefined" && module.exports) module.exports = _;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
