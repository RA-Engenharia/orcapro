/*RA:33835f6acf6841abf610d158683370f5:bb40cb073d0d6aec6fce6ec6730e81c9*/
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
var Sb = null;
try { Sb = a.BIM && a.BIM._coordMatriz ? a.BIM._coordMatriz() : null; } catch (Tb) { Sb = null; }
return (Sb && Sb.length === 16 && !l.ehIdentidade(Sb)) ? Sb : null;
}
function U(Sb) {
if (!Sb || typeof Sb !== "object") return 0;
if (!Sb.__explId) { try { Object.defineProperty(Sb, "__explId", { value: ++L, enumerable: false }); } catch (Tb) { return 0; } }
return Sb.__explId;
}
function V() {
var Sb = "";
S().forEach(function (Tb) { Sb += Tb.mid + ":" + U(Tb.grupo) + ":" + U(Tb.elementos) + ":" + (Tb.elementos ? Tb.elementos.length : 0) + ":" + (Tb.grupo ? Tb.grupo.children.length : 0) + "|"; });
if (S().some(W)) Sb += X().map(function (Tb) { return Tb.nome + "@" + Tb.y + "/" + (Tb.pe || ""); }).join(",");
return Sb;
}
function W(Sb) { return !!(Sb && Sb.editor && !(Sb.pavimentos || []).some(function (Tb) { return Tb && Tb.eids; })); }
function X() {
var Sb = []; try { Sb = a.Bim2D && a.Bim2D.niveis ? a.Bim2D.niveis() || [] : []; } catch (Tb) { Sb = []; }
return Sb.map(function (Tb) { return { nome: Tb.nome, y: +Tb.y, pe: +(Tb.pe || Tb.peDireito || Tb.peDireitoDeclarado) || null }; });
}
var Y = new k.Box3();
function Z(Sb, Tb) {
var Ub = l.faixasDosNiveis(X()), Vb = {};
if (!Ub.length || !Sb.grupo) return;
Sb.grupo.children.forEach(function (Wb) {
if (!Wb.isMesh || Wb.userData.expressID == null || !Wb.geometry || !Wb.geometry.attributes || !Wb.geometry.attributes.position) return;
if (!Wb.geometry.boundingBox) Wb.geometry.computeBoundingBox();
Y.copy(Wb.geometry.boundingBox).applyMatrix4(Wb.userData._matFechada || Wb.matrix);
var Xb = Sb.mid + ":" + Wb.userData.expressID; if (isFinite(Y.min.y) && !(Vb[Xb] <= Y.min.y)) Vb[Xb] = Y.min.y;
});
Object.keys(Vb).forEach(function (Wb) { Tb[Wb] = l.pavimentoDaCota(Vb[Wb], Ub); });
}
function _() {
var Sb = V();
if (Sb === D && C) return C;
D = Sb; E = {}; $ = {}; M = [];
var Tb = [], Ub = 0, Vb = {}, Wb = false;
S().forEach(function (Xb) {
if (W(Xb)) { Z(Xb, Vb); Wb = true; }
var Yb = (Xb.pavimentos || []).filter(function (Zb) { return Zb && Zb.eids; }).slice();
Yb.sort(function (Zb, _b) { return (Zb.y0 == null ? 1e9 : Zb.y0) - (_b.y0 == null ? 1e9 : _b.y0); });
Yb.forEach(function (Zb, _b) {
var $b = null; for (var ac = _b + 1; ac < Yb.length; ac++) if (Yb[ac].y0 != null && Zb.y0 != null && Yb[ac].y0 > Zb.y0 + 0.2) { $b = Yb[ac].y0; break; }
Zb.eids.forEach(function (bc) { Vb[Xb.mid + ":" + bc] = { nome: Zb.nome, y0: Zb.y0, y1: $b }; });
});
if (Xb.grupo) Xb.grupo.children.forEach(function (Zb) {
if (!Zb.isMesh || Zb.userData.expressID == null) return;
var _b = Xb.mid + ":" + Zb.userData.expressID; if (!E[_b]) M.push(_b); (E[_b] = E[_b] || []).push(Zb);
});
});
S().forEach(function (Xb) {
(Xb.elementos || []).forEach(function (Yb) {
var Zb = Vb[Yb.uid] || {};
if (Yb.vol) Ub++;
Tb.push({ uid: Yb.uid, modulo: Yb.vol ? Yb.vol.modulo : null, carimbo: Yb.vol ? (Yb.vol.explodir || "") : "", pav: Zb.nome, y0: Zb.y0, y1: Zb.y1 });
});
});
C = l.plano(Tb, { matriz: T(), folga: Wb ? l.FOLGA_EDITOR : 0 });
C.nVol = Ub; C.nPecas = Tb.length;
return C;
}
var $ = {};
function aa(Sb) {
var Tb = null;
S().forEach(function (Ub) { if (Tb) return; (Ub.elementos || []).forEach(function (Vb) { if (!Tb && Vb.uid === Sb) Tb = Vb; }); });
return Tb;
}
function ba(Sb) {
var Tb = aa(Sb); if (!Tb || !Tb.vol) return null;
var Ub = Tb.vol, Vb = l.lerFuros(Ub.furos), Wb = l.lerLigacoes(Ub.ligacoes), Xb = l.lerFicha(Ub.ficha, a.location && a.location.origin);
return { uid: Sb, chave: Tb.chave, globalId: Tb.globalId, marca: Ub.marca || "", modulo: Ub.modulo || "", tipo: Ub.tipo || "", secao: Ub.secao || "",
comprimento: Ub.comprimento || "", furos: Vb, ligacoes: Wb, ficha: Xb, nFuros: Vb.length, nome: Tb.nome || "" };
}
function ca() {
var Sb = _();
return { modos: Sb.modos.map(function (Tb) { return { id: Tb.id, nome: Tb.nome, n: Tb.n }; }), auto: !!Sb.auto, nPecas: Sb.nPecas, nVol: Sb.nVol,
motivo: Sb.modos.length ? "" : (Sb.nPecas ? "As peças deste modelo estão todas no mesmo pavimento e nenhuma traz afastamento definido: não há o que explodir." : "Nenhum modelo aberto.") };
}
function da() {
var Sb = 0, Tb = false;
S().forEach(function (Ub) { if (Ub._agreg) { Tb = true; ea(Ub._agreg).forEach(function (Vb) { Sb += Vb.malha.geometry.attributes.position.count; }); } });
if (!Tb) Object.keys(E).forEach(function (Ub) { E[Ub].forEach(function (Vb) { if (Vb.geometry && Vb.geometry.attributes.position) Sb += Vb.geometry.attributes.position.count; }); });
return Sb;
}
function ea(Sb) { return Sb ? Sb.partes.concat(Sb.porMat || []) : []; }
function fa(Sb) { return Sb && Sb.userData ? (Sb.userData.mid + ":" + Sb.userData.expressID) : null; }
function ga(Sb, Tb, Ub, Vb, Wb, Xb, Yb) {
var Zb = Tb.array, _b = Sb._explBase, $b = false;
if (!_b || _b.arr !== Zb) { _b = Sb._explBase = { arr: Zb, base: new Float32Array(Zb), gen: -1, lista: null }; }
if (_b.gen !== q) {
Zb.set(_b.base);
_b.lista = [];
for (var ac = 0; ac < Ub.length; ac++) {
var bc = Ub[ac], cc = fa(bc.ref), dc = cc ? p[cc] : null, ec = cc ? u[cc] : null;
if (dc || ec) _b.lista.push({ ini: bc[Xb], n: bc[Yb], d: dc, s: ec });
}
_b.gen = q; $b = true;
}
var fc = _b.base, gc = _b.lista;
for (var hc = 0; hc < gc.length; hc++) {
var ic = gc[hc], jc = (ic.d ? ic.d[0] * Vb : 0) + (ic.s ? ic.s[0] * Wb : 0), kc = (ic.d ? ic.d[1] * Vb : 0) + (ic.s ? ic.s[1] * Wb : 0), lc = (ic.d ? ic.d[2] * Vb : 0) + (ic.s ? ic.s[2] * Wb : 0), mc = ic.ini * 3, nc = mc + ic.n * 3;
for (; mc < nc; mc += 3) { Zb[mc] = fc[mc] + jc; Zb[mc + 1] = fc[mc + 1] + kc; Zb[mc + 2] = fc[mc + 2] + lc; }
}
if (gc.length || Vb === 0 || $b) Tb.needsUpdate = true;
}
function ha(Sb, Tb) {
var Ub = Sb._explBase; if (!Ub) return;
if (Ub.arr === Tb.array) { Tb.array.set(Ub.base); Tb.needsUpdate = true; }
Sb._explBase = null;
}
function ia(Sb) {
var Tb = j._focoFantasma ? j._focoFantasma() : null; if (!Tb || !Tb.cheio) return;
Sb(Tb.cheio, Tb.geo.attributes.position, "iniVert", "nVert");
if (Tb.linhasGeo) Sb(Tb.tracos, Tb.linhasGeo.attributes.position, "ini", "n");
}
function ja() { var Sb = Object.keys(p); Object.keys(u).forEach(function (Tb) { if (!p[Tb]) Sb.push(Tb); }); return Sb; }
function ka(Sb, Tb) {
if (Tb === undefined) Tb = t.k;
ja().forEach(function (Ub) {
var Vb = p[Ub], Wb = u[Ub], Xb = E[Ub] || [];
var Yb = (Vb ? Vb[0] * Sb : 0) + (Wb ? Wb[0] * Tb : 0), Zb = (Vb ? Vb[1] * Sb : 0) + (Wb ? Wb[1] * Tb : 0), _b = (Vb ? Vb[2] * Sb : 0) + (Wb ? Wb[2] * Tb : 0);
for (var $b = 0; $b < Xb.length; $b++) {
var ac = Xb[$b], bc = ac.userData;
if (!bc._explPos0) {
bc._explPos0 = ac.position.clone(); bc._explQuat0 = ac.quaternion.clone(); bc._explEsc0 = ac.scale.clone();
if (!bc._matFechada) { bc._matFechada = ac.matrix.clone(); bc._explCriouMat = true; }
r.push(ac);
}
ac.position.set(bc._explPos0.x + Yb, bc._explPos0.y + Zb, bc._explPos0.z + _b);
ac.updateMatrix(); ac.matrixWorldNeedsUpdate = true;
}
});
S().forEach(function (Ub) {
if (Ub._agreg) ea(Ub._agreg).forEach(function (Wb) { ga(Wb, Wb.malha.geometry.attributes.position, Wb.faixas, Sb, Tb, "iniVert", "nVert"); });
var Vb = j._arestasDoModelo ? j._arestasDoModelo(Ub.mid) : null;
if (Vb && Vb.ls) ga(Vb, Vb.ls.geometry.attributes.position, Vb.faixas, Sb, Tb, "ini", "n");
});
ia(function (Ub, Vb, Wb, Xb) { ga(Ub, Vb, Ub.faixas, Sb, Tb, Wb, Xb); });
s = true;
}
function la() {
r.forEach(function (Sb) {
var Tb = Sb.userData;
if (Tb._explPos0) { Sb.position.copy(Tb._explPos0); delete Tb._explPos0; }
if (Tb._explQuat0) { Sb.quaternion.copy(Tb._explQuat0); delete Tb._explQuat0; }
if (Tb._explEsc0) { Sb.scale.copy(Tb._explEsc0); delete Tb._explEsc0; }
if (Tb._explCriouMat) { delete Tb._matFechada; delete Tb._explCriouMat; }
Sb.updateMatrix(); Sb.matrixWorldNeedsUpdate = true;
});
r = [];
S().forEach(function (Sb) {
if (Sb._agreg) ea(Sb._agreg).forEach(function (Ub) { ha(Ub, Ub.malha.geometry.attributes.position); });
var Tb = j._arestasDoModelo ? j._arestasDoModelo(Sb.mid) : null;
if (Tb && Tb.ls) ha(Tb, Tb.ls.geometry.attributes.position);
});
ia(function (Sb, Tb) { ha(Sb, Tb); });
s = false;
}
function ma() {
var Sb = false;
S().forEach(function (Tb) {
if (Tb._agreg) ea(Tb._agreg).forEach(function (Wb) { var Xb = Wb._explBase; if (!Xb || Xb.arr !== Wb.malha.geometry.attributes.position.array) Sb = true; });
var Ub = j._arestasDoModelo ? j._arestasDoModelo(Tb.mid) : null;
if (Ub && Ub.ls) { var Vb = Ub._explBase; if (!Vb || Vb.arr !== Ub.ls.geometry.attributes.position.array) Sb = true; }
});
ia(function (Tb, Ub) { if (!Tb._explBase || Tb._explBase.arr !== Ub.array) Sb = true; });
ja().forEach(function (Tb) { (E[Tb] || []).forEach(function (Ub) { if (!Ub.userData._explPos0) Sb = true; }); });
return Sb;
}
var na = false;
function oa() { return (typeof performance !== "undefined") ? performance.now() : Date.now(); }
function pa() {
if (!j.camera || !j.orbit || !j._voarCam) return false;
if ((j.xr && j.xr.on) || (j.fly && j.fly.on) || (j.planta && j.planta.on) || (j.corteL && j.corteL.on) || (j.trava && j.trava.on)) return false;
return true;
}
function qa() {
var Sb = j.camera; if (!pa()) return;
var Tb = new k.Box3().setFromObject(j.modelRoot); if (Tb.isEmpty()) return;
var Ub = [], Vb = new k.Vector3(), Wb = 0;
j.modelRoot.traverseVisible(function (Xb) { if (Xb.isMesh) Wb++; });
if (Wb <= 20000) {
j.modelRoot.updateMatrixWorld(true);
j.modelRoot.traverseVisible(function (Xb) {
if (!Xb.isMesh || !Xb.geometry) return;
if (!Xb.geometry.boundingBox) Xb.geometry.computeBoundingBox();
var Yb = Xb.geometry.boundingBox; if (!Yb) return;
[Yb.min.x, Yb.max.x].forEach(function (Zb) { [Yb.min.y, Yb.max.y].forEach(function (_b) { [Yb.min.z, Yb.max.z].forEach(function ($b) { Vb.set(Zb, _b, $b).applyMatrix4(Xb.matrixWorld); Ub.push([Vb.x, Vb.y, Vb.z]); }); }); });
});
}
if (!Ub.length) [Tb.min.x, Tb.max.x].forEach(function (Xb) { [Tb.min.y, Tb.max.y].forEach(function (Yb) { [Tb.min.z, Tb.max.z].forEach(function (Zb) { Ub.push([Xb, Yb, Zb]); }); }); });
J = ra(Ub, Tb);
}
function ra(Sb, Tb, Ub) {
var Vb = j.camera;
var Wb = Tb.getCenter(new k.Vector3()), Xb = Vb.position.clone().sub(j.orbit.target);
if (!(Xb.lengthSq() > 1e-6)) Xb.set(0.7, 0.55, 0.8);
Xb.normalize();
var Yb = new k.Vector3().crossVectors(Vb.up, Xb).normalize(), Zb = new k.Vector3().crossVectors(Xb, Yb).normalize();
var _b = Infinity, $b = -Infinity, ac = Infinity, bc = -Infinity;
Sb.forEach(function (fc) { var gc = fc[0] - Wb.x, hc = fc[1] - Wb.y, ic = fc[2] - Wb.z, jc = gc * Yb.x + hc * Yb.y + ic * Yb.z, kc = gc * Zb.x + hc * Zb.y + ic * Zb.z; if (jc < _b) _b = jc; if (jc > $b) $b = jc; if (kc < ac) ac = kc; if (kc > bc) bc = kc; });
Wb.addScaledVector(Yb, (_b + $b) / 2).addScaledVector(Zb, (ac + bc) / 2);
var cc = l.distanciaParaCaber(Sb, [Wb.x, Wb.y, Wb.z], [Xb.x, Xb.y, Xb.z], [Yb.x, Yb.y, Yb.z], [Zb.x, Zb.y, Zb.z], Vb.fov, Vb.aspect || 1, 1.06 / ((Ub && Ub.frac) || 1));
if (Ub && Ub.desc) Wb.addScaledVector(Zb, -Ub.desc * 2 * cc * Math.tan(Vb.fov * Math.PI / 360));
var dc = Tb.getSize(new k.Vector3()).length() / 2;
if (Vb.far < cc + dc * 4) { Vb.far = cc + dc * 4; Vb.updateProjectionMatrix(); }
var ec = Wb.clone().add(Xb.multiplyScalar(cc));
j._voarCam(ec, Wb, 0.55);
return { p: ec.clone(), t: Wb.clone(), em: oa() };
}
function sa(Sb) {
var Tb = Math.max(0.02, Sb.p.distanceTo(Sb.t) * 0.01);
return (oa() - Sb.em < 700) || (j.camera.position.distanceTo(Sb.p) <= Tb && j.orbit.target.distanceTo(Sb.t) <= Tb);
}
function ta() {
var Sb = I, Tb = J; I = null; J = null;
if (!Sb || !Tb || !pa()) return false;
if (!sa(Tb)) return false;
j._voarCam(Sb.p, Sb.t, 0.55);
return true;
}
function ua(Sb, Tb) { var Ub = Math.max(0.02, Tb.p.distanceTo(Tb.t) * 0.01); return Sb.p.distanceTo(Tb.p) <= Ub && Sb.t.distanceTo(Tb.t) <= Ub; }
function va() {
var Sb = x, Tb = y; x = null; y = null; z = false;
if (!Sb || !Tb || !pa()) return false;
if (!sa(Tb)) return false;
j._voarCam(Sb.p, Sb.t, 0.55);
return true;
}
function wa() {
if (!pa()) return;
var Sb = new k.Box3(), Tb = [], Ub = j.modelRoot.matrixWorld, Vb = new k.Vector3();
j.modelRoot.updateMatrixWorld(true);
Object.keys(u).forEach(function (Wb) {
var Xb = Ha(Wb); if (!Xb) return;
l.cantos(l.desloca(Xb, Ia(Wb))).forEach(function (Yb) { Vb.set(Yb[0], Yb[1], Yb[2]).applyMatrix4(Ub); Tb.push([Vb.x, Vb.y, Vb.z]); Sb.expandByPoint(Vb); });
});
if (!Tb.length || Sb.isEmpty()) return;
y = ra(Tb, Sb, xa());
}
function xa() {
var Sb = j.renderer && j.renderer.domElement; if (!Sb || !ob || ob.hidden || !Sb.getBoundingClientRect) return null;
var Tb = ob.getBoundingClientRect(), Ub = Sb.getBoundingClientRect();
if (!(Ub.height > 0) || Tb.left >= Ub.right || Tb.right <= Ub.left) return null;
var Vb = (Tb.top + Tb.bottom) / 2 > (Ub.top + Ub.bottom) / 2, Wb = Vb ? Ub.bottom - Tb.top : Tb.bottom - Ub.top;
Wb = Math.max(0, Math.min(Ub.height * 0.5, Wb)); if (!Wb) return null;
return { frac: 1 - Wb / Ub.height, desc: (Vb ? 1 : -1) * Wb / (2 * Ub.height) };
}
function ya() { return n.alvo === 1 || n.k > 0 || !!n.movendo || s; }
function za() { return Object.keys(u).length > 0; }
function Aa() {
var Sb = j.selected; if (!Sb || !j._contornoSelecao) return;
try { Sb.updateMatrixWorld(true); j._contornoSelecao(Sb); } catch (Tb) {}
}
function Ba() {
if (!H) return;
var Sb = Ha(H.uid); if (!Sb) return;
var Tb = l.desloca(Sb, Ia(H.uid)), Ub = l.cantos(Tb), Vb = new k.Box3();
Ub.forEach(function (Wb) { Vb.expandByPoint(new k.Vector3(Wb[0], Wb[1], Wb[2])); });
Vb.applyMatrix4(j.modelRoot.matrixWorld);
if (j._enquadrarObj) j._enquadrarObj(Vb, 1.5);
}
function Ca(Sb) {
var Tb = _();
if (!Tb.modos.length) return { ok: false, motivo: ca().motivo };
var Ub = false; Tb.modos.forEach(function (Yb) { if (Yb.id === Sb) Ub = true; });
var Vb = Ub ? Sb : (o && Tb.modos.some(function (Yb) { return Yb.id === o; }) ? o : Tb.modos[0].id);
var Wb = ya(), Xb = Vb !== o;
if (!s && j._fecharPortasAgora) { try { j._fecharPortasAgora(); } catch (Yb) {} }
if (Xb) {
ib();
if (s) { n.t = 0; n.k = 0; n.movendo = false; ka(0, 0); la(); }
o = Vb; p = Tb.desl[Vb] || {}; q++;
}
F = da() > ((i && i.GRANDE) || b);
if (!Wb && !H && pa()) I = { p: j.camera.position.clone(), t: j.orbit.target.clone() };
l.ir(n, 1);
if (F) { n.t = 1; n.k = 1; n.movendo = false; ka(1); Aa(); }
G.k = -1;
if (H) na = false; else if (pa() && (!Wb || Xb)) na = true;
if (H) H.reenq = true;
return { ok: true, modo: Vb, n: Object.keys(p).length, grande: F, auto: !!Tb.auto };
}
function Da(Sb) {
if (Sb && Sb.agora) { var Tb = Ea(); return { ok: true, desfeita: Tb }; }
l.ir(n, 0); l.ir(t, 0);
if (F || !s) {
n.t = 0; n.k = 0; n.movendo = false;
t.t = 0; t.k = 0; t.alvo = 0; t.movendo = false; u = {}; q++;
if (s) { ka(0, 0); la(); Aa(); }
}
G.k = -1;
na = false; z = false;
if (y && !(Sb && Sb.semEnquadrar) && J && pa() && sa(y)) J = y;
x = null; y = null;
if (Sb && Sb.semEnquadrar) { I = null; J = null; } else ta();
jb();
if (H) H.reenq = true;
return { ok: true };
}
function Ea() {
if (!ya()) return false;
n.t = 0; n.k = 0; n.alvo = 0; n.movendo = false;
ib();
if (s) { ka(0, 0); la(); }
G.k = -1; na = false; I = null; J = null; if (H) H.reenq = false;
try { j.modelRoot.updateMatrixWorld(true); } catch (Sb) {}
Aa();
return true;
}
function Fa() { return (ya() ? (o || "-") + ":" + n.k.toFixed(3) + ":" + t.k.toFixed(3) + (za() ? ":" + (v ? v.modulo : "g") : "") : "-") + ":" + (G.on ? 1 : 0); }
function Ga() {
return { ativo: n.k > 0 || n.movendo || n.alvo === 1, modo: o, k: n.k, t: n.t, alvo: n.alvo, movendo: n.movendo, auto: C ? !!C.auto : false,
grande: F, nMover: Object.keys(p).length, aplicado: s, cotas: G.on, foco: H ? H.uid : null,
camGuardada: I ? [I.p.x, I.p.y, I.p.z] : null, camEnq: !!J,
camGrupo: x ? [x.p.x, x.p.y, x.p.z] : null, camEnqGrupo: !!y, k2: t.k, grupo: hb(), gancho: j._aoClicarPeca === rb };
}
function Ha(Sb) {
if ($[Sb] !== undefined) return $[Sb];
var Tb = aa(Sb), Ub = null;
if (Tb && Tb.vol && Tb.vol.caixa) Ub = l.caixaDoCarimbo(Tb.vol.caixa, T(), true);
$[Sb] = Ub; return Ub;
}
function Ia(Sb) {
var Tb = p[Sb], Ub = u[Sb];
return [(Tb ? Tb[0] * n.k : 0) + (Ub ? Ub[0] * t.k : 0), (Tb ? Tb[1] * n.k : 0) + (Ub ? Ub[1] * t.k : 0), (Tb ? Tb[2] * n.k : 0) + (Ub ? Ub[2] * t.k : 0)];
}
function Ja(Sb) { for (var Tb = Sb; Tb && Tb !== j.scene; Tb = Tb.parent) if (Tb.visible === false) return false; return true; }
function Ka(Sb) {
var Tb = E[Sb]; if (!Tb || !Tb.length) return true;
for (var Ub = 0; Ub < Tb.length; Ub++) if (Ja(Tb[Ub])) return true;
return false;
}
function La() {
var Sb = 2166136261;
for (var Tb = 0; Tb < M.length; Tb++) if (Ka(M[Tb])) Sb = Math.imul(Sb ^ (Tb + 1), 16777619) >>> 0;
return Sb;
}
function Ma() {
var Sb = [], Tb = false;
S().forEach(function (Wb) {
(Wb.elementos || []).forEach(function (Xb) {
if (!Xb.vol || !Xb.vol.modulo) return;
var Yb = Ha(Xb.uid); if (!Yb) return;
Tb = true;
if (!Ka(Xb.uid)) return;
Sb.push({ modulo: Xb.vol.modulo, caixa: Yb, d: p[Xb.uid] || [0, 0, 0] });
});
});
if (Tb) return l.alvosPorModuloEVetor(Sb, n.k);
var Ub = {}, Vb = [];
S().forEach(function (Wb) {
(Wb.pavimentos || []).forEach(function (Xb) {
(Xb.eids || []).forEach(function (Yb) {
var Zb = Wb.mid + ":" + Yb, _b = E[Zb] || [];
_b.forEach(function ($b) {
if (!$b.geometry || !Ja($b)) return;
if (!$b.geometry.boundingBox) $b.geometry.computeBoundingBox();
var ac = $b.geometry.boundingBox; if (!ac) return;
var bc = Ub[Xb.nome] = Ub[Xb.nome] || { min: [1e30, 1e30, 1e30], max: [-1e30, -1e30, -1e30], n: 0 };
for (var cc = 0; cc < 8; cc++) {
P.set((cc & 1) ? ac.max.x : ac.min.x, (cc & 2) ? ac.max.y : ac.min.y, (cc & 4) ? ac.max.z : ac.min.z).applyMatrix4($b.matrix);
bc.min[0] = Math.min(bc.min[0], P.x); bc.min[1] = Math.min(bc.min[1], P.y); bc.min[2] = Math.min(bc.min[2], P.z);
bc.max[0] = Math.max(bc.max[0], P.x); bc.max[1] = Math.max(bc.max[1], P.y); bc.max[2] = Math.max(bc.max[2], P.z);
}
bc.n++;
});
});
});
});
Object.keys(Ub).forEach(function (Wb) { var Xb = Ub[Wb]; if (Xb.n) Vb.push({ id: Wb, caixa: l.caixaDosPontos(Xb.min, Xb.max), desl: [0, 0, 0], prioridade: Xb.n }); });
return Vb;
}
function Na() {
var Sb = [];
Object.keys(u).forEach(function (Tb) {
var Ub = Ha(Tb); if (!Ub || !Ka(Tb)) return;
Sb.push({ id: Tb, caixa: Ub, desl: Ia(Tb), vol: Ub.meia[0] * Ub.meia[1] * Ub.meia[2] });
});
Sb.sort(function (Tb, Ub) { return (Ub.vol - Tb.vol) || (Tb.id < Ub.id ? -1 : (Tb.id > Ub.id ? 1 : 0)); });
Sb = Sb.slice(0, 40);
return Sb.map(function (Tb, Ub) { return { id: Tb.id, caixa: Tb.caixa, desl: Tb.desl, prioridade: Sb.length - Ub }; });
}
function Oa() {
var Sb = Ha(H.uid); if (!Sb) return [];
return [{ id: H.uid, caixa: l.desloca(Sb, Ia(H.uid)), desl: [0, 0, 0], prioridade: 1 }];
}
function Pa(Sb) {
if (G.tex[Sb]) return G.tex[Sb];
var Tb = (i && i.TETO_TEX) || d;
while (G.nTex >= Tb && G.ordemTex.length) {
var Ub = G.ordemTex.shift();
if (G.tex[Ub]) { G.tex[Ub].dispose(); delete G.tex[Ub]; G.nTex--; G.nDispose++; }
}
var Vb = document.createElement("canvas"), Wb = 40, Xb = 10, Yb = Vb.getContext("2d");
Yb.font = "bold " + Wb + "px Arial"; Vb.width = Math.ceil(Yb.measureText(Sb).width) + Xb * 2; Vb.height = Wb + Xb * 2;
Yb = Vb.getContext("2d"); Yb.font = "bold " + Wb + "px Arial"; Yb.textBaseline = "middle"; Yb.textAlign = "center";
var Zb = Qa(), _b = Zb === "#e6e6e6";
Yb.lineJoin = "round"; Yb.lineWidth = 9; Yb.strokeStyle = _b ? "rgba(0,0,0,.85)" : "rgba(255,255,255,.92)"; Yb.strokeText(Sb, Vb.width / 2, Vb.height / 2 + 2);
Yb.fillStyle = Zb; Yb.fillText(Sb, Vb.width / 2, Vb.height / 2 + 2);
var $b = new k.CanvasTexture(Vb); $b.minFilter = k.LinearFilter; $b.generateMipmaps = false;
if (k.sRGBEncoding != null) $b.encoding = k.sRGBEncoding;
$b.userData = { razao: Vb.width / Vb.height };
G.tex[Sb] = $b; G.nTex++; G.ordemTex.push(Sb); return $b;
}
function Qa() {
var Sb = 0x151515; try { if (a.BimFundo) Sb = a.BimFundo.contorno(a.BimFundo.ler().fundo, 0x151515); } catch (Tb) {}
return "#" + ("000000" + Sb.toString(16)).slice(-6);
}
function Ra() {
if (G.g) return;
G.g = new k.Group(); G.g.name = "cotas-vivas";
G.linPos = new Float32Array(e * 5 * 6 + 64 * 12);
var Sb = new k.BufferGeometry(); Sb.setAttribute("position", new k.BufferAttribute(G.linPos, 3)); Sb.setDrawRange(0, 0);
G.lin = new k.LineSegments(Sb, new k.LineBasicMaterial({ color: new k.Color(Qa()), depthTest: false, transparent: true }));
G.lin.frustumCulled = false; G.lin.renderOrder = 997; G.lin.raycast = function () {};
G.g.add(G.lin); j.scene.add(G.g);
}
function Sa(Sb) {
var Tb = G.sprites[Sb];
if (!Tb) {
Tb = new k.Sprite(new k.SpriteMaterial({ depthTest: false, transparent: true }));
Tb.renderOrder = 999; Tb.raycast = function () {}; Tb.frustumCulled = false; G.g.add(Tb); G.sprites[Sb] = Tb;
}
return Tb;
}
function Ta() {
if (G.g) {
j.scene.remove(G.g);
if (G.lin) { G.lin.geometry.dispose(); G.lin.material.dispose(); }
G.sprites.forEach(function (Sb) { if (Sb && Sb.material) Sb.material.dispose(); });
Object.keys(G.tex).forEach(function (Sb) { G.tex[Sb].dispose(); });
}
G.g = null; G.lin = null; G.sprites = []; G.tex = {}; G.nTex = 0; G.ordemTex = []; G.itens = []; G.marcas = []; G.sigCam = null; G.k = -1;
}
function Ua(Sb, Tb, Ub, Vb, Wb) {
var Xb, Yb;
P.copy(Sb).sub(Vb.position);
Vb.getWorldDirection(Q);
Xb = P.dot(Q);
Yb = Vb.isOrthographicCamera ? ((Vb.top - Vb.bottom) / (Vb.zoom || 1)) / Wb : (2 * Math.tan(Vb.fov * Math.PI / 360) * Math.max(Xb, 1e-4)) / Wb;
R.setFromMatrixColumn(Vb.matrixWorld, 0);
var Zb = new k.Vector3().setFromMatrixColumn(Vb.matrixWorld, 1);
return new k.Vector3().copy(Sb).addScaledVector(R, (Ub[0] - Tb[0]) * Yb).addScaledVector(Zb, -(Ub[1] - Tb[1]) * Yb);
}
function Va(Sb, Tb, Ub) {
P.copy(Sb).sub(Tb.position); Tb.getWorldDirection(Q);
var Vb = P.dot(Q);
return Tb.isOrthographicCamera ? ((Tb.top - Tb.bottom) / (Tb.zoom || 1)) / Ub : (2 * Math.tan(Tb.fov * Math.PI / 360) * Math.max(Vb, 1e-4)) / Ub;
}
function Wa(Sb) {
if (!G.on) return;
var Tb = j.camera, Ub = j.renderer.domElement, Vb = Ub.clientWidth, Wb = Ub.clientHeight;
if (!(Vb > 0 && Wb > 0)) return;
var Xb = (typeof performance !== "undefined") ? performance.now() : Date.now();
_();
Tb.updateMatrixWorld(); j.modelRoot.updateMatrixWorld();
var Yb = Tb.matrixWorld.elements.join(",") + "|" + Tb.projectionMatrix.elements.join(",") + "|" + j.modelRoot.matrixWorld.elements.join(",") + "|" + Vb + "x" + Wb + "|" + n.k + "|" + t.k + "|" + (za() ? "G" : "") + "|" + (H ? H.uid : "") + "|" + La();
if (!Sb && (Yb === G.sigCam || Xb - G.ultimo < c)) return;
G.ultimo = Xb; G.sigCam = Yb; G.k = n.k;
Ra();
N.copy(Tb.projectionMatrix).multiply(Tb.matrixWorldInverse).multiply(j.modelRoot.matrixWorld);
O.copy(j.modelRoot.matrixWorld).invert();
var Zb = new k.Vector3().copy(Tb.position).applyMatrix4(O);
var _b = H ? Oa() : (za() ? Na() : Ma());
var $b = Xb;
var ac = m.escolher(_b, { pos: [Zb.x, Zb.y, Zb.z], vp: N.elements.slice(), w: Vb, h: Wb }, H ? { anterior: G.anterior || {}, fontePx: 13, folgaPx: 16, minPx: 4, minM: 0.005 } : { anterior: G.anterior || {}, fontePx: 13, folgaPx: 16 });
G.anterior = m.memoria(ac);
var bc = Qa(); G.lin.material.color.set(bc);
var cc = G.linPos, dc = 0, ec = 0, fc = j.modelRoot.matrixWorld;
for (var gc = 0; gc < ac.length && gc < e; gc++) {
var hc = ac[gc];
var ic = new k.Vector3(hc.pa[0], hc.pa[1], hc.pa[2]).applyMatrix4(fc), jc = new k.Vector3(hc.pb[0], hc.pb[1], hc.pb[2]).applyMatrix4(fc);
var kc = Ua(ic, hc.ea, hc.a, Tb, Wb), lc = Ua(jc, hc.eb, hc.b, Tb, Wb);
dc = Xa(cc, dc, ic, kc); dc = Xa(cc, dc, jc, lc); dc = Xa(cc, dc, kc, lc);
var mc = hc.b[0] - hc.a[0], nc = hc.b[1] - hc.a[1], oc = Math.sqrt(mc * mc + nc * nc) || 1, pc = mc / oc, qc = nc / oc, rc = -qc, sc = pc, tc = 5;
var uc = (pc + rc) * tc / Math.SQRT2 * 1.0, vc = (qc + sc) * tc / Math.SQRT2 * 1.0;
dc = Xa(cc, dc, Ua(kc, hc.a, [hc.a[0] - uc, hc.a[1] - vc], Tb, Wb), Ua(kc, hc.a, [hc.a[0] + uc, hc.a[1] + vc], Tb, Wb));
dc = Xa(cc, dc, Ua(lc, hc.b, [hc.b[0] - uc, hc.b[1] - vc], Tb, Wb), Ua(lc, hc.b, [hc.b[0] + uc, hc.b[1] + vc], Tb, Wb));
var wc = new k.Vector3().addVectors(kc, lc).multiplyScalar(0.5), xc = [(hc.a[0] + hc.b[0]) / 2, (hc.a[1] + hc.b[1]) / 2];
var yc = Ua(wc, xc, hc.xy, Tb, Wb);
var zc = Sa(ec++), Ac = Pa(hc.txt);
zc.material.map = Ac; zc.material.rotation = hc.ang * Math.PI / 180; zc.material.needsUpdate = true;
var Bc = 13 * 1.35 * Va(yc, Tb, Wb);
zc.position.copy(yc); zc.scale.set(Bc * Ac.userData.razao, Bc, 1); zc.visible = true;
zc.center.set(0.5, 0.5); zc.userData.texto = hc.txt; delete zc.userData._rotOc; delete zc.userData._rotDesl;
}
var Cc = H ? Ya(Tb, Vb, Wb) : [];
G.marcas = Cc;
for (var Dc = 0; Dc < Cc.length && dc + 12 <= cc.length; Dc++) { var Ec = Cc[Dc]; dc = Xa(cc, dc, Ec.a, Ec.b); dc = Xa(cc, dc, Ec.c, Ec.d); }
for (var Fc = ec; Fc < G.sprites.length; Fc++) G.sprites[Fc].visible = false;
G.lin.geometry.attributes.position.needsUpdate = true; G.lin.geometry.setDrawRange(0, dc / 3);
j._vivasRev = (j._vivasRev || 0) + 1;
G.itens = ac; G.ms = Math.round(((typeof performance !== "undefined") ? performance.now() : Date.now()) - $b);
}
function Xa(Sb, Tb, Ub, Vb) { Sb[Tb++] = Ub.x; Sb[Tb++] = Ub.y; Sb[Tb++] = Ub.z; Sb[Tb++] = Vb.x; Sb[Tb++] = Vb.y; Sb[Tb++] = Vb.z; return Tb; }
function Ya(Sb, Tb, Ub) {
var Vb = ba(H.uid), Wb = Ha(H.uid), Xb = [];
if (!Vb || !Wb || !Vb.furos.length) return Xb;
var Yb = l.desloca(Wb, Ia(H.uid)), Zb = j.modelRoot.matrixWorld;
Vb.furos.forEach(function (_b) {
var $b = l.pontoDoFuro(Yb, _b);
var ac = new k.Vector3($b[0], $b[1], $b[2]).applyMatrix4(Zb);
var bc = 6 * Va(ac, Sb, Ub), cc = new k.Vector3().setFromMatrixColumn(Sb.matrixWorld, 0).multiplyScalar(bc), dc = new k.Vector3().setFromMatrixColumn(Sb.matrixWorld, 1).multiplyScalar(bc);
Xb.push({ a: ac.clone().sub(cc), b: ac.clone().add(cc), c: ac.clone().sub(dc), d: ac.clone().add(dc), furo: _b });
});
return Xb;
}
function Za(Sb) {
var Tb = (Sb === undefined) ? !G.on : !!Sb;
if (Tb === G.on) return G.on;
G.on = Tb;
if (Tb) { Wa(true); } else Ta();
_a(G.on);
return G.on;
}
function _a(Sb) { try { var Tb = a.BimRibbon; if (Tb && Tb.setAtivo) Tb.setAtivo("cotas-vivas", !!Sb); } catch (Ub) {} }
function $a() {
var Sb = j.renderer.domElement;
return { on: G.on, k: n.k, w: Sb.clientWidth, h: Sb.clientHeight, n: G.itens.length, ms: G.ms || 0,
sprites: G.sprites.filter(function (Tb) { return Tb && Tb.visible; }).length, texturas: G.nTex, descartadas: G.nDispose, marcas: G.marcas.length,
itens: G.itens.map(function (Tb) { return { alvo: Tb.alvo, eixo: Tb.eixo, aresta: Tb.aresta, txt: Tb.txt, ang: Tb.ang, xy: Tb.xy, a: Tb.a, b: Tb.b, caixaTexto: Tb.caixaTexto }; }) };
}
function ab() { G.ultimo = 0; G.sigCam = null; Wa(true); return $a(); }
function bb(Sb) {
var Tb = aa(Sb), Ub = Ha(Sb);
if (!Tb || !Tb.vol || !Ub) return { ok: false, motivo: "a peça não traz a caixa do carimbo" };
if (!H) H = { uid: Sb, p: j.camera.position.clone(), t: j.orbit.target.clone(), reenq: false };
else H.uid = Sb;
Ba();
var Vb = j._raioXChaves ? j._raioXChaves([Tb.chave], false) : 0; eb();
H.sel = j._selN || 0; H.chave = Tb.chave;
G.anterior = {};
Za(true); G.sigCam = null;
return { ok: true, uid: Sb, raioX: Vb };
}
function cb() {
if (!H) return { ok: false };
var Sb = H; H = null;
if (j._limparRaioX) j._limparRaioX();
if (v) fb();
if (j._voarCam) j._voarCam(Sb.p, Sb.t, 0.55);
G.anterior = {}; G.sigCam = null;
return { ok: true };
}
function db() { try { Eb(); } catch (Sb) {} if (B) { try { B(); } catch (Sb) {} } }
function eb() { if (j._hint) { try { j._hint(""); } catch (Sb) {} } }
function fb() {
if (!v || !j._raioXChaves) return 0;
var Sb = j._raioXChaves(v.chaves, w.cartao ? false : v.titulo + " em destaque; o resto fica translúcido. Fechar tira o destaque."); if (w.cartao) eb(); v.sel = j._selN || 0; return Sb;
}
function gb(Sb) {
var Tb = aa(Sb); if (!Tb || !Tb.vol || !Tb.vol.modulo) return null;
var Ub = Tb.vol.modulo, Vb = [], Wb = [], Xb = {}, Yb = [], Zb = null;
S().forEach(function (cc) {
if (Zb) return;
var dc = (cc.elementos || []).some(function (ec) { return ec.uid === Sb; });
if (dc) Zb = cc;
});
if (!Zb) return null;
(Zb.elementos || []).forEach(function (cc) {
if (!cc.vol || cc.vol.modulo !== Ub || !Ka(cc.uid)) return;
Vb.push(cc.uid); Wb.push(cc.chave);
var dc = l.lerFicha(cc.vol.ficha, a.location && a.location.origin);
if (dc) { if (!Xb[dc.url]) { Xb[dc.url] = { f: dc, n: 0 }; Yb.push(dc.url); } Xb[dc.url].n++; }
});
var _b = null; Yb.forEach(function (cc) { if (!_b || Xb[cc].n > Xb[_b].n) _b = cc; });
var $b = l.lerFicha(Tb.vol.ficha, a.location && a.location.origin);
if ($b && Xb[$b.url]) _b = $b.url;
var ac = function (cc) { return { titulo: cc.titulo, url: cc.url, pagina: cc.pagina, rotulo: cc.titulo + (cc.pagina ? ", página " + cc.pagina : "") }; };
var bc = Yb.map(function (cc) { return ac(Xb[cc].f); }).sort(function (cc, dc) { return (Number(cc.pagina) || 0) - (Number(dc.pagina) || 0); });
return { modulo: Ub, mid: Zb.mid, titulo: l.tituloDoGrupo(Ub), n: Vb.length, ficha: _b ? ac(Xb[_b].f) : null, fichas: bc, uids: Vb, chaves: Wb };
}
function hb() {
var Sb = v;
return { escolhido: !!Sb, aberto: !!(Sb && Sb.aberto), modulo: Sb ? Sb.modulo : null, mid: Sb ? Sb.mid : null, titulo: Sb ? Sb.titulo : "", n: Sb ? Sb.n : 0, temFicha: !!(Sb && Sb.ficha), ficha: Sb ? Sb.ficha : null,
k2: t.k, movendo: !!t.movendo, nMoveis: Object.keys(u).length, uids: Sb ? Sb.uids.slice() : [], raioX: j._raioXAtivo ? j._raioXAtivo() : 0 };
}
function ib() {
var Sb = !!v || za() || t.k > 0 || t.movendo;
t.t = 0; t.k = 0; t.alvo = 0; t.movendo = false; t.mudou = false;
if (za()) { if (s) ka(n.k, 0); u = {}; q++; Aa(); }
x = null; y = null; z = false;
jb();
if (Sb) { G.k = -1; G.anterior = {}; G.sigCam = null; }
}
function jb() {
var Sb = !!v; v = null; qb = null;
if (Sb && !H && j._limparRaioX) j._limparRaioX();
if (A) { A = false; if (!H) Za(false); }
if (Sb) db();
}
function kb(Sb) {
if (n.alvo !== 1) return { ok: false, motivo: "Abra a vista explodida antes de escolher um módulo." };
var Tb = gb(Sb);
if (!Tb) return { ok: false, motivo: "Esta peça não faz parte de um módulo com volumetria." };
if (v && v.modulo === Tb.modulo && v.mid === Tb.mid) { v.ficha = Tb.ficha; v.fichas = Tb.fichas; db(); return { ok: true, igual: true, grupo: hb() }; }
if (v || za()) ib();
if (H) cb();
Tb.aberto = false; Tb.sel = null; v = Tb;
fb();
G.k = -1;
db();
return { ok: true, raioX: j._raioXAtivo ? j._raioXAtivo() : 0, grupo: hb() };
}
function lb() {
if (!v) return { ok: false, motivo: "Escolha um módulo antes." };
if (v.aberto) return { ok: true, igual: true, grupo: hb() };
if (v.n < 2) return { ok: false, motivo: "Este módulo tem uma peça só: não há o que abrir." };
if (za()) { var Sb = v; ib(); v = Sb; fb(); }
var Tb = [];
v.uids.forEach(function (Vb) {
var Wb = Ha(Vb); if (!Wb) return;
var Xb = p[Vb] || [0, 0, 0];
Tb.push({ uid: Vb, caixa: l.desloca(Wb, Xb) });
});
var Ub = l.planoDoGrupo(Tb, {});
if (!Object.keys(Ub).length) return { ok: false, motivo: "As peças deste módulo não trazem a caixa para abrir." };
if (pa()) {
if (na) { na = false; if (!J) J = { p: j.camera.position.clone(), t: j.orbit.target.clone(), em: oa() }; }
x = { p: j.camera.position.clone(), t: j.orbit.target.clone() };
z = true;
}
u = Ub; q++;
v.aberto = true;
l.ir(t, 1);
if (F) { t.t = 1; t.k = 1; t.movendo = false; ka(n.k, 1); Aa(); }
if (w.cotasAuto && !G.on) { Za(true); A = true; }
G.k = -1; G.anterior = {}; G.sigCam = null;
db();
return { ok: true, n: Object.keys(Ub).length, grupo: hb() };
}
function mb() {
if (!v || !v.aberto) return { ok: false };
if (H) { var Sb = H; cb(); if (y && ua(Sb, y)) y.em = oa(); }
v.aberto = false; qb = null;
l.ir(t, 0);
if (F) { t.t = 0; t.k = 0; t.movendo = false; if (s) ka(n.k, 0); u = {}; q++; Aa(); }
va();
if (A) { A = false; Za(false); }
G.k = -1; G.anterior = {}; G.sigCam = null;
db();
return { ok: true, grupo: hb() };
}
function nb() {
var Sb = !!v || za();
if (!Sb) return { ok: false };
if (H) cb();
if (v && v.aberto) mb();
jb();
return { ok: true };
}
var ob = null, pb = null, qb = null, rb = null, sb = null, tb = false;
function ub(Sb) { return String(Sb == null ? "" : Sb).replace(/[&<>"']/g, function (Tb) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[Tb]; }); }
function vb() {
var Sb = a.document; if (!Sb) return false;
try {
if (Sb.documentElement.getAttribute("data-tema") === "dark") return true;
if (j._visitante) return true;
if (Sb.querySelector(".pviva-escuro")) return true;
} catch (Tb) {}
return false;
}
function wb() {
var Sb = a.document; if (!Sb || Sb.getElementById("bimexp-css")) return;
var Tb = Sb.createElement("style"); Tb.id = "bimexp-css";
Tb.textContent = [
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
(Sb.head || Sb.documentElement).appendChild(Tb);
}
function xb() { if (pb) { try { pb.parentNode.removeChild(pb); } catch (Sb) {} pb = null; } }
function yb(Sb, Tb) {
var Ub = a.document; if (!Ub || !Sb) return false;
var Vb = (Tb || []).filter(function (jc) { return l.urlFichaOk(jc.url, a.location && a.location.origin); }), Wb = -1;
Vb.forEach(function (jc, kc) { if (jc.url === Sb.url) Wb = kc; });
if (Vb.length < 2 || Wb < 0) { Vb = null; Wb = 0; }
if (!l.urlFichaOk(Sb.url, a.location && a.location.origin)) return false;
xb(); wb();
var Xb = Ub.createElement("div"); Xb.className = "bimexp-ficha" + (vb() ? " bimexp-escuro" : ""); Xb.setAttribute("data-bimexp", "ficha"); Xb.setAttribute("role", "dialog"); Xb.setAttribute("aria-label", "Ficha");
Xb.innerHTML = '<div class="bimexp-ficha-topo"><b data-bimexp="ficha-tit">' + ub(Sb.rotulo || Sb.titulo) + '</b>' +
(Vb ? '<button type="button" class="bimexp-bt" data-bimexp-acao="ficha-ant" aria-label="Folha anterior">\u2039</button><span data-bimexp="ficha-n"></span><button type="button" class="bimexp-bt" data-bimexp-acao="ficha-prox" aria-label="Próxima folha">\u203A</button>' : "") +
'<button type="button" class="bimexp-bt" data-bimexp-acao="ficha-menos" aria-label="Afastar">\u2212</button><button type="button" class="bimexp-bt" data-bimexp-acao="ficha-mais" aria-label="Aproximar">+</button>' +
'<button type="button" class="bimexp-bt" data-bimexp-acao="ficha-ajustar">Ajustar</button><button type="button" class="bimexp-bt pri" data-bimexp-acao="ficha-fechar">Fechar</button></div>' +
'<div class="bimexp-ficha-palco" data-bimexp="ficha-palco"><img alt="" data-bimexp="ficha-img"></div><div class="bimexp-ficha-erro" data-bimexp="ficha-erro" hidden></div>';
Ub.body.appendChild(Xb); pb = Xb;
var Yb = Xb.querySelector(".bimexp-ficha-palco"), Zb = Xb.querySelector("img"), _b = Xb.querySelector(".bimexp-ficha-erro"), $b = { s: 1, tx: 0, ty: 0 };
function ac() { Zb.style.transform = "translate(" + $b.tx + "px," + $b.ty + "px) scale(" + $b.s + ")"; }
function bc() {
if (!Zb.naturalWidth) return;
var jc = Math.min(Yb.clientWidth / Zb.naturalWidth, Yb.clientHeight / Zb.naturalHeight, 1) || 1;
$b.s = jc; $b.tx = (Yb.clientWidth - Zb.naturalWidth * jc) / 2; $b.ty = (Yb.clientHeight - Zb.naturalHeight * jc) / 2; ac();
}
function cc(jc, kc, lc) { var mc = Math.max(0.05, Math.min(12, $b.s * jc)), nc = mc / $b.s; $b.tx = kc - (kc - $b.tx) * nc; $b.ty = lc - (lc - $b.ty) * nc; $b.s = mc; ac(); }
Zb.onload = bc;
Zb.onerror = function () {
_b.innerHTML = "<b>N\u00E3o consegui abrir a ficha pela rede.</b><br>" + ub(Sb.titulo) + (Sb.pagina ? ", p\u00E1gina " + ub(Sb.pagina) : "") + ". Confira a conex\u00E3o e tente de novo.";
_b.hidden = false;
};
function dc(jc) {
Wb = (jc + Vb.length) % Vb.length; Sb = Vb[Wb]; _b.hidden = true;
Xb.querySelector('[data-bimexp="ficha-tit"]').textContent = Sb.rotulo || Sb.titulo;
Xb.querySelector('[data-bimexp="ficha-n"]').textContent = (Wb + 1) + " de " + Vb.length;
Zb.src = Sb.url;
}
if (Vb) dc(Wb); else Zb.src = Sb.url;
Xb.addEventListener("click", function (jc) {
var kc = jc.target.closest ? jc.target.closest("[data-bimexp-acao]") : null; if (!kc) return; var lc = kc.getAttribute("data-bimexp-acao");
if (lc === "ficha-fechar") xb(); else if (lc === "ficha-ajustar") bc();
else if (lc === "ficha-ant" && Vb) dc(Wb - 1); else if (lc === "ficha-prox" && Vb) dc(Wb + 1);
else if (lc === "ficha-mais" || lc === "ficha-menos") cc(lc === "ficha-mais" ? 1.4 : 1 / 1.4, Yb.clientWidth / 2, Yb.clientHeight / 2);
});
Yb.addEventListener("wheel", function (jc) { jc.preventDefault(); var kc = Yb.getBoundingClientRect(); cc(jc.deltaY < 0 ? 1.2 : 1 / 1.2, jc.clientX - kc.left, jc.clientY - kc.top); }, { passive: false });
var ec = {}, fc = null, gc = 0;
function hc() { return Object.keys(ec).length; }
Yb.addEventListener("pointerdown", function (jc) {
ec[jc.pointerId] = { x: jc.clientX, y: jc.clientY }; try { Yb.setPointerCapture(jc.pointerId); } catch (lc) {}
if (hc() === 1) fc = { x: jc.clientX, y: jc.clientY, tx: $b.tx, ty: $b.ty };
else if (hc() === 2) { var kc = Object.keys(ec); gc = Math.hypot(ec[kc[0]].x - ec[kc[1]].x, ec[kc[0]].y - ec[kc[1]].y); fc = null; }
});
Yb.addEventListener("pointermove", function (jc) {
if (!ec[jc.pointerId]) return; ec[jc.pointerId] = { x: jc.clientX, y: jc.clientY };
if (hc() === 1 && fc) { $b.tx = fc.tx + jc.clientX - fc.x; $b.ty = fc.ty + jc.clientY - fc.y; ac(); }
else if (hc() === 2 && gc > 0) {
var kc = Object.keys(ec), lc = ec[kc[0]], mc = ec[kc[1]], nc = Math.hypot(lc.x - mc.x, lc.y - mc.y), oc = Yb.getBoundingClientRect();
if (nc > 0) { cc(nc / gc, (lc.x + mc.x) / 2 - oc.left, (lc.y + mc.y) / 2 - oc.top); gc = nc; }
}
});
function ic(jc) { delete ec[jc.pointerId]; gc = 0; fc = hc() === 1 ? (function () { var kc = Object.keys(ec)[0]; return { x: ec[kc].x, y: ec[kc].y, tx: $b.tx, ty: $b.ty }; })() : null; }
Yb.addEventListener("pointerup", ic); Yb.addEventListener("pointercancel", ic);
return true;
}
function zb(Sb) {
var Tb = ba(Sb); if (!Tb) return "";
var Ub = null; try { Ub = a.PranchaViva && a.PranchaViva.volInfo ? a.PranchaViva.volInfo(Tb) : null; } catch (Xb) { Ub = null; }
var Vb = Ub ? Ub.comprimentoTxt : (Tb.comprimento ? String(Tb.comprimento).replace(".", ",") + " m" : "");
var Wb = '<div class="bimexp-peca" data-bimexp="peca"><b>Pe\u00E7a ' + ub(Tb.marca) + '</b><dl>' +
(Tb.tipo ? "<dt>Tipo</dt><dd>" + ub(Tb.tipo) + "</dd>" : "") + (Tb.secao ? "<dt>Se\u00E7\u00E3o</dt><dd>" + ub(Tb.secao) + "</dd>" : "") +
(Vb ? "<dt>Comprimento</dt><dd>" + ub(Vb) + "</dd>" : "") + "<dt>Furos</dt><dd>" + Tb.nFuros + "</dd></dl>";
if (Tb.nFuros) {
Wb += '<table data-bimexp="furos"><tr><th>s</th><th>\u00F8</th><th>Face</th><th>Liga\u00E7\u00E3o</th></tr>' + Tb.furos.map(function (Xb) {
return "<tr><td>" + Math.round(Xb.s) + " mm</td><td>\u00F8" + (Math.round(Xb.d * 10) / 10 + "").replace(".", ",") + " mm</td><td>" + ub(Xb.face) + (Xb.passante ? " \u00B7 passante" : (Xb.prof ? " \u00B7 " + Math.round(Xb.prof) + " mm" : "")) + "</td><td>" + ub(Xb.ligacao || "\u2014") + "</td></tr>";
}).join("") + "</table>";
}
if (Tb.ligacoes.length) Wb += '<div style="margin-top:6px"><span style="color:var(--bx-sub)">Liga\u00E7\u00F5es</span><ul data-bimexp="ligacoes" style="margin:2px 0 0 18px;padding:0">' + Tb.ligacoes.map(function (Xb) { return "<li><b>" + ub(Xb.codigo) + "</b> \u00B7 " + ub(Xb.tipo) + "</li>"; }).join("") + "</ul></div>";
Wb += '<div class="bimexp-acoes">' + (Tb.ficha ? '<button type="button" class="bimexp-bt" data-bimexp-acao="peca-ficha">Abrir a ficha da pe\u00E7a</button>' : "") + '<button type="button" class="bimexp-bt" data-bimexp-acao="peca-voltar">Voltar ao grupo</button></div></div>';
return Wb;
}
function Ab() { if (ob) ob.hidden = true; }
function Bb() {
if (j._principalOculta) return true;
var Sb = j.renderer && j.renderer.domElement; if (!Sb) return false;
if (Sb.isConnected === false) return true;
return !!(Sb.getClientRects && !Sb.getClientRects().length);
}
var Cb = false;
function Db() {
var Sb = Bb(); if (Sb === Cb) return; Cb = Sb;
if (Sb) { Ab(); xb(); } else Eb();
}
function Eb() {
var Sb = a.document; if (!Sb || !Sb.body) return;
var Tb = v;
if (!Tb || !w.cartao || Bb()) { Ab(); return; }
wb();
if (!ob) {
ob = Sb.createElement("div"); ob.className = "bimexp-cartao"; ob.setAttribute("data-bimexp", "cartao"); ob.setAttribute("role", "dialog");
Sb.body.appendChild(ob);
ob.addEventListener("click", function (Xb) {
var Yb = Xb.target.closest ? Xb.target.closest("[data-bimexp-acao]") : null; if (!Yb || Yb.disabled) return;
var Zb = Yb.getAttribute("data-bimexp-acao");
if (Zb === "detalhar") { if (v && v.ficha) yb(v.ficha, v.fichas); }
else if (Zb === "explodir") { var _b = lb(); if (_b && !_b.ok && _b.motivo) Fb(_b.motivo); }
else if (Zb === "agrupar") { qb = null; mb(); }
else if (Zb === "fechar") nb();
else if (Zb === "peca-voltar") { qb = null; Eb(); }
else if (Zb === "peca-ficha") { var $b = qb ? ba(qb) : null; if ($b && $b.ficha) yb({ titulo: $b.ficha.titulo, url: $b.ficha.url, pagina: $b.ficha.pagina, rotulo: $b.ficha.titulo + ($b.ficha.pagina ? ", p\u00E1gina " + $b.ficha.pagina : "") }); }
});
}
ob.className = "bimexp-cartao" + (vb() ? " bimexp-escuro" : "") + (w.topo != null ? " bimexp-topo" : "");
ob.style.setProperty("--bimexp-base", (w.base || 0) + "px");
if (w.topo != null) ob.style.setProperty("--bimexp-topo", w.topo + "px");
ob.setAttribute("aria-label", Tb.titulo);
var Ub = !Tb.ficha, Vb = Tb.aberto;
var Wb = '<div class="bimexp-tit"><b data-bimexp="titulo">' + ub(Tb.titulo) + '</b><span data-bimexp="n">' + Tb.n + (Tb.n === 1 ? " pe\u00E7a" : " pe\u00E7as") + (Vb ? " \u00B7 aberto" : "") + '</span></div>';
Wb += '<p class="bimexp-sub">' + (Vb ? "As pe\u00E7as est\u00E3o afastadas em camadas. Toque numa pe\u00E7a para ver os dados dela." : "M\u00F3dulo em destaque. Veja a ficha dele ou abra as pe\u00E7as.") + '</p>';
if (Vb && qb) Wb += zb(qb);
Wb += '<div class="bimexp-acoes">';
if (Vb) Wb += '<button type="button" class="bimexp-bt pri" data-bimexp-acao="agrupar">Agrupar</button>';
Wb += '<button type="button" class="bimexp-bt' + (Vb ? "" : " pri") + '" data-bimexp-acao="detalhar"' + (Ub ? ' disabled title="Este grupo n\u00E3o tem ficha ligada"' : "") + '>Ver detalhamento</button>';
if (!Vb) Wb += '<button type="button" class="bimexp-bt" data-bimexp-acao="explodir"' + (Tb.n < 2 ? ' disabled title="Este m\u00F3dulo tem uma pe\u00E7a s\u00F3"' : "") + '>Ver explodida</button>';
Wb += '<button type="button" class="bimexp-bt" data-bimexp-acao="fechar">Fechar</button></div>';
if (Ub) Wb += '<p class="bimexp-motivo" data-bimexp="motivo">Este grupo n\u00E3o tem ficha ligada.</p>';
ob.innerHTML = Wb; ob.hidden = false;
}
function Fb(Sb) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(Sb); } catch (Tb) {} try { if (j._hint) j._hint(Sb); } catch (Tb) {} }
function Gb() { xb(); if (ob) { try { ob.parentNode.removeChild(ob); } catch (Sb) {} ob = null; } }
function Hb(Sb) { if (Sb && j._cliqueNormal) { try { j._cliqueNormal(Sb); } catch (Tb) {} } }
rb = function (Sb, Tb) {
var Ub = Sb && Sb.uid;
if (!Ub) {
if (v || za()) nb();
Hb(Tb); return;
}
var Vb = gb(Ub);
if (!Vb) { if (v || za()) nb(); Hb(Tb); return; }
if (!v) { kb(Ub); return; }
if (v.modulo !== Vb.modulo || v.mid !== Vb.mid) { nb(); kb(Ub); return; }
if (!v.aberto) { kb(Ub); return; }
Hb(Tb);
if (!j._visitante) { qb = Ub; Eb(); }
};
rb._grupo = true;
function Ib() {
var Sb = w.clique && n.alvo === 1 && C && C.nVol > 0;
if (Sb) { if (!j._aoClicarPeca) { sb = null; j._aoClicarPeca = rb; } }
else if (j._aoClicarPeca === rb) { j._aoClicarPeca = sb; sb = null; }
}
function Jb() {
if (pb) { xb(); return true; }
if (!(v || za())) return false;
if (j._ferramentaClique && j._ferramentaClique()) return false;
qb = null; nb(); return true;
}
function Kb(Sb) {
if (!Sb || (Sb.key !== "Escape" && Sb.keyCode !== 27)) return;
var Tb = Sb.target && Sb.target.tagName; if (/^(INPUT|TEXTAREA|SELECT)$/.test(Tb || "")) return;
if (a.document.getElementById("modal-bg") || Bb()) return;
if (Jb()) { Sb.stopPropagation(); Sb.preventDefault(); }
}
if (a.document && a.document.addEventListener) { a.document.addEventListener("keydown", Kb, true); tb = true; }
function Lb() {
if (!G.on) return [];
var Sb = H ? Oa() : (za() ? Na() : Ma()), Tb = [], Ub = [1e30, 1e30, 1e30], Vb = [-1e30, -1e30, -1e30];
Sb.forEach(function (Yb) { l.cantos(l.desloca(Yb.caixa, Yb.desl || [0, 0, 0])).forEach(function (Zb) { for (var _b = 0; _b < 3; _b++) { if (Zb[_b] < Ub[_b]) Ub[_b] = Zb[_b]; if (Zb[_b] > Vb[_b]) Vb[_b] = Zb[_b]; } }); });
var Wb = Math.max(Vb[0] - Ub[0], Vb[2] - Ub[2]); if (!(Wb > 0)) return Tb;
var Xb = Wb * 0.012;
Sb.forEach(function (Yb) {
var Zb = Math.max(Yb.caixa.meia[0], Yb.caixa.meia[1], Yb.caixa.meia[2]) * 2, _b = Yb.desl || [0, 0, 0];
var $b = [Yb.caixa.c[0] + _b[0], Yb.caixa.c[1] + _b[1] + Yb.caixa.meia[1] + Xb * 1.2, Yb.caixa.c[2] + _b[2]];
m.numeroPecas(m.fmtM(Zb), { centro: $b, altura: Xb }).forEach(function (ac) { Tb.push(ac); });
});
return Tb;
}
function Mb(Sb) {
if ((s || n.alvo === 1) && V() !== D) {
if (s) la();
ib();
C = null; var Tb = _(); p = (o && Tb.desl[o]) || {}; q++;
if (!Object.keys(p).length) { n.t = 0; n.k = 0; n.alvo = 0; n.movendo = false; o = null; na = false; I = null; J = null; G.k = -1; }
else if (n.alvo === 1) ka(n.k);
}
if (n.movendo || t.movendo || s) {
l.passo(n, (Sb || 0) * 1000); l.passo(t, (Sb || 0) * 1000);
if (n.mudou || t.mudou || (s && ma())) ka(n.k, t.k);
if (t.k === 0 && !t.movendo && t.alvo === 0 && za()) { u = {}; q++; if (s) ka(n.k, 0); G.k = -1; }
if (n.k === 0 && t.k === 0 && !n.movendo && !t.movendo && s) la();
}
var Ub = !!(n.movendo || t.movendo);
if (K && !Ub) Aa();
K = Ub;
if (z && !n.movendo && !t.movendo) { z = false; if (!H) { try { wa(); } catch (Vb) {} } }
if (v && !H && (j._selN || 0) !== v.sel) fb();
if (na && !n.movendo) { na = false; if (!H) { try { qa(); } catch (Vb) {} } }
if (H && H.reenq && !n.movendo) { H.reenq = false; try { Ba(); } catch (Vb) {} }
if (H && (j._selN || 0) !== H.sel) { H.sel = j._selN || 0; if (j._raioXChaves) j._raioXChaves([H.chave], false); eb(); }
Ib(); Db();
if (G.on) Wa(false);
Pb(Sb);
}
var Nb = null, Ob = 0;
function Pb(Sb) {
Ob += Sb || 0; if (Ob < 1) return; Ob = 0;
var Tb = a.BimRibbon; if (!Tb || !Tb.desabilitar) return;
var Ub = ca(), Vb = Ub.modos.length ? "" : Ub.motivo, Wb = Vb + "|" + Ub.modos.map(function (Xb) { return Xb.id; }).join();
if (Wb === Nb) return; Nb = Wb;
Tb.desabilitar("explodir", Vb); Tb.desabilitar("explodir-montar", Vb);
l.ORDEM.forEach(function (Xb) { var Yb = Ub.modos.some(function (Zb) { return Zb.id === Xb.id; }); Tb.desabilitar("explodir-" + Xb.id, Yb ? "" : "Este modelo não tem o modo " + Xb.nome + "."); });
try { if (a.BimShell && a.BimShell.pintarFita) a.BimShell.pintarFita(); } catch (Xb) {}
}
j._tickExtra.push(Mb);
function Qb(Sb) {
function Tb(ic, jc) { for (var kc = 0; kc < jc.length; kc++) { ic ^= jc[kc]; ic = Math.imul(ic, 16777619) >>> 0; } return ic; }
var Ub = 2166136261, Vb = 2166136261, Wb = 2166136261, Xb = 0, Yb = 0, Zb = 0, _b = 0, $b = 0, ac = {}, bc = {}, cc = {}, dc = [];
(Sb || []).forEach(function (ic) { cc[ic] = 1; });
S().forEach(function (ic) {
if (ic._agreg) ea(ic._agreg).forEach(function (lc) {
var mc = lc.malha.geometry.attributes.position.array; Ub = Tb(Ub, new Uint8Array(mc.buffer, mc.byteOffset, mc.byteLength)); Yb++; dc.push(lc.malha.geometry.attributes.position.version);
lc.faixas.forEach(function (nc) { var oc = fa(nc.ref); if (oc && cc[oc] && !ac[oc]) { var pc = nc.iniVert * 3; ac[oc] = [mc[pc] + lc.malha.position.x, mc[pc + 1] + lc.malha.position.y, mc[pc + 2] + lc.malha.position.z]; } });
});
var jc = j._arestasDoModelo ? j._arestasDoModelo(ic.mid) : null;
if (jc && jc.ls) {
var kc = jc.ls.geometry.attributes.position.array; Ub = Tb(Ub, new Uint8Array(kc.buffer, kc.byteOffset, kc.byteLength)); Wb = Tb(Wb, new Uint8Array(kc.buffer, kc.byteOffset, kc.byteLength)); Xb++;
jc.faixas.forEach(function (lc) { var mc = fa(lc.ref); if (mc && cc[mc] && !bc[mc]) { var nc = lc.ini * 3; bc[mc] = [kc[nc] + jc.ls.position.x, kc[nc + 1] + jc.ls.position.y, kc[nc + 2] + jc.ls.position.z]; } });
}
});
Object.keys(E).forEach(function (ic) { E[ic].forEach(function (jc) {
var kc = new Float64Array(jc.matrix.elements); Vb = Tb(Vb, new Uint8Array(kc.buffer)); Zb++;
if (jc.userData._matFechada) _b++; if (jc.userData._explPos0) $b++;
}); });
var ec = {};
var fc = {}, gc = {}, hc = {};
Object.keys(cc).forEach(function (ic) { var jc = (E[ic] || [])[0]; if (jc) { ec[ic] = [jc.position.x, jc.position.y, jc.position.z]; fc[ic] = jc.matrix.elements.slice(); gc[ic] = [jc.quaternion.x, jc.quaternion.y, jc.quaternion.z, jc.quaternion.w]; hc[ic] = [jc.scale.x, jc.scale.y, jc.scale.z]; } });
return { mats: fc, quats: gc, escs: hc, buf: Ub.toString(16), mat: Vb.toString(16), ha: Xb ? Wb.toString(16) : "0", arestas: Xb, arVerts: bc, partes: Yb, malhas: Zb, matFechadas: _b, explPos0: $b, verts: ac, meshes: ec, vers: dc };
}
function Rb() {
ib();
if (j._aoClicarPeca === rb) j._aoClicarPeca = sb;
if (tb && a.document) { try { a.document.removeEventListener("keydown", Kb, true); } catch (Tb) {} tb = false; }
Gb();
if (s) { n.t = 0; n.k = 0; n.movendo = false; try { ka(0, 0); la(); } catch (Tb) {} }
Ta(); G.on = false; H = null; v = null; _a(false);
var Sb = j._tickExtra.indexOf(Mb); if (Sb !== -1) j._tickExtra.splice(Sb, 1);
}
return { tick: Mb, info: ca, explodir: Ca, montar: Da, montarAgora: Ea, ligada: ya, chaveRA: Fa, estado: Ga, cotasVivas: function (Sb) { A = false; return Za(Sb); }, cotasLigadas: function () { return G.on; },
focoPeca: bb, focoSair: cb, focoAtual: function () { return H ? H.uid : null; }, dadosPeca: ba, diag: $a, recalcular: ab,
pecasDeCotas: Lb, dispor: Rb, prova: Qb, _estado: n, _estado2: t,
grupoDaPeca: function (Sb) { var Tb = gb(Sb); return Tb ? { modulo: Tb.modulo, mid: Tb.mid, titulo: Tb.titulo, n: Tb.n, ficha: Tb.ficha, uids: Tb.uids } : null; },
grupoEscolher: kb, grupoAbrir: lb, grupoAgrupar: mb, grupoFechar: nb, grupoEstado: hb,
grupoOpcoes: function (Sb) {
if (Sb && typeof Sb.cotasAuto === "boolean") w.cotasAuto = Sb.cotasAuto;
if (Sb && typeof Sb.cartao === "boolean") { w.cartao = Sb.cartao; Eb(); }
if (Sb && typeof Sb.clique === "boolean") { w.clique = Sb.clique; Ib(); }
if (Sb && typeof Sb.base === "number" && isFinite(Sb.base)) { w.base = Sb.base; Eb(); }
if (Sb && (typeof Sb.topo === "number" || Sb.topo === null)) { w.topo = Sb.topo; Eb(); }
return { cotasAuto: w.cotasAuto, cartao: w.cartao, clique: w.clique, base: w.base, topo: w.topo };
},
grupoEsc: Jb, abrirFicha: yb, fecharFicha: xb, cartaoAtual: function () { return ob && !ob.hidden ? ob : null; },
grupoOuvir: function (Sb) { B = typeof Sb === "function" ? Sb : null; } };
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
