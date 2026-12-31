/*RA:decc5663c89b6b85db8d4fb1d6eb1cee:3d0890fb56704875907d8e33bc227d65*/
export const COMANDO_GERAL = 'cmd-geral';
function a(g) { return String(g == null ? '' : g).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
export function idComando(g, h) { return 'cmd-' + g + '-' + a(h || 'geral').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
function b(g, h, i) { let j = false; for (let k = 0, l = g.length - 1; k < g.length; l = k++) { const m = g[k], n = g[l]; if (((m[1] > i) !== (n[1] > i)) && (h < (n[0] - m[0]) * (i - m[1]) / (n[1] - m[1]) + m[0])) j = !j; } return j; }
function c(g) { let h = 0; for (let i = 0; i < g.length; i++) { const j = g[i], k = g[(i + 1) % g.length]; h += j[0] * k[1] - k[0] * j[1]; } return Math.abs(h) / 2; }
export function salaDoPonto(g, h, i, j) {
let k = null, l = Infinity;
(g || []).forEach((m) => {
if (m.min && m.max) {
if (h < m.min[0] || h > m.max[0] || j < m.min[2] || j > m.max[2] || i < m.min[1] - 0.3 || i > m.max[1] + 0.6) return;
const o = (m.max[0] - m.min[0]) * (m.max[2] - m.min[2]); if (o < l) { l = o; k = m; } return;
}
if (!m.contorno || m.contorno.length < 3) return;
if (i < m.base - 0.3 || i > m.topo + 0.6) return;
if (!b(m.contorno, h, j) || (m.furos || []).some((o) => o && o.length > 2 && b(o, h, j))) return;
const n = m.area || (m.area = c(m.contorno)); if (n < l) { l = n; k = m; }
});
return k;
}
export function comandosDe(g, h, i) {
i = i || {};
const j = [], k = {}, l = {};
(g || []).forEach((m) => {
if (!m || !Array.isArray(m.posicao)) return;
let n = String(m.comando || m.circuito || '').trim(), o = null;
o = salaDoPonto(h, m.posicao[0], m.posicao[1], m.posicao[2]);
if (!n) n = o ? idComando(o.id, 'geral') : COMANDO_GERAL;
let p = k[n];
if (p == null) {
p = k[n] = j.length;
const t = (i.nomes && i.nomes[n]) || (o ? o.nome : (n === COMANDO_GERAL ? 'Geral' : n));
j.push({ id:n, nome:t, ambiente: o ? o.id : null, luzes: [], cor: [0, 0, 0], fluxo: 0, ligado: !(i.estado && i.estado[n] === false) });
}
const q = j[p], r = +m.fluxo || 0, s = m.cor || [1, 1, 1];
q.luzes.push(m.id); q.fluxo += r; q.cor[0] += s[0] * r; q.cor[1] += s[1] * r; q.cor[2] += s[2] * r;
l[m.id] = p;
});
j.forEach((m) => { const n = 0.2126 * m.cor[0] + 0.7152 * m.cor[1] + 0.0722 * m.cor[2]; m.cor = n > 0 ? m.cor.map((o) => o / n) : [1, 1, 1]; });
return { comandos: j, indice:k, deLuz:l };
}
export function comandoDoModulo(g, h) { const i = String(g || '').split(',').map((j) => j.trim()).filter(Boolean); return i.length ? i[Math.max(0, Math.min(i.length - 1, h | 0))] : null; }
const d = new Float32Array(1), e = new Uint32Array(d.buffer);
let f = null;
export function tabelaMeio() {
if (f) return f;
f = new Float32Array(65536);
for (let g = 0; g < 65536; g++) {
const h = g & 0x8000 ? -1 : 1, i = (g >> 10) & 0x1f, j = g & 0x3ff;
f[g] = i === 0 ? h * Math.pow(2, -14) * (j / 1024) : (i === 31 ? (j ? NaN : h * Infinity) : h * Math.pow(2, i - 15) * (1 + j / 1024));
}
return f;
}
export function paraMeio(g) {
d[0] = g; const h = e[0], i = (h >>> 16) & 0x8000; let j = ((h >>> 23) & 0xff) - 127 + 15, k = h & 0x7fffff;
if (j >= 31) return i | 0x7bff;
if (j <= 0) { if (j < -10) return i; k = (k | 0x800000) >> (1 - j); return i | ((k + 0x1000) >> 13); }
const l = i | (j << 10) | ((k + 0x1000) >> 13);
return l;
}
export function mesclar(g, h, i, j) {
const k = j || tabelaMeio(), l = Math.min(g.length, h.length) >> 2, m = paraMeio(i + 1);
let n = 0, o = 0, p = 0, q = 0;
for (let r = 0; r < l; r++) {
const s = r * 4;
if (k[h[s + 3]] < -0.5) continue;
const t = 0.2126 * k[h[s]] + 0.7152 * k[h[s + 1]] + 0.0722 * k[h[s + 2]];
if (!(t > 1e-6)) continue;
n++; q += t;
const u = g[s] ? k[g[s + 1]] : -1, v = g[s + 2] ? k[g[s + 3]] : -1;
if (!g[s]) { g[s] = m; g[s + 1] = paraMeio(t); }
else if (!g[s + 2]) { g[s + 2] = m; g[s + 3] = paraMeio(t); }
else {
const w = u <= v ? 0 : 2, x = Math.min(u, v);
if (t > x) { g[s + w] = m; g[s + w + 1] = paraMeio(t); p += x; } else p += t;
o++;
}
}
return { texels:n, descartados: o, energiaDescartada: p, energia: q };
}
export function luzDoTexel(g, h, i, j, k) {
const l = k || tabelaMeio(), m = h * 4, n = [0, 0, 0];
[0, 2].forEach((o) => {
if (!g[m + o]) return;
const p = Math.round(l[g[m + o]]) - 1, q = l[g[m + o + 1]], r = j[p] ? 1 : 0, s = i[p] || [1, 1, 1];
n[0] += q * s[0] * r; n[1] += q * s[1] * r; n[2] += q * s[2] * r;
});
return n;
}
export function comporSondas(g, h, i, j) {
const k = g[0].length >> 2, l = h ? h.n : 0, m = h ? h.dados : null;
const n = j || g.map((o) => new Float32Array(o.length));
for (let o = 0; o < 6; o++) n[o].set(g[o]);
if (!l) return n;
for (let o = 0; o < k; o++) {
if (g[0][o * 4 + 3] < 0) continue;
for (let p = 0; p < l; p++) {
if (!i[p]) continue;
const q = (o * l + p) * 18;
for (let r = 0; r < 6; r++) { const s = o * 4; n[r][s] += m[q + r * 3]; n[r][s + 1] += m[q + r * 3 + 1]; n[r][s + 2] += m[q + r * 3 + 2]; }
}
}
return n;
}
