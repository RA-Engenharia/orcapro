/*RA:5b08e64c5bd65857e8e32429f7f7a284:049fc44ce704e3ad23155c86f2579307*/
import * as CORE from '../bim/vendor/jsm/pathtracer/three/three.core.js';
import * as GPU from '../bim/vendor/jsm/pathtracer/three/three.webgpu.js';
import {
uniform, uniformArray, texture, texture3D, cubeTexture, reflector, vec2, vec3, vec4, float, int, select, abs, max, min, clamp, floor,
normalize, dot, cross, mix, smoothstep, step, screenCoordinate, Loop, Fn, positionWorld, normalWorld, normalView, clearcoatNormalView,
roughness, clearcoatRoughness, positionViewDirection, cameraWorldMatrix, pow4
} from '../bim/vendor/jsm/pathtracer/three/three.tsl.js';
import { salasDe, amostrasGGX, planosDoPiso } from './bimreflexo-salas.js';
const a = Object.assign({}, CORE, GPU);
const b = 6;
const c = 9;
const d = 1 / (1.2 * Math.pow(2, c));
const e = 64;
const f = {
leve: { T: 64, S: 64, K: 24, planos: 0, escPlanar: 0.5 },
alta: { T: 128, S: 128, K: 48, planos: 1, escPlanar: 0.5 },
ultra: { T: 128, S: 128, K: 64, planos: 2, escPlanar: 0.5 }
};
function g(j) {
const k = abs(j.x).add(abs(j.y)).add(abs(j.z)), l = j.x.div(k), m = j.z.div(k);
const n = select(l.greaterThanEqual(0), float(1), float(-1)), o = select(m.greaterThanEqual(0), float(1), float(-1));
const p = select(j.y.lessThan(0), float(1).sub(abs(m)).mul(n), l), q = select(j.y.lessThan(0), float(1).sub(abs(l)).mul(o), m);
return vec2(p, q).mul(0.5).add(0.5);
}
function h(j) {
const k = j.mul(2).sub(1), l = float(1).sub(abs(k.x)).sub(abs(k.y)), m = max(l.negate(), 0);
const n = k.x.add(select(k.x.greaterThanEqual(0), m.negate(), m)), o = k.y.add(select(k.y.greaterThanEqual(0), m.negate(), m));
return normalize(vec3(n, l, o));
}
function i(j, k) {
return pow4(j).mix(positionViewDirection.negate().reflect(k), k).normalize().transformDirection(cameraWorldMatrix);
}
export class ReflexoObra {
constructor(j, k, l) {
this.vivo = j; this.desligado = !!l;
const m = this.q = f[k] || f.alta;
this.T = m.T; this.S = m.S; this.K = m.K;
this.salas = []; this.grade = null; this._pisos = []; this.planos = []; this._ocultar = [];
this._refletores = []; this.cadencia = !(j.o && j.o.cadenciaRefletor === false);
this._fila = []; this._sig = ''; this._tMudou = 0; this._ms = [];
this.info = { salas: 0, planos: [], capturas: 0, pronta: false };
const n = this._atlasVazio = new a.DataTexture(new Uint16Array(4), 1, 1, a.RGBAFormat, a.HalfFloatType); n.needsUpdate = true;
const o = this._gradeVazia = new a.Data3DTexture(new Uint8Array(1), 1, 1, 1); o.format = a.RedFormat; o.type = a.UnsignedByteType; o.minFilter = o.magFilter = a.NearestFilter; o.unpackAlignment = 1; o.needsUpdate = true;
this.atlasNo = texture(n, vec2(0));
this.gradeNo = texture3D(o, vec3(0));
this.uAtiva = uniform(0); this.uCaptura = uniform(0); this.uEsc = uniform(1); this.uPlanar = uniform(1);
this.uGOrig = uniform(new a.Vector3()); this.uGTam = uniform(new a.Vector3(1, 1, 1)); this.uAltura = uniform(1);
this.uCx = uniformArray(Array.from({ length: e * 3 }, () => new a.Vector4()), 'vec4');
}
_prep(j) {
if (this._p) return this._p;
const k = positionWorld, l = normalWorld;
const m = this.gradeNo.sample(k.sub(this.uGOrig).div(this.uGTam)).level(0).r;
const n = floor(m.mul(255).add(0.5)).sub(1).toVar('rfIdx');
const o = int(max(n, 0)).toVar('rfI');
const p = this.uCx.element(o.mul(3)).xyz.toVar('rfMin'), q = this.uCx.element(o.mul(3).add(1)).xyz.toVar('rfMax'), r = this.uCx.element(o.mul(3).add(2)).toVar('rfC');
const s = smoothstep(-0.2, 0.05, dot(l, normalize(r.xyz.sub(k))));
const t = mix(float(1), smoothstep(0.75, 0.35, j), r.w);
const u = step(0, n).mul(s).mul(t).mul(this.uAtiva).mul(this.uCaptura.oneMinus()).toVar('rfW');
return { P:k, i:o, mn:p, mx:q, c: r.xyz, w:u };
}
_radiancia(j, k, l) {
const m = this.T, n = b;
const o = vec3(select(k.x.greaterThanEqual(0), float(1), float(-1)), select(k.y.greaterThanEqual(0), float(1), float(-1)), select(k.z.greaterThanEqual(0), float(1), float(-1)));
const p = max(abs(k), vec3(1e-5)).mul(o);
const q = max(j.mx.sub(j.P).div(p), j.mn.sub(j.P).div(p));
const r = max(min(min(q.x, q.y), q.z), 0);
const s = g(normalize(j.P.add(k.mul(r)).sub(j.c)));
const t = clamp(l, 0, 1).mul(n - 1), u = floor(t), v = min(u.add(1), n - 1), w = t.sub(u);
const x = float(j.i).mul(m).add(0.5).add(s.y.mul(m - 1)).div(this.uAltura);
const y = (B) => B.mul(m).add(0.5).add(s.x.mul(m - 1)).div(n * m);
const z = this.atlasNo.sample(vec2(y(u), x)).level(0).rgb, A = this.atlasNo.sample(vec2(y(v), x)).level(0).rgb;
return mix(z, A, w).mul(this.uEsc);
}
aplicar(j, k, l) {
if (this.desligado) return;
this._p = null;
const m = this._prep(l);
k.radiance.assign(mix(k.radiance, this._radiancia(m, i(roughness, normalView), roughness), m.w));
const n = k.lightingModel && k.lightingModel.clearcoatRadiance;
if (n) {
n.assign(mix(n, this._radiancia(m, i(clearcoatRoughness, clearcoatNormalView), clearcoatRoughness), m.w));
const o = j.material && j.material.userData && j.material.userData.planar;
if (o) {
const p = clamp(clearcoatRoughness.mul(18), 0, 6);
n.assign(mix(n, o.level(p).rgb, this.uPlanar.mul(this.uCaptura.oneMinus())));
}
}
this._p = null;
}
pegarPiso(j, k, l) {
if (this.desligado || !this.q.planos || !l || !k || l.transmissao > 0 || l.metalicidade > 0.5) return false;
const m = (l.clearcoat || 0) >= 0.3 && (l.clearcoatRugosidade == null ? 1 : l.clearcoatRugosidade) <= 0.3;
if (!m && !(l.rugosidade <= 0.3)) return false;
this._pisos.push({ geo:j, m:k, p:l }); return true;
}
_subGeo(j, k) {
const l = new Map(), m = [], n = new Uint32Array(k.length);
for (let p = 0; p < k.length; p++) { let q = l.get(k[p]); if (q === undefined) { q = m.length; l.set(k[p], q); m.push(k[p]); } n[p] = q; }
const o = new a.BufferGeometry();
['position', 'normal', 'uv', 'color'].forEach((p) => {
const q = j.getAttribute(p); if (!q) return;
const r = q.itemSize, s = new Float32Array(m.length * r);
for (let t = 0; t < m.length; t++) for (let u = 0; u < r; u++) s[t * r + u] = q.array[m[t] * r + u];
o.setAttribute(p, new a.BufferAttribute(s, r));
});
o.setIndex(new a.BufferAttribute(n, 1)); o.computeBoundingBox();
return o;
}
montarPisos(j) {
const k = this.vivo, l = [];
this._pisos.forEach((n) => {
const o = n.geo.getAttribute('position').array, p = n.geo.index ? n.geo.index.array : null;
n.r = planosDoPiso(o, p, 0.01); n.escolhidos = [];
n.r.planos.forEach((q) => l.push({ c:n, pl:q }));
});
const m = [];
l.forEach((n) => { let o = m.find((p) => Math.abs(p.y - n.pl.y) < 0.01); if (!o) { o = { y: n.pl.y, area: 0, maior: null }; m.push(o); } o.area += n.pl.area; if (!o.maior || n.pl.area > o.maior.pl.area) o.maior = n; });
m.sort((n, o) => o.area - n.area);
m.slice(0, this.q.planos).filter((n) => n.maior.pl.area >= 6).forEach((n) => n.maior.c.escolhidos.push(n.maior.pl));
this._pisos.forEach((n) => {
const o = n.r.resto.slice();
n.r.planos.forEach((p) => { if (n.escolhidos.indexOf(p) < 0) for (let q = 0; q < p.tri.length; q++) o.push(p.tri[q]); });
if (!n.escolhidos.length) { const p = new a.Mesh(n.geo, n.m); p.castShadow = true; p.receiveShadow = true; j.add(p); return; }
if (o.length) { const p = new a.Mesh(this._subGeo(n.geo, o), n.m); p.castShadow = true; p.receiveShadow = true; j.add(p); }
n.escolhidos.forEach((p) => {
const q = reflector({ resolutionScale: this.q.escPlanar, generateMipmaps: true, bounces: false });
q.target.position.set((p.min[0] + p.max[0]) / 2, p.y + 0.0005, (p.min[1] + p.max[1]) / 2);
q.target.quaternion.setFromUnitVectors(new a.Vector3(0, 0, 1), new a.Vector3(0, 1, 0));
q.target.updateMatrixWorld(); j.add(q.target);
this.limitar(q, new a.Box3(new a.Vector3(p.min[0], p.y - 0.05, p.min[1]), new a.Vector3(p.max[0], p.y + 0.05, p.max[1])).expandByScalar(0.3), { semEntorno: true });
const r = k._material(n.p); r.userData.planar = q; r.userData.id = n.p.id;
const s = new a.Mesh(this._subGeo(n.geo, p.tri), r); s.castShadow = true; s.receiveShadow = true; s.userData.pisoPlanar = true;
j.add(s);
this.planos.push({ refl:q, mat:r, malha: s, base: n.m, area: Math.round(p.area * 10) / 10, y: Math.round(p.y * 1000) / 1000, material: n.p.id });
});
n.geo.dispose();
});
this._pisos = [];
this.info.planos = this.planos.map((n) => ({ material: n.material, area: n.area, y: n.y }));
}
static coletar(j) {
const k = typeof globalThis !== 'undefined' ? globalThis : window, l = j || [0, 0, 0], m = [], n = [];
try {
const o = k.BIM && k.BIM.editarEstado && k.BIM.editarEstado(), p = (o && o.estado && o.estado.ambientes) || [];
p.forEach((q) => {
const r = q && q.calc; if (!r || !r.contorno || !r.contorno.length) return;
if (/c[eé]u\s*aberto|descoberto|^aberto$/i.test(String(q.acabForro || ''))) return;
const s = (t) => [(t.x != null ? t.x : t[0]) - l[0], (t.z != null ? t.z : t[1]) - l[2]];
m.push({ nome: q.nome, contorno: r.contorno.map(s), furos: (r.furos || []).map((t) => (t || []).map(s)), base: r.base - l[1], topo: r.topo - l[1] });
});
} catch (o) { }
try {
const o = k.BIM && k.BIM.renderFonte && k.BIM.renderFonte(), p = new a.Box3(), q = {};
(o && o.modelos || []).forEach((r) => {
if (!r.grupo || r.mid === 'edit') return;
r.grupo.updateMatrixWorld(true);
r.grupo.children.forEach((s) => {
if (!s.isMesh || String(s.userData && s.userData.tipo || '').toUpperCase() !== 'IFCSPACE' || !s.geometry) return;
if (!s.geometry.boundingBox) s.geometry.computeBoundingBox();
p.copy(s.geometry.boundingBox).applyMatrix4(s.matrixWorld);
const t = r.mid + ':' + s.userData.expressID, u = q[t] || (q[t] = { nome: 'IfcSpace ' + s.userData.expressID, min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] });
['x', 'y', 'z'].forEach((v, w) => { u.min[w] = Math.min(u.min[w], p.min[v] - l[w]); u.max[w] = Math.max(u.max[w], p.max[v] - l[w]); });
});
});
Object.keys(q).forEach((r) => n.push(q[r]));
} catch (o) { }
return { ambientes: m, caixas:n };
}
preparar(j) {
this.limparSalas();
if (this.desligado) return;
const k = this.vivo, l = (j && j.origem) || (globalThis.BimRender && globalThis.BimRender._ext && globalThis.BimRender._ext.origem) || [0, 0, 0];
const m = ReflexoObra.coletar(l), n = k.caixaCasa;
const o = n && !n.isEmpty() ? { min: n.min.toArray(), max: n.max.toArray() } : null;
const p = performance.now(), q = salasDe({ ambientes: m.ambientes, caixas: m.caixas, obra:o, passo: 0.2, teto: e });
this.salas = q.salas; this.grade = q.grade;
this.info = Object.assign(this.info, { salas: this.salas.length, nomes: this.salas.map((z) => z.nome), origemSalas: m.ambientes.length ? 'ambientes' : (m.caixas.length ? 'IfcSpace' : 'caixa da obra'), msGrade: Math.round(performance.now() - p), capturas: 0, pronta: false });
if (!this.salas.length) return;
const r = this.T, s = b, t = this.salas.length;
const u = this.grade, v = new a.Data3DTexture(u.dados, u.n[0], u.n[1], u.n[2]);
v.format = a.RedFormat; v.type = a.UnsignedByteType; v.minFilter = v.magFilter = a.NearestFilter; v.wrapS = v.wrapT = v.wrapR = a.ClampToEdgeWrapping; v.unpackAlignment = 1; v.needsUpdate = true;
this._gradeTex = v; this.gradeNo.value = v;
this.uGOrig.value.fromArray(u.origem); this.uGTam.value.set(u.n[0] * u.passo, u.n[1] * u.passo, u.n[2] * u.passo);
this.salas.forEach((z, A) => {
this.uCx.array[A * 3].set(z.min[0], z.min[1], z.min[2], 0); this.uCx.array[A * 3 + 1].set(z.max[0], z.max[1], z.max[2], 0);
this.uCx.array[A * 3 + 2].set(z.centro[0], z.centro[1], z.centro[2], z.reserva ? 1 : 0);
});
this.atlas = new a.RenderTarget(s * r, t * r, { type: a.HalfFloatType, depthBuffer: false, generateMipmaps: false, minFilter: a.LinearFilter, magFilter: a.LinearFilter });
this.atlas.texture.name = 'Reflexo.atlas';
this.cubo = new a.CubeRenderTarget(this.S, { type: a.HalfFloatType, generateMipmaps: true, minFilter: a.LinearMipmapLinearFilter, magFilter: a.LinearFilter });
this.cubo.texture.name = 'Reflexo.cubo';
this.cam = new a.CubeCamera(0.05, 400, this.cubo);
{ const z = k.renderer, A = z.getRenderTarget(), B = z.getMRT(); z.setMRT(null);
z.setRenderTarget(this.atlas); z.clear(); for (let C = 0; C < 6; C++) { z.setRenderTarget(this.cubo, C, 0); z.clear(); }
z.setRenderTarget(A); z.setMRT(B); }
this.atlasNo.value = this.atlas.texture; this.uAltura.value = t * r;
this._montarFiltro();
this._ocultar = [];
k.scene.traverse((z) => { if (z.isMesh && z.material && (z.material.transmission > 0 || z.userData.espelho)) this._ocultar.push(z); });
const w = s * r, x = t * r, y = (z) => Math.round(z / 1048576 * 10) / 10;
this.info.atlas = w + '×' + x;
this.info.memoriaMB = { atlas: y(w * x * 8), cubo: y(this.S * this.S * 6 * (8 * 4 / 3 + 4)), grade: y(u.dados.length), planar: y(this.planos.length * this._bytesPlanar()) };
this.info.memoriaMB.total = Math.round((this.info.memoriaMB.atlas + this.info.memoriaMB.cubo + this.info.memoriaMB.grade + this.info.memoriaMB.planar) * 10) / 10;
this._compilou = false;
}
_bytesPlanar() { const j = this.vivo.renderer, k = new a.Vector2(); j.getDrawingBufferSize(k); const l = k.x * this.q.escPlanar, m = k.y * this.q.escPlanar; return l * m * (8 * 4 / 3 + 4); }
_montarFiltro() {
const j = this.T, k = b, l = this.K, m = amostrasGGX(k, l, this.S);
const n = []; for (let s = 0; s < m.length; s += 4) n.push(new a.Vector4(m[s], m[s + 1], m[s + 2], m[s + 3]));
const o = this._am = uniformArray(n, 'vec4');
this.uLinha = uniform(0);
this.cuboNo = cubeTexture(this.cubo.texture);
const p = Math.max(0, Math.log2(this.S / j) + 0.5 * Math.log2(6));
const q = Fn(() => {
const s = screenCoordinate.xy, t = floor(s.x.div(j));
const u = vec2(s.x.sub(t.mul(j)), s.y.sub(this.uLinha.mul(j))).sub(0.5).div(j - 1);
const v = h(clamp(u, 0, 1)).toVar();
const w = select(abs(v.y).lessThan(0.999), vec3(0, 1, 0), vec3(1, 0, 0));
const x = normalize(cross(w, v)).toVar(), y = cross(v, x).toVar();
const z = vec3(0).toVar(), A = float(0).toVar(), B = int(max(t.sub(1), 0)).mul(l).toVar();
Loop({ start: 0, end: l, type: 'int' }, ({ i:C }) => {
const D = o.element(B.add(C));
const E = x.mul(D.x).add(y.mul(D.y)).add(v.mul(D.z)), F = max(D.z, 0);
z.addAssign(this.cuboNo.sample(E).level(D.w).rgb.mul(F)); A.addAssign(F);
});
return vec4(select(t.lessThan(0.5), this.cuboNo.sample(v).level(p).rgb, z.div(max(A, 1e-4))), 1);
});
const r = this._matFiltro = new a.NodeMaterial();
r.depthTest = false; r.depthWrite = false; r.blending = a.NoBlending; r.name = 'Reflexo.prefiltro';
r.fragmentNode = q();
this._quad = new a.QuadMesh(r);
}
async _compilar() {
const j = this.vivo.renderer, k = j.getRenderTarget(), l = j.getMRT(), m = this._tok = (this._tok || 0) + 1;
this._compilando = true;
let n = null;
try { j.setMRT(null); j.setRenderTarget(this.cubo, 0); n = j.compileAsync(this.vivo.scene, this.cam.children[0]); }
catch (o) { n = null; }
finally { j.setRenderTarget(k); j.setMRT(l); }
try { if (n) await n; } catch (o) { }
if (m === this._tok) this._compilando = false;
}
_assinatura() {
const j = this.vivo, k = Object.values(j.luzes || {}).map((n) => (n.visible ? 1 : 0)).join('');
const l = (n) => (n ? n.uuid + ':' + n.version : '');
const m = j.sol ? [j.sol.uuid, j.sol.intensity > 0 ? j.sol.userData.base : 0, j.sol.position.x.toFixed(2), j.sol.position.y.toFixed(2), j.sol.position.z.toFixed(2)].join(',') : '';
return [l(j._ceu), m, l(j.lm && j.lm.tex), j.lm && j.lm.uAtiva.value, l(j.luz && j.luz.tex && j.luz.tex[0]), j.luz && j.luz.uAtiva.value, k].join('|');
}
quadro() {
if (!this.salas.length || !this.atlas) return;
if (!this._compilou) {
const n = this.vivo; if (!(n.luz && n.luz.uAtiva.value) || (n.assada && n.uvInfo && !n.lm.uAtiva.value)) return;
this._compilou = true; this._compilar(); return;
}
const j = this.vivo, k = performance.now();
this.uEsc.value = (j.k || d) / d;
const l = this._assinatura();
if (l !== this._sig) { this._sig = l; this._fila = this.salas.map((n, o) => o); this._cap = null; this._tMudou = k; }
if ((!this._fila.length && !this._cap) || this._compilando || k - this._tMudou < 300) return;
if (!this._cap) this._cap = { k: this._fila.shift(), face: 0 };
const m = performance.now();
this.capturar(this._cap.k, this._cap.face);
this._ms.push(performance.now() - m); if (this._ms.length > 96) this._ms.shift();
if (++this._cap.face < 6) return;
this._cap = null;
if (!this._fila.length) {
this.uAtiva.value = 1; this.info.capturas++; this.info.pronta = true;
this.info.msCpuFace = Math.round(this._ms.reduce((n, o) => n + o, 0) / this._ms.length * 10) / 10;
this.info.msUltimaRodada = Math.round(k - this._tMudou);
}
}
capturar(j, k) {
const l = this.vivo, m = l.renderer, n = l.scene, o = this.salas[j]; if (!o) return;
const p = k == null ? [0, 1, 2, 3, 4, 5] : [k];
const q = l.k, r = l.sol && l.sol.shadow, s = r ? r.autoUpdate : true;
const t = m.getRenderTarget(), u = m.getMRT(), v = m.autoClear;
this._ocultar.forEach((w) => { w.userData._rfVis = w.visible; w.visible = false; });
try {
l._preExpor(d); this.uCaptura.value = 1;
if (r) r.autoUpdate = false;
m.setMRT(null);
if (this.cam.coordinateSystem !== m.coordinateSystem) { this.cam.coordinateSystem = m.coordinateSystem; this.cam.updateCoordinateSystem(); }
this.cam.position.set(o.centro[0], o.centro[1], o.centro[2]); this.cam.updateMatrixWorld(true);
this._seq = (this._seq || 0) + 1; m.info.calls = Math.max(m.info.calls, 1e6 + this._seq * 64);
p.forEach((w) => { m.autoClear = true; m.setRenderTarget(this.cubo, w, 0); m.render(n, this.cam.children[w]); });
if (p.indexOf(5) >= 0) {
m.autoClear = false; this.uLinha.value = j;
this.atlas.viewport.set(0, j * this.T, b * this.T, this.T); this.atlas.scissor.copy(this.atlas.viewport);
m.setRenderTarget(this.atlas); this._quad.render(m);
}
} catch (w) { this.info.erro = String(w && w.message || w); }
finally {
m.setRenderTarget(t); m.setMRT(u); m.autoClear = v;
if (r) { r.autoUpdate = s; }
this._ocultar.forEach((w) => { w.visible = w.userData._rfVis !== false; });
this.uCaptura.value = 0; l._preExpor(q);
}
}
limitar(j, k, l) {
const m = j && j.reflector; if (!m || m._cadencia) return null;
const n = m.updateBefore, o = this, p = new WeakMap(), q = { base:m, caixa: k || null, fase: this._refletores.length & 1, ver: 0, n: 0, pulados: 0, fora: 0 };
m._cadencia = q; this._refletores.push(q);
if (l && l.semEntorno) { try { m.getVirtualCamera(this.vivo.camera).layers.disable(1); } catch (r) { } }
m.updateBefore = function (r) {
if (o.uCaptura.value) return;
const s = r.camera;
if (o.cadencia === false || !s) { q.n++; return n.call(this, r); }
let t = p.get(s); if (!t) { t = { render: new Float32Array(16), prev: new Float32Array(16), ok: false, k: 0, sig: '', m2: -1, ver: -1, extra: 0 }; p.set(s, t); }
const u = s.matrixWorld.elements, v = o.vivo, w = v._quadros | 0;
let x = 0, y = 0;
for (let E = 0; E < 16; E++) { const F = Math.abs(u[E] - t.render[E]); if (F > x) x = F; const G = Math.abs(u[E] - t.prev[E]); if (G > y) y = G; t.prev[E] = u[E]; }
if (q.caixa && !o._naTela(s, q.caixa, w)) { q.fora++; return; }
const z = v.mat2k && v.mat2k.aplicados ? v.mat2k.aplicados.length : 0, A = o._sigDoQuadro(w);
const B = Math.abs(v.k - t.k) > 0.04 * t.k, C = !t.ok || A !== t.sig || z !== t.m2 || q.ver !== t.ver || B;
if (C) { const E = q.causas || (q.causas = { novo: 0, luz: 0, mat2k: 0, botao: 0, exposicao: 0 }); if (!t.ok) E.novo++; else if (A !== t.sig) E.luz++; else if (z !== t.m2) E.mat2k++; else if (q.ver !== t.ver) E.botao++; else E.exposicao++; }
const D = x > 1e-4;
if (!C) {
if (!D && t.extra <= 0) { q.pulados++; return; }
if (D && y > 1e-5 && ((w + q.fase) & 1)) { q.pulados++; return; }
if (!D) { if ((w + q.fase) & 1) { q.pulados++; return; } t.extra--; }
else t.extra = 6;
} else t.extra = 6;
for (let E = 0; E < 16; E++) t.render[E] = u[E];
t.sig = A; t.m2 = z; t.ver = q.ver; t.k = v.k; t.ok = true; q.n++;
return n.call(this, r);
};
return q;
}
_naTela(j, k, l) {
if (this._fq !== l || this._fcam !== j) {
this._fq = l; this._fcam = j;
if (!this._fm) { this._fm = new a.Matrix4(); this._fr = new a.Frustum(); }
this._fm.multiplyMatrices(j.projectionMatrix, j.matrixWorldInverse); this._fr.setFromProjectionMatrix(this._fm, j.coordinateSystem);
}
return this._fr.intersectsBox(k);
}
_sigDoQuadro(j) { if (this._sq !== j) { this._sq = j; this._sv = this._assinatura(); } return this._sv; }
refazerRefletores() { this._refletores.forEach((j) => { j.ver++; }); if (this.vivo.mexeu) this.vivo.mexeu(); }
estatRefletores() { return this._refletores.map((j) => ({ desenhou: j.n, pulou: j.pulados, foraDaTela: j.fora, causas: j.causas || null })); }
planarLigado(j) { this.planos.forEach((k) => { if (!k.malha) return; k.malha.material = j ? k.mat : k.base; }); this.refazerRefletores(); return !!j; }
ligado(j) { this.uAtiva.value = j && this.info.pronta ? 1 : 0; this.uPlanar.value = j ? 1 : 0; this.refazerRefletores(); return !!j; }
async atlasPNG() {
if (!this.atlas) return null;
const j = this.vivo.renderer, k = this.atlas.width, l = this.atlas.height;
const m = await j.readRenderTargetPixelsAsync(this.atlas, 0, 0, k, l, 0), n = m instanceof Uint16Array ? a.DataUtils.fromHalfFloat : (v) => v;
const o = Math.ceil(k * 4 * m.BYTES_PER_ELEMENT / 256) * 256 / m.BYTES_PER_ELEMENT;
const p = document.createElement('canvas'); p.width = k; p.height = l; const q = p.getContext('2d'), r = q.createImageData(k, l);
let s = 0; for (let v = 0; v < l; v += 4) for (let w = 0; w < k; w += 4) { const x = v * o + w * 4; s += n(m[x]) + n(m[x + 1]) + n(m[x + 2]); }
const t = s / (3 * (k / 4) * (l / 4)) || 1, u = 0.18 / t;
for (let v = 0; v < l; v++) for (let w = 0; w < k; w++) {
const x = v * o + w * 4, y = (v * k + w) * 4;
for (let z = 0; z < 3; z++) { const A = n(m[x + z]) * u; r.data[y + z] = Math.round(255 * Math.pow(A / (1 + A), 1 / 2.2)); }
r.data[y + 3] = 255;
}
q.putImageData(r, 0, 0); return p.toDataURL('image/png');
}
limparSalas() {
this._tok = (this._tok || 0) + 1; this._compilando = false;
if (this.atlas) { try { this.atlas.dispose(); } catch (j) { } this.atlas = null; }
if (this.cubo) { try { this.cubo.dispose(); } catch (j) { } this.cubo = null; }
if (this._gradeTex) { const j = this._gradeTex; this._gradeTex = null; setTimeout(() => { try { j.dispose(); } catch (k) { } }, 3000); }
if (this._matFiltro) { try { this._matFiltro.dispose(); } catch (j) { } this._matFiltro = null; }
this.atlasNo.value = this._atlasVazio; this.gradeNo.value = this._gradeVazia;
this.uAtiva.value = 0; this.salas = []; this.grade = null; this._fila = []; this._cap = null; this._sig = ''; this._ocultar = [];
}
limpar() {
this.planos.forEach((j) => { try { j.refl.dispose(); } catch (k) { } });
this.planos = []; this._pisos = []; this.info.planos = []; this._refletores = [];
this.limparSalas();
}
descartar() { this.limpar(); [this._atlasVazio, this._gradeVazia].forEach((j) => { try { j.dispose(); } catch (k) { } }); }
}
