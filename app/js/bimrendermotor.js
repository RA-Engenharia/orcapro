/*RA:505338786e061855827e31e98fc75cd4:9ac4bc0bbf49a202c103827b29f30c3e*/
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
const c = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
function d() {
return new THREE.ShaderMaterial({
uniforms: { luz: { value: null }, nor: { value: null }, pon: { value: null }, olho: { value: new THREE.Vector3() }, passo: { value: 1 }, sigma: { value: 1 } }, vertexShader: c,
fragmentShader: 'uniform sampler2D luz; uniform sampler2D nor; uniform sampler2D pon; uniform vec3 olho; uniform int passo; uniform float sigma; varying vec2 vUv;' +
'float lg(vec3 c){ return log(max(dot(c, vec3(0.2126, 0.7152, 0.0722)), 0.5)); }' +
'void main(){ ivec2 p = ivec2(gl_FragCoord.xy), T = textureSize(luz, 0); vec4 P = texelFetch(pon, p, 0); vec3 c = texelFetch(luz, p, 0).rgb; if (P.a < 0.5) { gl_FragColor = vec4(c, 1.0); return; }' +
' vec3 n = normalize(texelFetch(nor, p, 0).xyz); float l = lg(c), d = 0.004 * length(P.xyz - olho) + 0.004, sw = 0.0; vec3 s = vec3(0.0); float K[3]; K[0] = 0.375; K[1] = 0.25; K[2] = 0.0625;' +
' for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { ivec2 q = p + ivec2(x, y) * passo; if (q.x < 0 || q.y < 0 || q.x >= T.x || q.y >= T.y) continue; vec4 Q = texelFetch(pon, q, 0); if (Q.a < 0.5) continue;' +
' vec3 cq = texelFetch(luz, q, 0).rgb; float w = K[abs(x)] * K[abs(y)] * pow(max(dot(n, normalize(texelFetch(nor, q, 0).xyz)), 0.0), 48.0) * exp(-abs(dot(n, Q.xyz - P.xyz)) / d) * exp(-abs(lg(cq) - l) / sigma); s += cq * w; sw += w; }' +
' gl_FragColor = vec4(sw > 1e-5 ? s / sw : c, 1.0); }',
toneMapped: false, depthTest: false, depthWrite: false, blending: THREE.NoBlending
});
}
function e(h) {
return new THREE.ShaderMaterial({ side: THREE.DoubleSide, toneMapped: false, blending: THREE.NoBlending, vertexShader: 'varying vec3 vN; varying vec3 vP; void main(){ vN = mat3(modelMatrix) * normal; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
fragmentShader: 'varying vec3 vN; varying vec3 vP; void main(){ ' + (h === 'nor' ? 'vec3 n = normalize(vN); if (dot(n, cameraPosition - vP) < 0.0) n = -n; gl_FragColor = vec4(n, 1.0);' : 'gl_FragColor = vec4(vP, 1.0);') + ' }' });
}
function f(h) { return new THREE.Color().setRGB(h[0], h[1], h[2], THREE.LinearSRGBColorSpace); }
export function corRGBA(h) {
const i = h.length / 3, j = new Float32Array(i * 4);
for (let k = 0; k < i; k++) { j[k * 4] = h[k * 3]; j[k * 4 + 1] = h[k * 3 + 1]; j[k * 4 + 2] = h[k * 3 + 2]; j[k * 4 + 3] = 1; }
return j;
}
const g = () => { const h = globalThis.BimAgua; return h && h.glslCausticas && h.ondularTopo ? h : null; };
export const ALVO_CAUSTICA = 'color *= transmissionAttenuation( surfaceHit.dist, material.attenuationColor, material.attenuationDistance );';
export function injetarCausticas(h, i) {
if (!i || h.indexOf(ALVO_CAUSTICA) < 0) return h;
const j = h.indexOf('bool attenuateHit(');
if (j < 0) return h;
const k = ALVO_CAUSTICA + ' if ( abs( material.ior - 1.333 ) < 0.0005 && ray.direction.y > 0.05 && abs( surfaceHit.faceNormal.y ) > 0.9 ) color *= causticaAgua( ray.origin.xz, surfaceHit.dist * ray.direction.y );';
return h.slice(0, j) + i.glslCausticas('causticaAgua') + '\n' + h.slice(j).replace(ALVO_CAUSTICA, k);
}
export class MotorRender {
constructor(h) {
this.canvas = h;
this.renderer = new THREE.WebGLRenderer({ canvas:h, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
this.renderer.outputColorSpace = THREE.SRGBColorSpace;
this.renderer.toneMapping = THREE.AgXToneMapping;
this.renderer.toneMappingExposure = 1;
this.pt = new WebGLPathTracer(this.renderer);
this.pt.renderToCanvas = false; this.pt.rasterizeScene = false;
this.pt.renderDelay = 0; this.pt.minSamples = 0; this.pt.fadeDuration = 0;
this.pt.filterGlossyFactor = 0.05;
try { const i = this.pt._pathTracer.material; i.fragmentShader = injetarCausticas(i.fragmentShader, g()); } catch (i) { }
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
_textura(h, i) {
if (!h) return null;
if (!this._cacheTex[h]) {
const j = new THREE.Texture();
j.wrapS = j.wrapT = THREE.RepeatWrapping; j.colorSpace = i ? THREE.SRGBColorSpace : THREE.NoColorSpace;
this._pend.push(new THREE.ImageLoader().loadAsync(h).then((k) => { j.image = k; j.needsUpdate = true; }, () => { j.userData.erro = true; }));
this._cacheTex[h] = j; this.texturas.push(j);
}
return this._cacheTex[h];
}
_texDados(h, i, j, k) {
const l = new THREE.DataTexture(h, i, j, THREE.RGBAFormat, THREE.UnsignedByteType);
l.wrapS = l.wrapT = THREE.RepeatWrapping; l.colorSpace = k ? THREE.SRGBColorSpace : THREE.NoColorSpace;
l.magFilter = THREE.LinearFilter; l.minFilter = THREE.LinearMipmapLinearFilter; l.generateMipmaps = true; l.needsUpdate = true;
this.texturas.push(l);
return l;
}
_material(h) {
const i = new THREE.MeshPhysicalMaterial({
color: f(h.cor), roughness: h.rugosidade, metalness: h.metalicidade, ior: h.ior,
transmission: h.transmissao, thickness: h.espessuraVolume || 0,
clearcoat: h.clearcoat, clearcoatRoughness: h.clearcoatRugosidade,
sheen: h.sheen, sheenColor: f(h.sheenCor || [1, 1, 1]), sheenRoughness: h.sheenRugosidade,
side: THREE.DoubleSide, vertexColors: !!h.vertice
});
if (h.atenuacao && h.espessuraVolume > 0) { i.attenuationColor = f(h.atenuacao.cor); i.attenuationDistance = h.atenuacao.distancia; }
if (h.id === 'agua' && i.attenuationDistance < Infinity) i.attenuationDistance /= 2;
const j = h.textura;
if (j && j.tipo === 'cc0' && j.arquivos) {
const k = [1 / j.escala, 1 / (j.escala * (j.asp || 1))];
const l = (m) => { if (!m) return null; const n = m.clone(); n.repeat.set(k[0], k[1]); n.needsUpdate = true; this.texturas.push(n); return n; };
i.map = l(this._textura(j.arquivos.cor, true));
if (h.relevo > 0 && j.arquivos.normal) { i.normalMap = l(this._textura(j.arquivos.normal, false)); i.normalScale.set(h.relevo, h.relevo); }
if (j.tinta) i.color = f(j.tinta);
} else if (j && j.tipo === 'imagem' && j.imagem) {
const k = new THREE.Texture(j.imagem); k.colorSpace = THREE.SRGBColorSpace; k.wrapS = k.wrapT = THREE.RepeatWrapping;
k.repeat.set(j.repeat[0], j.repeat[1]); k.offset.set(j.offset[0], j.offset[1]); k.needsUpdate = true; this.texturas.push(k);
i.map = k;
} else if (j && j.tipo === 'rejunte' && j.mapas) {
const k = j.mapas, l = [1 / k.repeticao[0], 1 / k.repeticao[1]];
const m = this._texDados(k.cor, k.largura, k.altura, true), n = this._texDados(k.mascara, k.largura, k.altura, false), o = this._texDados(k.normal, k.largura, k.altura, false);
[m, n, o].forEach((p) => p.repeat.set(l[0], l[1]));
i.map = m; i.roughnessMap = n; i.roughness = 1; i.clearcoatMap = h.clearcoat > 0 ? n : null;
if (h.relevo > 0) { i.normalMap = o; i.normalScale.set(h.relevo * 2, h.relevo * 2); }
}
i.userData.id = h.id;
return i;
}
preparar(h) {
this.limparCena();
this._pend = [];
const i = this._tok = (this._tok || 0) + 1;
const j = this.scene;
const k = (h.materiais || []).map((l) => this._material(l));
(h.grupos || []).forEach((l) => {
if (!l.pos || !l.pos.length) return;
const m = (h.materiais || [])[l.mat], n = m && m.id === 'agua' && !l.cor ? g() : null;
if (n) l = Object.assign({}, l, n.ondularTopo(l.pos, l.nor, l.uv, l.idx), { idx: null });
const o = new THREE.BufferGeometry();
o.setAttribute('position', new THREE.BufferAttribute(l.pos, 3));
o.setAttribute('normal', new THREE.BufferAttribute(l.nor, 3));
o.setAttribute('uv', new THREE.BufferAttribute(l.uv, 2));
if (l.cor) o.setAttribute('color', new THREE.BufferAttribute(corRGBA(l.cor), 4));
if (l.idx) o.setIndex(new THREE.BufferAttribute(l.idx, 1));
const p = new THREE.Mesh(o, k[l.mat] || k[0]);
p.userData.grupo = l.mat;
j.add(p);
});
(h.luzes || []).forEach((l) => {
let m;
if (l.tipo === 'painel') {
m = new ShapedAreaLight(f(l.cor), l.intensidade, l.largura, l.profundidade);
m.isCircular = !!l.circular;
m.position.set(l.posicao[0], l.posicao[1], l.posicao[2]);
m.rotation.order = 'YXZ'; m.rotation.y = l.rotY || 0; m.rotation.x = l.rotX == null ? -Math.PI / 2 : l.rotX;
m.visibleToCameraRays = true;
} else if (l.tipo === 'spot') {
m = new PhysicalSpotLight(f(l.cor), l.intensidade, 0, l.angulo / 2 * Math.PI / 180, 0.3, 2);
m.radius = 0.03; m.position.set(l.posicao[0], l.posicao[1], l.posicao[2]);
const n = l.dir || [0, -1, 0];
m.target.position.set(l.posicao[0] + n[0], l.posicao[1] + n[1], l.posicao[2] + n[2]); j.add(m.target);
} else {
m = new THREE.PointLight(f(l.cor), l.intensidade, 0, 2);
m.position.set(l.posicao[0], l.posicao[1] - 0.05, l.posicao[2]);
}
m.visible = l.ligada !== false; m.userData.id = l.id; m.userData.base = l.intensidade;
this.luzes[l.id] = m; j.add(m);
});
if (h.sol && h.sol.lux > 0) {
const l = h.sol.direcao, m = new THREE.DirectionalLight(f(h.sol.cor), h.sol.lux);
m.position.set(l[0] * 1000, l[1] * 1000, l[2] * 1000); m.target.position.set(0, 0, 0);
j.add(m); j.add(m.target); this.sol = m;
}
if (h.ceu) {
const l = new THREE.DataTexture(h.ceu.dados, h.ceu.largura, h.ceu.altura, THREE.RGBAFormat, THREE.FloatType);
l.mapping = THREE.EquirectangularReflectionMapping; l.colorSpace = THREE.LinearSRGBColorSpace;
l.magFilter = THREE.LinearFilter; l.minFilter = THREE.LinearFilter; l.generateMipmaps = false; l.needsUpdate = true;
j.environment = l; j.background = l; this._ceu = l;
}
this.cenaInfo = { grupos: (h.grupos || []).length, luzes: (h.luzes || []).length, triangulos: (h.grupos || []).reduce((l, m) => l + (m.idx ? m.idx.length : m.pos.length / 3) / 3, 0), texturas: this.texturas.length };
return Promise.all(this._pend).then(() => {
if (i !== this._tok) return this.cenaInfo;
let l = 0;
j.traverse((m) => { const n = m.material; if (!n) return; ["map", "normalMap"].forEach((o) => { if (n[o] && (n[o].userData.erro || !n[o].image)) { if (n[o].userData.erro) l++; n[o] = null; n.needsUpdate = true; } }); });
this.cenaInfo.texturasFalharam = l;
return this.cenaInfo;
});
}
camera_(h, i, j) {
let k;
if (h.tipo === 'ortogonal') {
k = new THREE.OrthographicCamera(h.esquerda, h.direita, h.topo, h.base, h.near, h.far);
const l = i / j, m = (h.topo - h.base) / (h.zoom || 1), n = m * l, o = (h.esquerda + h.direita) / 2 / (h.zoom || 1), p = (h.topo + h.base) / 2 / (h.zoom || 1);
k.left = o - n / 2; k.right = o + n / 2; k.top = p + m / 2; k.bottom = p - m / 2;
} else {
k = new PhysicalCamera(h.fov || 50, i / j, Math.max(0.02, h.near || 0.1), h.far || 5000);
if (h.dof && h.dof.ligado) { k.focusDistance = h.dof.distancia; k.fStop = h.dof.fStop; k.apertureBlades = 6; } else { k.bokehSize = 0; }
}
k.position.set(h.pos[0], h.pos[1], h.pos[2]);
k.quaternion.set(h.quat[0], h.quat[1], h.quat[2], h.quat[3]);
k.updateProjectionMatrix(); k.updateMatrixWorld();
return k;
}
iniciar(h, i) {
this.parar();
const j = h.w, k = h.h;
this.renderer.setPixelRatio(1);
this.renderer.setSize(j, k, false);
this.renderer.toneMapping = a[h.tom] || THREE.AgXToneMapping;
this.camera = this.camera_(h.camera, j, k);
this.pt.bounces = h.quiques; this.pt.transmissiveBounces = Math.max(6, h.quiques);
const l = j * k, m = l > 4e6 ? 4 : (l > 1.5e6 ? 3 : (l > 6e5 ? 2 : 1));
this.pt.tiles.set(m, m);
if (!this._cenaPronta) { this.pt.setScene(this.scene, this.camera); this._cenaPronta = true; }
else { this.pt.setCamera(this.camera); this.pt.updateLights(); }
if (this._limpo) { this._limpo.dispose(); this._limpo = null; }
this.alvo = h.amostras; this.denoise = h.denoise !== false;
this.exp = { auto: h.ev == null, ev: h.ev == null ? 12 : h.ev, comp: h.comp || 0, medido: h.ev != null };
const n = h.wb || [1, 0, 0, 0, 1, 0, 0, 0, 1];
this.qExpor.material.uniforms.wb.value.set(n[0], n[1], n[2], n[3], n[4], n[5], n[6], n[7], n[8]);
this.qExpor.material.uniforms.janIni.value = h.janela ? h.janela.ini : 0; this.qExpor.material.uniforms.janTeto.value = h.janela ? h.janela.teto : 0;
if (this.rtLinear) this.rtLinear.dispose();
this.rtLinear = new THREE.WebGLRenderTarget(j, k, { type: THREE.HalfFloatType, colorSpace: THREE.LinearSRGBColorSpace, depthBuffer: false });
this.ativo = true; this._t = []; this._ultimo = { s: 0, t: performance.now() }; this.inicio = performance.now();
this.aoProgresso = i || null;
this.pt.reset();
const o = () => {
if (!this.ativo) return;
if (!this.canvas.isConnected) { this.parar(); return; }
const p = performance.now();
do { this.pt.renderSample(); } while (!this.pt.isCompiling && this.pt.samples < this.alvo && performance.now() - p < 30);
this._medir();
if (this.exp.auto && !this.exp.medido && this.pt.samples >= 4) this.medirExposicao();
this.desenhar();
if (this.aoProgresso) { try { this.aoProgresso(this.progresso()); } catch (q) { } }
if (this.pt.samples >= this.alvo) { this.ativo = false; if (this.aoProgresso) { try { this.aoProgresso(this.progresso()); } catch (q) {} } return; }
this._raf = requestAnimationFrame(o);
};
this._raf = requestAnimationFrame(o);
}
aquecer(h) {
this.parar();
this.renderer.setPixelRatio(1); this.renderer.setSize(64, 36, false);
this.camera = this.camera_(h.camera, 64, 36);
this.pt.bounces = h.quiques; this.pt.transmissiveBounces = Math.max(6, h.quiques); this.pt.tiles.set(1, 1);
this.pt.setScene(this.scene, this.camera); this._cenaPronta = true;
this._aquecendo = true; const i = performance.now();
const j = () => {
if (!this._aquecendo) return;
this.pt.renderSample();
if (this.pt.samples >= 1 && !this.pt.isCompiling) { this._aquecendo = false; this.aquecido = performance.now() - i; return; }
this._rafA = requestAnimationFrame(j);
};
this._rafA = requestAnimationFrame(j);
}
_medir() {
const h = this.pt.samples, i = performance.now();
if (h > this._ultimo.s + 0.999) {
this._t.push((i - this._ultimo.t) / (h - this._ultimo.s));
if (this._t.length > 12) this._t.shift();
this._ultimo = { s:h, t:i };
}
}
msPorAmostra() { if (!this._t.length) return NaN; const h = this._t.slice().sort((i, j) => i - j); return h[Math.floor(h.length / 2)]; }
progresso() {
return { amostras: Math.floor(this.pt.samples), alvo: this.alvo, compilando: !!this.pt.isCompiling, msPorAmostra: this.msPorAmostra(),
decorrido: performance.now() - this.inicio, ev: this.exp.ev, evAuto: this.exp.auto, pronto: this.pt.samples >= this.alvo, ativo: this.ativo };
}
parar() { this.ativo = false; if (this._raf) cancelAnimationFrame(this._raf); this._raf = 0; this._aquecendo = false; if (this._rafA) cancelAnimationFrame(this._rafA); this._rafA = 0; }
continuar(h) { if (this.ativo) return; this.alvo = Math.max(this.alvo, Math.floor(this.pt.samples) + (h || 0)); this.ativo = true; const i = this; this._raf = requestAnimationFrame(function j() { if (!i.ativo) return; const k = performance.now(); do { i.pt.renderSample(); } while (i.pt.samples < i.alvo && performance.now() - k < 30); i._medir(); i.desenhar(); if (i.aoProgresso) i.aoProgresso(i.progresso()); if (i.pt.samples >= i.alvo) { i.ativo = false; return; } i._raf = requestAnimationFrame(j); }); }
medirExposicao() {
const h = this.pt.target, i = h.width, j = h.height, k = new Float32Array(i * j * 4);
try { this.renderer.readRenderTargetPixels(h, 0, 0, i, j, k); } catch (p) { return; }
let l = 0, m = 0;
const n = Math.max(1, Math.floor(i * j / 40000)) * 4;
for (let p = 0; p < k.length; p += n) {
const q = k[p + 3] || 1, r = (0.2126 * k[p] + 0.7152 * k[p + 1] + 0.0722 * k[p + 2]) / q;
if (!(r >= 0) || !isFinite(r)) continue;
l += Math.log(1e-4 + r); m++;
}
if (!m) return;
const o = Math.exp(l / m);
this.exp.ev = Math.log2(Math.max(o, 1e-6) * 100 / 12.5);
this.exp.medido = true;
}
definirExposicao(h, i) { if (h == null) { this.exp.auto = true; this.exp.medido = false; } else { this.exp.auto = false; this.exp.ev = h; this.exp.medido = true; } if (i != null) this.exp.comp = i; this.desenhar(); }
definirTom(h) { this.renderer.toneMapping = a[h] || THREE.AgXToneMapping; this.desenhar(); }
definirDenoise(h) { this.denoise = !!h; this.desenhar(); }
definirBalanco(h) { this.qExpor.material.uniforms.wb.value.set(h[0], h[1], h[2], h[3], h[4], h[5], h[6], h[7], h[8]); this.desenhar(); }
evEfetivo() { return this.exp.ev - (this.exp.comp || 0); }
desenhar() {
if (!this.rtLinear || !this.pt.samples) return;
const h = this.renderer, i = this.qExpor.material;
i.uniforms.map.value = this._limpo || this.pt.target.texture;
i.uniforms.exposicao.value = 1 / (1.2 * Math.pow(2, this.evEfetivo()));
h.setRenderTarget(this.rtLinear); this.qExpor.render(h); h.setRenderTarget(null);
if (this.denoise && this.pt.samples >= 2) { const j = this.pt.samples; this.qDenoise.material.threshold = Math.min(0.3, Math.max(0.04, 0.5 * Math.sqrt(32 / j)));
this.qDenoise.material.map = this.rtLinear.texture; this.qDenoise.material.uniforms.map.value = this.rtLinear.texture; this.qDenoise.render(h); }
else { this.qSimples.material.map = this.rtLinear.texture; this.qSimples.material.needsUpdate = true; this.qSimples.render(h); }
}
luzesLigadas(h) {
Object.keys(this.luzes).forEach((i) => { if (Object.prototype.hasOwnProperty.call(h, i)) this.luzes[i].visible = !!h[i]; });
if (this._cenaPronta) { this.pt.updateLights(); this.pt.reset(); }
}
luz() { const h = this.pt.target, i = new Float32Array(h.width * h.height * 4); this.renderer.readRenderTargetPixels(h, 0, 0, h.width, h.height, i); return { px:i, w: h.width, h: h.height }; }
trocarLuz(h, i, j) { if (this._limpo) this._limpo.dispose(); this._limpo = null; if (h) { const k = this._limpo = new THREE.DataTexture(h, i, j, THREE.RGBAFormat, THREE.FloatType); k.needsUpdate = true; } this.desenhar(); }
suavizar(h, i, j) {
const k = this.renderer, l = this.scene, m = this.camera, n = (A, B) => new THREE.WebGLRenderTarget(i, j, Object.assign({ type: A, colorSpace: THREE.LinearSRGBColorSpace, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }, B || {}));
const o = n(THREE.HalfFloatType, { samples: 4 }), p = n(THREE.HalfFloatType), q = n(THREE.FloatType), r = [n(THREE.FloatType, { depthBuffer: false }), n(THREE.FloatType, { depthBuffer: false })], s = [o, p, q, r[0], r[1]];
const t = l.background, u = l.environment, v = [], w = [], x = k.toneMapping, y = new THREE.Color(), z = k.getClearAlpha(); k.getClearColor(y);
try {
k.toneMapping = THREE.NoToneMapping; l.background = null; l.environment = null;
l.traverse((I) => { if (!I.isMesh) return; const J = I.material; w.push([I, J]); if (J.transmission > 0.3 || (J.transparent && J.opacity < 0.6)) { if (I.visible) { v.push(I); I.visible = false; } } });
const A = { nor: e('nor'), pon: e('pon') }; s.push(A.nor, A.pon);
k.setClearColor(0x000000, 0);
[['nor', p], ['pon', q]].forEach((I) => { l.overrideMaterial = A[I[0]]; k.setRenderTarget(I[1]); k.clear(); k.render(l, m); }); l.overrideMaterial = null;
const B = new Map(); w.forEach((I) => { const J = I[1]; if (!B.has(J)) { const K = new THREE.MeshBasicMaterial({ color: J.color, map: J.map, vertexColors: J.vertexColors, side: THREE.DoubleSide, toneMapped: false }); B.set(J, K); s.push(K); } I[0].material = B.get(J); });
k.setClearColor(0xffffff, 1); k.setRenderTarget(o); k.clear(); k.render(l, m);
const C = new Float32Array(i * j * 4), D = new Float32Array(i * j * 4); { const I = n(THREE.FloatType, { depthBuffer: false }); s.push(I); const J = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { m: { value: o.texture } }, vertexShader: c, fragmentShader: 'uniform sampler2D m; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(m, vUv).rgb, 1.0); }', toneMapped: false, depthTest: false, depthWrite: false, blending: THREE.NoBlending })); k.setRenderTarget(I); J.render(k); k.readRenderTargetPixels(I, 0, 0, i, j, C); J.material.dispose(); J.dispose(); }
for (let I = 0; I < h.length; I++) { if ((I & 3) === 3) { D[I] = 1; continue; } const J = Math.max(C[I], 0.04); C[I] = J; D[I] = h[I] / J; }
const E = new THREE.DataTexture(D, i, j, THREE.RGBAFormat, THREE.FloatType); E.needsUpdate = true; s.push(E);
const F = new FullScreenQuad(d()), G = F.material.uniforms; G.nor.value = p.texture; G.pon.value = q.texture; G.olho.value.copy(m.position); let H = E;
for (let I = 0; I < 5; I++) { G.luz.value = H; G.passo.value = 1 << I; G.sigma.value = [2, 1.1, 0.7, 0.5, 0.35][I]; k.setRenderTarget(r[I & 1]); F.render(k); H = r[I & 1].texture; }
k.readRenderTargetPixels(r[0], 0, 0, i, j, D); F.material.dispose(); F.dispose(); for (let I = 0; I < D.length; I++) D[I] = (I & 3) === 3 ? 1 : D[I] * C[I]; return D;
} finally { w.forEach((A) => { A[0].material = A[1]; }); v.forEach((A) => { A.visible = true; }); l.overrideMaterial = null; l.background = t; l.environment = u; k.toneMapping = x; k.setClearColor(y, z); k.setRenderTarget(null); s.forEach((A) => A.dispose()); }
}
imagem(h) { this.desenhar(); return this.canvas.toDataURL(h || 'image/png'); }
pixel(h, i) {
this.desenhar();
const j = this.renderer.getContext(), k = this.canvas.width, l = this.canvas.height;
const m = Math.max(0, Math.min(k - 1, Math.round(h * (k - 1)))), n = Math.max(0, Math.min(l - 1, Math.round((1 - i) * (l - 1))));
const o = new Uint8Array(4); j.readPixels(m, n, 1, 1, j.RGBA, j.UNSIGNED_BYTE, o);
return [o[0], o[1], o[2]];
}
radiancia(h, i, j) {
const k = this.pt.target, l = k.width, m = k.height, n = Math.max(0, j | 0);
h = Math.max(0, Math.min(1, h)); i = Math.max(0, Math.min(1, i));
const o = Math.max(0, Math.min(l - 1, Math.round(h * (l - 1)) - n)), p = Math.max(0, Math.min(m - 1, Math.round((1 - i) * (m - 1)) - n)), q = Math.max(1, Math.min(l - o, 2 * n + 1)), r = Math.max(1, Math.min(m - p, 2 * n + 1));
const s = new Float32Array(q * r * 4); this.renderer.readRenderTargetPixels(k, o, p, q, r, s);
const t = [0, 0, 0]; let u = 0;
for (let v = 0; v < s.length; v += 4) { const w = s[v + 3] || 1; t[0] += s[v] / w; t[1] += s[v + 1] / w; t[2] += s[v + 2] / w; u++; }
return t.map((v) => v / Math.max(1, u));
}
limparCena() {
this.parar();
const h = this.scene;
h.traverse((i) => { if (i.geometry) i.geometry.dispose(); if (i.material) i.material.dispose(); });
h.clear(); this.luzes = {}; this.sol = null;
this.texturas.forEach((i) => i.dispose()); this.texturas = []; this._cacheTex = {};
if (this._ceu) { this._ceu.dispose(); this._ceu = null; }
h.environment = null; h.background = null;
this._cenaPronta = false;
}
descartar() {
this.limparCena();
try { this.pt.dispose(); } catch (h) { }
if (this.rtLinear) this.rtLinear.dispose();
try { this.renderer.dispose(); this.renderer.forceContextLoss(); } catch (h) { }
}
}
export function suportado() {
try {
const h = document.createElement('canvas'), i = h.getContext('webgl2');
if (!i) return { ok: false, motivo: 'Este navegador não tem WebGL 2.' };
if (!i.getExtension('EXT_color_buffer_float')) return { ok: false, motivo: 'A placa de vídeo deste aparelho não grava cor em ponto flutuante (EXT_color_buffer_float).' };
const j = i.getExtension('WEBGL_lose_context'); if (j) j.loseContext();
return { ok: true };
} catch (h) { return { ok: false, motivo: String(h && h.message || h) }; }
}
export const REVISAO_THREE = THREE.REVISION;
