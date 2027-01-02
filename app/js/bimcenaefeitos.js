/*RA:feb6af4992fbcbb8dc4dd5b5759aac04:33483a87a13137f26c67cf3657ab55b3*/
import * as CORE from '../bim/vendor/jsm/pathtracer/three/three.core.js';
import * as GPU from '../bim/vendor/jsm/pathtracer/three/three.webgpu.js';
import {
Fn, Loop, uv, uniform, float, vec2, vec3, vec4, attribute, positionLocal, normalLocal, normalWorld, sin, cos, mix, smoothstep, clamp,
step, max, min, normalize, length, exp, pow, interleavedGradientNoise, screenCoordinate, transformNormalToView, instanceIndex, hash, select, pass,
viewportDepthTexture, perspectiveDepthToViewZ, cameraNear, cameraFar, cameraPosition, cameraViewMatrix, cameraProjectionMatrix, positionWorld, positionView, screenUV, screenSize, sqrt, refract
} from '../bim/vendor/jsm/pathtracer/three/three.tsl.js';
const a = Object.assign({}, CORE, GPU);
export const PADRAO = {
raios: { on: false, forca: 0.5 },
vento: { on: true, forca: 0.5, dir: 53.13 },
agua: { on: false, forca: 0.5 },
fogo: { on: true, forca: 0.8 }
};
export const PASSOS_RAIOS = { leve: 24, alta: 40, ultra: 64 };
export function limitar(d, e, f, g) {
const h = typeof d === 'string' && d.trim() === '' ? NaN : Number(d);
if (!isFinite(h)) return g;
return h < e ? e : h > f ? f : h;
}
function b(d, e) { return d === undefined || d === null ? e : (d === 'false' || d === '0' ? false : !!d); }
export function normalizar(d, e) {
const f = e || PADRAO, g = d && typeof d === 'object' ? d : {};
const h = (n) => (g[n] && typeof g[n] === 'object' ? g[n] : {});
const i = h('raios'), j = h('vento'), k = h('agua'), l = h('fogo');
let m = limitar(j.dir, -1e6, 1e6, f.vento.dir); m = ((m % 360) + 360) % 360;
return {
raios: { on: b(i.on, f.raios.on), forca: limitar(i.forca, 0, 1, f.raios.forca) },
vento: { on: b(j.on, f.vento.on), forca: limitar(j.forca, 0, 1, f.vento.forca), dir: m },
agua: { on: b(k.on, f.agua.on), forca: limitar(k.forca, 0, 1, f.agua.forca) },
fogo: { on: b(l.on, f.fogo.on), forca: limitar(l.forca, 0, 1, f.fogo.forca) }
};
}
export function vetorVento(d) {
if (!d || !d.on) return [0, 0];
const e = 2 * limitar(d.forca, 0, 1, 0), f = (limitar(d.dir, -1e6, 1e6, 0) * Math.PI) / 180;
return [Math.sin(f) * e, Math.cos(f) * e];
}
export function projetarSol(d, e) {
const f = e.quat[3], g = -e.quat[0], h = -e.quat[1], i = -e.quat[2], j = d[0], k = d[1], l = d[2];
const m = 2 * (h * l - i * k), n = 2 * (i * j - g * l), o = 2 * (g * k - h * j);
const p = j + f * m + (h * o - i * n), q = k + f * n + (i * m - g * o), r = l + f * o + (g * n - h * m);
const s = -r, t = Math.tan((e.fov * Math.PI) / 360), u = e.aspect || 1;
if (s <= 1e-4) return { uv: [0.5, 0.5], ndc: [0, 0], frente: s };
const v = p / s / (t * u), w = q / s / t;
return { uv: [0.5 + v / 2, 0.5 + w / 2], ndc: [v, w], frente: s };
}
export function fadeSol(d, e) {
if (!e || !d || d.frente <= 0.02) return 0;
const f = Math.max(Math.abs(d.ndc[0]), Math.abs(d.ndc[1])) - 1;
const g = f <= 0 ? 1 : Math.max(0, 1 - f / 1.2);
return g * Math.min(1, (d.frente - 0.02) / 0.15);
}
export const ONDAS = [
{ lambda: 3.0, a: 0.0190, dev: 0 }, { lambda: 1.7, a: 0.0110, dev: 28 }, { lambda: 0.9, a: 0.0060, dev: -35 }, { lambda: 0.45, a: 0.0030, dev: 70 }
];
export const ESCALA_AGUA = 1.6;
export function ondasAgua(d, e) {
const f = limitar(d, 0, 1, 0) * ESCALA_AGUA, g = (limitar(e, -1e6, 1e6, 0) * Math.PI) / 180;
return ONDAS.map((h) => {
const i = (2 * Math.PI) / h.lambda, j = g + (h.dev * Math.PI) / 180;
return { k: i, dx: Math.sin(j), dz: Math.cos(j), a: h.a * f, w: Math.sqrt(9.81 * i) * 0.55 };
});
}
export function inclinacaoAgua(d, e, f, g) {
let h = 0, i = 0;
for (const j of d) { const k = j.a * j.k * Math.cos(j.k * (j.dx * e + j.dz * f) - j.w * g); h += k * j.dx; i += k * j.dz; }
return [h, i];
}
export function pesosCortina(d, e) {
const f = d.length / 3, g = new Int32Array(f);
for (let s = 0; s < f; s++) g[s] = s;
const h = (s) => { while (g[s] !== s) { g[s] = g[g[s]]; s = g[s]; } return s; };
const i = (s, t) => { s = h(s); t = h(t); if (s !== t) g[s] = t; };
const j = e ? e.length : f;
for (let s = 0; s + 2 < j; s += 3) { const t = e ? e[s] : s, u = e ? e[s + 1] : s + 1, v = e ? e[s + 2] : s + 2; i(t, u); i(u, v); }
const k = new Float32Array(f).fill(Infinity), l = new Float32Array(f).fill(-Infinity), m = new Float32Array(f), n = new Float32Array(f), o = new Uint32Array(f);
for (let s = 0; s < f; s++) { const t = h(s), u = d[s * 3 + 1]; if (u < k[t]) k[t] = u; if (u > l[t]) l[t] = u; m[t] += d[s * 3]; n[t] += d[s * 3 + 2]; o[t]++; }
const p = new Float32Array(f), q = new Float32Array(f); let r = 0;
for (let s = 0; s < f; s++) {
const t = h(s), u = l[t] - k[t];
if (t === s) r++;
p[s] = u > 1e-4 ? Math.pow(Math.min(1, Math.max(0, (l[t] - d[s * 3 + 1]) / u)), 1.4) : 0;
q[s] = ((m[t] / o[t]) * 1.7 + (n[t] / o[t]) * 2.3) % 6.2831853;
}
return { peso: p, fase: q, pecas: r };
}
export function ehCortinaMovel(d, e, f) {
if (!/cortina/i.test(String(d || ''))) return false;
return !/persiana|rolo|romana/i.test(String(e || '') + ' ' + String(f || ''));
}
export const PARTICULAS_FOGO = { chama: 40, fumaca: 14 };
export const BRILHO_CHAMA = 7e4;
export const TETO_CHAMA = 3.2;
function c(d, e, f, g, h, i, j, k) {
const l = vec3(k.x, 0, k.y);
const m = d(1.1), n = float(1).sub(m), o = f.sub(0.5).mul(0.34 * i).mul(n), p = g.sub(0.5).mul(0.34 * i).mul(n);
const q = sin(j.mul(9).add(e.mul(40))).mul(0.05 * i).mul(m).add(sin(j.mul(5.3).add(f.mul(30))).mul(0.04 * i).mul(m));
const r = h.add(vec3(o.add(q), m.mul(1.3 * i), p)).add(l.mul(m.mul(m).mul(0.12 * i)));
const s = mix(float(0.38), float(0.06), m).mul(i);
const t = mix(vec3(1.0, 0.84, 0.5), mix(vec3(1.0, 0.42, 0.08), vec3(0.4, 0.05, 0.01), smoothstep(0.45, 1.0, m)), smoothstep(0.0, 0.45, m));
const u = pow(n, 1.3).mul(smoothstep(0.0, 0.06, m)).mul(0.85);
const v = d(0.2), w = float(1).sub(v), x = v.mul(6.0).add(e.mul(6.28));
const y = v.mul(0.55 * i);
const z = h.add(vec3(0, 0.55 * i, 0)).add(vec3(cos(x).mul(y), v.mul(2.6 * i), sin(x).mul(y))).add(l.mul(v.mul(v).mul(1.7 * i)));
const A = mix(float(0.28), float(1.25), v).mul(i);
const B = smoothstep(0.0, 0.14, v).mul(pow(w, 1.5)).mul(0.38);
return { chama: { pos: r, tam: vec2(s.mul(0.5), s.mul(2.0)), cor: t, alfa: u }, fumaca: { pos: z, tam: vec2(A, A), alfa: B } };
}
export class EfeitosCena {
constructor(d) {
this.vivo = d; this.cfg = normalizar({}, PADRAO);
this.uT = uniform(0); this.uQuadro = uniform(0);
this.uVentoPano = uniform(new a.Vector2(0, 0));
this.uAguaAmp = uniform(0); this.uAguaAnda = uniform(0); this.uCaustica = uniform(0.7); this.uAguaDir = uniform(new a.Vector2(0.8, 0.6));
this.uRaiosForca = uniform(0); this.uSolUV = uniform(new a.Vector2(0.5, 0.5)); this.uSolFade = uniform(0); this.uSolCor = uniform(new a.Vector3(1, 0.95, 0.85));
this.uBrilhoFogo = uniform(0); this.uFumaca = uniform(0); this._fogos = []; this._nFogo = 0;
this.cenaFogo = new a.Scene(); this._passFogo = null; this._rc = null; this._nq = 0;
this.aguas = []; this.cortinas = []; this._raiosNoGrafo = false; this._fade = 0; this._proj = null; this._avisos = [];
this._sync();
}
definir(d) {
const e = this.cfg;
this.cfg = normalizar(d, e);
this._sync();
if (this.cfg.raios.on !== this._raiosNoGrafo && this.vivo.pipeline) { this.vivo._montarPipeline(); }
this.vivo.mexeu();
return JSON.parse(JSON.stringify(this.cfg));
}
async aplicar(d) {
const e = this.definir(d), f = this.vivo, g = f._quadros || 0;
for (let h = 0; h < 200 && (f._quadros || 0) < g + 12; h++) await new Promise((i) => setTimeout(i, 50));
return e;
}
_sync() {
const d = this.cfg, e = vetorVento(d.vento);
this.uVentoPano.value.set(e[0], e[1]);
this.uAguaAmp.value = d.agua.on ? d.agua.forca * ESCALA_AGUA : 0; this.uAguaAnda.value = d.agua.on ? 1 : 0;
const f = (d.vento.dir * Math.PI) / 180; this.uAguaDir.value.set(Math.sin(f), Math.cos(f));
this.uRaiosForca.value = d.raios.on ? d.raios.forca : 0;
this.cenaFogo.visible = d.fogo.on && d.fogo.forca > 0;
}
quadro(d) {
this.uT.value += d; this.uQuadro.value = (this.uQuadro.value + 1) % 4096;
const e = this.vivo, f = e.entorno;
this.uCaustica.value = e.sol && e.sol.userData && e.sol.userData.base > 2000 ? 0.7 : 0;
if (this._fogos.length) this._visibilidade(d);
if (this._fogos.length) {
const g = e.k || 0, h = (e._ultMedida && e._ultMedida.Lmedia) || 3000, i = this.cfg.fogo.on ? this.cfg.fogo.forca : 0;
this.uBrilhoFogo.value = BRILHO_CHAMA * g * i; this.uFumaca.value = h * 0.9 * g;
}
if (f && f.uVento) f.uVento.value.set(this.uVentoPano.value.x, this.uVentoPano.value.y);
if (this.cfg.raios.on && this._raiosNoGrafo) {
const g = e._solDados, h = e.camera;
if (g && g.lux > 0 && g.direcao) {
const i = this._proj = projetarSol(g.direcao, { quat: [h.quaternion.x, h.quaternion.y, h.quaternion.z, h.quaternion.w], fov: h.fov, aspect: h.aspect });
this._fade = fadeSol(i, g.direcao[1] > -0.02);
this.uSolUV.value.set(i.uv[0], i.uv[1]); this.uSolFade.value = this._fade;
const j = g.cor || [1, 0.95, 0.85], k = Math.max(j[0], j[1], j[2], 1e-3); this.uSolCor.value.set(j[0] / k, j[1] / k, j[2] / k);
} else { this._fade = 0; this.uSolFade.value = 0; }
}
}
compor(d, e, f) {
this._raiosNoGrafo = false;
if (!this.cfg.raios.on) return d;
this._raiosNoGrafo = true;
const g = Object.keys(PASSOS_RAIOS).find((p) => this.vivo.qual && this.vivo.qual.nome && this.vivo.qual.nome.toLowerCase() === p) || 'alta';
const h = PASSOS_RAIOS[g], i = Math.pow(0.972, 64 / h);
const j = this.uSolUV, k = this.uRaiosForca, l = this.uSolFade, m = this.uSolCor, n = this.uQuadro;
const o = Fn(() => {
const p = uv(), q = j.sub(p), r = q.mul(0.92 / h);
const s = interleavedGradientNoise(screenCoordinate.add(n.mul(5.588238))), t = p.add(r.mul(s)).toVar();
const u = vec3(0).toVar(), v = float(1).toVar();
Loop(h, () => {
t.addAssign(r);
const y = step(0, t.x).mul(step(t.x, 1)).mul(step(0, t.y)).mul(step(t.y, 1));
const z = e.sample(t).rgb, A = f.sample(t).r;
const B = z.x.mul(0.2126).add(z.y.mul(0.7152)).add(z.z.mul(0.0722));
const C = step(0.99995, A), D = smoothstep(0.9, 2.5, B);
const E = max(C.mul(0.35), D).mul(y);
u.addAssign(min(z, vec3(3)).mul(E).mul(v));
v.mulAssign(i);
});
const w = length(p.sub(j)), x = exp(w.mul(-1.3));
return u.div(h).mul(m).mul(x).mul(k).mul(l).mul(2.4);
});
return vec4(d.rgb.add(o()), d.a);
}
prepararAgua(d) {
const e = this.uT, f = this.uAguaAmp, g = this.uAguaDir;
const h = positionLocal;
let i = float(0), j = float(0);
ONDAS.forEach((q) => {
const r = (2 * Math.PI) / q.lambda, s = Math.sqrt(9.81 * r) * 0.55, t = (q.dev * Math.PI) / 180, u = Math.cos(t), v = Math.sin(t);
const w = g.x.mul(u).add(g.y.mul(v)), x = g.y.mul(u).sub(g.x.mul(v));
const y = float(q.a * r).mul(cos(h.x.mul(w).add(h.z.mul(x)).mul(r).sub(e.mul(s))));
i = i.add(y.mul(w)); j = j.add(y.mul(x));
});
i = i.mul(f); j = j.mul(f);
const k = globalThis.BimAgua && globalThis.BimAgua.ondas ? globalThis.BimAgua : null, l = k ? k.ondas() : [], m = e.mul(this.uAguaAnda);
const n = (q, r) => { let s = float(0), t = float(0); l.forEach((u) => { const v = cos(q.mul(u.dx).add(r.mul(u.dz)).mul(u.k).sub(m.mul(u.w)).add(u.fase)).mul(u.s); s = s.add(v.mul(u.dx)); t = t.add(v.mul(u.dz)); }); return vec2(s, t); };
if (k) { const q = n(h.x, h.z); i = i.add(q.x); j = j.add(q.y); }
const o = step(0.7, normalWorld.y);
const p = normalize(normalWorld.add(vec3(i.negate().mul(o), 0, j.negate().mul(o))));
d.normalNode = transformNormalToView(p);
if (k && d.transmission > 0 && d.attenuationDistance < Infinity) this._fundoDaAgua(d, k, l, m, n, o, p);
d.userData.ondaAgua = true; this.aguas.push(d);
}
_fundoDaAgua(d, e, f, g, h, i, j) {
const k = viewportDepthTexture(), l = (C) => perspectiveDepthToViewZ(k.sample(C).r, cameraNear, cameraFar), m = l(screenUV);
const n = positionWorld.sub(cameraPosition), o = m.div(min(positionView.z, -0.001)).max(1);
const p = clamp(positionWorld.y.sub(cameraPosition.y.add(n.y.mul(o))), 0, 12).toVar();
const q = normalize(n), r = float(1).sub(q.y.mul(q.y)).mul(1 / (1.333 * 1.333)), s = sqrt(max(float(1).sub(r), 0.05));
const t = p.div(s), u = refract(q, j, 1 / 1.333);
const v = (C) => { const D = positionWorld.add(u.mul(t.mul(C))), E = cameraViewMatrix.mul(vec4(D, 1)), F = cameraProjectionMatrix.mul(E);
const G = vec2(F.x.div(F.w).mul(0.5).add(0.5), float(0.5).sub(F.y.div(F.w).mul(0.5)));
const H = (I, J) => cameraPosition.y.add(D.y.sub(cameraPosition.y).mul(l(G.add(vec2(I, J).div(screenSize))).div(min(E.z, -0.001)))).lessThan(positionWorld.y.sub(0.004));
return H(4, 0).and(H(-4, 0)).and(H(0, 4)).and(H(0, -4)); };
let w = float(0.001); [0.06, 0.12, 0.2, 0.3, 0.45, 0.65, 0.85, 1].forEach((C) => { w = select(v(C), float(C), w); });
d.thicknessNode = mix(float(0.001), t.mul(w).add(0.001), i);
const x = positionWorld.xz.add(q.xz.mul(1 / 1.333).mul(t)), y = clamp(p, 0, 1.6).mul(e.CAUSTICA.desvio * e.CAUSTICA.ganho);
const z = Fn(() => {
const C = vec2(x).toVar();
for (let H = 0; H < 3; H++) C.assign(x.add(h(C.x, C.y).mul(y)));
let D = float(0), E = float(0), F = float(0);
f.forEach((H) => { const I = sin(C.x.mul(H.dx).add(C.y.mul(H.dz)).mul(H.k).sub(g.mul(H.w)).add(H.fase)).mul(-H.s * H.k); D = D.add(I.mul(H.dx * H.dx)); E = E.add(I.mul(H.dz * H.dz)); F = F.add(I.mul(H.dx * H.dz)); });
const G = float(1).sub(y.mul(D)).mul(float(1).sub(y.mul(E))).sub(y.mul(y).mul(F).mul(F));
return float(1).div(sqrt(G.mul(G).add(e.CAUSTICA.nitidez * e.CAUSTICA.nitidez)));
})();
const A = d.attenuationColor, B = vec3(-Math.log(Math.max(A.r, 1e-4)), -Math.log(Math.max(A.g, 1e-4)), -Math.log(Math.max(A.b, 1e-4))).div(d.attenuationDistance);
d.colorNode = vec3(d.color.r, d.color.g, d.color.b).mul(exp(B.mul(mix(min(p, 0.4), p.add(t), i)).negate())).mul(mix(float(1), z, this.uCaustica.mul(i)));
d.attenuationDistance = Infinity;
}
prepararCortina(d, e) {
const f = d.geometry, g = f.getAttribute('position'); if (!g) return false;
const h = pesosCortina(g.array, f.index ? f.index.array : null);
f.setAttribute('aCortina', new a.BufferAttribute(h.peso, 1)); f.setAttribute('aFase', new a.BufferAttribute(h.fase, 1));
if (!e.userData.pano) {
const i = attribute('aCortina', 'float'), j = attribute('aFase', 'float'), k = this.uT, l = this.uVentoPano, m = positionLocal;
const n = sin(k.mul(1.3).add(j).add(m.x.mul(0.9)).add(m.z.mul(0.7))).mul(0.6).add(sin(k.mul(2.9).add(j.mul(1.7)).sub(m.x.mul(1.3))).mul(0.25)).add(0.4);
const o = vec3(l.x, 0, l.y).mul(n.mul(i).mul(0.09));
const p = normalLocal.mul(sin(k.mul(2.1).add(j).add(m.y.mul(2.5))).mul(i).mul(length(l)).mul(0.03));
e.positionNode = m.add(o).add(p);
e.userData.pano = true;
}
this.cortinas.push(d); return true;
}
adicionarFogo(d) {
const e = d || {}, f = Array.isArray(e.pos) && e.pos.length === 3 && e.pos.every(isFinite) ? e.pos : null; if (!f) return null;
const g = 'fogo-' + (++this._nFogo);
this._fogos.push({ id: g, pos: f.map(Number), escala: limitar(e.escala, 0.2, 4, 1), grupo: null, semente: (this._nFogo * 7919) % 1000, uVis: uniform(1), alvoVis: 1 });
this._fogosMudaram(); return g;
}
removerFogo(d) {
const e = this._fogos.findIndex((f) => f.id === d); if (e < 0) return false;
this._fogos.splice(e, 1); this._fogosMudaram(); return true;
}
chaoEm(d, e, f) {
const g = this.vivo; if (!g || !g.scene || !isFinite(d) || !isFinite(e)) return null;
if (!this._rc) this._rc = new a.Raycaster();
const h = []; g.scene.traverse((k) => {
if (!k.isMesh || k.isInstancedMesh || !k.visible || k.userData.entorno || k.userData.verso || !k.material) return;
const l = Array.isArray(k.material) ? k.material[0] : k.material; if (l && (l.transmission > 0 || l.userData.id === 'espelho')) return;
h.push(k);
});
const i = isFinite(f) ? f : 200; this._rc.set(new a.Vector3(d, i, e), new a.Vector3(0, -1, 0)); this._rc.far = i + 500;
const j = this._rc.intersectObjects(h, false)[0]; return j ? +(i - j.distance).toFixed(4) : null;
}
fogos() { return this._fogos.map((d) => ({ id: d.id, pos: d.pos.slice(), escala: d.escala, visivel: d.alvoVis > 0 })); }
_fogosMudaram() {
const d = this.vivo; this._montarFogos();
if (d && d.pipeline && !!this._passFogo !== (this._fogos.length > 0)) d._montarPipeline();
if (d) d.mexeu();
}
_soltarFogos() {
this.cenaFogo.traverse((d) => { if (d.material && d.material.dispose) { try { d.material.dispose(); } catch (e) { } } });
this.cenaFogo.clear();
}
_montarFogos() {
this._soltarFogos();
this._fogos.forEach((d) => {
const e = this.uT, f = this.uVentoPano, g = d.escala, h = vec3(d.pos[0], d.pos[1], d.pos[2]);
const i = d.grupo = new a.Group(); i.name = d.id; i.userData.fogo = true;
const j = (k, l, m, n, o, p) => {
const q = new a.SpriteNodeMaterial({ transparent: true, depthWrite: false, depthTest: false });
if (l) { q.blending = a.CustomBlending; q.blendSrc = a.SrcAlphaFactor; q.blendDst = a.OneFactor; q.blendSrcAlpha = a.ZeroFactor; q.blendDstAlpha = a.OneFactor; }
const r = float(instanceIndex), s = hash(r.add(d.semente)), t = hash(r.add(d.semente + 97)), u = hash(r.add(d.semente + 193));
const v = c((x) => e.mul(x).add(s).fract(), s, t, u, h, g, e, f);
q.positionNode = m(v); q.scaleNode = n(v);
q.colorNode = o(v); q.opacityNode = p(v, smoothstep(0.5, 0.0, length(uv().sub(0.5)))).mul(d.uVis);
const w = new a.Sprite(q); w.count = k; w.frustumCulled = false; w.renderOrder = l ? 6 : 5;
return w;
};
i.add(j(PARTICULAS_FOGO.fumaca, false, (k) => k.fumaca.pos, (k) => k.fumaca.tam, () => vec3(0.52, 0.49, 0.46).mul(this.uFumaca), (k, l) => l.mul(k.fumaca.alfa)));
i.add(j(PARTICULAS_FOGO.chama, true, (k) => k.chama.pos, (k) => k.chama.tam,
(k) => { const l = k.chama.cor.mul(this.uBrilhoFogo), m = max(max(l.x, l.y), max(l.z, 1e-4)); return l.mul(min(float(1), float(TETO_CHAMA).div(this.vivo.uExpo || uniform(1)).div(m))); },
(k, l) => l.mul(k.chama.alfa)));
this.cenaFogo.add(i);
});
this.cenaFogo.visible = this.cfg.fogo.on && this.cfg.fogo.forca > 0;
}
posTraa(d) {
if (this._passFogo) { try { this._passFogo.dispose(); } catch (h) { } this._passFogo = null; }
if (!this._fogos.length) return d;
const e = this.vivo;
try { e.renderer.setClearAlpha(0); } catch (h) { }
const f = this._passFogo = pass(this.cenaFogo, e.camera), g = f.getTextureNode('output');
return d.mul(float(1).sub(clamp(g.a, 0, 1))).add(g.rgb);
}
_visibilidade(d) {
const e = this.vivo, f = e.camera;
if (!this._fogos.length) return;
if ((this._nq++ % 12) === 0 && e.scene) {
if (!this._rc) this._rc = new a.Raycaster();
const g = [];
e.scene.traverse((h) => {
if (!h.isMesh || h.isInstancedMesh || !h.visible || h.userData.entorno || h.userData.verso || !h.material) return;
const i = Array.isArray(h.material) ? h.material[0] : h.material; if (i && (i.transmission > 0 || i.userData.id === 'espelho')) return;
g.push(h);
});
this._fogos.forEach((h) => {
const i = new a.Vector3(h.pos[0], h.pos[1] + 0.6 * h.escala, h.pos[2]), j = i.clone().sub(f.position), k = j.length();
this._rc.set(f.position, j.normalize()); this._rc.far = k;
const l = this._rc.intersectObjects(g, false).filter((m) => m.distance < k - 0.35)[0];
h.alvoVis = l ? 0 : 1;
});
}
this._fogos.forEach((g) => { const h = g.uVis.value, i = g.alvoVis; g.uVis.value = Math.abs(i - h) < 0.01 ? i : h + (i - h) * Math.min(1, d * 8); });
}
async medirCusto(d, e) {
const f = this.vivo, g = f && f.renderer, h = e || 30; if (!g || !f.o.medirGpu || !f.pipeline) return null;
const i = (t) => new Promise((u) => setTimeout(u, t)), j = JSON.parse(JSON.stringify(this.cfg)), k = f.reflexo ? f.reflexo.cadencia : true;
const l = { raios: { on: false }, agua: { on: false }, vento: { on: false } };
if (f.reflexo) f.reflexo.cadencia = false;
f.parar(); await i(500);
const m = async (t) => {
this.definir(t); const u = [];
for (let v = 0; v < h + 6; v++) { this.quadro(0.016); f.pipeline.render(); const w = await g.resolveTimestampsAsync('render'); if (v >= 6 && w > 0) u.push(w); }
u.sort((v, w) => v - w); return u.length ? u[u.length >> 1] : null;
};
const n = await m(d), o = await m(l), p = await m(d), q = await m(l);
this.definir(j); if (f.reflexo) f.reflexo.cadencia = k; f.rodar();
const r = n != null && p != null ? (n + p) / 2 : null, s = o != null && q != null ? (o + q) / 2 : null;
return { comMs: r && +r.toFixed(3), semMs: s && +s.toFixed(3), custoMs: r != null && s != null ? +(r - s).toFixed(3) : null, quadros: h };
}
info() {
const d = this.cfg, e = this.vivo;
return {
cfg: JSON.parse(JSON.stringify(d)),
raios: { ativo: !!(d.raios.on && this._raiosNoGrafo), passos: this._raiosNoGrafo ? PASSOS_RAIOS[Object.keys(PASSOS_RAIOS).find((f) => e.qual && e.qual.nome && e.qual.nome.toLowerCase() === f) || 'alta'] : 0, fade: +this._fade.toFixed(3), solNaTela: this._proj ? this._proj.uv.map((f) => +f.toFixed(3)) : null, custoEstimadoMs: d.raios.on ? { leve: 0.4, alta: 0.7, ultra: 1.2 }[(e.qual && e.qual.nome || 'alta').toLowerCase()] || 0.7 : 0 },
vento: { vetor: vetorVento(d.vento), entorno: !!e.entorno, cortinas: this.cortinas.length },
agua: { materiais: this.aguas.length, amplitude: this.uAguaAmp.value },
fogo: { on: d.fogo.on, pontos: this._fogos.length, chamas: this._fogos.length * PARTICULAS_FOGO.chama, fumaca: this._fogos.length * PARTICULAS_FOGO.fumaca, luzDoFogo: false },
avisos: this._avisos.slice()
};
}
limpar() { this.aguas = []; this.cortinas = []; this._fogos = []; this._soltarFogos(); }
descartar() { this.limpar(); try { if (this._passFogo) this._passFogo.dispose(); } catch (d) { } this._passFogo = null; this.vivo = null; }
}
