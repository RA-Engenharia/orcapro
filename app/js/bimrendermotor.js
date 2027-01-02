/*RA:ddba6a68f3cefe97ff2bbe75f7a3b473:8dd9f482091fb474993ea99f4e66e945*/
import * as THREE from '../bim/vendor/jsm/pathtracer/three/three.module.js';
import { FullScreenQuad } from '../bim/vendor/jsm/pathtracer/three/Pass.js';
import { WebGLPathTracer, ShapedAreaLight, PhysicalSpotLight, DenoiseMaterial, PhysicalCamera } from '../bim/vendor/jsm/pathtracer/three-gpu-pathtracer.module.js';
import { pedirPacote, LUGARES } from './bimrenderpacote.js';
export class CompassoPlaca {
constructor(i, j) { this.gl = i && i.fenceSync ? i : null; this.agora = j || (() => performance.now()); this.voo = []; this.lote = 1; this.ms = 0; this.pesado = false; this.fim = 0; }
cabe() { return this.voo.length < 2; }
solta(i) {
const j = this.gl; let k = null; if (j) { k = j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE, 0); j.flush(); }
this.voo.push({ c:k, ate:i, t: this.agora(), lote: this.lote });
}
colher() {
const i = this.gl; let j = null;
while (this.voo.length) {
const k = this.voo[0]; if (k.c) { const n = i.clientWaitSync(k.c, 0, 0); if (n === i.TIMEOUT_EXPIRED) break; i.deleteSync(k.c); }
this.voo.shift(); j = k.ate; const l = this.agora(), m = l - Math.max(k.t, this.fim); this.fim = l; this.ms = m;
if (m < 25) this.lote = Math.min(64, k.lote * 2); else if (m > 45) { this.lote = Math.max(1, Math.floor(k.lote / 2)); if (k.lote === 1 && m > 120) this.pesado = true; } else this.lote = k.lote;
}
return j;
}
larga() { const i = this.gl; this.voo.forEach((j) => { if (j.c) i.deleteSync(j.c); }); this.voo = []; }
}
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
function e(i) {
return new THREE.ShaderMaterial({ side: THREE.DoubleSide, toneMapped: false, blending: THREE.NoBlending, vertexShader: 'varying vec3 vN; varying vec3 vP; void main(){ vN = mat3(modelMatrix) * normal; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
fragmentShader: 'varying vec3 vN; varying vec3 vP; void main(){ ' + (i === 'nor' ? 'vec3 n = normalize(vN); if (dot(n, cameraPosition - vP) < 0.0) n = -n; gl_FragColor = vec4(n, 1.0);' : 'gl_FragColor = vec4(vP, 1.0);') + ' }' });
}
function f(i) { return new THREE.Color().setRGB(i[0], i[1], i[2], THREE.LinearSRGBColorSpace); }
export function corRGBA(i) {
const j = i.length / 3, k = new Float32Array(j * 4);
for (let l = 0; l < j; l++) { k[l * 4] = i[l * 3]; k[l * 4 + 1] = i[l * 3 + 1]; k[l * 4 + 2] = i[l * 3 + 2]; k[l * 4 + 3] = 1; }
return k;
}
const g = () => { const i = globalThis.BimAgua; return i && i.glslCausticas && i.ondularTopo ? i : null; };
export const ALVO_CAUSTICA = 'color *= transmissionAttenuation( surfaceHit.dist, material.attenuationColor, material.attenuationDistance );';
export function injetarCausticas(i, j) {
if (!j || i.indexOf(ALVO_CAUSTICA) < 0) return i;
const k = i.indexOf('bool attenuateHit(');
if (k < 0) return i;
const l = ALVO_CAUSTICA + ' if ( abs( material.ior - 1.333 ) < 0.0005 && ray.direction.y > 0.05 && abs( surfaceHit.faceNormal.y ) > 0.9 ) color *= causticaAgua( ray.origin.xz, surfaceHit.dist * ray.direction.y );';
return i.slice(0, k) + j.glslCausticas('causticaAgua') + '\n' + i.slice(k).replace(ALVO_CAUSTICA, l);
}
const h = () => new Promise((i) => { let j = false; const k = () => { if (!j) { j = true; i(); } }; requestAnimationFrame(() => setTimeout(k, 0)); setTimeout(k, 200); });
export function compilarUmaVez(i, j) {
const k = i._pathTracer, l = i._lowResPathTracer; let m = 0;
if (!k || !k.compileMaterial || !k._primaryTarget) return false;
k.compileMaterial = () => {
const n = ++m;
return Promise.resolve().then(() => {
if (n !== m) return null;
k.material.onBeforeRender();
if (n !== m) return null;
const o = j.getRenderTarget();
j.setRenderTarget(k._primaryTarget);
try { return j.compileAsync(k._fsQuad._mesh); } finally { j.setRenderTarget(o); }
});
};
if (l) l.compileMaterial = () => Promise.resolve(null);
return true;
}
export class MotorRender {
constructor(i) {
this.canvas = i;
this.renderer = new THREE.WebGLRenderer({ canvas:i, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
this.renderer.outputColorSpace = THREE.SRGBColorSpace;
this.renderer.toneMapping = THREE.AgXToneMapping;
this.renderer.toneMappingExposure = 1;
this.pt = new WebGLPathTracer(this.renderer);
this.pt.renderToCanvas = false; this.pt.rasterizeScene = false;
this.pt.renderDelay = 0; this.pt.minSamples = 0; this.pt.fadeDuration = 0;
this.pt.filterGlossyFactor = 0.05;
try { const j = this.pt._pathTracer.material; j.fragmentShader = injetarCausticas(j.fragmentShader, g()); } catch (j) { }
compilarUmaVez(this.pt, this.renderer);
this.scene = new THREE.Scene();
this.camera = new THREE.PerspectiveCamera(50, 1, 0.05, 5000);
this.luzes = {}; this.sol = null; this.texturas = []; this._cacheTex = {};
this.qExpor = new FullScreenQuad(b());
this.qDenoise = new FullScreenQuad(new DenoiseMaterial({ map: null, sigma: 3, kSigma: 1.5, threshold: 0.12 }));
this.qSimples = new FullScreenQuad(new THREE.MeshBasicMaterial({ map: null }));
this.rtLinear = null;
this.exp = { auto: true, ev: 12, comp: 0, medido: false };
this.denoise = true; this.ativo = false; this.alvo = 256; this._raf = 0; this._t = [];
this.aoPerder = null; this._perdeu = () => { this.parar(); this.cancelar(); this._cenaPronta = false; if (this.aoPerder) { try { this.aoPerder(); } catch (j) { } } };
i.addEventListener('webglcontextlost', this._perdeu);
}
_textura(i, j) {
if (!i) return null;
if (!this._cacheTex[i]) {
const k = new THREE.Texture();
k.wrapS = k.wrapT = THREE.RepeatWrapping; k.colorSpace = j ? THREE.SRGBColorSpace : THREE.NoColorSpace;
this._pend.push(new THREE.ImageLoader().loadAsync(i).then((l) => { k.image = l; k.needsUpdate = true; }, () => { k.userData.erro = true; }));
this._cacheTex[i] = k; this.texturas.push(k);
}
return this._cacheTex[i];
}
_texDados(i, j, k, l) {
const m = new THREE.DataTexture(i, j, k, THREE.RGBAFormat, THREE.UnsignedByteType);
m.wrapS = m.wrapT = THREE.RepeatWrapping; m.colorSpace = l ? THREE.SRGBColorSpace : THREE.NoColorSpace;
m.magFilter = THREE.LinearFilter; m.minFilter = THREE.LinearMipmapLinearFilter; m.generateMipmaps = true; m.needsUpdate = true;
this.texturas.push(m);
return m;
}
_material(i) {
const j = new THREE.MeshPhysicalMaterial({
color: f(i.cor), roughness: i.rugosidade, metalness: i.metalicidade, ior: i.ior,
transmission: i.transmissao, thickness: i.espessuraVolume || 0,
clearcoat: i.clearcoat, clearcoatRoughness: i.clearcoatRugosidade,
sheen: i.sheen, sheenColor: f(i.sheenCor || [1, 1, 1]), sheenRoughness: i.sheenRugosidade,
side: THREE.DoubleSide, vertexColors: !!i.vertice
});
if (i.atenuacao && i.espessuraVolume > 0) { j.attenuationColor = f(i.atenuacao.cor); j.attenuationDistance = i.atenuacao.distancia; }
if (i.id === 'agua' && j.attenuationDistance < Infinity) j.attenuationDistance /= 2;
const k = i.textura;
if (k && k.tipo === 'cc0' && k.arquivos) {
const l = [1 / k.escala, 1 / (k.escala * (k.asp || 1))];
const m = (n) => { if (!n) return null; const o = n.clone(); o.repeat.set(l[0], l[1]); o.needsUpdate = true; this.texturas.push(o); return o; };
j.map = m(this._textura(k.arquivos.cor, true));
if (i.relevo > 0 && k.arquivos.normal) { j.normalMap = m(this._textura(k.arquivos.normal, false)); j.normalScale.set(i.relevo, i.relevo); }
if (k.tinta) j.color = f(k.tinta);
} else if (k && k.tipo === 'imagem' && k.imagem) {
const l = new THREE.Texture(k.imagem); l.colorSpace = THREE.SRGBColorSpace; l.wrapS = l.wrapT = THREE.RepeatWrapping;
l.repeat.set(k.repeat[0], k.repeat[1]); l.offset.set(k.offset[0], k.offset[1]); l.needsUpdate = true; this.texturas.push(l);
j.map = l;
} else if (k && k.tipo === 'rejunte' && k.mapas) {
const l = k.mapas, m = [1 / l.repeticao[0], 1 / l.repeticao[1]];
const n = this._texDados(l.cor, l.largura, l.altura, true), o = this._texDados(l.mascara, l.largura, l.altura, false), p = this._texDados(l.normal, l.largura, l.altura, false);
[n, o, p].forEach((q) => q.repeat.set(m[0], m[1]));
j.map = n; j.roughnessMap = o; j.roughness = 1; j.clearcoatMap = i.clearcoat > 0 ? o : null;
if (i.relevo > 0) { j.normalMap = p; j.normalScale.set(i.relevo * 2, i.relevo * 2); }
}
j.userData.id = i.id;
return j;
}
preparar(i, j) {
this.limparCena();
this._pend = [];
const k = this._tok = (this._tok || 0) + 1;
const l = this.scene;
const m = (i.materiais || []).map((p) => this._material(p)), n = [];
(i.grupos || []).forEach((p) => {
if (!p.pos || !p.pos.length) return;
const q = (i.materiais || [])[p.mat], r = q && q.id === 'agua' && !p.cor ? g() : null;
if (r) p = Object.assign({}, p, r.ondularTopo(p.pos, p.nor, p.uv, p.idx), { idx: null });
const s = new THREE.BufferGeometry();
s.setAttribute('position', new THREE.BufferAttribute(p.pos, 3));
s.setAttribute('normal', new THREE.BufferAttribute(p.nor, 3));
s.setAttribute('uv', new THREE.BufferAttribute(p.uv, 2));
if (p.cor) s.setAttribute('color', new THREE.BufferAttribute(corRGBA(p.cor), 4));
if (p.idx) s.setIndex(new THREE.BufferAttribute(p.idx, 1));
const t = new THREE.Mesh(s, m[p.mat] || m[0]);
t.userData.grupo = p.mat;
l.add(t);
n.push({ mat: m[p.mat] ? p.mat : 0, pos: p.pos, nor: p.nor, uv: p.uv, idx: p.idx, cor: p.cor ? s.attributes.color.array : null });
});
(i.luzes || []).forEach((p) => {
let q;
if (p.tipo === 'painel') {
q = new ShapedAreaLight(f(p.cor), p.intensidade, p.largura, p.profundidade);
q.isCircular = !!p.circular;
q.position.set(p.posicao[0], p.posicao[1], p.posicao[2]);
q.rotation.order = 'YXZ'; q.rotation.y = p.rotY || 0; q.rotation.x = p.rotX == null ? -Math.PI / 2 : p.rotX;
q.visibleToCameraRays = true;
} else if (p.tipo === 'spot') {
q = new PhysicalSpotLight(f(p.cor), p.intensidade, 0, p.angulo / 2 * Math.PI / 180, 0.3, 2);
q.radius = 0.03; q.position.set(p.posicao[0], p.posicao[1], p.posicao[2]);
const r = p.dir || [0, -1, 0];
q.target.position.set(p.posicao[0] + r[0], p.posicao[1] + r[1], p.posicao[2] + r[2]); l.add(q.target);
} else {
q = new THREE.PointLight(f(p.cor), p.intensidade, 0, 2);
q.position.set(p.posicao[0], p.posicao[1] - 0.05, p.posicao[2]);
}
q.visible = p.ligada !== false; q.userData.id = p.id; q.userData.base = p.intensidade;
this.luzes[p.id] = q; l.add(q);
});
if (i.sol && i.sol.lux > 0) {
const p = i.sol.direcao, q = new THREE.DirectionalLight(f(i.sol.cor), i.sol.lux);
q.position.set(p[0] * 1000, p[1] * 1000, p[2] * 1000); q.target.position.set(0, 0, 0);
l.add(q); l.add(q.target); this.sol = q;
}
if (i.ceu) {
const p = new THREE.DataTexture(i.ceu.dados, i.ceu.largura, i.ceu.altura, THREE.RGBAFormat, THREE.FloatType);
p.mapping = THREE.EquirectangularReflectionMapping; p.colorSpace = THREE.LinearSRGBColorSpace;
p.magFilter = THREE.LinearFilter; p.minFilter = THREE.LinearFilter; p.generateMipmaps = false; p.needsUpdate = true;
l.environment = p; l.background = p; this._ceu = p;
}
this.cenaInfo = { grupos: (i.grupos || []).length, luzes: (i.luzes || []).length, triangulos: (i.grupos || []).reduce((p, q) => p + (q.idx ? q.idx.length : q.pos.length / 3) / 3, 0), texturas: this.texturas.length };
if (j) this.camera = this.camera_(j.camera, j.w, j.h);
this.pt.scene = l; this.pt.setCamera(this.camera); this.pt.updateEnvironment();
try { this.pt._pathTracer.material.onBeforeRender(); } catch (p) { }
const o = this._pedido = pedirPacote(n);
return Promise.all([o.promessa].concat(this._pend)).then((p) => {
if (this._pedido === o) this._pedido = null;
if (k !== this._tok || !p[0]) return null;
let q = 0;
l.traverse((r) => { const s = r.material; if (!s) return; ["map", "normalMap"].forEach((t) => { if (s[t] && (s[t].userData.erro || !s[t].image)) { if (s[t].userData.erro) q++; s[t] = null; s.needsUpdate = true; } }); });
this.cenaInfo.texturasFalharam = q;
return this._ligarPacote(p[0], m, k);
});
}
_ligarPacote(i, j, k) {
const l = this.pt._pathTracer.material, m = Object.keys(LUGARES);
const n = (o) => {
if (k !== this._tok) return null;
if (o >= m.length) { const r = i.materiais.map((s) => j[s] || new THREE.MeshPhysicalMaterial()); return this._subirImagens(r, k).then((s) => (s ? this._ligarMateriais(r) : null)); }
const p = LUGARES[m[o]](l), q = i.texturas[m[o]]; i.texturas[m[o]] = null;
p.dispose(); Object.assign(p, q.campos);
p.image = { data: q.dados, width: q.largura, height: q.altura, depth: q.camadas }; p.needsUpdate = true;
this.renderer.initTexture(p);
p.image = { data: null, width: q.largura, height: q.altura, depth: q.camadas };
return h().then(() => n(o + 1));
};
return Promise.resolve(n(0));
}
_subirImagens(i, j) {
const k = new Set(), l = [];
i.forEach((o) => { for (const p in o) { const q = o[p]; if (!q || !q.isTexture) continue; const r = q.source.uuid + ':' + q.colorSpace; if (!k.has(r)) { k.add(r); l.push(q); } } });
let m = 0;
const n = () => {
if (j !== this._tok) return Promise.resolve(false);
const o = performance.now(), p = m ? Math.min(200, Math.max(12, o - m)) : 12;
while (l.length && performance.now() - o < p) this.renderer.initTexture(l.shift());
m = performance.now();
return l.length ? h().then(n) : Promise.resolve(true);
};
return n();
}
_ligarMateriais(i) {
this.pt._updateFromResults(this.scene, this.camera, { materials: i, geometry: null, bvh: null, bvhChanged: false, needsMaterialIndexUpdate: false });
this._cenaPronta = true;
return this.cenaInfo;
}
montarAosPoucos() { return Promise.resolve(!!this._cenaPronta); }
camera_(i, j, k) {
let l;
if (i.tipo === 'ortogonal') {
l = new THREE.OrthographicCamera(i.esquerda, i.direita, i.topo, i.base, i.near, i.far);
const m = j / k, n = (i.topo - i.base) / (i.zoom || 1), o = n * m, p = (i.esquerda + i.direita) / 2 / (i.zoom || 1), q = (i.topo + i.base) / 2 / (i.zoom || 1);
l.left = p - o / 2; l.right = p + o / 2; l.top = q + n / 2; l.bottom = q - n / 2;
} else {
l = new PhysicalCamera(i.fov || 50, j / k, Math.max(0.02, i.near || 0.1), i.far || 5000);
if (i.dof && i.dof.ligado) { l.focusDistance = i.dof.distancia; l.fStop = i.dof.fStop; l.apertureBlades = 6; } else { l.bokehSize = 0; }
}
l.position.set(i.pos[0], i.pos[1], i.pos[2]);
l.quaternion.set(i.quat[0], i.quat[1], i.quat[2], i.quat[3]);
l.updateProjectionMatrix(); l.updateMatrixWorld();
return l;
}
iniciar(i, j) {
this.parar();
const k = i.w, l = i.h;
this.renderer.setPixelRatio(1);
this.renderer.setSize(k, l, false);
this.renderer.toneMapping = a[i.tom] || THREE.AgXToneMapping;
this.camera = this.camera_(i.camera, k, l);
this.pt.bounces = i.quiques; this.pt.transmissiveBounces = Math.max(6, i.quiques);
const m = k * l, n = m > 4e6 ? 4 : (m > 1.5e6 ? 3 : (m > 6e5 ? 2 : 1));
this.pt.tiles.set(n, n);
if (!this._cenaPronta) throw new Error('a cena da foto ainda não está pronta');
this.pt.setCamera(this.camera); this.pt.updateLights();
if (this._limpo) { this._limpo.dispose(); this._limpo = null; }
this.alvo = i.amostras; this.denoise = i.denoise !== false;
this.exp = { auto: i.ev == null, ev: i.ev == null ? 12 : i.ev, comp: i.comp || 0, medido: i.ev != null };
const o = i.wb || [1, 0, 0, 0, 1, 0, 0, 0, 1];
this.qExpor.material.uniforms.wb.value.set(o[0], o[1], o[2], o[3], o[4], o[5], o[6], o[7], o[8]);
this.qExpor.material.uniforms.janIni.value = i.janela ? i.janela.ini : 0; this.qExpor.material.uniforms.janTeto.value = i.janela ? i.janela.teto : 0;
if (this.rtLinear) this.rtLinear.dispose();
this.rtLinear = new THREE.WebGLRenderTarget(k, l, { type: THREE.HalfFloatType, colorSpace: THREE.LinearSRGBColorSpace, depthBuffer: false });
this.ativo = true; this._t = []; this._ultimo = { s: 0, t: performance.now() }; this.inicio = performance.now();
this.aoProgresso = j || null;
this.pt.reset();
this._laco();
}
_laco() {
const i = this._compasso = new CompassoPlaca(this.renderer.getContext()), j = this.pt; this._feitas = Math.floor(j.samples); this._ultimo = { s: this._feitas, t: performance.now() };
const k = () => { if (this.aoProgresso) { try { this.aoProgresso(this.progresso()); } catch (m) { } } };
const l = () => {
if (!this.ativo) return;
if (!this.canvas.isConnected) { this.parar(); k(); return; }
const m = i.colher(); if (m != null) { this._feitas = m; this._medir(); }
if (j.isCompiling) { j.renderSample(); k(); this._raf = requestAnimationFrame(l); return; }
let n = false; const o = j.samples;
if (j.samples < this.alvo && i.cabe()) {
for (let p = 0; p < i.lote && j.samples < this.alvo; p++) j.renderSample();
if (i.pesado && j.tiles.x < 8) { const p = Math.min(8, j.tiles.x * 2); j.tiles.set(p, p); i.pesado = false; }
n = j.samples !== o;
}
if (m != null && this.exp.auto && !this.exp.medido && this._feitas >= 4) this.medirExposicao();
if (n) { this.desenhar(); i.solta(j.samples); }
k();
if (this._feitas >= this.alvo) { this.ativo = false; if (this.exp.auto && !this.exp.medido) this.medirExposicao(); this.desenhar(); k(); return; }
this._raf = requestAnimationFrame(l);
};
this._raf = requestAnimationFrame(l);
}
aquecer(i) {
this.parar();
this.renderer.setPixelRatio(1); this.renderer.setSize(64, 36, false);
this.camera = this.camera_(i.camera, 64, 36);
this.pt.bounces = i.quiques; this.pt.transmissiveBounces = Math.max(6, i.quiques); this.pt.tiles.set(1, 1);
if (!this._cenaPronta) return;
this.pt.setCamera(this.camera);
this._aquecendo = true; const j = performance.now();
const k = () => {
if (!this._aquecendo) return;
this.pt.renderSample();
if (this.pt.samples >= 1 && !this.pt.isCompiling) { this._aquecendo = false; this.aquecido = performance.now() - j; return; }
this._rafA = requestAnimationFrame(k);
};
this._rafA = requestAnimationFrame(k);
}
_medir() {
const i = this._feitas, j = performance.now();
if (i > this._ultimo.s + 0.999) {
this._t.push((j - this._ultimo.t) / (i - this._ultimo.s));
if (this._t.length > 12) this._t.shift();
this._ultimo = { s:i, t:j };
}
}
msPorAmostra() { if (!this._t.length) return NaN; const i = this._t.slice().sort((j, k) => j - k); return i[Math.floor(i.length / 2)]; }
progresso() {
return { amostras: Math.floor(this._feitas || 0), alvo: this.alvo, compilando: !!this.pt.isCompiling, msPorAmostra: this.msPorAmostra(),
decorrido: performance.now() - this.inicio, ev: this.exp.ev, evAuto: this.exp.auto, pronto: (this._feitas || 0) >= this.alvo, ativo: this.ativo };
}
parar() { this.ativo = false; if (this._compasso) this._compasso.larga(); if (this._raf) cancelAnimationFrame(this._raf); this._raf = 0; this._aquecendo = false; if (this._rafA) cancelAnimationFrame(this._rafA); this._rafA = 0; }
continuar(i) { if (this.ativo || !this._cenaPronta) return; this.alvo = Math.max(this.alvo, Math.floor(this.pt.samples) + (i || 0)); this.ativo = true; this._laco(); }
medirExposicao() {
const i = this.pt.target, j = i.width, k = i.height, l = new Float32Array(j * k * 4);
try { this.renderer.readRenderTargetPixels(i, 0, 0, j, k, l); } catch (q) { return; }
let m = 0, n = 0;
const o = Math.max(1, Math.floor(j * k / 40000)) * 4;
for (let q = 0; q < l.length; q += o) {
const r = l[q + 3] || 1, s = (0.2126 * l[q] + 0.7152 * l[q + 1] + 0.0722 * l[q + 2]) / r;
if (!(s >= 0) || !isFinite(s)) continue;
m += Math.log(1e-4 + s); n++;
}
if (!n) return;
const p = Math.exp(m / n);
this.exp.ev = Math.log2(Math.max(p, 1e-6) * 100 / 12.5);
this.exp.medido = true;
}
definirExposicao(i, j) { if (i == null) { this.exp.auto = true; this.exp.medido = false; } else { this.exp.auto = false; this.exp.ev = i; this.exp.medido = true; } if (j != null) this.exp.comp = j; this.desenhar(); }
definirTom(i) { this.renderer.toneMapping = a[i] || THREE.AgXToneMapping; this.desenhar(); }
definirDenoise(i) { this.denoise = !!i; this.desenhar(); }
definirBalanco(i) { this.qExpor.material.uniforms.wb.value.set(i[0], i[1], i[2], i[3], i[4], i[5], i[6], i[7], i[8]); this.desenhar(); }
evEfetivo() { return this.exp.ev - (this.exp.comp || 0); }
desenhar() {
if (!this.rtLinear || !this.pt.samples) return;
const i = this.renderer, j = this.qExpor.material;
j.uniforms.map.value = this._limpo || this.pt.target.texture;
j.uniforms.exposicao.value = 1 / (1.2 * Math.pow(2, this.evEfetivo()));
i.setRenderTarget(this.rtLinear); this.qExpor.render(i); i.setRenderTarget(null);
if (this.denoise && this.pt.samples >= 2) { const k = this.pt.samples; this.qDenoise.material.threshold = Math.min(0.3, Math.max(0.04, 0.5 * Math.sqrt(32 / k)));
this.qDenoise.material.map = this.rtLinear.texture; this.qDenoise.material.uniforms.map.value = this.rtLinear.texture; this.qDenoise.render(i); }
else { this.qSimples.material.map = this.rtLinear.texture; this.qSimples.material.needsUpdate = true; this.qSimples.render(i); }
}
luzesLigadas(i) {
Object.keys(this.luzes).forEach((j) => { if (Object.prototype.hasOwnProperty.call(i, j)) this.luzes[j].visible = !!i[j]; });
if (this._cenaPronta) { this.pt.updateLights(); this.pt.reset(); }
}
luz() { const i = this.pt.target, j = new Float32Array(i.width * i.height * 4); this.renderer.readRenderTargetPixels(i, 0, 0, i.width, i.height, j); return { px:j, w: i.width, h: i.height }; }
trocarLuz(i, j, k) { if (this._limpo) this._limpo.dispose(); this._limpo = null; if (i) { const l = this._limpo = new THREE.DataTexture(i, j, k, THREE.RGBAFormat, THREE.FloatType); l.needsUpdate = true; } this.desenhar(); }
suavizar(i, j, k) {
const l = this.renderer, m = this.scene, n = this.camera, o = (B, C) => new THREE.WebGLRenderTarget(j, k, Object.assign({ type: B, colorSpace: THREE.LinearSRGBColorSpace, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }, C || {}));
const p = o(THREE.HalfFloatType, { samples: 4 }), q = o(THREE.HalfFloatType), r = o(THREE.FloatType), s = [o(THREE.FloatType, { depthBuffer: false }), o(THREE.FloatType, { depthBuffer: false })], t = [p, q, r, s[0], s[1]];
const u = m.background, v = m.environment, w = [], x = [], y = l.toneMapping, z = new THREE.Color(), A = l.getClearAlpha(); l.getClearColor(z);
try {
l.toneMapping = THREE.NoToneMapping; m.background = null; m.environment = null;
m.traverse((J) => { if (!J.isMesh) return; const K = J.material; x.push([J, K]); if (K.transmission > 0.3 || (K.transparent && K.opacity < 0.6)) { if (J.visible) { w.push(J); J.visible = false; } } });
const B = { nor: e('nor'), pon: e('pon') }; t.push(B.nor, B.pon);
l.setClearColor(0x000000, 0);
[['nor', q], ['pon', r]].forEach((J) => { m.overrideMaterial = B[J[0]]; l.setRenderTarget(J[1]); l.clear(); l.render(m, n); }); m.overrideMaterial = null;
const C = new Map(); x.forEach((J) => { const K = J[1]; if (!C.has(K)) { const L = new THREE.MeshBasicMaterial({ color: K.color, map: K.map, vertexColors: K.vertexColors, side: THREE.DoubleSide, toneMapped: false }); C.set(K, L); t.push(L); } J[0].material = C.get(K); });
l.setClearColor(0xffffff, 1); l.setRenderTarget(p); l.clear(); l.render(m, n);
const D = new Float32Array(j * k * 4), E = new Float32Array(j * k * 4); { const J = o(THREE.FloatType, { depthBuffer: false }); t.push(J); const K = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { m: { value: p.texture } }, vertexShader: c, fragmentShader: 'uniform sampler2D m; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(m, vUv).rgb, 1.0); }', toneMapped: false, depthTest: false, depthWrite: false, blending: THREE.NoBlending })); l.setRenderTarget(J); K.render(l); l.readRenderTargetPixels(J, 0, 0, j, k, D); K.material.dispose(); K.dispose(); }
for (let J = 0; J < i.length; J++) { if ((J & 3) === 3) { E[J] = 1; continue; } const K = Math.max(D[J], 0.04); D[J] = K; E[J] = i[J] / K; }
const F = new THREE.DataTexture(E, j, k, THREE.RGBAFormat, THREE.FloatType); F.needsUpdate = true; t.push(F);
const G = new FullScreenQuad(d()), H = G.material.uniforms; H.nor.value = q.texture; H.pon.value = r.texture; H.olho.value.copy(n.position); let I = F;
for (let J = 0; J < 5; J++) { H.luz.value = I; H.passo.value = 1 << J; H.sigma.value = [2, 1.1, 0.7, 0.5, 0.35][J]; l.setRenderTarget(s[J & 1]); G.render(l); I = s[J & 1].texture; }
l.readRenderTargetPixels(s[0], 0, 0, j, k, E); G.material.dispose(); G.dispose(); for (let J = 0; J < E.length; J++) E[J] = (J & 3) === 3 ? 1 : E[J] * D[J]; return E;
} finally { x.forEach((B) => { B[0].material = B[1]; }); w.forEach((B) => { B.visible = true; }); m.overrideMaterial = null; m.background = u; m.environment = v; l.toneMapping = y; l.setClearColor(z, A); l.setRenderTarget(null); t.forEach((B) => B.dispose()); }
}
imagem(i) { this.desenhar(); return this.canvas.toDataURL(i || 'image/png'); }
pixel(i, j) {
this.desenhar();
const k = this.renderer.getContext(), l = this.canvas.width, m = this.canvas.height;
const n = Math.max(0, Math.min(l - 1, Math.round(i * (l - 1)))), o = Math.max(0, Math.min(m - 1, Math.round((1 - j) * (m - 1))));
const p = new Uint8Array(4); k.readPixels(n, o, 1, 1, k.RGBA, k.UNSIGNED_BYTE, p);
return [p[0], p[1], p[2]];
}
radiancia(i, j, k) {
const l = this.pt.target, m = l.width, n = l.height, o = Math.max(0, k | 0);
i = Math.max(0, Math.min(1, i)); j = Math.max(0, Math.min(1, j));
const p = Math.max(0, Math.min(m - 1, Math.round(i * (m - 1)) - o)), q = Math.max(0, Math.min(n - 1, Math.round((1 - j) * (n - 1)) - o)), r = Math.max(1, Math.min(m - p, 2 * o + 1)), s = Math.max(1, Math.min(n - q, 2 * o + 1));
const t = new Float32Array(r * s * 4); this.renderer.readRenderTargetPixels(l, p, q, r, s, t);
const u = [0, 0, 0]; let v = 0;
for (let w = 0; w < t.length; w += 4) { const x = t[w + 3] || 1; u[0] += t[w] / x; u[1] += t[w + 1] / x; u[2] += t[w + 2] / x; v++; }
return u.map((w) => w / Math.max(1, v));
}
cancelar() { this._tok = (this._tok || 0) + 1; if (this._pedido) { this._pedido.cancela(); this._pedido = null; } }
limparCena() {
this.parar(); this.cancelar();
const i = this.scene;
i.traverse((j) => { if (j.geometry) j.geometry.dispose(); if (j.material) j.material.dispose(); });
i.clear(); this.luzes = {}; this.sol = null;
this.texturas.forEach((j) => j.dispose()); this.texturas = []; this._cacheTex = {};
if (this._ceu) { this._ceu.dispose(); this._ceu = null; }
i.environment = null; i.background = null;
this._cenaPronta = false;
}
descartar() {
this.canvas.removeEventListener('webglcontextlost', this._perdeu);
this.limparCena();
try { this.pt.dispose(); } catch (i) { }
if (this.rtLinear) this.rtLinear.dispose();
try { this.renderer.dispose(); this.renderer.forceContextLoss(); } catch (i) { }
}
}
export function suportado() {
try {
const i = document.createElement('canvas'), j = i.getContext('webgl2');
if (!j) return { ok: false, motivo: 'Este navegador não tem WebGL 2.' };
if (!j.getExtension('EXT_color_buffer_float')) return { ok: false, motivo: 'A placa de vídeo deste aparelho não grava cor em ponto flutuante (EXT_color_buffer_float).' };
const k = j.getExtension('WEBGL_lose_context'); if (k) k.loseContext();
return { ok: true };
} catch (i) { return { ok: false, motivo: String(i && i.message || i) }; }
}
export const REVISAO_THREE = THREE.REVISION;
