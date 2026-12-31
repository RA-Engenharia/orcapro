/*RA:1b8d4f71a9961571a43e852d01c95e40:bde430ed695cbffd927440fb16dae562*/
import * as CORE from '../bim/vendor/jsm/pathtracer/three/three.core.js';
import * as GPU from '../bim/vendor/jsm/pathtracer/three/three.webgpu.js';
import { uniform, vec3, float } from '../bim/vendor/jsm/pathtracer/three/three.tsl.js';
const a = Object.assign({}, CORE, GPU);
function b(f) { return f.map((g) => (g <= 0.04045 ? g / 12.92 : Math.pow((g + 0.055) / 1.055, 2.4))); }
function c(f) { return f.map((g) => (g <= 0.0031308 ? g * 12.92 : 1.055 * Math.pow(g, 1 / 2.4) - 0.055)); }
function d(f) { return '#' + f.map((g) => ('0' + Math.round(Math.max(0, Math.min(1, g)) * 255).toString(16)).slice(-2)).join(''); }
function e(f) { const g = /^#?([0-9a-f]{6})$/i.exec(String(f || '')); return g ? [1, 3, 5].map((h) => parseInt(g[1].slice(h, h + 2), 16) / 255) : null; }
export function razaoDeCor(f, g) {
return [0, 1, 2].map((h) => Math.max(0.02, Math.min(8, g[h] / Math.max(0.01, f[h]))));
}
export class MateriaisCena {
constructor(f) {
this.vivo = f; this.itens = new Map();
this._monta = false;
}
varrer() {
const f = this.vivo, g = f.scene; this.itens.clear(); if (!g) return this;
const h = f._cenaMats, i = new Map();
if (h && h.mats) h.mats.forEach((k, l) => { if (k && h.params[l]) i.set(k, h.params[l]); });
const j = typeof window !== 'undefined' ? window.RenderMat : null;
g.traverse((k) => {
if (!k.isMesh || !k.material || (k.userData && (k.userData.entorno || k.userData.cenaObj || k.userData.verso))) return;
const l = Array.isArray(k.material) ? k.material[0] : k.material, m = l && l.userData && l.userData.id;
if (!m || m === 'espelho' || l.userData.planar) return;
let n = this.itens.get(m);
if (!n) { n = { id:m, nome: m, ms: [], seen: new Set() }; this.itens.set(m, n); }
if (n.seen.has(l)) return; n.seen.add(l);
const o = i.get(l) || null;
if (o && o.nome && n.nome === m) n.nome = o.nome;
if (j && n.nome === m && j.material) { try { const p = j.material(m); if (p && p.nome) n.nome = p.nome; } catch (p) { } }
n.ms.push({ m:l, p:o, orig: null });
});
this.itens.forEach((k) => this._capacidades(k));
return this;
}
_capacidades(f) {
const g = (l) => f.ms.some(l);
const h = g((l) => l.p && l.p.textura && l.p.textura.tipo === 'cc0');
const i = g((l) => l.m.userData && l.m.userData.mat2k);
const j = g((l) => l.p && l.p.textura && l.p.textura.tipo === 'rejunte');
f.textura = h ? ((f.ms.find((l) => l.p && l.p.textura && l.p.textura.slug) || {}).p || {}).textura.slug : '';
f.cap = {
cor: !j, rugosidade: true, metal: true, verniz: true,
relevo: h && !i, escala: h && !i
};
f.vidro = g((l) => l.m.transmission > 0);
const k = f.ms[0];
f.valores = { cor: d(k.p ? k.p.corSrgb : c([k.m.color.r, k.m.color.g, k.m.color.b])), rugosidade: +(k.p ? k.p.rugosidade : k.m.roughness).toFixed(3),
metal: +(k.p ? k.p.metalicidade : k.m.metalness).toFixed(3), verniz: +(k.m.clearcoat || 0).toFixed(3), relevo: k.p && k.p.relevo != null ? +k.p.relevo : 0, escala: 1 };
}
lista() {
if (!this.itens.size) this.varrer();
const f = [];
this.itens.forEach((g) => f.push({ id: g.id, nome: g.nome, textura: g.textura, cap: g.cap, vidro: g.vidro, n: g.ms.length, valores: Object.assign({}, g.valores), editado: !!g.editado }));
return f.sort((g, h) => g.nome.localeCompare(h.nome, 'pt-BR'));
}
_guardar(f) {
if (f.orig) return f.orig; const g = f.m;
f.orig = { cor: g.color.clone(), rug: g.roughness, metal: g.metalness, coat: g.clearcoat || 0, ns: g.normalScale ? g.normalScale.clone() : null, repeat: null,
colorNode: g.colorNode || null, roughnessNode: g.roughnessNode || null };
return f.orig;
}
aplicar(f, g) {
if (!this.itens.size) this.varrer();
const h = this.itens.get(f); if (!h) return { ok: false, motivo: 'material ' + f + ' não está na cena' };
const i = { ok: true, aplicado: [], ignorado: [], recompilou: false }, j = g || {};
for (const k of h.ms) {
try {
const l = k.m, m = this._guardar(k), n = k.p, o = !!(l.userData && l.userData.mat2k);
if (j.cor !== undefined) {
const p = e(j.cor);
if (!p || !h.cap.cor) { if (!i.ignorado.includes('cor')) i.ignorado.push('cor'); }
else {
const q = b(p), r = n ? n.cor : [m.cor.r, m.cor.g, m.cor.b];
const s = razaoDeCor(r, q);
if (o) {
if (!k.uTinta) {
k.uTinta = uniform(new a.Vector3(1, 1, 1));
if (l.colorNode) { l.colorNode = l.colorNode.mul(k.uTinta); l.needsUpdate = true; i.recompilou = true; }
}
k.uTinta.value.set(s[0], s[1], s[2]);
} else if (n && n.textura && n.textura.tipo === 'cc0') {
l.color.setRGB(Math.min(8, m.cor.r * s[0]), Math.min(8, m.cor.g * s[1]), Math.min(8, m.cor.b * s[2]), a.LinearSRGBColorSpace);
} else l.color.setRGB(q[0], q[1], q[2], a.LinearSRGBColorSpace);
if (!i.aplicado.includes('cor')) i.aplicado.push('cor');
}
}
if (j.rugosidade !== undefined) {
const p = Math.max(0, Math.min(1, +j.rugosidade));
if (o && l.roughnessNode) {
if (!k.uRug) { k.uRug = uniform(1); l.roughnessNode = (m.roughnessNode || l.roughnessNode).mul(k.uRug); l.needsUpdate = true; i.recompilou = true; }
k.uRug.value = Math.max(0.05, Math.min(8, p / Math.max(0.05, n ? n.rugosidade : m.rug)));
} else l.roughness = p;
if (!i.aplicado.includes('rugosidade')) i.aplicado.push('rugosidade');
}
if (j.metal !== undefined) { l.metalness = Math.max(0, Math.min(1, +j.metal)); if (!i.aplicado.includes('metal')) i.aplicado.push('metal'); }
if (j.verniz !== undefined) {
const p = Math.max(0, Math.min(1, +j.verniz)), q = (l.clearcoat || 0) > 0;
l.clearcoat = p; if (l.clearcoatRoughness == null || l.clearcoatRoughness === 0) l.clearcoatRoughness = 0.08;
if (q !== p > 0) { l.needsUpdate = true; i.recompilou = true; }
if (!i.aplicado.includes('verniz')) i.aplicado.push('verniz');
}
if (j.relevo !== undefined) {
if (h.cap.relevo && l.normalMap && l.normalScale) { const p = Math.max(0, Math.min(2, +j.relevo)); l.normalScale.set(p, p); if (!i.aplicado.includes('relevo')) i.aplicado.push('relevo'); }
else if (!i.ignorado.includes('relevo')) i.ignorado.push('relevo');
}
if (j.escala !== undefined) {
if (h.cap.escala && l.map) {
const p = Math.max(0.25, Math.min(4, +j.escala));
[l.map, l.normalMap, l.roughnessMap].forEach((q) => {
if (!q) return; if (!q.userData.cenaRep0) q.userData.cenaRep0 = [q.repeat.x, q.repeat.y];
q.repeat.set(q.userData.cenaRep0[0] / p, q.userData.cenaRep0[1] / p);
});
if (!i.aplicado.includes('escala')) i.aplicado.push('escala');
} else if (!i.ignorado.includes('escala')) i.ignorado.push('escala');
}
} catch (l) { i.ok = false; i.motivo = String(l && l.message || l); try { console.warn('material da cena:', l); } catch (m) { } }
}
h.editado = true;
Object.keys(j).forEach((k) => { if (i.aplicado.includes(k)) h.valores[k] = j[k]; });
this.vivo.mexeu();
return i;
}
inspecionar(f) {
const g = this.itens.get(f); if (!g || !g.ms.length) return null;
const h = g.ms[0], i = h.m;
return { cor: i.color.toArray(), tinta: h.uTinta ? h.uTinta.value.toArray() : null, rugosidade: i.roughness, rugK: h.uRug ? h.uRug.value : null, metal: i.metalness, verniz: i.clearcoat || 0, editado: !!g.editado, dois: !!(i.userData && i.userData.mat2k) };
}
restaurar(f) {
const g = this.itens.get(f); if (!g) return false;
g.ms.forEach((h) => {
const i = h.orig; if (!i) return; const j = h.m;
j.color.copy(i.cor); j.roughness = i.rug; j.metalness = i.metal;
if ((j.clearcoat || 0) > 0 !== i.coat > 0) j.needsUpdate = true;
j.clearcoat = i.coat; if (i.ns && j.normalScale) j.normalScale.copy(i.ns);
if (h.uTinta) h.uTinta.value.set(1, 1, 1);
if (h.uRug) h.uRug.value = 1;
[j.map, j.normalMap, j.roughnessMap].forEach((k) => { if (k && k.userData.cenaRep0) k.repeat.set(k.userData.cenaRep0[0], k.userData.cenaRep0[1]); });
});
g.editado = false; this._capacidades(g); this.vivo.mexeu(); return true;
}
sincronizar(f) {
if (!this.itens.size) this.varrer();
const g = f || {}, h = {};
this.itens.forEach((i, j) => {
if (g[j]) { h[j] = this.aplicar(j, g[j]); }
else if (i.editado) { this.restaurar(j); }
});
return h;
}
materialSob(f, g) {
const h = this.vivo; if (!h.scene || !h.camera) return null;
const i = new a.Raycaster(); i.setFromCamera(new a.Vector2(f * 2 - 1, 1 - g * 2), h.camera);
const j = []; h.scene.traverse((l) => {
if (!l.isMesh || !l.visible || l.isInstancedMesh || !l.material || (l.userData && (l.userData.entorno || l.userData.cenaObj || l.userData.verso))) return;
j.push(l);
});
const k = i.intersectObjects(j, false);
for (const l of k) { const m = Array.isArray(l.object.material) ? l.object.material[0] : l.object.material, n = m && m.userData && m.userData.id; if (n && n !== 'espelho') return n; }
return null;
}
descartar() { this.itens.clear(); }
}
