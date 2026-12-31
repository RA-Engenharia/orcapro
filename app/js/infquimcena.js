/*RA:d00294913f83184e59c9d4f8bf77f425:4f5c3e322165413b46403160cf92394b*/
(function (a) {
"use strict";
var b = {
acumulo: [[0, [253, 230, 138]], [0.5, [245, 158, 11]], [1, [120, 53, 15]]],
erosao: [[0, [254, 226, 226]], [0.4, [248, 113, 113]], [0.75, [185, 28, 28]], [1, [69, 10, 10]]]
};
function c(g, h) {
var i = b[g] || b.acumulo; if (h < 0) h = 0; if (h > 1) h = 1;
for (var j = 1; j < i.length; j++) if (h <= i[j][0]) { var k = i[j - 1], l = i[j], m = (h - k[0]) / (l[0] - k[0]); return [(k[1][0] + (l[1][0] - k[1][0]) * m) / 255, (k[1][1] + (l[1][1] - k[1][1]) * m) / 255, (k[1][2] + (l[1][2] - k[1][2]) * m) / 255]; }
var n = i[i.length - 1][1]; return [n[0] / 255, n[1] / 255, n[2] / 255];
}
function d(g, h) { var i = 0, j; for (j = 0; j < h.length; j++) if (g.ativo[j] && h[j] > i) i = h[j]; return i > 0 ? i : 1; }
function e(g, h, i, j) {
j = j || {};
var k = g && g.THREE, l = g && g.scene;
if (!k || !l) return { ok: false, motivo: "A cena 3D do BIM não está aberta." };
if (!h || !h.nx || !h.zb || !i) return { ok: false, motivo: "Sem grade ou sem campo para pintar." };
var m = h.nx, n = h.nz, o = m * n, p = h.dx, q, r, s, t = new Float32Array(o * 3), u = new Float32Array(o * 3), v = new Float32Array(o), w = [];
for (r = 0; r < n; r++) for (q = 0; q < m; q++) { s = r * m + q; t[3 * s] = h.x0 + (q + 0.5) * p; t[3 * s + 1] = h.zb[s] + 0.06; t[3 * s + 2] = h.z0 + (r + 0.5) * p; }
for (r = 0; r < n - 1; r++) for (q = 0; q < m - 1; q++) { var x = r * m + q, y = x + 1, z = x + m, A = z + 1; if (h.ativo[x] && h.ativo[y] && h.ativo[z] && h.ativo[A]) w.push(x, z, y, y, z, A); }
if (!w.length) return { ok: false, motivo: "A grade não tem células ativas vizinhas." };
var B = new k.BufferGeometry(), C = new k.BufferAttribute(v, 1);
B.setAttribute("position", new k.BufferAttribute(t, 3)); B.setAttribute("aV", C); B.setAttribute("aC", new k.BufferAttribute(u, 3)); B.setIndex(new k.BufferAttribute(new Uint32Array(w), 1));
var D = new k.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
vertexShader: "attribute float aV;attribute vec3 aC;varying float vV;varying vec3 vC;void main(){vV=aV;vC=aC;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
fragmentShader: "varying float vV;varying vec3 vC;void main(){if(vV<=0.0)discard;gl_FragColor=vec4(vC,0.86);}" });
D.name = "infquim-calor";
var E = new k.Mesh(B, D); E.name = "infquim-calor"; E.frustumCulled = false; E.renderOrder = 22; E.raycast = function () {}; E.userData.infQuim = true;
var F = new k.Group(); F.name = "infquim-cena"; F.add(E); l.add(F);
var G = { ok: true, grupo: F, malha: E, info: { tris: w.length / 3, max: 1, rampa: j.rampa || "acumulo" } }, H = true;
G.setCampo = function (I, J) {
if (!H) return; var K = J > 0 ? J : d(h, I); G.info.max = K;
for (var L = 0; L < o; L++) { var M = h.ativo[L] ? I[L] : 0, N = M > 0 ? c(G.info.rampa, M / K) : [0, 0, 0]; v[L] = M > 0 ? 1 : 0; u[3 * L] = N[0]; u[3 * L + 1] = N[1]; u[3 * L + 2] = N[2]; }
C.needsUpdate = true; B.getAttribute("aC").needsUpdate = true;
};
G.destruir = function () { if (!H) return; H = false; try { l.remove(F); B.dispose(); D.dispose(); } catch (I) {} };
G.setCampo(i, j.max);
return G;
}
var f = { ligar: e, cor: c, RAMPAS: b };
a.InfQuimCena = f;
if (typeof module !== "undefined" && module.exports) module.exports = f;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
