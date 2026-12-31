/*RA:9b5574f8dbf629821697ebfc98f85ecd:321565422bdc513ed1c74d29c537e157*/
import * as THREE from '../bim/vendor/jsm/pathtracer/three/three.core.js';
import { MeshBVH } from '../bim/vendor/jsm/pathtracer/three-mesh-bvh.module.js';
import { luzesParaPlaca, luzNoPonto } from './bimluzluminarias.js';
const a = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
function b(i) {
const j = new Float32Array(i * 3), k = Math.PI * (3 - Math.sqrt(5));
for (let l = 0; l < i; l++) {
const m = 1 - (l + 0.5) / i * 2, n = Math.sqrt(1 - m * m), o = k * l;
j[l * 3] = Math.cos(o) * n; j[l * 3 + 1] = m; j[l * 3 + 2] = Math.sin(o) * n;
}
return j;
}
function c(i, j, k, l, m) {
const n = Math.atan2(l, j) / (2 * Math.PI) + 0.5, o = Math.asin(Math.max(-1, Math.min(1, k))) / Math.PI + 0.5;
const p = Math.min(i.largura - 1, Math.max(0, Math.floor(n * i.largura))), q = Math.min(i.altura - 1, Math.max(0, Math.floor(o * i.altura)));
const r = (q * i.largura + p) * 4;
m[0] = i.dados[r]; m[1] = i.dados[r + 1]; m[2] = i.dados[r + 2];
}
function d(i, j) {
if (!i || i.largura <= 256) return i;
const k = Math.floor(i.largura / j), l = Math.floor(i.altura / j), m = new Float32Array(k * l * 4);
for (let n = 0; n < l; n++) for (let o = 0; o < k; o++) for (let p = 0; p < 4; p++) {
let q = 0; for (let r = 0; r < j; r++) for (let s = 0; s < j; s++) q += i.dados[((n * j + r) * i.largura + (o * j + s)) * 4 + p];
m[(n * k + o) * 4 + p] = q / (j * j);
}
return { largura: k, altura: l, dados: m };
}
const e = (i) => { i /= 255; return i <= 0.04045 ? i / 12.92 : Math.pow((i + 0.055) / 1.055, 2.4); };
function f(i) {
try {
const j = document.createElement('canvas'); j.width = 8; j.height = 8;
const k = j.getContext('2d', { willReadFrequently: true }); k.drawImage(i, 0, 0, 8, 8);
const l = k.getImageData(0, 0, 8, 8).data; let m = 0, n = 0, o = 0;
for (let p = 0; p < l.length; p += 4) { m += e(l[p]); n += e(l[p + 1]); o += e(l[p + 2]); }
return [m / 64, n / 64, o / 64];
} catch (j) { return null; }
}
export function albedoDe(i) {
if (!i) return [0.5, 0.5, 0.5];
if (i.userData && i.userData.albedo) return i.userData.albedo;
const j = i.color ? [i.color.r, i.color.g, i.color.b] : [0.5, 0.5, 0.5];
let k = null;
const l = i.map || i.mapaAlbedo, m = l && l.image;
if (m && (m.width || m.data)) {
if (m.data && m.width) {
const q = m.data; let r = 0, s = 0, t = 0, u = 0; const v = Math.max(4, Math.floor(q.length / 4 / 256) * 4);
for (let w = 0; w < q.length; w += v) { r += e(q[w]); s += e(q[w + 1]); t += e(q[w + 2]); u++; }
k = [r / u, s / u, t / u];
} else k = f(m);
}
const n = k ? [j[0] * k[0], j[1] * k[1], j[2] * k[2]] : j;
const o = i.metalness || 0;
const p = n.map((q) => Math.min(0.9, q * (1 - 0.8 * o)));
if (i.userData) i.userData.albedo = p;
return p;
}
export function geometriaDaCena(i) {
const j = [], k = [], l = new THREE.Box3(), m = new THREE.Box3();
i.traverse((n) => {
if (!n.isMesh || !n.visible || !n.geometry) return;
const o = n.material; if (!o || o.transmission > 0 || o.transparent) return;
const p = n.geometry, q = p.getAttribute('position'); if (!q) return;
n.updateMatrixWorld(true);
const r = albedoDe(o), s = p.index, t = s ? s.count : q.count, u = new THREE.Vector3(), v = n.matrixWorld;
p.computeBoundingBox(); m.copy(p.boundingBox).applyMatrix4(v);
const w = m.getSize(new THREE.Vector3()); if (Math.max(w.x, w.z) < 120) l.union(m);
for (let x = 0; x < t; x++) { u.fromBufferAttribute(q, s ? s.getX(x) : x).applyMatrix4(v); j.push(u.x, u.y, u.z); if (x % 3 === 2) k.push(r[0], r[1], r[2]); }
});
return { pos: new Float32Array(j), albedo: new Float32Array(k), caixa: l };
}
function g(i) {
const j = new THREE.BufferGeometry(); j.setAttribute('position', new THREE.BufferAttribute(i.pos, 3));
this.bvh = new MeshBVH(j, { maxLeafSize: 8 });
this.alb = i.albedo; this.g = i.grade; this.ceu = i.ceu; this.sol = i.sol;
this.dirs = b(i.raios); this.R = i.raios;
this.luz = i.luzes && i.luzes.n ? i.luzes : null;
this.grupos = i.grupos || null; this.nG = i.nGrupos || 0; this.ultima = false;
}
function h(i, j, k, l, m, n, o, p, q) {
q[0] = q[1] = q[2] = 0;
const [r, s, t] = j.n, u = j.passo, v = j.origem;
const w = k + n * u * 0.5, x = l + o * u * 0.5, y = m + p * u * 0.5;
const z = (w - v[0]) / u, A = (x - v[1]) / u, B = (y - v[2]) / u;
const C = Math.max(0, Math.min(r - 2, Math.floor(z))), D = Math.max(0, Math.min(s - 2, Math.floor(A))), E = Math.max(0, Math.min(t - 2, Math.floor(B)));
const F = Math.max(0, Math.min(1, z - C)), G = Math.max(0, Math.min(1, A - D)), H = Math.max(0, Math.min(1, B - E));
const I = n * n, J = o * o, K = p * p, L = n >= 0 ? 0 : 1, M = o >= 0 ? 2 : 3, N = p >= 0 ? 4 : 5;
let O = 0;
for (let P = 0; P < 8; P++) {
const Q = P & 1, R = (P >> 1) & 1, S = (P >> 2) & 1, T = (C + Q) + r * ((D + R) + s * (E + S));
if (i[0][T * 4 + 3] < 0) continue;
let U = (Q ? F : 1 - F) * (R ? G : 1 - G) * (S ? H : 1 - H);
const V = v[0] + (C + Q) * u - k, W = v[1] + (D + R) * u - l, X = v[2] + (E + S) * u - m, Y = Math.hypot(V, W, X) || 1;
const Z = (V * n + W * o + X * p) / Y, _ = Math.max(0, Math.min(1, (Z - 0.02) / 0.33)); U *= _ * _ * (3 - 2 * _);
if (U <= 1e-6) continue;
for (let $ = 0; $ < 3; $++) q[$] += U * (I * i[L][T * 4 + $] + J * i[M][T * 4 + $] + K * i[N][T * 4 + $]);
O += U;
}
if (O > 1e-6) { q[0] /= O; q[1] /= O; q[2] /= O; }
}
g.prototype.faixa = function (i, j) {
const k = this.prev || null;
const l = this.g, [m, n] = l.n, o = l.passo, p = l.origem, q = this.R, r = this.dirs, s = 4 * Math.PI / q, t = this.alb;
const u = j - i, v = a.map(() => new Float32Array(u * 4));
const w = k ? null : new Uint8Array(u);
const x = this.sol && this.sol.lux > 0 ? new THREE.Vector3().fromArray(this.sol.direcao).normalize() : null;
const y = (this.sol && this.sol.cor) || [1, 1, 1], z = this.sol ? this.sol.lux : 0;
const A = new THREE.Ray(), B = new THREE.Ray(), C = [0, 0, 0], D = [0, 0, 0], E = new THREE.Vector3(), F = new THREE.Vector3(), G = new THREE.Matrix4(), H = new THREE.Vector3();
const I = new Float64Array(18), J = new Float64Array(7);
const K = this.grupos && this.ultima ? new Float32Array(u * this.nG * 18) : null;
if (K) v.grupos = K;
for (let L = i; L < j; L++) {
const M = L % m, N = Math.floor(L / m) % n, O = Math.floor(L / (m * n));
const P = p[0] + M * o, Q = p[1] + N * o, R = p[2] + O * o;
H.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize(); G.makeRotationAxis(H, Math.random() * Math.PI * 2);
let S = 0, T = 0, U = 0; I.fill(0);
for (let X = 0; X < q; X++) {
F.set(r[X * 3], r[X * 3 + 1], r[X * 3 + 2]).applyMatrix4(G);
A.origin.set(P, Q, R); A.direction.copy(F);
const Y = this.bvh.raycastFirst(A, THREE.DoubleSide, 0, 200);
if (Y && Y.face.normal.dot(F) > 0 && Y.distance < 0.6 * o) T++;
U += Y ? Math.min(Y.distance, 10) : 10;
if (!Y) { c(this.ceu, F.x, F.y, F.z, C); S++; }
else {
E.copy(Y.face.normal); if (E.dot(F) > 0) E.negate();
{
const Z = Y.faceIndex;
let _ = 0;
if (x) { const $ = E.dot(x); if ($ > 0) { B.origin.copy(Y.point).addScaledVector(E, 0.003); B.direction.copy(x); if (!this.bvh.raycastFirst(B, THREE.DoubleSide, 0, 300)) _ = z * $; } }
if (k) h(k, l, Y.point.x, Y.point.y, Y.point.z, E.x, E.y, E.z, D); else D[0] = D[1] = D[2] = 0;
C[0] = t[Z * 3] / Math.PI * (_ * y[0] + D[0]); C[1] = t[Z * 3 + 1] / Math.PI * (_ * y[1] + D[1]); C[2] = t[Z * 3 + 2] / Math.PI * (_ * y[2] + D[2]);
}
}
for (let Z = 0; Z < 6; Z++) { const _ = F.x * a[Z][0] + F.y * a[Z][1] + F.z * a[Z][2]; if (_ > 0) { I[Z * 3] += C[0] * _; I[Z * 3 + 1] += C[1] * _; I[Z * 3 + 2] += C[2] * _; } }
}
const V = (T / q > 0.25 || U / q < Math.max(0.25, 0.5 * o)) ? -1 : S / q, W = (L - i) * 4;
for (let X = 0; X < 18; X++) I[X] *= s;
if (this.luz && V >= 0 && this.grupos) {
if (this.ultima) for (let X = 0; X < this.luz.n; X++) {
luzNoPonto(this.luz, X, P, Q, R, J);
if (!(J[0] + J[1] + J[2] > 0)) continue;
B.origin.set(P, Q, R); B.direction.set(J[3], J[4], J[5]);
if (J[6] > 0.02 && this.bvh.raycastFirst(B, THREE.DoubleSide, 0, J[6] - 0.01)) continue;
const Y = ((L - i) * this.nG + this.grupos[X]) * 18;
for (let Z = 0; Z < 6; Z++) { const _ = J[3] * a[Z][0] + J[4] * a[Z][1] + J[5] * a[Z][2]; if (_ > 0) { K[Y + Z * 3] += J[0] * _; K[Y + Z * 3 + 1] += J[1] * _; K[Y + Z * 3 + 2] += J[2] * _; } }
}
} else if (this.luz && V >= 0) {
for (let X = 0; X < this.luz.n; X++) {
luzNoPonto(this.luz, X, P, Q, R, J);
if (!(J[0] + J[1] + J[2] > 0)) continue;
B.origin.set(P, Q, R); B.direction.set(J[3], J[4], J[5]);
if (J[6] > 0.02 && this.bvh.raycastFirst(B, THREE.DoubleSide, 0, J[6] - 0.01)) continue;
const Y = Math.min(1, J[6] * J[6] / (0.25 * o * o));
for (let Z = 0; Z < 6; Z++) { const _ = Y * (J[3] * a[Z][0] + J[4] * a[Z][1] + J[5] * a[Z][2]); if (_ > 0) { I[Z * 3] += J[0] * _; I[Z * 3 + 1] += J[1] * _; I[Z * 3 + 2] += J[2] * _; } }
}
}
for (let X = 0; X < 6; X++) { v[X][W] = I[X * 3]; v[X][W + 1] = I[X * 3 + 1]; v[X][W + 2] = I[X * 3 + 2]; v[X][W + 3] = V; }
if (w) {
let X = 0;
for (let Y = 0; Y < 6; Y++) {
B.origin.set(P, Q, R); B.direction.set(a[Y][0], a[Y][1], a[Y][2]);
if (!this.bvh.raycastFirst(B, THREE.DoubleSide, 0, o)) X |= 1 << Y;
}
w[L - i] = X;
}
}
if (w) v.liga = w;
return v;
};
export function filtrarSondas(i, j, k) {
const [l, m, n] = j, o = l * m * n, p = [1, l, l * m], q = new Float32Array(o * 3);
const r = (s, t, u) => { const v = t === 0 ? s % l : (t === 1 ? Math.floor(s / l) % m : Math.floor(s / (l * m))); const w = t === 0 ? l : (t === 1 ? m : n); return v + u >= 0 && v + u < w; };
for (let s = 0; s < 6; s++) {
const t = i[s];
for (let u = 0; u < 3; u++) {
const v = 1 << (u * 2), w = 1 << (u * 2 + 1), x = p[u];
for (let y = 0; y < o; y++) {
const z = y * 3;
if (t[y * 4 + 3] < 0) { q[z] = t[y * 4]; q[z + 1] = t[y * 4 + 1]; q[z + 2] = t[y * 4 + 2]; continue; }
let A = 2 * t[y * 4], B = 2 * t[y * 4 + 1], C = 2 * t[y * 4 + 2], D = 2;
const E = k ? k[y] : 63;
if ((E & v) && r(y, u, 1)) { const F = (y + x) * 4; if (t[F + 3] >= 0) { A += t[F]; B += t[F + 1]; C += t[F + 2]; D++; } }
if ((E & w) && r(y, u, -1)) { const F = (y - x) * 4; if (t[F + 3] >= 0) { A += t[F]; B += t[F + 1]; C += t[F + 2]; D++; } }
q[z] = A / D; q[z + 1] = B / D; q[z + 2] = C / D;
}
for (let y = 0; y < o; y++) { t[y * 4] = q[y * 3]; t[y * 4 + 1] = q[y * 3 + 1]; t[y * 4 + 2] = q[y * 3 + 2]; }
}
}
return i;
}
if (typeof WorkerGlobalScope !== 'undefined' && typeof self !== 'undefined' && self instanceof WorkerGlobalScope) {
let i = null;
self.onmessage = (j) => {
const k = j.data;
try {
if (k.cmd === 'init') { i = new g(k); self.postMessage({ cmd: 'pronto' }); }
else if (k.cmd === 'prev') { i.prev = k.prev; }
else if (k.cmd === 'passada') { i.ultima = !!k.ultima; }
else if (k.cmd === 'faixa') { const l = i.faixa(k.k0, k.k1), m = l.liga || null, n = l.grupos || null; self.postMessage({ cmd: 'faixa', id: k.id, k0: k.k0, faces: l, liga: m, grupos: n }, l.map((o) => o.buffer).concat(m ? [m.buffer] : [], n ? [n.buffer] : [])); }
} catch (l) { self.postMessage({ cmd: 'erro', id: k.id, erro: String(l && l.stack || l) }); }
};
}
export async function calcular(i) {
const j = performance.now();
const { pos:k, albedo:l, caixa:m } = geometriaDaCena(i.scene);
if (m.isEmpty() || !k.length) return null;
m.expandByScalar(0.6);
const n = m.getSize(new THREE.Vector3());
let o = i.passo || 0.5;
const p = i.maxSondas || 40000;
while (Math.ceil(n.x / o + 1) * Math.ceil(n.y / o + 1) * Math.ceil(n.z / o + 1) > p) o *= 1.15;
const q = [Math.ceil(n.x / o) + 1, Math.ceil(n.y / o) + 1, Math.ceil(n.z / o) + 1], r = q[0] * q[1] * q[2];
const s = { origem: m.min.toArray(), n:q, passo:o };
const t = i.raios || 128, u = Math.max(1, i.passadas || 2);
const v = d(i.ceu, 4);
const w = luzesParaPlaca(i.luzes);
const x = i.grupos && w.n ? Int32Array.from((i.luzes || []).filter((C) => C && C.ligada !== false && +C.intensidade > 0 && Array.isArray(C.posicao)).map((C) => C.grupo | 0)) : null;
const y = x ? Math.max(0, ...x) + 1 : 0;
const z = Math.max(1, Math.min(8, i.trabalhadores || Math.floor((navigator.hardwareConcurrency || 4) / 2)));
const A = new URL(import.meta.url);
const B = [];
try {
for (let H = 0; H < z; H++) B.push(new Worker(A, { type: 'module' }));
await Promise.all(B.map((H) => new Promise((I, J) => {
H.onmessage = (K) => { if (K.data.cmd === 'pronto') I(); else if (K.data.cmd === 'erro') J(new Error(K.data.erro)); };
H.onerror = (K) => J(new Error(K.message || 'worker'));
H.postMessage({ cmd: 'init', pos:k, albedo:l, grade:s, ceu:v, sol: i.sol || null, raios:t, luzes: w.n ? w : null, grupos: x, nGrupos: y });
})));
let C = null, D = null;
const E = new Uint8Array(r);
const F = Math.max(256, Math.ceil(r / (z * 12)));
for (let H = 0; H < u; H++) {
const I = [0, 1, 2, 3, 4, 5].map(() => new Float32Array(r * 4));
if (C) B.forEach((M) => M.postMessage({ cmd: 'prev', prev:C }));
if (x) { B.forEach((M) => M.postMessage({ cmd: 'passada', ultima: H === u - 1 })); if (H === u - 1) D = new Float32Array(r * y * 18); }
const J = []; for (let M = 0; M < r; M += F) J.push([M, Math.min(r, M + F)]);
let K = 0; const L = J.length;
await Promise.all(B.map((M) => new Promise((N, O) => {
const P = () => {
if (i.cancelado && i.cancelado()) { N(); return; }
const Q = J.shift(); if (!Q) { N(); return; }
M.onmessage = (R) => {
const S = R.data; if (S.cmd === 'erro') { O(new Error(S.erro)); return; }
S.faces.forEach((T, U) => I[U].set(T, S.k0 * 4));
if (S.liga) E.set(S.liga, S.k0);
if (S.grupos && D) D.set(S.grupos, S.k0 * y * 18);
K++; if (i.aoProgresso) { try { i.aoProgresso((H + K / L) / u); } catch (T) { } }
P();
};
M.postMessage({ cmd: 'faixa', k0: Q[0], k1: Q[1] });
};
P();
})));
if (i.cancelado && i.cancelado()) return null;
if (i.filtro !== false) filtrarSondas(I, q, E);
C = I;
}
let G = 0; for (let H = 0; H < r; H++) if (C[0][H * 4 + 3] >= 0) G++;
return { origem: s.origem, n:q, passo:o, faces: C, sondas: r, validas: G, ms: Math.round(performance.now() - j), raios:t, passadas:u, trabalhadores: z, luminarias: w.n,
grupos: D ? { n: y, dados: D } : null };
} finally { B.forEach((C) => { try { C.terminate(); } catch (D) { } }); }
}
