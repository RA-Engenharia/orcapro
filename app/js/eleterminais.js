/*RA:cf803e5b2d1318a3a8ddadf4775ed409:6cf4cb36602d2dd9a084922e25de6399*/
(function (a) {
"use strict";
var b = {
0.5: ["branco", "CT3804", 14, 8, 1.3, 2.6], 0.75: ["cinza", "CT3805", 14, 8, 1.6, 2.8], 1: ["vermelho", "CT3806", 14, 8, 1.8, 3.0], 1.5: ["preto", "CT3807", 14, 8, 2.0, 3.4],
2.5: ["azul", "CT3808", 14, 8, 2.6, 4.2], 4: ["cinza", "CT3809", 17, 10, 3.2, 4.8], 6: ["amarelo", "CT3810", 20, 12, 3.9, 7.0], 10: ["vermelho", "CT3811", 22, 12, 4.9, 8.6],
16: ["azul", "CT3812", 24, 12, 6.2, 9.8], 25: ["amarelo", "CT3813", 29, 16, 7.9, 12.3], 35: ["vermelho", "CT3814", 30, 16, 8.7, 13.5], 50: ["azul", "CT3815", 36, 20, 10.9, 15.0]
};
var c = {
1.5: ["preto", "CT3907", 16, 8, 2.3, 3.5, 6.4], 2.5: ["azul", "CT3908", 18.5, 10, 2.9, 4, 7.5], 4: ["cinza", "CT3909", 23, 12, 3.8, 4.9, 8.6],
6: ["amarelo", "CT3910", 26, 14, 4.9, 5.8, 9.6], 10: ["vermelho", "CT3911", 26.5, 14, 6.5, 7, 12.6], 16: ["azul", "CT3912", 31, 14, 8.5, 8.8, 16.6]
};
var d = [["MHG1/3", 1, 3, 3.6], ["MHG2/5", 2, 5, 3.6], ["MHG3/7", 3, 7, 3.6], ["MHG4/9", 4, 9, 5], ["MHG8/16", 8, 16, 6]], e = 0.9;
var f = ["preta", "marrom", "vermelha", "laranja", "amarela", "verde", "azul", "violeta", "cinza", "branca"], g = { amarela: 1, branca: 1, laranja: 1, cinza: 1 };
function h(m) { var n = b[+m]; return n ? { secao: +m, cor: n[0], material: "terminal " + n[0], codigo: n[1], L: n[2], tubo: n[3], d: n[4], D: n[5], luva: n[2] - n[3] } : null; }
function i(m) { var n = c[+m]; return n ? { secao: +m, cor: n[0], material: "terminal " + n[0], codigo: n[1], L: n[2], tubo: n[3], d: n[4], a: n[5], b: n[6], luva: n[2] - n[3] } : null; }
function j(m) { var n, o = null; for (n = 0; n < d.length && !o; n++) if (m >= d[n][1] && m <= d[n][2]) o = d[n]; return o ? { codigo: o[0], min: o[1], max: o[2], l: o[3], D: m + 2 * e } : null; }
function k(m, n) { var o = n && /^\d$/.test(m) ? f[+m] : "amarela"; return { material: "anilha " + o, letra: g[o] ? "borracha preta" : "isolação branca" }; }
var l = { VERSAO: 1, SIMPLES: b, DUPLO: c, MHG: d, COR_NUM: f, tubular: h, duplo: i, anilha: j, corDe: k };
a.EleTerminais = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
