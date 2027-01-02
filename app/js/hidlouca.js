/*RA:c7a78b24724f73872552b34fd73e574a:c694a304a3ce51955c470e1cbcb49f1d*/
(function (a) {
"use strict";
var b = Math.PI * 2;
var c = "Louça branca", d = "Metal cromado", e = "Inox", f = "Branco", g = "Preto",
h = "Plástico", i = "PVC", j = "Cinza escuro", k = "Cinza claro", l = "Latão",
m = "Ferro fundido", n = "Azul", o = "Polietileno azul", p = "Preto", q = "PVC marrom";
var r = [
{ N: 32, n: 14, arco: 4, k: 4, kv: 3, R: 32 },
{ N: 20, n: 10, arco: 3, k: 2, kv: 2, R: 20 },
{ N: 12, n: 6, arco: 2, k: 1, kv: 1, R: 12 }
];
function s(jj) { return jj < 0 ? -1 : 1; }
function t(jj, kj, lj) { return jj < kj ? kj : (jj > lj ? lj : jj); }
function u(jj, kj) { return typeof jj === "number" && isFinite(jj) ? jj : kj; }
function v(jj, kj) { return [jj[0] - kj[0], jj[1] - kj[1], jj[2] - kj[2]]; }
function w(jj, kj) { return [jj[0] + kj[0], jj[1] + kj[1], jj[2] + kj[2]]; }
function x(jj, kj) { return [jj[0] * kj, jj[1] * kj, jj[2] * kj]; }
function y(jj, kj) { return jj[0] * kj[0] + jj[1] * kj[1] + jj[2] * kj[2]; }
function z(jj, kj) { return [jj[1] * kj[2] - jj[2] * kj[1], jj[2] * kj[0] - jj[0] * kj[2], jj[0] * kj[1] - jj[1] * kj[0]]; }
function A(jj) { return Math.sqrt(y(jj, jj)); }
function B(jj) { var kj = A(jj); return kj > 1e-12 ? x(jj, 1 / kj) : [0, 0, 0]; }
function C() { return { v: [], f: [] }; }
function D(jj, kj, lj, mj, nj, oj, pj, qj) {
nj = B(nj); oj = B(oj); var rj = B(z(nj, oj)), sj = 0.0003, tj = C(), uj = [];
function vj(Aj, Bj, Cj) { return [mj[0] + oj[0] * Aj + rj[0] * Bj + nj[0] * Cj, mj[1] + oj[1] * Aj + rj[1] * Bj + nj[1] * Cj, mj[2] + oj[2] * Aj + rj[2] * Bj + nj[2] * Cj]; }
var wj = [[-pj / 2, -qj / 2], [pj / 2, -qj / 2], [pj / 2, qj / 2], [-pj / 2, qj / 2]], xj;
for (xj = 0; xj < 4; xj++) { var yj = vj(wj[xj][0], wj[xj][1], 0.0002); tj.v.push(yj[0], yj[1], yj[2]); uj.push(0.002, 0.002); }
for (xj = 0; xj < 4; xj++) { var zj = vj(wj[xj][0], wj[xj][1], 0.0002 + sj); tj.v.push(zj[0], zj[1], zj[2]); uj.push(xj === 1 || xj === 2 ? 1 : 0, xj >= 2 ? 1 : 0); }
tj.f.push(0, 2, 1, 0, 3, 2, 4, 5, 6, 4, 6, 7, 0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7);
tj.uv = uj;
return { id: jj, nome: "Gravação " + kj, material: "gravação " + kj, acessorio: true, marca: { texto: kj, cor: lj || "#1a1a1a", aspecto: pj / qj }, m: tj };
}
function E(jj, kj) { var lj = jj.v.length / 3; for (var mj = 0; mj < kj.length; mj++) jj.v.push(kj[mj][0], kj[mj][1], kj[mj][2]); return lj; }
function F(jj, kj, lj, mj) { for (var nj = 0; nj < mj; nj++) { var oj = (nj + 1) % mj; jj.f.push(kj + nj, lj + nj, lj + oj, kj + nj, lj + oj, kj + oj); } }
function G(jj) { var kj = [0, 0, 0]; jj.forEach(function (lj) { kj[0] += lj[0]; kj[1] += lj[1]; kj[2] += lj[2]; }); return x(kj, 1 / jj.length); }
function H(jj, kj, lj) {
var mj = kj.length, nj = E(jj, kj), oj = G(kj), pj = jj.v.length / 3;
jj.v.push(oj[0], oj[1], oj[2]);
for (var qj = 0; qj < mj; qj++) { var rj = (qj + 1) % mj; if (lj) jj.f.push(pj, nj + qj, nj + rj); else jj.f.push(pj, nj + rj, nj + qj); }
}
function I(jj, kj) {
var lj = jj.v, mj = jj.f, nj = 0;
for (var oj = kj; oj + 2 < mj.length; oj += 3) {
var pj = mj[oj] * 3, qj = mj[oj + 1] * 3, rj = mj[oj + 2] * 3;
nj += lj[pj] * (lj[qj + 1] * lj[rj + 2] - lj[qj + 2] * lj[rj + 1]) - lj[pj + 1] * (lj[qj] * lj[rj + 2] - lj[qj + 2] * lj[rj]) + lj[pj + 2] * (lj[qj] * lj[rj + 1] - lj[qj + 1] * lj[rj]);
}
return nj / 6;
}
function J(jj, kj) {
if (I(jj, kj) >= 0) return;
for (var lj = kj; lj + 2 < jj.f.length; lj += 3) { var mj = jj.f[lj + 1]; jj.f[lj + 1] = jj.f[lj + 2]; jj.f[lj + 2] = mj; }
}
function K(jj) { return jj.p || jj; }
function L(jj, kj, lj) {
lj = lj || {};
var mj = jj.f.length, nj = K(kj[0]).length, oj = null, pj = null, qj;
for (qj = 0; qj < kj.length; qj++) {
var rj = kj[qj], sj = K(rj), tj = E(jj, sj);
if (pj != null) F(jj, pj, tj, nj); else oj = tj;
if (rj.quebra && qj > 0 && qj < kj.length - 1) tj = E(jj, sj);
pj = tj;
}
if (lj.fechado) F(jj, pj, oj, nj);
else {
if (lj.ini !== false) H(jj, K(kj[0]), true);
if (lj.fim !== false) H(jj, K(kj[kj.length - 1]), false);
}
J(jj, mj);
return jj;
}
function M(jj, kj) { var lj = { p: jj }; if (kj) lj.quebra = true; return lj; }
function N(jj, kj, lj) {
var mj = [], nj, oj = kj.azB != null ? kj.azB : kj.azF;
for (nj = 0; nj < lj; nj++) {
var pj = b * nj / lj, qj = Math.cos(pj), rj = Math.sin(pj), sj = rj >= 0;
var tj = sj ? kj.p : (kj.pB || kj.p), uj = 2 / tj, vj = s(rj) * Math.pow(Math.abs(rj), uj);
var wj = kj.ax * s(qj) * Math.pow(Math.abs(qj), uj) * (1 - (kj.af || 0) * (vj + 1) / 2) * (1 - (kj.afB || 0) * (1 - vj) / 2);
mj.push([(kj.cx || 0) + wj, jj, (kj.cz || 0) + (sj ? kj.azF : oj) * vj]);
}
return mj;
}
function O(jj, kj, lj, mj, nj, oj, pj) {
oj = t(oj, 0.0004, Math.min(mj, nj));
var qj = [], rj = [[1, 1], [-1, 1], [-1, -1], [1, -1]], sj, tj;
for (sj = 0; sj < 4; sj++) {
var uj = sj * Math.PI / 2, vj = rj[sj][0] * (mj - oj), wj = rj[sj][1] * (nj - oj);
for (tj = 0; tj <= pj; tj++) { var xj = uj + (Math.PI / 2) * tj / pj; qj.push([kj + vj + oj * Math.cos(xj), jj, lj + wj + oj * Math.sin(xj)]); }
}
return qj;
}
function P(jj, kj) {
return jj.map(function (lj) { return kj === "z" ? [lj[0], lj[2], lj[1]] : [lj[1], lj[2], lj[0]]; });
}
function Q(jj, kj, lj) {
var mj = (kj.x0 + kj.x1) / 2, nj = (kj.z0 + kj.z1) / 2, oj = (kj.x1 - kj.x0) / 2, pj = (kj.z1 - kj.z0) / 2;
var qj = t(kj.r, 0, Math.min(oj, pj, (kj.y1 - kj.y0) / 2) * 0.9), rj = kj.rad != null ? kj.rad : qj * 2, sj = qj > 0 ? lj.kv : 0, tj = [], uj, vj, wj;
for (uj = 0; uj <= sj; uj++) { vj = sj ? (Math.PI / 2) * uj / sj : Math.PI / 2; wj = qj * (1 - Math.sin(vj)); tj.push(O(kj.y0 + qj * (1 - Math.cos(vj)), mj, nj, oj - wj, pj - wj, rj - wj, lj.k)); }
for (uj = sj; uj >= 0; uj--) { vj = sj ? (Math.PI / 2) * uj / sj : Math.PI / 2; wj = qj * (1 - Math.sin(vj)); tj.push(O(kj.y1 - qj * (1 - Math.cos(vj)), mj, nj, oj - wj, pj - wj, rj - wj, lj.k)); }
return L(jj, tj);
}
function R(jj, kj, lj) {
var mj = C(); Q(mj, { x0: kj.x0, x1: kj.x1, y0: kj.z0, y1: kj.z1, z0: kj.y0, z1: kj.y1, r: kj.r, rad: kj.rad }, lj);
var nj = jj.v.length / 3, oj;
for (oj = 0; oj < mj.v.length; oj += 3) jj.v.push(mj.v[oj], mj.v[oj + 2], mj.v[oj + 1]);
var pj = jj.f.length;
for (oj = 0; oj < mj.f.length; oj++) jj.f.push(mj.f[oj] + nj);
J(jj, pj);
return jj;
}
function S(jj) {
var kj = B(jj);
if (Math.abs(kj[1]) > 0.999) return [[1, 0, 0], [0, 0, 1]];
if (Math.abs(kj[0]) > 0.999) return [[0, 1, 0], [0, 0, 1]];
if (Math.abs(kj[2]) > 0.999) return [[1, 0, 0], [0, 1, 0]];
var lj = B(z([0, 1, 0], kj)); return [lj, z(kj, lj)];
}
function T(jj, kj, lj, mj) {
mj = mj || {};
var nj = mj.c || [0, 0, 0], oj = B(mj.eixo || [0, 1, 0]), pj = S(oj), qj = pj[0], rj = pj[1], sj = mj.ex || 1, tj = mj.ez || 1, uj = [];
kj.forEach(function (vj) {
var wj = [], xj;
for (xj = 0; xj < lj; xj++) {
var yj = b * xj / lj, zj = vj[0] * Math.cos(yj) * sj, Aj = vj[0] * Math.sin(yj) * tj;
wj.push([nj[0] + oj[0] * vj[1] + qj[0] * zj + rj[0] * Aj, nj[1] + oj[1] * vj[1] + qj[1] * zj + rj[1] * Aj, nj[2] + oj[2] * vj[1] + qj[2] * zj + rj[2] * Aj]);
}
uj.push(vj[2] ? M(wj, true) : wj);
});
return L(jj, uj, { ini: kj[0][0] > 1e-9, fim: kj[kj.length - 1][0] > 1e-9, fechado: mj.fechado });
}
function U(jj, kj, lj) {
if (jj.length < 3 || !(kj > 0)) return jj.slice();
var mj = [jj[0]], nj, oj;
for (nj = 1; nj < jj.length - 1; nj++) {
var pj = jj[nj - 1], qj = jj[nj], rj = jj[nj + 1], sj = v(pj, qj), tj = v(rj, qj), uj = A(sj), vj = A(tj);
var wj = Math.min(kj, uj / 2, vj / 2);
if (!(wj > 1e-6)) { mj.push(qj); continue; }
var xj = w(qj, x(sj, wj / uj)), yj = w(qj, x(tj, wj / vj));
for (oj = 0; oj <= lj; oj++) {
var zj = oj / lj, Aj = 1 - zj;
mj.push([Aj * Aj * xj[0] + 2 * Aj * zj * qj[0] + zj * zj * yj[0], Aj * Aj * xj[1] + 2 * Aj * zj * qj[1] + zj * zj * yj[1], Aj * Aj * xj[2] + 2 * Aj * zj * qj[2] + zj * zj * yj[2]]);
}
}
mj.push(jj[jj.length - 1]);
return mj.filter(function (Bj, Cj) { return !Cj || A(v(Bj, mj[Cj - 1])) > 1e-7; });
}
function V(jj, kj) {
var lj = [jj[0]];
for (var mj = 1; mj < jj.length; mj++) {
var nj = v(jj[mj], jj[mj - 1]), oj = A(nj), pj = Math.max(1, Math.ceil(oj / kj));
for (var qj = 1; qj <= pj; qj++) lj.push(w(jj[mj - 1], x(nj, qj / pj)));
}
return lj;
}
function W(jj, kj, lj, mj, nj) {
nj = nj || {};
var oj = U(kj, nj.rc != null ? nj.rc : lj * 2.5, nj.arco || 4);
if (nj.passo) oj = V(oj, nj.passo);
if (oj.length < 2) return jj;
var pj = [], qj;
for (qj = 0; qj < oj.length; qj++) pj.push(B(v(oj[Math.min(qj + 1, oj.length - 1)], oj[Math.max(qj - 1, 0)])));
var rj = nj.up || (Math.abs(pj[0][1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]), sj = B(v(rj, x(pj[0], y(rj, pj[0])))), tj = [];
for (qj = 0; qj < oj.length; qj++) {
if (qj) { sj = B(v(sj, x(pj[qj], y(sj, pj[qj])))); if (A(sj) < 0.5) sj = B(z(pj[qj], [0, 0, 1])); }
var uj = z(pj[qj], sj), vj = nj.raio ? nj.raio(qj, oj.length) : lj, wj = [], xj;
for (xj = 0; xj < mj; xj++) { var yj = b * xj / mj, zj = Math.cos(yj) * vj, Aj = Math.sin(yj) * vj; wj.push([oj[qj][0] + sj[0] * zj + uj[0] * Aj, oj[qj][1] + sj[1] * zj + uj[1] * Aj, oj[qj][2] + sj[2] * zj + uj[2] * Aj]); }
tj.push(wj);
}
return L(jj, tj, { ini: nj.ini !== false, fim: nj.fim !== false });
}
function X(jj, kj) {
var lj = jj;
for (var mj = 0; mj < kj; mj++) {
var nj = [];
for (var oj = 0; oj < lj.length; oj++) { var pj = lj[oj], qj = lj[(oj + 1) % lj.length]; nj.push([pj[0] * 0.75 + qj[0] * 0.25, pj[1] * 0.75 + qj[1] * 0.25], [pj[0] * 0.25 + qj[0] * 0.75, pj[1] * 0.25 + qj[1] * 0.75]); }
lj = nj;
}
return lj;
}
function Y(jj, kj) {
var lj = [0], mj, nj;
for (mj = 1; mj <= jj.length; mj++) { var oj = jj[mj - 1], pj = jj[mj % jj.length]; lj.push(lj[mj - 1] + Math.sqrt((pj[0] - oj[0]) * (pj[0] - oj[0]) + (pj[1] - oj[1]) * (pj[1] - oj[1]))); }
nj = lj[jj.length]; var qj = [], rj = 0;
for (mj = 0; mj < kj; mj++) {
var sj = nj * mj / kj; while (rj < jj.length - 1 && lj[rj + 1] < sj) rj++;
var tj = jj[rj], uj = jj[(rj + 1) % jj.length], vj = (sj - lj[rj]) / Math.max(1e-12, lj[rj + 1] - lj[rj]);
qj.push([tj[0] + (uj[0] - tj[0]) * vj, tj[1] + (uj[1] - tj[1]) * vj]);
}
return qj;
}
function Z(jj, kj, lj, mj, nj) {
var oj = Math.cos(nj), pj = Math.sin(nj);
for (var qj = kj * 3; qj < jj.v.length; qj += 3) { var rj = jj.v[qj + 1] - lj, sj = jj.v[qj + 2] - mj; jj.v[qj + 1] = lj + rj * oj - sj * pj; jj.v[qj + 2] = mj + rj * pj + sj * oj; }
}
function _(jj, kj, lj, mj, nj, oj) {
return T(jj, [[mj * 0.6, 0], [mj, nj * 0.15], [mj * 0.98, nj * 0.55], [mj * 0.82, nj * 0.92], [mj * 0.45, nj], [mj * 0.3, nj]], oj, { c: kj, eixo: lj });
}
function $(jj, kj, lj, mj, nj, oj) {
return T(jj, [[mj * 0.55, 0], [mj * 0.9, nj * 0.15], [mj, nj * 0.45], [mj * 0.96, nj * 0.8], [mj * 0.7, nj], [mj * 0.2, nj * 1.04], [0, nj * 1.05]], oj, { c: kj, eixo: lj });
}
function aa(jj, kj, lj, mj) {
mj = mj || 0.0055;
W(jj, kj, mj, Math.max(6, lj.n - 4), { rc: 0.03, arco: lj.arco });
var nj = kj[0], oj = kj[kj.length - 1], pj = B(v(kj[1], nj)), qj = B(v(kj[kj.length - 2], oj));
T(jj, [[mj * 1.9, 0], [mj * 1.9, 0.016]], 6, { c: nj, eixo: pj });
T(jj, [[mj * 1.9, 0], [mj * 1.9, 0.016]], 6, { c: oj, eixo: qj });
return jj;
}
function ba(jj, kj, lj) {
_(jj, kj, [0, 0, 1], 0.024, 0.008, lj.n);
T(jj, [[0.009, 0], [0.009, 0.03], [0.007, 0.034]], lj.n, { c: kj, eixo: [0, 0, 1] });
T(jj, [[0.012, 0], [0.012, 0.018], [0.009, 0.022], [0, 0.023]], lj.n, { c: [kj[0], kj[1], kj[2] + 0.022], eixo: [-1, 0, 0] });
return jj;
}
function ca(jj, kj, lj, mj, nj, oj) {
var pj = kj[0], qj = kj[1], rj = kj[2];
Qb(jj, kj, 0.0236, 0.037, nj);
Yb(jj, kj, lj * 1.3, mj, nj);
if (oj) {
var sj = B([1, 1, 0]), tj = [pj + 0.004, qj + 0.019, rj];
Ob(jj, tj, w(tj, x(sj, 0.042)), 0.0105, nj.n);
Ob(jj, w(tj, x(sj, 0.04)), w(tj, x(sj, 0.056)), 0.006, nj.n);
Rb(jj, w(tj, x(sj, 0.06)), sj, 0.027, nj, -Math.PI / 6);
}
return jj;
}
function da(jj, kj, lj, mj, nj) {
T(jj, [[lj * 0.3, 0.004], [lj, 0.002], [lj * 1.05, 0], [lj * 0.98, -0.004], [lj * 0.6, -0.006]], nj.n, { c: kj });
if (mj < kj[1] - 0.01) T(jj, [[0.016, 0], [0.016, kj[1] - mj]], nj.n, { c: kj, eixo: [0, -1, 0] });
return jj;
}
function ea(jj, kj, lj, mj) {
var nj = ja("furos-louca", "Furos da louça", mj || j), oj = lj.N > 20 ? 20 : 8;
kj.forEach(function (pj) { T(nj.m, [[pj[3], 0], [pj[3] * 0.9, 0.001]], oj, { c: [pj[0], pj[1], pj[2]] }); });
jj.push(nj);
}
function fa(jj, kj, lj, mj) {
var nj = ja("furos-valvula", "Furos da válvula", j, true), oj, pj;
if (mj.N <= 20) T(nj.m, [[lj * 0.55, 0], [lj * 0.5, 0.0008]], 8, { c: [kj[0], kj[1] + 0.0036, kj[2]] });
else for (oj = 0; oj < 6; oj++) { pj = oj * Math.PI / 3; T(nj.m, [[lj * 0.19, 0], [lj * 0.17, 0.001]], 8, { c: [kj[0] + lj * 0.62 * Math.cos(pj), kj[1] + 0.0027, kj[2] + lj * 0.62 * Math.sin(pj)] }); }
jj.push(nj);
}
function ga(jj, kj, lj, mj, nj, oj) {
var pj, qj = 0;
for (pj = 1; pj < lj.length; pj++) if (lj[pj][2] < lj[qj][2]) qj = pj;
var rj = lj[qj], sj = mj[qj], tj = [rj[0] + (sj[0] - rj[0]) * nj, rj[1] + (sj[1] - rj[1]) * nj, rj[2] + (sj[2] - rj[2]) * nj], uj = B([0, sj[2] - rj[2], rj[1] - sj[1]]);
if (uj[2] < 0) uj = [0, -uj[1], -uj[2]];
var vj = oj.N > 20 ? 16 : 8, wj = ja("ladrao", "Furo do ladrão", j);
T(kj.m, [[0.0135, -0.002], [0.0135, 0.0008], [0.0105, 0.0024], [0.0078, 0.0024]], vj, { c: tj, eixo: uj });
T(wj.m, [[0.0078, 0], [0.0072, 0.0008]], vj, { c: [tj[0] + uj[0] * 0.0022, tj[1] + uj[1] * 0.0022, tj[2] + uj[2] * 0.0022], eixo: uj });
jj.push(wj);
}
function ha(jj, kj, lj, mj, nj) {
var oj = kj[0], pj = kj[2], qj = lj[1], rj = 0.13, sj = qj - 0.075;
T(jj, [[0.02, 0], [0.033, 0.006], [0.034, 0.03], [0.034, rj * 0.85], [0.03, rj * 0.92], [0.018, rj], [0.016, rj]], mj.n, { c: [oj, sj, pj] });
if (kj[1] > sj + rj + 0.002) T(jj, [[0.0155, 0], [0.0155, kj[1] - (sj + rj)]], mj.n, { c: [oj, sj + rj, pj] });
W(jj, [[oj, qj, pj], [lj[0], qj, lj[2]]], 0.016, mj.n, { rc: 0 });
if (!nj) _(jj, [lj[0], qj, lj[2]], B(v([oj, qj, pj], [lj[0], qj, lj[2]])), 0.03, 0.01, mj.n);
return jj;
}
function ia(jj, kj, lj, mj) {
var nj = kj[0], oj = Math.min(kj[1], lj[1]) - 0.11, pj = [nj, oj, kj[2] + (lj[2] - kj[2]) * 0.25];
var qj = [kj, [nj, kj[1] - 0.05, kj[2]], pj, [lj[0], oj + 0.02, (pj[2] + lj[2]) / 2], [lj[0], lj[1], lj[2] + (kj[2] > lj[2] ? 0.06 : -0.06)], lj];
var rj = Math.max(6, mj.n - 4);
W(jj, qj, 0.02, rj, { rc: 0.05, arco: mj.arco + 1, passo: mj.N > 20 ? 0.012 : 0.03, raio: function (sj) { return mj.N > 20 ? (sj % 2 ? 0.0205 : 0.0185) : 0.02; } });
return jj;
}
function ja(jj, kj, lj, mj) { return { id: jj, nome: kj, material: lj, acessorio: !!mj, m: C() }; }
function ka(jj, kj, lj, mj, nj, oj) {
var pj = N(jj, { cx: 0, cz: nj.zW + (lj + mj) / 2, ax: kj, azF: (lj - mj) / 2, azB: (lj - mj) / 2, p: nj.pF, pB: nj.pB, af: nj.af || 0, afB: nj.afB || 0 }, oj);
if (nj.af || nj.afB) { var qj = 0; pj.forEach(function (rj) { qj = Math.max(qj, Math.abs(rj[0])); }); if (qj > 1e-9) pj.forEach(function (rj) { rj[0] *= kj / qj; }); }
return pj;
}
function la(jj, kj, lj, mj) { return jj.map(function (nj, oj) { var pj = kj[oj]; return [nj[0] + (pj[0] - nj[0]) * lj, nj[1] + (pj[1] - nj[1]) * lj + (mj || 0), nj[2] + (pj[2] - nj[2]) * lj]; }); }
function ma(jj, kj) { var lj = G(jj); return jj.map(function (mj) { return [lj[0] + (mj[0] - lj[0]) * kj, mj[1], lj[2] + (mj[2] - lj[2]) * kj]; }); }
function na(jj, kj, lj, mj, nj, oj, pj) {
var qj = ja("assento", "Assento", f, true), rj = ja("tampa", "Tampa", f, true), sj = 0.017, tj = 0.024;
var uj = [[0.03, 0], [0, sj * 0.6], [0.05, sj], [0.95, sj], [1, sj * 0.6], [0.97, 0]];
L(qj.m, uj.map(function (Aj) { return la(kj, lj, Aj[0], 0.002 + Aj[1]); }), { fechado: true });
var vj = 0.002 + sj + 0.0025, wj = ma(kj, 0.985), xj = ma(kj, 0.12), yj = rj.m.v.length / 3;
L(rj.m, (nj.N > 20 && pj ? [[0.42, 0], [0.012, 0], [0, 0.008], [0.05, tj * 0.85], [0.2, tj * 0.94], [0.46, tj * 0.985], [1, tj]] : [[0.012, 0], [0, 0.008], [0.05, tj * 0.85], [0.4, tj * 0.98], [1, tj]]).map(function (Aj) { return la(wj, xj, Aj[0], vj + Aj[1]); }));
if (mj) Z(rj.m, yj, oj[0] + vj + 0.01, oj[1], -1.62);
var zj = ja("dobradicas", "Dobradiças", f, true);
[-1, 1].forEach(function (Aj) { T(zj.m, [[0.009, 0], [0.009, 0.026]], nj.n, { c: [Aj * (pj || 0.075) - 0.013, oj[0] + vj + 0.006, oj[1]], eixo: [1, 0, 0] }); });
jj.push(qj, rj, zj);
}
function oa() { if (a.HidLoucaForma) return a.HidLoucaForma; if (typeof require === "function") { try { return require("./hidloucaforma.js"); } catch (jj) {} } return null; }
function pa(jj, kj) {
if (kj <= jj[0][0]) return jj[0][1];
for (var lj = 1; lj < jj.length; lj++) if (kj <= jj[lj][0]) return jj[lj][0] - jj[lj - 1][0] < 1e-9 ? jj[lj][1] : jj[lj - 1][1] + (jj[lj][1] - jj[lj - 1][1]) * (kj - jj[lj - 1][0]) / (jj[lj][0] - jj[lj - 1][0]);
return jj[jj.length - 1][1];
}
function qa(jj, kj) { var lj = -1e9; jj.forEach(function (mj) { if (mj[kj] > lj) lj = mj[kj]; }); return lj; }
function ra(jj, kj) {
var lj = jj.length, mj, nj, oj = [], pj = function (Xj) { return Xj < 0 ? [jj[-Xj][0], -jj[-Xj][1]] : (Xj >= lj ? [jj[2 * lj - 2 - Xj][0], -jj[2 * lj - 2 - Xj][1]] : jj[Xj]); };
function qj(Xj, Yj) { var Zj = Yj[0] - Xj[0], _j = Yj[1] - Xj[1], $j = Math.sqrt(Zj * Zj + _j * _j) || 1e-9; return [Zj / $j, _j / $j, $j]; }
function rj(Xj, Yj) { var Zj = qj(pj(Xj - 1), pj(Xj)), _j = qj(pj(Xj), pj(Xj + 1)); if (Zj[0] * _j[0] + Zj[1] * _j[1] < 0.62) return Yj ? _j : Zj; var $j = Zj[0] * _j[2] + _j[0] * Zj[2], ak = Zj[1] * _j[2] + _j[1] * Zj[2], bk = Math.sqrt($j * $j + ak * ak) || 1; return [$j / bk, ak / bk]; }
for (mj = 0; mj + 1 < lj; mj++) {
var sj = jj[mj], tj = jj[mj + 1], uj = qj(sj, tj)[2], vj = rj(mj, true), wj = rj(mj + 1, false);
var xj = Math.min(uj, 2 * qj(pj(mj - 1), sj)[2]), yj = Math.min(uj, 2 * qj(tj, pj(mj + 2))[2]);
for (nj = 0; nj < 8; nj++) { var zj = nj / 8, Aj = zj * zj, Bj = Aj * zj, Cj = 2 * Bj - 3 * Aj + 1, Dj = Bj - 2 * Aj + zj, Ej = 3 * Aj - 2 * Bj, Fj = Bj - Aj; oj.push([Cj * sj[0] + Dj * xj * vj[0] + Ej * tj[0] + Fj * yj * wj[0], Cj * sj[1] + Dj * xj * vj[1] + Ej * tj[1] + Fj * yj * wj[1]]); }
}
oj.push(jj[lj - 1].slice());
var Gj = 0, Hj = 0, Ij = [], Jj = [0], Kj = [0], Lj = [];
for (mj = 0; mj + 1 < oj.length; mj++) { Ij.push(qj(oj[mj], oj[mj + 1])); Gj += Ij[mj][2]; }
for (mj = 1; mj < Ij.length; mj++) { Jj[mj] = Math.acos(t(Ij[mj - 1][0] * Ij[mj][0] + Ij[mj - 1][1] * Ij[mj][1], -1, 1)); Hj += Jj[mj]; }
var Mj = [[0, 0]], Nj = 0;
for (mj = 0; mj < Ij.length; mj++) { if (mj) { Nj += Jj[mj] / (Hj || 1); Mj.push([Nj, mj]); } Nj += Ij[mj][2] / Gj; Mj.push([Nj, mj + 1]); }
var Oj = 1e9, Pj = -1e9, Qj = 1e-9; oj.forEach(function (Xj) { Oj = Math.min(Oj, Xj[0]); Pj = Math.max(Pj, Xj[0]); Qj = Math.max(Qj, Xj[1]); });
for (nj = 0, mj = 1; nj <= kj; nj++) {
var Rj = Nj * nj / kj; while (mj < Mj.length - 1 && Mj[mj][0] < Rj) mj++;
var Sj = Mj[mj - 1], Tj = Mj[mj], Uj = Tj[0] - Sj[0] > 1e-12 ? t((Rj - Sj[0]) / (Tj[0] - Sj[0]), 0, 1) : 0, Vj = oj[Sj[1]], Wj = oj[Tj[1]];
Lj.push([(Vj[0] + (Wj[0] - Vj[0]) * Uj - Oj) / (Pj - Oj), Math.max(0, Vj[1] + (Wj[1] - Vj[1]) * Uj) / Qj]);
}
Lj[0][1] = 0; Lj[kj][1] = 0;
return Lj;
}
function sa(jj, kj) { var lj = [], mj, nj, oj, pj, qj; for (mj = 0; mj <= 40; mj++) { nj = Math.PI * mj / 40; oj = Math.cos(nj); pj = Math.sin(nj); qj = 2 / (oj > 0 ? jj[1] : jj[0]); lj.push([0.5 - 0.5 * s(oj) * Math.pow(Math.abs(oj), qj), Math.pow(Math.max(0, pj), qj)]); } lj[0][1] = lj[40][1] = 0; return ra(lj, kj); }
function ta(jj, kj, lj) { return jj.map(function (mj, nj) { return [mj[0] + (kj[nj][0] - mj[0]) * lj, mj[1] + (kj[nj][1] - mj[1]) * lj]; }); }
function ua(jj, kj, lj, mj, nj) {
var oj = jj.length - 1, pj = [], qj;
for (qj = oj; qj >= 0; qj--) pj.push([jj[qj][1] * lj, kj, mj + (nj - mj) * jj[qj][0]]);
for (qj = 1; qj < oj; qj++) pj.push([-jj[qj][1] * lj, kj, mj + (nj - mj) * jj[qj][0]]);
return pj;
}
function va(jj, kj, lj, mj, nj) {
var oj = [kj, lj], pj = []; nj = nj || [];
jj.forEach(function (rj) { rj.forEach(function (sj) { if (sj[0] > kj && sj[0] < lj) oj.push(sj[0]); }); });
oj.sort(function (rj, sj) { return rj - sj; });
var qj = function (rj) { return rj === kj || rj === lj || nj.indexOf(rj) >= 0; };
oj.forEach(function (rj) {
var sj = pj.length ? pj[pj.length - 1] : null;
if (sj == null) pj.push(rj);
else if (rj - sj >= mj) pj.push(rj);
else if (qj(rj) && !qj(sj)) pj[pj.length - 1] = rj;
else if (qj(rj) && rj > sj) pj.push(rj);
});
return pj;
}
function wa(jj, kj, lj, mj, nj) {
var oj = [], pj, qj, rj = kj.length, sj = [];
for (pj = 0; pj + 1 < rj; pj++) for (qj = 0; qj < nj; qj++) {
var tj = kj[Math.max(0, pj - 1)], uj = kj[pj], vj = kj[pj + 1], wj = kj[Math.min(rj - 1, pj + 2)], xj = qj / nj;
oj.push([0, 1, 2].map(function (Jj) { return 0.5 * (2 * uj[Jj] + (vj[Jj] - tj[Jj]) * xj + (2 * tj[Jj] - 5 * uj[Jj] + 4 * vj[Jj] - wj[Jj]) * xj * xj + (3 * uj[Jj] - tj[Jj] - 3 * vj[Jj] + wj[Jj]) * xj * xj * xj); }));
}
oj.push(kj[rj - 1]);
for (pj = 0; pj < oj.length; pj++) {
var yj = oj[Math.max(0, pj - 1)], zj = oj[Math.min(oj.length - 1, pj + 1)], Aj = zj[0] - yj[0], Bj = zj[1] - yj[1], Cj = Math.sqrt(Aj * Aj + Bj * Bj) || 1, Dj = oj[pj][2], Ej = [];
for (qj = 0; qj < mj; qj++) { var Fj = b * qj / mj, Gj = Math.cos(Fj) * Dj, Hj = Math.sin(Fj), Ij = s(Hj) * Math.pow(Math.abs(Hj), 0.8) * Math.max(Dj, lj); Ej.push([Ij, oj[pj][1] + Gj * Aj / Cj, oj[pj][0] - Gj * Bj / Cj]); }
sj.push(Ej);
}
return L(jj, sj);
}
function xa(jj, kj, lj, mj) {
var nj = 0, oj, pj; for (oj = 1; oj < jj.length; oj++) if (jj[oj - 1][0] <= kj && jj[oj][0] >= kj && jj[oj][0] > jj[oj - 1][0]) nj = jj[oj - 1][1] + (jj[oj][1] - jj[oj - 1][1]) * (kj - jj[oj - 1][0]) / (jj[oj][0] - jj[oj - 1][0]);
nj -= mj; pj = [[kj, 0], [kj, nj - lj], [kj + lj * 0.3, nj - lj * 0.3], [kj + lj, nj]];
jj.forEach(function (qj) { if (qj[0] > kj + lj * 1.5) pj.push([qj[0] - (qj[1] < 1 ? mj : mj * 0.5), Math.max(0, qj[1] - (qj[1] < 1 ? 0 : mj))]); });
return pj;
}
function ya(jj, kj) { var lj = 1e9; jj.forEach(function (mj) { if (mj[kj] < lj) lj = mj[kj]; }); return lj; }
function za(jj) {
var kj = jj.cx.r, lj = function (sj) { for (var tj = kj.length - 1; tj > 0; tj--) if (kj[tj - 1][1] >= sj && kj[tj][1] <= sj) return kj[tj][0] + (kj[tj - 1][0] - kj[tj][0]) * (kj[tj][1] === kj[tj - 1][1] ? 0 : (sj - kj[tj][1]) / (kj[tj - 1][1] - kj[tj][1])); return kj[kj.length - 1][0]; };
var mj = [[lj(0) + 5, 0]], nj = jj.r, oj = 0, pj = 0, qj, rj;
for (qj = 1; qj < nj.length; qj++) { rj = nj[qj][0]; if (rj > lj(Math.min(nj[qj][1], qa(kj, 1))) + 5) { oj = nj[qj - 1][1] < nj[qj][1] ? (nj[qj - 1][1] + nj[qj][1]) / 2 : nj[qj][1]; pj = rj; break; } }
oj = Math.max(20, oj - 6);
[0.35, 0.7, 1].forEach(function (sj) { mj.push([Math.min(pj, lj(Math.min(oj * sj, qa(kj, 1))) + 5), oj * sj]); });
nj.forEach(function (sj) { if (sj[0] > mj[mj.length - 1][0] + 12) mj.push([sj[1] < 1 ? sj[0] - 6 : sj[0] - 3, Math.max(0, sj[1] < 1 ? 0 : sj[1] - 6)]); });
return mj;
}
function Aa(jj, kj, lj) {
var mj = jj.length, nj = [], oj, pj;
if (mj < 3) return jj;
function qj(Dj, Ej) { var Fj = Ej[0] - Dj[0], Gj = Ej[1] - Dj[1], Hj = Math.sqrt(Fj * Fj + Gj * Gj) || 1e-9; return [Fj / Hj, Gj / Hj, Hj]; }
function rj(Dj, Ej) {
if (Dj === 0) return qj(jj[0], jj[1]); if (Dj === mj - 1) return qj(jj[mj - 2], jj[mj - 1]);
var Fj = qj(jj[Dj - 1], jj[Dj]), Gj = qj(jj[Dj], jj[Dj + 1]); if (Fj[0] * Gj[0] + Fj[1] * Gj[1] < 0.5 || (kj || []).indexOf(jj[Dj][0]) >= 0) return Ej ? Gj : Fj;
var Hj = Fj[0] * Gj[2] + Gj[0] * Fj[2], Ij = Fj[1] * Gj[2] + Gj[1] * Fj[2], Jj = Math.sqrt(Hj * Hj + Ij * Ij) || 1; return [Hj / Jj, Ij / Jj];
}
for (oj = 0; oj + 1 < mj; oj++) {
var sj = jj[oj], tj = jj[oj + 1], uj = qj(sj, tj)[2], vj = rj(oj, true), wj = rj(oj + 1, false), xj = oj ? Math.min(uj, 2 * qj(jj[oj - 1], sj)[2]) : uj, yj = oj + 2 < mj ? Math.min(uj, 2 * qj(tj, jj[oj + 2])[2]) : uj;
for (pj = 0; pj < 5; pj++) { var zj = pj / 5, Aj = zj * zj, Bj = Aj * zj; nj.push([0, 1].map(function (Dj) { return (2 * Bj - 3 * Aj + 1) * sj[Dj] + (Bj - 2 * Aj + zj) * xj * vj[Dj] + (3 * Aj - 2 * Bj) * tj[Dj] + (Bj - Aj) * yj * wj[Dj]; })); }
}
nj.push(jj[mj - 1]);
for (oj = 1; oj < nj.length; oj++) if (nj[oj][0] < nj[oj - 1][0]) nj[oj][0] = nj[oj - 1][0];
function Cj(Dj) {
if (Dj.length < 3) return Dj; var Ej = Dj[0], Fj = Dj[Dj.length - 1], Gj = qj(Ej, Fj), Hj = lj, Ij = -1, Jj;
for (Jj = 1; Jj < Dj.length - 1; Jj++) { var Kj = Math.abs((Dj[Jj][0] - Ej[0]) * Gj[1] - (Dj[Jj][1] - Ej[1]) * Gj[0]); if (Kj > Hj) { Hj = Kj; Ij = Jj; } }
return Ij < 0 ? [Ej, Fj] : Cj(Dj.slice(0, Ij + 1)).slice(0, -1).concat(Cj(Dj.slice(Ij)));
}
return Cj(nj);
}
var Ba = {};
function Ca(jj, kj) {
var lj = [jj.pag, jj.cod || "", jj.C, jj.T, jj.r ? jj.r.length + "/" + jj.r[jj.r.length - 1][0] : "coluna", jj.f.length, jj.w.length, jj.w[0][1], kj].join(":"), mj = Ba[lj], nj, oj = (jj.r ? [1.2, 3, 8] : [0.5, 2, 6])[kj];
if (mj) return mj;
mj = {}; for (nj in jj) mj[nj] = jj[nj];
["f", "t", "w", "b"].forEach(function (pj) { if (jj[pj]) mj[pj] = Aa(jj[pj], jj.q, oj); });
return (Ba[lj] = mj);
}
function Da(jj, kj, lj, mj) {
jj = Ca(jj, lj.N > 20 ? 0 : (lj.N > 12 ? 1 : 2));
var nj = lj.N > 20 ? (jj.nt ? 56 : 36) : (lj.N > 12 ? 22 : 14), oj = nj / 2, pj = lj.N > 20 ? 9.5 : (lj.N > 12 ? 26 : 60), qj = [], rj = ja("louca", "Bacia", c), sj = [];
var tj = kj.L, uj = kj.C, vj = kj.Hb, wj = mj ? 0.015 : u(jj.g, 0) * 0.001, xj = -kj.Ep, yj = xj + wj, zj = u(jj.z, 0);
var Aj = tj / 2 / qa(jj.w, 1), Bj = uj / qa(jj.r, 0), Cj = uj / (qa(jj.f, 1) - zj), Dj = jj.C, Ej = jj.hb, Fj = vj / Dj;
function Gj(Bk) { return Bk <= Dj || !jj.T ? Bk * Fj : vj + (Bk - Dj) / (jj.T - Dj) * (kj.Ht - vj); }
function Hj(Bk) { return yj + (Bk - zj) * Cj; }
function Ij(Bk) { return pa(jj.w, Bk) * Aj; }
var Jj = 0, Kj = 1e9; jj.w.forEach(function (Bk) { if (Bk[0] < Ej && Bk[1] <= Kj) { Kj = Bk[1]; Jj = Bk[0]; } });
var Lj = ra(jj.r, oj), Mj = sa(jj.k, oj), Nj = Lj, Oj = pa(jj.w, Ej);
if (jj.b || jj.n) {
var Pj = pa(jj.t, jj.n || Ej), Qj = qa(jj.r, 1), Rj = jj.r.length - 1, Sj = qa(jj.r, 0), Tj = ya(jj.r, 0);
while (Rj > 0 && jj.r[Rj][1] < Qj * 0.985) Rj--;
var Uj = Math.max(jj.r[Rj][0], Pj + (Sj - Pj) * 0.35), Vj = 0, Wj = [0], Xj = Lj.map(function (Bk) { return [Tj + Bk[0] * (Sj - Tj), Bk[1] * Qj]; });
Xj.forEach(function (Bk, Ck) { if (Ck) Wj.push(Wj[Ck - 1] + Math.sqrt(Math.pow(Bk[0] - Xj[Ck - 1][0], 2) + Math.pow(Bk[1] - Xj[Ck - 1][1], 2))); if (Bk[0] <= Uj) Vj = Ck; });
Nj = Xj.map(function (Bk, Ck) {
if (Ck < Vj) { var Dk = Math.PI / 2 * Wj[Ck] / Wj[Vj], Ek = 2 / 2.5; Bk = [Xj[Vj][0] - (Xj[Vj][0] - Pj) * Math.pow(Math.cos(Dk), Ek), Xj[Vj][1] * Math.pow(Math.sin(Dk), Ek)]; }
return [(Bk[0] - Pj) / (Sj - Pj), Bk[1] / Qj];
}); }
var Yj = va([jj.f, jj.t, jj.w], 0, Ej, pj, jj.q), Zj = lj.N > 20 ? jj.gr : null, _j, $j = null;
if (Zj) { for (_j = 24; _j < 310; _j += 13) if (!Yj.some(function (Bk) { return Math.abs(Bk - _j) < 6; })) Yj.push(_j); Yj.sort(function (Bk, Ck) { return Bk - Ck; }); }
function ak(Bk, Ck) { var Dk = 0; Zj.forEach(function (Ek) { var Fk = Ek[2] - Ek[0], Gk = Ek[3] - Ek[1], Hk = t(((Bk - Ek[0]) * Fk + (Ck - Ek[1]) * Gk) / (Fk * Fk + Gk * Gk), 0, 1), Ik = Math.sqrt(Math.pow(Bk - Ek[0] - Fk * Hk, 2) + Math.pow(Ck - Ek[1] - Gk * Hk, 2)) / Ek[4]; if (Ik < 1) Dk = Math.max(Dk, Ek[5] * Math.min(1, 2.2 * (1 - Ik))); }); return Dk; }
Yj.forEach(function (Bk) {
var Ck = Bk > Jj ? t((pa(jj.w, Bk) - Kj) / Math.max(1e-6, Oj - Kj), 0, 1) : 0, Dk = ta(Mj, Nj, Ck * Ck * (3 - 2 * Ck));
if (jj.n && Bk > jj.n) Dk = ta(Nj, Lj, t((Bk - jj.n) / (Ej - jj.n), 0, 1));
var Ek = ua(Dk, Gj(Bk), Ij(Bk), Hj(pa(jj.t, Bk)), Hj(pa(jj.f, Bk)));
if (Zj) { var Fk = Ea(Ek, Zj, t(Bk, 24, 310), Hj, Aj, null, Bk >= 24 && Bk <= 310); Ek = Fk.p; $j = Fk.fr; }
sj.push(M(Ek, Bk === 0 || Bk === Ej || jj.q.indexOf(Bk) >= 0));
});
var bk = yj + jj.r[0][0] * Bj;
function ck(Bk, Ck) { var Dk = Math.min(Bk, Dj - 7); return ua(Lj, Gj(Bk), Ij(Dk) - Ck, bk + Ck, Hj(pa(jj.f, Dk)) - Ck); }
va([jj.f, jj.w], Ej, Dj - 7, pj, jj.q).forEach(function (Bk) { sj.push(M(ck(Bk, 0), jj.q.indexOf(Bk) >= 0)); });
var dk = ck(Dj - 7, 0), ek = ck(Dj, 0.006); sj.push(ck(Dj - 2, 0.0016), ek);
var fk = ra(jj.i, oj), gk = yj + jj.i[0][0] * Bj, hk = yj + jj.i[jj.i.length - 1][0] * Bj, ik = qa(jj.i, 1) * tj / 2 / qa(jj.r, 1);
var jk = ua(fk, vj, ik, gk, hk), kk = ua(sa([2.4, 5], oj), vj, jj.u[2] * Aj, yj + jj.u[0] * Bj, yj + jj.u[1] * Bj);
if (mj && lj.N > 12) { var lk = za(jj); sj.push(ua(ra(lk, oj), vj, (qa(lk, 1)) * Aj * qa(jj.w, 1) / qa(jj.r, 1), yj + ya(lk, 0) * Bj, yj + qa(lk, 0) * Bj)); }
if (lj.N > 12) sj.push(la(ek, jk, 0.97, 0));
sj.push(la(jk, kk, 0.02, -0.008), la(jk, kk, 0.12, -vj * 0.13), la(jk, kk, 0.42, -vj * 0.28), la(jk, kk, 0.86, -vj * 0.37), la(kk, kk, 0, -vj * 0.45));
if (Zj) sj = sj.map(function (Bk) { var Ck = K(Bk); return Ck.length > nj ? Bk : M(Ea(Ck, Zj, 0, null, Aj, $j, false).p, Bk.quebra); });
if (jj.nt) sj = sj.map(function (Bk) { return M(Fa(K(Bk), jj, Aj, hk - 0.035, Gj), Bk.quebra); });
L(rj.m, sj);
var mk = ja("agua", "Espelho d'água", "Água", true), nk = la(jk, kk, 0.8, -vj * 0.355);
L(mk.m, [la(nk, nk, 0, -0.004), nk]); qj.push(mk);
if (jj.b) {
var ok = jj.e * Aj, pk = jj.p ? jj.p[0] : 0, qk = 1e9; jj.r.forEach(function (Bk) { if (Bk[0] > 15 && Bk[0] < 100 && Bk[1] > 20) qk = Math.min(qk, Bk[1]); });
qk = Math.max(ok, (qk > 1e8 ? jj.e : Math.min(qk, 110)) * 0.92 * Aj);
L(rj.m, va([jj.b, [[Ej - 90, 0], [Ej - 45, 0], [Ej - 12, 0]]], pk * 0.6, Dj - 14, pj * 1.3, []).map(function (Bk) {
var Ck = jj.i[0][0] + (jj.u[0] - jj.i[0][0]) * pa([[0, 0], [0.13, 0.12], [0.28, 0.42], [0.37, 0.86], [0.45, 1], [0.46, 9]], (Dj - Bk) / Dj) - 14;
var Dk = pa(jj.t, Math.min(Bk, Ej)), Ek = pa(jj.f, Math.min(Bk, Ej)), Fk = t((Bk - Ej + 95) / 95, 0, 1);
var Gk = jj.ej ? pa(jj.w, Math.min(Bk, Jj)) * Aj * jj.ej : ok;
return ua(sa(jj.ej ? [6, 3] : [1.5, 3], Math.max(6, oj >> 1)), Gj(Bk), Gk + (Math.max(qk, Gk) - Gk) * Fk * Fk, Hj(pa(jj.b, Bk)), Math.max(Hj(pa(jj.b, Bk)) + 0.02, Math.min(Hj(Dk + (Ek - Dk) * 0.55), yj + Ck * Bj)));
}));
}
if (jj.p) {
var rk = sa([jj.k[0] * 1.5, 2.8], oj), sk = Hj(jj.p[1]), tk = Hj(jj.p[2]), uk = jj.p[3] * Aj, vk = Gj(jj.p[0]);
L(rj.m, [M(ua(rk, 0, uk, sk, tk), true), ua(rk, vk - 0.007, uk, sk, tk), ua(rk, vk - 0.002, uk - 0.002, sk + 0.002, tk - 0.002), ua(rk, vk, uk - 0.007, sk + 0.007, tk - 0.007)]);
}
if (jj.bs) T(rj.m, [[jj.bs[1] * 0.001 * 0.96, 0], [jj.bs[1] * 0.001, 0.004], [jj.bs[1] * 0.001, bk - yj + 0.012]], lj.n + 4, { c: [0, Gj(jj.bs[0]), yj], eixo: [0, 0, 1] });
if (jj.s) wa(rj.m, [[2 * jj.s[0][0] - jj.s[1][0], 2 * jj.s[0][1] - jj.s[1][1], jj.s[0][2]]].concat(jj.s).map(function (Bk) { return [Hj(Bk[0]), Gj(Bk[1]), Bk[2] * Fj]; }), jj.n ? 0 : Kj * Aj * 0.72, lj.N > 20 ? 14 : (lj.N > 12 ? 8 : 6), lj.N > 20 ? 3 : (lj.N > 12 ? 2 : 1));
var wk = jj.p ? jj.p[3] * Aj * 0.74 : pa(jj.w, 28) * Aj - 0.001, xk = jj.p ? Hj(jj.p[1] + (pa(jj.t, 0) - jj.p[1]) * 0.42) : Hj(pa(jj.t, 0) + (pa(jj.f, 0) - pa(jj.t, 0)) * 0.42), yk = jj.p ? Gj(jj.p[0]) - 0.001 : Gj(28);
qj.push(rj);
var zk = ja("furos-fixacao", "Furos de fixação", Ih); [-1, 1].forEach(function (Bk) { T(zk.m, lj.N > 12 ? [[0.0046, 0], [0.0046, 0.0026], [0.0036, 0.003], [0, 0.003]] : [[0.0046, 0], [0.0046, 0.003]], Math.max(6, lj.n - 4), { c: [Bk * wk, yk, xk], eixo: jj.p ? [0, 1, 0] : [Bk, 0, 0] }); }); qj.push(zk);
if (!jj.sa) {
var Ak = ua(ra(xa(jj.r, jj.a[0] - 22, 26, 3), oj), vj, (qa(jj.r, 1) - 3) * Aj * qa(jj.w, 1) / qa(jj.r, 1), yj + (jj.a[0] - 22) * Bj, yj + (qa(jj.r, 0) - 3) * Bj);
na(qj, Ak, jk, kj.aberta > 0.5, lj, [vj, yj + jj.a[0] * Bj], jj.a[1] * Aj * qa(jj.w, 1) / qa(jj.r, 1));
}
if (mj) Ha(qj, jj, kj, lj, { y: Gj, sx: Aj, z0: yj, M: oj, passo: pj });
Ka(qj, kj, lj, mj, xj, mj ? 0 : yj + Ga(jj, Bj), tj);
if (Kh()) qj.forEach(function (Bk) { if (Bk.id === "louca" || Bk.id === "caixa" || Bk.id === "assento" || Bk.id === "tampa") li(Bk, 40); else Bk.semSombra = true; });
return qj;
}
function Ea(jj, kj, lj, mj, nj, oj, pj) {
var qj = jj.length / 2, rj = [0], sj, tj, uj, vj = [], wj, xj = [], yj = [];
for (sj = 1; sj <= qj; sj++) rj.push(rj[sj - 1] + A(v(jj[sj], jj[sj - 1])));
wj = rj[qj];
function zj(Dj) { for (uj = 1; uj < qj && rj[uj] < Dj; uj++); return la([jj[uj - 1]], [jj[uj]], t((Dj - rj[uj - 1]) / Math.max(1e-9, rj[uj] - rj[uj - 1]), 0, 1), 0)[0]; }
function Aj(Dj) { for (uj = 1; uj < qj && jj[uj][2] > Dj; uj++); return rj[uj - 1] + (rj[uj] - rj[uj - 1]) * t((jj[uj - 1][2] - Dj) / Math.max(1e-9, jj[uj - 1][2] - jj[uj][2]), 0, 1); }
kj.forEach(function (Dj, Ej) {
var Fj = Dj[2] - Dj[0], Gj = Dj[3] - Dj[1], Hj = Math.sqrt(Fj * Fj + Gj * Gj), Ij = Dj[4] * Hj / Math.abs(Gj), Jj = (lj - Dj[1]) / Gj, Kj = t(Dj[0] + Fj * Jj, Ej ? 24 : 60, Ej ? 230 : 300);
var Lj = Math.max(0, -Jj * Hj, (Jj - 1) * Hj), Mj = Lj >= Dj[4] ? 0 : Math.sqrt(1 - Math.pow(Lj / Dj[4], 2));
[-1, -0.62, 0, 0.62, 1].forEach(function (Nj, Oj) { vj.push([oj ? wj * oj[Ej * 5 + Oj] : Aj(mj(Kj - Nj * Ij * Math.max(0.35, Mj))), pj && Math.abs(Nj) < 1 ? Dj[5] * Mj * (Nj ? 0.8 : 1) * nj : 0]); });
});
var Bj = 0, Cj = [Math.round(qj * 0.5), 1, 1, 1, 1, 2, 1, 1, 1, 1];
vj.push([wj, 0]); Cj.push(4);
vj.forEach(function (Dj, Ej) { var Fj = Math.max(Bj, Dj[0]); for (tj = 0; tj < Cj[Ej]; tj++) { xj.push(zj(Bj + (Fj - Bj) * tj / Cj[Ej])); yj.push(tj ? 0 : (Ej ? vj[Ej - 1][1] : 0)); } Bj = Fj; });
xj.push(zj(wj)); yj.push(0);
xj = xj.map(function (Dj, Ej) { return [Math.max(0, Dj[0] - yj[Ej]), Dj[1], Dj[2]]; });
for (sj = xj.length - 2; sj > 0; sj--) xj.push([-xj[sj][0], xj[sj][1], xj[sj][2]]);
return { p: xj, fr: vj.map(function (Dj) { return Dj[0] / wj; }) };
}
function Fa(jj, kj, lj, mj, nj) {
var oj = jj.length, pj = oj / 2, qj = kj.nt, rj = qj[qj.length - 1][0] + 4, sj = Math.round(pj * 0.3), tj = [0], uj = [0], vj, wj, xj, yj = 0, zj = jj.slice();
for (vj = 1; vj < qj.length; vj++) uj.push(uj[vj - 1] + Math.sqrt(Math.pow(qj[vj][0] - qj[vj - 1][0], 2) + Math.pow(qj[vj][1] - qj[vj - 1][1], 2)));
for (wj = 1; wj < sj; wj++) { var Aj = uj[uj.length - 1] * wj / (sj - 1); for (vj = 1; vj < uj.length - 1 && uj[vj] < Aj; vj++); tj.push(qj[vj - 1][0] + (qj[vj][0] - qj[vj - 1][0]) * (Aj - uj[vj - 1]) / (uj[vj] - uj[vj - 1])); }
tj.push(rj);
for (vj = 0; vj <= pj; vj++) yj = Math.max(yj, jj[vj][0]);
var Bj = Math.min(lj, 0.72 * yj / rj), Cj = [0];
for (vj = 1; vj <= pj; vj++) Cj.push(Cj[vj - 1] + A(v(jj[vj], jj[vj - 1])));
function Dj(Ij) { for (xj = 1; xj < pj && Cj[xj] < Ij; xj++); var Jj = t((Ij - Cj[xj - 1]) / Math.max(1e-9, Cj[xj] - Cj[xj - 1]), 0, 1); return la([jj[xj - 1]], [jj[xj]], Jj, 0)[0]; }
function Ej(Ij) { for (xj = 1; xj < pj && jj[xj][0] < Ij; xj++); return Cj[xj - 1] + (Cj[xj] - Cj[xj - 1]) * t((Ij - jj[xj - 1][0]) / Math.max(1e-9, jj[xj][0] - jj[xj - 1][0]), 0, 1); }
var Fj = Ej(rj * Bj), Gj = Cj[sj];
for (vj = 0; vj <= pj; vj++) {
var Hj = Dj(vj <= sj ? Ej(tj[vj] * Bj) : Fj + (Cj[pj] - Fj) * (Cj[vj] - Gj) / (Cj[pj] - Gj));
if (vj <= sj && Hj[2] > mj) Hj = [Hj[0], Math.min(Hj[1], tj[vj] >= qj[qj.length - 1][0] ? 1e9 : nj(pa(qj, tj[vj]))), Hj[2]];
zj[vj] = Hj; if (vj && vj < pj) zj[oj - vj] = [-Hj[0], Hj[1], Hj[2]];
}
return zj;
}
function Ga(jj, kj) { return jj.r[0][0] * kj; }
function Ha(jj, kj, lj, mj, nj) {
var oj = kj.cx, pj = ja("caixa", "Caixa acoplada", c), qj = u(oj.z, 0), rj = qa(oj.lf, 1) - qj, sj = lj.Pc / rj, tj = Math.max(7, Math.round(nj.M * 0.8)), uj = ra(oj.r, tj), vj = nj.y, wj = [];
function xj(Jj, Kj, Lj, Mj) { return ua(uj, vj(Jj), pa(Mj, Jj) * nj.sx - Kj, nj.z0 + Kj * 0.5, nj.z0 + (pa(Lj, Jj) - qj) * sj - Kj); }
var yj = Math.max(oj.f[0][0], oj.w[0][0]);
wj.push(M(xj(yj, 0.004, oj.f, oj.w), true));
va([oj.f, oj.w], yj + 4, oj.yt, nj.passo * 1.2, []).forEach(function (Jj) { wj.push(xj(Jj, 0, oj.f, oj.w)); });
wj[wj.length - 1] = M(wj[wj.length - 1], true);
va([oj.lf, oj.lw], oj.yt, Math.max(qa(oj.lf, 0), qa(oj.lw, 0)), nj.passo * 0.5, []).forEach(function (Jj, Kj) { wj.push(M(xj(Kj ? Jj : Jj + 0.4, 0, oj.lf, oj.lw), Kj === 0)); });
var zj = Math.max(qa(oj.lf, 0), qa(oj.lw, 0)), Aj = pa(oj.lw, zj) * nj.sx, Bj = nj.z0 + (pa(oj.lf, zj) - qj) * sj, Cj = (nj.z0 + Bj) / 2, Dj = vj(kj.T) - vj(zj);
var Ej = nj.z0 + (Bj - nj.z0) * 0.34;
function Fj(Jj, Kj) { return Jj.map(function (Lj) { var Mj = t((Ej - Lj[2]) / (Ej - nj.z0 + 1e-9), 0, 1), Nj = t(1 - (Lj[0] / Aj) * (Lj[0] / Aj), 0, 1); return [Lj[0], Lj[1] + Dj * 0.75 * Mj * Kj * Kj * Nj, Lj[2]]; }); }
wj[wj.length - 1] = M(Fj(K(wj[wj.length - 1]), 1), false);
(mj.N > 20 ? [0.82, 0.55, 0.22] : [0.6]).forEach(function (Jj) { wj.push(Fj(ua(uj, vj(zj) + Dj * (1 - Jj * Jj), Aj * Jj, Ej + (nj.z0 - Ej) * Jj, Ej + (Bj - Ej) * Jj), Jj)); });
L(pj.m, wj); jj.push(pj);
if (lj.alavanca > 0.5) { var Gj = 0.62, Hj = 0, Ij; for (Ij = 0; Ij < uj.length; Ij++) if (uj[Ij][0] > 0.4 && uj[Ij][1] >= Gj) Hj = uj[Ij][0]; Ia(jj, -pa(oj.w, oj.yt - 30) * nj.sx * Gj, vj(oj.yt - 30), nj.z0 + (pa(oj.f, oj.yt - 30) - qj) * sj * Hj, mj); }
else Ja(jj, kj.bt ? nj.z0 + kj.bt[0] * sj : Cj, vj(kj.T) - 0.001, kj.bt ? kj.bt[1] * 0.001 : 0.021, mj);
}
function Ia(jj, kj, lj, mj, nj) {
var oj = ja("botao", "Alavanca de descarga", d);
T(oj.m, [[0.0165, -0.004], [0.0165, 0.002], [0.0145, 0.006], [0.0085, 0.009], [0.0085, 0.018], [0.0085, 0.028], [0, 0.03]], nj.n + 4, { c: [kj, lj, mj], eixo: [0, 0, 1] });
if (nj.N > 12) L(oj.m, [[0.011, 0.0045], [0.0075, 0.0085], [0, 0.0108], [-0.0085, 0.0092], [-0.018, 0.0066], [-0.034, 0.0052], [-0.048, 0.0054], [-0.054, 0.0068], [-0.0605, 0.0076], [-0.067, 0.0058], [-0.0695, 0.0025]].map(function (pj) { var qj = [], rj, sj = nj.N > 20 ? 10 : 6, tj; for (rj = 0; rj < sj; rj++) { tj = b * rj / sj; qj.push([kj + pj[0], lj + Math.sin(tj) * pj[1], mj + 0.03 - Math.cos(tj) * pj[1]]); } return qj; }));
jj.push(oj);
}
function Ja(jj, kj, lj, mj, nj) {
var oj = ja("botao", "Acionamento duplo", d), pj = mj / 0.021;
T(oj.m, [[mj, 0], [mj, 0.003], [mj - 0.002, 0.005], [0, 0.005]], nj.n + 4, { c: [0, lj, kj] });
if (nj.N > 12) { var qj = ja("botao-folga", "Folga do acionamento", Ih); T(qj.m, [[mj - 0.0032, 0], [mj - 0.0032, 0.0008], [0, 0.0008]], nj.n + 4, { c: [0, lj + 0.0048, kj] }); jj.push(qj); }
[-1, 1].forEach(function (rj) { Q(oj.m, { x0: rj > 0 ? 0.001 * pj : -0.0152 * pj, x1: rj > 0 ? 0.0152 * pj : -0.001 * pj, y0: lj + 0.004, y1: lj + 0.0075, z0: kj - 0.0128 * pj, z1: kj + 0.0128 * pj, r: 0.0012, rad: 0.009 * pj }, { k: 2, kv: 1 }); });
jj.push(oj);
}
function Ka(jj, kj, lj, mj, nj, oj, pj) {
if (!(kj.metais > 0.5)) return;
var qj = kj.Hb;
var rj = ja("ligacao", mj ? "Registro e engate flexível" : "Tubo de ligação", d, true), sj = kj.Al, tj = kj.Aa;
if (mj) {
ba(rj.m, [sj, tj, nj], lj);
var uj = t(sj, -pj * 0.4, pj * 0.4);
aa(rj.m, [[sj, tj + 0.012, nj + 0.022], [sj, tj + 0.05, nj + 0.012], [uj, qj - 0.05, nj + 0.01], [uj, qj + 0.012, nj + 0.03]], lj);
} else {
_(rj.m, [sj, tj, nj], [0, 0, 1], 0.03, 0.008, lj.n);
var vj = oj + 0.01;
W(rj.m, [[sj, tj, nj], [sj, tj, nj + 0.03], [0, tj, vj - 0.012]], 0.0185, lj.n, { rc: 0.02, arco: lj.arco });
var wj = ja("bolsa", "Bolsa de ligação", p, true);
T(wj.m, [[0.026, 0], [0.026, 0.016], [0.02, 0.02]], lj.n, { c: [0, tj, vj - 0.026], eixo: [0, 0, 1] });
jj.push(wj);
}
jj.push(rj);
}
function La(jj, kj, lj) {
var mj = jj.des > 0 && oa() ? oa().bacia(jj.des) : null;
if (mj && !!mj.cx === !!lj) return Da(mj, jj, kj, lj);
var nj = jj.L, oj = jj.C, pj = jj.Hb, qj = -jj.Ep, rj = kj.N, sj = [], tj = ja("louca", "Bacia", c), uj = [], vj;
function wj(gk) { if (!(jj.reto > 0.5)) return gk; var hk = {}, ik; for (ik in gk) hk[ik] = gk[ik]; hk.pF = (hk.pF || 2) * 1.9; hk.pB = (hk.pB || hk.pF) * 1.6; if (hk.af) hk.af = hk.af * 0.35; return hk; }
function xj(gk, hk, ik, jk, kk) { return ka(pj * gk, nj * hk, ik, jk, wj(kk), rj); }
var yj, zj, Aj;
if (lj) {
var Bj = oj + 0.015, Cj = { zW: qj, pF: 3, pB: 3 }, Dj = { zW: qj, pF: 2.6, pB: 3.2 }, Ej = { zW: qj, pF: 2.9, pB: 4, af: 0.16 };
uj.push(M(xj(0, 0.325, Bj * 0.817, Bj * 0.19, Cj), true));
uj.push(M(xj(0.07, 0.325, Bj * 0.817, Bj * 0.19, Cj), true));
uj.push(xj(0.072, 0.29, Bj * 0.7875, Bj * 0.56, Cj));
uj.push(xj(0.42, 0.25, Bj * 0.7875, Bj * 0.57, Cj));
uj.push(xj(0.52, 0.262, Bj * 0.84, Bj * 0.5, Dj));
uj.push(xj(0.59, 0.275, Bj * 0.903, Bj * 0.4, Dj));
uj.push(xj(0.7, 0.385, Bj * 0.945, Bj * 0.24, Dj));
uj.push(xj(0.765, 0.44, Bj * 0.966, Bj * 0.11, Ej));
uj.push(xj(0.868, 0.476, Bj * 0.988, 0.032, Ej));
yj = xj(0.9, 0.5, Bj, 0.02, Ej); uj.push(yj);
uj.push(xj(0.985, 0.5, Bj, 0.02, Ej));
uj.push(xj(0.997, 0.497, Bj - 0.003, 0.023, Ej));
Aj = xj(1, 0.49, Bj - 0.009, 0.03, Ej); uj.push(Aj);
zj = xj(1, 0.34, Bj * 0.905, Bj * 0.47, { zW: qj, pF: 2.3, pB: 2.6, af: 0.28 });
} else {
var Fj = oj * 0.196, Gj = { zW: qj + Fj, pF: 2.8, pB: 8, afB: 0.25 }, Hj = { zW: qj + Fj, pF: 2.3, pB: 3, afB: 0.44 };
uj.push(M(xj(0, 0.273, oj * 0.763, 0, Gj), true));
uj.push(M(xj(0.06, 0.27, oj * 0.763, 0, Gj), true));
uj.push(xj(0.062, 0.25, oj * 0.763, oj * 0.42, { zW: qj + Fj, pF: 2.8, pB: 3 }));
uj.push(xj(0.5, 0.222, oj * 0.763, oj * 0.45, { zW: qj + Fj, pF: 2.8, pB: 3 }));
uj.push(xj(0.56, 0.26, oj * 0.78, oj * 0.2, Hj));
uj.push(xj(0.6, 0.3, oj * 0.8, 0, Hj));
uj.push(xj(0.75, 0.43, oj * 0.92, 0, Hj));
uj.push(xj(0.858, 0.476, oj * 0.975, 0, Hj));
yj = xj(0.892, 0.5, oj * 0.99, 0, Hj); uj.push(yj);
uj.push(xj(0.985, 0.5, oj, 0, Hj));
uj.push(xj(0.997, 0.497, oj - 0.003, 0.003, Hj));
Aj = xj(1, 0.49, oj - 0.009, 0.009, Hj); uj.push(Aj);
zj = xj(1, 0.387, oj * 0.89, oj * 0.22, { zW: qj + Fj, pF: 2.1, pB: 2.1 });
}
uj.push(la(zj, Aj, -0.06, 0));
uj.push(la(ma(zj, 0.98), zj, 0, -0.012));
var Ij = G(zj), Jj = ma(zj, 0.32).map(function (gk) { return [gk[0], gk[1], gk[2] - (Ij[2] - qj) * 0.08]; });
uj.push(la(ma(zj, 0.86), zj, 0, -pj * 0.16));
uj.push(la(ma(zj, 0.6), zj, 0, -pj * 0.33).map(function (gk) { return [gk[0], gk[1], gk[2] - 0.02]; }));
uj.push(la(Jj, Jj, 0, -pj * 0.42));
L(tj.m, uj);
var Kj = lj ? qj : qj + oj * 0.196, Lj = lj ? oj + 0.015 : oj, Mj = nj * 0.125, Nj = pj;
var Oj = lj ? 0.62 : 0.45;
L(tj.m, [[0.055, 0.21, 0.085], [0.3, 0.18, 0.085], [0.55, 0.19, 0.085], [0.68, 0.12, 0.16], [0.78, 0.05, 0.29], [0.87, 0.03, 0.34]].map(function (gk) {
return ka(pj * gk[0], nj * gk[2], Lj * (gk[0] > 0.75 ? Oj + 0.1 : Oj), lj ? Lj * gk[1] : 0, { zW: Kj, pF: 3, pB: 4 }, Math.max(12, rj >> 1));
}));
var Pj = lj ? [[0.6, 0.45], [0.47, 0.67], [0.35, 0.6], [0.33, 0.32]] : [[0.55, 0.35], [0.42, 0.62], [0.22, 0.56], [0.18, 0.3]];
W(tj.m, Pj.map(function (gk) { return [0, Nj * gk[1], Kj + Lj * gk[0]]; }).concat([[0, Nj * 0.1, qj + jj.Ep], [0, 0.004, qj + jj.Ep]]), Mj, Math.max(8, kj.n - 4), { rc: Mj * 1.6, arco: Math.max(2, kj.arco - 1) });
var Qj = ja("agua", "Espelho d'água", "Água", true), Rj = pj * 0.62, Sj = la(ma(zj, 0.52), zj, 0, -pj * 0.38).map(function (gk) { return [gk[0], gk[1], gk[2] - 0.022]; });
L(Qj.m, [la(Sj, Sj, 0, Rj - Sj[0][1] - 0.004), la(Sj, Sj, 0, Rj - Sj[0][1])]);
sj.push(Qj);
[-1, 1].forEach(function (gk) { T(tj.m, [[0.011, 0], [0.011, 0.004], [0.008, 0.011], [0, 0.013]], Math.max(6, kj.n - 6), { c: [gk * nj * 0.26, pj * 0.04, lj ? qj + (oj + 0.015) * 0.3 : qj + oj * 0.4], eixo: [gk, 0.4, 0] }); });
sj.push(tj);
var Tj = lj ? ka(pj, nj * 0.49, oj + 0.012, jj.Pc + 0.04, wj({ zW: qj, pF: 2.35, pB: 3.2, af: 0.16 }), rj) : ma(Aj, 0.995);
Tj = Tj.map(function (gk) { return [gk[0], pj, gk[2]]; });
var Uj = zj.map(function (gk) { return [gk[0], pj, gk[2]]; }), Vj = lj ? qj + jj.Pc + 0.05 : qj + oj * 0.2 + 0.03;
na(sj, Tj, Uj, jj.aberta > 0.5, kj, [pj, Vj]);
if (lj) {
var Wj = ja("caixa", "Caixa acoplada", c), Xj = jj.Ht, Yj = jj.Pc, Zj = Math.min(0.054, (Xj - pj) * 0.15), _j = qj + 0.015;
var $j = kj.k + 1;
L(Wj.m, [M(O(pj + 0.004, 0, _j + Yj / 2, nj * 0.44, Yj / 2 - 0.004, 0.028, $j), true), O(pj + 0.012, 0, _j + Yj / 2, nj * 0.445, Yj / 2, 0.03, $j),
O(Xj - Zj - 0.01, 0, _j + Yj / 2, nj * 0.49, Yj / 2, 0.035, $j), M(O(Xj - Zj, 0, _j + Yj / 2, nj * 0.488, Yj / 2 - 0.002, 0.034, $j), true)]);
Q(Wj.m, { x0: -nj * 0.52, x1: nj * 0.52, y0: Xj - Zj, y1: Xj, z0: _j - 0.003, z1: _j + Yj + 0.027, r: Math.min(0.016, Zj * 0.4), rad: 0.04 }, { k: Math.max(1, kj.k - 1), kv: Math.max(1, kj.kv - 1) });
sj.push(Wj);
var ak = _j + (Yj + 0.027) / 2;
if (jj.alavanca > 0.5) {
var bk = ja("botao", "Alavanca de descarga", d), ck = -nj * 0.34, dk = Xj - Zj - 0.055, ek = _j + Yj;
_(bk.m, [ck, dk, ek - 0.002], [0, 0, 1], 0.019, 0.01, kj.n);
W(bk.m, [[ck, dk, ek], [ck, dk, ek + 0.022], [ck + 0.062, dk - 0.004, ek + 0.022]], 0.0065, 5, { rc: 0.008, arco: 2 });
sj.push(bk);
} else {
var fk = ja("botao", "Acionamento duplo", d);
T(fk.m, [[0.021, 0], [0.021, 0.003], [0.019, 0.005], [0, 0.005]], kj.n + 4, { c: [0, Xj - 0.001, ak] });
Q(fk.m, { x0: -0.017, x1: -0.0015, y0: Xj + 0.003, y1: Xj + 0.0065, z0: ak - 0.014, z1: ak + 0.014, r: 0.0012, rad: 0.009 }, { k: 2, kv: 1 });
Q(fk.m, { x0: 0.0015, x1: 0.017, y0: Xj + 0.003, y1: Xj + 0.0065, z0: ak - 0.014, z1: ak + 0.014, r: 0.0012, rad: 0.009 }, { k: 2, kv: 1 });
sj.push(fk);
}
}
Ka(sj, jj, kj, lj, qj, qj + oj * 0.196, nj);
return sj;
}
function Ma(jj, kj, lj, mj, nj, oj, pj) {
var qj = pj.N, rj = { zW: oj, pF: 2.3, pB: 8 }, sj = [];
function tj(zj, Aj, Bj, Cj, Dj) { return ka(zj, Aj, Bj, Cj, Dj || rj, qj); }
[1, 0.92, 0.8, 0.62, 0.4, 0.2, 0].forEach(function (zj) {
var Aj = Math.sqrt(1 - zj * zj), Bj = mj - nj * 0.3 - nj * 0.7 * zj;
sj.push(tj(Bj, kj * (0.19 + 0.31 * Aj), lj * (0.66 + 0.34 * Aj), lj * 0.22 * (1 - Aj), { zW: oj, pF: 2.3 + 0.1 * zj, pB: 4 + 4 * Aj }));
});
sj.push(tj(mj - 0.016, kj * 0.5, lj, 0));
sj.push(tj(mj - 0.0075, kj * 0.5 - 0.0022, lj - 0.0022, 0.001));
sj.push(tj(mj - 0.002, kj * 0.5 - 0.0065, lj - 0.0065, 0.003));
var uj = tj(mj, kj * 0.5 - 0.0125, lj - 0.0125, 0.006); sj.push(uj);
var vj = tj(mj, kj * 0.415, lj * 0.93, lj * 0.23, { zW: oj, pF: 2.2, pB: 2.6 });
sj.push(la(vj, uj, -0.05, 0));
sj.push(la(ma(vj, 0.985), vj, 0, -0.01));
var wj = G(vj), xj = (oj + lj * 0.37) - wj[2];
function yj(zj, Aj, Bj) { return la(ma(vj, zj), vj, 0, Aj).map(function (Cj) { return [Cj[0], Cj[1], Cj[2] + xj * Bj]; }); }
sj.push(yj(0.9, -nj * 0.35, 0.3));
sj.push(yj(0.62, -nj * 0.68, 0.7));
sj.push(yj(0.2, -nj + 0.022, 1));
L(jj, sj);
return { yFundo: mj - nj + 0.022, zValv: oj + lj * 0.37, y0: mj - nj };
}
function Na(jj, kj, lj, mj, nj, oj, pj, qj) {
var rj = pj.N, sj = { zW: lj, pF: 2.4, pB: 6 };
function tj(vj, wj, xj) { return ka(vj, nj * wj, xj, kj * 0.245, sj, rj); }
if (oj) {
var uj = mj - 0.3;
L(jj, [tj(uj, 1.4, kj * 0.5), tj(uj + 0.008, 1.55, kj * 0.53), tj(uj + 0.06, 1.68, kj * 0.56), tj(mj - 0.12, 1.95, kj * 0.6), tj(mj, 2.3, kj * 0.65)]);
return;
}
if (qj) { L(jj, [M(tj(0, 1.27, kj * 0.56), true), tj(0.012, 1.36, kj * 0.58), tj(mj * 0.82, 1.36, kj * 0.58), tj(mj, 1.55, kj * 0.65)]); return; }
L(jj, [M(tj(0, 1.52, kj * 0.59), true), tj(0.02, 1.52, kj * 0.59), tj(0.06, 1.25, kj * 0.57), tj(mj * 0.35, 0.975, kj * 0.56), tj(mj * 0.8, 1.15, kj * 0.6), tj(mj, 1.45, kj * 0.65)]);
}
function Oa(jj, kj, lj) {
var mj = kj.length, nj, oj, pj = false, qj = lj ? G(kj) : null, rj = jj[0], sj = jj[1];
if (lj) { var tj = Math.sqrt((rj - qj[0]) * (rj - qj[0]) + (sj - qj[2]) * (sj - qj[2])) || 1; rj += (rj - qj[0]) / tj * lj; sj += (sj - qj[2]) / tj * lj; }
for (nj = 0, oj = mj - 1; nj < mj; oj = nj++) if ((kj[nj][2] > sj) !== (kj[oj][2] > sj) && rj < (kj[oj][0] - kj[nj][0]) * (sj - kj[nj][2]) / (kj[oj][2] - kj[nj][2]) + kj[nj][0]) pj = !pj;
return pj;
}
function Pa(jj, kj, lj) {
for (var mj = 0; mj < jj.length; mj++) if (Oa([kj, lj], jj[mj], 0)) {
if (!mj) return jj[0][0][1];
var nj = 0, oj = 1, pj, qj; for (pj = 0; pj < 6; pj++) { qj = (nj + oj) / 2; if (Oa([kj, lj], la(jj[mj - 1], jj[mj], qj, 0), 0)) oj = qj; else nj = qj; }
return jj[mj - 1][0][1] + (jj[mj][0][1] - jj[mj - 1][0][1]) * oj;
}
return null;
}
function Qa(jj, kj, lj, mj, nj, oj) {
var pj = G(kj.map(function (sj) { return [sj[0], sj[1], 0]; }));
function qj(sj, tj) { return kj.map(function (uj) { var vj = uj[0] - pj[0], wj = uj[1] - pj[1], xj = Math.sqrt(vj * vj + wj * wj) || 1, yj = uj[0] - vj / xj * tj, zj = uj[1] - wj / xj * tj; return nj === "x" ? [sj, zj, yj] : [yj, zj, sj]; }); }
var rj = Math.abs(oj);
return L(jj, [M(qj(lj, 0), true), qj(mj - oj, 0), qj(mj - oj * 0.3, rj * 0.3), M(qj(mj, rj), true)]);
}
function Ra(jj, kj, lj) {
var mj = jj[0] * Math.SQRT1_2, nj = jj[2] * kj, oj = jj[1], pj = [[0, 0]], qj, rj;
var sj = 2 * mj - oj, tj = 2 * nj * nj - sj * sj, uj = tj > 0 ? (sj + Math.sqrt(tj)) / 2 : 0, vj = 2 * mj - uj;
if (nj < 1 || uj >= mj || uj <= 0) { uj = 0; vj = 2 * mj; }
var wj = Math.round(lj * 0.3), xj = Math.round(lj * 0.1), yj = lj - wj - xj;
for (qj = 1; qj <= wj; qj++) pj.push([mj * qj / wj, mj * qj / wj]);
for (qj = 1; qj <= xj; qj++) pj.push([mj + (vj - mj) * qj / xj, mj + (uj - mj) * qj / xj]);
rj = Math.atan2(uj, vj - oj);
for (qj = 1; qj <= yj; qj++) { if (uj > 0) pj.push([oj + Math.cos(rj * (1 - qj / yj)) * nj, Math.sin(rj * (1 - qj / yj)) * nj]); else pj.push([2 * mj, 0]); }
return pj;
}
function Sa(jj, kj, lj) {
var mj = lj.N > 20 ? 0 : (lj.N > 12 ? 1 : 2), nj = Ca(jj, mj), oj = mj === 0 ? (nj.gm ? 56 : 36) : (mj === 1 ? 22 : 14), pj = oj / 2, qj = [10, 22, 50][mj], rj = [], sj = ja("louca", "Lavatório", c);
var tj = kj.W, uj = kj.P, vj = kj.Hb, wj = -uj / 2, xj = tj / 2 / qa(nj.w, 1), yj = uj / qa(nj.f, 1), zj = uj / qa(nj.r, 0), Aj = kj.Hc / nj.C;
var Bj = Math.min(qa(nj.f, 0), qa(nj.w, 0)), Cj = ra(nj.r, pj), Dj = sa(nj.k, pj), Ej = qa(nj.w, 1), Fj = pa(nj.w, Bj), Gj = 6;
function Hj(uk) { return vj - uk * Aj; }
function Ij(uk) { return wj + uk * zj; }
function Jj(uk, vk) { return nj.el ? -pa(nj.el, (uk - wj) / zj) * Aj * (nj.ea ? 1 - Math.pow(t(Math.abs(vk) / (tj * 0.5 * qa(nj.r, 1) / Ej) / u(nj.ew, 0.92), 0, 1), nj.ea) : 1) : 0; }
function Kj(uk, vk) { return nj.el && vk > 0 ? uk.map(function (wk) { return [wk[0], wk[1] + Jj(wk[2], wk[0]) * vk, wk[2]]; }) : uk; }
var Lj = 6; nj.w.forEach(function (uk) { if (uk[1] >= Ej * 0.985) Lj = Math.max(Lj, uk[0]); });
function Mj(uk) {
if (nj.cn) return null;
var vk = uk <= Lj ? 1 : t((pa(nj.w, uk) - Fj) / (Ej - Fj), 0, 1);
return ta(Dj, Cj, vk * vk * (3 - 2 * vk));
}
function Nj(uk, vk) {
if (nj.cn) { var wk = Ra(nj.cn, Math.sqrt(Math.max(0, 1 - Math.pow(t(uk / nj.cn[2] * 1.12, 0, 1), 2))), pj).map(function (Bk) { return [Bk[0] / qa(nj.r, 0), Bk[1] / Ej]; }); return ua(wk, Hj(uk), tj / 2 - vk, wj, wj + uj - vk); }
var xk = ua(Mj(uk), Hj(uk), pa(nj.w, uk) * xj - vk, wj + pa(nj.t, uk) * zj + vk, wj + pa(nj.f, uk) * yj - vk);
if (nj.gm && mj === 0 && uk > 16) {
var yk = G(xk), zk = nj.gm[0], Ak = nj.gm[1] * 0.001 * Math.min(1, (uk - 16) / 8) * (pa(nj.w, uk) / Ej);
xk = xk.map(function (Bk, Ck) { var Dk = Ck <= pj ? Ck : oj - Ck, Ek = Bk[2] > wj + 0.1 * uj ? Math.pow(Math.abs(Math.cos(Math.PI * Dk * zk / oj)), 5) : 0, Fk = Math.sqrt(Bk[0] * Bk[0] + (Bk[2] - yk[2]) * (Bk[2] - yk[2])) || 1; return [Bk[0] - Bk[0] / Fk * Ak * Ek, Bk[1], Bk[2] - (Bk[2] - yk[2]) / Fk * Ak * Ek]; });
}
return xk;
}
var Oj = nj.cn ? [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (uk) { return Bj * (mj ? (mj === 1 ? 0.5 * uk : uk > 2 ? 9 : 0.5 * uk) : uk / 8); }).filter(function (uk) { return uk <= Bj; }) : va([nj.f, nj.t, nj.w], 0, Bj, qj, nj.q || []), Pj = [], Qj = [];
if (Oj[0] < 0.5) Oj[0] = Gj;
Oj = Oj.filter(function (uk, vk) { return vk === 0 || uk > Gj + 1; });
for (var Rj = Oj.length - 1; Rj >= 0; Rj--) { var Sj = Kj(Nj(Oj[Rj], 0), 1 - t((Oj[Rj] - Gj) / 60, 0, 1)); Pj.push(Nj(Oj[Rj], 0)); Qj.push(M(Sj, Rj === Oj.length - 1 || (nj.q || []).indexOf(Oj[Rj]) >= 0)); }
function Tj(uk, vk) { var wk = Nj(Gj, vk); return wk.map(function (xk) { return [xk[0], Hj(uk), xk[2]]; }); }
Qj.push(Kj(Tj(1.8, 0.0017), 1), Kj(Tj(0, Gj * 0.001), 1));
function Uj(uk, vk, wk) { var xk = nj.cn ? Cj : ra(uk, pj), yk = qa(uk, 1); return ua(xk, Hj(vk), yk * xj * Ej / qa(nj.r, 1) - wk, Ij(ya(uk, 0)) + wk, Ij(qa(uk, 0)) - wk); }
var Vj = 0;
if (nj.dk) { Vj = u(nj.dp, 0); Qj.push(M(Kj(Uj(nj.dk, 0, 0), 1), Vj > 3), Kj(Uj(nj.dk, Vj, 0.0035), 1)); }
var Wj, Xj = Bj - 14, Yj = Ij(nj.u);
if (nj.cn) { var Zj = nj.ci * zj; Wj = []; for (Rj = 0; Rj < oj; Rj++) { var _j = b * Rj / oj; Wj.push([Math.sin(_j) * Zj, Hj(0), Ij(nj.cn[1]) + Math.cos(_j) * Zj]); } }
else Wj = Uj(nj.i, Vj, 0);
if (mj < 2) Qj.push(Kj(la(Qj[Qj.length - 1].p || Qj[Qj.length - 1], Wj, 0.94, 0), 0));
var $j = []; for (Rj = 0; Rj < oj; Rj++) { var ak = b * Rj / oj; $j.push([Math.sin(ak) * 0.034, Hj(Vj), Yj + Math.cos(ak) * 0.034]); }
var bk = nj.pi || [[0.012, 0.03], [0.05, 0.16], [0.13, 0.4], [0.28, 0.66], [0.52, 0.87], [0.8, 0.965]], ck = [], dk = 0;
if (mj === 2) bk = [bk[1], bk[3]];
var ek = Pj.slice().reverse(), fk = Oj;
function gk(uk) { for (var vk = 1; vk < fk.length - 1 && fk[vk] < uk; vk++); return la(ek[vk - 1], ek[vk], t((uk - fk[vk - 1]) / (fk[vk] - fk[vk - 1]), 0, 1), 0); }
bk.forEach(function (uk) {
var vk = Vj + (Xj - Vj) * uk[1], wk = gk(vk), xk = Math.max(dk, uk[0]), yk;
for (;;) { yk = la(Wj, $j, xk, 0); if (xk >= 1 || yk.every(function (zk) { return Oa([zk[0], zk[2]], wk, 0.009); })) break; xk = Math.min(1, xk + 0.03); }
dk = xk; ck.push(yk.map(function (zk) { return [zk[0], Hj(vk), zk[2]]; }));
});
var hk = Jj(Ij(ya(nj.i, 0)), 0);
if (!nj.cn && hk > 1e-4) Wj = Kj(Wj, 1);
Qj.push(Wj); Qj = Qj.concat(ck);
Qj.push($j.map(function (uk) { return [uk[0], Hj(Xj), uk[2]]; }));
L(sj.m, Qj); rj.push(sj);
var ik = Hj(Xj), jk = Hj(Bj);
if (nj.es) {
var kk = nj.es.map(function (uk) { return [uk[0] * xj, Hj(uk[1])]; }), lk = kk.slice(1).reverse().map(function (uk) { return [-uk[0], uk[1]]; }).concat(kk[0][0] > 0 ? [[-kk[0][0], kk[0][1]]] : []);
Qa(sj.m, lk.concat(kk), wj + 0.0005, wj + nj.ee * zj, "z", 0.006);
if (nj.ab) [-1, 1].forEach(function (uk) { var vk = nj.ab.map(function (yk) { return [Ij(yk[0]), Hj(yk[1])]; }), wk = tj / 2 - 0.002, xk = tj / 2 - 0.036; Qa(sj.m, vk, uk * xk, uk * wk, "x", uk * 0.004); });
if (nj.gm) Xa(sj.m, nj, { sx: xj, y: Hj, z: wj + nj.ee * zj, n: lj.n, nv: mj });
}
if (nj.C - Bj > 8) T(sj.m, [[0.024, -0.004], [0.0225, (nj.C - Bj) * Aj]], lj.n, { c: [0, jk, Yj], eixo: [0, -1, 0] });
if (nj.ld && ck.length > 1) Ta(rj, sj, ck[Math.min(1, ck.length - 2)], ck[Math.min(2, ck.length - 1)], nj.ld === 2, lj);
var mk = kj.semColuna > 0.5 ? null : oa().coluna(kj.colDes);
if (!mk && !(kj.semColuna > 0.5)) { var nk = ja("coluna", kj.suspenso > 0.5 ? "Coluna suspensa" : "Coluna", c); Na(nk.m, uj, wj, jk + 0.012, kj.Rc, kj.suspenso > 0.5, lj, kj.reta > 0.5); rj.push(nk); }
if (mk) rj.push.apply(rj, Va(mk, nj, kj, lj, { fora: Pj, zW: wj, sx: xj, sr: zj, y: Hj, yB: jk, M: pj, nv: mj }));
var ok = !nj.tn, pk = ok ? 0 : u(nj.tn[1], 0) * xj, qk = ok ? wj : Ij(nj.tn[0]), rk = ok ? Hj(0) : Ua(sj.m, pk, qk) || Hj(0);
if (!(kj.metais > 0.5)) ea(rj, [[0, ik + 0.0005, Yj, 0.0215]].concat(ok ? [] : (pk ? [[pk, rk + 0.0008, qk, 0.0165], [-pk, rk + 0.0008, qk, 0.0165]] : [[0, rk + 0.0008, qk, 0.0175]])), lj, Ih);
else {
var sk = ok || kj.Aa > vj + 0.05, tk = ja("metais", sk ? "Torneira de parede, válvula e sifão" : "Misturador, válvula, sifão e engates", d, true);
if (sk) Ya(tk.m, kj.Af / 2, kj.Aa, wj, Yj, lj);
else ca(tk.m, [pk, rk, qk], 0.15, Math.max(0.09, Math.min(Yj - qk + 0.03, 0.16)), lj, true);
da(tk.m, [0, ik + 0.004, Yj], 0.021, jk - 0.02, lj);
fa(rj, [0, ik + 0.004, Yj], 0.021, lj);
ha(tk.m, [0, jk - 0.02, Yj], [0, kj.Ea, wj], lj);
if (!sk) [-1, 1].forEach(function (uk) {
var vk = uk * kj.Af / 2;
ba(tk.m, [vk, kj.Aa, wj], lj);
aa(tk.m, [[vk, kj.Aa + 0.012, wj + 0.022], [vk, kj.Aa + 0.06, wj + 0.03], [pk + uk * 0.012, vj - kj.Hc * 0.6, qk], [pk + uk * 0.012, vj - 0.02, qk]], lj);
});
rj.push(tk);
}
if (Kh()) rj.forEach(function (uk) { if (uk.id === "louca" || uk.id === "coluna" && uk.material === c) li(uk, 40); else uk.semSombra = true; });
return rj;
}
function Ta(jj, kj, lj, mj, nj, oj) {
var pj = nj ? 0 : lj.length / 2, qj = lj[pj], rj = mj[pj], sj = [0, (qj[1] + rj[1]) / 2, (qj[2] + rj[2]) / 2], tj = B([0, Math.abs(rj[2] - qj[2]), Math.abs(qj[1] - rj[1]) * (nj ? -1 : 1)]), uj = oj.N > 20 ? 16 : 8, vj = ja("ladrao", "Furo do ladrão", Ih);
T(kj.m, [[0.0135, -0.002], [0.0135, 0.0008], [0.0105, 0.0024], [0.0078, 0.0024]], uj, { c: sj, eixo: tj });
T(vj.m, [[0.0078, 0], [0.0072, 0.0008]], uj, { c: [0, sj[1] + tj[1] * 0.0022, sj[2] + tj[2] * 0.0022], eixo: tj });
jj.push(vj);
}
function Ua(jj, kj, lj) {
var mj = jj.v, nj = jj.f, oj, pj = -1e9;
for (oj = 0; oj < nj.length; oj += 3) {
var qj = nj[oj] * 3, rj = nj[oj + 1] * 3, sj = nj[oj + 2] * 3, tj = (mj[rj + 2] - mj[sj + 2]) * (mj[qj] - mj[sj]) + (mj[sj] - mj[rj]) * (mj[qj + 2] - mj[sj + 2]); if (Math.abs(tj) < 1e-12) continue;
var uj = ((mj[rj + 2] - mj[sj + 2]) * (kj - mj[sj]) + (mj[sj] - mj[rj]) * (lj - mj[sj + 2])) / tj, vj = ((mj[sj + 2] - mj[qj + 2]) * (kj - mj[sj]) + (mj[qj] - mj[sj]) * (lj - mj[sj + 2])) / tj;
if (uj >= -1e-6 && vj >= -1e-6 && uj + vj <= 1.000001) pj = Math.max(pj, uj * mj[qj + 1] + vj * mj[rj + 1] + (1 - uj - vj) * mj[sj + 1]);
}
return pj > -1e8 ? pj : null;
}
function Va(jj, kj, lj, mj, nj) {
if (jj.metal) return Wa(jj, kj, lj, mj, nj);
var oj = jj.s ? Math.max(jj.h[0], jj.h[1]) : 650, pj = jj.s ? oj / jj.h[1] : oj, qj = jj.s ? oj / jj.h[0] : oj, rj = { pag: jj.pag, k: jj.k, pl: jj.pl, s: jj.s, h: jj.h };
rj.f = jj.f.map(function (Fj) { return [Fj[0] * pj, Fj[1]]; }); rj.w = jj.w.map(function (Fj) { return [Fj[0] * qj, Fj[1]]; });
rj = Ca(rj, nj.nv);
var sj = Math.max(6, Math.round(nj.M * 0.8)), tj = rj.pl ? ra(rj.pl, sj) : sa(rj.k, sj), uj, vj = [], wj;
uj = ja("coluna", rj.s ? "Coluna suspensa" : "Coluna", c);
var xj = nj.zW + (rj.s ? 0.0005 : u(kj.cd, 100) * nj.sr), yj = rj.s ? 0 : oj;
function zj(Fj, Gj) { return ua(tj, 0, pa(rj.w, Fj) * 0.001 - Gj, xj + (rj.s ? 0 : Gj), xj + pa(rj.f, Fj) * 0.001 - Gj); }
var Aj = zj(yj, 0), Bj = 1e9;
Aj = Aj.map(function (Fj) { var Gj = Pa(nj.fora, Fj[0], Fj[2]); if (Gj == null) Gj = nj.yB; Bj = Math.min(Bj, Gj); return [Fj[0], Gj + 0.003, Fj[2]]; });
for (wj = 1; wj < sj; wj++) { var Cj = Math.min(Aj[wj][1], Aj[2 * sj - wj][1]); Aj[wj][1] = Aj[2 * sj - wj][1] = Cj; }
var Dj = ma(Aj, 0.86).map(function (Fj) { return [Fj[0], Math.min(nj.yB, Bj) - 0.004, Fj[2]]; });
var Ej = va([rj.f, rj.w], 0, oj, [13, 28, 90][nj.nv], []);
if (rj.s) {
vj = [Dj, Aj]; Bj -= 0.004;
Ej.forEach(function (Fj) {
if (Fj <= 0) { vj.push(zj(0, 0).map(function (Ij) { return [Ij[0], Bj, Ij[2]]; })); return; }
var Gj = zj(Fj, 0), Hj = xj + pa(rj.f, Fj) * 0.001;
vj.push(Gj.map(function (Ij) { var Jj = t((Ij[2] - xj) / (Hj - xj), 0, 1); return [Ij[0], Bj - Fj / oj * (rj.h[0] + (rj.h[1] - rj.h[0]) * Jj) * 0.001, Ij[2]]; }));
});
vj.reverse(); vj[0] = M(vj[0], false);
} else {
Bj -= 0.004;
vj.push(M(zj(0, 0.002), true));
Ej.forEach(function (Fj) { var Gj = zj(Fj, 0), Hj = Fj <= 0 ? 0.003 : Fj / oj * Bj; vj.push(Gj.map(function (Ij) { return [Ij[0], Hj, Ij[2]]; })); });
vj.push(Aj, Dj);
}
L(uj.m, vj);
return [uj];
}
function Wa(jj, kj, lj, mj, nj) {
var oj = ja("coluna", "Toalheiro com pernas de metal", d), pj = nj.zW + jj.perna[0] * nj.sr, qj = jj.perna[1] * nj.sx, rj = jj.perna[2] * 0.001, sj = nj.y(100), tj = nj.y(jj.trav[0]), uj = jj.barra, vj = Math.max(6, mj.n - 5);
[-1, 1].forEach(function (wj) {
T(oj.m, [[jj.pe[0] * 0.001, 0], [jj.pe[0] * 0.001, 0.004], [rj + 0.003, jj.pe[1] * 0.001], [rj, jj.pe[1] * 0.001 + 0.002], [rj, sj + 0.004]], vj, { c: [wj * qj, 0, pj] });
T(oj.m, [[rj + 0.004, -0.011], [rj + 0.0055, -0.009], [rj + 0.0055, 0.009], [rj + 0.004, 0.011]], vj, { c: [wj * qj, tj, pj] });
var xj = lj.W / 2 - 0.006, yj = uj[2] * nj.sx, zj = nj.zW + uj[0] * nj.sr, Aj = nj.zW + uj[1] * nj.sr, Bj = nj.y(uj[3]), Cj = nj.y(94);
W(oj.m, [[wj * xj, Cj, zj], [wj * (xj + 0.012), Cj, zj], [wj * yj, Bj, zj], [wj * yj, Bj, Aj], [wj * (xj + 0.012), Cj, Aj], [wj * xj, Cj, Aj]], uj[4] * 0.001, Math.max(6, vj - 4), { rc: 0.012, arco: mj.arco });
});
W(oj.m, [[-qj, tj, pj], [qj, tj, pj]], jj.trav[1] * 0.001, vj, { rc: 0 });
return [oj];
}
function Xa(jj, kj, lj) {
var mj, nj = lj.nv === 0 ? 7 : 3, oj = lj.y(-420), pj = 0.082, qj = lj.nv === 0 ? 8 : 5;
for (mj = 0; mj < nj; mj++) {
var rj = (mj / (nj - 1) - 0.5) * Math.PI * 0.92, sj = Math.cos(rj), tj = Math.sin(rj), uj = [];
[[0.14, 0.006], [0.5, 0.016], [0.86, 0.021], [1, 0.012], [1.04, 0.003]].forEach(function (vj) { var wj = [], xj, yj, zj = pj * vj[0]; for (xj = 0; xj < qj; xj++) { yj = b * xj / qj; var Aj = Math.cos(yj) * vj[1] * 0.72, Bj = Math.sin(yj) * vj[1] * 0.5; wj.push([(tj * zj + sj * Aj), oj + sj * zj - tj * Aj, lj.z + Bj]); } uj.push(wj); });
L(jj, uj);
}
[-1, 1].forEach(function (vj) { [[158, 9], [136, 5]].forEach(function (wj) { if (lj.nv < 2) W(jj, [[vj * wj[0] * lj.sx, lj.y(0), lj.z - 0.001], [vj * wj[0] * lj.sx, lj.y(wj[1] > 6 ? -372 : -400), lj.z - 0.001]], wj[1] * 0.001, Math.max(6, lj.n - 6), { rc: 0 }); }); });
if (lj.nv === 0) [-1, 1].forEach(function (vj) { T(jj, [[0.02, 0], [0.018, 0.007], [0.012, 0.004], [0.007, 0.009], [0, 0.01]], 12, { c: [vj * 138 * lj.sx, lj.y(-392), lj.z - 0.001], eixo: [0, 0, 1] }); });
}
function Ya(jj, kj, lj, mj, nj, oj) {
_(jj, [kj, lj, mj], [0, 0, 1], 0.028, 0.008, oj.n);
W(jj, [[kj, lj, mj], [kj, lj, mj + 0.035], [0, lj, nj], [0, lj - 0.035, nj + 0.004]], 0.011, Math.max(8, oj.n - 4), { rc: 0.022, arco: oj.arco });
T(jj, [[0.012, 0], [0.012, 0.022], [0.008, 0.026], [0, 0.027]], oj.n, { c: [kj, lj, mj + 0.025], eixo: [0, 1, 0] });
return jj;
}
function Za(jj, kj) {
var lj = jj.des > 0 && oa() ? oa().lav(jj.des) : null;
if (lj) return Sa(lj, jj, kj);
var mj = jj.W, nj = jj.P, oj = jj.Hb, pj = jj.Hc, qj = -nj / 2, rj = [], sj = ja("louca", "Lavatório", c);
var tj = Ma(sj.m, mj, nj, oj, pj, qj, kj);
if (jj.costas > 0.01) R(sj.m, { x0: -mj * 0.45, x1: mj * 0.45, y0: oj - pj, y1: oj - pj + jj.costas, z0: qj + 0.001, z1: qj + 0.03, r: 0.01, rad: mj * 0.4 }, kj);
rj.push(sj);
if (!(jj.semColuna > 0.5)) {
var uj = ja("coluna", jj.suspenso > 0.5 ? "Coluna suspensa" : "Coluna", c);
Na(uj.m, nj, qj, tj.y0 + 0.012, jj.Rc, jj.suspenso > 0.5, kj, jj.reta > 0.5);
rj.push(uj);
}
if (!(jj.metais > 0.5)) ea(rj, [[0, tj.yFundo + 0.0005, tj.zValv, 0.022], [0, oj - 0.0004, qj + nj * 0.13, 0.0175]], kj);
if (jj.metais > 0.5) {
var vj = jj.Aa > oj + 0.05;
var wj = ja("metais", vj ? "Torneira de parede, válvula e sifão" : "Misturador, válvula, sifão e engates", d, true), xj = qj + nj * 0.13;
if (vj) Ya(wj.m, jj.Af / 2, jj.Aa, qj, tj.zValv, kj);
else ca(wj.m, [0, oj, xj], 0.15, Math.max(0.09, tj.zValv - xj + 0.03), kj, true);
da(wj.m, [0, tj.yFundo + 0.004, tj.zValv], 0.021, tj.y0 - 0.02, kj);
fa(rj, [0, tj.yFundo + 0.004, tj.zValv], 0.021, kj);
ha(wj.m, [0, tj.y0 - 0.02, tj.zValv], [0, jj.Ea, qj], kj);
if (!vj) [-1, 1].forEach(function (yj) {
var zj = yj * jj.Af / 2;
ba(wj.m, [zj, jj.Aa, qj], kj);
aa(wj.m, [[zj, jj.Aa + 0.012, qj + 0.022], [zj, jj.Aa + 0.06, qj + 0.03], [yj * 0.012, oj - pj * 0.6, xj], [yj * 0.012, oj - 0.02, xj]], kj);
});
rj.push(wj);
}
return rj;
}
var _a = { 10129: { rec: [320, 320], pag: 45 }, 76107: { rec: [460, 330], pag: 45 }, 76117: { rec: [445, 295], pag: 46 }, 10119: { rec: [350, 260], pag: 46 } };
var $a = {};
function ab(jj) {
var kj = a.BimAcabVis, lj = a.MarmorariaDados, mj = null;
if (!kj || !kj.registrar || $a[jj]) return;
$a[jj] = 1;
if (kj.porNome && kj.porNome(jj)) return;
((lj && lj.pedras) || []).forEach(function (nj) { if (!mj && nj.nome === jj) mj = nj.render; });
kj.registrar([{ id: "marm-" + String(jj).toLowerCase().replace(/[^a-z0-9]+/g, "-"), rotulo: jj, grupo: "pedra", cor: (mj && mj.cor) || "#cccccc", slug: (mj && mj.slug) || "", rug: (mj && mj.rug) || 0.2, met: 0 }]);
}
function bb(jj) {
var kj = [];
jj.forEach(function (lj) { var mj = kj[kj.length - 1]; if (!mj || Math.abs(mj[0] - lj[0]) + Math.abs(mj[1] - lj[2]) > 0.0007) kj.push([lj[0], lj[2]]); });
if (kj.length > 1 && Math.abs(kj[0][0] - kj[kj.length - 1][0]) + Math.abs(kj[0][1] - kj[kj.length - 1][1]) <= 0.0007) kj.pop();
return Kh().chapa.virado(kj);
}
function cb(jj) {
var kj = jj.length;
function lj(mj, nj) { var oj = nj[0] - mj[0], pj = nj[1] - mj[1], qj = Math.sqrt(oj * oj + pj * pj) || 1; return [oj / qj, pj / qj]; }
return jj.map(function (mj, nj) { var oj = lj(jj[(nj + kj - 1) % kj], mj), pj = lj(mj, jj[(nj + 1) % kj]), qj = oj[1] + pj[1], rj = -oj[0] - pj[0], sj = Math.sqrt(qj * qj + rj * rj) || 1; return [qj / sj, rj / sj]; });
}
function db(jj, kj, lj, mj, nj) {
var oj = Kh().chapa, pj = nj > 0 ? [[0, nj], [-nj * 0.29, nj * 0.29], [-nj, 0], [-mj, 0]] : [[0, 0], [-mj, 0]], qj = [], rj, sj, tj, uj;
for (tj = 0; tj < kj.length; tj++) {
qj.push([]);
for (uj = 0; uj < pj.length; uj++) {
var vj = jj.v.length / 3, wj = kj[tj], xj = lj[tj];
for (rj = 0; rj < wj.length; rj++) { var yj = xj ? xj[rj] : null; jj.v.push(wj[rj][0] + (yj ? yj[0] * pj[uj][1] : 0), pj[uj][0], wj[rj][1] + (yj ? yj[1] * pj[uj][1] : 0)); }
qj[tj].push(vj);
}
}
[0, pj.length - 1].forEach(function (Dj) {
var Ej = [], Fj = [], Gj = [];
for (tj = 0; tj < kj.length; tj++) { var Hj = []; for (rj = 0; rj < kj[tj].length; rj++) { var Ij = (qj[tj][Dj] + rj) * 3; Hj.push(Ej.length); Ej.push([jj.v[Ij], jj.v[Ij + 2]]); Fj.push(qj[tj][Dj] + rj); } Gj.push(Hj); }
oj.triangular(Ej, Gj[0], Gj.slice(1)).forEach(function (Jj) { if (Dj) jj.f.push(Fj[Jj[0]], Fj[Jj[1]], Fj[Jj[2]]); else jj.f.push(Fj[Jj[0]], Fj[Jj[2]], Fj[Jj[1]]); });
});
for (tj = 0; tj < kj.length; tj++) for (uj = 0; uj + 1 < pj.length; uj++) for (rj = 0; rj < kj[tj].length; rj++) {
sj = (rj + 1) % kj[tj].length;
var zj = qj[tj][uj] + rj, Aj = qj[tj][uj] + sj, Bj = qj[tj][uj + 1] + rj, Cj = qj[tj][uj + 1] + sj;
if (!tj) jj.f.push(zj, Aj, Cj, zj, Cj, Bj); else jj.f.push(zj, Cj, Aj, zj, Bj, Cj);
}
}
function eb(jj, kj, lj, mj, nj, oj, pj) {
if (lj - kj < 0.002 || nj - mj < 0.002 || pj - oj < 0.002) return;
var qj = jj.v.length / 3;
jj.v.push(kj, mj, oj, lj, mj, oj, lj, mj, pj, kj, mj, pj, kj, nj, oj, lj, nj, oj, lj, nj, pj, kj, nj, pj);
[0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6, 0, 4, 5, 0, 5, 1, 1, 5, 6, 1, 6, 2, 2, 6, 7, 2, 7, 3, 3, 7, 4, 3, 4, 0].forEach(function (rj) { jj.f.push(qj + rj); });
}
function fb(jj, kj, lj, mj) { var nj = [], oj; for (oj = 0; oj < mj; oj++) { var pj = b * oj / mj; nj.push([jj + Math.cos(pj) * lj, kj + Math.sin(pj) * lj]); } return nj; }
function gb(jj, kj, lj, mj) {
var nj = t(u(kj.pdE, 0.02), 0.01, 0.06), oj = Math.max(0, u(kj.pdF, 0)), pj = Math.max(0, u(kj.pdS, 0)), qj = mj.N > 20, rj = kj.pdB > 0.5 && qj ? Math.min(0.004, nj * 0.4) : 0;
var sj = String(kj.pedraOutra || "").replace(/^\s+|\s+$/g, "") || String(kj.pedra || "Branco Dallas"), tj = -Math.max(u(kj.Dp, 0), kj.P / 2 + 0.02), uj = tj + t(u(kj.pdP, 0.55), 0.25, 1.2), vj = 0, wj = 0, xj, yj = lj.torneira;
if (lj.corte) lj.corte.forEach(function (Lj) { vj = Math.max(vj, Math.abs(Lj[0])); wj = Math.max(wj, Lj[1]); });
if (lj.modo === "b") uj = Math.max(uj, wj + 0.05);
else if (lj.modo === "m") { uj = Math.max(lj.semi.zn + 0.03, Math.min(uj, lj.semi.zf)); vj = lj.semi.xm; }
else { uj = Math.max(uj, kj.P / 2 + 0.02); vj = Math.max(vj, u(kj.W, kj.L) / 2 - 0.01); }
var zj = t(u(kj.pdC, 1.2), 0.3, 6), Aj = u(kj.pdX, 0) > 0 ? kj.pdX : zj / 2, Bj = -Aj, Cj = Bj + zj;
Bj = Math.min(Bj, -(vj + 0.03)); Cj = Math.max(Cj, vj + 0.03);
var Dj = [[Bj, tj], [Cj, tj], [Cj, uj]], Ej = [false, false, true];
if (lj.modo === "m") { Dj.push([lj.semi.xm, uj], [lj.semi.xm, lj.semi.zn], [-lj.semi.xm, lj.semi.zn], [-lj.semi.xm, uj]); Ej.push(true, false, false, true); }
Dj.push([Bj, uj]); Ej.push(true);
var Fj = [Dj], Gj = [Ej.map(function (Lj) { return Lj ? [0, -1] : null; })], Hj = Math.max(12, mj.n);
if (lj.modo === "s" || lj.modo === "b") { Fj.push(lj.corte); Gj.push(lj.modo === "b" ? cb(lj.corte) : null); }
else if (lj.modo === "a") { Fj.push(fb(lj.valvula[0], lj.valvula[1], 0.0225, Hj)); Gj.push(null); }
if (yj != null) {
yj = Math.max(yj, tj + (oj > 0 ? nj : 0) + 0.022);
var Ij = 1e9; if (lj.corte) lj.corte.forEach(function (Lj) { if (Math.abs(Lj[0]) < 0.03) Ij = Math.min(Ij, Lj[1]); });
if (lj.modo === "m") Ij = lj.semi.zn;
if (yj + 0.0175 < Ij - 0.004 && !(lj.modo === "a" && Math.abs(yj - lj.valvula[1]) < 0.045)) { Fj.push(fb(0, yj, 0.0175, Hj)); Gj.push(null); }
}
var Jj = ja("pedra", "Bancada de pedra", sj, true);
db(Jj.m, Fj, Gj, nj, rj);
if (pj > nj + 0.005) {
if (lj.modo === "m") { eb(Jj.m, Bj, -lj.semi.xm, -pj, -nj, uj - nj, uj); eb(Jj.m, lj.semi.xm, Cj, -pj, -nj, uj - nj, uj); }
else eb(Jj.m, Bj, Cj, -pj, -nj, uj - nj, uj);
}
if (oj > 0.005) eb(Jj.m, Bj, Cj, 0, oj, tj, tj + nj);
for (xj = 0; xj < Jj.m.v.length; xj++) Jj.m.v[xj] = Math.round(Jj.m.v[xj] * 1e6) / 1e6;
ab(sj);
var Kj = lj.modo === "b" ? lj.topo + nj : 0;
if (Kj) jj.forEach(function (Lj) { var Mj = Lj.m.v, Nj; for (Nj = 1; Nj < Mj.length; Nj += 3) Mj[Nj] -= Kj; });
li(Jj, 15); Jj.semSombra = true; Jj.foto = false;
jj.push(Jj);
return { desce: Kj, zt: yj };
}
function hb(jj, kj) {
var lj = jj.des > 0 && oa() ? oa().cuba(jj.des) : null;
if (lj) return jb(lj, jj, kj);
var mj = jj.W, nj = jj.P, oj = jj.Hc, pj = Math.max(jj.Ea, 0.1), qj = [], rj = ja("louca", "Cuba", c), sj = Math.round(jj.modelo || 0), tj = kj.N;
var uj = jj.ret > 0.5 ? (sj === 1 ? 4.5 : 9) : 2.15, vj = -nj / 2, wj, xj, yj = 0, zj;
function Aj(Qj, Rj, Sj, Tj, Uj) { return ka(Qj, Rj, Sj, Tj, { zW: vj, pF: Uj || uj, pB: Uj || uj }, tj); }
if (sj === 1) {
xj = 0.008;
var Bj = Aj(xj, mj / 2 - 0.03, nj - 0.03, 0.03);
L(rj.m, [M(Aj(0, mj / 2, nj, 0), true), Aj(0.005, mj / 2 - 0.002, nj - 0.002, 0.002), Aj(xj, mj / 2 - 0.008, nj - 0.008, 0.008), Bj,
la(ma(Bj, 0.98), Bj, 0, -0.012), la(ma(Bj, 0.93), Bj, 0, -oj * 0.45), la(ma(Bj, 0.7), Bj, 0, -oj * 0.85), la(ma(Bj, 0.3), Bj, 0, -oj + 0.008)]);
zj = -oj + 0.012; wj = -oj;
} else {
var Cj = sj === 2 ? -oj * 0.55 : 0;
xj = oj + Cj; wj = Cj;
var Dj = jj.ret > 0.5, Ej = Aj(xj, Dj ? mj / 2 - 0.022 : mj * 0.41, nj - (Dj ? 0.022 : 0.032), 0.11, Dj ? 8 : 2.1);
var Fj = Aj(xj, mj / 2 - 0.008, nj - 0.008, 0.008);
Fj = Aj(xj, mj / 2 - 0.014, nj - 0.014, 0.014);
if (Dj) L(rj.m, [M(Aj(wj, mj * 0.465, nj * 0.965, nj * 0.035), true), Aj(wj + 0.006, mj * 0.478, nj * 0.977, nj * 0.023), Aj(xj - 0.006, mj / 2, nj, 0), Aj(xj - 0.002, mj / 2 - 0.0015, nj - 0.0015, 0.0015), Fj,
la(Ej, Fj, -0.08, 0), la(ma(Ej, 0.985), Ej, 0, -0.008), la(ma(Ej, 0.95), Ej, 0, -(oj - 0.02) * 0.6), la(ma(Ej, 0.8), Ej, 0, -(oj - 0.02) * 0.95), la(ma(Ej, 0.22), Ej, 0, -(oj - 0.018))]);
else L(rj.m, [M(Aj(wj, mj * 0.405, nj * 0.91, nj * 0.09), true), Aj(wj + 0.004, mj * 0.432, nj * 0.93, nj * 0.07), Aj(wj + 0.018, mj * 0.466, nj * 0.965, nj * 0.035), Aj(wj + oj * 0.42, mj * 0.497, nj * 0.997, nj * 0.003),
Aj(xj - 0.03, mj / 2, nj, 0), Aj(xj - 0.012, mj / 2 - 0.0015, nj - 0.0015, 0.0015), Aj(xj - 0.004, mj / 2 - 0.006, nj - 0.006, 0.006), Fj,
la(Ej, Fj, -0.08, 0), la(ma(Ej, 0.98), Ej, 0, -0.01), la(ma(Ej, 0.9), Ej, 0, -(oj - 0.02) * 0.5), la(ma(Ej, 0.55), Ej, 0, -(oj - 0.02) * 0.92), la(ma(Ej, 0.22), Ej, 0, -(oj - 0.018))]);
yj = G(Ej)[2]; zj = wj + 0.018;
if (!(jj.metais > 0.5)) ea(qj, [[0, zj + 0.0005, yj, 0.022]].concat(Cj ? [] : [[0, xj - 0.0004, vj + Math.min(0.08, nj * 0.2), 0.0175]]), kj);
if (!Cj) ga(qj, rj, la(ma(Ej, 0.98), Ej, 0, -0.01), la(ma(Ej, 0.9), Ej, 0, -(oj - 0.02) * 0.5), 0.45, kj);
}
qj.push(rj);
var Gj = null, Hj = null;
if (jj.pd > 0.5 && Kh()) {
var Ij = _a[parseInt(jj.cod, 10)], Jj = Ij ? "b" : (sj === 1 ? "s" : (sj === 2 ? "m" : "a")), Kj = null;
if (Jj === "s") Kj = bb(Aj(0, mj / 2 - 0.026, nj - 0.026, 0.026));
else if (Jj === "b") {
var Lj = Ij.rec[0] / 2000, Mj = Ij.rec[1] / 1000;
Kj = bb(ka(0, Lj, nj / 2 + Mj / 2, nj / 2 - Mj / 2, { zW: vj, pF: jj.ret > 0.5 ? 9 : 2.15, pB: jj.ret > 0.5 ? 9 : 2.15 }, tj));
}
Gj = gb(qj, jj, { modo: Jj, corte: Kj, semi: Jj === "m" ? { xm: mj * 0.45, zn: -nj / 2 + 0.02, zf: nj * 0.2 } : null, valvula: [0, yj], topo: xj,
torneira: sj === 1 && !(jj.parede > 0.5) ? (u(jj.Dp, 0) > nj / 2 ? Math.max(vj - 0.05, -u(jj.Dp, 0) + 0.03) : vj - 0.05) : null }, kj);
Hj = Gj.zt; zj -= Gj.desce; wj -= Gj.desce;
}
if (jj.metais > 0.5) {
var Nj = sj === 1 ? (u(jj.Dp, 0) > nj / 2 ? Math.max(vj - 0.05, -u(jj.Dp, 0) + 0.03) : vj - 0.05) : vj + Math.min(0.08, nj * 0.2), Oj = sj === 1 ? 0 : xj, Pj = sj === 1 ? 0.18 : Math.max(0.16, oj * 1.2);
if (Hj != null) Nj = Hj;
kb(qj, jj, { zB: vj, zT: Nj, yT: Oj, alt: Pj, zv: yj, yF: zj, yb: wj }, kj);
}
return qj;
}
function ib(jj, kj, lj, mj) {
var nj, oj = jj.v, pj = 0; for (nj = lj; nj + 2 < jj.f.length; nj += 3) { var qj = jj.f[nj] * 3, rj = jj.f[nj + 1] * 3, sj = jj.f[nj + 2] * 3; pj += (oj[rj + 2] - oj[qj + 2]) * (oj[sj] - oj[qj]) - (oj[rj] - oj[qj]) * (oj[sj + 2] - oj[qj + 2]); }
if (pj * mj < 0) for (nj = kj; nj + 2 < jj.f.length; nj += 3) { var tj = jj.f[nj + 1]; jj.f[nj + 1] = jj.f[nj + 2]; jj.f[nj + 2] = tj; }
}
function jb(jj, kj, lj) {
var mj = !!jj.gira, nj = mj ? kj.P : kj.W, oj = mj ? kj.W : kj.P, pj = lj.N > 20 ? 0 : (lj.N > 12 ? 1 : 2), qj = Ca(jj, pj), rj = [56, 36, 14][pj], sj = rj / 2, tj = [], uj = ja("louca", "Cuba", c);
var vj = qa(qj.w, 1), wj = nj / 2 / qa(qj.r, 1), xj = nj / 2 / vj, yj = oj / qa(qj.r, 0), zj = oj / qa(qj.f, 1), Aj = kj.Hc / qj.C, Bj = -oj / 2, Cj = 5, Dj = Math.min(qa(qj.f, 0), qa(qj.w, 0)), Ej = pa(qj.w, Dj), Fj = ra(qj.r, sj), Gj = sa(qj.k, sj), Hj, Ij;
function Jj(Pk) { return (qj.tp - Pk) * Aj; }
function Kj(Pk) { return Bj + Pk * yj; }
function Lj(Pk, Qk, Rk) { return ua(ra(Pk, sj), Jj(Qk), qa(Pk, 1) * wj - Rk, Kj(ya(Pk, 0)) + Rk, Kj(qa(Pk, 0)) - Rk); }
function Mj(Pk, Qk) { var Rk = qj.pr ? 1 : t((pa(qj.w, Pk) - Ej) / (vj - Ej), 0, 1); return ua(qj.pr ? Fj : ta(Gj, Fj, Rk * Rk * (3 - 2 * Rk)), Jj(Pk), pa(qj.w, Pk) * xj - Qk, Bj + pa(qj.t, Pk) * yj + Qk, Bj + pa(qj.f, Pk) * zj - Qk); }
var Nj = [], Oj, Pj = [];
if (qj.sc) {
for (Hj = qj.sc.length - 1; Hj >= 0; Hj--) { Pj.push(M(Lj(qj.sc[Hj][1], qj.sc[Hj][0], 0), true)); Nj.push([qj.sc[Hj][0], Lj(qj.sc[Hj][1], qj.sc[Hj][0], 0)]); }
Oj = [qj.sc[0][0] - 0.4, Cj];
} else Oj = va([qj.f, qj.t, qj.w], Cj, Dj, [9, 20, 46][pj], qj.q || []).reverse();
Oj.forEach(function (Pk, Qk) { var Rk = Mj(Pk, 0); Nj.push([Pk, Rk]); Pj.push(M(Rk, Qk === 0 || (qj.q || []).indexOf(Pk) >= 0)); });
function Qj(Pk, Qk) { return Mj(Cj, Qk).map(function (Rk) { return [Rk[0], Jj(Pk), Rk[2]]; }); }
Pj.push(Qj(2.5, 0.0007), Qj(0.7, 0.0025), Qj(0, Cj * 0.001));
var Rj = 0, Sj, Tj, Uj = [], Vj = Dj - (qj.bc ? 9 : 14), Wj = Kj(qj.u), Xj = 0;
if (qj.dk) { Rj = qj.dp; Pj.push(M(Lj(qj.dk, 0, 0), true), Lj(qj.dk, Rj, 0.0035)); }
var Yj = (function () { var Pk = 1e9, Qk = Lj(qj.i, Rj, 0), Rk = Pj[Pj.length - 1].p || Pj[Pj.length - 1]; Rk.forEach(function (Sk, Tk) { if (Math.abs(Sk[2]) > 1e-6 && Tk === rj / 2) Pk = Qk[Tk][2] - Sk[2]; }); return Math.max(0.0015, Math.min(u(qj.ri, 5) * 0.001, Pk * 0.75)); })();
Sj = Lj(qj.i, Rj + Yj * 1000, 0);
if (pj < 2) Pj.push(Lj(qj.i, Rj, -Yj), Lj(qj.i, Rj + Yj * 134, -Yj * 0.5), Lj(qj.i, Rj + Yj * 500, -Yj * 0.134)); else Pj.push(Lj(qj.i, Rj, 0));
Pj.push(Sj);
function Zj(Pk) { for (var Qk = Nj.length - 1; Qk > 1 && Nj[Qk - 1][0] < Pk; Qk--); var Rk = Nj[Qk], Sk = Nj[Qk - 1]; return Sk[0] - Rk[0] < 0.01 ? Sk[1] : la(Rk[1], Sk[1], t((Pk - Rk[0]) / (Sk[0] - Rk[0]), 0, 1), 0); }
if (qj.rp || qj.cv) {
var _j;
if (qj.rp) {
var $j = ya(qj.rp, 0), ak = qj.rp.filter(function (Pk) { return Pk[1] > 0 || Pk[0] > $j; }).map(function (Pk) { return [Pk[0], Pk[2]]; });
_j = Lj(qj.rp, 0, 0).map(function (Pk) { return [Pk[0], Jj(pa(ak, (Pk[2] - Bj) / yj)), Pk[2]]; });
if (pj < 2) Pj.push(la(Sj, _j, 0.5, 0));
} else {
qj.cv.forEach(function (Pk, Qk) { if (pj === 2 && Qk % 3) return; _j = Sj.map(function (Rk) { return [Rk[0] * Pk[0], Jj(Rj + (Vj - Rj) * Pk[1]), Rk[2] + (Rk[2] < 0 ? 1 : -1) * 0.004 * Pk[1]]; }); if (Qk < qj.cv.length - 1) Pj.push(_j); });
}
var bk = 0; _j.forEach(function (Pk) { bk = Math.max(bk, Math.abs(Pk[0])); }); _j.forEach(function (Pk) { Pk[1] -= 0.0005 * (1 - Math.abs(Pk[0]) / bk); });
L(uj.m, Pj.concat([_j]), { fim: false });
ib(uj.m, 0, uj.m.f.length - 3 * rj, -1);
var ck = uj.m.v.length / 3, dk = uj.m.f.length; _j.forEach(function (Pk) { uj.m.v.push(Pk[0], Pk[1], Pk[2]); });
for (Hj = 0; Hj < sj; Hj++) { var ek = ck + Hj, fk = ck + Hj + 1, gk = ck + (rj - Hj) % rj, hk = ck + rj - Hj - 1; uj.m.f.push(ek, hk, fk, ek, gk, hk); }
ib(uj.m, dk, dk, 1);
}
if (qj.rp) {
var ik = ja("furos-louca", "Fresta da válvula oculta", Ih), jk = qj.rp[1], kk = jk[1] * wj * 0.985, lk = Kj(jk[0]), mk = Jj(jk[2]), nk = B([0, lk - Kj(ya(qj.i, 0)), Jj(0) - mk]);
function pf0(Pk, Qk, Rk) { return [Qk, mk + (Jj(0) - mk) * Pk + nk[1] * Rk, lk + (Kj(ya(qj.i, 0)) - lk) * Pk + nk[2] * Rk]; }
[0.0012, 0.0004].forEach(function (Pk) { ik.m.v = ik.m.v.concat(pf0(0.004, -kk, Pk), pf0(0.004, kk, Pk), pf0(0.1, kk, Pk), pf0(0.1, -kk, Pk)); });
ik.m.f = [0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6]; for (Hj = 0; Hj < 4; Hj++) { Ij = (Hj + 1) % 4; ik.m.f.push(Hj, Hj + 4, Ij, Ij, Hj + 4, Ij + 4); }
tj.push(ik); Vj = jk[2]; Wj = lk + 0.012;
} else if (!qj.cv) {
Tj = []; for (Hj = 0; Hj < rj; Hj++) { var ok = b * Hj / rj; Tj.push([Math.sin(ok) * 0.033, 0, Wj + Math.cos(ok) * 0.033]); }
var pk = qj.j ? Lj(qj.j, 0, 0) : null, qk = qj.pi || [[0.012, 0.03], [0.05, 0.16], [0.13, 0.4], [0.28, 0.66], [0.52, 0.87], [0.8, 0.965]], rk = [];
if (pk) { qk.forEach(function (Pk) { rk.push([Sj, pk, Pk[0], Pk[1] * qj.jv]); }); rk.push([Sj, pk, 0.985, qj.jv * 0.993], [pk, Tj, 0.05, qj.jv + 0.012], [pk, Tj, 0.55, 0.985]); }
else qk.forEach(function (Pk) { rk.push([Sj, Tj, Pk[0], Pk[1]]); });
if (pj === 2) rk = rk.filter(function (Pk, Qk) { return pk ? Qk === 0 || Qk === rk.length - 2 : Qk % 3 === 1; });
rk.forEach(function (Pk) {
var Qk = Rj + Yj * 1000, Rk = Qk + (Vj - Qk) * Pk[3], Sk = Zj(Rk), Tk = pk ? Pk[2] : Math.max(Xj, Pk[2]), Uk;
for (;;) { Uk = la(Pk[0], Pk[1], Tk, 0); if (Tk >= 1 || Uk.every(function (Vk) { return Oa([Vk[0], Vk[2]], Sk, 0.007); })) break; Tk = Math.min(1, Tk + 0.03); }
Xj = Tk; Uj.push(Uk.map(function (Vk) { return [Vk[0], Jj(Rk), Vk[2]]; }));
});
L(uj.m, Pj.concat(Uj, [Tj.map(function (Pk) { return [Pk[0], Jj(Vj), Pk[2]]; })]));
}
tj.push(uj);
if (qj.C - Dj > 5) T(uj.m, [[(qj.bc || [32])[0] * 0.001, -0.006], [(qj.bc || [32])[0] * 0.001, 0], [(qj.bc || [0, 30])[1] * 0.001, (qj.C - Dj) * Aj]], lj.n, { c: [0, Jj(Dj), Wj], eixo: [0, -1, 0] });
if (qj.ld && Uj.length > 1) Ta(tj, uj, Uj[u(qj.la, 1)], Uj[u(qj.la, 1) + 1] || Uj[1], qj.ld === 2, lj);
if (mj) tj.forEach(function (Pk) { var Qk = Pk.m.v, Rk; for (Ij = 0; Ij < Qk.length; Ij += 3) { Rk = Qk[Ij]; Qk[Ij] = Qk[Ij + 2]; Qk[Ij + 2] = -Rk; } });
var sk = mj ? Wj : 0, tk = mj ? 0 : Wj, uk = Jj(Vj), vk = Jj(qj.dk ? Rj : 0), wk = qj.tn ? Kj(qj.tn[0]) : 0, xk = null, yk = Jj(qj.C);
var zk = -kj.P / 2, Ak = !qj.tn && !(kj.parede > 0.5) ? (u(kj.Dp, 0) > kj.P / 2 ? Math.max(zk - 0.05, -u(kj.Dp, 0) + 0.03) : zk - 0.05) : null;
if (kj.pd > 0.5 && Kh()) {
var Bk = _a[jj.cod], Ck = Bk ? "b" : (qj.sc ? "m" : (qj.tp < qj.C ? "s" : "a")), Dk = null, Ek = null;
if (Ck === "s") Dk = bb(Mj(qj.tp + 0.004 / Aj, -0.004));
else if (Ck === "b") {
var Fk = bb(Lj(qj.i, 0, 0)), Gk = 1e9, Hk = -1e9, Ik = 1e9, Jk = -1e9;
Fk.forEach(function (Pk) { Gk = Math.min(Gk, Pk[0]); Hk = Math.max(Hk, Pk[0]); Ik = Math.min(Ik, Pk[1]); Jk = Math.max(Jk, Pk[1]); });
var Kk = Bk.rec[0] * wj / (Hk - Gk), Lk = Bk.rec[1] * yj / (Jk - Ik);
Dk = Fk.map(function (Pk) { return [(Pk[0] - (Gk + Hk) / 2) * Kk + (Gk + Hk) / 2, (Pk[1] - (Ik + Jk) / 2) * Lk + (Ik + Jk) / 2]; });
} else if (Ck === "m") Ek = { xm: qj.sc[0][1][1][1] * wj + 0.004, zn: Kj(qj.sc[0][1][0][0]) - 0.004, zf: Kj(qj.sc[0][1][2][0]) };
if (mj && Dk) Dk = Kh().chapa.virado(Dk.map(function (Pk) { return [Pk[1], -Pk[0]]; }));
xk = gb(tj, kj, { modo: Ck, corte: Dk, semi: Ek, valvula: [sk, tk], topo: Jj(0), torneira: Ak }, lj);
uk -= xk.desce; yk -= xk.desce;
}
if (!(kj.metais > 0.5)) { if (!qj.rp) ea(tj, [[sk, uk + 0.0005, tk, 0.0215]].concat(qj.tn && !qj.fo ? [[0, vk + 0.0006, wk, 0.0175]] : []), lj, Ih); }
else {
var Mk = -kj.P / 2, Nk = !qj.tn, Ok = Nk ? (u(kj.Dp, 0) > kj.P / 2 ? Math.max(Mk - 0.05, -u(kj.Dp, 0) + 0.03) : Mk - 0.05) : wk;
if (Nk && xk && xk.zt != null) Ok = xk.zt;
kb(tj, kj, { zB: Mk, zT: Ok, yT: Nk ? 0 : vk, alt: Nk ? Math.max(0.18, Jj(0) - (xk ? xk.desce : 0) + 0.13) : 0.16, zv: tk, xv: sk, yF: uk, yb: yk, oculta: !!qj.rp }, lj);
}
if (Kh()) tj.forEach(function (Pk) { if (Pk.id === "louca") li(Pk, 40); else Pk.semSombra = true; });
return tj;
}
function kb(jj, kj, lj, mj) {
var nj = ja("metais", "Torneira, válvula e sifão", d, true), oj = lj.zB, pj = lj.zT, qj = lj.yT, rj = lj.alt, sj = lj.zv, tj = lj.xv || 0, uj = lj.yF, vj = lj.yb, wj = kj.P, xj = Math.max(kj.Ea, 0.1);
var yj = { N: Math.min(mj.N, 16), n: Math.min(mj.n, 8), arco: Math.min(mj.arco, 2), k: mj.k, kv: mj.kv }, zj = { N: mj.N, n: Math.min(mj.n, 12), arco: Math.min(mj.arco, 3), k: mj.k, kv: mj.kv, R: mj.R };
if (kj.parede > 0.5) {
var Aj = u(kj.Af, 0.2) / 2, Bj = u(kj.Aw, 0.22), Cj = Math.min(oj - 0.02, -u(kj.Dp, 0.275));
Ya(nj.m, Aj, Bj, Cj, sj, zj);
if (kj.quente > 0.5) { _(nj.m, [-Aj, Bj, Cj], [0, 0, 1], 0.028, 0.008, zj.n); W(nj.m, [[-Aj, Bj, Cj], [-Aj, Bj, Cj + 0.035], [0, Bj, sj]], 0.011, Math.max(8, zj.n - 4), { rc: 0.022, arco: zj.arco }); }
}
else ca(nj.m, [0, qj, pj], rj, Math.max(0.1, sj - pj + 0.02), zj, true);
if (lj.oculta) T(nj.m, [[0.021, -0.002], [0.021, 0.006], [0.016, 0.008], [0.016, 0.03]], yj.n, { c: [tj, vj, sj], eixo: [0, -1, 0] });
else {
da(nj.m, [tj, uj + 0.003, sj], 0.021, vj - 0.03, yj);
fa(jj, [tj, uj + 0.003, sj], 0.021, mj);
}
var Dj = -xj, Ej = sj + 0.05, Fj = u(kj.Dp, 0) > wj / 2, Gj = Fj ? -u(kj.Dp, 0) : 0;
if (vj - 0.03 > Dj + 0.07) {
var Hj = { N: mj.N, n: Math.min(mj.n, 10), arco: Math.min(mj.arco, 2), k: mj.k, kv: mj.kv };
W(nj.m, [[tj, vj - 0.03, sj], [tj, Dj + 0.075, sj], [tj, Dj + 0.06, Ej]], 0.0155, Hj.n, { rc: 0.02, arco: Hj.arco });
ha(nj.m, [tj, Dj + 0.06, Ej], [0, Dj, Gj], Hj, !Fj);
} else W(nj.m, [[tj, vj - 0.03, sj], [tj, Dj, sj], [0, Dj, Gj]], 0.0155, mj.n, { rc: 0.02, arco: mj.arco });
jj.push(nj);
}
function lb(jj, kj) {
if (kj <= jj[0][0]) return jj[0][1];
for (var lj = 1; lj < jj.length; lj++) if (kj <= jj[lj][0]) return jj[lj - 1][1] + (jj[lj][1] - jj[lj - 1][1]) * (kj - jj[lj - 1][0]) / (jj[lj][0] - jj[lj - 1][0]);
return jj[jj.length - 1][1];
}
function mb(jj, kj, lj) {
var mj = kj.W, nj = kj.P, oj = kj.H, pj = mj * 1000 / jj.B, qj = nj * 1000 / jj.A,
rj = jj.C / 1000, sj = jj.aba / 1000, tj = -nj / 2, uj = lj.N, vj = [], wj = ja("louca", "Tanque", c);
var xj = oj - rj, yj = mj / 2, zj = jj.in, Aj = lj.N > 20;
function Bj(wk, xk, yk, zk, Ak, Bk, Ck) { return ka(wk, xk, yk, zk, { zW: tj, pF: Ak, pB: Bk, afB: Ck || 0 }, uj); }
var Cj = {}, Dj = [];
function Ej(wk) { return jj.recuo ? lb(jj.recuo, wk) * qj / 1000 + 0.004 : 0.004; }
if (jj.recuo) jj.recuo.forEach(function (wk) { if (wk[0] >= jj.aba && wk[0] <= jj.C) Cj[wk[0]] = 1; });
jj.fr.concat(jj.lado).forEach(function (wk) { if (wk[0] >= jj.aba && wk[0] <= jj.C) Cj[wk[0]] = 1; });
Cj[jj.aba] = 1; Cj[jj.C] = 1; Cj[jj.C - 12] = 1;
Object.keys(Cj).map(Number).sort(function (wk, xk) { return xk - wk; }).forEach(function (wk) {
var xk = wk === jj.C ? (jj.pe || 10) : 0;
Dj.push(Bj(oj - wk / 1000, lb(jj.lado, wk) * pj / 1000 - xk / 1000, lb(jj.fr, wk) * qj / 1000 - xk / 1000, Ej(wk), wk === jj.aba ? 4.5 : (jj.quina || 4.5), 9));
});
Dj[0] = M(Dj[0], true);
var Fj = lb(jj.fr, 0) * qj / 1000;
Dj.push(M(Bj(oj - sj + 0.003, yj - 0.004, Fj - 0.004, 0.001, 5, 12), true), Bj(oj - sj + 0.008, yj, Fj, 0, 5, 40), Bj(oj - 0.008, yj, Fj + 0.001, 0, 5, 40), Bj(oj - 0.002, yj - 0.003, Fj - 0.003, 0.002, 5, 40), M(Bj(oj, yj - 0.009, Fj - 0.009, 0.006, 5, 12), true));
var Gj = zj.hf * pj / 1000, Hj = zj.hb * pj / 1000, Ij = 1 - Hj / Gj, Jj = zj.db * qj / 1000, Kj = zj.df * qj / 1000, Lj = zj.rb ? 2.6 : 5, Mj = jj.C - 45;
function Nj(wk) { return Math.min(zj.df, lb(jj.fr, wk) - 20); }
var Oj = {}; [0, 8, 25, 50, 90, 150, 210, 260].concat(jj.fr.map(function (wk) { return wk[0]; })).forEach(function (wk) { if (wk < Mj - 25) Oj[wk] = 1; });
var Pj = Object.keys(Oj).map(Number).sort(function (wk, xk) { return wk - xk; }).concat([Mj - 14, Mj]);
var Qj = Pj.map(function (wk) { return [wk, wk ? Nj(wk) - (wk >= Mj ? 25 : 0) : zj.df + 4]; });
Qj.forEach(function (wk, xk) {
var yk = wk[0], zk = xk === Qj.length - 1, Ak = Math.min(zj.hf, lb(jj.lado, yk) - 20) * pj / 1000 - (zk ? 0.014 : 0);
var Bk = jj.recuo ? Math.max(Jj, Ej(yk) + 0.016) : Jj;
Dj.push(Bj(oj - yk / 1000, Ak + (xk ? 0 : 0.005), wk[1] * qj / 1000, Bk + (zk ? 0.012 : (xk ? 0 : -0.005)), 5, Lj, Ij));
});
L(wj.m, Dj);
vj.push(wj);
var Rj = ja("esfregador", "Esfregador", c), Sj = Aj ? jj.es[2] : Math.ceil(jj.es[2] / 2), Tj, Uj;
function Vj(wk) {
var xk = 1; while (xk < Qj.length - 2 && Qj[xk][1] > wk) xk++;
var yk = Qj[xk - 1], zk = Qj[xk];
return yk[0] + (zk[0] - yk[0]) * Math.max(0, Math.min(1, (yk[1] - wk) / (yk[1] - zk[1] || 1)));
}
var Wj = jj.es[0], Xj = Math.min(jj.es[1], Qj[0][1] - 14), Yj = 7, Zj = Aj ? [-1, -0.88, -0.6, 0, 0.6, 0.88, 1] : [-1, -0.6, 0, 0.6, 1], _j = 0.0058;
for (Tj = 0; Tj < Sj; Tj++) {
var $j = Wj + (Xj - Wj) * Tj / Math.max(1, Sj - 1), ak = [];
for (Uj = 0; Uj < Zj.length; Uj++) {
var bk = Zj[Uj], ck = $j + Yj * (1 - bk * bk), dk = Vj(ck), ek = Math.min(zj.hf, lb(jj.lado, dk) - 20) * pj / 1000, fk = Math.pow(1 - Math.pow(Math.abs(bk) * 0.93, 5), 0.2);
var gk = jj.recuo ? Math.max(Jj, Ej(dk) + 0.016) : Jj, hk = ck * qj / 1000, ik = (hk + gk) / 2;
ak.push([bk * 0.93 * ek, oj - dk / 1000 + 0.0022, tj + ik + (hk - ik) * fk - 0.0022]);
}
W(Rj.m, ak, _j, 5, { rc: 0 });
}
vj.push(Rj);
var jk = ja("furos-fixacao", "Furos de fixação", j), kk = Aj ? 16 : 8;
function lk(wk, xk, yk) {
var zk = yk.slice().reverse().map(function (Ak) { var Bk = tj + Ak[1] * qj / 1000; return O(oj - Ak[0] / 1000, (wk + xk) / 2, (tj + Bk) / 2, (xk - wk) / 2, (Bk - tj) / 2, 0.005, 2); });
L(wj.m, zk);
}
if (jj.apoio) {
[-1, 1].forEach(function (wk) {
lk(wk > 0 ? yj - 0.036 : -yj + 0.004, wk > 0 ? yj - 0.004 : -yj + 0.036, jj.apoio);
T(jk.m, [[0.007, 0], [0.006, 0.001]], kk, { c: [wk * (yj - 0.0039), oj - 0.082, tj + 0.03], eixo: [wk, 0, 0] });
});
} else {
Q(wj.m, { x0: -yj + 0.006, x1: yj - 0.006, y0: xj, y1: oj - sj + 0.004, z0: tj, z1: tj + 0.024, r: 0.006, rad: 0.008 }, lj);
if (jj.orelha) [-1, 1].forEach(function (wk) { lk(wk > 0 ? yj - 0.03 : -yj + 0.006, wk > 0 ? yj - 0.006 : -yj + 0.03, jj.orelha); });
(jj.parafusos || [[jj.C - 45, 28]]).forEach(function (wk) {
var xk = jj.orelha ? lb(jj.orelha, wk[0]) * qj / 1000 : 0.024;
[-1, 1].forEach(function (yk) { T(jk.m, [[0.007, 0], [0.006, 0.001]], kk, { c: [yk * (yj - wk[1] / 1000), oj - wk[0] / 1000, tj + Math.max(0.024, xk) + 0.0002], eixo: [0, 0, 1] }); });
});
}
vj.push(jk);
var mk = tj + jj.ralo * qj / 1000, nk = oj - Mj / 1000, ok = jj.furos, pk = ok ? ok[1] * pj / 1000 : 0, qk = ok ? tj + ok[0] / 1000 : 0;
if (jj.col && !kj.semColuna) {
var rk = ja("coluna", "Coluna", c), sk = jj.col.fr, tk = jj.col.hw, uk = jj.col.tras * qj / 1000;
function CL(wk, xk) { return Bj(wk, (tk[1] + (tk[0] - tk[1]) * xk) * pj / 1000, (sk[1] + (sk[0] - sk[1]) * xk) * qj / 1000, uk, 3, 8); }
L(rk.m, [M(CL(0, 0), true), CL(0.012, 0.012 / xj), CL(xj * 0.5, 0.5), CL(xj + 0.004, 1)]);
vj.push(rk);
}
if (kj.metais > 0.5) {
var vk = ja("metais", ok ? "Torneira e válvula" : "Válvula", d, true);
if (ok) ca(vk.m, [-pk, oj, qk], 0.1, 0.14, lj, true);
if (ok) ea(vj, [[pk, oj - 0.0004, qk, 0.0175]], lj);
da(vk.m, [0, nk + 0.002, mk], 0.022, xj - 0.03, lj);
W(vk.m, [[0, xj - 0.03, mk], [0, 0.06, mk], [0, 0.025, tj + 0.03], [0, 0.025, tj]], 0.02, lj.n, { rc: 0.04, arco: lj.arco });
vj.push(vk);
} else if (ok && !jj.fo) ea(vj, [[-pk, oj - 0.0004, qk, 0.0175], [pk, oj - 0.0004, qk, 0.0175]], lj);
return vj;
}
function nb(jj, kj) {
var lj = jj.des > 0 && oa() ? oa().tanque(jj.des) : null;
if (lj) return mb(lj, jj, kj);
var mj = jj.W, nj = jj.P, oj = jj.H, pj = -nj / 2, qj = [], rj = ja("louca", "Tanque", c), sj = kj.N, tj = kj.k + 1;
var uj = Math.min(0.34, oj * 0.4), vj = oj - uj;
function wj(Rj, Sj, Tj, Uj, Vj) { return O(Rj, 0, pj + (Tj + Uj) / 2, Sj, (Tj - Uj) / 2, Vj, tj); }
var xj = [M(wj(vj, mj * 0.4, nj * 0.83, 0, 0.055), true), wj(vj + 0.012, mj * 0.428, nj * 0.87, 0, 0.06), wj(vj + 0.05, mj * 0.45, nj * 0.915, 0, 0.062),
wj(oj - 0.11, mj * 0.47, nj * 0.965, 0, 0.065), wj(oj - 0.062, mj * 0.485, nj * 0.99, 0, 0.068), wj(oj - 0.042, mj * 0.498, nj + 0.001, 0, 0.07), wj(oj - 0.014, mj * 0.5, nj + 0.003, 0, 0.07), wj(oj - 0.004, mj * 0.498, nj + 0.001, 0, 0.069)];
var yj = wj(oj, mj * 0.5 - 0.009, nj - 0.006, 0.006, 0.062);
var zj = mj * 0.5 - mj * 0.061, Aj = nj * 0.93, Bj = nj * 0.15;
var Cj = [wj(oj, zj + 0.005, Aj + 0.005, Bj - 0.005, 0.055), wj(oj - 0.012, zj, Aj, Bj, 0.048)];
[[0.25, 0.9], [0.5, 0.78], [0.75, 0.66], [0.97, 0.58]].forEach(function (Rj) { var Sj = oj - 0.012 - (uj - 0.05) * Rj[0]; Cj.push(wj(Sj, zj * (1 - 0.1 * Rj[0]), nj * Rj[1], Bj, 0.045)); });
Cj.push(wj(vj + 0.035, zj * 0.86, nj * 0.57, Bj + 0.006, 0.035));
L(rj.m, xj.concat([yj], Cj));
qj.push(rj);
var Dj = ja("esfregador", "Esfregador", c), Ej = kj.N > 20 ? 11 : 5;
for (var Fj = 0; Fj < Ej; Fj++) {
var Gj = 0.12 + 0.8 * Fj / (Ej - 1), Hj = oj - 0.012 - (uj - 0.05) * Gj, Ij = [[0, 0.93], [0.25, 0.9], [0.5, 0.78], [0.75, 0.66], [0.97, 0.58]], Jj = 1;
while (Jj < Ij.length - 1 && Gj > Ij[Jj][0]) Jj++;
var Kj = nj * (Ij[Jj - 1][1] + (Ij[Jj][1] - Ij[Jj - 1][1]) * (Gj - Ij[Jj - 1][0]) / (Ij[Jj][0] - Ij[Jj - 1][0])) - 0.0025;
W(Dj.m, [[-zj * 0.76, Hj, pj + Kj], [zj * 0.76, Hj, pj + Kj]], 0.0055, Math.max(6, kj.n - 6), { rc: 0 });
}
qj.push(Dj);
[-1, 1].forEach(function (Rj) { Q(rj.m, { x0: Rj * mj * 0.47 - mj * 0.022, x1: Rj * mj * 0.47 + mj * 0.022, y0: vj + uj * 0.18, y1: oj - 0.07, z0: pj + 0.002, z1: pj + 0.026, r: 0.006, rad: 0.01 }, { k: 2, kv: 1 }); });
var Lj = mj * 0.5 - 0.07, Mj = pj + 0.04;
if (!(jj.metais > 0.5)) ea(qj, [[-Lj, oj - 0.0004, Mj, 0.0175], [Lj, oj - 0.0004, Mj, 0.0175]], kj);
var Nj = ja("coluna", "Coluna", c);
function Oj(Rj, Sj, Tj) { return ka(Rj, Sj, Tj, 0.012, { zW: pj, pF: 3, pB: 8 }, sj); }
L(Nj.m, [M(Oj(0, mj * 0.11, nj * 0.35), true), Oj(0.012, mj * 0.112, nj * 0.355), Oj(vj * 0.5, mj * 0.17, nj * 0.41), Oj(vj + 0.005, mj * 0.23, nj * 0.475)]);
qj.push(Nj);
if (jj.metais > 0.5) {
var Pj = ja("metais", "Torneira e válvula", d, true);
ca(Pj.m, [-Lj, oj, Mj], 0.1, 0.14, kj, true);
ea(qj, [[Lj, oj - 0.0004, Mj, 0.0175]], kj);
var Qj = pj + 0.115;
da(Pj.m, [0, vj + 0.037, Qj], 0.022, vj - 0.03, kj);
W(Pj.m, [[0, vj - 0.03, Qj], [0, 0.06, Qj], [0, 0.025, pj + 0.03], [0, 0.025, pj]], 0.02, kj.n, { rc: 0.04, arco: kj.arco });
qj.push(Pj);
}
return qj;
}
var ob = {
borda: [[232, 321], [245, 248], [252, 219], [270, 191], [304, 163], [372, 136], [446, 116], [508, 100], [559, 89]],
arco: [[0, 322], [60, 312], [110, 282], [145, 245], [170, 198], [173, 190]]
};
function pb(jj, kj) {
var lj = jj.W / 0.345, mj = jj.H / 0.565, nj = jj.P / 0.315, oj = -jj.P / 2, pj = [], qj = ja("louca", "Mictório", c);
var rj = Math.max(8, Math.round(kj.N * 1.35)), sj = kj.N > 20;
function tj(Fj) { return Fj * lj / 1000; } function uj(Fj) { return Fj * mj / 1000; } function vj(Fj) { return oj + Fj * nj / 1000; }
function wj(Fj) {
var Gj = Fj.length, Hj = [], Ij, Jj;
function Kj(Rj) { return Rj < 0 ? [-Fj[-Rj][0], Fj[-Rj][1]] : Rj >= Gj ? [-Fj[2 * Gj - 2 - Rj][0], Fj[2 * Gj - 2 - Rj][1]] : Fj[Rj]; }
for (Ij = 0; Ij < Gj - 1; Ij++) for (Jj = 0; Jj < 4; Jj++) {
var Lj = Jj / 4, Mj = Kj(Ij - 1), Nj = Fj[Ij], Oj = Fj[Ij + 1], Pj = Kj(Ij + 2), Qj = [0, 1].map(function (Rj) { return 0.5 * (2 * Nj[Rj] + (Oj[Rj] - Mj[Rj]) * Lj + (2 * Mj[Rj] - 5 * Nj[Rj] + 4 * Oj[Rj] - Pj[Rj]) * Lj * Lj + (3 * Nj[Rj] - Mj[Rj] - 3 * Oj[Rj] + Pj[Rj]) * Lj * Lj * Lj); });
Hj.push([Math.max(0, Qj[0]), Qj[1]]);
}
Hj.push(Fj[Gj - 1]);
return Hj;
}
function xj(Fj, Gj) {
var Hj = [0], Ij, Jj, Kj = [], Lj, Mj, Nj = wj(Fj);
for (Ij = 1; Ij < Nj.length; Ij++) Hj.push(Hj[Ij - 1] + Math.hypot(Nj[Ij][0] - Nj[Ij - 1][0], Nj[Ij][1] - Nj[Ij - 1][1]));
Lj = Hj[Hj.length - 1];
for (Ij = 0; Ij <= rj; Ij++) {
Mj = Lj * Ij / rj; Jj = 1; while (Jj < Nj.length - 1 && Hj[Jj] < Mj) Jj++;
var Oj = (Mj - Hj[Jj - 1]) / (Hj[Jj] - Hj[Jj - 1] || 1);
Kj.push([Nj[Jj - 1][0] + (Nj[Jj][0] - Nj[Jj - 1][0]) * Oj, Nj[Jj - 1][1] + (Nj[Jj][1] - Nj[Jj - 1][1]) * Oj]);
}
var Pj = [];
for (Ij = 0; Ij <= rj; Ij++) Pj.push([-Kj[Ij][0], Kj[Ij][1]]);
for (Ij = rj - 1; Ij > 0; Ij--) Pj.push(Kj[Ij]);
return Pj.map(function (Qj) { return [tj(Qj[0]), uj(Qj[1]), vj(typeof Gj === "function" ? Gj(Math.abs(Qj[0]), Qj[1]) : lb(Gj, Qj[1]))]; });
}
function yj(Fj, Gj) { return function (Hj, Ij) { return Math.min(lb(Fj, Ij), lb(ob.borda, Ij) - Gj, lb(ob.arco, Hj) - Gj); }; }
function zj(Fj) { return function (Gj, Hj) { return Math.min(lb(ob.borda, Hj), lb(ob.arco, Gj)) - Fj; }; }
function Aj(Fj, Gj) { return function (Hj, Ij) { return Math.max(lb(Fj, Ij), Math.min(lb(ob.borda, Ij), lb(ob.arco, Hj)) - Gj); }; }
var Bj = [[0, 557], [80, 556], [90, 540], [107, 507], [128, 449], [151, 392], [167, 334], [171, 293], [165, 262], [148, 247], [112, 237], [60, 232], [0, 230]];
L(qj.m, [
M(xj([[0, 540], [70, 538], [95, 500], [115, 440], [135, 385], [150, 330], [152, 290], [140, 225], [112, 170], [60, 147], [0, 143]], [[143, 82], [200, 66], [260, 58], [350, 52], [450, 58], [540, 58]]), true),
xj([[0, 553], [82, 552], [104, 507], [124, 449], [147, 392], [163, 334], [166, 293], [158, 245], [130, 185], [78, 150], [0, 144]], yj([[144, 160], [185, 108], [260, 75], [350, 66], [450, 72], [553, 70]], 40)),
xj([[0, 559], [83, 558], [95, 540], [107, 507], [128, 449], [151, 392], [167, 334], [171, 293], [163, 253], [144, 218], [101, 172], [60, 155], [0, 149]], yj([[149, 228], [183, 205], [200, 165], [260, 145], [350, 110], [450, 92], [559, 76]], 24)),
xj([[0, 558], [83, 557], [96, 538], [108, 507], [129, 449], [152, 392], [168, 334], [172, 293], [167, 262], [152, 232], [118, 205], [65, 188], [0, 183]], yj([[183, 276], [232, 290], [262, 200], [300, 150], [450, 106], [559, 80]], 12)),
xj(Bj, zj(7)),
xj([[0, 536], [74, 533], [96, 495], [116, 440], [137, 385], [152, 332], [155, 295], [148, 270], [130, 256], [100, 248], [55, 243], [0, 241]], zj(0)),
xj([[0, 504], [66, 504], [78, 495], [100, 430], [121, 362], [136, 310], [134, 285], [118, 266], [90, 256], [50, 251], [0, 250]], zj(10)),
xj([[0, 488], [55, 486], [80, 430], [102, 370], [118, 320], [114, 282], [95, 262], [60, 252], [0, 250]], Aj([[250, 150], [300, 100], [488, 72]], 55)),
xj([[0, 455], [42, 450], [66, 400], [85, 340], [86, 292], [72, 265], [42, 253], [0, 250]], [[250, 150], [262, 120], [300, 90], [455, 70]]),
xj([[0, 420], [30, 415], [45, 380], [55, 330], [50, 292], [34, 272], [0, 262]], [[262, 112], [300, 82], [420, 70]])
]);
Q(qj.m, { x0: tj(-76), x1: tj(76), y0: uj(524), y1: uj(558), z0: oj, z1: vj(80), r: 0.014, rad: 0.012 }, kj);
T(qj.m, [[0.02, 0], [0.019, uj(6)], [0.013, uj(6)]], sj ? 16 : 8, { c: [0, uj(559), vj(46)] });
var Cj = { zW: oj, pF: 2.4, pB: 8 };
var Dj = [[0, 30, 134, 39], [8, 39, 157, 39], [32, 48, 178, 39], [75, 69, 189, 39], [117, 89, 198, 39], [143, 101, 207, 39], [144, 101, 207, 66], [160, 104, 208, 66], [172, 104, 204, 68], [188, 94, 150, 72]];
L(qj.m, Dj.map(function (Fj, Gj) { var Hj = ka(uj(Fj[0]), tj(Fj[1]), Fj[2] * nj / 1000, Fj[3] * nj / 1000, Cj, kj.N); return Gj ? Hj : M(Hj, true); }));
pj.push(qj);
var Ej = ja("furos-louca", "Furos de escoamento", j);
[-17, 0, 17].forEach(function (Fj) { T(Ej.m, [[0.0042, 0], [0.0036, 0.0012]], sj ? 10 : 6, { c: [tj(Fj), uj(250.6), vj(182)] }); });
if (sj) [-50, -31, -10, 10, 31, 50].forEach(function (Fj) { T(Ej.m, [[0.0032, 0], [0.0026, 0.001]], 8, { c: [tj(Fj), uj(493), vj(lb(ob.borda, 493) - 24)], eixo: [0, 0, 1] }); });
pj.push(Ej);
return pj;
}
function qb(jj, kj, lj) {
var mj = kj.H, nj = -kj.P / 2;
if (kj.metais > 0.5) {
var oj = ja("metais", "Válvula de mictório e saída", d, true);
var pj = kj.Ya > 0 ? kj.Ya : mj, qj = kj.Ye > 0 ? kj.Ye : 0.02;
_(oj.m, [0, pj, nj], [0, 0, 1], 0.025, 0.008, lj.n);
W(oj.m, [[0, pj, nj], [0, pj, nj + 0.06], [0, pj - 0.05, nj + 0.06]], 0.009, lj.n, { rc: 0.02, arco: lj.arco });
T(oj.m, [[0.02, 0], [0.02, 0.06], [0.016, 0.07], [0, 0.072]], lj.n, { c: [0, pj + 0.005, nj + 0.06] });
if (pj - 0.05 > mj) T(oj.m, [[0.013, 0], [0.009, 0.006], [0.009, pj - 0.05 - mj + 0.012]], lj.n, { c: [0, mj - 0.012, nj + 0.06] });
T(oj.m, [[0.011, 0], [0.016, 0.004], [0, 0.008]], lj.n, { c: [0, pj + 0.077, nj + 0.06], eixo: [0, 1, 0] });
W(oj.m, [[0, qj + 0.02, nj + 0.05], [0, qj, nj + 0.03], [0, qj, nj]], 0.02, lj.n, { rc: 0.015, arco: lj.arco });
jj.push(oj);
}
return jj;
}
function rb(jj, kj) {
var lj = jj.W, mj = jj.P, nj = jj.H, oj = -mj / 2, pj = kj.N, qj = [], rj = ja("louca", "Mictório", c);
if (jj.des === 8280) return qb(pb(jj, kj), jj, kj);
function sj(Ej, Fj, Gj, Hj, Ij, Jj, Kj, Lj) {
var Mj = N(0, { cx: 0, cz: Fj, ax: Gj, azF: Hj, azB: Ij, p: 2.2, pB: 2.4, af: Jj, afB: Kj }, pj), Nj = 0;
Mj.forEach(function (Oj) { Nj = Math.max(Nj, Math.abs(Oj[0])); }); if (Nj > 1e-9) Mj.forEach(function (Oj) { Oj[0] *= Gj / Nj; });
return Mj.map(function (Oj) { return [Oj[0], Oj[2], oj + Ej + (Lj || 0) * (Oj[2] - Fj)]; });
}
var tj = -(0.8 * mj) / (0.48 * nj), uj = 0.66 * nj;
var vj = [M(sj(0.0, 0.5 * nj, lj / 2, 0.5 * nj, 0.5 * nj, 0.8, 0.78), true), sj(0.01, 0.5 * nj, lj / 2, 0.5 * nj, 0.5 * nj, 0.8, 0.78),
sj(0.3 * mj, 0.53 * nj, lj / 2 * 0.99, 0.47 * nj, 0.4 * nj, 0.78, 0.6), sj(0.6 * mj, uj, lj / 2 * 0.96, 0.31 * nj, 0.27 * nj, 0.7, 0.25, tj * 0.55),
sj(0.62 * mj, uj, lj / 2 * 0.9, 0.26 * nj, 0.245 * nj, 0.68, 0.15, tj), sj(0.6 * mj, uj, lj / 2 * 0.74, 0.215 * nj, 0.2 * nj, 0.66, 0.12, tj),
sj(0.45 * mj, uj + 0.01, lj / 2 * 0.66, 0.19 * nj, 0.17 * nj, 0.6, 0.1, tj * 0.8), sj(0.22 * mj, uj + 0.02, lj / 2 * 0.5, 0.16 * nj, 0.12 * nj, 0.4, 0.1, tj * 0.4),
sj(0.08 * mj, uj + 0.02, lj / 2 * 0.3, 0.1 * nj, 0.08 * nj, 0.3, 0.1)];
L(rj.m, vj);
var wj = vj[5], xj = vj[6], yj = 0, zj;
for (zj = 1; zj < wj.length; zj++) if (wj[zj][1] < wj[yj][1]) yj = zj;
var Aj = [0, 0, 0].map(function (Ej, Fj) { return wj[yj][Fj] + (xj[yj][Fj] - wj[yj][Fj]) * 0.45; }), Bj = B([0, xj[yj][2] - wj[yj][2], wj[yj][1] - xj[yj][1]]);
if (Bj[1] < 0) Bj = [0, -Bj[1], -Bj[2]];
var Cj = ja("furos-louca", "Furos de escoamento", j);
[-1, 0, 1].forEach(function (Ej) { T(Cj.m, [[0.0042, 0], [0.0036, 0.0012]], kj.N > 20 ? 10 : 6, { c: [Ej * 0.017 + Bj[0], Aj[1] + Bj[1] * 0.0008, Aj[2] + Bj[2] * 0.0008], eixo: Bj }); });
qj.push(Cj);
var Dj = { zW: oj, pF: 2.1, pB: 8 };
L(rj.m, [M(ka(0, lj * 0.11, mj * 0.59, 0.005, Dj, pj), true), ka(0.004, lj * 0.115, mj * 0.595, 0.005, Dj, pj), ka(0.15 * nj, lj * 0.22, mj * 0.6, 0.005, Dj, pj), ka(0.32 * nj, lj * 0.34, mj * 0.66, 0.005, Dj, pj), ka(0.42 * nj, lj * 0.36, mj * 0.6, 0.005, Dj, pj)]);
qj.push(rj);
return qb(qj, jj, kj);
}
var sb = {
93041: { tipo: "apoio", fl: [1200, 525, 8], bocas: [[0, 15, 400, 340, 80]], dr: [[0, -40]], h: 130, rv: 45, pag: 2 },
94024: { tipo: "baixo", fl: [590, 370, 95], bocas: [[0, 0, 560, 340, 80]], dr: [[0, -58]], h: 170, rv: 57, nicho: [550, 330, 75], pag: 2 },
94007: { tipo: "baixo", fl: [540, 440, 0], chanfro: 30, bocas: [[0, 0, 500, 400, 12]], dr: [[0, -80]], h: 205, rv: 57, nicho: [500, 400, 12], pag: 2 },
93806: { tipo: "cima", fl: [685, 485, 22], bocas: [[0, 6, 600, 397, 70]], recorte: [53, 48, 111], torneiras: [[-35, -184], [35, -184]], dr: [[0, 25]], h: 203, rv: 57, nicho: [660, 460, 30], pag: 2 },
94032: { tipo: "baixo", fl: [780, 398, 130], bocas: [[-190, 0, 340, 340, 100], [190, 0, 340, 340, 100]], dr: [[-142, 0], [142, 0]], h: 145, rv: 57, nicho: [751, 369, 125], pag: 2 }
};
function tb(jj, kj, lj, mj, nj, oj, pj, qj, rj) {
oj = t(oj, 0.0004, Math.min(mj, nj));
var sj = [], tj = [[1, 1], [-1, 1], [-1, -1], [1, -1]], uj, vj, wj, xj, yj, zj, Aj = rj ? qj * 3 : qj;
for (uj = 0; uj < 4; uj++) {
var Bj = uj * Math.PI / 2, Cj = tj[uj][0] * (mj - oj), Dj = tj[uj][1] * (nj - oj);
for (vj = 0; vj <= pj; vj++) { wj = Bj + (Math.PI / 2) * vj / pj; sj.push([kj + Cj + oj * Math.cos(wj), jj, lj + Dj + oj * Math.sin(wj)]); }
var Ej = sj[sj.length - 1], Fj = tj[(uj + 1) % 4], Gj = (uj + 1) * Math.PI / 2, Hj = kj + Fj[0] * (mj - oj) + oj * Math.cos(Gj), Ij = lj + Fj[1] * (nj - oj) + oj * Math.sin(Gj), Jj = uj === 2 ? Aj : qj;
for (vj = 1; vj <= Jj; vj++) {
zj = vj / (Jj + 1); xj = Ej[0] + (Hj - Ej[0]) * zj; yj = Ej[2] + (Ij - Ej[2]) * zj;
if (rj && uj === 2) { wj = Math.abs(xj - kj); yj += rj[0] * (wj <= rj[1] ? 1 : (wj >= rj[2] ? 0 : (rj[2] - wj) / (rj[2] - rj[1]))); }
sj.push([xj, jj, yj]);
}
}
return sj;
}
function ub(jj, kj, lj, mj, nj, oj, pj, qj, rj, sj) {
var tj = rj.N > 20 ? (sj ? 4 : 6) : 2, uj = rj.N > 20 ? (sj ? 3 : 5) : 2,
vj = kj[0], wj = kj[1], xj = kj[2] / 2, yj = kj[3] / 2, zj = kj[4], Aj = Math.min(0.03, mj * 0.2, zj);
function Bj(Gj, Hj) { return tb(Gj, vj, wj, xj - Hj, yj - Hj, Math.max(zj - Hj, Math.min(zj, 0.012)), tj, uj, pj); }
function Cj(Gj) { return Bj(Gj, 0.009 + Aj).map(function (Hj) { var Ij = Hj[0] - nj[0], Jj = Hj[2] - nj[1], Kj = Math.sqrt(Ij * Ij + Jj * Jj) || 1; return [nj[0] + Ij * oj / Kj, Gj, nj[1] + Jj * oj / Kj]; }); }
var Dj = lj - mj;
function Ej(Gj) { var Hj = Bj(Gj, 0.009 + Aj), Ij = Cj(Gj); return Hj.map(function (Jj, Kj) { return [(Jj[0] + Ij[Kj][0]) / 2, Gj, (Jj[2] + Ij[Kj][2]) / 2]; }); }
var Fj = [Bj(lj, 0), Bj(lj - 0.008, 0.004), Bj(Dj + Aj, 0.009), Bj(Dj + Aj * 0.35, 0.009 + Aj * 0.3), Bj(Dj, 0.009 + Aj), Bj(Dj, 0.013 + Aj), Ej(Dj), Cj(Dj),
Cj(Dj - qj), Ej(Dj - qj), Bj(Dj - qj, 0.009 + Aj - qj), Bj(Dj + Aj * 0.35 - qj, 0.009 + Aj * 0.3 - qj), Bj(Dj + Aj - qj, 0.009 - qj), Bj(lj - 0.008 - qj, 0.004 - qj), Bj(lj, -qj)];
L(jj, Fj, { fechado: true });
return bb(Bj(0, -qj));
}
function vb(jj, kj, lj, mj, nj, oj) {
var pj = oj.N > 20, qj = ja("furos-valvula", "Furos da válvula", j, true), rj = pj ? 24 : 12, sj, tj;
T(kj, [[mj * 0.64, -0.007], [mj * 0.7, -0.004], [mj * 0.76, 0.0015], [mj * 0.95, 0.0025], [mj, 0], [mj * 0.8, -0.008]], rj, { c: lj, fechado: true });
T(kj, [[mj * 0.66, -0.006], [0.012, -0.0055], [0.01, 0.0015], [0, 0.0035]], rj, { c: lj });
if (pj) for (sj = 0; sj < 12; sj++) { tj = sj * Math.PI / 6; T(qj.m, [[mj * 0.11, 0], [mj * 0.1, 0.0008]], 8, { c: [lj[0] + mj * 0.45 * Math.cos(tj), lj[1] - 0.0054, lj[2] + mj * 0.45 * Math.sin(tj)] }); }
else T(qj.m, [[mj * 0.55, 0], [mj * 0.5, 0.0008]], 8, { c: [lj[0], lj[1] - 0.005, lj[2]] });
if (nj < lj[1] - 0.012) T(kj, [[0.022, 0], [0.022, lj[1] - 0.006 - nj]], rj, { c: [lj[0], lj[1] - 0.006, lj[2]], eixo: [0, -1, 0] });
jj.push(qj);
}
function wb(jj, kj, lj, mj, nj, oj, pj, qj, rj) {
var sj = O(kj, lj, mj, nj, oj, pj, rj.N > 20 ? 5 : 2); sj.push(sj[0].slice());
W(jj, sj, qj, rj.N > 20 ? 6 : 4, { rc: 0 });
}
function xb(jj, kj) {
var lj = jj.fl[0] / 2000, mj = jj.fl[1] / 2000, nj = (jj.chanfro || 0) / 1000;
if (nj) return Kh().chapa.virado([[lj - nj, -mj], [lj, -mj + nj], [lj, mj - nj], [lj - nj, mj], [-lj + nj, mj], [-lj, mj - nj], [-lj, -mj + nj], [-lj + nj, -mj]]);
return bb(O(0, 0, 0, lj, mj, jj.fl[2] / 1000, kj));
}
function yb(jj, kj, lj) {
var mj = [], nj = ja("bancada", "Cuba de inox", e), oj = 0.0012, pj = lj.N > 20, qj = jj.h / 1000, rj = jj.fl[0] / 2000, sj = jj.fl[1] / 2000;
var tj = pj ? 7 : 2, uj = jj.tipo === "cima", vj = uj ? 0.0025 : 0, wj = jj.recorte ? [jj.recorte[0] / 1000, jj.recorte[1] / 1000, jj.recorte[2] / 1000] : null, xj = 0;
var yj = jj.bocas.map(function (Pj) { return [Pj[0] / 1000, Pj[1] / 1000, Pj[2] / 1000, Pj[3] / 1000, Pj[4] / 1000]; });
var zj = jj.dr.map(function (Pj) { return [Pj[0] / 1000, Pj[1] / 1000]; }), Aj = jj.rv / 1000;
var Bj = yj.map(function (Pj, Qj) { return ub(nj.m, Pj, vj, qj, zj[Qj], Aj * 0.9, wj, oj, lj, yj.length > 1); });
var Cj = xb(jj, tj + 2);
function Dj(Pj, Qj, Rj, Sj, Tj) {
var Uj = C(), Vj, Wj = Pj.v.length / 3;
db(Uj, Qj, Qj.map(function (Xj, Yj) { return Tj && !Yj ? cb(Xj) : null; }), Sj, Tj && pj ? Sj * 0.7 : 0);
for (Vj = 0; Vj < Uj.v.length; Vj += 3) Pj.v.push(Uj.v[Vj], Uj.v[Vj + 1] + Rj, Uj.v[Vj + 2]);
for (Vj = 0; Vj < Uj.f.length; Vj++) Pj.f.push(Uj.f[Vj] + Wj);
}
if (jj.tipo === "apoio") {
var Ej = bb(O(0, 0, 0, rj - 0.045, sj - 0.045, 0.03, tj));
Dj(nj.m, [Cj, Ej], 0, 0.005, true);
Bj = yj.map(function (Pj) { return bb(tb(0, Pj[0], Pj[1], Pj[2] / 2 + oj, Pj[3] / 2 + oj, Pj[4] + oj, pj ? 7 : 2, pj ? 6 : 2, null)); });
Dj(nj.m, [bb(O(0, 0, 0, rj - 0.043, sj - 0.043, 0.032, tj))].concat(Bj), -0.004, 0.0012, false);
eb(nj.m, -rj, rj, -0.035, -0.003, sj - 0.0015, sj);
eb(nj.m, -rj, -rj + 0.0015, -0.035, -0.003, -sj, sj - 0.0015); eb(nj.m, rj - 0.0015, rj, -0.035, -0.003, -sj, sj - 0.0015);
eb(nj.m, -rj, rj, -0.001, 0.028, -sj, -sj + 0.004);
var Fj = ja("frisos", "Frisos do escorredor", e);
[-1, 1].forEach(function (Pj) {
for (var Qj = -3; Qj <= 3; Qj++) W(Fj.m, [[Pj * 0.265, -0.0045, 0.012 + Qj * 0.043], [Pj * 0.525, -0.0045, 0.012 + Qj * 0.048]], 0.0038, pj ? 10 : 6, { rc: 0 });
wb(Fj.m, -0.004, Pj * 0.395, 0.012, 0.155, 0.178, 0.05, 0.0025, lj);
});
mj.push(nj, Fj);
} else {
var Gj = [Cj].concat(Bj);
if (jj.torneiras) jj.torneiras.forEach(function (Pj) { Gj.push(fb(Pj[0] / 1000, Pj[1] / 1000, 0.0175, pj ? 16 : 8)); });
Dj(nj.m, Gj, vj, uj ? 0.0025 : 0.0012, uj);
if (uj) wb(nj.m, vj, 0, 0, rj - 0.012, sj - 0.012, jj.fl[2] / 1000 - 0.008, 0.0028, lj);
mj.push(nj);
if (yj.length > 1) {
var Hj = ja("frisos", "Rebordo estampado", e);
wb(Hj.m, vj, 0, 0, rj - 0.012, sj - 0.012, jj.fl[2] / 1000 - 0.012, 0.0024, lj);
[-1, 1].forEach(function (Pj) {
var Qj = [], Rj, Sj = pj ? 10 : 4, Tj;
for (Rj = 0; Rj <= Sj; Rj++) { Tj = Math.PI * Rj / Sj; Qj.push([-0.022 * Math.cos(Tj), vj, Pj * (sj - 0.014 - 0.038 * Math.sin(Tj))]); }
W(Hj.m, Qj, 0.0024, pj ? 8 : 4, { rc: 0 });
});
mj.push(Hj);
}
}
li(nj, 35);
if (kj.pd > 0.5 && Kh() && jj.nicho) {
var Ij = bb(O(0, 0, 0, jj.nicho[0] / 2000, jj.nicho[1] / 2000, jj.nicho[2] / 1000, pj ? 9 : 3));
xj = gb(mj, kj, { modo: uj ? "s" : "b", corte: Ij, semi: null, valvula: [0, 0], topo: 0, torneira: null }, lj).desce;
}
if (kj.metais > 0.5) {
var Jj = ja("metais", zj.length > 1 ? "Válvulas" : "Válvula", d, true), Kj = ja("sifao", "Sifão sanfonado", f, true);
var Lj = vj - qj - xj + 0.001, Mj = Lj - 0.033, Nj = -(kj.Dp > 0 ? kj.Dp : sj), Oj = -qj - 0.06;
zj.forEach(function (Pj) { vb(mj, Jj.m, [Pj[0], Lj + 0.0025, Pj[1]], Aj, Mj, lj); });
if (zj.length > 1) {
zj.forEach(function (Pj) { W(Kj.m, [[Pj[0], Mj + 0.004, Pj[1]], [Pj[0], Mj - 0.03, Pj[1]], [0, Mj - 0.03, Pj[1]]], 0.02, pj ? 10 : 6, { rc: 0.02, arco: pj ? 5 : 2 }); });
ia(Kj.m, [0, Mj - 0.03, zj[0][1]], [0, Oj, Nj], lj);
} else ia(Kj.m, [zj[0][0], Mj, zj[0][1]], [0, Oj, Nj], lj);
mj.push(Jj, Kj);
}
return mj;
}
function zb(jj, kj) {
var lj = sb[parseInt(jj.cod, 10)]; if (lj && Kh()) return yb(lj, jj, kj);
var mj = jj.L, nj = jj.P, oj = jj.Hc, pj = [], qj = ja("bancada", "Bancada e cuba", e), rj = kj.k + 1;
var sj = Math.min(0.5, mj * 0.42) / 2, tj = Math.min(nj - 0.12, 0.42) / 2, uj = 0.05, vj = 0.035, wj = 0.0012;
function xj(Jj, Kj, Lj, Mj) { return O(Jj, 0, 0, Kj, Lj, Mj, rj); }
var yj = mj / 2, zj = nj / 2;
L(qj.m, [
M(xj(0, yj, zj, 0.012), true), xj(0, sj + 0.008, tj + 0.008, uj + 0.008), xj(-0.008, sj, tj, uj), xj(-oj * 0.5, sj - 0.004, tj - 0.004, uj), xj(-oj + 0.025, sj - 0.008, tj - 0.008, uj),
xj(-oj + 0.004, sj - 0.03, tj - 0.03, uj - 0.02), xj(-oj, sj - 0.05, tj - 0.05, uj - 0.03),
xj(-oj - wj, sj - 0.05, tj - 0.05, uj - 0.03), xj(-oj + 0.004 - wj, sj - 0.03 + wj, tj - 0.03 + wj, uj - 0.02), xj(-oj + 0.025, sj - 0.008 + wj, tj - 0.008 + wj, uj), xj(-0.008 - wj, sj + wj, tj + wj, uj),
M(xj(-0.012, sj + 0.012, tj + 0.012, uj + 0.012), true), M(xj(-0.012, yj - 0.006, zj - 0.006, 0.01), true), xj(-vj, yj - 0.006, zj - 0.006, 0.01), M(xj(-vj, yj, zj, 0.012), true)
], { fechado: true });
L(qj.m, [xj(-oj - wj, sj - 0.048, tj - 0.048, uj - 0.028), xj(-oj, sj - 0.048, tj - 0.048, uj - 0.028)]);
pj.push(qj);
var Aj = ja("frisos", "Frisos do escorredor", e), Bj = sj + 0.04, Cj = yj - 0.05;
if (Cj - Bj > 0.08) [-1, 1].forEach(function (Jj) {
for (var Kj = 0; Kj < 7; Kj++) { var Lj = -tj * 0.75 + Kj * tj * 0.25; Q(Aj.m, { x0: Jj > 0 ? Bj : -Cj, x1: Jj > 0 ? Cj : -Bj, y0: -0.002, y1: 0.003, z0: Lj - 0.004, z1: Lj + 0.004, r: 0.0012, rad: 0.004 }, kj); }
});
pj.push(Aj);
if (jj.metais > 0.5) {
var Dj = ja("metais", "Torneira de bica móvel e válvula", d, true), Ej = -zj + 0.045, Fj = 0.282;
var Gj = 0, Hj = 0;
T(Dj.m, [[0.026, 0], [0.026, 0.008], [0.02, 0.016], [0.019, 0.111], [0.017, 0.125], [0, 0.13]], kj.n, { c: [Gj, Hj, Ej] });
W(Dj.m, [[Gj, 0.12, Ej], [Gj, Fj, Ej], [Gj, Fj, Ej + 0.153], [Gj, 0.19 + 0.022, Ej + 0.153]], 0.011, Math.max(8, kj.n - 2), { rc: 0.06, arco: kj.arco + 2 });
T(Dj.m, [[0.013, 0], [0.013, 0.022], [0.01, 0.025]], kj.n, { c: [Gj, 0.19 + 0.025, Ej + 0.153], eixo: [0, -1, 0] });
W(Dj.m, [[Gj + 0.018, 0.1, Ej], [Gj + 0.066, 0.111, Ej]], 0.006, 8, { rc: 0 });
da(Dj.m, [0, -oj + 0.002, 0], 0.045, -oj - 0.03, kj);
fa(pj, [0, -oj + 0.002, 0], 0.045, kj);
pj.push(Dj);
var Ij = ja("sifao", "Sifão sanfonado", f, true);
ia(Ij.m, [0, -oj - 0.03, 0], [0, -oj - 0.06, -zj + 0.02], kj);
pj.push(Ij);
}
return pj;
}
function Ab(jj, kj, lj, mj, nj, oj, pj) {
var qj, rj, sj, tj, uj = 2 * Math.max(mj, nj) / oj;
for (qj = 0; qj < oj; qj++) for (rj = 0; rj < oj; rj++) {
sj = -mj + mj * 2 * (qj + 0.5) / oj; tj = -nj + nj * 2 * (rj + 0.5) / oj;
if (pj && sj * sj / (mj * mj) + tj * tj / (nj * nj) > 0.9) continue;
T(jj, [[Math.min(0.0032, uj * 0.18), 0], [0.001, 0.0035]], 5, { c: [sj, kj, lj + tj], eixo: [0, -1, 0] });
}
}
function Bb(jj, kj, lj, mj, nj) { W(jj, [[0, 0, 0.004], [0, 0, lj], [0, kj, lj]], mj, nj.n + 2, { rc: 0.045, arco: nj.arco + 2, up: [1, 0, 0] }); }
function Cb(jj, kj) {
var lj = null, mj = Math.round(jj.des), nj = jj.L, oj = jj.H, pj = jj.P, qj = kj.R, rj = kj.N > 20, sj;
var tj = mj === 12 ? "Plástico azul" : (mj === 13 ? "Pintura automotiva vermelha" : (mj === 14 ? "Equipamento preto" : (mj === 15 ? "Equipamento verde" : d)));
var uj = ja("metais", "Braço e ducha", tj), vj = ja("canopla", "Flange de apoio", tj, true), wj = ja("crivo", "Face do crivo", g), xj = ja("bicos", "Bicos do crivo", j);
var yj = nj / 2, zj = pj - yj, Aj = -oj;
function Bj(_j, $j, ak) {
var bk = C(), ck = uj.m.v.length / 3, dk = uj.m.f.length, ek;
L(bk, [O(Aj, 0, _j, yj - 0.003, yj - 0.003, ak, 3), O(Aj + 0.003, 0, _j, yj, yj, ak + 0.003, 3), O(Aj + $j, 0, _j, yj, yj, ak + 0.003, 3)]);
for (ek = 0; ek < bk.v.length; ek++) uj.m.v.push(bk.v[ek]);
for (ek = 0; ek < bk.f.length; ek++) uj.m.f.push(bk.f[ek] + ck);
J(uj.m, dk);
if (rj) Ab(xj.m, Aj - 0.0005, _j, yj * 0.86, yj * 0.86, 9, false); else fc(wj.m, -yj * 0.86, yj * 0.86, Aj - 0.001, Aj, _j - yj * 0.86, _j + yj * 0.86, null, 0);
}
function Cj(_j, $j, ak, bk) { T(uj.m, [[bk, 0, 1], [bk, (ak - $j) * 0.45, 1], [bk * 1.45, (ak - $j) * 0.5, 1], [bk * 1.45, (ak - $j) * 0.8, 1], [bk * 0.9, ak - $j]], qj, { c: [0, ak, _j], eixo: [0, -1, 0] }); }
function Dj(_j, $j, ak, bk) {
var ck = [0, -Math.cos($j), Math.sin($j)], dk = B(z(ck, [1, 0, 0])), ek = ak[0][1], fk = v(_j, x(ck, ek));
T(uj.m, ak.map(function (gk) { return [gk[0], ek - gk[1]]; }), qj, { c: fk, eixo: ck });
T(wj.m, [[bk, -0.001], [bk, 0.0012, 1], [0, 0.0026]], qj, { c: _j, eixo: ck });
if (rj) [[bk * 0.3, 5], [bk * 0.56, 10], [bk * 0.82, 14]].forEach(function (gk) {
var hk, ik, jk;
for (hk = 0; hk < gk[1]; hk++) { ik = b * hk / gk[1]; jk = w(_j, w(x([1, 0, 0], gk[0] * Math.cos(ik)), x(dk, gk[0] * Math.sin(ik)))); T(xj.m, [[0.0022, 0.0012], [0.001, 0.0042]], 5, { c: jk, eixo: ck }); }
});
return fk;
}
function Ej(_j) { Pb(vj.m, [0, 0, 0], [0, 0, 1], _j, 0.014, qj); }
function Fj(_j) { T(vj.m, [[_j, 0, 1], [_j, 0.004, 1], [_j * 0.6, 0.014]], qj, { c: [0, 0, 0], eixo: [0, -1, 0] }); }
if (mj === 1) {
fc(vj.m, -0.0535, 0.0535, -0.0535, 0.0535, 0, 0.008, null, 0.002);
fc(uj.m, -0.0139, 0.0139, -0.0139, 0.0139, 0.006, zj + 0.016, null, 0.002);
Cj(zj, Aj + 0.012, -0.0139, 0.012); Bj(zj, 0.012, 0.002);
} else if (mj === 2) {
fc(vj.m, -0.0296, 0.0296, -0.016, 0, -0.0296, 0.0296, null, 0.002);
Cj(0, Aj + 0.012, -0.015, 0.012); Bj(0, 0.012, 0.002);
} else if (mj === 3 || mj === 4) {
var Gj = mj === 3 ? zj : 0, Hj = Aj + 0.040;
if (mj === 3) { Ej(0.026); Bb(uj.m, Hj + 0.030, Gj, 0.0105, kj); } else { Fj(0.026); Ob(uj.m, [0, -0.010, 0], [0, Hj + 0.028, 0], 0.0105, kj.n + 2); }
T(uj.m, [[0.011, 0, 1], [0.019, 0.002, 1], [0.019, 0.016, 1], [yj * 0.45, 0.019], [yj * 0.78, 0.026], [yj, 0.036, 1], [yj, 0.040, 1], [yj * 0.94, 0.0405]], qj, { c: [0, Hj + 0.040 - 0.008, Gj], eixo: [0, -1, 0] });
T(wj.m, [[yj * 0.9, 0], [yj * 0.9, 0.001, 1], [0, 0.002]], qj, { c: [0, Aj + 0.009, Gj], eixo: [0, -1, 0] });
for (sj = 0; sj < (rj ? 34 : 8); sj++) { var Ij = sj < 6 ? yj * 0.22 : (sj < 18 ? yj * 0.5 : yj * 0.76), Jj = b * sj / (sj < 6 ? 6 : (sj < 18 ? 12 : 16)); T(xj.m, [[0.0045, 0], [0.001, 0.008]], 5, { c: [Ij * Math.cos(Jj), Aj + 0.008, Gj + Ij * Math.sin(Jj)], eixo: [0, -1, 0] }); }
} else if (mj === 5 || mj === 6) {
var Kj = mj === 5 ? zj : 0;
if (mj === 5) { fc(vj.m, -0.0295, 0.0295, -0.0295, 0.0295, 0, 0.014, null, 0.012); Bb(uj.m, Aj + 0.040, Kj, 0.0105, kj); } else { Fj(0.026); Ob(uj.m, [0, -0.010, 0], [0, Aj + 0.030, 0], 0.0105, kj.n + 2); }
Cj(Kj, Aj + 0.015, Aj + 0.042, 0.011); Bj(Kj, 0.015, 0.035);
} else if (mj === 7) {
Ej(0.025);
Ob(uj.m, [0, 0, 0.006], [0, 0, zj - yj + 0.010], 0.0119, kj.n + 4);
var Lj = ja("junta", "Junta", g, false);
T(Lj.m, [[0.0155, 0, 1], [0.0175, 0.008], [0.0155, 0.016, 1]], qj, { c: [0, 0, zj - yj - 0.008], eixo: [0, 0, 1] });
T(uj.m, [[yj * 0.84, 0, 1], [yj * 0.98, 0.006], [yj, 0.018, 1], [yj * 0.96, 0.019, 1], [yj * 0.96, 0.021, 1], [yj, 0.022, 1], [yj * 0.96, 0.038], [yj * 0.72, 0.0475], [yj * 0.3, oj - 0.001]], qj, { c: [0, Aj, zj], eixo: [0, 1, 0] });
T(wj.m, [[yj * 0.8, -0.0008], [yj * 0.8, 0.001, 1], [0, 0.002]], qj, { c: [0, Aj, zj], eixo: [0, -1, 0] });
T(uj.m, [[0.017, 0, 1], [0.017, 0.0015, 1], [0, 0.003]], qj, { c: [0, Aj - 0.0015, zj], eixo: [0, -1, 0] });
if (rj) for (sj = 0; sj < 30; sj++) T(xj.m, [[0.0018, 0], [0.0008, 0.0028]], 5, { c: [yj * 0.66 * Math.cos(b * sj / 30), Aj - 0.0015, zj + yj * 0.66 * Math.sin(b * sj / 30)], eixo: [0, -1, 0] });
lj = Lj;
} else if (mj === 8) {
Ej(0.026);
var Mj = Dj([0, Aj, zj], 0.34, [[yj * 0.9, 0.040], [0.012, 0.040], [0.016, 0.034], [yj * 0.55, 0.028], [yj * 0.9, 0.019], [yj, 0.010], [yj * 0.93, 0.001]].reverse(), yj * 0.72);
Bb(uj.m, Mj[1] + 0.012, Mj[2] - 0.004, 0.0105, kj);
T(uj.m, [[0.0105, 0], [0.0145, 0.004, 1], [0.0145, 0.016, 1], [0.0105, 0.018]], qj, { c: [0, Mj[1] + 0.012, Mj[2] - 0.004], eixo: [0, -Math.cos(0.34), Math.sin(0.34)] });
} else if (mj === 9 || mj === 10 || mj === 17) {
Fj(0.02615);
var Nj = mj === 9 ? [[yj * 0.3, 0], [yj * 0.72, 0.007], [yj, 0.020], [yj * 0.96, 0.028], [yj * 0.6, 0.038], [0.014, 0.043]] :
(mj === 10 ? [[yj * 0.9, 0], [yj, 0.003], [yj, 0.008], [yj * 0.6, 0.014], [yj * 0.36, 0.024], [0.0215, 0.038], [0.016, 0.044]] :
[[yj * 0.92, 0], [yj, 0.004], [yj, 0.020], [yj * 0.72, 0.026], [yj * 0.6, 0.040], [0.016, 0.046]]);
var Oj = Nj[Nj.length - 1][1];
Ob(uj.m, [0, -0.010, 0], [0, Aj + Oj - 0.001, 0], 0.0105, kj.n + 2);
T(uj.m, [[0.0105, 0], [0.0155, 0.001, 1], [0.0155, 0.016, 1], [0.0105, 0.017]], qj, { c: [0, Aj + Oj + 0.020, 0], eixo: [0, -1, 0] });
Dj([0, Aj, 0], 0, Nj, yj * 0.82);
} else if (mj === 11 || mj === 12 || mj === 13 || mj === 14 || mj === 15) {
var Jj = C(), Pj = uj.m.v.length / 3, Qj = uj.m.f.length, Rj = [[0.003, 0.031, 0, 0.031], [0.014, 0.017, 0, 0.017], [0.045, 0.009, -0.002, 0.008], [0.125, 0.010, -0.008, 0.007], [0.195, 0.019, -0.006, 0.007], [0.252, 0.038, 0.004, 0.009], [0.302, 0.054, 0.016, 0.012], [0.331, yj, 0.024, 0.017], [0.338, yj * 0.96, 0.026, 0.014]];
L(Jj, Rj.map(function (_j) { var $j = [], ak, bk, ck, dk; for (ak = 0; ak < 16; ak++) { bk = b * ak / 16; ck = Math.cos(bk); dk = Math.sin(bk); $j.push([_j[1] * (ck < 0 ? -1 : 1) * Math.pow(Math.abs(ck), 0.7), _j[2] + _j[3] * (dk < 0 ? -1 : 1) * Math.pow(Math.abs(dk), 0.7), _j[0]]); } return $j; }));
for (sj = 0; sj < Jj.v.length; sj++) uj.m.v.push(Jj.v[sj]);
for (sj = 0; sj < Jj.f.length; sj++) uj.m.f.push(Jj.f[sj] + Pj);
J(uj.m, Qj);
var Sj = ja("moldura", "Moldura do crivo", d, false);
var Tj = function (_j) { return -0.007 + (_j - 0.232) * 0.14; };
var Uj = function (_j, $j, ak, bk, ck, dk) {
var ek = C(), fk = _j.v.length / 3, gk = _j.f.length, hk;
L(ek, [ak, bk].map(function (ik) { return [[$j, Tj(ik) + dk, ik], [$j, Tj(ik) + ck, ik], [-$j, Tj(ik) + ck, ik], [-$j, Tj(ik) + dk, ik]]; }));
for (hk = 0; hk < ek.v.length; hk++) _j.v.push(ek.v[hk]);
for (hk = 0; hk < ek.f.length; hk++) _j.f.push(ek.f[hk] + fk);
J(_j, gk);
};
Uj(Sj.m, 0.043, 0.232, 0.320, 0.001, -0.005);
Uj(wj.m, 0.037, 0.238, 0.314, -0.004, -0.007);
if (rj) for (sj = 0; sj < 49; sj++) { var Vj = 0.245 + 0.062 * (sj % 7) / 6; T(xj.m, [[0.0024, 0], [0.001, 0.0025]], 5, { c: [-0.031 + 0.062 * Math.floor(sj / 7) / 6, Tj(Vj) - 0.007, Vj], eixo: [0, -1, 0] }); }
lj = Sj;
} else if (mj === 16) {
Fj(0.026);
Ob(uj.m, [0, -0.010, 0], [0, Aj + 0.058, 0], 0.0103, kj.n + 2);
T(uj.m, [[0.0103, 0], [0.0165, 0.001, 1], [0.0165, 0.012, 1], [0.0120, 0.013]], qj, { c: [0, Aj + 0.070, 0], eixo: [0, -1, 0] });
Dj([0, Aj, 0], 0, [[yj * 0.82, 0], [yj, 0.004], [yj * 0.96, 0.018], [yj * 0.66, 0.042], [0.014, 0.060]], yj * 0.7);
} else if (mj === 18) {
Ej(0.0263);
var Wj = Dj([0, Aj, zj], 0.34, [[yj * 0.9, 0], [yj, 0.004], [yj, 0.014], [yj * 0.6, 0.019], [0.014, 0.025]], yj * 0.84);
Bb(uj.m, Wj[1] + 0.022, Wj[2] - 0.008, 0.0103, kj);
T(uj.m, [[0.0103, 0], [0.0142, 0.004, 1], [0.0142, 0.022, 1], [0.0103, 0.024]], qj, { c: [0, Wj[1] + 0.022, Wj[2] - 0.008], eixo: [0, -Math.cos(0.34), Math.sin(0.34)] });
} else if (mj === 19) {
Ej(0.0265);
var Xj = Dj([0, Aj, zj], 0.52, [[yj * 0.92, 0], [yj, 0.004], [yj, 0.018], [yj * 0.72, 0.024], [yj * 0.6, 0.038], [0.016, 0.044]], yj * 0.82);
W(uj.m, [[0, 0, 0.004], [0, 0, Xj[2] - 0.022], [0, Xj[1], Xj[2]]], 0.0105, kj.n + 2, { rc: 0.012, arco: kj.arco + 1, up: [1, 0, 0] });
} else {
var Yj = pj - 0.043;
Ob(uj.m, [0, 0, 0], [0, 0, Yj], 0.0105, kj.n + 4);
[0.012, 0.020, Yj - 0.205, Yj - 0.197].forEach(function (_j) { T(uj.m, [[0.0105, 0], [0.020, 0.001, 1], [0.020, 0.005, 1], [0.0105, 0.006]], qj, { c: [0, 0, _j], eixo: [0, 0, 1] }); });
Sb(uj.m, [[0, 0, Yj - 0.004], [0, -0.001, Yj + 0.012], [0, -0.008, Yj + 0.028], [0, -0.019, Yj + 0.039], [0, -0.028, Yj + 0.043]],
[[yj, yj * 0.86], [yj, yj * 0.8], [yj, yj * 0.66], [yj * 0.96, yj * 0.45], [yj * 0.82, yj * 0.2]], 18, 2.4);
Dj([0, -0.031, Yj + 0.024], -0.95, [[0.018, 0], [0.021, 0.004], [0.018, 0.008]], 0.016);
}
var Zj = [uj, vj, wj, xj];
if (lj) Zj.push(lj);
Zj = Zj.filter(function (_j) { return _j.m.f.length; });
return dc(Zj, nj, oj, pj);
}
function Db(jj, kj) {
if (Math.round(u(jj.des, 0)) > 0 && !(jj.eletrico > 0.5)) return Cb(jj, kj);
var lj = jj.L, mj = jj.H, nj = jj.P, oj = [], pj = ja("metais", "Braço e ducha", d);
_(pj.m, [0, 0, 0], [0, 0, 1], 0.03, 0.01, kj.n);
var qj = nj - lj / 2, rj = mj - 0.035;
if (jj.eletrico > 0.5) {
var sj = 0.0655, tj = 0.156, uj = 0.05, vj = nj - sj;
W(pj.m, [[0, 0, 0.005], [0, 0, 0.05], [0, uj - tj * 0.32, vj - sj * 0.55]], 0.0105, kj.n, { rc: 0.03, arco: kj.arco });
var wj = ja("chuveiro", "Chuveiro elétrico", f);
T(wj.m, [[0, 0], [sj * 0.5, 0.003], [sj * 0.65, 0.015], [sj * 0.68, 0.04], [sj * 0.68, tj * 0.55], [sj * 0.76, tj * 0.66], [sj * 0.93, tj * 0.76], [sj, tj * 0.82], [sj, tj * 0.9], [sj * 0.88, tj * 0.96], [sj * 0.6, tj], [0, tj]], kj.N, { c: [0, uj, vj], eixo: [0, -1, 0] });
T(wj.m, [[0.012, 0], [0.012, 0.03], [0.015, 0.032], [0.015, 0.045]], kj.n, { c: [0, uj - tj * 0.32, vj - sj * 0.6], eixo: [0, 0, -1] });
var xj = ja("crivo", "Espalhador e seletor", h);
T(xj.m, [[sj * 0.86, 0], [sj * 0.86, 0.004], [0, 0.007]], kj.N, { c: [0, uj - tj, vj], eixo: [0, -1, 0] });
Q(xj.m, { x0: -0.022, x1: 0.022, y0: uj - 0.03, y1: uj - 0.018, z0: vj + sj * 0.6, z1: vj + sj * 0.72, r: 0.003, rad: 0.004 }, { k: 2, kv: 1 });
var yj = ja("furos", "Furos do espalhador", j), zj = [[sj * 0.2, 6], [sj * 0.42, 12], [sj * 0.64, 18]];
if (kj.N > 20) zj.forEach(function (Cj) { for (var Dj = 0; Dj < Cj[1]; Dj++) { var Ej = b * Dj / Cj[1]; T(yj.m, [[0.0022, 0], [0.001, 0.0022]], 5, { c: [Math.cos(Ej) * Cj[0], uj - tj - 0.0058, vj + Math.sin(Ej) * Cj[0]], eixo: [0, -1, 0] }); } });
T(xj.m, [[0.013, 0], [0.013, 0.008, 1], [0.010, 0.010], [0, 0.0105]], kj.n + 6, { c: [sj * 0.92, uj - tj * 0.84, vj], eixo: [1, 0, 0] });
oj.push(wj, xj); if (kj.N <= 20) T(yj.m, [[sj * 0.6, 0], [sj * 0.5, 0.0012]], 8, { c: [0, uj - tj - 0.0058, vj], eixo: [0, -1, 0] });
oj.push(yj);
oj.unshift(pj);
return oj;
}
if (jj.est > 0.5) return Eb(jj, kj);
W(pj.m, [[0, 0, 0.005], [0, 0, 0.04], [0, rj * 0.85, qj * 0.75], [0, rj, qj], [0, rj - 0.03, qj]], 0.0105, kj.n, { rc: 0.045, arco: kj.arco + 1 });
{
var Aj = lj / 2;
T(pj.m, [[0.011, 0], [0.016, 0.012], [Aj * 0.7, 0.024], [Aj, 0.032], [Aj * 0.99, 0.04], [Aj * 0.94, 0.044]], kj.N, { c: [0, rj - 0.03, qj], eixo: [0, -1, 0] });
var Bj = ja("crivo", "Face do crivo", g);
T(Bj.m, [[Aj * 0.92, 0], [Aj * 0.92, 0.002], [0, 0.004]], kj.N, { c: [0, rj - 0.03 - 0.044, qj], eixo: [0, -1, 0] });
oj.push(Bj);
}
oj.unshift(pj);
return oj;
}
function Eb(jj, kj) {
var lj = ja("metais", "Braço e ducha", d), mj = ja("canopla", "Flange de apoio", d, true), nj = ja("crivo", "Face do crivo", k), oj = ja("bicos", "Bicos do crivo", j);
var pj = 0.0479, qj = 0.34, rj = [0, -Math.cos(qj), Math.sin(qj)], sj = [0, -0.1137, 0.2237 - pj], tj = 0.066, uj = v(sj, x(rj, tj)), vj = kj.R, wj, xj;
Pb(mj.m, [0, 0, 0], [0, 0, 1], 0.026, 0.014, kj.R);
W(lj.m, [[0, 0, 0.006], [0, 0, uj[2] + rj[2] / rj[1] * -uj[1]], uj], 0.0105, kj.n + 2, { rc: 0.075, arco: kj.arco + 4, up: [1, 0, 0] });
T(lj.m, [[0.0105, -0.006], [0.0162, -0.004, 1], [0.0162, 0.012, 1], [0.0125, 0.014, 1], [0.0196, 0.019], [0.0245, 0.027], [0.0252, 0.034], [0.0215, 0.041, 1], [0.028, 0.048], [0.039, 0.0535], [0.0468, 0.057], [pj, 0.06, 1], [pj, 0.064, 1], [0.0445, tj, 1], [0.043, tj - 0.001]], vj, { c: uj, eixo: rj });
T(nj.m, [[0.043, -0.001], [0.043, 0.0012, 1], [0.012, 0.0022], [0, 0.0024]], vj, { c: sj, eixo: rj });
var yj = B(z(rj, [1, 0, 0])), zj = [[0.0105, 6], [0.022, 11], [0.0335, 17]];
if (kj.N > 12) zj.forEach(function (Bj) {
if (kj.N <= 20) Bj = [Bj[0], Math.ceil(Bj[1] / 2)];
for (wj = 0; wj < Bj[1]; wj++) { var Cj = b * wj / Bj[1]; xj = w(sj, w(x([1, 0, 0], Bj[0] * Math.cos(Cj)), x(yj, Bj[0] * Math.sin(Cj)))); T(oj.m, [[0.0021, 0.0012], [0.0012, 0.0042]], 5, { c: xj, eixo: rj }); }
});
if (kj.N <= 12) T(oj.m, [[0.012, 0.002], [0.009, 0.0036]], 8, { c: sj, eixo: rj });
var Aj = [lj, mj, nj, oj];
return dc(Aj, jj.L, jj.H, jj.P);
}
function Fb(jj, kj) {
var lj = [jj[0]], mj, nj, oj;
for (mj = 0; mj < jj.length - 1; mj++) {
var pj = jj[Math.max(0, mj - 1)], qj = jj[mj], rj = jj[mj + 1], sj = jj[Math.min(jj.length - 1, mj + 2)], tj = Math.max(2, Math.ceil(A(v(rj, qj)) / kj));
for (nj = 1; nj <= tj; nj++) {
var uj = nj / tj, vj = uj * uj, wj = vj * uj, xj = [0, 0, 0];
for (oj = 0; oj < 3; oj++) xj[oj] = 0.5 * (2 * qj[oj] + (rj[oj] - pj[oj]) * uj + (2 * pj[oj] - 5 * qj[oj] + 4 * rj[oj] - sj[oj]) * vj + (3 * qj[oj] - pj[oj] - 3 * rj[oj] + sj[oj]) * wj);
lj.push(xj);
}
}
return lj;
}
var Gb = 0.42, Hb = 0.10;
function Ib(jj, kj) {
var lj = kj.m.v, mj = 0, nj; for (nj = 1; nj < lj.length; nj += 3) if (lj[nj] < mj) mj = lj[nj];
if (mj >= -Gb) return jj;
var oj = (Gb - Hb) / (-mj - Hb);
for (nj = 1; nj < lj.length; nj += 3) if (lj[nj] < -Hb) lj[nj] = -Hb + (lj[nj] + Hb) * oj;
return jj;
}
var Jb = [null,
{ g: "m", gh: 0.138, c: "q", cs: 0.0594, k: "sq", der: 1 }, { g: "m", gh: 0.1403, c: "q", cs: 0.059, k: "edge", der: 1 },
{ g: "m", gh: 0.1403, c: "q", cs: 0.0592, k: "cross", der: 1 }, { g: "m", gh: 0.1383, c: "q", cs: 0.0467, ch: 0.0592, k: "epic", der: 1 },
{ g: "m", gh: 0.1383, c: "q", cs: 0.0466, ch: 0.0592, k: "kira", der: 1 }, { g: "m", gh: 0.14, c: "q", cs: 0.06, k: "priori", der: 1 },
{ g: "m", gh: 0.167, c: "r", cs: 0.052, k: "prov", der: 1 }, { g: "m", gh: 0.154, c: "r", cs: 0.06, k: "astor", der: 1 },
{ g: "m", gh: 0.1669, c: "q", cs: 0.0592, k: "match", der: 1 }, { g: "m", gh: 0.1403, c: "r", cs: 0.059, k: "adhara", der: 1 },
{ g: "m", gh: 0.14, c: "q", cs: 0.0592, k: "stillo", der: 1 }, { g: "m", gh: 0.1669, c: "q", cs: 0.0592, k: "next", der: 1 },
{ g: "m", gh: 0.1403, c: "q", cs: 0.0592, k: "city", der: 1 }, { g: "m", gh: 0.138, c: "r", cs: 0.06, k: "loggica", der: 1 },
{ g: "m", gh: 0.138, c: "r", cs: 0.0595, k: "street", der: 1 }, { g: "m", gh: 0.138, c: "r", cs: 0.06, k: "triplus", der: 1 },
{ g: "a", gh: 0.1193, c: "r", cs: 0.0595, k: "itapema", der: 1 }, { g: "a", gh: 0.1043, c: "r", cs: 0.0526, k: "itapema", der: 0 },
{ g: "a", gh: 0.1193, c: "r", cs: 0.0595, k: "delicatta", der: 1 }, { g: "a", gh: 0.1193, c: "r", cs: 0.052, k: "delicatta", der: 0 },
{ g: "a", gh: 0.1586, c: "r", cs: 0.0595, k: "riva", der: 1 }, { g: "a", gh: 0.1586, c: "r", cs: 0.052, k: "riva", der: 0 },
{ g: "a", gh: 0.1065, c: "r", cs: 0.0595, k: "inova", der: 1 }, { g: "a", gh: 0.1065, c: "r", cs: 0.0526, k: "inova", der: 0 },
{ g: "a", gh: 0.1513, c: "r", cs: 0.052, k: "trio", der: 0 }, { g: "a", gh: 0.1348, c: "r", cs: 0.0595, k: "trio", der: 1 },
{ g: "m", gh: 0.1383, c: "r", cs: 0.052, k: "" }, { g: "m", gh: 0.1383, c: "r", cs: 0.052, k: "", ouro: 1 },
{ g: "a", gh: 0.158, c: "r", cs: 0.052, k: "brilho", der: 0 }, { g: "a", gh: 0.1586, c: "r", cs: 0.0587, k: "pertutti", der: 0 },
{ g: "a", gh: 0.158, c: "r", cs: 0.0526, k: "fiesta", der: 0 }];
var Kb = { sq: 0.018, edge: 0.021, cross: 0.013, epic: 0.021, kira: 0.019, priori: 0.016, prov: 0.018, astor: 0.030, match: 0.028,
adhara: 0.0125, stillo: 0.017, next: 0.018, city: 0.0125, loggica: 0.038, street: 0.042, triplus: 0.053, itapema: 0.0434, delicatta: 0.028,
riva: 0.0495, inova: 0.038, trio: 0.045, brilho: 0.061, pertutti: 0.049, fiesta: 0.0595 };
function Lb(jj, kj, lj, mj) {
var nj = [0, 0, lj], oj = [0, 0, 1];
function pj(rj, sj) { T(jj, [[rj, 0, 1], [rj, sj - 0.002, 1], [rj * 0.8, sj]], 16, { c: nj, eixo: oj }); }
function qj(rj, sj, tj, uj, vj) { fc(jj, -rj, rj, -sj, 0.010, lj + tj, lj + uj, null, vj); }
if (kj === "sq") { fc(jj, -0.012, 0.012, -0.012, 0.012, lj - 0.001, lj + 0.012, null, 0.001); qj(0.009, 0.069, 0.010, 0.018, 0.001); }
else if (kj === "edge") { pj(0.0125, 0.012); W(jj, [[0, 0, lj + 0.004], [0, 0, lj + 0.012], [0, -0.070, lj + 0.012]], 0.0085, mj.n, { rc: 0.010, arco: mj.arco, up: [1, 0, 0] }); }
else if (kj === "cross") Ad(jj, nj, oj, 0.034);
else if (kj === "epic") { pj(0.015, 0.012); Sb(jj, [[0, 0.006, lj + 0.010], [0, -0.012, lj + 0.015], [0, -0.038, lj + 0.015], [0, -0.060, lj + 0.011]], [[0.012, 0.006], [0.0115, 0.0055], [0.010, 0.005], [0.007, 0.004]], 10, 3); }
else if (kj === "kira") { fc(jj, -0.012, 0.012, -0.012, 0.012, lj - 0.001, lj + 0.010, null, 0.004); qj(0.010, 0.060, 0.008, 0.019, 0.002); }
else if (kj === "priori") { pj(0.015, 0.008); qj(0.014, 0.055, 0.004, 0.016, 0.008); }
else if (kj === "prov") { pj(0.0125, 0.018); de(jj, [0, 0, lj + 0.009], [1, 0, 0], 0.048); }
else if (kj === "astor") me(jj, nj, oj, 0.027, 0.030);
else if (kj === "match") { pj(0.011, 0.020); se(jj, nj, oj); }
else if (kj === "adhara") Ae(jj, nj, oj);
else if (kj === "stillo") { pj(0.012, 0.010); qj(0.008, 0.056, 0.008, 0.017, 0.001); }
else if (kj === "next") { fc(jj, -0.012, 0.012, -0.012, 0.012, lj - 0.001, lj + 0.008, null, 0.0015); qj(0.020, 0.045, 0.006, 0.018, 0.002); }
else if (kj === "city") rd(jj, nj, oj);
else if (kj === "loggica") { pj(0.0165, 0.032); Ob(jj, [0, 0, lj + 0.022], [0, -0.040, lj + 0.038], 0.0042, 8); }
else if (kj === "street") ad(jj, nj, oj);
else if (kj === "triplus") dd(jj, nj, oj);
else if (kj === "itapema") Kc(jj, nj, oj);
else if (kj === "delicatta") Mc(jj, nj, oj);
else if (kj === "riva") Oc(jj, nj, oj);
else if (kj === "inova") Qc(jj, nj, oj);
else if (kj === "trio") _e(jj, nj, oj);
else if (kj === "brilho") sc(jj, nj, oj);
else if (kj === "pertutti") qg(jj, nj, oj);
else if (kj === "fiesta") ng(jj, nj, oj);
}
function Mb(jj, kj) {
var lj = Jb[Math.round(jj.des)], mj = kj.R, nj = 0.125, oj = 0.036, pj;
var qj = lj.ouro ? l : d;
var rj = ja("metais", "Registro, suporte e gatilho", qj), sj = ja("flexivel", "Flexível", qj, true), tj = ja("crivo", "Crivo do gatilho", j), uj = ja("gatilho", lj.g === "a" ? "Gatilho (ABS)" : "Gatilho", lj.g === "a" ? f : qj);
var vj = -0.068, wj = 0.036, xj = -0.052;
if (lj.k) {
var yj = Math.max(0.030, jj.P - Kb[lj.k]);
wj = Math.min(0.036, yj - 0.012);
if (lj.c === "q") fc(rj.m, -lj.cs / 2, lj.cs / 2, -(lj.ch || lj.cs) / 2, (lj.ch || lj.cs) / 2, 0, 0.012, null, lj.ch ? 0.010 : 0.002);
else Pb(rj.m, [0, 0, 0], [0, 0, 1], lj.cs / 2, 0.014, mj);
Ob(rj.m, [0, 0, 0.010], [0, 0, yj + 0.002], 0.0132, kj.n + 4);
if (lj.der) T(rj.m, [[0.0095, 0], [0.0095, 0.016, 1], [0.0115, 0.017, 1], [0.0115, 0.027, 1], [0.008, 0.028]], kj.n + 2, { c: [0, 0.006, wj], eixo: [0, 1, 0] });
T(rj.m, [[0.0105, 0], [0.0095, 0.022], [0.0095, 0.030, 1], [0.0112, 0.032, 1], [0.0112, 0.044, 1], [0.0085, 0.046]], kj.n + 2, { c: [0, -0.008, wj], eixo: [0, -1, 0] });
Lb(rj.m, lj.k, yj, kj);
} else {
wj = 0.030; xj = -0.040;
Pb(rj.m, [0, 0, 0], [0, 0, 1], lj.cs / 2, 0.012, mj);
W(rj.m, [[0, 0, 0.008], [0, 0, wj], [0, xj, wj]], 0.011, kj.n + 2, { rc: 0.012, arco: kj.arco + 1, up: [1, 0, 0] });
T(rj.m, [[0.0112, 0], [0.0112, 0.012, 1], [0.0085, 0.014]], kj.n + 2, { c: [0, xj, wj], eixo: [0, -1, 0] });
}
T(rj.m, [[0.0155, 0, 1], [0.0168, 0.0015], [0.0168, 0.005, 1], [0.009, 0.010], [0.0085, oj - 0.012]], kj.n + 6, { c: [nj, -0.018, 0], eixo: [0, 0, 1] });
T(rj.m, [[0.0135, 0, 1], [0.0172, 0.002, 1], [0.0172, 0.020, 1], [0.0135, 0.022, 1]], kj.n + 6, { c: [nj, -0.029, oj] });
var zj, Aj, Bj, Cj, Dj, Ej = uj.m.v.length, Fj = tj.m.v.length, Gj;
if (lj.g === "m") {
var Hj = lj.gh / 0.138;
T(uj.m, [[0.0072, 0, 1], [0.0092, 0.003, 1], [0.0092, 0.014, 1], [0.0122, 0.018], [0.0118, 0.058], [0.0112, 0.096], [0.0122, 0.118], [0.0118, 0.126]], kj.n + 6, { c: [nj, vj, oj] });
zj = B([0, 0.28, 1]); Aj = [nj, 0.064, oj - 0.008];
T(uj.m, [[0.0075, 0], [0.0128, 0.004], [0.0142, 0.014], [0.0158, 0.030], [0.0172, 0.040, 1], [0.0172, 0.045, 1], [0.0142, 0.046, 1], [0.0135, 0.0448]], kj.n + 6, { c: Aj, eixo: zj });
Bj = w(Aj, x(zj, 0.0448)); Cj = B(z(zj, [1, 0, 0]));
T(tj.m, [[0.0135, 0], [0.0135, 0.0008, 1], [0, 0.0016]], kj.n + 6, { c: Bj, eixo: zj });
Sb(uj.m, [[nj, 0.060, oj + 0.020], [nj, 0.052, oj + 0.029], [nj, 0.034, oj + 0.0305], [nj, 0.012, oj + 0.027], [nj, 0.000, oj + 0.0215]],
[[0.0062, 0.004], [0.0058, 0.0034], [0.0052, 0.0028], [0.0048, 0.0026], [0.0028, 0.0016]], kj.N > 20 ? 10 : 6, 2.6);
for (pj = Ej + 1; pj < uj.m.v.length; pj += 3) uj.m.v[pj] = vj + (uj.m.v[pj] - vj) * Hj;
for (pj = Fj + 1; pj < tj.m.v.length; pj += 3) tj.m.v[pj] = vj + (tj.m.v[pj] - vj) * Hj;
} else {
var Ij = vj + lj.gh - 0.0145;
T(rj.m, [[0.0085, 0, 1], [0.0112, 0.002, 1], [0.0112, 0.010, 1], [0.0095, 0.011]], kj.n + 4, { c: [nj, vj - 0.004, oj] });
T(uj.m, [[0.0105, 0.006, 1], [0.012, 0.012], [0.012, lj.gh - 0.030], [0.0128, lj.gh - 0.018]], kj.n + 6, { c: [nj, vj, oj] });
zj = B([0, 0.12, 1]); Aj = [nj, Ij - 0.002, oj - 0.020];
T(uj.m, [[0.009, 0], [0.0135, 0.006, 1], [0.0128, 0.026], [0.0142, 0.040], [0.0142, 0.058, 1], [0.012, 0.059, 1], [0.0115, 0.0575]], kj.n + 6, { c: Aj, eixo: zj });
Bj = w(Aj, x(zj, 0.0578));
T(tj.m, [[0.0114, 0], [0.0114, 0.0008, 1], [0, 0.0016]], kj.n + 6, { c: Bj, eixo: zj });
Sb(uj.m, [[nj, Ij - 0.010, oj + 0.012], [nj, Ij - 0.022, oj + 0.022], [nj, Ij - 0.040, oj + 0.022], [nj, Ij - 0.050, oj + 0.015]],
[[0.0058, 0.0034], [0.0052, 0.003], [0.0048, 0.0026], [0.0028, 0.0016]], kj.N > 20 ? 10 : 6, 2.6);
Cj = B(z(zj, [1, 0, 0]));
}
if (kj.N > 20) for (pj = 0; pj < 13; pj++) {
var Jj = pj === 0 ? 0 : (pj < 5 ? 0.0042 : 0.0082), Kj = pj < 5 ? b * pj / 4 : b * (pj - 4) / 9;
Dj = w(Bj, w([Jj * Math.cos(Kj), 0, 0], x(Cj, Jj * Math.sin(Kj))));
if (lj.g === "m") Dj[1] = vj + (Dj[1] - vj) * (lj.gh / 0.138);
T(rj.m, [[0.0014, 0.0006], [0.0006, 0.0028]], 5, { c: Dj, eixo: zj });
}
var Lj = Fb([[0, xj, wj], [-0.006, -0.16, 0.040], [-0.012, -0.30, 0.046], [0.035, -0.405, 0.050], [0.115, -0.40, 0.050], [0.168, -0.30, 0.046], [0.160, -0.17, 0.040], [nj, vj, oj]],
kj.N > 20 ? 0.0105 : (kj.N > 12 ? 0.022 : 0.045));
W(sj.m, Lj, 0.0068, 6, { rc: 0, up: [0, 0, 1], raio: function (Nj) { return kj.N > 20 && Nj % 2 ? 0.0050 : 0.0074; } });
T(sj.m, [[0.0085, 0], [0.0085, 0.016, 1], [0.0068, 0.018]], kj.n, { c: [0, xj, wj], eixo: [0, -1, 0] });
var Mj = [rj, uj, sj]; if (tj.m.f.length) Mj.splice(1, 0, tj);
return Ib(dc(Mj, jj.W, jj.H, jj.P), sj);
}
function Nb(jj, kj) {
var lj = ja("metais", "Registro, suporte e gatilho", d), mj = ja("flexivel", "Flexível", d, true), nj = ja("crivo", "Crivo do gatilho", j), oj = ja("gatilho", "Gatilho (ABS)", f);
if (Math.round(u(jj.des, 0)) > 0) return Mb(jj, kj);
var pj = 0.125, qj = 0.036, rj = kj.R;
Pb(lj.m, [0, 0, 0], [0, 0, 1], 0.026, 0.012, rj);
Ob(lj.m, [0, 0, 0.010], [0, 0, 0.060], 0.0132, kj.n + 4);
T(lj.m, [[0.0132, 0], [0.0152, 0.0015, 1], [0.0152, 0.008, 1], [0.0105, 0.010, 1], [0.0062, 0.013]], kj.n + 4, { c: [0, 0, 0.053], eixo: [0, 0, 1] });
Rb(lj.m, [0, 0, 0.0745], [0, 0, 1], 0.028, kj, Math.PI / 2);
T(lj.m, [[0.0105, 0], [0.0095, 0.022], [0.0095, 0.03, 1], [0.0112, 0.032, 1], [0.0112, 0.044, 1], [0.0085, 0.046]], kj.n + 2, { c: [0, -0.008, 0.036], eixo: [0, -1, 0] });
T(lj.m, [[0.0155, 0, 1], [0.0168, 0.0015], [0.0168, 0.005, 1], [0.009, 0.010], [0.0085, qj - 0.012]], kj.n + 6, { c: [pj, -0.018, 0], eixo: [0, 0, 1] });
T(lj.m, [[0.0135, 0, 1], [0.0172, 0.002, 1], [0.0172, 0.020, 1], [0.0135, 0.022, 1]], kj.n + 6, { c: [pj, -0.029, qj] });
T(oj.m, [[0.0072, 0, 1], [0.0092, 0.003, 1], [0.0092, 0.014, 1], [0.0122, 0.018], [0.0118, 0.058], [0.0112, 0.096], [0.0122, 0.118], [0.0118, 0.126]], kj.n + 6, { c: [pj, -0.068, qj] });
var sj = B([0, 0.28, 1]), tj = [pj, 0.064, qj - 0.008];
T(oj.m, [[0.0075, 0], [0.0128, 0.004], [0.0142, 0.014], [0.0158, 0.030], [0.0172, 0.040, 1], [0.0172, 0.045, 1], [0.0142, 0.046, 1], [0.0135, 0.0448]], kj.n + 6, { c: tj, eixo: sj });
var uj = w(tj, x(sj, 0.0448)), vj = B(z(sj, [1, 0, 0])), wj, xj;
T(nj.m, [[0.0135, 0], [0.0135, 0.0008, 1], [0, 0.0016]], kj.n + 6, { c: uj, eixo: sj });
if (kj.N > 20) for (wj = 0; wj < 13; wj++) {
var yj = wj === 0 ? 0 : (wj < 5 ? 0.0048 : 0.0094), zj = wj < 5 ? b * wj / 4 : b * (wj - 4) / 9;
xj = w(uj, w([yj * Math.cos(zj), 0, 0], x(vj, yj * Math.sin(zj))));
T(lj.m, [[0.0015, 0.0006], [0.0006, 0.0028]], 5, { c: xj, eixo: sj });
}
Sb(oj.m, [[pj, 0.060, qj + 0.020], [pj, 0.052, qj + 0.029], [pj, 0.034, qj + 0.0305], [pj, 0.012, qj + 0.027], [pj, 0.000, qj + 0.0215]],
[[0.0062, 0.004], [0.0058, 0.0034], [0.0052, 0.0028], [0.0048, 0.0026], [0.0028, 0.0016]], kj.N > 20 ? 10 : 6, 2.6);
var Aj = Fb([[0, -0.052, 0.036], [-0.006, -0.16, 0.040], [-0.012, -0.30, 0.046], [0.035, -0.405, 0.050], [0.115, -0.40, 0.050], [0.168, -0.30, 0.046], [0.160, -0.17, 0.040], [pj, -0.068, qj]],
kj.N > 20 ? 0.0105 : (kj.N > 12 ? 0.022 : 0.045));
W(mj.m, Aj, 0.0068, 6, { rc: 0, up: [0, 0, 1], raio: function (Cj) { return kj.N > 20 && Cj % 2 ? 0.0050 : 0.0074; } });
T(mj.m, [[0.0085, 0], [0.0085, 0.016, 1], [0.0068, 0.018]], kj.n, { c: [0, -0.052, 0.036], eixo: [0, -1, 0] });
var Bj = [lj, oj, mj]; if (nj.m.f.length) Bj.splice(1, 0, nj);
return Ib(dc(Bj, jj.W, jj.H, jj.P), mj);
}
function Ob(jj, kj, lj, mj, nj) {
var oj = v(lj, kj), pj = A(oj), qj = Math.min(mj * 0.22, pj * 0.2);
return T(jj, [[mj - qj, 0, 1], [mj, qj, 1], [mj, pj - qj, 1], [mj - qj, pj, 1]], nj, { c: kj, eixo: oj });
}
function Pb(jj, kj, lj, mj, nj, oj) {
return T(jj, [[mj * 0.95, 0, 1], [mj, 0.0016], [mj * 0.98, 0.0038, 1], [mj * 0.83, nj * 0.62], [mj * 0.62, nj * 0.96], [mj * 0.46, nj, 1]], oj, { c: kj, eixo: lj });
}
function Qb(jj, kj, lj, mj, nj) {
return T(jj, [[lj * 0.95, 0, 1], [lj, 0.0048, 1], [lj * 0.9, mj * 0.3], [lj * 0.7, mj * 0.66], [lj * 0.56, mj * 0.9, 1], [lj * 0.46, mj, 1]], nj.R, { c: kj });
}
function Rb(jj, kj, lj, mj, nj, oj) {
var pj = B(lj), qj = S(pj), rj = qj[0], sj = qj[1], tj = nj.N > 20 ? 8 : (nj.N > 12 ? 6 : 4), uj, vj, wj;
T(jj, [[0.0078, -0.0085, 1], [0.0098, -0.0065], [0.0104, 0.004], [0.0086, 0.008], [0, 0.011]], nj.N > 20 ? 16 : (nj.N > 12 ? 12 : 8), { c: kj, eixo: pj });
var xj = [[0.007, 0.0080, 0.0056, 0, 0], [mj * 0.52, 0.0062, 0.0046, 0.07, -0.0003], [mj * 0.82, 0.0066, 0.0043, 0.14, 0.0004], [mj * 0.96, 0.0070, 0.0042, 0.18, 0.0018], [mj * 1.02, 0.0038, 0.0026, 0.19, 0.0028]];
for (uj = 0; uj < 3; uj++) {
var yj = [];
for (vj = 0; vj < xj.length; vj++) {
var zj = xj[vj], Aj = (oj || 0) + b * uj / 3 + zj[3], Bj = w(x(rj, Math.cos(Aj)), x(sj, Math.sin(Aj))), Cj = z(pj, Bj), Dj = [];
for (wj = 0; wj < tj; wj++) {
var Ej = b * wj / tj;
Dj.push(w(w(w(kj, x(Bj, zj[0])), x(Cj, zj[1] * Math.cos(Ej))), x(pj, zj[4] + zj[2] * Math.sin(Ej))));
}
yj.push(Dj);
}
L(jj, yj);
}
return jj;
}
function Sb(jj, kj, lj, mj, nj) {
var oj = [], pj, qj, rj = 2 / (nj || 2);
for (pj = 0; pj < kj.length; pj++) {
var sj = B(v(kj[Math.min(pj + 1, kj.length - 1)], kj[Math.max(pj - 1, 0)])), tj = z(sj, [1, 0, 0]), uj = [];
for (qj = 0; qj < mj; qj++) {
var vj = b * qj / mj, wj = Math.cos(vj), xj = Math.sin(vj);
uj.push(w(w(kj[pj], [lj[pj][0] * s(wj) * Math.pow(Math.abs(wj), rj), 0, 0]), x(tj, lj[pj][1] * s(xj) * Math.pow(Math.abs(xj), rj))));
}
oj.push(uj);
}
return L(jj, oj);
}
function Tb(jj, kj, lj, mj, nj, oj, pj, qj, rj, sj, tj) {
var uj = [[kj, lj, mj]], vj = sj.N > 20 ? 11 : (sj.N > 12 ? 8 : 6), wj, xj;
for (wj = 0; wj <= vj; wj++) { xj = Math.PI - (Math.PI - 0.12) * wj / vj; uj.push([kj, nj + pj * Math.sin(xj), mj + oj + oj * Math.cos(xj)]); }
var yj = uj[uj.length - 1], zj = B([0, -1, 0.2]), Aj = 0.02, Bj = qj + Aj * 0.98;
var Cj = yj[1] > Bj ? w(yj, x(zj, (yj[1] - Bj) / -zj[1])) : yj;
uj.push(Cj);
W(jj, uj, rj, sj.N > 20 ? 14 : (sj.N > 12 ? 10 : 6), { rc: 0, up: [1, 0, 0] });
if (tj) T(jj, [[rj * 0.7, 0], [rj * 0.7, 0.0035]], sj.n, { c: Cj, eixo: zj });
var Dj = tj ? w(Cj, x(zj, 0.0035)) : Cj;
T(jj, [[rj * 1.02, 0, 1], [rj * 1.18, 0.0014, 1], [rj * 1.18, Aj * 0.64], [rj * 1.05, Aj * 0.69, 1], [rj * 1.18, Aj * 0.74], [rj * 1.18, Aj, 1], [rj * 0.66, Aj - 0.0022, 1]], sj.n + 6, { c: Dj, eixo: zj });
return [Dj[2] + zj[2] * Aj, Dj[1] + zj[1] * Aj];
}
function Ub(jj, kj, lj, mj) {
T(jj, [[0.0126, 0.004], [0.0112, 0.014, 1], [0.0098, 0.024, 1], [0.0064, 0.026, 1], [0.0064, lj - 0.017, 1], [0.0088, lj - 0.0155, 1], [0.0088, lj - 0.003, 1]], mj.n + 2, { c: kj });
return jj;
}
function Vb(jj, kj) {
var lj = jj[0].m, mj = ja("espigao", "Bico para mangueira", f);
Pb(lj, [0, 0, 0], [0, 0, 1], 0.026, 0.012, kj.R);
Ob(lj, [0, 0, 0.010], [0, 0, 0.052], 0.0112, kj.n + 2);
T(lj, [[0.0112, 0], [0.0132, 0.001, 1], [0.0132, 0.006, 1], [0.0112, 0.007]], kj.n, { c: [0, 0, 0.014], eixo: [0, 0, 1] });
T(lj, [[0.0112, 0], [0.0146, 0.008], [0.0150, 0.016], [0.0122, 0.028]], kj.n + 2, { c: [0, 0, 0.048], eixo: [0, 0, 1] });
Ub(lj, [0, 0, 0.062], 0.057, kj);
Rb(lj, [0, 0.060, 0.062], [0, 1, 0], 0.0285, kj, Math.PI / 2);
var nj = B([0, -1, 0.24]), oj = [0, -0.020, 0.0915];
W(lj, [[0, 0, 0.070], [0, -0.001, 0.081], [0, -0.008, 0.0885], oj], 0.0108, kj.n, { rc: 0.012, arco: kj.kv, up: [1, 0, 0] });
T(lj, [[0.0122, 0, 1], [0.0165, 0.0022, 1], [0.0165, 0.0095, 1], [0.0134, 0.0115, 1], [0.0105, 0.012]], kj.n + 6, { c: w(oj, x(nj, -0.001)), eixo: nj });
[-1, 1].forEach(function (pj) { var qj = w(oj, x(nj, 0.005)); Q(lj, { x0: pj > 0 ? 0.015 : -0.0205, x1: pj > 0 ? 0.0205 : -0.015, y0: qj[1] - 0.0035, y1: qj[1] + 0.0035, z0: qj[2] - 0.0045, z1: qj[2] + 0.0045, r: 0, rad: 0.002 }, { k: 1, kv: 0 }); });
T(mj.m, [[0.0062, 0, 1], [0.0062, 0.008, 1], [0.0078, 0.010, 1], [0.0062, 0.0125, 1], [0.0075, 0.0145, 1], [0.0062, 0.018, 1], [0.0052, 0.022]], Math.max(8, kj.n - 4), { c: w(oj, x(nj, 0.010)), eixo: nj });
jj.push(mj);
}
function Wb(jj, kj) {
Pb(jj, [0, 0, 0], [0, 0, 1], 0.026, 0.012, kj.R);
Ob(jj, [0, 0, 0.010], [0, 0, 0.098], 0.0108, kj.n + 2);
T(jj, [[0.0108, 0, 1], [0.0128, 0.001, 1], [0.0128, 0.007, 1], [0.0108, 0.008, 1]], kj.n + 2, { c: [0, 0, 0.013], eixo: [0, 0, 1] });
T(jj, [[0.0108, 0], [0.0142, 0.008], [0.0144, 0.016], [0.0115, 0.028]], kj.N > 20 ? 20 : kj.n + 2, { c: [0, 0, 0.087], eixo: [0, 0, 1] });
Ub(jj, [0, 0, 0.101], 0.062, kj);
Rb(jj, [0, 0.0645, 0.101], [0, 1, 0], 0.0285, kj, Math.PI / 2);
Sb(jj, [[0, 0, 0.108], [0, -0.0004, 0.120], [0, -0.0026, 0.1305], [0, -0.0072, 0.1385], [0, -0.0138, 0.1428], [0, -0.0224, 0.1432]],
[[0.0108, 0.0108], [0.0106, 0.0106], [0.0101, 0.0101], [0.0093, 0.0093], [0.0085, 0.0085], [0.0082, 0.0082]], kj.N > 20 ? 16 : (kj.N > 12 ? 10 : 8));
}
function Xb(jj, kj) {
T(jj, [[0.022, 0, 1], [0.0236, 0.0018], [0.0236, 0.0042, 1], [0.0212, 0.0072], [0.0186, 0.018], [0.0172, 0.032], [0.0168, 0.044], [0.0152, 0.052, 1], [0.0096, 0.055, 1], [0.0072, 0.058, 1], [0.0072, 0.068]], kj.R, { c: [0, 0, 0] });
Rb(jj, [0, 0.072, 0], [0, 1, 0], 0.030, kj, -Math.PI / 6);
Sb(jj, [[0, 0.026, 0.004], [0, 0.0285, 0.018], [0, 0.033, 0.034], [0, 0.040, 0.062], [0, 0.047, 0.090], [0, 0.050, 0.108], [0, 0.0495, 0.116], [0, 0.0485, 0.119]],
[[0.0145, 0.017], [0.0142, 0.0148], [0.013, 0.0118], [0.012, 0.0096], [0.0126, 0.0092], [0.0132, 0.0094], [0.0128, 0.0088], [0.0112, 0.0074]], kj.N > 20 ? 14 : 8, 3.2);
T(jj, [[0.0078, 0], [0.0078, 0.004], [0.006, 0.0045]], kj.n, { c: [0, 0.046, 0.107], eixo: [0, -1, 0.14] });
}
function Yb(jj, kj, lj, mj, nj) {
var oj = kj[0], pj = kj[1], qj = kj[2], rj = lj / 0.21;
T(jj, [[0.0118, 0, 1], [0.0128, 0.0015], [0.0128, 0.006, 1], [0.0098, 0.0078]], nj.n + 2, { c: [oj, pj + 0.032 * rj, qj] });
Tb(jj, oj, pj + 0.03 * rj, qj, pj + 0.134 * rj, mj / 2 - 0.0015, 0.066 * rj, pj + 0.1315 * rj, 0.0094, nj, false);
}
function Zb(jj, kj) {
var lj = B([1, 1, 0]);
Qb(jj, [0, 0, 0], 0.0236, 0.037, kj);
Yb(jj, [0, 0, 0], 0.21, 0.141, kj);
Ob(jj, [0.004, 0.019, 0], w([0.004, 0.019, 0], x(lj, 0.044)), 0.0112, kj.n + 2);
T(jj, [[0.0098, 0, 1], [0.0128, 0.0012, 1], [0.0128, 0.008, 1], [0.0094, 0.0095]], kj.n + 2, { c: w([0.004, 0.019, 0], x(lj, 0.036)), eixo: lj });
Ob(jj, w([0.004, 0.019, 0], x(lj, 0.044)), w([0.004, 0.019, 0], x(lj, 0.060)), 0.0062, kj.n);
Rb(jj, w([0.004, 0.019, 0], x(lj, 0.064)), lj, 0.030, kj, -Math.PI / 6);
}
function _b(jj, kj, lj, mj, nj, oj) {
Ob(jj, [kj, lj, mj], [kj + nj * 0.014, lj, mj], 0.0122, oj.n + 4);
T(jj, [[0.0058, 0, 1], [0.0052, 0.012], [0.0052, 0.070], [0.0056, 0.073], [0.004, 0.076], [0, 0.077]], oj.n, { c: [kj + nj * 0.007, lj, mj] });
}
function $b(jj, kj, lj, mj) {
T(jj, [[0.025, 0, 1], [0.026, 0.0012], [0.026, 0.0072], [0.025, 0.0085, 1], [0.0135, 0.0088, 1], [0.0128, 0.012]], mj.R, { c: [kj, 0, 0] });
Ob(jj, [kj, 0.010, 0], [kj, lj - 0.008, 0], 0.0122, mj.n + 4);
}
function ac(jj, kj) {
$b(jj, 0, 0.053, kj);
Ob(jj, [-0.024, 0.053, 0], [0.050, 0.053, 0], 0.0158, kj.n + 6);
Ob(jj, [0.0475, 0.053, 0], [0.056, 0.053, 0], 0.0132, kj.n + 4);
_b(jj, 0.056, 0.053, 0, 1, kj);
T(jj, [[0.0122, 0, 1], [0.0122, 0.012, 1], [0.0102, 0.014]], kj.n + 4, { c: [0, 0.064, 0] });
Tb(jj, 0, 0.062, 0, 0.240, 0.101, 0.097, 0.216, 0.0102, kj, true);
}
function bc(jj, kj) {
T(jj, [[0.029, 0, 1], [0.030, 0.0012], [0.030, 0.0072], [0.029, 0.0085, 1], [0.0145, 0.0088]], kj.R, { c: [0, 0, 0], eixo: [0, 0, 1] });
Ob(jj, [0, 0, 0.007], [0, 0, 0.032], 0.0135, kj.n + 4);
Ob(jj, [-0.024, 0, 0.040], [0.058, 0, 0.040], 0.0158, kj.n + 6);
_b(jj, 0.058, 0, 0.040, 1, kj);
Tb(jj, 0, 0.006, 0.040, 0.187, 0.102, 0.097, 0.164, 0.0102, kj, true);
}
function cc(jj, kj) {
T(jj, [[0.0235, 0, 1], [0.025, 0.0018], [0.025, 0.005, 1], [0.0196, 0.009, 1], [0.0186, 0.070], [0.0205, 0.074, 1], [0.0205, 0.084, 1], [0.016, 0.0855]], kj.R, { c: [0, 0, 0] });
T(jj, [[0.0158, 0.085], [0.0158, 0.096], [0.014, 0.1005], [0.008, 0.103], [0, 0.1035]], kj.R, { c: [0, 0, 0] });
Sb(jj, [[0, 0.046, 0.012], [0, 0.053, 0.035], [0, 0.063, 0.068], [0, 0.066, 0.090], [0, 0.0635, 0.103], [0, 0.0605, 0.106]],
[[0.0128, 0.015], [0.012, 0.0118], [0.0105, 0.0095], [0.0105, 0.0092], [0.0102, 0.0084], [0.0062, 0.005]], kj.N > 20 ? 14 : 8, 2.3);
T(jj, [[0.0072, 0], [0.0072, 0.006], [0.0055, 0.0065]], kj.n, { c: [0, 0.060, 0.094], eixo: [0, -1, 0.1] });
}
function dc(jj, kj, lj, mj) {
var nj = jj.filter(function (tj) { return !tj.acessorio; }), oj = [1e9, 1e9, 1e9], pj = [-1e9, -1e9, -1e9], qj, rj;
nj.forEach(function (tj) { for (rj = 0; rj < tj.m.v.length; rj++) { qj = rj % 3; if (tj.m.v[rj] < oj[qj]) oj[qj] = tj.m.v[rj]; if (tj.m.v[rj] > pj[qj]) pj[qj] = tj.m.v[rj]; } });
var sj = [kj / (pj[0] - oj[0]), lj / (pj[1] - oj[1]), mj / (pj[2] - oj[2])];
jj.forEach(function (tj) { for (rj = 0; rj < tj.m.v.length; rj++) tj.m.v[rj] *= sj[rj % 3]; });
return jj;
}
function ec(jj, kj) {
var lj = B([0, 1, 1]), mj, nj, oj = kj.N > 20 ? 20 : (kj.N > 12 ? 14 : 10);
function pj(xj) { return [0, lj[1] * xj, lj[2] * xj]; }
var qj = [[0, 0.023, 0.0285, -0.0025], [0.012, 0.0222, 0.0252, 0.0095], [0.03, 0.0212, 0.0216, 0.029], [0.055, 0.0205, 0.0196, 0.055], [0.078, 0.0196, 0.0186, 0.079]], rj = [];
for (mj = 0; mj < qj.length; mj++) {
var sj = qj[mj], tj = mj === 0 ? 0 : (mj === 1 ? 0.6 : 1), uj = [], vj;
for (vj = 0; vj < oj; vj++) {
nj = b * vj / oj;
var wj = b / 8 * tj;
uj.push([sj[1] * Math.cos(nj), sj[0] - sj[2] * Math.sin(nj) * Math.sin(wj), sj[3] + sj[2] * Math.sin(nj) * Math.cos(wj)]);
}
rj.push(uj);
}
L(jj, rj);
T(jj, [[0.019, 0, 1], [0.019, 0.007, 1], [0.0132, 0.008, 1], [0.0132, 0.016, 1], [0.018, 0.017, 1], [0.018, 0.027], [0.0155, 0.029], [0, 0.0295]], kj.R, { c: pj(0.109), eixo: lj });
Sb(jj, [[0, 0.062, 0.062], [0, 0.066, 0.085], [0, 0.064, 0.108], [0, 0.0605, 0.125], [0, 0.0585, 0.135]],
[[0.015, 0.0135], [0.0142, 0.0118], [0.0135, 0.0095], [0.012, 0.0072], [0.008, 0.0045]], kj.N > 20 ? 14 : 8, 2.3);
T(jj, [[0.0078, 0, 1], [0.0078, 0.0085, 1], [0.0055, 0.0095]], kj.n + 4, { c: [0, 0.0555, 0.1125], eixo: [0, -1, 0.36] });
}
function fc(jj, kj, lj, mj, nj, oj, pj, qj, rj) { return Q(jj, { x0: kj, x1: lj, y0: mj, y1: nj, z0: oj, z1: pj, r: 0.0012, rad: rj != null ? rj : 0.002 }, { k: 2, kv: 1 }); }
function gc(jj, kj, lj, mj) { return Sb(jj, kj, kj.map(function () { return [lj / 2, mj / 2]; }), 12, 9); }
function hc(jj, kj, lj, mj, nj, oj, pj) {
var qj = [[0, 0, kj], [0, 0, (kj + lj) / 2], [0, 0, lj]], rj, sj;
for (rj = 1; rj <= 7; rj++) { sj = (Math.PI / 2 - 0.21) * rj / 7; qj.push([0, nj * (1 - Math.cos(sj)) / (1 - Math.cos(Math.PI / 2 - 0.21)), lj + (mj - lj) * Math.sin(sj) / Math.sin(Math.PI / 2 - 0.21)]); }
return gc(jj, qj, oj, pj);
}
function ic(jj, kj, lj, mj, nj) {
var oj = C(), pj = jj.v.length / 3, qj = jj.f.length, rj;
nj(oj);
for (rj = 0; rj < oj.v.length; rj += 3) jj.v.push(lj + kj * oj.v[rj + 2], oj.v[rj + 1], mj + oj.v[rj]);
for (rj = 0; rj < oj.f.length; rj++) jj.f.push(oj.f[rj] + pj);
J(jj, qj);
}
function jc(jj) {
fc(jj, -0.036, 0.036, -0.025, 0.025, 0, 0.014, null);
fc(jj, -0.0275, 0.0275, -0.016, 0.018, 0.012, 0.070, null);
fc(jj, -0.022, 0.022, -0.008, 0.009, 0.068, 0.084, null);
hc(jj, 0.082, 0.140, 0.2395, -0.076, 0.035, 0.010);
fc(jj, 0.026, 0.050, -0.009, 0.009, 0.024, 0.044, null);
fc(jj, 0.046, 0.055, -0.011, 0.011, 0.022, 0.105, null);
}
function kc(jj) {
[-1, 0, 1].forEach(function (kj) { fc(jj, kj * 0.1 - 0.0295, kj * 0.1 + 0.0295, -0.0295, 0.0295, 0, 0.014, null); });
fc(jj, -0.020, 0.020, -0.012, 0.012, 0.012, 0.046, null);
hc(jj, 0.044, 0.130, 0.2455, -0.079, 0.035, 0.010);
[-1, 1].forEach(function (kj) {
fc(jj, kj * 0.1 - 0.012, kj * 0.1 + 0.012, -0.012, 0.012, 0.012, 0.080, null);
fc(jj, Math.min(kj * 0.088, kj * 0.166), Math.max(kj * 0.088, kj * 0.166), -0.012, 0.012, 0.078, 0.090, null);
});
}
function lc(jj, kj) {
fc(jj, kj - 0.0255, kj + 0.0255, 0, 0.010, -0.0275, 0.0275, null, 0.012);
fc(jj, kj - 0.0215, kj + 0.0215, 0.008, 0.015, -0.0225, 0.0225, null, 0.010);
}
function mc(jj, kj, lj) {
var mj = function (nj) { return kj * nj; };
Sb(jj, [[0, 0.012, 0], [0, mj(0.25), -0.001], [0, mj(0.48), 0.001], [0, mj(0.68), 0.009], [0, mj(0.82), 0.029], [0, mj(0.895), 0.057], [0, mj(0.925), lj * 0.68], [0, mj(0.915), lj * 0.86], [0, mj(0.895), lj - 0.004]],
[[0.018, 0.019], [0.0155, 0.0165], [0.0148, 0.0152], [0.015, 0.0145], [0.0155, 0.013], [0.0165, 0.012], [0.018, 0.0125], [0.019, 0.0135], [0.0165, 0.0115]], 14, 3.2);
T(jj, [[0.0085, 0], [0.0085, 0.008], [0.006, 0.0085]], 12, { c: [0, mj(0.875), lj - 0.0157], eixo: [0, -1, 0.17] });
}
function nc(jj) {
[-1, 1].forEach(function (kj) {
lc(jj, kj * 0.1);
ic(jj, kj, kj * 0.1, 0, function (lj) {
Sb(lj, [[0, 0.012, 0], [0, 0.034, 0], [0, 0.052, 0.004], [0, 0.064, 0.018], [0, 0.072, 0.040], [0, 0.078, 0.060], [0, 0.079, 0.06475]],
[[0.014, 0.015], [0.0115, 0.012], [0.0115, 0.0115], [0.013, 0.0095], [0.0125, 0.0075], [0.0105, 0.0065], [0.007, 0.004]], 10, 3);
});
});
lc(jj, 0); mc(jj, 0.210, 0.1414);
}
function oc(jj) {
lc(jj, 0); mc(jj, 0.191, 0.1405);
T(jj, [[0.0145, 0, 1], [0.0135, 0.064, 1], [0.010, 0.070]], 16, { c: [0, 0.120, -0.006], eixo: [0, 1, 0.09] });
Sb(jj, [[0, 0.190, -0.018], [0, 0.194, 0.002], [0, 0.197, 0.030], [0, 0.202, 0.058], [0, 0.210, 0.084], [0, 0.2165, 0.104]],
[[0.010, 0.0035], [0.015, 0.0065], [0.0105, 0.0048], [0.0115, 0.0042], [0.0165, 0.0042], [0.0185, 0.0034]], 10, 3);
}
function pc(jj, kj) {
var lj = [[0, 0.095, 0], [0, 0.200, 0]], mj, nj, oj = 0.104;
T(jj, [[0.0275, 0, 1], [0.028, 0.004], [0.0245, 0.045], [0.022, 0.080], [0.0195, 0.100, 1], [0.015, 0.110]], 20, { c: [0, 0, 0] });
Ob(jj, [0.010, 0.062, 0], [0.052, 0.062, 0], 0.0185, 16);
T(jj, [[0.0085, 0, 1], [0.0065, 0.030], [0.008, 0.100], [0.0105, 0.128, 1], [0.008, 0.133]], 12, { c: [0.058, 0.060, 0], eixo: [0.12, 1, 0] });
for (mj = 0; mj <= 10; mj++) { nj = Math.PI - (Math.PI - 0.16) * mj / 10; lj.push([0, 0.343 + oj * Math.sin(nj), oj + oj * Math.cos(nj)]); }
lj.push([0, 0.320, 2 * oj + 0.006]);
W(jj, lj, 0.0142, 14, { rc: 0, up: [1, 0, 0] });
T(jj, [[0.0142, 0, 1], [0.0165, 0.006], [0.0175, 0.050], [0.0235, 0.072, 1], [0.0235, 0.083, 1], [0.018, 0.086]], 18, { c: [0, 0.320, 2 * oj + 0.006], eixo: [0, -1, 0.17] });
var pj = ja("botao", "Botão do jato", "Preto"); fc(pj.m, -0.007, 0.007, 0.262, 0.296, 2 * oj + 0.0245, 2 * oj + 0.032, null, 0.005); kj.push(pj);
}
function qc(jj) {
var kj = [[0, 0.004, 0.078], [0, 0.154, 0.078]], lj, mj, nj = 0.0815;
[-1, 1].forEach(function (oj) {
T(jj, [[0.026, 0, 1], [0.026, 0.039, 1], [0.022, 0.041]], 20, { c: [oj * 0.1, 0, 0], eixo: [0, 0, 1] });
Ob(jj, [oj * 0.1, 0, 0.038], [oj * 0.1, 0, 0.092], 0.015, 14);
Ob(jj, [oj * 0.1, 0, 0.090], [oj * 0.1, 0, 0.122], 0.007, 10);
Ob(jj, [oj * 0.1, 0, 0.120], [oj * 0.1, 0, 0.136], 0.010, 12);
for (lj = 0; lj < 3; lj++) { mj = Math.PI / 2 + b * lj / 3 * 1; Ob(jj, [oj * 0.1, 0, 0.130], [oj * 0.1 + 0.026 * Math.cos(mj), 0.026 * Math.sin(mj), 0.130], 0.0048, 8); }
});
Ob(jj, [-0.1, 0, 0.076], [0.1, 0, 0.076], 0.0125, 16);
for (lj = 0; lj <= 10; lj++) { mj = Math.PI - Math.PI * lj / 10; kj.push([0, 0.154 + nj * Math.sin(mj), 0.078 + nj + nj * Math.cos(mj)]); }
kj.push([0, 0.122, 0.241]);
Sb(jj, kj, kj.map(function () { return [0.011, 0.0085]; }), 12, 5);
fc(jj, -0.011, 0.011, 0.098, 0.121, 0.230, 0.251, null, 0.008);
}
function rc(jj) {
Pb(jj, [0, 0, 0], [0, 0, 1], 0.02625, 0.012, 28);
Ob(jj, [0, 0, 0.010], [0, 0, 0.090], 0.0108, 16);
Sb(jj, [[0, 0, 0.088], [0, 0, 0.110], [0, -0.001, 0.128], [0, -0.006, 0.142], [0, -0.014, 0.1495], [0, -0.0224, 0.150]],
[[0.0128, 0.0128], [0.0132, 0.0132], [0.012, 0.012], [0.0105, 0.0105], [0.0088, 0.0088], [0.008, 0.008]], 14);
T(jj, [[0.0115, 0, 1], [0.010, 0.012, 1], [0.0072, 0.014, 1], [0.0072, 0.022]], 16, { c: [0, 0.009, 0.105] });
T(jj, [[0.0122, 0, 1], [0.0135, 0.008], [0.01625, 0.034, 1], [0.0145, 0.0368]], 4 * 6, { c: [0, 0.03065, 0.105], ex: 1, ez: 1 });
}
function sc(jj, kj, lj) {
var mj = B(lj), nj = S(mj), oj = C(), pj = jj.v.length / 3, qj = jj.f.length, rj;
T(jj, [[0.0115, 0, 1], [0.010, 0.012, 1], [0.0072, 0.014, 1], [0.0072, 0.023]], 10, { c: kj, eixo: mj });
pj = jj.v.length / 3; qj = jj.f.length;
L(oj, [[0.0215, 0.0112, 0.0045], [0.030, 0.0122, 0.0045], [0.052, 0.0158, 0.0045], [0.0575, 0.01625, 0.005], [0.059, 0.0135, 0.006]].map(function (sj) { return O(sj[0], 0, 0, sj[1], sj[1], sj[2], 2); }));
for (rj = 0; rj < oj.v.length; rj += 3) jj.v.push(kj[0] + mj[0] * oj.v[rj + 1] + nj[0][0] * oj.v[rj] + nj[1][0] * oj.v[rj + 2], kj[1] + mj[1] * oj.v[rj + 1] + nj[0][1] * oj.v[rj] + nj[1][1] * oj.v[rj + 2], kj[2] + mj[2] * oj.v[rj + 1] + nj[0][2] * oj.v[rj] + nj[1][2] * oj.v[rj + 2]);
for (rj = 0; rj < oj.f.length; rj++) jj.f.push(oj.f[rj] + pj);
J(jj, qj);
T(jj, [[0.006, 0], [0.006, 0.0017]], 10, { c: [kj[0] + mj[0] * 0.059, kj[1] + mj[1] * 0.059, kj[2] + mj[2] * 0.059], eixo: mj });
}
function tc(jj, kj, lj) {
T(jj, [[0.0145, 0, 1], [0.0145, 0.012, 1], [0.0062, 0.0121, 1], [0.0074, 0.018, 1], [0.0056, 0.0185], [0.0072, 0.026, 1], [0.0054, 0.027], [0.0054, 0.033]], 10, { c: kj, eixo: B(lj) });
}
function uc(jj, kj, lj) { T(jj, [[lj, 0, 1], [lj, 0.009, 1], [lj * 0.9, 0.012], [lj * 0.66, 0.0135], [lj * 0.62, 0.019]], 20, { c: [kj, 0, 0] }); }
function vc(jj, kj, lj, mj) {
(lj || uc)(jj, 0, 0.0225);
Ob(jj, [0, 0.016, 0], [0, 0.046, 0], 0.0138, 14);
(kj || sc)(jj, [0, 0.0293, 0], [0, 1, 0]);
Sb(jj, [[0, 0.028, 0.006], [0, 0.043, 0.030], [0, 0.049, 0.060], [0, 0.047, 0.084], [0, 0.0425, 0.101], [0, 0.036, 0.1085]],
[[0.0145, 0.015], [0.0135, 0.012], [0.0125, 0.0095], [0.0112, 0.0088], [0.0098, 0.0088], [0.007, 0.006]].map(function (nj, oj) { var pj = oj ? mj || 1 : 1; return [nj[0] * pj, nj[1] * pj]; }), 12, 2.6);
T(jj, [[0.0092, 0, 1], [0.0092, 0.008, 1], [0.0062, 0.009]], 14, { c: [0, 0.0415, 0.1015], eixo: B([0, -1, 0.47]) });
}
function wc(jj, kj, lj) {
var mj = 0.0695, nj = 0.1425, oj = [[0, 0.040, 0], [0, 0.092, 0], [0, nj, 0]], pj, qj;
(lj || uc)(jj, 0, 0.0225);
Ob(jj, [0, 0.016, 0], [0, 0.050, 0], 0.0136, 14);
for (pj = 1; pj <= 12; pj++) { qj = Math.PI - (Math.PI - 0.05) * pj / 12; oj.push([0, nj + mj * Math.sin(qj), mj + mj * Math.cos(qj)]); }
W(jj, oj, 0.0078, 10, { rc: 0, up: [1, 0, 0] });
T(jj, [[0.0078, 0, 1], [0.0095, 0.004, 1], [0.0095, 0.013, 1], [0.0065, 0.014]], 12, { c: oj[oj.length - 1], eixo: B([0, -1, -0.29]) });
(kj || sc)(jj, [0.004, 0.031, 0], [0.866, 0.5, 0]);
}
function xc(jj, kj) {
kj = kj || sc;
[-1, 1].forEach(function (lj) {
uc(jj, lj * 0.105, 0.025);
kj(jj, [lj * 0.105, -0.0064, 0], [0, 1, 0]);
});
uc(jj, 0, 0.0225);
T(jj, [[0.0155, 0.015, 1], [0.0148, 0.048], [0.012, 0.060], [0.006, 0.064]], 18, { c: [0, 0, 0] });
Sb(jj, [[0, 0.030, 0.006], [0, 0.046, 0.030], [0, 0.052, 0.060], [0, 0.049, 0.086], [0, 0.043, 0.104], [0, 0.036, 0.1105]],
[[0.0155, 0.015], [0.014, 0.012], [0.0128, 0.0095], [0.0115, 0.009], [0.01, 0.009], [0.0072, 0.0062]], 12, 2.6);
T(jj, [[0.0094, 0, 1], [0.0094, 0.008, 1], [0.0064, 0.009]], 14, { c: [0, 0.042, 0.103], eixo: B([0, -1, 0.47]) });
}
function yc(jj, kj) {
kj = kj || sc;
Pb(jj, [0, 0, 0], [0, 0, 1], 0.0263, 0.012, 24);
Ob(jj, [0, 0, 0.010], [0, 0, 0.110], 0.0108, 14);
fc(jj, -0.0145, 0.0145, -0.0145, 0.0145, 0.043, 0.071, null, 0.007);
kj(jj, [0.007, 0, 0.057], [1, 0, 0]);
Ob(jj, [0, -0.006, 0.057], [0, -0.033, 0.057], 0.0105, 12);
tc(jj, [0, -0.032, 0.057], [0, -1, 0]);
fc(jj, -0.013, 0.013, -0.013, 0.013, 0.095, 0.119, null, 0.008);
kj(jj, [0, 0, 0.107], [0, 1, 0]);
Sb(jj, [[0, 0, 0.110], [0, -0.006, 0.120], [0, -0.018, 0.1245], [0, -0.032, 0.125]], [[0.0115, 0.0115], [0.011, 0.011], [0.0105, 0.0105], [0.0105, 0.0105]], 12);
tc(jj, [0, -0.031, 0.125], [0, -1, 0.176]);
}
function zc(jj, kj) {
Pb(jj, [0, 0, 0], [0, 0, 1], 0.026, 0.012, 24);
Ob(jj, [0, 0, 0.010], [0, 0, 0.056], 0.0112, 14);
fc(jj, -0.0135, 0.0135, -0.0135, 0.0135, 0.037, 0.064, null, 0.008);
(kj || sc)(jj, [0, 0.006, 0.050], [0, 1, 0]);
Sb(jj, [[0, 0, 0.058], [0, -0.005, 0.068], [0, -0.016, 0.0735], [0, -0.029, 0.074]], [[0.0125, 0.0125], [0.0115, 0.0115], [0.0108, 0.0108], [0.0108, 0.0108]], 12);
tc(jj, [0, -0.028, 0.074], [0, -1, 0.364]);
}
function Ac(jj, kj, lj) {
var mj = B(lj), nj = S(mj), oj = [kj[0] + mj[0] * 0.041, kj[1] + mj[1] * 0.041, kj[2] + mj[2] * 0.041];
T(jj, [[0.0115, 0, 1], [0.009, 0.013], [0.0062, 0.018], [0.0062, 0.033, 1], [0.009, 0.0335], [0.009, 0.0465, 1], [0.005, 0.047], [0.004, 0.049]], 12, { c: kj, eixo: mj });
[nj[0], [-nj[0][0], -nj[0][1], -nj[0][2]], nj[1], [-nj[1][0], -nj[1][1], -nj[1][2]]].forEach(function (pj) {
T(jj, [[0.0036, 0.004], [0.0044, 0.014], [0.0064, 0.027, 1], [0.0064, 0.029, 1], [0.0035, 0.0295]], 6, { c: oj, eixo: pj });
});
}
function Bc(jj, kj) { T(jj, [[0.0262, 0, 1], [0.0262, 0.005, 1], [0.021, 0.009], [0.015, 0.018], [0.0128, 0.030]], 20, { c: [kj, 0, 0] }); }
function Cc(jj) {
Pb(jj, [0, 0, 0], [0, 0, 1], 0.0263, 0.012, 24);
Ob(jj, [0, 0, 0.010], [0, 0, 0.090], 0.0108, 14);
Sb(jj, [[0, 0, 0.088], [0, 0, 0.110], [0, -0.001, 0.128], [0, -0.006, 0.142], [0, -0.014, 0.1495], [0, -0.0224, 0.150]],
[[0.0128, 0.0128], [0.0132, 0.0132], [0.012, 0.012], [0.0105, 0.0105], [0.0088, 0.0088], [0.008, 0.008]], 14);
Ac(jj, [0, 0.005, 0.105], [0, 1, 0]);
}
function Dc(jj) {
var kj = 0.0705, lj = 0.130, mj = [[0, 0.028, 0], [0, 0.080, 0], [0, lj, 0]], nj, oj;
[-1, 1].forEach(function (pj) { Bc(jj, pj * 0.105); Ac(jj, [pj * 0.105, 0.018, 0], [0, 1, 0]); });
Bc(jj, 0);
for (nj = 1; nj <= 12; nj++) { oj = Math.PI - (Math.PI - 0.05) * nj / 12; mj.push([0, lj + kj * Math.sin(oj), kj + kj * Math.cos(oj)]); }
W(jj, mj, 0.0095, 10, { rc: 0, up: [1, 0, 0] });
T(jj, [[0.0095, 0, 1], [0.0108, 0.004, 1], [0.0108, 0.014, 1], [0.0075, 0.015]], 12, { c: mj[mj.length - 1], eixo: B([0, -1, -0.29]) });
}
function Ec(jj, kj, lj, mj, nj, oj) {
var pj = 0.033, qj = nj - pj, rj = mj - pj, sj = [[0, kj, lj], [0, kj + 0.048, lj], [0, kj + 0.07, lj + 0.012]], tj, uj;
for (tj = 0; tj <= 8; tj++) { uj = (Math.PI * 0.75) * (1 - tj / 8); sj.push([0, rj + pj * Math.sin(uj), qj + pj * Math.cos(uj)]); }
sj.push([0, oj + 0.012, nj]);
W(jj, sj, 0.008, 8, { rc: 0.012, up: [1, 0, 0] });
T(jj, [[0.008, 0, 1], [0.0105, 0.001, 1], [0.0105, 0.012, 1], [0.007, 0.013]], 10, { c: [0, oj + 0.012, nj], eixo: B([0, -1, 0.09]) });
T(jj, [[0.0105, -0.004, 1], [0.0105, 0.008, 1], [0.008, 0.0085]], 10, { c: [0, kj, lj], eixo: [0, 1, 0] });
}
function Fc(jj, kj, lj) {
lj(jj, 0, 0.0223);
Ob(jj, [0, 0.016, 0], [0, 0.058, 0], 0.0145, 12);
kj(jj, [0.006, 0.040, 0], [0.866, 0.5, 0]);
Ec(jj, 0.058, 0, 0.236, 0.167, 0.189);
}
function Gc(jj, kj) {
Pb(jj, [0, 0, 0], [0, 0, 1], 0.0263, 0.012, 24);
Ob(jj, [0, 0, 0.010], [0, 0, 0.052], 0.0115, 12);
fc(jj, -0.0135, 0.0135, -0.0135, 0.0135, 0.028, 0.054, null, 0.008);
kj(jj, [0.008, 0, 0.048], [0.707, 0, 0.707]);
Ec(jj, 0.016, 0.0405, 0.199, 0.2065, 0.153);
}
function Hc(jj, kj, lj, mj) {
[-1, 1].forEach(function (nj) {
lj(jj, nj * 0.1, 0.022);
Ob(jj, [nj * 0.1, 0.016, 0], [nj * 0.1, 0.060, 0], 0.0145, 10);
kj(jj, [nj * 0.1, mj, 0], [0, 1, 0]);
});
Ob(jj, [-0.1, 0.045, 0], [0.1, 0.045, 0], 0.0097, 10);
Ec(jj, 0.052, 0, 0.232, 0.166, 0.185);
}
function Ic(jj, kj) {
[-1, 1].forEach(function (lj) {
T(jj, [[0.026, 0, 1], [0.026, 0.041, 1], [0.0175, 0.066], [0.0145, 0.070]], 18, { c: [lj * 0.1, 0, 0], eixo: [0, 0, 1] });
Ob(jj, [lj * 0.1, 0, 0.066], [lj * 0.1, 0, 0.084], 0.0135, 10);
kj(jj, [lj * 0.1, 0, 0.076], [0, 0, 1]);
});
Ob(jj, [-0.1, 0, 0.070], [0.1, 0, 0.070], 0.0097, 10);
Ec(jj, 0.008, 0.070, 0.198, 0.237, 0.151);
}
function Jc(jj, kj, lj) { T(jj, [[0.025, 0, 1], [0.025, 0.006, 1], [0.022, 0.0095], [0.017, 0.0105, 1], [0.017, 0.016]], 20, { c: [kj, 0, lj || 0] }); }
function Kc(jj, kj, lj) {
var mj = B(lj), nj = S(mj), oj = 24;
T(jj, [[0.015, 0, 1], [0.0135, 0.009, 1], [0.0165, 0.010]], 12, { c: kj, eixo: mj });
L(jj, [0.010, 0.038].map(function (pj) {
var qj = [], rj;
for (rj = 0; rj < oj; rj++) { var sj = b * rj / oj, tj = rj % 2 ? 0.0191 : 0.02075; qj.push(w(w(w(kj, x(mj, pj)), x(nj[0], tj * Math.cos(sj))), x(nj[1], tj * Math.sin(sj)))); }
return qj;
}));
T(jj, [[0.02075, 0.038, 1], [0.02075, 0.041], [0.0185, 0.0432, 1], [0.0145, 0.0434], [0.0138, 0.0422], [0, 0.0425]], 24, { c: kj, eixo: mj });
}
function Lc(jj, kj, lj) { T(jj, [[0.029, 0, 1], [0.029, 0.006, 1], [0.0245, 0.0085], [0.0235, 0.013, 1], [0.019, 0.016], [0.013, 0.030], [0.0105, 0.040, 1], [0.0115, 0.043]], 20, { c: [kj, 0, lj || 0] }); }
function Mc(jj, kj, lj) {
var mj = B(lj), nj = S(mj), oj = w(kj, x(mj, 0.017));
T(jj, [[0.0105, 0, 1], [0.0105, 0.010, 1], [0.0075, 0.0115], [0.009, 0.0135], [0.009, 0.021], [0.005, 0.0235], [0.0055, 0.027], [0, 0.028]], 12, { c: kj, eixo: mj });
[nj[0], x(nj[0], -1), nj[1], x(nj[1], -1)].forEach(function (pj) {
T(jj, [[0.0042, 0.005], [0.0036, 0.019, 1], [0.0056, 0.0215], [0.0056, 0.0255], [0.0028, 0.028]], 6, { c: oj, eixo: pj });
});
}
function Nc(jj, kj, lj) { T(jj, [[0.026, 0, 1], [0.026, 0.0095, 1], [0.025, 0.010, 1], [0.0195, 0.0102]], 24, { c: [kj, 0, lj || 0] }); }
function Oc(jj, kj, lj) {
var mj = B(lj), nj = S(mj);
T(jj, [[0.019, 0, 1], [0.019, 0.022, 1], [0.0222, 0.023, 1], [0.0222, 0.047, 1], [0.0212, 0.049, 1], [0, 0.0492]], 24, { c: kj, eixo: mj });
[nj[0], x(nj[0], -1)].forEach(function (oj) { Ob(jj, w(w(kj, x(mj, 0.030)), x(oj, 0.0215)), w(w(kj, x(mj, 0.0495)), x(oj, 0.0215)), 0.0032, 6); });
}
function Pc(jj, kj, lj) { T(jj, [[0.026, 0, 1], [0.026, 0.008, 1], [0.0235, 0.0115], [0.017, 0.012, 1], [0.017, 0.015]], 24, { c: [kj, 0, lj || 0] }); }
function Qc(jj, kj, lj) {
var mj = B(lj), nj = S(mj), oj = C(), pj, qj, rj;
T(jj, [[0.0165, 0, 1], [0.0155, 0.022, 1], [0.017, 0.024]], 20, { c: kj, eixo: mj });
L(oj, [[0.023, 0.0172, 0.0150, 0.014], [0.028, 0.0215, 0.0185, 0.012], [0.035, 0.0222, 0.0195, 0.012], [0.038, 0.0185, 0.0160, 0.012]].map(function (sj) { return O(sj[0], 0, 0, sj[1], sj[2], sj[3], 3); }));
pj = jj.v.length / 3; qj = jj.f.length;
for (rj = 0; rj < oj.v.length; rj += 3) jj.v.push(kj[0] + mj[0] * oj.v[rj + 1] + nj[0][0] * oj.v[rj] + nj[1][0] * oj.v[rj + 2], kj[1] + mj[1] * oj.v[rj + 1] + nj[0][1] * oj.v[rj] + nj[1][1] * oj.v[rj + 2], kj[2] + mj[2] * oj.v[rj + 1] + nj[0][2] * oj.v[rj] + nj[1][2] * oj.v[rj + 2]);
for (rj = 0; rj < oj.f.length; rj++) jj.f.push(oj.f[rj] + pj);
J(jj, qj);
}
function Rc(jj, kj, lj, mj, nj, oj, pj) {
var qj = pj || 0, rj = lj - mj - nj, sj = [[0, kj, qj], [0, (kj + rj) / 2, qj], [0, rj, qj]], tj, uj;
for (tj = 1; tj <= 12; tj++) { uj = Math.PI - (Math.PI - 0.06) * tj / 12; sj.push([0, rj + mj * Math.sin(uj), qj + mj + mj * Math.cos(uj)]); }
sj.push([0, oj + 0.011, qj + 2 * mj]);
W(jj, sj, nj, 10, { rc: 0, up: [1, 0, 0] });
T(jj, [[nj, 0, 1], [nj * 1.16, 0.001, 1], [nj * 1.16, 0.012, 1], [nj * 0.7, 0.013]], 12, { c: [0, oj + 0.011, qj + 2 * mj], eixo: B([0, -1, 0.27]) });
}
function Sc(jj, kj, lj, mj) {
Sb(jj, [[0, kj[0], -0.012], [0, kj[1], 0.012], [0, kj[2], lj * 0.42], [0, kj[3], lj * 0.72], [0, kj[4], lj - 0.012], [0, kj[5], lj]],
[[mj * 0.8, 0.013], [mj, 0.017], [mj * 0.82, 0.0125], [mj * 0.66, 0.0095], [mj * 0.6, 0.0082], [mj * 0.4, 0.0055]], 14, 2.8);
T(jj, [[0.0092, 0, 1], [0.0092, 0.008, 1], [0.0064, 0.009]], 14, { c: [0, kj[5], lj - 0.010], eixo: B([0, -1, 0.34]) });
}
function Tc(jj, kj) {
Jc(jj, 0, 0);
T(jj, [[0.0215, 0.009, 1], [0.0205, 0.024], [0.018, 0.031]], 20, { c: [0, 0, 0] });
Sc(jj, [0.032, 0.033, 0.030, 0.026, 0.021, 0.019], 0.118, 0.019);
if (kj) Kc(jj, [0, 0.029, 0], [0, 1, 0]);
}
function Uc(jj) {
Pc(jj, 0, 0);
T(jj, [[0.0222, 0.010, 1], [0.0205, 0.036], [0.0178, 0.046]], 20, { c: [0, 0, 0] });
Sc(jj, [0.028, 0.032, 0.043, 0.048, 0.048, 0.046], 0.122, 0.018);
Qc(jj, [0, 0.044, 0], [0, 1, 0]);
}
function Vc(jj, kj) {
var lj = kj ? 0.100 : 0.116, mj = 0.089;
Nc(jj, 0, 0);
T(jj, [[0.01905, 0.009, 1], [0.01905, lj - 0.0015, 1], [0.0176, lj, 1], [0, lj + 0.0002]], 24, { c: [0, 0, 0] });
Ob(jj, [0, mj, 0.014], [0, mj, 0.1237], 0.01125, 14);
T(jj, [[0.0082, 0, 1], [0.0082, 0.006, 1], [0.0058, 0.007]], 12, { c: [0, mj - 0.008, 0.113], eixo: B([0, -1, 0.27]) });
if (kj) Oc(jj, [0, lj - 0.001, 0], [0, 1, 0]);
}
function Wc(jj, kj, lj, mj, nj, oj) {
kj(jj, 0, 0);
Ob(jj, [0, 0.010, 0], [0, nj + 0.022, 0], 0.0136, 14);
Rc(jj, nj + 0.020, mj, 0.064, 0.0095, oj);
lj(jj, [0.008, nj, 0], [1, 0, 0]);
}
function Xc(jj) {
T(jj, [[0.0285, 0, 1], [0.0285, 0.007, 1], [0.026, 0.012], [0.0215, 0.030], [0.0165, 0.052], [0.0118, 0.070, 1], [0.0128, 0.074]], 24, { c: [0, 0, 0] });
Rc(jj, 0.070, 0.2001, 0.069, 0.0095, 0.122);
Mc(jj, [0.012, 0.040, 0], [0.707, 0.707, 0]);
}
function Yc(jj, kj, lj, mj, nj, oj, pj, qj) {
[-1, 1].forEach(function (rj) { kj(jj, rj * 0.105, 0); lj(jj, [rj * 0.105, mj, 0], [0, 1, 0]); });
(qj || kj)(jj, 0, 0);
Rc(jj, 0.012, nj, oj, 0.0095, pj);
}
function Zc(jj, kj, lj, mj, nj) {
[-1, 1].forEach(function (oj) { kj(jj, oj * 0.105, 0); lj(jj, [oj * 0.105, mj, 0], [0, 1, 0]); });
nj(jj);
}
function _c(jj, kj, lj, mj) {
[-0.0925, 0, 0.0925].forEach(function (nj) { var oj = nj ? 0 : -0.028; kj(jj, nj, oj); lj(jj, [nj, mj, oj], [0, 1, 0]); });
}
function $c(jj, kj, lj) { T(jj, [[0.025, 0, 1], [0.0252, 0.004], [0.0225, 0.0095], [0.018, 0.012, 1], [0.0165, 0.018]], 24, { c: [kj, 0, lj || 0] }); }
function ad(jj, kj, lj) {
T(jj, [[0.0135, 0, 1], [0.0145, 0.008, 1], [0.0185, 0.034], [0.019, 0.037, 1], [0.0165, 0.040], [0.010, 0.0415], [0, 0.042]], 16, { c: kj, eixo: B(lj) });
}
function bd(jj, kj) {
var lj = kj ? 0.066 : 0.060;
T(jj, [[0.0257, 0, 1], [0.024, 0.006], [0.0188, 0.022], [0.0182, 0.050], [0.019, lj + 0.006, 1], [0.0155, lj + 0.010, 1], [0, lj + 0.0105]], 24, { c: [0, 0, 0] });
Sb(jj, [[0, lj - 0.008, 0], [0, lj - 0.003, 0.030], [0, lj - 0.001, 0.070], [0, lj + 0.001, 0.108], [0, lj + 0.002, 0.128]],
[[0.017, 0.011], [0.0165, 0.0085], [0.017, 0.0062], [0.0177, 0.0058], [0.017, 0.005]], 16, 5);
T(jj, [[0.0085, 0, 1], [0.0085, 0.005]], 12, { c: [0, lj - 0.0035, 0.112], eixo: B([0, -1, 0.14]) });
if (kj) ad(jj, [0, lj + 0.006, 0], [0, 1, 0]);
}
function cd(jj, kj, lj) { T(jj, [[0.026, 0, 1], [0.026, 0.009, 1], [0.025, 0.010, 1], [0.0165, 0.0102, 1], [0.0165, 0.014]], 24, { c: [kj, 0, lj || 0] }); }
function dd(jj, kj, lj) {
var mj = B(lj), nj = S(mj), oj = w(kj, x(mj, 0.047)), pj;
T(jj, [[0.0165, 0, 1], [0.0165, 0.028, 1], [0.0095, 0.029, 1], [0.0095, 0.040, 1], [0.007, 0.041, 1], [0.007, 0.052], [0, 0.053]], 16, { c: kj, eixo: mj });
for (pj = 0; pj < 3; pj++) {
var qj = b * pj / 3 + Math.PI / 2, rj = w(x(nj[0], Math.cos(qj)), x(nj[1], Math.sin(qj)));
Ob(jj, oj, w(oj, x(rj, 0.030)), 0.0045, 8);
}
}
function ed(jj) {
[-1, 1].forEach(function (kj) {
Pb(jj, [kj * 0.1, 0, 0], [0, 0, 1], 0.029, 0.010, 24);
T(jj, [[0.020, 0.008, 1], [0.020, 0.072, 1], [0.0095, 0.073, 1], [0.0095, 0.086, 1], [0.007, 0.087], [0.007, 0.100], [0, 0.101]], 16, { c: [kj * 0.1, 0, 0], eixo: [0, 0, 1] });
var lj, mj = [kj * 0.1, 0, 0.094];
for (lj = 0; lj < 3; lj++) { var nj = b * lj / 3 + Math.PI / 2; Ob(jj, mj, [mj[0] + 0.030 * Math.cos(nj), 0.030 * Math.sin(nj), mj[2]], 0.0045, 8); }
});
Pb(jj, [0, 0, 0], [0, 0, 1], 0.026, 0.010, 24);
W(jj, [[0, 0, 0.008], [0, 0, 0.190], [0, -0.004, 0.213], [0, -0.022, 0.232], [0, -0.048, 0.240]], 0.010, 12, { rc: 0.02, up: [1, 0, 0] });
}
function fd(jj) { T(jj, [[0.025, 0, 1], [0.025, 0.009, 1], [0.0235, 0.011, 1], [0.0105, 0.0115]], 24, { c: [0, 0, 0] }); }
function gd(jj, kj, lj, mj) {
var nj = B(lj), oj = w(kj, x(nj, -0.085));
T(jj, [[0.0118, 0, 1], [0.0165, 0.001, 1], [0.0165, 0.040, 1], [0.0142, 0.041, 1], [0.0142, 0.045, 1], [0.0165, 0.046, 1], [0.0165, 0.083, 1], [0.014, 0.085], [0, 0.0855]], 20, { c: kj, eixo: x(nj, -1) });
Ob(jj, oj, w(oj, x(B(mj), 0.042)), 0.0042, 8);
return oj;
}
function hd(jj, kj, lj, mj, nj) {
var oj = B([0, -Math.cos(0.436), Math.sin(0.436)]), pj = [0, mj, lj], qj = w(pj, x(oj, -0.040)), rj = qj[2], sj = qj[1] - rj * Math.tan(0.925);
fd(jj);
W(jj, [[0, 0.008, 0], [0, Math.max(kj, sj), 0], qj], 0.01025, 12, { rc: 0.030, up: [1, 0, 0] });
gd(jj, pj, oj, [0, 0.85, 0.53]);
}
function id(jj) {
var kj = 0.362, lj = 0.1885, mj = [0, 0.2972, lj];
fd(jj);
W(jj, [[0, 0.008, 0], [0, kj, 0], [0, kj, lj - 0.012]], 0.01025, 12, { rc: 0.030, up: [1, 0, 0] });
gd(jj, mj, [0, -1, 0], [0, 0.30, 0.95]);
}
function jd(jj, kj, lj, mj) {
var nj = B([0, -Math.cos(0.16), Math.sin(0.16)]), oj = [0, lj, kj], pj = w(oj, x(nj, -0.035)), qj = pj[2] - pj[1] / Math.tan(0.646);
Pb(jj, [0, 0, 0], [0, 0, 1], 0.025, 0.012, 24);
W(jj, [[0, 0, 0.008], [0, 0, Math.max(0.03, qj)], pj], 0.0105, 12, { rc: 0.030, up: [1, 0, 0] });
gd(jj, oj, nj, [0, 0.75, 0.66]);
if (mj) tc(jj, oj, nj);
}
function kd(jj, kj, lj, mj, nj, oj, pj) {
for (var qj = 0; qj <= pj; qj++) { var rj = nj + (oj - nj) * qj / pj; jj.push([0, kj + mj * Math.sin(rj), lj - mj * Math.cos(rj)]); }
return jj;
}
function ld(jj, kj, lj, mj, nj) {
var oj = [[0, kj, 0]];
kd(oj, lj - 0.028, 0.028, 0.028, 0, Math.PI / 2, 4);
kd(oj, lj - 0.030, mj - 0.036, 0.030, Math.PI / 2, Math.PI - 0.20, 4);
oj.push([0, nj, mj]);
gc(jj, oj, 0.032, 0.0085);
}
function md(jj, kj, lj) { fc(jj, kj - 0.0256, kj + 0.0256, 0, 0.012, (lj || 0) - 0.0256, (lj || 0) + 0.0256, null, 0.0015); }
function nd(jj, kj) { fc(jj, kj[0] - 0.020, kj[0] + 0.020, 0.012, 0.0575, kj[2] - 0.009, kj[2] + 0.009, null, 0.002); }
function od(jj) {
md(jj, 0, 0);
fc(jj, -0.017, 0.017, 0.012, 0.088, -0.017, 0.017, null, 0.0015);
ld(jj, 0.086, 0.237, 0.112, 0.201);
fc(jj, 0.017, 0.040, 0.052, 0.076, -0.012, 0.012, null, 0.0015);
fc(jj, 0.040, 0.062, 0.045, 0.083, -0.019, 0.019, null, 0.002);
}
function pd(jj) {
[-1, 1].forEach(function (kj) { md(jj, kj * 0.100, 0); nd(jj, [kj * 0.100, 0, 0]); });
md(jj, 0, 0);
ld(jj, 0.012, 0.220, 0.114, 0.1825);
}
function qd(jj) {
var kj = [[0, 0, 0.078], [0, 0, 0.150]];
fc(jj, -0.0295, 0.0295, -0.0295, 0.0295, 0, 0.016, null, 0.0015);
fc(jj, -0.016, 0.016, -0.016, 0.016, 0.014, 0.080, null, 0.0015);
kd(kj, -0.030, 0.180, 0.030, Math.PI / 2, Math.PI - 0.27, 5);
kj.push([0, -0.045, 0.212]);
gc(jj, kj, 0.032, 0.0085);
fc(jj, 0.016, 0.040, -0.012, 0.012, 0.052, 0.074, null, 0.0015);
fc(jj, 0.040, 0.062, -0.019, 0.019, 0.044, 0.082, null, 0.002);
}
function rd(jj, kj, lj, mj) {
var nj = B(lj), oj = S(nj), pj = w(kj, x(nj, 0.0055)), qj;
T(jj, [[0.0105, 0, 1], [0.0105, 0.011, 1], [0, 0.0112]], 12, { c: kj, eixo: nj });
for (qj = 0; qj < 3; qj++) {
var rj = b * qj / 3 + (mj != null ? mj : Math.PI / 2), sj = w(x(oj[0], Math.cos(rj)), x(oj[1], Math.sin(rj))), tj = z(nj, sj), uj = [], vj = [0.006, 0.030], wj;
for (wj = 0; wj < 2; wj++) {
var xj = w(pj, x(sj, vj[wj]));
uj.push([w(w(xj, x(tj, 0.0048)), x(nj, 0.0035)), w(w(xj, x(tj, -0.0048)), x(nj, 0.0035)), w(w(xj, x(tj, -0.0048)), x(nj, -0.0035)), w(w(xj, x(tj, 0.0048)), x(nj, -0.0035))]);
}
var yj = jj.f.length; L(jj, uj); J(jj, yj);
}
}
function sd(jj, kj, lj) {
fc(jj, kj - 0.025, kj + 0.025, 0, 0.012, (lj || 0) - 0.025, (lj || 0) + 0.025, null, 0.0025);
T(jj, [[0.0155, 0, 1], [0.0155, 0.036, 1], [0.0125, 0.037, 1], [0.007, 0.038, 1], [0.007, 0.052]], 14, { c: [kj, 0.012, lj || 0] });
}
function td(jj, kj, lj) {
var mj = [[0, kj, 0], [0, (kj + lj) / 2, 0]];
kd(mj, lj, 0.070, 0.070, 0, Math.PI - 0.13, 14);
gc(jj, mj, 0.022, 0.0125);
}
function ud(jj, kj, lj) {
var mj;
if (!lj) return jj;
mj = ja("pintura", "Corpo pintado", lj); kj.push(mj); return mj.m;
}
function vd(jj, kj, lj) {
var mj = ud(jj, kj, lj);
fc(mj, -0.025, 0.025, 0, 0.012, -0.025, 0.025, null, 0.0025);
T(mj, [[0.0175, 0, 1], [0.0165, 0.012, 1], [0.0165, 0.070, 1], [0.0125, 0.078]], 18, { c: [0, 0.011, 0] });
td(mj, 0.084, 0.151);
Ob(mj, [0.014, 0.0605, 0], [0.042, 0.0605, 0], 0.0125, 14);
Ob(jj, [0.042, 0.0605, 0], [0.047, 0.0605, 0], 0.0132, 14);
Ob(mj, [0.046, 0.0605, 0], [0.058, 0.0605, 0], 0.0072, 10);
rd(mj, [0.0567, 0.0605, 0], [1, 0, 0], Math.PI / 2);
}
function wd(jj) {
[-1, 1].forEach(function (kj) { sd(jj, kj * 0.105, 0); rd(jj, [kj * 0.105, 0.062, 0], [0, 1, 0]); });
fc(jj, -0.025, 0.025, 0, 0.012, -0.025, 0.025, null, 0.0025);
T(jj, [[0.017, 0, 1], [0.015, 0.018, 1], [0.0125, 0.026]], 16, { c: [0, 0.011, 0] });
td(jj, 0.032, 0.121);
}
function xd(jj, kj, lj, mj, nj) {
var oj = -mj / (1 - Math.cos(nj)), pj = lj - oj * Math.sin(nj), qj = [[0, 0, kj], [0, 0, (kj + pj) / 2]];
kd(qj, -oj, pj, oj, Math.PI / 2, Math.PI / 2 + nj, 10);
gc(jj, qj, 0.022, 0.0135);
}
function yd(jj, kj, lj) {
var mj = ud(jj, kj, lj);
fc(mj, -0.0296, 0.0296, -0.0296, 0.0296, 0, 0.016, null, 0.0015);
Ob(mj, [0, 0, 0.014], [0, 0, 0.066], 0.0165, 18);
xd(mj, 0.064, 0.2011, -0.051, 1.20);
Ob(mj, [0.014, 0, 0.0485], [0.042, 0, 0.0485], 0.0125, 14);
Ob(jj, [0.042, 0, 0.0485], [0.047, 0, 0.0485], 0.0132, 14);
Ob(mj, [0.046, 0, 0.0485], [0.058, 0, 0.0485], 0.0072, 10);
rd(mj, [0.0567, 0, 0.0485], [1, 0, 0], Math.PI / 2);
}
function zd(jj) {
[-1, 0, 1].forEach(function (kj) { fc(jj, kj * 0.100 - 0.0296, kj * 0.100 + 0.0296, -0.0296, 0.0296, 0, 0.016, null, 0.0015); });
[-1, 1].forEach(function (kj) {
T(jj, [[0.0165, 0, 1], [0.0165, 0.048, 1], [0.0125, 0.049, 1], [0.007, 0.050, 1], [0.007, 0.070]], 14, { c: [kj * 0.100, 0, 0.015], eixo: [0, 0, 1] });
rd(jj, [kj * 0.100, 0, 0.084], [0, 0, 1]);
});
xd(jj, 0.014, 0.2307, -0.052, 1.08);
}
function Ad(jj, kj, lj, mj) {
var nj = B(lj), oj = S(nj), pj = w(kj, x(nj, 0.0075)), qj;
T(jj, [[0.0095, 0, 1], [0.0095, 0.012, 1], [0, 0.0125]], 12, { c: kj, eixo: nj });
for (qj = 0; qj < 4; qj++) {
var rj = b * qj / 4 + Math.PI / 2, sj = w(x(oj[0], Math.cos(rj)), x(oj[1], Math.sin(rj))), tj = z(nj, sj), uj = [], vj = [0.006, mj], wj = [0.0062, 0.0038], xj;
for (xj = 0; xj < 2; xj++) {
var yj = w(pj, x(sj, vj[xj]));
uj.push([w(w(yj, x(tj, wj[xj])), x(nj, 0.003)), w(w(yj, x(tj, -wj[xj])), x(nj, 0.003)), w(w(yj, x(tj, -wj[xj])), x(nj, -0.003)), w(w(yj, x(tj, wj[xj])), x(nj, -0.003))]);
}
var zj = jj.f.length; L(jj, uj); J(jj, zj);
}
}
function Bd(jj, kj, lj, mj, nj) { fc(jj, kj - mj / 2, kj + mj / 2, 0, 0.013, lj - nj / 2, lj + nj / 2, null, 0.0015); }
function Cd(jj, kj, lj, mj, nj) {
var oj = mj / 2, pj = lj - 0.0045 - oj, qj = [[0, kj, 0], [0, (kj + pj) / 2, 0]];
kd(qj, pj, oj, oj, 0, Math.PI, 16);
qj.push([0, nj, mj]);
gc(jj, qj, 0.035, 0.009);
}
function Dd(jj, kj, lj, mj, nj, oj, pj) {
ic(jj, kj, lj, mj, function (qj) {
var rj = [[0, nj, 0], [0, oj - 0.026, 0]];
kd(rj, oj - 0.026, 0.020, 0.020, 0, Math.PI / 2, 6);
rj.push([0, oj - 0.006, pj]);
Sb(qj, rj, rj.map(function () { return [0.012, 0.0055]; }), 10, 3);
});
}
function Ed(jj, kj, lj, mj, nj, oj) {
Bd(jj, kj, lj, 0.050, 0.050);
if (nj === "edge" && mj) { Dd(jj, mj, kj, lj, 0.012, oj, 0.070); return; }
Ob(jj, [kj, 0.012, lj], [kj, oj - 0.008, lj], 0.0105, 12);
if (nj === "cross") { Ob(jj, [kj, 0.012, lj], [kj, 0.032, lj], 0.0145, 14); Ad(jj, [kj, oj - 0.012, lj], [0, 1, 0], 0.034); }
else if (nj === "edge") fc(jj, kj - 0.022, kj + 0.022, oj - 0.012, oj, lj - 0.009, lj + 0.009, null, 0.003);
else fc(jj, kj - (mj < 0 ? 0.068 : (mj > 0 ? 0.012 : 0.030)), kj + (mj > 0 ? 0.068 : (mj < 0 ? 0.012 : 0.030)), oj - 0.007, oj, lj - 0.008, lj + 0.008, null, 0.001);
}
function Fd(jj, kj, lj, mj, nj, oj) {
if (nj === "cross") { Ob(jj, [kj, lj, mj], [kj + 0.026, lj, mj], 0.0085, 10); Ad(jj, [kj + 0.022, lj, mj], [1, 0, 0], 0.036); return; }
if (nj === "edge") {
ic(jj, 1, kj, mj, function (pj) {
var qj = oj > lj ? 1 : -1, rj = [[0, lj, -0.004]], sj;
for (sj = 0; sj <= 5; sj++) { var tj = sj / 5 * Math.PI / 2; rj.push([0, lj + qj * 0.018 * (1 - Math.cos(tj)), 0.012 + 0.018 * Math.sin(tj)]); }
rj.push([0, oj, 0.030]);
Sb(pj, rj, rj.map(function () { return [0.0075, 0.006]; }), 10, 3);
});
return;
}
fc(jj, kj, kj + 0.022, lj - 0.008, lj + 0.008, mj - 0.008, mj + 0.008, null, 0.001);
fc(jj, kj + 0.022, kj + 0.029, lj - 0.010, oj, mj - 0.009, mj + 0.009, null, 0.001);
}
function Gd(jj, kj, lj, mj, nj) {
Bd(jj, 0, 0, 0.063, 0.041);
fc(jj, -0.028, 0.028, 0.012, 0.085, -0.018, 0.018, null, 0.001);
fc(jj, -0.024, 0.024, 0.085, 0.096, -0.016, 0.016, null, 0.001);
Cd(jj, 0.094, lj, mj, nj);
if (kj === "sq") Fd(jj, 0.027, 0.045, 0, kj, 0.112);
else if (kj === "edge") Fd(jj, 0.027, 0.048, 0, kj, 0.112);
else Fd(jj, 0.027, 0.046, 0, kj);
}
function Hd(jj, kj, lj, mj, nj) {
[-1, 1].forEach(function (oj) { Ed(jj, oj * 0.105, 0, oj, kj, lj); });
Bd(jj, 0, 0, 0.057, 0.057);
Cd(jj, 0.012, 0.263, mj, nj);
}
function Id(jj, kj, lj) {
[-1, 0, 1].forEach(function (mj) { Ed(jj, mj * 0.0925, mj ? 0 : -0.028, mj, kj, lj); });
}
function Jd(jj, kj) {
fc(jj, -0.036, 0.036, -0.025, 0.025, 0, 0.014, null, 0.0015);
fc(jj, -0.0275, 0.0275, -0.016, 0.018, 0.012, 0.070, null, 0.001);
fc(jj, -0.022, 0.022, -0.008, 0.009, 0.068, 0.084, null, 0.001);
hc(jj, 0.082, 0.140, 0.2395, -0.076, 0.035, 0.010);
if (kj === "edge") Fd(jj, 0.026, 0, 0.040, kj, -0.040);
else { Ob(jj, [0.026, 0, 0.040], [0.048, 0, 0.040], 0.0085, 10); Ad(jj, [0.044, 0, 0.040], [1, 0, 0], 0.035); }
}
function Kd(jj, kj) {
[-1, 0, 1].forEach(function (lj) { fc(jj, lj * 0.1 - 0.0295, lj * 0.1 + 0.0295, -0.0295, 0.0295, 0, 0.014, null, 0.0015); });
fc(jj, -0.020, 0.020, -0.012, 0.012, 0.012, 0.046, null, 0.001);
hc(jj, 0.044, 0.130, 0.2455, -0.079, 0.035, 0.010);
[-1, 1].forEach(function (lj) {
var mj = lj * 0.1;
if (kj === "edge") {
Ob(jj, [mj, 0, 0.012], [mj, 0, 0.074], 0.010, 12);
var nj = [], oj;
for (oj = 0; oj <= 6; oj++) { var pj = Math.PI / 2 * oj / 6; nj.push([mj + lj * 0.020 * (1 - Math.cos(pj)), 0, 0.072 + 0.020 * Math.sin(pj)]); }
nj.push([mj + lj * 0.067, 0, 0.092]);
W(jj, nj, 0.008, 10, { rc: 0, up: [0, 1, 0] });
} else { Ob(jj, [mj, 0, 0.012], [mj, 0, 0.078], 0.0105, 12); Ad(jj, [mj, 0, 0.074], [0, 0, 1], 0.034); }
});
}
function Ld(jj, kj, lj, mj) { return Sb(jj, kj, lj, 12, mj || 6); }
function Md(jj) {
fc(jj, -0.03025, 0.03025, -0.03025, 0.03025, 0, 0.014, null, 0.003);
Ld(jj, [[0, 0.004, 0.012], [0, 0.005, 0.120], [0, 0.006, 0.180], [0, 0.001, 0.208], [0, -0.012, 0.226], [0, -0.027, 0.2335]],
[[0.019, 0.017], [0.018, 0.0135], [0.019, 0.0115], [0.0195, 0.0105], [0.019, 0.0095], [0.018, 0.0085]], 3.5);
Ob(jj, [0.015, 0.002, 0.0813], [0.052, 0.002, 0.0813], 0.0095, 12);
ic(jj, 1, 0.0555, 0.066, function (kj) { Ld(kj, [[0, 0.004, 0], [0, 0.003, 0.028], [0, 0.000, 0.058], [0, -0.004, 0.090]], [[0.008, 0.014], [0.0075, 0.011], [0.0065, 0.008], [0.005, 0.006]], 3); });
}
function Nd(jj, kj, lj, mj) {
fc(jj, lj - 0.0255, lj + 0.0255, 0, 0.010, mj - 0.0275, mj + 0.0275, null, 0.012);
fc(jj, lj - 0.0215, lj + 0.0215, 0.008, 0.015, mj - 0.0225, mj + 0.0225, null, 0.010);
ic(jj, kj, lj, mj, function (nj) {
Sb(nj, [[0, 0.012, 0], [0, 0.034, 0], [0, 0.052, 0.004], [0, 0.064, 0.018], [0, 0.072, 0.040], [0, 0.078, 0.060], [0, 0.079, 0.06475]],
[[0.014, 0.015], [0.0115, 0.012], [0.0115, 0.0115], [0.013, 0.0095], [0.0125, 0.0075], [0.0105, 0.0065], [0.007, 0.004]], 10, 3);
});
}
function Od(jj) {
Nd(jj, -1, -0.0925, 0); Nd(jj, 1, 0.0925, 0);
fc(jj, -0.0255, 0.0255, 0, 0.012, -0.0555, -0.0005, null, 0.010);
fc(jj, -0.013, 0.013, 0.010, 0.062, -0.041, -0.015, null, 0.005);
}
function Pd(jj, kj) {
var lj = kj - 0.0278;
fc(jj, -0.02515, 0.02515, 0, 0.011, -0.02515, 0.02515, null, 0.008);
fc(jj, -0.017, 0.017, 0.010, lj + 0.010, -0.017, 0.017, null, 0.004);
fc(jj, -0.017, 0.017, lj - 0.022, lj, 0.012, 0.1512, null, 0.004);
fc(jj, -0.011, 0.011, lj + 0.008, kj - 0.009, -0.014, 0.010, null, 0.003);
fc(jj, -0.016, 0.016, kj - 0.010, kj, -0.017, 0.066, null, 0.003);
}
function Qd(jj, kj, lj, mj) {
fc(jj, lj - 0.02525, lj + 0.02525, 0, 0.0125, mj - 0.02525, mj + 0.02525, null, 0.006);
fc(jj, lj - 0.012, lj + 0.012, 0.011, 0.056, mj - 0.012, mj + 0.012, null, 0.004);
fc(jj, lj - (kj < 0 ? 0.067 : 0.012), lj + (kj > 0 ? 0.067 : 0.012), 0.052, 0.0632, mj - 0.012, mj + 0.012, null, 0.003);
}
function Rd(jj) {
[-1, 1].forEach(function (kj) { Qd(jj, kj, kj * 0.100, 0); });
fc(jj, -0.02525, 0.02525, 0, 0.011, -0.02525, 0.02525, null, 0.008);
fc(jj, -0.017, 0.017, 0.010, 0.1195, -0.017, 0.017, null, 0.004);
fc(jj, -0.017, 0.017, 0.0975, 0.1195, 0.012, 0.1512, null, 0.004);
}
function Sd(jj) {
Qd(jj, -1, -0.0925, 0); Qd(jj, 1, 0.0925, 0);
fc(jj, -0.02525, 0.02525, 0, 0.0125, -0.05325, -0.00275, null, 0.006);
fc(jj, -0.012, 0.012, 0.011, 0.060, -0.040, -0.016, null, 0.004);
}
function Td(jj) {
fc(jj, -0.03025, 0.03025, -0.03025, 0.03025, 0, 0.0145, null, 0.004);
fc(jj, -0.018, 0.018, -0.018, 0.018, 0.012, 0.100, null, 0.004);
fc(jj, -0.017, 0.017, -0.010, 0.012, 0.095, 0.2387, null, 0.004);
fc(jj, 0.015, 0.042, -0.012, 0.012, 0.070, 0.092, null, 0.003);
fc(jj, 0.039, 0.053, -0.016, -0.004, 0.072, 0.172, null, 0.003);
}
function Ud(jj) {
[-1, 0, 1].forEach(function (kj) { fc(jj, kj * 0.097 - 0.03025, kj * 0.097 + 0.03025, -0.03025, 0.03025, 0, 0.0145, null, 0.004); });
fc(jj, -0.017, 0.017, -0.011, 0.011, 0.012, 0.2393, null, 0.004);
[-1, 1].forEach(function (kj) {
fc(jj, kj * 0.097 - 0.013, kj * 0.097 + 0.013, -0.013, 0.013, 0.012, 0.074, null, 0.004);
fc(jj, Math.min(kj * 0.085, kj * 0.180), Math.max(kj * 0.085, kj * 0.180), -0.011, 0.011, 0.066, 0.078, null, 0.003);
});
}
function Vd(jj, kj, lj, mj, nj) { fc(jj, kj - mj / 2, kj + mj / 2, 0, 0.012, lj - nj / 2, lj + nj / 2, null, 0.011); }
function Wd(jj, kj) {
Vd(jj, 0, 0, 0.064, 0.050);
Ld(jj, [[0, 0.008, -0.002], [0, 0.060, 0.022], [0, 0.112, 0.052], [0, 0.140, 0.072]], [[0.0245, 0.019], [0.0215, 0.0165], [0.0215, 0.016], [0.0215, 0.016]], 4);
Ld(jj, [[0, 0.142, 0.060], [0, 0.128, 0.090], [0, 0.112, 0.130], [0, 0.104, 0.148]], [[0.0215, 0.017], [0.0215, 0.014], [0.020, 0.010], [0.019, 0.008]], 4);
if (kj) Ld(jj, [[0, 0.155, 0.044], [0, 0.172, 0.052], [0, 0.160, 0.080], [0, 0.141, 0.112]], [[0.012, 0.0055], [0.0145, 0.0055], [0.0145, 0.0048], [0.014, 0.0042]], 4);
}
function Xd(jj, kj, lj) {
Vd(jj, kj, lj, 0.052, 0.052);
fc(jj, kj - 0.016, kj + 0.016, 0.010, 0.072, lj - 0.017, lj + 0.017, null, 0.008);
Ld(jj, [[kj, 0.070, lj - 0.006], [kj, 0.090, lj - 0.004], [kj, 0.083, lj + 0.022], [kj, 0.068, lj + 0.046]].map(function (mj) { return [mj[0], mj[1], mj[2]]; }), [[0.013, 0.007], [0.0145, 0.0055], [0.0145, 0.0045], [0.0135, 0.004]], 4);
}
function Yd(jj) {
[-1, 1].forEach(function (kj) { Xd(jj, kj * 0.105, 0); });
Wd(jj, false);
}
function Zd(jj) {
Xd(jj, -0.0925, 0); Xd(jj, 0.0925, 0);
Vd(jj, 0, -0.029, 0.052, 0.052);
fc(jj, -0.014, 0.014, 0.010, 0.074, -0.043, -0.015, null, 0.007);
fc(jj, -0.0305, 0.0305, 0.072, 0.084, -0.038, -0.020, null, 0.004);
}
function _d(jj) {
Ld(jj, [[0, 0.000, 0.012], [0, 0.002, 0.090], [0, -0.001, 0.150], [0, -0.014, 0.195], [0, -0.038, 0.222], [0, -0.052, 0.232]],
[[0.0155, 0.018], [0.0145, 0.012], [0.0145, 0.011], [0.015, 0.010], [0.016, 0.0085], [0.016, 0.007]], 4);
}
function $d(jj, kj) { fc(jj, kj - 0.030, kj + 0.030, -0.030, 0.030, 0, 0.014, null, 0.014); }
function ae(jj) {
$d(jj, 0); _d(jj);
Ld(jj, [[0, 0.000, 0.199], [0, -0.012, 0.220], [0, -0.028, 0.234], [0, -0.048, 0.2405]], [[0.012, 0.0045], [0.0145, 0.0045], [0.015, 0.004], [0.015, 0.0035]], 4);
}
function be(jj) {
$d(jj, 0); _d(jj);
[-1, 1].forEach(function (kj) {
var lj = kj * 0.097;
$d(jj, lj);
Ob(jj, [lj, 0, 0.012], [lj, 0, 0.082], 0.0155, 16);
fc(jj, lj - 0.0135, lj + 0.0135, -0.070, 0.008, 0.081, 0.091, null, 0.004);
});
}
function ce(jj, kj, lj, mj) {
T(jj, [[0.0265, 0, 1], [0.0262, 0.006], [0.021, 0.012], [0.0145, 0.020], [0.0135, 0.032, 1], [0.017, 0.034, 1], [0.017, 0.040, 1], [0.0128, 0.042], [0.0142, mj - 0.040], [0.017, mj - 0.022, 1], [0.017, mj - 0.016, 1], [0.011, mj - 0.012], [0.008, mj, 1], [0, mj]], 18, { c: [kj, 0, lj] });
}
function de(jj, kj, lj, mj) {
var nj = B(lj), oj = w(kj, x(nj, mj - 0.007));
Ob(jj, kj, w(kj, x(nj, 0.018)), 0.0065, 10);
Ob(jj, w(kj, x(nj, 0.016)), oj, 0.0042, 8);
T(jj, [[0, 0], [0.0062, 0.0025], [0.0075, 0.007], [0.0062, 0.0115], [0, 0.014]], 10, { c: w(oj, x(nj, -0.004)), eixo: nj });
}
function ee(jj, kj, lj) { T(jj, [[0.0095, 0, 1], [0.0128, 0.002, 1], [0.0128, 0.014, 1], [0.0095, 0.016], [0, 0.016]], 14, { c: kj, eixo: B(lj) }); }
function fe(jj) {
ce(jj, 0, 0, 0.176);
W(jj, [[0, 0.108, 0.006], [0, 0.130, 0.040], [0, 0.133, 0.090], [0, 0.118, 0.118], [0, 0.096, 0.130]], 0.0105, 12, { rc: 0.022, up: [1, 0, 0] });
ee(jj, [0, 0.098, 0.129], [0, -0.94, 0.34]);
de(jj, [0, 0.187, -0.008], [0, 0.10, 1], 0.090);
Ob(jj, [0, 0.170, 0], [0, 0.199, 0], 0.008, 10);
}
function ge(jj, kj, lj, mj) {
ce(jj, kj, lj, 0.110);
Ob(jj, [kj, 0.105, lj], [kj, 0.123, lj], 0.008, 10);
if (mj) de(jj, [kj, 0.115, lj], [mj, 0.05, 0], 0.071);
else { de(jj, [kj, 0.115, lj], [1, 0, 0], 0.040); de(jj, [kj, 0.115, lj], [-1, 0, 0], 0.040); }
}
function he(jj) {
var kj = [[0, 0.150, 0]];
[-1, 1].forEach(function (lj) { ge(jj, lj * 0.105, 0, lj); });
ce(jj, 0, 0, 0.165);
kj.push([0, 0.209, 0]);
kd(kj, 0.209, 0.0745, 0.0745, 0, Math.PI - 0.14, 12);
W(jj, kj, 0.0105, 12, { rc: 0, up: [1, 0, 0] });
ee(jj, kj[kj.length - 1], [0, -0.99, -0.14]);
}
function ie(jj) { ge(jj, -0.0925, 0, -1); ge(jj, 0.0925, 0, 1); ge(jj, 0, -0.028, 0); }
function je(jj, kj) { T(jj, [[0.030, 0, 1], [0.030, 0.006], [0.024, 0.012], [0.019, 0.016, 1], [0.019, 0.022]], 20, { c: [kj, 0, 0], eixo: [0, 0, 1] }); }
function ke(jj) {
var kj = [[0, 0, 0.090]];
[-1, 1].forEach(function (lj) {
je(jj, lj * 0.097);
T(jj, [[0.0145, 0, 1], [0.0175, 0.004, 1], [0.0175, 0.060, 1], [0.012, 0.064], [0.012, 0.090, 1], [0.017, 0.092, 1], [0.017, 0.100, 1], [0.009, 0.102], [0.009, 0.112]], 16, { c: [lj * 0.097, 0, 0.020], eixo: [0, 0, 1] });
de(jj, [lj * 0.097, 0, 0.127], [lj, 0, 0], 0.071);
});
je(jj, 0);
T(jj, [[0.0145, 0, 1], [0.0175, 0.004, 1], [0.0175, 0.060, 1], [0.0105, 0.064]], 16, { c: [0, 0, 0.020], eixo: [0, 0, 1] });
kj.push([0, 0, 0.195]);
kd(kj, -0.043, 0.195, 0.043, Math.PI / 2, Math.PI / 2 + 1.33, 8);
W(jj, [[0, 0, 0.076]].concat(kj), 0.0105, 12, { rc: 0, up: [1, 0, 0] });
ee(jj, kj[kj.length - 1], [0, -0.97, 0.24]);
}
function le(jj) {
var kj = [[0, 0, 0.012], [0, 0, 0.110], [0, 0, 0.190]];
je(jj, 0);
kd(kj, -0.045, 0.190, 0.045, Math.PI / 2, Math.PI / 2 + 1.31, 8);
W(jj, kj, 0.0108, 12, { rc: 0, up: [1, 0, 0] });
ee(jj, kj[kj.length - 1], [0, -0.97, 0.26]);
T(jj, [[0.0165, 0, 1], [0.0165, 0.030, 1], [0.0135, 0.032]], 16, { c: [0, 0, 0.035], eixo: [0, 0, 1] });
Ob(jj, [0, 0.008, 0.050], [0, 0.066, 0.050], 0.010, 12);
T(jj, [[0.014, 0, 1], [0.014, 0.006, 1], [0.0085, 0.008]], 14, { c: [0, 0.030, 0.050] });
de(jj, [0, 0.070, 0.050], [0, 0.08, 1], 0.071);
}
function me(jj, kj, lj, mj, nj) {
var oj = B(lj), pj = S(oj), qj = Math.abs(oj[0]) > 0.5 ? [0, 1, 0] : [1, 0, 0], rj = z(oj, qj), sj = w(kj, x(oj, nj)), tj = [], uj, vj = [-mj * 0.92, mj * 0.92];
T(jj, [[mj, 0, 1], [mj, nj * 0.62, 1], [mj * 0.93, nj * 0.66], [mj * 0.93, nj * 0.70, 1], [0, nj * 0.70]], 22, { c: kj, eixo: oj });
for (uj = 0; uj < 2; uj++) {
var wj = w(kj, x(qj, vj[uj]));
tj.push([w(w(wj, x(rj, 0.0075)), x(oj, nj)), w(w(wj, x(rj, -0.0075)), x(oj, nj)), w(w(wj, x(rj, -0.0075)), x(oj, nj * 0.66)), w(w(wj, x(rj, 0.0075)), x(oj, nj * 0.66))]);
}
var xj = jj.f.length; L(jj, tj); J(jj, xj);
}
function ne(jj, kj, lj) { T(jj, [[0.030, 0, 1], [0.030, 0.011, 1], [0.028, 0.012], [0, 0.012]], 24, { c: [kj, 0, lj] }); }
function oe(jj, kj) {
ne(jj, 0, 0);
fc(jj, -0.021, 0.021, 0.010, kj, -0.017, 0.015, null, 0.006);
fc(jj, -0.021, 0.021, kj - 0.020, kj, 0.008, 0.151, null, 0.005);
me(jj, [0, kj - 0.001, -0.001], [0, 1, 0], 0.0255, 0.036);
}
function pe(jj) {
[-1, 1].forEach(function (kj) { me(jj, [kj * 0.100, 0, 0], [0, 1, 0], 0.029, 0.035); });
ne(jj, 0, 0);
fc(jj, -0.021, 0.021, 0.010, 0.069, -0.016, 0.016, null, 0.006);
fc(jj, -0.021, 0.021, 0.049, 0.069, 0.008, 0.138, null, 0.005);
}
function qe(jj) { [-1, 0, 1].forEach(function (kj) { me(jj, [kj * 0.0925, 0, kj ? 0 : -0.028], [0, 1, 0], 0.0275, 0.035); }); }
function re(jj) {
T(jj, [[0.030, 0, 1], [0.030, 0.013, 1], [0.027, 0.015], [0, 0.015]], 24, { c: [0, 0, 0], eixo: [0, 0, 1] });
fc(jj, -0.020, 0.020, -0.018, 0.014, 0.013, 0.105, null, 0.007);
fc(jj, -0.022, 0.022, -0.012, 0.012, 0.095, 0.240, null, 0.004);
Ob(jj, [0.018, 0, 0.084], [0.040, 0, 0.084], 0.012, 14);
me(jj, [0.038, 0, 0.084], [1, 0, 0], 0.0235, 0.024);
}
function se(jj, kj, lj) {
var mj = B(lj), nj = S(mj), oj = Math.abs(mj[0]) > 0.5 ? [0, 1, 0] : [1, 0, 0], pj = z(mj, oj), qj;
for (qj = 0; qj < 4; qj++) {
var rj = qj === 0 ? oj : (qj === 1 ? pj : (qj === 2 ? x(oj, -1) : x(pj, -1))), sj = z(mj, rj), tj = [], uj = [0.002, 0.0255], vj;
for (vj = 0; vj < 2; vj++) {
var wj = w(kj, x(rj, uj[vj]));
tj.push([w(w(wj, x(sj, 0.0085)), x(mj, 0.028)), w(w(wj, x(sj, -0.0085)), x(mj, 0.028)), w(wj, x(sj, -0.0085)), w(wj, x(sj, 0.0085))]);
}
var xj = jj.f.length; L(jj, tj); J(jj, xj);
}
}
function te(jj, kj, lj) { fc(jj, kj - 0.0255, kj + 0.0255, 0, 0.012, lj - 0.0255, lj + 0.0255, null, 0.0015); }
function ue(jj, kj, lj) {
te(jj, kj, lj);
Ob(jj, [kj, 0.010, lj], [kj, 0.022, lj], 0.016, 14);
se(jj, [kj, 0.020, lj], [0, 1, 0]);
}
function ve(jj, kj) {
var lj = [[0, kj, 0], [0, (kj + 0.175) / 2, 0]];
kd(lj, 0.175, 0.070, 0.070, 0, Math.PI - 0.14, 14);
gc(jj, lj, 0.020, 0.0125);
}
function we(jj) {
te(jj, 0, 0);
fc(jj, -0.010, 0.010, 0.010, 0.090, -0.0065, 0.0065, null, 0.001);
ve(jj, 0.088);
Ob(jj, [0.008, 0.075, 0], [0.050, 0.075, 0], 0.0115, 14);
se(jj, [0.046, 0.075, 0], [1, 0, 0]);
}
function xe(jj) {
[-1, 1].forEach(function (kj) { ue(jj, kj * 0.100, 0); });
te(jj, 0, 0);
ve(jj, 0.010);
}
function ye(jj) { ue(jj, -0.0925, 0); ue(jj, 0.0925, 0); ue(jj, 0, -0.028); }
function ze(jj) {
fc(jj, -0.0295, 0.0295, -0.0295, 0.0295, 0, 0.016, null, 0.0015);
Ob(jj, [0, 0, 0.014], [0, 0, 0.096], 0.0125, 16);
xd(jj, 0.094, 0.232, -0.051, 1.30);
Ob(jj, [0.010, 0, 0.079], [0.050, 0, 0.079], 0.0115, 14);
se(jj, [0.046, 0, 0.079], [1, 0, 0]);
}
function Ae(jj, kj, lj) {
var mj = B(lj), nj = S(mj), oj = w(kj, x(mj, 0.006)), pj;
T(jj, [[0.0095, 0, 1], [0.0095, 0.012, 1], [0, 0.0125]], 12, { c: kj, eixo: mj });
for (pj = 0; pj < 4; pj++) {
var qj = b * pj / 4 + Math.PI / 2, rj = w(x(nj[0], Math.cos(qj)), x(nj[1], Math.sin(qj)));
Ob(jj, oj, w(oj, x(rj, 0.033)), 0.0044, 8);
}
}
function Be(jj, kj, lj, mj) {
T(jj, [[0.0275, 0, 1], [0.0275, 0.010, 1], [0.0165, 0.012, 1], [0.0165, mj - 0.032, 1], [0.0085, mj - 0.030, 1], [0.0085, mj - 0.012]], 20, { c: [kj, 0, lj] });
Ae(jj, [kj, mj - 0.012, lj], [0, 1, 0]);
}
function Ce(jj, kj, lj, mj) {
var nj = 0.0685, oj = kj - 0.0125 - nj, pj = [[0, 0.008, 0], [0, oj / 2, 0]];
kd(pj, oj, nj, nj, 0, Math.PI - 0.14, 14);
pj.push([0, mj, lj]);
W(jj, pj, 0.0125, 14, { rc: 0, up: [1, 0, 0] });
}
function De(jj) {
fc(jj, -0.026, 0.131, 0, 0.012, -0.026, 0.026, null, 0.025);
Ce(jj, 0.271, 0.145, 0.180);
Be(jj, 0.105, 0, 0.091);
}
function Ee(jj) {
[-1, 1].forEach(function (kj) { Be(jj, kj * 0.105, 0, 0.090); });
T(jj, [[0.026, 0, 1], [0.026, 0.010, 1], [0.0125, 0.012]], 20, { c: [0, 0, 0] });
Ce(jj, 0.279, 0.145, 0.188);
}
function Fe(jj) { Be(jj, -0.0925, 0, 0.0895); Be(jj, 0.0925, 0, 0.0895); Be(jj, 0, -0.028, 0.0895); }
function Ge(jj, kj, lj) { T(jj, [[lj, 0, 1], [lj, 0.014, 1], [lj * 0.85, 0.016], [0, 0.016]], 22, { c: [kj, 0, 0], eixo: [0, 0, 1] }); }
function He(jj, kj) {
var lj = [[0, 0, 0.012], [0, 0, 0.100]];
kd(lj, -0.038, kj - 0.058, 0.038, Math.PI / 2, Math.PI / 2 + 1.31, 8);
lj.push([0, -0.076, kj - 0.010]);
W(jj, lj, 0.0125, 14, { rc: 0, up: [1, 0, 0] });
}
function Ie(jj, kj, lj) {
T(jj, [[0.0175, 0, 1], [0.0175, lj - 0.040, 1], [0.0085, lj - 0.038, 1], [0.0085, lj - 0.012]], 16, { c: [kj, 0, 0.012], eixo: [0, 0, 1] });
Ae(jj, [kj, 0, lj - 0.002], [0, 0, 1]);
}
function Je(jj) {
Ge(jj, 0, 0.026); Ge(jj, 0.105, 0.026);
He(jj, 0.258);
Ie(jj, 0.105, 0.093);
}
function Ke(jj) {
Ge(jj, 0, 0.027); He(jj, 0.245);
[-1, 1].forEach(function (kj) { Ge(jj, kj * 0.095, 0.027); Ie(jj, kj * 0.095, 0.081); });
}
function Le(jj, kj, lj, mj) {
Ob(jj, [0.012, lj, mj], [0.040, lj, mj], 0.014, 16);
Ob(kj, [0.039, lj, mj], [0.043, lj, mj], 0.0145, 16);
Ob(jj, [0.042, lj, mj], [0.049, lj, mj], 0.011, 14);
fc(jj, 0.047, 0.055, lj - 0.006, lj + 0.006, mj - 0.004, mj + 0.048, null, 0.001);
}
function Me(jj, kj, lj, mj) {
var nj = ud(jj, kj, mj), oj = lj ? 0.310 : 0.186;
fc(nj, -0.025, 0.025, 0, 0.0125, -0.025, 0.025, null, 0.0015);
gc(nj, lj ? [[0, 0.010, 0], [0, 0.136, 0], [0, oj - 0.006, 0.108]] : [[0, 0.010, 0], [0, oj - 0.006, 0.108]], 0.030, 0.022);
fc(nj, -0.013, 0.013, oj - 0.009, oj + 0.013, 0.094, 0.130, null, 0.003);
gc(nj, [[0, oj + 0.004, 0.126], [0, oj - 0.004, 0.152]], 0.024, 0.012);
Le(nj, jj, oj, 0.108);
}
function Ne(jj, kj, lj) {
var mj = ud(jj, kj, lj);
fc(mj, -0.0295, 0.0295, -0.0295, 0.0295, 0, 0.016, null, 0.0015);
fc(mj, -0.012, 0.012, -0.010, 0.010, 0.014, 0.172, null, 0.002);
Ob(mj, [-0.013, 0, 0.172], [0.013, 0, 0.172], 0.017, 16);
gc(mj, [[0, -0.002, 0.180], [0, -0.048, 0.210]], 0.024, 0.014);
Ob(mj, [0.012, 0, 0.172], [0.040, 0, 0.172], 0.014, 16);
Ob(jj, [0.039, 0, 0.172], [0.043, 0, 0.172], 0.0145, 16);
Ob(mj, [0.042, 0, 0.172], [0.049, 0, 0.172], 0.011, 14);
ic(mj, 1, 0.051, 0.172, function (nj) { Sb(nj, [[0, 0.002, -0.005], [0, -0.020, -0.001], [0, -0.052, 0.006]], [[0.004, 0.009], [0.004, 0.0075], [0.004, 0.006]], 10, 4); });
}
function Oe(jj, kj, lj, mj, nj) {
fc(jj, kj - 0.025, kj + 0.025, 0, 0.012, lj - 0.025, lj + 0.025, null, 0.0015);
T(jj, [[0.0175, 0, 1], [0.0165, 0.030, 1], [0.0105, 0.032, 1], [0.0085, nj - 0.022]], 16, { c: [kj, 0.012, lj] });
fc(jj, kj - (mj < 0 ? 0.060 : (mj > 0 ? 0.012 : 0.028)), kj + (mj > 0 ? 0.060 : (mj < 0 ? 0.012 : 0.028)), nj - 0.012, nj, lj - 0.008, lj + 0.008, null, 0.001);
}
function Pe(jj) {
var kj = [[0, 0.010, 0], [0, 0.066, 0]];
[-1, 1].forEach(function (lj) { Oe(jj, lj * 0.105, 0, lj, 0.067); });
fc(jj, -0.025, 0.025, 0, 0.012, -0.025, 0.025, null, 0.0015);
kd(kj, 0.1205, 0.070, 0.070, 0, Math.PI - 0.14, 14);
gc(jj, kj, 0.020, 0.0125);
}
function Qe(jj) { Oe(jj, -0.0925, 0, -1, 0.0717); Oe(jj, 0.0925, 0, 1, 0.0717); Oe(jj, 0, -0.028, 0, 0.0717); }
function Re(jj) {
[-1, 0, 1].forEach(function (kj) { fc(jj, kj * 0.097 - 0.030, kj * 0.097 + 0.030, -0.030, 0.030, 0, 0.016, null, 0.0015); });
xd(jj, 0.014, 0.236, -0.051, 1.15);
[-1, 1].forEach(function (kj) {
var lj = kj * 0.097;
T(jj, [[0.0175, 0, 1], [0.0165, 0.050, 1], [0.0105, 0.052, 1], [0.0085, 0.078]], 16, { c: [lj, 0, 0.014], eixo: [0, 0, 1] });
fc(jj, lj - (kj < 0 ? 0.058 : 0.012), lj + (kj > 0 ? 0.058 : 0.012), -0.008, 0.008, 0.088, 0.097, null, 0.001);
});
}
function Se(jj) {
var kj = 0.0715, lj = 0.283 - 0.0105 - kj, mj = [[0, 0.085, 0], [0, lj, 0]];
T(jj, [[0.0275, 0, 1], [0.0275, 0.012, 1], [0.019, 0.0125, 1], [0.019, 0.022, 1], [0.0215, 0.024], [0.0215, 0.082, 1], [0.016, 0.086, 1], [0.0125, 0.096], [0.0105, 0.100]], 22, { c: [0, 0, 0] });
[-1, 1].forEach(function (oj) {
Ob(jj, [oj * 0.015, 0.051, 0], [oj * 0.0685, 0.051, 0], 0.0165, 18);
Ob(jj, [oj * 0.058, 0.060, 0], [oj * 0.058, 0.109, 0], 0.0048, 10);
});
kd(mj, lj, kj, kj, 0, Math.PI - 0.39, 14);
W(jj, mj, 0.0105, 14, { rc: 0, up: [1, 0, 0] });
var nj = mj[mj.length - 1];
T(jj, [[0.0105, 0, 1], [0.0135, 0.001, 1], [0.0135, 0.020, 1], [0.0105, 0.022], [0, 0.022]], 16, { c: nj, eixo: [0, -0.92, 0.39] });
}
function Te(jj, kj, lj) {
T(jj, [[lj, 0, 1], [lj, 0.010, 1], [lj * 0.72, 0.030], [0.0145, 0.034]], 20, { c: [kj, 0, 0], eixo: [0, 0, 1] });
}
function Ue(jj, kj, lj, mj) {
var nj = lj - 0.0095;
W(jj, [[0, 0, kj], [0, nj, kj], [0, nj, kj + mj], [0, 0.040, kj + mj]], 0.0095, 10, { rc: 0.024, up: [1, 0, 0] });
T(jj, [[0.0135, 0, 1], [0.0135, 0.008, 1], [0.0095, 0.012]], 12, { c: [0, 0.008, kj], eixo: [0, 1, 0] });
T(jj, [[0.0118, 0, 1], [0.0118, 0.024, 1], [0.0095, 0.026]], 12, { c: [0, 0.019, kj + mj], eixo: [0, 1, 0] });
}
function Ve(jj, kj, lj) {
kj(jj, 0, 0);
Ob(jj, [0, 0.010, 0], [0, 0.090, 0], 0.0136, 14);
Rc(jj, 0.088, 0.284, 0.0735, 0.0095, 0.207);
lj(jj, [0.010, 0.055, 0], [1, 0, 0]);
}
function We(jj, kj) {
Te(jj, 0, 0.0265);
Ob(jj, [0, 0, 0.030], [0, 0, 0.050], 0.0135, 12);
Ob(jj, [0, -0.014, 0.050], [0, 0.024, 0.050], 0.0136, 14);
Rc(jj, 0.022, 0.229, 0.0735, 0.0095, 0.152, 0.050);
kj(jj, [0.008, 0, 0.056], [0.707, 0, 0.707]);
}
function Xe(jj, kj, lj, mj, nj) {
[-1, 1].forEach(function (oj) {
kj(jj, oj * 0.1, 0);
Ob(jj, [oj * 0.1, 0.010, 0], [oj * 0.1, mj + 0.004, 0], 0.0145, 10);
if (nj) T(jj, [[0.0145, 0.030], [0.0190, 0.052], [0.0125, 0.072, 1], [0.0105, 0.076]], 16, { c: [oj * 0.1, 0, 0] });
lj(jj, [oj * 0.1, mj, 0], [0, 1, 0]);
});
Ob(jj, [-0.1, 0.040, 0], [0.1, 0.040, 0], 0.0097, 10);
Ob(jj, [0, 0.028, 0], [0, 0.066, 0], 0.0130, 14);
Rc(jj, 0.064, 0.268, 0.0735, 0.0095, 0.191);
}
function Ye(jj, kj, lj) {
[-1, 1].forEach(function (mj) {
Te(jj, mj * 0.1, 0.026);
Ob(jj, [mj * 0.1, 0, 0.030], [mj * 0.1, 0, 0.066], 0.0135, 10);
kj(jj, [mj * 0.1, 0, 0.060], [0, 0, 1]);
});
Ob(jj, [-0.1, 0, 0.048], [0.1, 0, 0.048], 0.0097, 10);
Ob(jj, [0, 0, 0.048], [0, 0, lj], 0.0120, 12);
Ob(jj, [0, -0.012, lj], [0, 0.022, lj], 0.0130, 14);
}
function Ze(jj, kj, lj) { T(jj, [[0.025, 0, 1], [0.025, 0.012, 1], [0.017, 0.0125, 1], [0.0155, 0.018]], 24, { c: [kj, 0, lj || 0] }); }
function _e(jj, kj, lj) {
var mj = B(lj);
T(jj, [[0.0155, 0, 1], [0.012, 0.024, 1], [0.006, 0.026]], 16, { c: kj, eixo: mj });
Rb(jj, w(kj, x(mj, 0.033)), mj, 0.030, { N: 16 }, -Math.PI / 6);
}
function $e(jj, kj, lj) {
var mj = [kj[0] + (lj[0] - kj[0]) * 0.55, kj[1] + (lj[1] - kj[1]) * 0.55, kj[2] + (lj[2] - kj[2]) * 0.55];
Ob(jj, kj, mj, 0.0042, 8);
Ob(jj, mj, lj, 0.0075, 8);
}
function af(jj, kj) {
var lj = function (mj) { T(jj, [[0.026, 0, 1], [0.026, 0.010, 1], [0.0145, 0.0105]], 24, { c: [mj, 0, 0] }); };
if (kj === 0) {
lj(0);
Ob(jj, [0, 0.008, 0], [0, 0.090, 0], 0.0136, 14);
Rc(jj, 0.088, 0.282, 0.0765, 0.0095, 0.189);
Ob(jj, [0, 0.052, 0], [0.054, 0.052, 0], 0.0150, 14);
$e(jj, [0.042, 0.060, 0], [0.0875, 0.146, 0]);
} else if (kj === 1) {
Te(jj, 0, 0.026);
Ob(jj, [0, 0, 0.030], [0, 0, 0.050], 0.0135, 12);
Ob(jj, [0, -0.014, 0.050], [0, 0.024, 0.050], 0.0136, 14);
Rc(jj, 0.022, 0.229, 0.0765, 0.0095, 0.136, 0.050);
Ob(jj, [0, 0, 0.050], [0.036, 0, 0.086], 0.0150, 14);
$e(jj, [0.031, 0.008, 0.081], [0.038, 0.098, 0.088]);
} else if (kj === 2) {
[-1, 1].forEach(function (mj) {
lj(mj * 0.1);
Ob(jj, [mj * 0.1, 0.008, 0], [mj * 0.1, 0.090, 0], 0.0150, 14);
$e(jj, [mj * 0.1, 0.086, 0], [mj * 0.145, 0.114, 0]);
});
Ob(jj, [-0.1, 0.040, 0], [0.1, 0.040, 0], 0.0097, 10);
Ob(jj, [0, 0.028, 0], [0, 0.066, 0], 0.0130, 14);
Rc(jj, 0.064, 0.261, 0.0765, 0.0095, 0.169);
} else {
[-1, 1].forEach(function (mj) {
Te(jj, mj * 0.1, 0.026);
Ob(jj, [mj * 0.1, 0, 0.030], [mj * 0.1, 0, 0.102], 0.0145, 14);
$e(jj, [mj * 0.1, 0.008, 0.088], [mj * 0.1, 0.098, 0.096]);
});
Ob(jj, [-0.1, 0, 0.048], [0.1, 0, 0.048], 0.0097, 10);
Ob(jj, [0, 0, 0.048], [0, 0, 0.082], 0.0120, 12);
Ob(jj, [0, -0.012, 0.082], [0, 0.022, 0.082], 0.0130, 14);
Rc(jj, 0.020, 0.229, 0.0785, 0.0095, 0.136, 0.082);
}
}
function bf(jj, kj) {
var lj = function (nj) { T(jj, [[0.026, 0, 1], [0.026, 0.009, 1], [0.0145, 0.0095]], 24, { c: [nj, 0, 0] }); };
var mj = function (nj, oj) { Ob(jj, nj, oj, 0.0042, 8); };
if (kj === 0) {
lj(0);
Ob(jj, [0, 0.008, 0], [0, 0.090, 0], 0.0136, 14);
Rc(jj, 0.088, 0.282, 0.0765, 0.0095, 0.190);
Ob(jj, [0, 0.052, 0], [0.052, 0.052, 0], 0.0155, 16);
mj([0.040, 0.060, 0], [0.040, 0.111, 0]);
} else if (kj === 1) {
Te(jj, 0, 0.026);
Ob(jj, [0, 0, 0.030], [0, 0, 0.051], 0.0135, 12);
Ob(jj, [0, -0.014, 0.051], [0, 0.024, 0.051], 0.0136, 14);
Rc(jj, 0.022, 0.229, 0.0765, 0.0095, 0.137, 0.051);
Ob(jj, [0, 0, 0.051], [0.032, 0, 0.083], 0.0155, 16);
mj([0.026, 0.008, 0.077], [0.026, 0.059, 0.077]);
} else if (kj === 2) {
[-1, 1].forEach(function (nj) {
lj(nj * 0.1);
Ob(jj, [nj * 0.1, 0.008, 0], [nj * 0.1, 0.090, 0], 0.0155, 16);
mj([nj * 0.1, 0.076, 0.010], [nj * 0.112, 0.076, 0.058]);
});
Ob(jj, [-0.1, 0.040, 0], [0.1, 0.040, 0], 0.0097, 10);
Ob(jj, [0, 0.028, 0], [0, 0.066, 0], 0.0130, 14);
Rc(jj, 0.064, 0.263, 0.0765, 0.0095, 0.171);
} else {
[-1, 1].forEach(function (nj) {
Te(jj, nj * 0.1, 0.026);
Ob(jj, [nj * 0.1, 0, 0.030], [nj * 0.1, 0, 0.098], 0.0155, 16);
mj([nj * 0.1, 0.008, 0.088], [nj * 0.1, 0.059, 0.088]);
});
Ob(jj, [-0.1, 0, 0.048], [0.1, 0, 0.048], 0.0097, 10);
Ob(jj, [0, 0, 0.048], [0, 0, 0.082], 0.0120, 12);
Ob(jj, [0, -0.012, 0.082], [0, 0.022, 0.082], 0.0130, 14);
Rc(jj, 0.020, 0.2285, 0.0765, 0.0095, 0.137, 0.082);
}
}
function cf(jj, kj, lj, mj, nj, oj, pj, qj) {
var rj = oj / 2, sj = nj - rj - pj, tj = [[kj, mj, lj], [kj, (mj + sj) / 2, lj], [kj, sj, lj]], uj, vj;
for (uj = 1; uj <= 12; uj++) { vj = Math.PI - (Math.PI - 0.06) * uj / 12; tj.push([kj, sj + rj * Math.sin(vj), lj + rj + rj * Math.cos(vj)]); }
tj.push([kj, qj + 0.011, lj + oj]);
W(jj, tj, pj, 10, { rc: 0, up: [1, 0, 0] });
T(jj, [[pj, 0, 1], [pj * 1.2, 0.001, 1], [pj * 1.2, 0.016, 1], [pj * 0.7, 0.017]], 12, { c: [kj, qj + 0.011, lj + oj], eixo: B([0, -1, 0.30]) });
}
function df(jj, kj, lj, mj, nj, oj, pj) {
var qj = oj / 2, rj = nj - qj - 0.0085, sj = [[kj, mj, lj], [kj, rj, lj]], tj, uj;
for (tj = 0; tj <= 10; tj++) { uj = Math.PI - Math.PI * tj / 10; sj.push([kj, rj + qj * Math.sin(uj), lj + qj + qj * Math.cos(uj)]); }
sj.push([kj, pj + 0.022, lj + oj]);
Sb(jj, sj, sj.map(function () { return [0.012, 0.0085]; }), 12, 5);
fc(jj, kj - 0.011, kj + 0.011, pj, pj + 0.022, lj + oj - 0.011, lj + oj + 0.011, null, 0.006);
}
function ef(jj, kj) {
if (kj === 0) {
sd(jj, 0.028, 0);
rd(jj, [0.028, 0.064, 0], [0, 1, 0]);
Ob(jj, [0.028, 0.040, 0], [-0.028, 0.040, 0], 0.0125, 14);
df(jj, -0.028, 0, 0.030, 0.289, 0.166, 0.171);
} else if (kj === 1) {
T(jj, [[0.030, 0, 1], [0.030, 0.012, 1], [0.022, 0.014]], 24, { c: [0.020, 0, 0], eixo: [0, 0, 1] });
Ob(jj, [0.020, 0, 0.010], [0.020, 0, 0.080], 0.0150, 14);
rd(jj, [0.020, 0, 0.080], [0, 0, 1]);
Ob(jj, [0.020, 0, 0.055], [-0.021, 0, 0.055], 0.0125, 14);
df(jj, -0.021, 0.055, -0.012, 0.246, 0.166, 0.127);
} else {
[-1, 1].forEach(function (lj) { sd(jj, lj * 0.101, 0); rd(jj, [lj * 0.101, 0.064, 0], [0, 1, 0]); });
Ob(jj, [-0.101, 0.040, 0], [0.101, 0.040, 0], 0.0110, 12);
df(jj, 0, 0, 0.030, 0.289, 0.166, 0.170);
}
}
function ff(jj, kj, lj) {
T(jj, [[0.0275, 0, 1], [0.0275, 0.010, 1], [0.0165, 0.0102, 1], [0.0165, lj, 1], [0.0125, lj + 0.001]], 20, { c: [kj, 0, 0] });
dd(jj, [kj, lj, 0], [0, 1, 0]);
}
function gf(jj, kj, lj) {
T(jj, [[0.030, 0, 1], [0.030, 0.014, 1], [0.022, 0.016]], 24, { c: [kj, lj, 0], eixo: [0, 0, 1] });
Ob(jj, [kj, lj, 0.012], [kj, lj, 0.070], 0.0165, 16);
dd(jj, [kj, lj, 0.070], [0, 0, 1]);
}
function hf(jj, kj) {
if (kj === 0) {
ff(jj, 0.028, 0.088);
Ob(jj, [0.028, 0.048, 0], [-0.029, 0.048, 0], 0.0120, 14);
cf(jj, -0.029, 0, 0.040, 0.343, 0.213, 0.0105, 0.213);
} else if (kj === 1) {
gf(jj, 0.022, 0);
Ob(jj, [0.022, 0, 0.049], [-0.022, 0, 0.049], 0.0120, 14);
cf(jj, -0.022, 0.049, -0.010, 0.294, 0.213, 0.0105, 0.165);
} else if (kj === 2) {
[-1, 1].forEach(function (lj) { ff(jj, lj * 0.1, 0.090); });
Ob(jj, [-0.1, 0.050, 0], [0.1, 0.050, 0], 0.0125, 14);
cf(jj, 0, 0, 0.050, 0.346, 0.213, 0.0105, 0.216);
} else {
gf(jj, -0.1, 0); gf(jj, 0.1, 0);
Ob(jj, [-0.1, 0, 0.050], [0.1, 0, 0.050], 0.0125, 14);
Ob(jj, [0, 0, 0.050], [0, 0, 0.078], 0.0120, 12);
cf(jj, 0, 0.078, -0.012, 0.294, 0.213, 0.0105, 0.165);
}
}
function jf(jj, kj) {
var lj = kj[0], mj = kj[1], nj = kj[2];
T(jj, [[0.012, -0.012, 1], [0.020, -0.002], [0.0235, 0.012], [0.018, 0.026], [0.008, 0.032], [0, 0.033]], 18, { c: kj, eixo: [0, 1, 0] });
Ob(jj, [lj, mj + 0.014, nj + 0.012], [lj, mj - 0.006, nj + 0.034], 0.0100, 10);
Ob(jj, [lj, mj - 0.006, nj + 0.034], [lj, mj - 0.024, nj + 0.054], 0.0062, 8);
}
function kf(jj, kj) { T(jj, [[0.029, 0, 1], [0.029, 0.005, 1], [0.022, 0.012], [0.014, 0.020], [0.012, 0.034]], 24, { c: [kj, 0, 0] }); }
function lf(jj, kj) { T(jj, [[0.029, 0, 1], [0.029, 0.008, 1], [0.022, 0.018], [0.015, 0.030]], 24, { c: [kj, 0, 0], eixo: [0, 0, 1] }); }
function mf(jj, kj) {
if (kj === 0) {
kf(jj, 0.022); jf(jj, [0.022, 0.050, 0]);
Ob(jj, [0.022, 0.028, 0], [-0.028, 0.028, 0], 0.0125, 14);
cf(jj, -0.028, 0, 0.022, 0.266, 0.153, 0.0100, 0.178);
} else if (kj === 1) {
lf(jj, 0.022); Ob(jj, [0.022, 0, 0.028], [0.022, 0, 0.040], 0.0140, 12); jf(jj, [0.022, 0.006, 0.040]);
Ob(jj, [0.022, -0.006, 0.037], [-0.028, -0.006, 0.037], 0.0125, 14);
cf(jj, -0.028, 0.037, -0.012, 0.239, 0.162, 0.0100, 0.147);
} else if (kj === 2) {
[-1, 1].forEach(function (lj) { kf(jj, lj * 0.1); jf(jj, [lj * 0.1, 0.048, 0]); });
Ob(jj, [-0.1, 0.034, 0], [0.1, 0.034, 0], 0.0115, 12);
cf(jj, 0, 0, 0.030, 0.272, 0.162, 0.0100, 0.180);
} else {
[-1, 1].forEach(function (lj) { lf(jj, lj * 0.1); Ob(jj, [lj * 0.1, 0, 0.028], [lj * 0.1, 0, 0.066], 0.0140, 12); jf(jj, [lj * 0.1, 0.006, 0.066]); });
Ob(jj, [-0.1, 0, 0.065], [0.1, 0, 0.065], 0.0115, 12);
cf(jj, 0, 0.065, -0.012, 0.235, 0.162, 0.0100, 0.143);
}
}
function nf(jj, kj) {
var lj = kj ? 0.052 : 0, mj = kj ? 0.249 : 0.178, nj = kj ? 0.235 : 0.265, oj = kj ? 0.006 : 0.008;
if (kj) {
T(jj, [[0.02975, 0, 1], [0.02975, 0.012, 1], [0.022, 0.014]], 24, { c: [0, 0, 0], eixo: [0, 0, 1] });
Ob(jj, [0, 0, 0.010], [0, 0.006, lj], 0.0165, 16);
Ob(jj, [0, 0.006, lj], [0, 0.050, lj], 0.0165, 16);
} else T(jj, [[0.025, 0, 1], [0.025, 0.010, 1], [0.0125, 0.0105]], 24, { c: [0, 0, 0] });
W(jj, [[0, oj, lj], [0, nj, lj], [0, nj, mj - 0.012]], 0.0105, 12, { rc: 0.040, up: [1, 0, 0] });
T(jj, [[0.017, 0, 1], [0.017, 0.070, 1], [0.0155, 0.072, 1], [0.0155, 0.084, 1], [0, 0.0845]], 18, { c: [0, nj - 0.030, mj] });
T(jj, [[0.012, 0, 1], [0.012, 0.022, 1], [0.008, 0.023]], 12, { c: [0, nj - 0.030, mj], eixo: [0, -1, 0] });
Ob(jj, [0, nj + 0.050, mj + 0.006], [0, nj + 0.070, mj + 0.044], 0.0050, 8);
}
function pf(jj) {
T(jj, [[0.030, 0, 1], [0.030, 0.012, 1], [0.022, 0.0125, 1], [0.022, 0.090, 1], [0.012, 0.092]], 24, { c: [0, 0, 0] });
Ob(jj, [0, 0.047, 0], [0.075, 0.047, 0], 0.022, 18);
Ob(jj, [0.065, 0.060, 0], [0.065, 0.123, 0], 0.0045, 8);
cf(jj, 0, 0, 0.088, 0.373, 0.195, 0.0110, 0.243);
}
function qf(jj, kj) {
if (jj >= 144 && jj <= 147) { af(kj, jj - 144); return; }
if (jj >= 168) {
if (jj <= 170) ef(kj, jj - 168); else if (jj <= 174) hf(kj, jj - 171); else if (jj <= 178) mf(kj, jj - 175);
else if (jj <= 180) nf(kj, jj === 180); else pf(kj);
return;
}
if (jj >= 164) { bf(kj, jj - 164); return; }
if (jj >= 156) {
var lj = jj < 160 ? $c : cd, mj = jj < 160 ? ad : dd, nj = (jj - 156) % 4;
if (nj === 0) Ve(kj, lj, mj);
else if (nj === 1) We(kj, mj);
else if (nj === 2) Xe(kj, lj, mj, 0.056, false);
else { Ye(kj, mj, 0.090); Rc(kj, 0.020, 0.229, 0.0765, 0.0095, 0.137, 0.090); }
return;
}
var oj = jj < 136 ? [Jc, Kc, jj - 130] : jj < 140 ? [Lc, Mc, jj - 136]
: jj < 144 ? [Nc, Oc, jj - 140] : jj < 152 ? [Pc, Qc, jj - 148] : [Ze, _e, jj - 152];
var pj = oj[0], qj = oj[1], rj = oj[2];
if (rj === 0) Ve(kj, pj, qj);
else if (rj === 1) We(kj, qj);
else if (rj === 2) Xe(kj, pj, qj, jj < 136 ? 0.060 : jj < 140 ? 0.072 : jj < 152 ? 0.050 : 0.052, jj >= 136 && jj < 140);
else if (rj === 3) { Ye(kj, qj, 0.090); Rc(kj, 0.020, 0.229, 0.0735, 0.0095, 0.152, 0.090); }
else if (rj === 4) { Ye(kj, qj, 0.092); Ue(kj, 0.092, 0.102, 0.205); }
else {
Te(kj, 0, 0.026);
Ob(kj, [0, 0, 0.030], [0, 0, 0.050], 0.0135, 12);
Ob(kj, [0, -0.014, 0.050], [0, 0.020, 0.050], 0.0136, 14);
Ue(kj, 0.050, 0.104, 0.205);
qj(kj, [0.008, 0, 0.056], [0.707, 0, 0.707]);
}
}
function rf(jj) {
lc(jj, 0); mc(jj, 0.259, 0.1405);
T(jj, [[0.0160, 0, 1], [0.0145, 0.102, 1], [0.010, 0.108]], 16, { c: [0, 0.150, -0.004], eixo: [0, 1, 0.03] });
Sb(jj, [[0, 0.258, -0.018], [0, 0.262, 0.002], [0, 0.265, 0.030], [0, 0.270, 0.058], [0, 0.278, 0.084], [0, 0.2845, 0.104]],
[[0.010, 0.0035], [0.015, 0.0065], [0.0105, 0.0048], [0.0115, 0.0042], [0.0165, 0.0042], [0.0185, 0.0034]], 10, 3);
}
function sf(jj) {
Vd(jj, 0, 0, 0.064, 0.050);
Ld(jj, [[0, 0.008, -0.002], [0, 0.140, 0.004], [0, 0.215, 0.030], [0, 0.270, 0.066]], [[0.0245, 0.019], [0.0200, 0.0155], [0.0215, 0.016], [0.0215, 0.016]], 4);
Ld(jj, [[0, 0.272, 0.052], [0, 0.258, 0.082], [0, 0.243, 0.122], [0, 0.235, 0.140]], [[0.0215, 0.017], [0.0215, 0.014], [0.020, 0.010], [0.019, 0.008]], 4);
Ld(jj, [[0, 0.285, 0.036], [0, 0.306, 0.046], [0, 0.291, 0.076], [0, 0.272, 0.110]], [[0.012, 0.0055], [0.0145, 0.0055], [0.0145, 0.0048], [0.014, 0.0042]], 4);
}
function tf(jj) {
T(jj, [[0.02785, 0, 1], [0.02785, 0.006, 1], [0.024, 0.010], [0.019, 0.080], [0.020, 0.096, 1], [0, 0.097]], 24, { c: [0, 0, 0] });
Ld(jj, [[0, 0.103, -0.026], [0, 0.108, 0.010], [0, 0.106, 0.052], [0, 0.099, 0.084]], [[0.019, 0.006], [0.0225, 0.0058], [0.022, 0.0048], [0.021, 0.0045]], 4);
Ob(jj, [-0.032, 0.022, 0], [0.032, 0.022, 0], 0.0055, 10);
}
function uf(jj) {
T(jj, [[0.030, 0, 1], [0.030, 0.012, 1], [0.022, 0.0125, 1], [0.022, 0.118, 1], [0.0205, 0.119, 1], [0.022, 0.121, 1], [0.022, 0.148, 1], [0, 0.1485]], 24, { c: [0, 0, 0] });
Ob(jj, [0, 0.096, 0.016], [0, 0.074, 0.116], 0.0125, 14);
T(jj, [[0.0138, 0, 1], [0.0138, 0.018, 1], [0.010, 0.019]], 14, { c: [0, 0.077, 0.112], eixo: B([0, -0.97, 0.26]) });
Ob(jj, [0, 0.136, 0.018], [0, 0.140, 0.100], 0.0048, 8);
}
function vf(jj) {
T(jj, [[0.030, 0, 1], [0.030, 0.012, 1], [0.022, 0.0125, 1], [0.022, 0.090, 1], [0.012, 0.092]], 24, { c: [0, 0, 0] });
Ob(jj, [0, 0.047, 0], [0.075, 0.047, 0], 0.022, 18);
Ob(jj, [0.065, 0.060, 0], [0.065, 0.122, 0], 0.0045, 8);
cf(jj, 0, 0, 0.088, 0.2686, 0.128, 0.0105, 0.191);
}
function wf(jj, kj) {
T(jj, [[0.030, 0, 1], [0.030, 0.012, 1], [0.0127, 0.0125]], 24, { c: [0, 0, 0] });
if (kj === 2) {
W(jj, [[0, 0.008, 0], [0, 0.345, 0], [0, 0.345, 0.172]], 0.0127, 12, { rc: 0.042, up: [1, 0, 0] });
T(jj, [[0.0227, 0, 1], [0.0227, 0.082, 1], [0.020, 0.084, 1], [0.0227, 0.086, 1], [0.0227, 0.106, 1], [0, 0.1065]], 20, { c: [0, 0.2976, 0.1876] });
Ob(jj, [0, 0.394, 0.196], [0, 0.424, 0.262], 0.0050, 8);
return;
}
var lj = kj ? 0.169 : 0.121, mj = kj ? 0.303 : 0.185, nj = [0, 0.906, -0.423], oj = 0.086;
W(jj, [[0, 0.008, 0], [0, 0.062, 0], [0, mj + 0.020, lj - 0.012]], 0.0127, 12, { rc: 0.030, up: [1, 0, 0] });
T(jj, [[0.0227, 0, 1], [0.0227, oj - 0.024, 1], [0.020, oj - 0.022, 1], [0.0227, oj - 0.020, 1], [0.0227, oj, 1], [0, oj + 0.0005]], 20, { c: [0, mj, lj], eixo: B(nj) });
Ob(jj, [0, mj + 0.084, lj - 0.030], [0, mj + 0.127, lj + 0.002], 0.0050, 8);
}
function xf(jj, kj) {
if (kj) {
T(jj, [[0.0277, 0, 1], [0.0277, 0.004, 1], [0.0245, 0.010], [0.020, 0.090], [0.0218, 0.094, 1], [0.0218, 0.112, 1], [0, 0.114]], 24, { c: [0, 0, 0] });
Ld(jj, [[0, 0.114, -0.012], [0, 0.122, 0.014], [0, 0.128, 0.044], [0, 0.131, 0.070]], [[0.014, 0.008], [0.012, 0.006], [0.009, 0.0048], [0.0075, 0.0042]], 3);
Ob(jj, [0.015, 0.030, 0], [0.032, 0.030, 0], 0.0065, 10);
return;
}
T(jj, [[0.0245, 0, 1], [0.0245, 0.010], [0.0225, 0.085], [0.0238, 0.089, 1], [0.0238, 0.105, 1], [0, 0.107]], 24, { c: [0, 0, 0] });
Ld(jj, [[0, 0.056, 0.008], [0, 0.066, 0.052], [0, 0.078, 0.098], [0, 0.082, 0.122]], [[0.018, 0.015], [0.0165, 0.0125], [0.0175, 0.0100], [0.0165, 0.0085]], 3);
T(jj, [[0.0085, 0, 1], [0.0085, 0.008]], 12, { c: [0, 0.072, 0.108], eixo: B([0, -0.96, 0.29]) });
Ld(jj, [[0, 0.108, -0.014], [0, 0.116, 0.014], [0, 0.123, 0.044], [0, 0.128, 0.070]], [[0.014, 0.008], [0.012, 0.0062], [0.009, 0.0048], [0.0078, 0.0044]], 3);
}
function yf(jj, kj) {
if (kj) {
T(jj, [[0.028, 0, 1], [0.027, 0.012], [0.021, 0.060], [0.0235, 0.088, 1], [0.0235, 0.102], [0.015, 0.110], [0, 0.111]], 24, { c: [0, 0, 0] });
Ld(jj, [[0, 0.104, -0.020], [0, 0.114, 0.006], [0, 0.124, 0.036], [0, 0.133, 0.066]], [[0.016, 0.008], [0.019, 0.0075], [0.016, 0.0055], [0.010, 0.004]], 2.6);
Ob(jj, [0, 0.030, 0.022], [0, 0.030, 0.032], 0.0075, 12);
return;
}
T(jj, [[0.026, 0, 1], [0.025, 0.012], [0.0235, 0.062, 1], [0.0245, 0.072], [0.0235, 0.082], [0.014, 0.090], [0, 0.091]], 24, { c: [0, 0, 0] });
Ld(jj, [[0, 0.036, 0.008], [0, 0.052, 0.048], [0, 0.058, 0.082], [0, 0.055, 0.108]], [[0.019, 0.017], [0.015, 0.012], [0.0145, 0.0095], [0.0140, 0.0085]], 2.8);
T(jj, [[0.0095, 0, 1], [0.0095, 0.008]], 12, { c: [0, 0.052, 0.100], eixo: B([0, -0.95, 0.31]) });
Ld(jj, [[0, 0.086, -0.022], [0, 0.096, 0.006], [0, 0.104, 0.040], [0, 0.113, 0.076]], [[0.018, 0.008], [0.021, 0.0078], [0.018, 0.0058], [0.011, 0.0042]], 2.6);
}
function zf(jj, kj) {
if (jj === 182) rf(kj); else if (jj === 183) sf(kj); else if (jj === 184) tf(kj);
else if (jj === 185) Pd(kj, 0.1543); else if (jj === 186) Pd(kj, 0.2872);
else if (jj === 187) uf(kj); else if (jj === 188) vf(kj);
else if (jj <= 191) wf(kj, jj - 189); else if (jj <= 193) xf(kj, jj === 193); else yf(kj, jj === 195);
}
function Af(jj) {
var kj = -0.0505, lj = 0.0085;
T(jj, [[0.026, 0, 1], [0.027, 0.006], [0.0265, 0.012]], 20, { c: [kj + 0.004, 0, 0] });
W(jj, [[kj + 0.004, 0.008, 0], [kj + 0.004, 0.050, 0], [lj, 0.085, 0]], 0.0255, 16, { rc: 0.028, up: [0, 0, 1] });
Ob(jj, [lj, 0.085, -0.024], [lj, 0.085, 0.032], 0.028, 18);
Ld(jj, [[lj + 0.006, 0.092, 0.034], [lj + 0.034, 0.125, 0.040], [lj + 0.062, 0.160, 0.044]], [[0.008, 0.005], [0.0075, 0.004], [0.010, 0.0038]], 4);
W(jj, [[kj, 0.040, 0], [kj, 0.311, 0], [kj, 0.311, 0.123]], 0.0145, 12, { rc: 0.062, up: [1, 0, 0] });
Ob(jj, [kj, 0.311, 0.121], [kj, 0.311, 0.256], 0.0158, 14);
T(jj, [[0.012, 0, 1], [0.012, 0.012, 1], [0.008, 0.013]], 12, { c: [kj, 0.299, 0.231], eixo: [0, -1, 0] });
}
function Bf(jj, kj, lj) {
var mj = kj ? 0 : -0.055, nj = kj ? 0.110 : 0.055;
fc(jj, mj - 0.025, mj + 0.025, 0, 0.008, -0.025, 0.025, null, 0.002);
Sb(jj, [[mj, 0.006, 0], [mj, 0.140, 0.014], [mj, 0.252, 0.026], [mj, 0.270, 0.040], [mj, 0.2737, 0.075], [mj, 0.2745, 0.160], [mj, 0.2745, 0.2553]],
[[0.0123, 0.016], [0.0125, 0.013], [0.0155, 0.011], [0.019, 0.0088], [0.0225, 0.0086], [0.0235, 0.0082], [0.0235, 0.0075]], 14, 6);
T(jj, [[0.0112, 0, 1], [0.0112, 0.030, 1], [0.008, 0.031]], 16, { c: [mj, 0.2665, 0.2364], eixo: [0, -1, 0] });
fc(jj, nj - 0.0252, nj + 0.0252, 0, 0.008, -0.025, 0.025, null, 0.002);
T(jj, [[0.0193, 0, 1], [0.0193, 0.067, 1], [0.0175, 0.069, 1], [0.0193, 0.071, 1], [0.0193, 0.089, 1], [0.010, 0.090]], 20, { c: [nj, 0.007, 0] });
Ld(jj, [[nj, 0.0905, -0.017], [nj, 0.092, 0.020], [nj, 0.092, 0.095]], [[0.014, 0.0055], [0.0155, 0.0048], [0.019, 0.0042]], 5);
if (!kj) return;
fc(jj, -0.135, -0.085, 0, 0.008, -0.025, 0.025, null, 0.002);
T(jj, [[0.014, 0, 1], [0.014, 0.080, 1], [0.012, 0.082]], 16, { c: [-0.110, 0.007, 0] });
T(jj, [[0.012, 0, 1], [0.017, 0.012], [0.017, 0.044, 1], [0.015, 0.046]], 18, { c: [-0.110, 0.105, -0.020], eixo: [0, 0, 1] });
var oj = ja("face", "Face da ducha", "Preto"); T(oj.m, [[0.011, 0, 1], [0.011, 0.003]], 14, { c: [-0.110, 0.105, 0.0255], eixo: [0, 0, 1] }); lj.push(oj);
}
function Cf(jj) {
var kj = 0.1875;
T(jj, [[0.033, 0, 1], [0.033, 0.019, 1], [0.031, 0.021], [0.0127, 0.022]], 28, { c: [0, 0, 0] });
W(jj, [[0, 0.015, 0], [0, 0.318, 0], [0, 0.318, kj - 0.018]], 0.0127, 14, { rc: 0.070, up: [1, 0, 0] });
T(jj, [[0.0205, 0, 1], [0.0225, 0.003, 1], [0.0225, 0.078, 1], [0.020, 0.080, 1], [0.0225, 0.083, 1], [0.0225, 0.116, 1], [0, 0.117]], 24, { c: [0, 0.292, kj] });
T(jj, [[0.0165, 0, 1], [0.0165, 0.033, 1], [0.012, 0.035]], 18, { c: [0, 0.292, kj], eixo: [0, -1, 0] });
Ob(jj, [0, 0.398, kj + 0.014], [0, 0.4155, kj + 0.0655], 0.0055, 10);
}
function Df(jj, kj) {
T(jj, [[0.029, 0, 1], [0.029, 0.005, 1], [0.0255, 0.007], [0.0245, 0.062, 1], [0.0232, 0.063, 1], [0.0245, 0.065, 1], [0.0245, 0.104, 1], [0.020, 0.108, 1], [0.020, 0.114], [0, 0.115]], 24, { c: [0, 0, 0] });
Ld(jj, [[0, 0.119, -0.022], [0, 0.124, 0.008], [0, 0.129, 0.046], [0, 0.135, 0.090]], [[0.019, 0.008], [0.020, 0.0085], [0.014, 0.0055], [0.009, 0.0032]], 2.6);
Ob(jj, [0, 0.030, 0.006], [0, 0.100, 0.086], 0.0175, 16);
Sb(jj, [[0, 0.096, 0.080], [0, 0.126, 0.114], [0, 0.150, 0.138], [0, 0.162, 0.158], [0, 0.156, 0.178]],
[[0.0175, 0.0175], [0.0165, 0.0165], [0.019, 0.019], [0.022, 0.020], [0.021, 0.0165]], 14, 2.2);
var lj = ja("face", "Face do arejador", "Preto"); T(lj.m, [[0.015, 0, 1], [0.015, 0.012]], 16, { c: [0, 0.146, 0.176], eixo: B([0, -0.86, 0.52]) }); kj.push(lj);
}
function Ef(jj, kj, lj, mj, nj) {
Ob(jj, [kj - nj * 0.018, lj, mj], [kj, lj, mj], 0.0165, 14);
Ob(jj, [kj - nj * 0.007, lj, mj], [kj - nj * 0.007, lj + 0.070, mj], 0.0062, 10);
Ob(jj, [kj - nj * 0.007, lj + 0.069, mj], [kj - nj * 0.007, lj + 0.075, mj], 0.0072, 10);
}
function Ff(jj, kj) {
var lj = 0.052;
if (kj) {
[-1, 1].forEach(function (mj) {
T(jj, [[0.026, 0, 1], [0.026, 0.013, 1], [0.020, 0.0135], [0.016, 0.030, 1], [0.0155, 0.052]], 20, { c: [mj * 0.1, 0, 0] });
Ef(jj, mj * 0.161, lj, 0, mj);
});
Ob(jj, [-0.145, lj, 0], [0.145, lj, 0], 0.0155, 16);
} else {
T(jj, [[0.0275, 0, 1], [0.0275, 0.030, 1], [0.020, 0.032], [0.0165, 0.052]], 22, { c: [0, 0, 0] });
Ob(jj, [-0.018, lj, 0], [0.060, lj, 0], 0.0155, 16);
Ef(jj, 0.0715, lj, 0, 1);
}
cf(jj, 0, 0, lj, 0.347, 0.207, 0.0115, 0.216);
}
function Gf(jj, kj) {
var lj = kj ? 0.052 : 0.040;
if (kj) {
[-1, 1].forEach(function (mj) {
Te(jj, mj * 0.1, 0.026);
Ob(jj, [mj * 0.1, 0, 0.026], [mj * 0.1, 0, lj], 0.0150, 14);
Ef(jj, mj * 0.1605, 0, lj, mj);
});
Ob(jj, [-0.145, 0, lj], [0.145, 0, lj], 0.0155, 16);
} else {
Te(jj, 0, 0.030);
Ob(jj, [0, 0, 0.008], [0, 0, lj], 0.0165, 14);
Ob(jj, [-0.018, 0, lj], [0.058, 0, lj], 0.0155, 16);
Ef(jj, 0.069, 0, lj, 1);
}
cf(jj, 0, lj, 0, 0.294, 0.207, 0.0115, 0.164);
}
function Hf(jj, kj, lj) {
if (jj === 196) Af(kj); else if (jj <= 198) Bf(kj, jj === 198, lj); else if (jj === 199) Cf(kj);
else if (jj === 200) Df(kj, lj); else if (jj <= 202) Ff(kj, jj === 201); else Gf(kj, jj === 203);
}
function If(jj, kj, lj) {
var mj = B(lj);
T(jj, [[0.0115, 0, 1], [0.009, 0.012, 1], [0.0062, 0.014], [0.0062, 0.040, 1], [0.0095, 0.041, 1], [0.0095, 0.047]], 12, { c: kj, eixo: mj });
Rb(jj, w(kj, x(mj, 0.051)), mj, 0.0285, { N: 16 }, -Math.PI / 6);
}
function Jf(jj) {
T(jj, [[0.02365, 0, 1], [0.02365, 0.008, 1], [0.017, 0.030], [0.013, 0.052, 1], [0.009, 0.056]], 24, { c: [0, 0, 0] });
Sb(jj, [[0, 0.042, 0.004], [0, 0.048, 0.035], [0, 0.050, 0.070], [0, 0.050, 0.105], [0, 0.049, 0.122]],
[[0.011, 0.013], [0.0135, 0.010], [0.0135, 0.0078], [0.014, 0.0066], [0.011, 0.005]], 12, 3);
T(jj, [[0.009, 0, 1], [0.009, 0.007, 1], [0.006, 0.008]], 12, { c: [0, 0.0505, 0.115], eixo: B([0, -1, 0.14]) });
If(jj, [0, 0.026, 0], [0, 1, 0]);
}
function Kf(jj) {
T(jj, [[0.025, 0, 1], [0.025, 0.012, 1], [0.018, 0.035], [0.014, 0.055, 1], [0.0105, 0.058]], 24, { c: [0, 0, 0] });
cf(jj, 0, 0, 0.055, 0.2097, 0.1406, 0.0100, 0.131);
_e(jj, [0.004, 0.034, 0], [0.707, 0.707, 0]);
}
function Lf(jj) {
[-1, 1].forEach(function (kj) { Ze(jj, kj * 0.1015, 0); _e(jj, [kj * 0.1015, 0.016, 0], [0, 1, 0]); });
T(jj, [[0.025, 0, 1], [0.025, 0.012, 1], [0.014, 0.034, 1], [0.0105, 0.037]], 24, { c: [0, 0, 0] });
cf(jj, 0, 0, 0.034, 0.2101, 0.141, 0.0100, 0.128);
}
function Mf(jj) {
[-0.0862, 0, 0.0862].forEach(function (kj) {
T(jj, [[0.0145, 0, 1], [0.025, 0.006, 1], [0.025, 0.010, 1], [0.011, 0.026]], 24, { c: [kj, 0, 0] });
T(jj, [[0.009, 0, 1], [0.0085, 0.010]], 12, { c: [kj, 0.025, 0] });
Rb(jj, [kj, 0.0435, 0], [0, 1, 0], 0.0285, { N: 16 }, -Math.PI / 6);
});
Ob(jj, [-0.0862, 0.006, 0], [0.0862, 0.006, 0], 0.005, 8);
}
function Nf(jj) {
T(jj, [[0.0265, 0, 1], [0.0265, 0.006, 1], [0.017, 0.016], [0.0125, 0.045, 1], [0.010, 0.050]], 24, { c: [0, 0, 0] });
W(jj, [[0, 0.024, 0.004], [0, 0.046, 0.040], [0, 0.0535, 0.068], [0, 0.0495, 0.086], [0, 0.040, 0.090]], 0.0095, 12, { rc: 0.016, up: [1, 0, 0] });
If(jj, [0, 0.030, 0], [0, 1, 0]);
}
function Of(jj) {
Pb(jj, [0, 0, 0], [0, 0, 1], 0.026, 0.013, 28);
W(jj, [[0, 0, 0.010], [0, 0, 0.128], [0, -0.004, 0.146], [0, -0.022, 0.1505]], 0.0108, 14, { rc: 0.016, up: [1, 0, 0] });
fc(jj, -0.0135, 0.0135, -0.0135, 0.0135, 0.092, 0.120, null, 0.008);
If(jj, [0, 0.006, 0.106], [0, 1, 0]);
}
function Pf(jj, kj, lj) {
Ob(jj, [kj - 0.008, lj, 0], [kj + 0.010, lj, 0], 0.0075, 12);
Ob(jj, [kj + 0.005, lj, 0], [kj + 0.005, lj + 0.034, 0], 0.0030, 8);
}
function Qf(jj, kj, lj, mj) {
var nj = kj - 0.012;
T(jj, [[0.025, 0, 1], [0.025, 0.009, 1], [0.021, 0.010]], 28, { c: [0, 0, 0] });
Rf(jj, [[0.008, 0.0195], [kj * 0.55, 0.0165], [kj, 0.0185]]);
Sb(jj, [[0, nj - 0.006, 0], [0, nj, 0.028], [0, nj + 0.002, 0.060], [0, nj - 0.004, 0.095], [0, nj - 0.009, 0.116]],
[[0.016, 0.017], [0.0165, 0.012], [0.017, 0.0085], [0.0175, 0.0065], [0.0175, 0.005]], 12, 6);
T(jj, [[0.009, 0, 1], [0.009, 0.006, 1], [0.006, 0.007]], 12, { c: [0, nj - 0.012, 0.108], eixo: B([0, -1, 0.36]) });
Ob(jj, [0, kj, 0], [0, kj + 0.010, 0], 0.012, 14);
Rf(jj, [[kj + 0.009, 0.0165], [lj, 0.0185]]);
if (mj) Pf(jj, 0.024, 0.028);
}
function Rf(jj, kj) {
var lj = C(), mj = jj.v.length / 3, nj = jj.f.length, oj;
L(lj, kj.map(function (pj) { return O(pj[0], 0, 0, pj[1], pj[1], 0.005, 2); }));
for (oj = 0; oj < lj.v.length; oj++) jj.v.push(lj.v[oj]);
for (oj = 0; oj < lj.f.length; oj++) jj.f.push(lj.f[oj] + mj);
J(jj, nj);
}
function Sf(jj, kj, lj) {
var mj = kj;
T(jj, [[0.0275, 0, 1], [0.0275, 0.012, 1], [0.019, 0.013]], 28, { c: [0, 0, 0] });
if (kj) { Ob(jj, [0, 0.010, 0], [0, kj + 0.012, 0], 0.0178, 24); T(jj, [[0.019, 0, 1], [0.019, 0.010, 1], [0.0178, 0.011]], 24, { c: [0, kj - 0.002, 0] }); }
Ob(jj, [0, mj + 0.012, 0], [0, mj + 0.122, 0], 0.0175, 24);
Ob(jj, [0, mj + 0.082, 0.010], [0, mj + 0.103, 0.104], 0.0115, 16);
T(jj, [[0.0125, 0, 1], [0.0125, 0.014, 1], [0.008, 0.015]], 14, { c: [0, mj + 0.101, 0.098], eixo: B([0, -1, 0.18]) });
Ob(jj, [0, mj + 0.122, 0], [0, mj + 0.130, 0], 0.012, 16);
T(jj, [[0.017, 0, 1], [0.0175, 0.030, 1], [0.0175, 0.033, 1], [0, 0.0355]], 24, { c: [0, mj + 0.129, 0] });
if (lj) Pf(jj, 0.0205, mj + 0.030);
}
function Tf(jj, kj, lj) {
T(jj, [[0.0265, 0, 1], [0.0265, 0.004, 1], [0.0205, 0.028], [0.016, 0.052], [0.0175, 0.066 + kj, 1], [0.012, 0.070 + kj]], 28, { c: [0, 0, 0] });
W(jj, [[0, 0.030 + kj, 0.002], [0, 0.060 + kj, 0.040], [0, 0.080 + kj, 0.080], [0, 0.080 + kj, 0.112], [0, 0.060 + kj, 0.122]], 0.0112, 14, { rc: 0.018, up: [1, 0, 0] });
T(jj, [[0.0122, 0, 1], [0.0122, 0.008, 1], [0.008, 0.009]], 14, { c: [0, 0.064 + kj, 0.1205], eixo: B([0, -1, 0.14]) });
Ob(jj, [0, 0.068 + kj, 0], [0, 0.078 + kj, 0], 0.0125, 14);
T(jj, [[0.0165, 0, 1], [0.0158, 0.010], [0.0215, 0.028, 1], [0.0205, 0.033, 1], [0, 0.035]], 6 * 3, { c: [0, 0.077 + kj, 0] });
if (lj) Pf(jj, 0.022, 0.018);
}
function Uf(jj, kj) {
if (jj === 205) Jf(kj); else if (jj === 206) Kf(kj); else if (jj === 207) Lf(kj); else if (jj === 208) Mf(kj);
else if (jj === 209) Nf(kj); else if (jj === 210) yc(kj, If); else if (jj === 211) zc(kj, If); else if (jj === 212) Of(kj);
else if (jj === 213) Qf(kj, 0.096, 0.142, false); else if (jj === 214) Qf(kj, 0.108, 0.157, true); else if (jj === 215) Qf(kj, 0.250, 0.296, false);
else if (jj <= 217) Sf(kj, 0, jj === 217); else if (jj <= 219) Sf(kj, 0.158, jj === 219);
else Tf(kj, jj === 221 ? 0.030 : 0, jj === 221);
}
function Vf(jj, kj) {
var lj = ja("sensor", "Janela do sensor", "Preto");
kj.forEach(function (mj) { T(lj.m, [[0.0055, 0, 1], [0.0055, 0.0025]], 12, { c: mj, eixo: [0, 0, 1] }); });
jj.push(lj);
}
function Wf(jj, kj, lj) { var mj = ja("anel", "Anel luminoso", "Preto"); T(mj.m, [[0.0245, 0, 1], [0.0245, 0.004]], 28, { c: [kj, lj, 0] }); jj.push(mj); }
function Xf(jj, kj) {
T(jj, [[0.025, 0, 1], [0.025, 0.004, 1], [0.0235, 0.006]], 28, { c: [0, 0, 0] });
T(jj, [[0.025, 0, 1], [0.025, 0.006, 1], [0.018, 0.0065]], 28, { c: [0, 0.008, 0] });
Wf(kj, 0, 0.004);
Sb(jj, [[0, 0.012, 0], [0, 0.122, 0], [0, 0.141, 0.006], [0, 0.1475, 0.022], [0, 0.1465, 0.070], [0, 0.1470, 0.134]],
[[0.0175, 0.0145], [0.0175, 0.0135], [0.0175, 0.0110], [0.0175, 0.0080], [0.0175, 0.0062], [0.0175, 0.0042]], 14, 6);
}
function Yf(jj, kj) {
T(jj, [[0.025, 0, 1], [0.025, 0.004]], 28, { c: [0, 0, 0] });
Wf(kj, 0, 0.004);
T(jj, [[0.025, 0, 1], [0.024, 0.008, 1], [0.012, 0.012]], 28, { c: [0, 0.008, 0] });
cf(jj, 0, 0, 0.016, 0.218, 0.142, 0.01025, 0.133);
}
function Zf(jj, kj) {
T(jj, [[0.0295, 0, 1], [0.0295, 0.098, 1], [0.027, 0.0995, 1], [0.029, 0.101, 1], [0.029, 0.132, 1], [0.012, 0.136]], 28, { c: [0, 0, 0] });
Ld(jj, [[0, 0.142, -0.026], [0, 0.147, 0.010], [0, 0.150, 0.070], [0, 0.149, 0.128]], [[0.022, 0.011], [0.029, 0.0130], [0.022, 0.0100], [0.015, 0.0055]], 3);
Vf(kj, [[0, 0.046, 0.028], [0, 0.064, 0.028]]);
}
function _f(jj, kj) {
Sb(jj, [[0, 0.002, 0], [0, 0.062, 0], [0, 0.098, 0.008], [0, 0.120, 0.035], [0, 0.129, 0.074], [0, 0.126, 0.134]],
[[0.028, 0.019], [0.026, 0.019], [0.0245, 0.018], [0.022, 0.0130], [0.020, 0.0100], [0.016, 0.0065]], 16, 2.6);
T(jj, [[0.009, 0, 1], [0.009, 0.006, 1], [0.006, 0.007]], 12, { c: [0, 0.121, 0.128], eixo: B([0, -1, 0.17]) });
Vf(kj, [[0, 0.038, 0.0180], [0, 0.056, 0.0180]]);
}
function $f(jj, kj, lj, mj, nj, oj, pj) {
T(jj, [[0.0325, 0, 1], [0.0325, 0.009, 1], [mj, 0.0105, 1], [mj, lj, 1], [0.012, lj + 0.002]], 28, { c: [0, 0, 0] });
cf(jj, 0, 0, lj, nj, oj, 0.01025, pj);
Vf(kj, [[0, 0.034, mj - 0.001], [0, 0.052, mj - 0.001]]);
}
function ag(jj, kj, lj) {
var mj = jj;
if (lj) { var nj = ja("caixa", "Caixa do sensor", "Branco"); mj = nj.m; kj.push(nj); }
fc(mj, -0.046, 0.046, 0.012, 0.152, 0, 0.070, null, 0.018);
Vf(kj, [[0, 0.094, 0.069]]);
Ob(jj, [0, 0.014, 0.034], [0, -0.002, 0.036], 0.0110, 14);
W(jj, [[0, 0.000, 0.034], [0, 0.000, 0.070], [0, 0.016, 0.212]], 0.0090, 12, { rc: 0.020, up: [1, 0, 0] });
T(jj, [[0.0105, 0, 1], [0.0105, 0.012]], 14, { c: [0, 0.018, 0.2095], eixo: [0, -1, 0] });
}
function bg(jj, kj) {
var lj = ja("placa", "Placa de inox", "Inox");
fc(lj.m, -0.0735, 0.0735, 0.091, 0.255, 0, 0.0141, null, 0.008); kj.push(lj);
Vf(kj, [[0, 0.188, 0.0135], [0, 0.206, 0.0135]]);
[-1, 1].forEach(function (mj) { [0.104, 0.242].forEach(function (nj) { T(jj, [[0.005, 0, 1], [0.005, 0.0022]], 10, { c: [mj * 0.060, nj, 0.0138], eixo: [0, 0, 1] }); }); });
Pb(jj, [0, 0.087, 0], [0, 0, 1], 0.0275, 0.009, 28);
W(jj, [[0, 0.087, 0.006], [0, 0.087, 0.200], [0, 0.066, 0.2225], [0, 0.004, 0.2226]], 0.01025, 12, { rc: 0.030, up: [1, 0, 0] });
}
function cg(jj) {
T(jj, [[0.030, 0, 1], [0.030, 0.006, 1], [0.028, 0.007]], 28, { c: [0, 0, 0] });
Sb(jj, [[0, 0.006, 0], [0, 0.040, -0.002], [0, 0.066, -0.006], [0, 0.086, -0.012]], [[0.027, 0.028], [0.022, 0.024], [0.019, 0.021], [0.0172, 0.0180]], 16, 2.4);
T(jj, [[0.0172, 0, 1], [0.0172, 0.006, 1], [0.0145, 0.0065, 1], [0.0145, 0.010, 1], [0.0172, 0.0105, 1], [0.0172, 0.020], [0.010, 0.022]], 20, { c: [0, 0.086, -0.012], eixo: B([0, 0.866, -0.5]) });
Sb(jj, [[0, 0.052, 0.006], [0, 0.066, 0.052], [0, 0.072, 0.095], [0, 0.063, 0.121]], [[0.016, 0.014], [0.014, 0.011], [0.0135, 0.0095], [0.012, 0.007]], 14, 2.4);
T(jj, [[0.0085, 0, 1], [0.0085, 0.006]], 12, { c: [0, 0.060, 0.110], eixo: B([0, -0.94, 0.34]) });
Pf(jj, 0.029, 0.018);
}
function dg(jj, kj) {
T(jj, [[0.035, 0, 1], [0.035, 0.004, 1], [0.0225, 0.012], [0.019, 0.022]], 32, { c: [0, 0, 0], eixo: [0, 0, 1] });
T(jj, [[0.0205, 0, 1], [0.0205, 0.040, 1], [0.017, 0.048], [0.006, 0.050]], 24, { c: [0, 0, 0.020], eixo: [0, 0, 1] });
Ob(jj, [0, 0, 0.002], [0, 0, -0.029], 0.016, 16);
Ob(jj, [-0.035, 0, -0.015], [0.035, 0, -0.015], 0.0135, 14);
var lj = ja("quente", "Marca da água quente", "Vermelho"), mj = ja("fria", "Marca da água fria", "Azul");
T(lj.m, [[0.0028, 0, 1], [0.0028, 0.0015]], 10, { c: [-0.007, 0.006, 0.069], eixo: [0, 0, 1] });
T(mj.m, [[0.0028, 0, 1], [0.0028, 0.0015]], 10, { c: [0.007, 0.006, 0.069], eixo: [0, 0, 1] });
kj.push(lj); kj.push(mj);
var nj = ja("entradas", "Entradas embutidas", d, true);
[-1, 1].forEach(function (oj) { Ob(nj.m, [oj * 0.030, 0, -0.015], [oj * 0.042, 0, -0.015], 0.012, 10); });
kj.push(nj);
}
function eg(jj) {
[-0.026, 0.026].forEach(function (kj) { T(jj, [[0.0225, 0, 1], [0.0225, 0.006, 1], [0.012, 0.008]], 24, { c: [kj, 0, 0] }); });
Ob(jj, [-0.026, 0.006, 0], [-0.026, 0.040, 0], 0.012, 16);
Ob(jj, [-0.026, 0.028, 0], [0.026, 0.028, 0], 0.011, 14);
T(jj, [[0.016, 0, 1], [0.016, 0.046, 1], [0.0135, 0.047, 1], [0.0135, 0.052, 1], [0.0165, 0.053, 1], [0.0165, 0.067], [0.009, 0.069]], 20, { c: [0.026, 0.006, 0] });
cf(jj, -0.026, 0, 0.038, 0.261, 0.147, 0.0095, 0.185);
}
function fg(jj, kj, lj) {
T(jj, [[0.0172, 0, 1], [0.0172, 0.004, 1], [0.0145, 0.0045, 1], [0.0145, 0.009, 1], [0.0172, 0.0095, 1], [0.0172, 0.019], [0.010, 0.021]], 20, { c: kj, eixo: B(lj || [0, 1, 0]) });
}
function gg(jj, kj, lj, mj, nj) {
T(jj, [[0.022, 0, 1], [0.022, 0.004, 1], [0.0172, 0.006, 1], [0.0172, kj - 0.021, 1], [0.012, kj - 0.020]], 28, { c: [0, 0, 0] });
fg(jj, [0, kj - 0.021, 0]);
Sb(jj, [[0, mj, 0.006], [0, nj - 0.006, lj * 0.55], [0, nj - 0.003, lj - 0.022], [0, nj - 0.010, lj - 0.006]], [[0.0135, 0.012], [0.0125, 0.0095], [0.0135, 0.0095], [0.011, 0.0065]], 14, 2.4);
T(jj, [[0.0085, 0, 1], [0.0085, 0.006]], 12, { c: [0, nj - 0.013, lj - 0.011], eixo: B([0, -0.9, 0.43]) });
}
function hg(jj) {
var kj = [0, 0.866, 0.5];
T(jj, [[0.022, 0, 1], [0.022, 0.004, 1], [0.0185, 0.006]], 28, { c: [0, 0, 0] });
Ob(jj, [0, 0.002, 0], [0, 0.082, 0.046], 0.0172, 24);
fg(jj, [0, 0.080, 0.045], kj);
Sb(jj, [[0, 0.046, 0.030], [0, 0.066, 0.066], [0, 0.070, 0.100], [0, 0.062, 0.118]], [[0.0135, 0.012], [0.0125, 0.0100], [0.0135, 0.0095], [0.011, 0.0065]], 14, 2.4);
T(jj, [[0.0085, 0, 1], [0.0085, 0.006]], 12, { c: [0, 0.058, 0.110], eixo: B([0, -0.94, 0.34]) });
}
function ig(jj) {
T(jj, [[0.025, 0, 1], [0.025, 0.003, 1], [0.019, 0.010]], 28, { c: [0, 0, 0], eixo: [0, 0, 1] });
Ob(jj, [0, 0, 0.008], [0, 0, 0.129], 0.01725, 24);
fg(jj, [0, 0, 0.128], [0, 0, 1]);
Sb(jj, [[0, -0.008, 0.092], [0, -0.022, 0.108], [0, -0.035, 0.115]], [[0.0135, 0.0135], [0.013, 0.012], [0.0125, 0.0105]], 14, 2.2);
}
function jg(jj) {
var kj = B([0, 0.80, 0.60]), lj = [0, 0.166, 0.076];
T(jj, [[0.030, 0, 1], [0.030, 0.010, 1], [0.028, 0.012], [0.0127, 0.0125]], 28, { c: [0, 0, 0] });
W(jj, [[0, 0.008, 0], [0, 0.066, 0], [lj[0], lj[1], lj[2]]], 0.0127, 14, { rc: 0.040, up: [1, 0, 0] });
T(jj, [[0.0127, 0, 1], [0.021, 0.008, 1], [0.021, 0.046, 1], [0.018, 0.047, 1], [0.018, 0.051, 1], [0.021, 0.052, 1], [0.021, 0.066], [0.012, 0.068]], 24, { c: [lj[0], lj[1] - kj[1] * 0.010, lj[2] - kj[2] * 0.010], eixo: kj });
T(jj, [[0.0105, 0, 1], [0.0105, 0.012]], 12, { c: [0, 0.166, 0.100], eixo: B([0, -0.80, 0.60]) });
}
function kg(jj, kj) {
Pb(jj, [0, 0.0872, 0], [0, 0, 1], 0.035, 0.010, 36);
T(jj, [[0.021, 0, 1], [0.021, 0.010, 1], [0.015, 0.011, 1], [0.015, 0.020], [0.008, 0.022]], 28, { c: [0, 0.0872, 0.008], eixo: [0, 0, 1] });
Pb(jj, [0, 0.0117, 0], [0, 0, 1], 0.0160, 0.006, 24);
Ob(jj, [0, 0.0117, 0.004], [0, 0.0117, kj - 0.012], 0.0117, 20);
T(jj, [[0.0117, 0, 1], [0.0117, 0.006, 1], [0.0085, 0.012], [0.002, 0.013]], 20, { c: [0, 0.0117, kj - 0.013], eixo: [0, 0, 1] });
T(jj, [[0.0085, 0, 1], [0.0085, 0.004]], 12, { c: [0, 0.003, kj - 0.014], eixo: B([0, -0.94, 0.34]) });
}
function lg(jj) {
T(jj, [[0.0225, 0, 1], [0.0225, 0.004, 1], [0.019, 0.006, 1], [0.019, 0.090, 1], [0.014, 0.092, 1], [0.012, 0.104], [0.006, 0.106]], 28, { c: [0, 0, 0] });
W(jj, [[0, 0.104, 0], [0, 0.146, 0.004], [0, 0.146, 0.106]], 0.0050, 10, { rc: 0.012, up: [1, 0, 0] });
Ob(jj, [-0.022, 0.146, 0.106], [0.022, 0.146, 0.106], 0.0055, 10);
Sb(jj, [[0, 0.052, 0.008], [0, 0.066, 0.050], [0, 0.072, 0.086], [0, 0.064, 0.101]], [[0.0135, 0.012], [0.0125, 0.0095], [0.0135, 0.0095], [0.011, 0.0065]], 14, 2.4);
T(jj, [[0.0085, 0, 1], [0.0085, 0.006]], 12, { c: [0, 0.062, 0.095], eixo: B([0, -0.9, 0.43]) });
}
function mg(jj, kj, lj) {
if (jj === 222) Xf(kj, lj); else if (jj === 223) Yf(kj, lj); else if (jj === 224) Zf(kj, lj); else if (jj === 225) _f(kj, lj);
else if (jj === 226) $f(kj, lj, 0.085, 0.024, 0.220, 0.1419, 0.1344); else if (jj === 227) $f(kj, lj, 0.075, 0.0254, 0.360, 0.201, 0.257);
else if (jj <= 229) ag(kj, lj, jj === 229); else if (jj === 230) bg(kj, lj); else if (jj === 231) cg(kj); else if (jj === 232) dg(kj, lj);
else if (jj === 233) eg(kj); else if (jj === 234) gg(kj, 0.093, 0.107, 0.046, 0.0805); else if (jj === 235) gg(kj, 0.075, 0.093, 0.032, 0.054);
else if (jj === 236) hg(kj); else if (jj === 237) ig(kj); else if (jj === 238) jg(kj); else if (jj <= 240) kg(kj, jj === 239 ? 0.085 : 0.135);
else lg(kj);
}
function ng(jj, kj, lj) {
var mj = B(lj);
T(jj, [[0.0112, 0, 1], [0.0098, 0.012, 1], [0.0076, 0.014, 1], [0.0076, 0.023]], 10, { c: kj, eixo: mj });
T(jj, [[0.0130, 0.022, 1], [0.0158, 0.026, 1], [0.0170, 0.052, 1], [0.0140, 0.0565, 1], [0.006, 0.057]], 8, { c: kj, eixo: mj });
T(jj, [[0.0075, 0.0562, 1], [0.0075, 0.059, 1], [0.0045, 0.0595]], 10, { c: kj, eixo: mj });
}
function og(jj) {
Pb(jj, [0, 0, 0], [0, 0, 1], 0.026, 0.012, 24);
Ob(jj, [0, 0, 0.010], [0, 0, 0.070], 0.0112, 14);
fc(jj, -0.0135, 0.0135, -0.0135, 0.0135, 0.050, 0.077, null, 0.008);
ng(jj, [0, 0.006, 0.063], [0, 1, 0]);
Sb(jj, [[0, 0, 0.071], [0, -0.005, 0.081], [0, -0.016, 0.0865], [0, -0.029, 0.087]], [[0.0125, 0.0125], [0.0115, 0.0115], [0.0108, 0.0108], [0.0108, 0.0108]], 12);
tc(jj, [0, -0.028, 0.087], [0, -1, 0.364]);
}
function pg(jj) {
Pb(jj, [0, 0, 0], [0, 0, 1], 0.0263, 0.012, 24);
Ob(jj, [0, 0, 0.010], [0, 0, 0.110], 0.0108, 14);
Sb(jj, [[0, 0, 0.108], [0, 0, 0.132], [0, -0.001, 0.150], [0, -0.006, 0.164], [0, -0.015, 0.1725], [0, -0.025, 0.173]],
[[0.0128, 0.0128], [0.0132, 0.0132], [0.012, 0.012], [0.0105, 0.0105], [0.0088, 0.0088], [0.008, 0.008]], 14);
ng(jj, [0, 0.008, 0.1216], [0, 1, 0]);
}
function qg(jj, kj, lj) {
var mj = B(lj), nj = S(mj), oj = [kj[0] + mj[0] * 0.041, kj[1] + mj[1] * 0.041, kj[2] + mj[2] * 0.041];
T(jj, [[0.0115, 0, 1], [0.0062, 0.018], [0.0062, 0.033, 1], [0.009, 0.0335], [0.009, 0.0465, 1], [0.004, 0.049]], 8, { c: kj, eixo: mj });
[nj[0], [-nj[0][0], -nj[0][1], -nj[0][2]], nj[1], [-nj[1][0], -nj[1][1], -nj[1][2]]].forEach(function (pj) {
T(jj, [[0.0036, 0.004], [0.0064, 0.027, 1], [0.0035, 0.0295]], 5, { c: oj, eixo: pj });
});
}
function rg(jj, kj, lj) {
var mj = lj ? 0 : 0.0715, nj = lj ? 0.060 : 0, oj = lj ? 0.118 : 0.058;
if (lj) {
Pb(jj, [0, 0, 0], [0, 0, 1], 0.0263, 0.012, 14);
Ob(jj, [0, 0, 0.010], [0, 0, oj], 0.0112, 12);
} else {
T(jj, [[0.022, 0, 1], [0.022, 0.006, 1], [0.014, 0.018], [0.0112, 0.034], [0.0135, 0.064, 1], [0.0135, 0.070]], 12, { c: [0, 0, 0] });
Ob(jj, [0, mj, 0], [0, mj, oj], 0.0112, 12);
}
Ob(jj, [0, mj, nj - 0.014], [0, mj, nj + 0.014], 0.0142, 8);
T(jj, [[0.0092, 0, 1], [0.0092, 0.018, 1], [0.0062, 0.020, 1], [0.0062, 0.034, 1], [0.004, 0.038]], 8, { c: [0, mj + 0.012, nj] });
kj(jj, [0.008, mj, nj], [1, 0, 0]);
Ob(jj, [0, mj, oj - 0.013], [0, mj, oj + 0.013], 0.0138, 8);
kj(jj, [0.006, mj, oj + 0.004], [0.707, 0, 0.707]);
if (lj) Ec(jj, 0.014, oj, 0.209, 0.285, 0.155);
else Ec(jj, mj + 0.012, oj, 0.282, 0.225, 0.228);
}
function sg(jj, kj, lj, mj, nj) {
T(jj, [[mj, 0, 1], [mj, 0.006, 1], [mj * 0.92, lj * 0.45], [mj * 0.86, lj - 0.030, 1], [mj * 0.90, lj - 0.028], [mj * 0.90, lj - 0.012, 1], [mj * 0.62, lj], [0.004, lj + 0.002]], 18, { c: [0, 0, 0] });
if (nj) [["Vermelho", -0.005], ["Azul", 0.005]].forEach(function (oj) {
var pj = ja("ind" + oj[0], "Indicador " + oj[0].toLowerCase(), oj[0], false);
T(pj.m, [[0.0036, 0, 1], [0.0036, 0.0025, 1], [0.002, 0.003]], 8, { c: [oj[1], lj - 0.020, mj * 0.86], eixo: [0, 0, 1] });
kj.push(pj);
});
}
function tg(jj, kj, lj, mj) {
Sb(jj, [[0, kj - 0.008, -0.006], [0, kj + 0.002, 0.006], [0, lj - 0.004, mj * 0.55], [0, lj - 0.005, mj]],
[[0.017, 0.010], [0.0182, 0.0075], [0.012, 0.0045], [0.012, 0.0042]], 12, 2.6);
}
function ug(jj, kj) {
sg(jj, kj, 0.082, 0.0198, true);
tg(jj, 0.088, 0.103, 0.080);
Sb(jj, [[0, 0.036, 0.008], [0, 0.048, 0.040], [0, 0.056, 0.070], [0, 0.056, 0.092], [0, 0.052, 0.105]],
[[0.019, 0.019], [0.0182, 0.0145], [0.0165, 0.0115], [0.0145, 0.010], [0.010, 0.0075]], 14, 2.6);
T(jj, [[0.0098, 0, 1], [0.0098, 0.009, 1], [0.007, 0.010]], 14, { c: [0, 0.050, 0.098], eixo: B([0, -1, 0.33]) });
}
function vg(jj, kj) {
sg(jj, kj, 0.112, 0.0198, true);
tg(jj, 0.119, 0.136, 0.072);
T(jj, [[0.0055, 0, 1], [0.0055, 0.006, 1], [0.003, 0.008]], 10, { c: [0, 0.018, 0.018], eixo: [0, 0, 1] });
}
function wg(jj, kj) {
sg(jj, kj, 0.104, 0.0198, false);
tg(jj, 0.110, 0.126, 0.095);
Sb(jj, [[0, 0.022, 0.012], [0, 0.048, 0.060], [0, 0.086, 0.125], [0, 0.114, 0.170], [0, 0.126, 0.200], [0, 0.124, 0.232]],
[[0.013, 0.013], [0.0115, 0.0115], [0.0108, 0.0108], [0.0112, 0.0112], [0.0125, 0.0115], [0.0105, 0.0085]], 14);
T(jj, [[0.0122, 0, 1], [0.0122, 0.010, 1], [0.0105, 0.011, 1], [0.0122, 0.013, 1], [0.0122, 0.022, 1], [0.008, 0.023]], 14, { c: [0, 0.118, 0.226], eixo: B([0, -1, 0.19]) });
}
function xg(jj, kj) {
var lj = ja("regulagem", "Regulagem", "Azul", false);
kj[0].material = f; kj[0].nome = "Torneira de boia";
Ob(jj, [0, 0, 0], [0, 0, 0.020], 0.0105, 12);
T(jj, [[0.019, 0, 1], [0.019, 0.016, 1], [0.012, 0.018]], 16, { c: [0, 0, 0.022], eixo: [0, 0, 1] });
Ob(jj, [0, 0, 0.036], [0, 0, 0.125], 0.012, 12);
T(jj, [[0.020, -0.040, 1], [0.020, -0.012, 1], [0.014, -0.008], [0.014, 0.018, 1], [0.010, 0.022]], 16, { c: [0, 0, 0.106] });
fc(jj, -0.011, 0.011, 0.012, 0.033, 0.094, 0.152, null, 0.006);
T(lj.m, [[0.019, 0, 1], [0.019, 0.0145, 1], [0.012, 0.0155]], 16, { c: [0, 0.004, 0.151], eixo: [0, 0, 1] });
Ob(jj, [0, -0.012, 0.106], [0, -0.062, 0.106], 0.022, 16);
T(jj, [[0.026, 0, 1], [0.036, 0.004, 1], [0.036, 0.086, 1], [0.026, 0.090]], 24, { c: [0.003, -0.152, 0.106] });
Ob(jj, [0, -0.146, 0.106], [0, -0.215, 0.106], 0.0185, 14);
L(jj, [[-0.213, 0], [-0.235, 0], [-0.250, 0.014]].map(function (mj) {
var nj = [], oj, pj, qj;
for (oj = 0; oj < 14; oj++) { pj = b * oj / 14; qj = 0.0165 * Math.sin(pj); nj.push([0.0165 * Math.cos(pj), mj[1] ? mj[0] + (qj + 0.0165) * 0.5 : mj[0], 0.106 + qj]); }
return nj;
}));
kj.push(lj);
}
function yg(jj, kj, lj) {
var mj = ja("base", "Base de latão", l, false), nj = ja("trava", "Trava de segurança", "Vermelho", false), oj = mj.m;
var pj = ja("anel", "Anel do volante", "Preto", false);
Ob(oj, [-0.066, 0, 0.022], [0.066, 0, 0.022], 0.019, 14);
Ob(oj, [0, -0.040, 0.022], [0, 0.040, 0.022], 0.020, 14);
Ob(oj, [0, 0, 0.022], [0, 0, 0.064], 0.026, 16);
T(jj, [[0.080, 0, 1], [0.080, 0.006, 1], [0.074, 0.012, 1], [0.034, 0.014]], 36, { c: [0, 0, 0.062], eixo: [0, 0, 1] });
[-1, 1].forEach(function (qj) { T(jj, [[0.0055, 0, 1], [0.0055, 0.003, 1], [0.002, 0.004]], 10, { c: [qj * 0.056, 0, 0.075], eixo: [0, 0, 1] }); });
T(jj, [[0.030, 0, 1], [0.030, 0.008, 1], [0.026, 0.010], [0.026, 0.052, 1], [0.022, 0.058, 1], [0.008, 0.0585]], 24, { c: [0, 0, 0.0755], eixo: [0, 0, 1] });
fc(nj.m, -0.006, 0.006, 0.022, 0.033, 0.090, 0.112, null, 0.003);
T(pj.m, [[0.0315, 0, 1], [0.0315, 0.009, 1], [0.0262, 0.0095]], 24, { c: [0, 0, 0.076], eixo: [0, 0, 1] });
if (lj) {
Ob(oj, [0, 0.038, 0.022], [0, 0.135, 0.022], 0.014, 14);
T(oj, [[0.019, 0, 1], [0.019, 0.012, 1], [0.016, 0.014], [0.016, 0.052, 1], [0.011, 0.054, 1], [0.0132, 0.056, 1], [0.0132, 0.072]], 6, { c: [0, 0.134, 0.022] });
Ob(oj, [0, 0.162, 0.022], [0, 0.162, 0.066], 0.017, 12);
T(oj, [[0.022, 0, 1], [0.022, 0.012, 1], [0.012, 0.013], [0.012, 0.030, 1], [0.007, 0.032], [0.007, 0.046]], 12, { c: [0, 0.162, 0.064], eixo: [0, 0, 1] });
}
kj.push(mj, nj, pj);
}
function zg(jj, kj, lj) {
T(jj, [[0.019, 0, 1], [0.019, 0.030, 1], [0.0155, 0.031], [0.0155, 0.045, 1], [0.010, 0.046], [0.010, lj - 0.030, 1], [0.0062, lj - 0.029], [0.0062, lj - 0.015]], 8, { c: [kj, 0, 0.014], eixo: [0, 0, 1] });
}
function Ag(jj, kj, lj, mj, nj, oj, pj) {
var qj = jj, rj = lj / 2;
kj[0].material = l; kj[0].nome = "Base de latão";
var sj = pj / 2;
Ob(qj, [-rj + 0.012, 0, 0.017], [rj - 0.012, 0, 0.017], sj * 0.72, 12);
[-1, 1].forEach(function (tj) {
fc(qj, tj * rj - 0.018, tj * rj + 0.018, -sj, sj, 0, 0.036, null, 0.006);
Ob(qj, [tj * rj, 0, 0.018], [tj * mj / 2, 0, 0.018], sj, 6);
Ob(qj, [tj * 0.045, 0, 0.017], [tj * 0.056, 0, 0.017], sj * 0.95, 12);
zg(qj, tj * rj, nj);
});
fc(qj, -0.016, 0.016, -sj, sj, 0.002, 0.033, null, 0.006);
Ob(qj, [0, 0, 0.020], [0, 0, oj], sj * 0.82, 14);
}
function Bg(jj, kj, lj, mj, nj) {
var oj = ja("aneis", "Anéis", "Vermelho", false), pj = ja("castelos", "Castelos", l, false), qj = jj;
kj[0].material = "Polietileno verde"; kj[0].nome = "Base PPR";
Ob(qj, [-0.076, 0, 0.022], [0.076, 0, 0.022], mj + 0.003, 12);
[-1, 1].forEach(function (rj) {
Ob(qj, [rj * 0.095, 0, 0.004], [rj * 0.095, 0, 0.044], 0.0235, 14);
Ob(qj, [rj * 0.090, 0, 0.022], [rj * 0.133, 0, 0.022], mj + 0.006, 12);
T(oj.m, [[0.0255, 0, 1], [0.0255, 0.010, 1], [0.020, 0.012], [0.017, 0.030, 1], [0.011, 0.031]], 16, { c: [rj * 0.095, 0, 0.042], eixo: [0, 0, 1] });
T(pj.m, [[0.011, 0, 1], [0.011, 0.022, 1], [0.0075, 0.023], [0.0075, 0.043]], 8, { c: [rj * 0.095, 0, 0.0705], eixo: [0, 0, 1] });
});
if (lj) {
Ob(qj, [0, 0, 0.022], [0, nj - 0.045, 0.022], mj, 10);
fc(qj, -0.019, 0.019, nj - 0.064, nj - 0.026, 0.001, 0.043, null, 0.012);
Ob(qj, [0, nj - 0.045, 0.022], [0, nj - 0.045, 0.053], 0.019, 14);
Ob(pj.m, [0, nj - 0.045, 0.050], [0, nj - 0.045, 0.055], 0.0125, 12);
} else {
Ob(qj, [0, 0, 0.022], [0, -0.100, 0.022], mj, 10);
fc(qj, -0.017, 0.017, -0.117, -0.083, 0.004, 0.040, null, 0.012);
Ob(qj, [0, -0.100, 0.022], [0, -0.100, 0.062], 0.0185, 14);
Ob(pj.m, [0, -0.100, 0.060], [0, -0.100, 0.064], 0.0125, 12);
}
kj.push(oj, pj);
}
function Cg(jj, kj, lj) {
if (jj === 242) vc(kj, ng);
else if (jj === 243) wc(kj, ng);
else if (jj === 244) xc(kj, ng);
else if (jj === 245) yc(kj, ng);
else if (jj === 246) og(kj);
else if (jj === 247) pg(kj);
else if (jj === 248) Fc(kj, ng, uc);
else if (jj === 249) Gc(kj, ng);
else if (jj === 250) Hc(kj, ng, uc, 0.042);
else if (jj === 251) Ic(kj, ng);
else if (jj <= 253) rg(kj, ng, jj === 253);
else if (jj <= 255) rg(kj, sc, jj === 255);
else if (jj <= 257) rg(kj, qg, jj === 257);
else if (jj === 258) ug(kj, lj);
else if (jj === 259) vg(kj, lj);
else if (jj === 260) wg(kj, lj);
else if (jj === 261) xg(kj, lj);
else if (jj <= 263) yg(kj, lj, jj === 263);
else if (jj === 264) Ag(kj, lj, 0.194, 0.252, 0.1058, 0.0555, 0.039);
else if (jj === 265) Ag(kj, lj, 0.190, 0.248, 0.1036, 0.0495, 0.025);
else if (jj === 266) Bg(kj, lj, false, 0.010, 0.1424);
else if (jj === 267) Bg(kj, lj, false, 0.0125, 0.1456);
else Bg(kj, lj, true, 0.010, 1.0414);
}
function Dg(jj, kj, lj) {
if (jj === 44) bd(kj, true);
else if (jj === 45) Wc(kj, $c, ad, 0.2077, 0.050, 0.1304);
else if (jj === 46) Zc(kj, $c, ad, 0.012, function (mj) { bd(mj, false); });
else if (jj === 47) Yc(kj, $c, ad, 0.012, 0.1733, 0.064, 0.096);
else if (jj === 48) _c(kj, $c, ad, 0.012);
else if (jj === 49) Wc(kj, cd, dd, 0.2003, 0.048, 0.1212);
else if (jj === 50) Yc(kj, cd, dd, 0.012, 0.1828, 0.064, 0.105);
else if (jj === 51) ed(kj);
else if (jj === 52) _c(kj, cd, dd, 0.012);
else if (jj === 53) hd(kj, 0.040, 0.107, 0.137);
else if (jj === 54) hd(kj, 0.060, 0.1656, 0.308);
else if (jj === 55) id(kj);
else if (jj === 56) jd(kj, 0.201, -0.010, false);
else if (jj === 57) jd(kj, 0.112, -0.030, true);
else if (jj === 58) od(kj);
else if (jj === 59) pd(kj);
else if (jj === 60) qd(kj);
else if (jj === 61) _c(kj, md, function (mj, nj) { nd(mj, nj); }, 0.012);
else if (jj === 62) vd(kj, lj, "");
else if (jj === 63) wd(kj);
else if (jj === 64) yd(kj, lj, "");
else if (jj === 65) zd(kj);
else if (jj === 66) _c(kj, sd, function (mj, nj, oj) { rd(mj, nj, oj); }, 0.062);
else if (jj === 67 || jj === 68) vd(kj, lj, jj === 67 ? "metal preto" : f);
else if (jj === 69 || jj === 70) yd(kj, lj, jj === 69 ? "metal preto" : f);
else if (jj === 71) Gd(kj, "sq", 0.283, 0.153, 0.213);
else if (jj === 72) Hd(kj, "sq", 0.0697, 0.143, 0.170);
else if (jj === 73) Id(kj, "sq", 0.068);
else if (jj === 74) Gd(kj, "edge", 0.263, 0.143, 0.178);
else if (jj === 75) Kd(kj, "edge");
else if (jj === 76) Hd(kj, "edge", 0.0834, 0.143, 0.170);
else if (jj === 77) Id(kj, "edge", 0.0951);
else if (jj === 78) Jd(kj, "edge");
else if (jj === 79) Gd(kj, "cross", 0.282, 0.153, 0.211);
else if (jj === 80) Kd(kj, "cross");
else if (jj === 81) Hd(kj, "cross", 0.088, 0.1532, 0.192);
else if (jj === 82) Id(kj, "cross", 0.0872);
else if (jj === 83) Jd(kj, "cross");
else if (jj === 84) oc(kj);
else if (jj === 85) Md(kj);
else if (jj === 86) Od(kj);
else if (jj === 87) Pd(kj, 0.2793);
else if (jj === 88) Pd(kj, 0.1473);
else if (jj === 89) Rd(kj);
else if (jj === 90) Sd(kj);
else if (jj === 91) Ud(kj);
else if (jj === 92) Td(kj);
else if (jj === 93) Wd(kj, true);
else if (jj === 94) Yd(kj);
else if (jj === 95) ae(kj);
else if (jj === 96) be(kj);
else if (jj === 97) Zd(kj);
else if (jj === 98) fe(kj);
else if (jj === 99) he(kj);
else if (jj === 100) ke(kj);
else if (jj === 101) le(kj);
else if (jj === 102) ie(kj);
else if (jj === 103) re(kj);
else if (jj === 104) oe(kj, 0.232);
else if (jj === 105) oe(kj, 0.081);
else if (jj === 106) pe(kj);
else if (jj === 107) qe(kj);
else if (jj === 108) we(kj);
else if (jj === 109) xe(kj);
else if (jj === 110) ze(kj);
else if (jj === 111) ye(kj);
else if (jj === 112) De(kj);
else if (jj === 113) Ee(kj);
else if (jj === 114) Je(kj);
else if (jj === 115) Ke(kj);
else if (jj === 116) Fe(kj);
else if (jj === 117) Me(kj, lj, true, "");
else if (jj === 118) Me(kj, lj, false, "");
else if (jj === 119) Ne(kj, lj, "");
else if (jj === 120) Re(kj);
else if (jj === 121) Pe(kj);
else if (jj === 122) Qe(kj);
else if (jj === 123) Me(kj, lj, true, f);
else if (jj === 124) Me(kj, lj, true, "metal preto");
else if (jj === 125) Me(kj, lj, false, f);
else if (jj === 126) Me(kj, lj, false, "metal preto");
else if (jj === 127) Ne(kj, lj, f);
else if (jj === 128) Ne(kj, lj, "metal preto");
else if (jj === 129) Se(kj);
else if (jj >= 130 && jj <= 181) qf(jj, kj);
else if (jj >= 182 && jj <= 195) { Fg(lj); zf(jj, kj); }
else if (jj >= 196 && jj <= 204) { if (jj === 199 || jj === 200) Fg(lj); Hf(jj, kj, lj); }
else if (jj >= 205 && jj <= 221) { if (jj === 214 || jj === 217 || jj === 219 || jj === 221) Fg(lj); Uf(jj, kj); }
else if (jj >= 222 && jj <= 241) { if (jj === 231) Fg(lj); mg(jj, kj, lj); }
else if (jj >= 242 && jj <= 268) { if (jj >= 258 && jj <= 260) Fg(lj); Cg(jj, kj, lj); }
else return false;
return true;
}
function Eg(jj, kj, lj) {
if (jj === 27) Tc(kj, true);
else if (jj === 28) Wc(kj, Jc, Kc, 0.206, 0.045, 0.1285);
else if (jj === 29) Zc(kj, Jc, Kc, 0.010, function (mj) { Tc(mj, false); });
else if (jj === 30) Yc(kj, Jc, Kc, 0.010, 0.180, 0.064, 0.103);
else if (jj === 31) _c(kj, Jc, Kc, 0.010);
else if (jj === 32) Xc(kj);
else if (jj === 33) Yc(kj, Lc, Mc, 0.041, 0.1759, 0.070, 0.0996);
else if (jj === 34) _c(kj, Lc, Mc, 0.041);
else if (jj === 35) Vc(kj, true);
else if (jj === 36) Wc(kj, Nc, Oc, 0.2045, 0.045, 0.127);
else if (jj === 37) Zc(kj, Nc, Oc, 0.009, function (mj) { Vc(mj, false); });
else if (jj === 38) Yc(kj, Nc, Oc, 0.009, 0.200, 0.064, 0.107);
else if (jj === 39) _c(kj, Nc, Oc, 0.009);
else if (jj === 40) Uc(kj);
else if (jj === 41) Wc(kj, Pc, Qc, 0.2045, 0.045, 0.127);
else if (jj === 42) Yc(kj, Pc, Qc, 0.013, 0.181, 0.064, 0.103);
else if (jj === 43) _c(kj, Pc, Qc, 0.013);
else return Dg(jj, kj, lj);
return true;
}
function Fg(jj) {
var kj = ja("engates", "Engates flexíveis", d, true);
[-1, 1].forEach(function (lj) { W(kj.m, [[lj * 0.008, 0.004, 0], [lj * 0.010, -0.028, 0], [lj * 0.040, -0.062, 0]], 0.0058, 8, { rc: 0.016, arco: 3 }); });
jj.push(kj);
}
function Gg(jj, kj, lj) {
if (jj === 4 || jj === 5) Fg(lj);
if (jj === 1) jc(kj); else if (jj === 2) kc(kj); else if (jj === 3) nc(kj);
else if (jj === 4) oc(kj); else if (jj === 5) pc(kj, lj); else if (jj === 6) qc(kj);
else if (jj === 7) rc(kj); else if (jj === 8) vc(kj); else if (jj === 9) wc(kj);
else if (jj === 10) xc(kj); else if (jj === 11) yc(kj); else if (jj === 12) zc(kj); else if (jj === 13) Cc(kj); else if (jj === 14) Dc(kj);
else if (jj === 15) wc(kj, Ac, Bc); else if (jj === 16) yc(kj, Ac);
else if (jj === 17) zc(kj, Ac); else if (jj === 18) vc(kj, Ac, Bc, 0.72);
else if (jj === 19) Fc(kj, sc, uc); else if (jj === 20) Gc(kj, sc);
else if (jj === 21) Hc(kj, sc, uc, 0.042); else if (jj === 22) Ic(kj, sc);
else if (jj === 23) Fc(kj, Ac, Bc); else if (jj === 24) Gc(kj, Ac);
else if (jj === 25) Hc(kj, Ac, Bc, 0.039); else if (jj === 26) Ic(kj, Ac); else return Eg(jj, kj, lj);
return true;
}
function Hg(jj, kj) {
var lj = [ja("metais", "Torneira", d)], mj = lj[0].m, nj = Math.round(u(jj.uso, -1));
if (Gg(Math.round(u(jj.des, 0)), mj, lj)) return dc(lj, jj.W, jj.H, jj.P);
if (nj < 0) nj = Math.round(jj.modelo) === 1 ? 1 : 0;
if (nj === 0) Vb(lj, kj);
else if (nj === 1) Xb(mj, kj);
else if (nj === 2) Zb(mj, kj);
else if (nj === 3) ac(mj, kj);
else if (nj === 4) bc(mj, kj);
else if (nj === 5) Wb(mj, kj);
else if (nj === 7) ec(mj, kj);
else cc(mj, kj);
return dc(lj, jj.W, jj.H, jj.P);
}
function Ig(jj, kj, lj) {
Qb(jj, [kj, 0, 0], 0.025, 0.036, lj);
Ob(jj, [kj, 0.034, 0], [kj, 0.044, 0], 0.0064, lj.n);
Rb(jj, [kj, 0.047, 0], [0, 1, 0], 0.030, lj, -Math.PI / 6);
}
function Jg(jj, kj) {
var lj = [ja("metais", "Misturador", d)], mj = lj[0].m, nj = Math.round(u(jj.uso, -1));
if (Gg(Math.round(u(jj.des, 0)), mj, lj)) return dc(lj, jj.W, jj.H, jj.P);
if (nj < 0) nj = Math.round(jj.modelo) === 1 ? 0 : 1;
if (nj === 0) {
[-1, 1].forEach(function (oj) { Ig(mj, oj * 0.105, kj); });
Qb(mj, [0, 0, 0], 0.025, 0.037, kj);
Yb(mj, [0, 0, 0], 0.21, 0.141, kj);
} else if (nj === 1) {
[-1, 1].forEach(function (oj) {
Pb(mj, [oj * 0.1, 0, 0], [0, 0, 1], 0.026, 0.012, kj.R);
Ob(mj, [oj * 0.1, 0, 0.01], [oj * 0.1, 0, 0.040], 0.012, kj.n + 2);
Rb(mj, [oj * 0.1, 0, 0.044], [0, 0, 1], 0.030, kj, Math.PI / 2);
});
Pb(mj, [0, 0, 0], [0, 0, 1], 0.026, 0.012, kj.R);
W(mj, [[0, 0, 0.01], [0, 0, 0.140], [0, -0.003, 0.155], [0, -0.022, 0.158]], 0.0108, kj.n + 2, { rc: 0.018, arco: kj.arco + 1, up: [1, 0, 0] });
T(mj, [[0.0108, 0, 1], [0.0122, 0.0012, 1], [0.0122, 0.009, 1], [0.009, 0.0095]], kj.R, { c: [0, -0.019, 0.158], eixo: [0, -1, 0] });
} else if (nj === 2) {
[-1, 1].forEach(function (oj) { $b(mj, oj * 0.1, 0.053, kj); _b(mj, oj * 0.146, 0.053, 0, oj, kj); });
Ob(mj, [-0.147, 0.053, 0], [0.147, 0.053, 0], 0.0148, kj.n + 6);
T(mj, [[0.0128, 0, 1], [0.0128, 0.012, 1], [0.0102, 0.014]], kj.n + 4, { c: [0, 0.064, 0] });
Tb(mj, 0, 0.060, 0, 0.240, 0.101, 0.097, 0.216, 0.0102, kj, true);
} else if (nj === 3) {
[-1, 1].forEach(function (oj) {
T(mj, [[0.025, 0, 1], [0.026, 0.0012], [0.026, 0.0072], [0.025, 0.0085, 1], [0.0135, 0.0088]], kj.R, { c: [oj * 0.095, 0, 0], eixo: [0, 0, 1] });
Ob(mj, [oj * 0.095, 0, 0.007], [oj * 0.095, 0, 0.040], 0.0135, kj.n + 4);
_b(mj, oj * 0.146, 0, 0.040, oj, kj);
});
Ob(mj, [-0.147, 0, 0.040], [0.147, 0, 0.040], 0.0148, kj.n + 6);
Tb(mj, 0, 0.006, 0.040, 0.187, 0.102, 0.097, 0.164, 0.0102, kj, true);
} else {
[-1, 0, 1].forEach(function (oj) { Ig(mj, oj * 0.0895, kj); });
W(mj, [[-0.09, 0.004, -0.02], [-0.05, 0.006, -0.055], [0, 0.004, -0.02]], 0.0062, 8, { rc: 0.025, arco: kj.arco });
W(mj, [[0, 0.004, -0.02], [0.05, 0.006, -0.055], [0.09, 0.004, -0.02]], 0.0062, 8, { rc: 0.025, arco: kj.arco });
}
return dc(lj, jj.W, jj.H, jj.P);
}
function Kg(jj, kj) {
var lj = Math.round(u(jj.des, 0)), mj = jj.C, nj = jj.H, oj = jj.P, pj = u(jj.al, 0), qj = oj / 2, rj = lj === 5 || lj === 6 ? nj : nj - qj;
var sj = 4 * Math.ceil(Math.max(8, kj.n || 12) / 4), tj = [], uj, vj;
function wj(wk, xk) { var yk = ja("corpo", wk, xk); tj.push(yk); return yk.m; }
function xj(wk, xk) { var yk = ja("acabamento", wk, xk, true); tj.push(yk); return yk.m; }
function yj(wk, xk, yk) { T(wk, xk, yk || sj, { c: [-mj / 2, 0, 0], eixo: [1, 0, 0] }); }
function zj(wk, xk, yk) { T(wk, xk, yk || sj, { c: [0, 0, 0], eixo: [0, 1, 0] }); }
function Aj(wk, xk, yk, zk, Ak) {
var Bk = zk * 0.055, Ck, Dk;
for (Ck = 0; Ck < Ak; Ck++) { Dk = b * Ck / Ak; Ob(wk, [xk, (zk - Bk) * Math.cos(Dk), (zk - Bk) * Math.sin(Dk)], [yk, (zk - Bk) * Math.cos(Dk), (zk - Bk) * Math.sin(Dk)], Bk, 4); }
}
function Bj(wk, xk, yk, zk) { return P(O(wk, 0, (xk + yk) / 2, zk / 2, (yk - xk) / 2, Math.min(zk, yk - xk) * 0.22, 1), "x"); }
if (lj === 5) {
var Cj = wj("Corpo do registro", l);
yj(Cj, [[qj * 0.62, 0, 1], [qj * 0.99, mj * 0.04], [qj * 0.99, mj * 0.24, 1], [qj * 0.72, mj * 0.27], [qj * 0.72, mj * 0.73, 1], [qj * 0.99, mj * 0.76], [qj * 0.99, mj * 0.96, 1], [qj * 0.62, mj]], 8);
var Dj = rj * 0.55;
zj(Cj, [[qj * 0.8, 0, 1], [qj * 0.8, Dj * 0.82, 1], [qj * 0.66, Dj * 0.86], [qj * 0.66, Dj, 1], [qj * 0.36, Dj + rj * 0.02]]);
var Ej = xj("Castelo e haste de acionamento restrito", l);
T(Ej, [[qj * 0.52, 0, 1], [qj * 0.52, rj * 0.13, 1], [qj * 0.3, rj * 0.14]], 6, { c: [0, Dj, 0] });
T(Ej, [[qj * 0.3, 0, 1], [qj * 0.3, rj - Dj - rj * 0.13]], sj, { c: [0, Dj + rj * 0.13, 0] });
Q(Ej, { x0: -qj * 0.34, x1: qj * 0.34, y0: rj * 0.82, y1: rj, z0: -qj * 0.34, z1: qj * 0.34, r: 0.0008, rad: 0.0015 }, kj);
} else if (lj === 6) {
var Fj = (u(jj.dn, 25) || 25) / 1000, Gj = Fj / 2 + 0.0002, Hj = Fj / 2 + 0.0035, Ij = mj * 0.29, Jj = Math.min(Hj * 1.16, mj * 0.24), Kj = rj * 0.306, Lj = wj("Corpo de PVC com as bolsas soldáveis", i);
yj(Lj, [[0, Ij], [Gj, Ij, 1], [Gj, 0.0012], [Gj + 0.001, 0, 1], [Hj - 0.0008, 0], [Hj, 0.0012], [Hj, Ij, 1], [Hj * 0.93, Ij + 0.0015], [Hj * 0.93, mj - Ij - 0.0015], [Hj, mj - Ij, 1], [Hj, mj - 0.0012], [Hj - 0.0008, mj, 1], [Gj + 0.001, mj], [Gj, mj - 0.0012], [Gj, mj - Ij, 1], [0, mj - Ij]]);
Aj(Lj, -mj / 2 + Ij * 0.66, -mj / 2 + Ij * 1.2, Hj * 1.035, 6); Aj(Lj, mj / 2 - Ij * 1.2, mj / 2 - Ij * 0.66, Hj * 1.035, 6);
zj(Lj, [[0, -Hj * 0.96], [Jj * 0.5, -Hj * 0.95], [Jj * 0.86, -Hj * 0.72], [Jj, -Hj * 0.3], [Jj, Kj + 0.001, 1], [0, Kj + 0.001]]);
var Mj = xj("Canopla em prato", d), Nj = xj("Volante em copo", d), Oj = qj * 0.728, Pj = Kj + rj * 0.085, Qj = rj * 0.905, Rj = 4 * Math.ceil(Math.max(12, kj.N || 20) / 4);
zj(Mj, [[qj * 0.6, Kj + 0.0025], [qj - 0.0012, Kj, 1], [qj, Kj + 0.0008], [qj * 0.985, Kj + rj * 0.012], [qj * 0.9, Kj + rj * 0.036], [qj * 0.76, Kj + rj * 0.062], [qj * 0.64, Kj + rj * 0.08], [qj * 0.6, Kj + rj * 0.095, 1], [qj * 0.5, Kj + rj * 0.095], [qj * 0.5, Kj + 0.0025, 1], [qj * 0.6, Kj + 0.0025]], Rj);
var Sj = Oj * 0.985, Tj = [];
function ra6(wk, xk, yk) { var zk = [], Ak; for (Ak = 0; Ak < Rj; Ak++) { var Bk = b * Ak / Rj, Ck = Math.cos(Bk), Dk = Math.sin(Bk); zk.push([Ck * wk, typeof xk === "function" ? xk(Ck) : xk, Dk * wk]); } Tj.push(yk ? M(zk, true) : zk); }
[[0.5, -0.002, 1], [0.79, -0.002, 1], [0.8, 0], [0.8, 0.045], [0.86, 0.068], [0.97, 0.09], [1, 0.115]].forEach(function (wk) { ra6(Oj * wk[0], Pj + (wk[1] < 0 ? wk[1] : rj * wk[1]), wk[2]); });
ra6(Oj, Qj - 0.0008); ra6(Sj, Qj, 1);
[0.86, 0.66, 0.42, 0.2, 0.04].forEach(function (wk) { ra6(Sj * wk, function (xk) { return Qj + (rj - Qj) * (1 - wk * wk) * (1 - 0.5 * Math.sqrt(wk) * Math.abs(xk)); }); });
L(Nj, Tj, { ini: true, fim: true });
} else if (lj === 2) {
var Uj = wj("Corpo e porcas de união", "PVC marrom"), Vj = qj * 0.66, Wj = qj * 0.72;
yj(Uj, [[Vj * 0.78, mj * 0.17, 1], [Vj * 0.78, 0, 1], [Vj * 0.97, 0, 1], [Vj, mj * 0.02], [Vj, mj * 0.11, 1], [Wj, mj * 0.12], [Wj, mj * 0.155, 1],
[qj * 0.95, mj * 0.156], [qj * 0.95, mj * 0.356, 1], [Wj, mj * 0.357], [Wj, mj * 0.622, 1], [qj * 0.95, mj * 0.623], [qj * 0.95, mj * 0.83, 1],
[Wj, mj * 0.845], [Wj, mj * 0.88, 1], [Vj, mj * 0.89], [Vj, mj * 0.98], [Vj * 0.97, mj, 1], [Vj * 0.78, mj, 1], [Vj * 0.78, mj * 0.83]]);
Aj(Uj, -mj / 2 + mj * 0.165, -mj / 2 + mj * 0.35, qj, 16); Aj(Uj, -mj / 2 + mj * 0.63, -mj / 2 + mj * 0.825, qj, 16);
Aj(Uj, -mj / 2 + mj * 0.015, -mj / 2 + mj * 0.105, Vj * 1.05, 10); Aj(Uj, mj / 2 - mj * 0.105, mj / 2 - mj * 0.015, Vj * 1.05, 10);
var Xj = pj > 0 ? pj : mj * 0.7, Yj = rj * 0.22, Zj = rj - Yj;
var _j = xj("Cubo da alavanca", "Laranja");
zj(_j, [[qj * 0.3, qj * 0.5], [qj * 0.3, Zj - rj * 0.07, 1], [qj * 0.4, Zj - rj * 0.06], [qj * 0.4, Zj + Yj * 0.2]]);
var $j = xj("Alavanca (volante chato)", "Laranja");
L($j, [Bj(-Xj / 2, Zj + Yj * 0.16, rj - Yj * 0.2, Xj * 0.21), Bj(-Xj * 0.44, Zj, rj - Yj * 0.1, Xj * 0.26), Bj(Xj * 0.44, Zj, rj - Yj * 0.1, Xj * 0.26), Bj(Xj / 2, Zj + Yj * 0.16, rj - Yj * 0.2, Xj * 0.21)]);
var ak = xj("Friso da alavanca", "PVC marrom");
Q(ak, { x0: -Xj * 0.4, x1: Xj * 0.4, y0: rj - Yj * 0.14, y1: rj, z0: -Xj * 0.055, z1: Xj * 0.055, r: 0.0005, rad: 0.001 }, kj);
} else {
var bk = lj === 4, ck = lj === 3, dk = wj(bk ? "Corpo do registro (pontas de rosca)" : (ck ? "Corpo compacto do registro" : "Corpo e porca de união"), "PVC marrom");
if (lj === 1) {
var ek = qj * 0.68, fk = qj * 0.84;
yj(dk, [[ek * 0.76, mj * 0.2, 1], [ek * 0.76, 0, 1], [ek * 0.97, 0, 1], [ek, mj * 0.03], [ek, mj * 0.2, 1], [fk * 0.9, mj * 0.24], [fk, mj * 0.34], [fk, mj * 0.56, 1],
[fk * 0.88, mj * 0.58], [qj * 0.95, mj * 0.585], [qj * 0.95, mj * 0.78, 1], [ek * 1.1, mj * 0.79], [ek * 1.1, mj * 0.82, 1], [ek, mj * 0.83], [ek, mj * 0.98], [ek * 0.97, mj, 1], [ek * 0.76, mj, 1], [ek * 0.76, mj * 0.8]]);
Aj(dk, -mj / 2 + mj * 0.595, -mj / 2 + mj * 0.775, qj, 16); Aj(dk, -mj / 2 + mj * 0.02, -mj / 2 + mj * 0.17, ek * 1.06, 8); Aj(dk, mj / 2 - mj * 0.14, mj / 2 - mj * 0.015, ek * 1.06, 8);
} else if (ck) {
var gk = qj * 0.83;
yj(dk, [[gk * 0.76, mj * 0.2, 1], [gk * 0.76, 0, 1], [gk * 0.97, 0, 1], [gk, mj * 0.03], [gk, mj * 0.22, 1], [gk * 0.86, mj * 0.25], [qj * 0.93, mj * 0.36], [qj, mj * 0.5], [qj * 0.93, mj * 0.64],
[gk * 0.86, mj * 0.75], [gk, mj * 0.78], [gk, mj * 0.97], [gk * 0.97, mj, 1], [gk * 0.76, mj, 1], [gk * 0.76, mj * 0.8]]);
Aj(dk, -mj / 2 + mj * 0.02, -mj / 2 + mj * 0.19, gk * 1.06, 6); Aj(dk, mj / 2 - mj * 0.19, mj / 2 - mj * 0.02, gk * 1.06, 6);
} else {
var hk = qj * 0.6, ik = [[hk * 0.7, mj * 0.2, 1], [hk * 0.7, 0, 1], [hk * 0.88, 0]], jk, kk;
for (jk = 0; jk < 6; jk++) { kk = mj * (0.012 + jk * 0.034); ik.push([hk, kk + mj * 0.008]); ik.push([hk * 0.88, kk + mj * 0.03]); }
ik.push([hk * 1.08, mj * 0.23], [hk * 1.08, mj * 0.27, 1], [qj * 0.86, mj * 0.34], [qj, mj * 0.5], [qj * 0.86, mj * 0.66], [hk * 1.08, mj * 0.73], [hk * 1.08, mj * 0.77, 1]);
for (jk = 0; jk < 6; jk++) { kk = mj * (0.788 + jk * 0.034); ik.push([hk * 0.88, kk]); ik.push([hk, kk + mj * 0.022]); }
ik.push([hk * 0.88, mj, 1], [hk * 0.7, mj, 1], [hk * 0.7, mj * 0.8]);
yj(dk, ik);
}
var lk = bk ? "PVC marrom" : "Laranja", mk = qj * 0.9;
var nk = xj("Cubo da borboleta", lk);
if (bk) {
var ok = pj > 0 ? pj : mj * 0.9, pk = rj * 0.4;
zj(nk, [[qj * 0.34, qj * 0.6], [qj * 0.34, pk, 1], [qj * 0.6, pk + rj * 0.02], [qj * 0.42, rj * 0.95], [qj * 0.3, rj]]);
var qk = xj("Pás da borboleta", lk);
[-1, 1].forEach(function (wk) {
L(qk, [Bj(wk * qj * 0.34, pk + rj * 0.02, rj * 0.92, oj * 0.17), Bj(wk * ok * 0.36, pk + rj * 0.02, rj * 0.9, oj * 0.15), Bj(wk * ok / 2, pk + rj * 0.02, pk + rj * 0.12, oj * 0.13)]);
for (uj = 0; uj < 3; uj++) { var xk = wk * ok * (0.24 + uj * 0.05); Ob(qk, [xk, pk + rj * 0.16, oj * 0.08], [xk, rj * 0.72, oj * 0.08], oj * 0.012, 4); Ob(qk, [xk, pk + rj * 0.16, -oj * 0.08], [xk, rj * 0.72, -oj * 0.08], oj * 0.012, 4); }
});
} else {
var rk = pj > 0 ? pj : mj, sk = rj - mk, tk = mk + sk * (ck ? 0.5 : 0.36), uk = sk * (ck ? 0.3 : 0.22);
zj(nk, [[qj * 0.26, qj * 0.6], [qj * 0.26, mk + sk * 0.04, 1], [qj * 0.4, mk + sk * 0.08], [qj * 0.4, tk - uk * 0.4, 1], [qj * 0.46, tk], [qj * 0.4, tk + uk * 0.9], [qj * 0.22, tk + uk * 1.1]]);
var vk = xj("Asas da borboleta", "Laranja");
if (ck) [-1, 1].forEach(function (wk) {
L(vk, [Bj(wk * qj * 0.2, tk - uk * 0.5, tk + uk * 0.75, rk * 0.26), Bj(wk * rk * 0.24, rj - sk * 0.36, rj - sk * 0.1, rk * 0.26),
Bj(wk * rk * 0.42, rj - sk * 0.22, rj, rk * 0.34), Bj(wk * rk / 2, rj - sk * 0.22, rj - sk * 0.05, rk * 0.3)]);
});
else [-1, 1].forEach(function (wk) {
L(vk, [Bj(wk * qj * 0.2, tk - uk * 0.6, tk + uk * 0.8, rk * 0.2), Bj(wk * rk * 0.2, tk - uk * 0.2, tk + uk, rk * 0.15),
Bj(wk * rk * 0.36, rj - uk * 1.15, rj, rk * 0.14), Bj(wk * rk / 2, rj - uk * 1.05, rj - sk * 0.02, rk * 0.15)]);
});
}
}
if (jj.parede > 0.5) tj.forEach(function (wk) {
var xk = wk.m.v, yk, zk; for (yk = 0; yk + 2 < xk.length; yk += 3) { zk = xk[yk + 1]; xk[yk + 1] = xk[yk + 2]; xk[yk + 2] = zk; }
var Ak = wk.m.f; for (yk = 0; yk + 2 < Ak.length; yk += 3) { zk = Ak[yk + 1]; Ak[yk + 1] = Ak[yk + 2]; Ak[yk + 2] = zk; }
});
return tj;
}
function Lg(jj, kj) {
if (Math.round(u(jj.des, 0)) > 0) return Kg(jj, kj);
var lj = jj.C, mj = jj.H, nj = jj.P, oj = Math.round(jj.tipo || 0), pj = jj.parede > 0.5, qj = [];
var rj = pj ? [0, 0, 1] : [0, 1, 0], sj = ja("corpo", "Corpo do registro", l), tj = Math.min(nj * 0.32, 0.022), uj = mj - nj / 2 - 0.035;
if (oj === 2 && jj.dn > 0) {
var vj = null; try { vj = Bh({ C: lj, DN: jj.dn, ac: 1, vi: 0 }, kj); } catch (Wj) { vj = null; }
if (vj && vj.length) {
var wj = [1e9, 1e9, 1e9], xj = [-1e9, -1e9, -1e9], yj, zj;
vj.forEach(function (Wj) { for (yj = 0; yj + 2 < Wj.m.v.length; yj += 3) for (zj = 0; zj < 3; zj++) { if (zj !== 1 && Wj.nome === "alavanca") continue; var Xj = Wj.m.v[yj + zj]; if (Xj < wj[zj]) wj[zj] = Xj; if (Xj > xj[zj]) xj[zj] = Xj; } });
var Aj = lj / Math.max(1e-6, xj[0] - wj[0]), Bj = mj / Math.max(1e-6, xj[1] - wj[1]), Cj = nj / Math.max(1e-6, xj[2] - wj[2]), Dj = (wj[0] + xj[0]) / 2, Ej = (wj[2] + xj[2]) / 2;
var Fj = 1e9, Gj = -1e9;
vj.forEach(function (Wj) { if (Wj.nome !== "alavanca") return; for (yj = 0; yj + 2 < Wj.m.v.length; yj += 3) { var Xj = (Wj.m.v[yj] - Dj) * Aj; if (Xj < Fj) Fj = Xj; if (Xj > Gj) Gj = Xj; } });
var Hj = Gj > Fj ? Math.min(1, lj / 2 / Math.max(Math.abs(Fj), Math.abs(Gj))) : 1;
vj.forEach(function (Wj) {
for (yj = 0; yj + 2 < Wj.m.v.length; yj += 3) { Wj.m.v[yj] = (Wj.m.v[yj] - Dj) * Aj * (Wj.nome === "alavanca" ? Hj : 1); Wj.m.v[yj + 1] = (Wj.m.v[yj + 1] - wj[1]) * Bj - nj / 2; Wj.m.v[yj + 2] = (Wj.m.v[yj + 2] - Ej) * Cj; }
Wj.material = Wj.nome === "alavanca" ? Ah.alavanca : (Wj.nome === "anel" ? "Preto" : Wj.foto ? Ah.corpoRegistro : "PVC marrom"); Wj.acessorio = Wj.nome === "alavanca";
});
return vj;
}
}
if (oj === 2) {
var Ij = 1 / Math.cos(Math.PI / Math.max(6, kj.n || 12)), Jj = nj / 2 * Ij, Kj = Jj * 0.62, Lj = Jj * 0.97, Mj = Jj * 0.99;
T(sj.m, [[Kj * 0.88, 0], [Kj, 0.004], [Kj, lj * 0.13], [Mj, lj * 0.13], [Mj, lj * 0.29], [Lj, lj * 0.29], [Lj, lj * 0.71], [Mj, lj * 0.71], [Mj, lj * 0.87], [Kj, lj * 0.87], [Kj, lj - 0.004], [Kj * 0.88, lj]], kj.n, { c: [-lj / 2, 0, 0], eixo: [1, 0, 0] });
uj = mj - nj / 2 - 0.009;
var Nj = Math.min(nj / 2 * 0.5, 0.03), Oj = Math.max(0.005, Math.min(nj / 2 * 0.2, 0.012));
T(sj.m, [[Nj * 0.8, 0], [Nj * 0.8, uj * 0.55], [Nj * 0.6, uj * 0.6], [Nj * 0.45, uj]], kj.n, { c: [0, 0, 0], eixo: rj });
qj.push(sj);
var Pj = ja("acabamento", "Alavanca", "Vermelho", true);
T(Pj.m, [[Oj, 0], [Oj, uj]], kj.n, { c: [0, 0, 0], eixo: rj });
if (pj) R(Pj.m, { x0: -lj * 0.45, x1: lj * 0.45, y0: -0.007, y1: 0.007, z0: uj, z1: uj + 0.009, r: 0.002, rad: 0.005 }, kj);
else Q(Pj.m, { x0: -lj * 0.45, x1: lj * 0.45, y0: uj, y1: uj + 0.009, z0: -0.007, z1: 0.007, r: 0.002, rad: 0.005 }, kj);
qj.push(Pj);
return qj;
}
T(sj.m, [[tj * 0.85, 0], [tj, 0.004], [tj, lj * 0.22], [tj * 0.92, lj * 0.26], [tj * 1.15, lj * 0.4], [tj * 1.15, lj * 0.6], [tj * 0.92, lj * 0.74], [tj, lj * 0.78], [tj, lj - 0.004], [tj * 0.85, lj]], kj.n, { c: [-lj / 2, 0, 0], eixo: [1, 0, 0] });
T(sj.m, [[tj * 0.8, 0], [tj * 0.8, uj * 0.55], [tj * 0.6, uj * 0.6], [tj * 0.45, uj]], kj.n, { c: [0, 0, 0], eixo: rj });
qj.push(sj);
var Qj = ja("acabamento", oj === 2 ? "Alavanca" : "Canopla e volante", oj === 2 ? "Vermelho" : d, true);
function Rj(Wj) { return pj ? [0, 0, Wj] : [0, Wj, 0]; }
if (oj === 2) {
T(Qj.m, [[0.005, 0], [0.005, uj]], kj.n, { c: [0, 0, 0], eixo: rj });
var Sj = Rj(uj);
if (pj) R(Qj.m, { x0: -lj * 0.45, x1: lj * 0.45, y0: -0.007, y1: 0.007, z0: Sj[2], z1: Sj[2] + 0.009, r: 0.002, rad: 0.005 }, kj);
else Q(Qj.m, { x0: -lj * 0.45, x1: lj * 0.45, y0: Sj[1], y1: Sj[1] + 0.009, z0: -0.007, z1: 0.007, r: 0.002, rad: 0.005 }, kj);
} else {
var Tj = Math.max(0.02, mj - 0.0649), Uj = nj / 2;
T(Qj.m, [[Uj * 0.9, 0], [Uj, 0.003], [Uj * 0.97, 0.008], [Uj * 0.62, 0.04], [Uj * 0.55, 0.042]], kj.N, { c: Rj(Tj), eixo: rj });
T(Qj.m, [[0.007, 0], [0.007, Tj + 0.044]], kj.n, { c: [0, 0, 0], eixo: rj });
var Vj = Uj * 0.98;
T(Qj.m, [[Vj * 0.5, 0], [Vj * 0.92, 0.004], [Vj, 0.01], [Vj, 0.016], [Vj * 0.9, 0.021], [Vj * 0.35, 0.0245], [0, 0.025]], kj.N, { c: Rj(Tj + 0.04), eixo: rj });
}
qj.push(Qj);
return qj;
}
function Mg(jj, kj) {
var lj = jj.W, mj = jj.H, nj = jj.P, oj = [], pj = ja("corpo", "Corpo da base (latão fundido)", l), qj = ja("acabamento", "Acabamento e botão", d);
var rj = jj.emb > 0 ? jj.emb : 0.075, sj = -rj, tj = sj - 0.045, uj = mj / 2, vj = -mj / 2, wj = 0.026, xj;
T(pj.m, [[0, 0], [0.016, 0], [0.0225, 0.002], [0.0252, 0.006], [wj, 0.012], [wj, 0.0735], [0.029, 0.0745], [0.0335, 0.0755], [0.034, 0.0765], [0.034, 0.0825], [0.0332, 0.083], [0, 0.083]], kj.N, { c: [0, 0, tj], eixo: [0, 0, 1] });
var yj = (wj * 2 * 0.6 / 2) / Math.cos(Math.PI / 6);
T(pj.m, [[0, 0], [0.0215, 0], [0.0215, uj - 0.0145], [0.0232, uj - 0.0132], [0.0215, uj - 0.0128], [0, uj - 0.0128]], kj.N, { c: [0, 0, sj], eixo: [0, 1, 0] });
T(pj.m, [[yj * 0.97, uj - 0.0132], [yj, uj - 0.0125], [yj, uj - 0.0027], [yj * 0.9, uj - 0.0005], [0, uj - 0.0005]], 6, { c: [0, 0, sj], eixo: [0, 1, 0] });
var zj = ja("rosca", "Rosca fêmea da entrada", g);
T(zj.m, [[0.0105, uj - 0.0005], [0.0105, uj], [0, uj]], kj.n, { c: [0, 0, sj], eixo: [0, 1, 0] });
T(pj.m, [[0, -0.014], [0.0155, -0.014], [0.0155, vj + 0.009], [0, vj + 0.009]], kj.n, { c: [0, 0, sj], eixo: [0, 1, 0] });
var Aj = ja("porca-nylon", "Porca de nylon da saída (recartilhada)", f), Bj = kj.N >= 32 ? 72 : (kj.N >= 20 ? 48 : 24), Cj = Bj / 4, Dj = 0.0285, Ej = 0.0165, Fj = vj, Gj = vj + 0.025;
var Hj = [[Ej, Gj, 0], [Dj - 0.0025, Gj, 0], [Dj, Gj - 0.0025, 1], [Dj, Fj + 0.003, 1], [Dj - 0.002, Fj, 0], [Ej, Fj, 0]], Ij = [];
Hj.forEach(function (bk) {
var ck = [], dk, ek;
for (dk = 0; dk < Bj; dk++) { var fk = b * dk / Bj; ek = bk[0] - (bk[2] ? 0.0012 * (0.5 - 0.5 * Math.cos(Cj * fk)) : 0); ck.push([ek * Math.cos(fk), bk[1], sj + ek * Math.sin(fk)]); }
Ij.push(M(ck, true));
});
L(Aj.m, Ij, { fechado: true });
var Jj = [];
[-1, 1].forEach(function (bk) {
var ck = ja(bk < 0 ? "orelha-esq" : "orelha-dir", bk < 0 ? "Orelha de fixação esquerda" : "Orelha de fixação direita", l);
T(ck.m, [[0.0025, 0], [0.0048, 0], [0.005, 0.0004], [0.005, 0.0036], [0.0048, 0.004], [0.0025, 0.004]], kj.n + 4, { c: [bk * 0.04, 0, tj + 0.079], eixo: [0, 0, 1], fechado: true });
R(ck.m, { x0: bk < 0 ? -0.0362 : 0.027, x1: bk < 0 ? -0.027 : 0.0362, y0: -0.0045, y1: 0.0045, z0: tj + 0.079, z1: tj + 0.083, r: 0.0008, rad: 0.0012 }, kj);
Jj.push(ck);
});
var Kj = ja("castelo", "Castelo do registro integrado", l), Lj = ja("haste", "Haste de acionamento", d), Mj = ja("mola", "Mola espiral", e), Nj = ja("plaqueta", "Plaqueta cromada de acionamento", d), Oj = ja("parafuso", "Parafuso de latão", l);
T(Kj.m, [[0, 0.0825], [0.0198, 0.0825], [0.0205, 0.0832], [0.0205, 0.0975], [0.0185, 0.1003], [0.0125, 0.1005], [0, 0.1005]], kj.N, { c: [0, 0, tj], eixo: [0, 0, 1] });
T(Lj.m, [[0, 0.1003], [0.005, 0.1003], [0.005, 0.1165], [0, 0.1165]], kj.n, { c: [0, 0, tj], eixo: [0, 0, 1] });
var Pj = [], Qj = 4, Rj = Math.max(8, kj.n);
for (xj = 0; xj <= Qj * Rj; xj++) { var Sj = b * xj / Rj; Pj.push([0.0095 * Math.cos(Sj), 0.0095 * Math.sin(Sj), tj + 0.1003 + 0.0165 * xj / (Qj * Rj)]); }
W(Mj.m, Pj, 0.0011, Math.max(5, kj.n - 6), { rc: 0 });
R(Nj.m, { x0: -0.012, x1: 0.012, y0: -0.0085, y1: 0.0085, z0: tj + 0.1165, z1: tj + 0.1205, r: 0.0012, rad: 0.003 }, kj);
T(Oj.m, [[0, 0.1205], [0.0045, 0.1205], [0.0045, 0.1213], [0.0036, 0.122], [0, 0.122]], kj.n, { c: [0, 0, tj], eixo: [0, 0, 1] });
var Tj = [pj, zj, Aj, Jj[0], Jj[1], Kj, Lj, Mj, Nj, Oj];
var Uj = Og(jj.cod), Vj = Uj && Uj.alav ? 0.028 : 0;
if (Uj) {
if (tj + 0.122 > Uj.P) Tj = [pj, zj, Aj, Jj[0], Jj[1], Kj];
Qg(oj, qj, Uj, Vj, kj); oj = Tj.concat(oj);
oj.forEach(function (bk) { if (bk.material === d) bk.material = "Metal cromado acetinado"; });
var Wj = Uj.marca || "Hydra", Xj = Uj.tinta || "#6F747B", Yj = Uj.placa || (Uj.P * 0.62), Zj, _j;
if (Uj.D) { Zj = [0, Vj, Uj.P - 0.0005]; _j = Uj.D * 0.2; }
else if (Uj.bt === "alavanca") { Zj = [0, Vj + Uj.A / 2 - Uj.alav + 0.016, Uj.P - 0.0005]; _j = 0.018; }
else if (Uj.bt === "tecla") { Zj = [Uj.L * 0.2, Vj, Yj + (Uj.P - Yj) * 0.775 + 0.0007]; _j = Uj.L * 0.2; }
else { Zj = [0, Vj - Uj.A * 0.39, Yj + 0.0002]; _j = Uj.L * 0.2; }
oj.push(D("logo", Wj, Xj, Zj, [0, 0, 1], [1, 0, 0], _j, _j * 0.28));
return oj;
}
var $j = 0.11;
if (jj.acab === 1) R(qj.m, { x0: -$j / 2, x1: $j / 2, y0: Vj - $j / 2, y1: Vj + $j / 2, z0: 0, z1: 0.004, r: 0.0012, rad: 0.006 }, kj);
else T(qj.m, [[$j / 2, 0], [$j / 2, 0.003], [$j / 2 * 0.97, 0.004], [0, 0.004]], kj.N, { c: [0, Vj, 0], eixo: [0, 0, 1] });
var ak = ja("botao", "Botão", d);
T(ak.m, [[0.0155, 0.0038], [0.0155, 0.007], [0.0135, 0.0092], [0.008, 0.0098], [0, 0.0098]], kj.N, { c: [0, Vj, 0], eixo: [0, 0, 1] });
oj.push(qj, ak);
oj.forEach(function (bk) { if (bk.material === d) bk.material = "Metal cromado acetinado"; });
return Tj.concat(oj);
}
var Ng = {
"2553": { m: "Slim", L: 0.130, A: 0.130, P: 0.016, placa: 0.010, bt: "quadrado", kb: 0.23, marca: "Deca", tinta: "#B89B47", pag: 437 },
"2545": { m: "Duo", L: 0.110, A: 0.090, P: 0.034, bt: "duplo", kb: 0.58, pag: 438 },
"2545PRO": { m: "Duo Pro", L: 0.112, A: 0.091, P: 0.032, bt: "meia", kb: 0.62, pag: 439 },
"2545KD": { m: "Duo Kids", L: 0.110, A: 0.090, P: 0.034, bt: "duplo", kb: 0.58, placaCor: "Vermelho", botaoCor: "Azul marinho", tinta: "#F2F2F2", pag: 440 },
"2565": { m: "Eco", L: 0.110, A: 0.090, P: 0.034, bt: "redondo", kb: 0.6, pag: 441 },
"2565PRO": { m: "Eco Pro", L: 0.112, A: 0.090, P: 0.030, bt: "redondo", kb: 0.66, pag: 442 },
"2565CONF": { m: "Eco Conforto", L: 0.112, A: 0.091, P: 0.035, bt: "alavanca", kb: 0.5, alav: 0.173, pag: 443 },
"2525": { m: "Retrô", D: 0.100, P: 0.0395, bt: "retro", pag: 444 },
"2555": { m: "Plus", L: 0.111, A: 0.111, P: 0.018, placa: 0.012, bt: "redondo", kb: 0.3, pag: 445 },
"2550": { m: "Max", L: 0.107, A: 0.096, P: 0.048, bt: "tecla", tinta: "#B89B47", pag: 446 },
"2590": { m: "Clean", L: 0.110, A: 0.112, P: 0.054, bt: "tecla", tinta: "#B89B47", pag: 447 },
"2551": { m: "Max Pro", L: 0.111, A: 0.113, P: 0.054, bt: "tecla", pag: 448 }
};
function Og(jj) {
var kj = String(jj || ""), lj = /^(\d{4})\./.exec(kj); if (!lj) return null;
var mj = lj[1] + (/\.PRO$/.test(kj) ? "PRO" : (/\.CONF$/.test(kj) ? "CONF" : (/\.KD$/.test(kj) ? "KD" : "")));
return Ng[mj] || Ng[lj[1]] || null;
}
function Pg(jj, kj, lj, mj, nj) {
var oj, pj = kj.length, qj = jj.f.length, rj = jj.v.length / 3, sj, tj;
for (sj = 0; sj < 2; sj++) for (oj = 0; oj < pj; oj++) {
var uj = kj[Math.max(0, oj - 1)], vj = kj[Math.min(pj - 1, oj + 1)], wj = vj[0] - uj[0], xj = vj[1] - uj[1], yj = Math.hypot(wj, xj) || 1, zj = -xj / yj * lj / 2, Aj = wj / yj * lj / 2;
for (tj = 1; tj >= -1; tj -= 2) { var Bj = kj[oj][0] + tj * zj, Cj = kj[oj][1] + tj * Aj; jj.v.push(Bj, mj + Cj, nj(Bj, Cj) + (sj ? 0 : 0.0007)); }
}
var Dj = 2 * pj;
for (oj = 0; oj < pj - 1; oj++) {
var Ej = rj + 2 * oj, Fj = Ej + Dj;
jj.f.push(Ej, Ej + 1, Ej + 2, Ej + 1, Ej + 3, Ej + 2, Fj, Fj + 2, Fj + 1, Fj + 1, Fj + 2, Fj + 3, Ej, Ej + 2, Fj, Ej + 2, Fj + 2, Fj, Ej + 1, Fj + 1, Ej + 3, Ej + 3, Fj + 1, Fj + 3);
}
var Gj = rj + 2 * (pj - 1);
jj.f.push(rj, rj + Dj, rj + 1, rj + 1, rj + Dj, rj + Dj + 1, Gj, Gj + 1, Gj + Dj, Gj + 1, Gj + Dj + 1, Gj + Dj);
J(jj, qj);
}
function Qg(jj, kj, lj, mj, nj) {
var oj = ja("botao", "Botão / tecla de acionamento", lj.botaoCor || d), pj = lj.P;
if (lj.placaCor) kj.material = lj.placaCor;
if (lj.D) {
var qj = lj.D / 2;
T(kj.m, [[qj, 0], [qj, 0.004], [qj * 0.96, 0.012], [qj * 0.8, 0.022], [qj * 0.5, 0.028], [qj * 0.3, 0.029], [0, 0.029]], nj.N, { c: [0, mj, 0], eixo: [0, 0, 1] });
T(oj.m, [[qj * 0.32, 0], [qj * 0.32, pj - 0.029 - 0.003], [qj * 0.28, pj - 0.029 - 0.0006], [0, pj - 0.029 - 0.0006]], nj.N, { c: [0, mj, 0.029], eixo: [0, 0, 1] });
jj.push(kj, oj); return;
}
var rj = lj.L, sj = lj.A, tj = lj.placa || pj * 0.62, uj = Math.min(rj, sj) * (lj.placa ? 0.04 : 0.16);
R(kj.m, { x0: -rj / 2, x1: rj / 2, y0: mj - sj / 2, y1: mj + sj / 2, z0: 0, z1: tj, r: Math.min(0.004, tj * 0.4), rad: uj }, nj);
var vj = pj - tj, wj = Math.min(rj, sj) * (lj.kb || 0.5);
if (lj.bt === "quadrado") { var xj = ja("folga", "Folga do botão", g); jj.push(xj); R(xj.m, { x0: -wj / 2 - 0.0012, x1: wj / 2 + 0.0012, y0: mj - wj / 2 - 0.0012, y1: mj + wj / 2 + 0.0012, z0: tj - 0.0008, z1: tj + 0.0004, r: 0, rad: 0 }, nj); }
else if (lj.bt === "redondo" || lj.bt === "meia" || lj.bt === "duplo") { var yj = ja("folga", "Folga do botão", g); jj.push(yj); T(yj.m, [[wj / 2 + 0.0012, 0], [wj / 2 + 0.0012, 0.0012], [0, 0.0012]], nj.n, { c: [0, mj, tj - 0.0008], eixo: [0, 0, 1] }); }
if (lj.bt === "quadrado") R(oj.m, { x0: -wj / 2, x1: wj / 2, y0: mj - wj / 2, y1: mj + wj / 2, z0: tj - 0.001, z1: pj, r: 0.0015, rad: 0.002 }, nj);
else if (lj.bt === "redondo") T(oj.m, [[wj / 2, 0], [wj / 2, vj * 0.6], [wj * 0.46, vj * 0.9], [wj * 0.3, vj], [0, vj]], nj.N, { c: [0, mj, tj - 0.001], eixo: [0, 0, 1] });
else if (lj.bt === "duplo" || lj.bt === "meia") {
var zj = lj.bt === "duplo" ? pj + 0.0004 : pj - 0.001, Aj = zj - 0.0007 - (tj - 0.001), Bj = [], Cj, Dj;
T(oj.m, [[wj / 2, 0], [wj / 2, Aj * 0.6], [wj * 0.46, Aj * 0.9], [wj * 0.3, Aj], [0, Aj]], nj.N, { c: [0, mj, tj - 0.001], eixo: [0, 0, 1] });
var Ej = function (Nj, Oj) {
var Pj = Math.hypot(Nj, Oj) / wj;
return tj - 0.001 + Aj * (Pj <= 0.3 ? 1 : (Pj <= 0.46 ? 1 - 0.1 * (Pj - 0.3) / 0.16 : 0.9 - 0.3 * Math.min(1, (Pj - 0.46) / 0.04)));
};
for (Cj = 0; Cj <= 10; Cj++) {
Dj = Cj / 5 - 1;
Bj.push(lj.bt === "duplo" ? [wj * (0.1 + 0.17 * Dj * Dj), wj * 0.38 * Dj] : [wj * 0.45 * Dj, wj * (0.1 + 0.03 * Dj * Dj)]);
}
var Fj = ja("fenda", "Divisão do botão duplo", g); jj.push(Fj);
Pg(Fj.m, Bj, 0.0014, mj, Ej);
} else if (lj.bt === "alavanca") {
T(oj.m, [[wj / 2, 0], [wj / 2, vj * 0.5], [0, vj * 0.6]], nj.N, { c: [0, mj, tj - 0.001], eixo: [0, 0, 1] });
var Gj = mj + sj / 2, Hj = Gj - lj.alav;
R(oj.m, { x0: -0.012, x1: 0.012, y0: Hj, y1: mj, z0: tj + vj * 0.3, z1: pj - 0.0006, r: 0.003, rad: 0.012 }, nj);
} else {
var Ij = Math.min(rj, sj) * 0.12, Jj = ja("folga", "Folga da tecla", g); jj.push(Jj);
R(Jj.m, { x0: -rj / 2 + Ij - 0.0025, x1: rj / 2 - Ij + 0.0025, y0: mj - sj / 2 + Ij - 0.0025, y1: mj + sj / 2 - Ij + 0.0025, z0: tj - 0.0008, z1: tj + 0.0004, r: 0, rad: uj * 0.8 }, nj);
R(oj.m, { x0: -rj / 2 + Ij, x1: rj / 2 - Ij, y0: mj - sj / 2 + Ij, y1: mj + sj / 2 - Ij, z0: tj - 0.001, z1: pj, r: 0.004, rad: uj * 0.8 }, nj);
var Kj = oj.m.v;
for (var Lj = 0; Lj < Kj.length; Lj += 3) if (Kj[Lj + 2] > tj + 0.002) { var Mj = (Kj[Lj + 1] - (mj - sj / 2)) / sj; Kj[Lj + 2] = tj + (Kj[Lj + 2] - tj) * (1 - 0.45 * Math.max(0, Math.min(1, Mj))); }
}
jj.push(kj, oj);
}
function Rg(jj, kj) {
var lj = jj.W, mj = jj.H, nj = jj.E, oj = ja("caixa", "Caixa embutida", h), pj = ja("placa", "Placa de acionamento", d);
Q(oj.m, { x0: -lj / 2, x1: lj / 2, y0: 0, y1: mj, z0: -nj * 0.92, z1: -0.005, r: 0.006, rad: 0.02 }, kj);
var qj = mj * 0.69;
R(pj.m, { x0: -lj * 0.36, x1: lj * 0.36, y0: qj - mj * 0.14, y1: qj + mj * 0.14, z0: -0.006, z1: nj * 0.08, r: 0.003, rad: 0.012 }, kj);
var rj = ja("botoes", "Botões (descarga menor e maior)", f);
R(rj.m, { x0: -lj * 0.3, x1: -0.004, y0: qj - mj * 0.1, y1: qj + mj * 0.1, z0: nj * 0.06, z1: nj * 0.1, r: 0.002, rad: 0.008 }, kj);
R(rj.m, { x0: 0.004, x1: lj * 0.3, y0: qj - mj * 0.1, y1: qj + mj * 0.1, z0: nj * 0.06, z1: nj * 0.1, r: 0.002, rad: 0.008 }, kj);
return [oj, pj, rj];
}
function Sg(jj, kj, lj, mj, nj, oj) {
var pj = ja("porta-grelha", "Porta-grelha", f), qj = ja("grelha", "Grelha", oj ? k : e), rj = ja("fendas", "Fendas da grelha", g), sj = kj / 2;
if (oj) { rj = null; }
if (lj) {
T(pj.m, [[sj * 0.86, -0.004], [sj, -0.004], [sj, mj + 0.002], [sj * 0.97, mj + 0.004], [sj * 0.86, mj + 0.004]], nj.N, { c: [0, 0, 0], fechado: false });
T(qj.m, [[sj * 0.86, 0], [sj * 0.86, mj + 0.003], [0, mj + 0.0035]], nj.N, { c: [0, 0, 0] });
if (!oj) [0.25, 0.45, 0.65].forEach(function (zj) { T(rj.m, [[sj * zj, mj + 0.0032], [sj * (zj + 0.08), mj + 0.0032], [sj * (zj + 0.08), mj + 0.0042], [sj * zj, mj + 0.0042]], nj.N, { fechado: true }); });
} else {
Q(pj.m, { x0: -sj, x1: sj, y0: -0.004, y1: mj + 0.004, z0: -sj, z1: sj, r: 0.002, rad: 0.006 }, nj);
Q(qj.m, { x0: -sj * 0.86, x1: sj * 0.86, y0: mj + 0.002, y1: mj + 0.0045, z0: -sj * 0.86, z1: sj * 0.86, r: 0.0008, rad: 0.004 }, nj);
var tj = 6, uj, vj, wj = sj * 1.6 / tj;
for (uj = 0; uj < tj && !oj; uj++) for (vj = 0; vj < tj; vj++) {
if ((uj === 0 || uj === tj - 1) && (vj === 0 || vj === tj - 1)) continue;
var xj = -sj * 0.8 + wj * (uj + 0.5), yj = -sj * 0.8 + wj * (vj + 0.5);
Q(rj.m, { x0: xj - wj * 0.3, x1: xj + wj * 0.3, y0: mj + 0.0042, y1: mj + 0.0052, z0: yj - wj * 0.3, z1: yj + wj * 0.3, r: 0, rad: wj * 0.12 }, { k: 1, kv: 0 });
}
}
jj.push(pj, qj); if (rj) jj.push(rj);
}
function Tg(jj, kj) {
var lj = [], mj;
for (mj = 0; mj < 12 && jj["b" + mj + "p"] != null; mj++) {
if (!(jj["b" + mj + "v"] > 0.5)) continue;
var nj = jj["b" + mj + "k"] == null ? true : jj["b" + mj + "k"] > 0.5;
lj.push({ i: mj, cabe: nj, papel: jj["b" + mj + "p"] > 1.5 ? "saida" : "entrada", x: jj["b" + mj + "x"], y: jj["b" + mj + "y"], z: jj["b" + mj + "z"], dir: [jj["b" + mj + "dx"], jj["b" + mj + "dy"], jj["b" + mj + "dz"]], dn: jj["b" + mj + "n"] });
}
if (!kj && lj.some(function (oj) { return !oj.cabe; })) return [];
return lj;
}
function Ug(jj, kj) { return jj.filter(function (lj) { return lj.papel === kj; })[0] || null; }
function Vg(jj) {
var kj = {}, lj; Object.keys(jj).forEach(function (mj) { kj[mj] = jj[mj]; });
for (lj = 0; lj < 12; lj++) if (kj["b" + lj + "y"] != null) kj["b" + lj + "y"] = jj["b" + lj + "y"] + (jj.Pl || 0);
kj.Pl = 0; return kj;
}
function Wg(jj, kj, lj) {
var mj = Math.hypot(kj.dir[0], kj.dir[2]); if (mj < 0.5) return;
var nj = (kj.dn > 0 ? kj.dn : 40) / 2000 + 0.002;
T(jj, [[nj, -0.030], [nj, -0.010], [nj + 0.003, -0.008], [nj + 0.003, 0]], lj.n, { c: [kj.x, kj.y, kj.z], eixo: [kj.dir[0] / mj, 0, kj.dir[2] / mj] });
}
var Xg = { corpo: "Branco", grelha: "Metal cromado acetinado", fenda: j, sifao: "Branco" };
function Yg(jj, kj, lj, mj, nj, oj, pj) {
var qj = a.HidGeo || (typeof require === "function" ? (function () { try { return require("./biminstgeo.js"); } catch (uj) { return null; } })() : null);
if (!qj || !qj.peca) throw new Error("HidGeo.peca indisponível (js/biminstgeo.js)");
var rj = a.HidBocas || (typeof require === "function" ? (function () { try { return require("./hidbocas.js"); } catch (uj) { return null; } })() : null), sj = null;
if ((!nj || !pj) && rj && rj.bocas && jj === "caixa_sifonada") { try { sj = rj.bocas({ instalacoes: {} }, { peca: jj, dn: kj, x: 0, y: 0, z: 0, rotY: 0 }).filter(function (uj) { return uj.papel === "entrada"; }).map(function (uj) { return { dir: [uj.dir.x, 0, uj.dir.z], y: uj.y }; }); } catch (uj) { sj = null; } }
var tj = qj.peca({ peca: jj, dn: kj, x: 0, y: 0, z: 0, rebaixo: mj > 0 ? mj : undefined }, [], { lod: lj && lj.N <= 20 ? "longe" : "perto", entradasFicha: sj,
bocasFicha: nj ? nj.map(function (uj) { return { pos: [uj.x, uj.y, uj.z], dir: [uj.dir[0], 0, uj.dir[2]], dn: uj.dn, papel: uj.papel }; }) : undefined, diam: oj > 0 ? oj * 1000 : undefined }); if (!tj) throw new Error("sem cotas da ficha para " + jj + " " + kj);
return tj.partes.filter(function (uj) { return uj.malha.idx.length; }).map(function (uj, vj) {
var wj = ja(uj.papel + "-" + vj, uj.papel, Xg[uj.papel] || i, false); wj.m.v = uj.malha.pos.slice(); wj.m.f = uj.malha.idx.slice(); return wj;
});
}
function Zg(jj, kj) {
var lj = Tg(jj, true), mj = lj.filter(function (zj) { return zj.papel === "entrada"; }), nj = lj.filter(function (zj) { return zj.papel === "saida"; });
var oj = lj.length > 0 && lj.every(function (zj) { return zj.cabe; }), pj = oj && mj.length > 0, qj = oj && nj.length > 0;
var rj = (pj ? mj : []).concat(qj ? nj : []);
if (jj.pf > 0.5) return Yg("caixa_sifonada", Math.round(jj.W * 1000) + "x" + Math.round(jj.H * 1000) + "x" + Math.round(jj.dn), kj, jj.Pl || 0, rj.length ? rj : null, rj.length ? jj.dc : 0, pj);
if (jj.Pl > 0.001) return Oh(Zg(Vg(jj), kj), jj.Pl, 0, kj, { fica: { grelha: 1, "porta-grelha": 1, fendas: 1 }, raio: Math.min(jj.W, jj.P) * 0.47, cor: i });
var sj = jj.W, tj = jj.P, uj = jj.H, vj = Math.min(sj, tj), wj = [], xj = ja("corpo", "Corpo", i, false), yj = jj.dc > 0 && rj.length ? jj.dc / vj : 1;
T(xj.m, [[vj * 0.42 * yj, -uj], [vj * 0.46 * yj, -uj + 0.01], [vj * 0.47 * yj, -0.02], [vj * 0.49 * yj, -0.006], [vj * 0.49 * yj, -0.004]], kj.N, { c: [0, 0, 0] });
rj.forEach(function (zj) { Wg(xj.m, zj, kj); });
if (!pj) T(xj.m, [[0.021, 0], [0.021, vj * 0.06]], kj.n, { c: [-vj / 2 + vj * 0.06, -0.026, 0], eixo: [-1, 0, 0] });
if (!qj) T(xj.m, [[0.027, 0], [0.027, vj * 0.14]], kj.n, { c: [vj * 0.36, -uj + 0.027, 0], eixo: [1, 0, 0] });
wj.push(xj);
Sg(wj, vj, false, 0, kj);
return wj;
}
var _g = "PVC cinza Amanco";
function $g(jj, kj, lj, mj) {
var nj, oj = kj.length, pj = jj.v.length / 3;
for (nj = 0; nj < oj; nj++) {
var qj = kj[Math.max(0, nj - 1)], rj = kj[Math.min(oj - 1, nj + 1)], sj = rj[0] - qj[0], tj = rj[1] - qj[1], uj = Math.hypot(sj, tj) || 1, vj = lj * (nj === 0 || nj === oj - 1 ? 0.25 : 0.5), wj = -tj / uj * vj, xj = sj / uj * vj;
jj.v.push(kj[nj][0] + wj, mj, kj[nj][1] + xj, kj[nj][0] - wj, mj, kj[nj][1] - xj);
}
for (nj = 0; nj < oj - 1; nj++) { var yj = pj + 2 * nj; jj.f.push(yj, yj + 2, yj + 1, yj + 1, yj + 2, yj + 3); }
}
function ah(jj, kj, lj, mj) {
var nj = jj.v.length / 3, oj = jj.f.length, pj = kj.length, qj;
$g(jj, kj, lj, mj);
for (qj = 0; qj < 2 * pj; qj++) jj.v.push(jj.v[3 * (nj + qj)], mj - 0.001, jj.v[3 * (nj + qj) + 2]);
var rj = jj.f.length, sj = 2 * pj;
for (qj = oj; qj < rj; qj += 3) jj.f.push(jj.f[qj] + sj, jj.f[qj + 2] + sj, jj.f[qj + 1] + sj);
function tj(uj, vj) { jj.f.push(uj, uj + sj, vj, vj, uj + sj, vj + sj); }
for (qj = 0; qj < pj - 1; qj++) { tj(nj + 2 * qj, nj + 2 * qj + 2); tj(nj + 2 * qj + 3, nj + 2 * qj + 1); }
tj(nj + 1, nj); tj(nj + 2 * pj - 2, nj + 2 * pj - 1);
J(jj, oj);
}
function bh(jj, kj) {
var lj = jj.D, mj = jj.H, nj = lj / 2, oj = !(jj.quadrado > 0.5), pj = jj.cz > 0.5 ? _g : i, qj = [], rj, sj;
var tj = ja("corpo", "Corpo", pj), uj = ja("bocal", "Bocal de saída (DN 40)", pj), vj = ja("boca", "Interior do bocal", g),
wj = ja("porta-grelha", "Aro da grelha", pj), xj = ja("grelha", "Grelha", jj.al > 0.5 ? "Alumínio" : f), yj = ja("fendas", "Fendas da grelha", g);
var zj = nj * 0.94, Aj = 0.019, Bj = 0.017, Cj = -jj.Se;
if (oj) {
T(tj.m, [[zj * 0.9, -mj], [zj * 0.97, -mj + 0.003], [zj, -mj + 0.008], [zj, -0.006]], kj.N, { c: [0, 0, 0] });
T(wj.m, [[zj, -0.007], [nj * 0.983, -0.006], [nj * 0.983, 0.0012], [nj * 0.95, 0.0016], [nj * 0.93, 0.0012]], kj.N, { c: [0, 0, 0], fechado: false });
T(xj.m, [[nj * 0.93, 0], [nj * 0.93, 0.0022], [0, 0.0026]], kj.N, { c: [0, 0, 0] });
} else {
Q(tj.m, { x0: -zj, x1: zj, y0: -mj, y1: -0.006, z0: -zj, z1: zj, r: 0.004, rad: 0.008 }, kj);
Q(wj.m, { x0: -nj * 0.983, x1: nj * 0.983, y0: -0.007, y1: 0.0012, z0: -nj * 0.983, z1: nj * 0.983, r: 0.0012, rad: 0.006 }, kj);
Q(xj.m, { x0: -nj * 0.92, x1: nj * 0.92, y0: 0, y1: 0.0026, z0: -nj * 0.92, z1: nj * 0.92, r: 0.0006, rad: 0.004 }, kj);
}
var Dj = zj - 0.006, Ej = jj.Sx - Dj;
T(uj.m, [[Aj + 0.0012, 0], [Aj + 0.0012, 0.007], [Aj, 0.0085], [Aj, Ej], [Bj, Ej], [Bj, 0.006]], kj.N, { c: [Dj, Cj, 0], eixo: [1, 0, 0], fechado: false });
T(vj.m, [[0, 0.0072], [Bj, 0.0072], [Bj, 0.008], [0, 0.008]], kj.N, { c: [Dj, Cj, 0], eixo: [1, 0, 0] });
var Fj = 0.0029;
if (jj.al > 0.5) {
var Gj = nj * 0.42, Hj = nj * 0.2;
[[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (Nj) {
var Oj = Nj[0] * Nj[1], Pj = Nj[0] * Gj, Qj = Nj[1] * Gj;
for (sj = -1; sj <= 1; sj++) {
var Rj = nj * (sj ? 0.3 : 0.44), Sj = Pj + sj * Hj * 0.707, Tj = Qj - Oj * sj * Hj * 0.707;
ah(yj.m, [[Sj - Rj * 0.707, Tj - Oj * Rj * 0.707], [Sj, Tj], [Sj + Rj * 0.707, Tj + Oj * Rj * 0.707]], nj * 0.105, Fj);
}
});
} else {
for (rj = 0; rj < 10; rj++) {
var Ij = [], Jj = b * rj / 10;
for (sj = 0; sj <= 6; sj++) { var Kj = sj / 6, Lj = nj * (0.2 + 0.54 * Kj), Mj = Jj + 1.0 * Kj * Kj; Ij.push([Lj * Math.cos(Mj), Lj * Math.sin(Mj)]); }
ah(yj.m, Ij, nj * 0.14, Fj);
}
}
qj.push(tj, uj, vj, wj, xj, yj);
return qj;
}
function ch(jj, kj) {
var lj = jj.L, mj = jj.W, nj = jj.H, oj = jj.Hs, pj = Math.round(u(jj.des, 1)), qj = [], rj, sj;
var tj = pj === 1 || pj === 5 ? f : (pj === 2 ? "PVC cinza tigre" : "Cinza claro"), uj = pj === 5 ? 0.0505 : 0.041, vj = jj.sp > 0.5 ? lj / 2 - 0.05 : 0;
function wj(Pj, Qj, Rj) { var Sj = ja(Pj, Qj, Rj); qj.push(Sj); return Sj.m; }
function xj(Pj, Qj, Rj, Sj) { return P(O(Pj, 0, (Qj + Rj) / 2, Sj / 2, (Rj - Qj) / 2, 0.003, 1), "x"); }
var yj = wj("corpo", "Canal com caimento", tj), zj = wj("aba", "Aba do canal", tj);
var Aj = -nj + 0.01 * Math.max(Math.abs(-lj / 2 - vj), Math.abs(lj / 2 - vj));
L(yj, [xj(-lj / 2 + 0.006, Aj, -0.0084, uj), xj(vj, -nj, -0.0084, uj), xj(lj / 2 - 0.006, Aj, -0.0084, uj)]);
var Bj = -0.0084, Cj = pj === 5 ? 0.0545 : 0.052, Dj = (mj - Cj) / 2;
[-1, 1].forEach(function (Pj) {
Q(zj, { x0: -lj / 2, x1: lj / 2, y0: Bj - 0.0022, y1: Bj, z0: Pj > 0 ? Cj / 2 - 0.0015 : -mj / 2, z1: Pj > 0 ? mj / 2 : -Cj / 2 + 0.0015, r: 0, rad: 0.001 }, kj);
Q(zj, { x0: Pj > 0 ? lj / 2 - 0.008 : -lj / 2, x1: Pj > 0 ? lj / 2 : -lj / 2 + 0.008, y0: Bj - 0.0023, y1: Bj + 0.0001, z0: -mj / 2 + 0.001, z1: mj / 2 - 0.001, r: 0, rad: 0.001 }, kj);
Q(zj, { x0: -lj / 2 + 0.006, x1: lj / 2 - 0.006, y0: Bj - 0.001, y1: -0.0002, z0: Pj * Cj / 2 - (Pj > 0 ? 0.002 : 0), z1: Pj * Cj / 2 + (Pj > 0 ? 0 : 0.002), r: 0, rad: 0.0005 }, kj);
Q(zj, { x0: Pj * (lj / 2 - 0.006) - (Pj > 0 ? 0.002 : 0), x1: Pj * (lj / 2 - 0.006) + (Pj > 0 ? 0 : 0.002), y0: Bj - 0.001, y1: -0.0002, z0: -Cj / 2, z1: Cj / 2, r: 0, rad: 0.0005 }, kj);
});
var Ej = wj("saida", "Saída DN 40 (bolsa)", tj);
T(Ej, [[0.0185, 0, 1], [0.022, 0, 1], [0.022, oj, 1], [0.0185, oj, 1], [0.0185, 0.002]], kj.N, { c: [vj, -nj - oj, 0] });
T(Ej, [[0.028, 0, 1], [0.028, 0.004, 1], [0.019, 0.006]], kj.N, { c: [vj, -nj - 0.003, 0] });
if (pj === 5) {
var Fj = wj("grelha", "Bandeja que recebe o piso", f), Gj = lj - 0.016, Hj = uj;
Q(Fj, { x0: -Gj / 2, x1: Gj / 2, y0: -0.012, y1: -0.0095, z0: -Hj / 2, z1: Hj / 2, r: 0.0005, rad: 0.001 }, kj);
[-1, 1].forEach(function (Pj) {
Q(Fj, { x0: -Gj / 2, x1: Gj / 2, y0: -0.012, y1: 0, z0: Pj * Hj / 2 - 0.0015, z1: Pj * Hj / 2 + 0.0015, r: 0, rad: 0.0005 }, kj);
Q(Fj, { x0: Pj * Gj / 2 - 0.0015, x1: Pj * Gj / 2 + 0.0015, y0: -0.012, y1: 0, z0: -Hj / 2, z1: Hj / 2, r: 0, rad: 0.0005 }, kj);
});
} else if (pj === 4) {
var Ij = wj("grelha", "Grelha lisa de inox", "Inox");
Q(Ij, { x0: -lj / 2 + 0.008, x1: lj / 2 - 0.008, y0: -0.006, y1: 0, z0: -0.02175, z1: 0.02175, r: 0.001, rad: 0.0015 }, kj);
} else {
var Jj = wj("grelha", "Grelha de fendas em onda", pj === 1 ? f : (pj === 2 ? "PVC cinza tigre" : "Metal cromado"));
Q(Jj, { x0: -lj / 2 + 0.008, x1: lj / 2 - 0.008, y0: -0.0115, y1: -0.0006, z0: -0.024, z1: 0.024, r: 0.0008, rad: 0.002 }, kj);
var Kj = wj("fendas", "Fendas da grelha", pj === 1 ? "Cinza escuro" : g), Lj = Math.max(8, Math.round((lj - 0.04) / 0.016)), Mj = (lj - 0.04) / Lj;
for (rj = 0; rj < Lj; rj++) {
var Nj = -lj / 2 + 0.02 + Mj * (rj + 0.5), Oj = [];
for (sj = 0; sj <= 3; sj++) Oj.push([Nj + (sj % 2 ? 0.0028 : -0.0028), -0.0012, -0.018 + 0.012 * sj]);
W(Kj, Oj, 0.0012, 4, { rc: 0, arco: 1 });
}
}
return qj;
}
function dh(jj, kj) {
if (jj.lat > 0.5) return bh(jj, kj);
var lj = jj.D, mj = jj.H, nj = [], oj = ja("corpo", "Corpo", i);
T(oj.m, [[lj * 0.18, -mj], [lj * 0.2, -mj + 0.004], [lj * 0.36, -mj * 0.55], [lj * 0.44, -0.012], [lj * 0.47, -0.004]], kj.N, { c: [0, 0, 0] });
nj.push(oj);
Sg(nj, lj, !(jj.quadrado > 0.5), 0, kj, jj.oculto > 0.5);
return nj;
}
var eh = "Plástico preto";
function fh() { if (a.HidRaloFoto) return a.HidRaloFoto; if (typeof require === "function") { try { return require("./hidralofoto.js"); } catch (jj) {} } return null; }
function gh(jj) { return jj && jj.N <= 12 ? 2 : jj && jj.N <= 20 ? 1 : 0; }
function hh(jj, kj) { var lj = {}; Object.keys(kj).forEach(function (mj) { lj[mj] = u(jj[kj[mj]], 0) * 1000; }); return lj; }
function ih(jj) { return jj === 3 ? "Inox" : "Polietileno branco Tigre"; }
function jh(jj, kj, lj, mj, nj, oj, pj, qj, rj, sj, tj, uj) { var vj = fh().grelha({ lado: kj, ct: lj, esp: mj, red: nj, des: oj, y: 0, nivel: qj, giro: rj, kf: sj, kt: tj, quina: uj }); Lh(jj, "grelha", "Grelha", pj, vj.placa); Lh(jj, "logo", "Marca em relevo", pj, vj.logo); }
function kh(jj, kj) {
var lj = [], mj = Math.round(u(jj.des, 1)), nj = hh(jj, { lado: "lado", ct: "ct", esp: "esp", enc: "enc" }), oj; nj.red = jj.red > 0.5; nj.des = mj; nj.nivel = gh(kj);
oj = fh().grelha(nj); Lh(lj, "grelha", mj === 0 ? "Tampa cega" : "Grelha", "@", oj.placa); Lh(lj, "logo", "Marca em relevo", "@", oj.logo); return lj;
}
function lh(jj, kj) {
var lj = [], mj = hh(jj, { aba: "aba", boca: "boca", ct: "ct", esp: "esp" }); mj.tipo = Math.round(u(jj.tipo, 1)); mj.nivel = gh(kj);
Lh(lj, "porta-grelha", "Porta-grelha", "@", fh().portaGrelha(mj)); return lj;
}
var mh = 0.26, nh = [1.15, 1.3];
function oh(jj, kj) {
var lj = [], mj = Math.round(u(jj.forma, 1)), nj = Math.round(u(jj.g, 0)), oj = gh(kj), pj = hh(jj, { alt: "alt", boca: "boca", ext: "ext", colar: "colar", bolsa: "bolsa", d: "d", borda: "borda", saliencia: "saliencia", corpo: "corpo" }), qj, rj = nj === 3 ? 3 : 1; pj.nivel = oj;
if (mj === 1 || mj === 2) {
if (mj === 1) { pj.bocal = pj.ext * mh; pj.posta = nj > 0; }
qj = mj === 1 ? fh().raloConico(pj) : fh().raloCilindrico(pj);
Lh(lj, "corpo", "Corpo do ralo", "@", qj.corpo); Lh(lj, "sino", "Sino do sifão", "@", qj.sino);
if (qj.bocal) { Lh(lj, "bocal", "Bocal de saída", "@", qj.bocal); lj[lj.length - 1].acessorio = true; }
if (nj) jh(lj, pj.boca - 0.6, 9, 4, true, rj, ih(nj), oj, 0, 0, 0, mj === 1 ? nh : null);
} else if (mj === 3) {
pj.ys = -pj.alt + pj.d / 2 + 4; qj = fh().raloQuadrado(pj);
Lh(lj, "corpo", "Corpo do ralo", "@", qj.corpo); Lh(lj, "saida", "Saída lateral", "@", qj.saida);
if (nj) jh(lj, pj.boca - 0.4, 8.5, 3.5, false, rj, ih(nj), oj, 1, 0.93, 0.5);
} else {
var sj = null; if (nj) { sj = fh().portaGrelha({ tipo: 1, aba: 107, boca: 97.5, ct: 21.5, esp: 6.5, posta: true, nivel: oj }); }
pj.x = -pj.boca * 0.38; pj.aba = 6.5; qj = fh().raloArticulado(pj);
Lh(lj, "corpo", "Corpo do ralo", "@", qj.corpo); Lh(lj, "curva", "Saída articulada", "@", qj.curva); Lh(lj, "porta-grelha", "Porta-grelha", "@", sj);
if (nj) jh(lj, 96.9, 9, 4, true, rj, ih(nj), oj, 0, 0, 0, nh);
}
return lj;
}
var ph = [-90, -45, 0, 45, 90];
function qh(jj, kj) {
var lj = [], mj = gh(kj), nj = Math.round(u(jj.g, 0)), oj = hh(jj, { diam: "diam", alt: "alt", d1: "d1", d2: "d2" }), pj = jj.red > 0.5, qj; oj.nivel = mj;
oj.topo = nj ? jj.pesp * 1000 : 0;
oj.saida = { r: oj.diam / 2 + 36, y: -oj.alt + jj.hs * 1000, eixo: [-1, 0, 0] };
oj.entradas = ph.map(function (rj) { var sj = rj * Math.PI / 180; return { r: oj.diam / 2 + 22, y: -oj.alt + jj.he * 1000, eixo: [Math.cos(sj), 0, Math.sin(sj)] }; });
qj = fh().girafacil(oj);
Lh(lj, "corpo", "Corpo da caixa", "@", qj.corpo); Lh(lj, "saida", "Bolsa de saída", "@", qj.saida); Lh(lj, "entradas", "Entradas DN 40", "@", qj.entradas); Lh(lj, "sifao", "Sifão removível (interno)", "Polipropileno branco", qj.sifao);
if (nj) {
Lh(lj, "porta-grelha", "Porta-grelha", "@", fh().portaGrelha({ tipo: pj ? 1 : 3, aba: jj.paba * 1000, boca: jj.pboca * 1000, ct: jj.pct * 1000, esp: jj.pesp * 1000, nivel: mj }));
jh(lj, jj.lado * 1000, jj.ct * 1000, jj.esp * 1000, pj, nj === 3 ? 3 : 1, ih(nj), mj);
}
return lj;
}
function rh(jj, kj) {
var lj = [], mj = hh(jj, { diam: "diam", larg: "larg", alt: "alt" }), nj; mj.nivel = gh(kj); nj = fh().antiespuma(mj);
Lh(lj, "aro", "Aro", "@", nj.aro); Lh(lj, "placa", "Placa com grelha", "Polipropileno cinza claro", nj.placa); Lh(lj, "bico", "Bico sifonado", "@", nj.bico); return lj;
}
function sh(jj, kj) {
var lj = [], mj = hh(jj, { aba: "aba", bolsa: "bolsa", ext: "ext", ct: "ct", acima: "acima" }), nj; mj.nivel = gh(kj); nj = fh().antiInfiltracao(mj);
Lh(lj, "corpo", "Aba com bolsa e ponta", "@", nj.corpo); Lh(lj, "cruz", "Travas internas", eh, nj.cruz); return lj;
}
function th(jj, kj) {
var lj = [], mj = hh(jj, { diam: "diam", alt: "alt", h2: "h2" }), nj; mj.nivel = gh(kj); nj = fh().luvaFixadores(mj);
Lh(lj, "corpo", "Luva", "@", nj.corpo); Lh(lj, "orelhas", "Fixadores", "@", nj.orelhas); return lj;
}
function uh(jj, kj) { var lj = [], mj = hh(jj, { ext: "ext", parede: "parede", alt: "alt" }); mj.nivel = gh(kj); Lh(lj, "corpo", "Prolongamento", "@", fh().prolongamento(mj).corpo); return lj; }
function vh(jj, kj) { var lj = [], mj = hh(jj, { diam: "diam", d1: "d1", alt: "alt", h1: "h1" }); mj.nivel = gh(kj); Lh(lj, "corpo", "Adaptador", "@", fh().adaptadorLinear(mj).corpo); return lj; }
function wh(jj, kj) {
var lj = ja("alavanca", "Alavanca e cubo", "@"), mj = jj.e, nj = Math.max(8, Math.round(kj.N / 8) * 4);
function oj(qj, rj, sj, tj) {
var uj = [], vj, wj, xj, yj;
for (vj = 0; vj < nj; vj++) { wj = b * vj / nj; xj = Math.cos(wj); yj = Math.sin(wj); uj.push([qj, rj + sj * (yj < 0 ? -1 : 1) * Math.pow(Math.abs(yj), 0.5), tj * (xj < 0 ? -1 : 1) * Math.pow(Math.abs(xj), 0.5)]); }
return M(uj, true);
}
var pj = jj.y + mj / 2;
L(lj.m, [oj(jj.xa, pj, mj / 2, jj.wa), oj(jj.xm, pj, mj / 2, jj.wa), oj(jj.xb - mj * 1.2, pj, mj / 2, jj.wb), oj(jj.xb - mj, jj.y, mj, jj.wb), oj(jj.xb, jj.y, mj, jj.wb * 0.6)]);
T(lj.m, [[jj.rh, jj.y - mj, 1], [jj.rh, jj.y + mj * 0.8, 1], [jj.rh * 0.8, jj.y + mj]], nj + 4, { c: [jj.xv, 0, 0] });
return [lj];
}
function xh(jj, kj) {
var lj = jj.D, mj = jj.H, nj = lj / 2, oj = [], pj = ja("corpo", "Corpo", i), qj = ja("tampa", "Tampa", k), rj = kj.N;
var sj = [[nj * 0.97, -mj], [nj, -mj + 0.01]];
for (var tj = 1; tj <= 4; tj++) { var uj = -mj + (mj - 0.03) * tj / 5; sj.push([nj, uj - 0.012], [nj * 1.0, uj - 0.006], [nj * 0.985, uj]); }
sj.push([nj * 0.985, -0.03], [nj, -0.02]);
T(pj.m, sj, rj, { c: [0, 0, 0] });
T(qj.m, [[nj * 0.99, -0.02], [nj * 0.99, -0.004], [nj * 0.95, 0], [0, 0.002]], rj, { c: [0, 0, 0] });
Q(qj.m, { x0: -nj * 0.3, x1: nj * 0.3, y0: 0, y1: 0.012, z0: -0.008, z1: 0.008, r: 0.004, rad: 0.006 }, kj);
[0.45, 0.75].forEach(function (vj) { T(qj.m, [[nj * vj, 0], [nj * (vj + 0.03), 0], [nj * (vj + 0.03), 0.003], [nj * vj, 0.003]], rj, { c: [0, 0.0005, 0], fechado: true }); });
oj.push(pj, qj);
return oj;
}
var yh = ["registro_gaveta", "registro_esfera", "registro_pressao", "valvula_retencao"];
var zh = [[["bruto", "latao"], ["acabamento", "latao"]],
[["soldavel", "pvc_soldavel"], ["roscavel", "pvc_roscavel"], ["borboleta", "pvc_roscavel"]],
[["soldavel", "pvc_soldavel"], ["roscavel", "pvc_roscavel"], ["bruto", "latao"], ["acabamento", "latao"]],
[["bronze", "bronze"], ["pe_crivo", "bronze"], ["pvc", "pvc_soldavel"]]];
var Ah = { vedacaoVermelha: "Vermelho", corpoBranco: f, cromadoAcetinado: "Metal cromado acetinado", fenda: j, latao: l, latao_fundido: l, volantePreto: "Preto", corpo: i, cromado: "Metal cromado", volante: "Vermelho", volanteAmarelo: "Amarelo", adaptador: q, corpoRegistro: "PVC marrom polido", alavanca: "Alavanca laranja" };
function Bh(jj, kj) {
var lj = kj && kj.N <= 12 ? 2 : (kj && kj.N <= 20 ? 1 : 0);
var mj = a.HidGeo || (typeof require === "function" ? (function () { try { return require("./biminstgeo.js"); } catch (sj) { return null; } })() : null);
mj = (a.HidGeo || mj);
if (!mj || !mj.registro) throw new Error("HidGeo.registro indisponível (js/biminstgeo.js)");
var nj = Math.round(jj.ac), oj = Math.round(jj.vi), pj = (zh[nj] || [])[oj];
if (!pj) throw new Error("variante " + oj + " inexistente em " + yh[nj]);
var qj = mj.registro({ centro: [0, 0, 0], dir: [1, 0, 0], comprimento: jj.C, dn: jj.DN, material: "pvc_soldavel", variante: pj[0], acessorio: yh[nj], varMaterial: pj[1], base: true }, { lod: lj ? "longe" : "perto", frente: [0, 1, 0] });
var rj = qj.partes || [];
if (lj === 2 && rj.length > 1) {
rj = [rj.reduce(function (sj, tj) { return tj.malha.idx.length > sj.malha.idx.length ? tj : sj; })];
}
return rj.map(function (sj, tj) {
var uj = ja(sj.papel + (tj ? "-" + tj : ""), sj.papel, Ah[sj.acab || sj.papel] || i, false);
uj.m.v = sj.malha.pos.slice(); uj.m.f = sj.malha.idx.slice(); if (sj.acab && Kh()) uj.foto = true;
if (sj.papel === "marca" && sj.texto && sj.malha.uv) { uj.nome = "Gravação " + sj.texto; uj.material = "gravação " + sj.texto; uj.acessorio = true; uj.marca = { texto: sj.texto, cor: sj.cor || "#1a1a1a", aspecto: sj.aspecto }; uj.m.uv = sj.malha.uv.slice(); }
return uj;
});
}
function Ch(jj, kj, lj, mj, nj, oj, pj) { W(jj, [[kj, mj, nj], [lj, mj, nj]], oj, Math.max(8, pj), { rc: 0 }); }
function Dh(jj, kj, lj, mj, nj, oj, pj) { W(jj, [[kj, lj, mj], [kj, lj, nj]], oj, Math.max(8, pj), { rc: 0 }); }
function Eh(jj, kj, lj, mj, nj) {
Q(jj.m, { x0: -kj / 2, x1: kj / 2, y0: -lj, y1: -0.006, z0: -kj / 2, z1: kj / 2, r: 0.006, rad: 0.014 }, mj);
Q(jj.m, { x0: -kj * 0.44, x1: kj * 0.44, y0: -0.007, y1: 0, z0: -kj * 0.44, z1: kj * 0.44, r: 0.002, rad: 0.01 }, mj);
if (nj) for (var oj = 1; oj <= 5; oj++) { var pj = -kj * 0.44 + kj * 0.88 * oj / 6; Q(jj.m, { x0: -kj * 0.4, x1: kj * 0.4, y0: 0, y1: 0.004, z0: pj - 0.004, z1: pj + 0.004, r: 0.001, rad: 0.002 }, mj); }
}
function Fh(jj, kj, lj, mj, nj, oj) {
var pj = [[kj * 0.97, mj], [kj, mj + 0.01]], qj;
for (qj = 1; qj <= oj; qj++) { var rj = mj + (lj - mj - 0.03) * qj / (oj + 1); pj.push([kj, rj - 0.01], [kj * 1.012, rj - 0.005], [kj, rj]); }
pj.push([kj, lj - 0.02], [kj * 1.05, lj - 0.014], [kj * 1.05, lj]);
T(jj.m, pj, nj, { c: [0, 0, 0] });
}
var Gh = "PVC cinza Tigre", Hh = "Tampa preta Tigre", Ih = "Sombra da peça";
function Jh() { if (a.HidCaixaFoto) return a.HidCaixaFoto; if (typeof require === "function") { try { return require("./hidcaixafoto.js"); } catch (jj) {} } return null; }
function Kh() { if (a.HidPecaFoto) return a.HidPecaFoto; if (typeof require === "function") { try { return require("./hidpecafoto.js"); } catch (jj) {} } return null; }
function Lh(jj, kj, lj, mj, nj, oj) {
if (!nj || !nj.f.length) return;
var pj = ja(kj, lj, mj), qj = Kh().vincar(nj, oj || 34); pj.m.v = qj.pos; pj.m.f = qj.idx; pj.foto = true; pj.luz = qj.luz; jj.push(pj);
}
function Mh(jj, kj, lj, mj, nj, oj, pj, qj) {
var rj = Jh().tampa({ lado: kj * 1000, aba: mj * 1000, esp: lj * 1000, Rcol: nj * 500 - 4.9, nervuras: oj, nivel: pj, girada: qj, sulco: oj < 8 ? 1.5 : 1 });
Lh(jj, "porta-tampa", "Porta-tampa", Gh, rj.porta); Lh(jj, "tampa", "Tampa reforçada", Hh, rj.tampa); Lh(jj, "sulcos", "Sulcos da tampa", Ih, rj.sulcos);
}
function Nh(jj, kj, lj, mj) {
var nj = jj ? Math.sqrt(jj.dir[0] * jj.dir[0] + jj.dir[2] * jj.dir[2]) : 0;
if (!jj || nj < 0.5) return { papel: kj, dn: lj, ponta: x(mj, 1000), eixo: B([mj[0], 0, mj[2]]) };
return { papel: kj, dn: jj.dn > 0 ? jj.dn : lj, ponta: [jj.x * 1000, jj.y * 1000, jj.z * 1000], eixo: [jj.dir[0] / nj, 0, jj.dir[2] / nj] };
}
function Oh(jj, kj, lj, mj, nj) {
if (!(kj > 0.001)) return jj;
nj = nj || {};
var oj = nj.fica || { tampa: 1, "porta-tampa": 1, sulcos: 1, logo: 1 };
jj.forEach(function (tj) { if (oj[tj.id] || !tj.m || !tj.m.v) return; for (var uj = 1; uj < tj.m.v.length; uj += 3) tj.m.v[uj] -= kj; });
var pj = ja("prolongador", nj.raio ? "Prolongador" : "Prolongador DN 300", nj.cor || Gh), qj = nj.raio || 0.307 / 2, rj = -lj - kj - 0.03, sj = -lj + (nj.raio ? -0.004 : 0.005);
T(pj.m, [[qj * 0.96, rj], [qj * 1.03, rj], [qj * 1.03, rj + 0.05], [qj, rj + 0.06], [qj, sj], [qj * 0.96, sj]], mj.N, { c: [0, 0, 0], fechado: true });
jj.push(pj);
return jj;
}
function Ph(jj, kj, lj, mj, nj, oj) {
if (!kj || Math.abs(kj.dir[0]) < 0.7) return false;
var pj = kj.dir[0] > 0 ? 1 : -1, qj = ((kj.dn > 0 ? kj.dn : mj) + 14) / 2000;
lj = Math.max(lj, oj - Math.abs(kj.x));
Ch(jj, pj > 0 ? kj.x - 0.04 : kj.x - lj, pj > 0 ? kj.x + lj : kj.x + 0.04, kj.y, kj.z, qj, nj);
return true;
}
var Qh = "PVC bege Amanco", Rh = "Tampa bege Amanco";
function Sh(jj, kj, lj, mj, nj, oj) {
var pj = 0.006;
T(jj, [[0, mj], [kj * 0.93, mj], [kj * 0.985, mj + 0.012], [kj, mj + 0.03], [kj, nj - 0.012], [kj * 1.035, nj], [kj * 1.035, lj - 0.022], [kj * 1.06, lj - 0.018], [kj * 1.06, lj],
[kj * 1.035 - pj, lj], [kj * 1.035 - pj, nj], [kj - pj, nj - 0.012], [kj - pj, mj + 0.03], [kj * 0.93 - pj, mj + pj], [0, mj + pj]], oj, { c: [0, 0, 0] });
}
function Th(jj, kj, lj, mj, nj, oj, pj) {
var qj = (oj + 8) / 2000, rj = qj + 0.006, sj = Math.min(0.026, (nj - mj) * 0.7), tj = Math.max(12, pj);
var uj = [kj[0] * mj, lj, kj[2] * mj], vj = [kj[0] * (nj - sj), lj, kj[2] * (nj - sj)];
W(jj, [uj, vj], qj, tj, { rc: 0 });
T(jj, [[qj, 0], [rj, 0.004], [rj, sj - 0.002], [rj - 0.002, sj], [qj - 0.003, sj], [qj - 0.005, sj - 0.004], [qj - 0.006, sj - 0.022], [qj * 0.62, sj - 0.022], [qj * 0.6, sj - 0.018], [qj * 0.3, sj - 0.018], [0, sj - 0.018]], tj, { c: vj, eixo: kj });
}
function Uh(jj, kj, lj, mj, nj) {
var oj = [], pj;
for (pj = 0; pj <= 8; pj++) { var qj = -1 + pj / 4, rj = kj + qj * nj / mj; oj.push([Math.cos(rj) * mj * 1.038, lj + Math.cos(qj * Math.PI / 2) * nj * 1.15, Math.sin(rj) * mj * 1.038]); }
W(jj, oj, 0.004, 6, { rc: 0.01, arco: 2 });
}
function Vh(jj, kj, lj, mj, nj, oj, pj) {
var qj = jj.f.length, rj = jj.v.length / 3;
[-0.0025, 0.0025].forEach(function (sj) {
[[mj, oj], [mj + nj, oj], [mj, pj]].forEach(function (tj) { var uj = lj + sj; jj.v.push(kj[0] ? kj[0] * tj[0] : uj, tj[1], kj[1] ? kj[1] * tj[0] : uj); });
});
[[0, 1, 2], [3, 5, 4], [0, 3, 4], [0, 4, 1], [1, 4, 5], [1, 5, 2], [2, 5, 3], [2, 3, 0]].forEach(function (sj) { jj.f.push(rj + sj[0], rj + sj[1], rj + sj[2]); });
J(jj, qj);
}
function Wh(jj, kj, lj, mj) {
var nj = ja("porta-tampa", "Porta-tampa", Rh), oj = ja("tampa", "Tampa", Rh), pj = kj + 0.042, qj, rj, sj = Math.max(12, mj.N);
var tj = -lj + 0.004;
[[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (Fj) {
var Gj = (pj - kj) / 2 + 0.006;
Q(nj.m, { x0: Fj[0] ? (Fj[0] > 0 ? pj / 2 - Gj : -pj / 2) : -pj / 2, x1: Fj[0] ? (Fj[0] > 0 ? pj / 2 : -pj / 2 + Gj) : pj / 2, y0: tj, y1: tj + 0.008,
z0: Fj[1] ? (Fj[1] > 0 ? pj / 2 - Gj : -pj / 2) : -pj / 2, z1: Fj[1] ? (Fj[1] > 0 ? pj / 2 : -pj / 2 + Gj) : pj / 2, r: 0.002, rad: 0.004 }, mj);
for (qj = 0; qj < 5; qj++) Vh(nj.m, Fj, -kj * 0.4 + kj * 0.2 * qj, kj / 2 + 0.004, (pj - kj) / 2 - 0.004, tj + 0.008, -0.008);
Q(nj.m, { x0: Fj[0] ? Fj[0] * kj / 2 - 0.004 : -kj / 2, x1: Fj[0] ? Fj[0] * kj / 2 + 0.004 : kj / 2, y0: -0.064, y1: tj, z0: Fj[1] ? Fj[1] * kj / 2 - 0.004 : -kj / 2, z1: Fj[1] ? Fj[1] * kj / 2 + 0.004 : kj / 2, r: 0, rad: 0.001 }, mj);
});
Q(nj.m, { x0: -kj / 2 - 0.004, x1: kj / 2 + 0.004, y0: tj + 0.006, y1: -0.006, z0: -kj / 2 - 0.004, z1: kj / 2 + 0.004, r: 0.003, rad: 0.008 }, mj);
var uj = kj * 0.47;
T(oj.m, [[0, -0.008], [uj, -0.008], [uj, -0.001], [uj - 0.003, 0], [0, 0]], Math.max(32, sj), { c: [0, 0, 0] });
[0.14, 0.23, 0.32, 0.41].forEach(function (Fj) { T(oj.m, [[kj * Fj, 0], [kj * Fj + 0.0045, 0], [kj * Fj + 0.0045, 0.0022], [kj * Fj, 0.0022]], Math.max(32, sj), { c: [0, -0.0004, 0], fechado: true }); });
for (qj = 0; qj < 20; qj++) { var vj = qj * b / 20; W(oj.m, [[Math.cos(vj) * kj * 0.14, 0.0004, Math.sin(vj) * kj * 0.14], [Math.cos(vj) * kj * 0.41, 0.0004, Math.sin(vj) * kj * 0.41]], 0.0016, 4, { rc: 0 }); }
var wj = ja("rasgos", "Rasgos de levantar a tampa", g);
for (qj = 0; qj < 4; qj++) {
var xj = Math.PI / 4 + qj * Math.PI / 2, yj = Math.cos(xj), zj = Math.sin(xj), Aj = kj * 0.345, Bj = kj * 0.052, Cj = kj * 0.019, Dj = wj.m.v.length / 3;
var Ej = wj.m.f.length;
[0.0016, 0.0026].forEach(function (Fj) { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (Gj) { var Hj = Aj + Gj[1] * Cj, Ij = Gj[0] * Bj; wj.m.v.push(yj * Hj - zj * Ij, Fj, zj * Hj + yj * Ij); }); });
[[0, 1, 2], [0, 2, 3], [4, 6, 5], [4, 7, 6], [0, 4, 5], [0, 5, 1], [1, 5, 6], [1, 6, 2], [2, 6, 7], [2, 7, 3], [3, 7, 4], [3, 4, 0]].forEach(function (Fj) { wj.m.f.push(Dj + Fj[0], Dj + Fj[1], Dj + Fj[2]); });
J(wj.m, Ej);
}
jj.push(nj, oj, wj);
}
function Xh(jj, kj) {
if (jj.Pl > 0.001) return Oh(Xh(Vg(jj), kj), jj.Pl, jj.Gt, kj, { cor: Qh, fica: { tampa: 1, "porta-tampa": 1 } });
var lj = jj.D / 2, mj = jj.H, nj = jj.Gt, oj = kj.N, pj = jj.gd > 0.5, qj = [];
var rj = ja("corpo", "Corpo", Qh), sj = ja("bocais", "Bocais", Qh);
var tj = Tg(jj), uj = Ug(tj, "saida"), vj = Ug(tj, "entrada");
var wj = -nj, xj = -nj - mj, yj = uj ? uj.y : -jj.Ys, zj = vj ? vj.y : -jj.Ys + jj.dE, Aj = uj ? Math.abs(uj.x) : jj.Xs, Bj = vj ? Math.abs(vj.x) : jj.Xe;
var Cj = uj && uj.dn > 0 ? uj.dn : jj.Dn, Dj = vj && vj.dn > 0 ? vj.dn : jj.De;
var Ej = pj ? wj - mj * 0.53 : zj - (Dj + 8) / 2000 - 0.014;
Sh(rj.m, lj, wj, xj, Ej, Math.max(16, oj));
var Fj = lj * 1.02;
Th(sj.m, [1, 0, 0], yj, Fj, Aj, Cj, oj); Uh(rj.m, 0, yj, lj, (Cj + 40) / 2000);
Th(sj.m, [-1, 0, 0], zj, Fj, Bj, Dj, oj); Uh(rj.m, Math.PI, zj, lj, (Dj + 40) / 2000);
var Gj = pj ? 50 : Dj;
Th(sj.m, [0, 0, 1], zj, Fj, Bj, Gj, oj); Uh(rj.m, Math.PI / 2, zj, lj, (Gj + 40) / 2000);
Th(sj.m, [0, 0, -1], zj, Fj, Bj, Gj, oj); Uh(rj.m, -Math.PI / 2, zj, lj, (Gj + 40) / 2000);
qj.push(rj, sj);
var Hj, Ij;
if (pj) {
var Jj = ja("sifao", "Sifão da saída (interno)", Qh), Kj = 0.047, Lj = lj - 0.055, Mj = yj + (Cj / 2000) - 0.344;
W(Jj.m, [[lj * 1.02, yj, 0], [Lj, yj, 0], [Lj, Math.max(Mj, xj + 0.05), 0]], Kj, Math.max(10, oj), { rc: 0.06 });
qj.push(Jj);
if (jj.cc > 0.5) {
var Nj = ja("cesto", "Cesto de limpeza (interno)", Qh), Oj = lj - 0.022, Pj = Oj * 0.86, Qj = wj - 0.02, Rj = wj - 0.35, Sj = 22;
var Tj = function (Zj, _j) { var $j = Oj + (Pj - Oj) * _j; return [Math.cos(Zj) * $j, Qj + (Rj - Qj) * _j, Math.sin(Zj) * $j]; };
var Uj = Math.PI * 0.3, Vj = b - Math.PI * 0.3;
for (Hj = 0; Hj <= Sj; Hj++) { var Wj = Uj + (Vj - Uj) * Hj / Sj; W(Nj.m, [Tj(Wj, 0), Tj(Wj, 1)], 0.006, 5, { rc: 0 }); }
[0, 0.34, 0.67, 1].forEach(function (Zj) { var _j = []; for (Ij = 0; Ij <= Sj; Ij++) _j.push(Tj(Uj + (Vj - Uj) * Ij / Sj, Zj)); W(Nj.m, _j, Zj === 0 || Zj === 1 ? 0.007 : 0.0045, 5, { rc: 0 }); });
for (Hj = -2; Hj <= 2; Hj++) W(Nj.m, [[Hj * Pj * 0.3, Rj, -Pj * 0.75], [Hj * Pj * 0.3, Rj, Pj * 0.75]], 0.005, 5, { rc: 0 });
W(Nj.m, [[-0.02, Qj, -Oj * 0.92], [-0.02, Qj + 0.012, -Oj * 0.4], [-0.02, Qj + 0.014, Oj * 0.4], [-0.02, Qj, Oj * 0.92]], 0.005, 6, { rc: 0.03, arco: 4 });
qj.push(Nj);
}
} else {
var Xj = ja("calha", "Calha do fundo", Qh), Yj = yj - (Cj + 8) / 2000;
[-1, 1].forEach(function (Zj) {
Q(Xj.m, { x0: -lj * 0.7, x1: lj * 0.7, y0: xj + 0.006, y1: Yj + 0.045, z0: Zj > 0 ? (Cj + 8) / 2000 : -lj * 0.82, z1: Zj > 0 ? lj * 0.82 : -(Cj + 8) / 2000, r: 0.02, rad: 0.03 }, kj);
});
Q(Xj.m, { x0: -lj * 0.96, x1: lj * 0.96, y0: xj + 0.006, y1: Math.max(xj + 0.012, Yj), z0: -(Cj + 8) / 2000, z1: (Cj + 8) / 2000, r: 0.002, rad: 0.004 }, kj);
qj.push(Xj);
}
if (jj.ct > 0.5) Wh(qj, jj.Ft, nj, kj);
return qj;
}
function Yh(jj, kj) {
if (jj.am > 0.5) return Xh(jj, kj);
if (jj.tg > 0.5) return Oh(Zh(Vg(jj), kj), jj.Pl || 0, jj.Gt, kj);
return Zh(jj, kj);
}
function Zh(jj, kj) {
if (jj.tg > 0.5) {
var lj = jj.D / 2, mj = -jj.Gt, nj = Tg(jj), oj = Ug(nj, "saida"), pj = Ug(nj, "entrada"), qj = oj ? oj.y : mj - (jj.yb > 0 ? jj.yb : 0.05), rj = Math.max(0.03, (jj.Cx - jj.D) / 2), sj = r.indexOf(kj), tj = [];
var uj = Jh().gordura({ D: jj.D * 1000, topo: mj * 1000, base: (mj - jj.H) * 1000, nivel: sj, bocas: [
Nh(oj, "saida", jj.Dn, [lj + rj, qj, 0]), Nh(pj, "entrada", 75, [-lj - rj, qj, 0]),
Nh(null, "lateral", 50, [0, mj - 0.035, lj + rj]), Nh(null, "lateral", 50, [0, mj - 0.035, -lj - rj])] });
Lh(tj, "corpo", "Corpo", Gh, uj.corpo); Lh(tj, "bocais", "Bocais", Gh, uj.bocais); Lh(tj, "aneis", "Anéis de borracha", Ih, uj.aneis); Lh(tj, "furos", "Fundo das bocas", Ih, uj.furos);
Lh(tj, "sifao", "Sifão da saída (interno)", Gh, uj.sifao); Lh(tj, "cesto", "Cesto de limpeza (interno)", j, uj.cesto);
Mh(tj, jj.Ft, jj.Gt, jj.Fpt > 0 ? jj.Fpt : jj.Ft * 1.11, jj.D, 6, sj);
return tj;
}
var vj = jj.D / 2, wj = jj.H, xj = jj.Gt, yj = kj.N, zj = [], Aj = ja("corpo", "Corpo", i), Bj = ja("tampa", "Tampa", k), Cj = ja("bocais", "Bocais", i);
var Dj = -xj, Ej = -xj - wj, Fj = (jj.Dn + 14) / 2000, nj = Tg(jj), oj = Ug(nj, "saida"), pj = Ug(nj, "entrada");
Fh(Aj, vj, Dj, Ej, yj, 4);
Eh(Bj, jj.Ft, xj, kj, true);
var Gj = Math.max(0.03, (jj.Cx - jj.D) / 2), Hj = Dj - wj * 0.12, Ij = Dj - wj * 0.42;
if (!Ph(Cj.m, oj, Gj, jj.Dn, yj, jj.Cx / 2)) Ch(Cj.m, vj * 0.96, vj + Gj, Ij, 0, Fj, yj);
if (!Ph(Cj.m, pj, Gj, 75, yj, jj.Cx / 2)) Ch(Cj.m, -vj - Gj, -vj * 0.96, Hj, -vj * 0.2, (75 + 14) / 2000, yj);
if (jj.n3 > 0.5) { if (pj) Ch(Cj.m, -vj - Gj, -vj * 0.96, pj.y, pj.z + vj * 0.55, (50 + 14) / 2000, yj); else Ch(Cj.m, -vj - Gj, -vj * 0.96, Hj, vj * 0.28, (50 + 14) / 2000, yj); }
zj.push(Aj, Bj, Cj);
return zj;
}
function _h(jj, kj) {
if (jj.am > 0.5) return Xh(jj, kj);
if (jj.tg > 0.5 && jj.Pl > 0.001) return Oh(_h(Vg(jj), kj), jj.Pl, jj.Gt, kj);
if (jj.tg > 0.5) {
var lj = jj.D / 2, mj = -jj.Gt, nj = Tg(jj), oj = Ug(nj, "saida"), pj = Ug(nj, "entrada"), qj = oj ? oj.y : mj - (jj.yb > 0 ? jj.yb : jj.H * 0.5), rj = Math.max(0.03, (jj.Cx - jj.D) / 2), sj = Math.max(0.03, (jj.Cz - jj.D) / 2), tj = r.indexOf(kj), uj = [];
var vj = jj.Fpt > 0 ? jj.Fpt : jj.Ft * 1.11;
var wj = Jh().inspecao({ D: jj.D * 1000, topo: mj * 1000, base: (mj - jj.H) * 1000, abaMeia: vj * 500, nivel: tj, bocas: [
Nh(oj, "saida", jj.Dn, [lj + rj, qj, 0]), Nh(pj, "entrada", jj.Dn, [-lj - rj, qj, 0]), Nh(null, "lateral", jj.Dn, [0, qj, lj + sj]), Nh(null, "lateral", jj.Dn, [0, qj, -lj - sj])] });
Lh(uj, "corpo", "Corpo", Gh, wj.corpo); Lh(uj, "bocais", "Bocais", Gh, wj.bocais); Lh(uj, "aneis", "Anéis de borracha", Ih, wj.aneis); Lh(uj, "furos", "Fundo das bocas", Ih, wj.furos);
if (jj.Pr > 0) { var xj = ja("prolongador", "Prolongador DN 300", Gh), yj = mj - jj.H; T(xj.m, [[0.1535 * 0.98, yj - jj.Pr], [0.1535, yj - jj.Pr + 0.008], [0.1535, yj + 0.01], [lj * 0.88, yj + 0.01]], kj.N, { c: [0, 0, 0] }); uj.push(xj); }
Mh(uj, jj.Ft, jj.Gt, vj, jj.D, 8, tj, true);
return uj;
}
var zj = jj.D / 2, Aj = jj.H, Bj = jj.Gt, Cj = kj.N, Dj = [], Ej = ja("corpo", "Tambor", i), Fj = ja("tampa", "Tampa", k), Gj = ja("bocais", "Bocais", i);
var Hj = -Bj, Ij = -Bj - Aj, Jj = (jj.Dn + 14) / 2000, Kj = Tg(jj), Lj = Ug(Kj, "saida"), Mj = Ug(Kj, "entrada");
Fh(Ej, zj, Hj, Ij, Cj, 1);
if (jj.Pr > 0) {
var Nj = 0.307 / 2, Oj = [[Nj * 0.98, Ij - jj.Pr], [Nj, Ij - jj.Pr + 0.008], [Nj, Ij + 0.01], [zj * 0.97, Ij + 0.01]];
T(Ej.m, Oj, Cj, { c: [0, 0, 0] });
}
Eh(Fj, jj.Ft, Bj, kj, true);
var Pj = Hj - Aj * 0.5, rj = Math.max(0.02, (jj.Cx - jj.D) / 2), sj = Math.max(0.02, (jj.Cz - jj.D) / 2);
if (!Ph(Gj.m, Lj, rj, jj.Dn, Cj, jj.Cx / 2)) Ch(Gj.m, zj * 0.96, zj + rj, Pj, 0, Jj, Cj);
if (!Ph(Gj.m, Mj, rj, jj.Dn, Cj, jj.Cx / 2)) Ch(Gj.m, -zj - rj, -zj * 0.96, Pj, 0, Jj, Cj);
if (Lj) Pj = Lj.y;
Dh(Gj.m, 0, Pj, zj * 0.96, zj + sj, Jj, Cj);
Dh(Gj.m, 0, Pj, -zj - sj, -zj * 0.96, Jj, Cj);
Dj.push(Ej, Fj, Gj);
return Dj;
}
var $h = { 20: ["20x1/2", 28], 25: ["25x3/4", 34], 32: ["32x1", 43], 40: ["40x1 1/4", 52], 50: ["50x1 1/2", 63], 60: ["60x2", 76], 75: ["75x2 1/2", 95], 85: ["85x3", 107], 110: ["110x4", 137] };
function ai(jj) {
var kj = a.HidGeoRealAgua, lj, mj = null, nj = +jj || 25;
if (!kj && typeof require === "function") { try { kj = require("./biminstgeoreal-agua.js"); } catch (qj) { kj = null; } }
lj = kj && kj.COTAS && kj.COTAS.adaptador_caixa ? kj.COTAS.adaptador_caixa.dns : null;
Object.keys($h).forEach(function (qj) { if (mj == null && +qj >= nj - 0.5) mj = +qj; });
if (mj == null) mj = 110;
var oj = lj && lj[$h[mj][0]], pj = mj === nj ? 1 : nj / mj;
return { A: (oj ? oj.A : mj * 0.9 + 40) * pj, B: (oj ? oj.B : mj * 1.5 + 32) * pj, od: $h[mj][1] * pj, de: nj, ficha: !!oj && pj === 1 };
}
function bi(jj) { return Math.max(0.03, Math.ceil((ai(jj).B / 2 + 6) / 5) * 5 / 1000); }
function ci(jj, kj) { return Math.max(jj * 0.86, jj - Math.max(0.05, bi(kj))); }
function di(jj, kj) { return Math.max(jj * 0.93 * 0.86, Math.min(jj * 0.857, jj - bi(kj))); }
function ei(jj, kj, lj, mj, nj, oj, pj, qj) {
var rj = S(lj), sj = rj[0], tj = rj[1], uj = [mj, nj].map(function (vj) {
var wj = [], xj, yj = pj * 4;
for (xj = 0; xj < yj; xj++) { var zj = b * (xj + 0.5) / yj, Aj = (xj % 4) < 2 ? oj : oj * qj; wj.push([kj[0] + lj[0] * vj + (sj[0] * Math.cos(zj) + tj[0] * Math.sin(zj)) * Aj, kj[1] + lj[1] * vj + (sj[1] * Math.cos(zj) + tj[1] * Math.sin(zj)) * Aj, kj[2] + lj[2] * vj + (sj[2] * Math.cos(zj) + tj[2] * Math.sin(zj)) * Aj]); }
return wj;
});
L(jj, uj);
}
function fi(jj, kj, lj, mj) {
var nj = ai(lj.dn), oj = 0.001, pj = nj.A * oj, qj = nj.B * oj / 2, rj = nj.od * oj / 2, sj = nj.de * oj / 2, tj = B(lj.eixo), uj = mj.N > 20, vj = mj.N > 14;
var wj = uj ? 20 : (vj ? 14 : 10), xj = lj.c, yj = lj.esp > 0 ? lj.esp : 0.005, zj = lj.piso > 0 ? lj.piso : 1;
qj = Math.max(rj * 1.08, Math.min(qj, zj));
function Aj(Wj) { return [xj[0] + tj[0] * Wj, xj[1] + tj[1] * Wj, xj[2] + tj[2] * Wj]; }
var Bj = Math.max(0.0022, pj * 0.045), Cj = Math.max(0.003, 0.05 * qj * 2), Dj = pj * 0.36 + Bj, Ej = Bj + Cj, Fj = Ej + (Dj - Ej) * 0.55, Gj = rj + (qj - rj) * 0.45;
T(kj.m, [[qj * 0.93, 0], [qj * 0.93, Bj]], wj, { c: Aj(0), eixo: tj });
T(jj.m, [[qj * 0.97, 0], [qj, Cj * 0.2], [qj, Cj * 0.75, 1], [qj * 0.965, Cj, 1], [Gj, Cj + 0.0006, 1], [rj * 1.03, Fj - Bj], [rj, Dj - Bj - 0.0052, 1], [rj * 1.035, Dj - Bj - 0.0044], [rj * 1.035, Dj - Bj - 0.0006], [rj * 1.01, Dj - Bj, 1], [sj * 1.02, Dj - Bj]], wj, { c: Aj(Bj), eixo: tj });
if (lj.ate > Dj) T(jj.m, [[sj, 0], [sj, lj.ate - Dj + 0.004]], wj, { c: Aj(Dj - 0.004), eixo: tj });
if (!vj) return nj;
var Hj = [-tj[0], -tj[1], -tj[2]], Ij = Aj(-yj), Jj = pj - Dj, Kj = rj * 0.95, Lj = Jj * 0.17, Mj = Jj * 0.36, Nj = Jj * 0.4, Oj = Jj * 0.8;
T(jj.m, [[qj * 0.96, 0], [qj * 0.98, Lj * 0.2], [qj * 0.98, Lj * 0.8, 1], [qj * 0.93, Lj, 1], [rj * 1.32, Lj + 0.0006, 1], [rj * 1.2, Mj, 1], [Kj * 0.98, Mj]], wj, { c: Ij, eixo: Hj });
var Pj = [xj[0] - tj[0] * yj, xj[1] - tj[1] * yj, xj[2] - tj[2] * yj];
T(jj.m, [[rj * 1.16, Nj], [rj * 1.2, Nj + 0.001], [rj * 1.2, Oj - 0.001], [rj * 1.12, Oj, 1], [Kj * 0.98, Oj]], wj, { c: Pj, eixo: Hj });
if (uj) ei(jj.m, Pj, Hj, Nj + 0.0015, Oj - 0.0015, rj * 1.33, 8, 0.88);
var Qj = [[Kj, Mj * 0.9]], Rj = uj ? 4 : 0, Sj, Tj = Oj + 0.0006;
for (Sj = 0; Sj < Rj; Sj++) { var Uj = Tj + (Jj - Tj - 0.0015) * Sj / Rj, Vj = (Jj - Tj - 0.0015) / Rj; Qj.push([Kj * 0.955, Uj], [Kj, Uj + Vj * 0.5]); }
Qj.push([Kj * 0.97, Jj - 0.001], [Kj * 0.93, Jj, 1], [Kj * 0.74, Jj, 1], [Kj * 0.74, Jj - Math.min(0.012, Jj * 0.35), 1], [0, Jj - Math.min(0.012, Jj * 0.35)]);
T(jj.m, Qj, wj, { c: Pj, eixo: Hj });
return nj;
}
function gi(jj, kj, lj, mj, nj) {
var oj = B(mj.eixo), pj = nj.N > 20 ? 18 : 9, qj = Math.max(0.0105, mj.dn / 2000 * 0.9), rj = mj.c, sj = t(mj.alc * 0.24, 0.035, 0.062);
function tj(Hj, Ij) { return [rj[0] + oj[0] * Hj, rj[1] + Ij, rj[2] + oj[2] * Hj]; }
var uj = qj * 4.6, vj = uj - qj * 0.4;
T(jj.m, [[qj * 0.86, -0.012], [qj * 0.86, qj * 0.5, 1], [qj * 1.45, qj * 0.5, 1], [qj * 1.45, qj * 1.15, 1], [qj * 1.05, qj * 1.2], [qj * 1.22, uj - qj * 1.4]], pj, { c: rj, eixo: oj });
W(jj.m, [tj(uj - qj * 1.45, 0), tj(vj, 0), tj(vj, -qj * 2.1)], qj * 1.22, pj, { rc: qj * 1.15, arco: nj.N > 20 ? 6 : 3 });
T(jj.m, [[qj * 1.38, 0], [qj * 1.38, qj * 0.45], [qj * 1.2, qj * 0.5]], pj, { c: tj(vj, -qj * 2.5), eixo: [0, 1, 0] });
var wj = tj(vj + qj * 1.9, qj * 0.35), xj = mj.alc - sj * 0.2, yj = -(xj - vj) * 0.42, zj = [-oj[2], 0, oj[0]];
[-1, 1].forEach(function (Hj) {
var Ij = qj * 0.5 * Hj, Jj = tj(vj + qj * 0.6, qj * 0.55), Kj = wj;
W(jj.m, [[Jj[0] + zj[0] * Ij, Jj[1], Jj[2] + zj[2] * Ij], [Kj[0] + zj[0] * Ij, Kj[1], Kj[2] + zj[2] * Ij]], qj * 0.2, 6, { rc: 0 });
});
T(jj.m, [[qj * 0.24, 0], [qj * 0.24, qj * 1.7]], 8, { c: [wj[0] - zj[0] * qj * 0.85, wj[1], wj[2] - zj[2] * qj * 0.85], eixo: zj });
var Aj = tj(xj, yj), Bj = B(v(Aj, wj)), Cj = [Aj[0] - Bj[0] * sj * 0.98, Aj[1] - Bj[1] * sj * 0.98, Aj[2] - Bj[2] * sj * 0.98];
W(kj.m, [wj, Cj], 0.0032, 8, { rc: 0 });
T(kj.m, [[qj * 0.42, -qj * 0.5], [qj * 0.42, qj * 0.7], [0.0034, qj * 0.9]], 10, { c: wj, eixo: Bj });
var Dj = [], Ej, Fj = nj.N > 20 ? 12 : 7;
Dj.push([sj * 0.14, -sj * 1.14], [sj * 0.16, -sj * 0.95]);
for (Ej = 1; Ej < Fj; Ej++) { var Gj = Math.PI * Ej / Fj; Dj.push([sj * Math.pow(Math.sin(Gj), 0.86), -sj * Math.cos(Gj) * 0.98]); if (Ej === Math.floor(Fj / 2)) Dj.push([sj * 1.03, -sj * 0.03], [sj * 1.03, sj * 0.03]); }
Dj.push([0, sj * 0.98]);
Dj.sort(function (Hj, Ij) { return Hj[1] - Ij[1]; });
T(lj.m, Dj, nj.N > 20 ? 24 : 12, { c: Aj, eixo: Bj });
return { rB: sj, fundo: Aj[1] - sj };
}
function hi(jj, kj, lj, mj, nj, oj, pj) {
var qj = C(), rj = [], sj = 10, tj, uj, vj = mj(nj), wj = nj - pj / 2, xj = nj + pj / 2, yj = mj(wj), zj = mj(xj);
[0.0004, 0.0008].forEach(function (Dj) {
for (tj = 0; tj <= sj; tj++) for (uj = 0; uj < 2; uj++) { var Ej = (tj / sj - 0.5) * oj / vj, Fj = (uj ? zj : yj) + Dj; qj.v.push(Math.sin(Ej) * Fj, uj ? xj : wj, Math.cos(Ej) * Fj); if (Dj > 0.0005) rj.push(tj / sj, uj); else rj.push(0.002, 0.002); }
});
function Aj(Dj, Ej, Fj, Gj) { qj.f.push(Dj, Ej, Fj, Dj, Fj, Gj); }
var Bj = 2 * (sj + 1);
for (tj = 0; tj < sj; tj++) { var Cj = 2 * tj; Aj(Bj + Cj, Bj + Cj + 2, Bj + Cj + 3, Bj + Cj + 1); Aj(Cj, Cj + 1, Cj + 3, Cj + 2); Aj(Cj, Cj + 2, Bj + Cj + 2, Bj + Cj); Aj(Cj + 1, Bj + Cj + 1, Bj + Cj + 3, Cj + 3); }
Aj(0, Bj, Bj + 1, 1); Aj(2 * sj, 2 * sj + 1, Bj + 2 * sj + 1, Bj + 2 * sj);
qj.uv = rj;
return { id: jj, nome: "Gravação " + kj, material: "gravação " + kj, acessorio: true, marca: { texto: kj, cor: lj, aspecto: oj / pj }, m: qj };
}
function ii(jj, kj, lj, mj, nj, oj, pj) {
var qj = mj.N > 20, rj = mj.N > 14, sj = lj.Dt > 0 ? lj.Dt / 2 : nj * 0.33, tj = sj > nj * 0.45, uj = nj * 0.42, vj = tj ? [0, 0, 0] : [uj, 0, -uj], wj, xj;
function yj(Nj) { return oj * (0.985 - 0.133 * Nj * Nj / (0.88 * 0.88 * nj * nj)); }
function zj(Nj) { return qj ? [[0.985, Nj, 1], [0.998, Nj + 0.003], [1, Nj + 0.008], [1, Nj + 0.05], [0.996, Nj + 0.058], [0.985, Nj + 0.066]] : [[0.985, Nj], [1, Nj + 0.006], [1, Nj + 0.05], [0.985, Nj + 0.066]]; }
var Aj = (qj ? [[0.9, 0], [0.945, 0.008], [0.97, 0.026], [0.982, 0.05], [0.985, 0.075]] : [[0.93, 0], [0.985, 0.06]]).concat(zj(0.195), zj(0.665),
qj ? [[0.984, 0.775], [0.975, 0.802], [0.955, 0.822], [0.925, 0.839], [0.88, 0.852]] : [[0.975, 0.802], [0.88, 0.852]]).map(function (Nj) { return [Nj[0] * nj, Nj[1] * oj, Nj[2]]; });
var Bj = Aj.slice(), Cj = qj ? 5 : 2, Dj = tj ? sj * 0.97 : 0;
for (wj = 1; wj <= Cj; wj++) { var Ej = 0.88 * nj + (Dj - 0.88 * nj) * wj / Cj; Bj.push([Ej, yj(Ej)]); }
if (tj) Bj[Bj.length - 1][2] = 1, Bj.push([Dj, oj * 0.972]);
if (lj.ab > 0) { T(kj.m, Aj.concat(qi(Aj)), pj + (qj ? 12 : 0), { c: [0, 0, 0] }); return Aj; }
T(kj.m, Bj, pj + (qj ? 12 : 0), { c: [0, 0, 0] });
if (!tj) T(kj.m, [[sj * 0.97, oj * 0.87], [sj * 0.97, oj * 0.972]], pj, { c: vj });
var Fj = ja("alcas", "Alças de içamento", o), Gj = tj ? sj + nj * 0.03 : nj * 0.5;
for (xj = 0; xj < 4; xj++) {
var Hj = Math.cos(b * xj / 4), Ij = Math.sin(b * xj / 4);
var Jj = function (Nj, Oj, Pj, Qj) { return [[Oj, -Qj], [Pj, -Qj], [Pj, Qj], [Oj, Qj]].map(function (Rj) { return [Rj[0] * Hj - Rj[1] * Ij, Nj * oj, Rj[0] * Ij + Rj[1] * Hj]; }); };
L(Fj.m, [Jj(0.82, Gj, nj * 0.935, nj * 0.12), M(Jj(0.928, Gj, nj * 0.928, nj * 0.115), true), Jj(0.945, Gj, nj * 0.922, nj * 0.092)]);
L(Fj.m, [Jj(0.9, nj * 0.7, nj * 0.926, nj * 0.114), M(Jj(0.945, nj * 0.7, nj * 0.925, nj * 0.112), true), Jj(0.962, nj * 0.755, nj * 0.92, nj * 0.085), M(Jj(0.978, nj * 0.8, nj * 0.915, nj * 0.042), true), Jj(1, nj * 0.815, nj * 0.905, nj * 0.028)]);
}
if (!tj && rj) [0, 1].forEach(function (Nj) {
var Oj = []; for (wj = 0; wj <= 8; wj++) { var Pj = nj * 0.68 * (wj / 4 - 1), Qj = nj * 0.56, Rj = yj(Math.sqrt(Pj * Pj + Qj * Qj)) + 0.004; Oj.push(Nj ? [-Qj, Rj, Pj] : [Pj, Rj, Qj]); }
W(Fj.m, Oj, nj * 0.015, 6, { rc: 0 });
});
var Kj = ja("tampa", "Tampa de inspeção", "Plástico preto"), Lj = oj * 0.955, Mj = oj * 0.985;
T(Kj.m, [[sj * 0.985, Lj], [sj, Lj + 0.002], [sj, Mj - 0.004], [sj * 0.985, Mj, 1], [sj * 0.86, Mj + (oj - Mj) * 0.25], [sj * 0.8, Mj - 0.002], [0, Mj + (oj - Mj) * 0.3]], pj, { c: vj });
if (rj) [-1, 1].forEach(function (Nj) { Q(Kj.m, { x0: vj[0] + Nj * sj * 0.45 - sj * 0.08, x1: vj[0] + Nj * sj * 0.45 + sj * 0.08, y0: Mj - 0.004, y1: oj, z0: vj[2] - sj * 0.42, z1: vj[2] + sj * 0.42, r: 0.003, rad: 0.004 }, { k: 2, kv: 1 }); });
jj.push(Fj, Kj);
return Bj.slice(0, Aj.length);
}
var ji = [[[0, 5], [0, 165], [107, 165], [107, 123], [58, 123], [58, 104], [101, 104], [101, 63], [57, 63], [57, 5]],
[[201, 55], [211, 57], [219, 63], [224, 69], [227, 84], [223, 100], [219, 106], [211, 112], [201, 114], [190, 112], [182, 106], [178, 100], [175, 84], [178, 69], [182, 63], [190, 57]],
[[286, 84], [283, 62], [274, 42], [261, 25], [243, 11], [223, 3], [201, 0], [179, 3], [158, 11], [133, 33], [122, 52], [116, 73], [116, 96], [122, 117], [133, 136], [149, 152], [158, 158], [179, 166], [201, 169], [223, 166], [243, 158], [261, 144], [274, 127], [283, 107]],
[[302, 5], [302, 165], [372, 165], [395, 163], [416, 154], [432, 137], [438, 115], [434, 94], [423, 78], [407, 69], [447, 5], [383, 5], [356, 56], [356, 5]], [[356, 92], [372, 93], [382, 101], [383, 107], [382, 115], [372, 123], [356, 124]],
[[479, 5], [536, 5], [536, 114], [569, 114], [569, 165], [447, 165], [447, 114], [479, 114]], [[556, 5], [599, 165], [642, 165], [607, 35], [674, 35], [666, 5]],
[[683, 5], [726, 165], [842, 165], [834, 136], [761, 136], [752, 101], [818, 101], [811, 70], [744, 70], [734, 34], [807, 34], [799, 5]], [[868, 5], [850, 165], [889, 165], [903, 45], [959, 165], [1000, 165], [918, 5]]];
function ki(jj, kj, lj, mj, nj, oj, pj) {
var qj = ja("logo", "Marca Fortlev", f), rj = qj.m,
sj = {}, tj = mj / 1000, uj = nj.N <= 14, vj = nj.N > 20 ? 40 : 100, wj, xj, yj, zj, Aj = [], Bj = {};
var Cj = uj ? ji.map(function (Gj) { return Gj.length > 14 ? Gj.filter(function (Hj, Ij) { return !(Ij % 3); }) : Gj; }) : ji;
Cj.forEach(function (Gj) { Gj.forEach(function (Hj) { sj[Hj[0]] = 1; }); }); for (wj = 0; wj <= 1000; wj += vj) sj[wj] = 1;
sj = Object.keys(sj).map(Number).sort(function (Gj, Hj) { return Gj - Hj; });
function Dj(Gj, Hj, Ij) { if (pj) return pj((Gj - 500) * tj, (Hj - 84.5) * tj, Ij); var Jj = lj + (Hj - 84.5) * tj, Kj = kj(Jj) + (Ij ? -0.001 : 0.0016), Lj = (Gj - 500) * tj / Kj + (oj || 0); return [Math.sin(Lj) * Kj, Jj, Math.cos(Lj) * Kj]; }
for (wj = 1; wj < sj.length; wj++) {
yj = sj[wj - 1]; zj = sj[wj]; var Ej = [];
Cj.forEach(function (Gj) { for (xj = 0; xj < Gj.length; xj++) { var Hj = Gj[xj], Ij = Gj[(xj + 1) % Gj.length]; if (Math.min(Hj[0], Ij[0]) <= yj && Math.max(Hj[0], Ij[0]) >= zj) { var Jj = (Ij[1] - Hj[1]) / (Ij[0] - Hj[0]); Ej.push([Hj[1] + (yj - Hj[0]) * Jj, Hj[1] + (zj - Hj[0]) * Jj]); } } });
Ej.sort(function (Gj, Hj) { return Gj[0] + Gj[1] - Hj[0] - Hj[1]; });
for (xj = 0; xj + 1 < Ej.length; xj += 2) { var Fj = [yj, Ej[xj], zj, Ej[xj + 1]]; Aj.push(Fj); [[yj, 0], [zj, 1]].forEach(function (Gj) { var Hj = Gj[0] + "|" + Fj[1][Gj[1]].toFixed(3) + "|" + Fj[3][Gj[1]].toFixed(3); Bj[Hj] = (Bj[Hj] || 0) + 1; }); }
}
Aj.forEach(function (Gj) {
var Hj = rj.v.length / 3; [0, 1].forEach(function (Lj) { [Dj(Gj[0], Gj[1][0], Lj), Dj(Gj[2], Gj[1][1], Lj), Dj(Gj[2], Gj[3][1], Lj), Dj(Gj[0], Gj[3][0], Lj)].forEach(function (Mj) { rj.v.push(Mj[0], Mj[1], Mj[2]); }); });
rj.f.push(Hj, Hj + 1, Hj + 2, Hj, Hj + 2, Hj + 3, Hj + 4, Hj + 6, Hj + 5, Hj + 4, Hj + 7, Hj + 6);
for (var Ij = 0; Ij < 4; Ij++) { var Jj = (Ij + 1) % 4, Kj = Ij === 1 ? 1 : 0; if ((Ij === 1 || Ij === 3) && Bj[Gj[Kj * 2] + "|" + Gj[1][Kj].toFixed(3) + "|" + Gj[3][Kj].toFixed(3)] > 1) continue; rj.f.push(Hj + Ij, Hj + 4 + Ij, Hj + 4 + Jj, Hj + Ij, Hj + 4 + Jj, Hj + Jj); }
});
jj.push(qj); return qj;
}
function li(jj, kj) {
var lj = jj.m, mj = [], nj = [], oj = {}, pj = [], qj, rj;
for (qj = 0; qj < lj.v.length; qj += 3) { rj = Math.round(lj.v[qj] * 1e5) + "," + Math.round(lj.v[qj + 1] * 1e5) + "," + Math.round(lj.v[qj + 2] * 1e5); if (oj[rj] == null) { oj[rj] = mj.length; mj.push([lj.v[qj] * 1000, lj.v[qj + 1] * 1000, lj.v[qj + 2] * 1000]); } pj.push(oj[rj]); }
for (qj = 0; qj < lj.f.length; qj += 3) { var sj = pj[lj.f[qj]], tj = pj[lj.f[qj + 1]], uj = pj[lj.f[qj + 2]]; if (sj !== tj && tj !== uj && sj !== uj) nj.push([sj, tj, uj]); }
rj = Kh().vincar({ v: mj, f: nj }, kj); jj.m = { v: rj.pos, f: rj.idx }; jj.foto = true;
}
var mi = {
parede: 0.92, y1: 0.25, y2: 0.785, r1a: 0.11, r1b: 0.29, r2a: 0.65, r2b: 0.85, h: 0.018, desce: 0.0395,
aba: 0.052, abaTopo: 0.062, anel: 0.076,
larg: 0.0365, miolo: 0.182, degrau: 0.175, nerv: 0.886, nervH: 0.3, pe: 0.947, calha: 0.3, saida: 7
};
function ni(jj, kj, lj, mj) {
var nj = kj.Rc, oj = kj.A, pj = kj.ya, qj = oj - pj, rj = mi, sj = lj ? 8 : 4, tj = sj * 10, uj = Math.PI / 10, vj = lj ? 4 : mj ? 2 : 1, wj = lj ? 4 : mj ? 2 : 1, xj, yj, zj, Aj;
function Bj(ik, jk, kk) { jj.v.push(ik, jk, kk); return jj.v.length / 3 - 1; }
function Cj(ik, jk, kk) { jj.f.push(ik, jk, kk); }
function Dj(ik, jk) { for (var kk = 0; kk + 1 < ik.length; kk++) { Cj(ik[kk], ik[kk + 1], jk[kk + 1]); Cj(ik[kk], jk[kk + 1], jk[kk]); } }
var Ej = rj.larg * nj, Fj = Math.cos(uj), Gj = Math.sin(uj), Hj = rj.nervH * qj, Ij = rj.nerv * nj, Jj = rj.pe * nj, Kj = rj.miolo * nj, Lj = Kj * Gj / Fj - Ej / Fj;
var Mj = kj.perfil.concat([[Jj, pj]]).map(function (ik) { var jk = []; for (yj = 0; yj < tj; yj++) { var kk = Math.PI / 2 + b * yj / tj; jk.push(Bj(ik[0] * Math.cos(kk), ik[1], ik[0] * Math.sin(kk))); } return jk; }), Nj = Bj(0, kj.perfil[0][1], 0), Oj = Mj[Mj.length - 1];
for (yj = 0; yj < tj; yj++) { zj = (yj + 1) % tj; Cj(Nj, Mj[0][yj], Mj[0][zj]); for (xj = 1; xj < Mj.length; xj++) { Cj(Mj[xj - 1][yj], Mj[xj][zj], Mj[xj - 1][zj]); Cj(Mj[xj - 1][yj], Mj[xj][yj], Mj[xj][zj]); } }
function Pj(ik) { return pj + Hj * (Jj - ik) / (Jj - Ij); }
function Qj(ik, jk) { var kk = oj - rj.degrau * qj; return kk - (kk - pj) * (ik - Kj) / (Jj - Kj) + rj.calha * (qj / (0.2136 * nj)) * jk * jk / nj; }
function Rj(ik) { return [Fj * ik + Gj * Ej, Gj * ik - Fj * Ej]; }
function Sj(ik, jk, kk) { for (var lk = 0; lk < 40; lk++) { var mk = (jk + kk) / 2; if (ik(mk) > 0) jk = mk; else kk = mk; } return (jk + kk) / 2; }
var Tj = (Kj - Gj * Ej) / Fj, Uj = Math.sqrt(Ij * Ij - Ej * Ej), Vj = Sj(function (ik) { var jk = Rj(ik); return Pj(Math.sqrt(ik * ik + Ej * Ej)) - Qj(jk[0], jk[1]); }, Uj, Math.sqrt(Jj * Jj - Ej * Ej)), Wj = Rj(Vj), Xj = Math.atan2(Wj[1], Wj[0]), Yj = [];
for (yj = 0; yj <= vj; yj++) (function (ik) { var jk = yj === 0 ? Jj : yj === vj ? Math.sqrt(Vj * Vj + Ej * Ej) : Sj(function (kk) { return Pj(kk) - Qj(kk * Math.cos(ik), kk * Math.sin(ik)); }, Ij, Jj); Yj.push([jk * Math.cos(ik), jk * Math.sin(ik), yj === 0 ? pj : Pj(jk)]); })(Xj * yj / vj);
var Zj = vj > 1 ? Math.min(0.016 * nj, Lj * 0.8) : 0, _j = Math.tan(rj.saida * Math.PI / 180), $j = lj ? 0.0032 * nj : 0, ak = [], bk = [];
for (yj = -vj; yj <= vj; yj++) ak.push({ v: (yj < 0 ? -1 : 1) * Yj[Math.abs(yj)][1] / Wj[1], x: Yj[Math.abs(yj)][0], y: Yj[Math.abs(yj)][2] });
var ck = ak.length, dk = Tj + Zj / Fj;
function ek(ik) {
var jk = Math.PI / 2 + uj * (2 * ik + 1), kk = Math.cos(jk), lk = Math.sin(jk), mk = { mi: [], ld: [[], []], fim: [] }, nk = [], ok = [], pk = [], qk, rk;
function sk(Fk, Gk, Hk) { return Bj(kk * Fk - lk * Gk, Hk, lk * Fk + kk * Gk); }
ak.forEach(function (Fk, Gk) {
var Hk = Fk.v * Lj, Ik = Math.max(0, Math.abs(Hk) - (Lj - Zj)), Jk = Kj + (Zj ? Zj - Math.sqrt(Math.max(0, Zj * Zj - Ik * Ik)) : 0), Kk = Zj ? Math.sqrt(Math.max(0, Zj * Zj - Ik * Ik)) / Zj : 1, Lk = Zj ? -(Hk < 0 ? -1 : 1) * Ik / Zj : 0; if (Gk === 0 || Gk === ck - 1) { Kk = 0.7; Lk = Gk ? -0.7 : 0.7; }
var Mk = (oj - $j - Qj(Jk, Hk)) * _j, Nk = Jk + Kk * Mk, Ok = Hk + Lk * Mk;
mk.mi.push(sk(Jk - Kk * $j, Hk - Lk * $j, oj)); if ($j) ok.push(sk(Jk, Hk, oj - $j)); pk.push([Nk, Ok]);
});
var tk = [pk.map(function (Fk) { return sk(Fk[0], Fk[1], Qj(Fk[0], Fk[1])); })], uk = [[], []];
for (qk = 1; qk <= wj; qk++) {
var vk = [], wk = dk + (Vj - dk) * qk / wj, xk = Rj(wk), yk = Math.min(oj - (oj - pj - Hj) * (wk - dk) / (Uj - dk), Pj(Math.sqrt(wk * wk + Ej * Ej))), zk = Qj(xk[0], xk[1]), Ak = qk < wj ? Math.max(0, yk - $j - zk) * _j : 0, Bk = [xk[0] + Gj * Ak, xk[1] - Fj * Ak];
for (rk = 0; rk < ck; rk++) { var Ck = ak[rk]; if (qk === wj) vk.push(sk(Ck.x, Ck.v * Wj[1], Ck.y)); else { var Dk = Ck.v * Bk[1], Ek = Bk[0] + (Ck.x - Wj[0]) * qk / wj; vk.push(sk(Ek, Dk, Qj(Ek, Dk))); } }
if (qk < wj) [1, -1].forEach(function (Fk, Gk) { mk.ld[Gk].push(sk(xk[0] - Gj * $j, Fk * (xk[1] + Fj * $j), yk)); if ($j) uk[Gk].push(sk(xk[0], Fk * xk[1], yk - $j)); });
tk.push(vk);
}
for (qk = 1; qk <= wj; qk++) for (rk = 0; rk + 1 < ck; rk++) { Cj(tk[qk - 1][rk], tk[qk - 1][rk + 1], tk[qk][rk + 1]); Cj(tk[qk - 1][rk], tk[qk][rk + 1], tk[qk][rk]); }
[1, -1].forEach(function (Fk, Gk) {
var Hk = Rj(Uj), Ik = Gk ? 0 : ck - 1; mk.ld[Gk].push(sk(Hk[0] - Gj * $j, Fk * (Hk[1] + Fj * $j), pj + Hj)); var Jk = $j ? sk(Hk[0], Fk * Hk[1], pj + Hj - $j) : null, Kk = tk[wj][Ik];
var Lk = [mk.mi[Ik]].concat(mk.ld[Gk], [Kk]), Mk = $j ? [ok[Ik]].concat(uk[Gk], [Jk, Kk]) : null, Nk = []; for (qk = 0; qk <= wj; qk++) Nk.push(tk[qk][Ik]);
function Ok(Pk, Qk) { var Rk = Pk, Sk = Qk; if (Rk.length > Sk.length) Sk = Sk.slice(0, -1).concat([Sk[Sk.length - 1], Sk[Sk.length - 1]]); for (var Tk = 0; Tk + 1 < Rk.length; Tk++) { var Uk = [Rk[Tk], Rk[Tk + 1], Sk[Tk + 1]], Vk = [Rk[Tk], Sk[Tk + 1], Sk[Tk]]; [Uk, Vk].forEach(function (Wk) { if (Wk[0] !== Wk[1] && Wk[1] !== Wk[2] && Wk[0] !== Wk[2]) { if (Gk) Cj(Wk[0], Wk[2], Wk[1]); else Cj(Wk[0], Wk[1], Wk[2]); } }); } }
if ($j) { Ok(Lk, Mk); Ok(Mk, Nk); } else Ok(Lk, Nk);
mk.topo = mk.topo || []; mk.topo[Gk] = Lk.slice(0, -1);
});
if ($j) { for (rk = 0; rk + 1 < ck; rk++) { Cj(mk.mi[rk], mk.mi[rk + 1], ok[rk + 1]); Cj(mk.mi[rk], ok[rk + 1], ok[rk]); Cj(ok[rk], ok[rk + 1], tk[0][rk + 1]); Cj(ok[rk], tk[0][rk + 1], tk[0][rk]); } } else for (rk = 0; rk + 1 < ck; rk++) { Cj(mk.mi[rk], mk.mi[rk + 1], tk[0][rk + 1]); Cj(mk.mi[rk], tk[0][rk + 1], tk[0][rk]); }
mk.fim = tk[wj]; bk.push(mk);
}
for (zj = 0; zj < 10; zj++) ek(zj);
var fk = Bj(0, oj, 0), gk = []; bk.forEach(function (ik) { gk = gk.concat(ik.mi); });
for (xj = 0; xj < gk.length; xj++) Cj(fk, gk[(xj + 1) % gk.length], gk[xj]);
function hk(ik) {
var jk = bk[ik], kk = bk[(ik + 1) % 10], lk = Math.PI / 2 + uj * 2 * (ik + 1), mk = jk.topo[0], nk = kk.topo[1], ok, pk, qk = mk.length - 1;
function rk(vk) { var wk = Math.atan2(jj.v[vk * 3 + 2], jj.v[vk * 3]) - lk; while (wk < -Math.PI) wk += b; while (wk > Math.PI) wk -= b; return wk; }
for (ok = 0; ok + 1 < qk; ok++) { Cj(mk[ok], nk[ok], nk[ok + 1]); Cj(mk[ok], nk[ok + 1], mk[ok + 1]); }
var sk = null, tk = [[mk[qk], nk[qk]]]; for (yj = vj; yj >= 1; yj--) tk.push([jk.fim[vj + yj], kk.fim[vj - yj]]);
tk.forEach(function (vk, wk) {
var xk = [vk[0]], yk = vk[0] * 3, zk = vk[1] * 3, Ak = Math.sqrt(jj.v[yk] * jj.v[yk] + jj.v[yk + 2] * jj.v[yk + 2]), Bk = rk(vk[0]);
for (pk = 1; pk < sj; pk++) { var Ck = pk / sj; if (!wk) xk.push(Bj(jj.v[yk] * (1 - Ck) + jj.v[zk] * Ck, jj.v[yk + 1], jj.v[yk + 2] * (1 - Ck) + jj.v[zk + 2] * Ck)); else xk.push(Bj(Math.cos(lk + Bk * (1 - 2 * Ck)) * Ak, jj.v[yk + 1], Math.sin(lk + Bk * (1 - 2 * Ck)) * Ak)); }
xk.push(vk[1]);
if (!wk) { for (pk = 0; pk < sj; pk++) Cj(mk[qk - 1], xk[pk + 1], xk[pk]); Cj(mk[qk - 1], nk[qk - 1], vk[1]); } else Dj(sk, xk);
sk = xk;
});
var uk = []; for (pk = 0; pk <= sj; pk++) uk.push(Oj[(sj * (ik + 0.5) + pk) % tj]); Dj(sk, uk);
}
for (zj = 0; zj < 10; zj++) hk(zj);
}
var oi = 0.006;
function pi(jj) {
var kj = [], lj = oi; jj.forEach(function (mj) { if (mj[0] - oi > 0.01 && mj[1] > lj + 1e-6) { if (!kj.length) kj.push([jj[0][0] - oi, oi]); kj.push([mj[0] - oi, mj[1]]); lj = mj[1]; } });
return kj;
}
function qi(jj) { var kj = pi(jj).reverse(); kj.push([0, oi]); return kj; }
function ri(jj, kj, lj, mj) {
var nj = mj.N > 20, oj = mj.N > 14, pj = lj.A, qj = lj.B, rj = lj.C / 2, sj = Math.min(lj.D / 2, rj - 0.004), tj = lj.E / 2, uj = rj / 0.76, vj = nj ? 72 : oj ? 48 : 28, wj, xj;
var yj = Math.max(rj * mi.parede, tj * 1.04), zj = yj - tj, Aj = 0.026 * uj, Bj = qj - mi.desce * rj;
function Cj(Pj) { return tj + zj * Pj; }
var Dj = [[tj - Aj, 0]], Ej = nj ? 4 : oj ? 2 : 1;
for (wj = 1; wj <= Ej; wj++) { var Fj = Math.PI / 2 * wj / Ej; Dj.push([tj - Aj + Aj * Math.sin(Fj), Aj * (1 - Math.cos(Fj))]); }
function Gj(Pj, Qj, Rj) {
var Sj = Cj(Qj), Tj = Cj(Rj), Uj = mi.h * uj; Dj.push([Sj, Pj - Uj * 0.5]);
if (nj) Dj.push([Sj + (Tj - Sj) * 0.7, Pj - Uj * 0.3], [Sj + (Tj - Sj) * 0.93, Pj - Uj * 0.02], [Tj, Pj + Uj * 0.5]); else if (oj) Dj.push([Sj + (Tj - Sj) * 0.8, Pj - Uj * 0.25], [Tj, Pj + Uj * 0.4]); else Dj.push([Tj, Pj + Uj * 0.5]);
}
Gj(qj * mi.y1, mi.r1a, mi.r1b); Gj(qj * mi.y2, mi.r2a, mi.r2b); var Hj = Dj.concat([[yj, qj]]);
var Ij = lj.ab > 0 ? qi(Hj) : [[0, qj]];
if (oj) Dj.push([yj, qj - 0.022 * uj], [yj + 0.012 * uj, qj - 0.007], [sj - 0.006, qj - 0.007], [sj - 0.005, Bj + 0.008 * uj], [sj, Bj + 0.008 * uj], [sj, qj - 0.005], [sj - 0.005, qj]); else Dj.push([yj, qj]);
T(jj, Dj.concat(Ij), vj, { c: [0, 0, 0] });
if (lj.ab > 0) return Hj;
var Jj = Bj + mi.anel * rj, Kj = Bj + mi.abaTopo * rj, Lj = Bj + mi.aba * rj, Mj = Math.min(0.004, (rj - sj) * 0.8), Nj = rj - Mj;
var Oj = oj ? [[sj - 0.035 * uj, qj - 0.004], [sj - 0.035 * uj, Jj - 0.012 * rj - Mj], [rj * 0.945, Kj - Mj], [rj * 0.97, Lj + (Kj - Lj) * 0.6 - Mj], [Nj, Lj - 0.003], [Nj, Bj + 0.006 * uj], [Math.min(Nj, sj - 0.003), Bj + 0.004 * uj], [Nj, Bj]] : [[sj - 0.035 * uj, qj - 0.004], [rj * 0.98, Bj]];
Oj = Oj.concat(nj ? [[rj - 0.0015, Bj], [rj, Bj + 0.003], [rj * 0.998, Lj], [rj * 0.9955, Lj + (Kj - Lj) * 0.7], [rj * 0.988, Kj]] : [[rj, Bj], [rj * 0.998, Lj], [rj * 0.988, Kj]]);
ni(kj, { perfil: Oj, ya: Jj, A: pj, Rc: rj }, nj, oj);
return Hj;
}
function si(jj, kj) {
var lj = jj.D, mj = jj.H, nj = jj.Hc > 0 ? jj.Hc : mj * 0.784, oj = jj.Dc > 0 ? jj.Dc : lj * 0.993, pj = jj.Db > 0 ? jj.Db : lj * 0.763;
var qj = oj / 2, rj = pj / 2, sj = Math.round(jj.tipo || 0), tj = kj.N + 8, uj = [], vj = ja("corpo", "Reservatório", o), wj = ja("tampa", "Tampa", o), xj = jj.cj > 0 && kj.N > 20 ? r[1] : kj;
var yj;
if (sj === 1 || sj === 2) {
nj = jj.Hc > 0 ? jj.Hc : mj * 0.93; qj = lj / 2;
yj = ii(uj, vj, jj, kj, qj, mj, tj);
} else {
yj = ri(vj.m, wj.m, { A: mj, B: nj, C: lj, D: oj, E: pj, ab: jj.ab }, xj);
}
if (sj === 1 || sj === 2) uj.unshift(vj); else uj.unshift(vj, wj);
uj.interior = { perfil: pi(yj) };
var zj = yj;
if (sj === 0 && jj.mc > 0) ki(uj, Hj, nj * 0.557, lj * 0.505, xj, jj.lg > 0 ? Math.PI / 4 : 0);
if (sj === 2 && jj.mc > 0) ki(uj, Hj, mj * 0.5, qj * 0.95, kj);
var Aj = ja("conexoes", "Adaptadores com flange", q, true), Bj = ja("conexoes-anel", "Anéis de vedação dos adaptadores", p, true);
var Cj = sj === 1 || sj === 2, Dj = Cj ? qj * 0.96 : rj * 1.03, Ej = Cj ? qj * 0.96 : qj * 0.97, Fj = lj / 2 + 0.004;
function Gj(qk, rk, sk, tk, uk) {
var vk = Math.cos(rk), wk = -Math.sin(rk), xk = ai(qk), yk = Math.max(xk.od / 2000 * 1.08, Math.min(xk.B / 2000, sk)) + 0.004, zk = Math.max(Hj(sk), sj === 2 && rk === Math.PI && sk > mj * 0.83 ? qj * 0.926 : 0), Ak = Math.max(zk, Hj(sk + yk * 0.8), Hj(Math.max(0.006, sk - yk * 0.8)));
tk = zk;
var Bk = Math.min(0.02, Ak - tk) + 0.0015, Ck = Math.min(yk, sk);
var Dk = 0.01 + yk * yk / (2 * tk); if (Cj) Dk = Math.max(Dk, tk - Hj(sk + yk) + 0.01);
T(vj.m, [[Ck + 0.008, -Dk], [Ck + 0.0015, Bk - 0.001], [Ck, Bk]], kj.n + 6, { c: [vk * tk, sk, wk * tk], eixo: [vk, 0, wk] });
fi(Aj, Bj, { c: [vk * (tk + Bk), sk, wk * (tk + Bk)], eixo: [vk, 0, wk], dn: qk, ate: uk - tk - Bk, esp: Bk + 0.012, piso: sk }, kj);
}
function Hj(qk) {
for (var rk = 1; rk < zj.length; rk++) if (zj[rk][1] >= qk && zj[rk][1] > zj[rk - 1][1]) return zj[rk - 1][0] + (zj[rk][0] - zj[rk - 1][0]) * Math.max(0, qk - zj[rk - 1][1]) / (zj[rk][1] - zj[rk - 1][1]);
return qj;
}
var Ij = sj === 0 && jj.lg > 0;
var Jj = jj.aS > 0 ? jj.aS : (Ij && jj.dS > 0 ? jj.dS : (Ij ? 32 : 25)), Kj = jj.aE > 0 ? jj.aE : (Ij && jj.dE > 0 ? jj.dE : 25);
var Lj = sj === 0 && !Ij ? qj + 0.192 : qj + 0.03, Mj = jj.yS > 0 ? jj.yS : 0.03;
Gj(Jj, 0, Mj, Dj, Lj);
var Nj = jj.yE > 0 ? jj.yE : nj * 0.86;
Gj(Kj, Math.PI, Nj, Ej, Ej + 0.06);
if (jj.a2 > 0) Gj(jj.a2, jj.g2 || 0, Mj, Dj, Lj);
if (!(sj === 0 && jj.lg > 0)) {
if (jj.aX > 0 && jj.yX > 0) Gj(jj.aX, jj.gX || 0, jj.yX, qj * 0.96, Fj + jj.aX / 2000);
if (jj.aL > 0 && jj.yL > 0) Gj(jj.aL, jj.gL || 0, jj.yL, Cj ? qj * 0.96 : rj, Fj + jj.aL / 2000);
}
uj.push(Aj, Bj);
if (sj === 0 && jj.lg > 0) {
var Oj = jj.dE > 0 ? jj.dE : 25, Pj = jj.dS > 0 ? jj.dS : 32, Qj = jj.dX > 0 ? jj.dX : 32, Rj = jj.dL > 0 ? jj.dL : 32;
var Sj = {}, Tj = function (qk) { return Math.cos(qk); }, Uj = function (qk) { return -Math.sin(qk); };
var Vj = function (qk, rk, sk) { return [Tj(qk) * rk, sk, Uj(qk) * rk]; };
var Wj = function (qk) { return qk / 2000; };
var Xj = a.HidGeo || (typeof require === "function" ? (function () { try { return require("./biminstgeo.js"); } catch (qk) { return null; } })() : null);
Xj = a.HidGeo || Xj;
var Yj = function (qk, rk, sk, tk, uk, vk, wk, xk) {
if (!Xj || !Xj.registro) throw new Error("HidGeo.registro indisponível (js/biminstgeo.js)");
var yk = uk + wk / 2, zk = Xj.registro({ centro: [Tj(tk) * yk, vk, Uj(tk) * yk], dir: [Tj(tk), 0, Uj(tk)], comprimento: wk, dn: sk, material: "pvc_soldavel", variante: xk ? "soldavel" : "bruto", acessorio: xk ? "registro_esfera" : "registro_gaveta", varMaterial: xk ? "pvc_soldavel" : "latao" },
{ lod: kj.N > 20 ? "medio" : "longe", frente: [0, 1, 0] });
(zk.partes || []).forEach(function (Ak) {
var Bk = qk + "-" + Ak.papel, Ck = Sj[Bk] || (Sj[Bk] = ja(Bk, rk + " (" + Ak.papel + ")", Ah[Ak.acab || Ak.papel] || l, true)), Dk = Ck.m.v.length / 3, Ek;
for (Ek = 0; Ek < Ak.malha.pos.length; Ek++) Ck.m.v.push(Ak.malha.pos[Ek]);
for (Ek = 0; Ek < Ak.malha.idx.length; Ek++) Ck.m.f.push(Ak.malha.idx[Ek] + Dk);
});
};
var Zj = 0.07;
var _j = ja("lig-boia", "Torneira de boia (corpo e balão)", f, true), $j = ja("lig-boia-haste", "Torneira de boia (haste)", l, true);
var ak = Math.PI, bk = Nj, ck = Math.min(0.26, qj * 0.45), dk = ai(Oj), ek = Hj(bk), fk = dk.B * dk.B / 8e6 / ek + 0.02, gk = ek - fk - dk.A / 1000 * 0.6;
gi(_j, $j, _j, { c: Vj(ak, gk, bk), eixo: [-Tj(ak), 0, -Uj(ak)], dn: Oj, alc: ck }, kj);
var hk = ja("lig-saida", "Saída: toco de tubo (consumo)", q, true), ik = 0, jk = qj + 0.03, kk = Mj;
W(hk.m, [Vj(ik, jk - 0.005, kk), Vj(ik, jk + 0.04, kk)], Wj(Pj), kj.n, { rc: 0 });
Yj("lig-saida-reg", jj.rs > 0 ? "Saída: registro de esfera (RE)" : "Saída: registro de gaveta", Pj, ik, jk + 0.04, kk, Zj, jj.rs > 0);
W(hk.m, [Vj(ik, jk + 0.04 + Zj, kk), Vj(ik, jk + 0.04 + Zj + 0.05, kk)], Wj(Pj), kj.n, { rc: 0 });
var lk = -Math.PI / 2, mk = nj * 0.93, nk = 0.07, ok = Fj + 0.04 + Zj + 0.05 + Wj(Rj), pk = ja("lig-extravasor", "Extravasor e limpeza (tubo descendente)", q, true);
Gj(Qj, lk, mk, qj * 0.96, Fj);
Gj(Rj, lk, nk, rj, Fj);
W(pk.m, [Vj(lk, Fj - 0.005, mk), Vj(lk, ok, mk), Vj(lk, ok, 0.02)], Wj(Qj), kj.n, { rc: 0.03 });
W(pk.m, [Vj(lk, Fj - 0.005, nk), Vj(lk, Fj + 0.04, nk)], Wj(Rj), kj.n, { rc: 0 });
Yj("lig-limpeza-reg", "Limpeza: registro de gaveta", Rj, lk, Fj + 0.04, nk, Zj);
W(pk.m, [Vj(lk, Fj + 0.04 + Zj, nk), Vj(lk, ok, nk)], Wj(Rj), kj.n, { rc: 0 });
uj.push(_j, $j, hk, pk);
Object.keys(Sj).forEach(function (qk) { uj.push(Sj[qk]); });
}
if (sj === 0 && Kh()) { uj.forEach(function (qk) { qk.semSombra = qk !== vj && qk !== wj; }); li(vj, 30); li(wj, 30); }
return uj;
}
function ti(jj, kj) {
var lj = jj.C, mj = jj.W, nj = jj.H, oj = -lj / 2, pj = jj.yc > 0 ? jj.yc : 0.03 + mj / 2, qj = [], rj = kj.N, sj = lj / 0.266;
var tj = jj.yc > 0, uj = tj ? "metal preto" : n, vj = tj ? "alumínio fundido" : m;
var wj = ja("base", "Pé", uj), xj = ja("voluta", "Carcaça em voluta e bocais", vj), yj = ja("motor", "Motor", uj), zj = ja("ventilador", "Tampa traseira", g);
var Aj = oj + 0.055 * sj, Bj = 0.06 * sj, Cj = Aj + Bj, Dj = lj / 2, Ej = Math.min(mj * 0.44, pj - 0.004), Fj = Math.min(mj * 0.4, pj - 0.006), Gj = (Cj + Dj) / 2;
var Hj = jj.xr > 0 ? oj + jj.xr : Aj + Bj * 0.45;
Q(wj.m, { x0: Gj - 0.05 * sj, x1: Gj + 0.05 * sj, y0: 0, y1: 0.008, z0: -mj / 2, z1: mj / 2, r: 0.002, rad: 0.01 }, kj);
L(wj.m, [O(0.008, Gj, 0, 0.04 * sj, mj * 0.36, 0.008, 2), O(pj - Fj * 0.8, Gj, 0, 0.03 * sj, mj * 0.2, 0.008, 2)]);
T(xj.m, [[Ej * 0.4, 0], [Ej * 0.92, 0.004], [Ej, 0.012], [Ej, Bj - 0.012], [Ej * 0.92, Bj - 0.004], [Ej * 0.5, Bj]], rj, { c: [Aj, pj, 0], eixo: [1, 0, 0] });
var Ij = [], Jj = kj.N > 20 ? 18 : 9, Kj;
for (Kj = 0; Kj <= Jj; Kj++) { var Lj = Kj / Jj, Mj = Math.PI * 0.5 + Lj * Math.PI * 1.55, Nj = Ej * (0.72 + 0.2 * Lj); Ij.push([Aj + Bj * 0.45, pj + Nj * Math.cos(Mj), Nj * Math.sin(Mj)]); }
var Oj = Ij[Ij.length - 1];
Ij.push([Aj + Bj * 0.45, Oj[1] + 0.012, Oj[2] * 0.4], [Hj, nj - 0.05, 0]);
W(xj.m, Ij, Ej * 0.2, Math.max(8, kj.n - 2), { rc: 0, arco: kj.arco, raio: function (Pj, Qj) { return Ej * (0.1 + 0.14 * Math.min(1, Pj / (Qj * 0.8))); } });
[[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (Pj) { T(xj.m, [[0.007, 0], [0.007, 0.008], [0, 0.009]], 6, { c: [Aj, pj + Pj[0] * Ej * 0.72, Pj[1] * Ej * 0.72], eixo: [-1, 0, 0] }); });
T(xj.m, [[0.016, 0], [0.017, 0.02], [0.022, 0.034], [0.022, 0.05]], kj.n + 4, { c: [Hj, nj - 0.05, 0], eixo: [0, 1, 0] });
T(xj.m, [[0.019, 0], [0.019, Aj - oj - 0.012], [0.023, Aj - oj - 0.01], [0.023, Aj - oj]], kj.n + 4, { c: [Aj, pj, 0], eixo: [-1, 0, 0] });
T(yj.m, [[Fj * 0.9, 0], [Fj, 0.006], [Fj, Dj - Cj - 0.03], [Fj * 0.96, Dj - Cj - 0.012]], rj, { c: [Cj, pj, 0], eixo: [1, 0, 0] });
[[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (Pj) { W(yj.m, [[Cj, pj + Pj[0] * Fj * 0.78, Pj[1] * Fj * 0.78], [Dj - 0.004, pj + Pj[0] * Fj * 0.78, Pj[1] * Fj * 0.78]], 0.0035, 6, { rc: 0 }); });
Q(yj.m, { x0: Cj + (Dj - Cj) * 0.2, x1: Cj + (Dj - Cj) * 0.72, y0: pj + Fj * 0.7, y1: pj + Fj + 0.03 * sj, z0: -Fj * 0.45, z1: Fj * 0.45, r: 0.006, rad: 0.01 }, kj);
T(zj.m, [[Fj * 0.96, 0], [Fj * 0.96, 0.014], [Fj * 0.7, 0.02], [0, 0.021]], rj, { c: [Dj - 0.02, pj, 0], eixo: [1, 0, 0] });
[0.25, 0.75].forEach(function (Pj) { Q(zj.m, { x0: Cj + (Dj - Cj) * Pj - 0.02, x1: Cj + (Dj - Cj) * Pj + 0.02, y0: pj - Fj * 0.5, y1: pj - Fj * 0.3, z0: Fj * 0.96, z1: Fj * 1.01, r: 0.002, rad: 0.004 }, { k: 1, kv: 1 }); });
qj.push(wj, xj, yj, zj);
if (tj) qj.push(D("logo", "DANCOR", "#F2F2F2", [Cj + (Dj - Cj) * 0.46, pj + Fj * 0.7 + (Fj * 0.3 + 0.03 * sj) * 0.55, Fj * 0.45], [0, 0, 1], [1, 0, 0], (Dj - Cj) * 0.4, 0.012));
return qj;
}
function ui(jj, kj) {
var lj = jj.W, mj = jj.P, nj = jj.H, oj = jj.mod > 2.5 ? 3 : jj.mod > 1.5 ? 2 : 1, pj = [], qj = kj.N;
var rj = ja("corpo", "Corpo da ducha", f), sj = ja("espalhador", "Espalhador", k), tj = ja("ligacoes", "Rosca, cordão e puxador", l, true), uj = ja("puxador", "Cordão e puxador", f, true);
if (oj === 3) {
var vj = 0.02, wj = Math.max(0.07, lj * 0.42), xj = nj * 0.92, yj = 0.022, zj = Math.min(lj, mj * 0.42);
var Aj = ja("corpo-preto", "Corpo do aquecedor", g), Bj = ja("cromado", "Braço e espalhador", d);
Q(Aj.m, { x0: -wj / 2, x1: wj / 2, y0: vj - xj, y1: vj, z0: 0.004, z1: 0.075, r: 0.012, rad: 0.02 }, kj);
Q(sj.m, { x0: -wj * 0.32, x1: wj * 0.32, y0: vj - xj * 0.55, y1: vj - xj * 0.4, z0: 0.075, z1: 0.078, r: 0.001, rad: 0.006 }, { k: 1, kv: 1 });
Q(Bj.m, { x0: -0.022, x1: 0.022, y0: vj - 0.012, y1: vj + 0.002, z0: 0.06, z1: mj - zj + 0.01, r: 0.004, rad: 0.008 }, kj);
Q(Bj.m, { x0: -lj / 2, x1: lj / 2, y0: vj - yj, y1: vj - 0.004, z0: mj - zj, z1: mj, r: 0.004, rad: 0.012 }, kj);
Q(Aj.m, { x0: -lj / 2 + 0.008, x1: lj / 2 - 0.008, y0: vj - yj - 0.002, y1: vj - yj + 0.002, z0: mj - zj + 0.008, z1: mj - 0.008, r: 0.001, rad: 0.008 }, kj);
var Cj = ja("bicos", "Bicos do espalhador", j), Dj = kj.N > 20 ? 9 : 4, Ej, Fj;
for (Ej = 0; Ej < Dj; Ej++) for (Fj = 0; Fj < Dj; Fj++) T(Cj.m, [[0.0025, 0], [0.002, 0.003], [0, 0.0034]], kj.N > 20 ? 6 : 4, { c: [-lj / 2 + 0.025 + (lj - 0.05) * Ej / (Dj - 1), vj - yj - 0.002, mj - zj + 0.025 + (zj - 0.05) * Fj / (Dj - 1)], eixo: [0, -1, 0] });
T(tj.m, [[0.0105, 0], [0.0105, 0.02], [0.012, 0.022], [0.012, 0.03]], kj.n, { c: [0, 0, 0.03], eixo: [0, 0, -1] });
T(uj.m, [[0, 0], [0.01, 0.003], [0.01, 0.012], [0.007, 0.015], [0, 0.016]], 16, { c: [0, vj - xj * 0.47, 0.078], eixo: [0, 0, 1] });
pj.push(Aj, Bj, Cj, D("logo", "LORENZETTI", "#E8E8E8", [0, vj - xj * 0.25, 0.075], [0, 0, 1], [1, 0, 0], wj * 0.8, 0.012));
} else if (oj === 2) {
var Gj = u(jj.Hc, 0.237), Hj = u(jj.Ex, 0.21 * lj / 0.265), Ij = u(jj.Ez, 0.13 * mj / 0.476), Jj = 0.022, Kj = 0.016;
[[0.004, mj * 0.45, Kj], [mj * 0.45, mj * 0.75, Kj * 0.8], [mj * 0.75, mj, Kj * 0.56]].forEach(function (ck) { Q(rj.m, { x0: -lj / 2, x1: lj / 2, y0: Jj - ck[2], y1: Jj, z0: ck[0], z1: ck[1], r: 0.003, rad: 0.008 }, kj); });
Q(rj.m, { x0: -lj / 2, x1: lj / 2, y0: Jj - Gj, y1: Jj - Kj + 0.002, z0: 0.004, z1: 0.04, r: 0.008, rad: 0.012 }, kj);
var Lj = mj - 0.02 - Ij, Mj = mj - 0.02, Nj = Jj - Kj * 0.56 - 0.004;
Q(sj.m, { x0: -Hj / 2, x1: Hj / 2, y0: Nj, y1: Jj - Kj * 0.56 + 0.001, z0: Lj, z1: Mj, r: 0.002, rad: 0.012 }, kj);
var Oj = ja("bicos", "Bicos do espalhador", j), Pj = kj.N > 20 ? 11 : 5, Qj = kj.N > 20 ? 7 : 3, Rj, Sj;
for (Rj = 0; Rj < Pj; Rj++) for (Sj = 0; Sj < Qj; Sj++) {
var Tj = -Hj / 2 + 0.012 + (Hj - 0.024) * Rj / (Pj - 1), Uj = Lj + 0.012 + (Ij - 0.024) * Sj / (Qj - 1);
T(Oj.m, [[0.0028, 0], [0.0022, 0.004], [0, 0.0045]], kj.N > 20 ? 8 : 5, { c: [Tj, Nj + 0.0005, Uj], eixo: [0, -1, 0] });
}
pj.push(Oj);
Q(sj.m, { x0: -lj / 2 + 0.012, x1: lj / 2 - 0.012, y0: Jj - Kj - 0.018, y1: Jj - Kj + 0.001, z0: 0.038, z1: 0.05, r: 0.002, rad: 0.004 }, kj);
for (Rj = 0; Rj < 11; Rj++) T(Oj.m, [[0.003, 0], [0.003, 0.005], [0, 0.0055]], 6, { c: [-lj / 2 + 0.03 + (lj - 0.06) * Rj / 10, Jj - Kj - 0.009, 0.05], eixo: [0, 0, 1] });
[-1, 1].forEach(function (ck) {
var dk = ck * (lj / 2 - 0.012);
W(rj.m, [[dk, Jj - Gj + 0.035, 0.045], [dk, Jj - Kj * 0.8 - 0.002, mj * 0.62]], 0.007, 8, { rc: 0 });
Q(rj.m, { x0: dk - 0.008, x1: dk + 0.008, y0: Jj - Gj + 0.012, y1: Jj - Gj + 0.06, z0: 0.035, z1: 0.058, r: 0.003, rad: 0.004 }, kj);
T(tj.m, [[0.0045, 0], [0.0045, 0.003], [0, 0.0035]], 8, { c: [dk + ck * 0.008, Jj - Gj + 0.035, 0.047], eixo: [ck, 0, 0] });
});
Q(sj.m, { x0: -0.045, x1: 0.045, y0: Jj - Gj * 0.62, y1: Jj - Gj * 0.5, z0: 0.04, z1: 0.043, r: 0.001, rad: 0.004 }, { k: 1, kv: 1 });
T(sj.m, [[0.007, 0], [0.007, 0.003], [0.005, 0.005], [0, 0.0052]], 12, { c: [0.06, Jj - Gj + 0.03, 0.04], eixo: [0, 0, 1] });
pj.push(D("logo", "Zagonel", "#00A651", [0, Jj - Gj * 0.36, 0.04], [0, 0, 1], [1, 0, 0], 0.1, 0.024));
T(tj.m, [[0.0105, 0], [0.0105, 0.02], [0.012, 0.022], [0.012, 0.03]], kj.n, { c: [0, 0, 0.03], eixo: [0, 0, -1] });
W(uj.m, [[0, Jj - Gj, 0.025], [0, Jj - nj + 0.04, 0.025]], 0.0025, 6, { rc: 0 });
T(uj.m, [[0, 0], [0.006, 0.004], [0.009, 0.03], [0.007, 0.04], [0, 0.041]], kj.n, { c: [0, Jj - nj, 0.025] });
} else {
var Vj = lj / 2, Wj = lj / 0.182, Xj = mj - Vj, Yj = u(jj.Hc, 0.126), Zj = u(jj.Re, 0.075 * Wj), _j = -0.012;
var $j = _j - Yj;
T(rj.m, [[0, 0], [Zj * 0.98, 0], [Vj * 0.97, 0.004], [Vj, 0.014], [Vj * 0.95, 0.026], [Zj * 0.92, 0.036], [0.066 * Wj, 0.055], [0.052 * Wj, 0.085], [0.03 * Wj, 0.112], [0, Yj]], qj, { c: [0, $j, Xj] });
T(sj.m, [[0, 0], [Zj, 0], [Zj, 0.0015], [0, 0.0015]], qj, { c: [0, $j - 0.0015, Xj] });
var ak = ja("furos", "Furos do espalhador (75 × Ø0,9)", j), bk = [[0.018 * Wj, 8], [0.033 * Wj, 14], [0.048 * Wj, 22], [0.063 * Wj, 31]];
if (kj.N > 20) bk.forEach(function (ck) { for (var dk = 0; dk < ck[1]; dk++) { var ek = b * dk / ck[1]; T(ak.m, [[0, 0], [0.0016, 0], [0.0016, 0.0008], [0, 0.0008]], 6, { c: [Math.cos(ek) * ck[0], $j - 0.0022, Xj + Math.sin(ek) * ck[0]] }); } });
else bk.forEach(function (ck) { T(ak.m, [[ck[0] - 0.0015, 0], [ck[0] + 0.0015, 0], [ck[0] + 0.0015, 0.0008], [ck[0] - 0.0015, 0.0008]], qj, { c: [0, $j - 0.0022, Xj] }); });
pj.push(ak);
Q(rj.m, { x0: -Vj * 0.62, x1: Vj * 0.62, y0: _j - 0.075, y1: _j - 0.002, z0: 0.004, z1: Xj - Vj * 0.5, r: 0.014, rad: 0.03 }, kj);
pj.push(D("logo", "Zagonel", "#00A651", [0, _j - 0.002, (0.004 + Xj - Vj * 0.5) / 2 + 0.01], [0, 1, 0], [1, 0, 0], Math.min(0.07, Vj * 1.1), 0.016));
T(tj.m, [[0.0105, 0], [0.0105, 0.016], [0.012, 0.018], [0.012, 0.024]], kj.n, { c: [0, -0.024, 0.03], eixo: [0, 1, 0] });
W(uj.m, [[0, _j - 0.075, 0.07], [0, _j - nj + 0.04, 0.07]], 0.0025, 6, { rc: 0 });
T(uj.m, [[0, 0], [0.006, 0.004], [0.009, 0.03], [0.007, 0.04], [0, 0.041]], kj.n, { c: [0, _j - nj, 0.07] });
}
pj.push(rj, sj, tj, uj);
return pj;
}
function vi(jj, kj) {
var lj = jj.L, mj = jj.na, nj = jj.ch, oj = lj / 1044, pj = jj.fv > 1.5, qj = kj.N > 20, rj = kj.N > 14, sj = qj ? 28 : rj ? 16 : 8, tj = [], uj, vj;
var wj = pj ? "ABS azul" : "ABS branco", xj = ja("corpo", "Corpo da torneira", wj), yj = ja("haste", pj ? "Haste e catraca de regulagem" : "Haste", pj ? "ABS azul" : "Alumínio"), zj = ja("flutuador", "Flutuador", "Polipropileno azul"), Aj = ja("terminal", "Terminal da haste", wj);
function Bj(mk, nk, ok, pk) { var qk = [[ok * 0.93, mk], [ok, mk + 0.0012]], rk; if (!qj) return qk.concat([[ok, nk]]); for (rk = mk + 0.0015; rk + pk <= nk; rk += pk) qk.push([ok, rk + pk * 0.2], [ok - 0.0009, rk + pk * 0.7]); qk.push([ok, nk]); return qk; }
var Cj = [[0.0072, 0.012], [0.0072, 0]].concat(Bj(0, 0.0165, 0.0102, 0.00181), [[0.0128, 0.0167]], Bj(0.0167, 0.033, 0.0132, 0.00181), [[0.0151, 0.0332], [0.0153, 0.0336], [0.0153, 0.0374], [0.0151, 0.0378], [0.0113, 0.038], [0.0113, 0.0575], [0.0098, 0.0585], [0.0098, 0.0775], [0.0108, 0.078], [0.0109, 0.0785], [0.0109, 0.0832], [0.0105, 0.0837], [0, 0.0837]]);
T(xj.m, Cj, sj, { c: [0, 0, 0], eixo: [1, 0, 0] });
T(xj.m, [[0.0065, 0], [0.0065, 0.0235], [0.0062, 0.024], [0.0046, 0.024], [0.0046, 0.015]], qj ? 20 : 10, { c: [0.047, 0, 0], eixo: [0, -1, 0] });
var Dj = 0.0664, Ej = -0.0169;
[-1, 1].forEach(function (mk) { Q(xj.m, { x0: Dj - 0.0068, x1: Dj + 0.0112, y0: Ej - 0.0058, y1: -0.006, z0: mk * 0.0056 - 0.0014, z1: mk * 0.0056 + 0.0014, r: 0.0006, rad: 0.0013 }, kj); });
T(xj.m, [[0.0021, -0.0078], [0.0021, 0.0078]], qj ? 12 : 6, { c: [Dj, Ej, 0], eixo: [0, 0, 1] });
var Fj = Dj, Gj = Ej, Hj = 0.019; if (pj) { Fj = Dj + 0.0195; Gj = Ej - 0.0278; Hj = 0.002; }
var Ij = jj.W / 2, Jj = qj ? 5 : rj ? 3 : 1, Kj = [], Lj = pj ? 0.0846 : 0.1021, Mj = 0.0673;
function Nj(mk, nk) { Kj.push([mk, nk, Mj - nk]); }
for (uj = 0; uj <= Jj; uj++) { var Oj = Math.PI / 2 * uj / Jj; Nj(-0.0541 + 0.0135 * (1 - Math.cos(Oj)), 0.0577 - 0.0135 * (1 - Math.sin(Oj))); }
Nj(-0.0018, 0.0622); if (rj) { Nj(-0.0018, 0.0666); Nj(-0.0011, 0.0673); Nj(0.0042, 0.0673); Nj(0.0049, 0.0666); } else { Nj(-0.0018, 0.0673); Nj(0.0049, 0.0673); }
if (rj) { Nj(0.0049, 0.0634); Nj(0.0018, 0.0628); Nj(0.0018, 0.0608); }
Nj(0.0049, 0.0605); Nj(0.0107, 0.0598); for (uj = 1; uj <= Jj; uj++) { Oj = Math.PI / 2 * uj / Jj; Nj(0.0107 + 0.0155 * Math.sin(Oj), 0.0598 - 0.0155 * (1 - Math.cos(Oj))); }
function Pj(mk, nk) { var ok = Math.cos(mk), pk = Math.sin(mk), qk = 9, rk = 0; Kj.forEach(function (sk) { [-1, 1].forEach(function (tk) { var uk = Hj + nj + (Lj + tk * sk[1]) * nk, vk = sk[0] * nk; qk = Math.min(qk, Gj - pk * uk + ok * vk); rk = Math.max(rk, Fj + ok * uk + pk * vk); }); }); return [rk, qk]; }
var Qj = 1, Rj = 0.2; for (vj = 0; vj < 30; vj++) { var Sj = -0.3, Tj = 0.9; for (uj = 0; uj < 40; uj++) { Rj = (Sj + Tj) / 2; if (Pj(Rj, Qj)[1] > -mj) Sj = Rj; else Tj = Rj; } Qj = t(Qj * (1 + (lj - Pj(Rj, Qj)[0]) / 0.2), 0.5, 1.6); }
var Uj = Math.cos(Rj), Vj = Math.sin(Rj), Wj = Hj + nj; function Xj(mk, nk, ok) { return [Fj + Uj * mk + Vj * nk, Gj - Vj * mk + Uj * nk, ok]; } var Yj = [Uj, -Vj, 0];
var Zj = qj ? 10 : rj ? 6 : 3, _j = Kj.map(function (mk) { var nk = Ij - mk[2] * Qj; return O(0, 0, 0, mk[1] * Qj, nk, nk * 0.92, Zj).map(function (ok) { return Xj(Wj + Lj * Qj + ok[0], mk[0] * Qj, ok[2]); }); });
L(zj.m, _j);
if (qj) {
var $j = [[0.0259, 0], [0.02645, 0], [0.0266, -0.0004]].map(function (mk) { var nk = 0.0128 + mk[1], ok = 0.0272, pk = [], qk, rk, sk; for (qk = -1; qk < 2; qk += 2) for (rk = 0; rk <= 8; rk++) { sk = Math.PI * rk / 8 * qk; pk.push(Xj(Wj + (Lj + qk * (ok + nk * Math.sin(Math.PI * rk / 8))) * Qj, mk[0] * Qj, -nk * Math.cos(sk) * qk * Qj)); } return pk; });
L(zj.m, $j);
ki(tj, null, 0, 0.064 * Qj, { N: 20 }, 0, function (mk, nk, ok) { return Xj(Wj + Lj * Qj - mk, (0.0266 + (ok ? -0.0004 : 0.0005)) * Qj, nk); });
tj[tj.length - 1].id = "relevo"; tj[tj.length - 1].nome = "Marca em relevo no flutuador"; tj[tj.length - 1].material = "Polipropileno azul";
}
function ak(mk, nk, ok, pk, qk) { L(mk, [nk, ok].map(function (rk) { return O(0, 0, 0, pk, qk, Math.min(pk, qk) * 0.35, kj.k).map(function (sk) { return Xj(rk, sk[0], sk[2]); }); })); }
var bk = Wj + (pj ? -0.004 : 0.0195 * Qj), ck = Wj + (pj ? 0.0062 : 0.0278) * Qj; ak(zj.m, bk, Wj + (Lj - 0.058) * Qj, 0.0076 * Qj, 0.0062 * Qj); ak(Aj.m, ck, ck + 0.0054 * Qj, 0.0028 * Qj, 0.0068 * Qj);
if (!pj) {
T(yj.m, [[0.0032, -0.008], [0.0032, nj + 0.006]], qj ? 16 : 8, { c: Xj(Hj, 0, 0), eixo: Yj });
T(Aj.m, [[0.0066, 0], [0.0068, 0.0004], [0.0068, 0.0078 * Qj], [0.0082, 0.0086 * Qj], [0.0082, 0.0205 * Qj]], qj ? 20 : 10, { c: Xj(Wj, 0, 0), eixo: Yj });
T(yj.m, [[0.0046, -0.0025], [0.0046, 0.0125]], qj ? 14 : 8, { c: Xj(0.0035, 0, 0), eixo: Yj });
} else {
var dk = Math.sqrt((Fj - Dj) * (Fj - Dj) + (Gj - Ej) * (Gj - Ej)), ek = [(Fj - Dj) / dk, (Gj - Ej) / dk, 0], fk = [-ek[1], ek[0], 0], gk = 0.0034, hk = 0.0094, ik = Math.acos((gk - hk) / dk);
function leque(mk, nk) {
var ok = [], pk, qk, rk = qj ? 14 : rj ? 8 : 4, sk = qj ? 8 : rj ? 4 : 2;
for (qk = 0; qk <= rk; qk++) { pk = -ik + 2 * ik * qk / rk; ok.push([Fj + (ek[0] * Math.cos(pk) + fk[0] * Math.sin(pk)) * (hk - nk), Gj + (ek[1] * Math.cos(pk) + fk[1] * Math.sin(pk)) * (hk - nk), mk]); }
for (qk = 0; qk <= sk; qk++) { pk = ik + 2 * (Math.PI - ik) * qk / sk; ok.push([Dj + (ek[0] * Math.cos(pk) + fk[0] * Math.sin(pk)) * (gk - nk), Ej + (ek[1] * Math.cos(pk) + fk[1] * Math.sin(pk)) * (gk - nk), mk]); }
return ok;
}
L(yj.m, qj ? [leque(0.0004, 0), leque(-0.0066, 0), leque(-0.0066, 0.0011), leque(-0.0052, 0.0011)] : [leque(0.0004, 0), leque(-0.0066, 0)]);
var jk = qj ? 20 : rj ? 12 : 9, kk = [0.0002, 0.0066].map(function (mk) { var nk = [], ok; for (var pk = 0; pk < jk * 2; pk++) { ok = qj ? (pk % 4 < 2 ? 0.0104 : 0.0097) : 0.0100; nk.push([Fj + Math.cos(b * pk / jk / 2) * ok, Gj + Math.sin(b * pk / jk / 2) * ok, mk]); } return nk; }); L(yj.m, kk);
if (qj) [-1, 1].forEach(function (mk) { L(yj.m, [-0.0074, 0.0074].map(function (nk) { var ok = []; for (var pk = 0; pk <= 8; pk++) { var qk = -1.44 + 2.88 * pk / 8, rk = Math.cos(qk) * 0.0064 * mk, sk = Math.sin(qk) * 0.0064; ok.push([Fj + rk * 0.80 - sk * 0.60, Gj + rk * 0.60 + sk * 0.80, nk]); } return ok; })); });
else T(yj.m, [[0.0064, -0.0074], [0.0064, 0.0074]], rj ? 10 : 6, { c: [Fj, Gj, 0], eixo: [0, 0, 1] });
var lk = [[-0.0046, -0.0038], [-0.0030, -0.0038], [-0.0024, -0.0021], [0.0024, -0.0021], [0.0030, -0.0038], [0.0046, -0.0038], [0.0046, 0.0038], [0.0030, 0.0038], [0.0024, 0.0021], [-0.0024, 0.0021], [-0.0030, 0.0038], [-0.0046, 0.0038]];
L(yj.m, [0.004, Wj - 0.002].map(function (mk) { return lk.map(function (nk) { return Xj(mk, nk[0], nk[1]); }); }));
}
tj.push(xj, yj, Aj, zj); if (Kh()) tj.forEach(function (mk) { if (mk.id !== "relevo") li(mk, 34); else mk.semSombra = true; });
return tj;
}
function wi(jj, kj) {
if (jj.fv > 0.5) return vi(jj, kj);
var lj = jj.L, mj = jj.H, nj = jj.W, oj = lj / 0.1665, pj = 0.106 * oj, qj = 0.033 * mj / 0.25, rj = qj - mj, sj = nj / 2 * 0.9, tj = kj.N, uj = kj.n, vj = [];
var wj = ja("corpo", "Corpo e boia", f), xj = ja("porca", "Porca de união e regulador", g), yj = ja("regulador", "Regulagem de nível", n);
T(wj.m, [[0.0105, 0], [0.0105, 0.016 * oj], [0.0085, 0.017 * oj], [0, 0.0172 * oj]], uj, { c: [0, 0, 0], eixo: [1, 0, 0] });
T(xj.m, [[0.0155, 0], [0.0155, 0.02 * oj], [0.013, 0.022 * oj], [0, 0.0222 * oj]], kj.N > 20 ? 18 : 8, { c: [0.018 * oj, 0, 0], eixo: [1, 0, 0] });
T(wj.m, [[0.0095, 0], [0.0095, pj - 0.05 * oj], [0, pj - 0.05 * oj]], uj, { c: [0.04 * oj, 0, 0], eixo: [1, 0, 0] });
Q(wj.m, { x0: pj - 0.02 * oj, x1: lj - 0.018 * oj, y0: -0.014, y1: qj, z0: -0.015, z1: 0.015, r: 0.006, rad: 0.012 }, kj);
T(yj.m, [[0.015, 0], [0.015, 0.016 * oj], [0.012, 0.018 * oj], [0, 0.0185 * oj]], kj.N > 20 ? 16 : 8, { c: [lj - 0.0185 * oj, -0.003, 0], eixo: [1, 0, 0] });
T(wj.m, [[0, 0], [sj * 0.82, 0], [sj * 0.82, 0.018], [sj * 0.6, 0.026], [0.012, 0.03], [0, 0.03]], tj, { c: [pj, -0.044, 0] });
var zj = mj / 0.25;
T(wj.m, [[0, 0], [sj * 0.95, 0], [sj, 0.006 * zj], [sj, 0.098 * zj], [sj * 0.92, 0.104 * zj], [0, 0.104 * zj]], tj, { c: [pj, -0.152 * zj, 0] });
T(wj.m, [[0, 0], [sj * 0.68, 0], [sj * 0.68, rj * -1 - 0.152 * mj / 0.25 + 0.002], [0, rj * -1 - 0.152 * mj / 0.25 + 0.002]], tj, { c: [pj, rj, 0] });
vj.push(wj, xj, yj, D("logo", "DOCOL", "#8A8F96", [pj, -0.1 * mj / 0.25, sj + 0.0002], [0, 0, 1], [1, 0, 0], sj * 1.1, 0.011));
return vj;
}
function xi(jj, kj) {
var lj = jj.W, mj = jj.H, nj = jj.P, oj = [], pj = ja("gabinete", "Gabinete", f), qj = ja("painel", "Painel e visor", g), rj = ja("ligacoes", "Ligações e chaminé", l, true);
Q(pj.m, { x0: -lj / 2, x1: lj / 2, y0: 0, y1: mj, z0: 0.004, z1: nj, r: 0.012, rad: 0.03 }, kj);
R(qj.m, { x0: -lj * 0.3, x1: lj * 0.3, y0: mj * 0.18, y1: mj * 0.4, z0: nj - 0.004, z1: nj + 0.003, r: 0.002, rad: 0.012 }, kj);
T(qj.m, [[0.016, 0], [0.016, 0.01], [0.012, 0.014]], kj.n, { c: [lj * 0.18, mj * 0.29, nj], eixo: [0, 0, 1] });
T(qj.m, [[0.016, 0], [0.016, 0.01], [0.012, 0.014]], kj.n, { c: [-lj * 0.18, mj * 0.29, nj], eixo: [0, 0, 1] });
var sj = jj.ch != null && jj.ch < 0.5;
(sj ? [lj * 0.25, -lj * 0.25] : [lj * 0.25, 0, -lj * 0.25]).forEach(function (tj) { T(rj.m, [[0.012, 0], [0.012, 0.05], [0.015, 0.052], [0.015, 0.062]], kj.n, { c: [tj, 0, nj * 0.45], eixo: [0, -1, 0] }); });
if (!sj) T(rj.m, [[0.034, 0], [0.034, 0.1]], kj.n + 4, { c: [0, mj, nj * 0.5], eixo: [0, 1, 0] });
oj.push(pj, qj, rj);
return oj;
}
function yi(jj, kj) {
var lj = jj.L, mj = jj.H, nj = jj.sp, oj = jj.bv, pj = jj.hv, qj = jj.bb, rj = jj.hb, sj = jj.et, tj = Math.max(2, Math.round(jj.nb || 0)), uj = jj.met > 0.5;
var vj = uj ? 0.002 : 0.0005, wj = uj ? 0.004 : 0.0008;
var xj = ja("estrutura", uj ? "Estrutura metálica (pilares, vigas, barrotes, travessas e diagonais)" : "Estrutura de madeira (pilares, vigas, barrotes, travessas e diagonais)", uj ? "metal preto" : "madeira escura");
var yj = ja("tablado", uj ? "Chapa xadrez do tablado" : "Tablado de tábuas", uj ? j : "madeira deck"), zj = [xj, yj];
var Aj = Math.max(nj, mj - sj - rj - pj), Bj = lj / 2 - nj / 2;
function Cj(Nj, Oj, Pj, Qj, Rj, Sj, Tj) { Q(Nj, { x0: Oj, x1: Pj, y0: Qj, y1: Rj, z0: Sj, z1: Tj, r: vj, rad: wj }, kj); }
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (Nj) { Cj(xj.m, Nj[0] * Bj - nj / 2, Nj[0] * Bj + nj / 2, 0, Aj, Nj[1] * Bj - nj / 2, Nj[1] * Bj + nj / 2); });
[-1, 1].forEach(function (Nj) { Cj(xj.m, -lj / 2, lj / 2, Aj, Aj + pj, Nj * Bj - oj / 2, Nj * Bj + oj / 2); });
for (var Dj = 0; Dj < tj; Dj++) { var Ej = -lj / 2 + qj / 2 + (lj - qj) * Dj / (tj - 1); Cj(xj.m, Ej - qj / 2, Ej + qj / 2, Aj + pj, Aj + pj + rj, -lj / 2, lj / 2); }
Cj(yj.m, -lj / 2, lj / 2, mj - sj, mj, -lj / 2, lj / 2);
var Fj = Aj / 2, Gj = Math.min(nj, pj) * 0.8, Hj = nj * 0.6, Ij = nj * 0.5, Jj = Math.min(0.05, Aj * 0.1), Kj = Aj - Math.min(0.05, Aj * 0.1);
function Lj(Nj, Oj, Pj, Qj, Rj, Sj) { L(xj.m, [O(Pj, Nj, Oj, Ij / 2, Ij / 2, wj, kj.k), O(Sj, Qj, Rj, Ij / 2, Ij / 2, wj, kj.k)]); }
var Mj = Bj - nj / 2 - Ij / 2;
[-1, 1].forEach(function (Nj) {
Cj(xj.m, -Bj + nj / 2, Bj - nj / 2, Fj - Gj / 2, Fj + Gj / 2, Nj * Bj - Hj / 2, Nj * Bj + Hj / 2);
Cj(xj.m, Nj * Bj - Hj / 2, Nj * Bj + Hj / 2, Fj - Gj / 2, Fj + Gj / 2, -Bj + nj / 2, Bj - nj / 2);
if (Aj > 4 * Ij) { Lj(-Mj, Nj * Bj, Jj, Mj, Nj * Bj, Kj); Lj(Mj, Nj * Bj, Jj, -Mj, Nj * Bj, Kj); Lj(Nj * Bj, -Mj, Jj, Nj * Bj, Mj, Kj); Lj(Nj * Bj, Mj, Jj, Nj * Bj, -Mj, Kj); }
});
return zj;
}
function zi(jj, kj) {
var lj = jj.D / 2, mj = jj.H, nj = jj.Lh > 0 ? jj.Lh : jj.D, oj = jj.hz > 0.5, pj = lj + 0.004, qj = Math.min(lj * 0.22, 0.075), rj = [];
var sj = Math.min(kj.N, 24), tj = Math.min(kj.n, 8);
var uj = ja("corpo", "Corpo de inox", "Inox polido"), vj = ja("tampas", "Tampas de ABS", "Vermelho"), wj = ja("ligacoes", "Ligações", e, true);
var xj = oj ? nj : mj, yj = oj ? -xj / 2 : 0, zj = oj ? { c: [0, lj, pj], eixo: [1, 0, 0] } : { c: [0, 0, pj] }, Aj = yj + qj, Bj = yj + xj - qj, Cj = (Aj + Bj) / 2;
var Dj = [[lj * 0.9, Aj], [lj * 0.982, Aj]];
[Aj + 0.04, Aj + 0.075, Cj - 0.02, Cj + 0.015, Bj - 0.075, Bj - 0.04].forEach(function (Ij) { Dj.push([lj * 0.982, Ij - 0.01], [lj * 0.95, Ij], [lj * 0.982, Ij + 0.01]); });
Dj.push([lj * 0.982, Bj], [lj * 0.9, Bj]);
T(uj.m, Dj, sj, zj);
T(vj.m, [[lj * 0.9, Aj], [lj, Aj - qj * 0.2], [lj * 0.9, yj + qj * 0.22], [lj * 0.55, yj + qj * 0.05], [0, yj]], sj, zj);
T(vj.m, [[0, yj + xj], [lj * 0.55, yj + xj - qj * 0.05], [lj * 0.9, yj + xj - qj * 0.22], [lj, Bj + qj * 0.2], [lj * 0.9, Bj]], sj, zj);
if (oj) {
var Ej = function (Ij, Jj, Kj, Lj, Mj, Nj) { Q(vj.m, { x0: Ij, x1: Jj, y0: Kj, y1: Lj, z0: Mj, z1: Nj, r: 0, rad: 0.004 }, { kv: 0, k: 1 }); };
Ej(xj / 2 - qj * 0.25, xj / 2 + 0.012, lj * 0.82, lj * 1.22, pj - lj * 0.42, pj + lj * 0.42);
[-xj * 0.34, xj * 0.34].forEach(function (Ij) {
T(vj.m, [[lj * 0.98, Ij - 0.016], [lj * 1.004, Ij - 0.012], [lj * 1.004, Ij + 0.012], [lj * 0.98, Ij + 0.016]], sj, zj);
[-1, 1].forEach(function (Jj) { Ej(Ij - 0.012, Ij + 0.012, 0, lj * 0.36, pj + Jj * lj * 0.74 - 0.012, pj + Jj * lj * 0.74 + 0.012); });
Ej(Ij - 0.012, Ij + 0.012, 0, 0.012, pj - lj * 0.74, pj + lj * 0.74);
});
}
var Fj = jj.xa;
[Fj, -Fj].forEach(function (Ij) { T(wj.m, [[0.013, 0], [0.013, 0.03], [0.017, 0.032], [0.017, 0.045]], tj, { c: [Ij, 0, pj], eixo: [0, -1, 0] }); });
if (jj.vs > 0.5 && jj.vh > 0) {
var Gj = ja("valvula-seguranca", "Válvula de segurança (entrada de água fria)", l, true), Hj = jj.vh;
T(Gj.m, [[0.016, 0], [0.016, Hj * 0.3], [0.024, Hj * 0.35], [0.024, Hj * 0.75], [0.016, Hj * 0.8], [0.016, Hj]], tj, { c: [Fj, -Hj, pj], eixo: [0, 1, 0] });
T(Gj.m, [[0.01, 0], [0.01, 0.04]], tj, { c: [Fj, -Hj * 0.55, pj], eixo: [0, 0, 1] });
rj.push(Gj);
}
rj.unshift(uj, vj); rj.push(wj);
return rj;
}
function Ai(jj, kj) {
if (jj.ix > 0.5) return zi(jj, kj);
var lj = jj.D, mj = lj / 2, nj = jj.H, oj = jj.Lh > 0 ? jj.Lh : lj, pj = jj.hz > 0.5, qj = [], rj = kj.N + 8;
var sj = ja("corpo", pj ? "Corpo do boiler (horizontal)" : "Corpo do boiler", f), tj = ja("cintas", "Cintas e tampos", k), uj = ja("ligacoes", "Ligações", l, true);
var vj = mj + 0.004, wj = Math.min(mj * 0.18, 0.06);
if (!pj) {
T(sj.m, [[0, 0], [mj * 0.7, 0.004], [mj * 0.96, wj * 0.55], [mj, wj], [mj, nj - wj], [mj * 0.96, nj - wj * 0.55], [mj * 0.7, nj - 0.004], [0, nj]], rj, { c: [0, 0, vj] });
[wj, nj - wj].forEach(function (Dj) { T(tj.m, [[mj * 1.005, Dj - 0.012], [mj * 1.012, Dj - 0.008], [mj * 1.012, Dj + 0.008], [mj * 1.005, Dj + 0.012]], rj, { c: [0, 0, vj], fechado: true }); });
if (jj.gas > 0.5) {
var xj = ja("chamine", "Defletor e saída da chaminé", j);
T(xj.m, [[mj * 0.28, 0], [mj * 0.32, 0.03], [mj * 0.32, 0.08], [mj * 0.2, 0.1], [mj * 0.17, 0.1], [mj * 0.17, 0.22]], kj.n + 6, { c: [0, nj, vj], eixo: [0, 1, 0] });
qj.push(xj);
}
} else {
T(sj.m, [[0, -oj / 2], [mj * 0.7, -oj / 2 + 0.004], [mj * 0.96, -oj / 2 + wj * 0.55], [mj, -oj / 2 + wj], [mj, oj / 2 - wj], [mj * 0.96, oj / 2 - wj * 0.55], [mj * 0.7, oj / 2 - 0.004], [0, oj / 2]], rj, { c: [0, mj, vj], eixo: [1, 0, 0] });
[-oj / 2 + wj, oj / 2 - wj].forEach(function (Dj) { T(tj.m, [[mj * 1.005, Dj - 0.012], [mj * 1.012, Dj - 0.008], [mj * 1.012, Dj + 0.008], [mj * 1.005, Dj + 0.012]], rj, { c: [0, mj, vj], eixo: [1, 0, 0], fechado: true }); });
[-oj / 2 + oj * 0.2, oj / 2 - oj * 0.2].forEach(function (Dj) { Q(tj.m, { x0: Dj - 0.02, x1: Dj + 0.02, y0: mj * 0.2, y1: mj * 1.8, z0: 0, z1: vj * 0.35, r: 0.003, rad: 0.006 }, kj); });
}
var yj = jj.xa, zj = jj.gas > 0.5 && !pj ? nj : 0, Aj = jj.gas > 0.5 && !pj ? 1 : -1;
[yj, -yj].forEach(function (Dj) { T(uj.m, [[0.013, 0], [0.013, 0.03], [0.017, 0.032], [0.017, 0.045]], kj.n, { c: [Dj, zj, vj], eixo: [0, Aj, 0] }); });
if (jj.vs > 0.5 && jj.vh > 0) {
var Bj = ja("valvula-seguranca", "Válvula de segurança (entrada de água fria)", l, true), Cj = jj.vh;
T(Bj.m, [[0.016, 0], [0.016, Cj * 0.3], [0.024, Cj * 0.35], [0.024, Cj * 0.75], [0.016, Cj * 0.8], [0.016, Cj]], kj.n, { c: [yj, -Cj, vj], eixo: [0, 1, 0] });
T(Bj.m, [[0.01, 0], [0.01, 0.04]], kj.n, { c: [yj, -Cj * 0.55, vj], eixo: [0, 0, 1] });
qj.push(Bj);
}
qj.unshift(sj, tj); qj.push(uj);
return qj;
}
function Bi(jj, kj) {
var lj = jj.L, mj = jj.H, nj = jj.P, oj = [], pj = ja("corpo", "Corpo", f), qj = kj.N + 8;
var rj = -mj / 2, sj = -nj / 2, tj = [[sj, rj + 0.03], [sj, mj / 2 - 0.02], [sj + 0.02, mj / 2], [nj / 2 - 0.06, mj / 2], [nj / 2 - 0.012, mj / 2 - 0.03], [nj / 2, mj * 0.1],
[nj / 2 - 0.006, rj + mj * 0.3], [nj / 2 - 0.035, rj + 0.03], [nj / 2 - 0.09, rj], [sj + 0.03, rj + 0.004]];
var uj = Y(X(tj, 3), qj);
function vj(Aj, Bj) { return uj.map(function (Cj) { return [Aj, Cj[1] * Bj, Cj[0] * Bj + (1 - Bj) * 0.0]; }); }
L(pj.m, [vj(-lj / 2, 0.9), vj(-lj / 2 + 0.004, 0.97), vj(-lj / 2 + 0.015, 1), vj(lj / 2 - 0.015, 1), vj(lj / 2 - 0.004, 0.97), vj(lj / 2, 0.9)]);
oj.push(pj);
var wj = ja("saida", "Saída de ar", g), xj = ja("aleta", "Aleta", f);
Q(wj.m, { x0: -lj * 0.44, x1: lj * 0.44, y0: rj + 0.002, y1: rj + 0.012, z0: nj / 2 - 0.1, z1: nj / 2 - 0.035, r: 0.003, rad: 0.01 }, kj);
var yj = Y(X([[nj / 2 - 0.095, rj + 0.004], [nj / 2 - 0.04, rj - 0.006], [nj / 2 - 0.035, rj - 0.002], [nj / 2 - 0.09, rj + 0.008]], 2), 16);
L(xj.m, [-lj * 0.43, -lj * 0.428, lj * 0.428, lj * 0.43].map(function (Aj, Bj) { var Cj = Bj === 0 || Bj === 3 ? 0.98 : 1; return yj.map(function (Dj) { return [Aj, Dj[1], Dj[0] * Cj]; }); }));
oj.push(wj, xj);
var zj = ja("visor", "Visor", g);
R(zj.m, { x0: lj * 0.3, x1: lj * 0.38, y0: -mj * 0.02, y1: mj * 0.04, z0: nj / 2 - 0.006, z1: nj / 2 + 0.002, r: 0.002, rad: 0.006 }, kj);
oj.push(zj);
return oj;
}
function Ci(jj, kj) {
var lj = jj.L, mj = jj.H, nj = jj.P, oj = [], pj = ja("gabinete", "Gabinete", f), qj = kj.N;
Q(pj.m, { x0: -lj / 2, x1: lj / 2 - 0.004, y0: -mj / 2 + 0.03, y1: mj / 2, z0: -nj / 2 + 0.006, z1: nj / 2 - 0.004, r: 0.008, rad: 0.018 }, kj);
oj.push(pj);
var rj = -lj * 0.12, sj = Math.min(lj * 0.36, mj * 0.42), tj = nj / 2 - 0.004;
var uj = ja("abertura", "Abertura e hélice", g), vj = ja("grade", "Grade do ventilador", j);
T(uj.m, [[sj, 0], [sj, 0.004], [0, 0.004]], qj, { c: [rj, 0, tj - 0.003], eixo: [0, 0, 1] });
T(uj.m, [[sj * 0.16, 0], [sj * 0.16, 0.03], [0, 0.04]], kj.n, { c: [rj, 0, tj - 0.05], eixo: [0, 0, 1] });
for (var wj = 0; wj < 3; wj++) {
var xj = b * wj / 3, yj = Math.cos(xj), zj = Math.sin(xj), Aj = Math.cos(xj + 0.9), Bj = Math.sin(xj + 0.9);
L(uj.m, [[[rj + yj * sj * 0.15, zj * sj * 0.15, tj - 0.04], [rj + Aj * sj * 0.15, Bj * sj * 0.15, tj - 0.03], [rj + Aj * sj * 0.15, Bj * sj * 0.15, tj - 0.026], [rj + yj * sj * 0.15, zj * sj * 0.15, tj - 0.036]],
[[rj + yj * sj * 0.88, zj * sj * 0.88, tj - 0.042], [rj + Aj * sj * 0.88, Bj * sj * 0.88, tj - 0.022], [rj + Aj * sj * 0.88, Bj * sj * 0.88, tj - 0.018], [rj + yj * sj * 0.88, zj * sj * 0.88, tj - 0.038]]]);
}
var Cj = kj.N > 20 ? 6 : 3;
for (var Dj = 1; Dj <= Cj; Dj++) { var Ej = sj * (0.18 + 0.82 * Dj / Cj); T(vj.m, [[Ej - 0.004, 0], [Ej, 0], [Ej, 0.008], [Ej - 0.004, 0.008]], qj, { c: [rj, 0, tj], eixo: [0, 0, 1], fechado: true }); }
for (var Fj = 0; Fj < 4; Fj++) { var Gj = b * Fj / 4 + 0.4; W(vj.m, [[rj + Math.cos(Gj) * sj * 0.15, Math.sin(Gj) * sj * 0.15, tj + 0.005], [rj + Math.cos(Gj) * sj, Math.sin(Gj) * sj, tj + 0.005]], 0.003, 5, { rc: 0 }); }
oj.push(uj, vj);
var Hj = ja("tampa-valvulas", "Tampa das válvulas", k), Ij = ja("valvulas", "Válvulas de serviço", l, true);
Q(Hj.m, { x0: lj / 2 - 0.006, x1: lj / 2, y0: -mj / 2 + 0.05, y1: -mj / 2 + mj * 0.55, z0: -nj * 0.2, z1: nj * 0.3, r: 0.002, rad: 0.01 }, kj);
[0, jj.Af || 0.04].forEach(function (Oj, Pj) { T(Ij.m, [[0.011, 0], [0.011, 0.03], [0.014, 0.032], [0.014, 0.045]], kj.n, { c: [lj / 2 - 0.045, -mj / 2 + mj / 4 + Oj, 0], eixo: [1, 0, 0] }); });
var Jj = ja("pes", "Pés", j);
[-1, 1].forEach(function (Oj) { Q(Jj.m, { x0: Oj * lj * 0.35 - 0.04, x1: Oj * lj * 0.35 + 0.04, y0: -mj / 2, y1: -mj / 2 + 0.032, z0: -nj / 2, z1: nj / 2, r: 0.004, rad: 0.008 }, kj); });
var Kj = ja("serpentina", "Serpentina (traseira)", k);
var Lj = kj.N > 20 ? 14 : 6;
for (var Mj = 0; Mj < Lj; Mj++) { var Nj = -mj / 2 + 0.06 + (mj - 0.1) * Mj / (Lj - 1); Q(Kj.m, { x0: -lj / 2 + 0.03, x1: lj / 2 - 0.08, y0: Nj, y1: Nj + 0.006, z0: -nj / 2, z1: -nj / 2 + 0.008, r: 0.001, rad: 0.002 }, { k: 1, kv: 0 }); }
oj.push(Hj, Ij, Jj, Kj);
return oj;
}
function Di(jj, kj) {
var lj = jj.L, mj = jj.H, nj = jj.P, oj = [], pj = -mj / 2, qj = ja("corpo", "Corpo (acima do forro)", k), rj = ja("painel", "Painel", f);
Q(qj.m, { x0: -lj * 0.43, x1: lj * 0.43, y0: pj + 0.03, y1: mj / 2, z0: -nj * 0.43, z1: nj * 0.43, r: 0.006, rad: 0.02 }, kj);
Q(rj.m, { x0: -lj / 2, x1: lj / 2, y0: pj, y1: pj + 0.034, z0: -nj / 2, z1: nj / 2, r: 0.012, rad: 0.03 }, kj);
oj.push(qj, rj);
var sj = ja("saidas", "Saídas de ar", g), tj = ja("aletas", "Aletas", f), uj = ja("grade", "Grade de retorno", k), vj = ja("linhas", "Grade (frestas)", j);
var wj = lj / 2 - 0.07, xj = nj / 2 - 0.07, yj = 0.05, zj = 0.62, Aj = lj > nj * 1.6;
var Bj = Aj ? [[0, nj / 2 - 0.09, lj * 0.8, 0.07]] : [[0, xj, zj * lj, yj], [0, -xj, zj * lj, yj], [wj, 0, yj, zj * nj], [-wj, 0, yj, zj * nj]];
Bj.forEach(function (Jj) {
Q(sj.m, { x0: Jj[0] - Jj[2] / 2, x1: Jj[0] + Jj[2] / 2, y0: pj - 0.001, y1: pj + 0.004, z0: Jj[1] - Jj[3] / 2, z1: Jj[1] + Jj[3] / 2, r: 0, rad: 0.01 }, { k: 2, kv: 0 });
Q(tj.m, { x0: Jj[0] - Jj[2] * 0.47, x1: Jj[0] + Jj[2] * 0.47, y0: pj - 0.006, y1: pj - 0.002, z0: Jj[1] - Jj[3] * 0.47, z1: Jj[1] + Jj[3] * 0.47, r: 0.001, rad: 0.008 }, { k: 2, kv: 1 });
});
var Cj = Math.min(lj, nj) * 0.26, Dj = Aj ? lj * 0.4 : Cj, Ej = Aj ? nj * 0.22 : Cj, Fj = Aj ? -nj * 0.12 : 0;
Q(uj.m, { x0: -Dj, x1: Dj, y0: pj - 0.004, y1: pj + 0.002, z0: Fj - Ej, z1: Fj + Ej, r: 0.002, rad: 0.012 }, kj);
var Gj = kj.N > 20 ? 12 : 5;
for (var Hj = 0; Hj < Gj; Hj++) { var Ij = Fj - Ej * 0.9 + Ej * 1.8 * Hj / (Gj - 1); Q(vj.m, { x0: -Dj * 0.9, x1: Dj * 0.9, y0: pj - 0.0052, y1: pj - 0.0038, z0: Ij - 0.002, z1: Ij + 0.002, r: 0, rad: 0.001 }, { k: 1, kv: 0 }); }
oj.push(sj, tj, uj, vj);
return oj;
}
function Ei(jj, kj) {
var lj = jj.L, mj = jj.H, nj = jj.P, oj = ja("corpo", "Corpo", f), pj = ja("saida", "Saída de ar", g), qj = ja("aleta", "Aleta", f);
Q(oj.m, { x0: -lj / 2, x1: lj / 2, y0: -mj / 2, y1: mj / 2, z0: -nj / 2, z1: nj / 2, r: 0.03, rad: 0.04 }, kj);
R(pj.m, { x0: -lj * 0.42, x1: lj * 0.42, y0: -mj * 0.4, y1: -mj * 0.05, z0: nj / 2 - 0.004, z1: nj / 2 + 0.002, r: 0.002, rad: 0.012 }, kj);
R(qj.m, { x0: -lj * 0.41, x1: lj * 0.41, y0: -mj * 0.3, y1: -mj * 0.16, z0: nj / 2, z1: nj / 2 + 0.008, r: 0.002, rad: 0.006 }, kj);
return [oj, pj, qj];
}
var Fi = "Concreto", Gi = "Brita";
function Hi(jj, kj, lj, mj) { L(jj, [kj.map(function (nj) { return [nj[0], lj, nj[1]]; }), kj.map(function (nj) { return [nj[0], mj, nj[1]]; })]); }
function Ii(jj, kj, lj, mj, nj, oj) { T(jj, [[kj, mj], [lj, mj], [lj, nj], [kj, nj]], oj, { c: [0, 0, 0], fechado: true }); }
function Ji(jj, kj, lj, mj, nj) { T(jj, [[kj, lj], [kj, mj]], nj, { c: [0, 0, 0] }); }
function Ki(jj, kj, lj) { Q(jj, { x0: -0.06, x1: 0.06, y0: kj, y1: kj + 0.015, z0: -0.012, z1: 0.012, r: 0.004, rad: 0.006 }, lj); }
function Li(jj, kj, lj, mj, nj, oj, pj) { Q(jj, { x0: kj, x1: lj, y0: mj, y1: nj, z0: oj, z1: pj, r: 0, rad: 0 }, { k: 1, kv: 0 }); }
function Mi(jj, kj) {
var lj = jj.Di / 2, mj = lj + jj.E, nj = kj.N, oj = -jj.Tt, pj = oj - jj.Hr, qj;
var rj = ja("aneis", "Anéis de concreto", Fi), sj = ja("tampa", "Tampa", Fi), tj = ja("grelha", "Grelha metálica", m), uj = ja("brita", "Envelope de brita", Gi);
var vj = Math.min(40, Math.max(1, Math.ceil(jj.Hr / jj.Ha - 1e-6))), wj = jj.Hr / vj;
for (qj = 0; qj < vj; qj++) Ii(rj.m, lj, mj, oj - (qj + 1) * wj + (qj + 1 < vj ? 0.003 : 0), oj - qj * wj, nj);
Ji(sj.m, mj + 0.02, -jj.Tt, 0, nj); Ki(sj.m, 0, kj);
var xj = -jj.Pg;
Ii(tj.m, lj - 0.03, lj - 0.002, xj - 0.03, xj, nj);
for (var yj = -lj + 0.05; yj < lj - 0.04; yj += 0.05) { var zj = Math.sqrt(Math.max(0, (lj - 0.015) * (lj - 0.015) - yj * yj)); if (zj > 0.02) Li(tj.m, -zj, zj, xj - 0.03, xj, yj - 0.005, yj + 0.005); }
var Aj = jj.Lb / 2, Bj = 8 * Math.ceil(nj / 8), Cj = pj - jj.Hb;
Hi(uj.m, [[-Aj, -Aj], [Aj, -Aj], [Aj, Aj], [-Aj, Aj]], Cj, pj);
function Dj(Rj) { var Sj = Math.cos(Rj), Tj = Math.sin(Rj), Uj = Aj / Math.max(Math.abs(Sj), Math.abs(Tj)); return [Sj * Uj, Tj * Uj]; }
function Ej(Rj, Sj) {
var Tj = v(Rj[1], Rj[0]), Uj = v(Rj[2], Rj[0]), Vj = z(Tj, Uj);
if (y(Vj, Sj) < 0) Rj = [Rj[0], Rj[3], Rj[2], Rj[1]];
var Wj = E(uj.m, Rj); uj.m.f.push(Wj, Wj + 1, Wj + 2, Wj, Wj + 2, Wj + 3);
}
for (qj = 0; qj < Bj; qj++) {
var Fj = b * qj / Bj, Gj = b * (qj + 1) / Bj, Hj = Dj(Fj), Ij = Dj(Gj), Jj = Math.cos(Fj), Kj = Math.sin(Fj), Lj = Math.cos(Gj), Mj = Math.sin(Gj), Nj = Math.cos((Fj + Gj) / 2), Oj = Math.sin((Fj + Gj) / 2);
var Pj = [mj * Jj, mj * Kj], Qj = [mj * Lj, mj * Mj];
Ej([[Pj[0], oj, Pj[1]], [Qj[0], oj, Qj[1]], [Ij[0], oj, Ij[1]], [Hj[0], oj, Hj[1]]], [0, 1, 0]);
Ej([[Pj[0], pj, Pj[1]], [Qj[0], pj, Qj[1]], [Ij[0], pj, Ij[1]], [Hj[0], pj, Hj[1]]], [0, -1, 0]);
Ej([[Hj[0], pj, Hj[1]], [Ij[0], pj, Ij[1]], [Ij[0], oj, Ij[1]], [Hj[0], oj, Hj[1]]], [Nj, 0, Oj]);
Ej([[Pj[0], pj, Pj[1]], [Qj[0], pj, Qj[1]], [Qj[0], oj, Qj[1]], [Pj[0], oj, Pj[1]]], [-Nj, 0, -Oj]);
}
return [rj, sj, tj, uj];
}
function Ni(jj, kj) {
var lj = jj.Di / 2, mj = lj + jj.E, nj = kj.N, oj = jj.mat > 0.5, pj = -jj.Tt, qj = pj - jj.H, rj = jj.Db / 2 > mj ? jj.Db / 2 : mj, sj = jj.Dt / 2 > 0.05 ? jj.Dt / 2 : mj;
var tj = ja("corpo", oj ? "Corpo de PRFV" : "Parede", oj ? n : Fi), uj = ja("fundo", "Fundo", oj ? n : Fi), vj = ja("tampa", "Tampa", oj ? n : m);
Ii(tj.m, lj, mj, qj, pj, nj);
Ji(uj.m, rj, qj - jj.Hl, qj, nj);
Ji(vj.m, sj, -jj.Tt, 0, nj); Ki(vj.m, 0, kj);
return [tj, uj, vj];
}
function Oi(jj, kj) {
var lj = jj.Li / 2, mj = jj.Wi / 2, nj = jj.E, oj = -jj.Tt, pj = oj - jj.H;
var qj = ja("paredes", "Paredes", Fi), rj = ja("fundo", "Laje de fundo", Fi), sj = ja("tampa", "Tampa", m), tj = [qj, rj, sj];
Li(qj.m, -lj - nj, -lj, pj, oj, -mj - nj, mj + nj); Li(qj.m, lj, lj + nj, pj, oj, -mj - nj, mj + nj);
Li(qj.m, -lj, lj, pj, oj, -mj - nj, -mj); Li(qj.m, -lj, lj, pj, oj, mj, mj + nj);
Li(rj.m, -lj - nj, lj + nj, pj - jj.Hl, pj, -mj - nj, mj + nj);
Li(sj.m, -lj - nj, lj + nj, -jj.Tt, 0, -mj - nj, mj + nj); Ki(sj.m, 0, kj);
if (jj.se > 0.5) { var uj = ja("septo", "Septo", Fi); Li(uj.m, jj.sx - 0.025, jj.sx + 0.025, -jj.sb, -jj.st, -mj, mj); tj.push(uj); }
if (jj.gr > 0.5) {
var vj = ja("grade", "Grade de barras", m), wj = jj.ga * Math.PI / 180, xj = (jj.H - 0.05) / Math.max(0.2, Math.sin(wj)), yj = pj + 0.02;
for (var zj = -mj + jj.eg / 2; zj <= mj - jj.eg / 2 + 1e-9; zj += jj.eg) W(vj.m, [[jj.gx, yj, zj], [jj.gx - Math.cos(wj) * xj, yj + Math.sin(wj) * xj, zj]], 0.006, 6, { rc: 0 });
tj.push(vj);
}
return tj;
}
function Pi(jj, kj) {
var lj = kj.k, mj = jj.H - jj.Ht, nj = ja("corpo", "Reservatório", n), oj = ja("tampa", "Tampa", n);
function pj(uj, vj) { var wj = Math.max(0, Math.min(1, uj / mj)), xj = (jj.Lb + (jj.Lt - jj.Lb) * wj) / 2 + (vj || 0), yj = (jj.Wb + (jj.Wt - jj.Wb) * wj) / 2 + (vj || 0); return O(uj, 0, 0, xj, yj, jj.Rc * (0.6 + 0.4 * wj) + (vj || 0), lj); }
var qj = [pj(0, -0.012), pj(0.012), pj(mj - 0.03), pj(mj - 0.03, 0.025), pj(mj, 0.025)], rj = { secoes: [0.008, mj * 0.5, mj].map(function (uj) { return { y: uj, pts: pj(uj, -0.008).map(function (vj) { return [vj[0], vj[2]]; }) }; }) };
if (jj.ab > 0) { L(nj.m, qj.concat([pj(mj, -0.008), pj(0.008, -0.008)])); var sj = [nj]; sj.interior = rj; return sj; }
L(nj.m, qj);
L(oj.m, [pj(mj, 0.03), pj(mj + Math.min(0.012, jj.Ht * 0.3), 0.03), pj(jj.H, -0.04)]);
var tj = [nj, oj]; tj.interior = rj; return tj;
}
function Qi(jj, kj) {
var lj = ja("gabinete", "Gabinete", f), mj = ja("bocas", "Bocas de 1\"", l, true), nj = kj.n + 4;
Q(lj.m, { x0: -jj.L / 2, x1: jj.L / 2, y0: 0, y1: jj.H, z0: -jj.Pp / 2, z1: jj.Pp / 2, r: 0.012, rad: 0.02 }, kj);
[-1, 1].forEach(function (oj) { T(mj.m, [[0.0167, 0], [0.0167, 0.035]], nj, { c: [0, jj.H, oj * jj.Pp / 4], eixo: [0, 1, 0] }); });
return [lj, mj];
}
function Ri(jj, kj) {
var lj = jj.la, mj = jj.ld, nj = jj.hj, oj = jj.ff, pj = jj.kk, qj = jj.ll, rj = jj.gg, sj = jj.lb, tj = jj.fb, uj = jj.fc, vj = kj.N, wj, xj;
var yj = -lj / 2, zj = yj + mj, Aj = lj / 2, Bj = nj * 0.92, Cj = nj * 0.95, Dj = jj.ds / 2000 + 0.014, Ej = jj.dr / 2000 + 0.014;
var Fj = yj + rj, Gj = pj - Ej * 1.25, Hj = zj + (Aj - zj) * 0.45;
var Ij = ja("base", "Pés", g), Jj = ja("carcaca", "Carcaça (caracol) e bocais", n), Kj = ja("motor", "Motor elétrico", n), Lj = ja("ventilador", "Tampa do ventilador", j);
[zj + uj, zj + uj + tj].forEach(function (Rj) {
Q(Ij.m, { x0: Rj - 0.025, x1: Rj + 0.025, y0: 0, y1: 0.012, z0: -sj / 2, z1: sj / 2, r: 0.002, rad: 0.008 }, kj);
Q(Ij.m, { x0: Rj - 0.02, x1: Rj + 0.02, y0: 0.012, y1: nj - Bj * 0.5, z0: -sj * 0.3, z1: sj * 0.3, r: 0.002, rad: 0.006 }, kj);
});
Q(Ij.m, { x0: yj + mj * 0.45 - 0.03, x1: yj + mj * 0.45 + 0.03, y0: 0, y1: 0.012, z0: -sj / 2, z1: sj / 2, r: 0.002, rad: 0.008 }, kj);
Q(Ij.m, { x0: yj + mj * 0.45 - 0.025, x1: yj + mj * 0.45 + 0.025, y0: 0.012, y1: nj - Cj * 0.55, z0: -sj * 0.3, z1: sj * 0.3, r: 0.002, rad: 0.006 }, kj);
T(Jj.m, [[Cj * 0.35, yj + 0.04], [Cj * 0.9, yj + 0.045], [Cj, yj + 0.06], [Cj, zj - 0.045], [Cj * 0.9, zj - 0.03], [Cj * 0.55, zj - 0.022]], vj, { c: [0, nj, 0], eixo: [1, 0, 0] });
T(Jj.m, [[Dj * 0.85, yj], [Dj * 1.05, yj + 0.003], [Dj * 1.05, yj + 0.05], [Cj * 0.4, yj + 0.06]], vj, { c: [0, nj, 0], eixo: [1, 0, 0] });
T(Jj.m, [[Cj * 0.55, zj - 0.025], [Cj * 0.62, zj - 0.02], [Cj * 0.62, zj], [Bj * 0.8, zj]], vj, { c: [0, nj, 0], eixo: [1, 0, 0] });
Q(Jj.m, { x0: yj + 0.05, x1: zj - 0.04, y0: nj + Cj * 0.1, y1: nj + Cj * 0.95, z0: 0, z1: Gj + Ej, r: 0.01, rad: 0.03 }, kj);
T(Jj.m, [[Ej * 1.25, nj + Cj * 0.7], [Ej * 1.1, nj + oj - 0.04], [Ej * 1.2, nj + oj - 0.03], [Ej * 1.2, nj + oj - 0.012], [Ej * 0.9, nj + oj]], vj, { c: [Fj, 0, Gj], eixo: [0, 1, 0] });
[[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (Rj) { T(Jj.m, [[0.007, 0], [0.007, 0.008], [0, 0.009]], 6, { c: [yj + 0.06, nj + Rj[0] * Cj * 0.78, Rj[1] * Cj * 0.78], eixo: [-1, 0, 0] }); });
var Mj = Aj - 0.1 - zj, Nj = [[Bj * 0.8, zj], [Bj, zj + 0.006], [Bj, zj + 0.03]];
for (wj = 1; wj <= 7; wj++) { var Oj = zj + 0.03 + (Mj - 0.03) * wj / 8; Nj.push([Bj, Oj - 0.008], [Bj * 0.955, Oj - 0.004], [Bj * 0.955, Oj + 0.004], [Bj, Oj + 0.008]); }
Nj.push([Bj, Aj - 0.1], [Bj * 0.96, Aj - 0.09]);
T(Kj.m, Nj, vj, { c: [0, nj, 0], eixo: [1, 0, 0] });
T(Lj.m, [[Bj * 0.96, Aj - 0.1], [Bj * 0.98, Aj - 0.095], [Bj * 0.98, Aj - 0.02], [Bj * 0.7, Aj - 0.005], [0, Aj]], vj, { c: [0, nj, 0], eixo: [1, 0, 0] });
for (xj = 0; xj < 8; xj++) { var Pj = b * xj / 8, Qj = Bj * 0.985; W(Lj.m, [[Aj - 0.095, nj + Qj * Math.cos(Pj), Qj * Math.sin(Pj)], [Aj - 0.02, nj + Qj * Math.cos(Pj), Qj * Math.sin(Pj)]], 0.003, 6, { rc: 0 }); }
Q(Kj.m, { x0: Hj - 0.04, x1: Hj + 0.04, y0: nj - 0.04, y1: nj + 0.045, z0: -(qj - 0.022), z1: -Bj * 0.6, r: 0.006, rad: 0.012 }, kj);
T(Kj.m, [[0.012, 0], [0.012, 0.02], [0.008, 0.022]], 8, { c: [Hj, nj, -(qj - 0.022)], eixo: [0, 0, -1] });
return [Ij, Jj, Kj, Lj];
}
function Si(jj, kj) {
var lj = Math.max(1, Math.min(3, Math.round(jj.n))), mj = Math.pow(jj.V / 3000, 1 / 3), nj = [], oj;
var pj = 2.28 * mj, qj = 1.49 * mj, rj = 1.21 * mj, sj = 2.22 * mj, tj = 1.72 * mj, uj = pj / 2, vj = sj / 2, wj = jj.hb, xj = jj.hj, yj = 0.07, zj = 0.09;
var Aj = function (gk) { return gk / 2000 + 0.002; };
var Bj = a.HidGeo || (typeof require === "function" ? (function () { try { return require("./biminstgeo.js"); } catch (gk) { return null; } })() : null);
Bj = a.HidGeo || Bj;
if (!Bj || !Bj.registro) throw new Error("HidGeo.registro indisponível (js/biminstgeo.js)");
var Cj = {};
function Dj(gk, hk, ik, jk) { return Cj[gk] || (Cj[gk] = ja(gk, hk, ik, jk)); }
function Ej(gk, hk, ik, jk, kk) { W(Dj(gk, hk, ik, true).m, jk, Aj(kk), kj.n, { rc: Math.min(0.05, Aj(kk) * 3) }); }
function Fj(gk, hk, ik, jk, kk, lk, mk, nk) {
var ok = ik === "valvula_retencao", pk = Bj.registro({ centro: kk, dir: lk, comprimento: mk, dn: jk, material: "pvc_soldavel", variante: ok ? "pvc" : "soldavel", acessorio: ik, varMaterial: "pvc_soldavel" },
{ lod: kj.N > 20 ? "medio" : "longe", frente: nk });
(pk.partes || []).forEach(function (qk) {
var rk = gk + "-" + qk.papel, sk = Dj(rk, hk + " (" + qk.papel + ")", Ah[qk.acab || qk.papel] || i, true), tk = sk.m.v.length / 3, uk;
for (uk = 0; uk < qk.malha.pos.length; uk++) sk.m.v.push(qk.malha.pos[uk]);
for (uk = 0; uk < qk.malha.idx.length; uk++) sk.m.f.push(qk.malha.idx[uk] + tk);
});
}
var Gj = Math.floor(lj / 2), Hj = [];
for (oj = 0; oj < Gj; oj++) Hj.push(-(jj.vao / 2 + uj + oj * (2 * uj + jj.gt)));
for (oj = 0; oj < lj - Gj; oj++) Hj.push(jj.vao / 2 + uj + oj * (2 * uj + jj.gt));
Hj.sort(function (gk, hk) { return gk - hk; });
var Ij = si({ D: pj, H: qj, Hc: rj, Dc: sj, Db: tj, Dt: 0, tipo: 0, mc: 1, aS: 0, aE: jj.dA, a2: 0, g2: 0, aX: 0, gX: 0, yX: 0, aL: 0, gL: 0, yL: 0, lg: jj.lg > 0 ? 1 : 0, dE: jj.dA, dS: jj.dS, dX: jj.dX, dL: jj.dX, rs: 1, yS: bi(jj.dS), cj: 1 }, kj);
Hj.forEach(function (gk, hk) {
Ij.forEach(function (ik) {
var jk = ja("cx" + (hk + 1) + "-" + ik.id, ik.nome + " (caixa " + (hk + 1) + ")", ik.material, ik.acessorio), kk = ik.m.v, lk;
for (lk = 0; lk < kk.length; lk += 3) jk.m.v.push(kk[lk + 2] + gk, kk[lk + 1] + wj, -kk[lk]);
jk.m.f = ik.m.f.slice(); if (ik.m.uv) jk.m.uv = ik.m.uv.slice(); if (ik.marca) jk.marca = ik.marca;
nj.push(jk);
});
});
var Jj = -(uj + jj.db), Kj = Jj + jj.dp, Lj = Kj + jj.la / 2, Mj = uj + 0.5, Nj = wj + xj, Oj = wj + bi(jj.dS), Pj = [], Qj = uj + 0.004 + 0.04 + yj + 0.05 + Aj(jj.dX);
Hj.forEach(function (gk) { Pj.push(gk + Qj); });
var Rj = Math.max.apply(null, Pj) + 0.5, Sj = Math.min(Hj[0] - uj, -0.3), Tj = Rj + 0.3;
var Uj = ja("base", "Base de concreto", "Concreto");
Q(Uj.m, { x0: Sj - jj.fo, x1: Tj, y0: 0, y1: wj, z0: Jj - jj.fo - 0.1, z1: Mj + 0.3, r: 0.01, rad: 0.03 }, kj);
nj.push(Uj);
Hj.forEach(function (gk, hk) {
var ik = -(vj + 0.19);
Ej("barr-succao", "Barrilete de sucção", n, [[gk, Oj, ik + 0.002], [gk, Oj, ik - 0.03]], jj.dS);
Fj("vr-succao-" + (hk + 1), "Retenção da sucção " + (hk + 1), "valvula_retencao", jj.dS, [gk, Oj, ik - 0.03 - zj / 2], [0, 0, -1], zj, [0, 1, 0]);
Ej("barr-succao", "Barrilete de sucção", n, [[gk, Oj, ik - 0.03 - zj], [gk, Oj, Jj], [gk, Nj, Jj]], jj.dS);
});
Ej("barr-succao", "Barrilete de sucção", n, [[Hj[0], Nj, Jj], [Hj[Hj.length - 1], Nj, Jj]], jj.dS);
var Vj = Jj + (jj.dp - yj) / 2;
Ej("barr-succao", "Barrilete de sucção", n, [[0, Nj, Jj], [0, Nj, Vj]], jj.dS);
Fj("re-bomba", "Registro de esfera da sucção da bomba", "registro_esfera", jj.dS, [0, Nj, Vj + yj / 2], [0, 0, 1], yj, [0, 1, 0]);
Ej("barr-succao", "Barrilete de sucção", n, [[0, Nj, Vj + yj], [0, Nj, Kj + 0.03]], jj.dS);
var Wj = Ri({ la: jj.la, ld: jj.ld, hj: xj, ff: jj.ff, kk: jj.kk, ll: jj.ll, gg: jj.gg, lb: jj.lb, fb: jj.fb, fc: jj.fc, ds: jj.bs, dr: jj.br }, kj);
Wj.forEach(function (gk) {
var hk = ja("bomba-" + gk.id, gk.nome, gk.material, gk.acessorio), ik = gk.m.v, jk;
for (jk = 0; jk < ik.length; jk += 3) hk.m.v.push(-ik[jk + 2], ik[jk + 1] + wj, ik[jk] + Lj);
hk.m.f = gk.m.f.slice(); nj.push(hk);
});
var Xj = -(jj.kk - (jj.br / 2000 + 0.014) * 1.25), Yj = Kj + jj.gg, Zj = wj + xj + jj.ff, _j = Zj + 0.12, $j = _j + zj + 0.1, ak = Zj + jj.ha;
Ej("barr-recalque", "Barrilete de recalque", n, [[Xj, Zj - 0.01, Yj], [Xj, _j, Yj]], jj.dR);
Fj("vr-recalque", "Retenção do recalque", "valvula_retencao", jj.dR, [Xj, _j + zj / 2, Yj], [0, 1, 0], zj, [1, 0, 0]);
Ej("barr-recalque", "Barrilete de recalque", n, [[Xj, _j + zj, Yj], [Xj, $j, Yj]], jj.dR);
Fj("re-recalque", "Registro de esfera do recalque", "registro_esfera", jj.dR, [Xj, $j + yj / 2, Yj], [0, 1, 0], yj, [1, 0, 0]);
Ej("barr-recalque", "Barrilete de recalque", n, [[Xj, $j + yj, Yj], [Xj, ak, Yj]], jj.dR);
var bk = Dj("marca-ar01", "Ponta marcada AR-01 (segue para o reservatório superior)", f, true);
T(bk.m, [[Aj(jj.dR) + 0.012, 0], [Aj(jj.dR) + 0.012, 0.01], [Aj(jj.dR) * 1.5, 0.01], [0, 0.05]], kj.n + 4, { c: [Xj, ak, Yj], eixo: [0, 1, 0] });
Q(bk.m, { x0: Xj, x1: Xj + 0.11, y0: ak - 0.05, y1: ak - 0.005, z0: Yj - 0.002, z1: Yj + 0.002, r: 0.001, rad: 0.004 }, { k: 1, kv: 1 });
nj.push(D("etiqueta-ar01", "AR-01", "#1A1A1A", [Xj + 0.055, ak - 0.0275, Yj + 0.002], [0, 0, 1], [1, 0, 0], 0.1, 0.04));
var ck = wj + rj * 0.86, dk = vj * 0.97 + 0.06;
Hj.forEach(function (gk, hk) {
Ej("alimentacao", "Alimentação (boia)", n, [[gk, ck, dk - 0.005], [gk, ck, dk + jj.ext]], jj.dA);
if (hk === 0) {
var ik = Dj("marca-alp01", "Entrada marcada ALP-01 (vem do hidrômetro)", f, true);
Q(ik.m, { x0: gk + 0.02, x1: gk + 0.13, y0: ck - 0.025, y1: ck + 0.025, z0: dk + jj.ext - 0.002, z1: dk + jj.ext + 0.002, r: 0.001, rad: 0.004 }, { k: 1, kv: 1 });
T(ik.m, [[Aj(jj.dA) + 0.012, 0], [Aj(jj.dA) + 0.012, 0.01], [Aj(jj.dA) * 0.6, 0.01]], kj.n + 4, { c: [gk, ck, dk + jj.ext - 0.01], eixo: [0, 0, 1] });
nj.push(D("etiqueta-alp01", "ALP-01", "#1A1A1A", [gk + 0.075, ck, dk + jj.ext + 0.002], [0, 0, 1], [1, 0, 0], 0.1, 0.04));
}
});
if (jj.lg > 0) {
var ek = wj + 0.02;
Pj.forEach(function (gk) { Ej("coletor", "Coletor de extravasor e limpeza", j, [[gk, ek, 0], [gk, ek, Mj]], jj.dX); });
Ej("coletor", "Coletor de extravasor e limpeza", j, [[Pj[0], ek, Mj], [Rj, ek, Mj], [Rj, wj + 0.005, Mj]], jj.dX);
}
var fk = dh({ D: 0.15, H: Math.min(wj, 0.1), quadrado: 1 }, kj);
fk.forEach(function (gk) {
var hk = ja("ralo-" + gk.id, "Ralo de coleta (" + gk.nome + ")", gk.material, true), ik = gk.m.v, jk;
for (jk = 0; jk < ik.length; jk += 3) hk.m.v.push(ik[jk] + Rj, ik[jk + 1] + wj, ik[jk + 2] + Mj);
hk.m.f = gk.m.f.slice(); if (gk.m.uv) hk.m.uv = gk.m.uv.slice(); nj.push(hk);
});
Object.keys(Cj).forEach(function (gk) { nj.push(Cj[gk]); });
nj.forEach(function (gk) { var hk = gk.m.v, ik; for (ik = 0; ik < hk.length; ik += 3) { hk[ik] = -hk[ik]; hk[ik + 2] = -hk[ik + 2]; } });
return nj;
}
function Ti(jj, kj) {
var lj = t(Math.round(jj.nAF), 1, 24), mj = t(Math.round(jj.nAQ), 1, 16), nj = t(Math.round(jj.n), 1, 3), oj = [], pj;
var qj = Math.pow(jj.Vc / 3000, 1 / 3), rj = Math.pow(jj.Vb / 800, 1 / 3);
var sj = 2.28 * qj, tj = 1.49 * qj, uj = 1.21 * qj, vj = 2.22 * qj, wj = 1.72 * qj, xj = sj / 2, yj = vj / 2;
var zj = 0.88 * rj, Aj = 1.95 * rj, Bj = zj / 2, Cj = jj.hs, Dj = jj.he, Ej = jj.hj, Fj = 0.07;
var Gj = function (Uk) { return Uk / 2000 + 0.002; };
var Hj = a.HidGeo || (typeof require === "function" ? (function () { try { return require("./biminstgeo.js"); } catch (Uk) { return null; } })() : null);
Hj = a.HidGeo || Hj;
if (!Hj || !Hj.registro) throw new Error("HidGeo.registro indisponível (js/biminstgeo.js)");
var Ij = {}, Jj = kj.N > 20 ? "medio" : "longe";
function Kj(Uk, Vk, Wk, Xk) { return Ij[Uk] || (Ij[Uk] = ja(Uk, Vk, Wk, Xk)); }
function Lj(Uk, Vk, Wk, Xk, Yk) { W(Kj(Uk, Vk, Wk, true).m, Xk, Gj(Yk), kj.n, { rc: Math.min(0.05, Gj(Yk) * 3) }); }
function Mj(Uk, Vk, Wk, Xk, Yk, Zk, _k, $k, al) {
var bl = Hj.registro({ centro: Zk, dir: _k, comprimento: Fj, dn: Yk, material: al || "pvc_soldavel", variante: "soldavel", acessorio: Xk, varMaterial: "pvc_soldavel" }, { lod: Jj, frente: $k });
(bl.partes || []).forEach(function (cl) {
var dl = Uk + "-" + cl.papel, el = Kj(dl, Vk + " (" + cl.papel + ")", Wk, true), fl = el.m.v.length / 3, gl;
for (gl = 0; gl < cl.malha.pos.length; gl++) el.m.v.push(cl.malha.pos[gl]);
for (gl = 0; gl < cl.malha.idx.length; gl++) el.m.f.push(cl.malha.idx[gl] + fl);
});
}
var Nj = -jj.db, Oj = Dj + bi(jj.dS), Pj = jj.gg, Qj = jj.la, Rj = Qj / 2 - Pj;
var Sj = jj.br / 2000 + 0.014, Tj = jj.kk - Sj * 1.25, Uj = jj.pr > 0.5, Vj = Uj ? Nj + Tj : Nj;
var Wj = Nj - yj - 0.49, Xj = -jj.dc, Yj = [];
for (pj = 0; pj < nj; pj++) Yj.push(Xj - 0.1 - xj - pj * (2 * xj + jj.gt));
var Zj = jj.xb, _j = Cj + Bj, $j = Zj - Aj / 2, ak = Zj + Aj / 2, bk = Zj + 0.3 * Aj, ck = bk + (mj - 1) * jj.pa, dk = jj.eb;
var ek = jj.haf, fk = jj.haq, gk = jj.sa, hk = Math.max(ck + 0.2, ak + 0.3), ik = 0.15 + (lj - 1) * jj.pa;
var jk = si({ D: sj, H: tj, Hc: uj, Dc: vj, Db: wj, Dt: 0, tipo: 0, mc: 1, aS: 0, aE: jj.dA, a2: 0, g2: 0, aX: 0, gX: 0, yX: 0, aL: 0, gL: 0, yL: 0, lg: jj.lg > 0 ? 1 : 0, dE: jj.dA, dS: jj.dS, dX: jj.dX, dL: jj.dX, rs: 1, yS: bi(jj.dS), cj: 1 }, kj);
Yj.forEach(function (Uk, Vk) {
jk.forEach(function (Wk) {
var Xk = ja("cx" + (Vk + 1) + "-" + Wk.id, Wk.nome + " (caixa " + (Vk + 1) + ")", Wk.material, Wk.acessorio), Yk = Wk.m.v, Zk;
for (Zk = 0; Zk < Yk.length; Zk += 3) Xk.m.v.push(-Yk[Zk + 2] + Uk, Yk[Zk + 1] + Dj, Yk[Zk] + Wj);
Xk.m.f = Wk.m.f.slice(); if (Wk.m.uv) Xk.m.uv = Wk.m.uv.slice(); if (Wk.marca) Xk.marca = Wk.marca;
oj.push(Xk);
});
});
var kk = Yj[nj - 1] - xj - 0.1, lk = Xj, mk = Wj - yj - 0.6, nk = Wj + yj + 0.25, ok = ja("estrado", "Estrado de madeira", "Madeira"), pk = Dj - 0.03, qk = pk - 0.1, rk;
var sk = Math.max(3, Math.ceil((lk - kk) / 0.9) + 1), tk = [mk + 0.05, (mk + nk) / 2, nk - 0.05], uk = { k: 1, kv: 1 };
for (rk = 0; rk < sk; rk++) {
var vk = kk + 0.05 + (lk - kk - 0.1) * rk / (sk - 1);
tk.forEach(function (Uk) { Q(ok.m, { x0: vk - 0.05, x1: vk + 0.05, y0: 0, y1: qk, z0: Uk - 0.05, z1: Uk + 0.05, r: 0, rad: 0.002 }, uk); });
}
tk.forEach(function (Uk) { Q(ok.m, { x0: kk, x1: lk, y0: qk, y1: pk, z0: Uk - 0.05, z1: Uk + 0.05, r: 0, rad: 0.002 }, uk); });
var wk = Math.floor((lk - kk) / 0.16);
for (rk = 0; rk < wk; rk++) { var xk = kk + 0.08 + rk * 0.16; Q(ok.m, { x0: xk - 0.07, x1: xk + 0.07, y0: pk, y1: Dj, z0: mk, z1: nk, r: 0, rad: 0.002 }, uk); }
oj.push(ok);
Yj.forEach(function (Uk) { Lj("barr-succao", "Barrilete de sucção", n, [[Uk, Oj, Wj + yj + 0.19 + 0.002], [Uk, Oj, Nj]], jj.dS); });
var yk = Xj + 0.3;
if (Uj) Lj("barr-succao", "Barrilete de sucção", n, [[Yj[nj - 1], Oj, Nj], [yk, Oj, Nj], [yk, Ej, Nj], [-Pj, Ej, Nj]], jj.dS);
else Lj("barr-succao", "Barrilete de sucção", n, [[Yj[nj - 1], Oj, Nj], [0, Oj, Nj]], jj.dS);
var zk = Oj, Ak = Ej + jj.ff;
if (Uj) {
var Bk = Ri({ la: Qj, ld: jj.ld, hj: Ej, ff: jj.ff, kk: jj.kk, ll: jj.ll, gg: Pj, lb: jj.lb, fb: jj.fb, fc: jj.fc, ds: jj.bs, dr: jj.br }, kj);
Bk.forEach(function (Uk) {
var Vk = ja("bomba-" + Uk.id, "Pressurizador (" + Uk.nome + ")", Uk.material, Uk.acessorio), Wk = Uk.m.v, Xk;
for (Xk = 0; Xk < Wk.length; Xk += 3) Vk.m.v.push(Wk[Xk] + Rj, Wk[Xk + 1], Wk[Xk + 2] + Nj);
Vk.m.f = Uk.m.f.slice(); oj.push(Vk);
});
zk = Ak - 0.01;
var Ck = Nj - 0.6, Dk = 0.15, Ek = 0.55, Fk = ja("vaso", "Vaso de expansão", n);
T(Fk.m, [[0, 0.06], [Dk * 0.6, 0.06], [Dk * 0.97, 0.11], [Dk, 0.2], [Dk, Ek - 0.12], [Dk * 0.9, Ek - 0.04], [Dk * 0.4, Ek], [0, Ek]], kj.N + 8, { c: [0, 0, Ck] });
[0, 1, 2].forEach(function (Uk) { var Vk = b * Uk / 3, Wk = Dk * 0.8 * Math.cos(Vk), Xk = Ck + Dk * 0.8 * Math.sin(Vk); Q(Fk.m, { x0: Wk - 0.015, x1: Wk + 0.015, y0: 0, y1: 0.1, z0: Xk - 0.015, z1: Xk + 0.015, r: 0, rad: 0.002 }, uk); });
oj.push(Fk);
Lj("lig-vaso", "Ligação do vaso de expansão", n, [[0, 0.8, Vj], [0, 0.8, Ck], [0, Ek + 0.04, Ck]], jj.dV);
}
var Gk = ja("boiler-corpo", "Boiler de alta pressão (corpo)", "equipamento verde"), Hk = ja("boiler-pes", "Boiler: pés e cintas", j), Ik = ja("boiler-bocais", "Boiler: bocais", l, true), Jk = Math.min(Bj * 0.3, 0.14), Kk = kj.N + 8;
var Lk = [[Gj(jj.dQ), 0], [Gj(jj.dQ) + 0.012, 0.01], [Gj(jj.dQ) + 0.012, 0.04], [Gj(jj.dQ), 0.05]];
T(Gk.m, [[0, -Aj / 2], [Bj * 0.5, -Aj / 2 + 0.012], [Bj * 0.82, -Aj / 2 + Jk * 0.4], [Bj * 0.96, -Aj / 2 + Jk * 0.75], [Bj, -Aj / 2 + Jk], [Bj, Aj / 2 - Jk], [Bj * 0.96, Aj / 2 - Jk * 0.75], [Bj * 0.82, Aj / 2 - Jk * 0.4], [Bj * 0.5, Aj / 2 - 0.012], [0, Aj / 2]], Kk, { c: [Zj, _j, Nj], eixo: [1, 0, 0] });
[-0.3, 0.3].forEach(function (Uk) {
var Vk = Zj + Uk * Aj;
T(Hk.m, [[Bj * 1.004, -0.03], [Bj * 1.014, -0.02], [Bj * 1.014, 0.02], [Bj * 1.004, 0.03]], Kk, { c: [Vk, _j, Nj], eixo: [1, 0, 0], fechado: true });
Q(Hk.m, { x0: Vk - 0.07, x1: Vk + 0.07, y0: 0, y1: Cj, z0: Nj - Bj * 0.85, z1: Nj + Bj * 0.85, r: 0.004, rad: 0.01 }, kj);
Q(Hk.m, { x0: Vk - 0.09, x1: Vk + 0.09, y0: 0, y1: 0.012, z0: Nj - Bj * 0.95, z1: Nj + Bj * 0.95, r: 0.002, rad: 0.006 }, kj);
});
T(Ik.m, Lk, kj.n, { c: [bk, _j + Bj - 0.01, Nj], eixo: [0, 1, 0] });
T(Ik.m, Lk, kj.n, { c: [$j - 0.05, _j, Nj], eixo: [1, 0, 0] });
T(Ik.m, Lk, kj.n, { c: [ak, _j, Nj], eixo: [1, 0, 0] });
oj.push(Gk, Hk, Ik);
oj.push(D("etiqueta-boiler", "BOILER " + Math.round(jj.Vb) + " L", "#F2F2F2", [Zj, _j, Nj + Bj + 0.0003], [0, 0, 1], [1, 0, 0], 0.4, 0.08));
Lj("barr-af", "Barrilete de água fria", n, [[0, zk, Vj], [0, ek, Vj], [0, ek, 0], [ik + 0.1, ek, 0]], jj.dAF);
var Mk = Vj === Nj ? [[0, _j, Nj]] : [[0, _j, Vj], [0, _j, Nj]], Nk = $j - 0.45;
Lj("ramal-boiler", "Ramal de água fria ao boiler", n, Mk.concat([[Nk - Fj / 2, _j, Nj]]), jj.dQ);
Mj("re-boiler", "Registro de esfera do boiler", n, "registro_esfera", jj.dQ, [Nk, _j, Nj], [1, 0, 0], [0, 1, 0]);
Lj("ramal-boiler", "Ramal de água fria ao boiler", n, [[Nk + Fj / 2, _j, Nj], [$j - 0.05, _j, Nj]], jj.dQ);
Lj("barr-aq", "Barrilete de água quente", "Vermelho", [[bk, _j + Bj + 0.03, Nj], [bk, fk, Nj], [bk, fk, dk], [ck + 0.1, fk, dk]], jj.dAQ);
Lj("recirc", "Recirculação", "Polietileno amarelo", [[ck + 0.1, fk, dk], [hk, fk, dk], [hk, _j, dk], [hk, _j, Nj], [ak + 0.05, _j, Nj]], jj.dQ);
function Ok(Uk, Vk, Wk, Xk, Yk, Zk, _k, $k, al) {
var bl = Gj(Zk), cl = Xk + 0.12, dl = Xk + gk, el = Uk.toLowerCase() + "-" + Vk, fl = Uk + "-" + Vk, gl = "saidas-" + Uk.toLowerCase(), hl = "Saídas de " + (Uk === "AF" ? "água fria" : "água quente");
Lj(gl, hl, _k, [[Wk, Xk, Yk], [Wk, cl - Fj / 2, Yk]], Zk);
Mj("reg-" + el, "Registro da saída " + fl, _k, "registro_esfera", Zk, [Wk, cl, Yk], [0, 1, 0], [1, 0, 0], al);
Lj(gl, hl, _k, [[Wk, cl + Fj / 2, Yk], [Wk, dl, Yk]], Zk);
var il = Kj("pontas-" + Uk.toLowerCase(), "Pontas das saídas " + Uk, f, true);
T(il.m, [[bl + 0.012, 0], [bl + 0.012, 0.01], [bl * 1.4, 0.01], [bl * 0.6, 0.05]], kj.n + 4, { c: [Wk, dl - 0.02, Yk], eixo: [0, 1, 0] });
var jl = Kj("placas-" + Uk.toLowerCase(), "Placas de numeração " + Uk, f, true), kl = cl + 0.17;
Q(jl.m, { x0: Wk - 0.055, x1: Wk + 0.055, y0: kl - 0.02, y1: kl + 0.02, z0: Yk + bl + 0.004, z1: Yk + bl + 0.008, r: 0, rad: 0.002 }, uk);
oj.push(D("etiqueta-" + el, fl, $k, [Wk, kl, Yk + bl + 0.008], [0, 0, 1], [1, 0, 0], 0.1, 0.04));
}
for (pj = 1; pj <= lj; pj++) Ok("AF", pj, 0.15 + (pj - 1) * jj.pa, ek, 0, jj.dsAF, n, "#0B3D91", "pvc_soldavel");
for (pj = 1; pj <= mj; pj++) Ok("AQ", pj, bk + (pj - 1) * jj.pa, fk, dk, jj.dsAQ, "Vermelho", "#8B0000", "cpvc");
var Pk = Dj + uj * 0.86, Qk = Wj - (yj * 0.97 + 0.06), Rk = xj + 0.004 + 0.04 + Fj + 0.05 + Gj(jj.dX);
Yj.forEach(function (Uk) { Lj("alimentacao", "Alimentação (boia)", n, [[Uk, Pk, Qk + 0.005], [Uk, Pk, Qk - jj.ext]], jj.dA); });
if (jj.lg > 0) {
var Sk = Dj + 0.02, Tk = Wj - yj - 0.5;
Yj.forEach(function (Uk) { Lj("coletor", "Coletor de extravasor e limpeza", j, [[Uk - Rk, Sk, Wj], [Uk - Rk, Sk, Tk]], jj.dX); });
Lj("coletor", "Coletor de extravasor e limpeza", j, [[Yj[0] - Rk, Sk, Tk], [Yj[nj - 1] - Rk - 0.3, Sk, Tk]], jj.dX);
}
Object.keys(Ij).forEach(function (Uk) { oj.push(Ij[Uk]); });
return oj;
}
function Ui(jj, kj) {
var lj = jj.pa, mj = jj.pw, nj = jj.pr, oj = jj.pq, pj = [], qj = ja("porca", "Porca sextavada", j), rj = kj.N >= 32 ? 24 : (kj.N >= 20 ? 12 : 6), sj = 0.93, tj = (1 - sj) * lj / Math.cos(Math.PI / 6) * 0.58;
function uj(wj, xj) { var yj = [], zj; for (zj = 0; zj < rj; zj++) { var Aj = b * zj / rj, Bj = xj * lj / Math.cos(((Aj * 180 / Math.PI) % 60 - 30) * Math.PI / 180); yj.push([wj, Bj * Math.cos(Aj), Bj * Math.sin(Aj)]); } return yj; }
function vj(wj, xj) { var yj = [], zj; for (zj = 0; zj < rj; zj++) { var Aj = b * zj / rj; yj.push([wj, xj * Math.cos(Aj), xj * Math.sin(Aj)]); } return yj; }
L(qj.m, [M(vj(-mj, nj)), M(uj(-mj, sj), true), M(uj(-mj + tj, 1), true), M(uj(mj - tj, 1), true), M(uj(mj, sj), true), M(vj(mj, nj), true), M(vj(0, oj)), M(vj(-mj, nj))], { fechado: true });
pj.push(qj);
return pj;
}
var Vi = {
bacia_caixa: function (jj, kj) { return La(jj, kj, true); },
bacia_valvula: function (jj, kj) { return La(jj, kj, false); },
lavatorio: Za, cuba: hb, pia: zb, tanque: nb, mictorio: rb,
chuveiro: Db, ducha_higienica: Nb, torneira: Hg, misturador: Jg, registro: Lg,
valvula_descarga: Mg, caixa_descarga_embutida: Rg, caixa_sifonada: Zg, ralo: dh, ralo_linear: ch, caixa_cil: xh,
caixa_gordura: Yh, caixa_inspecao: _h, registro_tubo: Bh,
reservatorio: si, bomba: ti, aquecedor: xi, boiler: Ai, base_caixa: yi,
hiwall: Bi, condensadora: Ci, cassete: Di, pisoteto: Ei,
sumidouro_aneis: Mi, camara_cil: Ni, camara_ret: Oi, reservatorio_ret: Pi, pressurizador: Qi, ducha_zagonel: ui, boia: wi,
porca_sextavada: Ui, motobomba_bc: Ri, casa_reservatorios: Si, central_agua: Ti,
grelha_tg: kh, porta_grelha_tg: lh, ralo_tg: oh, girafacil_tg: qh, antiespuma_tg: rh,
anti_infiltracao_tg: sh, luva_fix_tg: th, prolongamento_tg: uh, adaptador_linear_tg: vh, alavanca_registro: wh
};
var Wi = {
bacia_caixa: 7000, bacia_valvula: 6800, lavatorio: 7000, cuba: 7000, pia: 7000, tanque: 5500 , mictorio: 4000 ,
chuveiro: 3200, ducha_higienica: 3800, torneira: 2000, misturador: 3200, registro: 7500, valvula_descarga: 5600, caixa_descarga_embutida: 1400,
caixa_sifonada: 4200, ralo: 2200, ralo_linear: 7500, caixa_cil: 2300, caixa_gordura: 14000, caixa_inspecao: 14000, registro_tubo: 5000, reservatorio: 26500, bomba: 6000, aquecedor: 1350, boiler: 2600, base_caixa: 9000,
hiwall: 1400, condensadora: 4200, cassete: 2150, pisoteto: 1100,
sumidouro_aneis: 3000, camara_cil: 900, camara_ret: 1500, reservatorio_ret: 400, pressurizador: 600, ducha_zagonel: 6000, boia: 7600,
porca_sextavada: 600, motobomba_bc: 7000, casa_reservatorios: 60000, central_agua: 102000,
grelha_tg: 5000, porta_grelha_tg: 1800, ralo_tg: 7800, girafacil_tg: 12000, antiespuma_tg: 5000, anti_infiltracao_tg: 5000, luva_fix_tg: 2500, prolongamento_tg: 1300, adaptador_linear_tg: 2900, alavanca_registro: 700
};
var Xi = ["L", "C", "Hb", "Ht", "Pc", "W", "P", "Hc", "H", "D", "E", "Rc", "Ft", "Gt", "Cx", "Cz", "Dn", "DN",
"Ha", "Hr", "eg", "Di", "Li", "Wi", "Lb", "Wb", "Lt", "Wt", "Pp"];
var Yi = { eg: 0.005 };
var Zi = { reservatorio: ["Hc"] };
var _i = ["lado", "ct", "esp", "aba", "boca", "ext", "alt", "diam", "larg", "disco"];
function $i(jj) {
var kj = jj.v, lj = [], mj, nj;
for (nj = 0; nj < kj.length; nj++) kj[nj] = Math.round(kj[nj] * 1e6) / 1e6;
for (nj = 0; nj + 2 < jj.f.length; nj += 3) {
var oj = jj.f[nj] * 3, pj = jj.f[nj + 1] * 3, qj = jj.f[nj + 2] * 3;
var rj = kj[pj] - kj[oj], sj = kj[pj + 1] - kj[oj + 1], tj = kj[pj + 2] - kj[oj + 2], uj = kj[qj] - kj[oj], vj = kj[qj + 1] - kj[oj + 1], wj = kj[qj + 2] - kj[oj + 2];
var xj = sj * wj - tj * vj, yj = tj * uj - rj * wj, zj = rj * vj - sj * uj;
if (xj * xj + yj * yj + zj * zj > 1e-22) lj.push(jj.f[nj], jj.f[nj + 1], jj.f[nj + 2]);
}
jj.f = lj;
mj = I(jj, 0);
return mj;
}
function aj(jj, kj) { var lj = Kh(); if (lj && lj.oclusao) lj.sombrear(jj, kj, Ih); }
function bj(jj, kj, lj) {
var mj = Vi[jj];
if (!mj) return { ok: false, erros: ["gerador de forma \"" + jj + "\" não existe"], partes: [] };
var nj = r[Math.max(0, Math.min(r.length - 1, (lj && lj.nivel) || 0))], oj = [];
Object.keys(kj || {}).forEach(function (sj) { if (sj !== "cod" && sj !== "pedra" && sj !== "pedraOutra" && (typeof kj[sj] !== "number" || !isFinite(kj[sj]))) oj.push("parâmetro " + sj + " não é número"); });
Object.keys(kj || {}).forEach(function (sj) { if ((Xi.indexOf(sj) >= 0 || (/_tg$/.test(jj) && _i.indexOf(sj) >= 0)) && (Zi[jj] || []).indexOf(sj) < 0 && !(kj[sj] > 0)) oj.push("cota " + sj + " ≤ 0 (" + kj[sj] + ")"); });
Object.keys(Yi).forEach(function (sj) { if (kj && typeof kj[sj] === "number" && kj[sj] < Yi[sj]) oj.push("cota " + sj + " < " + Yi[sj] + " (" + kj[sj] + ")"); });
if (oj.length) return { ok: false, erros: oj, partes: [] };
var pj;
try { pj = mj(kj, nj); } catch (sj) { return { ok: false, erros: ["gerador \"" + jj + "\": " + sj.message], partes: [] }; }
var qj = [];
pj.forEach(function (sj) {
if (!sj.m.f.length) return;
var tj = $i(sj.m), uj = sj.m.v.some(function (wj) { return !isFinite(wj); });
if (uj) { oj.push("parte " + sj.id + ": vértice não finito (cota fora do esperado?)"); return; }
var vj = { id: sj.id, nome: sj.nome, material: sj.material, acessorio: sj.acessorio, v: sj.m.v, f: sj.m.f, volume: tj }; if (sj.luz) vj.luz = sj.luz; if (sj.semSombra) vj.semSombra = true;
if (sj.marca && sj.m.uv && sj.m.uv.length === sj.m.v.length / 3 * 2) { vj.marca = sj.marca; vj.uv = sj.m.uv; }
qj.push(vj);
});
if (!oj.length && pj.some(function (sj) { return sj.foto; })) aj((lj && lj.nivel) || 0, qj);
var rj = { ok: !oj.length, erros: oj, partes: qj };
if (pj.interior && !(lj && lj.nivel)) rj.interior = pj.interior;
if (rj.ok && !(lj && lj.nivel) && cj[jj] && (kj.des > 0 || kj.pd > 0.5)) rj.caixaTracado = dj(mj, kj, nj);
return rj;
}
var cj = { bacia_caixa: 1, bacia_valvula: 1, lavatorio: 1, cuba: 1, pia: 1, tanque: 1, mictorio: 1 };
function dj(jj, kj, lj) {
var mj = {}, nj = { x0: 1e9, y0: 1e9, z0: 1e9, x1: -1e9, y1: -1e9, z1: -1e9 };
if (jj === hb && !(kj.parede > 0.5) && kj.Dp > kj.P / 2) {
var oj = Math.round(kj.modelo) === 1, pj = u(kj.Ed, 0) / 2, qj = oj ? Math.max(-kj.P / 2 - 0.05, -kj.Dp + 0.03) : -kj.P / 2 + Math.min(0.08, kj.P * 0.2);
nj = { x0: Math.min(-pj, kj.quente > 0.5 ? -kj.Af / 2 : 0), x1: Math.max(pj, kj.Af / 2), y0: -kj.Ab - pj, y1: oj ? 0 : kj.Hc * (Math.round(kj.modelo) === 2 ? 0.45 : 1), z0: qj - pj, z1: qj + pj };
} Object.keys(kj).forEach(function (rj) { mj[rj] = kj[rj]; }); mj.des = 0; mj.colDes = 0; mj.pd = 0;
try { jj(mj, lj).forEach(function (rj) { if (!rj.m.f.length) return; $i(rj.m); var sj = rj.m.v, tj; for (tj = 0; tj < sj.length; tj += 3) { nj.x0 = Math.min(nj.x0, sj[tj]); nj.x1 = Math.max(nj.x1, sj[tj]); nj.y0 = Math.min(nj.y0, sj[tj + 1]); nj.y1 = Math.max(nj.y1, sj[tj + 1]); nj.z0 = Math.min(nj.z0, sj[tj + 2]); nj.z1 = Math.max(nj.z1, sj[tj + 2]); } }); } catch (rj) { return null; }
return nj.x1 > nj.x0 ? nj : null;
}
function ej(jj) { return !!Vi[jj]; }
var fj = {};
function gj(jj, kj, lj) {
if (typeof kj !== "function" || (Vi[jj] && !fj[jj])) return false;
Vi[jj] = kj; Wi[jj] = lj; fj[jj] = 1; return true;
}
function hj() { return Object.keys(Vi); }
var ij = { gerar: bj, cotaFuro: bi, cotaEntrada: ci, cotaEntradaTanque: di, cotasAdaptador: ai, existe: ej, nomes: hj, acrescentar: gj, ORCAMENTO: Wi, acabHydra: Og, HYDRA: Ng, NIVEIS: r.length,
_f: { CXF: mi, caixaFortlev: ri, loft: L, torno: T, tubo: W, caixaR: Q, chaikin: X, anelSup: N, anelRR: O, Malha: C, volume: function (jj) { return I(jj, 0); } } };
a.HidLouca = ij;
if (typeof module !== "undefined" && module.exports) module.exports = ij;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
