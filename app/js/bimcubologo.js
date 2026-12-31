/*RA:987747806ccdca1b52aa604bf98ae469:da2ae3e719fd7f5b5498cf84e1f58ba9*/
(function (a) {
"use strict";
var b = 109.3, c = 81.9, d = 299.2, e = 18.7;
var f = -0.62, g = 0.88;
var h = { w: 158, h: 160, cx: 79, cy: 75, meia: 48 };
var i = (g - f) / d;
function j(Ja, Ka, La) { return [(Ja - 1.5 * b) * i, f + Ka * i, (La - c / 2) * i]; }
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
function r(Ja, Ka, La, Ma) {
return { r: [Ja[0], Ja[4], Ja[8], Ja[1], Ja[5], Ja[9], Ja[2], Ja[6], Ja[10]], dy: 0, cx: Ka, cy: La, h: Ma };
}
function s(Ja) {
var Ka = Ja.r;
return { r: [Ka[0], -Ka[1], Ka[2], Ka[3], -Ka[4], Ka[5], Ka[6], -Ka[7], Ka[8]], dx: Ka[1] * 2 * f, dy: Ka[4] * 2 * f, cx: Ja.cx, cy: Ja.cy, h: Ja.h };
}
function t(Ja, Ka) {
var La = Ja.r;
return [Ja.cx + (La[0] * Ka[0] + La[1] * Ka[1] + La[2] * Ka[2] + (Ja.dx || 0)) * Ja.h, Ja.cy - (La[3] * Ka[0] + La[4] * Ka[1] + La[5] * Ka[2] + (Ja.dy || 0)) * Ja.h];
}
function u(Ja, Ka) { var La = Ja.r; return La[6] * Ka[0] + La[7] * Ka[1] + La[8] * Ka[2]; }
function v(Ja, Ka) { var La = Ja.r; return [(La[0] * Ka[0] + La[1] * Ka[1] + La[2] * Ka[2]) * Ja.h, -(La[3] * Ka[0] + La[4] * Ka[1] + La[5] * Ka[2]) * Ja.h]; }
function w(Ja, Ka, La, Ma) {
var Na = t(Ja, Ka), Oa = t(Ja, La), Pa = v(Ja, Ma), Qa = Math.sqrt(Pa[0] * Pa[0] + Pa[1] * Pa[1]);
if (Qa < 1e-6) return [Na[0], Na[1], Oa[0], Oa[1]];
var Ra = -Pa[1] / Qa, Sa = Pa[0] / Qa, Ta = (Oa[0] - Na[0]) * Ra + (Oa[1] - Na[1]) * Sa;
return [Na[0], Na[1], Na[0] + Ra * Ta, Na[1] + Sa * Ta];
}
var x = [1, 0, 0], y = [0, 1, 0], z = [0, 0, 1], A = [-1, 0, 0], B = [0, -1, 0], C = [0, 0, -1];
var D = Math.sqrt(d * d + 4 * b * b), E = [d / D, 2 * b / D, 0], F = [-d / D, -2 * b / D, 0];
function G(Ja) { this.v = Ja; this.l = []; }
G.prototype.poli = function (Ja, Ka, La, Ma, Na) {
if (La) { var Oa = u(this.v, La); if (Na ? Oa >= -1e-6 : Oa <= 1e-6) return false; }
var Pa = { t: "poli", id: Ja, p: [] }, Qa, Ra;
for (Qa = 0; Qa < Ka.length; Qa++) Pa.p.push(t(this.v, Ka[Qa]));
for (Ra in Ma) Pa[Ra] = Ma[Ra];
this.l.push(Pa); return true;
};
G.prototype.linha = function (Ja, Ka, La) {
var Ma = { t: "linha", id: Ja, p: [] }, Na, Oa;
for (Na = 0; Na < Ka.length; Na++) Ma.p.push(t(this.v, Ka[Na]));
for (Oa in La) Ma[Oa] = La[Oa];
this.l.push(Ma);
};
G.prototype.grad = function (Ja, Ka, La, Ma) { return { g: w(this.v, Ja, Ka, La), s: Ma }; };
function H(Ja, Ka) {
var La = Ja.v, Ma = 1, Na = [
{ id: "vidro-frente", n: z, p: [j(0, 0, c), j(b, 0, c), j(b, d / 2, c), j(0, d, c)], a: 0.26 },
{ id: "vidro-fundo", n: C, p: [j(b, 0, 0), j(0, 0, 0), j(0, d, 0), j(b, d / 2, 0)], a: 0.26 },
{ id: "vidro-esq", n: A, p: [j(0, 0, 0), j(0, 0, c), j(0, d, c), j(0, d, 0)], a: 0.36 },
{ id: "vidro-dir", n: x, p: [j(b, 0, c), j(b, 0, 0), j(b, d / 2, 0), j(b, d / 2, c)], a: 0.32 },
{ id: "vidro-pe", n: B, p: [j(0, 0, 0), j(b, 0, 0), j(b, 0, c), j(0, 0, c)], a: 0.12 }
];
var Oa = d / 3, Pa = 2 * d / 3, Qa = 2 * b / 3;
var Ra = {
"vidro-frente": [[j(0, Oa, c), j(b, Oa, c)], [j(0, Pa, c), j(Qa, Pa, c)]],
"vidro-fundo": [[j(0, Oa, 0), j(b, Oa, 0)], [j(0, Pa, 0), j(Qa, Pa, 0)]],
"vidro-esq": [[j(0, Oa, 0), j(0, Oa, c)], [j(0, Pa, 0), j(0, Pa, c)]],
"vidro-dir": [[j(b, Oa, 0), j(b, Oa, c)]]
};
var Sa = 0.985 * d, Ta = 0.985 * d / 2;
var Ua = [[j(0, 0, c), j(0, Sa, c), z, A], [j(0, 0, 0), j(0, Sa, 0), C, A], [j(b, 0, c), j(b, Ta, c), z, x], [j(b, 0, 0), j(b, Ta, 0), C, x],
[j(0, 0, c), j(b, 0, c), z, B], [j(0, 0, 0), j(b, 0, 0), C, B], [j(0, 0, 0), j(0, 0, c), A, B], [j(b, 0, 0), j(b, 0, c), x, B]];
function Va(Wa) {
for (var Xa = 0; Xa < Na.length; Xa++) {
var Ya = Na[Xa], Za = Wa
? { cor: "#5aa9f5", a: Ya.a * 0.55 * Ka }
: { cor: "#7cc0ff", a: Ya.a * Ka };
if (!Ja.poli(Ya.id + (Wa ? "-tras" : ""), Ya.p, Ya.n, Za, Wa)) continue;
var _a = Ra[Ya.id] || [];
for (Ma = 0; Ma < _a.length; Ma++) Ja.linha(Ya.id + "-junta", _a[Ma], { tr: Wa ? "#8fd0ff" : "#b5e0ff", la: Wa ? 0.6 : 0.9, ta: (Wa ? 0.3 : 0.75) * Ka });
}
for (var $a = 0; $a < Ua.length; $a++) {
var ab = u(La, Ua[$a][2]) > 1e-6 || u(La, Ua[$a][3]) > 1e-6; if (ab === Wa) continue;
Ja.linha("vidro-aresta", [Ua[$a][0], Ua[$a][1]], Wa ? { tr: "#8fd0ff", la: 0.7, ta: 0.42 * Ka } : { por: "#1c5590", tr: "#c4e8ff", la: 1.1, ta: 0.95 * Ka });
}
}
Va(true); Va(false);
}
function I(Ja, Ka, La, Ma, Na) {
for (var Oa = 0; Oa < Ma.length; Oa++) if (u(Ja.v, Ma[Oa][2]) < 0 && u(Ja.v, Ma[Oa][3]) < 0) Ja.linha(Ka, [La[Ma[Oa][0]], La[Ma[Oa][1]]], Na);
}
function J(Ja, Ka) {
var La = c + e, Ma = 0.95 * Ka;
Ja.poli("viga-pe", [j(2 * b, 0, 0), j(3 * b, 0, 0), j(3 * b, 0, La), j(2 * b, 0, La)], B, { cor: "#1f4c9c", a: Ma });
Ja.poli("viga-baixo", [j(0, d, 0), j(0, d, La), j(2 * b, 0, La), j(2 * b, 0, 0)], F, { gr: Ja.grad(j(0, d, 0), j(2 * b, 0, 0), z, q), a: Ma });
Ja.poli("viga-cima", [j(b, d, 0), j(3 * b, 0, 0), j(3 * b, 0, La), j(b, d, La)], E, { gr: Ja.grad(j(b, d, 0), j(3 * b, 0, 0), z, p), a: Ma, luz: 0.10 });
Ja.poli("viga-fundo", [j(b, d, 0), j(0, d, 0), j(2 * b, 0, 0), j(3 * b, 0, 0)], C, { gr: Ja.grad(j(0, d, 0), j(0, 0, 0), x, p), a: Ma });
Ja.poli("viga-frente", [j(0, d, La), j(b, d, La), j(3 * b, 0, La), j(2 * b, 0, La)], z, { gr: Ja.grad(j(0, d, La), j(0, 0, La), x, p), a: Ma });
Ja.poli("viga-topo", [j(0, d, 0), j(b, d, 0), j(b, d, c), j(0, d, c)], y, { cor: "#fbeebb", a: Ma, tr: "#ffffff", la: 0.6, ta: 0.7 * Ka });
Ja.poli("viga-quina", [j(0, d, c), j(b, d, c), j(b, d, La), j(0, d, La)], y, { cor: "#ffe600", a: 0.97 * Ka });
if (Ja.brilho > 0 && Ja.brilho < 1) K(Ja, La);
I(Ja, "viga-dentro", [j(0, d, 0), j(b, d, 0), j(3 * b, 0, 0), j(2 * b, 0, 0), j(0, d, La), j(b, d, La), j(3 * b, 0, La), j(2 * b, 0, La)],
[[0, 3, C, F], [1, 2, C, E], [2, 3, C, B], [4, 7, z, F], [5, 6, z, E], [6, 7, z, B], [2, 6, B, E], [3, 7, B, F]], { tr: "#ffffff", la: 0.8, ta: 0.26 * Ka });
}
function K(Ja, Ka) {
var La = [], Ma, Na = -0.25 + 1.5 * Ja.brilho;
for (Ma = 0; Ma <= 10; Ma++) La.push([Ma / 10, "rgba(255,255,255," + (0.85 * Math.max(0, 1 - Math.abs(Ma / 10 - Na) / 0.22)).toFixed(3) + ")"]);
Ja.poli("lampejo", [j(b, d, 0), j(3 * b, 0, 0), j(3 * b, 0, Ka), j(b, d, Ka)], E, { gr: Ja.grad(j(b, d, 0), j(3 * b, 0, 0), z, La), a: 0.8 });
Ja.poli("lampejo", [j(b, d, 0), j(0, d, 0), j(2 * b, 0, 0), j(3 * b, 0, 0)], C, { gr: Ja.grad(j(0, d, 0), j(0, 0, 0), x, La), a: 0.8 });
Ja.poli("lampejo", [j(0, d, Ka), j(b, d, Ka), j(3 * b, 0, Ka), j(2 * b, 0, Ka)], z, { gr: Ja.grad(j(0, d, Ka), j(0, 0, Ka), x, La), a: 0.8 });
}
function L(Ja, Ka) {
var La = 2 * b, Ma = 3 * b, Na = 0.95 * Ka, Oa, Pa, Qa;
var Ra = { tr: "#8298b8", la: 0.8, ta: 0.75 * Ka }, Sa = { tr: "#6f8bb3", la: 0.7, ta: 0.8 * Ka };
function Ta(Va) { for (Oa = 1; Oa < 5; Oa++) { Pa = d * Oa / 5; Qa = Math.max(La, b + 2 * b * (1 - Oa / 5)); Ja.linha("branco-junta", [j(Qa, Pa, Va), j(Ma, Pa, Va)], Ra); } }
if (Ja.poli("branco-dir", [j(Ma, 0, c), j(Ma, 0, 0), j(Ma, d, 0), j(Ma, d, c)], x, { gr: Ja.grad(j(Ma, d, 0), j(Ma, 0, 0), z, [[0, "#c3d5ec"], [1, "#8facd2"]]), a: Na, tr: Sa.tr, la: Sa.la, ta: Sa.ta })) {
for (Oa = 1; Oa < 5; Oa++) Ja.linha("branco-junta", [j(Ma, d * Oa / 5, 0), j(Ma, d * Oa / 5, c)], Ra);
}
if (Ja.poli("branco-esq", [j(La, d / 2, 0), j(La, d / 2, c), j(La, d, c), j(La, d, 0)], A, { gr: Ja.grad(j(La, d, 0), j(La, d / 2, 0), z, [[0, "#b9cde8"], [0.55, "#bcd3c9"], [1, "#8fcfa6"]]), a: Na, tr: Sa.tr, la: Sa.la, ta: Sa.ta })) {
for (Oa = 3; Oa < 5; Oa++) Ja.linha("branco-junta", [j(La, d * Oa / 5, 0), j(La, d * Oa / 5, c)], Ra);
}
if (Ja.poli("branco-fundo", [j(Ma, 0, 0), j(La, d / 2, 0), j(La, d, 0), j(Ma, d, 0)], C, { gr: Ja.grad(j(La, d, 0), j(La, 0, 0), x, [[0, "#f7faff"], [1, "#d5e1f0"]]), a: Na, tr: Sa.tr, la: Sa.la, ta: Sa.ta })) {
Ta(0);
}
if (Ja.poli("branco-frente", [j(La, d / 2, c), j(Ma, 0, c), j(Ma, d, c), j(La, d, c)], z, { gr: Ja.grad(j(La, d, c), j(La, 0, c), x, [[0, "#ffffff"], [1, "#e1eaf5"]]), a: Na, tr: Sa.tr, la: Sa.la, ta: Sa.ta })) {
Ta(c);
Ja.poli("branco-sombra", [j(La, d / 2, c), j(Ma, 0, c), j(Ma, 0.30 * d, c), j(La, 0.80 * d, c)], null, { gr: Ja.grad(j(Ma, 0, c), j(Ma, 0.30 * d, c), [2 * b, -d, 0], [[0, "rgba(20,52,104,.42)"], [0.4, "rgba(40,90,170,.14)"], [1, "rgba(70,143,255,0)"]]), a: Ka });
}
Ja.poli("branco-topo", [j(La, d, 0), j(Ma, d, 0), j(Ma, d, c), j(La, d, c)], y, { cor: "#ffffff", a: Na, tr: Sa.tr, la: Sa.la, ta: Sa.ta });
I(Ja, "branco-dentro", [j(La, d, 0), j(Ma, d, 0), j(Ma, 0, 0), j(La, d / 2, 0), j(La, d, c), j(Ma, d, c), j(Ma, 0, c), j(La, d / 2, c)],
[[1, 2, C, x], [0, 3, C, A], [5, 6, z, x], [4, 7, z, A], [0, 1, C, y], [4, 5, z, y]], { tr: "#5f86bb", la: 0.7, ta: 0.24 * Ka });
if (Ja.fases) { var Ua = M(Ja); for (Oa = 0; Oa < Ua.length; Oa++) Ja.l.push(Ua[Oa]); }
}
function M(Ja) {
var Ka = Ja.v, La = [], Ma, Na, Oa, Pa = c / 2, Qa = d / 5;
function Ra(Sa, Ta, Ua, Va, Wa) {
var Xa = l[Sa], Ya = u(Ka, Xa.n), Za = Ja.fases(Ta); if (Ya <= 0.10 || Za <= 0.01) return;
var _a = Sa === "superior" ? ua(Ka.r, Ja.quad) : -1;
var $a = t(Ka, Ua), ab = 1 + 0.9 * (1 - Za), bb = v(Ka, _a < 0 ? Xa.u : va[_a]), cb = v(Ka, _a < 0 ? Xa.v : wa[_a]), db = Ka.h, eb = Wa || 1;
La.push({ t: "texto", id: "fase-" + n[Ta].sigla, cubo: Ta, face: Sa, s: n[Ta].sigla, m: [bb[0] / db * ab * eb, bb[1] / db * ab * eb, -cb[0] / db * ab, -cb[1] / db * ab, $a[0], $a[1]], px: db * o.fase * Va, cor: "#0c2b57", a: Za * za(Ya, 0.10, 0.26) });
}
for (Ma = 0; Ma < 5; Ma++) {
Na = Qa * (Ma + 0.5);
Ra("direita", Ma, j(3 * b, Na, Pa), 1, 0.94);
if (Ma > 2) Ra("esquerda", Ma, j(2 * b, Na, Pa), 1, 0.94);
if (Ma > 1) { Oa = Ma === 2 ? 2.56 * b : 2.5 * b; Ra("frontal", Ma, j(Oa, Na, c), 1); Ra("posterior", Ma, j(Oa, Na, 0), 1); }
if (Ma === 1) { Ra("frontal", Ma, j(2.72 * b, Na + 0.12 * Qa, c), 0.76); Ra("posterior", Ma, j(2.72 * b, Na + 0.12 * Qa, 0), 0.76); }
}
Ra("superior", 4, j(2.5 * b, d, Pa), 1);
return La;
}
function N(Ja, Ka, La) {
var Ma, Na, Oa = d / 5, Pa, Qa = -1;
function Ra(Ta) { var Ua = false, Va, Wa, Xa, Ya; for (Xa = 0, Ya = 3; Xa < 4; Ya = Xa++) { Va = t(Ja, Ta[Xa]); Wa = t(Ja, Ta[Ya]); if ((Va[1] > La) !== (Wa[1] > La) && Ka < (Wa[0] - Va[0]) * (La - Va[1]) / (Wa[1] - Va[1]) + Va[0]) Ua = !Ua; } return Ua; }
for (Ma = 0; Ma < 5; Ma++) {
Pa = [j(2 * b, Oa * Ma, 0), j(3 * b, Oa * Ma, 0), j(3 * b, Oa * Ma, c), j(2 * b, Oa * Ma, c), j(2 * b, Oa * (Ma + 1), 0), j(3 * b, Oa * (Ma + 1), 0), j(3 * b, Oa * (Ma + 1), c), j(2 * b, Oa * (Ma + 1), c)];
var Sa = [[x, 1, 2, 6, 5], [A, 0, 3, 7, 4], [z, 3, 2, 6, 7], [C, 0, 1, 5, 4], [y, 4, 5, 6, 7]];
for (Na = 0; Na < 5; Na++) if (u(Ja, Sa[Na][0]) > 0.05 && (Na !== 4 || Ma === 4) && Ra([Pa[Sa[Na][1]], Pa[Sa[Na][2]], Pa[Sa[Na][3]], Pa[Sa[Na][4]]])) { Qa = Ma; break; }
if (Qa >= 0) break;
}
return Qa < 0 ? null : n[Qa];
}
function O(Ja, Ka) {
var La = u(Ja.v, E) > 0;
if (La) { H(Ja, Ka); J(Ja, Ka); L(Ja, Ka); }
else { L(Ja, Ka); J(Ja, Ka); H(Ja, Ka); }
}
var P = { n: 4, lado: 1.30, folga: 0.12, alta: 1.18 };
var Q = { chega: 950, monta: 2600, brilho: 620, gesto: 1500, sozinho: 900, quadro: 64 };
var R = 0.20, S = 0.075;
function T(Ja) {
if (Ja.vez < 20) return 0.07 + 0.15 * Ja.vez / 19;
if (Ja.vez < 44) return 0.21 + 0.17 * (Ja.vez - 20) / 23;
return 0.38 + S * Ja.alvo.cubo + 0.006 * Ja.alvo.ordem;
}
function U(Ja, Ka) { return V((Ja - 0.585 - S * Ka) / 0.055); }
function V(Ja) { Ja = Ja < 0 ? 0 : (Ja > 1 ? 1 : Ja); return Ja * Ja * (3 - 2 * Ja); }
function W(Ja) { Ja = Ja < 0 ? 0 : (Ja > 1 ? 1 : Ja); return 1 - Math.pow(1 - Ja, 3); }
function X(Ja) { Ja = Ja < 0 ? 0 : (Ja > 1 ? 1 : Ja); return 1 + 2.35 * Math.pow(Ja - 1, 3) + 1.35 * Math.pow(Ja - 1, 2); }
function Y(Ja) { var Ka = Math.sqrt(Ja[0] * Ja[0] + Ja[1] * Ja[1] + Ja[2] * Ja[2]) || 1; return [Ja[0] / Ka, Ja[1] / Ka, Ja[2] / Ka]; }
function Z(Ja, Ka, La) {
var Ma = Math.cos(La), Na = Math.sin(La), Oa = (Ka[0] * Ja[0] + Ka[1] * Ja[1] + Ka[2] * Ja[2]) * (1 - Ma);
return [Ja[0] * Ma + (Ka[1] * Ja[2] - Ka[2] * Ja[1]) * Na + Ka[0] * Oa, Ja[1] * Ma + (Ka[2] * Ja[0] - Ka[0] * Ja[2]) * Na + Ka[1] * Oa, Ja[2] * Ma + (Ka[0] * Ja[1] - Ka[1] * Ja[0]) * Na + Ka[2] * Oa];
}
function _(Ja) { var Ka = parseInt(Ja.slice(1), 16); return [Ka >> 16, (Ka >> 8) & 255, Ka & 255]; }
function $(Ja, Ka, La) { return [Ja[0] + (Ka[0] - Ja[0]) * La, Ja[1] + (Ka[1] - Ja[1]) * La, Ja[2] + (Ka[2] - Ja[2]) * La]; }
function aa(Ja) { return "rgb(" + Math.round(Ja[0]) + "," + Math.round(Ja[1]) + "," + Math.round(Ja[2]) + ")"; }
function ba(Ja, Ka) {
if (Ka <= Ja[0][0]) return _(Ja[0][1]);
for (var La = 1; La < Ja.length; La++) if (Ka <= Ja[La][0]) return $(_(Ja[La - 1][1]), _(Ja[La][1]), (Ka - Ja[La - 1][0]) / (Ja[La][0] - Ja[La - 1][0]));
return _(Ja[Ja.length - 1][1]);
}
function ca(Ja, Ka) { var La = Math.sin(Ja * 127.1 + Ka * 311.7) * 43758.5453; return La - Math.floor(La); }
var da = [[0, 3, 3, -0.95, 0.34, -0.06], [3, 3, 0, 0.10, 0.12, -0.95], [3, 0, 3, 0.22, 0.02, 0.95], [0, 1, 3, -0.95, 0, 0.12], [3, 0, 0, 0.95, 0.02, -0.12], [0, 0, 0, -0.15, 0.02, -0.95]];
function ea() {
var Ja = [], Ka, La, Ma, Na;
function Oa(Ua, Va, Wa, Xa, Ya, Za, _a, $a) {
var ab = [], bb; for (bb = 0; bb < 8; bb++) ab.push(j(Xa[bb & 3][0], Xa[bb & 3][1], (Ya + (bb >> 2)) * Za / 2));
Ja.push({ peca: Ua, cubo: Va, ordem: Wa, cor: _a, a: $a, p: ab });
}
function Pa(Ua, Va) { var Wa = Ua * b / 2; return [Wa, d * (1 - Wa / (2 * b)) * Va / 5]; }
for (La = 0; La < 5; La++) for (Ka = 0; Ka < 2; Ka++) for (Ma = 0; Ma < 2; Ma++) Oa(0, 0, La * 4 + Ka * 2 + Ma, [Pa(Ka, La), Pa(Ka + 1, La), Pa(Ka, La + 1), Pa(Ka + 1, La + 1)], Ma, c, _("#7cc0ff"), 0.34);
function Qa(Ua, Va) { return [2 * b * Va / 6 + Ua * b / 2, d * (1 - Va / 6)]; }
for (La = 0; La < 6; La++) for (Ka = 0; Ka < 2; Ka++) for (Ma = 0; Ma < 2; Ma++) Oa(1, 0, La * 4 + Ka * 2 + Ma, [Qa(Ka, La + 1), Qa(Ka + 1, La + 1), Qa(Ka, La), Qa(Ka + 1, La)], Ma, c + e, ba(p, (La + 0.5) / 6), 0.95);
var Ra = 2.6, Sa = [[[[3, 0], [3, 0], [2.6, 1], [3, 1]]], [[[2.6, 1], [Ra + 0.2, 1], [2.2, 2], [Ra, 2]], [[Ra + 0.2, 1], [3, 1], [Ra, 2], [3, 2]]],
[[[2.2, 2], [Ra, 2], [2, 2.5], [Ra, 2.5]], [[2, 2.5], [Ra, 2.5], [2, 3], [Ra, 3]], [[Ra, 2], [3, 2], [Ra, 3], [3, 3]]],
[[[2, 3], [Ra, 3], [2, 4], [Ra, 4]], [[Ra, 3], [3, 3], [Ra, 4], [3, 4]]], [[[2, 4], [Ra, 4], [2, 5], [Ra, 5]], [[Ra, 4], [3, 4], [Ra, 5], [3, 5]]]];
function Ta(Ua) { return [Ua[0] * b, Ua[1] * d / 5]; }
for (La = 0; La < 5; La++) for (Ka = 0; Ka < Sa[La].length; Ka++) for (Ma = 0; Ma < 2; Ma++) { Na = Sa[La][Ka]; Oa(2, La, Ka * 2 + Ma, [Ta(Na[0]), Ta(Na[1]), Ta(Na[2]), Ta(Na[3])], Ma, c, _("#eef4fc"), 0.95); }
return Ja;
}
var fa = null;
function ga() {
if (fa) return fa;
var Ja = P.n, Ka = P.lado / Ja, La = [], Ma = ea(), Na = [[], [], []], Oa, Pa, Qa, Ra, Sa, Ta, Ua = 0;
for (Oa = 0; Oa < Ja; Oa++) for (Pa = 0; Pa < Ja; Pa++) for (Qa = 0; Qa < Ja; Qa++) {
Ra = La.length;
Ta = 0.06 + 0.60 * (1 - Pa / (Ja - 1)) + 0.30 * Oa / (Ja - 1) + 0.08 * (1 - Qa / (Ja - 1)) + (ca(Ra, 1) - 0.5) * 0.16;
La.push({ m: Ra, i: Oa, j: Pa, k: Qa, r: Ka * (1 - P.folga) / 2, cor: ba(p, Ta), solto: null,
casa: [(Oa + 0.5) * Ka - P.lado / 2, f + (Pa + 0.5) * Ka, (Qa + 0.5) * Ka - P.lado / 2], c: null, atraso: ca(Ra, 2) });
}
for (Oa = 0; Oa < da.length; Oa++) { Ta = da[Oa]; La[(Ta[0] * Ja + Ta[1]) * Ja + Ta[2]].solto = [Ta[3] * Ka, Ta[4] * Ka, Ta[5] * Ka]; }
for (Oa = 0; Oa < La.length; Oa++) Na[Oa < 20 ? 0 : (Oa < 44 ? 1 : 2)].push(La[Oa]);
Na[0].sort(ha); Na[1].sort(ia); Na[2].sort(ha);
for (Oa = 0; Oa < 3; Oa++) for (Pa = 0; Pa < Na[Oa].length; Pa++) { Sa = Na[Oa][Pa]; Sa.vez = Ua; Sa.alvo = Ma[Ua]; Ua++; }
for (Oa = 0; Oa < La.length; Oa++) {
Sa = La[Oa]; Sa.c = Sa.solto ? [Sa.casa[0] + Sa.solto[0], Sa.casa[1] + Sa.solto[1], Sa.casa[2] + Sa.solto[2]] : Sa.casa;
Ta = [0, 0, 0]; for (Pa = 0; Pa < 8; Pa++) for (Qa = 0; Qa < 3; Qa++) Ta[Qa] += Sa.alvo.p[Pa][Qa] / 8;
Sa.fim = Ta; Sa.forma = []; for (Pa = 0; Pa < 8; Pa++) Sa.forma.push([Sa.alvo.p[Pa][0] - Ta[0], Sa.alvo.p[Pa][1] - Ta[1], Sa.alvo.p[Pa][2] - Ta[2]]);
Sa.eixo = Y([ca(Oa, 3) - 0.5, ca(Oa, 4) * 0.8 + 0.3, ca(Oa, 5) - 0.5]);
Sa.de = Y([Sa.casa[0] + (ca(Oa, 6) - 0.5) * 0.5, Math.max(0.05, Sa.casa[1] + 0.25 + (ca(Oa, 7) - 0.3) * 0.6), Sa.casa[2] + (ca(Oa, 8) - 0.5) * 0.5]);
Sa.tomba = (ca(Oa, 9) - 0.5) * 1.3;
}
return (fa = La);
}
function ha(Ja, Ka) { return Ja.j - Ka.j || Ja.i - Ka.i || Ja.k - Ka.k; }
function ia(Ja, Ka) { return Ka.j - Ja.j || Ja.i - Ka.i || Ja.k - Ka.k; }
function ja(Ja, Ka, La) {
var Ma = W(Ka / 0.18), Na = V((Ka - T(Ja)) / R), Oa = 0.9 * Ka, Pa = Math.cos(Oa), Qa = Math.sin(Oa);
var Ra = Ja.c[0] * (1 + 0.42 * Ma), Sa = Ja.c[2] * (1 + 0.42 * Ma), Ta = [Ra * Pa + Sa * Qa, f + (Ja.c[1] - f) * (1 + 0.16 * Ma) + 0.07 * Ma, Sa * Pa - Ra * Qa];
var Ua = 1 - 0.24 * Ma, Va = Ma * (1 - Na) * Ja.tomba + 2 * Math.PI * Na, Wa = 0.93, Xa, Ya, Za, _a, $a = [];
if (La < 1) {
Xa = X((La - 0.45 * Ja.atraso) / 0.55);
Ta = [Ta[0] + Ja.de[0] * (1 - Xa), Ta[1] + Ja.de[1] * (1 - Xa), Ta[2] + Ja.de[2] * (1 - Xa)];
Ua *= Math.max(0.05, Math.min(1, 0.35 + 0.65 * Xa)); Va += (1 - Xa) * 2.4; Wa *= V(Xa * 1.6 + 0.12);
if (La <= 0) Wa = 0;
}
Ta = [Ta[0] + (Ja.fim[0] - Ta[0]) * Na, Ta[1] + (Ja.fim[1] - Ta[1]) * Na + Math.sin(Math.PI * Na) * 0.16, Ta[2] + (Ja.fim[2] - Ta[2]) * Na];
_a = Ja.r * Ua;
for (Ya = 0; Ya < 8; Ya++) {
Za = $([Ya & 1 ? _a : -_a, Ya & 2 ? _a : -_a, Ya & 4 ? _a : -_a], Ja.forma[Ya], Na);
if (Va) Za = Z(Za, Ja.eixo, Va);
$a.push([Ta[0] + Za[0], Ta[1] + Za[1], Ta[2] + Za[2]]);
}
return { b: Ja, c: Ta, v: $a, voo: Na, cor: $(Ja.cor, Ja.alvo.cor, Na), a: Wa + (Ja.alvo.a - Wa) * V(Na * 2 - 1) };
}
var ka = [[1, 3, 7, 5], [0, 4, 6, 2], [2, 6, 7, 3], [0, 1, 5, 4], [4, 5, 7, 6], [0, 2, 3, 1]];
var la = { 0: "direita", 1: "esquerda", 4: "frontal", 5: "posterior" };
var ma = Y([-0.42, 0.78, 0.46]);
function na(Ja, Ka, La, Ma) {
var Na = Ja.v, Oa = Na.r, Pa = ga(), Qa = [], Ra = [], Sa, Ta, Ua, Va, Wa, Xa, Ya, Za, _a, $a, ab, bb, cb = La <= 0, db = P.lado / 2 - P.lado / P.n * P.folga / 2;
function eb(hb) { for (var ib in la) { var jb = l[la[ib]].n; if (u(Na, jb) > 1e-6 && jb[0] * hb.c[0] + jb[2] * hb.c[2] > db - 0.02) return true; } return false; }
for (Sa = 0; Sa < Pa.length; Sa++) {
Va = ja(Pa[Sa], La, Ma); Va.z = Oa[6] * Va.c[0] + Oa[7] * Va.c[1] + Oa[8] * Va.c[2];
if (cb && Pa[Sa].solto && eb(Va)) Ra.push(Va); else Qa.push(Va);
}
function fb(hb, ib) { return hb.z - ib.z || hb.b.m - ib.b.m; }
Qa.sort(fb); Ra.sort(fb);
if (cb) Qa = Qa.concat([null], Ra);
else if (Ja.fases) {
var gb = [-9, -9, -9, -9, -9];
for (Sa = 0; Sa < Pa.length; Sa++) if (Pa[Sa].alvo.peca === 2) { Va = Pa[Sa].fim; gb[Pa[Sa].alvo.cubo] = Math.max(gb[Pa[Sa].alvo.cubo], Oa[6] * Va[0] + Oa[7] * Va[1] + Oa[8] * Va[2]); }
Qa = Qa.concat(M(Ja).map(function (hb) { hb.z = gb[hb.cubo] + 1e-4; return hb; })).sort(function (hb, ib) { return hb.z - ib.z; });
}
for (Sa = 0; Sa < Qa.length; Sa++) {
Va = Qa[Sa];
if (!Va) { pa(Ja, Ka, Ma, db); continue; }
if (Va.t) { Va.a *= Ka; Ja.l.push(Va); continue; }
if (Va.a * Ka < 0.01) continue;
for (Ta = 0; Ta < 6; Ta++) {
Wa = ka[Ta]; Xa = Va.v[Wa[0]]; Ya = Va.v[Wa[1]]; Za = Va.v[Wa[2]]; _a = Va.v[Wa[3]];
$a = [(Za[1] - Xa[1]) * (_a[2] - Ya[2]) - (Za[2] - Xa[2]) * (_a[1] - Ya[1]), (Za[2] - Xa[2]) * (_a[0] - Ya[0]) - (Za[0] - Xa[0]) * (_a[2] - Ya[2]), (Za[0] - Xa[0]) * (_a[1] - Ya[1]) - (Za[1] - Xa[1]) * (_a[0] - Ya[0])];
if (Oa[6] * $a[0] + Oa[7] * $a[1] + Oa[8] * $a[2] <= 1e-9) continue;
$a = Y($a); ab = 0; for (Ua = 0; Ua < 3; Ua++) ab += (Oa[3 * Ua] * $a[0] + Oa[3 * Ua + 1] * $a[1] + Oa[3 * Ua + 2] * $a[2]) * ma[Ua];
bb = ab > 0.45 ? $(Va.cor, [255, 255, 255], (ab - 0.45) * 0.62) : $(Va.cor, [10, 34, 78], (0.45 - ab) * 0.46);
Ja.l.push({ t: "poli", id: "bloco", p: [t(Na, Xa), t(Na, Ya), t(Na, Za), t(Na, _a)], cor: aa(bb), a: Va.a * Ka, tr: aa($(bb, [255, 255, 255], 0.55)), la: 0.7, ta: 0.75 * Va.a * Ka * (1 - 0.6 * Va.voo) });
if (!cb && Ka > 0.9 && la[Ta]) qa(Ja, Va, Ta, La, Ma, db);
}
}
}
function oa(Ja, Ka, La, Ma) {
var Na = l[Ka], Oa = v(Ja.v, Na.u), Pa = v(Ja.v, Na.v), Qa = Ja.v.h, Ra = t(Ja.v, [Na.n[0] * La + Ma[0], f + P.lado / 2 + Ma[1], Na.n[2] * La + Ma[2]]);
return [Oa[0] / Qa, Oa[1] / Qa, -Pa[0] / Qa * P.alta, -Pa[1] / Qa * P.alta, Ra[0], Ra[1]];
}
function pa(Ja, Ka, La, Ma) {
var Na = V((La - 0.70) / 0.30) * Ka, Oa, Pa; if (Na < 0.02) return;
for (Oa in la) {
Pa = u(Ja.v, l[la[Oa]].n); if (Pa <= 0.02) continue;
Ja.l.push({ t: "texto", id: "bim-" + la[Oa], s: "BIM", m: oa(Ja, la[Oa], Ma, [0, 0, 0]), px: Ja.v.h * o.bim, cor: "#ffffff", a: Na * za(Pa, 0.05, 0.22), halo: "rgba(10,38,84,.55)", lh: 1.6 });
}
}
function qa(Ja, Ka, La, Ma, Na, Oa) {
var Pa = la[La], Qa = l[Pa].n, Ra = Ka.b, Sa = ka[La], Ta = (1 - V(Ma / 0.13)) * V((Na - 0.70) / 0.30);
if (Ta < 0.02 || Math.abs(Qa[0] * Ra.casa[0] + Qa[2] * Ra.casa[2] + Ra.r - Oa) > 1e-6) return;
Ja.l.push({ t: "letras", id: "bim-" + Pa, s: "BIM", p: [t(Ja.v, Ka.v[Sa[0]]), t(Ja.v, Ka.v[Sa[1]]), t(Ja.v, Ka.v[Sa[2]]), t(Ja.v, Ka.v[Sa[3]])],
m: oa(Ja, Pa, Oa, [Ka.c[0] - Ra.casa[0], Ka.c[1] - Ra.casa[1], Ka.c[2] - Ra.casa[2]]), px: Ja.v.h * o.bim, cor: "#ffffff", a: Ta });
}
function ra(Ja, Ka, La) {
var Ma = La.montagem == null ? 1 : La.montagem, Na = La.entrada == null ? 1 : La.entrada, Oa;
if (Ma < 1) {
na(Ja, Ka * (1 - V((Ma - 0.95) / 0.05)), Ma, Na);
Oa = V((Ma - 0.905) / 0.07); if (Oa < 0.01) return;
Ka *= Oa;
}
O(Ja, Ka);
}
var sa = Math.cos(3 * Math.PI / 180);
function ta() { this.fase = "espera"; this.t = 0; this.ult = 0; this.rep = null; this.ges = -1e9; this.preso = false; this.pede = false; this.ini = 0; this.vez = -1e9; }
ta.prototype.entrar = function (Ja) { this.fase = "chega"; this.t = 0; this.ult = Ja; this.rep = null; this.ges = -1e9; this.preso = false; this.pede = false; this.vez = -1e9; };
ta.prototype.sair = function () { this.fase = "espera"; };
ta.prototype.gesto = function (Ja, Ka) { this.ges = Ja; this.preso = !!Ka; };
ta.prototype.girou = function (Ja, Ka) {
if (this.fase !== "cubo" && this.fase !== "chega") return false;
if (!this.rep) { this.rep = Ja.slice(0); this.vez = Ka; this.ini = Ka; return false; }
var La = 0, Ma; for (Ma = 0; Ma < 9; Ma++) La += this.rep[Ma] * Ja[Ma];
if (Ka - this.vez > 250) this.ini = Ka;
this.vez = Ka;
var Na = this.preso || Ka - this.ges < Q.gesto || Ka - this.ini > Q.sozinho;
if (!Na) { if (Ka - this.ini < 1) this.rep = Ja.slice(0); return false; }
if ((La - 1) / 2 > sa) return false;
if (this.fase === "chega") { this.pede = true; return false; }
this.fase = "monta"; this.t = 0; this.ult = Ka; return true;
};
ta.prototype.quadro = function (Ja) {
var Ka = Math.max(0, Math.min(Q.quadro, Ja - this.ult)), La = { montagem: 1, entrada: 1, brilho: 0, anima: false }; this.ult = Ja;
if (this.fase === "espera") { La.montagem = 0; La.entrada = 0; return La; }
if (this.fase === "logo") return La;
if (this.fase === "cubo") { La.montagem = 0; return La; }
this.t += Ka;
if (this.fase === "chega") {
if (this.t < Q.chega) { La.montagem = 0; La.entrada = this.t / Q.chega; La.anima = true; return La; }
La.montagem = 0;
if (this.pede) { this.pede = false; this.fase = "monta"; this.t = 0; La.anima = true; } else this.fase = "cubo";
return La;
}
if (this.t >= Q.monta + Q.brilho) { this.fase = "logo"; return La; }
La.anima = true; La.montagem = Math.min(1, this.t / Q.monta); La.brilho = Math.max(0, (this.t - 0.94 * Q.monta) / (0.06 * Q.monta + Q.brilho));
return La;
};
function ua(Ja, Ka) {
var La = Ja[7] >= 0 ? 1 : -1, Ma = -Ja[6] + La * Ja[3], Na = -Ja[8] + La * Ja[5];
var Oa = Math.atan2(-Ma, -Na) * 180 / Math.PI;
if (Ka != null && Math.abs(((Oa - Ka * 90) % 360 + 540) % 360 - 180) <= 52) return Ka;
return ((Math.round(Oa / 90 - 0.02) % 4) + 4) % 4;
}
var va = [[1, 0, 0], [0, 0, -1], [-1, 0, 0], [0, 0, 1]];
var wa = [[0, 0, -1], [-1, 0, 0], [0, 0, 1], [1, 0, 0]];
function xa(Ja, Ka, La, Ma, Na) { return [Ja[0] + Ka[0] * La + (Ma ? Ma[0] * Na : 0), Ja[1] + Ka[1] * La + (Ma ? Ma[1] * Na : 0), Ja[2] + Ka[2] * La + (Ma ? Ma[2] * Na : 0)]; }
function ya(Ja, Ka, La, Ma, Na, Oa, Pa, Qa, Ra, Sa) {
var Ta = t(Ja.v, Ma), Ua = v(Ja.v, Na), Va = v(Ja.v, Oa), Wa = Ja.v.h;
Ja.l.push({ t: "texto", id: Ka, s: La, m: [Ua[0] / Wa, Ua[1] / Wa, -Va[0] / Wa, -Va[1] / Wa, Ta[0], Ta[1]], px: Pa, cor: Qa, a: Ra, halo: Sa || "" });
}
function za(Ja, Ka, La) { return Math.max(0, Math.min(1, (Ja - Ka) / (La - Ka))); }
var Aa = 0.56;
function Ba(Ja, Ka, La) {
var Ma = l[Ja]; if (!Ma) return null;
if (m.indexOf(Ja) >= 0 && Ka === 0 && La === -1) La = 0;
return [Ma.n[0] + Ma.u[0] * Ka + Ma.v[0] * La, Ma.n[1] + Ma.u[1] * Ka + Ma.v[1] * La, Ma.n[2] + Ma.u[2] * Ka + Ma.v[2] * La];
}
function Ca(Ja) {
var Ka = [], La, Ma, Na, Oa, Pa, Qa = Math.abs(Ja[0]) + Math.abs(Ja[1]) + Math.abs(Ja[2]);
function Ra(Sa) { return Sa > 0.5 ? [Aa, 1] : (Sa < -0.5 ? [-1, -Aa] : [-Aa, Aa]); }
for (La in l) {
Ma = l[La]; Na = Ma.n[0] * Ja[0] + Ma.n[1] * Ja[1] + Ma.n[2] * Ja[2]; if (Na < 0.5) continue;
Oa = Qa < 1.5 ? [-1, 1] : Ra(Ma.u[0] * Ja[0] + Ma.u[1] * Ja[1] + Ma.u[2] * Ja[2]);
Pa = Qa < 1.5 ? [-1, 1] : Ra(Ma.v[0] * Ja[0] + Ma.v[1] * Ja[1] + Ma.v[2] * Ja[2]);
Ka.push({ face: La, n: Ma.n, p: [xa(Ma.n, Ma.u, Oa[0], Ma.v, Pa[0]), xa(Ma.n, Ma.u, Oa[1], Ma.v, Pa[0]), xa(Ma.n, Ma.u, Oa[1], Ma.v, Pa[1]), xa(Ma.n, Ma.u, Oa[0], Ma.v, Pa[1])] });
}
return Ka;
}
function Da(Ja, Ka) {
var La = 1e9, Ma = 1e9, Na, Oa = P.lado / 2, Pa = [[0, 0], [3 * b, 0], [0, c + e], [3 * b, c + e]];
for (Na = 0; Na < 4; Na++) {
La = Math.min(La, t(Ja, j(Pa[Na][0], d, Pa[Na][1]))[1]);
Ma = Math.min(Ma, t(Ja, [Na & 1 ? Oa : -Oa, f + P.lado, Na & 2 ? Oa : -Oa])[1]);
}
if (Ka != null && Ka < 1) La = Ma + (La - Ma) * V((Ka - 0.1) / 0.8);
return { x: Ja.cx, y: La - 9.5, a: za(Ja.r[7], -0.16, -0.02) };
}
function Ea(Ja, Ka) {
Ka = Ka || {};
var La = new G(Ja), Ma = Ja.r[7] > 0, Na = ua(Ja.r, Ka.quadrante), Oa = Ka.px || Ja.h * o.base, Pa = Ka.alvo;
function Qa(Wa, Xa, Ya) { return [Wa.n[0] + Wa.u[0] * Xa, Ya, Wa.n[2] + Wa.u[2] * Xa]; }
function Ra(Wa) { return !!Pa && Math.abs(Pa[0] - Wa[0]) + Math.abs(Pa[1] - Wa[1]) + Math.abs(Pa[2] - Wa[2]) < 1e-6; }
function Sa() {
var Wa = [[-1, f, -1], [1, f, -1], [1, f, 1], [-1, f, 1]], Xa, Ya, Za, _a;
if (Ma) {
La.poli("tampo", Wa, y, { gr: La.grad([0, f, -1], [0, f, 1], x, Ra(y) ? [[0, "#1d5596"], [1, "#2a6db8"]] : [[0, "#12305b"], [1, "#1a4475"]]), a: 1 });
for (Xa = -2; Xa <= 2; Xa++) {
La.linha("malha", [[Xa * 0.4, f, -1], [Xa * 0.4, f, 1]], { tr: "#5f9bdc", la: 0.6, ta: 0.34 });
La.linha("malha", [[-1, f, Xa * 0.4], [1, f, Xa * 0.4]], { tr: "#5f9bdc", la: 0.6, ta: 0.34 });
}
var $a = []; for (Xa = 0; Xa < 4; Xa++) $a.push(t(Ja, Wa[Xa]));
La.l.push({ t: "recorte", p: $a });
var ab = new G(s(Ja)); ra(ab, 0.24, Ka);
for (Xa = 0; Xa < ab.l.length; Xa++) { ab.l[Xa].id = "reflexo-" + ab.l[Xa].id; La.l.push(ab.l[Xa]); }
La.l.push({ t: "fim-recorte" });
}
for (Xa = 0; Xa < 4; Xa++) {
Ya = m[Xa]; Za = l[Ya]; _a = u(Ja, Za.n);
if (!La.poli("base-" + Ya, [Qa(Za, -1, -1), Qa(Za, 1, -1), Qa(Za, 1, f), Qa(Za, -1, f)], Za.n,
{ gr: La.grad(Qa(Za, -1, f), Qa(Za, -1, -1), Za.u, Ra(Za.n) ? [[0, "#2f7fdc"], [1, "#1b57a3"]] : [[0, "#173c6d"], [1, "#0b1f3d"]]), a: 1 })) continue;
ya(La, "nome-" + Ya, (Ka.nomes || k)[Ya], [Za.n[0], (f - 1) / 2, Za.n[2]], Za.u, Za.v, Oa, "#ffffff", za(_a, 0.14, 0.34));
}
if (!Ma) {
La.poli("fundo", [[-1, -1, 1], [1, -1, 1], [1, -1, -1], [-1, -1, -1]], B, { cor: Ra(B) ? "#1f61b0" : "#123059", a: 1 });
ya(La, "nome-inferior", k.inferior, [0, -1, 0], va[Na], [-wa[Na][0], 0, -wa[Na][2]], Oa * 1.26, "#ffffff", za(-Ja.r[7], 0.14, 0.34));
}
function bb(cb, db, eb, fb) {
var gb = (u(Ja, eb) > 1e-6 ? 1 : 0) + (u(Ja, fb) > 1e-6 ? 1 : 0);
if (gb) La.linha(gb === 1 ? "contorno" : "quina", [cb, db], gb === 1 ? { tr: "#a9d4ff", la: 1.1, ta: 0.9 } : { tr: "#8dbdf0", la: 0.8, ta: 0.55 });
}
for (Xa = 0; Xa < 4; Xa++) {
Za = l[m[Xa]];
bb(Qa(Za, 1, -1), Qa(Za, 1, f), Za.n, l[m[(Xa + 1) % 4]].n);
bb(Qa(Za, -1, f), Qa(Za, 1, f), Za.n, y);
bb(Qa(Za, -1, -1), Qa(Za, 1, -1), Za.n, B);
}
}
La.brilho = Ka.brilho || 0; La.quad = Ka.quadrante;
La.fases = function (Wa) { return Ka.montagem == null || Ka.montagem >= 1 ? 1 : U(Ka.montagem, Wa); };
if (Ma) { Sa(); ra(La, 1, Ka); } else { ra(La, 1, Ka); Sa(); }
if (Pa) {
var Ta = Ca(Pa), Ua = Math.abs(Pa[0]) + Math.abs(Pa[1]) + Math.abs(Pa[2]) < 1.5, Va;
for (Va = 0; Va < Ta.length; Va++) La.poli("realce", Ta[Va].p, Ta[Va].n, { cor: "#6db4ff", a: Ua ? 0.14 : 0.24, por: "#1c5590", tr: "#d8edff", la: 1, ta: 0.9 });
}
La.l.quadrante = Na;
La.l.topo = Da(Ja, Ka.montagem);
return La.l;
}
function Fa(Ja, Ka, La) { Ja.beginPath(); Ja.moveTo(Ka[0][0], Ka[0][1]); for (var Ma = 1; Ma < Ka.length; Ma++) Ja.lineTo(Ka[Ma][0], Ka[Ma][1]); if (La) Ja.closePath(); }
function Ga(Ja, Ka) {
if (!Ka.gr) return Ka.cor || "";
var La = Ka.gr.g, Ma = Ka.gr.s, Na = Math.abs(La[2] - La[0]) + Math.abs(La[3] - La[1]);
if (Na < 0.5) return Ma[Math.floor(Ma.length / 2)][1];
var Oa = Ja.createLinearGradient(La[0], La[1], La[2], La[3]);
for (var Pa = 0; Pa < Ma.length; Pa++) Oa.addColorStop(Ma[Pa][0], Ma[Pa][1]);
return Oa;
}
function Ha(Ja, Ka, La) {
La = La || {};
var Ma = La.escala || 1, Na, Oa;
Ja.setTransform(Ma, 0, 0, Ma, 0, 0);
if (La.w) Ja.clearRect(0, 0, La.w, La.h);
Ja.lineJoin = "round"; Ja.lineCap = "round";
for (Na = 0; Na < Ka.length; Na++) {
Oa = Ka[Na];
if (Oa.t === "recorte") { Ja.save(); Fa(Ja, Oa.p, true); Ja.clip(); continue; }
if (Oa.t === "fim-recorte") { Ja.restore(); continue; }
if (Oa.t === "poli") {
Fa(Ja, Oa.p, true); Ja.globalAlpha = Oa.a; Ja.fillStyle = Ga(Ja, Oa); Ja.fill();
if (Oa.gr && Oa.a > 0.9) { Ja.strokeStyle = Ja.fillStyle; Ja.lineWidth = 0.5; Ja.stroke(); }
if (Oa.luz) { Ja.globalAlpha = Oa.luz; Ja.fillStyle = "#ffffff"; Ja.fill(); }
if (Oa.por) { Ja.globalAlpha = Oa.ta * 0.55; Ja.strokeStyle = Oa.por; Ja.lineWidth = Oa.la + 1.3; Ja.stroke(); }
if (Oa.tr) { Ja.globalAlpha = Oa.ta; Ja.strokeStyle = Oa.tr; Ja.lineWidth = Oa.la; Ja.stroke(); }
} else if (Oa.t === "linha") {
if (Oa.por) { Fa(Ja, Oa.p, false); Ja.globalAlpha = Oa.ta * 0.55; Ja.strokeStyle = Oa.por; Ja.lineWidth = Oa.la + 1.3; Ja.stroke(); }
Fa(Ja, Oa.p, false); Ja.globalAlpha = Oa.ta; Ja.strokeStyle = Oa.tr; Ja.lineWidth = Oa.la; Ja.stroke();
} else if (Oa.t === "texto" && Oa.a > 0.01) {
Ja.save();
Ja.transform(Oa.m[0], Oa.m[1], Oa.m[2], Oa.m[3], Oa.m[4], Oa.m[5]);
Ja.globalAlpha = Oa.a; Ja.font = "700 " + Oa.px + "px Arial, 'Segoe UI', sans-serif"; Ja.textAlign = "center"; Ja.textBaseline = "middle";
if (Oa.halo) { Ja.strokeStyle = Oa.halo; Ja.lineWidth = Oa.lh || 3; Ja.strokeText(Oa.s, 0, 0.5); }
Ja.fillStyle = Oa.cor; Ja.fillText(Oa.s, 0, 0.5);
Ja.restore();
} else if (Oa.t === "letras") {
Ja.save(); Fa(Ja, Oa.p, true); Ja.clip();
Ja.transform(Oa.m[0], Oa.m[1], Oa.m[2], Oa.m[3], Oa.m[4], Oa.m[5]);
Ja.globalAlpha = Oa.a; Ja.font = "700 " + Oa.px + "px Arial, 'Segoe UI', sans-serif"; Ja.textAlign = "center"; Ja.textBaseline = "middle";
Ja.fillStyle = Oa.cor; Ja.fillText(Oa.s, 0, 0.5);
Ja.restore();
}
}
Ja.globalAlpha = 1;
}
var Ia = {
NOMES: k, FASES: n, faseEm: N, FACES: l, CHAO: f, ALTO: g, TELA: h,
MEDIDAS: { A: b, B: c, H: d, SALTO: e, K: i },
CUBO: P, TEMPO: Q, SOLTOS: da, blocos: ga, pose: ja, Cena: ta,
vista: r, lista: Ea, desenhar: Ha, quadrante: ua, placaTopo: Da, alvo: Ba, pedacos: Ca, projetar: t, frente: u
};
a.BimCuboLogo = Ia;
if (typeof module !== "undefined" && module.exports) module.exports = Ia;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
