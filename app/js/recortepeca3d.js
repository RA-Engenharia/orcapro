/*RA:c882cd7217abedbcbbd7c7e232a17444:14ed721094511c6f7880f5a9578ff8fd*/
(function (a) {
"use strict";
function b(h, i) { var j = +h; return h != null && h !== "" && isFinite(j) ? j : i; }
function c(h) { return h === true || h === 1 || h === "1" || h === "sim" || h === "true"; }
function d(h) { var i = h && h.inst || {}; return !!h && h.famId === "ele-quadro" && i.Frente !== undefined && !c(i.Frente); }
function e(h) {
if (!h || String(h.Instalacao) === "sobrepor") return null;
var i = b(h.Largura, 0) / 2 - 0.005, j = b(h.Altura, 0) / 2 - 0.005, k = b(h.Altura_montagem, 1.5), l = b(h.Profundidade, 0.1); if (!(i > 0.02 && j > 0.02)) return null;
return { x0: -i, x1: i, y0: k - j, y1: k + j, z0: -0.002, z1: l + 0.06 };
}
function f(h) {
var i = h.THREE, j = { chave: "", alvo: null, planos: null, postos: [], malhas: [], ligou: false, ultimo: null };
function k(s) { if (s.m.clippingPlanes === j.planos || s.m.clippingPlanes === s.meu) { s.m.clippingPlanes = s.pl; s.m.clipIntersection = s.ci; s.m.clipShadows = s.cs; s.m.needsUpdate = true; } }
function l() {
if (!j.postos.length && !j.planos) return; j.postos.forEach(k); j.postos = []; j.malhas = []; j.planos = null; j.alvo = null; j.chave = "";
if (j.ligou) { j.ligou = false; if (!(h.clipEmUso && h.clipEmUso())) h.renderer().localClippingEnabled = false; } h.sujar();
}
function m() { var s = ""; h.modelos().forEach(function (t) { if (t.grupo) s += t.grupo.uuid + ":" + t.grupo.children.length + (t._agreg ? "a" : "") + (t.grupo.visible === false ? "x" : "") + "|"; }); return s; }
function n() {
var s = h.familias().filter(d), t; if (!s.length) { j.ultimo = null; return null; }
if (j.ultimo && j.antes) t = s.filter(function (v) { return j.antes.indexOf(String(v.id)) < 0; })[0]; j.antes = s.map(function (v) { return String(v.id); });
var u = t || s.filter(function (v) { return String(v.id) === j.ultimo; })[0] || s[s.length - 1]; j.ultimo = String(u.id); return u;
}
function o(s, t) { for (; s; s = s.parent) if (s.userData && s.userData.expressID != null) return String(s.userData.expressID) === t; return false; }
function p(s, t) {
var u = a.VaoPrevia3d, v = h.modelo, w = { x: b(s.x, 0), y: b(s.y, 0), z: b(s.z, 0), rotY: b(s.rotY, 0) }, x = [], y = new i.Box3(), z, A = new i.Vector3(), B = Math.cos(w.rotY), C = Math.sin(w.rotY), D = new i.Box3(), E = String(s.id);
v.updateMatrixWorld(); j.planos = u.planos(w, t).map(function (I) { return new i.Plane(new i.Vector3(I[0], I[1], I[2]), I[3]).applyMatrix4(v.matrixWorld); });
for (z = 0; z < 8; z++) { var F = z & 1 ? t.x1 : t.x0, G = z & 2 ? t.y1 : t.y0, H = z & 4 ? t.z1 : t.z0; y.expandByPoint(A.set(w.x + F * B + H * C, w.y + G, w.z - F * C + H * B).applyMatrix4(v.matrixWorld)); }
j.malhas = [];
v.traverse(function (I) {
if (!(I.isMesh || I.isLine) || !I.geometry || !I.material) return;
if (o(I, E)) { [].concat(I.material).forEach(function (J) { if (x.indexOf(J) < 0) x.push(J); }); return; }
if (!I.isInstancedMesh) { if (!I.geometry.boundingBox) I.geometry.computeBoundingBox(); if (!I.geometry.boundingBox) return; D.copy(I.geometry.boundingBox).applyMatrix4(I.matrixWorld); if (!D.intersectsBox(y)) return; }
j.malhas.push(I);
});
j.meus = x;
}
function q() {
var s = 0; j.malhas.concat(h.extras ? h.extras() : []).forEach(function (t) { [].concat(t.material).forEach(function (u) {
if (!u || u.clippingPlanes === j.planos || j.meus.indexOf(u) >= 0 || u.isShaderMaterial && !u.clipping) return;
if (u.clippingPlanes && u.clippingPlanes.length) return;
j.postos.push({ m: u, pl: u.clippingPlanes || null, ci: !!u.clipIntersection, cs: !!u.clipShadows, meu: j.planos }); u.clippingPlanes = j.planos; u.clipIntersection = true; u.clipShadows = true; u.needsUpdate = true; s++;
}); });
if (s) h.sujar();
}
function r() {
if (h.bloqueado && h.bloqueado()) { if (j.planos) l(); return false; }
var s = m(), t, u, v, w;
if (s !== j.chave) {
j.postos.forEach(k); j.postos = []; t = n(); try { u = t && h.avaliar(t); } catch (x) { u = null; } v = u && a.VaoPrevia3d ? e(u) : null;
if (!v) { l(); j.chave = s; return false; }
j.alvo = String(t.id); p(t, v); j.chave = s;
}
if (!j.planos) return false; w = h.renderer(); if (!w.localClippingEnabled) { w.localClippingEnabled = true; j.ligou = true; }
q(); return true;
}
return { atualizar: r, soltar: l, estado: function () { return { alvo: j.alvo, materiais: j.postos.length, malhas: j.malhas.length }; } };
}
var g = { aberto: d, caixaDe: e, montar: f };
a.RecortePeca3d = g;
if (typeof module !== "undefined" && module.exports) module.exports = g;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
