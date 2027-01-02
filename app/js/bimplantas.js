/*RA:dd4cbe81edebbe98e6f766d5da2bf36c:3c01b7f274e33f066fba60357c952e7b*/
(function (a) {
"use strict";
var b = a.PlantaEspecies, c = a.PlantaMat, d = "orcapro_bim_plantas", e = 0.5;
var f = 7, g = 22, h = 2.4, i = 8, j = 15000;
var k = [], l = [], m = [], n = {}, o = {}, p = [], q = null, r = 0, s = 0, t = 0, u = 0, v = false, w = 0, x = { feitas: 0, ms: 0 };
var y = { estacao: "verao", vento: 0.45, folhas: true, corte: 0, cheio: false };
function z(ya) { return ya === 12 || ya <= 2 ? "verao" : ya <= 5 ? "outono" : ya <= 8 ? "inverno" : "primavera"; }
(function () { y.estacao = z(new Date().getMonth() + 1); try { var ya = JSON.parse(a.localStorage.getItem(d) || "null"); if (ya) A(ya); } catch (za) { } })();
function A(ya) { if (b && b.ESTACOES.indexOf(ya.estacao) >= 0) y.estacao = ya.estacao; if (isFinite(ya.vento) && ya.vento != null) y.vento = Math.max(0, Math.min(1, +ya.vento)); if (typeof ya.folhas === "boolean") y.folhas = ya.folhas; if (typeof ya.cheio === "boolean") y.cheio = ya.cheio; if (isFinite(ya.corte) && ya.corte != null) y.corte = Math.max(0, Math.min(0.4, +ya.corte)); }
function B(ya) { return !ya.estacao || ya.estacao === "projeto" ? y.estacao : ya.estacao; }
var C = { ganho: 2.35, sat: 0.76, calor: 1.13 };
function D(ya, za, Aa) { var Ba = b && b.GRAMAS[Aa]; if (!Ba || !c) return za; c.tom(ya, C.ganho, C.sat, C.calor); var Ca = a.PlantaFoto3d; c.chao(ya, za, Ba.seca);
if (Ca && Ca.temGrama && Ca.temGrama(Aa)) { var Da = function () { Ca.chaoGrama(ya, za, Aa); F(); if (q && q.sujar) q.sujar(); }; if (Ca.prontaGrama(ya, Aa, Da)) Da(); }
m.push({ mt: za, S: Ba, THREE: ya }); F(); v = true; return za; }
function E(ya, za, Aa) { var Ba = za.estacoes[Aa] || {}, Ca = new ya.Color(za.cor), Da = new ya.Color(Ba.cor || za.cor); return [Da.r / Math.max(Ca.r, 1e-3), Da.g / Math.max(Ca.g, 1e-3), Da.b / Math.max(Ca.b, 1e-3)]; }
function F() { m.forEach(function (ya) { var za = ya.S.estacoes[y.estacao] || {}; if (ya.mt.userData.tintaGrama) { ya.mt.color.setRGB(1, 1, 1); ya.mt.userData.tintaGrama.fromArray(E(ja || ya.THREE, ya.S, y.estacao)); if (ya.mt.userData.corLin) ya.mt.userData.corLin.copy(ya.mt.color); return; } ya.mt.color.set(za.cor || ya.S.corLonge || ya.S.cor); if (ya.mt.userData.corLin) ya.mt.userData.corLin.copy(ya.mt.color); }); }
function G(ya, za, Aa) { if (!n[za]) { n[za] = c.material(ya, Aa); n[za].userData.viva = true; n[za].userData.sombraPlanta = c.sombra(ya, Aa); } return n[za]; }
function H(ya, za, Aa, Ba) {
var Ca = B(za), Da = [za.especie, za.altura || 0, za.copa || 0, za.semente || 7, Ca, Aa].join("|"), Ea = o[Da];
if (!Ea) {
if (Ba) return undefined; var Fa = Date.now(), Ga = b.montar(za.especie, { nivel: Aa, altura: za.altura, copa: za.copa, estacao: Ca, semente: za.semente }); Ea = { k: Da, partes: {} };
Ga.pecas.forEach(function (Ha) { Ea.partes[Ha.papel] = { geo: c.geometria(ya, Ha.malha), mat: Ha.mat, mk: [za.especie, Ha.papel, Ca, Math.round((za.altura || 0) * 20), Aa ? 1 : 0].join("|") }; });
o[Da] = Ea; p.push(Da); x.feitas++; x.ms += Date.now() - Fa;
if (p.length > 60) I();
}
return Ea.partes[za.parte] || null;
}
function I() { var ya = {}; k.forEach(function (za) { ya[za.userData.plantaK] = 1; }); p = p.filter(function (za) { if (ya[za] || p.length < 40) return true; var Aa = o[za], Ba; for (Ba in Aa.partes) Aa.partes[Ba].geo.dispose(); delete o[za]; return false; }); }
function J(ya, za, Aa, Ba) {
if (za.userData.plantaFoto) return K(ya, za, Aa, Ba);
var Ca = za.userData.planta, Da = H(ya, Ca, Aa, Ba); if (Da === undefined) return false;
za.userData.plantaNivel = Aa; za.userData.plantaK = [Ca.especie, Ca.altura || 0, Ca.copa || 0, Ca.semente || 7, B(Ca), Aa].join("|");
if (!Da) { if (!za.userData.plantaFora) { za.userData.plantaFora = true; za.geometry = N(ya, za.geometry); } return true; }
var Ea = za.userData.plantaMat, Fa = G(ya, Da.mk, Da.mat); za.userData.plantaFora = false; za.geometry = Da.geo;
if (!Ea || za.material === Ea) za.material = Fa;
za.userData.plantaMat = Fa; za.userData.plantaDado = Da.mat; za.customDepthMaterial = Fa.userData.sombraPlanta; return true;
}
function K(ya, za, Aa, Ba) {
var Ca = za.userData.planta, Da = a.PlantaFoto3d, Ea = B(Ca), Fa = b.ESPECIES[Ca.especie], Ga = Fa.estacoes[Ea] || {}, Ha = Math.round(Fa.balanco * (Ca.altura || Fa.altura) / Fa.altura * 100) / 100, Ia = Da.pronta(ya, Ca.especie, M);
if (za.userData.plantaLeve !== Ea) { var Ja = H(ya, Ca, 2); za.userData.plantaLeve = Ea; if (Ja) { za.geometry = Ja.geo; za.userData.plantaMat.color.set(Ja.mat.cor == null ? 0xffffff : Ja.mat.cor); } else za.geometry = N(ya, za.geometry); za.userData.plantaFora = !Ja; if (Ja) za.userData.plantaDado = Ja.mat; }
if (Ia) { var Ka = Ga.tom || 1, La = Da.grupo(ya, Ca, Ca.parte, Aa, { folha: Ga.folha, flor: Ga.flor, fruto: Ga.fruto, tom: Ga.tinta || [Ka, Ka, Ka] }, Ha, Ba); if (La === undefined) return false; L(za); if (La) { za.add(La); za.userData.plantaGrupo = La; Da.rala(La, V); } za.userData.plantaMat.visible = false; }
za.userData.plantaNivel = Ia ? Aa : -1; za.userData.plantaK = [Ca.especie, Ca.altura || 0, Ca.copa || 0, Ca.semente || 7, Ea, 2].join("|"); return true;
}
function L(ya) { if (ya.userData.plantaGrupo) { ya.remove(ya.userData.plantaGrupo); ya.userData.plantaGrupo = null; } }
function M() { s = 0; w = 1; if (q && q.sujar) q.sujar(); }
function N(ya, za) { var Aa = new ya.BufferGeometry(); Aa.setAttribute("position", new ya.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3)); Aa.setDrawRange(0, 0); if (za && za.boundingSphere) Aa.boundingSphere = za.boundingSphere.clone(); else Aa.boundingSphere = new ya.Sphere(new ya.Vector3(), 1); return Aa; }
function O(ya, za, Aa) {
c.tom(ya, C.ganho, C.sat, C.calor);
za.userData.planta = Aa; za.userData.famPremium = true; za.userData.folhagem = true; za.castShadow = za.receiveShadow = true;
if (Aa.area) { var Ba = b.montar(Aa.especie, { nivel: 2, estacao: B(Aa), comprimento: e, largura: e }).pecas[0]; za.material = za.userData.plantaMat = G(ya, "base|" + Aa.especie + "|" + B(Aa), Ba.mat); za.castShadow = false; Q(ya, za, Aa.especie, Aa); return za; }
if (a.PlantaFoto3d && a.PlantaFoto3d.tem(Aa.especie)) { var Ca = null; b.ESTACOES.some(function (Da) { Ca = b.montar(Aa.especie, { nivel: 2, altura: Aa.altura, estacao: Da, semente: Aa.semente }).pecas.filter(function (Ea) { return Ea.papel === Aa.parte; })[0]; return Ca; });
za.userData.plantaFoto = true; za.material = za.userData.plantaMat = c.material(ya, Ca.mat); za.material.userData.viva = true; }
J(ya, za, 2); k.push(za); return za;
}
function P(ya, za) {
var Aa = za.attributes.position, Ba = za.index, Ca = Ba ? Ba.count : Aa.count, Da, Ea, Fa = [], Ga = Infinity, Ha = -Infinity, Ia = Infinity, Ja = -Infinity, Ka = -Infinity;
function La(mb) { mb = Ba ? Ba.getX(mb) : mb; return [Aa.getX(mb), Aa.getY(mb), Aa.getZ(mb)]; }
for (Da = 0; Da + 2 < Ca; Da += 3) { var Ma = La(Da), Na = La(Da + 1), Oa = La(Da + 2), Pa = Na[0] - Ma[0], Qa = Na[1] - Ma[1], Ra = Na[2] - Ma[2], Sa = Oa[0] - Ma[0], Ta = Oa[1] - Ma[1], Ua = Oa[2] - Ma[2], Va = Qa * Ua - Ra * Ta, Wa = Ra * Sa - Pa * Ua, Xa = Pa * Ta - Qa * Sa, Ya = Math.sqrt(Va * Va + Wa * Wa + Xa * Xa);
if (!(Ya > 1e-9) || Math.abs(Wa) / Ya < 0.5) continue; Fa.push([Ma, Na, Oa, Wa / Ya]); }
var Za = Fa.filter(function (mb) { return mb[3] > 0; }); if (Za.length) Fa = Za; if (!Fa.length) return null;
Fa.forEach(function (mb) { for (Ea = 0; Ea < 3; Ea++) { Ga = Math.min(Ga, mb[Ea][0]); Ha = Math.max(Ha, mb[Ea][0]); Ia = Math.min(Ia, mb[Ea][2]); Ja = Math.max(Ja, mb[Ea][2]); Ka = Math.max(Ka, mb[Ea][1]); } });
var _a = Ha - Ga, $a = Ja - Ia; if (!(_a > 0.02) || !($a > 0.02)) return null; var ab = Math.max(0.03, Math.max(_a, $a) / 1022), bb = Math.ceil(_a / ab) + 2, cb = Math.ceil($a / ab) + 2, db = ya.DataUtils.toHalfFloat, eb = new Uint16Array(bb * cb * 4), fb = db(1), gb = new Float32Array(bb * cb), hb = Ga - ab, ib = Ia - ab;
for (Da = 0; Da < gb.length; Da++) gb[Da] = NaN;
Fa.forEach(function (mb) { var nb = mb[0], ob = mb[1], pb = mb[2], qb = (ob[2] - pb[2]) * (nb[0] - pb[0]) + (pb[0] - ob[0]) * (nb[2] - pb[2]); if (Math.abs(qb) < 1e-12) return;
var rb = Math.max(0, Math.floor((Math.min(nb[0], ob[0], pb[0]) - hb) / ab - 0.5)), sb = Math.min(bb - 1, Math.ceil((Math.max(nb[0], ob[0], pb[0]) - hb) / ab)), tb = Math.max(0, Math.floor((Math.min(nb[2], ob[2], pb[2]) - ib) / ab - 0.5)), ub = Math.min(cb - 1, Math.ceil((Math.max(nb[2], ob[2], pb[2]) - ib) / ab)), vb, wb;
for (wb = tb; wb <= ub; wb++) for (vb = rb; vb <= sb; vb++) { var xb = hb + (vb + 0.5) * ab, yb = ib + (wb + 0.5) * ab, zb = ((ob[2] - pb[2]) * (xb - pb[0]) + (pb[0] - ob[0]) * (yb - pb[2])) / qb, Ab = ((pb[2] - nb[2]) * (xb - pb[0]) + (nb[0] - pb[0]) * (yb - pb[2])) / qb, Bb = 1 - zb - Ab; if (zb < -1e-6 || Ab < -1e-6 || Bb < -1e-6) continue; var Cb = zb * nb[1] + Ab * ob[1] + Bb * pb[1], Db = wb * bb + vb; if (!(gb[Db] >= Cb)) gb[Db] = Cb; } });
for (Da = 0; Da < gb.length; Da++) { eb[Da * 4] = gb[Da] === gb[Da] ? fb : 0; eb[Da * 4 + 3] = fb; }
for (Da = 0; Da < gb.length; Da++) { var jb = gb[Da]; if (jb !== jb) { var kb = [Da - 1, Da + 1, Da - bb, Da + bb]; for (Ea = 0; Ea < 4 && jb !== jb; Ea++) if (gb[kb[Ea]] === gb[kb[Ea]]) jb = gb[kb[Ea]]; if (jb !== jb) jb = Ka; } eb[Da * 4 + 1] = db(jb); }
var lb = new ya.DataTexture(eb, bb, cb, ya.RGBAFormat, ya.HalfFloatType); lb.magFilter = lb.minFilter = ya.LinearFilter; lb.needsUpdate = true;
return { tex: lb, caixa: [hb, ib, bb * ab, cb * ab], cot: gb, nx: bb, nz: cb, px: ab };
}
function Q(ya, za, Aa, Ba) {
R(za); var Ca = new ya.Group(), Da = P(ya, za.geometry); if (!Da) return null;
var Ea = [], Fa, Ga, Ha, Ia, Ja = Math.max(1, Math.round(e / Da.px)); for (Ga = 0; Ga * e < Da.caixa[3]; Ga++) for (Fa = 0; Fa * e < Da.caixa[2]; Fa++) { var Ka = NaN; for (Ia = 0; Ia <= Ja && Ka !== Ka; Ia += 2) for (Ha = 0; Ha <= Ja && Ka !== Ka; Ha += 2) { var La = Math.min(Da.nx - 1, Math.round(Fa * e / Da.px) + Ha), Ma = Math.min(Da.nz - 1, Math.round(Ga * e / Da.px) + Ia); Ka = Da.cot[Ma * Da.nx + La]; } if (Ka === Ka) Ea.push([Da.caixa[0] + (Fa + 0.5) * e, Ka, Da.caixa[1] + (Ga + 0.5) * e, ((Fa * 7 + Ga * 13) % 4) * Math.PI / 2]); }
delete Da.cot; Ca.name = "gramado"; Ca.userData.sem2d = Ca.userData.semIfc = true; za.add(Ca); var Na = { malha: za, grupo: Ca, especie: Aa, planta: Ba || {}, masc: Da, tiles: Ea, niveis: [], cam: null, chave: "" }; za.userData.gramado = Na; l.push(Na); return Na;
}
function R(ya) { var za = ya.userData.gramado; if (!za) return; S(za); if (za.masc) za.masc.tex.dispose(); if (za.grupo.parent) za.grupo.parent.remove(za.grupo); l = l.filter(function (Aa) { return Aa !== za; }); delete ya.userData.gramado; }
function S(ya) { ya.niveis.forEach(function (za) { if (za) za.forEach(function (Aa) { Aa.geometry.dispose(); Aa.material.dispose(); Aa.dispose && Aa.dispose(); ya.grupo.remove(Aa); }); }); ya.niveis = []; }
function T(ya, za, Aa) {
var Ba = a.PlantaFoto3d; if (Ba && Ba.temGrama && Ba.temGrama(za.especie)) {
if (!Ba.prontaGrama(ya, za.especie, function () { za.cam = null; if (q && q.sujar) q.sujar(); })) { za.cam = null; return null; }
var Ca = b.GRAMAS[za.especie], Da = B(za.planta), Ea = Ca.estacoes[Da] || {}, Fa = za.planta.altura || y.corte, Ga = (Fa || Ca.altura) * (Fa && !za.planta.altura ? 1 : Ea.cresce || 1), Ha = Math.ceil(Math.pow(2 * (Aa ? i : h) / e + 2, 2) * 0.8);
return Ba.grama(ya, za.especie, { lado: e, altura: Ga, base: Ca.altura, nivel: Aa, palha: Ea.palha || 0, flor: Ea.flor || 0, tinta: E(ya, Ca, Da), mascara: { tex: za.masc.tex, caixa: za.masc.caixa, raio: i } }).map(function (La) { return U(ya, za, new ya.InstancedMesh(La.geo, La.mat, Math.min(Ha, Math.max(1, za.tiles.length)))); });
}
var Ia = B(za.planta), Ja = b.montar(za.especie, { nivel: Aa, estacao: Ia, altura: za.planta.altura || y.corte || undefined, corte: !!(y.corte && !za.planta.altura), comprimento: e, largura: e }), Ka = Math.ceil(Math.pow(2 * (Aa ? i : h) / e + 2, 2) * 0.8);
return Ja.pecas.filter(function (La) { return La.papel !== "base"; }).map(function (La) { var Ma = {}, Na; for (Na in La.mat) Ma[Na] = La.mat[Na]; Ma.mascara = { tex: za.masc.tex, caixa: za.masc.caixa, raio: i }; var Oa = new ya.InstancedMesh(c.geometria(ya, La.malha), c.material(ya, Ma), Math.min(Ka, Math.max(1, za.tiles.length))); return U(ya, za, Oa); });
}
function U(ya, za, Aa) { Aa.frustumCulled = false; Aa.castShadow = false; Aa.receiveShadow = true; Aa.raycast = function () {}; Aa.userData.sem2d = Aa.userData.semIfc = true; Aa.userData.famPremium = true; Aa.count = 0; _(Aa); za.grupo.add(Aa); return Aa; }
var V = 1, W = 16, X = 0;
function Y(ya, za) { if (!(za > 0) || za > 1) return; W += (za * 1000 - W) * 0.08; if (y.cheio) { if (V !== 1) { V = 1; Z(); } return; } if (ya - X < 900) return; var Aa = W > 45 ? Math.max(0.34, V - 0.22) : W < 22 ? Math.min(1, V + 0.1) : V; if (Aa !== V) { X = ya; V = Aa; Z(); } }
function Z() { k.forEach(function (ya) { if (ya.userData.plantaGrupo) a.PlantaFoto3d.rala(ya.userData.plantaGrupo, V); }); l.forEach(function (ya) { ya.niveis.forEach(function (za) { if (za) za.forEach(_); }); }); }
function _(ya) { var za = ya.geometry.index.count; ya.geometry.setDrawRange(0, V >= 1 ? Infinity : Math.floor(za * V / 24) * 24); }
var $ = null, aa = null, ba = null, ca = null, da = null;
function ea(ya, za, Aa, Ba) {
za.grupo.visible = !Ba && y.folhas; if (!za.grupo.visible) return; var Ca = B(za.planta) + "|" + y.corte; if (za.chave !== Ca) { S(za); za.chave = Ca; za.cam = null; }
if (!$) { $ = new ya.Vector3(); aa = new ya.Matrix4(); ba = new ya.Vector3(); da = new ya.Vector3(); }
$.copy(Aa.position); za.malha.worldToLocal($); Aa.getWorldDirection(da); ba.copy(Aa.position).add(da); za.malha.worldToLocal(ba).sub($);
if (za.cam && za.cam.p.distanceToSquared($) < 0.02 && za.cam.d.dot(ba) > 0.985) return; za.cam = { p: $.clone(), d: ba.clone() };
var Da = [[], []]; za.tiles.forEach(function (Ea) { var Fa = Ea[0] - $.x, Ga = Ea[1] - $.y, Ha = Ea[2] - $.z, Ia = Math.sqrt(Fa * Fa + Ga * Ga + Ha * Ha); if (Ia > i + 0.4) return; if (Ia > 1.2 && Fa * ba.x + Ga * ba.y + Ha * ba.z < -0.5) return; Da[Ia < h ? 0 : 1].push(Ea); });
[0, 1].forEach(function (Ea) { if (!Da[Ea].length) { (za.niveis[Ea] || []).forEach(function (Fa) { Fa.count = 0; }); return; } if (!za.niveis[Ea]) za.niveis[Ea] = T(ya, za, Ea); if (!za.niveis[Ea]) return;
za.niveis[Ea].forEach(function (Fa) { var Ga = Math.min(Da[Ea].length, Fa.instanceMatrix.count), Ha; for (Ha = 0; Ha < Ga; Ha++) { var Ia = Da[Ea][Ha]; aa.makeRotationY(Ia[3]).setPosition(Ia[0], 0, Ia[2]); Fa.setMatrixAt(Ha, aa); } Fa.count = Ga; Fa.instanceMatrix.needsUpdate = true; }); });
}
function fa(ya, za) {
za.scene.traverse(function (Aa) { if (!Aa.isMesh || Aa.userData.planta) return; var Ba = Aa.material && Aa.material.userData && Aa.material.userData.acabEnt;
if (Ba && Ba.gramado) { if (!Aa.userData.gramado || Aa.userData.gramado.especie !== Ba.gramado || Aa.userData.gramado.fonte !== Aa.geometry) { var Ca = Q(ya, Aa, Ba.gramado, {}); if (Ca) Ca.fonte = Aa.geometry; if (za.sujar) za.sujar(); } }
else if (Aa.userData.gramado && Ba) R(Aa); });
}
var ga = null;
function ha(ya, za) { if (!ga) ga = setTimeout(function () { ga = null; if (ya.sujar) ya.sujar(); }, za); }
function ia(ya, za) { for (var Aa = ya; Aa; Aa = Aa.parent) if (Aa === za) return true; return false; }
var ja = null;
function ka(ya, za, Aa) {
q = za; ja = ya; r++; var Ba = za.camera, Ca = !Ba.isPerspectiveCamera || (za.planta && za.planta.on) || (za.corteL && za.corteL.on), Da = a.performance ? performance.now() : Date.now();
var Ea = za._cenaMudouEm || 0, Fa = Math.max(Ea, za._camMexeuEm || 0);
if (v && Ea >= t) { if (Da - t > 500) { t = Da; fa(ya, za); } else ha(za, 520); }
if (!k.length && !l.length) return;
if (l.length || k.length) Y(Da, Aa);
if (l.length && r % 4 === 0) { l = l.filter(function (Ha) { if (ia(Ha.malha, za.scene)) { Ha.fora = 0; return true; } if (!Ha.fora) Ha.fora = Da; if (Da - Ha.fora < 15000) return true; S(Ha); Ha.masc.tex.dispose(); delete Ha.malha.userData.gramado; return false; }); l.forEach(function (Ha) { ea(ya, Ha, Ba, Ca); }); }
if (k.length && (w || Fa >= s)) { if (Da - s > 180) { s = Da; pa(ya, za, Ca, Da); } else ha(za, 200); }
na(ya, za, Da);
var Ga = Da - Math.max(za._atividadeEm || 0, za._camMexeuEm || 0) < j;
if (y.vento > 0 && !Ca && Ga) { u += Math.min(0.1, Aa > 0 ? Aa : 0.016); c.sopra(ya, y.vento, u); if (za.sujar) za.sujar(); } else if (Ca) c.sopra(ya, 0, u);
}
var la = null, ma = 0;
function na(ya, za, Aa) {
var Ba = a.PlantaFoto3d, Ca = []; if (!Ba || !Ba.sol || !za.renderer) return; k.forEach(function (Da) { var Ea = Da.userData.plantaGrupo; if (Ea && Ea.visible && ia(Ea, za.scene)) Ca.push(Ea); }); if (!Ca.length) return;
if (!la || Aa - ma > 1000) { ma = Aa; la = null; za.scene.traverse(function (Da) { if (Da.isDirectionalLight && Da.visible && (!la || Da.intensity > la.intensity)) la = Da; }); }
if (!la) return; la.updateMatrixWorld(); la.target.updateMatrixWorld(); Ca.forEach(function (Da) { Da.updateWorldMatrix(true, false); });
if (Ba.sol(ya, za.renderer, la, Ca) && za.sujar) za.sujar();
}
var oa = null;
function pa(ya, za, Aa, Ba) {
if (!oa) oa = new ya.Vector3(); var Ca = null, Da = Infinity, Ea = [];
var Fa = [], Ga = f; k.forEach(function (Ia) { if (!Ia.userData.plantaFoto) return; Ia.getWorldPosition(oa); oa.y += (Ia.userData.planta.altura || 1) * 0.5; var Ja = Math.round(Math.max(0, oa.distanceTo(za.camera.position) - (Ia.userData.planta.altura || 1) * 0.35) * 1000) / 1000; if (Ja < f && Fa.indexOf(Ja) < 0) Fa.push(Ja); }); if (Fa.length > 2) { Fa.sort(function (Ia, Ja) { return Ia - Ja; }); Ga = Fa[2]; }
k.forEach(function (Ia) {
if (!ia(Ia, za.scene)) { if (!Ia.userData.plantaSaiu) Ia.userData.plantaSaiu = Ba; if (Ba - Ia.userData.plantaSaiu < 15000) Ea.push(Ia); return; } Ia.userData.plantaSaiu = 0; Ea.push(Ia); var Ja = Ia.userData.planta, Ka = B(Ja), La = 2, Ma = 0;
Ia.getWorldPosition(oa); oa.y += (Ja.altura || 1) * 0.5; Ma = Math.max(0, oa.distanceTo(za.camera.position) - (Ja.altura || 1) * 0.35); if (!Aa) La = Ia.userData.plantaFixo != null ? Ia.userData.plantaFixo : Ma < (Ia.userData.plantaFoto ? Ga - 0.0006 : f) ? 0 : Ma < g ? 1 : 2;
if (Ia.userData.plantaGrupo) Ia.userData.plantaGrupo.visible = Ia.material.visible === false || Ia === za.selected;
if (Ia.userData.plantaFoto && Ia.userData.plantaNivel === -1 && !a.PlantaFoto3d.pronta(ya, Ja.especie)) return;
if (Ia.userData.plantaNivel === La && Ia.userData.plantaK.indexOf("|" + Ka + "|") > 0) return;
if (!J(ya, Ia, La, true) && Ma < Da) { Da = Ma; Ca = [Ia, La]; } });
k = Ea; if (a.PlantaFoto3d && Fa.length + k.length) { var Ha = {}; k.forEach(function (Ia) { if (Ia.userData.plantaGrupo) Ha[Ia.userData.plantaGrupo.userData.pacote] = 1; }); a.PlantaFoto3d.soltar(Ha); }
if (!Ca) { w = 0; return; } if (!w) w = Ba; if (Ba - (za._camMexeuEm || 0) > 220 || Ba - w > 1500) { J(ya, Ca[0], Ca[1]); w = Ba; s = Ba - 150; if (za.sujar) za.sujar(); } else ha(za, 240);
}
function qa(ya) { if (ya) { A(ya); try { a.localStorage.setItem(d, JSON.stringify(y)); } catch (za) { } F(); s = 0; w = 1; l.forEach(function (za) { za.cam = null; }); if (q && q.sujar) { q._atividadeEm = a.performance ? performance.now() : Date.now(); q.sujar(); } } return { estacao: y.estacao, vento: y.vento, folhas: y.folhas, corte: y.corte, cheio: !!y.cheio }; }
function ra(ya, za) {
var Aa = a.PlantaRender, Ba = ja, Ca = ya.userData, Da = Ca.gramado, Ea; if (!Aa || !Ba || !(Ca.planta || Da)) return null;
if (Ca.plantaFoto && a.PlantaFoto3d.pronta(Ba, Ca.planta.especie)) { var Fa = b.ESPECIES[Ca.planta.especie].estacoes[B(Ca.planta)] || {}, Ga = Fa.tom || 1, Ha = a.PlantaFoto3d.paraRender(Ca.planta, Ca.planta.parte, { folha: Fa.folha, flor: Fa.flor, fruto: Fa.fruto, tom: Fa.tinta || [Ga, Ga, Ga] }, Aa); if (Ha) return Ha; }
if (Ca.planta && !Ca.planta.area) { if (Ca.plantaFora) return []; var Ia = null, Ja = ya.geometry.index; if (Ja && Ja.count / 3 > Aa.TETO_PLANTA) { var Ka = H(Ba, Ca.planta, 1); Ia = Ka && Ka.geo; } Ea = Aa.planta(ya, a.document, Ia); return Ea ? [Ea] : null; }
if (!Da) return null;
var La = b.GRAMAS[Da.especie], Ma = B(Da.planta), Na = La.estacoes[Ma] || {}, Oa = new Ba.Color(Na.cor || La.corLonge || La.cor), Pa = ya.matrixWorld.elements, Qa = za.camera, Ra = Qa ? [Qa.position.x, Qa.position.y, Qa.position.z] : [0, 1e9, 0], Sa = Qa ? Qa.getWorldDirection(new Ba.Vector3()) : null;
var Ta = ya.geometry.attributes.position, Ua, Va = new Float32Array(Ta.count * 3); for (Ua = 0; Ua < Ta.count; Ua++) Va[Ua * 3] = Va[Ua * 3 + 1] = Va[Ua * 3 + 2] = 1;
Ea = [{ chave: "gramado|" + Da.especie + "|" + Ma, params: Aa.parametros("Gramado: " + La.nome + " (chão)", Aa.folhaNoRender([Oa.r * 0.9, Oa.g * 0.8, Oa.b * 0.8]), 1), geo: { attributes: { position: Ta, normal: ya.geometry.attributes.normal, color: { count: Ta.count, getX: function () { return 1; }, getY: function () { return 1; }, getZ: function () { return 1; } } }, index: ya.geometry.index } }];
if (!y.folhas || Ra[1] > 1e8) return Ea;
var Wa = new Ba.Vector3(), Xa = [[], []], Ya = Aa.TETO_GRAMA; Da.tiles.forEach(function (Za) { Wa.set(Za[0], Za[1], Za[2]).applyMatrix4(ya.matrixWorld); var _a = Wa.x - Ra[0], $a = Wa.y - Ra[1], ab = Wa.z - Ra[2], bb = Math.sqrt(_a * _a + $a * $a + ab * ab); if (bb > 14 || (bb > 1.2 && _a * Sa.x + $a * Sa.y + ab * Sa.z < -0.3)) return; Xa[bb < 1.6 ? 0 : 1].push(Za); });
[0, 1].forEach(function (Za) { if (!Xa[Za].length || Ya < 2000) return; var _a = b.montar(Da.especie, { nivel: Za, estacao: Ma, altura: Da.planta.altura || y.corte || undefined, corte: !!(y.corte && !Da.planta.altura), comprimento: e, largura: e }).pecas.filter(function (cb) { return cb.papel !== "base"; }), $a = a.GramaFoto;
if ($a && $a.tem(Da.especie)) { var ab = Da.planta.altura || y.corte, bb = $a.ladrilho(Da.especie, { lado: e, altura: (ab || La.altura) * (ab && !Da.planta.altura ? 1 : Na.cresce || 1), base: La.altura, nivel: Za, palha: Na.palha || 0, flor: Na.flor || 0 }); _a = [{ papel: "folha", malha: bb.folha, tons: $a.GRAMAS[Da.especie].tipo ? null : $a.tons(bb.folha), mat: { cor: Na.cor || La.corLonge || La.cor } }]; if (bb.flor) _a.push({ papel: "flor", malha: bb.flor, mat: { cor: La.corFlor } }); }
Aa.gramado(Da, Xa[Za], _a, Ra, Pa, Ba.DataUtils.fromHalfFloat, Za ? Ya : Ya * 0.5).forEach(function (cb) { var db = new Ba.Color(cb.mat.cor); Ya -= cb.tri; Ea.push({ chave: "gramado|" + Da.especie + "|" + Ma + "|" + cb.papel, params: Aa.parametros("Gramado: " + La.nome + " (" + cb.papel + ")", cb.papel === "flor" ? [db.r, db.g, db.b] : Aa.folhaNoRender([db.r, db.g, db.b]), 0.75), geo: cb.geo }); }); });
return Ea;
}
var sa = { primavera: "Primavera", verao: "Verão", outono: "Outono", inverno: "Inverno" };
function ta() {
var ya = ua(), za = ya.length ? [{ id: "pl:troca", rotulo: ya.length === 1 ? "1 planta antiga" : ya.length + " plantas antigas", tipo: "botao", rotuloBotao: "Trocar pelas realistas", fn: va }] : [];
if (!k.length && !l.length) return za.length ? { nome: "Plantas e gramados", params: za } : null;
return { nome: "Plantas e gramados", params: za.concat([
{ id: "pl:estacao", rotulo: "Estação do ano", tipo: "lista", valor: y.estacao, opcoes: b.ESTACOES.map(function (Aa) { return { id: Aa, rotulo: sa[Aa] || Aa }; }) },
{ id: "pl:vento", rotulo: "Vento", tipo: "lista", valor: y.vento < 0.05 ? "0" : y.vento < 0.35 ? "0.2" : y.vento < 0.7 ? "0.45" : "0.9", opcoes: [{ id: "0", rotulo: "Parado" }, { id: "0.2", rotulo: "Brisa" }, { id: "0.45", rotulo: "Moderado" }, { id: "0.9", rotulo: "Forte" }] },
{ id: "pl:corte", rotulo: "Altura da grama", tipo: "lista", valor: String(y.corte), opcoes: [{ id: "0", rotulo: "A da espécie" }, { id: "0.02", rotulo: "2 cm (aparada)" }, { id: "0.04", rotulo: "4 cm" }, { id: "0.08", rotulo: "8 cm" }, { id: "0.15", rotulo: "15 cm (sem corte)" }] },
{ id: "pl:folhas", rotulo: "Folhas do gramado", tipo: "sim-nao", valor: y.folhas }]) };
}
function ua() { var ya = a.BIM, za = null; if (!a.PlantaTroca || !ya || !ya.editarEstado) return []; try { za = ya.editarEstado(); } catch (Aa) { return []; } return a.PlantaTroca.antigas(za && za.estado && za.estado.familias); }
function va() {
var ya = a.BIM, za = a.UI, Aa = ya.editarEstado(), Ba = a.PlantaTroca.plano(Aa.estado.familias, function (Da) { var Ea = ya.instanciaInfo(Da.id); return Ea && Ea.avaliado && Ea.avaliado.valores; }), Ca = false;
if (Ba.ops.length) { try { Ca = ya.editarLote({ op: "lote", id: "plantas-" + new Date().getTime(), ops: Ba.ops }) !== false; } catch (Da) { Ca = false; } }
if (za && za.toast) za.toast(Ca ? Ba.trocadas + (Ba.trocadas === 1 ? " planta trocada." : " plantas trocadas.") + " Ctrl+Z devolve as antigas." + (Ba.ficam.length ? " " + Ba.ficam.length + " ficaram como estavam: " + Ba.ficam[0].motivo + "." : "") : "Nenhuma planta foi trocada: não consegui ler as medidas delas.", Ca ? "ok" : "erro");
return Ca ? Ba : null;
}
function wa(ya, za) { var Aa = String(ya).slice(3), Ba = {}; if (["estacao", "vento", "corte", "folhas"].indexOf(Aa) < 0) return false; Ba[Aa] = Aa === "estacao" ? String(za) : Aa === "folhas" ? (za === true || za === "true") : +za; qa(Ba); return true; }
var xa = { VERSAO: 1, secaoVista: ta, mudarVista: wa, trocarAntigas: va, paraRender: ra, vestir: O, cobrir: Q, tick: ka, config: qa, chao: D, TOM: C, _mascara: P, _estado: function () { return { plantas: k.length, folga: V, media: W, gramados: l.length, feitas: x.feitas, ms: x.ms, niveis: k.map(function (ya) { return ya.userData.plantaNivel; }), ladrilhos: l.map(function (ya) { return ya.niveis.map(function (za) { return za ? za[0].count : 0; }); }) }; } };
a.BimPlantas = xa;
if (typeof module !== "undefined" && module.exports) module.exports = xa;
})(typeof window !== "undefined" ? window : this);
