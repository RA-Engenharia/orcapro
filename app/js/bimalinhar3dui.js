/*RA:15e0de62ac81d37f448a935c78949469:8aaccc5bb0aa28fdb3bb8deed75b3228*/
(function (a) {
"use strict";
var b = 10, c = 0x1e88e5;
function d() { return a.BimCorteAlinhar || null; }
function e() { return a.BimCorteAlinharUI || null; }
function f(j) { return typeof j === "number" && isFinite(j); }
function g(j) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(j); } catch (k) {} }
function h(j) {
var k = j.THREE, l = new k.Group(); l.name = "alinhar-3d"; l.renderOrder = 999; j.scene.add(l);
var m = new k.LineBasicMaterial({ color: c, depthTest: false, transparent: true, opacity: 1 });
var n = new k.LineDashedMaterial({ color: c, depthTest: false, dashSize: 0.18, gapSize: 0.1, transparent: true, opacity: 0.95 });
var o = new k.LineBasicMaterial({ color: 0x3fb5e5, depthTest: false, transparent: true, opacity: 0.95 });
var p = { hover: null, ref: null, setas: [], arr: null, vis: null, visT: 0, visEst: null, cota: null };
function q() { return j.camera(); }
function r() { return j.canvas.getBoundingClientRect(); }
function s(S, T, U) {
var V = q(), W = new k.Vector3(S, T, U), X = W.distanceTo(V.position); W.project(V);
var Y = r();
return { x: Y.left + (W.x + 1) / 2 * Y.width, y: Y.top + (1 - W.y) / 2 * Y.height, d: X, atras: W.z > 1 };
}
function t(S) {
var T = r(), U = new k.Raycaster();
U.setFromCamera(new k.Vector2(((S.clientX - T.left) / T.width) * 2 - 1, -((S.clientY - T.top) / T.height) * 2 + 1), q());
return { origem: [U.ray.origin.x, U.ray.origin.y, U.ray.origin.z], direcao: [U.ray.direction.x, U.ray.direction.y, U.ray.direction.z] };
}
function u(S) { var T = t(S).direcao; return Math.abs(T[1]) > 0.94; }
function v() {
var S = Date.now(), T = j.estado();
if (p.vis && p.visEst === T && S - p.visT < 600) return p.vis;
var U = j.S, V = U && U.modelos ? U.modelos.filter(function (Y) { return Y && Y.mid === "edit"; })[0] : null, W = {};
if (!V || !V.grupo) return null;
function X(Y) { for (var Z = Y; Z; Z = Z.parent) if (Z.visible === false) return false; return true; }
V.grupo.traverse(function (Y) { if (Y.isMesh && Y.userData && Y.userData.expressID != null && X(Y)) W[String(Y.userData.expressID)] = 1; });
p.vis = W; p.visT = S; p.visEst = T;
return W;
}
function w() { var S = d(); return S ? S.arestas3d(j.estado(), { visiveis: v() }) : []; }
function x(S) { var T = S && S.object; return T && T.userData && T.userData.mid === "edit" && T.userData.expressID != null ? String(T.userData.expressID) : null; }
function y(S, T, U) {
var V = d(); if (!V || !S || !f(S.clientX) || u(S)) return null;
U = U || {};
return V.pegar3d(w(), s, S.clientX, S.clientY, b, { soParede: U.soParede, excluir: U.excluir, preferir: x(T), distHit: T && f(T.distance) ? T.distance : undefined });
}
function z() {
try { var S = a.Bim2D; return (S && S.niveis ? S.niveis() : []).filter(function (T) { return T && f(+T.y); }).map(function (T) { return { id: "nivel:" + T.id, tipo: "nivel", face: "nivel", y: +T.y, nome: T.nome || "" }; }); } catch (T) { return []; }
}
function A() { l.children.slice().forEach(function (S) { l.remove(S); if (S.geometry) S.geometry.dispose(); }); }
function B(S, T, U) {
var V = d(), W = (j.estado().caixas || []).filter(function (ba) { return String(ba.id) === String(S); })[0], X = V && W ? V.cantosPlanta(W) : null;
if (!X) return;
var Y = [];
for (var Z = 0; Z < X.length; Z++) { var _ = X[Z], $ = X[(Z + 1) % X.length]; Y.push(new k.Vector3(_.x, T, _.z), new k.Vector3($.x, T, $.z)); }
var aa = new k.LineSegments(new k.BufferGeometry().setFromPoints(Y), U);
if (U.isLineDashedMaterial) aa.computeLineDistances();
aa.renderOrder = 999; aa.frustumCulled = false; aa.raycast = function () {};
l.add(aa);
}
function C(S, T, U) {
var V = new k.Line(new k.BufferGeometry().setFromPoints([new k.Vector3(S[0], S[1], S[2]), new k.Vector3(T[0], T[1], T[2])]), U);
V.renderOrder = 999; V.frustumCulled = false; V.raycast = function () {}; l.add(V);
}
function D() { return j.ativo() && j.ferramenta() === "alinhar" && (j.passo() === "linhaRef" || j.passo() === "linhaAlvo"); }
function E() {
A();
if (D()) {
var S = j.ref();
if (S && S.corte && S.tres && S.id != null && j.passo() === "linhaAlvo") B(S.id, S.y, n);
if (p.hover) [0, 0.012, -0.012].forEach(function (U) { B(p.hover.id, p.hover.y + U, m); });
} else p.hover = null;
var T = p.arr;
if (T) {
B(T.wid, T.y, o);
if (T.linha && T.linha.tipo !== "nivel") B(T.linha.id, T.linha.y, n);
C([T.canto.x, T.outra, T.canto.z], [T.canto.x, T.y, T.canto.z], m);
}
}
function F(S) {
var T = d();
if (!S) { if (p.cota && p.cota.parentNode) p.cota.parentNode.removeChild(p.cota); p.cota = null; return; }
if (!p.cota) {
p.cota = document.createElement("span"); p.cota.className = "bp-cota-tmp bp-a3-cota"; p.cota.setAttribute("data-a3-cota", "1");
p.cota.style.pointerEvents = "none";
}
if (p.cota.parentNode !== j.camada) j.camada.appendChild(p.cota);
var U = Math.abs(S.y - S.outra);
p.cota.textContent = T.br(U) + " m (" + T.sinal(S.y - S.y0) + ")";
var V = j.tela({ x: S.canto.x, z: S.canto.z }, (S.y + S.outra) / 2);
p.cota.style.left = (V.x + 34) + "px"; p.cota.style.top = V.y + "px"; p.cota.style.display = V.fora ? "none" : "";
}
function G(S, T) {
if (!D()) { if (p.hover) { p.hover = null; E(); } return false; }
var U = j.ref(), V = j.passo() === "linhaAlvo";
if (V && !(U && U.corte)) { if (p.hover) { p.hover = null; E(); } return false; }
var W = y(S, T, V ? { soParede: true, excluir: U.tipo === "nivel" ? null : U.id } : {});
var X = W ? W.linha : null, Y = X ? X.id + "|" + X.face : null, Z = p.hover ? p.hover.id + "|" + p.hover.face : null;
if (Y !== Z) { p.hover = X ? { id: X.id, tipo: X.tipo, face: X.face, y: X.y } : null; E(); }
return !!X;
}
function H(S, T) {
var U = d(); if (!U) return false;
var V = y(S, T, {}); if (!V) return false;
var W = V.linha;
j.refVertical({ corte: true, tres: true, vista: "3d", id: W.id, tipo: W.tipo, face: W.face, y: W.y, rotulo: U.rotulo(W) });
p.hover = null; E();
return true;
}
function I(S, T) {
var U = d(), V = e(), W = j.ref(); if (!U || !V || !W || !W.corte) return false;
var X = y(S, T, { soParede: true, excluir: W.tipo === "nivel" ? null : W.id });
if (!X) {
j.hint(u(S) ? "Alinhar: olhando de cima o topo e a base se confundem — gire o 3D para ver a parede de lado. Esc recomeça."
: "Alinhar: clique a aresta do TOPO ou da BASE de uma parede criada no OrçaPRO (a referência é o " + W.rotulo + "). Esc recomeça.");
return true;
}
var Y = X.linha, Z = U.plano(j.estado(), Y.id, Y.face, W.y);
if (!Z.ok) { j.hint("Alinhar: " + Z.erro); return true; }
var _ = V._gravar(Z, "Alinhar " + Y.face + " no 3D", S);
p.hover = null;
if (!_.ok) { j.hint("Alinhar: " + _.erro); E(); return true; }
try { j.fechou(); } catch ($) {}
j.feito("Alinhado: " + _.texto + " Clique outra referência, ou Esc.");
E();
return true;
}
function J(S) {
var T = document.createElement("button");
T.type = "button"; T.className = "bp-seta-v"; T.setAttribute("data-bp-alcav", S);
T.setAttribute("aria-label", S === "topo" ? "Seta do topo da parede — arraste para subir ou descer" : "Seta da base da parede — arraste para subir ou descer");
T.title = (S === "topo" ? "Topo" : "Base") + " da parede: arraste para subir/descer (encaixa nas outras peças e nos níveis; Esc cancela).";
T.innerHTML = '<svg viewBox="0 0 16 12" width="16" height="12" aria-hidden="true"><path d="' + (S === "topo" ? "M8 0L16 12H0Z" : "M8 12L16 0H0Z") + '"/></svg>';
return T;
}
function K(S) {
if (p.arr) { p.arr = null; F(null); E(); }
p.setas = [];
var T = d(); if (!T || S == null) return;
T.alcas3d(j.estado(), S).forEach(function (U) { var V = J(U.k); V.setAttribute("data-bp-id", String(S)); j.camada.appendChild(V); p.setas.push({ k: U.k, p: U.p, id: String(S), dom: V }); });
L();
}
function L() {
p.setas.forEach(function (S) {
if (!S.dom || !S.dom.parentNode) return;
var T = p.arr && p.arr.face === S.k ? p.arr.y : S.p.y, U = j.tela({ x: S.p.x, z: S.p.z }, T);
S.dom.style.display = U.fora ? "none" : ""; S.dom.style.left = U.x + "px"; S.dom.style.top = (U.y + (S.k === "topo" ? -14 : 14)) + "px";
});
if (p.arr) F(p.arr);
}
function M(S, T) {
var U = d(), V = j.estado(); if (!U || !T) return false;
var W = (V.caixas || []).filter(function (aa) { return String(aa.id) === T.id; })[0], X = U.faixaV(W); if (!W || !X) return false;
if (W.fixo) { g("Parede fixada: use Desafixar antes (a peça fixada não muda)."); return false; }
if (T.k === "topo" && (W.anexarTopo || W.anexarTelhado === "sim")) { g(U.plano(V, W.id, "topo", X.topo + 1).erro); return false; }
var Y = X[T.k], Z = U.yNaVertical(t(S).origem, t(S).direcao, T.p);
if (!f(Z)) { g("Gire o 3D: olhando de cima a seta não mostra a altura."); return false; }
var _ = U.cantosPlanta(W) || [{ x: T.p.x, z: T.p.z }], $ = _.length > 1 ? _[1] : _[0];
p.arr = { wid: T.id, face: T.k, y0: Y, y: Y, off: Y - Z, outra: T.k === "topo" ? X.base : X.topo, p: T.p, canto: $, linha: null,
L: w().concat(z()) };
return true;
}
function N(S) {
var T = d(), U = p.arr, V = e(); if (!T || !U) return;
var W = T.yNaVertical(t(S).origem, t(S).direcao, U.p); if (!f(W)) return;
var X = s(U.p.x, U.y, U.p.z), Y = s(U.p.x, U.y + 1, U.p.z), Z = Math.sqrt((Y.x - X.x) * (Y.x - X.x) + (Y.y - X.y) * (Y.y - X.y)) || 100;
var _ = T.arraste(j.estado(), U.wid, U.face, W + U.off, U.L, { tol: b / Z, passo: V && V._passo ? V._passo() : 0.01 });
if (!_) return;
U.y = _.y; U.linha = _.linha; U.limitado = _.limitado;
var $ = U.face === "topo" ? U.y - U.outra : U.outra - U.y;
g((U.face === "topo" ? "Topo" : "Base") + ": " + T.br(U.y) + " m (" + T.sinal(U.y - U.y0) + ") · altura " + T.br($) + " m" +
(_.linha ? " · agarrou no " + T.rotulo(_.linha) : "") + (_.limitado ? " · mínimo de " + T.br(T.MIN_ALTURA) + " m de altura" : "") + " (Esc cancela).");
E(); L();
}
function O(S) {
var T = d(), U = e(), V = p.arr; p.arr = null; F(null); E();
if (!T || !U || !V) return false;
if (Math.abs(V.y - V.y0) < 1e-4) { g("A parede ficou como estava."); L(); return false; }
var W = T.plano(j.estado(), V.wid, V.face, V.y);
if (!W.ok) { g(W.erro); L(); return false; }
var X = U._gravar(W, (V.face === "topo" ? "Topo" : "Base") + " da parede pela seta (3D)", S);
g(X.ok ? X.texto : X.erro);
L();
return X.ok;
}
function P() { if (!p.arr) return false; p.arr = null; F(null); E(); L(); g("Cancelado."); return true; }
var Q = null;
j.camada.addEventListener("pointerdown", function (S) {
var T = S.target && S.target.closest ? S.target.closest("[data-bp-alcav]") : null; if (!T) return;
var U = p.setas.filter(function (V) { return V.dom === T; })[0]; if (!U) return;
S.preventDefault(); S.stopPropagation();
if (!M(S, U)) return;
try { T.setPointerCapture(S.pointerId); Q = T; } catch (V) { Q = null; }
N(S);
});
function R(S, T) {
if (!p.arr) return;
try { if (Q) Q.releasePointerCapture(S.pointerId); } catch (U) {}
Q = null;
S.stopPropagation();
if (T) P(); else O(S);
}
a.addEventListener("pointermove", function (S) { if (p.arr) { S.stopPropagation(); N(S); } }, true);
a.addEventListener("pointerup", function (S) { R(S, false); }, true);
a.addEventListener("pointercancel", function (S) { R(S, true); }, true);
return {
hover: G, cliqueRef: H, cliqueAlvo: I,
montarSetas: K, posicionar: L,
arrastando: function () { return !!p.arr; }, cancelar: P,
limpar: function () { p.hover = null; E(); },
estado: function () {
var S = j.ref();
return { hover: p.hover ? { id: p.hover.id, face: p.hover.face, y: p.hover.y } : null, desenhado: l.children.length,
ref: S && S.corte ? { id: S.id, face: S.face, y: S.y, tres: !!S.tres } : null,
arrasto: p.arr ? { id: p.arr.wid, face: p.arr.face, y: p.arr.y, linha: p.arr.linha ? p.arr.linha.id + "|" + p.arr.linha.face : null } : null,
setas: p.setas.filter(function (T) { return T.dom && T.dom.parentNode; }).map(function (T) { var U = T.dom.getBoundingClientRect(); return { k: T.k, id: T.id, x: U.left + U.width / 2, y: U.top + U.height / 2, visivel: T.dom.style.display !== "none" }; }) };
}
};
}
var i = { montar: h, TOL_PX: b };
a.BimAlinhar3DUI = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
