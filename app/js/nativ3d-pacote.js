/* OrcaPRO-pacote:nativ3d-pacote — gerado de js/nativ3d.js por tools/construir-pacotes-js.js. NÃO EDITE. */
import * as THREE from 'three';
import { OrbitControls } from '../bim/vendor/OrbitControls.js';
import { RoomEnvironment } from '../bim/vendor/RoomEnvironment.js';
const a = 0.01;
function b(l) {
const m = l.base, n = l.topo || l.base, o = [], p = [], q = m.length;
for (const s of m) o.push(s[0] * a, l.y0 * a, s[1] * a);
for (const s of n) o.push(s[0] * a, l.y1 * a, s[1] * a);
for (let s = 0; s < q; s++) { const t = (s + 1) % q; p.push(s, q + s, t, t, q + s, q + t); }
for (let s = 1; s < q - 1; s++) { p.push(0, s, s + 1); p.push(q, q + s + 1, q + s); }
let r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.Float32BufferAttribute(o, 3)); r.setIndex(p);
r = r.toNonIndexed(); r.computeVertexNormals();
return r;
}
function c(l) {
const m = new THREE.Shape(l.pontos.map(function (o) { return new THREE.Vector2(o[0] * a, o[1] * a); }));
const n = new THREE.ExtrudeGeometry(m, { depth: (l.z1 - l.z0) * a, bevelEnabled: false });
n.translate(0, 0, l.z0 * a);
return n;
}
function d(l) {
const m = l.poli.map(v => new THREE.Vector2(v[0], v[1])), n = (l.furos || []).map(v => v.map(w => new THREE.Vector2(w[0], w[1])));
const o = THREE.ShapeUtils.triangulateShape(m, n), p = [m].concat(n), q = [].concat(...p), r = l.off || [0, 0, 0], s = [];
const t = (v, w) => { const x = l.ponto(v.x, v.y, w); return [x[0] - r[0], x[1] - r[1], x[2] - r[2]]; };
for (const v of o) { s.push(...t(q[v[0]], l.z0), ...t(q[v[2]], l.z0), ...t(q[v[1]], l.z0)); s.push(...t(q[v[0]], l.z1), ...t(q[v[1]], l.z1), ...t(q[v[2]], l.z1)); }
for (const v of p) for (let w = 0; w < v.length; w++) { const x = v[w], y = v[(w + 1) % v.length]; s.push(...t(x, l.z0), ...t(y, l.z0), ...t(y, l.z1), ...t(x, l.z0), ...t(y, l.z1), ...t(x, l.z1)); }
const u = new THREE.BufferGeometry(); u.setAttribute('position', new THREE.Float32BufferAttribute(s, 3)); u.computeVertexNormals();
return u;
}
function e(l) {
if (l.tipo === 'malha3') return d(l);
if (l.tipo === 'perfil') return c(l);
if (l.tipo === 'cilindro') { const m = new THREE.CylinderGeometry(l.r * a, l.r * a, (l.y1 - l.y0) * a, 40); m.translate(l.cx * a, (l.y0 + l.y1) / 2 * a, l.cz * a); return m; }
return b(l);
}
function f(l, m) {
const n = [], o = [];
for (const v of l) {
const w = Math.max(v.phi / 2 / 1000, 0.004);
for (let x = 1; x < v.pontos.length; x++) n.push([v.pontos[x - 1], v.pontos[x], w]);
for (let x = 1; x < v.pontos.length - 1; x++) o.push([v.pontos[x], w]);
}
const p = new THREE.Group();
const q = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 10, 1), m, Math.max(1, n.length));
const r = new THREE.Vector3(0, 1, 0), s = new THREE.Quaternion(), t = new THREE.Matrix4();
n.forEach(([v, w, x], y) => {
const z = new THREE.Vector3(v[0] * a, v[1] * a, v[2] * a), A = new THREE.Vector3(w[0] * a, w[1] * a, w[2] * a), B = A.clone().sub(z), C = B.length();
s.setFromUnitVectors(r, C > 0 ? B.clone().divideScalar(C) : r);
t.compose(z.add(A).multiplyScalar(0.5), s, new THREE.Vector3(x, Math.max(C, 1e-4), x));
q.setMatrixAt(y, t);
});
q.count = n.length; q.castShadow = true; p.add(q);
const u = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), m, Math.max(1, o.length));
o.forEach(([v, w], x) => { t.compose(new THREE.Vector3(v[0] * a, v[1] * a, v[2] * a), new THREE.Quaternion(), new THREE.Vector3(w, w, w)); u.setMatrixAt(x, t); });
u.count = o.length; p.add(u);
return p;
}
function g(l) {
const m = new THREE.Color();
if (l <= 0) return m.setRGB(0.55, 0.58, 0.62);
return m.setHSL((1 - Math.min(1, l)) * 0.6, 0.85, 0.5);
}
function h(l, m, n) {
const o = l.vals ? l.nx : 40, p = l.vals ? l.nz : 40, q = [], r = [], s = [], t = (l.vals ? Math.max(0.35, Math.max(l.A, l.B) * 0.12) : 0.35) / Math.max(m, 1e-6);
const u = l.x0 || 0;
const v = (D, E, F, G) => { q.push(D + u, E, F); r.push(G.r, G.g, G.b); return q.length / 3 - 1; };
const w = (D, E) => l.vals[Math.round((E + l.B / 2) / l.B * p) * (o + 1) + Math.round((D + l.A / 2) / l.A * o)];
const x = (D, E) => Math.max(0, l.vals ? w(D, E) : l.a + l.b * D + l.c * E);
const y = D => l.B2 != null ? l.B1 + (l.B2 - l.B1) * (D + l.A / 2) / l.A : l.B;
const z = (D, E) => { const F = -l.A / 2 + l.A * D / o, G = y(F); return [F, -G / 2 + G * E / p]; };
for (let D = 0; D <= o; D++) for (let E = 0; E <= p; E++) { const [F, G] = z(D, E), H = x(F, G); v(F, n - H * t, G, g(H / m)); }
for (let D = 0; D < o; D++) for (let E = 0; E < p; E++) { const F = D * (p + 1) + E, G = F + p + 1; s.push(F, F + 1, G, G, F + 1, G + 1); }
const A = (D) => {
for (let E = 1; E < D.length; E++) {
const [F, G] = D[E - 1], [H, I] = D[E], J = x(F, G), K = x(H, I), L = g(J / m), M = g(K / m);
const N = v(F, n, G, L), O = v(F, n - J * t, G, L), P = v(H, n, I, M), Q = v(H, n - K * t, I, M); s.push(N, O, P, P, O, Q);
}
};
const B = (D, E) => Array.from({ length: D + 1 }, (F, G) => E(G));
A(B(o, D => z(D, 0))); A(B(o, D => z(D, p))); A(B(p, D => z(0, D))); A(B(p, D => z(o, D)));
const C = new THREE.BufferGeometry(); C.setAttribute('position', new THREE.Float32BufferAttribute(q, 3)); C.setAttribute('color', new THREE.Float32BufferAttribute(r, 3)); C.setIndex(s);
return new THREE.Mesh(C, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.8 }));
}
function i(l, m, n) {
const o = n.getCenter(new THREE.Vector3()), p = new THREE.Vector3(0.75, 0.55, 1).normalize();
const q = new THREE.Vector3(0, 1, 0), r = new THREE.Vector3().crossVectors(q, p).normalize(), s = new THREE.Vector3().crossVectors(p, r);
const t = Math.tan(l.fov * Math.PI / 360), u = t * l.aspect;
let v = 0;
for (let w = 0; w < 8; w++) {
const x = new THREE.Vector3(w & 1 ? n.max.x : n.min.x, w & 2 ? n.max.y : n.min.y, w & 4 ? n.max.z : n.min.z).sub(o);
v = Math.max(v, x.dot(p) + Math.abs(x.dot(s)) / t, x.dot(p) + Math.abs(x.dot(r)) / u);
}
v = (v || 4) * 1.08;
l.position.copy(o).add(p.multiplyScalar(v));
l.near = Math.max(0.02, v / 100); l.far = v * 20; l.updateProjectionMatrix();
m.target.copy(o); m.update();
}
function j(l, m) {
const n = document.createElement('canvas'), o = n.getContext('2d'); n.width = 512; n.height = 96;
o.font = 'bold 44px system-ui, sans-serif'; const p = Math.min(512, o.measureText(l).width + 36);
o.fillStyle = 'rgba(255,255,255,0.92)'; o.fillRect((512 - p) / 2, 12, p, 72); o.fillStyle = m || '#1d2733'; o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillText(l, 256, 50);
const q = new THREE.CanvasTexture(n); q.encoding = THREE.sRGBEncoding;
const r = new THREE.Sprite(new THREE.SpriteMaterial({ map: q, depthTest: false, transparent: true })); r.scale.set(1.2, 0.225, 1); r.renderOrder = 10;
return r;
}
function k(l, m) {
let n;
try { n = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); }
catch (Q) { l.textContent = 'O 3D não abriu neste navegador (WebGL desligado). Os resultados continuam nas outras abas.'; return null; }
const o = () => Math.max(200, l.clientWidth), p = () => Math.max(240, l.clientHeight || 420);
n.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); n.setSize(o(), p());
n.outputEncoding = THREE.sRGBEncoding; n.shadowMap.enabled = true; n.shadowMap.type = THREE.PCFSoftShadowMap;
l.appendChild(n.domElement);
const q = new THREE.Scene(); q.background = new THREE.Color(0xf4f6f8);
const r = new THREE.PMREMGenerator(n); q.environment = r.fromScene(new RoomEnvironment(), 0.04).texture;
const s = new THREE.PerspectiveCamera(38, o() / p(), 0.05, 200);
const t = new THREE.DirectionalLight(0xffffff, 0.65); t.position.set(3, 6, 4); t.castShadow = true; t.shadow.mapSize.set(1024, 1024);
q.add(t); q.add(new THREE.HemisphereLight(0xffffff, 0x8d7b68, 0.2));
const u = { concreto: new THREE.Group(), armadura: new THREE.Group(), solo: new THREE.Group(), pressao: new THREE.Group(), lastro: new THREE.Group(), pilar: new THREE.Group(), cargas: new THREE.Group(), aco: new THREE.Group(), deformada: new THREE.Group() };
Object.values(u).forEach(Q => q.add(Q));
const v = new THREE.MeshStandardMaterial({ color: 0x9ea3a8, roughness: 0.92, metalness: 0, envMapIntensity: 0.45, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide });
const w = new THREE.MeshStandardMaterial({ color: 0xb8a988, roughness: 1, envMapIntensity: 0.4, transparent: true, opacity: m.pressao ? 0.6 : 1 });
const x = new THREE.MeshStandardMaterial({ color: 0x8a4b38, roughness: 0.42, metalness: 0.85 });
const y = new THREE.MeshStandardMaterial({ color: 0x55606b, roughness: 0.4, metalness: 0.9 });
for (const Q of m.solidos || []) {
const R = Q.grupo === 'lastro' ? u.lastro : (Q.grupo === 'pilar' ? u.pilar : (Q.grupo === 'solo' ? u.solo : (Q.grupo === 'pressao' ? u.pressao : u.concreto)));
const S = e(Q), T = new THREE.Mesh(S, Q.cor ? new THREE.MeshStandardMaterial({ color: new THREE.Color(Q.cor), roughness: 1, envMapIntensity: 0.3, transparent: Q.opacidade < 1, opacity: Q.opacidade || 1, depthWrite: !(Q.opacidade < 1) }) : (Q.grupo === 'lastro' ? w : v));
T.receiveShadow = true; R.add(T);
R.add(new THREE.LineSegments(new THREE.EdgesGeometry(S, 30), new THREE.LineBasicMaterial({ color: 0x4a5158, transparent: true, opacity: 0.55 })));
}
const z = {};
for (const Q of m.barras || []) if (Q.cor) { const R = (Q.grupo === 'deformada' ? 'deformada' : 'aco') + '|' + Q.cor + '|' + (Q.etapa || 0); (z[R] = z[R] || []).push(Q); }
for (const Q of Object.keys(z)) {
const [R, S, T] = Q.split('|');
const U = f(z[Q], new THREE.MeshStandardMaterial({ color: new THREE.Color(S), roughness: 0.5, metalness: 0.35, envMapIntensity: 0.55 }));
U.userData.etapa = +T; u[R].add(U);
}
const A = (m.barras || []).filter(Q => !Q.cor && Q.grupo !== 'pilar'), B = (m.barras || []).filter(Q => !Q.cor && Q.grupo === 'pilar');
if (A.length) u.armadura.add(f(A, x));
if (B.length) u.armadura.add(f(B, y));
const C = new THREE.Box3();
for (const Q of m.solidos || []) { if (Q.tipo === 'cilindro') { C.expandByPoint(new THREE.Vector3((Q.cx - Q.r) * a, Q.y0 * a, (Q.cz - Q.r) * a)); C.expandByPoint(new THREE.Vector3((Q.cx + Q.r) * a, Q.y1 * a, (Q.cz + Q.r) * a)); } else if (Q.tipo === 'malha3') { const R = new THREE.Box3().setFromBufferAttribute(d(Q).getAttribute('position')); C.union(R); } else if (Q.tipo === 'perfil') { for (const R of Q.pontos) { C.expandByPoint(new THREE.Vector3(R[0] * a, R[1] * a, Q.z0 * a)); C.expandByPoint(new THREE.Vector3(R[0] * a, R[1] * a, Q.z1 * a)); } } else for (const R of Q.base) { C.expandByPoint(new THREE.Vector3(R[0] * a, Q.y0 * a, R[1] * a)); C.expandByPoint(new THREE.Vector3(R[0] * a, Q.y1 * a, R[1] * a)); } }
for (const Q of m.barras || []) for (const R of Q.pontos) C.expandByPoint(new THREE.Vector3(R[0] * a, R[1] * a, R[2] * a));
const D = m.solo;
if (D) {
const Q = new THREE.MeshStandardMaterial({ color: 0x9c7450, roughness: 1, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide });
const R = D.x * a, S = D.z * a, T = D.y * a, U = -D.prof * a, V = T - U;
const W = new THREE.Mesh(new THREE.PlaneGeometry(2 * R, V), Q); W.position.set(0, U + V / 2, -S);
const X = new THREE.Mesh(new THREE.PlaneGeometry(2 * S, V), Q); X.rotation.y = Math.PI / 2; X.position.set(-R, U + V / 2, 0);
const Y = new THREE.Mesh(new THREE.PlaneGeometry(2 * R, 2 * S), new THREE.MeshStandardMaterial({ color: 0x7d5a3c, roughness: 1 })); Y.rotation.x = -Math.PI / 2; Y.position.y = U;
Y.receiveShadow = true; u.solo.add(W, X, Y);
}
if (m.pressao && m.pressao.p) { const Q = (m.pressao.y || -5) * a - 0.004; u.pressao.add(h(m.pressao.p, m.pressao.sigmaRef, Q)); C.expandByPoint(new THREE.Vector3(0, Q - (m.pressao.p.vals ? Math.max(0.3, Math.max(m.pressao.p.A, m.pressao.p.B) * 0.04) : 0.3), 0)); }
const E = Math.max(0.25, Math.min(0.7, C.getSize(new THREE.Vector3()).length() * 0.25)), F = Math.max(0.55, E / 0.7, C.getSize(new THREE.Vector3()).y / 8, C.getSize(new THREE.Vector3()).x / 9);
for (const Q of m.cargas || []) {
if (Q.dir) {
const U = new THREE.Vector3(Q.dir[0], Q.dir[1], Q.dir[2]).normalize(), V = Math.max(E, F) * 0.7, W = new THREE.Vector3(Q.x * a, Q.y * a, Q.z * a).addScaledVector(U, -V);
u.cargas.add(new THREE.ArrowHelper(U, W, V, 0xd93025, V * 0.26, V * 0.17));
if (Q.texto) { const X = j(Q.texto, '#a3201a'); X.scale.multiplyScalar(F * 1.3); X.position.copy(W).addScaledVector(U, -0.6 * F); u.cargas.add(X); C.expandByPoint(X.position); }
C.expandByPoint(W); continue;
}
const R = Q.sobe ? -1 : 1, S = Q.sobe ? E * 0.7 : E, T = new THREE.Vector3(Q.x * a, Q.y * a + R * S, Q.z * a);
u.cargas.add(new THREE.ArrowHelper(new THREE.Vector3(0, -R, 0), T, S, Q.sobe ? 0x1b4f8a : 0xd93025, S * 0.26, S * 0.17));
if (Q.texto) { const U = j(Q.texto, Q.sobe ? '#12365c' : '#a3201a'); U.scale.multiplyScalar(Q.sobe ? F * 0.75 : F); U.position.set(T.x, T.y + R * 0.16 * F, T.z); u.cargas.add(U); }
C.expandByPoint(new THREE.Vector3(T.x, T.y + R * 0.25 * F, T.z));
}
const G = Math.max(0.8, C.getSize(new THREE.Vector3()).y / 6, C.getSize(new THREE.Vector3()).x / 8);
for (const Q of m.rotulos || []) {
const R = j(Q.texto, '#1d2733'); R.scale.multiplyScalar(G * (Q.escala || 1)); R.position.set(Q.x * a, Q.y * a, Q.z * a); (u[Q.grupo] || u.solo).add(R);
C.expandByPoint(R.position.clone().add(new THREE.Vector3(0.6 * G, 0, 0)));
}
const H = new OrbitControls(s, n.domElement); H.enableDamping = false;
i(s, H, C);
let I = false; H.addEventListener('start', () => { I = true; });
let J = true, K = 0, L = null;
function M() { if (J) n.render(q, s); }
function N() { K = 0; if (!J) return; if (L) { if (L()) K = requestAnimationFrame(N); else L = null; } M(); }
function O() { if (J && !K) K = requestAnimationFrame(N); }
H.addEventListener('change', O);
const P = window.ResizeObserver ? new ResizeObserver(() => { if (!J) return; n.setSize(o(), p()); s.aspect = o() / p(); s.updateProjectionMatrix(); if (!I) i(s, H, C); O(); }) : null;
if (P) P.observe(l);
M();
return {
opcao(Q, R) {
if (Q === 'concreto') { v.opacity = R ? 0.35 : 0.97; v.depthWrite = !R; v.needsUpdate = true; }
else if (u[Q]) u[Q].visible = !!R;
O();
},
montagem() {
const Q = performance.now(), R = 5000, S = (m.alturaPeca || 100) * a;
if (m.etapas) {
L = () => {
const U = Math.min(1, (performance.now() - Q) / R);
u.aco.children.forEach(V => { V.visible = U >= (V.userData.etapa + 0.15) / m.etapas; });
if (U >= 1) { u.aco.children.forEach(V => { V.visible = true; }); return false; }
return true;
};
O(); return;
}
const T = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
n.localClippingEnabled = true; v.clippingPlanes = [T]; v.needsUpdate = true;
L = () => {
const U = Math.min(1, (performance.now() - Q) / R);
u.lastro.visible = U > 0.05; u.armadura.visible = U > 0.2; u.armadura.position.y = U < 0.4 ? (0.4 - U) * 2 : 0;
u.concreto.visible = U > 0.45; T.constant = Math.max(0, (U - 0.45) / 0.4) * S + 0.001; u.pilar.visible = U > 0.85; u.cargas.visible = U > 0.9;
if (U >= 1) { v.clippingPlanes = null; v.needsUpdate = true; return false; }
return true;
};
O();
},
foto() { M(); return n.domElement.toDataURL('image/png'); },
info() { return { barras: (m.barras || []).length, grupos: Object.keys(u).filter(Q => u[Q].children.length) }; },
destruir() {
J = false; if (K) cancelAnimationFrame(K); if (P) P.disconnect(); H.dispose();
q.traverse(Q => { if (Q.geometry) Q.geometry.dispose(); if (Q.material) { if (Q.material.map) Q.material.map.dispose(); Q.material.dispose(); } });
r.dispose(); n.dispose(); if (n.forceContextLoss) n.forceContextLoss();
if (n.domElement.parentNode) n.domElement.parentNode.removeChild(n.domElement);
}
};
}
window.Nativ3D = { montar:k };
//# sourceMappingURL=nativ3d-pacote.js.map
