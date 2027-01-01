/*RA:64fada28fb128317263415cc555e351c:bd8eca785ea52af3c32bc06137f240d5*/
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
if (U._pzT0 === undefined) { var ba = U.getAttribute("data-traco"); U._pzT0 = ba ? ba.split(/[\s,]+/).map(Number).filter(function (ta) { return ta >= 0; }) : null; U._pzMarca = !!(U._pzT0 && / d2-eixo /.test(" " + U.getAttribute("class") + " ") && U.parentNode && / d2-marca /.test(" " + U.parentNode.getAttribute("class") + " ")); }
if (U._pzT0) {
var ca = aa ? a.BimAparencia.tracoPx(U._pzMarca ? [2.38125, 1.5875] : U._pzT0.map(function (ta) { return ta * O / R; }), R, parseFloat(Z)) : "";
if (U._pzD !== ca && (ca || U._pzD)) { U._pzD = ca; U.style.strokeDasharray = ca; U.style.strokeLinecap = ca ? "butt" : ""; }
}
}
var da = M.querySelectorAll("pattern"), ea, fa, ga, ha, ia, ja;
for (T = 0; T < da.length; T++) {
ea = da[T]; fa = parseFloat(ea.getAttribute("width")); if (!(fa > 0)) continue;
ga = x(fa * O);
ja = ea.querySelector("rect[data-pz-tom]");
if (!ja) {
ja = M.ownerDocument.createElementNS(H, "rect");
ja.setAttribute("data-pz-tom", "1"); ja.setAttribute("width", ea.getAttribute("width")); ja.setAttribute("height", ea.getAttribute("height") || ea.getAttribute("width"));
ja.style.fill = "var(--d2-tinta,#000000)"; ja.setAttribute("fill-opacity", "0"); ja.setAttribute("stroke", "none");
ea.insertBefore(ja, ea.firstChild);
}
if (ea._pzT === ga.tom && ea._pzL === ga.linha) continue;
ea._pzT = ga.tom; ea._pzL = ga.linha;
ja.setAttribute("fill-opacity", String(ga.tom));
ha = ea.querySelectorAll("line, path");
for (ia = 0; ia < ha.length; ia++) ha[ia].style.strokeOpacity = ga.linha;
}
var ka = M.querySelectorAll("text"), la, ma, na, oa, pa;
for (T = 0; T < ka.length; T++) {
la = ka[T];
ma = la.getAttribute("data-pz-h");
if (ma === null) {
oa = la.getAttribute("transform") || ""; pa = /scale\(\s*([0-9.eE+-]+)/.exec(oa);
ma = pa ? 100 * parseFloat(pa[1]) : parseFloat(la.getAttribute("font-size")) || 0;
la.setAttribute("data-pz-h", String(ma));
}
ma = parseFloat(ma); if (!(ma > 0)) continue;
na = F(ma * O, la.getAttribute("class"), N.modelo ? ma * 1000 / Q : 0);
var qa = na.visivel ? "" : "none", ra = na.visivel && na.opacidade < 1 ? String(na.opacidade) : "";
if (la._pzD !== qa) { la._pzD = qa; la.style.display = qa; }
if (la._pzO !== ra) { la._pzO = ra; la.style.opacity = ra; }
}
var sa = 2.4 * R < A ? "1" : ""; if ((M.getAttribute("data-pz-longe") || "") !== sa) { if (sa) M.setAttribute("data-pz-longe", "1"); else M.removeAttribute("data-pz-longe"); }
return true;
}
var L = { motor: G, aplicar: K };
L.pxPorMmPapel = s; L.larguraPx = t; L.hachura = x; L.texto = F;
a.BimPenasZoom = L;
if (typeof module !== "undefined" && module.exports) module.exports = L;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
