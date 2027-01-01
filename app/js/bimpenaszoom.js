/*RA:2f4199b74c5d62e2209bae3753cfbd93:b422018372e32dcb632a711230ad67b3*/
(function (a) {
"use strict";
var b = 96 / 25.4;
var c = 1;
var d = 0.35, e = 0.2, f = 2, g = 1.25, h = 4.5, i = 3, j = 2;
var k = 0.25, l = 0.6, m = 0.5, n = 0.65;
function o(M, N) {
var O = M >= d ? f : M >= e ? g : c, P = M >= d ? n : m;
var Q = N == null ? 1 : Math.max(0, Math.min(1, (N - k) / (l - k)));
return O * (P + (1 - P) * Q);
}
var p = 2.5;
var q = h;
function r(M) { return M >= d ? h : M >= e ? i : j; }
function s(M, N) {
var O = +M, P = +N;
if (!(O > 0) || !(P > 0)) return b;
return O * P / 1000;
}
function t(M, N, O) {
var P = N > 0 ? N * b : +M;
if (!(P > 0)) P = c;
var Q = (O > 0 ? O : b) / b;
var R = P * Q;
var S = Math.max(c * m, Math.min(r(P / b + 1e-9), P * p));
return Math.round(Math.max(o(N > 0 ? N : P / b, Q), Math.min(S, R)) * 1000) / 1000;
}
function u(M, N) {
var O = N > 0 ? N : 1; if (M * O < 1.5) return M * O < 0.95 ? M : 1 / O;
return Math.max(1, Math.round(M * O)) / O;
}
var v = 5, w = 2.5;
function x(M) {
var N = +M;
if (!(N > 0)) return { linha: 1, tom: 0 };
if (N >= v) return { linha: 1, tom: 0 };
if (N <= w) return { linha: 0, tom: 0.22 };
var O = (N - w) / (v - w);
return { linha: Math.round((0.15 + 0.85 * O) * 100) / 100, tom: Math.round(0.22 * (1 - O) * 100) / 100 };
}
var y = 4, z = 4, A = 4, B = 3, C = 1;
function D(M) {
var N = " " + String(M || "") + " ";
if (/ d2-amb-nome /.test(N) || / d2-proj-seta-tx /.test(N)) return "nome";
if (/ a7-tx /.test(N)) return "anotacao";
if (/ d2-cota-tx /.test(N)) return "cota";
if (/ d2-(tit-tx|tit-esc|leg-tit|leg-tx|amb-leg-tit|amb-leg-tx) /.test(N)) return "titulo";
return "resto";
}
var E = 2.5;
function F(M, N, O) {
var P = +M, Q = D(N);
var R = Q === "nome" ? y : Q === "cota" ? z : Q === "titulo" ? y : Q === "anotacao" ? B : A;
if (O > 0 && O < E && Q !== "anotacao") R *= Math.max(0.6, O / E);
if (!(P > 0)) return { visivel: false, opacidade: 0, tipo: Q };
if (P >= R + C) return { visivel: true, opacidade: 1, tipo: Q };
if (P < R) return { visivel: false, opacidade: 0, tipo: Q };
return { visivel: true, opacidade: Math.round((0.35 + 0.65 * (P - R) / C) * 100) / 100, tipo: Q };
}
var G = { PX_MM_REAL: b, PISO_PX: c, TETO_PX: q, pxPorMmPapel: s, larguraPx: t, nitida: u,
hachura: x, texto: F, classeTexto: D, HACH_CHEIA: v, HACH_TOM: w };
var H = "http://www.w3.org/2000/svg";
var I = /(^|\s)d2-(pick|alca|sel-l|marca-sel|elastico|snap)[a-z0-9-]*(\s|$)/;
function J(M, N) {
if (N > 0) return +N;
var O = M.querySelector(".d2-tit-esc");
var P = O && /1\s*:\s*(\d+)/.exec(O.textContent || "");
return P ? +P[1] : 0;
}
function K(M, N) {
if (!M || !M.getScreenCTM) return false;
N = N || {};
var O;
if (N.escalaTela > 0) O = +N.escalaTela;
else { var P = M.getScreenCTM(); if (!P || !(P.a > 0)) return false; O = P.a; }
var Q = J(M, N.escala); if (!(Q > 0)) return false;
var R = s(O, Q);
if (M._pzUlt && Math.abs(M._pzUlt - O) / O < 0.004 && !N.forcar) return false;
M._pzUlt = O;
var S = M.querySelectorAll('[vector-effect="non-scaling-stroke"]'), T, U, V, W, X;
var Y, Z, _ = M.ownerDocument && M.ownerDocument.defaultView, $ = (_ && _.devicePixelRatio) || 1, aa = !!(a.BimAparencia && a.BimAparencia.ligada());
for (T = 0; T < S.length; T++) {
U = S[T]; Y = U._pz;
if (Y === undefined) {
Y = null;
if (!I.test(U.getAttribute("class") || "")) {
V = U.getAttribute("data-pz0");
if (V === null) { V = U.getAttribute("stroke-width"); if (V !== null) U.setAttribute("data-pz0", V); }
if (V !== null) { X = parseFloat(V); W = parseFloat(U.getAttribute("data-mm")); Y = { b: X, mm: W > 0 ? W : 0 }; }
}
U._pz = Y;
}
if (!Y) continue;
Z = (aa ? a.BimAparencia.larguraPx(Y.b, Y.mm, R, $) : u(t(Y.b, Y.mm, R), $)) + "px";
if (U._pzW !== Z) { U._pzW = Z; U.style.strokeWidth = Z; }
}
var ba = M.querySelectorAll("pattern"), ca, da, ea, fa, ga, ha;
for (T = 0; T < ba.length; T++) {
ca = ba[T]; da = parseFloat(ca.getAttribute("width")); if (!(da > 0)) continue;
ea = x(da * O);
ha = ca.querySelector("rect[data-pz-tom]");
if (!ha) {
ha = M.ownerDocument.createElementNS(H, "rect");
ha.setAttribute("data-pz-tom", "1"); ha.setAttribute("width", ca.getAttribute("width")); ha.setAttribute("height", ca.getAttribute("height") || ca.getAttribute("width"));
ha.style.fill = "var(--d2-tinta,#000000)"; ha.setAttribute("fill-opacity", "0"); ha.setAttribute("stroke", "none");
ca.insertBefore(ha, ca.firstChild);
}
if (ca._pzT === ea.tom && ca._pzL === ea.linha) continue;
ca._pzT = ea.tom; ca._pzL = ea.linha;
ha.setAttribute("fill-opacity", String(ea.tom));
fa = ca.querySelectorAll("line, path");
for (ga = 0; ga < fa.length; ga++) fa[ga].style.strokeOpacity = ea.linha;
}
var ia = M.querySelectorAll("text"), ja, ka, la, ma, na;
for (T = 0; T < ia.length; T++) {
ja = ia[T];
ka = ja.getAttribute("data-pz-h");
if (ka === null) {
ma = ja.getAttribute("transform") || ""; na = /scale\(\s*([0-9.eE+-]+)/.exec(ma);
ka = na ? 100 * parseFloat(na[1]) : parseFloat(ja.getAttribute("font-size")) || 0;
ja.setAttribute("data-pz-h", String(ka));
}
ka = parseFloat(ka); if (!(ka > 0)) continue;
la = F(ka * O, ja.getAttribute("class"), N.modelo ? ka * 1000 / Q : 0);
var oa = la.visivel ? "" : "none", pa = la.visivel && la.opacidade < 1 ? String(la.opacidade) : "";
if (ja._pzD !== oa) { ja._pzD = oa; ja.style.display = oa; }
if (ja._pzO !== pa) { ja._pzO = pa; ja.style.opacity = pa; }
}
var qa = 2.4 * R < A ? "1" : ""; if ((M.getAttribute("data-pz-longe") || "") !== qa) { if (qa) M.setAttribute("data-pz-longe", "1"); else M.removeAttribute("data-pz-longe"); }
return true;
}
var L = { motor: G, aplicar: K };
L.pxPorMmPapel = s; L.larguraPx = t; L.hachura = x; L.texto = F;
a.BimPenasZoom = L;
if (typeof module !== "undefined" && module.exports) module.exports = L;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
