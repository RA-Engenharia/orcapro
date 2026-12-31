/*RA:d8c7af34924ee022f1f28f9edb005267:8e41405601a8b79ddfbd2453be277611*/
(function (a) {
"use strict";
var b = 40, c = 300, d = 40, e = 420, f = 5, g = 0.75, h = 2.6;
function i(x, y, z) { return x < y ? y : (x > z ? z : x); }
function j(x) { return Array.isArray(x) ? x : []; }
function k(x) { return typeof x === "number" && isFinite(x); }
function l(x, y, z) { var A = false, B, C; for (B = 0, C = x.length - 1; B < x.length; C = B++) if (((x[B][1] > z) !== (x[C][1] > z)) && (y < (x[C][0] - x[B][0]) * (z - x[B][1]) / (x[C][1] - x[B][1]) + x[B][0])) A = !A; return A; }
function m(x, y, z, A) { var B = A[0] - z[0], C = A[1] - z[1], D = B * B + C * C, E = D > 0 ? i(((x - z[0]) * B + (y - z[1]) * C) / D, 0, 1) : 0, F = z[0] + B * E - x, G = z[1] + C * E - y; return Math.sqrt(F * F + G * G); }
function n(x, y, z) { var A = Infinity, B; for (B = 0; B < x.length; B++) { var C = m(y, z, x[B], x[(B + 1) % x.length]); if (C < A) A = C; } return A; }
function o(x) { if (x.length <= c) return x; var y = [], z = x.length / c, A; for (A = 0; A < c; A++) y.push(x[Math.floor(A * z)]); return y; }
function p(x, y, z) {
var A = o(j(x).map(function (S) { return [+S[0], +S[1]]; }));
if (A.length >= 2 && A[0][0] === A[A.length - 1][0] && A[0][1] === A[A.length - 1][1]) A.pop();
if (A.length < 3) return null;
var B = Infinity, C = -Infinity, D = Infinity, E = -Infinity, F;
for (F = 0; F < A.length; F++) { if (A[F][0] < B) B = A[F][0]; if (A[F][0] > C) C = A[F][0]; if (A[F][1] < D) D = A[F][1]; if (A[F][1] > E) E = A[F][1]; }
var G = A.map(function (S) { return y(S[0], S[1]); }).filter(k).sort(function (S, T) { return S - T; });
if (!G.length) return null;
var H = G[0] + 0.03, I = C - B, J = E - D;
var K = i(Math.ceil(Math.max(I, J) / 2), 24, 96), L = new Uint8Array(K * K * 4), M = Math.max(4, 0.45 * Math.min(I, J)), N;
if (z && z.dmax) M = Math.max(2, Math.min(M, z.dmax));
for (N = 0; N < K; N++) for (F = 0; F < K; F++) {
var O = B + (F + 0.5) / K * I, P = D + (N + 0.5) / K * J, Q = l(A, O, P) ? i(n(A, O, P) / M, 0, 1) : 0, R = (N * K + F) * 4;
L[R] = Math.round(Q * 255); L[R + 1] = 0; L[R + 2] = 0; L[R + 3] = 255;
}
return { P: A, x0: B, x1: C, y0: D, y1: E, nivel: H, N: K, tex: L, dmax: M, area: Math.abs(q(A)) };
}
function q(x) { var y = 0, z, A; for (z = 0, A = x.length - 1; z < x.length; A = z++) y += x[A][0] * x[z][1] - x[z][0] * x[A][1]; return y / 2; }
function r(x, y) {
var z, A;
for (z = 0; z < y && x.length >= 3; z++) { var B = [x[0]]; for (A = 0; A + 1 < x.length; A++) { var C = x[A], D = x[A + 1]; B.push([0.75 * C[0] + 0.25 * D[0], 0.75 * C[1] + 0.25 * D[1]]); B.push([0.25 * C[0] + 0.75 * D[0], 0.25 * C[1] + 0.75 * D[1]]); } B.push(x[x.length - 1]); x = B; }
return x;
}
function s(x, y) {
var z = [0], A; for (A = 1; A < x.length; A++) z.push(z[A - 1] + Math.hypot(x[A][0] - x[A - 1][0], x[A][1] - x[A - 1][1]));
var B = z[z.length - 1]; if (!(B > 0)) return { P: x, tot: 0 };
var C = i(Math.ceil(B / y), 2, e), D = [], E = 0, F = 0;
for (A = 0; A <= C; A++) {
var G = B * A / C; while (F + 2 < x.length && z[F + 1] < G) F++;
var H = z[F + 1] - z[F], I = H > 0 ? i((G - z[F]) / H, 0, 1) : 0; D.push([x[F][0] + (x[F + 1][0] - x[F][0]) * I, x[F][1] + (x[F + 1][1] - x[F][1]) * I]);
}
return { P: D, tot: B };
}
function t(x, y, z, A) {
A = A || {};
var B = j(x).map(function (W) { return [+W[0], +W[1]]; }).filter(function (W) { return k(W[0]) && k(W[1]); }), C;
var D = []; B.forEach(function (W) { if (!D.length || Math.hypot(W[0] - D[D.length - 1][0], W[1] - D[D.length - 1][1]) > 0.5) D.push(W); });
if (D.length < 2) return null;
var E = s(r(D, 2), f), F = E.P, G = F.map(function (W) { return z(W[0], W[1]); });
var H = -1, I = -1, J = -1;
for (C = 0; C <= F.length; C++) { if (C < F.length && k(G[C])) { if (J < 0) J = C; } else if (J >= 0) { if (C - J > I - H) { H = J; I = C; } J = -1; } }
if (I - H < 2) return null;
F = F.slice(H, I); G = G.slice(H, I);
var K = F.length, L = Math.max(1, Math.floor(K / 4)), M = 0, N = 0, O;
for (O = 0; O < L; O++) { M += G[O]; N += G[K - 1 - O]; } M /= L; N /= L;
var P = A.sentido === -1 ? -1 : (A.sentido === 1 ? 1 : 0), Q = false, R = null;
if (!P) { if (Math.abs(M - N) < 0.05) { P = 1; R = "As pontas do curso estão na mesma cota: sentido como desenhado."; } else P = N < M ? 1 : -1; Q = true; }
else if (A.trocarSeContra && Math.abs(M - N) >= 2 && ((P === 1) !== (N < M))) { P = -P; Q = true; R = "O sentido dado ia contra o terreno (" + (Math.round(Math.abs(M - N) * 10) / 10) + " m): usei o do terreno."; }
if (P === -1) { F.reverse(); G.reverse(); }
var S = k(A.lamina) ? A.lamina : g, T = [], U = [0], V = Infinity;
for (C = 0; C < K; C++) {
if (C > 0) U.push(U[C - 1] + Math.hypot(F[C][0] - F[C - 1][0], F[C][1] - F[C - 1][1]));
V = Math.min(V, G[C] + S); T.push(V);
}
return { centro: F, z: G, nivel: T, dist: U, larg: Math.max(0.6, +y || 2), sentido: P, deduzido: Q, comprimento: U[K - 1], queda: T[0] - T[K - 1], aviso: R, lamina: S };
}
function u(x, y, z, A) {
var B = null, C, D;
for (C = 0; C < x.length; C++) { var E = x[C].centro; for (D = 0; D + 1 < E.length; D++) { var F = m(y, z, E[D], E[D + 1]); if (F < (B ? B.dist : A)) { var G = E[D], H = E[D + 1], I = H[0] - G[0], J = H[1] - G[1], K = I * I + J * J, L = K > 0 ? i(((y - G[0]) * I + (z - G[1]) * J) / K, 0, 1) : 0; B = { nivel: x[C].nivel[D] + (x[C].nivel[D + 1] - x[C].nivel[D]) * L, dist: F }; } } }
return B;
}
function v(x) {
var y = x && x.THREE, z = x && x.grupo, A = x && x.camera;
if (!y || !z || !A) return { ok: false, motivo: "faltam o THREE, o grupo ou a câmera" };
var B = { lagos: [], rios: [], meshes: [], meshesRio: [], meshesBeira: [], ligado: true, qual: 2, area: 0, estat: { lagos: 0, rios: 0, triangulos: 0, comprimentoM: 0 } };
var C = new y.Group(); C.name = "entorno-livre-agua"; z.add(C);
var D = new y.Vector3(-0.45, 0.77, -0.45).normalize();
var E = function (O) { return new y.Color(O); };
var F = "uniform float uTime; uniform vec3 uSol; uniform float uQual; uniform vec3 uHor; uniform vec3 uZen; uniform vec3 uRaso; uniform vec3 uFundo; uniform vec3 uEnt; uniform sampler2D uNm; varying vec3 vW;\n" +
"#include <fog_pars_fragment>\n" +
"float gh(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }\n" +
"float gn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(gh(i), gh(i + vec2(1.0, 0.0)), f.x), mix(gh(i + vec2(0.0, 1.0)), gh(i + vec2(1.0, 1.0)), f.x), f.y); }\n" +
"vec2 nmG(vec2 q){ return texture2D(uNm, q).xy * 2.0 - 1.0; }\n" +
"vec3 aguaCor(vec3 N, vec3 V, float d, float perto){\n" +
"  float cosT = clamp(dot(N, V), 0.0, 1.0); float F = min(0.94, 0.02 + 0.98 * pow(1.0 - cosT, 5.0)); vec3 R = reflect(-V, N); float ry = max(R.y, 0.0);\n" +
"  vec3 ceu = mix(uHor, uZen, smoothstep(0.0, 0.55, ry)); ceu = mix(ceu, vec3(dot(ceu, vec3(0.333))), 0.22);\n" +
"  ceu = mix(ceu, uEnt, (1.0 - smoothstep(0.0, 0.20, ry)) * 0.72);\n" +
"  vec3 corpo = mix(uRaso, uFundo, smoothstep(0.0, 0.85, d));\n" +
"  vec3 col = mix(corpo, ceu, F); if (uQual > 0.5) col += vec3(1.0, 0.96, 0.85) * pow(max(dot(R, uSol), 0.0), 220.0) * 0.7 * (0.3 + 0.7 * perto);\n" +
"  return col;\n}\n";
var G = (function () {
var O = 128, P = new Float32Array(O * O), Q = new Uint8Array(O * O * 4), R, S, T, U = 1e-6, V = new Float32Array(O * O), W = new Float32Array(O * O);
var X = [[1, 0, 0.9, 0.3], [0, 1, 0.8, 1.7], [2, 1, 0.55, 4.1], [1, 3, 0.5, 2.2], [3, 2, 0.38, 5.3], [4, 3, 0.30, 0.9], [2, 5, 0.26, 3.3], [6, 1, 0.2, 2.8], [5, 5, 0.16, 1.4]];
for (S = 0; S < O; S++) for (R = 0; R < O; R++) { var Y = 0; for (T = 0; T < X.length; T++) Y += X[T][2] * Math.sin(6.2831853 * (X[T][0] * R + X[T][1] * S) / O + X[T][3]); P[S * O + R] = Y; }
for (S = 0; S < O; S++) for (R = 0; R < O; R++) {
var Z = P[S * O + (R + 1) % O] - P[S * O + (R + O - 1) % O], _ = P[((S + 1) % O) * O + R] - P[((S + O - 1) % O) * O + R]; V[S * O + R] = Z; W[S * O + R] = _; U = Math.max(U, Math.abs(Z), Math.abs(_));
}
for (T = 0; T < O * O; T++) { Q[T * 4] = Math.round(255 * (0.5 + 0.5 * V[T] / U)); Q[T * 4 + 1] = Math.round(255 * (0.5 + 0.5 * W[T] / U)); Q[T * 4 + 2] = 255; Q[T * 4 + 3] = 255; }
var $ = new y.DataTexture(Q, O, O, y.RGBAFormat); $.wrapS = $.wrapT = y.RepeatWrapping; $.generateMipmaps = true; $.minFilter = y.LinearMipmapLinearFilter; $.magFilter = y.LinearFilter; $.anisotropy = 4; $.needsUpdate = true;
return $;
})();
var H = function () { return y.UniformsUtils.merge([y.UniformsLib.fog, { uDepth: { value: null }, uTime: { value: 0 }, uSol: { value: D }, uQual: { value: 2 }, uHor: { value: E(x.horizonte || 0xd6e0e9) }, uZen: { value: E(x.zenite || 0x78a3d6) }, uRaso: { value: E(0x77744a) }, uFundo: { value: E(0x24392c) }, uEnt: { value: E(0x3b4a2d) }, uNm: { value: null }, uW: { value: 3 } }]); };
var I = new y.ShaderMaterial({
uniforms: H(), transparent: true, depthWrite: false, side: y.DoubleSide, fog: true, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
vertexShader: "varying vec2 vUv; varying vec3 vW;\n#include <fog_pars_vertex>\nvoid main(){ vUv = uv; vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz; vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}",
fragmentShader: "uniform sampler2D uDepth; varying vec2 vUv;\n" + F +
"void main(){\n" +
"  float d = texture2D(uDepth, vUv).r; vec3 V = normalize(cameraPosition - vW); vec2 p = vW.xz; float t = uTime;\n" +
"  vec3 N = vec3(0.0, 1.0, 0.0);\n" +
"  float perto = 1.0 - smoothstep(50.0, 260.0, length(cameraPosition - vW));\n" +
"  if (uQual > 1.5) { float fade = 1.0 - smoothstep(60.0, 420.0, length(cameraPosition - vW)); vec2 g = nmG(p * 0.21 + vec2(t * 0.012, t * 0.007)) + 0.6 * nmG(p * 0.53 + vec2(-t * 0.018, t * 0.011)); N = normalize(vec3(g.x * 0.34 * fade, 1.0, g.y * 0.34 * fade)); }\n" +
"  vec3 col = aguaCor(N, V, d, perto);\n" +
"  float esp = smoothstep(0.02, 0.07, d) * (1.0 - smoothstep(0.07, 0.22, d)) * smoothstep(0.40, 0.80, gn(p * 1.3 + vec2(t * 0.05, 0.0))); col = mix(col, vec3(0.86, 0.9, 0.84), esp * 0.32 * (0.35 + 0.65 * perto));\n" +
"  gl_FragColor = vec4(col, smoothstep(0.0, 0.10, d) * mix(0.72, 0.94, smoothstep(0.05, 0.5, d)));\n" +
"#include <encodings_fragment>\n#include <fog_fragment>\n}"
});
var J = new y.ShaderMaterial({
uniforms: H(), transparent: true, depthWrite: false, side: y.DoubleSide, fog: true, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
vertexShader: "attribute vec2 aDir; varying vec2 vUv; varying vec2 vDir; varying vec3 vW;\n#include <fog_pars_vertex>\nvoid main(){ vUv = uv; vDir = aDir; vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz; vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}",
fragmentShader: "uniform float uW; varying vec2 vUv; varying vec2 vDir;\n" + F +
"void main(){\n" +
"  float across = vUv.x; float d = 1.0 - abs(across * 2.0 - 1.0); float s = vUv.y; float c = (across - 0.5) * uW; float t = uTime;\n" +
"  vec3 V = normalize(cameraPosition - vW); float perto = 1.0 - smoothstep(50.0, 260.0, length(cameraPosition - vW));\n" +
"  vec2 dir = normalize(vDir + vec2(0.0001)); vec2 rt = vec2(-dir.y, dir.x);\n" +
"  vec3 N = vec3(0.0, 1.0, 0.0); float cor = 0.0;\n" +
"  if (uQual > 1.5) {\n" +
"    float fade = 1.0 - smoothstep(50.0, 380.0, length(cameraPosition - vW));\n" +
"    vec2 g = nmG(vec2(c, s - t * 0.9) * 0.23) + 0.6 * nmG(vec2(c, s - t * 1.5) * 0.61 + 0.37);\n" +
"    float A = 0.40 * fade; N = normalize(vec3(rt.x * g.x * A + dir.x * g.y * A, 1.0, rt.y * g.x * A + dir.y * g.y * A)); cor = gn(vec2(c * 1.6, s * 0.9 - t * 0.5));\n" +
"  }\n" +
"  vec3 col = aguaCor(N, V, d, perto);\n" +
"  float esp = smoothstep(0.015, 0.06, d) * (1.0 - smoothstep(0.06, 0.20, d)) * smoothstep(0.35, 0.75, cor); col = mix(col, vec3(0.86, 0.9, 0.84), esp * 0.5 * (0.35 + 0.65 * perto));\n" +
"  gl_FragColor = vec4(col, smoothstep(0.0, 0.14, d) * mix(0.70, 0.95, smoothstep(0.12, 0.5, d)));\n" +
"#include <encodings_fragment>\n#include <fog_fragment>\n}"
});
var K = new y.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, fog: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, side: y.DoubleSide });
B.mat = I; B.matRio = J; B.matBeira = K; B.raiz = C;
function L(O) { O.forEach(function (P) { C.remove(P); try { P.geometry.dispose(); } catch (Q) {} if (P.userData.tex) P.userData.tex.dispose(); }); O.length = 0; }
function M(O, P, Q, R) {
var S = O.P.map(function (_) { return new y.Vector2(_[0], _[1]); }), T = y.ShapeUtils.triangulateShape(S, []); if (!T.length) return false;
var U = [], V = [], W = [];
O.P.forEach(function (_) { var $ = R ? R(_[0], _[1], O.nivel) : O.nivel; U.push(_[0], $, -_[1]); V.push((_[0] - O.x0) / (O.x1 - O.x0 || 1), (_[1] - O.y0) / (O.y1 - O.y0 || 1)); });
T.forEach(function (_) { W.push(_[0], _[1], _[2]); });
var X = new y.BufferGeometry(); X.setAttribute("position", new y.Float32BufferAttribute(U, 3)); X.setAttribute("uv", new y.Float32BufferAttribute(V, 2)); X.setIndex(W);
var Y = new y.DataTexture(O.tex, O.N, O.N, y.RGBAFormat); Y.minFilter = y.LinearFilter; Y.magFilter = y.LinearFilter; Y.wrapS = Y.wrapT = y.ClampToEdgeWrapping; Y.needsUpdate = true;
var Z = new y.Mesh(X, I.clone()); Z.material.uniforms.uDepth.value = Y; Z.material.uniforms.uNm.value = G; Z.userData.tex = Y; Z.name = "entorno-livre-agua-" + (Q ? "rio-poligono-" : "") + P; Z.renderOrder = 3; Z.frustumCulled = false; Z.raycast = function () {};
C.add(Z); B.meshes.push(Z); B.lagos.push({ nivel: O.nivel, area: O.area, caixa: [O.x0, O.y0, O.x1, O.y1], vertices: O.P.length, dmax: O.dmax, rio: !!Q }); B.area += O.area; B.estat.triangulos += T.length;
return true;
}
function N(O, P, Q) {
var R = O.centro, S = R.length, T = O.larg / 2 + 0.25, U = [], V = [], W = [], X = [], Y, Z, _, $, aa, ba;
var ca = [];
for (Y = 0; Y < S; Y++) {
var da = R[Math.max(0, Y - 1)], ea = R[Math.min(S - 1, Y + 1)]; $ = ea[0] - da[0]; aa = ea[1] - da[1]; ba = Math.hypot($, aa) || 1; $ /= ba; aa /= ba; ca.push([$, aa]);
Z = -aa; _ = $;
U.push(R[Y][0] + Z * T, O.nivel[Y], -(R[Y][1] + _ * T), R[Y][0] - Z * T, O.nivel[Y], -(R[Y][1] - _ * T));
V.push(0, O.dist[Y], 1, O.dist[Y]); W.push($, -aa, $, -aa);
if (Y > 0) { var fa = (Y - 1) * 2; X.push(fa, fa + 1, fa + 2, fa + 1, fa + 3, fa + 2); }
}
var ga = new y.BufferGeometry(); ga.setAttribute("position", new y.Float32BufferAttribute(U, 3)); ga.setAttribute("uv", new y.Float32BufferAttribute(V, 2)); ga.setAttribute("aDir", new y.Float32BufferAttribute(W, 2)); ga.setIndex(X);
var ha = new y.Mesh(ga, J.clone()); ha.material.uniforms.uW.value = O.larg; ha.material.uniforms.uNm.value = G; ha.name = "entorno-livre-agua-rio-" + P; ha.renderOrder = 3; ha.frustumCulled = false; ha.raycast = function () {};
C.add(ha); B.meshesRio.push(ha); B.estat.triangulos += (S - 1) * 2;
var ia = [-0.3, 0.2, 0.9, 1.7, h], ja = [[0.33, 0.27, 0.2, 0.0], [0.36, 0.3, 0.22, 0.88], [0.52, 0.45, 0.33, 0.8], [0.7, 0.64, 0.5, 0.5], [0.76, 0.7, 0.56, 0.0]], ka = [], la = [], ma = [], na, oa, pa;
[1, -1].forEach(function (sa) {
var ta = ka.length / 3;
for (Y = 0; Y < S; Y++) {
Z = -ca[Y][1] * sa; _ = ca[Y][0] * sa;
for (pa = 0; pa < ia.length; pa++) {
var ua = O.larg / 2 + ia[pa], va = R[Y][0] + Z * ua, wa = R[Y][1] + _ * ua, xa = Q(va, wa); if (!k(xa)) xa = O.z[Y];
ka.push(va, Math.max(xa, O.nivel[Y]) + 0.07, -wa); la.push(ja[pa][0], ja[pa][1], ja[pa][2], ja[pa][3]);
}
if (Y > 0) for (pa = 0; pa + 1 < ia.length; pa++) { var ya = ta + (Y - 1) * ia.length + pa, za = ya + 1, Aa = ta + Y * ia.length + pa, Ba = Aa + 1; ma.push(ya, za, Aa, za, Ba, Aa); }
}
});
var qa = new y.BufferGeometry(); qa.setAttribute("position", new y.Float32BufferAttribute(ka, 3)); qa.setAttribute("color", new y.Float32BufferAttribute(la, 4)); qa.setIndex(ma);
var ra = new y.Mesh(qa, K); ra.name = "entorno-livre-agua-beira-" + P; ra.renderOrder = 2; ra.frustumCulled = false; ra.raycast = function () {};
C.add(ra); B.meshesBeira.push(ra); B.estat.triangulos += (S - 1) * 16;
B.rios.push({ nome: O.nome || "", tipo: O.tipo || "", larg: O.larg, pontos: S, comprimentoM: Math.round(O.comprimento), queda: Math.round(O.queda * 100) / 100, sentido: O.sentido, deduzido: O.deduzido, aviso: O.aviso, nivelNascente: O.nivel[0], nivelFoz: O.nivel[S - 1], niveis: O.nivel.slice(), centro: O.centro.slice(), larguraDaTag: !!O.larguraDaTag });
B.estat.comprimentoM += O.comprimento;
}
B.definir = function (O) {
O = O || {};
if (O.cota) B.cota = O.cota;
if (O.lagos || O.rios || O.riosPoligonos) {
var P = O.lagos || B.ultLagos || [], Q = O.rios || B.ultRios || [], R = O.riosPoligonos || B.ultRiosPol || [];
B.ultLagos = P; B.ultRios = Q; B.ultRiosPol = R;
L(B.meshes); L(B.meshesRio); L(B.meshesBeira); B.lagos = []; B.rios = []; B.estat = { lagos: 0, rios: 0, triangulos: 0, comprimentoM: 0 }; B.area = 0;
var S = B.cota || function () { return 0; };
j(P).slice(0, b).forEach(function (U, V) { var W = p(U.pts || U, S); if (W) M(W, V, false, null); });
var T = [];
j(Q).slice(0, d).forEach(function (U, V) { var W = t(U.pts || U, U.larg, S, { sentido: U.sentido, trocarSeContra: U.trocarSeContra }); if (!W) return; W.nome = U.nome; W.tipo = U.tipo; W.larguraDaTag = U.larguraDaTag; T.push(W); N(W, V, S); });
j(R).slice(0, b).forEach(function (U, V) {
var W = p(U.pts || U, S, { dmax: 6 }); if (!W) return;
M(W, V, true, function (X, Y, Z) { var _ = T.length ? u(T, X, Y, 160) : null; return _ ? _.nivel : Z; });
});
B.estat.lagos = B.meshes.length; B.estat.rios = B.meshesRio.length;
}
if (typeof O.ligado === "boolean") B.ligado = O.ligado;
if (O.qualidade != null) B.qual = O.qualidade;
B.meshes.concat(B.meshesRio).forEach(function (U) { U.material.uniforms.uQual.value = B.qual; });
C.visible = B.ligado && (B.meshes.length > 0 || B.meshesRio.length > 0);
return B.estado();
};
B.tick = function () {
if (!C.visible) return;
var O = ((a.performance && a.performance.now) ? a.performance.now() : Date.now()) / 1000;
B.meshes.concat(B.meshesRio).forEach(function (P) { P.material.uniforms.uTime.value = O; P.material.uniforms.uSol.value = D; });
};
B.estado = function () { return { lagos: B.estat.lagos, rios: B.estat.rios, triangulos: B.estat.triangulos, areaM2: Math.round(B.area), comprimentoRiosM: Math.round(B.estat.comprimentoM), visivel: C.visible, qualidade: B.qual, detalhes: B.lagos.slice(0, 8), detalhesRios: B.rios.slice(0, 12) }; };
B.destruir = function () {
try { z.remove(C); } catch (O) {}
L(B.meshes); L(B.meshesRio); L(B.meshesBeira);
try { I.dispose(); J.dispose(); K.dispose(); G.dispose(); } catch (O) {}
};
return { ok: true, sis: B };
}
var w = { montar: v, preparar: p, prepararRio: t, nivelDosRios: u, distBorda: n, dentro: l, LAMINA: g, BEIRA: h };
a.InfAguaEntorno = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : this);
