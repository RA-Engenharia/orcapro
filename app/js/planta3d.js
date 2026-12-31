/*RA:81db6d811f22ad7517eaca61c0659319:a3f20dcc1aef1e75637d59c063e3f604*/
(function (a) {
"use strict";
function b(e) { return Math.atan2(e.y2 - e.y1, e.x2 - e.x1); }
function c(e) { var f = e.x2 - e.x1, g = e.y2 - e.y1; return Math.sqrt(f * f + g * g); }
var d = {
detectarParedes: function (e, f) {
f = f || {};
var g = f.espMin != null ? f.espMin : 0.06;
var h = f.espMax != null ? f.espMax : 0.40;
var i = (f.angTol != null ? f.angTol : 3) * Math.PI / 180;
var j = f.sobreMin != null ? f.sobreMin : 0.30;
var k = f.compMin != null ? f.compMin : 0.30;
var l = f.layers && f.layers.length ? {} : null;
if (l) f.layers.forEach(function (ja) { l[ja] = 1; });
var m = [], n = 0, o = 0;
(e || []).forEach(function (ja, ka) {
if (l && !l[ja.layer]) { o++; return; }
var la = c(ja); if (la < k) { n++; return; }
var ma = b(ja);
if (ma < 0) ma += Math.PI; if (ma >= Math.PI) ma -= Math.PI;
m.push({ i: ka, x1: ja.x1, y1: ja.y1, x2: ja.x2, y2: ja.y2, L: la, a: ma, layer: ja.layer, usado: false });
});
var p = [];
for (var q = 0; q < m.length; q++) {
var r = m[q];
var s = Math.cos(r.a), t = Math.sin(r.a);
for (var u = q + 1; u < m.length; u++) {
var v = m[u];
var w = Math.abs(r.a - v.a); if (w > Math.PI / 2) w = Math.PI - w;
if (w > i) continue;
var x = -t, y = s;
var z = Math.abs((v.x1 - r.x1) * x + (v.y1 - r.y1) * y);
if (z < g || z > h) continue;
var A = r.x1 * s + r.y1 * t, B = r.x2 * s + r.y2 * t;
var C = v.x1 * s + v.y1 * t, D = v.x2 * s + v.y2 * t;
var E = Math.min(A, B), F = Math.max(A, B);
var G = Math.min(C, D), H = Math.max(C, D);
var I = Math.max(E, G), J = Math.min(F, H), K = J - I;
if (K < j) continue;
if (K < 0.3 * Math.min(r.L, v.L)) continue;
p.push({ ia: q, ib: u, esp: z, sobre: K, lo: I, hi: J,
aLo: E, aHi: F, bLo: G, bHi: H,
ux: s, uy: t, nx: x, ny: y, A: r, B: v });
}
}
var L = {};
p.forEach(function (ja) {
var ka = ja.A.x1 * ja.nx + ja.A.y1 * ja.ny, la = ja.B.x1 * ja.nx + ja.B.y1 * ja.ny;
var ma = Math.min(ka, la), na = Math.max(ka, la);
m.forEach(function (oa, pa) {
if (oa === ja.A || oa === ja.B) return;
var qa = Math.abs(oa.a - ja.A.a); if (qa > Math.PI / 2) qa = Math.PI - qa;
if (qa > i) return;
var ra = oa.x1 * ja.nx + oa.y1 * ja.ny;
if (ra <= ma + 0.01 || ra >= na - 0.01) return;
var sa = oa.x1 * ja.ux + oa.y1 * ja.uy, ta = oa.x2 * ja.ux + oa.y2 * ja.uy;
var ua = Math.min(sa, ta), va = Math.max(sa, ta);
var wa = Math.min(va, ja.hi) - Math.max(ua, ja.lo);
if (wa >= 0.5 * ja.sobre) { L[pa] = 1; ja.temEixo = true; }
});
});
p = p.filter(function (ja) { return !L[ja.ia] && !L[ja.ib]; });
p.sort(function (ja, ka) { var la = ka.sobre - ja.sobre; return Math.abs(la) > 0.01 ? la : (ja.esp - ka.esp); });
var M = [], N = {}, O = {};
function P(ja, ka, la) {
var ma = N[ja]; if (!ma) return 0;
var na = 0;
for (var oa = 0; oa < ma.length; oa++) { var pa = Math.min(la, ma[oa][1]) - Math.max(ka, ma[oa][0]); if (pa > 0) na += pa; }
return na / Math.max(1e-9, la - ka);
}
p.forEach(function (ja) {
if (P(ja.ia, ja.lo, ja.hi) > 0.3 || P(ja.ib, ja.lo, ja.hi) > 0.3) return;
(N[ja.ia] = N[ja.ia] || []).push([ja.lo, ja.hi]);
(N[ja.ib] = N[ja.ib] || []).push([ja.lo, ja.hi]);
O[ja.ia] = 1; O[ja.ib] = 1;
var ka = ja.A.x1 * ja.nx + ja.A.y1 * ja.ny;
var la = ja.B.x1 * ja.nx + ja.B.y1 * ja.ny;
var ma = (ka + la) / 2;
var na = ja.esp / 2;
var oa = Math.min(Math.max(0, ja.lo - Math.min(ja.aLo, ja.bLo)) / 2, na);
var pa = Math.min(Math.max(0, Math.max(ja.aHi, ja.bHi) - ja.hi) / 2, na);
var qa = ja.lo - oa, ra = ja.hi + pa;
var sa = ja.ux * qa + ja.nx * ma, ta = ja.uy * qa + ja.ny * ma;
var ua = ja.ux * ra + ja.nx * ma, va = ja.uy * ra + ja.ny * ma;
var wa = ra - qa;
var xa = Math.min(1, ja.sobre / Math.max(ja.A.L, ja.B.L));
var ya = wa / Math.max(ja.esp, 1e-6);
var za = xa * Math.min(1, ya / 4);
var Aa = ja.temEixo ? 0.35 : 1;
M.push({
x1: sa, y1: ta, x2: ua, y2: va,
comprimento: +wa.toFixed(4), espessura: +ja.esp.toFixed(4),
comprimentoFaces: +(ja.sobre).toFixed(4),
cobertura: +xa.toFixed(4),
esbeltez: +ya.toFixed(2),
provavelPilar: ya < 1.25,
viaTrio: !!ja.temEixo,
layer: ja.A.layer,
confianca: +Math.min(za, Aa).toFixed(2),
ligada: !(ja.temEixo || ya < 1.25)
});
});
var Q = true;
while (Q) {
Q = false;
outer:
for (var R = 0; R < M.length; R++) for (var S = R + 1; S < M.length; S++) {
var T = M[R], U = M[S];
if (Math.abs(T.espessura - U.espessura) > 0.02) continue;
var V = Math.atan2(T.y2 - T.y1, T.x2 - T.x1), W = Math.atan2(U.y2 - U.y1, U.x2 - U.x1);
var X = Math.abs(V - W); if (X > Math.PI / 2) X = Math.PI - X;
if (X > i) continue;
var Y = Math.cos(V), Z = Math.sin(V), _ = -Z, $ = Y;
if (Math.abs((U.x1 - T.x1) * _ + (U.y1 - T.y1) * $) > 0.03) continue;
var aa = [T.x1 * Y + T.y1 * Z, T.x2 * Y + T.y2 * Z, U.x1 * Y + U.y1 * Z, U.x2 * Y + U.y2 * Z];
var ba = Math.min(aa[0], aa[1]), ca = Math.max(aa[0], aa[1]);
var da = Math.min(aa[2], aa[3]), ea = Math.max(aa[2], aa[3]);
if (da > ca + 0.05 || ba > ea + 0.05) continue;
var fa = ((T.x1 * _ + T.y1 * $) + (U.x1 * _ + U.y1 * $)) / 2;
var ga = Math.min(ba, da), ha = Math.max(ca, ea);
T.x1 = Y * ga + _ * fa; T.y1 = Z * ga + $ * fa;
T.x2 = Y * ha + _ * fa; T.y2 = Z * ha + $ * fa;
T.comprimento = +(ha - ga).toFixed(4);
T.espessura = +((T.espessura + U.espessura) / 2).toFixed(4);
T.comprimentoFaces = +((T.comprimentoFaces || 0) + (U.comprimentoFaces || 0)).toFixed(4);
T.esbeltez = +(T.comprimento / Math.max(T.espessura, 1e-6)).toFixed(2);
T.provavelPilar = T.esbeltez < 1.25;
T.viaTrio = !!(T.viaTrio || U.viaTrio);
T.cobertura = Math.max(T.cobertura || 0, U.cobertura || 0);
T.confianca = +Math.min(T.cobertura * Math.min(1, T.esbeltez / 4), T.viaTrio ? 0.35 : 1).toFixed(2);
T.ligada = !(T.viaTrio || T.provavelPilar);
M.splice(S, 1); Q = true; break outer;
}
}
var ia = Object.keys(O).length;
return {
paredes: M,
stats: {
segmentosAnalisados: m.length,
segmentosUsados: ia,
segmentosSemPar: m.length - ia,
segmentosRecebidos: (e || []).length,
segmentosCurtos: n,
segmentosForaLayer: o,
paredes: M.length
}
};
},
extrudar: function (e, f) {
var g = f > 0 ? f : 2.8;
var h = [];
(e || []).forEach(function (i, j) {
if (i.ligada === false) return;
var k = i.comprimento || Math.sqrt(Math.pow(i.x2 - i.x1, 2) + Math.pow(i.y2 - i.y1, 2));
if (!(k > 0) || !(i.espessura > 0)) return;
h.push({
id: j + 1,
cx: (i.x1 + i.x2) / 2, cy: g / 2, cz: -(i.y1 + i.y2) / 2,
comprimento: k, altura: g, espessura: i.espessura,
rotY: Math.atan2(i.y2 - i.y1, i.x2 - i.x1),
area: +(k * g).toFixed(4),
layer: i.layer || "0"
});
});
return h;
},
filtrarFamilias: function (e, f) {
f = f || {};
var g = (f.angTol != null ? f.angTol : 4) * Math.PI / 180;
var h = f.minLinhas != null ? f.minLinhas : 3;
var i = f.tolEspacamento != null ? f.tolEspacamento : 0.25;
var j = f.tolComprimento != null ? f.tolComprimento : 0.40;
var k = f.espMax != null ? f.espMax : 0.40;
var l = f.espMin != null ? f.espMin : 0.06;
var m = (e || []).filter(function (r) { return c(r) > 1e-9; });
if (m.length < h) return { segmentos: e || [], familias: [], removidos: 0 };
var n = [];
m.forEach(function (r) {
var s = b(r); if (s < 0) s += Math.PI;
if (s >= Math.PI - 1e-9) s -= Math.PI;
for (var t = 0; t < n.length; t++) {
var u = Math.abs(s - n[t].ang);
if (u > Math.PI / 2) u = Math.PI - u;
if (u <= g) { n[t].itens.push({ s: r, a: s }); return; }
}
n.push({ ang: s, itens: [{ s: r, a: s }] });
});
var o = [], p = [];
n.forEach(function (r) {
if (r.itens.length < h) return;
var s = -Math.sin(r.ang), t = Math.cos(r.ang);
var u = r.itens.map(function (E) {
var F = (E.s.x1 + E.s.x2) / 2, G = (E.s.y1 + E.s.y2) / 2;
return { s: E.s, off: F * s + G * t, L: c(E.s),
t: (F * Math.cos(r.ang) + G * Math.sin(r.ang)) };
});
u.sort(function (E, F) { return E.off - F.off; });
var v = 0;
while (v < u.length - (h - 1)) {
var w = u[v + 1].off - u[v].off;
if (!(w > 1e-4) || w > k) { v++; continue; }
var x = v + 1;
while (x + 1 < u.length) {
var y = u[x + 1].off - u[x].off;
if (!(y > 1e-4)) break;
if (Math.abs(y - w) > i * w) break;
var z = Math.abs(u[x + 1].L - u[v].L) / Math.max(u[v].L, 1e-6);
if (z > j) break;
if (Math.abs(u[x + 1].t - u[v].t) > Math.max(u[v].L, u[x + 1].L)) break;
x++;
}
var A = x - v + 1;
var B = w * (A - 1);
if (A === 3 && B >= l && B <= k) { v = x + 1; continue; }
if (A >= h) {
var C = { linhas: A, espacamento: Math.round(w * 1000) / 1000,
anguloGraus: Math.round(r.ang * 180 / Math.PI * 10) / 10,
comprimento: Math.round(u[v].L * 100) / 100,
motivo: w < 0.06 ? "hachura" : (w <= 0.35 ? "escada ou hachura larga" : "cadeia de cotas") };
p.push(C);
for (var D = v; D <= x; D++) o.push(u[D].s);
v = x + 1;
} else v++;
}
});
if (!o.length) return { segmentos: e || [], familias: [], removidos: 0 };
var q = (e || []).filter(function (r) { return o.indexOf(r) < 0; });
return {
segmentos: q, familias: p, removidos: o.length,
descartados: o,
nota: p.length + " família(s) de linhas paralelas equidistantes descartadas (" +
o.length + " traços). Parede tem DUAS faces; três ou mais linhas igualmente " +
"espaçadas é escada, hachura ou cadeia de cotas."
};
}
};
a.Planta3D = d;
if (typeof module !== "undefined" && module.exports) module.exports = d;
})(typeof window !== "undefined" ? window : globalThis);
