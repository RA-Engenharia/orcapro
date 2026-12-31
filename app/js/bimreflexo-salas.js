/*RA:ea681ec25f8b6bc75c69d82ff352c296:4c27fd052a05e284c973b108c6453b94*/
export function dentroPoligono(c, d, e) {
let f = false;
for (let g = 0, h = e.length - 1; g < e.length; h = g++) {
const i = e[g][0], j = e[g][1], k = e[h][0], l = e[h][1];
if (((j > d) !== (l > d)) && (c < (k - i) * (d - j) / ((l - j) || 1e-12) + i)) f = !f;
}
return f;
}
function a(c) {
let d = 0, e = 0, f = 0;
for (let g = 0, h = c.length - 1; g < c.length; h = g++) {
const i = c[h][0] * c[g][1] - c[g][0] * c[h][1];
d += i; e += (c[h][0] + c[g][0]) * i; f += (c[h][1] + c[g][1]) * i;
}
d /= 2;
if (Math.abs(d) < 1e-9) { let g = 0, h = 0; c.forEach((i) => { g += i[0]; h += i[1]; }); return { area: 0, c: [g / c.length, h / c.length] }; }
return { area: Math.abs(d), c: [e / (6 * d), f / (6 * d)] };
}
export function salasDe(c) {
const d = c || {}, e = d.passo || 0.2, f = Math.min(255, d.teto || 64), g = [];
(d.ambientes || []).forEach((q) => {
const r = (q.contorno || []).filter((B) => B && isFinite(B[0]) && isFinite(B[1]));
if (r.length < 3 || !(q.topo > q.base)) return;
const s = a(r); if (s.area < 1.2) return;
let t = Infinity, u = Infinity, v = -Infinity, w = -Infinity;
r.forEach((B) => { t = Math.min(t, B[0]); v = Math.max(v, B[0]); u = Math.min(u, B[1]); w = Math.max(w, B[1]); });
const x = (q.furos || []).filter((B) => B && B.length >= 3);
const y = (B, C) => dentroPoligono(B, C, r) && !x.some((D) => dentroPoligono(B, C, D));
let z = s.c;
if (!y(z[0], z[1])) {
let B = null, C = Infinity;
for (let D = t + e / 2; D < v; D += e) for (let E = u + e / 2; E < w; E += e) {
if (!y(D, E)) continue; const F = (D - z[0]) ** 2 + (E - z[1]) ** 2; if (F < C) { C = F; B = [D, E]; }
}
if (!B) return; z = B;
}
const A = q.topo - q.base;
g.push({ nome: q.nome || '', min: [t, q.base, u], max: [v, q.topo, w], centro: [z[0], q.base + Math.min(1.5, A * 0.5), z[1]], area: s.area, dentro:y, reserva: false });
});
(d.caixas || []).forEach((q) => {
if (!q || !q.min || !q.max) return;
const r = q.max[0] - q.min[0], s = q.max[1] - q.min[1], t = q.max[2] - q.min[2];
if (r * t < 1.2 || s < 1.8) return;
g.push({ nome: q.nome || '', min: q.min.slice(), max: q.max.slice(), centro: [q.min[0] + r / 2, q.min[1] + Math.min(1.5, s * 0.5), q.min[2] + t / 2], area: r * t,
dentro: (u, v) => u >= q.min[0] && u <= q.max[0] && v >= q.min[2] && v <= q.max[2], reserva: false });
});
if (!g.length && d.obra && d.obra.min && d.obra.max) {
const q = d.obra, r = q.max[0] - q.min[0], s = q.max[1] - q.min[1], t = q.max[2] - q.min[2];
if (r > 0.5 && t > 0.5 && s > 0.5) g.push({ nome: 'obra', min: q.min.slice(), max: q.max.slice(), centro: [q.min[0] + r / 2, q.min[1] + Math.min(1.5, s * 0.5), q.min[2] + t / 2], area: r * t, dentro: () => true, reserva: true });
}
g.sort((q, r) => r.area - q.area); g.length = Math.min(g.length, f);
if (!g.length) return { salas: [], grade: null };
const h = [Infinity, Infinity, Infinity], i = [-Infinity, -Infinity, -Infinity];
g.forEach((q) => { for (let r = 0; r < 3; r++) { h[r] = Math.min(h[r], q.min[r]); i[r] = Math.max(i[r], q.max[r]); } });
const j = e * 3, k = h.map((q) => q - j), l = i.map((q, r) => Math.max(1, Math.ceil((q + j - k[r]) / e)));
if (l[0] * l[1] * l[2] > 24e6) return { salas: [], grade: null, erro: 'grade grande demais' };
const m = l[0], n = l[1], o = l[2], p = new Uint8Array(m * n * o);
g.forEach((q, r) => {
const s = Math.max(0, Math.floor((q.min[0] - k[0]) / e)), t = Math.min(m - 1, Math.floor((q.max[0] - k[0]) / e));
const u = Math.max(0, Math.floor((q.min[2] - k[2]) / e)), v = Math.min(o - 1, Math.floor((q.max[2] - k[2]) / e));
const w = Math.max(0, Math.floor((q.min[1] - 0.05 - k[1]) / e)), x = Math.min(n - 1, Math.floor((q.max[1] + 0.05 - k[1]) / e));
for (let y = u; y <= v; y++) for (let z = s; z <= t; z++) {
if (!q.dentro(k[0] + (z + 0.5) * e, k[2] + (y + 0.5) * e)) continue;
for (let A = w; A <= x; A++) { const B = z + m * (A + n * y); if (!p[B]) p[B] = r + 1; }
}
});
for (let q = 0; q < 2; q++) {
const r = p.slice();
for (let s = 0; s < o; s++) for (let t = 0; t < n; t++) for (let u = 0; u < m; u++) {
const v = u + m * (t + n * s); if (r[v]) continue;
const w = (u > 0 && r[v - 1]) || (u < m - 1 && r[v + 1]) || (s > 0 && r[v - m * n]) || (s < o - 1 && r[v + m * n]) || (t > 0 && r[v - m]) || (t < n - 1 && r[v + m]) || 0;
if (w) p[v] = w;
}
}
return { salas: g.map((q) => ({ nome: q.nome, min: q.min, max: q.max, centro: q.centro, area: Math.round(q.area * 100) / 100, reserva: q.reserva })), grade: { origem:k, passo:e, n:l, dados:p } };
}
export function salaDoPonto(c, d) {
if (!c) return -1;
const e = Math.floor((d[0] - c.origem[0]) / c.passo), f = Math.floor((d[1] - c.origem[1]) / c.passo), g = Math.floor((d[2] - c.origem[2]) / c.passo);
const [h, i, j] = c.n; if (e < 0 || f < 0 || g < 0 || e >= h || f >= i || g >= j) return -1;
return c.dados[e + h * (f + i * g)] - 1;
}
export function octaCod(c) {
const d = Math.abs(c[0]) + Math.abs(c[1]) + Math.abs(c[2]) || 1;
let e = c[0] / d, f = c[2] / d;
if (c[1] < 0) { const g = e, h = f; e = (1 - Math.abs(h)) * (g >= 0 ? 1 : -1); f = (1 - Math.abs(g)) * (h >= 0 ? 1 : -1); }
return [e * 0.5 + 0.5, f * 0.5 + 0.5];
}
export function octaDec(c, d) {
let e = c * 2 - 1, f = d * 2 - 1; const g = 1 - Math.abs(e) - Math.abs(f), h = Math.max(-g, 0);
e += e >= 0 ? -h : h; f += f >= 0 ? -h : h;
const i = Math.hypot(e, g, f) || 1; return [e / i, g / i, f / i];
}
export function projetarCaixa(c, d, e, f, g) {
let h = Infinity;
for (let k = 0; k < 3; k++) { const l = Math.abs(d[k]) < 1e-5 ? (d[k] < 0 ? -1e-5 : 1e-5) : d[k]; h = Math.min(h, Math.max((f[k] - c[k]) / l, (e[k] - c[k]) / l)); }
h = Math.max(h, 0);
const i = [c[0] + d[0] * h - g[0], c[1] + d[1] * h - g[1], c[2] + d[2] * h - g[2]], j = Math.hypot(i[0], i[1], i[2]) || 1;
return [i[0] / j, i[1] / j, i[2] / j];
}
function b(c) { let d = c >>> 0; d = ((d << 16) | (d >>> 16)) >>> 0; d = (((d & 0x55555555) << 1) | ((d & 0xAAAAAAAA) >>> 1)) >>> 0; d = (((d & 0x33333333) << 2) | ((d & 0xCCCCCCCC) >>> 2)) >>> 0; d = (((d & 0x0F0F0F0F) << 4) | ((d & 0xF0F0F0F0) >>> 4)) >>> 0; d = (((d & 0x00FF00FF) << 8) | ((d & 0xFF00FF00) >>> 8)) >>> 0; return d / 4294967296; }
export function amostrasGGX(c, d, e) {
const f = new Float32Array((c - 1) * d * 4), g = 4 * Math.PI / (6 * e * e);
for (let h = 1; h < c; h++) {
const i = h / (c - 1), j = Math.max(i * i, 1e-4), k = j * j;
for (let l = 0; l < d; l++) {
const m = (l + 0.5) / d, n = b(l), o = 2 * Math.PI * n;
const p = Math.sqrt((1 - m) / (1 + (k - 1) * m)), q = Math.sqrt(Math.max(0, 1 - p * p));
const r = [q * Math.cos(o), q * Math.sin(o), p], s = [2 * p * r[0], 2 * p * r[1], 2 * p * r[2] - 1];
const t = (k - 1) * p * p + 1, u = k / (Math.PI * t * t), v = u / 4;
const w = 1 / (d * v + 1e-6), x = Math.max(0, 0.5 * Math.log2(w / g) + 1);
const y = ((h - 1) * d + l) * 4; f[y] = s[0]; f[y + 1] = s[1]; f[y + 2] = s[2]; f[y + 3] = x;
}
}
return f;
}
export function planosDoPiso(c, d, e) {
const f = d ? d.length : c.length / 3, g = e || 0.01, h = [], i = [];
for (let j = 0; j < f; j += 3) {
const k = d ? d[j] : j, l = d ? d[j + 1] : j + 1, m = d ? d[j + 2] : j + 2;
const n = c[k * 3], o = c[k * 3 + 1], p = c[k * 3 + 2], q = c[l * 3], r = c[l * 3 + 1], s = c[l * 3 + 2], t = c[m * 3], u = c[m * 3 + 1], v = c[m * 3 + 2];
const w = [q - n, r - o, s - p], x = [t - n, u - o, v - p];
const y = w[1] * x[2] - w[2] * x[1], z = w[2] * x[0] - w[0] * x[2], A = w[0] * x[1] - w[1] * x[0], B = Math.hypot(y, z, A);
if (B < 1e-9 || z / B < 0.99) { i.push(k, l, m); continue; }
const C = (o + r + u) / 3;
let D = h.find((E) => Math.abs(E.y - C) < g);
if (!D) { D = { y:C, area: 0, tri: [], min: [Infinity, Infinity], max: [-Infinity, -Infinity] }; h.push(D); }
D.area += B / 2; D.tri.push(k, l, m);
D.min[0] = Math.min(D.min[0], n, q, t); D.min[1] = Math.min(D.min[1], p, s, v); D.max[0] = Math.max(D.max[0], n, q, t); D.max[1] = Math.max(D.max[1], p, s, v);
}
h.sort((j, k) => k.area - j.area);
return { planos:h, resto:i };
}
