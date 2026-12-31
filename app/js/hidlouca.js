/*RA:f5c9db48988412dc27e7c904f226ad39:bdd41dfd108e399e597dd3cee0ad0d10*/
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
function s(gj) { return gj < 0 ? -1 : 1; }
function t(gj, hj, ij) { return gj < hj ? hj : (gj > ij ? ij : gj); }
function u(gj, hj) { return typeof gj === "number" && isFinite(gj) ? gj : hj; }
function v(gj, hj) { return [gj[0] - hj[0], gj[1] - hj[1], gj[2] - hj[2]]; }
function w(gj, hj) { return [gj[0] + hj[0], gj[1] + hj[1], gj[2] + hj[2]]; }
function x(gj, hj) { return [gj[0] * hj, gj[1] * hj, gj[2] * hj]; }
function y(gj, hj) { return gj[0] * hj[0] + gj[1] * hj[1] + gj[2] * hj[2]; }
function z(gj, hj) { return [gj[1] * hj[2] - gj[2] * hj[1], gj[2] * hj[0] - gj[0] * hj[2], gj[0] * hj[1] - gj[1] * hj[0]]; }
function A(gj) { return Math.sqrt(y(gj, gj)); }
function B(gj) { var hj = A(gj); return hj > 1e-12 ? x(gj, 1 / hj) : [0, 0, 0]; }
function C() { return { v: [], f: [] }; }
function D(gj, hj, ij, jj, kj, lj, mj, nj) {
kj = B(kj); lj = B(lj); var oj = B(z(kj, lj)), pj = 0.0003, qj = C(), rj = [];
function sj(xj, yj, zj) { return [jj[0] + lj[0] * xj + oj[0] * yj + kj[0] * zj, jj[1] + lj[1] * xj + oj[1] * yj + kj[1] * zj, jj[2] + lj[2] * xj + oj[2] * yj + kj[2] * zj]; }
var tj = [[-mj / 2, -nj / 2], [mj / 2, -nj / 2], [mj / 2, nj / 2], [-mj / 2, nj / 2]], uj;
for (uj = 0; uj < 4; uj++) { var vj = sj(tj[uj][0], tj[uj][1], 0.0002); qj.v.push(vj[0], vj[1], vj[2]); rj.push(0.002, 0.002); }
for (uj = 0; uj < 4; uj++) { var wj = sj(tj[uj][0], tj[uj][1], 0.0002 + pj); qj.v.push(wj[0], wj[1], wj[2]); rj.push(uj === 1 || uj === 2 ? 1 : 0, uj >= 2 ? 1 : 0); }
qj.f.push(0, 2, 1, 0, 3, 2, 4, 5, 6, 4, 6, 7, 0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7);
qj.uv = rj;
return { id: gj, nome: "Gravação " + hj, material: "gravação " + hj, acessorio: true, marca: { texto: hj, cor: ij || "#1a1a1a", aspecto: mj / nj }, m: qj };
}
function E(gj, hj) { var ij = gj.v.length / 3; for (var jj = 0; jj < hj.length; jj++) gj.v.push(hj[jj][0], hj[jj][1], hj[jj][2]); return ij; }
function F(gj, hj, ij, jj) { for (var kj = 0; kj < jj; kj++) { var lj = (kj + 1) % jj; gj.f.push(hj + kj, ij + kj, ij + lj, hj + kj, ij + lj, hj + lj); } }
function G(gj) { var hj = [0, 0, 0]; gj.forEach(function (ij) { hj[0] += ij[0]; hj[1] += ij[1]; hj[2] += ij[2]; }); return x(hj, 1 / gj.length); }
function H(gj, hj, ij) {
var jj = hj.length, kj = E(gj, hj), lj = G(hj), mj = gj.v.length / 3;
gj.v.push(lj[0], lj[1], lj[2]);
for (var nj = 0; nj < jj; nj++) { var oj = (nj + 1) % jj; if (ij) gj.f.push(mj, kj + nj, kj + oj); else gj.f.push(mj, kj + oj, kj + nj); }
}
function I(gj, hj) {
var ij = gj.v, jj = gj.f, kj = 0;
for (var lj = hj; lj + 2 < jj.length; lj += 3) {
var mj = jj[lj] * 3, nj = jj[lj + 1] * 3, oj = jj[lj + 2] * 3;
kj += ij[mj] * (ij[nj + 1] * ij[oj + 2] - ij[nj + 2] * ij[oj + 1]) - ij[mj + 1] * (ij[nj] * ij[oj + 2] - ij[nj + 2] * ij[oj]) + ij[mj + 2] * (ij[nj] * ij[oj + 1] - ij[nj + 1] * ij[oj]);
}
return kj / 6;
}
function J(gj, hj) {
if (I(gj, hj) >= 0) return;
for (var ij = hj; ij + 2 < gj.f.length; ij += 3) { var jj = gj.f[ij + 1]; gj.f[ij + 1] = gj.f[ij + 2]; gj.f[ij + 2] = jj; }
}
function K(gj) { return gj.p || gj; }
function L(gj, hj, ij) {
ij = ij || {};
var jj = gj.f.length, kj = K(hj[0]).length, lj = null, mj = null, nj;
for (nj = 0; nj < hj.length; nj++) {
var oj = hj[nj], pj = K(oj), qj = E(gj, pj);
if (mj != null) F(gj, mj, qj, kj); else lj = qj;
if (oj.quebra && nj > 0 && nj < hj.length - 1) qj = E(gj, pj);
mj = qj;
}
if (ij.fechado) F(gj, mj, lj, kj);
else {
if (ij.ini !== false) H(gj, K(hj[0]), true);
if (ij.fim !== false) H(gj, K(hj[hj.length - 1]), false);
}
J(gj, jj);
return gj;
}
function M(gj, hj) { var ij = { p: gj }; if (hj) ij.quebra = true; return ij; }
function N(gj, hj, ij) {
var jj = [], kj, lj = hj.azB != null ? hj.azB : hj.azF;
for (kj = 0; kj < ij; kj++) {
var mj = b * kj / ij, nj = Math.cos(mj), oj = Math.sin(mj), pj = oj >= 0;
var qj = pj ? hj.p : (hj.pB || hj.p), rj = 2 / qj, sj = s(oj) * Math.pow(Math.abs(oj), rj);
var tj = hj.ax * s(nj) * Math.pow(Math.abs(nj), rj) * (1 - (hj.af || 0) * (sj + 1) / 2) * (1 - (hj.afB || 0) * (1 - sj) / 2);
jj.push([(hj.cx || 0) + tj, gj, (hj.cz || 0) + (pj ? hj.azF : lj) * sj]);
}
return jj;
}
function O(gj, hj, ij, jj, kj, lj, mj) {
lj = t(lj, 0.0004, Math.min(jj, kj));
var nj = [], oj = [[1, 1], [-1, 1], [-1, -1], [1, -1]], pj, qj;
for (pj = 0; pj < 4; pj++) {
var rj = pj * Math.PI / 2, sj = oj[pj][0] * (jj - lj), tj = oj[pj][1] * (kj - lj);
for (qj = 0; qj <= mj; qj++) { var uj = rj + (Math.PI / 2) * qj / mj; nj.push([hj + sj + lj * Math.cos(uj), gj, ij + tj + lj * Math.sin(uj)]); }
}
return nj;
}
function P(gj, hj) {
return gj.map(function (ij) { return hj === "z" ? [ij[0], ij[2], ij[1]] : [ij[1], ij[2], ij[0]]; });
}
function Q(gj, hj, ij) {
var jj = (hj.x0 + hj.x1) / 2, kj = (hj.z0 + hj.z1) / 2, lj = (hj.x1 - hj.x0) / 2, mj = (hj.z1 - hj.z0) / 2;
var nj = t(hj.r, 0, Math.min(lj, mj, (hj.y1 - hj.y0) / 2) * 0.9), oj = hj.rad != null ? hj.rad : nj * 2, pj = nj > 0 ? ij.kv : 0, qj = [], rj, sj, tj;
for (rj = 0; rj <= pj; rj++) { sj = pj ? (Math.PI / 2) * rj / pj : Math.PI / 2; tj = nj * (1 - Math.sin(sj)); qj.push(O(hj.y0 + nj * (1 - Math.cos(sj)), jj, kj, lj - tj, mj - tj, oj - tj, ij.k)); }
for (rj = pj; rj >= 0; rj--) { sj = pj ? (Math.PI / 2) * rj / pj : Math.PI / 2; tj = nj * (1 - Math.sin(sj)); qj.push(O(hj.y1 - nj * (1 - Math.cos(sj)), jj, kj, lj - tj, mj - tj, oj - tj, ij.k)); }
return L(gj, qj);
}
function R(gj, hj, ij) {
var jj = C(); Q(jj, { x0: hj.x0, x1: hj.x1, y0: hj.z0, y1: hj.z1, z0: hj.y0, z1: hj.y1, r: hj.r, rad: hj.rad }, ij);
var kj = gj.v.length / 3, lj;
for (lj = 0; lj < jj.v.length; lj += 3) gj.v.push(jj.v[lj], jj.v[lj + 2], jj.v[lj + 1]);
var mj = gj.f.length;
for (lj = 0; lj < jj.f.length; lj++) gj.f.push(jj.f[lj] + kj);
J(gj, mj);
return gj;
}
function S(gj) {
var hj = B(gj);
if (Math.abs(hj[1]) > 0.999) return [[1, 0, 0], [0, 0, 1]];
if (Math.abs(hj[0]) > 0.999) return [[0, 1, 0], [0, 0, 1]];
if (Math.abs(hj[2]) > 0.999) return [[1, 0, 0], [0, 1, 0]];
var ij = B(z([0, 1, 0], hj)); return [ij, z(hj, ij)];
}
function T(gj, hj, ij, jj) {
jj = jj || {};
var kj = jj.c || [0, 0, 0], lj = B(jj.eixo || [0, 1, 0]), mj = S(lj), nj = mj[0], oj = mj[1], pj = jj.ex || 1, qj = jj.ez || 1, rj = [];
hj.forEach(function (sj) {
var tj = [], uj;
for (uj = 0; uj < ij; uj++) {
var vj = b * uj / ij, wj = sj[0] * Math.cos(vj) * pj, xj = sj[0] * Math.sin(vj) * qj;
tj.push([kj[0] + lj[0] * sj[1] + nj[0] * wj + oj[0] * xj, kj[1] + lj[1] * sj[1] + nj[1] * wj + oj[1] * xj, kj[2] + lj[2] * sj[1] + nj[2] * wj + oj[2] * xj]);
}
rj.push(sj[2] ? M(tj, true) : tj);
});
return L(gj, rj, { ini: hj[0][0] > 1e-9, fim: hj[hj.length - 1][0] > 1e-9, fechado: jj.fechado });
}
function U(gj, hj, ij) {
if (gj.length < 3 || !(hj > 0)) return gj.slice();
var jj = [gj[0]], kj, lj;
for (kj = 1; kj < gj.length - 1; kj++) {
var mj = gj[kj - 1], nj = gj[kj], oj = gj[kj + 1], pj = v(mj, nj), qj = v(oj, nj), rj = A(pj), sj = A(qj);
var tj = Math.min(hj, rj / 2, sj / 2);
if (!(tj > 1e-6)) { jj.push(nj); continue; }
var uj = w(nj, x(pj, tj / rj)), vj = w(nj, x(qj, tj / sj));
for (lj = 0; lj <= ij; lj++) {
var wj = lj / ij, xj = 1 - wj;
jj.push([xj * xj * uj[0] + 2 * xj * wj * nj[0] + wj * wj * vj[0], xj * xj * uj[1] + 2 * xj * wj * nj[1] + wj * wj * vj[1], xj * xj * uj[2] + 2 * xj * wj * nj[2] + wj * wj * vj[2]]);
}
}
jj.push(gj[gj.length - 1]);
return jj.filter(function (yj, zj) { return !zj || A(v(yj, jj[zj - 1])) > 1e-7; });
}
function V(gj, hj) {
var ij = [gj[0]];
for (var jj = 1; jj < gj.length; jj++) {
var kj = v(gj[jj], gj[jj - 1]), lj = A(kj), mj = Math.max(1, Math.ceil(lj / hj));
for (var nj = 1; nj <= mj; nj++) ij.push(w(gj[jj - 1], x(kj, nj / mj)));
}
return ij;
}
function W(gj, hj, ij, jj, kj) {
kj = kj || {};
var lj = U(hj, kj.rc != null ? kj.rc : ij * 2.5, kj.arco || 4);
if (kj.passo) lj = V(lj, kj.passo);
if (lj.length < 2) return gj;
var mj = [], nj;
for (nj = 0; nj < lj.length; nj++) mj.push(B(v(lj[Math.min(nj + 1, lj.length - 1)], lj[Math.max(nj - 1, 0)])));
var oj = kj.up || (Math.abs(mj[0][1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]), pj = B(v(oj, x(mj[0], y(oj, mj[0])))), qj = [];
for (nj = 0; nj < lj.length; nj++) {
if (nj) { pj = B(v(pj, x(mj[nj], y(pj, mj[nj])))); if (A(pj) < 0.5) pj = B(z(mj[nj], [0, 0, 1])); }
var rj = z(mj[nj], pj), sj = kj.raio ? kj.raio(nj, lj.length) : ij, tj = [], uj;
for (uj = 0; uj < jj; uj++) { var vj = b * uj / jj, wj = Math.cos(vj) * sj, xj = Math.sin(vj) * sj; tj.push([lj[nj][0] + pj[0] * wj + rj[0] * xj, lj[nj][1] + pj[1] * wj + rj[1] * xj, lj[nj][2] + pj[2] * wj + rj[2] * xj]); }
qj.push(tj);
}
return L(gj, qj, { ini: kj.ini !== false, fim: kj.fim !== false });
}
function X(gj, hj) {
var ij = gj;
for (var jj = 0; jj < hj; jj++) {
var kj = [];
for (var lj = 0; lj < ij.length; lj++) { var mj = ij[lj], nj = ij[(lj + 1) % ij.length]; kj.push([mj[0] * 0.75 + nj[0] * 0.25, mj[1] * 0.75 + nj[1] * 0.25], [mj[0] * 0.25 + nj[0] * 0.75, mj[1] * 0.25 + nj[1] * 0.75]); }
ij = kj;
}
return ij;
}
function Y(gj, hj) {
var ij = [0], jj, kj;
for (jj = 1; jj <= gj.length; jj++) { var lj = gj[jj - 1], mj = gj[jj % gj.length]; ij.push(ij[jj - 1] + Math.sqrt((mj[0] - lj[0]) * (mj[0] - lj[0]) + (mj[1] - lj[1]) * (mj[1] - lj[1]))); }
kj = ij[gj.length]; var nj = [], oj = 0;
for (jj = 0; jj < hj; jj++) {
var pj = kj * jj / hj; while (oj < gj.length - 1 && ij[oj + 1] < pj) oj++;
var qj = gj[oj], rj = gj[(oj + 1) % gj.length], sj = (pj - ij[oj]) / Math.max(1e-12, ij[oj + 1] - ij[oj]);
nj.push([qj[0] + (rj[0] - qj[0]) * sj, qj[1] + (rj[1] - qj[1]) * sj]);
}
return nj;
}
function Z(gj, hj, ij, jj, kj) {
var lj = Math.cos(kj), mj = Math.sin(kj);
for (var nj = hj * 3; nj < gj.v.length; nj += 3) { var oj = gj.v[nj + 1] - ij, pj = gj.v[nj + 2] - jj; gj.v[nj + 1] = ij + oj * lj - pj * mj; gj.v[nj + 2] = jj + oj * mj + pj * lj; }
}
function _(gj, hj, ij, jj, kj, lj) {
return T(gj, [[jj * 0.6, 0], [jj, kj * 0.15], [jj * 0.98, kj * 0.55], [jj * 0.82, kj * 0.92], [jj * 0.45, kj], [jj * 0.3, kj]], lj, { c: hj, eixo: ij });
}
function $(gj, hj, ij, jj, kj, lj) {
return T(gj, [[jj * 0.55, 0], [jj * 0.9, kj * 0.15], [jj, kj * 0.45], [jj * 0.96, kj * 0.8], [jj * 0.7, kj], [jj * 0.2, kj * 1.04], [0, kj * 1.05]], lj, { c: hj, eixo: ij });
}
function aa(gj, hj, ij, jj) {
jj = jj || 0.0055;
W(gj, hj, jj, Math.max(6, ij.n - 4), { rc: 0.03, arco: ij.arco });
var kj = hj[0], lj = hj[hj.length - 1], mj = B(v(hj[1], kj)), nj = B(v(hj[hj.length - 2], lj));
T(gj, [[jj * 1.9, 0], [jj * 1.9, 0.016]], 6, { c: kj, eixo: mj });
T(gj, [[jj * 1.9, 0], [jj * 1.9, 0.016]], 6, { c: lj, eixo: nj });
return gj;
}
function ba(gj, hj, ij) {
_(gj, hj, [0, 0, 1], 0.024, 0.008, ij.n);
T(gj, [[0.009, 0], [0.009, 0.03], [0.007, 0.034]], ij.n, { c: hj, eixo: [0, 0, 1] });
T(gj, [[0.012, 0], [0.012, 0.018], [0.009, 0.022], [0, 0.023]], ij.n, { c: [hj[0], hj[1], hj[2] + 0.022], eixo: [-1, 0, 0] });
return gj;
}
function ca(gj, hj, ij, jj, kj, lj) {
var mj = hj[0], nj = hj[1], oj = hj[2];
Qb(gj, hj, 0.0236, 0.037, kj);
Yb(gj, hj, ij * 1.3, jj, kj);
if (lj) {
var pj = B([1, 1, 0]), qj = [mj + 0.004, nj + 0.019, oj];
Ob(gj, qj, w(qj, x(pj, 0.042)), 0.0105, kj.n);
Ob(gj, w(qj, x(pj, 0.04)), w(qj, x(pj, 0.056)), 0.006, kj.n);
Rb(gj, w(qj, x(pj, 0.06)), pj, 0.027, kj, -Math.PI / 6);
}
return gj;
}
function da(gj, hj, ij, jj, kj) {
T(gj, [[ij * 0.3, 0.004], [ij, 0.002], [ij * 1.05, 0], [ij * 0.98, -0.004], [ij * 0.6, -0.006]], kj.n, { c: hj });
if (jj < hj[1] - 0.01) T(gj, [[0.016, 0], [0.016, hj[1] - jj]], kj.n, { c: hj, eixo: [0, -1, 0] });
return gj;
}
function ea(gj, hj, ij, jj) {
var kj = ja("furos-louca", "Furos da louça", jj || j), lj = ij.N > 20 ? 20 : 8;
hj.forEach(function (mj) { T(kj.m, [[mj[3], 0], [mj[3] * 0.9, 0.001]], lj, { c: [mj[0], mj[1], mj[2]] }); });
gj.push(kj);
}
function fa(gj, hj, ij, jj) {
var kj = ja("furos-valvula", "Furos da válvula", j, true), lj, mj;
if (jj.N <= 20) T(kj.m, [[ij * 0.55, 0], [ij * 0.5, 0.0008]], 8, { c: [hj[0], hj[1] + 0.0036, hj[2]] });
else for (lj = 0; lj < 6; lj++) { mj = lj * Math.PI / 3; T(kj.m, [[ij * 0.19, 0], [ij * 0.17, 0.001]], 8, { c: [hj[0] + ij * 0.62 * Math.cos(mj), hj[1] + 0.0027, hj[2] + ij * 0.62 * Math.sin(mj)] }); }
gj.push(kj);
}
function ga(gj, hj, ij, jj, kj, lj) {
var mj, nj = 0;
for (mj = 1; mj < ij.length; mj++) if (ij[mj][2] < ij[nj][2]) nj = mj;
var oj = ij[nj], pj = jj[nj], qj = [oj[0] + (pj[0] - oj[0]) * kj, oj[1] + (pj[1] - oj[1]) * kj, oj[2] + (pj[2] - oj[2]) * kj], rj = B([0, pj[2] - oj[2], oj[1] - pj[1]]);
if (rj[2] < 0) rj = [0, -rj[1], -rj[2]];
var sj = lj.N > 20 ? 16 : 8, tj = ja("ladrao", "Furo do ladrão", j);
T(hj.m, [[0.0135, -0.002], [0.0135, 0.0008], [0.0105, 0.0024], [0.0078, 0.0024]], sj, { c: qj, eixo: rj });
T(tj.m, [[0.0078, 0], [0.0072, 0.0008]], sj, { c: [qj[0] + rj[0] * 0.0022, qj[1] + rj[1] * 0.0022, qj[2] + rj[2] * 0.0022], eixo: rj });
gj.push(tj);
}
function ha(gj, hj, ij, jj, kj) {
var lj = hj[0], mj = hj[2], nj = ij[1], oj = 0.13, pj = nj - 0.075;
T(gj, [[0.02, 0], [0.033, 0.006], [0.034, 0.03], [0.034, oj * 0.85], [0.03, oj * 0.92], [0.018, oj], [0.016, oj]], jj.n, { c: [lj, pj, mj] });
if (hj[1] > pj + oj + 0.002) T(gj, [[0.0155, 0], [0.0155, hj[1] - (pj + oj)]], jj.n, { c: [lj, pj + oj, mj] });
W(gj, [[lj, nj, mj], [ij[0], nj, ij[2]]], 0.016, jj.n, { rc: 0 });
if (!kj) _(gj, [ij[0], nj, ij[2]], B(v([lj, nj, mj], [ij[0], nj, ij[2]])), 0.03, 0.01, jj.n);
return gj;
}
function ia(gj, hj, ij, jj) {
var kj = hj[0], lj = Math.min(hj[1], ij[1]) - 0.11, mj = [kj, lj, hj[2] + (ij[2] - hj[2]) * 0.25];
var nj = [hj, [kj, hj[1] - 0.05, hj[2]], mj, [ij[0], lj + 0.02, (mj[2] + ij[2]) / 2], [ij[0], ij[1], ij[2] + (hj[2] > ij[2] ? 0.06 : -0.06)], ij];
var oj = Math.max(6, jj.n - 4);
W(gj, nj, 0.02, oj, { rc: 0.05, arco: jj.arco + 1, passo: jj.N > 20 ? 0.012 : 0.03, raio: function (pj) { return jj.N > 20 ? (pj % 2 ? 0.0205 : 0.0185) : 0.02; } });
return gj;
}
function ja(gj, hj, ij, jj) { return { id: gj, nome: hj, material: ij, acessorio: !!jj, m: C() }; }
function ka(gj, hj, ij, jj, kj, lj) {
var mj = N(gj, { cx: 0, cz: kj.zW + (ij + jj) / 2, ax: hj, azF: (ij - jj) / 2, azB: (ij - jj) / 2, p: kj.pF, pB: kj.pB, af: kj.af || 0, afB: kj.afB || 0 }, lj);
if (kj.af || kj.afB) { var nj = 0; mj.forEach(function (oj) { nj = Math.max(nj, Math.abs(oj[0])); }); if (nj > 1e-9) mj.forEach(function (oj) { oj[0] *= hj / nj; }); }
return mj;
}
function la(gj, hj, ij, jj) { return gj.map(function (kj, lj) { var mj = hj[lj]; return [kj[0] + (mj[0] - kj[0]) * ij, kj[1] + (mj[1] - kj[1]) * ij + (jj || 0), kj[2] + (mj[2] - kj[2]) * ij]; }); }
function ma(gj, hj) { var ij = G(gj); return gj.map(function (jj) { return [ij[0] + (jj[0] - ij[0]) * hj, jj[1], ij[2] + (jj[2] - ij[2]) * hj]; }); }
function na(gj, hj, ij, jj, kj, lj, mj) {
var nj = ja("assento", "Assento", f, true), oj = ja("tampa", "Tampa", f, true), pj = 0.017, qj = 0.024;
var rj = [[0.03, 0], [0, pj * 0.6], [0.05, pj], [0.95, pj], [1, pj * 0.6], [0.97, 0]];
L(nj.m, rj.map(function (xj) { return la(hj, ij, xj[0], 0.002 + xj[1]); }), { fechado: true });
var sj = 0.002 + pj + 0.0025, tj = ma(hj, 0.985), uj = ma(hj, 0.12), vj = oj.m.v.length / 3;
L(oj.m, (kj.N > 20 && mj ? [[0.42, 0], [0.012, 0], [0, 0.008], [0.05, qj * 0.85], [0.2, qj * 0.94], [0.46, qj * 0.985], [1, qj]] : [[0.012, 0], [0, 0.008], [0.05, qj * 0.85], [0.4, qj * 0.98], [1, qj]]).map(function (xj) { return la(tj, uj, xj[0], sj + xj[1]); }));
if (jj) Z(oj.m, vj, lj[0] + sj + 0.01, lj[1], -1.62);
var wj = ja("dobradicas", "Dobradiças", f, true);
[-1, 1].forEach(function (xj) { T(wj.m, [[0.009, 0], [0.009, 0.026]], kj.n, { c: [xj * (mj || 0.075) - 0.013, lj[0] + sj + 0.006, lj[1]], eixo: [1, 0, 0] }); });
gj.push(nj, oj, wj);
}
function oa() { if (a.HidLoucaForma) return a.HidLoucaForma; if (typeof require === "function") { try { return require("./hidloucaforma.js"); } catch (gj) {} } return null; }
function pa(gj, hj) {
if (hj <= gj[0][0]) return gj[0][1];
for (var ij = 1; ij < gj.length; ij++) if (hj <= gj[ij][0]) return gj[ij][0] - gj[ij - 1][0] < 1e-9 ? gj[ij][1] : gj[ij - 1][1] + (gj[ij][1] - gj[ij - 1][1]) * (hj - gj[ij - 1][0]) / (gj[ij][0] - gj[ij - 1][0]);
return gj[gj.length - 1][1];
}
function qa(gj, hj) { var ij = -1e9; gj.forEach(function (jj) { if (jj[hj] > ij) ij = jj[hj]; }); return ij; }
function ra(gj, hj) {
var ij = gj.length, jj, kj, lj = [], mj = function (Uj) { return Uj < 0 ? [gj[-Uj][0], -gj[-Uj][1]] : (Uj >= ij ? [gj[2 * ij - 2 - Uj][0], -gj[2 * ij - 2 - Uj][1]] : gj[Uj]); };
function nj(Uj, Vj) { var Wj = Vj[0] - Uj[0], Xj = Vj[1] - Uj[1], Yj = Math.sqrt(Wj * Wj + Xj * Xj) || 1e-9; return [Wj / Yj, Xj / Yj, Yj]; }
function oj(Uj, Vj) { var Wj = nj(mj(Uj - 1), mj(Uj)), Xj = nj(mj(Uj), mj(Uj + 1)); if (Wj[0] * Xj[0] + Wj[1] * Xj[1] < 0.62) return Vj ? Xj : Wj; var Yj = Wj[0] * Xj[2] + Xj[0] * Wj[2], Zj = Wj[1] * Xj[2] + Xj[1] * Wj[2], _j = Math.sqrt(Yj * Yj + Zj * Zj) || 1; return [Yj / _j, Zj / _j]; }
for (jj = 0; jj + 1 < ij; jj++) {
var pj = gj[jj], qj = gj[jj + 1], rj = nj(pj, qj)[2], sj = oj(jj, true), tj = oj(jj + 1, false);
var uj = Math.min(rj, 2 * nj(mj(jj - 1), pj)[2]), vj = Math.min(rj, 2 * nj(qj, mj(jj + 2))[2]);
for (kj = 0; kj < 8; kj++) { var wj = kj / 8, xj = wj * wj, yj = xj * wj, zj = 2 * yj - 3 * xj + 1, Aj = yj - 2 * xj + wj, Bj = 3 * xj - 2 * yj, Cj = yj - xj; lj.push([zj * pj[0] + Aj * uj * sj[0] + Bj * qj[0] + Cj * vj * tj[0], zj * pj[1] + Aj * uj * sj[1] + Bj * qj[1] + Cj * vj * tj[1]]); }
}
lj.push(gj[ij - 1].slice());
var Dj = 0, Ej = 0, Fj = [], Gj = [0], Hj = [0], Ij = [];
for (jj = 0; jj + 1 < lj.length; jj++) { Fj.push(nj(lj[jj], lj[jj + 1])); Dj += Fj[jj][2]; }
for (jj = 1; jj < Fj.length; jj++) { Gj[jj] = Math.acos(t(Fj[jj - 1][0] * Fj[jj][0] + Fj[jj - 1][1] * Fj[jj][1], -1, 1)); Ej += Gj[jj]; }
var Jj = [[0, 0]], Kj = 0;
for (jj = 0; jj < Fj.length; jj++) { if (jj) { Kj += Gj[jj] / (Ej || 1); Jj.push([Kj, jj]); } Kj += Fj[jj][2] / Dj; Jj.push([Kj, jj + 1]); }
var Lj = 1e9, Mj = -1e9, Nj = 1e-9; lj.forEach(function (Uj) { Lj = Math.min(Lj, Uj[0]); Mj = Math.max(Mj, Uj[0]); Nj = Math.max(Nj, Uj[1]); });
for (kj = 0, jj = 1; kj <= hj; kj++) {
var Oj = Kj * kj / hj; while (jj < Jj.length - 1 && Jj[jj][0] < Oj) jj++;
var Pj = Jj[jj - 1], Qj = Jj[jj], Rj = Qj[0] - Pj[0] > 1e-12 ? t((Oj - Pj[0]) / (Qj[0] - Pj[0]), 0, 1) : 0, Sj = lj[Pj[1]], Tj = lj[Qj[1]];
Ij.push([(Sj[0] + (Tj[0] - Sj[0]) * Rj - Lj) / (Mj - Lj), Math.max(0, Sj[1] + (Tj[1] - Sj[1]) * Rj) / Nj]);
}
Ij[0][1] = 0; Ij[hj][1] = 0;
return Ij;
}
function sa(gj, hj) { var ij = [], jj, kj, lj, mj, nj; for (jj = 0; jj <= 40; jj++) { kj = Math.PI * jj / 40; lj = Math.cos(kj); mj = Math.sin(kj); nj = 2 / (lj > 0 ? gj[1] : gj[0]); ij.push([0.5 - 0.5 * s(lj) * Math.pow(Math.abs(lj), nj), Math.pow(Math.max(0, mj), nj)]); } ij[0][1] = ij[40][1] = 0; return ra(ij, hj); }
function ta(gj, hj, ij) { return gj.map(function (jj, kj) { return [jj[0] + (hj[kj][0] - jj[0]) * ij, jj[1] + (hj[kj][1] - jj[1]) * ij]; }); }
function ua(gj, hj, ij, jj, kj) {
var lj = gj.length - 1, mj = [], nj;
for (nj = lj; nj >= 0; nj--) mj.push([gj[nj][1] * ij, hj, jj + (kj - jj) * gj[nj][0]]);
for (nj = 1; nj < lj; nj++) mj.push([-gj[nj][1] * ij, hj, jj + (kj - jj) * gj[nj][0]]);
return mj;
}
function va(gj, hj, ij, jj, kj) {
var lj = [hj, ij], mj = []; kj = kj || [];
gj.forEach(function (oj) { oj.forEach(function (pj) { if (pj[0] > hj && pj[0] < ij) lj.push(pj[0]); }); });
lj.sort(function (oj, pj) { return oj - pj; });
var nj = function (oj) { return oj === hj || oj === ij || kj.indexOf(oj) >= 0; };
lj.forEach(function (oj) {
var pj = mj.length ? mj[mj.length - 1] : null;
if (pj == null) mj.push(oj);
else if (oj - pj >= jj) mj.push(oj);
else if (nj(oj) && !nj(pj)) mj[mj.length - 1] = oj;
else if (nj(oj) && oj > pj) mj.push(oj);
});
return mj;
}
function wa(gj, hj, ij, jj, kj) {
var lj = [], mj, nj, oj = hj.length, pj = [];
for (mj = 0; mj + 1 < oj; mj++) for (nj = 0; nj < kj; nj++) {
var qj = hj[Math.max(0, mj - 1)], rj = hj[mj], sj = hj[mj + 1], tj = hj[Math.min(oj - 1, mj + 2)], uj = nj / kj;
lj.push([0, 1, 2].map(function (Gj) { return 0.5 * (2 * rj[Gj] + (sj[Gj] - qj[Gj]) * uj + (2 * qj[Gj] - 5 * rj[Gj] + 4 * sj[Gj] - tj[Gj]) * uj * uj + (3 * rj[Gj] - qj[Gj] - 3 * sj[Gj] + tj[Gj]) * uj * uj * uj); }));
}
lj.push(hj[oj - 1]);
for (mj = 0; mj < lj.length; mj++) {
var vj = lj[Math.max(0, mj - 1)], wj = lj[Math.min(lj.length - 1, mj + 1)], xj = wj[0] - vj[0], yj = wj[1] - vj[1], zj = Math.sqrt(xj * xj + yj * yj) || 1, Aj = lj[mj][2], Bj = [];
for (nj = 0; nj < jj; nj++) { var Cj = b * nj / jj, Dj = Math.cos(Cj) * Aj, Ej = Math.sin(Cj), Fj = s(Ej) * Math.pow(Math.abs(Ej), 0.8) * Math.max(Aj, ij); Bj.push([Fj, lj[mj][1] + Dj * xj / zj, lj[mj][0] - Dj * yj / zj]); }
pj.push(Bj);
}
return L(gj, pj);
}
function xa(gj, hj, ij, jj) {
var kj = 0, lj, mj; for (lj = 1; lj < gj.length; lj++) if (gj[lj - 1][0] <= hj && gj[lj][0] >= hj && gj[lj][0] > gj[lj - 1][0]) kj = gj[lj - 1][1] + (gj[lj][1] - gj[lj - 1][1]) * (hj - gj[lj - 1][0]) / (gj[lj][0] - gj[lj - 1][0]);
kj -= jj; mj = [[hj, 0], [hj, kj - ij], [hj + ij * 0.3, kj - ij * 0.3], [hj + ij, kj]];
gj.forEach(function (nj) { if (nj[0] > hj + ij * 1.5) mj.push([nj[0] - (nj[1] < 1 ? jj : jj * 0.5), Math.max(0, nj[1] - (nj[1] < 1 ? 0 : jj))]); });
return mj;
}
function ya(gj, hj) { var ij = 1e9; gj.forEach(function (jj) { if (jj[hj] < ij) ij = jj[hj]; }); return ij; }
function za(gj) {
var hj = gj.cx.r, ij = function (pj) { for (var qj = hj.length - 1; qj > 0; qj--) if (hj[qj - 1][1] >= pj && hj[qj][1] <= pj) return hj[qj][0] + (hj[qj - 1][0] - hj[qj][0]) * (hj[qj][1] === hj[qj - 1][1] ? 0 : (pj - hj[qj][1]) / (hj[qj - 1][1] - hj[qj][1])); return hj[hj.length - 1][0]; };
var jj = [[ij(0) + 5, 0]], kj = gj.r, lj = 0, mj = 0, nj, oj;
for (nj = 1; nj < kj.length; nj++) { oj = kj[nj][0]; if (oj > ij(Math.min(kj[nj][1], qa(hj, 1))) + 5) { lj = kj[nj - 1][1] < kj[nj][1] ? (kj[nj - 1][1] + kj[nj][1]) / 2 : kj[nj][1]; mj = oj; break; } }
lj = Math.max(20, lj - 6);
[0.35, 0.7, 1].forEach(function (pj) { jj.push([Math.min(mj, ij(Math.min(lj * pj, qa(hj, 1))) + 5), lj * pj]); });
kj.forEach(function (pj) { if (pj[0] > jj[jj.length - 1][0] + 12) jj.push([pj[1] < 1 ? pj[0] - 6 : pj[0] - 3, Math.max(0, pj[1] < 1 ? 0 : pj[1] - 6)]); });
return jj;
}
function Aa(gj, hj, ij) {
var jj = gj.length, kj = [], lj, mj;
if (jj < 3) return gj;
function nj(Aj, Bj) { var Cj = Bj[0] - Aj[0], Dj = Bj[1] - Aj[1], Ej = Math.sqrt(Cj * Cj + Dj * Dj) || 1e-9; return [Cj / Ej, Dj / Ej, Ej]; }
function oj(Aj, Bj) {
if (Aj === 0) return nj(gj[0], gj[1]); if (Aj === jj - 1) return nj(gj[jj - 2], gj[jj - 1]);
var Cj = nj(gj[Aj - 1], gj[Aj]), Dj = nj(gj[Aj], gj[Aj + 1]); if (Cj[0] * Dj[0] + Cj[1] * Dj[1] < 0.5 || (hj || []).indexOf(gj[Aj][0]) >= 0) return Bj ? Dj : Cj;
var Ej = Cj[0] * Dj[2] + Dj[0] * Cj[2], Fj = Cj[1] * Dj[2] + Dj[1] * Cj[2], Gj = Math.sqrt(Ej * Ej + Fj * Fj) || 1; return [Ej / Gj, Fj / Gj];
}
for (lj = 0; lj + 1 < jj; lj++) {
var pj = gj[lj], qj = gj[lj + 1], rj = nj(pj, qj)[2], sj = oj(lj, true), tj = oj(lj + 1, false), uj = lj ? Math.min(rj, 2 * nj(gj[lj - 1], pj)[2]) : rj, vj = lj + 2 < jj ? Math.min(rj, 2 * nj(qj, gj[lj + 2])[2]) : rj;
for (mj = 0; mj < 5; mj++) { var wj = mj / 5, xj = wj * wj, yj = xj * wj; kj.push([0, 1].map(function (Aj) { return (2 * yj - 3 * xj + 1) * pj[Aj] + (yj - 2 * xj + wj) * uj * sj[Aj] + (3 * xj - 2 * yj) * qj[Aj] + (yj - xj) * vj * tj[Aj]; })); }
}
kj.push(gj[jj - 1]);
for (lj = 1; lj < kj.length; lj++) if (kj[lj][0] < kj[lj - 1][0]) kj[lj][0] = kj[lj - 1][0];
function zj(Aj) {
if (Aj.length < 3) return Aj; var Bj = Aj[0], Cj = Aj[Aj.length - 1], Dj = nj(Bj, Cj), Ej = ij, Fj = -1, Gj;
for (Gj = 1; Gj < Aj.length - 1; Gj++) { var Hj = Math.abs((Aj[Gj][0] - Bj[0]) * Dj[1] - (Aj[Gj][1] - Bj[1]) * Dj[0]); if (Hj > Ej) { Ej = Hj; Fj = Gj; } }
return Fj < 0 ? [Bj, Cj] : zj(Aj.slice(0, Fj + 1)).slice(0, -1).concat(zj(Aj.slice(Fj)));
}
return zj(kj);
}
var Ba = {};
function Ca(gj, hj) {
var ij = [gj.pag, gj.cod || "", gj.C, gj.T, gj.r ? gj.r.length + "/" + gj.r[gj.r.length - 1][0] : "coluna", gj.f.length, gj.w.length, gj.w[0][1], hj].join(":"), jj = Ba[ij], kj, lj = (gj.r ? [1.2, 3, 8] : [0.5, 2, 6])[hj];
if (jj) return jj;
jj = {}; for (kj in gj) jj[kj] = gj[kj];
["f", "t", "w", "b"].forEach(function (mj) { if (gj[mj]) jj[mj] = Aa(gj[mj], gj.q, lj); });
return (Ba[ij] = jj);
}
function Da(gj, hj, ij, jj) {
gj = Ca(gj, ij.N > 20 ? 0 : (ij.N > 12 ? 1 : 2));
var kj = ij.N > 20 ? (gj.nt ? 56 : 36) : (ij.N > 12 ? 22 : 14), lj = kj / 2, mj = ij.N > 20 ? 9.5 : (ij.N > 12 ? 26 : 60), nj = [], oj = ja("louca", "Bacia", c), pj = [];
var qj = hj.L, rj = hj.C, sj = hj.Hb, tj = jj ? 0.015 : u(gj.g, 0) * 0.001, uj = -hj.Ep, vj = uj + tj, wj = u(gj.z, 0);
var xj = qj / 2 / qa(gj.w, 1), yj = rj / qa(gj.r, 0), zj = rj / (qa(gj.f, 1) - wj), Aj = gj.C, Bj = gj.hb, Cj = sj / Aj;
function Dj(yk) { return yk <= Aj || !gj.T ? yk * Cj : sj + (yk - Aj) / (gj.T - Aj) * (hj.Ht - sj); }
function Ej(yk) { return vj + (yk - wj) * zj; }
function Fj(yk) { return pa(gj.w, yk) * xj; }
var Gj = 0, Hj = 1e9; gj.w.forEach(function (yk) { if (yk[0] < Bj && yk[1] <= Hj) { Hj = yk[1]; Gj = yk[0]; } });
var Ij = ra(gj.r, lj), Jj = sa(gj.k, lj), Kj = Ij, Lj = pa(gj.w, Bj);
if (gj.b || gj.n) {
var Mj = pa(gj.t, gj.n || Bj), Nj = qa(gj.r, 1), Oj = gj.r.length - 1, Pj = qa(gj.r, 0), Qj = ya(gj.r, 0);
while (Oj > 0 && gj.r[Oj][1] < Nj * 0.985) Oj--;
var Rj = Math.max(gj.r[Oj][0], Mj + (Pj - Mj) * 0.35), Sj = 0, Tj = [0], Uj = Ij.map(function (yk) { return [Qj + yk[0] * (Pj - Qj), yk[1] * Nj]; });
Uj.forEach(function (yk, zk) { if (zk) Tj.push(Tj[zk - 1] + Math.sqrt(Math.pow(yk[0] - Uj[zk - 1][0], 2) + Math.pow(yk[1] - Uj[zk - 1][1], 2))); if (yk[0] <= Rj) Sj = zk; });
Kj = Uj.map(function (yk, zk) {
if (zk < Sj) { var Ak = Math.PI / 2 * Tj[zk] / Tj[Sj], Bk = 2 / 2.5; yk = [Uj[Sj][0] - (Uj[Sj][0] - Mj) * Math.pow(Math.cos(Ak), Bk), Uj[Sj][1] * Math.pow(Math.sin(Ak), Bk)]; }
return [(yk[0] - Mj) / (Pj - Mj), yk[1] / Nj];
}); }
var Vj = va([gj.f, gj.t, gj.w], 0, Bj, mj, gj.q), Wj = ij.N > 20 ? gj.gr : null, Xj, Yj = null;
if (Wj) { for (Xj = 24; Xj < 310; Xj += 13) if (!Vj.some(function (yk) { return Math.abs(yk - Xj) < 6; })) Vj.push(Xj); Vj.sort(function (yk, zk) { return yk - zk; }); }
function Zj(yk, zk) { var Ak = 0; Wj.forEach(function (Bk) { var Ck = Bk[2] - Bk[0], Dk = Bk[3] - Bk[1], Ek = t(((yk - Bk[0]) * Ck + (zk - Bk[1]) * Dk) / (Ck * Ck + Dk * Dk), 0, 1), Fk = Math.sqrt(Math.pow(yk - Bk[0] - Ck * Ek, 2) + Math.pow(zk - Bk[1] - Dk * Ek, 2)) / Bk[4]; if (Fk < 1) Ak = Math.max(Ak, Bk[5] * Math.min(1, 2.2 * (1 - Fk))); }); return Ak; }
Vj.forEach(function (yk) {
var zk = yk > Gj ? t((pa(gj.w, yk) - Hj) / Math.max(1e-6, Lj - Hj), 0, 1) : 0, Ak = ta(Jj, Kj, zk * zk * (3 - 2 * zk));
if (gj.n && yk > gj.n) Ak = ta(Kj, Ij, t((yk - gj.n) / (Bj - gj.n), 0, 1));
var Bk = ua(Ak, Dj(yk), Fj(yk), Ej(pa(gj.t, yk)), Ej(pa(gj.f, yk)));
if (Wj) { var Ck = Ea(Bk, Wj, t(yk, 24, 310), Ej, xj, null, yk >= 24 && yk <= 310); Bk = Ck.p; Yj = Ck.fr; }
pj.push(M(Bk, yk === 0 || yk === Bj || gj.q.indexOf(yk) >= 0));
});
var _j = vj + gj.r[0][0] * yj;
function $j(yk, zk) { var Ak = Math.min(yk, Aj - 7); return ua(Ij, Dj(yk), Fj(Ak) - zk, _j + zk, Ej(pa(gj.f, Ak)) - zk); }
va([gj.f, gj.w], Bj, Aj - 7, mj, gj.q).forEach(function (yk) { pj.push(M($j(yk, 0), gj.q.indexOf(yk) >= 0)); });
var ak = $j(Aj - 7, 0), bk = $j(Aj, 0.006); pj.push($j(Aj - 2, 0.0016), bk);
var ck = ra(gj.i, lj), dk = vj + gj.i[0][0] * yj, ek = vj + gj.i[gj.i.length - 1][0] * yj, fk = qa(gj.i, 1) * qj / 2 / qa(gj.r, 1);
var gk = ua(ck, sj, fk, dk, ek), hk = ua(sa([2.4, 5], lj), sj, gj.u[2] * xj, vj + gj.u[0] * yj, vj + gj.u[1] * yj);
if (jj && ij.N > 12) { var ik = za(gj); pj.push(ua(ra(ik, lj), sj, (qa(ik, 1)) * xj * qa(gj.w, 1) / qa(gj.r, 1), vj + ya(ik, 0) * yj, vj + qa(ik, 0) * yj)); }
if (ij.N > 12) pj.push(la(bk, gk, 0.97, 0));
pj.push(la(gk, hk, 0.02, -0.008), la(gk, hk, 0.12, -sj * 0.13), la(gk, hk, 0.42, -sj * 0.28), la(gk, hk, 0.86, -sj * 0.37), la(hk, hk, 0, -sj * 0.45));
if (Wj) pj = pj.map(function (yk) { var zk = K(yk); return zk.length > kj ? yk : M(Ea(zk, Wj, 0, null, xj, Yj, false).p, yk.quebra); });
if (gj.nt) pj = pj.map(function (yk) { return M(Fa(K(yk), gj, xj, ek - 0.035, Dj), yk.quebra); });
L(oj.m, pj);
var jk = ja("agua", "Espelho d'água", "Água", true), kk = la(gk, hk, 0.8, -sj * 0.355);
L(jk.m, [la(kk, kk, 0, -0.004), kk]); nj.push(jk);
if (gj.b) {
var lk = gj.e * xj, mk = gj.p ? gj.p[0] : 0, nk = 1e9; gj.r.forEach(function (yk) { if (yk[0] > 15 && yk[0] < 100 && yk[1] > 20) nk = Math.min(nk, yk[1]); });
nk = Math.max(lk, (nk > 1e8 ? gj.e : Math.min(nk, 110)) * 0.92 * xj);
L(oj.m, va([gj.b, [[Bj - 90, 0], [Bj - 45, 0], [Bj - 12, 0]]], mk * 0.6, Aj - 14, mj * 1.3, []).map(function (yk) {
var zk = gj.i[0][0] + (gj.u[0] - gj.i[0][0]) * pa([[0, 0], [0.13, 0.12], [0.28, 0.42], [0.37, 0.86], [0.45, 1], [0.46, 9]], (Aj - yk) / Aj) - 14;
var Ak = pa(gj.t, Math.min(yk, Bj)), Bk = pa(gj.f, Math.min(yk, Bj)), Ck = t((yk - Bj + 95) / 95, 0, 1);
var Dk = gj.ej ? pa(gj.w, Math.min(yk, Gj)) * xj * gj.ej : lk;
return ua(sa(gj.ej ? [6, 3] : [1.5, 3], Math.max(6, lj >> 1)), Dj(yk), Dk + (Math.max(nk, Dk) - Dk) * Ck * Ck, Ej(pa(gj.b, yk)), Math.max(Ej(pa(gj.b, yk)) + 0.02, Math.min(Ej(Ak + (Bk - Ak) * 0.55), vj + zk * yj)));
}));
}
if (gj.p) {
var ok = sa([gj.k[0] * 1.5, 2.8], lj), pk = Ej(gj.p[1]), qk = Ej(gj.p[2]), rk = gj.p[3] * xj, sk = Dj(gj.p[0]);
L(oj.m, [M(ua(ok, 0, rk, pk, qk), true), ua(ok, sk - 0.007, rk, pk, qk), ua(ok, sk - 0.002, rk - 0.002, pk + 0.002, qk - 0.002), ua(ok, sk, rk - 0.007, pk + 0.007, qk - 0.007)]);
}
if (gj.bs) T(oj.m, [[gj.bs[1] * 0.001 * 0.96, 0], [gj.bs[1] * 0.001, 0.004], [gj.bs[1] * 0.001, _j - vj + 0.012]], ij.n + 4, { c: [0, Dj(gj.bs[0]), vj], eixo: [0, 0, 1] });
if (gj.s) wa(oj.m, [[2 * gj.s[0][0] - gj.s[1][0], 2 * gj.s[0][1] - gj.s[1][1], gj.s[0][2]]].concat(gj.s).map(function (yk) { return [Ej(yk[0]), Dj(yk[1]), yk[2] * Cj]; }), gj.n ? 0 : Hj * xj * 0.72, ij.N > 20 ? 14 : (ij.N > 12 ? 8 : 6), ij.N > 20 ? 3 : (ij.N > 12 ? 2 : 1));
var tk = gj.p ? gj.p[3] * xj * 0.74 : pa(gj.w, 28) * xj - 0.001, uk = gj.p ? Ej(gj.p[1] + (pa(gj.t, 0) - gj.p[1]) * 0.42) : Ej(pa(gj.t, 0) + (pa(gj.f, 0) - pa(gj.t, 0)) * 0.42), vk = gj.p ? Dj(gj.p[0]) - 0.001 : Dj(28);
nj.push(oj);
var wk = ja("furos-fixacao", "Furos de fixação", Ih); [-1, 1].forEach(function (yk) { T(wk.m, ij.N > 12 ? [[0.0046, 0], [0.0046, 0.0026], [0.0036, 0.003], [0, 0.003]] : [[0.0046, 0], [0.0046, 0.003]], Math.max(6, ij.n - 4), { c: [yk * tk, vk, uk], eixo: gj.p ? [0, 1, 0] : [yk, 0, 0] }); }); nj.push(wk);
if (!gj.sa) {
var xk = ua(ra(xa(gj.r, gj.a[0] - 22, 26, 3), lj), sj, (qa(gj.r, 1) - 3) * xj * qa(gj.w, 1) / qa(gj.r, 1), vj + (gj.a[0] - 22) * yj, vj + (qa(gj.r, 0) - 3) * yj);
na(nj, xk, gk, hj.aberta > 0.5, ij, [sj, vj + gj.a[0] * yj], gj.a[1] * xj * qa(gj.w, 1) / qa(gj.r, 1));
}
if (jj) Ha(nj, gj, hj, ij, { y: Dj, sx: xj, z0: vj, M: lj, passo: mj });
Ka(nj, hj, ij, jj, uj, jj ? 0 : vj + Ga(gj, yj), qj);
if (Kh()) nj.forEach(function (yk) { if (yk.id === "louca" || yk.id === "caixa" || yk.id === "assento" || yk.id === "tampa") li(yk, 40); else yk.semSombra = true; });
return nj;
}
function Ea(gj, hj, ij, jj, kj, lj, mj) {
var nj = gj.length / 2, oj = [0], pj, qj, rj, sj = [], tj, uj = [], vj = [];
for (pj = 1; pj <= nj; pj++) oj.push(oj[pj - 1] + A(v(gj[pj], gj[pj - 1])));
tj = oj[nj];
function wj(Aj) { for (rj = 1; rj < nj && oj[rj] < Aj; rj++); return la([gj[rj - 1]], [gj[rj]], t((Aj - oj[rj - 1]) / Math.max(1e-9, oj[rj] - oj[rj - 1]), 0, 1), 0)[0]; }
function xj(Aj) { for (rj = 1; rj < nj && gj[rj][2] > Aj; rj++); return oj[rj - 1] + (oj[rj] - oj[rj - 1]) * t((gj[rj - 1][2] - Aj) / Math.max(1e-9, gj[rj - 1][2] - gj[rj][2]), 0, 1); }
hj.forEach(function (Aj, Bj) {
var Cj = Aj[2] - Aj[0], Dj = Aj[3] - Aj[1], Ej = Math.sqrt(Cj * Cj + Dj * Dj), Fj = Aj[4] * Ej / Math.abs(Dj), Gj = (ij - Aj[1]) / Dj, Hj = t(Aj[0] + Cj * Gj, Bj ? 24 : 60, Bj ? 230 : 300);
var Ij = Math.max(0, -Gj * Ej, (Gj - 1) * Ej), Jj = Ij >= Aj[4] ? 0 : Math.sqrt(1 - Math.pow(Ij / Aj[4], 2));
[-1, -0.62, 0, 0.62, 1].forEach(function (Kj, Lj) { sj.push([lj ? tj * lj[Bj * 5 + Lj] : xj(jj(Hj - Kj * Fj * Math.max(0.35, Jj))), mj && Math.abs(Kj) < 1 ? Aj[5] * Jj * (Kj ? 0.8 : 1) * kj : 0]); });
});
var yj = 0, zj = [Math.round(nj * 0.5), 1, 1, 1, 1, 2, 1, 1, 1, 1];
sj.push([tj, 0]); zj.push(4);
sj.forEach(function (Aj, Bj) { var Cj = Math.max(yj, Aj[0]); for (qj = 0; qj < zj[Bj]; qj++) { uj.push(wj(yj + (Cj - yj) * qj / zj[Bj])); vj.push(qj ? 0 : (Bj ? sj[Bj - 1][1] : 0)); } yj = Cj; });
uj.push(wj(tj)); vj.push(0);
uj = uj.map(function (Aj, Bj) { return [Math.max(0, Aj[0] - vj[Bj]), Aj[1], Aj[2]]; });
for (pj = uj.length - 2; pj > 0; pj--) uj.push([-uj[pj][0], uj[pj][1], uj[pj][2]]);
return { p: uj, fr: sj.map(function (Aj) { return Aj[0] / tj; }) };
}
function Fa(gj, hj, ij, jj, kj) {
var lj = gj.length, mj = lj / 2, nj = hj.nt, oj = nj[nj.length - 1][0] + 4, pj = Math.round(mj * 0.3), qj = [0], rj = [0], sj, tj, uj, vj = 0, wj = gj.slice();
for (sj = 1; sj < nj.length; sj++) rj.push(rj[sj - 1] + Math.sqrt(Math.pow(nj[sj][0] - nj[sj - 1][0], 2) + Math.pow(nj[sj][1] - nj[sj - 1][1], 2)));
for (tj = 1; tj < pj; tj++) { var xj = rj[rj.length - 1] * tj / (pj - 1); for (sj = 1; sj < rj.length - 1 && rj[sj] < xj; sj++); qj.push(nj[sj - 1][0] + (nj[sj][0] - nj[sj - 1][0]) * (xj - rj[sj - 1]) / (rj[sj] - rj[sj - 1])); }
qj.push(oj);
for (sj = 0; sj <= mj; sj++) vj = Math.max(vj, gj[sj][0]);
var yj = Math.min(ij, 0.72 * vj / oj), zj = [0];
for (sj = 1; sj <= mj; sj++) zj.push(zj[sj - 1] + A(v(gj[sj], gj[sj - 1])));
function Aj(Fj) { for (uj = 1; uj < mj && zj[uj] < Fj; uj++); var Gj = t((Fj - zj[uj - 1]) / Math.max(1e-9, zj[uj] - zj[uj - 1]), 0, 1); return la([gj[uj - 1]], [gj[uj]], Gj, 0)[0]; }
function Bj(Fj) { for (uj = 1; uj < mj && gj[uj][0] < Fj; uj++); return zj[uj - 1] + (zj[uj] - zj[uj - 1]) * t((Fj - gj[uj - 1][0]) / Math.max(1e-9, gj[uj][0] - gj[uj - 1][0]), 0, 1); }
var Cj = Bj(oj * yj), Dj = zj[pj];
for (sj = 0; sj <= mj; sj++) {
var Ej = Aj(sj <= pj ? Bj(qj[sj] * yj) : Cj + (zj[mj] - Cj) * (zj[sj] - Dj) / (zj[mj] - Dj));
if (sj <= pj && Ej[2] > jj) Ej = [Ej[0], Math.min(Ej[1], qj[sj] >= nj[nj.length - 1][0] ? 1e9 : kj(pa(nj, qj[sj]))), Ej[2]];
wj[sj] = Ej; if (sj && sj < mj) wj[lj - sj] = [-Ej[0], Ej[1], Ej[2]];
}
return wj;
}
function Ga(gj, hj) { return gj.r[0][0] * hj; }
function Ha(gj, hj, ij, jj, kj) {
var lj = hj.cx, mj = ja("caixa", "Caixa acoplada", c), nj = u(lj.z, 0), oj = qa(lj.lf, 1) - nj, pj = ij.Pc / oj, qj = Math.max(7, Math.round(kj.M * 0.8)), rj = ra(lj.r, qj), sj = kj.y, tj = [];
function uj(Gj, Hj, Ij, Jj) { return ua(rj, sj(Gj), pa(Jj, Gj) * kj.sx - Hj, kj.z0 + Hj * 0.5, kj.z0 + (pa(Ij, Gj) - nj) * pj - Hj); }
var vj = Math.max(lj.f[0][0], lj.w[0][0]);
tj.push(M(uj(vj, 0.004, lj.f, lj.w), true));
va([lj.f, lj.w], vj + 4, lj.yt, kj.passo * 1.2, []).forEach(function (Gj) { tj.push(uj(Gj, 0, lj.f, lj.w)); });
tj[tj.length - 1] = M(tj[tj.length - 1], true);
va([lj.lf, lj.lw], lj.yt, Math.max(qa(lj.lf, 0), qa(lj.lw, 0)), kj.passo * 0.5, []).forEach(function (Gj, Hj) { tj.push(M(uj(Hj ? Gj : Gj + 0.4, 0, lj.lf, lj.lw), Hj === 0)); });
var wj = Math.max(qa(lj.lf, 0), qa(lj.lw, 0)), xj = pa(lj.lw, wj) * kj.sx, yj = kj.z0 + (pa(lj.lf, wj) - nj) * pj, zj = (kj.z0 + yj) / 2, Aj = sj(hj.T) - sj(wj);
var Bj = kj.z0 + (yj - kj.z0) * 0.34;
function Cj(Gj, Hj) { return Gj.map(function (Ij) { var Jj = t((Bj - Ij[2]) / (Bj - kj.z0 + 1e-9), 0, 1), Kj = t(1 - (Ij[0] / xj) * (Ij[0] / xj), 0, 1); return [Ij[0], Ij[1] + Aj * 0.75 * Jj * Hj * Hj * Kj, Ij[2]]; }); }
tj[tj.length - 1] = M(Cj(K(tj[tj.length - 1]), 1), false);
(jj.N > 20 ? [0.82, 0.55, 0.22] : [0.6]).forEach(function (Gj) { tj.push(Cj(ua(rj, sj(wj) + Aj * (1 - Gj * Gj), xj * Gj, Bj + (kj.z0 - Bj) * Gj, Bj + (yj - Bj) * Gj), Gj)); });
L(mj.m, tj); gj.push(mj);
if (ij.alavanca > 0.5) { var Dj = 0.62, Ej = 0, Fj; for (Fj = 0; Fj < rj.length; Fj++) if (rj[Fj][0] > 0.4 && rj[Fj][1] >= Dj) Ej = rj[Fj][0]; Ia(gj, -pa(lj.w, lj.yt - 30) * kj.sx * Dj, sj(lj.yt - 30), kj.z0 + (pa(lj.f, lj.yt - 30) - nj) * pj * Ej, jj); }
else Ja(gj, hj.bt ? kj.z0 + hj.bt[0] * pj : zj, sj(hj.T) - 0.001, hj.bt ? hj.bt[1] * 0.001 : 0.021, jj);
}
function Ia(gj, hj, ij, jj, kj) {
var lj = ja("botao", "Alavanca de descarga", d);
T(lj.m, [[0.0165, -0.004], [0.0165, 0.002], [0.0145, 0.006], [0.0085, 0.009], [0.0085, 0.018], [0.0085, 0.028], [0, 0.03]], kj.n + 4, { c: [hj, ij, jj], eixo: [0, 0, 1] });
if (kj.N > 12) L(lj.m, [[0.011, 0.0045], [0.0075, 0.0085], [0, 0.0108], [-0.0085, 0.0092], [-0.018, 0.0066], [-0.034, 0.0052], [-0.048, 0.0054], [-0.054, 0.0068], [-0.0605, 0.0076], [-0.067, 0.0058], [-0.0695, 0.0025]].map(function (mj) { var nj = [], oj, pj = kj.N > 20 ? 10 : 6, qj; for (oj = 0; oj < pj; oj++) { qj = b * oj / pj; nj.push([hj + mj[0], ij + Math.sin(qj) * mj[1], jj + 0.03 - Math.cos(qj) * mj[1]]); } return nj; }));
gj.push(lj);
}
function Ja(gj, hj, ij, jj, kj) {
var lj = ja("botao", "Acionamento duplo", d), mj = jj / 0.021;
T(lj.m, [[jj, 0], [jj, 0.003], [jj - 0.002, 0.005], [0, 0.005]], kj.n + 4, { c: [0, ij, hj] });
if (kj.N > 12) { var nj = ja("botao-folga", "Folga do acionamento", Ih); T(nj.m, [[jj - 0.0032, 0], [jj - 0.0032, 0.0008], [0, 0.0008]], kj.n + 4, { c: [0, ij + 0.0048, hj] }); gj.push(nj); }
[-1, 1].forEach(function (oj) { Q(lj.m, { x0: oj > 0 ? 0.001 * mj : -0.0152 * mj, x1: oj > 0 ? 0.0152 * mj : -0.001 * mj, y0: ij + 0.004, y1: ij + 0.0075, z0: hj - 0.0128 * mj, z1: hj + 0.0128 * mj, r: 0.0012, rad: 0.009 * mj }, { k: 2, kv: 1 }); });
gj.push(lj);
}
function Ka(gj, hj, ij, jj, kj, lj, mj) {
if (!(hj.metais > 0.5)) return;
var nj = hj.Hb;
var oj = ja("ligacao", jj ? "Registro e engate flexível" : "Tubo de ligação", d, true), pj = hj.Al, qj = hj.Aa;
if (jj) {
ba(oj.m, [pj, qj, kj], ij);
var rj = t(pj, -mj * 0.4, mj * 0.4);
aa(oj.m, [[pj, qj + 0.012, kj + 0.022], [pj, qj + 0.05, kj + 0.012], [rj, nj - 0.05, kj + 0.01], [rj, nj + 0.012, kj + 0.03]], ij);
} else {
_(oj.m, [pj, qj, kj], [0, 0, 1], 0.03, 0.008, ij.n);
var sj = lj + 0.01;
W(oj.m, [[pj, qj, kj], [pj, qj, kj + 0.03], [0, qj, sj - 0.012]], 0.0185, ij.n, { rc: 0.02, arco: ij.arco });
var tj = ja("bolsa", "Bolsa de ligação", p, true);
T(tj.m, [[0.026, 0], [0.026, 0.016], [0.02, 0.02]], ij.n, { c: [0, qj, sj - 0.026], eixo: [0, 0, 1] });
gj.push(tj);
}
gj.push(oj);
}
function La(gj, hj, ij) {
var jj = gj.des > 0 && oa() ? oa().bacia(gj.des) : null;
if (jj && !!jj.cx === !!ij) return Da(jj, gj, hj, ij);
var kj = gj.L, lj = gj.C, mj = gj.Hb, nj = -gj.Ep, oj = hj.N, pj = [], qj = ja("louca", "Bacia", c), rj = [], sj;
function tj(dk) { if (!(gj.reto > 0.5)) return dk; var ek = {}, fk; for (fk in dk) ek[fk] = dk[fk]; ek.pF = (ek.pF || 2) * 1.9; ek.pB = (ek.pB || ek.pF) * 1.6; if (ek.af) ek.af = ek.af * 0.35; return ek; }
function uj(dk, ek, fk, gk, hk) { return ka(mj * dk, kj * ek, fk, gk, tj(hk), oj); }
var vj, wj, xj;
if (ij) {
var yj = lj + 0.015, zj = { zW: nj, pF: 3, pB: 3 }, Aj = { zW: nj, pF: 2.6, pB: 3.2 }, Bj = { zW: nj, pF: 2.9, pB: 4, af: 0.16 };
rj.push(M(uj(0, 0.325, yj * 0.817, yj * 0.19, zj), true));
rj.push(M(uj(0.07, 0.325, yj * 0.817, yj * 0.19, zj), true));
rj.push(uj(0.072, 0.29, yj * 0.7875, yj * 0.56, zj));
rj.push(uj(0.42, 0.25, yj * 0.7875, yj * 0.57, zj));
rj.push(uj(0.52, 0.262, yj * 0.84, yj * 0.5, Aj));
rj.push(uj(0.59, 0.275, yj * 0.903, yj * 0.4, Aj));
rj.push(uj(0.7, 0.385, yj * 0.945, yj * 0.24, Aj));
rj.push(uj(0.765, 0.44, yj * 0.966, yj * 0.11, Bj));
rj.push(uj(0.868, 0.476, yj * 0.988, 0.032, Bj));
vj = uj(0.9, 0.5, yj, 0.02, Bj); rj.push(vj);
rj.push(uj(0.985, 0.5, yj, 0.02, Bj));
rj.push(uj(0.997, 0.497, yj - 0.003, 0.023, Bj));
xj = uj(1, 0.49, yj - 0.009, 0.03, Bj); rj.push(xj);
wj = uj(1, 0.34, yj * 0.905, yj * 0.47, { zW: nj, pF: 2.3, pB: 2.6, af: 0.28 });
} else {
var Cj = lj * 0.196, Dj = { zW: nj + Cj, pF: 2.8, pB: 8, afB: 0.25 }, Ej = { zW: nj + Cj, pF: 2.3, pB: 3, afB: 0.44 };
rj.push(M(uj(0, 0.273, lj * 0.763, 0, Dj), true));
rj.push(M(uj(0.06, 0.27, lj * 0.763, 0, Dj), true));
rj.push(uj(0.062, 0.25, lj * 0.763, lj * 0.42, { zW: nj + Cj, pF: 2.8, pB: 3 }));
rj.push(uj(0.5, 0.222, lj * 0.763, lj * 0.45, { zW: nj + Cj, pF: 2.8, pB: 3 }));
rj.push(uj(0.56, 0.26, lj * 0.78, lj * 0.2, Ej));
rj.push(uj(0.6, 0.3, lj * 0.8, 0, Ej));
rj.push(uj(0.75, 0.43, lj * 0.92, 0, Ej));
rj.push(uj(0.858, 0.476, lj * 0.975, 0, Ej));
vj = uj(0.892, 0.5, lj * 0.99, 0, Ej); rj.push(vj);
rj.push(uj(0.985, 0.5, lj, 0, Ej));
rj.push(uj(0.997, 0.497, lj - 0.003, 0.003, Ej));
xj = uj(1, 0.49, lj - 0.009, 0.009, Ej); rj.push(xj);
wj = uj(1, 0.387, lj * 0.89, lj * 0.22, { zW: nj + Cj, pF: 2.1, pB: 2.1 });
}
rj.push(la(wj, xj, -0.06, 0));
rj.push(la(ma(wj, 0.98), wj, 0, -0.012));
var Fj = G(wj), Gj = ma(wj, 0.32).map(function (dk) { return [dk[0], dk[1], dk[2] - (Fj[2] - nj) * 0.08]; });
rj.push(la(ma(wj, 0.86), wj, 0, -mj * 0.16));
rj.push(la(ma(wj, 0.6), wj, 0, -mj * 0.33).map(function (dk) { return [dk[0], dk[1], dk[2] - 0.02]; }));
rj.push(la(Gj, Gj, 0, -mj * 0.42));
L(qj.m, rj);
var Hj = ij ? nj : nj + lj * 0.196, Ij = ij ? lj + 0.015 : lj, Jj = kj * 0.125, Kj = mj;
var Lj = ij ? 0.62 : 0.45;
L(qj.m, [[0.055, 0.21, 0.085], [0.3, 0.18, 0.085], [0.55, 0.19, 0.085], [0.68, 0.12, 0.16], [0.78, 0.05, 0.29], [0.87, 0.03, 0.34]].map(function (dk) {
return ka(mj * dk[0], kj * dk[2], Ij * (dk[0] > 0.75 ? Lj + 0.1 : Lj), ij ? Ij * dk[1] : 0, { zW: Hj, pF: 3, pB: 4 }, Math.max(12, oj >> 1));
}));
var Mj = ij ? [[0.6, 0.45], [0.47, 0.67], [0.35, 0.6], [0.33, 0.32]] : [[0.55, 0.35], [0.42, 0.62], [0.22, 0.56], [0.18, 0.3]];
W(qj.m, Mj.map(function (dk) { return [0, Kj * dk[1], Hj + Ij * dk[0]]; }).concat([[0, Kj * 0.1, nj + gj.Ep], [0, 0.004, nj + gj.Ep]]), Jj, Math.max(8, hj.n - 4), { rc: Jj * 1.6, arco: Math.max(2, hj.arco - 1) });
var Nj = ja("agua", "Espelho d'água", "Água", true), Oj = mj * 0.62, Pj = la(ma(wj, 0.52), wj, 0, -mj * 0.38).map(function (dk) { return [dk[0], dk[1], dk[2] - 0.022]; });
L(Nj.m, [la(Pj, Pj, 0, Oj - Pj[0][1] - 0.004), la(Pj, Pj, 0, Oj - Pj[0][1])]);
pj.push(Nj);
[-1, 1].forEach(function (dk) { T(qj.m, [[0.011, 0], [0.011, 0.004], [0.008, 0.011], [0, 0.013]], Math.max(6, hj.n - 6), { c: [dk * kj * 0.26, mj * 0.04, ij ? nj + (lj + 0.015) * 0.3 : nj + lj * 0.4], eixo: [dk, 0.4, 0] }); });
pj.push(qj);
var Qj = ij ? ka(mj, kj * 0.49, lj + 0.012, gj.Pc + 0.04, tj({ zW: nj, pF: 2.35, pB: 3.2, af: 0.16 }), oj) : ma(xj, 0.995);
Qj = Qj.map(function (dk) { return [dk[0], mj, dk[2]]; });
var Rj = wj.map(function (dk) { return [dk[0], mj, dk[2]]; }), Sj = ij ? nj + gj.Pc + 0.05 : nj + lj * 0.2 + 0.03;
na(pj, Qj, Rj, gj.aberta > 0.5, hj, [mj, Sj]);
if (ij) {
var Tj = ja("caixa", "Caixa acoplada", c), Uj = gj.Ht, Vj = gj.Pc, Wj = Math.min(0.054, (Uj - mj) * 0.15), Xj = nj + 0.015;
var Yj = hj.k + 1;
L(Tj.m, [M(O(mj + 0.004, 0, Xj + Vj / 2, kj * 0.44, Vj / 2 - 0.004, 0.028, Yj), true), O(mj + 0.012, 0, Xj + Vj / 2, kj * 0.445, Vj / 2, 0.03, Yj),
O(Uj - Wj - 0.01, 0, Xj + Vj / 2, kj * 0.49, Vj / 2, 0.035, Yj), M(O(Uj - Wj, 0, Xj + Vj / 2, kj * 0.488, Vj / 2 - 0.002, 0.034, Yj), true)]);
Q(Tj.m, { x0: -kj * 0.52, x1: kj * 0.52, y0: Uj - Wj, y1: Uj, z0: Xj - 0.003, z1: Xj + Vj + 0.027, r: Math.min(0.016, Wj * 0.4), rad: 0.04 }, { k: Math.max(1, hj.k - 1), kv: Math.max(1, hj.kv - 1) });
pj.push(Tj);
var Zj = Xj + (Vj + 0.027) / 2;
if (gj.alavanca > 0.5) {
var _j = ja("botao", "Alavanca de descarga", d), $j = -kj * 0.34, ak = Uj - Wj - 0.055, bk = Xj + Vj;
_(_j.m, [$j, ak, bk - 0.002], [0, 0, 1], 0.019, 0.01, hj.n);
W(_j.m, [[$j, ak, bk], [$j, ak, bk + 0.022], [$j + 0.062, ak - 0.004, bk + 0.022]], 0.0065, 5, { rc: 0.008, arco: 2 });
pj.push(_j);
} else {
var ck = ja("botao", "Acionamento duplo", d);
T(ck.m, [[0.021, 0], [0.021, 0.003], [0.019, 0.005], [0, 0.005]], hj.n + 4, { c: [0, Uj - 0.001, Zj] });
Q(ck.m, { x0: -0.017, x1: -0.0015, y0: Uj + 0.003, y1: Uj + 0.0065, z0: Zj - 0.014, z1: Zj + 0.014, r: 0.0012, rad: 0.009 }, { k: 2, kv: 1 });
Q(ck.m, { x0: 0.0015, x1: 0.017, y0: Uj + 0.003, y1: Uj + 0.0065, z0: Zj - 0.014, z1: Zj + 0.014, r: 0.0012, rad: 0.009 }, { k: 2, kv: 1 });
pj.push(ck);
}
}
Ka(pj, gj, hj, ij, nj, nj + lj * 0.196, kj);
return pj;
}
function Ma(gj, hj, ij, jj, kj, lj, mj) {
var nj = mj.N, oj = { zW: lj, pF: 2.3, pB: 8 }, pj = [];
function qj(wj, xj, yj, zj, Aj) { return ka(wj, xj, yj, zj, Aj || oj, nj); }
[1, 0.92, 0.8, 0.62, 0.4, 0.2, 0].forEach(function (wj) {
var xj = Math.sqrt(1 - wj * wj), yj = jj - kj * 0.3 - kj * 0.7 * wj;
pj.push(qj(yj, hj * (0.19 + 0.31 * xj), ij * (0.66 + 0.34 * xj), ij * 0.22 * (1 - xj), { zW: lj, pF: 2.3 + 0.1 * wj, pB: 4 + 4 * xj }));
});
pj.push(qj(jj - 0.016, hj * 0.5, ij, 0));
pj.push(qj(jj - 0.0075, hj * 0.5 - 0.0022, ij - 0.0022, 0.001));
pj.push(qj(jj - 0.002, hj * 0.5 - 0.0065, ij - 0.0065, 0.003));
var rj = qj(jj, hj * 0.5 - 0.0125, ij - 0.0125, 0.006); pj.push(rj);
var sj = qj(jj, hj * 0.415, ij * 0.93, ij * 0.23, { zW: lj, pF: 2.2, pB: 2.6 });
pj.push(la(sj, rj, -0.05, 0));
pj.push(la(ma(sj, 0.985), sj, 0, -0.01));
var tj = G(sj), uj = (lj + ij * 0.37) - tj[2];
function vj(wj, xj, yj) { return la(ma(sj, wj), sj, 0, xj).map(function (zj) { return [zj[0], zj[1], zj[2] + uj * yj]; }); }
pj.push(vj(0.9, -kj * 0.35, 0.3));
pj.push(vj(0.62, -kj * 0.68, 0.7));
pj.push(vj(0.2, -kj + 0.022, 1));
L(gj, pj);
return { yFundo: jj - kj + 0.022, zValv: lj + ij * 0.37, y0: jj - kj };
}
function Na(gj, hj, ij, jj, kj, lj, mj, nj) {
var oj = mj.N, pj = { zW: ij, pF: 2.4, pB: 6 };
function qj(sj, tj, uj) { return ka(sj, kj * tj, uj, hj * 0.245, pj, oj); }
if (lj) {
var rj = jj - 0.3;
L(gj, [qj(rj, 1.4, hj * 0.5), qj(rj + 0.008, 1.55, hj * 0.53), qj(rj + 0.06, 1.68, hj * 0.56), qj(jj - 0.12, 1.95, hj * 0.6), qj(jj, 2.3, hj * 0.65)]);
return;
}
if (nj) { L(gj, [M(qj(0, 1.27, hj * 0.56), true), qj(0.012, 1.36, hj * 0.58), qj(jj * 0.82, 1.36, hj * 0.58), qj(jj, 1.55, hj * 0.65)]); return; }
L(gj, [M(qj(0, 1.52, hj * 0.59), true), qj(0.02, 1.52, hj * 0.59), qj(0.06, 1.25, hj * 0.57), qj(jj * 0.35, 0.975, hj * 0.56), qj(jj * 0.8, 1.15, hj * 0.6), qj(jj, 1.45, hj * 0.65)]);
}
function Oa(gj, hj, ij) {
var jj = hj.length, kj, lj, mj = false, nj = ij ? G(hj) : null, oj = gj[0], pj = gj[1];
if (ij) { var qj = Math.sqrt((oj - nj[0]) * (oj - nj[0]) + (pj - nj[2]) * (pj - nj[2])) || 1; oj += (oj - nj[0]) / qj * ij; pj += (pj - nj[2]) / qj * ij; }
for (kj = 0, lj = jj - 1; kj < jj; lj = kj++) if ((hj[kj][2] > pj) !== (hj[lj][2] > pj) && oj < (hj[lj][0] - hj[kj][0]) * (pj - hj[kj][2]) / (hj[lj][2] - hj[kj][2]) + hj[kj][0]) mj = !mj;
return mj;
}
function Pa(gj, hj, ij) {
for (var jj = 0; jj < gj.length; jj++) if (Oa([hj, ij], gj[jj], 0)) {
if (!jj) return gj[0][0][1];
var kj = 0, lj = 1, mj, nj; for (mj = 0; mj < 6; mj++) { nj = (kj + lj) / 2; if (Oa([hj, ij], la(gj[jj - 1], gj[jj], nj, 0), 0)) lj = nj; else kj = nj; }
return gj[jj - 1][0][1] + (gj[jj][0][1] - gj[jj - 1][0][1]) * lj;
}
return null;
}
function Qa(gj, hj, ij, jj, kj, lj) {
var mj = G(hj.map(function (pj) { return [pj[0], pj[1], 0]; }));
function nj(pj, qj) { return hj.map(function (rj) { var sj = rj[0] - mj[0], tj = rj[1] - mj[1], uj = Math.sqrt(sj * sj + tj * tj) || 1, vj = rj[0] - sj / uj * qj, wj = rj[1] - tj / uj * qj; return kj === "x" ? [pj, wj, vj] : [vj, wj, pj]; }); }
var oj = Math.abs(lj);
return L(gj, [M(nj(ij, 0), true), nj(jj - lj, 0), nj(jj - lj * 0.3, oj * 0.3), M(nj(jj, oj), true)]);
}
function Ra(gj, hj, ij) {
var jj = gj[0] * Math.SQRT1_2, kj = gj[2] * hj, lj = gj[1], mj = [[0, 0]], nj, oj;
var pj = 2 * jj - lj, qj = 2 * kj * kj - pj * pj, rj = qj > 0 ? (pj + Math.sqrt(qj)) / 2 : 0, sj = 2 * jj - rj;
if (kj < 1 || rj >= jj || rj <= 0) { rj = 0; sj = 2 * jj; }
var tj = Math.round(ij * 0.3), uj = Math.round(ij * 0.1), vj = ij - tj - uj;
for (nj = 1; nj <= tj; nj++) mj.push([jj * nj / tj, jj * nj / tj]);
for (nj = 1; nj <= uj; nj++) mj.push([jj + (sj - jj) * nj / uj, jj + (rj - jj) * nj / uj]);
oj = Math.atan2(rj, sj - lj);
for (nj = 1; nj <= vj; nj++) { if (rj > 0) mj.push([lj + Math.cos(oj * (1 - nj / vj)) * kj, Math.sin(oj * (1 - nj / vj)) * kj]); else mj.push([2 * jj, 0]); }
return mj;
}
function Sa(gj, hj, ij) {
var jj = ij.N > 20 ? 0 : (ij.N > 12 ? 1 : 2), kj = Ca(gj, jj), lj = jj === 0 ? (kj.gm ? 56 : 36) : (jj === 1 ? 22 : 14), mj = lj / 2, nj = [10, 22, 50][jj], oj = [], pj = ja("louca", "Lavatório", c);
var qj = hj.W, rj = hj.P, sj = hj.Hb, tj = -rj / 2, uj = qj / 2 / qa(kj.w, 1), vj = rj / qa(kj.f, 1), wj = rj / qa(kj.r, 0), xj = hj.Hc / kj.C;
var yj = Math.min(qa(kj.f, 0), qa(kj.w, 0)), zj = ra(kj.r, mj), Aj = sa(kj.k, mj), Bj = qa(kj.w, 1), Cj = pa(kj.w, yj), Dj = 6;
function Ej(rk) { return sj - rk * xj; }
function Fj(rk) { return tj + rk * wj; }
function Gj(rk, sk) { return kj.el ? -pa(kj.el, (rk - tj) / wj) * xj * (kj.ea ? 1 - Math.pow(t(Math.abs(sk) / (qj * 0.5 * qa(kj.r, 1) / Bj) / u(kj.ew, 0.92), 0, 1), kj.ea) : 1) : 0; }
function Hj(rk, sk) { return kj.el && sk > 0 ? rk.map(function (tk) { return [tk[0], tk[1] + Gj(tk[2], tk[0]) * sk, tk[2]]; }) : rk; }
var Ij = 6; kj.w.forEach(function (rk) { if (rk[1] >= Bj * 0.985) Ij = Math.max(Ij, rk[0]); });
function Jj(rk) {
if (kj.cn) return null;
var sk = rk <= Ij ? 1 : t((pa(kj.w, rk) - Cj) / (Bj - Cj), 0, 1);
return ta(Aj, zj, sk * sk * (3 - 2 * sk));
}
function Kj(rk, sk) {
if (kj.cn) { var tk = Ra(kj.cn, Math.sqrt(Math.max(0, 1 - Math.pow(t(rk / kj.cn[2] * 1.12, 0, 1), 2))), mj).map(function (yk) { return [yk[0] / qa(kj.r, 0), yk[1] / Bj]; }); return ua(tk, Ej(rk), qj / 2 - sk, tj, tj + rj - sk); }
var uk = ua(Jj(rk), Ej(rk), pa(kj.w, rk) * uj - sk, tj + pa(kj.t, rk) * wj + sk, tj + pa(kj.f, rk) * vj - sk);
if (kj.gm && jj === 0 && rk > 16) {
var vk = G(uk), wk = kj.gm[0], xk = kj.gm[1] * 0.001 * Math.min(1, (rk - 16) / 8) * (pa(kj.w, rk) / Bj);
uk = uk.map(function (yk, zk) { var Ak = zk <= mj ? zk : lj - zk, Bk = yk[2] > tj + 0.1 * rj ? Math.pow(Math.abs(Math.cos(Math.PI * Ak * wk / lj)), 5) : 0, Ck = Math.sqrt(yk[0] * yk[0] + (yk[2] - vk[2]) * (yk[2] - vk[2])) || 1; return [yk[0] - yk[0] / Ck * xk * Bk, yk[1], yk[2] - (yk[2] - vk[2]) / Ck * xk * Bk]; });
}
return uk;
}
var Lj = kj.cn ? [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (rk) { return yj * (jj ? (jj === 1 ? 0.5 * rk : rk > 2 ? 9 : 0.5 * rk) : rk / 8); }).filter(function (rk) { return rk <= yj; }) : va([kj.f, kj.t, kj.w], 0, yj, nj, kj.q || []), Mj = [], Nj = [];
if (Lj[0] < 0.5) Lj[0] = Dj;
Lj = Lj.filter(function (rk, sk) { return sk === 0 || rk > Dj + 1; });
for (var Oj = Lj.length - 1; Oj >= 0; Oj--) { var Pj = Hj(Kj(Lj[Oj], 0), 1 - t((Lj[Oj] - Dj) / 60, 0, 1)); Mj.push(Kj(Lj[Oj], 0)); Nj.push(M(Pj, Oj === Lj.length - 1 || (kj.q || []).indexOf(Lj[Oj]) >= 0)); }
function Qj(rk, sk) { var tk = Kj(Dj, sk); return tk.map(function (uk) { return [uk[0], Ej(rk), uk[2]]; }); }
Nj.push(Hj(Qj(1.8, 0.0017), 1), Hj(Qj(0, Dj * 0.001), 1));
function Rj(rk, sk, tk) { var uk = kj.cn ? zj : ra(rk, mj), vk = qa(rk, 1); return ua(uk, Ej(sk), vk * uj * Bj / qa(kj.r, 1) - tk, Fj(ya(rk, 0)) + tk, Fj(qa(rk, 0)) - tk); }
var Sj = 0;
if (kj.dk) { Sj = u(kj.dp, 0); Nj.push(M(Hj(Rj(kj.dk, 0, 0), 1), Sj > 3), Hj(Rj(kj.dk, Sj, 0.0035), 1)); }
var Tj, Uj = yj - 14, Vj = Fj(kj.u);
if (kj.cn) { var Wj = kj.ci * wj; Tj = []; for (Oj = 0; Oj < lj; Oj++) { var Xj = b * Oj / lj; Tj.push([Math.sin(Xj) * Wj, Ej(0), Fj(kj.cn[1]) + Math.cos(Xj) * Wj]); } }
else Tj = Rj(kj.i, Sj, 0);
if (jj < 2) Nj.push(Hj(la(Nj[Nj.length - 1].p || Nj[Nj.length - 1], Tj, 0.94, 0), 0));
var Yj = []; for (Oj = 0; Oj < lj; Oj++) { var Zj = b * Oj / lj; Yj.push([Math.sin(Zj) * 0.034, Ej(Sj), Vj + Math.cos(Zj) * 0.034]); }
var _j = kj.pi || [[0.012, 0.03], [0.05, 0.16], [0.13, 0.4], [0.28, 0.66], [0.52, 0.87], [0.8, 0.965]], $j = [], ak = 0;
if (jj === 2) _j = [_j[1], _j[3]];
var bk = Mj.slice().reverse(), ck = Lj;
function dk(rk) { for (var sk = 1; sk < ck.length - 1 && ck[sk] < rk; sk++); return la(bk[sk - 1], bk[sk], t((rk - ck[sk - 1]) / (ck[sk] - ck[sk - 1]), 0, 1), 0); }
_j.forEach(function (rk) {
var sk = Sj + (Uj - Sj) * rk[1], tk = dk(sk), uk = Math.max(ak, rk[0]), vk;
for (;;) { vk = la(Tj, Yj, uk, 0); if (uk >= 1 || vk.every(function (wk) { return Oa([wk[0], wk[2]], tk, 0.009); })) break; uk = Math.min(1, uk + 0.03); }
ak = uk; $j.push(vk.map(function (wk) { return [wk[0], Ej(sk), wk[2]]; }));
});
var ek = Gj(Fj(ya(kj.i, 0)), 0);
if (!kj.cn && ek > 1e-4) Tj = Hj(Tj, 1);
Nj.push(Tj); Nj = Nj.concat($j);
Nj.push(Yj.map(function (rk) { return [rk[0], Ej(Uj), rk[2]]; }));
L(pj.m, Nj); oj.push(pj);
var fk = Ej(Uj), gk = Ej(yj);
if (kj.es) {
var hk = kj.es.map(function (rk) { return [rk[0] * uj, Ej(rk[1])]; }), ik = hk.slice(1).reverse().map(function (rk) { return [-rk[0], rk[1]]; }).concat(hk[0][0] > 0 ? [[-hk[0][0], hk[0][1]]] : []);
Qa(pj.m, ik.concat(hk), tj + 0.0005, tj + kj.ee * wj, "z", 0.006);
if (kj.ab) [-1, 1].forEach(function (rk) { var sk = kj.ab.map(function (vk) { return [Fj(vk[0]), Ej(vk[1])]; }), tk = qj / 2 - 0.002, uk = qj / 2 - 0.036; Qa(pj.m, sk, rk * uk, rk * tk, "x", rk * 0.004); });
if (kj.gm) Xa(pj.m, kj, { sx: uj, y: Ej, z: tj + kj.ee * wj, n: ij.n, nv: jj });
}
if (kj.C - yj > 8) T(pj.m, [[0.024, -0.004], [0.0225, (kj.C - yj) * xj]], ij.n, { c: [0, gk, Vj], eixo: [0, -1, 0] });
if (kj.ld && $j.length > 1) Ta(oj, pj, $j[Math.min(1, $j.length - 2)], $j[Math.min(2, $j.length - 1)], kj.ld === 2, ij);
var jk = hj.semColuna > 0.5 ? null : oa().coluna(hj.colDes);
if (!jk && !(hj.semColuna > 0.5)) { var kk = ja("coluna", hj.suspenso > 0.5 ? "Coluna suspensa" : "Coluna", c); Na(kk.m, rj, tj, gk + 0.012, hj.Rc, hj.suspenso > 0.5, ij, hj.reta > 0.5); oj.push(kk); }
if (jk) oj.push.apply(oj, Va(jk, kj, hj, ij, { fora: Mj, zW: tj, sx: uj, sr: wj, y: Ej, yB: gk, M: mj, nv: jj }));
var lk = !kj.tn, mk = lk ? 0 : u(kj.tn[1], 0) * uj, nk = lk ? tj : Fj(kj.tn[0]), ok = lk ? Ej(0) : Ua(pj.m, mk, nk) || Ej(0);
if (!(hj.metais > 0.5)) ea(oj, [[0, fk + 0.0005, Vj, 0.0215]].concat(lk ? [] : (mk ? [[mk, ok + 0.0008, nk, 0.0165], [-mk, ok + 0.0008, nk, 0.0165]] : [[0, ok + 0.0008, nk, 0.0175]])), ij, Ih);
else {
var pk = lk || hj.Aa > sj + 0.05, qk = ja("metais", pk ? "Torneira de parede, válvula e sifão" : "Misturador, válvula, sifão e engates", d, true);
if (pk) Ya(qk.m, hj.Af / 2, hj.Aa, tj, Vj, ij);
else ca(qk.m, [mk, ok, nk], 0.15, Math.max(0.09, Math.min(Vj - nk + 0.03, 0.16)), ij, true);
da(qk.m, [0, fk + 0.004, Vj], 0.021, gk - 0.02, ij);
fa(oj, [0, fk + 0.004, Vj], 0.021, ij);
ha(qk.m, [0, gk - 0.02, Vj], [0, hj.Ea, tj], ij);
if (!pk) [-1, 1].forEach(function (rk) {
var sk = rk * hj.Af / 2;
ba(qk.m, [sk, hj.Aa, tj], ij);
aa(qk.m, [[sk, hj.Aa + 0.012, tj + 0.022], [sk, hj.Aa + 0.06, tj + 0.03], [mk + rk * 0.012, sj - hj.Hc * 0.6, nk], [mk + rk * 0.012, sj - 0.02, nk]], ij);
});
oj.push(qk);
}
if (Kh()) oj.forEach(function (rk) { if (rk.id === "louca" || rk.id === "coluna" && rk.material === c) li(rk, 40); else rk.semSombra = true; });
return oj;
}
function Ta(gj, hj, ij, jj, kj, lj) {
var mj = kj ? 0 : ij.length / 2, nj = ij[mj], oj = jj[mj], pj = [0, (nj[1] + oj[1]) / 2, (nj[2] + oj[2]) / 2], qj = B([0, Math.abs(oj[2] - nj[2]), Math.abs(nj[1] - oj[1]) * (kj ? -1 : 1)]), rj = lj.N > 20 ? 16 : 8, sj = ja("ladrao", "Furo do ladrão", Ih);
T(hj.m, [[0.0135, -0.002], [0.0135, 0.0008], [0.0105, 0.0024], [0.0078, 0.0024]], rj, { c: pj, eixo: qj });
T(sj.m, [[0.0078, 0], [0.0072, 0.0008]], rj, { c: [0, pj[1] + qj[1] * 0.0022, pj[2] + qj[2] * 0.0022], eixo: qj });
gj.push(sj);
}
function Ua(gj, hj, ij) {
var jj = gj.v, kj = gj.f, lj, mj = -1e9;
for (lj = 0; lj < kj.length; lj += 3) {
var nj = kj[lj] * 3, oj = kj[lj + 1] * 3, pj = kj[lj + 2] * 3, qj = (jj[oj + 2] - jj[pj + 2]) * (jj[nj] - jj[pj]) + (jj[pj] - jj[oj]) * (jj[nj + 2] - jj[pj + 2]); if (Math.abs(qj) < 1e-12) continue;
var rj = ((jj[oj + 2] - jj[pj + 2]) * (hj - jj[pj]) + (jj[pj] - jj[oj]) * (ij - jj[pj + 2])) / qj, sj = ((jj[pj + 2] - jj[nj + 2]) * (hj - jj[pj]) + (jj[nj] - jj[pj]) * (ij - jj[pj + 2])) / qj;
if (rj >= -1e-6 && sj >= -1e-6 && rj + sj <= 1.000001) mj = Math.max(mj, rj * jj[nj + 1] + sj * jj[oj + 1] + (1 - rj - sj) * jj[pj + 1]);
}
return mj > -1e8 ? mj : null;
}
function Va(gj, hj, ij, jj, kj) {
if (gj.metal) return Wa(gj, hj, ij, jj, kj);
var lj = gj.s ? Math.max(gj.h[0], gj.h[1]) : 650, mj = gj.s ? lj / gj.h[1] : lj, nj = gj.s ? lj / gj.h[0] : lj, oj = { pag: gj.pag, k: gj.k, pl: gj.pl, s: gj.s, h: gj.h };
oj.f = gj.f.map(function (Cj) { return [Cj[0] * mj, Cj[1]]; }); oj.w = gj.w.map(function (Cj) { return [Cj[0] * nj, Cj[1]]; });
oj = Ca(oj, kj.nv);
var pj = Math.max(6, Math.round(kj.M * 0.8)), qj = oj.pl ? ra(oj.pl, pj) : sa(oj.k, pj), rj, sj = [], tj;
rj = ja("coluna", oj.s ? "Coluna suspensa" : "Coluna", c);
var uj = kj.zW + (oj.s ? 0.0005 : u(hj.cd, 100) * kj.sr), vj = oj.s ? 0 : lj;
function wj(Cj, Dj) { return ua(qj, 0, pa(oj.w, Cj) * 0.001 - Dj, uj + (oj.s ? 0 : Dj), uj + pa(oj.f, Cj) * 0.001 - Dj); }
var xj = wj(vj, 0), yj = 1e9;
xj = xj.map(function (Cj) { var Dj = Pa(kj.fora, Cj[0], Cj[2]); if (Dj == null) Dj = kj.yB; yj = Math.min(yj, Dj); return [Cj[0], Dj + 0.003, Cj[2]]; });
for (tj = 1; tj < pj; tj++) { var zj = Math.min(xj[tj][1], xj[2 * pj - tj][1]); xj[tj][1] = xj[2 * pj - tj][1] = zj; }
var Aj = ma(xj, 0.86).map(function (Cj) { return [Cj[0], Math.min(kj.yB, yj) - 0.004, Cj[2]]; });
var Bj = va([oj.f, oj.w], 0, lj, [13, 28, 90][kj.nv], []);
if (oj.s) {
sj = [Aj, xj]; yj -= 0.004;
Bj.forEach(function (Cj) {
if (Cj <= 0) { sj.push(wj(0, 0).map(function (Fj) { return [Fj[0], yj, Fj[2]]; })); return; }
var Dj = wj(Cj, 0), Ej = uj + pa(oj.f, Cj) * 0.001;
sj.push(Dj.map(function (Fj) { var Gj = t((Fj[2] - uj) / (Ej - uj), 0, 1); return [Fj[0], yj - Cj / lj * (oj.h[0] + (oj.h[1] - oj.h[0]) * Gj) * 0.001, Fj[2]]; }));
});
sj.reverse(); sj[0] = M(sj[0], false);
} else {
yj -= 0.004;
sj.push(M(wj(0, 0.002), true));
Bj.forEach(function (Cj) { var Dj = wj(Cj, 0), Ej = Cj <= 0 ? 0.003 : Cj / lj * yj; sj.push(Dj.map(function (Fj) { return [Fj[0], Ej, Fj[2]]; })); });
sj.push(xj, Aj);
}
L(rj.m, sj);
return [rj];
}
function Wa(gj, hj, ij, jj, kj) {
var lj = ja("coluna", "Toalheiro com pernas de metal", d), mj = kj.zW + gj.perna[0] * kj.sr, nj = gj.perna[1] * kj.sx, oj = gj.perna[2] * 0.001, pj = kj.y(100), qj = kj.y(gj.trav[0]), rj = gj.barra, sj = Math.max(6, jj.n - 5);
[-1, 1].forEach(function (tj) {
T(lj.m, [[gj.pe[0] * 0.001, 0], [gj.pe[0] * 0.001, 0.004], [oj + 0.003, gj.pe[1] * 0.001], [oj, gj.pe[1] * 0.001 + 0.002], [oj, pj + 0.004]], sj, { c: [tj * nj, 0, mj] });
T(lj.m, [[oj + 0.004, -0.011], [oj + 0.0055, -0.009], [oj + 0.0055, 0.009], [oj + 0.004, 0.011]], sj, { c: [tj * nj, qj, mj] });
var uj = ij.W / 2 - 0.006, vj = rj[2] * kj.sx, wj = kj.zW + rj[0] * kj.sr, xj = kj.zW + rj[1] * kj.sr, yj = kj.y(rj[3]), zj = kj.y(94);
W(lj.m, [[tj * uj, zj, wj], [tj * (uj + 0.012), zj, wj], [tj * vj, yj, wj], [tj * vj, yj, xj], [tj * (uj + 0.012), zj, xj], [tj * uj, zj, xj]], rj[4] * 0.001, Math.max(6, sj - 4), { rc: 0.012, arco: jj.arco });
});
W(lj.m, [[-nj, qj, mj], [nj, qj, mj]], gj.trav[1] * 0.001, sj, { rc: 0 });
return [lj];
}
function Xa(gj, hj, ij) {
var jj, kj = ij.nv === 0 ? 7 : 3, lj = ij.y(-420), mj = 0.082, nj = ij.nv === 0 ? 8 : 5;
for (jj = 0; jj < kj; jj++) {
var oj = (jj / (kj - 1) - 0.5) * Math.PI * 0.92, pj = Math.cos(oj), qj = Math.sin(oj), rj = [];
[[0.14, 0.006], [0.5, 0.016], [0.86, 0.021], [1, 0.012], [1.04, 0.003]].forEach(function (sj) { var tj = [], uj, vj, wj = mj * sj[0]; for (uj = 0; uj < nj; uj++) { vj = b * uj / nj; var xj = Math.cos(vj) * sj[1] * 0.72, yj = Math.sin(vj) * sj[1] * 0.5; tj.push([(qj * wj + pj * xj), lj + pj * wj - qj * xj, ij.z + yj]); } rj.push(tj); });
L(gj, rj);
}
[-1, 1].forEach(function (sj) { [[158, 9], [136, 5]].forEach(function (tj) { if (ij.nv < 2) W(gj, [[sj * tj[0] * ij.sx, ij.y(0), ij.z - 0.001], [sj * tj[0] * ij.sx, ij.y(tj[1] > 6 ? -372 : -400), ij.z - 0.001]], tj[1] * 0.001, Math.max(6, ij.n - 6), { rc: 0 }); }); });
if (ij.nv === 0) [-1, 1].forEach(function (sj) { T(gj, [[0.02, 0], [0.018, 0.007], [0.012, 0.004], [0.007, 0.009], [0, 0.01]], 12, { c: [sj * 138 * ij.sx, ij.y(-392), ij.z - 0.001], eixo: [0, 0, 1] }); });
}
function Ya(gj, hj, ij, jj, kj, lj) {
_(gj, [hj, ij, jj], [0, 0, 1], 0.028, 0.008, lj.n);
W(gj, [[hj, ij, jj], [hj, ij, jj + 0.035], [0, ij, kj], [0, ij - 0.035, kj + 0.004]], 0.011, Math.max(8, lj.n - 4), { rc: 0.022, arco: lj.arco });
T(gj, [[0.012, 0], [0.012, 0.022], [0.008, 0.026], [0, 0.027]], lj.n, { c: [hj, ij, jj + 0.025], eixo: [0, 1, 0] });
return gj;
}
function Za(gj, hj) {
var ij = gj.des > 0 && oa() ? oa().lav(gj.des) : null;
if (ij) return Sa(ij, gj, hj);
var jj = gj.W, kj = gj.P, lj = gj.Hb, mj = gj.Hc, nj = -kj / 2, oj = [], pj = ja("louca", "Lavatório", c);
var qj = Ma(pj.m, jj, kj, lj, mj, nj, hj);
if (gj.costas > 0.01) R(pj.m, { x0: -jj * 0.45, x1: jj * 0.45, y0: lj - mj, y1: lj - mj + gj.costas, z0: nj + 0.001, z1: nj + 0.03, r: 0.01, rad: jj * 0.4 }, hj);
oj.push(pj);
if (!(gj.semColuna > 0.5)) {
var rj = ja("coluna", gj.suspenso > 0.5 ? "Coluna suspensa" : "Coluna", c);
Na(rj.m, kj, nj, qj.y0 + 0.012, gj.Rc, gj.suspenso > 0.5, hj, gj.reta > 0.5);
oj.push(rj);
}
if (!(gj.metais > 0.5)) ea(oj, [[0, qj.yFundo + 0.0005, qj.zValv, 0.022], [0, lj - 0.0004, nj + kj * 0.13, 0.0175]], hj);
if (gj.metais > 0.5) {
var sj = gj.Aa > lj + 0.05;
var tj = ja("metais", sj ? "Torneira de parede, válvula e sifão" : "Misturador, válvula, sifão e engates", d, true), uj = nj + kj * 0.13;
if (sj) Ya(tj.m, gj.Af / 2, gj.Aa, nj, qj.zValv, hj);
else ca(tj.m, [0, lj, uj], 0.15, Math.max(0.09, qj.zValv - uj + 0.03), hj, true);
da(tj.m, [0, qj.yFundo + 0.004, qj.zValv], 0.021, qj.y0 - 0.02, hj);
fa(oj, [0, qj.yFundo + 0.004, qj.zValv], 0.021, hj);
ha(tj.m, [0, qj.y0 - 0.02, qj.zValv], [0, gj.Ea, nj], hj);
if (!sj) [-1, 1].forEach(function (vj) {
var wj = vj * gj.Af / 2;
ba(tj.m, [wj, gj.Aa, nj], hj);
aa(tj.m, [[wj, gj.Aa + 0.012, nj + 0.022], [wj, gj.Aa + 0.06, nj + 0.03], [vj * 0.012, lj - mj * 0.6, uj], [vj * 0.012, lj - 0.02, uj]], hj);
});
oj.push(tj);
}
return oj;
}
var _a = { 10129: { rec: [320, 320], pag: 45 }, 76107: { rec: [460, 330], pag: 45 }, 76117: { rec: [445, 295], pag: 46 }, 10119: { rec: [350, 260], pag: 46 } };
var $a = {};
function ab(gj) {
var hj = a.BimAcabVis, ij = a.MarmorariaDados, jj = null;
if (!hj || !hj.registrar || $a[gj]) return;
$a[gj] = 1;
if (hj.porNome && hj.porNome(gj)) return;
((ij && ij.pedras) || []).forEach(function (kj) { if (!jj && kj.nome === gj) jj = kj.render; });
hj.registrar([{ id: "marm-" + String(gj).toLowerCase().replace(/[^a-z0-9]+/g, "-"), rotulo: gj, grupo: "pedra", cor: (jj && jj.cor) || "#cccccc", slug: (jj && jj.slug) || "", rug: (jj && jj.rug) || 0.2, met: 0 }]);
}
function bb(gj) {
var hj = [];
gj.forEach(function (ij) { var jj = hj[hj.length - 1]; if (!jj || Math.abs(jj[0] - ij[0]) + Math.abs(jj[1] - ij[2]) > 0.0007) hj.push([ij[0], ij[2]]); });
if (hj.length > 1 && Math.abs(hj[0][0] - hj[hj.length - 1][0]) + Math.abs(hj[0][1] - hj[hj.length - 1][1]) <= 0.0007) hj.pop();
return Kh().chapa.virado(hj);
}
function cb(gj) {
var hj = gj.length;
function ij(jj, kj) { var lj = kj[0] - jj[0], mj = kj[1] - jj[1], nj = Math.sqrt(lj * lj + mj * mj) || 1; return [lj / nj, mj / nj]; }
return gj.map(function (jj, kj) { var lj = ij(gj[(kj + hj - 1) % hj], jj), mj = ij(jj, gj[(kj + 1) % hj]), nj = lj[1] + mj[1], oj = -lj[0] - mj[0], pj = Math.sqrt(nj * nj + oj * oj) || 1; return [nj / pj, oj / pj]; });
}
function db(gj, hj, ij, jj, kj) {
var lj = Kh().chapa, mj = kj > 0 ? [[0, kj], [-kj * 0.29, kj * 0.29], [-kj, 0], [-jj, 0]] : [[0, 0], [-jj, 0]], nj = [], oj, pj, qj, rj;
for (qj = 0; qj < hj.length; qj++) {
nj.push([]);
for (rj = 0; rj < mj.length; rj++) {
var sj = gj.v.length / 3, tj = hj[qj], uj = ij[qj];
for (oj = 0; oj < tj.length; oj++) { var vj = uj ? uj[oj] : null; gj.v.push(tj[oj][0] + (vj ? vj[0] * mj[rj][1] : 0), mj[rj][0], tj[oj][1] + (vj ? vj[1] * mj[rj][1] : 0)); }
nj[qj].push(sj);
}
}
[0, mj.length - 1].forEach(function (Aj) {
var Bj = [], Cj = [], Dj = [];
for (qj = 0; qj < hj.length; qj++) { var Ej = []; for (oj = 0; oj < hj[qj].length; oj++) { var Fj = (nj[qj][Aj] + oj) * 3; Ej.push(Bj.length); Bj.push([gj.v[Fj], gj.v[Fj + 2]]); Cj.push(nj[qj][Aj] + oj); } Dj.push(Ej); }
lj.triangular(Bj, Dj[0], Dj.slice(1)).forEach(function (Gj) { if (Aj) gj.f.push(Cj[Gj[0]], Cj[Gj[1]], Cj[Gj[2]]); else gj.f.push(Cj[Gj[0]], Cj[Gj[2]], Cj[Gj[1]]); });
});
for (qj = 0; qj < hj.length; qj++) for (rj = 0; rj + 1 < mj.length; rj++) for (oj = 0; oj < hj[qj].length; oj++) {
pj = (oj + 1) % hj[qj].length;
var wj = nj[qj][rj] + oj, xj = nj[qj][rj] + pj, yj = nj[qj][rj + 1] + oj, zj = nj[qj][rj + 1] + pj;
if (!qj) gj.f.push(wj, xj, zj, wj, zj, yj); else gj.f.push(wj, zj, xj, wj, yj, zj);
}
}
function eb(gj, hj, ij, jj, kj, lj, mj) {
if (ij - hj < 0.002 || kj - jj < 0.002 || mj - lj < 0.002) return;
var nj = gj.v.length / 3;
gj.v.push(hj, jj, lj, ij, jj, lj, ij, jj, mj, hj, jj, mj, hj, kj, lj, ij, kj, lj, ij, kj, mj, hj, kj, mj);
[0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6, 0, 4, 5, 0, 5, 1, 1, 5, 6, 1, 6, 2, 2, 6, 7, 2, 7, 3, 3, 7, 4, 3, 4, 0].forEach(function (oj) { gj.f.push(nj + oj); });
}
function fb(gj, hj, ij, jj) { var kj = [], lj; for (lj = 0; lj < jj; lj++) { var mj = b * lj / jj; kj.push([gj + Math.cos(mj) * ij, hj + Math.sin(mj) * ij]); } return kj; }
function gb(gj, hj, ij, jj) {
var kj = t(u(hj.pdE, 0.02), 0.01, 0.06), lj = Math.max(0, u(hj.pdF, 0)), mj = Math.max(0, u(hj.pdS, 0)), nj = jj.N > 20, oj = hj.pdB > 0.5 && nj ? Math.min(0.004, kj * 0.4) : 0;
var pj = String(hj.pedraOutra || "").replace(/^\s+|\s+$/g, "") || String(hj.pedra || "Branco Dallas"), qj = -Math.max(u(hj.Dp, 0), hj.P / 2 + 0.02), rj = qj + t(u(hj.pdP, 0.55), 0.25, 1.2), sj = 0, tj = 0, uj, vj = ij.torneira;
if (ij.corte) ij.corte.forEach(function (Ij) { sj = Math.max(sj, Math.abs(Ij[0])); tj = Math.max(tj, Ij[1]); });
if (ij.modo === "b") rj = Math.max(rj, tj + 0.05);
else if (ij.modo === "m") { rj = Math.max(ij.semi.zn + 0.03, Math.min(rj, ij.semi.zf)); sj = ij.semi.xm; }
else { rj = Math.max(rj, hj.P / 2 + 0.02); sj = Math.max(sj, u(hj.W, hj.L) / 2 - 0.01); }
var wj = t(u(hj.pdC, 1.2), 0.3, 6), xj = u(hj.pdX, 0) > 0 ? hj.pdX : wj / 2, yj = -xj, zj = yj + wj;
yj = Math.min(yj, -(sj + 0.03)); zj = Math.max(zj, sj + 0.03);
var Aj = [[yj, qj], [zj, qj], [zj, rj]], Bj = [false, false, true];
if (ij.modo === "m") { Aj.push([ij.semi.xm, rj], [ij.semi.xm, ij.semi.zn], [-ij.semi.xm, ij.semi.zn], [-ij.semi.xm, rj]); Bj.push(true, false, false, true); }
Aj.push([yj, rj]); Bj.push(true);
var Cj = [Aj], Dj = [Bj.map(function (Ij) { return Ij ? [0, -1] : null; })], Ej = Math.max(12, jj.n);
if (ij.modo === "s" || ij.modo === "b") { Cj.push(ij.corte); Dj.push(ij.modo === "b" ? cb(ij.corte) : null); }
else if (ij.modo === "a") { Cj.push(fb(ij.valvula[0], ij.valvula[1], 0.0225, Ej)); Dj.push(null); }
if (vj != null) {
vj = Math.max(vj, qj + (lj > 0 ? kj : 0) + 0.022);
var Fj = 1e9; if (ij.corte) ij.corte.forEach(function (Ij) { if (Math.abs(Ij[0]) < 0.03) Fj = Math.min(Fj, Ij[1]); });
if (ij.modo === "m") Fj = ij.semi.zn;
if (vj + 0.0175 < Fj - 0.004 && !(ij.modo === "a" && Math.abs(vj - ij.valvula[1]) < 0.045)) { Cj.push(fb(0, vj, 0.0175, Ej)); Dj.push(null); }
}
var Gj = ja("pedra", "Bancada de pedra", pj, true);
db(Gj.m, Cj, Dj, kj, oj);
if (mj > kj + 0.005) {
if (ij.modo === "m") { eb(Gj.m, yj, -ij.semi.xm, -mj, -kj, rj - kj, rj); eb(Gj.m, ij.semi.xm, zj, -mj, -kj, rj - kj, rj); }
else eb(Gj.m, yj, zj, -mj, -kj, rj - kj, rj);
}
if (lj > 0.005) eb(Gj.m, yj, zj, 0, lj, qj, qj + kj);
for (uj = 0; uj < Gj.m.v.length; uj++) Gj.m.v[uj] = Math.round(Gj.m.v[uj] * 1e6) / 1e6;
ab(pj);
var Hj = ij.modo === "b" ? ij.topo + kj : 0;
if (Hj) gj.forEach(function (Ij) { var Jj = Ij.m.v, Kj; for (Kj = 1; Kj < Jj.length; Kj += 3) Jj[Kj] -= Hj; });
li(Gj, 15); Gj.semSombra = true; Gj.foto = false;
gj.push(Gj);
return { desce: Hj, zt: vj };
}
function hb(gj, hj) {
var ij = gj.des > 0 && oa() ? oa().cuba(gj.des) : null;
if (ij) return jb(ij, gj, hj);
var jj = gj.W, kj = gj.P, lj = gj.Hc, mj = Math.max(gj.Ea, 0.1), nj = [], oj = ja("louca", "Cuba", c), pj = Math.round(gj.modelo || 0), qj = hj.N;
var rj = gj.ret > 0.5 ? (pj === 1 ? 4.5 : 9) : 2.15, sj = -kj / 2, tj, uj, vj = 0, wj;
function xj(Nj, Oj, Pj, Qj, Rj) { return ka(Nj, Oj, Pj, Qj, { zW: sj, pF: Rj || rj, pB: Rj || rj }, qj); }
if (pj === 1) {
uj = 0.008;
var yj = xj(uj, jj / 2 - 0.03, kj - 0.03, 0.03);
L(oj.m, [M(xj(0, jj / 2, kj, 0), true), xj(0.005, jj / 2 - 0.002, kj - 0.002, 0.002), xj(uj, jj / 2 - 0.008, kj - 0.008, 0.008), yj,
la(ma(yj, 0.98), yj, 0, -0.012), la(ma(yj, 0.93), yj, 0, -lj * 0.45), la(ma(yj, 0.7), yj, 0, -lj * 0.85), la(ma(yj, 0.3), yj, 0, -lj + 0.008)]);
wj = -lj + 0.012; tj = -lj;
} else {
var zj = pj === 2 ? -lj * 0.55 : 0;
uj = lj + zj; tj = zj;
var Aj = gj.ret > 0.5, Bj = xj(uj, Aj ? jj / 2 - 0.022 : jj * 0.41, kj - (Aj ? 0.022 : 0.032), 0.11, Aj ? 8 : 2.1);
var Cj = xj(uj, jj / 2 - 0.008, kj - 0.008, 0.008);
Cj = xj(uj, jj / 2 - 0.014, kj - 0.014, 0.014);
if (Aj) L(oj.m, [M(xj(tj, jj * 0.465, kj * 0.965, kj * 0.035), true), xj(tj + 0.006, jj * 0.478, kj * 0.977, kj * 0.023), xj(uj - 0.006, jj / 2, kj, 0), xj(uj - 0.002, jj / 2 - 0.0015, kj - 0.0015, 0.0015), Cj,
la(Bj, Cj, -0.08, 0), la(ma(Bj, 0.985), Bj, 0, -0.008), la(ma(Bj, 0.95), Bj, 0, -(lj - 0.02) * 0.6), la(ma(Bj, 0.8), Bj, 0, -(lj - 0.02) * 0.95), la(ma(Bj, 0.22), Bj, 0, -(lj - 0.018))]);
else L(oj.m, [M(xj(tj, jj * 0.405, kj * 0.91, kj * 0.09), true), xj(tj + 0.004, jj * 0.432, kj * 0.93, kj * 0.07), xj(tj + 0.018, jj * 0.466, kj * 0.965, kj * 0.035), xj(tj + lj * 0.42, jj * 0.497, kj * 0.997, kj * 0.003),
xj(uj - 0.03, jj / 2, kj, 0), xj(uj - 0.012, jj / 2 - 0.0015, kj - 0.0015, 0.0015), xj(uj - 0.004, jj / 2 - 0.006, kj - 0.006, 0.006), Cj,
la(Bj, Cj, -0.08, 0), la(ma(Bj, 0.98), Bj, 0, -0.01), la(ma(Bj, 0.9), Bj, 0, -(lj - 0.02) * 0.5), la(ma(Bj, 0.55), Bj, 0, -(lj - 0.02) * 0.92), la(ma(Bj, 0.22), Bj, 0, -(lj - 0.018))]);
vj = G(Bj)[2]; wj = tj + 0.018;
if (!(gj.metais > 0.5)) ea(nj, [[0, wj + 0.0005, vj, 0.022]].concat(zj ? [] : [[0, uj - 0.0004, sj + Math.min(0.08, kj * 0.2), 0.0175]]), hj);
if (!zj) ga(nj, oj, la(ma(Bj, 0.98), Bj, 0, -0.01), la(ma(Bj, 0.9), Bj, 0, -(lj - 0.02) * 0.5), 0.45, hj);
}
nj.push(oj);
var Dj = null, Ej = null;
if (gj.pd > 0.5 && Kh()) {
var Fj = _a[parseInt(gj.cod, 10)], Gj = Fj ? "b" : (pj === 1 ? "s" : (pj === 2 ? "m" : "a")), Hj = null;
if (Gj === "s") Hj = bb(xj(0, jj / 2 - 0.026, kj - 0.026, 0.026));
else if (Gj === "b") {
var Ij = Fj.rec[0] / 2000, Jj = Fj.rec[1] / 1000;
Hj = bb(ka(0, Ij, kj / 2 + Jj / 2, kj / 2 - Jj / 2, { zW: sj, pF: gj.ret > 0.5 ? 9 : 2.15, pB: gj.ret > 0.5 ? 9 : 2.15 }, qj));
}
Dj = gb(nj, gj, { modo: Gj, corte: Hj, semi: Gj === "m" ? { xm: jj * 0.45, zn: -kj / 2 + 0.02, zf: kj * 0.2 } : null, valvula: [0, vj], topo: uj,
torneira: pj === 1 && !(gj.parede > 0.5) ? (u(gj.Dp, 0) > kj / 2 ? Math.max(sj - 0.05, -u(gj.Dp, 0) + 0.03) : sj - 0.05) : null }, hj);
Ej = Dj.zt; wj -= Dj.desce; tj -= Dj.desce;
}
if (gj.metais > 0.5) {
var Kj = pj === 1 ? (u(gj.Dp, 0) > kj / 2 ? Math.max(sj - 0.05, -u(gj.Dp, 0) + 0.03) : sj - 0.05) : sj + Math.min(0.08, kj * 0.2), Lj = pj === 1 ? 0 : uj, Mj = pj === 1 ? 0.18 : Math.max(0.16, lj * 1.2);
if (Ej != null) Kj = Ej;
kb(nj, gj, { zB: sj, zT: Kj, yT: Lj, alt: Mj, zv: vj, yF: wj, yb: tj }, hj);
}
return nj;
}
function ib(gj, hj, ij, jj) {
var kj, lj = gj.v, mj = 0; for (kj = ij; kj + 2 < gj.f.length; kj += 3) { var nj = gj.f[kj] * 3, oj = gj.f[kj + 1] * 3, pj = gj.f[kj + 2] * 3; mj += (lj[oj + 2] - lj[nj + 2]) * (lj[pj] - lj[nj]) - (lj[oj] - lj[nj]) * (lj[pj + 2] - lj[nj + 2]); }
if (mj * jj < 0) for (kj = hj; kj + 2 < gj.f.length; kj += 3) { var qj = gj.f[kj + 1]; gj.f[kj + 1] = gj.f[kj + 2]; gj.f[kj + 2] = qj; }
}
function jb(gj, hj, ij) {
var jj = !!gj.gira, kj = jj ? hj.P : hj.W, lj = jj ? hj.W : hj.P, mj = ij.N > 20 ? 0 : (ij.N > 12 ? 1 : 2), nj = Ca(gj, mj), oj = [56, 36, 14][mj], pj = oj / 2, qj = [], rj = ja("louca", "Cuba", c);
var sj = qa(nj.w, 1), tj = kj / 2 / qa(nj.r, 1), uj = kj / 2 / sj, vj = lj / qa(nj.r, 0), wj = lj / qa(nj.f, 1), xj = hj.Hc / nj.C, yj = -lj / 2, zj = 5, Aj = Math.min(qa(nj.f, 0), qa(nj.w, 0)), Bj = pa(nj.w, Aj), Cj = ra(nj.r, pj), Dj = sa(nj.k, pj), Ej, Fj;
function Gj(Mk) { return (nj.tp - Mk) * xj; }
function Hj(Mk) { return yj + Mk * vj; }
function Ij(Mk, Nk, Ok) { return ua(ra(Mk, pj), Gj(Nk), qa(Mk, 1) * tj - Ok, Hj(ya(Mk, 0)) + Ok, Hj(qa(Mk, 0)) - Ok); }
function Jj(Mk, Nk) { var Ok = nj.pr ? 1 : t((pa(nj.w, Mk) - Bj) / (sj - Bj), 0, 1); return ua(nj.pr ? Cj : ta(Dj, Cj, Ok * Ok * (3 - 2 * Ok)), Gj(Mk), pa(nj.w, Mk) * uj - Nk, yj + pa(nj.t, Mk) * vj + Nk, yj + pa(nj.f, Mk) * wj - Nk); }
var Kj = [], Lj, Mj = [];
if (nj.sc) {
for (Ej = nj.sc.length - 1; Ej >= 0; Ej--) { Mj.push(M(Ij(nj.sc[Ej][1], nj.sc[Ej][0], 0), true)); Kj.push([nj.sc[Ej][0], Ij(nj.sc[Ej][1], nj.sc[Ej][0], 0)]); }
Lj = [nj.sc[0][0] - 0.4, zj];
} else Lj = va([nj.f, nj.t, nj.w], zj, Aj, [9, 20, 46][mj], nj.q || []).reverse();
Lj.forEach(function (Mk, Nk) { var Ok = Jj(Mk, 0); Kj.push([Mk, Ok]); Mj.push(M(Ok, Nk === 0 || (nj.q || []).indexOf(Mk) >= 0)); });
function Nj(Mk, Nk) { return Jj(zj, Nk).map(function (Ok) { return [Ok[0], Gj(Mk), Ok[2]]; }); }
Mj.push(Nj(2.5, 0.0007), Nj(0.7, 0.0025), Nj(0, zj * 0.001));
var Oj = 0, Pj, Qj, Rj = [], Sj = Aj - (nj.bc ? 9 : 14), Tj = Hj(nj.u), Uj = 0;
if (nj.dk) { Oj = nj.dp; Mj.push(M(Ij(nj.dk, 0, 0), true), Ij(nj.dk, Oj, 0.0035)); }
var Vj = (function () { var Mk = 1e9, Nk = Ij(nj.i, Oj, 0), Ok = Mj[Mj.length - 1].p || Mj[Mj.length - 1]; Ok.forEach(function (Pk, Qk) { if (Math.abs(Pk[2]) > 1e-6 && Qk === oj / 2) Mk = Nk[Qk][2] - Pk[2]; }); return Math.max(0.0015, Math.min(u(nj.ri, 5) * 0.001, Mk * 0.75)); })();
Pj = Ij(nj.i, Oj + Vj * 1000, 0);
if (mj < 2) Mj.push(Ij(nj.i, Oj, -Vj), Ij(nj.i, Oj + Vj * 134, -Vj * 0.5), Ij(nj.i, Oj + Vj * 500, -Vj * 0.134)); else Mj.push(Ij(nj.i, Oj, 0));
Mj.push(Pj);
function Wj(Mk) { for (var Nk = Kj.length - 1; Nk > 1 && Kj[Nk - 1][0] < Mk; Nk--); var Ok = Kj[Nk], Pk = Kj[Nk - 1]; return Pk[0] - Ok[0] < 0.01 ? Pk[1] : la(Ok[1], Pk[1], t((Mk - Ok[0]) / (Pk[0] - Ok[0]), 0, 1), 0); }
if (nj.rp || nj.cv) {
var Xj;
if (nj.rp) {
var Yj = ya(nj.rp, 0), Zj = nj.rp.filter(function (Mk) { return Mk[1] > 0 || Mk[0] > Yj; }).map(function (Mk) { return [Mk[0], Mk[2]]; });
Xj = Ij(nj.rp, 0, 0).map(function (Mk) { return [Mk[0], Gj(pa(Zj, (Mk[2] - yj) / vj)), Mk[2]]; });
if (mj < 2) Mj.push(la(Pj, Xj, 0.5, 0));
} else {
nj.cv.forEach(function (Mk, Nk) { if (mj === 2 && Nk % 3) return; Xj = Pj.map(function (Ok) { return [Ok[0] * Mk[0], Gj(Oj + (Sj - Oj) * Mk[1]), Ok[2] + (Ok[2] < 0 ? 1 : -1) * 0.004 * Mk[1]]; }); if (Nk < nj.cv.length - 1) Mj.push(Xj); });
}
var _j = 0; Xj.forEach(function (Mk) { _j = Math.max(_j, Math.abs(Mk[0])); }); Xj.forEach(function (Mk) { Mk[1] -= 0.0005 * (1 - Math.abs(Mk[0]) / _j); });
L(rj.m, Mj.concat([Xj]), { fim: false });
ib(rj.m, 0, rj.m.f.length - 3 * oj, -1);
var $j = rj.m.v.length / 3, ak = rj.m.f.length; Xj.forEach(function (Mk) { rj.m.v.push(Mk[0], Mk[1], Mk[2]); });
for (Ej = 0; Ej < pj; Ej++) { var bk = $j + Ej, ck = $j + Ej + 1, dk = $j + (oj - Ej) % oj, ek = $j + oj - Ej - 1; rj.m.f.push(bk, ek, ck, bk, dk, ek); }
ib(rj.m, ak, ak, 1);
}
if (nj.rp) {
var fk = ja("furos-louca", "Fresta da válvula oculta", Ih), gk = nj.rp[1], hk = gk[1] * tj * 0.985, ik = Hj(gk[0]), jk = Gj(gk[2]), kk = B([0, ik - Hj(ya(nj.i, 0)), Gj(0) - jk]);
function pf0(Mk, Nk, Ok) { return [Nk, jk + (Gj(0) - jk) * Mk + kk[1] * Ok, ik + (Hj(ya(nj.i, 0)) - ik) * Mk + kk[2] * Ok]; }
[0.0012, 0.0004].forEach(function (Mk) { fk.m.v = fk.m.v.concat(pf0(0.004, -hk, Mk), pf0(0.004, hk, Mk), pf0(0.1, hk, Mk), pf0(0.1, -hk, Mk)); });
fk.m.f = [0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6]; for (Ej = 0; Ej < 4; Ej++) { Fj = (Ej + 1) % 4; fk.m.f.push(Ej, Ej + 4, Fj, Fj, Ej + 4, Fj + 4); }
qj.push(fk); Sj = gk[2]; Tj = ik + 0.012;
} else if (!nj.cv) {
Qj = []; for (Ej = 0; Ej < oj; Ej++) { var lk = b * Ej / oj; Qj.push([Math.sin(lk) * 0.033, 0, Tj + Math.cos(lk) * 0.033]); }
var mk = nj.j ? Ij(nj.j, 0, 0) : null, nk = nj.pi || [[0.012, 0.03], [0.05, 0.16], [0.13, 0.4], [0.28, 0.66], [0.52, 0.87], [0.8, 0.965]], ok = [];
if (mk) { nk.forEach(function (Mk) { ok.push([Pj, mk, Mk[0], Mk[1] * nj.jv]); }); ok.push([Pj, mk, 0.985, nj.jv * 0.993], [mk, Qj, 0.05, nj.jv + 0.012], [mk, Qj, 0.55, 0.985]); }
else nk.forEach(function (Mk) { ok.push([Pj, Qj, Mk[0], Mk[1]]); });
if (mj === 2) ok = ok.filter(function (Mk, Nk) { return mk ? Nk === 0 || Nk === ok.length - 2 : Nk % 3 === 1; });
ok.forEach(function (Mk) {
var Nk = Oj + Vj * 1000, Ok = Nk + (Sj - Nk) * Mk[3], Pk = Wj(Ok), Qk = mk ? Mk[2] : Math.max(Uj, Mk[2]), Rk;
for (;;) { Rk = la(Mk[0], Mk[1], Qk, 0); if (Qk >= 1 || Rk.every(function (Sk) { return Oa([Sk[0], Sk[2]], Pk, 0.007); })) break; Qk = Math.min(1, Qk + 0.03); }
Uj = Qk; Rj.push(Rk.map(function (Sk) { return [Sk[0], Gj(Ok), Sk[2]]; }));
});
L(rj.m, Mj.concat(Rj, [Qj.map(function (Mk) { return [Mk[0], Gj(Sj), Mk[2]]; })]));
}
qj.push(rj);
if (nj.C - Aj > 5) T(rj.m, [[(nj.bc || [32])[0] * 0.001, -0.006], [(nj.bc || [32])[0] * 0.001, 0], [(nj.bc || [0, 30])[1] * 0.001, (nj.C - Aj) * xj]], ij.n, { c: [0, Gj(Aj), Tj], eixo: [0, -1, 0] });
if (nj.ld && Rj.length > 1) Ta(qj, rj, Rj[u(nj.la, 1)], Rj[u(nj.la, 1) + 1] || Rj[1], nj.ld === 2, ij);
if (jj) qj.forEach(function (Mk) { var Nk = Mk.m.v, Ok; for (Fj = 0; Fj < Nk.length; Fj += 3) { Ok = Nk[Fj]; Nk[Fj] = Nk[Fj + 2]; Nk[Fj + 2] = -Ok; } });
var pk = jj ? Tj : 0, qk = jj ? 0 : Tj, rk = Gj(Sj), sk = Gj(nj.dk ? Oj : 0), tk = nj.tn ? Hj(nj.tn[0]) : 0, uk = null, vk = Gj(nj.C);
var wk = -hj.P / 2, xk = !nj.tn && !(hj.parede > 0.5) ? (u(hj.Dp, 0) > hj.P / 2 ? Math.max(wk - 0.05, -u(hj.Dp, 0) + 0.03) : wk - 0.05) : null;
if (hj.pd > 0.5 && Kh()) {
var yk = _a[gj.cod], zk = yk ? "b" : (nj.sc ? "m" : (nj.tp < nj.C ? "s" : "a")), Ak = null, Bk = null;
if (zk === "s") Ak = bb(Jj(nj.tp + 0.004 / xj, -0.004));
else if (zk === "b") {
var Ck = bb(Ij(nj.i, 0, 0)), Dk = 1e9, Ek = -1e9, Fk = 1e9, Gk = -1e9;
Ck.forEach(function (Mk) { Dk = Math.min(Dk, Mk[0]); Ek = Math.max(Ek, Mk[0]); Fk = Math.min(Fk, Mk[1]); Gk = Math.max(Gk, Mk[1]); });
var Hk = yk.rec[0] * tj / (Ek - Dk), Ik = yk.rec[1] * vj / (Gk - Fk);
Ak = Ck.map(function (Mk) { return [(Mk[0] - (Dk + Ek) / 2) * Hk + (Dk + Ek) / 2, (Mk[1] - (Fk + Gk) / 2) * Ik + (Fk + Gk) / 2]; });
} else if (zk === "m") Bk = { xm: nj.sc[0][1][1][1] * tj + 0.004, zn: Hj(nj.sc[0][1][0][0]) - 0.004, zf: Hj(nj.sc[0][1][2][0]) };
if (jj && Ak) Ak = Kh().chapa.virado(Ak.map(function (Mk) { return [Mk[1], -Mk[0]]; }));
uk = gb(qj, hj, { modo: zk, corte: Ak, semi: Bk, valvula: [pk, qk], topo: Gj(0), torneira: xk }, ij);
rk -= uk.desce; vk -= uk.desce;
}
if (!(hj.metais > 0.5)) { if (!nj.rp) ea(qj, [[pk, rk + 0.0005, qk, 0.0215]].concat(nj.tn && !nj.fo ? [[0, sk + 0.0006, tk, 0.0175]] : []), ij, Ih); }
else {
var Jk = -hj.P / 2, Kk = !nj.tn, Lk = Kk ? (u(hj.Dp, 0) > hj.P / 2 ? Math.max(Jk - 0.05, -u(hj.Dp, 0) + 0.03) : Jk - 0.05) : tk;
if (Kk && uk && uk.zt != null) Lk = uk.zt;
kb(qj, hj, { zB: Jk, zT: Lk, yT: Kk ? 0 : sk, alt: Kk ? Math.max(0.18, Gj(0) - (uk ? uk.desce : 0) + 0.13) : 0.16, zv: qk, xv: pk, yF: rk, yb: vk, oculta: !!nj.rp }, ij);
}
if (Kh()) qj.forEach(function (Mk) { if (Mk.id === "louca") li(Mk, 40); else Mk.semSombra = true; });
return qj;
}
function kb(gj, hj, ij, jj) {
var kj = ja("metais", "Torneira, válvula e sifão", d, true), lj = ij.zB, mj = ij.zT, nj = ij.yT, oj = ij.alt, pj = ij.zv, qj = ij.xv || 0, rj = ij.yF, sj = ij.yb, tj = hj.P, uj = Math.max(hj.Ea, 0.1);
var vj = { N: Math.min(jj.N, 16), n: Math.min(jj.n, 8), arco: Math.min(jj.arco, 2), k: jj.k, kv: jj.kv }, wj = { N: jj.N, n: Math.min(jj.n, 12), arco: Math.min(jj.arco, 3), k: jj.k, kv: jj.kv, R: jj.R };
if (hj.parede > 0.5) {
var xj = u(hj.Af, 0.2) / 2, yj = u(hj.Aw, 0.22), zj = Math.min(lj - 0.02, -u(hj.Dp, 0.275));
Ya(kj.m, xj, yj, zj, pj, wj);
if (hj.quente > 0.5) { _(kj.m, [-xj, yj, zj], [0, 0, 1], 0.028, 0.008, wj.n); W(kj.m, [[-xj, yj, zj], [-xj, yj, zj + 0.035], [0, yj, pj]], 0.011, Math.max(8, wj.n - 4), { rc: 0.022, arco: wj.arco }); }
}
else ca(kj.m, [0, nj, mj], oj, Math.max(0.1, pj - mj + 0.02), wj, true);
if (ij.oculta) T(kj.m, [[0.021, -0.002], [0.021, 0.006], [0.016, 0.008], [0.016, 0.03]], vj.n, { c: [qj, sj, pj], eixo: [0, -1, 0] });
else {
da(kj.m, [qj, rj + 0.003, pj], 0.021, sj - 0.03, vj);
fa(gj, [qj, rj + 0.003, pj], 0.021, jj);
}
var Aj = -uj, Bj = pj + 0.05, Cj = u(hj.Dp, 0) > tj / 2, Dj = Cj ? -u(hj.Dp, 0) : 0;
if (sj - 0.03 > Aj + 0.07) {
var Ej = { N: jj.N, n: Math.min(jj.n, 10), arco: Math.min(jj.arco, 2), k: jj.k, kv: jj.kv };
W(kj.m, [[qj, sj - 0.03, pj], [qj, Aj + 0.075, pj], [qj, Aj + 0.06, Bj]], 0.0155, Ej.n, { rc: 0.02, arco: Ej.arco });
ha(kj.m, [qj, Aj + 0.06, Bj], [0, Aj, Dj], Ej, !Cj);
} else W(kj.m, [[qj, sj - 0.03, pj], [qj, Aj, pj], [0, Aj, Dj]], 0.0155, jj.n, { rc: 0.02, arco: jj.arco });
gj.push(kj);
}
function lb(gj, hj) {
if (hj <= gj[0][0]) return gj[0][1];
for (var ij = 1; ij < gj.length; ij++) if (hj <= gj[ij][0]) return gj[ij - 1][1] + (gj[ij][1] - gj[ij - 1][1]) * (hj - gj[ij - 1][0]) / (gj[ij][0] - gj[ij - 1][0]);
return gj[gj.length - 1][1];
}
function mb(gj, hj, ij) {
var jj = hj.W, kj = hj.P, lj = hj.H, mj = jj * 1000 / gj.B, nj = kj * 1000 / gj.A,
oj = gj.C / 1000, pj = gj.aba / 1000, qj = -kj / 2, rj = ij.N, sj = [], tj = ja("louca", "Tanque", c);
var uj = lj - oj, vj = jj / 2, wj = gj.in, xj = ij.N > 20;
function yj(tk, uk, vk, wk, xk, yk, zk) { return ka(tk, uk, vk, wk, { zW: qj, pF: xk, pB: yk, afB: zk || 0 }, rj); }
var zj = {}, Aj = [];
function Bj(tk) { return gj.recuo ? lb(gj.recuo, tk) * nj / 1000 + 0.004 : 0.004; }
if (gj.recuo) gj.recuo.forEach(function (tk) { if (tk[0] >= gj.aba && tk[0] <= gj.C) zj[tk[0]] = 1; });
gj.fr.concat(gj.lado).forEach(function (tk) { if (tk[0] >= gj.aba && tk[0] <= gj.C) zj[tk[0]] = 1; });
zj[gj.aba] = 1; zj[gj.C] = 1; zj[gj.C - 12] = 1;
Object.keys(zj).map(Number).sort(function (tk, uk) { return uk - tk; }).forEach(function (tk) {
var uk = tk === gj.C ? (gj.pe || 10) : 0;
Aj.push(yj(lj - tk / 1000, lb(gj.lado, tk) * mj / 1000 - uk / 1000, lb(gj.fr, tk) * nj / 1000 - uk / 1000, Bj(tk), tk === gj.aba ? 4.5 : (gj.quina || 4.5), 9));
});
Aj[0] = M(Aj[0], true);
var Cj = lb(gj.fr, 0) * nj / 1000;
Aj.push(M(yj(lj - pj + 0.003, vj - 0.004, Cj - 0.004, 0.001, 5, 12), true), yj(lj - pj + 0.008, vj, Cj, 0, 5, 40), yj(lj - 0.008, vj, Cj + 0.001, 0, 5, 40), yj(lj - 0.002, vj - 0.003, Cj - 0.003, 0.002, 5, 40), M(yj(lj, vj - 0.009, Cj - 0.009, 0.006, 5, 12), true));
var Dj = wj.hf * mj / 1000, Ej = wj.hb * mj / 1000, Fj = 1 - Ej / Dj, Gj = wj.db * nj / 1000, Hj = wj.df * nj / 1000, Ij = wj.rb ? 2.6 : 5, Jj = gj.C - 45;
function Kj(tk) { return Math.min(wj.df, lb(gj.fr, tk) - 20); }
var Lj = {}; [0, 8, 25, 50, 90, 150, 210, 260].concat(gj.fr.map(function (tk) { return tk[0]; })).forEach(function (tk) { if (tk < Jj - 25) Lj[tk] = 1; });
var Mj = Object.keys(Lj).map(Number).sort(function (tk, uk) { return tk - uk; }).concat([Jj - 14, Jj]);
var Nj = Mj.map(function (tk) { return [tk, tk ? Kj(tk) - (tk >= Jj ? 25 : 0) : wj.df + 4]; });
Nj.forEach(function (tk, uk) {
var vk = tk[0], wk = uk === Nj.length - 1, xk = Math.min(wj.hf, lb(gj.lado, vk) - 20) * mj / 1000 - (wk ? 0.014 : 0);
var yk = gj.recuo ? Math.max(Gj, Bj(vk) + 0.016) : Gj;
Aj.push(yj(lj - vk / 1000, xk + (uk ? 0 : 0.005), tk[1] * nj / 1000, yk + (wk ? 0.012 : (uk ? 0 : -0.005)), 5, Ij, Fj));
});
L(tj.m, Aj);
sj.push(tj);
var Oj = ja("esfregador", "Esfregador", c), Pj = xj ? gj.es[2] : Math.ceil(gj.es[2] / 2), Qj, Rj;
function Sj(tk) {
var uk = 1; while (uk < Nj.length - 2 && Nj[uk][1] > tk) uk++;
var vk = Nj[uk - 1], wk = Nj[uk];
return vk[0] + (wk[0] - vk[0]) * Math.max(0, Math.min(1, (vk[1] - tk) / (vk[1] - wk[1] || 1)));
}
var Tj = gj.es[0], Uj = Math.min(gj.es[1], Nj[0][1] - 14), Vj = 7, Wj = xj ? [-1, -0.88, -0.6, 0, 0.6, 0.88, 1] : [-1, -0.6, 0, 0.6, 1], Xj = 0.0058;
for (Qj = 0; Qj < Pj; Qj++) {
var Yj = Tj + (Uj - Tj) * Qj / Math.max(1, Pj - 1), Zj = [];
for (Rj = 0; Rj < Wj.length; Rj++) {
var _j = Wj[Rj], $j = Yj + Vj * (1 - _j * _j), ak = Sj($j), bk = Math.min(wj.hf, lb(gj.lado, ak) - 20) * mj / 1000, ck = Math.pow(1 - Math.pow(Math.abs(_j) * 0.93, 5), 0.2);
var dk = gj.recuo ? Math.max(Gj, Bj(ak) + 0.016) : Gj, ek = $j * nj / 1000, fk = (ek + dk) / 2;
Zj.push([_j * 0.93 * bk, lj - ak / 1000 + 0.0022, qj + fk + (ek - fk) * ck - 0.0022]);
}
W(Oj.m, Zj, Xj, 5, { rc: 0 });
}
sj.push(Oj);
var gk = ja("furos-fixacao", "Furos de fixação", j), hk = xj ? 16 : 8;
function ik(tk, uk, vk) {
var wk = vk.slice().reverse().map(function (xk) { var yk = qj + xk[1] * nj / 1000; return O(lj - xk[0] / 1000, (tk + uk) / 2, (qj + yk) / 2, (uk - tk) / 2, (yk - qj) / 2, 0.005, 2); });
L(tj.m, wk);
}
if (gj.apoio) {
[-1, 1].forEach(function (tk) {
ik(tk > 0 ? vj - 0.036 : -vj + 0.004, tk > 0 ? vj - 0.004 : -vj + 0.036, gj.apoio);
T(gk.m, [[0.007, 0], [0.006, 0.001]], hk, { c: [tk * (vj - 0.0039), lj - 0.082, qj + 0.03], eixo: [tk, 0, 0] });
});
} else {
Q(tj.m, { x0: -vj + 0.006, x1: vj - 0.006, y0: uj, y1: lj - pj + 0.004, z0: qj, z1: qj + 0.024, r: 0.006, rad: 0.008 }, ij);
if (gj.orelha) [-1, 1].forEach(function (tk) { ik(tk > 0 ? vj - 0.03 : -vj + 0.006, tk > 0 ? vj - 0.006 : -vj + 0.03, gj.orelha); });
(gj.parafusos || [[gj.C - 45, 28]]).forEach(function (tk) {
var uk = gj.orelha ? lb(gj.orelha, tk[0]) * nj / 1000 : 0.024;
[-1, 1].forEach(function (vk) { T(gk.m, [[0.007, 0], [0.006, 0.001]], hk, { c: [vk * (vj - tk[1] / 1000), lj - tk[0] / 1000, qj + Math.max(0.024, uk) + 0.0002], eixo: [0, 0, 1] }); });
});
}
sj.push(gk);
var jk = qj + gj.ralo * nj / 1000, kk = lj - Jj / 1000, lk = gj.furos, mk = lk ? lk[1] * mj / 1000 : 0, nk = lk ? qj + lk[0] / 1000 : 0;
if (gj.col && !hj.semColuna) {
var ok = ja("coluna", "Coluna", c), pk = gj.col.fr, qk = gj.col.hw, rk = gj.col.tras * nj / 1000;
function CL(tk, uk) { return yj(tk, (qk[1] + (qk[0] - qk[1]) * uk) * mj / 1000, (pk[1] + (pk[0] - pk[1]) * uk) * nj / 1000, rk, 3, 8); }
L(ok.m, [M(CL(0, 0), true), CL(0.012, 0.012 / uj), CL(uj * 0.5, 0.5), CL(uj + 0.004, 1)]);
sj.push(ok);
}
if (hj.metais > 0.5) {
var sk = ja("metais", lk ? "Torneira e válvula" : "Válvula", d, true);
if (lk) ca(sk.m, [-mk, lj, nk], 0.1, 0.14, ij, true);
if (lk) ea(sj, [[mk, lj - 0.0004, nk, 0.0175]], ij);
da(sk.m, [0, kk + 0.002, jk], 0.022, uj - 0.03, ij);
W(sk.m, [[0, uj - 0.03, jk], [0, 0.06, jk], [0, 0.025, qj + 0.03], [0, 0.025, qj]], 0.02, ij.n, { rc: 0.04, arco: ij.arco });
sj.push(sk);
} else if (lk && !gj.fo) ea(sj, [[-mk, lj - 0.0004, nk, 0.0175], [mk, lj - 0.0004, nk, 0.0175]], ij);
return sj;
}
function nb(gj, hj) {
var ij = gj.des > 0 && oa() ? oa().tanque(gj.des) : null;
if (ij) return mb(ij, gj, hj);
var jj = gj.W, kj = gj.P, lj = gj.H, mj = -kj / 2, nj = [], oj = ja("louca", "Tanque", c), pj = hj.N, qj = hj.k + 1;
var rj = Math.min(0.34, lj * 0.4), sj = lj - rj;
function tj(Oj, Pj, Qj, Rj, Sj) { return O(Oj, 0, mj + (Qj + Rj) / 2, Pj, (Qj - Rj) / 2, Sj, qj); }
var uj = [M(tj(sj, jj * 0.4, kj * 0.83, 0, 0.055), true), tj(sj + 0.012, jj * 0.428, kj * 0.87, 0, 0.06), tj(sj + 0.05, jj * 0.45, kj * 0.915, 0, 0.062),
tj(lj - 0.11, jj * 0.47, kj * 0.965, 0, 0.065), tj(lj - 0.062, jj * 0.485, kj * 0.99, 0, 0.068), tj(lj - 0.042, jj * 0.498, kj + 0.001, 0, 0.07), tj(lj - 0.014, jj * 0.5, kj + 0.003, 0, 0.07), tj(lj - 0.004, jj * 0.498, kj + 0.001, 0, 0.069)];
var vj = tj(lj, jj * 0.5 - 0.009, kj - 0.006, 0.006, 0.062);
var wj = jj * 0.5 - jj * 0.061, xj = kj * 0.93, yj = kj * 0.15;
var zj = [tj(lj, wj + 0.005, xj + 0.005, yj - 0.005, 0.055), tj(lj - 0.012, wj, xj, yj, 0.048)];
[[0.25, 0.9], [0.5, 0.78], [0.75, 0.66], [0.97, 0.58]].forEach(function (Oj) { var Pj = lj - 0.012 - (rj - 0.05) * Oj[0]; zj.push(tj(Pj, wj * (1 - 0.1 * Oj[0]), kj * Oj[1], yj, 0.045)); });
zj.push(tj(sj + 0.035, wj * 0.86, kj * 0.57, yj + 0.006, 0.035));
L(oj.m, uj.concat([vj], zj));
nj.push(oj);
var Aj = ja("esfregador", "Esfregador", c), Bj = hj.N > 20 ? 11 : 5;
for (var Cj = 0; Cj < Bj; Cj++) {
var Dj = 0.12 + 0.8 * Cj / (Bj - 1), Ej = lj - 0.012 - (rj - 0.05) * Dj, Fj = [[0, 0.93], [0.25, 0.9], [0.5, 0.78], [0.75, 0.66], [0.97, 0.58]], Gj = 1;
while (Gj < Fj.length - 1 && Dj > Fj[Gj][0]) Gj++;
var Hj = kj * (Fj[Gj - 1][1] + (Fj[Gj][1] - Fj[Gj - 1][1]) * (Dj - Fj[Gj - 1][0]) / (Fj[Gj][0] - Fj[Gj - 1][0])) - 0.0025;
W(Aj.m, [[-wj * 0.76, Ej, mj + Hj], [wj * 0.76, Ej, mj + Hj]], 0.0055, Math.max(6, hj.n - 6), { rc: 0 });
}
nj.push(Aj);
[-1, 1].forEach(function (Oj) { Q(oj.m, { x0: Oj * jj * 0.47 - jj * 0.022, x1: Oj * jj * 0.47 + jj * 0.022, y0: sj + rj * 0.18, y1: lj - 0.07, z0: mj + 0.002, z1: mj + 0.026, r: 0.006, rad: 0.01 }, { k: 2, kv: 1 }); });
var Ij = jj * 0.5 - 0.07, Jj = mj + 0.04;
if (!(gj.metais > 0.5)) ea(nj, [[-Ij, lj - 0.0004, Jj, 0.0175], [Ij, lj - 0.0004, Jj, 0.0175]], hj);
var Kj = ja("coluna", "Coluna", c);
function Lj(Oj, Pj, Qj) { return ka(Oj, Pj, Qj, 0.012, { zW: mj, pF: 3, pB: 8 }, pj); }
L(Kj.m, [M(Lj(0, jj * 0.11, kj * 0.35), true), Lj(0.012, jj * 0.112, kj * 0.355), Lj(sj * 0.5, jj * 0.17, kj * 0.41), Lj(sj + 0.005, jj * 0.23, kj * 0.475)]);
nj.push(Kj);
if (gj.metais > 0.5) {
var Mj = ja("metais", "Torneira e válvula", d, true);
ca(Mj.m, [-Ij, lj, Jj], 0.1, 0.14, hj, true);
ea(nj, [[Ij, lj - 0.0004, Jj, 0.0175]], hj);
var Nj = mj + 0.115;
da(Mj.m, [0, sj + 0.037, Nj], 0.022, sj - 0.03, hj);
W(Mj.m, [[0, sj - 0.03, Nj], [0, 0.06, Nj], [0, 0.025, mj + 0.03], [0, 0.025, mj]], 0.02, hj.n, { rc: 0.04, arco: hj.arco });
nj.push(Mj);
}
return nj;
}
var ob = {
borda: [[232, 321], [245, 248], [252, 219], [270, 191], [304, 163], [372, 136], [446, 116], [508, 100], [559, 89]],
arco: [[0, 322], [60, 312], [110, 282], [145, 245], [170, 198], [173, 190]]
};
function pb(gj, hj) {
var ij = gj.W / 0.345, jj = gj.H / 0.565, kj = gj.P / 0.315, lj = -gj.P / 2, mj = [], nj = ja("louca", "Mictório", c);
var oj = Math.max(8, Math.round(hj.N * 1.35)), pj = hj.N > 20;
function qj(Cj) { return Cj * ij / 1000; } function rj(Cj) { return Cj * jj / 1000; } function sj(Cj) { return lj + Cj * kj / 1000; }
function tj(Cj) {
var Dj = Cj.length, Ej = [], Fj, Gj;
function Hj(Oj) { return Oj < 0 ? [-Cj[-Oj][0], Cj[-Oj][1]] : Oj >= Dj ? [-Cj[2 * Dj - 2 - Oj][0], Cj[2 * Dj - 2 - Oj][1]] : Cj[Oj]; }
for (Fj = 0; Fj < Dj - 1; Fj++) for (Gj = 0; Gj < 4; Gj++) {
var Ij = Gj / 4, Jj = Hj(Fj - 1), Kj = Cj[Fj], Lj = Cj[Fj + 1], Mj = Hj(Fj + 2), Nj = [0, 1].map(function (Oj) { return 0.5 * (2 * Kj[Oj] + (Lj[Oj] - Jj[Oj]) * Ij + (2 * Jj[Oj] - 5 * Kj[Oj] + 4 * Lj[Oj] - Mj[Oj]) * Ij * Ij + (3 * Kj[Oj] - Jj[Oj] - 3 * Lj[Oj] + Mj[Oj]) * Ij * Ij * Ij); });
Ej.push([Math.max(0, Nj[0]), Nj[1]]);
}
Ej.push(Cj[Dj - 1]);
return Ej;
}
function uj(Cj, Dj) {
var Ej = [0], Fj, Gj, Hj = [], Ij, Jj, Kj = tj(Cj);
for (Fj = 1; Fj < Kj.length; Fj++) Ej.push(Ej[Fj - 1] + Math.hypot(Kj[Fj][0] - Kj[Fj - 1][0], Kj[Fj][1] - Kj[Fj - 1][1]));
Ij = Ej[Ej.length - 1];
for (Fj = 0; Fj <= oj; Fj++) {
Jj = Ij * Fj / oj; Gj = 1; while (Gj < Kj.length - 1 && Ej[Gj] < Jj) Gj++;
var Lj = (Jj - Ej[Gj - 1]) / (Ej[Gj] - Ej[Gj - 1] || 1);
Hj.push([Kj[Gj - 1][0] + (Kj[Gj][0] - Kj[Gj - 1][0]) * Lj, Kj[Gj - 1][1] + (Kj[Gj][1] - Kj[Gj - 1][1]) * Lj]);
}
var Mj = [];
for (Fj = 0; Fj <= oj; Fj++) Mj.push([-Hj[Fj][0], Hj[Fj][1]]);
for (Fj = oj - 1; Fj > 0; Fj--) Mj.push(Hj[Fj]);
return Mj.map(function (Nj) { return [qj(Nj[0]), rj(Nj[1]), sj(typeof Dj === "function" ? Dj(Math.abs(Nj[0]), Nj[1]) : lb(Dj, Nj[1]))]; });
}
function vj(Cj, Dj) { return function (Ej, Fj) { return Math.min(lb(Cj, Fj), lb(ob.borda, Fj) - Dj, lb(ob.arco, Ej) - Dj); }; }
function wj(Cj) { return function (Dj, Ej) { return Math.min(lb(ob.borda, Ej), lb(ob.arco, Dj)) - Cj; }; }
function xj(Cj, Dj) { return function (Ej, Fj) { return Math.max(lb(Cj, Fj), Math.min(lb(ob.borda, Fj), lb(ob.arco, Ej)) - Dj); }; }
var yj = [[0, 557], [80, 556], [90, 540], [107, 507], [128, 449], [151, 392], [167, 334], [171, 293], [165, 262], [148, 247], [112, 237], [60, 232], [0, 230]];
L(nj.m, [
M(uj([[0, 540], [70, 538], [95, 500], [115, 440], [135, 385], [150, 330], [152, 290], [140, 225], [112, 170], [60, 147], [0, 143]], [[143, 82], [200, 66], [260, 58], [350, 52], [450, 58], [540, 58]]), true),
uj([[0, 553], [82, 552], [104, 507], [124, 449], [147, 392], [163, 334], [166, 293], [158, 245], [130, 185], [78, 150], [0, 144]], vj([[144, 160], [185, 108], [260, 75], [350, 66], [450, 72], [553, 70]], 40)),
uj([[0, 559], [83, 558], [95, 540], [107, 507], [128, 449], [151, 392], [167, 334], [171, 293], [163, 253], [144, 218], [101, 172], [60, 155], [0, 149]], vj([[149, 228], [183, 205], [200, 165], [260, 145], [350, 110], [450, 92], [559, 76]], 24)),
uj([[0, 558], [83, 557], [96, 538], [108, 507], [129, 449], [152, 392], [168, 334], [172, 293], [167, 262], [152, 232], [118, 205], [65, 188], [0, 183]], vj([[183, 276], [232, 290], [262, 200], [300, 150], [450, 106], [559, 80]], 12)),
uj(yj, wj(7)),
uj([[0, 536], [74, 533], [96, 495], [116, 440], [137, 385], [152, 332], [155, 295], [148, 270], [130, 256], [100, 248], [55, 243], [0, 241]], wj(0)),
uj([[0, 504], [66, 504], [78, 495], [100, 430], [121, 362], [136, 310], [134, 285], [118, 266], [90, 256], [50, 251], [0, 250]], wj(10)),
uj([[0, 488], [55, 486], [80, 430], [102, 370], [118, 320], [114, 282], [95, 262], [60, 252], [0, 250]], xj([[250, 150], [300, 100], [488, 72]], 55)),
uj([[0, 455], [42, 450], [66, 400], [85, 340], [86, 292], [72, 265], [42, 253], [0, 250]], [[250, 150], [262, 120], [300, 90], [455, 70]]),
uj([[0, 420], [30, 415], [45, 380], [55, 330], [50, 292], [34, 272], [0, 262]], [[262, 112], [300, 82], [420, 70]])
]);
Q(nj.m, { x0: qj(-76), x1: qj(76), y0: rj(524), y1: rj(558), z0: lj, z1: sj(80), r: 0.014, rad: 0.012 }, hj);
T(nj.m, [[0.02, 0], [0.019, rj(6)], [0.013, rj(6)]], pj ? 16 : 8, { c: [0, rj(559), sj(46)] });
var zj = { zW: lj, pF: 2.4, pB: 8 };
var Aj = [[0, 30, 134, 39], [8, 39, 157, 39], [32, 48, 178, 39], [75, 69, 189, 39], [117, 89, 198, 39], [143, 101, 207, 39], [144, 101, 207, 66], [160, 104, 208, 66], [172, 104, 204, 68], [188, 94, 150, 72]];
L(nj.m, Aj.map(function (Cj, Dj) { var Ej = ka(rj(Cj[0]), qj(Cj[1]), Cj[2] * kj / 1000, Cj[3] * kj / 1000, zj, hj.N); return Dj ? Ej : M(Ej, true); }));
mj.push(nj);
var Bj = ja("furos-louca", "Furos de escoamento", j);
[-17, 0, 17].forEach(function (Cj) { T(Bj.m, [[0.0042, 0], [0.0036, 0.0012]], pj ? 10 : 6, { c: [qj(Cj), rj(250.6), sj(182)] }); });
if (pj) [-50, -31, -10, 10, 31, 50].forEach(function (Cj) { T(Bj.m, [[0.0032, 0], [0.0026, 0.001]], 8, { c: [qj(Cj), rj(493), sj(lb(ob.borda, 493) - 24)], eixo: [0, 0, 1] }); });
mj.push(Bj);
return mj;
}
function qb(gj, hj, ij) {
var jj = hj.H, kj = -hj.P / 2;
if (hj.metais > 0.5) {
var lj = ja("metais", "Válvula de mictório e saída", d, true);
var mj = hj.Ya > 0 ? hj.Ya : jj, nj = hj.Ye > 0 ? hj.Ye : 0.02;
_(lj.m, [0, mj, kj], [0, 0, 1], 0.025, 0.008, ij.n);
W(lj.m, [[0, mj, kj], [0, mj, kj + 0.06], [0, mj - 0.05, kj + 0.06]], 0.009, ij.n, { rc: 0.02, arco: ij.arco });
T(lj.m, [[0.02, 0], [0.02, 0.06], [0.016, 0.07], [0, 0.072]], ij.n, { c: [0, mj + 0.005, kj + 0.06] });
if (mj - 0.05 > jj) T(lj.m, [[0.013, 0], [0.009, 0.006], [0.009, mj - 0.05 - jj + 0.012]], ij.n, { c: [0, jj - 0.012, kj + 0.06] });
T(lj.m, [[0.011, 0], [0.016, 0.004], [0, 0.008]], ij.n, { c: [0, mj + 0.077, kj + 0.06], eixo: [0, 1, 0] });
W(lj.m, [[0, nj + 0.02, kj + 0.05], [0, nj, kj + 0.03], [0, nj, kj]], 0.02, ij.n, { rc: 0.015, arco: ij.arco });
gj.push(lj);
}
return gj;
}
function rb(gj, hj) {
var ij = gj.W, jj = gj.P, kj = gj.H, lj = -jj / 2, mj = hj.N, nj = [], oj = ja("louca", "Mictório", c);
if (gj.des === 8280) return qb(pb(gj, hj), gj, hj);
function pj(Bj, Cj, Dj, Ej, Fj, Gj, Hj, Ij) {
var Jj = N(0, { cx: 0, cz: Cj, ax: Dj, azF: Ej, azB: Fj, p: 2.2, pB: 2.4, af: Gj, afB: Hj }, mj), Kj = 0;
Jj.forEach(function (Lj) { Kj = Math.max(Kj, Math.abs(Lj[0])); }); if (Kj > 1e-9) Jj.forEach(function (Lj) { Lj[0] *= Dj / Kj; });
return Jj.map(function (Lj) { return [Lj[0], Lj[2], lj + Bj + (Ij || 0) * (Lj[2] - Cj)]; });
}
var qj = -(0.8 * jj) / (0.48 * kj), rj = 0.66 * kj;
var sj = [M(pj(0.0, 0.5 * kj, ij / 2, 0.5 * kj, 0.5 * kj, 0.8, 0.78), true), pj(0.01, 0.5 * kj, ij / 2, 0.5 * kj, 0.5 * kj, 0.8, 0.78),
pj(0.3 * jj, 0.53 * kj, ij / 2 * 0.99, 0.47 * kj, 0.4 * kj, 0.78, 0.6), pj(0.6 * jj, rj, ij / 2 * 0.96, 0.31 * kj, 0.27 * kj, 0.7, 0.25, qj * 0.55),
pj(0.62 * jj, rj, ij / 2 * 0.9, 0.26 * kj, 0.245 * kj, 0.68, 0.15, qj), pj(0.6 * jj, rj, ij / 2 * 0.74, 0.215 * kj, 0.2 * kj, 0.66, 0.12, qj),
pj(0.45 * jj, rj + 0.01, ij / 2 * 0.66, 0.19 * kj, 0.17 * kj, 0.6, 0.1, qj * 0.8), pj(0.22 * jj, rj + 0.02, ij / 2 * 0.5, 0.16 * kj, 0.12 * kj, 0.4, 0.1, qj * 0.4),
pj(0.08 * jj, rj + 0.02, ij / 2 * 0.3, 0.1 * kj, 0.08 * kj, 0.3, 0.1)];
L(oj.m, sj);
var tj = sj[5], uj = sj[6], vj = 0, wj;
for (wj = 1; wj < tj.length; wj++) if (tj[wj][1] < tj[vj][1]) vj = wj;
var xj = [0, 0, 0].map(function (Bj, Cj) { return tj[vj][Cj] + (uj[vj][Cj] - tj[vj][Cj]) * 0.45; }), yj = B([0, uj[vj][2] - tj[vj][2], tj[vj][1] - uj[vj][1]]);
if (yj[1] < 0) yj = [0, -yj[1], -yj[2]];
var zj = ja("furos-louca", "Furos de escoamento", j);
[-1, 0, 1].forEach(function (Bj) { T(zj.m, [[0.0042, 0], [0.0036, 0.0012]], hj.N > 20 ? 10 : 6, { c: [Bj * 0.017 + yj[0], xj[1] + yj[1] * 0.0008, xj[2] + yj[2] * 0.0008], eixo: yj }); });
nj.push(zj);
var Aj = { zW: lj, pF: 2.1, pB: 8 };
L(oj.m, [M(ka(0, ij * 0.11, jj * 0.59, 0.005, Aj, mj), true), ka(0.004, ij * 0.115, jj * 0.595, 0.005, Aj, mj), ka(0.15 * kj, ij * 0.22, jj * 0.6, 0.005, Aj, mj), ka(0.32 * kj, ij * 0.34, jj * 0.66, 0.005, Aj, mj), ka(0.42 * kj, ij * 0.36, jj * 0.6, 0.005, Aj, mj)]);
nj.push(oj);
return qb(nj, gj, hj);
}
var sb = {
93041: { tipo: "apoio", fl: [1200, 525, 8], bocas: [[0, 15, 400, 340, 80]], dr: [[0, -40]], h: 130, rv: 45, pag: 2 },
94024: { tipo: "baixo", fl: [590, 370, 95], bocas: [[0, 0, 560, 340, 80]], dr: [[0, -58]], h: 170, rv: 57, nicho: [550, 330, 75], pag: 2 },
94007: { tipo: "baixo", fl: [540, 440, 0], chanfro: 30, bocas: [[0, 0, 500, 400, 12]], dr: [[0, -80]], h: 205, rv: 57, nicho: [500, 400, 12], pag: 2 },
93806: { tipo: "cima", fl: [685, 485, 22], bocas: [[0, 6, 600, 397, 70]], recorte: [53, 48, 111], torneiras: [[-35, -184], [35, -184]], dr: [[0, 25]], h: 203, rv: 57, nicho: [660, 460, 30], pag: 2 },
94032: { tipo: "baixo", fl: [780, 398, 130], bocas: [[-190, 0, 340, 340, 100], [190, 0, 340, 340, 100]], dr: [[-142, 0], [142, 0]], h: 145, rv: 57, nicho: [751, 369, 125], pag: 2 }
};
function tb(gj, hj, ij, jj, kj, lj, mj, nj, oj) {
lj = t(lj, 0.0004, Math.min(jj, kj));
var pj = [], qj = [[1, 1], [-1, 1], [-1, -1], [1, -1]], rj, sj, tj, uj, vj, wj, xj = oj ? nj * 3 : nj;
for (rj = 0; rj < 4; rj++) {
var yj = rj * Math.PI / 2, zj = qj[rj][0] * (jj - lj), Aj = qj[rj][1] * (kj - lj);
for (sj = 0; sj <= mj; sj++) { tj = yj + (Math.PI / 2) * sj / mj; pj.push([hj + zj + lj * Math.cos(tj), gj, ij + Aj + lj * Math.sin(tj)]); }
var Bj = pj[pj.length - 1], Cj = qj[(rj + 1) % 4], Dj = (rj + 1) * Math.PI / 2, Ej = hj + Cj[0] * (jj - lj) + lj * Math.cos(Dj), Fj = ij + Cj[1] * (kj - lj) + lj * Math.sin(Dj), Gj = rj === 2 ? xj : nj;
for (sj = 1; sj <= Gj; sj++) {
wj = sj / (Gj + 1); uj = Bj[0] + (Ej - Bj[0]) * wj; vj = Bj[2] + (Fj - Bj[2]) * wj;
if (oj && rj === 2) { tj = Math.abs(uj - hj); vj += oj[0] * (tj <= oj[1] ? 1 : (tj >= oj[2] ? 0 : (oj[2] - tj) / (oj[2] - oj[1]))); }
pj.push([uj, gj, vj]);
}
}
return pj;
}
function ub(gj, hj, ij, jj, kj, lj, mj, nj, oj, pj) {
var qj = oj.N > 20 ? (pj ? 4 : 6) : 2, rj = oj.N > 20 ? (pj ? 3 : 5) : 2,
sj = hj[0], tj = hj[1], uj = hj[2] / 2, vj = hj[3] / 2, wj = hj[4], xj = Math.min(0.03, jj * 0.2, wj);
function yj(Dj, Ej) { return tb(Dj, sj, tj, uj - Ej, vj - Ej, Math.max(wj - Ej, Math.min(wj, 0.012)), qj, rj, mj); }
function zj(Dj) { return yj(Dj, 0.009 + xj).map(function (Ej) { var Fj = Ej[0] - kj[0], Gj = Ej[2] - kj[1], Hj = Math.sqrt(Fj * Fj + Gj * Gj) || 1; return [kj[0] + Fj * lj / Hj, Dj, kj[1] + Gj * lj / Hj]; }); }
var Aj = ij - jj;
function Bj(Dj) { var Ej = yj(Dj, 0.009 + xj), Fj = zj(Dj); return Ej.map(function (Gj, Hj) { return [(Gj[0] + Fj[Hj][0]) / 2, Dj, (Gj[2] + Fj[Hj][2]) / 2]; }); }
var Cj = [yj(ij, 0), yj(ij - 0.008, 0.004), yj(Aj + xj, 0.009), yj(Aj + xj * 0.35, 0.009 + xj * 0.3), yj(Aj, 0.009 + xj), yj(Aj, 0.013 + xj), Bj(Aj), zj(Aj),
zj(Aj - nj), Bj(Aj - nj), yj(Aj - nj, 0.009 + xj - nj), yj(Aj + xj * 0.35 - nj, 0.009 + xj * 0.3 - nj), yj(Aj + xj - nj, 0.009 - nj), yj(ij - 0.008 - nj, 0.004 - nj), yj(ij, -nj)];
L(gj, Cj, { fechado: true });
return bb(yj(0, -nj));
}
function vb(gj, hj, ij, jj, kj, lj) {
var mj = lj.N > 20, nj = ja("furos-valvula", "Furos da válvula", j, true), oj = mj ? 24 : 12, pj, qj;
T(hj, [[jj * 0.64, -0.007], [jj * 0.7, -0.004], [jj * 0.76, 0.0015], [jj * 0.95, 0.0025], [jj, 0], [jj * 0.8, -0.008]], oj, { c: ij, fechado: true });
T(hj, [[jj * 0.66, -0.006], [0.012, -0.0055], [0.01, 0.0015], [0, 0.0035]], oj, { c: ij });
if (mj) for (pj = 0; pj < 12; pj++) { qj = pj * Math.PI / 6; T(nj.m, [[jj * 0.11, 0], [jj * 0.1, 0.0008]], 8, { c: [ij[0] + jj * 0.45 * Math.cos(qj), ij[1] - 0.0054, ij[2] + jj * 0.45 * Math.sin(qj)] }); }
else T(nj.m, [[jj * 0.55, 0], [jj * 0.5, 0.0008]], 8, { c: [ij[0], ij[1] - 0.005, ij[2]] });
if (kj < ij[1] - 0.012) T(hj, [[0.022, 0], [0.022, ij[1] - 0.006 - kj]], oj, { c: [ij[0], ij[1] - 0.006, ij[2]], eixo: [0, -1, 0] });
gj.push(nj);
}
function wb(gj, hj, ij, jj, kj, lj, mj, nj, oj) {
var pj = O(hj, ij, jj, kj, lj, mj, oj.N > 20 ? 5 : 2); pj.push(pj[0].slice());
W(gj, pj, nj, oj.N > 20 ? 6 : 4, { rc: 0 });
}
function xb(gj, hj) {
var ij = gj.fl[0] / 2000, jj = gj.fl[1] / 2000, kj = (gj.chanfro || 0) / 1000;
if (kj) return Kh().chapa.virado([[ij - kj, -jj], [ij, -jj + kj], [ij, jj - kj], [ij - kj, jj], [-ij + kj, jj], [-ij, jj - kj], [-ij, -jj + kj], [-ij + kj, -jj]]);
return bb(O(0, 0, 0, ij, jj, gj.fl[2] / 1000, hj));
}
function yb(gj, hj, ij) {
var jj = [], kj = ja("bancada", "Cuba de inox", e), lj = 0.0012, mj = ij.N > 20, nj = gj.h / 1000, oj = gj.fl[0] / 2000, pj = gj.fl[1] / 2000;
var qj = mj ? 7 : 2, rj = gj.tipo === "cima", sj = rj ? 0.0025 : 0, tj = gj.recorte ? [gj.recorte[0] / 1000, gj.recorte[1] / 1000, gj.recorte[2] / 1000] : null, uj = 0;
var vj = gj.bocas.map(function (Mj) { return [Mj[0] / 1000, Mj[1] / 1000, Mj[2] / 1000, Mj[3] / 1000, Mj[4] / 1000]; });
var wj = gj.dr.map(function (Mj) { return [Mj[0] / 1000, Mj[1] / 1000]; }), xj = gj.rv / 1000;
var yj = vj.map(function (Mj, Nj) { return ub(kj.m, Mj, sj, nj, wj[Nj], xj * 0.9, tj, lj, ij, vj.length > 1); });
var zj = xb(gj, qj + 2);
function Aj(Mj, Nj, Oj, Pj, Qj) {
var Rj = C(), Sj, Tj = Mj.v.length / 3;
db(Rj, Nj, Nj.map(function (Uj, Vj) { return Qj && !Vj ? cb(Uj) : null; }), Pj, Qj && mj ? Pj * 0.7 : 0);
for (Sj = 0; Sj < Rj.v.length; Sj += 3) Mj.v.push(Rj.v[Sj], Rj.v[Sj + 1] + Oj, Rj.v[Sj + 2]);
for (Sj = 0; Sj < Rj.f.length; Sj++) Mj.f.push(Rj.f[Sj] + Tj);
}
if (gj.tipo === "apoio") {
var Bj = bb(O(0, 0, 0, oj - 0.045, pj - 0.045, 0.03, qj));
Aj(kj.m, [zj, Bj], 0, 0.005, true);
yj = vj.map(function (Mj) { return bb(tb(0, Mj[0], Mj[1], Mj[2] / 2 + lj, Mj[3] / 2 + lj, Mj[4] + lj, mj ? 7 : 2, mj ? 6 : 2, null)); });
Aj(kj.m, [bb(O(0, 0, 0, oj - 0.043, pj - 0.043, 0.032, qj))].concat(yj), -0.004, 0.0012, false);
eb(kj.m, -oj, oj, -0.035, -0.003, pj - 0.0015, pj);
eb(kj.m, -oj, -oj + 0.0015, -0.035, -0.003, -pj, pj - 0.0015); eb(kj.m, oj - 0.0015, oj, -0.035, -0.003, -pj, pj - 0.0015);
eb(kj.m, -oj, oj, -0.001, 0.028, -pj, -pj + 0.004);
var Cj = ja("frisos", "Frisos do escorredor", e);
[-1, 1].forEach(function (Mj) {
for (var Nj = -3; Nj <= 3; Nj++) W(Cj.m, [[Mj * 0.265, -0.0045, 0.012 + Nj * 0.043], [Mj * 0.525, -0.0045, 0.012 + Nj * 0.048]], 0.0038, mj ? 10 : 6, { rc: 0 });
wb(Cj.m, -0.004, Mj * 0.395, 0.012, 0.155, 0.178, 0.05, 0.0025, ij);
});
jj.push(kj, Cj);
} else {
var Dj = [zj].concat(yj);
if (gj.torneiras) gj.torneiras.forEach(function (Mj) { Dj.push(fb(Mj[0] / 1000, Mj[1] / 1000, 0.0175, mj ? 16 : 8)); });
Aj(kj.m, Dj, sj, rj ? 0.0025 : 0.0012, rj);
if (rj) wb(kj.m, sj, 0, 0, oj - 0.012, pj - 0.012, gj.fl[2] / 1000 - 0.008, 0.0028, ij);
jj.push(kj);
if (vj.length > 1) {
var Ej = ja("frisos", "Rebordo estampado", e);
wb(Ej.m, sj, 0, 0, oj - 0.012, pj - 0.012, gj.fl[2] / 1000 - 0.012, 0.0024, ij);
[-1, 1].forEach(function (Mj) {
var Nj = [], Oj, Pj = mj ? 10 : 4, Qj;
for (Oj = 0; Oj <= Pj; Oj++) { Qj = Math.PI * Oj / Pj; Nj.push([-0.022 * Math.cos(Qj), sj, Mj * (pj - 0.014 - 0.038 * Math.sin(Qj))]); }
W(Ej.m, Nj, 0.0024, mj ? 8 : 4, { rc: 0 });
});
jj.push(Ej);
}
}
li(kj, 35);
if (hj.pd > 0.5 && Kh() && gj.nicho) {
var Fj = bb(O(0, 0, 0, gj.nicho[0] / 2000, gj.nicho[1] / 2000, gj.nicho[2] / 1000, mj ? 9 : 3));
uj = gb(jj, hj, { modo: rj ? "s" : "b", corte: Fj, semi: null, valvula: [0, 0], topo: 0, torneira: null }, ij).desce;
}
if (hj.metais > 0.5) {
var Gj = ja("metais", wj.length > 1 ? "Válvulas" : "Válvula", d, true), Hj = ja("sifao", "Sifão sanfonado", f, true);
var Ij = sj - nj - uj + 0.001, Jj = Ij - 0.033, Kj = -(hj.Dp > 0 ? hj.Dp : pj), Lj = -nj - 0.06;
wj.forEach(function (Mj) { vb(jj, Gj.m, [Mj[0], Ij + 0.0025, Mj[1]], xj, Jj, ij); });
if (wj.length > 1) {
wj.forEach(function (Mj) { W(Hj.m, [[Mj[0], Jj + 0.004, Mj[1]], [Mj[0], Jj - 0.03, Mj[1]], [0, Jj - 0.03, Mj[1]]], 0.02, mj ? 10 : 6, { rc: 0.02, arco: mj ? 5 : 2 }); });
ia(Hj.m, [0, Jj - 0.03, wj[0][1]], [0, Lj, Kj], ij);
} else ia(Hj.m, [wj[0][0], Jj, wj[0][1]], [0, Lj, Kj], ij);
jj.push(Gj, Hj);
}
return jj;
}
function zb(gj, hj) {
var ij = sb[parseInt(gj.cod, 10)]; if (ij && Kh()) return yb(ij, gj, hj);
var jj = gj.L, kj = gj.P, lj = gj.Hc, mj = [], nj = ja("bancada", "Bancada e cuba", e), oj = hj.k + 1;
var pj = Math.min(0.5, jj * 0.42) / 2, qj = Math.min(kj - 0.12, 0.42) / 2, rj = 0.05, sj = 0.035, tj = 0.0012;
function uj(Gj, Hj, Ij, Jj) { return O(Gj, 0, 0, Hj, Ij, Jj, oj); }
var vj = jj / 2, wj = kj / 2;
L(nj.m, [
M(uj(0, vj, wj, 0.012), true), uj(0, pj + 0.008, qj + 0.008, rj + 0.008), uj(-0.008, pj, qj, rj), uj(-lj * 0.5, pj - 0.004, qj - 0.004, rj), uj(-lj + 0.025, pj - 0.008, qj - 0.008, rj),
uj(-lj + 0.004, pj - 0.03, qj - 0.03, rj - 0.02), uj(-lj, pj - 0.05, qj - 0.05, rj - 0.03),
uj(-lj - tj, pj - 0.05, qj - 0.05, rj - 0.03), uj(-lj + 0.004 - tj, pj - 0.03 + tj, qj - 0.03 + tj, rj - 0.02), uj(-lj + 0.025, pj - 0.008 + tj, qj - 0.008 + tj, rj), uj(-0.008 - tj, pj + tj, qj + tj, rj),
M(uj(-0.012, pj + 0.012, qj + 0.012, rj + 0.012), true), M(uj(-0.012, vj - 0.006, wj - 0.006, 0.01), true), uj(-sj, vj - 0.006, wj - 0.006, 0.01), M(uj(-sj, vj, wj, 0.012), true)
], { fechado: true });
L(nj.m, [uj(-lj - tj, pj - 0.048, qj - 0.048, rj - 0.028), uj(-lj, pj - 0.048, qj - 0.048, rj - 0.028)]);
mj.push(nj);
var xj = ja("frisos", "Frisos do escorredor", e), yj = pj + 0.04, zj = vj - 0.05;
if (zj - yj > 0.08) [-1, 1].forEach(function (Gj) {
for (var Hj = 0; Hj < 7; Hj++) { var Ij = -qj * 0.75 + Hj * qj * 0.25; Q(xj.m, { x0: Gj > 0 ? yj : -zj, x1: Gj > 0 ? zj : -yj, y0: -0.002, y1: 0.003, z0: Ij - 0.004, z1: Ij + 0.004, r: 0.0012, rad: 0.004 }, hj); }
});
mj.push(xj);
if (gj.metais > 0.5) {
var Aj = ja("metais", "Torneira de bica móvel e válvula", d, true), Bj = -wj + 0.045, Cj = 0.282;
var Dj = 0, Ej = 0;
T(Aj.m, [[0.026, 0], [0.026, 0.008], [0.02, 0.016], [0.019, 0.111], [0.017, 0.125], [0, 0.13]], hj.n, { c: [Dj, Ej, Bj] });
W(Aj.m, [[Dj, 0.12, Bj], [Dj, Cj, Bj], [Dj, Cj, Bj + 0.153], [Dj, 0.19 + 0.022, Bj + 0.153]], 0.011, Math.max(8, hj.n - 2), { rc: 0.06, arco: hj.arco + 2 });
T(Aj.m, [[0.013, 0], [0.013, 0.022], [0.01, 0.025]], hj.n, { c: [Dj, 0.19 + 0.025, Bj + 0.153], eixo: [0, -1, 0] });
W(Aj.m, [[Dj + 0.018, 0.1, Bj], [Dj + 0.066, 0.111, Bj]], 0.006, 8, { rc: 0 });
da(Aj.m, [0, -lj + 0.002, 0], 0.045, -lj - 0.03, hj);
fa(mj, [0, -lj + 0.002, 0], 0.045, hj);
mj.push(Aj);
var Fj = ja("sifao", "Sifão sanfonado", f, true);
ia(Fj.m, [0, -lj - 0.03, 0], [0, -lj - 0.06, -wj + 0.02], hj);
mj.push(Fj);
}
return mj;
}
function Ab(gj, hj, ij, jj, kj, lj, mj) {
var nj, oj, pj, qj, rj = 2 * Math.max(jj, kj) / lj;
for (nj = 0; nj < lj; nj++) for (oj = 0; oj < lj; oj++) {
pj = -jj + jj * 2 * (nj + 0.5) / lj; qj = -kj + kj * 2 * (oj + 0.5) / lj;
if (mj && pj * pj / (jj * jj) + qj * qj / (kj * kj) > 0.9) continue;
T(gj, [[Math.min(0.0032, rj * 0.18), 0], [0.001, 0.0035]], 5, { c: [pj, hj, ij + qj], eixo: [0, -1, 0] });
}
}
function Bb(gj, hj, ij, jj, kj) { W(gj, [[0, 0, 0.004], [0, 0, ij], [0, hj, ij]], jj, kj.n + 2, { rc: 0.045, arco: kj.arco + 2, up: [1, 0, 0] }); }
function Cb(gj, hj) {
var ij = null, jj = Math.round(gj.des), kj = gj.L, lj = gj.H, mj = gj.P, nj = hj.R, oj = hj.N > 20, pj;
var qj = jj === 12 ? "Plástico azul" : (jj === 13 ? "Pintura automotiva vermelha" : (jj === 14 ? "Equipamento preto" : (jj === 15 ? "Equipamento verde" : d)));
var rj = ja("metais", "Braço e ducha", qj), sj = ja("canopla", "Flange de apoio", qj, true), tj = ja("crivo", "Face do crivo", g), uj = ja("bicos", "Bicos do crivo", j);
var vj = kj / 2, wj = mj - vj, xj = -lj;
function yj(Xj, Yj, Zj) {
var _j = C(), $j = rj.m.v.length / 3, ak = rj.m.f.length, bk;
L(_j, [O(xj, 0, Xj, vj - 0.003, vj - 0.003, Zj, 3), O(xj + 0.003, 0, Xj, vj, vj, Zj + 0.003, 3), O(xj + Yj, 0, Xj, vj, vj, Zj + 0.003, 3)]);
for (bk = 0; bk < _j.v.length; bk++) rj.m.v.push(_j.v[bk]);
for (bk = 0; bk < _j.f.length; bk++) rj.m.f.push(_j.f[bk] + $j);
J(rj.m, ak);
if (oj) Ab(uj.m, xj - 0.0005, Xj, vj * 0.86, vj * 0.86, 9, false); else fc(tj.m, -vj * 0.86, vj * 0.86, xj - 0.001, xj, Xj - vj * 0.86, Xj + vj * 0.86, null, 0);
}
function zj(Xj, Yj, Zj, _j) { T(rj.m, [[_j, 0, 1], [_j, (Zj - Yj) * 0.45, 1], [_j * 1.45, (Zj - Yj) * 0.5, 1], [_j * 1.45, (Zj - Yj) * 0.8, 1], [_j * 0.9, Zj - Yj]], nj, { c: [0, Zj, Xj], eixo: [0, -1, 0] }); }
function Aj(Xj, Yj, Zj, _j) {
var $j = [0, -Math.cos(Yj), Math.sin(Yj)], ak = B(z($j, [1, 0, 0])), bk = Zj[0][1], ck = v(Xj, x($j, bk));
T(rj.m, Zj.map(function (dk) { return [dk[0], bk - dk[1]]; }), nj, { c: ck, eixo: $j });
T(tj.m, [[_j, -0.001], [_j, 0.0012, 1], [0, 0.0026]], nj, { c: Xj, eixo: $j });
if (oj) [[_j * 0.3, 5], [_j * 0.56, 10], [_j * 0.82, 14]].forEach(function (dk) {
var ek, fk, gk;
for (ek = 0; ek < dk[1]; ek++) { fk = b * ek / dk[1]; gk = w(Xj, w(x([1, 0, 0], dk[0] * Math.cos(fk)), x(ak, dk[0] * Math.sin(fk)))); T(uj.m, [[0.0022, 0.0012], [0.001, 0.0042]], 5, { c: gk, eixo: $j }); }
});
return ck;
}
function Bj(Xj) { Pb(sj.m, [0, 0, 0], [0, 0, 1], Xj, 0.014, nj); }
function Cj(Xj) { T(sj.m, [[Xj, 0, 1], [Xj, 0.004, 1], [Xj * 0.6, 0.014]], nj, { c: [0, 0, 0], eixo: [0, -1, 0] }); }
if (jj === 1) {
fc(sj.m, -0.0535, 0.0535, -0.0535, 0.0535, 0, 0.008, null, 0.002);
fc(rj.m, -0.0139, 0.0139, -0.0139, 0.0139, 0.006, wj + 0.016, null, 0.002);
zj(wj, xj + 0.012, -0.0139, 0.012); yj(wj, 0.012, 0.002);
} else if (jj === 2) {
fc(sj.m, -0.0296, 0.0296, -0.016, 0, -0.0296, 0.0296, null, 0.002);
zj(0, xj + 0.012, -0.015, 0.012); yj(0, 0.012, 0.002);
} else if (jj === 3 || jj === 4) {
var Dj = jj === 3 ? wj : 0, Ej = xj + 0.040;
if (jj === 3) { Bj(0.026); Bb(rj.m, Ej + 0.030, Dj, 0.0105, hj); } else { Cj(0.026); Ob(rj.m, [0, -0.010, 0], [0, Ej + 0.028, 0], 0.0105, hj.n + 2); }
T(rj.m, [[0.011, 0, 1], [0.019, 0.002, 1], [0.019, 0.016, 1], [vj * 0.45, 0.019], [vj * 0.78, 0.026], [vj, 0.036, 1], [vj, 0.040, 1], [vj * 0.94, 0.0405]], nj, { c: [0, Ej + 0.040 - 0.008, Dj], eixo: [0, -1, 0] });
T(tj.m, [[vj * 0.9, 0], [vj * 0.9, 0.001, 1], [0, 0.002]], nj, { c: [0, xj + 0.009, Dj], eixo: [0, -1, 0] });
for (pj = 0; pj < (oj ? 34 : 8); pj++) { var Fj = pj < 6 ? vj * 0.22 : (pj < 18 ? vj * 0.5 : vj * 0.76), Gj = b * pj / (pj < 6 ? 6 : (pj < 18 ? 12 : 16)); T(uj.m, [[0.0045, 0], [0.001, 0.008]], 5, { c: [Fj * Math.cos(Gj), xj + 0.008, Dj + Fj * Math.sin(Gj)], eixo: [0, -1, 0] }); }
} else if (jj === 5 || jj === 6) {
var Hj = jj === 5 ? wj : 0;
if (jj === 5) { fc(sj.m, -0.0295, 0.0295, -0.0295, 0.0295, 0, 0.014, null, 0.012); Bb(rj.m, xj + 0.040, Hj, 0.0105, hj); } else { Cj(0.026); Ob(rj.m, [0, -0.010, 0], [0, xj + 0.030, 0], 0.0105, hj.n + 2); }
zj(Hj, xj + 0.015, xj + 0.042, 0.011); yj(Hj, 0.015, 0.035);
} else if (jj === 7) {
Bj(0.025);
Ob(rj.m, [0, 0, 0.006], [0, 0, wj - vj + 0.010], 0.0119, hj.n + 4);
var Ij = ja("junta", "Junta", g, false);
T(Ij.m, [[0.0155, 0, 1], [0.0175, 0.008], [0.0155, 0.016, 1]], nj, { c: [0, 0, wj - vj - 0.008], eixo: [0, 0, 1] });
T(rj.m, [[vj * 0.84, 0, 1], [vj * 0.98, 0.006], [vj, 0.018, 1], [vj * 0.96, 0.019, 1], [vj * 0.96, 0.021, 1], [vj, 0.022, 1], [vj * 0.96, 0.038], [vj * 0.72, 0.0475], [vj * 0.3, lj - 0.001]], nj, { c: [0, xj, wj], eixo: [0, 1, 0] });
T(tj.m, [[vj * 0.8, -0.0008], [vj * 0.8, 0.001, 1], [0, 0.002]], nj, { c: [0, xj, wj], eixo: [0, -1, 0] });
T(rj.m, [[0.017, 0, 1], [0.017, 0.0015, 1], [0, 0.003]], nj, { c: [0, xj - 0.0015, wj], eixo: [0, -1, 0] });
if (oj) for (pj = 0; pj < 30; pj++) T(uj.m, [[0.0018, 0], [0.0008, 0.0028]], 5, { c: [vj * 0.66 * Math.cos(b * pj / 30), xj - 0.0015, wj + vj * 0.66 * Math.sin(b * pj / 30)], eixo: [0, -1, 0] });
ij = Ij;
} else if (jj === 8) {
Bj(0.026);
var Jj = Aj([0, xj, wj], 0.34, [[vj * 0.9, 0.040], [0.012, 0.040], [0.016, 0.034], [vj * 0.55, 0.028], [vj * 0.9, 0.019], [vj, 0.010], [vj * 0.93, 0.001]].reverse(), vj * 0.72);
Bb(rj.m, Jj[1] + 0.012, Jj[2] - 0.004, 0.0105, hj);
T(rj.m, [[0.0105, 0], [0.0145, 0.004, 1], [0.0145, 0.016, 1], [0.0105, 0.018]], nj, { c: [0, Jj[1] + 0.012, Jj[2] - 0.004], eixo: [0, -Math.cos(0.34), Math.sin(0.34)] });
} else if (jj === 9 || jj === 10 || jj === 17) {
Cj(0.02615);
var Kj = jj === 9 ? [[vj * 0.3, 0], [vj * 0.72, 0.007], [vj, 0.020], [vj * 0.96, 0.028], [vj * 0.6, 0.038], [0.014, 0.043]] :
(jj === 10 ? [[vj * 0.9, 0], [vj, 0.003], [vj, 0.008], [vj * 0.6, 0.014], [vj * 0.36, 0.024], [0.0215, 0.038], [0.016, 0.044]] :
[[vj * 0.92, 0], [vj, 0.004], [vj, 0.020], [vj * 0.72, 0.026], [vj * 0.6, 0.040], [0.016, 0.046]]);
var Lj = Kj[Kj.length - 1][1];
Ob(rj.m, [0, -0.010, 0], [0, xj + Lj - 0.001, 0], 0.0105, hj.n + 2);
T(rj.m, [[0.0105, 0], [0.0155, 0.001, 1], [0.0155, 0.016, 1], [0.0105, 0.017]], nj, { c: [0, xj + Lj + 0.020, 0], eixo: [0, -1, 0] });
Aj([0, xj, 0], 0, Kj, vj * 0.82);
} else if (jj === 11 || jj === 12 || jj === 13 || jj === 14 || jj === 15) {
var Gj = C(), Mj = rj.m.v.length / 3, Nj = rj.m.f.length, Oj = [[0.003, 0.031, 0, 0.031], [0.014, 0.017, 0, 0.017], [0.045, 0.009, -0.002, 0.008], [0.125, 0.010, -0.008, 0.007], [0.195, 0.019, -0.006, 0.007], [0.252, 0.038, 0.004, 0.009], [0.302, 0.054, 0.016, 0.012], [0.331, vj, 0.024, 0.017], [0.338, vj * 0.96, 0.026, 0.014]];
L(Gj, Oj.map(function (Xj) { var Yj = [], Zj, _j, $j, ak; for (Zj = 0; Zj < 16; Zj++) { _j = b * Zj / 16; $j = Math.cos(_j); ak = Math.sin(_j); Yj.push([Xj[1] * ($j < 0 ? -1 : 1) * Math.pow(Math.abs($j), 0.7), Xj[2] + Xj[3] * (ak < 0 ? -1 : 1) * Math.pow(Math.abs(ak), 0.7), Xj[0]]); } return Yj; }));
for (pj = 0; pj < Gj.v.length; pj++) rj.m.v.push(Gj.v[pj]);
for (pj = 0; pj < Gj.f.length; pj++) rj.m.f.push(Gj.f[pj] + Mj);
J(rj.m, Nj);
var Pj = ja("moldura", "Moldura do crivo", d, false);
var Qj = function (Xj) { return -0.007 + (Xj - 0.232) * 0.14; };
var Rj = function (Xj, Yj, Zj, _j, $j, ak) {
var bk = C(), ck = Xj.v.length / 3, dk = Xj.f.length, ek;
L(bk, [Zj, _j].map(function (fk) { return [[Yj, Qj(fk) + ak, fk], [Yj, Qj(fk) + $j, fk], [-Yj, Qj(fk) + $j, fk], [-Yj, Qj(fk) + ak, fk]]; }));
for (ek = 0; ek < bk.v.length; ek++) Xj.v.push(bk.v[ek]);
for (ek = 0; ek < bk.f.length; ek++) Xj.f.push(bk.f[ek] + ck);
J(Xj, dk);
};
Rj(Pj.m, 0.043, 0.232, 0.320, 0.001, -0.005);
Rj(tj.m, 0.037, 0.238, 0.314, -0.004, -0.007);
if (oj) for (pj = 0; pj < 49; pj++) { var Sj = 0.245 + 0.062 * (pj % 7) / 6; T(uj.m, [[0.0024, 0], [0.001, 0.0025]], 5, { c: [-0.031 + 0.062 * Math.floor(pj / 7) / 6, Qj(Sj) - 0.007, Sj], eixo: [0, -1, 0] }); }
ij = Pj;
} else if (jj === 16) {
Cj(0.026);
Ob(rj.m, [0, -0.010, 0], [0, xj + 0.058, 0], 0.0103, hj.n + 2);
T(rj.m, [[0.0103, 0], [0.0165, 0.001, 1], [0.0165, 0.012, 1], [0.0120, 0.013]], nj, { c: [0, xj + 0.070, 0], eixo: [0, -1, 0] });
Aj([0, xj, 0], 0, [[vj * 0.82, 0], [vj, 0.004], [vj * 0.96, 0.018], [vj * 0.66, 0.042], [0.014, 0.060]], vj * 0.7);
} else if (jj === 18) {
Bj(0.0263);
var Tj = Aj([0, xj, wj], 0.34, [[vj * 0.9, 0], [vj, 0.004], [vj, 0.014], [vj * 0.6, 0.019], [0.014, 0.025]], vj * 0.84);
Bb(rj.m, Tj[1] + 0.022, Tj[2] - 0.008, 0.0103, hj);
T(rj.m, [[0.0103, 0], [0.0142, 0.004, 1], [0.0142, 0.022, 1], [0.0103, 0.024]], nj, { c: [0, Tj[1] + 0.022, Tj[2] - 0.008], eixo: [0, -Math.cos(0.34), Math.sin(0.34)] });
} else if (jj === 19) {
Bj(0.0265);
var Uj = Aj([0, xj, wj], 0.52, [[vj * 0.92, 0], [vj, 0.004], [vj, 0.018], [vj * 0.72, 0.024], [vj * 0.6, 0.038], [0.016, 0.044]], vj * 0.82);
W(rj.m, [[0, 0, 0.004], [0, 0, Uj[2] - 0.022], [0, Uj[1], Uj[2]]], 0.0105, hj.n + 2, { rc: 0.012, arco: hj.arco + 1, up: [1, 0, 0] });
} else {
var Vj = mj - 0.043;
Ob(rj.m, [0, 0, 0], [0, 0, Vj], 0.0105, hj.n + 4);
[0.012, 0.020, Vj - 0.205, Vj - 0.197].forEach(function (Xj) { T(rj.m, [[0.0105, 0], [0.020, 0.001, 1], [0.020, 0.005, 1], [0.0105, 0.006]], nj, { c: [0, 0, Xj], eixo: [0, 0, 1] }); });
Sb(rj.m, [[0, 0, Vj - 0.004], [0, -0.001, Vj + 0.012], [0, -0.008, Vj + 0.028], [0, -0.019, Vj + 0.039], [0, -0.028, Vj + 0.043]],
[[vj, vj * 0.86], [vj, vj * 0.8], [vj, vj * 0.66], [vj * 0.96, vj * 0.45], [vj * 0.82, vj * 0.2]], 18, 2.4);
Aj([0, -0.031, Vj + 0.024], -0.95, [[0.018, 0], [0.021, 0.004], [0.018, 0.008]], 0.016);
}
var Wj = [rj, sj, tj, uj];
if (ij) Wj.push(ij);
Wj = Wj.filter(function (Xj) { return Xj.m.f.length; });
return dc(Wj, kj, lj, mj);
}
function Db(gj, hj) {
if (Math.round(u(gj.des, 0)) > 0 && !(gj.eletrico > 0.5)) return Cb(gj, hj);
var ij = gj.L, jj = gj.H, kj = gj.P, lj = [], mj = ja("metais", "Braço e ducha", d);
_(mj.m, [0, 0, 0], [0, 0, 1], 0.03, 0.01, hj.n);
var nj = kj - ij / 2, oj = jj - 0.035;
if (gj.eletrico > 0.5) {
var pj = 0.0655, qj = 0.156, rj = 0.05, sj = kj - pj;
W(mj.m, [[0, 0, 0.005], [0, 0, 0.05], [0, rj - qj * 0.32, sj - pj * 0.55]], 0.0105, hj.n, { rc: 0.03, arco: hj.arco });
var tj = ja("chuveiro", "Chuveiro elétrico", f);
T(tj.m, [[0, 0], [pj * 0.5, 0.003], [pj * 0.65, 0.015], [pj * 0.68, 0.04], [pj * 0.68, qj * 0.55], [pj * 0.76, qj * 0.66], [pj * 0.93, qj * 0.76], [pj, qj * 0.82], [pj, qj * 0.9], [pj * 0.88, qj * 0.96], [pj * 0.6, qj], [0, qj]], hj.N, { c: [0, rj, sj], eixo: [0, -1, 0] });
T(tj.m, [[0.012, 0], [0.012, 0.03], [0.015, 0.032], [0.015, 0.045]], hj.n, { c: [0, rj - qj * 0.32, sj - pj * 0.6], eixo: [0, 0, -1] });
var uj = ja("crivo", "Espalhador e seletor", h);
T(uj.m, [[pj * 0.86, 0], [pj * 0.86, 0.004], [0, 0.007]], hj.N, { c: [0, rj - qj, sj], eixo: [0, -1, 0] });
Q(uj.m, { x0: -0.022, x1: 0.022, y0: rj - 0.03, y1: rj - 0.018, z0: sj + pj * 0.6, z1: sj + pj * 0.72, r: 0.003, rad: 0.004 }, { k: 2, kv: 1 });
var vj = ja("furos", "Furos do espalhador", j), wj = [[pj * 0.2, 6], [pj * 0.42, 12], [pj * 0.64, 18]];
if (hj.N > 20) wj.forEach(function (zj) { for (var Aj = 0; Aj < zj[1]; Aj++) { var Bj = b * Aj / zj[1]; T(vj.m, [[0.0022, 0], [0.001, 0.0022]], 5, { c: [Math.cos(Bj) * zj[0], rj - qj - 0.0058, sj + Math.sin(Bj) * zj[0]], eixo: [0, -1, 0] }); } });
T(uj.m, [[0.013, 0], [0.013, 0.008, 1], [0.010, 0.010], [0, 0.0105]], hj.n + 6, { c: [pj * 0.92, rj - qj * 0.84, sj], eixo: [1, 0, 0] });
lj.push(tj, uj); if (hj.N <= 20) T(vj.m, [[pj * 0.6, 0], [pj * 0.5, 0.0012]], 8, { c: [0, rj - qj - 0.0058, sj], eixo: [0, -1, 0] });
lj.push(vj);
lj.unshift(mj);
return lj;
}
if (gj.est > 0.5) return Eb(gj, hj);
W(mj.m, [[0, 0, 0.005], [0, 0, 0.04], [0, oj * 0.85, nj * 0.75], [0, oj, nj], [0, oj - 0.03, nj]], 0.0105, hj.n, { rc: 0.045, arco: hj.arco + 1 });
{
var xj = ij / 2;
T(mj.m, [[0.011, 0], [0.016, 0.012], [xj * 0.7, 0.024], [xj, 0.032], [xj * 0.99, 0.04], [xj * 0.94, 0.044]], hj.N, { c: [0, oj - 0.03, nj], eixo: [0, -1, 0] });
var yj = ja("crivo", "Face do crivo", g);
T(yj.m, [[xj * 0.92, 0], [xj * 0.92, 0.002], [0, 0.004]], hj.N, { c: [0, oj - 0.03 - 0.044, nj], eixo: [0, -1, 0] });
lj.push(yj);
}
lj.unshift(mj);
return lj;
}
function Eb(gj, hj) {
var ij = ja("metais", "Braço e ducha", d), jj = ja("canopla", "Flange de apoio", d, true), kj = ja("crivo", "Face do crivo", k), lj = ja("bicos", "Bicos do crivo", j);
var mj = 0.0479, nj = 0.34, oj = [0, -Math.cos(nj), Math.sin(nj)], pj = [0, -0.1137, 0.2237 - mj], qj = 0.066, rj = v(pj, x(oj, qj)), sj = hj.R, tj, uj;
Pb(jj.m, [0, 0, 0], [0, 0, 1], 0.026, 0.014, hj.R);
W(ij.m, [[0, 0, 0.006], [0, 0, rj[2] + oj[2] / oj[1] * -rj[1]], rj], 0.0105, hj.n + 2, { rc: 0.075, arco: hj.arco + 4, up: [1, 0, 0] });
T(ij.m, [[0.0105, -0.006], [0.0162, -0.004, 1], [0.0162, 0.012, 1], [0.0125, 0.014, 1], [0.0196, 0.019], [0.0245, 0.027], [0.0252, 0.034], [0.0215, 0.041, 1], [0.028, 0.048], [0.039, 0.0535], [0.0468, 0.057], [mj, 0.06, 1], [mj, 0.064, 1], [0.0445, qj, 1], [0.043, qj - 0.001]], sj, { c: rj, eixo: oj });
T(kj.m, [[0.043, -0.001], [0.043, 0.0012, 1], [0.012, 0.0022], [0, 0.0024]], sj, { c: pj, eixo: oj });
var vj = B(z(oj, [1, 0, 0])), wj = [[0.0105, 6], [0.022, 11], [0.0335, 17]];
if (hj.N > 12) wj.forEach(function (yj) {
if (hj.N <= 20) yj = [yj[0], Math.ceil(yj[1] / 2)];
for (tj = 0; tj < yj[1]; tj++) { var zj = b * tj / yj[1]; uj = w(pj, w(x([1, 0, 0], yj[0] * Math.cos(zj)), x(vj, yj[0] * Math.sin(zj)))); T(lj.m, [[0.0021, 0.0012], [0.0012, 0.0042]], 5, { c: uj, eixo: oj }); }
});
if (hj.N <= 12) T(lj.m, [[0.012, 0.002], [0.009, 0.0036]], 8, { c: pj, eixo: oj });
var xj = [ij, jj, kj, lj];
return dc(xj, gj.L, gj.H, gj.P);
}
function Fb(gj, hj) {
var ij = [gj[0]], jj, kj, lj;
for (jj = 0; jj < gj.length - 1; jj++) {
var mj = gj[Math.max(0, jj - 1)], nj = gj[jj], oj = gj[jj + 1], pj = gj[Math.min(gj.length - 1, jj + 2)], qj = Math.max(2, Math.ceil(A(v(oj, nj)) / hj));
for (kj = 1; kj <= qj; kj++) {
var rj = kj / qj, sj = rj * rj, tj = sj * rj, uj = [0, 0, 0];
for (lj = 0; lj < 3; lj++) uj[lj] = 0.5 * (2 * nj[lj] + (oj[lj] - mj[lj]) * rj + (2 * mj[lj] - 5 * nj[lj] + 4 * oj[lj] - pj[lj]) * sj + (3 * nj[lj] - mj[lj] - 3 * oj[lj] + pj[lj]) * tj);
ij.push(uj);
}
}
return ij;
}
var Gb = 0.42, Hb = 0.10;
function Ib(gj, hj) {
var ij = hj.m.v, jj = 0, kj; for (kj = 1; kj < ij.length; kj += 3) if (ij[kj] < jj) jj = ij[kj];
if (jj >= -Gb) return gj;
var lj = (Gb - Hb) / (-jj - Hb);
for (kj = 1; kj < ij.length; kj += 3) if (ij[kj] < -Hb) ij[kj] = -Hb + (ij[kj] + Hb) * lj;
return gj;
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
function Lb(gj, hj, ij, jj) {
var kj = [0, 0, ij], lj = [0, 0, 1];
function mj(oj, pj) { T(gj, [[oj, 0, 1], [oj, pj - 0.002, 1], [oj * 0.8, pj]], 16, { c: kj, eixo: lj }); }
function nj(oj, pj, qj, rj, sj) { fc(gj, -oj, oj, -pj, 0.010, ij + qj, ij + rj, null, sj); }
if (hj === "sq") { fc(gj, -0.012, 0.012, -0.012, 0.012, ij - 0.001, ij + 0.012, null, 0.001); nj(0.009, 0.069, 0.010, 0.018, 0.001); }
else if (hj === "edge") { mj(0.0125, 0.012); W(gj, [[0, 0, ij + 0.004], [0, 0, ij + 0.012], [0, -0.070, ij + 0.012]], 0.0085, jj.n, { rc: 0.010, arco: jj.arco, up: [1, 0, 0] }); }
else if (hj === "cross") Ad(gj, kj, lj, 0.034);
else if (hj === "epic") { mj(0.015, 0.012); Sb(gj, [[0, 0.006, ij + 0.010], [0, -0.012, ij + 0.015], [0, -0.038, ij + 0.015], [0, -0.060, ij + 0.011]], [[0.012, 0.006], [0.0115, 0.0055], [0.010, 0.005], [0.007, 0.004]], 10, 3); }
else if (hj === "kira") { fc(gj, -0.012, 0.012, -0.012, 0.012, ij - 0.001, ij + 0.010, null, 0.004); nj(0.010, 0.060, 0.008, 0.019, 0.002); }
else if (hj === "priori") { mj(0.015, 0.008); nj(0.014, 0.055, 0.004, 0.016, 0.008); }
else if (hj === "prov") { mj(0.0125, 0.018); de(gj, [0, 0, ij + 0.009], [1, 0, 0], 0.048); }
else if (hj === "astor") me(gj, kj, lj, 0.027, 0.030);
else if (hj === "match") { mj(0.011, 0.020); se(gj, kj, lj); }
else if (hj === "adhara") Ae(gj, kj, lj);
else if (hj === "stillo") { mj(0.012, 0.010); nj(0.008, 0.056, 0.008, 0.017, 0.001); }
else if (hj === "next") { fc(gj, -0.012, 0.012, -0.012, 0.012, ij - 0.001, ij + 0.008, null, 0.0015); nj(0.020, 0.045, 0.006, 0.018, 0.002); }
else if (hj === "city") rd(gj, kj, lj);
else if (hj === "loggica") { mj(0.0165, 0.032); Ob(gj, [0, 0, ij + 0.022], [0, -0.040, ij + 0.038], 0.0042, 8); }
else if (hj === "street") ad(gj, kj, lj);
else if (hj === "triplus") dd(gj, kj, lj);
else if (hj === "itapema") Kc(gj, kj, lj);
else if (hj === "delicatta") Mc(gj, kj, lj);
else if (hj === "riva") Oc(gj, kj, lj);
else if (hj === "inova") Qc(gj, kj, lj);
else if (hj === "trio") _e(gj, kj, lj);
else if (hj === "brilho") sc(gj, kj, lj);
else if (hj === "pertutti") qg(gj, kj, lj);
else if (hj === "fiesta") ng(gj, kj, lj);
}
function Mb(gj, hj) {
var ij = Jb[Math.round(gj.des)], jj = hj.R, kj = 0.125, lj = 0.036, mj;
var nj = ij.ouro ? l : d;
var oj = ja("metais", "Registro, suporte e gatilho", nj), pj = ja("flexivel", "Flexível", nj, true), qj = ja("crivo", "Crivo do gatilho", j), rj = ja("gatilho", ij.g === "a" ? "Gatilho (ABS)" : "Gatilho", ij.g === "a" ? f : nj);
var sj = -0.068, tj = 0.036, uj = -0.052;
if (ij.k) {
var vj = Math.max(0.030, gj.P - Kb[ij.k]);
tj = Math.min(0.036, vj - 0.012);
if (ij.c === "q") fc(oj.m, -ij.cs / 2, ij.cs / 2, -(ij.ch || ij.cs) / 2, (ij.ch || ij.cs) / 2, 0, 0.012, null, ij.ch ? 0.010 : 0.002);
else Pb(oj.m, [0, 0, 0], [0, 0, 1], ij.cs / 2, 0.014, jj);
Ob(oj.m, [0, 0, 0.010], [0, 0, vj + 0.002], 0.0132, hj.n + 4);
if (ij.der) T(oj.m, [[0.0095, 0], [0.0095, 0.016, 1], [0.0115, 0.017, 1], [0.0115, 0.027, 1], [0.008, 0.028]], hj.n + 2, { c: [0, 0.006, tj], eixo: [0, 1, 0] });
T(oj.m, [[0.0105, 0], [0.0095, 0.022], [0.0095, 0.030, 1], [0.0112, 0.032, 1], [0.0112, 0.044, 1], [0.0085, 0.046]], hj.n + 2, { c: [0, -0.008, tj], eixo: [0, -1, 0] });
Lb(oj.m, ij.k, vj, hj);
} else {
tj = 0.030; uj = -0.040;
Pb(oj.m, [0, 0, 0], [0, 0, 1], ij.cs / 2, 0.012, jj);
W(oj.m, [[0, 0, 0.008], [0, 0, tj], [0, uj, tj]], 0.011, hj.n + 2, { rc: 0.012, arco: hj.arco + 1, up: [1, 0, 0] });
T(oj.m, [[0.0112, 0], [0.0112, 0.012, 1], [0.0085, 0.014]], hj.n + 2, { c: [0, uj, tj], eixo: [0, -1, 0] });
}
T(oj.m, [[0.0155, 0, 1], [0.0168, 0.0015], [0.0168, 0.005, 1], [0.009, 0.010], [0.0085, lj - 0.012]], hj.n + 6, { c: [kj, -0.018, 0], eixo: [0, 0, 1] });
T(oj.m, [[0.0135, 0, 1], [0.0172, 0.002, 1], [0.0172, 0.020, 1], [0.0135, 0.022, 1]], hj.n + 6, { c: [kj, -0.029, lj] });
var wj, xj, yj, zj, Aj, Bj = rj.m.v.length, Cj = qj.m.v.length, Dj;
if (ij.g === "m") {
var Ej = ij.gh / 0.138;
T(rj.m, [[0.0072, 0, 1], [0.0092, 0.003, 1], [0.0092, 0.014, 1], [0.0122, 0.018], [0.0118, 0.058], [0.0112, 0.096], [0.0122, 0.118], [0.0118, 0.126]], hj.n + 6, { c: [kj, sj, lj] });
wj = B([0, 0.28, 1]); xj = [kj, 0.064, lj - 0.008];
T(rj.m, [[0.0075, 0], [0.0128, 0.004], [0.0142, 0.014], [0.0158, 0.030], [0.0172, 0.040, 1], [0.0172, 0.045, 1], [0.0142, 0.046, 1], [0.0135, 0.0448]], hj.n + 6, { c: xj, eixo: wj });
yj = w(xj, x(wj, 0.0448)); zj = B(z(wj, [1, 0, 0]));
T(qj.m, [[0.0135, 0], [0.0135, 0.0008, 1], [0, 0.0016]], hj.n + 6, { c: yj, eixo: wj });
Sb(rj.m, [[kj, 0.060, lj + 0.020], [kj, 0.052, lj + 0.029], [kj, 0.034, lj + 0.0305], [kj, 0.012, lj + 0.027], [kj, 0.000, lj + 0.0215]],
[[0.0062, 0.004], [0.0058, 0.0034], [0.0052, 0.0028], [0.0048, 0.0026], [0.0028, 0.0016]], hj.N > 20 ? 10 : 6, 2.6);
for (mj = Bj + 1; mj < rj.m.v.length; mj += 3) rj.m.v[mj] = sj + (rj.m.v[mj] - sj) * Ej;
for (mj = Cj + 1; mj < qj.m.v.length; mj += 3) qj.m.v[mj] = sj + (qj.m.v[mj] - sj) * Ej;
} else {
var Fj = sj + ij.gh - 0.0145;
T(oj.m, [[0.0085, 0, 1], [0.0112, 0.002, 1], [0.0112, 0.010, 1], [0.0095, 0.011]], hj.n + 4, { c: [kj, sj - 0.004, lj] });
T(rj.m, [[0.0105, 0.006, 1], [0.012, 0.012], [0.012, ij.gh - 0.030], [0.0128, ij.gh - 0.018]], hj.n + 6, { c: [kj, sj, lj] });
wj = B([0, 0.12, 1]); xj = [kj, Fj - 0.002, lj - 0.020];
T(rj.m, [[0.009, 0], [0.0135, 0.006, 1], [0.0128, 0.026], [0.0142, 0.040], [0.0142, 0.058, 1], [0.012, 0.059, 1], [0.0115, 0.0575]], hj.n + 6, { c: xj, eixo: wj });
yj = w(xj, x(wj, 0.0578));
T(qj.m, [[0.0114, 0], [0.0114, 0.0008, 1], [0, 0.0016]], hj.n + 6, { c: yj, eixo: wj });
Sb(rj.m, [[kj, Fj - 0.010, lj + 0.012], [kj, Fj - 0.022, lj + 0.022], [kj, Fj - 0.040, lj + 0.022], [kj, Fj - 0.050, lj + 0.015]],
[[0.0058, 0.0034], [0.0052, 0.003], [0.0048, 0.0026], [0.0028, 0.0016]], hj.N > 20 ? 10 : 6, 2.6);
zj = B(z(wj, [1, 0, 0]));
}
if (hj.N > 20) for (mj = 0; mj < 13; mj++) {
var Gj = mj === 0 ? 0 : (mj < 5 ? 0.0042 : 0.0082), Hj = mj < 5 ? b * mj / 4 : b * (mj - 4) / 9;
Aj = w(yj, w([Gj * Math.cos(Hj), 0, 0], x(zj, Gj * Math.sin(Hj))));
if (ij.g === "m") Aj[1] = sj + (Aj[1] - sj) * (ij.gh / 0.138);
T(oj.m, [[0.0014, 0.0006], [0.0006, 0.0028]], 5, { c: Aj, eixo: wj });
}
var Ij = Fb([[0, uj, tj], [-0.006, -0.16, 0.040], [-0.012, -0.30, 0.046], [0.035, -0.405, 0.050], [0.115, -0.40, 0.050], [0.168, -0.30, 0.046], [0.160, -0.17, 0.040], [kj, sj, lj]],
hj.N > 20 ? 0.0105 : (hj.N > 12 ? 0.022 : 0.045));
W(pj.m, Ij, 0.0068, 6, { rc: 0, up: [0, 0, 1], raio: function (Kj) { return hj.N > 20 && Kj % 2 ? 0.0050 : 0.0074; } });
T(pj.m, [[0.0085, 0], [0.0085, 0.016, 1], [0.0068, 0.018]], hj.n, { c: [0, uj, tj], eixo: [0, -1, 0] });
var Jj = [oj, rj, pj]; if (qj.m.f.length) Jj.splice(1, 0, qj);
return Ib(dc(Jj, gj.W, gj.H, gj.P), pj);
}
function Nb(gj, hj) {
var ij = ja("metais", "Registro, suporte e gatilho", d), jj = ja("flexivel", "Flexível", d, true), kj = ja("crivo", "Crivo do gatilho", j), lj = ja("gatilho", "Gatilho (ABS)", f);
if (Math.round(u(gj.des, 0)) > 0) return Mb(gj, hj);
var mj = 0.125, nj = 0.036, oj = hj.R;
Pb(ij.m, [0, 0, 0], [0, 0, 1], 0.026, 0.012, oj);
Ob(ij.m, [0, 0, 0.010], [0, 0, 0.060], 0.0132, hj.n + 4);
T(ij.m, [[0.0132, 0], [0.0152, 0.0015, 1], [0.0152, 0.008, 1], [0.0105, 0.010, 1], [0.0062, 0.013]], hj.n + 4, { c: [0, 0, 0.053], eixo: [0, 0, 1] });
Rb(ij.m, [0, 0, 0.0745], [0, 0, 1], 0.028, hj, Math.PI / 2);
T(ij.m, [[0.0105, 0], [0.0095, 0.022], [0.0095, 0.03, 1], [0.0112, 0.032, 1], [0.0112, 0.044, 1], [0.0085, 0.046]], hj.n + 2, { c: [0, -0.008, 0.036], eixo: [0, -1, 0] });
T(ij.m, [[0.0155, 0, 1], [0.0168, 0.0015], [0.0168, 0.005, 1], [0.009, 0.010], [0.0085, nj - 0.012]], hj.n + 6, { c: [mj, -0.018, 0], eixo: [0, 0, 1] });
T(ij.m, [[0.0135, 0, 1], [0.0172, 0.002, 1], [0.0172, 0.020, 1], [0.0135, 0.022, 1]], hj.n + 6, { c: [mj, -0.029, nj] });
T(lj.m, [[0.0072, 0, 1], [0.0092, 0.003, 1], [0.0092, 0.014, 1], [0.0122, 0.018], [0.0118, 0.058], [0.0112, 0.096], [0.0122, 0.118], [0.0118, 0.126]], hj.n + 6, { c: [mj, -0.068, nj] });
var pj = B([0, 0.28, 1]), qj = [mj, 0.064, nj - 0.008];
T(lj.m, [[0.0075, 0], [0.0128, 0.004], [0.0142, 0.014], [0.0158, 0.030], [0.0172, 0.040, 1], [0.0172, 0.045, 1], [0.0142, 0.046, 1], [0.0135, 0.0448]], hj.n + 6, { c: qj, eixo: pj });
var rj = w(qj, x(pj, 0.0448)), sj = B(z(pj, [1, 0, 0])), tj, uj;
T(kj.m, [[0.0135, 0], [0.0135, 0.0008, 1], [0, 0.0016]], hj.n + 6, { c: rj, eixo: pj });
if (hj.N > 20) for (tj = 0; tj < 13; tj++) {
var vj = tj === 0 ? 0 : (tj < 5 ? 0.0048 : 0.0094), wj = tj < 5 ? b * tj / 4 : b * (tj - 4) / 9;
uj = w(rj, w([vj * Math.cos(wj), 0, 0], x(sj, vj * Math.sin(wj))));
T(ij.m, [[0.0015, 0.0006], [0.0006, 0.0028]], 5, { c: uj, eixo: pj });
}
Sb(lj.m, [[mj, 0.060, nj + 0.020], [mj, 0.052, nj + 0.029], [mj, 0.034, nj + 0.0305], [mj, 0.012, nj + 0.027], [mj, 0.000, nj + 0.0215]],
[[0.0062, 0.004], [0.0058, 0.0034], [0.0052, 0.0028], [0.0048, 0.0026], [0.0028, 0.0016]], hj.N > 20 ? 10 : 6, 2.6);
var xj = Fb([[0, -0.052, 0.036], [-0.006, -0.16, 0.040], [-0.012, -0.30, 0.046], [0.035, -0.405, 0.050], [0.115, -0.40, 0.050], [0.168, -0.30, 0.046], [0.160, -0.17, 0.040], [mj, -0.068, nj]],
hj.N > 20 ? 0.0105 : (hj.N > 12 ? 0.022 : 0.045));
W(jj.m, xj, 0.0068, 6, { rc: 0, up: [0, 0, 1], raio: function (zj) { return hj.N > 20 && zj % 2 ? 0.0050 : 0.0074; } });
T(jj.m, [[0.0085, 0], [0.0085, 0.016, 1], [0.0068, 0.018]], hj.n, { c: [0, -0.052, 0.036], eixo: [0, -1, 0] });
var yj = [ij, lj, jj]; if (kj.m.f.length) yj.splice(1, 0, kj);
return Ib(dc(yj, gj.W, gj.H, gj.P), jj);
}
function Ob(gj, hj, ij, jj, kj) {
var lj = v(ij, hj), mj = A(lj), nj = Math.min(jj * 0.22, mj * 0.2);
return T(gj, [[jj - nj, 0, 1], [jj, nj, 1], [jj, mj - nj, 1], [jj - nj, mj, 1]], kj, { c: hj, eixo: lj });
}
function Pb(gj, hj, ij, jj, kj, lj) {
return T(gj, [[jj * 0.95, 0, 1], [jj, 0.0016], [jj * 0.98, 0.0038, 1], [jj * 0.83, kj * 0.62], [jj * 0.62, kj * 0.96], [jj * 0.46, kj, 1]], lj, { c: hj, eixo: ij });
}
function Qb(gj, hj, ij, jj, kj) {
return T(gj, [[ij * 0.95, 0, 1], [ij, 0.0048, 1], [ij * 0.9, jj * 0.3], [ij * 0.7, jj * 0.66], [ij * 0.56, jj * 0.9, 1], [ij * 0.46, jj, 1]], kj.R, { c: hj });
}
function Rb(gj, hj, ij, jj, kj, lj) {
var mj = B(ij), nj = S(mj), oj = nj[0], pj = nj[1], qj = kj.N > 20 ? 8 : (kj.N > 12 ? 6 : 4), rj, sj, tj;
T(gj, [[0.0078, -0.0085, 1], [0.0098, -0.0065], [0.0104, 0.004], [0.0086, 0.008], [0, 0.011]], kj.N > 20 ? 16 : (kj.N > 12 ? 12 : 8), { c: hj, eixo: mj });
var uj = [[0.007, 0.0080, 0.0056, 0, 0], [jj * 0.52, 0.0062, 0.0046, 0.07, -0.0003], [jj * 0.82, 0.0066, 0.0043, 0.14, 0.0004], [jj * 0.96, 0.0070, 0.0042, 0.18, 0.0018], [jj * 1.02, 0.0038, 0.0026, 0.19, 0.0028]];
for (rj = 0; rj < 3; rj++) {
var vj = [];
for (sj = 0; sj < uj.length; sj++) {
var wj = uj[sj], xj = (lj || 0) + b * rj / 3 + wj[3], yj = w(x(oj, Math.cos(xj)), x(pj, Math.sin(xj))), zj = z(mj, yj), Aj = [];
for (tj = 0; tj < qj; tj++) {
var Bj = b * tj / qj;
Aj.push(w(w(w(hj, x(yj, wj[0])), x(zj, wj[1] * Math.cos(Bj))), x(mj, wj[4] + wj[2] * Math.sin(Bj))));
}
vj.push(Aj);
}
L(gj, vj);
}
return gj;
}
function Sb(gj, hj, ij, jj, kj) {
var lj = [], mj, nj, oj = 2 / (kj || 2);
for (mj = 0; mj < hj.length; mj++) {
var pj = B(v(hj[Math.min(mj + 1, hj.length - 1)], hj[Math.max(mj - 1, 0)])), qj = z(pj, [1, 0, 0]), rj = [];
for (nj = 0; nj < jj; nj++) {
var sj = b * nj / jj, tj = Math.cos(sj), uj = Math.sin(sj);
rj.push(w(w(hj[mj], [ij[mj][0] * s(tj) * Math.pow(Math.abs(tj), oj), 0, 0]), x(qj, ij[mj][1] * s(uj) * Math.pow(Math.abs(uj), oj))));
}
lj.push(rj);
}
return L(gj, lj);
}
function Tb(gj, hj, ij, jj, kj, lj, mj, nj, oj, pj, qj) {
var rj = [[hj, ij, jj]], sj = pj.N > 20 ? 11 : (pj.N > 12 ? 8 : 6), tj, uj;
for (tj = 0; tj <= sj; tj++) { uj = Math.PI - (Math.PI - 0.12) * tj / sj; rj.push([hj, kj + mj * Math.sin(uj), jj + lj + lj * Math.cos(uj)]); }
var vj = rj[rj.length - 1], wj = B([0, -1, 0.2]), xj = 0.02, yj = nj + xj * 0.98;
var zj = vj[1] > yj ? w(vj, x(wj, (vj[1] - yj) / -wj[1])) : vj;
rj.push(zj);
W(gj, rj, oj, pj.N > 20 ? 14 : (pj.N > 12 ? 10 : 6), { rc: 0, up: [1, 0, 0] });
if (qj) T(gj, [[oj * 0.7, 0], [oj * 0.7, 0.0035]], pj.n, { c: zj, eixo: wj });
var Aj = qj ? w(zj, x(wj, 0.0035)) : zj;
T(gj, [[oj * 1.02, 0, 1], [oj * 1.18, 0.0014, 1], [oj * 1.18, xj * 0.64], [oj * 1.05, xj * 0.69, 1], [oj * 1.18, xj * 0.74], [oj * 1.18, xj, 1], [oj * 0.66, xj - 0.0022, 1]], pj.n + 6, { c: Aj, eixo: wj });
return [Aj[2] + wj[2] * xj, Aj[1] + wj[1] * xj];
}
function Ub(gj, hj, ij, jj) {
T(gj, [[0.0126, 0.004], [0.0112, 0.014, 1], [0.0098, 0.024, 1], [0.0064, 0.026, 1], [0.0064, ij - 0.017, 1], [0.0088, ij - 0.0155, 1], [0.0088, ij - 0.003, 1]], jj.n + 2, { c: hj });
return gj;
}
function Vb(gj, hj) {
var ij = gj[0].m, jj = ja("espigao", "Bico para mangueira", f);
Pb(ij, [0, 0, 0], [0, 0, 1], 0.026, 0.012, hj.R);
Ob(ij, [0, 0, 0.010], [0, 0, 0.052], 0.0112, hj.n + 2);
T(ij, [[0.0112, 0], [0.0132, 0.001, 1], [0.0132, 0.006, 1], [0.0112, 0.007]], hj.n, { c: [0, 0, 0.014], eixo: [0, 0, 1] });
T(ij, [[0.0112, 0], [0.0146, 0.008], [0.0150, 0.016], [0.0122, 0.028]], hj.n + 2, { c: [0, 0, 0.048], eixo: [0, 0, 1] });
Ub(ij, [0, 0, 0.062], 0.057, hj);
Rb(ij, [0, 0.060, 0.062], [0, 1, 0], 0.0285, hj, Math.PI / 2);
var kj = B([0, -1, 0.24]), lj = [0, -0.020, 0.0915];
W(ij, [[0, 0, 0.070], [0, -0.001, 0.081], [0, -0.008, 0.0885], lj], 0.0108, hj.n, { rc: 0.012, arco: hj.kv, up: [1, 0, 0] });
T(ij, [[0.0122, 0, 1], [0.0165, 0.0022, 1], [0.0165, 0.0095, 1], [0.0134, 0.0115, 1], [0.0105, 0.012]], hj.n + 6, { c: w(lj, x(kj, -0.001)), eixo: kj });
[-1, 1].forEach(function (mj) { var nj = w(lj, x(kj, 0.005)); Q(ij, { x0: mj > 0 ? 0.015 : -0.0205, x1: mj > 0 ? 0.0205 : -0.015, y0: nj[1] - 0.0035, y1: nj[1] + 0.0035, z0: nj[2] - 0.0045, z1: nj[2] + 0.0045, r: 0, rad: 0.002 }, { k: 1, kv: 0 }); });
T(jj.m, [[0.0062, 0, 1], [0.0062, 0.008, 1], [0.0078, 0.010, 1], [0.0062, 0.0125, 1], [0.0075, 0.0145, 1], [0.0062, 0.018, 1], [0.0052, 0.022]], Math.max(8, hj.n - 4), { c: w(lj, x(kj, 0.010)), eixo: kj });
gj.push(jj);
}
function Wb(gj, hj) {
Pb(gj, [0, 0, 0], [0, 0, 1], 0.026, 0.012, hj.R);
Ob(gj, [0, 0, 0.010], [0, 0, 0.098], 0.0108, hj.n + 2);
T(gj, [[0.0108, 0, 1], [0.0128, 0.001, 1], [0.0128, 0.007, 1], [0.0108, 0.008, 1]], hj.n + 2, { c: [0, 0, 0.013], eixo: [0, 0, 1] });
T(gj, [[0.0108, 0], [0.0142, 0.008], [0.0144, 0.016], [0.0115, 0.028]], hj.N > 20 ? 20 : hj.n + 2, { c: [0, 0, 0.087], eixo: [0, 0, 1] });
Ub(gj, [0, 0, 0.101], 0.062, hj);
Rb(gj, [0, 0.0645, 0.101], [0, 1, 0], 0.0285, hj, Math.PI / 2);
Sb(gj, [[0, 0, 0.108], [0, -0.0004, 0.120], [0, -0.0026, 0.1305], [0, -0.0072, 0.1385], [0, -0.0138, 0.1428], [0, -0.0224, 0.1432]],
[[0.0108, 0.0108], [0.0106, 0.0106], [0.0101, 0.0101], [0.0093, 0.0093], [0.0085, 0.0085], [0.0082, 0.0082]], hj.N > 20 ? 16 : (hj.N > 12 ? 10 : 8));
}
function Xb(gj, hj) {
T(gj, [[0.022, 0, 1], [0.0236, 0.0018], [0.0236, 0.0042, 1], [0.0212, 0.0072], [0.0186, 0.018], [0.0172, 0.032], [0.0168, 0.044], [0.0152, 0.052, 1], [0.0096, 0.055, 1], [0.0072, 0.058, 1], [0.0072, 0.068]], hj.R, { c: [0, 0, 0] });
Rb(gj, [0, 0.072, 0], [0, 1, 0], 0.030, hj, -Math.PI / 6);
Sb(gj, [[0, 0.026, 0.004], [0, 0.0285, 0.018], [0, 0.033, 0.034], [0, 0.040, 0.062], [0, 0.047, 0.090], [0, 0.050, 0.108], [0, 0.0495, 0.116], [0, 0.0485, 0.119]],
[[0.0145, 0.017], [0.0142, 0.0148], [0.013, 0.0118], [0.012, 0.0096], [0.0126, 0.0092], [0.0132, 0.0094], [0.0128, 0.0088], [0.0112, 0.0074]], hj.N > 20 ? 14 : 8, 3.2);
T(gj, [[0.0078, 0], [0.0078, 0.004], [0.006, 0.0045]], hj.n, { c: [0, 0.046, 0.107], eixo: [0, -1, 0.14] });
}
function Yb(gj, hj, ij, jj, kj) {
var lj = hj[0], mj = hj[1], nj = hj[2], oj = ij / 0.21;
T(gj, [[0.0118, 0, 1], [0.0128, 0.0015], [0.0128, 0.006, 1], [0.0098, 0.0078]], kj.n + 2, { c: [lj, mj + 0.032 * oj, nj] });
Tb(gj, lj, mj + 0.03 * oj, nj, mj + 0.134 * oj, jj / 2 - 0.0015, 0.066 * oj, mj + 0.1315 * oj, 0.0094, kj, false);
}
function Zb(gj, hj) {
var ij = B([1, 1, 0]);
Qb(gj, [0, 0, 0], 0.0236, 0.037, hj);
Yb(gj, [0, 0, 0], 0.21, 0.141, hj);
Ob(gj, [0.004, 0.019, 0], w([0.004, 0.019, 0], x(ij, 0.044)), 0.0112, hj.n + 2);
T(gj, [[0.0098, 0, 1], [0.0128, 0.0012, 1], [0.0128, 0.008, 1], [0.0094, 0.0095]], hj.n + 2, { c: w([0.004, 0.019, 0], x(ij, 0.036)), eixo: ij });
Ob(gj, w([0.004, 0.019, 0], x(ij, 0.044)), w([0.004, 0.019, 0], x(ij, 0.060)), 0.0062, hj.n);
Rb(gj, w([0.004, 0.019, 0], x(ij, 0.064)), ij, 0.030, hj, -Math.PI / 6);
}
function _b(gj, hj, ij, jj, kj, lj) {
Ob(gj, [hj, ij, jj], [hj + kj * 0.014, ij, jj], 0.0122, lj.n + 4);
T(gj, [[0.0058, 0, 1], [0.0052, 0.012], [0.0052, 0.070], [0.0056, 0.073], [0.004, 0.076], [0, 0.077]], lj.n, { c: [hj + kj * 0.007, ij, jj] });
}
function $b(gj, hj, ij, jj) {
T(gj, [[0.025, 0, 1], [0.026, 0.0012], [0.026, 0.0072], [0.025, 0.0085, 1], [0.0135, 0.0088, 1], [0.0128, 0.012]], jj.R, { c: [hj, 0, 0] });
Ob(gj, [hj, 0.010, 0], [hj, ij - 0.008, 0], 0.0122, jj.n + 4);
}
function ac(gj, hj) {
$b(gj, 0, 0.053, hj);
Ob(gj, [-0.024, 0.053, 0], [0.050, 0.053, 0], 0.0158, hj.n + 6);
Ob(gj, [0.0475, 0.053, 0], [0.056, 0.053, 0], 0.0132, hj.n + 4);
_b(gj, 0.056, 0.053, 0, 1, hj);
T(gj, [[0.0122, 0, 1], [0.0122, 0.012, 1], [0.0102, 0.014]], hj.n + 4, { c: [0, 0.064, 0] });
Tb(gj, 0, 0.062, 0, 0.240, 0.101, 0.097, 0.216, 0.0102, hj, true);
}
function bc(gj, hj) {
T(gj, [[0.029, 0, 1], [0.030, 0.0012], [0.030, 0.0072], [0.029, 0.0085, 1], [0.0145, 0.0088]], hj.R, { c: [0, 0, 0], eixo: [0, 0, 1] });
Ob(gj, [0, 0, 0.007], [0, 0, 0.032], 0.0135, hj.n + 4);
Ob(gj, [-0.024, 0, 0.040], [0.058, 0, 0.040], 0.0158, hj.n + 6);
_b(gj, 0.058, 0, 0.040, 1, hj);
Tb(gj, 0, 0.006, 0.040, 0.187, 0.102, 0.097, 0.164, 0.0102, hj, true);
}
function cc(gj, hj) {
T(gj, [[0.0235, 0, 1], [0.025, 0.0018], [0.025, 0.005, 1], [0.0196, 0.009, 1], [0.0186, 0.070], [0.0205, 0.074, 1], [0.0205, 0.084, 1], [0.016, 0.0855]], hj.R, { c: [0, 0, 0] });
T(gj, [[0.0158, 0.085], [0.0158, 0.096], [0.014, 0.1005], [0.008, 0.103], [0, 0.1035]], hj.R, { c: [0, 0, 0] });
Sb(gj, [[0, 0.046, 0.012], [0, 0.053, 0.035], [0, 0.063, 0.068], [0, 0.066, 0.090], [0, 0.0635, 0.103], [0, 0.0605, 0.106]],
[[0.0128, 0.015], [0.012, 0.0118], [0.0105, 0.0095], [0.0105, 0.0092], [0.0102, 0.0084], [0.0062, 0.005]], hj.N > 20 ? 14 : 8, 2.3);
T(gj, [[0.0072, 0], [0.0072, 0.006], [0.0055, 0.0065]], hj.n, { c: [0, 0.060, 0.094], eixo: [0, -1, 0.1] });
}
function dc(gj, hj, ij, jj) {
var kj = gj.filter(function (qj) { return !qj.acessorio; }), lj = [1e9, 1e9, 1e9], mj = [-1e9, -1e9, -1e9], nj, oj;
kj.forEach(function (qj) { for (oj = 0; oj < qj.m.v.length; oj++) { nj = oj % 3; if (qj.m.v[oj] < lj[nj]) lj[nj] = qj.m.v[oj]; if (qj.m.v[oj] > mj[nj]) mj[nj] = qj.m.v[oj]; } });
var pj = [hj / (mj[0] - lj[0]), ij / (mj[1] - lj[1]), jj / (mj[2] - lj[2])];
gj.forEach(function (qj) { for (oj = 0; oj < qj.m.v.length; oj++) qj.m.v[oj] *= pj[oj % 3]; });
return gj;
}
function ec(gj, hj) {
var ij = B([0, 1, 1]), jj, kj, lj = hj.N > 20 ? 20 : (hj.N > 12 ? 14 : 10);
function mj(uj) { return [0, ij[1] * uj, ij[2] * uj]; }
var nj = [[0, 0.023, 0.0285, -0.0025], [0.012, 0.0222, 0.0252, 0.0095], [0.03, 0.0212, 0.0216, 0.029], [0.055, 0.0205, 0.0196, 0.055], [0.078, 0.0196, 0.0186, 0.079]], oj = [];
for (jj = 0; jj < nj.length; jj++) {
var pj = nj[jj], qj = jj === 0 ? 0 : (jj === 1 ? 0.6 : 1), rj = [], sj;
for (sj = 0; sj < lj; sj++) {
kj = b * sj / lj;
var tj = b / 8 * qj;
rj.push([pj[1] * Math.cos(kj), pj[0] - pj[2] * Math.sin(kj) * Math.sin(tj), pj[3] + pj[2] * Math.sin(kj) * Math.cos(tj)]);
}
oj.push(rj);
}
L(gj, oj);
T(gj, [[0.019, 0, 1], [0.019, 0.007, 1], [0.0132, 0.008, 1], [0.0132, 0.016, 1], [0.018, 0.017, 1], [0.018, 0.027], [0.0155, 0.029], [0, 0.0295]], hj.R, { c: mj(0.109), eixo: ij });
Sb(gj, [[0, 0.062, 0.062], [0, 0.066, 0.085], [0, 0.064, 0.108], [0, 0.0605, 0.125], [0, 0.0585, 0.135]],
[[0.015, 0.0135], [0.0142, 0.0118], [0.0135, 0.0095], [0.012, 0.0072], [0.008, 0.0045]], hj.N > 20 ? 14 : 8, 2.3);
T(gj, [[0.0078, 0, 1], [0.0078, 0.0085, 1], [0.0055, 0.0095]], hj.n + 4, { c: [0, 0.0555, 0.1125], eixo: [0, -1, 0.36] });
}
function fc(gj, hj, ij, jj, kj, lj, mj, nj, oj) { return Q(gj, { x0: hj, x1: ij, y0: jj, y1: kj, z0: lj, z1: mj, r: 0.0012, rad: oj != null ? oj : 0.002 }, { k: 2, kv: 1 }); }
function gc(gj, hj, ij, jj) { return Sb(gj, hj, hj.map(function () { return [ij / 2, jj / 2]; }), 12, 9); }
function hc(gj, hj, ij, jj, kj, lj, mj) {
var nj = [[0, 0, hj], [0, 0, (hj + ij) / 2], [0, 0, ij]], oj, pj;
for (oj = 1; oj <= 7; oj++) { pj = (Math.PI / 2 - 0.21) * oj / 7; nj.push([0, kj * (1 - Math.cos(pj)) / (1 - Math.cos(Math.PI / 2 - 0.21)), ij + (jj - ij) * Math.sin(pj) / Math.sin(Math.PI / 2 - 0.21)]); }
return gc(gj, nj, lj, mj);
}
function ic(gj, hj, ij, jj, kj) {
var lj = C(), mj = gj.v.length / 3, nj = gj.f.length, oj;
kj(lj);
for (oj = 0; oj < lj.v.length; oj += 3) gj.v.push(ij + hj * lj.v[oj + 2], lj.v[oj + 1], jj + lj.v[oj]);
for (oj = 0; oj < lj.f.length; oj++) gj.f.push(lj.f[oj] + mj);
J(gj, nj);
}
function jc(gj) {
fc(gj, -0.036, 0.036, -0.025, 0.025, 0, 0.014, null);
fc(gj, -0.0275, 0.0275, -0.016, 0.018, 0.012, 0.070, null);
fc(gj, -0.022, 0.022, -0.008, 0.009, 0.068, 0.084, null);
hc(gj, 0.082, 0.140, 0.2395, -0.076, 0.035, 0.010);
fc(gj, 0.026, 0.050, -0.009, 0.009, 0.024, 0.044, null);
fc(gj, 0.046, 0.055, -0.011, 0.011, 0.022, 0.105, null);
}
function kc(gj) {
[-1, 0, 1].forEach(function (hj) { fc(gj, hj * 0.1 - 0.0295, hj * 0.1 + 0.0295, -0.0295, 0.0295, 0, 0.014, null); });
fc(gj, -0.020, 0.020, -0.012, 0.012, 0.012, 0.046, null);
hc(gj, 0.044, 0.130, 0.2455, -0.079, 0.035, 0.010);
[-1, 1].forEach(function (hj) {
fc(gj, hj * 0.1 - 0.012, hj * 0.1 + 0.012, -0.012, 0.012, 0.012, 0.080, null);
fc(gj, Math.min(hj * 0.088, hj * 0.166), Math.max(hj * 0.088, hj * 0.166), -0.012, 0.012, 0.078, 0.090, null);
});
}
function lc(gj, hj) {
fc(gj, hj - 0.0255, hj + 0.0255, 0, 0.010, -0.0275, 0.0275, null, 0.012);
fc(gj, hj - 0.0215, hj + 0.0215, 0.008, 0.015, -0.0225, 0.0225, null, 0.010);
}
function mc(gj, hj, ij) {
var jj = function (kj) { return hj * kj; };
Sb(gj, [[0, 0.012, 0], [0, jj(0.25), -0.001], [0, jj(0.48), 0.001], [0, jj(0.68), 0.009], [0, jj(0.82), 0.029], [0, jj(0.895), 0.057], [0, jj(0.925), ij * 0.68], [0, jj(0.915), ij * 0.86], [0, jj(0.895), ij - 0.004]],
[[0.018, 0.019], [0.0155, 0.0165], [0.0148, 0.0152], [0.015, 0.0145], [0.0155, 0.013], [0.0165, 0.012], [0.018, 0.0125], [0.019, 0.0135], [0.0165, 0.0115]], 14, 3.2);
T(gj, [[0.0085, 0], [0.0085, 0.008], [0.006, 0.0085]], 12, { c: [0, jj(0.875), ij - 0.0157], eixo: [0, -1, 0.17] });
}
function nc(gj) {
[-1, 1].forEach(function (hj) {
lc(gj, hj * 0.1);
ic(gj, hj, hj * 0.1, 0, function (ij) {
Sb(ij, [[0, 0.012, 0], [0, 0.034, 0], [0, 0.052, 0.004], [0, 0.064, 0.018], [0, 0.072, 0.040], [0, 0.078, 0.060], [0, 0.079, 0.06475]],
[[0.014, 0.015], [0.0115, 0.012], [0.0115, 0.0115], [0.013, 0.0095], [0.0125, 0.0075], [0.0105, 0.0065], [0.007, 0.004]], 10, 3);
});
});
lc(gj, 0); mc(gj, 0.210, 0.1414);
}
function oc(gj) {
lc(gj, 0); mc(gj, 0.191, 0.1405);
T(gj, [[0.0145, 0, 1], [0.0135, 0.064, 1], [0.010, 0.070]], 16, { c: [0, 0.120, -0.006], eixo: [0, 1, 0.09] });
Sb(gj, [[0, 0.190, -0.018], [0, 0.194, 0.002], [0, 0.197, 0.030], [0, 0.202, 0.058], [0, 0.210, 0.084], [0, 0.2165, 0.104]],
[[0.010, 0.0035], [0.015, 0.0065], [0.0105, 0.0048], [0.0115, 0.0042], [0.0165, 0.0042], [0.0185, 0.0034]], 10, 3);
}
function pc(gj, hj) {
var ij = [[0, 0.095, 0], [0, 0.200, 0]], jj, kj, lj = 0.104;
T(gj, [[0.0275, 0, 1], [0.028, 0.004], [0.0245, 0.045], [0.022, 0.080], [0.0195, 0.100, 1], [0.015, 0.110]], 20, { c: [0, 0, 0] });
Ob(gj, [0.010, 0.062, 0], [0.052, 0.062, 0], 0.0185, 16);
T(gj, [[0.0085, 0, 1], [0.0065, 0.030], [0.008, 0.100], [0.0105, 0.128, 1], [0.008, 0.133]], 12, { c: [0.058, 0.060, 0], eixo: [0.12, 1, 0] });
for (jj = 0; jj <= 10; jj++) { kj = Math.PI - (Math.PI - 0.16) * jj / 10; ij.push([0, 0.343 + lj * Math.sin(kj), lj + lj * Math.cos(kj)]); }
ij.push([0, 0.320, 2 * lj + 0.006]);
W(gj, ij, 0.0142, 14, { rc: 0, up: [1, 0, 0] });
T(gj, [[0.0142, 0, 1], [0.0165, 0.006], [0.0175, 0.050], [0.0235, 0.072, 1], [0.0235, 0.083, 1], [0.018, 0.086]], 18, { c: [0, 0.320, 2 * lj + 0.006], eixo: [0, -1, 0.17] });
var mj = ja("botao", "Botão do jato", "Preto"); fc(mj.m, -0.007, 0.007, 0.262, 0.296, 2 * lj + 0.0245, 2 * lj + 0.032, null, 0.005); hj.push(mj);
}
function qc(gj) {
var hj = [[0, 0.004, 0.078], [0, 0.154, 0.078]], ij, jj, kj = 0.0815;
[-1, 1].forEach(function (lj) {
T(gj, [[0.026, 0, 1], [0.026, 0.039, 1], [0.022, 0.041]], 20, { c: [lj * 0.1, 0, 0], eixo: [0, 0, 1] });
Ob(gj, [lj * 0.1, 0, 0.038], [lj * 0.1, 0, 0.092], 0.015, 14);
Ob(gj, [lj * 0.1, 0, 0.090], [lj * 0.1, 0, 0.122], 0.007, 10);
Ob(gj, [lj * 0.1, 0, 0.120], [lj * 0.1, 0, 0.136], 0.010, 12);
for (ij = 0; ij < 3; ij++) { jj = Math.PI / 2 + b * ij / 3 * 1; Ob(gj, [lj * 0.1, 0, 0.130], [lj * 0.1 + 0.026 * Math.cos(jj), 0.026 * Math.sin(jj), 0.130], 0.0048, 8); }
});
Ob(gj, [-0.1, 0, 0.076], [0.1, 0, 0.076], 0.0125, 16);
for (ij = 0; ij <= 10; ij++) { jj = Math.PI - Math.PI * ij / 10; hj.push([0, 0.154 + kj * Math.sin(jj), 0.078 + kj + kj * Math.cos(jj)]); }
hj.push([0, 0.122, 0.241]);
Sb(gj, hj, hj.map(function () { return [0.011, 0.0085]; }), 12, 5);
fc(gj, -0.011, 0.011, 0.098, 0.121, 0.230, 0.251, null, 0.008);
}
function rc(gj) {
Pb(gj, [0, 0, 0], [0, 0, 1], 0.02625, 0.012, 28);
Ob(gj, [0, 0, 0.010], [0, 0, 0.090], 0.0108, 16);
Sb(gj, [[0, 0, 0.088], [0, 0, 0.110], [0, -0.001, 0.128], [0, -0.006, 0.142], [0, -0.014, 0.1495], [0, -0.0224, 0.150]],
[[0.0128, 0.0128], [0.0132, 0.0132], [0.012, 0.012], [0.0105, 0.0105], [0.0088, 0.0088], [0.008, 0.008]], 14);
T(gj, [[0.0115, 0, 1], [0.010, 0.012, 1], [0.0072, 0.014, 1], [0.0072, 0.022]], 16, { c: [0, 0.009, 0.105] });
T(gj, [[0.0122, 0, 1], [0.0135, 0.008], [0.01625, 0.034, 1], [0.0145, 0.0368]], 4 * 6, { c: [0, 0.03065, 0.105], ex: 1, ez: 1 });
}
function sc(gj, hj, ij) {
var jj = B(ij), kj = S(jj), lj = C(), mj = gj.v.length / 3, nj = gj.f.length, oj;
T(gj, [[0.0115, 0, 1], [0.010, 0.012, 1], [0.0072, 0.014, 1], [0.0072, 0.023]], 10, { c: hj, eixo: jj });
mj = gj.v.length / 3; nj = gj.f.length;
L(lj, [[0.0215, 0.0112, 0.0045], [0.030, 0.0122, 0.0045], [0.052, 0.0158, 0.0045], [0.0575, 0.01625, 0.005], [0.059, 0.0135, 0.006]].map(function (pj) { return O(pj[0], 0, 0, pj[1], pj[1], pj[2], 2); }));
for (oj = 0; oj < lj.v.length; oj += 3) gj.v.push(hj[0] + jj[0] * lj.v[oj + 1] + kj[0][0] * lj.v[oj] + kj[1][0] * lj.v[oj + 2], hj[1] + jj[1] * lj.v[oj + 1] + kj[0][1] * lj.v[oj] + kj[1][1] * lj.v[oj + 2], hj[2] + jj[2] * lj.v[oj + 1] + kj[0][2] * lj.v[oj] + kj[1][2] * lj.v[oj + 2]);
for (oj = 0; oj < lj.f.length; oj++) gj.f.push(lj.f[oj] + mj);
J(gj, nj);
T(gj, [[0.006, 0], [0.006, 0.0017]], 10, { c: [hj[0] + jj[0] * 0.059, hj[1] + jj[1] * 0.059, hj[2] + jj[2] * 0.059], eixo: jj });
}
function tc(gj, hj, ij) {
T(gj, [[0.0145, 0, 1], [0.0145, 0.012, 1], [0.0062, 0.0121, 1], [0.0074, 0.018, 1], [0.0056, 0.0185], [0.0072, 0.026, 1], [0.0054, 0.027], [0.0054, 0.033]], 10, { c: hj, eixo: B(ij) });
}
function uc(gj, hj, ij) { T(gj, [[ij, 0, 1], [ij, 0.009, 1], [ij * 0.9, 0.012], [ij * 0.66, 0.0135], [ij * 0.62, 0.019]], 20, { c: [hj, 0, 0] }); }
function vc(gj, hj, ij, jj) {
(ij || uc)(gj, 0, 0.0225);
Ob(gj, [0, 0.016, 0], [0, 0.046, 0], 0.0138, 14);
(hj || sc)(gj, [0, 0.0293, 0], [0, 1, 0]);
Sb(gj, [[0, 0.028, 0.006], [0, 0.043, 0.030], [0, 0.049, 0.060], [0, 0.047, 0.084], [0, 0.0425, 0.101], [0, 0.036, 0.1085]],
[[0.0145, 0.015], [0.0135, 0.012], [0.0125, 0.0095], [0.0112, 0.0088], [0.0098, 0.0088], [0.007, 0.006]].map(function (kj, lj) { var mj = lj ? jj || 1 : 1; return [kj[0] * mj, kj[1] * mj]; }), 12, 2.6);
T(gj, [[0.0092, 0, 1], [0.0092, 0.008, 1], [0.0062, 0.009]], 14, { c: [0, 0.0415, 0.1015], eixo: B([0, -1, 0.47]) });
}
function wc(gj, hj, ij) {
var jj = 0.0695, kj = 0.1425, lj = [[0, 0.040, 0], [0, 0.092, 0], [0, kj, 0]], mj, nj;
(ij || uc)(gj, 0, 0.0225);
Ob(gj, [0, 0.016, 0], [0, 0.050, 0], 0.0136, 14);
for (mj = 1; mj <= 12; mj++) { nj = Math.PI - (Math.PI - 0.05) * mj / 12; lj.push([0, kj + jj * Math.sin(nj), jj + jj * Math.cos(nj)]); }
W(gj, lj, 0.0078, 10, { rc: 0, up: [1, 0, 0] });
T(gj, [[0.0078, 0, 1], [0.0095, 0.004, 1], [0.0095, 0.013, 1], [0.0065, 0.014]], 12, { c: lj[lj.length - 1], eixo: B([0, -1, -0.29]) });
(hj || sc)(gj, [0.004, 0.031, 0], [0.866, 0.5, 0]);
}
function xc(gj, hj) {
hj = hj || sc;
[-1, 1].forEach(function (ij) {
uc(gj, ij * 0.105, 0.025);
hj(gj, [ij * 0.105, -0.0064, 0], [0, 1, 0]);
});
uc(gj, 0, 0.0225);
T(gj, [[0.0155, 0.015, 1], [0.0148, 0.048], [0.012, 0.060], [0.006, 0.064]], 18, { c: [0, 0, 0] });
Sb(gj, [[0, 0.030, 0.006], [0, 0.046, 0.030], [0, 0.052, 0.060], [0, 0.049, 0.086], [0, 0.043, 0.104], [0, 0.036, 0.1105]],
[[0.0155, 0.015], [0.014, 0.012], [0.0128, 0.0095], [0.0115, 0.009], [0.01, 0.009], [0.0072, 0.0062]], 12, 2.6);
T(gj, [[0.0094, 0, 1], [0.0094, 0.008, 1], [0.0064, 0.009]], 14, { c: [0, 0.042, 0.103], eixo: B([0, -1, 0.47]) });
}
function yc(gj, hj) {
hj = hj || sc;
Pb(gj, [0, 0, 0], [0, 0, 1], 0.0263, 0.012, 24);
Ob(gj, [0, 0, 0.010], [0, 0, 0.110], 0.0108, 14);
fc(gj, -0.0145, 0.0145, -0.0145, 0.0145, 0.043, 0.071, null, 0.007);
hj(gj, [0.007, 0, 0.057], [1, 0, 0]);
Ob(gj, [0, -0.006, 0.057], [0, -0.033, 0.057], 0.0105, 12);
tc(gj, [0, -0.032, 0.057], [0, -1, 0]);
fc(gj, -0.013, 0.013, -0.013, 0.013, 0.095, 0.119, null, 0.008);
hj(gj, [0, 0, 0.107], [0, 1, 0]);
Sb(gj, [[0, 0, 0.110], [0, -0.006, 0.120], [0, -0.018, 0.1245], [0, -0.032, 0.125]], [[0.0115, 0.0115], [0.011, 0.011], [0.0105, 0.0105], [0.0105, 0.0105]], 12);
tc(gj, [0, -0.031, 0.125], [0, -1, 0.176]);
}
function zc(gj, hj) {
Pb(gj, [0, 0, 0], [0, 0, 1], 0.026, 0.012, 24);
Ob(gj, [0, 0, 0.010], [0, 0, 0.056], 0.0112, 14);
fc(gj, -0.0135, 0.0135, -0.0135, 0.0135, 0.037, 0.064, null, 0.008);
(hj || sc)(gj, [0, 0.006, 0.050], [0, 1, 0]);
Sb(gj, [[0, 0, 0.058], [0, -0.005, 0.068], [0, -0.016, 0.0735], [0, -0.029, 0.074]], [[0.0125, 0.0125], [0.0115, 0.0115], [0.0108, 0.0108], [0.0108, 0.0108]], 12);
tc(gj, [0, -0.028, 0.074], [0, -1, 0.364]);
}
function Ac(gj, hj, ij) {
var jj = B(ij), kj = S(jj), lj = [hj[0] + jj[0] * 0.041, hj[1] + jj[1] * 0.041, hj[2] + jj[2] * 0.041];
T(gj, [[0.0115, 0, 1], [0.009, 0.013], [0.0062, 0.018], [0.0062, 0.033, 1], [0.009, 0.0335], [0.009, 0.0465, 1], [0.005, 0.047], [0.004, 0.049]], 12, { c: hj, eixo: jj });
[kj[0], [-kj[0][0], -kj[0][1], -kj[0][2]], kj[1], [-kj[1][0], -kj[1][1], -kj[1][2]]].forEach(function (mj) {
T(gj, [[0.0036, 0.004], [0.0044, 0.014], [0.0064, 0.027, 1], [0.0064, 0.029, 1], [0.0035, 0.0295]], 6, { c: lj, eixo: mj });
});
}
function Bc(gj, hj) { T(gj, [[0.0262, 0, 1], [0.0262, 0.005, 1], [0.021, 0.009], [0.015, 0.018], [0.0128, 0.030]], 20, { c: [hj, 0, 0] }); }
function Cc(gj) {
Pb(gj, [0, 0, 0], [0, 0, 1], 0.0263, 0.012, 24);
Ob(gj, [0, 0, 0.010], [0, 0, 0.090], 0.0108, 14);
Sb(gj, [[0, 0, 0.088], [0, 0, 0.110], [0, -0.001, 0.128], [0, -0.006, 0.142], [0, -0.014, 0.1495], [0, -0.0224, 0.150]],
[[0.0128, 0.0128], [0.0132, 0.0132], [0.012, 0.012], [0.0105, 0.0105], [0.0088, 0.0088], [0.008, 0.008]], 14);
Ac(gj, [0, 0.005, 0.105], [0, 1, 0]);
}
function Dc(gj) {
var hj = 0.0705, ij = 0.130, jj = [[0, 0.028, 0], [0, 0.080, 0], [0, ij, 0]], kj, lj;
[-1, 1].forEach(function (mj) { Bc(gj, mj * 0.105); Ac(gj, [mj * 0.105, 0.018, 0], [0, 1, 0]); });
Bc(gj, 0);
for (kj = 1; kj <= 12; kj++) { lj = Math.PI - (Math.PI - 0.05) * kj / 12; jj.push([0, ij + hj * Math.sin(lj), hj + hj * Math.cos(lj)]); }
W(gj, jj, 0.0095, 10, { rc: 0, up: [1, 0, 0] });
T(gj, [[0.0095, 0, 1], [0.0108, 0.004, 1], [0.0108, 0.014, 1], [0.0075, 0.015]], 12, { c: jj[jj.length - 1], eixo: B([0, -1, -0.29]) });
}
function Ec(gj, hj, ij, jj, kj, lj) {
var mj = 0.033, nj = kj - mj, oj = jj - mj, pj = [[0, hj, ij], [0, hj + 0.048, ij], [0, hj + 0.07, ij + 0.012]], qj, rj;
for (qj = 0; qj <= 8; qj++) { rj = (Math.PI * 0.75) * (1 - qj / 8); pj.push([0, oj + mj * Math.sin(rj), nj + mj * Math.cos(rj)]); }
pj.push([0, lj + 0.012, kj]);
W(gj, pj, 0.008, 8, { rc: 0.012, up: [1, 0, 0] });
T(gj, [[0.008, 0, 1], [0.0105, 0.001, 1], [0.0105, 0.012, 1], [0.007, 0.013]], 10, { c: [0, lj + 0.012, kj], eixo: B([0, -1, 0.09]) });
T(gj, [[0.0105, -0.004, 1], [0.0105, 0.008, 1], [0.008, 0.0085]], 10, { c: [0, hj, ij], eixo: [0, 1, 0] });
}
function Fc(gj, hj, ij) {
ij(gj, 0, 0.0223);
Ob(gj, [0, 0.016, 0], [0, 0.058, 0], 0.0145, 12);
hj(gj, [0.006, 0.040, 0], [0.866, 0.5, 0]);
Ec(gj, 0.058, 0, 0.236, 0.167, 0.189);
}
function Gc(gj, hj) {
Pb(gj, [0, 0, 0], [0, 0, 1], 0.0263, 0.012, 24);
Ob(gj, [0, 0, 0.010], [0, 0, 0.052], 0.0115, 12);
fc(gj, -0.0135, 0.0135, -0.0135, 0.0135, 0.028, 0.054, null, 0.008);
hj(gj, [0.008, 0, 0.048], [0.707, 0, 0.707]);
Ec(gj, 0.016, 0.0405, 0.199, 0.2065, 0.153);
}
function Hc(gj, hj, ij, jj) {
[-1, 1].forEach(function (kj) {
ij(gj, kj * 0.1, 0.022);
Ob(gj, [kj * 0.1, 0.016, 0], [kj * 0.1, 0.060, 0], 0.0145, 10);
hj(gj, [kj * 0.1, jj, 0], [0, 1, 0]);
});
Ob(gj, [-0.1, 0.045, 0], [0.1, 0.045, 0], 0.0097, 10);
Ec(gj, 0.052, 0, 0.232, 0.166, 0.185);
}
function Ic(gj, hj) {
[-1, 1].forEach(function (ij) {
T(gj, [[0.026, 0, 1], [0.026, 0.041, 1], [0.0175, 0.066], [0.0145, 0.070]], 18, { c: [ij * 0.1, 0, 0], eixo: [0, 0, 1] });
Ob(gj, [ij * 0.1, 0, 0.066], [ij * 0.1, 0, 0.084], 0.0135, 10);
hj(gj, [ij * 0.1, 0, 0.076], [0, 0, 1]);
});
Ob(gj, [-0.1, 0, 0.070], [0.1, 0, 0.070], 0.0097, 10);
Ec(gj, 0.008, 0.070, 0.198, 0.237, 0.151);
}
function Jc(gj, hj, ij) { T(gj, [[0.025, 0, 1], [0.025, 0.006, 1], [0.022, 0.0095], [0.017, 0.0105, 1], [0.017, 0.016]], 20, { c: [hj, 0, ij || 0] }); }
function Kc(gj, hj, ij) {
var jj = B(ij), kj = S(jj), lj = 24;
T(gj, [[0.015, 0, 1], [0.0135, 0.009, 1], [0.0165, 0.010]], 12, { c: hj, eixo: jj });
L(gj, [0.010, 0.038].map(function (mj) {
var nj = [], oj;
for (oj = 0; oj < lj; oj++) { var pj = b * oj / lj, qj = oj % 2 ? 0.0191 : 0.02075; nj.push(w(w(w(hj, x(jj, mj)), x(kj[0], qj * Math.cos(pj))), x(kj[1], qj * Math.sin(pj)))); }
return nj;
}));
T(gj, [[0.02075, 0.038, 1], [0.02075, 0.041], [0.0185, 0.0432, 1], [0.0145, 0.0434], [0.0138, 0.0422], [0, 0.0425]], 24, { c: hj, eixo: jj });
}
function Lc(gj, hj, ij) { T(gj, [[0.029, 0, 1], [0.029, 0.006, 1], [0.0245, 0.0085], [0.0235, 0.013, 1], [0.019, 0.016], [0.013, 0.030], [0.0105, 0.040, 1], [0.0115, 0.043]], 20, { c: [hj, 0, ij || 0] }); }
function Mc(gj, hj, ij) {
var jj = B(ij), kj = S(jj), lj = w(hj, x(jj, 0.017));
T(gj, [[0.0105, 0, 1], [0.0105, 0.010, 1], [0.0075, 0.0115], [0.009, 0.0135], [0.009, 0.021], [0.005, 0.0235], [0.0055, 0.027], [0, 0.028]], 12, { c: hj, eixo: jj });
[kj[0], x(kj[0], -1), kj[1], x(kj[1], -1)].forEach(function (mj) {
T(gj, [[0.0042, 0.005], [0.0036, 0.019, 1], [0.0056, 0.0215], [0.0056, 0.0255], [0.0028, 0.028]], 6, { c: lj, eixo: mj });
});
}
function Nc(gj, hj, ij) { T(gj, [[0.026, 0, 1], [0.026, 0.0095, 1], [0.025, 0.010, 1], [0.0195, 0.0102]], 24, { c: [hj, 0, ij || 0] }); }
function Oc(gj, hj, ij) {
var jj = B(ij), kj = S(jj);
T(gj, [[0.019, 0, 1], [0.019, 0.022, 1], [0.0222, 0.023, 1], [0.0222, 0.047, 1], [0.0212, 0.049, 1], [0, 0.0492]], 24, { c: hj, eixo: jj });
[kj[0], x(kj[0], -1)].forEach(function (lj) { Ob(gj, w(w(hj, x(jj, 0.030)), x(lj, 0.0215)), w(w(hj, x(jj, 0.0495)), x(lj, 0.0215)), 0.0032, 6); });
}
function Pc(gj, hj, ij) { T(gj, [[0.026, 0, 1], [0.026, 0.008, 1], [0.0235, 0.0115], [0.017, 0.012, 1], [0.017, 0.015]], 24, { c: [hj, 0, ij || 0] }); }
function Qc(gj, hj, ij) {
var jj = B(ij), kj = S(jj), lj = C(), mj, nj, oj;
T(gj, [[0.0165, 0, 1], [0.0155, 0.022, 1], [0.017, 0.024]], 20, { c: hj, eixo: jj });
L(lj, [[0.023, 0.0172, 0.0150, 0.014], [0.028, 0.0215, 0.0185, 0.012], [0.035, 0.0222, 0.0195, 0.012], [0.038, 0.0185, 0.0160, 0.012]].map(function (pj) { return O(pj[0], 0, 0, pj[1], pj[2], pj[3], 3); }));
mj = gj.v.length / 3; nj = gj.f.length;
for (oj = 0; oj < lj.v.length; oj += 3) gj.v.push(hj[0] + jj[0] * lj.v[oj + 1] + kj[0][0] * lj.v[oj] + kj[1][0] * lj.v[oj + 2], hj[1] + jj[1] * lj.v[oj + 1] + kj[0][1] * lj.v[oj] + kj[1][1] * lj.v[oj + 2], hj[2] + jj[2] * lj.v[oj + 1] + kj[0][2] * lj.v[oj] + kj[1][2] * lj.v[oj + 2]);
for (oj = 0; oj < lj.f.length; oj++) gj.f.push(lj.f[oj] + mj);
J(gj, nj);
}
function Rc(gj, hj, ij, jj, kj, lj, mj) {
var nj = mj || 0, oj = ij - jj - kj, pj = [[0, hj, nj], [0, (hj + oj) / 2, nj], [0, oj, nj]], qj, rj;
for (qj = 1; qj <= 12; qj++) { rj = Math.PI - (Math.PI - 0.06) * qj / 12; pj.push([0, oj + jj * Math.sin(rj), nj + jj + jj * Math.cos(rj)]); }
pj.push([0, lj + 0.011, nj + 2 * jj]);
W(gj, pj, kj, 10, { rc: 0, up: [1, 0, 0] });
T(gj, [[kj, 0, 1], [kj * 1.16, 0.001, 1], [kj * 1.16, 0.012, 1], [kj * 0.7, 0.013]], 12, { c: [0, lj + 0.011, nj + 2 * jj], eixo: B([0, -1, 0.27]) });
}
function Sc(gj, hj, ij, jj) {
Sb(gj, [[0, hj[0], -0.012], [0, hj[1], 0.012], [0, hj[2], ij * 0.42], [0, hj[3], ij * 0.72], [0, hj[4], ij - 0.012], [0, hj[5], ij]],
[[jj * 0.8, 0.013], [jj, 0.017], [jj * 0.82, 0.0125], [jj * 0.66, 0.0095], [jj * 0.6, 0.0082], [jj * 0.4, 0.0055]], 14, 2.8);
T(gj, [[0.0092, 0, 1], [0.0092, 0.008, 1], [0.0064, 0.009]], 14, { c: [0, hj[5], ij - 0.010], eixo: B([0, -1, 0.34]) });
}
function Tc(gj, hj) {
Jc(gj, 0, 0);
T(gj, [[0.0215, 0.009, 1], [0.0205, 0.024], [0.018, 0.031]], 20, { c: [0, 0, 0] });
Sc(gj, [0.032, 0.033, 0.030, 0.026, 0.021, 0.019], 0.118, 0.019);
if (hj) Kc(gj, [0, 0.029, 0], [0, 1, 0]);
}
function Uc(gj) {
Pc(gj, 0, 0);
T(gj, [[0.0222, 0.010, 1], [0.0205, 0.036], [0.0178, 0.046]], 20, { c: [0, 0, 0] });
Sc(gj, [0.028, 0.032, 0.043, 0.048, 0.048, 0.046], 0.122, 0.018);
Qc(gj, [0, 0.044, 0], [0, 1, 0]);
}
function Vc(gj, hj) {
var ij = hj ? 0.100 : 0.116, jj = 0.089;
Nc(gj, 0, 0);
T(gj, [[0.01905, 0.009, 1], [0.01905, ij - 0.0015, 1], [0.0176, ij, 1], [0, ij + 0.0002]], 24, { c: [0, 0, 0] });
Ob(gj, [0, jj, 0.014], [0, jj, 0.1237], 0.01125, 14);
T(gj, [[0.0082, 0, 1], [0.0082, 0.006, 1], [0.0058, 0.007]], 12, { c: [0, jj - 0.008, 0.113], eixo: B([0, -1, 0.27]) });
if (hj) Oc(gj, [0, ij - 0.001, 0], [0, 1, 0]);
}
function Wc(gj, hj, ij, jj, kj, lj) {
hj(gj, 0, 0);
Ob(gj, [0, 0.010, 0], [0, kj + 0.022, 0], 0.0136, 14);
Rc(gj, kj + 0.020, jj, 0.064, 0.0095, lj);
ij(gj, [0.008, kj, 0], [1, 0, 0]);
}
function Xc(gj) {
T(gj, [[0.0285, 0, 1], [0.0285, 0.007, 1], [0.026, 0.012], [0.0215, 0.030], [0.0165, 0.052], [0.0118, 0.070, 1], [0.0128, 0.074]], 24, { c: [0, 0, 0] });
Rc(gj, 0.070, 0.2001, 0.069, 0.0095, 0.122);
Mc(gj, [0.012, 0.040, 0], [0.707, 0.707, 0]);
}
function Yc(gj, hj, ij, jj, kj, lj, mj, nj) {
[-1, 1].forEach(function (oj) { hj(gj, oj * 0.105, 0); ij(gj, [oj * 0.105, jj, 0], [0, 1, 0]); });
(nj || hj)(gj, 0, 0);
Rc(gj, 0.012, kj, lj, 0.0095, mj);
}
function Zc(gj, hj, ij, jj, kj) {
[-1, 1].forEach(function (lj) { hj(gj, lj * 0.105, 0); ij(gj, [lj * 0.105, jj, 0], [0, 1, 0]); });
kj(gj);
}
function _c(gj, hj, ij, jj) {
[-0.0925, 0, 0.0925].forEach(function (kj) { var lj = kj ? 0 : -0.028; hj(gj, kj, lj); ij(gj, [kj, jj, lj], [0, 1, 0]); });
}
function $c(gj, hj, ij) { T(gj, [[0.025, 0, 1], [0.0252, 0.004], [0.0225, 0.0095], [0.018, 0.012, 1], [0.0165, 0.018]], 24, { c: [hj, 0, ij || 0] }); }
function ad(gj, hj, ij) {
T(gj, [[0.0135, 0, 1], [0.0145, 0.008, 1], [0.0185, 0.034], [0.019, 0.037, 1], [0.0165, 0.040], [0.010, 0.0415], [0, 0.042]], 16, { c: hj, eixo: B(ij) });
}
function bd(gj, hj) {
var ij = hj ? 0.066 : 0.060;
T(gj, [[0.0257, 0, 1], [0.024, 0.006], [0.0188, 0.022], [0.0182, 0.050], [0.019, ij + 0.006, 1], [0.0155, ij + 0.010, 1], [0, ij + 0.0105]], 24, { c: [0, 0, 0] });
Sb(gj, [[0, ij - 0.008, 0], [0, ij - 0.003, 0.030], [0, ij - 0.001, 0.070], [0, ij + 0.001, 0.108], [0, ij + 0.002, 0.128]],
[[0.017, 0.011], [0.0165, 0.0085], [0.017, 0.0062], [0.0177, 0.0058], [0.017, 0.005]], 16, 5);
T(gj, [[0.0085, 0, 1], [0.0085, 0.005]], 12, { c: [0, ij - 0.0035, 0.112], eixo: B([0, -1, 0.14]) });
if (hj) ad(gj, [0, ij + 0.006, 0], [0, 1, 0]);
}
function cd(gj, hj, ij) { T(gj, [[0.026, 0, 1], [0.026, 0.009, 1], [0.025, 0.010, 1], [0.0165, 0.0102, 1], [0.0165, 0.014]], 24, { c: [hj, 0, ij || 0] }); }
function dd(gj, hj, ij) {
var jj = B(ij), kj = S(jj), lj = w(hj, x(jj, 0.047)), mj;
T(gj, [[0.0165, 0, 1], [0.0165, 0.028, 1], [0.0095, 0.029, 1], [0.0095, 0.040, 1], [0.007, 0.041, 1], [0.007, 0.052], [0, 0.053]], 16, { c: hj, eixo: jj });
for (mj = 0; mj < 3; mj++) {
var nj = b * mj / 3 + Math.PI / 2, oj = w(x(kj[0], Math.cos(nj)), x(kj[1], Math.sin(nj)));
Ob(gj, lj, w(lj, x(oj, 0.030)), 0.0045, 8);
}
}
function ed(gj) {
[-1, 1].forEach(function (hj) {
Pb(gj, [hj * 0.1, 0, 0], [0, 0, 1], 0.029, 0.010, 24);
T(gj, [[0.020, 0.008, 1], [0.020, 0.072, 1], [0.0095, 0.073, 1], [0.0095, 0.086, 1], [0.007, 0.087], [0.007, 0.100], [0, 0.101]], 16, { c: [hj * 0.1, 0, 0], eixo: [0, 0, 1] });
var ij, jj = [hj * 0.1, 0, 0.094];
for (ij = 0; ij < 3; ij++) { var kj = b * ij / 3 + Math.PI / 2; Ob(gj, jj, [jj[0] + 0.030 * Math.cos(kj), 0.030 * Math.sin(kj), jj[2]], 0.0045, 8); }
});
Pb(gj, [0, 0, 0], [0, 0, 1], 0.026, 0.010, 24);
W(gj, [[0, 0, 0.008], [0, 0, 0.190], [0, -0.004, 0.213], [0, -0.022, 0.232], [0, -0.048, 0.240]], 0.010, 12, { rc: 0.02, up: [1, 0, 0] });
}
function fd(gj) { T(gj, [[0.025, 0, 1], [0.025, 0.009, 1], [0.0235, 0.011, 1], [0.0105, 0.0115]], 24, { c: [0, 0, 0] }); }
function gd(gj, hj, ij, jj) {
var kj = B(ij), lj = w(hj, x(kj, -0.085));
T(gj, [[0.0118, 0, 1], [0.0165, 0.001, 1], [0.0165, 0.040, 1], [0.0142, 0.041, 1], [0.0142, 0.045, 1], [0.0165, 0.046, 1], [0.0165, 0.083, 1], [0.014, 0.085], [0, 0.0855]], 20, { c: hj, eixo: x(kj, -1) });
Ob(gj, lj, w(lj, x(B(jj), 0.042)), 0.0042, 8);
return lj;
}
function hd(gj, hj, ij, jj, kj) {
var lj = B([0, -Math.cos(0.436), Math.sin(0.436)]), mj = [0, jj, ij], nj = w(mj, x(lj, -0.040)), oj = nj[2], pj = nj[1] - oj * Math.tan(0.925);
fd(gj);
W(gj, [[0, 0.008, 0], [0, Math.max(hj, pj), 0], nj], 0.01025, 12, { rc: 0.030, up: [1, 0, 0] });
gd(gj, mj, lj, [0, 0.85, 0.53]);
}
function id(gj) {
var hj = 0.362, ij = 0.1885, jj = [0, 0.2972, ij];
fd(gj);
W(gj, [[0, 0.008, 0], [0, hj, 0], [0, hj, ij - 0.012]], 0.01025, 12, { rc: 0.030, up: [1, 0, 0] });
gd(gj, jj, [0, -1, 0], [0, 0.30, 0.95]);
}
function jd(gj, hj, ij, jj) {
var kj = B([0, -Math.cos(0.16), Math.sin(0.16)]), lj = [0, ij, hj], mj = w(lj, x(kj, -0.035)), nj = mj[2] - mj[1] / Math.tan(0.646);
Pb(gj, [0, 0, 0], [0, 0, 1], 0.025, 0.012, 24);
W(gj, [[0, 0, 0.008], [0, 0, Math.max(0.03, nj)], mj], 0.0105, 12, { rc: 0.030, up: [1, 0, 0] });
gd(gj, lj, kj, [0, 0.75, 0.66]);
if (jj) tc(gj, lj, kj);
}
function kd(gj, hj, ij, jj, kj, lj, mj) {
for (var nj = 0; nj <= mj; nj++) { var oj = kj + (lj - kj) * nj / mj; gj.push([0, hj + jj * Math.sin(oj), ij - jj * Math.cos(oj)]); }
return gj;
}
function ld(gj, hj, ij, jj, kj) {
var lj = [[0, hj, 0]];
kd(lj, ij - 0.028, 0.028, 0.028, 0, Math.PI / 2, 4);
kd(lj, ij - 0.030, jj - 0.036, 0.030, Math.PI / 2, Math.PI - 0.20, 4);
lj.push([0, kj, jj]);
gc(gj, lj, 0.032, 0.0085);
}
function md(gj, hj, ij) { fc(gj, hj - 0.0256, hj + 0.0256, 0, 0.012, (ij || 0) - 0.0256, (ij || 0) + 0.0256, null, 0.0015); }
function nd(gj, hj) { fc(gj, hj[0] - 0.020, hj[0] + 0.020, 0.012, 0.0575, hj[2] - 0.009, hj[2] + 0.009, null, 0.002); }
function od(gj) {
md(gj, 0, 0);
fc(gj, -0.017, 0.017, 0.012, 0.088, -0.017, 0.017, null, 0.0015);
ld(gj, 0.086, 0.237, 0.112, 0.201);
fc(gj, 0.017, 0.040, 0.052, 0.076, -0.012, 0.012, null, 0.0015);
fc(gj, 0.040, 0.062, 0.045, 0.083, -0.019, 0.019, null, 0.002);
}
function pd(gj) {
[-1, 1].forEach(function (hj) { md(gj, hj * 0.100, 0); nd(gj, [hj * 0.100, 0, 0]); });
md(gj, 0, 0);
ld(gj, 0.012, 0.220, 0.114, 0.1825);
}
function qd(gj) {
var hj = [[0, 0, 0.078], [0, 0, 0.150]];
fc(gj, -0.0295, 0.0295, -0.0295, 0.0295, 0, 0.016, null, 0.0015);
fc(gj, -0.016, 0.016, -0.016, 0.016, 0.014, 0.080, null, 0.0015);
kd(hj, -0.030, 0.180, 0.030, Math.PI / 2, Math.PI - 0.27, 5);
hj.push([0, -0.045, 0.212]);
gc(gj, hj, 0.032, 0.0085);
fc(gj, 0.016, 0.040, -0.012, 0.012, 0.052, 0.074, null, 0.0015);
fc(gj, 0.040, 0.062, -0.019, 0.019, 0.044, 0.082, null, 0.002);
}
function rd(gj, hj, ij, jj) {
var kj = B(ij), lj = S(kj), mj = w(hj, x(kj, 0.0055)), nj;
T(gj, [[0.0105, 0, 1], [0.0105, 0.011, 1], [0, 0.0112]], 12, { c: hj, eixo: kj });
for (nj = 0; nj < 3; nj++) {
var oj = b * nj / 3 + (jj != null ? jj : Math.PI / 2), pj = w(x(lj[0], Math.cos(oj)), x(lj[1], Math.sin(oj))), qj = z(kj, pj), rj = [], sj = [0.006, 0.030], tj;
for (tj = 0; tj < 2; tj++) {
var uj = w(mj, x(pj, sj[tj]));
rj.push([w(w(uj, x(qj, 0.0048)), x(kj, 0.0035)), w(w(uj, x(qj, -0.0048)), x(kj, 0.0035)), w(w(uj, x(qj, -0.0048)), x(kj, -0.0035)), w(w(uj, x(qj, 0.0048)), x(kj, -0.0035))]);
}
var vj = gj.f.length; L(gj, rj); J(gj, vj);
}
}
function sd(gj, hj, ij) {
fc(gj, hj - 0.025, hj + 0.025, 0, 0.012, (ij || 0) - 0.025, (ij || 0) + 0.025, null, 0.0025);
T(gj, [[0.0155, 0, 1], [0.0155, 0.036, 1], [0.0125, 0.037, 1], [0.007, 0.038, 1], [0.007, 0.052]], 14, { c: [hj, 0.012, ij || 0] });
}
function td(gj, hj, ij) {
var jj = [[0, hj, 0], [0, (hj + ij) / 2, 0]];
kd(jj, ij, 0.070, 0.070, 0, Math.PI - 0.13, 14);
gc(gj, jj, 0.022, 0.0125);
}
function ud(gj, hj, ij) {
var jj;
if (!ij) return gj;
jj = ja("pintura", "Corpo pintado", ij); hj.push(jj); return jj.m;
}
function vd(gj, hj, ij) {
var jj = ud(gj, hj, ij);
fc(jj, -0.025, 0.025, 0, 0.012, -0.025, 0.025, null, 0.0025);
T(jj, [[0.0175, 0, 1], [0.0165, 0.012, 1], [0.0165, 0.070, 1], [0.0125, 0.078]], 18, { c: [0, 0.011, 0] });
td(jj, 0.084, 0.151);
Ob(jj, [0.014, 0.0605, 0], [0.042, 0.0605, 0], 0.0125, 14);
Ob(gj, [0.042, 0.0605, 0], [0.047, 0.0605, 0], 0.0132, 14);
Ob(jj, [0.046, 0.0605, 0], [0.058, 0.0605, 0], 0.0072, 10);
rd(jj, [0.0567, 0.0605, 0], [1, 0, 0], Math.PI / 2);
}
function wd(gj) {
[-1, 1].forEach(function (hj) { sd(gj, hj * 0.105, 0); rd(gj, [hj * 0.105, 0.062, 0], [0, 1, 0]); });
fc(gj, -0.025, 0.025, 0, 0.012, -0.025, 0.025, null, 0.0025);
T(gj, [[0.017, 0, 1], [0.015, 0.018, 1], [0.0125, 0.026]], 16, { c: [0, 0.011, 0] });
td(gj, 0.032, 0.121);
}
function xd(gj, hj, ij, jj, kj) {
var lj = -jj / (1 - Math.cos(kj)), mj = ij - lj * Math.sin(kj), nj = [[0, 0, hj], [0, 0, (hj + mj) / 2]];
kd(nj, -lj, mj, lj, Math.PI / 2, Math.PI / 2 + kj, 10);
gc(gj, nj, 0.022, 0.0135);
}
function yd(gj, hj, ij) {
var jj = ud(gj, hj, ij);
fc(jj, -0.0296, 0.0296, -0.0296, 0.0296, 0, 0.016, null, 0.0015);
Ob(jj, [0, 0, 0.014], [0, 0, 0.066], 0.0165, 18);
xd(jj, 0.064, 0.2011, -0.051, 1.20);
Ob(jj, [0.014, 0, 0.0485], [0.042, 0, 0.0485], 0.0125, 14);
Ob(gj, [0.042, 0, 0.0485], [0.047, 0, 0.0485], 0.0132, 14);
Ob(jj, [0.046, 0, 0.0485], [0.058, 0, 0.0485], 0.0072, 10);
rd(jj, [0.0567, 0, 0.0485], [1, 0, 0], Math.PI / 2);
}
function zd(gj) {
[-1, 0, 1].forEach(function (hj) { fc(gj, hj * 0.100 - 0.0296, hj * 0.100 + 0.0296, -0.0296, 0.0296, 0, 0.016, null, 0.0015); });
[-1, 1].forEach(function (hj) {
T(gj, [[0.0165, 0, 1], [0.0165, 0.048, 1], [0.0125, 0.049, 1], [0.007, 0.050, 1], [0.007, 0.070]], 14, { c: [hj * 0.100, 0, 0.015], eixo: [0, 0, 1] });
rd(gj, [hj * 0.100, 0, 0.084], [0, 0, 1]);
});
xd(gj, 0.014, 0.2307, -0.052, 1.08);
}
function Ad(gj, hj, ij, jj) {
var kj = B(ij), lj = S(kj), mj = w(hj, x(kj, 0.0075)), nj;
T(gj, [[0.0095, 0, 1], [0.0095, 0.012, 1], [0, 0.0125]], 12, { c: hj, eixo: kj });
for (nj = 0; nj < 4; nj++) {
var oj = b * nj / 4 + Math.PI / 2, pj = w(x(lj[0], Math.cos(oj)), x(lj[1], Math.sin(oj))), qj = z(kj, pj), rj = [], sj = [0.006, jj], tj = [0.0062, 0.0038], uj;
for (uj = 0; uj < 2; uj++) {
var vj = w(mj, x(pj, sj[uj]));
rj.push([w(w(vj, x(qj, tj[uj])), x(kj, 0.003)), w(w(vj, x(qj, -tj[uj])), x(kj, 0.003)), w(w(vj, x(qj, -tj[uj])), x(kj, -0.003)), w(w(vj, x(qj, tj[uj])), x(kj, -0.003))]);
}
var wj = gj.f.length; L(gj, rj); J(gj, wj);
}
}
function Bd(gj, hj, ij, jj, kj) { fc(gj, hj - jj / 2, hj + jj / 2, 0, 0.013, ij - kj / 2, ij + kj / 2, null, 0.0015); }
function Cd(gj, hj, ij, jj, kj) {
var lj = jj / 2, mj = ij - 0.0045 - lj, nj = [[0, hj, 0], [0, (hj + mj) / 2, 0]];
kd(nj, mj, lj, lj, 0, Math.PI, 16);
nj.push([0, kj, jj]);
gc(gj, nj, 0.035, 0.009);
}
function Dd(gj, hj, ij, jj, kj, lj, mj) {
ic(gj, hj, ij, jj, function (nj) {
var oj = [[0, kj, 0], [0, lj - 0.026, 0]];
kd(oj, lj - 0.026, 0.020, 0.020, 0, Math.PI / 2, 6);
oj.push([0, lj - 0.006, mj]);
Sb(nj, oj, oj.map(function () { return [0.012, 0.0055]; }), 10, 3);
});
}
function Ed(gj, hj, ij, jj, kj, lj) {
Bd(gj, hj, ij, 0.050, 0.050);
if (kj === "edge" && jj) { Dd(gj, jj, hj, ij, 0.012, lj, 0.070); return; }
Ob(gj, [hj, 0.012, ij], [hj, lj - 0.008, ij], 0.0105, 12);
if (kj === "cross") { Ob(gj, [hj, 0.012, ij], [hj, 0.032, ij], 0.0145, 14); Ad(gj, [hj, lj - 0.012, ij], [0, 1, 0], 0.034); }
else if (kj === "edge") fc(gj, hj - 0.022, hj + 0.022, lj - 0.012, lj, ij - 0.009, ij + 0.009, null, 0.003);
else fc(gj, hj - (jj < 0 ? 0.068 : (jj > 0 ? 0.012 : 0.030)), hj + (jj > 0 ? 0.068 : (jj < 0 ? 0.012 : 0.030)), lj - 0.007, lj, ij - 0.008, ij + 0.008, null, 0.001);
}
function Fd(gj, hj, ij, jj, kj, lj) {
if (kj === "cross") { Ob(gj, [hj, ij, jj], [hj + 0.026, ij, jj], 0.0085, 10); Ad(gj, [hj + 0.022, ij, jj], [1, 0, 0], 0.036); return; }
if (kj === "edge") {
ic(gj, 1, hj, jj, function (mj) {
var nj = lj > ij ? 1 : -1, oj = [[0, ij, -0.004]], pj;
for (pj = 0; pj <= 5; pj++) { var qj = pj / 5 * Math.PI / 2; oj.push([0, ij + nj * 0.018 * (1 - Math.cos(qj)), 0.012 + 0.018 * Math.sin(qj)]); }
oj.push([0, lj, 0.030]);
Sb(mj, oj, oj.map(function () { return [0.0075, 0.006]; }), 10, 3);
});
return;
}
fc(gj, hj, hj + 0.022, ij - 0.008, ij + 0.008, jj - 0.008, jj + 0.008, null, 0.001);
fc(gj, hj + 0.022, hj + 0.029, ij - 0.010, lj, jj - 0.009, jj + 0.009, null, 0.001);
}
function Gd(gj, hj, ij, jj, kj) {
Bd(gj, 0, 0, 0.063, 0.041);
fc(gj, -0.028, 0.028, 0.012, 0.085, -0.018, 0.018, null, 0.001);
fc(gj, -0.024, 0.024, 0.085, 0.096, -0.016, 0.016, null, 0.001);
Cd(gj, 0.094, ij, jj, kj);
if (hj === "sq") Fd(gj, 0.027, 0.045, 0, hj, 0.112);
else if (hj === "edge") Fd(gj, 0.027, 0.048, 0, hj, 0.112);
else Fd(gj, 0.027, 0.046, 0, hj);
}
function Hd(gj, hj, ij, jj, kj) {
[-1, 1].forEach(function (lj) { Ed(gj, lj * 0.105, 0, lj, hj, ij); });
Bd(gj, 0, 0, 0.057, 0.057);
Cd(gj, 0.012, 0.263, jj, kj);
}
function Id(gj, hj, ij) {
[-1, 0, 1].forEach(function (jj) { Ed(gj, jj * 0.0925, jj ? 0 : -0.028, jj, hj, ij); });
}
function Jd(gj, hj) {
fc(gj, -0.036, 0.036, -0.025, 0.025, 0, 0.014, null, 0.0015);
fc(gj, -0.0275, 0.0275, -0.016, 0.018, 0.012, 0.070, null, 0.001);
fc(gj, -0.022, 0.022, -0.008, 0.009, 0.068, 0.084, null, 0.001);
hc(gj, 0.082, 0.140, 0.2395, -0.076, 0.035, 0.010);
if (hj === "edge") Fd(gj, 0.026, 0, 0.040, hj, -0.040);
else { Ob(gj, [0.026, 0, 0.040], [0.048, 0, 0.040], 0.0085, 10); Ad(gj, [0.044, 0, 0.040], [1, 0, 0], 0.035); }
}
function Kd(gj, hj) {
[-1, 0, 1].forEach(function (ij) { fc(gj, ij * 0.1 - 0.0295, ij * 0.1 + 0.0295, -0.0295, 0.0295, 0, 0.014, null, 0.0015); });
fc(gj, -0.020, 0.020, -0.012, 0.012, 0.012, 0.046, null, 0.001);
hc(gj, 0.044, 0.130, 0.2455, -0.079, 0.035, 0.010);
[-1, 1].forEach(function (ij) {
var jj = ij * 0.1;
if (hj === "edge") {
Ob(gj, [jj, 0, 0.012], [jj, 0, 0.074], 0.010, 12);
var kj = [], lj;
for (lj = 0; lj <= 6; lj++) { var mj = Math.PI / 2 * lj / 6; kj.push([jj + ij * 0.020 * (1 - Math.cos(mj)), 0, 0.072 + 0.020 * Math.sin(mj)]); }
kj.push([jj + ij * 0.067, 0, 0.092]);
W(gj, kj, 0.008, 10, { rc: 0, up: [0, 1, 0] });
} else { Ob(gj, [jj, 0, 0.012], [jj, 0, 0.078], 0.0105, 12); Ad(gj, [jj, 0, 0.074], [0, 0, 1], 0.034); }
});
}
function Ld(gj, hj, ij, jj) { return Sb(gj, hj, ij, 12, jj || 6); }
function Md(gj) {
fc(gj, -0.03025, 0.03025, -0.03025, 0.03025, 0, 0.014, null, 0.003);
Ld(gj, [[0, 0.004, 0.012], [0, 0.005, 0.120], [0, 0.006, 0.180], [0, 0.001, 0.208], [0, -0.012, 0.226], [0, -0.027, 0.2335]],
[[0.019, 0.017], [0.018, 0.0135], [0.019, 0.0115], [0.0195, 0.0105], [0.019, 0.0095], [0.018, 0.0085]], 3.5);
Ob(gj, [0.015, 0.002, 0.0813], [0.052, 0.002, 0.0813], 0.0095, 12);
ic(gj, 1, 0.0555, 0.066, function (hj) { Ld(hj, [[0, 0.004, 0], [0, 0.003, 0.028], [0, 0.000, 0.058], [0, -0.004, 0.090]], [[0.008, 0.014], [0.0075, 0.011], [0.0065, 0.008], [0.005, 0.006]], 3); });
}
function Nd(gj, hj, ij, jj) {
fc(gj, ij - 0.0255, ij + 0.0255, 0, 0.010, jj - 0.0275, jj + 0.0275, null, 0.012);
fc(gj, ij - 0.0215, ij + 0.0215, 0.008, 0.015, jj - 0.0225, jj + 0.0225, null, 0.010);
ic(gj, hj, ij, jj, function (kj) {
Sb(kj, [[0, 0.012, 0], [0, 0.034, 0], [0, 0.052, 0.004], [0, 0.064, 0.018], [0, 0.072, 0.040], [0, 0.078, 0.060], [0, 0.079, 0.06475]],
[[0.014, 0.015], [0.0115, 0.012], [0.0115, 0.0115], [0.013, 0.0095], [0.0125, 0.0075], [0.0105, 0.0065], [0.007, 0.004]], 10, 3);
});
}
function Od(gj) {
Nd(gj, -1, -0.0925, 0); Nd(gj, 1, 0.0925, 0);
fc(gj, -0.0255, 0.0255, 0, 0.012, -0.0555, -0.0005, null, 0.010);
fc(gj, -0.013, 0.013, 0.010, 0.062, -0.041, -0.015, null, 0.005);
}
function Pd(gj, hj) {
var ij = hj - 0.0278;
fc(gj, -0.02515, 0.02515, 0, 0.011, -0.02515, 0.02515, null, 0.008);
fc(gj, -0.017, 0.017, 0.010, ij + 0.010, -0.017, 0.017, null, 0.004);
fc(gj, -0.017, 0.017, ij - 0.022, ij, 0.012, 0.1512, null, 0.004);
fc(gj, -0.011, 0.011, ij + 0.008, hj - 0.009, -0.014, 0.010, null, 0.003);
fc(gj, -0.016, 0.016, hj - 0.010, hj, -0.017, 0.066, null, 0.003);
}
function Qd(gj, hj, ij, jj) {
fc(gj, ij - 0.02525, ij + 0.02525, 0, 0.0125, jj - 0.02525, jj + 0.02525, null, 0.006);
fc(gj, ij - 0.012, ij + 0.012, 0.011, 0.056, jj - 0.012, jj + 0.012, null, 0.004);
fc(gj, ij - (hj < 0 ? 0.067 : 0.012), ij + (hj > 0 ? 0.067 : 0.012), 0.052, 0.0632, jj - 0.012, jj + 0.012, null, 0.003);
}
function Rd(gj) {
[-1, 1].forEach(function (hj) { Qd(gj, hj, hj * 0.100, 0); });
fc(gj, -0.02525, 0.02525, 0, 0.011, -0.02525, 0.02525, null, 0.008);
fc(gj, -0.017, 0.017, 0.010, 0.1195, -0.017, 0.017, null, 0.004);
fc(gj, -0.017, 0.017, 0.0975, 0.1195, 0.012, 0.1512, null, 0.004);
}
function Sd(gj) {
Qd(gj, -1, -0.0925, 0); Qd(gj, 1, 0.0925, 0);
fc(gj, -0.02525, 0.02525, 0, 0.0125, -0.05325, -0.00275, null, 0.006);
fc(gj, -0.012, 0.012, 0.011, 0.060, -0.040, -0.016, null, 0.004);
}
function Td(gj) {
fc(gj, -0.03025, 0.03025, -0.03025, 0.03025, 0, 0.0145, null, 0.004);
fc(gj, -0.018, 0.018, -0.018, 0.018, 0.012, 0.100, null, 0.004);
fc(gj, -0.017, 0.017, -0.010, 0.012, 0.095, 0.2387, null, 0.004);
fc(gj, 0.015, 0.042, -0.012, 0.012, 0.070, 0.092, null, 0.003);
fc(gj, 0.039, 0.053, -0.016, -0.004, 0.072, 0.172, null, 0.003);
}
function Ud(gj) {
[-1, 0, 1].forEach(function (hj) { fc(gj, hj * 0.097 - 0.03025, hj * 0.097 + 0.03025, -0.03025, 0.03025, 0, 0.0145, null, 0.004); });
fc(gj, -0.017, 0.017, -0.011, 0.011, 0.012, 0.2393, null, 0.004);
[-1, 1].forEach(function (hj) {
fc(gj, hj * 0.097 - 0.013, hj * 0.097 + 0.013, -0.013, 0.013, 0.012, 0.074, null, 0.004);
fc(gj, Math.min(hj * 0.085, hj * 0.180), Math.max(hj * 0.085, hj * 0.180), -0.011, 0.011, 0.066, 0.078, null, 0.003);
});
}
function Vd(gj, hj, ij, jj, kj) { fc(gj, hj - jj / 2, hj + jj / 2, 0, 0.012, ij - kj / 2, ij + kj / 2, null, 0.011); }
function Wd(gj, hj) {
Vd(gj, 0, 0, 0.064, 0.050);
Ld(gj, [[0, 0.008, -0.002], [0, 0.060, 0.022], [0, 0.112, 0.052], [0, 0.140, 0.072]], [[0.0245, 0.019], [0.0215, 0.0165], [0.0215, 0.016], [0.0215, 0.016]], 4);
Ld(gj, [[0, 0.142, 0.060], [0, 0.128, 0.090], [0, 0.112, 0.130], [0, 0.104, 0.148]], [[0.0215, 0.017], [0.0215, 0.014], [0.020, 0.010], [0.019, 0.008]], 4);
if (hj) Ld(gj, [[0, 0.155, 0.044], [0, 0.172, 0.052], [0, 0.160, 0.080], [0, 0.141, 0.112]], [[0.012, 0.0055], [0.0145, 0.0055], [0.0145, 0.0048], [0.014, 0.0042]], 4);
}
function Xd(gj, hj, ij) {
Vd(gj, hj, ij, 0.052, 0.052);
fc(gj, hj - 0.016, hj + 0.016, 0.010, 0.072, ij - 0.017, ij + 0.017, null, 0.008);
Ld(gj, [[hj, 0.070, ij - 0.006], [hj, 0.090, ij - 0.004], [hj, 0.083, ij + 0.022], [hj, 0.068, ij + 0.046]].map(function (jj) { return [jj[0], jj[1], jj[2]]; }), [[0.013, 0.007], [0.0145, 0.0055], [0.0145, 0.0045], [0.0135, 0.004]], 4);
}
function Yd(gj) {
[-1, 1].forEach(function (hj) { Xd(gj, hj * 0.105, 0); });
Wd(gj, false);
}
function Zd(gj) {
Xd(gj, -0.0925, 0); Xd(gj, 0.0925, 0);
Vd(gj, 0, -0.029, 0.052, 0.052);
fc(gj, -0.014, 0.014, 0.010, 0.074, -0.043, -0.015, null, 0.007);
fc(gj, -0.0305, 0.0305, 0.072, 0.084, -0.038, -0.020, null, 0.004);
}
function _d(gj) {
Ld(gj, [[0, 0.000, 0.012], [0, 0.002, 0.090], [0, -0.001, 0.150], [0, -0.014, 0.195], [0, -0.038, 0.222], [0, -0.052, 0.232]],
[[0.0155, 0.018], [0.0145, 0.012], [0.0145, 0.011], [0.015, 0.010], [0.016, 0.0085], [0.016, 0.007]], 4);
}
function $d(gj, hj) { fc(gj, hj - 0.030, hj + 0.030, -0.030, 0.030, 0, 0.014, null, 0.014); }
function ae(gj) {
$d(gj, 0); _d(gj);
Ld(gj, [[0, 0.000, 0.199], [0, -0.012, 0.220], [0, -0.028, 0.234], [0, -0.048, 0.2405]], [[0.012, 0.0045], [0.0145, 0.0045], [0.015, 0.004], [0.015, 0.0035]], 4);
}
function be(gj) {
$d(gj, 0); _d(gj);
[-1, 1].forEach(function (hj) {
var ij = hj * 0.097;
$d(gj, ij);
Ob(gj, [ij, 0, 0.012], [ij, 0, 0.082], 0.0155, 16);
fc(gj, ij - 0.0135, ij + 0.0135, -0.070, 0.008, 0.081, 0.091, null, 0.004);
});
}
function ce(gj, hj, ij, jj) {
T(gj, [[0.0265, 0, 1], [0.0262, 0.006], [0.021, 0.012], [0.0145, 0.020], [0.0135, 0.032, 1], [0.017, 0.034, 1], [0.017, 0.040, 1], [0.0128, 0.042], [0.0142, jj - 0.040], [0.017, jj - 0.022, 1], [0.017, jj - 0.016, 1], [0.011, jj - 0.012], [0.008, jj, 1], [0, jj]], 18, { c: [hj, 0, ij] });
}
function de(gj, hj, ij, jj) {
var kj = B(ij), lj = w(hj, x(kj, jj - 0.007));
Ob(gj, hj, w(hj, x(kj, 0.018)), 0.0065, 10);
Ob(gj, w(hj, x(kj, 0.016)), lj, 0.0042, 8);
T(gj, [[0, 0], [0.0062, 0.0025], [0.0075, 0.007], [0.0062, 0.0115], [0, 0.014]], 10, { c: w(lj, x(kj, -0.004)), eixo: kj });
}
function ee(gj, hj, ij) { T(gj, [[0.0095, 0, 1], [0.0128, 0.002, 1], [0.0128, 0.014, 1], [0.0095, 0.016], [0, 0.016]], 14, { c: hj, eixo: B(ij) }); }
function fe(gj) {
ce(gj, 0, 0, 0.176);
W(gj, [[0, 0.108, 0.006], [0, 0.130, 0.040], [0, 0.133, 0.090], [0, 0.118, 0.118], [0, 0.096, 0.130]], 0.0105, 12, { rc: 0.022, up: [1, 0, 0] });
ee(gj, [0, 0.098, 0.129], [0, -0.94, 0.34]);
de(gj, [0, 0.187, -0.008], [0, 0.10, 1], 0.090);
Ob(gj, [0, 0.170, 0], [0, 0.199, 0], 0.008, 10);
}
function ge(gj, hj, ij, jj) {
ce(gj, hj, ij, 0.110);
Ob(gj, [hj, 0.105, ij], [hj, 0.123, ij], 0.008, 10);
if (jj) de(gj, [hj, 0.115, ij], [jj, 0.05, 0], 0.071);
else { de(gj, [hj, 0.115, ij], [1, 0, 0], 0.040); de(gj, [hj, 0.115, ij], [-1, 0, 0], 0.040); }
}
function he(gj) {
var hj = [[0, 0.150, 0]];
[-1, 1].forEach(function (ij) { ge(gj, ij * 0.105, 0, ij); });
ce(gj, 0, 0, 0.165);
hj.push([0, 0.209, 0]);
kd(hj, 0.209, 0.0745, 0.0745, 0, Math.PI - 0.14, 12);
W(gj, hj, 0.0105, 12, { rc: 0, up: [1, 0, 0] });
ee(gj, hj[hj.length - 1], [0, -0.99, -0.14]);
}
function ie(gj) { ge(gj, -0.0925, 0, -1); ge(gj, 0.0925, 0, 1); ge(gj, 0, -0.028, 0); }
function je(gj, hj) { T(gj, [[0.030, 0, 1], [0.030, 0.006], [0.024, 0.012], [0.019, 0.016, 1], [0.019, 0.022]], 20, { c: [hj, 0, 0], eixo: [0, 0, 1] }); }
function ke(gj) {
var hj = [[0, 0, 0.090]];
[-1, 1].forEach(function (ij) {
je(gj, ij * 0.097);
T(gj, [[0.0145, 0, 1], [0.0175, 0.004, 1], [0.0175, 0.060, 1], [0.012, 0.064], [0.012, 0.090, 1], [0.017, 0.092, 1], [0.017, 0.100, 1], [0.009, 0.102], [0.009, 0.112]], 16, { c: [ij * 0.097, 0, 0.020], eixo: [0, 0, 1] });
de(gj, [ij * 0.097, 0, 0.127], [ij, 0, 0], 0.071);
});
je(gj, 0);
T(gj, [[0.0145, 0, 1], [0.0175, 0.004, 1], [0.0175, 0.060, 1], [0.0105, 0.064]], 16, { c: [0, 0, 0.020], eixo: [0, 0, 1] });
hj.push([0, 0, 0.195]);
kd(hj, -0.043, 0.195, 0.043, Math.PI / 2, Math.PI / 2 + 1.33, 8);
W(gj, [[0, 0, 0.076]].concat(hj), 0.0105, 12, { rc: 0, up: [1, 0, 0] });
ee(gj, hj[hj.length - 1], [0, -0.97, 0.24]);
}
function le(gj) {
var hj = [[0, 0, 0.012], [0, 0, 0.110], [0, 0, 0.190]];
je(gj, 0);
kd(hj, -0.045, 0.190, 0.045, Math.PI / 2, Math.PI / 2 + 1.31, 8);
W(gj, hj, 0.0108, 12, { rc: 0, up: [1, 0, 0] });
ee(gj, hj[hj.length - 1], [0, -0.97, 0.26]);
T(gj, [[0.0165, 0, 1], [0.0165, 0.030, 1], [0.0135, 0.032]], 16, { c: [0, 0, 0.035], eixo: [0, 0, 1] });
Ob(gj, [0, 0.008, 0.050], [0, 0.066, 0.050], 0.010, 12);
T(gj, [[0.014, 0, 1], [0.014, 0.006, 1], [0.0085, 0.008]], 14, { c: [0, 0.030, 0.050] });
de(gj, [0, 0.070, 0.050], [0, 0.08, 1], 0.071);
}
function me(gj, hj, ij, jj, kj) {
var lj = B(ij), mj = S(lj), nj = Math.abs(lj[0]) > 0.5 ? [0, 1, 0] : [1, 0, 0], oj = z(lj, nj), pj = w(hj, x(lj, kj)), qj = [], rj, sj = [-jj * 0.92, jj * 0.92];
T(gj, [[jj, 0, 1], [jj, kj * 0.62, 1], [jj * 0.93, kj * 0.66], [jj * 0.93, kj * 0.70, 1], [0, kj * 0.70]], 22, { c: hj, eixo: lj });
for (rj = 0; rj < 2; rj++) {
var tj = w(hj, x(nj, sj[rj]));
qj.push([w(w(tj, x(oj, 0.0075)), x(lj, kj)), w(w(tj, x(oj, -0.0075)), x(lj, kj)), w(w(tj, x(oj, -0.0075)), x(lj, kj * 0.66)), w(w(tj, x(oj, 0.0075)), x(lj, kj * 0.66))]);
}
var uj = gj.f.length; L(gj, qj); J(gj, uj);
}
function ne(gj, hj, ij) { T(gj, [[0.030, 0, 1], [0.030, 0.011, 1], [0.028, 0.012], [0, 0.012]], 24, { c: [hj, 0, ij] }); }
function oe(gj, hj) {
ne(gj, 0, 0);
fc(gj, -0.021, 0.021, 0.010, hj, -0.017, 0.015, null, 0.006);
fc(gj, -0.021, 0.021, hj - 0.020, hj, 0.008, 0.151, null, 0.005);
me(gj, [0, hj - 0.001, -0.001], [0, 1, 0], 0.0255, 0.036);
}
function pe(gj) {
[-1, 1].forEach(function (hj) { me(gj, [hj * 0.100, 0, 0], [0, 1, 0], 0.029, 0.035); });
ne(gj, 0, 0);
fc(gj, -0.021, 0.021, 0.010, 0.069, -0.016, 0.016, null, 0.006);
fc(gj, -0.021, 0.021, 0.049, 0.069, 0.008, 0.138, null, 0.005);
}
function qe(gj) { [-1, 0, 1].forEach(function (hj) { me(gj, [hj * 0.0925, 0, hj ? 0 : -0.028], [0, 1, 0], 0.0275, 0.035); }); }
function re(gj) {
T(gj, [[0.030, 0, 1], [0.030, 0.013, 1], [0.027, 0.015], [0, 0.015]], 24, { c: [0, 0, 0], eixo: [0, 0, 1] });
fc(gj, -0.020, 0.020, -0.018, 0.014, 0.013, 0.105, null, 0.007);
fc(gj, -0.022, 0.022, -0.012, 0.012, 0.095, 0.240, null, 0.004);
Ob(gj, [0.018, 0, 0.084], [0.040, 0, 0.084], 0.012, 14);
me(gj, [0.038, 0, 0.084], [1, 0, 0], 0.0235, 0.024);
}
function se(gj, hj, ij) {
var jj = B(ij), kj = S(jj), lj = Math.abs(jj[0]) > 0.5 ? [0, 1, 0] : [1, 0, 0], mj = z(jj, lj), nj;
for (nj = 0; nj < 4; nj++) {
var oj = nj === 0 ? lj : (nj === 1 ? mj : (nj === 2 ? x(lj, -1) : x(mj, -1))), pj = z(jj, oj), qj = [], rj = [0.002, 0.0255], sj;
for (sj = 0; sj < 2; sj++) {
var tj = w(hj, x(oj, rj[sj]));
qj.push([w(w(tj, x(pj, 0.0085)), x(jj, 0.028)), w(w(tj, x(pj, -0.0085)), x(jj, 0.028)), w(tj, x(pj, -0.0085)), w(tj, x(pj, 0.0085))]);
}
var uj = gj.f.length; L(gj, qj); J(gj, uj);
}
}
function te(gj, hj, ij) { fc(gj, hj - 0.0255, hj + 0.0255, 0, 0.012, ij - 0.0255, ij + 0.0255, null, 0.0015); }
function ue(gj, hj, ij) {
te(gj, hj, ij);
Ob(gj, [hj, 0.010, ij], [hj, 0.022, ij], 0.016, 14);
se(gj, [hj, 0.020, ij], [0, 1, 0]);
}
function ve(gj, hj) {
var ij = [[0, hj, 0], [0, (hj + 0.175) / 2, 0]];
kd(ij, 0.175, 0.070, 0.070, 0, Math.PI - 0.14, 14);
gc(gj, ij, 0.020, 0.0125);
}
function we(gj) {
te(gj, 0, 0);
fc(gj, -0.010, 0.010, 0.010, 0.090, -0.0065, 0.0065, null, 0.001);
ve(gj, 0.088);
Ob(gj, [0.008, 0.075, 0], [0.050, 0.075, 0], 0.0115, 14);
se(gj, [0.046, 0.075, 0], [1, 0, 0]);
}
function xe(gj) {
[-1, 1].forEach(function (hj) { ue(gj, hj * 0.100, 0); });
te(gj, 0, 0);
ve(gj, 0.010);
}
function ye(gj) { ue(gj, -0.0925, 0); ue(gj, 0.0925, 0); ue(gj, 0, -0.028); }
function ze(gj) {
fc(gj, -0.0295, 0.0295, -0.0295, 0.0295, 0, 0.016, null, 0.0015);
Ob(gj, [0, 0, 0.014], [0, 0, 0.096], 0.0125, 16);
xd(gj, 0.094, 0.232, -0.051, 1.30);
Ob(gj, [0.010, 0, 0.079], [0.050, 0, 0.079], 0.0115, 14);
se(gj, [0.046, 0, 0.079], [1, 0, 0]);
}
function Ae(gj, hj, ij) {
var jj = B(ij), kj = S(jj), lj = w(hj, x(jj, 0.006)), mj;
T(gj, [[0.0095, 0, 1], [0.0095, 0.012, 1], [0, 0.0125]], 12, { c: hj, eixo: jj });
for (mj = 0; mj < 4; mj++) {
var nj = b * mj / 4 + Math.PI / 2, oj = w(x(kj[0], Math.cos(nj)), x(kj[1], Math.sin(nj)));
Ob(gj, lj, w(lj, x(oj, 0.033)), 0.0044, 8);
}
}
function Be(gj, hj, ij, jj) {
T(gj, [[0.0275, 0, 1], [0.0275, 0.010, 1], [0.0165, 0.012, 1], [0.0165, jj - 0.032, 1], [0.0085, jj - 0.030, 1], [0.0085, jj - 0.012]], 20, { c: [hj, 0, ij] });
Ae(gj, [hj, jj - 0.012, ij], [0, 1, 0]);
}
function Ce(gj, hj, ij, jj) {
var kj = 0.0685, lj = hj - 0.0125 - kj, mj = [[0, 0.008, 0], [0, lj / 2, 0]];
kd(mj, lj, kj, kj, 0, Math.PI - 0.14, 14);
mj.push([0, jj, ij]);
W(gj, mj, 0.0125, 14, { rc: 0, up: [1, 0, 0] });
}
function De(gj) {
fc(gj, -0.026, 0.131, 0, 0.012, -0.026, 0.026, null, 0.025);
Ce(gj, 0.271, 0.145, 0.180);
Be(gj, 0.105, 0, 0.091);
}
function Ee(gj) {
[-1, 1].forEach(function (hj) { Be(gj, hj * 0.105, 0, 0.090); });
T(gj, [[0.026, 0, 1], [0.026, 0.010, 1], [0.0125, 0.012]], 20, { c: [0, 0, 0] });
Ce(gj, 0.279, 0.145, 0.188);
}
function Fe(gj) { Be(gj, -0.0925, 0, 0.0895); Be(gj, 0.0925, 0, 0.0895); Be(gj, 0, -0.028, 0.0895); }
function Ge(gj, hj, ij) { T(gj, [[ij, 0, 1], [ij, 0.014, 1], [ij * 0.85, 0.016], [0, 0.016]], 22, { c: [hj, 0, 0], eixo: [0, 0, 1] }); }
function He(gj, hj) {
var ij = [[0, 0, 0.012], [0, 0, 0.100]];
kd(ij, -0.038, hj - 0.058, 0.038, Math.PI / 2, Math.PI / 2 + 1.31, 8);
ij.push([0, -0.076, hj - 0.010]);
W(gj, ij, 0.0125, 14, { rc: 0, up: [1, 0, 0] });
}
function Ie(gj, hj, ij) {
T(gj, [[0.0175, 0, 1], [0.0175, ij - 0.040, 1], [0.0085, ij - 0.038, 1], [0.0085, ij - 0.012]], 16, { c: [hj, 0, 0.012], eixo: [0, 0, 1] });
Ae(gj, [hj, 0, ij - 0.002], [0, 0, 1]);
}
function Je(gj) {
Ge(gj, 0, 0.026); Ge(gj, 0.105, 0.026);
He(gj, 0.258);
Ie(gj, 0.105, 0.093);
}
function Ke(gj) {
Ge(gj, 0, 0.027); He(gj, 0.245);
[-1, 1].forEach(function (hj) { Ge(gj, hj * 0.095, 0.027); Ie(gj, hj * 0.095, 0.081); });
}
function Le(gj, hj, ij, jj) {
Ob(gj, [0.012, ij, jj], [0.040, ij, jj], 0.014, 16);
Ob(hj, [0.039, ij, jj], [0.043, ij, jj], 0.0145, 16);
Ob(gj, [0.042, ij, jj], [0.049, ij, jj], 0.011, 14);
fc(gj, 0.047, 0.055, ij - 0.006, ij + 0.006, jj - 0.004, jj + 0.048, null, 0.001);
}
function Me(gj, hj, ij, jj) {
var kj = ud(gj, hj, jj), lj = ij ? 0.310 : 0.186;
fc(kj, -0.025, 0.025, 0, 0.0125, -0.025, 0.025, null, 0.0015);
gc(kj, ij ? [[0, 0.010, 0], [0, 0.136, 0], [0, lj - 0.006, 0.108]] : [[0, 0.010, 0], [0, lj - 0.006, 0.108]], 0.030, 0.022);
fc(kj, -0.013, 0.013, lj - 0.009, lj + 0.013, 0.094, 0.130, null, 0.003);
gc(kj, [[0, lj + 0.004, 0.126], [0, lj - 0.004, 0.152]], 0.024, 0.012);
Le(kj, gj, lj, 0.108);
}
function Ne(gj, hj, ij) {
var jj = ud(gj, hj, ij);
fc(jj, -0.0295, 0.0295, -0.0295, 0.0295, 0, 0.016, null, 0.0015);
fc(jj, -0.012, 0.012, -0.010, 0.010, 0.014, 0.172, null, 0.002);
Ob(jj, [-0.013, 0, 0.172], [0.013, 0, 0.172], 0.017, 16);
gc(jj, [[0, -0.002, 0.180], [0, -0.048, 0.210]], 0.024, 0.014);
Ob(jj, [0.012, 0, 0.172], [0.040, 0, 0.172], 0.014, 16);
Ob(gj, [0.039, 0, 0.172], [0.043, 0, 0.172], 0.0145, 16);
Ob(jj, [0.042, 0, 0.172], [0.049, 0, 0.172], 0.011, 14);
ic(jj, 1, 0.051, 0.172, function (kj) { Sb(kj, [[0, 0.002, -0.005], [0, -0.020, -0.001], [0, -0.052, 0.006]], [[0.004, 0.009], [0.004, 0.0075], [0.004, 0.006]], 10, 4); });
}
function Oe(gj, hj, ij, jj, kj) {
fc(gj, hj - 0.025, hj + 0.025, 0, 0.012, ij - 0.025, ij + 0.025, null, 0.0015);
T(gj, [[0.0175, 0, 1], [0.0165, 0.030, 1], [0.0105, 0.032, 1], [0.0085, kj - 0.022]], 16, { c: [hj, 0.012, ij] });
fc(gj, hj - (jj < 0 ? 0.060 : (jj > 0 ? 0.012 : 0.028)), hj + (jj > 0 ? 0.060 : (jj < 0 ? 0.012 : 0.028)), kj - 0.012, kj, ij - 0.008, ij + 0.008, null, 0.001);
}
function Pe(gj) {
var hj = [[0, 0.010, 0], [0, 0.066, 0]];
[-1, 1].forEach(function (ij) { Oe(gj, ij * 0.105, 0, ij, 0.067); });
fc(gj, -0.025, 0.025, 0, 0.012, -0.025, 0.025, null, 0.0015);
kd(hj, 0.1205, 0.070, 0.070, 0, Math.PI - 0.14, 14);
gc(gj, hj, 0.020, 0.0125);
}
function Qe(gj) { Oe(gj, -0.0925, 0, -1, 0.0717); Oe(gj, 0.0925, 0, 1, 0.0717); Oe(gj, 0, -0.028, 0, 0.0717); }
function Re(gj) {
[-1, 0, 1].forEach(function (hj) { fc(gj, hj * 0.097 - 0.030, hj * 0.097 + 0.030, -0.030, 0.030, 0, 0.016, null, 0.0015); });
xd(gj, 0.014, 0.236, -0.051, 1.15);
[-1, 1].forEach(function (hj) {
var ij = hj * 0.097;
T(gj, [[0.0175, 0, 1], [0.0165, 0.050, 1], [0.0105, 0.052, 1], [0.0085, 0.078]], 16, { c: [ij, 0, 0.014], eixo: [0, 0, 1] });
fc(gj, ij - (hj < 0 ? 0.058 : 0.012), ij + (hj > 0 ? 0.058 : 0.012), -0.008, 0.008, 0.088, 0.097, null, 0.001);
});
}
function Se(gj) {
var hj = 0.0715, ij = 0.283 - 0.0105 - hj, jj = [[0, 0.085, 0], [0, ij, 0]];
T(gj, [[0.0275, 0, 1], [0.0275, 0.012, 1], [0.019, 0.0125, 1], [0.019, 0.022, 1], [0.0215, 0.024], [0.0215, 0.082, 1], [0.016, 0.086, 1], [0.0125, 0.096], [0.0105, 0.100]], 22, { c: [0, 0, 0] });
[-1, 1].forEach(function (lj) {
Ob(gj, [lj * 0.015, 0.051, 0], [lj * 0.0685, 0.051, 0], 0.0165, 18);
Ob(gj, [lj * 0.058, 0.060, 0], [lj * 0.058, 0.109, 0], 0.0048, 10);
});
kd(jj, ij, hj, hj, 0, Math.PI - 0.39, 14);
W(gj, jj, 0.0105, 14, { rc: 0, up: [1, 0, 0] });
var kj = jj[jj.length - 1];
T(gj, [[0.0105, 0, 1], [0.0135, 0.001, 1], [0.0135, 0.020, 1], [0.0105, 0.022], [0, 0.022]], 16, { c: kj, eixo: [0, -0.92, 0.39] });
}
function Te(gj, hj, ij) {
T(gj, [[ij, 0, 1], [ij, 0.010, 1], [ij * 0.72, 0.030], [0.0145, 0.034]], 20, { c: [hj, 0, 0], eixo: [0, 0, 1] });
}
function Ue(gj, hj, ij, jj) {
var kj = ij - 0.0095;
W(gj, [[0, 0, hj], [0, kj, hj], [0, kj, hj + jj], [0, 0.040, hj + jj]], 0.0095, 10, { rc: 0.024, up: [1, 0, 0] });
T(gj, [[0.0135, 0, 1], [0.0135, 0.008, 1], [0.0095, 0.012]], 12, { c: [0, 0.008, hj], eixo: [0, 1, 0] });
T(gj, [[0.0118, 0, 1], [0.0118, 0.024, 1], [0.0095, 0.026]], 12, { c: [0, 0.019, hj + jj], eixo: [0, 1, 0] });
}
function Ve(gj, hj, ij) {
hj(gj, 0, 0);
Ob(gj, [0, 0.010, 0], [0, 0.090, 0], 0.0136, 14);
Rc(gj, 0.088, 0.284, 0.0735, 0.0095, 0.207);
ij(gj, [0.010, 0.055, 0], [1, 0, 0]);
}
function We(gj, hj) {
Te(gj, 0, 0.0265);
Ob(gj, [0, 0, 0.030], [0, 0, 0.050], 0.0135, 12);
Ob(gj, [0, -0.014, 0.050], [0, 0.024, 0.050], 0.0136, 14);
Rc(gj, 0.022, 0.229, 0.0735, 0.0095, 0.152, 0.050);
hj(gj, [0.008, 0, 0.056], [0.707, 0, 0.707]);
}
function Xe(gj, hj, ij, jj, kj) {
[-1, 1].forEach(function (lj) {
hj(gj, lj * 0.1, 0);
Ob(gj, [lj * 0.1, 0.010, 0], [lj * 0.1, jj + 0.004, 0], 0.0145, 10);
if (kj) T(gj, [[0.0145, 0.030], [0.0190, 0.052], [0.0125, 0.072, 1], [0.0105, 0.076]], 16, { c: [lj * 0.1, 0, 0] });
ij(gj, [lj * 0.1, jj, 0], [0, 1, 0]);
});
Ob(gj, [-0.1, 0.040, 0], [0.1, 0.040, 0], 0.0097, 10);
Ob(gj, [0, 0.028, 0], [0, 0.066, 0], 0.0130, 14);
Rc(gj, 0.064, 0.268, 0.0735, 0.0095, 0.191);
}
function Ye(gj, hj, ij) {
[-1, 1].forEach(function (jj) {
Te(gj, jj * 0.1, 0.026);
Ob(gj, [jj * 0.1, 0, 0.030], [jj * 0.1, 0, 0.066], 0.0135, 10);
hj(gj, [jj * 0.1, 0, 0.060], [0, 0, 1]);
});
Ob(gj, [-0.1, 0, 0.048], [0.1, 0, 0.048], 0.0097, 10);
Ob(gj, [0, 0, 0.048], [0, 0, ij], 0.0120, 12);
Ob(gj, [0, -0.012, ij], [0, 0.022, ij], 0.0130, 14);
}
function Ze(gj, hj, ij) { T(gj, [[0.025, 0, 1], [0.025, 0.012, 1], [0.017, 0.0125, 1], [0.0155, 0.018]], 24, { c: [hj, 0, ij || 0] }); }
function _e(gj, hj, ij) {
var jj = B(ij);
T(gj, [[0.0155, 0, 1], [0.012, 0.024, 1], [0.006, 0.026]], 16, { c: hj, eixo: jj });
Rb(gj, w(hj, x(jj, 0.033)), jj, 0.030, { N: 16 }, -Math.PI / 6);
}
function $e(gj, hj, ij) {
var jj = [hj[0] + (ij[0] - hj[0]) * 0.55, hj[1] + (ij[1] - hj[1]) * 0.55, hj[2] + (ij[2] - hj[2]) * 0.55];
Ob(gj, hj, jj, 0.0042, 8);
Ob(gj, jj, ij, 0.0075, 8);
}
function af(gj, hj) {
var ij = function (jj) { T(gj, [[0.026, 0, 1], [0.026, 0.010, 1], [0.0145, 0.0105]], 24, { c: [jj, 0, 0] }); };
if (hj === 0) {
ij(0);
Ob(gj, [0, 0.008, 0], [0, 0.090, 0], 0.0136, 14);
Rc(gj, 0.088, 0.282, 0.0765, 0.0095, 0.189);
Ob(gj, [0, 0.052, 0], [0.054, 0.052, 0], 0.0150, 14);
$e(gj, [0.042, 0.060, 0], [0.0875, 0.146, 0]);
} else if (hj === 1) {
Te(gj, 0, 0.026);
Ob(gj, [0, 0, 0.030], [0, 0, 0.050], 0.0135, 12);
Ob(gj, [0, -0.014, 0.050], [0, 0.024, 0.050], 0.0136, 14);
Rc(gj, 0.022, 0.229, 0.0765, 0.0095, 0.136, 0.050);
Ob(gj, [0, 0, 0.050], [0.036, 0, 0.086], 0.0150, 14);
$e(gj, [0.031, 0.008, 0.081], [0.038, 0.098, 0.088]);
} else if (hj === 2) {
[-1, 1].forEach(function (jj) {
ij(jj * 0.1);
Ob(gj, [jj * 0.1, 0.008, 0], [jj * 0.1, 0.090, 0], 0.0150, 14);
$e(gj, [jj * 0.1, 0.086, 0], [jj * 0.145, 0.114, 0]);
});
Ob(gj, [-0.1, 0.040, 0], [0.1, 0.040, 0], 0.0097, 10);
Ob(gj, [0, 0.028, 0], [0, 0.066, 0], 0.0130, 14);
Rc(gj, 0.064, 0.261, 0.0765, 0.0095, 0.169);
} else {
[-1, 1].forEach(function (jj) {
Te(gj, jj * 0.1, 0.026);
Ob(gj, [jj * 0.1, 0, 0.030], [jj * 0.1, 0, 0.102], 0.0145, 14);
$e(gj, [jj * 0.1, 0.008, 0.088], [jj * 0.1, 0.098, 0.096]);
});
Ob(gj, [-0.1, 0, 0.048], [0.1, 0, 0.048], 0.0097, 10);
Ob(gj, [0, 0, 0.048], [0, 0, 0.082], 0.0120, 12);
Ob(gj, [0, -0.012, 0.082], [0, 0.022, 0.082], 0.0130, 14);
Rc(gj, 0.020, 0.229, 0.0785, 0.0095, 0.136, 0.082);
}
}
function bf(gj, hj) {
var ij = function (kj) { T(gj, [[0.026, 0, 1], [0.026, 0.009, 1], [0.0145, 0.0095]], 24, { c: [kj, 0, 0] }); };
var jj = function (kj, lj) { Ob(gj, kj, lj, 0.0042, 8); };
if (hj === 0) {
ij(0);
Ob(gj, [0, 0.008, 0], [0, 0.090, 0], 0.0136, 14);
Rc(gj, 0.088, 0.282, 0.0765, 0.0095, 0.190);
Ob(gj, [0, 0.052, 0], [0.052, 0.052, 0], 0.0155, 16);
jj([0.040, 0.060, 0], [0.040, 0.111, 0]);
} else if (hj === 1) {
Te(gj, 0, 0.026);
Ob(gj, [0, 0, 0.030], [0, 0, 0.051], 0.0135, 12);
Ob(gj, [0, -0.014, 0.051], [0, 0.024, 0.051], 0.0136, 14);
Rc(gj, 0.022, 0.229, 0.0765, 0.0095, 0.137, 0.051);
Ob(gj, [0, 0, 0.051], [0.032, 0, 0.083], 0.0155, 16);
jj([0.026, 0.008, 0.077], [0.026, 0.059, 0.077]);
} else if (hj === 2) {
[-1, 1].forEach(function (kj) {
ij(kj * 0.1);
Ob(gj, [kj * 0.1, 0.008, 0], [kj * 0.1, 0.090, 0], 0.0155, 16);
jj([kj * 0.1, 0.076, 0.010], [kj * 0.112, 0.076, 0.058]);
});
Ob(gj, [-0.1, 0.040, 0], [0.1, 0.040, 0], 0.0097, 10);
Ob(gj, [0, 0.028, 0], [0, 0.066, 0], 0.0130, 14);
Rc(gj, 0.064, 0.263, 0.0765, 0.0095, 0.171);
} else {
[-1, 1].forEach(function (kj) {
Te(gj, kj * 0.1, 0.026);
Ob(gj, [kj * 0.1, 0, 0.030], [kj * 0.1, 0, 0.098], 0.0155, 16);
jj([kj * 0.1, 0.008, 0.088], [kj * 0.1, 0.059, 0.088]);
});
Ob(gj, [-0.1, 0, 0.048], [0.1, 0, 0.048], 0.0097, 10);
Ob(gj, [0, 0, 0.048], [0, 0, 0.082], 0.0120, 12);
Ob(gj, [0, -0.012, 0.082], [0, 0.022, 0.082], 0.0130, 14);
Rc(gj, 0.020, 0.2285, 0.0765, 0.0095, 0.137, 0.082);
}
}
function cf(gj, hj, ij, jj, kj, lj, mj, nj) {
var oj = lj / 2, pj = kj - oj - mj, qj = [[hj, jj, ij], [hj, (jj + pj) / 2, ij], [hj, pj, ij]], rj, sj;
for (rj = 1; rj <= 12; rj++) { sj = Math.PI - (Math.PI - 0.06) * rj / 12; qj.push([hj, pj + oj * Math.sin(sj), ij + oj + oj * Math.cos(sj)]); }
qj.push([hj, nj + 0.011, ij + lj]);
W(gj, qj, mj, 10, { rc: 0, up: [1, 0, 0] });
T(gj, [[mj, 0, 1], [mj * 1.2, 0.001, 1], [mj * 1.2, 0.016, 1], [mj * 0.7, 0.017]], 12, { c: [hj, nj + 0.011, ij + lj], eixo: B([0, -1, 0.30]) });
}
function df(gj, hj, ij, jj, kj, lj, mj) {
var nj = lj / 2, oj = kj - nj - 0.0085, pj = [[hj, jj, ij], [hj, oj, ij]], qj, rj;
for (qj = 0; qj <= 10; qj++) { rj = Math.PI - Math.PI * qj / 10; pj.push([hj, oj + nj * Math.sin(rj), ij + nj + nj * Math.cos(rj)]); }
pj.push([hj, mj + 0.022, ij + lj]);
Sb(gj, pj, pj.map(function () { return [0.012, 0.0085]; }), 12, 5);
fc(gj, hj - 0.011, hj + 0.011, mj, mj + 0.022, ij + lj - 0.011, ij + lj + 0.011, null, 0.006);
}
function ef(gj, hj) {
if (hj === 0) {
sd(gj, 0.028, 0);
rd(gj, [0.028, 0.064, 0], [0, 1, 0]);
Ob(gj, [0.028, 0.040, 0], [-0.028, 0.040, 0], 0.0125, 14);
df(gj, -0.028, 0, 0.030, 0.289, 0.166, 0.171);
} else if (hj === 1) {
T(gj, [[0.030, 0, 1], [0.030, 0.012, 1], [0.022, 0.014]], 24, { c: [0.020, 0, 0], eixo: [0, 0, 1] });
Ob(gj, [0.020, 0, 0.010], [0.020, 0, 0.080], 0.0150, 14);
rd(gj, [0.020, 0, 0.080], [0, 0, 1]);
Ob(gj, [0.020, 0, 0.055], [-0.021, 0, 0.055], 0.0125, 14);
df(gj, -0.021, 0.055, -0.012, 0.246, 0.166, 0.127);
} else {
[-1, 1].forEach(function (ij) { sd(gj, ij * 0.101, 0); rd(gj, [ij * 0.101, 0.064, 0], [0, 1, 0]); });
Ob(gj, [-0.101, 0.040, 0], [0.101, 0.040, 0], 0.0110, 12);
df(gj, 0, 0, 0.030, 0.289, 0.166, 0.170);
}
}
function ff(gj, hj, ij) {
T(gj, [[0.0275, 0, 1], [0.0275, 0.010, 1], [0.0165, 0.0102, 1], [0.0165, ij, 1], [0.0125, ij + 0.001]], 20, { c: [hj, 0, 0] });
dd(gj, [hj, ij, 0], [0, 1, 0]);
}
function gf(gj, hj, ij) {
T(gj, [[0.030, 0, 1], [0.030, 0.014, 1], [0.022, 0.016]], 24, { c: [hj, ij, 0], eixo: [0, 0, 1] });
Ob(gj, [hj, ij, 0.012], [hj, ij, 0.070], 0.0165, 16);
dd(gj, [hj, ij, 0.070], [0, 0, 1]);
}
function hf(gj, hj) {
if (hj === 0) {
ff(gj, 0.028, 0.088);
Ob(gj, [0.028, 0.048, 0], [-0.029, 0.048, 0], 0.0120, 14);
cf(gj, -0.029, 0, 0.040, 0.343, 0.213, 0.0105, 0.213);
} else if (hj === 1) {
gf(gj, 0.022, 0);
Ob(gj, [0.022, 0, 0.049], [-0.022, 0, 0.049], 0.0120, 14);
cf(gj, -0.022, 0.049, -0.010, 0.294, 0.213, 0.0105, 0.165);
} else if (hj === 2) {
[-1, 1].forEach(function (ij) { ff(gj, ij * 0.1, 0.090); });
Ob(gj, [-0.1, 0.050, 0], [0.1, 0.050, 0], 0.0125, 14);
cf(gj, 0, 0, 0.050, 0.346, 0.213, 0.0105, 0.216);
} else {
gf(gj, -0.1, 0); gf(gj, 0.1, 0);
Ob(gj, [-0.1, 0, 0.050], [0.1, 0, 0.050], 0.0125, 14);
Ob(gj, [0, 0, 0.050], [0, 0, 0.078], 0.0120, 12);
cf(gj, 0, 0.078, -0.012, 0.294, 0.213, 0.0105, 0.165);
}
}
function jf(gj, hj) {
var ij = hj[0], jj = hj[1], kj = hj[2];
T(gj, [[0.012, -0.012, 1], [0.020, -0.002], [0.0235, 0.012], [0.018, 0.026], [0.008, 0.032], [0, 0.033]], 18, { c: hj, eixo: [0, 1, 0] });
Ob(gj, [ij, jj + 0.014, kj + 0.012], [ij, jj - 0.006, kj + 0.034], 0.0100, 10);
Ob(gj, [ij, jj - 0.006, kj + 0.034], [ij, jj - 0.024, kj + 0.054], 0.0062, 8);
}
function kf(gj, hj) { T(gj, [[0.029, 0, 1], [0.029, 0.005, 1], [0.022, 0.012], [0.014, 0.020], [0.012, 0.034]], 24, { c: [hj, 0, 0] }); }
function lf(gj, hj) { T(gj, [[0.029, 0, 1], [0.029, 0.008, 1], [0.022, 0.018], [0.015, 0.030]], 24, { c: [hj, 0, 0], eixo: [0, 0, 1] }); }
function mf(gj, hj) {
if (hj === 0) {
kf(gj, 0.022); jf(gj, [0.022, 0.050, 0]);
Ob(gj, [0.022, 0.028, 0], [-0.028, 0.028, 0], 0.0125, 14);
cf(gj, -0.028, 0, 0.022, 0.266, 0.153, 0.0100, 0.178);
} else if (hj === 1) {
lf(gj, 0.022); Ob(gj, [0.022, 0, 0.028], [0.022, 0, 0.040], 0.0140, 12); jf(gj, [0.022, 0.006, 0.040]);
Ob(gj, [0.022, -0.006, 0.037], [-0.028, -0.006, 0.037], 0.0125, 14);
cf(gj, -0.028, 0.037, -0.012, 0.239, 0.162, 0.0100, 0.147);
} else if (hj === 2) {
[-1, 1].forEach(function (ij) { kf(gj, ij * 0.1); jf(gj, [ij * 0.1, 0.048, 0]); });
Ob(gj, [-0.1, 0.034, 0], [0.1, 0.034, 0], 0.0115, 12);
cf(gj, 0, 0, 0.030, 0.272, 0.162, 0.0100, 0.180);
} else {
[-1, 1].forEach(function (ij) { lf(gj, ij * 0.1); Ob(gj, [ij * 0.1, 0, 0.028], [ij * 0.1, 0, 0.066], 0.0140, 12); jf(gj, [ij * 0.1, 0.006, 0.066]); });
Ob(gj, [-0.1, 0, 0.065], [0.1, 0, 0.065], 0.0115, 12);
cf(gj, 0, 0.065, -0.012, 0.235, 0.162, 0.0100, 0.143);
}
}
function nf(gj, hj) {
var ij = hj ? 0.052 : 0, jj = hj ? 0.249 : 0.178, kj = hj ? 0.235 : 0.265, lj = hj ? 0.006 : 0.008;
if (hj) {
T(gj, [[0.02975, 0, 1], [0.02975, 0.012, 1], [0.022, 0.014]], 24, { c: [0, 0, 0], eixo: [0, 0, 1] });
Ob(gj, [0, 0, 0.010], [0, 0.006, ij], 0.0165, 16);
Ob(gj, [0, 0.006, ij], [0, 0.050, ij], 0.0165, 16);
} else T(gj, [[0.025, 0, 1], [0.025, 0.010, 1], [0.0125, 0.0105]], 24, { c: [0, 0, 0] });
W(gj, [[0, lj, ij], [0, kj, ij], [0, kj, jj - 0.012]], 0.0105, 12, { rc: 0.040, up: [1, 0, 0] });
T(gj, [[0.017, 0, 1], [0.017, 0.070, 1], [0.0155, 0.072, 1], [0.0155, 0.084, 1], [0, 0.0845]], 18, { c: [0, kj - 0.030, jj] });
T(gj, [[0.012, 0, 1], [0.012, 0.022, 1], [0.008, 0.023]], 12, { c: [0, kj - 0.030, jj], eixo: [0, -1, 0] });
Ob(gj, [0, kj + 0.050, jj + 0.006], [0, kj + 0.070, jj + 0.044], 0.0050, 8);
}
function pf(gj) {
T(gj, [[0.030, 0, 1], [0.030, 0.012, 1], [0.022, 0.0125, 1], [0.022, 0.090, 1], [0.012, 0.092]], 24, { c: [0, 0, 0] });
Ob(gj, [0, 0.047, 0], [0.075, 0.047, 0], 0.022, 18);
Ob(gj, [0.065, 0.060, 0], [0.065, 0.123, 0], 0.0045, 8);
cf(gj, 0, 0, 0.088, 0.373, 0.195, 0.0110, 0.243);
}
function qf(gj, hj) {
if (gj >= 144 && gj <= 147) { af(hj, gj - 144); return; }
if (gj >= 168) {
if (gj <= 170) ef(hj, gj - 168); else if (gj <= 174) hf(hj, gj - 171); else if (gj <= 178) mf(hj, gj - 175);
else if (gj <= 180) nf(hj, gj === 180); else pf(hj);
return;
}
if (gj >= 164) { bf(hj, gj - 164); return; }
if (gj >= 156) {
var ij = gj < 160 ? $c : cd, jj = gj < 160 ? ad : dd, kj = (gj - 156) % 4;
if (kj === 0) Ve(hj, ij, jj);
else if (kj === 1) We(hj, jj);
else if (kj === 2) Xe(hj, ij, jj, 0.056, false);
else { Ye(hj, jj, 0.090); Rc(hj, 0.020, 0.229, 0.0765, 0.0095, 0.137, 0.090); }
return;
}
var lj = gj < 136 ? [Jc, Kc, gj - 130] : gj < 140 ? [Lc, Mc, gj - 136]
: gj < 144 ? [Nc, Oc, gj - 140] : gj < 152 ? [Pc, Qc, gj - 148] : [Ze, _e, gj - 152];
var mj = lj[0], nj = lj[1], oj = lj[2];
if (oj === 0) Ve(hj, mj, nj);
else if (oj === 1) We(hj, nj);
else if (oj === 2) Xe(hj, mj, nj, gj < 136 ? 0.060 : gj < 140 ? 0.072 : gj < 152 ? 0.050 : 0.052, gj >= 136 && gj < 140);
else if (oj === 3) { Ye(hj, nj, 0.090); Rc(hj, 0.020, 0.229, 0.0735, 0.0095, 0.152, 0.090); }
else if (oj === 4) { Ye(hj, nj, 0.092); Ue(hj, 0.092, 0.102, 0.205); }
else {
Te(hj, 0, 0.026);
Ob(hj, [0, 0, 0.030], [0, 0, 0.050], 0.0135, 12);
Ob(hj, [0, -0.014, 0.050], [0, 0.020, 0.050], 0.0136, 14);
Ue(hj, 0.050, 0.104, 0.205);
nj(hj, [0.008, 0, 0.056], [0.707, 0, 0.707]);
}
}
function rf(gj) {
lc(gj, 0); mc(gj, 0.259, 0.1405);
T(gj, [[0.0160, 0, 1], [0.0145, 0.102, 1], [0.010, 0.108]], 16, { c: [0, 0.150, -0.004], eixo: [0, 1, 0.03] });
Sb(gj, [[0, 0.258, -0.018], [0, 0.262, 0.002], [0, 0.265, 0.030], [0, 0.270, 0.058], [0, 0.278, 0.084], [0, 0.2845, 0.104]],
[[0.010, 0.0035], [0.015, 0.0065], [0.0105, 0.0048], [0.0115, 0.0042], [0.0165, 0.0042], [0.0185, 0.0034]], 10, 3);
}
function sf(gj) {
Vd(gj, 0, 0, 0.064, 0.050);
Ld(gj, [[0, 0.008, -0.002], [0, 0.140, 0.004], [0, 0.215, 0.030], [0, 0.270, 0.066]], [[0.0245, 0.019], [0.0200, 0.0155], [0.0215, 0.016], [0.0215, 0.016]], 4);
Ld(gj, [[0, 0.272, 0.052], [0, 0.258, 0.082], [0, 0.243, 0.122], [0, 0.235, 0.140]], [[0.0215, 0.017], [0.0215, 0.014], [0.020, 0.010], [0.019, 0.008]], 4);
Ld(gj, [[0, 0.285, 0.036], [0, 0.306, 0.046], [0, 0.291, 0.076], [0, 0.272, 0.110]], [[0.012, 0.0055], [0.0145, 0.0055], [0.0145, 0.0048], [0.014, 0.0042]], 4);
}
function tf(gj) {
T(gj, [[0.02785, 0, 1], [0.02785, 0.006, 1], [0.024, 0.010], [0.019, 0.080], [0.020, 0.096, 1], [0, 0.097]], 24, { c: [0, 0, 0] });
Ld(gj, [[0, 0.103, -0.026], [0, 0.108, 0.010], [0, 0.106, 0.052], [0, 0.099, 0.084]], [[0.019, 0.006], [0.0225, 0.0058], [0.022, 0.0048], [0.021, 0.0045]], 4);
Ob(gj, [-0.032, 0.022, 0], [0.032, 0.022, 0], 0.0055, 10);
}
function uf(gj) {
T(gj, [[0.030, 0, 1], [0.030, 0.012, 1], [0.022, 0.0125, 1], [0.022, 0.118, 1], [0.0205, 0.119, 1], [0.022, 0.121, 1], [0.022, 0.148, 1], [0, 0.1485]], 24, { c: [0, 0, 0] });
Ob(gj, [0, 0.096, 0.016], [0, 0.074, 0.116], 0.0125, 14);
T(gj, [[0.0138, 0, 1], [0.0138, 0.018, 1], [0.010, 0.019]], 14, { c: [0, 0.077, 0.112], eixo: B([0, -0.97, 0.26]) });
Ob(gj, [0, 0.136, 0.018], [0, 0.140, 0.100], 0.0048, 8);
}
function vf(gj) {
T(gj, [[0.030, 0, 1], [0.030, 0.012, 1], [0.022, 0.0125, 1], [0.022, 0.090, 1], [0.012, 0.092]], 24, { c: [0, 0, 0] });
Ob(gj, [0, 0.047, 0], [0.075, 0.047, 0], 0.022, 18);
Ob(gj, [0.065, 0.060, 0], [0.065, 0.122, 0], 0.0045, 8);
cf(gj, 0, 0, 0.088, 0.2686, 0.128, 0.0105, 0.191);
}
function wf(gj, hj) {
T(gj, [[0.030, 0, 1], [0.030, 0.012, 1], [0.0127, 0.0125]], 24, { c: [0, 0, 0] });
if (hj === 2) {
W(gj, [[0, 0.008, 0], [0, 0.345, 0], [0, 0.345, 0.172]], 0.0127, 12, { rc: 0.042, up: [1, 0, 0] });
T(gj, [[0.0227, 0, 1], [0.0227, 0.082, 1], [0.020, 0.084, 1], [0.0227, 0.086, 1], [0.0227, 0.106, 1], [0, 0.1065]], 20, { c: [0, 0.2976, 0.1876] });
Ob(gj, [0, 0.394, 0.196], [0, 0.424, 0.262], 0.0050, 8);
return;
}
var ij = hj ? 0.169 : 0.121, jj = hj ? 0.303 : 0.185, kj = [0, 0.906, -0.423], lj = 0.086;
W(gj, [[0, 0.008, 0], [0, 0.062, 0], [0, jj + 0.020, ij - 0.012]], 0.0127, 12, { rc: 0.030, up: [1, 0, 0] });
T(gj, [[0.0227, 0, 1], [0.0227, lj - 0.024, 1], [0.020, lj - 0.022, 1], [0.0227, lj - 0.020, 1], [0.0227, lj, 1], [0, lj + 0.0005]], 20, { c: [0, jj, ij], eixo: B(kj) });
Ob(gj, [0, jj + 0.084, ij - 0.030], [0, jj + 0.127, ij + 0.002], 0.0050, 8);
}
function xf(gj, hj) {
if (hj) {
T(gj, [[0.0277, 0, 1], [0.0277, 0.004, 1], [0.0245, 0.010], [0.020, 0.090], [0.0218, 0.094, 1], [0.0218, 0.112, 1], [0, 0.114]], 24, { c: [0, 0, 0] });
Ld(gj, [[0, 0.114, -0.012], [0, 0.122, 0.014], [0, 0.128, 0.044], [0, 0.131, 0.070]], [[0.014, 0.008], [0.012, 0.006], [0.009, 0.0048], [0.0075, 0.0042]], 3);
Ob(gj, [0.015, 0.030, 0], [0.032, 0.030, 0], 0.0065, 10);
return;
}
T(gj, [[0.0245, 0, 1], [0.0245, 0.010], [0.0225, 0.085], [0.0238, 0.089, 1], [0.0238, 0.105, 1], [0, 0.107]], 24, { c: [0, 0, 0] });
Ld(gj, [[0, 0.056, 0.008], [0, 0.066, 0.052], [0, 0.078, 0.098], [0, 0.082, 0.122]], [[0.018, 0.015], [0.0165, 0.0125], [0.0175, 0.0100], [0.0165, 0.0085]], 3);
T(gj, [[0.0085, 0, 1], [0.0085, 0.008]], 12, { c: [0, 0.072, 0.108], eixo: B([0, -0.96, 0.29]) });
Ld(gj, [[0, 0.108, -0.014], [0, 0.116, 0.014], [0, 0.123, 0.044], [0, 0.128, 0.070]], [[0.014, 0.008], [0.012, 0.0062], [0.009, 0.0048], [0.0078, 0.0044]], 3);
}
function yf(gj, hj) {
if (hj) {
T(gj, [[0.028, 0, 1], [0.027, 0.012], [0.021, 0.060], [0.0235, 0.088, 1], [0.0235, 0.102], [0.015, 0.110], [0, 0.111]], 24, { c: [0, 0, 0] });
Ld(gj, [[0, 0.104, -0.020], [0, 0.114, 0.006], [0, 0.124, 0.036], [0, 0.133, 0.066]], [[0.016, 0.008], [0.019, 0.0075], [0.016, 0.0055], [0.010, 0.004]], 2.6);
Ob(gj, [0, 0.030, 0.022], [0, 0.030, 0.032], 0.0075, 12);
return;
}
T(gj, [[0.026, 0, 1], [0.025, 0.012], [0.0235, 0.062, 1], [0.0245, 0.072], [0.0235, 0.082], [0.014, 0.090], [0, 0.091]], 24, { c: [0, 0, 0] });
Ld(gj, [[0, 0.036, 0.008], [0, 0.052, 0.048], [0, 0.058, 0.082], [0, 0.055, 0.108]], [[0.019, 0.017], [0.015, 0.012], [0.0145, 0.0095], [0.0140, 0.0085]], 2.8);
T(gj, [[0.0095, 0, 1], [0.0095, 0.008]], 12, { c: [0, 0.052, 0.100], eixo: B([0, -0.95, 0.31]) });
Ld(gj, [[0, 0.086, -0.022], [0, 0.096, 0.006], [0, 0.104, 0.040], [0, 0.113, 0.076]], [[0.018, 0.008], [0.021, 0.0078], [0.018, 0.0058], [0.011, 0.0042]], 2.6);
}
function zf(gj, hj) {
if (gj === 182) rf(hj); else if (gj === 183) sf(hj); else if (gj === 184) tf(hj);
else if (gj === 185) Pd(hj, 0.1543); else if (gj === 186) Pd(hj, 0.2872);
else if (gj === 187) uf(hj); else if (gj === 188) vf(hj);
else if (gj <= 191) wf(hj, gj - 189); else if (gj <= 193) xf(hj, gj === 193); else yf(hj, gj === 195);
}
function Af(gj) {
var hj = -0.0505, ij = 0.0085;
T(gj, [[0.026, 0, 1], [0.027, 0.006], [0.0265, 0.012]], 20, { c: [hj + 0.004, 0, 0] });
W(gj, [[hj + 0.004, 0.008, 0], [hj + 0.004, 0.050, 0], [ij, 0.085, 0]], 0.0255, 16, { rc: 0.028, up: [0, 0, 1] });
Ob(gj, [ij, 0.085, -0.024], [ij, 0.085, 0.032], 0.028, 18);
Ld(gj, [[ij + 0.006, 0.092, 0.034], [ij + 0.034, 0.125, 0.040], [ij + 0.062, 0.160, 0.044]], [[0.008, 0.005], [0.0075, 0.004], [0.010, 0.0038]], 4);
W(gj, [[hj, 0.040, 0], [hj, 0.311, 0], [hj, 0.311, 0.123]], 0.0145, 12, { rc: 0.062, up: [1, 0, 0] });
Ob(gj, [hj, 0.311, 0.121], [hj, 0.311, 0.256], 0.0158, 14);
T(gj, [[0.012, 0, 1], [0.012, 0.012, 1], [0.008, 0.013]], 12, { c: [hj, 0.299, 0.231], eixo: [0, -1, 0] });
}
function Bf(gj, hj, ij) {
var jj = hj ? 0 : -0.055, kj = hj ? 0.110 : 0.055;
fc(gj, jj - 0.025, jj + 0.025, 0, 0.008, -0.025, 0.025, null, 0.002);
Sb(gj, [[jj, 0.006, 0], [jj, 0.140, 0.014], [jj, 0.252, 0.026], [jj, 0.270, 0.040], [jj, 0.2737, 0.075], [jj, 0.2745, 0.160], [jj, 0.2745, 0.2553]],
[[0.0123, 0.016], [0.0125, 0.013], [0.0155, 0.011], [0.019, 0.0088], [0.0225, 0.0086], [0.0235, 0.0082], [0.0235, 0.0075]], 14, 6);
T(gj, [[0.0112, 0, 1], [0.0112, 0.030, 1], [0.008, 0.031]], 16, { c: [jj, 0.2665, 0.2364], eixo: [0, -1, 0] });
fc(gj, kj - 0.0252, kj + 0.0252, 0, 0.008, -0.025, 0.025, null, 0.002);
T(gj, [[0.0193, 0, 1], [0.0193, 0.067, 1], [0.0175, 0.069, 1], [0.0193, 0.071, 1], [0.0193, 0.089, 1], [0.010, 0.090]], 20, { c: [kj, 0.007, 0] });
Ld(gj, [[kj, 0.0905, -0.017], [kj, 0.092, 0.020], [kj, 0.092, 0.095]], [[0.014, 0.0055], [0.0155, 0.0048], [0.019, 0.0042]], 5);
if (!hj) return;
fc(gj, -0.135, -0.085, 0, 0.008, -0.025, 0.025, null, 0.002);
T(gj, [[0.014, 0, 1], [0.014, 0.080, 1], [0.012, 0.082]], 16, { c: [-0.110, 0.007, 0] });
T(gj, [[0.012, 0, 1], [0.017, 0.012], [0.017, 0.044, 1], [0.015, 0.046]], 18, { c: [-0.110, 0.105, -0.020], eixo: [0, 0, 1] });
var lj = ja("face", "Face da ducha", "Preto"); T(lj.m, [[0.011, 0, 1], [0.011, 0.003]], 14, { c: [-0.110, 0.105, 0.0255], eixo: [0, 0, 1] }); ij.push(lj);
}
function Cf(gj) {
var hj = 0.1875;
T(gj, [[0.033, 0, 1], [0.033, 0.019, 1], [0.031, 0.021], [0.0127, 0.022]], 28, { c: [0, 0, 0] });
W(gj, [[0, 0.015, 0], [0, 0.318, 0], [0, 0.318, hj - 0.018]], 0.0127, 14, { rc: 0.070, up: [1, 0, 0] });
T(gj, [[0.0205, 0, 1], [0.0225, 0.003, 1], [0.0225, 0.078, 1], [0.020, 0.080, 1], [0.0225, 0.083, 1], [0.0225, 0.116, 1], [0, 0.117]], 24, { c: [0, 0.292, hj] });
T(gj, [[0.0165, 0, 1], [0.0165, 0.033, 1], [0.012, 0.035]], 18, { c: [0, 0.292, hj], eixo: [0, -1, 0] });
Ob(gj, [0, 0.398, hj + 0.014], [0, 0.4155, hj + 0.0655], 0.0055, 10);
}
function Df(gj, hj) {
T(gj, [[0.029, 0, 1], [0.029, 0.005, 1], [0.0255, 0.007], [0.0245, 0.062, 1], [0.0232, 0.063, 1], [0.0245, 0.065, 1], [0.0245, 0.104, 1], [0.020, 0.108, 1], [0.020, 0.114], [0, 0.115]], 24, { c: [0, 0, 0] });
Ld(gj, [[0, 0.119, -0.022], [0, 0.124, 0.008], [0, 0.129, 0.046], [0, 0.135, 0.090]], [[0.019, 0.008], [0.020, 0.0085], [0.014, 0.0055], [0.009, 0.0032]], 2.6);
Ob(gj, [0, 0.030, 0.006], [0, 0.100, 0.086], 0.0175, 16);
Sb(gj, [[0, 0.096, 0.080], [0, 0.126, 0.114], [0, 0.150, 0.138], [0, 0.162, 0.158], [0, 0.156, 0.178]],
[[0.0175, 0.0175], [0.0165, 0.0165], [0.019, 0.019], [0.022, 0.020], [0.021, 0.0165]], 14, 2.2);
var ij = ja("face", "Face do arejador", "Preto"); T(ij.m, [[0.015, 0, 1], [0.015, 0.012]], 16, { c: [0, 0.146, 0.176], eixo: B([0, -0.86, 0.52]) }); hj.push(ij);
}
function Ef(gj, hj, ij, jj, kj) {
Ob(gj, [hj - kj * 0.018, ij, jj], [hj, ij, jj], 0.0165, 14);
Ob(gj, [hj - kj * 0.007, ij, jj], [hj - kj * 0.007, ij + 0.070, jj], 0.0062, 10);
Ob(gj, [hj - kj * 0.007, ij + 0.069, jj], [hj - kj * 0.007, ij + 0.075, jj], 0.0072, 10);
}
function Ff(gj, hj) {
var ij = 0.052;
if (hj) {
[-1, 1].forEach(function (jj) {
T(gj, [[0.026, 0, 1], [0.026, 0.013, 1], [0.020, 0.0135], [0.016, 0.030, 1], [0.0155, 0.052]], 20, { c: [jj * 0.1, 0, 0] });
Ef(gj, jj * 0.161, ij, 0, jj);
});
Ob(gj, [-0.145, ij, 0], [0.145, ij, 0], 0.0155, 16);
} else {
T(gj, [[0.0275, 0, 1], [0.0275, 0.030, 1], [0.020, 0.032], [0.0165, 0.052]], 22, { c: [0, 0, 0] });
Ob(gj, [-0.018, ij, 0], [0.060, ij, 0], 0.0155, 16);
Ef(gj, 0.0715, ij, 0, 1);
}
cf(gj, 0, 0, ij, 0.347, 0.207, 0.0115, 0.216);
}
function Gf(gj, hj) {
var ij = hj ? 0.052 : 0.040;
if (hj) {
[-1, 1].forEach(function (jj) {
Te(gj, jj * 0.1, 0.026);
Ob(gj, [jj * 0.1, 0, 0.026], [jj * 0.1, 0, ij], 0.0150, 14);
Ef(gj, jj * 0.1605, 0, ij, jj);
});
Ob(gj, [-0.145, 0, ij], [0.145, 0, ij], 0.0155, 16);
} else {
Te(gj, 0, 0.030);
Ob(gj, [0, 0, 0.008], [0, 0, ij], 0.0165, 14);
Ob(gj, [-0.018, 0, ij], [0.058, 0, ij], 0.0155, 16);
Ef(gj, 0.069, 0, ij, 1);
}
cf(gj, 0, ij, 0, 0.294, 0.207, 0.0115, 0.164);
}
function Hf(gj, hj, ij) {
if (gj === 196) Af(hj); else if (gj <= 198) Bf(hj, gj === 198, ij); else if (gj === 199) Cf(hj);
else if (gj === 200) Df(hj, ij); else if (gj <= 202) Ff(hj, gj === 201); else Gf(hj, gj === 203);
}
function If(gj, hj, ij) {
var jj = B(ij);
T(gj, [[0.0115, 0, 1], [0.009, 0.012, 1], [0.0062, 0.014], [0.0062, 0.040, 1], [0.0095, 0.041, 1], [0.0095, 0.047]], 12, { c: hj, eixo: jj });
Rb(gj, w(hj, x(jj, 0.051)), jj, 0.0285, { N: 16 }, -Math.PI / 6);
}
function Jf(gj) {
T(gj, [[0.02365, 0, 1], [0.02365, 0.008, 1], [0.017, 0.030], [0.013, 0.052, 1], [0.009, 0.056]], 24, { c: [0, 0, 0] });
Sb(gj, [[0, 0.042, 0.004], [0, 0.048, 0.035], [0, 0.050, 0.070], [0, 0.050, 0.105], [0, 0.049, 0.122]],
[[0.011, 0.013], [0.0135, 0.010], [0.0135, 0.0078], [0.014, 0.0066], [0.011, 0.005]], 12, 3);
T(gj, [[0.009, 0, 1], [0.009, 0.007, 1], [0.006, 0.008]], 12, { c: [0, 0.0505, 0.115], eixo: B([0, -1, 0.14]) });
If(gj, [0, 0.026, 0], [0, 1, 0]);
}
function Kf(gj) {
T(gj, [[0.025, 0, 1], [0.025, 0.012, 1], [0.018, 0.035], [0.014, 0.055, 1], [0.0105, 0.058]], 24, { c: [0, 0, 0] });
cf(gj, 0, 0, 0.055, 0.2097, 0.1406, 0.0100, 0.131);
_e(gj, [0.004, 0.034, 0], [0.707, 0.707, 0]);
}
function Lf(gj) {
[-1, 1].forEach(function (hj) { Ze(gj, hj * 0.1015, 0); _e(gj, [hj * 0.1015, 0.016, 0], [0, 1, 0]); });
T(gj, [[0.025, 0, 1], [0.025, 0.012, 1], [0.014, 0.034, 1], [0.0105, 0.037]], 24, { c: [0, 0, 0] });
cf(gj, 0, 0, 0.034, 0.2101, 0.141, 0.0100, 0.128);
}
function Mf(gj) {
[-0.0862, 0, 0.0862].forEach(function (hj) {
T(gj, [[0.0145, 0, 1], [0.025, 0.006, 1], [0.025, 0.010, 1], [0.011, 0.026]], 24, { c: [hj, 0, 0] });
T(gj, [[0.009, 0, 1], [0.0085, 0.010]], 12, { c: [hj, 0.025, 0] });
Rb(gj, [hj, 0.0435, 0], [0, 1, 0], 0.0285, { N: 16 }, -Math.PI / 6);
});
Ob(gj, [-0.0862, 0.006, 0], [0.0862, 0.006, 0], 0.005, 8);
}
function Nf(gj) {
T(gj, [[0.0265, 0, 1], [0.0265, 0.006, 1], [0.017, 0.016], [0.0125, 0.045, 1], [0.010, 0.050]], 24, { c: [0, 0, 0] });
W(gj, [[0, 0.024, 0.004], [0, 0.046, 0.040], [0, 0.0535, 0.068], [0, 0.0495, 0.086], [0, 0.040, 0.090]], 0.0095, 12, { rc: 0.016, up: [1, 0, 0] });
If(gj, [0, 0.030, 0], [0, 1, 0]);
}
function Of(gj) {
Pb(gj, [0, 0, 0], [0, 0, 1], 0.026, 0.013, 28);
W(gj, [[0, 0, 0.010], [0, 0, 0.128], [0, -0.004, 0.146], [0, -0.022, 0.1505]], 0.0108, 14, { rc: 0.016, up: [1, 0, 0] });
fc(gj, -0.0135, 0.0135, -0.0135, 0.0135, 0.092, 0.120, null, 0.008);
If(gj, [0, 0.006, 0.106], [0, 1, 0]);
}
function Pf(gj, hj, ij) {
Ob(gj, [hj - 0.008, ij, 0], [hj + 0.010, ij, 0], 0.0075, 12);
Ob(gj, [hj + 0.005, ij, 0], [hj + 0.005, ij + 0.034, 0], 0.0030, 8);
}
function Qf(gj, hj, ij, jj) {
var kj = hj - 0.012;
T(gj, [[0.025, 0, 1], [0.025, 0.009, 1], [0.021, 0.010]], 28, { c: [0, 0, 0] });
Rf(gj, [[0.008, 0.0195], [hj * 0.55, 0.0165], [hj, 0.0185]]);
Sb(gj, [[0, kj - 0.006, 0], [0, kj, 0.028], [0, kj + 0.002, 0.060], [0, kj - 0.004, 0.095], [0, kj - 0.009, 0.116]],
[[0.016, 0.017], [0.0165, 0.012], [0.017, 0.0085], [0.0175, 0.0065], [0.0175, 0.005]], 12, 6);
T(gj, [[0.009, 0, 1], [0.009, 0.006, 1], [0.006, 0.007]], 12, { c: [0, kj - 0.012, 0.108], eixo: B([0, -1, 0.36]) });
Ob(gj, [0, hj, 0], [0, hj + 0.010, 0], 0.012, 14);
Rf(gj, [[hj + 0.009, 0.0165], [ij, 0.0185]]);
if (jj) Pf(gj, 0.024, 0.028);
}
function Rf(gj, hj) {
var ij = C(), jj = gj.v.length / 3, kj = gj.f.length, lj;
L(ij, hj.map(function (mj) { return O(mj[0], 0, 0, mj[1], mj[1], 0.005, 2); }));
for (lj = 0; lj < ij.v.length; lj++) gj.v.push(ij.v[lj]);
for (lj = 0; lj < ij.f.length; lj++) gj.f.push(ij.f[lj] + jj);
J(gj, kj);
}
function Sf(gj, hj, ij) {
var jj = hj;
T(gj, [[0.0275, 0, 1], [0.0275, 0.012, 1], [0.019, 0.013]], 28, { c: [0, 0, 0] });
if (hj) { Ob(gj, [0, 0.010, 0], [0, hj + 0.012, 0], 0.0178, 24); T(gj, [[0.019, 0, 1], [0.019, 0.010, 1], [0.0178, 0.011]], 24, { c: [0, hj - 0.002, 0] }); }
Ob(gj, [0, jj + 0.012, 0], [0, jj + 0.122, 0], 0.0175, 24);
Ob(gj, [0, jj + 0.082, 0.010], [0, jj + 0.103, 0.104], 0.0115, 16);
T(gj, [[0.0125, 0, 1], [0.0125, 0.014, 1], [0.008, 0.015]], 14, { c: [0, jj + 0.101, 0.098], eixo: B([0, -1, 0.18]) });
Ob(gj, [0, jj + 0.122, 0], [0, jj + 0.130, 0], 0.012, 16);
T(gj, [[0.017, 0, 1], [0.0175, 0.030, 1], [0.0175, 0.033, 1], [0, 0.0355]], 24, { c: [0, jj + 0.129, 0] });
if (ij) Pf(gj, 0.0205, jj + 0.030);
}
function Tf(gj, hj, ij) {
T(gj, [[0.0265, 0, 1], [0.0265, 0.004, 1], [0.0205, 0.028], [0.016, 0.052], [0.0175, 0.066 + hj, 1], [0.012, 0.070 + hj]], 28, { c: [0, 0, 0] });
W(gj, [[0, 0.030 + hj, 0.002], [0, 0.060 + hj, 0.040], [0, 0.080 + hj, 0.080], [0, 0.080 + hj, 0.112], [0, 0.060 + hj, 0.122]], 0.0112, 14, { rc: 0.018, up: [1, 0, 0] });
T(gj, [[0.0122, 0, 1], [0.0122, 0.008, 1], [0.008, 0.009]], 14, { c: [0, 0.064 + hj, 0.1205], eixo: B([0, -1, 0.14]) });
Ob(gj, [0, 0.068 + hj, 0], [0, 0.078 + hj, 0], 0.0125, 14);
T(gj, [[0.0165, 0, 1], [0.0158, 0.010], [0.0215, 0.028, 1], [0.0205, 0.033, 1], [0, 0.035]], 6 * 3, { c: [0, 0.077 + hj, 0] });
if (ij) Pf(gj, 0.022, 0.018);
}
function Uf(gj, hj) {
if (gj === 205) Jf(hj); else if (gj === 206) Kf(hj); else if (gj === 207) Lf(hj); else if (gj === 208) Mf(hj);
else if (gj === 209) Nf(hj); else if (gj === 210) yc(hj, If); else if (gj === 211) zc(hj, If); else if (gj === 212) Of(hj);
else if (gj === 213) Qf(hj, 0.096, 0.142, false); else if (gj === 214) Qf(hj, 0.108, 0.157, true); else if (gj === 215) Qf(hj, 0.250, 0.296, false);
else if (gj <= 217) Sf(hj, 0, gj === 217); else if (gj <= 219) Sf(hj, 0.158, gj === 219);
else Tf(hj, gj === 221 ? 0.030 : 0, gj === 221);
}
function Vf(gj, hj) {
var ij = ja("sensor", "Janela do sensor", "Preto");
hj.forEach(function (jj) { T(ij.m, [[0.0055, 0, 1], [0.0055, 0.0025]], 12, { c: jj, eixo: [0, 0, 1] }); });
gj.push(ij);
}
function Wf(gj, hj, ij) { var jj = ja("anel", "Anel luminoso", "Preto"); T(jj.m, [[0.0245, 0, 1], [0.0245, 0.004]], 28, { c: [hj, ij, 0] }); gj.push(jj); }
function Xf(gj, hj) {
T(gj, [[0.025, 0, 1], [0.025, 0.004, 1], [0.0235, 0.006]], 28, { c: [0, 0, 0] });
T(gj, [[0.025, 0, 1], [0.025, 0.006, 1], [0.018, 0.0065]], 28, { c: [0, 0.008, 0] });
Wf(hj, 0, 0.004);
Sb(gj, [[0, 0.012, 0], [0, 0.122, 0], [0, 0.141, 0.006], [0, 0.1475, 0.022], [0, 0.1465, 0.070], [0, 0.1470, 0.134]],
[[0.0175, 0.0145], [0.0175, 0.0135], [0.0175, 0.0110], [0.0175, 0.0080], [0.0175, 0.0062], [0.0175, 0.0042]], 14, 6);
}
function Yf(gj, hj) {
T(gj, [[0.025, 0, 1], [0.025, 0.004]], 28, { c: [0, 0, 0] });
Wf(hj, 0, 0.004);
T(gj, [[0.025, 0, 1], [0.024, 0.008, 1], [0.012, 0.012]], 28, { c: [0, 0.008, 0] });
cf(gj, 0, 0, 0.016, 0.218, 0.142, 0.01025, 0.133);
}
function Zf(gj, hj) {
T(gj, [[0.0295, 0, 1], [0.0295, 0.098, 1], [0.027, 0.0995, 1], [0.029, 0.101, 1], [0.029, 0.132, 1], [0.012, 0.136]], 28, { c: [0, 0, 0] });
Ld(gj, [[0, 0.142, -0.026], [0, 0.147, 0.010], [0, 0.150, 0.070], [0, 0.149, 0.128]], [[0.022, 0.011], [0.029, 0.0130], [0.022, 0.0100], [0.015, 0.0055]], 3);
Vf(hj, [[0, 0.046, 0.028], [0, 0.064, 0.028]]);
}
function _f(gj, hj) {
Sb(gj, [[0, 0.002, 0], [0, 0.062, 0], [0, 0.098, 0.008], [0, 0.120, 0.035], [0, 0.129, 0.074], [0, 0.126, 0.134]],
[[0.028, 0.019], [0.026, 0.019], [0.0245, 0.018], [0.022, 0.0130], [0.020, 0.0100], [0.016, 0.0065]], 16, 2.6);
T(gj, [[0.009, 0, 1], [0.009, 0.006, 1], [0.006, 0.007]], 12, { c: [0, 0.121, 0.128], eixo: B([0, -1, 0.17]) });
Vf(hj, [[0, 0.038, 0.0180], [0, 0.056, 0.0180]]);
}
function $f(gj, hj, ij, jj, kj, lj, mj) {
T(gj, [[0.0325, 0, 1], [0.0325, 0.009, 1], [jj, 0.0105, 1], [jj, ij, 1], [0.012, ij + 0.002]], 28, { c: [0, 0, 0] });
cf(gj, 0, 0, ij, kj, lj, 0.01025, mj);
Vf(hj, [[0, 0.034, jj - 0.001], [0, 0.052, jj - 0.001]]);
}
function ag(gj, hj, ij) {
var jj = gj;
if (ij) { var kj = ja("caixa", "Caixa do sensor", "Branco"); jj = kj.m; hj.push(kj); }
fc(jj, -0.046, 0.046, 0.012, 0.152, 0, 0.070, null, 0.018);
Vf(hj, [[0, 0.094, 0.069]]);
Ob(gj, [0, 0.014, 0.034], [0, -0.002, 0.036], 0.0110, 14);
W(gj, [[0, 0.000, 0.034], [0, 0.000, 0.070], [0, 0.016, 0.212]], 0.0090, 12, { rc: 0.020, up: [1, 0, 0] });
T(gj, [[0.0105, 0, 1], [0.0105, 0.012]], 14, { c: [0, 0.018, 0.2095], eixo: [0, -1, 0] });
}
function bg(gj, hj) {
var ij = ja("placa", "Placa de inox", "Inox");
fc(ij.m, -0.0735, 0.0735, 0.091, 0.255, 0, 0.0141, null, 0.008); hj.push(ij);
Vf(hj, [[0, 0.188, 0.0135], [0, 0.206, 0.0135]]);
[-1, 1].forEach(function (jj) { [0.104, 0.242].forEach(function (kj) { T(gj, [[0.005, 0, 1], [0.005, 0.0022]], 10, { c: [jj * 0.060, kj, 0.0138], eixo: [0, 0, 1] }); }); });
Pb(gj, [0, 0.087, 0], [0, 0, 1], 0.0275, 0.009, 28);
W(gj, [[0, 0.087, 0.006], [0, 0.087, 0.200], [0, 0.066, 0.2225], [0, 0.004, 0.2226]], 0.01025, 12, { rc: 0.030, up: [1, 0, 0] });
}
function cg(gj) {
T(gj, [[0.030, 0, 1], [0.030, 0.006, 1], [0.028, 0.007]], 28, { c: [0, 0, 0] });
Sb(gj, [[0, 0.006, 0], [0, 0.040, -0.002], [0, 0.066, -0.006], [0, 0.086, -0.012]], [[0.027, 0.028], [0.022, 0.024], [0.019, 0.021], [0.0172, 0.0180]], 16, 2.4);
T(gj, [[0.0172, 0, 1], [0.0172, 0.006, 1], [0.0145, 0.0065, 1], [0.0145, 0.010, 1], [0.0172, 0.0105, 1], [0.0172, 0.020], [0.010, 0.022]], 20, { c: [0, 0.086, -0.012], eixo: B([0, 0.866, -0.5]) });
Sb(gj, [[0, 0.052, 0.006], [0, 0.066, 0.052], [0, 0.072, 0.095], [0, 0.063, 0.121]], [[0.016, 0.014], [0.014, 0.011], [0.0135, 0.0095], [0.012, 0.007]], 14, 2.4);
T(gj, [[0.0085, 0, 1], [0.0085, 0.006]], 12, { c: [0, 0.060, 0.110], eixo: B([0, -0.94, 0.34]) });
Pf(gj, 0.029, 0.018);
}
function dg(gj, hj) {
T(gj, [[0.035, 0, 1], [0.035, 0.004, 1], [0.0225, 0.012], [0.019, 0.022]], 32, { c: [0, 0, 0], eixo: [0, 0, 1] });
T(gj, [[0.0205, 0, 1], [0.0205, 0.040, 1], [0.017, 0.048], [0.006, 0.050]], 24, { c: [0, 0, 0.020], eixo: [0, 0, 1] });
Ob(gj, [0, 0, 0.002], [0, 0, -0.029], 0.016, 16);
Ob(gj, [-0.035, 0, -0.015], [0.035, 0, -0.015], 0.0135, 14);
var ij = ja("quente", "Marca da água quente", "Vermelho"), jj = ja("fria", "Marca da água fria", "Azul");
T(ij.m, [[0.0028, 0, 1], [0.0028, 0.0015]], 10, { c: [-0.007, 0.006, 0.069], eixo: [0, 0, 1] });
T(jj.m, [[0.0028, 0, 1], [0.0028, 0.0015]], 10, { c: [0.007, 0.006, 0.069], eixo: [0, 0, 1] });
hj.push(ij); hj.push(jj);
var kj = ja("entradas", "Entradas embutidas", d, true);
[-1, 1].forEach(function (lj) { Ob(kj.m, [lj * 0.030, 0, -0.015], [lj * 0.042, 0, -0.015], 0.012, 10); });
hj.push(kj);
}
function eg(gj) {
[-0.026, 0.026].forEach(function (hj) { T(gj, [[0.0225, 0, 1], [0.0225, 0.006, 1], [0.012, 0.008]], 24, { c: [hj, 0, 0] }); });
Ob(gj, [-0.026, 0.006, 0], [-0.026, 0.040, 0], 0.012, 16);
Ob(gj, [-0.026, 0.028, 0], [0.026, 0.028, 0], 0.011, 14);
T(gj, [[0.016, 0, 1], [0.016, 0.046, 1], [0.0135, 0.047, 1], [0.0135, 0.052, 1], [0.0165, 0.053, 1], [0.0165, 0.067], [0.009, 0.069]], 20, { c: [0.026, 0.006, 0] });
cf(gj, -0.026, 0, 0.038, 0.261, 0.147, 0.0095, 0.185);
}
function fg(gj, hj, ij) {
T(gj, [[0.0172, 0, 1], [0.0172, 0.004, 1], [0.0145, 0.0045, 1], [0.0145, 0.009, 1], [0.0172, 0.0095, 1], [0.0172, 0.019], [0.010, 0.021]], 20, { c: hj, eixo: B(ij || [0, 1, 0]) });
}
function gg(gj, hj, ij, jj, kj) {
T(gj, [[0.022, 0, 1], [0.022, 0.004, 1], [0.0172, 0.006, 1], [0.0172, hj - 0.021, 1], [0.012, hj - 0.020]], 28, { c: [0, 0, 0] });
fg(gj, [0, hj - 0.021, 0]);
Sb(gj, [[0, jj, 0.006], [0, kj - 0.006, ij * 0.55], [0, kj - 0.003, ij - 0.022], [0, kj - 0.010, ij - 0.006]], [[0.0135, 0.012], [0.0125, 0.0095], [0.0135, 0.0095], [0.011, 0.0065]], 14, 2.4);
T(gj, [[0.0085, 0, 1], [0.0085, 0.006]], 12, { c: [0, kj - 0.013, ij - 0.011], eixo: B([0, -0.9, 0.43]) });
}
function hg(gj) {
var hj = [0, 0.866, 0.5];
T(gj, [[0.022, 0, 1], [0.022, 0.004, 1], [0.0185, 0.006]], 28, { c: [0, 0, 0] });
Ob(gj, [0, 0.002, 0], [0, 0.082, 0.046], 0.0172, 24);
fg(gj, [0, 0.080, 0.045], hj);
Sb(gj, [[0, 0.046, 0.030], [0, 0.066, 0.066], [0, 0.070, 0.100], [0, 0.062, 0.118]], [[0.0135, 0.012], [0.0125, 0.0100], [0.0135, 0.0095], [0.011, 0.0065]], 14, 2.4);
T(gj, [[0.0085, 0, 1], [0.0085, 0.006]], 12, { c: [0, 0.058, 0.110], eixo: B([0, -0.94, 0.34]) });
}
function ig(gj) {
T(gj, [[0.025, 0, 1], [0.025, 0.003, 1], [0.019, 0.010]], 28, { c: [0, 0, 0], eixo: [0, 0, 1] });
Ob(gj, [0, 0, 0.008], [0, 0, 0.129], 0.01725, 24);
fg(gj, [0, 0, 0.128], [0, 0, 1]);
Sb(gj, [[0, -0.008, 0.092], [0, -0.022, 0.108], [0, -0.035, 0.115]], [[0.0135, 0.0135], [0.013, 0.012], [0.0125, 0.0105]], 14, 2.2);
}
function jg(gj) {
var hj = B([0, 0.80, 0.60]), ij = [0, 0.166, 0.076];
T(gj, [[0.030, 0, 1], [0.030, 0.010, 1], [0.028, 0.012], [0.0127, 0.0125]], 28, { c: [0, 0, 0] });
W(gj, [[0, 0.008, 0], [0, 0.066, 0], [ij[0], ij[1], ij[2]]], 0.0127, 14, { rc: 0.040, up: [1, 0, 0] });
T(gj, [[0.0127, 0, 1], [0.021, 0.008, 1], [0.021, 0.046, 1], [0.018, 0.047, 1], [0.018, 0.051, 1], [0.021, 0.052, 1], [0.021, 0.066], [0.012, 0.068]], 24, { c: [ij[0], ij[1] - hj[1] * 0.010, ij[2] - hj[2] * 0.010], eixo: hj });
T(gj, [[0.0105, 0, 1], [0.0105, 0.012]], 12, { c: [0, 0.166, 0.100], eixo: B([0, -0.80, 0.60]) });
}
function kg(gj, hj) {
Pb(gj, [0, 0.0872, 0], [0, 0, 1], 0.035, 0.010, 36);
T(gj, [[0.021, 0, 1], [0.021, 0.010, 1], [0.015, 0.011, 1], [0.015, 0.020], [0.008, 0.022]], 28, { c: [0, 0.0872, 0.008], eixo: [0, 0, 1] });
Pb(gj, [0, 0.0117, 0], [0, 0, 1], 0.0160, 0.006, 24);
Ob(gj, [0, 0.0117, 0.004], [0, 0.0117, hj - 0.012], 0.0117, 20);
T(gj, [[0.0117, 0, 1], [0.0117, 0.006, 1], [0.0085, 0.012], [0.002, 0.013]], 20, { c: [0, 0.0117, hj - 0.013], eixo: [0, 0, 1] });
T(gj, [[0.0085, 0, 1], [0.0085, 0.004]], 12, { c: [0, 0.003, hj - 0.014], eixo: B([0, -0.94, 0.34]) });
}
function lg(gj) {
T(gj, [[0.0225, 0, 1], [0.0225, 0.004, 1], [0.019, 0.006, 1], [0.019, 0.090, 1], [0.014, 0.092, 1], [0.012, 0.104], [0.006, 0.106]], 28, { c: [0, 0, 0] });
W(gj, [[0, 0.104, 0], [0, 0.146, 0.004], [0, 0.146, 0.106]], 0.0050, 10, { rc: 0.012, up: [1, 0, 0] });
Ob(gj, [-0.022, 0.146, 0.106], [0.022, 0.146, 0.106], 0.0055, 10);
Sb(gj, [[0, 0.052, 0.008], [0, 0.066, 0.050], [0, 0.072, 0.086], [0, 0.064, 0.101]], [[0.0135, 0.012], [0.0125, 0.0095], [0.0135, 0.0095], [0.011, 0.0065]], 14, 2.4);
T(gj, [[0.0085, 0, 1], [0.0085, 0.006]], 12, { c: [0, 0.062, 0.095], eixo: B([0, -0.9, 0.43]) });
}
function mg(gj, hj, ij) {
if (gj === 222) Xf(hj, ij); else if (gj === 223) Yf(hj, ij); else if (gj === 224) Zf(hj, ij); else if (gj === 225) _f(hj, ij);
else if (gj === 226) $f(hj, ij, 0.085, 0.024, 0.220, 0.1419, 0.1344); else if (gj === 227) $f(hj, ij, 0.075, 0.0254, 0.360, 0.201, 0.257);
else if (gj <= 229) ag(hj, ij, gj === 229); else if (gj === 230) bg(hj, ij); else if (gj === 231) cg(hj); else if (gj === 232) dg(hj, ij);
else if (gj === 233) eg(hj); else if (gj === 234) gg(hj, 0.093, 0.107, 0.046, 0.0805); else if (gj === 235) gg(hj, 0.075, 0.093, 0.032, 0.054);
else if (gj === 236) hg(hj); else if (gj === 237) ig(hj); else if (gj === 238) jg(hj); else if (gj <= 240) kg(hj, gj === 239 ? 0.085 : 0.135);
else lg(hj);
}
function ng(gj, hj, ij) {
var jj = B(ij);
T(gj, [[0.0112, 0, 1], [0.0098, 0.012, 1], [0.0076, 0.014, 1], [0.0076, 0.023]], 10, { c: hj, eixo: jj });
T(gj, [[0.0130, 0.022, 1], [0.0158, 0.026, 1], [0.0170, 0.052, 1], [0.0140, 0.0565, 1], [0.006, 0.057]], 8, { c: hj, eixo: jj });
T(gj, [[0.0075, 0.0562, 1], [0.0075, 0.059, 1], [0.0045, 0.0595]], 10, { c: hj, eixo: jj });
}
function og(gj) {
Pb(gj, [0, 0, 0], [0, 0, 1], 0.026, 0.012, 24);
Ob(gj, [0, 0, 0.010], [0, 0, 0.070], 0.0112, 14);
fc(gj, -0.0135, 0.0135, -0.0135, 0.0135, 0.050, 0.077, null, 0.008);
ng(gj, [0, 0.006, 0.063], [0, 1, 0]);
Sb(gj, [[0, 0, 0.071], [0, -0.005, 0.081], [0, -0.016, 0.0865], [0, -0.029, 0.087]], [[0.0125, 0.0125], [0.0115, 0.0115], [0.0108, 0.0108], [0.0108, 0.0108]], 12);
tc(gj, [0, -0.028, 0.087], [0, -1, 0.364]);
}
function pg(gj) {
Pb(gj, [0, 0, 0], [0, 0, 1], 0.0263, 0.012, 24);
Ob(gj, [0, 0, 0.010], [0, 0, 0.110], 0.0108, 14);
Sb(gj, [[0, 0, 0.108], [0, 0, 0.132], [0, -0.001, 0.150], [0, -0.006, 0.164], [0, -0.015, 0.1725], [0, -0.025, 0.173]],
[[0.0128, 0.0128], [0.0132, 0.0132], [0.012, 0.012], [0.0105, 0.0105], [0.0088, 0.0088], [0.008, 0.008]], 14);
ng(gj, [0, 0.008, 0.1216], [0, 1, 0]);
}
function qg(gj, hj, ij) {
var jj = B(ij), kj = S(jj), lj = [hj[0] + jj[0] * 0.041, hj[1] + jj[1] * 0.041, hj[2] + jj[2] * 0.041];
T(gj, [[0.0115, 0, 1], [0.0062, 0.018], [0.0062, 0.033, 1], [0.009, 0.0335], [0.009, 0.0465, 1], [0.004, 0.049]], 8, { c: hj, eixo: jj });
[kj[0], [-kj[0][0], -kj[0][1], -kj[0][2]], kj[1], [-kj[1][0], -kj[1][1], -kj[1][2]]].forEach(function (mj) {
T(gj, [[0.0036, 0.004], [0.0064, 0.027, 1], [0.0035, 0.0295]], 5, { c: lj, eixo: mj });
});
}
function rg(gj, hj, ij) {
var jj = ij ? 0 : 0.0715, kj = ij ? 0.060 : 0, lj = ij ? 0.118 : 0.058;
if (ij) {
Pb(gj, [0, 0, 0], [0, 0, 1], 0.0263, 0.012, 14);
Ob(gj, [0, 0, 0.010], [0, 0, lj], 0.0112, 12);
} else {
T(gj, [[0.022, 0, 1], [0.022, 0.006, 1], [0.014, 0.018], [0.0112, 0.034], [0.0135, 0.064, 1], [0.0135, 0.070]], 12, { c: [0, 0, 0] });
Ob(gj, [0, jj, 0], [0, jj, lj], 0.0112, 12);
}
Ob(gj, [0, jj, kj - 0.014], [0, jj, kj + 0.014], 0.0142, 8);
T(gj, [[0.0092, 0, 1], [0.0092, 0.018, 1], [0.0062, 0.020, 1], [0.0062, 0.034, 1], [0.004, 0.038]], 8, { c: [0, jj + 0.012, kj] });
hj(gj, [0.008, jj, kj], [1, 0, 0]);
Ob(gj, [0, jj, lj - 0.013], [0, jj, lj + 0.013], 0.0138, 8);
hj(gj, [0.006, jj, lj + 0.004], [0.707, 0, 0.707]);
if (ij) Ec(gj, 0.014, lj, 0.209, 0.285, 0.155);
else Ec(gj, jj + 0.012, lj, 0.282, 0.225, 0.228);
}
function sg(gj, hj, ij, jj, kj) {
T(gj, [[jj, 0, 1], [jj, 0.006, 1], [jj * 0.92, ij * 0.45], [jj * 0.86, ij - 0.030, 1], [jj * 0.90, ij - 0.028], [jj * 0.90, ij - 0.012, 1], [jj * 0.62, ij], [0.004, ij + 0.002]], 18, { c: [0, 0, 0] });
if (kj) [["Vermelho", -0.005], ["Azul", 0.005]].forEach(function (lj) {
var mj = ja("ind" + lj[0], "Indicador " + lj[0].toLowerCase(), lj[0], false);
T(mj.m, [[0.0036, 0, 1], [0.0036, 0.0025, 1], [0.002, 0.003]], 8, { c: [lj[1], ij - 0.020, jj * 0.86], eixo: [0, 0, 1] });
hj.push(mj);
});
}
function tg(gj, hj, ij, jj) {
Sb(gj, [[0, hj - 0.008, -0.006], [0, hj + 0.002, 0.006], [0, ij - 0.004, jj * 0.55], [0, ij - 0.005, jj]],
[[0.017, 0.010], [0.0182, 0.0075], [0.012, 0.0045], [0.012, 0.0042]], 12, 2.6);
}
function ug(gj, hj) {
sg(gj, hj, 0.082, 0.0198, true);
tg(gj, 0.088, 0.103, 0.080);
Sb(gj, [[0, 0.036, 0.008], [0, 0.048, 0.040], [0, 0.056, 0.070], [0, 0.056, 0.092], [0, 0.052, 0.105]],
[[0.019, 0.019], [0.0182, 0.0145], [0.0165, 0.0115], [0.0145, 0.010], [0.010, 0.0075]], 14, 2.6);
T(gj, [[0.0098, 0, 1], [0.0098, 0.009, 1], [0.007, 0.010]], 14, { c: [0, 0.050, 0.098], eixo: B([0, -1, 0.33]) });
}
function vg(gj, hj) {
sg(gj, hj, 0.112, 0.0198, true);
tg(gj, 0.119, 0.136, 0.072);
T(gj, [[0.0055, 0, 1], [0.0055, 0.006, 1], [0.003, 0.008]], 10, { c: [0, 0.018, 0.018], eixo: [0, 0, 1] });
}
function wg(gj, hj) {
sg(gj, hj, 0.104, 0.0198, false);
tg(gj, 0.110, 0.126, 0.095);
Sb(gj, [[0, 0.022, 0.012], [0, 0.048, 0.060], [0, 0.086, 0.125], [0, 0.114, 0.170], [0, 0.126, 0.200], [0, 0.124, 0.232]],
[[0.013, 0.013], [0.0115, 0.0115], [0.0108, 0.0108], [0.0112, 0.0112], [0.0125, 0.0115], [0.0105, 0.0085]], 14);
T(gj, [[0.0122, 0, 1], [0.0122, 0.010, 1], [0.0105, 0.011, 1], [0.0122, 0.013, 1], [0.0122, 0.022, 1], [0.008, 0.023]], 14, { c: [0, 0.118, 0.226], eixo: B([0, -1, 0.19]) });
}
function xg(gj, hj) {
var ij = ja("regulagem", "Regulagem", "Azul", false);
hj[0].material = f; hj[0].nome = "Torneira de boia";
Ob(gj, [0, 0, 0], [0, 0, 0.020], 0.0105, 12);
T(gj, [[0.019, 0, 1], [0.019, 0.016, 1], [0.012, 0.018]], 16, { c: [0, 0, 0.022], eixo: [0, 0, 1] });
Ob(gj, [0, 0, 0.036], [0, 0, 0.125], 0.012, 12);
T(gj, [[0.020, -0.040, 1], [0.020, -0.012, 1], [0.014, -0.008], [0.014, 0.018, 1], [0.010, 0.022]], 16, { c: [0, 0, 0.106] });
fc(gj, -0.011, 0.011, 0.012, 0.033, 0.094, 0.152, null, 0.006);
T(ij.m, [[0.019, 0, 1], [0.019, 0.0145, 1], [0.012, 0.0155]], 16, { c: [0, 0.004, 0.151], eixo: [0, 0, 1] });
Ob(gj, [0, -0.012, 0.106], [0, -0.062, 0.106], 0.022, 16);
T(gj, [[0.026, 0, 1], [0.036, 0.004, 1], [0.036, 0.086, 1], [0.026, 0.090]], 24, { c: [0.003, -0.152, 0.106] });
Ob(gj, [0, -0.146, 0.106], [0, -0.215, 0.106], 0.0185, 14);
L(gj, [[-0.213, 0], [-0.235, 0], [-0.250, 0.014]].map(function (jj) {
var kj = [], lj, mj, nj;
for (lj = 0; lj < 14; lj++) { mj = b * lj / 14; nj = 0.0165 * Math.sin(mj); kj.push([0.0165 * Math.cos(mj), jj[1] ? jj[0] + (nj + 0.0165) * 0.5 : jj[0], 0.106 + nj]); }
return kj;
}));
hj.push(ij);
}
function yg(gj, hj, ij) {
var jj = ja("base", "Base de latão", l, false), kj = ja("trava", "Trava de segurança", "Vermelho", false), lj = jj.m;
var mj = ja("anel", "Anel do volante", "Preto", false);
Ob(lj, [-0.066, 0, 0.022], [0.066, 0, 0.022], 0.019, 14);
Ob(lj, [0, -0.040, 0.022], [0, 0.040, 0.022], 0.020, 14);
Ob(lj, [0, 0, 0.022], [0, 0, 0.064], 0.026, 16);
T(gj, [[0.080, 0, 1], [0.080, 0.006, 1], [0.074, 0.012, 1], [0.034, 0.014]], 36, { c: [0, 0, 0.062], eixo: [0, 0, 1] });
[-1, 1].forEach(function (nj) { T(gj, [[0.0055, 0, 1], [0.0055, 0.003, 1], [0.002, 0.004]], 10, { c: [nj * 0.056, 0, 0.075], eixo: [0, 0, 1] }); });
T(gj, [[0.030, 0, 1], [0.030, 0.008, 1], [0.026, 0.010], [0.026, 0.052, 1], [0.022, 0.058, 1], [0.008, 0.0585]], 24, { c: [0, 0, 0.0755], eixo: [0, 0, 1] });
fc(kj.m, -0.006, 0.006, 0.022, 0.033, 0.090, 0.112, null, 0.003);
T(mj.m, [[0.0315, 0, 1], [0.0315, 0.009, 1], [0.0262, 0.0095]], 24, { c: [0, 0, 0.076], eixo: [0, 0, 1] });
if (ij) {
Ob(lj, [0, 0.038, 0.022], [0, 0.135, 0.022], 0.014, 14);
T(lj, [[0.019, 0, 1], [0.019, 0.012, 1], [0.016, 0.014], [0.016, 0.052, 1], [0.011, 0.054, 1], [0.0132, 0.056, 1], [0.0132, 0.072]], 6, { c: [0, 0.134, 0.022] });
Ob(lj, [0, 0.162, 0.022], [0, 0.162, 0.066], 0.017, 12);
T(lj, [[0.022, 0, 1], [0.022, 0.012, 1], [0.012, 0.013], [0.012, 0.030, 1], [0.007, 0.032], [0.007, 0.046]], 12, { c: [0, 0.162, 0.064], eixo: [0, 0, 1] });
}
hj.push(jj, kj, mj);
}
function zg(gj, hj, ij) {
T(gj, [[0.019, 0, 1], [0.019, 0.030, 1], [0.0155, 0.031], [0.0155, 0.045, 1], [0.010, 0.046], [0.010, ij - 0.030, 1], [0.0062, ij - 0.029], [0.0062, ij - 0.015]], 8, { c: [hj, 0, 0.014], eixo: [0, 0, 1] });
}
function Ag(gj, hj, ij, jj, kj, lj, mj) {
var nj = gj, oj = ij / 2;
hj[0].material = l; hj[0].nome = "Base de latão";
var pj = mj / 2;
Ob(nj, [-oj + 0.012, 0, 0.017], [oj - 0.012, 0, 0.017], pj * 0.72, 12);
[-1, 1].forEach(function (qj) {
fc(nj, qj * oj - 0.018, qj * oj + 0.018, -pj, pj, 0, 0.036, null, 0.006);
Ob(nj, [qj * oj, 0, 0.018], [qj * jj / 2, 0, 0.018], pj, 6);
Ob(nj, [qj * 0.045, 0, 0.017], [qj * 0.056, 0, 0.017], pj * 0.95, 12);
zg(nj, qj * oj, kj);
});
fc(nj, -0.016, 0.016, -pj, pj, 0.002, 0.033, null, 0.006);
Ob(nj, [0, 0, 0.020], [0, 0, lj], pj * 0.82, 14);
}
function Bg(gj, hj, ij, jj, kj) {
var lj = ja("aneis", "Anéis", "Vermelho", false), mj = ja("castelos", "Castelos", l, false), nj = gj;
hj[0].material = "Polietileno verde"; hj[0].nome = "Base PPR";
Ob(nj, [-0.076, 0, 0.022], [0.076, 0, 0.022], jj + 0.003, 12);
[-1, 1].forEach(function (oj) {
Ob(nj, [oj * 0.095, 0, 0.004], [oj * 0.095, 0, 0.044], 0.0235, 14);
Ob(nj, [oj * 0.090, 0, 0.022], [oj * 0.133, 0, 0.022], jj + 0.006, 12);
T(lj.m, [[0.0255, 0, 1], [0.0255, 0.010, 1], [0.020, 0.012], [0.017, 0.030, 1], [0.011, 0.031]], 16, { c: [oj * 0.095, 0, 0.042], eixo: [0, 0, 1] });
T(mj.m, [[0.011, 0, 1], [0.011, 0.022, 1], [0.0075, 0.023], [0.0075, 0.043]], 8, { c: [oj * 0.095, 0, 0.0705], eixo: [0, 0, 1] });
});
if (ij) {
Ob(nj, [0, 0, 0.022], [0, kj - 0.045, 0.022], jj, 10);
fc(nj, -0.019, 0.019, kj - 0.064, kj - 0.026, 0.001, 0.043, null, 0.012);
Ob(nj, [0, kj - 0.045, 0.022], [0, kj - 0.045, 0.053], 0.019, 14);
Ob(mj.m, [0, kj - 0.045, 0.050], [0, kj - 0.045, 0.055], 0.0125, 12);
} else {
Ob(nj, [0, 0, 0.022], [0, -0.100, 0.022], jj, 10);
fc(nj, -0.017, 0.017, -0.117, -0.083, 0.004, 0.040, null, 0.012);
Ob(nj, [0, -0.100, 0.022], [0, -0.100, 0.062], 0.0185, 14);
Ob(mj.m, [0, -0.100, 0.060], [0, -0.100, 0.064], 0.0125, 12);
}
hj.push(lj, mj);
}
function Cg(gj, hj, ij) {
if (gj === 242) vc(hj, ng);
else if (gj === 243) wc(hj, ng);
else if (gj === 244) xc(hj, ng);
else if (gj === 245) yc(hj, ng);
else if (gj === 246) og(hj);
else if (gj === 247) pg(hj);
else if (gj === 248) Fc(hj, ng, uc);
else if (gj === 249) Gc(hj, ng);
else if (gj === 250) Hc(hj, ng, uc, 0.042);
else if (gj === 251) Ic(hj, ng);
else if (gj <= 253) rg(hj, ng, gj === 253);
else if (gj <= 255) rg(hj, sc, gj === 255);
else if (gj <= 257) rg(hj, qg, gj === 257);
else if (gj === 258) ug(hj, ij);
else if (gj === 259) vg(hj, ij);
else if (gj === 260) wg(hj, ij);
else if (gj === 261) xg(hj, ij);
else if (gj <= 263) yg(hj, ij, gj === 263);
else if (gj === 264) Ag(hj, ij, 0.194, 0.252, 0.1058, 0.0555, 0.039);
else if (gj === 265) Ag(hj, ij, 0.190, 0.248, 0.1036, 0.0495, 0.025);
else if (gj === 266) Bg(hj, ij, false, 0.010, 0.1424);
else if (gj === 267) Bg(hj, ij, false, 0.0125, 0.1456);
else Bg(hj, ij, true, 0.010, 1.0414);
}
function Dg(gj, hj, ij) {
if (gj === 44) bd(hj, true);
else if (gj === 45) Wc(hj, $c, ad, 0.2077, 0.050, 0.1304);
else if (gj === 46) Zc(hj, $c, ad, 0.012, function (jj) { bd(jj, false); });
else if (gj === 47) Yc(hj, $c, ad, 0.012, 0.1733, 0.064, 0.096);
else if (gj === 48) _c(hj, $c, ad, 0.012);
else if (gj === 49) Wc(hj, cd, dd, 0.2003, 0.048, 0.1212);
else if (gj === 50) Yc(hj, cd, dd, 0.012, 0.1828, 0.064, 0.105);
else if (gj === 51) ed(hj);
else if (gj === 52) _c(hj, cd, dd, 0.012);
else if (gj === 53) hd(hj, 0.040, 0.107, 0.137);
else if (gj === 54) hd(hj, 0.060, 0.1656, 0.308);
else if (gj === 55) id(hj);
else if (gj === 56) jd(hj, 0.201, -0.010, false);
else if (gj === 57) jd(hj, 0.112, -0.030, true);
else if (gj === 58) od(hj);
else if (gj === 59) pd(hj);
else if (gj === 60) qd(hj);
else if (gj === 61) _c(hj, md, function (jj, kj) { nd(jj, kj); }, 0.012);
else if (gj === 62) vd(hj, ij, "");
else if (gj === 63) wd(hj);
else if (gj === 64) yd(hj, ij, "");
else if (gj === 65) zd(hj);
else if (gj === 66) _c(hj, sd, function (jj, kj, lj) { rd(jj, kj, lj); }, 0.062);
else if (gj === 67 || gj === 68) vd(hj, ij, gj === 67 ? "metal preto" : f);
else if (gj === 69 || gj === 70) yd(hj, ij, gj === 69 ? "metal preto" : f);
else if (gj === 71) Gd(hj, "sq", 0.283, 0.153, 0.213);
else if (gj === 72) Hd(hj, "sq", 0.0697, 0.143, 0.170);
else if (gj === 73) Id(hj, "sq", 0.068);
else if (gj === 74) Gd(hj, "edge", 0.263, 0.143, 0.178);
else if (gj === 75) Kd(hj, "edge");
else if (gj === 76) Hd(hj, "edge", 0.0834, 0.143, 0.170);
else if (gj === 77) Id(hj, "edge", 0.0951);
else if (gj === 78) Jd(hj, "edge");
else if (gj === 79) Gd(hj, "cross", 0.282, 0.153, 0.211);
else if (gj === 80) Kd(hj, "cross");
else if (gj === 81) Hd(hj, "cross", 0.088, 0.1532, 0.192);
else if (gj === 82) Id(hj, "cross", 0.0872);
else if (gj === 83) Jd(hj, "cross");
else if (gj === 84) oc(hj);
else if (gj === 85) Md(hj);
else if (gj === 86) Od(hj);
else if (gj === 87) Pd(hj, 0.2793);
else if (gj === 88) Pd(hj, 0.1473);
else if (gj === 89) Rd(hj);
else if (gj === 90) Sd(hj);
else if (gj === 91) Ud(hj);
else if (gj === 92) Td(hj);
else if (gj === 93) Wd(hj, true);
else if (gj === 94) Yd(hj);
else if (gj === 95) ae(hj);
else if (gj === 96) be(hj);
else if (gj === 97) Zd(hj);
else if (gj === 98) fe(hj);
else if (gj === 99) he(hj);
else if (gj === 100) ke(hj);
else if (gj === 101) le(hj);
else if (gj === 102) ie(hj);
else if (gj === 103) re(hj);
else if (gj === 104) oe(hj, 0.232);
else if (gj === 105) oe(hj, 0.081);
else if (gj === 106) pe(hj);
else if (gj === 107) qe(hj);
else if (gj === 108) we(hj);
else if (gj === 109) xe(hj);
else if (gj === 110) ze(hj);
else if (gj === 111) ye(hj);
else if (gj === 112) De(hj);
else if (gj === 113) Ee(hj);
else if (gj === 114) Je(hj);
else if (gj === 115) Ke(hj);
else if (gj === 116) Fe(hj);
else if (gj === 117) Me(hj, ij, true, "");
else if (gj === 118) Me(hj, ij, false, "");
else if (gj === 119) Ne(hj, ij, "");
else if (gj === 120) Re(hj);
else if (gj === 121) Pe(hj);
else if (gj === 122) Qe(hj);
else if (gj === 123) Me(hj, ij, true, f);
else if (gj === 124) Me(hj, ij, true, "metal preto");
else if (gj === 125) Me(hj, ij, false, f);
else if (gj === 126) Me(hj, ij, false, "metal preto");
else if (gj === 127) Ne(hj, ij, f);
else if (gj === 128) Ne(hj, ij, "metal preto");
else if (gj === 129) Se(hj);
else if (gj >= 130 && gj <= 181) qf(gj, hj);
else if (gj >= 182 && gj <= 195) { Fg(ij); zf(gj, hj); }
else if (gj >= 196 && gj <= 204) { if (gj === 199 || gj === 200) Fg(ij); Hf(gj, hj, ij); }
else if (gj >= 205 && gj <= 221) { if (gj === 214 || gj === 217 || gj === 219 || gj === 221) Fg(ij); Uf(gj, hj); }
else if (gj >= 222 && gj <= 241) { if (gj === 231) Fg(ij); mg(gj, hj, ij); }
else if (gj >= 242 && gj <= 268) { if (gj >= 258 && gj <= 260) Fg(ij); Cg(gj, hj, ij); }
else return false;
return true;
}
function Eg(gj, hj, ij) {
if (gj === 27) Tc(hj, true);
else if (gj === 28) Wc(hj, Jc, Kc, 0.206, 0.045, 0.1285);
else if (gj === 29) Zc(hj, Jc, Kc, 0.010, function (jj) { Tc(jj, false); });
else if (gj === 30) Yc(hj, Jc, Kc, 0.010, 0.180, 0.064, 0.103);
else if (gj === 31) _c(hj, Jc, Kc, 0.010);
else if (gj === 32) Xc(hj);
else if (gj === 33) Yc(hj, Lc, Mc, 0.041, 0.1759, 0.070, 0.0996);
else if (gj === 34) _c(hj, Lc, Mc, 0.041);
else if (gj === 35) Vc(hj, true);
else if (gj === 36) Wc(hj, Nc, Oc, 0.2045, 0.045, 0.127);
else if (gj === 37) Zc(hj, Nc, Oc, 0.009, function (jj) { Vc(jj, false); });
else if (gj === 38) Yc(hj, Nc, Oc, 0.009, 0.200, 0.064, 0.107);
else if (gj === 39) _c(hj, Nc, Oc, 0.009);
else if (gj === 40) Uc(hj);
else if (gj === 41) Wc(hj, Pc, Qc, 0.2045, 0.045, 0.127);
else if (gj === 42) Yc(hj, Pc, Qc, 0.013, 0.181, 0.064, 0.103);
else if (gj === 43) _c(hj, Pc, Qc, 0.013);
else return Dg(gj, hj, ij);
return true;
}
function Fg(gj) {
var hj = ja("engates", "Engates flexíveis", d, true);
[-1, 1].forEach(function (ij) { W(hj.m, [[ij * 0.008, 0.004, 0], [ij * 0.010, -0.028, 0], [ij * 0.040, -0.062, 0]], 0.0058, 8, { rc: 0.016, arco: 3 }); });
gj.push(hj);
}
function Gg(gj, hj, ij) {
if (gj === 4 || gj === 5) Fg(ij);
if (gj === 1) jc(hj); else if (gj === 2) kc(hj); else if (gj === 3) nc(hj);
else if (gj === 4) oc(hj); else if (gj === 5) pc(hj, ij); else if (gj === 6) qc(hj);
else if (gj === 7) rc(hj); else if (gj === 8) vc(hj); else if (gj === 9) wc(hj);
else if (gj === 10) xc(hj); else if (gj === 11) yc(hj); else if (gj === 12) zc(hj); else if (gj === 13) Cc(hj); else if (gj === 14) Dc(hj);
else if (gj === 15) wc(hj, Ac, Bc); else if (gj === 16) yc(hj, Ac);
else if (gj === 17) zc(hj, Ac); else if (gj === 18) vc(hj, Ac, Bc, 0.72);
else if (gj === 19) Fc(hj, sc, uc); else if (gj === 20) Gc(hj, sc);
else if (gj === 21) Hc(hj, sc, uc, 0.042); else if (gj === 22) Ic(hj, sc);
else if (gj === 23) Fc(hj, Ac, Bc); else if (gj === 24) Gc(hj, Ac);
else if (gj === 25) Hc(hj, Ac, Bc, 0.039); else if (gj === 26) Ic(hj, Ac); else return Eg(gj, hj, ij);
return true;
}
function Hg(gj, hj) {
var ij = [ja("metais", "Torneira", d)], jj = ij[0].m, kj = Math.round(u(gj.uso, -1));
if (Gg(Math.round(u(gj.des, 0)), jj, ij)) return dc(ij, gj.W, gj.H, gj.P);
if (kj < 0) kj = Math.round(gj.modelo) === 1 ? 1 : 0;
if (kj === 0) Vb(ij, hj);
else if (kj === 1) Xb(jj, hj);
else if (kj === 2) Zb(jj, hj);
else if (kj === 3) ac(jj, hj);
else if (kj === 4) bc(jj, hj);
else if (kj === 5) Wb(jj, hj);
else if (kj === 7) ec(jj, hj);
else cc(jj, hj);
return dc(ij, gj.W, gj.H, gj.P);
}
function Ig(gj, hj, ij) {
Qb(gj, [hj, 0, 0], 0.025, 0.036, ij);
Ob(gj, [hj, 0.034, 0], [hj, 0.044, 0], 0.0064, ij.n);
Rb(gj, [hj, 0.047, 0], [0, 1, 0], 0.030, ij, -Math.PI / 6);
}
function Jg(gj, hj) {
var ij = [ja("metais", "Misturador", d)], jj = ij[0].m, kj = Math.round(u(gj.uso, -1));
if (Gg(Math.round(u(gj.des, 0)), jj, ij)) return dc(ij, gj.W, gj.H, gj.P);
if (kj < 0) kj = Math.round(gj.modelo) === 1 ? 0 : 1;
if (kj === 0) {
[-1, 1].forEach(function (lj) { Ig(jj, lj * 0.105, hj); });
Qb(jj, [0, 0, 0], 0.025, 0.037, hj);
Yb(jj, [0, 0, 0], 0.21, 0.141, hj);
} else if (kj === 1) {
[-1, 1].forEach(function (lj) {
Pb(jj, [lj * 0.1, 0, 0], [0, 0, 1], 0.026, 0.012, hj.R);
Ob(jj, [lj * 0.1, 0, 0.01], [lj * 0.1, 0, 0.040], 0.012, hj.n + 2);
Rb(jj, [lj * 0.1, 0, 0.044], [0, 0, 1], 0.030, hj, Math.PI / 2);
});
Pb(jj, [0, 0, 0], [0, 0, 1], 0.026, 0.012, hj.R);
W(jj, [[0, 0, 0.01], [0, 0, 0.140], [0, -0.003, 0.155], [0, -0.022, 0.158]], 0.0108, hj.n + 2, { rc: 0.018, arco: hj.arco + 1, up: [1, 0, 0] });
T(jj, [[0.0108, 0, 1], [0.0122, 0.0012, 1], [0.0122, 0.009, 1], [0.009, 0.0095]], hj.R, { c: [0, -0.019, 0.158], eixo: [0, -1, 0] });
} else if (kj === 2) {
[-1, 1].forEach(function (lj) { $b(jj, lj * 0.1, 0.053, hj); _b(jj, lj * 0.146, 0.053, 0, lj, hj); });
Ob(jj, [-0.147, 0.053, 0], [0.147, 0.053, 0], 0.0148, hj.n + 6);
T(jj, [[0.0128, 0, 1], [0.0128, 0.012, 1], [0.0102, 0.014]], hj.n + 4, { c: [0, 0.064, 0] });
Tb(jj, 0, 0.060, 0, 0.240, 0.101, 0.097, 0.216, 0.0102, hj, true);
} else if (kj === 3) {
[-1, 1].forEach(function (lj) {
T(jj, [[0.025, 0, 1], [0.026, 0.0012], [0.026, 0.0072], [0.025, 0.0085, 1], [0.0135, 0.0088]], hj.R, { c: [lj * 0.095, 0, 0], eixo: [0, 0, 1] });
Ob(jj, [lj * 0.095, 0, 0.007], [lj * 0.095, 0, 0.040], 0.0135, hj.n + 4);
_b(jj, lj * 0.146, 0, 0.040, lj, hj);
});
Ob(jj, [-0.147, 0, 0.040], [0.147, 0, 0.040], 0.0148, hj.n + 6);
Tb(jj, 0, 0.006, 0.040, 0.187, 0.102, 0.097, 0.164, 0.0102, hj, true);
} else {
[-1, 0, 1].forEach(function (lj) { Ig(jj, lj * 0.0895, hj); });
W(jj, [[-0.09, 0.004, -0.02], [-0.05, 0.006, -0.055], [0, 0.004, -0.02]], 0.0062, 8, { rc: 0.025, arco: hj.arco });
W(jj, [[0, 0.004, -0.02], [0.05, 0.006, -0.055], [0.09, 0.004, -0.02]], 0.0062, 8, { rc: 0.025, arco: hj.arco });
}
return dc(ij, gj.W, gj.H, gj.P);
}
function Kg(gj, hj) {
var ij = Math.round(u(gj.des, 0)), jj = gj.C, kj = gj.H, lj = gj.P, mj = u(gj.al, 0), nj = lj / 2, oj = ij === 5 || ij === 6 ? kj : kj - nj;
var pj = 4 * Math.ceil(Math.max(8, hj.n || 12) / 4), qj = [], rj, sj;
function tj(tk, uk) { var vk = ja("corpo", tk, uk); qj.push(vk); return vk.m; }
function uj(tk, uk) { var vk = ja("acabamento", tk, uk, true); qj.push(vk); return vk.m; }
function vj(tk, uk, vk) { T(tk, uk, vk || pj, { c: [-jj / 2, 0, 0], eixo: [1, 0, 0] }); }
function wj(tk, uk, vk) { T(tk, uk, vk || pj, { c: [0, 0, 0], eixo: [0, 1, 0] }); }
function xj(tk, uk, vk, wk, xk) {
var yk = wk * 0.055, zk, Ak;
for (zk = 0; zk < xk; zk++) { Ak = b * zk / xk; Ob(tk, [uk, (wk - yk) * Math.cos(Ak), (wk - yk) * Math.sin(Ak)], [vk, (wk - yk) * Math.cos(Ak), (wk - yk) * Math.sin(Ak)], yk, 4); }
}
function yj(tk, uk, vk, wk) { return P(O(tk, 0, (uk + vk) / 2, wk / 2, (vk - uk) / 2, Math.min(wk, vk - uk) * 0.22, 1), "x"); }
if (ij === 5) {
var zj = tj("Corpo do registro", l);
vj(zj, [[nj * 0.62, 0, 1], [nj * 0.99, jj * 0.04], [nj * 0.99, jj * 0.24, 1], [nj * 0.72, jj * 0.27], [nj * 0.72, jj * 0.73, 1], [nj * 0.99, jj * 0.76], [nj * 0.99, jj * 0.96, 1], [nj * 0.62, jj]], 8);
var Aj = oj * 0.55;
wj(zj, [[nj * 0.8, 0, 1], [nj * 0.8, Aj * 0.82, 1], [nj * 0.66, Aj * 0.86], [nj * 0.66, Aj, 1], [nj * 0.36, Aj + oj * 0.02]]);
var Bj = uj("Castelo e haste de acionamento restrito", l);
T(Bj, [[nj * 0.52, 0, 1], [nj * 0.52, oj * 0.13, 1], [nj * 0.3, oj * 0.14]], 6, { c: [0, Aj, 0] });
T(Bj, [[nj * 0.3, 0, 1], [nj * 0.3, oj - Aj - oj * 0.13]], pj, { c: [0, Aj + oj * 0.13, 0] });
Q(Bj, { x0: -nj * 0.34, x1: nj * 0.34, y0: oj * 0.82, y1: oj, z0: -nj * 0.34, z1: nj * 0.34, r: 0.0008, rad: 0.0015 }, hj);
} else if (ij === 6) {
var Cj = (u(gj.dn, 25) || 25) / 1000, Dj = Cj / 2 + 0.0002, Ej = Cj / 2 + 0.0035, Fj = jj * 0.29, Gj = Math.min(Ej * 1.16, jj * 0.24), Hj = oj * 0.306, Ij = tj("Corpo de PVC com as bolsas soldáveis", i);
vj(Ij, [[0, Fj], [Dj, Fj, 1], [Dj, 0.0012], [Dj + 0.001, 0, 1], [Ej - 0.0008, 0], [Ej, 0.0012], [Ej, Fj, 1], [Ej * 0.93, Fj + 0.0015], [Ej * 0.93, jj - Fj - 0.0015], [Ej, jj - Fj, 1], [Ej, jj - 0.0012], [Ej - 0.0008, jj, 1], [Dj + 0.001, jj], [Dj, jj - 0.0012], [Dj, jj - Fj, 1], [0, jj - Fj]]);
xj(Ij, -jj / 2 + Fj * 0.66, -jj / 2 + Fj * 1.2, Ej * 1.035, 6); xj(Ij, jj / 2 - Fj * 1.2, jj / 2 - Fj * 0.66, Ej * 1.035, 6);
wj(Ij, [[0, -Ej * 0.96], [Gj * 0.5, -Ej * 0.95], [Gj * 0.86, -Ej * 0.72], [Gj, -Ej * 0.3], [Gj, Hj + 0.001, 1], [0, Hj + 0.001]]);
var Jj = uj("Canopla em prato", d), Kj = uj("Volante em copo", d), Lj = nj * 0.728, Mj = Hj + oj * 0.085, Nj = oj * 0.905, Oj = 4 * Math.ceil(Math.max(12, hj.N || 20) / 4);
wj(Jj, [[nj * 0.6, Hj + 0.0025], [nj - 0.0012, Hj, 1], [nj, Hj + 0.0008], [nj * 0.985, Hj + oj * 0.012], [nj * 0.9, Hj + oj * 0.036], [nj * 0.76, Hj + oj * 0.062], [nj * 0.64, Hj + oj * 0.08], [nj * 0.6, Hj + oj * 0.095, 1], [nj * 0.5, Hj + oj * 0.095], [nj * 0.5, Hj + 0.0025, 1], [nj * 0.6, Hj + 0.0025]], Oj);
var Pj = Lj * 0.985, Qj = [];
function ra6(tk, uk, vk) { var wk = [], xk; for (xk = 0; xk < Oj; xk++) { var yk = b * xk / Oj, zk = Math.cos(yk), Ak = Math.sin(yk); wk.push([zk * tk, typeof uk === "function" ? uk(zk) : uk, Ak * tk]); } Qj.push(vk ? M(wk, true) : wk); }
[[0.5, -0.002, 1], [0.79, -0.002, 1], [0.8, 0], [0.8, 0.045], [0.86, 0.068], [0.97, 0.09], [1, 0.115]].forEach(function (tk) { ra6(Lj * tk[0], Mj + (tk[1] < 0 ? tk[1] : oj * tk[1]), tk[2]); });
ra6(Lj, Nj - 0.0008); ra6(Pj, Nj, 1);
[0.86, 0.66, 0.42, 0.2, 0.04].forEach(function (tk) { ra6(Pj * tk, function (uk) { return Nj + (oj - Nj) * (1 - tk * tk) * (1 - 0.5 * Math.sqrt(tk) * Math.abs(uk)); }); });
L(Kj, Qj, { ini: true, fim: true });
} else if (ij === 2) {
var Rj = tj("Corpo e porcas de união", "PVC marrom"), Sj = nj * 0.66, Tj = nj * 0.72;
vj(Rj, [[Sj * 0.78, jj * 0.17, 1], [Sj * 0.78, 0, 1], [Sj * 0.97, 0, 1], [Sj, jj * 0.02], [Sj, jj * 0.11, 1], [Tj, jj * 0.12], [Tj, jj * 0.155, 1],
[nj * 0.95, jj * 0.156], [nj * 0.95, jj * 0.356, 1], [Tj, jj * 0.357], [Tj, jj * 0.622, 1], [nj * 0.95, jj * 0.623], [nj * 0.95, jj * 0.83, 1],
[Tj, jj * 0.845], [Tj, jj * 0.88, 1], [Sj, jj * 0.89], [Sj, jj * 0.98], [Sj * 0.97, jj, 1], [Sj * 0.78, jj, 1], [Sj * 0.78, jj * 0.83]]);
xj(Rj, -jj / 2 + jj * 0.165, -jj / 2 + jj * 0.35, nj, 16); xj(Rj, -jj / 2 + jj * 0.63, -jj / 2 + jj * 0.825, nj, 16);
xj(Rj, -jj / 2 + jj * 0.015, -jj / 2 + jj * 0.105, Sj * 1.05, 10); xj(Rj, jj / 2 - jj * 0.105, jj / 2 - jj * 0.015, Sj * 1.05, 10);
var Uj = mj > 0 ? mj : jj * 0.7, Vj = oj * 0.22, Wj = oj - Vj;
var Xj = uj("Cubo da alavanca", "Laranja");
wj(Xj, [[nj * 0.3, nj * 0.5], [nj * 0.3, Wj - oj * 0.07, 1], [nj * 0.4, Wj - oj * 0.06], [nj * 0.4, Wj + Vj * 0.2]]);
var Yj = uj("Alavanca (volante chato)", "Laranja");
L(Yj, [yj(-Uj / 2, Wj + Vj * 0.16, oj - Vj * 0.2, Uj * 0.21), yj(-Uj * 0.44, Wj, oj - Vj * 0.1, Uj * 0.26), yj(Uj * 0.44, Wj, oj - Vj * 0.1, Uj * 0.26), yj(Uj / 2, Wj + Vj * 0.16, oj - Vj * 0.2, Uj * 0.21)]);
var Zj = uj("Friso da alavanca", "PVC marrom");
Q(Zj, { x0: -Uj * 0.4, x1: Uj * 0.4, y0: oj - Vj * 0.14, y1: oj, z0: -Uj * 0.055, z1: Uj * 0.055, r: 0.0005, rad: 0.001 }, hj);
} else {
var _j = ij === 4, $j = ij === 3, ak = tj(_j ? "Corpo do registro (pontas de rosca)" : ($j ? "Corpo compacto do registro" : "Corpo e porca de união"), "PVC marrom");
if (ij === 1) {
var bk = nj * 0.68, ck = nj * 0.84;
vj(ak, [[bk * 0.76, jj * 0.2, 1], [bk * 0.76, 0, 1], [bk * 0.97, 0, 1], [bk, jj * 0.03], [bk, jj * 0.2, 1], [ck * 0.9, jj * 0.24], [ck, jj * 0.34], [ck, jj * 0.56, 1],
[ck * 0.88, jj * 0.58], [nj * 0.95, jj * 0.585], [nj * 0.95, jj * 0.78, 1], [bk * 1.1, jj * 0.79], [bk * 1.1, jj * 0.82, 1], [bk, jj * 0.83], [bk, jj * 0.98], [bk * 0.97, jj, 1], [bk * 0.76, jj, 1], [bk * 0.76, jj * 0.8]]);
xj(ak, -jj / 2 + jj * 0.595, -jj / 2 + jj * 0.775, nj, 16); xj(ak, -jj / 2 + jj * 0.02, -jj / 2 + jj * 0.17, bk * 1.06, 8); xj(ak, jj / 2 - jj * 0.14, jj / 2 - jj * 0.015, bk * 1.06, 8);
} else if ($j) {
var dk = nj * 0.83;
vj(ak, [[dk * 0.76, jj * 0.2, 1], [dk * 0.76, 0, 1], [dk * 0.97, 0, 1], [dk, jj * 0.03], [dk, jj * 0.22, 1], [dk * 0.86, jj * 0.25], [nj * 0.93, jj * 0.36], [nj, jj * 0.5], [nj * 0.93, jj * 0.64],
[dk * 0.86, jj * 0.75], [dk, jj * 0.78], [dk, jj * 0.97], [dk * 0.97, jj, 1], [dk * 0.76, jj, 1], [dk * 0.76, jj * 0.8]]);
xj(ak, -jj / 2 + jj * 0.02, -jj / 2 + jj * 0.19, dk * 1.06, 6); xj(ak, jj / 2 - jj * 0.19, jj / 2 - jj * 0.02, dk * 1.06, 6);
} else {
var ek = nj * 0.6, fk = [[ek * 0.7, jj * 0.2, 1], [ek * 0.7, 0, 1], [ek * 0.88, 0]], gk, hk;
for (gk = 0; gk < 6; gk++) { hk = jj * (0.012 + gk * 0.034); fk.push([ek, hk + jj * 0.008]); fk.push([ek * 0.88, hk + jj * 0.03]); }
fk.push([ek * 1.08, jj * 0.23], [ek * 1.08, jj * 0.27, 1], [nj * 0.86, jj * 0.34], [nj, jj * 0.5], [nj * 0.86, jj * 0.66], [ek * 1.08, jj * 0.73], [ek * 1.08, jj * 0.77, 1]);
for (gk = 0; gk < 6; gk++) { hk = jj * (0.788 + gk * 0.034); fk.push([ek * 0.88, hk]); fk.push([ek, hk + jj * 0.022]); }
fk.push([ek * 0.88, jj, 1], [ek * 0.7, jj, 1], [ek * 0.7, jj * 0.8]);
vj(ak, fk);
}
var ik = _j ? "PVC marrom" : "Laranja", jk = nj * 0.9;
var kk = uj("Cubo da borboleta", ik);
if (_j) {
var lk = mj > 0 ? mj : jj * 0.9, mk = oj * 0.4;
wj(kk, [[nj * 0.34, nj * 0.6], [nj * 0.34, mk, 1], [nj * 0.6, mk + oj * 0.02], [nj * 0.42, oj * 0.95], [nj * 0.3, oj]]);
var nk = uj("Pás da borboleta", ik);
[-1, 1].forEach(function (tk) {
L(nk, [yj(tk * nj * 0.34, mk + oj * 0.02, oj * 0.92, lj * 0.17), yj(tk * lk * 0.36, mk + oj * 0.02, oj * 0.9, lj * 0.15), yj(tk * lk / 2, mk + oj * 0.02, mk + oj * 0.12, lj * 0.13)]);
for (rj = 0; rj < 3; rj++) { var uk = tk * lk * (0.24 + rj * 0.05); Ob(nk, [uk, mk + oj * 0.16, lj * 0.08], [uk, oj * 0.72, lj * 0.08], lj * 0.012, 4); Ob(nk, [uk, mk + oj * 0.16, -lj * 0.08], [uk, oj * 0.72, -lj * 0.08], lj * 0.012, 4); }
});
} else {
var ok = mj > 0 ? mj : jj, pk = oj - jk, qk = jk + pk * ($j ? 0.5 : 0.36), rk = pk * ($j ? 0.3 : 0.22);
wj(kk, [[nj * 0.26, nj * 0.6], [nj * 0.26, jk + pk * 0.04, 1], [nj * 0.4, jk + pk * 0.08], [nj * 0.4, qk - rk * 0.4, 1], [nj * 0.46, qk], [nj * 0.4, qk + rk * 0.9], [nj * 0.22, qk + rk * 1.1]]);
var sk = uj("Asas da borboleta", "Laranja");
if ($j) [-1, 1].forEach(function (tk) {
L(sk, [yj(tk * nj * 0.2, qk - rk * 0.5, qk + rk * 0.75, ok * 0.26), yj(tk * ok * 0.24, oj - pk * 0.36, oj - pk * 0.1, ok * 0.26),
yj(tk * ok * 0.42, oj - pk * 0.22, oj, ok * 0.34), yj(tk * ok / 2, oj - pk * 0.22, oj - pk * 0.05, ok * 0.3)]);
});
else [-1, 1].forEach(function (tk) {
L(sk, [yj(tk * nj * 0.2, qk - rk * 0.6, qk + rk * 0.8, ok * 0.2), yj(tk * ok * 0.2, qk - rk * 0.2, qk + rk, ok * 0.15),
yj(tk * ok * 0.36, oj - rk * 1.15, oj, ok * 0.14), yj(tk * ok / 2, oj - rk * 1.05, oj - pk * 0.02, ok * 0.15)]);
});
}
}
if (gj.parede > 0.5) qj.forEach(function (tk) {
var uk = tk.m.v, vk, wk; for (vk = 0; vk + 2 < uk.length; vk += 3) { wk = uk[vk + 1]; uk[vk + 1] = uk[vk + 2]; uk[vk + 2] = wk; }
var xk = tk.m.f; for (vk = 0; vk + 2 < xk.length; vk += 3) { wk = xk[vk + 1]; xk[vk + 1] = xk[vk + 2]; xk[vk + 2] = wk; }
});
return qj;
}
function Lg(gj, hj) {
if (Math.round(u(gj.des, 0)) > 0) return Kg(gj, hj);
var ij = gj.C, jj = gj.H, kj = gj.P, lj = Math.round(gj.tipo || 0), mj = gj.parede > 0.5, nj = [];
var oj = mj ? [0, 0, 1] : [0, 1, 0], pj = ja("corpo", "Corpo do registro", l), qj = Math.min(kj * 0.32, 0.022), rj = jj - kj / 2 - 0.035;
if (lj === 2 && gj.dn > 0) {
var sj = null; try { sj = Bh({ C: ij, DN: gj.dn, ac: 1, vi: 0 }, hj); } catch (Tj) { sj = null; }
if (sj && sj.length) {
var tj = [1e9, 1e9, 1e9], uj = [-1e9, -1e9, -1e9], vj, wj;
sj.forEach(function (Tj) { for (vj = 0; vj + 2 < Tj.m.v.length; vj += 3) for (wj = 0; wj < 3; wj++) { if (wj !== 1 && Tj.nome === "alavanca") continue; var Uj = Tj.m.v[vj + wj]; if (Uj < tj[wj]) tj[wj] = Uj; if (Uj > uj[wj]) uj[wj] = Uj; } });
var xj = ij / Math.max(1e-6, uj[0] - tj[0]), yj = jj / Math.max(1e-6, uj[1] - tj[1]), zj = kj / Math.max(1e-6, uj[2] - tj[2]), Aj = (tj[0] + uj[0]) / 2, Bj = (tj[2] + uj[2]) / 2;
var Cj = 1e9, Dj = -1e9;
sj.forEach(function (Tj) { if (Tj.nome !== "alavanca") return; for (vj = 0; vj + 2 < Tj.m.v.length; vj += 3) { var Uj = (Tj.m.v[vj] - Aj) * xj; if (Uj < Cj) Cj = Uj; if (Uj > Dj) Dj = Uj; } });
var Ej = Dj > Cj ? Math.min(1, ij / 2 / Math.max(Math.abs(Cj), Math.abs(Dj))) : 1;
sj.forEach(function (Tj) {
for (vj = 0; vj + 2 < Tj.m.v.length; vj += 3) { Tj.m.v[vj] = (Tj.m.v[vj] - Aj) * xj * (Tj.nome === "alavanca" ? Ej : 1); Tj.m.v[vj + 1] = (Tj.m.v[vj + 1] - tj[1]) * yj - kj / 2; Tj.m.v[vj + 2] = (Tj.m.v[vj + 2] - Bj) * zj; }
Tj.material = Tj.nome === "alavanca" ? Ah.alavanca : (Tj.nome === "anel" ? "Preto" : Tj.foto ? Ah.corpoRegistro : "PVC marrom"); Tj.acessorio = Tj.nome === "alavanca";
});
return sj;
}
}
if (lj === 2) {
var Fj = 1 / Math.cos(Math.PI / Math.max(6, hj.n || 12)), Gj = kj / 2 * Fj, Hj = Gj * 0.62, Ij = Gj * 0.97, Jj = Gj * 0.99;
T(pj.m, [[Hj * 0.88, 0], [Hj, 0.004], [Hj, ij * 0.13], [Jj, ij * 0.13], [Jj, ij * 0.29], [Ij, ij * 0.29], [Ij, ij * 0.71], [Jj, ij * 0.71], [Jj, ij * 0.87], [Hj, ij * 0.87], [Hj, ij - 0.004], [Hj * 0.88, ij]], hj.n, { c: [-ij / 2, 0, 0], eixo: [1, 0, 0] });
rj = jj - kj / 2 - 0.009;
var Kj = Math.min(kj / 2 * 0.5, 0.03), Lj = Math.max(0.005, Math.min(kj / 2 * 0.2, 0.012));
T(pj.m, [[Kj * 0.8, 0], [Kj * 0.8, rj * 0.55], [Kj * 0.6, rj * 0.6], [Kj * 0.45, rj]], hj.n, { c: [0, 0, 0], eixo: oj });
nj.push(pj);
var Mj = ja("acabamento", "Alavanca", "Vermelho", true);
T(Mj.m, [[Lj, 0], [Lj, rj]], hj.n, { c: [0, 0, 0], eixo: oj });
if (mj) R(Mj.m, { x0: -ij * 0.45, x1: ij * 0.45, y0: -0.007, y1: 0.007, z0: rj, z1: rj + 0.009, r: 0.002, rad: 0.005 }, hj);
else Q(Mj.m, { x0: -ij * 0.45, x1: ij * 0.45, y0: rj, y1: rj + 0.009, z0: -0.007, z1: 0.007, r: 0.002, rad: 0.005 }, hj);
nj.push(Mj);
return nj;
}
T(pj.m, [[qj * 0.85, 0], [qj, 0.004], [qj, ij * 0.22], [qj * 0.92, ij * 0.26], [qj * 1.15, ij * 0.4], [qj * 1.15, ij * 0.6], [qj * 0.92, ij * 0.74], [qj, ij * 0.78], [qj, ij - 0.004], [qj * 0.85, ij]], hj.n, { c: [-ij / 2, 0, 0], eixo: [1, 0, 0] });
T(pj.m, [[qj * 0.8, 0], [qj * 0.8, rj * 0.55], [qj * 0.6, rj * 0.6], [qj * 0.45, rj]], hj.n, { c: [0, 0, 0], eixo: oj });
nj.push(pj);
var Nj = ja("acabamento", lj === 2 ? "Alavanca" : "Canopla e volante", lj === 2 ? "Vermelho" : d, true);
function Oj(Tj) { return mj ? [0, 0, Tj] : [0, Tj, 0]; }
if (lj === 2) {
T(Nj.m, [[0.005, 0], [0.005, rj]], hj.n, { c: [0, 0, 0], eixo: oj });
var Pj = Oj(rj);
if (mj) R(Nj.m, { x0: -ij * 0.45, x1: ij * 0.45, y0: -0.007, y1: 0.007, z0: Pj[2], z1: Pj[2] + 0.009, r: 0.002, rad: 0.005 }, hj);
else Q(Nj.m, { x0: -ij * 0.45, x1: ij * 0.45, y0: Pj[1], y1: Pj[1] + 0.009, z0: -0.007, z1: 0.007, r: 0.002, rad: 0.005 }, hj);
} else {
var Qj = Math.max(0.02, jj - 0.0649), Rj = kj / 2;
T(Nj.m, [[Rj * 0.9, 0], [Rj, 0.003], [Rj * 0.97, 0.008], [Rj * 0.62, 0.04], [Rj * 0.55, 0.042]], hj.N, { c: Oj(Qj), eixo: oj });
T(Nj.m, [[0.007, 0], [0.007, Qj + 0.044]], hj.n, { c: [0, 0, 0], eixo: oj });
var Sj = Rj * 0.98;
T(Nj.m, [[Sj * 0.5, 0], [Sj * 0.92, 0.004], [Sj, 0.01], [Sj, 0.016], [Sj * 0.9, 0.021], [Sj * 0.35, 0.0245], [0, 0.025]], hj.N, { c: Oj(Qj + 0.04), eixo: oj });
}
nj.push(Nj);
return nj;
}
function Mg(gj, hj) {
var ij = gj.W, jj = gj.H, kj = gj.P, lj = [], mj = ja("corpo", "Corpo da base (latão fundido)", l), nj = ja("acabamento", "Acabamento e botão", d);
var oj = gj.emb > 0 ? gj.emb : 0.075, pj = -oj, qj = pj - 0.045, rj = jj / 2, sj = -jj / 2, tj = 0.026, uj;
T(mj.m, [[0, 0], [0.016, 0], [0.0225, 0.002], [0.0252, 0.006], [tj, 0.012], [tj, 0.0735], [0.029, 0.0745], [0.0335, 0.0755], [0.034, 0.0765], [0.034, 0.0825], [0.0332, 0.083], [0, 0.083]], hj.N, { c: [0, 0, qj], eixo: [0, 0, 1] });
var vj = (tj * 2 * 0.6 / 2) / Math.cos(Math.PI / 6);
T(mj.m, [[0, 0], [0.0215, 0], [0.0215, rj - 0.0145], [0.0232, rj - 0.0132], [0.0215, rj - 0.0128], [0, rj - 0.0128]], hj.N, { c: [0, 0, pj], eixo: [0, 1, 0] });
T(mj.m, [[vj * 0.97, rj - 0.0132], [vj, rj - 0.0125], [vj, rj - 0.0027], [vj * 0.9, rj - 0.0005], [0, rj - 0.0005]], 6, { c: [0, 0, pj], eixo: [0, 1, 0] });
var wj = ja("rosca", "Rosca fêmea da entrada", g);
T(wj.m, [[0.0105, rj - 0.0005], [0.0105, rj], [0, rj]], hj.n, { c: [0, 0, pj], eixo: [0, 1, 0] });
T(mj.m, [[0, -0.014], [0.0155, -0.014], [0.0155, sj + 0.009], [0, sj + 0.009]], hj.n, { c: [0, 0, pj], eixo: [0, 1, 0] });
var xj = ja("porca-nylon", "Porca de nylon da saída (recartilhada)", f), yj = hj.N >= 32 ? 72 : (hj.N >= 20 ? 48 : 24), zj = yj / 4, Aj = 0.0285, Bj = 0.0165, Cj = sj, Dj = sj + 0.025;
var Ej = [[Bj, Dj, 0], [Aj - 0.0025, Dj, 0], [Aj, Dj - 0.0025, 1], [Aj, Cj + 0.003, 1], [Aj - 0.002, Cj, 0], [Bj, Cj, 0]], Fj = [];
Ej.forEach(function (_j) {
var $j = [], ak, bk;
for (ak = 0; ak < yj; ak++) { var ck = b * ak / yj; bk = _j[0] - (_j[2] ? 0.0012 * (0.5 - 0.5 * Math.cos(zj * ck)) : 0); $j.push([bk * Math.cos(ck), _j[1], pj + bk * Math.sin(ck)]); }
Fj.push(M($j, true));
});
L(xj.m, Fj, { fechado: true });
var Gj = [];
[-1, 1].forEach(function (_j) {
var $j = ja(_j < 0 ? "orelha-esq" : "orelha-dir", _j < 0 ? "Orelha de fixação esquerda" : "Orelha de fixação direita", l);
T($j.m, [[0.0025, 0], [0.0048, 0], [0.005, 0.0004], [0.005, 0.0036], [0.0048, 0.004], [0.0025, 0.004]], hj.n + 4, { c: [_j * 0.04, 0, qj + 0.079], eixo: [0, 0, 1], fechado: true });
R($j.m, { x0: _j < 0 ? -0.0362 : 0.027, x1: _j < 0 ? -0.027 : 0.0362, y0: -0.0045, y1: 0.0045, z0: qj + 0.079, z1: qj + 0.083, r: 0.0008, rad: 0.0012 }, hj);
Gj.push($j);
});
var Hj = ja("castelo", "Castelo do registro integrado", l), Ij = ja("haste", "Haste de acionamento", d), Jj = ja("mola", "Mola espiral", e), Kj = ja("plaqueta", "Plaqueta cromada de acionamento", d), Lj = ja("parafuso", "Parafuso de latão", l);
T(Hj.m, [[0, 0.0825], [0.0198, 0.0825], [0.0205, 0.0832], [0.0205, 0.0975], [0.0185, 0.1003], [0.0125, 0.1005], [0, 0.1005]], hj.N, { c: [0, 0, qj], eixo: [0, 0, 1] });
T(Ij.m, [[0, 0.1003], [0.005, 0.1003], [0.005, 0.1165], [0, 0.1165]], hj.n, { c: [0, 0, qj], eixo: [0, 0, 1] });
var Mj = [], Nj = 4, Oj = Math.max(8, hj.n);
for (uj = 0; uj <= Nj * Oj; uj++) { var Pj = b * uj / Oj; Mj.push([0.0095 * Math.cos(Pj), 0.0095 * Math.sin(Pj), qj + 0.1003 + 0.0165 * uj / (Nj * Oj)]); }
W(Jj.m, Mj, 0.0011, Math.max(5, hj.n - 6), { rc: 0 });
R(Kj.m, { x0: -0.012, x1: 0.012, y0: -0.0085, y1: 0.0085, z0: qj + 0.1165, z1: qj + 0.1205, r: 0.0012, rad: 0.003 }, hj);
T(Lj.m, [[0, 0.1205], [0.0045, 0.1205], [0.0045, 0.1213], [0.0036, 0.122], [0, 0.122]], hj.n, { c: [0, 0, qj], eixo: [0, 0, 1] });
var Qj = [mj, wj, xj, Gj[0], Gj[1], Hj, Ij, Jj, Kj, Lj];
var Rj = Og(gj.cod), Sj = Rj && Rj.alav ? 0.028 : 0;
if (Rj) {
if (qj + 0.122 > Rj.P) Qj = [mj, wj, xj, Gj[0], Gj[1], Hj];
Qg(lj, nj, Rj, Sj, hj); lj = Qj.concat(lj);
lj.forEach(function (_j) { if (_j.material === d) _j.material = "Metal cromado acetinado"; });
var Tj = Rj.marca || "Hydra", Uj = Rj.tinta || "#6F747B", Vj = Rj.placa || (Rj.P * 0.62), Wj, Xj;
if (Rj.D) { Wj = [0, Sj, Rj.P - 0.0005]; Xj = Rj.D * 0.2; }
else if (Rj.bt === "alavanca") { Wj = [0, Sj + Rj.A / 2 - Rj.alav + 0.016, Rj.P - 0.0005]; Xj = 0.018; }
else if (Rj.bt === "tecla") { Wj = [Rj.L * 0.2, Sj, Vj + (Rj.P - Vj) * 0.775 + 0.0007]; Xj = Rj.L * 0.2; }
else { Wj = [0, Sj - Rj.A * 0.39, Vj + 0.0002]; Xj = Rj.L * 0.2; }
lj.push(D("logo", Tj, Uj, Wj, [0, 0, 1], [1, 0, 0], Xj, Xj * 0.28));
return lj;
}
var Yj = 0.11;
if (gj.acab === 1) R(nj.m, { x0: -Yj / 2, x1: Yj / 2, y0: Sj - Yj / 2, y1: Sj + Yj / 2, z0: 0, z1: 0.004, r: 0.0012, rad: 0.006 }, hj);
else T(nj.m, [[Yj / 2, 0], [Yj / 2, 0.003], [Yj / 2 * 0.97, 0.004], [0, 0.004]], hj.N, { c: [0, Sj, 0], eixo: [0, 0, 1] });
var Zj = ja("botao", "Botão", d);
T(Zj.m, [[0.0155, 0.0038], [0.0155, 0.007], [0.0135, 0.0092], [0.008, 0.0098], [0, 0.0098]], hj.N, { c: [0, Sj, 0], eixo: [0, 0, 1] });
lj.push(nj, Zj);
lj.forEach(function (_j) { if (_j.material === d) _j.material = "Metal cromado acetinado"; });
return Qj.concat(lj);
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
function Og(gj) {
var hj = String(gj || ""), ij = /^(\d{4})\./.exec(hj); if (!ij) return null;
var jj = ij[1] + (/\.PRO$/.test(hj) ? "PRO" : (/\.CONF$/.test(hj) ? "CONF" : (/\.KD$/.test(hj) ? "KD" : "")));
return Ng[jj] || Ng[ij[1]] || null;
}
function Pg(gj, hj, ij, jj, kj) {
var lj, mj = hj.length, nj = gj.f.length, oj = gj.v.length / 3, pj, qj;
for (pj = 0; pj < 2; pj++) for (lj = 0; lj < mj; lj++) {
var rj = hj[Math.max(0, lj - 1)], sj = hj[Math.min(mj - 1, lj + 1)], tj = sj[0] - rj[0], uj = sj[1] - rj[1], vj = Math.hypot(tj, uj) || 1, wj = -uj / vj * ij / 2, xj = tj / vj * ij / 2;
for (qj = 1; qj >= -1; qj -= 2) { var yj = hj[lj][0] + qj * wj, zj = hj[lj][1] + qj * xj; gj.v.push(yj, jj + zj, kj(yj, zj) + (pj ? 0 : 0.0007)); }
}
var Aj = 2 * mj;
for (lj = 0; lj < mj - 1; lj++) {
var Bj = oj + 2 * lj, Cj = Bj + Aj;
gj.f.push(Bj, Bj + 1, Bj + 2, Bj + 1, Bj + 3, Bj + 2, Cj, Cj + 2, Cj + 1, Cj + 1, Cj + 2, Cj + 3, Bj, Bj + 2, Cj, Bj + 2, Cj + 2, Cj, Bj + 1, Cj + 1, Bj + 3, Bj + 3, Cj + 1, Cj + 3);
}
var Dj = oj + 2 * (mj - 1);
gj.f.push(oj, oj + Aj, oj + 1, oj + 1, oj + Aj, oj + Aj + 1, Dj, Dj + 1, Dj + Aj, Dj + 1, Dj + Aj + 1, Dj + Aj);
J(gj, nj);
}
function Qg(gj, hj, ij, jj, kj) {
var lj = ja("botao", "Botão / tecla de acionamento", ij.botaoCor || d), mj = ij.P;
if (ij.placaCor) hj.material = ij.placaCor;
if (ij.D) {
var nj = ij.D / 2;
T(hj.m, [[nj, 0], [nj, 0.004], [nj * 0.96, 0.012], [nj * 0.8, 0.022], [nj * 0.5, 0.028], [nj * 0.3, 0.029], [0, 0.029]], kj.N, { c: [0, jj, 0], eixo: [0, 0, 1] });
T(lj.m, [[nj * 0.32, 0], [nj * 0.32, mj - 0.029 - 0.003], [nj * 0.28, mj - 0.029 - 0.0006], [0, mj - 0.029 - 0.0006]], kj.N, { c: [0, jj, 0.029], eixo: [0, 0, 1] });
gj.push(hj, lj); return;
}
var oj = ij.L, pj = ij.A, qj = ij.placa || mj * 0.62, rj = Math.min(oj, pj) * (ij.placa ? 0.04 : 0.16);
R(hj.m, { x0: -oj / 2, x1: oj / 2, y0: jj - pj / 2, y1: jj + pj / 2, z0: 0, z1: qj, r: Math.min(0.004, qj * 0.4), rad: rj }, kj);
var sj = mj - qj, tj = Math.min(oj, pj) * (ij.kb || 0.5);
if (ij.bt === "quadrado") { var uj = ja("folga", "Folga do botão", g); gj.push(uj); R(uj.m, { x0: -tj / 2 - 0.0012, x1: tj / 2 + 0.0012, y0: jj - tj / 2 - 0.0012, y1: jj + tj / 2 + 0.0012, z0: qj - 0.0008, z1: qj + 0.0004, r: 0, rad: 0 }, kj); }
else if (ij.bt === "redondo" || ij.bt === "meia" || ij.bt === "duplo") { var vj = ja("folga", "Folga do botão", g); gj.push(vj); T(vj.m, [[tj / 2 + 0.0012, 0], [tj / 2 + 0.0012, 0.0012], [0, 0.0012]], kj.n, { c: [0, jj, qj - 0.0008], eixo: [0, 0, 1] }); }
if (ij.bt === "quadrado") R(lj.m, { x0: -tj / 2, x1: tj / 2, y0: jj - tj / 2, y1: jj + tj / 2, z0: qj - 0.001, z1: mj, r: 0.0015, rad: 0.002 }, kj);
else if (ij.bt === "redondo") T(lj.m, [[tj / 2, 0], [tj / 2, sj * 0.6], [tj * 0.46, sj * 0.9], [tj * 0.3, sj], [0, sj]], kj.N, { c: [0, jj, qj - 0.001], eixo: [0, 0, 1] });
else if (ij.bt === "duplo" || ij.bt === "meia") {
var wj = ij.bt === "duplo" ? mj + 0.0004 : mj - 0.001, xj = wj - 0.0007 - (qj - 0.001), yj = [], zj, Aj;
T(lj.m, [[tj / 2, 0], [tj / 2, xj * 0.6], [tj * 0.46, xj * 0.9], [tj * 0.3, xj], [0, xj]], kj.N, { c: [0, jj, qj - 0.001], eixo: [0, 0, 1] });
var Bj = function (Kj, Lj) {
var Mj = Math.hypot(Kj, Lj) / tj;
return qj - 0.001 + xj * (Mj <= 0.3 ? 1 : (Mj <= 0.46 ? 1 - 0.1 * (Mj - 0.3) / 0.16 : 0.9 - 0.3 * Math.min(1, (Mj - 0.46) / 0.04)));
};
for (zj = 0; zj <= 10; zj++) {
Aj = zj / 5 - 1;
yj.push(ij.bt === "duplo" ? [tj * (0.1 + 0.17 * Aj * Aj), tj * 0.38 * Aj] : [tj * 0.45 * Aj, tj * (0.1 + 0.03 * Aj * Aj)]);
}
var Cj = ja("fenda", "Divisão do botão duplo", g); gj.push(Cj);
Pg(Cj.m, yj, 0.0014, jj, Bj);
} else if (ij.bt === "alavanca") {
T(lj.m, [[tj / 2, 0], [tj / 2, sj * 0.5], [0, sj * 0.6]], kj.N, { c: [0, jj, qj - 0.001], eixo: [0, 0, 1] });
var Dj = jj + pj / 2, Ej = Dj - ij.alav;
R(lj.m, { x0: -0.012, x1: 0.012, y0: Ej, y1: jj, z0: qj + sj * 0.3, z1: mj - 0.0006, r: 0.003, rad: 0.012 }, kj);
} else {
var Fj = Math.min(oj, pj) * 0.12, Gj = ja("folga", "Folga da tecla", g); gj.push(Gj);
R(Gj.m, { x0: -oj / 2 + Fj - 0.0025, x1: oj / 2 - Fj + 0.0025, y0: jj - pj / 2 + Fj - 0.0025, y1: jj + pj / 2 - Fj + 0.0025, z0: qj - 0.0008, z1: qj + 0.0004, r: 0, rad: rj * 0.8 }, kj);
R(lj.m, { x0: -oj / 2 + Fj, x1: oj / 2 - Fj, y0: jj - pj / 2 + Fj, y1: jj + pj / 2 - Fj, z0: qj - 0.001, z1: mj, r: 0.004, rad: rj * 0.8 }, kj);
var Hj = lj.m.v;
for (var Ij = 0; Ij < Hj.length; Ij += 3) if (Hj[Ij + 2] > qj + 0.002) { var Jj = (Hj[Ij + 1] - (jj - pj / 2)) / pj; Hj[Ij + 2] = qj + (Hj[Ij + 2] - qj) * (1 - 0.45 * Math.max(0, Math.min(1, Jj))); }
}
gj.push(hj, lj);
}
function Rg(gj, hj) {
var ij = gj.W, jj = gj.H, kj = gj.E, lj = ja("caixa", "Caixa embutida", h), mj = ja("placa", "Placa de acionamento", d);
Q(lj.m, { x0: -ij / 2, x1: ij / 2, y0: 0, y1: jj, z0: -kj * 0.92, z1: -0.005, r: 0.006, rad: 0.02 }, hj);
var nj = jj * 0.69;
R(mj.m, { x0: -ij * 0.36, x1: ij * 0.36, y0: nj - jj * 0.14, y1: nj + jj * 0.14, z0: -0.006, z1: kj * 0.08, r: 0.003, rad: 0.012 }, hj);
var oj = ja("botoes", "Botões (descarga menor e maior)", f);
R(oj.m, { x0: -ij * 0.3, x1: -0.004, y0: nj - jj * 0.1, y1: nj + jj * 0.1, z0: kj * 0.06, z1: kj * 0.1, r: 0.002, rad: 0.008 }, hj);
R(oj.m, { x0: 0.004, x1: ij * 0.3, y0: nj - jj * 0.1, y1: nj + jj * 0.1, z0: kj * 0.06, z1: kj * 0.1, r: 0.002, rad: 0.008 }, hj);
return [lj, mj, oj];
}
function Sg(gj, hj, ij, jj, kj, lj) {
var mj = ja("porta-grelha", "Porta-grelha", f), nj = ja("grelha", "Grelha", lj ? k : e), oj = ja("fendas", "Fendas da grelha", g), pj = hj / 2;
if (lj) { oj = null; }
if (ij) {
T(mj.m, [[pj * 0.86, -0.004], [pj, -0.004], [pj, jj + 0.002], [pj * 0.97, jj + 0.004], [pj * 0.86, jj + 0.004]], kj.N, { c: [0, 0, 0], fechado: false });
T(nj.m, [[pj * 0.86, 0], [pj * 0.86, jj + 0.003], [0, jj + 0.0035]], kj.N, { c: [0, 0, 0] });
if (!lj) [0.25, 0.45, 0.65].forEach(function (wj) { T(oj.m, [[pj * wj, jj + 0.0032], [pj * (wj + 0.08), jj + 0.0032], [pj * (wj + 0.08), jj + 0.0042], [pj * wj, jj + 0.0042]], kj.N, { fechado: true }); });
} else {
Q(mj.m, { x0: -pj, x1: pj, y0: -0.004, y1: jj + 0.004, z0: -pj, z1: pj, r: 0.002, rad: 0.006 }, kj);
Q(nj.m, { x0: -pj * 0.86, x1: pj * 0.86, y0: jj + 0.002, y1: jj + 0.0045, z0: -pj * 0.86, z1: pj * 0.86, r: 0.0008, rad: 0.004 }, kj);
var qj = 6, rj, sj, tj = pj * 1.6 / qj;
for (rj = 0; rj < qj && !lj; rj++) for (sj = 0; sj < qj; sj++) {
if ((rj === 0 || rj === qj - 1) && (sj === 0 || sj === qj - 1)) continue;
var uj = -pj * 0.8 + tj * (rj + 0.5), vj = -pj * 0.8 + tj * (sj + 0.5);
Q(oj.m, { x0: uj - tj * 0.3, x1: uj + tj * 0.3, y0: jj + 0.0042, y1: jj + 0.0052, z0: vj - tj * 0.3, z1: vj + tj * 0.3, r: 0, rad: tj * 0.12 }, { k: 1, kv: 0 });
}
}
gj.push(mj, nj); if (oj) gj.push(oj);
}
function Tg(gj, hj) {
var ij = [], jj;
for (jj = 0; jj < 12 && gj["b" + jj + "p"] != null; jj++) {
if (!(gj["b" + jj + "v"] > 0.5)) continue;
var kj = gj["b" + jj + "k"] == null ? true : gj["b" + jj + "k"] > 0.5;
ij.push({ i: jj, cabe: kj, papel: gj["b" + jj + "p"] > 1.5 ? "saida" : "entrada", x: gj["b" + jj + "x"], y: gj["b" + jj + "y"], z: gj["b" + jj + "z"], dir: [gj["b" + jj + "dx"], gj["b" + jj + "dy"], gj["b" + jj + "dz"]], dn: gj["b" + jj + "n"] });
}
if (!hj && ij.some(function (lj) { return !lj.cabe; })) return [];
return ij;
}
function Ug(gj, hj) { return gj.filter(function (ij) { return ij.papel === hj; })[0] || null; }
function Vg(gj) {
var hj = {}, ij; Object.keys(gj).forEach(function (jj) { hj[jj] = gj[jj]; });
for (ij = 0; ij < 12; ij++) if (hj["b" + ij + "y"] != null) hj["b" + ij + "y"] = gj["b" + ij + "y"] + (gj.Pl || 0);
hj.Pl = 0; return hj;
}
function Wg(gj, hj, ij) {
var jj = Math.hypot(hj.dir[0], hj.dir[2]); if (jj < 0.5) return;
var kj = (hj.dn > 0 ? hj.dn : 40) / 2000 + 0.002;
T(gj, [[kj, -0.030], [kj, -0.010], [kj + 0.003, -0.008], [kj + 0.003, 0]], ij.n, { c: [hj.x, hj.y, hj.z], eixo: [hj.dir[0] / jj, 0, hj.dir[2] / jj] });
}
var Xg = { corpo: "Branco", grelha: "Metal cromado acetinado", fenda: j, sifao: "Branco" };
function Yg(gj, hj, ij, jj, kj, lj, mj) {
var nj = a.HidGeo || (typeof require === "function" ? (function () { try { return require("./biminstgeo.js"); } catch (rj) { return null; } })() : null);
if (!nj || !nj.peca) throw new Error("HidGeo.peca indisponível (js/biminstgeo.js)");
var oj = a.HidBocas || (typeof require === "function" ? (function () { try { return require("./hidbocas.js"); } catch (rj) { return null; } })() : null), pj = null;
if ((!kj || !mj) && oj && oj.bocas && gj === "caixa_sifonada") { try { pj = oj.bocas({ instalacoes: {} }, { peca: gj, dn: hj, x: 0, y: 0, z: 0, rotY: 0 }).filter(function (rj) { return rj.papel === "entrada"; }).map(function (rj) { return { dir: [rj.dir.x, 0, rj.dir.z], y: rj.y }; }); } catch (rj) { pj = null; } }
var qj = nj.peca({ peca: gj, dn: hj, x: 0, y: 0, z: 0, rebaixo: jj > 0 ? jj : undefined }, [], { lod: ij && ij.N <= 20 ? "longe" : "perto", entradasFicha: pj,
bocasFicha: kj ? kj.map(function (rj) { return { pos: [rj.x, rj.y, rj.z], dir: [rj.dir[0], 0, rj.dir[2]], dn: rj.dn, papel: rj.papel }; }) : undefined, diam: lj > 0 ? lj * 1000 : undefined }); if (!qj) throw new Error("sem cotas da ficha para " + gj + " " + hj);
return qj.partes.filter(function (rj) { return rj.malha.idx.length; }).map(function (rj, sj) {
var tj = ja(rj.papel + "-" + sj, rj.papel, Xg[rj.papel] || i, false); tj.m.v = rj.malha.pos.slice(); tj.m.f = rj.malha.idx.slice(); return tj;
});
}
function Zg(gj, hj) {
var ij = Tg(gj, true), jj = ij.filter(function (wj) { return wj.papel === "entrada"; }), kj = ij.filter(function (wj) { return wj.papel === "saida"; });
var lj = ij.length > 0 && ij.every(function (wj) { return wj.cabe; }), mj = lj && jj.length > 0, nj = lj && kj.length > 0;
var oj = (mj ? jj : []).concat(nj ? kj : []);
if (gj.pf > 0.5) return Yg("caixa_sifonada", Math.round(gj.W * 1000) + "x" + Math.round(gj.H * 1000) + "x" + Math.round(gj.dn), hj, gj.Pl || 0, oj.length ? oj : null, oj.length ? gj.dc : 0, mj);
if (gj.Pl > 0.001) return Oh(Zg(Vg(gj), hj), gj.Pl, 0, hj, { fica: { grelha: 1, "porta-grelha": 1, fendas: 1 }, raio: Math.min(gj.W, gj.P) * 0.47, cor: i });
var pj = gj.W, qj = gj.P, rj = gj.H, sj = Math.min(pj, qj), tj = [], uj = ja("corpo", "Corpo", i, false), vj = gj.dc > 0 && oj.length ? gj.dc / sj : 1;
T(uj.m, [[sj * 0.42 * vj, -rj], [sj * 0.46 * vj, -rj + 0.01], [sj * 0.47 * vj, -0.02], [sj * 0.49 * vj, -0.006], [sj * 0.49 * vj, -0.004]], hj.N, { c: [0, 0, 0] });
oj.forEach(function (wj) { Wg(uj.m, wj, hj); });
if (!mj) T(uj.m, [[0.021, 0], [0.021, sj * 0.06]], hj.n, { c: [-sj / 2 + sj * 0.06, -0.026, 0], eixo: [-1, 0, 0] });
if (!nj) T(uj.m, [[0.027, 0], [0.027, sj * 0.14]], hj.n, { c: [sj * 0.36, -rj + 0.027, 0], eixo: [1, 0, 0] });
tj.push(uj);
Sg(tj, sj, false, 0, hj);
return tj;
}
var _g = "PVC cinza Amanco";
function $g(gj, hj, ij, jj) {
var kj, lj = hj.length, mj = gj.v.length / 3;
for (kj = 0; kj < lj; kj++) {
var nj = hj[Math.max(0, kj - 1)], oj = hj[Math.min(lj - 1, kj + 1)], pj = oj[0] - nj[0], qj = oj[1] - nj[1], rj = Math.hypot(pj, qj) || 1, sj = ij * (kj === 0 || kj === lj - 1 ? 0.25 : 0.5), tj = -qj / rj * sj, uj = pj / rj * sj;
gj.v.push(hj[kj][0] + tj, jj, hj[kj][1] + uj, hj[kj][0] - tj, jj, hj[kj][1] - uj);
}
for (kj = 0; kj < lj - 1; kj++) { var vj = mj + 2 * kj; gj.f.push(vj, vj + 2, vj + 1, vj + 1, vj + 2, vj + 3); }
}
function ah(gj, hj, ij, jj) {
var kj = gj.v.length / 3, lj = gj.f.length, mj = hj.length, nj;
$g(gj, hj, ij, jj);
for (nj = 0; nj < 2 * mj; nj++) gj.v.push(gj.v[3 * (kj + nj)], jj - 0.001, gj.v[3 * (kj + nj) + 2]);
var oj = gj.f.length, pj = 2 * mj;
for (nj = lj; nj < oj; nj += 3) gj.f.push(gj.f[nj] + pj, gj.f[nj + 2] + pj, gj.f[nj + 1] + pj);
function qj(rj, sj) { gj.f.push(rj, rj + pj, sj, sj, rj + pj, sj + pj); }
for (nj = 0; nj < mj - 1; nj++) { qj(kj + 2 * nj, kj + 2 * nj + 2); qj(kj + 2 * nj + 3, kj + 2 * nj + 1); }
qj(kj + 1, kj); qj(kj + 2 * mj - 2, kj + 2 * mj - 1);
J(gj, lj);
}
function bh(gj, hj) {
var ij = gj.D, jj = gj.H, kj = ij / 2, lj = !(gj.quadrado > 0.5), mj = gj.cz > 0.5 ? _g : i, nj = [], oj, pj;
var qj = ja("corpo", "Corpo", mj), rj = ja("bocal", "Bocal de saída (DN 40)", mj), sj = ja("boca", "Interior do bocal", g),
tj = ja("porta-grelha", "Aro da grelha", mj), uj = ja("grelha", "Grelha", gj.al > 0.5 ? "Alumínio" : f), vj = ja("fendas", "Fendas da grelha", g);
var wj = kj * 0.94, xj = 0.019, yj = 0.017, zj = -gj.Se;
if (lj) {
T(qj.m, [[wj * 0.9, -jj], [wj * 0.97, -jj + 0.003], [wj, -jj + 0.008], [wj, -0.006]], hj.N, { c: [0, 0, 0] });
T(tj.m, [[wj, -0.007], [kj * 0.983, -0.006], [kj * 0.983, 0.0012], [kj * 0.95, 0.0016], [kj * 0.93, 0.0012]], hj.N, { c: [0, 0, 0], fechado: false });
T(uj.m, [[kj * 0.93, 0], [kj * 0.93, 0.0022], [0, 0.0026]], hj.N, { c: [0, 0, 0] });
} else {
Q(qj.m, { x0: -wj, x1: wj, y0: -jj, y1: -0.006, z0: -wj, z1: wj, r: 0.004, rad: 0.008 }, hj);
Q(tj.m, { x0: -kj * 0.983, x1: kj * 0.983, y0: -0.007, y1: 0.0012, z0: -kj * 0.983, z1: kj * 0.983, r: 0.0012, rad: 0.006 }, hj);
Q(uj.m, { x0: -kj * 0.92, x1: kj * 0.92, y0: 0, y1: 0.0026, z0: -kj * 0.92, z1: kj * 0.92, r: 0.0006, rad: 0.004 }, hj);
}
var Aj = wj - 0.006, Bj = gj.Sx - Aj;
T(rj.m, [[xj + 0.0012, 0], [xj + 0.0012, 0.007], [xj, 0.0085], [xj, Bj], [yj, Bj], [yj, 0.006]], hj.N, { c: [Aj, zj, 0], eixo: [1, 0, 0], fechado: false });
T(sj.m, [[0, 0.0072], [yj, 0.0072], [yj, 0.008], [0, 0.008]], hj.N, { c: [Aj, zj, 0], eixo: [1, 0, 0] });
var Cj = 0.0029;
if (gj.al > 0.5) {
var Dj = kj * 0.42, Ej = kj * 0.2;
[[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (Kj) {
var Lj = Kj[0] * Kj[1], Mj = Kj[0] * Dj, Nj = Kj[1] * Dj;
for (pj = -1; pj <= 1; pj++) {
var Oj = kj * (pj ? 0.3 : 0.44), Pj = Mj + pj * Ej * 0.707, Qj = Nj - Lj * pj * Ej * 0.707;
ah(vj.m, [[Pj - Oj * 0.707, Qj - Lj * Oj * 0.707], [Pj, Qj], [Pj + Oj * 0.707, Qj + Lj * Oj * 0.707]], kj * 0.105, Cj);
}
});
} else {
for (oj = 0; oj < 10; oj++) {
var Fj = [], Gj = b * oj / 10;
for (pj = 0; pj <= 6; pj++) { var Hj = pj / 6, Ij = kj * (0.2 + 0.54 * Hj), Jj = Gj + 1.0 * Hj * Hj; Fj.push([Ij * Math.cos(Jj), Ij * Math.sin(Jj)]); }
ah(vj.m, Fj, kj * 0.14, Cj);
}
}
nj.push(qj, rj, sj, tj, uj, vj);
return nj;
}
function ch(gj, hj) {
var ij = gj.L, jj = gj.W, kj = gj.H, lj = gj.Hs, mj = Math.round(u(gj.des, 1)), nj = [], oj, pj;
var qj = mj === 1 || mj === 5 ? f : (mj === 2 ? "PVC cinza tigre" : "Cinza claro"), rj = mj === 5 ? 0.0505 : 0.041, sj = gj.sp > 0.5 ? ij / 2 - 0.05 : 0;
function tj(Mj, Nj, Oj) { var Pj = ja(Mj, Nj, Oj); nj.push(Pj); return Pj.m; }
function uj(Mj, Nj, Oj, Pj) { return P(O(Mj, 0, (Nj + Oj) / 2, Pj / 2, (Oj - Nj) / 2, 0.003, 1), "x"); }
var vj = tj("corpo", "Canal com caimento", qj), wj = tj("aba", "Aba do canal", qj);
var xj = -kj + 0.01 * Math.max(Math.abs(-ij / 2 - sj), Math.abs(ij / 2 - sj));
L(vj, [uj(-ij / 2 + 0.006, xj, -0.0084, rj), uj(sj, -kj, -0.0084, rj), uj(ij / 2 - 0.006, xj, -0.0084, rj)]);
var yj = -0.0084, zj = mj === 5 ? 0.0545 : 0.052, Aj = (jj - zj) / 2;
[-1, 1].forEach(function (Mj) {
Q(wj, { x0: -ij / 2, x1: ij / 2, y0: yj - 0.0022, y1: yj, z0: Mj > 0 ? zj / 2 - 0.0015 : -jj / 2, z1: Mj > 0 ? jj / 2 : -zj / 2 + 0.0015, r: 0, rad: 0.001 }, hj);
Q(wj, { x0: Mj > 0 ? ij / 2 - 0.008 : -ij / 2, x1: Mj > 0 ? ij / 2 : -ij / 2 + 0.008, y0: yj - 0.0023, y1: yj + 0.0001, z0: -jj / 2 + 0.001, z1: jj / 2 - 0.001, r: 0, rad: 0.001 }, hj);
Q(wj, { x0: -ij / 2 + 0.006, x1: ij / 2 - 0.006, y0: yj - 0.001, y1: -0.0002, z0: Mj * zj / 2 - (Mj > 0 ? 0.002 : 0), z1: Mj * zj / 2 + (Mj > 0 ? 0 : 0.002), r: 0, rad: 0.0005 }, hj);
Q(wj, { x0: Mj * (ij / 2 - 0.006) - (Mj > 0 ? 0.002 : 0), x1: Mj * (ij / 2 - 0.006) + (Mj > 0 ? 0 : 0.002), y0: yj - 0.001, y1: -0.0002, z0: -zj / 2, z1: zj / 2, r: 0, rad: 0.0005 }, hj);
});
var Bj = tj("saida", "Saída DN 40 (bolsa)", qj);
T(Bj, [[0.0185, 0, 1], [0.022, 0, 1], [0.022, lj, 1], [0.0185, lj, 1], [0.0185, 0.002]], hj.N, { c: [sj, -kj - lj, 0] });
T(Bj, [[0.028, 0, 1], [0.028, 0.004, 1], [0.019, 0.006]], hj.N, { c: [sj, -kj - 0.003, 0] });
if (mj === 5) {
var Cj = tj("grelha", "Bandeja que recebe o piso", f), Dj = ij - 0.016, Ej = rj;
Q(Cj, { x0: -Dj / 2, x1: Dj / 2, y0: -0.012, y1: -0.0095, z0: -Ej / 2, z1: Ej / 2, r: 0.0005, rad: 0.001 }, hj);
[-1, 1].forEach(function (Mj) {
Q(Cj, { x0: -Dj / 2, x1: Dj / 2, y0: -0.012, y1: 0, z0: Mj * Ej / 2 - 0.0015, z1: Mj * Ej / 2 + 0.0015, r: 0, rad: 0.0005 }, hj);
Q(Cj, { x0: Mj * Dj / 2 - 0.0015, x1: Mj * Dj / 2 + 0.0015, y0: -0.012, y1: 0, z0: -Ej / 2, z1: Ej / 2, r: 0, rad: 0.0005 }, hj);
});
} else if (mj === 4) {
var Fj = tj("grelha", "Grelha lisa de inox", "Inox");
Q(Fj, { x0: -ij / 2 + 0.008, x1: ij / 2 - 0.008, y0: -0.006, y1: 0, z0: -0.02175, z1: 0.02175, r: 0.001, rad: 0.0015 }, hj);
} else {
var Gj = tj("grelha", "Grelha de fendas em onda", mj === 1 ? f : (mj === 2 ? "PVC cinza tigre" : "Metal cromado"));
Q(Gj, { x0: -ij / 2 + 0.008, x1: ij / 2 - 0.008, y0: -0.0115, y1: -0.0006, z0: -0.024, z1: 0.024, r: 0.0008, rad: 0.002 }, hj);
var Hj = tj("fendas", "Fendas da grelha", mj === 1 ? "Cinza escuro" : g), Ij = Math.max(8, Math.round((ij - 0.04) / 0.016)), Jj = (ij - 0.04) / Ij;
for (oj = 0; oj < Ij; oj++) {
var Kj = -ij / 2 + 0.02 + Jj * (oj + 0.5), Lj = [];
for (pj = 0; pj <= 3; pj++) Lj.push([Kj + (pj % 2 ? 0.0028 : -0.0028), -0.0012, -0.018 + 0.012 * pj]);
W(Hj, Lj, 0.0012, 4, { rc: 0, arco: 1 });
}
}
return nj;
}
function dh(gj, hj) {
if (gj.lat > 0.5) return bh(gj, hj);
var ij = gj.D, jj = gj.H, kj = [], lj = ja("corpo", "Corpo", i);
T(lj.m, [[ij * 0.18, -jj], [ij * 0.2, -jj + 0.004], [ij * 0.36, -jj * 0.55], [ij * 0.44, -0.012], [ij * 0.47, -0.004]], hj.N, { c: [0, 0, 0] });
kj.push(lj);
Sg(kj, ij, !(gj.quadrado > 0.5), 0, hj, gj.oculto > 0.5);
return kj;
}
var eh = "Plástico preto";
function fh() { if (a.HidRaloFoto) return a.HidRaloFoto; if (typeof require === "function") { try { return require("./hidralofoto.js"); } catch (gj) {} } return null; }
function gh(gj) { return gj && gj.N <= 12 ? 2 : gj && gj.N <= 20 ? 1 : 0; }
function hh(gj, hj) { var ij = {}; Object.keys(hj).forEach(function (jj) { ij[jj] = u(gj[hj[jj]], 0) * 1000; }); return ij; }
function ih(gj) { return gj === 3 ? "Inox" : "Polietileno branco Tigre"; }
function jh(gj, hj, ij, jj, kj, lj, mj, nj, oj, pj, qj, rj) { var sj = fh().grelha({ lado: hj, ct: ij, esp: jj, red: kj, des: lj, y: 0, nivel: nj, giro: oj, kf: pj, kt: qj, quina: rj }); Lh(gj, "grelha", "Grelha", mj, sj.placa); Lh(gj, "logo", "Marca em relevo", mj, sj.logo); }
function kh(gj, hj) {
var ij = [], jj = Math.round(u(gj.des, 1)), kj = hh(gj, { lado: "lado", ct: "ct", esp: "esp", enc: "enc" }), lj; kj.red = gj.red > 0.5; kj.des = jj; kj.nivel = gh(hj);
lj = fh().grelha(kj); Lh(ij, "grelha", jj === 0 ? "Tampa cega" : "Grelha", "@", lj.placa); Lh(ij, "logo", "Marca em relevo", "@", lj.logo); return ij;
}
function lh(gj, hj) {
var ij = [], jj = hh(gj, { aba: "aba", boca: "boca", ct: "ct", esp: "esp" }); jj.tipo = Math.round(u(gj.tipo, 1)); jj.nivel = gh(hj);
Lh(ij, "porta-grelha", "Porta-grelha", "@", fh().portaGrelha(jj)); return ij;
}
var mh = 0.26, nh = [1.15, 1.3];
function oh(gj, hj) {
var ij = [], jj = Math.round(u(gj.forma, 1)), kj = Math.round(u(gj.g, 0)), lj = gh(hj), mj = hh(gj, { alt: "alt", boca: "boca", ext: "ext", colar: "colar", bolsa: "bolsa", d: "d", borda: "borda", saliencia: "saliencia", corpo: "corpo" }), nj, oj = kj === 3 ? 3 : 1; mj.nivel = lj;
if (jj === 1 || jj === 2) {
if (jj === 1) { mj.bocal = mj.ext * mh; mj.posta = kj > 0; }
nj = jj === 1 ? fh().raloConico(mj) : fh().raloCilindrico(mj);
Lh(ij, "corpo", "Corpo do ralo", "@", nj.corpo); Lh(ij, "sino", "Sino do sifão", "@", nj.sino);
if (nj.bocal) { Lh(ij, "bocal", "Bocal de saída", "@", nj.bocal); ij[ij.length - 1].acessorio = true; }
if (kj) jh(ij, mj.boca - 0.6, 9, 4, true, oj, ih(kj), lj, 0, 0, 0, jj === 1 ? nh : null);
} else if (jj === 3) {
mj.ys = -mj.alt + mj.d / 2 + 4; nj = fh().raloQuadrado(mj);
Lh(ij, "corpo", "Corpo do ralo", "@", nj.corpo); Lh(ij, "saida", "Saída lateral", "@", nj.saida);
if (kj) jh(ij, mj.boca - 0.4, 8.5, 3.5, false, oj, ih(kj), lj, 1, 0.93, 0.5);
} else {
var pj = null; if (kj) { pj = fh().portaGrelha({ tipo: 1, aba: 107, boca: 97.5, ct: 21.5, esp: 6.5, posta: true, nivel: lj }); }
mj.x = -mj.boca * 0.38; mj.aba = 6.5; nj = fh().raloArticulado(mj);
Lh(ij, "corpo", "Corpo do ralo", "@", nj.corpo); Lh(ij, "curva", "Saída articulada", "@", nj.curva); Lh(ij, "porta-grelha", "Porta-grelha", "@", pj);
if (kj) jh(ij, 96.9, 9, 4, true, oj, ih(kj), lj, 0, 0, 0, nh);
}
return ij;
}
var ph = [-90, -45, 0, 45, 90];
function qh(gj, hj) {
var ij = [], jj = gh(hj), kj = Math.round(u(gj.g, 0)), lj = hh(gj, { diam: "diam", alt: "alt", d1: "d1", d2: "d2" }), mj = gj.red > 0.5, nj; lj.nivel = jj;
lj.topo = kj ? gj.pesp * 1000 : 0;
lj.saida = { r: lj.diam / 2 + 36, y: -lj.alt + gj.hs * 1000, eixo: [-1, 0, 0] };
lj.entradas = ph.map(function (oj) { var pj = oj * Math.PI / 180; return { r: lj.diam / 2 + 22, y: -lj.alt + gj.he * 1000, eixo: [Math.cos(pj), 0, Math.sin(pj)] }; });
nj = fh().girafacil(lj);
Lh(ij, "corpo", "Corpo da caixa", "@", nj.corpo); Lh(ij, "saida", "Bolsa de saída", "@", nj.saida); Lh(ij, "entradas", "Entradas DN 40", "@", nj.entradas); Lh(ij, "sifao", "Sifão removível (interno)", "Polipropileno branco", nj.sifao);
if (kj) {
Lh(ij, "porta-grelha", "Porta-grelha", "@", fh().portaGrelha({ tipo: mj ? 1 : 3, aba: gj.paba * 1000, boca: gj.pboca * 1000, ct: gj.pct * 1000, esp: gj.pesp * 1000, nivel: jj }));
jh(ij, gj.lado * 1000, gj.ct * 1000, gj.esp * 1000, mj, kj === 3 ? 3 : 1, ih(kj), jj);
}
return ij;
}
function rh(gj, hj) {
var ij = [], jj = hh(gj, { diam: "diam", larg: "larg", alt: "alt" }), kj; jj.nivel = gh(hj); kj = fh().antiespuma(jj);
Lh(ij, "aro", "Aro", "@", kj.aro); Lh(ij, "placa", "Placa com grelha", "Polipropileno cinza claro", kj.placa); Lh(ij, "bico", "Bico sifonado", "@", kj.bico); return ij;
}
function sh(gj, hj) {
var ij = [], jj = hh(gj, { aba: "aba", bolsa: "bolsa", ext: "ext", ct: "ct", acima: "acima" }), kj; jj.nivel = gh(hj); kj = fh().antiInfiltracao(jj);
Lh(ij, "corpo", "Aba com bolsa e ponta", "@", kj.corpo); Lh(ij, "cruz", "Travas internas", eh, kj.cruz); return ij;
}
function th(gj, hj) {
var ij = [], jj = hh(gj, { diam: "diam", alt: "alt", h2: "h2" }), kj; jj.nivel = gh(hj); kj = fh().luvaFixadores(jj);
Lh(ij, "corpo", "Luva", "@", kj.corpo); Lh(ij, "orelhas", "Fixadores", "@", kj.orelhas); return ij;
}
function uh(gj, hj) { var ij = [], jj = hh(gj, { ext: "ext", parede: "parede", alt: "alt" }); jj.nivel = gh(hj); Lh(ij, "corpo", "Prolongamento", "@", fh().prolongamento(jj).corpo); return ij; }
function vh(gj, hj) { var ij = [], jj = hh(gj, { diam: "diam", d1: "d1", alt: "alt", h1: "h1" }); jj.nivel = gh(hj); Lh(ij, "corpo", "Adaptador", "@", fh().adaptadorLinear(jj).corpo); return ij; }
function wh(gj, hj) {
var ij = ja("alavanca", "Alavanca e cubo", "@"), jj = gj.e, kj = Math.max(8, Math.round(hj.N / 8) * 4);
function lj(nj, oj, pj, qj) {
var rj = [], sj, tj, uj, vj;
for (sj = 0; sj < kj; sj++) { tj = b * sj / kj; uj = Math.cos(tj); vj = Math.sin(tj); rj.push([nj, oj + pj * (vj < 0 ? -1 : 1) * Math.pow(Math.abs(vj), 0.5), qj * (uj < 0 ? -1 : 1) * Math.pow(Math.abs(uj), 0.5)]); }
return M(rj, true);
}
var mj = gj.y + jj / 2;
L(ij.m, [lj(gj.xa, mj, jj / 2, gj.wa), lj(gj.xm, mj, jj / 2, gj.wa), lj(gj.xb - jj * 1.2, mj, jj / 2, gj.wb), lj(gj.xb - jj, gj.y, jj, gj.wb), lj(gj.xb, gj.y, jj, gj.wb * 0.6)]);
T(ij.m, [[gj.rh, gj.y - jj, 1], [gj.rh, gj.y + jj * 0.8, 1], [gj.rh * 0.8, gj.y + jj]], kj + 4, { c: [gj.xv, 0, 0] });
return [ij];
}
function xh(gj, hj) {
var ij = gj.D, jj = gj.H, kj = ij / 2, lj = [], mj = ja("corpo", "Corpo", i), nj = ja("tampa", "Tampa", k), oj = hj.N;
var pj = [[kj * 0.97, -jj], [kj, -jj + 0.01]];
for (var qj = 1; qj <= 4; qj++) { var rj = -jj + (jj - 0.03) * qj / 5; pj.push([kj, rj - 0.012], [kj * 1.0, rj - 0.006], [kj * 0.985, rj]); }
pj.push([kj * 0.985, -0.03], [kj, -0.02]);
T(mj.m, pj, oj, { c: [0, 0, 0] });
T(nj.m, [[kj * 0.99, -0.02], [kj * 0.99, -0.004], [kj * 0.95, 0], [0, 0.002]], oj, { c: [0, 0, 0] });
Q(nj.m, { x0: -kj * 0.3, x1: kj * 0.3, y0: 0, y1: 0.012, z0: -0.008, z1: 0.008, r: 0.004, rad: 0.006 }, hj);
[0.45, 0.75].forEach(function (sj) { T(nj.m, [[kj * sj, 0], [kj * (sj + 0.03), 0], [kj * (sj + 0.03), 0.003], [kj * sj, 0.003]], oj, { c: [0, 0.0005, 0], fechado: true }); });
lj.push(mj, nj);
return lj;
}
var yh = ["registro_gaveta", "registro_esfera", "registro_pressao", "valvula_retencao"];
var zh = [[["bruto", "latao"], ["acabamento", "latao"]],
[["soldavel", "pvc_soldavel"], ["roscavel", "pvc_roscavel"], ["borboleta", "pvc_roscavel"]],
[["soldavel", "pvc_soldavel"], ["roscavel", "pvc_roscavel"], ["bruto", "latao"], ["acabamento", "latao"]],
[["bronze", "bronze"], ["pe_crivo", "bronze"], ["pvc", "pvc_soldavel"]]];
var Ah = { vedacaoVermelha: "Vermelho", corpoBranco: f, cromadoAcetinado: "Metal cromado acetinado", fenda: j, latao: l, latao_fundido: l, volantePreto: "Preto", corpo: i, cromado: "Metal cromado", volante: "Vermelho", volanteAmarelo: "Amarelo", adaptador: q, corpoRegistro: "PVC marrom polido", alavanca: "Alavanca laranja" };
function Bh(gj, hj) {
var ij = hj && hj.N <= 12 ? 2 : (hj && hj.N <= 20 ? 1 : 0);
var jj = a.HidGeo || (typeof require === "function" ? (function () { try { return require("./biminstgeo.js"); } catch (pj) { return null; } })() : null);
jj = (a.HidGeo || jj);
if (!jj || !jj.registro) throw new Error("HidGeo.registro indisponível (js/biminstgeo.js)");
var kj = Math.round(gj.ac), lj = Math.round(gj.vi), mj = (zh[kj] || [])[lj];
if (!mj) throw new Error("variante " + lj + " inexistente em " + yh[kj]);
var nj = jj.registro({ centro: [0, 0, 0], dir: [1, 0, 0], comprimento: gj.C, dn: gj.DN, material: "pvc_soldavel", variante: mj[0], acessorio: yh[kj], varMaterial: mj[1], base: true }, { lod: ij ? "longe" : "perto", frente: [0, 1, 0] });
var oj = nj.partes || [];
if (ij === 2 && oj.length > 1) {
oj = [oj.reduce(function (pj, qj) { return qj.malha.idx.length > pj.malha.idx.length ? qj : pj; })];
}
return oj.map(function (pj, qj) {
var rj = ja(pj.papel + (qj ? "-" + qj : ""), pj.papel, Ah[pj.acab || pj.papel] || i, false);
rj.m.v = pj.malha.pos.slice(); rj.m.f = pj.malha.idx.slice(); if (pj.acab && Kh()) rj.foto = true;
if (pj.papel === "marca" && pj.texto && pj.malha.uv) { rj.nome = "Gravação " + pj.texto; rj.material = "gravação " + pj.texto; rj.acessorio = true; rj.marca = { texto: pj.texto, cor: pj.cor || "#1a1a1a", aspecto: pj.aspecto }; rj.m.uv = pj.malha.uv.slice(); }
return rj;
});
}
function Ch(gj, hj, ij, jj, kj, lj, mj) { W(gj, [[hj, jj, kj], [ij, jj, kj]], lj, Math.max(8, mj), { rc: 0 }); }
function Dh(gj, hj, ij, jj, kj, lj, mj) { W(gj, [[hj, ij, jj], [hj, ij, kj]], lj, Math.max(8, mj), { rc: 0 }); }
function Eh(gj, hj, ij, jj, kj) {
Q(gj.m, { x0: -hj / 2, x1: hj / 2, y0: -ij, y1: -0.006, z0: -hj / 2, z1: hj / 2, r: 0.006, rad: 0.014 }, jj);
Q(gj.m, { x0: -hj * 0.44, x1: hj * 0.44, y0: -0.007, y1: 0, z0: -hj * 0.44, z1: hj * 0.44, r: 0.002, rad: 0.01 }, jj);
if (kj) for (var lj = 1; lj <= 5; lj++) { var mj = -hj * 0.44 + hj * 0.88 * lj / 6; Q(gj.m, { x0: -hj * 0.4, x1: hj * 0.4, y0: 0, y1: 0.004, z0: mj - 0.004, z1: mj + 0.004, r: 0.001, rad: 0.002 }, jj); }
}
function Fh(gj, hj, ij, jj, kj, lj) {
var mj = [[hj * 0.97, jj], [hj, jj + 0.01]], nj;
for (nj = 1; nj <= lj; nj++) { var oj = jj + (ij - jj - 0.03) * nj / (lj + 1); mj.push([hj, oj - 0.01], [hj * 1.012, oj - 0.005], [hj, oj]); }
mj.push([hj, ij - 0.02], [hj * 1.05, ij - 0.014], [hj * 1.05, ij]);
T(gj.m, mj, kj, { c: [0, 0, 0] });
}
var Gh = "PVC cinza Tigre", Hh = "Tampa preta Tigre", Ih = "Sombra da peça";
function Jh() { if (a.HidCaixaFoto) return a.HidCaixaFoto; if (typeof require === "function") { try { return require("./hidcaixafoto.js"); } catch (gj) {} } return null; }
function Kh() { if (a.HidPecaFoto) return a.HidPecaFoto; if (typeof require === "function") { try { return require("./hidpecafoto.js"); } catch (gj) {} } return null; }
function Lh(gj, hj, ij, jj, kj, lj) {
if (!kj || !kj.f.length) return;
var mj = ja(hj, ij, jj), nj = Kh().vincar(kj, lj || 34); mj.m.v = nj.pos; mj.m.f = nj.idx; mj.foto = true; mj.luz = nj.luz; gj.push(mj);
}
function Mh(gj, hj, ij, jj, kj, lj, mj, nj) {
var oj = Jh().tampa({ lado: hj * 1000, aba: jj * 1000, esp: ij * 1000, Rcol: kj * 500 - 4.9, nervuras: lj, nivel: mj, girada: nj, sulco: lj < 8 ? 1.5 : 1 });
Lh(gj, "porta-tampa", "Porta-tampa", Gh, oj.porta); Lh(gj, "tampa", "Tampa reforçada", Hh, oj.tampa); Lh(gj, "sulcos", "Sulcos da tampa", Ih, oj.sulcos);
}
function Nh(gj, hj, ij, jj) {
var kj = gj ? Math.sqrt(gj.dir[0] * gj.dir[0] + gj.dir[2] * gj.dir[2]) : 0;
if (!gj || kj < 0.5) return { papel: hj, dn: ij, ponta: x(jj, 1000), eixo: B([jj[0], 0, jj[2]]) };
return { papel: hj, dn: gj.dn > 0 ? gj.dn : ij, ponta: [gj.x * 1000, gj.y * 1000, gj.z * 1000], eixo: [gj.dir[0] / kj, 0, gj.dir[2] / kj] };
}
function Oh(gj, hj, ij, jj, kj) {
if (!(hj > 0.001)) return gj;
kj = kj || {};
var lj = kj.fica || { tampa: 1, "porta-tampa": 1, sulcos: 1, logo: 1 };
gj.forEach(function (qj) { if (lj[qj.id] || !qj.m || !qj.m.v) return; for (var rj = 1; rj < qj.m.v.length; rj += 3) qj.m.v[rj] -= hj; });
var mj = ja("prolongador", kj.raio ? "Prolongador" : "Prolongador DN 300", kj.cor || Gh), nj = kj.raio || 0.307 / 2, oj = -ij - hj - 0.03, pj = -ij + (kj.raio ? -0.004 : 0.005);
T(mj.m, [[nj * 0.96, oj], [nj * 1.03, oj], [nj * 1.03, oj + 0.05], [nj, oj + 0.06], [nj, pj], [nj * 0.96, pj]], jj.N, { c: [0, 0, 0], fechado: true });
gj.push(mj);
return gj;
}
function Ph(gj, hj, ij, jj, kj, lj) {
if (!hj || Math.abs(hj.dir[0]) < 0.7) return false;
var mj = hj.dir[0] > 0 ? 1 : -1, nj = ((hj.dn > 0 ? hj.dn : jj) + 14) / 2000;
ij = Math.max(ij, lj - Math.abs(hj.x));
Ch(gj, mj > 0 ? hj.x - 0.04 : hj.x - ij, mj > 0 ? hj.x + ij : hj.x + 0.04, hj.y, hj.z, nj, kj);
return true;
}
var Qh = "PVC bege Amanco", Rh = "Tampa bege Amanco";
function Sh(gj, hj, ij, jj, kj, lj) {
var mj = 0.006;
T(gj, [[0, jj], [hj * 0.93, jj], [hj * 0.985, jj + 0.012], [hj, jj + 0.03], [hj, kj - 0.012], [hj * 1.035, kj], [hj * 1.035, ij - 0.022], [hj * 1.06, ij - 0.018], [hj * 1.06, ij],
[hj * 1.035 - mj, ij], [hj * 1.035 - mj, kj], [hj - mj, kj - 0.012], [hj - mj, jj + 0.03], [hj * 0.93 - mj, jj + mj], [0, jj + mj]], lj, { c: [0, 0, 0] });
}
function Th(gj, hj, ij, jj, kj, lj, mj) {
var nj = (lj + 8) / 2000, oj = nj + 0.006, pj = Math.min(0.026, (kj - jj) * 0.7), qj = Math.max(12, mj);
var rj = [hj[0] * jj, ij, hj[2] * jj], sj = [hj[0] * (kj - pj), ij, hj[2] * (kj - pj)];
W(gj, [rj, sj], nj, qj, { rc: 0 });
T(gj, [[nj, 0], [oj, 0.004], [oj, pj - 0.002], [oj - 0.002, pj], [nj - 0.003, pj], [nj - 0.005, pj - 0.004], [nj - 0.006, pj - 0.022], [nj * 0.62, pj - 0.022], [nj * 0.6, pj - 0.018], [nj * 0.3, pj - 0.018], [0, pj - 0.018]], qj, { c: sj, eixo: hj });
}
function Uh(gj, hj, ij, jj, kj) {
var lj = [], mj;
for (mj = 0; mj <= 8; mj++) { var nj = -1 + mj / 4, oj = hj + nj * kj / jj; lj.push([Math.cos(oj) * jj * 1.038, ij + Math.cos(nj * Math.PI / 2) * kj * 1.15, Math.sin(oj) * jj * 1.038]); }
W(gj, lj, 0.004, 6, { rc: 0.01, arco: 2 });
}
function Vh(gj, hj, ij, jj, kj, lj, mj) {
var nj = gj.f.length, oj = gj.v.length / 3;
[-0.0025, 0.0025].forEach(function (pj) {
[[jj, lj], [jj + kj, lj], [jj, mj]].forEach(function (qj) { var rj = ij + pj; gj.v.push(hj[0] ? hj[0] * qj[0] : rj, qj[1], hj[1] ? hj[1] * qj[0] : rj); });
});
[[0, 1, 2], [3, 5, 4], [0, 3, 4], [0, 4, 1], [1, 4, 5], [1, 5, 2], [2, 5, 3], [2, 3, 0]].forEach(function (pj) { gj.f.push(oj + pj[0], oj + pj[1], oj + pj[2]); });
J(gj, nj);
}
function Wh(gj, hj, ij, jj) {
var kj = ja("porta-tampa", "Porta-tampa", Rh), lj = ja("tampa", "Tampa", Rh), mj = hj + 0.042, nj, oj, pj = Math.max(12, jj.N);
var qj = -ij + 0.004;
[[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (Cj) {
var Dj = (mj - hj) / 2 + 0.006;
Q(kj.m, { x0: Cj[0] ? (Cj[0] > 0 ? mj / 2 - Dj : -mj / 2) : -mj / 2, x1: Cj[0] ? (Cj[0] > 0 ? mj / 2 : -mj / 2 + Dj) : mj / 2, y0: qj, y1: qj + 0.008,
z0: Cj[1] ? (Cj[1] > 0 ? mj / 2 - Dj : -mj / 2) : -mj / 2, z1: Cj[1] ? (Cj[1] > 0 ? mj / 2 : -mj / 2 + Dj) : mj / 2, r: 0.002, rad: 0.004 }, jj);
for (nj = 0; nj < 5; nj++) Vh(kj.m, Cj, -hj * 0.4 + hj * 0.2 * nj, hj / 2 + 0.004, (mj - hj) / 2 - 0.004, qj + 0.008, -0.008);
Q(kj.m, { x0: Cj[0] ? Cj[0] * hj / 2 - 0.004 : -hj / 2, x1: Cj[0] ? Cj[0] * hj / 2 + 0.004 : hj / 2, y0: -0.064, y1: qj, z0: Cj[1] ? Cj[1] * hj / 2 - 0.004 : -hj / 2, z1: Cj[1] ? Cj[1] * hj / 2 + 0.004 : hj / 2, r: 0, rad: 0.001 }, jj);
});
Q(kj.m, { x0: -hj / 2 - 0.004, x1: hj / 2 + 0.004, y0: qj + 0.006, y1: -0.006, z0: -hj / 2 - 0.004, z1: hj / 2 + 0.004, r: 0.003, rad: 0.008 }, jj);
var rj = hj * 0.47;
T(lj.m, [[0, -0.008], [rj, -0.008], [rj, -0.001], [rj - 0.003, 0], [0, 0]], Math.max(32, pj), { c: [0, 0, 0] });
[0.14, 0.23, 0.32, 0.41].forEach(function (Cj) { T(lj.m, [[hj * Cj, 0], [hj * Cj + 0.0045, 0], [hj * Cj + 0.0045, 0.0022], [hj * Cj, 0.0022]], Math.max(32, pj), { c: [0, -0.0004, 0], fechado: true }); });
for (nj = 0; nj < 20; nj++) { var sj = nj * b / 20; W(lj.m, [[Math.cos(sj) * hj * 0.14, 0.0004, Math.sin(sj) * hj * 0.14], [Math.cos(sj) * hj * 0.41, 0.0004, Math.sin(sj) * hj * 0.41]], 0.0016, 4, { rc: 0 }); }
var tj = ja("rasgos", "Rasgos de levantar a tampa", g);
for (nj = 0; nj < 4; nj++) {
var uj = Math.PI / 4 + nj * Math.PI / 2, vj = Math.cos(uj), wj = Math.sin(uj), xj = hj * 0.345, yj = hj * 0.052, zj = hj * 0.019, Aj = tj.m.v.length / 3;
var Bj = tj.m.f.length;
[0.0016, 0.0026].forEach(function (Cj) { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (Dj) { var Ej = xj + Dj[1] * zj, Fj = Dj[0] * yj; tj.m.v.push(vj * Ej - wj * Fj, Cj, wj * Ej + vj * Fj); }); });
[[0, 1, 2], [0, 2, 3], [4, 6, 5], [4, 7, 6], [0, 4, 5], [0, 5, 1], [1, 5, 6], [1, 6, 2], [2, 6, 7], [2, 7, 3], [3, 7, 4], [3, 4, 0]].forEach(function (Cj) { tj.m.f.push(Aj + Cj[0], Aj + Cj[1], Aj + Cj[2]); });
J(tj.m, Bj);
}
gj.push(kj, lj, tj);
}
function Xh(gj, hj) {
if (gj.Pl > 0.001) return Oh(Xh(Vg(gj), hj), gj.Pl, gj.Gt, hj, { cor: Qh, fica: { tampa: 1, "porta-tampa": 1 } });
var ij = gj.D / 2, jj = gj.H, kj = gj.Gt, lj = hj.N, mj = gj.gd > 0.5, nj = [];
var oj = ja("corpo", "Corpo", Qh), pj = ja("bocais", "Bocais", Qh);
var qj = Tg(gj), rj = Ug(qj, "saida"), sj = Ug(qj, "entrada");
var tj = -kj, uj = -kj - jj, vj = rj ? rj.y : -gj.Ys, wj = sj ? sj.y : -gj.Ys + gj.dE, xj = rj ? Math.abs(rj.x) : gj.Xs, yj = sj ? Math.abs(sj.x) : gj.Xe;
var zj = rj && rj.dn > 0 ? rj.dn : gj.Dn, Aj = sj && sj.dn > 0 ? sj.dn : gj.De;
var Bj = mj ? tj - jj * 0.53 : wj - (Aj + 8) / 2000 - 0.014;
Sh(oj.m, ij, tj, uj, Bj, Math.max(16, lj));
var Cj = ij * 1.02;
Th(pj.m, [1, 0, 0], vj, Cj, xj, zj, lj); Uh(oj.m, 0, vj, ij, (zj + 40) / 2000);
Th(pj.m, [-1, 0, 0], wj, Cj, yj, Aj, lj); Uh(oj.m, Math.PI, wj, ij, (Aj + 40) / 2000);
var Dj = mj ? 50 : Aj;
Th(pj.m, [0, 0, 1], wj, Cj, yj, Dj, lj); Uh(oj.m, Math.PI / 2, wj, ij, (Dj + 40) / 2000);
Th(pj.m, [0, 0, -1], wj, Cj, yj, Dj, lj); Uh(oj.m, -Math.PI / 2, wj, ij, (Dj + 40) / 2000);
nj.push(oj, pj);
var Ej, Fj;
if (mj) {
var Gj = ja("sifao", "Sifão da saída (interno)", Qh), Hj = 0.047, Ij = ij - 0.055, Jj = vj + (zj / 2000) - 0.344;
W(Gj.m, [[ij * 1.02, vj, 0], [Ij, vj, 0], [Ij, Math.max(Jj, uj + 0.05), 0]], Hj, Math.max(10, lj), { rc: 0.06 });
nj.push(Gj);
if (gj.cc > 0.5) {
var Kj = ja("cesto", "Cesto de limpeza (interno)", Qh), Lj = ij - 0.022, Mj = Lj * 0.86, Nj = tj - 0.02, Oj = tj - 0.35, Pj = 22;
var Qj = function (Wj, Xj) { var Yj = Lj + (Mj - Lj) * Xj; return [Math.cos(Wj) * Yj, Nj + (Oj - Nj) * Xj, Math.sin(Wj) * Yj]; };
var Rj = Math.PI * 0.3, Sj = b - Math.PI * 0.3;
for (Ej = 0; Ej <= Pj; Ej++) { var Tj = Rj + (Sj - Rj) * Ej / Pj; W(Kj.m, [Qj(Tj, 0), Qj(Tj, 1)], 0.006, 5, { rc: 0 }); }
[0, 0.34, 0.67, 1].forEach(function (Wj) { var Xj = []; for (Fj = 0; Fj <= Pj; Fj++) Xj.push(Qj(Rj + (Sj - Rj) * Fj / Pj, Wj)); W(Kj.m, Xj, Wj === 0 || Wj === 1 ? 0.007 : 0.0045, 5, { rc: 0 }); });
for (Ej = -2; Ej <= 2; Ej++) W(Kj.m, [[Ej * Mj * 0.3, Oj, -Mj * 0.75], [Ej * Mj * 0.3, Oj, Mj * 0.75]], 0.005, 5, { rc: 0 });
W(Kj.m, [[-0.02, Nj, -Lj * 0.92], [-0.02, Nj + 0.012, -Lj * 0.4], [-0.02, Nj + 0.014, Lj * 0.4], [-0.02, Nj, Lj * 0.92]], 0.005, 6, { rc: 0.03, arco: 4 });
nj.push(Kj);
}
} else {
var Uj = ja("calha", "Calha do fundo", Qh), Vj = vj - (zj + 8) / 2000;
[-1, 1].forEach(function (Wj) {
Q(Uj.m, { x0: -ij * 0.7, x1: ij * 0.7, y0: uj + 0.006, y1: Vj + 0.045, z0: Wj > 0 ? (zj + 8) / 2000 : -ij * 0.82, z1: Wj > 0 ? ij * 0.82 : -(zj + 8) / 2000, r: 0.02, rad: 0.03 }, hj);
});
Q(Uj.m, { x0: -ij * 0.96, x1: ij * 0.96, y0: uj + 0.006, y1: Math.max(uj + 0.012, Vj), z0: -(zj + 8) / 2000, z1: (zj + 8) / 2000, r: 0.002, rad: 0.004 }, hj);
nj.push(Uj);
}
if (gj.ct > 0.5) Wh(nj, gj.Ft, kj, hj);
return nj;
}
function Yh(gj, hj) {
if (gj.am > 0.5) return Xh(gj, hj);
if (gj.tg > 0.5) return Oh(Zh(Vg(gj), hj), gj.Pl || 0, gj.Gt, hj);
return Zh(gj, hj);
}
function Zh(gj, hj) {
if (gj.tg > 0.5) {
var ij = gj.D / 2, jj = -gj.Gt, kj = Tg(gj), lj = Ug(kj, "saida"), mj = Ug(kj, "entrada"), nj = lj ? lj.y : jj - (gj.yb > 0 ? gj.yb : 0.05), oj = Math.max(0.03, (gj.Cx - gj.D) / 2), pj = r.indexOf(hj), qj = [];
var rj = Jh().gordura({ D: gj.D * 1000, topo: jj * 1000, base: (jj - gj.H) * 1000, nivel: pj, bocas: [
Nh(lj, "saida", gj.Dn, [ij + oj, nj, 0]), Nh(mj, "entrada", 75, [-ij - oj, nj, 0]),
Nh(null, "lateral", 50, [0, jj - 0.035, ij + oj]), Nh(null, "lateral", 50, [0, jj - 0.035, -ij - oj])] });
Lh(qj, "corpo", "Corpo", Gh, rj.corpo); Lh(qj, "bocais", "Bocais", Gh, rj.bocais); Lh(qj, "aneis", "Anéis de borracha", Ih, rj.aneis); Lh(qj, "furos", "Fundo das bocas", Ih, rj.furos);
Lh(qj, "sifao", "Sifão da saída (interno)", Gh, rj.sifao); Lh(qj, "cesto", "Cesto de limpeza (interno)", j, rj.cesto);
Mh(qj, gj.Ft, gj.Gt, gj.Fpt > 0 ? gj.Fpt : gj.Ft * 1.11, gj.D, 6, pj);
return qj;
}
var sj = gj.D / 2, tj = gj.H, uj = gj.Gt, vj = hj.N, wj = [], xj = ja("corpo", "Corpo", i), yj = ja("tampa", "Tampa", k), zj = ja("bocais", "Bocais", i);
var Aj = -uj, Bj = -uj - tj, Cj = (gj.Dn + 14) / 2000, kj = Tg(gj), lj = Ug(kj, "saida"), mj = Ug(kj, "entrada");
Fh(xj, sj, Aj, Bj, vj, 4);
Eh(yj, gj.Ft, uj, hj, true);
var Dj = Math.max(0.03, (gj.Cx - gj.D) / 2), Ej = Aj - tj * 0.12, Fj = Aj - tj * 0.42;
if (!Ph(zj.m, lj, Dj, gj.Dn, vj, gj.Cx / 2)) Ch(zj.m, sj * 0.96, sj + Dj, Fj, 0, Cj, vj);
if (!Ph(zj.m, mj, Dj, 75, vj, gj.Cx / 2)) Ch(zj.m, -sj - Dj, -sj * 0.96, Ej, -sj * 0.2, (75 + 14) / 2000, vj);
if (gj.n3 > 0.5) { if (mj) Ch(zj.m, -sj - Dj, -sj * 0.96, mj.y, mj.z + sj * 0.55, (50 + 14) / 2000, vj); else Ch(zj.m, -sj - Dj, -sj * 0.96, Ej, sj * 0.28, (50 + 14) / 2000, vj); }
wj.push(xj, yj, zj);
return wj;
}
function _h(gj, hj) {
if (gj.am > 0.5) return Xh(gj, hj);
if (gj.tg > 0.5 && gj.Pl > 0.001) return Oh(_h(Vg(gj), hj), gj.Pl, gj.Gt, hj);
if (gj.tg > 0.5) {
var ij = gj.D / 2, jj = -gj.Gt, kj = Tg(gj), lj = Ug(kj, "saida"), mj = Ug(kj, "entrada"), nj = lj ? lj.y : jj - (gj.yb > 0 ? gj.yb : gj.H * 0.5), oj = Math.max(0.03, (gj.Cx - gj.D) / 2), pj = Math.max(0.03, (gj.Cz - gj.D) / 2), qj = r.indexOf(hj), rj = [];
var sj = gj.Fpt > 0 ? gj.Fpt : gj.Ft * 1.11;
var tj = Jh().inspecao({ D: gj.D * 1000, topo: jj * 1000, base: (jj - gj.H) * 1000, abaMeia: sj * 500, nivel: qj, bocas: [
Nh(lj, "saida", gj.Dn, [ij + oj, nj, 0]), Nh(mj, "entrada", gj.Dn, [-ij - oj, nj, 0]), Nh(null, "lateral", gj.Dn, [0, nj, ij + pj]), Nh(null, "lateral", gj.Dn, [0, nj, -ij - pj])] });
Lh(rj, "corpo", "Corpo", Gh, tj.corpo); Lh(rj, "bocais", "Bocais", Gh, tj.bocais); Lh(rj, "aneis", "Anéis de borracha", Ih, tj.aneis); Lh(rj, "furos", "Fundo das bocas", Ih, tj.furos);
if (gj.Pr > 0) { var uj = ja("prolongador", "Prolongador DN 300", Gh), vj = jj - gj.H; T(uj.m, [[0.1535 * 0.98, vj - gj.Pr], [0.1535, vj - gj.Pr + 0.008], [0.1535, vj + 0.01], [ij * 0.88, vj + 0.01]], hj.N, { c: [0, 0, 0] }); rj.push(uj); }
Mh(rj, gj.Ft, gj.Gt, sj, gj.D, 8, qj, true);
return rj;
}
var wj = gj.D / 2, xj = gj.H, yj = gj.Gt, zj = hj.N, Aj = [], Bj = ja("corpo", "Tambor", i), Cj = ja("tampa", "Tampa", k), Dj = ja("bocais", "Bocais", i);
var Ej = -yj, Fj = -yj - xj, Gj = (gj.Dn + 14) / 2000, Hj = Tg(gj), Ij = Ug(Hj, "saida"), Jj = Ug(Hj, "entrada");
Fh(Bj, wj, Ej, Fj, zj, 1);
if (gj.Pr > 0) {
var Kj = 0.307 / 2, Lj = [[Kj * 0.98, Fj - gj.Pr], [Kj, Fj - gj.Pr + 0.008], [Kj, Fj + 0.01], [wj * 0.97, Fj + 0.01]];
T(Bj.m, Lj, zj, { c: [0, 0, 0] });
}
Eh(Cj, gj.Ft, yj, hj, true);
var Mj = Ej - xj * 0.5, oj = Math.max(0.02, (gj.Cx - gj.D) / 2), pj = Math.max(0.02, (gj.Cz - gj.D) / 2);
if (!Ph(Dj.m, Ij, oj, gj.Dn, zj, gj.Cx / 2)) Ch(Dj.m, wj * 0.96, wj + oj, Mj, 0, Gj, zj);
if (!Ph(Dj.m, Jj, oj, gj.Dn, zj, gj.Cx / 2)) Ch(Dj.m, -wj - oj, -wj * 0.96, Mj, 0, Gj, zj);
if (Ij) Mj = Ij.y;
Dh(Dj.m, 0, Mj, wj * 0.96, wj + pj, Gj, zj);
Dh(Dj.m, 0, Mj, -wj - pj, -wj * 0.96, Gj, zj);
Aj.push(Bj, Cj, Dj);
return Aj;
}
var $h = { 20: ["20x1/2", 28], 25: ["25x3/4", 34], 32: ["32x1", 43], 40: ["40x1 1/4", 52], 50: ["50x1 1/2", 63], 60: ["60x2", 76], 75: ["75x2 1/2", 95], 85: ["85x3", 107], 110: ["110x4", 137] };
function ai(gj) {
var hj = a.HidGeoRealAgua, ij, jj = null, kj = +gj || 25;
if (!hj && typeof require === "function") { try { hj = require("./biminstgeoreal-agua.js"); } catch (nj) { hj = null; } }
ij = hj && hj.COTAS && hj.COTAS.adaptador_caixa ? hj.COTAS.adaptador_caixa.dns : null;
Object.keys($h).forEach(function (nj) { if (jj == null && +nj >= kj - 0.5) jj = +nj; });
if (jj == null) jj = 110;
var lj = ij && ij[$h[jj][0]], mj = jj === kj ? 1 : kj / jj;
return { A: (lj ? lj.A : jj * 0.9 + 40) * mj, B: (lj ? lj.B : jj * 1.5 + 32) * mj, od: $h[jj][1] * mj, de: kj, ficha: !!lj && mj === 1 };
}
function bi(gj) { return Math.max(0.03, Math.ceil((ai(gj).B / 2 + 6) / 5) * 5 / 1000); }
function ci(gj, hj) { return Math.max(gj * 0.86, gj - Math.max(0.05, bi(hj))); }
function di(gj, hj) { return Math.max(gj * 0.93 * 0.86, Math.min(gj * 0.857, gj - bi(hj))); }
function ei(gj, hj, ij, jj, kj, lj, mj, nj) {
var oj = S(ij), pj = oj[0], qj = oj[1], rj = [jj, kj].map(function (sj) {
var tj = [], uj, vj = mj * 4;
for (uj = 0; uj < vj; uj++) { var wj = b * (uj + 0.5) / vj, xj = (uj % 4) < 2 ? lj : lj * nj; tj.push([hj[0] + ij[0] * sj + (pj[0] * Math.cos(wj) + qj[0] * Math.sin(wj)) * xj, hj[1] + ij[1] * sj + (pj[1] * Math.cos(wj) + qj[1] * Math.sin(wj)) * xj, hj[2] + ij[2] * sj + (pj[2] * Math.cos(wj) + qj[2] * Math.sin(wj)) * xj]); }
return tj;
});
L(gj, rj);
}
function fi(gj, hj, ij, jj) {
var kj = ai(ij.dn), lj = 0.001, mj = kj.A * lj, nj = kj.B * lj / 2, oj = kj.od * lj / 2, pj = kj.de * lj / 2, qj = B(ij.eixo), rj = jj.N > 20, sj = jj.N > 14;
var tj = rj ? 20 : (sj ? 14 : 10), uj = ij.c, vj = ij.esp > 0 ? ij.esp : 0.005, wj = ij.piso > 0 ? ij.piso : 1;
nj = Math.max(oj * 1.08, Math.min(nj, wj));
function xj(Tj) { return [uj[0] + qj[0] * Tj, uj[1] + qj[1] * Tj, uj[2] + qj[2] * Tj]; }
var yj = Math.max(0.0022, mj * 0.045), zj = Math.max(0.003, 0.05 * nj * 2), Aj = mj * 0.36 + yj, Bj = yj + zj, Cj = Bj + (Aj - Bj) * 0.55, Dj = oj + (nj - oj) * 0.45;
T(hj.m, [[nj * 0.93, 0], [nj * 0.93, yj]], tj, { c: xj(0), eixo: qj });
T(gj.m, [[nj * 0.97, 0], [nj, zj * 0.2], [nj, zj * 0.75, 1], [nj * 0.965, zj, 1], [Dj, zj + 0.0006, 1], [oj * 1.03, Cj - yj], [oj, Aj - yj - 0.0052, 1], [oj * 1.035, Aj - yj - 0.0044], [oj * 1.035, Aj - yj - 0.0006], [oj * 1.01, Aj - yj, 1], [pj * 1.02, Aj - yj]], tj, { c: xj(yj), eixo: qj });
if (ij.ate > Aj) T(gj.m, [[pj, 0], [pj, ij.ate - Aj + 0.004]], tj, { c: xj(Aj - 0.004), eixo: qj });
if (!sj) return kj;
var Ej = [-qj[0], -qj[1], -qj[2]], Fj = xj(-vj), Gj = mj - Aj, Hj = oj * 0.95, Ij = Gj * 0.17, Jj = Gj * 0.36, Kj = Gj * 0.4, Lj = Gj * 0.8;
T(gj.m, [[nj * 0.96, 0], [nj * 0.98, Ij * 0.2], [nj * 0.98, Ij * 0.8, 1], [nj * 0.93, Ij, 1], [oj * 1.32, Ij + 0.0006, 1], [oj * 1.2, Jj, 1], [Hj * 0.98, Jj]], tj, { c: Fj, eixo: Ej });
var Mj = [uj[0] - qj[0] * vj, uj[1] - qj[1] * vj, uj[2] - qj[2] * vj];
T(gj.m, [[oj * 1.16, Kj], [oj * 1.2, Kj + 0.001], [oj * 1.2, Lj - 0.001], [oj * 1.12, Lj, 1], [Hj * 0.98, Lj]], tj, { c: Mj, eixo: Ej });
if (rj) ei(gj.m, Mj, Ej, Kj + 0.0015, Lj - 0.0015, oj * 1.33, 8, 0.88);
var Nj = [[Hj, Jj * 0.9]], Oj = rj ? 4 : 0, Pj, Qj = Lj + 0.0006;
for (Pj = 0; Pj < Oj; Pj++) { var Rj = Qj + (Gj - Qj - 0.0015) * Pj / Oj, Sj = (Gj - Qj - 0.0015) / Oj; Nj.push([Hj * 0.955, Rj], [Hj, Rj + Sj * 0.5]); }
Nj.push([Hj * 0.97, Gj - 0.001], [Hj * 0.93, Gj, 1], [Hj * 0.74, Gj, 1], [Hj * 0.74, Gj - Math.min(0.012, Gj * 0.35), 1], [0, Gj - Math.min(0.012, Gj * 0.35)]);
T(gj.m, Nj, tj, { c: Mj, eixo: Ej });
return kj;
}
function gi(gj, hj, ij, jj, kj) {
var lj = B(jj.eixo), mj = kj.N > 20 ? 18 : 9, nj = Math.max(0.0105, jj.dn / 2000 * 0.9), oj = jj.c, pj = t(jj.alc * 0.24, 0.035, 0.062);
function qj(Ej, Fj) { return [oj[0] + lj[0] * Ej, oj[1] + Fj, oj[2] + lj[2] * Ej]; }
var rj = nj * 4.6, sj = rj - nj * 0.4;
T(gj.m, [[nj * 0.86, -0.012], [nj * 0.86, nj * 0.5, 1], [nj * 1.45, nj * 0.5, 1], [nj * 1.45, nj * 1.15, 1], [nj * 1.05, nj * 1.2], [nj * 1.22, rj - nj * 1.4]], mj, { c: oj, eixo: lj });
W(gj.m, [qj(rj - nj * 1.45, 0), qj(sj, 0), qj(sj, -nj * 2.1)], nj * 1.22, mj, { rc: nj * 1.15, arco: kj.N > 20 ? 6 : 3 });
T(gj.m, [[nj * 1.38, 0], [nj * 1.38, nj * 0.45], [nj * 1.2, nj * 0.5]], mj, { c: qj(sj, -nj * 2.5), eixo: [0, 1, 0] });
var tj = qj(sj + nj * 1.9, nj * 0.35), uj = jj.alc - pj * 0.2, vj = -(uj - sj) * 0.42, wj = [-lj[2], 0, lj[0]];
[-1, 1].forEach(function (Ej) {
var Fj = nj * 0.5 * Ej, Gj = qj(sj + nj * 0.6, nj * 0.55), Hj = tj;
W(gj.m, [[Gj[0] + wj[0] * Fj, Gj[1], Gj[2] + wj[2] * Fj], [Hj[0] + wj[0] * Fj, Hj[1], Hj[2] + wj[2] * Fj]], nj * 0.2, 6, { rc: 0 });
});
T(gj.m, [[nj * 0.24, 0], [nj * 0.24, nj * 1.7]], 8, { c: [tj[0] - wj[0] * nj * 0.85, tj[1], tj[2] - wj[2] * nj * 0.85], eixo: wj });
var xj = qj(uj, vj), yj = B(v(xj, tj)), zj = [xj[0] - yj[0] * pj * 0.98, xj[1] - yj[1] * pj * 0.98, xj[2] - yj[2] * pj * 0.98];
W(hj.m, [tj, zj], 0.0032, 8, { rc: 0 });
T(hj.m, [[nj * 0.42, -nj * 0.5], [nj * 0.42, nj * 0.7], [0.0034, nj * 0.9]], 10, { c: tj, eixo: yj });
var Aj = [], Bj, Cj = kj.N > 20 ? 12 : 7;
Aj.push([pj * 0.14, -pj * 1.14], [pj * 0.16, -pj * 0.95]);
for (Bj = 1; Bj < Cj; Bj++) { var Dj = Math.PI * Bj / Cj; Aj.push([pj * Math.pow(Math.sin(Dj), 0.86), -pj * Math.cos(Dj) * 0.98]); if (Bj === Math.floor(Cj / 2)) Aj.push([pj * 1.03, -pj * 0.03], [pj * 1.03, pj * 0.03]); }
Aj.push([0, pj * 0.98]);
Aj.sort(function (Ej, Fj) { return Ej[1] - Fj[1]; });
T(ij.m, Aj, kj.N > 20 ? 24 : 12, { c: xj, eixo: yj });
return { rB: pj, fundo: xj[1] - pj };
}
function hi(gj, hj, ij, jj, kj, lj, mj) {
var nj = C(), oj = [], pj = 10, qj, rj, sj = jj(kj), tj = kj - mj / 2, uj = kj + mj / 2, vj = jj(tj), wj = jj(uj);
[0.0004, 0.0008].forEach(function (Aj) {
for (qj = 0; qj <= pj; qj++) for (rj = 0; rj < 2; rj++) { var Bj = (qj / pj - 0.5) * lj / sj, Cj = (rj ? wj : vj) + Aj; nj.v.push(Math.sin(Bj) * Cj, rj ? uj : tj, Math.cos(Bj) * Cj); if (Aj > 0.0005) oj.push(qj / pj, rj); else oj.push(0.002, 0.002); }
});
function xj(Aj, Bj, Cj, Dj) { nj.f.push(Aj, Bj, Cj, Aj, Cj, Dj); }
var yj = 2 * (pj + 1);
for (qj = 0; qj < pj; qj++) { var zj = 2 * qj; xj(yj + zj, yj + zj + 2, yj + zj + 3, yj + zj + 1); xj(zj, zj + 1, zj + 3, zj + 2); xj(zj, zj + 2, yj + zj + 2, yj + zj); xj(zj + 1, yj + zj + 1, yj + zj + 3, zj + 3); }
xj(0, yj, yj + 1, 1); xj(2 * pj, 2 * pj + 1, yj + 2 * pj + 1, yj + 2 * pj);
nj.uv = oj;
return { id: gj, nome: "Gravação " + hj, material: "gravação " + hj, acessorio: true, marca: { texto: hj, cor: ij, aspecto: lj / mj }, m: nj };
}
function ii(gj, hj, ij, jj, kj, lj, mj) {
var nj = jj.N > 20, oj = jj.N > 14, pj = ij.Dt > 0 ? ij.Dt / 2 : kj * 0.33, qj = pj > kj * 0.45, rj = kj * 0.42, sj = qj ? [0, 0, 0] : [rj, 0, -rj], tj, uj;
function vj(Kj) { return lj * (0.985 - 0.133 * Kj * Kj / (0.88 * 0.88 * kj * kj)); }
function wj(Kj) { return nj ? [[0.985, Kj, 1], [0.998, Kj + 0.003], [1, Kj + 0.008], [1, Kj + 0.05], [0.996, Kj + 0.058], [0.985, Kj + 0.066]] : [[0.985, Kj], [1, Kj + 0.006], [1, Kj + 0.05], [0.985, Kj + 0.066]]; }
var xj = (nj ? [[0.9, 0], [0.945, 0.008], [0.97, 0.026], [0.982, 0.05], [0.985, 0.075]] : [[0.93, 0], [0.985, 0.06]]).concat(wj(0.195), wj(0.665),
nj ? [[0.984, 0.775], [0.975, 0.802], [0.955, 0.822], [0.925, 0.839], [0.88, 0.852]] : [[0.975, 0.802], [0.88, 0.852]]).map(function (Kj) { return [Kj[0] * kj, Kj[1] * lj, Kj[2]]; });
var yj = xj.slice(), zj = nj ? 5 : 2, Aj = qj ? pj * 0.97 : 0;
for (tj = 1; tj <= zj; tj++) { var Bj = 0.88 * kj + (Aj - 0.88 * kj) * tj / zj; yj.push([Bj, vj(Bj)]); }
if (qj) yj[yj.length - 1][2] = 1, yj.push([Aj, lj * 0.972]);
T(hj.m, yj, mj + (nj ? 12 : 0), { c: [0, 0, 0] });
if (!qj) T(hj.m, [[pj * 0.97, lj * 0.87], [pj * 0.97, lj * 0.972]], mj, { c: sj });
var Cj = ja("alcas", "Alças de içamento", o), Dj = qj ? pj + kj * 0.03 : kj * 0.5;
for (uj = 0; uj < 4; uj++) {
var Ej = Math.cos(b * uj / 4), Fj = Math.sin(b * uj / 4);
var Gj = function (Kj, Lj, Mj, Nj) { return [[Lj, -Nj], [Mj, -Nj], [Mj, Nj], [Lj, Nj]].map(function (Oj) { return [Oj[0] * Ej - Oj[1] * Fj, Kj * lj, Oj[0] * Fj + Oj[1] * Ej]; }); };
L(Cj.m, [Gj(0.82, Dj, kj * 0.935, kj * 0.12), M(Gj(0.928, Dj, kj * 0.928, kj * 0.115), true), Gj(0.945, Dj, kj * 0.922, kj * 0.092)]);
L(Cj.m, [Gj(0.9, kj * 0.7, kj * 0.926, kj * 0.114), M(Gj(0.945, kj * 0.7, kj * 0.925, kj * 0.112), true), Gj(0.962, kj * 0.755, kj * 0.92, kj * 0.085), M(Gj(0.978, kj * 0.8, kj * 0.915, kj * 0.042), true), Gj(1, kj * 0.815, kj * 0.905, kj * 0.028)]);
}
if (!qj && oj) [0, 1].forEach(function (Kj) {
var Lj = []; for (tj = 0; tj <= 8; tj++) { var Mj = kj * 0.68 * (tj / 4 - 1), Nj = kj * 0.56, Oj = vj(Math.sqrt(Mj * Mj + Nj * Nj)) + 0.004; Lj.push(Kj ? [-Nj, Oj, Mj] : [Mj, Oj, Nj]); }
W(Cj.m, Lj, kj * 0.015, 6, { rc: 0 });
});
var Hj = ja("tampa", "Tampa de inspeção", "Plástico preto"), Ij = lj * 0.955, Jj = lj * 0.985;
T(Hj.m, [[pj * 0.985, Ij], [pj, Ij + 0.002], [pj, Jj - 0.004], [pj * 0.985, Jj, 1], [pj * 0.86, Jj + (lj - Jj) * 0.25], [pj * 0.8, Jj - 0.002], [0, Jj + (lj - Jj) * 0.3]], mj, { c: sj });
if (oj) [-1, 1].forEach(function (Kj) { Q(Hj.m, { x0: sj[0] + Kj * pj * 0.45 - pj * 0.08, x1: sj[0] + Kj * pj * 0.45 + pj * 0.08, y0: Jj - 0.004, y1: lj, z0: sj[2] - pj * 0.42, z1: sj[2] + pj * 0.42, r: 0.003, rad: 0.004 }, { k: 2, kv: 1 }); });
gj.push(Cj, Hj);
return yj.slice(0, xj.length);
}
var ji = [[[0, 5], [0, 165], [107, 165], [107, 123], [58, 123], [58, 104], [101, 104], [101, 63], [57, 63], [57, 5]],
[[201, 55], [211, 57], [219, 63], [224, 69], [227, 84], [223, 100], [219, 106], [211, 112], [201, 114], [190, 112], [182, 106], [178, 100], [175, 84], [178, 69], [182, 63], [190, 57]],
[[286, 84], [283, 62], [274, 42], [261, 25], [243, 11], [223, 3], [201, 0], [179, 3], [158, 11], [133, 33], [122, 52], [116, 73], [116, 96], [122, 117], [133, 136], [149, 152], [158, 158], [179, 166], [201, 169], [223, 166], [243, 158], [261, 144], [274, 127], [283, 107]],
[[302, 5], [302, 165], [372, 165], [395, 163], [416, 154], [432, 137], [438, 115], [434, 94], [423, 78], [407, 69], [447, 5], [383, 5], [356, 56], [356, 5]], [[356, 92], [372, 93], [382, 101], [383, 107], [382, 115], [372, 123], [356, 124]],
[[479, 5], [536, 5], [536, 114], [569, 114], [569, 165], [447, 165], [447, 114], [479, 114]], [[556, 5], [599, 165], [642, 165], [607, 35], [674, 35], [666, 5]],
[[683, 5], [726, 165], [842, 165], [834, 136], [761, 136], [752, 101], [818, 101], [811, 70], [744, 70], [734, 34], [807, 34], [799, 5]], [[868, 5], [850, 165], [889, 165], [903, 45], [959, 165], [1000, 165], [918, 5]]];
function ki(gj, hj, ij, jj, kj, lj, mj) {
var nj = ja("logo", "Marca Fortlev", f), oj = nj.m,
pj = {}, qj = jj / 1000, rj = kj.N <= 14, sj = kj.N > 20 ? 40 : 100, tj, uj, vj, wj, xj = [], yj = {};
var zj = rj ? ji.map(function (Dj) { return Dj.length > 14 ? Dj.filter(function (Ej, Fj) { return !(Fj % 3); }) : Dj; }) : ji;
zj.forEach(function (Dj) { Dj.forEach(function (Ej) { pj[Ej[0]] = 1; }); }); for (tj = 0; tj <= 1000; tj += sj) pj[tj] = 1;
pj = Object.keys(pj).map(Number).sort(function (Dj, Ej) { return Dj - Ej; });
function Aj(Dj, Ej, Fj) { if (mj) return mj((Dj - 500) * qj, (Ej - 84.5) * qj, Fj); var Gj = ij + (Ej - 84.5) * qj, Hj = hj(Gj) + (Fj ? -0.001 : 0.0016), Ij = (Dj - 500) * qj / Hj + (lj || 0); return [Math.sin(Ij) * Hj, Gj, Math.cos(Ij) * Hj]; }
for (tj = 1; tj < pj.length; tj++) {
vj = pj[tj - 1]; wj = pj[tj]; var Bj = [];
zj.forEach(function (Dj) { for (uj = 0; uj < Dj.length; uj++) { var Ej = Dj[uj], Fj = Dj[(uj + 1) % Dj.length]; if (Math.min(Ej[0], Fj[0]) <= vj && Math.max(Ej[0], Fj[0]) >= wj) { var Gj = (Fj[1] - Ej[1]) / (Fj[0] - Ej[0]); Bj.push([Ej[1] + (vj - Ej[0]) * Gj, Ej[1] + (wj - Ej[0]) * Gj]); } } });
Bj.sort(function (Dj, Ej) { return Dj[0] + Dj[1] - Ej[0] - Ej[1]; });
for (uj = 0; uj + 1 < Bj.length; uj += 2) { var Cj = [vj, Bj[uj], wj, Bj[uj + 1]]; xj.push(Cj); [[vj, 0], [wj, 1]].forEach(function (Dj) { var Ej = Dj[0] + "|" + Cj[1][Dj[1]].toFixed(3) + "|" + Cj[3][Dj[1]].toFixed(3); yj[Ej] = (yj[Ej] || 0) + 1; }); }
}
xj.forEach(function (Dj) {
var Ej = oj.v.length / 3; [0, 1].forEach(function (Ij) { [Aj(Dj[0], Dj[1][0], Ij), Aj(Dj[2], Dj[1][1], Ij), Aj(Dj[2], Dj[3][1], Ij), Aj(Dj[0], Dj[3][0], Ij)].forEach(function (Jj) { oj.v.push(Jj[0], Jj[1], Jj[2]); }); });
oj.f.push(Ej, Ej + 1, Ej + 2, Ej, Ej + 2, Ej + 3, Ej + 4, Ej + 6, Ej + 5, Ej + 4, Ej + 7, Ej + 6);
for (var Fj = 0; Fj < 4; Fj++) { var Gj = (Fj + 1) % 4, Hj = Fj === 1 ? 1 : 0; if ((Fj === 1 || Fj === 3) && yj[Dj[Hj * 2] + "|" + Dj[1][Hj].toFixed(3) + "|" + Dj[3][Hj].toFixed(3)] > 1) continue; oj.f.push(Ej + Fj, Ej + 4 + Fj, Ej + 4 + Gj, Ej + Fj, Ej + 4 + Gj, Ej + Gj); }
});
gj.push(nj); return nj;
}
function li(gj, hj) {
var ij = gj.m, jj = [], kj = [], lj = {}, mj = [], nj, oj;
for (nj = 0; nj < ij.v.length; nj += 3) { oj = Math.round(ij.v[nj] * 1e5) + "," + Math.round(ij.v[nj + 1] * 1e5) + "," + Math.round(ij.v[nj + 2] * 1e5); if (lj[oj] == null) { lj[oj] = jj.length; jj.push([ij.v[nj] * 1000, ij.v[nj + 1] * 1000, ij.v[nj + 2] * 1000]); } mj.push(lj[oj]); }
for (nj = 0; nj < ij.f.length; nj += 3) { var pj = mj[ij.f[nj]], qj = mj[ij.f[nj + 1]], rj = mj[ij.f[nj + 2]]; if (pj !== qj && qj !== rj && pj !== rj) kj.push([pj, qj, rj]); }
oj = Kh().vincar({ v: jj, f: kj }, hj); gj.m = { v: oj.pos, f: oj.idx }; gj.foto = true;
}
var mi = {
parede: 0.92, y1: 0.25, y2: 0.785, r1a: 0.11, r1b: 0.29, r2a: 0.65, r2b: 0.85, h: 0.018, desce: 0.0395,
aba: 0.052, abaTopo: 0.062, anel: 0.076,
larg: 0.0365, miolo: 0.182, degrau: 0.175, nerv: 0.886, nervH: 0.3, pe: 0.947, calha: 0.3, saida: 7
};
function ni(gj, hj, ij, jj) {
var kj = hj.Rc, lj = hj.A, mj = hj.ya, nj = lj - mj, oj = mi, pj = ij ? 8 : 4, qj = pj * 10, rj = Math.PI / 10, sj = ij ? 4 : jj ? 2 : 1, tj = ij ? 4 : jj ? 2 : 1, uj, vj, wj, xj;
function yj(fk, gk, hk) { gj.v.push(fk, gk, hk); return gj.v.length / 3 - 1; }
function zj(fk, gk, hk) { gj.f.push(fk, gk, hk); }
function Aj(fk, gk) { for (var hk = 0; hk + 1 < fk.length; hk++) { zj(fk[hk], fk[hk + 1], gk[hk + 1]); zj(fk[hk], gk[hk + 1], gk[hk]); } }
var Bj = oj.larg * kj, Cj = Math.cos(rj), Dj = Math.sin(rj), Ej = oj.nervH * nj, Fj = oj.nerv * kj, Gj = oj.pe * kj, Hj = oj.miolo * kj, Ij = Hj * Dj / Cj - Bj / Cj;
var Jj = hj.perfil.concat([[Gj, mj]]).map(function (fk) { var gk = []; for (vj = 0; vj < qj; vj++) { var hk = Math.PI / 2 + b * vj / qj; gk.push(yj(fk[0] * Math.cos(hk), fk[1], fk[0] * Math.sin(hk))); } return gk; }), Kj = yj(0, hj.perfil[0][1], 0), Lj = Jj[Jj.length - 1];
for (vj = 0; vj < qj; vj++) { wj = (vj + 1) % qj; zj(Kj, Jj[0][vj], Jj[0][wj]); for (uj = 1; uj < Jj.length; uj++) { zj(Jj[uj - 1][vj], Jj[uj][wj], Jj[uj - 1][wj]); zj(Jj[uj - 1][vj], Jj[uj][vj], Jj[uj][wj]); } }
function Mj(fk) { return mj + Ej * (Gj - fk) / (Gj - Fj); }
function Nj(fk, gk) { var hk = lj - oj.degrau * nj; return hk - (hk - mj) * (fk - Hj) / (Gj - Hj) + oj.calha * (nj / (0.2136 * kj)) * gk * gk / kj; }
function Oj(fk) { return [Cj * fk + Dj * Bj, Dj * fk - Cj * Bj]; }
function Pj(fk, gk, hk) { for (var ik = 0; ik < 40; ik++) { var jk = (gk + hk) / 2; if (fk(jk) > 0) gk = jk; else hk = jk; } return (gk + hk) / 2; }
var Qj = (Hj - Dj * Bj) / Cj, Rj = Math.sqrt(Fj * Fj - Bj * Bj), Sj = Pj(function (fk) { var gk = Oj(fk); return Mj(Math.sqrt(fk * fk + Bj * Bj)) - Nj(gk[0], gk[1]); }, Rj, Math.sqrt(Gj * Gj - Bj * Bj)), Tj = Oj(Sj), Uj = Math.atan2(Tj[1], Tj[0]), Vj = [];
for (vj = 0; vj <= sj; vj++) (function (fk) { var gk = vj === 0 ? Gj : vj === sj ? Math.sqrt(Sj * Sj + Bj * Bj) : Pj(function (hk) { return Mj(hk) - Nj(hk * Math.cos(fk), hk * Math.sin(fk)); }, Fj, Gj); Vj.push([gk * Math.cos(fk), gk * Math.sin(fk), vj === 0 ? mj : Mj(gk)]); })(Uj * vj / sj);
var Wj = sj > 1 ? Math.min(0.016 * kj, Ij * 0.8) : 0, Xj = Math.tan(oj.saida * Math.PI / 180), Yj = ij ? 0.0032 * kj : 0, Zj = [], _j = [];
for (vj = -sj; vj <= sj; vj++) Zj.push({ v: (vj < 0 ? -1 : 1) * Vj[Math.abs(vj)][1] / Tj[1], x: Vj[Math.abs(vj)][0], y: Vj[Math.abs(vj)][2] });
var $j = Zj.length, ak = Qj + Wj / Cj;
function bk(fk) {
var gk = Math.PI / 2 + rj * (2 * fk + 1), hk = Math.cos(gk), ik = Math.sin(gk), jk = { mi: [], ld: [[], []], fim: [] }, kk = [], lk = [], mk = [], nk, ok;
function pk(Ck, Dk, Ek) { return yj(hk * Ck - ik * Dk, Ek, ik * Ck + hk * Dk); }
Zj.forEach(function (Ck, Dk) {
var Ek = Ck.v * Ij, Fk = Math.max(0, Math.abs(Ek) - (Ij - Wj)), Gk = Hj + (Wj ? Wj - Math.sqrt(Math.max(0, Wj * Wj - Fk * Fk)) : 0), Hk = Wj ? Math.sqrt(Math.max(0, Wj * Wj - Fk * Fk)) / Wj : 1, Ik = Wj ? -(Ek < 0 ? -1 : 1) * Fk / Wj : 0; if (Dk === 0 || Dk === $j - 1) { Hk = 0.7; Ik = Dk ? -0.7 : 0.7; }
var Jk = (lj - Yj - Nj(Gk, Ek)) * Xj, Kk = Gk + Hk * Jk, Lk = Ek + Ik * Jk;
jk.mi.push(pk(Gk - Hk * Yj, Ek - Ik * Yj, lj)); if (Yj) lk.push(pk(Gk, Ek, lj - Yj)); mk.push([Kk, Lk]);
});
var qk = [mk.map(function (Ck) { return pk(Ck[0], Ck[1], Nj(Ck[0], Ck[1])); })], rk = [[], []];
for (nk = 1; nk <= tj; nk++) {
var sk = [], tk = ak + (Sj - ak) * nk / tj, uk = Oj(tk), vk = Math.min(lj - (lj - mj - Ej) * (tk - ak) / (Rj - ak), Mj(Math.sqrt(tk * tk + Bj * Bj))), wk = Nj(uk[0], uk[1]), xk = nk < tj ? Math.max(0, vk - Yj - wk) * Xj : 0, yk = [uk[0] + Dj * xk, uk[1] - Cj * xk];
for (ok = 0; ok < $j; ok++) { var zk = Zj[ok]; if (nk === tj) sk.push(pk(zk.x, zk.v * Tj[1], zk.y)); else { var Ak = zk.v * yk[1], Bk = yk[0] + (zk.x - Tj[0]) * nk / tj; sk.push(pk(Bk, Ak, Nj(Bk, Ak))); } }
if (nk < tj) [1, -1].forEach(function (Ck, Dk) { jk.ld[Dk].push(pk(uk[0] - Dj * Yj, Ck * (uk[1] + Cj * Yj), vk)); if (Yj) rk[Dk].push(pk(uk[0], Ck * uk[1], vk - Yj)); });
qk.push(sk);
}
for (nk = 1; nk <= tj; nk++) for (ok = 0; ok + 1 < $j; ok++) { zj(qk[nk - 1][ok], qk[nk - 1][ok + 1], qk[nk][ok + 1]); zj(qk[nk - 1][ok], qk[nk][ok + 1], qk[nk][ok]); }
[1, -1].forEach(function (Ck, Dk) {
var Ek = Oj(Rj), Fk = Dk ? 0 : $j - 1; jk.ld[Dk].push(pk(Ek[0] - Dj * Yj, Ck * (Ek[1] + Cj * Yj), mj + Ej)); var Gk = Yj ? pk(Ek[0], Ck * Ek[1], mj + Ej - Yj) : null, Hk = qk[tj][Fk];
var Ik = [jk.mi[Fk]].concat(jk.ld[Dk], [Hk]), Jk = Yj ? [lk[Fk]].concat(rk[Dk], [Gk, Hk]) : null, Kk = []; for (nk = 0; nk <= tj; nk++) Kk.push(qk[nk][Fk]);
function Lk(Mk, Nk) { var Ok = Mk, Pk = Nk; if (Ok.length > Pk.length) Pk = Pk.slice(0, -1).concat([Pk[Pk.length - 1], Pk[Pk.length - 1]]); for (var Qk = 0; Qk + 1 < Ok.length; Qk++) { var Rk = [Ok[Qk], Ok[Qk + 1], Pk[Qk + 1]], Sk = [Ok[Qk], Pk[Qk + 1], Pk[Qk]]; [Rk, Sk].forEach(function (Tk) { if (Tk[0] !== Tk[1] && Tk[1] !== Tk[2] && Tk[0] !== Tk[2]) { if (Dk) zj(Tk[0], Tk[2], Tk[1]); else zj(Tk[0], Tk[1], Tk[2]); } }); } }
if (Yj) { Lk(Ik, Jk); Lk(Jk, Kk); } else Lk(Ik, Kk);
jk.topo = jk.topo || []; jk.topo[Dk] = Ik.slice(0, -1);
});
if (Yj) { for (ok = 0; ok + 1 < $j; ok++) { zj(jk.mi[ok], jk.mi[ok + 1], lk[ok + 1]); zj(jk.mi[ok], lk[ok + 1], lk[ok]); zj(lk[ok], lk[ok + 1], qk[0][ok + 1]); zj(lk[ok], qk[0][ok + 1], qk[0][ok]); } } else for (ok = 0; ok + 1 < $j; ok++) { zj(jk.mi[ok], jk.mi[ok + 1], qk[0][ok + 1]); zj(jk.mi[ok], qk[0][ok + 1], qk[0][ok]); }
jk.fim = qk[tj]; _j.push(jk);
}
for (wj = 0; wj < 10; wj++) bk(wj);
var ck = yj(0, lj, 0), dk = []; _j.forEach(function (fk) { dk = dk.concat(fk.mi); });
for (uj = 0; uj < dk.length; uj++) zj(ck, dk[(uj + 1) % dk.length], dk[uj]);
function ek(fk) {
var gk = _j[fk], hk = _j[(fk + 1) % 10], ik = Math.PI / 2 + rj * 2 * (fk + 1), jk = gk.topo[0], kk = hk.topo[1], lk, mk, nk = jk.length - 1;
function ok(sk) { var tk = Math.atan2(gj.v[sk * 3 + 2], gj.v[sk * 3]) - ik; while (tk < -Math.PI) tk += b; while (tk > Math.PI) tk -= b; return tk; }
for (lk = 0; lk + 1 < nk; lk++) { zj(jk[lk], kk[lk], kk[lk + 1]); zj(jk[lk], kk[lk + 1], jk[lk + 1]); }
var pk = null, qk = [[jk[nk], kk[nk]]]; for (vj = sj; vj >= 1; vj--) qk.push([gk.fim[sj + vj], hk.fim[sj - vj]]);
qk.forEach(function (sk, tk) {
var uk = [sk[0]], vk = sk[0] * 3, wk = sk[1] * 3, xk = Math.sqrt(gj.v[vk] * gj.v[vk] + gj.v[vk + 2] * gj.v[vk + 2]), yk = ok(sk[0]);
for (mk = 1; mk < pj; mk++) { var zk = mk / pj; if (!tk) uk.push(yj(gj.v[vk] * (1 - zk) + gj.v[wk] * zk, gj.v[vk + 1], gj.v[vk + 2] * (1 - zk) + gj.v[wk + 2] * zk)); else uk.push(yj(Math.cos(ik + yk * (1 - 2 * zk)) * xk, gj.v[vk + 1], Math.sin(ik + yk * (1 - 2 * zk)) * xk)); }
uk.push(sk[1]);
if (!tk) { for (mk = 0; mk < pj; mk++) zj(jk[nk - 1], uk[mk + 1], uk[mk]); zj(jk[nk - 1], kk[nk - 1], sk[1]); } else Aj(pk, uk);
pk = uk;
});
var rk = []; for (mk = 0; mk <= pj; mk++) rk.push(Lj[(pj * (fk + 0.5) + mk) % qj]); Aj(pk, rk);
}
for (wj = 0; wj < 10; wj++) ek(wj);
}
function oi(gj, hj, ij, jj) {
var kj = jj.N > 20, lj = jj.N > 14, mj = ij.A, nj = ij.B, oj = ij.C / 2, pj = Math.min(ij.D / 2, oj - 0.004), qj = ij.E / 2, rj = oj / 0.76, sj = kj ? 72 : lj ? 48 : 28, tj, uj;
var vj = Math.max(oj * mi.parede, qj * 1.04), wj = vj - qj, xj = 0.026 * rj, yj = nj - mi.desce * oj;
function zj(Lj) { return qj + wj * Lj; }
var Aj = [[qj - xj, 0]], Bj = kj ? 4 : lj ? 2 : 1;
for (tj = 1; tj <= Bj; tj++) { var Cj = Math.PI / 2 * tj / Bj; Aj.push([qj - xj + xj * Math.sin(Cj), xj * (1 - Math.cos(Cj))]); }
function Dj(Lj, Mj, Nj) {
var Oj = zj(Mj), Pj = zj(Nj), Qj = mi.h * rj; Aj.push([Oj, Lj - Qj * 0.5]);
if (kj) Aj.push([Oj + (Pj - Oj) * 0.7, Lj - Qj * 0.3], [Oj + (Pj - Oj) * 0.93, Lj - Qj * 0.02], [Pj, Lj + Qj * 0.5]); else if (lj) Aj.push([Oj + (Pj - Oj) * 0.8, Lj - Qj * 0.25], [Pj, Lj + Qj * 0.4]); else Aj.push([Pj, Lj + Qj * 0.5]);
}
Dj(nj * mi.y1, mi.r1a, mi.r1b); Dj(nj * mi.y2, mi.r2a, mi.r2b); var Ej = Aj.concat([[vj, nj]]);
if (lj) Aj.push([vj, nj - 0.022 * rj], [vj + 0.012 * rj, nj - 0.007], [pj - 0.006, nj - 0.007], [pj - 0.005, yj + 0.008 * rj], [pj, yj + 0.008 * rj], [pj, nj - 0.005], [pj - 0.005, nj], [0, nj]); else Aj.push([vj, nj], [0, nj]);
T(gj, Aj, sj, { c: [0, 0, 0] });
var Fj = yj + mi.anel * oj, Gj = yj + mi.abaTopo * oj, Hj = yj + mi.aba * oj, Ij = Math.min(0.004, (oj - pj) * 0.8), Jj = oj - Ij;
var Kj = lj ? [[pj - 0.035 * rj, nj - 0.004], [pj - 0.035 * rj, Fj - 0.012 * oj - Ij], [oj * 0.945, Gj - Ij], [oj * 0.97, Hj + (Gj - Hj) * 0.6 - Ij], [Jj, Hj - 0.003], [Jj, yj + 0.006 * rj], [Math.min(Jj, pj - 0.003), yj + 0.004 * rj], [Jj, yj]] : [[pj - 0.035 * rj, nj - 0.004], [oj * 0.98, yj]];
Kj = Kj.concat(kj ? [[oj - 0.0015, yj], [oj, yj + 0.003], [oj * 0.998, Hj], [oj * 0.9955, Hj + (Gj - Hj) * 0.7], [oj * 0.988, Gj]] : [[oj, yj], [oj * 0.998, Hj], [oj * 0.988, Gj]]);
ni(hj, { perfil: Kj, ya: Fj, A: mj, Rc: oj }, kj, lj);
return Ej;
}
function pi(gj, hj) {
var ij = gj.D, jj = gj.H, kj = gj.Hc > 0 ? gj.Hc : jj * 0.784, lj = gj.Dc > 0 ? gj.Dc : ij * 0.993, mj = gj.Db > 0 ? gj.Db : ij * 0.763;
var nj = lj / 2, oj = mj / 2, pj = Math.round(gj.tipo || 0), qj = hj.N + 8, rj = [], sj = ja("corpo", "Reservatório", o), tj = ja("tampa", "Tampa", o), uj = gj.cj > 0 && hj.N > 20 ? r[1] : hj;
var vj;
if (pj === 1 || pj === 2) {
kj = gj.Hc > 0 ? gj.Hc : jj * 0.93; nj = ij / 2;
vj = ii(rj, sj, gj, hj, nj, jj, qj);
} else {
vj = oi(sj.m, tj.m, { A: jj, B: kj, C: ij, D: lj, E: mj }, uj);
}
if (pj === 1 || pj === 2) rj.unshift(sj); else rj.unshift(sj, tj);
var wj = vj;
if (pj === 0 && gj.mc > 0) ki(rj, Ej, kj * 0.557, ij * 0.505, uj, gj.lg > 0 ? Math.PI / 4 : 0);
if (pj === 2 && gj.mc > 0) ki(rj, Ej, jj * 0.5, nj * 0.95, hj);
var xj = ja("conexoes", "Adaptadores com flange", q, true), yj = ja("conexoes-anel", "Anéis de vedação dos adaptadores", p, true);
var zj = pj === 1 || pj === 2, Aj = zj ? nj * 0.96 : oj * 1.03, Bj = zj ? nj * 0.96 : nj * 0.97, Cj = ij / 2 + 0.004;
function Dj(nk, ok, pk, qk, rk) {
var sk = Math.cos(ok), tk = -Math.sin(ok), uk = ai(nk), vk = Math.max(uk.od / 2000 * 1.08, Math.min(uk.B / 2000, pk)) + 0.004, wk = Math.max(Ej(pk), pj === 2 && ok === Math.PI && pk > jj * 0.83 ? nj * 0.926 : 0), xk = Math.max(wk, Ej(pk + vk * 0.8), Ej(Math.max(0.006, pk - vk * 0.8)));
qk = wk;
var yk = Math.min(0.02, xk - qk) + 0.0015, zk = Math.min(vk, pk);
var Ak = 0.01 + vk * vk / (2 * qk); if (zj) Ak = Math.max(Ak, qk - Ej(pk + vk) + 0.01);
T(sj.m, [[zk + 0.008, -Ak], [zk + 0.0015, yk - 0.001], [zk, yk]], hj.n + 6, { c: [sk * qk, pk, tk * qk], eixo: [sk, 0, tk] });
fi(xj, yj, { c: [sk * (qk + yk), pk, tk * (qk + yk)], eixo: [sk, 0, tk], dn: nk, ate: rk - qk - yk, esp: yk + 0.012, piso: pk }, hj);
}
function Ej(nk) {
for (var ok = 1; ok < wj.length; ok++) if (wj[ok][1] >= nk && wj[ok][1] > wj[ok - 1][1]) return wj[ok - 1][0] + (wj[ok][0] - wj[ok - 1][0]) * Math.max(0, nk - wj[ok - 1][1]) / (wj[ok][1] - wj[ok - 1][1]);
return nj;
}
var Fj = pj === 0 && gj.lg > 0;
var Gj = gj.aS > 0 ? gj.aS : (Fj && gj.dS > 0 ? gj.dS : (Fj ? 32 : 25)), Hj = gj.aE > 0 ? gj.aE : (Fj && gj.dE > 0 ? gj.dE : 25);
var Ij = pj === 0 && !Fj ? nj + 0.192 : nj + 0.03, Jj = gj.yS > 0 ? gj.yS : 0.03;
Dj(Gj, 0, Jj, Aj, Ij);
var Kj = gj.yE > 0 ? gj.yE : kj * 0.86;
Dj(Hj, Math.PI, Kj, Bj, Bj + 0.06);
if (gj.a2 > 0) Dj(gj.a2, gj.g2 || 0, Jj, Aj, Ij);
if (!(pj === 0 && gj.lg > 0)) {
if (gj.aX > 0 && gj.yX > 0) Dj(gj.aX, gj.gX || 0, gj.yX, nj * 0.96, Cj + gj.aX / 2000);
if (gj.aL > 0 && gj.yL > 0) Dj(gj.aL, gj.gL || 0, gj.yL, zj ? nj * 0.96 : oj, Cj + gj.aL / 2000);
}
rj.push(xj, yj);
if (pj === 0 && gj.lg > 0) {
var Lj = gj.dE > 0 ? gj.dE : 25, Mj = gj.dS > 0 ? gj.dS : 32, Nj = gj.dX > 0 ? gj.dX : 32, Oj = gj.dL > 0 ? gj.dL : 32;
var Pj = {}, Qj = function (nk) { return Math.cos(nk); }, Rj = function (nk) { return -Math.sin(nk); };
var Sj = function (nk, ok, pk) { return [Qj(nk) * ok, pk, Rj(nk) * ok]; };
var Tj = function (nk) { return nk / 2000; };
var Uj = a.HidGeo || (typeof require === "function" ? (function () { try { return require("./biminstgeo.js"); } catch (nk) { return null; } })() : null);
Uj = a.HidGeo || Uj;
var Vj = function (nk, ok, pk, qk, rk, sk, tk, uk) {
if (!Uj || !Uj.registro) throw new Error("HidGeo.registro indisponível (js/biminstgeo.js)");
var vk = rk + tk / 2, wk = Uj.registro({ centro: [Qj(qk) * vk, sk, Rj(qk) * vk], dir: [Qj(qk), 0, Rj(qk)], comprimento: tk, dn: pk, material: "pvc_soldavel", variante: uk ? "soldavel" : "bruto", acessorio: uk ? "registro_esfera" : "registro_gaveta", varMaterial: uk ? "pvc_soldavel" : "latao" },
{ lod: hj.N > 20 ? "medio" : "longe", frente: [0, 1, 0] });
(wk.partes || []).forEach(function (xk) {
var yk = nk + "-" + xk.papel, zk = Pj[yk] || (Pj[yk] = ja(yk, ok + " (" + xk.papel + ")", Ah[xk.acab || xk.papel] || l, true)), Ak = zk.m.v.length / 3, Bk;
for (Bk = 0; Bk < xk.malha.pos.length; Bk++) zk.m.v.push(xk.malha.pos[Bk]);
for (Bk = 0; Bk < xk.malha.idx.length; Bk++) zk.m.f.push(xk.malha.idx[Bk] + Ak);
});
};
var Wj = 0.07;
var Xj = ja("lig-boia", "Torneira de boia (corpo e balão)", f, true), Yj = ja("lig-boia-haste", "Torneira de boia (haste)", l, true);
var Zj = Math.PI, _j = Kj, $j = Math.min(0.26, nj * 0.45), ak = ai(Lj), bk = Ej(_j), ck = ak.B * ak.B / 8e6 / bk + 0.02, dk = bk - ck - ak.A / 1000 * 0.6;
gi(Xj, Yj, Xj, { c: Sj(Zj, dk, _j), eixo: [-Qj(Zj), 0, -Rj(Zj)], dn: Lj, alc: $j }, hj);
var ek = ja("lig-saida", "Saída: toco de tubo (consumo)", q, true), fk = 0, gk = nj + 0.03, hk = Jj;
W(ek.m, [Sj(fk, gk - 0.005, hk), Sj(fk, gk + 0.04, hk)], Tj(Mj), hj.n, { rc: 0 });
Vj("lig-saida-reg", gj.rs > 0 ? "Saída: registro de esfera (RE)" : "Saída: registro de gaveta", Mj, fk, gk + 0.04, hk, Wj, gj.rs > 0);
W(ek.m, [Sj(fk, gk + 0.04 + Wj, hk), Sj(fk, gk + 0.04 + Wj + 0.05, hk)], Tj(Mj), hj.n, { rc: 0 });
var ik = -Math.PI / 2, jk = kj * 0.93, kk = 0.07, lk = Cj + 0.04 + Wj + 0.05 + Tj(Oj), mk = ja("lig-extravasor", "Extravasor e limpeza (tubo descendente)", q, true);
Dj(Nj, ik, jk, nj * 0.96, Cj);
Dj(Oj, ik, kk, oj, Cj);
W(mk.m, [Sj(ik, Cj - 0.005, jk), Sj(ik, lk, jk), Sj(ik, lk, 0.02)], Tj(Nj), hj.n, { rc: 0.03 });
W(mk.m, [Sj(ik, Cj - 0.005, kk), Sj(ik, Cj + 0.04, kk)], Tj(Oj), hj.n, { rc: 0 });
Vj("lig-limpeza-reg", "Limpeza: registro de gaveta", Oj, ik, Cj + 0.04, kk, Wj);
W(mk.m, [Sj(ik, Cj + 0.04 + Wj, kk), Sj(ik, lk, kk)], Tj(Oj), hj.n, { rc: 0 });
rj.push(Xj, Yj, ek, mk);
Object.keys(Pj).forEach(function (nk) { rj.push(Pj[nk]); });
}
if (pj === 0 && Kh()) { rj.forEach(function (nk) { nk.semSombra = nk !== sj && nk !== tj; }); li(sj, 30); li(tj, 30); }
return rj;
}
function qi(gj, hj) {
var ij = gj.C, jj = gj.W, kj = gj.H, lj = -ij / 2, mj = gj.yc > 0 ? gj.yc : 0.03 + jj / 2, nj = [], oj = hj.N, pj = ij / 0.266;
var qj = gj.yc > 0, rj = qj ? "metal preto" : n, sj = qj ? "alumínio fundido" : m;
var tj = ja("base", "Pé", rj), uj = ja("voluta", "Carcaça em voluta e bocais", sj), vj = ja("motor", "Motor", rj), wj = ja("ventilador", "Tampa traseira", g);
var xj = lj + 0.055 * pj, yj = 0.06 * pj, zj = xj + yj, Aj = ij / 2, Bj = Math.min(jj * 0.44, mj - 0.004), Cj = Math.min(jj * 0.4, mj - 0.006), Dj = (zj + Aj) / 2;
var Ej = gj.xr > 0 ? lj + gj.xr : xj + yj * 0.45;
Q(tj.m, { x0: Dj - 0.05 * pj, x1: Dj + 0.05 * pj, y0: 0, y1: 0.008, z0: -jj / 2, z1: jj / 2, r: 0.002, rad: 0.01 }, hj);
L(tj.m, [O(0.008, Dj, 0, 0.04 * pj, jj * 0.36, 0.008, 2), O(mj - Cj * 0.8, Dj, 0, 0.03 * pj, jj * 0.2, 0.008, 2)]);
T(uj.m, [[Bj * 0.4, 0], [Bj * 0.92, 0.004], [Bj, 0.012], [Bj, yj - 0.012], [Bj * 0.92, yj - 0.004], [Bj * 0.5, yj]], oj, { c: [xj, mj, 0], eixo: [1, 0, 0] });
var Fj = [], Gj = hj.N > 20 ? 18 : 9, Hj;
for (Hj = 0; Hj <= Gj; Hj++) { var Ij = Hj / Gj, Jj = Math.PI * 0.5 + Ij * Math.PI * 1.55, Kj = Bj * (0.72 + 0.2 * Ij); Fj.push([xj + yj * 0.45, mj + Kj * Math.cos(Jj), Kj * Math.sin(Jj)]); }
var Lj = Fj[Fj.length - 1];
Fj.push([xj + yj * 0.45, Lj[1] + 0.012, Lj[2] * 0.4], [Ej, kj - 0.05, 0]);
W(uj.m, Fj, Bj * 0.2, Math.max(8, hj.n - 2), { rc: 0, arco: hj.arco, raio: function (Mj, Nj) { return Bj * (0.1 + 0.14 * Math.min(1, Mj / (Nj * 0.8))); } });
[[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (Mj) { T(uj.m, [[0.007, 0], [0.007, 0.008], [0, 0.009]], 6, { c: [xj, mj + Mj[0] * Bj * 0.72, Mj[1] * Bj * 0.72], eixo: [-1, 0, 0] }); });
T(uj.m, [[0.016, 0], [0.017, 0.02], [0.022, 0.034], [0.022, 0.05]], hj.n + 4, { c: [Ej, kj - 0.05, 0], eixo: [0, 1, 0] });
T(uj.m, [[0.019, 0], [0.019, xj - lj - 0.012], [0.023, xj - lj - 0.01], [0.023, xj - lj]], hj.n + 4, { c: [xj, mj, 0], eixo: [-1, 0, 0] });
T(vj.m, [[Cj * 0.9, 0], [Cj, 0.006], [Cj, Aj - zj - 0.03], [Cj * 0.96, Aj - zj - 0.012]], oj, { c: [zj, mj, 0], eixo: [1, 0, 0] });
[[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (Mj) { W(vj.m, [[zj, mj + Mj[0] * Cj * 0.78, Mj[1] * Cj * 0.78], [Aj - 0.004, mj + Mj[0] * Cj * 0.78, Mj[1] * Cj * 0.78]], 0.0035, 6, { rc: 0 }); });
Q(vj.m, { x0: zj + (Aj - zj) * 0.2, x1: zj + (Aj - zj) * 0.72, y0: mj + Cj * 0.7, y1: mj + Cj + 0.03 * pj, z0: -Cj * 0.45, z1: Cj * 0.45, r: 0.006, rad: 0.01 }, hj);
T(wj.m, [[Cj * 0.96, 0], [Cj * 0.96, 0.014], [Cj * 0.7, 0.02], [0, 0.021]], oj, { c: [Aj - 0.02, mj, 0], eixo: [1, 0, 0] });
[0.25, 0.75].forEach(function (Mj) { Q(wj.m, { x0: zj + (Aj - zj) * Mj - 0.02, x1: zj + (Aj - zj) * Mj + 0.02, y0: mj - Cj * 0.5, y1: mj - Cj * 0.3, z0: Cj * 0.96, z1: Cj * 1.01, r: 0.002, rad: 0.004 }, { k: 1, kv: 1 }); });
nj.push(tj, uj, vj, wj);
if (qj) nj.push(D("logo", "DANCOR", "#F2F2F2", [zj + (Aj - zj) * 0.46, mj + Cj * 0.7 + (Cj * 0.3 + 0.03 * pj) * 0.55, Cj * 0.45], [0, 0, 1], [1, 0, 0], (Aj - zj) * 0.4, 0.012));
return nj;
}
function ri(gj, hj) {
var ij = gj.W, jj = gj.P, kj = gj.H, lj = gj.mod > 2.5 ? 3 : gj.mod > 1.5 ? 2 : 1, mj = [], nj = hj.N;
var oj = ja("corpo", "Corpo da ducha", f), pj = ja("espalhador", "Espalhador", k), qj = ja("ligacoes", "Rosca, cordão e puxador", l, true), rj = ja("puxador", "Cordão e puxador", f, true);
if (lj === 3) {
var sj = 0.02, tj = Math.max(0.07, ij * 0.42), uj = kj * 0.92, vj = 0.022, wj = Math.min(ij, jj * 0.42);
var xj = ja("corpo-preto", "Corpo do aquecedor", g), yj = ja("cromado", "Braço e espalhador", d);
Q(xj.m, { x0: -tj / 2, x1: tj / 2, y0: sj - uj, y1: sj, z0: 0.004, z1: 0.075, r: 0.012, rad: 0.02 }, hj);
Q(pj.m, { x0: -tj * 0.32, x1: tj * 0.32, y0: sj - uj * 0.55, y1: sj - uj * 0.4, z0: 0.075, z1: 0.078, r: 0.001, rad: 0.006 }, { k: 1, kv: 1 });
Q(yj.m, { x0: -0.022, x1: 0.022, y0: sj - 0.012, y1: sj + 0.002, z0: 0.06, z1: jj - wj + 0.01, r: 0.004, rad: 0.008 }, hj);
Q(yj.m, { x0: -ij / 2, x1: ij / 2, y0: sj - vj, y1: sj - 0.004, z0: jj - wj, z1: jj, r: 0.004, rad: 0.012 }, hj);
Q(xj.m, { x0: -ij / 2 + 0.008, x1: ij / 2 - 0.008, y0: sj - vj - 0.002, y1: sj - vj + 0.002, z0: jj - wj + 0.008, z1: jj - 0.008, r: 0.001, rad: 0.008 }, hj);
var zj = ja("bicos", "Bicos do espalhador", j), Aj = hj.N > 20 ? 9 : 4, Bj, Cj;
for (Bj = 0; Bj < Aj; Bj++) for (Cj = 0; Cj < Aj; Cj++) T(zj.m, [[0.0025, 0], [0.002, 0.003], [0, 0.0034]], hj.N > 20 ? 6 : 4, { c: [-ij / 2 + 0.025 + (ij - 0.05) * Bj / (Aj - 1), sj - vj - 0.002, jj - wj + 0.025 + (wj - 0.05) * Cj / (Aj - 1)], eixo: [0, -1, 0] });
T(qj.m, [[0.0105, 0], [0.0105, 0.02], [0.012, 0.022], [0.012, 0.03]], hj.n, { c: [0, 0, 0.03], eixo: [0, 0, -1] });
T(rj.m, [[0, 0], [0.01, 0.003], [0.01, 0.012], [0.007, 0.015], [0, 0.016]], 16, { c: [0, sj - uj * 0.47, 0.078], eixo: [0, 0, 1] });
mj.push(xj, yj, zj, D("logo", "LORENZETTI", "#E8E8E8", [0, sj - uj * 0.25, 0.075], [0, 0, 1], [1, 0, 0], tj * 0.8, 0.012));
} else if (lj === 2) {
var Dj = u(gj.Hc, 0.237), Ej = u(gj.Ex, 0.21 * ij / 0.265), Fj = u(gj.Ez, 0.13 * jj / 0.476), Gj = 0.022, Hj = 0.016;
[[0.004, jj * 0.45, Hj], [jj * 0.45, jj * 0.75, Hj * 0.8], [jj * 0.75, jj, Hj * 0.56]].forEach(function ($j) { Q(oj.m, { x0: -ij / 2, x1: ij / 2, y0: Gj - $j[2], y1: Gj, z0: $j[0], z1: $j[1], r: 0.003, rad: 0.008 }, hj); });
Q(oj.m, { x0: -ij / 2, x1: ij / 2, y0: Gj - Dj, y1: Gj - Hj + 0.002, z0: 0.004, z1: 0.04, r: 0.008, rad: 0.012 }, hj);
var Ij = jj - 0.02 - Fj, Jj = jj - 0.02, Kj = Gj - Hj * 0.56 - 0.004;
Q(pj.m, { x0: -Ej / 2, x1: Ej / 2, y0: Kj, y1: Gj - Hj * 0.56 + 0.001, z0: Ij, z1: Jj, r: 0.002, rad: 0.012 }, hj);
var Lj = ja("bicos", "Bicos do espalhador", j), Mj = hj.N > 20 ? 11 : 5, Nj = hj.N > 20 ? 7 : 3, Oj, Pj;
for (Oj = 0; Oj < Mj; Oj++) for (Pj = 0; Pj < Nj; Pj++) {
var Qj = -Ej / 2 + 0.012 + (Ej - 0.024) * Oj / (Mj - 1), Rj = Ij + 0.012 + (Fj - 0.024) * Pj / (Nj - 1);
T(Lj.m, [[0.0028, 0], [0.0022, 0.004], [0, 0.0045]], hj.N > 20 ? 8 : 5, { c: [Qj, Kj + 0.0005, Rj], eixo: [0, -1, 0] });
}
mj.push(Lj);
Q(pj.m, { x0: -ij / 2 + 0.012, x1: ij / 2 - 0.012, y0: Gj - Hj - 0.018, y1: Gj - Hj + 0.001, z0: 0.038, z1: 0.05, r: 0.002, rad: 0.004 }, hj);
for (Oj = 0; Oj < 11; Oj++) T(Lj.m, [[0.003, 0], [0.003, 0.005], [0, 0.0055]], 6, { c: [-ij / 2 + 0.03 + (ij - 0.06) * Oj / 10, Gj - Hj - 0.009, 0.05], eixo: [0, 0, 1] });
[-1, 1].forEach(function ($j) {
var ak = $j * (ij / 2 - 0.012);
W(oj.m, [[ak, Gj - Dj + 0.035, 0.045], [ak, Gj - Hj * 0.8 - 0.002, jj * 0.62]], 0.007, 8, { rc: 0 });
Q(oj.m, { x0: ak - 0.008, x1: ak + 0.008, y0: Gj - Dj + 0.012, y1: Gj - Dj + 0.06, z0: 0.035, z1: 0.058, r: 0.003, rad: 0.004 }, hj);
T(qj.m, [[0.0045, 0], [0.0045, 0.003], [0, 0.0035]], 8, { c: [ak + $j * 0.008, Gj - Dj + 0.035, 0.047], eixo: [$j, 0, 0] });
});
Q(pj.m, { x0: -0.045, x1: 0.045, y0: Gj - Dj * 0.62, y1: Gj - Dj * 0.5, z0: 0.04, z1: 0.043, r: 0.001, rad: 0.004 }, { k: 1, kv: 1 });
T(pj.m, [[0.007, 0], [0.007, 0.003], [0.005, 0.005], [0, 0.0052]], 12, { c: [0.06, Gj - Dj + 0.03, 0.04], eixo: [0, 0, 1] });
mj.push(D("logo", "Zagonel", "#00A651", [0, Gj - Dj * 0.36, 0.04], [0, 0, 1], [1, 0, 0], 0.1, 0.024));
T(qj.m, [[0.0105, 0], [0.0105, 0.02], [0.012, 0.022], [0.012, 0.03]], hj.n, { c: [0, 0, 0.03], eixo: [0, 0, -1] });
W(rj.m, [[0, Gj - Dj, 0.025], [0, Gj - kj + 0.04, 0.025]], 0.0025, 6, { rc: 0 });
T(rj.m, [[0, 0], [0.006, 0.004], [0.009, 0.03], [0.007, 0.04], [0, 0.041]], hj.n, { c: [0, Gj - kj, 0.025] });
} else {
var Sj = ij / 2, Tj = ij / 0.182, Uj = jj - Sj, Vj = u(gj.Hc, 0.126), Wj = u(gj.Re, 0.075 * Tj), Xj = -0.012;
var Yj = Xj - Vj;
T(oj.m, [[0, 0], [Wj * 0.98, 0], [Sj * 0.97, 0.004], [Sj, 0.014], [Sj * 0.95, 0.026], [Wj * 0.92, 0.036], [0.066 * Tj, 0.055], [0.052 * Tj, 0.085], [0.03 * Tj, 0.112], [0, Vj]], nj, { c: [0, Yj, Uj] });
T(pj.m, [[0, 0], [Wj, 0], [Wj, 0.0015], [0, 0.0015]], nj, { c: [0, Yj - 0.0015, Uj] });
var Zj = ja("furos", "Furos do espalhador (75 × Ø0,9)", j), _j = [[0.018 * Tj, 8], [0.033 * Tj, 14], [0.048 * Tj, 22], [0.063 * Tj, 31]];
if (hj.N > 20) _j.forEach(function ($j) { for (var ak = 0; ak < $j[1]; ak++) { var bk = b * ak / $j[1]; T(Zj.m, [[0, 0], [0.0016, 0], [0.0016, 0.0008], [0, 0.0008]], 6, { c: [Math.cos(bk) * $j[0], Yj - 0.0022, Uj + Math.sin(bk) * $j[0]] }); } });
else _j.forEach(function ($j) { T(Zj.m, [[$j[0] - 0.0015, 0], [$j[0] + 0.0015, 0], [$j[0] + 0.0015, 0.0008], [$j[0] - 0.0015, 0.0008]], nj, { c: [0, Yj - 0.0022, Uj] }); });
mj.push(Zj);
Q(oj.m, { x0: -Sj * 0.62, x1: Sj * 0.62, y0: Xj - 0.075, y1: Xj - 0.002, z0: 0.004, z1: Uj - Sj * 0.5, r: 0.014, rad: 0.03 }, hj);
mj.push(D("logo", "Zagonel", "#00A651", [0, Xj - 0.002, (0.004 + Uj - Sj * 0.5) / 2 + 0.01], [0, 1, 0], [1, 0, 0], Math.min(0.07, Sj * 1.1), 0.016));
T(qj.m, [[0.0105, 0], [0.0105, 0.016], [0.012, 0.018], [0.012, 0.024]], hj.n, { c: [0, -0.024, 0.03], eixo: [0, 1, 0] });
W(rj.m, [[0, Xj - 0.075, 0.07], [0, Xj - kj + 0.04, 0.07]], 0.0025, 6, { rc: 0 });
T(rj.m, [[0, 0], [0.006, 0.004], [0.009, 0.03], [0.007, 0.04], [0, 0.041]], hj.n, { c: [0, Xj - kj, 0.07] });
}
mj.push(oj, pj, qj, rj);
return mj;
}
function si(gj, hj) {
var ij = gj.L, jj = gj.na, kj = gj.ch, lj = ij / 1044, mj = gj.fv > 1.5, nj = hj.N > 20, oj = hj.N > 14, pj = nj ? 28 : oj ? 16 : 8, qj = [], rj, sj;
var tj = mj ? "ABS azul" : "ABS branco", uj = ja("corpo", "Corpo da torneira", tj), vj = ja("haste", mj ? "Haste e catraca de regulagem" : "Haste", mj ? "ABS azul" : "Alumínio"), wj = ja("flutuador", "Flutuador", "Polipropileno azul"), xj = ja("terminal", "Terminal da haste", tj);
function yj(jk, kk, lk, mk) { var nk = [[lk * 0.93, jk], [lk, jk + 0.0012]], ok; if (!nj) return nk.concat([[lk, kk]]); for (ok = jk + 0.0015; ok + mk <= kk; ok += mk) nk.push([lk, ok + mk * 0.2], [lk - 0.0009, ok + mk * 0.7]); nk.push([lk, kk]); return nk; }
var zj = [[0.0072, 0.012], [0.0072, 0]].concat(yj(0, 0.0165, 0.0102, 0.00181), [[0.0128, 0.0167]], yj(0.0167, 0.033, 0.0132, 0.00181), [[0.0151, 0.0332], [0.0153, 0.0336], [0.0153, 0.0374], [0.0151, 0.0378], [0.0113, 0.038], [0.0113, 0.0575], [0.0098, 0.0585], [0.0098, 0.0775], [0.0108, 0.078], [0.0109, 0.0785], [0.0109, 0.0832], [0.0105, 0.0837], [0, 0.0837]]);
T(uj.m, zj, pj, { c: [0, 0, 0], eixo: [1, 0, 0] });
T(uj.m, [[0.0065, 0], [0.0065, 0.0235], [0.0062, 0.024], [0.0046, 0.024], [0.0046, 0.015]], nj ? 20 : 10, { c: [0.047, 0, 0], eixo: [0, -1, 0] });
var Aj = 0.0664, Bj = -0.0169;
[-1, 1].forEach(function (jk) { Q(uj.m, { x0: Aj - 0.0068, x1: Aj + 0.0112, y0: Bj - 0.0058, y1: -0.006, z0: jk * 0.0056 - 0.0014, z1: jk * 0.0056 + 0.0014, r: 0.0006, rad: 0.0013 }, hj); });
T(uj.m, [[0.0021, -0.0078], [0.0021, 0.0078]], nj ? 12 : 6, { c: [Aj, Bj, 0], eixo: [0, 0, 1] });
var Cj = Aj, Dj = Bj, Ej = 0.019; if (mj) { Cj = Aj + 0.0195; Dj = Bj - 0.0278; Ej = 0.002; }
var Fj = gj.W / 2, Gj = nj ? 5 : oj ? 3 : 1, Hj = [], Ij = mj ? 0.0846 : 0.1021, Jj = 0.0673;
function Kj(jk, kk) { Hj.push([jk, kk, Jj - kk]); }
for (rj = 0; rj <= Gj; rj++) { var Lj = Math.PI / 2 * rj / Gj; Kj(-0.0541 + 0.0135 * (1 - Math.cos(Lj)), 0.0577 - 0.0135 * (1 - Math.sin(Lj))); }
Kj(-0.0018, 0.0622); if (oj) { Kj(-0.0018, 0.0666); Kj(-0.0011, 0.0673); Kj(0.0042, 0.0673); Kj(0.0049, 0.0666); } else { Kj(-0.0018, 0.0673); Kj(0.0049, 0.0673); }
if (oj) { Kj(0.0049, 0.0634); Kj(0.0018, 0.0628); Kj(0.0018, 0.0608); }
Kj(0.0049, 0.0605); Kj(0.0107, 0.0598); for (rj = 1; rj <= Gj; rj++) { Lj = Math.PI / 2 * rj / Gj; Kj(0.0107 + 0.0155 * Math.sin(Lj), 0.0598 - 0.0155 * (1 - Math.cos(Lj))); }
function Mj(jk, kk) { var lk = Math.cos(jk), mk = Math.sin(jk), nk = 9, ok = 0; Hj.forEach(function (pk) { [-1, 1].forEach(function (qk) { var rk = Ej + kj + (Ij + qk * pk[1]) * kk, sk = pk[0] * kk; nk = Math.min(nk, Dj - mk * rk + lk * sk); ok = Math.max(ok, Cj + lk * rk + mk * sk); }); }); return [ok, nk]; }
var Nj = 1, Oj = 0.2; for (sj = 0; sj < 30; sj++) { var Pj = -0.3, Qj = 0.9; for (rj = 0; rj < 40; rj++) { Oj = (Pj + Qj) / 2; if (Mj(Oj, Nj)[1] > -jj) Pj = Oj; else Qj = Oj; } Nj = t(Nj * (1 + (ij - Mj(Oj, Nj)[0]) / 0.2), 0.5, 1.6); }
var Rj = Math.cos(Oj), Sj = Math.sin(Oj), Tj = Ej + kj; function Uj(jk, kk, lk) { return [Cj + Rj * jk + Sj * kk, Dj - Sj * jk + Rj * kk, lk]; } var Vj = [Rj, -Sj, 0];
var Wj = nj ? 10 : oj ? 6 : 3, Xj = Hj.map(function (jk) { var kk = Fj - jk[2] * Nj; return O(0, 0, 0, jk[1] * Nj, kk, kk * 0.92, Wj).map(function (lk) { return Uj(Tj + Ij * Nj + lk[0], jk[0] * Nj, lk[2]); }); });
L(wj.m, Xj);
if (nj) {
var Yj = [[0.0259, 0], [0.02645, 0], [0.0266, -0.0004]].map(function (jk) { var kk = 0.0128 + jk[1], lk = 0.0272, mk = [], nk, ok, pk; for (nk = -1; nk < 2; nk += 2) for (ok = 0; ok <= 8; ok++) { pk = Math.PI * ok / 8 * nk; mk.push(Uj(Tj + (Ij + nk * (lk + kk * Math.sin(Math.PI * ok / 8))) * Nj, jk[0] * Nj, -kk * Math.cos(pk) * nk * Nj)); } return mk; });
L(wj.m, Yj);
ki(qj, null, 0, 0.064 * Nj, { N: 20 }, 0, function (jk, kk, lk) { return Uj(Tj + Ij * Nj - jk, (0.0266 + (lk ? -0.0004 : 0.0005)) * Nj, kk); });
qj[qj.length - 1].id = "relevo"; qj[qj.length - 1].nome = "Marca em relevo no flutuador"; qj[qj.length - 1].material = "Polipropileno azul";
}
function Zj(jk, kk, lk, mk, nk) { L(jk, [kk, lk].map(function (ok) { return O(0, 0, 0, mk, nk, Math.min(mk, nk) * 0.35, hj.k).map(function (pk) { return Uj(ok, pk[0], pk[2]); }); })); }
var _j = Tj + (mj ? -0.004 : 0.0195 * Nj), $j = Tj + (mj ? 0.0062 : 0.0278) * Nj; Zj(wj.m, _j, Tj + (Ij - 0.058) * Nj, 0.0076 * Nj, 0.0062 * Nj); Zj(xj.m, $j, $j + 0.0054 * Nj, 0.0028 * Nj, 0.0068 * Nj);
if (!mj) {
T(vj.m, [[0.0032, -0.008], [0.0032, kj + 0.006]], nj ? 16 : 8, { c: Uj(Ej, 0, 0), eixo: Vj });
T(xj.m, [[0.0066, 0], [0.0068, 0.0004], [0.0068, 0.0078 * Nj], [0.0082, 0.0086 * Nj], [0.0082, 0.0205 * Nj]], nj ? 20 : 10, { c: Uj(Tj, 0, 0), eixo: Vj });
T(vj.m, [[0.0046, -0.0025], [0.0046, 0.0125]], nj ? 14 : 8, { c: Uj(0.0035, 0, 0), eixo: Vj });
} else {
var ak = Math.sqrt((Cj - Aj) * (Cj - Aj) + (Dj - Bj) * (Dj - Bj)), bk = [(Cj - Aj) / ak, (Dj - Bj) / ak, 0], ck = [-bk[1], bk[0], 0], dk = 0.0034, ek = 0.0094, fk = Math.acos((dk - ek) / ak);
function leque(jk, kk) {
var lk = [], mk, nk, ok = nj ? 14 : oj ? 8 : 4, pk = nj ? 8 : oj ? 4 : 2;
for (nk = 0; nk <= ok; nk++) { mk = -fk + 2 * fk * nk / ok; lk.push([Cj + (bk[0] * Math.cos(mk) + ck[0] * Math.sin(mk)) * (ek - kk), Dj + (bk[1] * Math.cos(mk) + ck[1] * Math.sin(mk)) * (ek - kk), jk]); }
for (nk = 0; nk <= pk; nk++) { mk = fk + 2 * (Math.PI - fk) * nk / pk; lk.push([Aj + (bk[0] * Math.cos(mk) + ck[0] * Math.sin(mk)) * (dk - kk), Bj + (bk[1] * Math.cos(mk) + ck[1] * Math.sin(mk)) * (dk - kk), jk]); }
return lk;
}
L(vj.m, nj ? [leque(0.0004, 0), leque(-0.0066, 0), leque(-0.0066, 0.0011), leque(-0.0052, 0.0011)] : [leque(0.0004, 0), leque(-0.0066, 0)]);
var gk = nj ? 20 : oj ? 12 : 9, hk = [0.0002, 0.0066].map(function (jk) { var kk = [], lk; for (var mk = 0; mk < gk * 2; mk++) { lk = nj ? (mk % 4 < 2 ? 0.0104 : 0.0097) : 0.0100; kk.push([Cj + Math.cos(b * mk / gk / 2) * lk, Dj + Math.sin(b * mk / gk / 2) * lk, jk]); } return kk; }); L(vj.m, hk);
if (nj) [-1, 1].forEach(function (jk) { L(vj.m, [-0.0074, 0.0074].map(function (kk) { var lk = []; for (var mk = 0; mk <= 8; mk++) { var nk = -1.44 + 2.88 * mk / 8, ok = Math.cos(nk) * 0.0064 * jk, pk = Math.sin(nk) * 0.0064; lk.push([Cj + ok * 0.80 - pk * 0.60, Dj + ok * 0.60 + pk * 0.80, kk]); } return lk; })); });
else T(vj.m, [[0.0064, -0.0074], [0.0064, 0.0074]], oj ? 10 : 6, { c: [Cj, Dj, 0], eixo: [0, 0, 1] });
var ik = [[-0.0046, -0.0038], [-0.0030, -0.0038], [-0.0024, -0.0021], [0.0024, -0.0021], [0.0030, -0.0038], [0.0046, -0.0038], [0.0046, 0.0038], [0.0030, 0.0038], [0.0024, 0.0021], [-0.0024, 0.0021], [-0.0030, 0.0038], [-0.0046, 0.0038]];
L(vj.m, [0.004, Tj - 0.002].map(function (jk) { return ik.map(function (kk) { return Uj(jk, kk[0], kk[1]); }); }));
}
qj.push(uj, vj, xj, wj); if (Kh()) qj.forEach(function (jk) { if (jk.id !== "relevo") li(jk, 34); else jk.semSombra = true; });
return qj;
}
function ti(gj, hj) {
if (gj.fv > 0.5) return si(gj, hj);
var ij = gj.L, jj = gj.H, kj = gj.W, lj = ij / 0.1665, mj = 0.106 * lj, nj = 0.033 * jj / 0.25, oj = nj - jj, pj = kj / 2 * 0.9, qj = hj.N, rj = hj.n, sj = [];
var tj = ja("corpo", "Corpo e boia", f), uj = ja("porca", "Porca de união e regulador", g), vj = ja("regulador", "Regulagem de nível", n);
T(tj.m, [[0.0105, 0], [0.0105, 0.016 * lj], [0.0085, 0.017 * lj], [0, 0.0172 * lj]], rj, { c: [0, 0, 0], eixo: [1, 0, 0] });
T(uj.m, [[0.0155, 0], [0.0155, 0.02 * lj], [0.013, 0.022 * lj], [0, 0.0222 * lj]], hj.N > 20 ? 18 : 8, { c: [0.018 * lj, 0, 0], eixo: [1, 0, 0] });
T(tj.m, [[0.0095, 0], [0.0095, mj - 0.05 * lj], [0, mj - 0.05 * lj]], rj, { c: [0.04 * lj, 0, 0], eixo: [1, 0, 0] });
Q(tj.m, { x0: mj - 0.02 * lj, x1: ij - 0.018 * lj, y0: -0.014, y1: nj, z0: -0.015, z1: 0.015, r: 0.006, rad: 0.012 }, hj);
T(vj.m, [[0.015, 0], [0.015, 0.016 * lj], [0.012, 0.018 * lj], [0, 0.0185 * lj]], hj.N > 20 ? 16 : 8, { c: [ij - 0.0185 * lj, -0.003, 0], eixo: [1, 0, 0] });
T(tj.m, [[0, 0], [pj * 0.82, 0], [pj * 0.82, 0.018], [pj * 0.6, 0.026], [0.012, 0.03], [0, 0.03]], qj, { c: [mj, -0.044, 0] });
var wj = jj / 0.25;
T(tj.m, [[0, 0], [pj * 0.95, 0], [pj, 0.006 * wj], [pj, 0.098 * wj], [pj * 0.92, 0.104 * wj], [0, 0.104 * wj]], qj, { c: [mj, -0.152 * wj, 0] });
T(tj.m, [[0, 0], [pj * 0.68, 0], [pj * 0.68, oj * -1 - 0.152 * jj / 0.25 + 0.002], [0, oj * -1 - 0.152 * jj / 0.25 + 0.002]], qj, { c: [mj, oj, 0] });
sj.push(tj, uj, vj, D("logo", "DOCOL", "#8A8F96", [mj, -0.1 * jj / 0.25, pj + 0.0002], [0, 0, 1], [1, 0, 0], pj * 1.1, 0.011));
return sj;
}
function ui(gj, hj) {
var ij = gj.W, jj = gj.H, kj = gj.P, lj = [], mj = ja("gabinete", "Gabinete", f), nj = ja("painel", "Painel e visor", g), oj = ja("ligacoes", "Ligações e chaminé", l, true);
Q(mj.m, { x0: -ij / 2, x1: ij / 2, y0: 0, y1: jj, z0: 0.004, z1: kj, r: 0.012, rad: 0.03 }, hj);
R(nj.m, { x0: -ij * 0.3, x1: ij * 0.3, y0: jj * 0.18, y1: jj * 0.4, z0: kj - 0.004, z1: kj + 0.003, r: 0.002, rad: 0.012 }, hj);
T(nj.m, [[0.016, 0], [0.016, 0.01], [0.012, 0.014]], hj.n, { c: [ij * 0.18, jj * 0.29, kj], eixo: [0, 0, 1] });
T(nj.m, [[0.016, 0], [0.016, 0.01], [0.012, 0.014]], hj.n, { c: [-ij * 0.18, jj * 0.29, kj], eixo: [0, 0, 1] });
var pj = gj.ch != null && gj.ch < 0.5;
(pj ? [ij * 0.25, -ij * 0.25] : [ij * 0.25, 0, -ij * 0.25]).forEach(function (qj) { T(oj.m, [[0.012, 0], [0.012, 0.05], [0.015, 0.052], [0.015, 0.062]], hj.n, { c: [qj, 0, kj * 0.45], eixo: [0, -1, 0] }); });
if (!pj) T(oj.m, [[0.034, 0], [0.034, 0.1]], hj.n + 4, { c: [0, jj, kj * 0.5], eixo: [0, 1, 0] });
lj.push(mj, nj, oj);
return lj;
}
function vi(gj, hj) {
var ij = gj.L, jj = gj.H, kj = gj.sp, lj = gj.bv, mj = gj.hv, nj = gj.bb, oj = gj.hb, pj = gj.et, qj = Math.max(2, Math.round(gj.nb || 0)), rj = gj.met > 0.5;
var sj = rj ? 0.002 : 0.0005, tj = rj ? 0.004 : 0.0008;
var uj = ja("estrutura", rj ? "Estrutura metálica (pilares, vigas, barrotes, travessas e diagonais)" : "Estrutura de madeira (pilares, vigas, barrotes, travessas e diagonais)", rj ? "metal preto" : "madeira escura");
var vj = ja("tablado", rj ? "Chapa xadrez do tablado" : "Tablado de tábuas", rj ? j : "madeira deck"), wj = [uj, vj];
var xj = Math.max(kj, jj - pj - oj - mj), yj = ij / 2 - kj / 2;
function zj(Kj, Lj, Mj, Nj, Oj, Pj, Qj) { Q(Kj, { x0: Lj, x1: Mj, y0: Nj, y1: Oj, z0: Pj, z1: Qj, r: sj, rad: tj }, hj); }
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (Kj) { zj(uj.m, Kj[0] * yj - kj / 2, Kj[0] * yj + kj / 2, 0, xj, Kj[1] * yj - kj / 2, Kj[1] * yj + kj / 2); });
[-1, 1].forEach(function (Kj) { zj(uj.m, -ij / 2, ij / 2, xj, xj + mj, Kj * yj - lj / 2, Kj * yj + lj / 2); });
for (var Aj = 0; Aj < qj; Aj++) { var Bj = -ij / 2 + nj / 2 + (ij - nj) * Aj / (qj - 1); zj(uj.m, Bj - nj / 2, Bj + nj / 2, xj + mj, xj + mj + oj, -ij / 2, ij / 2); }
zj(vj.m, -ij / 2, ij / 2, jj - pj, jj, -ij / 2, ij / 2);
var Cj = xj / 2, Dj = Math.min(kj, mj) * 0.8, Ej = kj * 0.6, Fj = kj * 0.5, Gj = Math.min(0.05, xj * 0.1), Hj = xj - Math.min(0.05, xj * 0.1);
function Ij(Kj, Lj, Mj, Nj, Oj, Pj) { L(uj.m, [O(Mj, Kj, Lj, Fj / 2, Fj / 2, tj, hj.k), O(Pj, Nj, Oj, Fj / 2, Fj / 2, tj, hj.k)]); }
var Jj = yj - kj / 2 - Fj / 2;
[-1, 1].forEach(function (Kj) {
zj(uj.m, -yj + kj / 2, yj - kj / 2, Cj - Dj / 2, Cj + Dj / 2, Kj * yj - Ej / 2, Kj * yj + Ej / 2);
zj(uj.m, Kj * yj - Ej / 2, Kj * yj + Ej / 2, Cj - Dj / 2, Cj + Dj / 2, -yj + kj / 2, yj - kj / 2);
if (xj > 4 * Fj) { Ij(-Jj, Kj * yj, Gj, Jj, Kj * yj, Hj); Ij(Jj, Kj * yj, Gj, -Jj, Kj * yj, Hj); Ij(Kj * yj, -Jj, Gj, Kj * yj, Jj, Hj); Ij(Kj * yj, Jj, Gj, Kj * yj, -Jj, Hj); }
});
return wj;
}
function wi(gj, hj) {
var ij = gj.D / 2, jj = gj.H, kj = gj.Lh > 0 ? gj.Lh : gj.D, lj = gj.hz > 0.5, mj = ij + 0.004, nj = Math.min(ij * 0.22, 0.075), oj = [];
var pj = Math.min(hj.N, 24), qj = Math.min(hj.n, 8);
var rj = ja("corpo", "Corpo de inox", "Inox polido"), sj = ja("tampas", "Tampas de ABS", "Vermelho"), tj = ja("ligacoes", "Ligações", e, true);
var uj = lj ? kj : jj, vj = lj ? -uj / 2 : 0, wj = lj ? { c: [0, ij, mj], eixo: [1, 0, 0] } : { c: [0, 0, mj] }, xj = vj + nj, yj = vj + uj - nj, zj = (xj + yj) / 2;
var Aj = [[ij * 0.9, xj], [ij * 0.982, xj]];
[xj + 0.04, xj + 0.075, zj - 0.02, zj + 0.015, yj - 0.075, yj - 0.04].forEach(function (Fj) { Aj.push([ij * 0.982, Fj - 0.01], [ij * 0.95, Fj], [ij * 0.982, Fj + 0.01]); });
Aj.push([ij * 0.982, yj], [ij * 0.9, yj]);
T(rj.m, Aj, pj, wj);
T(sj.m, [[ij * 0.9, xj], [ij, xj - nj * 0.2], [ij * 0.9, vj + nj * 0.22], [ij * 0.55, vj + nj * 0.05], [0, vj]], pj, wj);
T(sj.m, [[0, vj + uj], [ij * 0.55, vj + uj - nj * 0.05], [ij * 0.9, vj + uj - nj * 0.22], [ij, yj + nj * 0.2], [ij * 0.9, yj]], pj, wj);
if (lj) {
var Bj = function (Fj, Gj, Hj, Ij, Jj, Kj) { Q(sj.m, { x0: Fj, x1: Gj, y0: Hj, y1: Ij, z0: Jj, z1: Kj, r: 0, rad: 0.004 }, { kv: 0, k: 1 }); };
Bj(uj / 2 - nj * 0.25, uj / 2 + 0.012, ij * 0.82, ij * 1.22, mj - ij * 0.42, mj + ij * 0.42);
[-uj * 0.34, uj * 0.34].forEach(function (Fj) {
T(sj.m, [[ij * 0.98, Fj - 0.016], [ij * 1.004, Fj - 0.012], [ij * 1.004, Fj + 0.012], [ij * 0.98, Fj + 0.016]], pj, wj);
[-1, 1].forEach(function (Gj) { Bj(Fj - 0.012, Fj + 0.012, 0, ij * 0.36, mj + Gj * ij * 0.74 - 0.012, mj + Gj * ij * 0.74 + 0.012); });
Bj(Fj - 0.012, Fj + 0.012, 0, 0.012, mj - ij * 0.74, mj + ij * 0.74);
});
}
var Cj = gj.xa;
[Cj, -Cj].forEach(function (Fj) { T(tj.m, [[0.013, 0], [0.013, 0.03], [0.017, 0.032], [0.017, 0.045]], qj, { c: [Fj, 0, mj], eixo: [0, -1, 0] }); });
if (gj.vs > 0.5 && gj.vh > 0) {
var Dj = ja("valvula-seguranca", "Válvula de segurança (entrada de água fria)", l, true), Ej = gj.vh;
T(Dj.m, [[0.016, 0], [0.016, Ej * 0.3], [0.024, Ej * 0.35], [0.024, Ej * 0.75], [0.016, Ej * 0.8], [0.016, Ej]], qj, { c: [Cj, -Ej, mj], eixo: [0, 1, 0] });
T(Dj.m, [[0.01, 0], [0.01, 0.04]], qj, { c: [Cj, -Ej * 0.55, mj], eixo: [0, 0, 1] });
oj.push(Dj);
}
oj.unshift(rj, sj); oj.push(tj);
return oj;
}
function xi(gj, hj) {
if (gj.ix > 0.5) return wi(gj, hj);
var ij = gj.D, jj = ij / 2, kj = gj.H, lj = gj.Lh > 0 ? gj.Lh : ij, mj = gj.hz > 0.5, nj = [], oj = hj.N + 8;
var pj = ja("corpo", mj ? "Corpo do boiler (horizontal)" : "Corpo do boiler", f), qj = ja("cintas", "Cintas e tampos", k), rj = ja("ligacoes", "Ligações", l, true);
var sj = jj + 0.004, tj = Math.min(jj * 0.18, 0.06);
if (!mj) {
T(pj.m, [[0, 0], [jj * 0.7, 0.004], [jj * 0.96, tj * 0.55], [jj, tj], [jj, kj - tj], [jj * 0.96, kj - tj * 0.55], [jj * 0.7, kj - 0.004], [0, kj]], oj, { c: [0, 0, sj] });
[tj, kj - tj].forEach(function (Aj) { T(qj.m, [[jj * 1.005, Aj - 0.012], [jj * 1.012, Aj - 0.008], [jj * 1.012, Aj + 0.008], [jj * 1.005, Aj + 0.012]], oj, { c: [0, 0, sj], fechado: true }); });
if (gj.gas > 0.5) {
var uj = ja("chamine", "Defletor e saída da chaminé", j);
T(uj.m, [[jj * 0.28, 0], [jj * 0.32, 0.03], [jj * 0.32, 0.08], [jj * 0.2, 0.1], [jj * 0.17, 0.1], [jj * 0.17, 0.22]], hj.n + 6, { c: [0, kj, sj], eixo: [0, 1, 0] });
nj.push(uj);
}
} else {
T(pj.m, [[0, -lj / 2], [jj * 0.7, -lj / 2 + 0.004], [jj * 0.96, -lj / 2 + tj * 0.55], [jj, -lj / 2 + tj], [jj, lj / 2 - tj], [jj * 0.96, lj / 2 - tj * 0.55], [jj * 0.7, lj / 2 - 0.004], [0, lj / 2]], oj, { c: [0, jj, sj], eixo: [1, 0, 0] });
[-lj / 2 + tj, lj / 2 - tj].forEach(function (Aj) { T(qj.m, [[jj * 1.005, Aj - 0.012], [jj * 1.012, Aj - 0.008], [jj * 1.012, Aj + 0.008], [jj * 1.005, Aj + 0.012]], oj, { c: [0, jj, sj], eixo: [1, 0, 0], fechado: true }); });
[-lj / 2 + lj * 0.2, lj / 2 - lj * 0.2].forEach(function (Aj) { Q(qj.m, { x0: Aj - 0.02, x1: Aj + 0.02, y0: jj * 0.2, y1: jj * 1.8, z0: 0, z1: sj * 0.35, r: 0.003, rad: 0.006 }, hj); });
}
var vj = gj.xa, wj = gj.gas > 0.5 && !mj ? kj : 0, xj = gj.gas > 0.5 && !mj ? 1 : -1;
[vj, -vj].forEach(function (Aj) { T(rj.m, [[0.013, 0], [0.013, 0.03], [0.017, 0.032], [0.017, 0.045]], hj.n, { c: [Aj, wj, sj], eixo: [0, xj, 0] }); });
if (gj.vs > 0.5 && gj.vh > 0) {
var yj = ja("valvula-seguranca", "Válvula de segurança (entrada de água fria)", l, true), zj = gj.vh;
T(yj.m, [[0.016, 0], [0.016, zj * 0.3], [0.024, zj * 0.35], [0.024, zj * 0.75], [0.016, zj * 0.8], [0.016, zj]], hj.n, { c: [vj, -zj, sj], eixo: [0, 1, 0] });
T(yj.m, [[0.01, 0], [0.01, 0.04]], hj.n, { c: [vj, -zj * 0.55, sj], eixo: [0, 0, 1] });
nj.push(yj);
}
nj.unshift(pj, qj); nj.push(rj);
return nj;
}
function yi(gj, hj) {
var ij = gj.L, jj = gj.H, kj = gj.P, lj = [], mj = ja("corpo", "Corpo", f), nj = hj.N + 8;
var oj = -jj / 2, pj = -kj / 2, qj = [[pj, oj + 0.03], [pj, jj / 2 - 0.02], [pj + 0.02, jj / 2], [kj / 2 - 0.06, jj / 2], [kj / 2 - 0.012, jj / 2 - 0.03], [kj / 2, jj * 0.1],
[kj / 2 - 0.006, oj + jj * 0.3], [kj / 2 - 0.035, oj + 0.03], [kj / 2 - 0.09, oj], [pj + 0.03, oj + 0.004]];
var rj = Y(X(qj, 3), nj);
function sj(xj, yj) { return rj.map(function (zj) { return [xj, zj[1] * yj, zj[0] * yj + (1 - yj) * 0.0]; }); }
L(mj.m, [sj(-ij / 2, 0.9), sj(-ij / 2 + 0.004, 0.97), sj(-ij / 2 + 0.015, 1), sj(ij / 2 - 0.015, 1), sj(ij / 2 - 0.004, 0.97), sj(ij / 2, 0.9)]);
lj.push(mj);
var tj = ja("saida", "Saída de ar", g), uj = ja("aleta", "Aleta", f);
Q(tj.m, { x0: -ij * 0.44, x1: ij * 0.44, y0: oj + 0.002, y1: oj + 0.012, z0: kj / 2 - 0.1, z1: kj / 2 - 0.035, r: 0.003, rad: 0.01 }, hj);
var vj = Y(X([[kj / 2 - 0.095, oj + 0.004], [kj / 2 - 0.04, oj - 0.006], [kj / 2 - 0.035, oj - 0.002], [kj / 2 - 0.09, oj + 0.008]], 2), 16);
L(uj.m, [-ij * 0.43, -ij * 0.428, ij * 0.428, ij * 0.43].map(function (xj, yj) { var zj = yj === 0 || yj === 3 ? 0.98 : 1; return vj.map(function (Aj) { return [xj, Aj[1], Aj[0] * zj]; }); }));
lj.push(tj, uj);
var wj = ja("visor", "Visor", g);
R(wj.m, { x0: ij * 0.3, x1: ij * 0.38, y0: -jj * 0.02, y1: jj * 0.04, z0: kj / 2 - 0.006, z1: kj / 2 + 0.002, r: 0.002, rad: 0.006 }, hj);
lj.push(wj);
return lj;
}
function zi(gj, hj) {
var ij = gj.L, jj = gj.H, kj = gj.P, lj = [], mj = ja("gabinete", "Gabinete", f), nj = hj.N;
Q(mj.m, { x0: -ij / 2, x1: ij / 2 - 0.004, y0: -jj / 2 + 0.03, y1: jj / 2, z0: -kj / 2 + 0.006, z1: kj / 2 - 0.004, r: 0.008, rad: 0.018 }, hj);
lj.push(mj);
var oj = -ij * 0.12, pj = Math.min(ij * 0.36, jj * 0.42), qj = kj / 2 - 0.004;
var rj = ja("abertura", "Abertura e hélice", g), sj = ja("grade", "Grade do ventilador", j);
T(rj.m, [[pj, 0], [pj, 0.004], [0, 0.004]], nj, { c: [oj, 0, qj - 0.003], eixo: [0, 0, 1] });
T(rj.m, [[pj * 0.16, 0], [pj * 0.16, 0.03], [0, 0.04]], hj.n, { c: [oj, 0, qj - 0.05], eixo: [0, 0, 1] });
for (var tj = 0; tj < 3; tj++) {
var uj = b * tj / 3, vj = Math.cos(uj), wj = Math.sin(uj), xj = Math.cos(uj + 0.9), yj = Math.sin(uj + 0.9);
L(rj.m, [[[oj + vj * pj * 0.15, wj * pj * 0.15, qj - 0.04], [oj + xj * pj * 0.15, yj * pj * 0.15, qj - 0.03], [oj + xj * pj * 0.15, yj * pj * 0.15, qj - 0.026], [oj + vj * pj * 0.15, wj * pj * 0.15, qj - 0.036]],
[[oj + vj * pj * 0.88, wj * pj * 0.88, qj - 0.042], [oj + xj * pj * 0.88, yj * pj * 0.88, qj - 0.022], [oj + xj * pj * 0.88, yj * pj * 0.88, qj - 0.018], [oj + vj * pj * 0.88, wj * pj * 0.88, qj - 0.038]]]);
}
var zj = hj.N > 20 ? 6 : 3;
for (var Aj = 1; Aj <= zj; Aj++) { var Bj = pj * (0.18 + 0.82 * Aj / zj); T(sj.m, [[Bj - 0.004, 0], [Bj, 0], [Bj, 0.008], [Bj - 0.004, 0.008]], nj, { c: [oj, 0, qj], eixo: [0, 0, 1], fechado: true }); }
for (var Cj = 0; Cj < 4; Cj++) { var Dj = b * Cj / 4 + 0.4; W(sj.m, [[oj + Math.cos(Dj) * pj * 0.15, Math.sin(Dj) * pj * 0.15, qj + 0.005], [oj + Math.cos(Dj) * pj, Math.sin(Dj) * pj, qj + 0.005]], 0.003, 5, { rc: 0 }); }
lj.push(rj, sj);
var Ej = ja("tampa-valvulas", "Tampa das válvulas", k), Fj = ja("valvulas", "Válvulas de serviço", l, true);
Q(Ej.m, { x0: ij / 2 - 0.006, x1: ij / 2, y0: -jj / 2 + 0.05, y1: -jj / 2 + jj * 0.55, z0: -kj * 0.2, z1: kj * 0.3, r: 0.002, rad: 0.01 }, hj);
[0, gj.Af || 0.04].forEach(function (Lj, Mj) { T(Fj.m, [[0.011, 0], [0.011, 0.03], [0.014, 0.032], [0.014, 0.045]], hj.n, { c: [ij / 2 - 0.045, -jj / 2 + jj / 4 + Lj, 0], eixo: [1, 0, 0] }); });
var Gj = ja("pes", "Pés", j);
[-1, 1].forEach(function (Lj) { Q(Gj.m, { x0: Lj * ij * 0.35 - 0.04, x1: Lj * ij * 0.35 + 0.04, y0: -jj / 2, y1: -jj / 2 + 0.032, z0: -kj / 2, z1: kj / 2, r: 0.004, rad: 0.008 }, hj); });
var Hj = ja("serpentina", "Serpentina (traseira)", k);
var Ij = hj.N > 20 ? 14 : 6;
for (var Jj = 0; Jj < Ij; Jj++) { var Kj = -jj / 2 + 0.06 + (jj - 0.1) * Jj / (Ij - 1); Q(Hj.m, { x0: -ij / 2 + 0.03, x1: ij / 2 - 0.08, y0: Kj, y1: Kj + 0.006, z0: -kj / 2, z1: -kj / 2 + 0.008, r: 0.001, rad: 0.002 }, { k: 1, kv: 0 }); }
lj.push(Ej, Fj, Gj, Hj);
return lj;
}
function Ai(gj, hj) {
var ij = gj.L, jj = gj.H, kj = gj.P, lj = [], mj = -jj / 2, nj = ja("corpo", "Corpo (acima do forro)", k), oj = ja("painel", "Painel", f);
Q(nj.m, { x0: -ij * 0.43, x1: ij * 0.43, y0: mj + 0.03, y1: jj / 2, z0: -kj * 0.43, z1: kj * 0.43, r: 0.006, rad: 0.02 }, hj);
Q(oj.m, { x0: -ij / 2, x1: ij / 2, y0: mj, y1: mj + 0.034, z0: -kj / 2, z1: kj / 2, r: 0.012, rad: 0.03 }, hj);
lj.push(nj, oj);
var pj = ja("saidas", "Saídas de ar", g), qj = ja("aletas", "Aletas", f), rj = ja("grade", "Grade de retorno", k), sj = ja("linhas", "Grade (frestas)", j);
var tj = ij / 2 - 0.07, uj = kj / 2 - 0.07, vj = 0.05, wj = 0.62, xj = ij > kj * 1.6;
var yj = xj ? [[0, kj / 2 - 0.09, ij * 0.8, 0.07]] : [[0, uj, wj * ij, vj], [0, -uj, wj * ij, vj], [tj, 0, vj, wj * kj], [-tj, 0, vj, wj * kj]];
yj.forEach(function (Gj) {
Q(pj.m, { x0: Gj[0] - Gj[2] / 2, x1: Gj[0] + Gj[2] / 2, y0: mj - 0.001, y1: mj + 0.004, z0: Gj[1] - Gj[3] / 2, z1: Gj[1] + Gj[3] / 2, r: 0, rad: 0.01 }, { k: 2, kv: 0 });
Q(qj.m, { x0: Gj[0] - Gj[2] * 0.47, x1: Gj[0] + Gj[2] * 0.47, y0: mj - 0.006, y1: mj - 0.002, z0: Gj[1] - Gj[3] * 0.47, z1: Gj[1] + Gj[3] * 0.47, r: 0.001, rad: 0.008 }, { k: 2, kv: 1 });
});
var zj = Math.min(ij, kj) * 0.26, Aj = xj ? ij * 0.4 : zj, Bj = xj ? kj * 0.22 : zj, Cj = xj ? -kj * 0.12 : 0;
Q(rj.m, { x0: -Aj, x1: Aj, y0: mj - 0.004, y1: mj + 0.002, z0: Cj - Bj, z1: Cj + Bj, r: 0.002, rad: 0.012 }, hj);
var Dj = hj.N > 20 ? 12 : 5;
for (var Ej = 0; Ej < Dj; Ej++) { var Fj = Cj - Bj * 0.9 + Bj * 1.8 * Ej / (Dj - 1); Q(sj.m, { x0: -Aj * 0.9, x1: Aj * 0.9, y0: mj - 0.0052, y1: mj - 0.0038, z0: Fj - 0.002, z1: Fj + 0.002, r: 0, rad: 0.001 }, { k: 1, kv: 0 }); }
lj.push(pj, qj, rj, sj);
return lj;
}
function Bi(gj, hj) {
var ij = gj.L, jj = gj.H, kj = gj.P, lj = ja("corpo", "Corpo", f), mj = ja("saida", "Saída de ar", g), nj = ja("aleta", "Aleta", f);
Q(lj.m, { x0: -ij / 2, x1: ij / 2, y0: -jj / 2, y1: jj / 2, z0: -kj / 2, z1: kj / 2, r: 0.03, rad: 0.04 }, hj);
R(mj.m, { x0: -ij * 0.42, x1: ij * 0.42, y0: -jj * 0.4, y1: -jj * 0.05, z0: kj / 2 - 0.004, z1: kj / 2 + 0.002, r: 0.002, rad: 0.012 }, hj);
R(nj.m, { x0: -ij * 0.41, x1: ij * 0.41, y0: -jj * 0.3, y1: -jj * 0.16, z0: kj / 2, z1: kj / 2 + 0.008, r: 0.002, rad: 0.006 }, hj);
return [lj, mj, nj];
}
var Ci = "Concreto", Di = "Brita";
function Ei(gj, hj, ij, jj) { L(gj, [hj.map(function (kj) { return [kj[0], ij, kj[1]]; }), hj.map(function (kj) { return [kj[0], jj, kj[1]]; })]); }
function Fi(gj, hj, ij, jj, kj, lj) { T(gj, [[hj, jj], [ij, jj], [ij, kj], [hj, kj]], lj, { c: [0, 0, 0], fechado: true }); }
function Gi(gj, hj, ij, jj, kj) { T(gj, [[hj, ij], [hj, jj]], kj, { c: [0, 0, 0] }); }
function Hi(gj, hj, ij) { Q(gj, { x0: -0.06, x1: 0.06, y0: hj, y1: hj + 0.015, z0: -0.012, z1: 0.012, r: 0.004, rad: 0.006 }, ij); }
function Ii(gj, hj, ij, jj, kj, lj, mj) { Q(gj, { x0: hj, x1: ij, y0: jj, y1: kj, z0: lj, z1: mj, r: 0, rad: 0 }, { k: 1, kv: 0 }); }
function Ji(gj, hj) {
var ij = gj.Di / 2, jj = ij + gj.E, kj = hj.N, lj = -gj.Tt, mj = lj - gj.Hr, nj;
var oj = ja("aneis", "Anéis de concreto", Ci), pj = ja("tampa", "Tampa", Ci), qj = ja("grelha", "Grelha metálica", m), rj = ja("brita", "Envelope de brita", Di);
var sj = Math.min(40, Math.max(1, Math.ceil(gj.Hr / gj.Ha - 1e-6))), tj = gj.Hr / sj;
for (nj = 0; nj < sj; nj++) Fi(oj.m, ij, jj, lj - (nj + 1) * tj + (nj + 1 < sj ? 0.003 : 0), lj - nj * tj, kj);
Gi(pj.m, jj + 0.02, -gj.Tt, 0, kj); Hi(pj.m, 0, hj);
var uj = -gj.Pg;
Fi(qj.m, ij - 0.03, ij - 0.002, uj - 0.03, uj, kj);
for (var vj = -ij + 0.05; vj < ij - 0.04; vj += 0.05) { var wj = Math.sqrt(Math.max(0, (ij - 0.015) * (ij - 0.015) - vj * vj)); if (wj > 0.02) Ii(qj.m, -wj, wj, uj - 0.03, uj, vj - 0.005, vj + 0.005); }
var xj = gj.Lb / 2, yj = 8 * Math.ceil(kj / 8), zj = mj - gj.Hb;
Ei(rj.m, [[-xj, -xj], [xj, -xj], [xj, xj], [-xj, xj]], zj, mj);
function Aj(Oj) { var Pj = Math.cos(Oj), Qj = Math.sin(Oj), Rj = xj / Math.max(Math.abs(Pj), Math.abs(Qj)); return [Pj * Rj, Qj * Rj]; }
function Bj(Oj, Pj) {
var Qj = v(Oj[1], Oj[0]), Rj = v(Oj[2], Oj[0]), Sj = z(Qj, Rj);
if (y(Sj, Pj) < 0) Oj = [Oj[0], Oj[3], Oj[2], Oj[1]];
var Tj = E(rj.m, Oj); rj.m.f.push(Tj, Tj + 1, Tj + 2, Tj, Tj + 2, Tj + 3);
}
for (nj = 0; nj < yj; nj++) {
var Cj = b * nj / yj, Dj = b * (nj + 1) / yj, Ej = Aj(Cj), Fj = Aj(Dj), Gj = Math.cos(Cj), Hj = Math.sin(Cj), Ij = Math.cos(Dj), Jj = Math.sin(Dj), Kj = Math.cos((Cj + Dj) / 2), Lj = Math.sin((Cj + Dj) / 2);
var Mj = [jj * Gj, jj * Hj], Nj = [jj * Ij, jj * Jj];
Bj([[Mj[0], lj, Mj[1]], [Nj[0], lj, Nj[1]], [Fj[0], lj, Fj[1]], [Ej[0], lj, Ej[1]]], [0, 1, 0]);
Bj([[Mj[0], mj, Mj[1]], [Nj[0], mj, Nj[1]], [Fj[0], mj, Fj[1]], [Ej[0], mj, Ej[1]]], [0, -1, 0]);
Bj([[Ej[0], mj, Ej[1]], [Fj[0], mj, Fj[1]], [Fj[0], lj, Fj[1]], [Ej[0], lj, Ej[1]]], [Kj, 0, Lj]);
Bj([[Mj[0], mj, Mj[1]], [Nj[0], mj, Nj[1]], [Nj[0], lj, Nj[1]], [Mj[0], lj, Mj[1]]], [-Kj, 0, -Lj]);
}
return [oj, pj, qj, rj];
}
function Ki(gj, hj) {
var ij = gj.Di / 2, jj = ij + gj.E, kj = hj.N, lj = gj.mat > 0.5, mj = -gj.Tt, nj = mj - gj.H, oj = gj.Db / 2 > jj ? gj.Db / 2 : jj, pj = gj.Dt / 2 > 0.05 ? gj.Dt / 2 : jj;
var qj = ja("corpo", lj ? "Corpo de PRFV" : "Parede", lj ? n : Ci), rj = ja("fundo", "Fundo", lj ? n : Ci), sj = ja("tampa", "Tampa", lj ? n : m);
Fi(qj.m, ij, jj, nj, mj, kj);
Gi(rj.m, oj, nj - gj.Hl, nj, kj);
Gi(sj.m, pj, -gj.Tt, 0, kj); Hi(sj.m, 0, hj);
return [qj, rj, sj];
}
function Li(gj, hj) {
var ij = gj.Li / 2, jj = gj.Wi / 2, kj = gj.E, lj = -gj.Tt, mj = lj - gj.H;
var nj = ja("paredes", "Paredes", Ci), oj = ja("fundo", "Laje de fundo", Ci), pj = ja("tampa", "Tampa", m), qj = [nj, oj, pj];
Ii(nj.m, -ij - kj, -ij, mj, lj, -jj - kj, jj + kj); Ii(nj.m, ij, ij + kj, mj, lj, -jj - kj, jj + kj);
Ii(nj.m, -ij, ij, mj, lj, -jj - kj, -jj); Ii(nj.m, -ij, ij, mj, lj, jj, jj + kj);
Ii(oj.m, -ij - kj, ij + kj, mj - gj.Hl, mj, -jj - kj, jj + kj);
Ii(pj.m, -ij - kj, ij + kj, -gj.Tt, 0, -jj - kj, jj + kj); Hi(pj.m, 0, hj);
if (gj.se > 0.5) { var rj = ja("septo", "Septo", Ci); Ii(rj.m, gj.sx - 0.025, gj.sx + 0.025, -gj.sb, -gj.st, -jj, jj); qj.push(rj); }
if (gj.gr > 0.5) {
var sj = ja("grade", "Grade de barras", m), tj = gj.ga * Math.PI / 180, uj = (gj.H - 0.05) / Math.max(0.2, Math.sin(tj)), vj = mj + 0.02;
for (var wj = -jj + gj.eg / 2; wj <= jj - gj.eg / 2 + 1e-9; wj += gj.eg) W(sj.m, [[gj.gx, vj, wj], [gj.gx - Math.cos(tj) * uj, vj + Math.sin(tj) * uj, wj]], 0.006, 6, { rc: 0 });
qj.push(sj);
}
return qj;
}
function Mi(gj, hj) {
var ij = hj.k, jj = gj.H - gj.Ht, kj = ja("corpo", "Reservatório", n), lj = ja("tampa", "Tampa", n);
function mj(nj, oj) { var pj = Math.max(0, Math.min(1, nj / jj)), qj = (gj.Lb + (gj.Lt - gj.Lb) * pj) / 2 + (oj || 0), rj = (gj.Wb + (gj.Wt - gj.Wb) * pj) / 2 + (oj || 0); return O(nj, 0, 0, qj, rj, gj.Rc * (0.6 + 0.4 * pj) + (oj || 0), ij); }
L(kj.m, [mj(0, -0.012), mj(0.012), mj(jj - 0.03), mj(jj - 0.03, 0.025), mj(jj, 0.025)]);
L(lj.m, [mj(jj, 0.03), mj(jj + Math.min(0.012, gj.Ht * 0.3), 0.03), mj(gj.H, -0.04)]);
return [kj, lj];
}
function Ni(gj, hj) {
var ij = ja("gabinete", "Gabinete", f), jj = ja("bocas", "Bocas de 1\"", l, true), kj = hj.n + 4;
Q(ij.m, { x0: -gj.L / 2, x1: gj.L / 2, y0: 0, y1: gj.H, z0: -gj.Pp / 2, z1: gj.Pp / 2, r: 0.012, rad: 0.02 }, hj);
[-1, 1].forEach(function (lj) { T(jj.m, [[0.0167, 0], [0.0167, 0.035]], kj, { c: [0, gj.H, lj * gj.Pp / 4], eixo: [0, 1, 0] }); });
return [ij, jj];
}
function Oi(gj, hj) {
var ij = gj.la, jj = gj.ld, kj = gj.hj, lj = gj.ff, mj = gj.kk, nj = gj.ll, oj = gj.gg, pj = gj.lb, qj = gj.fb, rj = gj.fc, sj = hj.N, tj, uj;
var vj = -ij / 2, wj = vj + jj, xj = ij / 2, yj = kj * 0.92, zj = kj * 0.95, Aj = gj.ds / 2000 + 0.014, Bj = gj.dr / 2000 + 0.014;
var Cj = vj + oj, Dj = mj - Bj * 1.25, Ej = wj + (xj - wj) * 0.45;
var Fj = ja("base", "Pés", g), Gj = ja("carcaca", "Carcaça (caracol) e bocais", n), Hj = ja("motor", "Motor elétrico", n), Ij = ja("ventilador", "Tampa do ventilador", j);
[wj + rj, wj + rj + qj].forEach(function (Oj) {
Q(Fj.m, { x0: Oj - 0.025, x1: Oj + 0.025, y0: 0, y1: 0.012, z0: -pj / 2, z1: pj / 2, r: 0.002, rad: 0.008 }, hj);
Q(Fj.m, { x0: Oj - 0.02, x1: Oj + 0.02, y0: 0.012, y1: kj - yj * 0.5, z0: -pj * 0.3, z1: pj * 0.3, r: 0.002, rad: 0.006 }, hj);
});
Q(Fj.m, { x0: vj + jj * 0.45 - 0.03, x1: vj + jj * 0.45 + 0.03, y0: 0, y1: 0.012, z0: -pj / 2, z1: pj / 2, r: 0.002, rad: 0.008 }, hj);
Q(Fj.m, { x0: vj + jj * 0.45 - 0.025, x1: vj + jj * 0.45 + 0.025, y0: 0.012, y1: kj - zj * 0.55, z0: -pj * 0.3, z1: pj * 0.3, r: 0.002, rad: 0.006 }, hj);
T(Gj.m, [[zj * 0.35, vj + 0.04], [zj * 0.9, vj + 0.045], [zj, vj + 0.06], [zj, wj - 0.045], [zj * 0.9, wj - 0.03], [zj * 0.55, wj - 0.022]], sj, { c: [0, kj, 0], eixo: [1, 0, 0] });
T(Gj.m, [[Aj * 0.85, vj], [Aj * 1.05, vj + 0.003], [Aj * 1.05, vj + 0.05], [zj * 0.4, vj + 0.06]], sj, { c: [0, kj, 0], eixo: [1, 0, 0] });
T(Gj.m, [[zj * 0.55, wj - 0.025], [zj * 0.62, wj - 0.02], [zj * 0.62, wj], [yj * 0.8, wj]], sj, { c: [0, kj, 0], eixo: [1, 0, 0] });
Q(Gj.m, { x0: vj + 0.05, x1: wj - 0.04, y0: kj + zj * 0.1, y1: kj + zj * 0.95, z0: 0, z1: Dj + Bj, r: 0.01, rad: 0.03 }, hj);
T(Gj.m, [[Bj * 1.25, kj + zj * 0.7], [Bj * 1.1, kj + lj - 0.04], [Bj * 1.2, kj + lj - 0.03], [Bj * 1.2, kj + lj - 0.012], [Bj * 0.9, kj + lj]], sj, { c: [Cj, 0, Dj], eixo: [0, 1, 0] });
[[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (Oj) { T(Gj.m, [[0.007, 0], [0.007, 0.008], [0, 0.009]], 6, { c: [vj + 0.06, kj + Oj[0] * zj * 0.78, Oj[1] * zj * 0.78], eixo: [-1, 0, 0] }); });
var Jj = xj - 0.1 - wj, Kj = [[yj * 0.8, wj], [yj, wj + 0.006], [yj, wj + 0.03]];
for (tj = 1; tj <= 7; tj++) { var Lj = wj + 0.03 + (Jj - 0.03) * tj / 8; Kj.push([yj, Lj - 0.008], [yj * 0.955, Lj - 0.004], [yj * 0.955, Lj + 0.004], [yj, Lj + 0.008]); }
Kj.push([yj, xj - 0.1], [yj * 0.96, xj - 0.09]);
T(Hj.m, Kj, sj, { c: [0, kj, 0], eixo: [1, 0, 0] });
T(Ij.m, [[yj * 0.96, xj - 0.1], [yj * 0.98, xj - 0.095], [yj * 0.98, xj - 0.02], [yj * 0.7, xj - 0.005], [0, xj]], sj, { c: [0, kj, 0], eixo: [1, 0, 0] });
for (uj = 0; uj < 8; uj++) { var Mj = b * uj / 8, Nj = yj * 0.985; W(Ij.m, [[xj - 0.095, kj + Nj * Math.cos(Mj), Nj * Math.sin(Mj)], [xj - 0.02, kj + Nj * Math.cos(Mj), Nj * Math.sin(Mj)]], 0.003, 6, { rc: 0 }); }
Q(Hj.m, { x0: Ej - 0.04, x1: Ej + 0.04, y0: kj - 0.04, y1: kj + 0.045, z0: -(nj - 0.022), z1: -yj * 0.6, r: 0.006, rad: 0.012 }, hj);
T(Hj.m, [[0.012, 0], [0.012, 0.02], [0.008, 0.022]], 8, { c: [Ej, kj, -(nj - 0.022)], eixo: [0, 0, -1] });
return [Fj, Gj, Hj, Ij];
}
function Pi(gj, hj) {
var ij = Math.max(1, Math.min(3, Math.round(gj.n))), jj = Math.pow(gj.V / 3000, 1 / 3), kj = [], lj;
var mj = 2.28 * jj, nj = 1.49 * jj, oj = 1.21 * jj, pj = 2.22 * jj, qj = 1.72 * jj, rj = mj / 2, sj = pj / 2, tj = gj.hb, uj = gj.hj, vj = 0.07, wj = 0.09;
var xj = function (dk) { return dk / 2000 + 0.002; };
var yj = a.HidGeo || (typeof require === "function" ? (function () { try { return require("./biminstgeo.js"); } catch (dk) { return null; } })() : null);
yj = a.HidGeo || yj;
if (!yj || !yj.registro) throw new Error("HidGeo.registro indisponível (js/biminstgeo.js)");
var zj = {};
function Aj(dk, ek, fk, gk) { return zj[dk] || (zj[dk] = ja(dk, ek, fk, gk)); }
function Bj(dk, ek, fk, gk, hk) { W(Aj(dk, ek, fk, true).m, gk, xj(hk), hj.n, { rc: Math.min(0.05, xj(hk) * 3) }); }
function Cj(dk, ek, fk, gk, hk, ik, jk, kk) {
var lk = fk === "valvula_retencao", mk = yj.registro({ centro: hk, dir: ik, comprimento: jk, dn: gk, material: "pvc_soldavel", variante: lk ? "pvc" : "soldavel", acessorio: fk, varMaterial: "pvc_soldavel" },
{ lod: hj.N > 20 ? "medio" : "longe", frente: kk });
(mk.partes || []).forEach(function (nk) {
var ok = dk + "-" + nk.papel, pk = Aj(ok, ek + " (" + nk.papel + ")", Ah[nk.acab || nk.papel] || i, true), qk = pk.m.v.length / 3, rk;
for (rk = 0; rk < nk.malha.pos.length; rk++) pk.m.v.push(nk.malha.pos[rk]);
for (rk = 0; rk < nk.malha.idx.length; rk++) pk.m.f.push(nk.malha.idx[rk] + qk);
});
}
var Dj = Math.floor(ij / 2), Ej = [];
for (lj = 0; lj < Dj; lj++) Ej.push(-(gj.vao / 2 + rj + lj * (2 * rj + gj.gt)));
for (lj = 0; lj < ij - Dj; lj++) Ej.push(gj.vao / 2 + rj + lj * (2 * rj + gj.gt));
Ej.sort(function (dk, ek) { return dk - ek; });
var Fj = pi({ D: mj, H: nj, Hc: oj, Dc: pj, Db: qj, Dt: 0, tipo: 0, mc: 1, aS: 0, aE: gj.dA, a2: 0, g2: 0, aX: 0, gX: 0, yX: 0, aL: 0, gL: 0, yL: 0, lg: gj.lg > 0 ? 1 : 0, dE: gj.dA, dS: gj.dS, dX: gj.dX, dL: gj.dX, rs: 1, yS: bi(gj.dS), cj: 1 }, hj);
Ej.forEach(function (dk, ek) {
Fj.forEach(function (fk) {
var gk = ja("cx" + (ek + 1) + "-" + fk.id, fk.nome + " (caixa " + (ek + 1) + ")", fk.material, fk.acessorio), hk = fk.m.v, ik;
for (ik = 0; ik < hk.length; ik += 3) gk.m.v.push(hk[ik + 2] + dk, hk[ik + 1] + tj, -hk[ik]);
gk.m.f = fk.m.f.slice(); if (fk.m.uv) gk.m.uv = fk.m.uv.slice(); if (fk.marca) gk.marca = fk.marca;
kj.push(gk);
});
});
var Gj = -(rj + gj.db), Hj = Gj + gj.dp, Ij = Hj + gj.la / 2, Jj = rj + 0.5, Kj = tj + uj, Lj = tj + bi(gj.dS), Mj = [], Nj = rj + 0.004 + 0.04 + vj + 0.05 + xj(gj.dX);
Ej.forEach(function (dk) { Mj.push(dk + Nj); });
var Oj = Math.max.apply(null, Mj) + 0.5, Pj = Math.min(Ej[0] - rj, -0.3), Qj = Oj + 0.3;
var Rj = ja("base", "Base de concreto", "Concreto");
Q(Rj.m, { x0: Pj - gj.fo, x1: Qj, y0: 0, y1: tj, z0: Gj - gj.fo - 0.1, z1: Jj + 0.3, r: 0.01, rad: 0.03 }, hj);
kj.push(Rj);
Ej.forEach(function (dk, ek) {
var fk = -(sj + 0.19);
Bj("barr-succao", "Barrilete de sucção", n, [[dk, Lj, fk + 0.002], [dk, Lj, fk - 0.03]], gj.dS);
Cj("vr-succao-" + (ek + 1), "Retenção da sucção " + (ek + 1), "valvula_retencao", gj.dS, [dk, Lj, fk - 0.03 - wj / 2], [0, 0, -1], wj, [0, 1, 0]);
Bj("barr-succao", "Barrilete de sucção", n, [[dk, Lj, fk - 0.03 - wj], [dk, Lj, Gj], [dk, Kj, Gj]], gj.dS);
});
Bj("barr-succao", "Barrilete de sucção", n, [[Ej[0], Kj, Gj], [Ej[Ej.length - 1], Kj, Gj]], gj.dS);
var Sj = Gj + (gj.dp - vj) / 2;
Bj("barr-succao", "Barrilete de sucção", n, [[0, Kj, Gj], [0, Kj, Sj]], gj.dS);
Cj("re-bomba", "Registro de esfera da sucção da bomba", "registro_esfera", gj.dS, [0, Kj, Sj + vj / 2], [0, 0, 1], vj, [0, 1, 0]);
Bj("barr-succao", "Barrilete de sucção", n, [[0, Kj, Sj + vj], [0, Kj, Hj + 0.03]], gj.dS);
var Tj = Oi({ la: gj.la, ld: gj.ld, hj: uj, ff: gj.ff, kk: gj.kk, ll: gj.ll, gg: gj.gg, lb: gj.lb, fb: gj.fb, fc: gj.fc, ds: gj.bs, dr: gj.br }, hj);
Tj.forEach(function (dk) {
var ek = ja("bomba-" + dk.id, dk.nome, dk.material, dk.acessorio), fk = dk.m.v, gk;
for (gk = 0; gk < fk.length; gk += 3) ek.m.v.push(-fk[gk + 2], fk[gk + 1] + tj, fk[gk] + Ij);
ek.m.f = dk.m.f.slice(); kj.push(ek);
});
var Uj = -(gj.kk - (gj.br / 2000 + 0.014) * 1.25), Vj = Hj + gj.gg, Wj = tj + uj + gj.ff, Xj = Wj + 0.12, Yj = Xj + wj + 0.1, Zj = Wj + gj.ha;
Bj("barr-recalque", "Barrilete de recalque", n, [[Uj, Wj - 0.01, Vj], [Uj, Xj, Vj]], gj.dR);
Cj("vr-recalque", "Retenção do recalque", "valvula_retencao", gj.dR, [Uj, Xj + wj / 2, Vj], [0, 1, 0], wj, [1, 0, 0]);
Bj("barr-recalque", "Barrilete de recalque", n, [[Uj, Xj + wj, Vj], [Uj, Yj, Vj]], gj.dR);
Cj("re-recalque", "Registro de esfera do recalque", "registro_esfera", gj.dR, [Uj, Yj + vj / 2, Vj], [0, 1, 0], vj, [1, 0, 0]);
Bj("barr-recalque", "Barrilete de recalque", n, [[Uj, Yj + vj, Vj], [Uj, Zj, Vj]], gj.dR);
var _j = Aj("marca-ar01", "Ponta marcada AR-01 (segue para o reservatório superior)", f, true);
T(_j.m, [[xj(gj.dR) + 0.012, 0], [xj(gj.dR) + 0.012, 0.01], [xj(gj.dR) * 1.5, 0.01], [0, 0.05]], hj.n + 4, { c: [Uj, Zj, Vj], eixo: [0, 1, 0] });
Q(_j.m, { x0: Uj, x1: Uj + 0.11, y0: Zj - 0.05, y1: Zj - 0.005, z0: Vj - 0.002, z1: Vj + 0.002, r: 0.001, rad: 0.004 }, { k: 1, kv: 1 });
kj.push(D("etiqueta-ar01", "AR-01", "#1A1A1A", [Uj + 0.055, Zj - 0.0275, Vj + 0.002], [0, 0, 1], [1, 0, 0], 0.1, 0.04));
var $j = tj + oj * 0.86, ak = sj * 0.97 + 0.06;
Ej.forEach(function (dk, ek) {
Bj("alimentacao", "Alimentação (boia)", n, [[dk, $j, ak - 0.005], [dk, $j, ak + gj.ext]], gj.dA);
if (ek === 0) {
var fk = Aj("marca-alp01", "Entrada marcada ALP-01 (vem do hidrômetro)", f, true);
Q(fk.m, { x0: dk + 0.02, x1: dk + 0.13, y0: $j - 0.025, y1: $j + 0.025, z0: ak + gj.ext - 0.002, z1: ak + gj.ext + 0.002, r: 0.001, rad: 0.004 }, { k: 1, kv: 1 });
T(fk.m, [[xj(gj.dA) + 0.012, 0], [xj(gj.dA) + 0.012, 0.01], [xj(gj.dA) * 0.6, 0.01]], hj.n + 4, { c: [dk, $j, ak + gj.ext - 0.01], eixo: [0, 0, 1] });
kj.push(D("etiqueta-alp01", "ALP-01", "#1A1A1A", [dk + 0.075, $j, ak + gj.ext + 0.002], [0, 0, 1], [1, 0, 0], 0.1, 0.04));
}
});
if (gj.lg > 0) {
var bk = tj + 0.02;
Mj.forEach(function (dk) { Bj("coletor", "Coletor de extravasor e limpeza", j, [[dk, bk, 0], [dk, bk, Jj]], gj.dX); });
Bj("coletor", "Coletor de extravasor e limpeza", j, [[Mj[0], bk, Jj], [Oj, bk, Jj], [Oj, tj + 0.005, Jj]], gj.dX);
}
var ck = dh({ D: 0.15, H: Math.min(tj, 0.1), quadrado: 1 }, hj);
ck.forEach(function (dk) {
var ek = ja("ralo-" + dk.id, "Ralo de coleta (" + dk.nome + ")", dk.material, true), fk = dk.m.v, gk;
for (gk = 0; gk < fk.length; gk += 3) ek.m.v.push(fk[gk] + Oj, fk[gk + 1] + tj, fk[gk + 2] + Jj);
ek.m.f = dk.m.f.slice(); if (dk.m.uv) ek.m.uv = dk.m.uv.slice(); kj.push(ek);
});
Object.keys(zj).forEach(function (dk) { kj.push(zj[dk]); });
kj.forEach(function (dk) { var ek = dk.m.v, fk; for (fk = 0; fk < ek.length; fk += 3) { ek[fk] = -ek[fk]; ek[fk + 2] = -ek[fk + 2]; } });
return kj;
}
function Qi(gj, hj) {
var ij = t(Math.round(gj.nAF), 1, 24), jj = t(Math.round(gj.nAQ), 1, 16), kj = t(Math.round(gj.n), 1, 3), lj = [], mj;
var nj = Math.pow(gj.Vc / 3000, 1 / 3), oj = Math.pow(gj.Vb / 800, 1 / 3);
var pj = 2.28 * nj, qj = 1.49 * nj, rj = 1.21 * nj, sj = 2.22 * nj, tj = 1.72 * nj, uj = pj / 2, vj = sj / 2;
var wj = 0.88 * oj, xj = 1.95 * oj, yj = wj / 2, zj = gj.hs, Aj = gj.he, Bj = gj.hj, Cj = 0.07;
var Dj = function (Rk) { return Rk / 2000 + 0.002; };
var Ej = a.HidGeo || (typeof require === "function" ? (function () { try { return require("./biminstgeo.js"); } catch (Rk) { return null; } })() : null);
Ej = a.HidGeo || Ej;
if (!Ej || !Ej.registro) throw new Error("HidGeo.registro indisponível (js/biminstgeo.js)");
var Fj = {}, Gj = hj.N > 20 ? "medio" : "longe";
function Hj(Rk, Sk, Tk, Uk) { return Fj[Rk] || (Fj[Rk] = ja(Rk, Sk, Tk, Uk)); }
function Ij(Rk, Sk, Tk, Uk, Vk) { W(Hj(Rk, Sk, Tk, true).m, Uk, Dj(Vk), hj.n, { rc: Math.min(0.05, Dj(Vk) * 3) }); }
function Jj(Rk, Sk, Tk, Uk, Vk, Wk, Xk, Yk, Zk) {
var _k = Ej.registro({ centro: Wk, dir: Xk, comprimento: Cj, dn: Vk, material: Zk || "pvc_soldavel", variante: "soldavel", acessorio: Uk, varMaterial: "pvc_soldavel" }, { lod: Gj, frente: Yk });
(_k.partes || []).forEach(function ($k) {
var al = Rk + "-" + $k.papel, bl = Hj(al, Sk + " (" + $k.papel + ")", Tk, true), cl = bl.m.v.length / 3, dl;
for (dl = 0; dl < $k.malha.pos.length; dl++) bl.m.v.push($k.malha.pos[dl]);
for (dl = 0; dl < $k.malha.idx.length; dl++) bl.m.f.push($k.malha.idx[dl] + cl);
});
}
var Kj = -gj.db, Lj = Aj + bi(gj.dS), Mj = gj.gg, Nj = gj.la, Oj = Nj / 2 - Mj;
var Pj = gj.br / 2000 + 0.014, Qj = gj.kk - Pj * 1.25, Rj = gj.pr > 0.5, Sj = Rj ? Kj + Qj : Kj;
var Tj = Kj - vj - 0.49, Uj = -gj.dc, Vj = [];
for (mj = 0; mj < kj; mj++) Vj.push(Uj - 0.1 - uj - mj * (2 * uj + gj.gt));
var Wj = gj.xb, Xj = zj + yj, Yj = Wj - xj / 2, Zj = Wj + xj / 2, _j = Wj + 0.3 * xj, $j = _j + (jj - 1) * gj.pa, ak = gj.eb;
var bk = gj.haf, ck = gj.haq, dk = gj.sa, ek = Math.max($j + 0.2, Zj + 0.3), fk = 0.15 + (ij - 1) * gj.pa;
var gk = pi({ D: pj, H: qj, Hc: rj, Dc: sj, Db: tj, Dt: 0, tipo: 0, mc: 1, aS: 0, aE: gj.dA, a2: 0, g2: 0, aX: 0, gX: 0, yX: 0, aL: 0, gL: 0, yL: 0, lg: gj.lg > 0 ? 1 : 0, dE: gj.dA, dS: gj.dS, dX: gj.dX, dL: gj.dX, rs: 1, yS: bi(gj.dS), cj: 1 }, hj);
Vj.forEach(function (Rk, Sk) {
gk.forEach(function (Tk) {
var Uk = ja("cx" + (Sk + 1) + "-" + Tk.id, Tk.nome + " (caixa " + (Sk + 1) + ")", Tk.material, Tk.acessorio), Vk = Tk.m.v, Wk;
for (Wk = 0; Wk < Vk.length; Wk += 3) Uk.m.v.push(-Vk[Wk + 2] + Rk, Vk[Wk + 1] + Aj, Vk[Wk] + Tj);
Uk.m.f = Tk.m.f.slice(); if (Tk.m.uv) Uk.m.uv = Tk.m.uv.slice(); if (Tk.marca) Uk.marca = Tk.marca;
lj.push(Uk);
});
});
var hk = Vj[kj - 1] - uj - 0.1, ik = Uj, jk = Tj - vj - 0.6, kk = Tj + vj + 0.25, lk = ja("estrado", "Estrado de madeira", "Madeira"), mk = Aj - 0.03, nk = mk - 0.1, ok;
var pk = Math.max(3, Math.ceil((ik - hk) / 0.9) + 1), qk = [jk + 0.05, (jk + kk) / 2, kk - 0.05], rk = { k: 1, kv: 1 };
for (ok = 0; ok < pk; ok++) {
var sk = hk + 0.05 + (ik - hk - 0.1) * ok / (pk - 1);
qk.forEach(function (Rk) { Q(lk.m, { x0: sk - 0.05, x1: sk + 0.05, y0: 0, y1: nk, z0: Rk - 0.05, z1: Rk + 0.05, r: 0, rad: 0.002 }, rk); });
}
qk.forEach(function (Rk) { Q(lk.m, { x0: hk, x1: ik, y0: nk, y1: mk, z0: Rk - 0.05, z1: Rk + 0.05, r: 0, rad: 0.002 }, rk); });
var tk = Math.floor((ik - hk) / 0.16);
for (ok = 0; ok < tk; ok++) { var uk = hk + 0.08 + ok * 0.16; Q(lk.m, { x0: uk - 0.07, x1: uk + 0.07, y0: mk, y1: Aj, z0: jk, z1: kk, r: 0, rad: 0.002 }, rk); }
lj.push(lk);
Vj.forEach(function (Rk) { Ij("barr-succao", "Barrilete de sucção", n, [[Rk, Lj, Tj + vj + 0.19 + 0.002], [Rk, Lj, Kj]], gj.dS); });
var vk = Uj + 0.3;
if (Rj) Ij("barr-succao", "Barrilete de sucção", n, [[Vj[kj - 1], Lj, Kj], [vk, Lj, Kj], [vk, Bj, Kj], [-Mj, Bj, Kj]], gj.dS);
else Ij("barr-succao", "Barrilete de sucção", n, [[Vj[kj - 1], Lj, Kj], [0, Lj, Kj]], gj.dS);
var wk = Lj, xk = Bj + gj.ff;
if (Rj) {
var yk = Oi({ la: Nj, ld: gj.ld, hj: Bj, ff: gj.ff, kk: gj.kk, ll: gj.ll, gg: Mj, lb: gj.lb, fb: gj.fb, fc: gj.fc, ds: gj.bs, dr: gj.br }, hj);
yk.forEach(function (Rk) {
var Sk = ja("bomba-" + Rk.id, "Pressurizador (" + Rk.nome + ")", Rk.material, Rk.acessorio), Tk = Rk.m.v, Uk;
for (Uk = 0; Uk < Tk.length; Uk += 3) Sk.m.v.push(Tk[Uk] + Oj, Tk[Uk + 1], Tk[Uk + 2] + Kj);
Sk.m.f = Rk.m.f.slice(); lj.push(Sk);
});
wk = xk - 0.01;
var zk = Kj - 0.6, Ak = 0.15, Bk = 0.55, Ck = ja("vaso", "Vaso de expansão", n);
T(Ck.m, [[0, 0.06], [Ak * 0.6, 0.06], [Ak * 0.97, 0.11], [Ak, 0.2], [Ak, Bk - 0.12], [Ak * 0.9, Bk - 0.04], [Ak * 0.4, Bk], [0, Bk]], hj.N + 8, { c: [0, 0, zk] });
[0, 1, 2].forEach(function (Rk) { var Sk = b * Rk / 3, Tk = Ak * 0.8 * Math.cos(Sk), Uk = zk + Ak * 0.8 * Math.sin(Sk); Q(Ck.m, { x0: Tk - 0.015, x1: Tk + 0.015, y0: 0, y1: 0.1, z0: Uk - 0.015, z1: Uk + 0.015, r: 0, rad: 0.002 }, rk); });
lj.push(Ck);
Ij("lig-vaso", "Ligação do vaso de expansão", n, [[0, 0.8, Sj], [0, 0.8, zk], [0, Bk + 0.04, zk]], gj.dV);
}
var Dk = ja("boiler-corpo", "Boiler de alta pressão (corpo)", "equipamento verde"), Ek = ja("boiler-pes", "Boiler: pés e cintas", j), Fk = ja("boiler-bocais", "Boiler: bocais", l, true), Gk = Math.min(yj * 0.3, 0.14), Hk = hj.N + 8;
var Ik = [[Dj(gj.dQ), 0], [Dj(gj.dQ) + 0.012, 0.01], [Dj(gj.dQ) + 0.012, 0.04], [Dj(gj.dQ), 0.05]];
T(Dk.m, [[0, -xj / 2], [yj * 0.5, -xj / 2 + 0.012], [yj * 0.82, -xj / 2 + Gk * 0.4], [yj * 0.96, -xj / 2 + Gk * 0.75], [yj, -xj / 2 + Gk], [yj, xj / 2 - Gk], [yj * 0.96, xj / 2 - Gk * 0.75], [yj * 0.82, xj / 2 - Gk * 0.4], [yj * 0.5, xj / 2 - 0.012], [0, xj / 2]], Hk, { c: [Wj, Xj, Kj], eixo: [1, 0, 0] });
[-0.3, 0.3].forEach(function (Rk) {
var Sk = Wj + Rk * xj;
T(Ek.m, [[yj * 1.004, -0.03], [yj * 1.014, -0.02], [yj * 1.014, 0.02], [yj * 1.004, 0.03]], Hk, { c: [Sk, Xj, Kj], eixo: [1, 0, 0], fechado: true });
Q(Ek.m, { x0: Sk - 0.07, x1: Sk + 0.07, y0: 0, y1: zj, z0: Kj - yj * 0.85, z1: Kj + yj * 0.85, r: 0.004, rad: 0.01 }, hj);
Q(Ek.m, { x0: Sk - 0.09, x1: Sk + 0.09, y0: 0, y1: 0.012, z0: Kj - yj * 0.95, z1: Kj + yj * 0.95, r: 0.002, rad: 0.006 }, hj);
});
T(Fk.m, Ik, hj.n, { c: [_j, Xj + yj - 0.01, Kj], eixo: [0, 1, 0] });
T(Fk.m, Ik, hj.n, { c: [Yj - 0.05, Xj, Kj], eixo: [1, 0, 0] });
T(Fk.m, Ik, hj.n, { c: [Zj, Xj, Kj], eixo: [1, 0, 0] });
lj.push(Dk, Ek, Fk);
lj.push(D("etiqueta-boiler", "BOILER " + Math.round(gj.Vb) + " L", "#F2F2F2", [Wj, Xj, Kj + yj + 0.0003], [0, 0, 1], [1, 0, 0], 0.4, 0.08));
Ij("barr-af", "Barrilete de água fria", n, [[0, wk, Sj], [0, bk, Sj], [0, bk, 0], [fk + 0.1, bk, 0]], gj.dAF);
var Jk = Sj === Kj ? [[0, Xj, Kj]] : [[0, Xj, Sj], [0, Xj, Kj]], Kk = Yj - 0.45;
Ij("ramal-boiler", "Ramal de água fria ao boiler", n, Jk.concat([[Kk - Cj / 2, Xj, Kj]]), gj.dQ);
Jj("re-boiler", "Registro de esfera do boiler", n, "registro_esfera", gj.dQ, [Kk, Xj, Kj], [1, 0, 0], [0, 1, 0]);
Ij("ramal-boiler", "Ramal de água fria ao boiler", n, [[Kk + Cj / 2, Xj, Kj], [Yj - 0.05, Xj, Kj]], gj.dQ);
Ij("barr-aq", "Barrilete de água quente", "Vermelho", [[_j, Xj + yj + 0.03, Kj], [_j, ck, Kj], [_j, ck, ak], [$j + 0.1, ck, ak]], gj.dAQ);
Ij("recirc", "Recirculação", "Polietileno amarelo", [[$j + 0.1, ck, ak], [ek, ck, ak], [ek, Xj, ak], [ek, Xj, Kj], [Zj + 0.05, Xj, Kj]], gj.dQ);
function Lk(Rk, Sk, Tk, Uk, Vk, Wk, Xk, Yk, Zk) {
var _k = Dj(Wk), $k = Uk + 0.12, al = Uk + dk, bl = Rk.toLowerCase() + "-" + Sk, cl = Rk + "-" + Sk, dl = "saidas-" + Rk.toLowerCase(), el = "Saídas de " + (Rk === "AF" ? "água fria" : "água quente");
Ij(dl, el, Xk, [[Tk, Uk, Vk], [Tk, $k - Cj / 2, Vk]], Wk);
Jj("reg-" + bl, "Registro da saída " + cl, Xk, "registro_esfera", Wk, [Tk, $k, Vk], [0, 1, 0], [1, 0, 0], Zk);
Ij(dl, el, Xk, [[Tk, $k + Cj / 2, Vk], [Tk, al, Vk]], Wk);
var fl = Hj("pontas-" + Rk.toLowerCase(), "Pontas das saídas " + Rk, f, true);
T(fl.m, [[_k + 0.012, 0], [_k + 0.012, 0.01], [_k * 1.4, 0.01], [_k * 0.6, 0.05]], hj.n + 4, { c: [Tk, al - 0.02, Vk], eixo: [0, 1, 0] });
var gl = Hj("placas-" + Rk.toLowerCase(), "Placas de numeração " + Rk, f, true), hl = $k + 0.17;
Q(gl.m, { x0: Tk - 0.055, x1: Tk + 0.055, y0: hl - 0.02, y1: hl + 0.02, z0: Vk + _k + 0.004, z1: Vk + _k + 0.008, r: 0, rad: 0.002 }, rk);
lj.push(D("etiqueta-" + bl, cl, Yk, [Tk, hl, Vk + _k + 0.008], [0, 0, 1], [1, 0, 0], 0.1, 0.04));
}
for (mj = 1; mj <= ij; mj++) Lk("AF", mj, 0.15 + (mj - 1) * gj.pa, bk, 0, gj.dsAF, n, "#0B3D91", "pvc_soldavel");
for (mj = 1; mj <= jj; mj++) Lk("AQ", mj, _j + (mj - 1) * gj.pa, ck, ak, gj.dsAQ, "Vermelho", "#8B0000", "cpvc");
var Mk = Aj + rj * 0.86, Nk = Tj - (vj * 0.97 + 0.06), Ok = uj + 0.004 + 0.04 + Cj + 0.05 + Dj(gj.dX);
Vj.forEach(function (Rk) { Ij("alimentacao", "Alimentação (boia)", n, [[Rk, Mk, Nk + 0.005], [Rk, Mk, Nk - gj.ext]], gj.dA); });
if (gj.lg > 0) {
var Pk = Aj + 0.02, Qk = Tj - vj - 0.5;
Vj.forEach(function (Rk) { Ij("coletor", "Coletor de extravasor e limpeza", j, [[Rk - Ok, Pk, Tj], [Rk - Ok, Pk, Qk]], gj.dX); });
Ij("coletor", "Coletor de extravasor e limpeza", j, [[Vj[0] - Ok, Pk, Qk], [Vj[kj - 1] - Ok - 0.3, Pk, Qk]], gj.dX);
}
Object.keys(Fj).forEach(function (Rk) { lj.push(Fj[Rk]); });
return lj;
}
function Ri(gj, hj) {
var ij = gj.pa, jj = gj.pw, kj = gj.pr, lj = gj.pq, mj = [], nj = ja("porca", "Porca sextavada", j), oj = hj.N >= 32 ? 24 : (hj.N >= 20 ? 12 : 6), pj = 0.93, qj = (1 - pj) * ij / Math.cos(Math.PI / 6) * 0.58;
function rj(tj, uj) { var vj = [], wj; for (wj = 0; wj < oj; wj++) { var xj = b * wj / oj, yj = uj * ij / Math.cos(((xj * 180 / Math.PI) % 60 - 30) * Math.PI / 180); vj.push([tj, yj * Math.cos(xj), yj * Math.sin(xj)]); } return vj; }
function sj(tj, uj) { var vj = [], wj; for (wj = 0; wj < oj; wj++) { var xj = b * wj / oj; vj.push([tj, uj * Math.cos(xj), uj * Math.sin(xj)]); } return vj; }
L(nj.m, [M(sj(-jj, kj)), M(rj(-jj, pj), true), M(rj(-jj + qj, 1), true), M(rj(jj - qj, 1), true), M(rj(jj, pj), true), M(sj(jj, kj), true), M(sj(0, lj)), M(sj(-jj, kj))], { fechado: true });
mj.push(nj);
return mj;
}
var Si = {
bacia_caixa: function (gj, hj) { return La(gj, hj, true); },
bacia_valvula: function (gj, hj) { return La(gj, hj, false); },
lavatorio: Za, cuba: hb, pia: zb, tanque: nb, mictorio: rb,
chuveiro: Db, ducha_higienica: Nb, torneira: Hg, misturador: Jg, registro: Lg,
valvula_descarga: Mg, caixa_descarga_embutida: Rg, caixa_sifonada: Zg, ralo: dh, ralo_linear: ch, caixa_cil: xh,
caixa_gordura: Yh, caixa_inspecao: _h, registro_tubo: Bh,
reservatorio: pi, bomba: qi, aquecedor: ui, boiler: xi, base_caixa: vi,
hiwall: yi, condensadora: zi, cassete: Ai, pisoteto: Bi,
sumidouro_aneis: Ji, camara_cil: Ki, camara_ret: Li, reservatorio_ret: Mi, pressurizador: Ni, ducha_zagonel: ri, boia: ti,
porca_sextavada: Ri, motobomba_bc: Oi, casa_reservatorios: Pi, central_agua: Qi,
grelha_tg: kh, porta_grelha_tg: lh, ralo_tg: oh, girafacil_tg: qh, antiespuma_tg: rh,
anti_infiltracao_tg: sh, luva_fix_tg: th, prolongamento_tg: uh, adaptador_linear_tg: vh, alavanca_registro: wh
};
var Ti = {
bacia_caixa: 7000, bacia_valvula: 6800, lavatorio: 7000, cuba: 7000, pia: 7000, tanque: 5500 , mictorio: 4000 ,
chuveiro: 3200, ducha_higienica: 3800, torneira: 2000, misturador: 3200, registro: 7500, valvula_descarga: 5600, caixa_descarga_embutida: 1400,
caixa_sifonada: 4200, ralo: 2200, ralo_linear: 7500, caixa_cil: 2300, caixa_gordura: 14000, caixa_inspecao: 14000, registro_tubo: 5000, reservatorio: 26500, bomba: 6000, aquecedor: 1350, boiler: 2600, base_caixa: 9000,
hiwall: 1400, condensadora: 4200, cassete: 2150, pisoteto: 1100,
sumidouro_aneis: 3000, camara_cil: 900, camara_ret: 1500, reservatorio_ret: 400, pressurizador: 600, ducha_zagonel: 6000, boia: 7600,
porca_sextavada: 600, motobomba_bc: 7000, casa_reservatorios: 60000, central_agua: 102000,
grelha_tg: 5000, porta_grelha_tg: 1800, ralo_tg: 7800, girafacil_tg: 12000, antiespuma_tg: 5000, anti_infiltracao_tg: 5000, luva_fix_tg: 2500, prolongamento_tg: 1300, adaptador_linear_tg: 2900, alavanca_registro: 700
};
var Ui = ["L", "C", "Hb", "Ht", "Pc", "W", "P", "Hc", "H", "D", "E", "Rc", "Ft", "Gt", "Cx", "Cz", "Dn", "DN",
"Ha", "Hr", "eg", "Di", "Li", "Wi", "Lb", "Wb", "Lt", "Wt", "Pp"];
var Vi = { eg: 0.005 };
var Wi = { reservatorio: ["Hc"] };
var Xi = ["lado", "ct", "esp", "aba", "boca", "ext", "alt", "diam", "larg", "disco"];
function Yi(gj) {
var hj = gj.v, ij = [], jj, kj;
for (kj = 0; kj < hj.length; kj++) hj[kj] = Math.round(hj[kj] * 1e6) / 1e6;
for (kj = 0; kj + 2 < gj.f.length; kj += 3) {
var lj = gj.f[kj] * 3, mj = gj.f[kj + 1] * 3, nj = gj.f[kj + 2] * 3;
var oj = hj[mj] - hj[lj], pj = hj[mj + 1] - hj[lj + 1], qj = hj[mj + 2] - hj[lj + 2], rj = hj[nj] - hj[lj], sj = hj[nj + 1] - hj[lj + 1], tj = hj[nj + 2] - hj[lj + 2];
var uj = pj * tj - qj * sj, vj = qj * rj - oj * tj, wj = oj * sj - pj * rj;
if (uj * uj + vj * vj + wj * wj > 1e-22) ij.push(gj.f[kj], gj.f[kj + 1], gj.f[kj + 2]);
}
gj.f = ij;
jj = I(gj, 0);
return jj;
}
function Zi(gj, hj) { var ij = Kh(); if (ij && ij.oclusao) ij.sombrear(gj, hj, Ih); }
function _i(gj, hj, ij) {
var jj = Si[gj];
if (!jj) return { ok: false, erros: ["gerador de forma \"" + gj + "\" não existe"], partes: [] };
var kj = r[Math.max(0, Math.min(r.length - 1, (ij && ij.nivel) || 0))], lj = [];
Object.keys(hj || {}).forEach(function (pj) { if (pj !== "cod" && pj !== "pedra" && pj !== "pedraOutra" && (typeof hj[pj] !== "number" || !isFinite(hj[pj]))) lj.push("parâmetro " + pj + " não é número"); });
Object.keys(hj || {}).forEach(function (pj) { if ((Ui.indexOf(pj) >= 0 || (/_tg$/.test(gj) && Xi.indexOf(pj) >= 0)) && (Wi[gj] || []).indexOf(pj) < 0 && !(hj[pj] > 0)) lj.push("cota " + pj + " ≤ 0 (" + hj[pj] + ")"); });
Object.keys(Vi).forEach(function (pj) { if (hj && typeof hj[pj] === "number" && hj[pj] < Vi[pj]) lj.push("cota " + pj + " < " + Vi[pj] + " (" + hj[pj] + ")"); });
if (lj.length) return { ok: false, erros: lj, partes: [] };
var mj;
try { mj = jj(hj, kj); } catch (pj) { return { ok: false, erros: ["gerador \"" + gj + "\": " + pj.message], partes: [] }; }
var nj = [];
mj.forEach(function (pj) {
if (!pj.m.f.length) return;
var qj = Yi(pj.m), rj = pj.m.v.some(function (tj) { return !isFinite(tj); });
if (rj) { lj.push("parte " + pj.id + ": vértice não finito (cota fora do esperado?)"); return; }
var sj = { id: pj.id, nome: pj.nome, material: pj.material, acessorio: pj.acessorio, v: pj.m.v, f: pj.m.f, volume: qj }; if (pj.luz) sj.luz = pj.luz; if (pj.semSombra) sj.semSombra = true;
if (pj.marca && pj.m.uv && pj.m.uv.length === pj.m.v.length / 3 * 2) { sj.marca = pj.marca; sj.uv = pj.m.uv; }
nj.push(sj);
});
if (!lj.length && mj.some(function (pj) { return pj.foto; })) Zi((ij && ij.nivel) || 0, nj);
var oj = { ok: !lj.length, erros: lj, partes: nj };
if (oj.ok && !(ij && ij.nivel) && $i[gj] && (hj.des > 0 || hj.pd > 0.5)) oj.caixaTracado = aj(jj, hj, kj);
return oj;
}
var $i = { bacia_caixa: 1, bacia_valvula: 1, lavatorio: 1, cuba: 1, pia: 1, tanque: 1, mictorio: 1 };
function aj(gj, hj, ij) {
var jj = {}, kj = { x0: 1e9, y0: 1e9, z0: 1e9, x1: -1e9, y1: -1e9, z1: -1e9 };
if (gj === hb && !(hj.parede > 0.5) && hj.Dp > hj.P / 2) {
var lj = Math.round(hj.modelo) === 1, mj = u(hj.Ed, 0) / 2, nj = lj ? Math.max(-hj.P / 2 - 0.05, -hj.Dp + 0.03) : -hj.P / 2 + Math.min(0.08, hj.P * 0.2);
kj = { x0: Math.min(-mj, hj.quente > 0.5 ? -hj.Af / 2 : 0), x1: Math.max(mj, hj.Af / 2), y0: -hj.Ab - mj, y1: lj ? 0 : hj.Hc * (Math.round(hj.modelo) === 2 ? 0.45 : 1), z0: nj - mj, z1: nj + mj };
} Object.keys(hj).forEach(function (oj) { jj[oj] = hj[oj]; }); jj.des = 0; jj.colDes = 0; jj.pd = 0;
try { gj(jj, ij).forEach(function (oj) { if (!oj.m.f.length) return; Yi(oj.m); var pj = oj.m.v, qj; for (qj = 0; qj < pj.length; qj += 3) { kj.x0 = Math.min(kj.x0, pj[qj]); kj.x1 = Math.max(kj.x1, pj[qj]); kj.y0 = Math.min(kj.y0, pj[qj + 1]); kj.y1 = Math.max(kj.y1, pj[qj + 1]); kj.z0 = Math.min(kj.z0, pj[qj + 2]); kj.z1 = Math.max(kj.z1, pj[qj + 2]); } }); } catch (oj) { return null; }
return kj.x1 > kj.x0 ? kj : null;
}
function bj(gj) { return !!Si[gj]; }
var cj = {};
function dj(gj, hj, ij) {
if (typeof hj !== "function" || (Si[gj] && !cj[gj])) return false;
Si[gj] = hj; Ti[gj] = ij; cj[gj] = 1; return true;
}
function ej() { return Object.keys(Si); }
var fj = { gerar: _i, cotaFuro: bi, cotaEntrada: ci, cotaEntradaTanque: di, cotasAdaptador: ai, existe: bj, nomes: ej, acrescentar: dj, ORCAMENTO: Ti, acabHydra: Og, HYDRA: Ng, NIVEIS: r.length,
_f: { CXF: mi, caixaFortlev: oi, loft: L, torno: T, tubo: W, caixaR: Q, chaikin: X, anelSup: N, anelRR: O, Malha: C, volume: function (gj) { return I(gj, 0); } } };
a.HidLouca = fj;
if (typeof module !== "undefined" && module.exports) module.exports = fj;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
