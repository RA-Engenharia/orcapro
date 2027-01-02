/*RA:552d3dbd0f9cab4e1dbcc1973c3d2c05:dd065f598bc5e36164eb1563bcfc768c*/
(function (a) {
"use strict";
var b = 400000;
var c = 100;
var d = 96;
var e = 72;
function f(j, k) {
var l = a.BimExplodir, m = a.BimCotaViva;
var n = l.novoEstado(), o = null, p = {}, q = 0, r = [], s = false;
var t = l.novoEstado(), u = {}, v = null, w = { cotasAuto: true, cartao: true, clique: true, base: 0, topo: null }, x = null, y = null, z = false, A = false, B = null;
var C = null, D = null, E = {}, F = false;
var G = { on: false, g: null, lin: null, linPos: null, sprites: [], tex: {}, nTex: 0, ordemTex: [], nDispose: 0, ultimo: 0, sigCam: null, k: -1, itens: [], marcas: [], seq: 0, foco: -1 };
var H = null;
var I = null, J = null, K = false, L = 0, M = [];
var N = new k.Matrix4(), O = new k.Matrix4(), P = new k.Vector3(), Q = new k.Vector3(), R = new k.Vector3();
function S() { return j.modelos || []; }
function T() {
var Tb = null;
try { Tb = a.BIM && a.BIM._coordMatriz ? a.BIM._coordMatriz() : null; } catch (Ub) { Tb = null; }
return (Tb && Tb.length === 16 && !l.ehIdentidade(Tb)) ? Tb : null;
}
function U(Tb) {
if (!Tb || typeof Tb !== "object") return 0;
if (!Tb.__explId) { try { Object.defineProperty(Tb, "__explId", { value: ++L, enumerable: false }); } catch (Ub) { return 0; } }
return Tb.__explId;
}
function V() {
var Tb = "";
S().forEach(function (Ub) { Tb += Ub.mid + ":" + U(Ub.grupo) + ":" + U(Ub.elementos) + ":" + (Ub.elementos ? Ub.elementos.length : 0) + ":" + (Ub.grupo ? Ub.grupo.children.length : 0) + "|"; });
if (S().some(W)) Tb += X().map(function (Ub) { return Ub.nome + "@" + Ub.y + "/" + (Ub.pe || ""); }).join(",");
return Tb;
}
function W(Tb) { return !!(Tb && Tb.editor && !(Tb.pavimentos || []).some(function (Ub) { return Ub && Ub.eids; })); }
function X() {
var Tb = []; try { Tb = a.Bim2D && a.Bim2D.niveis ? a.Bim2D.niveis() || [] : []; } catch (Ub) { Tb = []; }
return Tb.map(function (Ub) { return { nome: Ub.nome, y: +Ub.y, pe: +(Ub.pe || Ub.peDireito || Ub.peDireitoDeclarado) || null }; });
}
var Y = new k.Box3();
function Z(Tb, Ub) {
var Vb = l.faixasDosNiveis(X()), Wb = {};
if (!Vb.length || !Tb.grupo) return;
Tb.grupo.children.forEach(function (Xb) {
if (!Xb.isMesh || Xb.userData.expressID == null || !Xb.geometry || !Xb.geometry.attributes || !Xb.geometry.attributes.position) return;
if (!Xb.geometry.boundingBox) Xb.geometry.computeBoundingBox();
Y.copy(Xb.geometry.boundingBox).applyMatrix4(Xb.userData._matFechada || Xb.matrix);
var Yb = Tb.mid + ":" + Xb.userData.expressID; if (isFinite(Y.min.y) && !(Wb[Yb] <= Y.min.y)) Wb[Yb] = Y.min.y;
});
Object.keys(Wb).forEach(function (Xb) { Ub[Xb] = l.pavimentoDaCota(Wb[Xb], Vb); });
}
function _() {
var Tb = V();
if (Tb === D && C) return C;
D = Tb; E = {}; $ = {}; M = [];
var Ub = [], Vb = 0, Wb = {}, Xb = false;
S().forEach(function (Yb) {
if (W(Yb)) { Z(Yb, Wb); Xb = true; }
var Zb = (Yb.pavimentos || []).filter(function (_b) { return _b && _b.eids; }).slice();
Zb.sort(function (_b, $b) { return (_b.y0 == null ? 1e9 : _b.y0) - ($b.y0 == null ? 1e9 : $b.y0); });
Zb.forEach(function (_b, $b) {
var ac = null; for (var bc = $b + 1; bc < Zb.length; bc++) if (Zb[bc].y0 != null && _b.y0 != null && Zb[bc].y0 > _b.y0 + 0.2) { ac = Zb[bc].y0; break; }
_b.eids.forEach(function (cc) { Wb[Yb.mid + ":" + cc] = { nome: _b.nome, y0: _b.y0, y1: ac }; });
});
if (Yb.grupo) Yb.grupo.children.forEach(function (_b) {
if (!_b.isMesh || _b.userData.expressID == null) return;
var $b = Yb.mid + ":" + _b.userData.expressID; if (!E[$b]) M.push($b); (E[$b] = E[$b] || []).push(_b);
});
});
S().forEach(function (Yb) {
(Yb.elementos || []).forEach(function (Zb) {
var _b = Wb[Zb.uid] || {};
if (Zb.vol) Vb++;
Ub.push({ uid: Zb.uid, modulo: Zb.vol ? Zb.vol.modulo : null, carimbo: Zb.vol ? (Zb.vol.explodir || "") : "", pav: _b.nome, y0: _b.y0, y1: _b.y1 });
});
});
C = l.plano(Ub, { matriz: T(), folga: Xb ? l.FOLGA_EDITOR : 0 });
C.nVol = Vb; C.nPecas = Ub.length;
return C;
}
var $ = {};
function aa(Tb) {
var Ub = null;
S().forEach(function (Vb) { if (Ub) return; (Vb.elementos || []).forEach(function (Wb) { if (!Ub && Wb.uid === Tb) Ub = Wb; }); });
return Ub;
}
function ba(Tb) {
var Ub = aa(Tb); if (!Ub || !Ub.vol) return null;
var Vb = Ub.vol, Wb = l.lerFuros(Vb.furos), Xb = l.lerLigacoes(Vb.ligacoes), Yb = l.lerFicha(Vb.ficha, a.location && a.location.origin);
return { uid: Tb, chave: Ub.chave, globalId: Ub.globalId, marca: Vb.marca || "", modulo: Vb.modulo || "", tipo: Vb.tipo || "", secao: Vb.secao || "",
comprimento: Vb.comprimento || "", furos: Wb, ligacoes: Xb, ficha: Yb, nFuros: Wb.length, nome: Ub.nome || "" };
}
function ca() {
var Tb = _();
return { modos: Tb.modos.map(function (Ub) { return { id: Ub.id, nome: Ub.nome, n: Ub.n }; }), auto: !!Tb.auto, nPecas: Tb.nPecas, nVol: Tb.nVol,
motivo: Tb.modos.length ? "" : (Tb.nPecas ? "As peças deste modelo estão todas no mesmo pavimento e nenhuma traz afastamento definido: não há o que explodir." : "Nenhum modelo aberto.") };
}
function da() {
var Tb = 0, Ub = false;
S().forEach(function (Vb) { if (Vb._agreg) { Ub = true; ea(Vb._agreg).forEach(function (Wb) { Tb += Wb.malha.geometry.attributes.position.count; }); } });
if (!Ub) Object.keys(E).forEach(function (Vb) { E[Vb].forEach(function (Wb) { if (Wb.geometry && Wb.geometry.attributes.position) Tb += Wb.geometry.attributes.position.count; }); });
return Tb;
}
function ea(Tb) { return Tb ? Tb.partes.concat(Tb.porMat || []) : []; }
function fa(Tb) { return Tb && Tb.userData ? (Tb.userData.mid + ":" + Tb.userData.expressID) : null; }
function ga(Tb, Ub, Vb, Wb, Xb, Yb, Zb) {
var _b = Ub.array, $b = Tb._explBase, ac = false;
if (!$b || $b.arr !== _b) { $b = Tb._explBase = { arr: _b, base: new Float32Array(_b), gen: -1, lista: null }; }
if ($b.gen !== q) {
_b.set($b.base);
$b.lista = [];
for (var bc = 0; bc < Vb.length; bc++) {
var cc = Vb[bc], dc = fa(cc.ref), ec = dc ? p[dc] : null, fc = dc ? u[dc] : null;
if (ec || fc) $b.lista.push({ ini: cc[Yb], n: cc[Zb], d: ec, s: fc });
}
$b.gen = q; $b.de = null; ac = true;
}
var gc = $b.base, hc = $b.lista;
for (var ic = 0; ic < hc.length; ic++) {
var jc = hc[ic], kc = (jc.d ? jc.d[0] * Wb : 0) + (jc.s ? jc.s[0] * Xb : 0), lc = (jc.d ? jc.d[1] * Wb : 0) + (jc.s ? jc.s[1] * Xb : 0), mc = (jc.d ? jc.d[2] * Wb : 0) + (jc.s ? jc.s[2] * Xb : 0), nc = jc.ini * 3, oc = nc + jc.n * 3;
for (; nc < oc; nc += 3) { _b[nc] = gc[nc] + kc; _b[nc + 1] = gc[nc + 1] + lc; _b[nc + 2] = gc[nc + 2] + mc; }
}
if (hc.length || Wb === 0 || ac) {
if (o === "camadas" && hc.length && Ub.updateRange && !ac && $b.ver === Ub.version) {
if ($b.de == null) { $b.de = Infinity; $b.ate = 0; hc.forEach(function (pc) { $b.de = Math.min($b.de, pc.ini * 3); $b.ate = Math.max($b.ate, (pc.ini + pc.n) * 3); }); }
Ub.updateRange.offset = $b.de; Ub.updateRange.count = $b.ate - $b.de;
} else if (Ub.updateRange) { Ub.updateRange.offset = 0; Ub.updateRange.count = -1; }
Ub.needsUpdate = true; $b.ver = Ub.version;
}
}
function ha(Tb, Ub) {
var Vb = Tb._explBase; if (!Vb) return;
if (Vb.arr === Ub.array) { Ub.array.set(Vb.base); if (Ub.updateRange) { Ub.updateRange.offset = 0; Ub.updateRange.count = -1; } Ub.needsUpdate = true; }
Tb._explBase = null;
}
function ia(Tb) {
var Ub = j._focoFantasma ? j._focoFantasma() : null; if (!Ub || !Ub.cheio) return;
Tb(Ub.cheio, Ub.geo.attributes.position, "iniVert", "nVert");
if (Ub.linhasGeo) Tb(Ub.tracos, Ub.linhasGeo.attributes.position, "ini", "n");
}
function ja() { var Tb = Object.keys(p); Object.keys(u).forEach(function (Ub) { if (!p[Ub]) Tb.push(Ub); }); return Tb; }
function ka(Tb, Ub) {
if (Ub === undefined) Ub = t.k;
ja().forEach(function (Vb) {
var Wb = p[Vb], Xb = u[Vb], Yb = E[Vb] || [];
var Zb = (Wb ? Wb[0] * Tb : 0) + (Xb ? Xb[0] * Ub : 0), _b = (Wb ? Wb[1] * Tb : 0) + (Xb ? Xb[1] * Ub : 0), $b = (Wb ? Wb[2] * Tb : 0) + (Xb ? Xb[2] * Ub : 0);
for (var ac = 0; ac < Yb.length; ac++) {
var bc = Yb[ac], cc = bc.userData;
if (!cc._explPos0) {
cc._explPos0 = bc.position.clone(); cc._explQuat0 = bc.quaternion.clone(); cc._explEsc0 = bc.scale.clone();
if (!cc._matFechada) { cc._matFechada = bc.matrix.clone(); cc._explCriouMat = true; }
r.push(bc);
}
bc.position.set(cc._explPos0.x + Zb, cc._explPos0.y + _b, cc._explPos0.z + $b);
bc.updateMatrix(); bc.matrixWorldNeedsUpdate = true;
}
});
S().forEach(function (Vb) {
if (Vb._agreg) ea(Vb._agreg).forEach(function (Xb) {
if (Xb._explFc === undefined) { Xb._explFc = Xb.malha.frustumCulled; Xb.malha.frustumCulled = false; }
ga(Xb, Xb.malha.geometry.attributes.position, Xb.faixas, Tb, Ub, "iniVert", "nVert"); });
var Wb = j._arestasDoModelo ? j._arestasDoModelo(Vb.mid) : null;
if (Wb && Wb.ls) ga(Wb, Wb.ls.geometry.attributes.position, Wb.faixas, Tb, Ub, "ini", "n");
});
ia(function (Vb, Wb, Xb, Yb) { ga(Vb, Wb, Vb.faixas, Tb, Ub, Xb, Yb); });
s = true;
}
function la() {
r.forEach(function (Tb) {
var Ub = Tb.userData;
if (Ub._explPos0) { Tb.position.copy(Ub._explPos0); delete Ub._explPos0; }
if (Ub._explQuat0) { Tb.quaternion.copy(Ub._explQuat0); delete Ub._explQuat0; }
if (Ub._explEsc0) { Tb.scale.copy(Ub._explEsc0); delete Ub._explEsc0; }
if (Ub._explCriouMat) { delete Ub._matFechada; delete Ub._explCriouMat; }
Tb.updateMatrix(); Tb.matrixWorldNeedsUpdate = true;
});
r = [];
S().forEach(function (Tb) {
if (Tb._agreg) ea(Tb._agreg).forEach(function (Vb) { if (Vb._explFc !== undefined) { Vb.malha.frustumCulled = Vb._explFc; delete Vb._explFc; } ha(Vb, Vb.malha.geometry.attributes.position); });
var Ub = j._arestasDoModelo ? j._arestasDoModelo(Tb.mid) : null;
if (Ub && Ub.ls) ha(Ub, Ub.ls.geometry.attributes.position);
});
ia(function (Tb, Ub) { ha(Tb, Ub); });
s = false;
}
function ma() {
var Tb = false;
S().forEach(function (Ub) {
if (Ub._agreg) ea(Ub._agreg).forEach(function (Xb) { var Yb = Xb._explBase; if (!Yb || Yb.arr !== Xb.malha.geometry.attributes.position.array) Tb = true; });
var Vb = j._arestasDoModelo ? j._arestasDoModelo(Ub.mid) : null;
if (Vb && Vb.ls) { var Wb = Vb._explBase; if (!Wb || Wb.arr !== Vb.ls.geometry.attributes.position.array) Tb = true; }
});
ia(function (Ub, Vb) { if (!Ub._explBase || Ub._explBase.arr !== Vb.array) Tb = true; });
ja().forEach(function (Ub) { (E[Ub] || []).forEach(function (Vb) { if (!Vb.userData._explPos0) Tb = true; }); });
return Tb;
}
var na = false;
function oa() { return (typeof performance !== "undefined") ? performance.now() : Date.now(); }
function pa() {
if (!j.camera || !j.orbit || !j._voarCam) return false;
if ((j.xr && j.xr.on) || (j.fly && j.fly.on) || (j.planta && j.planta.on) || (j.corteL && j.corteL.on) || (j.trava && j.trava.on)) return false;
return true;
}
function qa() {
var Tb = j.camera; if (!pa()) return;
var Ub = new k.Box3().setFromObject(j.modelRoot); if (Ub.isEmpty()) return;
var Vb = [], Wb = new k.Vector3(), Xb = 0;
j.modelRoot.traverseVisible(function (Yb) { if (Yb.isMesh) Xb++; });
if (Xb <= 20000) {
j.modelRoot.updateMatrixWorld(true);
j.modelRoot.traverseVisible(function (Yb) {
if (!Yb.isMesh || !Yb.geometry) return;
if (!Yb.geometry.boundingBox) Yb.geometry.computeBoundingBox();
var Zb = Yb.geometry.boundingBox; if (!Zb) return;
[Zb.min.x, Zb.max.x].forEach(function (_b) { [Zb.min.y, Zb.max.y].forEach(function ($b) { [Zb.min.z, Zb.max.z].forEach(function (ac) { Wb.set(_b, $b, ac).applyMatrix4(Yb.matrixWorld); Vb.push([Wb.x, Wb.y, Wb.z]); }); }); });
});
}
if (!Vb.length) [Ub.min.x, Ub.max.x].forEach(function (Yb) { [Ub.min.y, Ub.max.y].forEach(function (Zb) { [Ub.min.z, Ub.max.z].forEach(function (_b) { Vb.push([Yb, Zb, _b]); }); }); });
J = ra(Vb, Ub);
}
function ra(Tb, Ub, Vb) {
var Wb = j.camera;
var Xb = Ub.getCenter(new k.Vector3()), Yb = Wb.position.clone().sub(j.orbit.target);
if (!(Yb.lengthSq() > 1e-6)) Yb.set(0.7, 0.55, 0.8);
Yb.normalize();
var Zb = new k.Vector3().crossVectors(Wb.up, Yb).normalize(), _b = new k.Vector3().crossVectors(Yb, Zb).normalize();
var $b = Infinity, ac = -Infinity, bc = Infinity, cc = -Infinity;
Tb.forEach(function (gc) { var hc = gc[0] - Xb.x, ic = gc[1] - Xb.y, jc = gc[2] - Xb.z, kc = hc * Zb.x + ic * Zb.y + jc * Zb.z, lc = hc * _b.x + ic * _b.y + jc * _b.z; if (kc < $b) $b = kc; if (kc > ac) ac = kc; if (lc < bc) bc = lc; if (lc > cc) cc = lc; });
Xb.addScaledVector(Zb, ($b + ac) / 2).addScaledVector(_b, (bc + cc) / 2);
var dc = l.distanciaParaCaber(Tb, [Xb.x, Xb.y, Xb.z], [Yb.x, Yb.y, Yb.z], [Zb.x, Zb.y, Zb.z], [_b.x, _b.y, _b.z], Wb.fov, Wb.aspect || 1, 1.06 / ((Vb && Vb.frac) || 1));
if (Vb && Vb.desc) Xb.addScaledVector(_b, -Vb.desc * 2 * dc * Math.tan(Wb.fov * Math.PI / 360));
var ec = Ub.getSize(new k.Vector3()).length() / 2;
if (Wb.far < dc + ec * 4) { Wb.far = dc + ec * 4; Wb.updateProjectionMatrix(); }
var fc = Xb.clone().add(Yb.multiplyScalar(dc));
j._voarCam(fc, Xb, 0.55);
return { p: fc.clone(), t: Xb.clone(), em: oa() };
}
function sa(Tb) {
var Ub = Math.max(0.02, Tb.p.distanceTo(Tb.t) * 0.01);
return (oa() - Tb.em < 700) || (j.camera.position.distanceTo(Tb.p) <= Ub && j.orbit.target.distanceTo(Tb.t) <= Ub);
}
function ta() {
var Tb = I, Ub = J; I = null; J = null;
if (!Tb || !Ub || !pa()) return false;
if (!sa(Ub)) return false;
j._voarCam(Tb.p, Tb.t, 0.55);
return true;
}
function ua(Tb, Ub) { var Vb = Math.max(0.02, Ub.p.distanceTo(Ub.t) * 0.01); return Tb.p.distanceTo(Ub.p) <= Vb && Tb.t.distanceTo(Ub.t) <= Vb; }
function va() {
var Tb = x, Ub = y; x = null; y = null; z = false;
if (!Tb || !Ub || !pa()) return false;
if (!sa(Ub)) return false;
j._voarCam(Tb.p, Tb.t, 0.55);
return true;
}
function wa() {
if (!pa()) return;
var Tb = new k.Box3(), Ub = [], Vb = j.modelRoot.matrixWorld, Wb = new k.Vector3();
j.modelRoot.updateMatrixWorld(true);
Object.keys(u).forEach(function (Xb) {
var Yb = Ia(Xb); if (!Yb) return;
l.cantos(l.desloca(Yb, Ja(Xb))).forEach(function (Zb) { Wb.set(Zb[0], Zb[1], Zb[2]).applyMatrix4(Vb); Ub.push([Wb.x, Wb.y, Wb.z]); Tb.expandByPoint(Wb); });
});
if (!Ub.length || Tb.isEmpty()) return;
y = ra(Ub, Tb, xa());
}
function xa() {
var Tb = j.renderer && j.renderer.domElement; if (!Tb || !pb || pb.hidden || !Tb.getBoundingClientRect) return null;
var Ub = pb.getBoundingClientRect(), Vb = Tb.getBoundingClientRect();
if (!(Vb.height > 0) || Ub.left >= Vb.right || Ub.right <= Vb.left) return null;
var Wb = (Ub.top + Ub.bottom) / 2 > (Vb.top + Vb.bottom) / 2, Xb = Wb ? Vb.bottom - Ub.top : Ub.bottom - Vb.top;
Xb = Math.max(0, Math.min(Vb.height * 0.5, Xb)); if (!Xb) return null;
return { frac: 1 - Xb / Vb.height, desc: (Wb ? 1 : -1) * Xb / (2 * Vb.height) };
}
function ya() { return n.alvo === 1 || n.k > 0 || !!n.movendo || s; }
function za() { return Object.keys(u).length > 0; }
function Aa() {
var Tb = j.selected; if (!Tb || !j._contornoSelecao) return;
try { Tb.updateMatrixWorld(true); j._contornoSelecao(Tb); } catch (Ub) {}
}
function Ba() {
if (!H) return;
var Tb = Ia(H.uid); if (!Tb) return;
var Ub = l.desloca(Tb, Ja(H.uid)), Vb = l.cantos(Ub), Wb = new k.Box3();
Vb.forEach(function (Xb) { Wb.expandByPoint(new k.Vector3(Xb[0], Xb[1], Xb[2])); });
Wb.applyMatrix4(j.modelRoot.matrixWorld);
if (j._enquadrarObj) j._enquadrarObj(Wb, 1.5);
}
function Ca(Tb) {
var Ub = _();
if (!Ub.modos.length) return { ok: false, motivo: ca().motivo };
var Vb = false; Ub.modos.forEach(function (Zb) { if (Zb.id === Tb) Vb = true; });
var Wb = Vb ? Tb : (o && Ub.modos.some(function (Zb) { return Zb.id === o; }) ? o : Ub.modos[0].id);
var Xb = ya(), Yb = Wb !== o;
n.dur = l.DURACAO;
if (!s && j._fecharPortasAgora) { try { j._fecharPortasAgora(); } catch (Zb) {} }
if (Yb) {
jb();
if (s) { n.t = 0; n.k = 0; n.movendo = false; ka(0, 0); la(); }
o = Wb; p = Ub.desl[Wb] || {}; q++;
}
F = da() > ((i && i.GRANDE) || b);
if (!Xb && !H && pa()) I = { p: j.camera.position.clone(), t: j.orbit.target.clone() };
l.ir(n, 1);
if (F) { n.t = 1; n.k = 1; n.movendo = false; ka(1); Aa(); }
G.k = -1;
if (H) na = false; else if (pa() && (!Xb || Yb)) na = true;
if (H) H.reenq = true;
return { ok: true, modo: Wb, n: Object.keys(p).length, grande: F, auto: !!Ub.auto };
}
function Da(Tb, Ub) {
if (!Tb) { if (o !== "camadas") return { ok: true }; n.dur = Ub || l.DURACAO; return Ea({ semEnquadrar: true }); }
if (ya() && o !== "camadas") return { ok: false, motivo: "O modelo já está explodido. Toque em Montar antes de abrir o telhado" };
_();
if (!s && j._fecharPortasAgora) { try { j._fecharPortasAgora(); } catch (Wb) {} }
if (!s) { jb(); o = "camadas"; p = Tb; q++; }
var Vb = 0; Object.keys(p).forEach(function (Wb) { (E[Wb] || []).forEach(function (Xb) { if (Xb.geometry && Xb.geometry.attributes.position) Vb += Xb.geometry.attributes.position.count; }); });
F = Vb > ((i && i.GRANDE) || b);
n.dur = Ub || l.DURACAO; l.ir(n, 1); na = false; I = null; J = null; G.k = -1;
if (F) { n.t = 1; n.k = 1; n.movendo = false; ka(1); Aa(); }
return { ok: true, grande: F };
}
function Ea(Tb) {
if (Tb && Tb.agora) { var Ub = Fa(); return { ok: true, desfeita: Ub }; }
l.ir(n, 0); l.ir(t, 0);
if (F || !s) {
n.t = 0; n.k = 0; n.movendo = false;
t.t = 0; t.k = 0; t.alvo = 0; t.movendo = false; u = {}; q++;
if (s) { ka(0, 0); la(); Aa(); }
}
G.k = -1;
na = false; z = false;
if (y && !(Tb && Tb.semEnquadrar) && J && pa() && sa(y)) J = y;
x = null; y = null;
if (Tb && Tb.semEnquadrar) { I = null; J = null; } else ta();
kb();
if (H) H.reenq = true;
return { ok: true };
}
function Fa() {
if (!ya()) return false;
n.t = 0; n.k = 0; n.alvo = 0; n.movendo = false;
jb();
if (s) { ka(0, 0); la(); }
G.k = -1; na = false; I = null; J = null; if (H) H.reenq = false;
try { j.modelRoot.updateMatrixWorld(true); } catch (Tb) {}
Aa();
return true;
}
function Ga() { return (ya() ? (o || "-") + ":" + n.k.toFixed(3) + ":" + t.k.toFixed(3) + (za() ? ":" + (v ? v.modulo : "g") : "") : "-") + ":" + (G.on ? 1 : 0); }
function Ha() {
return { ativo: n.k > 0 || n.movendo || n.alvo === 1, modo: o, k: n.k, t: n.t, alvo: n.alvo, movendo: n.movendo, auto: C ? !!C.auto : false,
grande: F, nMover: Object.keys(p).length, aplicado: s, cotas: G.on, foco: H ? H.uid : null,
camGuardada: I ? [I.p.x, I.p.y, I.p.z] : null, camEnq: !!J,
camGrupo: x ? [x.p.x, x.p.y, x.p.z] : null, camEnqGrupo: !!y, k2: t.k, grupo: ib(), gancho: j._aoClicarPeca === sb };
}
function Ia(Tb) {
if ($[Tb] !== undefined) return $[Tb];
var Ub = aa(Tb), Vb = null;
if (Ub && Ub.vol && Ub.vol.caixa) Vb = l.caixaDoCarimbo(Ub.vol.caixa, T(), true);
$[Tb] = Vb; return Vb;
}
function Ja(Tb) {
var Ub = p[Tb], Vb = u[Tb];
return [(Ub ? Ub[0] * n.k : 0) + (Vb ? Vb[0] * t.k : 0), (Ub ? Ub[1] * n.k : 0) + (Vb ? Vb[1] * t.k : 0), (Ub ? Ub[2] * n.k : 0) + (Vb ? Vb[2] * t.k : 0)];
}
function Ka(Tb) { for (var Ub = Tb; Ub && Ub !== j.scene; Ub = Ub.parent) if (Ub.visible === false) return false; return true; }
function La(Tb) {
var Ub = E[Tb]; if (!Ub || !Ub.length) return true;
for (var Vb = 0; Vb < Ub.length; Vb++) if (Ka(Ub[Vb])) return true;
return false;
}
function Ma() {
var Tb = 2166136261;
for (var Ub = 0; Ub < M.length; Ub++) if (La(M[Ub])) Tb = Math.imul(Tb ^ (Ub + 1), 16777619) >>> 0;
return Tb;
}
function Na() {
var Tb = [], Ub = false;
S().forEach(function (Xb) {
(Xb.elementos || []).forEach(function (Yb) {
if (!Yb.vol || !Yb.vol.modulo) return;
var Zb = Ia(Yb.uid); if (!Zb) return;
Ub = true;
if (!La(Yb.uid)) return;
Tb.push({ modulo: Yb.vol.modulo, caixa: Zb, d: p[Yb.uid] || [0, 0, 0] });
});
});
if (Ub) return l.alvosPorModuloEVetor(Tb, n.k);
var Vb = {}, Wb = [];
S().forEach(function (Xb) {
(Xb.pavimentos || []).forEach(function (Yb) {
(Yb.eids || []).forEach(function (Zb) {
var _b = Xb.mid + ":" + Zb, $b = E[_b] || [];
$b.forEach(function (ac) {
if (!ac.geometry || !Ka(ac)) return;
if (!ac.geometry.boundingBox) ac.geometry.computeBoundingBox();
var bc = ac.geometry.boundingBox; if (!bc) return;
var cc = Vb[Yb.nome] = Vb[Yb.nome] || { min: [1e30, 1e30, 1e30], max: [-1e30, -1e30, -1e30], n: 0 };
for (var dc = 0; dc < 8; dc++) {
P.set((dc & 1) ? bc.max.x : bc.min.x, (dc & 2) ? bc.max.y : bc.min.y, (dc & 4) ? bc.max.z : bc.min.z).applyMatrix4(ac.matrix);
cc.min[0] = Math.min(cc.min[0], P.x); cc.min[1] = Math.min(cc.min[1], P.y); cc.min[2] = Math.min(cc.min[2], P.z);
cc.max[0] = Math.max(cc.max[0], P.x); cc.max[1] = Math.max(cc.max[1], P.y); cc.max[2] = Math.max(cc.max[2], P.z);
}
cc.n++;
});
});
});
});
Object.keys(Vb).forEach(function (Xb) { var Yb = Vb[Xb]; if (Yb.n) Wb.push({ id: Xb, caixa: l.caixaDosPontos(Yb.min, Yb.max), desl: [0, 0, 0], prioridade: Yb.n }); });
return Wb;
}
function Oa() {
var Tb = [];
Object.keys(u).forEach(function (Ub) {
var Vb = Ia(Ub); if (!Vb || !La(Ub)) return;
Tb.push({ id: Ub, caixa: Vb, desl: Ja(Ub), vol: Vb.meia[0] * Vb.meia[1] * Vb.meia[2] });
});
Tb.sort(function (Ub, Vb) { return (Vb.vol - Ub.vol) || (Ub.id < Vb.id ? -1 : (Ub.id > Vb.id ? 1 : 0)); });
Tb = Tb.slice(0, 40);
return Tb.map(function (Ub, Vb) { return { id: Ub.id, caixa: Ub.caixa, desl: Ub.desl, prioridade: Tb.length - Vb }; });
}
function Pa() {
var Tb = Ia(H.uid); if (!Tb) return [];
return [{ id: H.uid, caixa: l.desloca(Tb, Ja(H.uid)), desl: [0, 0, 0], prioridade: 1 }];
}
function Qa(Tb) {
if (G.tex[Tb]) return G.tex[Tb];
var Ub = (i && i.TETO_TEX) || d;
while (G.nTex >= Ub && G.ordemTex.length) {
var Vb = G.ordemTex.shift();
if (G.tex[Vb]) { G.tex[Vb].dispose(); delete G.tex[Vb]; G.nTex--; G.nDispose++; }
}
var Wb = document.createElement("canvas"), Xb = 40, Yb = 10, Zb = Wb.getContext("2d");
Zb.font = "bold " + Xb + "px Arial"; Wb.width = Math.ceil(Zb.measureText(Tb).width) + Yb * 2; Wb.height = Xb + Yb * 2;
Zb = Wb.getContext("2d"); Zb.font = "bold " + Xb + "px Arial"; Zb.textBaseline = "middle"; Zb.textAlign = "center";
var _b = Ra(), $b = _b === "#e6e6e6";
Zb.lineJoin = "round"; Zb.lineWidth = 9; Zb.strokeStyle = $b ? "rgba(0,0,0,.85)" : "rgba(255,255,255,.92)"; Zb.strokeText(Tb, Wb.width / 2, Wb.height / 2 + 2);
Zb.fillStyle = _b; Zb.fillText(Tb, Wb.width / 2, Wb.height / 2 + 2);
var ac = new k.CanvasTexture(Wb); ac.minFilter = k.LinearFilter; ac.generateMipmaps = false;
if (k.sRGBEncoding != null) ac.encoding = k.sRGBEncoding;
ac.userData = { razao: Wb.width / Wb.height };
G.tex[Tb] = ac; G.nTex++; G.ordemTex.push(Tb); return ac;
}
function Ra() {
var Tb = 0x151515; try { if (a.BimFundo) Tb = a.BimFundo.contorno(a.BimFundo.ler().fundo, 0x151515); } catch (Ub) {}
return "#" + ("000000" + Tb.toString(16)).slice(-6);
}
function Sa() {
if (G.g) return;
G.g = new k.Group(); G.g.name = "cotas-vivas";
G.linPos = new Float32Array(e * 5 * 6 + 64 * 12);
var Tb = new k.BufferGeometry(); Tb.setAttribute("position", new k.BufferAttribute(G.linPos, 3)); Tb.setDrawRange(0, 0);
G.lin = new k.LineSegments(Tb, new k.LineBasicMaterial({ color: new k.Color(Ra()), depthTest: false, transparent: true }));
G.lin.frustumCulled = false; G.lin.renderOrder = 997; G.lin.raycast = function () {};
G.g.add(G.lin); j.scene.add(G.g);
}
function Ta(Tb) {
var Ub = G.sprites[Tb];
if (!Ub) {
Ub = new k.Sprite(new k.SpriteMaterial({ depthTest: false, transparent: true }));
Ub.renderOrder = 999; Ub.raycast = function () {}; Ub.frustumCulled = false; G.g.add(Ub); G.sprites[Tb] = Ub;
}
return Ub;
}
function Ua() {
if (G.g) {
j.scene.remove(G.g);
if (G.lin) { G.lin.geometry.dispose(); G.lin.material.dispose(); }
G.sprites.forEach(function (Tb) { if (Tb && Tb.material) Tb.material.dispose(); });
Object.keys(G.tex).forEach(function (Tb) { G.tex[Tb].dispose(); });
}
G.g = null; G.lin = null; G.sprites = []; G.tex = {}; G.nTex = 0; G.ordemTex = []; G.itens = []; G.marcas = []; G.sigCam = null; G.k = -1;
}
function Va(Tb, Ub, Vb, Wb, Xb) {
var Yb, Zb;
P.copy(Tb).sub(Wb.position);
Wb.getWorldDirection(Q);
Yb = P.dot(Q);
Zb = Wb.isOrthographicCamera ? ((Wb.top - Wb.bottom) / (Wb.zoom || 1)) / Xb : (2 * Math.tan(Wb.fov * Math.PI / 360) * Math.max(Yb, 1e-4)) / Xb;
R.setFromMatrixColumn(Wb.matrixWorld, 0);
var _b = new k.Vector3().setFromMatrixColumn(Wb.matrixWorld, 1);
return new k.Vector3().copy(Tb).addScaledVector(R, (Vb[0] - Ub[0]) * Zb).addScaledVector(_b, -(Vb[1] - Ub[1]) * Zb);
}
function Wa(Tb, Ub, Vb) {
P.copy(Tb).sub(Ub.position); Ub.getWorldDirection(Q);
var Wb = P.dot(Q);
return Ub.isOrthographicCamera ? ((Ub.top - Ub.bottom) / (Ub.zoom || 1)) / Vb : (2 * Math.tan(Ub.fov * Math.PI / 360) * Math.max(Wb, 1e-4)) / Vb;
}
function Xa(Tb) {
if (!G.on) return;
var Ub = j.camera, Vb = j.renderer.domElement, Wb = Vb.clientWidth, Xb = Vb.clientHeight;
if (!(Wb > 0 && Xb > 0)) return;
var Yb = (typeof performance !== "undefined") ? performance.now() : Date.now();
_();
Ub.updateMatrixWorld(); j.modelRoot.updateMatrixWorld();
var Zb = Ub.matrixWorld.elements.join(",") + "|" + Ub.projectionMatrix.elements.join(",") + "|" + j.modelRoot.matrixWorld.elements.join(",") + "|" + Wb + "x" + Xb + "|" + n.k + "|" + t.k + "|" + (za() ? "G" : "") + "|" + (H ? H.uid : "") + "|" + Ma();
if (!Tb && (Zb === G.sigCam || Yb - G.ultimo < c)) return;
G.ultimo = Yb; G.sigCam = Zb; G.k = n.k;
Sa();
N.copy(Ub.projectionMatrix).multiply(Ub.matrixWorldInverse).multiply(j.modelRoot.matrixWorld);
O.copy(j.modelRoot.matrixWorld).invert();
var _b = new k.Vector3().copy(Ub.position).applyMatrix4(O);
var $b = H ? Pa() : (za() ? Oa() : Na());
var ac = Yb;
var bc = m.escolher($b, { pos: [_b.x, _b.y, _b.z], vp: N.elements.slice(), w: Wb, h: Xb }, H ? { anterior: G.anterior || {}, fontePx: 13, folgaPx: 16, minPx: 4, minM: 0.005 } : { anterior: G.anterior || {}, fontePx: 13, folgaPx: 16 });
G.anterior = m.memoria(bc);
var cc = Ra(); G.lin.material.color.set(cc);
var dc = G.linPos, ec = 0, fc = 0, gc = j.modelRoot.matrixWorld;
for (var hc = 0; hc < bc.length && hc < e; hc++) {
var ic = bc[hc];
var jc = new k.Vector3(ic.pa[0], ic.pa[1], ic.pa[2]).applyMatrix4(gc), kc = new k.Vector3(ic.pb[0], ic.pb[1], ic.pb[2]).applyMatrix4(gc);
var lc = Va(jc, ic.ea, ic.a, Ub, Xb), mc = Va(kc, ic.eb, ic.b, Ub, Xb);
ec = Ya(dc, ec, jc, lc); ec = Ya(dc, ec, kc, mc); ec = Ya(dc, ec, lc, mc);
var nc = ic.b[0] - ic.a[0], oc = ic.b[1] - ic.a[1], pc = Math.sqrt(nc * nc + oc * oc) || 1, qc = nc / pc, rc = oc / pc, sc = -rc, tc = qc, uc = 5;
var vc = (qc + sc) * uc / Math.SQRT2 * 1.0, wc = (rc + tc) * uc / Math.SQRT2 * 1.0;
ec = Ya(dc, ec, Va(lc, ic.a, [ic.a[0] - vc, ic.a[1] - wc], Ub, Xb), Va(lc, ic.a, [ic.a[0] + vc, ic.a[1] + wc], Ub, Xb));
ec = Ya(dc, ec, Va(mc, ic.b, [ic.b[0] - vc, ic.b[1] - wc], Ub, Xb), Va(mc, ic.b, [ic.b[0] + vc, ic.b[1] + wc], Ub, Xb));
var xc = new k.Vector3().addVectors(lc, mc).multiplyScalar(0.5), yc = [(ic.a[0] + ic.b[0]) / 2, (ic.a[1] + ic.b[1]) / 2];
var zc = Va(xc, yc, ic.xy, Ub, Xb);
var Ac = Ta(fc++), Bc = Qa(ic.txt);
Ac.material.map = Bc; Ac.material.rotation = ic.ang * Math.PI / 180; Ac.material.needsUpdate = true;
var Cc = 13 * 1.35 * Wa(zc, Ub, Xb);
Ac.position.copy(zc); Ac.scale.set(Cc * Bc.userData.razao, Cc, 1); Ac.visible = true;
Ac.center.set(0.5, 0.5); Ac.userData.texto = ic.txt; delete Ac.userData._rotOc; delete Ac.userData._rotDesl;
}
var Dc = H ? Za(Ub, Wb, Xb) : [];
G.marcas = Dc;
for (var Ec = 0; Ec < Dc.length && ec + 12 <= dc.length; Ec++) { var Fc = Dc[Ec]; ec = Ya(dc, ec, Fc.a, Fc.b); ec = Ya(dc, ec, Fc.c, Fc.d); }
for (var Gc = fc; Gc < G.sprites.length; Gc++) G.sprites[Gc].visible = false;
G.lin.geometry.attributes.position.needsUpdate = true; G.lin.geometry.setDrawRange(0, ec / 3);
j._vivasRev = (j._vivasRev || 0) + 1;
G.itens = bc; G.ms = Math.round(((typeof performance !== "undefined") ? performance.now() : Date.now()) - ac);
}
function Ya(Tb, Ub, Vb, Wb) { Tb[Ub++] = Vb.x; Tb[Ub++] = Vb.y; Tb[Ub++] = Vb.z; Tb[Ub++] = Wb.x; Tb[Ub++] = Wb.y; Tb[Ub++] = Wb.z; return Ub; }
function Za(Tb, Ub, Vb) {
var Wb = ba(H.uid), Xb = Ia(H.uid), Yb = [];
if (!Wb || !Xb || !Wb.furos.length) return Yb;
var Zb = l.desloca(Xb, Ja(H.uid)), _b = j.modelRoot.matrixWorld;
Wb.furos.forEach(function ($b) {
var ac = l.pontoDoFuro(Zb, $b);
var bc = new k.Vector3(ac[0], ac[1], ac[2]).applyMatrix4(_b);
var cc = 6 * Wa(bc, Tb, Vb), dc = new k.Vector3().setFromMatrixColumn(Tb.matrixWorld, 0).multiplyScalar(cc), ec = new k.Vector3().setFromMatrixColumn(Tb.matrixWorld, 1).multiplyScalar(cc);
Yb.push({ a: bc.clone().sub(dc), b: bc.clone().add(dc), c: bc.clone().sub(ec), d: bc.clone().add(ec), furo: $b });
});
return Yb;
}
function _a(Tb) {
var Ub = (Tb === undefined) ? !G.on : !!Tb;
if (Ub === G.on) return G.on;
G.on = Ub;
if (Ub) { Xa(true); } else Ua();
$a(G.on);
return G.on;
}
function $a(Tb) { try { var Ub = a.BimRibbon; if (Ub && Ub.setAtivo) Ub.setAtivo("cotas-vivas", !!Tb); } catch (Vb) {} }
function ab() {
var Tb = j.renderer.domElement;
return { on: G.on, k: n.k, w: Tb.clientWidth, h: Tb.clientHeight, n: G.itens.length, ms: G.ms || 0,
sprites: G.sprites.filter(function (Ub) { return Ub && Ub.visible; }).length, texturas: G.nTex, descartadas: G.nDispose, marcas: G.marcas.length,
itens: G.itens.map(function (Ub) { return { alvo: Ub.alvo, eixo: Ub.eixo, aresta: Ub.aresta, txt: Ub.txt, ang: Ub.ang, xy: Ub.xy, a: Ub.a, b: Ub.b, caixaTexto: Ub.caixaTexto }; }) };
}
function bb() { G.ultimo = 0; G.sigCam = null; Xa(true); return ab(); }
function cb(Tb) {
var Ub = aa(Tb), Vb = Ia(Tb);
if (!Ub || !Ub.vol || !Vb) return { ok: false, motivo: "a peça não traz a caixa do carimbo" };
if (!H) H = { uid: Tb, p: j.camera.position.clone(), t: j.orbit.target.clone(), reenq: false };
else H.uid = Tb;
Ba();
var Wb = j._raioXChaves ? j._raioXChaves([Ub.chave], false) : 0; fb();
H.sel = j._selN || 0; H.chave = Ub.chave;
G.anterior = {};
_a(true); G.sigCam = null;
return { ok: true, uid: Tb, raioX: Wb };
}
function db() {
if (!H) return { ok: false };
var Tb = H; H = null;
if (j._limparRaioX) j._limparRaioX();
if (v) gb();
if (j._voarCam) j._voarCam(Tb.p, Tb.t, 0.55);
G.anterior = {}; G.sigCam = null;
return { ok: true };
}
function eb() { try { Fb(); } catch (Tb) {} if (B) { try { B(); } catch (Tb) {} } }
function fb() { if (j._hint) { try { j._hint(""); } catch (Tb) {} } }
function gb() {
if (!v || !j._raioXChaves) return 0;
var Tb = j._raioXChaves(v.chaves, w.cartao ? false : v.titulo + " em destaque; o resto fica translúcido. Fechar tira o destaque."); if (w.cartao) fb(); v.sel = j._selN || 0; return Tb;
}
function hb(Tb) {
var Ub = aa(Tb); if (!Ub || !Ub.vol || !Ub.vol.modulo) return null;
var Vb = Ub.vol.modulo, Wb = [], Xb = [], Yb = {}, Zb = [], _b = null;
S().forEach(function (dc) {
if (_b) return;
var ec = (dc.elementos || []).some(function (fc) { return fc.uid === Tb; });
if (ec) _b = dc;
});
if (!_b) return null;
(_b.elementos || []).forEach(function (dc) {
if (!dc.vol || dc.vol.modulo !== Vb || !La(dc.uid)) return;
Wb.push(dc.uid); Xb.push(dc.chave);
var ec = l.lerFicha(dc.vol.ficha, a.location && a.location.origin);
if (ec) { if (!Yb[ec.url]) { Yb[ec.url] = { f: ec, n: 0 }; Zb.push(ec.url); } Yb[ec.url].n++; }
});
var $b = null; Zb.forEach(function (dc) { if (!$b || Yb[dc].n > Yb[$b].n) $b = dc; });
var ac = l.lerFicha(Ub.vol.ficha, a.location && a.location.origin);
if (ac && Yb[ac.url]) $b = ac.url;
var bc = function (dc) { return { titulo: dc.titulo, url: dc.url, pagina: dc.pagina, rotulo: dc.titulo + (dc.pagina ? ", página " + dc.pagina : "") }; };
var cc = Zb.map(function (dc) { return bc(Yb[dc].f); }).sort(function (dc, ec) { return (Number(dc.pagina) || 0) - (Number(ec.pagina) || 0); });
return { modulo: Vb, mid: _b.mid, titulo: l.tituloDoGrupo(Vb), n: Wb.length, ficha: $b ? bc(Yb[$b].f) : null, fichas: cc, uids: Wb, chaves: Xb };
}
function ib() {
var Tb = v;
return { escolhido: !!Tb, aberto: !!(Tb && Tb.aberto), modulo: Tb ? Tb.modulo : null, mid: Tb ? Tb.mid : null, titulo: Tb ? Tb.titulo : "", n: Tb ? Tb.n : 0, temFicha: !!(Tb && Tb.ficha), ficha: Tb ? Tb.ficha : null,
k2: t.k, movendo: !!t.movendo, nMoveis: Object.keys(u).length, uids: Tb ? Tb.uids.slice() : [], raioX: j._raioXAtivo ? j._raioXAtivo() : 0 };
}
function jb() {
var Tb = !!v || za() || t.k > 0 || t.movendo;
t.t = 0; t.k = 0; t.alvo = 0; t.movendo = false; t.mudou = false;
if (za()) { if (s) ka(n.k, 0); u = {}; q++; Aa(); }
x = null; y = null; z = false;
kb();
if (Tb) { G.k = -1; G.anterior = {}; G.sigCam = null; }
}
function kb() {
var Tb = !!v; v = null; rb = null;
if (Tb && !H && j._limparRaioX) j._limparRaioX();
if (A) { A = false; if (!H) _a(false); }
if (Tb) eb();
}
function lb(Tb) {
if (n.alvo !== 1) return { ok: false, motivo: "Abra a vista explodida antes de escolher um módulo." };
var Ub = hb(Tb);
if (!Ub) return { ok: false, motivo: "Esta peça não faz parte de um módulo com volumetria." };
if (v && v.modulo === Ub.modulo && v.mid === Ub.mid) { v.ficha = Ub.ficha; v.fichas = Ub.fichas; eb(); return { ok: true, igual: true, grupo: ib() }; }
if (v || za()) jb();
if (H) db();
Ub.aberto = false; Ub.sel = null; v = Ub;
gb();
G.k = -1;
eb();
return { ok: true, raioX: j._raioXAtivo ? j._raioXAtivo() : 0, grupo: ib() };
}
function mb() {
if (!v) return { ok: false, motivo: "Escolha um módulo antes." };
if (v.aberto) return { ok: true, igual: true, grupo: ib() };
if (v.n < 2) return { ok: false, motivo: "Este módulo tem uma peça só: não há o que abrir." };
if (za()) { var Tb = v; jb(); v = Tb; gb(); }
var Ub = [];
v.uids.forEach(function (Wb) {
var Xb = Ia(Wb); if (!Xb) return;
var Yb = p[Wb] || [0, 0, 0];
Ub.push({ uid: Wb, caixa: l.desloca(Xb, Yb) });
});
var Vb = l.planoDoGrupo(Ub, {});
if (!Object.keys(Vb).length) return { ok: false, motivo: "As peças deste módulo não trazem a caixa para abrir." };
if (pa()) {
if (na) { na = false; if (!J) J = { p: j.camera.position.clone(), t: j.orbit.target.clone(), em: oa() }; }
x = { p: j.camera.position.clone(), t: j.orbit.target.clone() };
z = true;
}
u = Vb; q++;
v.aberto = true;
l.ir(t, 1);
if (F) { t.t = 1; t.k = 1; t.movendo = false; ka(n.k, 1); Aa(); }
if (w.cotasAuto && !G.on) { _a(true); A = true; }
G.k = -1; G.anterior = {}; G.sigCam = null;
eb();
return { ok: true, n: Object.keys(Vb).length, grupo: ib() };
}
function nb() {
if (!v || !v.aberto) return { ok: false };
if (H) { var Tb = H; db(); if (y && ua(Tb, y)) y.em = oa(); }
v.aberto = false; rb = null;
l.ir(t, 0);
if (F) { t.t = 0; t.k = 0; t.movendo = false; if (s) ka(n.k, 0); u = {}; q++; Aa(); }
va();
if (A) { A = false; _a(false); }
G.k = -1; G.anterior = {}; G.sigCam = null;
eb();
return { ok: true, grupo: ib() };
}
function ob() {
var Tb = !!v || za();
if (!Tb) return { ok: false };
if (H) db();
if (v && v.aberto) nb();
kb();
return { ok: true };
}
var pb = null, qb = null, rb = null, sb = null, tb = null, ub = false;
function vb(Tb) { return String(Tb == null ? "" : Tb).replace(/[&<>"']/g, function (Ub) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[Ub]; }); }
function wb() {
var Tb = a.document; if (!Tb) return false;
try {
if (Tb.documentElement.getAttribute("data-tema") === "dark") return true;
if (j._visitante) return true;
if (Tb.querySelector(".pviva-escuro")) return true;
} catch (Ub) {}
return false;
}
function xb() {
var Tb = a.document; if (!Tb || Tb.getElementById("bimexp-css")) return;
var Ub = Tb.createElement("style"); Ub.id = "bimexp-css";
Ub.textContent = [
".bimexp-cartao{--bx-bg:#ffffff;--bx-tx:#1c2733;--bx-sub:#5b6875;--bx-bd:#c9d3de;--bx-pri:#1d5f9c;--bx-pri-tx:#ffffff;--bx-bt:#f2f6fa;position:fixed;left:50%;bottom:max(84px,var(--bimexp-base,0px));transform:translateX(-50%);z-index:2147483000;width:min(440px,calc(100vw - 24px));max-height:60vh;overflow:auto;box-sizing:border-box;background:var(--bx-bg);color:var(--bx-tx);border:1px solid var(--bx-bd);border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.28);padding:12px 14px;font:14px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}",
".bimexp-cartao.bimexp-escuro,.bimexp-ficha.bimexp-escuro{--bx-bg:#12263b;--bx-tx:#e3edf7;--bx-sub:#9fb2c8;--bx-bd:#24435f;--bx-pri:#5aa9e6;--bx-pri-tx:#06121f;--bx-bt:#183452}",
".bimexp-cartao[hidden],.bimexp-ficha[hidden]{display:none}",
".bimexp-cartao *{box-sizing:border-box}",
".bimexp-tit{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0 0 2px}.bimexp-tit b{font-size:16px}.bimexp-tit span{color:var(--bx-sub);font-size:12.5px}",
".bimexp-sub{color:var(--bx-sub);font-size:12.5px;margin:0 0 8px}",
".bimexp-acoes{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}",
".bimexp-bt{flex:1 1 130px;min-height:44px;min-width:44px;padding:8px 12px;border:1px solid var(--bx-bd);border-radius:10px;background:var(--bx-bt);color:var(--bx-tx);font:inherit;font-weight:600;cursor:pointer}",
".bimexp-bt.pri{background:var(--bx-pri);border-color:var(--bx-pri);color:var(--bx-pri-tx)}",
".bimexp-bt:focus-visible{outline:3px solid var(--bx-pri);outline-offset:2px}",
".bimexp-bt[disabled]{opacity:.55;cursor:not-allowed}",
".bimexp-motivo{color:var(--bx-sub);font-size:12.5px;margin:6px 0 0}",
".bimexp-peca{margin:8px 0 0;padding:8px 10px;border:1px solid var(--bx-bd);border-radius:10px}.bimexp-peca dl{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;margin:4px 0}.bimexp-peca dt{color:var(--bx-sub)}.bimexp-peca dd{margin:0}",
".bimexp-peca table{width:100%;border-collapse:collapse;font-size:12.5px}.bimexp-peca th,.bimexp-peca td{text-align:left;padding:2px 6px;border-bottom:1px solid var(--bx-bd)}",
".bimexp-cartao.bimexp-topo{top:var(--bimexp-topo,60px);bottom:auto;max-height:50vh}",
"@media (max-width:599px){.bimexp-cartao{left:0;right:0;bottom:var(--bimexp-base,0px);transform:none;width:auto;max-height:55vh;border-radius:14px 14px 0 0;padding-bottom:calc(14px + env(safe-area-inset-bottom,0px))}.bimexp-cartao.bimexp-topo{left:8px;right:8px;top:var(--bimexp-topo,60px);bottom:auto;border-radius:12px;padding-bottom:12px}}",
".bimexp-ficha{--bx-bg:#ffffff;--bx-tx:#1c2733;--bx-bd:#c9d3de;--bx-pri:#1d5f9c;--bx-pri-tx:#fff;--bx-bt:#f2f6fa;position:fixed;inset:0;z-index:2147483300;display:flex;flex-direction:column;background:rgba(8,14,22,.94);font:14px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}",
".bimexp-ficha-topo{display:flex;align-items:center;gap:6px;padding:8px 10px;background:var(--bx-bg);color:var(--bx-tx);border-bottom:1px solid var(--bx-bd);flex-wrap:wrap}.bimexp-ficha-topo b{flex:1;min-width:120px}",
".bimexp-ficha-topo .bimexp-bt{flex:0 0 auto;min-width:44px}",
".bimexp-ficha-palco{position:relative;flex:1;overflow:hidden;touch-action:none;cursor:grab}.bimexp-ficha-palco img{position:absolute;left:0;top:0;transform-origin:0 0;max-width:none;background:#fff;user-select:none;-webkit-user-drag:none}",
".bimexp-ficha-erro{position:absolute;left:12px;right:12px;top:70px;background:#fff8e6;border:1px solid #f3c77a;color:#6b4300;border-radius:10px;padding:12px}"
].join("\n");
(Tb.head || Tb.documentElement).appendChild(Ub);
}
function yb() { if (qb) { try { qb.parentNode.removeChild(qb); } catch (Tb) {} qb = null; } }
function zb(Tb, Ub) {
var Vb = a.document; if (!Vb || !Tb) return false;
var Wb = (Ub || []).filter(function (kc) { return l.urlFichaOk(kc.url, a.location && a.location.origin); }), Xb = -1;
Wb.forEach(function (kc, lc) { if (kc.url === Tb.url) Xb = lc; });
if (Wb.length < 2 || Xb < 0) { Wb = null; Xb = 0; }
if (!l.urlFichaOk(Tb.url, a.location && a.location.origin)) return false;
yb(); xb();
var Yb = Vb.createElement("div"); Yb.className = "bimexp-ficha" + (wb() ? " bimexp-escuro" : ""); Yb.setAttribute("data-bimexp", "ficha"); Yb.setAttribute("role", "dialog"); Yb.setAttribute("aria-label", "Ficha");
Yb.innerHTML = '<div class="bimexp-ficha-topo"><b data-bimexp="ficha-tit">' + vb(Tb.rotulo || Tb.titulo) + '</b>' +
(Wb ? '<button type="button" class="bimexp-bt" data-bimexp-acao="ficha-ant" aria-label="Folha anterior">\u2039</button><span data-bimexp="ficha-n"></span><button type="button" class="bimexp-bt" data-bimexp-acao="ficha-prox" aria-label="Próxima folha">\u203A</button>' : "") +
'<button type="button" class="bimexp-bt" data-bimexp-acao="ficha-menos" aria-label="Afastar">\u2212</button><button type="button" class="bimexp-bt" data-bimexp-acao="ficha-mais" aria-label="Aproximar">+</button>' +
'<button type="button" class="bimexp-bt" data-bimexp-acao="ficha-ajustar">Ajustar</button><button type="button" class="bimexp-bt pri" data-bimexp-acao="ficha-fechar">Fechar</button></div>' +
'<div class="bimexp-ficha-palco" data-bimexp="ficha-palco"><img alt="" data-bimexp="ficha-img"></div><div class="bimexp-ficha-erro" data-bimexp="ficha-erro" hidden></div>';
Vb.body.appendChild(Yb); qb = Yb;
var Zb = Yb.querySelector(".bimexp-ficha-palco"), _b = Yb.querySelector("img"), $b = Yb.querySelector(".bimexp-ficha-erro"), ac = { s: 1, tx: 0, ty: 0 };
function bc() { _b.style.transform = "translate(" + ac.tx + "px," + ac.ty + "px) scale(" + ac.s + ")"; }
function cc() {
if (!_b.naturalWidth) return;
var kc = Math.min(Zb.clientWidth / _b.naturalWidth, Zb.clientHeight / _b.naturalHeight, 1) || 1;
ac.s = kc; ac.tx = (Zb.clientWidth - _b.naturalWidth * kc) / 2; ac.ty = (Zb.clientHeight - _b.naturalHeight * kc) / 2; bc();
}
function dc(kc, lc, mc) { var nc = Math.max(0.05, Math.min(12, ac.s * kc)), oc = nc / ac.s; ac.tx = lc - (lc - ac.tx) * oc; ac.ty = mc - (mc - ac.ty) * oc; ac.s = nc; bc(); }
_b.onload = cc;
_b.onerror = function () {
$b.innerHTML = "<b>N\u00E3o consegui abrir a ficha pela rede.</b><br>" + vb(Tb.titulo) + (Tb.pagina ? ", p\u00E1gina " + vb(Tb.pagina) : "") + ". Confira a conex\u00E3o e tente de novo.";
$b.hidden = false;
};
function ec(kc) {
Xb = (kc + Wb.length) % Wb.length; Tb = Wb[Xb]; $b.hidden = true;
Yb.querySelector('[data-bimexp="ficha-tit"]').textContent = Tb.rotulo || Tb.titulo;
Yb.querySelector('[data-bimexp="ficha-n"]').textContent = (Xb + 1) + " de " + Wb.length;
_b.src = Tb.url;
}
if (Wb) ec(Xb); else _b.src = Tb.url;
Yb.addEventListener("click", function (kc) {
var lc = kc.target.closest ? kc.target.closest("[data-bimexp-acao]") : null; if (!lc) return; var mc = lc.getAttribute("data-bimexp-acao");
if (mc === "ficha-fechar") yb(); else if (mc === "ficha-ajustar") cc();
else if (mc === "ficha-ant" && Wb) ec(Xb - 1); else if (mc === "ficha-prox" && Wb) ec(Xb + 1);
else if (mc === "ficha-mais" || mc === "ficha-menos") dc(mc === "ficha-mais" ? 1.4 : 1 / 1.4, Zb.clientWidth / 2, Zb.clientHeight / 2);
});
Zb.addEventListener("wheel", function (kc) { kc.preventDefault(); var lc = Zb.getBoundingClientRect(); dc(kc.deltaY < 0 ? 1.2 : 1 / 1.2, kc.clientX - lc.left, kc.clientY - lc.top); }, { passive: false });
var fc = {}, gc = null, hc = 0;
function ic() { return Object.keys(fc).length; }
Zb.addEventListener("pointerdown", function (kc) {
fc[kc.pointerId] = { x: kc.clientX, y: kc.clientY }; try { Zb.setPointerCapture(kc.pointerId); } catch (mc) {}
if (ic() === 1) gc = { x: kc.clientX, y: kc.clientY, tx: ac.tx, ty: ac.ty };
else if (ic() === 2) { var lc = Object.keys(fc); hc = Math.hypot(fc[lc[0]].x - fc[lc[1]].x, fc[lc[0]].y - fc[lc[1]].y); gc = null; }
});
Zb.addEventListener("pointermove", function (kc) {
if (!fc[kc.pointerId]) return; fc[kc.pointerId] = { x: kc.clientX, y: kc.clientY };
if (ic() === 1 && gc) { ac.tx = gc.tx + kc.clientX - gc.x; ac.ty = gc.ty + kc.clientY - gc.y; bc(); }
else if (ic() === 2 && hc > 0) {
var lc = Object.keys(fc), mc = fc[lc[0]], nc = fc[lc[1]], oc = Math.hypot(mc.x - nc.x, mc.y - nc.y), pc = Zb.getBoundingClientRect();
if (oc > 0) { dc(oc / hc, (mc.x + nc.x) / 2 - pc.left, (mc.y + nc.y) / 2 - pc.top); hc = oc; }
}
});
function jc(kc) { delete fc[kc.pointerId]; hc = 0; gc = ic() === 1 ? (function () { var lc = Object.keys(fc)[0]; return { x: fc[lc].x, y: fc[lc].y, tx: ac.tx, ty: ac.ty }; })() : null; }
Zb.addEventListener("pointerup", jc); Zb.addEventListener("pointercancel", jc);
return true;
}
function Ab(Tb) {
var Ub = ba(Tb); if (!Ub) return "";
var Vb = null; try { Vb = a.PranchaViva && a.PranchaViva.volInfo ? a.PranchaViva.volInfo(Ub) : null; } catch (Yb) { Vb = null; }
var Wb = Vb ? Vb.comprimentoTxt : (Ub.comprimento ? String(Ub.comprimento).replace(".", ",") + " m" : "");
var Xb = '<div class="bimexp-peca" data-bimexp="peca"><b>Pe\u00E7a ' + vb(Ub.marca) + '</b><dl>' +
(Ub.tipo ? "<dt>Tipo</dt><dd>" + vb(Ub.tipo) + "</dd>" : "") + (Ub.secao ? "<dt>Se\u00E7\u00E3o</dt><dd>" + vb(Ub.secao) + "</dd>" : "") +
(Wb ? "<dt>Comprimento</dt><dd>" + vb(Wb) + "</dd>" : "") + "<dt>Furos</dt><dd>" + Ub.nFuros + "</dd></dl>";
if (Ub.nFuros) {
Xb += '<table data-bimexp="furos"><tr><th>s</th><th>\u00F8</th><th>Face</th><th>Liga\u00E7\u00E3o</th></tr>' + Ub.furos.map(function (Yb) {
return "<tr><td>" + Math.round(Yb.s) + " mm</td><td>\u00F8" + (Math.round(Yb.d * 10) / 10 + "").replace(".", ",") + " mm</td><td>" + vb(Yb.face) + (Yb.passante ? " \u00B7 passante" : (Yb.prof ? " \u00B7 " + Math.round(Yb.prof) + " mm" : "")) + "</td><td>" + vb(Yb.ligacao || "\u2014") + "</td></tr>";
}).join("") + "</table>";
}
if (Ub.ligacoes.length) Xb += '<div style="margin-top:6px"><span style="color:var(--bx-sub)">Liga\u00E7\u00F5es</span><ul data-bimexp="ligacoes" style="margin:2px 0 0 18px;padding:0">' + Ub.ligacoes.map(function (Yb) { return "<li><b>" + vb(Yb.codigo) + "</b> \u00B7 " + vb(Yb.tipo) + "</li>"; }).join("") + "</ul></div>";
Xb += '<div class="bimexp-acoes">' + (Ub.ficha ? '<button type="button" class="bimexp-bt" data-bimexp-acao="peca-ficha">Abrir a ficha da pe\u00E7a</button>' : "") + '<button type="button" class="bimexp-bt" data-bimexp-acao="peca-voltar">Voltar ao grupo</button></div></div>';
return Xb;
}
function Bb() { if (pb) pb.hidden = true; }
function Cb() {
if (j._principalOculta) return true;
var Tb = j.renderer && j.renderer.domElement; if (!Tb) return false;
if (Tb.isConnected === false) return true;
return !!(Tb.getClientRects && !Tb.getClientRects().length);
}
var Db = false;
function Eb() {
var Tb = Cb(); if (Tb === Db) return; Db = Tb;
if (Tb) { Bb(); yb(); } else Fb();
}
function Fb() {
var Tb = a.document; if (!Tb || !Tb.body) return;
var Ub = v;
if (!Ub || !w.cartao || Cb()) { Bb(); return; }
xb();
if (!pb) {
pb = Tb.createElement("div"); pb.className = "bimexp-cartao"; pb.setAttribute("data-bimexp", "cartao"); pb.setAttribute("role", "dialog");
Tb.body.appendChild(pb);
pb.addEventListener("click", function (Yb) {
var Zb = Yb.target.closest ? Yb.target.closest("[data-bimexp-acao]") : null; if (!Zb || Zb.disabled) return;
var _b = Zb.getAttribute("data-bimexp-acao");
if (_b === "detalhar") { if (v && v.ficha) zb(v.ficha, v.fichas); }
else if (_b === "explodir") { var $b = mb(); if ($b && !$b.ok && $b.motivo) Gb($b.motivo); }
else if (_b === "agrupar") { rb = null; nb(); }
else if (_b === "fechar") ob();
else if (_b === "peca-voltar") { rb = null; Fb(); }
else if (_b === "peca-ficha") { var ac = rb ? ba(rb) : null; if (ac && ac.ficha) zb({ titulo: ac.ficha.titulo, url: ac.ficha.url, pagina: ac.ficha.pagina, rotulo: ac.ficha.titulo + (ac.ficha.pagina ? ", p\u00E1gina " + ac.ficha.pagina : "") }); }
});
}
pb.className = "bimexp-cartao" + (wb() ? " bimexp-escuro" : "") + (w.topo != null ? " bimexp-topo" : "");
pb.style.setProperty("--bimexp-base", (w.base || 0) + "px");
if (w.topo != null) pb.style.setProperty("--bimexp-topo", w.topo + "px");
pb.setAttribute("aria-label", Ub.titulo);
var Vb = !Ub.ficha, Wb = Ub.aberto;
var Xb = '<div class="bimexp-tit"><b data-bimexp="titulo">' + vb(Ub.titulo) + '</b><span data-bimexp="n">' + Ub.n + (Ub.n === 1 ? " pe\u00E7a" : " pe\u00E7as") + (Wb ? " \u00B7 aberto" : "") + '</span></div>';
Xb += '<p class="bimexp-sub">' + (Wb ? "As pe\u00E7as est\u00E3o afastadas em camadas. Toque numa pe\u00E7a para ver os dados dela." : "M\u00F3dulo em destaque. Veja a ficha dele ou abra as pe\u00E7as.") + '</p>';
if (Wb && rb) Xb += Ab(rb);
Xb += '<div class="bimexp-acoes">';
if (Wb) Xb += '<button type="button" class="bimexp-bt pri" data-bimexp-acao="agrupar">Agrupar</button>';
Xb += '<button type="button" class="bimexp-bt' + (Wb ? "" : " pri") + '" data-bimexp-acao="detalhar"' + (Vb ? ' disabled title="Este grupo n\u00E3o tem ficha ligada"' : "") + '>Ver detalhamento</button>';
if (!Wb) Xb += '<button type="button" class="bimexp-bt" data-bimexp-acao="explodir"' + (Ub.n < 2 ? ' disabled title="Este m\u00F3dulo tem uma pe\u00E7a s\u00F3"' : "") + '>Ver explodida</button>';
Xb += '<button type="button" class="bimexp-bt" data-bimexp-acao="fechar">Fechar</button></div>';
if (Vb) Xb += '<p class="bimexp-motivo" data-bimexp="motivo">Este grupo n\u00E3o tem ficha ligada.</p>';
pb.innerHTML = Xb; pb.hidden = false;
}
function Gb(Tb) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(Tb); } catch (Ub) {} try { if (j._hint) j._hint(Tb); } catch (Ub) {} }
function Hb() { yb(); if (pb) { try { pb.parentNode.removeChild(pb); } catch (Tb) {} pb = null; } }
function Ib(Tb) { if (Tb && j._cliqueNormal) { try { j._cliqueNormal(Tb); } catch (Ub) {} } }
sb = function (Tb, Ub) {
var Vb = Tb && Tb.uid;
if (!Vb) {
if (v || za()) ob();
Ib(Ub); return;
}
var Wb = hb(Vb);
if (!Wb) { if (v || za()) ob(); Ib(Ub); return; }
if (!v) { lb(Vb); return; }
if (v.modulo !== Wb.modulo || v.mid !== Wb.mid) { ob(); lb(Vb); return; }
if (!v.aberto) { lb(Vb); return; }
Ib(Ub);
if (!j._visitante) { rb = Vb; Fb(); }
};
sb._grupo = true;
function Jb() {
var Tb = w.clique && n.alvo === 1 && C && C.nVol > 0;
if (Tb) { if (!j._aoClicarPeca) { tb = null; j._aoClicarPeca = sb; } }
else if (j._aoClicarPeca === sb) { j._aoClicarPeca = tb; tb = null; }
}
function Kb() {
if (qb) { yb(); return true; }
if (!(v || za())) return false;
if (j._ferramentaClique && j._ferramentaClique()) return false;
rb = null; ob(); return true;
}
function Lb(Tb) {
if (!Tb || (Tb.key !== "Escape" && Tb.keyCode !== 27)) return;
var Ub = Tb.target && Tb.target.tagName; if (/^(INPUT|TEXTAREA|SELECT)$/.test(Ub || "")) return;
if (a.document.getElementById("modal-bg") || Cb()) return;
if (Kb()) { Tb.stopPropagation(); Tb.preventDefault(); }
}
if (a.document && a.document.addEventListener) { a.document.addEventListener("keydown", Lb, true); ub = true; }
function Mb() {
if (!G.on) return [];
var Tb = H ? Pa() : (za() ? Oa() : Na()), Ub = [], Vb = [1e30, 1e30, 1e30], Wb = [-1e30, -1e30, -1e30];
Tb.forEach(function (Zb) { l.cantos(l.desloca(Zb.caixa, Zb.desl || [0, 0, 0])).forEach(function (_b) { for (var $b = 0; $b < 3; $b++) { if (_b[$b] < Vb[$b]) Vb[$b] = _b[$b]; if (_b[$b] > Wb[$b]) Wb[$b] = _b[$b]; } }); });
var Xb = Math.max(Wb[0] - Vb[0], Wb[2] - Vb[2]); if (!(Xb > 0)) return Ub;
var Yb = Xb * 0.012;
Tb.forEach(function (Zb) {
var _b = Math.max(Zb.caixa.meia[0], Zb.caixa.meia[1], Zb.caixa.meia[2]) * 2, $b = Zb.desl || [0, 0, 0];
var ac = [Zb.caixa.c[0] + $b[0], Zb.caixa.c[1] + $b[1] + Zb.caixa.meia[1] + Yb * 1.2, Zb.caixa.c[2] + $b[2]];
m.numeroPecas(m.fmtM(_b), { centro: ac, altura: Yb }).forEach(function (bc) { Ub.push(bc); });
});
return Ub;
}
function Nb(Tb) {
if ((s || n.alvo === 1) && V() !== D) {
if (s) la();
jb();
C = null; var Ub = _(); p = (o && Ub.desl[o]) || {}; q++;
if (!Object.keys(p).length) { n.t = 0; n.k = 0; n.alvo = 0; n.movendo = false; o = null; na = false; I = null; J = null; G.k = -1; }
else if (n.alvo === 1) ka(n.k);
}
if (n.movendo || t.movendo || s) {
l.passo(n, (Tb || 0) * 1000); l.passo(t, (Tb || 0) * 1000);
if (n.mudou || t.mudou || (s && ma())) ka(n.k, t.k);
if (t.k === 0 && !t.movendo && t.alvo === 0 && za()) { u = {}; q++; if (s) ka(n.k, 0); G.k = -1; }
if (n.k === 0 && t.k === 0 && !n.movendo && !t.movendo && s) la();
}
var Vb = !!(n.movendo || t.movendo);
if (K && !Vb) Aa();
K = Vb;
if (z && !n.movendo && !t.movendo) { z = false; if (!H) { try { wa(); } catch (Wb) {} } }
if (v && !H && (j._selN || 0) !== v.sel) gb();
if (na && !n.movendo) { na = false; if (!H) { try { qa(); } catch (Wb) {} } }
if (H && H.reenq && !n.movendo) { H.reenq = false; try { Ba(); } catch (Wb) {} }
if (H && (j._selN || 0) !== H.sel) { H.sel = j._selN || 0; if (j._raioXChaves) j._raioXChaves([H.chave], false); fb(); }
Jb(); Eb();
if (G.on) Xa(false);
Qb(Tb);
}
var Ob = null, Pb = 0;
function Qb(Tb) {
Pb += Tb || 0; if (Pb < 1) return; Pb = 0;
var Ub = a.BimRibbon; if (!Ub || !Ub.desabilitar) return;
var Vb = ca(), Wb = Vb.modos.length ? "" : Vb.motivo, Xb = Wb + "|" + Vb.modos.map(function (Yb) { return Yb.id; }).join();
if (Xb === Ob) return; Ob = Xb;
Ub.desabilitar("explodir", Wb); Ub.desabilitar("explodir-montar", Wb);
l.ORDEM.forEach(function (Yb) { var Zb = Vb.modos.some(function (_b) { return _b.id === Yb.id; }); Ub.desabilitar("explodir-" + Yb.id, Zb ? "" : "Este modelo não tem o modo " + Yb.nome + "."); });
try { if (a.BimShell && a.BimShell.pintarFita) a.BimShell.pintarFita(); } catch (Yb) {}
}
j._tickExtra.push(Nb);
function Rb(Tb) {
function Ub(jc, kc) { for (var lc = 0; lc < kc.length; lc++) { jc ^= kc[lc]; jc = Math.imul(jc, 16777619) >>> 0; } return jc; }
var Vb = 2166136261, Wb = 2166136261, Xb = 2166136261, Yb = 0, Zb = 0, _b = 0, $b = 0, ac = 0, bc = {}, cc = {}, dc = {}, ec = [];
(Tb || []).forEach(function (jc) { dc[jc] = 1; });
S().forEach(function (jc) {
if (jc._agreg) ea(jc._agreg).forEach(function (mc) {
var nc = mc.malha.geometry.attributes.position.array; Vb = Ub(Vb, new Uint8Array(nc.buffer, nc.byteOffset, nc.byteLength)); Zb++; ec.push(mc.malha.geometry.attributes.position.version);
mc.faixas.forEach(function (oc) { var pc = fa(oc.ref); if (pc && dc[pc] && !bc[pc]) { var qc = oc.iniVert * 3; bc[pc] = [nc[qc] + mc.malha.position.x, nc[qc + 1] + mc.malha.position.y, nc[qc + 2] + mc.malha.position.z]; } });
});
var kc = j._arestasDoModelo ? j._arestasDoModelo(jc.mid) : null;
if (kc && kc.ls) {
var lc = kc.ls.geometry.attributes.position.array; Vb = Ub(Vb, new Uint8Array(lc.buffer, lc.byteOffset, lc.byteLength)); Xb = Ub(Xb, new Uint8Array(lc.buffer, lc.byteOffset, lc.byteLength)); Yb++;
kc.faixas.forEach(function (mc) { var nc = fa(mc.ref); if (nc && dc[nc] && !cc[nc]) { var oc = mc.ini * 3; cc[nc] = [lc[oc] + kc.ls.position.x, lc[oc + 1] + kc.ls.position.y, lc[oc + 2] + kc.ls.position.z]; } });
}
});
Object.keys(E).forEach(function (jc) { E[jc].forEach(function (kc) {
var lc = new Float64Array(kc.matrix.elements); Wb = Ub(Wb, new Uint8Array(lc.buffer)); _b++;
if (kc.userData._matFechada) $b++; if (kc.userData._explPos0) ac++;
}); });
var fc = {};
var gc = {}, hc = {}, ic = {};
Object.keys(dc).forEach(function (jc) { var kc = (E[jc] || [])[0]; if (kc) { fc[jc] = [kc.position.x, kc.position.y, kc.position.z]; gc[jc] = kc.matrix.elements.slice(); hc[jc] = [kc.quaternion.x, kc.quaternion.y, kc.quaternion.z, kc.quaternion.w]; ic[jc] = [kc.scale.x, kc.scale.y, kc.scale.z]; } });
return { mats: gc, quats: hc, escs: ic, buf: Vb.toString(16), mat: Wb.toString(16), ha: Yb ? Xb.toString(16) : "0", arestas: Yb, arVerts: cc, partes: Zb, malhas: _b, matFechadas: $b, explPos0: ac, verts: bc, meshes: fc, vers: ec };
}
function Sb() {
jb();
if (j._aoClicarPeca === sb) j._aoClicarPeca = tb;
if (ub && a.document) { try { a.document.removeEventListener("keydown", Lb, true); } catch (Ub) {} ub = false; }
Hb();
if (s) { n.t = 0; n.k = 0; n.movendo = false; try { ka(0, 0); la(); } catch (Ub) {} }
Ua(); G.on = false; H = null; v = null; $a(false);
var Tb = j._tickExtra.indexOf(Nb); if (Tb !== -1) j._tickExtra.splice(Tb, 1);
}
return { tick: Nb, info: ca, explodir: Ca, camadas: Da, montar: Ea, montarAgora: Fa, ligada: ya, chaveRA: Ga, estado: Ha, cotasVivas: function (Tb) { A = false; return _a(Tb); }, cotasLigadas: function () { return G.on; },
focoPeca: cb, focoSair: db, focoAtual: function () { return H ? H.uid : null; }, dadosPeca: ba, diag: ab, recalcular: bb,
pecasDeCotas: Mb, dispor: Sb, prova: Rb, _estado: n, _estado2: t,
grupoDaPeca: function (Tb) { var Ub = hb(Tb); return Ub ? { modulo: Ub.modulo, mid: Ub.mid, titulo: Ub.titulo, n: Ub.n, ficha: Ub.ficha, uids: Ub.uids } : null; },
grupoEscolher: lb, grupoAbrir: mb, grupoAgrupar: nb, grupoFechar: ob, grupoEstado: ib,
grupoOpcoes: function (Tb) {
if (Tb && typeof Tb.cotasAuto === "boolean") w.cotasAuto = Tb.cotasAuto;
if (Tb && typeof Tb.cartao === "boolean") { w.cartao = Tb.cartao; Fb(); }
if (Tb && typeof Tb.clique === "boolean") { w.clique = Tb.clique; Jb(); }
if (Tb && typeof Tb.base === "number" && isFinite(Tb.base)) { w.base = Tb.base; Fb(); }
if (Tb && (typeof Tb.topo === "number" || Tb.topo === null)) { w.topo = Tb.topo; Fb(); }
return { cotasAuto: w.cotasAuto, cartao: w.cartao, clique: w.clique, base: w.base, topo: w.topo };
},
grupoEsc: Kb, abrirFicha: zb, fecharFicha: yb, cartaoAtual: function () { return pb && !pb.hidden ? pb : null; },
grupoOuvir: function (Tb) { B = typeof Tb === "function" ? Tb : null; } };
}
var g = { geral: "Explodida geral", paineis: "Painéis", niveis: "Níveis", coberturas: "Coberturas" };
function h(j, k) {
var l = a.BimRibbon;
if (!j) return false;
function m() { return a.BIM; }
function n(q) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(q); } catch (r) {} }
function o(q, r) { try { if (a.UI && a.UI.toast) a.UI.toast(q, r || "aviso"); } catch (s) {} }
if (l && l.acrescentar) l.acrescentar("vista", "Vista", "Explodida", [
{ id: "explodir", rotulo: "Explodir", icone: "camadas", grande: true, tipo: "menu", requer: "modelo",
itens: [{ id: "explodir-geral", rotulo: "Explodida geral", icone: "camadas" }, { id: "explodir-paineis", rotulo: "Painéis", icone: "camadas" },
{ id: "explodir-niveis", rotulo: "Níveis", icone: "camadas" }, { id: "explodir-coberturas", rotulo: "Coberturas", icone: "camadas" }],
dica: "Afasta as peças do modelo para ver cada uma: explodida geral, só os painéis, os níveis ou as coberturas — o afastamento que o projeto traz. Sem isso no arquivo, os pavimentos se afastam uns dos outros. Montar volta tudo ao lugar." },
{ id: "explodir-montar", rotulo: "Montar", icone: "voltar", requer: "modelo", dica: "Devolve as peças à posição original (exatamente a de antes de explodir)." },
{ id: "cotas-vivas", rotulo: "Cotas\nvivas", icone: "regua", tipo: "alterna", requer: "modelo",
dica: "Mede cada módulo na tela, em tempo real: a cota fica na aresta de silhueta, afastada da peça, com o texto sempre legível, e acompanha a câmera e a explodida. Com uma peça em foco, mostra comprimento, altura, largura e os furos." }
]);
function p(q) {
return function () {
var r = m(), s = r && r.explodir ? r.explodir(q) : { ok: false, motivo: "O 3D não está aberto." };
if (!s.ok) { o(s.motivo || "Não há o que explodir neste modelo.", "aviso"); return false; }
if (s.modo !== q) n("Este modelo não tem o modo " + (g[q] || q) + ": usei " + (g[s.modo] || s.modo) + ".");
else n("Explodida: " + (g[s.modo] || s.modo) + (s.auto ? " (automática: o arquivo não traz afastamentos, os pavimentos se afastam)" : "") + ". Montar volta ao original.");
return true;
};
}
a.BimExplodir.ORDEM.forEach(function (q) { j["explodir-" + q.id] = p(q.id); });
j.explodir = function () { var q = m() && m().explodirInfo ? m().explodirInfo() : null; return p(q && q.modos.length ? q.modos[0].id : "geral")(); };
j["explodir-montar"] = function () { var q = m(); if (!q || !q.explodirMontar) return false; q.explodirMontar(); n("Peças de volta ao lugar."); return true; };
j["cotas-vivas"] = function (q) {
var r = m(); if (!r || !r.cotasVivas) return false;
var s = r.cotasVivas(!!q.ligado);
try { l.setAtivo("cotas-vivas", !!s); } catch (t) {}
n(s ? "Cotas vivas ligadas: acompanham a câmera e a explodida." : "Cotas vivas desligadas.");
return true;
};
return true;
}
var i = { criar: f, registrar: h, GRANDE: b, TETO_TEX: d };
a.BimExplodirUI = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : this);
