/*RA:d10a9303d797f682853c84c746952ffc:35b53ab7c5b0eea5f0571a7fd35dbabe*/
(function (a) {
"use strict";
function b(Ca, Da) { if (a[Ca]) return a[Ca]; if (typeof require === "function") { try { return require(Da); } catch (Ea) {} } return null; }
function c(Ca) { return JSON.parse(JSON.stringify(Ca)); }
var d = "hid-sifao-garrafa", e = "hid-sifao-flexivel", f = "hid-valvula-escoamento", g = "hid-engate-flexivel";
var h = "Metal cromado", i = "Inox", j = "Branco", k = "Preto", l = "Cinza claro", m = "Cinza escuro", n = "Latão", o = "Plástico", p = "Metal";
var q = "https://api.aecweb.com.br/cls/catalogos/docol/catalogo_geral_de_produtos.pdf";
var r = "https://www.docol.com.br/";
function s() { var Ca = b("HidLouca", "./hidlouca.js"); return Ca ? Ca._f : null; }
function t(Ca, Da, Ea, Fa, Ga) { return { id: Da, nome: Ea, material: Fa, acessorio: !!Ga, m: Ca.Malha() }; }
function u(Ca) { return Ca.N >= 32 ? 24 : (Ca.N >= 20 ? 14 : 10); }
function v(Ca, Da, Ea) { return Ca < Da ? Da : (Ca > Ea ? Ea : Ca); }
function w(Ca, Da) { var Ea = Da[0] - Ca[0], Fa = Da[1] - Ca[1], Ga = Da[2] - Ca[2]; return Math.sqrt(Ea * Ea + Fa * Fa + Ga * Ga); }
function x(Ca, Da, Ea, Fa, Ga, Ha) {
var Ia = [Fa[0] - Ea[0], Fa[1] - Ea[1], Fa[2] - Ea[2]], Ja = w(Ea, Fa), Ka = Math.min(Ga * 0.12, Ja * 0.15, 0.0012);
if (!(Ja > 1e-5)) return;
Ca.torno(Da, [[0, 0], [Ga - Ka, 0, 1], [Ga, Ka, 1], [Ga, Ja - Ka, 1], [Ga - Ka, Ja, 1], [0, Ja]], Ha, { c: Ea, eixo: Ia });
}
function y(Ca, Da, Ea, Fa, Ga, Ha, Ia, Ja, Ka, La) {
if (La) { Ca.torno(Da, [[0, 0], [Ha, 0, 1], [Ha, Ga, 1], [0, Ga]], Ka, { c: Ea, eixo: Fa }); return; }
var Ma = [[0, 0]], Na = Math.max(2, Math.floor(Ga / Ia)), Oa = Ga / Na, Pa;
Ma.push([Ha - Ja, 0, 1]);
for (Pa = 0; Pa < Na; Pa++) { Ma.push([Ha, Oa * Pa + Oa * 0.5, 1]); Ma.push([Ha - Ja, Oa * Pa + Oa, 1]); }
Ma.push([0, Ga]);
Ca.torno(Da, Ma, Ka, { c: Ea, eixo: Fa });
}
function z(Ca, Da, Ea, Fa, Ga, Ha, Ia, Ja) {
if (Ja.N < 32) return;
var Ka, La, Ma, Na, Oa = Math.sqrt(Fa[0] * Fa[0] + Fa[1] * Fa[1] + Fa[2] * Fa[2]), Pa = [Fa[0] / Oa, Fa[1] / Oa, Fa[2] / Oa];
Ma = Math.abs(Pa[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
Na = [Pa[1] * Ma[2] - Pa[2] * Ma[1], Pa[2] * Ma[0] - Pa[0] * Ma[2], Pa[0] * Ma[1] - Pa[1] * Ma[0]];
for (Ka = 0; Ka < Ia; Ka++) {
La = 2 * Math.PI * Ka / Ia;
var Qa = [Ea[0] + Ga * (Ma[0] * Math.cos(La) + Na[0] * Math.sin(La)), Ea[1] + Ga * (Ma[1] * Math.cos(La) + Na[1] * Math.sin(La)), Ea[2] + Ga * (Ma[2] * Math.cos(La) + Na[2] * Math.sin(La))];
Ca.tubo(Da, [Qa, [Qa[0] + Pa[0] * Ha, Qa[1] + Pa[1] * Ha, Qa[2] + Pa[2] * Ha]], 0.0006, 5, { rc: 0 });
}
}
function A(Ca, Da, Ea, Fa, Ga, Ha, Ia, Ja) { return Ca.anelRR(Da, Ea, Fa, Ga, Ha, Ia, Ja).map(function (Ka) { return [Ka[0], Ka[2], Ka[1]]; }); }
function B(Ca, Da) {
var Ea = s(), Fa = Math.round(Ca.forma), Ga = u(Da), Ha = Ca.Zc, Ia = Ca.Fundo, Ja = Ca.Alt, Ka = [], La;
var Ma = t(Ea, "copo", "Copo do sifão", h), Na = t(Ea, "bocal", "Bocal da saída", Fa === 3 ? h : l), Oa = t(Ea, "tubo", "Tubo de saída", h),
Pa = t(Ea, "canopla", "Canopla", h), Qa = t(Ea, "entrada", "Tubo e porca de entrada", h), Ra = t(Ea, "rasgos", "Rasgos do copo", k, true);
var Sa = Ma.m, Ta = Qa.m, Ua = Ca.Ec, Va = 0.01905, Wa = 0.0111, Xa, Ya, Za;
var _a = [0, 1, 0];
function $a(rb, sb, tb, ub, vb) { Ea.torno(rb, [[0, 0], [ub - 0.0006, 0, 1], [ub, 0.0006, 1], [ub, tb - sb - 0.0006, 1], [ub - 0.0006, tb - sb, 1], [0, tb - sb]], vb || Ga, { c: [0, sb, Ha], eixo: _a }); }
if (Fa === 2) {
var ab = Da.N >= 32 ? 3 : 1, bb = 0.0295, cb = 0.02875, db = 0.1227;
Ea.loft(Sa, [Ea.anelRR(-Ia, 0, Ha, bb - 0.0015, bb - 0.0015, 0.002, ab), Ea.anelRR(-Ia + 0.0015, 0, Ha, bb, bb, 0.0025, ab), Ea.anelRR(-Ia + db - 0.001, 0, Ha, cb, cb, 0.0025, ab), Ea.anelRR(-Ia + db, 0, Ha, cb - 0.001, cb - 0.001, 0.002, ab)]);
var eb = -Ia + db;
$a(Sa, eb, eb + 0.0033, 0.0244);
$a(Ta, eb + 0.0033, eb + 0.0188, 0.0165);
z(Ea, Ta, [0, eb + 0.0038, Ha], _a, 0.0164, 0.0144, 40, Da);
x(Ea, Ta, [0, eb + 0.018, Ha], [0, Ja - 0.0105, Ha], Wa, Ga);
$a(Ta, Ja - 0.0105, Ja, 0.01675);
z(Ea, Ta, [0, Ja - 0.0102, Ha], _a, 0.01665, 0.0099, 40, Da);
Ea.caixaR(Ra.m, { x0: cb - 0.001, x1: cb + 0.0007, y0: eb - 0.0135, y1: eb - 0.0095, z0: Ha - 0.0042, z1: Ha + 0.0042, r: 0.0002, rad: 0.0003 }, { k: 1, kv: 1 });
Ya = Ha - bb + 0.003; Za = Ha - 0.045; Xa = 0.0227;
} else if (Fa === 3) {
Ea.torno(Sa, [[0, 0], [0.0132, 0], [0.0188, 0.0015], [0.0226, 0.0055], [0.024, 0.011, 1], [0.024, 0.0505, 1], [0.027, 0.0512, 1], [0.0163, 0.1065, 1], [0.015, 0.107, 1], [0, 0.107]], Da.N, { c: [0, -Ia, Ha], eixo: _a });
var fb = -Ia + 0.107;
y(Ea, Ta, [0, fb, Ha], _a, 0.0063, 0.014, 0.0018, 0.0008, Ga, Da.N < 32);
$a(Ta, fb + 0.0063, fb + 0.0163, 0.0165);
x(Ea, Ta, [0, fb + 0.016, Ha], [0, Ja - 0.01, Ha], Wa, Ga);
if (Ja - 0.117 > fb + 0.0163) $a(Ta, Ja - 0.117, Ja - 0.107, 0.0165);
$a(Ta, Ja - 0.01, Ja, 0.0165);
Ya = Ha - 0.006; Za = Ha - 0.037;
x(Ea, Sa, [0, 0, Ya], [0, 0, Za], 0.0215, Ga);
Ea.torno(Na.m, [[0, 0], [0.0238, 0, 1], [0.0245, 0.0008, 1], [0.0245, 0.0092, 1], [0.0238, 0.01, 1], [0, 0.01]], Ga, { c: [0, 0, Za], eixo: [0, 0, -1] });
z(Ea, Na.m, [0, 0, Za - 0.001], [0, 0, -1], 0.0244, 0.008, 48, Da);
Za = Za - 0.01;
} else {
var gb = 0.124, hb = 0.0254;
Ea.torno(Sa, [[0, 0], [hb - 0.002, 0, 1], [hb, 0.002, 1], [hb, gb - 0.001, 1], [hb - 0.001, gb, 1], [0, gb]], Da.N, { c: [0, -Ia, Ha], eixo: _a });
var ib = -Ia + gb;
$a(Sa, ib, ib + 0.003, 0.025);
$a(Ta, ib + 0.003, ib + 0.0156, 0.0164, 6);
x(Ea, Ta, [0, ib + 0.015, Ha], [0, Ja - 0.0105, Ha], Wa, Ga);
$a(Ta, Ja - 0.0105, Ja, 0.01725);
z(Ea, Ta, [0, Ja - 0.0102, Ha], _a, 0.01715, 0.0099, 40, Da);
var jb = [[0.0044, 0.0044, 0.008], [0.0026, 0.0155, 0.0068]];
for (La = 0; La < jb.length; La++) {
var kb = jb[La][0], lb = ib - jb[La][1], mb = jb[La][2], nb = Math.sqrt(hb * hb - kb * kb);
Ea.caixaR(Ra.m, { x0: nb - 0.0012, x1: nb + 0.0005, y0: lb - 0.0019, y1: lb + 0.0019, z0: Ha + kb - mb / 2, z1: Ha + kb + mb / 2, r: 0.0002, rad: 0.0003 }, { k: 1, kv: 1 });
}
Ya = Ha - hb + 0.004; Za = Ha - hb - 0.0196; Xa = 0.0227;
}
if (Fa !== 3) Ea.torno(Na.m, [[0, 0], [Xa - 0.0006, 0, 1], [Xa, 0.0006, 1], [Xa, Ya - Za - 0.0006, 1], [Xa - 0.0006, Ya - Za, 1], [0, Ya - Za]], Ga, { c: [0, 0, Za], eixo: [0, 0, 1] });
x(Ea, Oa.m, [0, 0, Ua - 0.003], [0, 0, Za + 0.003], Va, Ga);
if (Fa === 2) {
var ob = Ca.Cn / 2;
Ea.loft(Pa.m, [A(Ea, 0, 0, 0, ob, ob, 0.002, Da.N >= 32 ? 3 : 1), A(Ea, Ua - 0.001, 0, 0, ob, ob, 0.002, Da.N >= 32 ? 3 : 1), A(Ea, Ua, 0, 0, ob - 0.001, ob - 0.001, 0.0016, Da.N >= 32 ? 3 : 1)]);
} else {
var pb = Ca.Cn / 2;
var qb = Fa === 1 ? [[0, 0], [pb, 0, 1], [pb, Ua * 0.66], [pb * 0.94, Ua * 0.93], [pb * 0.82, Ua, 1], [0, Ua]]
: [[0, 0], [pb, 0, 1], [pb, Ua - 0.003], [pb - 0.0009, Ua - 0.0009], [pb - 0.003, Ua, 1], [0, Ua]];
Ea.torno(Pa.m, qb, Da.N, { c: [0, 0, 0], eixo: [0, 0, 1] });
}
Ka.push(Ma, Na, Oa, Pa, Qa);
if (Ra.m.f.length) Ka.push(Ra);
return Ka;
}
var C = [[0.0255, 0.0386], [0.024, 0.02], [0.02, 0.026], [0.019, 0.019], [0.0183, 0.008], [0.016, 0.015]];
var D = 0.056;
var E = 0.0324, F = 0.05, G = 0.045, H = 0.02125, I = 0.0162, J = 0.0085;
function K(Ca) { return Ca >= 50 ? C : C.slice(2); }
function L(Ca) { var Da = 0, Ea; for (Ea = 0; Ea < Ca.length; Ea++) Da += Ca[Ea][1]; return Da; }
function M(Ca) {
var Da = L(K(Ca.Dn)), Ea = Math.max(Ca.Dist, Da + 0.075), Fa = Math.max(Ca.Alt, 0.04), Ga = -(F + E), Ha = [], Ia, Ja;
var Ka = Math.min(0.04, (Ea - Da) / 3), La = Math.max(Da, Ea - D - Ka), Ma = La + Ka, Na = Ea - Ma, Oa = Math.min(Na / 2, 0.04, -Ga - Ka), Pa = 10;
function Qa(Ra, Sa) { var Ta = Ha[Ha.length - 1]; if (!Ta || w(Ta, [0, Ra, Sa]) > 1e-5) Ha.push([0, Ra, Sa]); }
Qa(0, Da);
for (Ia = 0; Ia <= Pa; Ia++) { Ja = (Math.PI / 2) * Ia / Pa; Qa(-Ka + Ka * Math.cos(Ja), La + Ka * Math.sin(Ja)); }
Qa(Ga + Oa, Ma);
for (Ia = 1; Ia <= Pa; Ia++) { Ja = (Math.PI / 2) * Ia / Pa; Qa(Ga + Oa - Oa * Math.sin(Ja), Ma + Oa - Oa * Math.cos(Ja)); }
Qa(Ga, Ea - Oa);
for (Ia = 1; Ia <= Pa; Ia++) { Ja = (Math.PI / 2) * Ia / Pa; Qa(Ga + Oa - Oa * Math.cos(Ja), Ea - Oa + Oa * Math.sin(Ja)); }
Qa(Math.max(Ga + Oa + 0.004, Fa - G), Ea);
return { pts: Ha, Ls: Da, D: Ea, yb: Ga, rf: Oa, z1: Ma, vao: Na, Alt: Math.max(Ga + Oa + 0.004, Fa - G) + G };
}
function N(Ca) { var Da = 0, Ea; for (Ea = 1; Ea < Ca.length; Ea++) Da += w(Ca[Ea - 1], Ca[Ea]); return Da; }
function O(Ca) { var Da = M(Ca); return Da.Ls + N(Da.pts) + G; }
function P(Ca, Da) {
var Ea = N(Ca), Fa = Math.max(2, Math.round(Ea / Da)), Ga = Ea / Fa, Ha = [Ca[0]], Ia = 1, Ja = 0, Ka;
for (Ka = 1; Ka < Fa; Ka++) {
var La = Ga * Ka;
while (Ia < Ca.length - 1 && Ja + w(Ca[Ia - 1], Ca[Ia]) < La) { Ja += w(Ca[Ia - 1], Ca[Ia]); Ia++; }
var Ma = w(Ca[Ia - 1], Ca[Ia]), Na = Ma > 1e-9 ? (La - Ja) / Ma : 0;
Ha.push([Ca[Ia - 1][0] + (Ca[Ia][0] - Ca[Ia - 1][0]) * Na, Ca[Ia - 1][1] + (Ca[Ia][1] - Ca[Ia - 1][1]) * Na, Ca[Ia - 1][2] + (Ca[Ia][2] - Ca[Ia - 1][2]) * Na]);
}
Ha.push(Ca[Ca.length - 1]);
return Ha;
}
function Q(Ca, Da) {
var Ea = s(), Fa = Da.N >= 32 ? 14 : (Da.N >= 20 ? 10 : 8), Ga = M(Ca), Ha = [];
var Ia = t(Ea, "corrugado", "Tubo corrugado", j), Ja = t(Ea, "bocal", "Bocal de saída em degraus", j), Ka = t(Ea, "porca", "Porca de entrada", j),
La = t(Ea, "trava", "Trava do fecho hídrico", j, true);
var Ma = K(Ca.Dn), Na = 0, Oa;
for (Oa = 0; Oa < Ma.length; Oa++) { x(Ea, Ja.m, [0, 0, Na], [0, 0, Na + Ma[Oa][1] + 0.0008], Ma[Oa][0], Fa + 4); Na += Ma[Oa][1]; }
if (Da.N >= 20) {
var Pa = Da.N >= 32 ? J : J * 2, Qa = P(Ga.pts, Pa / 3);
Ea.tubo(Ia.m, Qa, H, Fa, { rc: 0, up: [1, 0, 0], raio: function (_a, $a) { return _a === 0 || _a === $a - 1 || _a % 3 === 0 ? I : H; } });
} else Ea.tubo(Ia.m, P(Ga.pts, 0.02), 0.019, Fa, { rc: 0, up: [1, 0, 0] });
var Ra = Ga.Alt - G, Sa = Ga.D;
x(Ea, Ka.m, [0, Ra - 0.002, Sa], [0, Ra + 0.012, Sa], 0.0183, Fa + 4);
x(Ea, Ka.m, [0, Ra + 0.0115, Sa], [0, Ra + 0.0232, Sa], 0.016, Fa + 4);
x(Ea, Ka.m, [0, Ra + 0.023, Sa], [0, Ga.Alt - 0.003, Sa], 0.0268, Fa + 4);
x(Ea, Ka.m, [0, Ga.Alt - 0.0032, Sa], [0, Ga.Alt, Sa], 0.0265, Fa + 4);
if (Da.N >= 20) for (Oa = 0; Oa < 4; Oa++) { var Ta = Math.PI / 4 + Math.PI / 2 * Oa, Ua = 0.0262 * Math.cos(Ta), Va = 0.0262 * Math.sin(Ta); x(Ea, Ka.m, [Ua, Ra + 0.025, Sa + Va], [Ua, Ga.Alt - 0.006, Sa + Va], 0.0022, 6); }
Ha.push(Ia, Ja, Ka);
if (Ga.vao <= 0.0705) {
var Wa = -0.016, Xa = [Ga.z1, Ga.D];
var Ya = 0.0285;
for (Oa = 0; Oa < 2; Oa++) Ea.torno(La.m, [[H - 0.0008, -0.0038], [Ya, -0.0038, 1], [Ya, 0.0038, 1], [H - 0.0008, 0.0038, 1]], Fa + 2, { c: [0, Wa, Xa[Oa]], eixo: [0, 1, 0], fechado: true });
x(Ea, La.m, [0, Wa, Ga.z1 + H + 0.001], [0, Wa, Ga.D - H - 0.001], 0.0038, 8);
var Za = (Ga.z1 + Ga.D) / 2;
x(Ea, La.m, [0, Wa - 0.03, Za], [0, Wa + 0.019, Za], 0.0032, 8);
Ea.torno(La.m, [[0, 0], [0.0032, 0, 1], [0.0012, 0.005, 1], [0, 0.005]], 8, { c: [0, Wa + 0.0188, Za], eixo: [0, 1, 0] });
Ha.push(La);
}
return Ha;
}
var R = {
1: { rosca: [-26.4, -10], r: 15.1, paraf: -72.4, rp: 2.45, corpo: n, pino: k,
sob: [[0, -10.4], [15.1, -10, 1], [20.9, -6.9, 1], [20.9, -2.1, 1], [26, -1.3], [29.6, -0.2, 1], [0, -0.2]] },
2: { rosca: [-23.2, -3.4], r: 15.1, paraf: -70.2, rp: 2.4, corpo: j, pino: p,
sob: [[0, -3.8], [15.1, -3.4, 1], [27.6, -1.5, 1], [27.6, 0.2, 1], [0, 0.2]] },
3: { rosca: [-30.4, -10.8], r: 15, paraf: -63.4, rp: 2.3, corpo: j, pino: p,
sob: [[0, -11.2], [15, -10.8, 1], [24, -7.6, 1], [28.5, -5.4], [30.5, -3.2, 1], [30.5, 0.2, 1], [0, 0.2]] }
};
function S(Ca) { return Ca / 1000; }
function T(Ca) { return Ca.map(function (Da) { return Da[2] ? [S(Da[0]), S(Da[1]), 1] : [S(Da[0]), S(Da[1])]; }); }
function U(Ca, Da) {
var Ea = s(), Fa = Math.round(Ca.forma), Ga = Da.N, Ha = Da.N >= 32 ? 10 : 6, Ia = [], Ja = [0, 1, 0];
function Ka(bb, cb, db) { Ea.torno(bb.m, T(cb), db || Ga, { c: [0, 0, 0], eixo: Ja }); }
if (Fa === 4) return V(Ea, Ca, Da);
var La = R[Fa] || R[1];
function Ma(bb, cb, db) {
Ka(Na, bb);
Ka(Ta, cb.concat([[27.6, db, 1], [14.2, db, 1], [13.6, db - 0.9, 1], [12.2, db - 0.9, 1], [11.6, db, 1], [0, db]]));
Ea.torno(Oa.m, T([[12.25, db - 0.92, 1], [13.55, db - 0.92, 1], [13.55, db - 0.62, 1], [12.25, db - 0.62, 1]]), Ga, { c: [0, 0, 0], eixo: Ja, fechado: true });
Ka(Pa, [[0, db - 0.1], [5.4, db], [2.5, db + 0.6], [2.5, db + 1.9, 1], [5.2, db + 6.4, 1], [5.2, db + 10.4, 1], [2.4, db + 12, 1], [0, db + 12]], Da.N >= 20 ? 20 : 10);
}
var Na = t(Ea, "colo", "Colo do tampão", m), Oa = t(Ea, "sulco", "Sulco do tampão", m), Pa = t(Ea, "puxador", "Puxador", p);
var Qa = t(Ea, "corpo", "Corpo da válvula", La.corpo), Ra = t(Ea, "parafuso", "Parafuso de fixação", La.pino), Sa = t(Ea, "anel", "Anel de vedação", k),
Ta = t(Ea, "tampao", "Tampão", Fa === 3 ? j : h), Ua = t(Ea, "aro", "Aro", Fa === 3 ? h : La.corpo);
Ka(Qa, La.sob);
y(Ea, Qa.m, [0, S(La.rosca[0]), 0], Ja, S(La.rosca[1] - La.rosca[0]) + 0.0002, S(La.r), 0.0018, 0.0008, Da.N >= 32 ? 28 : Ga, Da.N < 32);
y(Ea, Ra.m, [0, S(La.paraf), 0], Ja, S(La.rosca[0] - La.paraf) + 0.0004, S(La.rp), 0.0016, 0.0005, Ha, Da.N < 32);
if (Fa === 1) {
Ka(Ua, [[0, -0.3], [31.4, -0.3, 1], [32, 0.3, 1], [32, 1.8, 1], [0, 1.8]]);
Ka(Sa, [[0, 1.75], [31.6, 1.8, 1], [32, 2.3], [32, 4.4], [31.4, 4.9, 1], [0, 4.9]]);
Ma([[0, 4.85], [15.8, 4.9, 1], [15.8, 6.1, 1], [0, 6.1]], [[0, 6.05], [15.8, 6.1, 1], [27.6, 8.3], [28, 8.6, 1], [28, 9.9]], 10.2);
Ia.push(Qa, Ra, Sa, Ua, Ta, Na, Oa, Pa);
} else if (Fa === 2) {
Ka(Ua, [[0, 0], [31.4, 0, 1], [32, 0.6], [32, 2.4], [31.4, 3, 1], [0, 3]]);
Ka(Sa, [[0, 2.95], [29.2, 3, 1], [30.5, 4.6], [30.5, 7.1], [30, 7.3, 1], [0, 7.3]]);
Ma([[0, 7.25], [22.8, 7.3, 1], [22.8, 8.3, 1], [18.1, 8.35, 1], [0, 8.35]], [[0, 8.3], [18.1, 8.35, 1], [27.6, 10], [28, 10.3, 1], [28, 11.7]], 12);
Ia.push(Qa, Ra, Sa, Ua, Ta, Na, Oa, Pa);
} else {
Ka(Sa, [[0, -0.1], [31.4, 0, 1], [32, 0.6], [32, 2.5], [31.5, 3, 1], [0, 3]]);
var Va = Number(Ca.desce) || 0, Wa = Ua.m.v.length, Xa = Ta.m.v.length, Ya;
Ea.torno(Ua.m, T([[14.6, 2.9], [17.2, 3, 1], [17.2, 12], [20, 14.2], [27.2, 15.4], [27.5, 15.9, 1], [27, 16.3, 1], [17.4, 16.2, 1], [15.6, 14.4, 1], [14.6, 4, 1]]), Ga, { c: [0, 0, 0], eixo: Ja, fechado: true });
Ka(Ta, [[0, 2.95], [14.6, 3, 1], [15.2, 14.4, 1], [0, 14.4]]);
var Za = [], _a, $a = Da.N >= 32 ? 12 : 6;
for (_a = 0; _a <= $a; _a++) { var ab = Math.PI * _a / $a; Za.push([S(8.7) * Math.cos(ab), S(14.4) + S(5.8) * Math.sin(ab), 0]); }
Ea.tubo(Ta.m, Za, S(1.4), Da.N >= 32 ? 8 : 6, { rc: 0, up: [0, 0, 1] });
if (Va) { for (Ya = Wa + 1; Ya < Ua.m.v.length; Ya += 3) Ua.m.v[Ya] -= S(Va); for (Ya = Xa + 1; Ya < Ta.m.v.length; Ya += 3) Ta.m.v[Ya] -= S(Va); }
Ia.push(Qa, Ra, Sa, Ua, Ta);
}
return Ia;
}
function V(Ca, Da, Ea) {
var Fa = Ea.N, Ga = [0, 1, 0], Ha = t(Ca, "copo", "Copo em inox com coador", i), Ia = t(Ca, "rosca", "Bocal de saída G 1.1/2", k), Ja = t(Ca, "rasgos", "Rasgos do coador", k),
Ka = t(Ca, "pino", "Pino do coador", k), La, Ma;
Ca.torno(Ha.m, T([[0, -35], [21.6, -34.6, 1], [22.6, -32.5, 1], [35.6, -20.2], [36.3, -18.4, 1], [37.2, -0.2, 1], [46.6, 0, 1], [46.6, 2.1, 1], [45.1, 2.1, 1], [45.1, 4, 1], [37.2, 4, 1], [35.2, 2.8], [34.8, -2], [30, -20, 1], [0, -20]]), Fa, { c: [0, 0, 0], eixo: Ga });
Ca.torno(Ia.m, T([[0, -48.1], [23.4, -47.7, 1], [23.9, -47.2, 1], [23.9, -34.4], [23.4, -34, 1], [0, -34]]), Fa, { c: [0, 0, 0], eixo: Ga });
for (La = 0; La < 12; La++) {
var Na = 2 * Math.PI * La / 12 + Math.PI / 12, Oa = Math.cos(Na), Pa = Math.sin(Na), Qa = 0.0024, Ra = 0.0033, Sa = 0.0178, Ta = 0.0296;
var Ua = function (Va) { return [[Oa * Sa + Pa * Qa, Va, Pa * Sa - Oa * Qa], [Oa * Ta + Pa * Ra, Va, Pa * Ta - Oa * Ra], [Oa * Ta - Pa * Ra, Va, Pa * Ta + Oa * Ra], [Oa * Sa - Pa * Qa, Va, Pa * Sa + Oa * Qa]]; };
Ca.loft(Ja.m, [Ua(-0.0201), Ua(-0.0196)]);
}
Ca.torno(Ha.m, T([[0, -20.1], [16.7, -20, 1], [16.7, -18.8], [15.6, -18.2, 1], [0, -18.2]]), Fa, { c: [0, 0, 0], eixo: Ga });
Ma = Ea.N >= 32 ? 20 : 12;
Ca.torno(Ka.m, T([[0, -18.3], [9, -18.2, 1], [9, -9.8], [8, -9, 1], [0, -9]]), Ma, { c: [0, 0, 0], eixo: Ga });
Ca.torno(Ka.m, T([[0, -49.4], [6.4, -49.3, 1], [6.4, -48, 1], [0, -48]]), Ma, { c: [0, 0, 0], eixo: Ga });
Ca.torno(Ka.m, T([[0, -52.9], [2.8, -52.6], [3.9, -51.5, 1], [3.9, -49.2, 1], [0, -49.2]]), Ma, { c: [0, 0, 0], eixo: Ga });
return [Ha, Ia, Ja, Ka];
}
var W = 0.03, X = 0.03, Y = 0.013;
function Z(Ca, Da, Ea, Fa, Ga, Ha) {
var Ia = [Ca[0], Ca[1], Ca[2] + Ea], Ja = [Da[0], Da[1] - Fa, Da[2]], Ka = [], La;
for (La = 0; La <= Ha; La++) { var Ma = La / Ha, Na = 1 - Ma, Oa = Na * Na * Na, Pa = 3 * Na * Na * Ma, Qa = 3 * Na * Ma * Ma, Ra = Ma * Ma * Ma; Ka.push([Oa * Ca[0] + Pa * Ia[0] + Qa * Ja[0] + Ra * Da[0] + Ga * Math.sin(Math.PI * Ma) * Math.sin(Math.PI * Ma), Oa * Ca[1] + Pa * Ia[1] + Qa * Ja[1] + Ra * Da[1], Oa * Ca[2] + Pa * Ia[2] + Qa * Ja[2] + Ra * Da[2]]); }
return Ka;
}
var _ = 0.55, $ = 0.22;
function aa(Ca, Da) {
var Ea = [0, 0, W], Fa = [Ca.Lx, Ca.Sobe - X, Ca.Frente], Ga = Ca.Comp - Y - W - X, Ha = w(Ea, Fa), Ia, Ja, Ka, La;
Da = Da || 40;
if (Ha >= Ga) return { pts: Z(Ea, Fa, 0, 0, 0, Da), alcanca: Ha <= Ga + 1e-6, mangueira: Ga };
var Ma = _ * Ga, Na = $ * Ga;
if (N(Z(Ea, Fa, Ma, Na, 0, 48)) > Ga) {
Ja = 0; Ka = 1;
for (Ia = 0; Ia < 30; Ia++) { La = (Ja + Ka) / 2; if (N(Z(Ea, Fa, Ma * La, Na * La, 0, 48)) > Ga) Ka = La; else Ja = La; }
return { pts: Z(Ea, Fa, Ma * Ja, Na * Ja, 0, Da), alcanca: true, mangueira: Ga };
}
Ja = 0; Ka = 1.5;
var Oa = Ca.Lx < 0 ? -1 : 1;
for (Ia = 0; Ia < 40; Ia++) { La = (Ja + Ka) / 2; if (N(Z(Ea, Fa, Ma, Na, Oa * La, 48)) > Ga) Ka = La; else Ja = La; }
return { pts: Z(Ea, Fa, Ma, Na, Oa * Ja, Da), alcanca: true, mangueira: Ga };
}
function ba(Ca, Da) {
var Ea = s(), Fa = u(Da), Ga = [0, 0, 1], Ha = [0, 1, 0], Ia = [];
var Ja = t(Ea, "niple", "Niple da parede (rosca macho 1/2)", h), Ka = t(Ea, "mangueira", "Mangueira com malha de aço inox", i), La = t(Ea, "porca", "Porca da torneira (rosca fêmea 1/2)", h),
Ma = t(Ea, "canopla", "Canopla", h);
y(Ea, Ja.m, [0, 0, -Y], Ga, Y + 0.0004, 0.0105, 0.0018, 0.0009, Fa, Da.N < 32);
Ea.torno(Ja.m, [[0, 0], [0.01385, 0, 1], [0.01385, 0.0102, 1], [0.0126, 0.0108, 1], [0, 0.0108]], 6, { c: [0, 0, 0], eixo: Ga });
x(Ea, Ja.m, [0, 0, 0.0105], [0, 0, W], 0.0066, Fa);
if (Ca.Canopla > 0.5) Ea.torno(Ma.m, [[0, 0], [0.025, 0, 1], [0.0246, 0.0032], [0.0228, 0.0052], [0.0196, 0.006, 1], [0, 0.006]], Da.N, { c: [0, 0, 0], eixo: Ga });
var Na = aa(Ca, Da.N >= 32 ? 36 : (Da.N >= 20 ? 24 : 16));
Ea.tubo(Ka.m, Na.pts, 0.006, Da.N >= 32 ? 12 : (Da.N >= 20 ? 8 : 6), { rc: 0 });
var Oa = Na.pts[Na.pts.length - 1], Pa = Oa[0], Qa = Oa[1], Ra = Oa[2];
x(Ea, La.m, [Pa, Qa - 0.001, Ra], [Pa, Qa + 0.0105, Ra], 0.0075, Fa);
x(Ea, La.m, [Pa, Qa + 0.01, Ra], [Pa, Qa + 0.016, Ra], 0.006, Fa);
x(Ea, La.m, [Pa, Qa + 0.0155, Ra], [Pa, Qa + 0.0198, Ra], 0.007, Fa);
Ea.torno(La.m, [[0, 0], [0.0136, 0, 1], [0.0147, 0.0012, 1], [0.0147, 0.0094, 1], [0.0136, 0.0106, 1], [0, 0.0106]], 6, { c: [Pa, Qa + X - 0.0106, Ra], eixo: Ha });
Ia.push(Ja, Ka, La);
if (Ma.m.f.length) Ia.push(Ma);
return Ia;
}
function ca() {
var Ca = b("HidLouca", "./hidlouca.js"); if (!Ca || !Ca.acrescentar) return false;
Ca.acrescentar("sifao_garrafa", B, 7000); Ca.acrescentar("sifao_flexivel", Q, 7000); Ca.acrescentar("valvula_escoamento", U, 6000); Ca.acrescentar("engate_flexivel", ba, 3500);
return true;
}
var da = "Docol Garantia Toda Vida em instalação residencial (defeito de material e fabricação): peças e serviço nos 10 primeiros anos, depois as peças; peças de desgaste natural e uso coletivo ou externo, 5 anos (termo de garantia Docol).";
var ea = "Limpar toda semana com flanela úmida e sabão neutro; sem produto à base de cloro, abrasivo ou esponja de aço (manual Docol).";
var fa = "não informado pelo fabricante (site, ficha técnica, desenho, manual e catálogo do código)";
function ga(Ca) { return Ca; }
var ha = [
ga({ id: "top", codigo: "00322606", nome: "Sifão de garrafa Docol Top cromado", linha: "Top", slug: "90003226006-sifao-de-parede-para-lavatorio-top-cromado", forma: 1, Zc: 0.3139, Fundo: 0.096, Alt: 0.134, Lado: 0.0508, Cn: 0.07, Ec: 0.018, peso: 0.78, temp: 70, norma: "ABNT NBR 14162",
material: "Ligas de cobre, elastômeros, plástico de engenharia e aço inoxidável; acabamento cromado biníquel", sinapi: "86881", bitola: "7/8", cotas: "339 de comprimento, 230 de altura, canopla Ø 70, 96 do eixo da saída ao fundo do copo",
conferir: ["o Catálogo Geral impresso (pág. 251) traz 348,9, 95,9 e 106,3: usadas as cotas do desenho do site", "diâmetros do copo, dos tubos e do bocal medidos no desenho vetorial (sem cota escrita)"] }),
ga({ id: "square", codigo: "00636006", nome: "Sifão de garrafa Docol Square cromado", linha: "Square", slug: "90006360006-sifao-de-parede-para-lavatorio-square-cromado", forma: 2, Zc: 0.333, Fundo: 0.097, Alt: 0.134, Lado: 0.059, Cn: 0.071, Ec: 0.02, peso: 0.78, temp: 70, norma: "ABNT NBR 14162",
material: "Ligas de cobre, elastômeros, plástico de engenharia e aço inoxidável; acabamento cromado biníquel", sinapi: "86881", bitola: "7/8", cotas: "333 da parede ao eixo do copo, 363 no total, 231 de altura, 97 do eixo ao fundo, canopla quadrada de 71",
conferir: ["seção do copo e diâmetros medidos no desenho vetorial (o catálogo pág. 251 cita 59 de largura)"] }),
ga({ id: "lavatorio", codigo: "00660806", nome: "Sifão de garrafa Docol cromado para lavatório", linha: "Universal", slug: "90006608006-sifao-para-banheiro", forma: 3, Zc: 0.317, Fundo: 0.081, Alt: 0.187, Lado: 0.054, Cn: 0.067, Ec: 0.013, peso: 0.622, temp: 70, norma: "ABNT NBR 14162",
material: "Ligas de cobre, elastômeros, plástico de engenharia e aço inoxidável; acabamento cromado biníquel", sinapi: "86881", bitola: "7/8", cotas: "317 da parede ao eixo do copo, 344 no total, 268 de altura, 81 do eixo ao fundo, canopla Ø 67",
conferir: ["diâmetros do copo, dos anéis e dos tubos medidos no desenho vetorial", "o código não está no Catálogo Geral lido e o manual publicado na página é o do sifão extensível (00796526)", "o site publica a bitola 1/2\" DN 15, que não é a de um sifão: usada a da ficha técnica (7/8\" e 1.1/2\" DN 40)"] })
];
var ia = [
ga({ id: "universal-72", codigo: "00796526", nome: "Sifão extensível universal Docol 72 cm branco", linha: "Universal", slug: "90007965026-sifao-extensivel-universal-72-cm", peso: 0.1, temp: 90, norma: "ABNT NBR 14162",
material: "Polipropileno e borracha nitrílica, branco", sinapi: "86883", cotas: "720 esticado e 348 encolhido; degraus de saída Ø 51, 48, 40 e 38; porca de entrada Ø 53; trava de 113 × 49; fecho hídrico de 50",
conferir: ["o desenho cota a peça esticada: a posição de instalação (distância da parede e altura da entrada) é a inicial, ajustar à obra", "a composição SINAPI 86883 descreve o sifão extensível de 50 a 70 cm; este tem 72 cm",
"o site publica 70 °C e bitolas 3/4\" e 1/2\"; a ficha técnica, 90 °C e 1.1/2\" (DN 40) ou 2\" (DN 50): usada a ficha", "diâmetro do corrugado e passo dos anéis medidos no desenho vetorial"] })
];
var ja = [
ga({ id: "arte", codigo: "00486306", nome: "Válvula de escoamento Docol Arte, tampão de metal cromado (lavatório)", linha: "Arte", slug: "90004863006-valvula-de-saida-d-agua-universal-arte-com-tampa-de-metal-cromado", forma: 1, D: 0.064, Acima: 0.0222, Abaixo: 0.0724, peso: 0.25, temp: 70, norma: "ABNT NBR 15423", bitola: "7/8", uso: "lavatório",
material: "Ligas de cobre, elastômeros, plástico de engenharia e aço inoxidável; cromado biníquel", sinapi: "", cotas: "Ø 64, Ø 56 no tampão, 49 do topo ao fim da rosca, 95 com o parafuso, G 7/8\"",
conferir: ["o desenho não marca a face de apoio na louça: a origem é a face de baixo do aro Ø 64", "alturas internas e diâmetros do pino medidos no desenho vetorial"] }),
ga({ id: "luxo", codigo: "00444306", nome: "Válvula de escoamento Docol Luxo, tampão de metal (lavatório)", linha: "Luxo", slug: "90004443006-valvula-de-saida-d-agua-universal-com-tampa-de-metal-docol-luxo", forma: 2, D: 0.064, Acima: 0.024, Abaixo: 0.0702, peso: 0.14, temp: 70, norma: "ABNT NBR 15423", bitola: "7/8", uso: "lavatório",
material: "Ligas de cobre, elastômeros, plástico de engenharia e aço inoxidável; cromado biníquel", sinapi: "", cotas: "Ø 64, Ø 56 no tampão, 47 do topo ao fim da rosca, 94 com o parafuso, G 7/8\"",
conferir: ["o desenho não marca a face de apoio na louça: a origem é a face de baixo do aro Ø 64", "o site publica NBR 15704-2 e bitola 1/2\", que são de outro produto: usada a ficha técnica (NBR 15423, 7/8\")"] }),
ga({ id: "especial", codigo: "25400006", nome: "Válvula de escoamento Docol Especial, tampão plástico (lavatório e tanque)", linha: "Especial", slug: "90254000006-valvula-de-saida-d-agua-universal-com-tampa-plastica-docol-especial", forma: 3, D: 0.064, Acima: 0.0213, Abaixo: 0.0634, peso: 0.05, temp: 0, norma: "ABNT NBR 15423", bitola: "7/8", uso: "lavatório",
material: "Liga de cobre, plástico de engenharia, zamac e elastômeros", sinapi: "", cotas: "Ø 63 no aro, Ø 64, 33 do topo da alça ao início da rosca, 85 no total, G 7/8\", classe de 2 a 40 mca",
conferir: ["o desenho não marca a face de apoio na louça: a origem é a face de baixo do anel Ø 64", "a ficha não publica temperatura máxima", "o peso bruto do site (0,05 kg) parece baixo para o conjunto"] }),
ga({ id: "cozinha", codigo: "00173240", nome: "Válvula de escoamento Docol standard para pia de cozinha 3.1/2\" em inox 304", linha: "Cozinha", slug: "90017324004-valvula-de-escoamento-standard-para-cozinha-3-1-2-", forma: 4, D: 0.0932, Acima: 0.004, Abaixo: 0.0529, peso: 0.099, temp: 0, norma: "", bitola: "1.1/2", uso: "pia de cozinha",
material: "Aço inoxidável 304 polido", sinapi: "86878", cotas: "Ø 90, G 1.1/2\", bitola da pia 3.1/2\"",
conferir: ["só Ø 90 e G 1.1/2\" são cotados: a altura e os diâmetros internos foram medidos no desenho vetorial", "a ficha não publica norma nem temperatura máxima", "o peso bruto do site (0,099 kg) parece baixo para o conjunto"] })
];
var ka = [
ga({ id: "e40", codigo: "00607200", nome: "Engate flexível Docol em aço inox 40 cm, 1/2\"", slug: "90006072000-ligacao-flexivel-em-aco-inox-40-cm", Comp: 0.4, Sobe: 0.25, Frente: 0.15, Lx: 0.05, peso: 0.13, temp: 90, norma: "ABNT NBR 14878", pmin: 20, pmax: 1000,
material: "Malha de aço inoxidável AISI 304, latão e elastômeros", sinapi: "86887", cotas: "400 de comprimento, tubo Ø 12 externo e 8 interno, canopla Ø 50",
conferir: ["o Catálogo Geral pág. 252 traz canopla Ø 55: usado o desenho (Ø 50)", "a posição da torneira (altura, frente e lado) é a inicial: ajustar à obra", "o site publica 70 °C e 5 a 40 mca; a ficha técnica, 90 °C: usada a ficha"] }),
ga({ id: "e60", codigo: "00608900", nome: "Engate flexível Docol em aço inox 60 cm, 1/2\"", slug: "90006089000-ligacao-flexivel-em-aco-inox-60-cm", Comp: 0.6, Sobe: 0.35, Frente: 0.2, Lx: 0.08, peso: 0.16, temp: 90, norma: "ABNT NBR 14878", pmin: 20, pmax: 1000,
material: "Latão, malha de aço inoxidável e elastômeros", sinapi: "", cotas: "600 de comprimento, tubo Ø 12, canopla Ø 50",
conferir: ["a ficha técnica da página traz no cabeçalho o código 00664806; o catálogo pág. 252 e o manual, 00608900", "a posição da torneira (altura, frente e lado) é a inicial: ajustar à obra"] })
];
var la = {
arte: "a SINAPI 06/2026 não tem válvula metálica de lavatório de rosca 7/8\" (a 86877 é a de 1.1/2\" com tampão plástico, para tanque ou lavatório): cotar com o fornecedor",
luxo: "a SINAPI 06/2026 não tem válvula metálica de lavatório de rosca 7/8\" (a 86877 é a de 1.1/2\" com tampão plástico): cotar com o fornecedor",
especial: "a SINAPI 06/2026 não tem válvula de lavatório de rosca 7/8\" com aro cromado (a 86879 é a de plástico de 1\"): cotar com o fornecedor",
e60: "a SINAPI 06/2026 só tem o engate inox de 30 e de 40 cm (86886 e 86887): cotar com o fornecedor"
};
function ma(Ca, Da, Ea, Fa, Ga, Ha) { return { nome: Ca, tipoDado: Da, escopo: Ha || "tipo", valor: Ea, grupo: Fa || "Catálogo", descricao: Ga }; }
function na() {
return [
ma("Fabricante", "texto", "Docol", "Catálogo", "Fabricante"), ma("Linha", "texto", "", "Catálogo", "Linha"), ma("Codigo", "texto", "", "Catálogo", "Código do catálogo do fabricante (não é código SINAPI)"),
ma("Descricao_ficha", "texto", "", "Catálogo", "Descrição como no catálogo"), ma("Link_ficha", "texto", "", "Catálogo", "Página do produto"), ma("Link_catalogo", "texto", q, "Catálogo", "Catálogo Geral do fabricante"), ma("Pagina_ficha", "numero", 1, "Catálogo", "Página da ficha técnica"), ma("Edicao_ficha", "texto", "", "Catálogo", "Quando a ficha foi lida"),
ma("Cotas_ficha", "texto", "", "Catálogo", "Cotas escritas no desenho do código (mm)"), ma("A_conferir", "simnao", false, "Catálogo", "Sim = há dado que a fonte não dá ou que diverge"), ma("Conferir", "texto", "", "Catálogo", "O que conferir neste modelo"),
ma("Material_ficha", "texto", "", "Ficha técnica", "Composição publicada"), ma("Norma", "texto", "", "Ficha técnica", "Norma citada pelo fabricante (vazio = não publica)"),
ma("Peso_kg", "numero", 0, "Ficha técnica", "Peso bruto, com embalagem, publicado na página do produto (kg)"), ma("Temperatura_max_C", "numero", 0, "Ficha técnica", "Temperatura máxima da água (°C; 0 = o fabricante não publica)"),
ma("Vazao", "texto", fa, "Ficha técnica", "Vazão publicada"), ma("Garantia", "texto", da, "Ficha técnica", "Garantia publicada"), ma("Manutencao", "texto", ea, "Ficha técnica", "Limpeza e manutenção")
];
}
function oa(Ca, Da) {
return { Fabricante: "Docol", Linha: Da || "", Codigo: Ca.codigo, Descricao_ficha: Ca.nome, Link_ficha: r + Ca.slug + "/p", Cotas_ficha: Ca.cotas, A_conferir: Ca.conferir.length > 0, Conferir: Ca.conferir.join("; "),
Material_ficha: Ca.material, Norma: Ca.norma, Peso_kg: Ca.peso, Temperatura_max_C: Ca.temp,
Pagina_ficha: 1, Edicao_ficha: "ficha técnica e desenho dimensional do código, lidos em 31/12/2026" };
}
function pa(Ca, Da) {
var Ea = { id: Ca.id, nome: Ca.nome, fonte: "Docol, ficha técnica e desenho dimensional do código " + Ca.codigo + " (" + r + Ca.slug + "/p)", avisos: [], conferir: Ca.conferir.slice(), codigo: Ca.sinapi || "", valores: Da };
if (!Ca.sinapi) Ea.semPreco = la[Ca.id] || "sem composição SINAPI que descreva a peça: cotar com o fornecedor";
return Ea;
}
function qa(Ca, Da, Ea, Fa, Ga, Ha, Ia, Ja, Ka, La) {
return { id: Ca, nome: Da, categoria: "loucas", hospedagem: "livre", pset: "RA_Hidro", origem: "HidComplementos", aparelhoPrograma: null, faceParede: 0,
semMiniatura: true,
descricao: Ea + " Se a louça ao lado estiver com \"Com metais\" ligado, ela já desenha e orça esta peça: desligue lá para não pagar duas vezes. O traçado automático não liga rede a ela (o ponto é o da louça). [Gerada por HidComplementos — não editar à mão.]",
avisos: ["Medidas do desenho do próprio código, no site do fabricante. O que o desenho não cota está no Conferir de cada tipo."], sistemas: Fa,
parametros: na().concat(Ga), tipos: Ha, solidos: [Ia], conectores: Ja,
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: La, equivale: Ka } };
}
var ra = "min(max(Distancia_parede; Distancia_minima); Distancia_fabrica)", sa = "min(max(Altura_entrada; Altura_minima); Altura_fabrica)";
function ta() {
var Ca = "Instalação", Da = "Medidas do catálogo";
var Ea = [
ma("Distancia_parede", "comprimento", 0.3139, Ca, "Da face da parede ao eixo do copo (m). O tubo de saída pode ser cortado: de Distancia_minima até a de fábrica", "instancia"),
ma("Altura_entrada", "comprimento", 0.134, Ca, "Do eixo da saída ao topo da porca da válvula (m). O tubo de entrada corre dentro da porca: até a de fábrica", "instancia"),
ma("Forma", "inteiro", 1, Da, "Copo: 1 redondo (Top), 2 quadrado (Square), 3 cônico"), ma("Fundo", "comprimento", 0.096, Da, "Do eixo da saída ao fundo do copo (m)"), ma("Largura_copo", "comprimento", 0.0508, Da, "Diâmetro ou lado do copo (m)"),
ma("Canopla", "comprimento", 0.07, Da, "Diâmetro ou lado da canopla (m)"), ma("Canopla_espessura", "comprimento", 0.018, Da, "Saliência da canopla (m)"),
ma("Distancia_fabrica", "comprimento", 0.3139, Da, "Distância da parede ao eixo do copo, sem cortar o tubo (m)"), ma("Distancia_minima", "comprimento", 0.076, Da, "Menor distância com o tubo cortado junto ao bocal (m)"),
ma("Altura_fabrica", "comprimento", 0.134, Da, "Altura máxima da entrada (m)"), ma("Altura_minima", "comprimento", 0.065, Da, "Altura mínima da entrada (m)"),
ma("Bitola_entrada", "texto", "7/8", Da, "Rosca da porca que entra na válvula"), ma("DN_esgoto", "numero", 40, Da, "DN do tubo de esgoto na parede (mm)")
];
var Fa = ha.map(function (Ia) {
var Ja = oa(Ia, Ia.linha);
Ja.Forma = Ia.forma; Ja.Fundo = Ia.Fundo; Ja.Largura_copo = Ia.Lado; Ja.Canopla = Ia.Cn; Ja.Canopla_espessura = Ia.Ec; Ja.Distancia_fabrica = Ia.Zc; Ja.Distancia_parede = Ia.Zc; Ja.Altura_fabrica = Ia.Alt; Ja.Altura_entrada = Ia.Alt;
Ja.Distancia_minima = Ia.forma === 2 ? 0.076 : (Ia.forma === 3 ? 0.07 : 0.073); Ja.Altura_minima = Ia.forma === 3 ? 0.101 : 0.065; Ja.Bitola_entrada = Ia.bitola; Ja.DN_esgoto = 40;
return pa(Ia, Ja);
});
var Ga = { id: "sifao", nome: "Sifão de garrafa", forma: "gerada", gerador: "sifao_garrafa", p: { forma: "Forma", Zc: ra, Fundo: "Fundo", Alt: sa, Cn: "Canopla", Ec: "Canopla_espessura" }, x: "0", y: "0", z: "0", rot: "0", material: h,
env: { x: "-max(Canopla; Largura_copo)/2", y: "-max(Fundo; Canopla/2)", z: "0", dx: "max(Canopla; Largura_copo)", dy: "max(Fundo; Canopla/2) + " + sa, dz: ra + " + Largura_copo/2" } };
var Ha = [
{ id: "saida", nome: "Saída para o esgoto (parede)", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "0", z: "0", papel: "saida", dir: { x: 0, y: 0, z: -1 }, opcional: true, origemPos: "ficha" },
{ id: "entrada", nome: "Entrada (porca na válvula)", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: sa, z: ra, papel: "entrada", dir: { x: 0, y: 1, z: 0 }, opcional: true, rosca: "@Bitola_entrada", origemPos: "ficha" }
];
return qa(d, "Sifão de garrafa (metal)", "Sifão de garrafa de metal cromado para lavatório: copo, tubo até a parede, canopla e a porca da válvula. Origem na face da parede, no eixo da saída.", ["esgoto"], Ea, Fa, Ga, Ha, ["86881", "86882", "86883"], "Sifão de garrafa em metal para lavatório");
}
var ua = "max(Distancia_parede; se(DN_esgoto >= 50; 0.202; 0.144))";
function va() {
var Ca = "Instalação", Da = "Medidas do catálogo";
var Ea = [
ma("Distancia_parede", "comprimento", 0.17, Ca, "Da face da parede ao eixo da entrada (m)", "instancia"), ma("Altura_entrada", "comprimento", 0.15, Ca, "Do eixo da saída à porca da válvula (m)", "instancia"),
ma("DN_esgoto", "numero", 40, Ca, "DN do tubo na parede (mm): 40 ou 50. No DN 40 os degraus de Ø 48 e 51 do bocal são cortados, como manda o manual", "instancia"),
ma("Comprimento_maximo", "comprimento", 0.72, Da, "Esticado (m)"), ma("Comprimento_minimo", "comprimento", 0.348, Da, "Encolhido (m)"), ma("Fecho_hidrico", "comprimento", 0.05, Da, "Fecho hídrico garantido pela trava (m)"),
ma("Bitola_entrada", "texto", "1.1/2", Da, "Rosca da porca (com o adaptador: 1.1/4; 7/8 conforme a ficha)")
];
var Fa = ia.map(function (Ia) {
var Ja = oa(Ia, Ia.linha);
Ja.Garantia = "1 ano (manual Docol do sifão extensível)."; Ja.Manutencao = "Lavar com água limpa; sem fita veda-rosca: a vedação é pelos anéis (manual Docol).";
return pa(Ia, Ja);
});
var Ga = { id: "sifao", nome: "Sifão extensível", forma: "gerada", gerador: "sifao_flexivel", p: { Dist: ua, Alt: "max(Altura_entrada; 0.04)", Dn: "DN_esgoto" }, x: "0", y: "0", z: "0", rot: "0", material: j,
env: { x: "-0.0275", y: "-0.104", z: "0", dx: "0.055", dy: "0.104 + max(Altura_entrada; 0.04)", dz: ua + " + 0.0275" } };
var Ha = [
{ id: "saida", nome: "Saída para o esgoto (parede)", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "0", z: "0", papel: "saida", dir: { x: 0, y: 0, z: -1 }, opcional: true, origemPos: "ficha" },
{ id: "entrada", nome: "Entrada (porca na válvula)", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "max(Altura_entrada; 0.04)", z: ua, papel: "entrada", dir: { x: 0, y: 1, z: 0 }, opcional: true, rosca: "@Bitola_entrada", origemPos: "ficha" }
];
return qa(e, "Sifão flexível (extensível)", "Sifão extensível de polipropileno para lavatório, pia e tanque: tubo corrugado com o U do fecho hídrico, bocal em degraus e porca de entrada. Origem na face da parede, no eixo da saída.", ["esgoto"], Ea, Fa, Ga, Ha, ["86881", "86882", "86883"], "Sifão extensível em plástico");
}
function wa() {
var Ca = "Medidas do catálogo";
var Da = [
ma("Forma", "inteiro", 1, Ca, "Desenho: 1 Arte, 2 Luxo, 3 Especial, 4 pia de cozinha"), ma("Diametro", "comprimento", 0.064, Ca, "Maior diâmetro (m)"), ma("Altura_acima", "comprimento", 0.0222, Ca, "Do apoio ao topo (m)"),
ma("Altura_abaixo", "comprimento", 0.0724, Ca, "Do apoio à ponta de baixo, com o parafuso (m)"), ma("Bitola_saida", "texto", "7/8", Ca, "Rosca de saída"), ma("Uso", "texto", "lavatório", Ca, "Onde é usada"), ma("DN_esgoto", "numero", 40, Ca, "DN do sifão abaixo (mm)")
];
var Ea = ja.map(function (Ha) {
var Ia = oa(Ha, Ha.linha);
Ia.Forma = Ha.forma; Ia.Diametro = Ha.D; Ia.Altura_acima = Ha.Acima; Ia.Altura_abaixo = Ha.Abaixo; Ia.Bitola_saida = Ha.bitola; Ia.Uso = Ha.uso; Ia.DN_esgoto = 40;
return pa(Ha, Ia);
});
var Fa = { id: "valvula", nome: "Válvula de escoamento", forma: "gerada", gerador: "valvula_escoamento", p: { forma: "Forma" }, x: "0", y: "0", z: "0", rot: "0", material: h,
env: { x: "-Diametro/2", y: "-Altura_abaixo", z: "-Diametro/2", dx: "Diametro", dy: "Altura_abaixo + Altura_acima", dz: "Diametro" } };
var Ga = [{ id: "saida", nome: "Saída (rosca para o sifão)", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "se(Forma = 4; -0.0477; se(Forma = 1; -0.0264; se(Forma = 2; -0.0232; -0.0304)))", z: "0", papel: "saida", dir: { x: 0, y: -1, z: 0 }, opcional: true, rosca: "@Bitola_saida", origemPos: "ficha" }];
return qa(f, "Válvula de escoamento", "Válvula de escoamento de lavatório, tanque e pia de cozinha. Origem na face de apoio do aro, no eixo.", ["esgoto"], Da, Ea, Fa, Ga, ["86877", "86878", "86879"], "Válvula de escoamento");
}
function xa() {
var Ca = "Instalação", Da = "Medidas do catálogo";
var Ea = [
ma("Subida", "comprimento", 0.25, Ca, "Altura da porca da torneira acima do ponto da parede (m)", "instancia"), ma("Afastamento_frente", "comprimento", 0.15, Ca, "Distância da porca à face da parede (m)", "instancia"),
ma("Afastamento_lado", "comprimento", 0.05, Ca, "Deslocamento da porca para o lado (m)", "instancia"), ma("Com_canopla", "simnao", true, Ca, "A canopla que vem na embalagem", "instancia"),
ma("Comprimento", "comprimento", 0.4, Da, "Comprimento total, de ponta a ponta (m)"), ma("Diametro_tubo", "comprimento", 0.012, Da, "Diâmetro externo da mangueira (m)"), ma("Canopla_diametro", "comprimento", 0.05, Da, "Canopla (m)"),
ma("Bitola", "texto", "1/2", Da, "Rosca das duas pontas"), ma("DN_agua", "numero", 20, Da, "DN do tubo soldável que chega no ponto (mm)"), ma("Pressao_min_kPa", "numero", 20, Da, "Pressão mínima (kPa; 2 mca)"), ma("Pressao_max_kPa", "numero", 1000, Da, "Pressão máxima (kPa; 100 mca)"),
{ nome: "Alcanca", tipoDado: "simnao", escopo: "instancia", valor: true, grupo: Ca, formula: "raiz(Afastamento_lado*Afastamento_lado + (Subida - 0.03)*(Subida - 0.03) + (Afastamento_frente - 0.03)*(Afastamento_frente - 0.03)) <= Comprimento - 0.073", descricao: "Não = a distância é maior que a mangueira: use o engate mais comprido" }
];
var Fa = ka.map(function (Ia) {
var Ja = oa(Ia, "");
Ja.Comprimento = Ia.Comp; Ja.Subida = Ia.Sobe; Ja.Afastamento_frente = Ia.Frente; Ja.Afastamento_lado = Ia.Lx; Ja.Pressao_min_kPa = Ia.pmin; Ja.Pressao_max_kPa = Ia.pmax; Ja.Bitola = "1/2"; Ja.DN_agua = 20;
return pa(Ia, Ja);
});
var Ga = { id: "engate", nome: "Engate flexível", forma: "gerada", gerador: "engate_flexivel", p: { Comp: "Comprimento", Lx: "Afastamento_lado", Sobe: "Subida", Frente: "Afastamento_frente", Canopla: "se(Com_canopla; 1; 0)" }, x: "0", y: "0", z: "0", rot: "0", material: i,
env: { x: "-Comprimento/2", y: "-Comprimento/2", z: "-0.013", dx: "Comprimento", dy: "Comprimento/2 + max(Subida; 0.03)", dz: "0.013 + max(Afastamento_frente; 0.03) + Comprimento/2" } };
var Ha = [
{ id: "parede", nome: "Ponta da parede (rosca macho)", sistema: "agua_fria", dn: "DN_agua", x: "0", y: "0", z: "0", papel: "entrada", dir: { x: 0, y: 0, z: -1 }, opcional: true, rosca: "@Bitola", origemPos: "ficha" },
{ id: "torneira", nome: "Ponta da torneira (porca fêmea)", sistema: "agua_fria", dn: "DN_agua", x: "Afastamento_lado", y: "Subida", z: "Afastamento_frente", papel: "saida", dir: { x: 0, y: 1, z: 0 }, opcional: true, rosca: "@Bitola", origemPos: "ficha" }
];
return qa(g, "Engate flexível (aço inox)", "Ligação flexível de aço inox entre o ponto da parede e a torneira, o misturador ou a caixa acoplada. Origem na face da parede, no eixo do ponto.", ["agua_fria"], Ea, Fa, Ga, Ha, ["86884", "86885", "86886", "86887"], "Engate flexível 1/2\"");
}
var ya = null;
function za() {
if (!ya) { ca(); ya = [ta(), va(), wa(), xa()]; }
return c(ya);
}
function Aa(Ca) { return Ca === d || Ca === e || Ca === f || Ca === g; }
var Ba = { VERSAO: 1, SIFAO_GARRAFA: d, SIFAO_FLEXIVEL: e, VALVULA: f, ENGATE: g, familias: za, ehComplemento: Aa, registrar: ca,
comprimentoFlex: O, caminhoEngate: aa, comprimentoCaminho: N };
ca();
a.HidComplementos = Ba;
if (typeof module !== "undefined" && module.exports) module.exports = Ba;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
