/*RA:a1c275ee772af877404f412e1d1f8613:092e249fad8064d4b4384f74f20bfe5b*/
(function (a) {
"use strict";
function b(f) {
if (typeof f === "number") return isFinite(f) ? f : 0;
if (f == null) return 0;
var g = String(f).trim();
if (!g) return 0;
g = g.replace(/[^0-9.,\-]/g, "");
if (!g) return 0;
var h = g.indexOf(",") > -1, i = g.indexOf(".") > -1;
if (h && i) {
if (g.lastIndexOf(",") > g.lastIndexOf(".")) g = g.replace(/\./g, "").replace(",", ".");
else g = g.replace(/,/g, "");
} else if (h) {
g = (g.match(/,/g) || []).length > 1 ? g.replace(/,/g, "") : g.replace(",", ".");
} else if (i && (g.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(g)) g = g.replace(/\./g, "");
else { var j = g.lastIndexOf("."); g = g.slice(0, j).replace(/\./g, "") + "." + g.slice(j + 1); }
} else if (i && /^-?\d{1,3}(\.\d{3})+$/.test(g) && !/^-?0\./.test(g)) {
g = g.replace(/\./g, "");
}
var k = parseFloat(g);
return isFinite(k) ? k : 0;
}
function c(f) {
if (!(f > 0)) return 1;
var g = Math.pow(10, Math.floor(Math.log(f) / Math.LN10));
var h = f / g;
var i = h <= 1 ? 1 : (h <= 2 ? 2 : (h <= 2.5 ? 2.5 : (h <= 5 ? 5 : 10)));
return i * g;
}
function d(f, g, h) {
var i = Math.max(1, Math.round(b(h) || 4));
var j = b(f), k = b(g);
if (j > k) { var l = j; j = k; k = l; }
if (j > 0) j = 0;
if (k < 0) k = 0;
if (j === 0 && k === 0) return { min: 0, max: 1, passo: 1, marcas: [0, 1] };
var m = (k - j) / i;
var n = c(m);
var o = n, p = Infinity;
[n / 4, n / 2.5, n / 2, n, n * 2].forEach(function (v) {
if (!(v > 0)) return;
var w = Math.floor(j / v) * v, x = Math.ceil(k / v) * v;
var y = Math.round((x - w) / v);
if (y < 2 || y > 12) return;
var z = Math.abs(y - i);
if (z < p) { p = z; o = v; }
});
var q = Math.floor(j / o) * o;
var r = Math.ceil(k / o) * o;
if (r === q) r = q + o;
var s = [], t = q;
for (var u = 0; u <= 200 && t <= r + o * 1e-9; u++) {
s.push(Math.round(t / o) * o);
t += o;
}
return { min: q, max: r, passo: o, marcas: s };
}
var e = { calcular: d, passoBonito: c };
a.Escala = e;
if (typeof module !== "undefined" && module.exports) module.exports = e;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
