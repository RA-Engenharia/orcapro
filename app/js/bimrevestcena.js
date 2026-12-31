/*RA:16b64bf4c6275b7972a2da6e95e024d0:f1ac55f97d579e10225c1ee5f96c1026*/
(function (a) {
"use strict";
function b(za, Aa) {
if (a[za]) return a[za];
if (typeof require === "function") { try { return require(Aa); } catch (Ba) { } }
return null;
}
function c() { return b("BimRevest", "./bimrevest.js"); }
function d() { return b("BimArq", "./bimarq.js"); }
function e() { return b("BimCurva", "./bimcurva.js"); }
function f() { return b("BimPintar", "./bimpintar.js"); }
function g() { return b("BimDelimita", "./bimdelimita.js"); }
function h(za, Aa) { if (za == null || za === "") return Aa; var Ba = Number(za); return isFinite(Ba) ? Ba : Aa; }
function i(za) { return Array.isArray(za) ? za : []; }
function j(za) { return za == null ? "" : String(za); }
function k(za) { return Math.round(za * 1e4) / 1e4; }
function l(za, Aa) { return za.c0 + za.c1 * Aa; }
function m(za) { return za <= 12 ? 90000 : (za <= 30 ? 42000 : (za <= 80 ? 18000 : 9000)); }
var n = { tipo: "pele", esp: 0.003 };
function o(za) { if (!za.divFaces) return za; var Aa = {}, Ba; for (Ba in za) Aa[Ba] = za[Ba]; Aa.divFaces = null; return Aa; }
function p(za, Aa, Ba) {
var Ca = f(), Da = d(), Ea = e(), Fa = Ca.tipoDe(za), Ga, Ha, Ia;
if (Fa === "parede" && za.arco && Ea && Ea.modelo) return q(za, Aa, Ba);
if (Fa === "parede") {
Ha = Ca.desenhoRegiao(o(za), Aa, 0, Ba); if (!Ha || !Ha.poli) return null; Ga = Da.frameDe(za); Ia = Ca.alturaDaParede(za);
var Ja = Ha.poli[0][0], Ka = Ha.poli[1][0], La = Ha.poli.map(function (Ma) { return [Ma[0] === Ja ? Ja - 1 : (Ma[0] === Ka ? Ka + 1 : Ma[0]), Ma[1]]; });
return { poli: Ha.poli, larga: La, furos: Ha.furos.concat(J(za, Ga, Ha.w > 0 ? 1 : -1, Aa)), m: { u0: Ja, u1: Ka, L: Ga.L, y0: Ga.y0, H: Ia }, f: Ga, s: Ha.w > 0 ? 1 : -1 };
}
if (Fa === "laje" || Aa === "fundo-viga") return r(za, Aa, Ba);
if (Fa !== "pilar" && Fa !== "viga") return null;
Ha = Ca.desenhoRegiao(za, Aa, 0, null); if (!Ha || !Ha.poli) return null; Ga = Ha.frame;
return { poli: Ha.poli, larga: Ha.poli, furos: Ha.furos || [], m: { u0: Ha.poli[0][0], u1: Ha.poli[1][0], L: Ga.L, y0: Ga.y0, H: Ga.H }, f: Ga, s: Ha.w > 0 ? 1 : -1 };
}
function q(za, Aa, Ba) {
var Ca = e().modelo(za); if (!Ca || !Ca.ok) return null;
var Da = G(za, Aa), Ea = Ca.rho(Da * Ca.t / 2) / Ca.R, Fa = -Ca.L / 2 * Ea, Ga = Ca.L / 2 * Ea, Ha = i(Ba).map(function (Ja) {
if (Ja.nicho && Ja.nicho.face !== Aa) return null;
var Ka = Ca.y0 + h(Ja.y0, 0), La = Ca.y0 + h(Ja.y1, 0), Ma = h(Ja.x0, 0) * Ea, Na = h(Ja.x1, 0) * Ea;
return La - Ka > 1e-6 ? [[Ma, Ka], [Na, Ka], [Na, La], [Ma, La]] : null;
}).filter(Boolean), Ia = [[Fa, Ca.y0], [Ga, Ca.y0], [Ga, Ca.y1], [Fa, Ca.y1]];
return { poli: Ia, larga: Ia, furos: Ha, m: { u0: Fa, u1: Ga, L: Ca.L, y0: Ca.y0, H: Ca.y1 - Ca.y0, k: Ea }, s: Da, W: Ca, k: Ea };
}
function r(za, Aa, Ba) {
var Ca = d(), Da = Ca.frameDe(za), Ea = Aa === "topo", Fa;
if (za.contorno) { var Ga = e(); Fa = Ga && Ga.temArco && Ga.temArco(za.contorno) && Ga.pontosContorno ? Ga.pontosContorno(za.contorno).map(function (Ia) { return Array.isArray(Ia) ? Ia : [Ia.x, Ia.z]; }) : S(za.contorno); }
else Fa = [[-Da.L / 2, -Da.t / 2], [Da.L / 2, -Da.t / 2], [Da.L / 2, Da.t / 2], [-Da.L / 2, Da.t / 2]].map(function (Ia) { return Ca.aMundo(Da, Ia[0], Ia[1]); });
if (!Fa || Fa.length < 3) return null;
var Ha = R(Fa, i(za.furos).map(function (Ia) { return S(Ia.pts); }).concat(U(Fa, Da.y1, Ba && Ba.ralos)), Ea ? Da.y1 : Da.y0, Ea); if (!Ha) return null;
Ha.larga = Ha.poli; Ha.m = { plano: true, dx: Fa[0][0] - Ha.M.x, dy: Ea ? Ha.M.z - Fa[0][1] : Fa[0][1] - Ha.M.z, vira: Ea }; Ha.origem = Fa[0]; return Ha;
}
function s(za, Aa, Ba) {
var Ca = c(), Da = g(), Ea = f(), Fa = [], Ga = {}; if (!Ca || !Da || !Ea || !za || !za.revests) return Fa;
if (Ea.tipoDe(za) === "platibanda") return t(za);
Object.keys(za.revests).forEach(function (Ha) { var Ia = Ha.split("|"); if (Ea.faceOk(za, Ia[0])) (Ga[Ia[0]] = Ga[Ia[0]] || []).push({ k: Ia[1], p: za.revests[Ha] }); });
Object.keys(Ga).sort().forEach(function (Ha) {
var Ia = p(za, Ha, Ea.tipoDe(za) === "parede" ? Aa : Ba), Ja = []; if (!Ia) return;
Ga[Ha].sort(function (Ka, La) { return h(La.p.ordem, 0) - h(Ka.p.ordem, 0) || (Ka.k < La.k ? 1 : -1); }).forEach(function (Ka) {
var La = Da.limites(Ka.p, Ia.m).concat(Ja), Ma = Ca.regiao(Ia.poli, Ia.furos, La);
var Na = Ga[Ha].length > 1 ? Ca.regiao(Ia.larga, [], La) : null;
Fa.push({ face: Ha, camada: Ka.k, p: Ka.p, base: Ia, lims: La, R: Ma, area: Ma.area });
if (Na) Na.partes.forEach(function (Oa) { Ja.push({ s: -1, p: Oa.p }); });
});
});
return Fa;
}
function t(za) {
var Aa = g(), Ba = c(), Ca = [];
Object.keys(za.revests).forEach(function (Da) {
var Ea = Da.split("|"), Fa = za.revests[Da], Ga = V(za, Ea[0], N(Fa)).map(function (Ia) { var Ja = Ia.poli[1][0], Ka = Ia.poli[2][1]; Ia.lims = Aa.limites({ de: Fa.de, ate: Fa.ate }, { u0: 0, u1: Ja, L: Ja, y0: 0, H: Ka }).map(function (La) { return La; }); Ia.R = Ba.regiao(Ia.poli, [], Ia.lims); return Ia; }), Ha = 0;
Ga.forEach(function (Ia) { Ha += Ia.R.area; }); Ca.push({ face: Ea[0], camada: Ea[1], p: Fa, trechos: Ga, area: Ha });
});
return Ca;
}
function u(za, Aa, Ba, Ca) {
var Da = s(za, Ca).filter(function (Fa) { return Fa.face === Aa && Fa.R; }); if (!Da.length || !Ba || !Ba.poli) return null;
var Ea = []; Da.forEach(function (Fa) { Fa.R.partes.forEach(function (Ga) { Ea.push({ s: -1, p: Ga.p }); }); });
return v(c().regiao(Ba.poli, Ba.furos, Ea));
}
function v(za) {
var Aa = c()._g, Ba = [], Ca = [];
za.partes.forEach(function (Da) { Aa.recortar(Da.p, za).forEach(function (Ea) { var Fa = Ba.length / 2, Ga; Ea.forEach(function (Ha) { Ba.push(Ha[0], Ha[1]); }); for (Ga = 1; Ga + 1 < Ea.length; Ga++) Ca.push(Fa, Fa + Ga, Fa + Ga + 1); }); });
return { pos: Ba, idx: Ca };
}
function w(za) {
var Aa = c(), Ba = Aa.regiao(za.poli, za.furos, za.limites), Ca = {}, Da = [], Ea = 0, Fa = 2e3, Ga;
function Ha(Wa, Xa) {
var Ya = Math.round(Wa * Fa), Za = Math.round(Xa * Fa), _a, $a, ab; for (_a = -1; _a < 2; _a++) for ($a = -1; $a < 2; $a++) { ab = Ca[(Ya + _a) + "," + (Za + $a)]; if (ab && Math.abs(ab.p[0] - Wa) < 4e-4 && Math.abs(ab.p[1] - Xa) < 4e-4) return ab; }
return (Ca[Ya + "," + Za] = { p: [Wa, Xa], viz: [] });
}
Ba.linhas.forEach(function (Wa) { var Xa = Ha(Wa[0], Wa[1]), Ya = Ha(Wa[2], Wa[3]); if (Xa !== Ya) { Xa.viz.push(Ya); Ya.viz.push(Xa); } });
function Ia(Wa, Xa) { Wa.viz.splice(Wa.viz.indexOf(Xa), 1); Xa.viz.splice(Xa.viz.indexOf(Wa), 1); }
for (Ga in Ca) while (Ca[Ga].viz.length) {
var Ja = Ca[Ga], Ka = Ja, La = Ka.viz[0], Ma = [Ka.p], Na = 0; Ia(Ka, La);
while (La !== Ja && Na++ < 20000) {
Ma.push(La.p); if (!La.viz.length) break;
var Oa = La.p[0] - Ka.p[0], Pa = La.p[1] - Ka.p[1], Qa = null, Ra = Infinity;
La.viz.forEach(function (Wa) { var Xa = Wa.p[0] - La.p[0], Ya = Wa.p[1] - La.p[1], Za = Math.atan2(Oa * Ya - Pa * Xa, Oa * Xa + Pa * Ya); if (-Za < Ra) { Ra = -Za; Qa = Wa; } });
Ka = La; La = Qa; Ia(Ka, La);
}
if (La === Ja && Ma.length > 2) Da.push(A(Ma)); else Ea++;
}
Da = Da.filter(function (Wa) { return Wa.length > 2 && Math.abs(x(Wa)) > 1e-5; });
var Sa = [], Ta = []; Da.forEach(function (Wa) {
var Xa = 0, Ya = z(Wa); Da.forEach(function (Za) { if (Za !== Wa && y(Za, Ya)) Xa++; }); (Xa % 2 ? Ta : Sa).push(Wa);
});
var Ua = Sa.map(function (Wa) { return { p: x(Wa) < 0 ? Wa.slice().reverse() : Wa, furos: [] }; }), Va = 0;
Ta.forEach(function (Wa) { var Xa = z(Wa), Ya = null; Ua.forEach(function (Za) { if (y(Za.p, Xa) && (!Ya || Math.abs(x(Za.p)) < Math.abs(x(Ya.p)))) Ya = Za; }); if (Ya) Ya.furos.push(Wa); });
Ua.forEach(function (Wa) { Va += Math.abs(x(Wa.p)); Wa.furos.forEach(function (Xa) { Va -= Math.abs(x(Xa)); }); });
if (!Ea && Math.abs(Va - Ba.area) < Math.max(0.002, Ba.area * 0.002)) return Ua;
return Aa.pedacos(Ba).map(function (Wa) { return { p: Wa, furos: [] }; });
}
function x(za) { var Aa = 0, Ba = za.length, Ca, Da; for (Ca = 0; Ca < Ba; Ca++) { Da = za[(Ca + 1) % Ba]; Aa += za[Ca][0] * Da[1] - Da[0] * za[Ca][1]; } return Aa / 2; }
function y(za, Aa) { return g().dentroDe(za, Aa[0], Aa[1]); }
function z(za) {
var Aa = za.length, Ba = -1, Ca = null, Da, Ea, Fa, Ga; for (Da = 0; Da < Aa; Da++) { Ea = za[Da]; Fa = za[(Da + 1) % Aa]; Ga = Math.pow(Fa[0] - Ea[0], 2) + Math.pow(Fa[1] - Ea[1], 2); if (Ga > Ba) { Ba = Ga; Ca = [Ea, Fa]; } }
Ga = Math.sqrt(Ba) || 1; var Ha = (Ca[0][0] + Ca[1][0]) / 2, Ia = (Ca[0][1] + Ca[1][1]) / 2, Ja = -(Ca[1][1] - Ca[0][1]) / Ga * 1e-4, Ka = (Ca[1][0] - Ca[0][0]) / Ga * 1e-4; return y(za, [Ha + Ja, Ia + Ka]) ? [Ha + Ja, Ia + Ka] : [Ha - Ja, Ia - Ka];
}
function A(za) { var Aa = za.length; return za.filter(function (Ba, Ca) { var Da = za[(Ca + Aa - 1) % Aa], Ea = za[(Ca + 1) % Aa], Fa = Ba[0] - Da[0], Ga = Ba[1] - Da[1], Ha = Ea[0] - Ba[0], Ia = Ea[1] - Ba[1], Ja = Math.sqrt((Fa * Fa + Ga * Ga) * (Ha * Ha + Ia * Ia)) || 1; return Math.abs(Fa * Ia - Ga * Ha) / Ja > 1e-4 || Fa * Ha + Ga * Ia < 0; }); }
function B(za, Aa, Ba) {
if (!za.R || Aa == null || Ba == null || (Aa < -1e8 && Ba > 1e8)) return za.area;
var Ca = c()._g, Da = 0;
za.R.partes.forEach(function (Ea) {
if (Ea.bb[1] >= Ba || Ea.bb[3] <= Aa) return;
var Fa = Ca.corta(Ca.corta(Ea.p, 0, 1, Ba), 0, -1, -Aa); if (Fa.length < 3) return;
Ca.recortar(Fa, za.R).forEach(function (Ga) { Da += Math.abs(Ca.area(Ga)); });
});
return Da;
}
function C(za, Aa) { var Ba = e() && e().modelo ? e().modelo(za) : null; return Ba && Ba.ok && Ba.arco ? Ba.local([h(Aa.x, 0), h(Aa.z, 0)])[0] + Ba.L / 2 : null; }
function D(za, Aa) { var Ba = e() && e().modelo ? e().modelo(za) : null; return Ba && Ba.ok && Ba.arco ? Ba.local([h(Aa.x, 0), h(Aa.z, 0)])[1] : null; }
function E(za, Aa, Ba) {
var Ca = {}, Da = c(), Ea = f(); if (!Da || !Ea) return Ca;
i(za && za.caixas).forEach(function (Fa) {
if (!Fa || Fa.tipo !== "parede" || !Fa.revests) return;
var Ga = s(Fa, Aa && Aa[Fa.id] ? Aa[Fa.id].aceitos : null); if (Ba) Ba[Fa.id] = Ga;
Ga.forEach(function (Ha) {
if (!Da.valido(Ha.p.rev) || !(Ha.area > 1e-4)) return;
var Ia = Ca[Fa.id] || (Ca[Fa.id] = {}), Ja = Ia[Ha.face] || (Ia[Ha.face] = { ini: [], fim: [], tudo: [] }), Ka = Da.receita(Ha.p.rev).esp;
[["ini", Ha.base.m.u0], ["fim", Ha.base.m.u1]].forEach(function (La) { var Ma = F(Ha.R, La[1]); if (Ma) Ja[La[0]].push({ ya: Ma[0], yb: Ma[1], esp: Ka }); });
Ha.R.partes.forEach(function (La) { Ja.tudo.push({ u0: La.bb[0], u1: La.bb[2], ya: La.bb[1], yb: La.bb[3], esp: Ka }); });
});
});
return Ca;
}
function F(za, Aa) {
var Ba = Infinity, Ca = -Infinity;
za.partes.forEach(function (Da) { Da.p.forEach(function (Ea, Fa) { var Ga = Da.p[(Fa + 1) % Da.p.length]; if (Math.abs(Ea[0] - Aa) < 1e-4 && Math.abs(Ga[0] - Aa) < 1e-4) { Ba = Math.min(Ba, Ea[1], Ga[1]); Ca = Math.max(Ca, Ea[1], Ga[1]); } }); });
return Ca - Ba > 0.005 ? [Ba, Ca] : null;
}
function G(za, Aa) { return (Aa === "dentro") !== !!za.inverterFaces ? 1 : -1; }
function H(za, Aa) { return (Aa > 0) !== !!za.inverterFaces ? "dentro" : "fora"; }
function I(za, Aa, Ba, Ca, Da, Ea) {
var Fa = d(), Ga = za.uniao || {}, Ha = Ca ? Ga.faceFim : Ga.faceIni, Ia = Ca ? Ga.fim : Ga.ini, Ja = Ba * Aa.t / 2, Ka = [];
if (Ha) {
var La = l(Ha, Ja), Ma = Fa.aMundo(Aa, La, Ja), Na = (Ca ? 1 : -1) * Ha.c1 * Ba, Oa = false;
i(Ga.juntas).forEach(function (Qa) {
var Ra = Ea.porId[Qa.com]; if (!Ra || Oa || !Ea.viz[Qa.com]) return;
var Sa = Fa.frameDe(Ra), Ta = Ra.uniao || {}, Ua = j(za.id) < j(Qa.com);
[1, -1].forEach(function (Va) {
var Wa = Ea.viz[Qa.com][H(Ra, Va)]; if (!Wa) return;
[Ta.faceIni, Ta.faceFim].forEach(function (Xa, Ya) {
if (!Xa || Oa) return;
var Za = Fa.aMundo(Sa, l(Xa, Va * Sa.t / 2), Va * Sa.t / 2); if (Math.abs(Za[0] - Ma[0]) + Math.abs(Za[1] - Ma[1]) > 0.02) return;
var _a = Ya ? Wa.fim : Wa.ini; if (!_a.length) return; Oa = true;
_a.forEach(function ($a) {
var ab = Math.abs(Math.abs(Na) - 1) < 0.12 ? (Na > 0 ? (Ua ? $a.esp : 0) : (Ua ? 0 : -$a.esp)) : Na * Da;
if (ab) Ka.push({ ya: $a.ya, yb: $a.yb, d: ab });
});
});
});
});
return Ka;
}
if (Ia) {
var Pa = Fa.aMundo(Aa, l(Ia, 0), 0);
i(Ga.juntas).forEach(function (Qa) {
var Ra = Ea.porId[Qa.com]; if (!Ra || Ka.length || !Ea.viz[Qa.com]) return;
var Sa = Fa.frameDe(Ra), Ta = Fa.aLocal(Sa, Pa[0], Pa[1]); if (Math.abs(Math.abs(Ta[1]) - Sa.t / 2) > 0.02) return;
var Ua = Ea.viz[Qa.com][H(Ra, Ta[1] < 0 ? -1 : 1)]; if (!Ua) return;
Ua.tudo.forEach(function (Va) { if (Ta[0] > Va.u0 - 0.05 && Ta[0] < Va.u1 + 0.05) Ka.push({ ya: Va.ya, yb: Va.yb, d: -Va.esp }); });
});
}
return Ka;
}
function J(za, Aa, Ba, Ca) {
var Da = za.uniao || {}, Ea = Ba * Aa.t / 2, Fa = [];
function Ga(Ha, Ia, Ja, Ka) { if (Ia - Ha > 1e-4 && Ka - Ja > 1e-4) Fa.push([[Ha, Ja], [Ia, Ja], [Ia, Ka], [Ha, Ka]]); }
i(Da.abut).forEach(function (Ha) { if ((Ha.lado > 0 ? 1 : -1) === Ba) Ga(Ha.u0, Ha.u1, h(Ha.base, Aa.y0) - 0.01, h(Ha.topo, Aa.y1) + 0.01); });
i(Da.cruz).forEach(function (Ha) { Ga(l(Ha.a, Ea), l(Ha.b, Ea), Aa.y0 - 0.01, Aa.y1 + 5); });
i(za.cortesFace).forEach(function (Ha) { i(Ha.trechos).forEach(function (Ia) { if (Ia.face === Ca) Ga(Ia.u0, Ia.u1, h(Ia.base, Aa.y0) - 0.01, h(Ia.topo, Aa.y1) + 0.01); }); });
return Fa;
}
function K(za, Aa) { return Aa > 0 ? za : za.map(function (Ba) { return Ba.map(function (Ca) { return [-Ca[0], Ca[1]]; }).reverse(); }); }
function L(za, Aa) { return za.map(function (Ba) { return Ba.map(function (Ca) { return [k(Ca[0]), k(Ca[1] - Aa)]; }); }); }
function M(za, Aa, Ba) {
var Ca = Aa.base, Da = N(Aa.p), Ea = Ca.poli.map(function (Ha) { return Ha.slice(); }), Fa = Ca.furos.slice(), Ga = [0, 0];
[Ca.m.u0, Ca.m.u1].forEach(function (Ha, Ia) {
var Ja = F(Aa.R, Ha), Ka = Ia ? 1 : -1; if (!Ja) return;
var La = I(za, Ca.f, Ca.s, Ia, Da, Ba).map(function (Pa) { return { ya: Math.max(Pa.ya, Ja[0]), yb: Math.min(Pa.yb, Ja[1]), d: Pa.d }; }).filter(function (Pa) { return Pa.yb - Pa.ya > 0.02; }); if (!La.length) return;
function Ma(Pa, Qa, Ra, Sa) { Fa.push([[Math.min(Pa, Qa), Ra], [Math.max(Pa, Qa), Ra], [Math.max(Pa, Qa), Sa], [Math.min(Pa, Qa), Sa]]); }
var Na = 0; La.forEach(function (Pa) { Na = Math.max(Na, Pa.d); if (Pa.d < 0) Ma(Ha + Ka * 1, Ha + Ka * Pa.d, Pa.ya <= Ja[0] + 0.02 ? Pa.ya - 5 : Pa.ya, Pa.yb >= Ja[1] - 0.02 ? Pa.yb + 5 : Pa.yb); });
if (!(Na > 0)) return;
Ga[Ia] = Na; var Oa = Ja[0] - 5; La.filter(function (Pa) { return Pa.d > 0; }).sort(function (Pa, Qa) { return Pa.ya - Qa.ya; }).forEach(function (Pa) { var Qa = Pa.ya <= Ja[0] + 0.02 ? Ja[0] - 5 : Pa.ya; if (Qa - Oa > 1e-6) Ma(Ha, Ha + Ka * (Na + 1), Oa, Qa); Oa = Math.max(Oa, Pa.yb >= Ja[1] - 0.02 ? Ja[1] + 50 : Pa.yb); });
if (Oa < Ja[1] + 40) Ma(Ha, Ha + Ka * (Na + 1), Oa, Ja[1] + 50);
});
Ea.forEach(function (Ha) { if (Math.abs(Ha[0] - Ca.m.u0) < 1e-9) Ha[0] = Ca.m.u0 - Ga[0]; else if (Math.abs(Ha[0] - Ca.m.u1) < 1e-9) Ha[0] = Ca.m.u1 + Ga[1]; });
return O(Ea, Fa, Aa.lims, Ca.f, Ca.s);
}
function N(za) { return c().valido(za.rev) ? c().receita(za.rev).esp : n.esp; }
function O(za, Aa, Ba, Ca, Da) {
return { poli: L(K([za], Da), Ca.y0)[0], furos: L(K(Aa, Da), Ca.y0), limites: P(Ba, Da, Ca.y0),
M: { x: Ca.cx + Da * Ca.t / 2 * Ca.si, y: Ca.y0, z: Ca.cz + Da * Ca.t / 2 * Ca.co, ry: Math.atan2(Ca.si, Ca.co) + (Da < 0 ? Math.PI : 0), rx: 0 } };
}
function P(za, Aa, Ba) { return i(za).map(function (Ca) { return { s: Ca.s, p: L(K([Ca.p], Aa), Ba)[0] }; }); }
function Q(za) {
var Aa = za.base, Ba = Aa.W, Ca = Aa.s;
return { poli: L(K([Aa.poli], Ca), Ba.y0)[0], furos: L(K(Aa.furos, Ca), Ba.y0), limites: P(za.lims, Ca, Ba.y0),
M: { x: 0, y: Ba.y0, z: 0, ry: 0, rx: 0 }, arco: { cx: Ba.C[0], cz: Ba.C[1], R: Ba.R, sg: Ba.sg, tm: Ba.tm, s: Ca, k: Aa.k, t: Ba.t } };
}
function R(za, Aa, Ba, Ca) {
if (!za || za.length < 3) return null;
var Da = Infinity, Ea = Infinity; za.forEach(function (Ga) { Da = Math.min(Da, Ga[0]); Ea = Math.min(Ea, Ga[1]); });
function Fa(Ga) { return Ga.map(function (Ha) { return [k(Ha[0] - Da), k(Ca ? Ea - Ha[1] : Ha[1] - Ea)]; }); }
return { poli: Fa(za), furos: i(Aa).filter(function (Ga) { return Ga && Ga.length > 2; }).map(Fa), deitado: true, M: { x: Da, y: Ba, z: Ea, ry: 0, rx: Ca ? -Math.PI / 2 : Math.PI / 2 } };
}
function S(za) { return i(za).map(function (Aa) { return [h(Aa.x, 0), h(Aa.z, 0)]; }); }
function T(za, Aa, Ba) { var Ca = false, Da, Ea; for (Da = 0, Ea = za.length - 1; Da < za.length; Ea = Da++) if (((za[Da][1] > Ba) !== (za[Ea][1] > Ba)) && (Aa < (za[Ea][0] - za[Da][0]) * (Ba - za[Da][1]) / (za[Ea][1] - za[Da][1]) + za[Da][0])) Ca = !Ca; return Ca; }
function U(za, Aa, Ba) {
var Ca = {}, Da = [];
i(Ba).forEach(function (Ea) { if (!Ea || Ca[Ea.ralo] || Math.abs(h(Ea.y, 0) - Aa) > 0.5 || !Ea.pts || Ea.pts.length < 3 || !T(za, h(Ea.x, 0), h(Ea.z, 0))) return; Ca[Ea.ralo] = 1; Da.push(S(Ea.pts)); });
return Da;
}
function V(za, Aa, Ba) {
var Ca = Aa === "dentro", Da = [], Ea = [];
i(za.segs).forEach(function (Ga) {
var Ha = Ga.quad; if (!Ha || Ha.length < 4) return;
var Ia = Ca ? Ha[0] : Ha[3], Ja = Ca ? Ha[1] : Ha[2], Ka = Ja.x - Ia.x, La = Ja.z - Ia.z, Ma = Math.sqrt(Ka * Ka + La * La), Na = h(za.topo, 0) - h(za.base, 0); if (!(Ma > 0.02) || !(Na > 0.02)) return;
Ka /= Ma; La /= Ma;
var Oa = La, Pa = -Ka, Qa = Ha[3].x + Ha[2].x - Ha[0].x - Ha[1].x, Ra = Ha[3].z + Ha[2].z - Ha[0].z - Ha[1].z; if ((Oa * Qa + Pa * Ra < 0) !== Ca) { Oa = -Oa; Pa = -Pa; }
Da.push({ a: Ia, b: Ja, c: Ma, H: Na, d: [Ka, La], n: [Oa, Pa], ext: [0, 0] });
});
function Fa(Ga, Ha) { return Math.abs(Ga.x - Ha.x) + Math.abs(Ga.z - Ha.z) < 0.02; }
if (Ba > 0) Da.forEach(function (Ga, Ha) {
Da.forEach(function (Ia, Ja) {
if (Ja === Ha || !Fa(Ga.b, Ia.a)) return;
var Ka = Ga.d[0] * Ia.n[0] + Ga.d[1] * Ia.n[1], La = Ga.n[0] * Ia.n[0] + Ga.n[1] * Ia.n[1]; if (Math.abs(Ka) < 0.05) return;
if (Math.abs(La) < 0.12) { if (Ka > 0) Ga.ext[1] = Ba; else Ia.ext[0] = -Ba; return; }
var Ma = Math.max(-0.2, Math.min(0.2, Ba * (1 - La) / Ka)); Ga.ext[1] = Ma; Ia.ext[0] = Ma;
});
});
Da.forEach(function (Ga) {
var Ha = Ga.d[0] * Ga.n[1] - Ga.d[1] * Ga.n[0] < 0, Ia = Ha ? Ga.b : Ga.a, Ja = Ha ? Ga.ext[1] : Ga.ext[0], Ka = Ha ? Ga.ext[0] : Ga.ext[1];
function La(Ma, Na) { return [[k(Ma), 0], [k(Na), 0], [k(Na), k(Ga.H)], [k(Ma), k(Ga.H)]]; }
Ea.push({ poli: La(0, Ga.c), poliV: La(-Ja, Ga.c + Ka), furos: [], M: { x: Ia.x, y: h(za.base, 0), z: Ia.z, ry: Math.atan2(Ga.n[0], Ga.n[1]), rx: 0 } });
});
return Ea;
}
function W(za) { return i(za && za.partesPiso).filter(function (Aa) { return Aa && Aa.id && j(Aa.material); }); }
function X(za) { return za ? g().limites({ forma: za }, { plano: true, dx: 0, dy: 0 }) : []; }
function Y(za) { var Aa = null; if (za && za.rev) { try { Aa = typeof za.rev === "string" ? JSON.parse(za.rev) : za.rev; } catch (Ba) { Aa = null; } } return Aa && c().valido(Aa) ? Aa : null; }
function Z(za, Aa) {
var Ba = c(), Ca = [], Da = [], Ea = W(za), Fa;
for (Fa = Ea.length - 1; Fa >= 0; Fa--) {
var Ga = X(Ea[Fa].forma).concat(Ca), Ha = Ba.regiao(Aa.poli, [], Ga);
Da.unshift({ p: Ea[Fa], lims: Ga, area: Ba.regiao(Aa.poli, Aa.furos, Ga).area });
Ha.partes.forEach(function (Ia) { Ca.push({ s: -1, p: Ia.p }); });
}
return { partes: Da, resto: Ca, areaResto: Ba.regiao(Aa.poli, Aa.furos, Ca).area };
}
function _(za) {
var Aa = W(za).length ? ea(za, "acabPiso", []) : null; if (!Aa) return null;
var Ba = Z(za, Aa);
return { total: c().regiao(Aa.poli, Aa.furos, []).area, resto: Ba.areaResto, partes: Ba.partes.map(function (Ca) { return { id: j(Ca.p.id), material: j(Ca.p.material), codigo: j(Ca.p.codigo), area: Ca.area }; }) };
}
function $(za, Aa, Ba) {
var Ca = W(za), Da = Ca.length ? ea(za, "acabPiso", []) : null, Ea = g(), Fa; if (!Da) return "";
var Ga = Aa - Da.M.x, Ha = Da.M.z - Ba;
for (Fa = Ca.length - 1; Fa >= 0; Fa--) {
var Ia = Ca[Fa].forma ? Ea.ler(Ca[Fa].forma) || [] : [], Ja = !Ia.length || Ia[0].s < 0;
Ia.forEach(function (Ka) { if (Ea.dentroDe(Ea.contorno(Ka), Ga, Ha)) Ja = Ka.s > 0; });
if (Ja) return j(Ca[Fa].id);
}
return "";
}
function aa(za, Aa) {
var Ba = W(za).length ? ea(za, "acabPiso", Aa) : null; if (!Ba) return null;
var Ca = c(), Da = Ca._g, Ea = Ca.regiao(Ba.poli, Ba.furos, Z(za, Ba).resto), Fa = [];
Ea.partes.forEach(function (Ga) { Da.recortar(Ga.p, Ea).forEach(function (Ha) { if (Ha.length > 2) Fa.push(Ha.map(function (Ia) { return { x: Ba.M.x + Ia[0], z: Ba.M.z - Ia[1] }; })); }); });
return Fa;
}
function ba(za, Aa, Ba) {
var Ca = c(), Da = f(), Ea = d(), Fa = []; if (!Ca || !Da || !Ea || !za) return Fa;
Ba = Ba || {};
var Ga = { porId: {}, viz: null }, Ha = {};
function Ia(Ja, Ka, La) {
if (!Ja) return;
if (!Ja.limites) Ja.limites = [];
Ja.id = Ka.id; Ja.peca = Ka.peca; Ja.face = Ka.face; Ja.camada = Ka.camada || ""; Ja.material = Ka.material; Ja.liso = !Ca.valido(Ka.rev); Ja.rev = Ja.liso ? n : Ka.rev; Ja.n = La || 0;
if (Ka.ambiente) Ja.ambiente = Ka.ambiente;
Ja.semente = Ca.semDe(j(Ka.id) + "|" + Ka.face + "|" + Ja.camada + "|" + Ja.n);
Fa.push(Ja);
}
i(za.caixas).forEach(function (Ja) { if (Ja && Ja.id != null) Ga.porId[Ja.id] = Ja; });
i(za.caixas).forEach(function (Ja) {
if (!Ja || !Ja.revests) return;
if (Ja.tipo === "parede" && !Ga.viz) Ga.viz = E(za, Aa, Ha);
(Ha[Ja.id] || s(Ja, Aa && Aa[Ja.id] ? Aa[Ja.id].aceitos : null, Ba)).forEach(function (Ka) {
if (!(Ka.area > 1e-4)) return;
var La = { id: Ja.id, peca: Ja.tipo, face: Ka.face, camada: Ka.camada, material: j(Ka.p.material), rev: Ka.p.rev };
if (Ka.base.arco || Ka.base.W) Ia(Q(Ka), La);
else if (Ka.base.deitado) Ia({ poli: Ka.base.poli, furos: Ka.base.furos, limites: Ka.lims, deitado: true, M: Ka.base.M }, La);
else Ia(Ja.tipo === "parede" ? M(Ja, Ka, Ga) : O(Ka.base.poli, Ka.base.furos, Ka.lims, Ka.base.f, Ka.base.s), La);
});
});
i(za.platibandas).forEach(function (Ja) {
if (!Ja || !Ja.ok || !Ja.revests) return;
s(Ja).forEach(function (Ka) { Ka.trechos.forEach(function (La, Ma) { if (La.R.area > 1e-4) Ia({ poli: La.poliV, furos: [], limites: La.lims, M: La.M }, { id: Ja.id, peca: "platibanda", face: Ka.face, camada: Ka.camada, material: j(Ka.p.material), rev: Ka.p.rev }, Ma); }); });
});
i(za.ambientes).forEach(function (Ja) {
var Ka = W(Ja).length ? ea(Ja, "acabPiso", Ba.ralos) : null, La = Ka ? Z(Ja, Ka) : null;
["acabPiso", "acabForro"].forEach(function (Ma) {
var Na = da(Ja, Ma); if (!Na) return;
var Oa = ea(Ja, Ma, Ba.ralos);
if (Oa && La && Ma === "acabPiso") { if (!(La.areaResto > 1e-4)) return; Oa.limites = La.resto; }
Ia(Oa, { id: Ja.id, peca: "ambiente", ambiente: Ja.id, face: Ma === "acabPiso" ? "topo" : "fundo", material: Na.item.nome, rev: Na.rev });
});
if (La) La.partes.forEach(function (Ma) {
if (!(Ma.area > 1e-4)) return;
var Na = ea(Ja, "acabPiso", Ba.ralos); Na.limites = Ma.lims; Na.parte = true;
Ia(Na, { id: Ja.id, peca: "ambiente", ambiente: Ja.id, face: "topo", camada: j(Ma.p.id), material: j(Ma.p.material), rev: Y(Ma.p) });
});
});
return Fa;
}
var ca = { acabPiso: "revPiso", acabForro: "revForro" };
function da(za, Aa) {
var Ba = c(), Ca = Ba && za ? Ba.porNome(za[Aa]) : null, Da = null, Ea = za && za.params ? za.params[ca[Aa]] : null; if (!Ca || !Ea) return null;
try { Da = typeof Ea === "string" ? JSON.parse(Ea) : Ea; } catch (Fa) { Da = null; }
return Ba.valido(Da) && Da.item === Ca.id ? { item: Ca, rev: Da } : null;
}
function ea(za, Aa, Ba) {
var Ca = za && za.calc, Da = Aa === "acabPiso", Ea; if (!Ca || !Ca.contorno || Ca.contorno.length < 3) return null;
Ea = Da ? h(Ca.base, 0) : h(Ca.topo, NaN); if (!isFinite(Ea)) return null;
var Fa = S(Ca.contorno); return R(Fa, i(Ca.furos).map(S).concat(Da ? U(Fa, Ea, Ba) : []), Ea, Da);
}
function fa(za, Aa) { return JSON.stringify([za.poli, za.furos, i(za.limites).map(function (Ba) { return [Ba.s, Ba.p.map(function (Ca) { return [k(Ca[0]), k(Ca[1])]; })]; }), za.rev, za.semente, za.deitado ? 1 : 0, za.arco ? [za.arco.R, za.arco.sg, za.arco.s, za.arco.t, za.arco.tm, za.arco.cx, za.arco.cz] : 0, Aa && Aa.teto || 0]); }
function ga(za) {
if (za.liso || za.arco) return null;
var Aa = c()._g, Ba = c().regiao(za.poli, za.furos, za.limites), Ca = []; Ba.partes.forEach(function (Ha) { Aa.recortar(Ha.p, Ba).forEach(function (Ia) { if (Ia.length > 2) Ca.push(Ia); }); });
if (!Ca.length) return null;
var Da = Math.cos(za.M.ry || 0), Ea = Math.sin(za.M.ry || 0), Fa = Math.cos(za.M.rx || 0), Ga = Math.sin(za.M.rx || 0);
return { conv: Ca, bb: Ca.map(ha), x: za.M.x, y: za.M.y, z: za.M.z, cy: Da, sy: Ea, cx: Fa, sx: Ga };
}
function ha(za) { var Aa = [Infinity, Infinity, -Infinity, -Infinity]; za.forEach(function (Ba) { Aa[0] = Math.min(Aa[0], Ba[0]); Aa[1] = Math.min(Aa[1], Ba[1]); Aa[2] = Math.max(Aa[2], Ba[0]); Aa[3] = Math.max(Aa[3], Ba[1]); }); return Aa; }
function ia(za, Aa, Ba, Ca) {
var Da = Aa - za.x, Ea = Ba - za.y, Fa = Ca - za.z, Ga = za.cy * Da - za.sy * Fa, Ha = za.sy * Da + za.cy * Fa;
return [Ga, za.cx * Ea + za.sx * Ha, -za.sx * Ea + za.cx * Ha];
}
function ja(za, Aa, Ba) {
var Ca = [], Da = Math.min(Aa[0], Ba[0]), Ea = Math.max(Aa[0], Ba[0]), Fa = Math.min(Aa[1], Ba[1]), Ga = Math.max(Aa[1], Ba[1]);
za.conv.forEach(function (Ha, Ia) {
var Ja = za.bb[Ia]; if (Ja[0] > Ea || Ja[2] < Da || Ja[1] > Ga || Ja[3] < Fa) return;
var Ka = c()._g.area(Ha) >= 0 ? 1 : -1, La = 0, Ma = 1, Na;
for (Na = 0; Na < Ha.length && La <= Ma; Na++) {
var Oa = Ha[Na], Pa = Ha[(Na + 1) % Ha.length], Qa = -(Pa[1] - Oa[1]) * Ka, Ra = (Pa[0] - Oa[0]) * Ka, Sa = Math.sqrt(Qa * Qa + Ra * Ra); if (Sa < 1e-9) continue;
var Ta = ((Aa[0] - Oa[0]) * Qa + (Aa[1] - Oa[1]) * Ra) / Sa + 1e-5, Ua = ((Ba[0] - Oa[0]) * Qa + (Ba[1] - Oa[1]) * Ra) / Sa + 1e-5;
if (Ta < 0 && Ua < 0) { La = 1; Ma = 0; } else if (Ta < 0) La = Math.max(La, Ta / (Ta - Ua)); else if (Ua < 0) Ma = Math.min(Ma, Ta / (Ta - Ua));
}
if (Ma - La > 1e-9) Ca.push([La, Ma]);
});
return ka(Ca);
}
function ka(za) { za.sort(function (Ba, Ca) { return Ba[0] - Ca[0]; }); var Aa = []; za.forEach(function (Ba) { var Ca = Aa[Aa.length - 1]; if (Ca && Ba[0] <= Ca[1] + 1e-6) Ca[1] = Math.max(Ca[1], Ba[1]); else Aa.push(Ba.slice()); }); return Aa; }
function la(za, Aa) { var Ba = []; za.forEach(function (Ca) { Aa.forEach(function (Da) { var Ea = Math.max(Ca[0], Da[0]), Fa = Math.min(Ca[1], Da[1]); if (Fa - Ea > 1e-9) Ba.push([Ea, Fa]); }); }); return Ba; }
function ma(za, Aa, Ba) {
var Ca = [], Da = false, Ea, Fa;
for (Ea = 0; Ea + 5 < za.length; Ea += 6) {
var Ga = [0, 3].map(function (Qa) { var Ra = za[Ea + Qa], Sa = za[Ea + Qa + 1], Ta = za[Ea + Qa + 2]; return [Aa[0] * Ra + Aa[4] * Sa + Aa[8] * Ta + Aa[12], Aa[1] * Ra + Aa[5] * Sa + Aa[9] * Ta + Aa[13], Aa[2] * Ra + Aa[6] * Sa + Aa[10] * Ta + Aa[14]]; }), Ha = [];
for (Fa = 0; Fa < Ba.length; Fa++) {
var Ia = ia(Ba[Fa], Ga[0][0], Ga[0][1], Ga[0][2]), Ja = ia(Ba[Fa], Ga[1][0], Ga[1][1], Ga[1][2]); if (Math.abs(Ia[2]) > 0.0045 || Math.abs(Ja[2]) > 0.0045) continue;
var Ka = Ja[0] - Ia[0], La = Ja[1] - Ia[1], Ma = Math.sqrt(Ka * Ka + La * La); if (Ma < 1e-6) continue;
var Na = -La / Ma * 0.0012, Oa = Ka / Ma * 0.0012;
Ha = Ha.concat(la(ja(Ba[Fa], [Ia[0] + Na, Ia[1] + Oa], [Ja[0] + Na, Ja[1] + Oa]), ja(Ba[Fa], [Ia[0] - Na, Ia[1] - Oa], [Ja[0] - Na, Ja[1] - Oa])));
}
if (!Ha.length) { Ca.push(za[Ea], za[Ea + 1], za[Ea + 2], za[Ea + 3], za[Ea + 4], za[Ea + 5]); continue; }
Da = true; var Pa = 0; ka(Ha).concat([[1, 1]]).forEach(function (Qa) { if (Qa[0] - Pa > 1e-5) [Pa, Qa[0]].forEach(function (Ra) { for (Fa = 0; Fa < 3; Fa++) Ca.push(za[Ea + Fa] + (za[Ea + 3 + Fa] - za[Ea + Fa]) * Ra); }); Pa = Math.max(Pa, Qa[1]); });
}
return Da ? wa(Ca) : za;
}
function na(za, Aa) {
var Ba = za.pos.slice(), Ca = za.nor.slice(), Da = za.uv.slice(), Ea = za.cor.slice(), Fa = [], Ga = {}, Ha = [], Ia;
function Ja(Ra, Sa) {
var Ta = Ra < Sa ? Ra + "_" + Sa : Sa + "_" + Ra; if (Ga[Ta] != null) return Ga[Ta];
var Ua = Ba.length / 3, Va; for (Va = 0; Va < 3; Va++) { Ba.push((Ba[Ra * 3 + Va] + Ba[Sa * 3 + Va]) / 2); Ca.push((Ca[Ra * 3 + Va] + Ca[Sa * 3 + Va]) / 2); Ea.push((Ea[Ra * 3 + Va] + Ea[Sa * 3 + Va]) / 2); }
Da.push((Da[Ra * 2] + Da[Sa * 2]) / 2, (Da[Ra * 2 + 1] + Da[Sa * 2 + 1]) / 2); return (Ga[Ta] = Ua);
}
for (Ia = 0; Ia < za.idx.length; Ia += 3) Ha.push([za.idx[Ia], za.idx[Ia + 1], za.idx[Ia + 2]]);
while (Ha.length && Fa.length < 1200000) {
var Ka = Ha.pop(), La = [Math.abs(Ba[Ka[0] * 3] - Ba[Ka[1] * 3]), Math.abs(Ba[Ka[1] * 3] - Ba[Ka[2] * 3]), Math.abs(Ba[Ka[2] * 3] - Ba[Ka[0] * 3])], Ma = La[0] >= La[1] ? (La[0] >= La[2] ? 0 : 2) : (La[1] >= La[2] ? 1 : 2);
if (La[Ma] <= Aa) { Fa.push(Ka[0], Ka[1], Ka[2]); continue; }
var Na = Ka[Ma], Oa = Ka[(Ma + 1) % 3], Pa = Ka[(Ma + 2) % 3], Qa = Ja(Na, Oa); Ha.push([Na, Qa, Pa], [Qa, Oa, Pa]);
}
return { pos: Ba, nor: Ca, uv: Da, cor: Ea, idx: Fa };
}
function oa(za, Aa, Ba, Ca) {
var Da = Aa / (za.s * za.k), Ea = za.s * (za.t / 2 + Ca), Fa = za.tm + za.sg * Da / za.R, Ga = za.R - za.sg * Ea, Ha = Math.cos(Fa), Ia = Math.sin(Fa);
return { p: [za.cx + Ga * Ha, Ba, za.cz + Ga * Ia], n: [-za.sg * za.s * Ha, -za.sg * za.s * Ia], t: za.sg > 0 ? [-Ia * za.s, Ha * za.s] : [Ia * za.s, -Ha * za.s] };
}
function pa(za, Aa) {
var Ba = na(za, Math.max(0.08, Math.min(0.3, 2 * Math.sqrt(2 * Aa.R * 0.002)))), Ca = Ba.pos.length / 3, Da, Ea = [];
for (Da = 0; Da < Ca; Da++) {
var Fa = Da * 3, Ga = oa(Aa, Ba.pos[Fa], Ba.pos[Fa + 1], Ba.pos[Fa + 2]), Ha = Ba.nor[Fa], Ia = Ba.nor[Fa + 2]; Ea.push(Ba.pos[Fa + 2]);
Ba.pos[Fa] = Ga.p[0]; Ba.pos[Fa + 1] = Ga.p[1]; Ba.pos[Fa + 2] = Ga.p[2];
Ba.nor[Fa] = Ha * Ga.t[0] + Ia * Ga.n[0]; Ba.nor[Fa + 2] = Ha * Ga.t[1] + Ia * Ga.n[1];
}
Ba.w = Ea; return Ba;
}
function qa(za, Aa) {
var Ba = za.length; if (Ba < 7) return za;
var Ca = 0, Da = 0, Ea = -1, Fa; for (Fa = 1; Fa < Ba; Fa++) { var Ga = Math.pow(za[Fa][0] - za[0][0], 2) + Math.pow(za[Fa][1] - za[0][1], 2); if (Ga > Ea) { Ea = Ga; Da = Fa; } }
function Ha(Ja, Ka, La) {
var Ma = za[Ja % Ba], Na = za[Ka % Ba], Oa = Na[0] - Ma[0], Pa = Na[1] - Ma[1], Qa = Math.sqrt(Oa * Oa + Pa * Pa) || 1e-9, Ra = 0, Sa = -1, Ta;
for (Ta = Ja + 1; Ta < Ka; Ta++) { var Ua = za[Ta % Ba], Va = Math.abs((Ua[0] - Ma[0]) * Pa - (Ua[1] - Ma[1]) * Oa) / Qa; if (Va > Ra) { Ra = Va; Sa = Ta; } }
if (Ra > Aa && Sa > 0) { Ha(Ja, Sa, La); La.push(za[Sa % Ba]); Ha(Sa, Ka, La); }
}
var Ia = [za[Ca]]; Ha(Ca, Da, Ia); Ia.push(za[Da]); Ha(Da, Ca + Ba, Ia);
return Ia.length > 2 ? Ia : za;
}
function ra(za, Aa, Ba) { za.forEach(function (Ca, Da) { if (za.tp && za.tp[Da] === 2) return; var Ea = za[(Da + 1) % za.length]; Ba.push(Ca[0], Ca[1], Aa, Ea[0], Ea[1], Aa); }); }
function sa(za, Aa, Ba, Ca) { ra(za, Ba, Ca); za.forEach(function (Da) { Ca.push(Da[0], Da[1], Aa, Da[0], Da[1], Ba); }); }
var ta = 24000;
function ua(za) {
var Aa = 0, Ba = 0; za.forEach(function (Ca) { Aa += Ca.length; });
if (Aa <= ta && za.length < 60) return za;
[0.004, 0.009, 0.018].some(function (Ca) { Ba = Ca; Aa = 0; za = za.map(function (Da) { var Ea = Da.tp ? Da : qa(Da, Ca); Aa += Ea.length; return Ea; }); return Aa <= ta; });
return za;
}
function va(za, Aa) {
var Ba = c(), Ca = Ba._g, Da = za.regiao, Ea = za.esp, Fa = Math.max(0.05, Math.min(0.16, Math.max(Da.u1 - Da.u0, Da.y1 - Da.y0) / 60)), Ga = Math.max(1, Math.round((Da.u1 - Da.u0) / Fa)), Ha = Math.max(1, Math.round((Da.y1 - Da.y0) / Fa)), Ia = new Ca.Malha(), Ja, Ka;
var La = (Da.u1 - Da.u0) / Ga, Ma = (Da.y1 - Da.y0) / Ha, Na = [1, 1, 1], Oa = function () { return [0, 0]; };
function Pa(Qa, Ra) { return Ea * (0.72 + 0.3 * Ca.ruido(Aa, Qa / (Fa * 2.2), Ra / (Fa * 2.2))); }
for (Ja = 0; Ja < Ga; Ja++) for (Ka = 0; Ka < Ha; Ka++) {
Ca.recortar([[Da.u0 + Ja * La, Da.y0 + Ka * Ma], [Da.u0 + (Ja + 1) * La, Da.y0 + Ka * Ma], [Da.u0 + (Ja + 1) * La, Da.y0 + (Ka + 1) * Ma], [Da.u0 + Ja * La, Da.y0 + (Ka + 1) * Ma]], Da).forEach(function (Qa) {
Ca.face(Ia, Qa, Pa, 0, 0, Na, Oa, 1);
Qa.forEach(function (Ra, Sa) { var Ta = Qa[(Sa + 1) % Qa.length]; if (Ca.naBorda(Da, Ra, Ta)) Ca.lateral(Ia, Ra, Ta, Pa(Ra[0], Ra[1]), Pa(Ta[0], Ta[1]), 0, Na, Oa, 1, 1); });
});
}
return { pos: Ia.p, idx: Ia.i };
}
function wa(za) { return new Float32Array(za); }
function xa(za, Aa) {
var Ba = c(), Ca = Ba && Ba.gerar({ poli: za.poli, furos: za.furos, limites: za.limites }, za.rev, { semente: za.semente, deitado: !!za.deitado, teto: Aa && Aa.teto }); if (!Ca) return null;
var Da = Ca.rev.tipo, Ea = Ca.malhas.some(function (Pa) { return Pa.papel === "folha"; }), Fa = Ca.esp, Ga = { malhas: [], tri: 0, pecas: Ca.pecas, esp: Fa, area: Ca.area, tipo: Da };
Ca.malhas.forEach(function (Pa) {
var Qa = za.arco ? pa(Pa, za.arco) : Pa, Ra = Qa.pos.length / 3;
Ga.malhas.push({ papel: Pa.papel, slug: Pa.slug, rug: Pa.rug, met: Pa.met, ns: Pa.ns, dupla: Pa.dupla, pos: wa(Qa.pos), nor: wa(Qa.nor), uv: wa(Qa.uv), cor: wa(Qa.cor), idx: Ra > 65535 ? new Uint32Array(Qa.idx) : new Uint16Array(Qa.idx), w: Qa.w ? wa(Qa.w) : null });
Ga.tri += Qa.idx.length / 3;
});
var Ha = [], Ia = [], Ja = [], Ka = ua(Ca.contornos), La = Ca.regiao;
La.linhas.forEach(function (Pa) { Ha.push(Pa[0], Pa[1], Fa, Pa[2], Pa[3], Fa, Pa[0], Pa[1], 0, Pa[0], Pa[1], Fa); });
if (!Ca.simbolo) Ka.forEach(function (Pa) { ra(Pa, Fa * 1.02, Ia); }); else Ka.forEach(function (Pa) { ra(Pa, Fa * 1.1, Ia); });
if (Da === "ripado") Ka.forEach(function (Pa) { sa(Pa, h(Ca.rev.base, 0.006), Fa, Ja); });
function Ma(Pa) {
if (!za.arco) return wa(Pa);
var Qa = [], Ra, Sa; for (Ra = 0; Ra < Pa.length; Ra += 6) {
var Ta = Math.max(1, Math.ceil(Math.abs(Pa[Ra + 3] - Pa[Ra]) / 0.12)); for (Sa = 0; Sa < Ta; Sa++) { var Ua = Sa / Ta, Va = (Sa + 1) / Ta, Wa = oa(za.arco, Pa[Ra] + (Pa[Ra + 3] - Pa[Ra]) * Ua, Pa[Ra + 1] + (Pa[Ra + 4] - Pa[Ra + 1]) * Ua, Pa[Ra + 2] + (Pa[Ra + 5] - Pa[Ra + 2]) * Ua).p, Xa = oa(za.arco, Pa[Ra] + (Pa[Ra + 3] - Pa[Ra]) * Va, Pa[Ra + 1] + (Pa[Ra + 4] - Pa[Ra + 1]) * Va, Pa[Ra + 2] + (Pa[Ra + 5] - Pa[Ra + 2]) * Va).p; Qa.push(Wa[0], Wa[1], Wa[2], Xa[0], Xa[1], Xa[2]); }
}
return wa(Qa);
}
Ga.borda = Ma(Ha); Ga.pecasLinhas = Ma(Ia);
Ga.planta = za.deitado ? (za.parte ? Ma(Ia.concat(Ha)) : Ga.pecasLinhas) : Ma(Ja.length ? Ha.concat(Ja) : Ha);
Ga.vista = za.deitado ? Ga.borda : Ma(Ha.concat(Ia));
if (Ea) { var Na = va(Ca, za.semente); Ga.corpo = { pos: wa(Na.pos), idx: Na.idx }; if (za.arco) { var Oa = pa({ pos: Na.pos, nor: Na.pos, uv: Na.pos.map(function () { return 0; }), cor: Na.pos, idx: Na.idx }, za.arco); Ga.corpo = { pos: wa(Oa.pos), idx: Oa.idx, w: wa(Oa.w) }; } }
return Ga;
}
var ya = { aplicacoes: s, formasDe: w, areaEm: B, resto: u, uDoPonto: C, wDoPonto: D, baseDaFace: p, PELE: n, PARAM: ca, volumeDoComodo: da, planoDoComodo: ea, partesDe: W, revDaParte: Y, regioesDoPiso: Z, areasDoPiso: _, parteNoPonto: $, pisoLivre: aa, trechos: ba, montar: xa, chave: fa, capa: ga, descobertas: ma, vizinhas: E, teto: m, MAX_SEG: ta,
_g: { avanco: I, tapados: J, partir: na, dobrar: pa, noArco: oa, enxugar: qa, deitado: R, plano: O, corpoPlanta: va } };
if (typeof module !== "undefined" && module.exports) module.exports = ya;
a.BimRevestCena = ya;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
