/*RA:5fd0cf1bca091baa87e85b21123e9cfa:3b60851aa8acb7cb00d408210dcfd1e0*/
(function (a) {
"use strict";
var b = Math.PI / 180;
function c(i) { var j = +i; return i !== null && i !== "" && i !== undefined && isFinite(j) ? j : null; }
function d(i, j) {
i = i || {}; j = j || {};
var k = c(i.L), l = c(j.R), m = c(i.peU) || 0, n = c(i.peW) || 0;
var o = { ok: false, avisos: [] };
if (!(k > 0) || l == null) { o.avisos.push("Sem comprimento de lança ou raio."); return o; }
var p = (l - m) / k;
if (p > 1 + 1e-12) { o.avisos.push("Raio de " + g(l) + " m maior que o alcance da lança de " + g(k) + " m."); return o; }
if (p < -1) p = -1;
var q = Math.acos(Math.min(1, p));
o.alfa = q; o.alfaGraus = q / b;
o.pe = { r: m, w: n };
o.ponta = { r: m + k * Math.cos(q), w: n + k * Math.sin(q) };
var r = c(i.dPonta) || 0, s = c(i.dMin) || r;
var t = c(j.H);
if (t != null) {
o.gancho = { r: o.ponta.r, w: t };
if (o.ponta.w - t < s - 1e-9) o.avisos.push("Gancho a " + g(t) + " m: acima do limite da ponta (" + g(o.ponta.w - s) + " m) — lança maior ou raio menor.");
} else o.gancho = { r: o.ponta.r, w: o.ponta.w - r };
o.cabo = o.ponta.w - o.gancho.w;
var u = c(i.alfaMax);
if (u != null && o.alfaGraus > u + 1e-9) o.avisos.push("Ângulo da lança de " + g(o.alfaGraus, 1) + "° acima do máximo de " + g(u, 1) + "°: raio pequeno demais para esta lança.");
var v = Math.max(1, Math.round(c(i.secoes) || 1)), w = Math.min(c(i.Lmin) || k, k), x = Math.max(0, k - w);
o.secoes = [];
for (var y = 0; y < v; y++) {
var z = v > 1 ? x * y / (v - 1) : x;
o.secoes.push({ i: y, de: z + 0.3 * y, ate: z + w - 0.3 * (v - 1 - y) });
}
o.ok = true;
return o;
}
function e(i, j) {
i = i || {};
var k = { ok: false, avisos: [] };
var l = i.C || { r: 0, w: 0 }, m = c(i.L1), n = c(i.L2), o = c(i.extMin) || 0, p = c(i.extMax);
if (!(m > 0) || !(n > 0) || !j) { k.avisos.push("Sem comprimento dos braços."); return k; }
if (p == null) p = o;
var q = j.r - l.r, r = j.w - l.w, s = Math.sqrt(q * q + r * r);
var t = Math.max(o, s - m - n);
if (t > p + 1e-9) { k.avisos.push("Ponta a " + g(s) + " m da coluna: além do alcance articulado (" + g(m + n + p) + " m)."); return k; }
var u = n + t;
if (s < Math.abs(m - u) - 1e-9) { k.avisos.push("Ponta perto demais da coluna para os braços dobrarem até lá."); return k; }
var v = (m * m + s * s - u * u) / (2 * m * s); v = Math.max(-1, Math.min(1, v));
var w = Math.acos(v), x = Math.atan2(r, q);
function y(E) {
var F = x + E * w, G = { r: l.r + m * Math.cos(F), w: l.w + m * Math.sin(F) };
var H = Math.atan2(j.w - G.w, j.r - G.r);
var I = (H - F) / b; while (I > 180) I -= 360; while (I < -180) I += 360;
return { a1: F, a1Graus: F / b, a2: H, a2Graus: H / b, relGraus: I, cotovelo: G, ponta: { r: j.r, w: j.w } };
}
function z(E) {
var F = i.lim1, G = i.lim2;
if (F && (E.a1Graus < F[0] - 1e-9 || E.a1Graus > F[1] + 1e-9)) return false;
if (G && (E.relGraus < G[0] - 1e-9 || E.relGraus > G[1] + 1e-9)) return false;
return true;
}
var A = y(1), B = A, C = "cima";
if (!z(A)) {
var D = y(-1);
if (z(D)) { B = D; C = "baixo"; k.avisos.push("Cotovelo para baixo: para cima passaria do limite dos cilindros."); }
else { k.avisos.push("Posição fora do alcance articulado (limite de ângulo dos cilindros)."); return k; }
}
k.ok = true; k.modo = C; k.ext = t; k.l2 = u; k.d = s;
k.coluna = l; k.cotovelo = B.cotovelo; k.ponta = B.ponta;
k.a1Graus = B.a1Graus; k.a2Graus = B.a2Graus; k.relGraus = B.relGraus;
return k;
}
function f(i, j, k) {
var l = Math.cos(j || 0), m = Math.sin(j || 0), n = c(k) || 0;
return { u: n + i.r * l, v: i.r * m, w: i.w };
}
function g(i, j) { return (Math.round(i * Math.pow(10, j == null ? 2 : j)) / Math.pow(10, j == null ? 2 : j)).toString().replace(".", ","); }
var h = { telescopica: d, munck: e, noEquipamento: f };
a.IcarCinematica = h;
if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
