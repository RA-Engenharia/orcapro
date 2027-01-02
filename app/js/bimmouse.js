/*RA:dbf9d66b75bc2d11b35d68abf43f1a31:26a6e8a9abd44f040f57237c6ca9bd65*/
(function (a) {
"use strict";
function b(w) { w = +w; return isFinite(w) ? w : 0; }
var c = {
f: "enquadrar", h: "ocultar", i: "isolar", c: "caixaCorte", m: "trena", p: "passeioAuto",
"1": "vistaTopo", "2": "vistaFrente", "3": "vistaLateral", "4": "vistaTras", "5": "vistaEsquerda", "6": "vistaIso"
};
var d = 0, e = 2;
var f = 3;
function g(w) {
if (!w) return false;
return /^(INPUT|TEXTAREA|SELECT)$/.test(w.tagName || "") || !!w.isContentEditable;
}
function h(w, x) {
x = x || {};
if (!w || x.campo || !x.naTela || x.voo || x.bloqueado) return null;
if (w.ctrlKey || w.altKey || w.metaKey || w.shiftKey || w.repeat) return null;
var y = String(w.key == null ? "" : w.key).toLowerCase();
return Object.prototype.hasOwnProperty.call(c, y) ? c[y] : null;
}
function i(w) { return w === 3 ? -1 : (w === 4 ? 1 : 0); }
function j(w, x, y) {
x = x || {}; y = y || {};
var z = w === 0 ? x.LEFT : (w === 1 ? x.MIDDLE : (w === 2 ? x.RIGHT : -1));
var A = !!(y.ctrlKey || y.metaKey || y.shiftKey);
if (z === d) return !A;
if (z === e) return A;
return false;
}
function k(w, x, y) {
x = x || {}; y = y || {};
var z = w === 0 ? x.LEFT : (w === 1 ? x.MIDDLE : (w === 2 ? x.RIGHT : -1));
var A = !!(y.ctrlKey || y.metaKey || y.shiftKey);
if (z === e) return !A;
if (z === d) return A;
return false;
}
var l = { KeyW: [1, 0, 0], KeyS: [-1, 0, 0], KeyD: [0, 1, 0], KeyA: [0, -1, 0], KeyE: [0, 0, 1], KeyQ: [0, 0, -1] };
function m(w, x) {
x = x || {};
if (!w || x.campo || !x.naTela || x.voo || x.bloqueado) return false;
if (!w.shiftKey || w.ctrlKey || w.altKey || w.metaKey) return false;
return Object.prototype.hasOwnProperty.call(l, String(w.code || ""));
}
function n(w) {
var x = [0, 0, 0]; w = w || {};
for (var y in l) if (Object.prototype.hasOwnProperty.call(l, y) && w[y]) { var z = l[y]; x[0] += z[0]; x[1] += z[1]; x[2] += z[2]; }
return x;
}
function o(w, x, y) {
var z = Math.max(b(x), 5), A = Math.min(Math.max(b(w) * 0.4, 0.3), z * 0.5);
return A * (1 + 1.5 * Math.min(Math.max(b(y), 0) / 1.5, 1));
}
function p(w) {
w = w || {};
var x = w.eixos || [0, 0, 0], y = b(w.vel) * Math.min(Math.max(b(w.dt), 0), 0.1);
if (!y || (!x[0] && !x[1] && !x[2])) return [0, 0, 0];
var z = w.olhar || [0, 0, -1], A = b(z[0]), B = b(z[2]), C = Math.sqrt(A * A + B * B);
var D = C < 0.15;
if (D) { var E = w.cimaCam || [0, 0, -1]; A = b(E[0]); B = b(E[2]); C = Math.sqrt(A * A + B * B); }
if (C < 1e-9) { A = 0; B = -1; C = 1; }
A /= C; B /= C;
var F = -B, G = A;
if (D && w.direitaCam) { var H = b(w.direitaCam[0]), I = b(w.direitaCam[2]), J = Math.sqrt(H * H + I * I); if (J > 1e-9) { F = H / J; G = I / J; } }
var K = Math.sqrt(x[0] * x[0] + x[1] * x[1] + x[2] * x[2]) || 1;
var L = x[0] / K * y, M = x[1] / K * y, N = x[2] / K * y;
return [A * L + F * M, N, B * L + G * M];
}
function q(w, x, y, z, A) {
var B = b(y) - b(w), C = b(z) - b(x), D = A == null ? f : A;
return B * B + C * C > D * D;
}
var r = 1.08;
function s(w) { return Math.max(b(w) * 0.0015, 0.005); }
function t(w) {
w = w || {};
var x = Math.max(b(w.dP), 0), y = Math.max(b(w.dAlvo), 0), z = b(w.f) || 1, A = Math.max(b(w.piso), 1e-6);
var B = b(w.minD) > 0 ? b(w.minD) : 0, C = (w.maxD == null || !isFinite(w.maxD)) ? 1e12 : b(w.maxD), D = z < 1;
var E = x * Math.abs(1 - z);
if (E >= A) {
var F = y * z;
if (F >= B && F <= C) return { modo: "escala", g: z };
if (!D) return { modo: "nada" };
}
return { modo: "avanca", avanco: (D ? 1 : -1) * Math.max(E, A) };
}
function u(w, x) {
x = x || {};
var y = x.win || (typeof window !== "undefined" ? window : null);
var z = x.doc || (typeof document !== "undefined" ? document : null);
if (!y || !z || !w) return { dispor: function () {} };
if (y.__bimMouseDispor) { try { y.__bimMouseDispor(); } catch (R) {} }
function A() { var R = w.host; return R && R.closest ? (R.closest(".bim-revit") || R) : R; }
function B() { var R = A(); return !!(R && R.isConnected && R.getClientRects().length); }
function C() {
if (z.getElementById && z.getElementById("modal-bg")) return true;
try { if (y.BimSelInst && y.BimSelInst.menuAberto && y.BimSelInst.menuAberto()) return true; } catch (R) {}
return false;
}
function D(R) { try { if (w._ctl && w._ctl.agir) w._ctl.agir(R); } catch (S) { if (typeof console !== "undefined") console.warn("BimMouse:", R, S); } }
var E = "", F = 0;
function G(R) {
if (!w.alive || w._visitante) return;
if (y.BimMouseNavUI && y.BimMouseNavUI.tomou && y.BimMouseNavUI.tomou(R)) return;
var S = R.target || {}, T = (y.BimPrevia && y.BimPrevia.hidro && y.BimPrevia.hidro()) ? y.BimInstTipos : null, U = String(R.key == null ? "" : R.key).toUpperCase(), V = Date.now();
var W = V - F < 1200 ? E + U : "";
E = /^[A-Z]$/.test(U) ? U : ""; F = V;
if (y.__bimTeclaUnica && T && T.ehAtalho && T.ehAtalho(W)) { clearTimeout(y.__bimTeclaUnica); y.__bimTeclaUnica = null; return; }
var X = h(R, { campo: g(S) || g(z.activeElement), naTela: B(), voo: !!(w.fly && w.fly.on), bloqueado: C() });
if (!X) return;
R.preventDefault();
if (T && T.prefixo && T.prefixo(U)) {
if (y.__bimTeclaUnica) clearTimeout(y.__bimTeclaUnica);
y.__bimTeclaUnica = setTimeout(function () { y.__bimTeclaUnica = null; D(X); }, T.ESPERA_MS || 450);
return;
}
D(X);
}
function H(R) { var S = A(), T = R.target; return !!(S && T && S.contains && S.contains(T) && B()); }
function I(R) {
var S = i(R.button); if (!S || !w.alive || w._visitante || !H(R)) return;
R.preventDefault();
D(S < 0 ? "abaAnterior" : "abaProxima");
}
function J(R) {
if (!i(R.button) || !w.alive || w._visitante || !H(R)) return;
R.preventDefault();
}
var K = {}, L = 0;
function M() { K = {}; L = 0; }
function N() { return !!(w.orbit && w.orbit.enabled !== false) && !(w.planta && w.planta.on); }
function O(R) {
if (!w.alive) return;
var S = R.target || {};
if (!m(R, { campo: g(S) || g(z.activeElement), naTela: B() && !w._principalOculta && N(), voo: !!(w.fly && w.fly.on), bloqueado: C() })) return;
R.preventDefault(); if (R.stopImmediatePropagation) R.stopImmediatePropagation(); else if (R.stopPropagation) R.stopPropagation();
if (!K[R.code]) { if (!L) L = Date.now(); K[R.code] = true; }
if (w._marcarAtividade) { try { w._marcarAtividade(); } catch (T) {} }
}
function P(R) {
if (R.key === "Shift") { M(); return; }
if (K[R.code]) { delete K[R.code]; var S = false; for (var T in K) if (K[T]) S = true; if (!S) L = 0; }
}
w._andarEstado = function () {
var R = false; for (var S in K) if (K[S]) R = true;
if (!R) return null;
if (!B() || w._principalOculta || (w.fly && w.fly.on) || C() || !N() || g(z.activeElement)) { M(); return null; }
return { eixos: n(K), seg: (Date.now() - L) / 1000 };
};
y.addEventListener("keydown", O, true);
y.addEventListener("keyup", P, true);
y.addEventListener("blur", M);
y.addEventListener("keydown", G, true);
y.addEventListener("mousedown", I, true);
y.addEventListener("mouseup", J, true);
y.addEventListener("auxclick", J, true);
function Q() {
y.removeEventListener("keydown", O, true);
y.removeEventListener("keyup", P, true);
y.removeEventListener("blur", M);
if (w._andarEstado) w._andarEstado = null;
y.removeEventListener("keydown", G, true);
y.removeEventListener("mousedown", I, true);
y.removeEventListener("mouseup", J, true);
y.removeEventListener("auxclick", J, true);
if (y.__bimMouseDispor === Q) y.__bimMouseDispor = null;
}
y.__bimMouseDispor = Q;
return { dispor: Q };
}
var v = {
TECLAS: c, LIMIAR_PIVO: f,
campoDeTexto: g, acaoDaTecla: h, passoLateral: i, vaiGirar: j, vaiMover: k,
TECLAS_ANDAR: l, ehTeclaAndar: m, eixosAndar: n, velAndar: o, deslocAndar: p,
passouDoLimiar: q, pisoZoom: s, passoZoom: t, PASSO_RODA: r,
instalar: u
};
a.BimMouse = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
