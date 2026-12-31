/*RA:1f71daf6c1cc8d862fb0f49f860e3aea:204fdccb6a29f6c6e0775a45db2115a1*/
(function (a) {
"use strict";
var b = 5;
var c = 20;
function d(z) { return typeof z === "number" && isFinite(z); }
function e(z, A) { var B = Number(String(z == null ? "" : z).replace(",", ".")); return z == null || z === "" || !isFinite(B) ? A : B; }
function f(z) {
z = z || {};
if (!z.vista || z.vista === "3d") return Math.round(e(z.esp3d, 0.3) * 1e4) / 1e4;
var A = e(z.escala, 50); if (!(A > 0)) A = 50;
var B = e(z.espPapel, 7); if (!(B > 0)) B = 7;
return Math.round(B * A / 1000 * 1e4) / 1e4;
}
function g(z, A, B, C) {
var D = h(z), E = h(A);
var F = Math.abs(E[0] - D[0]), G = Math.abs(B === "xy" ? E[1] - D[1] : E[2] - D[2]);
if (C) return "alinhada";
var H = Math.max(F, G); if (H < 1e-9) return "h";
if (Math.min(F, G) <= H * Math.tan(b * Math.PI / 180)) return F >= G ? "h" : "v";
return "alinhada";
}
function h(z) { return Array.isArray(z) ? [e(z[0], 0), e(z[1], 0), e(z[2], 0)] : [e(z.x, 0), e(z.y, 0), e(z.z, 0)]; }
function i(z) { var A = Math.sqrt(z[0] * z[0] + z[1] * z[1] + z[2] * z[2]); return A < 1e-12 ? null : [z[0] / A, z[1] / A, z[2] / A]; }
function j(z, A, B, C, D) {
var E = i(h(z)) || [1, 0, 0];
var F = Math.abs(E[1]) > 0.9 ? [1, 0, 0] : i([-E[2], 0, E[0]]) || [1, 0, 0];
var G = h(A), H = 0;
function I(L, M) { var N = h(L), O = M ? [N[0] - G[0], N[1] - G[1], N[2] - G[2]] : [G[0] - N[0], G[1] - N[1], G[2] - N[2]]; return O[0] * F[0] + O[1] * F[1] + O[2] * F[2]; }
if (B) { var J = I(B, false); if (Math.abs(J) > 1e-6) H = J > 0 ? 1 : -1; }
if (!H && C) { var K = I(C, true); if (Math.abs(K) > 1e-6) H = K > 0 ? 1 : -1; }
if (!H) H = D ? -1 : 1;
return [F[0] * H, F[1] * H, F[2] * H];
}
function k(z, A, B) {
if (B) return null;
var C = h(z), D = h(A), E = [Math.abs(D[0] - C[0]), Math.abs(D[1] - C[1]), Math.abs(D[2] - C[2])], F = Math.max(E[0], E[1], E[2]);
if (F < 1e-9) return null;
var G = E.indexOf(F), H = Math.tan(b * Math.PI / 180);
for (var I = 0; I < 3; I++) if (I !== G && E[I] > F * H) return null;
var J = [0, 0, 0]; J[G] = 1; return J;
}
function l(z, A) {
var B = i(z), C = i(A); if (!B || !C) return 0;
var D = Math.abs(B[0] * C[0] + B[1] * C[1] + B[2] * C[2]); if (D > 1) D = 1;
return Math.acos(D) * 180 / Math.PI;
}
function m() { return { pts: [], feitas: [] }; }
function n(z, A, B) {
var C = (z && z.pts ? z.pts : []).map(h), D = h(A), E = d(B) ? B : c;
if (!C.length) return { acao: "inicia", pts: [D], fechada: null };
var F = C[C.length - 1], G = [D[0] - F[0], D[1] - F[1], D[2] - F[2]];
if (!i(G)) return { acao: "ignora", pts: C, fechada: null };
if (C.length < 2) return { acao: "estende", pts: C.concat([D]), fechada: null };
var H = [F[0] - C[0][0], F[1] - C[0][1], F[2] - C[0][2]];
if (l(H, G) > E) return { acao: "vira", pts: [F, D], fechada: C };
return { acao: "estende", pts: C.concat([D]), fechada: null };
}
function o(z, A) { return Math.atan2(-A, z) * 180 / Math.PI; }
function p(z) {
var A = ((Math.round(z) % 360) + 360) % 360;
if (A === 0 || A === 180) return "Horizontal";
if (A === 90 || A === 270) return "Vertical";
return "45°";
}
function q(z, A, B) {
if (!z || !A || !B) return null;
var C = A.x - z.x, D = A.z - z.z, E = Math.sqrt(C * C + D * D);
var F = !!B.ctrl, G = !!B.shift;
if (!F && !G) return null;
if (E < 1e-9) return { p: { x: z.x, z: z.z }, tipo: F ? (G ? "45" : "hv") : "orto", rotulo: F ? (G ? "45°" : "Horizontal") : "Ortogonal", graus: 0 };
if (F && G) {
var H = o(C, D), I = Math.round(H / 45) * 45, J = (H - I) * Math.PI / 180, K = E * Math.cos(J), L = I * Math.PI / 180;
var M = { x: z.x + K * Math.cos(L), z: z.z - K * Math.sin(L) };
if (Math.abs(M.x - z.x) < 1e-12) M.x = z.x; if (Math.abs(M.z - z.z) < 1e-12) M.z = z.z;
return { p: M, tipo: "45", rotulo: p(I) === "45°" ? "45°" : p(I), graus: ((I % 360) + 360) % 360 };
}
if (F) {
var N = Math.abs(C) >= Math.abs(D);
return { p: N ? { x: A.x, z: z.z } : { x: z.x, z: A.z }, tipo: "hv", rotulo: N ? "Horizontal" : "Vertical", graus: N ? (C >= 0 ? 0 : 180) : (D <= 0 ? 90 : 270) };
}
var O = Math.abs(C) >= Math.abs(D);
return { p: O ? { x: A.x, z: z.z } : { x: z.x, z: A.z }, tipo: "orto", rotulo: "Ortogonal", graus: O ? 0 : 90 };
}
var r = { ctrl: false, shift: false };
function s() { return { ctrl: r.ctrl, shift: r.shift }; }
function t(z) { return { ctrl: !!(z && (z.ctrlKey || z.metaKey)) || r.ctrl, shift: !!(z && z.shiftKey) || r.shift }; }
var u = [];
function v(z) { if (typeof z === "function") u.push(z); }
function w(z) { u.forEach(function (A) { try { A(z, s()); } catch (B) {} }); }
if (typeof document !== "undefined" && document.addEventListener) {
var x = function (z, A) {
var B = r.ctrl + ":" + r.shift;
if (z.key === "Control" || z.key === "Meta") r.ctrl = A;
else if (z.key === "Shift") r.shift = A;
else { r.ctrl = !!(z.ctrlKey || z.metaKey); r.shift = !!z.shiftKey; }
if (B !== r.ctrl + ":" + r.shift) w(z);
};
document.addEventListener("keydown", function (z) { x(z, true); }, true);
document.addEventListener("keyup", function (z) { x(z, false); }, true);
if (typeof window !== "undefined" && window.addEventListener) window.addEventListener("blur", function () { if (r.ctrl || r.shift) { r.ctrl = r.shift = false; w({}); } });
}
var y = {
LIMIAR_VIRAR: c,
offsetPadrao: f, direcaoAuto: g, ladoFora: j, eixoAuto: k,
novaCadeia: m, acrescentar: n, angEntre: l,
travaAngulo: q, teclas: s, dasTeclas: t, aoMudar: v,
_setTeclas: function (z, A) { r.ctrl = !!z; r.shift = !!A; }
};
a.BimCotaRapida = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
