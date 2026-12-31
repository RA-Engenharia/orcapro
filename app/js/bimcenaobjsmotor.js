/*RA:903d00a537bfb476fb944ebeffbd2785:ab2f453953bf049a84aceba493a425c0*/
import * as CORE from '../bim/vendor/jsm/pathtracer/three/three.core.js';
import * as GPU from '../bim/vendor/jsm/pathtracer/three/three.webgpu.js';
const a = Object.assign({}, CORE, GPU);
const b = 0x34d399;
function c(e) { return new a.Color().setRGB(e[0], e[1], e[2], a.LinearSRGBColorSpace); }
function d() { return typeof window !== 'undefined' ? window.BimCenaObjs : null; }
export class ObjetosCena {
constructor(e) {
this.vivo = e;
this.grupo = new a.Group(); this.grupo.name = 'objetos-cena';
this.itens = new Map();
this.geos = new Map();
this.mats = new Map();
this._semeado = false;
this._sel = null; this._caixaSel = null;
this.ultimo = null;
}
_semear() {
if (this._semeado) return; this._semeado = true;
const e = this.vivo, f = e._cenaMats;
if (!f || !f.params) return;
f.params.forEach((g, h) => { if (g && f.mats[h]) this.mats.set(this._chaveMat(g), f.mats[h]); });
}
_chaveMat(e) {
const f = e.textura;
return JSON.stringify([e.id, (e.corSrgb || e.cor || []).map((g) => Math.round(g * 1000)), f ? [f.slug || f.tipo, f.tinta ? f.tinta.map((g) => Math.round(g * 1000)) : 0, f.escala || 0] : 0]);
}
_material(e) {
const f = this._chaveMat(e);
let g = this.mats.get(f);
if (!g) {
const h = Object.assign({}, e); if (h.textura && h.textura.slug) { h.textura = Object.assign({}, h.textura); delete h.textura.slug; }
g = this.vivo._material(h); g.userData.cenaObj = true; this.mats.set(f, g);
}
return g;
}
_ctx() {
const e = window.RenderMat, f = window.BimRender;
return {
origem: [0, 0, 0], RM:e,
mapear: (g) => e.mapear(g, {}),
params: (g, h, i) => (f && f._params ? f._params(g, h, i) : e.parametros(g, { cor: h && h.cor, nome:i }))
};
}
_origem() { const e = this.vivo._origemCena; return e && e.length >= 3 ? e : [0, 0, 0]; }
async sincronizar(e, f) {
f = f || {}; if (Array.isArray(e)) this._lista = e;
const g = this.vivo, h = d(); if (!h) throw new Error('js/bimcenaobjs.js não carregou');
if (!g.scene) return { ok: false, motivo: 'a cena ainda não existe' };
this._semear();
if (!this.grupo.parent) g.scene.add(this.grupo);
const i = (e || []).map((o) => h.normalizar(o));
const j = h.orcamento(i);
if (!j.ok) return { ok: false, motivo: j.motivo, n: j.n, triangulos: j.triangulos };
const k = this._origem(), l = { ok: true, criados: 0, atualizados: 0, removidos: 0, recusados: [], luzes: { total: 0, acesas: 0, semFotometria: [] } };
const m = new Set(i.map((o) => o.id));
this.itens.forEach((o, p) => { if (!m.has(p)) { this._remover(p); l.removidos++; } });
const n = [];
for (const o of i) {
const p = h.item(o.item);
if (!p) { l.recusados.push({ id: o.id, motivo: 'item desconhecido: ' + o.item }); continue; }
const q = o.pos[0] - k[0], r = o.pos[1] - k[1], s = o.pos[2] - k[2];
if (p.tipo === 'arvore') {
n.push({ sp: p.ref.sp, x: q, y: r, z: s, yaw: o.rotY, esc: o.esc, ref: o.id });
const w = this.itens.get(o.id); if (!w) l.criados++; else l.atualizados++;
this.itens.set(o.id, { arvore: true, sig: JSON.stringify(o), obj: o, meshes: [], luzes: [] });
continue;
}
const t = o.item + '|' + JSON.stringify(o.par), u = JSON.stringify([o.item, o.pos, o.rotY, o.esc, o.par, o.comando]);
let v = this.itens.get(o.id);
if (v && v.sig === u && !f.forcar) continue;
if (v && v.gkey !== t) { this._remover(o.id); v = null; }
if (!v) {
const w = this._geometria(p, o, t);
if (!w.ok) { l.recusados.push({ id: o.id, motivo: w.motivo }); continue; }
v = { gkey:t, meshes: [], luzes: [], arvore: false };
const x = this.geos.get(t); x.refs++;
x.geos.forEach((y) => {
const z = new a.Mesh(y.geo, this._material(y.params));
z.castShadow = !(z.material.transmission > 0); z.receiveShadow = true;
z.userData.entorno = true; z.userData.cenaObj = o.id; z.matrixAutoUpdate = true;
z.visible = false; z.userData.cenaEsperando = true;
this.grupo.add(z); v.meshes.push(z);
});
l.criados++;
} else l.atualizados++;
v.sig = u; v.obj = o;
v.meshes.forEach((w) => { w.position.set(q, r, s); w.rotation.set(0, o.rotY, 0); w.scale.setScalar(o.esc); w.updateMatrixWorld(true); });
if (p.tipo === 'luz') this._luzes(v, p, o, l);
this.itens.set(o.id, v);
}
this.itens.forEach((o) => { l.luzes.total += o.luzes.length; l.luzes.acesas += o.luzes.filter((p) => p.userData.ligada).length; });
l.arvores = n.length;
if (n.length || this._tinhaArvores) {
try { l.entorno = await this._arvores(n); } catch (o) { l.entorno = { erro: String(o && o.message || o) }; try { console.warn('árvores da cena:', o); } catch (p) { } }
this._tinhaArvores = n.length > 0;
}
g._luzesDoDia();
if (g.sol) g.sol.shadow.needsUpdate = true;
if (this._sel && !this.itens.has(this._sel)) this.realcar(null);
else if (this._sel) this.realcar(this._sel);
g.mexeu();
l.n = i.length; l.triangulos = h.orcamento(i).triangulos;
await this._esperarTexturas();
this.ultimo = l;
return l;
}
async _esperarTexturas() {
const e = this.vivo;
if (e._pend && e._pend.length) { const f = e._pend.splice(0); await Promise.all(f); }
e.scene.traverse((f) => {
if (!(f.userData && f.userData.cenaObj) || !f.material) return;
const g = f.material; ['map', 'normalMap', 'roughnessMap'].forEach((h) => { if (g[h] && (g[h].userData.erro || !g[h].image)) { g[h] = null; g.needsUpdate = true; } });
if (f.userData.cenaEsperando) { f.userData.cenaEsperando = false; f.visible = true; }
});
}
_geometria(e, f, g) {
let h = this.geos.get(g);
if (h) return { ok: true };
const i = d(), j = i.normalizar({ id: f.id, item: f.item, pos: [0, 0, 0], rotY: 0, esc: 1, par: f.par });
const k = i.grupos(j, this._ctx());
if (!k.grupos.length) return { ok: false, motivo: (k.erros && k.erros[0]) || 'sem geometria' };
h = { geos: [], refs: 0 };
k.grupos.forEach((l) => {
const m = new a.BufferGeometry();
m.setAttribute('position', new a.BufferAttribute(l.pos, 3)); m.setAttribute('normal', new a.BufferAttribute(l.nor, 3));
m.setAttribute('uv', new a.BufferAttribute(l.uv, 2)); m.setIndex(new a.BufferAttribute(l.idx, 1));
m.computeBoundingBox(); m.computeBoundingSphere();
h.geos.push({ geo:m, params: k.materiais[l.mat] });
});
h.caixa = k.caixa;
this.geos.set(g, h);
return { ok: true };
}
_luzes(e, f, g, h) {
const i = this.vivo, j = d(), k = this._origem();
const l = j.luz(g, Object.assign(this._ctx(), { origem: k }));
if (!l.luzes.length) { h.luzes.semFotometria.push({ id: g.id, motivo: l.motivo }); return; }
e.luzDados = l.luzes; h.luzes.guardadas = (h.luzes.guardadas || 0) + 1;
if (!this.luzTempoReal) { e.luzes.forEach((n) => this._tirarLuz(n)); e.luzes = []; return; }
const m = i.scene;
if (e.luzes.length === l.luzes.length) {
l.luzes.forEach((n, o) => this._ajustarLuz(e.luzes[o], n));
return;
}
e.luzes.forEach((n) => this._tirarLuz(n)); e.luzes = [];
l.luzes.forEach((n) => {
let o;
if (n.tipo === 'painel') {
o = new a.RectAreaLight(c(n.cor), n.intensidade, n.circular ? n.largura * 0.886 : n.largura, n.circular ? n.largura * 0.886 : n.profundidade);
} else if (n.tipo === 'spot') {
o = new a.SpotLight(c(n.cor), n.intensidade, 0, n.angulo / 2 * Math.PI / 180, 0.3, 2); m.add(o.target);
} else o = new a.PointLight(c(n.cor), n.intensidade, 0, 2);
this._ajustarLuz(o, n);
o.userData.id = n.id; o.userData.base = n.intensidade; o.userData.ligada = n.ligada !== false; o.userData.cena = true; o.userData.objeto = g.id;
o.visible = o.userData.ligada;
i.luzes[n.id] = o; m.add(o); e.luzes.push(o);
});
}
_ajustarLuz(e, f) {
const g = f.posicao;
if (f.tipo === 'painel') { e.position.set(g[0], g[1], g[2]); e.rotation.order = 'YXZ'; e.rotation.y = f.rotY || 0; e.rotation.x = f.rotX == null ? -Math.PI / 2 : f.rotX; }
else if (f.tipo === 'spot') { e.position.set(g[0], g[1], g[2]); const h = f.dir || [0, -1, 0]; e.target.position.set(g[0] + h[0], g[1] + h[1], g[2] + h[2]); e.target.updateMatrixWorld(); }
else e.position.set(g[0], g[1] - 0.05, g[2]);
e.userData.base = f.intensidade;
}
_tirarLuz(e) {
const f = this.vivo; if (e.parent) e.parent.remove(e); if (e.target && e.target.parent) e.target.parent.remove(e.target);
delete f.luzes[e.userData.id]; try { e.dispose && e.dispose(); } catch (g) { }
}
async luzesReais(e) { this.luzTempoReal = !!e; return this.sincronizar(this._lista || [], { forcar: true }); }
ligar(e, f) {
const g = this.itens.get(e); if (!g) return false;
g.luzes.forEach((h) => { h.userData.ligada = !!f; }); this.vivo._luzesDoDia(); this.vivo.mexeu(); return !!f;
}
async _arvores(e) {
const f = this.vivo;
if (!f.entorno) {
const h = await import('./bimentorno.js');
const i = new h.Entorno({ qualidade: String(f.qual && f.qual.nome || 'alta').toLowerCase(), aniso: f.aniso, auto: false });
i._camera = f.camera; f.scene.add(i.grupo); f.entorno = i; i.ligar(true);
}
this._arvoresUlt = e;
const g = await f.entorno.definirManual(e.concat(f.infra && f.infra.ativo ? f.infra.arvores() : []));
f.mexeu();
if (f.sol) f.sol.shadow.needsUpdate = true;
return g;
}
arvoresAuto(e) { const f = this.vivo.entorno; if (!f || !f.definirAuto) return false; f.definirAuto(!!e); this.vivo.mexeu(); return !!e; }
_remover(e) {
const f = this.itens.get(e); if (!f) return;
f.meshes.forEach((g) => { if (g.parent) g.parent.remove(g); });
f.luzes.forEach((g) => this._tirarLuz(g));
if (f.gkey) {
const g = this.geos.get(f.gkey);
if (g && --g.refs <= 0) { g.geos.forEach((h) => { try { h.geo.dispose(); } catch (i) { } }); this.geos.delete(f.gkey); }
}
this.itens.delete(e);
}
_raio(e, f) { const g = new a.Raycaster(); g.setFromCamera(new a.Vector2(e * 2 - 1, 1 - f * 2), this.vivo.camera); return g; }
escolher(e, f) {
const g = this._raio(e, f);
this.grupo.updateMatrixWorld(true);
const h = g.intersectObjects(this.grupo.children, false).filter((k) => k.object.userData && k.object.userData.cenaObj);
let i = h.length ? { d: h[0].distance, id: h[0].object.userData.cenaObj } : null;
const j = this.vivo.entorno;
if (j && j.arvores) {
j.arvores.forEach((k) => {
if (!k.manual || !k.ref) return;
const l = k.h * k.esc, m = new a.Vector3(k.x, k.y + l * (k.tipo === 'arvore' ? 0.55 : 0.5), k.z), n = Math.max(0.5, k.r * k.esc * (k.tipo === 'arvore' ? 0.8 : 0.9));
const o = g.ray, p = o.origin.clone().sub(m), q = p.dot(o.direction), r = p.dot(p) - n * n, s = q * q - r;
if (s < 0) return; const t = -q - Math.sqrt(s); if (t < 0) return;
if (!i || t < i.d) i = { d: t, id: k.ref };
});
}
return i ? i.id : null;
}
pontoNoChao(e, f) { return this._pontoDoRaio(this._raio(e, f)); }
pontoAbaixo(e, f, g) {
const h = this._origem(), i = new a.Raycaster(new a.Vector3(e - h[0], (g == null ? 200 : g) - h[1], f - h[2]), new a.Vector3(0, -1, 0));
return this._pontoDoRaio(i);
}
_pontoDoRaio(e) {
const f = this.vivo; e.far = 600;
f.scene.updateMatrixWorld(true);
const g = e.intersectObjects(f.scene.children, true).filter((k) => {
const l = k.object; if (!l.isMesh || l.isInstancedMesh || !k.face) return false;
for (let n = l; n; n = n.parent) if (n.userData && (n.userData.entorno || n.userData.cenaObj || n.userData.verso)) return false;
const m = Array.isArray(l.material) ? l.material[0] : l.material; if (m && m.transmission > 0) return false;
return true;
});
if (!g.length) return null;
const h = g.find((k) => k.face.normal.clone().transformDirection(k.object.matrixWorld).y > 0.5) || g[0];
const i = this._origem(), j = h.point;
return [j.x + i[0], j.y + i[1], j.z + i[2]];
}
realcar(e) {
if (this._caixaSel) { if (this._caixaSel.parent) this._caixaSel.parent.remove(this._caixaSel); try { this._caixaSel.geometry.dispose(); } catch (p) { } this._caixaSel = null; }
this._sel = e || null; if (!e) { this.vivo.mexeu(); return null; }
const f = this.itens.get(e); if (!f) { this._sel = null; return null; }
const g = new a.Box3();
if (f.arvore) {
const p = this.vivo.entorno && this.vivo.entorno.arvores.find((s) => s.ref === e); if (!p) return null;
const q = p.h * p.esc, r = Math.max(0.4, p.r * p.esc * 0.8); g.set(new a.Vector3(p.x - r, p.y, p.z - r), new a.Vector3(p.x + r, p.y + q, p.z + r));
} else { f.meshes.forEach((p) => { p.updateMatrixWorld(true); g.union(new a.Box3().setFromObject(p)); }); }
if (g.isEmpty()) return null;
const h = g.min, i = g.max, j = [[h.x, h.y, h.z], [i.x, h.y, h.z], [i.x, h.y, i.z], [h.x, h.y, i.z], [h.x, i.y, h.z], [i.x, i.y, h.z], [i.x, i.y, i.z], [h.x, i.y, i.z]];
const k = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]], l = [];
k.forEach(([p, q]) => { l.push(...j[p], ...j[q]); });
const m = new a.BufferGeometry(); m.setAttribute('position', new a.BufferAttribute(new Float32Array(l), 3));
const n = new a.LineBasicNodeMaterial({ color: b }); n.fog = false;
const o = new a.LineSegments(m, n); o.frustumCulled = false; o.userData.entorno = true; o.userData.selecao = true; o.layers.set(1);
this.vivo.scene.add(o); this._caixaSel = o; this.vivo.mexeu();
return { min: g.min.toArray(), max: g.max.toArray() };
}
trajetoriaSol(e, f, g, h) {
if (this._trajSol) { this.vivo.scene.remove(this._trajSol); this._trajSol.traverse((r) => { if (r.geometry) r.geometry.dispose(); if (r.material) r.material.dispose(); }); this._trajSol = null; }
if (!e || e.length < 2 || !this.vivo.scene) { this.vivo.mexeu(); return 0; }
const i = f || [0, 0, 0], j = g || 20, k = new a.Group(); k.name = 'estudo-solar';
const l = (r) => [i[0] + r[0] * j, i[1] + r[1] * j, i[2] + r[2] * j], m = [], n = [];
e.forEach((r) => m.push(...l(r.direcao)));
const o = new a.BufferGeometry(); o.setAttribute('position', new a.BufferAttribute(new Float32Array(m), 3));
const p = new a.LineBasicNodeMaterial({ color: 0xffb000 }); p.fog = false; p.depthTest = false;
const q = new a.Line(o, p); q.frustumCulled = false; q.renderOrder = 999; k.add(q);
e.forEach((r) => { if (r.min % 60 === 0) n.push(...i, ...l(r.direcao)); });
if (n.length) {
const r = new a.BufferGeometry(); r.setAttribute('position', new a.BufferAttribute(new Float32Array(n), 3));
const s = new a.LineBasicNodeMaterial({ color: 0xffd27a, transparent: true, opacity: 0.35 }); s.fog = false;
const t = new a.LineSegments(r, s); t.frustumCulled = false; k.add(t);
}
if (h) {
const r = new a.BufferGeometry(); r.setAttribute('position', new a.BufferAttribute(new Float32Array([...i, ...l(h)]), 3));
const s = new a.LineBasicNodeMaterial({ color: 0xff5a00 }); s.fog = false; s.depthTest = false;
const t = new a.Line(r, s); t.frustumCulled = false; t.renderOrder = 1000; k.add(t);
}
k.traverse((r) => { r.userData.entorno = true; r.userData.selecao = true; r.layers.set(1); });
this.vivo.scene.add(k); this._trajSol = k; this.vivo.mexeu();
return e.length;
}
info() {
const e = { total: 0, acesas: 0, noTempoReal: 0, noAtlas: false, luzReal: !!this.luzTempoReal, nota: 'a luz de objeto acende só no tempo real (limite de 12 luzes) e só com luzesReais(true), que recompila a cena (minutos em cena pesada); não entra no atlas nem nos comandos do projeto' };
this.itens.forEach((f) => { e.total += f.luzDados ? f.luzDados.length : f.luzes.length; f.luzes.forEach((g) => { if (g.userData.ligada) e.acesas++; if (g.visible) e.noTempoReal++; }); });
return { objetos: this.itens.size, malhas: this.grupo.children.length, materiais: this.mats.size, luzes: e, entorno: this.vivo.entorno ? { manuais: this.vivo.entorno.info && this.vivo.entorno.info.manuais || 0 } : null, ultimo: this.ultimo };
}
aoLimpar() {
this.itens.forEach((e) => { e.luzes = []; e.meshes = []; });
this.itens.clear(); this.geos.forEach((e) => e.geos.forEach((f) => { try { f.geo.dispose(); } catch (g) { } })); this.geos.clear();
this.mats.clear(); this._semeado = false; this._sel = null; this._caixaSel = null;
}
descartar() {
this.itens.forEach((e, f) => this._remover(f));
if (this._caixaSel) { try { this._caixaSel.geometry.dispose(); } catch (e) { } this._caixaSel = null; }
if (this.grupo.parent) this.grupo.parent.remove(this.grupo);
this.geos.forEach((e) => e.geos.forEach((f) => { try { f.geo.dispose(); } catch (g) { } })); this.geos.clear(); this.mats.clear();
}
}
