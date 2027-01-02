/*RA:6e44efcfa092a822b73a44eefa4d1939:b60d064fe786730d6d3a82f0b8574075*/
import * as THREE from '../bim/vendor/jsm/pathtracer/three/three.module.js';
import { PathTracingSceneGenerator, PhysicalPathTracingMaterial } from '../bim/vendor/jsm/pathtracer/three-gpu-pathtracer.module.js';
export const LUGARES = {
indice: (b) => b.bvh.index, posicao: (b) => b.bvh.position, caixas: (b) => b.bvh.bvhBounds, ramos: (b) => b.bvh.bvhContents,
atributos: (b) => b.attributesArray, material: (b) => b.materialIndexAttribute
};
const a = ['format', 'type', 'internalFormat', 'minFilter', 'magFilter', 'generateMipmaps', 'unpackAlignment', 'flipY', 'normalized'];
export function empacotar(b) {
const c = new THREE.Scene(), d = {};
b.forEach((j, k) => {
if (!j.pos || !j.pos.length) return;
const l = new THREE.BufferGeometry();
l.setAttribute('position', new THREE.BufferAttribute(j.pos, 3));
l.setAttribute('normal', new THREE.BufferAttribute(j.nor, 3));
l.setAttribute('uv', new THREE.BufferAttribute(j.uv, 2));
if (j.cor) l.setAttribute('color', new THREE.BufferAttribute(j.cor, 4));
if (j.idx) l.setIndex(new THREE.BufferAttribute(j.idx, 1));
const m = d[j.mat] || (d[j.mat] = new THREE.MeshBasicMaterial()); m.userData.grupo = j.mat;
const n = new THREE.Mesh(l, m);
n.uuid = ('0000000' + k).slice(-8);
c.add(n);
});
c.updateMatrixWorld(true);
const e = new PathTracingSceneGenerator(c), f = e.generate();
e.staticGeometryGenerator = null; c.clear();
const g = new PhysicalPathTracingMaterial(), h = f.geometry.attributes, i = {};
g.bvh.updateFrom(f.bvh); e.bvh = null; f.bvh = null;
g.attributesArray.updateFrom(h.normal, h.tangent, h.uv, h.color);
g.materialIndexAttribute.updateFrom(h.materialIndex);
Object.keys(LUGARES).forEach((j) => {
const k = LUGARES[j](g), l = k.image, m = {};
a.forEach((n) => { if (k[n] !== undefined) m[n] = k[n]; });
i[j] = { dados: l.data, largura: l.width, altura: l.height, camadas: l.depth || 1, campos:m };
});
return { texturas: i, materiais: f.materials.map((j) => j.userData.grupo) };
}
if (typeof WorkerGlobalScope !== 'undefined' && globalThis instanceof WorkerGlobalScope) {
globalThis.onmessage = (b) => {
try {
const c = empacotar(b.data.grupos);
globalThis.postMessage({ pacote: c }, Object.keys(c.texturas).map((d) => c.texturas[d].dados.buffer));
} catch (c) { globalThis.postMessage({ erro: String(c && c.message || c) }); }
};
}
export const PEQUENA = 60000;
export function pedirPacote(b, c) {
let d = null, e = null, f = false;
const g = b.reduce((i, j) => i + (j.idx ? j.idx.length : j.pos ? j.pos.length / 3 : 0), 0);
const h = new Promise((i, j) => {
e = (l, m) => { if (f) return; f = true; if (d) { d.terminate(); d = null; } if (m) j(m); else i(l); };
const k = () => { try { e(empacotar(b)); } catch (l) { e(null, l); } };
if (g <= PEQUENA || typeof Worker === 'undefined') { k(); return; }
try { d = new Worker(c || new URL('./bimrenderpacote.js', import.meta.url), { type: 'module' }); } catch (l) { d = null; k(); return; }
d.onerror = (l) => { if (f) return; if (l && l.preventDefault) l.preventDefault(); const m = d; d = null; if (m) m.terminate(); k(); };
d.onmessage = (l) => { const m = l.data || {}; if (m.erro) e(null, new Error(m.erro)); else e(m.pacote); };
d.postMessage({ grupos: b.map((l) => ({ mat: l.mat, pos: l.pos, nor: l.nor, uv: l.uv, idx: l.idx, cor: l.cor })) });
});
return { promessa:h, cancela: () => e(null) };
}
