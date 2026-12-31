/*RA:2dc5aa9b430e9c6d1a05cf649bddf999:5b41b332892b26ecb3ae3d4df3e74ef2*/
import * as CORE from '../bim/vendor/jsm/pathtracer/three/three.core.js';
import * as GPU from '../bim/vendor/jsm/pathtracer/three/three.webgpu.js';
import {
Fn, uniform, float, vec2, vec3, vec4, uint, instanceIndex, floor, fract, sin, cos, mix, smoothstep, clamp, step, max, min, length,
normalize, hash, varying, texture, positionGeometry, positionLocal, positionWorld, attribute, transformNormalToView, uv,
mx_fractal_noise_float
} from '../bim/vendor/jsm/pathtracer/three/three.tsl.js';
import { Tree } from '../bim/vendor/jsm/ez-tree/tree.js';
import { loadPreset } from '../bim/vendor/jsm/ez-tree/presets.js';
const a = Object.assign({}, CORE, GPU);
const b = -1e4;
export function mulberry32(j) {
let k = j >>> 0;
return function () { k = (k + 0x6D2B79F5) >>> 0; let l = Math.imul(k ^ (k >>> 15), 1 | k); l = (l + Math.imul(l ^ (l >>> 7), 61 | l)) ^ l; return ((l ^ (l >>> 14)) >>> 0) / 4294967296; };
}
export function sementeDe(j) {
const k = [j.minx, j.maxx, j.minz, j.maxz].map((m) => Math.round(m * 10));
let l = 2166136261;
k.forEach((m) => { l ^= (m | 0); l = Math.imul(l, 16777619) >>> 0; });
return l >>> 0;
}
export function caixaDaCasa(j, k) {
const l = c(j, k, false), m = c(j, k, true);
if (l && m && (m.maxx - m.minx) * (m.maxz - m.minz) < 0.5 * (l.maxx - l.minx) * (l.maxz - l.minz)) return m;
return l;
}
function c(j, k, l) {
const m = { minx: Infinity, maxx: -Infinity, minz: Infinity, maxz: -Infinity }, n = { grama: 1, terra: 1, agua: 1, folhagem: 1 };
(j || []).forEach((o) => {
if (l && d(o)) return;
const p = k && k[o.mat]; if (p && n[p.id]) return;
const q = o.pos; if (!q || !q.length) return;
let r = Infinity, s = -Infinity, t = Infinity, u = -Infinity, v = Infinity, w = -Infinity;
for (let x = 0; x < q.length; x += 3) { const y = q[x], z = q[x + 1], A = q[x + 2]; if (y < r) r = y; if (y > s) s = y; if (A < t) t = A; if (A > u) u = A; if (z < v) v = z; if (z > w) w = z; }
if (w - v < 0.6 && Math.max(s - r, u - t) > 30) return;
m.minx = Math.min(m.minx, r); m.maxx = Math.max(m.maxx, s); m.minz = Math.min(m.minz, t); m.maxz = Math.max(m.maxz, u);
});
return isFinite(m.minx) ? m : null;
}
export function regiaoDe(j, k, l) {
const m = l || 1024, n = (j.minx + j.maxx) / 2, o = (j.minz + j.maxz) / 2;
const p = Math.max(j.maxx - j.minx, j.maxz - j.minz) / 2 + (k == null ? 45 : k);
const q = Math.min(0.35, Math.max(0.12, 2 * p / m)), r = q * m;
return { x0: n - r / 2, z0: o - r / 2, n: m, cell: q, lado: r };
}
function d(j) {
const k = j.pos; if (!k || !k.length) return false;
let l = Infinity, m = -Infinity, n = Infinity, o = -Infinity, p = Infinity, q = -Infinity;
for (let s = 0; s < k.length; s += 3) { const t = k[s], u = k[s + 1], v = k[s + 2]; if (t < l) l = t; if (t > m) m = t; if (v < n) n = v; if (v > o) o = v; if (u < p) p = u; if (u > q) q = u; }
const r = Math.max(m - l, o - n); return r > 40 && (q - p) / r < 0.25;
}
export function gruposDeChao(j, k, l) {
const m = [];
(j || []).forEach((n, o) => {
const p = k && k[n.mat], q = p && p.id;
if (l === 'chao-largo' ? d(n) : (l || ['grama']).indexOf(q) >= 0) m.push(o);
});
return m;
}
export function rasterizar(j, k, l, m) {
const n = l.n, o = new Float32Array(n * n).fill(b), p = new Uint8Array(n * n), q = new Uint8Array(n * n), r = 1 / l.cell;
const s = (t, u, v) => {
if (u > o[t] + 0.003) { o[t] = u; p[t] = v ? 1 : 0; } else if (u >= o[t] - 0.003 && !v) p[t] = 0;
};
(j || []).forEach((t) => {
const u = k && k[t.mat], v = u && u.id, w = m === 'chao-largo' ? d(t) : (m || ['grama']).indexOf(v) >= 0, x = v === 'folhagem';
const y = t.pos, z = t.nor, A = t.idx, B = Math.floor((A ? A.length : y.length / 3) / 3);
for (let C = 0; C < B; C++) {
const D = A ? A[C * 3] : C * 3, E = A ? A[C * 3 + 1] : C * 3 + 1, F = A ? A[C * 3 + 2] : C * 3 + 2;
const G = (y[D * 3] - l.x0) * r, H = (y[D * 3 + 2] - l.z0) * r, I = (y[E * 3] - l.x0) * r, J = (y[E * 3 + 2] - l.z0) * r, K = (y[F * 3] - l.x0) * r, L = (y[F * 3 + 2] - l.z0) * r;
const M = Math.min(G, I, K), N = Math.max(G, I, K), O = Math.min(H, J, L), P = Math.max(H, J, L);
if (N < 0 || P < 0 || M >= n || O >= n) continue;
const Q = Math.max(0, Math.floor(M)), R = Math.min(n - 1, Math.floor(N)), S = Math.max(0, Math.floor(O)), T = Math.min(n - 1, Math.floor(P));
if (x) for (let Z = S; Z <= T; Z++) for (let _ = Q; _ <= R; _++) q[Z * n + _] = 1;
if (z && (z[D * 3 + 1] + z[E * 3 + 1] + z[F * 3 + 1]) < 0.6) {
if (!w) continue;
const Z = y[E * 3] - y[D * 3], _ = y[E * 3 + 2] - y[D * 3 + 2], $ = y[F * 3] - y[D * 3], aa = y[F * 3 + 2] - y[D * 3 + 2], ba = y[E * 3 + 1] - y[D * 3 + 1], ca = y[F * 3 + 1] - y[D * 3 + 1];
const da = ba * aa - _ * ca, ea = _ * $ - Z * aa, fa = Z * ca - ba * $, ga = Math.hypot(da, ea, fa);
if (!(ga > 1e-12) || Math.abs(ea) / ga < 0.4) continue;
}
const U = y[D * 3 + 1], V = y[E * 3 + 1], W = y[F * 3 + 1];
const X = (J - L) * (G - K) + (K - I) * (H - L);
let Y = 0;
if (Math.abs(X) > 1e-12) {
for (let Z = S; Z <= T; Z++) {
const _ = Z + 0.5;
for (let $ = Q; $ <= R; $++) {
const aa = $ + 0.5, ba = ((J - L) * (aa - K) + (K - I) * (_ - L)) / X, ca = ((L - H) * (aa - K) + (G - K) * (_ - L)) / X, da = 1 - ba - ca;
if (ba < -1e-6 || ca < -1e-6 || da < -1e-6) continue;
Y++; s(Z * n + $, ba * U + ca * V + da * W, w);
}
}
}
if (!Y) {
const Z = Math.floor((G + I + K) / 3), _ = Math.floor((H + J + L) / 3);
if (Z >= 0 && _ >= 0 && Z < n && _ < n) s(_ * n + Z, (U + V + W) / 3, w);
}
}
});
return { alt:o, grama:p, veg:q };
}
export function alturaGrama(j, k, l, m) {
const n = Math.floor((l - k.x0) / k.cell), o = Math.floor((m - k.z0) / k.cell);
if (n < 0 || o < 0 || n >= k.n || o >= k.n) return b;
const p = o * k.n + n; return j.grama[p] ? j.alt[p] : b;
}
export const BORDA_GRAMA = { m0: 0.16, m1: 0.65 };
export function densidadeDeBorda(j, k, l, m) {
const n = k.n, o = j.grama, p = 1e9, q = new Float32Array(n * n), r = l == null ? BORDA_GRAMA.m0 : l, s = m == null ? BORDA_GRAMA.m1 : m, t = 1.4142136;
for (let v = 0; v < q.length; v++) q[v] = o[v] ? p : 0;
for (let v = 0; v < n; v++) for (let w = 0; w < n; w++) {
const x = v * n + w; let y = q[x]; if (y === 0) continue;
if (w > 0 && q[x - 1] + 1 < y) y = q[x - 1] + 1;
if (v > 0) { if (q[x - n] + 1 < y) y = q[x - n] + 1; if (w > 0 && q[x - n - 1] + t < y) y = q[x - n - 1] + t; if (w < n - 1 && q[x - n + 1] + t < y) y = q[x - n + 1] + t; }
q[x] = y;
}
for (let v = n - 1; v >= 0; v--) for (let w = n - 1; w >= 0; w--) {
const x = v * n + w; let y = q[x]; if (y === 0) continue;
if (w < n - 1 && q[x + 1] + 1 < y) y = q[x + 1] + 1;
if (v < n - 1) { if (q[x + n] + 1 < y) y = q[x + n] + 1; if (w < n - 1 && q[x + n + 1] + t < y) y = q[x + n + 1] + t; if (w > 0 && q[x + n - 1] + t < y) y = q[x + n - 1] + t; }
q[x] = y;
}
const u = new Uint8Array(n * n);
for (let v = 0; v < u.length; v++) {
if (!o[v]) continue;
const w = (q[v] - 0.5) * k.cell, x = Math.min(1, Math.max(0, (w - r) / (s - r)));
u[v] = Math.round(x * x * (3 - 2 * x) * 255);
}
return u;
}
export const PERIODO_RUIDO = 16;
export function ruidoTileavel(j, k) {
const l = mulberry32(k == null ? 20261021 : k), m = [[1, 3], [3, 10], [8, 20], [20, 40]], n = new Uint8Array(j * j * 4), o = [];
m.forEach((p) => {
const q = [];
for (let r = 0; r < 6; r++) {
let s = 0, t = 0;
for (let u = 0; u < 50; u++) { s = Math.round((l() * 2 - 1) * p[1]); t = Math.round((l() * 2 - 1) * p[1]); const v = Math.hypot(s, t); if (v >= p[0] && v <= p[1]) break; }
q.push([s, t, l() * Math.PI * 2]);
}
o.push(q);
});
for (let p = 0; p < j; p++) for (let q = 0; q < j; q++) {
for (let r = 0; r < 4; r++) {
let s = 0; const t = o[r];
for (let u = 0; u < t.length; u++) s += Math.cos(2 * Math.PI * (t[u][0] * q + t[u][1] * p) / j + t[u][2]);
n[(p * j + q) * 4 + r] = Math.max(0, Math.min(255, Math.round(128 + s * 22)));
}
}
return n;
}
export function plantar(j) {
const k = mulberry32(j.semente), l = j.reg, m = j.casa, n = [];
const o = (r, s) => { const t = Math.max(m.minx - r, 0, r - m.maxx), u = Math.max(m.minz - s, 0, s - m.maxz); return Math.hypot(t, u); };
const p = (r) => {
const s = j.especies.filter((v) => v.tipo === r), t = s.reduce((v, w) => v + (w.peso || 1), 0); let u = k() * t;
for (const v of s) { u -= v.peso || 1; if (u <= 0) return v; } return s[s.length - 1];
};
const q = (r, s, t) => {
if (r < l.x0 + 1 || s < l.z0 + 1 || r > l.x0 + l.lado - 1 || s > l.z0 + l.lado - 1) return false;
const u = Math.min(0.9, t * 0.35);
for (let v = 0; v < 8; v++) { const w = v * Math.PI / 4; if (alturaGrama(j.mapa, l, r + Math.cos(w) * u, s + Math.sin(w) * u) <= b / 2) return false; }
if (alturaGrama(j.mapa, l, r, s) <= b / 2) return false;
for (let v = 0; v < 8; v++) {
const w = v * Math.PI / 4, x = Math.floor((r + Math.cos(w) * (t + 0.5) - l.x0) / l.cell), y = Math.floor((s + Math.sin(w) * (t + 0.5) - l.z0) / l.cell);
if (x >= 0 && y >= 0 && x < l.n && y < l.n && j.mapa.veg[y * l.n + x]) return false;
}
return !(j.evitar || []).some((v) => Math.hypot(v.x - r, v.z - s) < v.r + t);
};
[['arvore', j.nArv, 6.0, 44], ['arbusto', j.nArb, 2.0, 30]].forEach(([r, s, t, u]) => {
let v = 0;
for (let w = 0; w < 18000 && v < s; w++) {
const x = p(r); if (!x) break;
const y = w >= 9000;
const z = x.alt[0] + (x.alt[1] - x.alt[0]) * k(), A = z * x.copaK;
const B = l.x0 + k() * l.lado, C = l.z0 + k() * l.lado, D = o(B, C);
if (D < (y ? A + 0.8 : Math.max(t, A + 0.8)) || D > (y ? u * 1.8 : u)) { if (j.diag) j.diag.distancia = (j.diag.distancia || 0) + 1; continue; }
if (!q(B, C, A)) { if (j.diag) j.diag.ocupado = (j.diag.ocupado || 0) + 1; continue; }
if (n.some((E) => Math.hypot(E.x - B, E.z - C) < (E.r + A) * (r === 'arvore' ? 0.8 : 0.55))) continue;
n.push({ x: B, y: alturaGrama(j.mapa, l, B, C), z: C, sp: x.id, tipo: r, h: z, r: A, yaw: k() * Math.PI * 2, esc: 0.92 + 0.16 * k() });
v++;
}
});
return n;
}
const e = [
{ id: 'carvalho', kFolha: 1.7, tipo: 'arvore', perto: 'Oak Medium', longe: 'Oak Small', alt: [7.5, 10.5], folha: 'larga', tinta: [0.80, 0.92, 0.66], casca: 0xd2c6ad, peso: 1.5 },
{ id: 'freixo', kFolha: 1.5, tipo: 'arvore', perto: 'Ash Medium', longe: 'Ash Small', alt: [8.5, 12.0], folha: 'fina', tinta: [0.86, 0.96, 0.70], casca: 0xc9c3b2, peso: 3 },
{ id: 'choupo', kFolha: 1.6, tipo: 'arvore', perto: 'Aspen Medium', longe: null, alt: [6.5, 9.0], folha: 'larga', tinta: [1.00, 0.98, 0.58], casca: 0xe4dfd2, peso: 1 },
{ id: 'palmeira', tipo: 'arvore', perto: null, geometria: 'palmeira', longe: null, alt: [5.0, 7.5], folha: 'palma', tinta: [0.80, 0.96, 0.62], casca: 0xa39a85, peso: 1.5, centroK: 0.95, raioK: 0.3 },
{ id: 'arbusto1', kFolha: 1.5, tipo: 'arbusto', perto: 'Bush 1', longe: null, alt: [1.0, 1.7], folha: 'arbusto', tinta: [0.70, 0.88, 0.58], casca: 0xb9ad94, peso: 2 },
{ id: 'arbusto2', kFolha: 1.5, tipo: 'arbusto', perto: 'Bush 2', longe: null, alt: [0.9, 1.5], folha: 'arbusto', tinta: [0.78, 0.92, 0.55], casca: 0xb9ad94, peso: 2 }
];
const f = {
leve: { arvores: 5, arbustos: 8, sombras: 2, grama: [{ R: 10, s: 0.13, h: 0.055, w: 0.009, forma: 3, ralo: [0.5, 0.6, 3.5] }] },
alta: { arvores: 9, arbustos: 18, sombras: 3, grama: [{ R: 5, s: 0.08, h: 0.05, w: 0.0065, forma: 5, ralo: [0.5, 0.6, 3.5] }, { R: 15, s: 0.13, h: 0.07, w: 0.010, forma: 3, ralo: [0.5, 1, 5] }] },
ultra: { arvores: 12, arbustos: 24, sombras: 5, grama: [{ R: 6, s: 0.056, h: 0.06, w: 0.0072, forma: 5, ralo: [0.5, 0.6, 3.5] }, { R: 18, s: 0.105, h: 0.08, w: 0.010, forma: 3, ralo: [0.5, 1, 5] }] }
};
const g = 75, h = 260;
export function gerarPalmeira(j) {
const k = 7, l = 14, m = 8, n = [], o = [], p = [], q = [], r = [], s = [];
const t = (j() - 0.5) * 0.9, u = (j() - 0.5) * 0.9, v = (B) => [t * B * B, u * B * B];
for (let B = 0; B <= l; B++) {
const C = B / l, D = (0.17 - 0.06 * C) * (1 + 0.5 * Math.exp(-C * 18)), E = v(C);
for (let F = 0; F <= m; F++) { const G = F / m * Math.PI * 2; n.push(E[0] + Math.cos(G) * D, C * k, E[1] + Math.sin(G) * D); o.push(F / m, C * k * 0.6); }
}
for (let B = 0; B < l; B++) for (let C = 0; C < m; C++) { const D = B * (m + 1) + C, E = D + m + 1; p.push(D, E, D + 1, D + 1, E, E + 1); }
const w = new a.BufferGeometry(); w.setAttribute('position', new a.Float32BufferAttribute(n, 3)); w.setAttribute('uv', new a.Float32BufferAttribute(o, 2)); w.setIndex(p); w.computeVertexNormals();
const x = v(1), y = 18, z = 9;
for (let B = 0; B < y; B++) {
const C = B / y * Math.PI * 2 + (j() - 0.5) * 0.35, D = B % 3 === 0 ? 1 : 0, E = (D ? 0.25 : 0.75 + j() * 0.55), F = 1.0 + j() * 0.7, G = (D ? 2.0 : 2.7) * (0.85 + 0.3 * j());
const H = [Math.cos(C), Math.sin(C)], I = [-Math.sin(C), Math.cos(C)], J = q.length / 3;
let K = x[0], L = k - 0.15, M = x[1];
for (let N = 0; N <= z; N++) {
const O = N / z, P = E + F * O, Q = 0.95 * Math.sin(Math.PI * Math.min(1, 0.2 + O * 0.85)) * (1 - O * 0.55);
[-1, 1].forEach((S, T) => { q.push(K + I[0] * S * Q, L - Math.abs(S) * Q * 0.25, M + I[1] * S * Q); r.push(T, O); });
const R = G / z; K += H[0] * Math.sin(P) * R; M += H[1] * Math.sin(P) * R; L += Math.cos(P) * R;
}
for (let N = 0; N < z; N++) { const O = J + N * 2; s.push(O, O + 1, O + 2, O + 1, O + 3, O + 2); }
}
const A = new a.BufferGeometry(); A.setAttribute('position', new a.Float32BufferAttribute(q, 3)); A.setAttribute('uv', new a.Float32BufferAttribute(r, 2)); A.setIndex(s); A.computeVertexNormals();
return { gR: w, gF: A, H: k + 1.2, copa: 2.6, tri: (p.length + s.length) / 3 };
}
function i(j, k) {
const l = 256, m = document.createElement('canvas'); m.width = m.height = l;
const n = m.getContext('2d', { willReadFrequently: true });
const o = (y, z, A, B, C, D, E, F) => {
n.save(); n.translate(y, z); n.rotate(A);
const G = n.createLinearGradient(0, 0, 0, -B);
G.addColorStop(0, 'hsl(' + D + ',' + E + '%,' + (F * 0.82) + '%)'); G.addColorStop(1, 'hsl(' + (D + 6) + ',' + (E + 4) + '%,' + (F * 1.3) + '%)');
n.beginPath(); n.moveTo(0, 0); n.bezierCurveTo(C, -B * 0.22, C * 0.8, -B * 0.74, 0, -B); n.bezierCurveTo(-C * 0.8, -B * 0.74, -C, -B * 0.22, 0, 0);
n.fillStyle = G; n.fill(); n.lineWidth = 1; n.strokeStyle = 'hsla(' + D + ',' + E + '%,' + (F * 0.45) + '%,0.55)'; n.stroke();
n.beginPath(); n.moveTo(0, 0); n.lineTo(0, -B * 0.92); n.strokeStyle = 'hsla(' + D + ',' + (E - 10) + '%,' + (F * 1.45) + '%,0.5)'; n.lineWidth = 1.2; n.stroke();
n.restore();
};
const p = (y, z) => y + (z - y) * k();
n.strokeStyle = 'hsl(80,25%,22%)'; n.lineWidth = 2.5;
if (j === 'palma') {
n.beginPath(); n.moveTo(l / 2, l - 2); n.quadraticCurveTo(l / 2 + 3, l / 2, l / 2, 6); n.lineWidth = 3; n.strokeStyle = 'hsl(78,30%,26%)'; n.stroke();
for (let y = 0; y < 34; y++) {
const z = y / 34, A = l - 8 - z * (l - 18), B = 104 * Math.sin(Math.PI * (0.18 + 0.82 * (1 - z) * 0.9)) * (0.55 + 0.45 * (1 - z)) + 10, C = 0.95 - z * 0.25;
o(l / 2, A, -C + p(-0.05, 0.05), B, 4.2, p(92, 104), p(46, 56), p(28, 36));
o(l / 2, A, C + p(-0.05, 0.05), B, 4.2, p(92, 104), p(46, 56), p(28, 36));
}
} else if (j === 'fina') {
n.beginPath(); n.moveTo(l / 2, l - 4); n.lineTo(l / 2, 18); n.stroke();
for (let y = 0; y < 8; y++) {
const z = l - 22 - y * 27, A = 78 - y * 3.5;
o(l / 2, z, -1.15 + p(-0.08, 0.08), A, 15, p(88, 104), p(42, 52), p(30, 38));
o(l / 2, z, 1.15 + p(-0.08, 0.08), A, 15, p(88, 104), p(42, 52), p(30, 38));
}
o(l / 2, 44, 0, 44, 13, 96, 48, 36);
} else if (j === 'arbusto') {
for (let y = 0; y < 22; y++) { const z = p(-1.45, 1.45), A = l - 6 - p(0, 70); o(l / 2 + Math.sin(z) * p(0, 70), A, z + p(-0.3, 0.3), p(52, 86), p(20, 30), p(86, 112), p(38, 56), p(24, 36)); }
} else {
for (let y = 0; y < 13; y++) { const z = p(-1.35, 1.35); o(l / 2 + Math.sin(z) * p(0, 56), l - 8 - p(0, 40), z + p(-0.25, 0.25), p(62, 100), p(26, 38), p(84, 110), p(38, 54), p(26, 38)); }
}
const q = n.getImageData(0, 0, l, l), r = q.data; let s = 0, t = 0, u = 0, v = 0;
for (let y = 0; y < r.length; y += 4) if (r[y + 3] > 200) { s += r[y]; t += r[y + 1]; u += r[y + 2]; v++; }
s = v ? s / v : 80; t = v ? t / v : 110; u = v ? u / v : 40;
const w = new Uint8Array(l * l * 4);
for (let y = 0; y < l; y++) for (let z = 0; z < l; z++) {
const A = ((l - 1 - y) * l + z) * 4, B = (y * l + z) * 4, C = r[A + 3];
w[B] = C < 40 ? s : r[A]; w[B + 1] = C < 40 ? t : r[A + 1]; w[B + 2] = C < 40 ? u : r[A + 2]; w[B + 3] = C;
}
const x = new a.DataTexture(w, l, l, a.RGBAFormat, a.UnsignedByteType);
x.colorSpace = a.SRGBColorSpace; x.wrapS = x.wrapT = a.ClampToEdgeWrapping; x.magFilter = a.LinearFilter; x.minFilter = a.LinearMipmapLinearFilter; x.generateMipmaps = true; x.anisotropy = 4; x.needsUpdate = true;
return x;
}
export class Entorno {
constructor(j) {
this.o = j || {}; this.cfg = f[this.o.qualidade] || f.alta;
this.grupo = new a.Group(); this.grupo.name = 'entorno';
this.uT = uniform(0); this.uCam = uniform(new a.Vector3()); this.uVento = uniform(new a.Vector2(0.8, 0.6));
this.recursos = []; this.camadas = []; this.baldes = []; this.arvores = []; this._lodT = -1e9; this._lodPos = null;
this.ligado = true; this.info = null; this.uLig = uniform(1); this.chaoIdx = [];
this.dLOD0 = g; this.dLOD1 = h;
}
_guardar(j) { this.recursos.push(j); return j; }
_marcar(j) { j.userData.entorno = true; j.frustumCulled = false; j.layers.set(1); return j; }
async montar(j, k) {
const l = performance.now(), m = k.casa; this._camera = k.camera;
const n = caixaDaCasa(j.grupos, j.materiais) || { minx: m.min.x, maxx: m.max.x, minz: m.min.z, maxz: m.max.z };
const o = this.reg = regiaoDe(n, 45, 1024);
let p = rasterizar(j.grupos, j.materiais, o), q = 0, r = false; this.chaoIdx = [];
for (let A = 0; A < p.grama.length; A++) q += p.grama[A];
if (q * o.cell * o.cell < 40) { p = rasterizar(j.grupos, j.materiais, o, ['grama', 'terra']); q = 0; for (let A = 0; A < p.grama.length; A++) q += p.grama[A]; r = q > 0; if (r) this.chaoIdx = gruposDeChao(j.grupos, j.materiais, ['terra']); }
if (q * o.cell * o.cell < 40) { p = rasterizar(j.grupos, j.materiais, o, 'chao-largo'); q = 0; for (let A = 0; A < p.grama.length; A++) q += p.grama[A]; r = q > 0 ? 'chao-largo' : false; if (r) this.chaoIdx = gruposDeChao(j.grupos, j.materiais, 'chao-largo'); }
this.mapa = p;
const s = performance.now() - l;
const t = {}; (j.grupos || []).forEach((A) => { const B = (j.materiais[A.mat] || {}).id || '?'; t[B] = (t[B] || 0) + Math.round((A.idx ? A.idx.length : A.pos.length / 3) / 3); });
this.info = { ids: t, regiao: { lado: Math.round(o.lado), celula: +o.cell.toFixed(3) }, areaGrama: Math.round(q * o.cell * o.cell), msRaster: Math.round(s), terraViraGrama: r };
{ let A = 1e9, B = -1, C = 1e9, D = -1; for (let E = 0; E < p.grama.length; E++) if (p.grama[E]) { const F = E % o.n, G = (E / o.n) | 0; if (F < A) A = F; if (F > B) B = F; if (G < C) C = G; if (G > D) D = G; }
if (B >= 0) this.info.caixaGrama = [o.x0 + A * o.cell, o.x0 + (B + 1) * o.cell, o.z0 + C * o.cell, o.z0 + (D + 1) * o.cell].map((E) => +E.toFixed(1)); }
if (q * o.cell * o.cell < 40) { this.info.vazio = 'sem grama na cena'; return this.info; }
const u = densidadeDeBorda(p, o), v = new Uint16Array(o.n * o.n * 2), w = a.DataUtils.toHalfFloat(0);
const x = new Uint16Array(256); for (let A = 0; A < 256; A++) x[A] = a.DataUtils.toHalfFloat(A / 255);
for (let A = 0; A < p.grama.length; A++) { v[A * 2] = a.DataUtils.toHalfFloat(p.grama[A] ? p.alt[A] : -1000); v[A * 2 + 1] = p.grama[A] ? x[u[A]] : w; }
const y = this.texAlt = this._guardar(new a.DataTexture(v, o.n, o.n, a.RGFormat, a.HalfFloatType));
y.minFilter = y.magFilter = a.NearestFilter; y.wrapS = y.wrapT = a.ClampToEdgeWrapping; y.generateMipmaps = false; y.needsUpdate = true;
const z = this.texRuido = this._guardar(new a.DataTexture(ruidoTileavel(256), 256, 256, a.RGBAFormat, a.UnsignedByteType));
z.colorSpace = a.NoColorSpace; z.wrapS = z.wrapT = a.RepeatWrapping; z.minFilter = z.magFilter = a.LinearFilter; z.generateMipmaps = false; z.needsUpdate = true;
this.cfg.grama.forEach((A) => this._camadaGrama(A));
try { await this._arvores(n, k); } catch (A) { this.info.erroArvores = String(A && A.message || A); try { console.warn('entorno (árvores):', A); } catch (B) { } }
this.info.ms = Math.round(performance.now() - l);
this.info.lamina = this.camadas.reduce((A, B) => A + B.n * B.n, 0);
return this.info;
}
_camadaGrama(j) {
const k = j.s, l = Math.ceil(2 * j.R / k), m = this.reg, n = uniform(new a.Vector2());
const o = j.forma === 3 ? [[-1, 0], [1, 0], [0, 1]] : [[-1, 0], [1, 0], [-0.62, 0.5], [0.62, 0.5], [0, 1]];
const p = this._guardar(new a.InstancedBufferGeometry());
p.setAttribute('position', new a.BufferAttribute(new Float32Array(o.flatMap((va) => [va[0], va[1], 0])), 3));
p.setIndex(j.forma === 3 ? [0, 1, 2] : [0, 1, 2, 1, 3, 2, 2, 3, 4]);
p.instanceCount = l * l;
const q = float(instanceIndex), r = floor(q.div(l)), s = q.sub(r.mul(l)), t = n.sub(l / 2);
const u = vec2(s, r).sub(t), v = t.add(u.sub(floor(u.div(l)).mul(l)));
const w = uint(v.x.add(32768)).mul(uint(73856093)).bitXor(uint(v.y.add(32768)).mul(uint(19349663)));
const x = hash(w), y = hash(w.add(uint(1))), z = hash(w.add(uint(2))), A = hash(w.add(uint(3))), B = hash(w.add(uint(4))), C = hash(w.add(uint(5))), D = hash(w.add(uint(6))), E = hash(w.add(uint(7))), F = hash(w.add(uint(8)));
const G = v.x.add(x).mul(k), H = v.y.add(y).mul(k);
const I = vec2(G.sub(m.x0), H.sub(m.z0)).div(m.lado);
const J = texture(this.texAlt, I).level(0), K = J.r;
const L = step(0, I.x).mul(step(I.x, 1)).mul(step(0, I.y)).mul(step(I.y, 1)), M = step(-500, K).mul(L);
const N = length(vec3(G, K, H).sub(this.uCam)), O = float(1).sub(smoothstep(j.R * 0.55, j.R * 0.96, N)).mul(M);
const P = texture(this.texRuido, vec2(G, H).div(PERIODO_RUIDO)).level(0), Q = P.r, R = P.g, S = P.b, T = P.a;
const U = j.ralo || [1, 0, 1], V = mix(float(U[0]), float(1), smoothstep(U[1], U[2], N));
const W = J.g.mul(V).mul(mix(0.42, 1, smoothstep(0.28, 0.52, T)));
const X = step(C, W);
const Y = z.mul(6.2831853);
const Z = mix(float(1), float(1.9), step(0.97, E));
const _ = mix(0.62, 1.4, S).mul(mix(0.82, 1.22, R));
const $ = float(j.h).mul(A.mul(0.85).add(0.55)).mul(_).mul(Z).mul(O).mul(X), aa = float(j.w).mul(B.mul(0.5).add(0.75)).mul(O);
const ba = positionGeometry.y, ca = positionGeometry.x, da = ba.mul(ba), ea = vec2(cos(Y), sin(Y)), fa = vec2(sin(Y).negate(), cos(Y));
const ga = sin(this.uT.mul(1.3).add(G.mul(0.31)).add(H.mul(0.23))).mul(0.5).add(sin(this.uT.mul(2.9).add(G.mul(0.9)).sub(H.mul(0.7))).mul(0.25)).add(0.4);
const ha = ea.mul(D.mul(0.24).add(0.06).mul($).mul(da)).add(this.uVento.mul(ga.mul(da).mul($).mul(0.5)));
const ia = vec3(G.add(fa.x.mul(ca).mul(aa)).add(ha.x), K.sub(0.015).add(ba.mul($).mul(float(1).sub(da.mul(0.16)))), H.add(fa.y.mul(ca).mul(aa)).add(ha.y));
const ja = mx_fractal_noise_float(vec2(G, H).mul(0.045), 3, 2.0, 0.5).mul(0.5).add(0.5), ka = A.mul(0.6).add(0.7);
const la = smoothstep(0.60, 0.80, Q), ma = mix(0.84, 1.16, R);
const na = mix(vec3(0.28, 0.42, 0.085), vec3(0.37, 0.37, 0.10), la), oa = vec3(0.10, 0.18, 0.035);
const pa = mix(oa, na, ba.pow(0.75)).mul(ka).mul(ma).mul(mix(0.72, 1.2, ja));
const qa = mix(vec3(1, 1, 1), vec3(1.4, 1.2, 0.6), step(0.955, F));
const ra = varying(pa.mul(qa)), sa = varying(normalize(vec3(ea.x.mul(0.45).add(fa.x.mul(ca).mul(0.35)), 1, ea.y.mul(0.45).add(fa.y.mul(ca).mul(0.35)))));
const ta = this._guardar(new a.MeshStandardNodeMaterial({ roughness: 0.62, metalness: 0, side: a.DoubleSide }));
ta.positionNode = ia; ta.colorNode = ra; ta.normalNode = transformNormalToView(sa);
const ua = this._marcar(new a.Mesh(p, ta)); ua.castShadow = false; ua.receiveShadow = true; ua.name = 'grama';
this.grupo.add(ua);
this.camadas.push({ n:l, s:k, uCell:n, mesh: ua });
}
async _arvores(j, k) {
const l = this.cfg, m = this.reg;
const n = mulberry32(7);
const o = (v, w) => {
const x = new Tree(), y = loadPreset(v); y.leaves.size *= (w || 1); x.loadFromJson(y);
const z = x.branchesMesh.geometry, A = x.leavesMesh.geometry;
z.computeBoundingBox(); A.computeBoundingBox();
const B = z.boundingBox.max.y, C = Math.max(A.boundingBox.max.x - A.boundingBox.min.x, A.boundingBox.max.z - A.boundingBox.min.z) / 2;
try { x.branchesMesh.material.dispose(); x.leavesMesh.material.dispose(); } catch (D) { }
return { gR:z, gF:A, H: Math.max(B, A.boundingBox.max.y), copa:C, tri: (x.branches.indices.length + x.leaves.indices.length) / 3, opts: x.options };
};
const p = {}, q = await this._casca();
const r = e.map((v) => {
const w = v.geometria === 'palmeira' ? gerarPalmeira(n) : o(v.perto, v.kFolha), x = v.longe ? o(v.longe, v.kFolha) : null;
if (!p[v.folha]) p[v.folha] = this._guardar(i(v.folha, mulberry32(v.folha.length * 977 + 5)));
return Object.assign({}, v, { copaK: w.copa / w.H, lod: [w, x].filter(Boolean) });
});
const s = k.camera ? [{ x: k.camera.position.x, z: k.camera.position.z, r: 5 }] : [];
const t = {};
this._especies = r; this._cascaTex = q; this._folhas = p;
this._autoArvores = this.o.auto === false ? [] : plantar({ reg:m, mapa: this.mapa, casa:j, semente: sementeDe(j), especies:r, nArv: l.arvores, nArb: l.arbustos, evitar:s, diag:t });
this.arvores = this._autoArvores.concat(this._arvoresManuais());
this.info.plantio = { casa: [j.minx, j.maxx, j.minz, j.maxz].map((v) => +v.toFixed(1)), recusas: t };
const u = (v) => Math.hypot(Math.max(j.minx - v.x, 0, v.x - j.maxx), Math.max(j.minz - v.z, 0, v.z - j.maxz));
this._autoArvores.filter((v) => v.tipo === 'arvore').sort((v, w) => u(v) - u(w)).slice(0, l.sombras).forEach((v) => { v.sombra = true; });
this.info.arvores = this.arvores.filter((v) => v.tipo === 'arvore').length; this.info.arbustos = this.arvores.filter((v) => v.tipo === 'arbusto').length;
if (!this.arvores.length) return;
this._baldesDeNovo(k.camera);
}
_arvoresManuais() {
const j = this._manual || [], k = {}; (this._especies || []).forEach((l) => { k[l.id] = l; });
return j.filter((l) => k[l.sp]).map((l) => {
const m = k[l.sp], n = l.h > 0 ? l.h : (m.alt[0] + m.alt[1]) / 2;
return { x: l.x, y: l.y, z: l.z, sp: m.id, tipo: m.tipo, h: n, r: n * m.copaK, yaw: l.yaw || 0, esc: l.esc > 0 ? l.esc : 1, sombra: m.tipo === 'arvore', manual: true, ref: l.ref };
});
}
definirAuto(j) {
if (this._autoGuardadas === undefined) this._autoGuardadas = this._autoArvores || [];
this._autoArvores = j ? this._autoGuardadas : [];
this.arvores = this._autoArvores.concat(this._arvoresManuais());
this.info = this.info || {}; this.info.arvores = this.arvores.filter((k) => k.tipo === 'arvore').length; this.info.arbustos = this.arvores.filter((k) => k.tipo === 'arbusto').length;
if (this._especies) this._baldesDeNovo(this._camera);
return j;
}
async definirManual(j) {
this._manual = Array.isArray(j) ? j : [];
if (!this._especies) await this._prepararEspecies();
const k = this.baldes.length;
this.arvores = (this._autoArvores || []).concat(this._arvoresManuais());
this.info = this.info || {};
this.info.arvores = this.arvores.filter((l) => l.tipo === 'arvore').length; this.info.arbustos = this.arvores.filter((l) => l.tipo === 'arbusto').length; this.info.manuais = this._manual.length;
this._baldesDeNovo(this._camera);
return { baldes: this.baldes.length, antes: k };
}
async _prepararEspecies() {
if (this._especies) return;
const j = mulberry32(7), k = await this._casca();
const l = {};
this._especies = e.map((m) => {
const n = m.geometria === 'palmeira' ? gerarPalmeira(j) : this._gerarEz(m.perto, m.kFolha), o = m.longe ? this._gerarEz(m.longe, m.kFolha) : null;
if (!l[m.folha]) l[m.folha] = this._guardar(i(m.folha, mulberry32(m.folha.length * 977 + 5)));
return Object.assign({}, m, { copaK: n.copa / n.H, lod: [n, o].filter(Boolean) });
});
this._cascaTex = k; this._folhas = l;
}
_gerarEz(j, k) {
const l = new Tree(), m = loadPreset(j); m.leaves.size *= (k || 1); l.loadFromJson(m);
const n = l.branchesMesh.geometry, o = l.leavesMesh.geometry;
n.computeBoundingBox(); o.computeBoundingBox();
const p = n.boundingBox.max.y, q = Math.max(o.boundingBox.max.x - o.boundingBox.min.x, o.boundingBox.max.z - o.boundingBox.min.z) / 2;
try { l.branchesMesh.material.dispose(); l.leavesMesh.material.dispose(); } catch (r) { }
return { gR:n, gF:o, H: Math.max(p, o.boundingBox.max.y), copa:q, tri: (l.branches.indices.length + l.leaves.indices.length) / 3, opts: l.options };
}
_baldesDeNovo(j) {
const k = this._especies, l = this._cascaTex, m = this._folhas;
this.baldes.forEach((o) => { [o.ramos, o.folhas].forEach((p) => { if (p.parent) p.parent.remove(p); try { p.geometry.dispose(); p.dispose(); } catch (q) { } }); });
this.baldes = []; this._matsEsp = this._matsEsp || {};
if (!this.arvores.length) return;
const n = new Set(this.arvores.map((o) => o.sp));
k.filter((o) => n.has(o.id)).forEach((o) => {
const p = this._matsEsp[o.id] || (this._matsEsp[o.id] = { r: this._materialCasca(o, l), f: this._materialFolha(o, m[o.folha]) }), q = p.r, r = p.f;
[true, false].forEach((s) => {
const t = this.arvores.filter((u) => u.sp === o.id && !!u.sombra === s).length; if (!t) return;
o.lod.forEach((u, v) => {
const w = (x, y, z) => {
const A = this._guardar(x.clone()); A.setAttribute('aBase', new a.InstancedBufferAttribute(new Float32Array(t * 4), 4));
const B = this._marcar(new a.InstancedMesh(A, y, t)); B.count = 0; B.visible = false; B.castShadow = s; B.receiveShadow = true; B.name = o.id + '-' + z + '-' + v + (s ? '-s' : '');
this.grupo.add(B); return B;
};
this.baldes.push({ sp: o.id, lod: Math.min(v, o.lod.length - 1), H: u.H, sombra:s, ramos: w(u.gR, q, 'ramos'), folhas: w(u.gF, r, 'folhas') });
});
});
});
this.info.triangulos = k.filter((o) => n.has(o.id)).reduce((o, p) => o + p.lod[0].tri, 0);
this._lodPos = null; if (j) this._atualizarLOD(j, true);
}
async _casca() {
const j = (m) => new URL('../img/texturas/entorno/casca/' + m, import.meta.url).href, k = new a.ImageLoader(), l = {};
await Promise.all([['cor', true], ['normal', false], ['rugosidade', false]].map(([m, n]) =>
k.loadAsync(j(m + '.jpg')).then((o) => {
const p = new a.Texture(o); p.colorSpace = n ? a.SRGBColorSpace : a.NoColorSpace; p.wrapS = p.wrapT = a.RepeatWrapping; p.anisotropy = this.o.aniso || 8; p.needsUpdate = true;
l[m] = this._guardar(p);
}, () => { })));
return l;
}
_vento(j) {
const k = positionLocal, l = clamp(k.y.sub(j.y).div(j.w), 0, 1), m = l.mul(l), n = j.x.mul(0.37).add(j.z.mul(0.53));
const o = sin(this.uT.mul(1.1).add(k.x.mul(0.21)).add(k.z.mul(0.17)).add(n)).mul(0.6).add(sin(this.uT.mul(2.3).add(k.x.mul(0.5)).sub(k.z.mul(0.4))).mul(0.25)).add(0.35);
return { w:m, g:o, fase:n, desloc: vec3(this.uVento.x, 0, this.uVento.y).mul(o.mul(m).mul(j.w).mul(0.02)) };
}
_materialCasca(j, k) {
const l = this._guardar(new a.MeshStandardNodeMaterial({ color: j.casca, roughness: 0.95, metalness: 0 }));
['cor', 'normal', 'rugosidade'].forEach((n) => {
if (!k[n]) return; const o = k[n].clone(); o.repeat.set(0.5, 1 / 2.5); o.needsUpdate = true; this._guardar(o);
if (n === 'cor') l.map = o; else if (n === 'normal') { l.normalMap = o; l.normalScale.set(1.1, 1.1); } else l.roughnessMap = o;
});
const m = attribute('aBase', 'vec4'); l.positionNode = positionLocal.add(this._vento(m).desloc);
return l;
}
_materialFolha(j, k) {
const l = this._guardar(new a.MeshStandardNodeMaterial({ roughness: 0.6, metalness: 0, side: a.DoubleSide, shadowSide: a.DoubleSide }));
const m = attribute('aBase', 'vec4'), n = this._vento(m), o = texture(k, uv());
const p = sin(this.uT.mul(4.3).add(n.fase.mul(3.1)).add(positionLocal.x.mul(2.3)).add(positionLocal.z.mul(1.9))).mul(uv().y).mul(0.05).mul(n.w.mul(0.6).add(0.4));
const q = positionLocal.add(n.desloc).add(vec3(p, p.mul(0.5), p.negate()));
l.positionNode = q;
const r = vec3(j.tinta[0], j.tinta[1], j.tinta[2]);
const s = vec3(m.x, m.y.add(m.w.mul(j.centroK || 0.56)), m.z), t = q.sub(s), u = m.w.mul(j.raioK || 0.5).max(0.3);
const v = normalize(normalize(t).add(vec3(0, 0.55, 0)));
const w = smoothstep(0.15, 0.95, length(t).div(u)), x = sin(q.x.mul(7.1).add(q.y.mul(5.3)).add(q.z.mul(6.7))).mul(0.07).add(1);
l.colorNode = vec4(o.rgb.mul(r).mul(mix(0.7, 1.15, w)).mul(x).mul(1.7), o.a);
l.alphaTest = 0.42;
l.maskShadowNode = o.a.greaterThan(0.42);
l.normalNode = transformNormalToView(v);
return l;
}
_atualizarLOD(j, k) {
if (!this.baldes.length) return;
const l = j.position;
if (!k && this._lodPos && this._lodPos.distanceToSquared(l) < 2.25) return;
this._lodPos = (this._lodPos || new a.Vector3()).copy(l);
const m = new a.Matrix4(), n = new a.Quaternion(), o = new a.Vector3(), p = new a.Vector3(), q = new a.Vector3(0, 1, 0);
this.baldes.forEach((r) => {
let s = 0; const t = r.ramos.instanceMatrix.array, u = r.ramos.geometry.getAttribute('aBase').array, v = r.folhas.geometry.getAttribute('aBase').array, w = r.folhas.instanceMatrix.array;
const x = this.baldes.some((y) => y.sp === r.sp && y.lod === 1);
this.arvores.forEach((y) => {
if (y.sp !== r.sp || !!y.sombra !== r.sombra) return;
const z = Math.hypot(y.x - l.x, y.z - l.z, (y.y + y.h / 2) - l.y);
const A = z < this.dLOD0 || !x ? 0 : 1;
if (A !== r.lod || z > this.dLOD1) return;
const B = y.h / r.H * y.esc; o.set(y.x, y.y - 0.05, y.z); n.setFromAxisAngle(q, y.yaw); p.set(B, B, B); m.compose(o, n, p);
m.toArray(t, s * 16); m.toArray(w, s * 16);
u[s * 4] = v[s * 4] = y.x; u[s * 4 + 1] = v[s * 4 + 1] = y.y; u[s * 4 + 2] = v[s * 4 + 2] = y.z; u[s * 4 + 3] = v[s * 4 + 3] = y.h * y.esc;
s++;
});
[r.ramos, r.folhas].forEach((y) => { y.count = s; y.visible = s > 0; y.instanceMatrix.needsUpdate = true; y.geometry.getAttribute('aBase').needsUpdate = true; });
});
}
atualizar(j, k) {
if (!this.ligado) return;
this.uT.value += Math.min(0.1, j || 0.016); this.uCam.value.copy(k.position);
this.camadas.forEach((l) => l.uCell.value.set(Math.floor(k.position.x / l.s), Math.floor(k.position.z / l.s)));
this._atualizarLOD(k, false);
}
tingirChao(j, k) {
if (!this.chaoIdx || !this.chaoIdx.length || !j) return 0;
const l = new Set(this.chaoIdx.map((o) => k.grupos[o] && k.grupos[o].pos)), m = new Map(); let n = 0;
j.traverse((o) => {
if (!o.isMesh || (o.userData && o.userData.entorno) || !o.geometry) return;
const p = o.geometry.getAttribute && o.geometry.getAttribute('position'); if (!p || !l.has(p.array)) return;
const q = o.material; if (!q || Array.isArray(q)) return;
let r = m.get(q);
if (!r) {
r = q.clone(); r.setupEnvironment = q.setupEnvironment; r.userData = Object.assign({}, q.userData); m.set(q, r);
const s = q.color || { r: 1, g: 1, b: 1 }, t = vec3(s.r, s.g, s.b);
const u = q.colorNode || (q.map ? texture(q.map, uv()).rgb.mul(t) : t);
const v = mx_fractal_noise_float(positionWorld.xz.mul(0.045), 3, 2.0, 0.5).mul(0.5).add(0.5);
const w = mix(vec3(0.42, 0.60, 0.20), vec3(0.62, 0.78, 0.30), v);
r.colorNode = mix(u, u.mul(w), this.uLig);
this._guardar(r);
}
o.material = r; n++;
});
return n;
}
ligar(j) { this.ligado = !!j; this.grupo.visible = this.ligado; this.uLig.value = this.ligado ? 1 : 0; return this.ligado; }
descartar() {
this.recursos.forEach((j) => { try { j.dispose(); } catch (k) { } }); this.recursos = [];
this.grupo.traverse((j) => { if (j.isInstancedMesh) { try { j.dispose(); } catch (k) { } } });
if (this.grupo.parent) this.grupo.parent.remove(this.grupo);
this.grupo.clear(); this.camadas = []; this.baldes = []; this.arvores = []; this.mapa = null; this.texAlt = null;
}
}
