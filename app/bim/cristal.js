/*RA:2411994810a201d9bf595ebcd822c53d:54cc45b38d2cc0d0046d9861de3c015d*/
import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';
var a = {
barras: [
'M120 306 L120 372 Q120 380 128 380 L180 380 Q188 380 188 372 L188 306 Q188 288 170 288 L138 288 Q120 288 120 306 Z',
'M222 238 L222 372 Q222 380 230 380 L282 380 Q290 380 290 372 L290 238 Q290 220 272 220 L240 220 Q222 220 222 238 Z',
'M324 170 L324 372 Q324 380 332 380 L384 380 Q392 380 392 372 L392 170 Q392 152 374 152 L342 152 Q324 152 324 170 Z'],
estrela: 'M402 72 C408 100 408 100 436 106 C408 112 408 112 402 140 C396 112 396 112 368 106 C396 100 396 100 402 72 Z'
};
var b = 0x3ccf73, c = 0x9be7af;
function caminho(f, g) {
var h = new THREE.ShapePath(), i = /([MLHVQCZ])([^MLHVQCZ]*)/g, j, k = 0, l = 0;
while ((j = i.exec(f))) {
var m = j[2].trim() ? j[2].trim().split(/[\s,]+/).map(Number) : [], n = [], o = j[1];
if (o === 'H') { m = [m[0], l]; o = 'L'; } else if (o === 'V') { m = [k, m[0]]; o = 'L'; }
for (var p = 0; p + 1 < m.length; p += 2) n.push(g(m[p], m[p + 1]));
if (m.length >= 2) { k = m[m.length - 2]; l = m[m.length - 1]; }
if (o === 'M') h.moveTo(n[0][0], n[0][1]);
else if (o === 'L') h.lineTo(n[0][0], n[0][1]);
else if (o === 'Q') h.quadraticCurveTo(n[0][0], n[0][1], n[1][0], n[1][1]);
else if (o === 'C') h.bezierCurveTo(n[0][0], n[0][1], n[1][0], n[1][1], n[2][0], n[2][1]);
}
return h;
}
export { caminho };
function d() {
var f = document.createElement('canvas'); f.width = f.height = 128;
var g = f.getContext('2d'), h = g.createImageData(128, 128);
for (var i = 0; i < h.data.length; i += 4) { var j = 150 + Math.random() * 50; h.data[i] = j; h.data[i + 1] = j; h.data[i + 2] = j - 6; h.data[i + 3] = 255; }
g.putImageData(h, 0, 0);
for (var k = 0; k < 90; k++) { g.fillStyle = 'rgba(70,70,66,' + (0.25 + Math.random() * 0.35) + ')'; g.beginPath(); g.arc(Math.random() * 128, Math.random() * 128, 0.6 + Math.random() * 1.6, 0, Math.PI * 2); g.fill(); }
var l = new THREE.CanvasTexture(f); l.wrapS = l.wrapT = THREE.RepeatWrapping; l.repeat.set(1.5, 3);
l.encoding = THREE.sRGBEncoding;
try { l.colorSpace = THREE.SRGBColorSpace; } catch (m) {}
return l;
}
function e(f, g) {
var h = document.createElement('canvas'); h.width = h.height = 128;
var i = h.getContext('2d'), j = i.createRadialGradient(64, 64, 0, 64, 64, 64);
j.addColorStop(0, 'rgba(255,255,255,1)'); j.addColorStop(0.18, f); j.addColorStop(0.55, 'rgba(60,207,115,0.18)'); j.addColorStop(1, 'rgba(60,207,115,0)');
i.fillStyle = j; i.fillRect(0, 0, 128, 128);
if (g) { var k = new THREE.CanvasTexture(h); k.encoding = THREE.sRGBEncoding; return k; }
i.globalCompositeOperation = 'lighter'; i.strokeStyle = 'rgba(220,255,230,0.55)'; i.lineWidth = 2;
i.beginPath(); i.moveTo(64, 4); i.lineTo(64, 124); i.moveTo(4, 64); i.lineTo(124, 64); i.stroke();
var l = new THREE.CanvasTexture(h); l.encoding = THREE.sRGBEncoding; return l;
}
export function criarCristal(f) {
f = f || {};
var g = f.renderer;
var h = new THREE.Scene();
var i = new THREE.PMREMGenerator(g);
var j = i.fromScene(new RoomEnvironment(), 0.04).texture;
h.environment = j;
h.add(new THREE.AmbientLight(0xffffff, 0.35));
var k = new THREE.DirectionalLight(0xffffff, 1.1); k.position.set(2.5, 3.5, 4); h.add(k);
var l = new THREE.PointLight(b, 2.2, 3.2); h.add(l);
var m = new THREE.Group(); h.add(m);
var n = new THREE.Group(); m.add(n);
var o = new THREE.Group(); m.add(o);
var p = 0.42, q = 0.4, r = 0x8eecb8, s = 0x2fbf6f;
var t = new THREE.MeshPhysicalMaterial({
color: r, metalness: 0, roughness: 0.03, ior: 1.77, transmission: f.transmissao ? 1 : 0, thickness: 0.1,
attenuationColor: new THREE.Color(0x0f8f48), attenuationDistance: 0.35, clearcoat: 1, clearcoatRoughness: 0.02,
emissive: new THREE.Color(0x0c5a30), emissiveIntensity: 0.3,
specularIntensity: 1, envMapIntensity: 1.9, transparent: true, opacity: f.transmissao ? 1 : p, side: THREE.DoubleSide, depthWrite: false
});
var u = new THREE.LineBasicMaterial({ color: 0x1fae5c, transparent: true, opacity: 0.95, depthWrite: false });
var v = new THREE.MeshBasicMaterial({ color: 0x3ccf73, transparent: true, opacity: 0.85, depthWrite: false });
var w = 0.5, x = 0.035, y = new RoundedBoxGeometry(1, 1, x, 2, 0.012);
var z = { frente: [0, 1, 2, 3], tras: [0, 1, 2, 3], direita: [0, 1], esquerda: [0, 1], tampa: [], fundo: [] };
var A = [[0, 0.5, 0, 0], [0, -0.5, 0, 0], [0.5, 0, 1, 0], [-0.5, 0, 1, 0]];
var B = new THREE.CylinderGeometry(0.0065, 0.0065, 1, 6, 1, true), C = [];
var D = [
['frente', [0, -w, w], [0, 0, 0], [0, w, 0], ['x', 1]],
['tras', [0, -w, -w], [0, Math.PI, 0], [0, w, 0], ['x', -1]],
['direita', [w, -w, 0], [0, Math.PI / 2, 0], [0, w, 0], ['z', -1]],
['esquerda', [-w, -w, 0], [0, -Math.PI / 2, 0], [0, w, 0], ['z', 1]],
['fundo', [0, -w, 0], [-Math.PI / 2, 0, 0], [0, 0, 0], null],
['tampa', [0, w, -w], [-Math.PI / 2, 0, 0], [0, -w, 0], ['x', -1]]
];
var E = {};
D.forEach(function (pa) {
var qa = new THREE.Group(); qa.position.set(pa[1][0], pa[1][1], pa[1][2]);
var ra = new THREE.Group(); ra.rotation.set(pa[2][0], pa[2][1], pa[2][2]); qa.add(ra);
var sa = new THREE.Mesh(y, t); sa.position.set(pa[3][0], pa[3][1], pa[3][2]); sa.renderOrder = 2;
var ta = [];
z[pa[0]].forEach(function (wa) { var xa = A[wa]; if (xa[2]) ta.push(xa[0], -0.5, 0, xa[0], 0.5, 0); else ta.push(-0.5, xa[1], 0, 0.5, xa[1], 0); });
var ua = new THREE.BufferGeometry(); ua.setAttribute('position', new THREE.Float32BufferAttribute(ta, 3));
var va = new THREE.LineSegments(ua, u); va.position.set(sa.position.x, sa.position.y, sa.position.z + x / 2); va.renderOrder = 3;
ra.add(sa); ra.add(va); n.add(qa);
z[pa[0]].map(function (wa) { return A[wa]; }).forEach(function (wa) {
var xa = new THREE.Mesh(B, v); xa.position.set(sa.position.x + wa[0], sa.position.y + wa[1], sa.position.z + x / 2);
if (!wa[2]) xa.rotation.z = Math.PI / 2; xa.renderOrder = 4; ra.add(xa); C.push(xa);
});
E[pa[0]] = { piv: qa, mont: ra, abre: pa[4] };
});
var F = 0.8 / 512;
function G(pa, qa) { return [(pa - 278) * F, (226 - qa) * F + 0.06]; }
var H = new THREE.MeshStandardMaterial({ color: 0xc9c9c0, roughness: 0.92, metalness: 0, map: d() });
var I = new THREE.MeshStandardMaterial({ color: 0xe9eef3, roughness: 0.18, metalness: 1, envMapIntensity: 1.8 });
var J = new THREE.MeshPhysicalMaterial({ color: 0x5dffa0, roughness: 0.02, metalness: 0.1, transmission: 0, ior: 2.42, clearcoat: 1, clearcoatRoughness: 0,
iridescence: 1, iridescenceIOR: 1.35, emissive: new THREE.Color(b), emissiveIntensity: 1.1, envMapIntensity: 2.4, flatShading: true });
var K = [];
[H, I, J].forEach(function (pa, qa) {
var ra = caminho(a.barras[qa], G).toShapes(true);
var sa = new THREE.ExtrudeGeometry(ra, { depth: 0.09, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.008, bevelSegments: qa === 2 ? 1 : 2, curveSegments: 6 });
sa.computeBoundingBox(); var ta = sa.boundingBox.min.y;
sa.translate(0, -ta, -0.045);
var ua = new THREE.Mesh(sa, pa); ua.position.y = ta; o.add(ua);
K.push(ua);
});
var L = new THREE.ExtrudeGeometry(caminho(a.estrela, G).toShapes(true), { depth: 0.05, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.01, bevelSegments: 3, curveSegments: 10 });
L.computeBoundingBox(); var M = L.boundingBox.getCenter(new THREE.Vector3()); L.translate(-M.x, -M.y, -0.025);
var N = new THREE.MeshStandardMaterial({ color: 0xe6fff0, emissive: new THREE.Color(c), emissiveIntensity: 1.4, roughness: 0.25, metalness: 0.1 });
var O = new THREE.Mesh(L, N); O.position.set(M.x, M.y, 0.02); o.add(O);
var P = e('rgba(155,231,175,0.9)');
function Q(pa, qa) { var ra = new THREE.Sprite(new THREE.SpriteMaterial({ map: P, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: qa })); ra.scale.set(pa, pa, 1); ra.renderOrder = 5; return ra; }
var R = Q(0.36, 0.9); R.position.copy(O.position); o.add(R);
var S = Q(0.42, 0.35); var T = new THREE.Box3().setFromObject(K[2]); S.position.copy(T.getCenter(new THREE.Vector3())); o.add(S);
var U = e('rgba(155,231,175,0.9)', true);
var V = new THREE.Sprite(new THREE.SpriteMaterial({ map: U, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 }));
V.scale.set(2.4, 2.4, 1); V.renderOrder = 6; m.add(V);
var W = new THREE.Sprite(new THREE.SpriteMaterial({ map: U, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.32 }));
W.scale.set(1.35, 1.35, 1); W.renderOrder = 1; o.add(W);
var X = new THREE.MeshStandardMaterial({ color: 0xf4fff8, emissive: new THREE.Color(0x3ccf73), emissiveIntensity: 0.6, roughness: 0.3, metalness: 0.05 });
function Y(pa, qa, ra, sa, ta) {
if (!pa) return null;
var ua = qa / pa.largura;
var va = new THREE.ExtrudeGeometry(caminho(pa.caminho, function (ya, za) { return [ya * ua, za * ua]; }).toShapes(false), { depth: 0.03, bevelEnabled: true, bevelThickness: 0.005, bevelSize: 0.003, bevelSegments: 1, curveSegments: 5 });
va.computeBoundingBox(); var wa = va.boundingBox.getCenter(new THREE.Vector3()); va.translate(-wa.x, -wa.y, -0.011);
var xa = new THREE.Mesh(va, X); xa.position.set(0, ra, sa); if (ta) xa.rotation.y = Math.PI; o.add(xa); return xa;
}
var Z = (f.textos && f.textos.textos) || {};
var _ = Y(Z.OrcaPRO, 0.82, -0.33, 0.38, false);
var $ = Y(Z.BIM, 0.42, -0.33, -0.38, true);
var aa = f.particulas == null ? 260 : f.particulas, ba = new Float32Array(aa * 3), ca = [];
for (var da = 0; da < aa; da++) { var ea = Math.random() * Math.PI * 2, fa = Math.acos(2 * Math.random() - 1), ga = 0.6 + Math.random() * 1.4; ca.push([Math.sin(fa) * Math.cos(ea) * ga, Math.abs(Math.cos(fa)) * ga * 1.2, Math.sin(fa) * Math.sin(ea) * ga]); }
var ha = new THREE.BufferGeometry(); ha.setAttribute('position', new THREE.BufferAttribute(ba, 3));
var ia = new THREE.Points(ha, new THREE.PointsMaterial({ color: 0x9dffc4, size: 0.035, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
ia.renderOrder = 7; m.add(ia);
var ja = new THREE.PerspectiveCamera(28, 1, 0.1, 50); ja.position.set(0, 0.12, 5.4); ja.lookAt(0, 0, 0);
var ka = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 20);
var la = { y: 0, x: 0, vy: 0, vx: 0, alvoIncX: 0, alvoIncY: 0, incX: 0, incY: 0, pulo: 0 };
function ma(pa, qa) {
var ra = pa ? (1 - (pa.paraOCanto || 0)) : 1;
var sa = pa ? pa.tampaGraus * ra : 0, ta = pa ? pa.ladosGraus * ra : 0;
Object.keys(E).forEach(function (Aa) {
var Ba = E[Aa]; if (!Ba.abre) return;
var Ca = (Aa === 'tampa' ? sa : ta) * Math.PI / 180 * Ba.abre[1];
Ba.piv.rotation.set(0, 0, 0); Ba.piv.rotation[Ba.abre[0]] = Ca;
});
var ua = pa ? pa.respira : 0; n.scale.setScalar(1 + ua); o.scale.setScalar((1 + ua * 0.5) * (qa ? 1.6 : 1));
t.color.setHex(qa ? s : r);
l.intensity = 2.2 * (1 + (pa ? pa.luz : 0));
var va = pa ? Math.max(0, Math.min(1, pa.cristalOpac)) : 1;
t.opacity = (f.transmissao && !qa ? 1 : (qa ? q : p)) * va; u.opacity = 0.9 * va;
t.transmission = (f.transmissao && !qa) ? 1 : 0;
v.opacity = qa ? 0 : 0.85 * va;
C.forEach(function (Aa) { Aa.visible = !qa; });
if (_) _.visible = !qa; if ($) $.visible = !qa;
W.material.opacity = qa ? 0.22 : 0.32;
J.emissiveIntensity = qa ? 1.6 : 1.1;
o.visible = va > 0.02;
var wa = pa ? pa.explosao : 0;
V.material.opacity = wa * 0.6; V.scale.setScalar(1.2 + wa * 2.2);
ia.material.opacity = wa;
var xa = ha.attributes.position.array, ya = (pa ? Math.max(0, (pa.t - 300) / 1000) : 0);
for (var za = 0; za < aa; za++) { xa[za * 3] = ca[za][0] * ya; xa[za * 3 + 1] = ca[za][1] * ya; xa[za * 3 + 2] = ca[za][2] * ya; }
ha.attributes.position.needsUpdate = true;
}
function na(pa) { K.forEach(function (qa, ra) { qa.scale.y = Math.max(0.04, pa ? pa[ra] : 1); }); }
function oa(pa) { O.scale.setScalar(pa.escala); N.emissiveIntensity = pa.brilho; R.material.opacity = Math.min(1, 0.35 + pa.brilho * 0.4); R.scale.setScalar(0.36 * pa.escala); }
return {
cena: h, raiz: m, camCentro: ja, camCanto: ka, placas: E, barras: K, estrela: O, nomeFrente: _, nomeTras: $,
animarCentro: function (pa, qa, ra) {
if (ra) { m.rotation.set(0.12, 0.35, 0); m.position.y = 0; return; }
la.vy *= Math.max(0, 1 - pa * 1.6); la.vx *= Math.max(0, 1 - pa * 3);
la.y += la.vy * pa; la.x += la.vx * pa; la.x *= Math.max(0, 1 - pa * 1.5);
if (Math.abs(la.vy) < 0.4) { var sa = Math.round(la.y / (Math.PI * 2)) * Math.PI * 2; la.y += (sa - la.y) * Math.min(1, pa * 0.9); }
la.incX += (la.alvoIncX - la.incX) * Math.min(1, pa * 5); la.incY += (la.alvoIncY - la.incY) * Math.min(1, pa * 5);
la.pulo = Math.max(0, la.pulo - pa * 2.5);
m.rotation.set(0.12 + la.x + la.incX, la.y + la.incY + Math.sin(qa * 0.45) * 0.4, 0);
m.position.y = Math.sin(qa * 1.3) * 0.04 + Math.sin(la.pulo * Math.PI) * 0.15;
},
arrastar: function (pa, qa) { la.vy = pa * 0.012 * 60; la.vx = qa * 0.008 * 60; },
inclinar: function (pa, qa) { la.alvoIncY = pa * 0.26; la.alvoIncX = qa * 0.2; },
pular: function () { la.pulo = 1; },
aplicarAbertura: ma, aplicarBarras: na, aplicarEstrela: oa,
desenhar: function (pa, qa) {
qa.updateMatrixWorld();
[_, $].forEach(function (ua) {
if (!ua || !ua.visible) return;
var va = new THREE.Vector3(), wa = new THREE.Quaternion(); ua.getWorldPosition(va); ua.getWorldQuaternion(wa);
var xa = new THREE.Vector3(0, 0, 1).applyQuaternion(wa), ya = qa.position.clone().sub(va);
if (qa.isOrthographicCamera) ya = new THREE.Vector3(0, 0, 1).applyQuaternion(qa.quaternion);
ua.visible = xa.dot(ya) > 0;
});
var ra = g, sa = ra.autoClear;
ra.autoClear = false; ra.clearDepth();
ra.setScissorTest(true); ra.setViewport(pa.x, pa.y, pa.w, pa.h); ra.setScissor(pa.x, pa.y, pa.w, pa.h);
ra.render(h, qa);
ra.setScissorTest(false);
var ta = ra.getSize(new THREE.Vector2()); ra.setViewport(0, 0, ta.x, ta.y);
ra.autoClear = sa;
if (_) _.visible = true; if ($) $.visible = true;
},
prepararCanto: function (pa, qa, ra) {
m.rotation.set(0, 0, 0); m.position.set(0, 0, 0);
var sa = qa.h / ra / 2, ta = qa.w / ra / 2;
ka.left = -ta; ka.right = ta; ka.top = sa; ka.bottom = -sa; ka.updateProjectionMatrix();
ka.quaternion.copy(pa); ka.position.set(0, 0, 6).applyQuaternion(pa); ka.updateMatrixWorld();
},
descartar: function () {
h.traverse(function (pa) { if (pa.geometry) pa.geometry.dispose(); if (pa.material) { if (pa.material.map) pa.material.map.dispose(); pa.material.dispose(); } });
try { j.dispose(); i.dispose(); } catch (pa) {}
}
};
}
