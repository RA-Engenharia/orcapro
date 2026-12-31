/*RA:5ad1534c1e8a14092e1cf304127d4d69:07bfceb120fe0f8991e2d92b929fd0f5*/
export function triangulosAbertos(b, c, d) {
const e = b.length / 3, f = Math.floor((c ? c.length : e) / 3), g = 1 / (d || 1e-4);
if (!f) return [];
const h = new Int32Array(e), i = new Map();
for (let r = 0; r < e; r++) {
const s = Math.round(b[r * 3] * g) + ',' + Math.round(b[r * 3 + 1] * g) + ',' + Math.round(b[r * 3 + 2] * g);
let t = i.get(s); if (t === undefined) { t = i.size; i.set(s, t); } h[r] = t;
}
const j = (r, s) => h[c ? c[3 * r + s] : 3 * r + s];
const k = new Int32Array(i.size); for (let r = 0; r < k.length; r++) k[r] = r;
const l = (r) => { while (k[r] !== r) { k[r] = k[k[r]]; r = k[r]; } return r; };
const m = (r, s) => { r = l(r); s = l(s); if (r !== s) k[r] = s; };
const n = new Map(), o = new Uint8Array(f);
for (let r = 0; r < f; r++) {
const s = j(r, 0), t = j(r, 1), u = j(r, 2);
if (s === t || t === u || s === u) { o[r] = 1; continue; }
m(s, t); m(t, u);
for (const [v, w] of [[s, t], [t, u], [u, s]]) { const x = v < w ? v * 4194304 + w : w * 4194304 + v; n.set(x, (n.get(x) || 0) + 1); }
}
const p = new Set();
n.forEach((r, s) => { if (r === 1) p.add(l(Math.floor(s / 4194304))); });
const q = [];
for (let r = 0; r < f; r++) if (!o[r] && p.has(l(j(r, 0)))) q.push(r);
return q;
}
export function geometriaVerso(b, c, d, e) {
const f = c.getAttribute('position'), g = c.getAttribute('normal'), h = c.getAttribute('uv'), i = c.index, j = d.length * 3;
const k = new Float32Array(j * 3), l = g ? new Float32Array(j * 3) : null, m = h ? new Float32Array(j * 2) : null;
const n = e == null ? 0.003 : e, o = (r, s) => (i ? i.getX(3 * r + s) : 3 * r + s);
let p = 0;
for (const r of d) {
const s = o(r, 0), t = o(r, 1), u = o(r, 2);
const v = f.getX(t) - f.getX(s), w = f.getY(t) - f.getY(s), x = f.getZ(t) - f.getZ(s), y = f.getX(u) - f.getX(s), z = f.getY(u) - f.getY(s), A = f.getZ(u) - f.getZ(s);
let B = w * A - x * z, C = x * y - v * A, D = v * z - w * y; const E = Math.hypot(B, C, D) || 1; B /= E; C /= E; D /= E;
for (const F of [s, u, t]) {
k[p * 3] = f.getX(F) + B * n; k[p * 3 + 1] = f.getY(F) + C * n; k[p * 3 + 2] = f.getZ(F) + D * n;
if (l) { const G = g.getX(F), H = g.getY(F), I = g.getZ(F), J = (G * B + H * C + I * D) >= 0 ? -1 : 1; l[p * 3] = J * G; l[p * 3 + 1] = J * H; l[p * 3 + 2] = J * I; }
if (m) { m[p * 2] = h.getX(F); m[p * 2 + 1] = h.getY(F); }
p++;
}
}
const q = new b.BufferGeometry();
q.setAttribute('position', new b.BufferAttribute(k, 3));
if (l) q.setAttribute('normal', new b.BufferAttribute(l, 3));
if (m) q.setAttribute('uv', new b.BufferAttribute(m, 2));
q.computeBoundingBox(); q.computeBoundingSphere();
return q;
}
function a(b, c, d, e, f) {
const g = [];
for (let h = 0; h < 3; h++) { const i = d ? d.getX(3 * e + h) : 3 * e + h; f.fromBufferAttribute(b, i).applyMatrix4(c); g.push(Math.round(f.x * 1000) + ',' + Math.round(f.y * 1000) + ',' + Math.round(f.z * 1000)); }
return g.sort().join('|');
}
export function adicionarVersos(b, c, d, e) {
const f = performance.now(), g = [], h = new b.Vector3();
c.traverse((v) => {
if (!v.isMesh || v.isInstancedMesh || !v.geometry || !v.material || (v.userData && (v.userData.verso || v.userData.temVerso || v.userData.entorno))) return;
const w = v.material; if (Array.isArray(w) || w.side !== b.FrontSide || w.transmission > 0 || w.transparent) return;
if (d && d(v) === false) return;
if (!v.geometry.getAttribute('position')) return;
v.updateMatrixWorld(true); g.push(v);
});
const i = new Map();
g.forEach((v) => { const w = v.geometry, x = w.getAttribute('position'), y = w.index, z = Math.floor((y ? y.count : x.count) / 3); for (let A = 0; A < z; A++) { const B = a(x, v.matrixWorld, y, A, h); i.set(B, (i.get(B) || 0) + 1); } });
const j = []; let k = 0, l = 0, m = 0;
const n = (e || []).filter((v) => v && Array.isArray(v.posicao)).map((v) => ({ p: v.posicao, r: Math.max(+v.largura || 0.2, +v.profundidade || 0.2) / 2 + 0.15 }));
const o = new b.Vector3();
const p = (v, w, x, y) => {
if (!n.length) return false;
o.set(0, 0, 0); for (let z = 0; z < 3; z++) { h.fromBufferAttribute(v, x ? x.getX(3 * y + z) : 3 * y + z); o.add(h); } o.multiplyScalar(1 / 3).applyMatrix4(w);
for (const z of n) { const A = o.x - z.p[0], B = o.y - z.p[1], C = o.z - z.p[2]; if (A * A + B * B + C * C < z.r * z.r) return true; }
return false;
};
const q = [], r = g.reduce((v, w) => { const x = w.geometry; return v + Math.floor((x.index ? x.index.count : x.getAttribute('position').count) / 3); }, 0);
const s = new Float32Array(r * 9); let t = 0;
g.forEach((v) => {
const w = v.geometry, x = w.getAttribute('position'), y = w.index, z = Math.floor((y ? y.count : x.count) / 3);
q.push(t / 9);
for (let A = 0; A < z; A++) for (let B = 0; B < 3; B++) { h.fromBufferAttribute(x, y ? y.getX(3 * A + B) : 3 * A + B).applyMatrix4(v.matrixWorld); s[t++] = h.x; s[t++] = h.y; s[t++] = h.z; }
});
const u = new Uint8Array(r); triangulosAbertos(s, null).forEach((v) => { u[v] = 1; });
g.forEach((v, w) => {
const x = v.geometry, y = x.getAttribute('position'), z = x.index, A = Math.floor((z ? z.count : y.count) / 3), B = q[w];
const C = []; for (let F = 0; F < A; F++) if (u[B + F]) C.push(F);
const D = C.filter((F) => {
if (i.get(a(y, v.matrixWorld, z, F, h)) >= 2) { l++; return false; }
if (p(y, v.matrixWorld, z, F)) { m++; return false; }
return true;
});
if (!D.length) return;
const E = new b.Mesh(geometriaVerso(b, x, D), v.material);
E.matrixAutoUpdate = v.matrixAutoUpdate; E.position.copy(v.position); E.quaternion.copy(v.quaternion); E.scale.copy(v.scale);
E.castShadow = false; E.receiveShadow = v.receiveShadow; E.userData.verso = true; E.name = (v.name || '') + ' (verso)';
v.userData.temVerso = true; j.push([v.parent || c, E]); k += D.length;
});
j.forEach(([v, w]) => v.add(w));
return { malhas: j.length, triangulos: k, gemeos: l, luminaria: m, ms: Math.round(performance.now() - f) };
}
