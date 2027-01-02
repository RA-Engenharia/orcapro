/*RA:6a0c683320908f84afd8ff12a6624788:b5d119f18663dea075deccdfc9726615*/
import * as THREE from '../bim/vendor/jsm/pathtracer/three/three.module.js';
import { FullScreenQuad } from '../bim/vendor/jsm/pathtracer/three/Pass.js';
import { WebGLPathTracer, ShapedAreaLight, PhysicalSpotLight, DenoiseMaterial, PhysicalCamera } from '../bim/vendor/jsm/pathtracer/three-gpu-pathtracer.module.js';
const a = { agx: THREE.AgXToneMapping, aces: THREE.ACESFilmicToneMapping, neutro: THREE.NeutralToneMapping };
function b() {
return new THREE.ShaderMaterial({
uniforms: { map: { value: null }, exposicao: { value: 1 }, wb: { value: new THREE.Matrix3() }, janIni: { value: 0 }, janTeto: { value: 0 } },
vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
fragmentShader: 'uniform sampler2D map; uniform float exposicao; uniform mat3 wb; uniform float janIni; uniform float janTeto; varying vec2 vUv;' +
'void main(){ vec4 c = texture2D(map, vUv); vec3 l = max(wb * (c.rgb * exposicao), vec3(0.0));' +
' float y = dot(l, vec3(0.2126, 0.7152, 0.0722));' +
' if (janTeto > 0.0 && y > janIni) { float p = y - janIni; l *= (janIni + p / (p / (janTeto - janIni) + 1.0)) / y; }' +
' gl_FragColor = vec4(l, 1.0); }',
toneMapped: false, depthTest: false, depthWrite: false, blending: THREE.NoBlending
});
}
function c(e) { return new THREE.Color().setRGB(e[0], e[1], e[2], THREE.LinearSRGBColorSpace); }
export function corRGBA(e) {
const f = e.length / 3, g = new Float32Array(f * 4);
for (let h = 0; h < f; h++) { g[h * 4] = e[h * 3]; g[h * 4 + 1] = e[h * 3 + 1]; g[h * 4 + 2] = e[h * 3 + 2]; g[h * 4 + 3] = 1; }
return g;
}
const d = () => { const e = globalThis.BimAgua; return e && e.glslCausticas && e.ondularTopo ? e : null; };
export const ALVO_CAUSTICA = 'color *= transmissionAttenuation( surfaceHit.dist, material.attenuationColor, material.attenuationDistance );';
export function injetarCausticas(e, f) {
if (!f || e.indexOf(ALVO_CAUSTICA) < 0) return e;
const g = e.indexOf('bool attenuateHit(');
if (g < 0) return e;
const h = ALVO_CAUSTICA + ' if ( abs( material.ior - 1.333 ) < 0.0005 && ray.direction.y > 0.05 && abs( surfaceHit.faceNormal.y ) > 0.9 ) color *= causticaAgua( ray.origin.xz, surfaceHit.dist * ray.direction.y );';
return e.slice(0, g) + f.glslCausticas('causticaAgua') + '\n' + e.slice(g).replace(ALVO_CAUSTICA, h);
}
export class MotorRender {
constructor(e) {
this.canvas = e;
this.renderer = new THREE.WebGLRenderer({ canvas:e, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
this.renderer.outputColorSpace = THREE.SRGBColorSpace;
this.renderer.toneMapping = THREE.AgXToneMapping;
this.renderer.toneMappingExposure = 1;
this.pt = new WebGLPathTracer(this.renderer);
this.pt.renderToCanvas = false; this.pt.rasterizeScene = false;
this.pt.renderDelay = 0; this.pt.minSamples = 0; this.pt.fadeDuration = 0;
this.pt.filterGlossyFactor = 0.05;
try { const f = this.pt._pathTracer.material; f.fragmentShader = injetarCausticas(f.fragmentShader, d()); } catch (f) { }
this.scene = new THREE.Scene();
this.camera = new THREE.PerspectiveCamera(50, 1, 0.05, 5000);
this.luzes = {}; this.sol = null; this.texturas = []; this._cacheTex = {};
this.qExpor = new FullScreenQuad(b());
this.qDenoise = new FullScreenQuad(new DenoiseMaterial({ map: null, sigma: 3, kSigma: 1.5, threshold: 0.12 }));
this.qSimples = new FullScreenQuad(new THREE.MeshBasicMaterial({ map: null }));
this.rtLinear = null;
this.exp = { auto: true, ev: 12, comp: 0, medido: false };
this.denoise = true; this.ativo = false; this.alvo = 256; this._raf = 0; this._t = [];
}
_textura(e, f) {
if (!e) return null;
if (!this._cacheTex[e]) {
const g = new THREE.Texture();
g.wrapS = g.wrapT = THREE.RepeatWrapping; g.colorSpace = f ? THREE.SRGBColorSpace : THREE.NoColorSpace;
this._pend.push(new THREE.ImageLoader().loadAsync(e).then((h) => { g.image = h; g.needsUpdate = true; }, () => { g.userData.erro = true; }));
this._cacheTex[e] = g; this.texturas.push(g);
}
return this._cacheTex[e];
}
_texDados(e, f, g, h) {
const i = new THREE.DataTexture(e, f, g, THREE.RGBAFormat, THREE.UnsignedByteType);
i.wrapS = i.wrapT = THREE.RepeatWrapping; i.colorSpace = h ? THREE.SRGBColorSpace : THREE.NoColorSpace;
i.magFilter = THREE.LinearFilter; i.minFilter = THREE.LinearMipmapLinearFilter; i.generateMipmaps = true; i.needsUpdate = true;
this.texturas.push(i);
return i;
}
_material(e) {
const f = new THREE.MeshPhysicalMaterial({
color: c(e.cor), roughness: e.rugosidade, metalness: e.metalicidade, ior: e.ior,
transmission: e.transmissao, thickness: e.espessuraVolume || 0,
clearcoat: e.clearcoat, clearcoatRoughness: e.clearcoatRugosidade,
sheen: e.sheen, sheenColor: c(e.sheenCor || [1, 1, 1]), sheenRoughness: e.sheenRugosidade,
side: THREE.DoubleSide, vertexColors: !!e.vertice
});
if (e.atenuacao && e.espessuraVolume > 0) { f.attenuationColor = c(e.atenuacao.cor); f.attenuationDistance = e.atenuacao.distancia; }
if (e.id === 'agua' && f.attenuationDistance < Infinity) f.attenuationDistance /= 2;
const g = e.textura;
if (g && g.tipo === 'cc0' && g.arquivos) {
const h = [1 / g.escala, 1 / (g.escala * (g.asp || 1))];
const i = (j) => { if (!j) return null; const k = j.clone(); k.repeat.set(h[0], h[1]); k.needsUpdate = true; this.texturas.push(k); return k; };
f.map = i(this._textura(g.arquivos.cor, true));
if (e.relevo > 0 && g.arquivos.normal) { f.normalMap = i(this._textura(g.arquivos.normal, false)); f.normalScale.set(e.relevo, e.relevo); }
if (g.tinta) f.color = c(g.tinta);
} else if (g && g.tipo === 'imagem' && g.imagem) {
const h = new THREE.Texture(g.imagem); h.colorSpace = THREE.SRGBColorSpace; h.wrapS = h.wrapT = THREE.RepeatWrapping;
h.repeat.set(g.repeat[0], g.repeat[1]); h.offset.set(g.offset[0], g.offset[1]); h.needsUpdate = true; this.texturas.push(h);
f.map = h;
} else if (g && g.tipo === 'rejunte' && g.mapas) {
const h = g.mapas, i = [1 / h.repeticao[0], 1 / h.repeticao[1]];
const j = this._texDados(h.cor, h.largura, h.altura, true), k = this._texDados(h.mascara, h.largura, h.altura, false), l = this._texDados(h.normal, h.largura, h.altura, false);
[j, k, l].forEach((m) => m.repeat.set(i[0], i[1]));
f.map = j; f.roughnessMap = k; f.roughness = 1; f.clearcoatMap = e.clearcoat > 0 ? k : null;
if (e.relevo > 0) { f.normalMap = l; f.normalScale.set(e.relevo * 2, e.relevo * 2); }
}
f.userData.id = e.id;
return f;
}
preparar(e) {
this.limparCena();
this._pend = [];
const f = this._tok = (this._tok || 0) + 1;
const g = this.scene;
const h = (e.materiais || []).map((i) => this._material(i));
(e.grupos || []).forEach((i) => {
if (!i.pos || !i.pos.length) return;
const j = (e.materiais || [])[i.mat], k = j && j.id === 'agua' && !i.cor ? d() : null;
if (k) i = Object.assign({}, i, k.ondularTopo(i.pos, i.nor, i.uv, i.idx), { idx: null });
const l = new THREE.BufferGeometry();
l.setAttribute('position', new THREE.BufferAttribute(i.pos, 3));
l.setAttribute('normal', new THREE.BufferAttribute(i.nor, 3));
l.setAttribute('uv', new THREE.BufferAttribute(i.uv, 2));
if (i.cor) l.setAttribute('color', new THREE.BufferAttribute(corRGBA(i.cor), 4));
if (i.idx) l.setIndex(new THREE.BufferAttribute(i.idx, 1));
const m = new THREE.Mesh(l, h[i.mat] || h[0]);
m.userData.grupo = i.mat;
g.add(m);
});
(e.luzes || []).forEach((i) => {
let j;
if (i.tipo === 'painel') {
j = new ShapedAreaLight(c(i.cor), i.intensidade, i.largura, i.profundidade);
j.isCircular = !!i.circular;
j.position.set(i.posicao[0], i.posicao[1], i.posicao[2]);
j.rotation.order = 'YXZ'; j.rotation.y = i.rotY || 0; j.rotation.x = i.rotX == null ? -Math.PI / 2 : i.rotX;
j.visibleToCameraRays = true;
} else if (i.tipo === 'spot') {
j = new PhysicalSpotLight(c(i.cor), i.intensidade, 0, i.angulo / 2 * Math.PI / 180, 0.3, 2);
j.radius = 0.03; j.position.set(i.posicao[0], i.posicao[1], i.posicao[2]);
const k = i.dir || [0, -1, 0];
j.target.position.set(i.posicao[0] + k[0], i.posicao[1] + k[1], i.posicao[2] + k[2]); g.add(j.target);
} else {
j = new THREE.PointLight(c(i.cor), i.intensidade, 0, 2);
j.position.set(i.posicao[0], i.posicao[1] - 0.05, i.posicao[2]);
}
j.visible = i.ligada !== false; j.userData.id = i.id; j.userData.base = i.intensidade;
this.luzes[i.id] = j; g.add(j);
});
if (e.sol && e.sol.lux > 0) {
const i = e.sol.direcao, j = new THREE.DirectionalLight(c(e.sol.cor), e.sol.lux);
j.position.set(i[0] * 1000, i[1] * 1000, i[2] * 1000); j.target.position.set(0, 0, 0);
g.add(j); g.add(j.target); this.sol = j;
}
if (e.ceu) {
const i = new THREE.DataTexture(e.ceu.dados, e.ceu.largura, e.ceu.altura, THREE.RGBAFormat, THREE.FloatType);
i.mapping = THREE.EquirectangularReflectionMapping; i.colorSpace = THREE.LinearSRGBColorSpace;
i.magFilter = THREE.LinearFilter; i.minFilter = THREE.LinearFilter; i.generateMipmaps = false; i.needsUpdate = true;
g.environment = i; g.background = i; this._ceu = i;
}
this.cenaInfo = { grupos: (e.grupos || []).length, luzes: (e.luzes || []).length, triangulos: (e.grupos || []).reduce((i, j) => i + (j.idx ? j.idx.length : j.pos.length / 3) / 3, 0), texturas: this.texturas.length };
return Promise.all(this._pend).then(() => {
if (f !== this._tok) return this.cenaInfo;
let i = 0;
g.traverse((j) => { const k = j.material; if (!k) return; ["map", "normalMap"].forEach((l) => { if (k[l] && (k[l].userData.erro || !k[l].image)) { if (k[l].userData.erro) i++; k[l] = null; k.needsUpdate = true; } }); });
this.cenaInfo.texturasFalharam = i;
return this.cenaInfo;
});
}
camera_(e, f, g) {
let h;
if (e.tipo === 'ortogonal') {
h = new THREE.OrthographicCamera(e.esquerda, e.direita, e.topo, e.base, e.near, e.far);
const i = f / g, j = (e.topo - e.base) / (e.zoom || 1), k = j * i, l = (e.esquerda + e.direita) / 2 / (e.zoom || 1), m = (e.topo + e.base) / 2 / (e.zoom || 1);
h.left = l - k / 2; h.right = l + k / 2; h.top = m + j / 2; h.bottom = m - j / 2;
} else {
h = new PhysicalCamera(e.fov || 50, f / g, Math.max(0.02, e.near || 0.1), e.far || 5000);
if (e.dof && e.dof.ligado) { h.focusDistance = e.dof.distancia; h.fStop = e.dof.fStop; h.apertureBlades = 6; } else { h.bokehSize = 0; }
}
h.position.set(e.pos[0], e.pos[1], e.pos[2]);
h.quaternion.set(e.quat[0], e.quat[1], e.quat[2], e.quat[3]);
h.updateProjectionMatrix(); h.updateMatrixWorld();
return h;
}
iniciar(e, f) {
this.parar();
const g = e.w, h = e.h;
this.renderer.setPixelRatio(1);
this.renderer.setSize(g, h, false);
this.renderer.toneMapping = a[e.tom] || THREE.AgXToneMapping;
this.camera = this.camera_(e.camera, g, h);
this.pt.bounces = e.quiques; this.pt.transmissiveBounces = Math.max(6, e.quiques);
const i = g * h, j = i > 4e6 ? 4 : (i > 1.5e6 ? 3 : (i > 6e5 ? 2 : 1));
this.pt.tiles.set(j, j);
if (!this._cenaPronta) { this.pt.setScene(this.scene, this.camera); this._cenaPronta = true; }
else { this.pt.setCamera(this.camera); this.pt.updateLights(); }
this.alvo = e.amostras; this.denoise = e.denoise !== false;
this.exp = { auto: e.ev == null, ev: e.ev == null ? 12 : e.ev, comp: e.comp || 0, medido: e.ev != null };
const k = e.wb || [1, 0, 0, 0, 1, 0, 0, 0, 1];
this.qExpor.material.uniforms.wb.value.set(k[0], k[1], k[2], k[3], k[4], k[5], k[6], k[7], k[8]);
this.qExpor.material.uniforms.janIni.value = e.janela ? e.janela.ini : 0; this.qExpor.material.uniforms.janTeto.value = e.janela ? e.janela.teto : 0;
if (this.rtLinear) this.rtLinear.dispose();
this.rtLinear = new THREE.WebGLRenderTarget(g, h, { type: THREE.HalfFloatType, colorSpace: THREE.LinearSRGBColorSpace, depthBuffer: false });
this.ativo = true; this._t = []; this._ultimo = { s: 0, t: performance.now() }; this.inicio = performance.now();
this.aoProgresso = f || null;
this.pt.reset();
const l = () => {
if (!this.ativo) return;
if (!this.canvas.isConnected) { this.parar(); return; }
const m = performance.now();
do { this.pt.renderSample(); } while (!this.pt.isCompiling && this.pt.samples < this.alvo && performance.now() - m < 30);
this._medir();
if (this.exp.auto && !this.exp.medido && this.pt.samples >= 4) this.medirExposicao();
this.desenhar();
if (this.aoProgresso) { try { this.aoProgresso(this.progresso()); } catch (n) { } }
if (this.pt.samples >= this.alvo) { this.ativo = false; if (this.aoProgresso) { try { this.aoProgresso(this.progresso()); } catch (n) {} } return; }
this._raf = requestAnimationFrame(l);
};
this._raf = requestAnimationFrame(l);
}
aquecer(e) {
this.parar();
this.renderer.setPixelRatio(1); this.renderer.setSize(64, 36, false);
this.camera = this.camera_(e.camera, 64, 36);
this.pt.bounces = e.quiques; this.pt.transmissiveBounces = Math.max(6, e.quiques); this.pt.tiles.set(1, 1);
this.pt.setScene(this.scene, this.camera); this._cenaPronta = true;
this._aquecendo = true; const f = performance.now();
const g = () => {
if (!this._aquecendo) return;
this.pt.renderSample();
if (this.pt.samples >= 1 && !this.pt.isCompiling) { this._aquecendo = false; this.aquecido = performance.now() - f; return; }
this._rafA = requestAnimationFrame(g);
};
this._rafA = requestAnimationFrame(g);
}
_medir() {
const e = this.pt.samples, f = performance.now();
if (e > this._ultimo.s + 0.999) {
this._t.push((f - this._ultimo.t) / (e - this._ultimo.s));
if (this._t.length > 12) this._t.shift();
this._ultimo = { s:e, t:f };
}
}
msPorAmostra() { if (!this._t.length) return NaN; const e = this._t.slice().sort((f, g) => f - g); return e[Math.floor(e.length / 2)]; }
progresso() {
return { amostras: Math.floor(this.pt.samples), alvo: this.alvo, compilando: !!this.pt.isCompiling, msPorAmostra: this.msPorAmostra(),
decorrido: performance.now() - this.inicio, ev: this.exp.ev, evAuto: this.exp.auto, pronto: this.pt.samples >= this.alvo, ativo: this.ativo };
}
parar() { this.ativo = false; if (this._raf) cancelAnimationFrame(this._raf); this._raf = 0; this._aquecendo = false; if (this._rafA) cancelAnimationFrame(this._rafA); this._rafA = 0; }
continuar(e) { if (this.ativo) return; this.alvo = Math.max(this.alvo, Math.floor(this.pt.samples) + (e || 0)); this.ativo = true; const f = this; this._raf = requestAnimationFrame(function g() { if (!f.ativo) return; const h = performance.now(); do { f.pt.renderSample(); } while (f.pt.samples < f.alvo && performance.now() - h < 30); f._medir(); f.desenhar(); if (f.aoProgresso) f.aoProgresso(f.progresso()); if (f.pt.samples >= f.alvo) { f.ativo = false; return; } f._raf = requestAnimationFrame(g); }); }
medirExposicao() {
const e = this.pt.target, f = e.width, g = e.height, h = new Float32Array(f * g * 4);
try { this.renderer.readRenderTargetPixels(e, 0, 0, f, g, h); } catch (m) { return; }
let i = 0, j = 0;
const k = Math.max(1, Math.floor(f * g / 40000)) * 4;
for (let m = 0; m < h.length; m += k) {
const n = h[m + 3] || 1, o = (0.2126 * h[m] + 0.7152 * h[m + 1] + 0.0722 * h[m + 2]) / n;
if (!(o >= 0) || !isFinite(o)) continue;
i += Math.log(1e-4 + o); j++;
}
if (!j) return;
const l = Math.exp(i / j);
this.exp.ev = Math.log2(Math.max(l, 1e-6) * 100 / 12.5);
this.exp.medido = true;
}
definirExposicao(e, f) { if (e == null) { this.exp.auto = true; this.exp.medido = false; } else { this.exp.auto = false; this.exp.ev = e; this.exp.medido = true; } if (f != null) this.exp.comp = f; this.desenhar(); }
definirTom(e) { this.renderer.toneMapping = a[e] || THREE.AgXToneMapping; this.desenhar(); }
definirDenoise(e) { this.denoise = !!e; this.desenhar(); }
definirBalanco(e) { this.qExpor.material.uniforms.wb.value.set(e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7], e[8]); this.desenhar(); }
evEfetivo() { return this.exp.ev - (this.exp.comp || 0); }
desenhar() {
if (!this.rtLinear || !this.pt.samples) return;
const e = this.renderer, f = this.qExpor.material;
f.uniforms.map.value = this.pt.target.texture;
f.uniforms.exposicao.value = 1 / (1.2 * Math.pow(2, this.evEfetivo()));
e.setRenderTarget(this.rtLinear); this.qExpor.render(e); e.setRenderTarget(null);
if (this.denoise && this.pt.samples >= 2) { const g = this.pt.samples; this.qDenoise.material.threshold = Math.min(0.3, Math.max(0.04, 0.5 * Math.sqrt(32 / g)));
this.qDenoise.material.map = this.rtLinear.texture; this.qDenoise.material.uniforms.map.value = this.rtLinear.texture; this.qDenoise.render(e); }
else { this.qSimples.material.map = this.rtLinear.texture; this.qSimples.material.needsUpdate = true; this.qSimples.render(e); }
}
luzesLigadas(e) {
Object.keys(this.luzes).forEach((f) => { if (Object.prototype.hasOwnProperty.call(e, f)) this.luzes[f].visible = !!e[f]; });
if (this._cenaPronta) { this.pt.updateLights(); this.pt.reset(); }
}
imagem(e) { this.desenhar(); return this.canvas.toDataURL(e || 'image/png'); }
pixel(e, f) {
this.desenhar();
const g = this.renderer.getContext(), h = this.canvas.width, i = this.canvas.height;
const j = Math.max(0, Math.min(h - 1, Math.round(e * (h - 1)))), k = Math.max(0, Math.min(i - 1, Math.round((1 - f) * (i - 1))));
const l = new Uint8Array(4); g.readPixels(j, k, 1, 1, g.RGBA, g.UNSIGNED_BYTE, l);
return [l[0], l[1], l[2]];
}
radiancia(e, f, g) {
const h = this.pt.target, i = h.width, j = h.height, k = Math.max(0, g | 0);
e = Math.max(0, Math.min(1, e)); f = Math.max(0, Math.min(1, f));
const l = Math.max(0, Math.min(i - 1, Math.round(e * (i - 1)) - k)), m = Math.max(0, Math.min(j - 1, Math.round((1 - f) * (j - 1)) - k)), n = Math.max(1, Math.min(i - l, 2 * k + 1)), o = Math.max(1, Math.min(j - m, 2 * k + 1));
const p = new Float32Array(n * o * 4); this.renderer.readRenderTargetPixels(h, l, m, n, o, p);
const q = [0, 0, 0]; let r = 0;
for (let s = 0; s < p.length; s += 4) { const t = p[s + 3] || 1; q[0] += p[s] / t; q[1] += p[s + 1] / t; q[2] += p[s + 2] / t; r++; }
return q.map((s) => s / Math.max(1, r));
}
limparCena() {
this.parar();
const e = this.scene;
e.traverse((f) => { if (f.geometry) f.geometry.dispose(); if (f.material) f.material.dispose(); });
e.clear(); this.luzes = {}; this.sol = null;
this.texturas.forEach((f) => f.dispose()); this.texturas = []; this._cacheTex = {};
if (this._ceu) { this._ceu.dispose(); this._ceu = null; }
e.environment = null; e.background = null;
this._cenaPronta = false;
}
descartar() {
this.limparCena();
try { this.pt.dispose(); } catch (e) { }
if (this.rtLinear) this.rtLinear.dispose();
try { this.renderer.dispose(); this.renderer.forceContextLoss(); } catch (e) { }
}
}
export function suportado() {
try {
const e = document.createElement('canvas'), f = e.getContext('webgl2');
if (!f) return { ok: false, motivo: 'Este navegador não tem WebGL 2.' };
if (!f.getExtension('EXT_color_buffer_float')) return { ok: false, motivo: 'A placa de vídeo deste aparelho não grava cor em ponto flutuante (EXT_color_buffer_float).' };
const g = f.getExtension('WEBGL_lose_context'); if (g) g.loseContext();
return { ok: true };
} catch (e) { return { ok: false, motivo: String(e && e.message || e) }; }
}
export const REVISAO_THREE = THREE.REVISION;
