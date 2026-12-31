/*RA:6100768b16e72ac8abc753291a87f0cc:4db2fb46e0d416f2632874089876bc51*/
(function (a) {
"use strict";
var b = "http://www.w3.org/2000/svg";
var c = 0.02;
function d(E, F) { if (a[E]) return a[E]; if (typeof require === "function") { try { return require(F); } catch (G) {} } return null; }
function e(E) { return Array.isArray(E) ? E : []; }
function f(E, F) { var G = Number(E); return isFinite(G) ? G : F; }
function g(E) { return Math.round(E * 10000) / 10000; }
function h(E) { return { x: f(E.x, 0), y: f(E.y, 0), z: f(E.z, 0) }; }
function i(E, F) { return Math.sqrt(Math.pow(F.x - E.x, 2) + Math.pow(F.y - E.y, 2) + Math.pow(F.z - E.z, 2)); }
function j(E, F) { return Math.sqrt(Math.pow(F.x - E.x, 2) + Math.pow(F.z - E.z, 2)); }
function k(E, F) { return (Math.round(E * Math.pow(10, F)) / Math.pow(10, F)).toFixed(F).replace(".", ","); }
function l(E) { return e(E && E.instalacoes && E.instalacoes.trechos); }
function m(E, F) {
var G = d("HidCores", "./bimcoreshid.js"); if (G && G.doTrecho) return G.doTrecho(E);
var H = F && F[E.sistema]; return (H && H.cor) || "#2d6a9c";
}
function n(E, F) {
var G = F.BimInst || d("BimInst", "./biminst.js"), H = F.previa || d("BimTuboPrevia", "./bimtuboprevia.js");
var I = (G && G.SISTEMAS) || {}, J = (G && G.MATERIAIS) || {};
var K = h(E.p1), L = h(E.p2), M = i(K, L), N = j(K, L);
var O = H && H.deTubo ? H.deTubo(E, F.geo || d("HidGeo", "./biminstgeo.js"), J) : Math.max(0.01, f(E.dn, 20) / 1000);
var P = N <= c, Q = I[E.sistema] || {};
var R = null;
if (!P && (Q.gravidade || Math.abs(K.y - L.y) > 0.001)) R = (K.y - L.y) / N * 100;
return { id: E.id, sistema: E.sistema, dn: E.dn, material: E.material, p1: K, p2: L, L: M, Lh: N, de: O, cor: m(E, I), vertical: P, decl: R, gravidade: !!Q.gravidade };
}
function o(E, F, G) {
G = G || {};
var H = {}, I = {}, J = {}, K = [], L = [];
l(E).forEach(function (P) { H[P.id] = P; });
e(F).forEach(function (P) {
if (!P) return;
if (P.op === "trecho" && P.p1 && P.p2) { I[P.id] = P; delete J[P.id]; }
else if (P.op === "apagar") e(P.ids || [P.id]).forEach(function (Q) { J[Q] = 1; delete I[Q]; });
else if ((P.op === "mover" || P.op === "peca") && isFinite(Number(P.cx != null ? P.cx : P.x))) L.push({ id: P.id, x: f(P.cx != null ? P.cx : P.x, 0), y: f(P.y, 0), z: f(P.cz != null ? P.cz : P.z, 0) });
});
Object.keys(I).forEach(function (P) {
var Q = H[P], R = I[P], S = n({ id: P, sistema: R.sistema || (Q && Q.sistema), dn: R.dn != null ? R.dn : (Q && Q.dn), material: R.material || (Q && Q.material), larg: R.larg, p1: R.p1, p2: R.p2 }, G);
S.novo = !Q; S.L0 = Q ? i(Q.p1, Q.p2) : null;
if (Q && i(Q.p1, S.p1) < 0.001 && i(Q.p2, S.p2) < 0.001 && f(Q.dn, 0) === f(S.dn, 0)) return;
K.push(S);
});
var M = l(E).filter(function (P) { return !I[P.id] && !J[P.id]; });
var N = [], O = {};
K.forEach(function (P) {
[P.p1, P.p2].forEach(function (Q) {
var R = P.sistema + "|" + Math.round(Q.x * 50) + "," + Math.round(Q.y * 50) + "," + Math.round(Q.z * 50); if (O[R]) return;
var S = K.concat(M).some(function (T) { return T.id !== P.id && T.sistema === P.sistema && T.p1 && T.p2 && (i(T.p1, Q) <= c || i(T.p2, Q) <= c || p(T, Q)); });
if (S) { O[R] = 1; N.push({ x: Q.x, y: Q.y, z: Q.z, de: P.de, cor: P.cor }); }
});
});
return { tubos: K, nos: N, marcas: L };
}
function p(E, F) {
var G = E.p2.x - E.p1.x, H = E.p2.y - E.p1.y, I = E.p2.z - E.p1.z, J = G * G + H * H + I * I; if (J <= c * c) return false;
var K = ((F.x - E.p1.x) * G + (F.y - E.p1.y) * H + (F.z - E.p1.z) * I) / J; if (K <= 0 || K >= 1) return false;
return i({ x: E.p1.x + G * K, y: E.p1.y + H * K, z: E.p1.z + I * K }, F) <= c;
}
function q(E, F, G, H) {
var I = {}; e(F).forEach(function (K) { I[String(K).replace(/^edit:/, "")] = 1; });
function J(K) { return { x: g(K.x + f(G.x, 0)), y: g(K.y + f(G.y, 0)), z: g(K.z + f(G.z, 0)) }; }
return l(E).filter(function (K) { return I[K.id]; }).map(function (K) {
return { op: "trecho", id: K.id, sistema: K.sistema, dn: K.dn, material: K.material, p1: H && H !== "p1" ? h(K.p1) : J(K.p1), p2: H && H !== "p2" ? h(K.p2) : J(K.p2) };
});
}
function r(E) {
if (!E) return "";
var F = "DN " + E.dn + " · " + k(E.L, 2) + " m";
if (E.L0 != null && Math.abs(E.L - E.L0) >= 0.005) F += " (" + (E.L > E.L0 ? "+" : "−") + k(Math.abs(E.L - E.L0), 2) + ")";
if (E.vertical) F += " · vertical";
else if (E.decl != null) {
if (Math.abs(E.decl) < 0.05) F += E.gravidade ? " · sem caimento" : "";
else F += E.decl > 0 || !E.gravidade ? " · caimento " + k(Math.abs(E.decl), 1) + " %" : " · SOBE " + k(Math.abs(E.decl), 1) + " % contra o escoamento";
}
return F;
}
function s() { return typeof document === "undefined" ? null : document.querySelector('.bim-tela[data-ativa="1"]'); }
function t() { var E = a.BimInstCon; return E && E._projetor ? E._projetor() : null; }
function u(E) {
var F = /^#([0-9a-f]{6})$/i.exec(String(E || "")); if (!F) return "#123";
var G = parseInt(F[1], 16), H = 0.55; return "rgb(" + Math.round((G >> 16) * H) + "," + Math.round(((G >> 8) & 255) * H) + "," + Math.round((G & 255) * H) + ")";
}
function v(E, F, G) {
var H = 0;
[[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(function (I) {
var J = E({ x: F.x + I[0], y: F.y + I[1], z: F.z + I[2] }); if (J && G) H = Math.max(H, Math.sqrt(Math.pow(J.x - G.x, 2) + Math.pow(J.y - G.y, 2)));
});
return H;
}
var w = null, x = 0, y = null;
function z() {
if (w && w.parentNode) return w;
w = document.createElementNS(b, "svg"); w.setAttribute("class", "bim-tubo-arraste"); w.setAttribute("aria-hidden", "true");
w.style.cssText = "position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:38;pointer-events:none;display:none"; document.body.appendChild(w);
return w;
}
function A(E, F, G, H) { var I = document.createElementNS(b, F); Object.keys(G).forEach(function (J) { I.setAttribute(J, G[J]); }); if (H != null) I.textContent = H; E.appendChild(I); return I; }
function B() { y = null; if (!w) return; w.style.display = "none"; while (w.firstChild) w.removeChild(w.firstChild); }
function C(E, F) {
F = F || {};
if (typeof document === "undefined") return 0;
var G = F.pr || t(), H = F.vista || s();
if (!E || !G || !H || !(E.tubos.length || E.marcas.length)) { B(); return 0; }
var I = z(); while (I.firstChild) I.removeChild(I.firstChild);
var J = H.getBoundingClientRect(), K = "bta-clip-" + (++x);
var L = A(A(I, "defs", {}), "clipPath", { id: K }); A(L, "rect", { x: J.left, y: J.top, width: J.width, height: J.height });
var M = A(I, "g", { "clip-path": "url(#" + K + ")" }), N = 0, O = [];
E.tubos.forEach(function (P) {
var Q = G(P.p1), R = G(P.p2); if (!Q || !R || Q.atras || R.atras) return;
var S = { x: (P.p1.x + P.p2.x) / 2, y: (P.p1.y + P.p2.y) / 2, z: (P.p1.z + P.p2.z) / 2 }, T = Math.max(3, P.de * v(G, S, G(S)));
var U = F.erro ? "#c62828" : u(P.cor), V = { "data-trecho": P.id, "data-de": P.de, "data-comp": g(P.L), "data-cor": P.cor, "data-largura": g(T) };
function W($) { var aa = {}; Object.keys(V).forEach(function (ba) { aa[ba] = V[ba]; }); Object.keys($).forEach(function (ba) { aa[ba] = $[ba]; }); return aa; }
if (Math.sqrt(Math.pow(R.x - Q.x, 2) + Math.pow(R.y - Q.y, 2)) < T / 2) {
A(M, "circle", W({ cx: Q.x, cy: Q.y, r: Math.max(3, T / 2), fill: P.cor, "fill-opacity": 0.75, stroke: U, "stroke-width": 2, "class": "bta-tubo bta-topo" }));
} else {
var X = { x1: Q.x, y1: Q.y, x2: R.x, y2: R.y, "stroke-linecap": "butt" };
var Y = { stroke: U, "stroke-width": T + 2.5, "class": "bta-borda" }; if (F.erro) Y["stroke-dasharray"] = "8 5";
Object.keys(X).forEach(function ($) { Y[$] = X[$]; }); A(M, "line", Y);
var Z = W({ stroke: P.cor, "stroke-width": T, "stroke-opacity": F.erro ? 0.5 : 0.92, "class": "bta-tubo" }); Object.keys(X).forEach(function ($) { Z[$] = X[$]; }); A(M, "line", Z);
if (T >= 7) { var _ = { stroke: "#fff", "stroke-width": T * 0.22, "stroke-opacity": 0.55, "class": "bta-brilho" }; Object.keys(X).forEach(function ($) { _[$] = X[$]; }); A(M, "line", _); }
}
N++; O.push({ id: P.id, texto: r(P) });
});
E.nos.forEach(function (P) {
var Q = G(P); if (!Q || Q.atras) return; var R = Math.max(4, P.de * v(G, P, Q));
A(M, "circle", { cx: Q.x, cy: Q.y, r: R * 0.66, fill: P.cor, stroke: F.erro ? "#c62828" : u(P.cor), "stroke-width": 1.5, "class": "bta-no" });
});
E.marcas.forEach(function (P) {
var Q = G(P); if (!Q || Q.atras) return;
A(M, "circle", { cx: Q.x, cy: Q.y, r: 8, fill: "rgba(56,189,248,.35)", stroke: "#0b5d80", "stroke-width": 1.5, "class": "bta-peca" }); N++;
});
I.style.display = N ? "" : "none";
y = { tubos: N, medidas: O, erro: !!F.erro };
return N;
}
var D = { quadro: o, translado: q, medida: r, desenhar: C, limpar: B, ultimo: function () { return y; }, TOL: c };
a.BimTuboArraste = D;
if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
