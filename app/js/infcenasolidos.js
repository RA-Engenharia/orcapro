/*RA:9aca087f549509c182f36942932f3a73:51f91b1fdf2e8dd57c729b3aade7446c*/
(function (a) {
"use strict";
var b = "valor inicial de catálogo comum — confirmar com o fabricante e o projeto";
function c(oa) { return typeof oa === "number" && isFinite(oa); }
function d(oa, pa) { if (oa == null || oa === "") return pa; var qa = Number(String(oa).replace(",", ".")); return isFinite(qa) ? qa : pa; }
function e(oa) { return Array.isArray(oa) ? oa : []; }
function f(oa) { return Math.round(oa * 1000) / 1000; }
function g() { return a.InfFamilias || (typeof require === "function" ? (function () { try { return require("./inffamilias.js"); } catch (oa) { return null; } })() : null); }
function h() { return a.InfValaDados || (typeof require === "function" ? (function () { try { return require("./infvaladados.js"); } catch (oa) { return null; } })() : null); }
var i = {
concreto: { slug: "concreto_liso_claro", cor: [0.60, 0.60, 0.58], tom: [0.90, 0.90, 0.88], rug: 0.9, metal: 0, nome: "Concreto armado" },
concreto_escuro: { slug: "concreto_liso_claro", cor: [0.50, 0.50, 0.48], tom: [0.74, 0.74, 0.72], rug: 0.92, metal: 0, nome: "Concreto armado" },
pvc_ocre: { slug: "plastico_liso_branco", soRelevo: true, cor: [0.68, 0.47, 0.25], rug: 0.42, metal: 0, nome: "PVC" },
pvc_azul: { slug: "plastico_liso_branco", soRelevo: true, cor: [0.09, 0.30, 0.64], rug: 0.42, metal: 0, nome: "PVC" },
pead: { slug: "borracha_preta", soRelevo: true, cor: [0.045, 0.047, 0.052], rug: 0.55, metal: 0, nome: "Polietileno" },
ferro_tubo: { slug: "metal_preto_fosco", soRelevo: true, cor: [0.20, 0.21, 0.22], rug: 0.5, metal: 0.5, nome: "Ferro fundido" },
ferro: { slug: "metal_preto_fosco", soRelevo: true, cor: [0.20, 0.19, 0.18], rug: 0.5, metal: 0.5, nome: "Ferro fundido" },
ferro_fundido: { slug: "metal_preto_fosco", soRelevo: true, cor: [0.24, 0.24, 0.25], rug: 0.55, metal: 0.4, nome: "Ferro fundido" },
azul_agua: { slug: "plastico_liso_branco", soRelevo: true, cor: [0.10, 0.34, 0.70], rug: 0.35, metal: 0, nome: "PVC" },
vazio: { slug: null, cor: [0.09, 0.09, 0.09], rug: 1, metal: 0, nome: "Concreto armado" },
solo: { slug: "terra", cor: [0.45, 0.33, 0.22], tom: [0.80, 0.74, 0.68], rug: 1, metal: 0, nome: "Terra" },
solo_molhado: { slug: "terra", cor: [0.30, 0.22, 0.15], tom: [0.55, 0.50, 0.46], rug: 0.8, metal: 0, nome: "Terra" },
vegetal: { slug: "terra", cor: [0.30, 0.22, 0.14], tom: [0.62, 0.58, 0.52], rug: 1, metal: 0, nome: "Terra" },
reaterro_a: { slug: "terra", cor: [0.50, 0.37, 0.25], tom: [0.88, 0.82, 0.76], rug: 1, metal: 0, nome: "Terra" },
reaterro_b: { slug: "terra", cor: [0.44, 0.32, 0.22], tom: [0.74, 0.68, 0.62], rug: 1, metal: 0, nome: "Terra" },
areia: { slug: "areia", cor: [0.76, 0.68, 0.52], rug: 1, metal: 0, nome: "Terra (areia do berço)" },
madeira: { slug: "madeira_tabua_vertical_avela", cor: [0.60, 0.46, 0.30], tom: [0.9, 0.85, 0.8], rug: 0.8, metal: 0, nome: "Madeira" },
aco: { slug: "aco_galvanizado", cor: [0.55, 0.57, 0.60], rug: 0.4, metal: 0.8, nome: "Aço galvanizado" },
grama_tq: { slug: "grama", cor: [0.30, 0.42, 0.18], tom: [0.74, 0.78, 0.52], rug: 1, metal: 0, nome: "Grama" },
cascalho: { slug: "cascalho", cor: [0.55, 0.50, 0.42], tom: [0.9, 0.86, 0.8], rug: 1, metal: 0, nome: "Cascalho" },
vermelho: { slug: null, cor: [0.65, 0.07, 0.05], rug: 0.5, metal: 0.2, nome: "Aço pintado" }
};
function j(oa) {
var pa = i[oa]; if (pa) return pa;
var qa = g(); if (qa && qa.MATERIAIS && qa.MATERIAIS[oa]) { var ra = qa.MATERIAIS[oa]; return { slug: ra.slug, cor: ra.cor, tom: ra.tom, rug: ra.rug, metal: ra.metal, soRelevo: !!ra.soRelevo, nome: /ferro/.test(oa) ? "Ferro fundido" : "Concreto armado" }; }
return i.concreto;
}
function k(oa, pa) {
var qa = String(oa == null ? "" : oa).toLowerCase();
if (/pead|\bpe\b|polietil/.test(qa)) return "pead";
if (/ferro|fofo|f\.?f\.?|d[uú]ctil/.test(qa)) return "ferro";
if (/concr|\bcp\b|\bca\b|armad|\bpa\b|aduela/.test(qa)) return "concreto";
if (/pvc|pbv|defofo|pba/.test(qa)) return "pvc";
return pa === "agua" ? "pvc" : (pa === "dren" ? "concreto" : "pvc");
}
function l(oa, pa, qa, ra) {
var sa = k(oa, qa), ta = Math.max(0.02, d(pa, 100) / 1000), ua, va, wa, xa = true;
if (sa === "ferro") { ua = 0.009 * (0.5 + ta); va = 6; wa = "ferro_tubo"; }
else if (sa === "pead") { ua = ta / 15; va = 12; wa = "pead"; }
else if (sa === "concreto") { ua = ta / 12 + 0.03; va = 1.5; wa = "concreto"; }
else { ua = Math.max(0.0025, 0.0225 * ta); va = 6; wa = qa === "agua" ? "pvc_azul" : "pvc_ocre"; }
var ya = d(ra, 0); if (ya > 0) { ua = ya; xa = false; }
return { material: sa, chave: wa, dnInt: ta, esp: ua, dnExt: ta + 2 * ua, rInt: ta / 2, rExt: ta / 2 + ua, lPeca: va, valorInicial: xa, fonte: xa ? b : "informado no modelo (espessura de parede)" };
}
function m(oa) {
var pa = Math.max(1.0, Math.ceil((oa + 0.80) * 10 - 1e-9) / 10); if (oa <= 0.6) pa = 1.0; else if (oa <= 0.8) pa = Math.max(pa, 1.2);
return { dInt: pa, rInt: pa / 2, t: 0.10, hLaje: 0.15, rChamIn: 0.30, rChamOut: 0.40, hCham: 0.60, hAnel: 0.60 };
}
function n(oa, pa) { return [oa[0] - pa[0], oa[1] - pa[1], oa[2] - pa[2]]; }
function o(oa, pa) { return [oa[0] + pa[0], oa[1] + pa[1], oa[2] + pa[2]]; }
function p(oa, pa) { return [oa[0] * pa, oa[1] * pa, oa[2] * pa]; }
function q(oa, pa) { return oa[0] * pa[0] + oa[1] * pa[1] + oa[2] * pa[2]; }
function r(oa, pa) { return [oa[1] * pa[2] - oa[2] * pa[1], oa[2] * pa[0] - oa[0] * pa[2], oa[0] * pa[1] - oa[1] * pa[0]]; }
function s(oa) { return Math.sqrt(q(oa, oa)); }
function t(oa) { var pa = s(oa) || 1; return [oa[0] / pa, oa[1] / pa, oa[2] / pa]; }
function u(oa, pa, qa) { return oa + (pa - oa) * qa; }
function v() { return { pos: [], nor: [], uv: [], idx: [] }; }
function w(oa, pa, qa, ra, sa) { oa.pos.push(pa[0], pa[1], pa[2]); oa.nor.push(qa[0], qa[1], qa[2]); oa.uv.push(ra, sa); return oa.pos.length / 3 - 1; }
function x(oa, pa, qa, ra) { oa.idx.push(pa, qa, ra); }
function y(oa, pa, qa, ra, sa) { oa.idx.push(pa, qa, ra, pa, ra, sa); }
function z(oa, pa, qa, ra, sa, ta) {
var ua = t(r(n(qa, pa), n(ra, pa))), va = Math.abs(ua[0]), wa = Math.abs(ua[1]), xa = Math.abs(ua[2]), ya = [pa, qa, ra, sa], za, Aa = [];
for (za = 0; za < 4; za++) { var Ba = ya[za], Ca = wa >= va && wa >= xa ? Ba[0] : (va >= xa ? Ba[2] : Ba[0]), Da = wa >= va && wa >= xa ? Ba[2] : Ba[1]; Aa.push(w(oa, Ba, ua, Ca, Da)); }
y(oa, Aa[0], Aa[1], Aa[2], Aa[3]);
}
function A(oa, pa, qa, ra, sa) { z(oa, pa, qa, ra, sa); }
function B(oa, pa, qa, ra, sa, ta, ua) {
var va = pa - sa / 2, wa = pa + sa / 2, xa = qa - ta / 2, ya = qa + ta / 2, za = ra - ua / 2, Aa = ra + ua / 2;
z(oa, [va, xa, Aa], [wa, xa, Aa], [wa, ya, Aa], [va, ya, Aa]); z(oa, [wa, xa, za], [va, xa, za], [va, ya, za], [wa, ya, za]);
z(oa, [wa, xa, Aa], [wa, xa, za], [wa, ya, za], [wa, ya, Aa]); z(oa, [va, xa, za], [va, xa, Aa], [va, ya, Aa], [va, ya, za]);
z(oa, [va, ya, Aa], [wa, ya, Aa], [wa, ya, za], [va, ya, za]); z(oa, [va, xa, za], [wa, xa, za], [wa, xa, Aa], [va, xa, Aa]);
}
function C(oa) { var pa = Math.abs(oa[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0], qa = t(r(pa, oa)), ra = r(oa, qa); return [qa, ra]; }
function D(oa, pa, qa, ra, sa, ta, ua) {
var va = [], wa; for (wa = 0; wa <= sa; wa++) { var xa = wa * 2 * Math.PI / sa, ya = o(p(qa[0], Math.cos(xa)), p(qa[1], Math.sin(xa))); va.push(w(oa, o(pa, p(ya, ra)), ta ? ya : p(ya, -1), ua, xa * ra)); }
return va;
}
function E(oa, pa, qa, ra, sa, ta) {
var ua = n(qa, pa), va = s(ua); if (!(va > 1e-9)) return null; ua = t(ua); var wa = C(ua), xa;
var ya = D(oa, pa, wa, ra, ta, true, 0), za = D(oa, qa, wa, ra, ta, true, va), Aa = D(oa, pa, wa, sa, ta, false, 0), Ba = D(oa, qa, wa, sa, ta, false, va);
for (xa = 0; xa < ta; xa++) { y(oa, ya[xa], za[xa], za[xa + 1], ya[xa + 1]); y(oa, Aa[xa], Aa[xa + 1], Ba[xa + 1], Ba[xa]); }
var Ca = [], Da = [], Ea = p(ua, -1);
for (xa = 0; xa <= ta; xa++) { var Fa = xa * 2 * Math.PI / ta, Ga = o(p(wa[0], Math.cos(Fa)), p(wa[1], Math.sin(Fa)));
Ca.push([w(oa, o(pa, p(Ga, ra)), Ea, 0, 0), w(oa, o(pa, p(Ga, sa)), Ea, 0, 0)]); Da.push([w(oa, o(qa, p(Ga, ra)), ua, 0, 0), w(oa, o(qa, p(Ga, sa)), ua, 0, 0)]); }
for (xa = 0; xa < ta; xa++) { y(oa, Ca[xa][0], Ca[xa + 1][0], Ca[xa + 1][1], Ca[xa][1]); y(oa, Da[xa][0], Da[xa][1], Da[xa + 1][1], Da[xa + 1][0]); }
function Ha(Ia) { var Ja = [], Ka; for (Ka = 0; Ka < ta; Ka++) { var La = Ka * 2 * Math.PI / ta, Ma = o(p(wa[0], Math.cos(La)), p(wa[1], Math.sin(La))); Ja.push(o(Ia, p(Ma, sa))); } return Ja; }
return { internoA: Ha(pa), internoB: Ha(qa) };
}
function F(oa, pa, qa, ra, sa, ta, ua) {
var va = n(pa, p(qa, ta / 2)), wa = o(pa, p(qa, ta / 2)); E(oa, va, wa, ra + sa, ra - 0.0005, ua);
}
function G(oa, pa, qa, ra, sa, ta) {
var ua = t(n(qa, pa)), va = t(r([0, 1, 0], ua)); if (s(r([0, 1, 0], ua)) < 1e-6) va = [1, 0, 0]; var wa = t(r(ua, va)); if (wa[1] < 0) { wa = p(wa, -1); va = p(va, -1); }
function xa(Ca, Da, Ea) { return o(Ca, o(p(va, Da), p(wa, Ea))); }
var ya = [[-ra / 2 - ta, -ta], [ra / 2 + ta, -ta], [ra / 2 + ta, sa + ta], [-ra / 2 - ta, sa + ta]], za = [[-ra / 2, 0], [ra / 2, 0], [ra / 2, sa], [-ra / 2, sa]], Aa, Ba;
for (Aa = 0; Aa < 4; Aa++) { Ba = (Aa + 1) % 4;
z(oa, xa(pa, ya[Aa][0], ya[Aa][1]), xa(qa, ya[Aa][0], ya[Aa][1]), xa(qa, ya[Ba][0], ya[Ba][1]), xa(pa, ya[Ba][0], ya[Ba][1]));
z(oa, xa(pa, za[Ba][0], za[Ba][1]), xa(qa, za[Ba][0], za[Ba][1]), xa(qa, za[Aa][0], za[Aa][1]), xa(pa, za[Aa][0], za[Aa][1]));
z(oa, xa(pa, ya[Aa][0], ya[Aa][1]), xa(pa, ya[Ba][0], ya[Ba][1]), xa(pa, za[Ba][0], za[Ba][1]), xa(pa, za[Aa][0], za[Aa][1]));
z(oa, xa(qa, za[Aa][0], za[Aa][1]), xa(qa, za[Ba][0], za[Ba][1]), xa(qa, ya[Ba][0], ya[Ba][1]), xa(qa, ya[Aa][0], ya[Aa][1]));
}
return { lat: va, up: wa };
}
function H(oa, pa, qa, ra, sa, ta) {
ta = ta || 0; var ua, va, wa, xa, ya, za, Aa;
for (ua = 0; ua < sa; ua++) {
va = ua * 2 * Math.PI / sa; wa = (ua + 1) * 2 * Math.PI / sa; xa = Math.cos(va); ya = Math.sin(va); za = Math.cos(wa); Aa = Math.sin(wa);
var Ba = [qa * xa, ta, qa * ya], Ca = [qa * za, ta, qa * Aa], Da = [qa * xa, ta + ra, qa * ya], Ea = [qa * za, ta + ra, qa * Aa];
var Fa = [xa, 0, ya], Ga = [za, 0, Aa]; var Ha = [w(oa, Ba, Fa, ua * qa * 0.5, ta), w(oa, Ca, Ga, (ua + 1) * qa * 0.5, ta), w(oa, Ea, Ga, (ua + 1) * qa * 0.5, ta + ra), w(oa, Da, Fa, ua * qa * 0.5, ta + ra)]; y(oa, Ha[0], Ha[3], Ha[2], Ha[1]);
z(oa, [qa * xa, ta + ra, qa * ya], [qa * za, ta + ra, qa * Aa], [pa * za, ta + ra, pa * Aa], [pa * xa, ta + ra, pa * ya]); z(oa, [pa * xa, ta, pa * ya], [pa * za, ta, pa * Aa], [qa * za, ta, qa * Aa], [qa * xa, ta, qa * ya]);
if (pa > 0) { var Ia = [-xa, 0, -ya], Ja = [-za, 0, -Aa]; var Ka = [w(oa, [pa * xa, ta, pa * ya], Ia, ua * pa * 0.5, ta), w(oa, [pa * za, ta, pa * Aa], Ja, (ua + 1) * pa * 0.5, ta), w(oa, [pa * za, ta + ra, pa * Aa], Ja, (ua + 1) * pa * 0.5, ta + ra), w(oa, [pa * xa, ta + ra, pa * ya], Ia, ua * pa * 0.5, ta + ra)]; y(oa, Ka[0], Ka[1], Ka[2], Ka[3]); }
}
}
function I(oa, pa, qa) {
var ra, sa, ta = [];
for (sa = 0; sa <= qa; sa++) { var ua = sa * Math.PI / qa, va = []; for (ra = 0; ra <= qa * 2; ra++) { var wa = ra * Math.PI / qa, xa = [Math.sin(ua) * Math.cos(wa), Math.cos(ua), Math.sin(ua) * Math.sin(wa)]; va.push(w(oa, p(xa, pa), xa, ra * pa * 0.5, sa * pa * 0.5)); } ta.push(va); }
for (sa = 0; sa < qa; sa++) for (ra = 0; ra < qa * 2; ra++) y(oa, ta[sa][ra], ta[sa + 1][ra], ta[sa + 1][ra + 1], ta[sa][ra + 1]);
}
function J(oa, pa, qa) { Object.defineProperty(oa, pa, { value: qa, enumerable: false, configurable: true, writable: true }); }
function K(oa) { return { ok: true, sistema: oa, tubos: [], pvs: [], bocas: [], registros: [], reservatorios: [], conexoes: [], testas: [], terminais: [], avisos: [], pendencias: [] }; }
function L(oa, pa) { if (pa.valorInicial) { var qa = "Espessura de parede do tubo (" + pa.material + "): " + b; if (oa.pendencias.indexOf(qa) < 0) oa.pendencias.push(qa); } }
function M(oa, pa, qa, ra) {
ra = ra || {}; var sa = K(oa === "dren" ? "dren" : "esgoto");
if (!qa || !qa.ok) return { ok: false, motivo: "Calcule a rede antes de ver os sólidos." };
var ta = (pa && pa.opcoes) || {}, ua = d(ra.espParede, d(ta.espParede, 0)), va = {}, wa = oa === "dren";
e(qa.listaTrechos).forEach(function (xa) {
var ya = qa.nos[xa.de], za = qa.nos[xa.para]; if (!ya || !za) return;
var Aa = xa.forma === "retangular", Ba = xa.diam / 1000, Ca = xa.material || (pa && e(pa.trechos).filter(function (La) { return String(La.id) === String(xa.id); })[0] || {}).material || "";
var Da = d(xa.espParede, ua), Ea = l(Aa ? "concreto" : Ca, xa.diam, wa ? "dren" : "esgoto", Da), Fa = Ea.esp;
var Ga = { id: xa.id, de: xa.de, para: xa.para, forma: Aa ? "retangular" : "circular", material: Ea.material, chave: Ea.chave, dnInt: Ba, esp: Fa, dnExt: Ea.dnExt, rInt: Ba / 2, rExt: Ba / 2 + Fa, lPeca: Ea.lPeca,
fundoMont: xa.cotaFundoMont, fundoJus: xa.cotaFundoJus, valorInicial: Ea.valorInicial };
if (Aa) { var Ha = d(xa.B, Ba), Ia = Math.max(0.15, Da > 0 ? Da : 0.15); Ga.esp = Ia; Ga.largInt = Ha; Ga.altInt = Ba; Ga.dnExt = Ba + 2 * Ia; Ga.rExt = Math.max(Ha, Ba) / 2 + Ia; Ga.chave = "concreto"; Ga.valorInicial = !(Da >= 0.15); Ga.lPeca = 1.0;
Ga.A = [ya.x, xa.cotaFundoMont, ya.z]; Ga.B = [za.x, xa.cotaFundoJus, za.z]; }
else { var Ja = Math.sqrt(Math.pow(za.x - ya.x, 2) + Math.pow(za.z - ya.z, 2)) || 1, Ka = Math.sqrt(1 + Math.pow((xa.cotaFundoJus - xa.cotaFundoMont) / Ja, 2)); Ga.A = [ya.x, xa.cotaFundoMont + Ba / 2 * Ka, ya.z]; Ga.B = [za.x, xa.cotaFundoJus + Ba / 2 * Ka, za.z]; }
J(Ga, "ref", xa); sa.tubos.push(Ga); L(sa, Ga.valorInicial ? { valorInicial: true, material: Aa ? "galeria celular (aduela)" : Ea.material } : { valorInicial: false });
va[xa.de] = Math.max(va[xa.de] || 0, Aa ? Math.max(Ha, Ba) : Ba); va[xa.para] = Math.max(va[xa.para] || 0, Aa ? Math.max(Ha, Ba) : Ba);
});
e(qa.listaNos).forEach(function (xa) {
var ya = xa.tipo || "pv", za = va[xa.id] || 0.15, Aa = Number(xa.cota) - Number(xa.cotaFundoSaida);
if (ya === "pv") {
var Ba = m(za); sa.pvs.push({ id: xa.id, x: xa.x, z: xa.z, cotaTampao: Number(xa.cota), cotaFundo: Number(xa.cotaFundoSaida), prof: Aa, rInt: Ba.rInt, t: Ba.t, dInt: Ba.dInt, queda: e(xa.degraus).some(function (Ca) { return Ca.tuboQueda; }) });
} else if (ya === "til" || ya === "tl") sa.terminais.push({ id: xa.id, tipo: ya, x: xa.x, z: xa.z, cotaTampao: Number(xa.cota), cotaFundo: Number(xa.cotaFundoSaida), rInt: 0.075, esp: 0.004 });
else if (ya === "exutorio") sa.testas.push({ id: xa.id, x: xa.x, z: xa.z, cota: Number(xa.cota), cotaFundo: Number(xa.cotaFundoSaida), dm: za });
});
if (sa.pvs.length) sa.pendencias.push("Diâmetro do anel do PV, parede de 0,10 m, laje de redução e chaminé: " + b + " (NBR 9649:1986 e NBR 14486:2000 não fixam a geometria).");
e(ra.bocas).forEach(function (xa) {
var ya = xa.tang, za = xa.fora, Aa = 1e18;
if (!ya) e(ra.calhas).forEach(function (Ea) { var Fa = e(Ea.pts), Ga; for (Ga = 1; Ga < Fa.length; Ga++) { var Ha = Fa[Ga - 1].x, Ia = Fa[Ga - 1].z, Ja = Fa[Ga].x, Ka = Fa[Ga].z, La = Ja - Ha, Ma = Ka - Ia, Na = La * La + Ma * Ma || 1, Oa = Math.max(0, Math.min(1, ((xa.x - Ha) * La + (xa.z - Ia) * Ma) / Na)), Pa = Ha + Oa * La, Qa = Ia + Oa * Ma, Ra = Math.pow(xa.x - Pa, 2) + Math.pow(xa.z - Qa, 2);
if (Ra < Aa) { Aa = Ra; var Sa = Math.sqrt(Na); ya = [La / Sa, Ma / Sa]; za = [-Ma / Sa, La / Sa]; if ((za[0] * (xa.x - Pa) + za[1] * (xa.z - Qa)) < 0 && Ra > 1e-6) za = [-za[0], -za[1]]; } } });
if (!ya) { ya = [1, 0]; za = [0, 1]; }
if (!za) za = [-ya[1], ya[0]];
var Ba = e(ra.eixos); if (Ba.length && !xa.fora) { var Ca = 1e18, Da = null; Ba.forEach(function (Ea) { e(Ea).forEach(function (Fa) { var Ga = Math.pow(xa.x - Fa.x, 2) + Math.pow(xa.z - Fa.z, 2); if (Ga < Ca) { Ca = Ga; Da = Fa; } }); }); if (Da && (za[0] * (xa.x - Da.x) + za[1] * (xa.z - Da.z)) < 0) za = [-za[0], -za[1]]; }
sa.bocas.push({ id: xa.id, x: xa.x, z: xa.z, y: d(xa.y, 0), tipo: (xa.tipo === "grelha" || xa.tipo === "combinada") ? "BLG" : "BLS", tang: ya, fora: za, h: d(xa.h, 1.0) });
});
return sa;
}
function N(oa, pa) {
pa = pa || {}; var qa = K("agua"), ra = {}, sa = d(pa.prof, 0);
if (!oa || !e(oa.nos).length) return { ok: false, motivo: "Rede sem nós." };
if (!(sa > 0)) { sa = 1.2; qa.avisos.push("Profundidade do tubo não informada: 1,20 m só para o desenho (valor de visualização, não de projeto)."); }
e(oa.nos).forEach(function (va, wa) { ra[va.id] = wa; });
var ta = d(pa.espParede, d((oa.opcoes || {}).espParede, 0)), ua = {};
e(oa.trechos).forEach(function (va) {
var wa = oa.nos[ra[va.de]], xa = oa.nos[ra[va.para]]; if (!wa || !xa) return;
var ya = d(va.diam, va.tipo === "bomba" ? 150 : 100), za = l(va.tipo === "bomba" ? "ferro" : va.material, ya, "agua", d(va.espParede, ta));
var Aa = Math.sqrt(Math.pow(xa.x - wa.x, 2) + Math.pow(xa.z - wa.z, 2)) || 1, Ba = Math.sqrt(1 + Math.pow((Number(xa.cota) - Number(wa.cota)) / Aa, 2)), Ca = Number(wa.cota) - sa + za.rExt * Ba, Da = Number(xa.cota) - sa + za.rExt * Ba, Ea = { id: va.id, de: va.de, para: va.para, forma: "circular", material: za.material, chave: za.chave, dnInt: za.dnInt, esp: za.esp, dnExt: za.dnExt, rInt: za.rInt, rExt: za.rExt, lPeca: za.lPeca, valorInicial: za.valorInicial,
A: [wa.x, Ca, wa.z], B: [xa.x, Da, xa.z], tipo: va.tipo || "tubo", geratrizExtA: Number(wa.cota) - sa, geratrizExtB: Number(xa.cota) - sa };
if (va.tipo === "bomba") {
var Fa = t([xa.x - wa.x, 0, xa.z - wa.z]); qa.registros.push({ id: va.id, tipo: "bomba", x: wa.x + Fa[0] * 3, z: wa.z + Fa[2] * 3, y: Number(wa.cota) - sa + za.rExt, rExt: za.rExt, d: Fa, terreno: Number(wa.cota) });
qa.avisos.push("Bomba " + va.id + ": peça ilustrativa (as dimensões do conjunto motobomba não constam nas ops)."); ua[va.de] = Math.max(ua[va.de] || 0, za.rExt); ua[va.para] = Math.max(ua[va.para] || 0, za.rExt); return;
}
J(Ea, "ref", va); qa.tubos.push(Ea); L(qa, za);
ua[va.de] = Math.max(ua[va.de] || 0, za.rExt); ua[va.para] = Math.max(ua[va.para] || 0, za.rExt);
if (va.tipo === "valvula" || va.registro) qa.registros.push({ id: va.id, tipo: va.tipo === "bomba" ? "bomba" : "registro", x: (wa.x + xa.x) / 2, z: (wa.z + xa.z) / 2, y: (Ca + Da) / 2, rExt: za.rExt, d: t([xa.x - wa.x, 0, xa.z - wa.z]), terreno: (Number(wa.cota) + Number(xa.cota)) / 2 });
});
e(oa.nos).forEach(function (va) {
if (va.tipo === "juncao") { if (ua[va.id]) qa.conexoes.push({ id: va.id, x: va.x, y: Number(va.cota) - sa + ua[va.id], z: va.z, r: ua[va.id] * 1.12 });
if (va.hidrante === true || va.tipo === "hidrante") qa.registros.push({ id: va.id, tipo: "hidrante", x: va.x, z: va.z, y: Number(va.cota), terreno: Number(va.cota) }); }
else if (va.tipo === "tanque") qa.reservatorios.push({ id: va.id, tipo: "tanque", x: va.x, z: va.z, yBase: Number(va.cota), diam: d(va.diam, 10), alt: Math.max(1, d(va.nivelMax, d(va.nivelIni, 4))), terreno: d(pa.terreno && pa.terreno(va.x, va.z), Number(va.cota)) });
else if (va.tipo === "reservatorio") { qa.reservatorios.push({ id: va.id, tipo: "fonte", x: va.x, z: va.z, yBase: d(pa.terreno && pa.terreno(va.x, va.z), Number(va.cota)), diam: 5, alt: 3, terreno: d(pa.terreno && pa.terreno(va.x, va.z), Number(va.cota)) });
qa.avisos.push("Reservatório " + va.id + " (carga fixa) sem dimensões nas ops: desenhado como símbolo ilustrativo (Ø 5 m, 3 m); a carga vem do cálculo."); }
});
return qa;
}
function O(oa, pa) { return oa[pa] || (oa[pa] = v()); }
function P(oa, pa) {
pa = pa || {}; var qa = pa.seg || 0, ra = {}, sa = [], ta = { tubos: 0, pecas: 0, juntas: 0 }, ua = [];
e(oa.tubos).forEach(function (wa) {
var xa = qa || (wa.rExt < 0.1 ? 12 : (wa.rExt < 0.4 ? 16 : 20)), ya = O(ra, wa.chave), za = t(n(wa.B, wa.A)), Aa = s(n(wa.B, wa.A)), Ba = ya.pos.length / 3, Ca = 0, Da = 0, Ea = null, Fa = null, Ga;
e(oa.pvs).forEach(function (Sa) { if (String(Sa.id) === String(wa.de)) Ea = Sa; if (String(Sa.id) === String(wa.para)) Fa = Sa; });
if (Ea) Ca = Ea.rInt; if (Fa) Da = Fa.rInt;
if (Aa <= Ca + Da + 0.05) { Ca = Da = 0; }
var Ha = o(wa.A, p(za, Ca)), Ia = n(wa.B, p(za, Da)), Ja = s(n(Ia, Ha)), Ka = Math.max(1, Math.round(Ja / wa.lPeca)), La = [];
for (Ga = 0; Ga < Ka; Ga++) {
var Ma = Ga / Ka, Na = (Ga + 1) / Ka, Oa = o(Ha, p(n(Ia, Ha), Ma)), Pa = o(Ha, p(n(Ia, Ha), Na)), Qa;
if (wa.forma === "retangular") { G(ya, Oa, Pa, wa.largInt, wa.altInt, wa.esp); Qa = null; }
else Qa = E(ya, Oa, Pa, wa.rExt, wa.rInt, xa);
La.push({ f0: Ma, f1: Na, P0: Oa, P1: Pa, interno: Qa });
if (Ga > 0 && wa.forma !== "retangular") { F(ya, Oa, za, wa.rExt, Math.max(0.006, wa.esp * 0.5), 0.12, xa); ta.juntas++; }
ta.pecas++;
}
if (wa.forma === "retangular") for (Ga = 1; Ga < Ka; Ga++) { var Ra = o(Ha, p(n(Ia, Ha), Ga / Ka)); z(ya, [Ra[0] - 0.01, Ra[1] - wa.esp, Ra[2] - 0.01], [Ra[0] + 0.01, Ra[1] - wa.esp, Ra[2] + 0.01], [Ra[0] + 0.01, Ra[1] + wa.altInt + wa.esp, Ra[2] + 0.01], [Ra[0] - 0.01, Ra[1] + wa.altInt + wa.esp, Ra[2] - 0.01]); }
sa.push({ chave: wa.chave, v0: Ba, v1: ya.pos.length / 3, ref: wa.ref, id: wa.id }); ta.tubos++;
ua.push({ id: wa.id, pecas: La, A0: Ha, B0: Ia });
});
e(oa.conexoes).forEach(function (wa) { var xa = v(); I(xa, wa.r, 8); var ya = O(ra, "azul_agua"), za = ya.pos.length / 3, Aa; for (Aa = 0; Aa < xa.pos.length; Aa += 3) w(ya, [xa.pos[Aa] + wa.x, xa.pos[Aa + 1] + wa.y, xa.pos[Aa + 2] + wa.z], [xa.nor[Aa], xa.nor[Aa + 1], xa.nor[Aa + 2]], xa.uv[Aa / 3 * 2], xa.uv[Aa / 3 * 2 + 1]); for (Aa = 0; Aa < xa.idx.length; Aa++) ya.idx.push(xa.idx[Aa] + za); });
e(oa.registros).forEach(function (wa) {
if (wa.tipo === "hidrante") {
var xa = O(ra, "vermelho"), ya = O(ra, "ferro"), za = wa.terreno; Q(xa, 0, 0.11, 0.9, 12, wa.x, za, wa.z); Q(xa, 0, 0.14, 0.12, 12, wa.x, za + 0.9, wa.z); Q(ya, 0, 0.06, 0.12, 10, wa.x + 0.16, za + 0.55, wa.z); Q(ya, 0, 0.06, 0.12, 10, wa.x - 0.16, za + 0.55, wa.z);
} else if (wa.tipo === "bomba") { var Aa = O(ra, "ferro_tubo"); B(Aa, wa.x, wa.y, wa.z, 1.2, wa.rExt * 2.6, wa.rExt * 2.6);
} else {
var Ba = O(ra, "ferro_tubo"); Q(Ba, 0, wa.rExt * 1.5, wa.rExt * 2.4, 14, wa.x, wa.y - wa.rExt * 1.2, wa.z); Q(Ba, 0, 0.05, Math.max(0.2, wa.terreno - 0.15 - (wa.y + wa.rExt * 1.2)), 8, wa.x, wa.y + wa.rExt * 1.2, wa.z);
Q(O(ra, "concreto_escuro"), 0.17, 0.22, Math.max(0.2, wa.terreno - 0.12 - (wa.y - wa.rExt * 1.2)), 14, wa.x, wa.y - wa.rExt * 1.2, wa.z); }
});
e(oa.reservatorios).forEach(function (wa) {
var xa = O(ra, "concreto"), ya = wa.yBase + wa.alt;
if (wa.terreno < wa.yBase - 0.2) Q(xa, 0, Math.min(1.4, wa.diam / 5), wa.yBase - wa.terreno, 14, wa.x, wa.terreno, wa.z);
Q(xa, wa.diam / 2 - 0.25, wa.diam / 2, wa.alt, 36, wa.x, wa.yBase, wa.z); Q(xa, 0, wa.diam / 2, 0.25, 36, wa.x, wa.yBase - 0.25, wa.z); Q(xa, 0, wa.diam / 2 + 0.1, 0.2, 36, wa.x, ya, wa.z);
});
e(oa.testas).forEach(function (wa) { var xa = O(ra, "concreto"); B(xa, wa.x, wa.cotaFundo + 0.55, wa.z, wa.dm + 1.0, 1.1, 0.4); });
e(oa.terminais).forEach(function (wa) { var xa = O(ra, "pvc_ocre"); Q(xa, wa.rInt, wa.rInt + wa.esp, Math.max(0.1, wa.cotaTampao - wa.cotaFundo), 14, wa.x, wa.cotaFundo, wa.z); Q(O(ra, "ferro"), 0, 0.12, 0.03, 14, wa.x, wa.cotaTampao - 0.01, wa.z); });
var va = 0; Object.keys(ra).forEach(function (wa) { va += ra[wa].idx.length / 3; });
return { grupos: ra, ranges: sa, estat: { triangulos: va, tubos: ta.tubos, pecas: ta.pecas, juntas: ta.juntas }, medidas: ua };
}
function Q(oa, pa, qa, ra, sa, ta, ua, va) { var wa = v(); H(wa, pa, qa, ra, sa, 0); var xa = oa.pos.length / 3, ya; for (ya = 0; ya < wa.pos.length; ya += 3) w(oa, [wa.pos[ya] + ta, wa.pos[ya + 1] + ua, wa.pos[ya + 2] + va], [wa.nor[ya], wa.nor[ya + 1], wa.nor[ya + 2]], wa.uv[ya / 3 * 2], wa.uv[ya / 3 * 2 + 1]); for (ya = 0; ya < wa.idx.length; ya++) oa.idx.push(wa.idx[ya] + xa); }
function R(oa) {
var pa = 28, qa = v(), ra = v(), sa = v(), ta = v(), ua = v(), va = v();
H(qa, oa.rInt, oa.rInt + oa.t, 1, pa, 0);
H(ra, oa.rChamIn, oa.rInt + oa.t, oa.hLaje, pa, 0);
H(sa, oa.rChamIn, oa.rChamOut, 1, 20, 0);
H(ta, 0, oa.rInt + oa.t, oa.hLaje, pa, 0);
H(ua, oa.rInt + oa.t - 0.01, oa.rInt + oa.t + 0.012, 0.035, pa, -0.0175);
B(va, 0, 0, 0, 0.30, 0.025, 0.025);
return { corpo: qa, laje: ra, chamine: sa, fundo: ta, junta: ua, degrau: va };
}
function S(oa, pa) {
var qa = oa.cotaTampao - 0.11 - pa.hCham, ra = qa - pa.hLaje, sa = Math.max(0.2, ra - oa.cotaFundo), ta = Math.floor(sa / pa.hAnel), ua = sa > 0.9 ? Math.floor((sa - 0.5) / 0.30) : 0;
return { yLaje: ra, yLajeTop: qa, hCorpo: sa, hCham: Math.max(0.2, (oa.cotaTampao - 0.1) - qa), juntas: ta, degraus: ua };
}
function T(oa, pa, qa) {
qa = qa || {}; var ra = qa.n || 5, sa = qa.tol || 5e-4, ta = [], ua = 0, va = true;
e(oa.tubos).forEach(function (wa) {
var xa = e(pa.medidas).filter(function (Ka) { return String(Ka.id) === String(wa.id); })[0]; if (!xa || !xa.pecas.length) { ta.push("trecho " + wa.id + ": sem geometria"); va = false; return; }
var ya = Math.sqrt(Math.pow(wa.B[0] - wa.A[0], 2) + Math.pow(wa.B[2] - wa.A[2], 2)) || 1, za;
for (za = 0; za < ra; za++) {
var Aa = (za + 0.5) / ra, Ba = Math.min(xa.pecas.length - 1, Math.floor(Aa * xa.pecas.length)), Ca = xa.pecas[Ba], Da = (Aa * xa.pecas.length) - Ba, Ea, Fa = [u(Ca.P0[0], Ca.P1[0], Da), 0, u(Ca.P0[2], Ca.P1[2], Da)];
if (wa.forma === "retangular") Ea = u(Ca.P0[1], Ca.P1[1], Da);
else {
var Ga = null, Ha = null; Ca.interno.internoA.forEach(function (Ka) { if (!Ga || Ka[1] < Ga[1]) Ga = Ka; }); Ca.interno.internoB.forEach(function (Ka) { if (!Ha || Ka[1] < Ha[1]) Ha = Ka; });
Ea = u(Ga[1], Ha[1], Da); Fa = [u(Ga[0], Ha[0], Da), 0, u(Ga[2], Ha[2], Da)];
}
var Ia = Math.sqrt(Math.pow(Fa[0] - wa.A[0], 2) + Math.pow(Fa[2] - wa.A[2], 2)) / ya, Ja = wa.fundoMont != null ? u(wa.fundoMont, wa.fundoJus, Ia) : (u(wa.geratrizExtA, wa.geratrizExtB, Ia) + wa.esp * Math.sqrt(1 + Math.pow((wa.geratrizExtB - wa.geratrizExtA) / ya, 2)));
ua++; if (Math.abs(Ea - Ja) > sa) { va = false; ta.push("trecho " + wa.id + " ponto " + (za + 1) + "/" + ra + ": geratriz inferior interna no sólido = " + f(Ea) + " m, calculada = " + f(Ja) + " m"); }
}
});
e(oa.pvs).forEach(function (wa) {
var xa = qa.res && qa.res.nos ? qa.res.nos[wa.id] : null; if (!xa) return; ua += 2;
if (Math.abs(wa.cotaTampao - Number(xa.cota)) > sa) { va = false; ta.push("PV " + wa.id + ": tampão em " + f(wa.cotaTampao) + " m, terreno do nó " + f(Number(xa.cota)) + " m"); }
if (Math.abs(wa.cotaFundo - Number(xa.cotaFundoSaida)) > sa) { va = false; ta.push("PV " + wa.id + ": fundo em " + f(wa.cotaFundo) + " m, calculado " + f(Number(xa.cotaFundoSaida)) + " m"); }
});
return { ok: va, pontos: ua, erros: ta };
}
function U(oa, pa, qa) {
var ra = j(pa), sa = !!(qa && qa.vc);
var ta = a.InfViaUI;
if (ta && ta.materialVia && !sa) { try { var ua = ta.materialVia(oa, { cls: "infsolido", material: ra.slug, pbr: { slug: ra.slug, cor: ra.cor, tom: ra.tom || null, rug: ra.rug, metal: ra.metal, soRelevo: !!ra.soRelevo }, pos: [0] }); if (ua) return ua; } catch (wa) { } }
var va = new oa.MeshStandardMaterial({ roughness: ra.rug, metalness: ra.metal || 0, side: oa.DoubleSide, vertexColors: sa });
if (oa.SRGBColorSpace && va.color.setRGB) va.color.setRGB(ra.cor[0], ra.cor[1], ra.cor[2], oa.SRGBColorSpace); else va.color.setRGB(ra.cor[0], ra.cor[1], ra.cor[2]);
return va;
}
function V(oa, pa, qa) {
var ra = new oa.BufferGeometry();
ra.setAttribute("position", new oa.Float32BufferAttribute(pa.pos, 3)); ra.setAttribute("normal", new oa.Float32BufferAttribute(pa.nor, 3)); ra.setAttribute("uv", new oa.Float32BufferAttribute(pa.uv, 2));
if (qa) { var sa = new Float32Array(pa.pos.length); sa.fill(1); ra.setAttribute("color", new oa.BufferAttribute(sa, 3)); }
ra.setIndex(pa.idx.length > 65000 ? new oa.Uint32BufferAttribute(pa.idx, 1) : new oa.Uint32BufferAttribute(pa.idx, 1)); return ra;
}
function W() {}
function X(oa, pa) { oa.raycast = W; oa.frustumCulled = false; oa.userData.infSolido = true; oa.userData.matNome = j(pa).nome; oa.userData.matChave = pa; oa.castShadow = true; oa.receiveShadow = true; return oa; }
function Y(oa, pa, qa) {
qa = qa || {}; var ra = new oa.Group(), sa = [], ta = [], ua = qa.raioX !== false && qa.raioX != null, va = [], wa = { instancias: 0, desenhos: 0, triangulos: 0 };
ra.name = qa.nome || "inf-solidos";
var xa = P(pa, qa), ya = [], za = Object.keys(xa.grupos);
za.forEach(function (Ma) {
var Na = xa.grupos[Ma]; if (!Na.idx.length) return;
var Oa = V(oa, Na, true), Pa = U(oa, Ma), Qa = X(new oa.Mesh(Oa, Pa), Ma); sa.push(Oa); ra.add(Qa); va.push(Qa); wa.desenhos++; wa.triangulos += Na.idx.length / 3;
ya.push({ me: Qa, chave: Ma, ranges: xa.ranges.filter(function (Ra) { return Ra.chave === Ma; }), matBase: Pa });
});
function Aa(Ma, Na, Oa, Pa) {
if (!Oa.length || !Ma.idx.length) return null;
var Qa = V(oa, Ma, false), Ra = U(oa, Na), Sa; if (Pa) { Ra = Ra.clone(); Ra.polygonOffset = true; Ra.polygonOffsetFactor = -4; Ra.polygonOffsetUnits = -4; ta.push(Ra); } Sa = X(new oa.InstancedMesh(Qa, Ra, Oa.length), Na); sa.push(Qa); var Ta;
for (Ta = 0; Ta < Oa.length; Ta++) Sa.setMatrixAt(Ta, Oa[Ta]); Sa.instanceMatrix.needsUpdate = true; Sa.count = Oa.length; ra.add(Sa); va.push(Sa);
wa.instancias += Oa.length; wa.desenhos++; wa.triangulos += (Ma.idx.length / 3) * Oa.length; return Sa;
}
function Ba(Ma, Na, Oa, Pa, Qa, Ra, Sa) { var Ta = new oa.Quaternion().setFromAxisAngle(new oa.Vector3(0, 1, 0), Sa || 0); return new oa.Matrix4().compose(new oa.Vector3(Ma, Na, Oa), Ta, new oa.Vector3(Pa == null ? 1 : Pa, Qa == null ? 1 : Qa, Ra == null ? 1 : Ra)); }
var Ca = {}; e(pa.pvs).forEach(function (Ma) { var Na = Ma.dInt.toFixed(2); (Ca[Na] = Ca[Na] || []).push(Ma); });
Object.keys(Ca).forEach(function (Ma) {
var Na = Ca[Ma], Oa = Na[0], Pa = { rInt: Oa.rInt, t: Oa.t, hLaje: 0.15, rChamIn: 0.30, rChamOut: 0.40, hCham: 0.60, hAnel: 0.60 }, Qa = R(Pa);
var Ra = [], Sa = [], Ta = [], Ua = [], Va = [], Wa = [];
Na.forEach(function (Xa) {
var Ya = S(Xa, Pa);
Ra.push(Ba(Xa.x, Xa.cotaFundo, Xa.z, 1, Ya.hCorpo, 1)); Sa.push(Ba(Xa.x, Ya.yLaje, Xa.z)); Ta.push(Ba(Xa.x, Ya.yLajeTop, Xa.z, 1, Ya.hCham, 1)); Ua.push(Ba(Xa.x, Xa.cotaFundo - Pa.hLaje, Xa.z));
var Za; for (Za = 1; Za <= Ya.juntas; Za++) Va.push(Ba(Xa.x, Xa.cotaFundo + Za * Pa.hAnel, Xa.z));
for (Za = 0; Za < Ya.degraus; Za++) Wa.push(Ba(Xa.x + (Pa.rInt - 0.02), Xa.cotaFundo + 0.35 + Za * 0.30, Xa.z, 1, 1, 1, 0));
});
Aa(Qa.corpo, "concreto", Ra); Aa(Qa.laje, "concreto", Sa); Aa(Qa.chamine, "concreto", Ta); Aa(Qa.fundo, "concreto_escuro", Ua); Aa(Qa.junta, "concreto_escuro", Va); Aa(Qa.degrau, "ferro", Wa);
});
var Da = g();
var Ea = [].concat(e(pa.pvs).map(function (Ma) { return { x: Ma.x, y: Ma.cotaTampao, z: Ma.z }; }), e(pa.registros).filter(function (Ma) { return Ma.tipo === "registro"; }).map(function (Ma) { return { x: Ma.x, y: Ma.terreno, z: Ma.z, esc: 0.45 }; }));
if (Ea.length) {
var Fa = Da && Da.pocoVisita ? Da.pocoVisita({ centro: [0, 0], y: 0, D: 80, nervuras: true }) : null;
if (Fa) Fa.grupos.forEach(function (Ma) { Aa({ pos: Ma.pos, nor: Ma.nor, uv: Ma.uv, idx: Ma.idx }, Ma.materialKey === "vazio" ? "vazio" : "ferro_fundido", Ea.map(function (Na) { return Ba(Na.x, Na.y, Na.z, Na.esc || 1, 1, Na.esc || 1); }), true); });
else { var Ga = v(); H(Ga, 0, 0.365, 0.03, 24, -0.02); Aa(Ga, "ferro", Ea.map(function (Ma) { return Ba(Ma.x, Ma.y, Ma.z); }), true); }
}
["BLS", "BLG"].forEach(function (Ma) {
var Na = e(pa.bocas).filter(function (Ra) { return Ra.tipo === Ma; }); if (!Na.length || !Da || !Da.bocaDeLobo) return;
var Oa = Da.bocaDeLobo({ ponto: [0, 0], yRua: 0, tang: [1, 0], fora: [0, 1], tipo: Ma, h: 1 });
function Pa(Ra, Sa) { var Ta = new oa.Matrix4(); Ta.set(Ra.tang[0], 0, Ra.fora[0], Ra.x, 0, 1, 0, Ra.y + (Sa || 0), Ra.tang[1], 0, Ra.fora[1], Ra.z, 0, 0, 0, 1); return Ta; }
Oa.grupos.forEach(function (Ra) { Aa({ pos: Ra.pos, nor: Ra.nor, uv: Ra.uv, idx: Ra.idx }, Ra.materialKey || "concreto", Na.map(function (Sa) { return Pa(Sa, 0); }), true); });
var Qa = v(); B(Qa, 0, -0.5, 0.12 + 0.39 + 0.0, 1.4, 1.0, 1.18);
Aa(Qa, "concreto_escuro", Na.map(function (Ra) { var Sa = Pa(Ra, 0); return Sa.multiply(new oa.Matrix4().makeTranslation(0, -0.12, 0)).multiply(new oa.Matrix4().makeScale(1, Math.max(0.5, Ra.h), 1)); }));
});
var Ha = new oa.Mesh(new oa.BufferGeometry(), new oa.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }));
Ha.geometry.setAttribute("position", new oa.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3)); Ha.frustumCulled = false; Ha.raycast = W; Ha.renderOrder = 998; Ha.visible = false; Ha.userData.infLimpa = true;
Ha.onBeforeRender = function (Ma) { try { Ma.clearDepth(); } catch (Na) { } };
ra.add(Ha); ta.push(Ha.material); sa.push(Ha.geometry);
function Ia() { Ha.visible = ua; va.forEach(function (Ma) { Ma.renderOrder = ua ? 999 : 0; }); }
Ia();
var Ja = new oa.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.5, metalness: 0.1, side: oa.DoubleSide }); ta.push(Ja); var Ka = false;
function La(Ma) {
ya.forEach(function (Na) {
var Oa = Na.me.geometry.getAttribute("color"); if (!Oa) return; Na.ranges.forEach(function (Pa) { var Qa = Ma ? Ma(Pa.ref, Pa) : null, Ra = 1, Sa = 1, Ta = 1; if (Qa != null) { var Ua = new oa.Color(Qa); Ra = Ua.r; Sa = Ua.g; Ta = Ua.b; } else return;
var Va; for (Va = Pa.v0; Va < Pa.v1; Va++) Oa.setXYZ(Va, Ra, Sa, Ta); }); Oa.needsUpdate = true; Na.me.material = Ma ? Ja : Na.matBase;
});
}
return {
ok: true, grupo: ra, estat: wa, geo: xa, tubos: ya,
raioX: function (Ma) { ua = !!Ma; Ia(); },
resultado: function (Ma) { Ka = !!Ma; La(Ma || null); return Ka; },
resultadoLigado: function () { return Ka; },
destruir: function () { if (ra.parent) ra.parent.remove(ra); sa.forEach(function (Ma) { if (Ma && Ma.dispose) Ma.dispose(); }); ta.forEach(function (Ma) { if (Ma && Ma.dispose) Ma.dispose(); }); }
};
}
function Z(oa, pa, qa, ra) {
var sa = oa && oa.THREE, ta = oa && oa.scene; if (!sa || !ta) return { ok: false, motivo: "A cena 3D do BIM não está aberta." };
var ua = Y(sa, pa, { nome: qa, raioX: ra.raioX !== false });
ta.add(ua.grupo); ua.plano = pa; ua.cena = oa; ua.opc = ra; return ua;
}
function _(oa, pa, qa, ra) { ra = ra || {}; var sa = M("esgoto", pa, qa, ra); if (!sa.ok) return sa; return Z(oa, sa, "inf-esgoto", ra); }
function $(oa, pa, qa, ra) { ra = ra || {}; var sa = M("dren", pa, qa, ra); if (!sa.ok) return sa; return Z(oa, sa, "inf-drenagem", ra); }
function aa(oa, pa, qa) { qa = qa || {}; var ra = N(pa, qa); if (!ra.ok) return ra; return Z(oa, ra, "inf-rede", qa); }
function ba(oa, pa) {
var qa = [], ra, sa, ta, ua, va; for (ra = 0; ra < oa.length; ra++) { sa = oa[ra]; ta = oa[(ra + 1) % oa.length]; ua = pa(sa); va = pa(ta); if (ua >= 0) qa.push(sa); if ((ua > 0 && va < 0) || (ua < 0 && va > 0)) { var wa = ua / (ua - va); qa.push([u(sa[0], ta[0], wa), u(sa[1], ta[1], wa), u(sa[2], ta[2], wa)]); } }
return qa;
}
function ca(oa, pa) { var qa; for (qa = 1; qa + 1 < oa.length; qa++) pa.push([oa[0], oa[qa], oa[qa + 1]]); }
function da(oa, pa) {
var qa = [], ra = []; ca(ba(oa, function (sa) { return pa - sa[1]; }), qa); ca(ba(oa, function (sa) { return sa[1] - pa; }), ra); return { abaixo: qa, acima: ra };
}
function ea(oa, pa) {
var qa = [], ra = oa, sa, ta = [
function (wa) { return ((wa[0] - pa.c[0]) * pa.e1[0] + (wa[2] - pa.c[1]) * pa.e1[1]) - pa.h1; }, function (wa) { return -((wa[0] - pa.c[0]) * pa.e1[0] + (wa[2] - pa.c[1]) * pa.e1[1]) - pa.h1; },
function (wa) { return ((wa[0] - pa.c[0]) * pa.e2[0] + (wa[2] - pa.c[1]) * pa.e2[1]) - pa.h2; }, function (wa) { return -((wa[0] - pa.c[0]) * pa.e2[0] + (wa[2] - pa.c[1]) * pa.e2[1]) - pa.h2; }];
for (sa = 0; sa < 4; sa++) { var ua = ta[sa], va = ba(ra, ua); if (va.length >= 3) ca(va, qa); ra = ba(ra, function (wa) { return -ua(wa); }); if (ra.length < 3) break; }
return qa;
}
function fa(oa, pa, qa) {
var ra, sa, ta, ua, va, wa = 0, xa, ya, za;
for (ra = 0; ra < oa.length; ra++) { sa = oa[ra]; ta = sa[0]; ua = sa[1]; va = sa[2]; wa = (ua[2] - va[2]) * (ta[0] - va[0]) + (va[0] - ua[0]) * (ta[2] - va[2]); if (Math.abs(wa) < 1e-12) continue;
xa = ((ua[2] - va[2]) * (pa - va[0]) + (va[0] - ua[0]) * (qa - va[2])) / wa; ya = ((va[2] - ta[2]) * (pa - va[0]) + (ta[0] - va[0]) * (qa - va[2])) / wa; za = 1 - xa - ya;
if (xa >= -1e-9 && ya >= -1e-9 && za >= -1e-9) return xa * ta[1] + ya * ua[1] + za * va[1]; }
return null;
}
function ga(oa, pa) {
pa = pa || {}; var qa = K("tanque");
if (!oa || !oa.ok || !oa.g) return { ok: false, motivo: "Calcule o tanque antes." };
var ra = oa.g, sa = a.InfTanque || (typeof require === "function" ? (function () { try { return require("./inftanque.js"); } catch (_a) { return null; } })() : null);
if (!sa || !sa.triangulos) return { ok: false, motivo: "Motor do tanque não carregou." };
var ta = ra.NA, ua = ra.Zc, va = [], wa = [], xa = [], ya = [];
e(oa.pecas).forEach(function (_a) {
sa.triangulos(_a.poly, _a.pl).forEach(function ($a) {
if (_a.tipo === "corte") { var ab = da($a, ta); ab.abaixo.forEach(function (db) { va.push(db); }); ab.acima.forEach(function (db) { wa.push(db); }); }
else { var bb = Math.abs(_a.pl.b) < 1e-9 && Math.abs(_a.pl.c) < 1e-9, cb = da($a, ta); cb.abaixo.forEach(function (db) { va.push(db); }); cb.acima.forEach(function (db) { (bb ? ya : xa).push(db); }); }
});
});
var za = va.concat(wa, xa, ya), Aa = ra.u, Ba = 0, Ca = 0; ra.F.forEach(function (_a) { Ba += _a[0] / ra.F.length; Ca += _a[1] / ra.F.length; });
var Da = pa.dreno && c(pa.dreno[0]) ? [pa.dreno[0], pa.dreno[1]] : null;
if (!Da) { var Ea = -Infinity, Fa = []; ra.F.forEach(function (_a) { var $a = _a[0] * Aa[0] + _a[1] * Aa[1]; if ($a > Ea + 1e-9) { Ea = $a; Fa = [_a]; } else if (Math.abs($a - Ea) <= 1e-9) Fa.push(_a); }); Da = [0, 0]; Fa.forEach(function (_a) { Da[0] += _a[0] / Fa.length; Da[1] += _a[1] / Fa.length; }); }
var Ga = t([Ba - Da[0], 0, Ca - Da[1]]), Ha = [Da[0] + Ga[0] * 1.0, Da[1] + Ga[2] * 1.0], Ia = ra.pf.a + ra.pf.b * Ha[0] + ra.pf.c * Ha[1];
qa.monge = { x: Ha[0], z: Ha[1], yFundo: Ia, yTopo: ua, rInt: 0.30, rExt: 0.42 };
var Ja = function (_a, $a, ab) { var bb = false, cb, db; for (cb = 0, db = ab.length - 1; cb < ab.length; db = cb++) { if (((ab[cb][1] > $a) !== (ab[db][1] > $a)) && (_a < (ab[db][0] - ab[cb][0]) * ($a - ab[cb][1]) / (ab[db][1] - ab[cb][1]) + ab[cb][0])) bb = !bb; } return bb; }, Ka = 0;
while (Ka < 400 && Ja(Ha[0] + Aa[0] * Ka, Ha[1] + Aa[1] * Ka, ra.Cout)) Ka += 0.5;
qa.saida = { A: [Ha[0], Ia - 0.10 + 0.165, Ha[1]], B: [Ha[0] + Aa[0] * (Ka + 2.0), Ia - 0.10 + 0.165, Ha[1] + Aa[1] * (Ka + 2.0)], rInt: 0.15, esp: 0.012, fonte: "Embrapa 2013 p. 129 (base da tubulação ~10 cm abaixo do fundo); Ø 0,30 m e parede: " + b };
var La = pa.ex || {}, Ma = d(La.cotaSoleira, ta), Na = Math.max(0.5, d(La.L, 1.0)), Oa = -Infinity, Pa = null;
ra.C.forEach(function (_a) { var $a = -(_a[0] * Aa[0] + _a[1] * Aa[1]); if ($a > Oa) { Oa = $a; Pa = _a; } });
var Qa = t([Pa[0] - Ba, 0, Pa[1] - Ca]), Ra = Pa[0] + Qa[0] * (ra.crista / 2), Sa = Pa[1] + Qa[2] * (ra.crista / 2), Ta = [Qa[0], Qa[2]], Ua = [-Ta[1], Ta[0]], Va = 0, Wa = 0, Xa;
for (Va = 0; Va > -60; Va -= 0.25) { Xa = fa(za, Ra + Ta[0] * Va, Sa + Ta[1] * Va); if (Xa == null || Xa <= Ma + 0.02) break; }
for (Wa = 0; Wa < 80; Wa += 0.25) { Xa = fa(za, Ra + Ta[0] * Wa, Sa + Ta[1] * Wa); if (Xa == null || Xa <= Ma + 0.02) break; }
var Ya = { c: [Ra + Ta[0] * (Va + Wa) / 2, Sa + Ta[1] * (Va + Wa) / 2], e1: Ua, e2: Ta, h1: Na / 2, h2: (Wa - Va) / 2 };
function Za(_a) { var $a = []; _a.forEach(function (ab) { ea(ab, Ya).forEach(function (bb) { $a.push(bb); }); }); return $a; }
qa.tri = { cuba: va, cubaAlta: Za(wa), dique: Za(xa), crista: Za(ya) };
qa.extravasor = { x: Ra, z: Sa, cotaSoleira: Ma, L: Na, topo: ua, dir: Ta, ao: Ua, lIn: Va, lOut: Wa, informado: c(d(La.cotaSoleira, NaN)), retangulo: Ya };
qa.extravasor.paredes = [-1, 1].map(function (_a) { var $a = [], ab; for (ab = Va; ab <= Wa + 1e-9; ab += 0.25) { var bb = Ra + Ta[0] * ab + Ua[0] * _a * Na / 2, cb = Sa + Ta[1] * ab + Ua[1] * _a * Na / 2, db = fa(za, Ra + Ta[0] * ab + Ua[0] * _a * (Na / 2 + 0.05), Sa + Ta[1] * ab + Ua[1] * _a * (Na / 2 + 0.05)); $a.push([bb, db == null ? Ma : Math.max(Ma, db), cb]); } return $a; });
if (!qa.extravasor.informado) qa.avisos.push("Extravasor: cota da soleira e largura não informadas nas ops; desenhado na cota do NA com 1,00 m (valor de visualização).");
qa.avisos.push("Posição do extravasor e do monge não constam nas ops: o monge fica no ponto do dreno e o extravasor na crista, na face oposta ao dreno.");
qa.nivel = { NA: ta, Zc: ua, cotaFundo: ra.cotaFundo };
return qa;
}
function ha(oa, pa, qa) {
qa = qa || {}; var ra = oa && oa.THREE, sa = oa && oa.scene; if (!ra || !sa) return { ok: false, motivo: "A cena 3D do BIM não está aberta." };
var ta = ga(pa, qa); if (!ta.ok) return ta;
var ua = pa.g, va = a.InfTanque, wa = new ra.Group(), xa = [], ya = [], za = qa.raioX !== false, Aa = []; wa.name = "inf-tanque";
function Ba(Xa, Ya) {
if (!Xa.length) return null; var Za = v(), _a, $a;
Xa.forEach(function (db) { var eb = t(r(n(db[1], db[0]), n(db[2], db[0]))); if (eb[1] < 0) { eb = p(eb, -1); db = [db[0], db[2], db[1]]; } var fb = Za.pos.length / 3; for ($a = 0; $a < 3; $a++) w(Za, db[$a], eb, db[$a][0], db[$a][2]); Za.idx.push(fb, fb + 1, fb + 2); });
var ab = V(ra, Za, false), bb = U(ra, Ya), cb = X(new ra.Mesh(ab, bb), Ya); xa.push(ab); wa.add(cb); Aa.push(cb); void _a; return cb;
}
Ba(ta.tri.cuba, "solo_molhado"); Ba(ta.tri.cubaAlta, "grama_tq"); Ba(ta.tri.dique, "grama_tq"); Ba(ta.tri.crista, "cascalho");
var Ca = v(), Da = ta.monge; H(Ca, Da.rInt, Da.rExt, Da.yTopo - Da.yFundo + 0.1, 20, 0);
var Ea = X(new ra.Mesh(V(ra, Ca, false), U(ra, "concreto")), "concreto"); Ea.position.set(Da.x, Da.yFundo - 0.1, Da.z); xa.push(Ea.geometry); wa.add(Ea); Aa.push(Ea);
var Fa = v(); H(Fa, 0, Da.rExt + 0.02, 0.05, 20, 0); var Ga = X(new ra.Mesh(V(ra, Fa, false), U(ra, "ferro")), "ferro"); Ga.position.set(Da.x, Da.yTopo + 0.0, Da.z); xa.push(Ga.geometry); wa.add(Ga); Aa.push(Ga);
var Ha = v(); E(Ha, ta.saida.A, ta.saida.B, ta.saida.rInt + ta.saida.esp, ta.saida.rInt, 20); var Ia = X(new ra.Mesh(V(ra, Ha, false), U(ra, "pvc_ocre")), "pvc_ocre"); xa.push(Ia.geometry); wa.add(Ia); Aa.push(Ia);
var Ja = ta.extravasor, Ka = v(), La = Ja.dir, Ma = Ja.ao, Na = Ja.L / 2, Oa = Ja.cotaSoleira;
function Pa(Xa, Ya, Za) { return [Ja.x + La[0] * Xa + Ma[0] * Ya, Za, Ja.z + La[1] * Xa + Ma[1] * Ya]; }
z(Ka, Pa(Ja.lIn, -Na, Oa), Pa(Ja.lIn, Na, Oa), Pa(Ja.lOut, Na, Oa), Pa(Ja.lOut, -Na, Oa));
z(Ka, Pa(Ja.lIn, -Na, Oa - 0.30), Pa(Ja.lOut, -Na, Oa - 0.30), Pa(Ja.lOut, Na, Oa - 0.30), Pa(Ja.lIn, Na, Oa - 0.30));
z(Ka, Pa(Ja.lOut, -Na, Oa - 0.30), Pa(Ja.lOut, -Na, Oa), Pa(Ja.lOut, Na, Oa), Pa(Ja.lOut, Na, Oa - 0.30));
Ja.paredes.forEach(function (Xa, Ya) { var Za; for (Za = 0; Za + 1 < Xa.length; Za++) { var _a = Xa[Za], $a = Xa[Za + 1]; z(Ka, [_a[0], Oa, _a[2]], [$a[0], Oa, $a[2]], [$a[0], $a[1] + 0.12, $a[2]], [_a[0], _a[1] + 0.12, _a[2]]); } void Ya; });
var Qa = X(new ra.Mesh(V(ra, Ka, false), U(ra, "concreto")), "concreto"); xa.push(Qa.geometry); wa.add(Qa); Aa.push(Qa);
var Ra = new ra.MeshStandardMaterial({ color: 0x2b86c0, side: ra.DoubleSide, transparent: true, opacity: 0.72, roughness: 0.05, metalness: 0 }); ya.push(Ra); var Sa = null;
function Ta(Xa) {
if (Sa) { wa.remove(Sa); Sa.geometry.dispose(); Sa = null; }
var Ya = va.nivel(ua, Xa); Wa.h = Xa; Wa.vol = Ya.V; if (Ya.poly.length < 3) return; var Za = [], _a;
for (_a = 1; _a + 1 < Ya.poly.length; _a++) Za.push([[Ya.poly[0][0], Xa, Ya.poly[0][1]], [Ya.poly[_a][0], Xa, Ya.poly[_a][1]], [Ya.poly[_a + 1][0], Xa, Ya.poly[_a + 1][1]]]);
var $a = v(), ab; Za.forEach(function (bb) { var cb = $a.pos.length / 3; for (ab = 0; ab < 3; ab++) w($a, bb[ab], [0, 1, 0], bb[ab][0], bb[ab][2]); $a.idx.push(cb, cb + 1, cb + 2); });
Sa = new ra.Mesh(V(ra, $a, false), Ra); Sa.raycast = W; Sa.renderOrder = za ? 1001 : 20; Sa.userData.infSolido = true; Sa.userData.matNome = "Água"; wa.add(Sa);
}
var Ua = new ra.Mesh(new ra.BufferGeometry(), new ra.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false })); Ua.geometry.setAttribute("position", new ra.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3));
Ua.frustumCulled = false; Ua.raycast = W; Ua.renderOrder = 998; Ua.visible = false; Ua.onBeforeRender = function (Xa) { try { Xa.clearDepth(); } catch (Ya) { } }; wa.add(Ua); ya.push(Ua.material); xa.push(Ua.geometry);
function Va() { Ua.visible = za; Aa.forEach(function (Xa) { Xa.renderOrder = za ? 999 : 0; }); if (Sa) Sa.renderOrder = za ? 1001 : 20; }
var Wa = { ok: true, grupo: wa, plano: ta, h: ua.NA, vol: pa.agua && pa.agua.volume };
Wa.nivel = function (Xa) { var Ya = ua.cotaFundo + (ua.NA - ua.cotaFundo) * Math.max(0, Math.min(1, Xa)); Ta(Math.max(Ya, ua.cotaFundo + 1e-4)); Va(); };
Wa.raioX = function (Xa) { za = !!Xa; Va(); };
Wa.destruir = function () { if (wa.parent) wa.parent.remove(wa); xa.forEach(function (Xa) { if (Xa && Xa.dispose) Xa.dispose(); }); ya.forEach(function (Xa) { if (Xa && Xa.dispose) Xa.dispose(); }); if (Sa && Sa.geometry) Sa.geometry.dispose(); };
Wa.estat = { malhas: Aa.length }; Ta(ua.NA); Va(); sa.add(wa); return Wa;
}
function ia(oa, pa) {
pa = pa || {}; var qa = e(oa.tubos).filter(function (jc) { return String(jc.id) === String(pa.trecho); })[0]; if (!qa) return { ok: false, motivo: "Trecho " + pa.trecho + " não existe na rede." };
var ra = pa.lado === -1 ? -1 : 1, sa = d(pa.largura, 5), ta = pa.estado || "meio", ua = d(pa.berco, 0.10), va = d(pa.escDe, 1.25), wa = 0.5, xa = 0.30, ya = -0.0005;
var za = qa.A[0], Aa = qa.A[2], Ba = qa.B[0] - za, Ca = qa.B[2] - Aa, Da = Math.sqrt(Ba * Ba + Ca * Ca), Ea = Ba / Da, Fa = Ca / Da, Ga = -Fa * ra, Ha = Ea * ra;
function Ia(jc, kc, lc) { return [za + Ea * jc + Ga * kc, lc, Aa + Fa * jc + Ha * kc]; }
var Ja = e(oa.pvs).filter(function (jc) { return String(jc.id) === String(qa.de); })[0], Ka = e(oa.pvs).filter(function (jc) { return String(jc.id) === String(qa.para); })[0];
var La = Ja ? Ja.rInt : 0, Ma = Ka ? Ka.rInt : 0, Na = Ja ? Ja.rInt + Ja.t : 0, Oa = Ka ? Ka.rInt + Ka.t : 0;
function Pa(jc, kc) {
if (pa.terreno) { var lc = Ia(jc, kc, 0), mc = pa.terreno(lc[0], lc[2]); if (c(mc)) return mc; }
var nc = Ja ? Ja.cotaTampao : (qa.fundoMont != null ? qa.fundoMont + qa.dnInt + 1.2 : qa.geratrizExtA + 1.2), oc = Ka ? Ka.cotaTampao : (qa.fundoJus != null ? qa.fundoJus + qa.dnInt + 1.2 : qa.geratrizExtB + 1.2);
return u(nc, oc, Math.max(0, Math.min(1, jc / Da)));
}
var Qa = qa.fundoMont != null ? qa.fundoMont : qa.geratrizExtA + qa.esp, Ra = qa.fundoJus != null ? qa.fundoJus : qa.geratrizExtB + qa.esp;
function Sa(jc) { return u(Qa, Ra, Math.max(0, Math.min(1, jc / Da))); }
var Ta = qa.forma === "retangular" ? qa.altInt : qa.dnInt, Ua = qa.forma === "retangular" ? qa.largInt + 2 * qa.esp : qa.dnExt;
function Va(jc) { return Sa(jc) - qa.esp; } function Wa(jc) { return Sa(jc) + Ta + qa.esp; } function Xa(jc) { return Va(jc) - ua; }
var Ya = h(), Za = [], _a = null, $a = Math.round(qa.dnInt * 1000), ab = Pa(Da / 2, 0) - Xa(Da / 2);
if (pa.larguraVala > 0) _a = pa.larguraVala;
else if (pa.tipoEscoramento && Ya && Ya.largura) { var bb = Ya.largura(oa.sistema === "agua" ? "agua" : "esgoto", $a, ab, pa.tipoEscoramento); if (bb.ok) _a = bb.largura; else Za.push("Largura da vala por tabela indisponível (" + bb.motivo + "): DN externo + 0,60 m."); }
if (!(_a > 0)) { _a = Ua + 0.60; if (!pa.tipoEscoramento) Za.push("Largura da vala de visualização (DN externo + 0,30 m por lado): informe o tipo de escoramento para usar a NBR 17015:2023, Anexo B."); }
var cb = _a / 2, db = Math.max(cb, Math.max(Na, Oa) + 0.5), eb = Na + 0.5, fb = Oa + 0.5, gb = -eb, hb = Da + fb, ib = d(pa.margem, 3), jb = gb - ib, kb = hb + ib;
var lb = Math.min(Xa(0), Xa(Da)) - d(pa.fundoBloco, 1.0), mb = {}, nb = { escoramento: [], camadas: 0, reaterro: null, aberta: null };
function ob(jc) { return (jc < Na + 0.5 || jc > Da - Oa - 0.5) ? db : cb; }
function pb(jc) { return mb[jc] || (mb[jc] = v()); }
function qb(jc, kc) { var lc = Math.max(1, Math.ceil((kc - jc) / wa - 1e-9)), mc = [], nc; for (nc = 0; nc <= lc; nc++) mc.push(jc + (kc - jc) * nc / lc); return mc; }
function rb(jc, kc, lc, mc, nc, oc) { var pc = pb(jc), qc = qb(lc, mc), rc; for (rc = 0; rc + 1 < qc.length; rc++) { var sc = qc[rc], tc = qc[rc + 1], uc = nc(sc), vc = nc(tc), wc = Math.max(oc(sc), uc), xc = Math.max(oc(tc), vc); if (wc - uc < 1e-6 && xc - vc < 1e-6) continue; z(pc, Ia(sc, kc, uc), Ia(tc, kc, vc), Ia(tc, kc, xc), Ia(sc, kc, wc)); } }
function sb(jc, kc, lc, mc) { var nc = function (oc) { return Math.max(lc(oc), mc(oc) - xa); }; rb("solo", 0, jc, kc, lc, nc); rb("vegetal", 0, jc, kc, nc, mc); }
var tb = function () { return lb; }, ub = function (jc) { return Pa(jc, 0); };
sb(jb, gb, tb, ub); sb(hb, kb, tb, ub); sb(gb, hb, tb, Xa);
var vb = qb(gb, hb), wb;
for (wb = 0; wb + 1 < vb.length; wb++) {
var xb = vb[wb], yb = vb[wb + 1], zb = ob((xb + yb) / 2), Ab = Pa(xb, zb), Bb = Pa(yb, zb), Cb = Math.max(Xa(xb), Ab - xa), Db = Math.max(Xa(yb), Bb - xa);
z(pb("solo"), Ia(xb, zb, Xa(xb)), Ia(yb, zb, Xa(yb)), Ia(yb, zb, Db), Ia(xb, zb, Cb)); z(pb("vegetal"), Ia(xb, zb, Cb), Ia(yb, zb, Db), Ia(yb, zb, Bb), Ia(xb, zb, Ab));
z(pb("solo_molhado"), Ia(xb, 0, Xa(xb)), Ia(yb, 0, Xa(yb)), Ia(yb, zb, Xa(yb)), Ia(xb, zb, Xa(xb)));
if (wb > 0) { var Eb = ob((vb[wb - 1] + xb) / 2); if (Eb !== zb) { var Fb = Math.min(zb, Eb), Gb = Math.max(zb, Eb); z(pb("solo"), Ia(xb, Fb, Xa(xb)), Ia(xb, Gb, Xa(xb)), Ia(xb, Gb, Pa(xb, Gb)), Ia(xb, Fb, Pa(xb, Fb))); } }
}
[[gb, ob(gb + 0.01)], [hb, ob(hb - 0.01)]].forEach(function (jc) { var kc = jc[0], lc = jc[1], mc = Math.max(Xa(kc), Pa(kc, 0) - xa), nc = Math.max(Xa(kc), Pa(kc, lc) - xa);
z(pb("solo"), Ia(kc, 0, Xa(kc)), Ia(kc, lc, Xa(kc)), Ia(kc, lc, nc), Ia(kc, 0, mc)); z(pb("vegetal"), Ia(kc, 0, mc), Ia(kc, lc, nc), Ia(kc, lc, Pa(kc, lc)), Ia(kc, 0, Pa(kc, 0))); });
var Hb = qb(jb, kb);
for (wb = 0; wb + 1 < Hb.length; wb++) { var Ib = Hb[wb], Jb = Hb[wb + 1], Kb = Pa(Ib, sa), Lb = Pa(Jb, sa); z(pb("solo"), Ia(Ib, sa, lb), Ia(Jb, sa, lb), Ia(Jb, sa, Math.max(lb, Lb - xa)), Ia(Ib, sa, Math.max(lb, Kb - xa))); z(pb("vegetal"), Ia(Ib, sa, Math.max(lb, Kb - xa)), Ia(Jb, sa, Math.max(lb, Lb - xa)), Ia(Jb, sa, Lb), Ia(Ib, sa, Kb)); }
[jb, kb].forEach(function (jc) { var kc = qb(0, sa), lc; for (lc = 0; lc + 1 < kc.length; lc++) { var mc = kc[lc], nc = kc[lc + 1], oc = Pa(jc, mc), pc = Pa(jc, nc); z(pb("solo"), Ia(jc, mc, lb), Ia(jc, nc, lb), Ia(jc, nc, Math.max(lb, pc - xa)), Ia(jc, mc, Math.max(lb, oc - xa))); z(pb("vegetal"), Ia(jc, mc, Math.max(lb, oc - xa)), Ia(jc, nc, Math.max(lb, pc - xa)), Ia(jc, nc, pc), Ia(jc, mc, oc)); } });
z(pb("solo_molhado"), Ia(jb, 0, lb), Ia(kb, 0, lb), Ia(kb, sa, lb), Ia(jb, sa, lb));
var Mb = Ja ? Na : 0, Nb = Ka ? Da - Oa : Da;
rb("areia", 0, Mb, Nb, Xa, Va); z(pb("areia"), Ia(Mb, 0, Va(Mb)), Ia(Nb, 0, Va(Nb)), Ia(Nb, cb, Va(Nb)), Ia(Mb, cb, Va(Mb)));
var Ob = ta === "aberta" ? 0 : (ta === "reaterrada" ? Da : Da / 2);
nb.reaterro = Ob > 0 ? [0, Ob] : null; nb.aberta = Ob < Da ? [Ob, Da] : null;
if (Ob > 0) {
var Pb = [[Mb, Math.min(Ob, Nb)]]; if (Ja) Pb.push([gb, -Na]); if (ta === "reaterrada" && Ka) Pb.push([Da + Oa, hb]);
function piso(jc) { return (jc < Mb || jc > Nb) ? Xa(jc) : Wa(jc); }
var Qb = Infinity, Rb = -Infinity; Pb.forEach(function (jc) { qb(jc[0], jc[1]).forEach(function (kc) { Qb = Math.min(Qb, piso(kc)); Rb = Math.max(Rb, Pa(kc, 0)); }); });
var Sb = Math.max(0, Math.ceil((Rb - Qb) / 0.20 - 1e-9)), Tb; nb.camadas = Sb; nb.camadaMax = 0.20;
for (Tb = 0; Tb < Sb; Tb++) { var Ub = Qb + Tb * 0.20, Vb = Ub + 0.20, Wb = Tb % 2 ? "reaterro_b" : "reaterro_a"; Pb.forEach(function (jc) { rb(Wb, 0, jc[0], jc[1], function (kc) { return Math.max(piso(kc), Ub); }, function (kc) { return Math.max(Math.max(piso(kc), Ub), Math.min(Pa(kc, 0), Vb)); }); }); }
}
var Xb = qa.chave; function Yb(jc, kc, lc, mc, nc, oc, pc) {
var qc = jc + kc, rc = jc + lc, sc = pb("concreto"); if (oc > mc) z(sc, Ia(qc, ya, mc), Ia(rc, ya, mc), Ia(rc, ya, Math.min(oc, nc)), Ia(qc, ya, Math.min(oc, nc))); if (pc < nc) z(sc, Ia(qc, ya, Math.max(pc, mc)), Ia(rc, ya, Math.max(pc, mc)), Ia(rc, ya, nc), Ia(qc, ya, nc)); }
function Zb(jc, kc, lc, mc, nc) { z(pb("concreto"), Ia(jc + kc, ya, mc), Ia(jc + lc, ya, mc), Ia(jc + lc, ya, nc), Ia(jc + kc, ya, nc)); }
var _b = Ja ? La : 0, $b = Ka ? Da - Ma : Da;
rb(Xb, ya, _b, $b, Va, Sa); rb(Xb, ya, _b, $b, function (jc) { return Sa(jc) + Ta; }, Wa);
[[Ja, 0, 1], [Ka, Da, -1]].forEach(function (jc) {
var kc = jc[0], lc = jc[1], mc = jc[2]; if (!kc) return; var nc = S(kc, { rInt: kc.rInt, t: kc.t, hLaje: 0.15, hCham: 0.60, hAnel: 0.60 }), oc = kc.rInt, pc = kc.rInt + kc.t, qc = kc.cotaFundo, rc = nc.yLaje;
if (mc > 0) { Yb(lc, -pc, -oc, qc, rc, -1e9, 1e9); Yb(lc, oc, pc, qc, rc, Va(0), Wa(0)); } else { Yb(lc, -pc, -oc, qc, rc, Va(Da), Wa(Da)); Yb(lc, oc, pc, qc, rc, -1e9, 1e9); }
Zb(lc, -pc, pc, kc.cotaFundo - 0.15, kc.cotaFundo); Zb(lc, -pc, -0.30, nc.yLaje, nc.yLaje + 0.15); Zb(lc, 0.30, pc, nc.yLaje, nc.yLaje + 0.15);
Zb(lc, -0.40, -0.30, nc.yLajeTop, kc.cotaTampao - 0.10); Zb(lc, 0.30, 0.40, nc.yLajeTop, kc.cotaTampao - 0.10);
});
function ac(jc) { return Pa(jc, cb) - Xa(jc); }
var bc = qb(Math.max(0, Ob), Da), cc = null; if (Ob < Da) bc.forEach(function (jc, kc) { var lc = ac(jc) > va + 1e-9; if (lc && cc == null) cc = jc; if ((!lc || kc === bc.length - 1) && cc != null) { var mc = lc ? jc : bc[kc - 1]; if (mc > cc) nb.escoramento.push({ s0: cc, s1: mc }); cc = null; } });
nb.escDe = va; nb.larguraVala = _a; nb.berco = ua; nb.avisos = Za; nb.profMax = 0; qb(0, Da).forEach(function (jc) { nb.profMax = Math.max(nb.profMax, ac(jc)); });
nb.cotas = { fundoValaA: Xa(0), fundoValaB: Xa(Da), invertA: Qa, invertB: Ra, esp: qa.esp };
var dc = cb - 0.025;
nb.escoramento.forEach(function (jc) {
rb("madeira", dc, jc.s0, jc.s1, Xa, function (nc) { return Pa(nc, cb); });
[1 / 3, 2 / 3].forEach(function (nc) { rb("aco", dc - 0.002, jc.s0, jc.s1, function (oc) { return Xa(oc) + ac(oc) * nc - 0.07; }, function (oc) { return Xa(oc) + ac(oc) * nc + 0.07; }); });
var kc = Math.max(1, Math.floor((jc.s1 - jc.s0) / 2.0)), lc; for (lc = 0; lc <= kc; lc++) { var mc = jc.s0 + (jc.s1 - jc.s0) * lc / kc; [1 / 3, 2 / 3].forEach(function (nc) { var oc = Xa(mc) + ac(mc) * nc; E(pb("aco"), Ia(mc, 0.002, oc), Ia(mc, dc - 0.01, oc), 0.06, 0.05, 10); }); }
});
var ec = [Ea, 0, Fa], fc = [Ga, 0, Ha], gc = za * Ea + Aa * Fa, hc = za * Ga + Aa * Ha;
nb.planos = [{ n: fc, c: -hc + 0.002 }, { n: p(fc, -1), c: hc + sa }, { n: ec, c: -gc - jb }, { n: p(ec, -1), c: gc + kb }];
nb.centro = Ia((jb + kb) / 2, sa / 2, (Xa(Da / 2) + Pa(Da / 2, 0)) / 2); nb.alcance = Math.max(kb - jb, 8); nb.normalLado = [-Ga, 0, -Ha]; nb.s0 = jb; nb.s1 = kb; nb.lW = sa; nb.tubo = qa.id; nb.estado = ta;
nb.perfil = qb(0, Da).map(function (jc) { return { s: jc, terreno: Pa(jc, 0), fundoVala: Xa(jc), baseTubo: Va(jc), invert: Sa(jc), topoTubo: Wa(jc), profundidade: Pa(jc, 0) - Xa(jc) }; });
var ic = 0; Object.keys(mb).forEach(function (jc) { ic += mb[jc].idx.length / 3; }); nb.triangulos = ic;
return { ok: true, grupos: mb, info: nb };
}
function ja(oa, pa, qa) {
qa = qa || {}; var ra = oa && oa.THREE, sa = oa && oa.scene, ta = oa && oa.renderer; if (!ra || !sa) return { ok: false, motivo: "A cena 3D do BIM não está aberta." };
var ua = ia(pa, qa); if (!ua.ok) return ua;
var va = new ra.Group(), wa = [], xa = ua.info; va.name = "inf-corte";
Object.keys(ua.grupos).forEach(function (Ba) {
var Ca = ua.grupos[Ba]; if (!Ca.idx.length) return; var Da = V(ra, Ca, false), Ea = X(new ra.Mesh(Da, U(ra, Ba)), Ba); Ea.frustumCulled = false; Ea.userData.infCorte = true;
Ea.material = Ea.material; wa.push(Da); Ea.renderOrder = qa.raioX ? 999 : 0; va.add(Ea);
});
sa.add(va);
var ya = ta && ta.clippingPlanes ? ta.clippingPlanes.slice() : [], za = [];
if (ta) { za = xa.planos.map(function (Ba) { return new ra.Plane(new ra.Vector3(Ba.n[0], Ba.n[1], Ba.n[2]), Ba.c); }); if (qa.contexto === true) za = [za[0]]; ta.clippingPlanes = za; }
var Aa = { ok: true, grupo: va, info: xa, planos: za };
Aa.vista = function () {
var Ba = oa.camera, Ca = oa.orbit; if (!Ba || !Ca) return false; var Da = xa.centro, Ea = xa.alcance * 0.78, Fa = xa.normalLado;
Ca.target.set(Da[0], Da[1], Da[2]); Ba.position.set(Da[0] + Fa[0] * Ea * 0.95, Da[1] + Ea * 0.55, Da[2] + Fa[2] * Ea * 0.95); if (Ba.far < Ea * 30) { Ba.far = Ea * 30; Ba.updateProjectionMatrix(); } Ca.update(); return true;
};
Aa.desligar = function () { if (va.parent) va.parent.remove(va); wa.forEach(function (Ba) { Ba.dispose(); }); if (ta) ta.clippingPlanes = ya; };
return Aa;
}
function ka(oa, pa, qa) {
qa = qa || {};
var ra = !!(pa.cena && pa.cena.solidos), sa = "<button data-" + oa + "='solido' title='Alterna entre as peças sólidas (tubo oco, poço de visita, tampão) e as linhas esquemáticas do cálculo'>Peças: " + (pa.esquematico ? "esquemáticas" : "sólidas") + "</button>";
if (ra && qa.resultado !== false) sa += "<button data-" + oa + "='resultado' title='Pinta os tubos pelo mapa do cálculo (lâmina, tensão, velocidade, pressão); desligado, valem os materiais'>Cor por resultado: " + (pa.cena.porResultado ? "sim" : "não") + "</button>";
if (ra && qa.corte !== false) sa += "<button data-" + oa + "='corte' title='Caixa de corte ao longo do trecho selecionado: mostra a vala, o berço, o reaterro e o escoramento'>Corte do terreno: " + (pa.cena._corte ? "ligado" : "desligado") + "</button>";
return sa;
}
function la(oa, pa, qa) {
if (oa === "solido") { pa.esquematico = !pa.esquematico; qa.religar(); return true; }
if (oa === "resultado") { if (pa.cena && pa.cena.alternarResultado) { pa.cena.alternarResultado(); qa.redesenhar(); } return true; }
if (oa === "corte") {
if (!pa.cena || !pa.cena.alternarCorte) return true;
var ra = pa.cena.alternarCorte({ trecho: qa.trecho(), terreno: qa.terreno ? qa.terreno() : null, estado: "meio", tipoEscoramento: qa.tipoEscoramento ? qa.tipoEscoramento() : null });
if (ra && ra.ok === false && qa.msg) qa.msg(ra.motivo); qa.redesenhar(); return true;
}
return false;
}
function ma(oa, pa) {
oa.solidos = true; oa.porResultado = false; var qa = null, ra = null;
function sa() { if (!oa.porResultado || !pa.cor) { oa.resultado(null); return; } oa.resultado(function (ua, va) { return pa.cor(ua, qa, ra, va); }); }
oa.alternarResultado = function (ua) { oa.porResultado = ua == null ? !oa.porResultado : !!ua; sa(); return oa.porResultado; };
oa.definirModo = function (ua, va) { qa = ua; ra = va; sa(); };
oa.alternarCorte = function (ua) {
if (oa._corte) { oa._corte.desligar(); oa._corte = null; return { ok: true, ligado: false }; }
var va = ja(oa.cena, oa.plano, ua || {}); if (!va.ok) return va; oa._corte = va; try { va.vista(); } catch (wa) { } return { ok: true, ligado: true };
};
var ta = oa.destruir; oa.destruir = function () { if (oa._corte) { try { oa._corte.desligar(); } catch (ua) { } oa._corte = null; } ta(); };
return oa;
}
var na = { VERSAO: 1, botoesHtml: ka, acaoUI: la, envolver: ma, FONTE_INICIAL: b, MATERIAIS: i, tuboDim: l, normMaterial: k, pvDim: m, planejarGravidade: M, planejarAgua: N, planejarTanque: ga,
construir: P, conferirCotas: T, instanciasPV: S, geoPV: R, montar: Y, esgoto: _, drenagem: $, agua: aa, tanque: ha, corteMalhas: ia, corte: ja, cortaNivel: da,
_geo: { tuboPeca: E, caixaOca: G, cilY: H, novoG: v, quad: z } };
a.InfCenaSolidos = na;
if (typeof module !== "undefined" && module.exports) module.exports = na;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
