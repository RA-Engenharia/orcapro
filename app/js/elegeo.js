/*RA:82a38cfb0d16945f5e19a5755a78023c:63ea00c7c2ae147fe096aa93da2e8fe4*/
(function (a) {
"use strict";
function b(na, oa) {
if (a[na]) return a[na];
if (typeof require === "function") { try { return require(oa); } catch (pa) {} }
return null;
}
function c() { return b("EleCatalogoDados", "./elecatalogodados.js"); }
function d() { return b("HidGeo", "./biminstgeo.js"); }
function e(na, oa) { var pa = Number(na); return isFinite(pa) ? pa : oa; }
var f = 0.001;
function g(na, oa) { return [na[0] + oa[0], na[1] + oa[1], na[2] + oa[2]]; }
function h(na, oa) { return [na[0] - oa[0], na[1] - oa[1], na[2] - oa[2]]; }
function i(na, oa) { return [na[0] * oa, na[1] * oa, na[2] * oa]; }
function j(na, oa) { return na[0] * oa[0] + na[1] * oa[1] + na[2] * oa[2]; }
function k(na, oa) { return [na[1] * oa[2] - na[2] * oa[1], na[2] * oa[0] - na[0] * oa[2], na[0] * oa[1] - na[1] * oa[0]]; }
function l(na) { return Math.sqrt(j(na, na)); }
function m(na) { var oa = l(na); return oa > 1e-12 ? [na[0] / oa, na[1] / oa, na[2] / oa] : [0, 0, 0]; }
function n(na) { return Array.isArray(na) ? na : [e(na.x, 0), e(na.y, 0), e(na.z, 0)]; }
function o(na) { var oa = Math.abs(na[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]; return m(k(oa, na)); }
function p(na, oa, pa) { var qa = Math.cos(pa), ra = Math.sin(pa); return g(g(i(na, qa), i(k(oa, na), ra)), i(oa, j(oa, na) * (1 - qa))); }
function q() { this.pos = []; this.nrm = []; this.idx = []; this.cascas = []; }
q.prototype.v = function (na, oa) { this.pos.push(na[0], na[1], na[2]); this.nrm.push(oa[0], oa[1], oa[2]); return this.pos.length / 3 - 1; };
q.prototype.t = function (na, oa, pa) { this.idx.push(na, oa, pa); };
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
function z(na) { na = (na - Math.floor(na)) * 12; var oa = Math.floor(na), pa = y[oa % 12], qa = y[(oa + 1) % 12]; return pa + (qa - pa) * (na - oa); }
var A = { perto: 10, longe: 8 };
function B(na) { var oa = c(); return oa ? oa.item(na) : null; }
function C(na, oa) {
var pa = r[na]; if (!pa) return null;
oa = e(oa, 25);
var qa = pa.ids ? pa.ids[oa] : pa.prefixo + oa, ra = qa ? B(qa) : null, sa = ra ? ra.cotas : {}, ta = ra && ra.cotas_nivel ? ra.cotas_nivel : {}, ua = ra && ra.fonte ? ra.fonte.nivel : "sem-fonte-conferir";
var va = { material: na, dn: oa, tipo: pa.tipo, id: ra ? qa : null, niveis: {}, fonte: ra ? ra.fonte : null, aConferir: !ra || ua === "sem-fonte-conferir" };
function wa(Ba) { return ta[Ba] || ua; }
if (pa.tipo === "corrugado") {
va.de = e(sa.diametro_externo_mm, oa); va.di = e(sa.diametro_interno_mm, oa * 0.78); va.e = e(sa.espessura_mm, (va.de - va.di) / 2);
va.passo = e(sa.passo_ondulacao_mm, 0.2 * oa); va.altura = s * (va.de - va.di) / 2;
va.niveis = { de: wa("diametro_externo_mm"), di: wa("diametro_interno_mm"), passo: wa("passo_ondulacao_mm"), altura: "sem-fonte-conferir" };
if (!ra) va.aConferir = true;
} else if (pa.tipo === "helice") {
va.de = e(sa.diametro_externo_mm, oa * 1.1); va.di = e(sa.diametro_interno_mm, 0.82 * va.de); va.e = e(sa.espessura_mm, 1.2); va.passo = e(sa.passo_ondulacao_mm, 0.202 * va.de);
va.altura = Math.max(1, (va.de - va.di) / 2 - va.e); va.raio = e(sa.raio_curva_mm, 8 * va.de);
va.niveis = { de: wa("diametro_externo_mm"), di: wa("diametro_interno_mm"), passo: wa("passo_ondulacao_mm"), e: wa("espessura_mm"), raio: wa("raio_curva_mm") };
var xa = B(pa.terminal + oa); if (xa) va.terminal = { d: xa.cotas.diametro_interno_mm, D: xa.cotas.diametro_externo_mm, D1: xa.cotas.diametro_aba_mm, L: xa.cotas.comprimento_mm, nivel: xa.fonte.nivel, id: xa.id };
if (!ra) va.aConferir = true;
} else if (pa.tipo === "espiral") {
va.de = e(sa.diametro_externo_mm, oa + 1); va.passo = e(sa.passo_espiral_mm, 7); va.di = va.de - 4; va.e = 2; va.altura = u / f;
va.niveis = { de: wa("diametro_externo_mm"), passo: wa("passo_espiral_mm"), di: "sem-fonte-conferir" }; va.aConferir = true;
} else {
va.de = e(sa.diametro_externo_mm != null ? sa.diametro_externo_mm : sa.diametro_externo_medio_mm, oa); va.e = e(sa.espessura_mm, 0.08 * va.de); va.di = va.de - 2 * va.e;
va.barra = e(sa.comprimento_barra_mm, 3000); va.niveis = { de: wa("diametro_externo_mm"), e: wa("espessura_mm"), barra: wa("comprimento_barra_mm") };
var ya = pa.luva ? B(pa.luva + oa) : null;
if (ya) va.luva = { L: ya.cotas.comprimento_mm, od: ya.cotas.diametro_externo_mm, nivel: (ya.cotas_nivel && ya.cotas_nivel.diametro_externo_mm) || ya.fonte.nivel, id: ya.id };
else va.luva = { L: 2 * (0.5 * va.de + 6), od: 1.22 * va.de + 3, nivel: "sem-fonte-conferir", id: null };
var za = pa.curva ? B(pa.curva + oa) : null;
if (za) va.curva = { A: za.cotas.dim_A_mm, R: za.cotas.raio_eixo_mm, nivel: za.fonte.nivel, id: za.id };
var Aa = pa.bucha ? B(pa.bucha + oa) : null;
va.bucha = Aa ? { rosca: Aa.cotas.diametro_rosca_mm, altura: Aa.cotas.altura_bucha_mm, arruela: Aa.cotas.espessura_arruela_mm, nivel: Aa.fonte.nivel, id: Aa.id }
: { rosca: va.de, altura: 10, arruela: 3, nivel: "sem-fonte-conferir", id: null };
}
return va;
}
function D(na, oa, pa, qa) {
var ra = m(h(oa, na)), sa = l(h(oa, na)), ta = 0;
function ua(Fa, Ga) {
var Ha = i(Fa.dleg, -1), Ia = g(Fa.C, i(Fa.dleg, Fa.tl)), Ja = m(g(Fa.dleg, Fa.dn)), Ka = g(Fa.C, i(Ja, Fa.Rb / Math.cos(Fa.del / 2)));
var La = m(h(Ia, Ka)), Ma = Fa.del / 2, Na = Fa.Rb * Ma;
function Oa(Qa) { return g(Ka, i(g(i(La, Math.cos(Qa)), i(Ha, Math.sin(Qa))), Fa.Rb)); }
function Pa(Qa) { var Ra = g(i(La, -Math.sin(Qa)), i(Ha, Math.cos(Qa))); return Ga ? i(Ra, -1) : Ra; }
return { La: Na, ponto: Oa, tang: Pa, meia: Ma };
}
var va = pa ? ua(pa, true) : null, wa = qa ? ua(qa, false) : null;
var xa = pa ? pa.tl : 0, ya = qa ? qa.tl : 0, za = Math.max(1e-6, sa - xa - ya);
var Aa = [];
if (va) Aa.push({ k: "arco", a: va, entrando: true, L: va.La });
Aa.push({ k: "reta", L: za, p0: g(na, i(ra, xa)) });
if (wa) Aa.push({ k: "arco", a: wa, entrando: false, L: wa.La });
Aa.forEach(function (Fa) {
Fa.s0 = ta; Fa.s1 = ta + Fa.L; ta = Fa.s1;
if (Fa.k === "reta") { Fa.t0 = ra; Fa.t1 = ra; Fa.eixo = null; Fa.ang = 0; }
else {
Fa.t0 = Fa.a.tang(Fa.entrando ? Fa.a.meia : 0); Fa.t1 = Fa.a.tang(Fa.entrando ? 0 : Fa.a.meia);
var Ga = k(Fa.t0, Fa.t1), Ha = Math.max(-1, Math.min(1, j(Fa.t0, Fa.t1)));
Fa.ang = Math.acos(Ha); Fa.eixo = l(Ga) > 1e-9 ? m(Ga) : o(Fa.t0);
}
});
var Ba = o(Aa[0].t0);
Aa.forEach(function (Fa) {
Fa.u0 = Ba;
if (Fa.k === "arco" && Fa.ang > 1e-9) Ba = p(Fa.u0, Fa.eixo, Fa.ang);
});
var Ca = ta, Da = [0];
Aa.forEach(function (Fa) {
if (Fa.k === "arco") { var Ga = Math.max(2, Math.ceil(Fa.ang / (Math.PI / 18))); for (var Ha = 1; Ha < Ga; Ha++) Da.push(Fa.s0 + Fa.L * Ha / Ga); }
Da.push(Fa.s1);
});
function Ea(Fa) {
if (Fa < 0) Fa = 0; if (Fa > Ca) Fa = Ca;
var Ga = Aa[Aa.length - 1], Ha;
for (Ha = 0; Ha < Aa.length; Ha++) if (Fa <= Aa[Ha].s1 + 1e-12) { Ga = Aa[Ha]; break; }
var Ia = Ga.L > 1e-12 ? (Fa - Ga.s0) / Ga.L : 0, Ja, Ka, La;
if (Ga.k === "reta") { Ja = g(Ga.p0, i(ra, Fa - Ga.s0)); Ka = ra; La = Ga.u0; }
else {
var Ma = Ga.entrando ? Ga.a.meia * (1 - Ia) : Ga.a.meia * Ia;
Ja = Ga.a.ponto(Ma); Ka = m(Ga.a.tang(Ma)); La = Ga.ang > 1e-9 ? p(Ga.u0, Ga.eixo, Ga.ang * Ia) : Ga.u0;
}
return { p: Ja, t: Ka, u: La, v: k(Ka, La) };
}
return { L: Ca, marcas: Da, em: Ea, inicio: Ea(0).p, fim: Ea(Ca).p, curvas: (pa ? 1 : 0) + (qa ? 1 : 0), d: ra, retaL: za, c1: pa, c2: qa };
}
function E(na, oa, pa, qa, ra, sa) {
na.abrir();
var ta = {};
function ua(Aa) { var Ba = String(Aa); return ta[Ba] || (ta[Ba] = oa.em(Aa)); }
var va = [], wa = [], xa;
for (xa = 0; xa < ra; xa++) { va.push(Math.cos(2 * Math.PI * xa / ra)); wa.push(Math.sin(2 * Math.PI * xa / ra)); }
function ya(Aa, Ba, Ca) { var Da = g(i(Aa.u, va[Ca]), i(Aa.v, wa[Ca])); return { p: g(Aa.p, i(Da, Ba)), rad: Da }; }
function za(Aa, Ba) {
var Ca, Da;
for (Ca = 0; Ca < Aa.length - 1; Ca++) {
var Ea = Aa[Ca], Fa = Aa[Ca + 1], Ga = Fa[0] - Ea[0], Ha = Fa[1] - Ea[1], Ia = Math.sqrt(Ga * Ga + Ha * Ha);
if (Ia < 1e-12) continue;
var Ja = -Ha / Ia, Ka = Ga / Ia, La = ua(Ea[0]), Ma = ua(Fa[0]), Na = [], Oa = [];
for (Da = 0; Da < ra; Da++) {
var Pa = ya(La, Ea[1], Da), Qa = ya(Ma, Fa[1], Da);
var Ra = g(i(Pa.rad, Ka), i(La.t, Ja)), Sa = g(i(Qa.rad, Ka), i(Ma.t, Ja));
if (Ba) { Ra = i(Ra, -1); Sa = i(Sa, -1); }
Na.push(na.v(Pa.p, Ra)); Oa.push(na.v(Qa.p, Sa));
}
for (Da = 0; Da < ra; Da++) {
var Ta = (Da + 1) % ra;
if (!Ba) { na.t(Na[Da], Na[Ta], Oa[Da]); na.t(Na[Ta], Oa[Ta], Oa[Da]); }
else { na.t(Na[Da], Oa[Da], Na[Ta]); na.t(Na[Ta], Oa[Da], Oa[Ta]); }
}
}
}
za(pa, false); za(qa, true);
[[pa[0], qa[0], -1], [pa[pa.length - 1], qa[qa.length - 1], +1]].forEach(function (Aa) {
var Ba = ua(Aa[0][0]), Ca = [], Da = [], Ea, Fa = i(Ba.t, Aa[2]);
for (Ea = 0; Ea < ra; Ea++) { Ca.push(na.v(ya(Ba, Aa[0][1], Ea).p, Fa)); Da.push(na.v(ya(Ba, Aa[1][1], Ea).p, Fa)); }
for (Ea = 0; Ea < ra; Ea++) {
var Ga = (Ea + 1) % ra;
if (Aa[2] < 0) { na.t(Ca[Ea], Da[Ea], Ca[Ga]); na.t(Ca[Ga], Da[Ea], Da[Ga]); } else { na.t(Ca[Ea], Ca[Ga], Da[Ea]); na.t(Ca[Ga], Da[Ga], Da[Ea]); }
}
});
na.fechar();
}
function F(na, oa, pa, qa, ra, sa, ta, ua) {
na.abrir();
var va = Math.max(2, Math.ceil(pa / (sa / 4))), wa, xa, ya = [], za = [];
for (xa = 0; xa < ua; xa++) { ya.push(Math.cos(2 * Math.PI * xa / ua)); za.push(Math.sin(2 * Math.PI * xa / ua)); }
function Aa($a, ab) { var bb = ($a + sa * ab / (2 * Math.PI)) / sa; return qa - ta * (0.5 - 0.5 * Math.cos(2 * Math.PI * bb)); }
function Ba($a, ab) { var bb = ($a + sa * ab / (2 * Math.PI)) / sa; return -ta * 0.5 * Math.sin(2 * Math.PI * bb) * 2 * Math.PI / sa; }
var Ca = [];
for (wa = 0; wa <= va; wa++) {
var Da = wa === va ? pa : pa * wa / va, Ea = oa.em(Da), Fa = [];
for (xa = 0; xa < ua; xa++) {
var Ga = 2 * Math.PI * xa / ua, Ha = g(i(Ea.u, ya[xa]), i(Ea.v, za[xa])), Ia = g(i(Ea.u, -za[xa]), i(Ea.v, ya[xa])), Ja = Aa(Da, Ga), Ka = Ba(Da, Ga), La = Ka * sa / (2 * Math.PI);
var Ma = m(g(g(Ha, i(Ea.t, -Ka)), i(Ia, -La / Ja)));
Fa.push(na.v(g(Ea.p, i(Ha, Ja)), Ma));
}
Ca.push(Fa);
}
for (wa = 0; wa < va; wa++) for (xa = 0; xa < ua; xa++) { var Na = (xa + 1) % ua; na.t(Ca[wa][xa], Ca[wa][Na], Ca[wa + 1][xa]); na.t(Ca[wa][Na], Ca[wa + 1][Na], Ca[wa + 1][xa]); }
var Oa = oa.em(0), Pa = oa.em(pa), Qa = [], Ra = [], Sa = [], Ta = [];
for (xa = 0; xa < ua; xa++) {
var Ua = g(i(Oa.u, ya[xa]), i(Oa.v, za[xa])), Va = g(i(Pa.u, ya[xa]), i(Pa.v, za[xa]));
Sa.push(na.v(g(Oa.p, i(Ua, Aa(0, 2 * Math.PI * xa / ua))), i(Oa.t, -1))); Qa.push(na.v(g(Oa.p, i(Ua, ra)), i(Oa.t, -1)));
Ta.push(na.v(g(Pa.p, i(Va, Aa(pa, 2 * Math.PI * xa / ua))), Pa.t)); Ra.push(na.v(g(Pa.p, i(Va, ra)), Pa.t));
}
var Wa = [], Xa = [];
for (xa = 0; xa < ua; xa++) {
var Ya = g(i(Oa.u, ya[xa]), i(Oa.v, za[xa])), Za = g(i(Pa.u, ya[xa]), i(Pa.v, za[xa]));
Wa.push(na.v(g(Oa.p, i(Ya, ra)), i(Ya, -1))); Xa.push(na.v(g(Pa.p, i(Za, ra)), i(Za, -1)));
}
for (xa = 0; xa < ua; xa++) {
var _a = (xa + 1) % ua;
na.t(Sa[xa], Qa[xa], Sa[_a]); na.t(Sa[_a], Qa[xa], Qa[_a]); na.t(Ta[xa], Ta[_a], Ra[xa]); na.t(Ta[_a], Ra[_a], Ra[xa]);
na.t(Wa[xa], Xa[xa], Wa[_a]); na.t(Wa[_a], Xa[xa], Xa[_a]);
}
na.fechar();
}
function G(na, oa, pa, qa) {
na.abrir();
var ra = qa.segs, sa = qa.passo, ta = [], ua = [], va, wa = !oa.curvas, xa = oa.em(0), ya = xa.t;
for (va = 0; va < ra; va++) { ta.push(Math.cos(2 * Math.PI * va / ra)); ua.push(Math.sin(2 * Math.PI * va / ra)); }
function za(Ia) { return wa ? { p: g(xa.p, i(ya, Ia)), t: ya, u: xa.u, v: xa.v } : oa.em(Ia); }
function Aa(Ia, Ja) { return qa.ro - qa.h * z(Ia / sa + Ja / ra); }
function Ba(Ia, Ja) { return Aa(Ia, Ja) - qa.e; }
function Ca(Ia, Ja, Ka, La, Ma) {
var Na = za(Ia), Oa = Ja % ra, Pa = g(i(Na.u, ta[Oa]), i(Na.v, ua[Oa])), Qa = g(i(Na.u, -ua[Oa]), i(Na.v, ta[Oa])), Ra = Ka(Ia, Ja);
var Sa = sa / 24, Ta = Ma ? 0 : (Ka(Ia + Sa, Ja) - Ka(Ia - Sa, Ja)) / (2 * Sa), Ua = m(g(g(Pa, i(Na.t, -Ta)), i(Qa, -Ta * sa / (2 * Math.PI * Ra))));
return na.v(g(Na.p, i(Pa, Ra)), La ? i(Ua, -1) : Ua);
}
function Da(Ia, Ja, Ka, La) { if (La) na.t(Ia, Ka, Ja); else na.t(Ia, Ja, Ka); }
function Ea(Ia, Ja, Ka, La, Ma) {
var Na = sa / Ma, Oa = Math.floor(Ia / Na), Pa = Math.ceil((Ja + sa) / Na), Qa, Ra = null, Sa = null;
for (Qa = Oa; Qa <= Pa; Qa++) {
var Ta = [], Ua = [];
for (va = 0; va <= ra; va++) { var Va = Math.max(Ia, Math.min(Ja, Qa * Na - sa * va / ra)); Ua.push(Va); Ta.push(Ra && Sa[va] === Va ? Ra[va] : Ca(Va, va, Ka, La)); }
if (Ra) for (va = 0; va < ra; va++) {
if (Ra[va] !== Ta[va]) Da(Ra[va], Ra[va + 1], Ta[va], La);
if (Ra[va + 1] !== Ta[va + 1]) Da(Ra[va + 1], Ta[va + 1], Ta[va], La);
}
Ra = Ta; Sa = Ua;
}
}
function Fa(Ia, Ja) {
var Ka = null;
Ia.forEach(function (La) {
var Ma = []; for (va = 0; va < ra; va++) Ma.push(Ca(La[0], va, La[1], Ja, true));
if (Ka) for (va = 0; va < ra; va++) { var Na = (va + 1) % ra; Da(Ka[va], Ka[Na], Ma[va], Ja); Da(Ka[Na], Ma[Na], Ma[va], Ja); }
Ka = Ma;
});
}
function Ga(Ia, Ja, Ka, La, Ma) {
if (2 * Ka + 3 * sa >= pa) { Ea(0, pa, Ia, La, Ma); return; }
var Na = Ka, Oa = pa - Ka, Pa = function () { return Ja; };
if (Ka > 0) Ea(0, Na, Ia, La, Ma);
var Qa = Ka > 0 ? [[Na, Ia], [Na + sa, Pa]] : [[0, Pa]];
oa.marcas.forEach(function (Ra) { if (Ra > Na + sa + 1e-6 && Ra < Oa - sa - 1e-6) Qa.push([Ra, Pa]); });
if (Ka > 0) Qa.push([Oa - sa, Pa], [Oa, Ia]); else Qa.push([pa, Pa]);
Fa(Qa, La);
if (Ka > 0) Ea(Oa, pa, Ia, La, Ma);
}
var Ha = qa.ro - 0.35 * qa.h;
Ga(Aa, Ha, qa.jan, false, qa.nr); Ga(Ba, qa.ri, qa.janInt, true, qa.nr);
[[0, -1], [pa, 1]].forEach(function (Ia) {
var Ja = za(Ia[0]), Ka = [], La = [], Ma = i(Ja.t, Ia[1]);
for (va = 0; va < ra; va++) {
var Na = g(i(Ja.u, ta[va]), i(Ja.v, ua[va])), Oa = 2 * qa.jan + 3 * sa >= pa || qa.jan > 0, Pa = 2 * qa.janInt + 3 * sa >= pa || qa.janInt > 0;
Ka.push(na.v(g(Ja.p, i(Na, Oa ? Aa(Ia[0], va) : Ha)), Ma)); La.push(na.v(g(Ja.p, i(Na, Pa ? Ba(Ia[0], va) : qa.ri)), Ma));
}
for (va = 0; va < ra; va++) { var Qa = (va + 1) % ra; if (Ia[1] < 0) { na.t(Ka[va], La[va], Ka[Qa]); na.t(Ka[Qa], La[va], La[Qa]); } else { na.t(Ka[va], Ka[Qa], La[va]); na.t(Ka[Qa], La[Qa], La[va]); } }
});
na.fechar();
}
function H(na, oa) {
var pa = w.teto - w.usado, qa = na / oa, ra = Math.min(qa, 0.5 / oa);
var sa = (qa + ra) * 14 * 4 * 2, ta = (qa + ra) * 22 * 4 * 2, ua = qa * 9 * 3 * 2 + ra * 54, va = Math.min(qa, 1.2 / oa) * 112 + ra * 112;
if (ta <= Math.min(pa, 16000)) return { q: "A", segs: 22, nr: 4, jan: na, janInt: 0.25 };
if (sa <= Math.min(pa, 30000)) return { q: "A", segs: 14, nr: 4, jan: na, janInt: 0.25 };
if (ua <= pa) return { q: "B", segs: 9, nr: 3, jan: na, janInt: 0.25 };
if (va <= pa) return { q: "C", segs: 14, nr: 4, jan: 0.6, janInt: 0.25 };
return null;
}
function I(na, oa, pa, qa, ra) {
var sa = o(pa), ta = k(pa, sa), ua = 0.35 * qa, va = 0.14 * ra, wa = 0.44 * ra, xa = 0.545 * ra;
[1, -1].forEach(function (ya) {
na.abrir();
var za = [], Aa; for (Aa = 0; Aa < 8; Aa++) za.push(g(g(g(oa, i(pa, (Aa & 1 ? 1 : -1) * ua)), i(ta, (Aa & 2 ? 1 : -1) * va)), i(sa, ya * (Aa & 4 ? xa : wa))));
[[0, 1, 3, 2, 0], [4, 5, 7, 6, 1], [0, 1, 5, 4, 2], [2, 3, 7, 6, 3], [0, 2, 6, 4, 4], [1, 3, 7, 5, 5]].forEach(function (Ba) {
var Ca = m(k(h(za[Ba[1]], za[Ba[0]]), h(za[Ba[3]], za[Ba[0]]))), Da = i(g(za[Ba[0]], za[Ba[2]]), 0.5), Ea = h(Da, g(oa, i(sa, ya * (wa + xa) / 2)));
var Fa = j(Ca, Ea) > 0 ? [0, 1, 2, 3] : [0, 3, 2, 1]; if (j(Ca, Ea) < 0) Ca = i(Ca, -1);
var Ga = Fa.map(function (Ha) { return na.v(za[Ba[Ha]], Ca); }); na.t(Ga[0], Ga[1], Ga[2]); na.t(Ga[0], Ga[2], Ga[3]);
});
na.fechar();
});
}
var J = { R: null, porId: null, grade: null, caixas: [] };
function K(na) { return Math.floor(na[0] / 0.05) + "," + Math.floor(na[1] / 0.05) + "," + Math.floor(na[2] / 0.05); }
function L(na, oa) {
var pa = [];
if (!na || typeof oa !== "function") return pa;
N(na.familias).forEach(function (qa) {
var ra = !!qa && qa.famId === "ele-padrao-entrada";
if (!qa || (!ra && String(qa.famId || "").indexOf("ele-caixa") !== 0)) return;
var sa = null; try { sa = oa(qa.famId, qa.tipoId, qa.inst || {}); } catch (Aa) { sa = null; }
var ta = sa && sa.caixa; if (!ta) return;
if (ra) { var ua = sa.valores || {}; if (!(e(ua.Caixa_passagem, 0) > 0)) return; ta = { x0: e(ua.Saida_X, 0) - 0.23, x1: e(ua.Saida_X, 0) + 0.23, y0: -0.47, y1: 0, z0: -e(ua.Recuo, 0.7) - 0.23, z1: -e(ua.Recuo, 0.7) + 0.23 }; }
var va = (ta.x0 + ta.x1) / 2, wa = (ta.z0 + ta.z1) / 2, xa = e(qa.rotY, 0), ya = Math.cos(xa), za = Math.sin(xa);
pa.push({ id: qa.id, c: [e(qa.x, 0) + va * ya + wa * za, e(qa.y, 0) + (ta.y0 + ta.y1) / 2, e(qa.z, 0) - va * za + wa * ya], meia: Math.max(ta.x1 - ta.x0, ta.z1 - ta.z0, ta.y1 - ta.y0) / 2,
parede: ra ? 0.03 : qa.famId === "ele-caixa-enterrada" && sa.valores ? e(sa.valores.Parede, 0) : 0 });
});
return pa;
}
function M(na, oa, pa) {
J.R = na || null; J.porId = null; J.grade = null; J.cx = null; x();
try { J.caixas = L(oa, pa); } catch (qa) { J.caixas = []; }
}
function N(na) { return Array.isArray(na) ? na : []; }
function O() {
if (J.grade || !J.R) return;
J.porId = {}; J.grade = {};
var na = a.BimInst; try { J.curvas = na && na.curvasDe ? na.curvasDe(J.R.trechos, J.R.pecas) : {}; } catch (oa) { J.curvas = {}; }
(J.R.trechos || []).forEach(function (oa) {
J.porId[oa.id] = oa;
[n(oa.p1), n(oa.p2)].forEach(function (pa, qa) { var ra = K(pa); (J.grade[ra] = J.grade[ra] || []).push({ t: oa, lado: qa }); });
});
}
function P(na, oa) {
O(); if (!J.grade) return [];
var pa = [], qa, ra, sa, ta = Math.floor(na[0] / 0.05), ua = Math.floor(na[1] / 0.05), va = Math.floor(na[2] / 0.05);
for (qa = -1; qa <= 1; qa++) for (ra = -1; ra <= 1; ra++) for (sa = -1; sa <= 1; sa++) {
var wa = J.grade[(ta + qa) + "," + (ua + ra) + "," + (va + sa)]; if (!wa) continue;
wa.forEach(function (xa) {
if (xa.t === oa || xa.t.id === (oa && oa.id)) return;
var ya = n(xa.lado ? xa.t.p2 : xa.t.p1); if (l(h(ya, na)) <= 0.02) pa.push(xa);
});
}
return pa;
}
function Q(na) {
O(); if (!J.porId) return false;
var oa = J.porId[na.id]; if (!oa) return false;
return l(h(n(oa.p1), n(na.p1))) < 1e-4 && l(h(n(oa.p2), n(na.p2))) < 1e-4;
}
function R(na, oa) {
var pa = {}; na.forEach(function (qa, ra) {
var sa = oa(qa); if (!sa) return;
for (var ta = Math.floor(sa[0] - sa[2]); ta <= Math.floor(sa[0] + sa[2]); ta++) for (var ua = Math.floor(sa[1] - sa[2]); ua <= Math.floor(sa[1] + sa[2]); ua++) (pa[ta + "," + ua] = pa[ta + "," + ua] || []).push(na[ra]);
});
return pa;
}
function S() {
var na = J.R && J.R.pecas || [], oa = J.cx;
if (!oa || oa.a !== J.caixas || oa.b !== na || oa.n !== na.length) oa = J.cx = { a: J.caixas, b: na, n: na.length,
fam: R(J.caixas, function (pa) { return [pa.c[0], pa.c[2], pa.meia + 0.031]; }),
pec: R(na, function (pa) { return pa && String(pa.peca || "").indexOf("caixa") === 0 ? [e(pa.x, 0), e(pa.z, 0), e((pa.hub || {}).r, 0.08) + 0.031] : null; }) };
return oa;
}
function T(na) {
var oa = Math.floor(na[0]) + "," + Math.floor(na[2]), pa = S(), qa = pa.fam[oa] || [];
for (var ra = 0; ra < qa.length; ra++) {
var sa = qa[ra], ta = sa.meia + 0.03;
if (Math.abs(na[0] - sa.c[0]) <= ta && Math.abs(na[1] - sa.c[1]) <= ta && Math.abs(na[2] - sa.c[2]) <= ta) return { id: sa.id, familia: true, parede: sa.parede };
}
if (!J.R) return null;
var ua = pa.pec[oa] || [], va;
for (va = 0; va < ua.length; va++) {
var wa = ua[va]; if (!wa || String(wa.peca || "").indexOf("caixa") !== 0) continue;
var xa = wa.hub || {}, ya = e(xa.r, 0.08) + 0.03, za = e(xa.yBot, e(wa.y, 0) - 0.06) - 0.05, Aa = e(xa.yTop, e(wa.y, 0) + 0.06) + 0.05;
if (Math.abs(e(wa.x, 0) - na[0]) <= ya && Math.abs(e(wa.z, 0) - na[2]) <= ya && na[1] >= za && na[1] <= Aa) return wa;
}
return null;
}
var U = { elet_corrugado: 1, elet_corrugado_ref: 1, elet_flexivel_metalico: 1, elet_pead: 1 };
function V(na, oa, pa, qa, ra, sa) {
if (e(na.curvaDN, 0) > 0) {
O(); var ta = (J.curvas || {})[na.id], ua = ta && ta[oa ? "p2" : "p1"], va = ua && J.porId[ua.viz];
if (va) { var wa = n(ua.vizLado ? va.p1 : va.p2), xa = n(ua.vizLado ? va.p2 : va.p1); return { C: pa, dleg: oa ? i(qa, -1) : qa, dn: m(h(wa, xa)), Rb: ua.R, tl: ua.tl, del: ua.del }; }
}
var ya = P(pa, na);
if (ya.length !== 1) return null;
var za = ya[0], Aa = za.t; if (!U[Aa.material] || Aa.sistema !== na.sistema) return null;
if ((Aa.material === "elet_pead") !== (na.material === "elet_pead")) return null;
if (T(pa)) return null;
var Ba = n(za.lado ? Aa.p1 : Aa.p2), Ca = m(h(Ba, pa)), Da = l(h(Ba, pa)), Ea = oa ? i(qa, -1) : qa;
var Fa = m(Ea), Ga = Math.max(-1, Math.min(1, j(Fa, Ca))), Ha = Math.PI - Math.acos(Ga);
if (Ha < 0.035 || Ha > Math.PI - 0.17) return null;
var Ia = (sa.raio || t * sa.de) * f, Ja = Ia * Math.tan(Ha / 2), Ka = 0.45 * Math.min(ra, Da);
if (Ja > Ka) { Ja = Ka; Ia = Ja / Math.tan(Ha / 2); }
return { C: pa, dleg: Ea, dn: Ca, Rb: Ia, tl: Ja, del: Ha };
}
var W = 0.0855 / 2, X = 0.0605;
function Y(na, oa) {
var pa = T(oa); if (!pa || pa.peca !== "caixa_octogonal") return 0;
var qa = e(pa.x, 0), ra = e(pa.z, 0), sa = e(pa.y, 0), ta = sa + X, ua = m(h(na, oa)), va = l(h(na, oa));
var wa = oa[0] - qa, xa = oa[2] - ra, ya = ua[0] * ua[0] + ua[2] * ua[2], za = 2 * (wa * ua[0] + xa * ua[2]), Aa = wa * wa + xa * xa - W * W, Ba = Infinity;
if (Aa >= 0) return 0;
if (ya > 1e-9) { var Ca = za * za - 4 * ya * Aa; if (Ca >= 0) Ba = Math.min(Ba, (-za + Math.sqrt(Ca)) / (2 * ya)); }
if (ua[1] > 1e-6 && oa[1] < ta) Ba = Math.min(Ba, (ta - oa[1]) / ua[1]);
if (ua[1] < -1e-6 && oa[1] > sa) Ba = Math.min(Ba, (oa[1] - sa) / -ua[1]);
return isFinite(Ba) && Ba > 0 ? Math.min(Ba, va * 0.45) : 0;
}
function Z(na, oa) {
oa = oa || {};
var pa = C(na.material, na.dn); if (!pa) return null;
var qa = n(na.p1), ra = n(na.p2), sa = m(h(ra, qa)), ta = l(h(ra, qa));
if (ta < 1e-6) return null;
var ua = Math.max(0, e(oa.recuo1, 0), oa.semRecuoCaixa ? 0 : Y(ra, qa)), va = Math.max(0, e(oa.recuo2, 0), oa.semRecuoCaixa ? 0 : Y(qa, ra));
if (ua + va > ta - 0.002) { var wa = (ta - 0.002) / Math.max(1e-9, ua + va); ua *= Math.max(0, wa); va *= Math.max(0, wa); }
var xa = g(qa, i(sa, ua)), ya = h(ra, i(sa, va)), za = null, Aa = null;
if (U[na.material] && Q(na)) { za = ua === 0 ? V(na, 0, qa, sa, ta, pa) : null; Aa = va === 0 ? V(na, 1, ra, sa, ta, pa) : null; }
var Ba = D(xa, ya, za, Aa); Ba.cotas = pa; Ba.A = xa; Ba.B = ya; Ba.P1 = qa; Ba.P2 = ra;
return Ba;
}
var _ = { m: new Map(), tris: 0, MAX_TRIS: 600000, acertos: 0, faltas: 0 };
function $(na) { return Math.round(na * 1e5) / 1e5; }
function aa(na, oa, pa) {
return na.map(function (qa) {
var ra = qa.malha, sa = Object.create(q.prototype), ta = ra.pos, ua = new Array(ta.length), va;
sa.nrm = ra.nrm; sa.idx = ra.idx; sa.cascas = ra.cascas;
for (va = 0; va < ta.length; va += 3) { ua[va] = ta[va] + oa[0]; ua[va + 1] = ta[va + 1] + oa[1]; ua[va + 2] = ta[va + 2] + oa[2]; }
sa.pos = ua; if (!pa) Object.defineProperty(sa, "_base", { value: { ml: ra, T: oa } }); return { papel: qa.papel, malha: sa };
});
}
function ba(na) { var oa = 0; na.forEach(function (pa) { oa += pa.malha.idx.length / 3; }); return oa; }
function ca(na, oa, pa, qa, ra, sa, ta, ua) {
var va = qa.de * f / 2, wa = qa.di * f / 2, xa = new q(), ya = pa.tipo === "rigido" ? 0.010 : 0, za = g(ra, i(sa, ta + ya));
var Aa = D(ra, za, null, null); E(xa, Aa, [[0, va], [Aa.L, va]], [[0, wa], [Aa.L, wa]], 14, false); na.push({ papel: "corpo", malha: xa });
if (pa.tipo === "helice" && qa.terminal) {
var Ba = qa.terminal, Ca = new q(), Da = Ba.d * f / 2, Ea = Math.min(Ba.D * f / 2, va), Fa = Ba.D1 * f / 2, Ga = 0.10 * Ba.D1 * f, Ha;
Ha = D(g(za, i(sa, -0.4 * ta)), g(za, i(sa, Ga)), null, null);
E(Ca, Ha, [[0, wa * 0.985], [Ha.L - Ga, wa * 0.985], [Ha.L - Ga, Fa - 0.002], [Ha.L - 0.35 * Ga, Fa], [Ha.L, Fa]], [[0, Math.min(Da, wa * 0.94)], [Ha.L - 1.4 * Ga, Math.min(Da, wa * 0.94)], [Ha.L - 0.6 * Ga, Math.max(Da, 0.72 * Fa)], [Ha.L, Fa - 0.003]], 20, false);
na.push({ papel: "luva", malha: Ca }); oa.push({ s: ua, tipo: "terminal" });
}
return za;
}
function da(na, oa, pa, qa, ra, sa, ta, ua) {
var va = [], wa = [], xa = new q(), ya = r[na.material], za = A[pa] || A.perto, Aa = qa.L, Ba = ra.de * f / 2, Ca = ra.di * f / 2, Da;
var Ea = qa.marcas.map(function (Wa) { return [Wa, Ca]; }), Fa = {};
if (ya.tipo === "corrugado") {
var Ga = ra.altura * f;
if (pa === "perto") {
var Ha = ra.passo * f, Ia = 2 * Math.max(1, Math.floor(Aa / Ha)), Ja = [];
for (Da = 0; Da <= Ia; Da++) Ja.push([Da === Ia ? Aa : Aa * Da / Ia, Da % 2 === 0 ? Ba : Ba - Ga]);
E(xa, qa, Ja, Ea, za, true);
Fa = { aneis: Ia / 2 + 1, passoReal: Aa / (Ia / 2), onda: true };
} else {
var Ka = Ba - 0.35 * Ga; E(xa, qa, qa.marcas.map(function (Wa) { return [Wa, Ka]; }), Ea, za, false);
Fa = { aneis: 0, onda: false };
}
} else if (ya.tipo === "helice") {
if (ua) { G(xa, qa, Aa, { ro: Ba, h: ra.altura * f, e: ra.e * f, ri: Ca, passo: ra.passo * f, segs: ua.segs, nr: ua.nr, jan: ua.jan, janInt: ua.janInt }); Fa = { helice: ua.q, passo: ra.passo, raio: Math.min(qa.c1 ? qa.c1.Rb : Infinity, qa.c2 ? qa.c2.Rb : Infinity) }; }
else { E(xa, qa, qa.marcas.map(function (Wa) { return [Wa, Ba - 0.35 * ra.altura * f]; }), Ea, za, false); Fa = { helice: "" }; }
} else if (ya.tipo === "espiral") {
if (pa === "perto") { F(xa, qa, Aa, Ba, Ca, ra.passo * f, u, 16); Fa = { espiral: true, passo: ra.passo }; }
else { E(xa, qa, qa.marcas.map(function (Wa) { return [Wa, Ba - 0.4 * u]; }), Ea, za, false); Fa = { espiral: false }; }
} else {
E(xa, qa, qa.marcas.map(function (Wa) { return [Wa, Ba]; }), Ea, za, false);
Fa = { liso: true };
}
va.push({ papel: "corpo", malha: xa });
var La = { 1: qa.A, 2: qa.B };
if (pa === "perto") [[sa, 1, qa.A, i(qa.em(0).t, -1), 0], [ta, 2, qa.B, qa.em(Aa).t, Aa]].forEach(function (Wa) { if (Wa[0] && Wa[0].parede > 0) La[Wa[1]] = ca(va, wa, ya, ra, Wa[2], Wa[3], Wa[0].parede, Wa[4]); });
if (ya.tipo === "rigido") {
var Ma = new q(), Na = new q(), Oa = new q(), Pa = A[pa] ? Math.max(12, A[pa]) : 12, Qa = ra.barra * f, Ra = ra.luva.L * f, Sa = ra.luva.od * f / 2, Ta = Math.min(1.2 * f, Ra / 6);
for (var Ua = Qa; Ua < Aa - 0.05; Ua += Qa) {
var Va = D(g(qa.A, i(qa.d, Ua - Ra / 2)), g(qa.A, i(qa.d, Ua + Ra / 2)), null, null);
E(Na, Va, [[0, Ba + 0.0004], [Ta, Sa], [Ra - Ta, Sa], [Ra, Ba + 0.0004]], [[0, Ba], [Ra, Ba]], Pa, false);
if (ya.curva && pa === "perto") I(Ma, g(qa.A, i(qa.d, Ua)), qa.d, Ra, 2 * Sa);
wa.push({ s: Ua, tipo: "luva" });
}
if (Na.idx.length) va.push({ papel: "luva", malha: Na });
if (Ma.idx.length) va.push({ papel: "luva", malha: Ma });
[[ta, La[2], qa.d, true], [sa, La[1], i(qa.d, -1), false]].forEach(function (Wa) {
if (!Wa[0]) return;
var Xa = ra.bucha, Ya = Xa.rosca * f / 2, Za = Xa.altura * f, _a = Xa.arruela * f, $a = Wa[1], ab = Wa[2];
var bb = D(g($a, i(ab, -_a - 0.0003)), g($a, i(ab, -0.0003)), null, null), cb = D($a, g($a, i(ab, Za)), null, null);
if (!(Wa[0].parede > 0)) E(Oa, bb, [[0, Ya + 0.0035], [_a, Ya + 0.0035]], [[0, Ba * 0.98], [_a, Ba * 0.98]], 16, false);
E(Oa, cb, [[0, Ya + 0.0035], [1.5 * f, Ya + 0.0035], [1.5 * f, Ya + 0.0008], [Za, Ya + 0.0008]], [[0, Ca], [Za, Ca]], 16, false);
wa.push({ s: Wa[3] ? Aa : 0, tipo: "bucha" });
});
if (Oa.idx.length) va.push({ papel: "elet_aluminio", malha: Oa });
}
return { partes: va, juntas: wa, info: Fa };
}
function ea(na, oa) {
var pa = na && r[na.material]; if (!pa || !na.p1 || !na.p2) return null;
oa = oa || {};
var qa = C(na.material, na.dn); if (!qa) return null;
var ra = Z(na, oa); if (!ra) return null;
var sa = oa.lod === "longe" || oa.lod === "icone" ? "longe" : "perto";
var ta = 0, ua = null;
if (sa === "perto" && pa.tipo === "helice") { ua = H(ra.L, qa.passo * f); if (!ua) v.cortados++; }
if (sa === "perto") {
if (pa.tipo === "corrugado") ta = Math.round(ra.L / (qa.passo * f)) * 2 * A.perto * 2 + 100;
else if (pa.tipo === "espiral") ta = Math.round(ra.L / (qa.passo * f / 4)) * 16 * 2 + 200;
if (ta && v.usado + ta > v.teto) { sa = "longe"; v.cortados++; ta = 0; }
}
var va = pa.tipo === "rigido" || pa.tipo === "helice", wa = va ? T(ra.P1) : null, xa = va ? T(ra.P2) : null;
function ya(Ja) { return Ja ? [$(Ja.dn[0]), $(Ja.dn[1]), $(Ja.dn[2]), $(Ja.tl), $(Ja.Rb), $(Ja.C[0] - ra.P1[0]), $(Ja.C[1] - ra.P1[1]), $(Ja.C[2] - ra.P1[2])] : 0; }
var za = JSON.stringify([na.material, e(na.dn, 0), sa, $(ra.P2[0] - ra.P1[0]), $(ra.P2[1] - ra.P1[1]), $(ra.P2[2] - ra.P1[2]),
$(ra.A[0] - ra.P1[0]), $(ra.A[1] - ra.P1[1]), $(ra.A[2] - ra.P1[2]), $(ra.B[0] - ra.P1[0]), $(ra.B[1] - ra.P1[1]), $(ra.B[2] - ra.P1[2]),
ya(ra.c1), ya(ra.c2), wa ? 1 + $(e(wa.parede, 0)) : 0, xa ? 1 + $(e(xa.parede, 0)) : 0, ua ? ua.q : ""]);
var Aa = ra.P1, Ba = _.m.get(za);
if (Ba) { _.acertos++; _.m.delete(za); _.m.set(za, Ba); }
else {
_.faltas++;
var Ca = da(na, oa, sa, ra, qa, wa, xa, ua);
Ba = { partes: aa(Ca.partes, i(Aa, -1), true), juntas: Ca.juntas, info: Ca.info, inicio: h(ra.inicio, Aa), fim: h(ra.fim, Aa) };
_.m.set(za, Ba); _.tris += ba(Ba.partes);
while (_.tris > _.MAX_TRIS && _.m.size > 1) { var Da = _.m.keys().next().value, Ea = _.m.get(Da); _.tris -= ba(Ea.partes); _.m.delete(Da); }
}
var Fa = aa(Ba.partes, Aa), Ga = ba(Fa);
if (pa.tipo === "helice") w.usado += Ga; else v.usado += Ga;
var Ha = d(), Ia = Ha ? Ha.cotasTubo(na.material, na.dn, na.classe) : { de: qa.de, e: qa.e };
return { partes: Fa, cotas: Ia, juntas: Ba.juntas.map(function (Ja) { return { s: Ja.s, tipo: Ja.tipo }; }), inicio: g(Ba.inicio, Aa), fim: g(Ba.fim, Aa), aConferir: qa.aConferir,
ele: { lod: sa, tipo: pa.tipo, tris: Ga, info: Ba.info, catalogo: qa, curvas: ra.curvas, comprimento: ra.L } };
}
function fa(na, oa, pa) {
var qa = na && r[na.material]; if (!qa || !qa.curva || !/^joelho(90|45)$/.test(String(na.tipo)) || !oa || oa.length !== 2 || oa[0].passante || oa[1].passante) return null;
var ra = C(na.material, na.dn), sa = ra && ra.curva; if (!sa) return null;
var ta = n(na), ua = m(oa[0].dir), va = m(oa[1].dir), wa = Math.PI - Math.acos(Math.max(-1, Math.min(1, j(ua, va))));
if (wa < 0.035 || wa > Math.PI - 0.17) return null;
var xa = sa.A - sa.R, ya = sa.R * Math.tan(wa / 2), za = (ya + xa) * f, Aa = ra.de * f / 2, Ba = ra.di * f / 2, Ca = pa && pa.lod === "longe", Da = Ca ? 8 : 18;
var Ea = g(ta, i(ua, za)), Fa = g(ta, i(va, za)), Ga = new q(), Ha = new q(), Ia = new q();
var Ja = D(Ea, ta, null, { C: ta, dleg: ua, dn: va, Rb: sa.R * f, tl: ya * f, del: wa }), Ka = D(ta, Fa, { C: ta, dleg: va, dn: ua, Rb: sa.R * f, tl: ya * f, del: wa }, null);
[Ja, Ka].forEach(function (Qa) { E(Ga, Qa, Qa.marcas.map(function (Ra) { return [Ra, Aa]; }), Qa.marcas.map(function (Ra) { return [Ra, Ba]; }), Da, false); });
var La = ra.luva.L * f, Ma = ra.luva.od * f / 2, Na = Math.min(1.2 * f, La / 6);
[[Ea, ua], [Fa, va]].forEach(function (Qa) {
var Ra = D(g(Qa[0], i(Qa[1], -La / 2)), g(Qa[0], i(Qa[1], La / 2)), null, null);
E(Ha, Ra, [[0, Aa + 0.0004], [Na, Ma], [La - Na, Ma], [La, Aa + 0.0004]], [[0, Aa], [La, Aa]], Ca ? 8 : 16, false);
if (!Ca) I(Ia, Qa[0], Qa[1], La, 2 * Ma);
});
var Oa = [{ papel: "corpo", malha: Ga }, { papel: "luva", malha: Ha }]; if (Ia.idx.length) Oa.push({ papel: "luva", malha: Ia });
var Pa = na.tipo === "joelho45";
return { partes: Oa, portas: oa.map(function (Qa) { return { trecho: Qa.trecho, lado: Qa.lado, dir: Qa.dir, recuo: za, z: za, pb: 0, dn: Qa.dn, ramal: false }; }),
cotas: { de: ra.de, e: ra.e, od: ra.luva.od, z: Math.round(za / f * 10) / 10, R: sa.R, A: sa.A, pb: 0, luva: ra.luva, origem: { z: Pa ? "proporcao" : "catalogo", R: "proporcao" }, fontes: [sa.id, ra.luva.id], aConferir: Pa }, aConferir: Pa };
}
function ga() { x(); }
function ha(na) { na = na || {}; if (na.orcamento != null) v.teto = e(na.orcamento, v.teto); }
function ia() { return { orcamentoTeto: v.teto, usado: v.usado, cortados: v.cortados, cacheTris: _.tris, cacheItens: _.m.size, acertos: _.acertos, faltas: _.faltas }; }
function ja() { _.m.clear(); _.tris = 0; _.acertos = 0; _.faltas = 0; }
var ka = { elet_corrugado: "#E3B400", elet_corrugado_ref: "#DD6A12", elet_roscavel: "#3F4042", elet_pvc_enterrado: "#3F4042", elet_pead: "#31353D", elet_soldavel: "#B8B8B2", elet_flexivel_metalico: "#2B2B2B" };
function la() {
var na = d(), oa = b("BimInst", "./biminst.js");
if (na && na.APAR) {
Object.keys(ka).forEach(function (wa) {
var xa = na.APAR[wa] || { rug: 0.55, met: 0, verniz: 0, env: 0.5 };
na.APAR[wa] = { cor: ka[wa], rug: wa === "elet_pead" ? 0.3 : wa === "elet_flexivel_metalico" ? 0.7 : (wa.indexOf("corrugado") >= 0 ? 0.5 : xa.rug), met: 0, verniz: 0, env: wa === "elet_pead" ? 1.1 : 0.5,
nome: (r[wa] ? "eletroduto " + r[wa].nome : xa.nome) };
});
if (na.PAPEL) na.PAPEL.elet_aluminio = { cor: "#B9BEC4", rug: 0.38, met: 0.85, verniz: 0, nome: "bucha e arruela de alumínio" };
if (na.JUNTA) na.JUNTA.elet_flexivel_metalico = "eletro";
}
if (oa && oa.MATERIAIS && !oa.MATERIAIS.elet_flexivel_metalico) {
oa.MATERIAIS.elet_flexivel_metalico = { nome: "Eletroduto flexível metálico com capa de PVC (sealtubo)", norma: "catálogo de fabricante (cotas sem-fonte-conferir)", dns: [20, 25, 32], dn: 20, flexivel: true, semSinapi: true };
var pa = oa.SISTEMAS && oa.SISTEMAS.eletrica;
if (pa && pa.materiais.indexOf("elet_flexivel_metalico") < 0) pa.materiais.push("elet_flexivel_metalico");
}
if (oa && typeof oa.rede === "function" && !oa.rede._eleGeo) {
var qa = oa.rede, ra = function (wa, xa) { var ya = qa.apply(this, arguments); try { M(ya, wa, xa); } catch (za) {} return ya; };
ra._eleGeo = true; oa.rede = ra;
}
var sa = a.BimInstUI;
if (sa && typeof sa.malhas === "function" && !sa.malhas._eleGeoOrc) {
var ta = sa.malhas, ua = function () { x(); return ta.apply(this, arguments); };
ua._eleGeoOrc = true; for (var va in ta) if (Object.prototype.hasOwnProperty.call(ta, va)) ua[va] = ta[va]; sa.malhas = ua;
}
}
var ma = { VERSAO: 1, MAPA: r, ORCAMENTO: v, SEGS: A, COR: ka, ALTURA_ONDA_FRAC: s, RAIO_CURVA_FATOR: t,
ORC_HELICE: w, conexao: fa, onda: z, _cascaHelice: G,
tubo: ea, caminho: Z, cotas: C, registrarRede: M, zerarOrcamento: ga, configurar: ha, estatisticas: ia, limparCache: ja, instalar: la,
Malha: q, caixaEm: T, redeAtual: function () { return J.R; }, _montarCaminho: D, _casca: E, ehFlexivel: function (na) { return !!U[na]; } };
a.EleGeo = ma;
if (typeof module !== "undefined" && module.exports) module.exports = ma;
try { la(); } catch (na) {}
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
