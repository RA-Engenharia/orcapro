/*RA:efff72e0d7c6cb4a63f78a3684efc19d:fb0325bb9903dbc71a89b94460d06429*/
(function (a) {
"use strict";
function b(m, n) { return m[0] * n[0] + m[1] * n[1] + m[2] * n[2]; }
function c(m, n) { return [m[1] * n[2] - m[2] * n[1], m[2] * n[0] - m[0] * n[2], m[0] * n[1] - m[1] * n[0]]; }
function d(m) { var n = Math.sqrt(b(m, m)); return n > 1e-12 ? [m[0] / n, m[1] / n, m[2] / n] : [0, 0, 0]; }
function e(m, n, o, p, q, r, s, t, u, v, w) {
n = d(n); var x = d([o[0] - n[0] * b(o, n), o[1] - n[1] * b(o, n), o[2] - n[2] * b(o, n)]);
if (Math.abs(b(x, x) - 1) > 1e-6) { var y = Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]; x = d(c(y, n)); }
var z = c(n, x), A = [], B = [], C = [], D = [];
t = Math.max(2, t | 0); u = Math.max(1, u | 0);
for (var E = 0; E <= u; E++) {
var F = q + (r - q) * E / u, G = v ? v(F) : p;
for (var H = 0; H <= t; H++) {
var I = -s / 2 + s * H / t, J = Math.cos(I), K = Math.sin(I), L = [x[0] * J + z[0] * K, x[1] * J + z[1] * K, x[2] * J + z[2] * K];
A.push(m[0] + n[0] * F + L[0] * G, m[1] + n[1] * F + L[1] * G, m[2] + n[2] * F + L[2] * G);
B.push(L[0], L[1], L[2]);
if (w) C.push(H / t, E / u); else C.push(E / u, 1 - H / t);
}
}
for (var M = 0; M < u; M++) for (var N = 0; N < t; N++) {
var O = M * (t + 1) + N, P = O + 1, Q = O + t + 1, R = Q + 1;
D.push(O, P, Q, P, R, Q);
}
return { pos: A, nrm: B, idx: D, uv: C, cascas: [] };
}
var f = { pvc_esgoto: "ESGOTO", pvc_serie_r: "ESGOTO SÉRIE R", pvc_soldavel: "ÁGUA FRIA", ppr: "PPR", cpvc: "SUPER CPVC SDR 11", cobre: "COBRE" };
var g = { pvc_esgoto: "NBR 5688", pvc_serie_r: "NBR 5688", pvc_soldavel: "NBR 5648", ppr: "NBR 15813", cpvc: "NBR 15884", cobre: "NBR 13206" };
function h(m, n, o, p, q) {
var r = p ? "" : (f[n] || "");
if (!p && n === "ppr" && q && q.pn) r += " PN " + q.pn;
if (!p && n === "cobre" && q && q.classe) r += " CLASSE " + q.classe;
var s = /^(ppr|cpvc|cobre)$/.test(n) && q && q.de ? String(q.de).replace(".", ",") + " x " + String(q.e).replace(".", ",") + " mm" : "DN " + o;
if (n === "cpvc" && /tigre/i.test(m)) { r = p ? "" : "AQUATHERM CPVC"; s = "DN " + o; }
return [String(m || "").toUpperCase(), r, s, g[n] || ""].filter(Boolean).join("  ·  ");
}
var i = {};
function j(m, n, o, p) {
if (typeof document === "undefined") return null;
var q = m + "|" + n + "|" + Math.round(o * 10) + (p ? "|i" : "");
if (i[q]) return i[q];
var r = 64, s = Math.max(128, Math.min(2048, Math.round(r * o / 4) * 4)), t = document.createElement("canvas"); t.width = s; t.height = r;
var u = t.getContext("2d"); u.clearRect(0, 0, s, r);
var v = Math.round(r * 0.62); u.font = "700 " + v + "px Arial, Helvetica, sans-serif"; u.textBaseline = "middle"; u.textAlign = "center";
var w = u.measureText(m).width; if (w > s * 0.94) { v = Math.floor(v * s * 0.94 / w); u.font = "700 " + v + "px Arial, Helvetica, sans-serif"; }
var x = k(n || "#E9E9E5"), y = function (z) { return "rgba(" + Math.round(x[0] * z) + "," + Math.round(x[1] * z) + "," + Math.round(x[2] * z) + ",1)"; };
if (p) { u.fillStyle = "rgba(38,40,44,0.92)"; u.fillText(m, s / 2, r / 2); i[q] = t; return t; }
u.fillStyle = "rgba(255,255,255,0.7)"; u.fillText(m, s / 2 - 1.5, r / 2 - 1.5);
u.fillStyle = y(0.42); u.fillText(m, s / 2 + 1.5, r / 2 + 1.5);
u.fillStyle = y(0.66); u.fillText(m, s / 2, r / 2);
i[q] = t; return t;
}
function k(m) { var n = String(m).replace("#", ""); if (n.length === 3) n = n.split("").map(function (o) { return o + o; }).join(""); return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)]; }
var l = { faixa: e, textoMarca: h, canvasMarca: j, LINHA: f, NORMA: g };
a.HidGeoReal = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
