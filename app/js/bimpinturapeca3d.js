/*RA:d8393f777da131064d2786ae1eec7d57:92dca1652cb0a0214cb57293c48a286a*/
(function (a) {
"use strict";
var b = {};
function c() { return a.BimPinturaPeca || null; }
function d(j, k, l) {
var m = new j.DataTexture(k, l, l, j.RGBAFormat, j.UnsignedByteType);
m.wrapS = m.wrapT = j.RepeatWrapping; m.magFilter = j.LinearFilter; m.minFilter = j.LinearMipmapLinearFilter; m.generateMipmaps = true; m.anisotropy = 8; m.needsUpdate = true; return m;
}
function e(j, k) {
if (!k) return null; if (b[k]) return b[k];
var l = c() ? c().pele(k, 1024) : null; if (!l) return null;
return (b[k] = { normal: d(j, l.normal, l.N), rug: d(j, l.rug, l.N) });
}
function f(j, k) {
var l = parseInt(k.cor.slice(1), 16), m = [l >> 16 & 255, l >> 8 & 255, l & 255].map(function (o) { o /= 255; return o <= 0.04045 ? o / 12.92 : Math.pow((o + 0.055) / 1.055, 2.4); });
var n = new j.MeshPhysicalMaterial({ roughness: k.rug, metalness: 0, clearcoat: k.cc, clearcoatRoughness: k.ccr, side: j.DoubleSide }); n.color.setRGB(m[0], m[1], m[2]);
n.userData.corLin = n.color.clone(); return n;
}
function g(j, k, l, m) {
var n = e(j, l.pele), o = l.peleForca || 0;
if (l.veio && m) {
k.color.setRGB(l.tom[0], l.tom[1], l.tom[2]); k.metalness = 0;
if (k.normalScale) k.normalScale.set(l.relevo, l.relevo);
k.roughness = k.roughnessMap ? Math.min(1, l.rug * 1.45) : l.rug;
if (n && k.clearcoat > 0) { k.clearcoatNormalMap = n.normal; k.clearcoatNormalScale.set(o, o); k.clearcoatRoughnessMap = n.rug; }
} else if (n) {
k.map = null; k.normalMap = n.normal; k.normalScale.set(o, o); k.roughnessMap = n.rug; k.roughness = Math.min(1, l.rug * 1.15); k.metalness = 0;
if (k.clearcoat > 0) { k.clearcoatNormalMap = n.normal; k.clearcoatNormalScale.set(o * 0.7, o * 0.7); k.clearcoatRoughnessMap = n.rug; }
if (k.userData.corLin) k.color.copy(k.userData.corLin);
}
k.needsUpdate = true; return true;
}
function h(j) { if (j && j.clearcoatNormalMap !== undefined) { j.clearcoatNormalMap = null; j.clearcoatRoughnessMap = null; } }
var i = { material: f, vestir: g, despir: h, pele: e };
if (typeof module !== "undefined" && module.exports) module.exports = i;
a.BimPinturaPeca3D = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
