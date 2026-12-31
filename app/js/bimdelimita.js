/*RA:bc9757e6efdc052c9fdf01e201345b34:afee96d954b4d4965abec9a75e60cb48*/
(function (a) {
"use strict";
function b(Z, _) { if (Z == null || Z === "") return _; var $ = Number(Z); return isFinite($) ? $ : _; }
function c(Z) { Z = Math.round(Z * 1e4) / 1e4; return Z === 0 ? 0 : Z; }
function d(Z, _, $) { return Z < _ ? _ : (Z > $ ? $ : Z); }
function e(Z, _) { return Math.sqrt((Z[0] - _[0]) * (Z[0] - _[0]) + (Z[1] - _[1]) * (Z[1] - _[1])); }
function f(Z) { var _ = 0, $ = Z.length, aa, ba, ca; for (aa = 0; aa < $; aa++) { ba = Z[aa]; ca = Z[(aa + 1) % $]; _ += ba[0] * ca[1] - ca[0] * ba[1]; } return _ / 2; }
function g(Z) { return JSON.parse(JSON.stringify(Z)); }
var h = 6000, i = 40, j = 200, k = 0.001, l = Math.PI;
function m(Z) {
if (Z == null || Z === "") return [];
if (typeof Z !== "string" || Z.length > h || !/^[-+rcepLAS0-9 .;]*$/.test(Z)) return null;
var _ = [], $ = Z.split(";"), aa;
if ($.length > i) return null;
for (aa = 0; aa < $.length; aa++) { var ba = n($[aa]); if (!ba) return null; _.push(ba); }
return _;
}
function n(Z) {
Z = Z.replace(/^ +| +$/g, ""); var _ = /^([-+])([rcep]) (.+)$/.exec(Z); if (!_) return null;
var $ = { s: _[1] === "-" ? -1 : 1, t: _[2] }, aa = _[3].split(/ +/), ba, ca = true;
function da(fa) { var ga = /^-?\d+(\.\d+)?$/.test(fa || "") ? Number(fa) : NaN; if (!isFinite(ga) || Math.abs(ga) > 1000) { ca = false; return 0; } return ga; }
if ($.t === "r") { if (aa.length !== 4) return null; $.a = [da(aa[0]), da(aa[1])]; $.b = [da(aa[2]), da(aa[3])]; }
else if ($.t === "c") { if (aa.length !== 3) return null; $.c = [da(aa[0]), da(aa[1])]; $.r = da(aa[2]); }
else if ($.t === "e") { if (aa.length !== 5) return null; $.c = [da(aa[0]), da(aa[1])]; $.ru = da(aa[2]); $.ry = da(aa[3]); $.g = da(aa[4]); }
else {
$.v = [];
for (ba = 0; ba < aa.length;) {
var ea = { p: [da(aa[ba]), da(aa[ba + 1])], l: aa[ba + 2] }; ba += 3;
if (ea.l === "A") { ea.m = [da(aa[ba]), da(aa[ba + 1])]; ba += 2; } else if (ea.l !== "L" && ea.l !== "S") return null;
$.v.push(ea);
}
if ($.v.length > j) return null;
}
return ca && o($) ? $ : null;
}
function o(Z) {
if (Z.t === "r") return Math.abs(Z.b[0] - Z.a[0]) > 0.009 && Math.abs(Z.b[1] - Z.a[1]) > 0.009;
if (Z.t === "c") return Z.r > 0.009;
if (Z.t === "e") return Z.ru > 0.009 && Z.ry > 0.009;
return Z.v.length > 2 || (Z.v.length === 2 && Z.v.some(function (_) { return _.l !== "L"; }));
}
function p(Z) {
return (Z || []).map(function (_) {
var $ = _.s < 0 ? "-" : "+", aa;
if (_.t === "r") aa = [_.a[0], _.a[1], _.b[0], _.b[1]].map(c);
else if (_.t === "c") aa = [_.c[0], _.c[1], _.r].map(c);
else if (_.t === "e") aa = [_.c[0], _.c[1], _.ru, _.ry, b(_.g, 0)].map(c);
else { aa = []; _.v.forEach(function (ba) { aa.push(c(ba.p[0]), c(ba.p[1]), ba.l); if (ba.l === "A") aa.push(c(ba.m[0]), c(ba.m[1])); }); }
return $ + _.t + " " + aa.join(" ");
}).join(";");
}
function q(Z) { return typeof Z === "string" && !!m(Z); }
function r(Z, _, $) {
var aa = Z[0], ba = Z[1], ca = _[0], da = _[1], ea = $[0], fa = $[1], ga = 2 * (aa * (da - fa) + ca * (fa - ba) + ea * (ba - da));
if (Math.abs(ga) < 1e-7) return null;
var ha = aa * aa + ba * ba, ia = ca * ca + da * da, ja = ea * ea + fa * fa, ka = (ha * (da - fa) + ia * (fa - ba) + ja * (ba - da)) / ga, la = (ha * (ea - ca) + ia * (aa - ea) + ja * (ca - aa)) / ga, ma = e([ka, la], Z);
if (ma > 500) return null;
var na = Math.atan2(ba - la, aa - ka), oa = Math.atan2(da - la, ca - ka), pa = Math.atan2(fa - la, ea - ka);
function qa(ua) { while (ua < 0) ua += 2 * l; while (ua >= 2 * l) ua -= 2 * l; return ua; }
var ra = qa(pa - na), sa = qa(oa - na), ta = sa < ra ? ra : ra - 2 * l;
return { c: [ka, la], r: ma, a0: na, da: ta };
}
function s(Z, _, $) { var aa = 2 * Math.acos(Math.max(0, 1 - ($ || k) / Math.max(Z, 1e-4))); return d(Math.ceil(Math.abs(_) / Math.max(aa, 0.02)), 2, 120); }
function t(Z, _, $, aa) {
var ba = r(Z, _, $), ca = [], da, ea; if (!ba) return [Z, $];
ea = s(ba.r, ba.da, aa); for (da = 0; da <= ea; da++) { var fa = ba.a0 + ba.da * da / ea; ca.push([ba.c[0] + ba.r * Math.cos(fa), ba.c[1] + ba.r * Math.sin(fa)]); }
ca[0] = Z; ca[ea] = $; return ca;
}
function u(Z, _) {
var $ = Z.length, aa = [], ba, ca; if ($ < 2) return Z.slice(); if ($ === 2) return [Z[0], Z[1]];
function da(ua) { if (_) return Z[((ua % $) + $) % $]; if (ua < 0) return [2 * Z[0][0] - Z[1][0], 2 * Z[0][1] - Z[1][1]]; if (ua >= $) return [2 * Z[$ - 1][0] - Z[$ - 2][0], 2 * Z[$ - 1][1] - Z[$ - 2][1]]; return Z[ua]; }
for (ba = 0; ba < (_ ? $ : $ - 1); ba++) {
var ea = da(ba - 1), fa = da(ba), ga = da(ba + 1), ha = da(ba + 2), ia = Math.pow(e(ea, fa), 0.5) || 1e-4, ja = ia + (Math.pow(e(fa, ga), 0.5) || 1e-4), ka = ja + (Math.pow(e(ga, ha), 0.5) || 1e-4), la = d(Math.ceil(e(fa, ga) / 0.05), 4, 18);
for (ca = 0; ca < la; ca++) {
var ma = ia + (ja - ia) * ca / la, na = [0, 0], oa;
for (oa = 0; oa < 2; oa++) {
var pa = (ia - ma) / ia * ea[oa] + ma / ia * fa[oa], qa = (ja - ma) / (ja - ia) * fa[oa] + (ma - ia) / (ja - ia) * ga[oa], ra = (ka - ma) / (ka - ja) * ga[oa] + (ma - ja) / (ka - ja) * ha[oa];
var sa = (ja - ma) / ja * pa + ma / ja * qa, ta = (ka - ma) / (ka - ia) * qa + (ma - ia) / (ka - ia) * ra; na[oa] = (ja - ma) / (ja - ia) * sa + (ma - ia) / (ja - ia) * ta;
}
aa.push(na);
}
}
if (!_) aa.push(Z[$ - 1]);
return aa;
}
function v(Z, _) {
if (Z.t === "r") { var $ = Z.a, aa = Z.b, ba = [[$[0], $[1]], [aa[0], $[1]], [aa[0], aa[1]], [$[0], aa[1]]]; return ba.map(function (Ba, Ca) { return { i: Ca, l: "L", pts: [Ba, ba[(Ca + 1) % 4]] }; }); }
if (Z.t === "c" || Z.t === "e") {
var ca = Z.t === "c" ? Z.r : Z.ru, da = Z.t === "c" ? Z.r : Z.ry, ea = b(Z.g, 0) * l / 180, fa = s(Math.max(ca, da), 2 * l, _), ga = [], ha; fa = Math.max(24, fa);
for (ha = 0; ha <= fa; ha++) { var ia = 2 * l * ha / fa, ja = ca * Math.cos(ia), ka = da * Math.sin(ia); ga.push([Z.c[0] + ja * Math.cos(ea) - ka * Math.sin(ea), Z.c[1] + ja * Math.sin(ea) + ka * Math.cos(ea)]); }
return [{ i: 0, l: "C", pts: ga }];
}
var la = Z.v, ma = la.length, na = [], oa;
if (la.every(function (Ba) { return Ba.l === "S"; })) {
var pa = la.map(function (Ba) { return Ba.p; }), qa = ma > 2 ? u(pa, true) : pa, ra = pa.map(function (Ba) { var Ca = 0, Da = 1e9; qa.forEach(function (Ea, Fa) { var Ga = e(Ea, Ba); if (Ga < Da) { Da = Ga; Ca = Fa; } }); return Ca; });
return la.map(function (Ba, Ca) { var Da = ra[Ca], Ea = Ca + 1 < ma ? ra[Ca + 1] : qa.length, Fa = qa.slice(Da, Ea); Fa.push(qa[Ea % qa.length]); return { i: Ca, l: "S", pts: Fa }; });
}
var sa = 0; for (oa = 0; oa < ma; oa++) if (la[(oa + ma - 1) % ma].l !== "S") { sa = oa; break; }
for (oa = 0; oa < ma;) {
var ta = (sa + oa) % ma, ua = la[ta], va = la[(ta + 1) % ma].p;
if (ua.l === "L") { na.push({ i: ta, l: "L", pts: [ua.p, va] }); oa++; continue; }
if (ua.l === "A") { na.push({ i: ta, l: "A", pts: t(ua.p, ua.m, va, _) }); oa++; continue; }
var wa = [ua.p], xa = [ta], ya = oa; while (ya < ma && la[(sa + ya) % ma].l === "S") { wa.push(la[(sa + ya + 1) % ma].p); ya++; if (ya < ma && la[(sa + ya) % ma].l === "S") xa.push((sa + ya) % ma); }
var za = u(wa, false), Aa = 0;
xa.forEach(function (Ba, Ca) { var Da = wa[Ca + 1], Ea = Aa + 1, Fa = Ea, Ga = 1e9; for (; Ea < za.length; Ea++) { var Ha = e(za[Ea], Da); if (Ha < Ga - 1e-12) { Ga = Ha; Fa = Ea; } if (Ha < 1e-9) break; } na.push({ i: Ba, l: "S", pts: za.slice(Aa, Fa + 1) }); Aa = Fa; });
oa = ya;
}
return na;
}
function w(Z, _) {
var $ = [];
v(Z, _).forEach(function (aa) { aa.pts.forEach(function (ba, ca) { if (ca === aa.pts.length - 1) return; var da = $[$.length - 1]; if (!da || e(da, ba) > 1e-6) $.push([ba[0], ba[1]]); }); });
if ($.length > 2 && e($[0], $[$.length - 1]) < 1e-6) $.pop();
return f($) < 0 ? $.reverse() : $;
}
function x(Z) {
var _ = Z.length, $, aa;
function ba(ga, ha, ia) { return (ha[0] - ga[0]) * (ia[1] - ga[1]) - (ha[1] - ga[1]) * (ia[0] - ga[0]); }
for ($ = 0; $ < _; $++) for (aa = $ + 2; aa < _; aa++) {
if ($ === 0 && aa === _ - 1) continue;
var ca = Z[$], da = Z[($ + 1) % _], ea = Z[aa], fa = Z[(aa + 1) % _];
if (Math.max(ca[0], da[0]) < Math.min(ea[0], fa[0]) || Math.max(ea[0], fa[0]) < Math.min(ca[0], da[0]) || Math.max(ca[1], da[1]) < Math.min(ea[1], fa[1]) || Math.max(ea[1], fa[1]) < Math.min(ca[1], da[1])) continue;
if (ba(ca, da, ea) * ba(ca, da, fa) < -1e-14 && ba(ea, fa, ca) * ba(ea, fa, da) < -1e-14) return true;
}
return false;
}
function y(Z) {
if (!Z || !o(Z)) return "A forma ficou sem tamanho. Desenhe com pelo menos 1 cm.";
var _ = w(Z); if (Z.t === "p" && x(_)) return "O contorno se cruza. Mova o ponto que passou por cima do outro lado.";
if (_.length < 3 || Math.abs(f(_)) < 1e-4) return "A forma ficou sem área. Marque pelo menos três pontos fora da mesma linha.";
return "";
}
function z(Z, _) {
var $ = typeof (Z && Z.forma) === "string" ? m(Z.forma) : (Z && Z.forma) || [], aa = [], ba = b(_.k, 1), ca = b(_.H, 1e9), da = b(Z && Z.de, 0), ea = Z && Z.ate != null && Z.ate !== "" ? b(Z.ate, null) : null;
if (!$) $ = [];
if (_.plano) return $.map(function (ja) { return { s: ja.s, p: w(ja).map(function (ka) { return [_.dx + ka[0], _.dy + (_.vira ? -ka[1] : ka[1])]; }) }; }).filter(function (ja) { return ja.p.length > 2; });
function fa(ja) {
var ka = (ja[0] - _.L / 2) * ba, la = ja[1];
if (ja[0] <= 0.002) ka = Math.min(ka, _.u0) - 1; else if (ja[0] >= _.L - 0.002) ka = Math.max(ka, _.u1) + 1;
if (la >= ca - 0.002) la = Math.max(la, ca) + 5; else if (la <= 0.002) la = Math.min(0, la) - 0.5;
return [ka, la + b(_.y0, 0)];
}
$.forEach(function (ja) { var ka = w(ja).map(fa); if (ka.length > 2) aa.push({ s: ja.s, p: ka }); });
if (da > 0.002 || (ea != null && ea < ca - 0.002)) {
var ga = _.u0 - 5, ha = _.u1 + 5, ia = b(_.y0, 0);
if (!aa.length) aa.push({ s: 1, p: [[ga, ia + (da > 0.002 ? da : -0.5)], [ha, ia + (da > 0.002 ? da : -0.5)], [ha, ia + (ea != null ? ea : 1e4)], [ga, ia + (ea != null ? ea : 1e4)]] });
else {
if (da > 0.002) aa.push({ s: -1, p: [[ga, ia - 50], [ha, ia - 50], [ha, ia + da], [ga, ia + da]] });
if (ea != null && ea < ca - 0.002) aa.push({ s: -1, p: [[ga, ia + ea], [ha, ia + ea], [ha, ia + 1e3], [ga, ia + 1e3]] });
}
}
return aa;
}
function A(Z, _, $) {
var aa = typeof (Z && Z.forma) === "string" ? m(Z.forma) : (Z && Z.forma) || [], ba; if (!aa) aa = [];
if (b(Z && Z.de, 0) > $ + 1e-9 || (Z && Z.ate != null && Z.ate !== "" && b(Z.ate, 1e9) < $ - 1e-9)) return false;
ba = !aa.length || aa[0].s < 0;
aa.forEach(function (ca) { if (C(w(ca), _, $)) ba = ca.s > 0; });
return ba;
}
function B(Z, _, $, aa) {
var ba = typeof (Z && Z.forma) === "string" ? m(Z.forma) : (Z && Z.forma) || [], ca = ($ - _) * 0.05, da = [_ + ca, (_ + $) / 2, $ - ca], ea = [-1, 0, aa, aa + 1], fa = [], ga, ha; if (!ba) ba = [];
ba.forEach(function (ia) { var ja = w(ia), ka = ja.length; da.forEach(function (la) { for (var ma = 0; ma < ka; ma++) { var na = ja[ma], oa = ja[(ma + 1) % ka]; if ((na[1] > la) !== (oa[1] > la)) ea.push(na[0] + (oa[0] - na[0]) * (la - na[1]) / (oa[1] - na[1])); } }); });
ea.sort(function (ia, ja) { return ia - ja; });
for (ga = 0; ga + 1 < ea.length; ga++) {
if (ea[ga + 1] - ea[ga] < 1e-6) continue; ha = d((ea[ga] + ea[ga + 1]) / 2, 0.001, aa - 0.001);
if (!da.some(function (ia) { return A(Z, ha, ia); })) continue;
if (fa.length && ea[ga] - fa[fa.length - 1][1] < 1e-6) fa[fa.length - 1][1] = ea[ga + 1]; else fa.push([ea[ga], ea[ga + 1]]);
}
return fa;
}
function C(Z, _, $) { var aa = false, ba, ca, da = Z.length; for (ba = 0, ca = da - 1; ba < da; ca = ba++) if ((Z[ba][1] > $) !== (Z[ca][1] > $) && _ < (Z[ca][0] - Z[ba][0]) * ($ - Z[ba][1]) / (Z[ca][1] - Z[ba][1]) + Z[ba][0]) aa = !aa; return aa; }
function D(Z, _, $) {
Z = g(Z); function aa(ba) { ba[0] = c(ba[0] + _); ba[1] = c(ba[1] + $); }
if (Z.t === "r") { aa(Z.a); aa(Z.b); } else if (Z.t === "p") Z.v.forEach(function (ba) { aa(ba.p); if (ba.m) aa(ba.m); }); else aa(Z.c);
return Z;
}
function E(Z, _) {
return (Z || []).map(function ($) {
$ = g($); function aa(ca) { ca[0] = c(_ - ca[0]); }
if ($.t === "r") { var ba = $.a[0]; $.a[0] = c(_ - $.b[0]); $.b[0] = c(_ - ba); } else if ($.t === "p") $.v.forEach(function (ca) { aa(ca.p); if (ca.m) aa(ca.m); }); else { aa($.c); if ($.t === "e") $.g = c(-b($.g, 0)); }
return $;
});
}
function F(Z, _) {
return (Z || []).map(function ($) {
$ = g($); function aa(ca) { ca[0] = c(_.ax + _.bx * ca[0]); ca[1] = c(_.ay + _.by * ca[1]); }
if ($.t === "r") {
aa($.a); aa($.b); var ba;
if (_.bx < 0) { ba = $.a[0]; $.a[0] = $.b[0]; $.b[0] = ba; } if (_.by < 0) { ba = $.a[1]; $.a[1] = $.b[1]; $.b[1] = ba; }
} else if ($.t === "p") $.v.forEach(function (ca) { aa(ca.p); if (ca.m) aa(ca.m); });
else {
aa($.c); if ($.t === "e" && _.bx * _.by < 0) $.g = c(-b($.g, 0));
if (Math.abs(Math.abs(_.bx) - 1) > 1e-9) $ = H($, Math.abs(_.bx));
}
return $;
});
}
function G(Z) { return { ax: -Z.ax / Z.bx, bx: 1 / Z.bx, ay: -Z.ay / Z.by, by: 1 / Z.by }; }
function H(Z, _) {
var $ = Z.t === "c" ? Z.r : Z.ru, aa = Z.t === "c" ? Z.r : Z.ry, ba = Z.t === "e" ? b(Z.g, 0) * Math.PI / 180 : 0, ca = Math.cos(ba), da = Math.sin(ba);
var ea = _ * _ * ($ * $ * ca * ca + aa * aa * da * da), fa = $ * $ * da * da + aa * aa * ca * ca, ga = _ * ca * da * ($ * $ - aa * aa), ha = (ea + fa) / 2, ia = Math.sqrt((ea - fa) * (ea - fa) / 4 + ga * ga), ja = Math.sqrt(ha + ia), ka = Math.sqrt(Math.max(0, ha - ia));
if (ia < 1e-4 * ha) return { s: Z.s, t: "c", c: Z.c, r: c((ja + ka) / 2) };
var la = Math.atan2(2 * ga, ea - fa) / 2 * 180 / Math.PI, ma = ((b(Z.g, 0) - la) % 180 + 180) % 180; if (ma > 45 && ma < 135) { var na = ja; ja = ka; ka = na; la += 90; }
la = ((la % 180) + 180) % 180; if (la > 90) la -= 180; return { s: Z.s, t: "e", c: Z.c, ru: c(ja), ry: c(ka), g: c(la) };
}
function I(Z, _, $) {
var aa = Z.length, ba = b($, 0.02); if (aa < 2) return null;
function ca(pa) {
var qa = _[2] - _[0], ra = _[3] - _[1];
if (pa[1] <= _[1] + ba) return d(pa[0] - _[0], 0, qa); if (pa[0] >= _[2] - ba) return qa + d(pa[1] - _[1], 0, ra);
if (pa[1] >= _[3] - ba) return qa + ra + d(_[2] - pa[0], 0, qa); if (pa[0] <= _[0] + ba) return 2 * qa + ra + d(_[3] - pa[1], 0, ra); return null;
}
var da = _[2] - _[0], ea = _[3] - _[1], fa = 2 * (da + ea), ga = ca(Z[0].p), ha = ca(Z[aa - 1].p); if (ga == null || ha == null) return null;
var ia = [[0, [_[0], _[1]]], [da, [_[2], _[1]]], [da + ea, [_[2], _[3]]], [2 * da + ea, [_[0], _[3]]]], ja = [];
function ka(pa, qa) { var ra = qa > pa + 1e-6 ? qa : qa + fa; return ia.concat(ia.map(function (sa) { return [sa[0] + fa, sa[1]]; })).filter(function (sa) { return sa[0] > pa + 1e-6 && sa[0] < ra - 1e-6; }).map(function (sa) { return { p: sa[1].slice(), l: "L" }; }); }
var la = Z.map(function (pa, qa) { var ra = { p: pa.p.slice(), l: qa < aa - 1 ? pa.l : "L" }; if (qa < aa - 1 && pa.m) ra.m = pa.m.slice(); return ra; });
var ma = []; for (var na = aa - 1; na >= 0; na--) { var oa = { p: Z[na].p.slice(), l: na ? Z[na - 1].l : "L" }; if (na && Z[na - 1].m) oa.m = Z[na - 1].m.slice(); ma.push(oa); }
[[la, ka(ha, ga)], [ma, ka(ga, ha)]].forEach(function (pa) { var qa = { s: 1, t: "p", v: pa[0].concat(pa[1]) }; if (o(qa) && Math.abs(f(w(qa))) > 1e-3) ja.push(qa); });
return ja.length === 2 ? ja : null;
}
function J(Z) {
if (Z.t === "r") {
var _ = Z.a, $ = Z.b, aa = (_[0] + $[0]) / 2, ba = (_[1] + $[1]) / 2;
return [{ id: "q0", tipo: "vertice", p: [_[0], _[1]] }, { id: "q1", tipo: "vertice", p: [$[0], _[1]] }, { id: "q2", tipo: "vertice", p: [$[0], $[1]] }, { id: "q3", tipo: "vertice", p: [_[0], $[1]] },
{ id: "l0", tipo: "lado", p: [aa, _[1]] }, { id: "l1", tipo: "lado", p: [$[0], ba] }, { id: "l2", tipo: "lado", p: [aa, $[1]] }, { id: "l3", tipo: "lado", p: [_[0], ba] }];
}
if (Z.t === "c") return [{ id: "c", tipo: "centro", p: Z.c.slice() }, { id: "r", tipo: "raio", p: [Z.c[0] + Z.r, Z.c[1]] }];
if (Z.t === "e") { var ca = b(Z.g, 0) * l / 180; return [{ id: "c", tipo: "centro", p: Z.c.slice() }, { id: "ru", tipo: "raio", p: [Z.c[0] + Z.ru * Math.cos(ca), Z.c[1] + Z.ru * Math.sin(ca)] }, { id: "ry", tipo: "raio", p: [Z.c[0] - Z.ry * Math.sin(ca), Z.c[1] + Z.ry * Math.cos(ca)] }]; }
var da = []; Z.v.forEach(function (ea, fa) { da.push({ id: "v" + fa, tipo: "vertice", p: ea.p.slice() }); }); Z.v.forEach(function (ea, fa) { if (ea.l === "A") da.push({ id: "m" + fa, tipo: "arco", p: ea.m.slice() }); });
return da;
}
function K(Z, _, $) {
Z = g(Z); $ = [c($[0]), c($[1])];
if (Z.t === "r") {
if (_ === "q0" || _ === "q3" || _ === "l3") Z.a[0] = $[0]; if (_ === "q1" || _ === "q2" || _ === "l1") Z.b[0] = $[0];
if (_ === "q0" || _ === "q1" || _ === "l0") Z.a[1] = $[1]; if (_ === "q2" || _ === "q3" || _ === "l2") Z.b[1] = $[1];
return Z;
}
if (_ === "c") { Z.c = $; return Z; }
if (Z.t === "c") { Z.r = c(Math.max(0.01, e(Z.c, $))); return Z; }
if (Z.t === "e") { var aa = Math.max(0.01, e(Z.c, $)), ba = Math.atan2($[1] - Z.c[1], $[0] - Z.c[0]) * 180 / l; if (_ === "ru") { Z.ru = c(aa); Z.g = c(ba); } else { Z.ry = c(aa); Z.g = c(ba - 90); } return Z; }
var ca = +_.slice(1);
if (_.charAt(0) === "m") { Z.v[ca].m = $; return Z; }
var da = Z.v.length, ea = $[0] - Z.v[ca].p[0], fa = $[1] - Z.v[ca].p[1]; Z.v[ca].p = $;
[ca, (ca + da - 1) % da].forEach(function (ga) { if (Z.v[ga].l === "A") Z.v[ga].m = [c(Z.v[ga].m[0] + ea / 2), c(Z.v[ga].m[1] + fa / 2)]; });
return Z;
}
function L(Z) {
if (Z.t !== "r") return g(Z);
var _ = Math.min(Z.a[0], Z.b[0]), $ = Math.max(Z.a[0], Z.b[0]), aa = Math.min(Z.a[1], Z.b[1]), ba = Math.max(Z.a[1], Z.b[1]);
return { s: Z.s, t: "p", v: [[_, aa], [$, aa], [$, ba], [_, ba]].map(function (ca) { return { p: ca, l: "L" }; }) };
}
function M(Z, _) { return Z.t !== "r" ? _ : [Z.a[1] < Z.b[1] ? 0 : 2, Z.a[0] < Z.b[0] ? 1 : 3, Z.a[1] < Z.b[1] ? 2 : 0, Z.a[0] < Z.b[0] ? 3 : 1][_]; }
function N(Z, _, $) {
if (Z.t === "c" || Z.t === "e") return Z;
_ = M(Z, _); Z = L(Z); var aa = Z.v[_], ba = Z.v[(_ + 1) % Z.v.length].p, ca = aa.p; if (!aa) return Z;
aa.l = $; delete aa.m;
if ($ === "A") { var da = f(w({ s: 1, t: "p", v: Z.v.map(function (ga) { return { p: ga.p, l: "L" }; }) })), ea = Z.v.map(function (ga) { return ga.p; }), fa = f(ea) >= 0 ? 1 : -1; if (!da) fa = 1; aa.m = [c((ca[0] + ba[0]) / 2 + fa * (ba[1] - ca[1]) * 0.2), c((ca[1] + ba[1]) / 2 - fa * (ba[0] - ca[0]) * 0.2)]; }
return Z;
}
function O(Z, _, $) {
if (Z.t === "c" || Z.t === "e") return Z;
_ = M(Z, _); Z = L(Z); var aa = Z.v[_], ba = { p: [c($[0]), c($[1])], l: aa.l === "A" ? "L" : aa.l }; if (aa.l === "A") { aa.l = "L"; delete aa.m; }
Z.v.splice(_ + 1, 0, ba); return Z;
}
function P(Z, _) { if (Z.t !== "p" || Z.v.length <= 3) return null; Z = g(Z); Z.v.splice(_, 1); return Z; }
function Q(Z) {
var _ = [Infinity, Infinity, -Infinity, -Infinity]; function $(da, ea) { _[0] = Math.min(_[0], da); _[1] = Math.min(_[1], ea); _[2] = Math.max(_[2], da); _[3] = Math.max(_[3], ea); }
if (Z.t === "c") return [Z.c[0] - Z.r, Z.c[1] - Z.r, Z.c[0] + Z.r, Z.c[1] + Z.r];
if (Z.t === "e") { var aa = b(Z.g, 0) * l / 180, ba = Math.sqrt(Math.pow(Z.ru * Math.cos(aa), 2) + Math.pow(Z.ry * Math.sin(aa), 2)), ca = Math.sqrt(Math.pow(Z.ru * Math.sin(aa), 2) + Math.pow(Z.ry * Math.cos(aa), 2)); return [Z.c[0] - ba, Z.c[1] - ca, Z.c[0] + ba, Z.c[1] + ca]; }
w(Z).forEach(function (da) { $(da[0], da[1]); });
if (Z.t === "p") Z.v.forEach(function (da, ea) {
var fa = da.l === "A" && da.m ? r(da.p, da.m, Z.v[(ea + 1) % Z.v.length].p) : null, ga, ha; if (!fa) return;
for (ga = -4; ga <= 4; ga++) { ha = (ga * l / 2 - fa.a0) / fa.da; if (ha > 0 && ha < 1) $(fa.c[0] + fa.r * Math.round(Math.cos(ga * l / 2)), fa.c[1] + fa.r * Math.round(Math.sin(ga * l / 2))); }
});
return _;
}
function R(Z) {
var _ = Q(Z), $ = { esq: c(_[0]), base: c(_[1]), larg: c(_[2] - _[0]), alt: c(_[3] - _[1]), topo: c(_[3]), area: Math.abs(f(w(Z))) };
if (Z.t === "c") $.raio = Z.r; return $;
}
function S(Z, _, $) {
var aa = b($, NaN), ba = Q(Z); if (!isFinite(aa)) return null;
if (_ === "esq") return D(Z, aa - ba[0], 0);
if (_ === "base") return D(Z, 0, aa - ba[1]);
if (_ === "raio") { if (Z.t !== "c" || !(aa > 0.009)) return null; Z = g(Z); Z.r = c(aa); return Z; }
if (_ === "topo") { if (!(aa > ba[1] + 0.009)) return null; return T(Z, ba, 1, (aa - ba[1]) / (ba[3] - ba[1])); }
if (_ === "larg") { if (!(aa > 0.009)) return null; return T(Z, ba, aa / (ba[2] - ba[0]), Z.t === "c" ? aa / (ba[2] - ba[0]) : 1); }
if (_ === "alt") { if (!(aa > 0.009)) return null; return T(Z, ba, Z.t === "c" ? aa / (ba[3] - ba[1]) : 1, aa / (ba[3] - ba[1])); }
return null;
}
function T(Z, _, $, aa) {
Z = g(Z); function ba(da) { da[0] = c(_[0] + (da[0] - _[0]) * $); da[1] = c(_[1] + (da[1] - _[1]) * aa); }
if (Z.t === "r") { ba(Z.a); ba(Z.b); }
else if (Z.t === "p") Z.v.forEach(function (da) { ba(da.p); if (da.m) ba(da.m); });
else if (Z.t === "c") {
if (Math.abs($ - aa) < 1e-9) { ba(Z.c); Z.r = c(Z.r * $); } else { ba(Z.c); Z = { s: Z.s, t: "e", c: Z.c, ru: c(Z.r * $), ry: c(Z.r * aa), g: 0 }; }
} else { ba(Z.c); var ca = Math.abs(Math.sin(b(Z.g, 0) * l / 180)); Z.ru = c(Z.ru * ($ + (aa - $) * ca)); Z.ry = c(Z.ry * (aa + ($ - aa) * ca)); }
return Z;
}
function U(Z, _, $, aa, ba) {
if (Z === "arco-topo") { var ca = Math.min(aa / 2, ba * 0.9), da = $ + ba - ca; return { s: 1, t: "p", v: [{ p: [c(_), c($)], l: "L" }, { p: [c(_ + aa), c($)], l: "L" }, { p: [c(_ + aa), c(da)], l: "A", m: [c(_ + aa / 2), c($ + ba)] }, { p: [c(_), c(da)], l: "L" }] }; }
if (Z === "onda") { var ea = [{ p: [c(_), c($)], l: "L" }, { p: [c(_ + aa), c($)], l: "L" }], fa = 5, ga; for (ga = 0; ga <= fa; ga++) ea.push({ p: [c(_ + aa * (1 - ga / fa)), c($ + ba * (ga % 2 ? 1 : 0.72))], l: ga < fa ? "S" : "L" }); return { s: 1, t: "p", v: ea }; }
if (Z === "diagonal") return { s: 1, t: "p", v: [{ p: [c(_), c($)], l: "L" }, { p: [c(_ + aa), c($)], l: "L" }, { p: [c(_ + aa), c($ + ba)], l: "L" }] };
return { s: 1, t: "r", a: [c(_), c($)], b: [c(_ + aa), c($ + ba)] };
}
function V(Z, _, $) {
var aa, ba, ca = $, da = null, ea = { p: [Z[0], Z[1]], guias: [], rot: "" }; _ = _ || {};
(_.pontos || []).forEach(function (ja) { ba = e(Z, ja); if (ba < ca) { ca = ba; da = ja; } });
if (da) return { p: [da[0], da[1]], guias: [], rot: da[2] || "ponto", ponto: true };
function fa(ja, ka) { var la = null, ma = $ * 0.8; (ja || []).forEach(function (na) { var oa = Math.abs(na[0] - ka); if (oa < ma) { ma = oa; la = na; } }); return la; }
var ga = fa(_.us, Z[0]), ha = fa(_.ys, Z[1]), ia = b(_.passo, 0);
if (ga) { ea.p[0] = ga[0]; ea.guias.push({ e: "u", v: ga[0], rot: ga[1] || "" }); } else if (ia) ea.p[0] = Math.round((Z[0] - b(_.u0, 0)) / ia) * ia + b(_.u0, 0);
if (ha) { ea.p[1] = ha[0]; ea.guias.push({ e: "y", v: ha[0], rot: ha[1] || "" }); } else if (ia) ea.p[1] = Math.round((Z[1] - b(_.y0, 0)) / ia) * ia + b(_.y0, 0);
ea.p = [c(ea.p[0]), c(ea.p[1])]; ea.rot = ea.guias.map(function (ja) { return ja.rot; }).filter(Boolean).join(" · "); return ea;
}
function W(Z, _) { var $ = _[0] - Z[0], aa = _[1] - Z[1], ba = Math.abs($), ca = Math.abs(aa); if (ca < ba * 0.4142) return [_[0], Z[1]]; if (ba < ca * 0.4142) return [Z[0], _[1]]; var da = (ba + ca) / 2; return [c(Z[0] + ($ < 0 ? -da : da)), c(Z[1] + (aa < 0 ? -da : da))]; }
function X(Z, _, $) {
var aa, ba, ca, da = null, ea = $;
for (aa = Z.length - 1; aa >= 0; aa--) { var fa = v(Z[aa]); for (ba = 0; ba < fa.length; ba++) for (ca = 0; ca + 1 < fa[ba].pts.length; ca++) { var ga = fa[ba].pts[ca], ha = fa[ba].pts[ca + 1], ia = ha[0] - ga[0], ja = ha[1] - ga[1], ka = d(((_[0] - ga[0]) * ia + (_[1] - ga[1]) * ja) / (ia * ia + ja * ja || 1e-12), 0, 1), la = [ga[0] + ka * ia, ga[1] + ka * ja], ma = e(_, la); if (ma < ea) { ea = ma; da = { f: aa, lado: fa[ba].i, p: la }; } } }
if (da) return da;
for (aa = Z.length - 1; aa >= 0; aa--) if (C(w(Z[aa]), _[0], _[1])) return { f: aa, lado: null };
return null;
}
var Y = { ler: m, escrever: p, valida: q, existe: o, problema: y, contorno: w, lados: v, seCruza: x, arco3: r, pontosArco: t, pontosCurva: u,
limites: z, contem: A, faixas: B, dentroDe: C, deslocar: D, espelhar: E, levar: F, inverso: G, dividir: I, alcas: J, moverAlca: K, livre: L, trocarLado: N, inserirVertice: O, removerVertice: P,
caixa: Q, medidas: R, ajustar: S, pronta: U, encaixar: V, esquadro: W, sob: X, area: f, MAX_TXT: h, MAX_FORMAS: i };
if (typeof module !== "undefined" && module.exports) module.exports = Y;
a.BimDelimita = Y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
