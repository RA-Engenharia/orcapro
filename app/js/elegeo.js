/*RA:32fbba1d3491225e6419380386d35abf:94b2aad9cb4b05a7f066150d00f66d19*/
(function (a) {
"use strict";
function b(la, ma) {
if (a[la]) return a[la];
if (typeof require === "function") { try { return require(ma); } catch (na) {} }
return null;
}
function c() { return b("EleCatalogoDados", "./elecatalogodados.js"); }
function d() { return b("HidGeo", "./biminstgeo.js"); }
function e(la, ma) { var na = Number(la); return isFinite(na) ? na : ma; }
var f = 0.001;
function g(la, ma) { return [la[0] + ma[0], la[1] + ma[1], la[2] + ma[2]]; }
function h(la, ma) { return [la[0] - ma[0], la[1] - ma[1], la[2] - ma[2]]; }
function i(la, ma) { return [la[0] * ma, la[1] * ma, la[2] * ma]; }
function j(la, ma) { return la[0] * ma[0] + la[1] * ma[1] + la[2] * ma[2]; }
function k(la, ma) { return [la[1] * ma[2] - la[2] * ma[1], la[2] * ma[0] - la[0] * ma[2], la[0] * ma[1] - la[1] * ma[0]]; }
function l(la) { return Math.sqrt(j(la, la)); }
function m(la) { var ma = l(la); return ma > 1e-12 ? [la[0] / ma, la[1] / ma, la[2] / ma] : [0, 0, 0]; }
function n(la) { return Array.isArray(la) ? la : [e(la.x, 0), e(la.y, 0), e(la.z, 0)]; }
function o(la) { var ma = Math.abs(la[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]; return m(k(ma, la)); }
function p(la, ma, na) { var oa = Math.cos(na), pa = Math.sin(na); return g(g(i(la, oa), i(k(ma, la), pa)), i(ma, j(ma, la) * (1 - oa))); }
function q() { this.pos = []; this.nrm = []; this.idx = []; this.cascas = []; }
q.prototype.v = function (la, ma) { this.pos.push(la[0], la[1], la[2]); this.nrm.push(ma[0], ma[1], ma[2]); return this.pos.length / 3 - 1; };
q.prototype.t = function (la, ma, na) { this.idx.push(la, ma, na); };
q.prototype.abrir = function () { this._i0 = this.idx.length; };
q.prototype.fechar = function () { if (this.idx.length > this._i0) this.cascas.push([this._i0, this.idx.length]); };
q.prototype.tri = function () { return this.idx.length / 3; };
var r = {
elet_corrugado: { tipo: "corrugado", prefixo: "eletroduto_corrugado_amarelo_", nome: "corrugado amarelo leve" },
elet_corrugado_ref: { tipo: "corrugado", prefixo: "eletroduto_corrugado_laranja_", nome: "corrugado reforçado laranja" },
elet_roscavel: { tipo: "rigido", prefixo: "eletroduto_pvc_roscavel_", luva: "luva_roscavel_", bucha: "bucha_arruela_", curva: "curva90_longa_roscavel_", nome: "PVC rígido roscável" },
elet_pvc_enterrado: { tipo: "rigido", prefixo: "eletroduto_pvc_roscavel_", luva: "luva_roscavel_", bucha: "bucha_arruela_", curva: "curva90_longa_roscavel_", nome: "PVC rígido roscável da rede enterrada" },
elet_pead: { tipo: "helice", prefixo: "eletroduto_pead_", terminal: "terminal_pead_", nome: "corrugado de PEAD da rede enterrada" },
elet_soldavel: { tipo: "rigido", prefixo: "eletroduto_pvc_soldavel_", nome: "PVC rígido soldável" },
elet_aco: { tipo: "rigido", prefixo: "eletroduto_aco_galvanizado_", nome: "aço galvanizado" },
elet_flexivel_metalico: { tipo: "espiral", ids: { 20: "eletroduto_flex_metalico_1_2", 25: "eletroduto_flex_metalico_3_4", 32: "eletroduto_flex_metalico_1" }, nome: "flexível metálico (sealtubo)" }
};
var s = 0.55;
var t = 4;
var u = 1.3 * f;
var v = { teto: 200000, usado: 0, cortados: 0 };
var w = { teto: 120000, usado: 0 };
function x() { v.usado = 0; v.cortados = 0; w.usado = 0; }
var y = [0, 0.04, 0.14, 0.38, 0.80, 0.955, 1, 0.955, 0.80, 0.38, 0.14, 0.04];
function z(la) { la = (la - Math.floor(la)) * 12; var ma = Math.floor(la), na = y[ma % 12], oa = y[(ma + 1) % 12]; return na + (oa - na) * (la - ma); }
var A = { perto: 10, longe: 8 };
function B(la) { var ma = c(); return ma ? ma.item(la) : null; }
function C(la, ma) {
var na = r[la]; if (!na) return null;
ma = e(ma, 25);
var oa = na.ids ? na.ids[ma] : na.prefixo + ma, pa = oa ? B(oa) : null, qa = pa ? pa.cotas : {}, ra = pa && pa.cotas_nivel ? pa.cotas_nivel : {}, sa = pa && pa.fonte ? pa.fonte.nivel : "sem-fonte-conferir";
var ta = { material: la, dn: ma, tipo: na.tipo, id: pa ? oa : null, niveis: {}, fonte: pa ? pa.fonte : null, aConferir: !pa || sa === "sem-fonte-conferir" };
function ua(za) { return ra[za] || sa; }
if (na.tipo === "corrugado") {
ta.de = e(qa.diametro_externo_mm, ma); ta.di = e(qa.diametro_interno_mm, ma * 0.78); ta.e = e(qa.espessura_mm, (ta.de - ta.di) / 2);
ta.passo = e(qa.passo_ondulacao_mm, 0.2 * ma); ta.altura = s * (ta.de - ta.di) / 2;
ta.niveis = { de: ua("diametro_externo_mm"), di: ua("diametro_interno_mm"), passo: ua("passo_ondulacao_mm"), altura: "sem-fonte-conferir" };
if (!pa) ta.aConferir = true;
} else if (na.tipo === "helice") {
ta.de = e(qa.diametro_externo_mm, ma * 1.1); ta.di = e(qa.diametro_interno_mm, 0.82 * ta.de); ta.e = e(qa.espessura_mm, 1.2); ta.passo = e(qa.passo_ondulacao_mm, 0.202 * ta.de);
ta.altura = Math.max(1, (ta.de - ta.di) / 2 - ta.e); ta.raio = e(qa.raio_curva_mm, 8 * ta.de);
ta.niveis = { de: ua("diametro_externo_mm"), di: ua("diametro_interno_mm"), passo: ua("passo_ondulacao_mm"), e: ua("espessura_mm"), raio: ua("raio_curva_mm") };
var va = B(na.terminal + ma); if (va) ta.terminal = { d: va.cotas.diametro_interno_mm, D: va.cotas.diametro_externo_mm, D1: va.cotas.diametro_aba_mm, L: va.cotas.comprimento_mm, nivel: va.fonte.nivel, id: va.id };
if (!pa) ta.aConferir = true;
} else if (na.tipo === "espiral") {
ta.de = e(qa.diametro_externo_mm, ma + 1); ta.passo = e(qa.passo_espiral_mm, 7); ta.di = ta.de - 4; ta.e = 2; ta.altura = u / f;
ta.niveis = { de: ua("diametro_externo_mm"), passo: ua("passo_espiral_mm"), di: "sem-fonte-conferir" }; ta.aConferir = true;
} else {
ta.de = e(qa.diametro_externo_mm != null ? qa.diametro_externo_mm : qa.diametro_externo_medio_mm, ma); ta.e = e(qa.espessura_mm, 0.08 * ta.de); ta.di = ta.de - 2 * ta.e;
ta.barra = e(qa.comprimento_barra_mm, 3000); ta.niveis = { de: ua("diametro_externo_mm"), e: ua("espessura_mm"), barra: ua("comprimento_barra_mm") };
var wa = na.luva ? B(na.luva + ma) : null;
if (wa) ta.luva = { L: wa.cotas.comprimento_mm, od: wa.cotas.diametro_externo_mm, nivel: (wa.cotas_nivel && wa.cotas_nivel.diametro_externo_mm) || wa.fonte.nivel, id: wa.id };
else ta.luva = { L: 2 * (0.5 * ta.de + 6), od: 1.22 * ta.de + 3, nivel: "sem-fonte-conferir", id: null };
var xa = na.curva ? B(na.curva + ma) : null;
if (xa) ta.curva = { A: xa.cotas.dim_A_mm, R: xa.cotas.raio_eixo_mm, nivel: xa.fonte.nivel, id: xa.id };
var ya = na.bucha ? B(na.bucha + ma) : null;
ta.bucha = ya ? { rosca: ya.cotas.diametro_rosca_mm, altura: ya.cotas.altura_bucha_mm, arruela: ya.cotas.espessura_arruela_mm, nivel: ya.fonte.nivel, id: ya.id }
: { rosca: ta.de, altura: 10, arruela: 3, nivel: "sem-fonte-conferir", id: null };
}
return ta;
}
function D(la, ma, na, oa) {
var pa = m(h(ma, la)), qa = l(h(ma, la)), ra = 0;
function sa(Da, Ea) {
var Fa = i(Da.dleg, -1), Ga = g(Da.C, i(Da.dleg, Da.tl)), Ha = m(g(Da.dleg, Da.dn)), Ia = g(Da.C, i(Ha, Da.Rb / Math.cos(Da.del / 2)));
var Ja = m(h(Ga, Ia)), Ka = Da.del / 2, La = Da.Rb * Ka;
function Ma(Oa) { return g(Ia, i(g(i(Ja, Math.cos(Oa)), i(Fa, Math.sin(Oa))), Da.Rb)); }
function Na(Oa) { var Pa = g(i(Ja, -Math.sin(Oa)), i(Fa, Math.cos(Oa))); return Ea ? i(Pa, -1) : Pa; }
return { La: La, ponto: Ma, tang: Na, meia: Ka };
}
var ta = na ? sa(na, true) : null, ua = oa ? sa(oa, false) : null;
var va = na ? na.tl : 0, wa = oa ? oa.tl : 0, xa = Math.max(1e-6, qa - va - wa);
var ya = [];
if (ta) ya.push({ k: "arco", a: ta, entrando: true, L: ta.La });
ya.push({ k: "reta", L: xa, p0: g(la, i(pa, va)) });
if (ua) ya.push({ k: "arco", a: ua, entrando: false, L: ua.La });
ya.forEach(function (Da) {
Da.s0 = ra; Da.s1 = ra + Da.L; ra = Da.s1;
if (Da.k === "reta") { Da.t0 = pa; Da.t1 = pa; Da.eixo = null; Da.ang = 0; }
else {
Da.t0 = Da.a.tang(Da.entrando ? Da.a.meia : 0); Da.t1 = Da.a.tang(Da.entrando ? 0 : Da.a.meia);
var Ea = k(Da.t0, Da.t1), Fa = Math.max(-1, Math.min(1, j(Da.t0, Da.t1)));
Da.ang = Math.acos(Fa); Da.eixo = l(Ea) > 1e-9 ? m(Ea) : o(Da.t0);
}
});
var za = o(ya[0].t0);
ya.forEach(function (Da) {
Da.u0 = za;
if (Da.k === "arco" && Da.ang > 1e-9) za = p(Da.u0, Da.eixo, Da.ang);
});
var Aa = ra, Ba = [0];
ya.forEach(function (Da) {
if (Da.k === "arco") { var Ea = Math.max(2, Math.ceil(Da.ang / (Math.PI / 18))); for (var Fa = 1; Fa < Ea; Fa++) Ba.push(Da.s0 + Da.L * Fa / Ea); }
Ba.push(Da.s1);
});
function Ca(Da) {
if (Da < 0) Da = 0; if (Da > Aa) Da = Aa;
var Ea = ya[ya.length - 1], Fa;
for (Fa = 0; Fa < ya.length; Fa++) if (Da <= ya[Fa].s1 + 1e-12) { Ea = ya[Fa]; break; }
var Ga = Ea.L > 1e-12 ? (Da - Ea.s0) / Ea.L : 0, Ha, Ia, Ja;
if (Ea.k === "reta") { Ha = g(Ea.p0, i(pa, Da - Ea.s0)); Ia = pa; Ja = Ea.u0; }
else {
var Ka = Ea.entrando ? Ea.a.meia * (1 - Ga) : Ea.a.meia * Ga;
Ha = Ea.a.ponto(Ka); Ia = m(Ea.a.tang(Ka)); Ja = Ea.ang > 1e-9 ? p(Ea.u0, Ea.eixo, Ea.ang * Ga) : Ea.u0;
}
return { p: Ha, t: Ia, u: Ja, v: k(Ia, Ja) };
}
return { L: Aa, marcas: Ba, em: Ca, inicio: Ca(0).p, fim: Ca(Aa).p, curvas: (na ? 1 : 0) + (oa ? 1 : 0), d: pa, retaL: xa, c1: na, c2: oa };
}
function E(la, ma, na, oa, pa, qa) {
la.abrir();
var ra = {};
function sa(ya) { var za = String(ya); return ra[za] || (ra[za] = ma.em(ya)); }
var ta = [], ua = [], va;
for (va = 0; va < pa; va++) { ta.push(Math.cos(2 * Math.PI * va / pa)); ua.push(Math.sin(2 * Math.PI * va / pa)); }
function wa(ya, za, Aa) { var Ba = g(i(ya.u, ta[Aa]), i(ya.v, ua[Aa])); return { p: g(ya.p, i(Ba, za)), rad: Ba }; }
function xa(ya, za) {
var Aa, Ba;
for (Aa = 0; Aa < ya.length - 1; Aa++) {
var Ca = ya[Aa], Da = ya[Aa + 1], Ea = Da[0] - Ca[0], Fa = Da[1] - Ca[1], Ga = Math.sqrt(Ea * Ea + Fa * Fa);
if (Ga < 1e-12) continue;
var Ha = -Fa / Ga, Ia = Ea / Ga, Ja = sa(Ca[0]), Ka = sa(Da[0]), La = [], Ma = [];
for (Ba = 0; Ba < pa; Ba++) {
var Na = wa(Ja, Ca[1], Ba), Oa = wa(Ka, Da[1], Ba);
var Pa = g(i(Na.rad, Ia), i(Ja.t, Ha)), Qa = g(i(Oa.rad, Ia), i(Ka.t, Ha));
if (za) { Pa = i(Pa, -1); Qa = i(Qa, -1); }
La.push(la.v(Na.p, Pa)); Ma.push(la.v(Oa.p, Qa));
}
for (Ba = 0; Ba < pa; Ba++) {
var Ra = (Ba + 1) % pa;
if (!za) { la.t(La[Ba], La[Ra], Ma[Ba]); la.t(La[Ra], Ma[Ra], Ma[Ba]); }
else { la.t(La[Ba], Ma[Ba], La[Ra]); la.t(La[Ra], Ma[Ba], Ma[Ra]); }
}
}
}
xa(na, false); xa(oa, true);
[[na[0], oa[0], -1], [na[na.length - 1], oa[oa.length - 1], +1]].forEach(function (ya) {
var za = sa(ya[0][0]), Aa = [], Ba = [], Ca, Da = i(za.t, ya[2]);
for (Ca = 0; Ca < pa; Ca++) { Aa.push(la.v(wa(za, ya[0][1], Ca).p, Da)); Ba.push(la.v(wa(za, ya[1][1], Ca).p, Da)); }
for (Ca = 0; Ca < pa; Ca++) {
var Ea = (Ca + 1) % pa;
if (ya[2] < 0) { la.t(Aa[Ca], Ba[Ca], Aa[Ea]); la.t(Aa[Ea], Ba[Ca], Ba[Ea]); } else { la.t(Aa[Ca], Aa[Ea], Ba[Ca]); la.t(Aa[Ea], Ba[Ea], Ba[Ca]); }
}
});
la.fechar();
}
function F(la, ma, na, oa, pa, qa, ra, sa) {
la.abrir();
var ta = Math.max(2, Math.ceil(na / (qa / 4))), ua, va, wa = [], xa = [];
for (va = 0; va < sa; va++) { wa.push(Math.cos(2 * Math.PI * va / sa)); xa.push(Math.sin(2 * Math.PI * va / sa)); }
function ya(Za, _a) { var $a = (Za + qa * _a / (2 * Math.PI)) / qa; return oa - ra * (0.5 - 0.5 * Math.cos(2 * Math.PI * $a)); }
function za(Za, _a) { var $a = (Za + qa * _a / (2 * Math.PI)) / qa; return -ra * 0.5 * Math.sin(2 * Math.PI * $a) * 2 * Math.PI / qa; }
var Aa = [];
for (ua = 0; ua <= ta; ua++) {
var Ba = ua === ta ? na : na * ua / ta, Ca = ma.em(Ba), Da = [];
for (va = 0; va < sa; va++) {
var Ea = 2 * Math.PI * va / sa, Fa = g(i(Ca.u, wa[va]), i(Ca.v, xa[va])), Ga = g(i(Ca.u, -xa[va]), i(Ca.v, wa[va])), Ha = ya(Ba, Ea), Ia = za(Ba, Ea), Ja = Ia * qa / (2 * Math.PI);
var Ka = m(g(g(Fa, i(Ca.t, -Ia)), i(Ga, -Ja / Ha)));
Da.push(la.v(g(Ca.p, i(Fa, Ha)), Ka));
}
Aa.push(Da);
}
for (ua = 0; ua < ta; ua++) for (va = 0; va < sa; va++) { var La = (va + 1) % sa; la.t(Aa[ua][va], Aa[ua][La], Aa[ua + 1][va]); la.t(Aa[ua][La], Aa[ua + 1][La], Aa[ua + 1][va]); }
var Ma = ma.em(0), Na = ma.em(na), Oa = [], Pa = [], Qa = [], Ra = [];
for (va = 0; va < sa; va++) {
var Sa = g(i(Ma.u, wa[va]), i(Ma.v, xa[va])), Ta = g(i(Na.u, wa[va]), i(Na.v, xa[va]));
Qa.push(la.v(g(Ma.p, i(Sa, ya(0, 2 * Math.PI * va / sa))), i(Ma.t, -1))); Oa.push(la.v(g(Ma.p, i(Sa, pa)), i(Ma.t, -1)));
Ra.push(la.v(g(Na.p, i(Ta, ya(na, 2 * Math.PI * va / sa))), Na.t)); Pa.push(la.v(g(Na.p, i(Ta, pa)), Na.t));
}
var Ua = [], Va = [];
for (va = 0; va < sa; va++) {
var Wa = g(i(Ma.u, wa[va]), i(Ma.v, xa[va])), Xa = g(i(Na.u, wa[va]), i(Na.v, xa[va]));
Ua.push(la.v(g(Ma.p, i(Wa, pa)), i(Wa, -1))); Va.push(la.v(g(Na.p, i(Xa, pa)), i(Xa, -1)));
}
for (va = 0; va < sa; va++) {
var Ya = (va + 1) % sa;
la.t(Qa[va], Oa[va], Qa[Ya]); la.t(Qa[Ya], Oa[va], Oa[Ya]); la.t(Ra[va], Ra[Ya], Pa[va]); la.t(Ra[Ya], Pa[Ya], Pa[va]);
la.t(Ua[va], Va[va], Ua[Ya]); la.t(Ua[Ya], Va[va], Va[Ya]);
}
la.fechar();
}
function G(la, ma, na, oa) {
la.abrir();
var pa = oa.segs, qa = oa.passo, ra = [], sa = [], ta, ua = !ma.curvas, va = ma.em(0), wa = va.t;
for (ta = 0; ta < pa; ta++) { ra.push(Math.cos(2 * Math.PI * ta / pa)); sa.push(Math.sin(2 * Math.PI * ta / pa)); }
function xa(Ga) { return ua ? { p: g(va.p, i(wa, Ga)), t: wa, u: va.u, v: va.v } : ma.em(Ga); }
function ya(Ga, Ha) { return oa.ro - oa.h * z(Ga / qa + Ha / pa); }
function za(Ga, Ha) { return ya(Ga, Ha) - oa.e; }
function Aa(Ga, Ha, Ia, Ja, Ka) {
var La = xa(Ga), Ma = Ha % pa, Na = g(i(La.u, ra[Ma]), i(La.v, sa[Ma])), Oa = g(i(La.u, -sa[Ma]), i(La.v, ra[Ma])), Pa = Ia(Ga, Ha);
var Qa = qa / 24, Ra = Ka ? 0 : (Ia(Ga + Qa, Ha) - Ia(Ga - Qa, Ha)) / (2 * Qa), Sa = m(g(g(Na, i(La.t, -Ra)), i(Oa, -Ra * qa / (2 * Math.PI * Pa))));
return la.v(g(La.p, i(Na, Pa)), Ja ? i(Sa, -1) : Sa);
}
function Ba(Ga, Ha, Ia, Ja) { if (Ja) la.t(Ga, Ia, Ha); else la.t(Ga, Ha, Ia); }
function Ca(Ga, Ha, Ia, Ja, Ka) {
var La = qa / Ka, Ma = Math.floor(Ga / La), Na = Math.ceil((Ha + qa) / La), Oa, Pa = null, Qa = null;
for (Oa = Ma; Oa <= Na; Oa++) {
var Ra = [], Sa = [];
for (ta = 0; ta <= pa; ta++) { var Ta = Math.max(Ga, Math.min(Ha, Oa * La - qa * ta / pa)); Sa.push(Ta); Ra.push(Pa && Qa[ta] === Ta ? Pa[ta] : Aa(Ta, ta, Ia, Ja)); }
if (Pa) for (ta = 0; ta < pa; ta++) {
if (Pa[ta] !== Ra[ta]) Ba(Pa[ta], Pa[ta + 1], Ra[ta], Ja);
if (Pa[ta + 1] !== Ra[ta + 1]) Ba(Pa[ta + 1], Ra[ta + 1], Ra[ta], Ja);
}
Pa = Ra; Qa = Sa;
}
}
function Da(Ga, Ha) {
var Ia = null;
Ga.forEach(function (Ja) {
var Ka = []; for (ta = 0; ta < pa; ta++) Ka.push(Aa(Ja[0], ta, Ja[1], Ha, true));
if (Ia) for (ta = 0; ta < pa; ta++) { var La = (ta + 1) % pa; Ba(Ia[ta], Ia[La], Ka[ta], Ha); Ba(Ia[La], Ka[La], Ka[ta], Ha); }
Ia = Ka;
});
}
function Ea(Ga, Ha, Ia, Ja, Ka) {
if (2 * Ia + 3 * qa >= na) { Ca(0, na, Ga, Ja, Ka); return; }
var La = Ia, Ma = na - Ia, Na = function () { return Ha; };
if (Ia > 0) Ca(0, La, Ga, Ja, Ka);
var Oa = Ia > 0 ? [[La, Ga], [La + qa, Na]] : [[0, Na]];
ma.marcas.forEach(function (Pa) { if (Pa > La + qa + 1e-6 && Pa < Ma - qa - 1e-6) Oa.push([Pa, Na]); });
if (Ia > 0) Oa.push([Ma - qa, Na], [Ma, Ga]); else Oa.push([na, Na]);
Da(Oa, Ja);
if (Ia > 0) Ca(Ma, na, Ga, Ja, Ka);
}
var Fa = oa.ro - 0.35 * oa.h;
Ea(ya, Fa, oa.jan, false, oa.nr); Ea(za, oa.ri, oa.janInt, true, oa.nr);
[[0, -1], [na, 1]].forEach(function (Ga) {
var Ha = xa(Ga[0]), Ia = [], Ja = [], Ka = i(Ha.t, Ga[1]);
for (ta = 0; ta < pa; ta++) {
var La = g(i(Ha.u, ra[ta]), i(Ha.v, sa[ta])), Ma = 2 * oa.jan + 3 * qa >= na || oa.jan > 0, Na = 2 * oa.janInt + 3 * qa >= na || oa.janInt > 0;
Ia.push(la.v(g(Ha.p, i(La, Ma ? ya(Ga[0], ta) : Fa)), Ka)); Ja.push(la.v(g(Ha.p, i(La, Na ? za(Ga[0], ta) : oa.ri)), Ka));
}
for (ta = 0; ta < pa; ta++) { var Oa = (ta + 1) % pa; if (Ga[1] < 0) { la.t(Ia[ta], Ja[ta], Ia[Oa]); la.t(Ia[Oa], Ja[ta], Ja[Oa]); } else { la.t(Ia[ta], Ia[Oa], Ja[ta]); la.t(Ia[Oa], Ja[Oa], Ja[ta]); } }
});
la.fechar();
}
function H(la, ma) {
var na = w.teto - w.usado, oa = la / ma, pa = Math.min(oa, 0.5 / ma);
var qa = (oa + pa) * 14 * 4 * 2, ra = (oa + pa) * 22 * 4 * 2, sa = oa * 9 * 3 * 2 + pa * 54, ta = Math.min(oa, 1.2 / ma) * 112 + pa * 112;
if (ra <= Math.min(na, 16000)) return { q: "A", segs: 22, nr: 4, jan: la, janInt: 0.25 };
if (qa <= Math.min(na, 30000)) return { q: "A", segs: 14, nr: 4, jan: la, janInt: 0.25 };
if (sa <= na) return { q: "B", segs: 9, nr: 3, jan: la, janInt: 0.25 };
if (ta <= na) return { q: "C", segs: 14, nr: 4, jan: 0.6, janInt: 0.25 };
return null;
}
function I(la, ma, na, oa, pa) {
var qa = o(na), ra = k(na, qa), sa = 0.35 * oa, ta = 0.14 * pa, ua = 0.44 * pa, va = 0.545 * pa;
[1, -1].forEach(function (wa) {
la.abrir();
var xa = [], ya; for (ya = 0; ya < 8; ya++) xa.push(g(g(g(ma, i(na, (ya & 1 ? 1 : -1) * sa)), i(ra, (ya & 2 ? 1 : -1) * ta)), i(qa, wa * (ya & 4 ? va : ua))));
[[0, 1, 3, 2, 0], [4, 5, 7, 6, 1], [0, 1, 5, 4, 2], [2, 3, 7, 6, 3], [0, 2, 6, 4, 4], [1, 3, 7, 5, 5]].forEach(function (za) {
var Aa = m(k(h(xa[za[1]], xa[za[0]]), h(xa[za[3]], xa[za[0]]))), Ba = i(g(xa[za[0]], xa[za[2]]), 0.5), Ca = h(Ba, g(ma, i(qa, wa * (ua + va) / 2)));
var Da = j(Aa, Ca) > 0 ? [0, 1, 2, 3] : [0, 3, 2, 1]; if (j(Aa, Ca) < 0) Aa = i(Aa, -1);
var Ea = Da.map(function (Fa) { return la.v(xa[za[Fa]], Aa); }); la.t(Ea[0], Ea[1], Ea[2]); la.t(Ea[0], Ea[2], Ea[3]);
});
la.fechar();
});
}
var J = { R: null, porId: null, grade: null, caixas: [] };
function K(la) { return Math.floor(la[0] / 0.05) + "," + Math.floor(la[1] / 0.05) + "," + Math.floor(la[2] / 0.05); }
function L(la, ma) {
var na = [];
if (!la || typeof ma !== "function") return na;
N(la.familias).forEach(function (oa) {
var pa = !!oa && oa.famId === "ele-padrao-entrada";
if (!oa || (!pa && String(oa.famId || "").indexOf("ele-caixa") !== 0)) return;
var qa = null; try { qa = ma(oa.famId, oa.tipoId, oa.inst || {}); } catch (ya) { qa = null; }
var ra = qa && qa.caixa; if (!ra) return;
if (pa) { var sa = qa.valores || {}; if (!(e(sa.Caixa_passagem, 0) > 0)) return; ra = { x0: e(sa.Saida_X, 0) - 0.23, x1: e(sa.Saida_X, 0) + 0.23, y0: -0.47, y1: 0, z0: -e(sa.Recuo, 0.7) - 0.23, z1: -e(sa.Recuo, 0.7) + 0.23 }; }
var ta = (ra.x0 + ra.x1) / 2, ua = (ra.z0 + ra.z1) / 2, va = e(oa.rotY, 0), wa = Math.cos(va), xa = Math.sin(va);
na.push({ id: oa.id, c: [e(oa.x, 0) + ta * wa + ua * xa, e(oa.y, 0) + (ra.y0 + ra.y1) / 2, e(oa.z, 0) - ta * xa + ua * wa], meia: Math.max(ra.x1 - ra.x0, ra.z1 - ra.z0, ra.y1 - ra.y0) / 2,
parede: pa ? 0.03 : oa.famId === "ele-caixa-enterrada" && qa.valores ? e(qa.valores.Parede, 0) : 0 });
});
return na;
}
function M(la, ma, na) {
J.R = la || null; J.porId = null; J.grade = null; x();
try { J.caixas = L(ma, na); } catch (oa) { J.caixas = []; }
}
function N(la) { return Array.isArray(la) ? la : []; }
function O() {
if (J.grade || !J.R) return;
J.porId = {}; J.grade = {};
var la = a.BimInst; try { J.curvas = la && la.curvasDe ? la.curvasDe(J.R.trechos, J.R.pecas) : {}; } catch (ma) { J.curvas = {}; }
(J.R.trechos || []).forEach(function (ma) {
J.porId[ma.id] = ma;
[n(ma.p1), n(ma.p2)].forEach(function (na, oa) { var pa = K(na); (J.grade[pa] = J.grade[pa] || []).push({ t: ma, lado: oa }); });
});
}
function P(la, ma) {
O(); if (!J.grade) return [];
var na = [], oa, pa, qa, ra = Math.floor(la[0] / 0.05), sa = Math.floor(la[1] / 0.05), ta = Math.floor(la[2] / 0.05);
for (oa = -1; oa <= 1; oa++) for (pa = -1; pa <= 1; pa++) for (qa = -1; qa <= 1; qa++) {
var ua = J.grade[(ra + oa) + "," + (sa + pa) + "," + (ta + qa)]; if (!ua) continue;
ua.forEach(function (va) {
if (va.t === ma || va.t.id === (ma && ma.id)) return;
var wa = n(va.lado ? va.t.p2 : va.t.p1); if (l(h(wa, la)) <= 0.02) na.push(va);
});
}
return na;
}
function Q(la) {
O(); if (!J.porId) return false;
var ma = J.porId[la.id]; if (!ma) return false;
return l(h(n(ma.p1), n(la.p1))) < 1e-4 && l(h(n(ma.p2), n(la.p2))) < 1e-4;
}
function R(la) {
for (var ma = 0; ma < J.caixas.length; ma++) {
var na = J.caixas[ma], oa = na.meia + 0.03;
if (Math.abs(la[0] - na.c[0]) <= oa && Math.abs(la[1] - na.c[1]) <= oa && Math.abs(la[2] - na.c[2]) <= oa) return { id: na.id, familia: true, parede: na.parede };
}
if (!J.R) return null;
var pa = J.R.pecas || [], qa;
for (qa = 0; qa < pa.length; qa++) {
var ra = pa[qa]; if (!ra || String(ra.peca || "").indexOf("caixa") !== 0) continue;
var sa = ra.hub || {}, ta = e(sa.r, 0.08) + 0.03, ua = e(sa.yBot, e(ra.y, 0) - 0.06) - 0.05, va = e(sa.yTop, e(ra.y, 0) + 0.06) + 0.05;
if (Math.abs(e(ra.x, 0) - la[0]) <= ta && Math.abs(e(ra.z, 0) - la[2]) <= ta && la[1] >= ua && la[1] <= va) return ra;
}
return null;
}
var S = { elet_corrugado: 1, elet_corrugado_ref: 1, elet_flexivel_metalico: 1, elet_pead: 1 };
function T(la, ma, na, oa, pa, qa) {
if (e(la.curvaDN, 0) > 0) {
O(); var ra = (J.curvas || {})[la.id], sa = ra && ra[ma ? "p2" : "p1"], ta = sa && J.porId[sa.viz];
if (ta) { var ua = n(sa.vizLado ? ta.p1 : ta.p2), va = n(sa.vizLado ? ta.p2 : ta.p1); return { C: na, dleg: ma ? i(oa, -1) : oa, dn: m(h(ua, va)), Rb: sa.R, tl: sa.tl, del: sa.del }; }
}
var wa = P(na, la);
if (wa.length !== 1) return null;
var xa = wa[0], ya = xa.t; if (!S[ya.material] || ya.sistema !== la.sistema) return null;
if ((ya.material === "elet_pead") !== (la.material === "elet_pead")) return null;
if (R(na)) return null;
var za = n(xa.lado ? ya.p1 : ya.p2), Aa = m(h(za, na)), Ba = l(h(za, na)), Ca = ma ? i(oa, -1) : oa;
var Da = m(Ca), Ea = Math.max(-1, Math.min(1, j(Da, Aa))), Fa = Math.PI - Math.acos(Ea);
if (Fa < 0.035 || Fa > Math.PI - 0.17) return null;
var Ga = (qa.raio || t * qa.de) * f, Ha = Ga * Math.tan(Fa / 2), Ia = 0.45 * Math.min(pa, Ba);
if (Ha > Ia) { Ha = Ia; Ga = Ha / Math.tan(Fa / 2); }
return { C: na, dleg: Ca, dn: Aa, Rb: Ga, tl: Ha, del: Fa };
}
var U = 0.0855 / 2, V = 0.0605;
function W(la, ma) {
var na = R(ma); if (!na || na.peca !== "caixa_octogonal") return 0;
var oa = e(na.x, 0), pa = e(na.z, 0), qa = e(na.y, 0), ra = qa + V, sa = m(h(la, ma)), ta = l(h(la, ma));
var ua = ma[0] - oa, va = ma[2] - pa, wa = sa[0] * sa[0] + sa[2] * sa[2], xa = 2 * (ua * sa[0] + va * sa[2]), ya = ua * ua + va * va - U * U, za = Infinity;
if (ya >= 0) return 0;
if (wa > 1e-9) { var Aa = xa * xa - 4 * wa * ya; if (Aa >= 0) za = Math.min(za, (-xa + Math.sqrt(Aa)) / (2 * wa)); }
if (sa[1] > 1e-6 && ma[1] < ra) za = Math.min(za, (ra - ma[1]) / sa[1]);
if (sa[1] < -1e-6 && ma[1] > qa) za = Math.min(za, (ma[1] - qa) / -sa[1]);
return isFinite(za) && za > 0 ? Math.min(za, ta * 0.45) : 0;
}
function X(la, ma) {
ma = ma || {};
var na = C(la.material, la.dn); if (!na) return null;
var oa = n(la.p1), pa = n(la.p2), qa = m(h(pa, oa)), ra = l(h(pa, oa));
if (ra < 1e-6) return null;
var sa = Math.max(0, e(ma.recuo1, 0), ma.semRecuoCaixa ? 0 : W(pa, oa)), ta = Math.max(0, e(ma.recuo2, 0), ma.semRecuoCaixa ? 0 : W(oa, pa));
if (sa + ta > ra - 0.002) { var ua = (ra - 0.002) / Math.max(1e-9, sa + ta); sa *= Math.max(0, ua); ta *= Math.max(0, ua); }
var va = g(oa, i(qa, sa)), wa = h(pa, i(qa, ta)), xa = null, ya = null;
if (S[la.material] && Q(la)) { xa = sa === 0 ? T(la, 0, oa, qa, ra, na) : null; ya = ta === 0 ? T(la, 1, pa, qa, ra, na) : null; }
var za = D(va, wa, xa, ya); za.cotas = na; za.A = va; za.B = wa; za.P1 = oa; za.P2 = pa;
return za;
}
var Y = { m: new Map(), tris: 0, MAX_TRIS: 600000, acertos: 0, faltas: 0 };
function Z(la) { return Math.round(la * 1e5) / 1e5; }
function _(la, ma) {
return la.map(function (na) {
var oa = na.malha, pa = Object.create(q.prototype), qa = oa.pos, ra = new Array(qa.length), sa;
pa.nrm = oa.nrm; pa.idx = oa.idx; pa.cascas = oa.cascas;
for (sa = 0; sa < qa.length; sa += 3) { ra[sa] = qa[sa] + ma[0]; ra[sa + 1] = qa[sa + 1] + ma[1]; ra[sa + 2] = qa[sa + 2] + ma[2]; }
pa.pos = ra; return { papel: na.papel, malha: pa };
});
}
function $(la) { var ma = 0; la.forEach(function (na) { ma += na.malha.idx.length / 3; }); return ma; }
function aa(la, ma, na, oa, pa, qa, ra, sa) {
var ta = oa.de * f / 2, ua = oa.di * f / 2, va = new q(), wa = na.tipo === "rigido" ? 0.010 : 0, xa = g(pa, i(qa, ra + wa));
var ya = D(pa, xa, null, null); E(va, ya, [[0, ta], [ya.L, ta]], [[0, ua], [ya.L, ua]], 14, false); la.push({ papel: "corpo", malha: va });
if (na.tipo === "helice" && oa.terminal) {
var za = oa.terminal, Aa = new q(), Ba = za.d * f / 2, Ca = Math.min(za.D * f / 2, ta), Da = za.D1 * f / 2, Ea = 0.10 * za.D1 * f, Fa;
Fa = D(g(xa, i(qa, -0.4 * ra)), g(xa, i(qa, Ea)), null, null);
E(Aa, Fa, [[0, ua * 0.985], [Fa.L - Ea, ua * 0.985], [Fa.L - Ea, Da - 0.002], [Fa.L - 0.35 * Ea, Da], [Fa.L, Da]], [[0, Math.min(Ba, ua * 0.94)], [Fa.L - 1.4 * Ea, Math.min(Ba, ua * 0.94)], [Fa.L - 0.6 * Ea, Math.max(Ba, 0.72 * Da)], [Fa.L, Da - 0.003]], 20, false);
la.push({ papel: "luva", malha: Aa }); ma.push({ s: sa, tipo: "terminal" });
}
return xa;
}
function ba(la, ma, na, oa, pa, qa, ra, sa) {
var ta = [], ua = [], va = new q(), wa = r[la.material], xa = A[na] || A.perto, ya = oa.L, za = pa.de * f / 2, Aa = pa.di * f / 2, Ba;
var Ca = oa.marcas.map(function (Ua) { return [Ua, Aa]; }), Da = {};
if (wa.tipo === "corrugado") {
var Ea = pa.altura * f;
if (na === "perto") {
var Fa = pa.passo * f, Ga = 2 * Math.max(1, Math.floor(ya / Fa)), Ha = [];
for (Ba = 0; Ba <= Ga; Ba++) Ha.push([Ba === Ga ? ya : ya * Ba / Ga, Ba % 2 === 0 ? za : za - Ea]);
E(va, oa, Ha, Ca, xa, true);
Da = { aneis: Ga / 2 + 1, passoReal: ya / (Ga / 2), onda: true };
} else {
var Ia = za - 0.35 * Ea; E(va, oa, oa.marcas.map(function (Ua) { return [Ua, Ia]; }), Ca, xa, false);
Da = { aneis: 0, onda: false };
}
} else if (wa.tipo === "helice") {
if (sa) { G(va, oa, ya, { ro: za, h: pa.altura * f, e: pa.e * f, ri: Aa, passo: pa.passo * f, segs: sa.segs, nr: sa.nr, jan: sa.jan, janInt: sa.janInt }); Da = { helice: sa.q, passo: pa.passo, raio: Math.min(oa.c1 ? oa.c1.Rb : Infinity, oa.c2 ? oa.c2.Rb : Infinity) }; }
else { E(va, oa, oa.marcas.map(function (Ua) { return [Ua, za - 0.35 * pa.altura * f]; }), Ca, xa, false); Da = { helice: "" }; }
} else if (wa.tipo === "espiral") {
if (na === "perto") { F(va, oa, ya, za, Aa, pa.passo * f, u, 16); Da = { espiral: true, passo: pa.passo }; }
else { E(va, oa, oa.marcas.map(function (Ua) { return [Ua, za - 0.4 * u]; }), Ca, xa, false); Da = { espiral: false }; }
} else {
E(va, oa, oa.marcas.map(function (Ua) { return [Ua, za]; }), Ca, xa, false);
Da = { liso: true };
}
ta.push({ papel: "corpo", malha: va });
var Ja = { 1: oa.A, 2: oa.B };
if (na === "perto") [[qa, 1, oa.A, i(oa.em(0).t, -1), 0], [ra, 2, oa.B, oa.em(ya).t, ya]].forEach(function (Ua) { if (Ua[0] && Ua[0].parede > 0) Ja[Ua[1]] = aa(ta, ua, wa, pa, Ua[2], Ua[3], Ua[0].parede, Ua[4]); });
if (wa.tipo === "rigido") {
var Ka = new q(), La = new q(), Ma = new q(), Na = A[na] ? Math.max(12, A[na]) : 12, Oa = pa.barra * f, Pa = pa.luva.L * f, Qa = pa.luva.od * f / 2, Ra = Math.min(1.2 * f, Pa / 6);
for (var Sa = Oa; Sa < ya - 0.05; Sa += Oa) {
var Ta = D(g(oa.A, i(oa.d, Sa - Pa / 2)), g(oa.A, i(oa.d, Sa + Pa / 2)), null, null);
E(La, Ta, [[0, za + 0.0004], [Ra, Qa], [Pa - Ra, Qa], [Pa, za + 0.0004]], [[0, za], [Pa, za]], Na, false);
if (wa.curva && na === "perto") I(Ka, g(oa.A, i(oa.d, Sa)), oa.d, Pa, 2 * Qa);
ua.push({ s: Sa, tipo: "luva" });
}
if (La.idx.length) ta.push({ papel: "luva", malha: La });
if (Ka.idx.length) ta.push({ papel: "luva", malha: Ka });
[[ra, Ja[2], oa.d, true], [qa, Ja[1], i(oa.d, -1), false]].forEach(function (Ua) {
if (!Ua[0]) return;
var Va = pa.bucha, Wa = Va.rosca * f / 2, Xa = Va.altura * f, Ya = Va.arruela * f, Za = Ua[1], _a = Ua[2];
var $a = D(g(Za, i(_a, -Ya - 0.0003)), g(Za, i(_a, -0.0003)), null, null), ab = D(Za, g(Za, i(_a, Xa)), null, null);
if (!(Ua[0].parede > 0)) E(Ma, $a, [[0, Wa + 0.0035], [Ya, Wa + 0.0035]], [[0, za * 0.98], [Ya, za * 0.98]], 16, false);
E(Ma, ab, [[0, Wa + 0.0035], [1.5 * f, Wa + 0.0035], [1.5 * f, Wa + 0.0008], [Xa, Wa + 0.0008]], [[0, Aa], [Xa, Aa]], 16, false);
ua.push({ s: Ua[3] ? ya : 0, tipo: "bucha" });
});
if (Ma.idx.length) ta.push({ papel: "elet_aluminio", malha: Ma });
}
return { partes: ta, juntas: ua, info: Da };
}
function ca(la, ma) {
var na = la && r[la.material]; if (!na || !la.p1 || !la.p2) return null;
ma = ma || {};
var oa = C(la.material, la.dn); if (!oa) return null;
var pa = X(la, ma); if (!pa) return null;
var qa = ma.lod === "longe" || ma.lod === "icone" ? "longe" : "perto";
var ra = 0, sa = null;
if (qa === "perto" && na.tipo === "helice") { sa = H(pa.L, oa.passo * f); if (!sa) v.cortados++; }
if (qa === "perto") {
if (na.tipo === "corrugado") ra = Math.round(pa.L / (oa.passo * f)) * 2 * A.perto * 2 + 100;
else if (na.tipo === "espiral") ra = Math.round(pa.L / (oa.passo * f / 4)) * 16 * 2 + 200;
if (ra && v.usado + ra > v.teto) { qa = "longe"; v.cortados++; ra = 0; }
}
var ta = na.tipo === "rigido" || na.tipo === "helice", ua = ta ? R(pa.P1) : null, va = ta ? R(pa.P2) : null;
function wa(Ha) { return Ha ? [Z(Ha.dn[0]), Z(Ha.dn[1]), Z(Ha.dn[2]), Z(Ha.tl), Z(Ha.Rb), Z(Ha.C[0] - pa.P1[0]), Z(Ha.C[1] - pa.P1[1]), Z(Ha.C[2] - pa.P1[2])] : 0; }
var xa = JSON.stringify([la.material, e(la.dn, 0), qa, Z(pa.P2[0] - pa.P1[0]), Z(pa.P2[1] - pa.P1[1]), Z(pa.P2[2] - pa.P1[2]),
Z(pa.A[0] - pa.P1[0]), Z(pa.A[1] - pa.P1[1]), Z(pa.A[2] - pa.P1[2]), Z(pa.B[0] - pa.P1[0]), Z(pa.B[1] - pa.P1[1]), Z(pa.B[2] - pa.P1[2]),
wa(pa.c1), wa(pa.c2), ua ? 1 + Z(e(ua.parede, 0)) : 0, va ? 1 + Z(e(va.parede, 0)) : 0, sa ? sa.q : ""]);
var ya = pa.P1, za = Y.m.get(xa);
if (za) { Y.acertos++; Y.m.delete(xa); Y.m.set(xa, za); }
else {
Y.faltas++;
var Aa = ba(la, ma, qa, pa, oa, ua, va, sa);
za = { partes: _(Aa.partes, i(ya, -1)), juntas: Aa.juntas, info: Aa.info, inicio: h(pa.inicio, ya), fim: h(pa.fim, ya) };
Y.m.set(xa, za); Y.tris += $(za.partes);
while (Y.tris > Y.MAX_TRIS && Y.m.size > 1) { var Ba = Y.m.keys().next().value, Ca = Y.m.get(Ba); Y.tris -= $(Ca.partes); Y.m.delete(Ba); }
}
var Da = _(za.partes, ya), Ea = $(Da);
if (na.tipo === "helice") w.usado += Ea; else v.usado += Ea;
var Fa = d(), Ga = Fa ? Fa.cotasTubo(la.material, la.dn, la.classe) : { de: oa.de, e: oa.e };
return { partes: Da, cotas: Ga, juntas: za.juntas.map(function (Ha) { return { s: Ha.s, tipo: Ha.tipo }; }), inicio: g(za.inicio, ya), fim: g(za.fim, ya), aConferir: oa.aConferir,
ele: { lod: qa, tipo: na.tipo, tris: Ea, info: za.info, catalogo: oa, curvas: pa.curvas, comprimento: pa.L } };
}
function da(la, ma, na) {
var oa = la && r[la.material]; if (!oa || !oa.curva || !/^joelho(90|45)$/.test(String(la.tipo)) || !ma || ma.length !== 2 || ma[0].passante || ma[1].passante) return null;
var pa = C(la.material, la.dn), qa = pa && pa.curva; if (!qa) return null;
var ra = n(la), sa = m(ma[0].dir), ta = m(ma[1].dir), ua = Math.PI - Math.acos(Math.max(-1, Math.min(1, j(sa, ta))));
if (ua < 0.035 || ua > Math.PI - 0.17) return null;
var va = qa.A - qa.R, wa = qa.R * Math.tan(ua / 2), xa = (wa + va) * f, ya = pa.de * f / 2, za = pa.di * f / 2, Aa = na && na.lod === "longe", Ba = Aa ? 8 : 18;
var Ca = g(ra, i(sa, xa)), Da = g(ra, i(ta, xa)), Ea = new q(), Fa = new q(), Ga = new q();
var Ha = D(Ca, ra, null, { C: ra, dleg: sa, dn: ta, Rb: qa.R * f, tl: wa * f, del: ua }), Ia = D(ra, Da, { C: ra, dleg: ta, dn: sa, Rb: qa.R * f, tl: wa * f, del: ua }, null);
[Ha, Ia].forEach(function (Oa) { E(Ea, Oa, Oa.marcas.map(function (Pa) { return [Pa, ya]; }), Oa.marcas.map(function (Pa) { return [Pa, za]; }), Ba, false); });
var Ja = pa.luva.L * f, Ka = pa.luva.od * f / 2, La = Math.min(1.2 * f, Ja / 6);
[[Ca, sa], [Da, ta]].forEach(function (Oa) {
var Pa = D(g(Oa[0], i(Oa[1], -Ja / 2)), g(Oa[0], i(Oa[1], Ja / 2)), null, null);
E(Fa, Pa, [[0, ya + 0.0004], [La, Ka], [Ja - La, Ka], [Ja, ya + 0.0004]], [[0, ya], [Ja, ya]], Aa ? 8 : 16, false);
if (!Aa) I(Ga, Oa[0], Oa[1], Ja, 2 * Ka);
});
var Ma = [{ papel: "corpo", malha: Ea }, { papel: "luva", malha: Fa }]; if (Ga.idx.length) Ma.push({ papel: "luva", malha: Ga });
var Na = la.tipo === "joelho45";
return { partes: Ma, portas: ma.map(function (Oa) { return { trecho: Oa.trecho, lado: Oa.lado, dir: Oa.dir, recuo: xa, z: xa, pb: 0, dn: Oa.dn, ramal: false }; }),
cotas: { de: pa.de, e: pa.e, od: pa.luva.od, z: Math.round(xa / f * 10) / 10, R: qa.R, A: qa.A, pb: 0, luva: pa.luva, origem: { z: Na ? "proporcao" : "catalogo", R: "proporcao" }, fontes: [qa.id, pa.luva.id], aConferir: Na }, aConferir: Na };
}
function ea() { x(); }
function fa(la) { la = la || {}; if (la.orcamento != null) v.teto = e(la.orcamento, v.teto); }
function ga() { return { orcamentoTeto: v.teto, usado: v.usado, cortados: v.cortados, cacheTris: Y.tris, cacheItens: Y.m.size, acertos: Y.acertos, faltas: Y.faltas }; }
function ha() { Y.m.clear(); Y.tris = 0; Y.acertos = 0; Y.faltas = 0; }
var ia = { elet_corrugado: "#E3B400", elet_corrugado_ref: "#DD6A12", elet_roscavel: "#3F4042", elet_pvc_enterrado: "#3F4042", elet_pead: "#31353D", elet_soldavel: "#B8B8B2", elet_flexivel_metalico: "#2B2B2B" };
function ja() {
var la = d(), ma = b("BimInst", "./biminst.js");
if (la && la.APAR) {
Object.keys(ia).forEach(function (ua) {
var va = la.APAR[ua] || { rug: 0.55, met: 0, verniz: 0, env: 0.5 };
la.APAR[ua] = { cor: ia[ua], rug: ua === "elet_pead" ? 0.3 : ua === "elet_flexivel_metalico" ? 0.7 : (ua.indexOf("corrugado") >= 0 ? 0.5 : va.rug), met: 0, verniz: 0, env: ua === "elet_pead" ? 1.1 : 0.5,
nome: (r[ua] ? "eletroduto " + r[ua].nome : va.nome) };
});
if (la.PAPEL) la.PAPEL.elet_aluminio = { cor: "#B9BEC4", rug: 0.38, met: 0.85, verniz: 0, nome: "bucha e arruela de alumínio" };
if (la.JUNTA) la.JUNTA.elet_flexivel_metalico = "eletro";
}
if (ma && ma.MATERIAIS && !ma.MATERIAIS.elet_flexivel_metalico) {
ma.MATERIAIS.elet_flexivel_metalico = { nome: "Eletroduto flexível metálico com capa de PVC (sealtubo)", norma: "catálogo de fabricante (cotas sem-fonte-conferir)", dns: [20, 25, 32], dn: 20, flexivel: true, semSinapi: true };
var na = ma.SISTEMAS && ma.SISTEMAS.eletrica;
if (na && na.materiais.indexOf("elet_flexivel_metalico") < 0) na.materiais.push("elet_flexivel_metalico");
}
if (ma && typeof ma.rede === "function" && !ma.rede._eleGeo) {
var oa = ma.rede, pa = function (ua, va) { var wa = oa.apply(this, arguments); try { M(wa, ua, va); } catch (xa) {} return wa; };
pa._eleGeo = true; ma.rede = pa;
}
var qa = a.BimInstUI;
if (qa && typeof qa.malhas === "function" && !qa.malhas._eleGeoOrc) {
var ra = qa.malhas, sa = function () { x(); return ra.apply(this, arguments); };
sa._eleGeoOrc = true; for (var ta in ra) if (Object.prototype.hasOwnProperty.call(ra, ta)) sa[ta] = ra[ta]; qa.malhas = sa;
}
}
var ka = { VERSAO: 1, MAPA: r, ORCAMENTO: v, SEGS: A, COR: ia, ALTURA_ONDA_FRAC: s, RAIO_CURVA_FATOR: t,
ORC_HELICE: w, conexao: da, onda: z, _cascaHelice: G,
tubo: ca, caminho: X, cotas: C, registrarRede: M, zerarOrcamento: ea, configurar: fa, estatisticas: ga, limparCache: ha, instalar: ja,
Malha: q, caixaEm: R, redeAtual: function () { return J.R; }, _montarCaminho: D, _casca: E, ehFlexivel: function (la) { return !!S[la]; } };
a.EleGeo = ka;
if (typeof module !== "undefined" && module.exports) module.exports = ka;
try { ja(); } catch (la) {}
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
