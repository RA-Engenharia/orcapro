/*RA:b34d5b4914b08ea30e6f8916d10e01b4:59aef118fc499f06a1ea42219cc9dbfd*/
const a = 'data/ceus-hdri.json';
let b = null;
const c = new Map();
export async function manifesto() {
if (!b) b = fetch(a, { cache: 'no-cache' }).then((h) => { if (!h.ok) throw new Error(a + ' ' + h.status); return h.json(); });
return b;
}
export function escolher(h, i, j) {
const k = (m) => h.filter((n) => n.tipo === m);
const l = (m, n) => m.slice().sort((o, p) => Math.abs(o.sol.elevacao - n) - Math.abs(p.sol.elevacao - n))[0];
if (i < -6) return k('noite')[0] || null;
if (i < 3) return k('entardecer-azul')[0] || k('por-do-sol')[0] || null;
if (j >= 0.65) return l(k('nublado'), i) || null;
if (j >= 0.25) return l(k('parcialmente-nublado'), i) || null;
if (i < 12) return k('por-do-sol')[0] || null;
return l(h.filter((m) => /^limpo/.test(m.tipo)), i) || null;
}
export function lerHdr(h) {
const i = new Uint8Array(h); let j = 0;
const k = () => { let s = ''; while (j < i.length && i[j] !== 10) s += String.fromCharCode(i[j++]); j++; return s; };
const l = k(); if (!/^#\?(RADIANCE|RGBE)/.test(l)) throw new Error('não é um arquivo .hdr (Radiance)');
for (;;) { const s = k(); if (s === '' || j >= i.length) break; if (/^FORMAT=/.test(s) && !/32-bit_rle_rgbe/.test(s)) throw new Error('formato .hdr não suportado: ' + s); }
const m = /-Y\s+(\d+)\s+\+X\s+(\d+)/.exec(k()); if (!m) throw new Error('resolução do .hdr não reconhecida');
const n = +m[1], o = +m[2], p = new Uint8Array(o * n * 4), q = new Uint8Array(o * 4);
for (let s = 0; s < n; s++) {
if (o >= 8 && o < 32768 && i[j] === 2 && i[j + 1] === 2 && ((i[j + 2] << 8) | i[j + 3]) === o) {
j += 4;
for (let t = 0; t < 4; t++) {
let u = 0;
while (u < o) {
let v = i[j++];
if (v > 128) { v -= 128; const w = i[j++]; for (let x = 0; x < v; x++) q[(u++) * 4 + t] = w; }
else { for (let w = 0; w < v; w++) q[(u++) * 4 + t] = i[j++]; }
}
}
p.set(q, s * o * 4);
} else { p.set(i.subarray(j, j + o * 4), s * o * 4); j += o * 4; }
}
const r = new Float32Array(o * n * 4);
for (let s = 0; s < o * n; s++) {
const t = p[s * 4 + 3];
if (t) { const u = Math.pow(2, t - 136); r[s * 4] = p[s * 4] * u; r[s * 4 + 1] = p[s * 4 + 1] * u; r[s * 4 + 2] = p[s * 4 + 2] * u; }
r[s * 4 + 3] = 1;
}
return { largura: o, altura: n, dados: r };
}
export async function carregar(h) {
if (!c.has(h)) c.set(h, fetch(h).then((i) => { if (!i.ok) throw new Error(h + ' ' + i.status); return i.arrayBuffer(); }).then(lerHdr));
return c.get(h);
}
const d = (h, i) => 0.2126 * h[i] + 0.7152 * h[i + 1] + 0.0722 * h[i + 2];
function e(h) {
const i = h.largura, j = h.altura, k = h.dados; let l = 0;
for (let m = Math.floor(j / 2); m < j; m++) {
const n = ((m + 0.5) / j - 0.5) * Math.PI, o = Math.cos(n) * (Math.PI / j) * (2 * Math.PI / i), p = Math.sin(n);
if (p <= 0) continue;
for (let q = 0; q < i; q++) l += d(k, (m * i + q) * 4) * p * o;
}
return l;
}
export function preparar(h, i, j, k) {
const l = h.largura, m = h.altura, n = h.dados, o = new Float32Array(l * m * 4);
const p = Math.atan2(j[2], j[0]) / (2 * Math.PI) + 0.5;
const q = ((p - i.sol.azimuteU) % 1 + 1) % 1, r = Math.round(q * l);
for (let w = 0; w < m; w++) {
const x = m - 1 - w;
for (let y = 0; y < l; y++) {
const z = (w * l + y) * 4, A = (x * l + ((y + r) % l)) * 4;
o[A] = n[z]; o[A + 1] = n[z + 1]; o[A + 2] = n[z + 2]; o[A + 3] = 1;
}
}
const s = { largura: l, altura: m, dados: o };
if (i.sol && i.sol.visivel) {
const w = i.sol.elevacao * Math.PI / 180, x = (i.sol.azimuteU + q) % 1, y = (x - 0.5) * 2 * Math.PI;
const z = [Math.cos(w) * Math.cos(y), Math.sin(w), Math.cos(w) * Math.sin(y)];
const A = (G, H) => { const I = ((H + 0.5) / m - 0.5) * Math.PI, J = ((G + 0.5) / l - 0.5) * 2 * Math.PI; return [Math.cos(I) * Math.cos(J), Math.sin(I), Math.cos(I) * Math.sin(J)]; };
const B = Math.round((w / Math.PI + 0.5) * m - 0.5), C = Math.ceil(9 / 180 * m) + 1;
const D = [0, 0, 0]; let E = 0; const F = [];
for (let G = Math.max(0, B - C); G <= Math.min(m - 1, B + C); G++) for (let H = -Math.ceil(C / Math.max(0.2, Math.cos(w))) - 2; H <= Math.ceil(C / Math.max(0.2, Math.cos(w))) + 2; H++) {
const I = ((Math.round(x * l) + H) % l + l) % l, J = A(I, G), K = Math.acos(Math.max(-1, Math.min(1, J[0] * z[0] + J[1] * z[1] + J[2] * z[2]))) * 180 / Math.PI, L = (G * l + I) * 4;
if (K >= 4 && K <= 8) { D[0] += o[L]; D[1] += o[L + 1]; D[2] += o[L + 2]; E++; } else if (K < 4) F.push(L);
}
if (E) {
D[0] /= E; D[1] /= E; D[2] /= E; const G = 0.2126 * D[0] + 0.7152 * D[1] + 0.0722 * D[2];
F.forEach((H) => { if (d(o, H) > 20 * G) { o[H] = D[0]; o[H + 1] = D[1]; o[H + 2] = D[2]; } });
}
}
const t = e(s), u = k ? e(k) : 0;
const v = t > 0 && u > 0 ? u / t : 1;
for (let w = 0; w < o.length; w += 4) { o[w] *= v; o[w + 1] *= v; o[w + 2] *= v; }
s.foto = { id: i.id, nome: i.nome, autores: i.autores, link: i.link, escala: v, giroGraus: Math.round(q * 360) };
return s;
}
let f = null;
async function g(h) {
if (h && h.fonte === false) return null;
if (h && h.fonte) return h.fonte;
if (!f) f = import('./bimpesado.js').catch(() => null);
return f;
}
export async function ceuFoto(h) {
const i = await manifesto(), j = i.ceus || [];
const k = (h.id && j.find((p) => p.id === h.id)) || escolher(j, h.elevacao, h.nuvens || 0);
if (!k) return null;
const l = k.arquivos[h.resolucao || '2k'] || k.arquivos['1k'];
let m = l;
const n = await g(h);
if (n) {
const p = await n.disponiveis([l]);
if (p.urls[l]) m = p.urls[l];
else if (p.desconhecidos.indexOf(l) < 0) {
n.baixar([l], { rotulo: 'céu de alta qualidade' }).then((q) => { if (q && q.ok && typeof h.aoChegar === 'function') { try { h.aoChegar(k.id); } catch (r) { } } });
return null;
}
}
const o = await carregar(m);
return preparar(o, k, h.solDir, h.ref);
}
