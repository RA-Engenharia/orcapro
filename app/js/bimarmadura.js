/*RA:acaa8da11a85a2dd652178ce21eb24f2:27b61e7102fc4d04d12101d000e68e42*/
(function (a) {
"use strict";
function b(v) { return Array.isArray(v) ? v : []; }
function c(v, w) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : w; }
function d(v) { return Math.round(v); }
var e = { L: "Inferior", S: "Superior", P: "Pele", E: "Estribo", A: "Espera" };
var f = 60000;
function g(v, w, x, y) {
return [String(v), w, b(x).map(function (z) { return z.map(d).join(","); }).join(" "), b(y).filter(function (z) { return z && z[0] > 1; }).map(function (z) { return [Math.round(z[0])].concat(z.slice(1).map(function (A) { return Math.round(A * 10) / 10; })).join(","); }).join(" ")].join(";");
}
function h(v) { return b(v).filter(Boolean).join("|"); }
function i(v, w, x, y, z, A, B, C) {
var D = c(A, 0) - x / 2, E = D + x, F = z + y, G = c(C, Math.max(50, 5 * v)) * 0.7071;
return g(v, "E", [[w, F - G, D + G], [w, F, D], [w, z, D], [w, z, E], [w, F, E], [w, F, D], [w + v, F - G, D + G]], B);
}
function j(v) {
var w = []; if (!v) return w;
String(v).split("|").forEach(function (x) {
var y = x.split(";"), z = c(y[0], NaN); if (y.length < 3 || !(z > 0) || !e[y[1]]) return;
var A = y[2].split(" ").filter(Boolean).map(function (C) { return C.split(",").map(Number); }), B = (y[3] || "").split(" ").filter(Boolean).map(function (C) { return C.split(",").map(Number); });
if (A.length < 2 || A.some(function (C) { return C.length !== 3 || C.some(function (D) { return !isFinite(D); }); }) || B.some(function (C) { return C.length !== 4 || !(C[0] >= 1 && C[0] <= 5000) || C.some(function (D) { return !isFinite(D); }); })) return;
w.push({ phi: z, tipo: y[1], pts: A, reps: B, n: B.reduce(function (C, D) { return C * D[0]; }, 1) });
});
return w;
}
function k(v) {
var w = [[0, 0, 0]];
v.reps.forEach(function (x) { var y = []; w.forEach(function (z) { for (var A = 0; A < x[0]; A++) y.push([z[0] + A * x[1], z[1] + A * x[2], z[2] + A * x[3]]); }); w = y; });
return w;
}
function l(v) { var w = 0; for (var x = 1; x < v.pts.length; x++) { var y = v.pts[x - 1], z = v.pts[x]; w += Math.sqrt(Math.pow(z[0] - y[0], 2) + Math.pow(z[1] - y[1], 2) + Math.pow(z[2] - y[2], 2)); } return w / 1000; }
function m(v) { var w = 0, x = 0, y = {}; j(v).forEach(function (z) { var A = l(z) * z.n, B = A * 0.006165 * z.phi * z.phi; w += z.n; x += B; y[z.phi] = (y[z.phi] || 0) + B; }); return { barras: w, kg: x, por: y }; }
function n(v) {
if (!v) return "";
function w(B) { return String(Math.round(c(B, 0) * 1000)); }
if (v.tipo === "fundacao") {
if (v.tipoFundacao === "radier") { var x = b(v.contorno), y = 0; x.forEach(function (B, C) { var D = x[(C + 1) % x.length]; y += Number(B.x) * Number(D.z) - Number(D.x) * Number(B.z); }); return "R" + x.length + "x" + Math.round(Math.abs(y) * 50) + "x" + w(v.altura); }
if (v.tipoFundacao === "baldrame" || v.tipoFundacao === "corrida") return w(Math.sqrt(Math.pow(c(v.x1, 0) - c(v.x, 0), 2) + Math.pow(c(v.z1, 0) - c(v.z, 0), 2))) + "x" + w(v.largura) + "x" + w(v.altura);
return w(v.comprimento) + "x" + w(v.largura) + "x" + w(v.altura);
}
var z = v.perfil && v.perfil.h ? v.perfil.h : v.altura, A = v.perfil && v.perfil.b ? v.perfil.b : v.espessura;
return w(v.comprimento) + "x" + w(A) + "x" + w(z) + (v.tipo === "pilar" ? "x" + w(v.altura) : "");
}
function o(v) { return !!(v && v.armadura && v.armadura.arm && v.armadura.de === n(v)); }
function p(v, w, x) { return { op: "armadura", id: v, arm: w || null, de: w ? String(x || "") : null }; }
function q(v) {
if (!v || v.op !== "armadura") return undefined;
if (!((typeof v.id === "string" && v.id) || typeof v.id === "number")) return false;
if (v.arm === null) return true;
return typeof v.arm === "string" && v.arm.length <= f && /^[0-9.,;| \-LSEPA]+$/.test(v.arm) && j(v.arm).length === v.arm.split("|").length && typeof v.de === "string" && v.de.length < 80;
}
function r(v, w) {
if (q(v) !== true || !w) return false;
var x = (w.fundacoes && w.fundacoes[v.id]) || (w.caixas && w.caixas[v.id]); if (!x) return false;
if (v.arm === null) delete x.armadura; else x.armadura = { arm: v.arm, de: v.de };
return true;
}
function s(v) { if (!v || typeof v.estender !== "function") return false; v.estender({ nome: "armadura", aplicar: r, valida: q }); return true; }
var t = { TIPOS: e, item: g, juntar: h, estribo: i, ler: j, copias: k, comprimento: l, resumo: m, medidas: n, vale: o, op: p, validaOp: q, aplicarOp: r, registrar: s };
a.BimArmadura = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
var u = a.BimEdit || null; if (!u && typeof require === "function") { try { u = require("./bimedit.js"); } catch (v) {} }
if (u) s(u);
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
