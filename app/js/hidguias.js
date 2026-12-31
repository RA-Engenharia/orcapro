/*RA:7b19a03b91532d30911f0cb408503920:4b33f9a6a69a74b8cbd34c736b3723d8*/
(function (a) {
"use strict";
var b = "http://www.w3.org/2000/svg";
var c = 6, d = 12, e = 0.4;
var f = { boca: 0, caixa: 0, tubo: 1, coluna: 1, ponta: 2, eixoParede: 2, face: 3, eixo: 4 };
function g(D) { return Array.isArray(D) ? D : []; }
function h(D, E) { var F = Number(D); return isFinite(F) ? F : E; }
function i(D) { return Math.round(D * 10000) / 10000; }
function j(D, E) { return Math.sqrt(Math.pow(E.x - D.x, 2) + Math.pow(E.z - D.z, 2)); }
var k = { agua_fria: "AF", agua_quente: "AQ", esgoto: "ES", ventilacao: "VE", pluvial: "AP", gas: "gás", incendio: "incêndio", dreno: "dreno", piscina: "piscina" };
function l(D) { return "tubo " + (k[D.sistema] || D.sistema) + " DN " + D.dn; }
function m(D, E) {
E = E || {};
var F = [], G = [], H = {}, I = (D && D.instalacoes) || {}, J = {};
g(E.fora).forEach(function (N) { J[String(N).replace(/^edit:/, "")] = 1; });
function K(N, O, P, Q, R) {
if (j(N, O) < 1e-6) return;
var S = P + "|" + [N.x, N.z, O.x, O.z].map(function (T) { return Math.round(T * 500); }).join(",");
if (H[S]) return; H[S] = 1;
F.push({ a: { x: i(N.x), z: i(N.z) }, b: { x: i(O.x), z: i(O.z) }, tipo: P, prio: f[P], rotulo: Q, anc: R ? { x: R.x, y: R.y, z: R.z } : null });
}
function L(N, O, P) {
K({ x: N.x, z: N.z - d }, { x: N.x, z: N.z + d }, O, P, N);
K({ x: N.x - d, z: N.z }, { x: N.x + d, z: N.z }, O, P, N);
if (isFinite(N.y)) G.push({ y: i(N.y), rotulo: P, anc: { x: N.x, y: N.y, z: N.z }, prio: f[O], inst: N.famInst != null ? N.famInst : null });
}
g(E.conectores).forEach(function (N) { if (!J[N.famInst]) L(N, "boca", "na boca " + (N.nome ? "“" + N.nome + "”" : "da peça")); });
g(I.pecas).forEach(function (N) { if (!J[N.id] && isFinite(Number(N.x))) L(N, "caixa", "na caixa/ralo"); });
g(I.trechos).forEach(function (N) {
if (J[N.id] || !N.p1 || !N.p2) return;
var O = j(N.p1, N.p2);
if (O <= 0.02) { L({ x: N.p1.x, y: Math.max(N.p1.y, N.p2.y), z: N.p1.z }, "coluna", "na coluna do " + l(N)); return; }
var P = (N.p2.x - N.p1.x) / O, Q = (N.p2.z - N.p1.z) / O;
K({ x: N.p1.x - P * c, z: N.p1.z - Q * c }, { x: N.p2.x + P * c, z: N.p2.z + Q * c }, "tubo", "no eixo do " + l(N), { x: N.p1.x, y: N.p1.y, z: N.p1.z });
[N.p1, N.p2].forEach(function (R) { L(R, "ponta", "na ponta do " + l(N)); });
});
var M = h(E.de, 0.05) / 2;
g(D && D.caixas).forEach(function (N) {
if (N.tipo !== "parede" || !(N.comprimento > 0) || J[N.id]) return;
var O = Math.cos(N.rotY || 0), P = Math.sin(N.rotY || 0), Q = O, R = -P, S = -R, T = Q, U = N.comprimento / 2 + e, V = (N.espessura || 0) / 2;
function W(X, Y, Z) { K({ x: N.cx - Q * U + S * X, z: N.cz - R * U + T * X }, { x: N.cx + Q * U + S * X, z: N.cz + R * U + T * X }, Y, Z, { x: N.cx + S * X, y: null, z: N.cz + T * X }); }
W(0, "eixoParede", "no eixo da parede");
W(V + M, "face", "encostado na face da parede"); W(-(V + M), "face", "encostado na face da parede");
});
g(D && D.eixos).forEach(function (N) { K({ x: N.x0, z: N.z0 }, { x: N.x1, z: N.z1 }, "eixo", "no eixo " + N.nome, { x: N.x0, y: null, z: N.z0 }); });
return { linhas: F, cotas: G };
}
function n(D, E) {
var F = D.b.x - D.a.x, G = D.b.z - D.a.z, H = F * F + G * G, I = ((E.x - D.a.x) * F + (E.z - D.a.z) * G) / H;
var J = { x: D.a.x + F * I, z: D.a.z + G * I };
return { x: J.x, z: J.z, u: I, d: j(E, J) };
}
function o(D, E, F) {
var G = F.b.x - F.a.x, H = F.b.z - F.a.z, I = E.x * H - E.z * G; if (Math.abs(I) < 1e-9) return null;
var J = ((F.a.x - D.x) * H - (F.a.z - D.z) * G) / I, K = ((F.a.x - D.x) * E.z - (F.a.z - D.z) * E.x) / I;
if (K < -0.001 || K > 1.001) return null;
return { x: D.x + E.x * J, z: D.z + E.z * J, t: J };
}
function p(D, E) {
var F = D.anc ? { x: D.anc.x, y: D.anc.y, z: D.anc.z } : { x: D.a.x, y: null, z: D.a.z };
return { a: F, b: { x: i(E.x), z: i(E.z) }, tipo: D.tipo, rotulo: D.rotulo };
}
function q(D, E, F) {
F = F || {};
var G = h(F.tol, 0.1), H = (E && E.linhas) || [], I = null;
if (!(G > 0)) return null;
if (F.de && F.dir) {
var J = Math.sqrt(F.dir.x * F.dir.x + F.dir.z * F.dir.z); if (!(J > 1e-9)) return null;
var K = { x: F.dir.x / J, z: F.dir.z / J };
H.forEach(function (Y) {
var Z = o(F.de, K, Y); if (!Z || Z.t < 0.02) return;
var _ = j(Z, D); if (_ > G) return;
var $ = _ + Y.prio * G * 0.2; if (!I || $ < I.s) I = { s: $, p: Z, l: Y };
});
return I ? { p: { x: i(I.p.x), z: i(I.p.z) }, guias: [p(I.l, I.p)] } : null;
}
var L = [];
H.forEach(function (Y) { var Z = n(Y, D); if (Z.u < -0.001 || Z.u > 1.001 || Z.d > G) return; L.push({ s: Z.d + Y.prio * G * 0.2, p: Z, l: Y }); });
if (!L.length) return null;
L.sort(function (Y, Z) { return Y.s - Z.s; });
var M = L[0], N = { x: M.p.x, z: M.p.z }, O = [];
var P = M.l.b.x - M.l.a.x, Q = M.l.b.z - M.l.a.z, R = Math.sqrt(P * P + Q * Q);
for (var S = 1; S < L.length; S++) {
var T = L[S].l, U = T.b.x - T.a.x, V = T.b.z - T.a.z, W = Math.sqrt(U * U + V * V);
if (Math.abs(P * V - Q * U) / (R * W) < 0.42) continue;
var X = o(M.l.a, { x: P / R, z: Q / R }, T); if (!X || j(X, D) > G * 1.6) continue;
N = { x: X.x, z: X.z }; O.push(p(T, N)); break;
}
O.unshift(p(M.l, N));
return { p: { x: i(N.x), z: i(N.z) }, guias: O };
}
function r(D, E, F) {
var G = null;
g(E && E.cotas).forEach(function (H) { var I = Math.abs(H.y - D); if (I > F) return; var J = I + H.prio * F * 0.2; if (!G || J < G.s) G = { s: J, c: H }; });
return G ? { y: G.c.y, rotulo: "na altura " + G.c.rotulo.replace(/^na |^encostado na /, "da ").replace(/^no /, "do "), anc: G.c.anc } : null;
}
var s = null, t = null, u = null;
function v() {
if (s && s.parentNode) return s;
s = document.createElementNS(b, "svg"); s.setAttribute("class", "hid-guias"); s.setAttribute("aria-hidden", "true");
s.style.cssText = "position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:40;pointer-events:none;display:none"; document.body.appendChild(s);
return s;
}
function w(D, E, F, G) { var H = document.createElementNS(b, E); Object.keys(F).forEach(function (I) { H.setAttribute(I, F[I]); }); if (G != null) H.textContent = G; D.appendChild(H); return H; }
function x() { u = null; if (t) { cancelAnimationFrame(t); t = null; } if (!s) return; s.style.display = "none"; while (s.firstChild) s.removeChild(s.firstChild); }
function y() {
if (!u) return;
var D = a.BimInstCon, E = D && D._projetor ? D._projetor() : null, F = document.querySelector('.bim-tela[data-ativa="1"]');
var G = v(); while (G.firstChild) G.removeChild(G.firstChild);
if (!E || !F) { G.style.display = "none"; return; }
var H = F.getBoundingClientRect(), I = u.y, J = 0;
u.guias.forEach(function (K, L) {
var M = E({ x: K.a.x, y: K.a.y == null ? I : K.a.y, z: K.a.z }), N = E({ x: K.b.x, y: K.b.y == null ? I : K.b.y, z: K.b.z });
if (!M || !N || M.atras || N.atras) return;
var O = N.x - M.x, P = N.y - M.y, Q = Math.sqrt(O * O + P * P);
var R = Q > 1 ? O / Q * 40 : 0, S = Q > 1 ? P / Q * 40 : 0;
w(G, "line", { x1: M.x, y1: M.y, x2: N.x + R, y2: N.y + S, stroke: "#d6007e", "stroke-width": 1.2, "stroke-dasharray": "7 4", "class": "hg-linha", "data-tipo": K.tipo });
if (Q > 6) w(G, "rect", { x: M.x - 3.5, y: M.y - 3.5, width: 7, height: 7, fill: "none", stroke: "#d6007e", "stroke-width": 1.5, "class": "hg-ref" });
w(G, "circle", { cx: N.x, cy: N.y, r: 4, fill: "none", stroke: "#d6007e", "stroke-width": 1.5, "class": "hg-ponto" });
var T = Math.max(H.left + 4, Math.min(H.right - 200, N.x + 12)), U = Math.max(H.top + 14, Math.min(H.bottom - 6, N.y - 12 - L * 16));
w(G, "text", { x: T, y: U, fill: "#a3005f", stroke: "#fff", "stroke-width": 3.5, "paint-order": "stroke", "font-size": 12, "font-weight": 600, "font-family": "sans-serif", "class": "hg-nome" }, "alinhado " + K.rotulo);
J++;
});
G.style.display = J ? "" : "none";
}
function z(D, E, F) {
if (typeof document === "undefined") return;
if (!D || !D.length) { x(); return; }
u = { guias: D, y: h(E, 0), vivo: F || null }; y();
if (!t && typeof requestAnimationFrame === "function") { var G = function () { t = null; if (!u) return; if (u.vivo && !u.vivo()) { x(); return; } y(); t = requestAnimationFrame(G); }; t = requestAnimationFrame(G); }
}
var A = false;
if (typeof window !== "undefined" && window.addEventListener) {
window.addEventListener("keydown", function (D) { if (D.key === "Alt") A = true; }, true);
window.addEventListener("keyup", function (D) { if (D.key === "Alt") A = false; }, true);
window.addEventListener("blur", function () { A = false; });
}
function B(D) { return !!(A || (D && D.altKey)); }
var C = { suspenso: B, referencias: m, encaixar: q, cota: r, desenhar: z, limpar: x, atual: function () { return u; }, PRIO: f };
a.HidGuias = C;
if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
