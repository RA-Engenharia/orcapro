/*RA:21ca7d95212138e6b432d9e39435dfc9:76f6b2c40b4413a320d7d6bd8f85af0a*/
(function (a) {
"use strict";
function b(V, W) { if (a[V]) return a[V]; if (typeof require === "function") { try { return require(W); } catch (X) {} } return null; }
function c() { return b("EleTabelas", "./eletabelas.js"); }
function d(V) { return b("EleRegras", "./eleregras.js").TRAJETO[V].valor; }
function e(V) { return Array.isArray(V) ? V : []; }
function f(V, W) { var X = Number(V); return V != null && V !== "" && isFinite(X) ? X : W; }
function g(V) { return Math.round(V * 10000) / 10000; }
function h(V, W) { var X = V[0] - W[0], Y = V[1] - W[1], Z = V[2] - W[2]; return Math.sqrt(X * X + Y * Y + Z * Z); }
function i(V, W) { var X = W[0], Y = [W[1][0] - X[0], W[1][1] - X[1], W[1][2] - X[2]], Z = Y[0] * Y[0] + Y[1] * Y[1] + Y[2] * Y[2], _ = Z > 1e-12 ? ((V[0] - X[0]) * Y[0] + (V[1] - X[1]) * Y[1] + (V[2] - X[2]) * Y[2]) / Z : 0; _ = Math.max(0, Math.min(1, _)); return h(V, [X[0] + Y[0] * _, X[1] + Y[1] * _, X[2] + Y[2] * _]); }
function j(V) { return V ? [f(V.x, 0), f(V.y, 0), f(V.z, 0)] : null; }
function k(V) { return { x: g(V[0]), y: g(V[1]), z: g(V[2]) }; }
var l = 0.03, m = 0.12, n = 0.04;
var o = { forro: 0.02, laje: 0.015, telhado: -0.02 };
function p(V) { return Array.isArray(V) ? [f(V[0], 0), f(V[1], 0)] : [f(V && V.x, 0), f(V && V.z, 0)]; }
function q(V, W) { var X = false; for (var Y = 0, Z = W.length - 1; Y < W.length; Z = Y++) { var _ = W[Y], $ = W[Z]; if ((_[1] > V[1]) !== ($[1] > V[1]) && V[0] < ($[0] - _[0]) * (V[1] - _[1]) / ($[1] - _[1] + 1e-15) + _[0]) X = !X; } return X; }
function r(V) { return !!(V && V.faseDemolida && V.faseDemolida !== "Nenhum"); }
var s = { ladoAberto: 0.60, alturaMin: 2.10, parteMin: 0.15, naParede: 0.25 };
function t(V) {
var W = {}, X = [], Y = e(V && V.ambientes).filter(function (_) { return _ && _.calc && _.calc.estado === "delimitado" && e(_.calc.contorno).length >= 3 && !r(_); });
e(V && V.caixas).forEach(function (_) { if (_ && _.tipo === "parede" && !r(_)) W[String(_.id)] = f(_.cy, 0) + f(_.altura, 0) / 2; });
function Z(_, $) { return Y.some(function (aa) { return aa !== $ && Math.abs(f(aa.calc.base, 0) - f($.calc.base, 0)) < 1.0 && q(_, aa.calc.contorno.map(p)); }); }
Y.forEach(function (_) {
var $ = f(_.calc.base, 0), aa = _.calc.contorno.map(p), ba = {}, ca = 0, da = false;
if (/aparente|sem forro/i.test(String(_.acabForro || ""))) return;
e(_.calc.lados).forEach(function (ga) {
var ha = ga && ga.fonte, ia = ha && ha.tipo, ja = f(ga && ga.comprimento, 0), ka = ia === "parede" ? W[String(ha.id)] : null;
if (ia === "pilar") return;
if (ka != null && ka >= $ + s.alturaMin) { var la = Math.round(ka * 100); ba[la] = (ba[la] || 0) + ja; ca += ja; return; }
if (ja < s.ladoAberto) return;
var ma = (f(ga.x1, 0) - f(ga.x0, 0)) / ja, na = (f(ga.z1, 0) - f(ga.z0, 0)) / ja, oa = [(f(ga.x0, 0) + f(ga.x1, 0)) / 2, (f(ga.z0, 0) + f(ga.z1, 0)) / 2], pa = ia === "parede" ? 0.30 : 0.15;
var qa = [oa[0] - na * pa, oa[1] + ma * pa]; if (q(qa, aa)) qa = [oa[0] + na * pa, oa[1] - ma * pa];
if (!Z(qa, _)) da = true;
});
if (da || !(ca > 0)) return;
var ea = Object.keys(ba).map(Number).sort(function (ga, ha) { return ga - ha; }), fa = ea.filter(function (ga) { return ba[ga] >= s.parteMin * ca; })[0] / 100;
if ((typeof _.deslocLimite === "number" && isFinite(_.deslocLimite)) || (_.limiteSuperior != null && _.limiteSuperior !== "" && String(_.limiteSuperior) !== String(_.nivelId == null ? "" : _.nivelId))) fa = f(_.calc.topo, fa);
if (fa > $ + 1.5) X.push({ id: String(_.id), nome: String(_.nome || _.id), base: $, P: aa, y: fa });
});
return X;
}
function u(V) {
var W = [];
function X(pa) { return e(pa).map(function (qa) { return e(qa && qa.contorno ? qa.contorno : (qa && qa.pts ? qa.pts : qa)).map(p); }).filter(function (qa) { return qa.length >= 3; }); }
var Y = {}; e(V && V.sancas).forEach(function (pa) { if (pa && pa.ok && e(pa.interno).length >= 3 && f(pa.profundidadeEf, 0) > 0.001) Y[String(pa.forro)] = pa; });
e(V && V.forros).forEach(function (pa) {
if (!pa || pa.ok === false || r(pa) || e(pa.contorno).length < 3 || !isFinite(Number(pa.cota))) return;
var qa = f(pa.inclinacao, 0) * Math.PI / 180, ra = f(pa.dirInclinacao, 0) * Math.PI / 180, sa = Math.cos(ra), ta = Math.sin(ra), ua = Math.tan(qa), va = f(pa.cota, 0), wa = f(pa.projMin, 0);
function xa(Ba, Ca) { return qa > 0 ? va + (Ba * sa + Ca * ta - wa) * ua : va; }
var ya = Y[String(pa.id)], za = ya ? ya.interno.map(p) : null, Aa = ya ? f(ya.profundidadeEf, 0) : 0;
W.push({ tipo: "forro", id: String(pa.id), P: za || pa.contorno.map(p), F: X(pa.furos), esp: f(pa.espessura, 0.0125), y: xa });
if (ya) W.push({ tipo: "forro", faixa: true, forro: String(pa.id), id: String(pa.id) + "#faixa", P: pa.contorno.map(p), F: X(pa.furos).concat([za]), esp: f(pa.espessura, 0.0125), y: function (Ba, Ca) { return xa(Ba, Ca) + Aa; } });
});
e(V && V.caixas).forEach(function (pa) {
if (!pa || pa.tipo !== "laje" || r(pa)) return;
var qa = f(pa.cy, 0) - f(pa.altura, 0) / 2, ra = e(pa.contorno).map(p);
if (ra.length < 3) {
var sa = Math.cos(f(pa.rotY, 0)), ta = Math.sin(f(pa.rotY, 0)), ua = f(pa.comprimento, 0) / 2, va = f(pa.espessura, 0) / 2;
ra = [[-ua, -va], [ua, -va], [ua, va], [-ua, va]].map(function (wa) { return [f(pa.cx, 0) + wa[0] * sa + wa[1] * ta, f(pa.cz, 0) - wa[0] * ta + wa[1] * sa]; });
}
W.push({ tipo: "laje", id: String(pa.id), P: ra, F: X(pa.furos), alt: f(pa.altura, 0.1), y: function () { return qa; } });
});
e(V && V.telhados).forEach(function (pa) {
if (!pa || pa.ok === false || r(pa)) return;
e(pa.aguasCalc).forEach(function (qa, ra) {
var sa = qa && qa.plano; if (!sa) return;
var ta = f(sa.a, 0), ua = f(sa.bx, 0), va = f(sa.bz, 0);
e(qa.pecas).forEach(function (wa) { var xa = e(wa && wa.pts).map(p); if (xa.length >= 3) W.push({ tipo: "telhado", id: String(pa.id) + "#" + ra, P: xa, F: [], y: function (ya, za) { return ta + ua * ya + va * za; } }); });
});
});
var Z = null;
function _() {
if (Z) return Z;
var pa = W.filter(function (qa) { return qa.tipo === "forro"; });
return (Z = t(V).filter(function (qa) {
var ra = qa.P, sa = Infinity, ta = -Infinity, ua = Infinity, va = -Infinity, wa = 0, xa = 0;
ra.forEach(function (Ba) { sa = Math.min(sa, Ba[0]); ta = Math.max(ta, Ba[0]); ua = Math.min(ua, Ba[1]); va = Math.max(va, Ba[1]); });
if (pa.length) for (var ya = 0; ya < 9; ya++) for (var za = 0; za < 9; za++) {
var Aa = [sa + (ta - sa) * (ya + 0.5) / 9, ua + (va - ua) * (za + 0.5) / 9]; if (!q(Aa, ra)) continue; wa++;
if (pa.some(function (Ba) { var Ca = Ba.y(Aa[0], Aa[1]); return Ca > qa.base + 1.5 && Ca < qa.y + 0.5 && q(Aa, Ba.P); })) xa++;
}
qa.S = { tipo: "ambiente", id: "amb:" + qa.id, P: ra, F: [], assumido: true, y: function () { return qa.y; } };
qa.caixa = [sa - s.naParede, ta + s.naParede, ua - s.naParede, va + s.naParede];
return !(xa > 0.05 * wa);
}));
}
function $(pa, qa) {
var ra = null, sa = s.naParede;
_().forEach(function (ta) {
if (!(ta.y > qa + 1.5) || pa[0] < ta.caixa[0] || pa[0] > ta.caixa[1] || pa[1] < ta.caixa[2] || pa[1] > ta.caixa[3]) return;
var ua = ga(pa, ta.P); if (ua <= sa && (!ra || ua < sa)) { ra = ta; sa = ua; }
});
if (ra && sa > 0 && e(V && V.ambientes).some(function (ta) { return ta && ta.calc && ta.calc.estado === "delimitado" && Math.abs(f(ta.calc.base, 0) - ra.base) < 1.0 && q(pa, e(ta.calc.contorno).map(p)); })) return null;
return ra;
}
function aa(pa, qa, ra, sa) {
var ta = ba(pa, qa, ra, sa);
if (ta && ta.tipo === "telhado") { var ua = $([pa, qa], f(ra, -1e9)); if (ua && ua.y < ta.y - 1e-9 && !(sa && !sa(ua.S))) return { y: ua.y, tipo: "ambiente", id: ua.S.id, esp: 0, S: ua.S }; }
return ta;
}
function ba(pa, qa, ra, sa) {
var ta = null, ua = [pa, qa], va = f(ra, -1e9);
W.forEach(function (wa) {
if ((sa && !sa(wa)) || !q(ua, wa.P) || wa.F.some(function (ya) { return q(ua, ya); })) return;
var xa = wa.y(pa, qa); if (!(xa > va + 1.5)) return;
if (!ta || xa < ta.y - 1e-9) ta = { y: xa, tipo: wa.tipo, id: wa.id, esp: wa.esp || 0, S: wa };
});
return ta;
}
var ca = {};
function da(pa, qa) {
if (!pa) return null;
var ra = String(pa.id) + "|" + Math.round(f(qa, 0) * 100); if (ra in ca) return ca[ra];
var sa = e(pa.pts).map(p), ta = {}, ua = {}, va = null;
if (sa.length >= 3) {
var wa = Infinity, xa = -Infinity, ya = Infinity, za = -Infinity; sa.forEach(function (Fa) { wa = Math.min(wa, Fa[0]); xa = Math.max(xa, Fa[0]); ya = Math.min(ya, Fa[1]); za = Math.max(za, Fa[1]); });
for (var Aa = 0; Aa < 9; Aa++) for (var Ba = 0; Ba < 9; Ba++) {
var Ca = wa + (xa - wa) * (Aa + 0.5) / 9, Da = ya + (za - ya) * (Ba + 0.5) / 9; if (!q([Ca, Da], sa)) continue;
var Ea = aa(Ca, Da, qa); if (!Ea) continue; ta[Ea.id] = (ta[Ea.id] || 0) + 1; ua[Ea.id] = Ea.S;
}
Object.keys(ta).forEach(function (Fa) { if (!va || ta[Fa] > ta[va]) va = Fa; });
}
return (ca[ra] = va ? ua[va] : null);
}
var ea = 0.5;
function fa(pa, qa, ra) { var sa = ra[0] - qa[0], ta = ra[1] - qa[1], ua = sa * sa + ta * ta, va = ua > 1e-12 ? ((pa[0] - qa[0]) * sa + (pa[1] - qa[1]) * ta) / ua : 0; va = Math.max(0, Math.min(1, va)); return Math.sqrt(Math.pow(qa[0] + sa * va - pa[0], 2) + Math.pow(qa[1] + ta * va - pa[1], 2)); }
function ga(pa, qa) { if (q(pa, qa)) return 0; var ra = Infinity; for (var sa = 0; sa < qa.length; sa++) ra = Math.min(ra, fa(pa, qa[sa], qa[(sa + 1) % qa.length])); return ra; }
function ha(pa) { if (!pa.faixaY) { var qa = pa.P.map(function (ra) { return pa.y(ra[0], ra[1]); }); pa.faixaY = [Math.min.apply(null, qa), Math.max.apply(null, qa)]; } return pa.faixaY; }
function ia(pa) {
if (!pa.limitada) { var qa = ha(pa); pa.limitada = { tipo: pa.tipo, id: pa.id, P: pa.P, F: pa.F, esp: pa.esp, y: function (ra, sa) { return Math.max(qa[0], Math.min(qa[1], pa.y(ra, sa))); } }; }
return pa.limitada;
}
function ja(pa, qa, ra) {
if (!pa || !(ga([qa, ra], pa.P) <= ea)) return null;
var sa = ha(pa), ta = pa.y(qa, ra); return ta >= sa[0] - 1e-9 && ta <= sa[1] + 1e-9 ? pa : ia(pa);
}
function ka(pa, qa, ra, sa) { var ta = aa(pa, qa, ra); if (ta || !sa) return ta; var ua = ja(da(sa, ra), pa, qa); return ua ? { y: ua.y(pa, qa), tipo: ua.tipo, id: ua.id, esp: ua.esp || 0, S: ua, estendido: true } : null; }
function la(pa, qa, ra, sa) { var ta = ka(pa, qa, ra, sa); return ta ? ma(ta.S, pa, qa) : null; }
function ma(pa, qa, ra) { var sa = pa.y(qa, ra); if (pa.P && pa.P.length >= 3) { var ta = ha(pa); sa = Math.max(ta[0], Math.min(ta[1], sa)); } return sa + (pa.tipo === "forro" ? (pa.esp || 0) + o.forro : (o[pa.tipo] || 0)); }
function na(pa, qa, ra, sa) { var ta = aa(pa, qa, ra, sa); return ta ? ma(ta.S, pa, qa) : null; }
function oa(pa, qa, ra, sa) {
sa = sa || {};
var ta = [], ua = 0, va = {};
function wa(yb, zb) {
if (sa.neutro && sa.neutro(yb, zb)) return null;
var Ab = aa(yb, zb, qa, sa.filtro); if (Ab) return Ab.S;
var Bb = sa.fallback ? sa.fallback(yb, zb) : null; if (!Bb) return null;
if (Bb.S) return Bb.S;
var Cb = "amb:" + Bb.id; if (!va[Cb]) { var Db = Bb.y; va[Cb] = { tipo: "ambiente", id: Cb, P: [], F: [], y: function () { return Db; } }; }
return va[Cb];
}
for (var xa = 0; xa + 1 < pa.length; xa++) {
var ya = pa[xa], za = pa[xa + 1], Aa = Math.sqrt(Math.pow(za[0] - ya[0], 2) + Math.pow(za[1] - ya[1], 2)), Ba = Math.max(1, Math.ceil(Aa / 0.05));
for (var Ca = (xa === 0 ? 0 : 1); Ca <= Ba; Ca++) {
var Da = ya[0] + (za[0] - ya[0]) * Ca / Ba, Ea = ya[1] + (za[1] - ya[1]) * Ca / Ba, Fa = { x: Da, z: Ea, d: ua + Aa * Ca / Ba, S: wa(Da, Ea), seg: xa }; if (Ca === Ba) Fa.vert = xa + 1; ta.push(Fa);
}
ua += Aa;
}
if (!ta.length) return { P: [], sup: [] };
var Ga = [];
ta.forEach(function (yb, zb) { var Ab = Ga[Ga.length - 1]; if (Ab && Ab.S === yb.S) Ab.j1 = zb; else Ga.push({ S: yb.S, j0: zb, j1: zb }); });
function Ha(yb) { return ta[yb.j1].d - ta[yb.j0].d; }
function Ia(yb, zb, Ab) { return yb.S ? ma(yb.S, zb, Ab) : null; }
var Ja = true;
while (Ja && Ga.length > 1) {
Ja = false;
for (var Ka = 0; Ka < Ga.length && !Ja; Ka++) {
var La = Ga[Ka], Ma = Ga[Ka - 1], Na = Ga[Ka + 1], Oa = Ka === 0 || Ka === Ga.length - 1, Pa = !(La.S && La.S.faixa) && Ha(La) < (Oa ? 0.20 : 0.30) - 1e-9;
var Qa = null;
if (!La.S) Qa = Ma && Ma.S ? Ma : (Na && Na.S ? Na : null);
else if (Pa) {
if (Ma && Na) { var Ra = ta[La.j0].x, Sa = ta[La.j0].z, Ta = Ia(Ma, Ra, Sa), Ua = Ia(Na, Ra, Sa); Qa = Ma.S === Na.S ? Ma : (Ta == null ? Na : (Ua == null ? Ma : (Ta <= Ua ? Ma : Na))); }
else Qa = Ma || Na;
}
if (Qa && Qa !== La) { La.S = Qa.S; Ja = true; }
if (Ja) { var Va = []; Ga.forEach(function (yb) { var zb = Va[Va.length - 1]; if (zb && zb.S === yb.S) zb.j1 = yb.j1; else Va.push(yb); }); Ga = Va; }
}
}
if (Ga.length === 1 && !Ga[0].S) {
return { P: pa.map(function (yb) { return [yb[0], ra, yb[1]]; }), sup: pa.slice(1).map(function () { return null; }), semTeto: true };
}
function Wa(yb, zb, Ab, Bb) {
var Cb = Ab > Bb, Db = Math.max(Ab, Bb), Eb = Math.min(Ab, Bb), Fb = zb.b, Gb = (ta[zb.j0 - 1].d + ta[zb.j0].d) / 2;
function Hb(Mb, Nb) { var Ob = [Mb.x, Db, Mb.z], Pb = [Mb.x, Eb, Mb.z]; return !sa.livre([Fb[0], Db, Fb[1]], Ob) || !sa.livre(Ob, Pb) || !sa.livre(Pb, [Nb.x, Eb, Nb.z]); }
function Ib(Mb, Nb, Ob) { var Pb = ta[Mb]; while (Mb !== Ob && Math.abs(ta[Mb + Nb].d - Gb) <= 0.60 && ta[Mb + Nb].seg === ta[zb.j0].seg) { Mb += Nb; Pb = ta[Mb]; } return Pb; }
var Jb = { x: Fb[0], z: Fb[1] };
if (Cb) {
if (!Hb(Jb, Ib(zb.j0, 1, zb.j1))) return;
for (var Kb = zb.j0; Kb < zb.j1 && ta[Kb].d <= Gb + 0.60; Kb++) if (!Hb(ta[Kb], Ib(Kb, 1, zb.j1))) { yb.j1 = Kb; zb.j0 = Kb + 1; zb.b = [ta[Kb].x, ta[Kb].z]; return; }
} else {
if (!Hb(Jb, Ib(zb.j0 - 1, -1, yb.j0))) return;
for (var Lb = zb.j0 - 1; Lb > yb.j0 && ta[Lb].d >= Gb - 0.60; Lb--) if (!Hb(ta[Lb], Ib(Lb, -1, yb.j0))) { yb.j1 = Lb - 1; zb.j0 = Lb; zb.b = [ta[Lb].x, ta[Lb].z]; return; }
}
}
var Xa = 0.50, Ya = d("rampa");
function Za(yb, zb, Ab, Bb) {
var Cb = Math.abs(Ab - Bb), Db = Ab < Bb ? yb.S : zb.S; if (Cb < 0.02 || Cb >= Xa || !Db || (Db.tipo !== "forro" && Db.tipo !== "ambiente")) return null;
var Eb = Ab < Bb ? zb.S : yb.S, Fb = Eb && Eb.faixa ? 0.10 : 0, Gb = Math.max(Ya, 1.5 * Cb), Hb = Math.max(Ab, Bb), Ib = zb.b, Jb = Ab < Bb ? zb.j0 - 1 : zb.j0, Kb = Ab < Bb ? yb.j0 : zb.j1, Lb = Ab < Bb ? -1 : 1;
while (Jb !== Kb && ta[Jb].vert == null) Jb += Lb;
var Mb = ta[Jb], Nb = Math.sqrt(Math.pow(Mb.x - Ib[0], 2) + Math.pow(Mb.z - Ib[1], 2)), Ob = Nb > 1e-6 ? [(Mb.x - Ib[0]) / Nb, (Mb.z - Ib[1]) / Nb] : [0, 0];
Fb = Math.min(Fb, Math.max(0, Nb - 0.05));
var Pb = { baixa: Ab < Bb ? 0 : 1, y: Hb, alto: [Ib[0] + Ob[0] * Fb, Ib[1] + Ob[1] * Fb], fg: Fb, pe: Nb > Fb + Gb + 0.05 ? [Ib[0] + Ob[0] * (Fb + Gb), Ib[1] + Ob[1] * (Fb + Gb)] : null, av: Nb, run: Gb, u: Ob };
if (sa.livre) {
var Qb = Pb.pe || [Mb.x, Mb.z], Rb = ma(Db, Qb[0], Qb[1]);
if (!sa.livre([Qb[0], Rb, Qb[1]], [Pb.alto[0], Hb, Pb.alto[1]]) || !sa.livre([Pb.alto[0], Hb, Pb.alto[1]], [Ib[0], Hb, Ib[1]])) return null;
}
return Pb;
}
for (var _a = 1; _a < Ga.length; _a++) {
var $a = Ga[_a - 1], ab = Ga[_a], bb = ta[ab.j0 - 1], cb = ta[ab.j0], db = [bb.x, bb.z], eb = [cb.x, cb.z];
if (bb.seg === cb.seg) for (var fb = 0; fb < 10; fb++) { var gb = [(db[0] + eb[0]) / 2, (db[1] + eb[1]) / 2]; if (wa(gb[0], gb[1]) === ab.S) eb = gb; else db = gb; }
var hb = (db[0] + eb[0]) / 2, ib = (db[1] + eb[1]) / 2, jb = ma($a.S, hb, ib), kb = ma(ab.S, hb, ib);
ab.b = [hb, ib];
if ((ab.rampa = Za($a, ab, jb, kb))) continue;
if (sa.livre && Math.abs(jb - kb) >= 0.02 && !sa.parede) Wa($a, ab, jb, kb);
if (Math.abs(jb - kb) < 0.02 || !sa.parede || sa.parede(hb, ib, Math.min(jb, kb), Math.max(jb, kb), 0.10)) continue;
var lb = (bb.d + cb.d) / 2, mb = null;
if (jb < kb) { for (var nb = ab.j0 - 1; nb > $a.j0 && ta[nb].d >= lb - 0.60 && mb == null; nb--) if (sa.parede(ta[nb].x, ta[nb].z, jb, kb, 0.02)) mb = nb; if (mb != null) { $a.j1 = mb - 1; ab.j0 = mb; ab.b = [ta[mb].x, ta[mb].z]; } }
else { for (var ob = ab.j0; ob < ab.j1 && ta[ob].d <= lb + 0.60 && mb == null; ob++) if (sa.parede(ta[ob].x, ta[ob].z, kb, jb, 0.02)) mb = ob; if (mb != null) { $a.j1 = mb; ab.j0 = mb + 1; ab.b = [ta[mb].x, ta[mb].z]; } }
}
for (var pb = 1; pb + 1 < Ga.length; pb++) { var qb = Ga[pb].rampa, rb = Ga[pb + 1].rampa; if (qb && rb && qb.baixa === 1 && rb.baixa === 0 && qb.av < qb.fg + qb.run + rb.fg + rb.run + 0.10) { qb.pe = rb.pe = null; qb.junta = true; rb.junta = true; } }
var sb = [], tb = [];
function ub(yb, zb) { var Ab = sb[sb.length - 1]; if (Ab && Math.abs(Ab[0] - yb[0]) < 1e-4 && Math.abs(Ab[1] - yb[1]) < 1e-4 && Math.abs(Ab[2] - yb[2]) < 1e-4) return; if (sb.length) tb.push(zb); sb.push(yb); }
function vb(yb) { return Math.round(yb * 10000) / 10000; }
Ga.forEach(function (yb, zb) {
var Ab = yb.S;
if (zb === 0) ub([vb(ta[0].x), vb(ma(Ab, ta[0].x, ta[0].z)), vb(ta[0].z)], Ab);
else {
var Bb = Ga[zb - 1].S, Cb = yb.b[0], Db = yb.b[1], Eb = ma(Bb, Cb, Db), Fb = ma(Ab, Cb, Db);
var Gb = yb.rampa;
if (Gb) {
var Hb = Gb.pe, Ib = [vb(Gb.alto[0]), vb(Gb.y), vb(Gb.alto[1])], Jb = [vb(Cb), vb(Gb.y), vb(Db)], Kb = Gb.baixa ? Ab : Bb;
if (Gb.baixa === 0) { if (Hb) ub([vb(Hb[0]), vb(ma(Bb, Hb[0], Hb[1])), vb(Hb[1])], Bb); if (Gb.fg > 0.01) ub(Ib, Kb); ub(Jb, Kb); }
else { ub(Jb, Bb); if (Gb.fg > 0.01) ub(Ib, Kb); if (Hb) ub([vb(Hb[0]), vb(ma(Ab, Hb[0], Hb[1])), vb(Hb[1])], Ab); }
}
else if (Math.abs(Eb - Fb) < 0.02) ub([vb(Cb), vb((Eb + Fb) / 2), vb(Db)], Ab);
else { ub([vb(Cb), vb(Eb), vb(Db)], Bb); ub([vb(Cb), vb(Fb), vb(Db)], "degrau"); }
}
var Lb = null;
for (var Mb = yb.j0; Mb <= yb.j1; Mb++) {
var Nb = ta[Mb], Ob = null;
if (Ab.P && Ab.P.length >= 3) { var Pb = ha(Ab), Qb = Ab.y(Nb.x, Nb.z); Ob = Qb > Pb[1] + 1e-9 ? 1 : (Qb < Pb[0] - 1e-9 ? -1 : 0); }
var Rb = Mb > yb.j0 && Lb != null && Ob !== Lb; Lb = Ob;
if (Nb.vert != null || Mb === ta.length - 1 || Rb) ub([vb(Nb.x), vb(ma(Ab, Nb.x, Nb.z)), vb(Nb.z)], Ab);
}
});
function wb(yb) { return yb && yb.tipo ? yb.tipo + (yb.assumido ? "!" : "") : yb; }
for (var xb = sb.length - 2; xb > 0; xb--) if (wb(tb[xb - 1]) === wb(tb[xb]) && i(sb[xb], [sb[xb - 1], sb[xb + 1]]) < 5e-4) { sb.splice(xb, 1); tb.splice(xb, 1); }
return { P: sb, sup: tb };
}
return { sup: W, em: aa, corre: na, drapear: oa, yTubo: ma, dominante: da, estende: ja, emAmb: ka, correAmb: la, emReal: ba, fechados: _ };
}
var v = 0.0125;
function w(V) {
var W = [];
e(V && V.caixas).forEach(function (X) {
if (!X || r(X)) return;
if (X.tipo === "viga" || X.tipo === "pilar") W.push({ id: X.id, tipo: X.tipo, c: { x: f(X.cx, 0), y: f(X.cy, 0), z: f(X.cz, 0) }, r: f(X.rotY, 0), h: [f(X.comprimento, 0.2) / 2, f(X.altura, 0.3) / 2, f(X.espessura, 0.2) / 2] });
else if (X.tipo === "metal" && X.metal && X.metal.o && X.metal.ex && isFinite(Number(X.metal.L))) {
var Y = X.metal, Z = Y.perfil || {}, _ = Math.max(f(Z.d, 0.1), f(Z.bf, 0.1)) / 2, $ = Y.o, aa = { x: Y.o.x + Y.ex.x * Y.L, y: Y.o.y + Y.ex.y * Y.L, z: Y.o.z + Y.ex.z * Y.L };
W.push({ id: X.id, tipo: /pilar|coluna/i.test(String(Y.papel || "")) ? "pilar" : "viga", c: { x: ($.x + aa.x) / 2, y: ($.y + aa.y) / 2, z: ($.z + aa.z) / 2 }, r: 0,
h: [Math.abs($.x - aa.x) / 2 + _, Math.abs($.y - aa.y) / 2 + _, Math.abs($.z - aa.z) / 2 + _] });
}
});
return W;
}
function x(V, W, X, Y) {
var Z = Math.cos(X.r), _ = Math.sin(X.r);
function $(ka) { var la = ka.x - X.c.x, ma = ka.z - X.c.z; return [la * Z - ma * _, ka.y - X.c.y, la * _ + ma * Z]; }
var aa = $(V), ba = $(W), ca = 0, da = 1;
for (var ea = 0; ea < 3; ea++) {
var fa = X.h[ea] - Y, ga = ba[ea] - aa[ea];
if (Math.abs(ga) < 1e-12) { if (aa[ea] < -fa || aa[ea] > fa) return false; continue; }
var ha = (-fa - aa[ea]) / ga, ia = (fa - aa[ea]) / ga; if (ha > ia) { var ja = ha; ha = ia; ia = ja; }
ca = Math.max(ca, ha); da = Math.min(da, ia); if (ca > da) return false;
}
return true;
}
function y(V) { var W = Math.cos(V.r), X = Math.sin(V.r); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (Y) { var Z = Y[0] * V.h[0], _ = Y[1] * V.h[2]; return [V.c.x + Z * W + _ * X, V.c.z - Z * X + _ * W]; }); }
function z(V, W, X) { return (W[0] - V[0]) * (X[1] - V[1]) - (W[1] - V[1]) * (X[0] - V[0]); }
function A(V) {
var W = V.slice().sort(function (_, $) { return _[0] - $[0] || _[1] - $[1]; }), X = [], Y = [], Z;
for (Z = 0; Z < W.length; Z++) { while (X.length >= 2 && z(X[X.length - 2], X[X.length - 1], W[Z]) <= 1e-12) X.pop(); X.push(W[Z]); }
for (Z = W.length - 1; Z >= 0; Z--) { while (Y.length >= 2 && z(Y[Y.length - 2], Y[Y.length - 1], W[Z]) <= 1e-12) Y.pop(); Y.push(W[Z]); }
X.pop(); Y.pop(); return X.concat(Y);
}
function B(V, W) {
var X = V.length, Y = V.map(function (Z, _) { var $ = V[(_ + 1) % X], aa = $[0] - Z[0], ba = $[1] - Z[1], ca = Math.sqrt(aa * aa + ba * ba) || 1; return { p: [Z[0] + ba / ca * W, Z[1] - aa / ca * W], u: [aa / ca, ba / ca] }; });
return Y.map(function (Z, _) {
var $ = Y[(_ + X - 1) % X], aa = $.u[0] * Z.u[1] - $.u[1] * Z.u[0]; if (Math.abs(aa) < 1e-9) return Z.p;
var ba = ((Z.p[0] - $.p[0]) * Z.u[1] - (Z.p[1] - $.p[1]) * Z.u[0]) / aa; return [$.p[0] + $.u[0] * ba, $.p[1] + $.u[1] * ba];
});
}
function C(V, W, X) {
var Y = 0, Z = 1, _ = W[0] - V[0], $ = W[1] - V[1];
for (var aa = 0; aa < X.length; aa++) {
var ba = X[aa], ca = X[(aa + 1) % X.length], da = ca[0] - ba[0], ea = ca[1] - ba[1], fa = Math.sqrt(da * da + ea * ea) || 1;
var ga = (da * (V[1] - ba[1]) - ea * (V[0] - ba[0])) / fa - 1e-4, ha = (da * $ - ea * _) / fa;
if (Math.abs(ha) < 1e-12) { if (ga <= 0) return false; continue; }
var ia = -ga / ha; if (ha > 0) Y = Math.max(Y, ia); else Z = Math.min(Z, ia);
if (Y >= Z) return false;
}
return true;
}
function D(V, W, X) {
function Y(ia, ja) { return Math.sqrt(Math.pow(ia[0] - ja[0], 2) + Math.pow(ia[1] - ja[1], 2)); }
function Z(ia, ja, ka) { return ka.some(function (la) { return C(ia, ja, la); }); }
X = e(X).filter(function (ia) { return ia.length >= 3 && !q(V, ia) && !q(W, ia); });
var _ = [], $ = [V, W];
for (var aa = 0; aa < 8; aa++) {
var ba = X.filter(function (ia) { return _.indexOf(ia) < 0 && $.some(function (ja, ka) { return ka > 0 && C($[ka - 1], ja, ia); }); });
if (!ba.length) return $;
_ = _.concat(ba);
var ca = [V, W]; _.forEach(function (ia) { ia.forEach(function (ja) { if (!_.some(function (ka) { return ka !== ia && q(ja, ka); })) ca.push(ja); }); });
var da = ca.map(function (ia, ja) { return ja ? Infinity : 0; }), ea = [], fa = [];
for (;;) {
var ga = -1; ca.forEach(function (ia, ja) { if (!fa[ja] && da[ja] < Infinity && (ga < 0 || da[ja] < da[ga])) ga = ja; });
if (ga < 0 || ga === 1) break; fa[ga] = 1;
ca.forEach(function (ia, ja) { if (fa[ja]) return; var ka = da[ga] + Y(ca[ga], ia); if (ka < da[ja] - 1e-9 && !Z(ca[ga], ia, _)) { da[ja] = ka; ea[ja] = ga; } });
}
if (da[1] === Infinity) return null;
$ = []; for (var ha = 1; ha != null; ha = ea[ha]) $.unshift(ca[ha]);
}
return null;
}
function E(V) {
var W = d("folgaEstrutura") + v, X = [], Y = e(V && V.forros).filter(function (Z) { return Z && Z.ok !== false && !r(Z) && e(Z.contorno).length >= 3; });
w(V).forEach(function (Z) { X.push({ id: Z.id, tipo: Z.tipo, P: B(A(y(Z)), W), y0: Z.c.y - Z.h[1], y1: Z.c.y + Z.h[1], o: Z }); });
e(V && V.caixas).forEach(function (Z) {
if (!Z || Z.tipo !== "laje" || r(Z)) return;
e(Z.furos).forEach(function (_, $) {
var aa = e(_ && _.contorno ? _.contorno : _ && _.pts ? _.pts : _).map(p); if (aa.length < 3) return;
var ba = A(aa), ca = ba.reduce(function (fa, ga) { return [fa[0] + ga[0] / ba.length, fa[1] + ga[1] / ba.length]; }, [0, 0]), da = f(Z.cy, 0) + f(Z.altura, 0) / 2, ea = da - f(Z.altura, 0);
if (!Y.some(function (fa) { return q(ca, fa.contorno.map(p)) && f(fa.cota, 0) < ea && f(fa.cota, 0) > ea - 1; })) ea -= 1.0;
X.push({ id: String((_ && _.id) || Z.id + "#" + ($ + 1)), tipo: "abertura", P: B(ba, W), y0: ea, y1: da });
});
});
return X;
}
function F(V, W) {
return e(W).filter(function (X) {
if (q([V[0][0], V[0][2]], X.P) || q([V[V.length - 1][0], V[V.length - 1][2]], X.P)) return false;
for (var Y = 1; Y < V.length; Y++) { var Z = V[Y - 1], _ = V[Y]; if (Math.max(Z[1], _[1]) > X.y0 + 0.005 && Math.min(Z[1], _[1]) < X.y1 - 0.005 && (Math.abs(Z[0] - _[0]) + Math.abs(Z[2] - _[2]) > 0.02 ? C([Z[0], Z[2]], [_[0], _[2]], X.P) : q([Z[0], Z[2]], X.P))) return true; }
return false;
});
}
function G(V) {
var W = b("HidGeo", "./biminstgeo.js");
return e(V && V.instalacoes && V.instalacoes.trechos).filter(function (X) { return X && X.sistema !== "eletrica" && X.p1 && X.p2 && !r(X) && !(f(X.larg, 0) > 0) && f(X.dn, 0) > 0; }).map(function (X) {
var Y = null; try { Y = W && W.cotasTubo ? W.cotasTubo(X.material, X.dn) : null; } catch (Z) { Y = null; }
return { id: String(X.id), sistema: String(X.sistema), a: j(X.p1), b: j(X.p2), r: Math.max(f(X.dn, 0), f(Y && Y.de, 0)) / 2000 };
});
}
var H = 0.35;
function I(V, W, X, Y) {
var Z = h(V, W), _ = { P: [V, W], bate: [] }; if (Z < 0.05 || !e(X).length) return _;
var $ = [(W[0] - V[0]) / Z, (W[1] - V[1]) / Z, (W[2] - V[2]) / Z], aa = d("folgaTubo") + v, ba = [];
function ca(ha, ia) { return ha[0] * ia[0] + ha[1] * ia[1] + ha[2] * ia[2]; }
X.forEach(function (ha) {
var ia = ha.r + aa, ja, ka = h(ha.a, ha.b); if (ka < 1e-6) return;
for (ja = 0; ja < 3; ja++) if (Math.min(V[ja], W[ja]) - ia > Math.max(ha.a[ja], ha.b[ja]) || Math.max(V[ja], W[ja]) + ia < Math.min(ha.a[ja], ha.b[ja])) return;
var la = [(ha.b[0] - ha.a[0]) / ka, (ha.b[1] - ha.a[1]) / ka, (ha.b[2] - ha.a[2]) / ka], ma = [$[1] * la[2] - $[2] * la[1], $[2] * la[0] - $[0] * la[2], $[0] * la[1] - $[1] * la[0]], na = Math.sqrt(ca(ma, ma)), oa = [ha.a[0] - V[0], ha.a[1] - V[1], ha.a[2] - V[2]];
if (na < 0.26) {
for (ja = 0; ja <= 20; ja++) if (i([V[0] + $[0] * Z * ja / 20, V[1] + $[1] * Z * ja / 20, V[2] + $[2] * Z * ja / 20], [ha.a, ha.b]) < ia - 0.005) { _.bate.push(ha); return; }
return;
}
ma = [ma[0] / na, ma[1] / na, ma[2] / na]; if ((Math.abs(ma[1]) > 0.3 ? ma[1] : (Math.abs(ma[0]) > 0.3 ? ma[0] : ma[2])) < 0) ma = [-ma[0], -ma[1], -ma[2]];
var pa = ca(oa, ma), qa = ca($, la), ra = (ca(oa, $) - qa * ca(oa, la)) / (na * na), sa = (qa * ca(oa, $) - ca(oa, la)) / (na * na), ta = ia / na;
if (Math.abs(pa) >= ia - 0.002 || sa < -ia || sa > ka + ia || ra < -ta || ra > Z + ta) return;
ba.push({ lo: ra - ta, hi: ra + ta, n: ma, mais: pa + ia, menos: pa - ia, T: [ha] });
});
if (!ba.length) return _;
ba.sort(function (ha, ia) { return ha.lo - ia.lo; });
var da = []; ba.forEach(function (ha) { var ia = da[da.length - 1]; if (ia && ha.lo - ia.hi < 0.60 && ca(ia.n, ha.n) > 0.9) { ia.hi = Math.max(ia.hi, ha.hi); ia.mais = Math.max(ia.mais, ha.mais); ia.menos = Math.min(ia.menos, ha.menos); ia.T = ia.T.concat(ha.T); } else da.push(ha); });
var ea = [V], fa = 0;
function ga(ha, ia, ja) { return [V[0] + $[0] * ha + ia[0] * ja, V[1] + $[1] * ha + ia[1] * ja, V[2] + $[2] * ha + ia[2] * ja]; }
da.forEach(function (ha) {
var ia = [ha.mais, ha.menos].sort(function (na, oa) { return Math.abs(na) - Math.abs(oa); }).filter(function (na) { return Math.abs(na) <= H && [ha.lo, (ha.lo + ha.hi) / 2, ha.hi].every(function (oa) { return Y(ga(oa, ha.n, na)); }); });
if (!ia.length || ha.lo < fa + 0.03 || ha.hi > Z - 0.03) { _.bate = _.bate.concat(ha.T); return; }
var ja = ia[0], ka = Math.max(d("rampa"), 1.5 * Math.abs(ja)), la = Math.max(fa, ha.lo - ka), ma = Math.min(Z, ha.hi + ka);
if (la < m) la = 0; if (ma > Z - m) ma = Z;
if (la > fa + 0.01) ea.push(ga(la, ha.n, 0)); ea.push(ga(ha.lo, ha.n, ja), ga(ha.hi, ha.n, ja)); if (ma < Z - 0.01) ea.push(ga(ma, ha.n, 0));
fa = ma;
});
ea.push(W); _.P = ea; return _;
}
function J(V) {
return e(V && V.caixas).filter(function (W) { return W && W.tipo === "parede" && !r(W); }).map(function (W) { var X = f(W.rotY, 0), Y = f(W.cy, 0) - f(W.altura, 0) / 2; return { c: [f(W.cx, 0), f(W.cz, 0)], u: [Math.cos(X), -Math.sin(X)], n: [Math.sin(X), Math.cos(X)], h: f(W.comprimento, 0) / 2, e: f(W.espessura, 0.15) / 2, y0: Y, y1: Y + f(W.altura, 0) }; });
}
function K(V, W, X, Y, Z) {
if (X === "parede") return e(W).some(function (ba) { return Y[1] >= ba.y0 - 0.02 && Y[1] <= ba.y1 + 0.02 && Math.abs((Y[0] - ba.c[0]) * ba.u[0] + (Y[2] - ba.c[1]) * ba.u[1]) <= ba.h && Math.abs((Y[0] - ba.c[0]) * ba.n[0] + (Y[2] - ba.c[1]) * ba.n[1]) <= ba.e - v + 1e-6; });
if (X === "piso") return Y[1] <= f(Z, Y[1] + 0.03) - v && Y[1] >= f(Z, Y[1] + 0.03) - 0.15;
var _ = Y[1] - 2.0;
if (X === "laje") return V.sup.some(function (ba) { return ba.tipo === "laje" && q([Y[0], Y[2]], ba.P) && Y[1] >= ba.y(Y[0], Y[2]) + v - 0.003 && Y[1] <= ba.y(Y[0], Y[2]) + (ba.alt || 0.1) - v; });
var $ = V.em(Y[0], Y[2], _), aa = V.emReal(Y[0], Y[2], _, function (ba) { return ba.tipo !== "forro"; }); if (!$) return true;
if ($.tipo === "telhado") return Y[1] <= $.y - v && Y[1] >= $.y - H;
if ($.tipo === "laje") return Y[1] <= $.y - v || K(V, W, "laje", Y, Z);
return Y[1] >= $.y + ($.esp || 0) + v - 0.003 && (!aa || Y[1] <= aa.y - v);
}
function L(V, W, X) {
var Y = (V && V.instalacoes) || {}, Z = e(Y.trechos).filter(function (ua) { return ua && ua.sistema === "eletrica" && ua.p1 && ua.p2; });
var _ = [], $ = {}, aa = [], ba = {};
function ca(ua, va, wa) { var xa = _.length; _.push({ k: xa, p: ua, tipo: va, ref: wa }); $[xa] = []; return xa; }
function da(ua, va, wa, xa) { if (ua === va) return; $[ua].push({ b: va, L: wa, trecho: xa }); $[va].push({ b: ua, L: wa, trecho: xa }); }
var ea = [];
Z.forEach(function (ua) { ba[String(ua.id)] = ua; ea.push({ t: ua, k: 0, p: j(ua.p1) }, { t: ua, k: 1, p: j(ua.p2) }); });
var fa = e(Y.pecas).filter(function (ua) { return ua && /^caixa_/.test(String(ua.peca)) && (!ua.sistema || ua.sistema === "eletrica"); }).map(function (ua) { return { p: [f(ua.x, 0), f(ua.y, 0), f(ua.z, 0)], parede: /^caixa_4x/.test(String(ua.peca)) }; });
var ga = /^(elec|lig)-/, ha = ea.map(function (ua, va) {
if (!ga.test(String(ua.t.id))) return null;
var wa = null, xa = 0; ea.forEach(function (ya, za) { if (za !== va && h(ya.p, ua.p) <= 0.002) { xa++; wa = ya; } });
if (xa !== 1 || wa.t === ua.t || !ga.test(String(wa.t.id))) return null;
if (fa.some(function (ya) { return ya.parede ? Math.sqrt(Math.pow(ya.p[0] - ua.p[0], 2) + Math.pow(ya.p[2] - ua.p[2], 2)) <= 0.07 && Math.abs(ya.p[1] - ua.p[1]) <= m : h(ya.p, ua.p) <= m; })) return null;
return [ua.t, wa.t];
});
function ia(ua, va) {
var wa = j(ua.p1), xa = j(ua.p2), ya = j(va.p1), za = j(va.p2), Aa = [xa[0] - wa[0], xa[1] - wa[1], xa[2] - wa[2]], Ba = [za[0] - ya[0], za[1] - ya[1], za[2] - ya[2]];
var Ca = h(wa, xa) * h(ya, za); return Ca > 1e-9 && Math.abs(Aa[0] * Ba[0] + Aa[1] * Ba[1] + Aa[2] * Ba[2]) / Ca > 0.999;
}
function ja(ua, va) { return !ua || ua.some(function (wa) { return va.some(function (xa) { return xa === wa || ia(wa, xa); }); }); }
var ka = [];
ea.forEach(function (ua, va) {
var wa = null;
for (var xa = 0; xa < va && wa == null; xa++) { var ya = h(ea[xa].p, ua.p); if (ya <= 0.002 || (ya <= l && (!ha[va] || !ha[xa] || ja(ha[va], ha[xa])))) wa = ka[xa]; }
ka.push(wa != null ? wa : ca(ua.p, "ponta"));
});
var la = {};
Z.forEach(function (ua) { la[ua.id] = [{ s: 0, no: null }, { s: 1, no: null }]; });
ea.forEach(function (ua, va) {
Z.forEach(function (wa) {
if (wa === ua.t) return;
var xa = j(wa.p1), ya = j(wa.p2), za = [ya[0] - xa[0], ya[1] - xa[1], ya[2] - xa[2]], Aa = za[0] * za[0] + za[1] * za[1] + za[2] * za[2]; if (!(Aa > 1e-9)) return;
var Ba = ((ua.p[0] - xa[0]) * za[0] + (ua.p[1] - xa[1]) * za[1] + (ua.p[2] - xa[2]) * za[2]) / Aa;
if (Ba <= 1e-3 || Ba >= 1 - 1e-3) return;
var Ca = [xa[0] + za[0] * Ba, xa[1] + za[1] * Ba, xa[2] + za[2] * Ba];
if (h(Ca, ua.p) <= l && ja(ha[va], [wa])) la[wa.id].push({ s: Ba, no: ka[va] });
});
});
Z.forEach(function (ua, va) {
var wa = la[ua.id].slice(), xa = j(ua.p1), ya = j(ua.p2), za = ua.comprimentoReal > 0 ? Math.min(h(xa, ya), Number(ua.comprimentoReal)) : h(xa, ya);
wa[0].no = ka[va * 2]; wa[1].no = ka[va * 2 + 1];
wa.sort(function (Ca, Da) { return Ca.s - Da.s; });
for (var Aa = 0; Aa + 1 < wa.length; Aa++) {
var Ba = (wa[Aa + 1].s - wa[Aa].s) * za; if (wa[Aa].no === wa[Aa + 1].no) continue;
aa.push({ trecho: String(ua.id), a: wa[Aa].no, b: wa[Aa + 1].no, L: Ba });
da(wa[Aa].no, wa[Aa + 1].no, Ba, String(ua.id));
}
});
var ma = {};
e(Y.pecas).forEach(function (ua) {
if (!ua || !/^caixa_/.test(String(ua.peca))) return;
var va = [f(ua.x, 0), f(ua.y, 0), f(ua.z, 0)], wa = ca(va, "caixa", String(ua.id)), xa = /^caixa_4x/.test(String(ua.peca)); ma[String(ua.id)] = wa;
_.forEach(function (ya) { if (ya.tipo !== "ponta") return; var za = Math.sqrt(Math.pow(ya.p[0] - va[0], 2) + Math.pow(ya.p[2] - va[2], 2)); if (xa ? za <= 0.07 + 1e-9 && Math.abs(ya.p[1] - va[1]) <= m + 1e-9 : h(ya.p, va) <= m + 1e-9) da(wa, ya.k, 0, null); });
});
var na = {};
e(X).forEach(function (ua) {
if (ua.caixa && ma[ua.caixa] != null) { na[ua.id] = ma[ua.caixa]; return; }
var va = ca(ua.no, "ponto", ua.id); na[ua.id] = va;
_.forEach(function (wa) { if (wa.tipo === "ponta" && h(wa.p, ua.no) <= m + 1e-9) da(va, wa.k, 0, null); });
});
var oa = null;
if (W && W.p) {
oa = ca(W.p, "quadro", W.id);
var pa = W.u, qa = W.dir, ra = f(W.largura, 0.4), sa = f(W.altura, 0.5);
var ta = {}; Object.keys(ma).forEach(function (ua) { $[ma[ua]].forEach(function (va) { if (!va.trecho) ta[va.b] = 1; }); });
_.forEach(function (ua) {
if (ua.tipo !== "ponta" || ta[ua.k]) return;
var va = [ua.p[0] - W.p[0], ua.p[1] - W.p[1], ua.p[2] - W.p[2]], wa;
if (pa && qa) wa = Math.abs(va[0] * pa[0] + va[2] * pa[1]) <= ra / 2 + 0.31 + 1e-9 && Math.abs(va[1]) <= sa / 2 + 0.2 + 1e-9 && Math.abs(va[0] * qa[0] + va[2] * qa[1]) <= 0.25 + 1e-9;
else wa = h(ua.p, W.p) <= f(W.raio, 0.3) + 1e-9;
if (wa) da(oa, ua.k, 0, null);
});
}
return { nos: _, adj: $, trechos: ba, pedacos: aa, noQD: oa, noDePonto: na, noDeCaixa: ma, noDe: function (ua) { return na[ua]; } };
}
function M(V, W) {
var X = {}; W = W || {}; if (!V || V.noQD == null) return X;
var Y = typeof W.permitido === "function" ? W.permitido : null, Z = typeof W.peso === "function" ? W.peso : null;
var _ = {}, $ = {}, aa = {}, ba = [V.noQD]; _[V.noQD] = 0;
while (ba.length) {
var ca = 0; for (var da = 1; da < ba.length; da++) if (_[ba[da]] < _[ba[ca]]) ca = da;
var ea = ba.splice(ca, 1)[0]; if (aa[ea]) continue; aa[ea] = 1;
V.adj[ea].forEach(function (fa) {
if (fa.trecho && Y && !Y(fa.trecho)) return;
var ga = _[ea] + fa.L * (fa.trecho && Z ? Z(fa.trecho) : 1) + (fa.trecho ? 0 : 1e-6); if (_[fa.b] == null || ga < _[fa.b] - 1e-9) { _[fa.b] = ga; $[fa.b] = { de: ea, e: fa }; ba.push(fa.b); }
});
}
(W.pontos || Object.keys(V.noDePonto)).forEach(function (fa) {
var ga = V.noDePonto[fa]; if (ga == null || _[ga] == null) return;
var ha = [], ia = [], ja = ga, ka = 0, la = [];
while ($[ja]) { var ma = $[ja].e; if (ma.trecho) { ha.push({ trecho: ma.trecho, L: ma.L }); if (ia.indexOf(ma.trecho) < 0) ia.push(ma.trecho); } la.push({ de: $[ja].de, para: ja, trecho: ma.trecho || null }); if (V.nos[ja].tipo === "caixa") ka++; ja = $[ja].de; }
var na = 0; ha.forEach(function (oa) { na += oa.L; });
X[fa] = { comprimento: g(na), trechos: ia.reverse(), pedacos: ha.reverse(), caixas: ka, passos: la.reverse() };
});
return X;
}
function N(V, W) {
V = String(V); var X = /^(.*)-(\d+)-(\d+)(-p\d+)?$/.exec(V); if (X && W && Number(X[3]) >= 2 && !W[X[1] + "-" + X[2] + "-0"] && !W[X[1] + "-" + X[2] + "-1"]) return { b: X[1] + "~" + X[3], n: Number(X[2]) };
X = /^(.*)-(\d+)(-p\d+)?$/.exec(V); return X ? { b: X[1], n: Number(X[2]) } : { b: V, n: 0 };
}
function O(V, W) {
var X = (V && V.instalacoes) || {}, Y = e(X.trechos).filter(function ($) { return $ && $.sistema === "eletrica" && $.p1 && $.p2; }), Z = e(X.pecas).filter(function ($) { return $ && /^caixa_/.test(String($.peca)); }), _ = {};
Y.forEach(function ($) {
var aa = j($.p1), ba = j($.p2); if (!W(String($.id)) || h(aa, ba) > 2 * m) return;
Z.forEach(function (ca) {
var da = [f(ca.x, 0), f(ca.y, 0), f(ca.z, 0)], ea = h(aa, da), fa = h(ba, da), ga = ea > fa ? aa : ba; if (Math.max(ea, fa) > m + 0.02 || Math.max(ea, fa) < 0.07 || Math.abs(ea - fa) < 0.02) return;
if (Y.some(function (ha) { return ha !== $ && !W(String(ha.id)) && (h(j(ha.p1), ga) <= 0.004 || h(j(ha.p2), ga) <= 0.004); })) _[String($.id)] = 1;
});
});
return _;
}
function P(V, W, X, Y) {
var Z = (V && V.instalacoes) || {}, _ = {}, $ = function (ta) { return /^elec-/.test(String(ta)); }, aa = function (ta) { return /^(elec|lig)-/.test(String(ta)); };
var ba = e(Z.trechos).filter(function (ta) { return ta && ta.sistema === "eletrica" && ta.p1 && ta.p2; }), ca = {}, da = {}, ea = {};
ba.forEach(function (ta) { da[String(ta.id)] = 1; }); ba.forEach(function (ta) { ea[String(ta.id)] = N(ta.id, da); });
ba.forEach(function (ta) { if ($(ta.id)) (ca[ea[ta.id].b] = ca[ea[ta.id].b] || []).push(String(ta.id)); });
function fa(ta) { return ta.indexOf("elec-QD-") === 0 || e(X).some(function (ua) { return ta.indexOf("elec-" + ua.id + "-") === 0; }); }
var ga = ba.filter(function (ta) { return !aa(ta.id); });
function ha(ta) { return ga.some(function (ua) { return [ta.p1, ta.p2].some(function (va) { return i(j(va), [j(ua.p1), j(ua.p2)]) <= l; }) || [ua.p1, ua.p2].some(function (va) { return i(j(va), [j(ta.p1), j(ta.p2)]) <= l; }); }); }
var ia = {}; ba.forEach(function (ta) { if ($(ta.id) && ha(ta)) ia[ea[ta.id].b] = 1; });
var ja = {}; e(Y).forEach(function (ta) { ja[String(ta)] = 1; }); var ka = O(V, function (ta) { return !!ja[ta]; });
e(Y).forEach(function (ta) { ta = String(ta); if (ea[ta] && !ka[ta] && fa(ta) && !ia[ea[ta].b]) _[ta] = 1; });
for (var la = 0; la < 20; la++) {
var ma = { instalacoes: { trechos: ba.filter(function (ta) { return !_[String(ta.id)]; }), pecas: Z.pecas } }, na = L(ma, W, X), oa = 0;
ma.instalacoes.trechos.forEach(function (ta) {
var ua = String(ta.id), va = ea[ua]; if (!$(ua) || ia[va.b] || _[ua]) return;
var wa = [j(ta.p1), j(ta.p2)].some(function (xa) {
var ya = na.nos.filter(function (za) { return za.tipo === "ponta" && h(za.p, xa) <= l + 1e-6 && na.adj[za.k].some(function (Aa) { return Aa.trecho === ua; }); }); if (!ya.length) return false;
return !ya.some(function (za) {
var Aa = {}; return na.adj[za.k].some(function (Ba) {
if (!Ba.trecho) return true; if (Ba.trecho === ua) return false; if (!$(Ba.trecho)) return true;
var Ca = ea[Ba.trecho]; if (Ca.b === va.b) return Ca.n !== va.n;
if (/-desce$/.test(Ca.b) || /-desce$/.test(va.b)) return true;
Aa[Ba.trecho] = (Aa[Ba.trecho] || 0) + 1; if (Aa[Ca.b] == null) Aa[Ca.b] = Ca.n; return Aa[Ba.trecho] >= 2 || Aa[Ca.b] !== Ca.n;
});
});
});
if (wa) ca[va.b].forEach(function (xa) { if (!_[xa]) { _[xa] = 1; oa++; } });
});
if (!oa) break;
}
var pa = ba.filter(function (ta) { return !_[String(ta.id)]; }), qa = Object.keys(_).sort();
function ra(ta) { return !e(X).some(function (ua) { return ua.caixa === String(ta.id) || (ua.no && Math.sqrt(Math.pow(ua.no[0] - f(ta.x, 0), 2) + Math.pow(ua.no[2] - f(ta.z, 0), 2)) <= 0.15); }); }
var sa = !qa.length ? [] : e(Z.pecas).filter(function (ta) { return ta && /^caixa_/.test(String(ta.peca)) && (/^elecp-/.test(String(ta.id)) || (/^elel-.*-cx$/.test(String(ta.id)) && ra(ta))); }).filter(function (ta) {
var ua = [f(ta.x, 0), f(ta.y, 0), f(ta.z, 0)], va = function (wa) { return h(j(wa.p1), ua) <= m || h(j(wa.p2), ua) <= m; }; return ba.some(function (wa) { return _[String(wa.id)] && va(wa); }) && !pa.some(va);
}).map(function (ta) { return String(ta.id); });
return { trechos: qa, caixas: sa };
}
var Q = 0.15;
function R(V, W) {
e(V).forEach(function (X) {
if (!X || X.op !== "trecho" || !X.p1 || !X.p2) return;
var Y = Math.sqrt(Math.pow(X.p1.x - X.p2.x, 2) + Math.pow(X.p1.z - X.p2.z, 2)); if (Y < 0.02) return;
["p1", "p2"].forEach(function (Z) {
var _ = X[Z], $ = _.y - W[1];
if (Math.sqrt(Math.pow(_.x - W[0], 2) + Math.pow(_.z - W[2], 2)) > 2 * n + 0.005 || Math.abs($) > Q) return;
if ($ < 0 && Y < 0.30) return;
if ($ > 0.02) X[Z] = { x: _.x, y: g(W[1] + 0.019), z: _.z }; else if ($ < -0.04) X[Z] = { x: _.x, y: W[1], z: _.z };
});
});
}
function S(V) {
var W = V.L, X = c(), Y = V.quadro, Z = [], _ = [], $ = [], aa = [], ba = [], ca = {}, da = {};
var ea = f(V.K, 3), fa = V.pesos || {};
e(V.estado && V.estado.instalacoes && V.estado.instalacoes.trechos).forEach(function (Vc) { ca[String(Vc.id)] = 1; });
e(V.estado && V.estado.instalacoes && V.estado.instalacoes.pecas).forEach(function (Vc) { ca[String(Vc.id)] = 1; });
e(V.estado && V.estado.familias).forEach(function (Vc) { ca[String(Vc.id)] = 1; });
function ga(Vc) { var Wc = Vc, Xc = 1; while (ca[Wc]) Wc = Vc + "-" + (++Xc); ca[Wc] = 1; return Wc; }
var ha = {}; W.ambientes.forEach(function (Vc) { ha[Vc.id] = Vc; });
var ia = V.estado ? u(V.estado) : null, ja = {};
var ka = V.estado ? E(V.estado) : [], la = V.estado ? G(V.estado) : [], ma = null, na = 0.21;
function oa(Vc) { var Wc = ha[Vc]; return Wc ? f(Wc.base, 0) : (Y ? Y.p[1] - 1.5 : 0); }
function pa(Vc) {
var Wc = Vc && ia ? ia.correAmb(f(Vc.cx, 0), f(Vc.cz, 0), f(Vc.base, 0), Vc) : null;
if (Wc != null) return Wc;
ra(Vc, false);
return Vc ? f(Vc.base, 0) + f(Vc.pe, 2.6) : (Y ? Y.p[1] + 1.3 : 2.6);
}
function qa(Vc, Wc) { var Xc = ia ? ia.correAmb(Vc[0], Vc[2], oa(Wc), ha[Wc]) : null; return [Vc[0], Xc != null ? Xc : (ha[Wc] ? pa(ha[Wc]) : Vc[1]), Vc[2]]; }
function ra(Vc, Wc) {
if (Vc && !ja[Vc.id]) { ja[Vc.id] = 1; aa.push("\"" + (Vc.nome || Vc.id) + "\": sem forro, laje nem telhado no modelo por cima" + (Wc ? " de parte dele" : "") + " — o eletroduto de teto foi a " + (Math.round((f(Vc.base, 0) + f(Vc.pe, 2.6)) * 100) / 100) + " m (o pé-direito do ambiente)" + (Wc ? " ali" : "") + "; modele o teto para ele acompanhar."); }
}
function sa(Vc) { return Vc && Vc.forro ? "forro" : "laje"; }
function ta(Vc, Wc) { return Vc === "degrau" ? "parede" : (Vc && Vc.tipo && (Vc.tipo !== "ambiente" || Vc.assumido) ? (Vc.tipo === "laje" ? "laje" : "forro") : sa(Wc)); }
function ua(Vc) { return Vc === "laje" || Vc === "piso" ? "elet_corrugado_ref" : "elet_corrugado"; }
function va(Vc) { return f(fa[Vc], 1); }
function wa(Vc) { var Wc = 0; Object.keys(Vc).forEach(function (Xc) { Wc += va(Xc); }); return Wc; }
function xa(Vc, Wc) { var Xc = {}; Object.keys(Vc).forEach(function (Yc) { Xc[Yc] = 1; }); Object.keys(Wc).forEach(function (Yc) { Xc[Yc] = 1; }); return Xc; }
var ya = M(V.grafoExistente), za = {};
Object.keys(ya).forEach(function (Vc) { za[Vc] = true; });
var Aa = V.grafoExistente, Ba = {};
function Ca(Vc) { while (Ba[Vc] !== Vc) { Ba[Vc] = Ba[Ba[Vc]]; Vc = Ba[Vc]; } return Vc; }
if (Aa) { Aa.nos.forEach(function (Vc) { Ba[Vc.k] = Vc.k; }); Object.keys(Aa.adj).forEach(function (Vc) { Aa.adj[Vc].forEach(function (Wc) { var Xc = Ca(Number(Vc)), Yc = Ca(Wc.b); if (Xc !== Yc) Ba[Yc] = Xc; }); }); }
function Da(Vc) { if (!Aa) return null; var Wc = Aa.noDePonto[Vc]; return Wc == null ? null : Ca(Wc); }
var Ea = e(V.estado && V.estado.instalacoes && V.estado.instalacoes.pecas).filter(function (Vc) { return Vc && /^caixa_(4x|octog)/.test(String(Vc.peca)) && (!Vc.sistema || Vc.sistema === "eletrica"); }).map(function (Vc) { return { id: String(Vc.id), p: [f(Vc.x, 0), f(Vc.y, 0), f(Vc.z, 0)], parede: /^caixa_4x/.test(String(Vc.peca)) }; });
var Fa = [], Ga = {};
e(V.pontos).forEach(function (Vc) { if (Vc.luminaria && Vc.caixaP) { var Wc = { id: Vc.id, caixa: Vc.caixa, p: Vc.caixaP, amb: Vc.amb, pav: Vc.pav, ligado: !!za[Vc.id], pendente: !!Vc.pendente, sanca: !!Vc.sanca, S: {} }; Fa.push(Wc); (Ga[Vc.amb] = Ga[Vc.amb] || []).push(Wc); } });
e(V.pontos).forEach(function (Vc) {
if (Vc.luminaria || Ga[Vc.amb] || !ha[Vc.amb] || za[Vc.id]) return;
var Wc = ha[Vc.amb], Xc = [f(Wc.cx, 0), pa(Wc), f(Wc.cz, 0)];
var Yc = ga("elecp-" + Wc.id);
Z.push({ op: "peca", id: Yc, peca: "caixa_octogonal", sistema: "eletrica", material: "pvc", x: g(Xc[0]), y: g(Xc[1]), z: g(Xc[2]), rotY: 0 });
$.push({ id: Yc, motivo: "caixa de passagem no teto: o ambiente não tem luminária para servir de caixa de derivação (6.2.11.1.9 b)" });
var Zc = { id: Yc, caixa: Yc, p: Xc, amb: Wc.id, pav: Wc.pav, ligado: false, passagem: true, S: {} }; Fa.push(Zc); Ga[Wc.id] = [Zc];
});
if (!Y) return { ops: Z, trechos: _, caixas: $, atribuicao: da, avisos: aa, pendencias: [{ texto: "Sem quadro de distribuição: os eletrodutos não foram traçados." }] };
var Ha = e(W.paredes).filter(function (Vc) { return Vc && Vc.status !== "demolido"; }).map(function (Vc) {
var Wc = f(Vc.rotY, 0), Xc = f(Vc.base, 0);
return { w: Vc, c: [f(Vc.cx, 0), f(Vc.cz, 0)], u: [Math.cos(Wc), -Math.sin(Wc)], n: [Math.sin(Wc), Math.cos(Wc)], h: f(Vc.comprimento, 0) / 2, e: f(Vc.espessura, 0.15) / 2, y0: Xc, y1: f(Vc.topo, Xc + f(Vc.altura, 2.8)) };
});
var Ia = {}, Ja = V, Ka = {}; e(Ja.estado && Ja.estado.instalacoes && Ja.estado.instalacoes.pecas).forEach(function (Vc) { if (Vc && /^caixa_4x/.test(String(Vc.peca))) Ka[String(Vc.id)] = 1; });
V = {}; Object.keys(Ja).forEach(function (Vc) { V[Vc] = Ja[Vc]; });
V.pontos = e(Ja.pontos).map(function (Vc) {
var Wc = Vc.id + "-cx", Xc = Vc.dir; if (Vc.caixa || !Xc || !Vc.caixaP || (Vc.kind !== "tug" && Vc.kind !== "tue") || za[Vc.id] || (ca[Wc] && !Ka[Wc])) return Vc;
var Yc = Vc.caixaP, Zc = Ha.some(function ($c) { var ad = Yc[0] - $c.c[0], bd = Yc[2] - $c.c[1], cd = Math.abs(ad * $c.n[0] + bd * $c.n[1]); return Math.abs(ad * $c.u[0] + bd * $c.u[1]) <= $c.h && cd >= $c.e - 0.02 && cd <= $c.e + 0.03 && Yc[1] > $c.y0 - 0.05 && Yc[1] < $c.y1 + 0.05 && Math.abs(Xc[0] * $c.n[0] + Xc[1] * $c.n[1]) > 0.9; });
if (!Zc) return Vc;
var _c = {}; Object.keys(Vc).forEach(function ($c) { _c[$c] = Vc[$c]; }); _c.caixaP = [Yc[0] - Xc[0] * 0.03, Yc[1], Yc[2] - Xc[1] * 0.03];
Ia[Vc.id] = { id: Wc, p: _c.caixaP, rotY: Math.atan2(Xc[0], Xc[1]), h: Yc[1] - oa(Vc.amb) }; return _c;
});
var La = b("EsqAuto", "./esqauto.js"), Ma = e(W.ambientes).filter(function (Vc) { return Vc && e(Vc.pts).length >= 3; });
var Na = f(V.criterios && V.criterios.bocasAlvo && V.criterios.bocasAlvo.valor, 6), Oa = {};
Fa.forEach(function (Vc) { Oa[Vc.id] = 0; e(V.estado && V.estado.instalacoes && V.estado.instalacoes.trechos).forEach(function (Wc) { if (Wc && Wc.sistema === "eletrica" && Wc.p1 && Wc.p2) [Wc.p1, Wc.p2].forEach(function (Xc) { if (h([f(Xc.x, 0), f(Xc.y, 0), f(Xc.z, 0)], Vc.p) <= m) Oa[Vc.id]++; }); }); });
var Pa = {}, Qa = {};
e(V.pontos).forEach(function (Vc) {
if (za[Vc.id] || !Vc.caixaP) return;
var Wc = Ga[Vc.amb]; if (!Wc || !Wc.length) return;
var Xc = Vc.luminaria ? Wc.filter(function (_c) { return _c.id === Vc.id; })[0] : (function (_c) { var $c = h(_c[0].p, Vc.caixaP); return _c.filter(function (ad) { return Oa[ad.id] < Na - 1 && h(ad.p, Vc.caixaP) <= $c * 1.5 + 1; })[0] || _c[0]; })(Wc.slice().sort(function (_c, $c) { return h(_c.p, Vc.caixaP) - h($c.p, Vc.caixaP); }));
if (!Vc.luminaria) {
var Yc = Da(Vc.id), Zc = Yc != null ? Wc.filter(function (_c) { return Da(_c.id) === Yc; })[0] : null;
if (Zc) { Qa[Vc.id] = true; Xc = Zc; }
}
Pa[Vc.id] = Xc; if (!Vc.luminaria && !Qa[Vc.id] && f(fa[Vc.circ], 1) < ea) Oa[Xc.id]++;
if (Vc.circ && !Xc.ligado) Xc.S[Vc.circ] = 1;
});
var Ra = {}; e(V.pontos).forEach(function (Vc) { if (Vc.luminaria && Vc.circ && Vc.amb) (Ra[Vc.amb] = Ra[Vc.amb] || {})[Vc.circ] = 1; });
var Sa = {}; e(V.estado && V.estado.instalacoes && V.estado.instalacoes.ligacoes).forEach(function (Vc) { Object.keys((Vc && Vc.fiacao) || {}).forEach(function (Wc) { Sa[Wc] = Math.max(f(Sa[Wc], 0), f(Vc.fiacao[Wc] && Vc.fiacao[Wc].n, 0)); }); });
var Ta = e(V.estado && V.estado.instalacoes && V.estado.instalacoes.trechos).filter(function (Vc) { return Vc && Vc.sistema === "eletrica" && /^lig-/.test(String(Vc.id)) && Vc.p1 && Vc.p2; }).map(function (Vc) {
var Wc = /^lig-(.+)-el-\d+$/.exec(String(Vc.id)); return { s: [j(Vc.p1), j(Vc.p2)], amb: Wc ? Wc[1] : null, S: xa({}, (Wc && Ra[Wc[1]]) || {}), L: h(j(Vc.p1), j(Vc.p2)), n: f(Sa[String(Vc.id)], 0), nX: 0, nPar: 0 };
});
var Ua = {}, Va = {};
Fa.forEach(function (Vc) { var Wc = Da(Vc.id); if (Wc != null && ha[Vc.amb] && Va[Wc] == null) Va[Wc] = Vc.amb; });
Fa.forEach(function (Vc) { var Wc = Da(Vc.id); if (Wc == null) return; var Xc = ha[Vc.amb] ? Vc.amb : (Va[Wc] != null ? Va[Wc] : Vc.amb); (Ua[Wc + "|" + Xc] = Ua[Wc + "|" + Xc] || []).push(Vc); });
Object.keys(Ua).forEach(function (Vc) {
var Wc = Ua[Vc]; if (Wc.length < 2) return;
if (Wc.some(function (Xc) { return Xc.ligado; })) { Wc.forEach(function (Xc) { Xc.ligado = true; }); return; }
Wc.sort(function (Xc, Yc) { return (ha[Xc.amb] ? 0 : 1) - (ha[Yc.amb] ? 0 : 1) || $b(Xc) - $b(Yc); });
Wc.slice(1).forEach(function (Xc) { Wc[0].S = xa(Wc[0].S, Xc.S); Xc.S = {}; Xc.ligado = true; Xc.viaHub = Wc[0].id; });
});
var Wa = {}; Fa.forEach(function (Vc) { Wa[Vc.id] = Vc; });
var Xa = {}, Ya = {};
var Za = e(V.estado && V.estado.instalacoes && V.estado.instalacoes.trechos).filter(function (Vc) { return Vc && Vc.sistema === "eletrica" && Vc.p1 && Vc.p2 && !/^lig-/.test(String(Vc.id)); }).map(function (Vc) { return [j(Vc.p1), j(Vc.p2)]; });
var _a = d("pesoCabo"), $a = 3, ab = 2.5, bb = V.tracado === "custo", cb = bb || V.tracado === "parede", db = b("EleParede", "./eleparede.js"), eb = {}, fb = {}, gb = [], hb = {}, ib = [], jb = null;
function kb(Vc, Wc) {
if (!Ob(Vc, Wc)) return null; var Xc = Object.keys(Wc).filter(function (Yc) { return !Vc.S[Yc]; }).length; if (!Xc) return 0;
if (!Vc.nPar && X.dnMinimo(Vc.n + Vc.nX + $a * Xc, ab) != null) return 0;
return Vc.nPar && X.dnMinimo(Vc.nPar + $a * Xc, ab) != null ? 0 : Vc.L;
}
function lb(Vc, Wc) {
var Xc = Object.keys(Wc).filter(function (Zc) { return !Vc.S[Zc]; }).length, Yc = kb(Vc, Wc); if (!Xc) return;
if (Yc === 0 && !Vc.nPar) Vc.nX += $a * Xc; else Vc.nPar = (Yc === 0 ? Vc.nPar : 0) + $a * Xc;
Vc.S = xa(Vc.S, Wc);
}
function mb(Vc, Wc) {
var Xc = [], Yc = {}, Zc; function _c(id) { for (var jd = 0; jd < Xc.length; jd++) if (h(Xc[jd], id) <= l) return jd; Xc.push(id); Yc[Xc.length - 1] = []; return Xc.length - 1; }
Ta.forEach(function (id) { if (id.amb !== Vc.amb) return; var jd = _c(id.s[0]), kd = _c(id.s[1]); Yc[jd].push({ b: kd, Lg: id }); Yc[kd].push({ b: jd, Lg: id }); });
var $c = Xc.length, ad = {}; function bd(id) { Zc = Xc.length; Xc.push(id.p); Yc[Zc] = []; for (var jd = 0; jd < $c; jd++) if (h(Xc[jd], id.p) <= m) { Yc[jd].push({ b: Zc, Lg: null }); Yc[Zc].push({ b: jd, Lg: null }); } return Zc; }
ad[Vc.id] = bd(Vc); Wc.forEach(function (id) { if (ad[id.id] == null) ad[id.id] = bd(id); });
var cd = {}, dd = {}, ed = [ad[Vc.id]], fd = {}; cd[ad[Vc.id]] = 0;
while (ed.length) { ed.sort(function (id, jd) { return cd[id] - cd[jd] || id - jd; }); var gd = ed.shift(); if (fd[gd]) continue; fd[gd] = 1; Yc[gd].forEach(function (id) { var jd = cd[gd] + (id.Lg ? id.Lg.L : 0); if (cd[id.b] == null || jd < cd[id.b] - 1e-9) { cd[id.b] = jd; dd[id.b] = { a: gd, Lg: id.Lg }; ed.push(id.b); } }); }
var hd = {}; [Vc].concat(Wc).forEach(function (id) { var jd = ad[id.id], kd = []; if (cd[jd] == null) return; while (dd[jd]) { if (dd[jd].Lg) kd.push(dd[jd].Lg); jd = dd[jd].a; } hd[id.id] = kd; });
return hd;
}
function nb(Vc) { var Wc = Da(Vc.id); return Wc == null ? [] : e(V.pontos).filter(function (Xc) { return Xc.kind === "interruptor" && Qa[Xc.id] && Xc.caixaP && Xc.amb === Vc.amb && Pa[Xc.id] && Da(Xc.id) === Wc; }).map(function (Xc) { return { id: Xc.id, p: Xc.caixaP, sw: Xc }; }); }
function ob(Vc) {
var Wc = Vc.caixaP, Xc = oa(Vc.amb), Yc = qa(Wc, Vc.amb)[1], Zc = kc(Wc, Yc, Xc).W; if (!Zc) return null;
var _c = db ? db.cortavel(vb(Zc.w.id) || Zc.w, 2 * Zc.e) : { tipo: "vedacao" }, $c = fc(Zc, Wc[0], Wc[2]), ad = mc(Zc, $c, Wc[1] + 0.026, Yc), bd = ad && _c.tipo !== "estrutural" ? tb(Vc, Zc, $c, ad, Wc, Yc) : null;
return { W: Zc, m: ad ? (bd == null ? Yc + Wc[1] - 2 * Xc : bd.m) : Yc - Wc[1], peso: _c.semRasgo || _c.tipo === "estrutural" ? d("pesoParedeSeca") : d("pesoParede") };
}
function pb(Vc, Wc) {
return { PW: Ha, caixaDe: vb, vaoCruza: mc, tubos: la, quadro: Y, rasgos: Wc, postos: Vc,
caixas: Ea.map(function (Xc) { return { id: Xc.id, p: Xc.p }; }).concat(e(V.pontos).filter(function (Xc) { return Xc.caixaP && !Xc.luminaria; }).map(function (Xc) { return { id: Xc.id, p: Xc.caixaP }; })) };
}
function qb(Vc, Wc, Xc, Yc, Zc, _c, $c, ad, bd) {
if (!db || !db.chega || !db.cortavel(vb(Wc.w.id) || Wc.w, 2 * Wc.e).ok) return null;
var cd = Math.min(_c, Wc.y1), dd = {}, ed = qc(Wc, Xc, Yc, Zc[1], _c, ad), fd, gd, hd = null, id; dd[Vc.id] = 1; if (Vc.caixa) dd[Vc.caixa] = 1;
for (fd = 0; fd < ed.length; fd++) {
gd = db.chega($c, { id: Vc.id, ids: [Vc.caixa], p: Zc, W: Wc, sJ: ed[fd], alto: cd }); if (!gd.P) continue;
if (db.livre($c, [gd.P[0][0], cd, gd.P[0][2]], gd.P[0], dd, false, 0.02).motivo) continue;
id = bd ? bd(ed[fd], gd) : 0; if (!hd || gd.L - gd.sobe + id < hd.c - 1e-6) hd = { sJ: ed[fd], r: gd, c: gd.L - gd.sobe + id }; if (!id) break;
}
return hd;
}
var rb = {}, sb = null;
function tb(Vc, Wc, Xc, Yc, Zc, _c) {
if (rb[Vc.id] !== undefined) return rb[Vc.id]; sb = sb || pb([], []);
var $c = qb(Vc, Wc, Xc, Yc, Zc, _c, sb, null), ad = $c ? null : pc(Wc, Xc, Yc, Zc[1], _c);
return (rb[Vc.id] = $c ? { m: _c - Zc[1] - $c.r.sobe + $c.r.L, curvas: $c.r.curvas } : (ad == null ? null : { m: _c - Zc[1] + Math.abs(ad - Xc), curvas: 1 }));
}
var ub = null; function vb(Vc) { if (!ub) { ub = {}; e(V.estado && V.estado.caixas).forEach(function (Wc) { if (Wc && Wc.tipo === "parede") ub[String(Wc.id)] = Wc; }); } return ub[String(Vc)] || null; }
function wb() {
Fa.forEach(function (Vc) { Vc.S = {}; });
e(V.pontos).forEach(function (Vc) { var Wc = Pa[Vc.id]; if (!Wc || za[Vc.id] || !Vc.caixaP || !Vc.circ || Xa[Vc.id]) return; var Xc = Wc.viaHub ? Wa[Wc.viaHub] : Wc; if (Xc && !Xc.ligado) Xc.S[Vc.circ] = 1; });
}
function xb(Vc, Wc) {
var Xc = function (dd) { return wa(dd); }, Yc = [], Zc = Za.concat(Ta.map(function (dd) { return dd.s; }));
function _c(dd, ed, fd) { if (Math.abs(dd[0] - ed[0]) + Math.abs(dd[2] - ed[2]) > 0.05) Yc.push({ p: dd, q: ed, W: fd }); }
e(V.estado && V.estado.instalacoes && V.estado.instalacoes.trechos).forEach(function (dd) { if (dd && dd.sistema === "eletrica" && dd.p1 && dd.p2 && dd.aplicacao === "parede") _c(j(dd.p1), j(dd.p2)); });
var $c = pb(Zc, Yc);
jb = { ligacoes: 0, metros: 0, semUso: [], semTipo: [] }; var ad = {}, bd = {};
W.ambientes.forEach(function (dd) {
var ed = Ga[dd.id]; if (!ed || !ed.length) return;
var fd = [], gd = {}, hd = 0, id = {};
e(V.pontos).forEach(function (qd) {
if (qd.amb !== dd.id || qd.luminaria || !qd.caixaP || !qd.circ || Wc[qd.id] || (qd.kind !== "tug" && qd.kind !== "tue") || va(qd.circ) >= ea) return;
var rd = ob(qd); if (!rd) return; var sd = {}; sd[qd.circ] = 1;
var td = !!(za[qd.id] || Qa[qd.id]); if (!td && Vc[qd.id] == null) return;
fd.push({ id: qd.id, ids: [qd.caixa, qd.id], q: qd, p: qd.caixaP, W: rd.W, S: sd, raiz: td ? 0 : Vc[qd.id], fixo: td, fechado: td });
});
if (!fd.some(function (qd) { return !qd.fixo; })) return;
ed.forEach(function (qd) { nb(qd).forEach(function (rd) {
if (id[rd.id]) return; var sd = kc(rd.p, qa(rd.p, dd.id)[1], oa(dd.id)).W; if (!sd) return; var td = qd.viaHub ? Wa[qd.viaHub] : qd, ud = mb(td, [rd])[rd.id]; if (!ud || !ud.length) return;
id[rd.id] = ud; fd.push({ id: rd.id, ids: [rd.sw.caixa, rd.id], q: rd.sw, p: rd.p, W: sd, S: xa({}, Ra[dd.id] || {}), raiz: 0, fixo: true, sw: ud });
}); });
if (fd.length < 2) return;
var jd = {};
function kd(qd, rd) { var sd = {}; Object.keys(qd).forEach(function (td) { if (!rd[td]) sd[td] = 1; }); return sd; }
function ld(qd, rd, sd, td, ud) {
var vd = qd + "|" + rd, wd = jd[vd]; if (!wd) { wd = jd[vd] = db.corrida($c, fd[qd], fd[rd]); if (wd.motivo) gd[wd.tipo] = gd[wd.tipo] || wd.motivo; }
if (wd.motivo) return null;
var xd = Object.keys(sd).length, yd = td.fixo ? td : (ud.fixo ? ud : null), zd = bb ? wd.custo + _a * xd * wd.L : wd.L;
if (yd) {
var Ad = kd(sd, yd.S); if (Object.keys(Ad).length) { var Bd = yd.nos.map(function (Ed) { return fd[Ed]; }).filter(function (Ed) { return Ed.fixo; })[0]; if (!Bd.sw) return null; for (var Cd = 0; Cd < Bd.sw.length; Cd++) { var Dd = kb(Bd.sw[Cd], Ad); if (Dd == null) return null; zd += Dd + (bb ? _a * Object.keys(Ad).length * Bd.sw[Cd].L : 0); } }
}
hd = 1; return { custo: zd, r: wd };
}
function md(qd) {
var rd = qd.r.P; for (var sd = 1; sd < rd.length; sd++) { Zc.push([rd[sd - 1], rd[sd]]); _c(rd[sd - 1], rd[sd]); }
Object.keys(jd).forEach(function (td) { var ud = jd[td]; if (ud.motivo ? ud.tipo === "ocupado" || ud.tipo === "rasgo" : ud.paredes.some(function (vd) { return qd.r.paredes.indexOf(vd) >= 0; })) delete jd[td]; });
jb.ligacoes++; jb.metros += qd.r.horizontal; if (qd.r.horizontal > 0.05) qd.r.paredes.forEach(function (td) { var ud = db.cortavel(vb(td), null); if (ud.semTipo) bd[td] = 1; });
}
var nd = db.encadeia(fd, ld, { pesoDe: Xc, K: ea, maxCirc: d("circuitosParede"), grauMax: d("entradasCaixa42"), ganhoMin: 0.10, aceitou: md }).filter(function (qd) { return qd.nos.length > 1; });
nd.forEach(function (qd) {
var rd = qd.nos.filter(function (td) { return fd[td].fixo; })[0], sd = rd;
if (sd == null) sd = qd.nos.slice().sort(function (td, ud) { return fd[td].raiz - fd[ud].raiz || (fd[td].id < fd[ud].id ? -1 : 1); })[0];
cd(qd, sd, fd, ed);
if (rd != null && fd[rd].sw) fd[rd].sw.forEach(function (td) { lb(td, kd(qd.S, Ra[dd.id] || {})); });
});
var od = fd.filter(function (qd, rd) { return !qd.fixo && !nd.some(function (sd) { return sd.nos.indexOf(rd) >= 0; }); });
if (od.length && fd.filter(function (qd) { return !qd.fixo; }).length > 1) {
var pd = gd.estrutural || (hd ? "a vizinha está mais longe que a caixa do teto, e pela parede gastaria mais eletroduto" : (gd["vão"] || gd.fina || gd.concreto || gd.muro || gd.pilar || gd.tubo || gd.quadro || gd.caixa || gd.rasgo || gd.longe || gd["sem parede"] || gd.curva || "não há caminho na parede"));
jb.semUso.push({ amb: dd.id, nome: dd.nome || dd.id, pontos: od.map(function (qd) { return qd.id; }), motivo: pd, estrutural: !!gd.estrutural });
}
});
jb.semTipo = Object.keys(bd).sort(); wb();
function cd(dd, ed, fd, gd) {
var hd = fd[ed], id = Pa[hd.id] || gd[0]; dd.nos.forEach(function (jd) { var kd = fd[jd].q; eb[kd.id] = 1; });
if (!hd.fixo) fb[hd.id] = { S: dd.S, g: dd, nos: fd };
dd.nos.forEach(function (jd) { var kd = fd[jd]; if (kd === hd || kd.fixo) return; Oa[Pa[kd.id].id]--; });
yb(hd.id, ed, dd, fd, id);
}
}
function yb(Vc, Wc, Xc, Yc, Zc) {
gb = gb.filter(function (_c) { return _c.g !== Xc; });
db.arvore(Xc, Wc, Yc).forEach(function (_c) { var $c = Yc[_c.para].q; gb.push({ g: Xc, de: Yc[_c.de].id, q: $c, S: _c.S, P: _c.inv ? _c.r.P.slice().reverse() : _c.r.P }); Pa[$c.id] = Zc; });
if (!Yc[Wc].fixo) Pa[Vc] = Zc;
}
function zb(Vc) { return gb.some(function (Wc) { return Wc.q.id === Vc; }); }
e(V.pontos).forEach(function (Vc) { if (Vc.circ) Ya[Vc.circ] = (Ya[Vc.circ] || 0) + 1; });
function Ab(Vc) { var Wc = []; Object.keys(Vc).sort(function (Xc, Yc) { return va(Yc) - va(Xc) || (Xc < Yc ? -1 : 1); }).forEach(function (Xc) { for (var Yc = 0; Yc < Wc.length; Yc++) if (Wc[Yc] + va(Xc) <= ea + 1e-9) { Wc[Yc] += va(Xc); return; } Wc.push(va(Xc)); }); return Wc.length; }
function Bb(Vc, Wc) { return Math.sqrt(Math.pow(Vc[0] - Wc[0], 2) + Math.pow(Vc[2] - Wc[2], 2)); }
function Cb(Vc) {
var Wc = Vc.caixaP, Xc = qa(Wc, Vc.amb)[1], Yc = [[Y.topo[0], Y.topo[2]], [Wc[0], Wc[2]]], Zc = kc(Wc, Xc, oa(Vc.amb)).W, _c = Bb(Y.topo, Wc) + Math.abs(Xc - Y.topo[1]);
if (!Zc || xc(Yc, oa(Vc.amb)) > 0.3) return null;
var $c = fc(Zc, Wc[0], Wc[2]), ad = mc(Zc, $c, Wc[1] + 0.026, Xc), bd = ad ? tb(Vc, Zc, $c, ad, Wc, Xc) : null; if (ad && bd == null) return null;
return { L: _c + (ad ? bd.m : Math.abs(Xc - Wc[1])), curvas: ad ? 2 + bd.curvas : 2, ate: _c, W: Zc };
}
function Db(Vc) { return Oa[Vc.id] + (Vc.ligado ? 0 : Ab(Vc.S)); }
function Eb() {
var Vc = X.ELETRODUTO, Wc = {}, Xc = {};
function Yc(Zc) { return Vc.trechoInterno_m - Zc * Vc.reducaoPorCurva_m - 0.25; }
e(V.pontos).forEach(function (Zc) {
if (Zc.kind !== "tue" || !Zc.circ || Ya[Zc.circ] !== 1 || !Pa[Zc.id] || za[Zc.id] || Qa[Zc.id] || eb[Zc.id]) return;
var _c = Cb(Zc), $c = va(Zc.circ) >= ea, ad = Pa[Zc.id], bd = ad.viaHub ? Wa[ad.viaHub] : ad; if (!_c) { if ($c) Oa[ad.id]++; return; }
if (_c.L > Yc(_c.curvas)) { if ($c) Oa[ad.id]++; if (_c.ate <= Yc(1)) (Xc[ad.id] = Xc[ad.id] || []).push({ q: Zc, pes: $c, L: _c.L, W: _c.W }); return; }
var cd = _c.L;
if ($c) { Xa[Zc.id] = { q: Zc }; return; }
if (!bd || bd.ligado) return;
(Wc[bd.id] = Wc[bd.id] || []).push({ q: Zc, dir: cd, hub: Bb(ad.p, Zc.caixaP) + Math.abs(ad.p[1] - Zc.caixaP[1]) });
});
Object.keys(Xa).forEach(function (Zc) { Fa.forEach(function (_c) { delete _c.S[Xa[Zc].q.circ]; }); });
Object.keys(Wc).forEach(function (Zc) {
var _c = Wa[Zc], $c = Wc[Zc].sort(function (gd, hd) { return (gd.dir - gd.hub) - (hd.dir - hd.hub) || (gd.q.id < hd.q.id ? -1 : 1); }), ad = null, bd = Bb(_c.p, Y.topo) + Math.abs(_c.p[1] - Y.topo[1]);
for (var cd = 0; cd <= $c.length; cd++) {
var dd = xa({}, _c.S), ed = 0; $c.forEach(function (gd, hd) { if (hd < cd) { delete dd[gd.q.circ]; ed += gd.dir; } else ed += gd.hub; });
var fd = Ab(dd); ed += fd * bd + 2 * Math.max(0, Oa[Zc] - cd + fd - Na);
if (!ad || ed < ad.c - 0.5) ad = { c: ed, m: cd };
}
$c.slice(0, ad.m).forEach(function (gd) { Xa[gd.q.id] = { q: gd.q }; Oa[Zc]--; Fa.forEach(function (hd) { delete hd.S[gd.q.circ]; }); });
});
Object.keys(Xc).forEach(function (Zc) {
var _c = Wa[Zc], $c = f(V.criterios && V.criterios.bocasMax && V.criterios.bocasMax.valor, 8);
Xc[Zc].sort(function (ad, bd) { return (bd.pes ? 1 : 0) - (ad.pes ? 1 : 0) || ad.L - bd.L || (ad.q.id < bd.q.id ? -1 : 1); }).forEach(function (ad) {
if (Db(_c) <= $c) return;
Xa[ad.q.id] = { q: ad.q, W: ad.W, comCaixa: true }; Oa[Zc]--; Fa.forEach(function (bd) { delete bd.S[ad.q.circ]; });
});
});
Fa = Fa.filter(function (Zc) {
if (!Zc.passagem || e(V.pontos).some(function (_c) { return Pa[_c.id] === Zc && !Xa[_c.id]; })) return true;
Z = Z.filter(function (_c) { return _c.id !== Zc.id; }); $ = $.filter(function (_c) { return _c.id !== Zc.id; }); return false;
});
}
function Fb() {
var Vc = {}, Wc = [], Xc = {}, Yc = {};
e(V.pontos).forEach(function (_c) {
var $c = Xa[_c.id] ? null : Pa[_c.id]; if (!$c || _c.luminaria || Qa[_c.id] || za[_c.id] || !_c.circ || zb(_c.id)) return;
var ad = $c.viaHub ? Wa[$c.viaHub] : $c, bd = {}; bd[_c.circ] = 1; if (fb[_c.id]) bd = xa({}, fb[_c.id].S);
var cd = (ad.ligado && !Fa.some(function (dd) { return dd.viaHub === ad.id; }) ? "=" + $c.id : ad.id) + "|" + Object.keys(bd).sort().join("+");
if (!Vc[cd]) { Vc[cd] = { r: cd.charAt(0) === "=" ? $c : ad, S: bd, it: [] }; Wc.push(cd); }
Vc[cd].it.push({ q: _c, nos: fb[_c.id] ? fb[_c.id].g.nos.map(function (dd) { return fb[_c.id].nos[dd]; }) : null });
});
Wc.sort(function (_c, $c) { return Vc[$c].it.length - Vc[_c].it.length || (_c < $c ? -1 : 1); });
Wc.forEach(function (_c) { var $c = Vc[_c]; if (wa($c.S) < ea || $c.it[0].nos) $c.it.forEach(function (ad) { Oa[Pa[ad.q.id].id]--; }); });
Wc.forEach(function (_c) { Zc(Vc[_c]); });
return bb ? Yc : Xc;
function Zc(_c) {
function $c(yd) { return !!ha[yd.amb] && (yd.pendente || yd.sanca || qa(yd.p, yd.amb)[1] - yd.p[1] <= 0.30); }
var ad = _c.r, bd = wa(_c.S) < ea, cd = Object.keys(_c.S).length, dd = {}, ed = [ad].concat(Fa.filter(function (yd) { return yd.viaHub === ad.id && $c(yd); })), fd = bd ? nb(ad) : [];
var gd = mb(ad, ed.concat(fd)); ed = ed.filter(function (yd) { return gd[yd.id]; }); fd = fd.filter(function (yd) { return e(gd[yd.id]).length; });
_c.it.forEach(function (yd) {
yd.c = {};
ed.forEach(function (zd) { (yd.nos || [{ q: yd.q }]).forEach(function (Ad) { var Bd = ob(Ad.q), Cd = Bb(zd.p, Ad.q.caixaP), Dd = Cd * (1 + _a * cd) + (Bd ? Bd.m * (Bd.peso + _a * cd) : 0); if (!yd.c[zd.id] || Dd < yd.c[zd.id].c - 1e-6) yd.c[zd.id] = { c: Dd, h: zd, n: Ad, m: Cd + (Bd ? Bd.m : 0) }; }); });
if (!yd.nos) fd.forEach(function (zd) { var Ad = Lc(yd.q, zd); if (Ad) yd.c[zd.id] = { c: Ad.m * (Ad.peso + _a * cd), s: zd, G: Ad, m: Ad.m }; });
});
fd = fd.filter(function (yd) { return _c.it.some(function (zd) { return zd.c[yd.id]; }); });
var hd = ed.concat(fd), id = hd.length, jd = [];
if (id > 1) ud();
var kd = vd([0]);
if (id > 1 && id <= 9) { for (var ld = 1; ld < (1 << (id - 1)); ld++) { var md = [0]; for (var nd = 1; nd < id; nd++) if (ld & (1 << (nd - 1))) md.push(nd); sd(vd(md)); } }
else if (id > 9) { for (var od = hd.map(function (yd, zd) { return zd; }), pd = vd(od), qd = true; qd && od.length > 1;) { qd = false; var rd = null; od.slice(1).forEach(function (yd) { var zd = vd(od.filter(function (Ad) { return Ad !== yd; })); if (zd && (!pd || zd.c < pd.c - 1e-6) && (!rd || zd.c < rd.t.c)) rd = { h: yd, t: zd }; }); if (rd) { od = od.filter(function (yd) { return yd !== rd.h; }); pd = rd.t; qd = true; } } sd(pd); }
xd();
function sd(yd) { if (yd && (!kd || yd.c < kd.c - 1e-6)) kd = yd; }
function td(yd) { return e(yd).reduce(function (zd, Ad) { return zd + Ad.L; }, 0); }
function ud() {
ed.forEach(function (Jd) { dd[Jd.id] = mb(Jd, hd); });
for (var yd = 0; yd < ed.length; yd++) for (var zd = yd + 1; zd < id; zd++) {
var Ad = hd[yd], Bd = hd[zd], Cd = dd[Ad.id][Bd.id], Dd = 0, Ed = 0, Fd = !!Cd;
if (Cd && ed.some(function (Jd) { return Jd !== Ad && Jd !== Bd && dd[Ad.id][Jd.id] && dd[Jd.id][Bd.id] && td(dd[Ad.id][Jd.id]) > 0.01 && td(dd[Jd.id][Bd.id]) > 0.01 && td(dd[Ad.id][Jd.id]) + td(dd[Jd.id][Bd.id]) <= td(Cd) + 1e-6; })) Fd = false;
if (Fd) { Cd.forEach(function (Jd) { var Kd = kb(Jd, _c.S); if (Kd == null) Fd = false; else { Dd += Kd; Ed += Kd + _a * Jd.L * cd; } }); }
if (Fd) jd.push({ i: yd, j: zd, c: Ed, m: Dd, vs: Cd });
if (!bd || zd >= ed.length || (Fd && !(Dd > 0)) || Ad.sanca || Bd.sanca) continue;
var Gd = Bb(Ad.p, Bd.p) + Math.abs(Ad.p[1] - Bd.p[1]), Hd = [Ad.p[0], Ad.p[2]], Id = [Bd.p[0], Bd.p[2]];
if (Gd < 0.30 || Gd > X.ELETRODUTO.trechoInterno_m - 2 * X.ELETRODUTO.reducaoPorCurva_m || (Fd && Gd > Dd - 0.10) || xc([Hd, Id], oa(Ad.amb)) > 0.3) continue;
if (ed.some(function (Jd) { if (Jd === Ad || Jd === Bd) return false; var Kd = ((Jd.p[0] - Hd[0]) * (Id[0] - Hd[0]) + (Jd.p[2] - Hd[1]) * (Id[1] - Hd[1])) / Math.pow(Bb(Ad.p, Bd.p), 2); return Kd > 0 && Kd < 1 && Math.abs((Jd.p[0] - Hd[0]) * (Id[1] - Hd[1]) - (Jd.p[2] - Hd[1]) * (Id[0] - Hd[0])) / Bb(Ad.p, Bd.p) < 0.20; })) continue;
jd.push({ i: yd, j: zd, c: Gd * (1 + _a * cd), m: Gd, novo: true });
}
jd.sort(function (Jd, Kd) { return Jd.c - Kd.c || Jd.i - Kd.i || Jd.j - Kd.j; });
}
function vd(yd) { var zd = wd(yd, null); for (var Ad = 0; zd && zd.cheia && Ad < 2; Ad++) { var Bd = wd(yd, zd.cheia); if (!Bd || Bd.c >= zd.c - 1e-6) break; zd = Bd; } return zd; }
function wd(yd, zd) {
var Ad = {}, Bd = {}, Cd = [], Dd = 0, Ed = {}, Fd; yd.forEach(function (Nd) { Ad[Nd] = 1; Bd[Nd] = Nd; });
function Gd(Nd) { while (Bd[Nd] !== Nd) Nd = Bd[Nd]; return Nd; }
function Hd(Nd) { return zd && Nd < ed.length && zd[hd[Nd].id] ? 2 : 0; }
if (yd.length > 1) {
var Id = jd.filter(function (Nd) { return Ad[Nd.i] && Ad[Nd.j]; }); if (zd) Id = Id.map(function (Nd) { return { e: Nd, c: Nd.c + (Nd.m > 0 ? Hd(Nd.i) + Hd(Nd.j) : 0) }; }).sort(function (Nd, Od) { return Nd.c - Od.c; }).map(function (Nd) { return Nd.e; });
Id.forEach(function (Nd) { var Od = Gd(Nd.i), Pd = Gd(Nd.j); if (Od !== Pd) { Bd[Pd] = Od; Cd.push(Nd); } }); if (Cd.length < yd.length - 1) return null;
}
var Jd = []; for (Fd = 0; Fd < _c.it.length; Fd++) { var Kd = null, Ld = 0; yd.forEach(function (Nd) { var Od = _c.it[Fd].c[hd[Nd].id]; if (Od && (!Kd || Od.c + Hd(Nd) < Ld - 1e-6)) { Kd = Od; Ld = Od.c + Hd(Nd); } }); if (!Kd) return null; Jd.push(Kd); Dd += Kd.c; if (Kd.h && bd) Ed[Kd.h.id] = (Ed[Kd.h.id] || 0) + 1; }
Cd.forEach(function (Nd) { Dd += Nd.c; if (Nd.m > 0) [Nd.i, Nd.j].forEach(function (Od) { if (Od < ed.length) Ed[hd[Od].id] = (Ed[hd[Od].id] || 0) + 1; }); });
var Md = null; ed.forEach(function (Nd) { var Od = Oa[Nd.id] + (Ed[Nd.id] || 0) + (Nd === ad && !ad.ligado ? Ab(ad.S) : 0) - Na; if (Od > 0) { Dd += 2 * Od; (Md = Md || {})[Nd.id] = 1; } });
return { c: Dd, esc: Jd, ar: Cd, bo: Ed, cheia: Md };
}
function xd() {
if (!kd) { _c.it.forEach(function (Dd) { Oa[Pa[Dd.q.id].id]++; }); return; }
var yd = {}, zd = {}, Ad = { 0: 1 }, Bd = kd.ar.slice(), Cd;
kd.ar.forEach(function (Dd) { yd[Dd.i] = (yd[Dd.i] || 0) + 1; yd[Dd.j] = (yd[Dd.j] || 0) + 1; }); kd.esc.forEach(function (Dd) { var Ed = (Dd.h || Dd.s).id; zd[Ed] = (zd[Ed] || 0) + 1; });
_c.it.forEach(function (Dd, Ed) {
var Fd = kd.esc[Ed], Gd = (Fd.h || Fd.s).id, Hd = hd.indexOf(Fd.h || Fd.s), Id = Hd > 0 && yd[Hd] === 1 ? kd.ar.filter(function (Kd) { return Kd.i === Hd || Kd.j === Hd; })[0] : null;
Xc[Dd.q.id] = Fd.m + (Id ? Id.m / zd[Gd] : 0) + (Fd.h && kd.cheia && kd.cheia[Gd] ? 2 : 0); Yc[Dd.q.id] = Fd.c + (Id ? Id.c / zd[Gd] : 0) + (Fd.h && kd.cheia && kd.cheia[Gd] ? 2 : 0);
if (Fd.s) { hb[Dd.q.id] = { s: Fd.s, G: Fd.G }; Pa[Dd.q.id] = ad; return; }
Pa[Dd.q.id] = Fd.h; if (!Dd.nos) return;
var Jd = fb[Dd.q.id]; delete fb[Dd.q.id]; fb[Fd.n.id] = Jd; yb(Fd.n.id, Jd.nos.indexOf(Fd.n), Jd.g, Jd.nos, Fd.h);
});
for (Cd = 0; Bd.length && Cd < 40; Cd++) Bd = Bd.filter(function (Dd) {
if (!Ad[Dd.i] && !Ad[Dd.j]) return true; var Ed = Ad[Dd.i] ? Dd.i : Dd.j, Fd = Ed === Dd.i ? Dd.j : Dd.i; Ad[Fd] = 1;
if (Dd.novo) ib.push({ pai: hd[Ed], filho: hd[Fd], S: xa({}, _c.S) }); else Dd.vs.forEach(function (Gd) { lb(Gd, _c.S); }); return false;
});
ed.forEach(function (Dd) { Oa[Dd.id] += kd.bo[Dd.id] || 0; });
}
}
}
if (cb && db) {
var Gb = Kb(); Eb(); var Hb = Fb(), Ib = Xa; Lb(Gb); xb(Hb, Ib);
} else if (cb) aa.push("O traçado pela parede não carregou (js/eleparede.js): as tomadas foram pelo teto.");
Eb(); Fb();
function Jb(Vc) { var Wc = {}; Object.keys(Vc).forEach(function (Xc) { Wc[Xc] = Vc[Xc]; }); return Wc; }
function Kb() { return { n: Jb(Oa), h: Jb(Pa), hubs: Fa.slice(), S: Fa.map(function (Vc) { return xa({}, Vc.S); }), L: Ta.map(function (Vc) { return { S: xa({}, Vc.S), nX: Vc.nX, nPar: Vc.nPar }; }), ops: Z.slice(), k: $.slice() }; }
function Lb(Vc) { Oa = Jb(Vc.n); Pa = Jb(Vc.h); Fa = Vc.hubs.slice(); Fa.forEach(function (Wc, Xc) { Wc.S = xa({}, Vc.S[Xc]); }); Ta.forEach(function (Wc, Xc) { Wc.S = Vc.L[Xc].S; Wc.nX = Vc.L[Xc].nX; Wc.nPar = Vc.L[Xc].nPar; }); Z = Vc.ops.slice(); $ = Vc.k.slice(); Xa = {}; hb = {}; ib = []; }
function Mb(Vc, Wc, Xc, Yc) {
var Zc = h(Vc, Wc); if (Zc < 0.01) return 0;
var _c = [(Wc[0] - Vc[0]) / Zc, (Wc[1] - Vc[1]) / Zc, (Wc[2] - Vc[2]) / Zc], $c = 0;
Xc.forEach(function (ad) {
var bd = [ad[1][0] - ad[0][0], ad[1][1] - ad[0][1], ad[1][2] - ad[0][2]], cd = Math.sqrt(bd[0] * bd[0] + bd[1] * bd[1] + bd[2] * bd[2]); if (cd < 0.01) return;
if (Math.abs(Math.abs((_c[0] * bd[0] + _c[1] * bd[1] + _c[2] * bd[2]) / cd) - 1) > 1e-3) return;
function dd(gd) { var hd = [gd[0] - Vc[0], gd[1] - Vc[1], gd[2] - Vc[2]], id = hd[0] * _c[0] + hd[1] * _c[1] + hd[2] * _c[2], jd = [hd[0] - _c[0] * id, hd[1] - _c[1] * id, hd[2] - _c[2] * id]; return { t: id, d: Math.sqrt(jd[0] * jd[0] + jd[1] * jd[1] + jd[2] * jd[2]) }; }
var ed = dd(ad[0]), fd = dd(ad[1]); if (ed.d > Yc || fd.d > Yc) return;
$c += Math.max(0, Math.min(Zc, Math.max(ed.t, fd.t)) - Math.max(0, Math.min(ed.t, fd.t)));
});
return $c;
}
function Nb(Vc, Wc, Xc, Yc) {
var Zc = h(Vc, Wc), _c = Math.ceil(Zc / 0.05), $c = 0; if (Zc < 0.05) return 0;
var ad = [(Wc[0] - Vc[0]) / Zc, (Wc[1] - Vc[1]) / Zc, (Wc[2] - Vc[2]) / Zc];
Xc.forEach(function (bd) {
var cd = [bd[1][0] - bd[0][0], bd[1][1] - bd[0][1], bd[1][2] - bd[0][2]], dd = Math.sqrt(cd[0] * cd[0] + cd[1] * cd[1] + cd[2] * cd[2]); if (dd < 0.05) return;
var ed = 1 - Math.abs((ad[0] * cd[0] + ad[1] * cd[1] + ad[2] * cd[2]) / dd); if (ed > 5e-3) return;
for (var fd = 0; fd <= _c; fd++) {
var gd = [Vc[0] + (Wc[0] - Vc[0]) * fd / _c, Vc[1] + (Wc[1] - Vc[1]) * fd / _c, Vc[2] + (Wc[2] - Vc[2]) * fd / _c];
var hd = Math.max(0, Math.min(1, ((gd[0] - bd[0][0]) * cd[0] + (gd[1] - bd[0][1]) * cd[1] + (gd[2] - bd[0][2]) * cd[2]) / (dd * dd)));
if (h(gd, [bd[0][0] + cd[0] * hd, bd[0][1] + cd[1] * hd, bd[0][2] + cd[2] * hd]) <= Yc) $c += Zc / (_c + 1);
}
});
return $c;
}
function Ob(Vc, Wc) { return wa(xa(Vc.S, Wc || {})) <= ea + 1e-9; }
function Pb(Vc, Wc, Xc, Yc) {
var Zc = h(Vc, Wc); if (!Ta.length || Zc < 0.01) return [[Vc, Wc]];
var _c = [(Wc[0] - Vc[0]) / Zc, (Wc[1] - Vc[1]) / Zc, (Wc[2] - Vc[2]) / Zc], $c = [];
function ad(jd) { if (jd <= 0.02 || jd >= Zc - 0.02) return true; var kd = [Vc[0] + _c[0] * jd, Vc[1] + _c[1] * jd, Vc[2] + _c[2] * jd]; return Ea.concat($, Fa).some(function (ld) { return ld.p && h(ld.p, kd) <= m; }); }
Ta.forEach(function (jd) {
var kd = jd.s, ld = [kd[1][0] - kd[0][0], kd[1][1] - kd[0][1], kd[1][2] - kd[0][2]], md = Math.sqrt(ld[0] * ld[0] + ld[1] * ld[1] + ld[2] * ld[2]); if (md < 0.01) return;
if (Math.abs(Math.abs((_c[0] * ld[0] + _c[1] * ld[1] + _c[2] * ld[2]) / md) - 1) > 1e-3) return;
function nd(sd) { var td = [sd[0] - Vc[0], sd[1] - Vc[1], sd[2] - Vc[2]], ud = td[0] * _c[0] + td[1] * _c[1] + td[2] * _c[2], vd = [td[0] - _c[0] * ud, td[1] - _c[1] * ud, td[2] - _c[2] * ud]; return { t: ud, d: Math.sqrt(vd[0] * vd[0] + vd[1] * vd[1] + vd[2] * vd[2]) }; }
var od = nd(kd[0]), pd = nd(kd[1]); if (od.d > l || pd.d > l) return;
var qd = Math.max(0, Math.min(od.t, pd.t)), rd = Math.min(Zc, Math.max(od.t, pd.t)); if (rd - qd > 0.02) $c.push({ lo: qd, hi: rd, lig: jd, cabe: Ob(jd, Xc) && ad(qd) && ad(rd) });
});
if (!$c.length) return [[Vc, Wc]];
$c.sort(function (jd, kd) { return jd.lo - kd.lo; });
var bd = [], cd = 0, dd = false, ed = null;
var fd = l - 0.002;
function gd(jd) { return [Vc[0] + _c[0] * jd, Vc[1] + _c[1] * jd, Vc[2] + _c[2] * jd]; }
var hd = Math.abs(_c[1]) > 0.9 ? (Y && Y.u ? [Y.u[0], 0, Y.u[1]] : [1, 0, 0]) : [-_c[2], 0, _c[0]], id = Math.sqrt(hd[0] * hd[0] + hd[2] * hd[2]) || 1; hd = [hd[0] / id, 0, hd[2] / id];
$c.forEach(function (jd) {
if (jd.cabe) {
if (jd.lo - cd > (cd === 0 && i(Vc, jd.lig.s) <= fd ? 0.025 : 0.005)) bd.push([gd(cd), gd(jd.lo)]);
jd.lig.S = xa(jd.lig.S, Xc || {});
if (jd.hi > cd) { dd = true; ed = jd.lig; }
cd = Math.max(cd, jd.hi); return;
}
if (jd.hi <= cd + 0.005) return;
var kd = Math.max(cd, jd.lo - 0.10), ld = Math.min(Zc, jd.hi + 0.10), md = (ld - kd) / 3, nd = Math.min(kd < 1e-6 ? m + 0.05 : 0.10, md), od = Yc && ld > Zc - 0.10, pd = od ? 0 : Math.min(ld > Zc - 1e-6 ? m + 0.05 : 0.10, md); if (od) ld = Zc;
var qd = [[1, 1], [-1, 1], [1, 2], [-1, 2]], rd = null;
qd.forEach(function (vd) {
if (rd) return;
var wd = vd[0] * vd[1] * n, xd = [hd[0] * wd, 0, hd[2] * wd], yd = gd(kd + nd), zd = gd(ld - pd);
yd = [yd[0] + xd[0], yd[1], yd[2] + xd[2]]; zd = [zd[0] + xd[0], zd[1], zd[2] + xd[2]];
if (!Mb(yd, zd, Ta.map(function (Ad) { return Ad.s; }).concat(Za), l)) rd = [yd, zd];
});
if (!rd) { var sd = n, td = gd(kd + nd), ud = gd(ld - pd); rd = [[td[0] + hd[0] * sd, td[1], td[2] + hd[2] * sd], [ud[0] + hd[0] * sd, ud[1], ud[2] + hd[2] * sd]]; }
if (kd - cd > 0.005) bd.push([gd(cd), gd(kd)]);
bd.push([gd(kd), rd[0]], [rd[0], rd[1]]); if (od) bd.fim = rd[1]; else bd.push([rd[1], gd(ld)]);
cd = ld; dd = false;
});
if (Zc - cd > (dd && i(Wc, ed.s) <= fd ? 0.025 : 0.005)) bd.push([gd(cd), Wc]);
return bd;
}
function Qb(Vc, Wc) { var Xc = Bb(Vc, Wc), Yc = Math.abs(Vc[1] - Wc[1]); return Xc >= 0.10 && Yc >= 0.10 && Yc <= Xc * Math.tan((d("diagonalGraus") + 5) * Math.PI / 180); }
function Rb(Vc, Wc, Xc, Yc, Zc) {
if (h(Wc, Xc) < 0.005) return null;
var _c = ga(Vc);
var $c = { op: "trecho", id: _c, sistema: "eletrica", material: ua(Yc), dn: 20, p1: k(Wc), p2: k(Xc), aplicacao: Yc, curvaDN: Yc === "parede" && Qb(Wc, Xc) ? d("diagonalRaio") : d("raioCurva") };
Z.push($c); var ad = { id: _c, op: $c, L: h(Wc, Xc), apl: Yc, circuitos: Object.keys(Zc || {}).sort() }; _.push(ad); Za.push([Wc, Xc]);
da[_c] = ad.circuitos;
return $c;
}
var Sb = X.ELETRODUTO;
function Tb(Vc, Wc, Xc) {
if (!Vc) return 0; var Yc = h(Wc, Xc) || 1, Zc = Vc[0] * (Xc[0] - Wc[0]) / Yc + Vc[1] * (Xc[1] - Wc[1]) / Yc + Vc[2] * (Xc[2] - Wc[2]) / Yc;
return Math.acos(Math.max(-1, Math.min(1, Zc))) / (Math.PI / 2);
}
function Ub(Vc, Wc, Xc, Yc, Zc) {
var _c = Vc, $c = 1; function ad(Dd) { return Object.keys(ca).some(function (Ed) { return Ed.indexOf(Dd + "-") === 0 && /^\d/.test(Ed.slice(Dd.length + 1)); }); }
while (ad(_c)) _c = Vc + "-r" + (++$c);
if (la.length) {
var bd = [Wc[0]], cd = [], dd = {};
for (var ed = 0; ed + 1 < Wc.length; ed++) {
var fd = Xc[ed], gd = I(Wc[ed], Wc[ed + 1], la, function (Dd) { return K(ia, Ha, fd, Dd, Zc); });
gd.bate.forEach(function (Dd) { dd[Dd.id] = 1; });
for (var hd = 1; hd < gd.P.length; hd++) { bd.push(gd.P[hd]); cd.push(fd); }
}
Wc = bd; Xc = cd; dd = Object.keys(dd).sort();
if (dd.length) aa.push("O eletroduto " + Vc.replace(/^elec-/, "") + " encosta em " + (dd.length === 1 ? "tubo de outra instalação (" : dd.length + " tubos de outra instalação (") + dd.slice(0, 3).join(", ") + (dd.length > 3 ? "…" : "") + ") e não há folga para passar por cima nem por baixo: desvie um dos dois.");
}
function id(Dd) { return Sb.trechoInterno_m - Sb.reducaoPorCurva_m * Dd; }
function jd(Dd, Ed, Fd) {
if ($.concat(Ea).some(function (Id) { return Id.p && h(Id.p, Dd) <= (Id.parede ? 0.06 : 0.10); })) return;
var Gd = Ed === "parede" && jc(Dd, Dd[1] - 0.05) > Dd[1] + 0.15;
var Hd = ga("elecp-" + Vc.replace(/^elec-/, ""));
Z.push({ op: "peca", id: Hd, peca: Gd ? "caixa_4x4" : "caixa_octogonal", sistema: "eletrica", material: "pvc", x: g(Dd[0]), y: g(Dd[1]), z: g(Dd[2]), rotY: 0 });
$.push({ id: Hd, motivo: Fd, p: Dd.slice(), parede: Gd });
}
var kd = [], ld = 0, md = 0, nd = 0, od = null;
function pd(Dd) { return h(Dd[0], Dd[1]) < 0.08 && Fa.some(function (Ed) { return [Dd[0], Dd[1]].every(function (Fd) { return Math.sqrt(Math.pow(Fd[0] - Ed.p[0], 2) + Math.pow(Fd[2] - Ed.p[2], 2)) <= 0.06 && Math.abs(Fd[1] - Ed.p[1]) <= 0.07; }); }); }
function qd(Dd, Ed, Fd, Gd) { var Hd = Pb(Dd, Ed, Yc, Gd), Id = Hd.length !== 1 || Hd[0][0] !== Dd || Hd[0][1] !== Ed; Hd.forEach(function (Jd) { if (Id && pd(Jd)) return; var Kd = Rb(_c + "-" + (md++), Jd[0], Jd[1], Fd, Yc); if (Kd) { kd.push(Kd); ld += h(Jd[0], Jd[1]); } }); return Hd.fim || null; }
for (var rd = 0; rd + 1 < Wc.length; rd++) {
var sd = Wc[rd], td = Wc[rd + 1], ud = h(sd, td), vd = Xc[rd]; if (ud < 0.005) continue;
var wd = kd.length ? nd + Tb(od, sd, td) : 0;
if (kd.length && (ld + ud > id(wd) + 1e-9 || wd > Sb.curvasMax + 0.01)) {
var xd = (Math.round(wd * 10) / 10).toString().replace(".", ",");
jd(sd, vd, "trecho contínuo de " + (Math.round((ld + ud) * 100) / 100) + " m com " + xd + " curva(s) de 90° passaria do limite (" + (Math.round(id(wd) * 10) / 10) + " m; no máximo " + Sb.curvasMax + " curvas — " + X.n5410(Sb.item) + ")");
kd = []; ld = 0; wd = 0;
}
nd = wd; od = [(td[0] - sd[0]) / ud, (td[1] - sd[1]) / ud, (td[2] - sd[2]) / ud];
if (ud > id(0) + 1e-9) {
var yd = Math.ceil(ud / id(0) - 1e-9), zd = sd;
if (kd.length) jd(sd, vd, "antes da reta longa (" + X.n5410(Sb.item) + ")");
for (var Ad = 1; Ad <= yd; Ad++) {
var Bd = [sd[0] + (td[0] - sd[0]) * Ad / yd, sd[1] + (td[1] - sd[1]) * Ad / yd, sd[2] + (td[2] - sd[2]) * Ad / yd];
kd = []; ld = 0; nd = 0; qd(zd, Bd, vd);
if (Ad < yd) jd(Bd, vd, "reta de " + (Math.round(ud * 100) / 100) + " m sem caixa passaria de " + id(0) + " m (" + X.n5410(Sb.item) + ")");
zd = Bd;
}
continue;
}
var Cd = qd(sd, td, vd, rd + 2 < Wc.length && h(td, Wc[rd + 2]) > 0.30);
if (Cd) { Wc = Wc.slice(); Wc[rd + 1] = Cd; }
}
}
Vb();
function Vb() {
var Vc = f(V.criterios && V.criterios.bocasMax && V.criterios.bocasMax.valor, 8);
Fa.slice().forEach(function (Wc) {
if (Wc.sanca || !ha[Wc.amb]) return;
for (var Xc = 0; Xc < 3 && Db(Wc) > Vc; Xc++) {
var Yc = Wc.viaHub ? Wa[Wc.viaHub] : Wc, Zc = {}; if (!Yc || Yc.ligado) return;
function noTetoDele(id) { return id.circ && !id.luminaria && !Xa[id.id] && !Qa[id.id] && !za[id.id] && !hb[id.id] && !fb[id.id] && !zb(id.id) && id.caixaP; }
e(V.pontos).forEach(function (id) { if (Pa[id.id] === Wc && noTetoDele(id) && va(id.circ) < ea) (Zc[id.circ] = Zc[id.circ] || []).push(id); });
var _c = Object.keys(Zc).filter(function (id) { return Zc[id].length >= 2; }).sort(function (id, jd) { return Zc[jd].length - Zc[id].length || (id < jd ? -1 : 1); })[0]; if (!_c) return;
var $c = Zc[_c], ad = ha[Wc.amb], bd = 0, cd = 0; $c.forEach(function (id) { bd += id.caixaP[0] / $c.length; cd += id.caixaP[2] / $c.length; });
var dd = null, ed = [0.25, 0.4, 0.15, 0.55, 0.05].map(function (id) { return [bd + (Wc.p[0] - bd) * id, cd + (Wc.p[2] - cd) * id]; });
$c.forEach(function (id) { [0.5, 0.35, 0.2].forEach(function (jd) { ed.push([id.caixaP[0] + (Wc.p[0] - id.caixaP[0]) * jd, id.caixaP[2] + (Wc.p[2] - id.caixaP[2]) * jd]); }); });
ed.some(function (id) {
var jd = qa([id[0], 0, id[1]], Wc.amb);
if (!q([jd[0], jd[2]], e(ad.pts).map(p)) || Ea.some(function (kd) { return !kd.parede && h(kd.p, jd) < 0.6; }) || Fa.some(function (kd) { return h(kd.p, jd) < 0.6; })) return false;
dd = jd; return true;
}); if (!dd) return;
var fd = ga("elecp-" + Wc.amb), gd = {}; gd[_c] = 1;
Z.push({ op: "peca", id: fd, peca: "caixa_octogonal", sistema: "eletrica", material: "pvc", x: g(dd[0]), y: g(dd[1]), z: g(dd[2]), rotY: 0 });
$.push({ id: fd, motivo: "caixa de passagem no teto: a caixa da luminária passaria de " + Vc + " eletrodutos" });
var hd = { id: fd, caixa: fd, p: dd, amb: Wc.amb, pav: Wc.pav, ligado: false, passagem: true, S: gd }; Fa.push(hd); Wa[fd] = hd; Oa[fd] = $c.length; Oa[Wc.id] -= $c.length;
$c.forEach(function (id) { Pa[id.id] = hd; });
if (!e(V.pontos).some(function (id) { var jd = Pa[id.id]; return id.circ === _c && !Xa[id.id] && jd && jd !== hd && (jd === Yc || jd.viaHub === Yc.id); })) delete Yc.S[_c];
}
});
}
var Wb = [];
function Xb(Vc) { var Wc = []; var Xc = Vc; while (Xc && Xc.aresta) { Wc.push(Xc.aresta); Xc = Xc.aresta.pai; } return Wc; }
var Yb = Fa.filter(function (Vc) { return !Vc.ligado && Object.keys(Vc.S).length; });
Fa.forEach(function (Vc) { if (!Vc.ligado && !Object.keys(Vc.S).length) Vc.semCircuito = true; });
var Zb = [];
function _b(Vc, Wc) { return Math.sqrt(Math.pow(Vc[0] - Wc[0], 2) + Math.pow(Vc[2] - Wc[2], 2)); }
function $b(Vc) { return _b(Vc.p, Y.p) + Math.abs(Vc.p[1] - Y.topo[1]) + 0.5; }
while (Yb.length) {
var ac = null;
Yb.forEach(function (Vc) {
var Wc = $b(Vc); if (!ac || Wc < ac.c) ac = { h: Vc, de: null, c: Wc };
if (wa(Vc.S) > ea) return;
Zb.forEach(function (Xc) {
if (Xc.terminal || Xc.pav !== Vc.pav || Oa[Xc.id] + 2 > f(V.criterios && V.criterios.bocasMax && V.criterios.bocasMax.valor, 8)) return;
var Yc = Xb(Xc), Zc = Yc.every(function ($c) { return wa(xa($c.S, Vc.S)) <= ea; });
if (!Zc) return;
var _c = _b(Vc.p, Xc.p) + Math.abs(Vc.p[1] - Xc.p[1]);
if (_c < ac.c - 1e-9) ac = { h: Vc, de: Xc, c: _c };
});
});
var bc = ac.h;
if (ac.de) {
var cc = { pai: ac.de, filho: bc, S: xa({}, bc.S) }; Wb.push(cc); bc.aresta = cc;
Xb(ac.de).forEach(function (Vc) { Vc.S = xa(Vc.S, bc.S); }); Oa[ac.de.id]++;
} else {
var dc = Object.keys(bc.S).sort(function (Vc, Wc) { return va(Wc) - va(Vc) || (Vc < Wc ? -1 : 1); }), ec = [];
dc.forEach(function (Vc) { var Wc = ec.filter(function (Xc) { return wa(Xc) + va(Vc) <= ea; })[0]; if (!Wc) { Wc = {}; ec.push(Wc); } Wc[Vc] = 1; });
ec.forEach(function (Vc, Wc) { var Xc = { pai: null, filho: bc, S: Vc, paralelo: Wc }; Wb.push(Xc); if (Wc === 0) bc.aresta = Xc; });
if (ec.length > 1) bc.terminal = true;
}
bc.ligado = true; Zb.push(bc); Yb.splice(Yb.indexOf(bc), 1);
}
function fc(Vc, Wc, Xc) { return (Wc - Vc.c[0]) * Vc.u[0] + (Xc - Vc.c[1]) * Vc.u[1]; }
function gc(Vc, Wc, Xc) { return (Wc - Vc.c[0]) * Vc.n[0] + (Xc - Vc.c[1]) * Vc.n[1]; }
function hc(Vc, Wc, Xc) { var Yc = Math.max(0, Math.abs(fc(Vc, Wc, Xc)) - Vc.h), Zc = Math.max(0, Math.abs(gc(Vc, Wc, Xc)) - Vc.e); return Math.sqrt(Yc * Yc + Zc * Zc); }
function ic(Vc, Wc, Xc) { return [Vc.c[0] + Vc.u[0] * Wc + Vc.n[0] * Xc, Vc.c[1] + Vc.u[1] * Wc + Vc.n[1] * Xc]; }
function jc(Vc, Wc) {
var Xc = [];
Ha.forEach(function (_c) { if (hc(_c, Vc[0], Vc[2]) <= 0.10 + 1e-9) Xc.push([_c.y0, _c.y1]); });
Xc.sort(function (_c, $c) { return _c[0] - $c[0]; });
var Yc = Wc;
for (var Zc = 0; Zc < Xc.length; Zc++) { if (Xc[Zc][0] > Yc + 0.02) break; Yc = Math.max(Yc, Xc[Zc][1]); }
return Yc;
}
function kc(Vc, Wc, Xc) {
var Yc = null;
Ha.forEach(function (_c) { if (Vc[1] < _c.y0 - 0.05 || Vc[1] > _c.y1 + 0.05) return; var $c = hc(_c, Vc[0], Vc[2]); if ($c <= 0.10 + 1e-9 && (!Yc || $c < Yc.d)) Yc = { W: _c, d: $c }; });
if (!Yc) return { W: null, baixa: null };
var Zc = jc(Vc, Math.max(Yc.W.y0, Math.min(Vc[1], Yc.W.y1)));
return Zc >= Math.min(Wc - 0.15, Xc + 2.20) - 1e-9 ? { W: Yc.W, baixa: null } : { W: null, baixa: Yc.W };
}
function lc() {
if (ma) return ma; ma = [];
Ha.forEach(function (Vc) {
ka.forEach(function (Wc) {
if (Wc.tipo !== "pilar") return; var Xc = y(Wc.o), Yc = Xc.map(function (ad) { return fc(Vc, ad[0], ad[1]); }), Zc = Xc.map(function (ad) { return gc(Vc, ad[0], ad[1]); }), _c = Math.min.apply(null, Yc), $c = Math.max.apply(null, Yc);
if (Math.max.apply(null, Zc) < -Vc.e + 0.01 || Math.min.apply(null, Zc) > Vc.e - 0.01 || $c < -Vc.h || _c > Vc.h || Wc.y1 < Vc.y0 + 0.05 || Wc.y0 > Vc.y1 - 0.05) return;
ma.push({ id: Wc.id, tipo: "pilar", parede: Vc.w.id, t: (_c + $c) / 2, largura: $c - _c, peitoril: Wc.y0 - Vc.y0, altura: Wc.y1 - Wc.y0 });
});
la.forEach(function (Wc) {
if (Math.abs(Wc.a[1] - Wc.b[1]) < 0.9 * h(Wc.a, Wc.b) || Math.abs(gc(Vc, Wc.a[0], Wc.a[2])) > Vc.e || Math.abs(fc(Vc, Wc.a[0], Wc.a[2])) > Vc.h) return;
ma.push({ id: Wc.id, tipo: "tubo", parede: Vc.w.id, t: fc(Vc, Wc.a[0], Wc.a[2]), largura: Math.max(0.005, 2 * (Wc.r + v + d("folgaTubo")) - 0.10), peitoril: Math.min(Wc.a[1], Wc.b[1]) - Vc.y0, altura: Math.abs(Wc.a[1] - Wc.b[1]) });
});
});
return ma;
}
function mc(Vc, Wc, Xc, Yc, Zc) {
var _c = Math.min(Xc, Yc), $c = Math.max(Xc, Yc), ad = Zc == null ? 0.05 : Zc;
return e(W.vaos).concat(ka.length || la.length ? lc() : []).filter(function (bd) {
if (bd.parede !== Vc.w.id) return false;
var cd = Vc.y0 + f(bd.peitoril, 0), dd = cd + f(bd.altura, 0);
return Math.abs(Wc - f(bd.t, 0)) < f(bd.largura, 0) / 2 + ad && $c > cd + 0.01 && _c < dd - 0.01;
})[0] || null;
}
function nc(Vc, Wc, Xc, Yc, Zc, _c) { var $c = ic(Vc, Wc, Xc); return Mb([$c[0], Yc, $c[1]], [$c[0], Zc, $c[1]], Za.concat(Ta.map(function (ad) { return ad.s; })), _c || 0.025) > 0.05; }
function oc(Vc, Wc, Xc, Yc, Zc) { return nc(Vc, Wc, Xc, Yc, Zc, n - 0.002); }
function pc(Vc, Wc, Xc, Yc, Zc, _c) {
var $c = [], ad = f(Xc.largura, 0) / 2 + 0.10;
[-1, 1].forEach(function (bd) { var cd = f(Xc.t, 0) + bd * ad; if ((cd - Wc) * bd < na) cd = Wc + bd * na; for (var dd = 0; dd < (_c == null ? 1 : 5); dd++) $c.push(cd + bd * dd * n); });
$c = $c.sort(function (bd, cd) { return Math.abs(bd - Wc) - Math.abs(cd - Wc); }).filter(function (bd) { return Math.abs(bd) <= Vc.h - 0.05 && !mc(Vc, bd, Yc, Zc, 0.02); });
if (!$c.length) return null;
return _c == null ? $c[0] : ($c.filter(function (bd) { return !oc(Vc, bd, _c, Yc, Zc); })[0] || $c[0]);
}
function qc(Vc, Wc, Xc, Yc, Zc, _c) {
var $c = [], ad = d("rasgoMax"), bd = pc(Vc, Wc, Xc, Yc, Zc, _c);
function cd(dd) { if (Math.abs(dd) <= Vc.h - 0.05 && Math.abs(dd - Wc) >= na - 1e-9 && Math.abs(dd - Wc) <= ad && !mc(Vc, dd, Yc, Zc, d("rasgoFolgaVao") - 0.002) && (_c == null || !oc(Vc, dd, _c, Yc, Zc))) $c.push(dd); }
e(W.vaos).concat(ka.length || la.length ? lc() : [], Y && Y.p && Math.abs(gc(Vc, Y.p[0], Y.p[2])) <= Vc.e + 0.10 ? [{ parede: Vc.w.id, t: fc(Vc, Y.p[0], Y.p[2]), largura: f(Y.largura, 0.4) }] : []).forEach(function (dd) {
if (dd.parede !== Vc.w.id) return; var ed = f(dd.largura, 0) / 2 + 0.10;
[-1, 1].forEach(function (fd) { for (var gd = 0; gd < (_c == null ? 1 : 5); gd++) cd(f(dd.t, 0) + fd * (ed + gd * n)); });
});
$c.sort(function (dd, ed) { return Math.abs(dd - Wc) - Math.abs(ed - Wc) || dd - ed; });
return (bd == null ? [] : [bd]).concat($c.filter(function (dd) { return bd == null || Math.abs(dd - bd) > 1e-6; }));
}
function rc(Vc, Wc, Xc) {
var Yc = null;
Ha.forEach(function (Zc) {
if (Zc.y0 > Wc + 0.10 || Zc.y1 < Wc + 2.2) return;
if (Xc && Zc.w.id === Xc.w.id) return;
var _c = Math.max(-Zc.h + 0.05, Math.min(Zc.h - 0.05, fc(Zc, Vc[0], Vc[2]))), $c = (gc(Zc, Vc[0], Vc[2]) >= 0 ? 1 : -1) * Zc.e;
var ad = mc(Zc, _c, Wc + 0.05, Wc + 2.0, 0.02); if (ad) { _c = qc(Zc, _c, ad, Wc + 0.05, Wc + 2.0)[0]; if (_c == null) return; }
var bd = ic(Zc, _c, $c), cd = Math.sqrt(Math.pow(bd[0] - Vc[0], 2) + Math.pow(bd[1] - Vc[2], 2));
if (!Yc || cd < Yc.d) Yc = { W: Zc, s: _c, t: $c, p: bd, d: cd };
});
return Yc;
}
function sc(Vc) { return function (Wc, Xc) { for (var Yc = 0; Yc < Ma.length; Yc++) { var Zc = Ma[Yc]; if (Math.abs(f(Zc.base, 0) - Vc) <= 0.3 && (La ? La.dentro([Wc, Xc], Zc.pts) : q([Wc, Xc], Zc.pts))) { var _c = ia.dominante(Zc, f(Zc.base, 0)), $c = ia.estende(_c, Wc, Xc); if ($c) return { S: $c }; if (_c) ra(Zc, true); return { id: Zc.id, y: f(Zc.base, 0) + f(Zc.pe, 2.6) }; } } return null; }; }
function tc(Vc) { return function (Wc, Xc) { return Ha.some(function (Yc) { return Yc.y1 >= Vc + 2.0 && Yc.y0 <= Vc + 0.5 && hc(Yc, Wc, Xc) <= 0.001; }); }; }
function uc(Vc, Wc, Xc, Yc, Zc) { return Ha.some(function (_c) { return Math.min(_c.y1, Yc) - Math.max(_c.y0, Xc) >= Math.min(0.05, (Yc - Xc) / 2) && hc(_c, Vc, Wc) <= Zc + 1e-9; }); }
var vc = { pilar: "o pilar ", viga: "a viga ", abertura: "a abertura da laje " };
function wc(Vc, Wc, Xc, Yc, Zc, _c, $c) {
var ad = null, bd = null, cd = Ta.filter(function (ld) { return !Ob(ld, Yc); }).map(function (ld) { return ld.s; });
var dd = [Vc[0], Vc[2]], ed = [Wc[0], Wc[2]], fd = $c || {};
var gd = [[0, 0]];
if (fd.ini) gd.push([1, 0], [-1, 0], [2, 0], [-2, 0]);
if (fd.fim) gd.push([0, 1], [0, -1], [0, 2], [0, -2]);
if (fd.ini && fd.fim) gd.push([1, 1], [-1, -1], [1, -1], [-1, 1]);
if (fd.jogIni) gd.push([0, 0, 1], [0, 0, -1], [0, 0, 2], [0, 0, -2]);
function hd(ld, md) { var nd = ld[md], od = ld[md + 1], pd = Math.sqrt(Math.pow(od[0] - nd[0], 2) + Math.pow(od[1] - nd[1], 2)) || 1; return [-(od[1] - nd[1]) / pd, (od[0] - nd[0]) / pd]; }
function id(ld, md, nd) {
if (Math.abs(ld[0] - md[0]) < 0.005 && Math.abs(ld[1] - md[1]) < 0.005) return [ld, ld];
if (Math.abs(ld[0] - md[0]) < 0.01 || Math.abs(ld[1] - md[1]) < 0.01) return [ld, md];
return nd === "z" ? [ld, [ld[0], md[1]], md] : [ld, [md[0], ld[1]], md];
}
var jd = Math.abs(dd[0] - ed[0]) < 0.01 || Math.abs(dd[1] - ed[1]) < 0.01, kd = yc(dd, ed);
(jd ? ["d", "c"] : ["d", "c", "x", "z"]).forEach(function (ld) {
if (ld === "c" && !bd) return;
var md = ld === "c" ? bd : (ld === "d" ? (kd < 0.005 ? [dd, dd] : [dd, ed]) : id(dd, ed, ld));
gd.forEach(function (nd) {
var od = dd, pd = ed;
if (nd[0]) { if (md.length < 2 || yc(md[0], md[1]) < 0.3) return; var qd = hd(md, 0); od = [dd[0] + qd[0] * nd[0] * n, dd[1] + qd[1] * nd[0] * n]; }
if (nd[1]) { var rd = md.length; if (rd < 2 || yc(md[rd - 2], md[rd - 1]) < 0.3) return; var sd = hd(md, rd - 2); pd = [ed[0] + sd[0] * nd[1] * n, ed[1] + sd[1] * nd[1] * n]; }
var td = nd[0] || nd[1] ? (ld === "c" ? [od].concat(md.slice(1, -1), [pd]) : (ld === "d" ? [od, pd] : id(od, pd, ld))) : md;
if (nd[2]) {
if (md.length < 2 || yc(md[0], md[1]) < 0.3) return;
var ud = hd(md, 0), vd = nd[2] * n, wd = [dd[0] + ud[0] * vd, dd[1] + ud[1] * vd], xd = [md[1][0] + ud[0] * vd, md[1][1] + ud[1] * vd];
td = md.length === 2 ? [dd, wd, xd, md[1]] : [dd, wd, xd].concat(md.slice(2));
if (ld === "d") { var yd = [(ed[0] - dd[0]) / (kd || 1), (ed[1] - dd[1]) / (kd || 1)]; td = [dd, [wd[0] + yd[0] * 0.30, wd[1] + yd[1] * 0.30], ed]; }
}
var zd = ia ? ia.drapear(td, Xc, _c, { fallback: sc(Xc), parede: uc, neutro: tc(Xc) }) : null;
if (!zd || !zd.P.length) zd = { P: td.map(function (Md) { return [Md[0], _c, Md[1]]; }), sup: td.slice(1).map(function () { return null; }) };
var Ad = ka.length && kd > 0.005 ? F(zd.P, ka) : [];
if (ld === "d" && !nd[0] && !nd[1] && !nd[2] && Ad.length) {
var Bd = zd.P.map(function (Md) { return Md[1]; }), Cd = Math.min.apply(null, Bd), Dd = Math.max.apply(null, Bd);
bd = D(dd, ed, ka.filter(function (Md) { return Md.y0 < Dd && Md.y1 > Cd; }).map(function (Md) { return Md.P; }));
if (bd && bd.length < 3) bd = null;
}
zd.bate = Ad;
var Ed = (Zc || []).concat(zd.P), Fd = 0.01 * (Math.abs(nd[0]) + Math.abs(nd[1])) + 0.015 * Math.abs(nd[2] || 0);
for (var Gd = 1, Hd = 0; Gd < td.length; Gd++) Hd += yc(td[Gd - 1], td[Gd]);
Fd += Math.max(0, Hd - kd) + (ld === "d" || ld === "c" ? 0 : 1) + 5 * xc(td, Xc);
Ad.forEach(function (Md) { Fd += Md.tipo === "viga" ? 2 : 8; });
var Id = 0;
for (var Jd = 1; Jd < Ed.length; Jd++) { var Kd = Mb(Ed[Jd - 1], Ed[Jd], Za, 0.02), Ld = Mb(Ed[Jd - 1], Ed[Jd], cd, l); Fd += Math.max(Kd, Nb(Ed[Jd - 1], Ed[Jd], Za, 0.02)) + 10 * Ld; Id += Kd + Ld; }
if (!ad || Fd < ad.sc - 1e-6) ad = { sc: Fd, D: zd, so: Id };
});
});
ad.D.sobre = ad.so;
return ad.D;
}
function xc(Vc, Wc) {
var Xc = tc(Wc), Yc = 0;
for (var Zc = 1; Zc < Vc.length; Zc++) {
var _c = yc(Vc[Zc - 1], Vc[Zc]), $c = Math.max(1, Math.ceil(_c / 0.15));
for (var ad = 0; ad < $c; ad++) {
var bd = Vc[Zc - 1][0] + (Vc[Zc][0] - Vc[Zc - 1][0]) * (ad + 0.5) / $c, cd = Vc[Zc - 1][1] + (Vc[Zc][1] - Vc[Zc - 1][1]) * (ad + 0.5) / $c;
if ((ia && ia.em(bd, cd, Wc)) || Xc(bd, cd)) continue;
if (!Ma.some(function (dd) { return Math.abs(f(dd.base, 0) - Wc) <= 0.3 && (La ? La.dentro([bd, cd], dd.pts) : q([bd, cd], dd.pts)); })) Yc += _c / $c;
}
}
return Yc;
}
function yc(Vc, Wc) { return Math.sqrt(Math.pow(Wc[0] - Vc[0], 2) + Math.pow(Wc[1] - Vc[1], 2)); }
function zc(Vc, Wc, Xc) {
if (Vc && e(Vc.bate).length) aa.push("O eletroduto de " + Wc + " até " + Xc + " cruza " + Vc.bate.map(function (Yc) { return vc[Yc.tipo] + Yc.id; }).join(", ") + ": não achei caminho livre em volta" + (Vc.bate.some(function (Yc) { return Yc.tipo === "viga"; }) ? " (furo em viga só com o projeto estrutural)" : "") + ". Mude o caminho à mão ou mova a caixa.");
if (Vc && Vc.sobre > 0.05) aa.push("O eletroduto de " + Wc + " até " + Xc + " corre " + (Math.round(Vc.sobre * 100) / 100) + " m no mesmo eixo de outro (a caixa de saída está cheia): ponha uma caixa de passagem ou ajuste à mão.");
}
function Ac(Vc, Wc, Xc) { if (Vc[Wc] && Vc[Wc][1] !== Xc[1] && Bc(Vc[Wc], Xc)) Vc[Wc] = [Vc[Wc][0], Xc[1], Vc[Wc][2]]; }
function Bc(Vc, Wc) { return Math.sqrt(Math.pow(Vc[0] - Wc[0], 2) + Math.pow(Vc[2] - Wc[2], 2)) <= 2 * n + 0.005 && Math.abs(Vc[1] - Wc[1]) <= 0.02; }
function Cc(Vc) {
if (!Vc.t) {
Vc.t = qa(Vc.p, Vc.amb); Vc.desce = Vc.p[1] < Vc.t[1] - 0.05;
Vc.sobe = Vc.p[1] > Vc.t[1] + 0.05;
if (Vc.sanca && Vc.sobe && Vc.p[1] - Vc.t[1] <= Q) Vc.sobe = false;
}
return Vc.t;
}
function Dc(Vc) {
if (Vc.avisado || !(Vc.desce || Vc.sobe)) return;
Vc.avisado = true;
if (Vc.desce && !Vc.pendente) ba.push({ ponto: Vc.id, texto: "A caixa da luminária " + Vc.id + " está " + (Math.round((Vc.t[1] - Vc.p[1]) * 100) / 100) + " m abaixo do teto do modelo: o eletroduto desce do teto até ela no ar. Suba a luminária para o teto (ou declare pendente)." });
if (Vc.sobe) ba.push({ ponto: Vc.id, texto: "A caixa da luminária " + Vc.id + " está " + (Math.round((Vc.p[1] - Vc.t[1]) * 100) / 100) + " m ACIMA do teto do modelo (o eletroduto do teto corre a " + (Math.round(Vc.t[1] * 100) / 100) + " m e sobe até ela): confira a altura de montagem da luminária." });
}
function Ec(Vc) { Vc.desceu = true; Dc(Vc); }
function Fc(Vc, Wc) {
var Xc = Cc(Vc); if (!(Vc.desce || Vc.sobe)) return;
Dc(Vc); if (Vc.desceu) return;
if (Mb(Xc, Vc.p, Za, 0.02) >= h(Xc, Vc.p) - 0.01) { Vc.desceu = true; return; }
Ec(Vc); Ub("elec-" + Vc.id + "-desce", [[Xc[0], Xc[1], Xc[2]], [Vc.p[0], Vc.p[1], Vc.p[2]]], ["parede"], Wc);
}
function Gc(Vc, Wc) { return Vc.sup.map(function (Xc) { return ta(Xc, Wc); }); }
function Hc(Vc, Wc) {
var Xc = Vc.P[Vc.P.length - 1], Yc = jc(Wc, Wc[1]);
if (Math.abs(Xc[0] - Wc[0]) < 0.005 && Math.abs(Xc[2] - Wc[2]) < 0.005 && Yc < Xc[1] - 0.05 && Yc > Wc[1] + 0.05) { Vc.P.push([Wc[0], Yc, Wc[2]]); Vc.ap.push("forro"); }
Vc.P.push(Wc); Vc.ap.push("parede");
}
function Ic(Vc, Wc, Xc, Yc) {
var Zc = Cc(Xc), _c; Ac(Vc, Vc.length - 1, Zc); _c = Vc[Vc.length - 1]; Dc(Xc);
if (h(_c, Zc) > 0.005 && (Xc.desce || Xc.sobe || !Bc(_c, Zc))) { Vc.push([Zc[0], Zc[1], Zc[2]]); Wc.push(Math.abs(_c[1] - Zc[1]) > 0.02 ? "parede" : Wc[Wc.length - 1] || "laje"); }
if ((Xc.desce || Xc.sobe) && Yc && !Xc.desceu) { Ec(Xc); Vc.push([Xc.p[0], Xc.p[1], Xc.p[2]]); Wc.push("parede"); }
}
ib.forEach(function (Vc) { Wb.push(Vc); });
var Jc = [];
(function () {
var Vc = Za.map(function (ud) { return ud[0][1] < ud[1][1] ? { baixo: ud[0], alto: ud[1] } : { baixo: ud[1], alto: ud[0] }; }).filter(function (ud) { return Bb(ud.baixo, Y.topo) <= 0.50 && Math.abs(ud.baixo[1] - Y.topo[1]) <= 0.30 && ud.alto[1] - ud.baixo[1] > 0.30; });
var Wc = Y.u || [1, 0], Xc = Y.dir || [0, 1], Yc = Math.max(1, Math.floor((f(Y.largura, 0.4) / 2 + 0.25) / n) * 2 + 1), Zc = Wb.filter(function (ud) { return !ud.pai; }).concat(Object.keys(Xa).sort().map(function (ud) { return (Xa[ud].e = { filho: { id: ud, p: Xa[ud].q.caixaP } }); })), _c = [];
for (var $c = 0; _c.length < Zc.length; $c++) {
var ad = Math.floor($c / Yc), bd = $c % Yc, cd = (bd % 2 ? 1 : -1) * Math.ceil(bd / 2) * n, dd = [Y.topo[0] + Wc[0] * cd - Xc[0] * n * ad, Y.topo[1], Y.topo[2] + Wc[1] * cd - Xc[1] * n * ad];
if ($c < 60 && (Mb(dd, [dd[0], dd[1] + 0.30, dd[2]], Za, 0.02) > 0.05 || Vc.some(function (ud) { return Bb(ud.alto, dd) <= 0.02; }))) continue;
_c.push({ b: dd, fila: ad, off: cd });
}
function ed(ud) { var vd = ud.filho, wd = (vd.p[0] - Y.topo[0]) * Wc[0] + (vd.p[2] - Y.topo[2]) * Wc[1], xd = (vd.p[0] - Y.topo[0]) * Xc[0] + (vd.p[2] - Y.topo[2]) * Xc[1]; return wd / (Math.sqrt(wd * wd + xd * xd) || 1); }
Zc.map(function (ud, vd) { return { e: ud, i: vd, r: Math.round(ed(ud) * 1000) }; }).sort(function (ud, vd) { return ud.r - vd.r || ud.i - vd.i; }).forEach(function (ud, vd) { ud.ord = vd; Jc.push(ud); });
_c.sort(function (ud, vd) { return ud.off - vd.off || ud.fila - vd.fila; });
Jc.forEach(function (ud, vd) { ud.e.base = _c[vd].b; });
var fd = f(Y.largura, 0.4) / 2 - 0.02, gd = Jc.length + Vc.length;
if (fd > 0.02 && _c.some(function (ud) { return Math.abs(ud.off) > fd + 1e-6; })) {
var hd = Y.novo ? 0.03 : f(Y.profundidade, 0.12) / 2, id = f(Y.profundidade, 0.12), jd = hd + n + v <= id ? -n : (hd - n >= v ? n : 0), kd = jd ? 2 : 1, ld = Math.ceil(gd / kd), md = ld > 1 ? Math.min(n, 2 * fd / (ld - 1)) : 0, nd = [], od;
for (od = 0; od < ld * kd; od++) { var pd = (Math.floor(od / kd) - (ld - 1) / 2) * md, qd = (od % kd) * jd; nd.push([Y.topo[0] + Wc[0] * pd + Xc[0] * qd, Y.topo[1], Y.topo[2] + Wc[1] * pd + Xc[1] * qd]); }
var rd = nd.filter(function (ud) { return !Vc.some(function (vd) { return Bb(vd.baixo, ud) < 0.018; }); }); if (rd.length < Jc.length) rd = nd;
var sd = Ha.filter(function (ud) { return Math.abs(fc(ud, Y.topo[0], Y.topo[2])) <= ud.h && Math.abs(gc(ud, Y.topo[0], Y.topo[2])) <= ud.e + 0.02 && Y.topo[1] >= ud.y0 && Y.topo[1] <= ud.y1; })[0], td = !!(db && sd && db.estrutural(vb(sd.w.id)));
Jc.forEach(function (ud, vd) { ud.e.baseQ = rd[Math.min(rd.length - 1, Math.floor(vd * rd.length / Jc.length))]; if (td) ud.e.base = ud.e.baseQ; });
}
})();
function Kc(Vc, Wc) {
var Xc = Wc[0], Yc = Wc[1]; if (!Yc) return [Vc].concat(Wc);
var Zc = Yc[0] - Xc[0], _c = Yc[2] - Xc[2], $c = Math.sqrt(Zc * Zc + _c * _c), ad = $c > 0.02 ? -((Xc[0] - Vc[0]) * Zc + (Xc[2] - Vc[2]) * _c) / $c : 0; if (ad <= 1e-4 || ad > $c - 0.05) return [Vc].concat(Wc);
return [Vc, [Xc[0] + Zc / $c * ad, Xc[1] + (Yc[1] - Xc[1]) / $c * ad, Xc[2] + _c / $c * ad]].concat(Wc.slice(1));
}
Wb.forEach(function (Vc) {
var Wc = Vc.filho, Xc = ha[Wc.amb], Yc = Cc(Wc), Zc = oa(Wc.amb);
if (!Vc.pai) {
var _c = Vc.base;
var $c = wc(_c, Yc, Zc, Vc.S, [_c], Yc[1], { fim: true, jogIni: true }), ad = Kc(Vc.baseQ || _c, $c.P), bd = ["parede"].concat(Gc($c, Xc));
zc($c, "o quadro", Wc.id);
Ic(ad, bd, Wc, !Vc.paralelo);
Ub("elec-QD-" + Wc.id, ad, bd, Vc.S);
} else {
var cd = Cc(Vc.pai); Fc(Vc.pai, Vc.S);
var dd = wc(cd, Yc, Zc, Vc.S, null, Yc[1], { ini: true, fim: true }), ed = dd.P.slice(), fd = Gc(dd, Xc);
zc(dd, Vc.pai.id, Wc.id);
Ac(ed, 0, cd);
if (h(ed[0], cd) > 0.005 && !Bc(ed[0], cd)) { ed.unshift([cd[0], cd[1], cd[2]]); fd.unshift("parede"); }
Ic(ed, fd, Wc, true);
Ub("elec-" + Vc.pai.id + "-" + Wc.id, ed, fd, Vc.S);
}
});
function Lc(Vc, Wc) {
var Xc = Vc.caixaP, Yc = Wc.p; if (Math.sqrt(Math.pow(Yc[0] - Xc[0], 2) + Math.pow(Yc[2] - Xc[2], 2)) > 0.03 || !(Yc[1] > Xc[1] + 0.20)) return null;
var Zc = ob(Vc); if (!Zc) return null; var _c = [Xc[0], Yc[1] - 0.026, Xc[2]], $c = [Xc[0], Xc[1] + 0.026, Xc[2]];
return mc(Zc.W, fc(Zc.W, Xc[0], Xc[2]), _c[1], $c[1]) || Mb(_c, $c, Za, 0.025) > 0.05 ? null : { P: [_c, $c], m: _c[1] - $c[1], peso: Zc.peso };
}
function Mc(Vc, Wc, Xc, Yc) { return !(db && db.estrutural(vb(Wc.w.id))) && e(V.pontos).some(function (Zc) { return Zc.id !== Vc.id && !Zc.luminaria && Zc.caixaP && Zc.caixaP[1] > Xc[1] + 0.12 && Zc.caixaP[1] < Yc - 0.10 && Bb(Zc.caixaP, Xc) < 0.05; }); }
function Nc(Vc) { var Wc = hb[Vc.id]; return Wc ? { P: Wc.G.P, ap: ["parede"], de: Wc.s.id } : null; }
function Oc(Vc, Wc, Xc, Yc, Zc, _c, $c, ad) {
if (!db || !db.chega) return null;
var bd = Za.concat(Ta.map(function (ld) { return ld.s; })), cd = [], dd; gb.forEach(function (ld) { for (var md = 1; md < ld.P.length; md++) bd.push([ld.P[md - 1], ld.P[md]]); });
bd.forEach(function (ld) { if (Bb(ld[0], ld[1]) > 0.05 && Ha.some(function (md) { return hc(md, (ld[0][0] + ld[1][0]) / 2, (ld[0][2] + ld[1][2]) / 2) <= 0.001 && (ld[0][1] + ld[1][1]) / 2 < md.y1 - 0.10; })) cd.push({ p: ld[0], q: ld[1] }); });
var ed = pb(bd, cd);
dd = qb(Vc, Wc, Xc, Zc, _c, $c, ed, Yc, function (ld, md) {
var nd = md.P, od = ic(Wc, ld, Yc), pd = [[[od[0], $c, od[1]], nd[0]]]; for (var qd = 1; qd < nd.length; qd++) pd.push([nd[qd - 1], nd[qd]]);
return pd.some(function (rd) { return bd.some(function (sd) { return Math.min(sd[0][1], sd[1][1]) < $c - 0.10 && Pc(rd, sd); }); }) ? 1 : 0;
}); if (!dd) return null;
if (db.cortavel(vb(Wc.w.id) || Wc.w, 2 * Wc.e).semTipo) Rc[String(Wc.w.id)] = 1;
var fd = ic(Wc, dd.sJ, Yc), gd = ad([fd[0], _c[1], fd[1]]), hd = kd(dd.r), id;
if (!Qc(hd.P.slice(gd.corte || 0)) || !(dd.r.sobe > 0)) return hd;
id = db.chega(ed, { id: Vc.id, ids: [Vc.caixa], p: _c, W: Wc, sJ: dd.sJ, alto: Math.min($c, Wc.y1), direta: true }); if (!id.P || !(id.sobe > 0)) return hd;
var jd = kd(id); return Qc(jd.P.slice(gd.corte || 0)) ? hd : jd;
function kd(ld) { var md = { P: gd.P.slice(), ap: gd.ap.slice(), corte: gd.corte, sobe: ld.sobe }; Hc(md, ld.P[0]); ld.P.slice(1).forEach(function (nd) { md.P.push(nd); md.ap.push("parede"); }); return md; }
}
function Pc(Vc, Wc) {
var Xc = h(Vc[0], Vc[1]), Yc = Math.max(1, Math.ceil(Xc / 0.02)), Zc = [Wc[1][0] - Wc[0][0], Wc[1][1] - Wc[0][1], Wc[1][2] - Wc[0][2]], _c = Zc[0] * Zc[0] + Zc[1] * Zc[1] + Zc[2] * Zc[2] || 1e-9;
for (var $c = 0; $c <= Yc; $c++) { var ad = [0, 1, 2].map(function (cd) { return Vc[0][cd] + (Vc[1][cd] - Vc[0][cd]) * $c / Yc; }), bd = Math.max(0, Math.min(1, ((ad[0] - Wc[0][0]) * Zc[0] + (ad[1] - Wc[0][1]) * Zc[1] + (ad[2] - Wc[0][2]) * Zc[2]) / _c)); if (h(ad, [Wc[0][0] + Zc[0] * bd, Wc[0][1] + Zc[1] * bd, Wc[0][2] + Zc[2] * bd]) < 2 * v) return true; }
return false;
}
function Qc(Vc) {
var Wc = 0, Xc = 0, Yc = null; for (var Zc = 1; Zc < Vc.length; Zc++) { var _c = h(Vc[Zc - 1], Vc[Zc]); if (_c < 0.005) continue; Xc += Tb(Yc, Vc[Zc - 1], Vc[Zc]); Wc += _c; Yc = [0, 1, 2].map(function ($c) { return (Vc[Zc][$c] - Vc[Zc - 1][$c]) / _c; }); }
return Xc > Sb.curvasMax + 0.01 || Wc > Sb.trechoInterno_m - Sb.reducaoPorCurva_m * Xc + 1e-9;
}
var Rc = {}, Sc = 0.03;
e(V.pontos).forEach(function (Vc) {
if (Vc.luminaria || za[Vc.id] || Qa[Vc.id] || !Vc.caixaP || zb(Vc.id)) return;
var Wc = Pa[Vc.id];
if (!Wc) { ba.push({ ponto: Vc.id, texto: "O ponto " + Vc.id + " está fora de ambiente delimitado: ligue o eletroduto à mão." }); return; }
var Xc = ha[Vc.amb], Yc = {}, Zc = Vc.caixaP, _c = oa(Vc.amb), $c = Cc(Wc), ad = "elec-" + (Xa[Vc.id] ? "QD" : Wc.id) + "-" + Vc.id; if (Vc.circ) Yc[Vc.circ] = 1; if (fb[Vc.id]) Yc = xa(Yc, fb[Vc.id].S);
var bd = [Zc[0], Zc[1] + 0.026, Zc[2]], cd = qa(Zc, Vc.amb)[1], dd = kc(Zc, cd, _c), ed = dd.W, fd = null, gd = /coifa/i.test(String(Vc.aparelhoDef || ""));
function hd(Fd) {
var Gd = Xa[Vc.id], Hd = Gd.e.base, Id = Fd;
if (Gd.comCaixa) { var Jd = [Gd.W.n[0], Gd.W.n[1]]; if (!q([Fd[0] + Jd[0] * (Gd.W.e * 2 + 0.05), Fd[2] + Jd[1] * (Gd.W.e * 2 + 0.05)], e(Xc && Xc.pts).map(p))) Jd = [-Jd[0], -Jd[1]]; Id = [Fd[0] + Jd[0] * 0.20, Fd[1], Fd[2] + Jd[1] * 0.20]; }
var Kd = wc(Hd, Id, _c, Yc, [Hd], cd, { jogIni: true }), Ld = { P: Kc(Gd.e.baseQ || Hd, Kd.P), ap: ["parede"].concat(Gc(Kd, Xc)) }; zc(Kd, "o quadro", Vc.id);
if (Gd.comCaixa) {
var Md = Ld.P[Ld.P.length - 1], Nd = ga("elecp-" + Vc.id); Ld.corte = Ld.P.length - 1;
Z.push({ op: "peca", id: Nd, peca: "caixa_octogonal", sistema: "eletrica", material: "pvc", x: g(Md[0]), y: g(Md[1]), z: g(Md[2]), rotY: 0 });
$.push({ id: Nd, motivo: "a caixa da luminária do cômodo já está com as bocas ocupadas e o trecho do quadro até " + Vc.id + " passa do limite sem caixa (" + X.n5410(X.ELETRODUTO.item) + ")", p: Md.slice(), parede: false });
Ld.P.push([Fd[0], Md[1], Fd[2]]); Ld.ap.push(Ld.ap[Ld.ap.length - 1]);
}
return Ld;
}
function id(Fd) { if (Xa[Vc.id]) return hd(Fd); Fc(Wc, Yc); var Gd = wc($c, Fd, _c, Yc, null, $c[1], { ini: true }), Hd = Gd.P.slice(), Id = Gc(Gd, Xc); zc(Gd, Wc.id, Vc.id); Ac(Hd, 0, $c); if (h(Hd[0], $c) > 0.005 && !Bc(Hd[0], $c)) { Hd.unshift([$c[0], $c[1], $c[2]]); Id.unshift("parede"); } return { P: Hd, ap: Id }; }
var jd = null;
function kd(Fd, Gd, Hd) { return Fd.tipo === "pilar" && Math.abs(Gd - f(Fd.t, 0)) < f(Fd.largura, 0) / 2 && Hd[1] > ed.y0 + f(Fd.peitoril, 0) && Hd[1] < ed.y0 + f(Fd.peitoril, 0) + f(Fd.altura, 0); }
if (ed) {
var ld = fc(ed, Zc[0], Zc[2]), md = gc(ed, Zc[0], Zc[2]), nd = cd, od = mc(ed, ld, bd[1], nd);
var pd = od && od.tipo !== "pilar" && od.tipo !== "tubo" && Math.abs(ld - f(od.t, 0)) < f(od.largura, 0) / 2 && Zc[1] > ed.y0 + f(od.peitoril, 0) && Zc[1] < ed.y0 + f(od.peitoril, 0) + f(od.altura, 0);
if (pd) ba.push({ ponto: Vc.id, texto: "O ponto " + Vc.id + " está DENTRO do vão " + od.id + " (sem parede atrás): mova-o para a parede. O eletroduto foi pelo piso até ele." });
else if (!od || kd(od, ld, Zc)) {
if (od) aa.push("A caixa do ponto " + Vc.id + " está em cima do pilar " + od.id + ": mova o ponto para fora dele (a descida não pode cortar o pilar).");
var qd = Nc(Vc, Wc, ed, Zc), rd = !qd && (nc(ed, ld, md, bd[1], nd) || Mc(Vc, ed, Zc, nd)) ? [0.08, -0.08, 0.12, -0.12].filter(function (Fd) { return Math.abs(ld + Fd) <= ed.h - 0.03 && !mc(ed, ld + Fd, bd[1], nd, 0.02) && !nc(ed, ld + Fd, md, bd[1], nd); })[0] : null;
if (qd) jd = qd;
else if (rd != null && nd > bd[1] + 0.60) {
var sd = ic(ed, ld + rd, md); jd = id([sd[0], Zc[1], sd[1]]); Hc(jd, [sd[0], bd[1] + 0.30, sd[1]]); jd.P.push(bd); jd.ap.push("parede");
}
else { jd = id(Zc); if (Zc[1] < jd.P[jd.P.length - 1][1] - 0.05) Hc(jd, bd); }
}
else {
var td = db && db.estrutural(vb(ed.w.id)), ud = td ? null : Oc(Vc, ed, ld, md, od, Zc, nd, id), vd = td || ud ? null : pc(ed, ld, od, Zc[1], nd, md), wd = od.tipo === "pilar" || od.tipo === "tubo";
if (ud) {
jd = ud; aa.push("O ponto " + Vc.id + " fica no prumo d" + (od.tipo === "pilar" ? "o pilar " : (od.tipo === "tubo" ? "o tubo " : "o vão ")) + od.id + ": a descida foi ao lado d" + (wd ? "ele" : "o vão") + ", na parede, e " + (ud.sobe > 0 ? "entra na caixa por um corte em diagonal" + (Qc(ud.P.slice(ud.corte || 0)) ? "." : ", sem caixa de passagem.") : "corre na parede até a caixa."));
} else if (vd != null) {
var xd = ic(ed, vd, md), yd = vd > ld ? 1 : -1;
var zd = [0, n, -n].map(function (Fd) { return Zc[1] + Fd; }).filter(function (Fd) { return !(Mb([xd[0], Fd, xd[1]], [Zc[0], Fd, Zc[2]], Za, 0.025) > 0.05); })[0]; if (zd == null) zd = Zc[1];
var Ad = [xd[0], zd, xd[1]], Bd = [Zc[0] + ed.u[0] * yd * 0.04, zd, Zc[2] + ed.u[1] * yd * 0.04];
jd = id(Ad); Hc(jd, Ad); jd.P.push(Bd); jd.ap.push("parede");
aa.push("O ponto " + Vc.id + " fica no prumo d" + (od.tipo === "pilar" ? "o pilar " : (od.tipo === "tubo" ? "o tubo " : "o vão ")) + od.id + ": a descida foi ao lado d" + (od.tipo === "tubo" || od.tipo === "pilar" ? "ele" : "o vão") + ", na parede, e corre na parede até a caixa.");
} else fd = od;
}
} else if (gd || Zc[1] - _c > 1.80) {
jd = id(Zc); if (Zc[1] < jd.P[jd.P.length - 1][1] - 0.05) { jd.P.push(bd); jd.ap.push("parede"); }
if (!gd) aa.push("O ponto " + Vc.id + " está longe de parede e a " + (Math.round((Zc[1] - _c) * 100) / 100) + " m do piso: o eletroduto desce do teto até ele (confira se é a coifa ou um pendente).");
}
if (!jd) {
var Cd = rc(Zc, _c, dd.baixa);
if (!Cd) { ba.push({ ponto: Vc.id, texto: "O ponto " + Vc.id + " está longe de parede e não achei parede para descer até o piso: ligue o eletroduto à mão." }); return; }
var Dd = _c - Sc, Ed = [Cd.p[0], Zc[1], Cd.p[1]];
jd = id(Ed); jd.P.push([Cd.p[0], Dd, Cd.p[1]]); jd.ap.push("parede");
[[Zc[0], Dd, Zc[2]]].forEach(function (Fd) { jd.P.push(Fd); jd.ap.push("piso"); });
jd.P.push([Zc[0], Zc[1] - 0.026, Zc[2]]); jd.ap.push("parede");
if (!pd) aa.push(dd.baixa ? "O ponto " + Vc.id + " fica na parede " + dd.baixa.w.id + ", que não chega ao teto (" + (Math.round((dd.baixa.y1 - _c) * 100) / 100) + " m de altura): o eletroduto vai pelo piso a partir da parede " + Cd.W.w.id + "." :
(fd ? "O ponto " + Vc.id + " fica no prumo do vão " + fd.id + (db && db.estrutural(vb(ed.w.id)) ? " e a parede é de bloco estrutural, que não se corta na horizontal" : " e não há lugar ao lado dele na parede") + ": o eletroduto vai pelo piso a partir da parede " + Cd.W.w.id + "." :
"O ponto " + Vc.id + " está longe de parede (ilha/bancada central): o eletroduto vai pelo piso a partir da parede " + Cd.W.w.id + "."));
}
if (jd.de) ad = "elec-" + jd.de + "-" + Vc.id;
if (jd.corte) { Ub(ad, jd.P.slice(0, jd.corte + 1), jd.ap.slice(0, jd.corte), Yc, _c); Ub(ad + "-b", jd.P.slice(jd.corte), jd.ap.slice(jd.corte), Yc, _c); }
else Ub(ad, jd.P, jd.ap, Yc, _c);
});
gb.forEach(function (Vc) { Ub("elec-" + Vc.de + "-" + Vc.q.id, Vc.P, Vc.P.slice(1).map(function () { return "parede"; }), Vc.S, oa(Vc.q.amb)); });
if (jb && bb) {
var Tc = jb.ligacoes; if (Tc) aa.push((Tc > 1 ? Tc + " ligações" : "1 ligação") + " de tomada a tomada pela parede" + (jb.metros > 0.05 ? ", " + (Math.round(jb.metros * 10) / 10).toString().replace(".", ",") + " m de corte deitado ou em diagonal" : "") + ": ali sai mais barato que descer de novo do teto, com o corte, o chumbamento e o fio na conta (1 m na parede vale " + String(d("pesoParede")).replace(".", ",") + " m no teto). As outras tomadas descem do teto. Para usar uma opção só, escolha em \"Projeto elétrico completo\".");
} else if (jb) jb.semUso.forEach(function (Vc) { aa.push("\"" + Vc.nome + "\": " + (Vc.pontos.length > 1 ? Vc.pontos.length + " tomadas continuam" : "1 tomada continua") + " descendo do teto — " + Vc.motivo + (Vc.estrutural ? " (corte na horizontal é proibido)" : "") + "."); });
var Uc = Object.keys(Rc).concat(jb ? jb.semTipo : []).filter(function (Vc, Wc, Xc) { return Xc.indexOf(Vc) === Wc; }).sort();
if (Uc.length) aa.push(Uc.length + " parede(s) cortada(s) na horizontal ou em diagonal sem a função marcada no modelo (" + Uc.slice(0, 6).join(", ") + (Uc.length > 6 ? "…" : "") + "): foram lidas como de vedação. Se alguma for de bloco estrutural, marque o tipo dela e refaça: ali o traçado fica na vertical.");
e(V.pontos).forEach(function (Vc) { if (Vc.sanca && Vc.caixaP) R(Z, Vc.caixaP); });
Object.keys(Ia).sort().forEach(function (Vc) {
var Wc = Ia[Vc], Xc = Wc.p; if (!Z.some(function (Yc) { return Yc.op === "trecho" && [Yc.p1, Yc.p2].some(function (Zc) { return Math.sqrt(Math.pow(Zc.x - Xc[0], 2) + Math.pow(Zc.z - Xc[2], 2)) <= 0.045 && Math.abs(Zc.y - Xc[1]) <= 0.08; }); })) return;
Z.push({ op: "peca", id: Wc.id, peca: "caixa_4x2", sistema: "eletrica", material: "pvc", x: g(Xc[0]), y: g(Xc[1]), z: g(Xc[2]), rotY: g(Wc.rotY), alturaPiso: g(Wc.h) });
aa.push("A tomada " + Vc + " foi posta sem caixa: ganhou a caixa 4×2 (" + Wc.id + ") atrás dela, onde o eletroduto entra.");
});
return { ops: Z, trechos: _, caixas: $, atribuicao: da, avisos: aa, pendencias: ba, parede: jb };
}
function T(V) {
V = V || {}; var W = V.estado, X = b("EleCircuitos", "./elecircuitos.js"), Y = V.analise || (X ? X.analisar({ estado: W, avaliarFam: V.avaliarFam, criterios: V.criterios }) : null);
if (!Y || !Y.ok) return { ok: false, motivo: (Y && Y.motivo) || "Sem a leitura dos circuitos.", caminhos: [], soltos: [] };
var Z = Y.grafo || L(W, null, []), _ = (W && W.instalacoes) || {}, $ = b("BimInst", "./biminst.js"), aa = $ && $.curvasDe ? $.curvasDe(_.trechos, _.pecas) : {};
var ba = {}; Object.keys(Z.trechos).forEach(function (za) { ba[za] = 1; }); function ca(za) { var Aa = N(za, ba), Ba = /-p\d+$/.exec(za); return { b: Aa.b + (Ba ? Ba[0] : ""), n: Aa.n }; }
var da = {}, ea = {}, fa = {}; e(Y.pontos).forEach(function (za) { ea[za.id] = za; if (za.caixa) da[za.caixa] = za; }); e(_.pecas).forEach(function (za) { if (za) fa[String(za.id)] = za; });
var ga = {}; Z.nos.forEach(function (za) {
if (za.tipo !== "ponta") return; var Aa = null, Ba = { caixa: 0, ponto: 1, quadro: 2 };
Z.adj[za.k].forEach(function (Ca) { if (Ca.trecho) return; var Da = Z.nos[Ca.b], Ea = h(Da.p, za.p); if (Da.tipo in Ba && (!Aa || Ba[Da.tipo] < Ba[Aa.n.tipo] || (Da.tipo === Aa.n.tipo && Ea < Aa.d))) Aa = { n: Da, d: Ea }; });
if (Aa) ga[za.k] = Aa.n;
});
function ha(za) {
var Aa = ga[za]; if (!Aa) { var Ba = 0; Z.adj[za].forEach(function (Da) { if (Da.trecho) Ba++; }); return { id: null, ponto: null, tipo: Ba > 1 ? "derivacao" : "solta", x: g(Z.nos[za].p[0]), y: g(Z.nos[za].p[1]), z: g(Z.nos[za].p[2]) }; }
var Ca = Aa.tipo === "caixa" ? da[Aa.ref] : (Aa.tipo === "ponto" ? ea[Aa.ref] : null);
return { id: Aa.ref != null ? String(Aa.ref) : null, ponto: Ca ? Ca.id : null, tipo: Aa.tipo === "quadro" ? "quadro" : (Ca ? Ca.kind : (/^elecp-/.test(String(Aa.ref)) ? "passagem" : "caixa")), x: g(Aa.p[0]), y: g(Aa.p[1]), z: g(Aa.p[2]) };
}
var ia = {}, ja = {}, ka = [];
e(Z.pedacos).forEach(function (za, Aa) { (ja[za.a] = ja[za.a] || []).push(Aa); (ja[za.b] = ja[za.b] || []).push(Aa); });
function la(za, Aa) {
if (ga[Aa]) return -1; var Ba = Z.pedacos[za], Ca = ja[Aa].filter(function (Ha) { return Ha !== za && !ia[Ha]; }), Da = ja[Aa].length;
var Ea = Ca.filter(function (Ha) { return Z.pedacos[Ha].trecho === Ba.trecho; }); if (Ea.length) return Ea[0];
var Fa = ca(Ba.trecho), Ga = Ca.filter(function (Ha) { var Ia = ca(Z.pedacos[Ha].trecho); return Ia.b === Fa.b && Math.abs(Ia.n - Fa.n) === 1; }); if (Ga.length === 1) return Ga[0];
return Ca.length === 1 && Da === 2 ? Ca[0] : -1;
}
function ma(za, Aa) {
var Ba = [], Ca = Aa; while (za >= 0) { ia[za] = 1; var Da = Z.pedacos[za]; Ba.push({ i: za, de: Ca, para: Da.a === Ca ? Da.b : Da.a }); Ca = Da.a === Ca ? Da.b : Da.a; za = la(za, Ca); }
ka.push({ L: Ba, a: Aa, b: Ca });
}
Z.pedacos.forEach(function (za, Aa) { [za.a, za.b].forEach(function (Ba) { if (!ia[Aa] && ga[Ba]) ma(Aa, Ba); }); });
Z.pedacos.forEach(function (za, Aa) { [za.a, za.b].forEach(function (Ba) { if (!ia[Aa] && ja[Ba].length !== 2) ma(Aa, Ba); }); });
Z.pedacos.forEach(function (za, Aa) { if (!ia[Aa]) ma(Aa, za.a); });
ka = ka.filter(function (za) { return !(ga[za.a] && ga[za.a] === ga[za.b] && za.L.reduce(function (Aa, Ba) { return Aa + Z.pedacos[Ba.i].L; }, 0) <= 2 * m); });
function na(za) { var Aa = 0; ka.forEach(function (Ba) { if (ga[Ba.a] && ga[Ba.a].ref === za) Aa++; if (ga[Ba.b] && ga[Ba.b].ref === za) Aa++; }); return Aa; }
function oa(za) { return { L: za.L.slice().reverse().map(function (Aa) { return { i: Aa.i, de: Aa.para, para: Aa.de, caixa: Aa.caixaDe, caixaDe: Aa.caixa }; }), a: za.b, b: za.a }; }
for (var pa = true; pa;) {
pa = false;
for (var qa = 0; qa < ka.length && !pa; qa++) for (var ra = qa + 1; ra < ka.length && !pa; ra++) {
var sa = ka[qa], ta = ka[ra], ua = null;
[[sa.b, ta.a], [sa.b, ta.b], [sa.a, ta.a], [sa.a, ta.b]].forEach(function (za, Aa) { var Ba = ga[za[0]], Ca = ga[za[1]]; if (ua == null && Ba && Ba === Ca && Ba.tipo === "caixa" && /^elecp-/.test(String(Ba.ref)) && !da[Ba.ref] && na(Ba.ref) === 2) { ua = Ba.ref; if (Aa >= 2) sa = oa(sa); if (Aa === 1 || Aa === 3) ta = oa(ta); } });
if (ua == null) continue;
sa.L[sa.L.length - 1].caixa = ua; ta.L[0].caixaDe = ua;
ka.splice(ra, 1); ka[qa] = { L: sa.L.concat(ta.L), a: sa.a, b: ta.b }; pa = true;
}
}
var va = {}; (function () {
if (Z.noQD == null) return; var za = [Z.noQD], Aa = {}; va[Z.noQD] = 0;
while (za.length) { var Ba = 0; for (var Ca = 1; Ca < za.length; Ca++) if (va[za[Ca]] < va[za[Ba]]) Ba = Ca; var Da = za.splice(Ba, 1)[0]; if (Aa[Da]) continue; Aa[Da] = 1; Z.adj[Da].forEach(function (Ea) { var Fa = va[Da] + Ea.L; if (va[Ea.b] == null || Fa < va[Ea.b] - 1e-9) { va[Ea.b] = Fa; za.push(Ea.b); } }); }
})();
function wa(za) { return /^(laje|forro)$/.test(String(za.aplicacao)) ? "teto" : (za.aplicacao === "piso" ? "piso" : "parede"); }
var xa = {}, ya = ka.map(function (za) {
var Aa = va[za.a] == null ? 1e9 : va[za.a], Ba = va[za.b] == null ? 1e9 : va[za.b]; if (Ba < Aa - 1e-6) za = oa(za);
var Ca = [], Da = [], Ea = [], Fa = 0, Ga = 0, Ha = {}, Ia = {};
za.L.forEach(function (Ka, La) {
var Ma = Z.pedacos[Ka.i], Na = Z.trechos[Ma.trecho], Oa = Z.nos[Ka.de].p, Pa = Z.nos[Ka.para].p, Qa = wa(Na); Fa += Ma.L; Ia[Qa] = 1;
function Ra(Xa) { return [j(Na.p1), j(Na.p2)].filter(function (Ya) { return h(Ya, Xa) <= l + 1e-6; }).sort(function (Ya, Za) { return h(Ya, Xa) - h(Za, Xa); })[0] || Xa; }
Oa = Ra(Oa); Pa = Ra(Pa);
if (Ca[Ca.length - 1] !== Ma.trecho) Ca.push(Ma.trecho); Ga = Math.max(Ga, f(Na.dn, 0)); e(Y.eletrodutos && Y.eletrodutos[Ma.trecho] && Y.eletrodutos[Ma.trecho].circuitos).forEach(function (Xa) { Ha[Xa] = 1; });
var Sa = Da[Da.length - 1]; if (!Sa || h([Sa.x, Sa.y, Sa.z], Oa) > 0.004) { Sa = { x: g(Oa[0]), y: g(Oa[1]), z: g(Oa[2]) }; Da.push(Sa); } Sa.onde = Qa;
var Ta = { x: g(Pa[0]), y: g(Pa[1]), z: g(Pa[2]) }, Ua = aa[Ma.trecho], Va = Ua && (h(Pa, j(Na.p2)) < 0.002 ? Ua.p2 : (h(Pa, j(Na.p1)) < 0.002 ? Ua.p1 : null)); if (Va) Ta.raio = g(Va.R);
if (Ka.caixa) { var Wa = fa[Ka.caixa]; Ta.caixa = Ka.caixa; Ea.push({ id: Ka.caixa, x: g(f(Wa && Wa.x, Pa[0])), y: g(f(Wa && Wa.y, Pa[1])), z: g(f(Wa && Wa.z, Pa[2])) }); }
Da.push(Ta);
});
if (Da.length > 1) Da[Da.length - 1].onde = Da[Da.length - 2].onde;
var Ja = { id: Ca[0], de: ha(za.a), para: ha(za.b), trechos: Ca, circuitos: Object.keys(Ha).sort(), dn: Ga, onde: Ia.teto ? "teto" : (Ia.piso ? "piso" : "parede"), pontos: Da, passagem: Ea, comprimento: g(Fa) };
if (Ja.de.tipo === "solta" || Ja.para.tipo === "solta") Ca.forEach(function (Ka) { xa[Ka] = 1; });
return Ja;
}).sort(function (za, Aa) { return za.id < Aa.id ? -1 : (za.id > Aa.id ? 1 : 0); });
return { ok: true, motivo: "", caminhos: ya, soltos: Object.keys(xa).sort() };
}
var U = { grafo: L, rotas: M, caminhos: T, tracar: S, sobras: P, tocosDaCaixa: O, ramalDe: N, tetos: u, pontaNaSanca: R, obstaculos: w, cortaCaixa: x, barreiras: E, batidas: F, contorna: D, tubosDe: G, salta: I, cabeEm: K, paredesDe: J, curvaDN: function () { return d("raioCurva"); }, TOL: l, CAPT: m, PAR: n, TUBO: o };
a.EleTracado = U;
if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
