/*RA:c1121a1e8431109b0e3bdc0879954cbe:e277ed787fe4d770cc00132cbac89a11*/
import * as CORE from '../bim/vendor/jsm/pathtracer/three/three.core.js';
import * as GPU from '../bim/vendor/jsm/pathtracer/three/three.webgpu.js';
import { uniform, uniformArray, vec3, ivec2, float, floor, fract, clamp, textureLoad, uv, int, min as tmin } from '../bim/vendor/jsm/pathtracer/three/three.tsl.js';
import { comandosDe, mesclar, tabelaMeio, comporSondas, salaDoPonto, comandoDoModulo, idComando, paraMeio } from './bimcircuitos.js';
const a = Object.assign({}, CORE, GPU);
const b = 255;
const c = 60000;
export class CircuitosNos {
constructor() {
const d = new a.DataTexture(new Uint16Array(4), 1, 1, a.RGBAFormat, a.HalfFloatType);
d.minFilter = d.magFilter = a.NearestFilter; d.generateMipmaps = false; d.needsUpdate = true;
this._vazia = d; this.pac = d;
this.coresArr = Array.from({ length: b + 1 }, () => new a.Vector4());
this.uCores = uniformArray(this.coresArr, 'vec4');
this.uTam = uniform(new a.Vector2(1, 1)); this.uAtiva = uniform(0);
const e = uv(1).mul(this.uTam).sub(0.5), f = floor(e), g = clamp(fract(e), 0, 1), h = this.uTam.sub(1);
let i = vec3(0);
this.nosPac = [];
[[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([j, k]) => {
const l = ivec2(clamp(f.x.add(j), 0, h.x), clamp(f.y.add(k), 0, h.y));
const m = textureLoad(this.pac, l); this.nosPac.push(m);
const n = this.uCores.element(int(tmin(m.x, float(b)))), o = this.uCores.element(int(tmin(m.z, float(b))));
const p = (j ? g.x : g.x.oneMinus()).mul(k ? g.y : g.y.oneMinus());
i = i.add(n.rgb.mul(m.y).add(o.rgb.mul(m.w)).mul(p));
});
this.E = i.mul(this.uAtiva);
}
carregar(d, e, f) {
const g = this.pac;
if (g !== this._vazia && g.image.width === e && g.image.height === f) { g.image.data = d; g.needsUpdate = true; return; }
const h = new a.DataTexture(d, e, f, a.RGBAFormat, a.HalfFloatType);
h.minFilter = h.magFilter = a.NearestFilter; h.generateMipmaps = false; h.flipY = false; h.colorSpace = a.NoColorSpace; h.needsUpdate = true;
const i = this.pac; this.pac = h; this.nosPac.forEach((j) => { j.value = h; });
this.uTam.value.set(e, f); this.uAtiva.value = 1;
if (i !== this._vazia) setTimeout(() => { try { i.dispose(); } catch (j) { } }, 3000);
}
definirCores(d) {
this.coresArr.forEach((e) => e.set(0, 0, 0, 0));
d.forEach((e, f) => { if (f >= b) return; const g = e.ligado ? 1 : 0; this.coresArr[f + 1].set(e.cor[0] * g, e.cor[1] * g, e.cor[2] * g, 1); });
}
descartar() { [this.pac, this._vazia].forEach((d) => { try { d.dispose(); } catch (e) { } }); }
}
export class Circuitos {
constructor(d, e, f) {
this.vivo = d; this.o = f || {};
const g = typeof globalThis !== 'undefined' ? globalThis : window;
this.G = g; this.origem = e.origem || [0, 0, 0];
this.salas = Circuitos.salas(this.origem);
const h = Circuitos.registro(g);
const i = comandosDe(e.luzes || [], this.salas, { nomes: h.nomes, estado: this.o.estado || null });
this.comandos = i.comandos; this.indice = i.indice; this.deLuz = i.deLuz;
(e.luzes || []).forEach((j) => { if (i.deLuz[j.id] != null) j.grupo = i.deLuz[j.id]; });
this.luzesCena = e.luzes || [];
this.interruptores = Circuitos.interruptores(g, this.origem, this.salas, h);
this.ativo = this.comandos.length > 0;
this.feitos = {}; this.pac = null; this.info = { comandos: this.comandos.length, assados: 0, msPorComando: [], descartados: 0, interruptores: this.interruptores.length };
this._brilhos();
d.circ.definirCores(this.comandos);
this._ligarClique();
}
static salas(d) {
const e = typeof globalThis !== 'undefined' ? globalThis : window, f = [];
try {
const g = e.BIM && e.BIM.editarEstado && e.BIM.editarEstado(), h = (g && g.estado && g.estado.ambientes) || [];
h.forEach((i) => {
const j = i && i.calc; if (!j || !j.contorno || j.contorno.length < 3) return;
const k = (l) => [(l.x != null ? l.x : l[0]) - d[0], (l.z != null ? l.z : l[1]) - d[2]];
f.push({ id: i.id, nome: i.nome || ('Ambiente ' + i.id), contorno: j.contorno.map(k), furos: (j.furos || []).map((l) => (l || []).map(k)), base: j.base - d[1], topo: j.topo - d[1] });
});
} catch (g) { }
try {
const g = e.BIM && e.BIM.renderFonte && e.BIM.renderFonte(), h = new a.Box3(), i = {};
(g && g.modelos || []).forEach((j) => {
if (!j.grupo || j.mid === 'edit') return;
j.grupo.updateMatrixWorld(true);
j.grupo.children.forEach((k) => {
if (!k.isMesh || String(k.userData && k.userData.tipo || '').toUpperCase() !== 'IFCSPACE' || !k.geometry) return;
if (!k.geometry.boundingBox) k.geometry.computeBoundingBox();
h.copy(k.geometry.boundingBox).applyMatrix4(k.matrixWorld);
const l = 'ifc' + k.userData.expressID, m = i[l] || (i[l] = { id: l, nome: (k.userData.nome || 'Ambiente ' + k.userData.expressID), min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] });
['x', 'y', 'z'].forEach((n, o) => { m.min[o] = Math.min(m.min[o], h.min[n] - d[o]); m.max[o] = Math.max(m.max[o], h.max[n] - d[o]); });
});
});
Object.keys(i).forEach((j) => f.push(i[j]));
} catch (g) { }
return f;
}
static registro(d) {
const e = { nomes: {}, porInterruptor: {} };
try {
const f = d.EletIlum, g = d.BIM, h = g && g.editarEstado && g.editarEstado();
if (f && f.comandos && h && h.estado) {
(f.comandos(h.estado, (i, j, k) => g.familiaAvaliar(i, j, k)) || []).forEach((i) => { e.nomes[i.id] = i.nome; (i.interruptores || []).forEach((j) => { e.porInterruptor[j.id] = e.porInterruptor[j.id] || []; e.porInterruptor[j.id][j.modulo | 0] = i.id; }); });
}
} catch (f) { }
return e;
}
static interruptores(d, e, f, g) {
const h = [];
try {
const i = d.BIM, j = i && i.editarEstado && i.editarEstado();
((j && j.estado && j.estado.familias) || []).forEach((k) => {
const l = i.familiaAvaliar ? i.familiaAvaliar(k.famId, k.tipoId, k.inst) : null;
if (!l || !l.mep || l.mep.peca !== 'interruptor') return;
const m = l.valores || {}, n = k.y - e[1] + (+m.Altura_montagem || 1.3), o = k.x - e[0], p = k.z - e[2];
const q = Math.max(1, Math.round(+m.Modulos || 1));
let r = String((k.inst && k.inst.Comandos) || m.Comandos || '');
if (!r && g.porInterruptor[k.id]) r = g.porInterruptor[k.id].filter(Boolean).join(',');
if (!r) { const s = salaDoPonto(f, o, n, p); r = s ? idComando(s.id, 'geral') : ''; }
h.push({ id: k.id, pos: [o, n, p], rotY: +k.rotY || 0, modulos: q, comandos: r, esquemas: String((k.inst && k.inst.Esquemas) || '') });
});
} catch (i) { }
return h;
}
ligado(d) { const e = this.indice[d]; return e != null && this.comandos[e].ligado; }
ligar(d, e) {
const f = this.indice[d]; if (f == null) return null;
const g = this.comandos[f]; g.ligado = e === undefined ? !g.ligado : !!e;
this._aplicar();
return g.ligado;
}
tudo(d) { this.comandos.forEach((e) => { e.ligado = !!d; }); this._aplicar(); return !!d; }
estado() { const d = {}; this.comandos.forEach((e) => { d[e.id] = e.ligado; }); return d; }
_aplicar() {
const d = this.vivo;
d.circ.definirCores(this.comandos);
(this._uOn || []).forEach((e, f) => { e.value = this.comandos[f].ligado ? 1 : 0; });
this.luzesCena.forEach((e) => { const f = d.luzes[e.id]; if (f && e.grupo != null) f.userData.ligada = this.comandos[e.grupo].ligado; });
if (d._luzesDoDia) d._luzesDoDia();
this._agendarSondas();
if (this.aoMudar) { try { this.aoMudar(this.estado()); } catch (e) { } }
d.mexeu();
}
_brilhos() {
const d = this.vivo, e = this.grupo = new a.Group(); e.name = 'brilhos-luminarias'; e.userData.entorno = true;
this._uOn = this.comandos.map((g) => uniform(g.ligado ? 1 : 0));
const f = {};
this.luzesCena.forEach((g) => {
if (g.grupo == null || !Array.isArray(g.posicao)) return;
let h, i, j = new a.Vector3(g.posicao[0], g.posicao[1], g.posicao[2]);
const k = new a.Object3D();
if (g.tipo === 'painel') {
const o = +g.largura || 0.2, p = +g.profundidade || o;
h = g.circular ? new a.CircleGeometry(o / 2 * 0.98, 32) : new a.PlaneGeometry(o * 0.98, p * 0.98);
i = +g.luminancia || +g.intensidade || 0;
k.rotation.order = 'YXZ'; k.rotation.y = g.rotY || 0; k.rotation.x = g.rotX == null ? -Math.PI / 2 : g.rotX;
const q = new a.Vector3(0, 0, -1).applyEuler(k.rotation); j.addScaledVector(q, 0.0003);
} else if (g.tipo === 'spot') {
const o = 0.022; h = new a.CircleGeometry(o, 20); i = (+g.intensidade || 0) / (Math.PI * o * o);
const p = new a.Vector3().fromArray(g.dir || [0, -1, 0]).normalize();
k.quaternion.setFromUnitVectors(new a.Vector3(0, 0, 1), p.clone().negate()); j.addScaledVector(p, 0.0005);
} else {
const o = 0.028; h = new a.SphereGeometry(o, 16, 10); i = (+g.intensidade || 0) / (Math.PI * o * o); j.y -= 0.05;
}
const l = g.grupo + ':' + (g.cor || []).map((o) => o.toFixed(3)).join(',') + ':' + Math.round(i);
let m = f[l];
if (!m) {
const o = g.cor || [1, 1, 1], p = uniform(new a.Color().setRGB(o[0] * i, o[1] * i, o[2] * i, a.LinearSRGBColorSpace));
m = f[l] = new a.MeshBasicNodeMaterial({ side: a.DoubleSide, toneMapped: true });
m.colorNode = vec3(p).mul(d.luz.uK).mul(this._uOn[g.grupo]).min(c);
m.userData.brilho = true;
}
const n = new a.Mesh(h, m); n.position.copy(j); n.quaternion.copy(k.quaternion); if (g.tipo === 'painel') n.rotation.copy(k.rotation);
n.castShadow = false; n.receiveShadow = false; n.userData.entorno = true; n.userData.luz = g.id; n.userData.comando = this.comandos[g.grupo].id;
e.add(n);
});
d.scene.add(e);
this.info.brilhos = e.children.length;
}
_ligarClique() {
const d = this.vivo.canvas; let e = null;
this._ev = [];
const f = (g, h, i) => { g.addEventListener(h, i); this._ev.push([g, h, i]); };
f(d, 'pointerdown', (g) => { e = { x: g.clientX, y: g.clientY, t: performance.now(), b: g.button }; });
f(d, 'pointerup', (g) => {
if (!e || e.b !== 0) return;
const h = Math.hypot(g.clientX - e.x, g.clientY - e.y), i = performance.now() - e.t; e = null;
if (h > 5 || i > 450) return;
const j = d.getBoundingClientRect(), k = this.alvoEm((g.clientX - j.left) / j.width, (g.clientY - j.top) / j.height);
if (k) { const l = this.ligar(k.comando); if (this.aoClique) { try { this.aoClique(k, l); } catch (m) { } } }
});
}
alvoEm(d, e) {
const f = this.vivo, g = f.camera, h = new a.Ray();
h.origin.setFromMatrixPosition(g.matrixWorld);
h.direction.set(d * 2 - 1, -(e * 2 - 1), 0.5).unproject(g).sub(h.origin).normalize();
let i = Infinity;
try { const l = f.assada && f.assada._bvh; if (l) { const m = l.raycastFirst(h, a.DoubleSide, 0, 500); if (m) i = m.distance; } } catch (l) { }
let j = null;
const k = (l, m, n) => {
const o = new a.Vector3(l[0], l[1], l[2]), p = o.clone().sub(h.origin).dot(h.direction); if (p < 0.05) return;
const q = h.at(p, new a.Vector3()).distanceTo(o); if (q > m) return;
if (p > i + 0.35) return;
const r = q / m + p * 0.002; if (!j || r < j.nota) j = Object.assign({ nota:r, t:p }, n);
};
this.interruptores.forEach((l) => {
k(l.pos, 0.12, { tipo: 'interruptor', id: l.id, interruptor: l });
});
this.luzesCena.forEach((l) => {
if (l.grupo == null) return;
const m = Math.max(0.12, Math.min(0.6, (+l.largura || 0.15) * 0.6));
k([l.posicao[0], l.posicao[1] - (l.tipo === 'pendente' ? 0.05 : 0), l.posicao[2]], m, { tipo: 'luminaria', id: l.id, comando: this.comandos[l.grupo].id });
});
if (j && j.tipo === 'interruptor') {
const l = j.interruptor;
const m = h.at(j.t, new a.Vector3()), n = new a.Vector3(Math.cos(l.rotY), 0, -Math.sin(l.rotY));
const o = m.sub(new a.Vector3(l.pos[0], l.pos[1], l.pos[2])).dot(n), p = Math.max(0, Math.min(l.modulos - 1, Math.round(o / 0.024 + (l.modulos - 1) / 2)));
j.modulo = p; j.comando = comandoDoModulo(l.comandos, p);
if (!j.comando || this.indice[j.comando] == null) return null;
}
return j;
}
async assar(d) {
const e = this.vivo, f = e.assada; if (!f || !f.uv || !this.ativo) { this.info.erro = this.info.erro || 'sem luz assada'; return; }
const g = this.comandos.map((n, o) => o).filter((n) => !this.feitos[n]); if (!g.length) { this.info.pronto = true; return; }
const h = f.uv.largura, i = f.uv.altura, j = tabelaMeio();
if (!this.pac || this.pac.length !== h * i * 4) { this.pac = new Uint16Array(h * i * 4); this.feitos = {}; }
const k = f.esq || {}, l = [[4], [8], [16, 'rapida']];
let m = performance.now();
this.info.assando = true;
for (const n of g) {
if (d && d()) break;
const o = this.comandos[n], p = this.luzesCena.filter((t) => t.grupo === n).map((t) => Object.assign({}, t, { ligada: true }));
if (!p.length) { this.feitos[n] = true; continue; }
const q = performance.now();
let r = null;
try {
await f.calcular({ sol: null, ceu: null, luzes:p, passadas:l, amostrasLum: k.luminarias || 48,
cancelado: () => (d && d()) || !e.renderer,
ritmoMs: () => (e.parado() > 1500 ? 16 : 8),
aoResultado: (t) => { r = t; } });
} catch (t) { this.info.erro = String(t && t.message || t); try { console.warn('luz por comando:', t); } catch (u) { } break; }
if (!r || (d && d())) break;
const s = mesclar(this.pac, r.dados, n, j);
this.feitos[n] = true; this.info.assados++; this.info.descartados += s.descartados;
this.info.texelsComLuz = (this.info.texelsComLuz || 0) + s.texels; this.info.energiaDescartada = (this.info.energiaDescartada || 0) + s.energiaDescartada;
this.info.energiaTotal = (this.info.energiaTotal || 0) + s.energia;
this.info.msPorComando.push(Math.round(performance.now() - q));
if (this.aoProgresso) { try { this.aoProgresso(this.info.assados, this.comandos.length); } catch (t) { } }
if (performance.now() - m > 4000 || Object.keys(this.feitos).length === this.comandos.length) { e.circ.carregar(this.pac, h, i); m = performance.now(); e.mexeu(); }
}
if (Object.keys(this.feitos).length) e.circ.carregar(this.pac, h, i);
this.info.assando = false;
this.info.pronto = Object.keys(this.feitos).length === this.comandos.length;
if (this.aoProgresso) { try { this.aoProgresso(this.info.assados, this.comandos.length); } catch (n) { } }
e.mexeu();
}
noite() { const d = this.vivo._solDados; return !d || !(d.lux > 2000); }
carregarSondas(d) {
this._sondas = d;
this._acesosS = this.comandos.map((e) => (e.ligado ? 1 : 0));
this._facesComp = comporSondas(d.faces, d.grupos, this._acesosS, null);
this.vivo.luz.carregar(Object.assign({}, d, { faces: this._facesComp }));
}
_agendarSondas() { if (this._tSondas || !this._sondas) return; this._tSondas = setTimeout(() => { this._tSondas = 0; this._atualizarSondas(); }, 0); }
_atualizarSondas() {
const d = this._sondas, e = this.vivo; if (!d || !d.grupos || !this._facesComp) return;
const f = performance.now(), g = d.grupos.n, h = d.grupos.dados, i = d.faces, j = this._facesComp, k = i[0].length >> 2;
let l = 0;
this.comandos.forEach((n, o) => {
const p = n.ligado ? 1 : 0; if (o >= g || p === this._acesosS[o]) return;
const q = p ? 1 : -1; this._acesosS[o] = p; l++;
for (let r = 0; r < k; r++) {
if (i[0][r * 4 + 3] < 0) continue;
const s = (r * g + o) * 18, t = r * 4;
for (let u = 0; u < 6; u++) { const v = s + u * 3; j[u][t] += q * h[v]; j[u][t + 1] += q * h[v + 1]; j[u][t + 2] += q * h[v + 2]; }
}
});
if (!l) return;
const m = e.luz.tex;
for (let n = 0; n < 6; n++) {
const o = m[n], p = j[n];
if (!o || (o.userData && o.userData.vazio) || !o.image || !o.image.data || o.image.data.length !== p.length) { e.luz.carregar(Object.assign({}, d, { faces: j })); break; }
const q = o.image.data;
for (let r = 0; r < p.length; r++) { const s = r & 3, t = s === 3 ? p[r] : Math.max(0, p[r]) / 1000; q[r] = paraMeio(t > 65000 ? 65000 : t); }
o.needsUpdate = true;
}
this.info.msSondas = Math.round(performance.now() - f);
e.mexeu();
}
luzesSondas() { return this.luzesCena.filter((d) => d.grupo != null).map((d) => Object.assign({}, d, { ligada: true })); }
descartar() {
(this._ev || []).forEach(([d, e, f]) => d.removeEventListener(e, f)); this._ev = [];
if (this.grupo && this.grupo.parent) this.grupo.parent.remove(this.grupo);
if (this.grupo) this.grupo.traverse((d) => { if (d.geometry) d.geometry.dispose(); if (d.material) d.material.dispose(); });
if (this._tSondas) clearTimeout(this._tSondas);
this.pac = null; this._sondas = null; this._facesComp = null;
}
}
