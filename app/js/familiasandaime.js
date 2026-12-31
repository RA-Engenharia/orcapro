/*RA:cff425f16d98365b6cd532f84a6bdbff:9a301ca406c1dcc30204e0cf48385220*/
(function (a) {
"use strict";
function b(Ha, Ia) {
if (a[Ha]) return a[Ha];
if (typeof require === "function") { try { return require("./" + Ia); } catch (Ja) { return null; } }
return null;
}
var c = b("Mob", "mobgeo.js");
var d = b("FamiliasAndaimeDados", "familiasandaimedados.js");
var e = Math.PI / 180, f = Math.PI * 2, g = 0.001;
function h(Ha, Ia) { return typeof Ha === "number" && isFinite(Ha) ? Ha : Ia; }
function i(Ha, Ia, Ja) { return Ha < Ia ? Ia : (Ha > Ja ? Ja : Ha); }
var j = {
"aço galvanizado": { cor: 0xaab0b4, rug: 0.45, met: 0.85 },
"aço zincado bicromatizado": { cor: 0xc9a227, rug: 0.38, met: 0.85, cc: 0.3, ccr: 0.2 },
"aço preto oxidado": { cor: 0x1e1e1e, rug: 0.55, met: 0.6 },
"aço grafite": { cor: 0x5a5d61, rug: 0.5, met: 0.6 },
"madeira pinus": { cor: 0xd9964a, rug: 0.7, met: 0 },
"madeira eucalipto": { cor: 0xb07a4a, rug: 0.7, met: 0 },
"borracha": { cor: 0x1a1a1a, rug: 0.9, met: 0 },
"tela pe": { cor: 0x5b8c3a, rug: 0.8, met: 0, op: 0.55 },
"tela pe laranja": { cor: 0xf08a24, rug: 0.8, met: 0, op: 0.55 }
};
var k = { GALV: "aço galvanizado", BICROM: "aço zincado bicromatizado", PRETO: "aço preto oxidado", GRAFITE: "aço grafite", PINUS: "madeira pinus", EUC: "madeira eucalipto", BORRACHA: "borracha", TELA: "tela pe", TELA_LARANJA: "tela pe laranja" };
function l(Ha, Ia) {
var Ja = d && d.pecas && d.pecas[Ha], Ka = Ja && Ja.cotas && Ja.cotas[Ia];
if (!Ka) throw new Error("a cota \"" + Ia + "\" de " + Ha + " não existe em js/familiasandaimedados.js — rode node tools/gerar-familiasandaime-dados.js");
return Ka.v;
}
function m(Ha, Ia) { return l(Ha, Ia) * g; }
var n = [1, 0, 0, 0, 1, 0, 0, 0, 1];
function o(Ha, Ia) {
var Ja = Math.cos(Ia * e), Ka = Math.sin(Ia * e);
if (Ha === "x") return [1, 0, 0, 0, Ja, -Ka, 0, Ka, Ja];
if (Ha === "y") return [Ja, 0, Ka, 0, 1, 0, -Ka, 0, Ja];
return [Ja, -Ka, 0, Ka, Ja, 0, 0, 0, 1];
}
function p(Ha, Ia) {
var Ja = [], Ka, La;
for (Ka = 0; Ka < 3; Ka++) for (La = 0; La < 3; La++) Ja.push(Ha[Ka * 3] * Ia[La] + Ha[Ka * 3 + 1] * Ia[3 + La] + Ha[Ka * 3 + 2] * Ia[6 + La]);
return Ja;
}
function q(Ha, Ia) { return [Ha[0] * Ia[0] + Ha[1] * Ia[1] + Ha[2] * Ia[2], Ha[3] * Ia[0] + Ha[4] * Ia[1] + Ha[5] * Ia[2], Ha[6] * Ia[0] + Ha[7] * Ia[1] + Ha[8] * Ia[2]]; }
function r(Ha, Ia, Ja) { return [Ha[0], Ia[0], Ja[0], Ha[1], Ia[1], Ja[1], Ha[2], Ia[2], Ja[2]]; }
function s(Ha) { this.c = Ha; this.R = n; this.t = [0, 0, 0]; }
s.prototype.com = function (Ha, Ia, Ja) {
var Ka = n, La, Ma = this.R, Na = this.t;
if (Ia && Ia.length === 9 && typeof Ia[0] === "number") Ka = Ia;
else (Ia || []).forEach(function (Pa) { Ka = p(o(Pa[0], Pa[1]), Ka); });
var Oa = q(Ma, Ha || [0, 0, 0]);
this.t = [Na[0] + Oa[0], Na[1] + Oa[1], Na[2] + Oa[2]]; this.R = p(Ma, Ka);
try { Ja(this); } finally { this.R = Ma; this.t = Na; }
return this;
};
s.prototype.add = function (Ha, Ia, Ja) {
if (!Ia || !Ia.v.length || !Ia.f.length) return this;
var Ka = this.R, La = this.t, Ma = new Array(Ia.v.length), Na;
for (Na = 0; Na + 2 < Ia.v.length; Na += 3) {
var Oa = Ia.v[Na], Pa = Ia.v[Na + 1], Qa = Ia.v[Na + 2];
Ma[Na] = Ka[0] * Oa + Ka[1] * Pa + Ka[2] * Qa + La[0]; Ma[Na + 1] = Ka[3] * Oa + Ka[4] * Pa + Ka[5] * Qa + La[1]; Ma[Na + 2] = Ka[6] * Oa + Ka[7] * Pa + Ka[8] * Qa + La[2];
}
this.c._add(Ha, Ma, Ia.f, Ja || {});
return this;
};
function t(Ha, Ia, Ja, Ka, La, Ma) {
var Na = Ja * 3, Oa = Ka * 3, Pa = La * 3;
var Qa = Ha[Oa] - Ha[Na], Ra = Ha[Oa + 1] - Ha[Na + 1], Sa = Ha[Oa + 2] - Ha[Na + 2], Ta = Ha[Pa] - Ha[Na], Ua = Ha[Pa + 1] - Ha[Na + 1], Va = Ha[Pa + 2] - Ha[Na + 2];
var Wa = Ra * Va - Sa * Ua, Xa = Sa * Ta - Qa * Va, Ya = Qa * Ua - Ra * Ta;
if (Wa * Ma[0] + Xa * Ma[1] + Ya * Ma[2] >= 0) Ia.push(Ja, Ka, La); else Ia.push(Ja, La, Ka);
}
function u(Ha, Ia, Ja, Ka, La, Ma) {
var Na = [], Oa = [], Pa = [Ha, Ha + Ka], Qa = [Ia, Ia + La], Ra = [Ja, Ja + Ma];
function Sa(Ta, Ua) { var Va = Na.length / 3; Ta.forEach(function (Wa) { Na.push(Wa[0], Wa[1], Wa[2]); }); t(Na, Oa, Va, Va + 1, Va + 2, Ua); t(Na, Oa, Va, Va + 2, Va + 3, Ua); }
Sa([[Pa[0], Qa[0], Ra[0]], [Pa[1], Qa[0], Ra[0]], [Pa[1], Qa[1], Ra[0]], [Pa[0], Qa[1], Ra[0]]], [0, 0, -1]);
Sa([[Pa[0], Qa[0], Ra[1]], [Pa[1], Qa[0], Ra[1]], [Pa[1], Qa[1], Ra[1]], [Pa[0], Qa[1], Ra[1]]], [0, 0, 1]);
Sa([[Pa[0], Qa[0], Ra[0]], [Pa[0], Qa[0], Ra[1]], [Pa[0], Qa[1], Ra[1]], [Pa[0], Qa[1], Ra[0]]], [-1, 0, 0]);
Sa([[Pa[1], Qa[0], Ra[0]], [Pa[1], Qa[0], Ra[1]], [Pa[1], Qa[1], Ra[1]], [Pa[1], Qa[1], Ra[0]]], [1, 0, 0]);
Sa([[Pa[0], Qa[0], Ra[0]], [Pa[1], Qa[0], Ra[0]], [Pa[1], Qa[0], Ra[1]], [Pa[0], Qa[0], Ra[1]]], [0, -1, 0]);
Sa([[Pa[0], Qa[1], Ra[0]], [Pa[1], Qa[1], Ra[0]], [Pa[1], Qa[1], Ra[1]], [Pa[0], Qa[1], Ra[1]]], [0, 1, 0]);
return { v: Na, f: Oa };
}
function v(Ha, Ia, Ja, Ka, La) {
Ja = Math.max(6, Ja | 0); La = La || 0; if (Ka == null) Ka = Ha;
var Ma = [], Na = [], Oa, Pa;
for (Oa = 0; Oa < Ja; Oa++) { Pa = f * Oa / Ja; Ma.push(Math.cos(Pa) * Ha, La, Math.sin(Pa) * Ha); }
for (Oa = 0; Oa < Ja; Oa++) { Pa = f * Oa / Ja; Ma.push(Math.cos(Pa) * Ka, La + Ia, Math.sin(Pa) * Ka); }
for (Oa = 0; Oa < Ja; Oa++) { var Qa = (Oa + 1) % Ja; Na.push(Oa, Ja + Oa, Ja + Qa, Oa, Ja + Qa, Qa); }
var Ra = Ma.length / 3; Ma.push(0, La, 0); for (Oa = 0; Oa < Ja; Oa++) { Pa = f * Oa / Ja; Ma.push(Math.cos(Pa) * Ha, La, Math.sin(Pa) * Ha); }
for (Oa = 0; Oa < Ja; Oa++) Na.push(Ra, Ra + 1 + Oa, Ra + 1 + (Oa + 1) % Ja);
if (Ka > 0) {
var Sa = Ma.length / 3; Ma.push(0, La + Ia, 0); for (Oa = 0; Oa < Ja; Oa++) { Pa = f * Oa / Ja; Ma.push(Math.cos(Pa) * Ka, La + Ia, Math.sin(Pa) * Ka); }
for (Oa = 0; Oa < Ja; Oa++) Na.push(Sa, Sa + 1 + (Oa + 1) % Ja, Sa + 1 + Oa);
}
return { v: Ma, f: Na };
}
function w(Ha, Ia, Ja, Ka, La) {
Ka = Math.max(6, Ka | 0); La = La || 0;
var Ma = [], Na = [], Oa, Pa;
for (Oa = 0; Oa < Ka; Oa++) { Pa = f * Oa / Ka; Ma.push(Math.cos(Pa) * Ha, La, Math.sin(Pa) * Ha); }
for (Oa = 0; Oa < Ka; Oa++) { Pa = f * Oa / Ka; Ma.push(Math.cos(Pa) * Ha, La + Ja, Math.sin(Pa) * Ha); }
for (Oa = 0; Oa < Ka; Oa++) { var Qa = (Oa + 1) % Ka; Na.push(Oa, Ka + Oa, Ka + Qa, Oa, Ka + Qa, Qa); }
var Ra = Ma.length / 3;
for (Oa = 0; Oa < Ka; Oa++) { Pa = f * Oa / Ka; Ma.push(Math.cos(Pa) * Ia, La, Math.sin(Pa) * Ia); }
for (Oa = 0; Oa < Ka; Oa++) { Pa = f * Oa / Ka; Ma.push(Math.cos(Pa) * Ia, La + Ja, Math.sin(Pa) * Ia); }
for (Oa = 0; Oa < Ka; Oa++) { var Sa = (Oa + 1) % Ka; Na.push(Ra + Oa, Ra + Ka + Sa, Ra + Ka + Oa, Ra + Oa, Ra + Sa, Ra + Ka + Sa); }
[[La, -1], [La + Ja, 1]].forEach(function (Ta) {
var Ua = Ma.length / 3;
for (Oa = 0; Oa < Ka; Oa++) { Pa = f * Oa / Ka; Ma.push(Math.cos(Pa) * Ha, Ta[0], Math.sin(Pa) * Ha, Math.cos(Pa) * Ia, Ta[0], Math.sin(Pa) * Ia); }
for (Oa = 0; Oa < Ka; Oa++) { var Va = (Oa + 1) % Ka; t(Ma, Na, Ua + Oa * 2, Ua + Oa * 2 + 1, Ua + Va * 2 + 1, [0, Ta[1], 0]); t(Ma, Na, Ua + Oa * 2, Ua + Va * 2 + 1, Ua + Va * 2, [0, Ta[1], 0]); }
});
return { v: Ma, f: Na };
}
function x(Ha, Ia, Ja, Ka, La, Ma, Na) {
Ma = Math.max(2, Ma | 0); var Oa = Na ? -La / 2 : 0, Pa = [], Qa = [], Ra, Sa = [];
for (Ra = 0; Ra <= Ma; Ra++) Sa.push((Ja + (Ka - Ja) * Ra / Ma) * e);
function Ta(Va, Wa, Xa) { return [Math.sin(Xa) * Va, Wa, Math.cos(Xa) * Va]; }
var Ua = 0;
[[Ia, 1], [Ha, -1]].forEach(function (Va) {
var Wa = Pa.length / 3;
for (Ra = 0; Ra <= Ma; Ra++) { var Xa = Ta(Va[0], Oa, Sa[Ra]), Ya = Ta(Va[0], Oa + La, Sa[Ra]); Pa.push(Xa[0], Xa[1], Xa[2], Ya[0], Ya[1], Ya[2]); }
for (Ra = 0; Ra < Ma; Ra++) {
var Za = Wa + Ra * 2, _a = (Sa[Ra] + Sa[Ra + 1]) / 2, $a = [Math.sin(_a) * Va[1], 0, Math.cos(_a) * Va[1]];
t(Pa, Qa, Za, Za + 1, Za + 3, $a); t(Pa, Qa, Za, Za + 3, Za + 2, $a);
}
Ua = Wa;
});
[[Oa, -1], [Oa + La, 1]].forEach(function (Va) {
var Wa = Pa.length / 3;
for (Ra = 0; Ra <= Ma; Ra++) { var Xa = Ta(Ia, Va[0], Sa[Ra]), Ya = Ta(Ha, Va[0], Sa[Ra]); Pa.push(Xa[0], Xa[1], Xa[2], Ya[0], Ya[1], Ya[2]); }
for (Ra = 0; Ra < Ma; Ra++) { t(Pa, Qa, Wa + Ra * 2, Wa + Ra * 2 + 1, Wa + Ra * 2 + 3, [0, Va[1], 0]); t(Pa, Qa, Wa + Ra * 2, Wa + Ra * 2 + 3, Wa + Ra * 2 + 2, [0, Va[1], 0]); }
});
[0, Ma].forEach(function (Va) {
var Wa = Pa.length / 3, Xa = Ta(Ia, Oa, Sa[Va]), Ya = Ta(Ia, Oa + La, Sa[Va]), Za = Ta(Ha, Oa, Sa[Va]), _a = Ta(Ha, Oa + La, Sa[Va]);
Pa.push(Xa[0], Xa[1], Xa[2], Ya[0], Ya[1], Ya[2], _a[0], _a[1], _a[2], Za[0], Za[1], Za[2]);
var $a = Va === 0 ? -1 : 1, ab = [Math.cos(Sa[Va]) * $a, 0, -Math.sin(Sa[Va]) * $a];
t(Pa, Qa, Wa, Wa + 1, Wa + 2, ab); t(Pa, Qa, Wa, Wa + 2, Wa + 3, ab);
});
return { v: Pa, f: Qa };
}
function y(Ha, Ia, Ja) {
Ja = Ja || 0; var Ka = [], La = [], Ma = Ha.length, Na, Oa = 0, Pa = 0;
Ha.forEach(function (Va) { Oa += Va[0] / Ma; Pa += Va[1] / Ma; });
[[Ja, -1], [Ja + Ia, 1]].forEach(function (Va) {
var Wa = Ka.length / 3; for (Na = 0; Na < Ma; Na++) Ka.push(Ha[Na][0], Va[0], Ha[Na][1]);
for (Na = 1; Na + 1 < Ma; Na++) t(Ka, La, Wa, Wa + Na, Wa + Na + 1, [0, Va[1], 0]);
});
for (Na = 0; Na < Ma; Na++) {
var Qa = Ha[Na], Ra = Ha[(Na + 1) % Ma], Sa = Ka.length / 3, Ta = (Qa[0] + Ra[0]) / 2 - Oa, Ua = (Qa[1] + Ra[1]) / 2 - Pa;
Ka.push(Qa[0], Ja, Qa[1], Ra[0], Ja, Ra[1], Ra[0], Ja + Ia, Ra[1], Qa[0], Ja + Ia, Qa[1]);
t(Ka, La, Sa, Sa + 1, Sa + 2, [Ta, 0, Ua]); t(Ka, La, Sa, Sa + 2, Sa + 3, [Ta, 0, Ua]);
}
return { v: Ka, f: La };
}
function z(Ha, Ia, Ja, Ka) {
var La = [], Ma = Ha / 2, Na = Ia / 2, Oa = [[Ma - Ja, Na - Ja, 0], [-Ma + Ja, Na - Ja, 90], [-Ma + Ja, -Na + Ja, 180], [Ma - Ja, -Na + Ja, 270]], Pa, Qa;
for (Pa = 0; Pa < 4; Pa++) for (Qa = 0; Qa <= Ka; Qa++) { var Ra = (Oa[Pa][2] + 90 * Qa / Ka) * e; La.push([Oa[Pa][0] + Math.cos(Ra) * Ja, Oa[Pa][1] + Math.sin(Ra) * Ja]); }
return La;
}
function A(Ha, Ia, Ja) {
var Ka = Ha / Math.sqrt(3), La = Ha / 2, Ma = Ja == null ? Ia * 0.18 : Ja, Na = [], Oa = [], Pa;
var Qa = [];
for (Pa = 0; Pa < 6; Pa++) {
var Ra = (60 * Pa + 30) * e, Sa = (60 * (Pa + 1) + 30) * e;
Qa.push([Math.cos(Ra) * Ka, Math.sin(Ra) * Ka]);
Qa.push([Math.cos((Ra + Sa) / 2) * La, Math.sin((Ra + Sa) / 2) * La]);
}
var Ta = Qa.length;
function Ua(_a, $a, ab) { var bb = Na.length / 3; for (Pa = 0; Pa < Ta; Pa++) { var cb = Qa[Pa]; if (ab) { var db = La * 0.96, eb = Math.sqrt(cb[0] * cb[0] + cb[1] * cb[1]); Na.push(cb[0] / eb * db, _a, cb[1] / eb * db); } else Na.push(cb[0] * $a, _a, cb[1] * $a); } return bb; }
var Va = Ua(0, 1, true), Wa = Ua(Ma, 1, false), Xa = Ua(Ia - Ma, 1, false), Ya = Ua(Ia, 1, true);
function Za(_a, $a, ab) {
for (Pa = 0; Pa < Ta; Pa++) {
var bb = (Pa + 1) % Ta, cb = Na.length / 3;
[_a, $a].forEach(function (fb) { var gb = (fb + Pa) * 3, hb = (fb + bb) * 3; Na.push(Na[gb], Na[gb + 1], Na[gb + 2], Na[hb], Na[hb + 1], Na[hb + 2]); });
var db = (Pa * 30 + 45) * e;
var eb = ab === "lado" ? [Math.cos(db), 0, Math.sin(db)] : [Math.cos(db), ab === "baixo" ? -0.7 : 0.7, Math.sin(db)];
t(Na, Oa, cb, cb + 1, cb + 3, eb); t(Na, Oa, cb, cb + 3, cb + 2, eb);
}
}
Za(Va, Wa, "baixo"); Za(Wa, Xa, "lado"); Za(Xa, Ya, "cima");
[[Va, -1], [Ya, 1]].forEach(function (_a) {
var $a = Na.length / 3; Na.push(0, _a[0] === Va ? 0 : Ia, 0);
for (Pa = 0; Pa < Ta; Pa++) { var ab = (_a[0] + Pa) * 3; Na.push(Na[ab], Na[ab + 1], Na[ab + 2]); }
for (Pa = 0; Pa < Ta; Pa++) t(Na, Oa, $a, $a + 1 + Pa, $a + 1 + (Pa + 1) % Ta, [0, _a[1], 0]);
});
return { v: Na, f: Oa };
}
function B(Ha, Ia, Ja, Ka) {
Ja = Math.max(4, Ja | 0); var La = Ha.length, Ma = [], Na = [], Oa, Pa;
function Qa(ib, jb) { return [ib[0] - jb[0], ib[1] - jb[1], ib[2] - jb[2]]; }
function Ra(ib) { var jb = Math.sqrt(ib[0] * ib[0] + ib[1] * ib[1] + ib[2] * ib[2]) || 1; return [ib[0] / jb, ib[1] / jb, ib[2] / jb]; }
function Sa(ib, jb) { return ib[0] * jb[0] + ib[1] * jb[1] + ib[2] * jb[2]; }
function Ta(ib, jb) { return [ib[1] * jb[2] - ib[2] * jb[1], ib[2] * jb[0] - ib[0] * jb[2], ib[0] * jb[1] - ib[1] * jb[0]]; }
var Ua = [];
for (Oa = 0; Oa < La; Oa++) {
var Va = Oa > 0 ? Ra(Qa(Ha[Oa], Ha[Oa - 1])) : null, Wa = Oa < La - 1 ? Ra(Qa(Ha[Oa + 1], Ha[Oa])) : null;
Ua.push(Ra(Va && Wa ? [Va[0] + Wa[0], Va[1] + Wa[1], Va[2] + Wa[2]] : (Va || Wa)));
}
var Xa = Math.abs(Ua[0][1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]; Xa = Ra(Ta(Ua[0], Ta(Xa, Ua[0])));
var Ya = [Xa];
for (Oa = 1; Oa < La; Oa++) { var Za = Ya[Oa - 1], _a = Sa(Za, Ua[Oa]); Ya.push(Ra([Za[0] - _a * Ua[Oa][0], Za[1] - _a * Ua[Oa][1], Za[2] - _a * Ua[Oa][2]])); }
for (Oa = 0; Oa < La; Oa++) {
var $a = Ta(Ua[Oa], Ya[Oa]);
for (Pa = 0; Pa < Ja; Pa++) { var ab = f * Pa / Ja, bb = Math.cos(ab) * Ia, cb = Math.sin(ab) * Ia; Ma.push(Ha[Oa][0] + Ya[Oa][0] * bb + $a[0] * cb, Ha[Oa][1] + Ya[Oa][1] * bb + $a[1] * cb, Ha[Oa][2] + Ya[Oa][2] * bb + $a[2] * cb); }
}
for (Oa = 0; Oa + 1 < La; Oa++) for (Pa = 0; Pa < Ja; Pa++) { var db = (Pa + 1) % Ja, eb = Oa * Ja + Pa, fb = Oa * Ja + db, gb = (Oa + 1) * Ja + Pa, hb = (Oa + 1) * Ja + db; Na.push(eb, gb, hb, eb, hb, fb); }
if (Ka !== false) [[0, -1], [La - 1, 1]].forEach(function (ib) {
var jb = Ma.length / 3, kb = Ha[ib[0]]; Ma.push(kb[0], kb[1], kb[2]);
for (Pa = 0; Pa < Ja; Pa++) { var lb = (ib[0] * Ja + Pa) * 3; Ma.push(Ma[lb], Ma[lb + 1], Ma[lb + 2]); }
for (Pa = 0; Pa < Ja; Pa++) t(Ma, Na, jb, jb + 1 + Pa, jb + 1 + (Pa + 1) % Ja, [Ua[ib[0]][0] * ib[1], Ua[ib[0]][1] * ib[1], Ua[ib[0]][2] * ib[1]]);
});
return { v: Ma, f: Na };
}
function C(Ha, Ia) {
var Ja = [Ha[0]], Ka, La;
for (Ka = 1; Ka < Ha.length; Ka++) {
var Ma = Ha[Ka - 1], Na = Ha[Ka], Oa = Math.sqrt(Math.pow(Na[0] - Ma[0], 2) + Math.pow(Na[1] - Ma[1], 2) + Math.pow(Na[2] - Ma[2], 2)), Pa = Math.ceil(Oa / Ia);
for (La = 1; La <= Pa; La++) Ja.push([Ma[0] + (Na[0] - Ma[0]) * La / Pa, Ma[1] + (Na[1] - Ma[1]) * La / Pa, Ma[2] + (Na[2] - Ma[2]) * La / Pa]);
}
return Ja;
}
function D(Ha, Ia, Ja, Ka) {
var La = [], Ma; for (Ma = 0; Ma <= Ja; Ma++) { var Na = f * Ma / Ja; La.push([Math.cos(Na) * Ha, 0, Math.sin(Na) * Ha]); }
var Oa = B(La, Ia, Ka, false), Pa = Math.max(4, Ka | 0), Qa;
for (Qa = 0; Qa < Pa; Qa++) { var Ra = (Qa + 1) % Pa, Sa = (Ja - 1) * Pa + Qa, Ta = (Ja - 1) * Pa + Ra; Oa.f.push(Sa, Qa, Ra, Sa, Ra, Ta); }
return Oa;
}
function E(Ha, Ia) {
Ia = Math.max(6, Ia | 0); var Ja = [], Ka = [], La = Ha.length, Ma, Na;
for (Ma = 0; Ma < La; Ma++) for (Na = 0; Na < Ia; Na++) { var Oa = f * Na / Ia; Ja.push(Math.cos(Oa) * Ha[Ma][0], Ha[Ma][1], Math.sin(Oa) * Ha[Ma][0]); }
for (Ma = 0; Ma + 1 < La; Ma++) for (Na = 0; Na < Ia; Na++) { var Pa = (Na + 1) % Ia, Qa = Ma * Ia + Na, Ra = Ma * Ia + Pa, Sa = (Ma + 1) * Ia + Na, Ta = (Ma + 1) * Ia + Pa; Ka.push(Qa, Sa, Ta, Qa, Ta, Ra); }
[[0, -1], [La - 1, 1]].forEach(function (Ua) {
if (!(Ha[Ua[0]][0] > 1e-9)) return;
var Va = Ja.length / 3; Ja.push(0, Ha[Ua[0]][1], 0);
for (Na = 0; Na < Ia; Na++) { var Wa = (Ua[0] * Ia + Na) * 3; Ja.push(Ja[Wa], Ja[Wa + 1], Ja[Wa + 2]); }
for (Na = 0; Na < Ia; Na++) t(Ja, Ka, Va, Va + 1 + Na, Va + 1 + (Na + 1) % Ia, [0, Ua[1], 0]);
});
return { v: Ja, f: Ka };
}
function F(Ha, Ia, Ja) {
var Ka = [Ia[0] - Ha[0], Ia[1] - Ha[1], Ia[2] - Ha[2]], La = Math.sqrt(Ka[0] * Ka[0] + Ka[1] * Ka[1] + Ka[2] * Ka[2]);
return B([Ha, Ia], Ja, 4, true);
}
function G(Ha) {
var Ia = [Ha, 0, 0, -Ha, 0, 0, 0, Ha, 0, 0, -Ha, 0, 0, 0, Ha, 0, 0, -Ha], Ja = [];
[[0, 2, 4], [2, 1, 4], [1, 3, 4], [3, 0, 4], [2, 0, 5], [1, 2, 5], [3, 1, 5], [0, 3, 5]].forEach(function (Ka) {
var La = Ia.length / 3; Ka.forEach(function (Na) { Ia.push(Ia[Na * 3], Ia[Na * 3 + 1], Ia[Na * 3 + 2]); });
var Ma = [(Ia[La * 3] + Ia[La * 3 + 3] + Ia[La * 3 + 6]) / 3, (Ia[La * 3 + 1] + Ia[La * 3 + 4] + Ia[La * 3 + 7]) / 3, (Ia[La * 3 + 2] + Ia[La * 3 + 5] + Ia[La * 3 + 8]) / 3];
t(Ia, Ja, La, La + 1, La + 2, Ma);
});
return { v: Ia, f: Ja };
}
function H(Ha) { var Ia = String((Ha && Ha.Nivel_detalhe) || "alto").toLowerCase().replace("é", "e"); return Ia === "baixo" ? "baixo" : (Ia === "medio" ? "medio" : "alto"); }
function I(Ha, Ia, Ja) { return Ha === "alto" ? Ia : Ja; }
var J = 0.0025;
var K = {}, L = {}, M = {};
function N(Ha) { return Ha === "x" ? [["z", -90]] : (Ha === "z" ? [["x", 90]] : []); }
function O(Ha, Ia) { return Ha === "x" ? [Ia, 0, 0] : (Ha === "z" ? [0, 0, Ia] : [0, Ia, 0]); }
var P = "ra-andaime-tubo";
K[P] = function (Ha, Ia) {
var Ja = m(P, "diametroExterno") / 2, Ka = m(P, "diametroInterno") / 2, La = Math.max(0.05, Ia.Comprimento), Ma = H(Ia);
if (Ma === "baixo") { Ha.add(k.GALV, F([0, 0, 0], O(Ia.Eixo, La), J)); return; }
Ha.com([0, 0, 0], N(Ia.Eixo), function () { Ha.add(Ia.Material, w(Ja, Ka, La, I(Ma, 36, 16), 0)); });
};
L[P] = function (Ha) {
var Ia = m(P, "diametroExterno") / 2, Ja = m(P, "diametroInterno") / 2, Ka = Ha.Comprimento, La = [];
if (Ha.Eixo === "y") { Q(La, 0, 0, Ia, 24); Q(La, 0, 0, Ja, 20); return { linhas: La }; }
var Ma = Ha.Eixo === "x" ? [[0, -Ia, Ka, -Ia], [0, Ia, Ka, Ia], [0, -Ia, 0, Ia], [Ka, -Ia, Ka, Ia]] : [[-Ia, 0, -Ia, Ka], [Ia, 0, Ia, Ka], [-Ia, 0, Ia, 0], [-Ia, Ka, Ia, Ka]];
return { linhas: La.concat.apply(La, Ma) };
};
function Q(Ha, Ia, Ja, Ka, La) { for (var Ma = 0; Ma < La; Ma++) { var Na = f * Ma / La, Oa = f * (Ma + 1) / La; Ha.push(Ia + Math.cos(Na) * Ka, Ja + Math.sin(Na) * Ka, Ia + Math.cos(Oa) * Ka, Ja + Math.sin(Oa) * Ka); } }
function R(Ha, Ia, Ja, Ka, La) { Ha.push(Ia, Ja, Ka, Ja, Ka, Ja, Ka, La, Ka, La, Ia, La, Ia, La, Ia, Ja); }
function S(Ha, Ia, Ja, Ka, La, Ma) {
var Na = Ka - Ia, Oa = La - Ja, Pa;
for (Pa = Ma; Pa < Na + Oa; Pa += Ma) {
var Qa = Math.max(0, Pa - Oa), Ra = Math.min(Na, Pa);
if (Ra - Qa > 1e-4) Ha.push(Ia + Qa, Ja + (Pa - Qa), Ia + Ra, Ja + (Pa - Ra));
}
}
function T(Ha, Ia, Ja, Ka) {
var La = Ka.rin, Ma = Ka.chapa, Na = La + Ma, Oa = Ka.larg, Pa = Ka.hastU, Qa = Ka.uInt / 2 + Pa / 2;
var Ra = 0.02415 + 0.025;
var Sa = (La + Ra) / 2;
var Ta = Math.min(Ka.arruelaD / 2, Ra - Sa - 0.0005);
var Ua = 0.0025, Va = Ka.porcaAltura, Wa = Ka.porcaChave, Xa = Ka.matCorpo, Ya = Ka.matParaf;
var Za = Ma;
var _a = Za + Ua, $a = _a + Va;
var ab = Ka.dEixos - 0.02415 - 0.0004;
var bb = Math.max(0.004, Math.min(0.015, ab - $a));
var cb = $a + bb;
if (Ja === "alto") {
Ha.add(Xa, x(La, Na, -90, 90, Oa, 20, true));
[-1, 1].forEach(function (wb) { Ha.com([wb * (La + Ra) / 2, 0, 0], [["x", 90]], function () { Ha.add(Xa, y(z(Ra - La, Oa, 0.003, 4), Ma, 0)); }); });
var db = [[Sa, 0, $a + 0.001], [Sa, 0, -0.004]], eb, fb = 24, gb = -50 * e, hb = Math.cos(gb) * Qa, ib = Math.sin(gb) * Qa, jb = [Sa, -0.004 - 0.016], kb = [hb + 0.016 * 0.766, ib + 0.016 * 0.643];
function bez(wb) { var xb = 1 - wb; return [xb * xb * xb * Sa + 3 * xb * xb * wb * jb[0] + 3 * xb * wb * wb * kb[0] + wb * wb * wb * hb, xb * xb * xb * -0.004 + 3 * xb * xb * wb * jb[1] + 3 * xb * wb * wb * kb[1] + wb * wb * wb * ib]; }
for (eb = 1; eb <= 14; eb++) { var lb = bez(eb / 14); db.push([lb[0], 0, lb[1]]); }
for (eb = 1; eb < fb; eb++) { var mb = -50 * e - 80 * e * eb / fb; db.push([Math.cos(mb) * Qa, 0, Math.sin(mb) * Qa]); }
for (eb = 14; eb >= 0; eb--) { var nb = bez(eb / 14); db.push([-nb[0], 0, nb[1]]); }
db.push([-Sa, 0, 0], [-Sa, 0, Za + 0.006]);
var ob = 0.009, pb = Za + 0.006;
for (eb = 1; eb <= 8; eb++) { var qb = Math.PI * 0.85 * eb / 8; db.push([-Sa - ob + Math.cos(qb) * ob, 0, pb + Math.sin(qb) * ob]); }
Ha.add(Ya, B(C(db, 0.003), Pa / 2, 24, true));
Ha.com([Sa, 0, Za], [["x", 90]], function () { Ha.add(Ya, v(Ta, Ua, 20)); });
Ha.com([Sa, 0, _a], [["y", 30], ["x", 90]], function () { Ha.add(Ya, A(Wa, Va)); });
var rb = Pa / 2, sb = 0.002, tb = [[rb * 0.88, 0]], ub = 0, vb = Math.max(1, Math.floor((cb - $a) / sb));
for (eb = 0; eb < vb; eb++) { tb.push([rb, ub + sb * 0.25], [rb * 0.88, ub + sb * 0.5]); ub += sb * 0.5; tb.push([rb, ub + sb * 0.25], [rb * 0.88, ub + sb * 0.5]); ub += sb * 0.5; }
tb.push([rb * 0.88, ub]);
Ha.com([Sa, 0, $a], [["x", 90]], function () { Ha.add(Ya, E(tb, 10)); });
} else {
Ha.add(Xa, x(La, Na, -90, 90, Oa, 8, true));
Ha.add(Ya, x(La, La + Pa, 90, 270, Pa, 8, true));
[-1, 1].forEach(function (wb) { Ha.add(Xa, u(wb > 0 ? La : -Ra, -Oa / 2, 0, Ra - La, Oa, Ma)); });
Ha.add(Ya, u(Sa - Wa / 2, -Wa / 2, Za, Wa, Wa, cb - Za));
Ha.add(Ya, u(-Sa - Pa / 2, -Pa / 2, Za, Pa, Pa, 0.012));
}
}
function U(Ha) { var Ia = Ha * e; return r([-Math.cos(Ia), Math.sin(Ia), 0], [Math.sin(Ia), Math.cos(Ia), 0], [0, 0, -1]); }
function V(Ha, Ia, Ja, Ka) {
var La = H(Ja), Ma = m(Ia, Ka ? "distanciaEixosTubos_forjada" : "distanciaEixosTubos"), Na = m(Ia, Ka ? "larguraAoLongoDoTubo_forjada" : "larguraCalhaAoLongoDoTubo_forjada");
var Oa = { rin: m(Ia, "raioInternoCalhaParaModelar"), chapa: m(Ia, "espessuraChapaCorpo"), larg: Na, hastU: m(Ia, "hasteUDiametro"), uInt: m(Ia, "uLarguraInterna"),
porcaChave: m(Ia, "porcaChave"), porcaAltura: m(Ia, "porcaAltura"), arruelaD: m(Ia, "arruelaDiametroExterno"), matCorpo: Ja.Material_corpo, matParaf: Ja.Material_parafuso, dEixos: Ma };
var Pa = Ka ? i(Ja.Angulo, 0, 360) : 90;
Ha.com([0, 0, 0], Ja.Montagem === "horizontal" ? [["x", 90]] : [], function () {
if (La === "baixo") {
Ha.add(k.BICROM, G(0.012));
return;
}
Ha.com([0, 0, -Ma / 2], [], function () { T(Ha, Ia, La, Oa); });
Ha.com([0, 0, Ma / 2], U(Pa), function () { T(Ha, Ia, La, Oa); });
if (!Ka) Ha.add(Oa.matCorpo, u(-0.023, -0.023, -0.0015, 0.046, 0.046, 0.003));
if (Ka) {
var Qa = Oa.rin + Oa.chapa, Ra = Ma / 2 - Qa, Sa = m(Ia, "pinoCentralDiametro") * 1.75;
Ha.com([0, 0, -Ra], [["x", 90]], function () { Ha.add(Oa.matCorpo, v(Sa, Ra, I(La, 28, 14))); });
Ha.com([0, 0, 0], [["x", 90]], function () { Ha.add(Oa.matCorpo, v(Sa, Ra, I(La, 28, 14))); });
if (La === "alto") Ha.com([0, 0, -Ra - 0.0004], [["x", 90]], function () { Ha.add(Oa.matParaf, v(m(Ia, "pinoCentralDiametro") / 2, 2 * Ra + 0.0008, 16)); });
}
});
}
var W = "ra-andaime-abracadeira-fixa", X = "ra-andaime-abracadeira-giratoria";
K[W] = function (Ha, Ia) { V(Ha, W, Ia, false); };
K[X] = function (Ha, Ia) { V(Ha, X, Ia, true); };
function Y(Ha, Ia, Ja) {
var Ka = m(Ha, "raioInternoCalhaParaModelar") + m(Ha, "espessuraChapaCorpo"), La = m(Ha, Ja ? "larguraAoLongoDoTubo_forjada" : "larguraCalhaAoLongoDoTubo_forjada"), Ma = [];
Q(Ma, 0, 0, Ka, 20); R(Ma, -Ka - 0.012, -La / 2, Ka + 0.012, La / 2);
return { linhas: Ma };
}
L[W] = function (Ha) { return Y(W, Ha, false); };
L[X] = function (Ha) { return Y(X, Ha, true); };
var Z = "ra-andaime-abracadeira-rodape";
K[Z] = function (Ha, Ia) {
var Ja = H(Ia), Ka = m(Z, "raioInternoCalhaParaModelar"), La = m(Z, "espessuraChapa"), Ma = Ka + La, Na = m(Z, "abaVerticalAltura"), Oa = m(Z, "abaLargura");
var Pa = m(Z, "porcaChave") * 0.5 * 14 / 22, Qa = m(Z, "porcaChave"), Ra = Ia.Material_corpo, Sa = Ia.Material_parafuso;
if (Ja === "baixo") { Ha.add(k.BICROM, G(0.012)); return; }
var Ta = 135, Ua = Ma * Math.sin(Ta * e) - La / 2 + 0.0004, Va = -0.045, Wa = Ma * Math.cos(Ta * e), Xa = m(W, "porcaAltura") , Ya = Va + 0.0125;
Ha.add(Ra, x(Ka, Ma, -Ta, Ta, Na, I(Ja, 18, 8), true));
[-1, 1].forEach(function (_a) { Ha.add(Ra, u(_a * Ua - La / 2, -Na / 2, Va, La, Na, Wa - Va)); });
Ha.add(Ra, u(Ma - La / 2, -Na / 2, -La / 2, Oa, Na, La));
Ha.add(Ra, u(Ma + Oa - La, -Na / 2, -La / 2 - 0.02, La, Na, 0.02));
var Za = Ua + La / 2;
Ha.com([-Za - Xa, 0, Ya], [["z", -90]], function () {
if (Ja === "alto") Ha.add(Sa, v(Pa, 2 * (Za + Xa) + 0.004, 10, Pa, 0));
Ha.add(Sa, A(Qa, Xa));
});
Ha.com([Za, 0, Ya], [["z", -90]], function () { Ha.add(Sa, A(Qa, Xa)); });
};
L[Z] = function (Ha) {
var Ia = m(Z, "raioInternoCalhaParaModelar") + m(Z, "espessuraChapa"), Ja = m(Z, "abaLargura"), Ka = m(Z, "abaVerticalAltura"), La = [];
Q(La, 0, 0, Ia, 20); R(La, Ia, -0.002, Ia + Ja, 0.002);
return { linhas: La };
};
var _ = "ra-andaime-luva";
K[_] = function (Ha, Ia) {
var Ja = H(Ia), Ka = m(_, "raioInternoParaModelar"), La = m(_, "espessuraChapa"), Ma = Ka + La, Na = m(_, "comprimentoTotal"), Oa = m(_, "distanciaEntreParafusos");
var Pa = m(_, "porcaChave"), Qa = 0.011, Ra = Ia.Material_corpo, Sa = Ia.Material_parafuso, Ta = 0.026, Ua = Ka + 0.013;
if (Ja === "baixo") { Ha.add(k.BICROM, G(0.012)); return; }
Ha.com([0, 0, 0], N(Ia.Eixo), function () {
var Va = I(Ja, 22, 10);
Ha.com([0, -Na / 2, 0], [], function () {
Ha.add(Ra, x(Ka, Ma, 90, 270, Na, Va));
Ha.add(Ra, x(Ka, Ma, -90, 90, Na, Va));
[-1, 1].forEach(function (Wa) {
var Xa = Wa > 0 ? Ka : -Ka - Ta;
Ha.add(Ra, u(Xa, 0, -La, Ta, Na, La)); Ha.add(Ra, u(Xa, 0, 0, Ta, Na, La));
});
});
[-1, 1].forEach(function (Wa) {
var Xa = Wa * Oa / 2;
if (Ja === "alto") {
Ha.com([Ua, Xa, La], [["x", -90]], function () { Ha.add(Sa, A(Pa, Qa)); });
Ha.com([Ua, Xa, -La], [["x", 90]], function () { Ha.add(Sa, A(Pa, Qa)); });
Ha.com([Ua, Xa, -La - Qa - 0.003], [["x", 90]], function () { Ha.add(Sa, v(0.007, 2 * La + 2 * Qa + 0.006, 10, 0.007, 0)); });
} else { Ha.add(Sa, u(Ua - Pa / 2, Xa - Pa / 2, La, Pa, Pa, Qa)); Ha.add(Sa, u(Ua - Pa / 2, Xa - Pa / 2, -La - Qa, Pa, Pa, Qa)); }
});
});
};
L[_] = function (Ha) {
var Ia = m(_, "raioInternoParaModelar") + m(_, "espessuraChapa"), Ja = m(_, "comprimentoTotal"), Ka = [];
if (Ha.Eixo === "y") { Q(Ka, 0, 0, Ia, 20); return { linhas: Ka }; }
if (Ha.Eixo === "x") R(Ka, -Ja / 2, -Ia, Ja / 2, Ia); else R(Ka, -Ia, -Ja / 2, Ia, Ja / 2);
return { linhas: Ka };
};
var $ = "ra-andaime-base-regulavel", aa = "ra-andaime-base-fixa";
function ba(Ha, Ia, Ja, Ka) {
var La = m(Ia, "placaLargura"), Ma = m(Ia, "placaComprimento"), Na = m(Ia, "placaEspessura");
Ha.add(Ka, u(-La / 2, 0, -Ma / 2, La, Na, Ma));
return Na;
}
K[$] = function (Ha, Ia) {
var Ja = H(Ia), Ka = Ia.Material, La = m($, "hasteDiametroRosca") / 2, Ma = m($, "placaEspessura"), Na = m($, "cursoRosca");
var Oa = Math.max(Ma + 0.05, Ia.Altura_total), Pa = i(Ia.Altura_rosca, 0, Math.max(0, Oa - Ma - 0.05));
var Qa = m($, "porcaBorboletaCuboDiametro") / 2, Ra = m($, "porcaBorboletaAltura"), Sa = m($, "porcaBorboletaEnvergadura") / 2, Ta = m($, "porcaBorboletaAsaEspessura");
var Ua = Ma + Pa;
if (Ja === "baixo") { Ha.add(Ka, F([0, 0, 0], [0, Oa, 0], J)); Ha.add(Ka, G(0.012)); return; }
ba(Ha, $, Ja, Ka);
Ha.add(Ka, v(La * 1.3, 0.008, I(Ja, 20, 10), La * 1.02, Ma));
var Va = Math.min(Ma + Na, Ua + Ra + 0.03);
if (Ja === "alto") {
var Wa = 0.0254 / 6, Xa = [[La * 0.9, Ma]], Ya = Ma, Za = Math.max(1, Math.floor((Va - Ma) / Wa));
for (var _a = 0; _a < Za; _a++) { Xa.push([La, Ya + Wa * 0.25], [La * 0.9, Ya + Wa * 0.5]); Ya += Wa * 0.5; Xa.push([La, Ya + Wa * 0.25], [La * 0.9, Ya + Wa * 0.5]); Ya += Wa * 0.5; }
Xa.push([La * 0.9, Ya]); Ha.add(Ka, E(Xa, 16));
if (Oa > Ya) Ha.add(Ka, v(La, Oa - Ya, 20, La, Ya));
} else Ha.add(Ka, v(La, Oa - Ma, 14, La, Ma));
Ha.add(Ka, v(Qa, Ra, I(Ja, 24, 12), Qa, Ua));
[0, 180].forEach(function ($a) {
var ab = [[Qa * 0.8, 0], [Sa, Ra * 0.15], [Sa, Ra * 0.65], [Qa * 0.8, Ra]];
Ha.com([0, Ua, 0], [["x", -90], ["y", $a]], function () { Ha.add(Ka, y(ab, Ta, -Ta / 2)); });
});
};
L[$] = function (Ha) {
var Ia = m($, "placaLargura") / 2, Ja = m($, "placaComprimento") / 2, Ka = m($, "hasteDiametroRosca") / 2, La = [];
R(La, -Ia, -Ja, Ia, Ja); Q(La, 0, 0, Ka, 16); La.push(-Ia, -Ja, Ia, Ja, -Ia, Ja, Ia, -Ja);
return { linhas: La };
};
K[aa] = function (Ha, Ia) {
var Ja = H(Ia), Ka = Ia.Material, La = m(aa, "placaEspessura"), Ma = m(aa, "alturaTotal"), Na = m(aa, "pinoDiametro") / 2, Oa = m(aa, "pinoParede");
if (Ja === "baixo") { Ha.add(Ka, F([0, 0, 0], [0, Ma, 0], J)); Ha.add(Ka, G(0.012)); return; }
ba(Ha, aa, Ja, Ka);
Ha.add(Ka, v(Na * 1.18, 0.007, I(Ja, 24, 12), Na * 1.02, La));
if (Ja === "alto") Ha.add(Ka, w(Na, Na - Oa, Ma - La, 28, La)); else Ha.add(Ka, v(Na, Ma - La, 14, Na, La));
};
L[aa] = function (Ha) {
var Ia = m(aa, "placaLargura") / 2, Ja = m(aa, "placaComprimento") / 2, Ka = m(aa, "pinoDiametro") / 2, La = [];
R(La, -Ia, -Ja, Ia, Ja); Q(La, 0, 0, Ka, 16); Q(La, 0, 0, Ka - m(aa, "pinoParede"), 14);
return { linhas: La };
};
var ca = "ra-andaime-rodizio";
K[ca] = function (Ha, Ia) {
var Ja = H(Ia), Ka = m(ca, "rodaDiametro") / 2, La = m(ca, "rodaLargura"), Ma = m(ca, "alturaTotalSimples"), Na = m(ca, "garfoEspessuraChapa");
var Oa = m(ca, "platinaDiametro") / 2, Pa = m(ca, "pedalTravaComprimento"), Qa = m(ca, "tuboEncaixeDiametro") / 2, Ra = m(ca, "tuboEncaixeAltura");
var Sa = Ia.Material, Ta = Ka;
if (Ja === "baixo") { Ha.add(Sa, F([0, 0, 0], [0, Ma, 0], J)); Ha.add(Sa, G(0.012)); return; }
Ha.com([0, Ta, 0], [["z", 90]], function () {
var Xa = Ka * 0.67, Ya = La / 2, Za = 0.006;
Ha.add(Ia.Material_banda, E([[Xa, -Ya], [Ka - Za, -Ya], [Ka - Za * 0.3, -Ya + Za * 0.3], [Ka, -Ya + Za], [Ka, Ya - Za], [Ka - Za * 0.3, Ya - Za * 0.3], [Ka - Za, Ya], [Xa, Ya]], I(Ja, 40, 20)));
Ha.add(Sa, v(Xa * 0.98, La * 0.92, I(Ja, 28, 14), Xa * 0.98, -La * 0.46));
if (Ja === "alto") Ha.add(Sa, v(0.016, La + 2 * Na + 0.01, 14, 0.016, -(La + 2 * Na + 0.01) / 2));
});
var Ua = La / 2 + 0.002 + Na / 2, Va = Ka * 2 + 0.005;
[-1, 1].forEach(function (Xa) { Ha.add(Sa, u(Xa * Ua - Na / 2, 0.035, -0.032, Na, Va - 0.035, 0.064)); });
Ha.add(Sa, u(-Ua - Na / 2, Va, -0.04, 2 * Ua + Na, Na, 0.08));
Ha.add(k.BICROM, v(Oa, Na, I(Ja, 32, 16), Oa, Va + Na));
Ha.add(Sa, v(Oa * 0.8, 0.008, I(Ja, 32, 16), Oa * 0.8, Va + 2 * Na));
var Wa = Va + 2 * Na + 0.008;
Ha.add(Sa, v(0.03, (Ma - Ra) - Wa, 18, 0.03, Wa));
if (Ja === "alto") Ha.add(Sa, w(Qa, Qa - 0.003, Ra, 28, Ma - Ra)); else Ha.add(Sa, v(Qa, Ra, 14, Qa, Ma - Ra));
Ha.add(Sa, u(Ua + Na / 2, 0.11, -0.01, 0.004, 0.02, Pa));
Ha.add(Ia.Material_banda, u(Ua + Na / 2 - 0.004, 0.105, Pa - 0.03, 0.02, 0.012, 0.03));
};
L[ca] = function (Ha) {
var Ia = m(ca, "rodaDiametro") / 2, Ja = m(ca, "rodaLargura"), Ka = m(ca, "platinaDiametro") / 2, La = [];
Q(La, 0, 0, Ka, 24); R(La, -Ja / 2, -Ia, Ja / 2, Ia);
return { linhas: La };
};
var da = "ra-andaime-pranchao", ea = "ra-andaime-rodape", fa = "ra-andaime-calco";
function ga(Ha, Ia, Ja, Ka, La, Ma, Na) {
var Oa = Ma > 0 ? z(La, Ka, Ma, 3) : [[-La / 2, -Ka / 2], [La / 2, -Ka / 2], [La / 2, Ka / 2], [-La / 2, Ka / 2]];
Ha.com([-Ja / 2, La / 2, 0], [["z", -90]], function () { Ha.add(Ia, y(Oa, Ja, 0)); });
}
K[da] = function (Ha, Ia) {
var Ja = H(Ia), Ka = Math.max(0.2, Ia.Comprimento), La = m(da, "largura"), Ma = Ia.Espessura, Na = Ia.Material;
if (Ja === "baixo") { Ha.add(k.GALV, F([-Ka / 2, Ma, 0], [Ka / 2, Ma, 0], J)); return; }
ga(Ha, Na, Ka, La, Ma, Ja === "alto" ? m(da, "raioQuina") : 0);
if (Ia.Cinta && Ja === "alto") {
var Oa = m(da, "cintaLargura"), Pa = 0.0015;
[-1, 1].forEach(function (Qa) {
var Ra = Qa * Ka / 2;
Ha.add(k.GALV, u(Qa > 0 ? Ra : Ra - Pa, -Pa, -La / 2 - Pa, Pa, Ma + 2 * Pa, La + 2 * Pa));
Ha.add(k.GALV, u(Qa > 0 ? Ra - Oa : Ra, Ma, -La / 2 - Pa, Oa, Pa, La + 2 * Pa));
Ha.add(k.GALV, u(Qa > 0 ? Ra - Oa : Ra, -Pa, -La / 2 - Pa, Oa, Pa, La + 2 * Pa));
});
}
};
L[da] = function (Ha) { var Ia = Ha.Comprimento, Ja = m(da, "largura"), Ka = []; R(Ka, -Ia / 2, -Ja / 2, Ia / 2, Ja / 2); S(Ka, -Ia / 2, -Ja / 2, Ia / 2, Ja / 2, 0.05); return { linhas: Ka }; };
K[ea] = function (Ha, Ia) {
var Ja = H(Ia), Ka = Math.max(0.2, Ia.Comprimento), La = m(ea, "altura"), Ma = Ia.Espessura;
if (Ja === "baixo") { Ha.add(k.GALV, F([-Ka / 2, La, 0], [Ka / 2, La, 0], J)); return; }
Ha.add(Ia.Material, u(-Ka / 2, 0, -Ma / 2, Ka, La, Ma));
};
L[ea] = function (Ha) { var Ia = Ha.Comprimento, Ja = Ha.Espessura, Ka = []; R(Ka, -Ia / 2, -Ja / 2, Ia / 2, Ja / 2); S(Ka, -Ia / 2, -Ja / 2, Ia / 2, Ja / 2, 0.06); return { linhas: Ka }; };
K[fa] = function (Ha, Ia) {
var Ja = H(Ia), Ka = Ia.Comprimento, La = m(fa, "largura"), Ma = m(fa, "espessura");
if (Ja === "baixo") { Ha.add(k.GALV, F([-Ka / 2, Ma, 0], [Ka / 2, Ma, 0], J)); return; }
Ha.add(Ia.Material, u(-Ka / 2, 0, -La / 2, Ka, Ma, La));
};
L[fa] = function (Ha) { var Ia = Ha.Comprimento, Ja = m(fa, "largura"), Ka = []; R(Ka, -Ia / 2, -Ja / 2, Ia / 2, Ja / 2); Ka.push(-Ia / 2, -Ja / 2, Ia / 2, Ja / 2, -Ia / 2, Ja / 2, Ia / 2, -Ja / 2); return { linhas: Ka }; };
var ha = "ra-andaime-escada", ia = "ra-andaime-marinheiro";
function ja(Ha, Ia, Ja, Ka, La) {
var Ma = m(Ia, "largura"), Na = m(ha, "banzoTuboDiametro") / 2, Oa = m(ha, "banzoParede"), Pa = m(ha, "degrauDiametro") / 2, Qa = m(Ia, "degrauEspacamento"), Ra = Ja.Material, Sa = Ma / 2;
if (La === "baixo") { [-1, 1].forEach(function (Wa) { Ha.add(Ra, F([Wa * Sa, 0, 0], [Wa * Sa, Ka, 0], J)); }); return; }
[-1, 1].forEach(function (Wa) {
Ha.com([Wa * Sa, 0, 0], [], function () { if (La === "alto") Ha.add(Ra, w(Na, Na - Oa, Ka, 20, 0)); else Ha.add(Ra, v(Na, Ka, 10, Na, 0)); });
});
var Ta = Math.max(1, Math.floor((Ka - 0.1) / Qa));
for (var Ua = 0; Ua < Ta; Ua++) {
var Va = 0.15 + Ua * Qa;
Ha.com([-Sa, Va, 0], [["z", -90]], function () { Ha.add(Ra, v(Pa, Ma, I(La, 14, 8), Pa, 0)); });
}
if (La === "alto") [-1, 1].forEach(function (Wa) {
var Xa = 0.025, Ya = 0.0085, Za = [[Wa * Sa, Ka - 0.04, 0], [Wa * Sa, Ka + 0.05, 0]], _a;
for (_a = 1; _a <= 10; _a++) { var $a = Math.PI * _a / 10; Za.push([Wa * Sa, Ka + 0.05 + Math.sin($a) * Xa, -Xa + Math.cos($a) * Xa]); }
Za.push([Wa * Sa, Ka - 0.01, -2 * Xa]);
Ha.add(Ra, B(Za, Ya, 8, true));
});
}
K[ha] = function (Ha, Ia) { ja(Ha, ha, Ia, Math.max(0.5, Ia.Altura), H(Ia)); };
L[ha] = function (Ha) { var Ia = m(ha, "largura"), Ja = m(ha, "banzoTuboDiametro") / 2, Ka = []; Q(Ka, -Ia / 2, 0, Ja, 12); Q(Ka, Ia / 2, 0, Ja, 12); return { linhas: Ka }; };
K[ia] = function (Ha, Ia) {
var Ja = H(Ia), Ka = Math.max(1, Ia.Altura), La = m(ia, "largura"), Ma = m(ia, "arcoDiametro"), Na = m(ia, "arcoFaixaLargura"), Oa = m(ia, "arcoFaixaEspessura"), Pa = m(ia, "arcoEspacamentoVertical");
var Qa = Ia.Material, Ra = Ma / 2, Sa = Math.sqrt(Ra * Ra - (La / 2) * (La / 2)), Ta = Math.asin(La / 2 / Ra) / e;
ja(Ha, ia, Ia, Ka, Ja);
if (Ja === "baixo") return;
for (var Ua = Pa / 2; Ua <= Ka - 0.25; Ua += Pa) {
Ha.com([0, Ua, Sa], [], function () {
Ha.add(Qa, x(Ra - Oa, Ra, -135, 135, Na, I(Ja, 36, 16), true));
[-1, 1].forEach(function (Va) {
var Wa = Va * Ra * Math.sin(135 * e), Xa = Ra * Math.cos(135 * e), Ya = Va * La / 2, Za = -Sa, _a = Ya - Wa, $a = Za - Xa, ab = Math.sqrt(_a * _a + $a * $a);
Ha.com([Wa, 0, Xa], [["y", Math.atan2(_a, $a) / e]], function () { Ha.add(Qa, u(-Oa / 2, -Na / 2, 0, Oa, Na, ab)); });
});
if (Ja === "alto") [-1, 1].forEach(function (Va) {
Ha.com([Va * La / 2, 0, -Sa], [], function () { Ha.add(Qa, w(m(ia, "arcoLuvaEncaixe") / 2, m(ia, "arcoLuvaEncaixe") / 2 - 0.003, 0.05, 16, -0.025)); });
});
});
}
};
L[ia] = function (Ha) {
var Ia = m(ia, "largura"), Ja = m(ha, "banzoTuboDiametro") / 2, Ka = m(ia, "arcoDiametro"), La = Ka / 2, Ma = Math.sqrt(La * La - (Ia / 2) * (Ia / 2)), Na = Math.asin(Ia / 2 / La), Oa = [], Pa, Qa = 28;
Q(Oa, -Ia / 2, 0, Ja, 12); Q(Oa, Ia / 2, 0, Ja, 12);
for (Pa = 0; Pa < Qa; Pa++) { var Ra = (-(Math.PI - Na)) + 2 * (Math.PI - Na) * Pa / Qa, Sa = (-(Math.PI - Na)) + 2 * (Math.PI - Na) * (Pa + 1) / Qa; Oa.push(Math.sin(Ra) * La, Ma + Math.cos(Ra) * La, Math.sin(Sa) * La, Ma + Math.cos(Sa) * La); }
return { linhas: Oa };
};
var ka = "ra-andaime-olhal";
K[ka] = function (Ha, Ia) {
var Ja = H(Ia), Ka = Ia.Material, La = m(ka, "buchaDiametro") / 2, Ma = 0.006, Na = m(ka, "olhalDiametroBarra") / 2, Oa = m(ka, "olhalDiametroInterno") / 2, Pa = Oa + Na;
var Qa = m(ka, "hastesComprimentoTotal"), Ra = m(ka, "hasteRoscadaLivre"), Sa = Ra;
if (Ja === "baixo") { Ha.add(Ka, F([0, 0, -(Qa - Ra)], [0, 0, Ra + 2 * Pa], J)); Ha.add(Ka, G(0.012)); return; }
Ha.com([0, 0, -(Qa - Ra)], [["x", 90]], function () { Ha.add(Ka, v(La, Qa - Ra, I(Ja, 18, 10), La, 0)); });
Ha.com([0, 0, 0], [["x", 90]], function () { Ha.add(Ka, v(Ma, Ra, 12, Ma, 0)); });
Ha.com([0, 0, 0.0], [["x", 90]], function () { Ha.add(Ka, v(0.012, 0.0025, 12, 0.012, 0)); });
Ha.com([0, 0, 0.0025], [["y", 30], ["x", 90]], function () { Ha.add(Ka, A(0.019, 0.01)); });
Ha.com([0, 0, Sa + Pa], [["z", 90]], function () { Ha.add(Ka, D(Pa, Na, I(Ja, 28, 12), I(Ja, 10, 6))); });
};
L[ka] = function (Ha) { var Ia = []; Q(Ia, 0, 0, m(ka, "buchaDiametro") / 2, 10); Ia.push(-0.02, 0, 0.02, 0, 0, -0.02, 0, 0.02); return { linhas: Ia }; };
var la = "ra-andaime-tela";
K[la] = function (Ha, Ia) {
var Ja = H(Ia), Ka = Math.max(0.3, Ia.Largura), La = Math.max(0.3, Ia.Altura), Ma = Ia.Material, Na = i(Ia.Malha, 0.005, m(la, "malhaMaximaNorma")),
Oa = m(la, "fioDiametro"), Pa = 0.03, Qa = 0.0008;
if (Ja === "baixo") { Ha.add(Ma, F([0, La / 2, 0], [Ka, La / 2, 0], J)); return; }
Ha.add(Ma, u(0, 0, -Qa / 2, Ka, Pa, Qa)); Ha.add(Ma, u(0, La - Pa, -Qa / 2, Ka, Pa, Qa));
Ha.add(Ma, u(0, Pa, -Qa / 2, Pa, La - 2 * Pa, Qa)); Ha.add(Ma, u(Ka - Pa, Pa, -Qa / 2, Pa, La - 2 * Pa, Qa));
var Ra = Ka - 2 * Pa, Sa = La - 2 * Pa;
if (Ja === "medio" || Na < 0.01) { Ha.add(Ma, u(Pa, Pa, -Qa / 4, Ra, Sa, Qa / 2)); }
else {
var Ta = Math.max(1, Math.round(Ra / Na)), Ua = Math.max(1, Math.round(Sa / Na)), Va;
for (Va = 0; Va <= Ta; Va++) Ha.add(Ma, u(Pa + Ra * Va / Ta - Oa / 2, Pa, -Qa / 4, Oa, Sa, Qa / 2));
for (Va = 0; Va <= Ua; Va++) Ha.add(Ma, u(Pa, Pa + Sa * Va / Ua - Oa / 2, Qa / 4, Ra, Oa, Qa / 2));
}
if (Ja === "alto") {
var Wa = Math.max(2, Math.round(Ka / 0.5) + 1), Xa;
for (Xa = 0; Xa < Wa; Xa++) { var Ya = 0.04 + (Ka - 0.08) * Xa / (Wa - 1); [Pa / 2, La - Pa / 2].forEach(function (Za) { Ha.com([Ya, Za, 0], [["x", 90]], function () { Ha.add(k.GALV, w(0.006, 0.0035, 0.0016, 12, -0.0008)); }); }); }
}
};
L[la] = function (Ha) { var Ia = Ha.Largura, Ja = [], Ka; for (Ka = 0; Ka < Ia; Ka += 0.08) Ja.push(Ka, 0, Math.min(Ia, Ka + 0.05), 0); return { linhas: Ja }; };
var ma = [];
function na(Ha, Ia, Ja, Ka, La, Ma) {
var Na = { nome: Ha, tipoDado: Ia, escopo: Ma || "tipo", valor: Ja, grupo: Ka || "Dimensões" };
if (La) Na.descricao = La;
return Na;
}
function oa(Ha, Ia, Ja, Ka) { var La = { id: Ha, nome: Ia, valores: Ja || {} }; if (Ka) La.fonte = Ka; return La; }
var pa = na("Nivel_detalhe", "texto", "alto", "Construção", "alto | medio | baixo — o nível de detalhe da vista (Baixo = eixo e ponto no nó; Médio = anel + bloco; Alto = a forma inteira). A peça é a mesma nos três.", "instancia");
var qa = na("Massa_kg", "numero", 0, "Identidade", "Massa da peça em kg para o peso do modelo; 0 = a do catálogo da família (a locação do andaime passa a do catálogo do js/andaime.js)", "instancia");
var ra = " Peça de locação do andaime: fora do orçamento do aço (código de orçamento em branco; a lista de locação é a do js/andaime.js).";
var sa = " Cotas estimadas ficam marcadas em docs/andaime/FAMILIAS-COTAS.md (\"conferir com a peça real\").";
function ta(Ha) {
var Ia = {
id: Ha.id, previa: "modelador", nome: Ha.nome, categoria: "andaime", hospedagem: "livre", geometria: "andaime", andaime: Ha.id, disciplina: "andaime",
descricao: Ha.descricao + (Ha.origem ? " Origem: " + Ha.origem : "") + ra + sa,
parametros: Ha.parametros.concat([pa, qa]), tipos: Ha.tipos,
quantitativo: { unidade: Ha.unidade || "un", quantidade: Ha.quantidade || "1", codigo: "", fonte: "", descricao: (Ha.quantDesc || Ha.nome) + " (locação do andaime)" }
};
ma.push(Ia); if (Ha.massa) M[Ha.id] = Ha.massa;
return Ia;
}
function ua(Ha, Ia, Ja) { return na(Ha, "material", Ia, "Materiais", Ja, "instancia"); }
var va = na("Eixo", "texto", "y", "Construção", "Para onde o tubo aponta: x, y (vertical) ou z", "instancia");
var wa = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6];
function xa(Ha, Ia, Ja) { return Ha.map(function (Ka) { return oa("c" + String(Ka).replace(".", "_"), Ia + " " + String(Ka).replace(".", ",") + " m", { Comprimento: Ka }, Ja); }); }
ta({ id: P, nome: "Tubo de andaime Ø48,3 × 3,0", descricao: "Tubo galvanizado Ø48,3 × 3,0 vazado (boca visível nas pontas, corte reto), comprimento = parâmetro (módulos de 0,25 a 0,50 m, até 6 m).",
origem: "no começo do tubo, no eixo.", parametros: [na("Comprimento", "comprimento", 2.0, "Dimensões", "0,25 a 6,00 m (catálogo)", "instancia"), va, ua("Material", k.GALV, "Aço galvanizado a fogo (camada mín. 55 µm)")],
tipos: xa(wa, "Tubo"), massa: function (Ha) { return l(P, "pesoPorMetro") * Ha.Comprimento; }, unidade: "m", quantidade: "Comprimento", quantDesc: "Tubo de andaime Ø48,3 × 3,0" });
ta({ id: W, nome: "Abraçadeira fixa (90°)", descricao: "Abraçadeira fixa de duas calhas de fita de aço dobrada (uma por tubo), a 90°, com parafuso em U de barra redonda Ø14 e porca sextavada (chave 22 → M14, derivada) por calha.",
origem: "no ponto onde os eixos dos dois tubos se cruzam (a meia distância entre eles).", parametros: [na("Montagem", "texto", "vertical", "Construção", "vertical = tubo 1 em Y (montante); horizontal = os dois tubos horizontais, pino vertical", "instancia"), ua("Material_corpo", k.GRAFITE, "Corpo: aço preto oxidado (foto do catálogo) ou aço galvanizado"), ua("Material_parafuso", k.BICROM, "U e porcas: zincado bicromatizado (amarelo-dourado); a foto do catálogo mostra o U zincado claro — opção \"aço galvanizado\"")],
tipos: [oa("padrao", "Fixa 90° (calha 37 mm)", {}, "docs/andaime/familias-cotas.json")], massa: function () { return l(W, "pesoBrastub"); }, quantDesc: "Abraçadeira fixa" });
ta({ id: X, nome: "Abraçadeira giratória", descricao: "Duas calhas ligadas por um pino central que giram uma sobre a outra em qualquer ângulo (0 a 360°), cada uma com seu parafuso em U e porca.",
origem: "no pino central (a meia distância entre os eixos dos tubos).", parametros: [na("Angulo", "angulo", 90, "Dimensões", "Ângulo do tubo 2 a partir do tubo 1 (Y), no plano XY: 90° = perpendicular; 45° = diagonal", "instancia"), na("Montagem", "texto", "vertical", "Construção", "vertical | horizontal", "instancia"), ua("Material_corpo", k.GRAFITE, "Corpo: aço preto oxidado ou galvanizado"), ua("Material_parafuso", k.BICROM, "U e porcas: zincado bicromatizado")],
tipos: [oa("a90", "Giratória 90°", {}, "docs/andaime/familias-cotas.json"), oa("a60", "Giratória 60°", { Angulo: 60 }), oa("a45", "Giratória 45°", { Angulo: 45 }), oa("a30", "Giratória 30°", { Angulo: 30 })], massa: function () { return l(X, "pesoBrastub"); }, quantDesc: "Abraçadeira giratória" });
ta({ id: Z, nome: "Abraçadeira de rodapé", descricao: "Presilha de chapa dobrada: C de ~270° em volta do tubo, fechado por um parafuso M14 com porca, com a aba plana vertical que segura a tábua do rodapé. SEM ficha de fabricante: forma por analogia, conferir com a peça real.",
origem: "no eixo do tubo, na meia altura da aba; a aba sai em +X.", parametros: [ua("Material_corpo", k.GALV, "Chapa galvanizada clara (foto do catálogo)"), ua("Material_parafuso", k.BICROM, "Parafuso zincado")],
tipos: [oa("padrao", "Presilha de rodapé", {})], massa: function () { return l(Z, "peso"); }, quantDesc: "Abraçadeira de rodapé" });
ta({ id: _, nome: "Luva de emenda", descricao: "Luva de emenda externa: duas meias-canas de ~72 mm sobre cada tubo (junta de 4 mm no meio), com o rabo plano lateral e dois parafusos M14.",
origem: "no meio da junta, no eixo.", parametros: [va, ua("Material_corpo", k.GRAFITE, "Aço preto oxidado (foto do catálogo)"), ua("Material_parafuso", k.BICROM, "Parafusos e porcas")],
tipos: [oa("padrao", "Luva 148 mm", {})], massa: function () { return l(_, "pesoBrastub"); }, quantDesc: "Luva de emenda" });
ta({ id: $, nome: "Base regulável (sapata ajustável)", descricao: "Placa 120 × 120 × 8, haste roscada Ø1½\" com filete e porca borboleta de duas asas; a altura da porca (altura de rosca) é parâmetro.",
origem: "no centro da face de baixo da placa.", parametros: [na("Altura_rosca", "comprimento", 0.10, "Dimensões", "Altura da face de baixo da porca borboleta acima da placa (0 a 0,40 m)", "instancia"), na("Altura_total", "comprimento", 0.50, "Dimensões", "Altura total da base (catálogo: 0,50 m, curso de 0,33 m)", "instancia"), ua("Material", k.GALV, "Aço galvanizado")],
tipos: [oa("padrao", "Regulável 0,50 m", {}, "docs/andaime/familias-cotas.json")], massa: function () { return l($, "pesoBrastub"); }, quantDesc: "Base regulável" });
ta({ id: aa, nome: "Base fixa (placa com pino)", descricao: "Placa 120 × 120 × 8 com tubo curto vazado soldado no centro (entra no montante). Sem rosca.",
origem: "no centro da face de baixo da placa.", parametros: [ua("Material", k.GALV, "Aço galvanizado")], tipos: [oa("padrao", "Fixa 0,10 m", {})], massa: function () { return l(aa, "pesoBrastub"); }, quantDesc: "Base fixa" });
ta({ id: ca, nome: "Rodízio Ø150 com trava", descricao: "Roda Ø150 × 50,8 com banda de borracha, garfo giratório com platina e rolamento, tubo de encaixe Ø38,1 e trava de pé.",
origem: "no piso, sob o eixo do giro; a roda rola em Z.", parametros: [ua("Material", k.GALV, "Aço galvanizado"), ua("Material_banda", k.BORRACHA, "Banda: borracha preta (padrão); a foto do catálogo mostra poliuretano laranja")],
tipos: [oa("padrao", "Rodízio simples 0,345 m", {})], massa: function () { return l(ca, "peso"); }, quantDesc: "Rodízio com trava" });
ta({ id: da, nome: "Pranchão de madeira", descricao: "Tábua 0,30 × 0,038 × C (NR-34/apostila; o catálogo de um fabricante nacional vende 0,30 × 0,030), quinas levemente arredondadas, cinta de aço nas duas cabeças.",
origem: "no piso (face de baixo), no centro; comprimento em X.", parametros: [na("Comprimento", "comprimento", 2.0, "Dimensões", "1,00 a 3,00 m em módulos de 0,25 m", "instancia"), na("Espessura", "comprimento", 0.038, "Dimensões", "0,038 (NR-34); a opção de catálogo nacional é 0,030", "instancia"), na("Cinta", "simnao", true, "Construção", "Cinta de aço nas duas cabeças", "instancia"), ua("Material", k.PINUS, "Madeira serrada (laranja-mel da foto do catálogo)")],
tipos: [oa("c1", "Pranchão 1,00 m", { Comprimento: 1 }), oa("c15", "Pranchão 1,50 m", { Comprimento: 1.5 }), oa("c2", "Pranchão 2,00 m", { Comprimento: 2 }), oa("c25", "Pranchão 2,50 m", { Comprimento: 2.5 }), oa("c3", "Pranchão 3,00 m", { Comprimento: 3 })],
massa: function (Ha) { return l(da, "peso") * Ha.Comprimento; }, quantDesc: "Pranchão de madeira" });
ta({ id: ea, nome: "Rodapé de madeira", descricao: "Tábua de pé 0,20 (altura) × 0,025 × C, mínimo de 0,15 m pela norma; o mercado usa também 0,020.",
origem: "no piso, no centro; comprimento em X.", parametros: [na("Comprimento", "comprimento", 2.0, "Dimensões", null, "instancia"), na("Espessura", "comprimento", 0.025, "Dimensões", "0,025 padrão; opção de mercado 0,020", "instancia"), ua("Material", k.PINUS, "Madeira serrada")],
tipos: [oa("c2", "Rodapé 2,00 m", {}), oa("c1", "Rodapé 1,00 m", { Comprimento: 1 }), oa("c3", "Rodapé 3,00 m", { Comprimento: 3 })], massa: function (Ha) { return 790 * Ha.Comprimento * m(ea, "altura") * Ha.Espessura; }, quantDesc: "Rodapé de madeira" });
ta({ id: fa, nome: "Calço de madeira", descricao: "Bloco 0,30 × 0,038 × 0,50 deitado no chão, sob a placa de base (a placa fica centrada).",
origem: "no piso, no centro; comprimento em X.", parametros: [na("Comprimento", "comprimento", 0.5, "Dimensões", null, "instancia"), ua("Material", k.EUC, "Madeira de eucalipto (cor estimada)")], tipos: [oa("padrao", "Calço 0,50 m", {})],
massa: function (Ha) { return 9.0 * Ha.Comprimento; }, quantDesc: "Calço de madeira" });
ta({ id: ha, nome: "Escada de mão do andaime", descricao: "Dois banzos tubulares Ø31,75 × 1,5 a 0,40 m, degraus Ø25 a cada 0,275 m e dois ganchos em J no topo.",
origem: "no meio da largura, no pé; o plano da escada é XY; os ganchos vão para −Z.", parametros: [na("Altura", "comprimento", 2.0, "Dimensões", null, "instancia"), ua("Material", k.GALV, "Aço galvanizado (ou alumínio)")],
tipos: [oa("h2", "Escada 2,00 m", {}), oa("h3", "Escada 3,00 m", { Altura: 3 }), oa("h4", "Escada 4,00 m", { Altura: 4 })], massa: function (Ha) { return l(ha, "pesoEscada2m") * Ha.Altura / 2; }, quantDesc: "Escada de mão" });
ta({ id: ia, nome: "Escada marinheiro com arcos", descricao: "Banzos e degraus como a escada de mão, mais os arcos de proteção (tira chata Ø0,725 aberta do lado da escada) a cada ~1 m.",
origem: "no meio da largura, no pé; os arcos saem para +Z.", parametros: [na("Altura", "comprimento", 2.0, "Dimensões", "Módulo de 2,00 m", "instancia"), ua("Material", k.GALV, "Aço galvanizado")],
tipos: [oa("m2", "Marinheiro módulo 2,00 m", {}), oa("m4", "Marinheiro 4,00 m", { Altura: 4 })], massa: function (Ha) { return l(ia, "pesoEscada2m") * Ha.Altura / 2 + l(ia, "arcoPesoAberto") * Math.max(0, Math.floor((Ha.Altura - 0.25 - 0.5) / 1.0) + 1); }, quantDesc: "Escada marinheiro" });
ta({ id: ka, nome: "Olhal parabolt (ancoragem)", descricao: "Chumbador parabolt: bucha de expansão Ø12,7, haste M12 com porca e arruela e o olhal fechado Ø23 de barra Ø8. SEM peso de fonte (massa 0).",
origem: "na face da parede; a haste sai em +Z.", parametros: [ua("Material", k.BICROM, "Aço zincado (prata) ou bicromatizado (dourado)")], tipos: [oa("padrao", "Parabolt M12 1/2\"", {})], massa: null, quantDesc: "Olhal de ancoragem" });
ta({ id: la, nome: "Tela de proteção (painel)", descricao: "Painel plano de tela de polietileno com malha ≤ 25 mm (NBR 6494 3.2.4.1), bainha reforçada nas 4 bordas e ilhoses; semitransparente.",
origem: "no canto de baixo à esquerda, no plano XY.", parametros: [na("Largura", "comprimento", 2.0, "Dimensões", "O vão do andaime", "instancia"), na("Altura", "comprimento", 1.2, "Dimensões", "1,20 m (estimada) ou até o piso seguinte", "instancia"), na("Malha", "comprimento", 0.025, "Dimensões", "Máx. 0,025 m (NBR 6494 3.2.4.1); abaixo de 0,010 vira plano", "instancia"), ua("Material", k.TELA, "Polietileno verde (opção \"tela pe laranja\")")],
tipos: [oa("v2", "Painel 2,00 × 1,20", {}), oa("v25", "Painel 2,50 × 1,20", { Largura: 2.5 }), oa("v3", "Painel 3,00 × 1,20", { Largura: 3 })], unidade: "m2", quantidade: "Largura*Altura",
massa: function (Ha) { return l(la, "gramatura") / 1000 * Ha.Largura * Ha.Altura; }, quantDesc: "Tela de proteção" });
var ya = { Eixo: "y", Montagem: "vertical" };
function za(Ha, Ia, Ja, Ka) {
var La = Ha.andaime || Ha.id, Ma = K[La];
if (!Ma && String(La).indexOf("ra-andaime-m-") === 0) { var Na = a.FamiliasAndaimeM || b("FamiliasAndaimeM", "familiasandaimem.js"); if (Na && Na.completar) return Na.completar(Ha, Ia, Ja, Ka); }
if (!Ma || !c) { Ka.ok = false; Ka.erros = (Ka.erros || []).concat(["o gerador de andaime \"" + La + "\" não carregou"]); return Ka; }
var Oa = {}, Pa = Ka.valores || {};
Object.keys(Pa).forEach(function (Ta) { Oa[Ta] = Pa[Ta]; });
if (Oa.Eixo != null) Oa.Eixo = Oa.Eixo === "x" || Oa.Eixo === "z" ? Oa.Eixo : "y";
if (Oa.Montagem != null) Oa.Montagem = Oa.Montagem === "horizontal" ? "horizontal" : "vertical";
var Qa = c.cena(), Ra = new s(Qa);
try { Ma(Ra, Oa); } catch (Ta) { Ka.ok = false; Ka.erros = (Ka.erros || []).concat(["andaime \"" + Ha.nome + "\": " + Ta.message]); return Ka; }
Ka.solidos = Qa.solidos(La.replace(/^ra-/, "") + ":");
Ka.caixa = Qa.env ? { x0: Qa.env.x0, y0: Qa.env.y0, z0: Qa.env.z0, x1: Qa.env.x1, y1: Qa.env.y1, z1: Qa.env.z1 } : null;
Ka.mob = { triangulos: Qa.triangulos(), pecas: Ka.solidos.length };
Ka.nivelDetalhe = H(Oa);
Ka.partesMoveis = []; Ka.errosPartes = [];
var Sa = M[La];
Ka.massa = h(Oa.Massa_kg, 0) > 0 ? Oa.Massa_kg : (Sa ? Math.round(Sa(Oa) * 1000) / 1000 : 0);
if (L[La]) { try { Ka.simboloPlanta = L[La](Oa); } catch (Ta) { } }
return Ka;
}
function Aa(Ha) { return JSON.parse(JSON.stringify(Ha)); }
function Ba() {
var Ha = a.FamiliasRA || b("FamiliasRA", "familiasra.js");
if (Ha && Ha.registrar) Ha.registrar(Aa(ma));
}
var Ca = {};
function Da(Ha) { var Ia = j[String(Ha).toLowerCase()]; if (!Ia) return "#9a9a9a"; return "#" + ("000000" + Ia.cor.toString(16)).slice(-6); }
function Ea(Ha, Ia, Ja) {
var Ka = a.Familia, La = null, Ma;
for (Ma = 0; Ma < ma.length; Ma++) if (ma[Ma].id === Ha) La = ma[Ma];
if (!La || !Ka || !c || !a.document) return "";
var Na = Ia || (La.tipos[0] || {}).id, Oa = Ha + "|" + Na + "|" + (Ja || 96);
if (Ca[Oa] != null) return Ca[Oa];
var Pa = Ka.avaliar(La, Na, {});
Ca[Oa] = Pa && Pa.ok ? c.miniatura(Pa.solidos, Ja || 96, Da) : "";
return Ca[Oa];
}
Ba();
var Fa = { Kit: s, tri: t, rotM: o, mulM: p, aplM: q, colsM: r, caixa: u, cilindro: v, tuboOco: w, setor: x, prismaConvexo: y, retArredondado: z, porca: A, varrer: B,
densificar: C, toroY: D, torno: E, linhaFina: F, octaedro: G, nivelDe: H, segs: I, circ: Q, ret: R, hachura: S, LIN_R: J, PBR: j, MAT: k };
var Ga = {
_prim: Fa,
IDS: ma.map(function (Ha) { return Ha.id; }), PBR: j, MAT: k, lista: function () { return Aa(ma); },
completar: za, miniatura: Ea, cota: l, _dados: function () { return d; },
avaliar: function (Ha, Ia, Ja) {
var Ka = a.Familia || b("Familia", "familia.js"), La = null, Ma;
for (Ma = 0; Ma < ma.length; Ma++) if (ma[Ma].id === Ha) La = ma[Ma];
if (!La || !Ka) return null;
return Ka.avaliar(La, Ja || (La.tipos[0] || {}).id, Ia || {});
}
};
a.FamiliasAndaime = Ga;
if (typeof module !== "undefined" && module.exports) module.exports = Ga;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
