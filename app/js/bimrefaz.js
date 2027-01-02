/*RA:525bf3514b5c881035bc1212a8075647:a3455f47eac014637131797a37677c4e*/
(function (a) {
"use strict";
function b(l, m) {
return !(l.x0 > m.x1 || l.x1 < m.x0 || l.z0 > m.z1 || l.z1 < m.z0 || l.y0 > m.y1 || l.y1 < m.y0);
}
function c(l, m) {
var n = {}, o = [], p = {}, q, r, s, t, u;
for (q in m) { r = l[q]; s = m[q]; if (!r || r.s !== s.s) { n[q] = 1; p[q] = 1; if (s.f) o.push(s.f); if (r && r.f) o.push(r.f); } }
for (q in l) if (!m[q]) { p[q] = 1; if (l[q].f) o.push(l[q].f); }
for (q in m) {
if (n[q]) continue; s = m[q];
if (s.com) for (u = 0; u < s.com.length; u++) if (p[s.com[u]]) { n[q] = 1; break; }
if (n[q] || !s.f) continue;
for (t = 0; t < o.length; t++) if (b(o[t], s.f)) { n[q] = 1; break; }
}
return n;
}
function d(l) {
var m = l && l.uniao, n = []; if (!m) return n;
[m.juntas, m.abut].forEach(function (o) { if (Array.isArray(o)) o.forEach(function (p) { if (p && p.com != null) n.push(String(p.com)); }); });
return n;
}
function e(l) { var m = {}, n; for (n in l) m[n] = l[n]; return m; }
function f(l) { var m = l.attributes.position, n = l.attributes.normal; return (m ? m.version | 0 : 0) * 65536 + (n ? n.version | 0 : 0); }
function g(l) {
var m = l.geometry;
return { m: l, g: m, v: f(m), mat: l.material, ud: e(l.userData), p: l.position.clone(), q: l.quaternion.clone(), e: l.scale.clone(), vis: l.visible,
ro: l.renderOrder, cs: l.castShadow, rs: l.receiveShadow, fc: l.frustumCulled, k: l.children.length ? l.children.slice() : null,
t: (m.index ? m.index.count : m.attributes.position.count) / 3 };
}
function h(l, m) { return l.m.parent === m && f(l.g) === l.v; }
function i(l) {
var m = l.m, n; m.geometry = l.g; m.material = l.mat; m.userData = e(l.ud);
if (!m.position.equals(l.p)) m.position.copy(l.p); if (!m.quaternion.equals(l.q)) m.quaternion.copy(l.q); if (!m.scale.equals(l.e)) m.scale.copy(l.e);
m.visible = l.vis; m.renderOrder = l.ro; m.castShadow = l.cs; m.receiveShadow = l.rs; m.frustumCulled = l.fc; m.layers.set(0);
if (m.children.length || l.k) for (n = m.children.length - 1; n >= 0; n--) if (!l.k || l.k.indexOf(m.children[n]) < 0) m.remove(m.children[n]);
if (l.k) l.k.forEach(function (o) { if (o.parent !== m) m.add(o); });
return m;
}
function j(l) {
var m = new Map(), n = new Map();
return function (o, p) {
var q = m.get(o); if (q !== undefined) return q;
q = n.get(o); if (q === undefined) q = p();
if (m.size >= l) { n = m; m = new Map(); }
m.set(o, q); return q;
};
}
function k(l) {
var m = typeof l, n, o, p, q;
if (l === null || m === "string" || m === "boolean") return l;
if (m === "number") return isFinite(l) ? (l === 0 ? 0 : l) : null;
if (m !== "object") return undefined;
if (typeof l.toJSON === "function") return JSON.parse(JSON.stringify(l));
if (Array.isArray(l)) { n = []; for (q = 0; q < l.length; q++) { p = k(l[q]); n.push(p === undefined ? null : p); } return n; }
n = {}; for (o in l) if (Object.prototype.hasOwnProperty.call(l, o)) { p = k(l[o]); if (p !== undefined) n[o] = p; }
return n;
}
a.BimRefaz = { lembrar: j, clonaJson: k, refazer: c, citadas: d, toca: b, copiaRasa: e, retratar: g, serve: h, voltar: i };
if (typeof module !== "undefined" && module.exports) module.exports = a.BimRefaz;
})(typeof window !== "undefined" ? window : this);
