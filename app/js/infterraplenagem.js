/*RA:db322839163f6ea037454f7f1c39ca27:7f705d7d9c6d74460c77f63b5a57cc24*/
(function (a) {
"use strict";
function b() { return a.BimTerreno || (typeof require === "function" ? require("./bimterreno.js") : null); }
function c(_) { return typeof _ === "number" && isFinite(_); }
function d(_, $) { if (_ == null || _ === "") return $; var aa = Number(_); return isFinite(aa) ? aa : $; }
function e(_) { return Array.isArray(_) ? _ : []; }
function f(_) { return Array.isArray(_) ? [Number(_[0]), Number(_[1])] : [Number(_.x), Number(_.z)]; }
function g(_, $) { return (Math.round(_ * Math.pow(10, $)) / Math.pow(10, $)).toFixed($).replace(".", ","); }
var h = { corteH: 1.0, aterroH: 1.5, passoLeque: 15, espacamento: 1, passoSecao: 10, fh: 1 };
var i = { incl: [0.1, 20], bAlturaH: [0.5, 50], bLargura: [0.1, 20], passoLeque: [1, 45], espacamento: [0.1, 10], fh: [0.3, 3], vegetal: [0, 2], passoSecao: [1, 500] };
var j = 1e-9;
function k(_) {
if (!_) _ = { ativo: false };
function $(da, ea, fa) { var ga = d(da, ea); return ga < fa[0] ? fa[0] : (ga > fa[1] ? fa[1] : ga); }
var aa = d(_.bAlturaH != null ? _.bAlturaH : (_.banqueta && _.banqueta.alturaH), 0), ba = d(_.bLargura != null ? _.bLargura : (_.banqueta && _.banqueta.largura), 0);
var ca = aa > 0 && ba > 0;
return { ativo: _.ativo !== false && _.ativo !== 0 && _.ativo !== "", corteH: $(_.corteH, h.corteH, i.incl), aterroH: $(_.aterroH, h.aterroH, i.incl),
bAlturaH: ca ? $(aa, 0, i.bAlturaH) : 0, bLargura: ca ? $(ba, 0, i.bLargura) : 0,
passoLeque: $(_.passoLeque, h.passoLeque, i.passoLeque), espacamento: $(_.espacamento, h.espacamento, i.espacamento) };
}
function l(_, $, aa) {
var ba = ($[0] - _[0]) * (aa[1] - _[1]) - (aa[0] - _[0]) * ($[1] - _[1]);
if (Math.abs(ba) < 1e-15) return null;
var ca = (($[2] - _[2]) * (aa[1] - _[1]) - (aa[2] - _[2]) * ($[1] - _[1])) / ba;
var da = ((aa[2] - _[2]) * ($[0] - _[0]) - ($[2] - _[2]) * (aa[0] - _[0])) / ba;
return { a: _[2] - ca * _[0] - da * _[1], b: ca, c: da };
}
function m(_, $, aa) { return (($[0] - _[0]) * (aa[1] - _[1]) - (aa[0] - _[0]) * ($[1] - _[1])) / 2; }
function n(_, $, aa) {
var ba = $[0] - _[0], ca = $[1] - _[1], da = $[2] - _[2], ea = aa[0] - _[0], fa = aa[1] - _[1], ga = aa[2] - _[2];
var ha = da * fa - ca * ga, ia = ca * ea - ba * fa, ja = ba * ga - da * ea;
return Math.sqrt(ha * ha + ia * ia + ja * ja) / 2;
}
function o(_, $, aa, ba) {
function ca(ha, ia, ja) { var ka = (ia[0] - ha[0]) * (ja[1] - ha[1]) - (ia[1] - ha[1]) * (ja[0] - ha[0]); return Math.abs(ka) < 1e-12 ? 0 : (ka > 0 ? 1 : -1); }
var da = ca(_, $, aa), ea = ca(_, $, ba), fa = ca(aa, ba, _), ga = ca(aa, ba, $);
return da !== ea && fa !== ga && da !== 0 && ea !== 0 && fa !== 0 && ga !== 0;
}
function p(_) {
var $ = _.length;
for (var aa = 0; aa < $; aa++) for (var ba = aa + 2; ba < $; ba++) {
if (aa === 0 && ba === $ - 1) continue;
if (o(_[aa], _[(aa + 1) % $], _[ba], _[(ba + 1) % $])) return false;
}
return true;
}
function q(_, $) {
var aa = [];
_.forEach(function (ba) { var ca = aa[aa.length - 1]; if (!ca || Math.abs(ca[0] - ba[0]) > $ || Math.abs(ca[1] - ba[1]) > $) aa.push(ba); });
while (aa.length > 1 && Math.abs(aa[0][0] - aa[aa.length - 1][0]) <= $ && Math.abs(aa[0][1] - aa[aa.length - 1][1]) <= $) aa.pop();
return aa;
}
function r(_, $, aa, ba) {
var ca = -1e-12;
return m($, aa, _) > ca && m(aa, ba, _) > ca && m(ba, $, _) > ca;
}
function s(_) {
var $ = _.length, aa = [], ba = [], ca;
for (ca = 0; ca < $; ca++) aa.push(ca);
var da = 0, ea = $ * $ + 50;
while (aa.length > 3 && da++ < ea) {
var fa = false;
for (var ga = 0; ga < aa.length; ga++) {
var ha = aa[(ga - 1 + aa.length) % aa.length], ia = aa[ga], ja = aa[(ga + 1) % aa.length];
var ka = _[ha], la = _[ia], ma = _[ja], na = m(ka, la, ma);
if (Math.abs(na) <= 1e-12) { aa.splice(ga, 1); fa = true; break; }
if (na < 0) continue;
var oa = false;
for (var pa = 0; pa < aa.length && !oa; pa++) {
var qa = aa[pa]; if (qa === ha || qa === ia || qa === ja) continue;
var ra = _[qa];
if ((ra[0] === ka[0] && ra[1] === ka[1]) || (ra[0] === la[0] && ra[1] === la[1]) || (ra[0] === ma[0] && ra[1] === ma[1])) continue;
if (r(ra, ka, la, ma)) oa = true;
}
if (oa) continue;
ba.push([ha, ia, ja]); aa.splice(ga, 1); fa = true; break;
}
if (!fa) return null;
}
if (aa.length === 3 && Math.abs(m(_[aa[0]], _[aa[1]], _[aa[2]])) > 1e-12) ba.push([aa[0], aa[1], aa[2]]);
return ba;
}
function t(_, $, aa, ba, ca) {
var da = _._g, ea = [], fa = {};
var ga = Math.floor((da.caixa[2] - da.x0) / da.cx) + 1, ha = Math.floor((da.caixa[3] - da.z0) / da.cz) + 1;
var ia = Math.max(0, Math.floor(($ - da.x0) / da.cx)), ja = Math.min(ga, Math.floor((ba - da.x0) / da.cx));
var ka = Math.max(0, Math.floor((aa - da.z0) / da.cz)), la = Math.min(ha, Math.floor((ca - da.z0) / da.cz));
for (var ma = ia; ma <= ja; ma++) for (var na = ka; na <= la; na++) {
var oa = da.g[ma + "|" + na]; if (!oa) continue;
for (var pa = 0; pa < oa.length; pa++) { var qa = oa[pa]; if (!fa[qa]) { fa[qa] = 1; ea.push(qa); } }
}
return ea;
}
function u(_, $) { var aa = _.T[$]; return [[_.P[aa[0]][0], _.P[aa[0]][1]], [_.P[aa[1]][0], _.P[aa[1]][1]], [_.P[aa[2]][0], _.P[aa[2]][1]]]; }
function v(_) { if (_ == null) return "fora"; return _ > j ? "corte" : (_ < -j ? "aterro" : "zero"); }
function w(_, $, aa, ba, ca, da, ea, fa) {
var ga = Math.sqrt((ba[0] - aa[0]) * (ba[0] - aa[0]) + (ba[1] - aa[1]) * (ba[1] - aa[1])), ha = Math.max(1, Math.ceil(ga / fa - 1e-9));
function ia(xa) { return [aa[0] + (ba[0] - aa[0]) * xa, aa[1] + (ba[1] - aa[1]) * xa]; }
function ja(xa) { var ya = ia(xa), za = $.cota(_, ya[0], ya[1]); return za == null ? null : za - ea; }
var ka = [{ f: 0, d: ca }], la;
for (la = 1; la < ha; la++) ka.push({ f: la / ha, d: ja(la / ha) });
ka.push({ f: 1, d: da });
var ma = [];
for (la = 1; la < ka.length; la++) {
var na = ka[la - 1], oa = ka[la];
if (na.d != null && oa.d != null && Math.abs(na.d) > j && Math.abs(oa.d) > j && na.d * oa.d < 0) {
var pa = na.f, qa = oa.f, ra = na.d;
for (var sa = 0; sa < 60 && qa - pa > 1e-12; sa++) {
var ta = (pa + qa) / 2, ua = ja(ta);
if (ua == null) break;
if (Math.abs(ua) <= j) { pa = qa = ta; break; }
if (ua * ra < 0) qa = ta; else { pa = ta; ra = ua; }
}
var va = (pa + qa) / 2, wa = ia(va);
ma.push({ x: wa[0], z: wa[1], d: 0 });
}
if (la < ka.length - 1) ma.push({ x: ia(oa.f)[0], z: ia(oa.f)[1], d: oa.d });
}
return ma;
}
function x(_, $) {
var aa = $.bAlturaH, ba = $.bLargura, ca = aa * _, da = ca + ba;
return {
run: ca, P: da,
drop: function (ea) {
if (!(aa > 0)) return ea / _;
var fa = Math.floor(ea / da + 1e-12), ga = ea - fa * da;
return fa * aa + Math.min(ga, ca) / _;
},
vertices: function (ea) {
var fa = []; if (!(aa > 0)) return fa;
for (var ga = 0; ga < 100000; ga++) {
var ha = ga * da + ca, ia = (ga + 1) * da;
if (ha >= ea - 1e-9) break; fa.push(ha);
if (ia >= ea - 1e-9) break; fa.push(ia);
}
return fa;
}
};
}
function y(_, $, aa, ba, ca, da, ea) {
var fa = { pts: [[aa.x, aa.z, ba]], tf: 0, drop: 0, saiu: false, semPe: false };
if (aa.tipo !== "corte" && aa.tipo !== "aterro") return fa;
var ga = aa.tipo === "corte" ? 1 : -1, ha = aa.tipo === "corte" ? ca.corteH : ca.aterroH, ia = ha / (aa.cosMeio || 1);
var ja = x(ia, ca);
function ka(Ea) { return ba + ga * ja.drop(Ea); }
function la(Ea) { var Fa = $.cota(_, aa.x + aa.dx * Ea, aa.z + aa.dz * Ea); return Fa == null ? null : ga * (Fa - ka(Ea)); }
var ma = Math.max(ca.espacamento / 2, 0.05), na = 0, oa = ga * aa.d, pa = 0, qa = 0, ra = null, sa;
while (qa++ < 200000) {
pa = na + ma; if (pa > da) { pa = da; }
sa = la(pa);
if (sa == null) {
var ta = na, ua = pa;
for (var va = 0; va < 60 && ua - ta > 1e-9; va++) { var wa = (ta + ua) / 2; if (la(wa) == null) ua = wa; else ta = wa; }
ra = ta; fa.saiu = true; break;
}
if (sa <= 0) {
var xa = na, ya = pa, za = oa, Aa = sa;
for (var Ba = 0; Ba < 60 && ya - xa > 1e-7; Ba++) { var Ca = (xa + ya) / 2, Da = la(Ca); if (Da == null) break; if (Da <= 0) { ya = Ca; Aa = Da; } else { xa = Ca; za = Da; } }
ra = za - Aa !== 0 ? xa + za / (za - Aa) * (ya - xa) : xa;
break;
}
na = pa; oa = sa;
if (pa >= da) { ra = pa; fa.semPe = true; break; }
}
if (ra == null) { ra = na; fa.semPe = true; }
if (ra < 0) ra = 0;
ja.vertices(ra).forEach(function (Ea) { fa.pts.push([aa.x + aa.dx * Ea, aa.z + aa.dz * Ea, ka(Ea)]); });
fa.pts.push([aa.x + aa.dx * ra, aa.z + aa.dz * ra, ka(ra)]);
fa.tf = ra; fa.drop = ja.drop(ra);
if (fa.saiu) ea.saiu++;
if (fa.semPe) ea.semPe++;
return fa;
}
function z(_, $, aa, ba, ca, da) {
var ea = aa.length, fa = [], ga = [], ha, ia = [], ja = [];
var ka = ca.passoLeque * Math.PI / 180;
for (ha = 0; ha < ea; ha++) { var la = aa[ha], ma = aa[(ha + 1) % ea], na = ma[0] - la[0], oa = ma[1] - la[1], pa = Math.sqrt(na * na + oa * oa); ga.push([oa / pa, -na / pa]); ja.push(pa); }
var qa = [];
for (ha = 0; ha < ea; ha++) { var ra = $.cota(_, aa[ha][0], aa[ha][1]); qa.push(ra == null ? null : ra - ba); }
function sa(Ia, Ja, Ka, La, Ma, Na) { var Oa = { x: Ia, z: Ja, dx: Ka, dz: La, d: Ma, tipo: v(Ma), cosMeio: 1 }; if (Na) for (var Pa in Na) Oa[Pa] = Na[Pa]; return Oa; }
for (ha = 0; ha < ea; ha++) {
var ta = (ha - 1 + ea) % ea, ua = ga[ta], va = ga[ha];
var wa = ua[0] * va[1] - ua[1] * va[0], xa = ua[0] * va[0] + ua[1] * va[1], ya = Math.atan2(wa, xa);
if (ya > 1e-9) {
var za = Math.max(1, Math.ceil(ya / ka - 1e-9));
for (var Aa = 0; Aa <= za; Aa++) {
var Ba = ya * Aa / za, Ca = Math.cos(Ba), Da = Math.sin(Ba);
fa.push(sa(aa[ha][0], aa[ha][1], ua[0] * Ca - ua[1] * Da, ua[0] * Da + ua[1] * Ca, qa[ha], { leque: true }));
}
} else if (ya < -1e-9) {
var Ea = ua[0] + va[0], Fa = ua[1] + va[1], Ga = Math.sqrt(Ea * Ea + Fa * Fa);
ia[ha] = Math.tan(-ya / 2);
fa.push(sa(aa[ha][0], aa[ha][1], Ea / Ga, Fa / Ga, qa[ha], { cosMeio: Ga / 2, concavo: true }));
} else fa.push(sa(aa[ha][0], aa[ha][1], va[0], va[1], qa[ha]));
var Ha = w(_, $, aa[ha], aa[(ha + 1) % ea], qa[ha], qa[(ha + 1) % ea], ba, ca.espacamento);
Ha.forEach(function (Ia) { fa.push(sa(Ia.x, Ia.z, va[0], va[1], Ia.d, { ed: ha, s: Math.sqrt(Math.pow(Ia.x - aa[ha][0], 2) + Math.pow(Ia.z - aa[ha][1], 2)) })); });
}
fa.cv = ia; fa.elen = ja;
return fa;
}
function A(_) { var $ = []; for (var aa = 0; aa < _; aa++) $.push(_ > 1 ? aa / (_ - 1) : 0); return $; }
function B(_) {
var $ = [0], aa;
for (aa = 1; aa < _.length; aa++) { var ba = _[aa - 1], ca = _[aa]; $.push($[aa - 1] + Math.sqrt(Math.pow(ca[0] - ba[0], 2) + Math.pow(ca[1] - ba[1], 2) + Math.pow(ca[2] - ba[2], 2))); }
var da = $[$.length - 1], ea = [];
for (aa = 0; aa < $.length; aa++) ea.push(da > 0 ? $[aa] / da : 0);
return ea;
}
function C(_, $, aa) {
if (_.length === 1) return _[0];
for (var ba = 0; ba + 1 < _.length; ba++) {
if (aa <= $[ba + 1] + 1e-12) {
var ca = $[ba + 1] - $[ba], da = ca > 0 ? (aa - $[ba]) / ca : 0; if (da < 0) da = 0; if (da > 1) da = 1;
var ea = _[ba], fa = _[ba + 1];
return [ea[0] + (fa[0] - ea[0]) * da, ea[1] + (fa[1] - ea[1]) * da, ea[2] + (fa[2] - ea[2]) * da];
}
}
return _[_.length - 1];
}
function D(_, $) {
var aa, ba;
if (_.length === $.length) { aa = A(_.length); ba = aa; } else { aa = B(_); ba = B($); }
var ca = aa.concat(ba).sort(function (ka, la) { return ka - la; }), da = [];
ca.forEach(function (ka) { if (!da.length || ka - da[da.length - 1] > 1e-9) da.push(ka); });
var ea = [];
for (var fa = 0; fa + 1 < da.length; fa++) {
var ga = C(_, aa, da[fa]), ha = C(_, aa, da[fa + 1]), ia = C($, ba, da[fa]), ja = C($, ba, da[fa + 1]);
ea.push([ga, ia, ja]); ea.push([ga, ja, ha]);
}
return ea;
}
function E(_) { return m(_[0], _[1], _[2]) >= 0 ? _ : [_[0], _[2], _[1]]; }
function F(_, $, aa, ba, ca, da, ea) {
function fa(ka, la, ma) { var na = false, oa, pa; for (oa = 0, pa = ma.length - 1; oa < ma.length; pa = oa++) if (((ma[oa][1] > la) !== (ma[pa][1] > la)) && (ka < (ma[pa][0] - ma[oa][0]) * (la - ma[oa][1]) / (ma[pa][1] - ma[oa][1]) + ma[oa][0])) na = !na; return na; }
var ga;
for (ga = 0; ga < $.P.length; ga++) { var ha = $.P[ga]; if (fa(ha[0], ha[1], aa)) { if (ha[2] - ba > ca) ca = ha[2] - ba; if (ba - ha[2] > da) da = ba - ha[2]; } }
_.alturaMaxCorte = ca; _.alturaMaxAterro = da;
var ia = a.InfNbrSolo || (typeof require === "function" ? (function () { try { return require("./infnbrsolo.js"); } catch (ka) { return null; } })() : null);
if (ia) {
_.especAterro = ia.especAterro(_.aterro, da);
if (_.especAterro && _.especAterro.aviso) _.avisos.push("Aterro: " + _.especAterro.aviso);
var ja = ia.avisoCorte(ca, ea && ea.bAlturaH > 0); if (ja) _.avisos.push("Corte: " + ja);
}
}
function G(_, $) {
var aa = 0, ba = 0, ca = 0, da = _[0], ea = $(da);
for (var fa = 1; fa + 1 < _.length; fa++) {
var ga = _[fa], ha = _[fa + 1], ia = m(da, ga, ha); if (!(ia > 0)) continue;
var ja = $(ga), ka = $(ha), la = ea + ja + ka;
aa += ia / 3 * la;
ba += ia / 12 * (ea * da[0] + ja * ga[0] + ka * ha[0] + la * (da[0] + ga[0] + ha[0]));
ca += ia / 12 * (ea * da[1] + ja * ga[1] + ka * ha[1] + la * (da[1] + ga[1] + ha[1]));
}
return { v: aa, x: aa > 0 ? ba / aa : 0, z: aa > 0 ? ca / aa : 0 };
}
function H(_, $, aa, ba) {
var ca = ba && ba.coletar;
var da = { corte: 0, aterro: 0, areaCorte: 0, areaAterro: 0 };
aa.forEach(function (ea) {
var fa = E(ea), ga = [fa[0][0], fa[0][1]], ha = [fa[1][0], fa[1][1]], ia = [fa[2][0], fa[2][1]];
if (!(m(ga, ha, ia) > 1e-12)) return;
var ja = l(fa[0], fa[1], fa[2]); if (!ja) return;
var ka = Math.min(ga[0], ha[0], ia[0]), la = Math.max(ga[0], ha[0], ia[0]), ma = Math.min(ga[1], ha[1], ia[1]), na = Math.max(ga[1], ha[1], ia[1]);
var oa = t(_, ka, ma, la, na), pa = [ga, ha, ia];
for (var qa = 0; qa < oa.length; qa++) {
var ra = oa[qa], sa = u(_, ra), ta = $.cortarConvexo(pa, sa);
if (ta.length < 3) continue;
var ua = $.momentos(ta); if (!(ua.a > 1e-14)) continue;
var va = $.plano(_, ra);
var wa = function (Da) { return (va.a + va.b * Da[0] + va.c * Da[1]) - (ja.a + ja.b * Da[0] + ja.c * Da[1]); };
var xa = $.cortarSemiplano(ta, wa), ya = $.cortarSemiplano(ta, function (Da) { return -wa(Da); });
var za = xa.length >= 3 ? $.momentos(xa) : { a: 0 }, Aa = ya.length >= 3 ? $.momentos(ya) : { a: 0 };
if (za.a > 0) { da.corte += za.a * Math.max(0, wa([za.cx, za.cz])); da.areaCorte += za.a; if (ca) { var Ba = G(xa, wa); if (Ba.v > 1e-12) ca.push({ s: 1, v: Ba.v, x: Ba.x, z: Ba.z }); } }
if (Aa.a > 0) { da.aterro += Aa.a * Math.max(0, -wa([Aa.cx, Aa.cz])); da.areaAterro += Aa.a; if (ca) { var Ca = G(ya, function (Da) { return -wa(Da); }); if (Ca.v > 1e-12) ca.push({ s: -1, v: Ca.v, x: Ca.x, z: Ca.z }); } }
}
});
return da;
}
function I(_, $, aa, ba, ca) {
var da = [], ea = s(aa), fa = [];
if (ea) ea.forEach(function (ga) { fa.push([[aa[ga[0]][0], aa[ga[0]][1], ba], [aa[ga[1]][0], aa[ga[1]][1], ba], [aa[ga[2]][0], aa[ga[2]][1], ba]]); });
H(_, $, fa, { coletar: da });
if (ca && ca.length) H(_, $, ca, { coletar: da });
return da;
}
function J(_, $, aa) {
var ba = b(), ca = $ && $._m, da = 0; if (!ca) return 0;
ca.tris.forEach(function (ea) {
var fa = E(ea.t), ga = [fa[0][0], fa[0][1]], ha = [fa[1][0], fa[1][1]], ia = [fa[2][0], fa[2][1]];
if (!(m(ga, ha, ia) > 1e-12)) return;
var ja = l(fa[0], fa[1], fa[2]); if (!ja) return;
var ka = t(_, Math.min(ga[0], ha[0], ia[0]), Math.min(ga[1], ha[1], ia[1]), Math.max(ga[0], ha[0], ia[0]), Math.max(ga[1], ha[1], ia[1])), la = [ga, ha, ia];
for (var ma = 0; ma < ka.length; ma++) {
var na = ka[ma], oa = ba.cortarConvexo(la, u(_, na)); if (oa.length < 3) continue;
var pa = ba.plano(_, na);
var qa = function (xa) { return pa.a + pa.b * xa[0] + pa.c * xa[1]; }, ra = function (xa) { return ja.a + ja.b * xa[0] + ja.c * xa[1]; };
var sa = ba.cortarSemiplano(ba.cortarSemiplano(oa, function (xa) { return qa(xa) - ra(xa); }), function (xa) { return qa(xa) - aa; });
if (sa.length < 3) continue;
var ta = ba.cortarSemiplano(sa, function (xa) { return ra(xa) - aa; }), ua = ba.cortarSemiplano(sa, function (xa) { return aa - ra(xa); });
if (ta.length >= 3) { var va = ba.momentos(ta); if (va.a > 0) da += va.a * Math.max(0, qa([va.cx, va.cz]) - ra([va.cx, va.cz])); }
if (ua.length >= 3) { var wa = ba.momentos(ua); if (wa.a > 0) da += wa.a * Math.max(0, qa([wa.cx, wa.cz]) - aa); }
}
});
return da;
}
function K(_, $, aa, ba, ca) {
ca = ca || {};
var da = b(), ea = k(ba), fa = da.validarContorno(e($).map(function (Ka) { var La = f(Ka); return { x: La[0], z: La[1] }; }));
var ga = { ok: false, ativo: !!ea.ativo, talude: ea, avisos: [], pendencias: [] };
if (!fa.ok) { ga.avisos.push(fa.motivo); return ga; }
fa = fa.pts;
if (!_ || !_.ok) { ga.avisos.push("Sem terreno medido sob a plataforma."); return ga; }
var ha = da.corteAterro(_, fa, aa);
ga.plataforma = { corte: ha.corte, aterro: ha.aterro, areaCorte: ha.areaCorte, areaAterro: ha.areaAterro, areaFora: ha.areaFora };
var ia = { corte: 0, aterro: 0, areaCorte: 0, areaAterro: 0 };
if (!ea.ativo) {
ga.ok = true; ga.taludeVol = ia; ga.corte = ha.corte; ga.aterro = ha.aterro; ga.liquido = ha.corte - ha.aterro;
ga.areaTalude = 0; ga.areaLimpeza = Math.abs(da.areaSinal(fa)); ga.alturaMax = 0; ga.comprimentoCrista = L(fa); ga.comprimentoPe = 0; ga.pe = []; ga.simples = true;
F(ga, _, fa, aa, 0, 0, ea);
if (ca.pecas) ga.pecas = I(_, da, fa, aa, null);
return ga;
}
var ja = { saiu: 0, semPe: 0 }, ka = _._g.caixa, la = Math.sqrt(Math.pow(ka[2] - ka[0], 2) + Math.pow(ka[3] - ka[1], 2)) * 1.05 + 1;
var ma = z(_, da, fa, aa, ea, ja), na = ma.map(function (Ka) { return y(_, da, Ka, aa, ea, la, ja); }), oa = ma.filter(function (Ka) { return Ka.tipo === "fora"; }).length;
var pa = ma.cv, qa = ma.elen, ra = fa.length, sa = ma.map(function (Ka, La) {
if (Ka.ed == null || Ka.tipo === "zero" || Ka.tipo === "fora") return true;
var Ma = na[La].tf, Na = pa[Ka.ed], Oa = pa[(Ka.ed + 1) % ra];
if (Na && Ka.s < Ma * Na - 1e-9) return false;
if (Oa && (qa[Ka.ed] - Ka.s) < Ma * Oa - 1e-9) return false;
return true;
});
ma = ma.filter(function (Ka, La) { return sa[La]; }); na = na.filter(function (Ka, La) { return sa[La]; });
var ta = [], ua = ma.length, va;
for (va = 0; va < ua; va++) {
var wa = na[va].pts, xa = na[(va + 1) % ua].pts, ya = ma[va].tipo, za = ma[(va + 1) % ua].tipo;
D(wa, xa).forEach(function (Ka) { if (Math.abs(m(Ka[0], Ka[1], Ka[2])) > 1e-12) ta.push({ t: Ka, ra: ya, rb: za }); });
}
var Aa = H(_, da, ta.map(function (Ka) { return Ka.t; }));
ga.taludeVol = Aa;
ga.corte = ha.corte + Aa.corte; ga.aterro = ha.aterro + Aa.aterro; ga.liquido = ga.corte - ga.aterro;
var Ba = q(na.map(function (Ka) { var La = Ka.pts[Ka.pts.length - 1]; return [La[0], La[1]]; }), 1e-9);
ga.pe = Ba; ga.areaLimpeza = Math.abs(da.areaSinal(Ba));
ga.comprimentoCrista = L(fa); ga.comprimentoPe = L(Ba);
var Ca = 0; ta.forEach(function (Ka) { Ca += n(Ka.t[0], Ka.t[1], Ka.t[2]); });
ga.areaTalude = Ca;
var Da = 0; na.forEach(function (Ka) { if (Ka.drop > Da) Da = Ka.drop; }); ga.alturaMax = Da;
var Ea = 0, Fa = 0;
na.forEach(function (Ka, La) { var Ma = ma[La].tipo; if (Ma === "corte" && Ka.drop > Ea) Ea = Ka.drop; if (Ma === "aterro" && Ka.drop > Fa) Fa = Ka.drop; });
F(ga, _, fa, aa, Ea, Fa, ea);
ga.ok = true;
if (ja.saiu) ga.avisos.push("O talude sai do terreno medido em " + ja.saiu + " raio(s): o pé ficou na borda do terreno.");
if (ja.semPe) ga.avisos.push("O talude não encontra o terreno em " + ja.semPe + " raio(s) (limite do terreno).");
if (oa) ga.avisos.push("Parte do contorno está fora do terreno medido: sem talude ali.");
if (ha.areaFora > 1e-6) ga.avisos.push("Parte da plataforma está fora do terreno medido: " + g(ha.areaFora, 2) + " m².");
ga.pendencias.push("Estabilidade dos taludes não verificada (altura máxima " + g(Da, 2) + " m) — verificar com a geotecnia");
ga.pendencias.push("Inclinações iniciais (corte " + g(ea.corteH, 2) + " H:V, aterro " + g(ea.aterroH, 2) + " H:V) são valor inicial usual de projeto — confirmar com a geotecnia");
var Ga = ca.fh != null && Number(ca.fh) > 0 ? Number(ca.fh) : null;
ga.fh = Ga || h.fh;
if (!Ga) ga.pendencias.push("Fh não informado — informe com fonte (ensaio ou referência)");
var Ha = d(ca.espessuraVegetal, 0);
ga.vegetal = Ha > 0 ? { espessura: Ha, area: ga.areaLimpeza, volume: ga.areaLimpeza * Ha } : null;
if (ca.pecas) ga.pecas = I(_, da, fa, aa, ta.map(function (Ka) { return Ka.t; }));
if (ca.leve) return ga;
ga.simples = p(Ba) && Ba.length >= 3;
if (!ga.simples) ga.avisos.push("Os taludes se cruzam — revise o contorno");
var Ia = s(fa), Ja = [];
if (Ia) Ia.forEach(function (Ka) { Ja.push([[fa[Ka[0]][0], fa[Ka[0]][1], aa], [fa[Ka[1]][0], fa[Ka[1]][1], aa], [fa[Ka[2]][0], fa[Ka[2]][1], aa]]); });
Object.defineProperty(ga, "_m", { value: { P: fa, h: aa, rays: ma, feitos: na, tris: ta, platTris: Ja }, enumerable: false, configurable: true });
return ga;
}
function L(_) { var $ = 0, aa = _.length; for (var ba = 0; ba < aa; ba++) { var ca = _[ba], da = _[(ba + 1) % aa]; $ += Math.sqrt((da[0] - ca[0]) * (da[0] - ca[0]) + (da[1] - ca[1]) * (da[1] - ca[1])); } return $; }
function M(_) { return [_[0][0], _[0][2], _[0][1], _[1][0], _[1][2], _[1][1], _[2][0], _[2][2], _[2][1]]; }
function N(_, $) {
var aa = b(), ba = $ && $._m; if (!ba || !$.simples) return null;
var ca = aa.areaSinal($.pe) < 0 ? $.pe.slice().reverse() : $.pe, da = s(ca);
if (!da) return null;
var ea = da.map(function (pa) { return [ca[pa[0]], ca[pa[1]], ca[pa[2]]]; });
var fa = [Infinity, Infinity, -Infinity, -Infinity];
ca.forEach(function (pa) { if (pa[0] < fa[0]) fa[0] = pa[0]; if (pa[1] < fa[1]) fa[1] = pa[1]; if (pa[0] > fa[2]) fa[2] = pa[0]; if (pa[1] > fa[3]) fa[3] = pa[1]; });
var ga = t(_, fa[0], fa[1], fa[2], fa[3]), ha = { removidos: [], terreno: [], plataforma: [], talude: [] };
var ia = {}, ja = {}, ka = [];
var la = ea.map(function (pa) { return { E: pa, eb: P(pa) }; });
ga.forEach(function (pa) {
var qa = u(_, pa), ra = P(qa), sa = [];
for (var ta = 0; ta < la.length; ta++) { var ua = la[ta].eb; if (!(ra[2] < ua[0] || ra[0] > ua[2] || ra[3] < ua[1] || ra[1] > ua[3])) sa.push(la[ta].E); }
if (!sa.length) return;
var va = aa.plano(_, pa), wa = [qa];
sa.forEach(function (Aa) {
var Ba = P(Aa), Ca = [];
wa.forEach(function (Da) {
var Ea = P(Da);
if (Ea[2] < Ba[0] || Ea[0] > Ba[2] || Ea[3] < Ba[1] || Ea[1] > Ba[3]) { Ca.push(Da); return; }
Q(aa, Da, Aa).forEach(function (Fa) { Ca.push(Fa); });
});
wa = Ca;
});
if (wa.length === 1 && wa[0] === qa) return;
if (wa.length === 1) {
var xa = q(wa[0], 1e-10), ya = xa.length === 3 && xa.every(function (Aa) { return qa.some(function (Ba) { return Math.abs(Ba[0] - Aa[0]) < 1e-9 && Math.abs(Ba[1] - Aa[1]) < 1e-9; }); });
if (ya) return;
}
ha.removidos.push(pa); ja[pa] = 1;
var za = _.T[pa];
wa.forEach(function (Aa) {
var Ba = q(Aa, 1e-10); if (Ba.length < 3) return;
Ba.forEach(function (Ca) {
for (var Da = 0; Da < 3; Da++) {
var Ea = za[Da], Fa = za[(Da + 1) % 3], Ga = Math.min(Ea, Fa), Ha = Math.max(Ea, Fa), Ia = _.P[Ga], Ja = _.P[Ha];
var Ka = Ja[0] - Ia[0], La = Ja[1] - Ia[1], Ma = Ka * Ka + La * La, Na = ((Ca[0] - Ia[0]) * Ka + (Ca[1] - Ia[1]) * La) / Ma;
if (Na <= 1e-9 || Na >= 1 - 1e-9) continue;
if (Math.abs((Ca[0] - Ia[0]) * La - (Ca[1] - Ia[1]) * Ka) / Math.sqrt(Ma) > 1e-9) continue;
var Oa = Ga + "_" + Ha, Pa = ia[Oa] = ia[Oa] || [];
if (!Pa.some(function (Qa) { return Math.abs(Qa.u - Na) < 1e-9; })) Pa.push({ u: Na, x: Ca[0], z: Ca[1] });
}
});
ka.push({ Qd: Ba, pl: va, tv: za });
});
});
ka.forEach(function (pa) {
var qa = pa.Qd, ra = pa.pl, sa = pa.tv, ta = [], ua = false;
function va(Qa) { return [Qa[0], Qa[1], ra.a + ra.b * Qa[0] + ra.c * Qa[1]]; }
for (var wa = 0; wa < qa.length; wa++) {
var xa = qa[wa], ya = qa[(wa + 1) % qa.length], za = ya[0] - xa[0], Aa = ya[1] - xa[1], Ba = za * za + Aa * Aa, Ca = [];
ta.push(xa);
for (var Da = 0; Da < 3; Da++) {
var Ea = sa[Da], Fa = sa[(Da + 1) % 3], Ga = ia[Math.min(Ea, Fa) + "_" + Math.max(Ea, Fa)]; if (!Ga) continue;
Ga.forEach(function (Qa) {
var Ra = ((Qa.x - xa[0]) * za + (Qa.z - xa[1]) * Aa) / Ba;
if (Ra <= 1e-9 || Ra >= 1 - 1e-9) return;
if (Math.abs((Qa.x - xa[0]) * Aa - (Qa.z - xa[1]) * za) / Math.sqrt(Ba) > 1e-9) return;
if (!Ca.some(function (Sa) { return Math.abs(Sa.u - Ra) < 1e-9; })) Ca.push({ u: Ra, p: [Qa.x, Qa.z] });
});
}
Ca.sort(function (Qa, Ra) { return Qa.u - Ra.u; }).forEach(function (Qa) { ta.push(Qa.p); ua = true; });
}
if (!ua) {
for (var Ha = 1; Ha + 1 < qa.length; Ha++) {
var Ia = qa[0], Ja = qa[Ha], Ka = qa[Ha + 1]; if (Math.abs(m(Ia, Ja, Ka)) < 1e-12) continue;
ha.terreno.push(M([va(Ia), va(Ja), va(Ka)]));
}
return;
}
var La = 0, Ma = 0; qa.forEach(function (Qa) { La += Qa[0]; Ma += Qa[1]; }); La /= qa.length; Ma /= qa.length;
for (var Na = 0; Na < ta.length; Na++) {
var Oa = ta[Na], Pa = ta[(Na + 1) % ta.length]; if (Math.abs(m([La, Ma], Oa, Pa)) < 1e-14) continue;
ha.terreno.push(M([va([La, Ma]), va(Oa), va(Pa)]));
}
});
var ma = _._g, na = Math.max(ma.cx, ma.cz) * 2;
t(_, fa[0] - na, fa[1] - na, fa[2] + na, fa[3] + na).forEach(function (pa) {
if (ja[pa]) return;
var qa = _.T[pa], ra = [], sa = false, ta;
for (ta = 0; ta < 3; ta++) {
var ua = qa[ta], va = qa[(ta + 1) % 3], wa = Math.min(ua, va), xa = Math.max(ua, va), ya = ia[wa + "_" + xa], za = _.P[ua];
ra.push([za[0], za[1]]);
if (ya && ya.length) {
sa = true;
var Aa = ya.slice().sort(function (Ja, Ka) { return ua === wa ? Ja.u - Ka.u : Ka.u - Ja.u; });
Aa.forEach(function (Ja) { ra.push([Ja.x, Ja.z]); });
}
}
if (!sa) return;
var Ba = aa.plano(_, pa), Ca = 0, Da = 0; ra.forEach(function (Ja) { Ca += Ja[0]; Da += Ja[1]; }); Ca /= ra.length; Da /= ra.length;
var Ea = u(_, pa); Ca = (Ea[0][0] + Ea[1][0] + Ea[2][0]) / 3; Da = (Ea[0][1] + Ea[1][1] + Ea[2][1]) / 3;
function Fa(Ja) { return [Ja[0], Ja[1], Ba.a + Ba.b * Ja[0] + Ba.c * Ja[1]]; }
ha.removidos.push(pa);
for (var Ga = 0; Ga < ra.length; Ga++) { var Ha = ra[Ga], Ia = ra[(Ga + 1) % ra.length]; if (Math.abs(m([Ca, Da], Ha, Ia)) < 1e-14) continue; ha.terreno.push(M([Fa([Ca, Da]), Fa(Ha), Fa(Ia)])); }
});
ba.platTris.forEach(function (pa) { ha.plataforma.push(M(pa)); });
ba.tris.forEach(function (pa) {
var qa = pa.ra === "corte" || pa.rb === "corte" ? (pa.ra === "aterro" || pa.rb === "aterro" ? null : "corte") : "aterro";
if (qa == null) {
var ra = (pa.t[0][0] + pa.t[1][0] + pa.t[2][0]) / 3, sa = (pa.t[0][1] + pa.t[1][1] + pa.t[2][1]) / 3, ta = aa.cota(_, ra, sa), ua = l(pa.t[0], pa.t[1], pa.t[2]);
qa = ta != null && ua && ua.a + ua.b * ra + ua.c * sa < ta ? "corte" : "aterro";
}
ha.talude.push({ tri: M(pa.t), tipo: qa });
});
O(ha);
function oa(pa) { return [pa[0], pa[1], pa[2], pa[6], pa[7], pa[8], pa[3], pa[4], pa[5]]; }
ha.terreno = ha.terreno.map(oa); ha.plataforma = ha.plataforma.map(oa);
return ha;
}
function O(_) {
var $ = 2, aa = {}, ba = [_.terreno, _.plataforma, _.talude];
function ca(ga) { return Math.floor(ga / $); }
function da(ga, ha) { return (ga + 40000) * 80000 + (ha + 40000); }
function ea(ga) { ba.forEach(function (ha, ia) { ha.forEach(function (ja, ka) { ga(ia === 2 ? ja.tri : ja, ha, ka, ia); }); }); }
ea(function (ga) {
for (var ha = 0; ha < 3; ha++) {
var ia = ga[3 * ha], ja = ga[3 * ha + 2], ka = da(ca(ia), ca(ja)), la = aa[ka] || (aa[ka] = []), ma = false;
for (var na = 0; na < la.length; na++) if (Math.abs(la[na][0] - ia) < 1e-7 && Math.abs(la[na][2] - ja) < 1e-7) { ma = true; break; }
if (!ma) la.push([ia, ga[3 * ha + 1], ja]);
}
});
function fa(ga) {
var ha = [], ia = false;
for (var ja = 0; ja < 3; ja++) {
var ka = [ga[3 * ja], ga[3 * ja + 1], ga[3 * ja + 2]], la = [ga[3 * ((ja + 1) % 3)], ga[3 * ((ja + 1) % 3) + 1], ga[3 * ((ja + 1) % 3) + 2]];
var ma = la[0] - ka[0], na = la[2] - ka[2], oa = ma * ma + na * na, pa = Math.sqrt(oa), qa = [], ra = {};
ha.push(ka); if (oa < 1e-18) continue;
var sa = Math.max(1, Math.ceil(pa / $));
for (var ta = 0; ta <= sa; ta++) {
var ua = ka[0] + ma * ta / sa, va = ka[2] + na * ta / sa, wa = ca(ua), xa = ca(va);
for (var ya = -1; ya <= 1; ya++) for (var za = -1; za <= 1; za++) {
var Aa = da(wa + ya, xa + za); if (ra[Aa]) continue; ra[Aa] = 1;
var Ba = aa[Aa]; if (!Ba) continue;
for (var Ca = 0; Ca < Ba.length; Ca++) {
var Da = Ba[Ca], Ea = ((Da[0] - ka[0]) * ma + (Da[2] - ka[2]) * na) / oa; if (Ea <= 1e-7 || Ea >= 1 - 1e-7) continue;
if (Math.abs((Da[0] - ka[0]) * na - (Da[2] - ka[2]) * ma) > 1e-6 * pa) continue;
var Fa = false; for (var Ga = 0; Ga < qa.length; Ga++) if (Math.abs(qa[Ga].u - Ea) < 1e-7) { Fa = true; break; }
if (!Fa) qa.push({ u: Ea, w: Da });
}
}
}
qa.sort(function (Ha, Ia) { return Ha.u - Ia.u; }).forEach(function (Ha) { ha.push(Ha.w); ia = true; });
}
return ia ? ha : null;
}
ba.forEach(function (ga, ha) {
var ia = [];
ga.forEach(function (ja) {
var ka = ha === 2 ? ja.tri : ja, la = fa(ka);
if (!la) { ia.push(ja); return; }
var ma = (ka[0] + ka[3] + ka[6]) / 3, na = (ka[2] + ka[5] + ka[8]) / 3, oa = (ka[1] + ka[4] + ka[7]) / 3, pa = [ma, oa, na];
for (var qa = 0; qa < la.length; qa++) {
var ra = la[qa], sa = la[(qa + 1) % la.length];
if (Math.abs((ra[0] - ma) * (sa[2] - na) - (sa[0] - ma) * (ra[2] - na)) < 1e-12) continue;
var ta = [pa[0], pa[1], pa[2], ra[0], ra[1], ra[2], sa[0], sa[1], sa[2]];
ia.push(ha === 2 ? { tri: ta, tipo: ja.tipo } : ta);
}
});
ga.length = 0; ia.forEach(function (ja) { ga.push(ja); });
});
}
function P(_) { var $ = [Infinity, Infinity, -Infinity, -Infinity]; _.forEach(function (aa) { if (aa[0] < $[0]) $[0] = aa[0]; if (aa[1] < $[1]) $[1] = aa[1]; if (aa[0] > $[2]) $[2] = aa[0]; if (aa[1] > $[3]) $[3] = aa[1]; }); return $; }
function Q(_, $, aa) {
var ba = [], ca = $;
for (var da = 0; da < 3 && ca.length >= 3; da++) {
var ea = aa[da], fa = aa[(da + 1) % 3], ga = fa[0] - ea[0], ha = fa[1] - ea[1];
var ia = function (ka) { return ga * (ka[1] - ea[1]) - ha * (ka[0] - ea[0]); };
var ja = _.cortarSemiplano(ca, function (ka) { return -ia(ka); });
if (ja.length >= 3 && Math.abs(_.areaSinal(ja)) > 1e-12) ba.push(ja);
ca = _.cortarSemiplano(ca, ia);
}
return ba;
}
function R(_, $, aa, ba) {
ba = ba || {};
var ca = ba.fh != null && Number(ba.fh) > 0 ? Number(ba.fh) : 1;
var da = k(aa);
function ea(na) { var oa = K(_, $, na, da, { leve: true }); return oa.ok ? oa.corte - ca * oa.aterro : null; }
if (!_ || !_.ok) return { ok: false, h: null, motivo: "Sem terreno medido." };
var fa = _.zmin, ga = _.zmax, ha = ea(fa), ia = ea(ga);
if (ha == null || ia == null) return { ok: false, h: null, motivo: "Contorno inválido." };
if (Math.abs(ha) < 1e-9) return { ok: true, h: fa, f: ha, iter: 0 };
if (Math.abs(ia) < 1e-9) return { ok: true, h: ga, f: ia, iter: 0 };
if (ha * ia > 0) return { ok: false, h: null, motivo: "Não há cota de equilíbrio entre a menor e a maior cota do terreno (corte − Fh·aterro não muda de sinal)." };
var ja = 0, ka = fa, la = ha, ma = 0;
for (; ma < 100; ma++) {
ka = (fa * ia - ga * ha) / (ia - ha);
if (!(ka > Math.min(fa, ga) && ka < Math.max(fa, ga))) ka = (fa + ga) / 2;
la = ea(ka);
if (la == null) return { ok: false, h: null, motivo: "Contorno inválido." };
if (Math.abs(la) < (ba.tol || 1e-6) || Math.abs(ga - fa) < 1e-10) break;
if (la * ia > 0) { ga = ka; ia = la; if (ja === -1) ha /= 2; ja = -1; }
else { fa = ka; ha = la; if (ja === 1) ia /= 2; ja = 1; }
}
return { ok: true, h: ka, f: la, iter: ma };
}
function S(_) {
var $ = null, aa = _.length;
for (var ba = 0; ba < aa; ba++) {
var ca = _[ba], da = _[(ba + 1) % aa], ea = da[0] - ca[0], fa = da[1] - ca[1], ga = Math.sqrt(ea * ea + fa * fa); if (ga < 1e-9) continue;
var ha = ea / ga, ia = fa / ga, ja = -ia, ka = ha, la = Infinity, ma = -Infinity, na = Infinity, oa = -Infinity;
_.forEach(function (Ba) { var Ca = Ba[0] * ha + Ba[1] * ia, Da = Ba[0] * ja + Ba[1] * ka; if (Ca < la) la = Ca; if (Ca > ma) ma = Ca; if (Da < na) na = Da; if (Da > oa) oa = Da; });
var pa = (ma - la) * (oa - na);
if (!$ || pa < $.A - 1e-9) $ = { A: pa, ux: ha, uz: ia, s0: la, s1: ma, t0: na, t1: oa };
}
if (!$) return null;
var qa = -$.uz, ra = $.ux, sa = ($.s0 + $.s1) / 2, ta = ($.t0 + $.t1) / 2;
var ua = sa * $.ux + ta * qa, va = sa * $.uz + ta * ra, wa = $.s1 - $.s0, xa = $.t1 - $.t0, ya = $.ux, za = $.uz;
if (xa > wa) { ya = qa; za = ra; var Aa = wa; wa = xa; xa = Aa; }
return { x: ua, z: va, ux: ya, uz: za, comp: wa, larg: xa };
}
function T(_, $, aa, ba, ca, da, ea) {
var fa = ca, ga = da;
for (var ha = 0; ha < 3; ha++) {
var ia = ea[ha], ja = ea[(ha + 1) % 3], ka = ja[0] - ia[0], la = ja[1] - ia[1];
var ma = ka * ($ - ia[1]) - la * (_ - ia[0]), na = ka * ba - la * aa;
var oa = Math.sqrt(ka * ka + la * la) || 1, pa = 1e-11 * oa;
if (Math.abs(na) < 1e-14 * oa) { if (ma < -pa) return null; continue; }
var qa = -ma / na;
if (na > 0) { if (qa > fa) fa = qa; } else { if (qa < ga) ga = qa; }
if (fa > ga + 1e-12) return null;
}
return ga - fa >= -1e-12 ? [fa, Math.max(fa, ga)] : null;
}
function U(_) {
var $ = Infinity, aa = Infinity, ba = -Infinity, ca = -Infinity, da = [];
_.forEach(function (ja) {
var ka = E(ja), la = l(ka[0], ka[1], ka[2]); if (!la || !(m(ka[0], ka[1], ka[2]) > 1e-12)) return;
da.push({ t: ka, pl: la, b: P(ka) });
});
da.forEach(function (ja) { if (ja.b[0] < $) $ = ja.b[0]; if (ja.b[1] < aa) aa = ja.b[1]; if (ja.b[2] > ba) ba = ja.b[2]; if (ja.b[3] > ca) ca = ja.b[3]; });
var ea = Math.max(1, Math.round(Math.sqrt(da.length / 2))), fa = (ba - $) / ea || 1, ga = (ca - aa) / ea || 1, ha = {};
da.forEach(function (ja, ka) {
for (var la = Math.floor((ja.b[0] - $) / fa); la <= Math.floor((ja.b[2] - $) / fa); la++) for (var ma = Math.floor((ja.b[1] - aa) / ga); ma <= Math.floor((ja.b[3] - aa) / ga); ma++) { var na = la + "|" + ma; (ha[na] = ha[na] || []).push(ka); }
});
function ia(ja, ka, la, ma) {
var na = [], oa = {};
for (var pa = Math.floor((ja - $) / fa); pa <= Math.floor((la - $) / fa); pa++) for (var qa = Math.floor((ka - aa) / ga); qa <= Math.floor((ma - aa) / ga); qa++) {
var ra = ha[pa + "|" + qa]; if (!ra) continue;
ra.forEach(function (sa) { if (!oa[sa]) { oa[sa] = 1; na.push(sa); } });
}
return na;
}
return {
L: da,
alt: function (ja, ka) {
var la = ia(ja - 1e-7, ka - 1e-7, ja + 1e-7, ka + 1e-7);
for (var ma = 0; ma < la.length; ma++) {
var na = da[la[ma]], oa = na.t, pa = 1e-9;
if (m(oa[0], oa[1], [ja, ka]) >= -pa && m(oa[1], oa[2], [ja, ka]) >= -pa && m(oa[2], oa[0], [ja, ka]) >= -pa) return na.pl.a + na.pl.b * ja + na.pl.c * ka;
}
return null;
},
cel: ia
};
}
function V(_) { if (_ < -1e-9) return "-" + V(-_); var $ = Math.floor(_ / 20 + 1e-9), aa = _ - $ * 20; return $ + "+" + g(aa, 2); }
function W(_, $, aa, ba, ca) {
var da = [], ea = _.length;
for (var fa = 0; fa < ea; fa++) {
var ga = _[fa], ha = _[(fa + 1) % ea], ia = ha[0] - ga[0], ja = ha[1] - ga[1], ka = ba * ja - ca * ia;
var la = (ga[0] - $) * ca - (ga[1] - aa) * ba, ma = (ha[0] - $) * ca - (ha[1] - aa) * ba;
if (Math.abs(la) < 1e-10 && Math.abs(ma) < 1e-10) { da.push((ga[0] - $) * ba + (ga[1] - aa) * ca, (ha[0] - $) * ba + (ha[1] - aa) * ca); continue; }
if ((la > 1e-10 && ma > 1e-10) || (la < -1e-10 && ma < -1e-10)) continue;
if (Math.abs(ka) < 1e-14) continue;
var na = ((ga[0] - $) * ja - (ga[1] - aa) * ia) / ka;
da.push(na);
}
return da;
}
function X(_, $, aa) {
aa = aa || {};
var ba = b(), ca = $ && $._m; if (!ca) return { ok: false, motivo: "Sem talude calculado (ou resultado leve)." };
var da = ca.P, ea = ca.h, fa = d(aa.passoSecao, h.passoSecao); if (!(fa >= 1)) fa = h.passoSecao;
var ga = S(da);
if (aa.eixo && c(Number(aa.eixo.x)) && c(Number(aa.eixo.z)) && c(Number(aa.eixo.ang))) { var ha = Number(aa.eixo.ang) * Math.PI / 180; ga = { x: Number(aa.eixo.x), z: Number(aa.eixo.z), ux: Math.cos(ha), uz: Math.sin(ha) }; }
if (!ga) return { ok: false, motivo: "Contorno sem eixo." };
var ia = ga.ux, ja = ga.uz, ka = -ja, la = ia, ma = $.pe;
function na(Ea, Fa) { var Ga = Infinity, Ha = -Infinity; Ea.forEach(function (Ia) { var Ja = Fa(Ia); if (Ja < Ga) Ga = Ja; if (Ja > Ha) Ha = Ja; }); return [Ga, Ha]; }
var oa = function (Ea) { return (Ea[0] - ga.x) * ia + (Ea[1] - ga.z) * ja; };
var pa = na(da, oa), qa = na(ma.length ? ma : da, oa);
var ra = [qa[0]];
function sa(Ea) { if (Ea - ra[ra.length - 1] > 1e-6) ra.push(Ea); }
sa(pa[0]);
for (var ta = 1; pa[0] + ta * fa < pa[1] - 1e-6; ta++) sa(pa[0] + ta * fa);
sa(pa[1]); sa(qa[1]);
var ua = ca.platTris.concat(ca.tris.map(function (Ea) { return Ea.t; })), va = U(ua);
var wa = 0, xa = [], ya = null;
var za = 0, Aa = 0;
ra.forEach(function (Ea, Fa) {
var Ga = ga.x + Ea * ia, Ha = ga.z + Ea * ja;
var Ia = W(ma, Ga, Ha, ka, la), Ja = W(da, Ga, Ha, ka, la);
var Ka = { i: Fa, s: Ea, distancia: Ea - pa[0], estaca: V(Ea - pa[0]), areaCorte: 0, areaAterro: 0 };
if (!Ia.length) { xa.push(Ka); ya = Ka; return; }
var La = Math.min.apply(null, Ia), Ma = Math.max.apply(null, Ia);
var Na = [La, Ma];
var Oa = Math.min(Ga + ka * La, Ga + ka * Ma), Pa = Math.max(Ga + ka * La, Ga + ka * Ma), Qa = Math.min(Ha + la * La, Ha + la * Ma), Ra = Math.max(Ha + la * La, Ha + la * Ma);
t(_, Oa - 1e-6, Qa - 1e-6, Pa + 1e-6, Ra + 1e-6).forEach(function (db) { var eb = T(Ga, Ha, ka, la, La, Ma, u(_, db)); if (eb) { Na.push(eb[0], eb[1]); } });
va.cel(Oa - 1e-6, Qa - 1e-6, Pa + 1e-6, Ra + 1e-6).forEach(function (db) { var eb = T(Ga, Ha, ka, la, La, Ma, va.L[db].t); if (eb) { Na.push(eb[0], eb[1]); } });
Na.sort(function (db, eb) { return db - eb; });
var Sa = []; Na.forEach(function (db) { if (db >= La - 1e-9 && db <= Ma + 1e-9 && (!Sa.length || db - Sa[Sa.length - 1] > 1e-9)) Sa.push(db); });
function Ta(db) {
var eb = Ga + ka * db, fb = Ha + la * db, gb = ba.cota(_, eb, fb), hb = va.alt(eb, fb);
return gb == null || hb == null ? null : gb - hb;
}
var Ua = Sa.map(Ta);
Ka.perfil = Sa.map(function (db) { var eb = Ga + ka * db, fb = Ha + la * db; return [db, ba.cota(_, eb, fb), va.alt(eb, fb)]; }); Ka.ox = Ga; Ka.oz = Ha;
for (var Va = 0; Va + 1 < Sa.length; Va++) {
var Wa = Ua[Va], Xa = Ua[Va + 1], Ya = Sa[Va + 1] - Sa[Va];
if (Wa == null || Xa == null) { if (Ya > 1e-6) wa++; continue; }
if (Wa >= 0 && Xa >= 0) Ka.areaCorte += (Wa + Xa) / 2 * Ya;
else if (Wa <= 0 && Xa <= 0) Ka.areaAterro += -(Wa + Xa) / 2 * Ya;
else { var Za = Wa / (Wa - Xa) * Ya, _a = Math.abs(Wa) * Za / 2, $a = Math.abs(Xa) * (Ya - Za) / 2; if (Wa > 0) { Ka.areaCorte += _a; Ka.areaAterro += $a; } else { Ka.areaAterro += _a; Ka.areaCorte += $a; } }
}
var ab = ba.cota(_, Ga, Ha), bb = va.alt(Ga, Ha);
Ka.cotaTerrenoEixo = ab; Ka.cotaProjetoEixo = bb; Ka.cotaVermelha = ab != null && bb != null ? bb - ab : null;
if (Ja.length) { Ka.offCristaE = Math.min.apply(null, Ja); Ka.offCristaD = Math.max.apply(null, Ja); Ka.cotaCristaE = ea; Ka.cotaCristaD = ea; }
else { Ka.offCristaE = null; Ka.offCristaD = null; Ka.cotaCristaE = null; Ka.cotaCristaD = null; }
Ka.offPeE = La; Ka.offPeD = Ma;
Ka.cotaPeE = ba.cota(_, Ga + ka * La, Ha + la * La); Ka.cotaPeD = ba.cota(_, Ga + ka * Ma, Ha + la * Ma);
if (ya) {
var cb = Ea - ya.s;
Ka.volCorteMedias = (ya.areaCorte + Ka.areaCorte) / 2 * cb; Ka.volAterroMedias = (ya.areaAterro + Ka.areaAterro) / 2 * cb; Ka.intervalo = cb;
za += Ka.volCorteMedias; Aa += Ka.volAterroMedias;
}
xa.push(Ka); ya = Ka;
});
function Ba(Ea, Fa) { var Ga = Fa - Ea; return { medias: Ea, exato: Fa, diferenca: Ga, pct: Fa !== 0 ? Ga / Fa * 100 : 0 }; }
var Ca = Ba(za, $.corte), Da = Ba(Aa, $.aterro);
return { ok: true, eixo: { x: ga.x, z: ga.z, ux: ia, uz: ja, comprimento: ga.comp, largura: ga.larg }, passoSecao: fa, secoes: xa, falhas: wa,
corte: Ca, aterro: Da,
texto: "O método das médias das áreas, V = (A1 + A2)/2 · L, só é exato quando a área da seção varia linearmente entre duas seções. Os leques dos cantos (o talude em cordas), as pontas da plataforma e o relevo irregular entre duas seções não variam assim; por isso o volume exato (prismas sobre a triangulação) difere do das seções: corte " + g(Ca.diferenca, 3) + " m³ (" + g(Ca.pct, 2) + " %), aterro " + g(Da.diferenca, 3) + " m³ (" + g(Da.pct, 2) + " %). Vale o volume exato." };
}
function Y(_) {
function $(ba, ca) { return ba == null || !isFinite(ba) ? "" : (Math.round(ba * Math.pow(10, ca)) / Math.pow(10, ca)).toFixed(ca).replace(".", ","); }
var aa = [["Estaca", "Distancia (m)", "Area corte (m2)", "Area aterro (m2)", "Vol. corte medias (m3)", "Vol. aterro medias (m3)", "Cota terreno eixo", "Cota projeto eixo", "Cota vermelha", "Offset crista E", "Offset crista D", "Cota crista", "Offset pe E", "Offset pe D", "Cota pe E", "Cota pe D"].join(";")];
e(_ && _.secoes).forEach(function (ba) {
aa.push([ba.estaca, $(ba.distancia, 3), $(ba.areaCorte, 3), $(ba.areaAterro, 3), $(ba.volCorteMedias, 3), $(ba.volAterroMedias, 3), $(ba.cotaTerrenoEixo, 3), $(ba.cotaProjetoEixo, 3), $(ba.cotaVermelha, 3),
$(ba.offCristaE, 3), $(ba.offCristaD, 3), $(ba.cotaCristaE, 3), $(ba.offPeE, 3), $(ba.offPeD, 3), $(ba.cotaPeE, 3), $(ba.cotaPeD, 3)].join(";"));
});
if (_ && _.corte) { aa.push(""); aa.push(["Total corte: medias", $(_.corte.medias, 3), "exato", $(_.corte.exato, 3), "diferenca", $(_.corte.diferenca, 3), $(_.corte.pct, 2) + " %"].join(";")); aa.push(["Total aterro: medias", $(_.aterro.medias, 3), "exato", $(_.aterro.exato, 3), "diferenca", $(_.aterro.diferenca, 3), $(_.aterro.pct, 2) + " %"].join(";")); }
return aa.join("\r\n");
}
var Z = {
PADROES: h, LIMITES: i, normTalude: k, calcular: K, equilibrio: R, superficieFinal: N,
secoes: X, csvSecoes: Y, eixoPadrao: S, triangular: s, plano3: l, corteAcima: J, coletarPecas: I
};
a.InfTerraplenagem = Z;
if (typeof module !== "undefined" && module.exports) module.exports = Z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
