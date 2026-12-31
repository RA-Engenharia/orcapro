/*RA:a8c17a46a9aa42e2fdb010f4698e2655:e59b455d207b9db63d067517320551ee*/
export const VERSAO = 1;
const a = 640 * 1048576, b = 8;
const c = (e) => Array.from(new Uint8Array(e), (f) => f.toString(16).padStart(2, '0')).join('');
export async function resumo(e) {
const f = typeof globalThis !== 'undefined' && globalThis.crypto && globalThis.crypto.subtle;
const g = typeof e === 'string' ? new TextEncoder().encode(e) : (ArrayBuffer.isView(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : new Uint8Array(e));
if (f) return c(await f.digest('SHA-256', g));
let h = 0x811c9dc5, i = 0x01000193 ^ 0xabcdef;
for (let j = 0; j < g.length; j++) { h = Math.imul(h ^ g[j], 0x01000193) >>> 0; i = Math.imul(i ^ g[g.length - 1 - j], 0x85ebca6b) >>> 0; }
return 'f' + h.toString(16).padStart(8, '0') + i.toString(16).padStart(8, '0') + g.length.toString(16);
}
export function chaveSol(e) {
if (!e) return 'sem-sol';
const f = (h, i) => Math.round(h * i) / i, g = (h) => (h > 0 ? Math.round(Math.log(h) / Math.log(1.02)) : 0);
return JSON.stringify({ d: e.direcao.map((h) => f(h, 100)), l: g(e.lux), c: (e.cor || []).map((h) => f(h, 50)) });
}
export function chaveCeu(e) {
if (!e) return 'sem-ceu';
let f = 0, g = 0; const h = e.dados || [], i = Math.max(1, Math.floor(h.length / 4 / 4096)) * 4;
for (let l = 0; l < h.length; l += i) { f += h[l] + h[l + 1] + h[l + 2]; g += 3; }
const j = g ? f / g : 0, k = e.foto || null;
return JSON.stringify({ w: e.largura, h: e.altura, m: j > 0 ? Math.round(Math.log(j) / Math.log(1.05)) : 0, foto: k ? { id: k.id || null, escala: k.escala != null ? +(+k.escala).toPrecision(3) : null, giro: k.giroGraus != null ? Math.round(k.giroGraus) : null } : null });
}
export async function chaveDe(e) { return resumo(JSON.stringify({ v: VERSAO, ...e })); }
let d = null;
export function resumoDoCodigo(e, f) {
if (d) return d;
const g = f || (typeof fetch === 'function' ? fetch : null);
d = (async () => {
if (!g) return 'sem-fetch';
const h = await Promise.all(e.map((i) => g(i).then((j) => (j.ok ? j.text() : 'http' + j.status), () => 'erro')));
return resumo(h.join('\u0001'));
})();
return d;
}
export function _esquecerCodigo() { d = null; }
export function armazemIDB(e) {
const f = e || 'orcapro-luz-cache';
let g = null;
const h = () => g || (g = new Promise((j, k) => {
const l = indexedDB.open(f, 1);
l.onupgradeneeded = () => { const m = l.result; m.createObjectStore('dados'); m.createObjectStore('meta'); };
l.onsuccess = () => j(l.result); l.onerror = () => k(l.error || new Error('IndexedDB'));
}));
const i = (j) => new Promise((k, l) => { j.onsuccess = () => k(j.result); j.onerror = () => l(j.error); });
return {
async get(j) { const k = await h(); return i(k.transaction('dados').objectStore('dados').get(j)); },
async put(j, k, l) {
const m = await h();
return new Promise((n, o) => { const p = m.transaction(['dados', 'meta'], 'readwrite'); p.objectStore('dados').put(k, j); p.objectStore('meta').put(l, j); p.oncomplete = () => n(true); p.onerror = p.onabort = () => o(p.error || new Error('gravação cancelada')); });
},
async del(j) { const k = await h(); return new Promise((l) => { const m = k.transaction(['dados', 'meta'], 'readwrite'); m.objectStore('dados').delete(j); m.objectStore('meta').delete(j); m.oncomplete = m.onerror = m.onabort = () => l(true); }); },
async metas() { const j = await h(); const k = j.transaction('meta').objectStore('meta'); const l = await i(k.getAllKeys()), m = await i(k.getAll()); return l.map((n, o) => Object.assign({ k:n }, m[o])); }
};
}
export function armazemMemoria() {
const e = new Map(), f = new Map();
return { async get(g) { return e.has(g) ? e.get(g) : undefined; }, async put(g, h, i) { e.set(g, h); f.set(g, i); return true; }, async del(g) { e.delete(g); f.delete(g); return true; }, async metas() { return Array.from(f, ([g, h]) => Object.assign({ k:g }, h)); } };
}
export class LuzCache {
constructor(e) { this.a = e; this.ultimo = null; }
async ler(e, f) {
const g = performance.now();
try { const h = await this.a.get(e + ':' + f); if (!h || h.chave !== e || h.versao !== VERSAO) return null; this.ultimo = { tipo:f, ms: Math.round(performance.now() - g), bytes: h.bytes }; return h.valor; }
catch (h) { return null; }
}
async gravar(e, f, g, h) {
try {
await this.a.put(e + ':' + f, { chave:e, versao: VERSAO, valor:g }, { chave:e, tipo:f, t: Date.now(), bytes:h });
await this.podar(e + ':' + f);
return { ok: true, bytes:h };
} catch (i) { return { ok: false, erro: String(i && i.message || i) }; }
}
async podar(e) {
const f = (await this.a.metas()).sort((i, j) => j.t - i.t);
let g = 0, h = 0;
for (const i of f) {
g += i.bytes || 0; h++;
if (i.k !== e && (g > a || h > b)) { g -= i.bytes || 0; h--; await this.a.del(i.k); }
}
return { entradas: h, bytes: g };
}
async limpar() { for (const e of await this.a.metas()) await this.a.del(e.k); }
}
