/*RA:5284c54c51821cdf11ef69414c627c3a:01b8d6a22d20e75b4d050a360e8bb787*/
import * as THREE from '../bim/vendor/jsm/pathtracer/three/three.module.js';
import { MeshBVH, MeshBVHUniformStruct, SAH } from '../bim/vendor/jsm/pathtracer/three-mesh-bvh.module.js';
import { albedoDe } from './bimluzobra.js';
import { luzesParaPlaca, GLSL_LUMINARIAS } from './bimluzluminarias.js';
export const ESQUEMAS = {
leve: { texel: 0.10, maxTexels: 1.0e6, luminarias: 32, passadas: [[4], [4], [4], [8, null, { guardar: 1 }], [8, 'rapida'], [96, 'completa', { ler: 1 }]] },
alta: { texel: 0.05, maxTexels: 3.0e6, luminarias: 48, passadas: [[4], [4], [8], [8, null, { guardar: 1 }], [16, 'rapida'], [192, 'completa', { ler: 1 }]] },
ultra: { texel: 0.025, maxTexels: 7.6e6, folga: 1.0, luminarias: 64, passadas: [[4], [4], [8], [8, null, { guardar: 1 }], [16, 'rapida'], [128, 'tela', { ler: 1 }], [384, 'completa', { ler: 1, continuar: 1 }]] }
};
const a = 0.25, b = 0.3, c = 0.002;
export function estatistica(u, v) {
const w = u.getAttribute('position'), x = u.index, y = x ? x.count : w.count;
const z = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(1e9, 1e9, 1e9), D = new THREE.Vector3(-1e9, -1e9, -1e9);
let E = 0;
for (let F = 0; F + 2 < y; F += 3) {
z.fromBufferAttribute(w, x ? x.getX(F) : F).applyMatrix4(v); A.fromBufferAttribute(w, x ? x.getX(F + 1) : F + 1).applyMatrix4(v); B.fromBufferAttribute(w, x ? x.getX(F + 2) : F + 2).applyMatrix4(v);
C.min(z).min(A).min(B); D.max(z).max(A).max(B);
A.sub(z); B.sub(z); E += A.cross(B).length() / 2;
}
return { area:E, tri: Math.floor(y / 3), yMin: C.y, tam: D.sub(C) };
}
export function custoAtlas(u, v, w, x) {
const y = u.getAttribute('position'), z = u.index, A = z ? z.count : y.count, B = Math.floor(A / 3), C = 2 * (x == null ? 2 : x);
if (!B) return { custo: 0, util: 1, pedacos: 0 };
const D = new Float64Array(y.count * 3), E = new THREE.Vector3();
for (let P = 0; P < y.count; P++) { E.fromBufferAttribute(y, P); if (v) E.applyMatrix4(v); D[P * 3] = E.x; D[P * 3 + 1] = E.y; D[P * 3 + 2] = E.z; }
const F = (P) => (z ? z.getX(P) : P), G = new Float64Array(B * 4), H = new Int32Array(B);
for (let P = 0; P < B; P++) {
H[P] = P;
const Q = F(3 * P) * 3, R = F(3 * P + 1) * 3, S = F(3 * P + 2) * 3;
const T = D[R] - D[Q], U = D[R + 1] - D[Q + 1], V = D[R + 2] - D[Q + 2], W = D[S] - D[Q], X = D[S + 1] - D[Q + 1], Y = D[S + 2] - D[Q + 2];
let Z = U * Y - V * X, _ = V * W - T * Y, $ = T * X - U * W; const aa = Math.hypot(Z, _, $) || 1; Z /= aa; _ /= aa; $ /= aa;
G[P * 4] = Z; G[P * 4 + 1] = _; G[P * 4 + 2] = $; G[P * 4 + 3] = Z * D[Q] + _ * D[Q + 1] + $ * D[Q + 2];
}
const I = (P) => { while (H[P] !== P) { H[P] = H[H[P]]; P = H[P]; } return P; };
const J = (P, Q) => G[P * 4] * G[Q * 4] + G[P * 4 + 1] * G[Q * 4 + 1] + G[P * 4 + 2] * G[Q * 4 + 2] > 0.999 && Math.abs(G[P * 4 + 3] - G[Q * 4 + 3]) < 0.005;
const K = new Map(), L = (P) => Math.round(D[P] * 1e4) + ',' + Math.round(D[P + 1] * 1e4) + ',' + Math.round(D[P + 2] * 1e4);
for (let P = 0; P < B; P++) for (let Q = 0; Q < 3; Q++) {
const R = L(F(3 * P + Q) * 3), S = K.get(R);
if (!S) { K.set(R, [P]); continue; }
let T = false;
for (const U of S) if (J(P, U)) { const V = I(P), W = I(U); if (V !== W) H[V] = W; T = true; break; }
if (!T && S.length < 6) S.push(P);
}
const M = new Map();
for (let P = 0; P < B; P++) {
const Q = I(P); let R = M.get(Q);
if (!R) {
const S = F(3 * Q) * 3, T = F(3 * Q + 1) * 3;
let U = D[T] - D[S], V = D[T + 1] - D[S + 1], W = D[T + 2] - D[S + 2]; const X = Math.hypot(U, V, W) || 1; U /= X; V /= X; W /= X;
const Y = G[Q * 4], Z = G[Q * 4 + 1], _ = G[Q * 4 + 2];
R = { u: [U, V, W], v: [Z * W - _ * V, _ * U - Y * W, Y * V - Z * U], mn: [1e9, 1e9], mx: [-1e9, -1e9] }; M.set(Q, R);
}
for (let S = 0; S < 3; S++) {
const T = F(3 * P + S) * 3, U = D[T], V = D[T + 1], W = D[T + 2];
const X = U * R.u[0] + V * R.u[1] + W * R.u[2], Y = U * R.v[0] + V * R.v[1] + W * R.v[2];
if (X < R.mn[0]) R.mn[0] = X; if (X > R.mx[0]) R.mx[0] = X; if (Y < R.mn[1]) R.mn[1] = Y; if (Y > R.mx[1]) R.mx[1] = Y;
}
}
let N = 0, O = 0;
M.forEach((P) => { const Q = P.mx[0] - P.mn[0], R = P.mx[1] - P.mn[1]; N += (Q / w + C) * (R / w + C); });
for (let P = 0; P < B; P++) {
const Q = F(3 * P) * 3, R = F(3 * P + 1) * 3, S = F(3 * P + 2) * 3;
const T = D[R] - D[Q], U = D[R + 1] - D[Q + 1], V = D[R + 2] - D[Q + 2], W = D[S] - D[Q], X = D[S + 1] - D[Q + 1], Y = D[S + 2] - D[Q + 2];
O += Math.hypot(U * Y - V * X, V * W - T * Y, T * X - U * W) / 2;
}
return { custo:N, util: N > 0 ? O / (w * w) / N : 1, pedacos: M.size };
}
export function pareceTerreno(u, v, w) {
if (Math.max(w.tam.x, w.tam.z) <= 25 || w.tam.y > 0.5 * Math.max(w.tam.x, w.tam.z)) return false;
const x = u.getAttribute('position'), y = u.index, z = y ? y.count : x.count, A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
let D = 0, E = 0, F = 0;
for (let H = 0; H + 2 < z; H += 3) {
A.fromBufferAttribute(x, y ? y.getX(H) : H).applyMatrix4(v); B.fromBufferAttribute(x, y ? y.getX(H + 1) : H + 1).applyMatrix4(v); C.fromBufferAttribute(x, y ? y.getX(H + 2) : H + 2).applyMatrix4(v);
B.sub(A); C.sub(A); B.cross(C); const I = B.length() / 2; F += I;
if (I > 0) { const J = B.y / (2 * I); if (J > 0.5) D += I; else if (J < -0.5) E += I; }
}
if (!(F > 0)) return false;
if (Math.max(D, E) / F > 0.85 && Math.min(D, E) / F < 0.05) return true;
const G = Math.max(w.tam.x, w.tam.z);
return w.tam.y >= 0.5 && w.tam.y <= 0.15 * G && (D + E) / F > 0.9;
}
export function selecionar(u, v) {
const w = [], x = [], y = [], z = [], A = [];
let B = Infinity;
u.traverse((C) => {
if (!C.isMesh || !C.visible || !C.geometry || !C.geometry.getAttribute('position')) return;
const D = C.material; if (!D) return;
if (D.transmission > 0 && !D.transparent) { C.updateMatrixWorld(true); A.push(C); return; }
if (D.transmission > 0 || D.transparent) return;
C.updateMatrixWorld(true);
w.push(C);
const E = (D.userData && D.userData.id) || '';
if (C.userData.espelho || E === 'espelho') { y.push([E, 'espelho']); return; }
const F = estatistica(C.geometry, C.matrixWorld);
if (Math.max(F.tam.x, F.tam.z) > 120) { y.push([E, 'terreno']); return; }
B = Math.min(B, F.yMin);
z.push([C, E, F]);
});
z.forEach(([C, D, E]) => {
if (/^(terra|grama|brita|cascalho|areia|asfalto)$/.test(D) && Math.max(E.tam.x, E.tam.z) > 25) { y.push([D, 'terreno']); return; }
if (E.yMin < B + 1.5 && pareceTerreno(C.geometry, C.matrixWorld, E)) { y.push([D, 'terreno']); return; }
if (E.area < 0.5) { y.push([D, 'pequena']); return; }
if (E.tri / E.area > 150) { y.push([D, 'densa']); return; }
x.push({ mesh: C, area: E.area, tri: E.tri, id:D });
});
if (v && x.length) {
const C = v.texel, D = v.maxTexels * (v.folga || 0.75);
x.forEach((G) => { const H = custoAtlas(G.mesh.geometry, G.mesh.matrixWorld, C, 2); G.custo = H.custo; G.util = H.util; });
let E = x.reduce((G, H) => G + H.custo, 0);
const F = x.reduce((G, H) => G + (H.util >= 0.35 ? H.custo : 0), 0);
if (E > D && F <= D) {
x.sort((G, H) => G.util - H.util);
while (E > D && x.length > 1 && x[0].util < 0.35) { const G = x.shift(); E -= G.custo; y.push([G.id, 'fina']); }
}
}
return { ocl:w, lm:x, fora:y, vid:A };
}
export function abrirUV(u, v) {
return new Promise((w, x) => {
const y = new Worker(new URL('./bimluzassada-uv.js', import.meta.url));
const z = (C, D) => { try { y.terminate(); } catch (E) { } C(D); };
y.onmessage = (C) => { const D = C.data; if (D.cmd === 'uv') z(w, D); else if (D.cmd === 'erro') z(x, new Error(D.erro)); };
y.onerror = (C) => z(x, new Error((C && C.message) || 'worker do xatlas'));
const A = new THREE.Vector3();
const B = u.map((C, D) => {
const E = C.mesh.geometry, F = E.getAttribute('position'), G = C.mesh.matrixWorld, H = new Float32Array(F.count * 3);
for (let J = 0; J < F.count; J++) { A.fromBufferAttribute(F, J).applyMatrix4(G); H[J * 3] = A.x; H[J * 3 + 1] = A.y; H[J * 3 + 2] = A.z; }
const I = E.index ? Uint32Array.from(E.index.array) : Uint32Array.from({ length: F.count }, (J, K) => K);
return { id: D, pos:H, idx:I, escala: 1 };
});
y.postMessage({ cmd: 'uv', malhas:B, texel: v.texel, maxTexels: v.maxTexels, padding: 2 }, B.map((C) => C.pos.buffer));
});
}
export function aplicarUV(u, v) {
const w = 1 / v.tpu;
v.malhas.forEach((x) => {
const y = u[x.id], z = y.mesh.geometry, A = new THREE.BufferGeometry(), B = x.xref.length;
for (const C in z.attributes) {
const D = z.attributes[C], E = D.itemSize, F = new D.array.constructor(B * E);
for (let G = 0; G < B; G++) { const H = x.xref[G] * E; for (let I = 0; I < E; I++) F[G * E + I] = D.array[H + I]; }
A.setAttribute(C, new THREE.BufferAttribute(F, E, D.normalized));
}
A.setAttribute('uv1', new THREE.BufferAttribute(x.uv, 2));
A.setIndex(new THREE.BufferAttribute(x.idx, 1));
A.computeBoundingBox(); A.computeBoundingSphere();
y.mesh.geometry = A; z.dispose();
y.mesh.userData.lmTexel = w;
});
return { largura: v.largura, altura: v.altura, texel: w, ms: v.ms, malhas: v.malhas.length };
}
export function subdividir(u, v, w, x, y) {
const z = y * y, A = Array.from(u), B = Array.from(v), C = Array.from(w), D = [], E = new Map();
const F = (I, J) => { const K = A[I * 3] - A[J * 3], L = A[I * 3 + 1] - A[J * 3 + 1], M = A[I * 3 + 2] - A[J * 3 + 2]; return K * K + L * L + M * M; };
const G = (I, J) => {
const K = I < J ? I * 4194304 + J : J * 4194304 + I; let L = E.get(K);
if (L === undefined) {
L = A.length / 3; E.set(K, L);
for (let M = 0; M < 3; M++) A.push((A[I * 3 + M] + A[J * 3 + M]) / 2);
for (let M = 0; M < 4; M++) { B.push((B[I * 4 + M] + B[J * 4 + M]) / 2); C.push(C[I * 4 + M]); }
}
return L;
};
const H = [];
for (let I = 0; I < x.length; I += 3) {
H.push(x[I], x[I + 1], x[I + 2]);
while (H.length) {
const J = H.pop(), K = H.pop(), L = H.pop();
const M = F(L, K), N = F(K, J), O = F(J, L), P = Math.max(M, N, O);
if (P <= z || D.length > 6e6) { D.push(L, K, J); continue; }
if (P === M) { const Q = G(L, K); H.push(L, Q, J, Q, K, J); }
else if (P === N) { const Q = G(K, J); H.push(K, Q, L, Q, J, L); }
else { const Q = G(J, L); H.push(J, Q, K, Q, L, K); }
}
}
return { pos: new Float32Array(A), auv: new Float32Array(B), alb: new Float32Array(C), idx: new Uint32Array(D) };
}
const d = 4096;
function e(u, v, w, x) {
const y = new THREE.DataTexture(u, v, w, x ? THREE.RGBAIntegerFormat : THREE.RGBAFormat, x ? THREE.UnsignedIntType : THREE.FloatType);
y.internalFormat = x ? 'RGBA32UI' : 'RGBA32F'; y.minFilter = y.magFilter = THREE.NearestFilter; y.generateMipmaps = false; y.flipY = false; y.needsUpdate = true;
return y;
}
export function empacotarBVH(u, v, w) {
if (u._roots.length !== 1) throw new Error('BVH com mais de uma raiz');
const x = new MeshBVHUniformStruct(); x.updateFrom(u);
const y = u._roots[0].byteLength / 32, z = x.bvhBounds.image.data, A = x.bvhContents.image.data;
const B = new Uint32Array(y); B[0] = y;
const C = [0];
while (C.length) {
const P = C.pop(), Q = A[2 * P];
if ((Q & 0xffff0000) >>> 0) continue;
const R = P + 1, S = P + A[2 * P + 1];
B[R] = S; B[S] = B[P]; C.push(R, S);
}
const D = Math.ceil(2 * y / d), E = new Uint32Array(d * D * 4), F = new Float32Array(E.buffer);
let G = 0;
for (let P = 0; P < y; P++) {
const Q = 8 * P, R = A[2 * P];
F[Q] = z[8 * P]; F[Q + 1] = z[8 * P + 1]; F[Q + 2] = z[8 * P + 2]; E[Q + 3] = B[P];
F[Q + 4] = z[8 * P + 4]; F[Q + 5] = z[8 * P + 5]; F[Q + 6] = z[8 * P + 6];
if ((R & 0xffff0000) >>> 0) {
const S = R & 0xffff, T = A[2 * P + 1];
if (S > 127 || T >= 16777216) throw new Error('folha da árvore grande demais (' + S + ' triângulos)');
G = Math.max(G, S);
E[Q + 7] = (0x80000000 | (S << 24) | T) >>> 0;
} else E[Q + 7] = 0;
}
x.dispose();
const H = u.geometry.attributes.position.array, I = u.geometry.index.array, J = I.length / 3, K = Math.ceil(3 * J / d), L = new Float32Array(d * K * 4);
for (let P = 0; P < J; P++) for (let Q = 0; Q < 3; Q++) { const R = I[3 * P + Q], S = (3 * P + Q) * 4; L[S] = H[3 * R]; L[S + 1] = H[3 * R + 1]; L[S + 2] = H[3 * R + 2]; L[S + 3] = R; }
const M = v.length / 4, N = Math.ceil(2 * M / d), O = new Float32Array(d * N * 4);
for (let P = 0; P < M; P++) { O.set(v.subarray(4 * P, 4 * P + 4), 8 * P); O.set(w.subarray(4 * P, 4 * P + 4), 8 * P + 4); }
return { nos: e(E, d, D, true), tri: e(L, d, K), atr: e(O, d, N), total: y, maxFolha:G, mb: Math.round((E.byteLength + L.byteLength + O.byteLength) / 1048576) };
}
const f = 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }';
const g = `
in vec2 uv1;
out vec3 vPos; out vec3 vNor;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vPos = w.xyz; vNor = mat3(modelMatrix) * normal;
  gl_Position = vec4(uv1 * 2.0 - 1.0, 0.0, 1.0);
}`;
const h = `
in vec3 vPos; in vec3 vNor;
uniform float uTexel;
layout(location = 0) out vec4 oPos;
layout(location = 1) out vec4 oNor;
void main() {
  float l = length(vNor);
  oPos = vec4(vPos, 1.0);
  oNor = vec4(l > 1e-6 ? vNor / l : vec3(0.0, 1.0, 0.0), uTexel);
}`;
const i = `
uniform highp usampler2D bNos;
uniform highp sampler2D bTri, bAtr;
uniform int bTotal;
uvec4 noB(uint i) { return texelFetch(bNos, ivec2(int(i & 4095u), int(i >> 12u)), 0); }
vec4 triB(uint i) { return texelFetch(bTri, ivec2(int(i & 4095u), int(i >> 12u)), 0); }
vec4 atrB(uint i) { return texelFetch(bAtr, ivec2(int(i & 4095u), int(i >> 12u)), 0); }
/* o acerto mais próximo antes de tmax; qualquer = o primeiro que achar (raio de sombra). fn aponta para quem lançou; lado > 0 = frente.
   [frente E] VIDRO (atr.w = 1 no 1º texel do vértice): não para o raio — a FRENTE dele filtra pela cor (2º texel), como o raio
   de sombra do path tracer (attenuateHit: "só na entrada"). tv = o filtro de todo vidro antes do acerto (até 4 por raio). */
bool raio(vec3 ro, vec3 rd, bool qualquer, float tmax, out uvec3 vi, out vec3 bc, out vec3 fn, out float lado, out float dist, out vec3 tv) {
  vec3 inv = 1.0 / rd;
  uint n = 0u, total = uint(bTotal);
  float melhor = tmax; bool achou = false;
  vec4 g0 = vec4(1.0, 1.0, 1.0, 1e30), g1 = g0, g2 = g0, g3 = g0; int ng = 0;
  vi = uvec3(0u); bc = vec3(0.0); fn = vec3(0.0); lado = 0.0; dist = 0.0; tv = vec3(1.0);
  while (n < total) {
    uvec4 a = noB(2u * n), b = noB(2u * n + 1u);
    vec3 t0 = inv * (uintBitsToFloat(a.xyz) - ro), t1 = inv * (uintBitsToFloat(b.xyz) - ro);
    vec3 tn = min(t0, t1), tf = max(t0, t1);
    float dn = max(max(tn.x, tn.y), max(tn.z, 0.0)), df = min(min(tf.x, tf.y), tf.z);
    if (df < dn || dn > melhor) { n = a.w; continue; }
    if (b.w < 0x80000000u) { n = n + 1u; continue; }
    uint q = (b.w >> 24u) & 127u, off = b.w & 0xffffffu;
    for (uint k = 0u; k < q; k++) {
      uint t = (off + k) * 3u;
      vec4 A = triB(t), B = triB(t + 1u), C = triB(t + 2u);
      vec3 e1 = B.xyz - A.xyz, e2 = C.xyz - A.xyz, nn = cross(e1, e2);
      float det = -dot(rd, nn);
      if (abs(det) < 1e-14) continue;
      float iv = 1.0 / det; vec3 ao = ro - A.xyz, dao = cross(ao, rd);
      float u = dot(e2, dao) * iv, v = -dot(e1, dao) * iv, d = dot(ao, nn) * iv, w = 1.0 - u - v;
      if (u < -1e-5 || v < -1e-5 || w < -1e-5 || d < 0.0 || d >= melhor) continue;
      if (atrB(2u * uint(A.w)).w > 0.5) {
        if (det > 0.0) {
          vec4 gv = vec4(atrB(2u * uint(A.w) + 1u).rgb, d);
          if (ng == 0) g0 = gv; else if (ng == 1) g1 = gv; else if (ng == 2) g2 = gv; else if (ng == 3) g3 = gv;
          ng++;
        }
        continue;
      }
      melhor = d; achou = true; dist = d; lado = sign(det); fn = lado * normalize(nn); bc = vec3(w, u, v);
      vi = uvec3(uint(A.w), uint(B.w), uint(C.w));
      if (qualquer) return true;
    }
    n = a.w;
  }
  if (ng > 0) {
    if (g0.w < melhor) tv *= g0.rgb;
    if (g1.w < melhor) tv *= g1.rgb;
    if (g2.w < melhor) tv *= g2.rgb;
    if (g3.w < melhor) tv *= g3.rgb;
  }
  return achou;
}
vec4 uvAcerto(uvec3 vi, vec3 bc) { return bc.x * atrB(2u * vi.x) + bc.y * atrB(2u * vi.y) + bc.z * atrB(2u * vi.z); }
vec3 albAcerto(uvec3 vi) { return atrB(2u * vi.x + 1u).rgb; }
`;
const j = `
#define PI 3.141592653589793
${i}
${GLSL_LUMINARIAS}
uniform sampler2D uPos, uNor, uPrev, uCeu;
uniform vec3 uSolDir, uSolE;
uniform float uTemSol, uAmostra, uSemente, uVersoDist, uEps, uModo;
uniform int uPassos;
layout(location = 0) out vec4 oL;
layout(location = 1) out vec4 oAux;

uint pcg(uint v) { uint s = v * 747796405u + 2891336453u; uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u; return (w >> 22u) ^ w; }
float rnd(inout uint s) { s = pcg(s); return float(s >> 8u) / 16777216.0; }
/* [frente E2] a DIRETA DAS LUMINÁRIAS num ponto que o rebote atingiu e que NÃO tem atlas (ripado que saiu por fino, móvel,
   louça, terreno) ou foi atingido pelo verso: uma luz sorteada pelo peso (como no FS_LUM) + o raio de sombra. Sem isto a
   luz das luminárias que bate nessas peças e volta para a parede sumia: no bar do Quiosque à noite o ripado de madeira
   (fora do atlas) é metade do que a parede vê e ela saía ~0,5× a foto física (21/10/2026). */
vec3 lumDireta(vec3 P, vec3 N, inout uint sem) {
  if (uNLuz <= 0) return vec3(0.0);
  /* UM laço só (amostragem por reservatório): cada luz entra com o peso dela e substitui a escolhida com chance w/soma —
     o mesmo sorteio do FS_LUM pela metade do custo (o rebote chama isto em todo ponto sem atlas) */
  vec3 ref; float soma = 0.0, wj = 0.0; int j = -1;
  for (int i = 0; i < uNLuz; i++) {
    float w = luzPeso(luzE(i, P, N, vec2(0.5), true, ref));
    if (w <= 0.0) continue;
    soma += w;
    if (rnd(sem) * soma <= w) { j = i; wj = w; }
  }
  if (j < 0 || !(soma > 0.0)) return vec3(0.0);
  float pj = wj / soma;
  vec3 Ej = luzE(j, P, N, vec2(rnd(sem), rnd(sem)), false, ref);
  vec3 ro = P + N * uEps, t = ref - ro; float dd = length(t);
  uvec3 vi2; vec3 bc2, fn2, tv2; float lado2, dist2;
  if (luzPeso(Ej) > 0.0 && dd > 0.003 && !raio(ro, t / dd, true, dd - 0.002, vi2, bc2, fn2, lado2, dist2, tv2)) return Ej / pj * tv2;
  return vec3(0.0);
}
vec3 ceuL(vec3 d) {
  vec2 uv = vec2(atan(d.z, d.x) * (0.5 / PI) + 0.5, asin(clamp(d.y, -1.0, 1.0)) / PI + 0.5);
  return textureLod(uCeu, uv, 0.0).rgb;
}
vec3 hemisferio(vec3 n, vec2 u) {
  vec3 t = normalize(abs(n.y) < 0.99 ? cross(n, vec3(0.0, 1.0, 0.0)) : cross(n, vec3(1.0, 0.0, 0.0)));
  vec3 b = cross(n, t);
  float r = sqrt(u.x), f = 2.0 * PI * u.y;
  return normalize(t * (r * cos(f)) + b * (r * sin(f)) + n * sqrt(max(0.0, 1.0 - u.x)));
}
void main() {
  ivec2 ij = ivec2(gl_FragCoord.xy);
  vec4 P = texelFetch(uPos, ij, 0);
  if (P.w < 0.5) discard;
  vec3 N = normalize(texelFetch(uNor, ij, 0).xyz);
  uint sem = pcg(uint(ij.x) * 1973u + uint(ij.y) * 9277u + uint(uSemente) * 26699u) | 1u;
  /* sequência R2 (baixa discrepância) girada por texel: converge mais rápido que o acaso puro */
  vec2 rot = vec2(rnd(sem), rnd(sem));
  vec2 u1 = fract(rot + uAmostra * vec2(0.7548776662, 0.5698402910));
  vec3 ro = P.xyz + N * uEps, rd = hemisferio(N, u1);
  vec3 Ed1 = vec3(0.0);
  vec3 L = vec3(0.0), p1 = vec3(0.0), n1 = vec3(0.0), a1 = vec3(0.0), E1 = vec3(0.0), a2 = vec3(0.0), E2 = vec3(0.0);
  vec3 tv = vec3(1.0), t0v = vec3(1.0), t2v = vec3(1.0), s1 = vec3(0.0);   /* [frente E] o filtro do vidro em cada trecho */
  float verso = 0.0, ceu = 0.0, cs1 = 0.0, cs2 = 0.0;
  bool acertou = false, precisa = false;
  uvec3 vi = uvec3(0u); vec3 fn = vec3(0.0), bc = vec3(0.0); float lado = 0.0, dist = 0.0;
  int st = 0;
  /* ⚠ limite do laço por UNIFORME e textureLod (sem derivada): com "it < 4" e texture() dentro, o compilador do
     Direct3D desenrola o laço e copia a travessia do BVH 4 vezes (shader enorme, placa lenta — 20/10/2026) */
  for (int it = 0; it < uPassos; it++) {
    if (st >= 4 || (uModo > 0.5 && st > 0)) break;
    bool h = uModo > 1.5 ? false : raio(ro, rd, st == 1 || st == 3, 1e20, vi, bc, fn, lado, dist, tv);
    if (st == 0) {
      if (!h) { L = ceuL(rd) * tv; ceu = 1.0; st = 4; continue; }
      acertou = true; p1 = ro + rd * dist; n1 = fn; t0v = tv;
      a1 = albAcerto(vi);
      vec4 at = uvAcerto(vi, bc);
      /* "dentro da parede" = verso PERTO de superfície da obra (com atlas). Verso de folha, flor, louça (sem atlas) não
         conta: o reboco atrás do jardim vertical virava inválido e herdava luz de outro pedaço do atlas (20/10/2026) */
      if (lado < 0.0 && dist < uVersoDist && at.z > 0.5) verso = 1.0;
      precisa = !(lado > 0.0 && at.z > 0.5);
      if (!precisa) E1 = max(textureLod(uPrev, at.xy, 0.0).rgb, vec3(0.0)) * 1000.0;
      else Ed1 = lumDireta(p1, n1, sem);   /* [frente E2] o atlas de quem tem atlas já leva a direta das luminárias */
      cs1 = dot(n1, uSolDir);
      if (uTemSol > 0.5 && cs1 > 0.0) { st = 1; ro = p1 + n1 * uEps; rd = uSolDir; }
      else if (precisa) { st = 2; ro = p1 + n1 * uEps; rd = hemisferio(n1, vec2(rnd(sem), rnd(sem))); }
      else st = 4;
    } else if (st == 1) {
      if (!h) s1 = cs1 * tv;
      if (precisa) { st = 2; ro = p1 + n1 * uEps; rd = hemisferio(n1, vec2(rnd(sem), rnd(sem))); }
      else st = 4;
    } else if (st == 2) {
      if (!h) { E1 = PI * ceuL(rd) * tv; st = 4; }
      else {
        vec3 p2 = ro + rd * dist, n2 = fn; t2v = tv;
        a2 = albAcerto(vi);
        vec4 at2 = uvAcerto(vi, bc);
        E2 = (lado > 0.0 && at2.z > 0.5) ? max(textureLod(uPrev, at2.xy, 0.0).rgb, vec3(0.0)) * 1000.0 : vec3(0.0);
        cs2 = dot(n2, uSolDir);
        if (uTemSol > 0.5 && cs2 > 0.0) { st = 3; ro = p2 + n2 * uEps; rd = uSolDir; }
        else { E1 = a2 * E2 * t2v; st = 4; }
      }
    } else {
      E1 = a2 * ((h ? vec3(0.0) : cs2 * tv) * uSolE + E2) * t2v; st = 4;
    }
  }
  if (acertou) L = a1 / PI * (s1 * uSolE + E1 + Ed1) * t0v;
  oL = vec4(L * 0.001, 1.0);
  oAux = vec4(verso, ceu, 0.0, 0.0);
}`;
const k = `
#define PI 3.141592653589793
uniform sampler2D uAcc, uAux, uPos;
uniform float uVersoMax;
out vec4 o;
void main() {
  ivec2 ij = ivec2(gl_FragCoord.xy);
  vec4 a = texelFetch(uAcc, ij, 0), x = texelFetch(uAux, ij, 0);
  if (texelFetch(uPos, ij, 0).w < 0.5 || a.w < 0.5 || x.x / a.w > uVersoMax) { o = vec4(0.0, 0.0, 0.0, -1.0); return; }
  o = vec4(PI * a.rgb / a.w, x.y / a.w);
}`;
const l = `
#define PI 3.141592653589793
${i}
${GLSL_LUMINARIAS}
uniform sampler2D uPos, uNor;
uniform float uAmostra, uSemente, uEps;
layout(location = 0) out vec4 oL;
layout(location = 1) out vec4 oAux;
uint pcg(uint v) { uint s = v * 747796405u + 2891336453u; uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u; return (w >> 22u) ^ w; }
float rnd(inout uint s) { s = pcg(s); return float(s >> 8u) / 16777216.0; }
void main() {
  ivec2 ij = ivec2(gl_FragCoord.xy);
  vec4 P = texelFetch(uPos, ij, 0);
  if (P.w < 0.5) discard;
  vec3 N = normalize(texelFetch(uNor, ij, 0).xyz), ref;
  uint sem = pcg(uint(ij.x) * 2087u + uint(ij.y) * 7919u + uint(uSemente) * 31337u) | 1u;
  vec2 rot = vec2(rnd(sem), rnd(sem));
  vec2 u1 = fract(rot + uAmostra * vec2(0.7548776662, 0.5698402910));
  float soma = 0.0;
  for (int i = 0; i < uNLuz; i++) soma += luzPeso(luzE(i, P.xyz, N, vec2(0.5), true, ref));
  vec3 E = vec3(0.0);
  if (soma > 0.0) {
    float alvo = rnd(sem) * soma, acc = 0.0, pj = 0.0; int j = -1;
    for (int i = 0; i < uNLuz; i++) { float w = luzPeso(luzE(i, P.xyz, N, vec2(0.5), true, ref)); acc += w; if (w > 0.0 && acc >= alvo) { j = i; pj = w / soma; break; } }
    if (j >= 0) {
      vec3 Ej = luzE(j, P.xyz, N, u1, false, ref);
      vec3 ro = P.xyz + N * uEps, t = ref - ro; float dd = length(t);
      uvec3 vi; vec3 bc, fn, tv; float lado, dist;
      if (luzPeso(Ej) > 0.0 && dd > 0.003 && !raio(ro, t / dd, true, dd - 0.002, vi, bc, fn, lado, dist, tv)) E = Ej / pj * tv;
    }
  }
  oL = vec4(E * 0.001, 1.0);
  oAux = vec4(0.0);
}`;
const m = `
uniform sampler2D uAcc, uPos;
out vec4 o;
void main() {
  ivec2 ij = ivec2(gl_FragCoord.xy);
  vec4 a = texelFetch(uAcc, ij, 0);
  o = (texelFetch(uPos, ij, 0).w < 0.5 || a.w < 0.5) ? vec4(0.0, 0.0, 0.0, -1.0) : vec4(a.rgb / a.w, 0.0);
}`;
const n = `
uniform sampler2D uSrc, uLum;
out vec4 o;
void main() {
  ivec2 ij = ivec2(gl_FragCoord.xy);
  vec4 c = texelFetch(uSrc, ij, 0);
  if (c.a < -0.5) { o = c; return; }
  vec4 l = texelFetch(uLum, ij, 0);
  o = vec4(c.rgb + (l.a < -0.5 ? vec3(0.0) : l.rgb), c.a);
}`;
const o = `
uniform sampler2D uSrc, uPos, uNor;
uniform float uPasso;
out vec4 o;
void main() {
  ivec2 ij = ivec2(gl_FragCoord.xy), tam = textureSize(uSrc, 0);
  vec4 c = texelFetch(uSrc, ij, 0);
  if (c.a < -0.5) { o = c; return; }
  vec3 P = texelFetch(uPos, ij, 0).xyz; vec4 Nt = texelFetch(uNor, ij, 0); vec3 N = Nt.xyz; float tw = max(Nt.w, 1e-4);
  float k[5] = float[5](0.0625, 0.25, 0.375, 0.25, 0.0625);
  int ps = int(uPasso);
  vec4 s = vec4(0.0); float ws = 0.0;
  for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
    ivec2 q = ij + ivec2(i, j) * ps;
    if (q.x < 0 || q.y < 0 || q.x >= tam.x || q.y >= tam.y) continue;
    vec4 cq = texelFetch(uSrc, q, 0); if (cq.a < -0.5) continue;
    vec3 Pq = texelFetch(uPos, q, 0).xyz, Nq = texelFetch(uNor, q, 0).xyz;
    float wn = pow(max(dot(N, Nq), 0.0), 32.0);
    float dpl = abs(dot(Pq - P, N)) / tw;
    float esp = tw * uPasso * length(vec2(float(i), float(j)));
    float wd = length(Pq - P) > 2.0 * esp + 1.5 * tw ? 0.0 : 1.0;
    float w = k[i + 2] * k[j + 2] * wn * exp(-0.5 * dpl * dpl) * wd;
    s += cq * w; ws += w;
  }
  o = ws > 0.0 ? s / ws : c;
}`;
const p = `
uniform sampler2D uSrc, uPos, uNor;
out vec4 o;
void main() {
  ivec2 ij = ivec2(gl_FragCoord.xy), tam = textureSize(uSrc, 0);
  vec4 c = texelFetch(uSrc, ij, 0);
  if (c.a > -0.5) { o = c; return; }
  vec4 P = texelFetch(uPos, ij, 0); vec4 Nt = texelFetch(uNor, ij, 0);
  bool coberto = P.w > 0.5; float lim = 2.5 * max(Nt.w, 1e-4);
  vec4 s = vec4(0.0); float n = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    ivec2 q = ij + ivec2(i, j);
    if (q.x < 0 || q.y < 0 || q.x >= tam.x || q.y >= tam.y) continue;
    vec4 cq = texelFetch(uSrc, q, 0); if (cq.a < -0.5) continue;
    if (coberto) {
      vec4 Pq = texelFetch(uPos, q, 0);
      if (Pq.w < 0.5 || length(Pq.xyz - P.xyz) > lim || dot(texelFetch(uNor, q, 0).xyz, Nt.xyz) < 0.7) continue;
    }
    s += cq; n += 1.0;
  }
  o = n > 0.0 ? s / n : c;
}`;
const q = `
uniform sampler2D uSrc;
out vec4 o;
void main() { o = texelFetch(uSrc, ivec2(gl_FragCoord.xy), 0); }`;
function r(u, v, w) {
return new THREE.ShaderMaterial(Object.assign({ glslVersion: THREE.GLSL3, vertexShader: f, fragmentShader: u, uniforms:v,
depthTest: false, depthWrite: false, blending: THREE.NoBlending, toneMapped: false }, w || {}));
}
function s(u, v, w, x) {
const y = new THREE.WebGLRenderTarget(u, v, { count: x || 1, type: w, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter,
depthBuffer: false, stencilBuffer: false, generateMipmaps: false, colorSpace: THREE.NoColorSpace });
return y;
}
const t = () => new Promise((u) => requestAnimationFrame(() => u()));
export class LuzAssada {
constructor(u) {
this.esq = ESQUEMAS[u] || ESQUEMAS.alta;
this.sel = null; this.uv = null; this.r = null; this.info = {};
}
async prepararUV(u) {
const v = performance.now();
this.sel = selecionar(u, this.esq);
if (!this.sel.lm.length) return null;
const w = await abrirUV(this.sel.lm, this.esq);
this.uv = aplicarUV(this.sel.lm, w);
this.uv.msTotal = Math.round(performance.now() - v);
this.uv.area = Math.round(this.sel.lm.reduce((x, y) => x + y.area, 0));
this.uv.malhasFora = this.sel.fora.length;
this.uv.fora = this.sel.fora.reduce((x, y) => { x[y[1]] = (x[y[1]] || 0) + 1; return x; }, {});
this.uv.cm = Math.round(this.uv.texel * 1000) / 10;
return this.uv;
}
_montar() {
if (this.r) return;
const u = performance.now();
const v = document.createElement('canvas'); v.width = v.height = 1;
const w = this.r = new THREE.WebGLRenderer({ canvas:v, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
w.autoClear = false; w.outputColorSpace = THREE.LinearSRGBColorSpace; w.toneMapping = THREE.NoToneMapping;
const x = w.getContext();
if (!w.extensions.get('EXT_color_buffer_float')) throw new Error('a placa não grava cor em ponto flutuante (EXT_color_buffer_float)');
if (!w.extensions.get('EXT_float_blend')) throw new Error('a placa não soma em ponto flutuante (EXT_float_blend)');
this._tq = w.extensions.get('EXT_disjoint_timer_query_webgl2');
this._perdido = false; v.addEventListener('webglcontextlost', () => { this._perdido = true; });
const y = typeof window !== 'undefined' && !!window.__luzSemVidro;
const z = this.sel.ocl.concat(y ? [] : (this.sel.vid || []));
this.info.vidros = y ? 0 : (this.sel.vid || []).length;
let A = 0, B = 0;
z.forEach((P) => { const Q = P.geometry; A += Q.attributes.position.count; B += Q.index ? Q.index.count : Q.attributes.position.count; });
const C = new Float32Array(A * 3), D = new Float32Array(A * 4), E = new Float32Array(A * 4), F = new Uint32Array(B), G = new THREE.Vector3();
let H = 0, I = 0;
z.forEach((P) => {
const Q = P.geometry, R = Q.attributes.position, S = P.userData.lmTexel ? Q.getAttribute('uv1') : null, T = P.matrixWorld;
const U = P.material.transmission > 0, V = P.material.color;
const W = U ? [V ? V.r : 1, V ? V.g : 1, V ? V.b : 1] : (P.userData.espelho || (P.material.userData && P.material.userData.id === 'espelho')) ? [0.7, 0.7, 0.7] : albedoDe(P.material);
for (let Z = 0; Z < R.count; Z++) {
G.fromBufferAttribute(R, Z).applyMatrix4(T); const _ = H + Z;
C[_ * 3] = G.x; C[_ * 3 + 1] = G.y; C[_ * 3 + 2] = G.z;
D[_ * 4] = S ? S.getX(Z) : -1; D[_ * 4 + 1] = S ? S.getY(Z) : -1; D[_ * 4 + 2] = S ? 1 : 0; D[_ * 4 + 3] = U ? 1 : 0;
E[_ * 4] = W[0]; E[_ * 4 + 1] = W[1]; E[_ * 4 + 2] = W[2]; E[_ * 4 + 3] = 1;
}
const X = Q.index, Y = X ? X.count : R.count;
for (let Z = 0; Z < Y; Z++) F[I + Z] = (X ? X.getX(Z) : Z) + H;
H += R.count; I += Y;
});
const J = this.esq.arestaMax ? subdividir(C, D, E, F, this.esq.arestaMax) : { pos:C, auv:D, alb:E, idx:F };
this.info.triangulosOriginais = B / 3;
const K = new THREE.BufferGeometry(); K.setAttribute('position', new THREE.BufferAttribute(J.pos, 3)); K.setIndex(new THREE.BufferAttribute(J.idx, 1));
const L = this._bvh = new MeshBVH(K, { strategy: SAH, targetLeafSize: 2, maxDepth: 40 });
this.bvhT = empacotarBVH(L, J.auv, J.alb);
this.info.triangulos = J.idx.length / 3; this.info.nos = this.bvhT.total; this.info.mbArvore = this.bvhT.mb; this.info.msBVH = Math.round(performance.now() - u);
const M = new THREE.BufferGeometry(); M.setAttribute('position', new THREE.Float32BufferAttribute([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3));
this._quad = new THREE.Mesh(M); this._quad.frustumCulled = false; this._cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const N = this._mRaster = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: g, fragmentShader: h, uniforms: { uTexel: { value: 0.03 } },
side: THREE.DoubleSide, depthTest: false, depthWrite: false, blending: THREE.NoBlending });
const O = this._cenaRaster = new THREE.Scene(); this._matsRaster = [];
this.sel.lm.forEach((P) => {
const Q = N.clone(); Q.uniforms.uTexel.value = P.mesh.userData.lmTexel; this._matsRaster.push(Q);
const R = new THREE.BufferGeometry(); ['position', 'normal', 'uv1'].forEach((T) => R.setAttribute(T, P.mesh.geometry.getAttribute(T))); R.setIndex(P.mesh.geometry.index);
const S = new THREE.Mesh(R, Q); S.frustumCulled = false; S.matrixAutoUpdate = false; S.matrix.copy(P.mesh.matrixWorld); S.matrixWorld.copy(P.mesh.matrixWorld); O.add(S);
});
this.W = this.uv.largura; this.H = this.uv.altura;
this.mAssar = r(j, {
bNos: { value: this.bvhT.nos }, bTri: { value: this.bvhT.tri }, bAtr: { value: this.bvhT.atr }, bTotal: { value: this.bvhT.total },
uPos: { value: null }, uNor: { value: null }, uPrev: { value: null }, uCeu: { value: null }, uSolDir: { value: new THREE.Vector3(0, 1, 0) }, uSolE: { value: new THREE.Vector3() },
uTemSol: { value: 0 }, uAmostra: { value: 0 }, uSemente: { value: 0 }, uVersoDist: { value: b }, uEps: { value: c }, uModo: { value: 0 }, uPassos: { value: 4 },
uLuz: { value: null }, uNLuz: { value: 0 }
}, { blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
blendEquationAlpha: THREE.AddEquation, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor });
this.mResolver = r(k, { uAcc: { value: null }, uAux: { value: null }, uPos: { value: null }, uVersoMax: { value: a } });
this.mAtrous = r(o, { uSrc: { value: null }, uPos: { value: null }, uNor: { value: null }, uPasso: { value: 1 } });
this.mDilatar = r(p, { uSrc: { value: null }, uPos: { value: null }, uNor: { value: null } });
this.mCopiar = r(q, { uSrc: { value: null } });
this.mLum = r(l, {
bNos: { value: this.bvhT.nos }, bTri: { value: this.bvhT.tri }, bAtr: { value: this.bvhT.atr }, bTotal: { value: this.bvhT.total },
uPos: { value: null }, uNor: { value: null }, uLuz: { value: null }, uNLuz: { value: 0 }, uAmostra: { value: 0 }, uSemente: { value: 0 }, uEps: { value: c }
}, { blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
blendEquationAlpha: THREE.AddEquation, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor });
this.mResolverLum = r(m, { uAcc: { value: null }, uPos: { value: null } });
this.mSomar = r(n, { uSrc: { value: null }, uLum: { value: null } });
this.info.msMontar = Math.round(performance.now() - u);
this.info.atlas = this.W + '×' + this.H; this.info.texel = Math.round(this.uv.texel * 1000) / 10;
this.info.mbPlaca = Math.round(this.W * this.H * 8 / 1048576);
}
_alvos() {
if (this.gb) return;
const u = this.r, v = this.W, w = this.H;
const x = this.gb = s(v, w, THREE.FloatType, 2); x.textures[1].type = THREE.HalfFloatType;
u.setRenderTarget(x); u.setClearColor(0x000000, 0); u.clear(true, false, false);
this._matsRaster.forEach((D) => { D.wireframe = true; }); u.render(this._cenaRaster, this._cam);
this._matsRaster.forEach((D) => { D.wireframe = false; }); u.render(this._cenaRaster, this._cam);
u.setRenderTarget(null);
this.acc = s(v, w, THREE.FloatType, 2); this.acc.textures[1].type = THREE.HalfFloatType;
this.ta = s(v, w, THREE.HalfFloatType); this.tb = s(v, w, THREE.HalfFloatType);
this.prev = s(v, w, THREE.HalfFloatType); this.prev.texture.minFilter = this.prev.texture.magFilter = THREE.LinearFilter;
this.guarda = s(v, w, THREE.HalfFloatType); this.guarda.texture.minFilter = this.guarda.texture.magFilter = THREE.LinearFilter;
this.lum = s(v, w, THREE.HalfFloatType);
const y = this.mAssar.uniforms, z = this.mResolver.uniforms, A = this.mAtrous.uniforms;
const B = this.mDilatar.uniforms, C = this.mLum.uniforms;
y.uPos.value = z.uPos.value = A.uPos.value = B.uPos.value = C.uPos.value = this.mResolverLum.uniforms.uPos.value = x.textures[0];
y.uNor.value = A.uNor.value = B.uNor.value = C.uNor.value = x.textures[1]; y.uPrev.value = this.prev.texture;
z.uAcc.value = this.acc.textures[0]; z.uAux.value = this.acc.textures[1];
this.mSomar.uniforms.uLum.value = this.lum.texture;
}
_luzes(u) {
const v = luzesParaPlaca(u), w = this.mLum.uniforms, x = this.mAssar.uniforms;
if (this._luzTex) { this._luzTex.dispose(); this._luzTex = null; }
if (!v.n) { w.uNLuz.value = 0; x.uNLuz.value = 0; if (!this._luzVazia) { const z = this._luzVazia = new THREE.DataTexture(new Float32Array(16), 4, 1, THREE.RGBAFormat, THREE.FloatType); z.minFilter = z.magFilter = THREE.NearestFilter; z.generateMipmaps = false; z.needsUpdate = true; } x.uLuz.value = this._luzVazia; return 0; }
const y = this._luzTex = new THREE.DataTexture(v.dados, v.largura, 1, THREE.RGBAFormat, THREE.FloatType);
y.minFilter = y.magFilter = THREE.NearestFilter; y.generateMipmaps = false; y.flipY = false; y.needsUpdate = true;
w.uLuz.value = y; w.uNLuz.value = v.n; x.uLuz.value = y; x.uNLuz.value = (typeof window !== 'undefined' && window.__luzSemLumRebote) ? 0 : v.n;
return v.n;
}
_tela(u, v) { this._quad.material = u; this.r.setRenderTarget(v); this.r.render(this._quad, this._cam); }
async _compilar() {
if (this._compilado) return;
const u = performance.now(), v = new THREE.Scene();
[this.mAssar, this.mResolver, this.mAtrous, this.mDilatar, this.mCopiar, this.mLum, this.mResolverLum, this.mSomar].forEach((x) => { const y = new THREE.Mesh(this._quad.geometry, x); y.frustumCulled = false; v.add(y); });
const w = this._cenaRaster.children[0]; if (w) { const x = new THREE.Mesh(w.geometry, w.material); x.frustumCulled = false; v.add(x); }
await this.r.compileAsync(v, this._cam);
this._compilado = true; this.info.msCompilar = Math.round(performance.now() - u);
this.info.compilacaoParalela = !!this.r.extensions.has('KHR_parallel_shader_compile');
}
_ceuSol(u, v) {
const w = this.mAssar.uniforms;
if (this._ceuTex) { this._ceuTex.dispose(); this._ceuTex = null; }
if (v) {
const x = this._ceuTex = new THREE.DataTexture(v.dados instanceof Float32Array ? v.dados : new Float32Array(v.dados), v.largura, v.altura, THREE.RGBAFormat, THREE.FloatType);
x.minFilter = x.magFilter = THREE.NearestFilter; x.wrapS = THREE.RepeatWrapping; x.wrapT = THREE.ClampToEdgeWrapping; x.generateMipmaps = false; x.flipY = false; x.needsUpdate = true;
w.uCeu.value = x;
} else {
const x = this._ceuTex = new THREE.DataTexture(new Float32Array(4), 1, 1, THREE.RGBAFormat, THREE.FloatType); x.needsUpdate = true; w.uCeu.value = x;
}
if (u && u.lux > 0) {
w.uSolDir.value.fromArray(u.direcao).normalize();
const x = u.cor || [1, 1, 1]; w.uSolE.value.set(x[0] * u.lux, x[1] * u.lux, x[2] * u.lux); w.uTemSol.value = 1;
} else w.uTemSol.value = 0;
}
_fecharPassada(u) {
this._tela(this.mResolver, this.ta);
let v = this.ta, w = this.tb;
for (let x = 0; x < u; x++) { this.mAtrous.uniforms.uSrc.value = v.texture; this.mAtrous.uniforms.uPasso.value = 1 << x; this._tela(this.mAtrous, w); const y = v; v = w; w = y; }
if (this._comLum) { this.mSomar.uniforms.uSrc.value = v.texture; this._tela(this.mSomar, w); const x = v; v = w; w = x; }
for (let x = 0; x < 7; x++) { this.mDilatar.uniforms.uSrc.value = v.texture; this._tela(this.mDilatar, x === 6 ? this.prev : w); const y = v; v = w; w = y; }
}
async _ler(u) {
const v = this.r, w = v.getContext(), x = this.W, y = this.H;
v.setRenderTarget(u);
const z = w.getParameter(w.IMPLEMENTATION_COLOR_READ_TYPE), A = w.getParameter(w.IMPLEMENTATION_COLOR_READ_FORMAT);
const B = z === w.HALF_FLOAT && A === w.RGBA;
const C = x * y * 4, D = C * (B ? 2 : 4), E = w.createBuffer();
w.bindBuffer(w.PIXEL_PACK_BUFFER, E); w.bufferData(w.PIXEL_PACK_BUFFER, D, w.STREAM_READ);
w.readPixels(0, 0, x, y, w.RGBA, B ? w.HALF_FLOAT : w.FLOAT, 0);
w.bindBuffer(w.PIXEL_PACK_BUFFER, null);
const F = w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE, 0); w.flush();
v.setRenderTarget(null);
for (let H = 0; H < 2000 && w.clientWaitSync(F, 0, 0) === w.TIMEOUT_EXPIRED; H++) await new Promise((I) => setTimeout(I, 8));
w.deleteSync(F);
let G;
w.bindBuffer(w.PIXEL_PACK_BUFFER, E);
if (B) { G = new Uint16Array(C); w.getBufferSubData(w.PIXEL_PACK_BUFFER, 0, G); }
else {
const H = new Float32Array(C); w.getBufferSubData(w.PIXEL_PACK_BUFFER, 0, H);
if (typeof Float16Array !== 'undefined') G = new Uint16Array(new Float16Array(H).buffer);
else { G = new Uint16Array(C); for (let I = 0; I < C; I++) G[I] = THREE.DataUtils.toHalfFloat(H[I]); }
}
w.bindBuffer(w.PIXEL_PACK_BUFFER, null); w.deleteBuffer(E);
return { dados: G, largura: x, altura: y, texel: this.uv.texel };
}
async calcular(u) {
if (!this.uv) return null;
const v = performance.now();
this._montar();
await this._compilar();
if ((u.cancelado && u.cancelado()) || !this.r) return null;
this._alvos();
const w = this.r, x = w.getContext(), y = this.W, z = this.H, A = this.mAssar.uniforms;
this._ceuSol(u.sol, u.ceu);
const B = this._luzes(u.luzes), C = B ? (u.amostrasLum || this.esq.luminarias || 32) : 0;
this._comLum = false;
w.setRenderTarget(this.prev); w.setClearColor(0x000000, -1); w.clear(true, false, false); w.setRenderTarget(null);
const D = u.passadas || this.esq.passadas, E = D.reduce((R, S) => R + S[0], 0) + C;
let F = 0, G = Math.max(8, Math.ceil(z / 8)), H = 1, I = 0;
const J = {}, K = () => (u.cancelado && u.cancelado()) || this._perdido || !this.r;
const L = Math.max(0, D.findIndex((R) => R[1] === 'rapida')), M = (R) => (R <= L ? 'rapida' : 'completa');
const N = this.info.ritmo = { quadros: 0, pulos: 0, lotes: 0, msPlaca: 0, linhas: 0 };
let O = [];
const P = () => {
O = O.filter((R) => {
if (x.clientWaitSync(R.cerca, 0, 0) === x.TIMEOUT_EXPIRED) return true;
x.deleteSync(R.cerca);
if (R.q) {
const S = x.getQueryParameter(R.q, x.QUERY_RESULT_AVAILABLE);
if (S) {
const T = x.getParameter(this._tq.GPU_DISJOINT_EXT) ? 0 : x.getQueryParameter(R.q, x.QUERY_RESULT);
if (T > 0) { const U = T / 1e6, V = Math.round(R.linhas * R.alvoMs / Math.max(0.05, U)); G = Math.max(8, Math.min(z * 8, Math.round(0.5 * G + 0.5 * V))); N.msPlaca += U; }
x.deleteQuery(R.q);
} else { (this._qPend = this._qPend || []).push(R.q); }
} else G = Math.min(z * 8, Math.round(G * 1.2));
return false;
});
if (this._qPend) this._qPend = this._qPend.filter((R) => { if (!x.getQueryParameter(R, x.QUERY_RESULT_AVAILABLE)) return true; x.deleteQuery(R); return false; });
};
const Q = async (R, S, T, U) => {
const V = R.uniforms;
let W = 0, X = 0;
while (W < S) {
await t();
if (K()) return false;
N.quadros++;
P();
if (O.length >= 2) { N.pulos++; if (!this._tq) G = Math.max(8, Math.floor(G * 0.85)); continue; }
const Y = u.ritmoMs ? u.ritmoMs(U) : 8;
const Z = this._tq ? x.createQuery() : null; if (Z) x.beginQuery(this._tq.TIME_ELAPSED_EXT, Z);
let _ = G, $ = 0;
while (_ > 0 && W < S) {
const aa = Math.min(_, z - X);
V.uAmostra.value = T + W; V.uSemente.value = H + W * 7919;
this.acc.viewport.set(0, X, y, aa); this.acc.scissor.set(0, X, y, aa); this.acc.scissorTest = true;
this._tela(R, this.acc);
_ -= aa; $ += aa; X += aa;
if (X >= z) { X = 0; W++; F++; }
}
this.acc.viewport.set(0, 0, y, z); this.acc.scissor.set(0, 0, y, z); this.acc.scissorTest = false;
w.setRenderTarget(null);
if (Z) x.endQuery(this._tq.TIME_ELAPSED_EXT);
O.push({ cerca: x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE, 0), q:Z, linhas: $, alvoMs:Y });
x.flush();
N.lotes++; N.linhas += $;
if (u.aoProgresso) { try { u.aoProgresso((F + X / z) / E, U); } catch (aa) { } }
}
return true;
};
try {
this.info.luminarias = B;
if (B) {
const R = performance.now();
w.setRenderTarget(this.acc); w.setClearColor(0x000000, 0); w.clear(true, false, false);
if (!(await Q(this.mLum, C, 0, 'rapida'))) return null;
H += 104729;
this.mResolverLum.uniforms.uAcc.value = this.acc.textures[0];
this._tela(this.mResolverLum, this.ta);
let S = this.ta, T = this.tb;
for (let U = 0; U < 2; U++) { this.mAtrous.uniforms.uSrc.value = S.texture; this.mAtrous.uniforms.uPasso.value = 1 << U; this._tela(this.mAtrous, T); const V = S; S = T; T = V; }
this.mCopiar.uniforms.uSrc.value = S.texture; this._tela(this.mCopiar, this.lum); w.setRenderTarget(null);
this._comLum = true; this.info.msLuminarias = Math.round(performance.now() - R); this.info.amostrasLuminarias = C;
}
for (let R = 0; R < D.length; R++) {
const [S, T, U] = D[R], V = U || {};
if (!V.continuar) { w.setRenderTarget(this.acc); w.setClearColor(0x000000, 0); w.clear(true, false, false); I = 0; }
A.uPrev.value = V.ler ? this.guarda.texture : this.prev.texture;
if (!(await Q(this.mAssar, S, I, M(R)))) return null;
H += 104729; I += S;
this._fecharPassada(I >= 256 ? 3 : 4);
if (V.guardar) { this.mCopiar.uniforms.uSrc.value = this.prev.texture; this._tela(this.mCopiar, this.guarda); w.setRenderTarget(null); }
if (T) {
const W = await this._ler(this.prev);
if (K()) return null;
J[T] = Math.round(performance.now() - v);
W.fase = T; W.amostras = F; W.ms = J[T];
if (u.aoResultado) { try { u.aoResultado(W, T); } catch (X) { try { console.warn('luz assada:', X); } catch (Y) { } } }
}
}
} finally {
if (this.r) { O.forEach((R) => { x.deleteSync(R.cerca); if (R.q) x.deleteQuery(R.q); }); (this._qPend || []).forEach((R) => x.deleteQuery(R)); this._qPend = null; }
}
N.msPlaca = Math.round(N.msPlaca); N.linhasPorLote = Math.round(N.linhas / Math.max(1, N.lotes));
this.info.tempos = J; this.info.amostras = E; this.info.msTotal = Math.round(performance.now() - v);
this.aliviar();
return this.info;
}
aliviar() {
['gb', 'acc', 'ta', 'tb', 'prev', 'guarda', 'lum'].forEach((u) => { if (this[u]) { this[u].dispose(); this[u] = null; } });
}
descartar() {
try {
this.aliviar();
['mAssar', 'mResolver', 'mAtrous', 'mDilatar', 'mCopiar', 'mLum', 'mResolverLum', 'mSomar', '_mRaster', '_luzTex', '_luzVazia'].forEach((u) => { if (this[u]) { this[u].dispose(); this[u] = null; } });
(this._matsRaster || []).forEach((u) => u.dispose()); this._matsRaster = null;
if (this._cenaRaster) { this._cenaRaster.traverse((u) => { if (u.isMesh) u.geometry.dispose(); }); this._cenaRaster = null; }
if (this.bvhT) { this.bvhT.nos.dispose(); this.bvhT.tri.dispose(); this.bvhT.atr.dispose(); }
if (this._ceuTex) this._ceuTex.dispose();
if (this._quad) this._quad.geometry.dispose();
if (this.r) { this.r.dispose(); this.r.forceContextLoss(); }
} catch (u) { }
this.r = null; this.sel = null; this.bvhT = null; this._bvh = null; this._ceuTex = null; this._quad = null;
}
}
