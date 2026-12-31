/*RA:238d02be17cbef35caf246a3391b8cdd:3c922da8769e0f5e78e4a980351f3cdc*/
(function (a) {
"use strict";
function b(l) { return Array.isArray(l) ? l : []; }
function c(l) { return l == null ? "" : String(l); }
function d(l) { return typeof l === "number" && isFinite(l); }
var e = { rev: [0.13, 0.13, 0.14], revClaro: [0.62, 0.60, 0.56], col: [0.82, 0.72, 0.48], base: [0.52, 0.52, 0.50], sub: [0.66, 0.56, 0.40], ref: [0.50, 0.34, 0.22], outra: [0.45, 0.45, 0.45], calcada: [0.70, 0.68, 0.64] };
var f = { rev: "Revestimento", col: "Colchão", base: "Base", sub: "Sub-base", ref: "Reforço do subleito" };
function g(l) { var m = c(l.id).split("~")[0]; return e[m] ? m : "outra"; }
function h(l, m, n) {
if (n) return e.calcada;
var o = g(l);
if (o === "rev" && !/CBUQ|BETUMIN|ASF|PR[ÉE]-?MIST|PENETRA/i.test(c(l.material))) return e.revClaro;
return e[o];
}
function i(l, m) {
m = m || {};
var n = [], o = {}, p = b(l && l.estacoes).filter(function (y) { return y && y.ok && y.perfil && b(y.perfil.trechos).length; });
if (!p.length) return n;
var q = l.def && l.def.tipos ? l.def.tipos[l.def.tipoPadrao] : null;
function r(y, z) {
if (!o[z]) { o[z] = { id: "pav_camada|" + z, cls: "pav_camada", material: "pav_camada", pos: [], nor: [], uv: [], col: [], idx: [], pbr: { slug: null, cor: y, rug: 0.95, metal: 0 } }; n.push(o[z]); }
return o[z];
}
function s(y, z, A, B, C, D, E, F) {
var G = y.pos.length / 3; [z, A, B, C].forEach(function (H) { y.pos.push(H[0], H[1], H[2]); y.nor.push(D, E, F); y.col.push(1, 1, 1); });
y.uv.push(0, 0, 1, 0, 1, 1, 0, 1); y.idx.push(G, G + 1, G + 2, G, G + 2, G + 3);
}
function t(y, z, A) { return [y.x + y.nn[0] * z, A, y.z + y.nn[1] * z]; }
function u(y, z) {
var A = y.nn[1] * z, B = -y.nn[0] * z, C = (l.def && l.def.tipos && l.def.tipos[y.tipoId]) || q;
b(y.perfil.trechos).forEach(function (D) {
var E = D.camadas ? b(C && C.camadas) : (D.cls === "calcada" ? b(C && C.camadasCalcada) : []), F = D.cls === "calcada", G = 0;
if (!E.length) return;
E.forEach(function (H, I) {
var J = Number(H.espessura); if (!d(J) || !(J > 1e-9)) return;
var K = r(h(H, I, F), (F ? "calcada" : g(H)) + "|" + h(H, I, F).join(","));
s(K, t(y, D.off0, D.y0 - G), t(y, D.off1, D.y1 - G), t(y, D.off1, D.y1 - G - J), t(y, D.off0, D.y0 - G - J), A, 0, B);
G += J;
});
});
}
var v = [];
if (d(m.s)) { var w = null, x = 1e18; p.forEach(function (y) { var z = Math.abs(y.s - m.s); if (z < x) { x = z; w = y; } }); v.push({ st: w, sinal: 1 }); v.push({ st: w, sinal: -1 }); }
else { v.push({ st: p[0], sinal: -1 }); if (p.length > 1) v.push({ st: p[p.length - 1], sinal: 1 }); }
v.forEach(function (y) { u(y.st, y.sinal); });
return n;
}
function j(l) {
var m = {}, n = [];
b(l).forEach(function (o, p) { var q = g(o), r = h(o, p, false), s = q + r.join(","); if (m[s]) return; m[s] = 1; n.push({ id: c(o.id), rotulo: c(o.nome) || f[q] || q, material: c(o.material), espessura: o.espessura, cor: r }); });
return n;
}
var k = { VERSAO: 1, CORES: e, malhaDe: i, legenda: j };
a.InfPavSolido = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
