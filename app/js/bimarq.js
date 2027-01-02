/*RA:03d561665c769eae61ffeb7d5b3bdb6b:01c8e06a29f9ed52b890b3461af08f68*/
(function (a) {
"use strict";
function b(Ka, La) { if (Ka == null || Ka === "") return La; var Ma = Number(Ka); return isFinite(Ma) ? Ma : La; }
function c() {
if (a.BimEstrut) return a.BimEstrut;
if (typeof require === "function") { try { return require("./bimestrut.js"); } catch (Ka) {} }
return null;
}
function d() {
if (a.BimCurva) return a.BimCurva;
if (typeof require === "function") { try { return require("./bimcurva.js"); } catch (Ka) {} }
return null;
}
function e() {
if (a.BimUniao) return a.BimUniao;
if (typeof require === "function") { try { return require("./bimuniao.js"); } catch (Ka) {} }
return null;
}
function f() {
if (a.BimFechamento) return a.BimFechamento;
if (typeof require === "function") { try { return require("./bimfechamento.js"); } catch (Ka) {} }
return null;
}
function g(Ka) { return !!(Ka && Ka.tipo === "parede" && Ka.tipoParede && Ka.tipoParede.fech && f()); }
function h(Ka) { return g(Ka) && Ka.tipoParede.fech.topo !== "altura"; }
var i = ["graute", "pinturas", "revests", "divFaces", "servicos"];
function j(Ka) { i.forEach(function (La) { if (Ka[La]) { Ka.paredeAntes[La] = r(Ka[La]); delete Ka[La]; } }); }
function k(Ka) { var La = Ka.paredeAntes || {}; i.forEach(function (Ma) { delete Ka[Ma]; if (La[Ma]) Ka[Ma] = r(La[Ma]); }); delete Ka.paredeAntes; }
function l(Ka, La) {
if (!q(Ka.servicos).length || !f()) return;
var Ma = f().codigo(La), Na = "Composição do tipo";
Ka.servicos = Ka.servicos.filter(function (Oa) { if (!Oa || Oa.rotulo !== Na) return true; if (!Ma) return false; Oa.codigo = Ma.cod; Oa.medida = "area"; return true; });
if (!Ka.servicos.length) delete Ka.servicos;
}
function m(Ka) { return typeof Ka === "number" && isFinite(Ka); }
function n(Ka) { return Math.round(Ka * 10000) / 10000; }
function o(Ka) { return Math.round(Ka * 1e6) / 1e6; }
function p(Ka, La) { try { Object.defineProperty(Ka, "_exato", { value: La, enumerable: false, configurable: true, writable: true }); } catch (Ma) {} return Ka; }
function q(Ka) { return Array.isArray(Ka) ? Ka : []; }
function r(Ka) { return Ka == null ? Ka : JSON.parse(JSON.stringify(Ka)); }
function s(Ka) { return Array.isArray(Ka) ? [Number(Ka[0]), Number(Ka[1])] : (Ka ? [Number(Ka.x), Number(Ka.z)] : [NaN, NaN]); }
function t(Ka) { return { x: o(Ka[0]), z: o(Ka[1]) }; }
function u(Ka, La) {
var Ma = q(La);
if (Ka.length === Ma.length) Ka.forEach(function (Na, Oa) {
var Pa = Ma[Oa];
if (Pa && Pa.pr != null && Pa.pr !== "") { Na.pr = Pa.pr; if (Pa.pf) Na.pf = Pa.pf; if (Pa.po != null) Na.po = Pa.po; }
});
return Ka;
}
function v(Ka) {
var La = 0;
for (var Ma = 0, Na = Ka.length; Ma < Na; Ma++) { var Oa = Ka[Ma], Pa = Ka[(Ma + 1) % Na]; La += Oa[0] * Pa[1] - Pa[0] * Oa[1]; }
return La / 2;
}
function w(Ka) {
var La = 0;
for (var Ma = 0, Na = Ka.length; Ma < Na; Ma++) { var Oa = Ka[Ma], Pa = Ka[(Ma + 1) % Na]; La += Math.sqrt((Pa[0] - Oa[0]) * (Pa[0] - Oa[0]) + (Pa[1] - Oa[1]) * (Pa[1] - Oa[1])); }
return La;
}
function x(Ka) {
var La = v(Ka), Ma = 0, Na = 0;
if (Math.abs(La) < 1e-14) { Ka.forEach(function (Ta) { Ma += Ta[0]; Na += Ta[1]; }); return [Ma / Ka.length, Na / Ka.length]; }
for (var Oa = 0, Pa = Ka.length; Oa < Pa; Oa++) {
var Qa = Ka[Oa], Ra = Ka[(Oa + 1) % Pa], Sa = Qa[0] * Ra[1] - Ra[0] * Qa[1];
Ma += (Qa[0] + Ra[0]) * Sa; Na += (Qa[1] + Ra[1]) * Sa;
}
return [Ma / (6 * La), Na / (6 * La)];
}
function y(Ka, La) {
var Ma = Ka[0], Na = Ka[1], Oa = false;
for (var Pa = 0, Qa = La.length - 1; Pa < La.length; Qa = Pa++) {
var Ra = La[Pa], Sa = La[Qa];
if (z(Ka, Ra, Sa) < 1e-7) return true;
if (((Ra[1] > Na) !== (Sa[1] > Na)) && (Ma < (Sa[0] - Ra[0]) * (Na - Ra[1]) / (Sa[1] - Ra[1]) + Ra[0])) Oa = !Oa;
}
return Oa;
}
function z(Ka, La, Ma) {
var Na = Ma[0] - La[0], Oa = Ma[1] - La[1], Pa = Na * Na + Oa * Oa, Qa = Pa > 0 ? ((Ka[0] - La[0]) * Na + (Ka[1] - La[1]) * Oa) / Pa : 0;
Qa = Math.max(0, Math.min(1, Qa));
var Ra = La[0] + Qa * Na - Ka[0], Sa = La[1] + Qa * Oa - Ka[1];
return Math.sqrt(Ra * Ra + Sa * Sa);
}
function A(Ka, La, Ma) { var Na = (La[0] - Ka[0]) * (Ma[1] - Ka[1]) - (La[1] - Ka[1]) * (Ma[0] - Ka[0]); return Math.abs(Na) < 1e-12 ? 0 : (Na > 0 ? 1 : -1); }
function B(Ka, La, Ma, Na) {
var Oa = A(Ka, La, Ma), Pa = A(Ka, La, Na), Qa = A(Ma, Na, Ka), Ra = A(Ma, Na, La);
return Oa * Pa < 0 && Qa * Ra < 0;
}
function C(Ka) {
var La = [];
q(Ka).forEach(function (Oa) {
var Pa = s(Oa); if (!m(Pa[0]) || !m(Pa[1])) { La.push([NaN, NaN]); return; }
var Qa = La[La.length - 1];
if (Qa && Math.abs(Qa[0] - Pa[0]) < 0.005 && Math.abs(Qa[1] - Pa[1]) < 0.005) return;
La.push(Pa);
});
if (La.length > 2) { var Ma = La[0], Na = La[La.length - 1]; if (Math.abs(Ma[0] - Na[0]) < 0.005 && Math.abs(Ma[1] - Na[1]) < 0.005) La.pop(); }
return La;
}
function D(Ka) {
var La = Ka.length;
for (var Ma = 0; Ma < La; Ma++) for (var Na = Ma + 1; Na < La; Na++) {
if (Na === Ma + 1 || (Ma === 0 && Na === La - 1)) continue;
if (B(Ka[Ma], Ka[(Ma + 1) % La], Ka[Na], Ka[(Na + 1) % La])) return false;
}
return true;
}
function E(Ka, La) {
for (var Ma = 0; Ma < Ka.length; Ma++) for (var Na = 0; Na < La.length; Na++)
if (B(Ka[Ma], Ka[(Ma + 1) % Ka.length], La[Na], La[(Na + 1) % La.length])) return true;
return false;
}
function F(Ka) {
var La = Math.cos(b(Ka.rotY, 0)), Ma = Math.sin(b(Ka.rotY, 0));
return { cx: b(Ka.cx, 0), cz: b(Ka.cz, 0), co: La, si: Ma, L: b(Ka.comprimento, 0), t: b(Ka.espessura, 0), H: b(Ka.altura, 0),
y0: b(Ka.cy, 0) - b(Ka.altura, 0) / 2, y1: b(Ka.cy, 0) + b(Ka.altura, 0) / 2 };
}
function G(Ka, La, Ma) { return [Ka.cx + La * Ka.co + Ma * Ka.si, Ka.cz - La * Ka.si + Ma * Ka.co]; }
function H(Ka, La, Ma) { var Na = La - Ka.cx, Oa = Ma - Ka.cz; return [Na * Ka.co - Oa * Ka.si, Na * Ka.si + Oa * Ka.co]; }
function I(Ka, La, Ma) {
var Na = H(Ka, La[0], La[1]), Oa = H(Ka, Ma[0], Ma[1]), Pa = Oa[1] - Na[1];
if (Math.abs(Pa) < 1e-9) return null;
var Qa = (Oa[0] - Na[0]) / Pa;
return { c0: Na[0] - Qa * Na[1], c1: Qa };
}
function J(Ka, La) { return Ka.c0 + Ka.c1 * La; }
function K(Ka, La, Ma, Na) {
var Oa = La[0] * Na[1] - La[1] * Na[0];
if (Math.abs(Oa) < 1e-12) return null;
var Pa = ((Ma[0] - Ka[0]) * Na[1] - (Ma[1] - Ka[1]) * Na[0]) / Oa;
return [Ka[0] + Pa * La[0], Ka[1] + Pa * La[1]];
}
function L(Ka, La, Ma, Na) {
var Oa = [Na[0] - Ma[0], Na[1] - Ma[1]], Pa = La[0] * Oa[1] - La[1] * Oa[0];
if (Math.abs(Pa) < 1e-12) return null;
var Qa = ((Ma[0] - Ka[0]) * Oa[1] - (Ma[1] - Ka[1]) * Oa[0]) / Pa;
var Ra = ((Ma[0] - Ka[0]) * La[1] - (Ma[1] - Ka[1]) * La[0]) / Pa;
return (Ra >= -1e-9 && Ra <= 1 + 1e-9) ? Qa : null;
}
function M(Ka) {
var La = 0;
for (var Ma = 0, Na = Ka.length; Ma < Na; Ma++) {
var Oa = A(Ka[Ma], Ka[(Ma + 1) % Na], Ka[(Ma + 2) % Na]);
if (Oa === 0) continue;
if (La === 0) La = Oa; else if (Oa !== La) return false;
}
return true;
}
function N(Ka, La) {
var Ma = Ka.slice(), Na = v(La) >= 0 ? 1 : -1;
for (var Oa = 0; Oa < La.length && Ma.length; Oa++) {
var Pa = La[Oa], Qa = La[(Oa + 1) % La.length], Ra = Ma;
var Sa = function (Za) { return Na * ((Qa[0] - Pa[0]) * (Za[1] - Pa[1]) - (Qa[1] - Pa[1]) * (Za[0] - Pa[0])); };
Ma = [];
for (var Ta = 0; Ta < Ra.length; Ta++) {
var Ua = Ra[Ta], Va = Ra[(Ta + 1) % Ra.length], Wa = Sa(Ua), Xa = Sa(Va);
if (Wa >= 0) Ma.push(Ua);
if ((Wa >= 0) !== (Xa >= 0)) { var Ya = Wa / (Wa - Xa); Ma.push([Ua[0] + Ya * (Va[0] - Ua[0]), Ua[1] + Ya * (Va[1] - Ua[1])]); }
}
}
return Ma.length >= 3 ? Ma : [];
}
function O(Ka, La, Ma) {
var Na = [];
for (var Oa = 0; Oa < Ka.length; Oa++) {
var Pa = Ka[Oa], Qa = Ka[(Oa + 1) % Ka.length], Ra = La[0] * Pa[0] + La[1] * Pa[1] - Ma, Sa = La[0] * Qa[0] + La[1] * Qa[1] - Ma;
if (Ra <= 0) Na.push(Pa);
if ((Ra <= 0) !== (Sa <= 0)) { var Ta = Ra / (Ra - Sa); Na.push([Pa[0] + Ta * (Qa[0] - Pa[0]), Pa[1] + Ta * (Qa[1] - Pa[1])]); }
}
return Na.length >= 3 ? Na : [];
}
function P(Ka) {
var La = Ka.slice(); if (v(La) < 0) La.reverse();
var Ma = [], Na = 0;
while (La.length > 3 && Na++ < 5000) {
var Oa = false;
for (var Pa = 0; Pa < La.length; Pa++) {
var Qa = La[(Pa - 1 + La.length) % La.length], Ra = La[Pa], Sa = La[(Pa + 1) % La.length];
if (A(Qa, Ra, Sa) <= 0) continue;
var Ta = true;
for (var Ua = 0; Ua < La.length && Ta; Ua++) {
var Va = La[Ua]; if (Va === Qa || Va === Ra || Va === Sa) continue;
if (A(Qa, Ra, Va) >= 0 && A(Ra, Sa, Va) >= 0 && A(Sa, Qa, Va) >= 0) Ta = false;
}
if (!Ta) continue;
Ma.push([Qa, Ra, Sa]); La.splice(Pa, 1); Oa = true; break;
}
if (!Oa) break;
}
if (La.length >= 3) Ma.push(La);
return Ma;
}
function Q(Ka, La) {
if (Ka.length < 3 || La.length < 3) return [];
if (M(La)) { var Ma = N(Ka, La); return Ma.length ? [Ma] : []; }
if (M(Ka)) { var Na = N(La, Ka); return Na.length ? [Na] : []; }
var Oa = [];
P(La).forEach(function (Pa) { var Qa = N(Ka, Pa); if (Qa.length) Oa.push(Qa); });
return Oa;
}
function R(Ka) {
var La = 0, Ma = 0, Na = 0;
Ka.forEach(function (Oa) { var Pa = Math.abs(v(Oa)); if (Pa < 1e-14) return; var Qa = x(Oa); La += Pa; Ma += Pa * Qa[0]; Na += Pa * Qa[1]; });
return { A: La, cx: La > 0 ? Ma / La : 0, cz: La > 0 ? Na / La : 0 };
}
var S = [
{ id: "macica-8", rotulo: "Laje maciça 8 cm", espessura: 0.08 },
{ id: "macica-10", rotulo: "Laje maciça 10 cm", espessura: 0.10 },
{ id: "macica-12", rotulo: "Laje maciça 12 cm", espessura: 0.12 },
{ id: "macica-15", rotulo: "Laje maciça 15 cm", espessura: 0.15 },
{ id: "macica-20", rotulo: "Laje maciça 20 cm", espessura: 0.20 }
];
var T = [
{ id: "revit-180-275", rotulo: "Espelho máximo de 180 mm, piso de 275 mm (padrão)", emax: 0.18, pmin: 0.275, larguraMin: 1.0, piso: null, guarda: "dois" }
];
var U = { dois: "Nos dois lados", um: "Só de um lado", nenhum: "Nenhum" };
var V = { revit: "Regras do tipo: piso mínimo do tipo", blondel: "Blondel RA: 2e + p entre 63 e 64 cm" };
function W(Ka) { return /blondel/i.test(String(Ka == null ? "" : Ka)) ? "blondel" : "revit"; }
var X = { reta: "Reta", L: "Em L (patamar de canto)", U: "Em U (patamar de meia-volta)",
retaP: "Reta com patamar", tres: "Três lances (dois patamares)", leque: "Em L com degraus em leque", caracol: "Caracol (coluna no centro)", helicoidal: "Helicoidal (vazio no centro)" };
function Y() {
if (a.EscadaFormas) return a.EscadaFormas;
if (typeof require === "function") { try { return require("./escadaformas.js"); } catch (Ka) {} }
return null;
}
var Z = {
"ret": { rotulo: "Retangular", campos: [["b", "Largura b", 0.20], ["h", "Altura h", 0.40]], materiais: ["concreto", "madeira", "aco"] },
"circ": { rotulo: "Circular", campos: [["d", "Diâmetro", 0.30]], materiais: ["concreto", "madeira"] },
"I": { rotulo: "I / H", campos: [["d", "Altura d", 0.20], ["bf", "Mesa bf", 0.10], ["tw", "Alma tw", 0.006], ["tf", "Mesa tf", 0.008]], materiais: ["aco"] },
"U": { rotulo: "U", campos: [["d", "Altura d", 0.15], ["bf", "Aba bf", 0.05], ["tw", "Alma tw", 0.005], ["tf", "Aba tf", 0.007]], materiais: ["aco"] },
"L": { rotulo: "Cantoneira L", campos: [["a", "Aba a", 0.075], ["b", "Aba b", 0.075], ["t", "Espessura t", 0.006]], materiais: ["aco"] },
"tubo-ret": { rotulo: "Tubo retangular", campos: [["b", "Largura b", 0.10], ["h", "Altura h", 0.10], ["t", "Parede t", 0.005]], materiais: ["aco"] },
"tubo-circ": { rotulo: "Tubo circular", campos: [["D", "Diâmetro D", 0.10], ["t", "Parede t", 0.005]], materiais: ["aco"] }
};
var _ = {
concreto: { rotulo: "Concreto armado", forma: true },
madeira: { rotulo: "Madeira serrada", forma: false },
aco: { rotulo: "Aço", forma: false, rho: 7850, fonte: "NBR 8800:2008 — massa específica do aço 7850 kg/m³" }
};
function $(Ka, La) { var Ma = []; for (var Na = 0; Na < La; Na++) { var Oa = 2 * Math.PI * Na / La; Ma.push([Ka * Math.cos(Oa), Ka * Math.sin(Oa)]); } return Ma; }
var aa = 1 - Math.PI / 4;
function ba(Ka, La, Ma, Na) {
if (!(Ma > 1e-9)) return Ka;
var Oa = [], Pa = Ka.length;
Ka.forEach(function (Qa, Ra) {
if (La.indexOf(Ra) < 0) { Oa.push(Qa); return; }
var Sa = Ka[(Ra - 1 + Pa) % Pa], Ta = Ka[(Ra + 1) % Pa];
var Ua = Math.sqrt((Qa[0] - Sa[0]) * (Qa[0] - Sa[0]) + (Qa[1] - Sa[1]) * (Qa[1] - Sa[1])), Va = Math.sqrt((Ta[0] - Qa[0]) * (Ta[0] - Qa[0]) + (Ta[1] - Qa[1]) * (Ta[1] - Qa[1]));
var Wa = [(Qa[0] - Sa[0]) / Ua, (Qa[1] - Sa[1]) / Ua], Xa = [(Ta[0] - Qa[0]) / Va, (Ta[1] - Qa[1]) / Va];
var Ya = [Qa[0] - Wa[0] * Ma + Xa[0] * Ma, Qa[1] - Wa[1] * Ma + Xa[1] * Ma];
for (var Za = 0; Za <= Na; Za++) { var _a = Math.PI / 2 * Za / Na, $a = Math.cos(_a), ab = Math.sin(_a); Oa.push([Ya[0] + Ma * (-Xa[0] * $a + Wa[0] * ab), Ya[1] + Ma * (-Xa[1] * $a + Wa[1] * ab)]); }
});
return Oa;
}
function ca(Ka) {
var La = Ka || {}, Ma = La.forma, Na = function (ub) { return b(La[ub], NaN); };
function Oa(ub) { return { ok: false, motivo: ub }; }
if (!Z[Ma]) return Oa("Perfil desconhecido: " + Ma + ".");
var Pa = [], Qa = [], Ra, Sa, Ta, Ua, Va = 6;
var Wa = b(La.r, 0), Xa = b(La.ro, 0), Ya = b(La.ri, 0);
if (!(Wa >= 0 && Xa >= 0 && Ya >= 0)) return Oa("Raio de concordância negativo.");
if (Ma === "ret") {
var Za = Na("b"), _a = Na("h"); if (!(Za > 0.01 && _a > 0.01) || Za > 3 || _a > 3) return Oa("Seção retangular: b e h entre 1 cm e 3 m.");
Pa = [[-Za / 2, -_a / 2], [Za / 2, -_a / 2], [Za / 2, _a / 2], [-Za / 2, _a / 2]]; Ra = Za * _a; Sa = 2 * (Za + _a); Ta = Za; Ua = _a;
} else if (Ma === "circ") {
var $a = Na("d"); if (!($a > 0.02) || $a > 3) return Oa("Diâmetro entre 2 cm e 3 m.");
Pa = $($a / 2, 32); Ra = Math.PI * $a * $a / 4; Sa = Math.PI * $a; Ta = Ua = $a;
} else if (Ma === "I" || Ma === "U") {
var ab = Na("d"), bb = Na("bf"), cb = Na("tw"), db = Na("tf");
if (!(ab > 0 && bb > 0 && cb > 0 && db > 0)) return Oa("Perfil " + Ma + ": d, bf, tw e tf maiores que zero.");
if (!(2 * db < ab)) return Oa("Perfil " + Ma + ": as duas mesas (2 × tf) não cabem na altura d.");
if (!(cb < bb)) return Oa("Perfil " + Ma + ": a alma (tw) tem de ser mais fina que a mesa (bf).");
var eb = -ab / 2, fb = ab / 2, gb = -bb / 2, hb = bb / 2, ib = Ma === "I" ? 4 : 2;
if (Wa > 0 && !(Wa <= Math.min(Ma === "I" ? (bb - cb) / 2 : bb - cb, ab / 2 - db) + 1e-9)) return Oa("Perfil " + Ma + ": o raio de concordância não cabe entre a alma e a ponta da mesa.");
var jb = Ma === "I" ? [[gb, eb], [hb, eb], [hb, eb + db], [cb / 2, eb + db], [cb / 2, fb - db], [hb, fb - db], [hb, fb], [gb, fb], [gb, fb - db], [-cb / 2, fb - db], [-cb / 2, eb + db], [gb, eb + db]]
: [[gb, eb], [hb, eb], [hb, eb + db], [gb + cb, eb + db], [gb + cb, fb - db], [hb, fb - db], [hb, fb], [gb, fb]];
Pa = ba(jb, Ma === "I" ? [3, 4, 9, 10] : [3, 4], Wa, Va);
Ra = 2 * bb * db + (ab - 2 * db) * cb + ib * aa * Wa * Wa;
Sa = w(jb) - ib * (2 - Math.PI / 2) * Wa;
Ta = bb; Ua = ab;
} else if (Ma === "L") {
var kb = Na("a"), lb = Na("b"), mb = Na("t");
if (!(kb > 0 && lb > 0 && mb > 0)) return Oa("Cantoneira: a, b e t maiores que zero.");
if (!(mb < Math.min(kb, lb))) return Oa("Cantoneira: a espessura t tem de ser menor que as abas.");
if (Wa > 0 && !(Wa <= Math.min(kb, lb) - mb + 1e-9)) return Oa("Cantoneira: o raio da raiz não cabe nas abas.");
Pa = ba([[0, 0], [lb, 0], [lb, mb], [mb, mb], [mb, kb], [0, kb]], [3], Wa, Va).map(function (ub) { return [ub[0] - lb / 2, ub[1] - kb / 2]; });
Ra = mb * (kb + lb - mb) + aa * Wa * Wa; Sa = 2 * (kb + lb) - (2 - Math.PI / 2) * Wa; Ta = lb; Ua = kb;
} else if (Ma === "tubo-ret") {
var nb = Na("b"), ob = Na("h"), pb = Na("t");
if (!(nb > 0 && ob > 0 && pb > 0)) return Oa("Tubo: b, h e t maiores que zero.");
if (!(2 * pb < Math.min(nb, ob))) return Oa("Tubo: a parede (2 × t) não cabe na seção.");
var qb = nb / 2 - pb, rb = ob / 2 - pb;
if (!(Xa <= Math.min(nb, ob) / 2 + 1e-9) || !(Ya <= Math.min(qb, rb) + 1e-9)) return Oa("Tubo: os raios dos cantos não cabem na seção.");
Pa = ba([[-nb / 2, -ob / 2], [nb / 2, -ob / 2], [nb / 2, ob / 2], [-nb / 2, ob / 2]], [0, 1, 2, 3], Xa, Va);
Qa = [ba([[-qb, -rb], [-qb, rb], [qb, rb], [qb, -rb]], [0, 1, 2, 3], Ya, Va)];
Ra = (nb * ob - 4 * aa * Xa * Xa) - ((nb - 2 * pb) * (ob - 2 * pb) - 4 * aa * Ya * Ya);
Sa = 2 * (nb + ob) - 4 * (2 - Math.PI / 2) * Xa; Ta = nb; Ua = ob;
} else if (Ma === "tubo-circ") {
var sb = Na("D"), tb = Na("t");
if (!(sb > 0 && tb > 0)) return Oa("Tubo: D e t maiores que zero.");
if (!(2 * tb < sb)) return Oa("Tubo: a parede (2 × t) não cabe no diâmetro.");
Pa = $(sb / 2, 32); Qa = [$(sb / 2 - tb, 32).reverse()];
Ra = Math.PI / 4 * (sb * sb - (sb - 2 * tb) * (sb - 2 * tb)); Sa = Math.PI * sb; Ta = Ua = sb;
}
return { ok: true, forma: Ma, contorno: Pa, furos: Qa, area: Ra, perimetro: Sa, larg: Ta, alt: Ua, rotulo: fa(La) };
}
function da(Ka) { return String(Math.round(Ka * 1000) / 10).replace(".", ","); }
function ea(Ka) { return String(Math.round(Ka * 10000) / 10).replace(".", ","); }
function fa(Ka) {
var La = Ka.forma;
if (Ka.cat) return String(Ka.cat);
if (La === "ret") return da(Ka.b) + " × " + da(Ka.h) + " cm";
if (La === "circ") return "Ø " + da(Ka.d) + " cm";
if (La === "I" || La === "U") return La + " " + ea(Ka.d) + " × " + ea(Ka.bf) + " (tw " + ea(Ka.tw) + ", tf " + ea(Ka.tf) + ") mm";
if (La === "L") return "L " + ea(Ka.a) + " × " + ea(Ka.b) + " × " + ea(Ka.t) + " mm";
if (La === "tubo-ret") return "Tubo " + ea(Ka.b) + " × " + ea(Ka.h) + " × " + ea(Ka.t) + " mm";
if (La === "tubo-circ") return "Tubo Ø " + ea(Ka.D) + " × " + ea(Ka.t) + " mm";
return String(La || "");
}
var ga = { parede: "vertical", pilar: "vertical", escada: "vertical", laje: "nivel", viga: "nivel", cobertura: "nivel" };
var ha = ["nivelBase", "deslocBase", "restricaoSuperior", "deslocSuperior", "alturaNaoConectada"];
var ia = {
parede: { nivelBase: "Restrição da base", deslocBase: "Deslocamento da base", restricaoSuperior: "Restrição superior", deslocSuperior: "Deslocamento superior", alturaNaoConectada: "Altura não conectada" },
pilar: { nivelBase: "Nível base", deslocBase: "Deslocamento da base", restricaoSuperior: "Nível superior", deslocSuperior: "Deslocamento superior", alturaNaoConectada: "Altura não conectada" },
escada: { nivelBase: "Nível base", deslocBase: "Deslocamento da base", restricaoSuperior: "Nível superior", deslocSuperior: "Deslocamento superior", alturaNaoConectada: "Altura desejada da escada" },
laje: { nivelBase: "Nível", deslocBase: "Altura do deslocamento do nível" },
viga: { nivelBase: "Nível de referência", deslocBase: "Deslocamento do nível" },
cobertura: { nivelBase: "Nível da base", deslocBase: "Deslocamento da base" }
};
function ja(Ka) {
var La = {};
q(Ka).forEach(function (Ma) { if (Ma && Ma.id != null && Ma.elevacao != null && Ma.elevacao !== "" && m(Number(Ma.elevacao))) La[String(Ma.id)] = Number(Ma.elevacao); });
return La;
}
function ka(Ka) {
if (Ka.tipo === "parede") return b(Ka.cy, 0) - b(Ka.altura, 0) / 2;
if (Ka.tipo === "pilar") return Ka.basePilar != null ? b(Ka.basePilar, 0) : b(Ka.cy, 0) - b(Ka.altura, 0) / 2;
if (Ka.tipo === "escada") return b(Ka.escada && Ka.escada.par && Ka.escada.par.base, 0);
if (Ka.tipo === "laje") return b(Ka.cy, 0) + b(Ka.altura, 0) / 2;
if (Ka.tipo === "viga") return Ka.topoViga != null ? b(Ka.topoViga, 0) : b(Ka.cy, 0) + b(Ka.altura, 0) / 2;
if (Ka.tipo === "cobertura") return b(Ka.base, 0);
return 0;
}
function la(Ka) {
if (Ka.tipo === "escada") return b(Ka.escada && Ka.escada.par && Ka.escada.par.desnivel, 0);
return b(Ka.altura, 0);
}
function ma(Ka, La) {
var Ma = ga[La], Na = {};
if (!Ma || !Ka || typeof Ka !== "object" || Array.isArray(Ka)) return Na;
ha.forEach(function (Oa) {
if (Ka[Oa] === undefined) return;
if (Ma === "nivel" && (Oa === "restricaoSuperior" || Oa === "deslocSuperior" || Oa === "alturaNaoConectada")) return;
if (Oa === "nivelBase" || Oa === "restricaoSuperior") { Na[Oa] = Ka[Oa] == null || Ka[Oa] === "" ? null : String(Ka[Oa]).slice(0, 120); return; }
if (Ka[Oa] === null || Ka[Oa] === "") { Na[Oa] = null; return; }
var Pa = Number(Ka[Oa]);
if (!isFinite(Pa)) return;
if (Oa === "alturaNaoConectada" && !(Pa >= 0.1 && Pa <= 60)) return;
if ((Oa === "deslocBase" || Oa === "deslocSuperior") && Math.abs(Pa) > 200) return;
Na[Oa] = o(Pa);
});
return Na;
}
function na(Ka, La) {
Object.keys(La).forEach(function (Ma) {
if (La[Ma] === null && Ma !== "restricaoSuperior" && Ma !== "nivelBase") delete Ka[Ma];
else Ka[Ma] = La[Ma];
});
if (La.nivelBase !== undefined) { if (La.nivelBase == null) { delete Ka.nivelBase; delete Ka.nivelId; } else Ka.nivelId = La.nivelBase; }
Ka.v = 2;
}
var oa = [
{ v: 0, id: "eixo", nome: "Linha central da parede" },
{ v: 1, id: "nucleo", nome: "Linha central do núcleo" },
{ v: 2, id: "acabExt", nome: "Face de acabamento: Externa", antigo: "Face de acabamento: exterior" },
{ v: 3, id: "acabInt", nome: "Face de acabamento: Interna", antigo: "Face de acabamento: interior" },
{ v: 4, id: "nucleoExt", nome: "Face do núcleo: externa", antigo: "Face do núcleo: exterior" },
{ v: 5, id: "nucleoInt", nome: "Face do núcleo: interna", antigo: "Face do núcleo: interior" }
];
function pa(Ka) {
if (Ka == null || Ka === "" || typeof Ka === "boolean") return null;
if (typeof Ka === "number" || /^\d+$/.test(String(Ka))) { var La = Number(Ka); return La >= 0 && La <= 5 && La === Math.floor(La) ? La : null; }
var Ma = String(Ka);
for (var Na = 0; Na < oa.length; Na++) if (oa[Na].id === Ma || oa[Na].nome === Ma || (oa[Na].antigo && oa[Na].antigo === Ma)) return oa[Na].v;
return null;
}
function qa(Ka) {
var La = b(Ka.espessura, 0), Ma = Ka.tipoParede, Na = 0, Oa = 0, Pa = false;
q(Ma && Ma.camadas).forEach(function (Qa) { Pa = true; if (Qa.face === "fora") Na += b(Qa.e, 0); else if (Qa.face === "dentro") Oa += b(Qa.e, 0); });
if (!Pa || Na + Oa > La) return { fora: 0, nucleo: La, dentro: 0, t: La };
return { fora: Na, nucleo: La - Na - Oa, dentro: Oa, t: La };
}
function ra(Ka, La) {
var Ma = qa(Ka), Na = Ma.t / 2, Oa = 0;
if (La === 1) Oa = -Na + Ma.fora + Ma.nucleo / 2;
else if (La === 2) Oa = -Na;
else if (La === 3) Oa = Na;
else if (La === 4) Oa = -Na + Ma.fora;
else if (La === 5) Oa = Na - Ma.dentro;
return Ka.inverterFaces ? -Oa : Oa;
}
var sa = { eixo: "nucleoInt", nucleo: "nucleoInt", nucleoInt: "nucleoExt", nucleoExt: "nucleo", acabInt: "nucleo", acabExt: "nucleo" };
var ta = { eixo: "pelo meio da parede", nucleo: "pelo meio do núcleo", nucleoInt: "pela face interna do núcleo", nucleoExt: "pela face externa do núcleo",
acabInt: "pela face de acabamento interna", acabExt: "pela face de acabamento externa" };
function ua(Ka) { var La = pa(Ka); return sa[oa[La == null ? 0 : La].id]; }
function va(Ka) { var La = pa(Ka); return ta[oa[La == null ? 0 : La].id]; }
function wa(Ka, La) {
if (Ka.arco && d()) { d().deslocarPorLinha(Ka, La); return; }
var Ma = b(Ka.rotY, 0);
Ka.cx = o(b(Ka.cx, 0) - La * Math.sin(Ma)); Ka.cz = o(b(Ka.cz, 0) - La * Math.cos(Ma));
}
var xa = { "Nenhum": null, "Exterior": "fora", "Interior": "dentro" };
var ya = { "Não virar": null, "Exterior": "fora", "Interior": "dentro", "Ambos": "ambos" };
function za(Ka, La) {
if (Ka == null || Ka === "") return null;
var Ma = String(Ka);
if (Object.prototype.hasOwnProperty.call(La, Ma)) return La[Ma];
if (Ma === "fora" || Ma === "dentro" || (Ma === "ambos" && La === ya)) return Ma;
if (Ma === "nenhum" || Ma === "nao") return null;
return undefined;
}
function Aa(Ka, La) { for (var Ma in La) if (La.hasOwnProperty(Ma) && La[Ma] === (Ka || null)) return Ma; return null; }
var Ba = { pilar: 4, viga: 3, laje: 2, parede: 1 };
var Ca = ["c1Altura", "c1Desloc", "c2Altura", "c2Desloc", "cProlonga"];
function Da(Ka, La) {
var Ma = Ka.length, Na = [];
function Oa(Xa, Ya) { var Za = Ya.x - Xa.x, _a = Ya.z - Xa.z, $a = Math.sqrt(Za * Za + _a * _a); return $a > 1e-9 ? [-_a / $a, Za / $a] : null; }
for (var Pa = 0; Pa < Ma; Pa++) {
var Qa = Pa > 0 ? Oa(Ka[Pa - 1], Ka[Pa]) : null, Ra = Pa < Ma - 1 ? Oa(Ka[Pa], Ka[Pa + 1]) : null, Sa;
if (Qa && Ra) {
var Ta = Qa[0] + Ra[0], Ua = Qa[1] + Ra[1], Va = Math.sqrt(Ta * Ta + Ua * Ua), Wa = Va > 1e-9 ? (Ta / Va) * Qa[0] + (Ua / Va) * Qa[1] : 1;
Sa = Va > 1e-9 && Wa > 0.2 ? [Ta / Va / Wa, Ua / Va / Wa] : Qa;
} else Sa = Qa || Ra || [0, 0];
Na.push({ x: o(Ka[Pa].x - La * Sa[0]), y: Ka[Pa].y, z: o(Ka[Pa].z - La * Sa[1]) });
}
return Na;
}
function Ea(Ka, La, Ma) {
var Na = {}; Object.keys(Ma).forEach(function (Qa) { Na[Qa] = Ma[Qa]; }); Na._p9cam = true;
var Oa = Ka.guarda(La, Na); if (!Oa) return null;
var Pa = Ka.guarda(Da(Oa.guarda.pts, b(Ma.deslocCaminho, 0)), Na); if (!Pa) return null;
Pa.guarda.pts = Oa.guarda.pts;
Pa.guarda.par.deslocCaminho = o(b(Ma.deslocCaminho, 0));
return Pa;
}
function Fa(Ka, La) {
function Ma(Na, Oa) { var Pa = Na.x - Oa.x, Qa = Na.z - Oa.z, Ra = Math.sqrt(Pa * Pa + Qa * Qa) || 1; return { x: o(Na.x + Pa / Ra * La), y: Na.y, z: o(Na.z + Qa / Ra * La) }; }
return [Ma(Ka[0], Ka[1])].concat(Ka, [Ma(Ka[Ka.length - 1], Ka[Ka.length - 2])]);
}
function Ga(Ka, La) {
if (!Ka || !La) return Ka;
var Ma = Ka.guarda.par, Na = [], Oa = 0, Pa = Ka._exato || null;
Ca.forEach(function (Qa) { var Ra = Number(La[Qa]); if (La[Qa] != null && La[Qa] !== "" && isFinite(Ra) && Math.abs(Ra) <= 3) Ma[Qa] = o(Ra); });
[1, 2].forEach(function (Qa) {
var Ra = b(Ma["c" + Qa + "Altura"], 0); if (!(Ra >= 0.3 && Ra <= 2)) return;
var Sa = Da(Ka.guarda.pts, b(Ma["c" + Qa + "Desloc"], 0));
if (b(Ma.cProlonga, 0) > 0.01 && Sa.length > 1) Sa = Fa(Sa, b(Ma.cProlonga, 0));
for (var Ta = 0; Ta + 1 < Sa.length; Ta++) {
var Ua = Sa[Ta], Va = Sa[Ta + 1], Wa = Math.sqrt((Va.x - Ua.x) * (Va.x - Ua.x) + (Va.y - Ua.y) * (Va.y - Ua.y) + (Va.z - Ua.z) * (Va.z - Ua.z));
Na.push({ n: Qa, a: { x: Ua.x, y: o(Ua.y + Ra), z: Ua.z }, b: { x: Va.x, y: o(Va.y + Ra), z: Va.z } }); Oa += Wa;
}
});
if (!Na.length) return Ka;
Ka.guarda.corrimaos = Na;
Ka.medidas.comprimentoCorrimao = n(Oa);
if (Pa && Pa.medidas) Pa.medidas.comprimentoCorrimao = Oa;
return Ka;
}
var Ha = 0.0127;
function Ia(Ka, La) {
if (!Ka || !La) return Ka; var Ma = Ka.guarda.par, Na = Ka._exato, Oa = 0, Pa, Qa;
if (b(La.guia, 0) > 0) { Ma.guia = o(La.guia); Ka.guarda.guias = []; for (Pa = 0; Pa + 1 < Ka.guarda.pts.length; Pa++) { var Ra = Ka.guarda.pts[Pa], Sa = Ka.guarda.pts[Pa + 1]; if (Math.abs(Sa.x - Ra.x) + Math.abs(Sa.z - Ra.z) > 0.02) Ka.guarda.guias.push({ a: { x: Ra.x, y: o(Ra.y + Ma.guia / 2), z: Ra.z }, b: { x: Sa.x, y: o(Sa.y + Ma.guia / 2), z: Sa.z } }); } }
if (La.soCorrimao) {
Ma.soCorrimao = true; Ma.lado = b(La.lado, 1) < 0 ? -1 : 1; Ka.guarda.montantes = []; Ka.guarda.corrimao = []; var Ta = [];
q(Ka.guarda.corrimaos).forEach(function (mb) {
var nb = mb.b.x - mb.a.x, ob = mb.b.z - mb.a.z, pb = Math.sqrt(nb * nb + ob * ob), qb = Math.max(1, Math.round(pb / 1.0)); if (pb < 0.2) return;
for (Qa = 0; Qa < qb; Qa++) { var rb = (Qa + 0.5) / qb, sb = mb.a.x + nb * rb, tb = mb.a.z + ob * rb, ub = mb.a.y + (mb.b.y - mb.a.y) * rb, vb = 0.10 * Ma.lado; Ta.push({ a: { x: o(sb), y: o(ub), z: o(tb) }, b: { x: o(sb - ob / pb * vb), y: o(ub - 0.05), z: o(tb + nb / pb * vb) } }); }
});
Ka.guarda.suportes = Ta; Ka.area = 0; Ka.medidas.area = 0; Ka.medidas.montantes = 0; Ka.medidas.comprimentoMontantes = 0; if (Na) { Na.area = 0; if (Na.medidas) { Na.medidas.area = 0; Na.medidas.comprimentoMontantes = 0; } }
return Ka;
}
var Ua = b(La.balaustre, 0); if (!(Ua >= 0.05 && Ua <= 0.2)) return Ka;
Ma.balaustre = o(Ua); var Va = [], Wa = [], Xa = Ma.altura, Ya = Ka.guarda.pts, Za = Ka.guarda.montantes, _a = Ma.secMontante;
for (Pa = 0; Pa + 1 < Ya.length; Pa++) {
var $a = Ya[Pa], ab = Ya[Pa + 1], bb = ab.x - $a.x, cb = ab.z - $a.z, db = Math.sqrt(bb * bb + cb * cb); if (db < 0.02) continue;
Wa.push({ a: { x: $a.x, y: o($a.y + 0.10), z: $a.z }, b: { x: ab.x, y: o(ab.y + 0.10), z: ab.z } });
var eb = Math.max(1, Math.ceil(Math.sqrt(bb * bb + cb * cb + (ab.y - $a.y) * (ab.y - $a.y)) / Ma.espac - 1e-9)), fb = db / eb, gb = fb - _a, hb = Math.max(0, Math.ceil((gb - Ua) / (Ua + Ha) - 1e-9)), ib = (gb - hb * Ha) / (hb + 1);
for (var jb = 0; jb < eb; jb++) for (Qa = 1; Qa <= hb; Qa++) { var kb = (jb * fb + _a / 2 + Qa * ib + (Qa - 0.5) * Ha) / db; Va.push({ x: o($a.x + bb * kb), y: o($a.y + (ab.y - $a.y) * kb + 0.10), z: o($a.z + cb * kb) }); }
}
var lb = []; if (q(Ka.guarda.corrimaos).length) Za.forEach(function (mb) {
var nb = {}; Ka.guarda.corrimaos.forEach(function (ob) {
var pb = ob.b.x - ob.a.x, qb = ob.b.z - ob.a.z, rb = pb * pb + qb * qb; if (rb < 0.0025) return; var sb = ((mb.x - ob.a.x) * pb + (mb.z - ob.a.z) * qb) / rb; if (sb < -0.02 || sb > 1.02) return;
var tb = ob.a.x + pb * sb, ub = ob.a.z + qb * sb, vb = ob.a.y + (ob.b.y - ob.a.y) * sb, wb = Math.sqrt((tb - mb.x) * (tb - mb.x) + (ub - mb.z) * (ub - mb.z)); if (wb < 0.03 || wb > 0.12 || vb < mb.y || vb > mb.y + Xa || nb[ob.n]) return;
nb[ob.n] = 1; lb.push({ a: { x: o(tb), y: o(vb - 0.015), z: o(ub) }, b: { x: mb.x, y: o(vb - 0.05), z: mb.z } });
});
});
if (lb.length) Ka.guarda.suportes = lb;
Ka.guarda.balaustres = Va; Ka.guarda.travessas = Wa; Oa = Va.length * (Xa - 0.10); Ka.medidas.balaustres = Va.length; Ka.medidas.comprimentoBalaustres = n(Oa); if (Na && Na.medidas) Na.medidas.comprimentoBalaustres = Oa;
return Ka;
}
var Ja = {
TIPOS_LAJE: S, PERFIS: Z, MATERIAIS: _, TIPOS_ESCADA: T, GUARDA_ESCADA: U,
REGRAS_ESCADA: V, regraEscada: W, FORMAS_ESCADA: X,
RESTR_TIPO: ga, CAMPOS_RESTR: ha, ROTULOS_RESTR: ia, mapaNiveis: ja,
LINHAS_LOC: oa, VIRAR_EXT: xa, VIRAR_INS: ya, PRIORIDADE_UNIAO: Ba,
linhaLocDe: pa, wLinhaLoc: ra, ladosParede: qa, rotuloVirar: Aa,
proximaLinhaLoc: ua, linhaLocCurto: va,
intersecao: Q, momentos: R, triangular: P,
RECUO_JUNTA_ACO: 0.0127,
areaSinal: v, perimetro: w, dentro: y, centroide: x, poligonoSimples: D,
frameDe: F, aMundo: G, aLocal: H, secao: ca, rotuloPerfil: fa,
eixo: function (Ka, La, Ma) {
var Na = s(Ka), Oa = s(La);
if (!m(Na[0]) || !m(Na[1]) || !m(Oa[0]) || !m(Oa[1])) return null;
var Pa = Math.sqrt((Oa[0] - Na[0]) * (Oa[0] - Na[0]) + (Oa[1] - Na[1]) * (Oa[1] - Na[1]));
if (!(Pa >= 0.3)) return null;
return { x0: o(Na[0]), z0: o(Na[1]), x1: o(Oa[0]), z1: o(Oa[1]), nome: String(Ma == null ? "" : Ma).trim().slice(0, 12) || "?" };
},
proximoNomeEixo: function (Ka, La, Ma) {
var Na = s(La), Oa = s(Ma), Pa = Math.abs(Oa[1] - Na[1]) > Math.abs(Oa[0] - Na[0]);
var Qa = {}; q(Ka).forEach(function (Ua) { Qa[String(Ua && Ua.nome).toUpperCase()] = 1; });
if (Pa) { for (var Ra = 1; Ra < 1000; Ra++) if (!Qa[String(Ra)]) return String(Ra); return "?"; }
for (var Sa = 0; Sa < 702; Sa++) {
var Ta = Sa < 26 ? String.fromCharCode(65 + Sa) : String.fromCharCode(64 + Math.floor(Sa / 26)) + String.fromCharCode(65 + (Sa % 26));
if (Ta === "I" || Ta === "O") continue;
if (!Qa[Ta]) return Ta;
}
return "?";
},
tipoParede: function (Ka) {
if (!Ka || !Ka.ok) return null;
if (Ka.fech && f()) return f().foto(Ka.fech, Ka.id, Ka.rotulo);
var La = [];
function Ma(Pa, Qa) { if (Qa.hach) Pa.hach = Qa.hach; if (Qa.mat3d) Pa.mat3d = Qa.mat3d; if (Qa.pesoM2 != null && isFinite(Number(Qa.pesoM2))) Pa.pesoM2 = Number(Qa.pesoM2); if (Qa.pag) Pa.pag = r(Qa.pag); return Pa; }
q(Ka.fora).slice().reverse().forEach(function (Pa) { La.push(Ma({ id: Pa.id, rotulo: Pa.rotulo, face: "fora", e: o(b(Pa.espessura, 0) / 1000), material: Pa.material || "", servico: Pa.servico || "" }, Pa)); });
La.push(Ma({ id: (Ka.nucleo && Ka.nucleo.id) || "nucleo", rotulo: (Ka.nucleo && Ka.nucleo.rotulo) || "Núcleo", face: "nucleo", e: o(b(Ka.espessuraNucleo, 0) / 1000), material: (Ka.nucleo && Ka.nucleo.tipo) || "", servico: (Ka.nucleo && Ka.nucleo.tipo === "woodframe") ? "Quadro de madeira" : (Ka.nucleo && Ka.nucleo.tipo === "seco" ? "Quadro de perfis de aço" : "Alvenaria") }, Ka.nucleo || {}));
q(Ka.dentro).forEach(function (Pa) { La.push(Ma({ id: Pa.id, rotulo: Pa.rotulo, face: "dentro", e: o(b(Pa.espessura, 0) / 1000), material: Pa.material || "", servico: Pa.servico || "" }, Pa)); });
var Na = La.reduce(function (Pa, Qa) { return Pa + Qa.e; }, 0);
var Oa = { id: String(Ka.id || "custom"), rotulo: String(Ka.rotulo || "Parede"), espessura: o(Na), camadas: La };
if (Ka.wf && typeof Ka.wf === "object") Oa.wf = r(Ka.wf);
if (Ka.funcao) Oa.funcao = String(Ka.funcao);
if (Ka.seco && typeof Ka.seco === "object") Oa.seco = r(Ka.seco);
if (Ka.alv && typeof Ka.alv === "object") Oa.alv = r(Ka.alv);
return Oa;
},
marcarParede: function (Ka, La) {
if (!Ka) return Ka;
La = La || {};
Ka.b2 = 1; Ka.unir = La.unir !== false; Ka.anexarTopo = !!La.anexarTopo;
if (La.juntaCanto === "esquadria") Ka.juntaCanto = "esquadria";
if (La.nivelId != null) Ka.nivelId = String(La.nivelId);
if (La.tipoParede && La.tipoParede.espessura > 0) {
Ka.tipoParede = r(La.tipoParede);
Ka.espessura = n(La.tipoParede.espessura);
Ka.volume = n(Ka.comprimento * Ka.altura * Ka.espessura);
}
var Ma = pa(La.linhaLoc);
if (Ma) { Ka.linhaLoc = Ma; wa(Ka, ra(Ka, Ma)); }
if (La.restricoes) this.restringir(Ka, La.restricoes, La.niveis);
if (Ka.arco && d()) { var Na = d().brutos(Ka); if (Na) { Ka.area = n(Na.area); Ka.volume = n(Na.volume); } }
return Ka;
},
validarPoligono: function (Ka) {
var La = C(Ka);
if (La.some(function (Ma) { return !m(Ma[0]) || !m(Ma[1]); })) return { ok: false, motivo: "Há ponto inválido no contorno." };
if (La.length < 3) return { ok: false, motivo: "O contorno precisa de pelo menos 3 pontos." };
if (!D(La)) return { ok: false, motivo: "O contorno cruza a si mesmo." };
if (Math.abs(v(La)) < 0.01) return { ok: false, motivo: "O contorno não fecha área (pontos alinhados ou muito próximos)." };
return { ok: true, pts: La };
},
validarFuro: function (Ka, La, Ma) {
var Na = this.validarPoligono(La); if (!Na.ok) return Na;
var Oa = C(Ka), Pa = Na.pts;
if (!Pa.every(function (Ra) { return y(Ra, Oa) && !Oa.some(function (Sa, Ta) { return z(Ra, Sa, Oa[(Ta + 1) % Oa.length]) < 1e-6; }); })) return { ok: false, motivo: "O furo tem de ficar inteiro dentro da laje." };
if (E(Pa, Oa)) return { ok: false, motivo: "O furo cruza a borda da laje." };
var Qa = q(Ma).some(function (Ra) {
var Sa = C(Ra && Ra.pts ? Ra.pts : Ra);
return E(Pa, Sa) || Pa.some(function (Ta) { return y(Ta, Sa); }) || Sa.some(function (Ta) { return y(Ta, Pa); });
});
if (Qa) return { ok: false, motivo: "O furo encosta em outro furo da laje." };
return { ok: true, pts: Pa };
},
lajeContorno: function (Ka, La) {
if (d() && d().temArco(Ka)) return d().lajeContorno(this, Ka, La);
La = La || {};
var Ma = this.validarPoligono(Ka); if (!Ma.ok) return null;
var Na = b(La.espessura, 0.12), Oa = b(La.topo, 0);
if (!(Na >= 0.03 && Na <= 1)) return null;
var Pa = { tipo: "laje", ifc: "IFCSLAB", b2: 1, contorno: u(Ma.pts.map(t), Ka), furos: [], altura: n(Na), cy: n(Oa - Na / 2), rotY: 0 };
if (La.tipoLaje) Pa.tipoLaje = { id: String(La.tipoLaje.id || ""), rotulo: String(La.tipoLaje.rotulo || "") };
if (La.nivelId != null) Pa.nivelId = String(La.nivelId);
var Qa = this;
q(La.furos).forEach(function (Ra) { var Sa = Qa.validarFuro(Ma.pts, Ra, Pa.furos); if (Sa.ok) Pa.furos.push({ pts: Sa.pts.map(t) }); });
this.recalcLaje(Pa);
if (La.restricoes) this.restringir(Pa, La.restricoes, La.niveis);
return Pa;
},
recalcLaje: function (Ka) {
if (d() && d().temArco(Ka.contorno)) return d().recalcLaje(this, Ka);
var La = C(Ka.contorno), Ma = this, Na = [], Oa = [];
q(Ka.furos).forEach(function (Ya, Za) {
var _a = Ma.validarFuro(La, Ya && Ya.pts, Na);
if (_a.ok) { var $a = { pts: _a.pts.map(t) }; if (Ya.de != null) $a.de = Ya.de; Na.push($a); } else Oa.push("furo " + (Za + 1) + " ignorado: " + _a.motivo);
});
Ka.furos = Na;
var Pa = Math.abs(v(La)), Qa = 0, Ra = w(La);
Na.forEach(function (Ya) { var Za = C(Ya.pts); Qa += Math.abs(v(Za)); Ra += w(Za); });
var Sa = La.map(function (Ya) { return Ya[0]; }), Ta = La.map(function (Ya) { return Ya[1]; });
var Ua = Math.min.apply(null, Sa), Va = Math.max.apply(null, Sa), Wa = Math.min.apply(null, Ta), Xa = Math.max.apply(null, Ta);
Ka.cx = o((Ua + Va) / 2); Ka.cz = o((Wa + Xa) / 2); Ka.comprimento = o(Math.max(0.01, Va - Ua)); Ka.espessura = o(Math.max(0.01, Xa - Wa)); Ka.rotY = 0;
Ka.area = n(Pa - Qa); Ka.areaFuros = n(Qa); Ka.volume = n((Pa - Qa) * Ka.altura); Ka.perimetro = n(Ra);
p(Ka, { area: Pa - Qa, areaFuros: Qa, volume: (Pa - Qa) * b(Ka.altura, 0), perimetro: Ra });
if (Oa.length) Ka.avisos = Oa; else delete Ka.avisos;
return Ka;
},
pilarPerfil: function (Ka, La) {
La = La || {};
var Ma = s(Ka); if (!m(Ma[0]) || !m(Ma[1])) return null;
var Na = ca(La.perfil); if (!Na.ok) return null;
var Oa = _[La.material] ? La.material : "concreto";
var Pa = b(La.base, 0), Qa = b(La.altura, 2.8);
if (!(Qa > 0.1) || Qa > 30) return null;
var Ra = { tipo: "pilar", ifc: "IFCCOLUMN", b2: 1, cx: o(Ma[0]), cz: o(Ma[1]), cy: n(Pa + Qa / 2), altura: n(Qa), rotY: o(b(La.rotY, 0)),
perfil: r(La.perfil), material: Oa, basePilar: n(Pa) };
if (La.nivelId != null) Ra.nivelId = String(La.nivelId);
this.recalcPeca(Ra);
if (La.restricoes) this.restringir(Ra, La.restricoes, La.niveis);
return Ra;
},
vigaPerfil: function (Ka, La, Ma) {
Ma = Ma || {};
if (Ma.arco && Ma.arco.m) return d() ? d().vigaCurva(this, Ka, La, Ma) : null;
var Na = s(Ka), Oa = s(La), Pa = Oa[0] - Na[0], Qa = Oa[1] - Na[1], Ra = Math.sqrt(Pa * Pa + Qa * Qa);
if (!(Ra > 0.05)) return null;
var Sa = ca(Ma.perfil); if (!Sa.ok) return null;
var Ta = _[Ma.material] ? Ma.material : "concreto", Ua = b(Ma.topo, 2.8);
var Va = { tipo: "viga", ifc: "IFCBEAM", b2: 1, cx: o((Na[0] + Oa[0]) / 2), cz: o((Na[1] + Oa[1]) / 2), comprimento: n(Ra), rotY: o(Math.atan2(-Qa, Pa)),
perfil: r(Ma.perfil), material: Ta, topoViga: n(Ua) };
if (Ma.nivelId != null) Va.nivelId = String(Ma.nivelId);
this.recalcPeca(Va);
if (Ma.restricoes) this.restringir(Va, Ma.restricoes, Ma.niveis);
return Va;
},
recalcPeca: function (Ka) {
var La = ca(Ka.perfil); if (!La.ok) { Ka.avisos = [La.motivo]; return Ka; }
var Ma = _[Ka.material] || _.concreto;
Ka.secaoArea = o(La.area); Ka.perimetroSecao = o(La.perimetro); Ka.perfilRotulo = La.rotulo;
if (Ka.tipo === "pilar") {
var Na = b(Ka.altura, 2.8), Oa = Ka.basePilar != null ? b(Ka.basePilar, 0) : b(Ka.cy, 0) - Na / 2;
Ka.comprimento = o(La.larg); Ka.espessura = o(La.alt); Ka.cy = n(Oa + Na / 2);
Ka.area = o(La.area); Ka.volume = o(La.area * Na); Ka.comprimentoPilar = n(Na);
Ka.areaForma = o(La.perimetro * Na);
p(Ka, { area: La.area, volume: La.area * Na, comprimentoPilar: Na, perimetroSecao: La.perimetro, areaForma: La.perimetro * Na, massa: Ma.rho ? La.area * Na * Ma.rho : null });
} else {
if (Ka.arco && d()) return d().recalcViga(Ka, La, Ma);
var Pa = Math.max(0.01, b(Ka.comprimento, 0) - b(Ka.recuoIni, 0) - b(Ka.recuoFim, 0)), Qa = Ka.topoViga != null ? b(Ka.topoViga, 2.8) : b(Ka.cy, 0) + b(Ka.altura, 0) / 2;
Ka.altura = o(La.alt); Ka.espessura = o(La.larg); Ka.cy = n(Qa - La.alt / 2);
Ka.volume = o(La.area * Pa); Ka.comprimentoViga = n(Pa);
Ka.area = o((Ma.forma && La.forma === "ret" ? (2 * La.alt + La.larg) : La.perimetro) * Pa);
Ka.areaForma = Ka.area;
p(Ka, { volume: La.area * Pa, comprimentoViga: Pa, area: (Ma.forma && La.forma === "ret" ? (2 * La.alt + La.larg) : La.perimetro) * Pa, perimetroSecao: La.perimetro, massa: Ma.rho ? La.area * Pa * Ma.rho : null });
}
var Ra = c(); if (Ra) Ra.posPeca(Ka, La, Ma);
Ka.massa = Ma.rho ? n(Ka.volume * Ma.rho) : null;
delete Ka.avisos;
return Ka;
},
_recuoLe: function (Ka) { return [F(Ka), Ka.perfil, Ka.cy, Ka.altura, Ka.topoViga, Ka.basePilar, Ka.material]; },
_recuosLembrados: function (Ka, La, Ma) {
if (!Ma) return this.recuosViga(Ka, La);
var Na = this, Oa = this._recMem = this._recMem || a.BimRefaz.lembrar(8000);
if (this._recPil !== Ma) { this._recPil = Ma; this._recN = (this._recN || 0) + 1; }
return Oa(this._recN + "|" + JSON.stringify(this._recuoLe(Ka)), function () { return Na.recuosViga(Ka, La); });
},
recuosViga: function (Ka, La) {
var Ma = F(Ka), Na = Ma.L, Oa = [0, 0], Pa = ca(Ka.perfil);
var Qa = Ka.topoViga != null ? b(Ka.topoViga, 0) : b(Ka.cy, 0) + b(Ka.altura, 0) / 2, Ra = Qa - (Pa.ok ? Pa.alt : b(Ka.altura, 0));
[0, 1].forEach(function (Sa) {
var Ta = G(Ma, Sa === 0 ? -Na / 2 : Na / 2, 0), Ua = Sa === 0 ? [Ma.co, -Ma.si] : [-Ma.co, Ma.si];
q(La).forEach(function (Va) {
var Wa = ca(Va.perfil); if (!Wa.ok || Va === Ka) return;
var Xa = b(Va.altura, 0), Ya = Va.basePilar != null ? b(Va.basePilar, 0) : b(Va.cy, 0) - Xa / 2;
if (Math.min(Ya + Xa, Qa) - Math.max(Ya, Ra) < 0.01) return;
var Za = F(Va), _a = H(Za, Ta[0], Ta[1]), $a = [Ua[0] * Za.co - Ua[1] * Za.si, Ua[0] * Za.si + Ua[1] * Za.co];
var ab = Wa.larg / 2, bb = Wa.alt / 2, cb;
if (Wa.forma === "circ" || Wa.forma === "tubo-circ") {
var db = _a[0] * _a[0] + _a[1] * _a[1] - ab * ab; if (db > 1e-9) return;
var eb = _a[0] * $a[0] + _a[1] * $a[1]; cb = -eb + Math.sqrt(Math.max(0, eb * eb - db));
} else {
if (Math.abs(_a[0]) > ab + 1e-6 || Math.abs(_a[1]) > bb + 1e-6) return;
cb = Infinity;
if (Math.abs($a[0]) > 1e-12) cb = Math.min(cb, (($a[0] > 0 ? ab : -ab) - _a[0]) / $a[0]);
if (Math.abs($a[1]) > 1e-12) cb = Math.min(cb, (($a[1] > 0 ? bb : -bb) - _a[1]) / $a[1]);
}
var fb = cb + (Ka.material === "aco" && Va.material === "aco" ? Ja.RECUO_JUNTA_ACO : 0);
if (isFinite(fb) && fb > Oa[Sa]) Oa[Sa] = fb;
});
});
if (Oa[0] + Oa[1] > Na - 0.05) return [0, 0];
return [o(Oa[0]), o(Oa[1])];
},
tipoEscada: function (Ka) {
return T.filter(function (La) { return La.id === Ka; })[0] || T[0];
},
escadaCalc: function (Ka, La) {
La = La || {};
Ka = b(Ka, 0);
var Ma = this.tipoEscada(La.tipoId);
var Na = b(La.emax, Ma.emax), Oa = b(La.pmin, Ma.pmin), Pa = b(La.piso, Ma.piso), Qa = 0.16;
if (!(Ka >= 0.3) || Ka > 12) return { ok: false, motivo: "Desnível entre 0,30 e 12 m." };
if (!(Na >= 0.12 && Na <= 0.25)) return { ok: false, motivo: "Espelho máximo entre 12 e 25 cm." };
if (!(Oa >= 0.15 && Oa <= 0.6)) return { ok: false, motivo: "Profundidade mínima do piso entre 15 e 60 cm." };
if (Pa != null && !(Pa >= 0.15 && Pa <= 0.6)) return { ok: false, motivo: "Profundidade do piso entre 15 e 60 cm." };
var Ra = b(La.n, 0) >= 2 ? Math.round(b(La.n, 0)) : Math.ceil(Ka / Na - 1e-9);
if (Ra < 2) Ra = 2;
var Sa = Ka / Ra;
var Ta = W(La.regra);
var Ua = n(Math.max(Oa, Pa != null ? Pa : 0));
if (Ta === "blondel") {
Ua = Math.floor((0.64 - 2 * Sa) * 200 + 1e-9) / 200;
if (2 * Sa + Ua < 0.63 - 1e-9) Ua = Math.ceil((0.63 - 2 * Sa) * 200 - 1e-9) / 200;
Ua = n(Ua);
if (!(Ua > 0.15)) return { ok: false, motivo: "Regra de Blondel: com " + Ra + " espelhos o piso ficaria com " + da(Ua) + " cm — aumente o número de degraus." };
}
var Va = 2 * Sa + Ua, Wa = [];
if (Ta === "blondel" && Ua < Oa - 1e-9) Wa.push("Blondel: piso de " + da(Ua) + " cm abaixo da profundidade mínima do tipo (" + da(Oa) + " cm).");
if (Sa > Na + 1e-9) Wa.push("Espelho de " + da(Sa) + " cm passa do máximo de " + da(Na) + " cm do tipo.");
if (Sa < Qa - 1e-9) Wa.push("Espelho de " + da(Sa) + " cm abaixo de " + da(Qa) + " cm (faixa usual 16 a 18 cm).");
if (Ua < 0.28 - 1e-9) Wa.push("Piso de " + da(Ua) + " cm abaixo de 28 cm.");
if (Ta !== "blondel" && (Va < 0.63 - 1e-9 || Va > 0.64 + 1e-9)) Wa.push("Blondel: 2e + p = " + da(Va) + " cm, fora de 63 a 64 cm (conforto, NBR 9050/NBR 9077) — o piso fica o do tipo.");
var Xa = b(La.larguraMin, Ma.larguraMin);
if (La.largura != null && Xa > 0 && b(La.largura, 0) < Xa - 1e-9) Wa.push("Largura do lance " + da(b(La.largura, 0)) + " cm abaixo da mínima do tipo (" + da(Xa) + " cm).");
return { ok: true, n: Ra, e: o(Sa), p: Ua, blondel: n(Va), avisos: Wa, regra: Ta === "blondel" ? "blondel" : "tipo", tipoId: Ma.id, emax: Na, pmin: Oa, piso: Pa, larguraMin: Xa };
},
perfilLance: function (Ka, La, Ma, Na, Oa, Pa) {
if (Oa || Pa) return this.perfilLanceP9(Ka, La, Ma, Na, !!Oa, !!Pa);
var Qa = [[0, 0], [0, La]];
for (var Ra = 1; Ra <= Ka - 1; Ra++) { Qa.push([Ra * Ma, Ra * La]); if (Ra < Ka - 1) Qa.push([Ra * Ma, (Ra + 1) * La]); }
var Sa = Na * Math.sqrt(Ma * Ma + La * La) / Ma, Ta = (Ka - 1) * Ma, Ua = (Ka - 1) * La - Sa, Va = Sa * Ma / La, Wa;
if (Ua > 1e-6 && Va < Ta - 1e-6) { Qa.push([Ta, Ua]); Qa.push([Va, 0]); Wa = Math.sqrt((Ta - Va) * (Ta - Va) + Ua * Ua); }
else { Qa.push([Ta, 0]); Wa = Ta; }
return { pts: Qa, fundo: Wa };
},
perfilLanceP9: function (Ka, La, Ma, Na, Oa, Pa) {
var Qa = Oa ? Ma : 0, Ra = [[Qa, 0], [Qa, La]];
for (var Sa = 1; Sa <= Ka - 1; Sa++) { Ra.push([Qa + Sa * Ma, Sa * La]); if (Sa < Ka - 1 || Pa) Ra.push([Qa + Sa * Ma, (Sa + 1) * La]); }
if (Pa) Ra.push([Qa + Ka * Ma, Ka * La]);
var Ta = Na * Math.sqrt(Ma * Ma + La * La) / Ma, Ua = Ka - 1 + (Pa ? 1 : 0), Va = Ua * Ma, Wa = Ua * La - Ta, Xa = Ta * Ma / La, Ya;
if (Wa > 1e-6 && Xa < Va - 1e-6) { Ra.push([Qa + Va, Wa]); Ra.push([Qa + Xa, 0]); Ya = Math.sqrt((Va - Xa) * (Va - Xa) + Wa * Wa); }
else { Ra.push([Qa + Va, 0]); Ya = Va; }
return { pts: Ra, fundo: Ya };
},
escada: function (Ka) {
Ka = r(Ka || {});
if (!m(Ka.x) || !m(Ka.z) || !m(Ka.ang)) return null;
if (Ka.autoNorma && Y()) { var La = Y().degraus(Ka.desnivel); if (La.ok && (La.n !== Ka.n || Math.abs(La.p - b(Ka.piso, 0)) > 1e-6)) { Ka.n = La.n; Ka.piso = La.p; delete Ka.k1; } }
var Ma = b(Ka.largura, 1.0), Na = b(Ka.espessura, 0.12), Oa = b(Ka.base, 0);
if (!(Ma >= 0.6 && Ma <= 4) || !(Na >= 0.06 && Na <= 0.4)) return null;
var Pa = this.escadaCalc(Ka.desnivel, { n: Ka.n, emax: Ka.emax, pmin: Ka.pmin, piso: Ka.piso, tipoId: Ka.tipoId, larguraMin: Ka.larguraMin, largura: Ma, regra: Ka.regra });
if (!Pa.ok) return null;
var Qa = Pa.n, Ra = Pa.e, Sa = Pa.p, Ta = X[Ka.forma] ? Ka.forma : "reta", Ua = Y();
if (Ta !== "reta" && Ta !== "L" && Ta !== "U") {
var Va = Ua ? Ua.escada(this, Ka, Pa, Ma, Na, Oa, p) : null; if (!Va) return null;
return this.fecharEscada(Va, Ka);
}
var Wa = Qa, Xa = 0, Ya = Ka.giro === "esquerda" ? -1 : 1;
if (Ta !== "reta") {
if (Qa < 4) return null;
Wa = (Ka.k1 >= 2 && Ka.k1 <= Qa - 2) ? Math.round(Ka.k1) : Math.ceil(Qa / 2);
Xa = Qa - Wa;
}
var Za = Ta === "U" ? Math.max(0, Math.min(3, b(Ka.vao, 0))) : 0;
var _a = Ka.comecaEspelho === false, $a = Ka.terminaEspelho === false, ab = _a ? Sa : 0, bb = $a ? Sa : 0;
var cb = [Math.cos(Ka.ang), Math.sin(Ka.ang)], db = [-cb[1], cb[0]];
var eb = this, fb = [], gb = 0, hb = 0, ib = 0, jb = 0, kb = { x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity, y0: Infinity, y1: -Infinity };
function lb(Tb, Ub, Vb) { if (Tb < kb.x0) kb.x0 = Tb; if (Tb > kb.x1) kb.x1 = Tb; if (Vb < kb.z0) kb.z0 = Vb; if (Vb > kb.z1) kb.z1 = Vb; if (Ub < kb.y0) kb.y0 = Ub; if (Ub > kb.y1) kb.y1 = Ub; }
function mb(Tb, Ub, Vb, Wb, Xb, Yb, Zb) {
var _b = eb.perfilLance(Tb, Ra, Sa, Na, Yb, Zb), $b = Math.abs(v(_b.pts)), ac = [-Wb[1], Wb[0]];
var bc = { perfil: _b.pts.map(function (cc) { return { u: o(cc[0]), y: o(cc[1]) }; }), largura: Ma, x: o(Ub), z: o(Vb), ang: o(Math.atan2(Wb[1], Wb[0])), y: o(Xb), k: Tb, area: o($b) };
if (Yb) bc.semIni = true;
if (Zb) bc.semFim = true;
fb.push(bc);
gb += $b * Ma; hb += Tb - 1 + (Yb ? 1 : 0) + (Zb ? 1 : 0); jb += 2 * $b; ib += Ma * _b.fundo;
_b.pts.forEach(function (cc) { [-Ma / 2, Ma / 2].forEach(function (dc) { lb(Ub + cc[0] * Wb[0] + dc * ac[0], Xb + cc[1], Vb + cc[0] * Wb[1] + dc * ac[1]); }); });
}
var nb = null, ob = [b(Ka.x, 0), b(Ka.z, 0)], pb = 0, qb = ab + (Wa - 1) * Sa, rb = Oa + Wa * Ra;
mb(Wa, ob[0], ob[1], cb, Oa, _a, Ta === "reta" && $a);
function sb(Tb) { return Tb.map(function (Ub) { return [ob[0] + Ub[0] * cb[0] + Ub[1] * db[0], ob[1] + Ub[0] * cb[1] + Ub[1] * db[1]]; }); }
if (Ta === "L") {
var tb = sb([[qb, -Ma / 2], [qb + Ma, -Ma / 2], [qb + Ma, Ma / 2], [qb, Ma / 2]]);
nb = { pts: tb.map(t), y0: o(rb - Na), y1: o(rb) };
tb.forEach(function (Tb) { lb(Tb[0], rb - Na, Tb[1]); lb(Tb[0], rb, Tb[1]); });
pb = Ma * Ma; gb += Ma * Ma * Na; ib += Ma * Ma + 3 * Ma * Na;
var ub = [Ya * db[0], Ya * db[1]], vb = [ob[0] + (qb + Ma / 2) * cb[0], ob[1] + (qb + Ma / 2) * cb[1]];
mb(Xa, vb[0] + (Ma / 2) * ub[0], vb[1] + (Ma / 2) * ub[1], ub, rb, false, $a);
} else if (Ta === "U") {
var wb = -Ya * Ma / 2, xb = Ya * (Ma + Za + Ma / 2), yb = Math.min(wb, xb), zb = Math.max(wb, xb), Ab = 2 * Ma + Za;
var Bb = sb([[qb, yb], [qb + Ma, yb], [qb + Ma, zb], [qb, zb]]);
nb = { pts: Bb.map(t), y0: o(rb - Na), y1: o(rb) };
Bb.forEach(function (Tb) { lb(Tb[0], rb - Na, Tb[1]); lb(Tb[0], rb, Tb[1]); });
pb = Ma * Ab; gb += Ma * Ab * Na; ib += Ma * Ab + (Ab + 2 * Ma + Za) * Na;
var Cb = [ob[0] + qb * cb[0] + Ya * (Ma + Za) * db[0], ob[1] + qb * cb[1] + Ya * (Ma + Za) * db[1]];
mb(Xa, Cb[0], Cb[1], [-cb[0], -cb[1]], rb, false, $a);
}
var Db = hb * Sa * Ma + pb, Eb = Qa * Ra * Ma;
var Fb = ab + (Ta === "L" ? (Wa - 1) * Sa + Ma + (Xa - 1) * Sa : (Ta === "U" ? (Wa - 1) * Sa + (2 * Ma + Za) + (Xa - 1) * Sa : (Qa - 1) * Sa)) + bb;
var Gb = 0.05, Hb = Ma / 2 - Gb, Ib = b(Ka.desnivel, 0), Jb = {};
function Kb(Tb, Ub, Vb) { return { x: o(ob[0] + Tb * cb[0] + Ub * db[0]), y: o(Oa + Vb), z: o(ob[1] + Tb * cb[1] + Ub * db[1]) }; }
if (Ta === "reta") {
Jb.direita = [Kb(ab, Hb, Ra), Kb(ab + (Qa - 1) * Sa, Hb, Ib)];
Jb.esquerda = [Kb(ab, -Hb, Ra), Kb(ab + (Qa - 1) * Sa, -Hb, Ib)];
if ($a) { Jb.direita.push(Kb(ab + Qa * Sa, Hb, Ib)); Jb.esquerda.push(Kb(ab + Qa * Sa, -Hb, Ib)); }
} else {
var Lb = fb[1], Mb = [Math.cos(Lb.ang), Math.sin(Lb.ang)], Nb = [-Mb[1], Mb[0]];
var Ob = function (Tb, Ub, Vb) { return { x: o(Lb.x + Tb * Mb[0] + Ub * Nb[0]), y: o(Oa + Vb), z: o(Lb.z + Tb * Mb[1] + Ub * Nb[1]) }; };
if (Ta === "L") {
Jb.externo = [Kb(ab, -Ya * Hb, Ra), Kb(qb, -Ya * Hb, Wa * Ra), Kb(qb + Ma - Gb, -Ya * Hb, Wa * Ra), Ob(0, -Ya * Hb, Wa * Ra + Ra), Ob((Xa - 1) * Sa, -Ya * Hb, Ib)];
Jb.interno = [Kb(ab, Ya * Hb, Ra), Kb(qb, Ya * Hb, Wa * Ra), Ob(0, Ya * Hb, Wa * Ra + Ra), Ob((Xa - 1) * Sa, Ya * Hb, Ib)];
} else {
Jb.externo = [Kb(ab, -Ya * Hb, Ra), Kb(qb, -Ya * Hb, Wa * Ra), Kb(qb + Ma - Gb, -Ya * Hb, Wa * Ra), Kb(qb + Ma - Gb, Ya * (Ma + Za) + Ya * Hb, Wa * Ra), Ob(0, -Ya * Hb, Wa * Ra), Ob(0, -Ya * Hb, Wa * Ra + Ra), Ob((Xa - 1) * Sa, -Ya * Hb, Ib)];
Jb.interno = [Kb(ab, Ya * Hb, Ra), Kb(qb, Ya * Hb, Wa * Ra), Ob(0, Ya * Hb, Wa * Ra + Ra), Ob((Xa - 1) * Sa, Ya * Hb, Ib)];
}
if ($a) { Jb.externo.push(Ob(Xa * Sa, -Ya * Hb, Ib)); Jb.interno.push(Ob(Xa * Sa, Ya * Hb, Ib)); }
}
var Pb = {
tipo: "escada", ifc: "IFCSTAIR", b2: 1,
cx: o((kb.x0 + kb.x1) / 2), cz: o((kb.z0 + kb.z1) / 2), cy: o((kb.y0 + kb.y1) / 2),
comprimento: o(Math.max(0.01, kb.x1 - kb.x0)), espessura: o(Math.max(0.01, kb.z1 - kb.z0)), altura: o(Math.max(0.01, kb.y1 - kb.y0)), rotY: 0,
escada: { par: { x: ob[0], z: ob[1], ang: b(Ka.ang, 0), base: Oa, desnivel: Ib, largura: Ma, forma: Ta, giro: Ya < 0 ? "esquerda" : "direita", k1: Ta !== "reta" ? Wa : null, espessura: Na, emax: Ka.emax != null ? b(Ka.emax, 0.18) : null, n: Ka.n != null ? Ka.n : null,
tipoId: Pa.tipoId, pmin: Ka.pmin != null ? b(Ka.pmin, null) : null, piso: Ka.piso != null ? b(Ka.piso, null) : null, larguraMin: Ka.larguraMin != null ? b(Ka.larguraMin, null) : null,
guarda: U[Ka.guarda] ? Ka.guarda : this.tipoEscada(Pa.tipoId).guarda },
calc: Pa, k: Ta !== "reta" ? [Wa, Xa] : [Qa], lances: fb, patamar: nb, caminhos: Jb },
area: n(Db), volume: o(gb),
medidas: { volume: o(gb), area: n(Db), areaEspelho: n(Eb), areaForma: n(ib + jb + Eb), comprimento: n(Fb), un: 1, espelhos: Qa, pisos: hb }
};
var Qb = Pb.escada.par, Rb = Pb.medidas, Sb = { volume: gb, area: Db, areaEspelho: Eb, areaForma: ib + jb + Eb, comprimento: Fb };
if (Ta === "U") Qb.vao = o(Za);
if (Pa.regra === "blondel") Qb.regra = "blondel";
if (_a) Qb.comecaEspelho = false;
if ($a) Qb.terminaEspelho = false;
["revPiso", "revEspelho"].forEach(function (Tb) { var Ub = b(Ka[Tb], 0); if (Ub > 0 && Ub <= 0.2) Qb[Tb] = o(Ub); });
["matPiso", "matEspelho"].forEach(function (Tb) { if (Ka[Tb] != null && String(Ka[Tb]).trim()) Qb[Tb] = String(Ka[Tb]).trim().slice(0, 80); });
if (Qb.revPiso) { Rb.volRevPiso = o(Db * Qb.revPiso); Sb.volRevPiso = Db * Qb.revPiso; }
if (Qb.revEspelho) { Rb.volRevEspelho = o(Eb * Qb.revEspelho); Sb.volRevEspelho = Eb * Qb.revEspelho; }
p(Pb, { area: Db, volume: gb, medidas: Sb });
["material", "abrirLaje", "modelo", "autoNorma"].forEach(function (Tb) { if (Ka[Tb] != null && Ka[Tb] !== "" && Ka[Tb] !== "concreto") Qb[Tb] = r(Ka[Tb]); });
return this.fecharEscada(Pb, Ka);
},
fecharEscada: function (Ka, La) {
var Ma = Y(), Na = Ka.escada.par;
if (Ma && (Na.material === "aco" || Na.material === "madeira")) Ma.leve(Ka, true);
if (Ma && Na.abrirLaje) {
var Oa = Ma.abertura(Ka);
if (Oa) { Ka.escada.vao = Oa; var Pa = Ma.bordas(Ka, Oa); Object.keys(Pa).forEach(function (Qa) { Ka.escada.caminhos[Qa] = Pa[Qa]; }); }
}
if (La.nivelId != null) Ka.nivelId = String(La.nivelId);
if (La.restricoes) this.restringir(Ka, La.restricoes, La.niveis);
return Ka;
},
guarda: function (Ka, La) {
if (d() && q(Ka).some(function (bb) { return bb && bb.m; })) return d().guarda(this, Ka, La);
La = La || {};
if (b(La.deslocCaminho, 0) && !La._p9cam) return Ea(this, Ka, La);
var Ma = b(La.altura, 1.10), Na = b(La.espac, 1.20), Oa = b(La.secMontante, 0.04), Pa = b(La.secCorrimao, 0.05);
if (!(Ma >= 0.5 && Ma <= 2) || !(Na >= 0.2 && Na <= 3)) return null;
var Qa = [];
q(Ka).forEach(function (bb) {
if (!bb || !m(Number(bb.x)) || !m(Number(bb.y)) || !m(Number(bb.z))) return;
var cb = { x: o(Number(bb.x)), y: o(Number(bb.y)), z: o(Number(bb.z)) }, db = Qa[Qa.length - 1];
if (db && Math.abs(db.x - cb.x) < 0.02 && Math.abs(db.z - cb.z) < 0.02 && Math.abs(db.y - cb.y) < 0.02) return;
Qa.push(cb);
});
if (Qa.length < 2) return null;
var Ra = [], Sa = [], Ta = 0, Ua = { x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity, y0: Infinity, y1: -Infinity };
function Va(bb, cb) { if (bb.x < Ua.x0) Ua.x0 = bb.x; if (bb.x > Ua.x1) Ua.x1 = bb.x; if (bb.z < Ua.z0) Ua.z0 = bb.z; if (bb.z > Ua.z1) Ua.z1 = bb.z; if (cb < Ua.y0) Ua.y0 = cb; if (cb > Ua.y1) Ua.y1 = cb; }
for (var Wa = 0; Wa + 1 < Qa.length; Wa++) {
var Xa = Qa[Wa], Ya = Qa[Wa + 1], Za = Math.sqrt((Ya.x - Xa.x) * (Ya.x - Xa.x) + (Ya.y - Xa.y) * (Ya.y - Xa.y) + (Ya.z - Xa.z) * (Ya.z - Xa.z));
Ta += Za;
var _a = Math.max(1, Math.ceil(Za / Na - 1e-9));
for (var $a = (Wa === 0 ? 0 : 1); $a <= _a; $a++) { var ab = $a / _a; Ra.push({ x: o(Xa.x + (Ya.x - Xa.x) * ab), y: o(Xa.y + (Ya.y - Xa.y) * ab), z: o(Xa.z + (Ya.z - Xa.z) * ab) }); }
Sa.push({ a: { x: Xa.x, y: o(Xa.y + Ma), z: Xa.z }, b: { x: Ya.x, y: o(Ya.y + Ma), z: Ya.z } });
Va(Xa, Xa.y); Va(Xa, Xa.y + Ma); Va(Ya, Ya.y); Va(Ya, Ya.y + Ma);
}
return Ia(Ga(p({
tipo: "guarda", ifc: "IFCRAILING", b2: 1,
cx: o((Ua.x0 + Ua.x1) / 2), cz: o((Ua.z0 + Ua.z1) / 2), cy: o((Ua.y0 + Ua.y1) / 2),
comprimento: o(Math.max(Oa, Ua.x1 - Ua.x0)), espessura: o(Math.max(Oa, Ua.z1 - Ua.z0)), altura: o(Math.max(0.01, Ua.y1 - Ua.y0)), rotY: 0,
guarda: { par: { altura: Ma, espac: Na, secMontante: Oa, secCorrimao: Pa }, pts: Qa, montantes: Ra, corrimao: Sa },
area: n(Ta * Ma), volume: 0,
medidas: { comprimento: n(Ta), un: 1, area: n(Ta * Ma), montantes: Ra.length, comprimentoMontantes: n(Ra.length * Ma) }
}, { area: Ta * Ma, medidas: { comprimento: Ta, area: Ta * Ma, comprimentoMontantes: Ra.length * Ma } }), La), La);
},
recalcGuarda: function (Ka) {
var La = Ka.guarda || {}, Ma = La.host, Na = this.guarda(La.pts, La.par || {});
if (!Na) { Ka.avisos = ["guarda-corpo sem caminho válido"]; return Ka; }
Object.keys(Na).forEach(function (Oa) { if (Oa !== "tipo") Ka[Oa] = Na[Oa]; });
p(Ka, Na._exato || null);
if (Ma) Ka.guarda.host = Ma;
return Ka;
},
guardasDaEscada: function (Ka, La, Ma) {
Ma = Ma || {};
var Na = Ka && Ka.escada && Ka.escada.caminhos;
if (!Na || La == null) return [];
var Oa = Ka.escada.par || {}, Pa = U[Ma.guarda] ? Ma.guarda : (U[Oa.guarda] ? Oa.guarda : "dois");
if (Pa === "nenhum") return [];
var Qa = Object.keys(Na), Ra = Pa === "um" ? Qa.slice(0, 1) : Qa, Sa = this, Ta = [];
Ra.forEach(function (Ua) {
var Va = Sa.guarda(Na[Ua], { altura: Ma.altura, espac: Ma.espac });
if (!Va) return;
Va.guarda.host = { id: String(La), lado: Ua, ordem: Qa.indexOf(Ua) };
if (Ka.nivelId != null) Va.nivelId = Ka.nivelId;
Ta.push(Va);
});
return Ta;
},
opsEscada: function (Ka, La, Ma) {
if (!Ka || typeof La !== "function") return null;
var Na = this, Oa = String(La()), Pa = [{ op: "criar", id: Oa, caixa: this.paraOp(Ka) }];
this.guardasDaEscada(Ka, Oa, Ma).forEach(function (Qa) { Pa.push({ op: "criar", id: String(La()), caixa: Na.paraOp(Qa) }); });
return { op: "lote", id: String(La()), origem: "escada", ops: Pa };
},
recalcEscada: function (Ka) {
var La = this.escada(Ka.escada && Ka.escada.par);
if (!La) { Ka.avisos = ["escada com parâmetros inválidos"]; return Ka; }
Object.keys(La).forEach(function (Ma) { Ka[Ma] = La[Ma]; });
p(Ka, La._exato || null);
return Ka;
},
aplicarRestricoes: function (Ka, La) {
var Ma = Ka && ga[Ka.tipo];
if (!Ma || (Ka.tipo === "escada" && !(Ka.escada && Ka.escada.par)) || (Ka.tipo === "cobertura" && !Array.isArray(Ka.planos))) return null;
delete Ka.alturaEfetiva; delete Ka.avisoNivel; delete Ka.v1Migrado;
var Na = Ka.nivelBase != null && Ka.nivelBase !== "" ? String(Ka.nivelBase) : (Ka.nivelId != null && Ka.nivelId !== "" ? String(Ka.nivelId) : null);
La = La || {};
if (Na == null) return null;
if (!Object.prototype.hasOwnProperty.call(La, Na)) {
if (Object.keys(La).length) Ka.avisoNivel = "O nível desta peça não existe mais na obra: ela fica onde estava.";
return null;
}
var Oa = Ka.v !== 2, Pa = ka(Ka), Qa = la(Ka), Ra = null;
Ka.nivelBase = Na; Ka.nivelId = Na;
if (!m(Ka.deslocBase)) Ka.deslocBase = o(Pa - La[Na]);
var Sa = La[Na] + Ka.deslocBase;
if (Ma === "nivel") {
if (Ka.tipo === "laje") Ka.cy = o(Sa - b(Ka.altura, 0) / 2);
else if (Ka.tipo === "viga") {
if (Ka.perfil) { Ka.topoViga = o(Sa); this.recalcPeca(Ka); } else Ka.cy = o(Sa - b(Ka.altura, 0) / 2);
} else {
var Ta = Sa - b(Ka.base, 0);
if (Math.abs(Ta) > 1e-9) {
Ka.base = o(Sa); Ka.cumeeira = o(b(Ka.cumeeira, 0) + Ta);
Ka.planos.forEach(function (Wa) { Wa.cy = o(b(Wa.cy, 0) + Ta); });
}
}
} else {
if (Ka.restricaoSuperior === undefined || Ka.restricaoSuperior === "") Ka.restricaoSuperior = null;
if (!m(Ka.deslocSuperior)) Ka.deslocSuperior = 0;
if (!(m(Ka.alturaNaoConectada) && Ka.alturaNaoConectada >= 0.1)) Ka.alturaNaoConectada = o(Qa);
var Ua = Ka.alturaNaoConectada;
if (Ka.restricaoSuperior != null) {
var Va = String(Ka.restricaoSuperior);
if (Object.prototype.hasOwnProperty.call(La, Va)) Ua = La[Va] + Ka.deslocSuperior - Sa;
else Ra = "O nível superior desta peça não existe mais na obra: vale a altura não conectada.";
}
if (!(Ua >= 0.1 - 1e-9)) {
Ra = "A restrição superior fica abaixo da base (ou a menos de 10 cm dela): vale a altura não conectada.";
Ua = Ka.alturaNaoConectada >= 0.1 ? Ka.alturaNaoConectada : Qa;
}
Ka.alturaEfetiva = o(Ua);
if (Ka.tipo === "parede") {
Ka.cy = o(Sa + Ua / 2); Ka.altura = o(Ua);
Ka.area = n(b(Ka.comprimento, 0) * Ua); Ka.volume = n(b(Ka.comprimento, 0) * Ua * b(Ka.espessura, 0));
p(Ka, { area: b(Ka.comprimento, 0) * Ua, volume: b(Ka.comprimento, 0) * Ua * b(Ka.espessura, 0) });
} else if (Ka.tipo === "pilar") {
Ka.cy = o(Sa + Ua / 2); Ka.altura = o(Ua);
if (Ka.perfil) { Ka.basePilar = o(Sa); this.recalcPeca(Ka); }
else { Ka.volume = n(b(Ka.comprimento, 0) * b(Ka.espessura, 0) * Ua); Ka.comprimentoPilar = n(Ua); p(Ka, { volume: b(Ka.comprimento, 0) * b(Ka.espessura, 0) * Ua, comprimentoPilar: Ua }); }
} else {
Ka.escada.par.base = o(Sa); Ka.escada.par.desnivel = o(Ua);
this.recalcEscada(Ka);
}
}
if (Oa) Ka.v1Migrado = true;
if (Ra) Ka.avisoNivel = Ra;
return { migrado: Oa, aviso: Ra };
},
restringir: function (Ka, La, Ma) {
if (!Ka || !ga[Ka.tipo]) return Ka;
na(Ka, ma(La || {}, Ka.tipo));
this.aplicarRestricoes(Ka, ja(Ma));
return Ka;
},
resolverNiveis: function (Ka, La) {
var Ma = ja(La), Na = this, Oa = { n: 0, migrados: 0, avisos: 0 };
q(Ka && Ka.caixas).concat(q(Ka && Ka.coberturas)).forEach(function (Pa) {
if (!Pa) return;
var Qa = Na.aplicarRestricoes(Pa, Ma);
if (Qa) { Oa.n++; if (Qa.migrado) Oa.migrados++; }
if (Pa.avisoNivel) Oa.avisos++;
});
return Oa;
},
nivelAcima: function (Ka, La) {
var Ma = q(Ka).filter(function (Oa) { return Oa && Oa.id != null && m(Number(Oa.elevacao)); }).slice().sort(function (Oa, Pa) { return Number(Oa.elevacao) - Number(Pa.elevacao); });
for (var Na = 0; Na < Ma.length; Na++) if (String(Ma[Na].id) === String(La)) return Ma[Na + 1] || null;
return null;
},
assinaturaNiveis: function (Ka) {
var La = ja(Ka);
return Object.keys(La).sort().map(function (Ma) { return Ma + "=" + La[Ma]; }).join("|");
},
normRestr: ma,
paraOp: function (Ka) {
var La = r(Ka);
delete La.uniao; delete La.topo; delete La.juntas; delete La.faces; delete La.medidasCamadas; delete La.recuoIni; delete La.recuoFim;
if (La.tipo === "laje" && q(La.furos).some(function (Na) { return Na && Na.de != null; })) La.furos = La.furos.filter(function (Na) { return !(Na && Na.de != null); });
delete La.alturaEfetiva; delete La.avisoNivel; delete La.v1Migrado;
delete La.geoUnioes; delete La.uniaoGeo; delete La.cortesFace; delete La.fixo; delete La.pinturas; delete La.revests; delete La.divFaces; delete La.pinturasCalc; delete La.avisosUniao;
if (La.escada) La.escada = { par: La.escada.par };
if (La.rampa) La.rampa = { par: La.rampa.par };
delete La.marcaLocal; delete La.segueParedes;
if (La.guarda) { var Ma = La.guarda.host; La.guarda = { par: La.guarda.par, pts: La.guarda.pts }; if (Ma) La.guarda.host = Ma; }
return La;
},
CAMPOS_AJUSTE: ["anexarTopo", "anexarTelhado", "unir", "inverterFaces", "juntaCanto", "tipoParede", "wf", "tipoLaje", "perfil", "material", "escada", "guarda", "restricoes", "linhaLoc", "virar", "uniao", "estrut", "rampa", "tipoPiso", "blocosPlanta", "fechamento"],
ajustar: function (Ka, La) {
if (!Ka || !La || typeof La !== "object") return false;
var Ma = false;
if (La.restricoes && ga[Ka.tipo]) {
var Na = ma(La.restricoes, Ka.tipo);
if (Object.keys(Na).length) { na(Ka, Na); Ma = true; }
}
if (La.tipoPiso !== undefined && Ka.tipo === "laje") {
var Oa = String(La.tipoPiso == null ? "" : La.tipoPiso).toLowerCase(), Pa = /^contrapiso/.test(Oa) ? "contrapiso" : /^radier/.test(Oa) ? "radier" : /^laje/.test(Oa) ? "laje" : null;
if (Pa) Ka.tipoPiso = Pa; else delete Ka.tipoPiso;
Ma = true;
}
["anexarTopo", "unir", "inverterFaces"].forEach(function (lb) { if (La[lb] != null && Ka.tipo === "parede") { Ka[lb] = !!La[lb]; Ma = true; } });
if (La.anexarTelhado !== undefined && Ka.tipo === "parede") {
if (La.anexarTelhado === "sim" || La.anexarTelhado === "nao") Ka.anexarTelhado = La.anexarTelhado; else delete Ka.anexarTelhado;
Ma = true;
}
if (La.blocosPlanta !== undefined && Ka.tipo === "parede") {
if (La.blocosPlanta === "sim" || La.blocosPlanta === "nao") Ka.blocosPlanta = La.blocosPlanta; else delete Ka.blocosPlanta;
Ma = true;
}
if (La.juntaCanto != null && Ka.tipo === "parede") {
if (La.juntaCanto === "esquadria") Ka.juntaCanto = "esquadria"; else delete Ka.juntaCanto;
Ma = true;
}
if (La.wf && typeof La.wf === "object" && Ka.tipo === "parede" && Ka.tipoParede && Ka.tipoParede.wf) {
var Qa = r(Ka.tipoParede), Ra = Qa.wf || {}, Sa = La.wf;
if (b(Sa.espac, 0) >= 150 && b(Sa.espac, 0) <= 1000) Ra.espac = Math.round(b(Sa.espac, 0));
if (Sa.canto === "3montantes" || Sa.canto === "bloco") Ra.canto = Sa.canto;
if (b(Sa.espOsbBorda, 0) >= 30 && b(Sa.espOsbBorda, 0) <= 300) Ra.espOsbBorda = Math.round(b(Sa.espOsbBorda, 0));
if (b(Sa.osbE, 0) >= 6 && b(Sa.osbE, 0) <= 25) {
Ra.osbE = b(Sa.osbE, 0);
Qa.camadas.forEach(function (lb) { if (lb.id === "osb") { lb.e = o(Ra.osbE / 1000); lb.rotulo = "OSB " + String(Ra.osbE).replace(".", ",") + " mm"; } });
Qa.espessura = o(Qa.camadas.reduce(function (lb, mb) { return lb + b(mb.e, 0); }, 0));
}
Qa.wf = Ra;
var Ta = {}; Object.keys(La).forEach(function (lb) { if (lb !== "wf") Ta[lb] = La[lb]; });
Ta.tipoParede = Qa; La = Ta; Ma = true;
}
if (La.fechamento && La.fechamento.voltar && Ka.tipo === "parede" && Ka.tipoParede && Ka.tipoParede.fech) {
var Ua = Ka.paredeAntes || {};
if (Ua.tipoParede) { var Va = {}; Object.keys(La).forEach(function (lb) { if (lb !== "fechamento") Va[lb] = La[lb]; }); Va.tipoParede = Ua.tipoParede; La = Va; }
else {
var Wa = pa(Ka.linhaLoc), Xa = Wa ? ra(Ka, Wa) : 0;
Ka.fechAntes = r(Ka.tipoParede); delete Ka.tipoParede; Ka.espessura = n(b(Ua.espessura, 0) > 0 ? Ua.espessura : 0.15); k(Ka); Ma = true;
if (Wa) wa(Ka, ra(Ka, Wa) - Xa);
}
}
if (La.tipoParede && Ka.tipo === "parede" && b(La.tipoParede.espessura, 0) > 0) {
var Ya = !!(Ka.tipoParede && Ka.tipoParede.fech), Za = !!La.tipoParede.fech;
if (Za && !Ya) { Ka.paredeAntes = { espessura: Ka.espessura }; if (Ka.tipoParede) Ka.paredeAntes.tipoParede = r(Ka.tipoParede); j(Ka); }
else if (Ya && !Za) { Ka.fechAntes = r(Ka.tipoParede); k(Ka); }
if (Za) l(Ka, La.tipoParede.fech);
var _a = pa(Ka.linhaLoc), $a = _a ? ra(Ka, _a) : 0;
Ka.tipoParede = r(La.tipoParede); Ka.espessura = n(La.tipoParede.espessura); Ma = true;
if (_a) wa(Ka, ra(Ka, _a) - $a);
}
if (La.linhaLoc !== undefined && Ka.tipo === "parede") {
var ab = La.linhaLoc === null || La.linhaLoc === "" ? 0 : pa(La.linhaLoc);
if (ab != null) { if (ab) Ka.linhaLoc = ab; else delete Ka.linhaLoc; Ma = true; }
}
if (La.virar && typeof La.virar === "object" && Ka.tipo === "parede") {
var bb = Ka.virar ? r(Ka.virar) : {}, cb = za(La.virar.ext, xa), db = za(La.virar.ins, ya);
if (La.virar.ext !== undefined && cb !== undefined) { if (cb) bb.ext = cb; else delete bb.ext; Ma = true; }
if (La.virar.ins !== undefined && db !== undefined) { if (db) bb.ins = db; else delete bb.ins; Ma = true; }
if (Object.keys(bb).length) Ka.virar = bb; else delete Ka.virar;
}
if (La.uniao && typeof La.uniao === "object" && Ka.tipo === "parede" && La.uniao.com != null && String(La.uniao.com) !== String(Ka.id)) {
var eb = Ka.unioes ? r(Ka.unioes) : {}, fb = String(La.uniao.com), gb = eb[fb] || {};
if (La.uniao.modo !== undefined) { if (La.uniao.modo === "topo" || La.uniao.modo === "esquadria" || La.uniao.modo === "quadrado") gb.modo = La.uniao.modo; else if (La.uniao.modo === null) delete gb.modo; }
if (La.uniao.inverter !== undefined) { if (La.uniao.inverter) gb.inverter = true; else delete gb.inverter; }
if (Object.keys(gb).length) eb[fb] = gb; else delete eb[fb];
if (Object.keys(eb).length) Ka.unioes = eb; else delete Ka.unioes;
Ma = true;
}
if (La.tipoLaje && Ka.tipo === "laje" && b(La.tipoLaje.espessura, 0) >= 0.03) {
var hb = b(Ka.cy, 0) + b(Ka.altura, 0) / 2, ib = n(b(La.tipoLaje.espessura, 0));
Ka.tipoLaje = { id: String(La.tipoLaje.id || ""), rotulo: String(La.tipoLaje.rotulo || "") };
Ka.altura = ib; Ka.cy = n(hb - ib / 2); Ma = true;
}
if (La.contorno && Ka.tipo === "laje" && q(Ka.contorno).length && !(d() && d().temArco(Ka.contorno))) {
var jb = this.validarPoligono(La.contorno);
if (jb.ok) { Ka.contorno = u(jb.pts.map(t), La.contorno); this.recalcLaje(Ka); Ma = true; }
}
if (La.perfil && (Ka.tipo === "pilar" || Ka.tipo === "viga") && ca(La.perfil).ok) { Ka.perfil = r(La.perfil); Ma = true; }
if (La.material && (Ka.tipo === "pilar" || Ka.tipo === "viga") && _[La.material]) { Ka.material = La.material; Ma = true; }
if (La.escada && Ka.tipo === "escada" && Ka.escada && Ka.escada.par) {
Object.keys(La.escada).forEach(function (lb) { if (lb !== "x" && lb !== "z") Ka.escada.par[lb] = La.escada[lb]; }); Ma = true;
}
if (La.guarda && Ka.tipo === "guarda" && Ka.guarda && Ka.guarda.par) {
["altura", "espac"].forEach(function (lb) { if (m(Number(La.guarda[lb]))) Ka.guarda.par[lb] = Number(La.guarda[lb]); }); Ma = true;
Ca.concat(["deslocCaminho"]).forEach(function (lb) {
if (La.guarda[lb] === undefined) return;
if (La.guarda[lb] === null || La.guarda[lb] === "") delete Ka.guarda.par[lb];
else if (m(Number(La.guarda[lb]))) Ka.guarda.par[lb] = Number(La.guarda[lb]);
});
}
var kb = c();
if (kb && La.estrut && (Ka.tipo === "viga" || Ka.tipo === "pilar")) Ma = kb.ajustar(Ka, La.estrut) || Ma;
if (kb && La.rampa && Ka.tipo === "rampa") Ma = kb.ajustarRampa(Ka, La.rampa) || Ma;
return Ma;
},
transladar: function (Ka, La, Ma) {
if (!Ka || !(m(La) && m(Ma))) return Ka;
if (Ka.arco && Ka.arco.m) { Ka.arco.m.x = o(b(Ka.arco.m.x, 0) + La); Ka.arco.m.z = o(b(Ka.arco.m.z, 0) + Ma); }
q(Ka.contorno).forEach(function (Na) { Na.x = o(Na.x + La); Na.z = o(Na.z + Ma); });
if (La || Ma) q(Ka.contorno).forEach(function (Na) { if (Na) { delete Na.pr; delete Na.pf; delete Na.po; } });
q(Ka.contorno).forEach(function (Na) { if (Na.m) { Na.m.x = o(b(Na.m.x, 0) + La); Na.m.z = o(b(Na.m.z, 0) + Ma); } });
q(Ka.furos).forEach(function (Na) { q(Na && Na.pts).forEach(function (Oa) { Oa.x = o(Oa.x + La); Oa.z = o(Oa.z + Ma); }); });
if (Ka.escada && Ka.escada.par) { Ka.escada.par.x = o(b(Ka.escada.par.x, 0) + La); Ka.escada.par.z = o(b(Ka.escada.par.z, 0) + Ma); }
if (Ka.guarda) q(Ka.guarda.pts).forEach(function (Na) { Na.x = o(Na.x + La); Na.z = o(Na.z + Ma); });
if (Ka.guarda) q(Ka.guarda.pts).forEach(function (Na) { if (Na.m) { Na.m.x = o(b(Na.m.x, 0) + La); Na.m.z = o(b(Na.m.z, 0) + Ma); } });
if (Ka.rampa && Ka.rampa.par) { Ka.rampa.par.x = o(b(Ka.rampa.par.x, 0) + La); Ka.rampa.par.z = o(b(Ka.rampa.par.z, 0) + Ma); }
return Ka;
},
juntas: function (Ka, La) {
if (!(La && La._semCurva) && d() && q(Ka).some(function (Zb) { return Zb && Zb.arco; })) return d().juntas(this, Ka, La);
var Ma = 0.03, Na = [], Oa = {}, Pa = (La && La.juntaCanto) === "esquadria" ? "esquadria" : "topo";
q(Ka).forEach(function (Zb) {
var _b = F(Zb);
if (!(_b.L > 0.01 && _b.t > 0)) return;
Na.push({ c: Zb, f: _b, d: [_b.co, -_b.si], E: [G(_b, -_b.L / 2, 0), G(_b, _b.L / 2, 0)], usado: [false, false] });
Oa[Zb.id] = { ini: null, fim: null, faceIni: null, faceFim: null, cruz: [], abut: [], juntas: [] };
});
function Qa(Zb, _b) { return Math.min(Zb.f.y1, _b.f.y1) - Math.max(Zb.f.y0, _b.f.y0) > 0.05; }
function Ra(Zb) { return [-Zb[1], Zb[0]]; }
function Sa(Zb, _b, $b) { if (_b === 0) Oa[Zb.c.id].ini = $b; else Oa[Zb.c.id].fim = $b; }
function Ta(Zb, _b, $b) { if (_b === 0) Oa[Zb.c.id].faceIni = $b; else Oa[Zb.c.id].faceFim = $b; }
var Ua = false;
function Va(Zb, _b, $b, ac, bc) {
var cc = Ra(ac); if (cc[0] * bc[0] + cc[1] * bc[1] < 0) cc = [-cc[0], -cc[1]];
var dc = (Ua || Zb.c.linhaLoc || _b.c.linhaLoc) ? G(_b.f, 0, 0) : $b, ec = [dc[0] + cc[0] * _b.f.t / 2, dc[1] + cc[1] * _b.f.t / 2];
return I(Zb.f, ec, [ec[0] + ac[0], ec[1] + ac[1]]);
}
function Wa(Zb, _b) {
var $b = Ja.uniaoPar(Zb.c, _b.c), ac = g(Zb.c), bc = g(_b.c);
if (ac !== bc) { $b = { modo: "topo", inverter: ac }; }
return $b;
}
function Xa(Zb, _b) { return Ja.geoUniao(Zb.c, _b.c).unida === false; }
function Ya(Zb, _b) { var $b = _b === 0 ? -Zb.f.L / 2 : Zb.f.L / 2; return [G(Zb.f, $b, -Zb.f.t / 2), G(Zb.f, $b, Zb.f.t / 2)]; }
function Za(Zb, _b, $b, ac) { if (B(Zb, _b, $b, ac)) return 0; return Math.min(z(Zb, $b, ac), z(_b, $b, ac), z($b, Zb, _b), z(ac, Zb, _b)); }
function _a(Zb, _b, $b, ac) {
var bc = Zb.E[_b], cc = $b.E[ac];
if (Math.sqrt((bc[0] - cc[0]) * (bc[0] - cc[0]) + (bc[1] - cc[1]) * (bc[1] - cc[1])) <= Ma) return true;
if (!Zb.c.linhaLoc && !$b.c.linhaLoc) return false;
var dc = Ya(Zb, _b), ec = Ya($b, ac);
return Za(dc[0], dc[1], ec[0], ec[1]) <= Ma;
}
function $a(Zb, _b, $b, ac) {
var bc = J($b, -Zb.f.t / 2), cc = J($b, Zb.f.t / 2);
return { c0: (_b === 1) === !!ac ? Math.max(bc, cc) : Math.min(bc, cc), c1: 0 };
}
function ab(Zb, _b, $b) {
var ac = _b === 0 ? (Oa[Zb.c.id].fim || { c0: Zb.f.L / 2, c1: 0 }) : (Oa[Zb.c.id].ini || { c0: -Zb.f.L / 2, c1: 0 });
return [-Zb.f.t / 2, Zb.f.t / 2].every(function (bc) { return _b === 0 ? J($b, bc) < J(ac, bc) - 0.01 : J($b, bc) > J(ac, bc) + 0.01; });
}
function bb(Zb, _b, $b, ac, bc) {
var cc = { tipo: $b, com: _b.c.id }, dc = { tipo: $b, com: Zb.c.id };
if (ac) { cc.modo = dc.modo = ac; if (ac === "topo" || ac === "quadrado") { cc.passa = !bc; dc.passa = !!bc; } }
if (bc) cc.alternada = dc.alternada = true;
Oa[Zb.c.id].juntas.push(cc); Oa[_b.c.id].juntas.push(dc);
}
function cb(Zb, _b, $b) {
return Na.some(function (ac) {
if (ac === Zb || ac === _b || Xa(ac, Zb) || Xa(ac, _b)) return false;
if (Math.abs(ac.d[0] * Zb.d[1] - ac.d[1] * Zb.d[0]) < 0.2) return false;
var bc = H(ac.f, $b[0], $b[1]);
return Math.abs(bc[1]) < ac.f.t / 2 - Ma && Math.abs(bc[0]) < ac.f.L / 2 - Ma;
});
}
function db(Zb, _b, $b) {
var ac = G(Zb.f, 0, $b * Zb.f.t / 2);
var bc = K(G(_b.f, 0, -_b.f.t / 2), _b.d, ac, Zb.d), cc = K(G(_b.f, 0, _b.f.t / 2), _b.d, ac, Zb.d);
if (!bc || !cc) return;
var dc = H(Zb.f, bc[0], bc[1])[0], ec = H(Zb.f, cc[0], cc[1])[0];
var fc = Math.max(-Zb.f.L / 2, Math.min(dc, ec)), gc = Math.min(Zb.f.L / 2, Math.max(dc, ec));
if (gc - fc > 1e-6) Oa[Zb.c.id].abut.push({ lado: $b, u0: o(fc), u1: o(gc), com: _b.c.id, topo: _b.f.y1, base: _b.f.y0 });
}
var eb, fb, gb, hb;
for (eb = 0; eb < Na.length; eb++) for (fb = eb + 1; fb < Na.length; fb++) {
var ib = Na[eb], jb = Na[fb]; if (!Qa(ib, jb) || Xa(ib, jb)) continue;
for (gb = 0; gb < 2; gb++) for (hb = 0; hb < 2; hb++) {
if (ib.usado[gb] || jb.usado[hb]) continue;
var kb = ib.E[gb], lb = jb.E[hb];
var mb = gb === 1 ? ib.d : [-ib.d[0], -ib.d[1]], nb = hb === 0 ? jb.d : [-jb.d[0], -jb.d[1]];
var ob = false;
if (!_a(ib, gb, jb, hb)) {
ob = !!(e() && e().encontroL({ E: kb, d: mb, t: ib.f.t }, { E: lb, d: [-nb[0], -nb[1]], t: jb.f.t }));
if (!ob) continue;
}
var pb = ob || !!(ib.c.linhaLoc || jb.c.linhaLoc);
Ua = ob;
var qb = mb[0] * nb[1] - mb[1] * nb[0], rb = mb[0] * nb[0] + mb[1] * nb[1];
if (Math.abs(qb) < 0.02) { if (rb > 0 && !cb(ib, jb, [(kb[0] + lb[0]) / 2, (kb[1] + lb[1]) / 2])) { ib.usado[gb] = jb.usado[hb] = true; bb(ib, jb, "I"); } continue; }
var sb = [(kb[0] + lb[0]) / 2, (kb[1] + lb[1]) / 2], tb = Ra(mb), ub = Ra(nb), vb, wb;
if (pb) {
var xb = gb === 1 ? 1 : -1, yb = hb === 0 ? 1 : -1;
vb = K(G(ib.f, 0, xb * ib.f.t / 2), mb, G(jb.f, 0, yb * jb.f.t / 2), nb);
wb = K(G(ib.f, 0, -xb * ib.f.t / 2), mb, G(jb.f, 0, -yb * jb.f.t / 2), nb);
} else {
vb = K([sb[0] + tb[0] * ib.f.t / 2, sb[1] + tb[1] * ib.f.t / 2], mb, [sb[0] + ub[0] * jb.f.t / 2, sb[1] + ub[1] * jb.f.t / 2], nb);
wb = K([sb[0] - tb[0] * ib.f.t / 2, sb[1] - tb[1] * ib.f.t / 2], mb, [sb[0] - ub[0] * jb.f.t / 2, sb[1] - ub[1] * jb.f.t / 2], nb);
}
if (!vb || !wb) continue;
var zb = I(ib.f, wb, vb), Ab = I(jb.f, wb, vb);
if (!zb || !Ab || Math.abs(zb.c1) > 6 || Math.abs(Ab.c1) > 6) continue;
if (!ab(ib, gb, zb) || !ab(jb, hb, Ab)) continue;
var Bb = (ib.c.juntaCanto === "esquadria" || jb.c.juntaCanto === "esquadria") ? "esquadria" : Pa;
var Cb = Wa(ib, jb), Db = !!Cb.inverter;
if (Cb.modo) Bb = Cb.modo;
var Eb = zb, Fb = Ab;
if (Bb === "topo" || Bb === "quadrado") {
Eb = Va(ib, jb, sb, nb, mb); Fb = Va(jb, ib, sb, mb, nb);
if (Db) { Eb = Va(ib, jb, sb, nb, [-mb[0], -mb[1]]); Fb = Va(jb, ib, sb, mb, [-nb[0], -nb[1]]); }
if (Bb === "quadrado" && Eb && Fb) { if (Db) Fb = $a(jb, hb, Fb, true); else Eb = $a(ib, gb, Eb, true); }
if (!Eb || !Fb || Math.abs(Eb.c1) > 6 || Math.abs(Fb.c1) > 6 || !ab(ib, gb, Eb) || !ab(jb, hb, Fb)) { Eb = zb; Fb = Ab; Bb = "esquadria"; Db = false; }
} else Db = false;
Sa(ib, gb, Eb); Sa(jb, hb, Fb); Ta(ib, gb, zb); Ta(jb, hb, Ab); ib.usado[gb] = jb.usado[hb] = true;
bb(ib, jb, "L", Bb, Db);
}
}
for (fb = 0; fb < Na.length; fb++) for (hb = 0; hb < 2; hb++) {
var Gb = Na[fb]; if (Gb.usado[hb]) continue;
var Hb = Gb.E[hb];
for (eb = 0; eb < Na.length; eb++) {
if (eb === fb) continue;
var Ib = Na[eb]; if (!Qa(Ib, Gb) || Xa(Ib, Gb)) continue;
if (Math.abs(Ib.d[0] * Gb.d[1] - Ib.d[1] * Gb.d[0]) < 0.2) continue;
var Jb = H(Ib.f, Hb[0], Hb[1]);
var Kb = e() ? e().folgaT(Gb.f.t, Ma) : Ma;
if (Math.abs(Jb[1]) > Ib.f.t / 2 + Kb || Jb[0] < -Ib.f.L / 2 - Ma || Jb[0] > Ib.f.L / 2 + Ma) continue;
var Lb = Gb.E[1 - hb], Mb = H(Ib.f, Lb[0], Lb[1]);
if (Math.abs(Mb[1]) <= Ib.f.t / 2) continue;
var Nb = Mb[1] > 0 ? 1 : -1;
var Ob = I(Gb.f, G(Ib.f, -Ib.f.L / 2, Nb * Ib.f.t / 2), G(Ib.f, Ib.f.L / 2, Nb * Ib.f.t / 2));
if (!Ob || !ab(Gb, hb, Ob)) continue;
Sa(Gb, hb, Ob); Gb.usado[hb] = true;
db(Ib, Gb, Nb);
bb(Ib, Gb, "T");
break;
}
}
for (eb = 0; eb < Na.length; eb++) for (fb = eb + 1; fb < Na.length; fb++) {
var Pb = Na[eb], Qb = Na[fb]; if (!Qa(Pb, Qb) || Xa(Pb, Qb)) continue;
if (Math.abs(Pb.d[0] * Qb.d[1] - Pb.d[1] * Qb.d[0]) < 0.2) continue;
var Rb = Oa[Pb.c.id].juntas.some(function (Zb) { return Zb.com === Qb.c.id; });
if (Rb) continue;
if (Wa(Pb, Qb).inverter) { var Sb = Pb; Pb = Qb; Qb = Sb; }
var Tb = K(Pb.E[0], Pb.d, Qb.E[0], Qb.d); if (!Tb) continue;
var Ub = H(Pb.f, Tb[0], Tb[1])[0], Vb = H(Qb.f, Tb[0], Tb[1])[0];
if (Math.abs(Ub) > Pb.f.L / 2 - Qb.f.t / 2 - Ma || Math.abs(Vb) > Qb.f.L / 2 - Pb.f.t / 2 - Ma) continue;
var Wb = I(Qb.f, G(Pb.f, -Pb.f.L / 2, -Pb.f.t / 2), G(Pb.f, Pb.f.L / 2, -Pb.f.t / 2));
var Xb = I(Qb.f, G(Pb.f, -Pb.f.L / 2, Pb.f.t / 2), G(Pb.f, Pb.f.L / 2, Pb.f.t / 2));
if (!Wb || !Xb) continue;
if (Wb.c0 > Xb.c0) { var Yb = Wb; Wb = Xb; Xb = Yb; }
Oa[Qb.c.id].cruz.push({ a: Wb, b: Xb, com: Pb.c.id });
db(Pb, Qb, 1); db(Pb, Qb, -1);
bb(Pb, Qb, "X", null, !!Wa(Pb, Qb).inverter);
}
Na.forEach(function (Zb) { Oa[Zb.c.id].livre = [!Zb.usado[0], !Zb.usado[1]]; });
return Oa;
},
superficies: function (Ka, La) {
var Ma = [];
q(Ka && Ka.caixas).forEach(function (Oa) {
if (!Oa || Oa.tipo !== "laje" || Oa.id === La) return;
var Pa = b(Oa.cy, 0) - b(Oa.altura, 0) / 2;
if (Oa.contorno) {
var Qa = d() && d().temArco(Oa.contorno) ? d().pontosContorno(Oa.contorno, 0.001) : C(Oa.contorno), Ra = q(Oa.furos).map(function (Ya) { return C(Ya.pts); }), Sa = [];
[Qa].concat(Ra).forEach(function (Ya) { Ya.forEach(function (Za, _a) { Sa.push([Za, Ya[(_a + 1) % Ya.length]]); }); });
var Ta = function (Ya, Za, _a, $a) { return _a.some(function (ab, bb) { return z([Ya, Za], ab, _a[(bb + 1) % _a.length]) <= $a + 1e-7; }); };
Ma.push({ chave: [1, Pa, Qa, Ra], id: Oa.id, bordas: Sa, dobras: [], cobre: function (Ya, Za, _a) { _a = _a || 0; return (y([Ya, Za], Qa) || Ta(Ya, Za, Qa, _a)) && !Ra.some(function ($a) { return y([Ya, Za], $a) && !Ta(Ya, Za, $a, _a); }); }, y: function () { return Pa; } });
} else {
var Ua = { cx: b(Oa.cx, 0), cz: b(Oa.cz, 0), co: Math.cos(b(Oa.rotY, 0)), si: Math.sin(b(Oa.rotY, 0)) };
var Va = b(Oa.comprimento, 0) / 2, Wa = b(Oa.espessura, 0) / 2;
var Xa = [G(Ua, -Va, -Wa), G(Ua, Va, -Wa), G(Ua, Va, Wa), G(Ua, -Va, Wa)];
Ma.push({ chave: [2, Pa, Ua, Va, Wa], id: Oa.id, bordas: Xa.map(function (Ya, Za) { return [Ya, Xa[(Za + 1) % 4]]; }), dobras: [],
cobre: function (Ya, Za, _a) { var $a = H(Ua, Ya, Za); _a = _a || 0; return Math.abs($a[0]) <= Va + _a + 1e-7 && Math.abs($a[1]) <= Wa + _a + 1e-7; }, y: function () { return Pa; } });
}
});
q(Ka && Ka.coberturas).forEach(function (Oa) {
if (!Oa) return;
var Pa = b(Oa.beiral, 0), Qa = b(Oa.x0, 0) - Pa, Ra = b(Oa.x1, 0) + Pa, Sa = b(Oa.z0, 0) - Pa, Ta = b(Oa.z1, 0) + Pa;
var Ua = b(Oa.inclinacao, 0) / 100, Va = b(Oa.espessura, 0) / 2 * Math.sqrt(1 + Ua * Ua), Wa = b(Oa.base, 0), Xa = b(Oa.cumeeira, 0);
var Ya = Oa.eixo !== "z", Za = (b(Oa.x0, 0) + b(Oa.x1, 0)) / 2, _a = (b(Oa.z0, 0) + b(Oa.z1, 0)) / 2;
var $a = Ya ? b(Oa.z1, 0) - b(Oa.z0, 0) : b(Oa.x1, 0) - b(Oa.x0, 0);
var ab = [[Qa, Sa], [Ra, Sa], [Ra, Ta], [Qa, Ta]], bb, cb = [];
if (Oa.aguas === 1) bb = function (db, eb) { return Wa + ($a / 2) * Ua - (Ya ? eb - _a : db - Za) * Ua - Va; };
else {
bb = function (db, eb) { return Xa - Ua * Math.abs(Ya ? eb - _a : db - Za) - Va; };
cb.push(Ya ? [[Qa, _a], [1, 0]] : [[Za, Sa], [0, 1]]);
}
Ma.push({ chave: [3, Oa.aguas === 1, Ya, Ua, Va, Wa, Xa, $a, Za, _a, Qa, Ra, Sa, Ta], id: Oa.id, bordas: ab.map(function (db, eb) { return [db, ab[(eb + 1) % 4]]; }), dobras: cb,
cobre: function (db, eb, fb) { fb = (fb || 0) + 1e-7; return db >= Qa - fb && db <= Ra + fb && eb >= Sa - fb && eb <= Ta + fb; }, y: bb });
});
var Na = a.BimTelhado || null;
if (Na && Na.superficies) q(Ka && Ka.telhados).forEach(function (Oa) { Na.superficies(Oa).forEach(function (Pa) { Ma.push(Pa); }); });
return Ma;
},
supsTelhado: function (Ka, La) {
var Ma = Ka && Ka.anexarTelhado, Na = !!(Ka && Ka.anexarTopo && !Ka.anexarTopoAuto);
if (Ma === "sim" || (Na && Ma !== "nao")) return La;
var Oa = F(Ka), Pa = Oa.y1, Qa = [Oa.co, -Oa.si];
return q(La).filter(function (Ra) {
if (!Ra || !Ra.telhado) return true;
if (Ma === "nao") return false;
var Sa = -Infinity, Ta = 0;
for (var Ua = 0; Ua <= 20; Ua++) {
var Va = -Oa.L / 2 + Oa.L * Ua / 20, Wa = Oa.cx + Va * Qa[0], Xa = Oa.cz + Va * Qa[1];
if (!Ra.cobre(Wa, Xa, Oa.t / 2)) continue;
var Ya = Ra.y(Wa, Xa); Ta++; if (Ya > Sa) Sa = Ya;
}
return !(Ta > 0 && Pa > Sa + Math.max(0.10, b(Ra.esp, 0)));
});
},
_supsChave: function (Ka) {
if (!a.BimRefaz || !a.BimRefaz.lembrar || !q(Ka).every(function (La) { return La && La.chave; })) return null;
return JSON.stringify(Ka.map(function (La) { return [La.chave, La.id, La.telhado, La.esp]; }));
},
_topoLembrado: function (Ka, La, Ma) {
if (!Ma || Ka.arco || Ka.geoUnioes || g(Ka)) return this.topoParede(Ka, La);
var Na = this, Oa = this._topoMem = this._topoMem || a.BimRefaz.lembrar(8000);
if (this._topoSup !== Ma) { this._topoSup = Ma; this._topoN = (this._topoN || 0) + 1; }
return Oa(this._topoN + "|" + JSON.stringify([F(Ka), Ka.anexarTopo, Ka.anexarTopoAuto, Ka.anexarTelhado]), function () { return Na.topoParede(Ka, La); })
.map(function (Pa) { return { u0: Pa.u0, u1: Pa.u1, a: Pa.a, b: Pa.b }; });
},
topoParede: function (Ka, La) {
La = this.supsTelhado(Ka, La);
if (Ka.arco && d()) return d().topo(Ka, La);
var Ma = F(Ka), Na = Ma.y0, Oa = Ma.y1, Pa = !!Ka.anexarTopo || Ka.anexarTelhado === "sim" || h(Ka);
var Qa = -Ma.L / 2 - 2 * Ma.t - 0.5, Ra = Ma.L / 2 + 2 * Ma.t + 0.5, Sa = [Ma.cx, Ma.cz], Ta = [Ma.co, -Ma.si];
function Ua(nb) { return [Sa[0] + nb * Ta[0], Sa[1] + nb * Ta[1]]; }
var Va = [Qa, Ra];
q(La).forEach(function (nb) {
nb.bordas.forEach(function (ob) { var pb = L(Sa, Ta, ob[0], ob[1]); if (pb != null && pb > Qa && pb < Ra) Va.push(pb); });
nb.dobras.forEach(function (ob) { var pb = K(Sa, Ta, ob[0], ob[1]); if (pb) { var qb = (pb[0] - Sa[0]) * Ta[0] + (pb[1] - Sa[1]) * Ta[1]; if (qb > Qa && qb < Ra) Va.push(qb); } });
});
function Wa(nb) { nb.sort(function (ob, pb) { return ob - pb; }); return nb.filter(function (ob, pb) { return pb === 0 || ob - nb[pb - 1] > 1e-7; }); }
Va = Wa(Va);
function Xa(nb, ob) {
var pb = Ua(nb), qb = [], rb = Math.min(1e-3, ob / 4);
q(La).forEach(function (sb) {
if (!sb.cobre(pb[0], pb[1], Ma.t / 2)) return;
var tb = sb.y(pb[0], pb[1]); if (!(tb > Na + 0.1)) return;
var ub = Ua(nb - rb), vb = Ua(nb + rb), wb = (sb.y(vb[0], vb[1]) - sb.y(ub[0], ub[1])) / (2 * rb);
qb.push({ a: tb - wb * nb, b: wb });
});
return qb;
}
var Ya = Va.slice();
for (var Za = 0; Za + 1 < Va.length; Za++) {
var _a = Va[Za], $a = Va[Za + 1], ab = Xa((_a + $a) / 2, $a - _a);
if (!Pa) ab.push({ a: Oa, b: 0 });
for (var bb = 0; bb < ab.length; bb++) for (var cb = bb + 1; cb < ab.length; cb++) {
var db = ab[bb].b - ab[cb].b; if (Math.abs(db) < 1e-12) continue;
var eb = (ab[cb].a - ab[bb].a) / db; if (eb > _a + 1e-7 && eb < $a - 1e-7) Ya.push(eb);
}
}
Va = Wa(Ya);
var fb = [];
for (var gb = 0; gb + 1 < Va.length; gb++) {
var hb = Va[gb], ib = Va[gb + 1], jb = (hb + ib) / 2, kb = Xa(jb, ib - hb), lb;
if (!Pa) kb.push({ a: Oa, b: 0 });
if (!kb.length) lb = { a: Oa, b: 0 };
else lb = kb.reduce(function (nb, ob) { return (ob.a + ob.b * jb < nb.a + nb.b * jb) ? ob : nb; });
var mb = fb[fb.length - 1];
if (mb && Math.abs(mb.a - lb.a) < 1e-9 && Math.abs(mb.b - lb.b) < 1e-9) mb.u1 = ib;
else fb.push({ u0: hb, u1: ib, a: lb.a, b: lb.b });
}
return fb;
},
pecasParede: function (Ka, La) {
if (d() && d().ehCurva(Ka)) return d().pecas(Ka, La);
var Ma = F(Ka), Na = Ma.t, Oa = Ma.L, Pa = Ka.uniao || {};
var Qa = Pa.ini || { c0: -Oa / 2, c1: 0 }, Ra = Pa.fim || { c0: Oa / 2, c1: 0 };
var Sa = q(Pa.cruz), Ta = q(Ka.topo).length ? Ka.topo : [{ u0: -1e9, u1: 1e9, a: Ma.y1, b: 0 }];
var Ua = q(La).map(function (rb) { return { x0: b(rb.x0, 0), x1: b(rb.x1, 0), y0: b(rb.y0, 0), y1: b(rb.y1, 0) }; });
var Va = [];
Sa.forEach(function (rb) { Va.push(rb.a, rb.b); });
Ua.forEach(function (rb) { Va.push({ c0: rb.x0, c1: 0 }, { c0: rb.x1, c1: 0 }); });
Ta.forEach(function (rb) { if (rb.u0 > -1e8 && rb.u0 > Qa.c0 + 0.005 && rb.u0 < Ra.c0 - 0.005) Va.push({ c0: rb.u0, c1: 0 }); });
Va = Va.filter(function (rb) { return rb.c0 > Qa.c0 + 1e-6 && rb.c0 < Ra.c0 - 1e-6; });
Va.sort(function (rb, sb) { return rb.c0 - sb.c0; });
Va = [Qa].concat(Va).concat([Ra]);
function Wa(rb) { for (var sb = 0; sb < Ta.length; sb++) if (rb >= Ta[sb].u0 - 1e-9 && rb <= Ta[sb].u1 + 1e-9) return Ta[sb]; return Ta[rb < Ta[0].u0 ? 0 : Ta.length - 1]; }
var Xa = [], Ya = 0, Za = 0, _a = 0, $a = 0, ab = [-Na / 2, -Na / 2, Na / 2, Na / 2];
for (var bb = 0; bb + 1 < Va.length; bb++) {
var cb = Va[bb], db = Va[bb + 1], eb = (cb.c0 + db.c0) / 2;
if (db.c0 - cb.c0 < 1e-7) continue;
if (Sa.some(function (rb) { return eb > rb.a.c0 && eb < rb.b.c0; })) continue;
$a += db.c0 - cb.c0;
var fb = Wa(eb), gb = Ua.filter(function (rb) { return eb > rb.x0 && eb < rb.x1; })[0];
var hb = [J(cb, -Na / 2), J(db, -Na / 2), J(db, Na / 2), J(cb, Na / 2)];
if (hb[1] < hb[0]) hb[1] = hb[0];
if (hb[2] < hb[3]) hb[2] = hb[3];
var ib = hb.map(function (rb, sb) { return [rb, ab[sb]]; }), jb = Math.abs(v(ib));
if (jb < 1e-12) continue;
var kb = x(ib), lb = hb.map(function (rb, sb) { return G(Ma, rb, ab[sb]); });
var mb = (cb === Qa && Pa.faceIni) ? Pa.faceIni : cb, nb = (db === Ra && Pa.faceFim) ? Pa.faceFim : db;
var ob = [J(mb, -Na / 2), J(nb, -Na / 2), J(nb, Na / 2), J(mb, Na / 2)];
if (ob[1] < ob[0]) ob[1] = ob[0];
if (ob[2] < ob[3]) ob[2] = ob[3];
var pb = gb ? [[Ma.y0, Ma.y0 + gb.y0], [Ma.y0 + gb.y1, null]] : [[Ma.y0, null]];
pb.forEach(function (rb) {
var sb = rb[0];
var tb = hb.map(function (wb) { return rb[1] == null ? Math.max(sb, fb.a + fb.b * wb) : rb[1]; });
var ub = ob.map(function (wb) { return rb[1] == null ? Math.max(sb, fb.a + fb.b * wb) : rb[1]; });
if (Math.max.apply(null, tb) - sb < 1e-6) return;
var vb = (rb[1] == null ? Math.max(sb, fb.a + fb.b * kb[0]) : rb[1]) - sb;
Ya += jb * vb;
Za += (ob[1] - ob[0]) * ((ub[0] - sb) + (ub[1] - sb)) / 2;
_a += (ob[2] - ob[3]) * ((ub[3] - sb) + (ub[2] - sb)) / 2;
Xa.push({ pts: lb.map(function (wb) { return [o(wb[0]), o(wb[1])]; }), y0: o(sb), ytopo: tb.map(o),
lin: rb[1] == null ? { a: fb.a, b: fb.b } : { a: rb[1], b: 0 }, q: lb.map(function (wb) { return [wb[0], wb[1]]; }) });
});
}
var qb = !!Ka.inverterFaces;
return { pecas: Xa, volume: Ya, faces: { fora: qb ? _a : Za, dentro: qb ? Za : _a }, comprimento: $a };
},
topoEm: function (Ka, La) {
var Ma = q(Ka.topo); if (!Ma.length) return F(Ka).y1;
for (var Na = 0; Na < Ma.length; Na++) if (La >= Ma[Na].u0 && La <= Ma[Na].u1) return Ma[Na].a + Ma[Na].b * La;
var Oa = Ma[La < Ma[0].u0 ? 0 : Ma.length - 1]; return Oa.a + Oa.b * La;
},
derivar: function (Ka) {
var La = q(Ka && Ka.caixas), Ma = this;
this.vaosDasEscadas(La);
La.forEach(function (Wa) {
if (!Wa || !Wa.b2) return;
if (Wa.tipo === "laje" && Wa.contorno) Ma.recalcLaje(Wa);
else if (Wa.tipo === "pilar" && Wa.perfil) Ma.recalcPeca(Wa);
else if (Wa.tipo === "escada" && Wa.escada) Ma.recalcEscada(Wa);
else if (Wa.tipo === "rampa" && Wa.rampa && c()) c().recalcRampa(Wa);
});
var Na = La.filter(function (Wa) { return Wa && Wa.b2 && Wa.tipo === "pilar" && Wa.perfil; });
var Oa = a.BimRefaz && a.BimRefaz.lembrar ? JSON.stringify(Na.map(Ma._recuoLe)) : null;
La.forEach(function (Wa) {
if (!Wa || !Wa.b2 || Wa.tipo !== "viga" || !Wa.perfil) return;
if (Wa.arco) { Ma.recalcPeca(Wa); return; }
var Xa = Ma._recuosLembrados(Wa, Na, Oa); Wa.recuoIni = Xa[0]; Wa.recuoFim = Xa[1];
if (!(Wa.recuoIni > 0)) delete Wa.recuoIni;
if (!(Wa.recuoFim > 0)) delete Wa.recuoFim;
Ma.recalcPeca(Wa);
});
var Pa = {}; La.forEach(function (Wa) { if (Wa && Wa.id != null) Pa[Wa.id] = Wa; });
var Qa = {};
La.forEach(function (Wa) {
if (!Wa || !Wa.b2 || Wa.tipo !== "guarda" || !Wa.guarda) return;
var Xa = Wa.guarda.host;
if (Xa && Xa.id != null) {
var Ya = Pa[Xa.id], Za = Ya && Ya.tipo === "escada" && Ya.escada && Ya.escada.caminhos;
if (!Za && Ya && Ya.tipo === "rampa" && Ya.rampa) Za = Ya.rampa.caminhos;
if (!Za) { Qa[Wa.id] = 1; return; }
var _a = Za[Xa.lado] || (/^vao/.test(String(Xa.lado)) ? null : Za[Object.keys(Za)[b(Xa.ordem, 0)]]);
if (!_a && /^vao/.test(String(Xa.lado))) { Qa[Wa.id] = 1; return; }
if (_a) Wa.guarda.pts = r(_a);
}
Ma.recalcGuarda(Wa);
});
if (Object.keys(Qa).length && Ka) {
Ka.caixas = La = La.filter(function (Wa) { return !(Wa && Qa[Wa.id]); });
Ka.guardasOrfaos = Object.keys(Qa).length;
}
if (Y() && Ka) Y().seguir(Ka);
if (c() && Ka) c().fimDerivar(Ka);
var Ra = [];
La.forEach(function (Wa) {
if (!Wa || Wa.b2 || Wa.tipo !== "parede" || Wa.unir === false || !(b(Wa.comprimento, 0) > 0.01) || !(b(Wa.espessura, 0) > 0)) return;
Wa.b2 = 1; Wa.unir = true; Wa.b2Legado = 1;
Ra.push({ c: Wa, area: Wa.area, volume: Wa.volume });
});
var Sa = La.filter(function (Wa) { return Wa && Wa.b2 && Wa.tipo === "parede"; });
if (!Sa.length) { this.descontarUnioes(Ka); return Ka; }
var Ta = this.juntas(Sa.filter(function (Wa) { return Wa.unir !== false; }));
var Ua = this.superficies(Ka), Va = this._supsChave(Ua);
Sa.forEach(function (Wa) {
Wa.uniao = Ta[Wa.id] || { ini: null, fim: null, cruz: [], abut: [], juntas: [] };
Wa.juntas = Wa.uniao.juntas;
var Xa = Ua;
if (g(Wa)) {
Wa.ifc = "IFCCURTAINWALL"; Wa.fechPilares = f().pilares(Ka, Wa); if (!Wa.fechPilares.length) delete Wa.fechPilares;
if (h(Wa)) Xa = Ua.concat(f().superficies(Ka, Wa));
} else { if (Wa.ifc === "IFCCURTAINWALL") Wa.ifc = "IFCWALL"; delete Wa.fechPilares; }
Wa.topo = !Wa.geoUnioes && Xa === Ua ? Ma._topoLembrado(Wa, Ua, Va) : Ma.topoParede(Wa, Wa.geoUnioes ? Xa.filter(function ($a) { return !Ma.lajeNaoCorta(Wa, $a.id); }) : Xa);
var Ya = Ma.pecasParede(Wa, []), Za = F(Wa);
var _a = { fora: 0, dentro: 0 };
q(Wa.uniao.abut).forEach(function ($a) {
var ab = ($a.u0 + $a.u1) / 2, bb = Math.max(0, Math.min(Ma.topoEm(Wa, ab), b($a.topo, Za.y1)) - Math.max(Za.y0, b($a.base, Za.y0)));
var cb = ($a.lado > 0) !== !!Wa.inverterFaces ? "dentro" : "fora";
_a[cb] += ($a.comp != null ? $a.comp : $a.u1 - $a.u0) * bb;
});
Wa.volume = n(Ya.volume);
Wa.area = n(Za.t > 0 ? Ya.volume / Za.t : 0);
Wa.comprimentoLiq = n(Ya.comprimento);
Wa.faces = { fora: n(Math.max(0, Ya.faces.fora - _a.fora)), dentro: n(Math.max(0, Ya.faces.dentro - _a.dentro)) };
p(Wa, { volume: Ya.volume, area: Za.t > 0 ? Ya.volume / Za.t : 0, comprimentoLiq: Ya.comprimento, faces: { fora: Math.max(0, Ya.faces.fora - _a.fora), dentro: Math.max(0, Ya.faces.dentro - _a.dentro) } });
});
Ra.forEach(function (Wa) { var Xa = Wa.c; Xa.area = Wa.area; Xa.volume = Wa.volume; delete Xa.comprimentoLiq; delete Xa.faces; delete Xa._exato; });
this.descontarUnioes(Ka);
return Ka;
},
vaosDasEscadas: function (Ka) {
var La = this, Ma = Y(); if (!Ma) return;
Ka.forEach(function (Na) { if (Na && Na.tipo === "laje" && q(Na.furos).some(function (Oa) { return Oa && Oa.de != null; })) Na.furos = Na.furos.filter(function (Oa) { return !(Oa && Oa.de != null); }); });
Ka.forEach(function (Na) {
if (!Na || !Na.b2 || Na.tipo !== "escada" || !Na.escada || !Na.escada.par || !Na.escada.par.abrirLaje) return;
La.recalcEscada(Na); var Oa = Na.escada.vao; delete Na.escada.vaoAviso; if (!Oa) return;
var Pa = La.vaoNaLaje(Ka, Na, Oa); Na.escada.vaoLajes = Pa.lajes.map(function (Qa) { return Qa.id; });
if (Pa.conflitos.length) { Na.escada.vaoAviso = Pa.conflitos.map(function (Qa) { return Qa.texto; }).join("; "); Na.escada.vaoLajes = []; return; }
Pa.lajes.forEach(function (Qa) { (Qa.furos = Qa.furos || []).push({ pts: r(Oa), de: String(Na.id) }); });
});
},
vaoNaLaje: function (Ka, La, Ma) {
var Na = this, Oa = La.escada.par, Pa = b(Oa.base, 0) + b(Oa.desnivel, 0), Qa = Ma.map(function (Sa) { return [Sa.x, Sa.z]; }), Ra = { lajes: [], conflitos: [] };
q(Ka).forEach(function (Sa) {
if (!Sa || Sa === La || Sa.id != null && String(Sa.id) === String(La.id)) return; var Ta = b(Sa.cy, 0) - b(Sa.altura, 0) / 2, Ua = b(Sa.cy, 0) + b(Sa.altura, 0) / 2;
if (Sa.tipo === "laje" && Sa.contorno) {
if (Ua > Pa + 0.06 || Ua < Pa - 0.80 || Ta < b(Oa.base, 0) + 0.5) return; var Va = C(Sa.contorno);
if (!Qa.some(function (ab) { return y(ab, Va); }) && !Va.some(function (ab) { return y(ab, Qa); }) && !E(Qa, Va)) return;
var Wa = Na.validarFuro(Va, Ma, q(Sa.furos).filter(function (ab) { return !(ab && ab.de != null); }));
if (Wa.ok) Ra.lajes.push(Sa); else Ra.conflitos.push({ id: Sa.id, tipo: "laje", texto: "vão da escada na laje " + Sa.id + ": " + Wa.motivo });
} else if (Sa.tipo === "viga" || Sa.tipo === "pilar") {
if (Ua < b(Oa.base, 0) + 0.5 || Ta > Pa + 0.06 || (Sa.tipo === "viga" && Ua < Pa - 1.2)) return;
var Xa = F(Sa), Ya = b(Sa.comprimento, 0.2) / 2, Za = b(Sa.espessura, 0.2) / 2, _a = Sa.perfil ? ca(Sa.perfil) : null; if (Sa.tipo === "pilar" && _a && _a.ok) { Ya = _a.larg / 2; Za = _a.alt / 2; } else if (_a && _a.ok) Za = _a.larg / 2;
Ya = Math.max(0.01, Ya - 0.01); Za = Math.max(0.01, Za - 0.01);
var $a = [[-Ya, -Za], [Ya, -Za], [Ya, Za], [-Ya, Za]].map(function (ab) { return [Xa.cx + ab[0] * Xa.co + ab[1] * Xa.si, Xa.cz - ab[0] * Xa.si + ab[1] * Xa.co]; });
if ($a.some(function (ab) { return y(ab, Qa); }) || Qa.some(function (ab) { return y(ab, $a); }) || E(Qa, $a)) Ra.conflitos.push({ id: Sa.id, tipo: Sa.tipo, texto: "o vão da escada pega " + (Sa.tipo === "viga" ? "a viga " : "o pilar ") + Sa.id });
}
});
return Ra;
},
camadasDe: function (Ka, La, Ma) {
if (!Ka || !Ka.tipoParede) return [];
var Na = b(La, 0), Oa = Ka.faces || {}, Pa = b(Ka.area, 0) - Na;
var Qa = Ka.virar ? this.areasVirada(Ka, Ma) : null, Ra = (function () { var Ta = a.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (Ua) { return null; } })() : null); return Ta && Ta.nichoDe ? Ta.nichoDe(Ka, Na) : null; })();
var Sa = Ka.arco && Ka._vaosCurva && Math.abs(Ka._vaosCurva.areaVaos - Na) < 1e-9 ? Ka._vaosCurva : null;
return q(Ka.tipoParede.camadas).map(function (Ta) {
var Ua = Ta.face === "nucleo" ? Pa : (b(Oa[Ta.face], Pa + Na) - (Sa ? Sa[Ta.face] : Na));
if (Ra && (Ta.face === "fora" || Ta.face === "dentro")) Ua += (Ra.faceAberta === Ta.face ? Ra.aberta : Ra.fechada);
Ua = Math.max(0, Ua);
if (Qa && (Ta.face === "fora" || Ta.face === "dentro")) Ua += Qa[Ta.face];
return { id: Ta.id, rotulo: Ta.rotulo, face: Ta.face, servico: Ta.servico, e: Ta.e, area: n(Ua), volume: o(Ua * b(Ta.e, 0)) };
});
},
areasVirada: function (Ka, La) {
var Ma = { fora: 0, dentro: 0, extremidades: 0, insercoes: 0 }, Na = Ka && Ka.virar;
if (!Na || Ka.tipo !== "parede") return Ma;
var Oa = qa(Ka), Pa = F(Ka), Qa = this;
if (Ka.arco && d()) { var Ra = d().eixoArco(Ka); if (Ra.ok) Pa.L = Ra.L; }
function Sa(Ua, Va) { return Math.max(0, (Va ? Oa.t / 2 : Oa.t) - (Ua === "fora" ? Oa.fora : Oa.dentro)); }
if (Na.ext === "fora" || Na.ext === "dentro") {
var Ta = (Ka.uniao && Ka.uniao.livre) || [true, true];
[0, 1].forEach(function (Ua) {
if (!Ta[Ua]) return;
var Va = Math.max(0, Qa.topoEm(Ka, Ua === 0 ? -Pa.L / 2 : Pa.L / 2) - Pa.y0), Wa = Sa(Na.ext) * Va;
Ma[Na.ext] += Wa; Ma.extremidades += Wa;
});
}
if (Na.ins) q(La).forEach(function (Ua) {
if (Ua.nicho) return;
var Va = b(Ua.x0, 0), Wa = b(Ua.x1, 0), Xa = b(Ua.y0, 0), Ya = b(Ua.y1, 0), Za = Ua.largura != null ? b(Ua.largura, Wa - Va) : Wa - Va, _a = Ya - Xa;
if (!(Za > 0 && _a > 0)) return;
var $a = 2 * _a + (Ya < Pa.H - 1e-6 ? Za : 0) + (Xa > 1e-6 ? Za : 0);
if (Na.ins === "ambos") { var ab = $a * Sa("fora", true), bb = $a * Sa("dentro", true); Ma.fora += ab; Ma.dentro += bb; Ma.insercoes += ab + bb; }
else { var cb = $a * Sa(Na.ins); Ma[Na.ins] += cb; Ma.insercoes += cb; }
});
return Ma;
},
OPS_UNIAO: ["unirGeometria", "desunirGeometria", "alternarUniao"],
donoPar: function (Ka, La) { return String(Ka.id) < String(La.id) ? Ka : La; },
uniaoPar: function (Ka, La) {
var Ma = this.donoPar(Ka, La), Na = Ma === Ka ? La : Ka;
var Oa = (Ma.unioes && Ma.unioes[String(Na.id)]) || (Na.unioes && Na.unioes[String(Ma.id)]) || {};
return { modo: Oa.modo || null, inverter: !!Oa.inverter };
},
geoUniao: function (Ka, La) {
var Ma = this.donoPar(Ka, La), Na = Ma === Ka ? La : Ka;
var Oa = (Ma.geoUnioes && Ma.geoUnioes[String(Na.id)]) || (Na.geoUnioes && Na.geoUnioes[String(Ma.id)]) || {};
return { unida: Oa.unida != null ? !!Oa.unida : null, inverter: !!Oa.inverter };
},
parParedeLaje: function (Ka, La) { return (Ka.tipo === "parede" && La.tipo === "laje") || (Ka.tipo === "laje" && La.tipo === "parede"); },
lajeNaoCorta: function (Ka, La) {
var Ma = Ka.geoUnioes && Ka.geoUnioes[String(La)];
return !!Ma && (Ma.unida === false || !!Ma.inverter);
},
quemCorta: function (Ka, La, Ma, Na) {
var Oa = Ba[Ka] || 0, Pa = Ba[La] || 0;
var Qa = Oa > Pa ? "a" : (Pa > Oa ? "b" : (Na === false ? "b" : "a"));
return Ma ? (Qa === "a" ? "b" : "a") : Qa;
},
aplicarOpUniao: function (Ka, La) {
if (!Ka || this.OPS_UNIAO.indexOf(Ka.op) < 0 || !La || !La.caixas) return false;
var Ma = La.caixas[Ka.a], Na = La.caixas[Ka.b];
if (!Ma || !Na || String(Ka.a) === String(Ka.b) || !Ba[Ma.tipo] || !Ba[Na.tipo]) return false;
if (Ma.tipo === "parede" && Na.tipo === "parede" && Ka.op === "alternarUniao") {
var Oa = this.donoPar(Ma, Na), Pa = Oa === Ma ? Na : Ma, Qa = this.uniaoPar(Ma, Na);
return this.ajustar(Oa, { uniao: { com: Pa.id, inverter: !Qa.inverter } });
}
var Ra = this.geoUniao(Ma, Na), Sa = this.parParedeLaje(Ma, Na), Ta = Ra.unida != null ? Ra.unida : Sa, Ua = Ra.inverter;
if (Ka.op === "unirGeometria") Ta = true;
else if (Ka.op === "desunirGeometria") { Ta = false; Ua = false; }
else { if (!Ta && !(Ma.tipo === "parede" && Na.tipo === "parede")) return false; Ua = !Ua; }
var Va = { unida: Ta }; if (Ua) Va.inverter = true;
(Ma.geoUnioes = Ma.geoUnioes || {})[String(Na.id)] = r(Va);
(Na.geoUnioes = Na.geoUnioes || {})[String(Ma.id)] = r(Va);
return true;
},
opUniaoValida: function (Ka) {
function La(Ma) { return (typeof Ma === "string" && Ma.length > 0) || (typeof Ma === "number" && isFinite(Ma)); }
return !!Ka && this.OPS_UNIAO.indexOf(Ka.op) >= 0 && La(Ka.a) && La(Ka.b) && String(Ka.a) !== String(Ka.b);
},
solidoUniao: function (Ka) {
if (!Ka) return { ok: false, motivo: "peça" };
var La = F(Ka), Ma = [];
function Na(Xa, Ya) { return [G(La, -Xa, -Ya), G(La, Xa, -Ya), G(La, Xa, Ya), G(La, -Xa, Ya)]; }
if (Ka.tipo === "parede") {
if (Ka.uniao || Ka.topo) this.pecasParede(Ka, []).pecas.forEach(function (Xa) { Ma.push({ poly: Xa.q, furos: [], base: Xa.y0, lin: { f: La, a: Xa.lin.a, b: Xa.lin.b } }); });
else Ma.push({ poly: Na(La.L / 2, La.t / 2), furos: [], base: La.y0, topo: La.y1 });
} else if (Ka.tipo === "pilar") {
var Oa = b(Ka.altura, 0), Pa = Ka.basePilar != null ? b(Ka.basePilar, 0) : b(Ka.cy, 0) - Oa / 2;
if (Ka.perfil) {
var Qa = ca(Ka.perfil); if (!Qa.ok) return { ok: false, motivo: Qa.motivo };
Ma.push({ poly: Qa.contorno.map(function (Xa) { return G(La, Xa[0], Xa[1]); }), furos: q(Qa.furos).map(function (Xa) { return Xa.map(function (Ya) { return G(La, Ya[0], Ya[1]); }); }), base: Pa, topo: Pa + Oa });
} else Ma.push({ poly: Na(La.L / 2, La.t / 2), furos: [], base: Pa, topo: Pa + Oa });
} else if (Ka.tipo === "viga") {
if (Ka.arco) return { ok: false, motivo: "viga curva: o recorte com a parede/laje não é descontado" };
if (Ka.perfil && Ka.perfil.forma !== "ret") return { ok: false, motivo: "viga de perfil " + (Ka.perfilRotulo || Ka.perfil.forma) + ": o recorte com a parede/laje é só para seção retangular (o resto não é descontado)" };
var Ra = Ka.topoViga != null ? b(Ka.topoViga, 0) : La.y1, Sa = b(Ka.altura, 0), Ta = -La.L / 2 + b(Ka.recuoIni, 0), Ua = La.L / 2 - b(Ka.recuoFim, 0);
Ma.push({ poly: [G(La, Ta, -La.t / 2), G(La, Ua, -La.t / 2), G(La, Ua, La.t / 2), G(La, Ta, La.t / 2)], furos: [], base: Ra - Sa, topo: Ra });
} else if (Ka.tipo === "laje") {
var Va = La.y0, Wa = La.y1;
if (Ka.contorno) Ma.push({ poly: C(Ka.contorno), furos: q(Ka.furos).map(function (Xa) { return C(Xa.pts); }), base: Va, topo: Wa });
else Ma.push({ poly: Na(La.L / 2, La.t / 2), furos: [], base: Va, topo: Wa });
} else return { ok: false, motivo: "categoria sem união de geometria: " + Ka.tipo };
return { ok: true, pecas: Ma };
},
_integrar: function (Ka, La, Ma, Na) {
var Oa = 0;
if (!La || Math.abs(La.b) < 1e-12) { var Pa = La ? Math.min(La.a, Ma) : Ma; return R(Ka).A * Math.max(0, Pa - Na); }
if (!(Ma > Na)) return 0;
var Qa = La.f, Ra = [Qa.co, -Qa.si], Sa = Qa.co * Qa.cx - Qa.si * Qa.cz;
var Ta = (Ma - La.a) / La.b, Ua = (Na - La.a) / La.b;
function Va(Wa, Xa, Ya) {
var Za = Wa;
if (Ya != null) Za = O(Za, Ra, Ya + Sa);
if (Za.length && Xa != null) Za = O(Za, [-Ra[0], -Ra[1]], -(Xa + Sa));
return Za;
}
Ka.forEach(function (Wa) {
var Xa = La.b > 0 ? Va(Wa, Ta, null) : Va(Wa, null, Ta);
var Ya = La.b > 0 ? Va(Wa, Ua, Ta) : Va(Wa, Ta, Ua);
if (Xa.length) Oa += Math.abs(v(Xa)) * (Ma - Na);
if (Ya.length) { var Za = R([Ya]), _a = Ra[0] * Za.cx + Ra[1] * Za.cz - Sa; Oa += Za.A * Math.max(0, La.a + La.b * _a - Na); }
});
return Oa;
},
volumeComum: function (Ka, La) {
var Ma = this, Na = 0;
Ka.pecas.forEach(function (Oa) {
La.pecas.forEach(function (Pa) {
var Qa = Math.max(Oa.base, Pa.base), Ra = Oa.lin || Pa.lin, Sa = Math.min(Oa.lin ? Infinity : Oa.topo, Pa.lin ? Infinity : Pa.topo);
if (!isFinite(Sa)) Sa = 1e9;
var Ta = Q(Oa.poly, Pa.poly); if (!Ta.length) return;
Na += Ma._integrar(Ta, Ra, Sa, Qa);
Oa.furos.concat(Pa.furos).forEach(function (Ua) {
var Va = []; Ta.forEach(function (Wa) { Va = Va.concat(Q(Wa, Ua)); });
if (Va.length) Na -= Ma._integrar(Va, Ra, Sa, Qa);
});
Oa.furos.forEach(function (Ua) { Pa.furos.forEach(function (Va) {
var Wa = []; Ta.forEach(function (Xa) { Q(Xa, Ua).forEach(function (Ya) { Wa = Wa.concat(Q(Ya, Va)); }); });
if (Wa.length) Na += Ma._integrar(Wa, Ra, Sa, Qa);
}); });
});
});
return Math.max(0, Na);
},
faceCortada: function (Ka, La, Ma) {
if (Ka.arco) { if (La < 0) (Ka.avisosUniao = Ka.avisosUniao || []).push("parede curva: a área das faces não desconta a união de geometria (o volume desconta)"); return { area: 0, trechos: [] }; }
var Na = F(Ka), Oa = La * Na.t / 2, Pa = Ka.uniao || {}, Qa = this, Ra = 0, Sa = [];
var Ta = Pa.faceIni || Pa.ini || { c0: -Na.L / 2, c1: 0 }, Ua = Pa.faceFim || Pa.fim || { c0: Na.L / 2, c1: 0 };
var Va = J(Ta, Oa), Wa = J(Ua, Oa);
var Xa = q(Pa.cruz).map(function (Ya) { return [J(Ya.a, Oa), J(Ya.b, Oa)]; });
Ma.pecas.forEach(function (Ya) {
var Za = G(Na, Va, Oa), _a = [Na.co, -Na.si], $a = [Va, Wa];
[Ya.poly].concat(Ya.furos).forEach(function (ib) { ib.forEach(function (jb, kb) { var lb = L(Za, _a, jb, ib[(kb + 1) % ib.length]); if (lb != null) $a.push(Va + lb); }); });
Xa.forEach(function (ib) { $a.push(ib[0], ib[1]); });
$a = $a.filter(function (ib) { return ib >= Va - 1e-9 && ib <= Wa + 1e-9; }).sort(function (ib, jb) { return ib - jb; });
for (var ab = 0; ab + 1 < $a.length; ab++) {
var bb = $a[ab], cb = $a[ab + 1]; if (cb - bb < 1e-9) continue;
var db = (bb + cb) / 2, eb = G(Na, db, Oa);
if (!y(eb, Ya.poly) || Ya.furos.some(function (ib) { return y(eb, ib); }) || Xa.some(function (ib) { return db > ib[0] && db < ib[1]; })) continue;
var fb = Ya.lin ? 1e9 : Ya.topo, gb = Math.max(Na.y0, Ya.base), hb = Qa._integrarFace(Ka, bb, cb, fb, gb);
if (hb > 1e-12) { Ra += hb; Sa.push({ u0: o(bb), u1: o(cb), base: o(gb), topo: o(fb) }); }
}
});
return { area: Ra, trechos: Sa };
},
_integrarFace: function (Ka, La, Ma, Na, Oa) {
var Pa = q(Ka.topo), Qa = F(Ka), Ra = [La, Ma];
Pa.forEach(function (Wa) {
[Wa.u0, Wa.u1].forEach(function (Xa) { if (Xa > La && Xa < Ma) Ra.push(Xa); });
if (Math.abs(Wa.b) > 1e-12) [(Na - Wa.a) / Wa.b, (Oa - Wa.a) / Wa.b].forEach(function (Xa) { if (Xa > La && Xa < Ma) Ra.push(Xa); });
});
Ra.sort(function (Wa, Xa) { return Wa - Xa; });
var Sa = this, Ta = 0;
function Ua(Wa) { return Math.max(0, Math.min(Pa.length ? Sa.topoEm(Ka, Wa) : Qa.y1, Na) - Oa); }
for (var Va = 0; Va + 1 < Ra.length; Va++) Ta += (Ra[Va + 1] - Ra[Va]) * (Ua(Ra[Va]) + Ua(Ra[Va + 1])) / 2;
return Ta;
},
_topoLajeCortado: function (Ka, La, Ma) {
var Na = F(Ka).y1, Oa = 0;
La.pecas.forEach(function (Pa) {
Ma.pecas.forEach(function (Qa) {
if (!(Qa.base < Na - 1e-6)) return;
var Ra = Q(Pa.poly, Qa.poly);
if (Qa.lin) {
if (Math.abs(Qa.lin.b) < 1e-12) { if (Qa.lin.a < Na - 1e-6) return; }
else {
var Sa = Qa.lin.f, Ta = [Sa.co, -Sa.si], Ua = Sa.co * Sa.cx - Sa.si * Sa.cz, Va = (Na - Qa.lin.a) / Qa.lin.b;
Ra = Ra.map(function (Xa) { return Qa.lin.b > 0 ? O(Xa, [-Ta[0], -Ta[1]], -(Va + Ua)) : O(Xa, Ta, Va + Ua); }).filter(function (Xa) { return Xa.length; });
}
} else if (Qa.topo < Na - 1e-6) return;
var Wa = R(Ra).A;
Pa.furos.concat(Qa.furos).forEach(function (Xa) { Ra.forEach(function (Ya) { Wa -= R(Q(Ya, Xa)).A; }); });
Oa += Math.max(0, Wa);
});
});
return Oa;
},
descontarUnioes: function (Ka) {
var La = q(Ka && Ka.caixas), Ma = {}, Na = {}, Oa = this, Pa = {}, Qa = [];
La.forEach(function (Ra, Sa) { if (Ra && Ra.id != null) { Ma[String(Ra.id)] = Ra; Na[String(Ra.id)] = Sa; } });
La.forEach(function (Ra) {
if (!Ra || !Ra.geoUnioes) return;
Object.keys(Ra.geoUnioes).forEach(function (Sa) {
var Ta = Ma[Sa]; if (!Ta) return;
var Ua = [String(Ra.id), Sa].sort().join("|"); if (Pa[Ua]) return; Pa[Ua] = 1;
Qa.push(Na[String(Ra.id)] <= Na[Sa] ? [Ra, Ta] : [Ta, Ra]);
});
});
Qa.forEach(function (Ra) {
var Sa = Ra[0], Ta = Ra[1];
if (Sa.tipo === "parede" && Ta.tipo === "parede") return;
var Ua = Oa.geoUniao(Sa, Ta), Va = Oa.parParedeLaje(Sa, Ta), Wa = Ua.unida != null ? Ua.unida : Va;
if (!Wa || (Va && !Ua.inverter)) return;
var Xa = Oa.quemCorta(Sa.tipo, Ta.tipo, Ua.inverter, true) === "a" ? Sa : Ta, Ya = Xa === Sa ? Ta : Sa;
var Za = Oa.solidoUniao(Ya), _a = Oa.solidoUniao(Xa);
if (!Za.ok || !_a.ok) { [Sa, Ta].forEach(function (mb) { (mb.avisosUniao = mb.avisosUniao || []).push("Unida a " + (mb === Sa ? Ta.id : Sa.id) + ": " + (Za.ok ? _a.motivo : Za.motivo)); }); return; }
var $a = Oa.volumeComum(Za, _a);
if (!($a > 1e-9)) { (Ya.uniaoGeo = Ya.uniaoGeo || []).push({ com: Xa.id, corta: false, volume: 0 }); (Xa.uniaoGeo = Xa.uniaoGeo || []).push({ com: Ya.id, corta: true, volume: 0 }); return; }
var ab = Ya._exato || null, bb = ab && m(ab.volume) ? ab.volume : b(Ya.volume, 0), cb = Math.max(0, bb - $a);
if (Ya.tipo === "parede") {
var db = b(Ya.espessura, 0), eb = { fora: 0, dentro: 0 }, fb = [];
[-1, 1].forEach(function (mb) {
var nb = (mb > 0) !== !!Ya.inverterFaces ? "dentro" : "fora", ob = Oa.faceCortada(Ya, mb, _a);
eb[nb] += ob.area; ob.trechos.forEach(function (pb) { pb.face = nb; fb.push(pb); });
});
var gb = ab && ab.faces ? ab.faces : (Ya.faces || { fora: 0, dentro: 0 });
var hb = Math.max(0, b(gb.fora, 0) - eb.fora), ib = Math.max(0, b(gb.dentro, 0) - eb.dentro);
Ya.volume = n(cb); Ya.area = n(db > 0 ? cb / db : 0);
if (Ya.faces) Ya.faces = { fora: n(hb), dentro: n(ib) };
(Ya.cortesFace = Ya.cortesFace || []).push({ com: Xa.id, fora: o(eb.fora), dentro: o(eb.dentro), trechos: fb });
if (ab) { ab.volume = cb; ab.area = db > 0 ? cb / db : 0; if (ab.faces) ab.faces = { fora: hb, dentro: ib }; } else p(Ya, { volume: cb, area: db > 0 ? cb / db : 0, faces: { fora: hb, dentro: ib } });
} else if (Ya.tipo === "laje") {
var jb = Oa._topoLajeCortado(Ya, Za, _a), kb = ab && m(ab.area) ? ab.area : b(Ya.area, 0), lb = Math.max(0, kb - jb);
Ya.volume = n(cb); Ya.area = n(lb);
if (ab) { ab.volume = cb; ab.area = lb; } else p(Ya, { volume: cb, area: lb });
} else {
Ya.volume = o(cb);
if (ab) ab.volume = cb; else p(Ya, { volume: cb });
if (Ya.massa != null && _[Ya.material] && _[Ya.material].rho) { Ya.massa = n(cb * _[Ya.material].rho); if (ab) ab.massa = cb * _[Ya.material].rho; }
}
(Ya.uniaoGeo = Ya.uniaoGeo || []).push({ com: Xa.id, corta: false, volume: o($a) });
(Xa.uniaoGeo = Xa.uniaoGeo || []).push({ com: Ya.id, corta: true, volume: o($a) });
});
return Ka;
}
};
a.BimArq = Ja;
if (typeof module !== "undefined" && module.exports) module.exports = Ja;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
