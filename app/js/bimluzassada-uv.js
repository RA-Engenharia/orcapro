/*RA:0621536504261a2044a13c45f2203d29:d3233cf4f5007ce24ffcbefbdd979ee7*/
'use strict';
var BASE = new URL('../bim/vendor/jsm/xatlas/', self.location.href).href;
importScripts(BASE + 'xatlas.js');
var modPromessa = null, progresso = 0;
function modulo() {
if (!modPromessa) {
modPromessa = createXAtlasModule({
locateFile: function (a) { return BASE + a; },
onAtlasProgress: function (a, b) { progresso = b; },
print: function () {}, printErr: function (a) { try { console.warn('xatlas:', a); } catch (b) {} }
});
}
return modPromessa;
}
var CHART = { fixWinding: false, maxBoundaryLength: 0, maxChartArea: 0, maxCost: 2, maxIterations: 1, normalDeviationWeight: 2,
normalSeamWeight: 4, roundnessWeight: 0.009999999776482582, straightnessWeight: 6, textureSeamWeight: 0.5, useInputMeshUvs: false };
function pack(a, b) {
return { bilinear: true, blockAlign: false, bruteForce: false, createImage: false, maxChartSize: 0, padding: b,
resolution: 0, rotateCharts: true, rotateChartsToAxis: true, texelsPerUnit: a };
}
function fatiar(a) {
var b = a.idx, c = a.pos, d = a.escala || 1, e = [], f = new Int32Array(c.length / 3).fill(-1);
var g = 0;
while (g < b.length) {
var h = [], i = [], j = [];
for (; g < b.length; g += 3) {
var k = 0;
for (var l = 0; l < 3; l++) if (f[b[g + l]] < 0) k++;
if (h.length + k > 65000) break;
for (var m = 0; m < 3; m++) { var n = b[g + m]; if (f[n] < 0) { f[n] = h.length; h.push(n); j.push(n); } i.push(f[n]); }
}
var o = new Float32Array(h.length * 3);
for (var p = 0; p < h.length; p++) { var q = h[p] * 3; o[p * 3] = c[q] * d; o[p * 3 + 1] = c[q + 1] * d; o[p * 3 + 2] = c[q + 2] * d; }
e.push({ origem: Uint32Array.from(h), pos: o, idx: Uint16Array.from(i) });
for (var r = 0; r < j.length; r++) f[j[r]] = -1;
}
return e;
}
function gerar(a, b, c, d) {
a.createAtlas();
b.forEach(function (e) {
var f = a.createMesh(e.pos.length / 3, e.idx.length, false, false);
a.HEAPU16.set(e.idx, f.indexOffset / 2);
a.HEAPF32.set(e.pos, f.positionOffset / 4);
var g = a.addMesh();
if (g !== 0) throw new Error('xatlas addMesh: erro ' + g);
e.meshId = f.meshId;
});
a.generateAtlas(CHART, pack(c, d));
return a.getAtlas();
}
self.onmessage = function (a) {
var b = a.data;
if (b.cmd !== 'uv') return;
var c = performance.now();
modulo().then(function (d) {
var e = [];
b.malhas.forEach(function (o) { fatiar(o).forEach(function (p) { p.malha = o.id; e.push(p); }); });
var f = 0;
e.forEach(function (o) {
var p = o.pos, q = o.idx;
for (var r = 0; r < q.length; r += 3) {
var s = q[r] * 3, t = q[r + 1] * 3, u = q[r + 2] * 3;
var v = p[t] - p[s], w = p[t + 1] - p[s + 1], x = p[t + 2] - p[s + 2], y = p[u] - p[s], z = p[u + 1] - p[s + 1], A = p[u + 2] - p[s + 2];
var B = w * A - x * z, C = x * y - v * A, D = v * z - w * y; f += Math.sqrt(B * B + C * C + D * D) / 2;
}
});
var g = Math.min(1 / b.texel, Math.sqrt(b.maxTexels * 0.6 / Math.max(1e-6, f)));
var h = null, i = 0;
for (; i < 12; i++) {
h = gerar(d, e, g, b.padding || 2);
var j = h.width, k = h.height;
if (h.atlasCount <= 1 && j * k <= b.maxTexels * 1.02 && Math.max(j, k) <= 8192) break;
d.destroyAtlas();
g *= Math.min(h.atlasCount > 1 ? 0.8 : 0.92, Math.sqrt(b.maxTexels / (j * k)) * 0.95, 8192 / Math.max(j, k) * 0.95);
h = null;
}
if (!h) throw new Error('xatlas: o atlas não coube no teto (' + b.maxTexels + ' texels)');
var l = {};
e.forEach(function (o) {
var p = d.getMeshData(o.meshId), q = p.newVertexCount, r = p.newIndexCount;
var s = new Uint32Array(d.HEAPU32.buffer, p.indexOffset, r).slice();
var t = new Uint32Array(d.HEAPU32.buffer, p.originalIndexOffset, q).slice();
var u = new Float32Array(d.HEAPF32.buffer, p.uvOffset, q * 2).slice();
d.destroyMeshData(p); try { p.subMeshes.delete(); } catch (w) { }
for (var v = 0; v < q; v++) t[v] = o.origem[t[v]];
(l[o.malha] = l[o.malha] || []).push({ xref: t, idx: s, uv: u });
});
d.destroyAtlas();
var m = [], n = [];
b.malhas.forEach(function (o) {
var p = l[o.id] || [], q = 0, r = 0;
p.forEach(function (x) { q += x.xref.length; r += x.idx.length; });
var s = new Uint32Array(q), t = new Uint32Array(r), u = new Float32Array(q * 2), v = 0, w = 0;
p.forEach(function (x) {
s.set(x.xref, v); u.set(x.uv, v * 2);
for (var y = 0; y < x.idx.length; y++) t[w + y] = x.idx[y] + v;
v += x.xref.length; w += x.idx.length;
});
m.push({ id: o.id, xref: s, idx: t, uv: u }); n.push(s.buffer, t.buffer, u.buffer);
});
self.postMessage({ cmd: 'uv', malhas: m, largura: h.width, altura: h.height, tpu: g, tentativas: i + 1, area: f, ms: Math.round(performance.now() - c) }, n);
}).catch(function (d) { self.postMessage({ cmd: 'erro', erro: String(d && d.stack || d) }); });
};
