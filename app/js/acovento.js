/*RA:bc0b9015860c3393dc5669bac3d40ff3:5e3d9cafc7a114b1780ead564202348c*/
(function (a) {
"use strict";
var b = "NBR 6123:1988";
var c = "1988 (conferir na 2023)";
var d = Math.PI / 180;
var e = ["frente", "fundo", "esquerda", "direita"];
var f = [0, 90, 180, 270];
var g = ["I", "II", "III", "IV", "V"];
function h(Oa, Pa) { if (Oa == null || Oa === "") return Pa; var Qa = Number(Oa); return isFinite(Qa) ? Qa : Pa; }
function i(Oa) { return typeof Oa === "number" && isFinite(Oa); }
function j(Oa, Pa) { var Qa = Math.pow(10, Pa == null ? 4 : Pa); return Math.round(Oa * Qa) / Qa; }
function k(Oa, Pa) {
if (!i(Oa)) return Oa === Infinity ? "∞" : String(Oa);
var Qa = Math.abs(Oa).toFixed(Pa == null ? 2 : Pa).replace(".", ",");
return (Oa < 0 && Number(Qa.replace(",", ".")) !== 0 ? "−" : "") + Qa;
}
function l(Oa, Pa) { var Qa = k(Oa, Pa == null ? 2 : Pa); if (Qa.indexOf(",") >= 0) Qa = Qa.replace(/0+$/, "").replace(/,$/, ""); return Qa; }
function m(Oa, Pa) { return (Oa > 0 ? "+" : "") + l(Oa, Pa); }
function n(Oa) { if (!i(Oa)) return String(Oa); var Pa = m(Oa, 3); return (Pa.indexOf(",") < 0 && Oa !== 0) ? Pa + ",0" : Pa; }
function o(Oa) { var Pa = l(Oa, 3); if (Pa.indexOf(",") < 0) return Pa + ",00"; return Pa.split(",")[1].length < 2 ? Pa + "0" : Pa; }
function p(Oa) { var Pa = l(Math.abs(Oa), 2); return (Oa > 0 ? "+" : (Oa < 0 && Pa !== "0" ? "-" : "")) + Pa; }
function q(Oa, Pa, Qa, Ra, Sa) { return Qa === Pa ? Ra : Ra + (Sa - Ra) * (Oa - Pa) / (Qa - Pa); }
function r(Oa) { var Pa = 0; Oa.forEach(function (Qa) { Pa += Qa.area; }); return Pa; }
function s(Oa, Pa) { return b + ", " + Oa + (Pa ? " — " + Pa : ""); }
function t(Oa, Pa) { return "NBR 6123:2023, " + Oa + " (texto da 2023 conferido, mesmos valores; " + b + (Pa ? ", " + Pa : "") + ")"; }
function u(Oa) { return i(Oa) ? "linha " + Oa : "linha " + Oa[0] + " (" + (Oa[1] + 1) + "º número)"; }
var v = {
I: { zg: 250, lzg: 817, b: [1.10, 1.11, 1.12], lb: [813, 814, 815], p: [0.06, 0.065, 0.07], lp: [819, 820, 821] },
II: { zg: 300, lzg: 827, b: [1.00, 1.00, 1.00], lb: [823, 824, 825], p: [0.085, 0.09, 0.10], lp: [833, 834, 835] },
III: { zg: 350, lzg: 841, b: [0.94, 0.94, 0.93], lb: [837, 838, 839], p: [0.10, 0.105, 0.115], lp: [843, 844, 845] },
IV: { zg: 420, lzg: 851, b: [0.86, 0.85, 0.84], lb: [847, 848, 849], p: [0.12, 0.125, 0.135], lp: [853, 854, 855] },
V: { zg: 500, lzg: 861, b: [0.74, 0.73, 0.71], lb: [857, 858, 859], p: [0.15, 0.16, 0.175], lp: [863, 864, 865] },
Fr: [1.00, 0.98, 0.95], lFr: [829, 830, 831]
};
var w = [
{ z: 5, linha: 927, v: [1.06, 1.04, 1.01, 0.94, 0.92, 0.89, 0.88, 0.86, 0.82, 0.79, 0.76, 0.73, 0.74, 0.72, 0.67] },
{ z: 10, linha: 943, v: [1.10, 1.09, 1.06, 1.00, 0.98, 0.95, 0.94, 0.92, 0.88, 0.86, 0.83, 0.80, 0.74, 0.72, 0.67] },
{ z: 15, linha: 959, v: [1.13, 1.12, 1.09, 1.04, 1.02, 0.99, 0.98, 0.96, 0.93, 0.90, 0.88, 0.84, 0.79, 0.76, 0.72] },
{ z: 20, linha: 975, v: [1.15, 1.14, 1.12, 1.06, 1.04, 1.02, 1.01, 0.99, 0.96, 0.93, 0.91, 0.88, 0.82, 0.80, 0.76] },
{ z: 30, linha: 991, v: [1.17, 1.17, 1.15, 1.10, 1.08, 1.06, 1.05, 1.03, 1.00, 0.98, 0.96, 0.93, 0.87, 0.85, 0.82] },
{ z: 40, linha: 1007, v: [1.20, 1.19, 1.17, 1.13, 1.11, 1.09, 1.08, 1.06, 1.04, 1.01, 0.99, 0.96, 0.91, 0.89, 0.86] },
{ z: 50, linha: 1023, v: [1.21, 1.21, 1.19, 1.15, 1.13, 1.12, 1.10, 1.09, 1.06, 1.04, 1.02, 0.99, 0.94, 0.93, 0.89] },
{ z: 60, linha: 1039, v: [1.22, 1.22, 1.21, 1.16, 1.15, 1.14, 1.12, 1.11, 1.09, 1.07, 1.04, 1.02, 0.97, 0.95, 0.92] },
{ z: 80, linha: 1055, v: [1.25, 1.24, 1.23, 1.19, 1.18, 1.17, 1.16, 1.14, 1.12, 1.10, 1.08, 1.06, 1.01, 1.00, 0.97] },
{ z: 100, linha: 1071, v: [1.26, 1.26, 1.25, 1.22, 1.21, 1.20, 1.18, 1.17, 1.15, 1.13, 1.11, 1.09, 1.05, 1.03, 1.01] },
{ z: 120, linha: 1087, v: [1.28, 1.28, 1.27, 1.24, 1.23, 1.22, 1.20, 1.20, 1.18, 1.16, 1.14, 1.12, 1.07, 1.06, 1.04] },
{ z: 140, linha: 1103, v: [1.29, 1.29, 1.28, 1.25, 1.24, 1.24, 1.22, 1.22, 1.20, 1.18, 1.16, 1.14, 1.10, 1.09, 1.07] },
{ z: 160, linha: 1119, v: [1.30, 1.30, 1.29, 1.27, 1.26, 1.25, 1.24, 1.23, 1.22, 1.20, 1.18, 1.16, 1.12, 1.11, 1.10] },
{ z: 180, linha: 1135, v: [1.31, 1.31, 1.31, 1.28, 1.27, 1.27, 1.26, 1.25, 1.23, 1.22, 1.20, 1.18, 1.14, 1.14, 1.12] },
{ z: 200, linha: 1151, v: [1.32, 1.32, 1.32, 1.29, 1.28, 1.28, 1.27, 1.26, 1.25, 1.23, 1.21, 1.20, 1.16, 1.16, 1.14] },
{ z: 250, linha: 1167, v: [1.34, 1.34, 1.33, 1.31, 1.31, 1.31, 1.30, 1.29, 1.28, 1.27, 1.25, 1.23, 1.20, 1.20, 1.18] },
{ z: 300, linha: 1183, v: [null, null, null, 1.34, 1.33, 1.33, 1.32, 1.32, 1.31, 1.29, 1.27, 1.26, 1.23, 1.23, 1.22] },
{ z: 350, linha: 1199, v: [null, null, null, null, null, null, 1.34, 1.34, 1.33, 1.32, 1.30, 1.29, 1.26, 1.26, 1.26] },
{ z: 400, linha: 1215, v: [null, null, null, null, null, null, null, null, null, 1.34, 1.32, 1.32, 1.29, 1.29, 1.29] },
{ z: 420, linha: 1231, v: [null, null, null, null, null, null, null, null, null, 1.35, 1.35, 1.33, 1.30, 1.30, 1.30] },
{ z: 450, linha: 1247, v: [null, null, null, null, null, null, null, null, null, null, null, null, 1.32, 1.32, 1.32] },
{ z: 500, linha: 1263, v: [null, null, null, null, null, null, null, null, null, null, null, null, 1.34, 1.34, 1.34] }
];
var x = {
1: { s3: 1.10, l: 880, desc: "edificações cuja ruína total ou parcial pode afetar a segurança ou possibilidade de socorro a pessoas após uma tempestade destrutiva (hospitais, quartéis de bombeiros e de forças de segurança, centrais de comunicação etc.)" },
2: { s3: 1.00, l: 885, desc: "edificações para hotéis e residências; edificações para comércio e indústria com alto fator de ocupação" },
3: { s3: 0.95, l: 890, desc: "edificações e instalações industriais com baixo fator de ocupação (depósitos, silos, construções rurais etc.)" },
4: { s3: 0.88, l: 893, desc: "vedações (telhas, vidros, painéis de vedação etc.)" },
5: { s3: 0.83, l: 896, desc: "edificações temporárias; estruturas dos grupos 1 a 3 durante a construção" }
};
var y = 20230, z = 0.92;
var A = {
1: { s3: 1.11, curto: "Socorro, pontes, inflamáveis", desc: "ruína que prejudica o socorro (hospitais, bombeiros, centrais de comunicação e controle), pontes, estruturas com substâncias inflamáveis, tóxicas ou explosivas" },
2: { s3: 1.06, curto: "Aglomeração de pessoas", desc: "locais com mais de 300 pessoas, creches com mais de 150 e escolas com mais de 250" },
3: { s3: 1.00, curto: "Moradia, comércio, indústria", desc: "residências, hotéis, comércio e indústrias" },
4: { s3: 0.95, curto: "Sem ocupação humana", desc: "depósitos, silos e construções rurais sem ocupação humana" },
5: { s3: 0.83, curto: "Temporária (até 2 anos)", desc: "edificações temporárias e estruturas em construção, por até 2 anos" }
};
var B = {
col: ["A1B1", "A2B2", "C", "D", "A", "B", "C1D1", "C2D2", "cpeMedio"],
linhas: [
{ faixaHb: 1, faixaAb: 1, rot: "h/b ≤ 1/2 e 1 ≤ a/b ≤ 3/2", v: [-0.8, -0.5, 0.7, -0.4, 0.7, -0.4, -0.8, -0.4, -0.9], l: [1616, 1617, 1618, 1619, 1620, 1621, 1622, 1623, 1624] },
{ faixaHb: 1, faixaAb: 2, rot: "h/b ≤ 1/2 e 2 ≤ a/b ≤ 4", v: [-0.8, -0.4, 0.7, -0.3, 0.7, -0.5, -0.9, -0.5, -1.0], l: [1628, 1629, 1630, 1631, [1632, 0], [1632, 1], 1633, 1634, 1635] },
{ faixaHb: 2, faixaAb: 1, rot: "1/2 < h/b ≤ 3/2 e 1 ≤ a/b ≤ 3/2", v: [-0.9, -0.5, 0.7, -0.5, 0.7, -0.5, -0.9, -0.5, -1.1], l: [1653, 1654, 1655, 1656, [1657, 0], [1657, 1], 1658, 1659, 1660] },
{ faixaHb: 2, faixaAb: 2, rot: "1/2 < h/b ≤ 3/2 e 2 ≤ a/b ≤ 4", v: [-0.9, -0.4, 0.7, -0.3, 0.7, -0.6, -0.9, -0.5, -1.1], l: [1680, 1681, 1682, 1683, [1684, 0], [1684, 1], 1685, 1686, 1687] },
{ faixaHb: 3, faixaAb: 1, rot: "3/2 < h/b ≤ 6 e 1 ≤ a/b ≤ 3/2", v: [-1.0, -0.6, 0.8, -0.6, 0.8, -0.6, -1.0, -0.6, -1.2], l: [1698, 1699, 1700, 1701, [1702, 0], [1702, 1], 1703, 1704, 1705] },
{ faixaHb: 3, faixaAb: 2, rot: "3/2 < h/b ≤ 6 e 2 ≤ a/b ≤ 4", v: [-1.0, -0.5, 0.8, -0.3, 0.8, -0.6, -1.0, -0.6, -1.2], l: [1713, 1714, 1715, 1716, [1717, 0], [1717, 1], 1718, 1719, 1720] }
],
a3b3: -0.2, la3b3: 1590
};
var C = {
pdf: 15, ltitulo: 1764, lnotas: "1752–1763",
blocos: [
{ rot: "h/b ≤ 1/2", hbMax: 0.5,
th: [0, 5, 10, 15, 20, 30, 45, 60],
EF: [-0.8, -0.9, -1.2, -1.0, -0.4, 0, 0.3, 0.7],
GH: [-0.4, -0.4, -0.4, -0.4, -0.4, -0.4, -0.5, -0.6],
EG: [-0.8, -0.8, -0.8, -0.8, -0.7, -0.7, -0.7, -0.7],
FH: [-0.4, -0.4, -0.6, -0.6, -0.6, -0.6, -0.6, -0.6],
oitao: [-2.0, -1.4, -1.4, -1.4, -1.0, -0.8, null, null],
beiral1: [-2.0, -1.2, -1.4, -1.2, null, null, null, null],
beiral2: [-2.0, -1.2, null, null, null, null, null, null],
cumeeira: ["--", -1.0, -1.2, -1.2, -1.2, -1.1, -1.1, -1.1] },
{ rot: "1/2 < h/b ≤ 3/2", hbMax: 1.5,
th: [0, 5, 10, 15, 20, 30, 45, 60],
EF: [-0.8, -0.9, -1.1, -1.0, -0.7, -0.2, 0.2, 0.6],
GH: [-0.6, -0.6, -0.6, -0.6, -0.5, -0.5, -0.5, -0.5],
EG: [-1.0, -0.9, -0.8, -0.8, -0.8, -0.8, -0.8, -0.8],
FH: [-0.6, -0.6, -0.6, -0.6, -0.6, -0.8, -0.8, -0.8],
oitao: [-2.0, -2.0, -2.0, -1.8, -1.5, -1.0, null, null],
beiral1: [-2.0, -2.0, -2.0, -1.5, -1.5, null, null, null],
beiral2: [-2.0, -1.5, -1.5, -1.5, -1.5, null, null, null],
cumeeira: ["--", -1.0, -1.2, -1.2, -1.0, -1.0, null, null] },
{ rot: "3/2 < h/b ≤ 6", hbMax: 6,
th: [0, 5, 10, 15, 20, 30, 40, 50, 60],
EF: [-0.8, -0.8, -0.8, -0.8, -0.8, -1.0, -0.2, 0.2, 0.5],
GH: [-0.6, -0.6, -0.6, -0.6, -0.6, -0.5, -0.5, -0.5, -0.5],
EG: [-0.9, -0.8, -0.8, -0.8, -0.8, -0.8, -0.8, -0.8, -0.8],
FH: [-0.7, -0.8, -0.8, -0.8, -0.8, -0.7, -0.7, -0.7, -0.7],
oitao: [-2.0, -2.0, -2.0, -1.8, -1.5, -1.5, -1.0, null, null],
beiral1: [-2.0, -2.0, -2.0, -1.8, -1.5, null, null, null, null],
beiral2: [-2.0, -1.5, -1.5, -1.5, -1.5, null, null, null, null],
cumeeira: ["--", -1.0, -1.2, -1.2, -1.2, null, null, null, null] }
],
ij: -0.2, lij: 1762
};
var D = {
pdf: 16, ltitulo: 1772, lnotas: "1774–1779",
th: [5, 10, 15, 20, 25, 30],
a90: { H: [-1.0, -1.0, -0.9, -0.8, -0.7, -0.5], L: [-0.5, -0.5, -0.5, -0.5, -0.5, -0.5] },
a45: { H: [-1.0, -1.0, -1.0, -1.0, -1.0, -1.0], L: [-0.9, -0.8, -0.7, -0.6, -0.6, -0.6] },
a0: { A: [-1.0, -1.0, -1.0, -0.9, -0.8, -0.8], B: [-0.5, -0.5, -0.5, -0.5, -0.5, -0.5] },
am45: { H: [-0.9, -0.8, -0.6, -0.5, -0.3, -0.1], L: [-1.0, -1.0, -1.0, -1.0, -0.9, -0.6] },
am90: { H: [-0.5, -0.4, -0.3, -0.2, -0.1, 0], L: [-1.0, -1.0, -1.0, -1.0, -0.9, -0.6] },
medio: {
H1: [-2.0, -2.0, -1.8, -1.8, -1.8, -1.8],
H2: [-1.5, -1.5, -0.9, -0.8, -0.7, -0.5],
L1: [-2.0, -2.0, -1.8, -1.8, -0.9, -0.5],
L2: [-1.5, -1.5, -1.4, -1.4, -0.9, -0.5],
He: [-2.0, -2.0, -2.0, -2.0, -2.0, -2.0],
Le: [-2.0, -2.0, -2.0, -2.0, -2.0, -2.0] },
ij: -0.2, lij: 1779
};
var E = {
pdf: 34, ltitulo: 2604, faixa: [0, 0.7],
c1: function (Oa) { return { barl: 2.0, sota: Oa }; },
c2: function (Oa) {
if (Oa <= 0.2) return { barl: 2.0, sota: Oa };
if (Oa <= 0.3) return { barl: 6 - 20 * Oa, sota: 0.6 - 2 * Oa };
return null;
}
};
var F = {
pdf: 34, ltitulo: "2605–2606", faixa: [0.07, 0.6],
c1: function (Oa) { return Oa <= 0.4 ? { cpb: 2.4 * Oa + 0.6, cps: 3.0 * Oa - 0.5 } : { cpb: Math.min(2.4 * Oa + 0.6, 2.0), cps: 0.7 }; },
c2: function (Oa) { return Oa <= 0.4 ? { cpb: 0.6 * Oa - 0.74, cps: -1.0 } : { cpb: 6.5 * Oa - 3.1, cps: 5.0 * Oa - 3.0 }; }
};
var G = {
duasOpostas: { perm: 0.2, lperm: 1483, imperm: -0.3, limperm: 1485 },
quatro: [-0.3, 0], lquatro: "1492–1493",
estanque: [-0.2, 0], lestanque: "1536–1540",
barl: { razao: [1, 1.5, 2, 3, 6], cpi: [0.1, 0.3, 0.5, 0.6, 0.8], l: [1501, 1502, 1503, 1504, 1505] },
succao: { razao: [0.25, 0.5, 0.75, 1.0, 1.5, 3], cpi: [-0.4, -0.5, -0.6, -0.7, -0.8, -0.9], l: [1523, 1525, 1527, 1529, 1531, 1533] }
};
var H = {
lisa: { cf: 0.01, l: 1886, desc: "superfícies sem nervuras transversais à direção do vento" },
onduladas: { cf: 0.02, l: 1888, desc: "superfícies com nervuras arredondadas (ondulações) transversais à direção do vento" },
retangulares: { cf: 0.04, l: 1891, desc: "superfícies com nervuras retangulares transversais à direção do vento" }
};
function I(Oa, Pa) {
var Qa = Oa.length;
if (Pa <= Oa[0]) return { i0: 0, i1: 0, fora: Pa < Oa[0] };
if (Pa >= Oa[Qa - 1]) return { i0: Qa - 1, i1: Qa - 1, fora: Pa > Oa[Qa - 1] };
for (var Ra = 0; Ra < Qa - 1; Ra++) {
if (Pa === Oa[Ra]) return { i0: Ra, i1: Ra };
if (Pa > Oa[Ra] && Pa < Oa[Ra + 1]) return { i0: Ra, i1: Ra + 1 };
}
return { i0: Qa - 1, i1: Qa - 1 };
}
function J(Oa, Pa, Qa) {
var Ra = I(Oa, Qa);
if (Ra.i0 === Ra.i1) return { v: Pa[Ra.i0], interpolado: false, th0: Oa[Ra.i0], th1: Oa[Ra.i1] };
return { v: q(Qa, Oa[Ra.i0], Oa[Ra.i1], Pa[Ra.i0], Pa[Ra.i1]), interpolado: true, th0: Oa[Ra.i0], th1: Oa[Ra.i1], v0: Pa[Ra.i0], v1: Pa[Ra.i1] };
}
function K(Oa, Pa, Qa) {
var Ra = I(Oa, Qa);
function Sa(Va) { return typeof Va === "number" && isFinite(Va); }
if (Ra.i0 === Ra.i1) return Sa(Pa[Ra.i0]) ? { v: Pa[Ra.i0], interpolado: false } : null;
var Ta = Pa[Ra.i0], Ua = Pa[Ra.i1];
if (Sa(Ta) && Sa(Ua)) return { v: q(Qa, Oa[Ra.i0], Oa[Ra.i1], Ta, Ua), interpolado: true, th0: Oa[Ra.i0], th1: Oa[Ra.i1] };
if (Sa(Ta)) return { v: Ta, mantido: true, thCheio: Oa[Ra.i0], thVazio: Oa[Ra.i1] };
if (Sa(Ua)) return { v: Ua, mantido: true, thCheio: Oa[Ra.i1], thVazio: Oa[Ra.i0] };
return null;
}
function L(Oa, Pa) {
Oa = Oa || {};
var Qa = String(Oa.tipo || "plano").toLowerCase();
if (i(h(Oa.valor, NaN))) return { valor: h(Oa.valor), tipo: Qa, informado: true, formula: "S1 informado pelo usuário (estudo específico)", referencia: s("5.2") };
if (Qa === "plano") return { valor: 1, tipo: Qa, formula: "terreno plano ou fracamente acidentado: S1 = 1,0", referencia: s("5.2-a", "linha 567") };
if (Qa === "vale") return { valor: 0.9, tipo: Qa, formula: "vale profundo, protegido de ventos de qualquer direção: S1 = 0,9", referencia: s("5.2-c", "linhas 627–628") };
if (Qa !== "talude" && Qa !== "morro") return { erro: "s1.tipo deve ser plano, talude, morro ou vale" };
var Ra = h(Oa.theta, NaN), Sa = h(Oa.d, NaN);
if (!(Ra >= 0) || !(Sa > 0)) return { erro: "talude/morro: informe s1.theta (inclinação média, graus) e s1.d (desnível entre base e topo, m)" };
var Ta = Pa / Sa, Ua = 2.5 - Ta;
var Va = function (_a) { return Math.max(1, 1 + Ua * Math.tan((_a - 3) * d)); };
var Wa = Math.max(1, 1 + Ua * 0.31), Xa, Ya, Za = false;
if (Ra <= 3) { Xa = 1; Ya = "θ = " + l(Ra, 2) + "° ≤ 3°: S1 = 1,0"; }
else if (Ra < 6) {
Xa = q(Ra, 3, 6, 1, Va(6)); Za = true;
Ya = "3° < θ < 6°: interpolação linear entre S1(3°) = 1,0 e S1(6°) = 1,0 + (2,5 − z/d)·tg 3° = " + k(Va(6), 4);
} else if (Ra <= 17) {
Xa = Va(Ra);
Ya = "6° ≤ θ ≤ 17°: S1(z) = 1,0 + (2,5 − z/d)·tg(θ − 3°) ≥ 1 = 1,0 + (2,5 − " + k(Ta, 3) + ")·tg " + l(Ra - 3, 2) + "°";
} else if (Ra < 45) {
Xa = q(Ra, 17, 45, Va(17), Wa); Za = true;
Ya = "17° < θ < 45°: interpolação linear entre S1(17°) = 1,0 + (2,5 − z/d)·tg 14° = " + k(Va(17), 4) + " e S1(45°) = 1,0 + (2,5 − z/d)·0,31 = " + k(Wa, 4);
} else { Xa = Wa; Ya = "θ ≥ 45°: S1(z) = 1,0 + (2,5 − z/d)·0,31 ≥ 1 = 1,0 + (2,5 − " + k(Ta, 3) + ")·0,31"; }
return { valor: Xa, tipo: Qa, theta: Ra, d: Sa, z: Pa, ponto: "B (topo do " + Qa + ")", formula: Ya, interpolado: Za,
referencia: s("5.2-b", "linhas 568–626 (fórmulas na p. 5 do PDF; Figura 2, p. 7)") };
}
function M(Oa) { return Oa <= 20 ? "A" : (Oa <= 50 ? "B" : "C"); }
function N(Oa, Pa, Qa) {
var Ra = v[Oa], Sa = "ABC".indexOf(Pa);
if (g.indexOf(Oa) < 0 || !Ra || Sa < 0) return null;
var Ta = Oa === "V" ? 10 : 5;
var Ua = Math.min(Math.max(Qa, Ta), Ra.zg);
var Va = Ra.b[Sa] * v.Fr[Sa] * Math.pow(Ua / 10, Ra.p[Sa]);
return { valor: Va, categoria: Oa, classe: Pa, b: Ra.b[Sa], p: Ra.p[Sa], Fr: v.Fr[Sa], zg: Ra.zg, zmin: Ta, z: Qa, zUsado: Ua,
linhas: { b: Ra.lb[Sa], p: Ra.lp[Sa], Fr: v.lFr[Sa], zg: Ra.lzg } };
}
function O(Oa, Pa, Qa) {
var Ra = g.indexOf(Oa) * 3 + "ABC".indexOf(Pa);
if (g.indexOf(Oa) < 0 || "ABC".indexOf(Pa) < 0) return null;
var Sa = w.filter(function (Va) { return Va.v[Ra] != null; });
function Ta(Va) { return { z: Va.z, v: Va.v[Ra], linha: Va.linha + 1 + Ra }; }
if (Qa <= Sa[0].z) return [Ta(Sa[0])];
for (var Ua = 0; Ua < Sa.length - 1; Ua++) {
if (Qa === Sa[Ua + 1].z) return [Ta(Sa[Ua + 1])];
if (Qa < Sa[Ua + 1].z) return [Ta(Sa[Ua]), Ta(Sa[Ua + 1])];
}
return [Ta(Sa[Sa.length - 1])];
}
function P(Oa) {
var Pa = Number(Oa) - y, Qa = A[Pa];
if (Qa) return { valor: Qa.s3, grupo: Pa, codigo: Number(Oa), edicao: "2023", desc: Qa.desc, vedacao: Pa === 5 ? Qa.s3 : Qa.s3 * z,
referencia: "NBR 6123:2023, 5.4 / Tabela 4" };
var Ra = x[Oa];
return Ra ? { valor: Ra.s3, grupo: Number(Oa), codigo: Number(Oa), edicao: "1988", desc: Ra.desc, linha: Ra.l, vedacao: x[4].s3, referencia: s("5.4 / Tabela 3", "linha " + Ra.l) } : null;
}
function Q(Oa, Pa) { return "+" + k((Pa * Pa / (Oa * Oa) - 1) * 100, 0) + " %"; }
function R(Oa) {
var Pa = P(Oa); if (!Pa || Pa.edicao === "2023") return "";
var Qa = A, Ra = Pa.valor, Sa = {
1: "na 2023 o mesmo grupo vale " + k(Qa[1].s3) + " (pressão " + Q(Ra, Qa[1].s3) + ")",
2: "na 2023, moradia, comércio e indústria continuam com 1,00 (grupo 3); com aglomeração de pessoas (mais de 300, escola com mais de 250, creche com mais de 150) é " + k(Qa[2].s3) + " (pressão " + Q(Ra, Qa[2].s3) + ")",
3: "na 2023 o " + k(Qa[4].s3) + " só vale sem ocupação humana (grupo 4); com pessoas é " + k(Qa[3].s3) + " (pressão " + Q(Ra, Qa[3].s3) + ") e com inflamáveis é " + k(Qa[1].s3) + " (" + Q(Ra, Qa[1].s3) + ")",
4: "na 2023 não existe mais grupo de vedações: vale 0,92 × S3 da edificação, no mínimo 0,92 para moradia, comércio e indústria (pressão " + Q(Ra, 0.92) + ")",
5: "na 2023 o 0,83 vale para uso de até 2 anos"
};
return "S3 = " + k(Ra) + " é do grupo " + Pa.grupo + " da NBR 6123:1988; " + Sa[Pa.grupo] + ". Escolha o grupo da edição de 2023 e calcule de novo.";
}
function S(Oa) {
var Pa = [1, 2, 3, 4, 5].map(function (Ra) { return [String(y + Ra), Ra + " — " + A[Ra].curto + " (" + k(A[Ra].s3) + ")"]; });
var Qa = Oa == null || Oa === "" ? null : P(Oa);
if (Qa && Qa.edicao === "1988") Pa.push([String(Qa.codigo), "Edição de 1988, grupo " + Qa.grupo + " (" + k(Qa.valor) + ") — rever"]);
return Pa;
}
function T(Oa) {
return "Edições usadas: S3 pela NBR 6123:" + (Oa && Oa.edicao || "1988") + (Oa && Oa.edicao === "2023" ? " (Tabela 4)" : " (Tabela 3)") + " e pressão interna pela NBR 6123:2023; V0, S1, S2 e coeficientes de pressão externa pelas tabelas da NBR 6123:1988. " +
"O mapa, o S1, o S2 e os coeficientes de paredes e de telhado de duas águas têm os mesmos valores na edição de 2023; telhado de uma água, cobertura isolada e atrito não foram comparados com ela.";
}
var U = { 0: "frente", 90: "esquerda", 180: "fundo", 270: "direita" };
var V = { 0: "fundo", 90: "direita", 180: "frente", 270: "esquerda" };
var W = { 0: ["esquerda", "direita"], 90: ["frente", "fundo"], 180: ["esquerda", "direita"], 270: ["frente", "fundo"] };
var X = { frente: "fundo", fundo: "frente", esquerda: "direita", direita: "esquerda" };
function Y(Oa, Pa) { return U[Pa] === Oa ? "barlavento" : (V[Pa] === Oa ? "sotavento" : "paralela"); }
function Z(Oa, Pa) { return (Pa === "frente" || Pa === "fundo") ? Oa.b : Oa.a; }
function _(Oa, Pa) {
if (Pa === "frente" || Pa === "fundo") return Oa.cob === "duas-aguas" ? Oa.b * Oa.h + Oa.b * (Oa.hc - Oa.h) / 2 : Oa.b * (Oa.h + Oa.hc) / 2;
if (Oa.cob === "uma-agua") return Oa.a * (Pa === Oa.ladoAlto ? Oa.hc : Oa.h);
return Oa.a * Oa.h;
}
function $(Oa, Pa, Qa) {
if (Pa === 0) return Qa;
if (Pa === 180) return Oa.a - Qa;
if (Pa === 90) return Qa;
return Oa.b - Qa;
}
function aa(Oa, Pa, Qa, Ra) { return Math.max(0, Math.min(Pa, Ra) - Math.max(Oa, Qa)); }
function ba(Oa, Pa, Qa) {
Oa = Oa || {};
var Ra = h(Oa.a, NaN), Sa = h(Oa.b, NaN), Ta = h(Oa.h, NaN);
if (!(Ra > 0) || !(Sa > 0) || !(Ta > 0)) { Qa("geometria: informe a (comprimento), b (vão) e h (altura até o beiral), em metros, maiores que zero"); return null; }
if (Oa.cobertura && Oa.cobertura !== "uma-agua" && Oa.cobertura !== "duas-aguas") Pa("cobertura \"" + Oa.cobertura + "\" não reconhecida: adotada duas águas");
var Ua = Oa.cobertura === "uma-agua" ? "uma-agua" : "duas-aguas";
var Va = Ua === "duas-aguas" ? Sa / 2 : Sa;
var Wa = h(Oa.inclinacaoGraus, NaN), Xa = h(Oa.hCumeeira, NaN);
if (!i(Wa) && i(Xa)) Wa = Math.atan(Math.max(0, Xa - Ta) / Va) / d;
if (!i(Wa)) { Qa("geometria: informe inclinacaoGraus ou hCumeeira"); return null; }
if (Wa < 0 || Wa >= 90) { Qa("geometria: inclinação fora de 0° a 90°"); return null; }
var Ya = Ta + Va * Math.tan(Wa * d);
if (!i(Xa)) Xa = Ya;
else if (Math.abs(Xa - Ya) > 0.02 * Xa + 0.01) Pa("hCumeeira informada (" + k(Xa) + " m) difere da calculada pela inclinação (" + k(Ya) + " m): usada a informada como altura de referência");
var Za = Oa.ladoAlto === "direita" ? "direita" : "esquerda";
return { a: Ra, b: Sa, h: Ta, hc: Math.max(Xa, Ta), th: Wa, tg: Math.tan(Wa * d), cob: Ua, ladoAlto: Za,
aberta: !!Oa.aberta, obstrucoes: !!Oa.obstrucoes,
nervuras: H[Oa.nervuras] ? Oa.nervuras : "retangulares", nervurasInformadas: !!H[Oa.nervuras],
hParede: Ua === "uma-agua" ? Math.max(Ta, Xa) : Ta };
}
function ca(Oa, Pa) { for (var Qa = 0; Qa < B.linhas.length; Qa++) { var Ra = B.linhas[Qa]; if (Ra.faixaHb === Oa && Ra.faixaAb === Pa) return Ra; } return null; }
function da(Oa) {
var Pa = Math.max(Oa.a, Oa.b), Qa = Math.min(Oa.a, Oa.b), Ra = Oa.hParede;
var Sa = Ra / Qa, Ta = Pa / Qa;
var Ua = { aT: Pa, bT: Qa, hT: Ra, hb: Sa, ab: Ta, avisos: [], erro: null };
var Va = Sa <= 0.5 ? 1 : (Sa <= 1.5 ? 2 : (Sa <= 6 ? 3 : 0));
if (!Va) { Ua.erro = "paredes: h/b = " + k(Sa, 2) + " > 6, fora da Tabela 4"; return Ua; }
var Wa = ca(Va, 1), Xa = ca(Va, 2), Ya;
if (Ta <= 1.5) { Ya = Wa.v.slice(); Ua.usadas = [Wa]; Ua.interpolado = false; }
else if (Ta < 2) {
Ya = Wa.v.map(function (_a, $a) { return q(Ta, 1.5, 2, _a, Xa.v[$a]); });
Ua.usadas = [Wa, Xa]; Ua.interpolado = true;
} else {
Ya = Xa.v.slice(); Ua.usadas = [Xa]; Ua.interpolado = false;
if (Ta > 4) Ua.avisos.push("paredes: a/b = " + k(Ta, 2) + " > 4, além da última linha da Tabela 4 — adotados os valores de 2 ≤ a/b ≤ 4 (conferir)");
}
var Za = {}; B.col.forEach(function (_a, $a) { Za[_a] = j(Ya[$a], 6); });
Za.A3B3 = j(Ta >= 2 ? B.a3b3 : q(Ta, 1, 2, Wa.v[1], B.a3b3), 6);
Ua.a3Interpolado = Ta > 1 && Ta < 2;
Ua.c = Za;
Ua.x1 = Math.min(Math.max(Qa / 3, Pa / 4), 2 * Ra);
Ua.x2 = Math.min(2 * Ra, Qa / 2);
Ua.e = Math.min(0.2 * Qa, Ra);
return Ua;
}
function ea(Oa, Pa, Qa) {
var Ra = Oa.a >= Oa.b;
var Sa = (Qa === 0 || Qa === 180) ? Ra : !Ra;
var Ta = U[Qa], Ua = V[Qa], Va = W[Qa];
var Wa = { frente: [], fundo: [], esquerda: [], direita: [] };
var Xa = Z(Oa, Ta), Ya = Z(Oa, Va[0]);
function Za(ab, bb, cb, db, eb) {
var fb = $(Oa, Qa, cb), gb = $(Oa, Qa, db);
if (fb > gb) { var hb = fb; fb = gb; gb = hb; }
if (gb - fb > 1e-9) Wa[ab].push({ zona: bb, s0: j(fb, 6), s1: j(gb, 6), cpe: eb });
}
if (Sa) {
Wa[Ta].push({ zona: "C", s0: 0, s1: Xa, cpe: Pa.c.C });
Wa[Ua].push({ zona: "D", s0: 0, s1: Xa, cpe: Pa.c.D });
[["A", Va[0]], ["B", Va[1]]].forEach(function (ab) {
Za(ab[1], ab[0] + "1", 0, Pa.x1, Pa.c.A1B1);
Za(ab[1], ab[0] + "2", Pa.x1, Ya / 2, Pa.c.A2B2);
Za(ab[1], ab[0] + "3", Ya / 2, Ya, Pa.c.A3B3);
});
} else {
Wa[Ta].push({ zona: "A", s0: 0, s1: Xa, cpe: Pa.c.A });
Wa[Ua].push({ zona: "B", s0: 0, s1: Xa, cpe: Pa.c.B });
[["C", Va[0]], ["D", Va[1]]].forEach(function (ab) {
Za(ab[1], ab[0] + "1", 0, Pa.x2, Pa.c.C1D1);
Za(ab[1], ab[0] + "2", Pa.x2, Ya, Pa.c.C2D2);
});
}
e.forEach(function (ab) { Wa[ab].sort(function (bb, cb) { return bb.s0 - cb.s0; }); });
var _a = $(Oa, Qa, 0), $a = $(Oa, Qa, Pa.e);
return { d: Qa, alfaTabela: Sa ? 0 : 90, zonas: Wa, faixaAltaSuccao: { faces: Va.slice(), s0: Math.min(_a, $a), s1: Math.max(_a, $a), cpe: Pa.c.cpeMedio } };
}
function fa(Oa) { var Pa = 0, Qa = 0; Oa.forEach(function (Ra) { Pa += Ra.cpe * (Ra.s1 - Ra.s0); Qa += Ra.s1 - Ra.s0; }); return Qa > 0 ? Pa / Qa : NaN; }
function ga(Oa, Pa, Qa) {
var Ra = 0, Sa = 0;
Oa.forEach(function (Ta) { var Ua = aa(Pa, Qa, Ta.s0, Ta.s1); Ra += Ta.cpe * Ua; Sa += Ua; });
return Sa > 0 ? Ra / Sa : fa(Oa);
}
function ha(Oa, Pa, Qa) { return Oa.filter(function (Ra) { return aa(Pa, Qa, Ra.s0, Ra.s1) > 1e-9; }); }
function ia(Oa) {
var Pa = Oa.h / Oa.b, Qa = Oa.a / Oa.b, Ra = Oa.th, Sa = { tabela: 5, hb: Pa, ab: Qa, avisos: [], erro: null };
if (Oa.a < Oa.b) { Sa.erro = "cobertura: a Tabela 5 pede a ≥ b, com a cumeeira ao longo do lado maior (comprimento " + k(Oa.a) + " m < vão " + k(Oa.b) + " m)"; return Sa; }
var Ta = Pa <= 0.5 ? C.blocos[0] : (Pa <= 1.5 ? C.blocos[1] : (Pa <= 6 ? C.blocos[2] : null));
if (!Ta) { Sa.erro = "cobertura: h/b = " + k(Pa, 2) + " > 6, fora da Tabela 5"; return Sa; }
if (Ra > Ta.th[Ta.th.length - 1]) { Sa.erro = "cobertura: θ = " + l(Ra, 2) + "° > 60°, fora da Tabela 5"; return Sa; }
var Ua = {}, Va = {};
["EF", "GH", "EG", "FH"].forEach(function (Xa) { var Ya = J(Ta.th, Ta[Xa], Ra); Ua[Xa] = j(Ya.v, 6); Va[Xa] = Ya; });
Ua.IJ = j(Qa >= 2 ? C.ij : q(Qa, 1, 2, Ua.FH, C.ij), 6);
var Wa = {};
["oitao", "beiral1", "beiral2", "cumeeira"].forEach(function (Xa) { Wa[Xa] = K(Ta.th, Ta[Xa], Ra); if (Wa[Xa]) Wa[Xa].v = j(Wa[Xa].v, 6); });
Sa.c = Ua; Sa.info = Va; Sa.loc = Wa; Sa.bloco = Ta; Sa.ijInterpolado = Qa > 1 && Qa < 2;
Sa.y = Math.min(Oa.h, 0.15 * Oa.b);
Sa.y1 = Math.min(Math.max(Oa.b / 3, Oa.a / 4), 2 * Oa.h);
return Sa;
}
function ja(Oa, Pa, Qa) {
var Ra = Oa.b, Sa = Oa.a, Ta = Ra / 2, Ua = [];
function Va(Ya, Za, _a, $a, ab, bb, cb) { if ($a - _a > 1e-9 && bb - ab > 1e-9) Ua.push({ zona: Ya, agua: Za, x0: j(_a, 6), x1: j($a, 6), z0: j(ab, 6), z1: j(bb, 6), cpe: cb }); }
if (Qa === 90 || Qa === 270) {
var Wa = Qa === 90;
Va("EF", Wa ? "esquerda" : "direita", Wa ? 0 : Ta, Wa ? Ta : Ra, 0, Sa, Pa.c.EF);
Va("GH", Wa ? "direita" : "esquerda", Wa ? Ta : 0, Wa ? Ra : Ta, 0, Sa, Pa.c.GH);
} else {
var Xa = Qa === 0 ? [["EG", 0, Pa.y1], ["FH", Pa.y1, Sa / 2], ["IJ", Sa / 2, Sa]] : [["EG", Sa - Pa.y1, Sa], ["FH", Sa / 2, Sa - Pa.y1], ["IJ", 0, Sa / 2]];
Xa.forEach(function (Ya) { Va(Ya[0], "esquerda", 0, Ta, Ya[1], Ya[2], Pa.c[Ya[0]]); Va(Ya[0], "direita", Ta, Ra, Ya[1], Ya[2], Pa.c[Ya[0]]); });
}
Ua.sort(function (Ya, Za) { return (Ya.z0 - Za.z0) || (Ya.x0 - Za.x0); });
return Ua;
}
function ka(Oa, Pa) {
var Qa = Oa.a, Ra = Oa.b, Sa = Pa.y, Ta = Pa.y1, Ua = [];
function Va(Wa, Xa, Ya, Za, _a) { var $a = Pa.loc[Wa]; if ($a && Ya - Xa > 1e-9 && _a - Za > 1e-9) Ua.push({ zona: Wa, x0: j(Xa, 6), x1: j(Ya, 6), z0: j(Za, 6), z1: j(_a, 6), cpe: $a.v }); }
Va("oitao", 0, Ra, 0, Sa); Va("oitao", 0, Ra, Qa - Sa, Qa);
[[0, Sa], [Ra - Sa, Ra]].forEach(function (Wa) {
Va("beiral1", Wa[0], Wa[1], Sa, Ta); Va("beiral1", Wa[0], Wa[1], Qa - Ta, Qa - Sa);
Va("beiral2", Wa[0], Wa[1], Ta, Qa - Ta);
});
Va("cumeeira", Ra / 2 - Sa, Ra / 2 + Sa, 0, Qa);
return Ua;
}
function la(Oa) {
var Pa = Oa.h / Oa.b, Qa = Oa.a / Oa.b, Ra = Oa.th, Sa = { tabela: 6, hb: Pa, ab: Qa, avisos: [], erro: null };
if (Oa.a < Oa.b) { Sa.erro = "cobertura: a Tabela 6 pede a ≥ b, com os beirais ao longo do lado maior (comprimento " + k(Oa.a) + " m < vão " + k(Oa.b) + " m)"; return Sa; }
if (Pa >= 2) { Sa.erro = "cobertura: h/b = " + k(Pa, 2) + " ≥ 2, fora da Tabela 6"; return Sa; }
if (Ra > 30) { Sa.erro = "cobertura: θ = " + l(Ra, 2) + "° > 30°, fora da Tabela 6"; return Sa; }
var Ta = Ra;
if (Ra < 5) { Ta = 5; Sa.avisos.push("cobertura de uma água: θ = " + l(Ra, 2) + "° < 5°, abaixo da primeira linha da Tabela 6 — adotados os valores de θ = 5° (conferir)"); }
Sa.thUsado = Ta;
var Ua = {}, Va = {};
function Wa(Ya, Za) { var _a = J(D.th, Za, Ta); Ua[Ya] = j(_a.v, 6); Va[Ya] = _a; }
Wa("H90", D.a90.H); Wa("L90", D.a90.L);
Wa("Hm90", D.am90.H); Wa("Lm90", D.am90.L);
Wa("A0", D.a0.A); Wa("B0", D.a0.B);
Wa("H45", D.a45.H); Wa("L45", D.a45.L); Wa("Hm45", D.am45.H); Wa("Lm45", D.am45.L);
Ua.IJ = j(Qa >= 2 ? D.ij : q(Qa, 1, 2, Ua.B0, D.ij), 6);
var Xa = {};
Object.keys(D.medio).forEach(function (Ya) { Xa[Ya] = K(D.th, D.medio[Ya], Ta); if (Xa[Ya]) Xa[Ya].v = j(Xa[Ya].v, 6); });
Sa.c = Ua; Sa.info = Va; Sa.loc = Xa; Sa.ijInterpolado = Qa > 1 && Qa < 2;
Sa.y = Math.min(Oa.h, 0.15 * Oa.b);
return Sa;
}
function ma(Oa) {
var Pa = Oa.b / 2, Qa = Oa.ladoAlto === "esquerda";
return { H: Qa ? [0, Pa] : [Pa, Oa.b], L: Qa ? [Pa, Oa.b] : [0, Pa], altoEsq: Qa };
}
function na(Oa, Pa) { return (Pa === 90) === (Oa.ladoAlto === "esquerda"); }
function oa(Oa, Pa, Qa) {
var Ra = Oa.b, Sa = Oa.a, Ta = ma(Oa), Ua = [];
function Va(Ya, Za, _a, $a, ab, bb, cb) { if ($a - _a > 1e-9 && bb - ab > 1e-9) Ua.push({ zona: Ya, agua: Za, x0: j(_a, 6), x1: j($a, 6), z0: j(ab, 6), z1: j(bb, 6), cpe: cb }); }
if (Qa === 90 || Qa === 270) {
var Wa = na(Oa, Qa);
Va("H", "metade alta", Ta.H[0], Ta.H[1], 0, Sa, Wa ? Pa.c.H90 : Pa.c.Hm90);
Va("L", "metade baixa", Ta.L[0], Ta.L[1], 0, Sa, Wa ? Pa.c.L90 : Pa.c.Lm90);
} else {
var Xa = Qa === 0 ? [["HL(A)", 0, Ra / 2, Pa.c.A0], ["HL(B)", Ra / 2, Sa / 2, Pa.c.B0], ["IJ", Sa / 2, Sa, Pa.c.IJ]]
: [["HL(A)", Sa - Ra / 2, Sa, Pa.c.A0], ["HL(B)", Sa / 2, Sa - Ra / 2, Pa.c.B0], ["IJ", 0, Sa / 2, Pa.c.IJ]];
Xa.forEach(function (Ya) { Va(Ya[0], "água única", 0, Ra, Ya[1], Ya[2], Ya[3]); });
}
Ua.sort(function (Ya, Za) { return (Ya.z0 - Za.z0) || (Ya.x0 - Za.x0); });
return Ua;
}
function pa(Oa, Pa) {
var Qa = Oa.a, Ra = Oa.b, Sa = Pa.y, Ta = ma(Oa), Ua = [];
var Va = Ta.altoEsq ? [0, Sa] : [Ra - Sa, Ra], Wa = Ta.altoEsq ? [Ra - Sa, Ra] : [0, Sa], Xa = Math.min(Ra, Qa / 2);
function Ya(Za, _a, $a, ab) { var bb = Pa.loc[Za]; if (bb && _a[1] - _a[0] > 1e-9 && ab - $a > 1e-9) Ua.push({ zona: Za, x0: j(_a[0], 6), x1: j(_a[1], 6), z0: j($a, 6), z1: j(ab, 6), cpe: bb.v }); }
Ya("He", Ta.H, 0, Sa); Ya("He", Ta.H, Qa - Sa, Qa);
Ya("Le", Ta.L, 0, Sa); Ya("Le", Ta.L, Qa - Sa, Qa);
Ya("H1", Va, Sa, Xa); Ya("H1", Va, Qa - Xa, Qa - Sa);
Ya("L1", Wa, Sa, Xa); Ya("L1", Wa, Qa - Xa, Qa - Sa);
Ya("H2", Va, Xa, Qa - Xa); Ya("L2", Wa, Xa, Qa - Xa);
return Ua;
}
function qa(Oa) {
var Pa = G.barl;
if (!(Oa < Infinity) || Oa >= Pa.razao[Pa.razao.length - 1]) return { v: Pa.cpi[Pa.cpi.length - 1], faixa: "6 ou mais", interpolado: false, linha: Pa.l[Pa.l.length - 1] };
if (Oa < Pa.razao[0]) return null;
for (var Qa = 0; Qa < Pa.razao.length - 1; Qa++) {
if (Oa === Pa.razao[Qa]) return { v: Pa.cpi[Qa], interpolado: false, linha: Pa.l[Qa] };
if (Oa > Pa.razao[Qa] && Oa < Pa.razao[Qa + 1]) return { v: q(Oa, Pa.razao[Qa], Pa.razao[Qa + 1], Pa.cpi[Qa], Pa.cpi[Qa + 1]), interpolado: true, linha: [Pa.l[Qa], Pa.l[Qa + 1]] };
}
return { v: Pa.cpi[Pa.cpi.length - 1], interpolado: false };
}
function ra(Oa) {
var Pa = G.succao;
if (!(Oa < Infinity) || Oa >= Pa.razao[Pa.razao.length - 1]) return { v: Pa.cpi[Pa.cpi.length - 1], faixa: "3 ou mais", interpolado: false, linha: Pa.l[Pa.l.length - 1] };
if (Oa < Pa.razao[0]) return null;
for (var Qa = 0; Qa < Pa.razao.length - 1; Qa++) {
if (Oa === Pa.razao[Qa]) return { v: Pa.cpi[Qa], interpolado: false, linha: Pa.l[Qa] };
if (Oa > Pa.razao[Qa] && Oa < Pa.razao[Qa + 1]) return { v: q(Oa, Pa.razao[Qa], Pa.razao[Qa + 1], Pa.cpi[Qa], Pa.cpi[Qa + 1]), interpolado: true, linha: [Pa.l[Qa], Pa.l[Qa + 1]] };
}
return { v: Pa.cpi[Pa.cpi.length - 1], interpolado: false };
}
function sa(Oa) {
var Pa = (Oa || []).filter(function (Va) { return Va && Va.A > 0 && i(Va.ce); });
if (!Pa.length) return null;
function Qa(Va) { var Wa = 0; Pa.forEach(function (Xa) { var Ya = Xa.ce - Va; Wa += (Ya >= 0 ? 1 : -1) * Xa.A * Math.sqrt(Math.abs(Ya)); }); return Wa; }
var Ra = Infinity, Sa = -Infinity;
Pa.forEach(function (Va) { Ra = Math.min(Ra, Va.ce); Sa = Math.max(Sa, Va.ce); });
var Ta;
if (Sa - Ra < 1e-12) Ta = Ra;
else { for (var Ua = 0; Ua < 80; Ua++) { Ta = (Ra + Sa) / 2; if (Qa(Ta) > 0) Ra = Ta; else Sa = Ta; } Ta = (Ra + Sa) / 2; }
return { exato: Ta, adotado: Math.round(Ta * 10) / 10, soma: Qa, aberturas: Pa };
}
function ta(Oa, Pa) {
Pa = Pa || {};
var Qa = {};
e.forEach(function (Ra) {
var Sa = Pa[Ra] || {}, Ta = Z(Oa, Ra);
var Ua = h(Sa.area, NaN) > 0 ? h(Sa.area) : _(Oa, Ra);
var Va = [];
(Sa.aberturas || []).forEach(function (_a, $a) {
if (!_a) return;
var ab = h(_a.area, NaN); if (!(ab > 0)) return;
var bb = h(_a.s0, NaN), cb = h(_a.s1, NaN), db = i(bb) && i(cb) && cb > bb;
Va.push({ nome: _a.nome || (Ra + " — abertura " + ($a + 1)), area: ab, dominante: !!_a.dominante, s0: db ? Math.max(0, bb) : null, s1: db ? Math.min(Ta, cb) : null });
});
var Wa = Sa.fechada === false;
if (Wa) Va = [{ nome: Ra + " (face aberta)", area: Ua, dominante: true, s0: 0, s1: Ta, faceAberta: true }];
var Xa = String(Sa.vedacao || "telha").toLowerCase();
var Ya = /alvenaria|bloco|tijolo|pedra|concreto|moldado/.test(Xa) && Xa.indexOf("misto") < 0;
var Za = Sa.permeavel != null ? !!Sa.permeavel : (Wa || Va.length > 0 || !Ya);
Qa[Ra] = { face: Ra, comp: Ta, area: Ua, aberta: Wa, aberturas: Va, permeavel: Za, vedacao: Xa };
});
return Qa;
}
function ua(Oa, Pa, Qa) {
var Ra = [];
Oa.forEach(function (Ta) {
var Ua = Ra.filter(function (Va) { return Math.abs(Va.valor - Ta.valor) < 1e-9; })[0];
if (Ua) Ua.motivos.push(Ta.motivo); else Ra.push({ valor: Ta.valor, motivos: [Ta.motivo], interpolado: !!Ta.interpolado });
});
Ra.sort(function (Ta, Ua) { return Ta.valor - Ua.valor; });
if (Ra.length > 2) {
var Sa = Ra.slice(1, Ra.length - 1).map(function (Ta) { return m(Ta.valor, 2); }).join(", ");
Ra = [Ra[0], Ra[Ra.length - 1]];
Ra[1].motivos.push("valores intermediários (" + Sa + ") ficam entre os extremos");
}
return Ra.map(function (Ta) { return { valor: Ta.valor, item: Qa, interpolado: Ta.interpolado, motivo: Ta.motivos.join("; ") + (Ra.length > 1 ? " — envoltória: considerados os extremos" : ""), referencia: Pa }; });
}
function va(Oa, Pa, Qa) {
var Ra = Oa[Pa].zonas, Sa = [];
Qa.forEach(function (Ua) {
var Va = Ua.o, Wa = Ra[Ua.face];
var Xa = Va.s0 != null ? ga(Wa, Va.s0, Va.s1) : fa(Wa);
Sa.push({ nome: Va.nome, face: Ua.face, A: Va.area, ce: Xa });
});
var Ta = sa(Sa);
if (!Ta) return [];
return [{ valor: Ta.adotado, exato: Ta.exato, item: "6.3.3",
motivo: "6.3.3 (Anexo D da 1988): Σ ±A·√|Ce − cpi| = 0 com " + Sa.map(function (Ua) { return Ua.nome + " (A = " + l(Ua.A, 2) + " m², Ce = " + m(Ua.ce, 3) + ")"; }).join("; ") +
" → cpi = " + m(Ta.exato, 3) + ", adotado " + m(Ta.adotado, 1) + " (uma casa decimal, como nos exemplos do Anexo D)",
referencia: t("6.3.3 (método detalhado; Anexo D da 1988)", "linhas 1577–1579 e 3234–3356; exemplos nas p. 47–49 do PDF") }];
}
function wa(Oa, Pa, Qa, Ra, Sa, Ta) {
if (Sa.estanque) return G.estanque.map(function (Za) { return { valor: Za, item: "6.3.2.2", motivo: "edificação efetivamente estanque, janelas fixas: cpi = −0,2 ou 0 (o mais nocivo)", referencia: t("6.3.2.2", "linhas " + G.lestanque) }; });
var Ua = e.filter(function (Za) { return Pa[Za].permeavel; });
if (Ua.length === 4) {
var Va = e.map(function (Za) { return r(Pa[Za].aberturas.filter(function (_a) { return !_a.dominante; })); });
if (Math.max.apply(null, Va) - Math.min.apply(null, Va) > 1e-9) Ta("Cpi 6.3.2.1-b supõe as quatro faces igualmente permeáveis; as aberturas informadas diferem entre as faces — se as áreas reais forem conhecidas, o método detalhado (6.3.3) dá o valor exato");
return G.quatro.map(function (Za) { return { valor: Za, item: "6.3.2.1-b", motivo: "quatro faces igualmente permeáveis: cpi = −0,3 ou 0 (considerar o mais nocivo)", referencia: t("6.3.2.1-b", "linhas " + G.lquatro) }; });
}
if (Ua.length === 2 && X[Ua[0]] === Ua[1]) {
var Wa = Ua.indexOf(U[Ra]) >= 0;
return [{ valor: Wa ? G.duasOpostas.perm : G.duasOpostas.imperm, item: "6.3.2.1-a",
motivo: "duas faces opostas permeáveis (" + Ua.join(" e ") + "), as outras impermeáveis; vento perpendicular a uma face " + (Wa ? "permeável: cpi = +0,2" : "impermeável: cpi = −0,3"),
referencia: t("6.3.2.1-a", "linha " + (Wa ? G.duasOpostas.lperm : G.duasOpostas.limperm)) }];
}
if (Ua.length === 0) {
Ta("nenhuma parede permeável (alvenaria/concreto sem aberturas, 6.3.1): adotado 6.3.2.2, cpi = −0,2 ou 0 — confira se a edificação é de fato estanque");
return G.estanque.map(function (Za) { return { valor: Za, item: "6.3.2.2", motivo: "paredes impermeáveis (6.3.1), edificação tratada como estanque: cpi = −0,2 ou 0", referencia: t("6.3.2.2", "linhas " + G.lestanque) }; });
}
var Xa = Ua.every(function (Za) { return Pa[Za].aberturas.length > 0; }), Ya = [];
Ua.forEach(function (Za) {
if (Xa) Pa[Za].aberturas.forEach(function (_a) { Ya.push({ face: Za, o: _a }); });
else Ya.push({ face: Za, o: { nome: Za + " (permeabilidade da face)", area: Pa[Za].area, s0: null, s1: null } });
});
Ta("faces permeáveis: " + Ua.join(", ") + " — combinação fora de 6.3.2.1-a/b; Cpi pelo método detalhado (6.3.3) " + (Xa ? "com as aberturas informadas" : "supondo permeabilidade igual por m² nas faces permeáveis"));
return va(Qa, Ra, Ya);
}
function xa(Oa, Pa, Qa, Ra, Sa, Ta, Ua, Va) {
var Wa = Qa[Ra].zonas, Xa = Y(Sa, Ra);
var Ya = e.filter(function (jb) { return fa(Wa[jb]) < 0; });
var Za = r(Ua.filter(function (jb) { return Ya.indexOf(jb.face) >= 0; }).map(function (jb) { return jb.o; }));
if (Xa === "barlavento") {
var _a = r(Ta.map(function (jb) { return jb.o; })) + r(Ua.filter(function (jb) { return jb.face === Sa; }).map(function (jb) { return jb.o; }));
var $a = Za > 0 ? _a / Za : Infinity, ab = qa($a);
if (!ab) { Va("abertura dominante a barlavento com razão " + k($a, 2) + " < 1 (abaixo de 6.3.2.1-c): Cpi pelo método detalhado (6.3.3)"); return va(Qa, Ra, Ta.concat(Ua)); }
return [{ valor: ab.v, item: "6.3.2.1-c", interpolado: ab.interpolado,
motivo: "abertura dominante na face de barlavento (" + Sa + "); razão aberturas na face de barlavento / aberturas nas faces em sucção = " +
($a === Infinity ? "∞ (nenhuma outra abertura informada nas faces em sucção → \"6 ou mais\")" : l(_a, 2) + " / " + l(Za, 2) + " = " + k($a, 2)) +
" → cpi = " + m(ab.v, 3) + (ab.interpolado ? " (interpolado linearmente entre os valores de 6.3.2.1-c)" : ""),
referencia: t("6.3.2.1-c", "linhas 1494–1505") }];
}
if (Xa === "sotavento") {
var bb = fa(Wa[Sa]);
return [{ valor: bb, item: "6.3.2.1-c", motivo: "abertura dominante na face de sotavento (" + Sa + "): cpi = Ce da face (zona " + Wa[Sa][0].zona + ", Tabela 4) = " + m(bb, 2),
referencia: t("6.3.2.1-c", "linhas 1506–1508 e Tabela 4") }];
}
var cb = Qa[Ra].faixaAltaSuccao, db = cb.faces.indexOf(Sa) >= 0;
var eb = [], fb = 0, gb = false;
Ta.forEach(function (jb) {
var kb = jb.o;
if (kb.s0 != null) {
if (db) { var lb = aa(kb.s0, kb.s1, cb.s0, cb.s1); if (lb > 1e-9) fb += kb.area * lb / (kb.s1 - kb.s0); }
ha(Wa[Sa], kb.s0, kb.s1).forEach(function (mb) {
eb.push({ valor: mb.cpe, motivo: "abertura dominante na face paralela ao vento (" + Sa + ", s = " + l(kb.s0, 2) + " a " + l(kb.s1, 2) + " m), na zona " + mb.zona + ", fora da zona de alta sucção: cpi = Ce = " + m(mb.cpe, 2) });
});
} else {
gb = true; fb += db ? kb.area : 0;
Wa[Sa].forEach(function (mb) { eb.push({ valor: mb.cpe, motivo: "posição da abertura dominante na face " + Sa + " não informada — pode estar na zona " + mb.zona + " (Ce = " + m(mb.cpe, 2) + ")" }); });
}
});
if (fb > 1e-9) {
var hb = Za > 0 ? fb / Za : Infinity, ib = ra(hb);
if (ib) {
if (!gb) eb = [];
eb.push({ valor: ib.v, interpolado: ib.interpolado,
motivo: "abertura dominante" + (gb ? " (se estiver)" : "") + " na zona de alta sucção externa da face " + Sa + " (faixa s = " + l(cb.s0, 2) + " a " + l(cb.s1, 2) + " m); razão área na zona / outras aberturas nas faces em sucção = " +
(hb === Infinity ? "∞ (nenhuma outra abertura informada → \"3 ou mais\")" : k(hb, 2)) + " → cpi = " + m(ib.v, 3) + (ib.interpolado ? " (interpolado)" : "") });
} else Va("a parte da abertura dominante dentro da zona de alta sucção é pequena (razão < 0,25, abaixo do primeiro valor de 6.3.2.1-c): adotado o Ce do local");
}
return ua(eb, t("6.3.2.1-c", "linhas 1509–1535 e Tabela 4"), "6.3.2.1-c");
}
function ya(Oa, Pa, Qa, Ra, Sa) {
var Ta = [];
var Ua = [], Va = [];
e.forEach(function (_a) { Pa[_a].aberturas.forEach(function ($a) { if ($a.faceAberta) Va.push(_a); else if ($a.dominante) Ua.push(_a); }); });
var Wa = [];
e.forEach(function (_a) { Pa[_a].aberturas.forEach(function ($a) { if (!$a.dominante) Wa.push({ face: _a, o: $a }); }); });
var Xa = [];
if (Ua.length) Xa.push({ id: "dominante-fechada", nome: "abertura dominante fechada", comFlag: false });
Xa.push({ id: Ua.length ? "dominante-aberta" : (Va.length ? "face-aberta" : "sem-dominante"),
nome: Ua.length ? "abertura dominante aberta" : (Va.length ? "face aberta" : "sem abertura dominante"), comFlag: true });
var Ya = Ra.semAberturasDominantes === true;
if (!Ua.length && !Va.length && !Ra.estanque && Ra.aberturaDominantePropria !== true) {
if (Ya) Sa("ATENÇÃO — declarado \"sem aberturas dominantes\" (portas e portões fechados e dimensionados para o vento, NBR 6123:2023 6.3.2.1): o cálculo NÃO considera portão aberto em temporal. Se a obra tiver portão, porta de enrolar ou janela grande que possa ficar aberta, desmarque — a sucção na cobertura pode passar de 1,8× a do caso sem abertura");
else e.forEach(function (_a) {
if (Pa[_a].aberta) return;
Xa.push({ id: "portao-" + _a, nome: "portão aberto na face " + _a + " (abertura dominante suposta — 6.3.2.1-c)", comFlag: true, portao: _a });
});
}
var Za = Xa.some(function (_a) { return _a.portao; });
Xa.forEach(function (_a) {
var $a = [];
if (_a.portao) $a.push({ face: _a.portao, o: { nome: "portão suposto na face " + _a.portao, area: Math.max(Pa[_a.portao].area, r(Wa.map(function (db) { return db.o; })) + 1e-6), dominante: true, s0: null, s1: null, suposto: true } });
else e.forEach(function (db) { Pa[db].aberturas.forEach(function (eb) { if (eb.faceAberta || (eb.dominante && _a.comFlag)) $a.push({ face: db, o: eb }); }); });
var ab = [];
$a.forEach(function (db) { if (ab.indexOf(db.face) < 0) ab.push(db.face); });
var bb = r($a.map(function (db) { return db.o; })), cb = r(Wa.map(function (db) { return db.o; }));
if (ab.length === 1 && bb < cb) Sa("a abertura marcada como dominante (" + ab[0] + ", " + l(bb, 2) + " m²) é menor que a soma das demais (" + l(cb, 2) + " m²) — não atende a definição de abertura dominante (6.3.1); Cpi desse cenário pelo método detalhado (6.3.3)");
if (ab.length > 1) Sa("aberturas dominantes em mais de uma face (" + ab.join(", ") + "): fora de 6.3.2.1-c, Cpi pelo método detalhado (6.3.3)");
f.forEach(function (db) {
var eb;
if (!ab.length) eb = wa(Oa, Pa, Qa, db, Ra, Sa);
else if (ab.length === 1 && bb >= cb) eb = xa(Oa, Pa, Qa, db, ab[0], $a, Wa, Sa);
else eb = va(Qa, db, $a.concat(Wa));
eb.forEach(function (fb) { fb.direcao = db; fb.cenario = _a.id; fb.cenarioNome = _a.nome; if (_a.portao) fb.portao = _a.portao; Ta.push(fb); });
});
});
Ta.envoltoriaPortao = Za;
return Ta;
}
function za(Oa, Pa, Qa, Ra) {
var Sa = Oa[Pa];
var Ta = Sa.aberturas.map(function (Ua) {
var Va = Ua.s0, Wa = Ua.s1;
if (Va != null && Qa) { var Xa = Ra - Wa; Wa = Ra - Va; Va = Xa; }
return [j(Ua.area, 3), Ua.dominante ? 1 : 0, Va == null ? "?" : j(Va, 3), Wa == null ? "?" : j(Wa, 3)].join("|");
}).sort().join(";");
return (Sa.permeavel ? "P" : "I") + (Sa.aberta ? "A" : "") + ":" + Ta;
}
function Aa(Oa, Pa) {
var Qa = za(Pa, "frente") === za(Pa, "fundo")
&& za(Pa, "esquerda") === za(Pa, "esquerda", true, Oa.a)
&& za(Pa, "direita") === za(Pa, "direita", true, Oa.a);
var Ra = Oa.cob === "duas-aguas"
&& za(Pa, "esquerda") === za(Pa, "direita")
&& za(Pa, "frente") === za(Pa, "frente", true, Oa.b)
&& za(Pa, "fundo") === za(Pa, "fundo", true, Oa.b);
return { z: Qa, x: Ra };
}
function Ba(Oa, Pa, Qa) {
var Ra = Pa === 0 || Pa === 180;
var Sa = Ra ? Oa.b : Oa.a, Ta = Ra ? Oa.a : Oa.b, Ua = Oa.h;
if (!(Ta / Ua > 4 || Ta / Sa > 4)) return null;
var Va = H[Oa.nervuras], Wa = Ua <= Sa ? 4 * Ua : 4 * Sa, Xa = Math.max(0, Ta - Wa);
if (Xa <= 0) return null;
var Ya = Va.cf * Qa * Sa * Xa, Za = Va.cf * Qa * 2 * Ua * Xa;
var _a = (Pa === 0 || Pa === 90) ? Wa : 0, $a = (Pa === 0 || Pa === 90) ? Ta : Ta - Wa;
return { cf: Va.cf, nervuras: Oa.nervuras, l1: Sa, l2: Ta, h: Ua, inicio: j(_a, 6), fim: j($a, 6), eixo: Ra ? "z" : "x",
sentido: Pa === 0 ? "+z" : (Pa === 180 ? "−z" : (Pa === 90 ? "+x" : "−x")),
porArea: j(Va.cf * Qa, 6), telhado: j(Ya, 4), paredes: j(Za, 4), total: j(Ya + Za, 4),
formula: Ua <= Sa ? "F' = Cf·q·l1·(l2 − 4h) + Cf·q·2h·(l2 − 4h)" : "F' = Cf·q·l1·(l2 − 4l1) + Cf·q·2h·(l2 − 4l1)",
referencia: s("6.4.2 e 6.4.3", "linhas 1873–1892") };
}
function Ca(Oa) {
if (Oa && Object.prototype.hasOwnProperty.call(Oa, "isopletas")) return Oa.isopletas;
if (a && a.AcoIsopletas) return a.AcoIsopletas;
if (typeof module !== "undefined" && module.exports && typeof require === "function") { try { return require("./acoisopletas.js"); } catch (Pa) { return null; } }
return null;
}
function Da(Oa, Pa) {
Oa = Oa || {}; Pa = Pa || {};
var Qa = { ok: true, norma: b, edicao: c, edicaoVigente: "NBR 6123:2023", avisos: [], erros: [], memoria: [], tabelasUsadas: [] };
var Ra = 0;
function Sa(Rb) {
Ra++; Rb.n = Ra; if (!Rb.edicao) Rb.edicao = c;
Rb.resultadoTexto = (typeof Rb.resultado === "number" ? (Rb.unidade === "m/s" ? k(Rb.resultado, 2) : (Rb.unidade === "kN/m²" ? k(Rb.resultado, 4) : l(Rb.resultado, 4))) : String(Rb.resultado)) + (Rb.unidade ? " " + Rb.unidade : "");
Qa.memoria.push(Rb);
}
function Ta(Rb) { if (Qa.avisos.indexOf(Rb) < 0) Qa.avisos.push(Rb); }
function Ua(Rb) { if (Qa.erros.indexOf(Rb) < 0) Qa.erros.push(Rb); Qa.ok = false; }
function Va(Rb, Sb) { if (!Qa.tabelasUsadas.filter(function (Tb) { return Tb.tabela === Rb; }).length) Qa.tabelasUsadas.push({ tabela: Rb, fonte: Sb, edicao: c }); }
var Wa = ba(Oa.geometria, Ta, Ua);
var Xa = String(Oa.categoria || "").toUpperCase();
if (g.indexOf(Xa) < 0) Ua("categoria de rugosidade deve ser I, II, III, IV ou V (5.3.1)");
var Ya = P(h(Oa.grupoS3, NaN));
if (!Ya) Ua("grupoS3 deve ser 1, 2, 3, 4 ou 5 (Tabela 3 de 1988) ou 20231 a 20235 (Tabela 4 de 2023)");
if (!Wa || !Qa.ok) return Qa;
Qa.geometria = { a: Wa.a, b: Wa.b, h: Wa.h, hCumeeira: Wa.hc, inclinacaoGraus: Wa.th, tgTheta: Wa.tg, cobertura: Wa.cob, aberta: Wa.aberta,
ladoAlto: Wa.cob === "uma-agua" ? Wa.ladoAlto : undefined, zRef: Wa.hc };
var Za = Oa.local || {}, _a = Ca(Pa), $a = h(Za.v0, NaN), ab = null, bb = "";
var cb = h(Za.lat, NaN), db = h(Za.lon, NaN);
if (_a && typeof _a.v0 === "function" && i(cb) && i(db)) { try { ab = _a.v0(cb, db); } catch (Rb) { ab = null; Ta("isopletas: " + (Rb && Rb.message)); } }
if (i($a)) {
bb = "informado";
if (ab && i(ab.v0Adotado) && Math.abs(ab.v0Adotado - $a) > 0.01) Ta("V0 informado (" + l($a, 1) + " m/s) difere do mapa de isopletas (" + l(ab.v0Adotado, 1) + " m/s): usado o informado");
} else if (ab && i(ab.v0Adotado)) { $a = ab.v0Adotado; bb = "isopletas"; }
else { Ua("V0 não definido: informe local.v0 (m/s) ou lat/lon com o js/acoisopletas.js carregado"); return Qa; }
if ($a < 25 || $a > 55) Ta("V0 = " + l($a, 1) + " m/s fora da faixa do mapa de isopletas do Brasil (30 a 50 m/s) — conferir");
Qa.v0 = $a;
Qa.v0Info = { origem: bb, lat: i(cb) ? cb : null, lon: i(db) ? db : null, descricao: Za.descricao || "", mapa: ab };
Sa({ passo: "Velocidade básica do vento", formula: "V0 = rajada de 3 s, excedida em média uma vez em 50 anos, a 10 m do terreno em campo aberto e plano",
valores: bb === "isopletas" ? (ab.texto || ("isopleta no ponto " + l(cb, 5) + ", " + l(db, 5))) : ("informado" + (Za.descricao ? " — " + Za.descricao : "") + (ab && i(ab.v0Adotado) ? " (o mapa dá " + l(ab.v0Adotado, 1) + " m/s)" : "")),
resultado: $a, unidade: "m/s", referencia: s("5.1 / Figura 1", "linhas 551–563; isopletas — o mapa é o mesmo na 2023") });
var eb = Oa.s1 || {}, fb = String(eb.tipo || "plano").toLowerCase();
var gb = (fb === "talude" || fb === "morro") && !i(h(eb.valor, NaN));
var hb = L(eb, 0);
if (hb.erro) { Ua(hb.erro); return Qa; }
if (gb) Ta("S1 de talude/morro calculado no ponto B (topo), o mais desfavorável da Figura 2; entre A e B e entre B e C a norma interpola linearmente (5.2, nota) — os valores de 5.2-b são primeira aproximação e devem ser usados com precaução");
function ib(Rb) {
var Sb = Wa.hc, Tb = N(Xa, Rb, Sb);
if (!gb) { var Ub = L(eb, Sb); return { z: Sb, zS1: Sb, s1: Ub, s2: Tb, prod: Ub.valor * Tb.valor, varrido: false }; }
if (i(h(eb.z, NaN))) { var Vb = L(eb, h(eb.z)); return { z: Sb, zS1: h(eb.z), s1: Vb, s2: Tb, prod: Vb.valor * Tb.valor, varrido: false }; }
var Wb = null, Xb = 400;
for (var Yb = 0; Yb <= Xb; Yb++) {
var Zb = Sb * Yb / Xb, _b = L(eb, Zb), $b = N(Xa, Rb, Zb), ac = _b.valor * $b.valor;
if (!Wb || ac > Wb.prod + 1e-12) Wb = { z: Zb, zS1: Zb, s1: _b, s2: $b, prod: ac, varrido: true };
}
return Wb;
}
var jb = Oa.classe && "ABC".indexOf(String(Oa.classe)) >= 0 && String(Oa.classe).length === 1 ? String(Oa.classe) : null;
var kb = {}, lb = {};
f.forEach(function (Rb) {
var Sb = Rb === 0 || Rb === 180;
var Tb = Sb ? Wa.b : Wa.a, Ub = Math.max(Tb, Wa.hc);
var Vb = jb || M(Ub);
var Wb = lb[Vb] || (lb[Vb] = ib(Vb));
var Xb = $a * Wb.s1.valor * Wb.s2.valor * Ya.valor, Yb = 0.613 * Xb * Xb / 1000;
kb[Rb] = { classe: Vb, larguraFrontal: Tb, alturaFrontal: Wa.hc, dimFrontal: Ub, z: Wb.z, zS1: Wb.zS1, s1: Wb.s1.valor, s2: Wb.s2.valor, s2Info: Wb.s2, s1Info: Wb.s1, vk: Xb, q: Yb, varrido: Wb.varrido };
if (Ub > 80) Ta("superfície frontal com mais de 80 m (direção " + Rb + "°): a norma permite o intervalo de tempo do Anexo A (5.3.2) — o motor ficou na classe C");
});
var mb = 0; f.forEach(function (Rb) { if (kb[Rb].q > kb[mb].q + 1e-12) mb = Rb; });
var nb = kb[mb];
var ob = lb.A || (lb.A = ib("A"));
var pb = $a * ob.s1.valor * ob.s2.valor * Ya.valor, qb = 0.613 * pb * pb / 1000;
var rb = Ya.vedacao, sb = $a * ob.s1.valor * ob.s2.valor * rb, tb = 0.613 * sb * sb / 1000;
Qa.s1 = { valor: nb.s1, tipo: fb, z: nb.zS1, formula: nb.s1Info.formula, referencia: nb.s1Info.referencia };
Qa.s3 = Ya.valor; Qa.s3Info = Ya; Qa.s3Vedacao = rb; Qa.edicoes = T(Ya);
if (Ya.edicao === "1988") Ta(R(Ya.codigo));
Qa.s2 = { valor: nb.s2, z: nb.z, classe: nb.classe, categoria: Xa, b: nb.s2Info.b, p: nb.s2Info.p, Fr: nb.s2Info.Fr, zg: nb.s2Info.zg, zmin: nb.s2Info.zmin, direcao: mb,
f: function (Rb, Sb) { var Tb = N(Xa, Sb || nb.classe, Rb); return Tb ? Tb.valor : NaN; },
porDirecao: {} };
f.forEach(function (Rb) { var Sb = kb[Rb]; Qa.s2.porDirecao[Rb] = { classe: Sb.classe, dimFrontal: Sb.dimFrontal, valor: Sb.s2, b: Sb.s2Info.b, p: Sb.s2Info.p, Fr: Sb.s2Info.Fr, s1: Sb.s1, vk: Sb.vk, q: Sb.q }; });
Qa.vk = nb.vk; Qa.q = nb.q;
Qa.qLocal = qb; Qa.qVedacao = tb;
Qa.porDirecao = kb;
Sa({ passo: "Fator topográfico S1", formula: nb.s1Info.formula,
valores: gb ? ("θ = " + l(eb.theta, 2) + "°, d = " + l(eb.d, 2) + " m, ponto B" + (nb.varrido ? "; S1(z)·S2(z) varrido de 0 a " + k(Wa.hc) + " m, máximo em z = " + k(nb.zS1) + " m (q único, a favor da segurança)" : ", z = " + k(nb.zS1) + " m")) : "—",
resultado: j(nb.s1, 4), unidade: "", referencia: nb.s1Info.referencia, interpolado: !!nb.s1Info.interpolado });
var ub = { I: "superfícies lisas de grandes dimensões (mar calmo, lagos e rios, pântanos sem vegetação)", II: "terrenos abertos em nível, poucos obstáculos isolados; cota média do topo dos obstáculos ≤ 1,0 m", III: "terrenos planos ou ondulados com obstáculos (sebes, muros, edificações baixas e esparsas); cota média dos obstáculos 3,0 m", IV: "obstáculos numerosos e pouco espaçados (zona florestal, industrial ou urbanizada); cota média 10 m", V: "obstáculos numerosos, grandes, altos e pouco espaçados (centros de grandes cidades, complexos industriais); cota média ≥ 25 m" };
var vb = { I: "682–687", II: "688–697", III: "698–707", IV: "708–721", V: "722–728" };
Sa({ passo: "Rugosidade do terreno", formula: "categoria " + Xa, valores: ub[Xa], resultado: Xa, unidade: "", referencia: s("5.3.1", "linhas " + vb[Xa]) });
var wb = [];
[[0, "0° e 180°"], [90, "90° e 270°"]].forEach(function (Rb) { var Sb = kb[Rb[0]]; wb.push(Rb[1] + ": superfície frontal " + k(Sb.larguraFrontal) + " × " + k(Sb.alturaFrontal) + " m → maior dimensão " + k(Sb.dimFrontal) + " m → classe " + Sb.classe); });
Sa({ passo: "Classe da edificação (dimensões)", formula: jb ? "classe informada: " + jb : "classe A: maior dimensão ≤ 20 m; B: 20 a 50 m; C: > 50 m (superfície frontal de cada direção)",
valores: wb.join("; "), resultado: jb || (kb[0].classe + " / " + kb[90].classe), unidade: "", referencia: s("5.3.2", "linhas 758–776") });
var xb = {};
[0, 90].forEach(function (Rb) {
var Sb = kb[Rb], Tb = Sb.s2Info; if (xb[Sb.classe]) return; xb[Sb.classe] = true;
Va("Tabela 1", "linhas 803–865");
Sa({ passo: "Parâmetros de S2 — categoria " + Xa + ", classe " + Sb.classe, formula: "b, p (Tabela 1) e Fr (sempre o da categoria II)",
valores: "b = " + o(Tb.b) + " (linha " + Tb.linhas.b + "); p = " + o(Tb.p) + " (linha " + Tb.linhas.p + "); Fr = " + o(Tb.Fr) + " (linha " + Tb.linhas.Fr + "); zg = " + Tb.zg + " m (linha " + Tb.linhas.zg + ")",
resultado: "b = " + o(Tb.b) + "; p = " + o(Tb.p) + "; Fr = " + o(Tb.Fr), unidade: "", referencia: s("5.3.3 / Tabela 1", "linhas 781–788 e 803–865") });
var Ub = O(Xa, Sb.classe, Tb.zUsado);
Sa({ passo: "Fator S2 — classe " + Sb.classe, formula: "S2 = b·Fr·(z/10)^p, " + (Sb.varrido ? "z = " + k(Sb.z) + " m (altura do maior S1·S2, ver S1)" : "z = altura de referência (topo, " + k(Wa.hc) + " m)") + (Tb.zUsado !== Tb.z ? " — z abaixo de " + Tb.zmin + " m usa " + Tb.zmin + " m (" + (Xa === "V" ? "5.3.3, categoria V constante até 10 m" : "Tabela 2, linha \"≤ 5\"") + ")" : ""),
valores: o(Tb.b) + " × " + o(Tb.Fr) + " × (" + k(Tb.zUsado, 2) + "/10)^" + o(Tb.p) +
(Ub ? " — conferência na Tabela 2: " + Ub.map(function (Vb) { return "z = " + Vb.z + " m → " + o(Vb.v) + " (linha " + Vb.linha + ")"; }).join("; ") : ""),
resultado: j(Tb.valor, 4), unidade: "", referencia: s("5.3.3", "linha 781; Tabela 2, linhas 898–1278") });
});
var yb = Ya.edicao === "2023";
if (yb) { Va("Tabela 4 (S3)", "valores conferidos em publicações sobre a revisão"); Qa.tabelasUsadas[Qa.tabelasUsadas.length - 1].norma = "NBR 6123:2023"; }
else Va("Tabela 3", "linhas 872–897");
var zb = { passo: "Fator estatístico S3", formula: "grupo " + Ya.grupo + ": " + Ya.desc, valores: yb ? "Tabela 4 da edição de 2023" : "Tabela 3, linha " + Ya.linha, resultado: Ya.valor, unidade: "", referencia: Ya.referencia };
if (yb) zb.edicao = "2023";
Sa(zb);
[0, 90].forEach(function (Rb) {
var Sb = kb[Rb];
if (Rb === 90 && Sb.classe === kb[0].classe) return;
Sa({ passo: "Velocidade característica — classe " + Sb.classe + (kb[0].classe !== kb[90].classe ? " (vento " + (Rb === 0 ? "0°/180°" : "90°/270°") + ")" : ""), formula: "Vk = V0·S1·S2·S3",
valores: l($a, 2) + " × " + k(Sb.s1, 4) + " × " + k(Sb.s2, 4) + " × " + o(Ya.valor), resultado: j(Sb.vk, 3), unidade: "m/s", referencia: s("4.2-b", "linha 458") });
Sa({ passo: "Pressão dinâmica — classe " + Sb.classe, formula: "q = 0,613·Vk² (q em N/m², Vk em m/s)",
valores: "0,613 × " + k(Sb.vk, 3) + "² = " + k(Sb.q * 1000, 1) + " N/m²", resultado: j(Sb.q, 4), unidade: "kN/m²", referencia: s("4.2-c", "linhas 459–470") });
});
Sa({ passo: "Pressão dinâmica para vedações e estrutura secundária", formula: "S2 da classe A (6.1.3); telhas e painéis com " + (yb ? (Ya.grupo === 5 ? "o S3 do grupo 5, sem redução" : "0,92 × S3 da edificação (NBR 6123:2023, 5.4)") : "S3 do grupo 4 (Tabela 3)"),
valores: "q (estrutura secundária, S3 = " + l(Ya.valor, 2) + ") = " + k(qb, 4) + " kN/m²; q (vedações, S3 = " + l(rb, 2) + ") = " + k(tb, 4) + " kN/m²",
resultado: j(qb, 4), unidade: "kN/m²", referencia: yb ? s("6.1.3", "linhas 1393–1400") + "; NBR 6123:2023, 5.4" : s("6.1.3 e Tabela 3", "linhas 1393–1400 e 893") });
var Ab = ta(Wa, Oa.faces);
var Bb = Aa(Wa, Ab), Cb;
if (Pa.todasDirecoes) Cb = f.slice();
else { Cb = [0, 90]; if (!Bb.z) Cb.push(180); if (!Bb.x) Cb.push(270); Cb.sort(function (Rb, Sb) { return Rb - Sb; }); }
Qa.simetria = { z: Bb.z, x: Bb.x, direcoes: Cb.slice(),
nota: (Bb.z ? "0° e 180° são espelho (z ↔ a − z)" : "0° e 180° diferem") + "; " + (Bb.x ? "90° e 270° são espelho (x ↔ b − x)" : "90° e 270° diferem") };
Qa.excentricidade = { ea: 0.075 * Wa.a, eb: 0.075 * Wa.b, eaVizinhanca: 0.15 * Wa.a, ebVizinhanca: 0.15 * Wa.b, aplicada: false,
nota: "torção por vento oblíquo ou vizinhança (6.6.2): forças de arrasto com excentricidade ea (direção do comprimento) e eb (direção do vão) — o motor não monta esse caso",
referencia: s("6.6.2", "linhas 1934–1950") };
Ta("efeitos dinâmicos (cap. 9) não verificados: para período fundamental T1 ≤ 1 s a resposta flutuante já está no S2 (9.1) — caso dos galpões usuais");
if (Wa.aberta) { Qa._coefAtrito = (Pa && Pa.coefAtrito > 0) ? Pa.coefAtrito : 0.05; Fa(Qa, Wa, kb, Cb, qb, tb, Ta, Ua, Sa, Va); return Ga(Qa); }
var Db = da(Wa);
if (Db.erro) { Ua(Db.erro); return Ga(Qa); }
Db.avisos.forEach(Ta);
Va("Tabela 4", "linhas 1586–1742 (valores 1616–1720); figura no PDF p. 14");
var Eb = {}; f.forEach(function (Rb) { Eb[Rb] = ea(Wa, Db, Rb); });
var Fb = Db.usadas;
Sa({ passo: "Coeficientes externos das paredes", formula: "h/b e a/b da edificação → linha da Tabela 4" + (Wa.cob === "uma-agua" ? " (uma água: h = parede mais alta, a favor da segurança)" : ""),
valores: "h/b = " + k(Db.hT) + "/" + k(Db.bT) + " = " + k(Db.hb, 3) + "; a/b = " + k(Db.aT) + "/" + k(Db.bT) + " = " + k(Db.ab, 3) + " → " + Fb.map(function (Rb) { return "\"" + Rb.rot + "\" (linhas " + u(Rb.l[0]).replace("linha ", "") + "–" + u(Rb.l[8]).replace("linha ", "") + ")"; }).join(" e ") + (Db.interpolado ? " — interpolação linear em a/b (nota a)" : ""),
resultado: "α 0°: A1/B1 = " + n(Db.c.A1B1) + "; A2/B2 = " + n(Db.c.A2B2) + "; A3/B3 = " + n(Db.c.A3B3) + "; C = " + n(Db.c.C) + "; D = " + n(Db.c.D) +
" | α 90°: A = " + n(Db.c.A) + "; B = " + n(Db.c.B) + "; C1/D1 = " + n(Db.c.C1D1) + "; C2/D2 = " + n(Db.c.C2D2) + " | cpe médio = " + n(Db.c.cpeMedio),
unidade: "", referencia: s("6.1 / Tabela 4", "PDF p. 14"), interpolado: Db.interpolado });
Sa({ passo: "A3 e B3 com vento a 0°", formula: "nota b da Tabela 4: a/b = 1 → igual a A2/B2; a/b ≥ 2 → −0,2; entre 1 e 2, interpolar",
valores: "a/b = " + k(Db.ab, 3) + (Db.a3Interpolado ? " → interpolado entre " + n(Fb[0].v[1]) + " (a/b = 1) e −0,2 (a/b = 2)" : ""),
resultado: j(Db.c.A3B3, 4), unidade: "", referencia: s("Tabela 4, nota b", "linhas 1587–1591"), interpolado: Db.a3Interpolado });
Sa({ passo: "Zonas das paredes", formula: "A1/B1: b/3 ou a/4 (o maior), porém ≤ 2h; A2/B2: até a/2; C1/D1: 2h ou b/2 (o menor); cpe médio: 0,2·b ou h (o menor), na borda de barlavento das paredes paralelas ao vento",
valores: "A1 = min(max(" + k(Db.bT) + "/3; " + k(Db.aT) + "/4); 2 × " + k(Db.hT) + ") = " + k(Db.x1) + " m; C1 = min(2 × " + k(Db.hT) + "; " + k(Db.bT) + "/2) = " + k(Db.x2) + " m; faixa do cpe médio = min(0,2 × " + k(Db.bT) + "; " + k(Db.hT) + ") = " + k(Db.e) + " m",
resultado: "A1 = " + k(Db.x1) + " m; C1 = " + k(Db.x2) + " m; faixa = " + k(Db.e) + " m", unidade: "", referencia: s("Tabela 4 (figura e nota c)", "PDF p. 14; linhas 1738–1742") });
var Gb = Wa.cob === "duas-aguas" ? ia(Wa) : la(Wa);
if (Gb.erro) { Ua(Gb.erro); return Ga(Qa); }
Gb.avisos.forEach(Ta);
var Hb = {}; f.forEach(function (Rb) { Hb[Rb] = Wa.cob === "duas-aguas" ? ja(Wa, Gb, Rb) : oa(Wa, Gb, Rb); });
var Ib = Wa.cob === "duas-aguas" ? ka(Wa, Gb) : pa(Wa, Gb);
Ea(Qa, Wa, Gb, Sa, Va, Ta);
var Jb = Oa; if (Pa.obliquos || Pa.aberturaDominantePropria === true || Oa.aberturaDominantePropria === true) { Jb = {}; Object.keys(Oa).forEach(function (Rb) { Jb[Rb] = Oa[Rb]; }); Jb.aberturaDominantePropria = true; }
var Kb = ya(Wa, Ab, Eb, Jb, Ta);
Qa.aberturaDominante = Kb.envoltoriaPortao ? "envoltoria-portao" : (Oa.semAberturasDominantes === true ? "declarado-sem" : Jb.aberturaDominantePropria ? "caso-excepcional-proprio" : "informada");
Qa.cpi = Kb.filter(function (Rb) { return Cb.indexOf(Rb.direcao) >= 0; }).map(function (Rb) {
return { direcao: Rb.direcao, valor: j(Rb.valor, 4), cenario: Rb.cenario, cenarioNome: Rb.cenarioNome, item: Rb.item, motivo: Rb.motivo, interpolado: !!Rb.interpolado, referencia: Rb.referencia };
});
Va("6.3.2.1 (Cpi) — NBR 6123:2023", "texto da 2023, linhas 3835–3922; 1988, linhas 1476–1540");
Cb.forEach(function (Rb) {
var Sb = Qa.cpi.filter(function (Tb) { return Tb.direcao === Rb; });
Sa({ passo: "Pressão interna — vento " + Rb + "°", formula: "NBR 6123:2023 6.3.2.1 (permeabilidade das faces e abertura dominante; portão aberto suposto em cada face fechada salvo declaração)",
valores: Sb.map(function (Tb) { return "[" + Tb.cenarioNome + "] " + Tb.motivo; }).filter(function (Tb, Ub, Vb) { return Vb.indexOf(Tb) === Ub; }).join(" | "),
resultado: Sb.map(function (Tb) { return n(Tb.valor); }).filter(function (Tb, Ub, Vb) { return Vb.indexOf(Tb) === Ub; }).join(" ou "), unidade: "",
referencia: Sb.map(function (Tb) { return Tb.referencia; }).filter(function (Tb, Ub, Vb) { return Vb.indexOf(Tb) === Ub; }).join("; "),
interpolado: Sb.some(function (Tb) { return Tb.interpolado; }) });
});
Qa.cpe = { paredes: {}, cobertura: {}, locais: {}, fonte: "" };
f.forEach(function (Rb) {
var Sb = {}; e.forEach(function (Ub) { Eb[Rb].zonas[Ub].forEach(function (Vb) { Sb[Vb.zona] = Vb.cpe; }); }); Qa.cpe.paredes[Rb] = Sb;
var Tb = {}; Hb[Rb].forEach(function (Ub) { Tb[Ub.zona] = Ub.cpe; }); Qa.cpe.cobertura[Rb] = Tb;
});
if (Wa.cob === "uma-agua") Qa.cpe.coberturaObliquo = { "45": { H: Gb.c.H45, L: Gb.c.L45 }, "-45": { H: Gb.c.Hm45, L: Gb.c.Lm45 },
nota: "Tabela 6, vento oblíquo (quadrantes de barlavento) — valores informativos, o motor não monta esses casos" };
Qa.cpe.locais = { paredes: Db.c.cpeMedio, cobertura: {} };
Object.keys(Gb.loc).forEach(function (Rb) { if (Gb.loc[Rb]) Qa.cpe.locais.cobertura[Rb] = Gb.loc[Rb].v; });
Qa.cpe.fonte = "Tabela 4 (.txt linhas 1616–1720; PDF p. 14) e " + (Wa.cob === "duas-aguas" ? "Tabela 5 (PDF p. 15; notas nas linhas 1752–1763)" : "Tabela 6 (PDF p. 16; notas nas linhas 1774–1779)") + " — " + c;
var Lb = Qa.cpi.map(function (Rb) { return Rb.valor; });
var Mb = Math.max.apply(null, Lb);
var Nb = {};
e.forEach(function (Rb) {
var Sb = Z(Wa, Rb), Tb = [];
Tb.push({ zona: "cpe médio", s0: 0, s1: j(Math.min(Db.e, Sb), 6) });
Tb.push({ zona: "cpe médio", s0: j(Math.max(0, Sb - Db.e), 6), s1: Sb });
Nb[Rb] = Tb.map(function (Ub) { var Vb = Db.c.cpeMedio - Mb; return { zona: Ub.zona, s0: Ub.s0, s1: Ub.s1, cpe: Db.c.cpeMedio, cpi: Mb, coef: j(Vb, 4), p: j(qb * Vb, 4), pVedacao: j(tb * Vb, 4) }; });
});
Qa.zonas = {
paredes: {}, cobertura: {},
locais: { paredes: Nb, cobertura: Ib.map(function (Rb) { var Sb = Rb.cpe - Mb; return { zona: Rb.zona, x0: Rb.x0, x1: Rb.x1, z0: Rb.z0, z1: Rb.z1, cpe: Rb.cpe, cpi: Mb, coef: j(Sb, 4), p: j(qb * Sb, 4), pVedacao: j(tb * Sb, 4) }; }),
regra: "cpe médio só para vedações, suas fixações e estrutura secundária (6.1.2), com q da classe A (6.1.3); onde duas zonas locais se sobrepõem vale a mais negativa; p com o cpi mais desfavorável (" + m(Mb, 2) + ")" },
medidas: { A1: Db.x1, C1: Db.x2, faixaParedes: Db.e, y: Gb.y, y1: Gb.y1 }
};
f.forEach(function (Rb) { Qa.zonas.paredes[Rb] = Eb[Rb].zonas; Qa.zonas.cobertura[Rb] = Hb[Rb]; });
var Ob = {};
f.forEach(function (Rb) { Ob[Rb] = Ba(Wa, Rb, kb[Rb].q); });
[0, 90].forEach(function (Rb) {
var Sb = Ob[Rb]; if (!Sb) return;
Sa({ passo: "Força de atrito — vento " + (Rb === 0 ? "0°/180°" : "90°/270°"), formula: Sb.formula + " (só quando l2/h ou l2/l1 > 4)",
valores: "l1 = " + k(Sb.l1) + " m; l2 = " + k(Sb.l2) + " m; h = " + k(Sb.h) + " m; Cf = " + l(Sb.cf, 2) + " (" + H[Sb.nervuras].desc + (Wa.nervurasInformadas ? "" : " — adotado por falta de informação, a favor da segurança") + ", linha " + H[Sb.nervuras].l + "); q = " + k(kb[Rb].q, 4) + " kN/m²",
resultado: "telhado " + k(Sb.telhado, 2) + " kN + paredes " + k(Sb.paredes, 2) + " kN = " + k(Sb.total, 2) + " kN (a partir de " + k(Sb.l2 - (Sb.fim - Sb.inicio)) + " m da borda de barlavento)", unidade: "", referencia: Sb.referencia });
});
var Pb = [];
Cb.forEach(function (Rb) {
var Sb = kb[Rb], Tb = [];
Kb.filter(function (Vb) { return Vb.direcao === Rb; }).forEach(function (Vb) {
var Wb = Tb.filter(function (Yb) { return Math.abs(Yb.valor - Vb.valor) < 1e-9; })[0];
var Xb = "[" + Vb.cenarioNome + "] " + Vb.motivo;
if (Wb) { if (Wb.motivos.indexOf(Xb) < 0) Wb.motivos.push(Xb); } else Tb.push({ valor: Vb.valor, motivos: [Xb] });
});
Tb.sort(function (Vb, Wb) { return Vb.valor - Wb.valor; });
if (Kb.envoltoriaPortao && Tb.length > 2) {
var Ub = Tb.slice(1, Tb.length - 1);
Tb[Tb.length - 1].motivos.push("cpi intermediários desta direção (" + Ub.map(function (Vb) { return m(Vb.valor, 2); }).join("; ") + ") ficam entre os extremos (pressão linear em cpi) — não geram caso próprio");
Tb = [Tb[0], Tb[Tb.length - 1]];
}
Tb.forEach(function (Vb) {
var Wb = { id: "V" + Rb + "_cpi" + p(Vb.valor), nome: "Vento " + Rb + "° — Cpi = " + m(Vb.valor, 2), direcao: Rb, cpi: j(Vb.valor, 4), cpiMotivo: Vb.motivos,
q: j(Sb.q, 6), classe: Sb.classe, coef: { paredes: {}, cobertura: {} }, pressao: { paredes: {}, cobertura: [] } };
e.forEach(function (Xb) {
Wb.pressao.paredes[Xb] = Eb[Rb].zonas[Xb].map(function (Yb) { var Zb = Yb.cpe - Vb.valor; Wb.coef.paredes[Yb.zona] = j(Zb, 4); return { zona: Yb.zona, s0: Yb.s0, s1: Yb.s1, cpe: Yb.cpe, coef: j(Zb, 4), p: j(Sb.q * Zb, 4) }; });
});
Hb[Rb].forEach(function (Xb) {
var Yb = Xb.cpe - Vb.valor; Wb.coef.cobertura[Xb.zona] = j(Yb, 4);
Wb.pressao.cobertura.push({ zona: Xb.zona, agua: Xb.agua, x0: Xb.x0, x1: Xb.x1, z0: Xb.z0, z1: Xb.z1, cpe: Xb.cpe, coef: j(Yb, 4), p: j(Sb.q * Yb, 4) });
});
if (Ob[Rb]) Wb.atrito = Ob[Rb];
Pb.push(Wb);
});
});
Qa.casos = Pb;
if (Pa.obliquos) { var Qb = Ja(Qa, Pa); Qa.casos = Pb.concat(Qb.casos); Qb.avisos.forEach(Ta); Pb = Qa.casos; }
Sa({ passo: "Casos de vento", formula: "p = q·(Cpe − Cpi) por zona (positivo empurra a face para dentro / a cobertura para baixo)",
valores: Pb.map(function (Rb) { return Rb.id; }).join(", ") + (Cb.length < 4 ? " — " + Qa.simetria.nota : ""),
resultado: Pb.length, unidade: "casos", referencia: s("4.2.1", "linhas 471–493") });
return Ga(Qa);
}
function Ea(Oa, Pa, Qa, Ra, Sa, Ta) {
if (Qa.tabela === 5) {
var Ua = Qa.bloco, Va = Qa.info, Wa = [];
["EF", "GH", "EG", "FH"].forEach(function (_a) { var $a = Va[_a]; if ($a.interpolado) Wa.push(_a + ": " + n($a.v0) + " (θ = " + $a.th0 + "°) e " + n($a.v1) + " (θ = " + $a.th1 + "°)"); });
Sa("Tabela 5", "PDF p. 15 (imagem); título linha 1764; notas 1752–1763");
Ra({ passo: "Coeficientes externos do telhado (duas águas)", formula: "h/b e θ → bloco e linha da Tabela 5" + (Wa.length ? "; θ entre linhas: interpolação linear (a tabela não traz regra para θ; adotada a interpolação)" : ""),
valores: "h/b = " + k(Pa.h) + "/" + k(Pa.b) + " = " + k(Qa.hb, 3) + " → bloco \"" + Ua.rot + "\"; θ = " + l(Pa.th, 2) + "°" + (Wa.length ? " — " + Wa.join("; ") : ""),
resultado: "α 90°: EF = " + n(Qa.c.EF, 3) + "; GH = " + n(Qa.c.GH, 3) + " | α 0°: EG = " + n(Qa.c.EG, 3) + "; FH = " + n(Qa.c.FH, 3) + "; IJ = " + n(Qa.c.IJ, 3),
unidade: "", referencia: s("6.1 / Tabela 5", "PDF p. 15"), interpolado: Wa.length > 0 });
Ra({ passo: "I e J com vento a 0°", formula: "nota d da Tabela 5: a/b = 1 → igual a F e H; a/b ≥ 2 → −0,2; interpolar",
valores: "a/b = " + k(Qa.ab, 3), resultado: j(Qa.c.IJ, 4), unidade: "", referencia: s("Tabela 5, nota d", "linhas 1760–1763"), interpolado: Qa.ijInterpolado });
var Xa = [];
[["oitao", "faixa do oitão"], ["beiral1", "beiral junto ao oitão"], ["beiral2", "beiral, trecho central"], ["cumeeira", "cumeeira"]].forEach(function (_a) {
var $a = Qa.loc[_a[0]];
Xa.push(_a[1] + ": " + ($a ? n($a.v, 3) + ($a.interpolado ? " (interpolado)" : "") + ($a.mantido ? " (θ entre " + $a.thCheio + "° e " + $a.thVazio + "°, célula vizinha em branco — mantido o valor de " + $a.thCheio + "°, a favor da segurança)" : "") : "sem cpe médio (célula em branco)"));
if ($a && $a.mantido) Ta("Tabela 5, cpe médio \"" + _a[1] + "\": θ entre uma célula cheia e uma em branco — mantido o valor de " + $a.thCheio + "° (a favor da segurança)");
});
Ra({ passo: "cpe médio do telhado (zonas de borda)", formula: "y = h ou 0,15·b (o menor); faixa EG = b/3 ou a/4 (o maior), porém ≤ 2h",
valores: "y = min(" + k(Pa.h) + "; 0,15 × " + k(Pa.b) + ") = " + k(Qa.y) + " m; b/3 ou a/4 = " + k(Qa.y1) + " m — " + Xa.join("; "),
resultado: Xa.join("; "), unidade: "", referencia: s("Tabela 5 (figura) e 6.1.2", "PDF p. 15; linhas 1383–1392") });
Ta("beiral: a face inferior do beiral tem o mesmo Ce da parede correspondente (Tabela 5, nota a); a Tabela 5 vale para beiral até 0,1·b (Detalhe 1)");
} else {
Sa("Tabela 6", "PDF p. 16 (imagem); título linhas 1772–1773; notas 1774–1779");
var Ya = na(Pa, 90);
Ra({ passo: "Coeficientes externos do telhado (uma água)", formula: "θ → linha da Tabela 6 (h/b < 2); H = metade do beiral alto, L = metade do beiral baixo",
valores: "h/b = " + k(Pa.h) + "/" + k(Pa.b) + " = " + k(Qa.hb, 3) + "; θ = " + l(Pa.th, 2) + "°" + (Qa.thUsado !== Pa.th ? " (usado " + Qa.thUsado + "°)" : "") + "; beiral alto na " + Pa.ladoAlto,
resultado: "vento chegando pelo lado alto (α 90°): H = " + n(Qa.c.H90, 3) + ", L = " + n(Qa.c.L90, 3) + " | pelo lado baixo (α −90°): H = " + n(Qa.c.Hm90, 3) + ", L = " + n(Qa.c.Lm90, 3) +
" | α 0°: (A) = " + n(Qa.c.A0, 3) + ", (B) = " + n(Qa.c.B0, 3) + ", I/J = " + n(Qa.c.IJ, 3) + " — o vento 90° chega pelo lado " + (Ya ? "alto" : "baixo"),
unidade: "", referencia: s("6.1 / Tabela 6", "PDF p. 16"), interpolado: Object.keys(Qa.info).some(function (_a) { return Qa.info[_a].interpolado; }) });
Ra({ passo: "I e J com vento a 0° (uma água)", formula: "nota da Tabela 6: a/b = 1 → \"mesmo valor das partes H e L\" (adotado o valor (B), a faixa vizinha); a/b = 2 → −0,2; interpolar",
valores: "a/b = " + k(Qa.ab, 3), resultado: j(Qa.c.IJ, 4), unidade: "", referencia: s("Tabela 6, nota", "linhas 1777–1779"), interpolado: Qa.ijInterpolado });
var Za = Object.keys(Qa.loc).map(function (_a) { var $a = Qa.loc[_a]; return _a + " = " + ($a ? n($a.v, 3) : "—"); });
Ra({ passo: "cpe médio do telhado de uma água", formula: "y = h ou 0,15·b (o menor); H1/L1 até a distância b do oitão; H2/L2 de b até a/2",
valores: "y = " + k(Qa.y) + " m", resultado: Za.join("; "), unidade: "", referencia: s("Tabela 6 (figura)", "PDF p. 16") });
Ta("Tabela 6: o vento oblíquo (45° e −45°) tem valores próprios para os quadrantes de barlavento, às vezes mais severos que 90°/−90° — o motor não monta esses casos (valores em cpe.coberturaObliquo)");
}
}
function Fa(Oa, Pa, Qa, Ra, Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = Pa.b, Za = Pa.tg, _a = Pa.a, $a = Pa.b, ab = $a / 2;
var bb = Pa.cob === "uma-agua" ? (Za >= 0 && Za <= 0.7 && Pa.h >= 0.5 * Ya) : (Za >= 0.07 && Za <= 0.6 && Pa.h >= 0.5 * Ya);
var cb = Pa.cob === "uma-agua" ? "0 ≤ tg θ ≤ 0,7 e h ≥ 0,5·l2" : "0,07 ≤ tg θ ≤ 0,6 e h ≥ 0,5·l2";
Wa({ passo: "Cobertura isolada — campo das Tabelas 17/18", formula: cb + " (h = altura livre até a aresta horizontal mais baixa; l2 = profundidade da cobertura)",
valores: "tg θ = " + k(Za, 4) + "; h = " + k(Pa.h) + " m; 0,5·l2 = 0,5 × " + k(Ya) + " = " + k(0.5 * Ya) + " m",
resultado: bb ? "atende 8.2.3" : "não atende 8.2.3 → 8.2.4", unidade: "", referencia: s("8.2.3", "linhas 2519–2529") });
Oa.cpi = []; Oa.cpe = { paredes: {}, cobertura: {}, locais: { vedacao: [2.0, -2.0] }, fonte: "" };
Oa.zonas = { paredes: {}, cobertura: {}, locais: { paredes: {}, cobertura: [], regra: "cada elemento de vedação com cp = ±2,0 (8.2.10)" }, medidas: {} };
var db = [];
function eb(ib) { return Qa[ib].q; }
if (bb) {
Xa(Pa.cob === "uma-agua" ? "Tabela 17" : "Tabela 18", "PDF p. 34 (imagem); 8.2, linhas 2501–2572");
Ra.forEach(function (ib) {
if (ib === 0 || ib === 180) {
var jb = Oa._coefAtrito || 0.05, kb = jb * eb(ib) * _a * $a;
db.push({ id: "V" + ib + "_atrito", nome: "Vento " + ib + "° — atrito na cobertura (8.2.5)", direcao: ib, cpi: null, q: j(eb(ib), 6), coef: { paredes: {}, cobertura: {} },
pressao: { paredes: {}, cobertura: [] },
atrito: { coef: jb, porArea: j(jb * eb(ib), 6), total: j(kb, 4), eixo: "z", sentido: ib === 0 ? "+z" : "−z", formula: "Fat = " + k(jb, jb < 0.1 ? 2 : 1) + "·q·a·b", referencia: s("8.2.5", "linhas 2537–2543") } });
return;
}
var lb = ib === 90 ? 0 : $a;
if (Pa.cob === "uma-agua") {
var mb = na(Pa, ib);
[[1, E.c1(Za)], [2, E.c2(Za)]].forEach(function (nb) {
var ob = nb[1]; if (!ob) return;
var pb = (nb[0] === 1) === mb ? -1 : 1;
var qb = pb * ob.barl, rb = pb * ob.sota;
var sb = lb === 0 ? qb : rb, tb = lb === 0 ? rb : qb;
db.push({ id: "V" + ib + "_c" + nb[0], nome: "Vento " + ib + "° — " + nb[0] + "º carregamento (Tabela 17)", direcao: ib, cpi: null, q: j(eb(ib), 6),
coef: { paredes: {}, cobertura: { cobertura: j((sb + tb) / 2, 4) } },
pressao: { paredes: {}, cobertura: [{ zona: "cobertura", agua: "água única", x0: 0, x1: $a, z0: 0, z1: _a, variacao: "linear em x", coef0: j(sb, 4), coef1: j(tb, 4), p0: j(eb(ib) * sb, 4), p1: j(eb(ib) * tb, 4), coef: j((sb + tb) / 2, 4), p: j(eb(ib) * (sb + tb) / 2, 4) }] },
nota: "coeficiente líquido (as duas faces), " + (pb < 0 ? "para cima" : "para baixo") + "; " + n(ob.barl).replace("+", "") + " no bordo de barlavento e " + n(ob.sota).replace("+", "") + " no de sotavento, variação linear; vento chegando pelo lado " + (mb ? "alto" : "baixo") });
});
} else {
[[1, F.c1(Za)], [2, F.c2(Za)]].forEach(function (nb) {
var ob = nb[1];
var pb = ib === 90;
var qb = [{ zona: "cpb", agua: pb ? "esquerda" : "direita", x0: pb ? 0 : ab, x1: pb ? ab : $a, v: ob.cpb },
{ zona: "cps", agua: pb ? "direita" : "esquerda", x0: pb ? ab : 0, x1: pb ? $a : ab, v: ob.cps }];
db.push({ id: "V" + ib + "_c" + nb[0], nome: "Vento " + ib + "° — " + nb[0] + "º carregamento (Tabela 18)", direcao: ib, cpi: null, q: j(eb(ib), 6),
coef: { paredes: {}, cobertura: { cpb: j(ob.cpb, 4), cps: j(ob.cps, 4) } },
pressao: { paredes: {}, cobertura: qb.map(function (rb) { return { zona: rb.zona, agua: rb.agua, x0: rb.x0, x1: rb.x1, z0: 0, z1: _a, coef: j(rb.v, 4), p: j(eb(ib) * rb.v, 4) }; }) },
nota: "coeficientes líquidos (as duas faces); positivo = para baixo" });
});
}
});
if (Pa.cob === "uma-agua") {
Wa({ passo: "Coeficientes da cobertura isolada de uma água", formula: "Tabela 17: 1º carregamento 2,0 (barlavento) → tg θ (sotavento); 2º " + (Za <= 0.2 ? "2,0 → tg θ" : (Za <= 0.3 ? "(6 − 20·tg θ) → (0,6 − 2·tg θ)" : "não existe para tg θ > 0,3")),
valores: "tg θ = " + k(Za, 4), resultado: "1º: 2,0 e " + k(Za, 3) + (E.c2(Za) ? "; 2º: " + k(E.c2(Za).barl, 3) + " e " + k(E.c2(Za).sota, 3) : ""), unidade: "", referencia: s("8.2 / Tabela 17", "PDF p. 34") });
} else {
var fb = F.c1(Za), gb = F.c2(Za);
Wa({ passo: "Coeficientes da cobertura isolada de duas águas", formula: Za <= 0.4 ? "1º: cpb = 2,4 tg θ + 0,6; cps = 3,0 tg θ − 0,5 | 2º: cpb = 0,6 tg θ − 0,74; cps = −1,0" : "1º: cpb = 2,4 tg θ + 0,6 ≤ 2,0; cps = +0,7 | 2º: cpb = 6,5 tg θ − 3,1; cps = 5,0 tg θ − 3,0",
valores: "tg θ = " + k(Za, 4), resultado: "1º: cpb = " + n(fb.cpb, 3) + ", cps = " + n(fb.cps, 3) + " | 2º: cpb = " + n(gb.cpb, 3) + ", cps = " + n(gb.cps, 3), unidade: "", referencia: s("8.2 / Tabela 18", "PDF p. 34") });
}
}
if (!bb || Pa.obstrucoes) {
Ua(!bb ? "cobertura isolada fora de 8.2.3 (" + cb + "): calculada como edificação fechada de mesma cobertura com cpi = +0,8 e −0,3 (8.2.4), na cobertura toda"
: "obstruções sob a cobertura: acrescentados os casos de 8.2.4 (edificação fechada de mesma cobertura, cpi = +0,8 e −0,3)");
var hb = Pa.cob === "duas-aguas" ? ia(Pa) : la(Pa);
if (hb.erro) { Va(hb.erro); }
else {
hb.avisos.forEach(Ua);
Ea(Oa, Pa, hb, Wa, Xa, Ua);
Ra.forEach(function (ib) {
var jb = Pa.cob === "duas-aguas" ? ja(Pa, hb, ib) : oa(Pa, hb, ib);
Oa.zonas.cobertura[ib] = jb;
var kb = {}; jb.forEach(function (lb) { kb[lb.zona] = lb.cpe; }); Oa.cpe.cobertura[ib] = kb;
[[0.8, "obstrução na borda de sotavento"], [-0.3, "obstrução na borda de barlavento"]].forEach(function (lb) {
Oa.cpi.push({ direcao: ib, valor: lb[0], cenario: "8.2.4", cenarioNome: "cobertura isolada com obstrução", item: "8.2.4", motivo: lb[1] + ": cpi = " + n(lb[0], 1), referencia: s("8.2.4", "linhas 2530–2536") });
var mb = { id: "V" + ib + "_cpi" + p(lb[0]), nome: "Vento " + ib + "° — 8.2.4, cpi = " + n(lb[0], 1), direcao: ib, cpi: lb[0], cpiMotivo: [lb[1]], q: j(eb(ib), 6), coef: { paredes: {}, cobertura: {} }, pressao: { paredes: {}, cobertura: [] } };
jb.forEach(function (nb) { var ob = nb.cpe - lb[0]; mb.coef.cobertura[nb.zona] = j(ob, 4); mb.pressao.cobertura.push({ zona: nb.zona, agua: nb.agua, x0: nb.x0, x1: nb.x1, z0: nb.z0, z1: nb.z1, cpe: nb.cpe, coef: j(ob, 4), p: j(eb(ib) * ob, 4) }); });
db.push(mb);
});
});
Oa.zonas.medidas = { y: hb.y, y1: hb.y1 };
}
}
Oa.casos = db;
Oa.cpe.fonte = (bb ? (Pa.cob === "uma-agua" ? "Tabela 17" : "Tabela 18") + " (PDF p. 34)" : "") + (!bb || Pa.obstrucoes ? (bb ? " e " : "") + (Pa.cob === "duas-aguas" ? "Tabela 5 (PDF p. 15)" : "Tabela 6 (PDF p. 16)") + " com 8.2.4" : "") + " — " + c;
Oa.zonas.locais.vedacao = { cp: 2.0, p: j(Ta * 2.0, 4), pEstruturaSecundaria: j(Sa * 2.0, 4), sinal: "±" };
Wa({ passo: "Vedações da cobertura isolada", formula: "cada elemento de vedação: cp = ±2,0", valores: "q (vedações) = " + k(Ta, 4) + " kN/m²",
resultado: "± " + k(Ta * 2, 4), unidade: "kN/m²", referencia: s("8.2.10", "linhas 2571–2572") });
Wa({ passo: "Casos de vento (cobertura isolada)", formula: bb ? "vento perpendicular à geratriz: Tabelas 17/18 (dois carregamentos independentes, 8.2.2); paralelo: atrito 8.2.5" : "8.2.4",
valores: db.map(function (ib) { return ib.id; }).join(", "), resultado: db.length, unidade: "casos", referencia: s("8.2", "linhas 2501–2572") });
}
function Ga(Oa) {
Oa.tabelasUsadas.forEach(function (Pa) { Pa.edicao = Pa.norma === "NBR 6123:2023" ? "2023" : c; });
if (!Oa.casos) Oa.casos = [];
return Oa;
}
var Ha = 0.8;
var Ia = 0.8;
function Ja(Oa, Pa) {
Pa = Pa || {};
var Qa = [], Ra = [], Sa = Oa.casos || [];
var Ta = Oa.geometria && Oa.geometria.ladoAlto === "direita";
var Ua = Pa.mapaObliquo || (Ta ? { "45": "-45", "135": "-45", "225": "45", "315": "45" } : { "45": "45", "135": "45", "225": "-45", "315": "-45" });
function Va($a) {
var ab = Sa.filter(function (bb) { return bb.direcao === $a && !bb.obliquo && bb.cpi != null; });
ab.sort(function (bb, cb) { return Math.abs(bb.cpi) - Math.abs(cb.cpi); });
return ab[0] || null;
}
var Wa = [0, 90, 180, 270].every(function ($a) { return Va($a); });
if (!Wa) { Qa.push("vento oblíquo: faltam os casos ortogonais das 4 direções (use todasDirecoes:true) — oblíquos não montados"); return { casos: Ra, avisos: Qa }; }
var Xa;
function Ya($a) {
if (Oa.cpe && Oa.cpe.coberturaObliquo && Oa.cpe.coberturaObliquo[$a]) { var ab = Oa.cpe.coberturaObliquo[$a]; return Math.min(ab.H, ab.L); }
return null;
}
var Za = !(Oa.cpe && Oa.cpe.coberturaObliquo);
if (Za && !Pa.envoltoriaDuasAguas) {
Qa.push("vento oblíquo na cobertura de duas águas: a Tabela 5 não traz valores oblíquos — caso NÃO montado (opcoes.envoltoriaDuasAguas:true adota o cpe mais severo das 4 direções, envoltória fora de tabela)");
return { casos: Ra, avisos: Qa };
}
var _a = null;
if (Za) {
_a = 0; [0, 90, 180, 270].forEach(function ($a) { var ab = Oa.cpe.cobertura[$a] || {}; Object.keys(ab).forEach(function (bb) { if (typeof ab[bb] === "number" && ab[bb] < _a) _a = ab[bb]; }); });
Qa.push("vento oblíquo na cobertura de duas águas: ENVOLTÓRIA do cpe mais severo das 4 direções ortogonais (" + _a + ") — adoção, não valor da Tabela 5");
}
[[45, 0, 90], [135, 90, 180], [225, 180, 270], [315, 270, 0]].forEach(function ($a) {
var ab = $a[0], bb = Va($a[1]), cb = Va($a[2]);
var db = Za ? _a : Ya(Ua[String(ab)]);
if (db == null) { Qa.push("vento oblíquo " + ab + "°: sem cpe na Tabela 6 — não montado"); return; }
var eb = Math.max(bb.q, cb.q), fb = {};
["frente", "fundo", "esquerda", "direita"].forEach(function (gb) {
var hb = bb.pressao.paredes[gb] || [], ib = cb.pressao.paredes[gb] || [];
var jb = []; hb.concat(ib).forEach(function (ob) { jb.push(ob.s0, ob.s1); });
jb.sort(function (ob, pb) { return ob - pb; }); jb = jb.filter(function (ob, pb) { return pb === 0 || ob - jb[pb - 1] > 1e-9; });
function kb(ob, pb) { for (var qb = 0; qb < ob.length; qb++) if (pb >= ob[qb].s0 - 1e-6 && pb <= ob[qb].s1 + 1e-6) return ob[qb].p; return 0; }
var lb = [];
for (var mb = 0; mb + 1 < jb.length; mb++) { var nb = (jb[mb] + jb[mb + 1]) / 2; lb.push({ zona: "obliquo", s0: jb[mb], s1: jb[mb + 1], p: 0.707 * (kb(hb, nb) + kb(ib, nb)) }); }
fb[gb] = lb;
});
Ra.push({ id: "V" + ab + "_obliquo", nome: "Vento " + ab + "° oblíquo (cpi 0)", direcao: ab, obliquo: true, cpi: 0, q: eb, barlavento: [$a[1], $a[2]],
coef: { cobertura: { obliquo: db } }, cpeCobertura: db,
pressao: { paredes: fb, cobertura: [{ zona: "obliquo", agua: 1, x0: 0, x1: 1e9, z0: 0, z1: 1e9, cpe: db, coef: db, p: eb * db }] },
fonte: Za ? "envoltória adotada (Tabela 5 sem oblíquo)" : "Tabela 6, cpe.coberturaObliquo (cpe mais severo de H e L); paredes 0,707 × soma dos ortogonais" });
});
return { casos: Ra, avisos: Qa };
}
function Ka(Oa, Pa, Qa, Ra) { return Qa ? Oa - (Ra == null ? Ha : Ra) * Pa : Oa; }
function La(Oa, Pa) {
var Qa = Pa == null ? Ia : Pa;
return { id: "DCPI", tipo: "E", nome: "abertura dominante (Δcpi +" + String(Qa).replace(".", ",") + ")", dcpi: Qa, q: Oa, p: Qa * Oa,
nota: "combinação excepcional: G 1,0 + vento (cpi 0) 1,0 + este caso 1,0 (NBR 8681); NBR 6123 6.2.5" };
}
function Ma(Oa, Pa) {
var Qa = 0;
if (Oa && Oa.cpe && Oa.cpe.paredes) Object.keys(Oa.cpe.paredes).forEach(function (Sa) { var Ta = Oa.cpe.paredes[Sa]; Object.keys(Ta).forEach(function (Ua) { if (typeof Ta[Ua] === "number" && Ta[Ua] < Qa) Qa = Ta[Ua]; }); });
if (!(Qa < 0)) return null;
var Ra = -Qa;
return { id: "DCPIS", tipo: "E", nome: "abertura dominante em face de sucção (cpi " + String(Qa).replace(".", ",") + ")", dcpi: Ra, cpi: Qa, q: Pa, p: Ra * Pa,
nota: "combinação excepcional: G 1,0 + vento (cpi 0) 1,0 + este caso 1,0; NBR 6123 6.2.5 — cpi = Ce da zona de sucção onde a abertura se encontra (adotado o mais negativo das paredes)" };
}
var Na = {
casoAberturaDominanteSuccao: Ma,
calcular: Da, casosObliquos: Ja, pressaoBeiral: Ka, casoAberturaDominante: La,
COEF_BEIRAL_BAIXO: Ha, DELTA_CPI_DOMINANTE: Ia,
fatorS1: L, fatorS2: N, fatorS3: P, avisoS3: R, opcoesS3: S, textoEdicoes: T, s2Tabela2: O, classePorDimensao: M,
cpiAnexoD: sa, cpiBarlavento: qa, cpiSuccao: ra,
TABELAS: { TAB1: v, TAB2: w, TAB3: x, TAB3_23: A, TAB4: B, TAB5: C, TAB6: D, T17: E, T18: F, CPI: G, CF: H },
_interno: { cpeParedesTab4: da, zonasParedes: ea, cpeTelhado5: ia, cpeTelhado6: la,
zonasTelhado5: ja, zonasTelhado6: oa, locaisTelhado5: ka, locaisTelhado6: pa,
emTheta: J, localEmTheta: K, lerGeometria: ba },
NORMA: b, EDICAO: c
};
a.AcoVento = Na;
if (typeof module !== "undefined" && module.exports) module.exports = Na;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
