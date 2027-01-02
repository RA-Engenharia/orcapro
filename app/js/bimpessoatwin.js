/*RA:3d343bdbe3178f30f38f73fc58b8420a:4f3556791194cb0f27d5c425ee53e65e*/
(function (a) {
"use strict";
var b = 30;
function c(w, x) { var y = w[0], z = w[1], A = w[2], B = w[3], C = 2 * (z * x[2] - A * x[1]), D = 2 * (A * x[0] - y * x[2]), E = 2 * (y * x[1] - z * x[0]); return [x[0] + B * C + z * E - A * D, x[1] + B * D + A * C - y * E, x[2] + B * E + y * D - z * C]; }
function d(w, x) { return [w[3] * x[0] + w[0] * x[3] + w[1] * x[2] - w[2] * x[1], w[3] * x[1] - w[0] * x[2] + w[1] * x[3] + w[2] * x[0], w[3] * x[2] + w[0] * x[1] - w[1] * x[0] + w[2] * x[3], w[3] * x[3] - w[0] * x[0] - w[1] * x[1] - w[2] * x[2]]; }
function e(w) { return [-w[0], -w[1], -w[2], w[3]]; }
function f(w, x) { return [w[0] - x[0], w[1] - x[1], w[2] - x[2]]; }
function g(w, x, y, z) {
var A = [], B = {}, C = new Uint16Array(w * 4), D = new Float32Array(w * 4), E, F, G = 0;
for (E = 0; E < w; E++) {
var H = z[E * 2 + 1], I = Math.round(z[E * 2]), J = {}, K = 0, L, M;
for (F = 0; F < 4; F++) { var N = y[E * 4 + F], O = x[E * 4 + F]; if (!(N > 0)) continue; J[O] = (J[O] || 0) + N * (1 - H); if (H > 0.01) { M = O + "|" + I; if (B[M] === undefined) { B[M] = A.length; A.push({ o: O, j: I }); } L = -1 - B[M]; J[L] = (J[L] || 0) + N * H; } }
var P = Object.keys(J).sort(function (R, S) { return J[S] - J[R]; }), Q = 0; for (F = 0; F < P.length; F++) { Q += J[P[F]]; if (F < 4) K += J[P[F]]; } G = Math.max(G, 1 - K / (Q || 1));
for (F = 0; F < 4 && F < P.length; F++) { C[E * 4 + F] = +P[F]; D[E * 4 + F] = J[P[F]] / (K || 1); if (+P[F] < 0) C[E * 4 + F] = 60000 - 1 - +P[F]; }
}
return { pares: A, ix: C, pe: D, perda: G, base: 60000 };
}
function h(w, x, y, z) {
z = z || b; var A = w.b, B = A.nb, C = A.d.pai, D = Math.max(2, Math.ceil(x.dur * z) + 1), E = B + y.length, F = new Float32Array(D), G = [], H = [], I, J, K; for (I = 0; I < E; I++) { G.push(new Float32Array(D * 4)); H.push(new Float32Array(D * 3)); }
if (w.mola) w.mola.forEach(function (T) { T.p = null; });
for (J = 0; J < D; J++) {
F[J] = J / z; w.aplica(x.pose(Math.min(x.dur, F[J])), 1, J ? 1 / z : 0);
for (I = 0; I < E; I++) {
var L = I < B ? I : y[I - B].o, M = I < B ? C[I] : -1, N = A.Q[L], O = A.W[L]; if (I >= B) { var P = w.lag[y[I - B].j]; O = [O[0] + P.x, O[1] + P.y, O[2] + P.z]; } if (M >= 0) { var Q = e(A.Q[M]); O = c(Q, f(O, A.W[M])); N = d(Q, N); }
if (J) { var R = (J - 1) * 4, S = G[I][R] * N[0] + G[I][R + 1] * N[1] + G[I][R + 2] * N[2] + G[I][R + 3] * N[3]; if (S < 0) N = [-N[0], -N[1], -N[2], -N[3]]; } for (K = 0; K < 4; K++) G[I][J * 4 + K] = N[K]; for (K = 0; K < 3; K++) H[I][J * 3 + K] = O[K];
}
}
return { t: F, Q: G, P: H, nb: B };
}
function i(w, x, y, z) {
var A = w.length, B = [0], C = 0, D, E, F; while (C < A - 1) { D = C + 1; var G = D; while (D < A && D - C < 40) { var H = true; for (F = C + 1; F < D && H; F++) { var I = (w[F] - w[C]) / (w[D] - w[C]); for (E = 0; E < y; E++) if (Math.abs(x[C * y + E] + (x[D * y + E] - x[C * y + E]) * I - x[F * y + E]) > z) { H = false; break; } } if (!H) break; G = D; D++; } B.push(G); C = G; }
var J = new Float32Array(B.length), K = new Float32Array(B.length * y); B.forEach(function (L, M) { J[M] = w[L]; for (var N = 0; N < y; N++) K[M * y + N] = x[L * y + N]; }); return { t: J, v: K };
}
function j(w, x) { if (w) { w = w.clone(); w.userData = { mimeType: x ? "image/png" : "image/jpeg" }; w.needsUpdate = true; } return w; }
function k(w, x) {
var y = x && x.image; if (!y || !y.width || typeof document === "undefined") return null; var z = document.createElement("canvas"), A = z.getContext("2d"), B, C; z.width = z.height = 512; A.drawImage(y, 0, 0, 512, 512); B = A.getImageData(0, 0, 512, 512);
for (C = 0; C < B.data.length; C += 4) { B.data[C + 1] = Math.round(255 * l(B.data[C] / 255)); B.data[C] = 255; B.data[C + 2] = 0; B.data[C + 3] = 255; } A.putImageData(B, 0, 0); var D = new w.CanvasTexture(z); D.flipY = x.flipY; D.wrapS = x.wrapS; D.wrapT = x.wrapT; D.userData = { mimeType: "image/jpeg" }; return D;
}
function l(w) { return 0.92 - 0.45 * Math.min(1, w * 2.5); }
var m = { head: "rosto", body: "corpo", opacity: "fios", helmet: "capacete" };
function n(w, x) {
var y = [], z = {}, A = 0, B = new Uint16Array(x.length); w.forEach(function (C) { if (!z[C.t]) { z[C.t] = { t: C.t, l: [], m: y.length }; y.push(z[C.t]); } z[C.t].l.push(C); });
y.forEach(function (C) { C.a = A; C.l.forEach(function (D) { B.set(x.subarray(D.a, D.a + D.n), A); A += D.n; }); C.n = A - C.a; }); return { ix: B.subarray(0, A), grupos: y };
}
function o(w, x, y, z) {
var A = x.malha.geometry, B = A.attributes.position.count, C = A.attributes.skinWeight, D = new Float32Array(B * 4), E; for (E = 0; E < B * 4; E++) D[E] = C.array[E] / (C.normalized ? 255 : 1);
var F = g(B, A.attributes.skinIndex.array, D, A.attributes.solto.array), G = h(x, y, F.pares, z), H = G.nb, I = x.b, J = [], K = new w.Group(), L = [], M = []; K.name = "Pessoa";
for (E = 0; E < B * 4; E++) if (F.ix[E] >= F.base) F.ix[E] = H + F.ix[E] - F.base;
for (E = 0; E < G.Q.length; E++) {
var N = E < H ? E : F.pares[E - H].o, O = new w.Bone(); O.name = E < H ? I.d.ossos[E] : "Pano_" + (E - H); O.position.set(G.P[E][0], G.P[E][1], G.P[E][2]); O.quaternion.set(G.Q[E][0], G.Q[E][1], G.Q[E][2], G.Q[E][3]); J.push(O);
M.push(new w.Matrix4().compose(new w.Vector3().fromArray(I.W0[N]), new w.Quaternion().fromArray(I.Q0[N]), new w.Vector3(1, 1, 1)).invert());
}
var P = new w.Bone(); P.name = "Raiz"; J.forEach(function (W, X) { (X < H && I.d.pai[X] >= 0 ? J[I.d.pai[X]] : P).add(W); });
for (E = 0; E < J.length; E++) { var Q = i(G.t, G.Q[E], 4, 0.0006), R = i(G.t, G.P[E], 3, 0.0006); L.push(new w.QuaternionKeyframeTrack(J[E].name + ".quaternion", Q.t, Q.v)); if (E === 0 || E >= H || R.t.length > 6) L.push(new w.VectorKeyframeTrack(J[E].name + ".position", R.t, R.v)); }
var S = new w.BufferGeometry(); ["position", "normal", "uv"].forEach(function (W) { S.setAttribute(W, A.attributes[W]); }); S.setAttribute("skinIndex", new w.BufferAttribute(F.ix, 4)); S.setAttribute("skinWeight", new w.BufferAttribute(F.pe, 4)); var T = n(x.d.malha.grupos, A.index.array); S.setIndex(new w.BufferAttribute(T.ix, 1)); T.grupos.forEach(function (W, X) { S.addGroup(W.a, W.n, X); });
var U = T.grupos.map(function (W) {
var X = x.malha.material[x.d.malha.grupos.indexOf(W.l[0])], Y = new w.MeshStandardMaterial({ roughness: W.t === "opacity" ? 0.9 : X.roughness, metalness: 0, side: X.side, alphaTest: X.alphaTest || 0 }); Y.name = "Pessoa " + x.d.id + " " + (m[W.t] || W.t); Y.map = j(X.map, X.alphaTest > 0); Y.normalMap = j(X.normalMap);
if (W.t === "head") { Y.roughnessMap = Y.metalnessMap = k(w, X.specularIntensityMap); Y.roughness = Y.roughnessMap ? 1 : 0.85; } return Y;
});
J.push(P); M.push(new w.Matrix4()); var V = new w.SkinnedMesh(S, U); V.name = "Pessoa malha"; K.add(P); K.add(V); K.updateMatrixWorld(true); V.bind(new w.Skeleton(J, M), new w.Matrix4());
return { cena: K, clipe: new w.AnimationClip("Passeio", G.t[G.t.length - 1], L), perda: F.perda, gravado: G };
}
function p(w) { var x = {}; (w.portas || []).forEach(function (y) { x[y.id] = 1; }); return x; }
function q(w, x, y, z) {
z = z || b; var A = p(y), B = Math.max(2, Math.ceil(y.dur * z) + 1), C = new Float32Array(B), D = {}, E, F = [], G = []; Object.keys(A).forEach(function (I) { D[I] = new Float32Array(B); });
for (E = 0; E < B; E++) { C[E] = E / z; var H = y.aberturas(Math.min(y.dur, C[E])); Object.keys(A).forEach(function (I) { D[I][E] = H[I] || 0; }); }
x.children.slice().forEach(function (I) {
var J = I.userData.ra_porta, K = J && D[J.id]; if (!K) { G.push(I); return; } var L, M; if (J.mov === "giro") { L = new Float32Array(B * 4); for (M = 0; M < B; M++) { var N = J.graus * Math.PI / 360 * K[M], O = Math.sin(N); L.set([J.eixo[0] * O, J.eixo[1] * O, J.eixo[2] * O, Math.cos(N)], M * 4); } L = i(C, L, 4, 0.0004); F.push(new w.QuaternionKeyframeTrack(I.uuid + ".quaternion", L.t, L.v)); }
else { L = new Float32Array(B * 3); for (M = 0; M < B; M++) L.set([I.position.x + J.vetor[0] * K[M], I.position.y + J.vetor[1] * K[M], I.position.z + J.vetor[2] * K[M]], M * 3); L = i(C, L, 3, 0.0004); F.push(new w.VectorKeyframeTrack(I.uuid + ".position", L.t, L.v)); }
}); G.forEach(function (I) { x.remove(I); });
return { cena: x, clipe: F.length ? new w.AnimationClip("Passeio", C[B - 1], F) : null, folhas: x.children.length, lisas: r(x) };
}
function r(w) { var x = false; w.traverse(function (y) { if (y.isMesh) [].concat(y.material).forEach(function (z) { if (z && z.map) x = true; }); }); return !x; }
function s(w) { var x = null; try { x = w && w.atual && w.atual(); return x && x.passeio && x.aceitaPasseio && x.aceitaPasseio() ? x : null; } catch (y) { return null; } }
function t(w, x) { return new Promise(function (y, z) { new w().parse(x.cena, y, z, { binary: true, animations: x.clipe ? [x.clipe] : [], onlyVisible: false, maxTextureSize: 2048 }); }); }
function u(w, x) { var y = s(w); if (!y || !y.tirarPasseio) return false; return y.temPasseio ? !!y.temPasseio() : !!x; }
var v = { FPS: b, pano: g, grava: h, enxuga: i, pessoa: o, porTipo: n, asperoDe: l, portas: q, usadas: p, vivo: s, tem: u, glb: t };
a.BimPessoaTwin = v; if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
