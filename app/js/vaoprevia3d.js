/*RA:01f098ab2150604f19d221c3d602d716:9b2d8b1a26edb99fa89f063a56d545ce*/
(function (a) {
"use strict";
function b(m, n) { var o = +m; return m != null && m !== "" && isFinite(o) ? o : n; }
function c(m) { return (Math.round(m * 100) / 100).toFixed(2).replace(".", ","); }
function d(m, n) {
var o = Math.cos(m.rotY || 0), p = Math.sin(m.rotY || 0), q = m.x * o - m.z * p, r = m.x * p + m.z * o, s = m.y || 0;
return [[o, 0, -p, -q - n.x1], [-o, 0, p, q + n.x0], [0, 1, 0, -s - n.y1], [0, -1, 0, s + n.y0], [p, 0, o, -r - n.z1], [-p, 0, -o, r + n.z0]];
}
var e = 0.005;
function f(m) {
var n = 0, o = m.revests || {}; Object.keys(o).forEach(function (p) { var q = o[p]; if (q && q.rev && +q.rev.esp > n) n = +q.rev.esp; });
return n + 0.02;
}
function g(m) {
var n = m.av.abertura, o = m.w, p = o.espessura / 2, q = b(n.deslocX, 0), r = Math.max(0, b(n.peitoril, 0)), s = b(n.profundidade, 0), t = f(o);
return { x0: q - n.largura / 2, x1: q + n.largura / 2, y0: r > 0 ? r : 0.0005, y1: Math.min(o.altura, r + n.altura),
z0: s > 0 && o.espessura - s >= e ? p - s : -p - t, z1: p + t };
}
function h(m, n) {
var o = n / 2, p = m.z0 > -o, q = p ? m.z0 : -o, r = o, s = [];
function t(u, v, w, x) { s.push.apply(s, u.concat(v, w, u, w, x)); }
t([m.x0, m.y0, q], [m.x0, m.y0, r], [m.x0, m.y1, r], [m.x0, m.y1, q]);
t([m.x1, m.y0, r], [m.x1, m.y0, q], [m.x1, m.y1, q], [m.x1, m.y1, r]);
t([m.x0, m.y1, q], [m.x0, m.y1, r], [m.x1, m.y1, r], [m.x1, m.y1, q]);
if (m.y0 > 0.01) t([m.x0, m.y0, r], [m.x0, m.y0, q], [m.x1, m.y0, q], [m.x1, m.y0, r]);
if (p) t([m.x0, m.y0, q], [m.x0, m.y1, q], [m.x1, m.y1, q], [m.x1, m.y0, q]);
return s;
}
function i(m, n) {
var o = n / 2, p = m.y0 + 0.001; if (m.y0 > 0.01) return [];
return [m.x0, p, o, m.x1, p, o, m.x1, p, -o, m.x0, p, o, m.x1, p, -o, m.x0, p, -o];
}
function j(m, n) {
var o = n / 2, p = m.z0 > -o, q = p ? [o, m.z0] : [o, -o], r = [], s = m.y0 > 0.01;
q.forEach(function (t) {
r.push(m.x0, m.y0, t, m.x0, m.y1, t, m.x1, m.y0, t, m.x1, m.y1, t, m.x0, m.y1, t, m.x1, m.y1, t);
if (s) r.push(m.x0, m.y0, t, m.x1, m.y0, t);
});
[[m.x0, m.y0], [m.x1, m.y0], [m.x0, m.y1], [m.x1, m.y1]].forEach(function (t) { r.push(t[0], t[1], q[0], t[0], t[1], q[1]); });
return r;
}
function k(m) {
var n = m.THREE, o = { grupo: null, chave: "", pecas: null, erro: null, matErro: null, cortados: [], planos: null, clipAntes: null, matBorda: null, cotas: null, chaveCota: "", v: null };
function p(B) { B.traverse(function (C) { if (C.geometry && !(C.geometry.userData && C.geometry.userData._guardada)) C.geometry.dispose(); if (C.isSprite && C.material) { if (C.material.map) C.material.map.dispose(); C.material.dispose(); } }); }
function q(B) {
var C = new n.BufferGeometry(); C.setAttribute("position", new n.Float32BufferAttribute(B, 3));
var D = new n.LineSegments(C); D.raycast = function () {}; D.userData.vaoLinha = true; return D;
}
function r() {
o.cortados.forEach(function (B) { B.m.clippingPlanes = B.pl; B.m.clipIntersection = B.ci; });
o.cortados = [];
if (o.clipAntes != null) { if (!o.clipAntes && !(m.clipEmUso && m.clipEmUso())) m.renderer().localClippingEnabled = false; o.clipAntes = null; }
}
function s(B, C) {
var D = m.modelo.matrixWorld, E = m.renderer(), F = m.pecasDaParede(B.w.id), G;
if (!o.planos) o.planos = [0, 1, 2, 3, 4, 5].map(function () { return new n.Plane(); });
d(B.pose, C).forEach(function (H, I) { o.planos[I].normal.set(H[0], H[1], H[2]); o.planos[I].constant = H[3]; o.planos[I].applyMatrix4(D); });
G = F.mats.filter(function (H) { return H.clippingPlanes !== o.planos; });
o.cortados = o.cortados.filter(function (H) { if (F.mats.indexOf(H.m) >= 0) return true; H.m.clippingPlanes = H.pl; H.m.clipIntersection = H.ci; return false; });
G.forEach(function (H) { o.cortados.push({ m: H, pl: H.clippingPlanes || null, ci: !!H.clipIntersection }); H.clippingPlanes = o.planos; H.clipIntersection = true; });
if (o.clipAntes == null) o.clipAntes = !!E.localClippingEnabled;
E.localClippingEnabled = true;
return F.mat;
}
function t(B) {
var C = B.k + "|" + B.w.espessura + "|" + (B.fam && B.fam.id);
if (o.grupo && o.chave === C) return o.grupo;
if (o.grupo) { m.cena.remove(o.grupo); p(o.grupo); }
o.grupo = new n.Group(); o.grupo.name = "vao-previa"; o.chave = C; o.chaveCota = ""; o.cotas = null;
o.pecas = new n.Group(); o.grupo.add(o.pecas);
var D = [], E = new n.Vector3();
m.malhas(B.av, { x: 0, y: 0, z: 0, rotY: 0, inst: B.inst }).forEach(function (F) {
F.castShadow = false; F.userData._mat = F.material; F.raycast = function () {}; o.pecas.add(F);
if (F.userData.decal) return;
var G = m.arestas(F.geometry); F.updateMatrix();
for (var H = 0; H + 2 < G.length; H += 3) { E.set(G[H], G[H + 1], G[H + 2]).applyMatrix4(F.matrix); D.push(E.x, E.y, E.z); }
});
o.linhas = q(D); o.grupo.add(o.linhas);
o.borda = new n.Mesh(new n.BufferGeometry(), new n.MeshStandardMaterial({ side: n.DoubleSide, metalness: 0.05, roughness: 0.85, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
o.borda.raycast = function () {}; o.grupo.add(o.borda);
o.quinas = q([]); o.grupo.add(o.quinas);
o.piso = new n.Mesh(new n.BufferGeometry(), o.borda.material.clone()); o.piso.raycast = function () {}; o.grupo.add(o.piso);
m.cena.add(o.grupo);
return o.grupo;
}
function u(B) {
if (o.erro === B) return; o.erro = B;
if (!o.matErro) o.matErro = new n.MeshBasicMaterial({ color: 0xd92d20, transparent: true, opacity: 0.45, depthTest: false, depthWrite: false });
o.pecas.children.forEach(function (C) { C.material = B ? o.matErro : C.userData._mat; C.renderOrder = B ? 998 : 0; });
}
function v(B) {
var C = B.c, D = B.w, E = [C.esq, C.dir, B.frente, D.espessura].join("|");
if (E === o.chaveCota && o.cotas) return;
if (o.cotas) { o.grupo.remove(o.cotas); p(o.cotas); }
o.cotas = new n.Group(); o.chaveCota = E; o.grupo.add(o.cotas);
if (!C.ok || D.arco) return;
if (!o.matCota) o.matCota = new n.LineBasicMaterial({ color: 0x1a73d9, depthTest: false, transparent: true });
var F = (B.frente < 0 ? -1 : 1) * (D.espessura / 2 + 0.02), G = C.tVao - C.t, H = C.largura / 2, I = 0.06, J = [];
function K(M, N) {
if (!(N - M > 0.004)) return;
J.push(new n.Vector3(M, I, F), new n.Vector3(N, I, F), new n.Vector3(M, I - 0.05, F), new n.Vector3(M, I + 0.05, F), new n.Vector3(N, I - 0.05, F), new n.Vector3(N, I + 0.05, F));
var O = m.rotulo(c(N - M)); O.position.set((M + N) / 2, I, F); O.renderOrder = 1001; O.raycast = function () {}; o.cotas.add(O);
}
if (C.esq != null) K(G - H - C.esq, G - H);
if (C.dir != null) K(G + H, G + H + C.dir);
if (J.length) { var L = new n.LineSegments(new n.BufferGeometry().setFromPoints(J), o.matCota); L.renderOrder = 1000; L.raycast = function () {}; o.cotas.add(L); }
}
function w(B) {
if (!B || !B.pose || !B.av || !B.av.abertura) { z(); return false; }
var C = t(B), D = g(B), E = !!B.c.ok, F = m.modelo;
o.v = B; u(!E);
F.updateMatrixWorld();
C.matrixAutoUpdate = false;
C.matrix.copy(F.matrixWorld).multiply(new n.Matrix4().makeRotationY(B.pose.rotY || 0).setPosition(B.pose.x, B.pose.y, B.pose.z));
C.matrixWorldNeedsUpdate = true; C.visible = true;
if (E) {
var G = s(B, D), H = JSON.stringify(D);
if (o.borda.userData.k !== H) {
var I = new n.BufferGeometry(), J = new n.BufferGeometry(), K = new n.BufferGeometry();
K.setAttribute("position", new n.Float32BufferAttribute(i(D, B.w.espessura), 3)); K.computeVertexNormals(); o.piso.geometry.dispose(); o.piso.geometry = K;
I.setAttribute("position", new n.Float32BufferAttribute(h(D, B.w.espessura), 3)); I.computeVertexNormals();
J.setAttribute("position", new n.Float32BufferAttribute(j(D, B.w.espessura), 3));
o.borda.geometry.dispose(); o.borda.geometry = I; o.quinas.geometry.dispose(); o.quinas.geometry = J; o.borda.userData.k = H;
}
if (G && G.color) o.borda.material.color.copy(G.color);
if (o.pisoDe !== B.w.id) { o.pisoDe = B.w.id; o.corPiso = D.y0 > 0.01 ? null : m.chao(B.w, B.pose); if (D.y0 > 0.01) o.pisoDe = null; }
if (o.corPiso) o.piso.material.color.copy(o.corPiso);
} else r();
o.piso.visible = E && !!o.corPiso;
var L = m.linha("media"), M = m.linha("forte");
if (L) o.linhas.material = L; if (M) o.quinas.material = M;
o.linhas.visible = !!L; o.quinas.visible = !!M && E; o.borda.visible = E;
v(B);
x();
m.sujar();
return true;
}
function x() { if (o.cotas) o.cotas.children.forEach(function (B) { if (B.isSprite) m.reescalar(B); }); }
function y() { r(); if (o.grupo && o.grupo.visible) { o.grupo.visible = false; m.sujar(); } o.v = null; }
function z() { y(); }
function A() {
y();
if (o.grupo) { m.cena.remove(o.grupo); o.borda.material.dispose(); o.piso.material.dispose(); p(o.grupo); }
o.grupo = o.pecas = o.borda = o.piso = o.linhas = o.quinas = o.cotas = null; o.chave = o.chaveCota = ""; o.erro = o.pisoDe = o.corPiso = null;
}
return {
mover: w, limpar: z, soltar: A, reescalar: x,
vivo: function () { return !!(o.grupo && o.grupo.visible); },
estado: function () { return { visivel: !!(o.grupo && o.grupo.visible), erro: !!o.erro, malhas: o.pecas ? o.pecas.children.length : 0, cortados: o.cortados.length, rotulos: o.cotas ? o.cotas.children.filter(function (B) { return B.isSprite; }).length : 0,
t: o.v ? o.v.c.t : null, parede: o.v ? o.v.w.id : null }; }
};
}
var l = { planos: d, caixaDoVao: g, requadro: h, soleira: i, quinas: j, montar: k };
a.VaoPrevia3d = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
