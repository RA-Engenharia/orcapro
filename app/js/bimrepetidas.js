/*RA:72f42d28568d6d040bd081172bb46869:f17d985100b397ce4d21a2af74047fda*/
(function (a) {
"use strict";
var b = 0, c = typeof WeakMap !== "undefined" ? new WeakMap() : null;
function d(k) { if (!k) return 0; var l = c.get(k); if (!l) { l = ++b; c.set(k, l); } return l; }
function e(k) {
if (!k || !k.attributes || !k.attributes.position || (k.groups && k.groups.length) || (k.morphAttributes && k.morphAttributes.position)) return null;
var l = k.drawRange; if (l && l.count === 0) return ""; if (l && (l.start !== 0 || l.count !== Infinity)) return null;
var m = d(k.index && k.index.array) + "", n;
for (n in k.attributes) { var o = k.attributes[n]; if (!o.array || o.isInterleavedBufferAttribute || o.isInstancedBufferAttribute) return null; m += "|" + n + ":" + d(o.array) + "." + (o.normalized ? 1 : 0); }
return m;
}
function f(k, l, m, n, o, p) {
var q = l[0] * m + l[4] * n + l[8] * o + l[12], r = l[1] * m + l[5] * n + l[9] * o + l[13], s = l[2] * m + l[6] * n + l[10] * o + l[14];
var t = Math.sqrt(Math.max(l[0] * l[0] + l[1] * l[1] + l[2] * l[2], l[4] * l[4] + l[5] * l[5] + l[6] * l[6], l[8] * l[8] + l[9] * l[9] + l[10] * l[10])), u = -p * t;
for (var v = 0; v < 24; v += 4) if (k[v] * q + k[v + 1] * r + k[v + 2] * s + k[v + 3] < u) return false;
return true;
}
function g(k) { return k[0] * (k[5] * k[10] - k[6] * k[9]) - k[4] * (k[1] * k[10] - k[2] * k[9]) + k[8] * (k[1] * k[6] - k[2] * k[5]) < 0; }
function h(k, l, m, n, o) {
for (var p = 0; p < 12; p++) k[l + p] = m[p];
k[l + 12] = m[12] - n[0]; k[l + 13] = m[13] - n[1]; k[l + 14] = m[14] - n[2]; k[l + 15] = m[15];
if (o) { k[l] = -k[l]; k[l + 4] = -k[l + 4]; k[l + 8] = -k[l + 8]; k[l + 12] = -k[l + 12]; }
}
function i(k) {
var l = new k.Group(), m = {}, n = {}, o = new WeakMap(), p = new WeakMap(), q, r = new k.Frustum(), s = new k.Matrix4(), t = new Float64Array(24);
l.userData.agregado = true; l.name = "repetidas";
function u(A, B) {
var C = n[A]; if (C) return C;
var D, E, F = new k.BufferGeometry();
for (D in B.attributes) { E = B.attributes[D]; F.setAttribute(D, new k.BufferAttribute(E.array, E.itemSize, E.normalized)); }
if (B.index) F.setIndex(new k.BufferAttribute(B.index.array, 1));
return (n[A] = { g: F, uso: 0 });
}
function v(A, B) {
var C = Math.max(8, B + (B >> 2)), D = new k.InstancedMesh(A.forma.g, A.mat, C);
D.instanceMatrix.setUsage(k.DynamicDrawUsage); D.frustumCulled = false; D.matrixAutoUpdate = false; D.raycast = function () {};
D.castShadow = A.cs; D.receiveShadow = A.rs; D.renderOrder = A.ro; D.layers.set(0);
D.userData.agregado = true; D.userData.repetidas = true;
if (A.im) { l.remove(A.im); A.im.dispose(); }
A.im = D; A.cap = C; l.add(D);
}
function w(A, B, C, D) {
var E, F, G, H, I, J, K = !D, L = 0;
if (D) {
D.updateMatrixWorld(); s.multiplyMatrices(D.projectionMatrix, D.matrixWorldInverse); l.updateWorldMatrix(true, false); s.multiply(l.matrixWorld);
r.setFromProjectionMatrix(s); for (E = 0; E < 6; E++) { var M = r.planes[E]; t[E * 4] = M.normal.x; t[E * 4 + 1] = M.normal.y; t[E * 4 + 2] = M.normal.z; t[E * 4 + 3] = M.constant; }
}
for (F in m) { m[F].dentro.length = 0; m[F].fora.length = 0; }
for (E = 0; E < A.length; E++) {
H = A[E]; var N = C(H); if (N === null) continue;
var O = H.geometry, P = o.get(O);
if (!P || P.po !== O.attributes.position || P.uv !== O.attributes.uv || P.ix !== O.index) { P = { po: O.attributes.position, uv: O.attributes.uv, ix: O.index, k: e(O) }; o.set(O, P); }
if (!N || P.k === null) { H.layers.enable(0); continue; }
H.layers.mask = 2; if (H.visible === false || !P.k) continue;
if (H.matrixAutoUpdate) H.updateMatrix();
I = H.matrix.elements; var Q = g(I);
var R = p.get(H), S = (Q ? 1 : 0) + (H.castShadow ? 2 : 0) + (H.receiveShadow ? 4 : 0) + 8 * (H.renderOrder || 0);
if (R && R.c === P && R.mt === H.material && R.f === S && !R.b.morto) G = R.b;
else {
F = P.k + "/" + H.material.uuid + "/" + S; G = m[F];
if (R) { R.c = P; R.mt = H.material; R.f = S; } else { R = { c: P, mt: H.material, f: S, b: null }; p.set(H, R); }
}
if (!G) { G = m[F] = { forma: u(P.k, O), fk: P.k, mat: H.material, esp: Q, cs: H.castShadow, rs: H.receiveShadow, ro: H.renderOrder || 0, dentro: [], fora: [], im: null, cap: 0, t: 0, morto: false }; G.forma.uso++; }
R.b = G;
if (!K && !O.boundingSphere) O.computeBoundingSphere();
J = K || f(t, I, O.boundingSphere.center.x, O.boundingSphere.center.y, O.boundingSphere.center.z, O.boundingSphere.radius) ? G.dentro : G.fora;
J.push(I); L++;
}
q.pecas = L; q.conjuntos = 0; var T = Date.now();
for (F in m) {
G = m[F]; var U = G.dentro.length, V = U + G.fora.length;
if (!V) {
if (G.im) { G.im.count = 0; G.im.visible = false; } G.nd = G.nt = 0;
if (T - G.t > 30000) { if (G.im) { l.remove(G.im); G.im.dispose(); } if (!--G.forma.uso) { G.forma.g.dispose(); delete n[G.fk]; } G.morto = true; delete m[F]; }
continue;
}
G.t = T; if (V > G.cap) v(G, V);
var W = G.im.instanceMatrix.array, X; for (X = 0; X < U; X++) h(W, X * 16, G.dentro[X], B, G.esp); for (X = U; X < V; X++) h(W, X * 16, G.fora[X - U], B, G.esp);
var Y = G.im.instanceMatrix; Y.updateRange.offset = 0; Y.updateRange.count = V * 16; Y.needsUpdate = true;
G.nd = U; G.nt = V; G.im.count = V; G.im.visible = true; q.conjuntos++;
G.im.matrix.makeScale(G.esp ? -1 : 1, 1, 1).setPosition(B[0], B[1], B[2]); G.im.matrixWorldNeedsUpdate = true;
}
}
function x() { for (var A in m) { var B = m[A]; if (B.nt && B.nd < B.nt) { B.im.count = B.nd; B.im.visible = B.nd > 0; } } }
function y() { for (var A in m) { var B = m[A]; if (B.nt) { B.im.count = B.nt; B.im.visible = true; } } }
function z() { for (var A in m) { var B = m[A]; if (B.im) { l.remove(B.im); B.im.dispose(); } B.morto = true; } for (A in n) n[A].g.dispose(); m = {}; n = {}; }
q = { grupo: l, atualizar: w, soAVista: x, inteiro: y, limpar: z, pecas: 0, conjuntos: 0, ligado: true, _bins: function () { return m; } };
return q;
}
var j = { criar: i, chaveDaForma: e, aVista: f, espelhada: g, gravar: h };
a.BimRepetidas = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : this);
