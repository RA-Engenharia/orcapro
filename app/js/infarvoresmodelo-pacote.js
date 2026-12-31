/* OrcaPRO-pacote:infarvoresmodelo-pacote — gerado de js/infarvoresmodelo.js por tools/construir-pacotes-js.js. NÃO EDITE. */
import { Tree } from '../bim/vendor/jsm/ez-tree/tree.js';
import { loadPreset } from '../bim/vendor/jsm/ez-tree/presets.js';
function a(l, m) { for (const n in m) { if (m[n] && typeof m[n] === 'object' && !Array.isArray(m[n]) && l[n] && typeof l[n] === 'object') a(l[n], m[n]); else l[n] = m[n]; } return l; }
export const ESPECIES = {
pequi: { base: 'Oak Medium', ajuste: {
seed: 4417, branch: { length: { 0: 24, 1: 13, 2: 12, 3: 8 }, radius: { 0: 2.0, 1: 0.8, 2: 0.7, 3: 0.7 }, gnarliness: { 0: 0.30, 1: 0.34, 2: 0.36, 3: 0.04 }, angle: { 1: 78, 2: 66, 3: 58 }, children: { 0: 6, 1: 5, 2: 3 }, start: { 1: 0.30, 2: 0.3, 3: 0.3 }, taper: { 0: 0.62, 1: 0.7, 2: 0.7, 3: 0.7 } },
leaves: { count: 9, size: 8.2, sizeVariance: 0.30, angle: 52, start: 0.12, alphaTest: 0.5 } } },
ipe: { base: 'Ash Medium', ajuste: {
seed: 9051, branch: { length: { 0: 34, 1: 15, 2: 13, 3: 7 }, radius: { 0: 1.5, 1: 0.7, 2: 0.7, 3: 0.7 }, gnarliness: { 0: 0.10, 1: 0.20, 2: 0.26, 3: 0.03 }, angle: { 1: 54, 2: 58, 3: 56 }, children: { 0: 5, 1: 4, 2: 3 }, start: { 1: 0.42, 2: 0.3, 3: 0.3 } },
leaves: { count: 10, size: 7.4, sizeVariance: 0.30, angle: 46, start: 0.10, alphaTest: 0.5 } } },
jatoba: { base: 'Oak Large', ajuste: {
seed: 6203, branch: { length: { 0: 38, 1: 17, 2: 14, 3: 8 }, radius: { 0: 2.4, 1: 0.9, 2: 0.7, 3: 0.7 }, gnarliness: { 0: 0.12, 1: 0.22, 2: 0.28, 3: 0.03 }, angle: { 1: 66, 2: 60, 3: 56 }, children: { 0: 5, 1: 4, 2: 3 }, start: { 1: 0.40, 2: 0.3, 3: 0.3 } },
leaves: { count: 9, size: 9.0, sizeVariance: 0.28, angle: 40, start: 0.10, alphaTest: 0.5 } } },
galeria: { base: 'Ash Medium', ajuste: {
seed: 1789, branch: { length: { 0: 50, 1: 16, 2: 13, 3: 7 }, radius: { 0: 1.5, 1: 0.7, 2: 0.7, 3: 0.7 }, gnarliness: { 0: 0.10, 1: 0.2, 2: 0.26, 3: 0.03 }, angle: { 1: 48, 2: 54, 3: 52 }, children: { 0: 6, 1: 4, 2: 3 }, start: { 1: 0.46, 2: 0.3, 3: 0.3 }, force: { direction: { x: 0, y: 1, z: 0 }, strength: 0.02 } },
leaves: { count: 12, size: 6.2, sizeVariance: 0.30, angle: 42, start: 0.08, alphaTest: 0.5 } } },
eucalipto: { base: 'Ash Small', ajuste: {
seed: 7731, branch: { levels: 2, length: { 0: 62, 1: 13, 2: 8, 3: 4 }, radius: { 0: 1.1, 1: 0.6, 2: 0.7, 3: 0.7 }, gnarliness: { 0: 0.03, 1: 0.12, 2: 0.16, 3: 0.03 }, angle: { 1: 36, 2: 40, 3: 40 }, children: { 0: 9, 1: 4, 2: 3 }, start: { 1: 0.58, 2: 0.3, 3: 0.3 }, taper: { 0: 0.8, 1: 0.7, 2: 0.7, 3: 0.7 }, force: { direction: { x: 0, y: 1, z: 0 }, strength: 0.03 } },
leaves: { count: 8, size: 7.0, sizeVariance: 0.25, angle: 30, start: 0.06, alphaTest: 0.5 } } },
cerrado: { base: 'Oak Small', ajuste: {
seed: 3355, branch: { length: { 0: 15, 1: 11, 2: 9, 3: 6 }, radius: { 0: 1.6, 1: 0.8, 2: 0.7, 3: 0.7 }, gnarliness: { 0: 0.48, 1: 0.45, 2: 0.4, 3: 0.05 }, angle: { 1: 70, 2: 64, 3: 58 }, children: { 0: 6, 1: 4, 2: 3 }, start: { 1: 0.20, 2: 0.3, 3: 0.3 }, taper: { 0: 0.6, 1: 0.7, 2: 0.7, 3: 0.7 } },
leaves: { count: 7, size: 5.6, sizeVariance: 0.35, angle: 58, start: 0.10, alphaTest: 0.5 } } }
};
export const IDS = ['pequi', 'ipe', 'jatoba', 'galeria', 'eucalipto', 'cerrado'];
function b(l) {
const m = ESPECIES[l]; if (!m) return null;
const n = loadPreset(m.base);
a(n, JSON.parse(JSON.stringify(m.ajuste)));
if (n.leaves) { n.leaves.count = Math.max(1, Math.round(n.leaves.count * c)); n.leaves.size = n.leaves.size * d; }
return n;
}
const c = 1.5, d = 0.84;
function e(l, m) {
const n = b(l); if (!n) return null;
if (m) a(n, m);
const o = new Tree();
const p = [];
const q = o.generateBranch.bind(o);
o.generateBranch = function (t) { const u = o.branches.indices.length; q(t); p.push({ nivel: t.level, i0: u, i1: o.branches.indices.length }); };
o.options.copy(n);
o.generate();
const r = o.branchesMesh.geometry, s = o.leavesMesh.geometry;
return {
levels: n.branch.levels, faixas: p,
b: { pos: r.attributes.position.array, nor: r.attributes.normal.array, uv: r.attributes.uv.array, idx: r.index.array },
l: { pos: s.attributes.position.array, nor: s.attributes.normal.array, uv: s.attributes.uv.array, idx: s.index.array }
};
}
function f(l, m) { const n = Array.from(l).sort((o, p) => o - p); return n.length ? n[Math.min(n.length - 1, Math.max(0, Math.round(m * (n.length - 1))))] : 0; }
function g(l, m) {
const n = new Map(), o = [], p = [], q = [], r = [];
function s(t) { let u = n.get(t); if (u === undefined) { u = o.length / 3; n.set(t, u); o.push(l.pos[t * 3], l.pos[t * 3 + 1], l.pos[t * 3 + 2]); p.push(l.nor[t * 3], l.nor[t * 3 + 1], l.nor[t * 3 + 2]); q.push(l.uv[t * 2], l.uv[t * 2 + 1]); } return u; }
for (let t = 0; t < l.idx.length; t += 3) { if (!m(t)) continue; r.push(s(l.idx[t]), s(l.idx[t + 1]), s(l.idx[t + 2])); }
return { pos: new Float32Array(o), nor: new Float32Array(p), uv: new Float32Array(q), idx: new Uint32Array(r) };
}
function h(l, m, n) {
const o = [], p = [], q = [], r = [], s = l.pos.length / 12;
for (let t = 0; t < s; t++) {
if (m > 1 && ((t >> 1) % m) !== 0) continue;
const u = t * 4, v = o.length / 3;
const w = (l.pos[(u + 1) * 3] + l.pos[(u + 2) * 3]) / 2, x = (l.pos[(u + 1) * 3 + 1] + l.pos[(u + 2) * 3 + 1]) / 2, y = (l.pos[(u + 1) * 3 + 2] + l.pos[(u + 2) * 3 + 2]) / 2;
for (let z = 0; z < 4; z++) {
const A = u + z;
o.push(w + (l.pos[A * 3] - w) * n, x + (l.pos[A * 3 + 1] - x) * n, y + (l.pos[A * 3 + 2] - y) * n);
p.push(l.nor[A * 3], l.nor[A * 3 + 1], l.nor[A * 3 + 2]); q.push(l.uv[A * 2], l.uv[A * 2 + 1]);
}
r.push(v, v + 1, v + 2, v, v + 2, v + 3);
}
return { pos: new Float32Array(o), nor: new Float32Array(p), uv: new Float32Array(q), idx: new Uint32Array(r) };
}
const i = {};
export const NV_FOLHA = 2;
function j(l, m) {
const n = new Float32Array(l.length); let o = 0; for (let p = 0; p < m.length; p++) o = (Math.imul(o, 31) + m.charCodeAt(p)) | 0;
for (let p = 0; p * 8 < l.length; p++) {
let q = (Math.imul(p + 1, 2654435761) ^ o) >>> 0; q = Math.imul(q ^ (q >>> 15), 2246822519) >>> 0; q ^= q >>> 13;
const r = (q >>> 0) % NV_FOLHA;
for (let s = 0; s < 4; s++) { n[p * 8 + s * 2] = (l[p * 8 + s * 2] + r) / NV_FOLHA; n[p * 8 + s * 2 + 1] = l[p * 8 + s * 2 + 1]; }
}
return n;
}
export function gerar(l) {
if (i[l]) return i[l];
const m = e(l); if (!m) return null;
let n = 0, o = Infinity;
for (let J = 1; J < m.b.pos.length; J += 3) { if (m.b.pos[J] > n) n = m.b.pos[J]; if (m.b.pos[J] < o) o = m.b.pos[J]; }
for (let J = 1; J < m.l.pos.length; J += 3) if (m.l.pos[J] > n) n = m.l.pos[J];
const p = n - o, q = 1 / p;
function r(J) { const K = new Float32Array(J.pos.length); for (let L = 0; L < K.length; L += 3) { K[L] = J.pos[L] * q; K[L + 1] = (J.pos[L + 1] - o) * q; K[L + 2] = J.pos[L + 2] * q; } return { pos: K, nor: J.nor, uv: J.uv, idx: J.idx }; }
const s = r(m.b), t = r(m.l);
t.uv = j(t.uv, l);
const u = [], v = [], w = [], x = [];
for (let J = 0; J < t.pos.length; J += 12) {
let K = 0, L = 0, M = 0; for (let N = 0; N < 4; N++) { K += t.pos[J + N * 3]; L += t.pos[J + N * 3 + 1]; M += t.pos[J + N * 3 + 2]; }
u.push(K / 4); v.push(L / 4); w.push(M / 4);
}
const y = f(u, 0.5), z = f(w, 0.5), A = f(v, 0.08), B = f(v, 0.92);
for (let J = 0; J < u.length; J++) x.push(Math.sqrt((u[J] - y) * (u[J] - y) + (w[J] - z) * (w[J] - z)));
const C = Math.max(0.05, f(x, 0.94)), D = (A + B) / 2, E = Math.max(0.05, (B - A) / 2);
const F = new Set(); m.faixas.forEach(function (J) { if (J.nivel >= m.levels) for (let K = J.i0; K < J.i1; K++) F.add(K); });
const G = g(s, function (J) { return !F.has(J); });
const H = h(t, 2, 1.45);
const I = { id: l, b: s, l: t, b1: G, l1: H, R: C, cx: y, cz: z, cy: D, ch: E, H0: p, nTri0: (s.idx.length + t.idx.length) / 3, nTri1: (G.idx.length + H.idx.length) / 3 };
i[l] = I; return I;
}
const k = { ESPECIES: ESPECIES, IDS: IDS, gerar: gerar, versao: 1 };
if (typeof window !== 'undefined') { window.InfArvoresModelo = k; try { window.dispatchEvent(new Event('infarvoresmodelo')); } catch (l) {} }
export default k;
//# sourceMappingURL=infarvoresmodelo-pacote.js.map
