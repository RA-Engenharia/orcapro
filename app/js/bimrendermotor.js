/*RA:ec46623d8a965fccecb0643969a4179f:6d12dc9694862798debdeebb9f058efb*/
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
function c(d) { return new THREE.Color().setRGB(d[0], d[1], d[2], THREE.LinearSRGBColorSpace); }
export function corRGBA(d) {
const e = d.length / 3, f = new Float32Array(e * 4);
for (let g = 0; g < e; g++) { f[g * 4] = d[g * 3]; f[g * 4 + 1] = d[g * 3 + 1]; f[g * 4 + 2] = d[g * 3 + 2]; f[g * 4 + 3] = 1; }
return f;
}
export class MotorRender {
constructor(d) {
this.canvas = d;
this.renderer = new THREE.WebGLRenderer({ canvas:d, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
this.renderer.outputColorSpace = THREE.SRGBColorSpace;
this.renderer.toneMapping = THREE.AgXToneMapping;
this.renderer.toneMappingExposure = 1;
this.pt = new WebGLPathTracer(this.renderer);
this.pt.renderToCanvas = false; this.pt.rasterizeScene = false;
this.pt.renderDelay = 0; this.pt.minSamples = 0; this.pt.fadeDuration = 0;
this.pt.filterGlossyFactor = 0.05;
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
_textura(d, e) {
if (!d) return null;
if (!this._cacheTex[d]) {
const f = new THREE.Texture();
f.wrapS = f.wrapT = THREE.RepeatWrapping; f.colorSpace = e ? THREE.SRGBColorSpace : THREE.NoColorSpace;
this._pend.push(new THREE.ImageLoader().loadAsync(d).then((g) => { f.image = g; f.needsUpdate = true; }, () => { f.userData.erro = true; }));
this._cacheTex[d] = f; this.texturas.push(f);
}
return this._cacheTex[d];
}
_texDados(d, e, f, g) {
const h = new THREE.DataTexture(d, e, f, THREE.RGBAFormat, THREE.UnsignedByteType);
h.wrapS = h.wrapT = THREE.RepeatWrapping; h.colorSpace = g ? THREE.SRGBColorSpace : THREE.NoColorSpace;
h.magFilter = THREE.LinearFilter; h.minFilter = THREE.LinearMipmapLinearFilter; h.generateMipmaps = true; h.needsUpdate = true;
this.texturas.push(h);
return h;
}
_material(d) {
const e = new THREE.MeshPhysicalMaterial({
color: c(d.cor), roughness: d.rugosidade, metalness: d.metalicidade, ior: d.ior,
transmission: d.transmissao, thickness: d.espessuraVolume || 0,
clearcoat: d.clearcoat, clearcoatRoughness: d.clearcoatRugosidade,
sheen: d.sheen, sheenColor: c(d.sheenCor || [1, 1, 1]), sheenRoughness: d.sheenRugosidade,
side: THREE.DoubleSide, vertexColors: !!d.vertice
});
if (d.atenuacao && d.espessuraVolume > 0) { e.attenuationColor = c(d.atenuacao.cor); e.attenuationDistance = d.atenuacao.distancia; }
const f = d.textura;
if (f && f.tipo === 'cc0' && f.arquivos) {
const g = [1 / f.escala, 1 / (f.escala * (f.asp || 1))];
const h = (i) => { if (!i) return null; const j = i.clone(); j.repeat.set(g[0], g[1]); j.needsUpdate = true; this.texturas.push(j); return j; };
e.map = h(this._textura(f.arquivos.cor, true));
if (d.relevo > 0 && f.arquivos.normal) { e.normalMap = h(this._textura(f.arquivos.normal, false)); e.normalScale.set(d.relevo, d.relevo); }
if (f.tinta) e.color = c(f.tinta);
} else if (f && f.tipo === 'imagem' && f.imagem) {
const g = new THREE.Texture(f.imagem); g.colorSpace = THREE.SRGBColorSpace; g.wrapS = g.wrapT = THREE.RepeatWrapping;
g.repeat.set(f.repeat[0], f.repeat[1]); g.offset.set(f.offset[0], f.offset[1]); g.needsUpdate = true; this.texturas.push(g);
e.map = g;
} else if (f && f.tipo === 'rejunte' && f.mapas) {
const g = f.mapas, h = [1 / g.repeticao[0], 1 / g.repeticao[1]];
const i = this._texDados(g.cor, g.largura, g.altura, true), j = this._texDados(g.mascara, g.largura, g.altura, false), k = this._texDados(g.normal, g.largura, g.altura, false);
[i, j, k].forEach((l) => l.repeat.set(h[0], h[1]));
e.map = i; e.roughnessMap = j; e.roughness = 1; e.clearcoatMap = d.clearcoat > 0 ? j : null;
if (d.relevo > 0) { e.normalMap = k; e.normalScale.set(d.relevo * 2, d.relevo * 2); }
}
e.userData.id = d.id;
return e;
}
preparar(d) {
this.limparCena();
this._pend = [];
const e = this._tok = (this._tok || 0) + 1;
const f = this.scene;
const g = (d.materiais || []).map((h) => this._material(h));
(d.grupos || []).forEach((h) => {
if (!h.pos || !h.pos.length) return;
const i = new THREE.BufferGeometry();
i.setAttribute('position', new THREE.BufferAttribute(h.pos, 3));
i.setAttribute('normal', new THREE.BufferAttribute(h.nor, 3));
i.setAttribute('uv', new THREE.BufferAttribute(h.uv, 2));
if (h.cor) i.setAttribute('color', new THREE.BufferAttribute(corRGBA(h.cor), 4));
if (h.idx) i.setIndex(new THREE.BufferAttribute(h.idx, 1));
const j = new THREE.Mesh(i, g[h.mat] || g[0]);
j.userData.grupo = h.mat;
f.add(j);
});
(d.luzes || []).forEach((h) => {
let i;
if (h.tipo === 'painel') {
i = new ShapedAreaLight(c(h.cor), h.intensidade, h.largura, h.profundidade);
i.isCircular = !!h.circular;
i.position.set(h.posicao[0], h.posicao[1], h.posicao[2]);
i.rotation.order = 'YXZ'; i.rotation.y = h.rotY || 0; i.rotation.x = h.rotX == null ? -Math.PI / 2 : h.rotX;
i.visibleToCameraRays = true;
} else if (h.tipo === 'spot') {
i = new PhysicalSpotLight(c(h.cor), h.intensidade, 0, h.angulo / 2 * Math.PI / 180, 0.3, 2);
i.radius = 0.03; i.position.set(h.posicao[0], h.posicao[1], h.posicao[2]);
const j = h.dir || [0, -1, 0];
i.target.position.set(h.posicao[0] + j[0], h.posicao[1] + j[1], h.posicao[2] + j[2]); f.add(i.target);
} else {
i = new THREE.PointLight(c(h.cor), h.intensidade, 0, 2);
i.position.set(h.posicao[0], h.posicao[1] - 0.05, h.posicao[2]);
}
i.visible = h.ligada !== false; i.userData.id = h.id; i.userData.base = h.intensidade;
this.luzes[h.id] = i; f.add(i);
});
if (d.sol && d.sol.lux > 0) {
const h = d.sol.direcao, i = new THREE.DirectionalLight(c(d.sol.cor), d.sol.lux);
i.position.set(h[0] * 1000, h[1] * 1000, h[2] * 1000); i.target.position.set(0, 0, 0);
f.add(i); f.add(i.target); this.sol = i;
}
if (d.ceu) {
const h = new THREE.DataTexture(d.ceu.dados, d.ceu.largura, d.ceu.altura, THREE.RGBAFormat, THREE.FloatType);
h.mapping = THREE.EquirectangularReflectionMapping; h.colorSpace = THREE.LinearSRGBColorSpace;
h.magFilter = THREE.LinearFilter; h.minFilter = THREE.LinearFilter; h.generateMipmaps = false; h.needsUpdate = true;
f.environment = h; f.background = h; this._ceu = h;
}
this.cenaInfo = { grupos: (d.grupos || []).length, luzes: (d.luzes || []).length, triangulos: (d.grupos || []).reduce((h, i) => h + (i.idx ? i.idx.length : i.pos.length / 3) / 3, 0), texturas: this.texturas.length };
return Promise.all(this._pend).then(() => {
if (e !== this._tok) return this.cenaInfo;
let h = 0;
f.traverse((i) => { const j = i.material; if (!j) return; ["map", "normalMap"].forEach((k) => { if (j[k] && (j[k].userData.erro || !j[k].image)) { if (j[k].userData.erro) h++; j[k] = null; j.needsUpdate = true; } }); });
this.cenaInfo.texturasFalharam = h;
return this.cenaInfo;
});
}
camera_(d, e, f) {
let g;
if (d.tipo === 'ortogonal') {
g = new THREE.OrthographicCamera(d.esquerda, d.direita, d.topo, d.base, d.near, d.far);
const h = e / f, i = (d.topo - d.base) / (d.zoom || 1), j = i * h, k = (d.esquerda + d.direita) / 2 / (d.zoom || 1), l = (d.topo + d.base) / 2 / (d.zoom || 1);
g.left = k - j / 2; g.right = k + j / 2; g.top = l + i / 2; g.bottom = l - i / 2;
} else {
g = new PhysicalCamera(d.fov || 50, e / f, Math.max(0.02, d.near || 0.1), d.far || 5000);
if (d.dof && d.dof.ligado) { g.focusDistance = d.dof.distancia; g.fStop = d.dof.fStop; g.apertureBlades = 6; } else { g.bokehSize = 0; }
}
g.position.set(d.pos[0], d.pos[1], d.pos[2]);
g.quaternion.set(d.quat[0], d.quat[1], d.quat[2], d.quat[3]);
g.updateProjectionMatrix(); g.updateMatrixWorld();
return g;
}
iniciar(d, e) {
this.parar();
const f = d.w, g = d.h;
this.renderer.setPixelRatio(1);
this.renderer.setSize(f, g, false);
this.renderer.toneMapping = a[d.tom] || THREE.AgXToneMapping;
this.camera = this.camera_(d.camera, f, g);
this.pt.bounces = d.quiques; this.pt.transmissiveBounces = Math.max(6, d.quiques);
const h = f * g, i = h > 4e6 ? 4 : (h > 1.5e6 ? 3 : (h > 6e5 ? 2 : 1));
this.pt.tiles.set(i, i);
if (!this._cenaPronta) { this.pt.setScene(this.scene, this.camera); this._cenaPronta = true; }
else { this.pt.setCamera(this.camera); this.pt.updateLights(); }
this.alvo = d.amostras; this.denoise = d.denoise !== false;
this.exp = { auto: d.ev == null, ev: d.ev == null ? 12 : d.ev, comp: d.comp || 0, medido: d.ev != null };
const j = d.wb || [1, 0, 0, 0, 1, 0, 0, 0, 1];
this.qExpor.material.uniforms.wb.value.set(j[0], j[1], j[2], j[3], j[4], j[5], j[6], j[7], j[8]);
this.qExpor.material.uniforms.janIni.value = d.janela ? d.janela.ini : 0; this.qExpor.material.uniforms.janTeto.value = d.janela ? d.janela.teto : 0;
if (this.rtLinear) this.rtLinear.dispose();
this.rtLinear = new THREE.WebGLRenderTarget(f, g, { type: THREE.HalfFloatType, colorSpace: THREE.LinearSRGBColorSpace, depthBuffer: false });
this.ativo = true; this._t = []; this._ultimo = { s: 0, t: performance.now() }; this.inicio = performance.now();
this.aoProgresso = e || null;
this.pt.reset();
const k = () => {
if (!this.ativo) return;
if (!this.canvas.isConnected) { this.parar(); return; }
const l = performance.now();
do { this.pt.renderSample(); } while (!this.pt.isCompiling && this.pt.samples < this.alvo && performance.now() - l < 30);
this._medir();
if (this.exp.auto && !this.exp.medido && this.pt.samples >= 4) this.medirExposicao();
this.desenhar();
if (this.aoProgresso) { try { this.aoProgresso(this.progresso()); } catch (m) { } }
if (this.pt.samples >= this.alvo) { this.ativo = false; if (this.aoProgresso) { try { this.aoProgresso(this.progresso()); } catch (m) {} } return; }
this._raf = requestAnimationFrame(k);
};
this._raf = requestAnimationFrame(k);
}
aquecer(d) {
this.parar();
this.renderer.setPixelRatio(1); this.renderer.setSize(64, 36, false);
this.camera = this.camera_(d.camera, 64, 36);
this.pt.bounces = d.quiques; this.pt.transmissiveBounces = Math.max(6, d.quiques); this.pt.tiles.set(1, 1);
this.pt.setScene(this.scene, this.camera); this._cenaPronta = true;
this._aquecendo = true; const e = performance.now();
const f = () => {
if (!this._aquecendo) return;
this.pt.renderSample();
if (this.pt.samples >= 1 && !this.pt.isCompiling) { this._aquecendo = false; this.aquecido = performance.now() - e; return; }
this._rafA = requestAnimationFrame(f);
};
this._rafA = requestAnimationFrame(f);
}
_medir() {
const d = this.pt.samples, e = performance.now();
if (d > this._ultimo.s + 0.999) {
this._t.push((e - this._ultimo.t) / (d - this._ultimo.s));
if (this._t.length > 12) this._t.shift();
this._ultimo = { s:d, t:e };
}
}
msPorAmostra() { if (!this._t.length) return NaN; const d = this._t.slice().sort((e, f) => e - f); return d[Math.floor(d.length / 2)]; }
progresso() {
return { amostras: Math.floor(this.pt.samples), alvo: this.alvo, compilando: !!this.pt.isCompiling, msPorAmostra: this.msPorAmostra(),
decorrido: performance.now() - this.inicio, ev: this.exp.ev, evAuto: this.exp.auto, pronto: this.pt.samples >= this.alvo, ativo: this.ativo };
}
parar() { this.ativo = false; if (this._raf) cancelAnimationFrame(this._raf); this._raf = 0; this._aquecendo = false; if (this._rafA) cancelAnimationFrame(this._rafA); this._rafA = 0; }
continuar(d) { if (this.ativo) return; this.alvo = Math.max(this.alvo, Math.floor(this.pt.samples) + (d || 0)); this.ativo = true; const e = this; this._raf = requestAnimationFrame(function f() { if (!e.ativo) return; const g = performance.now(); do { e.pt.renderSample(); } while (e.pt.samples < e.alvo && performance.now() - g < 30); e._medir(); e.desenhar(); if (e.aoProgresso) e.aoProgresso(e.progresso()); if (e.pt.samples >= e.alvo) { e.ativo = false; return; } e._raf = requestAnimationFrame(f); }); }
medirExposicao() {
const d = this.pt.target, e = d.width, f = d.height, g = new Float32Array(e * f * 4);
try { this.renderer.readRenderTargetPixels(d, 0, 0, e, f, g); } catch (l) { return; }
let h = 0, i = 0;
const j = Math.max(1, Math.floor(e * f / 40000)) * 4;
for (let l = 0; l < g.length; l += j) {
const m = g[l + 3] || 1, n = (0.2126 * g[l] + 0.7152 * g[l + 1] + 0.0722 * g[l + 2]) / m;
if (!(n >= 0) || !isFinite(n)) continue;
h += Math.log(1e-4 + n); i++;
}
if (!i) return;
const k = Math.exp(h / i);
this.exp.ev = Math.log2(Math.max(k, 1e-6) * 100 / 12.5);
this.exp.medido = true;
}
definirExposicao(d, e) { if (d == null) { this.exp.auto = true; this.exp.medido = false; } else { this.exp.auto = false; this.exp.ev = d; this.exp.medido = true; } if (e != null) this.exp.comp = e; this.desenhar(); }
definirTom(d) { this.renderer.toneMapping = a[d] || THREE.AgXToneMapping; this.desenhar(); }
definirDenoise(d) { this.denoise = !!d; this.desenhar(); }
definirBalanco(d) { this.qExpor.material.uniforms.wb.value.set(d[0], d[1], d[2], d[3], d[4], d[5], d[6], d[7], d[8]); this.desenhar(); }
evEfetivo() { return this.exp.ev - (this.exp.comp || 0); }
desenhar() {
if (!this.rtLinear || !this.pt.samples) return;
const d = this.renderer, e = this.qExpor.material;
e.uniforms.map.value = this.pt.target.texture;
e.uniforms.exposicao.value = 1 / (1.2 * Math.pow(2, this.evEfetivo()));
d.setRenderTarget(this.rtLinear); this.qExpor.render(d); d.setRenderTarget(null);
if (this.denoise && this.pt.samples >= 2) { const f = this.pt.samples; this.qDenoise.material.threshold = Math.min(0.3, Math.max(0.04, 0.5 * Math.sqrt(32 / f)));
this.qDenoise.material.map = this.rtLinear.texture; this.qDenoise.material.uniforms.map.value = this.rtLinear.texture; this.qDenoise.render(d); }
else { this.qSimples.material.map = this.rtLinear.texture; this.qSimples.material.needsUpdate = true; this.qSimples.render(d); }
}
luzesLigadas(d) {
Object.keys(this.luzes).forEach((e) => { if (Object.prototype.hasOwnProperty.call(d, e)) this.luzes[e].visible = !!d[e]; });
if (this._cenaPronta) { this.pt.updateLights(); this.pt.reset(); }
}
imagem(d) { this.desenhar(); return this.canvas.toDataURL(d || 'image/png'); }
pixel(d, e) {
this.desenhar();
const f = this.renderer.getContext(), g = this.canvas.width, h = this.canvas.height;
const i = Math.max(0, Math.min(g - 1, Math.round(d * (g - 1)))), j = Math.max(0, Math.min(h - 1, Math.round((1 - e) * (h - 1))));
const k = new Uint8Array(4); f.readPixels(i, j, 1, 1, f.RGBA, f.UNSIGNED_BYTE, k);
return [k[0], k[1], k[2]];
}
radiancia(d, e, f) {
const g = this.pt.target, h = g.width, i = g.height, j = Math.max(0, f | 0);
d = Math.max(0, Math.min(1, d)); e = Math.max(0, Math.min(1, e));
const k = Math.max(0, Math.min(h - 1, Math.round(d * (h - 1)) - j)), l = Math.max(0, Math.min(i - 1, Math.round((1 - e) * (i - 1)) - j)), m = Math.max(1, Math.min(h - k, 2 * j + 1)), n = Math.max(1, Math.min(i - l, 2 * j + 1));
const o = new Float32Array(m * n * 4); this.renderer.readRenderTargetPixels(g, k, l, m, n, o);
const p = [0, 0, 0]; let q = 0;
for (let r = 0; r < o.length; r += 4) { const s = o[r + 3] || 1; p[0] += o[r] / s; p[1] += o[r + 1] / s; p[2] += o[r + 2] / s; q++; }
return p.map((r) => r / Math.max(1, q));
}
limparCena() {
this.parar();
const d = this.scene;
d.traverse((e) => { if (e.geometry) e.geometry.dispose(); if (e.material) e.material.dispose(); });
d.clear(); this.luzes = {}; this.sol = null;
this.texturas.forEach((e) => e.dispose()); this.texturas = []; this._cacheTex = {};
if (this._ceu) { this._ceu.dispose(); this._ceu = null; }
d.environment = null; d.background = null;
this._cenaPronta = false;
}
descartar() {
this.limparCena();
try { this.pt.dispose(); } catch (d) { }
if (this.rtLinear) this.rtLinear.dispose();
try { this.renderer.dispose(); this.renderer.forceContextLoss(); } catch (d) { }
}
}
export function suportado() {
try {
const d = document.createElement('canvas'), e = d.getContext('webgl2');
if (!e) return { ok: false, motivo: 'Este navegador não tem WebGL 2.' };
if (!e.getExtension('EXT_color_buffer_float')) return { ok: false, motivo: 'A placa de vídeo deste aparelho não grava cor em ponto flutuante (EXT_color_buffer_float).' };
const f = e.getExtension('WEBGL_lose_context'); if (f) f.loseContext();
return { ok: true };
} catch (d) { return { ok: false, motivo: String(d && d.message || d) }; }
}
export const REVISAO_THREE = THREE.REVISION;
