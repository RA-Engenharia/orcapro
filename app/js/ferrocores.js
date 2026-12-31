/*RA:c78b615783c3c092ecc884bd0332add3:b1e76a34835badf53b7e7b34cfa956eb*/
(function (a) {
"use strict";
var b = [[4.2, "#7b8794"], [5, "#8e44ad"], [6.3, "#12805c"], [8, "#e07b00"], [10, "#1565c0"], [12.5, "#c62828"], [16, "#00a5b5"], [20, "#d6249f"], [22, "#a08a00"], [25, "#6d4326"], [32, "#1f2937"], [40, "#5b6b2f"]];
function c(l) { var m = Number(l), n = null, o = 1e9; if (!(m > 0)) return null; b.forEach(function (p) { var q = Math.abs(p[0] - m); if (q < o) { o = q; n = p; } }); return n; }
function d(l) { var m = c(l); return m ? m[1] : "#111111"; }
function e(l) { return parseInt(d(l).slice(1), 16); }
function f(l) { return String(Math.round(Number(l) * 10) / 10).replace(".", ","); }
function g(l) { return "Ø " + f(l); }
function h(l) { var m = {}, n = []; (l || []).forEach(function (o) { o = Number(o); if (o > 0 && !m[o]) { m[o] = 1; n.push(o); } }); return n.sort(function (o, p) { return o - p; }); }
function i(l) { return Number(l) <= 5.01 ? "CA-60" : "CA-50"; }
function j(l) { l = l || {}; return h(Object.keys(l)).map(function (m) { return { phi: m, cor: d(m), nome: g(m), kg: Number(l[m]) || 0, aco: i(m) }; }); }
var k = { TAB: b, cor: d, num: e, nome: g, ordenar: h, aco: i, linhas: j };
a.FerroCores = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
