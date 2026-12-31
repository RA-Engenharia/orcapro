/*RA:0100799242123b40740f85bbb622355e:9ef5792a665b17805d1f4b065381c3ec*/
(function (a) {
"use strict";
function b(Da, Ea) { if (Da == null || Da === "") return Ea; var Fa = Number(Da); return isFinite(Fa) ? Fa : Ea; }
function c() {
if (a.BimEstrut) return a.BimEstrut;
if (typeof require === "function") { try { return require("./bimestrut.js"); } catch (Da) {} }
return null;
}
function d() {
if (a.BimCurva) return a.BimCurva;
if (typeof require === "function") { try { return require("./bimcurva.js"); } catch (Da) {} }
return null;
}
function e() {
if (a.BimUniao) return a.BimUniao;
if (typeof require === "function") { try { return require("./bimuniao.js"); } catch (Da) {} }
return null;
}
function f(Da) { return typeof Da === "number" && isFinite(Da); }
function g(Da) { return Math.round(Da * 10000) / 10000; }
function h(Da) { return Math.round(Da * 1e6) / 1e6; }
function i(Da, Ea) { try { Object.defineProperty(Da, "_exato", { value: Ea, enumerable: false, configurable: true, writable: true }); } catch (Fa) {} return Da; }
function j(Da) { return Array.isArray(Da) ? Da : []; }
function k(Da) { return Da == null ? Da : JSON.parse(JSON.stringify(Da)); }
function l(Da) { return Array.isArray(Da) ? [Number(Da[0]), Number(Da[1])] : (Da ? [Number(Da.x), Number(Da.z)] : [NaN, NaN]); }
function m(Da) { return { x: h(Da[0]), z: h(Da[1]) }; }
function n(Da, Ea) {
var Fa = j(Ea);
if (Da.length === Fa.length) Da.forEach(function (Ga, Ha) {
var Ia = Fa[Ha];
if (Ia && Ia.pr != null && Ia.pr !== "") { Ga.pr = Ia.pr; if (Ia.pf) Ga.pf = Ia.pf; if (Ia.po != null) Ga.po = Ia.po; }
});
return Da;
}
function o(Da) {
var Ea = 0;
for (var Fa = 0, Ga = Da.length; Fa < Ga; Fa++) { var Ha = Da[Fa], Ia = Da[(Fa + 1) % Ga]; Ea += Ha[0] * Ia[1] - Ia[0] * Ha[1]; }
return Ea / 2;
}
function p(Da) {
var Ea = 0;
for (var Fa = 0, Ga = Da.length; Fa < Ga; Fa++) { var Ha = Da[Fa], Ia = Da[(Fa + 1) % Ga]; Ea += Math.sqrt((Ia[0] - Ha[0]) * (Ia[0] - Ha[0]) + (Ia[1] - Ha[1]) * (Ia[1] - Ha[1])); }
return Ea;
}
function q(Da) {
var Ea = o(Da), Fa = 0, Ga = 0;
if (Math.abs(Ea) < 1e-14) { Da.forEach(function (Ma) { Fa += Ma[0]; Ga += Ma[1]; }); return [Fa / Da.length, Ga / Da.length]; }
for (var Ha = 0, Ia = Da.length; Ha < Ia; Ha++) {
var Ja = Da[Ha], Ka = Da[(Ha + 1) % Ia], La = Ja[0] * Ka[1] - Ka[0] * Ja[1];
Fa += (Ja[0] + Ka[0]) * La; Ga += (Ja[1] + Ka[1]) * La;
}
return [Fa / (6 * Ea), Ga / (6 * Ea)];
}
function r(Da, Ea) {
var Fa = Da[0], Ga = Da[1], Ha = false;
for (var Ia = 0, Ja = Ea.length - 1; Ia < Ea.length; Ja = Ia++) {
var Ka = Ea[Ia], La = Ea[Ja];
if (s(Da, Ka, La) < 1e-7) return true;
if (((Ka[1] > Ga) !== (La[1] > Ga)) && (Fa < (La[0] - Ka[0]) * (Ga - Ka[1]) / (La[1] - Ka[1]) + Ka[0])) Ha = !Ha;
}
return Ha;
}
function s(Da, Ea, Fa) {
var Ga = Fa[0] - Ea[0], Ha = Fa[1] - Ea[1], Ia = Ga * Ga + Ha * Ha, Ja = Ia > 0 ? ((Da[0] - Ea[0]) * Ga + (Da[1] - Ea[1]) * Ha) / Ia : 0;
Ja = Math.max(0, Math.min(1, Ja));
var Ka = Ea[0] + Ja * Ga - Da[0], La = Ea[1] + Ja * Ha - Da[1];
return Math.sqrt(Ka * Ka + La * La);
}
function t(Da, Ea, Fa) { var Ga = (Ea[0] - Da[0]) * (Fa[1] - Da[1]) - (Ea[1] - Da[1]) * (Fa[0] - Da[0]); return Math.abs(Ga) < 1e-12 ? 0 : (Ga > 0 ? 1 : -1); }
function u(Da, Ea, Fa, Ga) {
var Ha = t(Da, Ea, Fa), Ia = t(Da, Ea, Ga), Ja = t(Fa, Ga, Da), Ka = t(Fa, Ga, Ea);
return Ha * Ia < 0 && Ja * Ka < 0;
}
function v(Da) {
var Ea = [];
j(Da).forEach(function (Ha) {
var Ia = l(Ha); if (!f(Ia[0]) || !f(Ia[1])) { Ea.push([NaN, NaN]); return; }
var Ja = Ea[Ea.length - 1];
if (Ja && Math.abs(Ja[0] - Ia[0]) < 0.005 && Math.abs(Ja[1] - Ia[1]) < 0.005) return;
Ea.push(Ia);
});
if (Ea.length > 2) { var Fa = Ea[0], Ga = Ea[Ea.length - 1]; if (Math.abs(Fa[0] - Ga[0]) < 0.005 && Math.abs(Fa[1] - Ga[1]) < 0.005) Ea.pop(); }
return Ea;
}
function w(Da) {
var Ea = Da.length;
for (var Fa = 0; Fa < Ea; Fa++) for (var Ga = Fa + 1; Ga < Ea; Ga++) {
if (Ga === Fa + 1 || (Fa === 0 && Ga === Ea - 1)) continue;
if (u(Da[Fa], Da[(Fa + 1) % Ea], Da[Ga], Da[(Ga + 1) % Ea])) return false;
}
return true;
}
function x(Da, Ea) {
for (var Fa = 0; Fa < Da.length; Fa++) for (var Ga = 0; Ga < Ea.length; Ga++)
if (u(Da[Fa], Da[(Fa + 1) % Da.length], Ea[Ga], Ea[(Ga + 1) % Ea.length])) return true;
return false;
}
function y(Da) {
var Ea = Math.cos(b(Da.rotY, 0)), Fa = Math.sin(b(Da.rotY, 0));
return { cx: b(Da.cx, 0), cz: b(Da.cz, 0), co: Ea, si: Fa, L: b(Da.comprimento, 0), t: b(Da.espessura, 0), H: b(Da.altura, 0),
y0: b(Da.cy, 0) - b(Da.altura, 0) / 2, y1: b(Da.cy, 0) + b(Da.altura, 0) / 2 };
}
function z(Da, Ea, Fa) { return [Da.cx + Ea * Da.co + Fa * Da.si, Da.cz - Ea * Da.si + Fa * Da.co]; }
function A(Da, Ea, Fa) { var Ga = Ea - Da.cx, Ha = Fa - Da.cz; return [Ga * Da.co - Ha * Da.si, Ga * Da.si + Ha * Da.co]; }
function B(Da, Ea, Fa) {
var Ga = A(Da, Ea[0], Ea[1]), Ha = A(Da, Fa[0], Fa[1]), Ia = Ha[1] - Ga[1];
if (Math.abs(Ia) < 1e-9) return null;
var Ja = (Ha[0] - Ga[0]) / Ia;
return { c0: Ga[0] - Ja * Ga[1], c1: Ja };
}
function C(Da, Ea) { return Da.c0 + Da.c1 * Ea; }
function D(Da, Ea, Fa, Ga) {
var Ha = Ea[0] * Ga[1] - Ea[1] * Ga[0];
if (Math.abs(Ha) < 1e-12) return null;
var Ia = ((Fa[0] - Da[0]) * Ga[1] - (Fa[1] - Da[1]) * Ga[0]) / Ha;
return [Da[0] + Ia * Ea[0], Da[1] + Ia * Ea[1]];
}
function E(Da, Ea, Fa, Ga) {
var Ha = [Ga[0] - Fa[0], Ga[1] - Fa[1]], Ia = Ea[0] * Ha[1] - Ea[1] * Ha[0];
if (Math.abs(Ia) < 1e-12) return null;
var Ja = ((Fa[0] - Da[0]) * Ha[1] - (Fa[1] - Da[1]) * Ha[0]) / Ia;
var Ka = ((Fa[0] - Da[0]) * Ea[1] - (Fa[1] - Da[1]) * Ea[0]) / Ia;
return (Ka >= -1e-9 && Ka <= 1 + 1e-9) ? Ja : null;
}
function F(Da) {
var Ea = 0;
for (var Fa = 0, Ga = Da.length; Fa < Ga; Fa++) {
var Ha = t(Da[Fa], Da[(Fa + 1) % Ga], Da[(Fa + 2) % Ga]);
if (Ha === 0) continue;
if (Ea === 0) Ea = Ha; else if (Ha !== Ea) return false;
}
return true;
}
function G(Da, Ea) {
var Fa = Da.slice(), Ga = o(Ea) >= 0 ? 1 : -1;
for (var Ha = 0; Ha < Ea.length && Fa.length; Ha++) {
var Ia = Ea[Ha], Ja = Ea[(Ha + 1) % Ea.length], Ka = Fa;
var La = function (Sa) { return Ga * ((Ja[0] - Ia[0]) * (Sa[1] - Ia[1]) - (Ja[1] - Ia[1]) * (Sa[0] - Ia[0])); };
Fa = [];
for (var Ma = 0; Ma < Ka.length; Ma++) {
var Na = Ka[Ma], Oa = Ka[(Ma + 1) % Ka.length], Pa = La(Na), Qa = La(Oa);
if (Pa >= 0) Fa.push(Na);
if ((Pa >= 0) !== (Qa >= 0)) { var Ra = Pa / (Pa - Qa); Fa.push([Na[0] + Ra * (Oa[0] - Na[0]), Na[1] + Ra * (Oa[1] - Na[1])]); }
}
}
return Fa.length >= 3 ? Fa : [];
}
function H(Da, Ea, Fa) {
var Ga = [];
for (var Ha = 0; Ha < Da.length; Ha++) {
var Ia = Da[Ha], Ja = Da[(Ha + 1) % Da.length], Ka = Ea[0] * Ia[0] + Ea[1] * Ia[1] - Fa, La = Ea[0] * Ja[0] + Ea[1] * Ja[1] - Fa;
if (Ka <= 0) Ga.push(Ia);
if ((Ka <= 0) !== (La <= 0)) { var Ma = Ka / (Ka - La); Ga.push([Ia[0] + Ma * (Ja[0] - Ia[0]), Ia[1] + Ma * (Ja[1] - Ia[1])]); }
}
return Ga.length >= 3 ? Ga : [];
}
function I(Da) {
var Ea = Da.slice(); if (o(Ea) < 0) Ea.reverse();
var Fa = [], Ga = 0;
while (Ea.length > 3 && Ga++ < 5000) {
var Ha = false;
for (var Ia = 0; Ia < Ea.length; Ia++) {
var Ja = Ea[(Ia - 1 + Ea.length) % Ea.length], Ka = Ea[Ia], La = Ea[(Ia + 1) % Ea.length];
if (t(Ja, Ka, La) <= 0) continue;
var Ma = true;
for (var Na = 0; Na < Ea.length && Ma; Na++) {
var Oa = Ea[Na]; if (Oa === Ja || Oa === Ka || Oa === La) continue;
if (t(Ja, Ka, Oa) >= 0 && t(Ka, La, Oa) >= 0 && t(La, Ja, Oa) >= 0) Ma = false;
}
if (!Ma) continue;
Fa.push([Ja, Ka, La]); Ea.splice(Ia, 1); Ha = true; break;
}
if (!Ha) break;
}
if (Ea.length >= 3) Fa.push(Ea);
return Fa;
}
function J(Da, Ea) {
if (Da.length < 3 || Ea.length < 3) return [];
if (F(Ea)) { var Fa = G(Da, Ea); return Fa.length ? [Fa] : []; }
if (F(Da)) { var Ga = G(Ea, Da); return Ga.length ? [Ga] : []; }
var Ha = [];
I(Ea).forEach(function (Ia) { var Ja = G(Da, Ia); if (Ja.length) Ha.push(Ja); });
return Ha;
}
function K(Da) {
var Ea = 0, Fa = 0, Ga = 0;
Da.forEach(function (Ha) { var Ia = Math.abs(o(Ha)); if (Ia < 1e-14) return; var Ja = q(Ha); Ea += Ia; Fa += Ia * Ja[0]; Ga += Ia * Ja[1]; });
return { A: Ea, cx: Ea > 0 ? Fa / Ea : 0, cz: Ea > 0 ? Ga / Ea : 0 };
}
var L = [
{ id: "macica-8", rotulo: "Laje maciça 8 cm", espessura: 0.08 },
{ id: "macica-10", rotulo: "Laje maciça 10 cm", espessura: 0.10 },
{ id: "macica-12", rotulo: "Laje maciça 12 cm", espessura: 0.12 },
{ id: "macica-15", rotulo: "Laje maciça 15 cm", espessura: 0.15 },
{ id: "macica-20", rotulo: "Laje maciça 20 cm", espessura: 0.20 }
];
var M = [
{ id: "revit-180-275", rotulo: "Espelho máximo de 180 mm, piso de 275 mm (padrão)", emax: 0.18, pmin: 0.275, larguraMin: 1.0, piso: null, guarda: "dois" }
];
var N = { dois: "Nos dois lados", um: "Só de um lado", nenhum: "Nenhum" };
var O = { revit: "Regras do tipo: piso mínimo do tipo", blondel: "Blondel RA: 2e + p entre 63 e 64 cm" };
function P(Da) { return /blondel/i.test(String(Da == null ? "" : Da)) ? "blondel" : "revit"; }
var Q = { reta: "Reta", L: "Em L (patamar de canto)", U: "Em U (patamar de meia-volta)",
retaP: "Reta com patamar", tres: "Três lances (dois patamares)", leque: "Em L com degraus em leque", caracol: "Caracol (coluna no centro)", helicoidal: "Helicoidal (vazio no centro)" };
function R() {
if (a.EscadaFormas) return a.EscadaFormas;
if (typeof require === "function") { try { return require("./escadaformas.js"); } catch (Da) {} }
return null;
}
var S = {
"ret": { rotulo: "Retangular", campos: [["b", "Largura b", 0.20], ["h", "Altura h", 0.40]], materiais: ["concreto", "madeira", "aco"] },
"circ": { rotulo: "Circular", campos: [["d", "Diâmetro", 0.30]], materiais: ["concreto", "madeira"] },
"I": { rotulo: "I / H", campos: [["d", "Altura d", 0.20], ["bf", "Mesa bf", 0.10], ["tw", "Alma tw", 0.006], ["tf", "Mesa tf", 0.008]], materiais: ["aco"] },
"U": { rotulo: "U", campos: [["d", "Altura d", 0.15], ["bf", "Aba bf", 0.05], ["tw", "Alma tw", 0.005], ["tf", "Aba tf", 0.007]], materiais: ["aco"] },
"L": { rotulo: "Cantoneira L", campos: [["a", "Aba a", 0.075], ["b", "Aba b", 0.075], ["t", "Espessura t", 0.006]], materiais: ["aco"] },
"tubo-ret": { rotulo: "Tubo retangular", campos: [["b", "Largura b", 0.10], ["h", "Altura h", 0.10], ["t", "Parede t", 0.005]], materiais: ["aco"] },
"tubo-circ": { rotulo: "Tubo circular", campos: [["D", "Diâmetro D", 0.10], ["t", "Parede t", 0.005]], materiais: ["aco"] }
};
var T = {
concreto: { rotulo: "Concreto armado", forma: true },
madeira: { rotulo: "Madeira serrada", forma: false },
aco: { rotulo: "Aço", forma: false, rho: 7850, fonte: "NBR 8800:2008 — massa específica do aço 7850 kg/m³" }
};
function U(Da, Ea) { var Fa = []; for (var Ga = 0; Ga < Ea; Ga++) { var Ha = 2 * Math.PI * Ga / Ea; Fa.push([Da * Math.cos(Ha), Da * Math.sin(Ha)]); } return Fa; }
var V = 1 - Math.PI / 4;
function W(Da, Ea, Fa, Ga) {
if (!(Fa > 1e-9)) return Da;
var Ha = [], Ia = Da.length;
Da.forEach(function (Ja, Ka) {
if (Ea.indexOf(Ka) < 0) { Ha.push(Ja); return; }
var La = Da[(Ka - 1 + Ia) % Ia], Ma = Da[(Ka + 1) % Ia];
var Na = Math.sqrt((Ja[0] - La[0]) * (Ja[0] - La[0]) + (Ja[1] - La[1]) * (Ja[1] - La[1])), Oa = Math.sqrt((Ma[0] - Ja[0]) * (Ma[0] - Ja[0]) + (Ma[1] - Ja[1]) * (Ma[1] - Ja[1]));
var Pa = [(Ja[0] - La[0]) / Na, (Ja[1] - La[1]) / Na], Qa = [(Ma[0] - Ja[0]) / Oa, (Ma[1] - Ja[1]) / Oa];
var Ra = [Ja[0] - Pa[0] * Fa + Qa[0] * Fa, Ja[1] - Pa[1] * Fa + Qa[1] * Fa];
for (var Sa = 0; Sa <= Ga; Sa++) { var Ta = Math.PI / 2 * Sa / Ga, Ua = Math.cos(Ta), Va = Math.sin(Ta); Ha.push([Ra[0] + Fa * (-Qa[0] * Ua + Pa[0] * Va), Ra[1] + Fa * (-Qa[1] * Ua + Pa[1] * Va)]); }
});
return Ha;
}
function X(Da) {
var Ea = Da || {}, Fa = Ea.forma, Ga = function (nb) { return b(Ea[nb], NaN); };
function Ha(nb) { return { ok: false, motivo: nb }; }
if (!S[Fa]) return Ha("Perfil desconhecido: " + Fa + ".");
var Ia = [], Ja = [], Ka, La, Ma, Na, Oa = 6;
var Pa = b(Ea.r, 0), Qa = b(Ea.ro, 0), Ra = b(Ea.ri, 0);
if (!(Pa >= 0 && Qa >= 0 && Ra >= 0)) return Ha("Raio de concordância negativo.");
if (Fa === "ret") {
var Sa = Ga("b"), Ta = Ga("h"); if (!(Sa > 0.01 && Ta > 0.01) || Sa > 3 || Ta > 3) return Ha("Seção retangular: b e h entre 1 cm e 3 m.");
Ia = [[-Sa / 2, -Ta / 2], [Sa / 2, -Ta / 2], [Sa / 2, Ta / 2], [-Sa / 2, Ta / 2]]; Ka = Sa * Ta; La = 2 * (Sa + Ta); Ma = Sa; Na = Ta;
} else if (Fa === "circ") {
var Ua = Ga("d"); if (!(Ua > 0.02) || Ua > 3) return Ha("Diâmetro entre 2 cm e 3 m.");
Ia = U(Ua / 2, 32); Ka = Math.PI * Ua * Ua / 4; La = Math.PI * Ua; Ma = Na = Ua;
} else if (Fa === "I" || Fa === "U") {
var Va = Ga("d"), Wa = Ga("bf"), Xa = Ga("tw"), Ya = Ga("tf");
if (!(Va > 0 && Wa > 0 && Xa > 0 && Ya > 0)) return Ha("Perfil " + Fa + ": d, bf, tw e tf maiores que zero.");
if (!(2 * Ya < Va)) return Ha("Perfil " + Fa + ": as duas mesas (2 × tf) não cabem na altura d.");
if (!(Xa < Wa)) return Ha("Perfil " + Fa + ": a alma (tw) tem de ser mais fina que a mesa (bf).");
var Za = -Va / 2, _a = Va / 2, $a = -Wa / 2, ab = Wa / 2, bb = Fa === "I" ? 4 : 2;
if (Pa > 0 && !(Pa <= Math.min(Fa === "I" ? (Wa - Xa) / 2 : Wa - Xa, Va / 2 - Ya) + 1e-9)) return Ha("Perfil " + Fa + ": o raio de concordância não cabe entre a alma e a ponta da mesa.");
var cb = Fa === "I" ? [[$a, Za], [ab, Za], [ab, Za + Ya], [Xa / 2, Za + Ya], [Xa / 2, _a - Ya], [ab, _a - Ya], [ab, _a], [$a, _a], [$a, _a - Ya], [-Xa / 2, _a - Ya], [-Xa / 2, Za + Ya], [$a, Za + Ya]]
: [[$a, Za], [ab, Za], [ab, Za + Ya], [$a + Xa, Za + Ya], [$a + Xa, _a - Ya], [ab, _a - Ya], [ab, _a], [$a, _a]];
Ia = W(cb, Fa === "I" ? [3, 4, 9, 10] : [3, 4], Pa, Oa);
Ka = 2 * Wa * Ya + (Va - 2 * Ya) * Xa + bb * V * Pa * Pa;
La = p(cb) - bb * (2 - Math.PI / 2) * Pa;
Ma = Wa; Na = Va;
} else if (Fa === "L") {
var db = Ga("a"), eb = Ga("b"), fb = Ga("t");
if (!(db > 0 && eb > 0 && fb > 0)) return Ha("Cantoneira: a, b e t maiores que zero.");
if (!(fb < Math.min(db, eb))) return Ha("Cantoneira: a espessura t tem de ser menor que as abas.");
if (Pa > 0 && !(Pa <= Math.min(db, eb) - fb + 1e-9)) return Ha("Cantoneira: o raio da raiz não cabe nas abas.");
Ia = W([[0, 0], [eb, 0], [eb, fb], [fb, fb], [fb, db], [0, db]], [3], Pa, Oa).map(function (nb) { return [nb[0] - eb / 2, nb[1] - db / 2]; });
Ka = fb * (db + eb - fb) + V * Pa * Pa; La = 2 * (db + eb) - (2 - Math.PI / 2) * Pa; Ma = eb; Na = db;
} else if (Fa === "tubo-ret") {
var gb = Ga("b"), hb = Ga("h"), ib = Ga("t");
if (!(gb > 0 && hb > 0 && ib > 0)) return Ha("Tubo: b, h e t maiores que zero.");
if (!(2 * ib < Math.min(gb, hb))) return Ha("Tubo: a parede (2 × t) não cabe na seção.");
var jb = gb / 2 - ib, kb = hb / 2 - ib;
if (!(Qa <= Math.min(gb, hb) / 2 + 1e-9) || !(Ra <= Math.min(jb, kb) + 1e-9)) return Ha("Tubo: os raios dos cantos não cabem na seção.");
Ia = W([[-gb / 2, -hb / 2], [gb / 2, -hb / 2], [gb / 2, hb / 2], [-gb / 2, hb / 2]], [0, 1, 2, 3], Qa, Oa);
Ja = [W([[-jb, -kb], [-jb, kb], [jb, kb], [jb, -kb]], [0, 1, 2, 3], Ra, Oa)];
Ka = (gb * hb - 4 * V * Qa * Qa) - ((gb - 2 * ib) * (hb - 2 * ib) - 4 * V * Ra * Ra);
La = 2 * (gb + hb) - 4 * (2 - Math.PI / 2) * Qa; Ma = gb; Na = hb;
} else if (Fa === "tubo-circ") {
var lb = Ga("D"), mb = Ga("t");
if (!(lb > 0 && mb > 0)) return Ha("Tubo: D e t maiores que zero.");
if (!(2 * mb < lb)) return Ha("Tubo: a parede (2 × t) não cabe no diâmetro.");
Ia = U(lb / 2, 32); Ja = [U(lb / 2 - mb, 32).reverse()];
Ka = Math.PI / 4 * (lb * lb - (lb - 2 * mb) * (lb - 2 * mb)); La = Math.PI * lb; Ma = Na = lb;
}
return { ok: true, forma: Fa, contorno: Ia, furos: Ja, area: Ka, perimetro: La, larg: Ma, alt: Na, rotulo: _(Ea) };
}
function Y(Da) { return String(Math.round(Da * 1000) / 10).replace(".", ","); }
function Z(Da) { return String(Math.round(Da * 10000) / 10).replace(".", ","); }
function _(Da) {
var Ea = Da.forma;
if (Da.cat) return String(Da.cat);
if (Ea === "ret") return Y(Da.b) + " × " + Y(Da.h) + " cm";
if (Ea === "circ") return "Ø " + Y(Da.d) + " cm";
if (Ea === "I" || Ea === "U") return Ea + " " + Z(Da.d) + " × " + Z(Da.bf) + " (tw " + Z(Da.tw) + ", tf " + Z(Da.tf) + ") mm";
if (Ea === "L") return "L " + Z(Da.a) + " × " + Z(Da.b) + " × " + Z(Da.t) + " mm";
if (Ea === "tubo-ret") return "Tubo " + Z(Da.b) + " × " + Z(Da.h) + " × " + Z(Da.t) + " mm";
if (Ea === "tubo-circ") return "Tubo Ø " + Z(Da.D) + " × " + Z(Da.t) + " mm";
return String(Ea || "");
}
var $ = { parede: "vertical", pilar: "vertical", escada: "vertical", laje: "nivel", viga: "nivel", cobertura: "nivel" };
var aa = ["nivelBase", "deslocBase", "restricaoSuperior", "deslocSuperior", "alturaNaoConectada"];
var ba = {
parede: { nivelBase: "Restrição da base", deslocBase: "Deslocamento da base", restricaoSuperior: "Restrição superior", deslocSuperior: "Deslocamento superior", alturaNaoConectada: "Altura não conectada" },
pilar: { nivelBase: "Nível base", deslocBase: "Deslocamento da base", restricaoSuperior: "Nível superior", deslocSuperior: "Deslocamento superior", alturaNaoConectada: "Altura não conectada" },
escada: { nivelBase: "Nível base", deslocBase: "Deslocamento da base", restricaoSuperior: "Nível superior", deslocSuperior: "Deslocamento superior", alturaNaoConectada: "Altura desejada da escada" },
laje: { nivelBase: "Nível", deslocBase: "Altura do deslocamento do nível" },
viga: { nivelBase: "Nível de referência", deslocBase: "Deslocamento do nível" },
cobertura: { nivelBase: "Nível da base", deslocBase: "Deslocamento da base" }
};
function ca(Da) {
var Ea = {};
j(Da).forEach(function (Fa) { if (Fa && Fa.id != null && Fa.elevacao != null && Fa.elevacao !== "" && f(Number(Fa.elevacao))) Ea[String(Fa.id)] = Number(Fa.elevacao); });
return Ea;
}
function da(Da) {
if (Da.tipo === "parede") return b(Da.cy, 0) - b(Da.altura, 0) / 2;
if (Da.tipo === "pilar") return Da.basePilar != null ? b(Da.basePilar, 0) : b(Da.cy, 0) - b(Da.altura, 0) / 2;
if (Da.tipo === "escada") return b(Da.escada && Da.escada.par && Da.escada.par.base, 0);
if (Da.tipo === "laje") return b(Da.cy, 0) + b(Da.altura, 0) / 2;
if (Da.tipo === "viga") return Da.topoViga != null ? b(Da.topoViga, 0) : b(Da.cy, 0) + b(Da.altura, 0) / 2;
if (Da.tipo === "cobertura") return b(Da.base, 0);
return 0;
}
function ea(Da) {
if (Da.tipo === "escada") return b(Da.escada && Da.escada.par && Da.escada.par.desnivel, 0);
return b(Da.altura, 0);
}
function fa(Da, Ea) {
var Fa = $[Ea], Ga = {};
if (!Fa || !Da || typeof Da !== "object" || Array.isArray(Da)) return Ga;
aa.forEach(function (Ha) {
if (Da[Ha] === undefined) return;
if (Fa === "nivel" && (Ha === "restricaoSuperior" || Ha === "deslocSuperior" || Ha === "alturaNaoConectada")) return;
if (Ha === "nivelBase" || Ha === "restricaoSuperior") { Ga[Ha] = Da[Ha] == null || Da[Ha] === "" ? null : String(Da[Ha]).slice(0, 120); return; }
if (Da[Ha] === null || Da[Ha] === "") { Ga[Ha] = null; return; }
var Ia = Number(Da[Ha]);
if (!isFinite(Ia)) return;
if (Ha === "alturaNaoConectada" && !(Ia >= 0.1 && Ia <= 60)) return;
if ((Ha === "deslocBase" || Ha === "deslocSuperior") && Math.abs(Ia) > 200) return;
Ga[Ha] = h(Ia);
});
return Ga;
}
function ga(Da, Ea) {
Object.keys(Ea).forEach(function (Fa) {
if (Ea[Fa] === null && Fa !== "restricaoSuperior" && Fa !== "nivelBase") delete Da[Fa];
else Da[Fa] = Ea[Fa];
});
if (Ea.nivelBase !== undefined) { if (Ea.nivelBase == null) { delete Da.nivelBase; delete Da.nivelId; } else Da.nivelId = Ea.nivelBase; }
Da.v = 2;
}
var ha = [
{ v: 0, id: "eixo", nome: "Linha central da parede" },
{ v: 1, id: "nucleo", nome: "Linha central do núcleo" },
{ v: 2, id: "acabExt", nome: "Face de acabamento: Externa", antigo: "Face de acabamento: exterior" },
{ v: 3, id: "acabInt", nome: "Face de acabamento: Interna", antigo: "Face de acabamento: interior" },
{ v: 4, id: "nucleoExt", nome: "Face do núcleo: externa", antigo: "Face do núcleo: exterior" },
{ v: 5, id: "nucleoInt", nome: "Face do núcleo: interna", antigo: "Face do núcleo: interior" }
];
function ia(Da) {
if (Da == null || Da === "" || typeof Da === "boolean") return null;
if (typeof Da === "number" || /^\d+$/.test(String(Da))) { var Ea = Number(Da); return Ea >= 0 && Ea <= 5 && Ea === Math.floor(Ea) ? Ea : null; }
var Fa = String(Da);
for (var Ga = 0; Ga < ha.length; Ga++) if (ha[Ga].id === Fa || ha[Ga].nome === Fa || (ha[Ga].antigo && ha[Ga].antigo === Fa)) return ha[Ga].v;
return null;
}
function ja(Da) {
var Ea = b(Da.espessura, 0), Fa = Da.tipoParede, Ga = 0, Ha = 0, Ia = false;
j(Fa && Fa.camadas).forEach(function (Ja) { Ia = true; if (Ja.face === "fora") Ga += b(Ja.e, 0); else if (Ja.face === "dentro") Ha += b(Ja.e, 0); });
if (!Ia || Ga + Ha > Ea) return { fora: 0, nucleo: Ea, dentro: 0, t: Ea };
return { fora: Ga, nucleo: Ea - Ga - Ha, dentro: Ha, t: Ea };
}
function ka(Da, Ea) {
var Fa = ja(Da), Ga = Fa.t / 2, Ha = 0;
if (Ea === 1) Ha = -Ga + Fa.fora + Fa.nucleo / 2;
else if (Ea === 2) Ha = -Ga;
else if (Ea === 3) Ha = Ga;
else if (Ea === 4) Ha = -Ga + Fa.fora;
else if (Ea === 5) Ha = Ga - Fa.dentro;
return Da.inverterFaces ? -Ha : Ha;
}
var la = { eixo: "nucleoInt", nucleo: "nucleoInt", nucleoInt: "nucleoExt", nucleoExt: "nucleo", acabInt: "nucleo", acabExt: "nucleo" };
var ma = { eixo: "pelo meio da parede", nucleo: "pelo meio do núcleo", nucleoInt: "pela face interna do núcleo", nucleoExt: "pela face externa do núcleo",
acabInt: "pela face de acabamento interna", acabExt: "pela face de acabamento externa" };
function na(Da) { var Ea = ia(Da); return la[ha[Ea == null ? 0 : Ea].id]; }
function oa(Da) { var Ea = ia(Da); return ma[ha[Ea == null ? 0 : Ea].id]; }
function pa(Da, Ea) {
if (Da.arco && d()) { d().deslocarPorLinha(Da, Ea); return; }
var Fa = b(Da.rotY, 0);
Da.cx = h(b(Da.cx, 0) - Ea * Math.sin(Fa)); Da.cz = h(b(Da.cz, 0) - Ea * Math.cos(Fa));
}
var qa = { "Nenhum": null, "Exterior": "fora", "Interior": "dentro" };
var ra = { "Não virar": null, "Exterior": "fora", "Interior": "dentro", "Ambos": "ambos" };
function sa(Da, Ea) {
if (Da == null || Da === "") return null;
var Fa = String(Da);
if (Object.prototype.hasOwnProperty.call(Ea, Fa)) return Ea[Fa];
if (Fa === "fora" || Fa === "dentro" || (Fa === "ambos" && Ea === ra)) return Fa;
if (Fa === "nenhum" || Fa === "nao") return null;
return undefined;
}
function ta(Da, Ea) { for (var Fa in Ea) if (Ea.hasOwnProperty(Fa) && Ea[Fa] === (Da || null)) return Fa; return null; }
var ua = { pilar: 4, viga: 3, laje: 2, parede: 1 };
var va = ["c1Altura", "c1Desloc", "c2Altura", "c2Desloc", "cProlonga"];
function wa(Da, Ea) {
var Fa = Da.length, Ga = [];
function Ha(Qa, Ra) { var Sa = Ra.x - Qa.x, Ta = Ra.z - Qa.z, Ua = Math.sqrt(Sa * Sa + Ta * Ta); return Ua > 1e-9 ? [-Ta / Ua, Sa / Ua] : null; }
for (var Ia = 0; Ia < Fa; Ia++) {
var Ja = Ia > 0 ? Ha(Da[Ia - 1], Da[Ia]) : null, Ka = Ia < Fa - 1 ? Ha(Da[Ia], Da[Ia + 1]) : null, La;
if (Ja && Ka) {
var Ma = Ja[0] + Ka[0], Na = Ja[1] + Ka[1], Oa = Math.sqrt(Ma * Ma + Na * Na), Pa = Oa > 1e-9 ? (Ma / Oa) * Ja[0] + (Na / Oa) * Ja[1] : 1;
La = Oa > 1e-9 && Pa > 0.2 ? [Ma / Oa / Pa, Na / Oa / Pa] : Ja;
} else La = Ja || Ka || [0, 0];
Ga.push({ x: h(Da[Ia].x - Ea * La[0]), y: Da[Ia].y, z: h(Da[Ia].z - Ea * La[1]) });
}
return Ga;
}
function xa(Da, Ea, Fa) {
var Ga = {}; Object.keys(Fa).forEach(function (Ja) { Ga[Ja] = Fa[Ja]; }); Ga._p9cam = true;
var Ha = Da.guarda(Ea, Ga); if (!Ha) return null;
var Ia = Da.guarda(wa(Ha.guarda.pts, b(Fa.deslocCaminho, 0)), Ga); if (!Ia) return null;
Ia.guarda.pts = Ha.guarda.pts;
Ia.guarda.par.deslocCaminho = h(b(Fa.deslocCaminho, 0));
return Ia;
}
function ya(Da, Ea) {
function Fa(Ga, Ha) { var Ia = Ga.x - Ha.x, Ja = Ga.z - Ha.z, Ka = Math.sqrt(Ia * Ia + Ja * Ja) || 1; return { x: h(Ga.x + Ia / Ka * Ea), y: Ga.y, z: h(Ga.z + Ja / Ka * Ea) }; }
return [Fa(Da[0], Da[1])].concat(Da, [Fa(Da[Da.length - 1], Da[Da.length - 2])]);
}
function za(Da, Ea) {
if (!Da || !Ea) return Da;
var Fa = Da.guarda.par, Ga = [], Ha = 0, Ia = Da._exato || null;
va.forEach(function (Ja) { var Ka = Number(Ea[Ja]); if (Ea[Ja] != null && Ea[Ja] !== "" && isFinite(Ka) && Math.abs(Ka) <= 3) Fa[Ja] = h(Ka); });
[1, 2].forEach(function (Ja) {
var Ka = b(Fa["c" + Ja + "Altura"], 0); if (!(Ka >= 0.3 && Ka <= 2)) return;
var La = wa(Da.guarda.pts, b(Fa["c" + Ja + "Desloc"], 0));
if (b(Fa.cProlonga, 0) > 0.01 && La.length > 1) La = ya(La, b(Fa.cProlonga, 0));
for (var Ma = 0; Ma + 1 < La.length; Ma++) {
var Na = La[Ma], Oa = La[Ma + 1], Pa = Math.sqrt((Oa.x - Na.x) * (Oa.x - Na.x) + (Oa.y - Na.y) * (Oa.y - Na.y) + (Oa.z - Na.z) * (Oa.z - Na.z));
Ga.push({ n: Ja, a: { x: Na.x, y: h(Na.y + Ka), z: Na.z }, b: { x: Oa.x, y: h(Oa.y + Ka), z: Oa.z } }); Ha += Pa;
}
});
if (!Ga.length) return Da;
Da.guarda.corrimaos = Ga;
Da.medidas.comprimentoCorrimao = g(Ha);
if (Ia && Ia.medidas) Ia.medidas.comprimentoCorrimao = Ha;
return Da;
}
var Aa = 0.0127;
function Ba(Da, Ea) {
if (!Da || !Ea) return Da; var Fa = Da.guarda.par, Ga = Da._exato, Ha = 0, Ia, Ja;
if (b(Ea.guia, 0) > 0) { Fa.guia = h(Ea.guia); Da.guarda.guias = []; for (Ia = 0; Ia + 1 < Da.guarda.pts.length; Ia++) { var Ka = Da.guarda.pts[Ia], La = Da.guarda.pts[Ia + 1]; if (Math.abs(La.x - Ka.x) + Math.abs(La.z - Ka.z) > 0.02) Da.guarda.guias.push({ a: { x: Ka.x, y: h(Ka.y + Fa.guia / 2), z: Ka.z }, b: { x: La.x, y: h(La.y + Fa.guia / 2), z: La.z } }); } }
if (Ea.soCorrimao) {
Fa.soCorrimao = true; Fa.lado = b(Ea.lado, 1) < 0 ? -1 : 1; Da.guarda.montantes = []; Da.guarda.corrimao = []; var Ma = [];
j(Da.guarda.corrimaos).forEach(function (fb) {
var gb = fb.b.x - fb.a.x, hb = fb.b.z - fb.a.z, ib = Math.sqrt(gb * gb + hb * hb), jb = Math.max(1, Math.round(ib / 1.0)); if (ib < 0.2) return;
for (Ja = 0; Ja < jb; Ja++) { var kb = (Ja + 0.5) / jb, lb = fb.a.x + gb * kb, mb = fb.a.z + hb * kb, nb = fb.a.y + (fb.b.y - fb.a.y) * kb, ob = 0.10 * Fa.lado; Ma.push({ a: { x: h(lb), y: h(nb), z: h(mb) }, b: { x: h(lb - hb / ib * ob), y: h(nb - 0.05), z: h(mb + gb / ib * ob) } }); }
});
Da.guarda.suportes = Ma; Da.area = 0; Da.medidas.area = 0; Da.medidas.montantes = 0; Da.medidas.comprimentoMontantes = 0; if (Ga) { Ga.area = 0; if (Ga.medidas) { Ga.medidas.area = 0; Ga.medidas.comprimentoMontantes = 0; } }
return Da;
}
var Na = b(Ea.balaustre, 0); if (!(Na >= 0.05 && Na <= 0.2)) return Da;
Fa.balaustre = h(Na); var Oa = [], Pa = [], Qa = Fa.altura, Ra = Da.guarda.pts, Sa = Da.guarda.montantes, Ta = Fa.secMontante;
for (Ia = 0; Ia + 1 < Ra.length; Ia++) {
var Ua = Ra[Ia], Va = Ra[Ia + 1], Wa = Va.x - Ua.x, Xa = Va.z - Ua.z, Ya = Math.sqrt(Wa * Wa + Xa * Xa); if (Ya < 0.02) continue;
Pa.push({ a: { x: Ua.x, y: h(Ua.y + 0.10), z: Ua.z }, b: { x: Va.x, y: h(Va.y + 0.10), z: Va.z } });
var Za = Math.max(1, Math.ceil(Math.sqrt(Wa * Wa + Xa * Xa + (Va.y - Ua.y) * (Va.y - Ua.y)) / Fa.espac - 1e-9)), _a = Ya / Za, $a = _a - Ta, ab = Math.max(0, Math.ceil(($a - Na) / (Na + Aa) - 1e-9)), bb = ($a - ab * Aa) / (ab + 1);
for (var cb = 0; cb < Za; cb++) for (Ja = 1; Ja <= ab; Ja++) { var db = (cb * _a + Ta / 2 + Ja * bb + (Ja - 0.5) * Aa) / Ya; Oa.push({ x: h(Ua.x + Wa * db), y: h(Ua.y + (Va.y - Ua.y) * db + 0.10), z: h(Ua.z + Xa * db) }); }
}
var eb = []; if (j(Da.guarda.corrimaos).length) Sa.forEach(function (fb) {
var gb = {}; Da.guarda.corrimaos.forEach(function (hb) {
var ib = hb.b.x - hb.a.x, jb = hb.b.z - hb.a.z, kb = ib * ib + jb * jb; if (kb < 0.0025) return; var lb = ((fb.x - hb.a.x) * ib + (fb.z - hb.a.z) * jb) / kb; if (lb < -0.02 || lb > 1.02) return;
var mb = hb.a.x + ib * lb, nb = hb.a.z + jb * lb, ob = hb.a.y + (hb.b.y - hb.a.y) * lb, pb = Math.sqrt((mb - fb.x) * (mb - fb.x) + (nb - fb.z) * (nb - fb.z)); if (pb < 0.03 || pb > 0.12 || ob < fb.y || ob > fb.y + Qa || gb[hb.n]) return;
gb[hb.n] = 1; eb.push({ a: { x: h(mb), y: h(ob - 0.015), z: h(nb) }, b: { x: fb.x, y: h(ob - 0.05), z: fb.z } });
});
});
if (eb.length) Da.guarda.suportes = eb;
Da.guarda.balaustres = Oa; Da.guarda.travessas = Pa; Ha = Oa.length * (Qa - 0.10); Da.medidas.balaustres = Oa.length; Da.medidas.comprimentoBalaustres = g(Ha); if (Ga && Ga.medidas) Ga.medidas.comprimentoBalaustres = Ha;
return Da;
}
var Ca = {
TIPOS_LAJE: L, PERFIS: S, MATERIAIS: T, TIPOS_ESCADA: M, GUARDA_ESCADA: N,
REGRAS_ESCADA: O, regraEscada: P, FORMAS_ESCADA: Q,
RESTR_TIPO: $, CAMPOS_RESTR: aa, ROTULOS_RESTR: ba, mapaNiveis: ca,
LINHAS_LOC: ha, VIRAR_EXT: qa, VIRAR_INS: ra, PRIORIDADE_UNIAO: ua,
linhaLocDe: ia, wLinhaLoc: ka, ladosParede: ja, rotuloVirar: ta,
proximaLinhaLoc: na, linhaLocCurto: oa,
intersecao: J, momentos: K, triangular: I,
RECUO_JUNTA_ACO: 0.0127,
areaSinal: o, perimetro: p, dentro: r, centroide: q, poligonoSimples: w,
frameDe: y, aMundo: z, aLocal: A, secao: X, rotuloPerfil: _,
eixo: function (Da, Ea, Fa) {
var Ga = l(Da), Ha = l(Ea);
if (!f(Ga[0]) || !f(Ga[1]) || !f(Ha[0]) || !f(Ha[1])) return null;
var Ia = Math.sqrt((Ha[0] - Ga[0]) * (Ha[0] - Ga[0]) + (Ha[1] - Ga[1]) * (Ha[1] - Ga[1]));
if (!(Ia >= 0.3)) return null;
return { x0: h(Ga[0]), z0: h(Ga[1]), x1: h(Ha[0]), z1: h(Ha[1]), nome: String(Fa == null ? "" : Fa).trim().slice(0, 12) || "?" };
},
proximoNomeEixo: function (Da, Ea, Fa) {
var Ga = l(Ea), Ha = l(Fa), Ia = Math.abs(Ha[1] - Ga[1]) > Math.abs(Ha[0] - Ga[0]);
var Ja = {}; j(Da).forEach(function (Na) { Ja[String(Na && Na.nome).toUpperCase()] = 1; });
if (Ia) { for (var Ka = 1; Ka < 1000; Ka++) if (!Ja[String(Ka)]) return String(Ka); return "?"; }
for (var La = 0; La < 702; La++) {
var Ma = La < 26 ? String.fromCharCode(65 + La) : String.fromCharCode(64 + Math.floor(La / 26)) + String.fromCharCode(65 + (La % 26));
if (Ma === "I" || Ma === "O") continue;
if (!Ja[Ma]) return Ma;
}
return "?";
},
tipoParede: function (Da) {
if (!Da || !Da.ok) return null;
var Ea = [];
function Fa(Ia, Ja) { if (Ja.hach) Ia.hach = Ja.hach; if (Ja.mat3d) Ia.mat3d = Ja.mat3d; if (Ja.pesoM2 != null && isFinite(Number(Ja.pesoM2))) Ia.pesoM2 = Number(Ja.pesoM2); if (Ja.pag) Ia.pag = k(Ja.pag); return Ia; }
j(Da.fora).slice().reverse().forEach(function (Ia) { Ea.push(Fa({ id: Ia.id, rotulo: Ia.rotulo, face: "fora", e: h(b(Ia.espessura, 0) / 1000), material: Ia.material || "", servico: Ia.servico || "" }, Ia)); });
Ea.push(Fa({ id: (Da.nucleo && Da.nucleo.id) || "nucleo", rotulo: (Da.nucleo && Da.nucleo.rotulo) || "Núcleo", face: "nucleo", e: h(b(Da.espessuraNucleo, 0) / 1000), material: (Da.nucleo && Da.nucleo.tipo) || "", servico: (Da.nucleo && Da.nucleo.tipo === "woodframe") ? "Quadro de madeira" : (Da.nucleo && Da.nucleo.tipo === "seco" ? "Quadro de perfis de aço" : "Alvenaria") }, Da.nucleo || {}));
j(Da.dentro).forEach(function (Ia) { Ea.push(Fa({ id: Ia.id, rotulo: Ia.rotulo, face: "dentro", e: h(b(Ia.espessura, 0) / 1000), material: Ia.material || "", servico: Ia.servico || "" }, Ia)); });
var Ga = Ea.reduce(function (Ia, Ja) { return Ia + Ja.e; }, 0);
var Ha = { id: String(Da.id || "custom"), rotulo: String(Da.rotulo || "Parede"), espessura: h(Ga), camadas: Ea };
if (Da.wf && typeof Da.wf === "object") Ha.wf = k(Da.wf);
if (Da.funcao) Ha.funcao = String(Da.funcao);
if (Da.seco && typeof Da.seco === "object") Ha.seco = k(Da.seco);
if (Da.alv && typeof Da.alv === "object") Ha.alv = k(Da.alv);
return Ha;
},
marcarParede: function (Da, Ea) {
if (!Da) return Da;
Ea = Ea || {};
Da.b2 = 1; Da.unir = Ea.unir !== false; Da.anexarTopo = !!Ea.anexarTopo;
if (Ea.juntaCanto === "esquadria") Da.juntaCanto = "esquadria";
if (Ea.nivelId != null) Da.nivelId = String(Ea.nivelId);
if (Ea.tipoParede && Ea.tipoParede.espessura > 0) {
Da.tipoParede = k(Ea.tipoParede);
Da.espessura = g(Ea.tipoParede.espessura);
Da.volume = g(Da.comprimento * Da.altura * Da.espessura);
}
var Fa = ia(Ea.linhaLoc);
if (Fa) { Da.linhaLoc = Fa; pa(Da, ka(Da, Fa)); }
if (Ea.restricoes) this.restringir(Da, Ea.restricoes, Ea.niveis);
if (Da.arco && d()) { var Ga = d().brutos(Da); if (Ga) { Da.area = g(Ga.area); Da.volume = g(Ga.volume); } }
return Da;
},
validarPoligono: function (Da) {
var Ea = v(Da);
if (Ea.some(function (Fa) { return !f(Fa[0]) || !f(Fa[1]); })) return { ok: false, motivo: "Há ponto inválido no contorno." };
if (Ea.length < 3) return { ok: false, motivo: "O contorno precisa de pelo menos 3 pontos." };
if (!w(Ea)) return { ok: false, motivo: "O contorno cruza a si mesmo." };
if (Math.abs(o(Ea)) < 0.01) return { ok: false, motivo: "O contorno não fecha área (pontos alinhados ou muito próximos)." };
return { ok: true, pts: Ea };
},
validarFuro: function (Da, Ea, Fa) {
var Ga = this.validarPoligono(Ea); if (!Ga.ok) return Ga;
var Ha = v(Da), Ia = Ga.pts;
if (!Ia.every(function (Ka) { return r(Ka, Ha) && !Ha.some(function (La, Ma) { return s(Ka, La, Ha[(Ma + 1) % Ha.length]) < 1e-6; }); })) return { ok: false, motivo: "O furo tem de ficar inteiro dentro da laje." };
if (x(Ia, Ha)) return { ok: false, motivo: "O furo cruza a borda da laje." };
var Ja = j(Fa).some(function (Ka) {
var La = v(Ka && Ka.pts ? Ka.pts : Ka);
return x(Ia, La) || Ia.some(function (Ma) { return r(Ma, La); }) || La.some(function (Ma) { return r(Ma, Ia); });
});
if (Ja) return { ok: false, motivo: "O furo encosta em outro furo da laje." };
return { ok: true, pts: Ia };
},
lajeContorno: function (Da, Ea) {
if (d() && d().temArco(Da)) return d().lajeContorno(this, Da, Ea);
Ea = Ea || {};
var Fa = this.validarPoligono(Da); if (!Fa.ok) return null;
var Ga = b(Ea.espessura, 0.12), Ha = b(Ea.topo, 0);
if (!(Ga >= 0.03 && Ga <= 1)) return null;
var Ia = { tipo: "laje", ifc: "IFCSLAB", b2: 1, contorno: n(Fa.pts.map(m), Da), furos: [], altura: g(Ga), cy: g(Ha - Ga / 2), rotY: 0 };
if (Ea.tipoLaje) Ia.tipoLaje = { id: String(Ea.tipoLaje.id || ""), rotulo: String(Ea.tipoLaje.rotulo || "") };
if (Ea.nivelId != null) Ia.nivelId = String(Ea.nivelId);
var Ja = this;
j(Ea.furos).forEach(function (Ka) { var La = Ja.validarFuro(Fa.pts, Ka, Ia.furos); if (La.ok) Ia.furos.push({ pts: La.pts.map(m) }); });
this.recalcLaje(Ia);
if (Ea.restricoes) this.restringir(Ia, Ea.restricoes, Ea.niveis);
return Ia;
},
recalcLaje: function (Da) {
if (d() && d().temArco(Da.contorno)) return d().recalcLaje(this, Da);
var Ea = v(Da.contorno), Fa = this, Ga = [], Ha = [];
j(Da.furos).forEach(function (Ra, Sa) {
var Ta = Fa.validarFuro(Ea, Ra && Ra.pts, Ga);
if (Ta.ok) { var Ua = { pts: Ta.pts.map(m) }; if (Ra.de != null) Ua.de = Ra.de; Ga.push(Ua); } else Ha.push("furo " + (Sa + 1) + " ignorado: " + Ta.motivo);
});
Da.furos = Ga;
var Ia = Math.abs(o(Ea)), Ja = 0, Ka = p(Ea);
Ga.forEach(function (Ra) { var Sa = v(Ra.pts); Ja += Math.abs(o(Sa)); Ka += p(Sa); });
var La = Ea.map(function (Ra) { return Ra[0]; }), Ma = Ea.map(function (Ra) { return Ra[1]; });
var Na = Math.min.apply(null, La), Oa = Math.max.apply(null, La), Pa = Math.min.apply(null, Ma), Qa = Math.max.apply(null, Ma);
Da.cx = h((Na + Oa) / 2); Da.cz = h((Pa + Qa) / 2); Da.comprimento = h(Math.max(0.01, Oa - Na)); Da.espessura = h(Math.max(0.01, Qa - Pa)); Da.rotY = 0;
Da.area = g(Ia - Ja); Da.areaFuros = g(Ja); Da.volume = g((Ia - Ja) * Da.altura); Da.perimetro = g(Ka);
i(Da, { area: Ia - Ja, areaFuros: Ja, volume: (Ia - Ja) * b(Da.altura, 0), perimetro: Ka });
if (Ha.length) Da.avisos = Ha; else delete Da.avisos;
return Da;
},
pilarPerfil: function (Da, Ea) {
Ea = Ea || {};
var Fa = l(Da); if (!f(Fa[0]) || !f(Fa[1])) return null;
var Ga = X(Ea.perfil); if (!Ga.ok) return null;
var Ha = T[Ea.material] ? Ea.material : "concreto";
var Ia = b(Ea.base, 0), Ja = b(Ea.altura, 2.8);
if (!(Ja > 0.1) || Ja > 30) return null;
var Ka = { tipo: "pilar", ifc: "IFCCOLUMN", b2: 1, cx: h(Fa[0]), cz: h(Fa[1]), cy: g(Ia + Ja / 2), altura: g(Ja), rotY: h(b(Ea.rotY, 0)),
perfil: k(Ea.perfil), material: Ha, basePilar: g(Ia) };
if (Ea.nivelId != null) Ka.nivelId = String(Ea.nivelId);
this.recalcPeca(Ka);
if (Ea.restricoes) this.restringir(Ka, Ea.restricoes, Ea.niveis);
return Ka;
},
vigaPerfil: function (Da, Ea, Fa) {
Fa = Fa || {};
if (Fa.arco && Fa.arco.m) return d() ? d().vigaCurva(this, Da, Ea, Fa) : null;
var Ga = l(Da), Ha = l(Ea), Ia = Ha[0] - Ga[0], Ja = Ha[1] - Ga[1], Ka = Math.sqrt(Ia * Ia + Ja * Ja);
if (!(Ka > 0.05)) return null;
var La = X(Fa.perfil); if (!La.ok) return null;
var Ma = T[Fa.material] ? Fa.material : "concreto", Na = b(Fa.topo, 2.8);
var Oa = { tipo: "viga", ifc: "IFCBEAM", b2: 1, cx: h((Ga[0] + Ha[0]) / 2), cz: h((Ga[1] + Ha[1]) / 2), comprimento: g(Ka), rotY: h(Math.atan2(-Ja, Ia)),
perfil: k(Fa.perfil), material: Ma, topoViga: g(Na) };
if (Fa.nivelId != null) Oa.nivelId = String(Fa.nivelId);
this.recalcPeca(Oa);
if (Fa.restricoes) this.restringir(Oa, Fa.restricoes, Fa.niveis);
return Oa;
},
recalcPeca: function (Da) {
var Ea = X(Da.perfil); if (!Ea.ok) { Da.avisos = [Ea.motivo]; return Da; }
var Fa = T[Da.material] || T.concreto;
Da.secaoArea = h(Ea.area); Da.perimetroSecao = h(Ea.perimetro); Da.perfilRotulo = Ea.rotulo;
if (Da.tipo === "pilar") {
var Ga = b(Da.altura, 2.8), Ha = Da.basePilar != null ? b(Da.basePilar, 0) : b(Da.cy, 0) - Ga / 2;
Da.comprimento = h(Ea.larg); Da.espessura = h(Ea.alt); Da.cy = g(Ha + Ga / 2);
Da.area = h(Ea.area); Da.volume = h(Ea.area * Ga); Da.comprimentoPilar = g(Ga);
Da.areaForma = h(Ea.perimetro * Ga);
i(Da, { area: Ea.area, volume: Ea.area * Ga, comprimentoPilar: Ga, perimetroSecao: Ea.perimetro, areaForma: Ea.perimetro * Ga, massa: Fa.rho ? Ea.area * Ga * Fa.rho : null });
} else {
if (Da.arco && d()) return d().recalcViga(Da, Ea, Fa);
var Ia = Math.max(0.01, b(Da.comprimento, 0) - b(Da.recuoIni, 0) - b(Da.recuoFim, 0)), Ja = Da.topoViga != null ? b(Da.topoViga, 2.8) : b(Da.cy, 0) + b(Da.altura, 0) / 2;
Da.altura = h(Ea.alt); Da.espessura = h(Ea.larg); Da.cy = g(Ja - Ea.alt / 2);
Da.volume = h(Ea.area * Ia); Da.comprimentoViga = g(Ia);
Da.area = h((Fa.forma && Ea.forma === "ret" ? (2 * Ea.alt + Ea.larg) : Ea.perimetro) * Ia);
Da.areaForma = Da.area;
i(Da, { volume: Ea.area * Ia, comprimentoViga: Ia, area: (Fa.forma && Ea.forma === "ret" ? (2 * Ea.alt + Ea.larg) : Ea.perimetro) * Ia, perimetroSecao: Ea.perimetro, massa: Fa.rho ? Ea.area * Ia * Fa.rho : null });
}
var Ka = c(); if (Ka) Ka.posPeca(Da, Ea, Fa);
Da.massa = Fa.rho ? g(Da.volume * Fa.rho) : null;
delete Da.avisos;
return Da;
},
recuosViga: function (Da, Ea) {
var Fa = y(Da), Ga = Fa.L, Ha = [0, 0], Ia = X(Da.perfil);
var Ja = Da.topoViga != null ? b(Da.topoViga, 0) : b(Da.cy, 0) + b(Da.altura, 0) / 2, Ka = Ja - (Ia.ok ? Ia.alt : b(Da.altura, 0));
[0, 1].forEach(function (La) {
var Ma = z(Fa, La === 0 ? -Ga / 2 : Ga / 2, 0), Na = La === 0 ? [Fa.co, -Fa.si] : [-Fa.co, Fa.si];
j(Ea).forEach(function (Oa) {
var Pa = X(Oa.perfil); if (!Pa.ok || Oa === Da) return;
var Qa = b(Oa.altura, 0), Ra = Oa.basePilar != null ? b(Oa.basePilar, 0) : b(Oa.cy, 0) - Qa / 2;
if (Math.min(Ra + Qa, Ja) - Math.max(Ra, Ka) < 0.01) return;
var Sa = y(Oa), Ta = A(Sa, Ma[0], Ma[1]), Ua = [Na[0] * Sa.co - Na[1] * Sa.si, Na[0] * Sa.si + Na[1] * Sa.co];
var Va = Pa.larg / 2, Wa = Pa.alt / 2, Xa;
if (Pa.forma === "circ" || Pa.forma === "tubo-circ") {
var Ya = Ta[0] * Ta[0] + Ta[1] * Ta[1] - Va * Va; if (Ya > 1e-9) return;
var Za = Ta[0] * Ua[0] + Ta[1] * Ua[1]; Xa = -Za + Math.sqrt(Math.max(0, Za * Za - Ya));
} else {
if (Math.abs(Ta[0]) > Va + 1e-6 || Math.abs(Ta[1]) > Wa + 1e-6) return;
Xa = Infinity;
if (Math.abs(Ua[0]) > 1e-12) Xa = Math.min(Xa, ((Ua[0] > 0 ? Va : -Va) - Ta[0]) / Ua[0]);
if (Math.abs(Ua[1]) > 1e-12) Xa = Math.min(Xa, ((Ua[1] > 0 ? Wa : -Wa) - Ta[1]) / Ua[1]);
}
var _a = Xa + (Da.material === "aco" && Oa.material === "aco" ? Ca.RECUO_JUNTA_ACO : 0);
if (isFinite(_a) && _a > Ha[La]) Ha[La] = _a;
});
});
if (Ha[0] + Ha[1] > Ga - 0.05) return [0, 0];
return [h(Ha[0]), h(Ha[1])];
},
tipoEscada: function (Da) {
return M.filter(function (Ea) { return Ea.id === Da; })[0] || M[0];
},
escadaCalc: function (Da, Ea) {
Ea = Ea || {};
Da = b(Da, 0);
var Fa = this.tipoEscada(Ea.tipoId);
var Ga = b(Ea.emax, Fa.emax), Ha = b(Ea.pmin, Fa.pmin), Ia = b(Ea.piso, Fa.piso), Ja = 0.16;
if (!(Da >= 0.3) || Da > 12) return { ok: false, motivo: "Desnível entre 0,30 e 12 m." };
if (!(Ga >= 0.12 && Ga <= 0.25)) return { ok: false, motivo: "Espelho máximo entre 12 e 25 cm." };
if (!(Ha >= 0.15 && Ha <= 0.6)) return { ok: false, motivo: "Profundidade mínima do piso entre 15 e 60 cm." };
if (Ia != null && !(Ia >= 0.15 && Ia <= 0.6)) return { ok: false, motivo: "Profundidade do piso entre 15 e 60 cm." };
var Ka = b(Ea.n, 0) >= 2 ? Math.round(b(Ea.n, 0)) : Math.ceil(Da / Ga - 1e-9);
if (Ka < 2) Ka = 2;
var La = Da / Ka;
var Ma = P(Ea.regra);
var Na = g(Math.max(Ha, Ia != null ? Ia : 0));
if (Ma === "blondel") {
Na = Math.floor((0.64 - 2 * La) * 200 + 1e-9) / 200;
if (2 * La + Na < 0.63 - 1e-9) Na = Math.ceil((0.63 - 2 * La) * 200 - 1e-9) / 200;
Na = g(Na);
if (!(Na > 0.15)) return { ok: false, motivo: "Regra de Blondel: com " + Ka + " espelhos o piso ficaria com " + Y(Na) + " cm — aumente o número de degraus." };
}
var Oa = 2 * La + Na, Pa = [];
if (Ma === "blondel" && Na < Ha - 1e-9) Pa.push("Blondel: piso de " + Y(Na) + " cm abaixo da profundidade mínima do tipo (" + Y(Ha) + " cm).");
if (La > Ga + 1e-9) Pa.push("Espelho de " + Y(La) + " cm passa do máximo de " + Y(Ga) + " cm do tipo.");
if (La < Ja - 1e-9) Pa.push("Espelho de " + Y(La) + " cm abaixo de " + Y(Ja) + " cm (faixa usual 16 a 18 cm).");
if (Na < 0.28 - 1e-9) Pa.push("Piso de " + Y(Na) + " cm abaixo de 28 cm.");
if (Ma !== "blondel" && (Oa < 0.63 - 1e-9 || Oa > 0.64 + 1e-9)) Pa.push("Blondel: 2e + p = " + Y(Oa) + " cm, fora de 63 a 64 cm (conforto, NBR 9050/NBR 9077) — o piso fica o do tipo.");
var Qa = b(Ea.larguraMin, Fa.larguraMin);
if (Ea.largura != null && Qa > 0 && b(Ea.largura, 0) < Qa - 1e-9) Pa.push("Largura do lance " + Y(b(Ea.largura, 0)) + " cm abaixo da mínima do tipo (" + Y(Qa) + " cm).");
return { ok: true, n: Ka, e: h(La), p: Na, blondel: g(Oa), avisos: Pa, regra: Ma === "blondel" ? "blondel" : "tipo", tipoId: Fa.id, emax: Ga, pmin: Ha, piso: Ia, larguraMin: Qa };
},
perfilLance: function (Da, Ea, Fa, Ga, Ha, Ia) {
if (Ha || Ia) return this.perfilLanceP9(Da, Ea, Fa, Ga, !!Ha, !!Ia);
var Ja = [[0, 0], [0, Ea]];
for (var Ka = 1; Ka <= Da - 1; Ka++) { Ja.push([Ka * Fa, Ka * Ea]); if (Ka < Da - 1) Ja.push([Ka * Fa, (Ka + 1) * Ea]); }
var La = Ga * Math.sqrt(Fa * Fa + Ea * Ea) / Fa, Ma = (Da - 1) * Fa, Na = (Da - 1) * Ea - La, Oa = La * Fa / Ea, Pa;
if (Na > 1e-6 && Oa < Ma - 1e-6) { Ja.push([Ma, Na]); Ja.push([Oa, 0]); Pa = Math.sqrt((Ma - Oa) * (Ma - Oa) + Na * Na); }
else { Ja.push([Ma, 0]); Pa = Ma; }
return { pts: Ja, fundo: Pa };
},
perfilLanceP9: function (Da, Ea, Fa, Ga, Ha, Ia) {
var Ja = Ha ? Fa : 0, Ka = [[Ja, 0], [Ja, Ea]];
for (var La = 1; La <= Da - 1; La++) { Ka.push([Ja + La * Fa, La * Ea]); if (La < Da - 1 || Ia) Ka.push([Ja + La * Fa, (La + 1) * Ea]); }
if (Ia) Ka.push([Ja + Da * Fa, Da * Ea]);
var Ma = Ga * Math.sqrt(Fa * Fa + Ea * Ea) / Fa, Na = Da - 1 + (Ia ? 1 : 0), Oa = Na * Fa, Pa = Na * Ea - Ma, Qa = Ma * Fa / Ea, Ra;
if (Pa > 1e-6 && Qa < Oa - 1e-6) { Ka.push([Ja + Oa, Pa]); Ka.push([Ja + Qa, 0]); Ra = Math.sqrt((Oa - Qa) * (Oa - Qa) + Pa * Pa); }
else { Ka.push([Ja + Oa, 0]); Ra = Oa; }
return { pts: Ka, fundo: Ra };
},
escada: function (Da) {
Da = k(Da || {});
if (!f(Da.x) || !f(Da.z) || !f(Da.ang)) return null;
if (Da.autoNorma && R()) { var Ea = R().degraus(Da.desnivel); if (Ea.ok && (Ea.n !== Da.n || Math.abs(Ea.p - b(Da.piso, 0)) > 1e-6)) { Da.n = Ea.n; Da.piso = Ea.p; delete Da.k1; } }
var Fa = b(Da.largura, 1.0), Ga = b(Da.espessura, 0.12), Ha = b(Da.base, 0);
if (!(Fa >= 0.6 && Fa <= 4) || !(Ga >= 0.06 && Ga <= 0.4)) return null;
var Ia = this.escadaCalc(Da.desnivel, { n: Da.n, emax: Da.emax, pmin: Da.pmin, piso: Da.piso, tipoId: Da.tipoId, larguraMin: Da.larguraMin, largura: Fa, regra: Da.regra });
if (!Ia.ok) return null;
var Ja = Ia.n, Ka = Ia.e, La = Ia.p, Ma = Q[Da.forma] ? Da.forma : "reta", Na = R();
if (Ma !== "reta" && Ma !== "L" && Ma !== "U") {
var Oa = Na ? Na.escada(this, Da, Ia, Fa, Ga, Ha, i) : null; if (!Oa) return null;
return this.fecharEscada(Oa, Da);
}
var Pa = Ja, Qa = 0, Ra = Da.giro === "esquerda" ? -1 : 1;
if (Ma !== "reta") {
if (Ja < 4) return null;
Pa = (Da.k1 >= 2 && Da.k1 <= Ja - 2) ? Math.round(Da.k1) : Math.ceil(Ja / 2);
Qa = Ja - Pa;
}
var Sa = Ma === "U" ? Math.max(0, Math.min(3, b(Da.vao, 0))) : 0;
var Ta = Da.comecaEspelho === false, Ua = Da.terminaEspelho === false, Va = Ta ? La : 0, Wa = Ua ? La : 0;
var Xa = [Math.cos(Da.ang), Math.sin(Da.ang)], Ya = [-Xa[1], Xa[0]];
var Za = this, _a = [], $a = 0, ab = 0, bb = 0, cb = 0, db = { x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity, y0: Infinity, y1: -Infinity };
function eb(Mb, Nb, Ob) { if (Mb < db.x0) db.x0 = Mb; if (Mb > db.x1) db.x1 = Mb; if (Ob < db.z0) db.z0 = Ob; if (Ob > db.z1) db.z1 = Ob; if (Nb < db.y0) db.y0 = Nb; if (Nb > db.y1) db.y1 = Nb; }
function fb(Mb, Nb, Ob, Pb, Qb, Rb, Sb) {
var Tb = Za.perfilLance(Mb, Ka, La, Ga, Rb, Sb), Ub = Math.abs(o(Tb.pts)), Vb = [-Pb[1], Pb[0]];
var Wb = { perfil: Tb.pts.map(function (Xb) { return { u: h(Xb[0]), y: h(Xb[1]) }; }), largura: Fa, x: h(Nb), z: h(Ob), ang: h(Math.atan2(Pb[1], Pb[0])), y: h(Qb), k: Mb, area: h(Ub) };
if (Rb) Wb.semIni = true;
if (Sb) Wb.semFim = true;
_a.push(Wb);
$a += Ub * Fa; ab += Mb - 1 + (Rb ? 1 : 0) + (Sb ? 1 : 0); cb += 2 * Ub; bb += Fa * Tb.fundo;
Tb.pts.forEach(function (Xb) { [-Fa / 2, Fa / 2].forEach(function (Yb) { eb(Nb + Xb[0] * Pb[0] + Yb * Vb[0], Qb + Xb[1], Ob + Xb[0] * Pb[1] + Yb * Vb[1]); }); });
}
var gb = null, hb = [b(Da.x, 0), b(Da.z, 0)], ib = 0, jb = Va + (Pa - 1) * La, kb = Ha + Pa * Ka;
fb(Pa, hb[0], hb[1], Xa, Ha, Ta, Ma === "reta" && Ua);
function lb(Mb) { return Mb.map(function (Nb) { return [hb[0] + Nb[0] * Xa[0] + Nb[1] * Ya[0], hb[1] + Nb[0] * Xa[1] + Nb[1] * Ya[1]]; }); }
if (Ma === "L") {
var mb = lb([[jb, -Fa / 2], [jb + Fa, -Fa / 2], [jb + Fa, Fa / 2], [jb, Fa / 2]]);
gb = { pts: mb.map(m), y0: h(kb - Ga), y1: h(kb) };
mb.forEach(function (Mb) { eb(Mb[0], kb - Ga, Mb[1]); eb(Mb[0], kb, Mb[1]); });
ib = Fa * Fa; $a += Fa * Fa * Ga; bb += Fa * Fa + 3 * Fa * Ga;
var nb = [Ra * Ya[0], Ra * Ya[1]], ob = [hb[0] + (jb + Fa / 2) * Xa[0], hb[1] + (jb + Fa / 2) * Xa[1]];
fb(Qa, ob[0] + (Fa / 2) * nb[0], ob[1] + (Fa / 2) * nb[1], nb, kb, false, Ua);
} else if (Ma === "U") {
var pb = -Ra * Fa / 2, qb = Ra * (Fa + Sa + Fa / 2), rb = Math.min(pb, qb), sb = Math.max(pb, qb), tb = 2 * Fa + Sa;
var ub = lb([[jb, rb], [jb + Fa, rb], [jb + Fa, sb], [jb, sb]]);
gb = { pts: ub.map(m), y0: h(kb - Ga), y1: h(kb) };
ub.forEach(function (Mb) { eb(Mb[0], kb - Ga, Mb[1]); eb(Mb[0], kb, Mb[1]); });
ib = Fa * tb; $a += Fa * tb * Ga; bb += Fa * tb + (tb + 2 * Fa + Sa) * Ga;
var vb = [hb[0] + jb * Xa[0] + Ra * (Fa + Sa) * Ya[0], hb[1] + jb * Xa[1] + Ra * (Fa + Sa) * Ya[1]];
fb(Qa, vb[0], vb[1], [-Xa[0], -Xa[1]], kb, false, Ua);
}
var wb = ab * La * Fa + ib, xb = Ja * Ka * Fa;
var yb = Va + (Ma === "L" ? (Pa - 1) * La + Fa + (Qa - 1) * La : (Ma === "U" ? (Pa - 1) * La + (2 * Fa + Sa) + (Qa - 1) * La : (Ja - 1) * La)) + Wa;
var zb = 0.05, Ab = Fa / 2 - zb, Bb = b(Da.desnivel, 0), Cb = {};
function Db(Mb, Nb, Ob) { return { x: h(hb[0] + Mb * Xa[0] + Nb * Ya[0]), y: h(Ha + Ob), z: h(hb[1] + Mb * Xa[1] + Nb * Ya[1]) }; }
if (Ma === "reta") {
Cb.direita = [Db(Va, Ab, Ka), Db(Va + (Ja - 1) * La, Ab, Bb)];
Cb.esquerda = [Db(Va, -Ab, Ka), Db(Va + (Ja - 1) * La, -Ab, Bb)];
if (Ua) { Cb.direita.push(Db(Va + Ja * La, Ab, Bb)); Cb.esquerda.push(Db(Va + Ja * La, -Ab, Bb)); }
} else {
var Eb = _a[1], Fb = [Math.cos(Eb.ang), Math.sin(Eb.ang)], Gb = [-Fb[1], Fb[0]];
var Hb = function (Mb, Nb, Ob) { return { x: h(Eb.x + Mb * Fb[0] + Nb * Gb[0]), y: h(Ha + Ob), z: h(Eb.z + Mb * Fb[1] + Nb * Gb[1]) }; };
if (Ma === "L") {
Cb.externo = [Db(Va, -Ra * Ab, Ka), Db(jb, -Ra * Ab, Pa * Ka), Db(jb + Fa - zb, -Ra * Ab, Pa * Ka), Hb(0, -Ra * Ab, Pa * Ka + Ka), Hb((Qa - 1) * La, -Ra * Ab, Bb)];
Cb.interno = [Db(Va, Ra * Ab, Ka), Db(jb, Ra * Ab, Pa * Ka), Hb(0, Ra * Ab, Pa * Ka + Ka), Hb((Qa - 1) * La, Ra * Ab, Bb)];
} else {
Cb.externo = [Db(Va, -Ra * Ab, Ka), Db(jb, -Ra * Ab, Pa * Ka), Db(jb + Fa - zb, -Ra * Ab, Pa * Ka), Db(jb + Fa - zb, Ra * (Fa + Sa) + Ra * Ab, Pa * Ka), Hb(0, -Ra * Ab, Pa * Ka), Hb(0, -Ra * Ab, Pa * Ka + Ka), Hb((Qa - 1) * La, -Ra * Ab, Bb)];
Cb.interno = [Db(Va, Ra * Ab, Ka), Db(jb, Ra * Ab, Pa * Ka), Hb(0, Ra * Ab, Pa * Ka + Ka), Hb((Qa - 1) * La, Ra * Ab, Bb)];
}
if (Ua) { Cb.externo.push(Hb(Qa * La, -Ra * Ab, Bb)); Cb.interno.push(Hb(Qa * La, Ra * Ab, Bb)); }
}
var Ib = {
tipo: "escada", ifc: "IFCSTAIR", b2: 1,
cx: h((db.x0 + db.x1) / 2), cz: h((db.z0 + db.z1) / 2), cy: h((db.y0 + db.y1) / 2),
comprimento: h(Math.max(0.01, db.x1 - db.x0)), espessura: h(Math.max(0.01, db.z1 - db.z0)), altura: h(Math.max(0.01, db.y1 - db.y0)), rotY: 0,
escada: { par: { x: hb[0], z: hb[1], ang: b(Da.ang, 0), base: Ha, desnivel: Bb, largura: Fa, forma: Ma, giro: Ra < 0 ? "esquerda" : "direita", k1: Ma !== "reta" ? Pa : null, espessura: Ga, emax: Da.emax != null ? b(Da.emax, 0.18) : null, n: Da.n != null ? Da.n : null,
tipoId: Ia.tipoId, pmin: Da.pmin != null ? b(Da.pmin, null) : null, piso: Da.piso != null ? b(Da.piso, null) : null, larguraMin: Da.larguraMin != null ? b(Da.larguraMin, null) : null,
guarda: N[Da.guarda] ? Da.guarda : this.tipoEscada(Ia.tipoId).guarda },
calc: Ia, k: Ma !== "reta" ? [Pa, Qa] : [Ja], lances: _a, patamar: gb, caminhos: Cb },
area: g(wb), volume: h($a),
medidas: { volume: h($a), area: g(wb), areaEspelho: g(xb), areaForma: g(bb + cb + xb), comprimento: g(yb), un: 1, espelhos: Ja, pisos: ab }
};
var Jb = Ib.escada.par, Kb = Ib.medidas, Lb = { volume: $a, area: wb, areaEspelho: xb, areaForma: bb + cb + xb, comprimento: yb };
if (Ma === "U") Jb.vao = h(Sa);
if (Ia.regra === "blondel") Jb.regra = "blondel";
if (Ta) Jb.comecaEspelho = false;
if (Ua) Jb.terminaEspelho = false;
["revPiso", "revEspelho"].forEach(function (Mb) { var Nb = b(Da[Mb], 0); if (Nb > 0 && Nb <= 0.2) Jb[Mb] = h(Nb); });
["matPiso", "matEspelho"].forEach(function (Mb) { if (Da[Mb] != null && String(Da[Mb]).trim()) Jb[Mb] = String(Da[Mb]).trim().slice(0, 80); });
if (Jb.revPiso) { Kb.volRevPiso = h(wb * Jb.revPiso); Lb.volRevPiso = wb * Jb.revPiso; }
if (Jb.revEspelho) { Kb.volRevEspelho = h(xb * Jb.revEspelho); Lb.volRevEspelho = xb * Jb.revEspelho; }
i(Ib, { area: wb, volume: $a, medidas: Lb });
["material", "abrirLaje", "modelo", "autoNorma"].forEach(function (Mb) { if (Da[Mb] != null && Da[Mb] !== "" && Da[Mb] !== "concreto") Jb[Mb] = k(Da[Mb]); });
return this.fecharEscada(Ib, Da);
},
fecharEscada: function (Da, Ea) {
var Fa = R(), Ga = Da.escada.par;
if (Fa && (Ga.material === "aco" || Ga.material === "madeira")) Fa.leve(Da, true);
if (Fa && Ga.abrirLaje) {
var Ha = Fa.abertura(Da);
if (Ha) { Da.escada.vao = Ha; var Ia = Fa.bordas(Da, Ha); Object.keys(Ia).forEach(function (Ja) { Da.escada.caminhos[Ja] = Ia[Ja]; }); }
}
if (Ea.nivelId != null) Da.nivelId = String(Ea.nivelId);
if (Ea.restricoes) this.restringir(Da, Ea.restricoes, Ea.niveis);
return Da;
},
guarda: function (Da, Ea) {
if (d() && j(Da).some(function (Wa) { return Wa && Wa.m; })) return d().guarda(this, Da, Ea);
Ea = Ea || {};
if (b(Ea.deslocCaminho, 0) && !Ea._p9cam) return xa(this, Da, Ea);
var Fa = b(Ea.altura, 1.10), Ga = b(Ea.espac, 1.20), Ha = b(Ea.secMontante, 0.04), Ia = b(Ea.secCorrimao, 0.05);
if (!(Fa >= 0.5 && Fa <= 2) || !(Ga >= 0.2 && Ga <= 3)) return null;
var Ja = [];
j(Da).forEach(function (Wa) {
if (!Wa || !f(Number(Wa.x)) || !f(Number(Wa.y)) || !f(Number(Wa.z))) return;
var Xa = { x: h(Number(Wa.x)), y: h(Number(Wa.y)), z: h(Number(Wa.z)) }, Ya = Ja[Ja.length - 1];
if (Ya && Math.abs(Ya.x - Xa.x) < 0.02 && Math.abs(Ya.z - Xa.z) < 0.02 && Math.abs(Ya.y - Xa.y) < 0.02) return;
Ja.push(Xa);
});
if (Ja.length < 2) return null;
var Ka = [], La = [], Ma = 0, Na = { x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity, y0: Infinity, y1: -Infinity };
function Oa(Wa, Xa) { if (Wa.x < Na.x0) Na.x0 = Wa.x; if (Wa.x > Na.x1) Na.x1 = Wa.x; if (Wa.z < Na.z0) Na.z0 = Wa.z; if (Wa.z > Na.z1) Na.z1 = Wa.z; if (Xa < Na.y0) Na.y0 = Xa; if (Xa > Na.y1) Na.y1 = Xa; }
for (var Pa = 0; Pa + 1 < Ja.length; Pa++) {
var Qa = Ja[Pa], Ra = Ja[Pa + 1], Sa = Math.sqrt((Ra.x - Qa.x) * (Ra.x - Qa.x) + (Ra.y - Qa.y) * (Ra.y - Qa.y) + (Ra.z - Qa.z) * (Ra.z - Qa.z));
Ma += Sa;
var Ta = Math.max(1, Math.ceil(Sa / Ga - 1e-9));
for (var Ua = (Pa === 0 ? 0 : 1); Ua <= Ta; Ua++) { var Va = Ua / Ta; Ka.push({ x: h(Qa.x + (Ra.x - Qa.x) * Va), y: h(Qa.y + (Ra.y - Qa.y) * Va), z: h(Qa.z + (Ra.z - Qa.z) * Va) }); }
La.push({ a: { x: Qa.x, y: h(Qa.y + Fa), z: Qa.z }, b: { x: Ra.x, y: h(Ra.y + Fa), z: Ra.z } });
Oa(Qa, Qa.y); Oa(Qa, Qa.y + Fa); Oa(Ra, Ra.y); Oa(Ra, Ra.y + Fa);
}
return Ba(za(i({
tipo: "guarda", ifc: "IFCRAILING", b2: 1,
cx: h((Na.x0 + Na.x1) / 2), cz: h((Na.z0 + Na.z1) / 2), cy: h((Na.y0 + Na.y1) / 2),
comprimento: h(Math.max(Ha, Na.x1 - Na.x0)), espessura: h(Math.max(Ha, Na.z1 - Na.z0)), altura: h(Math.max(0.01, Na.y1 - Na.y0)), rotY: 0,
guarda: { par: { altura: Fa, espac: Ga, secMontante: Ha, secCorrimao: Ia }, pts: Ja, montantes: Ka, corrimao: La },
area: g(Ma * Fa), volume: 0,
medidas: { comprimento: g(Ma), un: 1, area: g(Ma * Fa), montantes: Ka.length, comprimentoMontantes: g(Ka.length * Fa) }
}, { area: Ma * Fa, medidas: { comprimento: Ma, area: Ma * Fa, comprimentoMontantes: Ka.length * Fa } }), Ea), Ea);
},
recalcGuarda: function (Da) {
var Ea = Da.guarda || {}, Fa = Ea.host, Ga = this.guarda(Ea.pts, Ea.par || {});
if (!Ga) { Da.avisos = ["guarda-corpo sem caminho válido"]; return Da; }
Object.keys(Ga).forEach(function (Ha) { if (Ha !== "tipo") Da[Ha] = Ga[Ha]; });
i(Da, Ga._exato || null);
if (Fa) Da.guarda.host = Fa;
return Da;
},
guardasDaEscada: function (Da, Ea, Fa) {
Fa = Fa || {};
var Ga = Da && Da.escada && Da.escada.caminhos;
if (!Ga || Ea == null) return [];
var Ha = Da.escada.par || {}, Ia = N[Fa.guarda] ? Fa.guarda : (N[Ha.guarda] ? Ha.guarda : "dois");
if (Ia === "nenhum") return [];
var Ja = Object.keys(Ga), Ka = Ia === "um" ? Ja.slice(0, 1) : Ja, La = this, Ma = [];
Ka.forEach(function (Na) {
var Oa = La.guarda(Ga[Na], { altura: Fa.altura, espac: Fa.espac });
if (!Oa) return;
Oa.guarda.host = { id: String(Ea), lado: Na, ordem: Ja.indexOf(Na) };
if (Da.nivelId != null) Oa.nivelId = Da.nivelId;
Ma.push(Oa);
});
return Ma;
},
opsEscada: function (Da, Ea, Fa) {
if (!Da || typeof Ea !== "function") return null;
var Ga = this, Ha = String(Ea()), Ia = [{ op: "criar", id: Ha, caixa: this.paraOp(Da) }];
this.guardasDaEscada(Da, Ha, Fa).forEach(function (Ja) { Ia.push({ op: "criar", id: String(Ea()), caixa: Ga.paraOp(Ja) }); });
return { op: "lote", id: String(Ea()), origem: "escada", ops: Ia };
},
recalcEscada: function (Da) {
var Ea = this.escada(Da.escada && Da.escada.par);
if (!Ea) { Da.avisos = ["escada com parâmetros inválidos"]; return Da; }
Object.keys(Ea).forEach(function (Fa) { Da[Fa] = Ea[Fa]; });
i(Da, Ea._exato || null);
return Da;
},
aplicarRestricoes: function (Da, Ea) {
var Fa = Da && $[Da.tipo];
if (!Fa || (Da.tipo === "escada" && !(Da.escada && Da.escada.par)) || (Da.tipo === "cobertura" && !Array.isArray(Da.planos))) return null;
delete Da.alturaEfetiva; delete Da.avisoNivel; delete Da.v1Migrado;
var Ga = Da.nivelBase != null && Da.nivelBase !== "" ? String(Da.nivelBase) : (Da.nivelId != null && Da.nivelId !== "" ? String(Da.nivelId) : null);
Ea = Ea || {};
if (Ga == null) return null;
if (!Object.prototype.hasOwnProperty.call(Ea, Ga)) {
if (Object.keys(Ea).length) Da.avisoNivel = "O nível desta peça não existe mais na obra: ela fica onde estava.";
return null;
}
var Ha = Da.v !== 2, Ia = da(Da), Ja = ea(Da), Ka = null;
Da.nivelBase = Ga; Da.nivelId = Ga;
if (!f(Da.deslocBase)) Da.deslocBase = h(Ia - Ea[Ga]);
var La = Ea[Ga] + Da.deslocBase;
if (Fa === "nivel") {
if (Da.tipo === "laje") Da.cy = h(La - b(Da.altura, 0) / 2);
else if (Da.tipo === "viga") {
if (Da.perfil) { Da.topoViga = h(La); this.recalcPeca(Da); } else Da.cy = h(La - b(Da.altura, 0) / 2);
} else {
var Ma = La - b(Da.base, 0);
if (Math.abs(Ma) > 1e-9) {
Da.base = h(La); Da.cumeeira = h(b(Da.cumeeira, 0) + Ma);
Da.planos.forEach(function (Pa) { Pa.cy = h(b(Pa.cy, 0) + Ma); });
}
}
} else {
if (Da.restricaoSuperior === undefined || Da.restricaoSuperior === "") Da.restricaoSuperior = null;
if (!f(Da.deslocSuperior)) Da.deslocSuperior = 0;
if (!(f(Da.alturaNaoConectada) && Da.alturaNaoConectada >= 0.1)) Da.alturaNaoConectada = h(Ja);
var Na = Da.alturaNaoConectada;
if (Da.restricaoSuperior != null) {
var Oa = String(Da.restricaoSuperior);
if (Object.prototype.hasOwnProperty.call(Ea, Oa)) Na = Ea[Oa] + Da.deslocSuperior - La;
else Ka = "O nível superior desta peça não existe mais na obra: vale a altura não conectada.";
}
if (!(Na >= 0.1 - 1e-9)) {
Ka = "A restrição superior fica abaixo da base (ou a menos de 10 cm dela): vale a altura não conectada.";
Na = Da.alturaNaoConectada >= 0.1 ? Da.alturaNaoConectada : Ja;
}
Da.alturaEfetiva = h(Na);
if (Da.tipo === "parede") {
Da.cy = h(La + Na / 2); Da.altura = h(Na);
Da.area = g(b(Da.comprimento, 0) * Na); Da.volume = g(b(Da.comprimento, 0) * Na * b(Da.espessura, 0));
i(Da, { area: b(Da.comprimento, 0) * Na, volume: b(Da.comprimento, 0) * Na * b(Da.espessura, 0) });
} else if (Da.tipo === "pilar") {
Da.cy = h(La + Na / 2); Da.altura = h(Na);
if (Da.perfil) { Da.basePilar = h(La); this.recalcPeca(Da); }
else { Da.volume = g(b(Da.comprimento, 0) * b(Da.espessura, 0) * Na); Da.comprimentoPilar = g(Na); i(Da, { volume: b(Da.comprimento, 0) * b(Da.espessura, 0) * Na, comprimentoPilar: Na }); }
} else {
Da.escada.par.base = h(La); Da.escada.par.desnivel = h(Na);
this.recalcEscada(Da);
}
}
if (Ha) Da.v1Migrado = true;
if (Ka) Da.avisoNivel = Ka;
return { migrado: Ha, aviso: Ka };
},
restringir: function (Da, Ea, Fa) {
if (!Da || !$[Da.tipo]) return Da;
ga(Da, fa(Ea || {}, Da.tipo));
this.aplicarRestricoes(Da, ca(Fa));
return Da;
},
resolverNiveis: function (Da, Ea) {
var Fa = ca(Ea), Ga = this, Ha = { n: 0, migrados: 0, avisos: 0 };
j(Da && Da.caixas).concat(j(Da && Da.coberturas)).forEach(function (Ia) {
if (!Ia) return;
var Ja = Ga.aplicarRestricoes(Ia, Fa);
if (Ja) { Ha.n++; if (Ja.migrado) Ha.migrados++; }
if (Ia.avisoNivel) Ha.avisos++;
});
return Ha;
},
nivelAcima: function (Da, Ea) {
var Fa = j(Da).filter(function (Ha) { return Ha && Ha.id != null && f(Number(Ha.elevacao)); }).slice().sort(function (Ha, Ia) { return Number(Ha.elevacao) - Number(Ia.elevacao); });
for (var Ga = 0; Ga < Fa.length; Ga++) if (String(Fa[Ga].id) === String(Ea)) return Fa[Ga + 1] || null;
return null;
},
assinaturaNiveis: function (Da) {
var Ea = ca(Da);
return Object.keys(Ea).sort().map(function (Fa) { return Fa + "=" + Ea[Fa]; }).join("|");
},
normRestr: fa,
paraOp: function (Da) {
var Ea = k(Da);
delete Ea.uniao; delete Ea.topo; delete Ea.juntas; delete Ea.faces; delete Ea.medidasCamadas; delete Ea.recuoIni; delete Ea.recuoFim;
if (Ea.tipo === "laje" && j(Ea.furos).some(function (Ga) { return Ga && Ga.de != null; })) Ea.furos = Ea.furos.filter(function (Ga) { return !(Ga && Ga.de != null); });
delete Ea.alturaEfetiva; delete Ea.avisoNivel; delete Ea.v1Migrado;
delete Ea.geoUnioes; delete Ea.uniaoGeo; delete Ea.cortesFace; delete Ea.fixo; delete Ea.pinturas; delete Ea.revests; delete Ea.divFaces; delete Ea.pinturasCalc; delete Ea.avisosUniao;
if (Ea.escada) Ea.escada = { par: Ea.escada.par };
if (Ea.rampa) Ea.rampa = { par: Ea.rampa.par };
delete Ea.marcaLocal; delete Ea.segueParedes;
if (Ea.guarda) { var Fa = Ea.guarda.host; Ea.guarda = { par: Ea.guarda.par, pts: Ea.guarda.pts }; if (Fa) Ea.guarda.host = Fa; }
return Ea;
},
CAMPOS_AJUSTE: ["anexarTopo", "anexarTelhado", "unir", "inverterFaces", "juntaCanto", "tipoParede", "wf", "tipoLaje", "perfil", "material", "escada", "guarda", "restricoes", "linhaLoc", "virar", "uniao", "estrut", "rampa", "tipoPiso", "blocosPlanta"],
ajustar: function (Da, Ea) {
if (!Da || !Ea || typeof Ea !== "object") return false;
var Fa = false;
if (Ea.restricoes && $[Da.tipo]) {
var Ga = fa(Ea.restricoes, Da.tipo);
if (Object.keys(Ga).length) { ga(Da, Ga); Fa = true; }
}
if (Ea.tipoPiso !== undefined && Da.tipo === "laje") {
var Ha = String(Ea.tipoPiso == null ? "" : Ea.tipoPiso).toLowerCase(), Ia = /^contrapiso/.test(Ha) ? "contrapiso" : /^radier/.test(Ha) ? "radier" : /^laje/.test(Ha) ? "laje" : null;
if (Ia) Da.tipoPiso = Ia; else delete Da.tipoPiso;
Fa = true;
}
["anexarTopo", "unir", "inverterFaces"].forEach(function (_a) { if (Ea[_a] != null && Da.tipo === "parede") { Da[_a] = !!Ea[_a]; Fa = true; } });
if (Ea.anexarTelhado !== undefined && Da.tipo === "parede") {
if (Ea.anexarTelhado === "sim" || Ea.anexarTelhado === "nao") Da.anexarTelhado = Ea.anexarTelhado; else delete Da.anexarTelhado;
Fa = true;
}
if (Ea.blocosPlanta !== undefined && Da.tipo === "parede") {
if (Ea.blocosPlanta === "sim" || Ea.blocosPlanta === "nao") Da.blocosPlanta = Ea.blocosPlanta; else delete Da.blocosPlanta;
Fa = true;
}
if (Ea.juntaCanto != null && Da.tipo === "parede") {
if (Ea.juntaCanto === "esquadria") Da.juntaCanto = "esquadria"; else delete Da.juntaCanto;
Fa = true;
}
if (Ea.wf && typeof Ea.wf === "object" && Da.tipo === "parede" && Da.tipoParede && Da.tipoParede.wf) {
var Ja = k(Da.tipoParede), Ka = Ja.wf || {}, La = Ea.wf;
if (b(La.espac, 0) >= 150 && b(La.espac, 0) <= 1000) Ka.espac = Math.round(b(La.espac, 0));
if (La.canto === "3montantes" || La.canto === "bloco") Ka.canto = La.canto;
if (b(La.espOsbBorda, 0) >= 30 && b(La.espOsbBorda, 0) <= 300) Ka.espOsbBorda = Math.round(b(La.espOsbBorda, 0));
if (b(La.osbE, 0) >= 6 && b(La.osbE, 0) <= 25) {
Ka.osbE = b(La.osbE, 0);
Ja.camadas.forEach(function (_a) { if (_a.id === "osb") { _a.e = h(Ka.osbE / 1000); _a.rotulo = "OSB " + String(Ka.osbE).replace(".", ",") + " mm"; } });
Ja.espessura = h(Ja.camadas.reduce(function (_a, $a) { return _a + b($a.e, 0); }, 0));
}
Ja.wf = Ka;
var Ma = {}; Object.keys(Ea).forEach(function (_a) { if (_a !== "wf") Ma[_a] = Ea[_a]; });
Ma.tipoParede = Ja; Ea = Ma; Fa = true;
}
if (Ea.tipoParede && Da.tipo === "parede" && b(Ea.tipoParede.espessura, 0) > 0) {
var Na = ia(Da.linhaLoc), Oa = Na ? ka(Da, Na) : 0;
Da.tipoParede = k(Ea.tipoParede); Da.espessura = g(Ea.tipoParede.espessura); Fa = true;
if (Na) pa(Da, ka(Da, Na) - Oa);
}
if (Ea.linhaLoc !== undefined && Da.tipo === "parede") {
var Pa = Ea.linhaLoc === null || Ea.linhaLoc === "" ? 0 : ia(Ea.linhaLoc);
if (Pa != null) { if (Pa) Da.linhaLoc = Pa; else delete Da.linhaLoc; Fa = true; }
}
if (Ea.virar && typeof Ea.virar === "object" && Da.tipo === "parede") {
var Qa = Da.virar ? k(Da.virar) : {}, Ra = sa(Ea.virar.ext, qa), Sa = sa(Ea.virar.ins, ra);
if (Ea.virar.ext !== undefined && Ra !== undefined) { if (Ra) Qa.ext = Ra; else delete Qa.ext; Fa = true; }
if (Ea.virar.ins !== undefined && Sa !== undefined) { if (Sa) Qa.ins = Sa; else delete Qa.ins; Fa = true; }
if (Object.keys(Qa).length) Da.virar = Qa; else delete Da.virar;
}
if (Ea.uniao && typeof Ea.uniao === "object" && Da.tipo === "parede" && Ea.uniao.com != null && String(Ea.uniao.com) !== String(Da.id)) {
var Ta = Da.unioes ? k(Da.unioes) : {}, Ua = String(Ea.uniao.com), Va = Ta[Ua] || {};
if (Ea.uniao.modo !== undefined) { if (Ea.uniao.modo === "topo" || Ea.uniao.modo === "esquadria" || Ea.uniao.modo === "quadrado") Va.modo = Ea.uniao.modo; else if (Ea.uniao.modo === null) delete Va.modo; }
if (Ea.uniao.inverter !== undefined) { if (Ea.uniao.inverter) Va.inverter = true; else delete Va.inverter; }
if (Object.keys(Va).length) Ta[Ua] = Va; else delete Ta[Ua];
if (Object.keys(Ta).length) Da.unioes = Ta; else delete Da.unioes;
Fa = true;
}
if (Ea.tipoLaje && Da.tipo === "laje" && b(Ea.tipoLaje.espessura, 0) >= 0.03) {
var Wa = b(Da.cy, 0) + b(Da.altura, 0) / 2, Xa = g(b(Ea.tipoLaje.espessura, 0));
Da.tipoLaje = { id: String(Ea.tipoLaje.id || ""), rotulo: String(Ea.tipoLaje.rotulo || "") };
Da.altura = Xa; Da.cy = g(Wa - Xa / 2); Fa = true;
}
if (Ea.contorno && Da.tipo === "laje" && j(Da.contorno).length && !(d() && d().temArco(Da.contorno))) {
var Ya = this.validarPoligono(Ea.contorno);
if (Ya.ok) { Da.contorno = n(Ya.pts.map(m), Ea.contorno); this.recalcLaje(Da); Fa = true; }
}
if (Ea.perfil && (Da.tipo === "pilar" || Da.tipo === "viga") && X(Ea.perfil).ok) { Da.perfil = k(Ea.perfil); Fa = true; }
if (Ea.material && (Da.tipo === "pilar" || Da.tipo === "viga") && T[Ea.material]) { Da.material = Ea.material; Fa = true; }
if (Ea.escada && Da.tipo === "escada" && Da.escada && Da.escada.par) {
Object.keys(Ea.escada).forEach(function (_a) { if (_a !== "x" && _a !== "z") Da.escada.par[_a] = Ea.escada[_a]; }); Fa = true;
}
if (Ea.guarda && Da.tipo === "guarda" && Da.guarda && Da.guarda.par) {
["altura", "espac"].forEach(function (_a) { if (f(Number(Ea.guarda[_a]))) Da.guarda.par[_a] = Number(Ea.guarda[_a]); }); Fa = true;
va.concat(["deslocCaminho"]).forEach(function (_a) {
if (Ea.guarda[_a] === undefined) return;
if (Ea.guarda[_a] === null || Ea.guarda[_a] === "") delete Da.guarda.par[_a];
else if (f(Number(Ea.guarda[_a]))) Da.guarda.par[_a] = Number(Ea.guarda[_a]);
});
}
var Za = c();
if (Za && Ea.estrut && (Da.tipo === "viga" || Da.tipo === "pilar")) Fa = Za.ajustar(Da, Ea.estrut) || Fa;
if (Za && Ea.rampa && Da.tipo === "rampa") Fa = Za.ajustarRampa(Da, Ea.rampa) || Fa;
return Fa;
},
transladar: function (Da, Ea, Fa) {
if (!Da || !(f(Ea) && f(Fa))) return Da;
if (Da.arco && Da.arco.m) { Da.arco.m.x = h(b(Da.arco.m.x, 0) + Ea); Da.arco.m.z = h(b(Da.arco.m.z, 0) + Fa); }
j(Da.contorno).forEach(function (Ga) { Ga.x = h(Ga.x + Ea); Ga.z = h(Ga.z + Fa); });
if (Ea || Fa) j(Da.contorno).forEach(function (Ga) { if (Ga) { delete Ga.pr; delete Ga.pf; delete Ga.po; } });
j(Da.contorno).forEach(function (Ga) { if (Ga.m) { Ga.m.x = h(b(Ga.m.x, 0) + Ea); Ga.m.z = h(b(Ga.m.z, 0) + Fa); } });
j(Da.furos).forEach(function (Ga) { j(Ga && Ga.pts).forEach(function (Ha) { Ha.x = h(Ha.x + Ea); Ha.z = h(Ha.z + Fa); }); });
if (Da.escada && Da.escada.par) { Da.escada.par.x = h(b(Da.escada.par.x, 0) + Ea); Da.escada.par.z = h(b(Da.escada.par.z, 0) + Fa); }
if (Da.guarda) j(Da.guarda.pts).forEach(function (Ga) { Ga.x = h(Ga.x + Ea); Ga.z = h(Ga.z + Fa); });
if (Da.guarda) j(Da.guarda.pts).forEach(function (Ga) { if (Ga.m) { Ga.m.x = h(b(Ga.m.x, 0) + Ea); Ga.m.z = h(b(Ga.m.z, 0) + Fa); } });
if (Da.rampa && Da.rampa.par) { Da.rampa.par.x = h(b(Da.rampa.par.x, 0) + Ea); Da.rampa.par.z = h(b(Da.rampa.par.z, 0) + Fa); }
return Da;
},
juntas: function (Da, Ea) {
if (!(Ea && Ea._semCurva) && d() && j(Da).some(function (Sb) { return Sb && Sb.arco; })) return d().juntas(this, Da, Ea);
var Fa = 0.03, Ga = [], Ha = {}, Ia = (Ea && Ea.juntaCanto) === "esquadria" ? "esquadria" : "topo";
j(Da).forEach(function (Sb) {
var Tb = y(Sb);
if (!(Tb.L > 0.01 && Tb.t > 0)) return;
Ga.push({ c: Sb, f: Tb, d: [Tb.co, -Tb.si], E: [z(Tb, -Tb.L / 2, 0), z(Tb, Tb.L / 2, 0)], usado: [false, false] });
Ha[Sb.id] = { ini: null, fim: null, faceIni: null, faceFim: null, cruz: [], abut: [], juntas: [] };
});
function Ja(Sb, Tb) { return Math.min(Sb.f.y1, Tb.f.y1) - Math.max(Sb.f.y0, Tb.f.y0) > 0.05; }
function Ka(Sb) { return [-Sb[1], Sb[0]]; }
function La(Sb, Tb, Ub) { if (Tb === 0) Ha[Sb.c.id].ini = Ub; else Ha[Sb.c.id].fim = Ub; }
function Ma(Sb, Tb, Ub) { if (Tb === 0) Ha[Sb.c.id].faceIni = Ub; else Ha[Sb.c.id].faceFim = Ub; }
var Na = false;
function Oa(Sb, Tb, Ub, Vb, Wb) {
var Xb = Ka(Vb); if (Xb[0] * Wb[0] + Xb[1] * Wb[1] < 0) Xb = [-Xb[0], -Xb[1]];
var Yb = (Na || Sb.c.linhaLoc || Tb.c.linhaLoc) ? z(Tb.f, 0, 0) : Ub, Zb = [Yb[0] + Xb[0] * Tb.f.t / 2, Yb[1] + Xb[1] * Tb.f.t / 2];
return B(Sb.f, Zb, [Zb[0] + Vb[0], Zb[1] + Vb[1]]);
}
function Pa(Sb, Tb) { return Ca.uniaoPar(Sb.c, Tb.c); }
function Qa(Sb, Tb) { return Ca.geoUniao(Sb.c, Tb.c).unida === false; }
function Ra(Sb, Tb) { var Ub = Tb === 0 ? -Sb.f.L / 2 : Sb.f.L / 2; return [z(Sb.f, Ub, -Sb.f.t / 2), z(Sb.f, Ub, Sb.f.t / 2)]; }
function Sa(Sb, Tb, Ub, Vb) { if (u(Sb, Tb, Ub, Vb)) return 0; return Math.min(s(Sb, Ub, Vb), s(Tb, Ub, Vb), s(Ub, Sb, Tb), s(Vb, Sb, Tb)); }
function Ta(Sb, Tb, Ub, Vb) {
var Wb = Sb.E[Tb], Xb = Ub.E[Vb];
if (Math.sqrt((Wb[0] - Xb[0]) * (Wb[0] - Xb[0]) + (Wb[1] - Xb[1]) * (Wb[1] - Xb[1])) <= Fa) return true;
if (!Sb.c.linhaLoc && !Ub.c.linhaLoc) return false;
var Yb = Ra(Sb, Tb), Zb = Ra(Ub, Vb);
return Sa(Yb[0], Yb[1], Zb[0], Zb[1]) <= Fa;
}
function Ua(Sb, Tb, Ub, Vb) {
var Wb = C(Ub, -Sb.f.t / 2), Xb = C(Ub, Sb.f.t / 2);
return { c0: (Tb === 1) === !!Vb ? Math.max(Wb, Xb) : Math.min(Wb, Xb), c1: 0 };
}
function Va(Sb, Tb, Ub) {
var Vb = Tb === 0 ? (Ha[Sb.c.id].fim || { c0: Sb.f.L / 2, c1: 0 }) : (Ha[Sb.c.id].ini || { c0: -Sb.f.L / 2, c1: 0 });
return [-Sb.f.t / 2, Sb.f.t / 2].every(function (Wb) { return Tb === 0 ? C(Ub, Wb) < C(Vb, Wb) - 0.01 : C(Ub, Wb) > C(Vb, Wb) + 0.01; });
}
function Wa(Sb, Tb, Ub, Vb, Wb) {
var Xb = { tipo: Ub, com: Tb.c.id }, Yb = { tipo: Ub, com: Sb.c.id };
if (Vb) { Xb.modo = Yb.modo = Vb; if (Vb === "topo" || Vb === "quadrado") { Xb.passa = !Wb; Yb.passa = !!Wb; } }
if (Wb) Xb.alternada = Yb.alternada = true;
Ha[Sb.c.id].juntas.push(Xb); Ha[Tb.c.id].juntas.push(Yb);
}
function Xa(Sb, Tb, Ub) {
return Ga.some(function (Vb) {
if (Vb === Sb || Vb === Tb || Qa(Vb, Sb) || Qa(Vb, Tb)) return false;
if (Math.abs(Vb.d[0] * Sb.d[1] - Vb.d[1] * Sb.d[0]) < 0.2) return false;
var Wb = A(Vb.f, Ub[0], Ub[1]);
return Math.abs(Wb[1]) < Vb.f.t / 2 - Fa && Math.abs(Wb[0]) < Vb.f.L / 2 - Fa;
});
}
function Ya(Sb, Tb, Ub) {
var Vb = z(Sb.f, 0, Ub * Sb.f.t / 2);
var Wb = D(z(Tb.f, 0, -Tb.f.t / 2), Tb.d, Vb, Sb.d), Xb = D(z(Tb.f, 0, Tb.f.t / 2), Tb.d, Vb, Sb.d);
if (!Wb || !Xb) return;
var Yb = A(Sb.f, Wb[0], Wb[1])[0], Zb = A(Sb.f, Xb[0], Xb[1])[0];
var _b = Math.max(-Sb.f.L / 2, Math.min(Yb, Zb)), $b = Math.min(Sb.f.L / 2, Math.max(Yb, Zb));
if ($b - _b > 1e-6) Ha[Sb.c.id].abut.push({ lado: Ub, u0: h(_b), u1: h($b), com: Tb.c.id, topo: Tb.f.y1, base: Tb.f.y0 });
}
var Za, _a, $a, ab;
for (Za = 0; Za < Ga.length; Za++) for (_a = Za + 1; _a < Ga.length; _a++) {
var bb = Ga[Za], cb = Ga[_a]; if (!Ja(bb, cb) || Qa(bb, cb)) continue;
for ($a = 0; $a < 2; $a++) for (ab = 0; ab < 2; ab++) {
if (bb.usado[$a] || cb.usado[ab]) continue;
var db = bb.E[$a], eb = cb.E[ab];
var fb = $a === 1 ? bb.d : [-bb.d[0], -bb.d[1]], gb = ab === 0 ? cb.d : [-cb.d[0], -cb.d[1]];
var hb = false;
if (!Ta(bb, $a, cb, ab)) {
hb = !!(e() && e().encontroL({ E: db, d: fb, t: bb.f.t }, { E: eb, d: [-gb[0], -gb[1]], t: cb.f.t }));
if (!hb) continue;
}
var ib = hb || !!(bb.c.linhaLoc || cb.c.linhaLoc);
Na = hb;
var jb = fb[0] * gb[1] - fb[1] * gb[0], kb = fb[0] * gb[0] + fb[1] * gb[1];
if (Math.abs(jb) < 0.02) { if (kb > 0 && !Xa(bb, cb, [(db[0] + eb[0]) / 2, (db[1] + eb[1]) / 2])) { bb.usado[$a] = cb.usado[ab] = true; Wa(bb, cb, "I"); } continue; }
var lb = [(db[0] + eb[0]) / 2, (db[1] + eb[1]) / 2], mb = Ka(fb), nb = Ka(gb), ob, pb;
if (ib) {
var qb = $a === 1 ? 1 : -1, rb = ab === 0 ? 1 : -1;
ob = D(z(bb.f, 0, qb * bb.f.t / 2), fb, z(cb.f, 0, rb * cb.f.t / 2), gb);
pb = D(z(bb.f, 0, -qb * bb.f.t / 2), fb, z(cb.f, 0, -rb * cb.f.t / 2), gb);
} else {
ob = D([lb[0] + mb[0] * bb.f.t / 2, lb[1] + mb[1] * bb.f.t / 2], fb, [lb[0] + nb[0] * cb.f.t / 2, lb[1] + nb[1] * cb.f.t / 2], gb);
pb = D([lb[0] - mb[0] * bb.f.t / 2, lb[1] - mb[1] * bb.f.t / 2], fb, [lb[0] - nb[0] * cb.f.t / 2, lb[1] - nb[1] * cb.f.t / 2], gb);
}
if (!ob || !pb) continue;
var sb = B(bb.f, pb, ob), tb = B(cb.f, pb, ob);
if (!sb || !tb || Math.abs(sb.c1) > 6 || Math.abs(tb.c1) > 6) continue;
if (!Va(bb, $a, sb) || !Va(cb, ab, tb)) continue;
var ub = (bb.c.juntaCanto === "esquadria" || cb.c.juntaCanto === "esquadria") ? "esquadria" : Ia;
var vb = Pa(bb, cb), wb = !!vb.inverter;
if (vb.modo) ub = vb.modo;
var xb = sb, yb = tb;
if (ub === "topo" || ub === "quadrado") {
xb = Oa(bb, cb, lb, gb, fb); yb = Oa(cb, bb, lb, fb, gb);
if (wb) { xb = Oa(bb, cb, lb, gb, [-fb[0], -fb[1]]); yb = Oa(cb, bb, lb, fb, [-gb[0], -gb[1]]); }
if (ub === "quadrado" && xb && yb) { if (wb) yb = Ua(cb, ab, yb, true); else xb = Ua(bb, $a, xb, true); }
if (!xb || !yb || Math.abs(xb.c1) > 6 || Math.abs(yb.c1) > 6 || !Va(bb, $a, xb) || !Va(cb, ab, yb)) { xb = sb; yb = tb; ub = "esquadria"; wb = false; }
} else wb = false;
La(bb, $a, xb); La(cb, ab, yb); Ma(bb, $a, sb); Ma(cb, ab, tb); bb.usado[$a] = cb.usado[ab] = true;
Wa(bb, cb, "L", ub, wb);
}
}
for (_a = 0; _a < Ga.length; _a++) for (ab = 0; ab < 2; ab++) {
var zb = Ga[_a]; if (zb.usado[ab]) continue;
var Ab = zb.E[ab];
for (Za = 0; Za < Ga.length; Za++) {
if (Za === _a) continue;
var Bb = Ga[Za]; if (!Ja(Bb, zb) || Qa(Bb, zb)) continue;
if (Math.abs(Bb.d[0] * zb.d[1] - Bb.d[1] * zb.d[0]) < 0.2) continue;
var Cb = A(Bb.f, Ab[0], Ab[1]);
var Db = e() ? e().folgaT(zb.f.t, Fa) : Fa;
if (Math.abs(Cb[1]) > Bb.f.t / 2 + Db || Cb[0] < -Bb.f.L / 2 - Fa || Cb[0] > Bb.f.L / 2 + Fa) continue;
var Eb = zb.E[1 - ab], Fb = A(Bb.f, Eb[0], Eb[1]);
if (Math.abs(Fb[1]) <= Bb.f.t / 2) continue;
var Gb = Fb[1] > 0 ? 1 : -1;
var Hb = B(zb.f, z(Bb.f, -Bb.f.L / 2, Gb * Bb.f.t / 2), z(Bb.f, Bb.f.L / 2, Gb * Bb.f.t / 2));
if (!Hb || !Va(zb, ab, Hb)) continue;
La(zb, ab, Hb); zb.usado[ab] = true;
Ya(Bb, zb, Gb);
Wa(Bb, zb, "T");
break;
}
}
for (Za = 0; Za < Ga.length; Za++) for (_a = Za + 1; _a < Ga.length; _a++) {
var Ib = Ga[Za], Jb = Ga[_a]; if (!Ja(Ib, Jb) || Qa(Ib, Jb)) continue;
if (Math.abs(Ib.d[0] * Jb.d[1] - Ib.d[1] * Jb.d[0]) < 0.2) continue;
var Kb = Ha[Ib.c.id].juntas.some(function (Sb) { return Sb.com === Jb.c.id; });
if (Kb) continue;
if (Pa(Ib, Jb).inverter) { var Lb = Ib; Ib = Jb; Jb = Lb; }
var Mb = D(Ib.E[0], Ib.d, Jb.E[0], Jb.d); if (!Mb) continue;
var Nb = A(Ib.f, Mb[0], Mb[1])[0], Ob = A(Jb.f, Mb[0], Mb[1])[0];
if (Math.abs(Nb) > Ib.f.L / 2 - Jb.f.t / 2 - Fa || Math.abs(Ob) > Jb.f.L / 2 - Ib.f.t / 2 - Fa) continue;
var Pb = B(Jb.f, z(Ib.f, -Ib.f.L / 2, -Ib.f.t / 2), z(Ib.f, Ib.f.L / 2, -Ib.f.t / 2));
var Qb = B(Jb.f, z(Ib.f, -Ib.f.L / 2, Ib.f.t / 2), z(Ib.f, Ib.f.L / 2, Ib.f.t / 2));
if (!Pb || !Qb) continue;
if (Pb.c0 > Qb.c0) { var Rb = Pb; Pb = Qb; Qb = Rb; }
Ha[Jb.c.id].cruz.push({ a: Pb, b: Qb, com: Ib.c.id });
Ya(Ib, Jb, 1); Ya(Ib, Jb, -1);
Wa(Ib, Jb, "X", null, !!Pa(Ib, Jb).inverter);
}
Ga.forEach(function (Sb) { Ha[Sb.c.id].livre = [!Sb.usado[0], !Sb.usado[1]]; });
return Ha;
},
superficies: function (Da, Ea) {
var Fa = [];
j(Da && Da.caixas).forEach(function (Ha) {
if (!Ha || Ha.tipo !== "laje" || Ha.id === Ea) return;
var Ia = b(Ha.cy, 0) - b(Ha.altura, 0) / 2;
if (Ha.contorno) {
var Ja = d() && d().temArco(Ha.contorno) ? d().pontosContorno(Ha.contorno, 0.001) : v(Ha.contorno), Ka = j(Ha.furos).map(function (Ra) { return v(Ra.pts); }), La = [];
[Ja].concat(Ka).forEach(function (Ra) { Ra.forEach(function (Sa, Ta) { La.push([Sa, Ra[(Ta + 1) % Ra.length]]); }); });
var Ma = function (Ra, Sa, Ta, Ua) { return Ta.some(function (Va, Wa) { return s([Ra, Sa], Va, Ta[(Wa + 1) % Ta.length]) <= Ua + 1e-7; }); };
Fa.push({ id: Ha.id, bordas: La, dobras: [], cobre: function (Ra, Sa, Ta) { Ta = Ta || 0; return (r([Ra, Sa], Ja) || Ma(Ra, Sa, Ja, Ta)) && !Ka.some(function (Ua) { return r([Ra, Sa], Ua) && !Ma(Ra, Sa, Ua, Ta); }); }, y: function () { return Ia; } });
} else {
var Na = { cx: b(Ha.cx, 0), cz: b(Ha.cz, 0), co: Math.cos(b(Ha.rotY, 0)), si: Math.sin(b(Ha.rotY, 0)) };
var Oa = b(Ha.comprimento, 0) / 2, Pa = b(Ha.espessura, 0) / 2;
var Qa = [z(Na, -Oa, -Pa), z(Na, Oa, -Pa), z(Na, Oa, Pa), z(Na, -Oa, Pa)];
Fa.push({ id: Ha.id, bordas: Qa.map(function (Ra, Sa) { return [Ra, Qa[(Sa + 1) % 4]]; }), dobras: [],
cobre: function (Ra, Sa, Ta) { var Ua = A(Na, Ra, Sa); Ta = Ta || 0; return Math.abs(Ua[0]) <= Oa + Ta + 1e-7 && Math.abs(Ua[1]) <= Pa + Ta + 1e-7; }, y: function () { return Ia; } });
}
});
j(Da && Da.coberturas).forEach(function (Ha) {
if (!Ha) return;
var Ia = b(Ha.beiral, 0), Ja = b(Ha.x0, 0) - Ia, Ka = b(Ha.x1, 0) + Ia, La = b(Ha.z0, 0) - Ia, Ma = b(Ha.z1, 0) + Ia;
var Na = b(Ha.inclinacao, 0) / 100, Oa = b(Ha.espessura, 0) / 2 * Math.sqrt(1 + Na * Na), Pa = b(Ha.base, 0), Qa = b(Ha.cumeeira, 0);
var Ra = Ha.eixo !== "z", Sa = (b(Ha.x0, 0) + b(Ha.x1, 0)) / 2, Ta = (b(Ha.z0, 0) + b(Ha.z1, 0)) / 2;
var Ua = Ra ? b(Ha.z1, 0) - b(Ha.z0, 0) : b(Ha.x1, 0) - b(Ha.x0, 0);
var Va = [[Ja, La], [Ka, La], [Ka, Ma], [Ja, Ma]], Wa, Xa = [];
if (Ha.aguas === 1) Wa = function (Ya, Za) { return Pa + (Ua / 2) * Na - (Ra ? Za - Ta : Ya - Sa) * Na - Oa; };
else {
Wa = function (Ya, Za) { return Qa - Na * Math.abs(Ra ? Za - Ta : Ya - Sa) - Oa; };
Xa.push(Ra ? [[Ja, Ta], [1, 0]] : [[Sa, La], [0, 1]]);
}
Fa.push({ id: Ha.id, bordas: Va.map(function (Ya, Za) { return [Ya, Va[(Za + 1) % 4]]; }), dobras: Xa,
cobre: function (Ya, Za, _a) { _a = (_a || 0) + 1e-7; return Ya >= Ja - _a && Ya <= Ka + _a && Za >= La - _a && Za <= Ma + _a; }, y: Wa });
});
var Ga = a.BimTelhado || null;
if (Ga && Ga.superficies) j(Da && Da.telhados).forEach(function (Ha) { Ga.superficies(Ha).forEach(function (Ia) { Fa.push(Ia); }); });
return Fa;
},
supsTelhado: function (Da, Ea) {
var Fa = Da && Da.anexarTelhado, Ga = !!(Da && Da.anexarTopo && !Da.anexarTopoAuto);
if (Fa === "sim" || (Ga && Fa !== "nao")) return Ea;
var Ha = y(Da), Ia = Ha.y1, Ja = [Ha.co, -Ha.si];
return j(Ea).filter(function (Ka) {
if (!Ka || !Ka.telhado) return true;
if (Fa === "nao") return false;
var La = -Infinity, Ma = 0;
for (var Na = 0; Na <= 20; Na++) {
var Oa = -Ha.L / 2 + Ha.L * Na / 20, Pa = Ha.cx + Oa * Ja[0], Qa = Ha.cz + Oa * Ja[1];
if (!Ka.cobre(Pa, Qa, Ha.t / 2)) continue;
var Ra = Ka.y(Pa, Qa); Ma++; if (Ra > La) La = Ra;
}
return !(Ma > 0 && Ia > La + Math.max(0.10, b(Ka.esp, 0)));
});
},
topoParede: function (Da, Ea) {
Ea = this.supsTelhado(Da, Ea);
if (Da.arco && d()) return d().topo(Da, Ea);
var Fa = y(Da), Ga = Fa.y0, Ha = Fa.y1, Ia = !!Da.anexarTopo || Da.anexarTelhado === "sim";
var Ja = -Fa.L / 2 - 2 * Fa.t - 0.5, Ka = Fa.L / 2 + 2 * Fa.t + 0.5, La = [Fa.cx, Fa.cz], Ma = [Fa.co, -Fa.si];
function Na(gb) { return [La[0] + gb * Ma[0], La[1] + gb * Ma[1]]; }
var Oa = [Ja, Ka];
j(Ea).forEach(function (gb) {
gb.bordas.forEach(function (hb) { var ib = E(La, Ma, hb[0], hb[1]); if (ib != null && ib > Ja && ib < Ka) Oa.push(ib); });
gb.dobras.forEach(function (hb) { var ib = D(La, Ma, hb[0], hb[1]); if (ib) { var jb = (ib[0] - La[0]) * Ma[0] + (ib[1] - La[1]) * Ma[1]; if (jb > Ja && jb < Ka) Oa.push(jb); } });
});
function Pa(gb) { gb.sort(function (hb, ib) { return hb - ib; }); return gb.filter(function (hb, ib) { return ib === 0 || hb - gb[ib - 1] > 1e-7; }); }
Oa = Pa(Oa);
function Qa(gb, hb) {
var ib = Na(gb), jb = [], kb = Math.min(1e-3, hb / 4);
j(Ea).forEach(function (lb) {
if (!lb.cobre(ib[0], ib[1], Fa.t / 2)) return;
var mb = lb.y(ib[0], ib[1]); if (!(mb > Ga + 0.1)) return;
var nb = Na(gb - kb), ob = Na(gb + kb), pb = (lb.y(ob[0], ob[1]) - lb.y(nb[0], nb[1])) / (2 * kb);
jb.push({ a: mb - pb * gb, b: pb });
});
return jb;
}
var Ra = Oa.slice();
for (var Sa = 0; Sa + 1 < Oa.length; Sa++) {
var Ta = Oa[Sa], Ua = Oa[Sa + 1], Va = Qa((Ta + Ua) / 2, Ua - Ta);
if (!Ia) Va.push({ a: Ha, b: 0 });
for (var Wa = 0; Wa < Va.length; Wa++) for (var Xa = Wa + 1; Xa < Va.length; Xa++) {
var Ya = Va[Wa].b - Va[Xa].b; if (Math.abs(Ya) < 1e-12) continue;
var Za = (Va[Xa].a - Va[Wa].a) / Ya; if (Za > Ta + 1e-7 && Za < Ua - 1e-7) Ra.push(Za);
}
}
Oa = Pa(Ra);
var _a = [];
for (var $a = 0; $a + 1 < Oa.length; $a++) {
var ab = Oa[$a], bb = Oa[$a + 1], cb = (ab + bb) / 2, db = Qa(cb, bb - ab), eb;
if (!Ia) db.push({ a: Ha, b: 0 });
if (!db.length) eb = { a: Ha, b: 0 };
else eb = db.reduce(function (gb, hb) { return (hb.a + hb.b * cb < gb.a + gb.b * cb) ? hb : gb; });
var fb = _a[_a.length - 1];
if (fb && Math.abs(fb.a - eb.a) < 1e-9 && Math.abs(fb.b - eb.b) < 1e-9) fb.u1 = bb;
else _a.push({ u0: ab, u1: bb, a: eb.a, b: eb.b });
}
return _a;
},
pecasParede: function (Da, Ea) {
if (d() && d().ehCurva(Da)) return d().pecas(Da, Ea);
var Fa = y(Da), Ga = Fa.t, Ha = Fa.L, Ia = Da.uniao || {};
var Ja = Ia.ini || { c0: -Ha / 2, c1: 0 }, Ka = Ia.fim || { c0: Ha / 2, c1: 0 };
var La = j(Ia.cruz), Ma = j(Da.topo).length ? Da.topo : [{ u0: -1e9, u1: 1e9, a: Fa.y1, b: 0 }];
var Na = j(Ea).map(function (kb) { return { x0: b(kb.x0, 0), x1: b(kb.x1, 0), y0: b(kb.y0, 0), y1: b(kb.y1, 0) }; });
var Oa = [];
La.forEach(function (kb) { Oa.push(kb.a, kb.b); });
Na.forEach(function (kb) { Oa.push({ c0: kb.x0, c1: 0 }, { c0: kb.x1, c1: 0 }); });
Ma.forEach(function (kb) { if (kb.u0 > -1e8 && kb.u0 > Ja.c0 + 0.005 && kb.u0 < Ka.c0 - 0.005) Oa.push({ c0: kb.u0, c1: 0 }); });
Oa = Oa.filter(function (kb) { return kb.c0 > Ja.c0 + 1e-6 && kb.c0 < Ka.c0 - 1e-6; });
Oa.sort(function (kb, lb) { return kb.c0 - lb.c0; });
Oa = [Ja].concat(Oa).concat([Ka]);
function Pa(kb) { for (var lb = 0; lb < Ma.length; lb++) if (kb >= Ma[lb].u0 - 1e-9 && kb <= Ma[lb].u1 + 1e-9) return Ma[lb]; return Ma[kb < Ma[0].u0 ? 0 : Ma.length - 1]; }
var Qa = [], Ra = 0, Sa = 0, Ta = 0, Ua = 0, Va = [-Ga / 2, -Ga / 2, Ga / 2, Ga / 2];
for (var Wa = 0; Wa + 1 < Oa.length; Wa++) {
var Xa = Oa[Wa], Ya = Oa[Wa + 1], Za = (Xa.c0 + Ya.c0) / 2;
if (Ya.c0 - Xa.c0 < 1e-7) continue;
if (La.some(function (kb) { return Za > kb.a.c0 && Za < kb.b.c0; })) continue;
Ua += Ya.c0 - Xa.c0;
var _a = Pa(Za), $a = Na.filter(function (kb) { return Za > kb.x0 && Za < kb.x1; })[0];
var ab = [C(Xa, -Ga / 2), C(Ya, -Ga / 2), C(Ya, Ga / 2), C(Xa, Ga / 2)];
if (ab[1] < ab[0]) ab[1] = ab[0];
if (ab[2] < ab[3]) ab[2] = ab[3];
var bb = ab.map(function (kb, lb) { return [kb, Va[lb]]; }), cb = Math.abs(o(bb));
if (cb < 1e-12) continue;
var db = q(bb), eb = ab.map(function (kb, lb) { return z(Fa, kb, Va[lb]); });
var fb = (Xa === Ja && Ia.faceIni) ? Ia.faceIni : Xa, gb = (Ya === Ka && Ia.faceFim) ? Ia.faceFim : Ya;
var hb = [C(fb, -Ga / 2), C(gb, -Ga / 2), C(gb, Ga / 2), C(fb, Ga / 2)];
if (hb[1] < hb[0]) hb[1] = hb[0];
if (hb[2] < hb[3]) hb[2] = hb[3];
var ib = $a ? [[Fa.y0, Fa.y0 + $a.y0], [Fa.y0 + $a.y1, null]] : [[Fa.y0, null]];
ib.forEach(function (kb) {
var lb = kb[0];
var mb = ab.map(function (pb) { return kb[1] == null ? Math.max(lb, _a.a + _a.b * pb) : kb[1]; });
var nb = hb.map(function (pb) { return kb[1] == null ? Math.max(lb, _a.a + _a.b * pb) : kb[1]; });
if (Math.max.apply(null, mb) - lb < 1e-6) return;
var ob = (kb[1] == null ? Math.max(lb, _a.a + _a.b * db[0]) : kb[1]) - lb;
Ra += cb * ob;
Sa += (hb[1] - hb[0]) * ((nb[0] - lb) + (nb[1] - lb)) / 2;
Ta += (hb[2] - hb[3]) * ((nb[3] - lb) + (nb[2] - lb)) / 2;
Qa.push({ pts: eb.map(function (pb) { return [h(pb[0]), h(pb[1])]; }), y0: h(lb), ytopo: mb.map(h),
lin: kb[1] == null ? { a: _a.a, b: _a.b } : { a: kb[1], b: 0 }, q: eb.map(function (pb) { return [pb[0], pb[1]]; }) });
});
}
var jb = !!Da.inverterFaces;
return { pecas: Qa, volume: Ra, faces: { fora: jb ? Ta : Sa, dentro: jb ? Sa : Ta }, comprimento: Ua };
},
topoEm: function (Da, Ea) {
var Fa = j(Da.topo); if (!Fa.length) return y(Da).y1;
for (var Ga = 0; Ga < Fa.length; Ga++) if (Ea >= Fa[Ga].u0 && Ea <= Fa[Ga].u1) return Fa[Ga].a + Fa[Ga].b * Ea;
var Ha = Fa[Ea < Fa[0].u0 ? 0 : Fa.length - 1]; return Ha.a + Ha.b * Ea;
},
derivar: function (Da) {
var Ea = j(Da && Da.caixas), Fa = this;
this.vaosDasEscadas(Ea);
Ea.forEach(function (Na) {
if (!Na || !Na.b2) return;
if (Na.tipo === "laje" && Na.contorno) Fa.recalcLaje(Na);
else if (Na.tipo === "pilar" && Na.perfil) Fa.recalcPeca(Na);
else if (Na.tipo === "escada" && Na.escada) Fa.recalcEscada(Na);
else if (Na.tipo === "rampa" && Na.rampa && c()) c().recalcRampa(Na);
});
var Ga = Ea.filter(function (Na) { return Na && Na.b2 && Na.tipo === "pilar" && Na.perfil; });
Ea.forEach(function (Na) {
if (!Na || !Na.b2 || Na.tipo !== "viga" || !Na.perfil) return;
if (Na.arco) { Fa.recalcPeca(Na); return; }
var Oa = Fa.recuosViga(Na, Ga); Na.recuoIni = Oa[0]; Na.recuoFim = Oa[1];
if (!(Na.recuoIni > 0)) delete Na.recuoIni;
if (!(Na.recuoFim > 0)) delete Na.recuoFim;
Fa.recalcPeca(Na);
});
var Ha = {}; Ea.forEach(function (Na) { if (Na && Na.id != null) Ha[Na.id] = Na; });
var Ia = {};
Ea.forEach(function (Na) {
if (!Na || !Na.b2 || Na.tipo !== "guarda" || !Na.guarda) return;
var Oa = Na.guarda.host;
if (Oa && Oa.id != null) {
var Pa = Ha[Oa.id], Qa = Pa && Pa.tipo === "escada" && Pa.escada && Pa.escada.caminhos;
if (!Qa && Pa && Pa.tipo === "rampa" && Pa.rampa) Qa = Pa.rampa.caminhos;
if (!Qa) { Ia[Na.id] = 1; return; }
var Ra = Qa[Oa.lado] || (/^vao/.test(String(Oa.lado)) ? null : Qa[Object.keys(Qa)[b(Oa.ordem, 0)]]);
if (!Ra && /^vao/.test(String(Oa.lado))) { Ia[Na.id] = 1; return; }
if (Ra) Na.guarda.pts = k(Ra);
}
Fa.recalcGuarda(Na);
});
if (Object.keys(Ia).length && Da) {
Da.caixas = Ea = Ea.filter(function (Na) { return !(Na && Ia[Na.id]); });
Da.guardasOrfaos = Object.keys(Ia).length;
}
if (R() && Da) R().seguir(Da);
if (c() && Da) c().fimDerivar(Da);
var Ja = [];
Ea.forEach(function (Na) {
if (!Na || Na.b2 || Na.tipo !== "parede" || Na.unir === false || !(b(Na.comprimento, 0) > 0.01) || !(b(Na.espessura, 0) > 0)) return;
Na.b2 = 1; Na.unir = true; Na.b2Legado = 1;
Ja.push({ c: Na, area: Na.area, volume: Na.volume });
});
var Ka = Ea.filter(function (Na) { return Na && Na.b2 && Na.tipo === "parede"; });
if (!Ka.length) { this.descontarUnioes(Da); return Da; }
var La = this.juntas(Ka.filter(function (Na) { return Na.unir !== false; }));
var Ma = this.superficies(Da);
Ka.forEach(function (Na) {
Na.uniao = La[Na.id] || { ini: null, fim: null, cruz: [], abut: [], juntas: [] };
Na.juntas = Na.uniao.juntas;
Na.topo = Fa.topoParede(Na, Na.geoUnioes ? Ma.filter(function (Ra) { return !Fa.lajeNaoCorta(Na, Ra.id); }) : Ma);
var Oa = Fa.pecasParede(Na, []), Pa = y(Na);
var Qa = { fora: 0, dentro: 0 };
j(Na.uniao.abut).forEach(function (Ra) {
var Sa = (Ra.u0 + Ra.u1) / 2, Ta = Math.max(0, Math.min(Fa.topoEm(Na, Sa), b(Ra.topo, Pa.y1)) - Math.max(Pa.y0, b(Ra.base, Pa.y0)));
var Ua = (Ra.lado > 0) !== !!Na.inverterFaces ? "dentro" : "fora";
Qa[Ua] += (Ra.comp != null ? Ra.comp : Ra.u1 - Ra.u0) * Ta;
});
Na.volume = g(Oa.volume);
Na.area = g(Pa.t > 0 ? Oa.volume / Pa.t : 0);
Na.comprimentoLiq = g(Oa.comprimento);
Na.faces = { fora: g(Math.max(0, Oa.faces.fora - Qa.fora)), dentro: g(Math.max(0, Oa.faces.dentro - Qa.dentro)) };
i(Na, { volume: Oa.volume, area: Pa.t > 0 ? Oa.volume / Pa.t : 0, comprimentoLiq: Oa.comprimento, faces: { fora: Math.max(0, Oa.faces.fora - Qa.fora), dentro: Math.max(0, Oa.faces.dentro - Qa.dentro) } });
});
Ja.forEach(function (Na) { var Oa = Na.c; Oa.area = Na.area; Oa.volume = Na.volume; delete Oa.comprimentoLiq; delete Oa.faces; delete Oa._exato; });
this.descontarUnioes(Da);
return Da;
},
vaosDasEscadas: function (Da) {
var Ea = this, Fa = R(); if (!Fa) return;
Da.forEach(function (Ga) { if (Ga && Ga.tipo === "laje" && j(Ga.furos).some(function (Ha) { return Ha && Ha.de != null; })) Ga.furos = Ga.furos.filter(function (Ha) { return !(Ha && Ha.de != null); }); });
Da.forEach(function (Ga) {
if (!Ga || !Ga.b2 || Ga.tipo !== "escada" || !Ga.escada || !Ga.escada.par || !Ga.escada.par.abrirLaje) return;
Ea.recalcEscada(Ga); var Ha = Ga.escada.vao; delete Ga.escada.vaoAviso; if (!Ha) return;
var Ia = Ea.vaoNaLaje(Da, Ga, Ha); Ga.escada.vaoLajes = Ia.lajes.map(function (Ja) { return Ja.id; });
if (Ia.conflitos.length) { Ga.escada.vaoAviso = Ia.conflitos.map(function (Ja) { return Ja.texto; }).join("; "); Ga.escada.vaoLajes = []; return; }
Ia.lajes.forEach(function (Ja) { (Ja.furos = Ja.furos || []).push({ pts: k(Ha), de: String(Ga.id) }); });
});
},
vaoNaLaje: function (Da, Ea, Fa) {
var Ga = this, Ha = Ea.escada.par, Ia = b(Ha.base, 0) + b(Ha.desnivel, 0), Ja = Fa.map(function (La) { return [La.x, La.z]; }), Ka = { lajes: [], conflitos: [] };
j(Da).forEach(function (La) {
if (!La || La === Ea || La.id != null && String(La.id) === String(Ea.id)) return; var Ma = b(La.cy, 0) - b(La.altura, 0) / 2, Na = b(La.cy, 0) + b(La.altura, 0) / 2;
if (La.tipo === "laje" && La.contorno) {
if (Na > Ia + 0.06 || Na < Ia - 0.80 || Ma < b(Ha.base, 0) + 0.5) return; var Oa = v(La.contorno);
if (!Ja.some(function (Va) { return r(Va, Oa); }) && !Oa.some(function (Va) { return r(Va, Ja); }) && !x(Ja, Oa)) return;
var Pa = Ga.validarFuro(Oa, Fa, j(La.furos).filter(function (Va) { return !(Va && Va.de != null); }));
if (Pa.ok) Ka.lajes.push(La); else Ka.conflitos.push({ id: La.id, tipo: "laje", texto: "vão da escada na laje " + La.id + ": " + Pa.motivo });
} else if (La.tipo === "viga" || La.tipo === "pilar") {
if (Na < b(Ha.base, 0) + 0.5 || Ma > Ia + 0.06 || (La.tipo === "viga" && Na < Ia - 1.2)) return;
var Qa = y(La), Ra = b(La.comprimento, 0.2) / 2, Sa = b(La.espessura, 0.2) / 2, Ta = La.perfil ? X(La.perfil) : null; if (La.tipo === "pilar" && Ta && Ta.ok) { Ra = Ta.larg / 2; Sa = Ta.alt / 2; } else if (Ta && Ta.ok) Sa = Ta.larg / 2;
Ra = Math.max(0.01, Ra - 0.01); Sa = Math.max(0.01, Sa - 0.01);
var Ua = [[-Ra, -Sa], [Ra, -Sa], [Ra, Sa], [-Ra, Sa]].map(function (Va) { return [Qa.cx + Va[0] * Qa.co + Va[1] * Qa.si, Qa.cz - Va[0] * Qa.si + Va[1] * Qa.co]; });
if (Ua.some(function (Va) { return r(Va, Ja); }) || Ja.some(function (Va) { return r(Va, Ua); }) || x(Ja, Ua)) Ka.conflitos.push({ id: La.id, tipo: La.tipo, texto: "o vão da escada pega " + (La.tipo === "viga" ? "a viga " : "o pilar ") + La.id });
}
});
return Ka;
},
camadasDe: function (Da, Ea, Fa) {
if (!Da || !Da.tipoParede) return [];
var Ga = b(Ea, 0), Ha = Da.faces || {}, Ia = b(Da.area, 0) - Ga;
var Ja = Da.virar ? this.areasVirada(Da, Fa) : null, Ka = (function () { var Ma = a.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (Na) { return null; } })() : null); return Ma && Ma.nichoDe ? Ma.nichoDe(Da, Ga) : null; })();
var La = Da.arco && Da._vaosCurva && Math.abs(Da._vaosCurva.areaVaos - Ga) < 1e-9 ? Da._vaosCurva : null;
return j(Da.tipoParede.camadas).map(function (Ma) {
var Na = Ma.face === "nucleo" ? Ia : (b(Ha[Ma.face], Ia + Ga) - (La ? La[Ma.face] : Ga));
if (Ka && (Ma.face === "fora" || Ma.face === "dentro")) Na += (Ka.faceAberta === Ma.face ? Ka.aberta : Ka.fechada);
Na = Math.max(0, Na);
if (Ja && (Ma.face === "fora" || Ma.face === "dentro")) Na += Ja[Ma.face];
return { id: Ma.id, rotulo: Ma.rotulo, face: Ma.face, servico: Ma.servico, e: Ma.e, area: g(Na), volume: h(Na * b(Ma.e, 0)) };
});
},
areasVirada: function (Da, Ea) {
var Fa = { fora: 0, dentro: 0, extremidades: 0, insercoes: 0 }, Ga = Da && Da.virar;
if (!Ga || Da.tipo !== "parede") return Fa;
var Ha = ja(Da), Ia = y(Da), Ja = this;
if (Da.arco && d()) { var Ka = d().eixoArco(Da); if (Ka.ok) Ia.L = Ka.L; }
function La(Na, Oa) { return Math.max(0, (Oa ? Ha.t / 2 : Ha.t) - (Na === "fora" ? Ha.fora : Ha.dentro)); }
if (Ga.ext === "fora" || Ga.ext === "dentro") {
var Ma = (Da.uniao && Da.uniao.livre) || [true, true];
[0, 1].forEach(function (Na) {
if (!Ma[Na]) return;
var Oa = Math.max(0, Ja.topoEm(Da, Na === 0 ? -Ia.L / 2 : Ia.L / 2) - Ia.y0), Pa = La(Ga.ext) * Oa;
Fa[Ga.ext] += Pa; Fa.extremidades += Pa;
});
}
if (Ga.ins) j(Ea).forEach(function (Na) {
if (Na.nicho) return;
var Oa = b(Na.x0, 0), Pa = b(Na.x1, 0), Qa = b(Na.y0, 0), Ra = b(Na.y1, 0), Sa = Na.largura != null ? b(Na.largura, Pa - Oa) : Pa - Oa, Ta = Ra - Qa;
if (!(Sa > 0 && Ta > 0)) return;
var Ua = 2 * Ta + (Ra < Ia.H - 1e-6 ? Sa : 0) + (Qa > 1e-6 ? Sa : 0);
if (Ga.ins === "ambos") { var Va = Ua * La("fora", true), Wa = Ua * La("dentro", true); Fa.fora += Va; Fa.dentro += Wa; Fa.insercoes += Va + Wa; }
else { var Xa = Ua * La(Ga.ins); Fa[Ga.ins] += Xa; Fa.insercoes += Xa; }
});
return Fa;
},
OPS_UNIAO: ["unirGeometria", "desunirGeometria", "alternarUniao"],
donoPar: function (Da, Ea) { return String(Da.id) < String(Ea.id) ? Da : Ea; },
uniaoPar: function (Da, Ea) {
var Fa = this.donoPar(Da, Ea), Ga = Fa === Da ? Ea : Da;
var Ha = (Fa.unioes && Fa.unioes[String(Ga.id)]) || (Ga.unioes && Ga.unioes[String(Fa.id)]) || {};
return { modo: Ha.modo || null, inverter: !!Ha.inverter };
},
geoUniao: function (Da, Ea) {
var Fa = this.donoPar(Da, Ea), Ga = Fa === Da ? Ea : Da;
var Ha = (Fa.geoUnioes && Fa.geoUnioes[String(Ga.id)]) || (Ga.geoUnioes && Ga.geoUnioes[String(Fa.id)]) || {};
return { unida: Ha.unida != null ? !!Ha.unida : null, inverter: !!Ha.inverter };
},
parParedeLaje: function (Da, Ea) { return (Da.tipo === "parede" && Ea.tipo === "laje") || (Da.tipo === "laje" && Ea.tipo === "parede"); },
lajeNaoCorta: function (Da, Ea) {
var Fa = Da.geoUnioes && Da.geoUnioes[String(Ea)];
return !!Fa && (Fa.unida === false || !!Fa.inverter);
},
quemCorta: function (Da, Ea, Fa, Ga) {
var Ha = ua[Da] || 0, Ia = ua[Ea] || 0;
var Ja = Ha > Ia ? "a" : (Ia > Ha ? "b" : (Ga === false ? "b" : "a"));
return Fa ? (Ja === "a" ? "b" : "a") : Ja;
},
aplicarOpUniao: function (Da, Ea) {
if (!Da || this.OPS_UNIAO.indexOf(Da.op) < 0 || !Ea || !Ea.caixas) return false;
var Fa = Ea.caixas[Da.a], Ga = Ea.caixas[Da.b];
if (!Fa || !Ga || String(Da.a) === String(Da.b) || !ua[Fa.tipo] || !ua[Ga.tipo]) return false;
if (Fa.tipo === "parede" && Ga.tipo === "parede" && Da.op === "alternarUniao") {
var Ha = this.donoPar(Fa, Ga), Ia = Ha === Fa ? Ga : Fa, Ja = this.uniaoPar(Fa, Ga);
return this.ajustar(Ha, { uniao: { com: Ia.id, inverter: !Ja.inverter } });
}
var Ka = this.geoUniao(Fa, Ga), La = this.parParedeLaje(Fa, Ga), Ma = Ka.unida != null ? Ka.unida : La, Na = Ka.inverter;
if (Da.op === "unirGeometria") Ma = true;
else if (Da.op === "desunirGeometria") { Ma = false; Na = false; }
else { if (!Ma && !(Fa.tipo === "parede" && Ga.tipo === "parede")) return false; Na = !Na; }
var Oa = { unida: Ma }; if (Na) Oa.inverter = true;
(Fa.geoUnioes = Fa.geoUnioes || {})[String(Ga.id)] = k(Oa);
(Ga.geoUnioes = Ga.geoUnioes || {})[String(Fa.id)] = k(Oa);
return true;
},
opUniaoValida: function (Da) {
function Ea(Fa) { return (typeof Fa === "string" && Fa.length > 0) || (typeof Fa === "number" && isFinite(Fa)); }
return !!Da && this.OPS_UNIAO.indexOf(Da.op) >= 0 && Ea(Da.a) && Ea(Da.b) && String(Da.a) !== String(Da.b);
},
solidoUniao: function (Da) {
if (!Da) return { ok: false, motivo: "peça" };
var Ea = y(Da), Fa = [];
function Ga(Qa, Ra) { return [z(Ea, -Qa, -Ra), z(Ea, Qa, -Ra), z(Ea, Qa, Ra), z(Ea, -Qa, Ra)]; }
if (Da.tipo === "parede") {
if (Da.uniao || Da.topo) this.pecasParede(Da, []).pecas.forEach(function (Qa) { Fa.push({ poly: Qa.q, furos: [], base: Qa.y0, lin: { f: Ea, a: Qa.lin.a, b: Qa.lin.b } }); });
else Fa.push({ poly: Ga(Ea.L / 2, Ea.t / 2), furos: [], base: Ea.y0, topo: Ea.y1 });
} else if (Da.tipo === "pilar") {
var Ha = b(Da.altura, 0), Ia = Da.basePilar != null ? b(Da.basePilar, 0) : b(Da.cy, 0) - Ha / 2;
if (Da.perfil) {
var Ja = X(Da.perfil); if (!Ja.ok) return { ok: false, motivo: Ja.motivo };
Fa.push({ poly: Ja.contorno.map(function (Qa) { return z(Ea, Qa[0], Qa[1]); }), furos: j(Ja.furos).map(function (Qa) { return Qa.map(function (Ra) { return z(Ea, Ra[0], Ra[1]); }); }), base: Ia, topo: Ia + Ha });
} else Fa.push({ poly: Ga(Ea.L / 2, Ea.t / 2), furos: [], base: Ia, topo: Ia + Ha });
} else if (Da.tipo === "viga") {
if (Da.arco) return { ok: false, motivo: "viga curva: o recorte com a parede/laje não é descontado" };
if (Da.perfil && Da.perfil.forma !== "ret") return { ok: false, motivo: "viga de perfil " + (Da.perfilRotulo || Da.perfil.forma) + ": o recorte com a parede/laje é só para seção retangular (o resto não é descontado)" };
var Ka = Da.topoViga != null ? b(Da.topoViga, 0) : Ea.y1, La = b(Da.altura, 0), Ma = -Ea.L / 2 + b(Da.recuoIni, 0), Na = Ea.L / 2 - b(Da.recuoFim, 0);
Fa.push({ poly: [z(Ea, Ma, -Ea.t / 2), z(Ea, Na, -Ea.t / 2), z(Ea, Na, Ea.t / 2), z(Ea, Ma, Ea.t / 2)], furos: [], base: Ka - La, topo: Ka });
} else if (Da.tipo === "laje") {
var Oa = Ea.y0, Pa = Ea.y1;
if (Da.contorno) Fa.push({ poly: v(Da.contorno), furos: j(Da.furos).map(function (Qa) { return v(Qa.pts); }), base: Oa, topo: Pa });
else Fa.push({ poly: Ga(Ea.L / 2, Ea.t / 2), furos: [], base: Oa, topo: Pa });
} else return { ok: false, motivo: "categoria sem união de geometria: " + Da.tipo };
return { ok: true, pecas: Fa };
},
_integrar: function (Da, Ea, Fa, Ga) {
var Ha = 0;
if (!Ea || Math.abs(Ea.b) < 1e-12) { var Ia = Ea ? Math.min(Ea.a, Fa) : Fa; return K(Da).A * Math.max(0, Ia - Ga); }
if (!(Fa > Ga)) return 0;
var Ja = Ea.f, Ka = [Ja.co, -Ja.si], La = Ja.co * Ja.cx - Ja.si * Ja.cz;
var Ma = (Fa - Ea.a) / Ea.b, Na = (Ga - Ea.a) / Ea.b;
function Oa(Pa, Qa, Ra) {
var Sa = Pa;
if (Ra != null) Sa = H(Sa, Ka, Ra + La);
if (Sa.length && Qa != null) Sa = H(Sa, [-Ka[0], -Ka[1]], -(Qa + La));
return Sa;
}
Da.forEach(function (Pa) {
var Qa = Ea.b > 0 ? Oa(Pa, Ma, null) : Oa(Pa, null, Ma);
var Ra = Ea.b > 0 ? Oa(Pa, Na, Ma) : Oa(Pa, Ma, Na);
if (Qa.length) Ha += Math.abs(o(Qa)) * (Fa - Ga);
if (Ra.length) { var Sa = K([Ra]), Ta = Ka[0] * Sa.cx + Ka[1] * Sa.cz - La; Ha += Sa.A * Math.max(0, Ea.a + Ea.b * Ta - Ga); }
});
return Ha;
},
volumeComum: function (Da, Ea) {
var Fa = this, Ga = 0;
Da.pecas.forEach(function (Ha) {
Ea.pecas.forEach(function (Ia) {
var Ja = Math.max(Ha.base, Ia.base), Ka = Ha.lin || Ia.lin, La = Math.min(Ha.lin ? Infinity : Ha.topo, Ia.lin ? Infinity : Ia.topo);
if (!isFinite(La)) La = 1e9;
var Ma = J(Ha.poly, Ia.poly); if (!Ma.length) return;
Ga += Fa._integrar(Ma, Ka, La, Ja);
Ha.furos.concat(Ia.furos).forEach(function (Na) {
var Oa = []; Ma.forEach(function (Pa) { Oa = Oa.concat(J(Pa, Na)); });
if (Oa.length) Ga -= Fa._integrar(Oa, Ka, La, Ja);
});
Ha.furos.forEach(function (Na) { Ia.furos.forEach(function (Oa) {
var Pa = []; Ma.forEach(function (Qa) { J(Qa, Na).forEach(function (Ra) { Pa = Pa.concat(J(Ra, Oa)); }); });
if (Pa.length) Ga += Fa._integrar(Pa, Ka, La, Ja);
}); });
});
});
return Math.max(0, Ga);
},
faceCortada: function (Da, Ea, Fa) {
if (Da.arco) { if (Ea < 0) (Da.avisosUniao = Da.avisosUniao || []).push("parede curva: a área das faces não desconta a união de geometria (o volume desconta)"); return { area: 0, trechos: [] }; }
var Ga = y(Da), Ha = Ea * Ga.t / 2, Ia = Da.uniao || {}, Ja = this, Ka = 0, La = [];
var Ma = Ia.faceIni || Ia.ini || { c0: -Ga.L / 2, c1: 0 }, Na = Ia.faceFim || Ia.fim || { c0: Ga.L / 2, c1: 0 };
var Oa = C(Ma, Ha), Pa = C(Na, Ha);
var Qa = j(Ia.cruz).map(function (Ra) { return [C(Ra.a, Ha), C(Ra.b, Ha)]; });
Fa.pecas.forEach(function (Ra) {
var Sa = z(Ga, Oa, Ha), Ta = [Ga.co, -Ga.si], Ua = [Oa, Pa];
[Ra.poly].concat(Ra.furos).forEach(function (bb) { bb.forEach(function (cb, db) { var eb = E(Sa, Ta, cb, bb[(db + 1) % bb.length]); if (eb != null) Ua.push(Oa + eb); }); });
Qa.forEach(function (bb) { Ua.push(bb[0], bb[1]); });
Ua = Ua.filter(function (bb) { return bb >= Oa - 1e-9 && bb <= Pa + 1e-9; }).sort(function (bb, cb) { return bb - cb; });
for (var Va = 0; Va + 1 < Ua.length; Va++) {
var Wa = Ua[Va], Xa = Ua[Va + 1]; if (Xa - Wa < 1e-9) continue;
var Ya = (Wa + Xa) / 2, Za = z(Ga, Ya, Ha);
if (!r(Za, Ra.poly) || Ra.furos.some(function (bb) { return r(Za, bb); }) || Qa.some(function (bb) { return Ya > bb[0] && Ya < bb[1]; })) continue;
var _a = Ra.lin ? 1e9 : Ra.topo, $a = Math.max(Ga.y0, Ra.base), ab = Ja._integrarFace(Da, Wa, Xa, _a, $a);
if (ab > 1e-12) { Ka += ab; La.push({ u0: h(Wa), u1: h(Xa), base: h($a), topo: h(_a) }); }
}
});
return { area: Ka, trechos: La };
},
_integrarFace: function (Da, Ea, Fa, Ga, Ha) {
var Ia = j(Da.topo), Ja = y(Da), Ka = [Ea, Fa];
Ia.forEach(function (Pa) {
[Pa.u0, Pa.u1].forEach(function (Qa) { if (Qa > Ea && Qa < Fa) Ka.push(Qa); });
if (Math.abs(Pa.b) > 1e-12) [(Ga - Pa.a) / Pa.b, (Ha - Pa.a) / Pa.b].forEach(function (Qa) { if (Qa > Ea && Qa < Fa) Ka.push(Qa); });
});
Ka.sort(function (Pa, Qa) { return Pa - Qa; });
var La = this, Ma = 0;
function Na(Pa) { return Math.max(0, Math.min(Ia.length ? La.topoEm(Da, Pa) : Ja.y1, Ga) - Ha); }
for (var Oa = 0; Oa + 1 < Ka.length; Oa++) Ma += (Ka[Oa + 1] - Ka[Oa]) * (Na(Ka[Oa]) + Na(Ka[Oa + 1])) / 2;
return Ma;
},
_topoLajeCortado: function (Da, Ea, Fa) {
var Ga = y(Da).y1, Ha = 0;
Ea.pecas.forEach(function (Ia) {
Fa.pecas.forEach(function (Ja) {
if (!(Ja.base < Ga - 1e-6)) return;
var Ka = J(Ia.poly, Ja.poly);
if (Ja.lin) {
if (Math.abs(Ja.lin.b) < 1e-12) { if (Ja.lin.a < Ga - 1e-6) return; }
else {
var La = Ja.lin.f, Ma = [La.co, -La.si], Na = La.co * La.cx - La.si * La.cz, Oa = (Ga - Ja.lin.a) / Ja.lin.b;
Ka = Ka.map(function (Qa) { return Ja.lin.b > 0 ? H(Qa, [-Ma[0], -Ma[1]], -(Oa + Na)) : H(Qa, Ma, Oa + Na); }).filter(function (Qa) { return Qa.length; });
}
} else if (Ja.topo < Ga - 1e-6) return;
var Pa = K(Ka).A;
Ia.furos.concat(Ja.furos).forEach(function (Qa) { Ka.forEach(function (Ra) { Pa -= K(J(Ra, Qa)).A; }); });
Ha += Math.max(0, Pa);
});
});
return Ha;
},
descontarUnioes: function (Da) {
var Ea = j(Da && Da.caixas), Fa = {}, Ga = {}, Ha = this, Ia = {}, Ja = [];
Ea.forEach(function (Ka, La) { if (Ka && Ka.id != null) { Fa[String(Ka.id)] = Ka; Ga[String(Ka.id)] = La; } });
Ea.forEach(function (Ka) {
if (!Ka || !Ka.geoUnioes) return;
Object.keys(Ka.geoUnioes).forEach(function (La) {
var Ma = Fa[La]; if (!Ma) return;
var Na = [String(Ka.id), La].sort().join("|"); if (Ia[Na]) return; Ia[Na] = 1;
Ja.push(Ga[String(Ka.id)] <= Ga[La] ? [Ka, Ma] : [Ma, Ka]);
});
});
Ja.forEach(function (Ka) {
var La = Ka[0], Ma = Ka[1];
if (La.tipo === "parede" && Ma.tipo === "parede") return;
var Na = Ha.geoUniao(La, Ma), Oa = Ha.parParedeLaje(La, Ma), Pa = Na.unida != null ? Na.unida : Oa;
if (!Pa || (Oa && !Na.inverter)) return;
var Qa = Ha.quemCorta(La.tipo, Ma.tipo, Na.inverter, true) === "a" ? La : Ma, Ra = Qa === La ? Ma : La;
var Sa = Ha.solidoUniao(Ra), Ta = Ha.solidoUniao(Qa);
if (!Sa.ok || !Ta.ok) { [La, Ma].forEach(function (fb) { (fb.avisosUniao = fb.avisosUniao || []).push("Unida a " + (fb === La ? Ma.id : La.id) + ": " + (Sa.ok ? Ta.motivo : Sa.motivo)); }); return; }
var Ua = Ha.volumeComum(Sa, Ta);
if (!(Ua > 1e-9)) { (Ra.uniaoGeo = Ra.uniaoGeo || []).push({ com: Qa.id, corta: false, volume: 0 }); (Qa.uniaoGeo = Qa.uniaoGeo || []).push({ com: Ra.id, corta: true, volume: 0 }); return; }
var Va = Ra._exato || null, Wa = Va && f(Va.volume) ? Va.volume : b(Ra.volume, 0), Xa = Math.max(0, Wa - Ua);
if (Ra.tipo === "parede") {
var Ya = b(Ra.espessura, 0), Za = { fora: 0, dentro: 0 }, _a = [];
[-1, 1].forEach(function (fb) {
var gb = (fb > 0) !== !!Ra.inverterFaces ? "dentro" : "fora", hb = Ha.faceCortada(Ra, fb, Ta);
Za[gb] += hb.area; hb.trechos.forEach(function (ib) { ib.face = gb; _a.push(ib); });
});
var $a = Va && Va.faces ? Va.faces : (Ra.faces || { fora: 0, dentro: 0 });
var ab = Math.max(0, b($a.fora, 0) - Za.fora), bb = Math.max(0, b($a.dentro, 0) - Za.dentro);
Ra.volume = g(Xa); Ra.area = g(Ya > 0 ? Xa / Ya : 0);
if (Ra.faces) Ra.faces = { fora: g(ab), dentro: g(bb) };
(Ra.cortesFace = Ra.cortesFace || []).push({ com: Qa.id, fora: h(Za.fora), dentro: h(Za.dentro), trechos: _a });
if (Va) { Va.volume = Xa; Va.area = Ya > 0 ? Xa / Ya : 0; if (Va.faces) Va.faces = { fora: ab, dentro: bb }; } else i(Ra, { volume: Xa, area: Ya > 0 ? Xa / Ya : 0, faces: { fora: ab, dentro: bb } });
} else if (Ra.tipo === "laje") {
var cb = Ha._topoLajeCortado(Ra, Sa, Ta), db = Va && f(Va.area) ? Va.area : b(Ra.area, 0), eb = Math.max(0, db - cb);
Ra.volume = g(Xa); Ra.area = g(eb);
if (Va) { Va.volume = Xa; Va.area = eb; } else i(Ra, { volume: Xa, area: eb });
} else {
Ra.volume = h(Xa);
if (Va) Va.volume = Xa; else i(Ra, { volume: Xa });
if (Ra.massa != null && T[Ra.material] && T[Ra.material].rho) { Ra.massa = g(Xa * T[Ra.material].rho); if (Va) Va.massa = Xa * T[Ra.material].rho; }
}
(Ra.uniaoGeo = Ra.uniaoGeo || []).push({ com: Qa.id, corta: false, volume: h(Ua) });
(Qa.uniaoGeo = Qa.uniaoGeo || []).push({ com: Ra.id, corta: true, volume: h(Ua) });
});
return Da;
}
};
a.BimArq = Ca;
if (typeof module !== "undefined" && module.exports) module.exports = Ca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
