/*RA:0f9656b921a9ab0b67962e6312421a6f:d4ad61815cc078c7d0272e48192bcf31*/
(function (a) {
"use strict";
var b = { af: "#0080FF", descarga: "#FF8040", extravasor: "#000080", bombeamento: "#0080C0", abastecimento: "#00FFFF", aq: "#FF0000", es: "#008000",
ve: "#808080", ap: "#8080C0", reuso: "#00FF00", irrigacao: "#800040", gordura: "#808120", gas: "#E9E050", dreno: "#AD9059" };
var c = { "Água fria - Distribuição": "af", "Água fria - Válv. de descarga": "descarga", "Água fria - Extravasor": "extravasor", "Água fria - Bombeamento": "bombeamento",
"Água fria - Abastecimento": "abastecimento", "Água quente - Distribuição": "aq", "Esgoto": "es", "Esgoto - Gordura": "gordura", "Ventilação": "ve", "Pluvial": "ap",
"Reuso": "reuso", "Irrigação": "irrigacao" };
var d = { agua_fria: "af", agua_quente: "aq", esgoto: "es", ventilacao: "ve", pluvial: "ap", gas: "gas", dreno: "dreno" };
var e = [[/caixa-?d-?agua|reserv|cisterna/, /:entrada$/, "Água fria - Abastecimento"], [/caixa-?d-?agua|reserv|cisterna/, /:(extravasor|limpeza)$/, "Água fria - Extravasor"], [/caixa-?gordura/, /:entrada$/, "Esgoto - Gordura"]];
function f(l) { return Array.isArray(l) ? l : []; }
function g(l) { return l == null ? "" : String(l); }
function h(l) { var m = c[l]; return m ? b[m] : null; }
function i(l, m) {
l = l || {};
var n = {}, o = {}, p = {}, q = {}, r = {}, s = {}, t = 200;
function u(x) { while (n[x] !== x) { n[x] = n[n[x]]; x = n[x]; } return x; }
function v(x, y) { if (n[x] != null && n[y] != null && o[x] === o[y]) n[u(x)] = u(y); }
f(l.trechos).forEach(function (x) { n[x.id] = x.id; o[x.id] = x.sistema; });
f(l.trechos).forEach(function (x) { [x.p1, x.p2].forEach(function (y) { var z = Math.round(y.x * t) + "|" + Math.round(y.y * t) + "|" + Math.round(y.z * t); if (q[z] != null) v(x.id, q[z]); else q[z] = x.id; }); });
f(l.conexoes).forEach(function (x) { f(x.ramos).forEach(function (y) { v(y, f(x.ramos)[0]); }); });
f(m && m.familias).forEach(function (x) { p[x.id] = g(x.famId); });
var w = {}; f(l.ligacoes).forEach(function (x) { if (x && x.tipo === "acessorio") { if (w[x.famInst] != null) v(x.trecho, w[x.famInst]); else w[x.famInst] = x.trecho; } });
f(l.ligacoes).forEach(function (x) {
if (!x || x.tipo !== "aparelho" || n[x.trecho] == null) return;
var y = p[x.famInst] || "", z = u(x.trecho), A = null;
e.forEach(function (B) { if (!A && B[0].test(y) && B[1].test(g(x.alvo))) A = B[2]; });
if (!A && /:saida\d*$/.test(g(x.alvo)) && !/hidrometro/.test(y)) A = "-";
if (A) (r[z] = r[z] || {})[A] = 1;
});
Object.keys(n).forEach(function (x) { var y = Object.keys(r[u(x)] || {}); if (y.length === 1 && y[0] !== "-") s[x] = h(y[0]); });
return s;
}
function j(l) { Object.keys(d).forEach(function (m) { if (l && l[m]) l[m].cor = b[d[m]]; }); return l; }
var k = { TABELA: b, FUNCOES: c, SISTEMA: d, cor: h, mapa: i, aplicar: j, doSistema: function (l) { return d[l] ? b[d[l]] : null; } };
a.HidCores = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
