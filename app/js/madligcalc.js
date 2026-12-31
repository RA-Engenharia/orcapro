/*RA:0302f66b86d23e710d9ce0e3430e28a9:5f32fa6c888e0977de4843d16e1f19fd*/
(function (a) {
"use strict";
var b = {};
var c = { coefFh0: 0.081, gamaLig: 1.40, gamaM2: 1.25,
fonte: "EN 1995-1-1:2004+A2:2014 8.2–8.5 (modelo adotado pela NBR 7190-1:2022 — conferir); γlig 1,40" };
b.PAR = c;
b.AS = { 8: 36.6, 10: 58.0, 12: 84.3, 16: 157.0, 20: 245.0, 24: 353.0 };
b.fh0 = function (f, g) { return c.coefFh0 * (1 - 0.01 * f) * g; };
b.k90 = function (f, g) { return (g ? 0.90 : 1.35) + 0.015 * f; };
b.fhAlfa = function (f, g, h, i) {
var j = h * Math.PI / 180, k = Math.sin(j), l = Math.cos(j);
return b.fh0(f, g) / (b.k90(f, i !== false) * k * k + l * l);
};
b.myRk = function (f, g) { return 0.3 * g * Math.pow(f, 2.6); };
b.nef = function (f, g, h) { return Math.min(f, Math.pow(f, 0.9) * Math.pow(g / (13 * h), 0.25)); };
function d(f) {
var g = null;
Object.keys(f).forEach(function (h) { if (g == null || f[h] < f[g]) g = h; });
return { Rk: f[g], modo: g, modos: f };
}
b.corteSimples = function (f, g, h, i, j, k, l) {
var m = g / f, n = i / h, o = (l || 0) / 4;
return d({
a: f * h * j,
b: g * i * j,
c: f * h * j / (1 + m) * (Math.sqrt(m + 2 * m * m * (1 + n + n * n) + m * m * m * n * n) - m * (1 + n)) + o,
d: 1.05 * f * h * j / (2 + m) * (Math.sqrt(2 * m * (1 + m) + 4 * m * (2 + m) * k / (f * j * h * h)) - m) + o,
e: 1.05 * f * i * j / (1 + 2 * m) * (Math.sqrt(2 * m * m * (1 + m) + 4 * m * (1 + 2 * m) * k / (f * j * i * i)) - m) + o,
f: 1.15 * Math.sqrt(2 * m / (1 + m)) * Math.sqrt(2 * k * f * j) + o
});
};
b.corteDuplo = function (f, g, h, i, j, k, l) {
var m = g / f, n = (l || 0) / 4;
return d({
g: f * h * j,
h: 0.5 * g * i * j,
j: 1.05 * f * h * j / (2 + m) * (Math.sqrt(2 * m * (1 + m) + 4 * m * (2 + m) * k / (f * j * h * h)) - m) + n,
k: 1.15 * Math.sqrt(2 * m / (1 + m)) * Math.sqrt(2 * k * f * j) + n
});
};
b.acoMadeiraSimples = function (f, g, h, i, j, k) {
var l = (k || 0) / 4;
var m = d({ a: 0.4 * f * g * h, b: 1.15 * Math.sqrt(2 * i * f * h) + l });
var n = d({
c: f * g * h,
d: f * g * h * (Math.sqrt(2 + 4 * i / (f * h * g * g)) - 1) + l,
e: 2.3 * Math.sqrt(i * f * h) + l
});
if (j <= 0.5 * h) return { Rk: m.Rk, modo: m.modo, chapa: "fina", modos: m.modos };
if (j >= h) return { Rk: n.Rk, modo: n.modo, chapa: "grossa", modos: n.modos };
var o = (j - 0.5 * h) / (0.5 * h);
return { Rk: m.Rk + o * (n.Rk - m.Rk), modo: m.modo + "/" + n.modo, chapa: "intermediária", modos: { fina: m.Rk, grossa: n.Rk } };
};
b.acoCentralDuplo = function (f, g, h, i, j) {
var k = (j || 0) / 4;
return d({
f: f * g * h,
g: f * g * h * (Math.sqrt(2 + 4 * i / (f * h * g * g)) - 1) + k,
h: 2.3 * Math.sqrt(i * f * h) + k
});
};
b.fhPrego = function (f, g) { return 0.082 * g * Math.pow(f, -0.3); };
b.parafusoAxial = function (f) {
var g = Math.pow(f.rhoK / f.rhoA, 0.8), h = (f.alfa == null ? 90 : f.alfa) * Math.PI / 180;
var i = 1.2 * Math.cos(h) * Math.cos(h) + Math.sin(h) * Math.sin(h);
var j = f.fax * f.d * f.lef * g / i, k = f.fhead != null && f.dk != null ? f.fhead * f.dk * f.dk * g : Infinity;
return { arrancamento: j, cabeca: k, Rk: Math.min(j, k, f.ftens != null ? f.ftens * 1000 : Infinity) };
};
function e(f, g, h) {
var i = {};
Object.keys(g.modos).forEach(function (j) { i[j] = h.indexOf(j) >= 0 ? f.modos[j] : Math.min(g.modos[j], 2 * f.modos[j]); });
return d(i);
}
b.parafusoLateralMM = function (f) {
var g = b.fhPrego(f.d, f.rhoK), h = f.Fax || 0;
var i = b.corteSimples(g, g, f.t1, f.t2, f.d, f.My, 0), j = b.corteSimples(g, g, f.t1, f.t2, f.d, f.My, h);
return e(i, j, ["a", "b"]);
};
b.parafusoLateralAM = function (f) {
var g = b.fhPrego(f.d, f.rhoK), h = f.Fax || 0, i = h / 4;
if (f.chapa === "fina") {
var j = 0.4 * g * f.t1 * f.d, k = 1.15 * Math.sqrt(2 * f.My * g * f.d);
return d({ a: j, b: Math.min(k + i, 2 * k) });
}
var l = g * f.t1 * f.d, m = l * (Math.sqrt(2 + 4 * f.My / (g * f.d * f.t1 * f.t1)) - 1), n = 2.3 * Math.sqrt(f.My * g * f.d);
return d({ c: l, d: Math.min(m + i, 2 * m), e: Math.min(n + i, 2 * n) });
};
b.parafusoETA = function (f) {
var g = f.rhoA || 350;
if (f.uso === "madeira-madeira") {
var h = f.Lw - f.tfix, i = Math.min(f.Lg, h);
var j = b.parafusoAxial({ fax: f.fax, d: f.d, lef: i, rhoK: f.rhoK, rhoA: g, fhead: f.fhead, dk: f.dk });
var k = b.parafusoLateralMM({ d: f.d, t1: f.tfix, t2: h, My: f.My, rhoK: f.rhoK, Fax: Math.min(j.arrancamento, j.cabeca) });
return { Rk: k.Rk, modo: k.modo, Rax: j.arrancamento, Rhead: j.cabeca, lef: i };
}
var l = f.uso === "chapa-fina", m = f.Lw - (l ? 0.5 : 1.0) * f.d, n = Math.min(f.Lg, m);
var o = b.parafusoAxial({ fax: f.fax, d: f.d, lef: n, rhoK: f.rhoK, rhoA: g });
var p = b.parafusoLateralAM({ d: f.d, t1: m, My: f.My, rhoK: f.rhoK, Fax: o.arrancamento, chapa: l ? "fina" : "grossa" });
return { Rk: p.Rk, modo: p.modo, Rax: o.arrancamento, lef: n };
};
b.rd = function (f, g) { return g * f / c.gamaLig; };
b.acoPino = function (f, g) {
var h = b.AS[f];
if (!h) throw new Error("madligcalc: área resistente desconhecida para d = " + f);
return { FvRd: 0.6 * g * h / c.gamaM2 / 1000, FtRd: 0.9 * g * h / c.gamaM2 / 1000, As: h };
};
b.barraColadaRaxK = function (f, g) {
if (g > 250) throw new Error("madligcalc: f1,k = 4,0 N/mm² só vale para ℓad ≤ 250 mm");
return Math.PI * f * g * 4.0;
};
if (typeof module !== "undefined" && module.exports) module.exports = b;
else a.MadLigCalc = b;
})(typeof window !== "undefined" ? window : this);
