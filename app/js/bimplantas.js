/*RA:5d50ba4b94f009c746bfb90c1d7ba89b:ef5aeaac923af8d16bc42512900e04f7*/
(function (a) {
"use strict";
var b = a.PlantaEspecies, c = a.PlantaMat, d = "orcapro_bim_plantas", e = 0.5;
var f = 7, g = 22, h = 2.4, i = 8, j = 15000;
var k = [], l = [], m = [], n = {}, o = {}, p = [], q = null, r = 0, s = 0, t = 0, u = 0, v = false, w = 0, x = { feitas: 0, ms: 0 };
var y = { estacao: "verao", vento: 0.45, folhas: true, corte: 0, cheio: false };
function z(za) { return za === 12 || za <= 2 ? "verao" : za <= 5 ? "outono" : za <= 8 ? "inverno" : "primavera"; }
(function () { y.estacao = z(new Date().getMonth() + 1); try { var za = JSON.parse(a.localStorage.getItem(d) || "null"); if (za) A(za); } catch (Aa) { } })();
function A(za) { if (b && b.ESTACOES.indexOf(za.estacao) >= 0) y.estacao = za.estacao; if (isFinite(za.vento) && za.vento != null) y.vento = Math.max(0, Math.min(1, +za.vento)); if (typeof za.folhas === "boolean") y.folhas = za.folhas; if (typeof za.cheio === "boolean") y.cheio = za.cheio; if (isFinite(za.corte) && za.corte != null) y.corte = Math.max(0, Math.min(0.4, +za.corte)); }
function B(za) { return !za.estacao || za.estacao === "projeto" ? y.estacao : za.estacao; }
var C = { ganho: 2.35, sat: 0.76, calor: 1.13 };
function D(za, Aa, Ba) { var Ca = b && b.GRAMAS[Ba]; if (!Ca || !c) return Aa; c.tom(za, C.ganho, C.sat, C.calor); var Da = a.PlantaFoto3d; c.chao(za, Aa, Ca.seca);
if (Da && Da.temGrama && Da.temGrama(Ba)) { var Ea = function () { Da.chaoGrama(za, Aa, Ba); F(); if (q && q.sujar) q.sujar(); }; if (Da.prontaGrama(za, Ba, Ea)) Ea(); }
m.push({ mt: Aa, S: Ca, THREE: za }); F(); v = true; return Aa; }
function E(za, Aa, Ba) { var Ca = Aa.estacoes[Ba] || {}, Da = new za.Color(Aa.cor), Ea = new za.Color(Ca.cor || Aa.cor); return [Ea.r / Math.max(Da.r, 1e-3), Ea.g / Math.max(Da.g, 1e-3), Ea.b / Math.max(Da.b, 1e-3)]; }
function F() { m.forEach(function (za) { var Aa = za.S.estacoes[y.estacao] || {}; if (za.mt.userData.tintaGrama) { za.mt.color.setRGB(1, 1, 1); za.mt.userData.tintaGrama.fromArray(E(ka || za.THREE, za.S, y.estacao)); if (za.mt.userData.corLin) za.mt.userData.corLin.copy(za.mt.color); return; } za.mt.color.set(Aa.cor || za.S.corLonge || za.S.cor); if (za.mt.userData.corLin) za.mt.userData.corLin.copy(za.mt.color); }); }
function G(za, Aa, Ba) { if (!n[Aa]) { n[Aa] = c.material(za, Ba); n[Aa].userData.viva = true; n[Aa].userData.sombraPlanta = c.sombra(za, Ba); } return n[Aa]; }
function H(za, Aa, Ba, Ca) {
var Da = B(Aa), Ea = [Aa.especie, Aa.altura || 0, Aa.copa || 0, Aa.semente || 7, Da, Ba].join("|"), Fa = o[Ea];
if (!Fa) {
if (Ca) return undefined; var Ga = Date.now(), Ha = b.montar(Aa.especie, { nivel: Ba, altura: Aa.altura, copa: Aa.copa, estacao: Da, semente: Aa.semente }); Fa = { k: Ea, partes: {} };
Ha.pecas.forEach(function (Ia) { Fa.partes[Ia.papel] = { geo: c.geometria(za, Ia.malha), mat: Ia.mat, mk: [Aa.especie, Ia.papel, Da, Math.round((Aa.altura || 0) * 20), Ba ? 1 : 0].join("|") }; });
o[Ea] = Fa; p.push(Ea); x.feitas++; x.ms += Date.now() - Ga;
if (p.length > 60) I();
}
return Fa.partes[Aa.parte] || null;
}
function I() { var za = {}; k.forEach(function (Aa) { za[Aa.userData.plantaK] = 1; }); p = p.filter(function (Aa) { if (za[Aa] || p.length < 40) return true; var Ba = o[Aa], Ca; for (Ca in Ba.partes) Ba.partes[Ca].geo.dispose(); delete o[Aa]; return false; }); }
function J(za, Aa, Ba, Ca) {
if (Aa.userData.plantaFoto) return K(za, Aa, Ba, Ca);
var Da = Aa.userData.planta, Ea = H(za, Da, Ba, Ca); if (Ea === undefined) return false;
Aa.userData.plantaNivel = Ba; Aa.userData.plantaK = [Da.especie, Da.altura || 0, Da.copa || 0, Da.semente || 7, B(Da), Ba].join("|");
if (!Ea) { if (!Aa.userData.plantaFora) { Aa.userData.plantaFora = true; Aa.geometry = O(za, Aa.geometry); } return true; }
var Fa = Aa.userData.plantaMat, Ga = G(za, Ea.mk, Ea.mat); Aa.userData.plantaFora = false; Aa.geometry = Ea.geo;
if (!Fa || Aa.material === Fa) Aa.material = Ga;
Aa.userData.plantaMat = Ga; Aa.userData.plantaDado = Ea.mat; Aa.customDepthMaterial = Ga.userData.sombraPlanta; return true;
}
function K(za, Aa, Ba, Ca) {
var Da = Aa.userData.planta, Ea = a.PlantaFoto3d, Fa = B(Da), Ga = b.ESPECIES[Da.especie], Ha = Ga.estacoes[Fa] || {}, Ia = Math.round(Ga.balanco * (Da.altura || Ga.altura) / Ga.altura * 100) / 100, Ja = Ea.pronta(za, Da.especie, N);
if (Aa.userData.plantaLeve !== Fa) { var Ka = H(za, Da, 2); Aa.userData.plantaLeve = Fa; if (Ka) { Aa.geometry = Ka.geo; if (Ka.mat.papel === "casca") Aa.userData.plantaMat.color.copy(c.corLisa(za, Ka.mat)); else Aa.userData.plantaMat.color.set(Ka.mat.cor == null ? 0xffffff : Ka.mat.cor); } else Aa.geometry = O(za, Aa.geometry); Aa.userData.plantaFora = !Ka; if (Ka) Aa.userData.plantaDado = Ka.mat; }
if (Ja && !Ca && Ea.pedir(za, Da, Da.parte, Ba, N)) Ca = true;
if (Ja) { var La = Ha.tom || 1, Ma = Ea.grupo(za, Da, Da.parte, Ba, { folha: Ha.folha, flor: Ha.flor, fruto: Ha.fruto, tom: Ha.tinta || [La, La, La] }, Ia, Ca); if (Ma === undefined) return false; L(Aa); if (Ma) { Aa.add(Ma); Aa.userData.plantaGrupo = Ma; Ea.rala(Ma, W); } Aa.userData.plantaMat.visible = false; }
Aa.userData.plantaNivel = Ja ? Ba : -1; Aa.userData.plantaK = [Da.especie, Da.altura || 0, Da.copa || 0, Da.semente || 7, Fa, 2].join("|"); return true;
}
function L(za) { if (za.userData.plantaGrupo) { za.remove(za.userData.plantaGrupo); za.userData.plantaGrupo = null; } }
function M() { if (q && q.sujar) q.sujar(); }
function N() { s = 0; w = 1; if (q && q.sujar) q.sujar(); }
function O(za, Aa) { var Ba = new za.BufferGeometry(); Ba.setAttribute("position", new za.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3)); Ba.setDrawRange(0, 0); if (Aa && Aa.boundingSphere) Ba.boundingSphere = Aa.boundingSphere.clone(); else Ba.boundingSphere = new za.Sphere(new za.Vector3(), 1); return Ba; }
function P(za, Aa, Ba) {
c.tom(za, C.ganho, C.sat, C.calor);
Aa.userData.planta = Ba; Aa.userData.famPremium = true; Aa.userData.folhagem = true; Aa.castShadow = Aa.receiveShadow = true;
if (Ba.area) { var Ca = b.montar(Ba.especie, { nivel: 2, estacao: B(Ba), comprimento: e, largura: e }).pecas[0]; Aa.material = Aa.userData.plantaMat = G(za, "base|" + Ba.especie + "|" + B(Ba), Ca.mat); Aa.castShadow = false; R(za, Aa, Ba.especie, Ba); return Aa; }
if (a.PlantaFoto3d && a.PlantaFoto3d.tem(Ba.especie)) { var Da = null; b.ESTACOES.some(function (Ea) { Da = b.montar(Ba.especie, { nivel: 2, altura: Ba.altura, estacao: Ea, semente: Ba.semente }).pecas.filter(function (Fa) { return Fa.papel === Ba.parte; })[0]; return Da; });
Aa.userData.plantaFoto = true; Aa.material = Aa.userData.plantaMat = c.material(za, Object.assign({}, Da.mat, { semFoto: true })); Aa.material.userData.viva = true; }
J(za, Aa, 2); k.push(Aa); return Aa;
}
function Q(za, Aa) {
var Ba = Aa.attributes.position, Ca = Aa.index, Da = Ca ? Ca.count : Ba.count, Ea, Fa, Ga = [], Ha = Infinity, Ia = -Infinity, Ja = Infinity, Ka = -Infinity, La = -Infinity;
function Ma(nb) { nb = Ca ? Ca.getX(nb) : nb; return [Ba.getX(nb), Ba.getY(nb), Ba.getZ(nb)]; }
for (Ea = 0; Ea + 2 < Da; Ea += 3) { var Na = Ma(Ea), Oa = Ma(Ea + 1), Pa = Ma(Ea + 2), Qa = Oa[0] - Na[0], Ra = Oa[1] - Na[1], Sa = Oa[2] - Na[2], Ta = Pa[0] - Na[0], Ua = Pa[1] - Na[1], Va = Pa[2] - Na[2], Wa = Ra * Va - Sa * Ua, Xa = Sa * Ta - Qa * Va, Ya = Qa * Ua - Ra * Ta, Za = Math.sqrt(Wa * Wa + Xa * Xa + Ya * Ya);
if (!(Za > 1e-9) || Math.abs(Xa) / Za < 0.5) continue; Ga.push([Na, Oa, Pa, Xa / Za]); }
var _a = Ga.filter(function (nb) { return nb[3] > 0; }); if (_a.length) Ga = _a; if (!Ga.length) return null;
Ga.forEach(function (nb) { for (Fa = 0; Fa < 3; Fa++) { Ha = Math.min(Ha, nb[Fa][0]); Ia = Math.max(Ia, nb[Fa][0]); Ja = Math.min(Ja, nb[Fa][2]); Ka = Math.max(Ka, nb[Fa][2]); La = Math.max(La, nb[Fa][1]); } });
var $a = Ia - Ha, ab = Ka - Ja; if (!($a > 0.02) || !(ab > 0.02)) return null; var bb = Math.max(0.03, Math.max($a, ab) / 1022), cb = Math.ceil($a / bb) + 2, db = Math.ceil(ab / bb) + 2, eb = za.DataUtils.toHalfFloat, fb = new Uint16Array(cb * db * 4), gb = eb(1), hb = new Float32Array(cb * db), ib = Ha - bb, jb = Ja - bb;
for (Ea = 0; Ea < hb.length; Ea++) hb[Ea] = NaN;
Ga.forEach(function (nb) { var ob = nb[0], pb = nb[1], qb = nb[2], rb = (pb[2] - qb[2]) * (ob[0] - qb[0]) + (qb[0] - pb[0]) * (ob[2] - qb[2]); if (Math.abs(rb) < 1e-12) return;
var sb = Math.max(0, Math.floor((Math.min(ob[0], pb[0], qb[0]) - ib) / bb - 0.5)), tb = Math.min(cb - 1, Math.ceil((Math.max(ob[0], pb[0], qb[0]) - ib) / bb)), ub = Math.max(0, Math.floor((Math.min(ob[2], pb[2], qb[2]) - jb) / bb - 0.5)), vb = Math.min(db - 1, Math.ceil((Math.max(ob[2], pb[2], qb[2]) - jb) / bb)), wb, xb;
for (xb = ub; xb <= vb; xb++) for (wb = sb; wb <= tb; wb++) { var yb = ib + (wb + 0.5) * bb, zb = jb + (xb + 0.5) * bb, Ab = ((pb[2] - qb[2]) * (yb - qb[0]) + (qb[0] - pb[0]) * (zb - qb[2])) / rb, Bb = ((qb[2] - ob[2]) * (yb - qb[0]) + (ob[0] - qb[0]) * (zb - qb[2])) / rb, Cb = 1 - Ab - Bb; if (Ab < -1e-6 || Bb < -1e-6 || Cb < -1e-6) continue; var Db = Ab * ob[1] + Bb * pb[1] + Cb * qb[1], Eb = xb * cb + wb; if (!(hb[Eb] >= Db)) hb[Eb] = Db; } });
for (Ea = 0; Ea < hb.length; Ea++) { fb[Ea * 4] = hb[Ea] === hb[Ea] ? gb : 0; fb[Ea * 4 + 3] = gb; }
for (Ea = 0; Ea < hb.length; Ea++) { var kb = hb[Ea]; if (kb !== kb) { var lb = [Ea - 1, Ea + 1, Ea - cb, Ea + cb]; for (Fa = 0; Fa < 4 && kb !== kb; Fa++) if (hb[lb[Fa]] === hb[lb[Fa]]) kb = hb[lb[Fa]]; if (kb !== kb) kb = La; } fb[Ea * 4 + 1] = eb(kb); }
var mb = new za.DataTexture(fb, cb, db, za.RGBAFormat, za.HalfFloatType); mb.magFilter = mb.minFilter = za.LinearFilter; mb.needsUpdate = true;
return { tex: mb, caixa: [ib, jb, cb * bb, db * bb], cot: hb, nx: cb, nz: db, px: bb };
}
function R(za, Aa, Ba, Ca) {
S(Aa); var Da = new za.Group(), Ea = Q(za, Aa.geometry); if (!Ea) return null;
var Fa = [], Ga, Ha, Ia, Ja, Ka = Math.max(1, Math.round(e / Ea.px)); for (Ha = 0; Ha * e < Ea.caixa[3]; Ha++) for (Ga = 0; Ga * e < Ea.caixa[2]; Ga++) { var La = NaN; for (Ja = 0; Ja <= Ka && La !== La; Ja += 2) for (Ia = 0; Ia <= Ka && La !== La; Ia += 2) { var Ma = Math.min(Ea.nx - 1, Math.round(Ga * e / Ea.px) + Ia), Na = Math.min(Ea.nz - 1, Math.round(Ha * e / Ea.px) + Ja); La = Ea.cot[Na * Ea.nx + Ma]; } if (La === La) Fa.push([Ea.caixa[0] + (Ga + 0.5) * e, La, Ea.caixa[1] + (Ha + 0.5) * e, ((Ga * 7 + Ha * 13) % 4) * Math.PI / 2]); }
delete Ea.cot; Da.name = "gramado"; Da.userData.sem2d = Da.userData.semIfc = true; Aa.add(Da); var Oa = { malha: Aa, grupo: Da, especie: Ba, planta: Ca || {}, masc: Ea, tiles: Fa, niveis: [], cam: null, chave: "" }; Aa.userData.gramado = Oa; l.push(Oa); return Oa;
}
function S(za) { var Aa = za.userData.gramado; if (!Aa) return; T(Aa); if (Aa.masc) Aa.masc.tex.dispose(); if (Aa.grupo.parent) Aa.grupo.parent.remove(Aa.grupo); l = l.filter(function (Ba) { return Ba !== Aa; }); delete za.userData.gramado; }
function T(za) { za.niveis.forEach(function (Aa) { if (Aa) Aa.forEach(function (Ba) { Ba.geometry.dispose(); Ba.material.dispose(); Ba.dispose && Ba.dispose(); za.grupo.remove(Ba); }); }); za.niveis = []; }
function U(za, Aa, Ba) {
var Ca = a.PlantaFoto3d; if (Ca && Ca.temGrama && Ca.temGrama(Aa.especie)) {
if (!Ca.prontaGrama(za, Aa.especie, function () { Aa.cam = null; if (q && q.sujar) q.sujar(); })) { Aa.cam = null; return null; }
var Da = b.GRAMAS[Aa.especie], Ea = B(Aa.planta), Fa = Da.estacoes[Ea] || {}, Ga = Aa.planta.altura || y.corte, Ha = (Ga || Da.altura) * (Ga && !Aa.planta.altura ? 1 : Fa.cresce || 1), Ia = Math.ceil(Math.pow(2 * (Ba ? i : h) / e + 2, 2) * 0.8);
return Ca.grama(za, Aa.especie, { lado: e, altura: Ha, base: Da.altura, nivel: Ba, palha: Fa.palha || 0, flor: Fa.flor || 0, tinta: E(za, Da, Ea), mascara: { tex: Aa.masc.tex, caixa: Aa.masc.caixa, raio: i } }).map(function (Ma) { return V(za, Aa, new za.InstancedMesh(Ma.geo, Ma.mat, Math.min(Ia, Math.max(1, Aa.tiles.length)))); });
}
var Ja = B(Aa.planta), Ka = b.montar(Aa.especie, { nivel: Ba, estacao: Ja, altura: Aa.planta.altura || y.corte || undefined, corte: !!(y.corte && !Aa.planta.altura), comprimento: e, largura: e }), La = Math.ceil(Math.pow(2 * (Ba ? i : h) / e + 2, 2) * 0.8);
return Ka.pecas.filter(function (Ma) { return Ma.papel !== "base"; }).map(function (Ma) { var Na = {}, Oa; for (Oa in Ma.mat) Na[Oa] = Ma.mat[Oa]; Na.mascara = { tex: Aa.masc.tex, caixa: Aa.masc.caixa, raio: i }; var Pa = new za.InstancedMesh(c.geometria(za, Ma.malha), c.material(za, Na), Math.min(La, Math.max(1, Aa.tiles.length))); return V(za, Aa, Pa); });
}
function V(za, Aa, Ba) { Ba.frustumCulled = false; Ba.castShadow = false; Ba.receiveShadow = true; Ba.raycast = function () {}; Ba.userData.sem2d = Ba.userData.semIfc = true; Ba.userData.famPremium = true; Ba.count = 0; $(Ba); Aa.grupo.add(Ba); return Ba; }
var W = 1, X = 16, Y = 0;
function Z(za, Aa) { if (!(Aa > 0) || Aa > 1) return; X += (Aa * 1000 - X) * 0.08; if (y.cheio) { if (W !== 1) { W = 1; _(); } return; } if (za - Y < 900) return; var Ba = X > 45 ? Math.max(0.34, W - 0.22) : X < 22 ? Math.min(1, W + 0.1) : W; if (Ba !== W) { Y = za; W = Ba; _(); } }
function _() { k.forEach(function (za) { if (za.userData.plantaGrupo) a.PlantaFoto3d.rala(za.userData.plantaGrupo, W); }); l.forEach(function (za) { za.niveis.forEach(function (Aa) { if (Aa) Aa.forEach($); }); }); }
function $(za) { var Aa = za.geometry.index.count; za.geometry.setDrawRange(0, W >= 1 ? Infinity : Math.floor(Aa * W / 24) * 24); }
var aa = null, ba = null, ca = null, da = null, ea = null;
function fa(za, Aa, Ba, Ca) {
Aa.grupo.visible = !Ca && y.folhas; if (!Aa.grupo.visible) return; var Da = B(Aa.planta) + "|" + y.corte; if (Aa.chave !== Da) { T(Aa); Aa.chave = Da; Aa.cam = null; }
if (!aa) { aa = new za.Vector3(); ba = new za.Matrix4(); ca = new za.Vector3(); ea = new za.Vector3(); }
aa.copy(Ba.position); Aa.malha.worldToLocal(aa); Ba.getWorldDirection(ea); ca.copy(Ba.position).add(ea); Aa.malha.worldToLocal(ca).sub(aa);
if (Aa.cam && Aa.cam.p.distanceToSquared(aa) < 0.02 && Aa.cam.d.dot(ca) > 0.985) return; Aa.cam = { p: aa.clone(), d: ca.clone() };
var Ea = [[], []]; Aa.tiles.forEach(function (Fa) { var Ga = Fa[0] - aa.x, Ha = Fa[1] - aa.y, Ia = Fa[2] - aa.z, Ja = Math.sqrt(Ga * Ga + Ha * Ha + Ia * Ia); if (Ja > i + 0.4) return; if (Ja > 1.2 && Ga * ca.x + Ha * ca.y + Ia * ca.z < -0.5) return; Ea[Ja < h ? 0 : 1].push(Fa); });
[0, 1].forEach(function (Fa) { if (!Ea[Fa].length) { (Aa.niveis[Fa] || []).forEach(function (Ga) { Ga.count = 0; }); return; } if (!Aa.niveis[Fa]) Aa.niveis[Fa] = U(za, Aa, Fa); if (!Aa.niveis[Fa]) return;
Aa.niveis[Fa].forEach(function (Ga) { var Ha = Math.min(Ea[Fa].length, Ga.instanceMatrix.count), Ia; for (Ia = 0; Ia < Ha; Ia++) { var Ja = Ea[Fa][Ia]; ba.makeRotationY(Ja[3]).setPosition(Ja[0], 0, Ja[2]); Ga.setMatrixAt(Ia, ba); } Ga.count = Ha; Ga.instanceMatrix.needsUpdate = true; }); });
}
function ga(za, Aa) {
Aa.scene.traverse(function (Ba) { if (!Ba.isMesh || Ba.userData.planta) return; var Ca = Ba.material && Ba.material.userData && Ba.material.userData.acabEnt;
if (Ca && Ca.gramado) { if (!Ba.userData.gramado || Ba.userData.gramado.especie !== Ca.gramado || Ba.userData.gramado.fonte !== Ba.geometry) { var Da = R(za, Ba, Ca.gramado, {}); if (Da) Da.fonte = Ba.geometry; if (Aa.sujar) Aa.sujar(); } }
else if (Ba.userData.gramado && Ca) S(Ba); });
}
var ha = null;
function ia(za, Aa) { if (!ha) ha = setTimeout(function () { ha = null; if (za.sujar) za.sujar(); }, Aa); }
function ja(za, Aa) { for (var Ba = za; Ba; Ba = Ba.parent) if (Ba === Aa) return true; return false; }
var ka = null;
function la(za, Aa, Ba) {
q = Aa; ka = za; r++; var Ca = Aa.camera, Da = !Ca.isPerspectiveCamera || (Aa.planta && Aa.planta.on) || (Aa.corteL && Aa.corteL.on), Ea = a.performance ? performance.now() : Date.now();
var Fa = Aa._cenaMudouEm || 0, Ga = Math.max(Fa, Aa._camMexeuEm || 0);
if (v && Fa >= t) { if (Ea - t > 500) { t = Ea; ga(za, Aa); } else ia(Aa, 520); }
if (a.PlantaFoto3d && a.PlantaFoto3d.envia && Aa.renderer) a.PlantaFoto3d.envia(Aa.renderer, M);
if (!k.length && !l.length) return;
if (l.length || k.length) Z(Ea, Ba);
if (l.length && r % 4 === 0) { l = l.filter(function (Ia) { if (ja(Ia.malha, Aa.scene)) { Ia.fora = 0; return true; } if (!Ia.fora) Ia.fora = Ea; if (Ea - Ia.fora < 15000) return true; T(Ia); Ia.masc.tex.dispose(); delete Ia.malha.userData.gramado; return false; }); l.forEach(function (Ia) { fa(za, Ia, Ca, Da); }); }
if (k.length && (w || Ga >= s)) { if (Ea - s > 180) { s = Ea; qa(za, Aa, Da, Ea); } else ia(Aa, 200); }
oa(za, Aa, Ea);
var Ha = Ea - Math.max(Aa._atividadeEm || 0, Aa._camMexeuEm || 0) < j;
if (y.vento > 0 && !Da && Ha) { u += Math.min(0.1, Ba > 0 ? Ba : 0.016); c.sopra(za, y.vento, u); if (Aa.sujar) Aa.sujar(); } else if (Da) c.sopra(za, 0, u);
}
var ma = null, na = 0;
function oa(za, Aa, Ba) {
var Ca = a.PlantaFoto3d, Da = []; if (!Ca || !Ca.sol || !Aa.renderer) return; k.forEach(function (Ea) { var Fa = Ea.userData.plantaGrupo; if (Fa && Fa.visible && ja(Fa, Aa.scene)) Da.push(Fa); }); if (!Da.length) return;
if (!ma || Ba - na > 1000) { na = Ba; ma = null; Aa.scene.traverse(function (Ea) { if (Ea.isDirectionalLight && Ea.visible && (!ma || Ea.intensity > ma.intensity)) ma = Ea; }); }
if (!ma) return; ma.updateMatrixWorld(); ma.target.updateMatrixWorld(); Da.forEach(function (Ea) { Ea.updateWorldMatrix(true, false); });
if (Ca.sol(za, Aa.renderer, ma, Da) && Aa.sujar) Aa.sujar();
}
var pa = null;
function qa(za, Aa, Ba, Ca) {
if (!pa) pa = new za.Vector3(); var Da = null, Ea = Infinity, Fa = [], Ga = [];
var Ha = [], Ia = f; k.forEach(function (Ka) { if (!Ka.userData.plantaFoto) return; Ka.getWorldPosition(pa); pa.y += (Ka.userData.planta.altura || 1) * 0.5; var La = Math.round(Math.max(0, pa.distanceTo(Aa.camera.position) - (Ka.userData.planta.altura || 1) * 0.35) * 1000) / 1000; if (La < f && Ha.indexOf(La) < 0) Ha.push(La); }); if (Ha.length > 2) { Ha.sort(function (Ka, La) { return Ka - La; }); Ia = Ha[2]; }
k.forEach(function (Ka) {
if (!ja(Ka, Aa.scene)) { if (!Ka.userData.plantaSaiu) Ka.userData.plantaSaiu = Ca; if (Ca - Ka.userData.plantaSaiu < 15000) Fa.push(Ka); return; } Ka.userData.plantaSaiu = 0; Fa.push(Ka); var La = Ka.userData.planta, Ma = B(La), Na = 2, Oa = 0;
Ka.getWorldPosition(pa); pa.y += (La.altura || 1) * 0.5; Oa = Math.max(0, pa.distanceTo(Aa.camera.position) - (La.altura || 1) * 0.35); if (!Ba) Na = Ka.userData.plantaFixo != null ? Ka.userData.plantaFixo : Oa < (Ka.userData.plantaFoto ? Ia - 0.0006 : f) ? 0 : Oa < g ? 1 : 2;
if (Ka.userData.plantaGrupo) Ka.userData.plantaGrupo.visible = Ka.material.visible === false || Ka === Aa.selected;
if (Ka.userData.plantaFoto && Ka.userData.plantaNivel === -1 && !a.PlantaFoto3d.pronta(za, La.especie)) return;
if (Ka.userData.plantaNivel === Na && Ka.userData.plantaK.indexOf("|" + Ma + "|") > 0) return;
if (J(za, Ka, Na, true)) return; if (Ka.userData.plantaFoto) Ga.push([Ka, Na, Oa]); if (Oa < Ea) { Ea = Oa; Da = [Ka, Na]; } });
if (Ga.length) { Ga.sort(function (Ka, La) { return Ka[2] - La[2]; }); if (Ga.slice(0, 12).every(function (Ka) { return a.PlantaFoto3d.pedir(za, Ka[0].userData.planta, Ka[0].userData.planta.parte, Ka[1], N); }) && Da && Da[0].userData.plantaFoto) { ia(Aa, 400); return; } }
k = Fa; if (a.PlantaFoto3d && Ha.length + k.length) { var Ja = {}; k.forEach(function (Ka) { if (Ka.userData.plantaGrupo) Ja[Ka.userData.plantaGrupo.userData.pacote] = 1; }); a.PlantaFoto3d.soltar(Ja); }
if (!Da) { w = 0; return; } if (!w) w = Ca; if (Ca - (Aa._camMexeuEm || 0) > 220 || Ca - w > 1500) { J(za, Da[0], Da[1]); w = Ca; s = Ca - 150; if (Aa.sujar) Aa.sujar(); } else ia(Aa, 240);
}
function ra(za) { if (za) { A(za); try { a.localStorage.setItem(d, JSON.stringify(y)); } catch (Aa) { } F(); s = 0; w = 1; l.forEach(function (Aa) { Aa.cam = null; }); if (q && q.sujar) { q._atividadeEm = a.performance ? performance.now() : Date.now(); q.sujar(); } } return { estacao: y.estacao, vento: y.vento, folhas: y.folhas, corte: y.corte, cheio: !!y.cheio }; }
function sa(za, Aa) {
var Ba = a.PlantaRender, Ca = ka, Da = za.userData, Ea = Da.gramado, Fa; if (!Ba || !Ca || !(Da.planta || Ea)) return null;
if (Da.plantaFoto && a.PlantaFoto3d.pronta(Ca, Da.planta.especie)) { var Ga = b.ESPECIES[Da.planta.especie].estacoes[B(Da.planta)] || {}, Ha = Ga.tom || 1, Ia = a.PlantaFoto3d.paraRender(Da.planta, Da.planta.parte, { folha: Ga.folha, flor: Ga.flor, fruto: Ga.fruto, tom: Ga.tinta || [Ha, Ha, Ha] }, Ba); if (Ia) return Ia; }
if (Da.planta && !Da.planta.area) { if (Da.plantaFora) return []; var Ja = null, Ka = za.geometry.index; if (Ka && Ka.count / 3 > Ba.TETO_PLANTA) { var La = H(Ca, Da.planta, 1); Ja = La && La.geo; } Fa = Ba.planta(za, a.document, Ja); return Fa ? [Fa] : null; }
if (!Ea) return null;
var Ma = b.GRAMAS[Ea.especie], Na = B(Ea.planta), Oa = Ma.estacoes[Na] || {}, Pa = new Ca.Color(Oa.cor || Ma.corLonge || Ma.cor), Qa = za.matrixWorld.elements, Ra = Aa.camera, Sa = Ra ? [Ra.position.x, Ra.position.y, Ra.position.z] : [0, 1e9, 0], Ta = Ra ? Ra.getWorldDirection(new Ca.Vector3()) : null;
var Ua = za.geometry.attributes.position, Va, Wa = new Float32Array(Ua.count * 3); for (Va = 0; Va < Ua.count; Va++) Wa[Va * 3] = Wa[Va * 3 + 1] = Wa[Va * 3 + 2] = 1;
Fa = [{ chave: "gramado|" + Ea.especie + "|" + Na, params: Ba.parametros("Gramado: " + Ma.nome + " (chão)", Ba.folhaNoRender([Pa.r * 0.9, Pa.g * 0.8, Pa.b * 0.8]), 1), geo: { attributes: { position: Ua, normal: za.geometry.attributes.normal, color: { count: Ua.count, getX: function () { return 1; }, getY: function () { return 1; }, getZ: function () { return 1; } } }, index: za.geometry.index } }];
if (!y.folhas || Sa[1] > 1e8) return Fa;
var Xa = new Ca.Vector3(), Ya = [[], []], Za = Ba.TETO_GRAMA; Ea.tiles.forEach(function (_a) { Xa.set(_a[0], _a[1], _a[2]).applyMatrix4(za.matrixWorld); var $a = Xa.x - Sa[0], ab = Xa.y - Sa[1], bb = Xa.z - Sa[2], cb = Math.sqrt($a * $a + ab * ab + bb * bb); if (cb > 14 || (cb > 1.2 && $a * Ta.x + ab * Ta.y + bb * Ta.z < -0.3)) return; Ya[cb < 1.6 ? 0 : 1].push(_a); });
[0, 1].forEach(function (_a) { if (!Ya[_a].length || Za < 2000) return; var $a = b.montar(Ea.especie, { nivel: _a, estacao: Na, altura: Ea.planta.altura || y.corte || undefined, corte: !!(y.corte && !Ea.planta.altura), comprimento: e, largura: e }).pecas.filter(function (db) { return db.papel !== "base"; }), ab = a.GramaFoto;
if (ab && ab.tem(Ea.especie)) { var bb = Ea.planta.altura || y.corte, cb = ab.ladrilho(Ea.especie, { lado: e, altura: (bb || Ma.altura) * (bb && !Ea.planta.altura ? 1 : Oa.cresce || 1), base: Ma.altura, nivel: _a, palha: Oa.palha || 0, flor: Oa.flor || 0 }); $a = [{ papel: "folha", malha: cb.folha, tons: ab.GRAMAS[Ea.especie].tipo ? null : ab.tons(cb.folha), mat: { cor: Oa.cor || Ma.corLonge || Ma.cor } }]; if (cb.flor) $a.push({ papel: "flor", malha: cb.flor, mat: { cor: Ma.corFlor } }); }
Ba.gramado(Ea, Ya[_a], $a, Sa, Qa, Ca.DataUtils.fromHalfFloat, _a ? Za : Za * 0.5).forEach(function (db) { var eb = new Ca.Color(db.mat.cor); Za -= db.tri; Fa.push({ chave: "gramado|" + Ea.especie + "|" + Na + "|" + db.papel, params: Ba.parametros("Gramado: " + Ma.nome + " (" + db.papel + ")", db.papel === "flor" ? [eb.r, eb.g, eb.b] : Ba.folhaNoRender([eb.r, eb.g, eb.b]), 0.75), geo: db.geo }); }); });
return Fa;
}
var ta = { primavera: "Primavera", verao: "Verão", outono: "Outono", inverno: "Inverno" };
function ua() {
var za = va(), Aa = za.length ? [{ id: "pl:troca", rotulo: za.length === 1 ? "1 planta antiga" : za.length + " plantas antigas", tipo: "botao", rotuloBotao: "Trocar pelas realistas", fn: wa }] : [];
if (!k.length && !l.length) return Aa.length ? { nome: "Plantas e gramados", params: Aa } : null;
return { nome: "Plantas e gramados", params: Aa.concat([
{ id: "pl:estacao", rotulo: "Estação do ano", tipo: "lista", valor: y.estacao, opcoes: b.ESTACOES.map(function (Ba) { return { id: Ba, rotulo: ta[Ba] || Ba }; }) },
{ id: "pl:vento", rotulo: "Vento", tipo: "lista", valor: y.vento < 0.05 ? "0" : y.vento < 0.35 ? "0.2" : y.vento < 0.7 ? "0.45" : "0.9", opcoes: [{ id: "0", rotulo: "Parado" }, { id: "0.2", rotulo: "Brisa" }, { id: "0.45", rotulo: "Moderado" }, { id: "0.9", rotulo: "Forte" }] },
{ id: "pl:corte", rotulo: "Altura da grama", tipo: "lista", valor: String(y.corte), opcoes: [{ id: "0", rotulo: "A da espécie" }, { id: "0.02", rotulo: "2 cm (aparada)" }, { id: "0.04", rotulo: "4 cm" }, { id: "0.08", rotulo: "8 cm" }, { id: "0.15", rotulo: "15 cm (sem corte)" }] },
{ id: "pl:folhas", rotulo: "Folhas do gramado", tipo: "sim-nao", valor: y.folhas }]) };
}
function va() { var za = a.BIM, Aa = null; if (!a.PlantaTroca || !za || !za.editarEstado) return []; try { Aa = za.editarEstado(); } catch (Ba) { return []; } return a.PlantaTroca.antigas(Aa && Aa.estado && Aa.estado.familias); }
function wa() {
var za = a.BIM, Aa = a.UI, Ba = za.editarEstado(), Ca = a.PlantaTroca.plano(Ba.estado.familias, function (Ea) { var Fa = za.instanciaInfo(Ea.id); return Fa && Fa.avaliado && Fa.avaliado.valores; }), Da = false;
if (Ca.ops.length) { try { Da = za.editarLote({ op: "lote", id: "plantas-" + new Date().getTime(), ops: Ca.ops }) !== false; } catch (Ea) { Da = false; } }
if (Aa && Aa.toast) Aa.toast(Da ? Ca.trocadas + (Ca.trocadas === 1 ? " planta trocada." : " plantas trocadas.") + " Ctrl+Z devolve as antigas." + (Ca.ficam.length ? " " + Ca.ficam.length + " ficaram como estavam: " + Ca.ficam[0].motivo + "." : "") : "Nenhuma planta foi trocada: não consegui ler as medidas delas.", Da ? "ok" : "erro");
return Da ? Ca : null;
}
function xa(za, Aa) { var Ba = String(za).slice(3), Ca = {}; if (["estacao", "vento", "corte", "folhas"].indexOf(Ba) < 0) return false; Ca[Ba] = Ba === "estacao" ? String(Aa) : Ba === "folhas" ? (Aa === true || Aa === "true") : +Aa; ra(Ca); return true; }
var ya = { VERSAO: 1, secaoVista: ua, mudarVista: xa, trocarAntigas: wa, paraRender: sa, vestir: P, cobrir: R, tick: la, config: ra, chao: D, TOM: C, _mascara: Q, _estado: function () { return { plantas: k.length, folga: W, media: X, gramados: l.length, feitas: x.feitas, ms: x.ms, niveis: k.map(function (za) { return za.userData.plantaNivel; }), ladrilhos: l.map(function (za) { return za.niveis.map(function (Aa) { return Aa ? Aa[0].count : 0; }); }) }; } };
a.BimPlantas = ya;
if (typeof module !== "undefined" && module.exports) module.exports = ya;
})(typeof window !== "undefined" ? window : this);
