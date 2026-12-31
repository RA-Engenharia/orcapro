/*RA:9766b151ef2648fe3a4bc0cc4e79922f:3557b1ce89f2252dcd4bea4d5d63648a*/
(function (a) {
"use strict";
function b(l, m) { return typeof l === "number" && isFinite(l) ? l : m; }
function c(l) { return Array.isArray(l) ? l : []; }
var d = { triangulos: 2000000 };
var e = { andaime: 1, Massa_kg: 1, pronta: 1, Inclinacao_rad: 1 };
function f(l) { var m = {}; Object.keys(l.inst || {}).forEach(function (n) { if (!e[n]) m[n] = l.inst[n]; }); return m; }
function g(l, m) {
var n = Object.keys(l.inst || {}).filter(function (o) { return !e[o]; }).sort();
return l.famId + "|" + (l.tipoId || "") + "|" + m + "|" + n.map(function (o) { return o + "=" + JSON.stringify(l.inst[o]); }).join(",");
}
function h(l, m, n) {
var o = {}, p = [], q = 0, r = 0, s = [];
c(l).forEach(function (u) {
var v = g(u, n), w = o[v];
if (!w) {
var x = {}; Object.keys(u.inst || {}).forEach(function (z) { if (!e[z]) x[z] = u.inst[z]; });
x.Nivel_detalhe = n;
var y = m(u.famId, u.tipoId, x);
if (!(y && y.ok && c(y.solidos).length)) { s.push(u.id); return; }
w = o[v] = { chave: v, famId: u.famId, tipoId: u.tipoId, av: y, itens: [], tri: 0 };
w.tri = y.solidos.reduce(function (z, A) { return z + c(A.f).length / 3; }, 0); p.push(v);
}
w.itens.push(u);
});
var t = p.map(function (u) { var v = o[u]; q += v.tri * v.itens.length; r += v.av.solidos.length; return v; });
return { grupos: t, nTri: Math.round(q), nMalhas: r, nInstancias: c(l).length - s.length, semForma: s };
}
function i(l, m, n) {
n = n || {};
var o = [], p = 0, q = 0, r = new l.Quaternion(), s = new l.Euler(0, 0, 0), t = new l.Vector3(), u = new l.Vector3(1, 1, 1), v = new l.Matrix4();
m.grupos.forEach(function (w) {
var x = w.itens.length, y = [];
w.av.solidos.forEach(function (F) {
var G = new l.BufferGeometry();
G.setAttribute("position", new l.Float32BufferAttribute(F.v, 3)); G.setIndex(F.f); G.computeVertexNormals();
var H = n.uv ? n.uv(F.material) : null; if (H) G.setAttribute("uv", new l.Float32BufferAttribute(H(F.v), 2));
var I = new l.InstancedMesh(G, n.mat ? n.mat(F.material) : new l.MeshStandardMaterial(), x);
w.itens.forEach(function (J, K) { s.set(b(J.inst && J.inst.Inclinacao_rad, 0), b(J.rotY, 0), 0, "YXZ"); r.setFromEuler(s); t.set(b(J.x, 0), b(J.y, 0), b(J.z, 0)); v.compose(t, r, u); I.setMatrixAt(K, v); });
I.instanceMatrix.needsUpdate = true; I.frustumCulled = false;
I.userData.instForma = w.itens.length ? f(w.itens[0]) : {}; I.userData.instIds = w.itens.map(function (J) { return J.id; });
I.userData.andaime3d = true; I.userData.sem2d = true; I.userData.instFam = true; I.userData.famId = w.famId;
o.push(I); p++; q += (F.f.length / 3) * x; y.push(I);
});
if (w.av.simboloPlanta && n.planta) {
var z = n.planta(w.av.simboloPlanta), A = [], B = Infinity, C = -Infinity;
w.itens.forEach(function (F) {
var G = Math.cos(b(F.rotY, 0)), H = Math.sin(b(F.rotY, 0));
for (var I = 0; I + 3 < z.length; I += 4) A.push(F.x + z[I] * G + z[I + 1] * H, F.z - z[I] * H + z[I + 1] * G, F.x + z[I + 2] * G + z[I + 3] * H, F.z - z[I + 2] * H + z[I + 3] * G);
var J = w.av.caixa; B = Math.min(B, F.y + (J ? J.y0 : 0)); C = Math.max(C, F.y + (J ? J.y1 : 1));
});
var D = new l.BufferGeometry(); D.setAttribute("position", new l.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3));
var E = new l.Mesh(D, new l.MeshBasicMaterial()); E.visible = false; E.frustumCulled = false;
E.userData.mobSem2d = true; E.userData.mobPlanta = A; E.userData.mobFaixaY = [B, C]; E.userData.andaime3d = true; E.userData.instFam = true; E.userData.tipo = "IFCBUILDINGELEMENTPROXY";
o.push(E);
}
});
return { objetos: o, malhas: p, instancias: m.nInstancias, triangulos: Math.round(q) };
}
function j(l) {
var m = [], n = null;
function o(s) { try { return l.nivel ? l.nivel(s) : "alto"; } catch (t) { return "alto"; } }
function p() { m = []; }
function q(s, t, u) {
if (!s || !t) return false;
m.push({ id: s.id, famId: s.famId, tipoId: s.tipoId, inst: s.inst || {}, x: s.x, y: s.y, z: s.z, rotY: s.rotY || 0, fam: u });
return true;
}
function r(s) {
if (!m.length) { n = null; return null; }
var t = o(m[0].fam), u = h(m, l.famAval, t), v = false;
if (t === "alto" && u.nTri > d.triangulos) { u = h(m, l.famAval, "medio"); v = true; t = "medio"; }
var w = i(l.THREE, u, { mat: l.famMat, planta: l.planta, uv: l.uv });
w.objetos.forEach(function (x) { x.userData.instNivel = t; if (l.registrar) l.registrar(x, s); else s.grupo.add(x); });
n = { nivel: t, adaptouAoTeto: v, tipos: u.grupos.length, malhas: w.malhas, instancias: w.instancias, triangulos: w.triangulos, semForma: u.semForma.length };
m = [];
return n;
}
return { ini: p, coletar: q, fim: r, resumo: function () { return n; } };
}
var k = { TETO: d, agrupar: h, montar: i, montar3d: j, chaveDe: g };
a.Andaime3D = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
