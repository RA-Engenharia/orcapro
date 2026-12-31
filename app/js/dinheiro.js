/*RA:12768281d2bdbcceb5fe2dee254c6942:8b9cffdf740a56670f21feb4402bb1fa*/
(function (a) {
"use strict";
var b = 9007199254740991;
function c(o) { return typeof o === "number" && isFinite(o); }
function d(o) {
var p = o.indexOf(",") > -1, q = (o.match(/\./g) || []).length, r;
if (p && q) return o.lastIndexOf(",") > o.lastIndexOf(".") ? o.replace(/\./g, "").replace(",", ".") : o.replace(/,/g, "");
if (p) return (o.match(/,/g) || []).length > 1 ? o.replace(/,/g, "") : o.replace(",", ".");
if (q > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(o)) return o.replace(/\./g, "");
r = o.lastIndexOf("."); return o.slice(0, r).replace(/\./g, "") + "." + o.slice(r + 1);
}
if (q === 1 && /^-?\d{1,3}\.\d{3}$/.test(o) && !/^-?0\./.test(o)) return o.replace(/\./g, "");
return o;
}
function e(o) {
if (o == null || o === "") return 0;
var p;
if (c(o)) p = o;
else if (a.Util && a.Util.num) p = a.Util.num(o);
else p = Number(d(String(o).replace(/\s/g, "")));
if (!isFinite(p)) return 0;
var q = p < 0, r = Math.abs(p);
if (r > b / 100) return q ? -b : b;
var s = String(r);
if (s.indexOf("e") > -1 || s.indexOf("E") > -1) s = r.toFixed(20);
var t = s.indexOf(".");
var u = t < 0 ? s : s.slice(0, t);
var v = t < 0 ? "" : s.slice(t + 1);
var w = (v + "000").slice(0, 3);
var x = Number(u) * 100 + Number(w.slice(0, 2));
if (Number(w.charAt(2)) >= 5) x += 1;
return q ? -x : x;
}
function f(o) {
var p = c(o) ? Math.round(o) : 0;
return p / 100;
}
function g(o, p, q) {
var r = c(o) ? Math.round(o) : 0;
var s = Math.max(1, Math.round(Number(p) || 1));
var t = r < 0, u = Math.abs(r);
var v = Math.floor(u / s), w = u - v * s;
var x = [], y;
for (y = 0; y < s; y++) x.push(v);
if (w > 0) {
if (q === "primeira") x[0] += w;
else if (q === "espalhar") { for (y = 0; y < w; y++) x[y] += 1; }
else x[s - 1] += w;
}
if (t) for (y = 0; y < s; y++) x[y] = -x[y];
return x;
}
function h(o, p) {
var q = c(o) ? Math.round(o) : 0;
var r = (p || []).map(function (A) { var B = Number(A); return isFinite(B) && B > 0 ? B : 0; });
var s = r.reduce(function (A, B) { return A + B; }, 0);
if (!r.length) return [];
if (!(s > 0)) return r.map(function () { return 0; });
var t = q < 0, u = Math.abs(q);
var v = r.map(function (A) { return Math.floor(u * A / s); });
var w = v.reduce(function (A, B) { return A + B; }, 0);
var x = u - w;
var y = r.map(function (A, B) { return { p: A, i: B }; })
.sort(function (A, B) { return B.p !== A.p ? B.p - A.p : A.i - B.i; });
for (var z = 0; z < x; z++) v[y[z % y.length].i] += 1;
if (t) v = v.map(function (A) { return -A; });
return v;
}
function i(o, p) {
var q = c(o) ? Math.round(o) : 0;
var r = Number(p); if (!isFinite(r)) return 0;
var s = q * r / 100;
return (s < 0 ? -1 : 1) * Math.round(Math.abs(s));
}
function j(o, p) {
var q = i(o, p);
var r = c(o) ? Math.round(o) : 0;
return { base: r, retido: q, liquido: r - q };
}
function k(o, p, q, r) {
var s = c(o) ? Math.round(o) : 0;
var t = Math.floor(Number(p) || 0);
if (s <= 0 || t <= 0) return { principal: s, multa: 0, juros: 0, total: s, dias: Math.max(0, t) };
var u = i(s, Number(q) || 0);
var v = Number(r) || 0;
var w = v ? Math.round(s * (v / 100) * (t / 30)) : 0;
return { principal: s, multa: u, juros: w, total: s + u + w, dias: t };
}
function l(o) {
return (o || []).reduce(function (p, q) {
return p + (c(q) ? Math.round(q) : 0);
}, 0);
}
function m(o) {
var p = f(o);
if (a.Util && a.Util.fmtMoeda) return a.Util.fmtMoeda(p);
return "R$ " + p.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
var n = {
TETO: b,
paraCentavos: e, c: e,
paraReais: f, r: f,
dividir: g,
ratear: h,
percentual: i,
comRetencao: j,
mora: k,
somar: l,
fmt: m
};
a.Dinheiro = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
