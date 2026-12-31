/*RA:b487f6bc20b0e8c8e8eb1b1498faf972:176eb43c4759204cbf803b6293a944b2*/
(function (a) {
"use strict";
var b = "zoom-janela", c = "zoom-anterior";
var d = null;
var e = null, f = 0, g = null, h = false;
function i() { return a.BimZoomJanela; }
function j() { return a.BimRibbon; }
function k() { return a.BIM; }
function l() { return a.Bim2D; }
function m() { return a.BimFolhaUI; }
function n() { return a.document; }
function o(J) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(J); } catch (K) {} }
function p() { return e || (e = i().historico()); }
function q(J) { var K = J && J.getBoundingClientRect ? J.getBoundingClientRect() : null; return K && K.width > 40 && K.height > 40 ? K : null; }
function r() {
var J = "3d";
try { J = (g && g._bimVxEst ? g._bimVxEst().ativa : "3d") || "3d"; } catch (O) {}
var K = m(), L = l(), M = k();
if (K && K._telas && K._telas[J] && q(K._telas[J].el)) return { tipo: "folha", id: J, el: K._telas[J].el };
if (L && L._cache && L._cache[J] && q(L._cache[J].svg)) return { tipo: "2d", id: J, el: L._cache[J].svg };
var N = M && M.elemento3d ? M.elemento3d(J) : null;
return N && q(N) ? { tipo: "3d", id: J, el: N } : null;
}
function s(J) {
var K = J.tipo === "2d" ? l()._cache[J.id] : (J.tipo === "folha" ? m()._telas[J.id] : null);
return K && K._zs ? K._zs : null;
}
function t(J) { var K = s(J); if (K && K.concluir) { try { K.concluir(); } catch (L) {} } }
function u(J) {
var K = s(J); return !!(K && K.ativo && K.ativo());
}
function v(J) {
try {
if (J.tipo === "2d") { var K = l()._cache[J.id]; if (!K || !K.vb) { var L = J.el.viewBox && J.el.viewBox.baseVal; return L && L.width ? { x: L.x, y: L.y, w: L.width, h: L.height } : null; } return { x: K.vb.x, y: K.vb.y, w: K.vb.w, h: K.vb.h }; }
if (J.tipo === "folha") { var M = m()._telas[J.id]; return M ? { z: M.zoom || 0, l: Math.round(M.el.scrollLeft), t: Math.round(M.el.scrollTop) } : null; }
var N = k().camera3d(J.id); return N ? { pos: N.pos, alvo: N.alvo, _near: N.near } : null;
} catch (O) { return null; }
}
function w(J, K) {
if (J.tipo === "2d") { l()._aplicarVb(J.id, K); return true; }
if (J.tipo === "folha") {
var L = m(), M = L._telas[J.id]; if (!M) return false;
M.zoom = K.z || null; L._ajustar(J.id); M.el.scrollLeft = K.l; M.el.scrollTop = K.t; return true;
}
return !!k().camera3dPor(J.id, { pos: K.pos, alvo: K.alvo, near: K._near });
}
function x(J, K) {
t(J);
var L = v(J); if (!L) return false;
var M = q(J.el); if (!M) return false;
if (J.tipo === "2d") {
var N = l(), O = N._ptSvg(J.id, { clientX: K.x, clientY: K.y }), P = N._ptSvg(J.id, { clientX: K.x + K.w, clientY: K.y + K.h });
var Q = O && P ? i().vbDaJanela({ x: O[0], y: O[1] }, { x: P[0], y: P[1] }, M.width / M.height) : null;
if (!Q) return false;
N._aplicarVb(J.id, Q);
} else if (J.tipo === "folha") {
var R = m(), S = R._telas[J.id];
var T = K.x + K.w / 2, U = K.y + K.h / 2;
R.zoomTela(J.id, i().fatorFolha(K, { w: M.width, h: M.height }), T, U);
J.el.scrollLeft += T - (M.left + M.width / 2); J.el.scrollTop += U - (M.top + M.height / 2);
} else {
var V = k().camera3d(J.id);
if (!V) return false;
if (V.travada) { o("A vista está travada (cadeado): destrave para ampliar."); return null; }
var W = k().profundidade3d ? k().profundidade3d(J.id, K.x + K.w / 2, K.y + K.h / 2) : null;
var X = i().camera3d(V, { w: M.width, h: M.height }, { x: K.x - M.left, y: K.y - M.top, w: K.w, h: K.h }, W);
if (!X || !k().camera3dPor(J.id, { pos: X.pos, alvo: X.alvo, near: Math.min(V.near, Math.max(0.01, X.dist * 0.2)) })) return false;
}
var Y = v(J); if (Y) p().registrar(J.id, L, Y);
return true;
}
function y(J) { var K = j(); if (!K) return; try { K.setAtivo(b, J); if (a.BimShell && a.BimShell.pintarFita) a.BimShell.pintarFita(); } catch (L) {} }
function z(J) {
if (!d) return false;
var K = d; d = null;
if (K.lamina && K.lamina.parentNode) K.lamina.parentNode.removeChild(K.lamina);
n().removeEventListener("keydown", A, true);
n().removeEventListener("pointerdown", B, true);
y(false);
if (J !== null) o(J || "Zoom por janela cancelado.");
return true;
}
function A(J) {
if (!d || J.key !== "Escape") return;
J.preventDefault(); J.stopImmediatePropagation(); z();
}
function B(J) {
if (!d || J.target === d.lamina || d.lamina.contains(J.target)) return;
var K = J.target && J.target.closest ? J.target.closest("[data-rv-cmd=\"" + b + "\"]") : null;
if (!K) z(null);
}
function C(J, K) {
var L = i().retangulo(J.p1, K), M = J.lamina.getBoundingClientRect(), N = J.caixa.style;
N.display = "block"; N.left = (L.x - M.left) + "px"; N.top = (L.y - M.top) + "px"; N.width = L.w + "px"; N.height = L.h + "px";
}
function D(J) {
var K = d, L = i().retangulo(K.p1, J);
if (!i().janelaValida(L)) return;
var M = K.v, N;
z(null);
N = x(M, L);
if (N) o("Ampliado. ZP volta ao zoom anterior.");
else if (N === false) o("Não consegui ampliar esta vista.");
}
function E() {
var J = n(); if (!J) return false;
if (d) { z(); return true; }
var K = r();
if (!K) { o("Zoom por janela: deixe na frente uma planta, um corte, uma folha ou o 3D."); return false; }
var L = q(K.el);
var M = J.createElement("div"); M.id = "bim-zoom-janela";
M.style.cssText = "position:fixed;z-index:99990;cursor:crosshair;touch-action:none;left:" + L.left + "px;top:" + L.top + "px;width:" + L.width + "px;height:" + L.height + "px";
var N = J.createElement("div");
N.style.cssText = "position:absolute;display:none;pointer-events:none;border:1.5px dashed #1f6fb2;background:rgba(31,111,178,.10)";
M.appendChild(N); J.body.appendChild(M);
d = { v: K, lamina: M, caixa: N, p1: null };
M.addEventListener("pointerdown", function (O) {
O.preventDefault(); O.stopPropagation();
if (O.button === 2) { z(); return; }
if (O.button !== 0 || !d) return;
var P = { x: O.clientX, y: O.clientY };
if (!d.p1) { d.p1 = P; d.novo = true; try { M.setPointerCapture(O.pointerId); } catch (Q) {} o("Zoom por janela: arraste até o canto oposto, ou solte e clique nele. Esc cancela."); }
else D(P);
});
M.addEventListener("pointermove", function (O) { if (d && d.p1) C(d, { x: O.clientX, y: O.clientY }); });
M.addEventListener("pointerup", function (O) {
if (!d || !d.p1 || !d.novo) return;
d.novo = false;
D({ x: O.clientX, y: O.clientY });
});
M.addEventListener("contextmenu", function (O) { O.preventDefault(); z(); });
M.addEventListener("wheel", function (O) { O.preventDefault(); O.stopPropagation(); }, { passive: false });
J.addEventListener("keydown", A, true);
J.addEventListener("pointerdown", B, true);
y(true);
o("Zoom por janela: arraste (ou clique dois cantos) sobre a área a ampliar. Esc cancela.");
return true;
}
function F() {
var J = r();
if (!J) { o("Zoom anterior: deixe na frente uma planta, um corte, uma folha ou o 3D."); return false; }
t(J);
var K = v(J), L = p().anterior(J.id, K);
if (!L) { o("Não há zoom anterior nesta vista."); return false; }
if (!w(J, L)) { o("Não consegui voltar o zoom desta vista."); return false; }
o("Zoom anterior.");
return true;
}
function G() {
if (d) { var J = r(); if (!J || J.id !== d.v.id) z(null); return; }
var K = r(); if (!K || u(K)) return;
var L = v(K); if (L) p().amostrar(K.id, L, Date.now());
}
function H(J, K) {
var L = j(); g = K || g;
if (!L || !J || !i()) return false;
L.acrescentar("exibir", "Exibir", "Navegar", [
{ id: "zoom-janela", rotulo: "Zoom por\njanela", icone: "lupa", tipo: "alterna", dica: "Amplia a área que você arrastar, na planta, no corte, na folha ou no 3D (ZR)." },
{ id: "zoom-anterior", rotulo: "Zoom\nanterior", icone: "lupa", dica: "Volta ao enquadramento de antes, na vista que está na frente (ZP)." }
]);
J[b] = function () { E(); return true; };
J[c] = function () { F(); return true; };
if (!h && a.setInterval && n()) { h = true; f = a.setInterval(G, 250); }
return true;
}
var I = {
registrar: H, iniciar: E, anterior: F, cancelar: z,
_estado: function () { var J = r(); return { armado: !!d, p1: !!(d && d.p1), vista: J ? { tipo: J.tipo, id: J.id } : null, enquadramento: J ? v(J) : null, passos: J ? p().passos(J.id) : 0, relogio: f }; }
};
a.BimZoomJanelaUI = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : globalThis);
