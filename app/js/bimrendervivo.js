/*RA:3cc5caeed729cae13f6cb477ec1269f2:fc298a257adbb8b42ca1b9910de2d8dd*/
import * as CORE from '../bim/vendor/jsm/pathtracer/three/three.core.js';
import * as GPU from '../bim/vendor/jsm/pathtracer/three/three.webgpu.js';
import {
pass, mrt, output, normalView, diffuseColor, velocity, metalness, roughness, vec2, vec3, vec4, add,
sample, packNormalToRGB, unpackRGBToNormal, uniform, reflector, float, max,
texture3D, positionWorld, normalWorld, select, mix, clamp, floor, step, normalize, dot, smoothstep,
texture, uv, mx_fractal_noise_float, min
} from '../bim/vendor/jsm/pathtracer/three/three.tsl.js';
import { calcular as calcularLuz, albedoDe } from './bimluzobra.js';
import * as LUZCACHE from './bimluzcache.js';
import { LuzAssada } from './bimluzassada.js';
import { ReflexoObra } from './bimreflexo.js';
import { Mat2K } from './bimmat2k.js';
import { adicionarVersos } from './bimverso.js';
import { CircuitosNos, Circuitos } from './bimluzcircuitos.js';
import { ObjetosCena } from './bimcenaobjsmotor.js';
import { EfeitosCena } from './bimcenaefeitos.js';
import { InfraCena } from './infcenamotor.js';
import * as TSLTUDO from '../bim/vendor/jsm/pathtracer/three/three.tsl.js';
import { ssgi } from '../bim/vendor/jsm/pathtracer/three/addons/tsl/display/SSGINode.js';
import { ssr } from '../bim/vendor/jsm/pathtracer/three/addons/tsl/display/SSRNode.js';
import { traa } from '../bim/vendor/jsm/pathtracer/three/addons/tsl/display/TRAANode.js';
import { bloom } from '../bim/vendor/jsm/pathtracer/three/addons/tsl/display/BloomNode.js';
import { RectAreaLightTexturesLib } from '../bim/vendor/jsm/pathtracer/three/addons/lights/RectAreaLightTexturesLib.js';
const a = Object.assign({}, CORE, GPU);
const b = { agx: a.AgXToneMapping, aces: a.ACESFilmicToneMapping, neutro: a.NeutralToneMapping };
(function k() {
const l = a.ViewportTextureNode;
if (!l || l.prototype.__raPorAlvo || (typeof window !== 'undefined' && window.RA_SEM_FOTO_POR_ALVO)) return;
l.prototype.__raPorAlvo = true;
const m = l.prototype.getTextureForReference;
l.prototype.getTextureForReference = function (n) {
const o = m.call(this, n);
if (n !== null && n !== undefined && o && o.userData && !o.userData.raPropria) {
const p = (this.referenceNode || this).defaultFramebuffer;
if (o !== p && o.source === (p && p.source)) o.source = new a.Source({ width: o.image.width, height: o.image.height });
o.userData.raPropria = true;
}
return o;
};
})();
export const QUALIDADES = {
leve: { nome: 'Leve', escala: 0.75, sombra: 2048, giFatias: 1, giPassos: 8, ssr: false, espelho: 0.5, aniso: 4, luzPasso: 0.7, luzRaios: 48 },
alta: { nome: 'Alta', escala: 1.0, sombra: 4096, giFatias: 2, giPassos: 12, ssr: true, espelho: 0.75, aniso: 8, luzPasso: 0.5, luzRaios: 96 },
ultra: { nome: 'Ultra', escala: 1.0, sombra: 8192, giFatias: 3, giPassos: 16, ssr: true, espelho: 1.0, aniso: 16, luzPasso: 0.4, luzRaios: 128 }
};
function c(k, l) {
if (!k.length) return 0;
const m = Float64Array.from(k).sort(), n = Math.max(1, Math.round(m.length * l));
let o = 0; for (let p = 0; p < n; p++) o += m[p];
return o / n;
}
export const JANELA = { ini: 0.55, teto: 1.15 };
export const BRILHO = { teto: 2.0, forca: 0.06, raio: 0.25, limiar: 1.1 };
export function curvaJanela(k, l, m) {
const n = l == null ? JANELA.ini : l, o = m == null ? JANELA.teto : m, p = Math.max(k - n, 0);
return p > 0 ? n + p / (p / (o - n) + 1) : k;
}
function d(k) { return new a.Color().setRGB(k[0], k[1], k[2], a.LinearSRGBColorSpace); }
const e = 65000;
const f = 2.5;
class g {
constructor() {
const k = () => { const w = new a.Data3DTexture(new Uint16Array(2 * 2 * 2 * 4), 2, 2, 2); w.format = a.RGBAFormat; w.type = a.HalfFloatType; w.minFilter = w.magFilter = a.NearestFilter; w.needsUpdate = true; w.userData.vazio = true; return w; };
this.tex = [0, 1, 2, 3, 4, 5].map(k); this._vazios = this.tex.slice();
this.uOrig = uniform(new a.Vector3()); this.uInv = uniform(1); this.uN = uniform(new a.Vector3(2, 2, 2));
this.uAtiva = uniform(0); this.uK = uniform(1);
const l = normalWorld, m = l.mul(l), n = positionWorld, o = n.add(l.mul(this.uMeio = uniform(0.2)));
const p = o.sub(this.uOrig).mul(this.uInv);
const q = clamp(floor(p), vec3(0), this.uN.sub(2)), r = clamp(p.sub(q), 0, 1);
this.nos = [[], [], [], [], [], []];
let s = vec3(0), t = float(0), u = float(0);
for (let w = 0; w < 8; w++) {
const x = w & 1, y = (w >> 1) & 1, z = (w >> 2) & 1, A = q.add(vec3(x, y, z)), B = A.add(0.5).div(this.uN);
const C = this.tex.map((K, L) => { const M = texture3D(K, B); this.nos[L].push(M); return M; });
const D = select(l.x.greaterThanEqual(0), C[0], C[1]), E = select(l.y.greaterThanEqual(0), C[2], C[3]), F = select(l.z.greaterThanEqual(0), C[4], C[5]);
const G = (x ? r.x : r.x.oneMinus()).mul(y ? r.y : r.y.oneMinus()).mul(z ? r.z : r.z.oneMinus());
const H = normalize(this.uOrig.add(A.div(this.uInv)).sub(n)), I = smoothstep(0.02, 0.35, dot(H, l));
const J = G.mul(step(0, D.a)).mul(I);
s = s.add(D.rgb.mul(m.x).add(E.rgb.mul(m.y)).add(F.rgb.mul(m.z)).mul(J));
t = t.add(max(D.a.mul(m.x).add(E.a.mul(m.y)).add(F.a.mul(m.z)), 0).mul(J));
u = u.add(J);
}
const v = float(1).div(max(u, 1e-4));
this.peso = this.uAtiva.mul(smoothstep(0, 0.02, u));
this.E = s.mul(v).mul(1000).mul(this.uK);
this.vis = t.mul(v);
this.oclusao = mix(float(1), clamp(this.vis.mul(1.6).add(0.06), 0, 1), this.peso);
}
carregar(k) {
const [l, m, n] = k.n, o = l * m * n;
k.faces.forEach((p, q) => {
const r = new Uint16Array(o * 4);
for (let v = 0; v < o * 4; v++) { const w = v & 3; r[v] = a.DataUtils.toHalfFloat(Math.min(65000, w === 3 ? p[v] : p[v] / 1000)); }
const s = this.tex[q];
if (!s.userData.vazio && s.image.width === l && s.image.height === m && s.image.depth === n) { s.image.data = r; s.needsUpdate = true; return; }
const t = new a.Data3DTexture(r, l, m, n); t.format = a.RGBAFormat; t.type = a.HalfFloatType;
t.minFilter = t.magFilter = a.NearestFilter; t.wrapS = t.wrapT = t.wrapR = a.ClampToEdgeWrapping; t.unpackAlignment = 1; t.needsUpdate = true;
const u = this.tex[q]; this.tex[q] = t; this.nos[q].forEach((v) => { v.value = t; });
if (!u.userData.vazio) setTimeout(() => { try { u.dispose(); } catch (v) { } }, 3000);
});
this.uOrig.value.fromArray(k.origem); this.uInv.value = 1 / k.passo; this.uMeio.value = k.passo * 0.5; this.uN.value.set(l, m, n); this.uAtiva.value = 1;
}
descartar() { this.tex.forEach((k) => { try { k.dispose(); } catch (l) { } }); (this._vazios || []).forEach((k) => { try { k.dispose(); } catch (l) { } }); }
}
class h {
constructor(k, l) {
this._vazia = new a.DataTexture(new Uint16Array([0, 0, 0, a.DataUtils.toHalfFloat(-1)]), 1, 1, a.RGBAFormat, a.HalfFloatType);
this._vazia.minFilter = this._vazia.magFilter = a.LinearFilter; this._vazia.needsUpdate = true;
this.tex = this._vazia; this.uAtiva = uniform(0);
this.no = texture(this.tex, uv(1));
const m = this.no.a;
this.peso = this.uAtiva.mul(clamp(m.mul(4).add(1), 0, 1)).mul(step(0, uv(1).x));
this.E = (l ? this.no.rgb.add(l.E) : this.no.rgb).mul(1000).mul(k);
this.oc = clamp(m.mul(1.6).add(0.06), 0, 1);
}
carregar(k) {
const l = this.tex;
if (l !== this._vazia && l.image.width === k.largura && l.image.height === k.altura) { l.image.data = k.dados; l.needsUpdate = true; this.uAtiva.value = 1; return; }
const m = new a.DataTexture(k.dados, k.largura, k.altura, a.RGBAFormat, a.HalfFloatType);
m.minFilter = m.magFilter = a.LinearFilter; m.generateMipmaps = false; m.flipY = false;
m.wrapS = m.wrapT = a.ClampToEdgeWrapping; m.colorSpace = a.NoColorSpace; m.needsUpdate = true;
const n = this.tex; this.tex = m; this.no.value = m; this.uAtiva.value = 1;
if (n !== this._vazia) setTimeout(() => { try { n.dispose(); } catch (o) { } }, 3000);
}
descartar() { [this.tex, this._vazia].forEach((k) => { try { k.dispose(); } catch (l) { } }); this.tex = this._vazia; }
}
class i extends a.EnvironmentNode {
constructor(k, l, m) { super(k); this.luz = l; this.assada = m; }
setup(k) {
super.setup(k);
const l = this.luz, m = this.assada, n = k.context, o = k.geometry;
const p = !!(m && o && o.getAttribute && o.getAttribute('uv1'));
let q = mix(n.iblIrradiance, l.E, l.peso), r = l.oclusao;
if (p) { q = mix(q, m.E, m.peso); r = mix(r, m.oc, m.peso); }
n.iblIrradiance.assign(q);
n.radiance.mulAssign(r);
const s = n.lightingModel && n.lightingModel.clearcoatRadiance; if (s) s.mulAssign(r);
if (this.reflexo) this.reflexo.aplicar(k, n, r);
}
}
class j {
constructor(k, l, m) {
this.cam = k; this.el = l; this.aoMexer = m;
this.alvo = new a.Vector3(); this.modo = 'orbita';
this.teclas = {}; this.vel = 1.4; this._arr = null;
this._sph = new a.Spherical();
const n = (p, q, r) => { l.addEventListener(p, q, r); (this._ev = this._ev || []).push([l, p, q, r]); };
const o = (p, q) => { window.addEventListener(p, q); this._ev.push([window, p, q]); };
n('contextmenu', (p) => p.preventDefault());
n('pointerdown', (p) => { l.setPointerCapture(p.pointerId); this._arr = { x: p.clientX, y: p.clientY, b: p.button, sh: p.shiftKey }; });
n('pointerup', (p) => { try { l.releasePointerCapture(p.pointerId); } catch (q) { } this._arr = null; });
n('pointermove', (p) => {
if (!this._arr) return;
const q = p.clientX - this._arr.x, r = p.clientY - this._arr.y; this._arr.x = p.clientX; this._arr.y = p.clientY;
if (this.modo === 'caminhar' || (this._arr.b === 0 && !this._arr.sh)) this._girar(q, r); else this._mover(q, r);
this.aoMexer();
});
n('wheel', (p) => { p.preventDefault(); this._aproximar(p.deltaY); this.aoMexer(); }, { passive: false });
o('keydown', (p) => { if (/input|select|textarea/i.test((p.target && p.target.tagName) || '')) return; this.teclas[p.code] = true; });
o('keyup', (p) => { this.teclas[p.code] = false; });
o('blur', () => { this.teclas = {}; });
}
olhar(k, l) { this.cam.position.copy(k); this.alvo.copy(l); this.cam.up.set(0, 1, 0); this.cam.lookAt(this.alvo); this.cam.updateMatrixWorld(); }
_girar(k, l) {
const m = 0.005;
if (this.modo === 'caminhar') {
const n = this.alvo.clone().sub(this.cam.position); this._sph.setFromVector3(n);
this._sph.theta -= k * m; this._sph.phi = Math.min(Math.PI - 0.05, Math.max(0.05, this._sph.phi + l * m));
this.alvo.copy(this.cam.position).add(new a.Vector3().setFromSpherical(this._sph));
} else {
const n = this.cam.position.clone().sub(this.alvo); this._sph.setFromVector3(n);
this._sph.theta -= k * m; this._sph.phi = Math.min(Math.PI - 0.03, Math.max(0.03, this._sph.phi - l * m));
this.cam.position.copy(this.alvo).add(new a.Vector3().setFromSpherical(this._sph));
}
this.cam.lookAt(this.alvo); this.cam.updateMatrixWorld();
}
_mover(k, l) {
const m = this.cam.position.distanceTo(this.alvo), n = m * 2 * Math.tan(this.cam.fov * Math.PI / 360) / Math.max(1, this.el.clientHeight);
const o = new a.Vector3(), p = new a.Vector3(), q = new a.Vector3();
this.cam.matrixWorld.extractBasis(p, q, o);
const r = p.multiplyScalar(-k * n).add(q.multiplyScalar(l * n));
this.cam.position.add(r); this.alvo.add(r); this.cam.updateMatrixWorld();
}
_aproximar(k) {
const l = this.cam.position.clone().sub(this.alvo), m = Math.pow(1.0015, k);
if (this.modo === 'caminhar') { const n = this.alvo.clone().sub(this.cam.position).normalize().multiplyScalar(-k * 0.004); this.cam.position.add(n); this.alvo.add(n); }
else { const n = Math.max(0.3, l.length() * m); this.cam.position.copy(this.alvo).add(l.setLength(n)); }
this.cam.updateMatrixWorld();
}
passo(k) {
const l = this.teclas, m = (l.KeyW || l.ArrowUp ? 1 : 0) - (l.KeyS || l.ArrowDown ? 1 : 0), n = (l.KeyD || l.ArrowRight ? 1 : 0) - (l.KeyA || l.ArrowLeft ? 1 : 0), o = (l.KeyE ? 1 : 0) - (l.KeyQ ? 1 : 0);
if (!m && !n && !o) return false;
const p = this.vel * (l.ShiftLeft || l.ShiftRight ? 3 : 1) * k;
const q = this.alvo.clone().sub(this.cam.position); q.y = 0; if (q.lengthSq() < 1e-9) q.set(0, 0, -1); q.normalize();
const r = new a.Vector3().crossVectors(q, new a.Vector3(0, 1, 0)).normalize();
const s = q.multiplyScalar(m * p).add(r.multiplyScalar(n * p)).add(new a.Vector3(0, o * p, 0));
this.cam.position.add(s); this.alvo.add(s); this.cam.lookAt(this.alvo); this.cam.updateMatrixWorld();
return true;
}
descartar() { (this._ev || []).forEach(([k, l, m, n]) => k.removeEventListener(l, m, n)); this._ev = []; }
}
export class RenderVivo {
constructor(k, l) {
this.palco = k; this.o = l || {};
this.qual = QUALIDADES[this.o.qualidade] || QUALIDADES.alta;
this.canvas = document.createElement('canvas');
this.canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none';
this.canvas.tabIndex = 0;
k.appendChild(this.canvas);
this.scene = new a.Scene();
this.camera = new a.PerspectiveCamera(50, 1, 0.05, 2000);
this.camera.layers.enable(1);
this.texturas = []; this._cacheTex = {}; this.espelhos = []; this.luzes = {};
this.ev = 12; this.evAlvo = 12; this.comp = 0; this.evAuto = true; this._medindo = false;
this.uExpo = uniform(1); this.uWB = uniform(new a.Matrix3()); this.uGI = uniform(1);
this.uJanela = uniform(0); this.uJanIni = uniform(JANELA.ini); this.uJanTeto = uniform(JANELA.teto);
this.luz = new g(); this.luzInfo = null;
this.circ = new CircuitosNos();
this.objetos = new ObjetosCena(this);
this.efeitos = new EfeitosCena(this);
this.infra = new InfraCena(this);
this.lm = new h(this.luz.uK, this.circ); this.assada = null; this.assadaInfo = null; this.uvInfo = null;
this.ajusteLM = { ao: 0.3, gi: 0 };
this.estado = { fase: 'iniciando', qps: 0, refino: null };
this.reflexo = new ReflexoObra(this, Object.keys(QUALIDADES).find((m) => QUALIDADES[m] === this.qual) || 'alta', this.o.reflexo === false);
this._ultimoMov = performance.now(); this._qT = []; this._quadros = 0;
this.aoEstado = null;
}
async iniciar() {
if (!navigator.gpu) throw new Error('Este navegador não tem WebGPU. Use o Chrome ou o Edge atualizados no computador.');
let k = {}; try { const m = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' }), n = m && m.limits && m.limits.maxSampledTexturesPerShaderStage; if (n > 16) k = { maxSampledTexturesPerShaderStage: Math.min(32, n) }; this.limiteTexturas = n || 16; } catch (m) { }
const l = this.renderer = new a.WebGPURenderer({ canvas: this.canvas, antialias: false, powerPreference: 'high-performance', trackTimestamp: this.o.medirGpu === true , requiredLimits: k });
await l.init();
if (!l.backend || !l.backend.isWebGPUBackend) throw new Error('A placa de vídeo não liberou o WebGPU para o navegador (caiu no WebGL). Atualize o driver ou o navegador.');
a.RectAreaLightNode.setLTC(RectAreaLightTexturesLib.init());
l.outputColorSpace = a.SRGBColorSpace;
l.toneMapping = b[this.o.tom] || a.ACESFilmicToneMapping; l.toneMappingExposure = 1;
l.shadowMap.enabled = true; l.shadowMap.type = a.PCFShadowMap;
this._redimensionar();
this._ro = new ResizeObserver(() => this._redimensionar()); this._ro.observe(this.palco);
this.nav = new j(this.camera, this.canvas, () => this.mexeu());
this.aniso = Math.min(this.qual.aniso, (l.getMaxAnisotropy && l.getMaxAnisotropy()) || 16);
this.mat2k = this.o.mat2k === false ? null : new Mat2K({ THREE:a, TSL: TSLTUDO, qualidade: Object.keys(QUALIDADES).find((m) => QUALIDADES[m] === this.qual) || 'alta', aniso: this.aniso, anisoMax: (l.getMaxAnisotropy && l.getMaxAnisotropy()) || 16 });
this.adaptador = await this._infoAdaptador();
return this;
}
async _infoAdaptador() {
try { const k = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' }); const l = k && (k.info || (k.requestAdapterInfo && await k.requestAdapterInfo())); return l ? [l.vendor, l.architecture, l.device, l.description].filter(Boolean).join(' ') : ''; } catch (k) { return ''; }
}
_redimensionar() {
const k = Math.max(2, this.palco.clientWidth), l = Math.max(2, this.palco.clientHeight);
const m = Math.min(window.devicePixelRatio || 1, 2) * this.qual.escala * (this.escalaDin || 1) * (this.escalaSaida || 1);
this.renderer.setPixelRatio(m); this.renderer.setSize(k, l, false);
this.camera.aspect = k / l; this.camera.updateProjectionMatrix();
this.mexeu();
}
escalaDinamica(k) {
const l = Math.max(0.4, Math.min(1, +k || 1));
if (Math.abs(l - (this.escalaDin || 1)) < 1e-3) return this.escalaDin || 1;
this.escalaDin = l; if (this.renderer) this._redimensionar();
return l;
}
_textura(k, l) {
if (!k) return null;
if (!this._cacheTex[k]) {
const m = new a.Texture();
m.wrapS = m.wrapT = a.RepeatWrapping; m.colorSpace = l ? a.SRGBColorSpace : a.NoColorSpace; m.anisotropy = this.aniso;
this._pend.push(new a.ImageLoader().loadAsync(k).then((n) => { m.image = n; m.needsUpdate = true; }, () => { m.userData.erro = true; }));
this._cacheTex[k] = m; this.texturas.push(m);
}
return this._cacheTex[k];
}
_texDados(k, l, m, n) {
const o = new a.DataTexture(k, l, m, a.RGBAFormat, a.UnsignedByteType);
o.wrapS = o.wrapT = a.RepeatWrapping; o.colorSpace = n ? a.SRGBColorSpace : a.NoColorSpace;
o.magFilter = a.LinearFilter; o.minFilter = a.LinearMipmapLinearFilter; o.generateMipmaps = true; o.anisotropy = this.aniso; o.needsUpdate = true;
this.texturas.push(o);
return o;
}
_material(k) {
const l = k.transmissao > 0;
const m = new a.MeshPhysicalNodeMaterial({
color: d(k.cor), roughness: k.rugosidade, metalness: k.metalicidade, ior: k.ior,
clearcoat: k.clearcoat || 0, clearcoatRoughness: k.clearcoatRugosidade || 0,
sheen: k.sheen || 0, sheenColor: d(k.sheenCor || [1, 1, 1]), sheenRoughness: k.sheenRugosidade || 0.5,
side: l ? a.DoubleSide : a.FrontSide,
shadowSide: a.DoubleSide,
vertexColors: !!k.vertice
});
if (k.corMedia) m.userData.albedo = k.corMedia.slice();
if (l) {
m.transmission = k.transmissao; m.thickness = k.espessuraVolume || 0;
if (k.atenuacao && k.espessuraVolume > 0) { m.attenuationColor = d(k.atenuacao.cor); m.attenuationDistance = k.atenuacao.distancia; }
}
const n = k.textura;
if (n && n.tipo === 'cc0' && n.arquivos) {
const r = [1 / n.escala, 1 / (n.escala * (n.asp || 1))];
const s = (t) => { if (!t) return null; const u = t.clone(); u.repeat.set(r[0], r[1]); u.anisotropy = this.aniso; u.needsUpdate = true; this.texturas.push(u); return u; };
m.map = s(this._textura(n.arquivos.cor, true));
if (k.relevo > 0 && n.arquivos.normal) { m.normalMap = s(this._textura(n.arquivos.normal, false)); m.normalScale.set(k.relevo, k.relevo); }
if (n.arquivos.rugosidade) { m.roughnessMap = s(this._textura(n.arquivos.rugosidade, false)); }
if (n.tinta) m.color = d(n.tinta);
} else if (n && n.tipo === 'imagem' && n.imagem) {
const r = new a.Texture(n.imagem); r.colorSpace = a.SRGBColorSpace; r.wrapS = r.wrapT = a.RepeatWrapping; r.anisotropy = this.aniso;
r.repeat.set(n.repeat[0], n.repeat[1]); r.offset.set(n.offset[0], n.offset[1]); r.needsUpdate = true; this.texturas.push(r);
m.map = r;
} else if (n && n.tipo === 'rejunte' && n.mapas && !(this.mat2k && this.mat2k.querRejunte(k))) {
const r = n.mapas, s = [1 / r.repeticao[0], 1 / r.repeticao[1]];
const t = this._texDados(r.cor, r.largura, r.altura, true), u = this._texDados(r.mascara, r.largura, r.altura, false), v = this._texDados(r.normal, r.largura, r.altura, false);
[t, u, v].forEach((w) => w.repeat.set(s[0], s[1]));
m.map = t; m.roughnessMap = u; m.roughness = 1; m.clearcoatMap = k.clearcoat > 0 ? u : null;
if (k.relevo > 0) { m.normalMap = v; m.normalScale.set(k.relevo * 2, k.relevo * 2); }
}
if (this.mat2k) this.mat2k.registrar(m, k, (r, s) => this._textura(r, s));
m.userData.id = k.id;
if (k.id === 'agua' && this.efeitos) this.efeitos.prepararAgua(m);
if ((k.id === 'grama' || k.id === 'terra') && m.map && !m.userData.mat2k) {
const r = mx_fractal_noise_float(positionWorld.xz.mul(0.045), 3, 2.0, 0.5).mul(0.5).add(0.5);
const s = mx_fractal_noise_float(positionWorld.xz.mul(0.35), 2, 2.0, 0.5).mul(0.5).add(0.5);
m.colorNode = texture(m.map, uv()).rgb.mul(m.color).mul(mix(0.72, 1.2, r)).mul(mix(0.9, 1.08, s));
}
const o = this.luz, p = this.lm, q = this.reflexo;
m.setupEnvironment = function (r) {
const s = a.MeshPhysicalNodeMaterial.prototype.setupEnvironment.call(this, r);
if (!(s instanceof a.EnvironmentNode)) return s;
const t = new i(s.envNode, o, p); t.reflexo = q; return t;
};
return m;
}
_espelhos(k, l) {
const m = k.getAttribute('position'), n = k.index, o = n ? n.count : m.count;
const p = new a.Vector3(), q = new a.Vector3(), r = new a.Vector3(), s = new a.Vector3(), t = new a.Vector3(), u = new a.Vector3();
const v = [];
for (let y = 0; y < o; y += 3) {
const z = n ? n.getX(y) : y, A = n ? n.getX(y + 1) : y + 1, B = n ? n.getX(y + 2) : y + 2;
p.fromBufferAttribute(m, z); q.fromBufferAttribute(m, A); r.fromBufferAttribute(m, B);
t.subVectors(q, p); u.subVectors(r, p); s.crossVectors(t, u); const C = s.length() / 2; if (C < 1e-6) continue;
s.normalize(); const D = s.dot(p);
let E = v.find((F) => F.n.dot(s) > 0.999 && Math.abs(F.d - D) < 0.004);
if (!E) { E = { n: s.clone(), d:D, area: 0, tri: [], c: new a.Vector3() }; v.push(E); }
E.area += C; E.tri.push(z, A, B); E.c.add(p).add(q).add(r);
}
v.sort((y, z) => z.area - y.area);
const w = this.qual.espelho >= 1 ? 4 : 2, x = [];
v.forEach((y, z) => {
const A = new a.BufferGeometry(); A.setAttribute('position', m); if (k.getAttribute('normal')) A.setAttribute('normal', k.getAttribute('normal')); if (k.getAttribute('uv')) A.setAttribute('uv', k.getAttribute('uv'));
A.setIndex(y.tri);
let B = l;
if (z < w && y.area > 0.05) {
const D = reflector({ resolutionScale: this.qual.espelho, generateMipmaps: false, bounces: false });
const E = y.c.multiplyScalar(1 / y.tri.length);
D.target.position.copy(E).addScaledVector(y.n, 0.0005);
D.target.quaternion.setFromUnitVectors(new a.Vector3(0, 0, 1), y.n);
D.target.updateMatrixWorld();
this.scene.add(D.target);
{ const F = new a.Box3(), G = new a.Vector3(); for (let H = 0; H < y.tri.length; H++) F.expandByPoint(G.fromBufferAttribute(m, y.tri[H])); this.reflexo.limitar(D, F.expandByScalar(0.4)); }
B = new a.MeshStandardNodeMaterial({ color: 0x000000, roughness: 1, metalness: 0, shadowSide: a.DoubleSide });
B.emissiveNode = D.rgb.mul(0.9);
B.userData.id = 'espelho';
this.espelhos.push({ refl:D, mat:B, area: y.area });
}
const C = new a.Mesh(A, B); C.castShadow = true; C.receiveShadow = true; C.userData.espelho = B !== l;
this.scene.add(C); x.push(C);
});
return x;
}
async preparar(k) {
this.limparCena();
this._pend = [];
if (this.mat2k) { this.mat2k.nova(); await this.mat2k.carregarManifesto(); }
const l = this.scene;
const m = (k.materiais || []).map((t) => this._material(t));
this._cenaMats = { mats:m, params: k.materiais || [] }; this._origemCena = k.origem || [0, 0, 0]; this._comodos = null;
const n = new a.Box3(), o = new a.Box3();
let p = 0;
(k.grupos || []).forEach((t) => {
if (!t.pos || !t.pos.length) return;
const u = new a.BufferGeometry();
u.setAttribute('position', new a.BufferAttribute(t.pos, 3));
u.setAttribute('normal', new a.BufferAttribute(t.nor, 3));
u.setAttribute('uv', new a.BufferAttribute(t.uv, 2));
if (t.cor) u.setAttribute('color', new a.BufferAttribute(t.cor, 3));
if (t.idx) u.setIndex(new a.BufferAttribute(t.idx, 1));
u.computeBoundingBox(); n.union(u.boundingBox);
{ const x = u.boundingBox.getSize(new a.Vector3()); if (Math.max(x.x, x.z) < 120) o.union(u.boundingBox); }
p += (t.idx ? t.idx.length : t.pos.length / 3) / 3;
const v = m[t.mat] || m[0];
if (v && v.userData.id === 'espelho') { this._espelhos(u, v); return; }
if (this.reflexo.pegarPiso(u, v, (k.materiais || [])[t.mat])) return;
if (v && v.userData.mat2kAniso && this.mat2k) this.mat2k.tangentes(u);
const w = new a.Mesh(u, v);
if (t.cortina && this.efeitos) this.efeitos.prepararCortina(w, v);
w.castShadow = !(v && v.transmission > 0); w.receiveShadow = true;
l.add(w);
});
this.caixa = n; this.caixaCasa = o.isEmpty() ? n : o;
this.infraInfo = null; if (this.infra && k.infra) { try { this.infraInfo = await this.infra.montar({ nivel: Object.keys(QUALIDADES).find((t) => QUALIDADES[t] === this.qual) || 'alta' }); } catch (t) { this.infraInfo = { ok: false, motivo: String(t && t.message || t) }; try { console.warn('infra (terreno):', t); } catch (u) { } } }
this.reflexo.montarPisos(l);
this.versoInfo = (typeof window !== 'undefined' && window.__semVerso) ? null : adicionarVersos(a, l, (t) => !(t.userData.espelho || (t.material.userData && (t.material.userData.planar || t.material.userData.id === 'espelho' || t.material.userData.id === 'revest'))), k.luzes);
if (this.assada) { this.assada.descartar(); this.assada = null; }
this.uvInfo = null; this.assadaInfo = null;
const q = Object.keys(QUALIDADES).find((t) => QUALIDADES[t] === this.qual) || 'alta';
if (this.o.luzAssada !== false) this.assada = new LuzAssada(q);
const r = this.assada ? this.assada.prepararUV(this._cenaSemEntorno() ).catch((t) => { this.assadaInfo = { erro: 'UV2: ' + String(t && t.message || t) }; try { console.warn('luz assada (UV2):', t); } catch (u) { } return null; }) : Promise.resolve(null);
(k.luzes || []).forEach((t) => {
let u;
if (t.tipo === 'painel') {
u = new a.RectAreaLight(d(t.cor), t.intensidade, t.circular ? t.largura * 0.886 : t.largura, t.circular ? t.largura * 0.886 : t.profundidade);
u.position.set(t.posicao[0], t.posicao[1], t.posicao[2]);
u.rotation.order = 'YXZ'; u.rotation.y = t.rotY || 0; u.rotation.x = t.rotX == null ? -Math.PI / 2 : t.rotX;
} else if (t.tipo === 'spot') {
u = new a.SpotLight(d(t.cor), t.intensidade, 0, t.angulo / 2 * Math.PI / 180, 0.3, 2);
u.position.set(t.posicao[0], t.posicao[1], t.posicao[2]);
const v = t.dir || [0, -1, 0];
u.target.position.set(t.posicao[0] + v[0], t.posicao[1] + v[1], t.posicao[2] + v[2]); l.add(u.target);
} else {
u = new a.PointLight(d(t.cor), t.intensidade, 0, 2);
u.position.set(t.posicao[0], t.posicao[1] - 0.05, t.posicao[2]);
}
u.visible = t.ligada !== false; u.userData.id = t.id; u.userData.base = t.intensidade; u.userData.ligada = u.visible; this.luzes[t.id] = u; l.add(u);
});
this._luzesCena = k.luzes || [];
this.circuitos = this._luzesCena.length && this.o.circuitos !== false ? new Circuitos(this, k, { estado: this.o.estadoLuzes }) : null;
this.definirCeu(k.sol, k.ceu);
this._luzesDoDia();
await Promise.all(this._pend);
this.uvInfo = await r;
if (!this.uvInfo && this.assada) { this.assada.descartar(); this.assada = null; }
this._luzesDoDia();
let s = 0;
l.traverse((t) => { const u = t.material; if (!u) return; ['map', 'normalMap', 'roughnessMap'].forEach((v) => { if (u[v] && (u[v].userData.erro || !u[v].image)) { if (u[v].userData.erro) s++; u[v] = null; u.needsUpdate = true; } }); });
await this._entornoMontar(k);
if (this.infra && this.infra.ativo) { try { await this.infra.plantar(this.infra.plantios); } catch (t) { try { console.warn('infra (vegetação):', t); } catch (u) { } } }
this._montarPipeline();
this.reflexo.preparar(k);
this._luzObra();
if (this.mat2k) this.mat2k.conferir();
if (this.mat2k) this.mat2k.iniciar(k.grupos, m).catch((t) => { try { console.warn('materiais 2K:', t); } catch (u) { } });
this.info = { triangulos: p, materiais: m.length, luzes: (k.luzes || []).length, espelhos: this.espelhos.length, texturasFalharam: s, uv2: this.uvInfo, mat2k: this.mat2k ? this.mat2k.info() : null, entorno: this.entornoInfo || null };
return this.info;
}
definirCeu(k, l) {
const m = this.scene;
this._solDados = k; this._ceuDados = l;
const n = this.sol && k && k.lux > 0 ? this.sol : null;
if (this.sol && !n) { m.remove(this.sol); m.remove(this.sol.target); this.sol.dispose(); this.sol = null; }
if (k && k.lux > 0) {
const o = this.sol = n || new a.DirectionalLight(d(k.cor), k.lux);
if (n) { o.color.copy(d(k.cor)); o.intensity = k.lux; o.shadow.needsUpdate = true; }
o.userData.base = k.lux;
if (!this._medidas) { this.ev = this.evAlvo = Math.log2(Math.max(1, k.lux * 1.15 * 0.18 / Math.PI) * 100 / 12.5); }
const p = this.caixaCasa && !this.caixaCasa.isEmpty() ? this.caixaCasa : this.caixa;
const q = p && !p.isEmpty() ? p.getCenter(new a.Vector3()) : new a.Vector3();
const r = p && !p.isEmpty() ? p.getSize(new a.Vector3()).length() / 2 + 2 : 30;
const s = new a.Vector3(k.direcao[0], k.direcao[1], k.direcao[2]).normalize();
o.position.copy(q).addScaledVector(s, r * 2); o.target.position.copy(q);
o.castShadow = true;
o.shadow.mapSize.set(this.qual.sombra, this.qual.sombra);
const t = o.shadow.camera; t.left = -r; t.right = r; t.top = r; t.bottom = -r; t.near = 0.1; t.far = r * 4; t.updateProjectionMatrix();
t.layers.enable(1);
o.shadow.bias = -0.0002; o.shadow.normalBias = 0.02; o.shadow.radius = 3;
if (!n) { m.add(o); m.add(o.target); }
o.shadow.autoUpdate = false; o.shadow.needsUpdate = true;
}
if (l) {
const o = l.largura, p = l.altura, q = o * p * 4, r = new Uint16Array(q), s = [0, 0, 0], t = Math.floor(p / 2) + 1;
for (let w = 0; w < o; w++) for (let x = 0; x < 3; x++) s[x] += l.dados[(t * o + w) * 4 + x] / o;
this._horizonte = s;
const u = !!l.foto;
for (let w = 0; w < q; w++) { const x = Math.floor(w / 4 / o), y = w & 3; const z = !u && x < t && y < 3 ? s[y] * 0.92 : (l.dados[w] || 0); r[w] = a.DataUtils.toHalfFloat(Math.min(e, Math.max(0, z))); }
if (!m.fog) m.fog = new a.FogExp2(0xffffff, 0.0075);
const v = new a.DataTexture(r, l.largura, l.altura, a.RGBAFormat, a.HalfFloatType);
v.mapping = a.EquirectangularReflectionMapping; v.colorSpace = a.LinearSRGBColorSpace;
v.magFilter = a.LinearFilter; v.minFilter = a.LinearFilter; v.generateMipmaps = false; v.needsUpdate = true;
if (this._ceu) this._ceu.dispose();
m.environment = v; m.background = v; this._ceu = v;
}
if (this.luzes && Object.keys(this.luzes).length) this._luzesDoDia();
if (this.pipeline) this._luzObra();
this.mexeu();
}
_cenaSemEntorno() { const k = this.scene; return { traverse: (l) => k.traverse((m) => { if (!(m.userData && (m.userData.entorno || m.userData.infra || m.userData.verso ))) l(m); }) }; }
async _entornoMontar(k) {
this.entornoInfo = null;
if (this.o.entorno === false) return;
try {
const l = await import('./bimentorno.js'), m = Object.keys(QUALIDADES).find((o) => QUALIDADES[o] === this.qual) || 'alta';
const n = new l.Entorno({ qualidade: m, aniso: this.aniso, auto: this.o.entornoAuto });
this.entornoInfo = await n.montar(k, { casa: this.caixaCasa, camera: this.camera });
this.scene.add(n.grupo); this.entorno = n;
try { n.tingirChao(this.scene, k); } catch (o) { }
n.ligar(this.o.entorno !== false);
} catch (l) { this.entornoInfo = { erro: String(l && l.message || l) }; try { console.warn('entorno:', l); } catch (m) { } }
}
async medirGpu(k) {
const l = this.renderer, m = k || 30; if (!l || !this.o.medirGpu) return null;
const n = this.entornoLigado(), o = (u) => new Promise((v) => setTimeout(v, u)), p = this.reflexo ? this.reflexo.cadencia : true;
if (this.reflexo) this.reflexo.cadencia = false;
this.parar(); await o(500);
const q = async (u) => { const v = []; for (let w = 0; w < u + 4; w++) { this.pipeline.render(); const x = await l.resolveTimestampsAsync('render'); if (w >= 4 && x > 0) v.push(x); } v.sort((w, x) => w - x); return v.length ? v[v.length >> 1] : null; };
let r = null, s = null;
if (this.entorno) { const u = (this.entornoLigado(true), await q(m)), v = (this.entornoLigado(false), await q(m)), w = (this.entornoLigado(true), await q(m)), x = (this.entornoLigado(false), await q(m)); r = (u + w) / 2; s = (v + x) / 2; } else s = await q(m);
let t = null;
if (this.entorno && s != null) {
this.entornoLigado(true); const u = []; this.entorno.grupo.traverse((y) => { if (y.isMesh && y.userData.entorno) u.push([y, y.visible]); });
const v = (y) => u.forEach(([z, A]) => { z.visible = y(z) && A; });
v((y) => y.name === 'grama'); const w = await q(m); v((y) => y.name !== 'grama'); const x = await q(m); v(() => true);
t = { gramaMs: w != null ? +(w - s).toFixed(2) : null, arvoresMs: x != null ? +(x - s).toFixed(2) : null };
}
if (this.reflexo) this.reflexo.cadencia = p;
this.entornoLigado(n); this.rodar();
return { partes: t, comMs: r && +r.toFixed(2), semMs: s && +s.toFixed(2), entornoMs: r != null && s != null ? +(r - s).toFixed(2) : null, quadros: m };
}
entornoLigado(k) {
if (k === undefined) return !!(this.entorno && this.entorno.ligado);
if (!this.entorno) return false;
const l = this.entorno.ligar(k); this.o.entorno = l; this.mexeu(); return l;
}
async calcularLuz(k) {
const l = this._tokLuz = (this._tokLuz || 0) + 1;
this.luzInfo = { calculando: true, progresso: 0 };
try {
const m = await calcularLuz({ scene: this._cenaSemEntorno() , sol: this._solDados, ceu: this._ceuDados, passo: this.qual.luzPasso, raios: this.qual.luzRaios, passadas: 2,
luzes: this._lumNoAtlas() ? (this.circuitos ? this.circuitos.luzesSondas() : this._luzesAtivas()) : null,
grupos: !!(this.circuitos && this._lumNoAtlas()),
aoProgresso: (n) => { if (l === this._tokLuz) this.luzInfo.progresso = n; }, cancelado: () => l !== this._tokLuz || !this.renderer });
if (!m || l !== this._tokLuz) return;
if (this.circuitos && m.grupos) this.circuitos.carregarSondas(m); else this.luz.carregar(m);
this._luzR = m; this.uGI.value = this.lm.uAtiva.value ? this.ajusteLM.gi : 0.35;
this.luzInfo = { calculando: false, ms: m.ms, sondas: m.sondas, validas: m.validas, passo: Math.round(m.passo * 100) / 100, raios: m.raios };
this._guardarLuz(k, 'sondas', m, m.faces.reduce((n, o) => n + o.byteLength, 0));
this.mexeu();
} catch (m) { this.luzInfo = { calculando: false, erro: String(m && m.message || m) }; try { console.warn('luz da obra:', m); } catch (n) { } }
}
_luzObra() {
const k = this._tokCache = (this._tokCache || 0) + 1;
const l = (m) => { if (k === this._tokCache && this.renderer) this._luzObraPronta(m, k); };
this._chaveLuzCache().then(l, () => l(null));
}
async _luzObraPronta(k, l) {
let m = null, n = null;
const o = performance.now();
if (k && this._luzCache) {
const t = !!(this.assada && this.uvInfo);
[m, n] = await Promise.all([t ? this._luzCache.ler(k, 'atlas') : null, this._luzCache.ler(k, 'sondas')]);
if (l !== this._tokCache || !this.renderer) return;
const u = Math.round(performance.now() - o);
if (m) this._aplicarAtlasCache(m, u);
if (n) this._aplicarSondasCache(n, u);
}
if (!(this.assada && this.uvInfo)) { if (!n) this.calcularLuz(k); return; }
if (m) { if (!n) this.calcularLuz(k); return; }
let p = false;
const q = this.calcularLuzAssada(() => s(), k), r = this._tokLM;
const s = () => { if (p || r !== this._tokLM) return; p = true; if (!n) this.calcularLuz(k); };
q.then(s, s);
}
async _chaveLuzCache() {
if (this.o.luzCache === false) return null;
if (this._luzCache === undefined) { try { this._luzCache = new LUZCACHE.LuzCache(LUZCACHE.armazemIDB()); } catch (s) { this._luzCache = null; } }
if (!this._luzCache) return null;
const k = []; this._cenaSemEntorno().traverse((s) => { if (s.isMesh && s.geometry && s.geometry.getAttribute('position')) k.push(s); });
const l = new Map(), m = (s) => {
if (!s) return 'sem-material';
if (!l.has(s)) { const t = albedoDe(s).map((u) => Math.round(u * 1e4)); l.set(s, [s.userData && s.userData.id, t.join(','), s.transmission || 0, s.transparent ? 1 : 0, s.metalness || 0].join('|')); }
return l.get(s);
};
const n = (s) => (s ? LUZCACHE.resumo(s) : Promise.resolve(''));
const o = await Promise.all(k.map(async (s) => {
s.updateMatrixWorld(true); const t = s.geometry, u = s.matrixWorld.elements;
const [v, w, x] = await Promise.all([n(t.getAttribute('position').array), n(t.getAttribute('uv1') && t.getAttribute('uv1').array), n(t.index && t.index.array)]);
return [v, w, x, Array.from(u, (y) => Math.round(y * 1e5)).join(','), m(s.material), s.visible ? 1 : 0, s.userData && s.userData.espelho ? 1 : 0];
}));
const p = Object.keys(QUALIDADES).find((s) => QUALIDADES[s] === this.qual) || 'alta';
const q = (s) => new URL(s, import.meta.url).href;
const r = await LUZCACHE.resumoDoCodigo(['./bimluzassada.js', './bimluzobra.js', './bimluzassada-uv.js', './bimluzluminarias.js'].map(q));
return LUZCACHE.chaveDe({
geometria: await LUZCACHE.resumo(JSON.stringify(o)), sol: LUZCACHE.chaveSol(this._solDados), ceu: LUZCACHE.chaveCeu(this._ceuDados),
luzes: this._lumNoAtlas() ? JSON.stringify(this._luzesAtivas()) : 'tempo-real', atlas: this.uvInfo ? [this.uvInfo.largura, this.uvInfo.altura, this.uvInfo.texel].join('x') : 'sem-atlas',
qualidade: [p, this.qual.luzPasso, this.qual.luzRaios].join('|'), codigo: r, three: a.REVISION
});
}
_aplicarSondasCache(k, l) {
this._tokLuz = (this._tokLuz || 0) + 1;
this.luz.carregar(k); this._luzR = k; this.uGI.value = this.lm.uAtiva.value ? this.ajusteLM.gi : 0.35;
this.luzInfo = { calculando: false, ms: l, sondas: k.sondas, validas: k.validas, passo: Math.round(k.passo * 100) / 100, raios: k.raios, doCache: true, msCalculo: k.ms };
this.mexeu();
}
_aplicarAtlasCache(k, l) {
this._tokLM = (this._tokLM || 0) + 1;
this.lm.carregar(k); this._ajustarLM();
this.assadaInfo = { calculando: false, pronta: true, progresso: 1, fase: 'completa', doCache: true, ms: l, atlas: k.largura + '×' + k.altura, uv: this.uvInfo };
this.mexeu();
}
_guardarLuz(k, l, m, n) {
if (!k || !this._luzCache) return;
setTimeout(() => { this._luzCache.gravar(k, l, m, n).then((o) => { this.cacheInfo = Object.assign(this.cacheInfo || {}, { ['gravou_' + l]: o }); }); }, 50);
}
async calcularLuzAssada(k, l) {
if (!this.assada || !this.uvInfo) return;
const m = this._tokLM = (this._tokLM || 0) + 1, n = performance.now(); this._atlasCompleto = null;
this.assadaInfo = { calculando: true, progresso: 0, fase: 'rapida', uv: this.uvInfo };
try {
const o = await this.assada.calcular({
sol: this._solDados, ceu: this._ceuDados, luzes: this.circuitos ? [] : this._luzesAtivas(),
passadas: this.circuitos && this.circuitos.noite() ? this.assada.esq.passadas.slice(0, this.assada.esq.passadas.findIndex((p) => p[1] === 'rapida') + 1) : undefined,
cancelado: () => m !== this._tokLM || !this.renderer,
ritmoMs: (p) => (p === 'rapida' ? 24 : (this.parado() > 1500 ? 16 : 6)),
aoProgresso: (p, q) => { if (m === this._tokLM && this.assadaInfo) { this.assadaInfo.progresso = p; this.assadaInfo.fase = q; } },
aoResultado: (p, q) => {
if (m !== this._tokLM || !this.renderer) return;
this.lm.carregar(p); this._ajustarLM();
if (q === 'completa') this._atlasCompleto = p;
if (q === 'rapida' && k) { try { k(); } catch (r) { } }
if (this.assadaInfo) { this.assadaInfo['ms_' + q] = Math.round(performance.now() - n); this.assadaInfo.atlas = p.largura + '×' + p.altura; }
}
});
if (!o || m !== this._tokLM) return;
this.assadaInfo = Object.assign({}, this.assadaInfo, o, { calculando: false, pronta: true, progresso: 1, ms: Math.round(performance.now() - n) });
if (this._atlasCompleto) { const p = this._atlasCompleto; this._atlasCompleto = null; this._guardarLuz(l, 'atlas', { dados: p.dados, largura: p.largura, altura: p.altura, texel: p.texel }, p.dados.byteLength); }
if (this.circuitos) await this.circuitos.assar(() => m !== this._tokLM || !this.renderer);
} catch (o) {
if (m === this._tokLM) this.assadaInfo = { calculando: false, erro: String(o && o.message || o), uv: this.uvInfo };
try { console.warn('luz assada:', o); } catch (p) { }
if (m === this._tokLM && this.renderer) { this._luzesDoDia(); this.calcularLuz(); }
}
}
_lumNoAtlas() { return !!(this.assada && !(this.assadaInfo && this.assadaInfo.erro)); }
_luzesAtivas() { return (this._luzesCena || []).map((k) => { const l = this.luzes[k.id]; return Object.assign({}, k, { ligada: l ? !!l.userData.ligada : k.ligada !== false }); }); }
_ajustarLM() {
const k = !!this.lm.uAtiva.value;
if (this.gi) this.gi.aoIntensity.value = k ? this.ajusteLM.ao : 1;
this.uGI.value = k ? this.ajusteLM.gi : (this._luzR ? 0.35 : 1);
}
luzAssadaLigada(k) { if (this.lm.tex === this.lm._vazia) return false; this.lm.uAtiva.value = k ? 1 : 0; this._ajustarLM(); this.mexeu(); return !!k; }
_montarPipeline() {
if (this.pipeline) { try { this.pipeline.dispose(); } catch (F) { } }
const k = this.renderer, l = this.qual;
const m = this.pipeline = new a.RenderPipeline(k);
const n = this.passo = pass(this.scene, this.camera);
n.setMRT(mrt({ output, diffuseColor: vec4(diffuseColor.rgb, roughness), normal: vec4(packNormalToRGB(normalView), metalness), velocity }));
const o = n.getTextureNode('output'), p = n.getTextureNode('diffuseColor'), q = n.getTextureNode('depth');
const r = n.getTextureNode('normal'), s = n.getTextureNode('velocity');
n.getTexture('diffuseColor').type = a.UnsignedByteType;
n.getTexture('normal').type = a.UnsignedByteType;
const t = sample((F) => unpackRGBToNormal(r.sample(F).rgb));
const u = this.gi = ssgi(o, q, t, this.camera);
u.sliceCount.value = l.giFatias; u.stepCount.value = l.giPassos; u.radius.value = 4; u.thickness.value = 0.5;
let v = vec4(add(o.rgb.mul(u.getAONode()), p.rgb.mul(u.getGINode().rgb).mul(this.uGI)), o.a);
if (l.ssr) {
const F = this.ssr = ssr(o, q, t, { metalnessNode: r.a, roughnessNode: p.a, reflectNonMetals: true, camera: this.camera });
F.maxDistance.value = 12; F.thickness.value = 0.08; F.quality.value = 0.6;
v = vec4(v.rgb.add(F.rgb.mul(0.85)), v.a);
}
v = this.efeitos.compor(v, o, q);
const w = traa(v, q, s, this.camera);
const x = this.uWB.mul(this.efeitos.posTraa(w.rgb).mul(this.uExpo));
const y = dot(x, vec3(0.2126, 0.7152, 0.0722)), z = max(y.sub(this.uJanIni), 0);
const A = this.uJanIni.add(z.div(z.div(this.uJanTeto.sub(this.uJanIni)).add(1)));
const B = x.mul(mix(float(1), select(y.greaterThan(this.uJanIni), A.div(max(y, 1e-4)), float(1)), this.uJanela));
const C = max(B.r, max(B.g, B.b)), D = B.mul(min(float(1), float(BRILHO.teto).div(max(C, 1e-4))));
const E = this.bloom = bloom(vec4(D, 1), BRILHO.forca, BRILHO.raio, BRILHO.limiar);
this._nos = { exp:B, bl:E, comp:v, cor:o };
m.outputNode = vec4(max(B.add(E.rgb), vec3(0)), float(1));
m.needsUpdate = true;
if (this.lm && this.lm.uAtiva.value) this._ajustarLM();
}
definirBalanco(k) { if (k && k.length === 9) this.uWB.value.set(k[0], k[1], k[2], k[3], k[4], k[5], k[6], k[7], k[8]); }
definirTom(k) { this.renderer.toneMapping = b[k] || a.AgXToneMapping; this.o.tom = k; this._montarPipeline(); }
definirComp(k) { this.comp = +k || 0; this.mexeu(); }
luzesLigadas(k) {
if (this.circuitos) { Object.keys(k || {}).forEach((l) => { const m = this.circuitos.deLuz[l]; if (m != null) this.circuitos.comandos[m].ligado = !!k[l]; }); this.circuitos._aplicar(); return; }
Object.keys(k || {}).forEach((l) => { if (this.luzes[l]) this.luzes[l].userData.ligada = !!k[l]; }); this._luzesDoDia();
if (this._lumNoAtlas() && this.pipeline) this._luzObra();
this.mexeu();
}
_luzesDoDia() {
const k = Object.values(this.luzes), l = !!(this.sol && this.sol.userData.base > 2000), m = 12;
const n = k.filter((s) => s.userData.ligada).sort((s, t) => t.userData.base - s.userData.base);
const o = this._lumNoAtlas();
const p = n.filter((s) => s.userData.cena).slice(0, m);
const q = new Set(l || o ? p : n.slice(0, m));
let r = false;
k.forEach((s) => { const t = q.has(s); if (s.visible !== t) { s.visible = t; r = true; } });
this.luzesTempoReal = { total: k.length, ligadas: n.length, noTempoReal: q.size, dia:l, noAtlas:o };
return r;
}
definirCamera(k) {
this.camera.fov = k.fov || 50; this.camera.near = Math.max(0.05, Math.min(0.2, k.near || 0.1)); this.camera.far = Math.max(500, k.far || 2000);
this.camera.updateProjectionMatrix();
const l = new a.Vector3(k.pos[0], k.pos[1], k.pos[2]);
let m;
if (k.alvo) m = new a.Vector3(k.alvo[0], k.alvo[1], k.alvo[2]);
else { const n = new a.Quaternion(k.quat[0], k.quat[1], k.quat[2], k.quat[3]); m = l.clone().add(new a.Vector3(0, 0, -10).applyQuaternion(n)); }
this.nav.olhar(l, m);
this.mexeu();
}
cameraAtual() {
const k = this.camera;
return { tipo: 'perspectiva', fov: k.fov, near: k.near, far: k.far, pos: k.position.toArray(), quat: k.quaternion.toArray(), alvo: this.nav.alvo.toArray() };
}
modo(k) { this.nav.modo = k === 'caminhar' ? 'caminhar' : 'orbita'; if (k === 'caminhar') { this.nav.vel = 1.4; } return this.nav.modo; }
mexeu() { this._ultimoMov = performance.now(); if (this.aoMexer) this.aoMexer(); }
parado() { return performance.now() - this._ultimoMov; }
_dentroDeCasa() {
try {
const k = this._origemCena || [0, 0, 0], l = this.camera.position;
if (!this._comodos) this._comodos = window.BIM.editarEstado().estado.ambientes || [];
return window.BimCorViva.dentroDe(this._comodos, { x: l.x + k[0], y: l.y + k[1], z: l.z + k[2] });
} catch (k) { return false; }
}
async _medir() {
if (this._medindo || !this.passo) return;
const k = this.passo.renderTarget; if (!k || !k.width) return;
this._medindo = true;
const l = this._kDesenhado || this.k;
try {
const m = k.width, n = k.height, o = Math.floor(m * 0.1), p = Math.floor(n * 0.1), q = Math.floor(m * 0.8), r = Math.floor(n * 0.8);
const s = await this.renderer.readRenderTargetPixelsAsync(k, o, p, q, r, 0);
const t = s instanceof Uint16Array, u = t ? a.DataUtils.fromHalfFloat : (A) => A;
let v = 0, w = 0; const x = [], y = Math.max(1, Math.floor(s.length / 4 / 20000)) * 4;
for (let A = 0; A < s.length; A += y) {
const B = (0.2126 * u(s[A]) + 0.7152 * u(s[A + 1]) + 0.0722 * u(s[A + 2])) / l;
if (!(B >= 0) || !isFinite(B)) { w++; continue; }
x.push(Math.log(1e-4 + B)); v++;
}
const z = c(x, this._dentroDeCasa() ? 0.8 : 1) * v;
this._ultMedida = { amostras: v, invalidos: w, Lmedia: v ? Math.exp(z / v) : null, tipo: s && s.constructor && s.constructor.name };
if (v && Math.exp(z / v) > 1e-3) { this.evAlvo = Math.log2(Math.exp(z / v) * 100 / 12.5); this._medidas = (this._medidas || 0) + 1; this._tMedida = performance.now(); }
if (!(this._solDados && this._solDados.lux > 0)) this.evAlvo = Math.max(this.evAlvo, f);
} catch (m) { this._ultMedida = { erro: String(m && m.message || m) }; }
this._medindo = false;
}
evEfetivo() { return this.ev - this.comp; }
async radiancias(k, l) {
const m = this.passo && this.passo.renderTarget; if (!m || !m.width) return null;
const n = this._kDesenhado || this.k || 1, o = Math.max(0, l | 0), p = 2 * o + 1, q = m.width, r = m.height, s = [];
for (const [t, u] of k) {
const v = Math.max(0, Math.min(q - p, Math.round(t * (q - 1)) - o)), w = Math.max(0, Math.min(r - p, Math.round(u * (r - 1)) - o));
const x = await this.renderer.readRenderTargetPixelsAsync(m, v, w, p, p, 0);
const y = x instanceof Uint16Array ? a.DataUtils.fromHalfFloat : (B) => B, z = [0, 0, 0];
const A = Math.ceil(p * 4 * x.BYTES_PER_ELEMENT / 256) * 256 / x.BYTES_PER_ELEMENT;
for (let B = 0; B < p; B++) for (let C = 0; C < p; C++) { const D = B * A + C * 4; z[0] += y(x[D]); z[1] += y(x[D + 1]); z[2] += y(x[D + 2]); }
s.push(z.map((B) => Math.round(B / (p * p) / n * 100) / 100));
}
return s;
}
olhoAssentado() { return !this.evAuto || ((this._tMedida || 0) > this._ultimoMov + 50 && Math.abs(this.ev - this.evAlvo) < 0.1); }
_preExpor(k) {
const l = this.k = k;
if (this.sol) this.sol.intensity = this.sol.userData.base * l;
for (const m in this.luzes) { const n = this.luzes[m]; n.intensity = n.userData.base * l; }
this.scene.environmentIntensity = l; this.scene.backgroundIntensity = l;
if (this.scene.fog && this._horizonte) { const m = this._horizonte; this.scene.fog.color.setRGB(m[0] * l, m[1] * l, m[2] * l, a.LinearSRGBColorSpace); }
this.luz.uK.value = l;
this.uExpo.value = k / l;
}
rodar() {
let k = performance.now();
const l = async () => {
if (!this.renderer || !this.canvas.isConnected) { this.parar(); return; }
const m = performance.now(), n = Math.min(0.1, (m - k) / 1000); k = m;
if (this.nav.passo(n)) this.mexeu();
const o = !!(this.refino && this.refino.visivel && this.refino.convergindo);
if (this.evAuto && !o) { this.ev += (this.evAlvo - this.ev) * Math.min(1, n * 1.6); if (this._quadros % 20 === 0) this._medir(); }
this._preExpor(1 / (1.2 * Math.pow(2, this.evEfetivo())));
if (this._quadros % 20 === 0) this._janAlvo = this._solDados && this._solDados.lux > 0 && this._dentroDeCasa() ? 1 : 0;
this.uJanela.value += ((this._janAlvo || 0) - this.uJanela.value) * Math.min(1, n * 3);
this.efeitos.quadro(n);
if (this.infra) this.infra.quadro(n);
if (this.entorno) this.entorno.atualizar(n, this.camera);
const p = !!(this.assadaInfo && this.assadaInfo.calculando) && this.parado() > 1500 && (this._quadros % 3) !== 0;
if (!o && !p) { this.pipeline.render(); this._kDesenhado = this.k; this.reflexo.quadro(); }
this._quadros++;
this._qT.push(m); while (this._qT.length && m - this._qT[0] > 1000) this._qT.shift();
this.estado.qps = this._qT.length;
if (this.aoQuadro) { try { this.aoQuadro(this); } catch (q) { } }
};
this.renderer.setAnimationLoop(l);
}
parar() { try { if (this.renderer) this.renderer.setAnimationLoop(null); } catch (k) { } }
imagem(k) { return this.canvas.toDataURL(k || 'image/png'); }
diagSonda(k, l, m, n) {
const o = n || 64, p = new a.Raycaster(), q = [];
this.scene.traverse((t) => { if (t.isMesh && t.material) { q.push([t.material, t.material.side]); t.material.side = a.DoubleSide; } });
const r = Math.PI * (3 - Math.sqrt(5)), s = {};
try {
for (let t = 0; t < o; t++) {
const u = 1 - (t + 0.5) / o * 2, v = Math.sqrt(1 - u * u), w = new a.Vector3(Math.cos(r * t) * v, u, Math.sin(r * t) * v);
p.set(new a.Vector3(k, l, m), w); p.far = 200;
const x = p.intersectObjects(this.scene.children, true).filter((z) => z.object.isMesh && z.face)[0];
const y = !x ? 'céu' : (x.object.material.userData.id || '?') + (x.face.normal.clone().transformDirection(x.object.matrixWorld).dot(w) > 0 ? ' VERSO' : '') + (x.distance < 0.5 ? ' (<0,5 m)' : '');
s[y] = (s[y] || 0) + 1;
}
} finally { q.forEach(([t, u]) => { t.side = u; }); }
return s;
}
diagnosticar(k, l) {
const m = new a.Raycaster(); m.setFromCamera(new a.Vector2(k * 2 - 1, 1 - l * 2), this.camera);
const n = m.intersectObjects(this.scene.children, true).filter((A) => A.object.isMesh && A.face);
if (!n.length) return null;
const o = n[0], p = o.face.normal.clone().transformDirection(o.object.matrixWorld), q = o.point, r = this._luzR;
if (p.dot(m.ray.direction) > 0) p.negate();
const s = { ponto: q.toArray().map((A) => +A.toFixed(3)), normal: p.toArray().map((A) => +A.toFixed(3)), material: o.object.material && o.object.material.userData.id, frente: o.face.normal.clone().transformDirection(o.object.matrixWorld).dot(m.ray.direction) < 0, cantos: [] };
if (!r) return s;
const t = r.passo, u = r.origem, [v, w] = r.n, x = q.clone().addScaledVector(p, t * 0.5);
const y = [(x.x - u[0]) / t, (x.y - u[1]) / t, (x.z - u[2]) / t], z = y.map((A, B) => Math.max(0, Math.min(r.n[B] - 2, Math.floor(A))));
for (let A = 0; A < 8; A++) {
const B = [A & 1, (A >> 1) & 1, (A >> 2) & 1], C = z[0] + B[0], D = z[1] + B[1], E = z[2] + B[2], F = C + v * (D + w * E);
const G = new a.Vector3(u[0] + C * t, u[1] + D * t, u[2] + E * t), H = G.clone().sub(q).normalize();
const I = p.x >= 0 ? 0 : 1, J = p.y >= 0 ? 2 : 3, K = p.z >= 0 ? 4 : 5;
const L = [0, 1, 2].map((M) => Math.round(p.x * p.x * r.faces[I][F * 4 + M] + p.y * p.y * r.faces[J][F * 4 + M] + p.z * p.z * r.faces[K][F * 4 + M]));
s.cantos.push({ sonda: G.toArray().map((M) => +M.toFixed(2)), alfa: +r.faces[0][F * 4 + 3].toFixed(2), lado: +H.dot(p).toFixed(2), E:L });
}
return s;
}
limparCena() {
const k = this.scene;
if (this.entorno) { try { this.entorno.descartar(); } catch (l) { } this.entorno = null; }
if (this.circuitos) { this.circuitos.descartar(); this.circuitos = null; }
if (this.efeitos) this.efeitos.limpar();
if (this.objetos) this.objetos.aoLimpar();
if (this.infra) this.infra.aoLimpar();
k.traverse((l) => { if (l.geometry) l.geometry.dispose(); if (l.material) l.material.dispose(); });
this.espelhos.forEach((l) => { try { l.refl.dispose(); } catch (m) { } });
if (this.reflexo) this.reflexo.limpar();
k.clear(); this.luzes = {}; this.sol = null; this.espelhos = [];
this.texturas.forEach((l) => l.dispose()); this.texturas = []; this._cacheTex = {};
if (this.mat2k) this.mat2k.descartar();
if (this._ceu) { this._ceu.dispose(); this._ceu = null; }
k.environment = null; k.background = null;
}
descartar() {
this.parar();
if (this._ro) this._ro.disconnect();
if (this.nav) this.nav.descartar();
this._tokLuz = (this._tokLuz || 0) + 1;
this._tokLM = (this._tokLM || 0) + 1;
if (this.assada) { try { this.assada.descartar(); } catch (k) { } this.assada = null; }
this.limparCena();
this.luz.descartar();
this.lm.descartar();
this.circ.descartar();
if (this.objetos) { this.objetos.descartar(); this.objetos = null; }
if (this.efeitos) { this.efeitos.descartar(); this.efeitos = null; }
if (this.infra) { this.infra.descartar(); this.infra = null; }
if (this.reflexo) this.reflexo.descartar();
try { if (this.pipeline) this.pipeline.dispose(); } catch (k) { }
try { this.renderer.dispose(); } catch (k) { }
this.renderer = null;
if (this.canvas.parentNode) this.canvas.parentNode.removeChild(this.canvas);
}
}
export async function suportado() {
try {
if (!navigator.gpu) return { ok: false, motivo: 'Este navegador não tem WebGPU (use o Chrome ou o Edge atualizados).' };
const k = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
if (!k) return { ok: false, motivo: 'A placa de vídeo não liberou o WebGPU para o navegador.' };
const l = k.info || {};
return { ok: true, placa: [l.vendor, l.architecture, l.description].filter(Boolean).join(' '), fallback: !!k.isFallbackAdapter };
} catch (k) { return { ok: false, motivo: String(k && k.message || k) }; }
}
export const REVISAO_THREE = a.REVISION;
