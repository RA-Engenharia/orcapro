/*RA:f4a672340da6b5b88c32cbb43fe62af4:cfd6894a8892c410850a59454479fd38*/
(function (a) {
"use strict";
var b = [{ o: "Bip01_L_Foot", k: 130, a: 8, m: 0.036 }, { o: "Bip01_R_Foot", k: 130, a: 8, m: 0.036 }, { o: "Bip01_L_Hand", k: 190, a: 11, m: 0.012 }, { o: "Bip01_R_Hand", k: 190, a: 11, m: 0.012 }, { o: "Bip01_Pelvis", k: 120, a: 7.5, m: 0.046 }, { o: "Bip01_Head", k: 260, a: 14, m: 0.02 }];
function c(m, n) { if (m.SRGBColorSpace !== undefined && "colorSpace" in n) n.colorSpace = m.SRGBColorSpace; else n.encoding = m.sRGBEncoding; return n; }
function d(m) { var n = m.ShaderChunk.lights_physical_fragment, o = n.replace(/(specularIntensityFactor\s*\*=\s*)(texture2D\(\s*specularIntensityMap\s*,\s*\w+\s*\))\.a\s*;/, "$1min(1.0, $2.g * 3.0);"); if (o === n && a.console) console.warn("BimPessoa3D: o mapa de brilho do rosto não foi aplicado"); return o; }
function e(m, n, o, p, q) {
var r, s = [], t = []; this.THREE = m; this.d = n; this.base = q; this.b = new a.BimPessoaAtor.Ator(n, p); this.grupo = new m.Group(); this.grupo.name = "pessoa-passeio"; this.grupo.userData.naoSelecionar = true; this.cache = {};
for (r = 0; r < this.b.nb; r++) { var u = new m.Bone(); u.matrixAutoUpdate = false; u.matrixWorldAutoUpdate = false; s.push(u); t.push(new m.Matrix4()); } this.ossos = s; this.sk = new m.Skeleton(s, t);
this.lag = b.map(function () { return new m.Vector3(); }); this.mola = b.map(function () { return { p: null, v: [0, 0, 0] }; }); this._malha(o);
}
e.prototype.tex = function (m, n) { var o = this.cache[m]; if (!o) { o = this.cache[m] = new this.THREE.TextureLoader().load(this.base + "tex/" + (this.d.pinta && this.d.pinta[m] || this.d.id) + "_" + m + ".webp", this.aoCarregar || undefined); o.anisotropy = 8; o.wrapS = o.wrapT = this.THREE.RepeatWrapping; if (n) c(this.THREE, o); } return o; };
e.prototype._malha = function (m) {
var n = this.THREE, o = this.d.malha, p = o.v, q = new Int16Array(m, o.p, p * 4), r = new Int8Array(m, o.n, p * 4), s = new Uint8Array(m, o.so, p * 2), t = new Float32Array(p * 3), u = new Float32Array(p * 3), v = new Float32Array(p * 2), w = new n.BufferGeometry(), x = this, y, z; for (y = 0; y < p; y++) { for (z = 0; z < 3; z++) { t[y * 3 + z] = q[y * 4 + z] / 1e4; u[y * 3 + z] = r[y * 4 + z] / 127; } v[y * 2] = s[y * 2]; v[y * 2 + 1] = s[y * 2 + 1] / 255; }
w.setAttribute("position", new n.BufferAttribute(t, 3)); w.setAttribute("normal", new n.BufferAttribute(u, 3)); w.setAttribute("uv", new n.BufferAttribute(new Float32Array(m, o.uv, p * 2), 2)); w.setAttribute("solto", new n.BufferAttribute(v, 2));
w.setAttribute("skinIndex", new n.BufferAttribute(new Uint8Array(m, o.o, p * 4), 4)); w.setAttribute("skinWeight", new n.BufferAttribute(new Uint8Array(m, o.w, p * 4), 4, true)); w.setIndex(new n.BufferAttribute(new Uint16Array(m, o.ix, o.i), 1));
function A(D, E) { D.onBeforeCompile = function (F) { F.uniforms.lagPano = { value: x.lag }; F.vertexShader = F.vertexShader.replace("#include <common>", "#include <common>\nattribute vec2 solto; uniform vec3 lagPano[6];").replace("#include <skinning_vertex>", "#include <skinning_vertex>\n transformed += lagPano[int(solto.x + 0.5)] * solto.y;"); if (E) F.fragmentShader = F.fragmentShader.replace("#include <lights_physical_fragment>", d(n)); }; D.customProgramCacheKey = function () { return E ? "pano-rosto" : "pano"; }; return D; }
var B = o.grupos.map(function (D, E) {
w.addGroup(D.a, D.n, E);
if (D.t === "head") return A(new n.MeshPhysicalMaterial({ map: x.tex("rosto", 1), normalMap: x.tex("rosto_n"), roughness: 0.5, specularIntensity: 0.5, specularIntensityMap: x.tex("rosto_s"), sheen: 0.22, sheenRoughness: 0.55, sheenColor: new n.Color("#c8684a"), envMapIntensity: 0.8 }), true);
if (D.t === "opacity") return A(new n.MeshStandardMaterial({ map: x.tex("fios", 1), alphaTest: 0.3, side: n.DoubleSide, roughness: 0.88, envMapIntensity: 0.4 }));
if (D.t === "helmet") return A(new n.MeshPhysicalMaterial({ map: x.tex("capacete", 1), roughness: 0.35, clearcoat: 0.3 }));
return A(new n.MeshStandardMaterial({ map: x.tex("corpo", 1), normalMap: x.tex("corpo_n"), roughness: 0.82, envMapIntensity: 0.85 }));
});
var C = this.malha = new n.SkinnedMesh(w, B); C.bindMode = "detached"; C.bind(this.sk, new n.Matrix4()); C.frustumCulled = false; C.castShadow = C.receiveShadow = true; C.name = "pessoa"; C.raycast = function () {}; C.customDepthMaterial = A(new n.MeshDepthMaterial({ depthPacking: n.RGBADepthPacking })); this.grupo.add(C);
};
e.prototype.aplica = function (m, n, o) {
var p = this.b.nb, q = this.A || (this.A = new Float64Array(p * 12)), r; if (n === undefined || n >= 1 || !this.B) q.set(m); else for (r = 0; r < p * 12; r++) q[r] = this.B[r] + (m[r] - this.B[r]) * n;
for (r = 0; r < p; r++) { var s = r * 12; this.ossos[r].matrixWorld.set(q[s], q[s + 1], q[s + 2], q[s + 3], q[s + 4], q[s + 5], q[s + 6], q[s + 7], q[s + 8], q[s + 9], q[s + 10], q[s + 11], 0, 0, 0, 1); }
this._pano(o || 0);
};
e.prototype._pano = function (m) {
var n = this, o = this.A; b.forEach(function (p, q) {
var r = n.b.ix[p.o], s = r * 12, t = n.b.W0[r], u = [0, 1, 2].map(function (E) { return o[s + E * 4] * t[0] + o[s + E * 4 + 1] * t[1] + o[s + E * 4 + 2] * t[2] + o[s + E * 4 + 3]; }), v = n.mola[q], w = n.lag[q];
if (!v.p || Math.abs(v.p[0] - u[0]) + Math.abs(v.p[1] - u[1]) + Math.abs(v.p[2] - u[2]) > 0.6) { v.p = u; v.v = [0, 0, 0]; w.set(0, 0, 0); v.a = u; return; } var x = Math.max(1, Math.ceil(m / 0.008)), y = m / x, z, A; if (!m) return;
for (A = 1; A <= x; A++) for (z = 0; z < 3; z++) { var B = v.a[z] + (u[z] - v.a[z]) * A / x, C = (u[z] - v.a[z]) / m; v.v[z] += ((B - v.p[z]) * p.k + (C - v.v[z]) * p.a) * y; v.p[z] += v.v[z] * y; }
v.a = u; w.set(v.p[0] - u[0], (v.p[1] - u[1]) * 0.5, v.p[2] - u[2]); var D = w.length(); if (D > 1e-6) w.multiplyScalar(p.m * Math.tanh(D / p.m) / D);
});
};
e.prototype.guarda = function () { if (this.A) this.B = this.A.slice(); };
e.prototype.solta = function () { var m = this; this.malha.geometry.dispose(); this.malha.material.forEach(function (n) { n.dispose(); }); this.malha.customDepthMaterial.dispose(); Object.keys(this.cache).forEach(function (n) { m.cache[n].dispose(); }); this.sk.dispose(); if (this.grupo.parent) this.grupo.parent.remove(this.grupo); };
var f = {};
function g(m, n) { return fetch(m).then(function (o) { if (!o.ok) throw new Error(m + ": " + o.status); return n ? o.arrayBuffer() : o.json(); }); }
function h(m) { return g(m + "lista.json"); }
function i(m, n, o, p) {
var q = o.charAt(0), r = n + q; if (!f[r]) { f[r] = Promise.all([g(n + "mov_" + q + ".json"), g(n + "mov_" + q + ".bin", 1)]).then(function (s) { return new a.BimPessoaAtor.Clipes(s[0], s[1]); }); f[r].catch(function () { delete f[r]; }); }
Promise.all([g(n + o + ".json").then(function (s) { return s.de ? g(n + s.de + ".json").then(function (t) { t.pinta = s.pinta; return t; }) : s; }).then(function (s) { return g(n + s.id + ".bin", 1).then(function (t) { return [s, t]; }); }), f[r]]).then(function (s) { return [s[0][0], s[0][1], s[1]]; }).then(function (s) { p(null, new e(m, s[0], s[1], s[2], n)); }).catch(function (s) { p(s); });
}
function j(m, n, o) {
var p = 26, q = 10, r = Math.max(0.03, n[1] - o), s = new m.CylinderGeometry(1, 1, 1, q, p, true), t = s.attributes.position, u = t.count, v = t.array.slice(), w = new m.MeshStandardMaterial({ color: "#dcecf3", roughness: 0.04, metalness: 0, transparent: true, opacity: 0.5, envMapIntensity: 1.8, side: m.DoubleSide, depthWrite: false }), x = new m.Mesh(s, w), y = new m.Group(), z = 0, A = 0, B = 0, C = [], D;
var E = 22, F = new m.InstancedMesh(new m.SphereGeometry(1, 6, 5), new m.MeshStandardMaterial({ color: "#e6f3f8", roughness: 0.05, transparent: true, opacity: 0.75, envMapIntensity: 1.6, depthWrite: false }), E), G = new m.Matrix4(); y.add(F);
function H() { for (var K = 0; K < E; K++) { var L = 0.2 + 0.12 * ((K * 7) % 5) / 5, M = z / L + K * 0.37, N = Math.floor(M), O = (M - N) * L, P = Math.sin((K + 1) * 12.9898 + N * 78.233) * 43758.5453, Q = P - Math.floor(P), R = Math.sin((K + 1) * 39.3468 + N * 11.135) * 24634.6345, S = R - Math.floor(R), T = 6.2832 * Q, U = 0.1 + 0.22 * S, V = 9.81 * L / 2 * (0.75 + 0.5 * Q), W = B > 0.9 ? (0.0011 + 0.0014 * S) * A : 0; G.makeScale(W, W, W); G.setPosition(Math.cos(T) * U * O, -r + 0.003 + Math.max(0, V * O - 4.905 * O * O), Math.sin(T) * U * O); F.setMatrixAt(K, G); } F.instanceMatrix.needsUpdate = true; }
for (D = 0; D < 3; D++) { var I = new m.Mesh(new m.RingGeometry(0.72, 1, 28), new m.MeshBasicMaterial({ color: "#eef7fb", transparent: true, opacity: 0, depthWrite: false })); I.rotation.x = -Math.PI / 2; I.position.y = -r + 0.004 + D * 0.0006; C.push(I); y.add(I); } y.add(x); y.position.set(n[0], n[1], n[2]); y.traverse(function (K) { K.raycast = function () {}; K.frustumCulled = false; }); y.name = "pessoa-agua";
function J(K) {
z += K || 0; B += ((A > 0 ? 1 : 0) - B) * Math.min(1, (K || 0) * (A > 0 ? 7 : 9)); y.visible = B > 0.02; if (!y.visible) return; var L = t.array, M = 0.0034 + 0.0036 * A;
for (var N = 0; N < u; N++) { var O = 0.5 - v[N * 3 + 1], P = O * r * Math.min(1, B * 1.05), Q = 1 + 0.1 * Math.sin(O * 34 - z * 30) + 0.07 * Math.sin(O * 71 - z * 47 + v[N * 3] * 2), R = M * (1.12 - 0.42 * Math.sqrt(O)) * Q; L[N * 3] = v[N * 3] * R + 0.0007 * Math.sin(O * 20 - z * 21); L[N * 3 + 1] = -P; L[N * 3 + 2] = v[N * 3 + 2] * R; }
t.needsUpdate = true; s.computeVertexNormals(); H(); C.forEach(function (S, T) { var U = (z * 1.5 + T / 3) % 1; S.scale.setScalar(0.008 + 0.045 * U); S.material.opacity = B > 0.9 ? 0.4 * (1 - U) * A : 0; });
}
return { grupo: y, abre: function (K) { A = K; }, anda: J, solta: function () { s.dispose(); w.dispose(); F.geometry.dispose(); F.material.dispose(); F.dispose(); C.forEach(function (K) { K.geometry.dispose(); K.material.dispose(); }); } };
}
function k(m) {
var n = new m.Group(), o = [], p, q = 0; for (p = 0; p < 4; p++) { var r = new m.Mesh(new m.RingGeometry(0.9, 1, 48), new m.MeshBasicMaterial({ color: "#f2fbff", transparent: true, opacity: 0, depthWrite: false })); r.rotation.x = -Math.PI / 2; r.raycast = function () {}; r.renderOrder = 3; r.userData.f = p / 4; o.push(r); n.add(r); } n.name = "pessoa-ondas";
return { grupo: n, anda: function (s, t, u, v, w) { q += s * (0.35 + 0.35 * w); o.forEach(function (x) { var y = (q + x.userData.f) % 1; if (y < (x.userData.u === undefined ? 2 : x.userData.u)) x.position.set(t, u, v); x.userData.u = y; x.scale.setScalar(0.22 + 1.1 * y); x.material.opacity = 0.34 * (1 - y) * (1 - y) * (0.45 + 0.55 * w); }); }, solta: function () { o.forEach(function (s) { s.geometry.dispose(); s.material.dispose(); }); } };
}
var l = { Pessoa3D: e, carrega: i, agua: j, ondas: k, brilho: d, lista: h, MOLAS: b }; a.BimPessoa3D = l; if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
