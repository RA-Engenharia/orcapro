/*RA:5c9caadbf7bd5ac1b4741a0c7051e15e:8d856dffe1c489b3c3246b85b1918889*/
(function (a) {
"use strict";
var b = Math.PI * 2, c = Math.PI;
function d($, aa) { if (a[$]) return a[$]; if (typeof require === "function") { try { return require(aa); } catch (ba) { return null; } } return null; }
function e() { return d("HidPecaFoto", "./hidpecafoto.js"); }
function f() { return d("EleFotoDin", "./elefotodin.js"); }
function g() { return d("EleTerminais", "./eleterminais.js"); }
var h = { fase: "isolação vermelha", neutro: "isolação azul", terra: "isolação verde", retorno: "isolação preta" };
function i($) { return h[String($ || "").toLowerCase()] || h.fase; }
function j($) { return $ === 0 ? 32 : $ === 1 ? 16 : 8; }
function k($, aa) { aa.forEach(function (ba) { if (!($[ba] > 0)) throw new Error("cota " + ba + " fora do esperado (" + $[ba] + ")"); }); }
function l() {
var $ = {}, aa = [];
return { G: $, L: aa, m: function (ba, ca, da, ea) { if (!$[ba]) { $[ba] = e().Bruta(); $[ba].luz = true; aa.push([ba, ba, ca, da, ea]); } return $[ba]; } };
}
function m($, aa, ba, ca, da, ea) {
var fa = e(), ga = fa.chapa, ha = [], ia = [], ja = [], ka, la;
function ma(ra) { var sa = ga.area(ra) < 0 ? ra.slice().reverse() : ra, ta = [], ua; for (ua = 0; ua < sa.length; ua++) { ta.push(ha.length); ha.push(sa[ua]); } return ta; }
ia = ma(aa); (ba || []).forEach(function (ra) { ja.push(ma(ra)); });
var na = ga.triangular(ha, ia, ja);
fa.abrir($); var oa = $.v.length;
for (ka = 0; ka < ha.length; ka++) $.v.push(ea(ha[ka][0], ha[ka][1], ca));
var pa = $.v.length; for (ka = 0; ka < ha.length; ka++) $.v.push(ea(ha[ka][0], ha[ka][1], da));
na.forEach(function (ra) { fa.tri($, oa + ra[0], oa + ra[2], oa + ra[1]); fa.tri($, pa + ra[0], pa + ra[1], pa + ra[2]); });
function qa(ra, sa) { for (la = 0; la < ra.length; la++) { var ta = ra[la], ua = ra[(la + 1) % ra.length]; if (sa) { fa.tri($, oa + ta, pa + ua, oa + ua); fa.tri($, oa + ta, pa + ta, pa + ua); } else { fa.tri($, oa + ta, oa + ua, pa + ua); fa.tri($, oa + ta, pa + ua, pa + ta); } } }
qa(ia, false); ja.forEach(function (ra) { qa(ra, true); });
fa.fechar($);
}
function n($, aa, ba) { return [$, aa, ba]; }
function o($, aa, ba) { return [$, ba, aa]; }
function p($, aa, ba) { return [ba, aa, $]; }
function q($, aa, ba, ca, da, ea, fa) { m($, [[aa, ca], [ba, ca], [ba, da], [aa, da]], [], ea, fa, n); }
function r($, aa, ba, ca, da, ea) {
var fa = [], ga, ha = [[aa - da, ba + da, -90], [aa - da, ca - da, 0], [$ + da, ca - da, 90], [$ + da, ba + da, 180]];
ha.forEach(function (ia) { for (ga = 0; ga <= ea; ga++) { var ja = (ia[2] + 90 * ga / ea) * c / 180; fa.push([ia[0] + da * Math.cos(ja), ia[1] + da * Math.sin(ja)]); } });
return fa;
}
function s($, aa, ba, ca, da, ea) { var fa = [], ga; for (ga = 0; ga <= ea; ga++) { var ha = (ca + (da - ca) * ga / ea) * c / 180; fa.push([$ + ba * Math.cos(ha), aa + ba * Math.sin(ha)]); } return fa; }
function t($, aa, ba, ca, da) { e().torno($, aa, da, { volta: true, eixo: [1, 0, 0], c: [0, ba, ca || 0] }); }
function u($, aa, ba, ca, da, ea, fa) { e().torno($, [[aa, ca], [ba, ca]], fa, { eixo: [1, 0, 0], c: [0, da, ea || 0] }); }
function v($, aa, ba, ca, da, ea, fa, ga, ha, ia) {
var ja = i(aa), ka = Math.min(ba * 0.36, Math.sqrt(ca / c) * 1.15), la = j(ha);
t($.m("capa_" + (ia || aa), "Capa do cabo", ja), [[da, ka], [da + 0.25, ba / 2], [ea - 0.25, ba / 2], [ea, ka]], fa, ga, la);
u($.m("alma", "Alma do cabo (cobre)", "cobre"), da, ea, ka, fa, ga, la);
}
function w($, aa, ba) { var ca = String($).length; if (!ca) return aa; return Math.min(aa, ba / (ca * 4 / 6 + (ca - 1) * 0.32)); }
function x($, aa, ba, ca, da, ea, fa, ga) {
var ha = f(); if (!ha || !String(ba).length) return;
ha.texto($.m(aa, "Gravação", ga || "borracha preta", "plana"), ba, ca, da, ea, fa, { alinha: "centro", peso: 0.16 });
}
function y($, aa, ba, ca, da, ea, fa, ga, ha, ia, ja, ka) {
var la = f(); if (!la || !String(ba).length) return;
var ma = { v: [], f: [] }, na = $.m(aa, "Gravação", ja || "borracha preta", "plana"), oa = e();
la.texto(ma, ba, 0, 0, ga, function (sa, ta) { return [sa, ta, 0]; }, { alinha: "centro", peso: ka || 0.16 });
var pa = [], qa = Math.max(0.25, fa * 0.22);
function ra(sa, ta, ua, va) {
var wa = [Math.abs(sa[1] - ta[1]), Math.abs(ta[1] - ua[1]), Math.abs(ua[1] - sa[1])], xa = Math.max(wa[0], wa[1], wa[2]);
if (xa <= qa || va > 6) { pa.push([sa, ta, ua]); return; }
var ya = wa[0] === xa ? [sa, ta, ua] : wa[1] === xa ? [ta, ua, sa] : [ua, sa, ta], za = [(ya[0][0] + ya[1][0]) / 2, (ya[0][1] + ya[1][1]) / 2];
ra(ya[0], za, ya[2], va + 1); ra(za, ya[1], ya[2], va + 1);
}
ma.f.forEach(function (sa) { ra(ma.v[sa[0]], ma.v[sa[1]], ma.v[sa[2]], 0); });
(ia ? [0, 1] : [0]).forEach(function (sa) {
pa.forEach(function (ta) {
var ua = ta.map(function (va) {
var wa = sa ? c - ha * c / 180 - va[1] / fa : ha * c / 180 + va[1] / fa, xa = sa ? -va[0] : va[0];
na.v.push([ca + xa, da + fa * Math.sin(wa), ea + fa * Math.cos(wa), 0]); return na.v.length - 1;
});
oa.tri(na, ua[0], ua[1], ua[2]);
});
});
}
var z = 40;
function A($) { return Math.max(0.15, $ * 0.045); }
function B($, aa) {
k($, ["sec", "L", "tubo", "d", "D", "dc"]);
var ba = l(), ca = j(aa), da = $.L, ea = da - $.tubo, fa = -da / 2, ga = fa + ea, ha = $.D / 2, ia = $.d / 2, ja = ha, ka = A($.d), la = Math.max(0.28, $.D * 0.07);
if (!(ea > 1 && ha > ia)) throw new Error("luva fora do esperado");
var ma = ba.m("luva", "Luva isolante", "@"), na = ba.m("tubo", "Ponta de cobre estanhado", "cobre estanhado");
t(ma, [[fa, ha - la * 0.5], [fa + 0.45, ha], [fa + ea * 0.6, ha], [fa + ea * 0.66, ha * 0.97], [ga, ia + 0.3], [ga, ia - 0.02], [fa + ea * 0.62, Math.max(ia + 0.05, ha - la * 1.6)], [fa + 0.35, ha - la], [fa, ha - la * 0.8]], ja, 0, ca);
t(na, [[fa + ea * 0.55, ia - ka], [fa + ea * 0.55, ia], [da / 2 - 0.35, ia], [da / 2, ia - ka * 0.55], [da / 2 - 0.04, ia - ka]], ja, 0, ca);
if ($.cab > 0.5) {
var oa = Math.min($.dc, 2 * (ha - la) - 0.04), pa = Math.min(oa * 0.36, ia - ka - 0.03), qa = i($.cond);
t(ba.m("capa", "Capa do cabo", qa), [[fa - z, pa], [fa - z + 0.25, oa / 2], [fa + ea * 0.3, oa / 2], [fa + ea * 0.3 + 0.2, pa]], ja, 0, ca);
u(ba.m("alma", "Alma do cabo (cobre)", "cobre"), fa - z, da / 2 - 0.45, pa, ja, 0, ca);
}
return [ba.G, ba.L];
}
function C($, aa, ba, ca, da) { var ea = [], fa; for (fa = 0; fa < da; fa++) { var ga = b * fa / da, ha = Math.cos(ga), ia = Math.sin(ga); ea.push([$, aa + ba / 2 * (ia < 0 ? -1 : 1) * Math.pow(Math.abs(ia), 0.75), ca / 2 * (ha < 0 ? -1 : 1) * Math.pow(Math.abs(ha), 0.62)]); } return ea; }
function D($, aa, ba, ca) { var da = [], ea; for (ea = 0; ea < ca; ea++) { var fa = b * ea / ca; da.push([$, aa + ba * Math.sin(fa), ba * Math.cos(fa)]); } return da; }
function E($, aa) {
k($, ["sec", "L", "tubo", "d", "a", "b", "dc"]);
var ba = l(), ca = j(aa), da = $.L, ea = da - $.tubo, fa = -da / 2, ga = fa + ea, ha = $.a, ia = $.b, ja = $.d / 2, ka = ha / 2, la = A($.d), ma = Math.max(0.3, ha * 0.09);
if (!(ea > 1 && ia > ha && ha > $.d)) throw new Error("luva oval fora do esperado");
var na = ba.m("luva", "Luva isolante oval", "@"), oa = ba.m("tubo", "Ponta de cobre estanhado", "cobre estanhado"), pa = e();
pa.loft(na, [C(fa, ka, ha - 0.35, ia - 0.35, ca), C(fa + 0.4, ka, ha, ia, ca), C(fa + ea * 0.55, ka, ha, ia, ca), D(ga, ka, Math.min(ja + 0.35, ha / 2), ca),
D(ga, ka, ja - 0.02, ca), C(fa + ea * 0.55, ka, ha - 2 * ma, ia - 2 * ma, ca), C(fa, ka, ha - 2 * ma * 0.8, ia - 2 * ma * 0.8, ca)], { volta: true });
t(oa, [[fa + ea * 0.6, ja - la], [fa + ea * 0.6, ja], [da / 2 - 0.4, ja], [da / 2, ja - la * 0.55], [da / 2 - 0.04, ja - la]], ka, 0, ca);
if ($.cab > 0.5) {
var qa = Math.min($.dc, ha - 2 * ma - 0.04, (ia - 2 * ma) / 2 - 0.02), ra = Math.min(qa * 0.36, (ja - la) * 0.55), sa = i($.cond);
[-1, 1].forEach(function (ta) {
var ua = ta * qa / 2;
t(ba.m("capa", "Capas dos dois cabos", sa), [[fa - z, ra], [fa - z + 0.25, qa / 2], [fa + ea * 0.25, qa / 2], [fa + ea * 0.25 + 0.2, ra]], ka, ua, ca);
u(ba.m("alma", "Alma dos cabos (cobre)", "cobre"), fa - z, fa + ea * 0.6, ra, ka, ua, ca);
});
}
return [ba.G, ba.L];
}
function F($, aa) {
k($, ["L", "W", "F", "De", "Di"]);
if (!($.De > $.Di && $.W > $.F)) throw new Error("barril ou língua fora do esperado");
var ba = l(), ca = j(aa), da = $.L, ea = $.W, fa = $.De / 2, ga = -da / 2, ha = ga + da * 0.42, ia = ha + Math.max(1.4, da * 0.09), ja = $.De - $.Di, ka = da / 2 - ea / 2, la = e();
var ma = ba.m("corpo", "Terminal de cobre estanhado", "cobre estanhado");
t(ma, [[ga, fa], [ga + Math.max(0.6, $.De * 0.12), fa * 0.92], [ha, fa * 0.92], [ha, $.Di / 2], [ga + $.De * 0.3, $.Di / 2], [ga, $.Di / 2 + (fa - $.Di / 2) * 0.6]], fa, 0, ca);
function na(qa, ra) { var sa = [], ta; for (ta = 0; ta < ca; ta++) { var ua = b * ta / ca, va = Math.cos(ua), wa = Math.sin(ua), xa = 1 - 0.55 * ra; sa.push([qa, (1 - ra) * (fa + fa * 0.92 * wa) + ra * (ja / 2 + ja / 2 * (wa < 0 ? -1 : 1) * Math.pow(Math.abs(wa), 0.5)), ((1 - ra) * fa * 0.92 + ra * ea * 0.42) * (va < 0 ? -1 : 1) * Math.pow(Math.abs(va), xa)]); } return sa; }
la.loft(ma, [na(ha - 0.3, 0), na((ha + ia) / 2, 0.6), na(ia, 1)]);
var oa = Math.min(ia + ea * 0.18, ka - 0.1), pa = [[ia - 0.4, -ea * 0.42], [oa, -ea / 2]].concat(s(ka, 0, ea / 2, -90, 90, aa === 0 ? 16 : 8)).concat([[oa, ea / 2], [ia - 0.4, ea * 0.42]]);
m(ma, pa, aa === 2 ? [] : [e().chapa.circulo($.F / 2, ca).map(function (qa) { return [qa[0] + ka, qa[1]]; })], 0, ja, o);
return [ba.G, ba.L];
}
function G($, aa, ba, ca, da) {
var ea = ca / 2;
t($.m("luva", "Luva isolante", "@"), [[aa, ea - 0.25], [aa + 0.5, ea], [aa + ba * 0.28, ea * 0.9], [aa + ba - 1, ea * 0.86], [aa + ba, ea * 0.72], [aa + ba, ea * 0.6], [aa + 0.8, ea * 0.66], [aa, ea * 0.8]], ea, 0, da);
}
function H($, aa) {
k($, ["L", "W", "dp", "D", "th"]);
var ba = l(), ca = j(aa), da = $.L, ea = $.W, fa = -da / 2, ga = da / 2 - ea / 2, ha = ga - ea * 0.55, ia = Math.min(da * 0.5, ha - fa - 0.8), ja = $.D * 0.3, ka = $.D / 2;
if (!(ia > 2 && ea > $.dp)) throw new Error("medidas do olhal fora do esperado");
G(ba, fa, ia, $.D, ca);
var la = ba.m("metal", "Terminal de cobre estanhado", "cobre estanhado");
u(la, fa + ia * 0.5, ha + 0.6, ja, ka, 0, ca);
m(la, [[ha, -ja]].concat(s(ga, 0, ea / 2, -142, 142, aa === 0 ? 28 : 12)).concat([[ha, ja]]), [e().chapa.circulo($.dp / 2, ca).map(function (ma) { return [ma[0] + ga, ma[1]]; })], ka - $.th / 2, ka + $.th / 2, o);
return [ba.G, ba.L];
}
function I($, aa) {
k($, ["L", "W", "dp", "D", "th"]);
var ba = l(), ca = j(aa), da = $.L, ea = $.W, fa = -da / 2, ga = Math.min($.dp, ea * 0.62), ha = (ea - ga) / 2, ia = da / 2 - ea * 1.15, ja = Math.min(ia - 0.4, fa + da * 0.56), ka = ja - fa - 0.6, la = $.D * 0.3, ma = $.D / 2, na = aa === 0 ? 8 : 4;
var oa = Math.max(ia + 0.5 + ga / 2, da / 2 - ea * 0.8), pa = da / 2 - ha / 2;
if (!(ka > 2 && ga > 0.5 && pa > oa)) throw new Error("medidas da forquilha fora do esperado");
G(ba, fa, ka, $.D, ca);
var qa = ba.m("metal", "Terminal de cobre estanhado", "cobre estanhado");
u(qa, fa + ka * 0.5, ja + 0.6, la, ma, 0, ca);
var ra = [[ja, -la], [ia, -ea / 2]].concat(s(pa, -(ga / 2 + ha / 2), ha / 2, -90, 90, na)).concat([[oa, -ga / 2]]);
var sa, ta = []; for (sa = 1; sa < na * 2; sa++) { var ua = (-90 - 180 * sa / (na * 2)) * c / 180; ta.push([oa + ga / 2 * Math.cos(ua), ga / 2 * Math.sin(ua)]); }
ra = ra.concat(ta).concat([[oa, ga / 2]]).concat(s(pa, ga / 2 + ha / 2, ha / 2, -90, 90, na)).concat([[ia, ea / 2], [ja, la]]);
m(qa, ra, [], ma - $.th / 2, ma + $.th / 2, o);
return [ba.G, ba.L];
}
function J($, aa) {
k($, ["L", "X", "dp", "D"]);
var ba = l(), ca = j(aa), da = $.L, ea = -da / 2, fa = da - $.X, ga = $.dp / 2, ha = $.D / 2;
if (!(fa > 2 && $.D > $.dp)) throw new Error("medidas do pino fora do esperado");
G(ba, ea, fa, $.D, ca);
var ia = ba.m("metal", "Pino de cobre estanhado", "cobre estanhado");
u(ia, ea + fa * 0.5, ea + fa + Math.min(1.2, $.X * 0.12), $.D * 0.3, ha, 0, ca);
e().torno(ia, [[ea + fa * 0.6, ga], [da / 2 - ga * 0.9, ga], [da / 2, ga * 0.45]], ca, { eixo: [1, 0, 0], c: [0, ha, 0] });
return [ba.G, ba.L];
}
var K = 7, L = 14;
function M($, aa, ba) {
var ca = String($ == null ? "" : $).toUpperCase().replace(/\s+/g, ""), da = String(aa == null ? "" : aa).toUpperCase().replace(/\s+/g, ""), ea = g();
if (da) ca += (ca ? "-" : "") + da;
var fa = String(ba || "").toLowerCase().indexOf("cores") >= 0;
return ca.split("").map(function (ga) { var ha = ea.corDe(ga, fa); return { ch: ga, material: ha.material, letra: ha.letra }; });
}
function N($, aa, ba, ca) { if ((aa > 0 && $ < aa - 0.001) || (ba > 0 && $ > ba + 0.001)) throw new Error(ca + " de " + String(Math.round($ * 10) / 10).replace(".", ",") + " mm de diâmetro fora da faixa da ficha (" + String(aa).replace(".", ",") + " a " + String(ba).replace(".", ",") + " mm)"); }
function O($, aa) {
k($, ["dc", "D", "l", "sec"]);
N($.dc, $.dmin, $.dmax, "cabo");
var ba = M($.circ, $.fase, $.cores), ca = l(), da = j(aa);
if (ba.length > L) throw new Error("identificação com " + ba.length + " caracteres: cabem " + L + " anilhas na peça");
var ea = Math.max(1, ba.length) * $.l, fa = ea + 2 * K, ga = $.D / 2, ha = $.D / 2, ia = $.dc / 2;
v(ca, $.cond, $.dc, $.sec, -fa / 2, fa / 2, ga, 0, aa, "cabo");
ba.forEach(function (ja, ka) {
var la = -ea / 2 + ka * $.l, ma = la + $.l, na = ja.material.replace("anilha ", "");
t(ca.m("anilha_" + na, "Anilhas " + na + "s", ja.material), [[la + 0.12, ia], [la + 0.12, ha - 0.28], [la + 0.4, ha], [ma - 0.4, ha], [ma - 0.12, ha - 0.28], [ma - 0.12, ia]], ga, 0, da);
if (aa < 2) y(ca, ja.letra === "borracha preta" ? "numero_p" : "numero_b", ja.ch, (la + ma) / 2, ga, 0, ha + 0.06, Math.min(3.2, $.D * 0.65, ($.l - 0.7) * 1.2), 24, true, ja.letra, 0.14);
});
return [ca.G, ca.L];
}
function P($, aa, ba, ca, da) {
var ea = aa / 3, fa = ["neutro", "fase", "neutro", "terra", "retorno", "fase", "retorno"], ga = da === 0 ? 20 : da === 1 ? 12 : 8, ha = Math.max(0.5, ea * ea * 0.18);
v($, fa[0], ea, ha, -ba / 2, ba / 2, ca, 0, da === 2 ? 2 : 1, "neutro");
var ia; for (ia = 0; ia < 6; ia++) { var ja = b * ia / 6 + 0.26, ka = fa[ia + 1]; v($, ka, ea, ha, -ba / 2, ba / 2, ca + ea * Math.sin(ja), ea * Math.cos(ja), da === 0 ? 1 : da, ka); }
void ga;
}
function Q($, aa, ba, ca, da, ea, fa, ga, ha, ia, ja, ka) {
var la = $.m("cinta", "Abraçadeira de nylon", ka), ma = ia === 0 ? 64 : ia === 1 ? 32 : 16, na = aa / 2, oa = e();
oa.torno(la, [[-ba / 2, na], [-ba / 2, na + ca - 0.2], [-ba / 2 + 0.2, na + ca], [ba / 2 - 0.2, na + ca], [ba / 2, na + ca - 0.2], [ba / 2, na]], ma, { volta: true, eixo: [1, 0, 0], c: [0, ha, 0] });
var pa = ga * c / 180, qa = [Math.sin(pa), Math.cos(pa)], ra = [Math.cos(pa), -Math.sin(pa)];
function sa(Aa, Ba, Ca) { return [Ca, ha + ra[0] * Aa + qa[0] * Ba, ra[1] * Aa + qa[1] * Ba]; }
var ta = na - 0.05, ua = na + fa;
m(la, r(-ea / 2, ea / 2, ta, ua, Math.min(0.6, ea * 0.14), ia === 0 ? 3 : 1), [], -da / 2, da / 2, sa);
if (ia < 2) m($.m("janela", "Janela da trava", "borracha preta", "plana"), [[-ba / 2, ua - ca * 1.5], [ba / 2, ua - ca * 1.5], [ba / 2, ua - ca * 0.4], [-ba / 2, ua - ca * 0.4]].map(function (Aa) { return [Aa[1], Aa[0]]; }), [], ea / 2 + 0.02, ea / 2 + 0.04, function (Aa, Ba, Ca) { return sa(Ca, Aa, Ba); });
var va = ea / 2, wa = va + Math.max(0.6, ja), xa = na + fa * 0.55, ya = xa + ca * 0.85;
m(la, [[va - 0.2, xa], [wa - (ja > 6 ? 3 : 0.1), xa], [wa, xa + ca * 0.3], [wa, ya - ca * 0.3], [wa - (ja > 6 ? 3 : 0.1), ya], [va - 0.2, ya]], [], -ba / 2 * 0.98, ba / 2 * 0.98, sa);
if (ia === 0 && ja > 8) { var za; for (za = va + 2; za < wa - 6; za += 1.4) m(la, [[za, ya - 0.05], [za + 0.9, ya - 0.05], [za + 0.25, ya + ca * 0.28]], [], -ba * 0.32, ba * 0.32, sa); }
}
function R($, aa) {
k($, ["d", "w", "e", "k1", "k2", "k3", "comp"]);
N($.d, 1.5, $.dmax, "feixe");
var ba = l(), ca = $.d / 2 + $.e, da = $.comp - c * ($.d + $.e) - $.k2;
if (da < 0) throw new Error("o feixe de " + $.d + " mm não fecha com a cinta de " + $.comp + " mm");
Q(ba, $.d, $.w, $.e, $.k1, $.k2, $.k3, 52, ca, aa, $.cort > 0.5 ? 0.8 : da, String($.cor).toLowerCase() === "preta" ? "plástico preto" : "plástico branco");
P(ba, $.d, Math.max(24, $.d * 2, $.w * 5), ca, aa);
return [ba.G, ba.L];
}
function S($, aa) {
var ba = Math.round($.t), ca = l(), da = aa === 0 ? 40 : aa === 1 ? 24 : 12, ea = $.d, fa = String($.txt == null ? "" : $.txt).toUpperCase(), ga = String($.cor).toLowerCase();
var ha = ga === "amarela" ? "anilha amarela" : ga === "preta" ? "anilha preta" : "anilha branca", ia = ga === "preta" ? "isolação branca" : "borracha preta";
if (!(ea > 0)) throw new Error("diâmetro do cabo fora do esperado (" + ea + ")");
N(ea, $.dmin, $.dmax, ba === 4 ? "feixe" : "cabo");
if (ba === 0) {
k($, ["ct"]);
var ja = ea / 2 + 0.6, ka = ea / 2 + 0.02, la = Math.max(ja, 2.65), ma = $.ct, na = aa === 0 ? 24 : 12;
v(ca, $.cond, ea, $.sec, -ma / 2 - 8, ma / 2 + 8, la, 0, aa, "cabo");
m(ca.m("luva", "Luva transparente", "policarbonato transparente", "vidro"), s(0, la, ja, -142, 142, na).concat(s(0, la, ka, 142, -142, na)), [], -ma / 2, ma / 2, function (Ja, Ka, La) { return [La, Ka, Ja]; });
var oa = ja + 0.15;
m(ca.m("cartao", "Cartão impresso", ha), r(-ma / 2 + 0.6, ma / 2 - 0.6, la - 2.15, la + 2.15, 0.4, 2), [], oa - 0.25, oa, n);
q(ca.m("bolso", "Bolso do cartão", "policarbonato transparente", "vidro"), -ma / 2, ma / 2, la - 2.6, la + 2.6, oa + 0.12, oa + 0.45);
[-2.6, 2.15].forEach(function (Ja) { q(ca.m("aba", "Abas do bolso", "policarbonato transparente", "vidro"), -ma / 2, ma / 2, la + Ja, la + Ja + 0.45, ja - 0.35, oa + 0.12); });
if (aa < 2) x(ca, "texto", fa, 0, la, w(fa, 2.9, ma - 2.4), function (Ja, Ka) { return [Ja, Ka, oa + 0.04]; }, ia);
return [ca.G, ca.L];
}
if (ba === 1) {
k($, ["W", "H", "H2"]);
var pa = $.W, qa = ea / 2 + 0.16, ra = ea / 2 + 0.36, sa = Math.min(179, $.H / 2 / qa * 180 / c), ta = 12, ua = aa === 0 ? 36 : 16;
v(ca, $.cond, ea, $.sec, -pa / 2 - 8, pa / 2 + 8, ra, 0, aa, "cabo");
m(ca.m("branco", "Área impressa (branca)", "anilha branca"), s(0, ra, qa, ta - sa, ta + sa, ua).concat(s(0, ra, ea / 2 + 0.01, ta + sa, ta - sa, ua)), [], -pa / 2, pa / 2, function (Ja, Ka, La) { return [La, Ka, Ja]; });
t(ca.m("filme", "Cobertura transparente", "policarbonato transparente", "vidro"), [[-pa / 2, qa + 0.06], [-pa / 2, qa + 0.2], [pa / 2, qa + 0.2], [pa / 2, qa + 0.06]], ra, 0, da);
if (aa < 2) y(ca, "texto", fa, 0, ra, 0, qa + 0.03, w(fa, Math.min(5, $.H * 0.55, ea * 0.85), pa - 2), ta + 8, false);
return [ca.G, ca.L];
}
if (ba === 2) {
k($, ["W", "H", "wc"]);
var va = $.W, wa = $.H, xa = ea / 2 + 0.45;
v(ca, $.cond, ea, $.sec, -va / 2 - 8, va / 2 + 8, xa, 0, aa, "cabo");
t(ca.m("cauda", "Cauda enrolada no cabo", "anilha branca"), [[-$.wc / 2, ea / 2 + 0.01], [-$.wc / 2, ea / 2 + 0.4], [$.wc / 2, ea / 2 + 0.4], [$.wc / 2, ea / 2 + 0.01]], xa, 0, da);
var ya = xa + ea / 2;
m(ca.m("bandeira", "Bandeira (dois painéis colados)", "anilha branca"), r(-va / 2, va / 2, ya + 0.15, ya + wa, 1.2, aa === 0 ? 4 : 2), [], -0.18, 0.18, n);
q(ca.m("colo", "Cauda enrolada no cabo", "anilha branca"), -$.wc / 2, $.wc / 2, xa + ea / 2 - 0.1, ya + 0.5, -0.18, 0.18);
if (aa < 2) {
var za = w(fa, 6, va - 3), Aa = ya + wa * 0.55;
x(ca, "texto", fa, 0, Aa, za, function (Ja, Ka) { return [Ja, Ka, 0.21]; });
x(ca, "texto", fa, 0, Aa, za, function (Ja, Ka) { return [-Ja, Ka, -0.21]; });
}
return [ca.G, ca.L];
}
if (ba === 3) {
k($, ["ct"]);
var Ba = $.ct, Ca = ea / 2 + 0.22, Da = Ca;
v(ca, $.cond, ea, $.sec, -Ba / 2 - 8, Ba / 2 + 8, Da, 0, aa, "cabo");
t(ca.m("luva", "Luva termoencolhível impressa", ha), [[-Ba / 2, ea / 2 + 0.02], [-Ba / 2 + 0.15, Ca], [Ba / 2 - 0.15, Ca], [Ba / 2, ea / 2 + 0.02]], Da, 0, da);
if (aa < 2) y(ca, "texto", fa, 0, Da, 0, Ca + 0.03, w(fa, Math.min(4.5, ea * 0.9), Ba - 0.8), 22, false, ia);
return [ca.G, ca.L];
}
if (ba === 4) {
k($, ["W", "H", "wc"]);
var Ea = 1, Fa = ea / 2 + Ea, Ga = Math.max($.W + 16, ea * 2), Ha = ea / 2 + Ea, Ia = ga === "preta" ? "plástico preto" : "plástico branco";
Q(ca, ea, $.wc, Ea, $.wc * 1.8, $.wc * 1.7, $.wc * 1.45, 128, Fa, aa, 0.8, Ia);
P(ca, ea, Ga, Fa, aa);
m(ca.m("placa", "Placa de identificação", ga === "amarela" ? "anilha amarela" : Ia), r(-$.W / 2, $.W / 2, Fa - $.H / 2, Fa + $.H / 2, 1, aa === 0 ? 4 : 2), [], Ha - 0.35, Ha + 0.9, n);
if (aa < 2) x(ca, "texto", fa, 0, Fa, w(fa, $.H * 0.55, $.W - 2.5), function (Ja, Ka) { return [Ja, Ka, Ha + 0.93]; }, ia);
return [ca.G, ca.L];
}
throw new Error("tipo de etiqueta " + $.t + " não existe");
}
function T($) { var aa = []; String($ || "").split(";").forEach(function (ba) { var ca = ba.split("x"), da; if (ca.length === 2) for (da = 0; da < +ca[0]; da++) aa.push(+ca[1]); }); return aa; }
function U($, aa, ba, ca, da, ea, fa) {
var ga = e(), ha = $.m("parafusos", "Parafusos dos bornes", "latão borne"), ia = ea === "y" ? [0, 1, 0] : [0, 0, 1];
ga.torno(ha, [[-1.4, da], [-0.35, da], [0, da * 0.78]], fa === 0 ? 14 : 8, { eixo: ia, c: [aa, ba, ca] });
if (fa === 0) [[0.72, 0.15], [0.15, 0.72]].forEach(function (ja) { m($.m("fendas", "Fendas dos parafusos", "borracha preta", "plana"), [[-da * ja[0], -da * ja[1]], [da * ja[0], -da * ja[1]], [da * ja[0], da * ja[1]], [-da * ja[0], da * ja[1]]], [], 0.02, 0.04, ea === "y" ? function (ka, la, ma) { return [aa + ka, ba + ma, ca - la]; } : function (ka, la, ma) { return [aa + ka, ba + la, ca + ma]; }); });
}
function V($, aa, ba, ca, da, ea, fa) {
var ga = $.m("bocas", "Entradas dos cabos", "borracha preta"), ha = ea === "y" ? [0, 1, 0] : [0, 0, 1];
e().torno(ga, [[-0.3, da], [0.04, da]], fa === 0 ? 16 : 8, { eixo: ha, c: [aa, ba, ca] });
}
function W($, aa) {
k($, ["L", "A", "Pr", "polos"]);
var ba = l(), ca = $.L, da = $.A, ea = $.Pr, fa = Math.round($.polos), ga = $.m > 0.5, ha = ea * 0.44, ia = T($.furos), ja = T($.furosn), ka;
if (!ia.length) throw new Error("bloco sem a lista de bornes");
var la = da / 2, ma = Math.min(35, da - 8), na = 7.5, oa = 2.2;
m(ba.m("base", "Base", "plástico cinza din"), [[0, 0], [ha, 0], [ha, da], [0, da], [0, la + ma / 2], [na, la + ma / 2], [na, la - ma / 2], [0, la - ma / 2]], [], -ca / 2, ca / 2, p);
var pa = da / fa;
for (ka = 0; ka < fa; ka++) {
var qa = ga && fa > 1 && ka === 0, ra = qa && ja.length ? ja : ia, sa = da - ka * pa - (ka ? 0.35 : 0), ta = da - (ka + 1) * pa + (ka < fa - 1 ? 0.35 : 0), ua = (ta + sa) / 2;
var va = (fa === 4 && (ka === 0 || ka === 3) ? ea * 0.86 : ea) - 0.03;
var wa = qa ? "policarbonato azul translúcido" : ga ? "policarbonato transparente" : "policarbonato laranja translúcido";
var xa = (sa - ta) * 0.62, ya = va - 2.6, za = ca / 2 - oa - 1.2;
m(ba.m("barra", "Barramentos de latão", "latão borne"), [[-za, ua - xa / 2], [za, ua - xa / 2], [za, ua + xa / 2], [-za, ua + xa / 2]], [], ha - 0.2, ya, n);
var Aa = ra.reduce(function (Oa, Pa) { return Oa + Pa + 1.2; }, 0), Ba = 2 * za - 1, Ca = Aa > Ba ? 2 : 1, Da = Math.ceil(ra.length / Ca), Ea;
for (Ea = 0; Ea < Ca; Ea++) {
var Fa = ra.slice(Ea * Da, (Ea + 1) * Da), Ga = Fa.reduce(function (Oa, Pa) { return Oa + Pa + 1.2; }, 0), Ha = Math.min(1, Ba / Ga), Ia = (Ba - Ga * Ha) / Fa.length, Ja = -Ba / 2;
var Ka = Ca === 1 ? ua : ua + (Ea ? -1 : 1) * xa * 0.24;
Fa.forEach(function (Oa) {
var Pa = (Oa + 1.2) * Ha + Ia, Qa = Ja + Pa / 2, Ra = Math.min(Oa * 0.62, Pa * 0.46, xa / Ca * 0.42); Ja += Pa;
if (ga) { V(ba, Qa, Ka, ya, Math.min(Oa / 2, Ra), "z", aa); if (aa === 0) e().torno(ba.m("aro_" + (qa ? "n" : "f"), "Aros das entradas", wa, "vidro"), [[-0.3, Ra * 0.92], [0.02, Ra * 0.92], [0.02, Ra * 1.2], [-0.3, Ra * 1.2]], 16, { volta: true, eixo: [0, 0, 1], c: [Qa, Ka, va] }); U(ba, Qa, ua + xa / 2 + 1.3, (ha + ya) / 2, Math.min(Ra, (ya - ha) * 0.4), "y", aa === 0 ? 0 : 1); }
else { U(ba, Qa, Ka, ya + 1.35, Ra, "z", aa); if (Ea === 0) V(ba, Qa, ua + xa / 2, (ha + ya) / 2, Math.min(Oa / 2, (ya - ha) * 0.45), "y", aa); }
});
}
q(ba.m("capa_" + (qa ? "n" : "f"), qa ? "Tampa do neutro" : "Tampas", wa, "vidro"), -ca / 2 + oa, ca / 2 - oa, ta + 0.2, sa - 0.2, va - 0.7, va);
q(ba.m("aba_" + (qa ? "n" : "f"), "Abas das tampas", wa, "vidro"), -ca / 2 + oa, ca / 2 - oa, sa - 0.9, sa - 0.2, ha, va - 0.7);
[-1, 1].forEach(function (Oa) { var Pa = Oa < 0 ? -ca / 2 : ca / 2 - oa; m(ba.m("topos", "Laterais das tampas", "plástico branco din"), [[ha, ta + 0.1], [va - 1.6, ta + 0.1], [va, ta + 1.7], [va, sa - 1.7], [va - 1.6, sa - 0.1], [ha, sa - 0.1]], [], Pa, Pa + oa, p); });
if (aa === 0 && ka === (fa === 1 ? 0 : fa === 2 ? 0 : ga ? 0 : 1)) {
var La = va + 0.03, Ma = ga ? "borracha preta" : "isolação branca", Na = Math.min(4.2, pa * 0.22);
x(ba, "gravacao", $.marca, -ca * 0.18, ua + Na * 0.75, w($.marca, Na, ca * 0.44), function (Oa, Pa) { return [Oa, Pa, La]; }, Ma);
x(ba, "gravacao", $.cod, -ca * 0.18, ua - Na * 0.75, w($.cod, Na * 0.9, ca * 0.44), function (Oa, Pa) { return [Oa, Pa, La]; }, Ma);
x(ba, "gravacao", $.corr, ca * 0.24, ua, w($.corr, Na * 0.8, ca * 0.4), function (Oa, Pa) { return [Oa, Pa, La]; }, Ma);
}
}
return [ba.G, ba.L];
}
var X = { ele_term_tubular: B, ele_term_duplo: E, ele_term_olhal: F, ele_term_anel: H, ele_term_forquilha: I, ele_term_pino: J,
ele_anilha: O, ele_etiqueta: S, ele_abracadeira: R, ele_bloco_dist: W };
var Y = { ele_term_tubular: 2500, ele_term_duplo: 3200, ele_term_olhal: 2500, ele_term_anel: 2500, ele_term_forquilha: 2500, ele_term_pino: 1800,
ele_anilha: 22000, ele_etiqueta: 16000, ele_abracadeira: 9000, ele_bloco_dist: 16000 };
var Z = { ele_term_tubular: { cond: 1 }, ele_term_duplo: { cond: 1 }, ele_anilha: { circ: 1, fase: 1, cores: 1, cond: 1 }, ele_etiqueta: { txt: 1, cor: 1, cond: 1 }, ele_abracadeira: { cor: 1 }, ele_bloco_dist: { furos: 1, furosn: 1, marca: 1, cod: 1, corr: 1 } };
var _ = { VERSAO: 1, GERADORES: X, ORCAMENTO: Y, TEXTOS: Z, simbolos: M, lerFuros: T, CONDUTOR: h, CABO_MOSTRA: z, SOBRA: K };
a.EleFotoTerminal = _;
if (typeof module !== "undefined" && module.exports) module.exports = _;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
