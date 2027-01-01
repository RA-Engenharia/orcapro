/*RA:69c3fc628b61ab4dce3c01c08db7b827:2f4fca8ee45dc392c97433c79fc18a0c*/
(function (a) {
"use strict";
var b = 109.3, c = 81.9, d = 299.2, e = 18.7;
var f = -0.62, g = 0.88;
var h = { w: 158, h: 160, cx: 79, cy: 75, meia: 48 };
var i = (g - f) / d;
function j(Na, Oa, Pa) { return [(Na - 1.5 * b) * i, f + Oa * i, (Pa - c / 2) * i]; }
var k = { frontal: "FRENTE", direita: "DIREITA", posterior: "FUNDOS", esquerda: "ESQUERDA", superior: "TOPO", inferior: "BASE" };
var l = {
frontal: { n: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] },
direita: { n: [1, 0, 0], u: [0, 0, -1], v: [0, 1, 0] },
posterior: { n: [0, 0, -1], u: [-1, 0, 0], v: [0, 1, 0] },
esquerda: { n: [-1, 0, 0], u: [0, 0, 1], v: [0, 1, 0] },
superior: { n: [0, 1, 0], u: [1, 0, 0], v: [0, 0, -1] },
inferior: { n: [0, -1, 0], u: [1, 0, 0], v: [0, 0, 1] }
};
var m = ["frontal", "direita", "posterior", "esquerda"];
var n = [{ sigla: "3D", nome: "Modelo" }, { sigla: "4D", nome: "Planejamento" }, { sigla: "5D", nome: "Orçamento" }, { sigla: "6D", nome: "Sustentabilidade" }, { sigla: "7D", nome: "Operação e manutenção" }];
var o = { base: 0.2875, bim: 0.625, fase: 0.272 };
var p = [[0, "#ffd528"], [0.16, "#fbd52c"], [0.22, "#e5d341"], [0.34, "#98cb5f"], [0.47, "#37c36d"], [0.5, "#2cc272"], [0.66, "#29b2b4"], [0.81, "#3f98f1"], [0.91, "#468fff"], [1, "#468fff"]];
var q = [[0, "#b8971c"], [0.16, "#b0941f"], [0.25, "#8f8f32"], [0.44, "#2f8748"], [0.56, "#1c8263"], [0.75, "#23709b"], [0.88, "#2b62b4"], [1, "#2a5cb0"]];
function r(Na, Oa, Pa, Qa) {
return { r: [Na[0], Na[4], Na[8], Na[1], Na[5], Na[9], Na[2], Na[6], Na[10]], dy: 0, cx: Oa, cy: Pa, h: Qa };
}
function s(Na) {
var Oa = Na.r;
return { r: [Oa[0], -Oa[1], Oa[2], Oa[3], -Oa[4], Oa[5], Oa[6], -Oa[7], Oa[8]], dx: Oa[1] * 2 * f, dy: Oa[4] * 2 * f, cx: Na.cx, cy: Na.cy, h: Na.h };
}
function t(Na, Oa) {
var Pa = Na.r;
return [Na.cx + (Pa[0] * Oa[0] + Pa[1] * Oa[1] + Pa[2] * Oa[2] + (Na.dx || 0)) * Na.h, Na.cy - (Pa[3] * Oa[0] + Pa[4] * Oa[1] + Pa[5] * Oa[2] + (Na.dy || 0)) * Na.h];
}
function u(Na, Oa) { var Pa = Na.r; return Pa[6] * Oa[0] + Pa[7] * Oa[1] + Pa[8] * Oa[2]; }
function v(Na, Oa) { var Pa = Na.r; return [(Pa[0] * Oa[0] + Pa[1] * Oa[1] + Pa[2] * Oa[2]) * Na.h, -(Pa[3] * Oa[0] + Pa[4] * Oa[1] + Pa[5] * Oa[2]) * Na.h]; }
function w(Na, Oa, Pa, Qa) {
var Ra = t(Na, Oa), Sa = t(Na, Pa), Ta = v(Na, Qa), Ua = Math.sqrt(Ta[0] * Ta[0] + Ta[1] * Ta[1]);
if (Ua < 1e-6) return [Ra[0], Ra[1], Sa[0], Sa[1]];
var Va = -Ta[1] / Ua, Wa = Ta[0] / Ua, Xa = (Sa[0] - Ra[0]) * Va + (Sa[1] - Ra[1]) * Wa;
return [Ra[0], Ra[1], Ra[0] + Va * Xa, Ra[1] + Wa * Xa];
}
var x = [1, 0, 0], y = [0, 1, 0], z = [0, 0, 1], A = [-1, 0, 0], B = [0, -1, 0], C = [0, 0, -1];
var D = Math.sqrt(d * d + 4 * b * b), E = [d / D, 2 * b / D, 0], F = [-d / D, -2 * b / D, 0];
function G(Na) { this.v = Na; this.l = []; }
G.prototype.poli = function (Na, Oa, Pa, Qa, Ra) {
if (Pa) { var Sa = u(this.v, Pa); if (Ra ? Sa >= -1e-6 : Sa <= 1e-6) return false; }
var Ta = { t: "poli", id: Na, p: [] }, Ua, Va;
for (Ua = 0; Ua < Oa.length; Ua++) Ta.p.push(t(this.v, Oa[Ua]));
for (Va in Qa) Ta[Va] = Qa[Va];
this.l.push(Ta); return true;
};
G.prototype.linha = function (Na, Oa, Pa) {
var Qa = { t: "linha", id: Na, p: [] }, Ra, Sa;
for (Ra = 0; Ra < Oa.length; Ra++) Qa.p.push(t(this.v, Oa[Ra]));
for (Sa in Pa) Qa[Sa] = Pa[Sa];
this.l.push(Qa);
};
G.prototype.grad = function (Na, Oa, Pa, Qa) { return { g: w(this.v, Na, Oa, Pa), s: Qa }; };
function H(Na, Oa) {
var Pa = Na.v, Qa = 1, Ra = [
{ id: "vidro-frente", n: z, p: [j(0, 0, c), j(b, 0, c), j(b, d / 2, c), j(0, d, c)], a: 0.26 },
{ id: "vidro-fundo", n: C, p: [j(b, 0, 0), j(0, 0, 0), j(0, d, 0), j(b, d / 2, 0)], a: 0.26 },
{ id: "vidro-esq", n: A, p: [j(0, 0, 0), j(0, 0, c), j(0, d, c), j(0, d, 0)], a: 0.36 },
{ id: "vidro-dir", n: x, p: [j(b, 0, c), j(b, 0, 0), j(b, d / 2, 0), j(b, d / 2, c)], a: 0.32 },
{ id: "vidro-pe", n: B, p: [j(0, 0, 0), j(b, 0, 0), j(b, 0, c), j(0, 0, c)], a: 0.12 }
];
var Sa = d / 3, Ta = 2 * d / 3, Ua = 2 * b / 3;
var Va = {
"vidro-frente": [[j(0, Sa, c), j(b, Sa, c)], [j(0, Ta, c), j(Ua, Ta, c)]],
"vidro-fundo": [[j(0, Sa, 0), j(b, Sa, 0)], [j(0, Ta, 0), j(Ua, Ta, 0)]],
"vidro-esq": [[j(0, Sa, 0), j(0, Sa, c)], [j(0, Ta, 0), j(0, Ta, c)]],
"vidro-dir": [[j(b, Sa, 0), j(b, Sa, c)]]
};
var Wa = 0.985 * d, Xa = 0.985 * d / 2;
var Ya = [[j(0, 0, c), j(0, Wa, c), z, A], [j(0, 0, 0), j(0, Wa, 0), C, A], [j(b, 0, c), j(b, Xa, c), z, x], [j(b, 0, 0), j(b, Xa, 0), C, x],
[j(0, 0, c), j(b, 0, c), z, B], [j(0, 0, 0), j(b, 0, 0), C, B], [j(0, 0, 0), j(0, 0, c), A, B], [j(b, 0, 0), j(b, 0, c), x, B]];
function Za(_a) {
for (var $a = 0; $a < Ra.length; $a++) {
var ab = Ra[$a], bb = _a
? { cor: "#5aa9f5", a: ab.a * 0.55 * Oa }
: { cor: "#7cc0ff", a: ab.a * Oa };
if (!Na.poli(ab.id + (_a ? "-tras" : ""), ab.p, ab.n, bb, _a)) continue;
var cb = Va[ab.id] || [];
for (Qa = 0; Qa < cb.length; Qa++) Na.linha(ab.id + "-junta", cb[Qa], { tr: _a ? "#8fd0ff" : "#b5e0ff", la: _a ? 0.6 : 0.9, ta: (_a ? 0.3 : 0.75) * Oa });
}
for (var db = 0; db < Ya.length; db++) {
var eb = u(Pa, Ya[db][2]) > 1e-6 || u(Pa, Ya[db][3]) > 1e-6; if (eb === _a) continue;
Na.linha("vidro-aresta", [Ya[db][0], Ya[db][1]], _a ? { tr: "#8fd0ff", la: 0.7, ta: 0.42 * Oa } : { por: "#1c5590", tr: "#c4e8ff", la: 1.1, ta: 0.95 * Oa });
}
}
Za(true); Za(false);
}
function I(Na, Oa, Pa, Qa, Ra) {
for (var Sa = 0; Sa < Qa.length; Sa++) if (u(Na.v, Qa[Sa][2]) < 0 && u(Na.v, Qa[Sa][3]) < 0) Na.linha(Oa, [Pa[Qa[Sa][0]], Pa[Qa[Sa][1]]], Ra);
}
function J(Na, Oa) {
var Pa = c + e, Qa = 0.95 * Oa;
Na.poli("viga-pe", [j(2 * b, 0, 0), j(3 * b, 0, 0), j(3 * b, 0, Pa), j(2 * b, 0, Pa)], B, { cor: "#1f4c9c", a: Qa });
Na.poli("viga-baixo", [j(0, d, 0), j(0, d, Pa), j(2 * b, 0, Pa), j(2 * b, 0, 0)], F, { gr: Na.grad(j(0, d, 0), j(2 * b, 0, 0), z, q), a: Qa });
Na.poli("viga-cima", [j(b, d, 0), j(3 * b, 0, 0), j(3 * b, 0, Pa), j(b, d, Pa)], E, { gr: Na.grad(j(b, d, 0), j(3 * b, 0, 0), z, p), a: Qa, luz: 0.10 });
Na.poli("viga-fundo", [j(b, d, 0), j(0, d, 0), j(2 * b, 0, 0), j(3 * b, 0, 0)], C, { gr: Na.grad(j(0, d, 0), j(0, 0, 0), x, p), a: Qa });
Na.poli("viga-frente", [j(0, d, Pa), j(b, d, Pa), j(3 * b, 0, Pa), j(2 * b, 0, Pa)], z, { gr: Na.grad(j(0, d, Pa), j(0, 0, Pa), x, p), a: Qa });
Na.poli("viga-topo", [j(0, d, 0), j(b, d, 0), j(b, d, c), j(0, d, c)], y, { cor: "#fbeebb", a: Qa, tr: "#ffffff", la: 0.6, ta: 0.7 * Oa });
Na.poli("viga-quina", [j(0, d, c), j(b, d, c), j(b, d, Pa), j(0, d, Pa)], y, { cor: "#ffe600", a: 0.97 * Oa });
if (Na.brilho > 0 && Na.brilho < 1) K(Na, Pa);
I(Na, "viga-dentro", [j(0, d, 0), j(b, d, 0), j(3 * b, 0, 0), j(2 * b, 0, 0), j(0, d, Pa), j(b, d, Pa), j(3 * b, 0, Pa), j(2 * b, 0, Pa)],
[[0, 3, C, F], [1, 2, C, E], [2, 3, C, B], [4, 7, z, F], [5, 6, z, E], [6, 7, z, B], [2, 6, B, E], [3, 7, B, F]], { tr: "#ffffff", la: 0.8, ta: 0.26 * Oa });
}
function K(Na, Oa) {
var Pa = [], Qa, Ra = -0.25 + 1.5 * Na.brilho;
for (Qa = 0; Qa <= 10; Qa++) Pa.push([Qa / 10, "rgba(255,255,255," + (0.85 * Math.max(0, 1 - Math.abs(Qa / 10 - Ra) / 0.22)).toFixed(3) + ")"]);
Na.poli("lampejo", [j(b, d, 0), j(3 * b, 0, 0), j(3 * b, 0, Oa), j(b, d, Oa)], E, { gr: Na.grad(j(b, d, 0), j(3 * b, 0, 0), z, Pa), a: 0.8 });
Na.poli("lampejo", [j(b, d, 0), j(0, d, 0), j(2 * b, 0, 0), j(3 * b, 0, 0)], C, { gr: Na.grad(j(0, d, 0), j(0, 0, 0), x, Pa), a: 0.8 });
Na.poli("lampejo", [j(0, d, Oa), j(b, d, Oa), j(3 * b, 0, Oa), j(2 * b, 0, Oa)], z, { gr: Na.grad(j(0, d, Oa), j(0, 0, Oa), x, Pa), a: 0.8 });
}
function L(Na, Oa) {
var Pa = 2 * b, Qa = 3 * b, Ra = 0.95 * Oa, Sa, Ta, Ua;
var Va = { tr: "#8298b8", la: 0.8, ta: 0.75 * Oa }, Wa = { tr: "#6f8bb3", la: 0.7, ta: 0.8 * Oa };
function Xa(Za) { for (Sa = 1; Sa < 5; Sa++) { Ta = d * Sa / 5; Ua = Math.max(Pa, b + 2 * b * (1 - Sa / 5)); Na.linha("branco-junta", [j(Ua, Ta, Za), j(Qa, Ta, Za)], Va); } }
if (Na.poli("branco-dir", [j(Qa, 0, c), j(Qa, 0, 0), j(Qa, d, 0), j(Qa, d, c)], x, { gr: Na.grad(j(Qa, d, 0), j(Qa, 0, 0), z, [[0, "#c3d5ec"], [1, "#8facd2"]]), a: Ra, tr: Wa.tr, la: Wa.la, ta: Wa.ta })) {
for (Sa = 1; Sa < 5; Sa++) Na.linha("branco-junta", [j(Qa, d * Sa / 5, 0), j(Qa, d * Sa / 5, c)], Va);
}
if (Na.poli("branco-esq", [j(Pa, d / 2, 0), j(Pa, d / 2, c), j(Pa, d, c), j(Pa, d, 0)], A, { gr: Na.grad(j(Pa, d, 0), j(Pa, d / 2, 0), z, [[0, "#b9cde8"], [0.55, "#bcd3c9"], [1, "#8fcfa6"]]), a: Ra, tr: Wa.tr, la: Wa.la, ta: Wa.ta })) {
for (Sa = 3; Sa < 5; Sa++) Na.linha("branco-junta", [j(Pa, d * Sa / 5, 0), j(Pa, d * Sa / 5, c)], Va);
}
if (Na.poli("branco-fundo", [j(Qa, 0, 0), j(Pa, d / 2, 0), j(Pa, d, 0), j(Qa, d, 0)], C, { gr: Na.grad(j(Pa, d, 0), j(Pa, 0, 0), x, [[0, "#f7faff"], [1, "#d5e1f0"]]), a: Ra, tr: Wa.tr, la: Wa.la, ta: Wa.ta })) {
Xa(0);
}
if (Na.poli("branco-frente", [j(Pa, d / 2, c), j(Qa, 0, c), j(Qa, d, c), j(Pa, d, c)], z, { gr: Na.grad(j(Pa, d, c), j(Pa, 0, c), x, [[0, "#ffffff"], [1, "#e1eaf5"]]), a: Ra, tr: Wa.tr, la: Wa.la, ta: Wa.ta })) {
Xa(c);
Na.poli("branco-sombra", [j(Pa, d / 2, c), j(Qa, 0, c), j(Qa, 0.30 * d, c), j(Pa, 0.80 * d, c)], null, { gr: Na.grad(j(Qa, 0, c), j(Qa, 0.30 * d, c), [2 * b, -d, 0], [[0, "rgba(20,52,104,.42)"], [0.4, "rgba(40,90,170,.14)"], [1, "rgba(70,143,255,0)"]]), a: Oa });
}
Na.poli("branco-topo", [j(Pa, d, 0), j(Qa, d, 0), j(Qa, d, c), j(Pa, d, c)], y, { cor: "#ffffff", a: Ra, tr: Wa.tr, la: Wa.la, ta: Wa.ta });
I(Na, "branco-dentro", [j(Pa, d, 0), j(Qa, d, 0), j(Qa, 0, 0), j(Pa, d / 2, 0), j(Pa, d, c), j(Qa, d, c), j(Qa, 0, c), j(Pa, d / 2, c)],
[[1, 2, C, x], [0, 3, C, A], [5, 6, z, x], [4, 7, z, A], [0, 1, C, y], [4, 5, z, y]], { tr: "#5f86bb", la: 0.7, ta: 0.24 * Oa });
if (Na.acesa) M(Na, Na.acesa, Oa);
if (Na.fases) { var Ya = O(Na); for (Sa = 0; Sa < Ya.length; Sa++) Na.l.push(Ya[Sa]); }
}
function M(Na, Oa, Pa) {
var Qa = Oa.i, Ra = d / 5, Sa = 2 * b, Ta = 3 * b, Ua = Ra * Qa, Va = Ra * (Qa + 1), Wa = Math.max(Ua, d / 2), Xa = { cor: Oa.cor, a: 0.62 * Pa, tr: "#ffffff", la: 1.3, ta: Pa };
function Ya(_a) { return Math.max(Sa, b + 2 * b * (1 - _a / d)); }
function Za(_a) { var $a = [j(Ya(Ua), Ua, _a), j(Ta, Ua, _a), j(Ta, Va, _a), j(Ya(Va), Va, _a)]; if (Qa === 2) $a.push(j(Sa, d / 2, _a)); return $a; }
Na.poli("acesa", [j(Ta, Ua, 0), j(Ta, Ua, c), j(Ta, Va, c), j(Ta, Va, 0)], x, Xa);
if (Qa > 0) { Na.poli("acesa", Za(c), z, Xa); Na.poli("acesa", Za(0), C, Xa); }
if (Qa > 1) Na.poli("acesa", [j(Sa, Wa, 0), j(Sa, Wa, c), j(Sa, Va, c), j(Sa, Va, 0)], A, Xa);
if (Qa === 4) Na.poli("acesa", [j(Sa, d, 0), j(Ta, d, 0), j(Ta, d, c), j(Sa, d, c)], y, Xa);
}
function N(Na) { var Oa = X(Na); return { az: 360 * Oa, fase: Math.min(4, Math.floor(Oa * 5)) }; }
function O(Na) {
var Oa = Na.v, Pa = [], Qa, Ra, Sa, Ta = c / 2, Ua = d / 5;
function Va(Wa, Xa, Ya, Za, _a) {
var $a = l[Wa], ab = u(Oa, $a.n), bb = Na.fases(Xa); if (ab <= 0.10 || bb <= 0.01) return;
var cb = Wa === "superior" ? wa(Oa.r, Na.quad) : -1;
var db = t(Oa, Ya), eb = 1 + 0.9 * (1 - bb), fb = v(Oa, cb < 0 ? $a.u : xa[cb]), gb = v(Oa, cb < 0 ? $a.v : ya[cb]), hb = Oa.h, ib = _a || 1;
Pa.push({ t: "texto", id: "fase-" + n[Xa].sigla, cubo: Xa, face: Wa, s: n[Xa].sigla, m: [fb[0] / hb * eb * ib, fb[1] / hb * eb * ib, -gb[0] / hb * eb, -gb[1] / hb * eb, db[0], db[1]], px: hb * o.fase * Za, cor: "#0c2b57", a: bb * Ba(ab, 0.10, 0.26) });
}
for (Qa = 0; Qa < 5; Qa++) {
Ra = Ua * (Qa + 0.5);
Va("direita", Qa, j(3 * b, Ra, Ta), 1, 0.94);
if (Qa > 2) Va("esquerda", Qa, j(2 * b, Ra, Ta), 1, 0.94);
if (Qa > 1) { Sa = Qa === 2 ? 2.56 * b : 2.5 * b; Va("frontal", Qa, j(Sa, Ra, c), 1); Va("posterior", Qa, j(Sa, Ra, 0), 1); }
if (Qa === 1) { Va("frontal", Qa, j(2.72 * b, Ra + 0.12 * Ua, c), 0.76); Va("posterior", Qa, j(2.72 * b, Ra + 0.12 * Ua, 0), 0.76); }
}
Va("superior", 4, j(2.5 * b, d, Ta), 1);
return Pa;
}
function P(Na, Oa, Pa) {
var Qa, Ra, Sa = d / 5, Ta, Ua = -1;
function Va(Xa) { var Ya = false, Za, _a, $a, ab; for ($a = 0, ab = 3; $a < 4; ab = $a++) { Za = t(Na, Xa[$a]); _a = t(Na, Xa[ab]); if ((Za[1] > Pa) !== (_a[1] > Pa) && Oa < (_a[0] - Za[0]) * (Pa - Za[1]) / (_a[1] - Za[1]) + Za[0]) Ya = !Ya; } return Ya; }
for (Qa = 0; Qa < 5; Qa++) {
Ta = [j(2 * b, Sa * Qa, 0), j(3 * b, Sa * Qa, 0), j(3 * b, Sa * Qa, c), j(2 * b, Sa * Qa, c), j(2 * b, Sa * (Qa + 1), 0), j(3 * b, Sa * (Qa + 1), 0), j(3 * b, Sa * (Qa + 1), c), j(2 * b, Sa * (Qa + 1), c)];
var Wa = [[x, 1, 2, 6, 5], [A, 0, 3, 7, 4], [z, 3, 2, 6, 7], [C, 0, 1, 5, 4], [y, 4, 5, 6, 7]];
for (Ra = 0; Ra < 5; Ra++) if (u(Na, Wa[Ra][0]) > 0.05 && (Ra !== 4 || Qa === 4) && Va([Ta[Wa[Ra][1]], Ta[Wa[Ra][2]], Ta[Wa[Ra][3]], Ta[Wa[Ra][4]]])) { Ua = Qa; break; }
if (Ua >= 0) break;
}
return Ua < 0 ? null : n[Ua];
}
function Q(Na, Oa) {
var Pa = u(Na.v, E) > 0;
if (Pa) { H(Na, Oa); J(Na, Oa); L(Na, Oa); }
else { L(Na, Oa); J(Na, Oa); H(Na, Oa); }
}
var R = { n: 4, lado: 1.30, folga: 0.12, alta: 1.18 };
var S = { chega: 950, monta: 2600, brilho: 620, gesto: 1500, sozinho: 900, quadro: 64, volta: 7000 };
var T = 0.20, U = 0.075;
function V(Na) {
if (Na.vez < 20) return 0.07 + 0.15 * Na.vez / 19;
if (Na.vez < 44) return 0.21 + 0.17 * (Na.vez - 20) / 23;
return 0.38 + U * Na.alvo.cubo + 0.006 * Na.alvo.ordem;
}
function W(Na, Oa) { return X((Na - 0.585 - U * Oa) / 0.055); }
function X(Na) { Na = Na < 0 ? 0 : (Na > 1 ? 1 : Na); return Na * Na * (3 - 2 * Na); }
function Y(Na) { Na = Na < 0 ? 0 : (Na > 1 ? 1 : Na); return 1 - Math.pow(1 - Na, 3); }
function Z(Na) { Na = Na < 0 ? 0 : (Na > 1 ? 1 : Na); return 1 + 2.35 * Math.pow(Na - 1, 3) + 1.35 * Math.pow(Na - 1, 2); }
function _(Na) { var Oa = Math.sqrt(Na[0] * Na[0] + Na[1] * Na[1] + Na[2] * Na[2]) || 1; return [Na[0] / Oa, Na[1] / Oa, Na[2] / Oa]; }
function $(Na, Oa, Pa) {
var Qa = Math.cos(Pa), Ra = Math.sin(Pa), Sa = (Oa[0] * Na[0] + Oa[1] * Na[1] + Oa[2] * Na[2]) * (1 - Qa);
return [Na[0] * Qa + (Oa[1] * Na[2] - Oa[2] * Na[1]) * Ra + Oa[0] * Sa, Na[1] * Qa + (Oa[2] * Na[0] - Oa[0] * Na[2]) * Ra + Oa[1] * Sa, Na[2] * Qa + (Oa[0] * Na[1] - Oa[1] * Na[0]) * Ra + Oa[2] * Sa];
}
function aa(Na) { var Oa = parseInt(Na.slice(1), 16); return [Oa >> 16, (Oa >> 8) & 255, Oa & 255]; }
function ba(Na, Oa, Pa) { return [Na[0] + (Oa[0] - Na[0]) * Pa, Na[1] + (Oa[1] - Na[1]) * Pa, Na[2] + (Oa[2] - Na[2]) * Pa]; }
function ca(Na) { return "rgb(" + Math.round(Na[0]) + "," + Math.round(Na[1]) + "," + Math.round(Na[2]) + ")"; }
function da(Na, Oa) {
if (Oa <= Na[0][0]) return aa(Na[0][1]);
for (var Pa = 1; Pa < Na.length; Pa++) if (Oa <= Na[Pa][0]) return ba(aa(Na[Pa - 1][1]), aa(Na[Pa][1]), (Oa - Na[Pa - 1][0]) / (Na[Pa][0] - Na[Pa - 1][0]));
return aa(Na[Na.length - 1][1]);
}
function ea(Na, Oa) { var Pa = Math.sin(Na * 127.1 + Oa * 311.7) * 43758.5453; return Pa - Math.floor(Pa); }
var fa = [[0, 3, 3, -0.95, 0.34, -0.06], [3, 3, 0, 0.10, 0.12, -0.95], [3, 0, 3, 0.22, 0.02, 0.95], [0, 1, 3, -0.95, 0, 0.12], [3, 0, 0, 0.95, 0.02, -0.12], [0, 0, 0, -0.15, 0.02, -0.95]];
function ga() {
var Na = [], Oa, Pa, Qa, Ra;
function Sa(Ya, Za, _a, $a, ab, bb, cb, db) {
var eb = [], fb; for (fb = 0; fb < 8; fb++) eb.push(j($a[fb & 3][0], $a[fb & 3][1], (ab + (fb >> 2)) * bb / 2));
Na.push({ peca: Ya, cubo: Za, ordem: _a, cor: cb, a: db, p: eb });
}
function Ta(Ya, Za) { var _a = Ya * b / 2; return [_a, d * (1 - _a / (2 * b)) * Za / 5]; }
for (Pa = 0; Pa < 5; Pa++) for (Oa = 0; Oa < 2; Oa++) for (Qa = 0; Qa < 2; Qa++) Sa(0, 0, Pa * 4 + Oa * 2 + Qa, [Ta(Oa, Pa), Ta(Oa + 1, Pa), Ta(Oa, Pa + 1), Ta(Oa + 1, Pa + 1)], Qa, c, aa("#7cc0ff"), 0.34);
function Ua(Ya, Za) { return [2 * b * Za / 6 + Ya * b / 2, d * (1 - Za / 6)]; }
for (Pa = 0; Pa < 6; Pa++) for (Oa = 0; Oa < 2; Oa++) for (Qa = 0; Qa < 2; Qa++) Sa(1, 0, Pa * 4 + Oa * 2 + Qa, [Ua(Oa, Pa + 1), Ua(Oa + 1, Pa + 1), Ua(Oa, Pa), Ua(Oa + 1, Pa)], Qa, c + e, da(p, (Pa + 0.5) / 6), 0.95);
var Va = 2.6, Wa = [[[[3, 0], [3, 0], [2.6, 1], [3, 1]]], [[[2.6, 1], [Va + 0.2, 1], [2.2, 2], [Va, 2]], [[Va + 0.2, 1], [3, 1], [Va, 2], [3, 2]]],
[[[2.2, 2], [Va, 2], [2, 2.5], [Va, 2.5]], [[2, 2.5], [Va, 2.5], [2, 3], [Va, 3]], [[Va, 2], [3, 2], [Va, 3], [3, 3]]],
[[[2, 3], [Va, 3], [2, 4], [Va, 4]], [[Va, 3], [3, 3], [Va, 4], [3, 4]]], [[[2, 4], [Va, 4], [2, 5], [Va, 5]], [[Va, 4], [3, 4], [Va, 5], [3, 5]]]];
function Xa(Ya) { return [Ya[0] * b, Ya[1] * d / 5]; }
for (Pa = 0; Pa < 5; Pa++) for (Oa = 0; Oa < Wa[Pa].length; Oa++) for (Qa = 0; Qa < 2; Qa++) { Ra = Wa[Pa][Oa]; Sa(2, Pa, Oa * 2 + Qa, [Xa(Ra[0]), Xa(Ra[1]), Xa(Ra[2]), Xa(Ra[3])], Qa, c, aa("#eef4fc"), 0.95); }
return Na;
}
var ha = null;
function ia() {
if (ha) return ha;
var Na = R.n, Oa = R.lado / Na, Pa = [], Qa = ga(), Ra = [[], [], []], Sa, Ta, Ua, Va, Wa, Xa, Ya = 0;
for (Sa = 0; Sa < Na; Sa++) for (Ta = 0; Ta < Na; Ta++) for (Ua = 0; Ua < Na; Ua++) {
Va = Pa.length;
Xa = 0.06 + 0.60 * (1 - Ta / (Na - 1)) + 0.30 * Sa / (Na - 1) + 0.08 * (1 - Ua / (Na - 1)) + (ea(Va, 1) - 0.5) * 0.16;
Pa.push({ m: Va, i: Sa, j: Ta, k: Ua, r: Oa * (1 - R.folga) / 2, cor: da(p, Xa), solto: null,
casa: [(Sa + 0.5) * Oa - R.lado / 2, f + (Ta + 0.5) * Oa, (Ua + 0.5) * Oa - R.lado / 2], c: null, atraso: ea(Va, 2) });
}
for (Sa = 0; Sa < fa.length; Sa++) { Xa = fa[Sa]; Pa[(Xa[0] * Na + Xa[1]) * Na + Xa[2]].solto = [Xa[3] * Oa, Xa[4] * Oa, Xa[5] * Oa]; }
for (Sa = 0; Sa < Pa.length; Sa++) Ra[Sa < 20 ? 0 : (Sa < 44 ? 1 : 2)].push(Pa[Sa]);
Ra[0].sort(ja); Ra[1].sort(ka); Ra[2].sort(ja);
for (Sa = 0; Sa < 3; Sa++) for (Ta = 0; Ta < Ra[Sa].length; Ta++) { Wa = Ra[Sa][Ta]; Wa.vez = Ya; Wa.alvo = Qa[Ya]; Ya++; }
for (Sa = 0; Sa < Pa.length; Sa++) {
Wa = Pa[Sa]; Wa.c = Wa.solto ? [Wa.casa[0] + Wa.solto[0], Wa.casa[1] + Wa.solto[1], Wa.casa[2] + Wa.solto[2]] : Wa.casa;
Xa = [0, 0, 0]; for (Ta = 0; Ta < 8; Ta++) for (Ua = 0; Ua < 3; Ua++) Xa[Ua] += Wa.alvo.p[Ta][Ua] / 8;
Wa.fim = Xa; Wa.forma = []; for (Ta = 0; Ta < 8; Ta++) Wa.forma.push([Wa.alvo.p[Ta][0] - Xa[0], Wa.alvo.p[Ta][1] - Xa[1], Wa.alvo.p[Ta][2] - Xa[2]]);
Wa.eixo = _([ea(Sa, 3) - 0.5, ea(Sa, 4) * 0.8 + 0.3, ea(Sa, 5) - 0.5]);
Wa.de = _([Wa.casa[0] + (ea(Sa, 6) - 0.5) * 0.5, Math.max(0.05, Wa.casa[1] + 0.25 + (ea(Sa, 7) - 0.3) * 0.6), Wa.casa[2] + (ea(Sa, 8) - 0.5) * 0.5]);
Wa.tomba = (ea(Sa, 9) - 0.5) * 1.3;
}
return (ha = Pa);
}
function ja(Na, Oa) { return Na.j - Oa.j || Na.i - Oa.i || Na.k - Oa.k; }
function ka(Na, Oa) { return Oa.j - Na.j || Na.i - Oa.i || Na.k - Oa.k; }
function la(Na, Oa, Pa) {
var Qa = Y(Oa / 0.18), Ra = X((Oa - V(Na)) / T), Sa = 0.9 * Oa, Ta = Math.cos(Sa), Ua = Math.sin(Sa);
var Va = Na.c[0] * (1 + 0.42 * Qa), Wa = Na.c[2] * (1 + 0.42 * Qa), Xa = [Va * Ta + Wa * Ua, f + (Na.c[1] - f) * (1 + 0.16 * Qa) + 0.07 * Qa, Wa * Ta - Va * Ua];
var Ya = 1 - 0.24 * Qa, Za = Qa * (1 - Ra) * Na.tomba + 2 * Math.PI * Ra, _a = 0.93, $a, ab, bb, cb, db = [];
if (Pa < 1) {
$a = Z((Pa - 0.45 * Na.atraso) / 0.55);
Xa = [Xa[0] + Na.de[0] * (1 - $a), Xa[1] + Na.de[1] * (1 - $a), Xa[2] + Na.de[2] * (1 - $a)];
Ya *= Math.max(0.05, Math.min(1, 0.35 + 0.65 * $a)); Za += (1 - $a) * 2.4; _a *= X($a * 1.6 + 0.12);
if (Pa <= 0) _a = 0;
}
Xa = [Xa[0] + (Na.fim[0] - Xa[0]) * Ra, Xa[1] + (Na.fim[1] - Xa[1]) * Ra + Math.sin(Math.PI * Ra) * 0.16, Xa[2] + (Na.fim[2] - Xa[2]) * Ra];
cb = Na.r * Ya;
for (ab = 0; ab < 8; ab++) {
bb = ba([ab & 1 ? cb : -cb, ab & 2 ? cb : -cb, ab & 4 ? cb : -cb], Na.forma[ab], Ra);
if (Za) bb = $(bb, Na.eixo, Za);
db.push([Xa[0] + bb[0], Xa[1] + bb[1], Xa[2] + bb[2]]);
}
return { b: Na, c: Xa, v: db, voo: Ra, cor: ba(Na.cor, Na.alvo.cor, Ra), a: _a + (Na.alvo.a - _a) * X(Ra * 2 - 1) };
}
var ma = [[1, 3, 7, 5], [0, 4, 6, 2], [2, 6, 7, 3], [0, 1, 5, 4], [4, 5, 7, 6], [0, 2, 3, 1]];
var na = { 0: "direita", 1: "esquerda", 4: "frontal", 5: "posterior" };
var oa = _([-0.42, 0.78, 0.46]);
function pa(Na, Oa, Pa, Qa) {
var Ra = Na.v, Sa = Ra.r, Ta = ia(), Ua = [], Va = [], Wa, Xa, Ya, Za, _a, $a, ab, bb, cb, db, eb, fb, gb = Pa <= 0, hb = R.lado / 2 - R.lado / R.n * R.folga / 2;
function ib(lb) { for (var mb in na) { var nb = l[na[mb]].n; if (u(Ra, nb) > 1e-6 && nb[0] * lb.c[0] + nb[2] * lb.c[2] > hb - 0.02) return true; } return false; }
for (Wa = 0; Wa < Ta.length; Wa++) {
Za = la(Ta[Wa], Pa, Qa); Za.z = Sa[6] * Za.c[0] + Sa[7] * Za.c[1] + Sa[8] * Za.c[2];
if (gb && Ta[Wa].solto && ib(Za)) Va.push(Za); else Ua.push(Za);
}
function jb(lb, mb) { return lb.z - mb.z || lb.b.m - mb.b.m; }
Ua.sort(jb); Va.sort(jb);
if (gb) Ua = Ua.concat([null], Va);
else if (Na.fases) {
var kb = [-9, -9, -9, -9, -9];
for (Wa = 0; Wa < Ta.length; Wa++) if (Ta[Wa].alvo.peca === 2) { Za = Ta[Wa].fim; kb[Ta[Wa].alvo.cubo] = Math.max(kb[Ta[Wa].alvo.cubo], Sa[6] * Za[0] + Sa[7] * Za[1] + Sa[8] * Za[2]); }
Ua = Ua.concat(O(Na).map(function (lb) { lb.z = kb[lb.cubo] + 1e-4; return lb; })).sort(function (lb, mb) { return lb.z - mb.z; });
}
for (Wa = 0; Wa < Ua.length; Wa++) {
Za = Ua[Wa];
if (!Za) { ra(Na, Oa, Qa, hb); continue; }
if (Za.t) { Za.a *= Oa; Na.l.push(Za); continue; }
if (Za.a * Oa < 0.01) continue;
for (Xa = 0; Xa < 6; Xa++) {
_a = ma[Xa]; $a = Za.v[_a[0]]; ab = Za.v[_a[1]]; bb = Za.v[_a[2]]; cb = Za.v[_a[3]];
db = [(bb[1] - $a[1]) * (cb[2] - ab[2]) - (bb[2] - $a[2]) * (cb[1] - ab[1]), (bb[2] - $a[2]) * (cb[0] - ab[0]) - (bb[0] - $a[0]) * (cb[2] - ab[2]), (bb[0] - $a[0]) * (cb[1] - ab[1]) - (bb[1] - $a[1]) * (cb[0] - ab[0])];
if (Sa[6] * db[0] + Sa[7] * db[1] + Sa[8] * db[2] <= 1e-9) continue;
db = _(db); eb = 0; for (Ya = 0; Ya < 3; Ya++) eb += (Sa[3 * Ya] * db[0] + Sa[3 * Ya + 1] * db[1] + Sa[3 * Ya + 2] * db[2]) * oa[Ya];
fb = eb > 0.45 ? ba(Za.cor, [255, 255, 255], (eb - 0.45) * 0.62) : ba(Za.cor, [10, 34, 78], (0.45 - eb) * 0.46);
Na.l.push({ t: "poli", id: "bloco", p: [t(Ra, $a), t(Ra, ab), t(Ra, bb), t(Ra, cb)], cor: ca(fb), a: Za.a * Oa, tr: ca(ba(fb, [255, 255, 255], 0.55)), la: 0.7, ta: 0.75 * Za.a * Oa * (1 - 0.6 * Za.voo) });
if (!gb && Oa > 0.9 && na[Xa]) sa(Na, Za, Xa, Pa, Qa, hb);
}
}
}
function qa(Na, Oa, Pa, Qa) {
var Ra = l[Oa], Sa = v(Na.v, Ra.u), Ta = v(Na.v, Ra.v), Ua = Na.v.h, Va = t(Na.v, [Ra.n[0] * Pa + Qa[0], f + R.lado / 2 + Qa[1], Ra.n[2] * Pa + Qa[2]]);
return [Sa[0] / Ua, Sa[1] / Ua, -Ta[0] / Ua * R.alta, -Ta[1] / Ua * R.alta, Va[0], Va[1]];
}
function ra(Na, Oa, Pa, Qa) {
var Ra = X((Pa - 0.70) / 0.30) * Oa, Sa, Ta; if (Ra < 0.02) return;
for (Sa in na) {
Ta = u(Na.v, l[na[Sa]].n); if (Ta <= 0.02) continue;
Na.l.push({ t: "texto", id: "bim-" + na[Sa], s: "BIM", m: qa(Na, na[Sa], Qa, [0, 0, 0]), px: Na.v.h * o.bim, cor: "#ffffff", a: Ra * Ba(Ta, 0.05, 0.22), halo: "rgba(10,38,84,.55)", lh: 1.6 });
}
}
function sa(Na, Oa, Pa, Qa, Ra, Sa) {
var Ta = na[Pa], Ua = l[Ta].n, Va = Oa.b, Wa = ma[Pa], Xa = (1 - X(Qa / 0.13)) * X((Ra - 0.70) / 0.30);
if (Xa < 0.02 || Math.abs(Ua[0] * Va.casa[0] + Ua[2] * Va.casa[2] + Va.r - Sa) > 1e-6) return;
Na.l.push({ t: "letras", id: "bim-" + Ta, s: "BIM", p: [t(Na.v, Oa.v[Wa[0]]), t(Na.v, Oa.v[Wa[1]]), t(Na.v, Oa.v[Wa[2]]), t(Na.v, Oa.v[Wa[3]])],
m: qa(Na, Ta, Sa, [Oa.c[0] - Va.casa[0], Oa.c[1] - Va.casa[1], Oa.c[2] - Va.casa[2]]), px: Na.v.h * o.bim, cor: "#ffffff", a: Xa });
}
function ta(Na, Oa, Pa) {
var Qa = Pa.montagem == null ? 1 : Pa.montagem, Ra = Pa.entrada == null ? 1 : Pa.entrada, Sa;
if (Qa < 1) {
pa(Na, Oa * (1 - X((Qa - 0.95) / 0.05)), Qa, Ra);
Sa = X((Qa - 0.905) / 0.07); if (Sa < 0.01) return;
Oa *= Sa;
}
Q(Na, Oa);
}
var ua = Math.cos(3 * Math.PI / 180);
function va() { this.fase = "espera"; this.t = 0; this.ult = 0; this.rep = null; this.ges = -1e9; this.preso = false; this.pede = false; this.ini = 0; this.vez = -1e9; }
va.prototype.entrar = function (Na) { this.fase = "chega"; this.t = 0; this.ult = Na; this.rep = null; this.ges = -1e9; this.preso = false; this.pede = false; this.vez = -1e9; };
va.prototype.sair = function () { this.fase = "espera"; };
va.prototype.gesto = function (Na, Oa) { this.ges = Na; this.preso = !!Oa; };
va.prototype.girou = function (Na, Oa) {
if (this.fase !== "cubo" && this.fase !== "chega") return false;
if (!this.rep) { this.rep = Na.slice(0); this.vez = Oa; this.ini = Oa; return false; }
var Pa = 0, Qa; for (Qa = 0; Qa < 9; Qa++) Pa += this.rep[Qa] * Na[Qa];
if (Oa - this.vez > 250) this.ini = Oa;
this.vez = Oa;
var Ra = this.preso || Oa - this.ges < S.gesto || Oa - this.ini > S.sozinho;
if (!Ra) { if (Oa - this.ini < 1) this.rep = Na.slice(0); return false; }
if ((Pa - 1) / 2 > ua) return false;
if (this.fase === "chega") { this.pede = true; return false; }
this.fase = "monta"; this.t = 0; this.ult = Oa; return true;
};
va.prototype.quadro = function (Na) {
var Oa = Math.max(0, Math.min(S.quadro, Na - this.ult)), Pa = { montagem: 1, entrada: 1, brilho: 0, anima: false }; this.ult = Na;
if (this.fase === "espera") { Pa.montagem = 0; Pa.entrada = 0; return Pa; }
if (this.fase === "logo") return Pa;
if (this.fase === "cubo") { Pa.montagem = 0; return Pa; }
this.t += Oa;
if (this.fase === "chega") {
if (this.t < S.chega) { Pa.montagem = 0; Pa.entrada = this.t / S.chega; Pa.anima = true; return Pa; }
Pa.montagem = 0;
if (this.pede) { this.pede = false; this.fase = "monta"; this.t = 0; Pa.anima = true; } else this.fase = "cubo";
return Pa;
}
if (this.t >= S.monta + S.brilho) { this.fase = "logo"; return Pa; }
Pa.anima = true; Pa.montagem = Math.min(1, this.t / S.monta); Pa.brilho = Math.max(0, (this.t - 0.94 * S.monta) / (0.06 * S.monta + S.brilho));
return Pa;
};
function wa(Na, Oa) {
var Pa = Na[7] >= 0 ? 1 : -1, Qa = -Na[6] + Pa * Na[3], Ra = -Na[8] + Pa * Na[5];
var Sa = Math.atan2(-Qa, -Ra) * 180 / Math.PI;
if (Oa != null && Math.abs(((Sa - Oa * 90) % 360 + 540) % 360 - 180) <= 52) return Oa;
return ((Math.round(Sa / 90 - 0.02) % 4) + 4) % 4;
}
var xa = [[1, 0, 0], [0, 0, -1], [-1, 0, 0], [0, 0, 1]];
var ya = [[0, 0, -1], [-1, 0, 0], [0, 0, 1], [1, 0, 0]];
function za(Na, Oa, Pa, Qa, Ra) { return [Na[0] + Oa[0] * Pa + (Qa ? Qa[0] * Ra : 0), Na[1] + Oa[1] * Pa + (Qa ? Qa[1] * Ra : 0), Na[2] + Oa[2] * Pa + (Qa ? Qa[2] * Ra : 0)]; }
function Aa(Na, Oa, Pa, Qa, Ra, Sa, Ta, Ua, Va, Wa) {
var Xa = t(Na.v, Qa), Ya = v(Na.v, Ra), Za = v(Na.v, Sa), _a = Na.v.h;
Na.l.push({ t: "texto", id: Oa, s: Pa, m: [Ya[0] / _a, Ya[1] / _a, -Za[0] / _a, -Za[1] / _a, Xa[0], Xa[1]], px: Ta, cor: Ua, a: Va, halo: Wa || "" });
}
function Ba(Na, Oa, Pa) { return Math.max(0, Math.min(1, (Na - Oa) / (Pa - Oa))); }
var Ca = 0.56;
function Da(Na, Oa, Pa) {
var Qa = l[Na]; if (!Qa) return null;
if (m.indexOf(Na) >= 0 && Oa === 0 && Pa === -1) Pa = 0;
return [Qa.n[0] + Qa.u[0] * Oa + Qa.v[0] * Pa, Qa.n[1] + Qa.u[1] * Oa + Qa.v[1] * Pa, Qa.n[2] + Qa.u[2] * Oa + Qa.v[2] * Pa];
}
function Ea(Na) {
var Oa = [], Pa, Qa, Ra, Sa, Ta, Ua = Math.abs(Na[0]) + Math.abs(Na[1]) + Math.abs(Na[2]);
function Va(Wa) { return Wa > 0.5 ? [Ca, 1] : (Wa < -0.5 ? [-1, -Ca] : [-Ca, Ca]); }
for (Pa in l) {
Qa = l[Pa]; Ra = Qa.n[0] * Na[0] + Qa.n[1] * Na[1] + Qa.n[2] * Na[2]; if (Ra < 0.5) continue;
Sa = Ua < 1.5 ? [-1, 1] : Va(Qa.u[0] * Na[0] + Qa.u[1] * Na[1] + Qa.u[2] * Na[2]);
Ta = Ua < 1.5 ? [-1, 1] : Va(Qa.v[0] * Na[0] + Qa.v[1] * Na[1] + Qa.v[2] * Na[2]);
Oa.push({ face: Pa, n: Qa.n, p: [za(Qa.n, Qa.u, Sa[0], Qa.v, Ta[0]), za(Qa.n, Qa.u, Sa[1], Qa.v, Ta[0]), za(Qa.n, Qa.u, Sa[1], Qa.v, Ta[1]), za(Qa.n, Qa.u, Sa[0], Qa.v, Ta[1])] });
}
return Oa;
}
function Fa(Na, Oa) {
var Pa = 1e9, Qa = 1e9, Ra, Sa = R.lado / 2, Ta = [[0, 0], [3 * b, 0], [0, c + e], [3 * b, c + e]];
for (Ra = 0; Ra < 4; Ra++) {
Pa = Math.min(Pa, t(Na, j(Ta[Ra][0], d, Ta[Ra][1]))[1]);
Qa = Math.min(Qa, t(Na, [Ra & 1 ? Sa : -Sa, f + R.lado, Ra & 2 ? Sa : -Sa])[1]);
}
if (Oa != null && Oa < 1) Pa = Qa + (Pa - Qa) * X((Oa - 0.1) / 0.8);
return { x: Na.cx, y: Pa - 9.5, a: Ba(Na.r[7], -0.16, -0.02) };
}
function Ga(Na, Oa) {
Oa = Oa || {};
var Pa = new G(Na), Qa = Na.r[7] > 0, Ra = wa(Na.r, Oa.quadrante), Sa = Oa.px || Na.h * o.base, Ta = Oa.alvo;
function Ua(_a, $a, ab) { return [_a.n[0] + _a.u[0] * $a, ab, _a.n[2] + _a.u[2] * $a]; }
function Va(_a) { return !!Ta && Math.abs(Ta[0] - _a[0]) + Math.abs(Ta[1] - _a[1]) + Math.abs(Ta[2] - _a[2]) < 1e-6; }
function Wa() {
var _a = [[-1, f, -1], [1, f, -1], [1, f, 1], [-1, f, 1]], $a, ab, bb, cb;
if (Qa) {
Pa.poli("tampo", _a, y, { gr: Pa.grad([0, f, -1], [0, f, 1], x, Va(y) ? [[0, "#1d5596"], [1, "#2a6db8"]] : [[0, "#12305b"], [1, "#1a4475"]]), a: 1 });
for ($a = -2; $a <= 2; $a++) {
Pa.linha("malha", [[$a * 0.4, f, -1], [$a * 0.4, f, 1]], { tr: "#5f9bdc", la: 0.6, ta: 0.34 });
Pa.linha("malha", [[-1, f, $a * 0.4], [1, f, $a * 0.4]], { tr: "#5f9bdc", la: 0.6, ta: 0.34 });
}
var db = []; for ($a = 0; $a < 4; $a++) db.push(t(Na, _a[$a]));
Pa.l.push({ t: "recorte", p: db });
var eb = new G(s(Na)); ta(eb, 0.24, Oa);
for ($a = 0; $a < eb.l.length; $a++) { eb.l[$a].id = "reflexo-" + eb.l[$a].id; Pa.l.push(eb.l[$a]); }
Pa.l.push({ t: "fim-recorte" });
}
for ($a = 0; $a < 4; $a++) {
ab = m[$a]; bb = l[ab]; cb = u(Na, bb.n);
if (!Pa.poli("base-" + ab, [Ua(bb, -1, -1), Ua(bb, 1, -1), Ua(bb, 1, f), Ua(bb, -1, f)], bb.n,
{ gr: Pa.grad(Ua(bb, -1, f), Ua(bb, -1, -1), bb.u, Va(bb.n) ? [[0, "#2f7fdc"], [1, "#1b57a3"]] : [[0, "#173c6d"], [1, "#0b1f3d"]]), a: 1 })) continue;
Aa(Pa, "nome-" + ab, (Oa.nomes || k)[ab], [bb.n[0], (f - 1) / 2, bb.n[2]], bb.u, bb.v, Sa, "#ffffff", Ba(cb, 0.14, 0.34));
if (Oa.nomes) Pa.l[Pa.l.length - 1].marca = true;
}
if (!Qa) {
Pa.poli("fundo", [[-1, -1, 1], [1, -1, 1], [1, -1, -1], [-1, -1, -1]], B, { cor: Va(B) ? "#1f61b0" : "#123059", a: 1 });
Aa(Pa, "nome-inferior", k.inferior, [0, -1, 0], xa[Ra], [-ya[Ra][0], 0, -ya[Ra][2]], Sa * 1.26, "#ffffff", Ba(-Na.r[7], 0.14, 0.34));
}
function fb(gb, hb, ib, jb) {
var kb = (u(Na, ib) > 1e-6 ? 1 : 0) + (u(Na, jb) > 1e-6 ? 1 : 0);
if (kb) Pa.linha(kb === 1 ? "contorno" : "quina", [gb, hb], kb === 1 ? { tr: "#a9d4ff", la: 1.1, ta: 0.9 } : { tr: "#8dbdf0", la: 0.8, ta: 0.55 });
}
for ($a = 0; $a < 4; $a++) {
bb = l[m[$a]];
fb(Ua(bb, 1, -1), Ua(bb, 1, f), bb.n, l[m[($a + 1) % 4]].n);
fb(Ua(bb, -1, f), Ua(bb, 1, f), bb.n, y);
fb(Ua(bb, -1, -1), Ua(bb, 1, -1), bb.n, B);
}
}
Pa.brilho = Oa.brilho || 0; Pa.acesa = Oa.acesa || null; Pa.quad = Oa.quadrante;
Pa.fases = function (_a) { return Oa.montagem == null || Oa.montagem >= 1 ? 1 : W(Oa.montagem, _a); };
if (Qa) { Wa(); ta(Pa, 1, Oa); } else { ta(Pa, 1, Oa); Wa(); }
if (Ta) {
var Xa = Ea(Ta), Ya = Math.abs(Ta[0]) + Math.abs(Ta[1]) + Math.abs(Ta[2]) < 1.5, Za;
for (Za = 0; Za < Xa.length; Za++) Pa.poli("realce", Xa[Za].p, Xa[Za].n, { cor: "#6db4ff", a: Ya ? 0.14 : 0.24, por: "#1c5590", tr: "#d8edff", la: 1, ta: 0.9 });
}
Pa.l.quadrante = Ra;
Pa.l.topo = Fa(Na, Oa.montagem);
return Pa.l;
}
function Ha(Na, Oa, Pa) { Na.beginPath(); Na.moveTo(Oa[0][0], Oa[0][1]); for (var Qa = 1; Qa < Oa.length; Qa++) Na.lineTo(Oa[Qa][0], Oa[Qa][1]); if (Pa) Na.closePath(); }
function Ia(Na, Oa) {
if (!Oa.gr) return Oa.cor || "";
var Pa = Oa.gr.g, Qa = Oa.gr.s, Ra = Math.abs(Pa[2] - Pa[0]) + Math.abs(Pa[3] - Pa[1]);
if (Ra < 0.5) return Qa[Math.floor(Qa.length / 2)][1];
var Sa = Na.createLinearGradient(Pa[0], Pa[1], Pa[2], Pa[3]);
for (var Ta = 0; Ta < Qa.length; Ta++) Sa.addColorStop(Qa[Ta][0], Qa[Ta][1]);
return Sa;
}
function Ja(Na, Oa, Pa, Qa, Ra) {
var Sa = Qa / d, Ta = b * Sa, Ua = Na.createLinearGradient(0, Pa - Qa, 0, Pa), Va;
for (Va = 0; Va < p.length; Va++) Ua.addColorStop(p[Va][0], p[Va][1]);
Na.fillStyle = Ra; Na.fillRect(Oa, Pa - Qa, Ta, Qa); Na.fillRect(Oa + 2 * Ta, Pa - Qa, Ta, Qa);
Na.fillStyle = Ua; Na.beginPath(); Na.moveTo(Oa, Pa - Qa); Na.lineTo(Oa + Ta, Pa - Qa); Na.lineTo(Oa + 3 * Ta, Pa); Na.lineTo(Oa + 2 * Ta, Pa); Na.closePath(); Na.fill();
return 3 * Ta;
}
function Ka(Na, Oa) {
var Pa = 0.716 * Oa.px, Qa = Oa.s.slice(1), Ra = 0.07 * Oa.px, Sa = 3 * b * Pa / d, Ta = -(Sa + Ra + Na.measureText(Qa).width) / 2;
Na.textAlign = "left"; Na.textBaseline = "alphabetic"; Na.fillStyle = Oa.cor; Na.fillText(Qa, Ta + Sa + Ra, Pa / 2);
Ja(Na, Ta, Pa / 2, Pa, Oa.cor);
}
function La(Na, Oa, Pa) {
Pa = Pa || {};
var Qa = Pa.escala || 1, Ra, Sa;
Na.setTransform(Qa, 0, 0, Qa, 0, 0);
if (Pa.w) Na.clearRect(0, 0, Pa.w, Pa.h);
Na.lineJoin = "round"; Na.lineCap = "round";
for (Ra = 0; Ra < Oa.length; Ra++) {
Sa = Oa[Ra];
if (Sa.t === "recorte") { Na.save(); Ha(Na, Sa.p, true); Na.clip(); continue; }
if (Sa.t === "fim-recorte") { Na.restore(); continue; }
if (Sa.t === "poli") {
Ha(Na, Sa.p, true); Na.globalAlpha = Sa.a; Na.fillStyle = Ia(Na, Sa); Na.fill();
if (Sa.gr && Sa.a > 0.9) { Na.strokeStyle = Na.fillStyle; Na.lineWidth = 0.5; Na.stroke(); }
if (Sa.luz) { Na.globalAlpha = Sa.luz; Na.fillStyle = "#ffffff"; Na.fill(); }
if (Sa.por) { Na.globalAlpha = Sa.ta * 0.55; Na.strokeStyle = Sa.por; Na.lineWidth = Sa.la + 1.3; Na.stroke(); }
if (Sa.tr) { Na.globalAlpha = Sa.ta; Na.strokeStyle = Sa.tr; Na.lineWidth = Sa.la; Na.stroke(); }
} else if (Sa.t === "linha") {
if (Sa.por) { Ha(Na, Sa.p, false); Na.globalAlpha = Sa.ta * 0.55; Na.strokeStyle = Sa.por; Na.lineWidth = Sa.la + 1.3; Na.stroke(); }
Ha(Na, Sa.p, false); Na.globalAlpha = Sa.ta; Na.strokeStyle = Sa.tr; Na.lineWidth = Sa.la; Na.stroke();
} else if (Sa.t === "texto" && Sa.a > 0.01) {
Na.save();
Na.transform(Sa.m[0], Sa.m[1], Sa.m[2], Sa.m[3], Sa.m[4], Sa.m[5]);
Na.globalAlpha = Sa.a; Na.font = "700 " + Sa.px + "px Arial, 'Segoe UI', sans-serif"; Na.textAlign = "center"; Na.textBaseline = "middle";
if (Sa.marca) { Ka(Na, Sa); Na.restore(); continue; }
if (Sa.halo) { Na.strokeStyle = Sa.halo; Na.lineWidth = Sa.lh || 3; Na.strokeText(Sa.s, 0, 0.5); }
Na.fillStyle = Sa.cor; Na.fillText(Sa.s, 0, 0.5);
Na.restore();
} else if (Sa.t === "letras") {
Na.save(); Ha(Na, Sa.p, true); Na.clip();
Na.transform(Sa.m[0], Sa.m[1], Sa.m[2], Sa.m[3], Sa.m[4], Sa.m[5]);
Na.globalAlpha = Sa.a; Na.font = "700 " + Sa.px + "px Arial, 'Segoe UI', sans-serif"; Na.textAlign = "center"; Na.textBaseline = "middle";
Na.fillStyle = Sa.cor; Na.fillText(Sa.s, 0, 0.5);
Na.restore();
}
}
Na.globalAlpha = 1;
}
var Ma = {
NOMES: k, FASES: n, faseEm: P, FACES: l, CHAO: f, ALTO: g, TELA: h,
MEDIDAS: { A: b, B: c, H: d, SALTO: e, K: i },
CUBO: R, TEMPO: S, SOLTOS: fa, blocos: ia, pose: la, Cena: va,
vista: r, lista: Ga, desenhar: La, quadrante: wa, placaTopo: Fa, alvo: Da, pedacos: Ea, projetar: t, frente: u, volta: N, VIGA: p
};
a.BimCuboLogo = Ma;
if (typeof module !== "undefined" && module.exports) module.exports = Ma;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
