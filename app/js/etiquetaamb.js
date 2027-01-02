/*RA:9a92d2d18e05692da511e388b235e505:2cd218088d407e1f2754fc7d0db10715*/
(function (a) {
"use strict";
function b(m) { return m == null ? "" : String(m); }
function c(m, n) { var o = typeof m === "number" ? m : parseFloat(b(m).replace(",", ".")); return isFinite(o) ? o : n; }
var d = {}; [["IÍÌ.,:;|!ilíj ", 0.28], ["-()²\"", 0.34], ["rtf", 0.32], ["MWm%", 0.86], ["OQGÓÔÕÒ", 0.78], ["CDHNRUÇÚÙ", 0.722], ["AÁÂÃÀKVXYBEPSÉÊ", 0.667], ["FTLZJ", 0.59], ["cksvxyzç", 0.5]].forEach(function (m) { m[0].split("").forEach(function (n) { d[n] = m[1]; }); });
function e(m, n, o) { var p = 0, q; m = b(m); for (q = 0; q < m.length; q++) p += d[m.charAt(q)] || 0.556; return p * n * (o ? 1.06 : 1); }
function f(m) { var n = c(m, NaN); return isFinite(n) && n > 0 ? (n / 100).toFixed(2).replace(".", ",") : ""; }
function g(m) {
var n = c(b(m.area).replace(/\.(?=\d{3}(\D|$))/g, ""), NaN), o = isFinite(n) ? { tx: n.toFixed(2).replace(".", ",") + " m²" } : null, p = f(m.h), q = p ? { tx: "PD " + p } : null;
function r(x, y) { return b(x) ? { tx: b(x), ico: y } : m.falta ? { tx: b(m.falta), ico: y, falta: true } : null; }
var s = r(m.piso, "piso"), t = r(m.teto, "teto"), u = b(m.nivel) ? { tx: b(m.nivel), ico: "nivel" } : null, v = {}, w = [];
[["larga", [[o, q], [s, t, u]]], ["media", [[o], [q, u], [s, t]]], ["pe", [[o], [q], [s, t], [u]]], ["baixa", [[o, u], [s, t]]], ["curta", [[o], [s, t]]], ["minima", [[o]]]].forEach(function (x) {
var y = x[1].map(function (A) { return A.filter(Boolean); }).filter(function (A) { return A.length; }), z = y.map(function (A) { return A.map(function (B) { return B.tx + (B.ico || ""); }).join("|"); }).join("/");
if (v[z]) return; v[z] = 1; w.push({ id: x[0], linhas: y });
});
return w;
}
function h(m) {
var n = -1; m.replace(/ /g, function (o, p) { if (n < 0 || Math.abs(p - m.length / 2) < Math.abs(n - m.length / 2)) n = p; return o; });
return n > 0 ? [m.slice(0, n), m.slice(n + 1)] : null;
}
function i(m, n, o, p, q, r) {
var s = r || e, t = [], u = 0, v = 0, w = p * 0.75, x = p * 0.56, y = p * 0.24, z = 0, A;
m.forEach(function (C) { u = Math.max(u, s(C, o, true)); });
A = n.map(function (C) { var D = 0; C.forEach(function (E, F) { D += (F ? w : 0) + (E.ico ? x + y : 0) + s(E.tx, p); }); v = Math.max(v, D); return D; });
m.forEach(function (C, D) { z += D ? o * 1.08 : o * 0.74; t.push({ t: "texto", x: 0, y: z, h: o, tx: C, nome: true }); });
var B = Math.max(u, v); z += o * 0.42; if (/^minima/.test(q)) z -= o * 0.36; else if (n.length) t.push({ t: "linha", x1: -B / 2, y1: z, x2: B / 2, y2: z });
n.forEach(function (C, D) {
z += D ? p * 1.36 : p * 1.16; var E = -A[D] / 2, F = z - p * 0.36, G = x;
C.forEach(function (H, I) {
if (I) E += w;
if (H.ico === "nivel") {
var J = G / 2, K = E + J; t.push({ t: "circulo", x: K, y: F, r: J });
[[1, -1], [-1, 1]].forEach(function (Q) { var R = [[K, F]], S; for (S = 0; S <= 6; S++) R.push([K + Q[0] * J * Math.cos(S * Math.PI / 12), F + Q[1] * J * Math.sin(S * Math.PI / 12)]); t.push({ t: "cheio", pts: R }); });
} else if (H.ico) {
var L = E, M = E + G, N = F - G / 2, O = F + G / 2, P = G * 0.3;
[[L, N, M, N], [M, N, M, O], [M, O, L, O], [L, O, L, N]].forEach(function (Q) { t.push({ t: "linha", x1: Q[0], y1: Q[1], x2: Q[2], y2: Q[3] }); });
t.push({ t: "cheio", pts: H.ico === "piso" ? [[L, O - P], [M, O - P], [M, O], [L, O]] : [[L, N], [M, N], [M, N + P], [L, N + P]] });
}
if (H.ico) E += G + y;
t.push({ t: "texto", x: E, y: z, h: p, tx: H.tx, falta: !!H.falta }); E += s(H.tx, p);
});
});
return { id: q, w: B, h: z + p * 0.12, wNome: u, pecas: t, linhasNome: m.length };
}
function j(m, n) {
m = m || {}; var o = b(m.nome).toUpperCase(), p = c(n && n.hN, 2.2), q = c(n && n.hT, 1.8), r = (n && n.larg) || e, s = c(n && n.sala, 0), t = h(o), u = [];
g(m).forEach(function (v) {
var w = i([o], v.linhas, p, q, v.id, r), x = !(s > 0) || w.wNome <= s - 2;
if (x || !t) u.push(w);
if (t && (!x || w.wNome > w.w - 1e-6)) { var y = i(t, v.linhas, p, q, v.id + "2", r); if (!x || y.w < w.w * 0.85) u.push(y); }
});
return u;
}
function k(m, n, o, p, q) {
var r = c(m.nx, 0), s = c(m.ny, 1), t = -s, u = r, v = o * 0.3, w = o * 0.5, x = o * 0.14, y = (p || e)(n, o), z = Math.abs(r) > Math.abs(s), A = 0.25;
var B = [[t * -v + r * A, u * -v + s * A], [t * v + r * A, u * v + s * A], [r * (w + A), s * (w + A)]], C = B.map(function (G) { return G[0]; }), D = B.map(function (G) { return G[1]; }), E;
if (z) { E = { x: r > 0 ? Math.max.apply(null, C) + x : Math.min.apply(null, C) - x, y: o * 0.36, anc: r > 0 ? "start" : "end" }; }
else { var F = s > 0 ? A + 0.3 + o * 0.74 : -(A + 0.5); E = q === -1 ? { x: Math.min.apply(null, C) - x, y: F, anc: "end" } : { x: Math.max.apply(null, C) + x, y: F, anc: "start" }; }
C.push(E.x, E.anc === "start" ? E.x + y : E.x - y); D.push(E.y, E.y - o * 0.74);
return { tri: B, tx: E, caixa: [Math.min.apply(null, C), Math.min.apply(null, D), Math.max.apply(null, C), Math.max.apply(null, D)] };
}
var l = { variantes: j, parede: k, larg: e, metros: f };
a.EtiquetaAmb = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
