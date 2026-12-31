/*RA:c90f7f619515093dd02acb85190170ec:921bb032319a14686cf0d1fd8adcafbb*/
import * as CORE from '../bim/vendor/jsm/pathtracer/three/three.core.js';
import * as GPU from '../bim/vendor/jsm/pathtracer/three/three.webgpu.js';
import {
reflector, uniform, float, vec2, vec3, vec4, attribute, texture, uv, positionWorld, normalWorld, mix, smoothstep, clamp, step, max, min,
normalize, sin, cos, transformNormalToView, mx_fractal_noise_float, dot, abs, pow, length, cameraPosition, exp, instanceIndex, positionGeometry, positionLocal
} from '../bim/vendor/jsm/pathtracer/three/three.tsl.js';
const a = Object.assign({}, CORE, GPU);
const b = { grama: 3.0, terra: 2.2, cascalho: 1.4, asfalto: 3.5 };
const c = { grama: [0.20, 0.30, 0.09], terra: [0.30, 0.20, 0.12], cascalho: [0.38, 0.36, 0.32], asfalto: [0.10, 0.10, 0.11] };
function d() { return typeof window !== 'undefined' ? window.InfCena : null; }
export class InfraCena {
constructor(e) {
this.vivo = e; this.grupo = new a.Group(); this.grupo.name = 'infra-cena'; this.grupo.userData.infra = true;
this.uT = uniform(0); this.uFoto = uniform(0); this.uCurvas = uniform(1); this.uOndas = uniform(1); this.uEspOn = uniform(0); this.uCeu = uniform(new a.Color(0.45, 0.58, 0.72));
this.recursos = []; this.dados = null; this.info = null; this.ativo = false;
this.plantios = []; this.cfg = { curvas: true, passoCurvas: 0, foto: true }; this._arv = [];
this.malhas = {};
}
_guardar(e) { this.recursos.push(e); return e; }
_nivel() { const e = this.vivo.qual; return String((e && e.nome) || (e && e.id) || '').toLowerCase().replace(/[^a-z]/g, '') || this._nivelPorObjeto(); }
_nivelPorObjeto() { return this.vivo.o && this.vivo.o.qualidade ? String(this.vivo.o.qualidade) : 'alta'; }
_origem() { const e = this.vivo._origemCena; return e && e.length >= 3 ? e : [0, 0, 0]; }
async _urlTex(e, f) {
const g = 'img/texturas2k/' + e + '/cor.jpg', h = new URL('../img/texturas/' + e + '/cor.jpg', import.meta.url).href;
if (f === 'leve') return { url: h, k: 1 };
try {
const i = await import('./bimpesado.js');
let j = await i.disponiveis([g]);
if (!j.urls[g] && j.faltam && j.faltam.length) { try { await Promise.race([i.baixar([g], { aviso: false }), new Promise((k) => setTimeout(k, 4000))]); } catch (k) { } j = await i.disponiveis([g]); }
if (j.urls[g]) return { url: j.urls[g], k: 2 };
} catch (i) { }
return { url: h, k: 1 };
}
async _carregarTex(e, f) {
const g = new a.Texture(); g.wrapS = g.wrapT = a.RepeatWrapping; g.colorSpace = f ? a.SRGBColorSpace : a.NoColorSpace; g.anisotropy = this.vivo.aniso || 8;
try { const h = await new a.ImageLoader().loadAsync(e); g.image = h; g.needsUpdate = true; return this._guardar(g); } catch (h) { g.dispose(); return null; }
}
async montar(e) {
e = e || {}; const f = this.vivo, g = d(); if (!g) return { ok: false, motivo: 'js/infcena.js não carregou' };
const h = performance.now(), i = e.nivel || this._nivel(), j = this._origem();
const k = g.dadosCena({ origem: j, nivel: i, plantios: this.plantios, vias: e.vias, lagos: e.lagos, cortes: e.cortes, passoCurvas: this.cfg.passoCurvas, semFoto: false });
if (!k || !k.ok) { this.info = { ok: false, motivo: k && k.motivo || 'a obra não tem superfície da infraestrutura' }; return this.info; }
this.dados = k; this.ativo = true; this.nivel = i;
const l = f.scene, m = k.perfil;
l.fog = new a.FogExp2(0xffffff, m.moldura >= 1800 ? 0.0007 : (m.moldura >= 1200 ? 0.0010 : 0.0016));
const n = new a.Box3(new a.Vector3(k.caixa.x0 - j[0], k.caixa.zmin - j[1], k.caixa.z0 - j[2]), new a.Vector3(k.caixa.x1 - j[0], k.caixa.zmax - j[1] + 12, k.caixa.z1 - j[2]));
f.caixa = f.caixa && !f.caixa.isEmpty() ? f.caixa.union(n) : n;
if (!f.caixaCasa || f.caixaCasa.isEmpty() || f.caixaCasa === f.caixa) f.caixaCasa = n.clone();
const o = ['grama', 'terra', 'cascalho', 'asfalto'], p = {}, q = {}; let r = 0;
await Promise.all(o.map(async (C) => { const D = await this._urlTex(C, i); p[C] = await this._carregarTex(D.url, true); if (p[C] && D.k === 2) r++; }));
await Promise.all(['grama', 'terra'].map(async (C) => { q[C] = await this._carregarTex(new URL('../img/texturas/' + C + '/normal.jpg', import.meta.url).href, false); }));
let s = null;
if (k.foto && k.foto.canvas) {
const C = new a.CanvasTexture(k.foto.canvas); C.colorSpace = a.SRGBColorSpace; C.anisotropy = Math.min(m.aniso, f.aniso || 8); C.wrapS = C.wrapT = a.ClampToEdgeWrapping; C.needsUpdate = true;
s = this._guardar(C);
}
this.uFoto.value = s && this.cfg.foto ? 1 : 0;
const t = this._materialTerreno(p, s, q); this._guardar(t);
const u = k.malha, v = this._guardar(new a.BufferGeometry());
v.setAttribute('position', new a.BufferAttribute(u.pos, 3)); v.setAttribute('normal', new a.BufferAttribute(u.nor, 3));
v.setAttribute('uv', new a.BufferAttribute(u.uv || new Float32Array(u.n * 2), 2));
v.setAttribute('aCls', new a.BufferAttribute(u.cls, 4)); v.setAttribute('aUmid', new a.BufferAttribute(u.umid, 1));
v.setIndex(new a.BufferAttribute(u.idx, 1)); v.computeBoundingBox(); v.computeBoundingSphere();
const w = new a.Mesh(v, t); w.name = 'infra-terreno'; w.userData.infra = true; w.castShadow = true; w.receiveShadow = true; w.frustumCulled = false;
this.grupo.add(w); this.malhas.terreno = w;
const x = k.moldura, y = this._guardar(new a.BufferGeometry());
y.setAttribute('position', new a.BufferAttribute(x.pos, 3)); y.setAttribute('normal', new a.BufferAttribute(x.nor, 3));
const z = new Float32Array(x.n * 2).fill(-5); y.setAttribute('uv', new a.BufferAttribute(z, 2));
const A = new Float32Array(x.n * 4); for (let C = 0; C < x.n; C++) A[C * 4] = 1;
y.setAttribute('aCls', new a.BufferAttribute(A, 4)); y.setAttribute('aUmid', new a.BufferAttribute(new Float32Array(x.n), 1));
y.setIndex(new a.BufferAttribute(x.idx, 1));
const B = new a.Mesh(y, t); B.name = 'infra-moldura'; B.userData.infra = true; B.castShadow = false; B.receiveShadow = true; B.frustumCulled = false; B.raycast = () => {}; B.layers.set(2); f.camera.layers.enable(2);
this.grupo.add(B); this.malhas.moldura = B;
this._montarCurvas(k);
this._montarAgua(k);
if ((k.laminas || []).some((C) => C.tipo === 'lago') && f.reflexo) this._montarProxyEspelho(k);
this._montarTufos(k);
f.scene.add(this.grupo);
this.info = { ok: true, nivel:i, ms: Math.round(performance.now() - h), terreno: { celulas: u.n, triangulos: u.tris, passo: k.G.dx, foto: !!s, texturas2k: r }, moldura: x.idx.length / 3,
curvas: k.curvas ? { finas: k.curvas.nFinas, mestras: k.curvas.nMestras, passo: k.curvas.passo } : null, laminas: k.laminas.map((C) => ({ tipo: C.tipo, area: Math.round(C.area), volume: Math.round(C.volume), pMax: +C.pMax.toFixed(2) })),
local: k.local, ausentes: k.ausentes, caixa: k.caixa };
f.mexeu(); return this.info;
}
_materialTerreno(e, f, g) {
g = g || {};
const h = this.vivo, i = h._material({ id: 'infra-terreno', cor: [1, 1, 1], rugosidade: 0.94, metalicidade: 0, ior: 1.45 });
const j = attribute('aCls', 'vec4'), k = attribute('aUmid', 'float'), l = positionWorld.xz, m = normalWorld.y;
const n = (L, M) => mx_fractal_noise_float(l.mul(L), M || 3, 2.0, 0.5).mul(0.5).add(0.5);
const o = n(0.037), p = mx_fractal_noise_float(l.mul(0.31), 2, 2.0, 0.5).mul(0.5).add(0.5);
const q = n(0.021), r = n(0.047), s = n(0.0105), t = n(0.09, 2), u = n(0.033);
const v = vec3(0.2126, 0.7152, 0.0722), w = { grama: 0.197, terra: 0.137, cascalho: 0.682, asfalto: 0.085 };
const x = (L, M) => {
const N = e[L]; if (!N) return float(1);
const O = dot(texture(N, l.div(M)).rgb, v), P = dot(texture(N, vec2(l.y, l.x).div(M * 4.3).add(vec2(0.37, 0.11))).rgb, v);
return mix(mix(O, P.mul(1.05), smoothstep(0.3, 0.7, o)).div(w[L]), float(1), 0.35).max(0.25);
};
const y = (L, M, N) => vec3(L, M, N);
let z = mix(mix(y(0.066, 0.082, 0.047), y(0.092, 0.108, 0.056), smoothstep(0.34, 0.62, q)), y(0.120, 0.130, 0.064), smoothstep(0.42, 0.64, r).mul(0.7));
z = mix(z, y(0.215, 0.180, 0.100), smoothstep(0.58, 0.72, s).mul(0.6));
const A = z.mul(mix(0.9, 1.1, t)).mul(x('grama', b.grama));
const B = mix(y(0.205, 0.145, 0.092), y(0.300, 0.250, 0.180), smoothstep(0.4, 0.62, r)).mul(x('terra', b.terra)).mul(mix(0.85, 1.12, o));
const C = y(0.300, 0.282, 0.248).mul(x('cascalho', b.cascalho)).mul(mix(0.85, 1.1, o));
const D = e.asfalto ? texture(e.asfalto, l.div(b.asfalto)).rgb : y(0.09, 0.09, 0.1);
const E = float(1).sub(smoothstep(0.80, 0.93, m)), F = float(1).sub(smoothstep(0.60, 0.76, m));
const G = smoothstep(0.64, 0.72, u).mul(0.55).mul(float(1).sub(F));
const H = clamp(j.y.add(E.mul(0.9)).add(G), 0, 1), I = clamp(j.z.add(F.mul(0.85)), 0, 1);
const J = mix(mix(mix(A, B, H), C, I), D, j.w);
let K = J;
if (f) {
const L = uv(), M = step(0, L.x).mul(step(L.x, 1)).mul(step(0, L.y)).mul(step(L.y, 1));
const N = texture(f, L).rgb.mul(0.92), O = mix(0.82, 1.22, p).mul(mix(0.9, 1.1, o));
const P = float(1).sub(smoothstep(8.0, 60.0, length(positionWorld.sub(cameraPosition))));
const Q = N.mul(mix(float(1), O, P.mul(0.9)));
const R = mix(Q, B.mul(0.9), j.y.mul(0.5)); const S = mix(R, C, j.z); const T = mix(S, D, j.w);
K = mix(J, mix(J, T, M), this.uFoto);
}
i.colorNode = K.mul(mix(float(1), float(0.5), k));
if (g.grama || g.terra) {
const L = length(positionWorld.sub(cameraPosition)), M = float(1).sub(smoothstep(30.0, 140.0, L)).mul(0.62);
const N = (P, Q) => { const R = g[P] || g.grama || g.terra, S = texture(R, l.div(Q)).rgb.mul(2).sub(1), T = texture(R, vec2(l.y, l.x).div(Q * 4.3).add(vec2(0.21, 0.63))).rgb.mul(2).sub(1); return mix(S, T, 0.4); };
const O = mix(N('grama', b.grama), N('terra', b.terra), H);
i.normalNode = transformNormalToView(normalize(normalWorld.add(vec3(O.x, 0, O.y).mul(M))));
}
i.userData.infra = true;
return i;
}
_montarCurvas(e) {
const f = e.curvas; if (!f) return;
const g = (h, i, j, k) => {
if (!h.length) return null;
const l = this._guardar(new a.BufferGeometry()); l.setAttribute('position', new a.BufferAttribute(h, 3));
const m = this._guardar(new a.LineBasicNodeMaterial({ color: i, transparent: true, opacity: 1, depthWrite: false }));
m.opacityNode = float(j).mul(float(1).sub(smoothstep(110.0, 620.0, length(positionWorld.sub(cameraPosition)))));
const n = new a.LineSegments(l, m); n.name = k; n.userData.infra = true; n.frustumCulled = false; n.raycast = () => {}; n.renderOrder = 5;
this.grupo.add(n); return n;
};
this.malhas.curvasFinas = g(f.finas, 0x2c2c26, 0.30, 'infra-curvas-finas');
this.malhas.curvasMestras = g(f.mestras, 0x1c1c18, 0.52, 'infra-curvas-mestras');
this._curvasVisiveis();
}
_curvasVisiveis() { ['curvasFinas', 'curvasMestras'].forEach((e) => { if (this.malhas[e]) this.malhas[e].visible = !!this.cfg.curvas; }); }
_materialAgua(e) {
const f = new a.MeshBasicNodeMaterial({ transparent: true, depthWrite: false });
const g = attribute('aProf', 'float'), h = this.uT, i = this.uOndas, j = positionWorld;
const k = [[3.6, 0.040, 20], [1.9, 0.030, 63], [0.95, 0.014, 112], [0.62, 0.006, 171], [5.5, 0.032, 300]];
let l = float(0), m = float(0);
k.forEach(([y, z, A]) => {
const B = (2 * Math.PI) / y, C = Math.sqrt(9.81 * B) * 0.55, D = A * Math.PI / 180, E = Math.cos(D), F = Math.sin(D);
const G = float(z * B).mul(cos(j.x.mul(E * B).add(j.z.mul(F * B)).sub(h.mul(C))));
l = l.add(G.mul(E)); m = m.add(G.mul(F));
});
const n = l.negate().mul(i).mul(0.5), o = m.negate().mul(i).mul(0.5);
const p = normalize(vec3(n, 1, o));
const q = normalize(cameraPosition.sub(j)), r = clamp(dot(q, p), 0, 1), s = float(0.02).add(float(0.98).mul(pow(float(1).sub(r), 5.0)));
const t = smoothstep(0.0, 1.7, g);
const u = mix(vec3(0.150, 0.250, 0.170), vec3(0.012, 0.050, 0.100), t);
let v = this.uCeu;
if (e) { e.uvNode = e.uvNode.add(vec2(n, o).mul(0.25)); v = mix(this.uCeu, e.rgb, this.uEspOn); }
const w = clamp(s.mul(1.1).add(0.03), 0, 1);
f.colorNode = mix(u, v, w);
const x = mix(float(0.40), float(0.97), smoothstep(0.05, 1.3, g)).mul(smoothstep(0.0, 0.10, g));
f.opacityNode = clamp(x.add(w.mul(0.7)), 0, 0.98).mul(smoothstep(0.0, 0.10, g));
f.userData.infra = true;
return f;
}
_montarAgua(e) {
const f = d(), g = e.laminas || []; if (!g.length) return;
const h = this._guardar(this._materialAgua(null));
g.forEach((i, j) => {
const k = f.malhaLamina(i); if (!k.tris) return;
const l = this._guardar(new a.BufferGeometry()); l.setAttribute('position', new a.BufferAttribute(k.pos, 3));
const m = new Float32Array(k.n * 3); for (let p = 1; p < m.length; p += 3) m[p] = 1;
l.setAttribute('normal', new a.BufferAttribute(m, 3)); l.setAttribute('uv', new a.BufferAttribute(new Float32Array(k.n * 2), 2));
l.setAttribute('aProf', new a.BufferAttribute(k.prof, 1)); l.setIndex(new a.BufferAttribute(k.idx, 1)); l.computeBoundingSphere(); l.computeBoundingBox();
let n = h;
if (i.tipo === 'lago' && this.vivo.reflexo) { try { n = this._guardar(this._materialLago(i, l)); } catch (p) { n = h; try { console.warn('infra (espelho do lago):', p); } catch (q) { } } }
const o = new a.Mesh(l, n); o.name = 'infra-agua-' + i.tipo + '-' + j; o.userData.infra = true; o.castShadow = false; o.receiveShadow = false; o.frustumCulled = false; o.raycast = () => {}; o.renderOrder = 8;
this.grupo.add(o); (this.malhas.aguas = this.malhas.aguas || []).push(o);
});
}
_materialLago(e, f) {
const g = this.vivo;
const h = reflector({ resolutionScale: this._nivel() === 'ultra' ? 0.5 : 0.4, generateMipmaps: false, bounces: false });
h.target.position.set(e.x0 + (e.nx - 1) * e.dx / 2, e.nivel, e.z0 + (e.nz - 1) * e.dx / 2);
h.target.quaternion.setFromUnitVectors(new a.Vector3(0, 0, 1), new a.Vector3(0, 1, 0)); h.target.updateMatrixWorld();
h.target.userData.infra = true; this.grupo.add(h.target);
const i = this._materialAgua(h);
const j = f.boundingBox.clone().expandByScalar(0.4); g.reflexo.limitar(h, j);
const k = h.reflector, l = k.updateBefore, m = this, n = h.target.position.x, o = h.target.position.z, p = h.target.position.y;
k.updateBefore = function (q) {
const r = q && q.camera;
if (r) {
const s = Math.hypot(r.position.x - n, r.position.z - o), t = r.position.y - p;
if (s > 150 || t > 1.3 * Math.max(s, 20)) { m.uEspOn.value = 0; m._espelhoPulado = (m._espelhoPulado | 0) + 1; return; }
try { k.getVirtualCamera(r).layers.set(1); } catch (u) { }
}
m.uEspOn.value = 1; m._espelhoFeito = (m._espelhoFeito | 0) + 1; return l.call(this, q);
};
this._espelhos = (this._espelhos || []).concat([h]);
return i;
}
_montarProxyEspelho(e) {
const f = e.G, g = Math.max(2, Math.round(6 / f.dx)), h = Math.floor((f.nx - 1) / g) + 1, i = Math.floor((f.nz - 1) / g) + 1, j = this._origem();
const k = new Float32Array(h * i * 3), l = []; let m = 0;
for (let q = 0; q < i; q++) for (let r = 0; r < h; r++) { const s = Math.min(f.nx - 1, r * g), t = Math.min(f.nz - 1, q * g); k[m++] = f.x0 + s * f.dx - j[0]; let u = Infinity; for (let v = Math.max(0, t - g); v <= Math.min(f.nz - 1, t + g); v++) for (let w = Math.max(0, s - g); w <= Math.min(f.nx - 1, s + g); w++) u = Math.min(u, f.y[v * f.nx + w]); k[m++] = u - j[1] - 1.0; k[m++] = f.z0 + t * f.dx - j[2]; }
for (let q = 0; q < i - 1; q++) for (let r = 0; r < h - 1; r++) { const s = q * h + r; l.push(s, s + h, s + 1, s + 1, s + h, s + h + 1); }
const n = this._guardar(new a.BufferGeometry()); n.setAttribute('position', new a.BufferAttribute(k, 3)); n.setIndex(l);
const o = this._guardar(new a.MeshBasicNodeMaterial({ side: a.DoubleSide })); o.colorNode = vec3(0.11, 0.135, 0.065);
const p = new a.Mesh(n, o); p.name = 'infra-proxy-espelho'; p.userData.infra = true; p.layers.set(1); p.frustumCulled = false; p.raycast = () => {}; p.castShadow = false; p.receiveShadow = false;
this.grupo.add(p); this.malhas.proxy = p;
}
arvores() { return this._arv; }
async plantar(e) {
const f = this.vivo, g = d(); this.plantios = g ? g.normalizarPlantios(e) : [];
if (!this.ativo || !this.dados) return { ok: false, motivo: 'a cena não tem terreno da infraestrutura' };
const h = this.dados, i = h.perfil, j = this._origem();
const k = g.plantarTodos(this.plantios, { G: h.G, vias: h.vias, evitar: h.evitar, aguas: h.aguas, declMax: 32 }, i.arvores);
this._arv = k.itens.map((o) => ({ sp: o.sp, x: o.x - j[0], y: o.y - j[1], z: o.z - j[2], yaw: o.yaw, esc: o.esc, h: o.h, ref: o.ref }));
const l = g.isoladas({ G: h.G, vias: h.vias, evitar: h.evitar, aguas: h.aguas, declMax: 24 }, i.isoladas || 0, 11);
l.forEach((o) => this._arv.push({ sp: o.sp, x: o.x - j[0], y: o.y - j[1], z: o.z - j[2], yaw: o.yaw, esc: o.esc, h: o.h, ref: o.ref }));
if (!f.entorno) {
const o = await import('./bimentorno.js');
const p = new o.Entorno({ qualidade: this._nivel() === 'leve' ? 'leve' : (this._nivel() === 'ultra' ? 'ultra' : 'alta'), aniso: f.aniso, auto: false });
p._camera = f.camera; f.scene.add(p.grupo); f.entorno = p; p.ligar(true);
}
f.entorno.dLOD1 = 1500;
const m = f.objetos && f.objetos._arvoresUlt ? f.objetos._arvoresUlt : [];
const n = await f.entorno.definirManual(m.concat(this._arv));
if (f.sol) f.sol.shadow.needsUpdate = true;
f.mexeu();
return { ok: true, plantios: k.plantios, isoladas: l.length, arvores: this._arv.length, entorno: n };
}
_montarTufos(e) {
const f = this.nivel, g = f === 'leve' ? 0 : (f === 'ultra' ? 7500 : 3600); this._tufoCap = g; if (!g) return;
const h = [], i = [], j = 5;
for (let q = 0; q < j; q++) {
const r = q * 2.399, s = Math.cos(r) * 0.05, t = Math.sin(r) * 0.05, u = Math.cos(r) * 0.09, v = Math.sin(r) * 0.09, w = 0.75 + 0.25 * ((q * 37) % 5) / 4, x = Math.cos(r + 0.6) * 0.07, y = Math.sin(r + 0.6) * 0.07;
const z = h.length / 3; h.push(s - v * 0.35, 0, t + u * 0.35, s + v * 0.35, 0, t - u * 0.35, s + x, w, t + y); i.push(z, z + 1, z + 2);
}
const k = this._guardar(new a.BufferGeometry()); k.setAttribute('position', new a.BufferAttribute(new Float32Array(h), 3)); k.setIndex(i); k.computeVertexNormals();
const l = this._guardar(new a.MeshStandardNodeMaterial({ side: a.DoubleSide, roughness: 0.92, metalness: 0 }));
const m = instanceIndex.toFloat(), n = positionGeometry.y, o = mx_fractal_noise_float(positionWorld.xz.mul(0.045), 2, 2.0, 0.5).mul(0.5).add(0.5);
l.colorNode = mix(vec3(0.035, 0.050, 0.022), mix(vec3(0.150, 0.165, 0.068), vec3(0.260, 0.215, 0.110), smoothstep(0.48, 0.66, o)), smoothstep(0.0, 0.8, n));
l.positionNode = positionLocal.add(vec3(sin(this.uT.mul(1.7).add(m.mul(0.37))).mul(0.07).mul(n.mul(n)), 0, cos(this.uT.mul(1.3).add(m.mul(0.53))).mul(0.05).mul(n.mul(n))));
const p = new a.InstancedMesh(k, l, g); p.count = 0; p.frustumCulled = false; p.castShadow = false; p.receiveShadow = false; p.userData.infra = true; p.raycast = () => {}; p.name = 'infra-tufos'; p.visible = false;
this.grupo.add(p); this.malhas.tufos = p; this._tufoRef = null; this._tufoM = new a.Matrix4(); this._tufoQ = new a.Quaternion(); this._tufoP = new a.Vector3(); this._tufoS = new a.Vector3(); this._tufoE = new a.Euler();
}
_tufos() {
const e = this.malhas.tufos, f = this.dados, g = d(); if (!e || !f || !g) return;
const h = this.vivo.camera.position, i = this._origem(), j = f.G, k = g.cotaGrade(j, h.x + i[0], h.z + i[2]), l = h.y + i[1] - k;
const m = this.cfg.tufos !== false && l < 55 && l > -5;
if (e.visible !== m) { e.visible = m; this.vivo.mexeu(); }
if (!m) return;
if (this._tufoRef && Math.hypot(h.x - this._tufoRef[0], h.z - this._tufoRef[1]) < 4) return;
this._tufoRef = [h.x, h.z];
const n = this._nivel() === 'ultra' ? 34 : 26, o = 0.6, p = Math.floor((h.x + i[0]) / o), q = Math.floor((h.z + i[2]) / o), r = Math.ceil(n / o);
const s = this._tufoM, t = this._tufoQ, u = this._tufoP, v = this._tufoS, w = this._tufoE, x = f.vias || [], y = f.aguas || [];
let z = 0;
for (let A = q - r; A <= q + r && z < this._tufoCap; A++) for (let B = p - r; B <= p + r && z < this._tufoCap; B++) {
const C = (B + 0.5) * o - (h.x + i[0]), D = (A + 0.5) * o - (h.z + i[2]), E = Math.hypot(C, D); if (E > n) continue;
let F = (Math.imul(B, 73856093) ^ Math.imul(A, 19349663)) >>> 0; F = Math.imul(F ^ (F >>> 15), 2246822519) >>> 0; F = Math.imul(F ^ (F >>> 13), 3266489917) >>> 0;
const G = (F & 1023) / 1024, H = ((F >>> 10) & 1023) / 1024, I = ((F >>> 20) & 1023) / 1024;
if (G > 0.72) continue;
const J = (B + 0.15 + 0.7 * H) * o, K = (A + 0.15 + 0.7 * I) * o;
if (!this._tufoOk(J, K, x, y)) continue;
const L = 1 - Math.min(1, Math.max(0, (E - n * 0.55) / (n * 0.45))), M = (0.55 + 0.9 * H) * L; if (M < 0.08) continue;
u.set(J - i[0], g.cotaGrade(j, J, K) - i[1] - 0.02, K - i[2]); w.set(0, I * 6.2832, 0); t.setFromEuler(w); v.set(M * (0.8 + 0.5 * G), M * (0.5 + 0.8 * H), M * (0.8 + 0.5 * G));
s.compose(u, t, v); e.setMatrixAt(z++, s);
}
e.count = z; e.instanceMatrix.needsUpdate = true; this.vivo.mexeu();
}
_tufoOk(e, f, g, h) {
const i = d(), j = this.dados.G;
if (i.declGrade(j, e, f) > 24) return false;
for (let l = 0; l < g.length; l++) if (i.distPoli(g[l].linha, e, f, false) < g[l].larg / 2 + 1.2) return false;
const k = i.cotaGrade(j, e, f); for (let l = 0; l < h.length; l++) if (isFinite(h[l].nivel) && k < h[l].nivel + 0.25) return false;
for (let l = 0; l < (this.dados.evitar || []).length; l++) if (i.dentroPoli(this.dados.evitar[l], e, f)) return false;
return true;
}
configurar(e) {
e = e || {}; const f = JSON.stringify(this.cfg);
this.cfg = { curvas: e.curvas !== false, passoCurvas: +e.passoCurvas || 0, foto: e.foto !== false };
this.uFoto.value = this.dados && this.dados.foto && this.cfg.foto ? 1 : 0;
this._curvasVisiveis(); this.vivo.mexeu();
return { mudou: f !== JSON.stringify(this.cfg), passoMudou: !!this.dados && this.dados.curvas && this.cfg.passoCurvas > 0 && this.dados.curvas.passo !== this.cfg.passoCurvas };
}
previa(e) {
if (this._previa) { this.grupo.remove(this._previa); try { this._previa.traverse((f) => { if (f.geometry) f.geometry.dispose(); }); } catch (f) { } this._previa = null; }
if (e && e.length) {
const f = this._origem(), g = [], h = e.length;
for (let k = 0; k < h; k++) {
const l = e[k], m = e[(k + 1) % h], n = (o) => (o[2] == null ? 0 : o[2]) - f[1] + 0.25;
g.push(l[0] - f[0], n(l), l[1] - f[2], l[0] - f[0], n(l) + 5, l[1] - f[2]);
if (h > 1 && (k < h - 1 || h >= 3)) g.push(l[0] - f[0], n(l), l[1] - f[2], m[0] - f[0], n(m), m[1] - f[2]);
}
const i = new a.BufferGeometry(); i.setAttribute('position', new a.BufferAttribute(new Float32Array(g), 3));
const j = new a.LineSegments(i, new a.LineBasicNodeMaterial({ color: 0xffd23c, depthTest: false, transparent: true })); j.renderOrder = 30; j.frustumCulled = false; j.userData.infra = true; j.raycast = () => {};
this._previa = j; this.grupo.add(j);
}
this.vivo.mexeu();
}
recalcularCurvas(e) {
const f = this.dados, g = d(); if (!f || !g || !f.perfil.curvas) return null;
['curvasFinas', 'curvasMestras'].forEach((h) => { const i = this.malhas[h]; if (i) { this.grupo.remove(i); try { i.geometry.dispose(); i.material.dispose(); } catch (j) { } this.malhas[h] = null; } });
f.curvas = g.curvasSuaves(f.G, { origem: this._origem(), passo: e > 0 ? e : 0 });
this._montarCurvas(f); this.vivo.mexeu(); return { finas: f.curvas.nFinas, mestras: f.curvas.nMestras, passo: f.curvas.passo };
}
ondas(e) { this.uOndas.value = e ? 1 : 0; this.vivo.mexeu(); }
quadro(e) { if (!this.ativo) return; this.uT.value += Math.min(0.1, e || 0.016); try { const f = this.vivo.scene && this.vivo.scene.fog; if (f && f.color) this.uCeu.value.copy(f.color); } catch (f) { } try { this._tufos(); } catch (f) { } }
aoLimpar() {
this.recursos.forEach((e) => { try { e.dispose(); } catch (f) { } }); this.recursos = [];
if (this.grupo.parent) this.grupo.parent.remove(this.grupo); this.grupo.clear(); this.malhas = {};
this.dados = null; this.ativo = false; this._arv = []; this._tufoRef = null; this._espelhos = [];
try { if (this.vivo.scene) this.vivo.scene.fog = null; } catch (e) { }
}
descartar() { this.aoLimpar(); }
resumo() { return this.info; }
}
