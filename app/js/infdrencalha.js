/*RA:cc79c57d3ddfda474566a799cb565d57:ed4220118f44ff64f450911f4cc7e6b6*/
(function (a) {
"use strict";
function b(g) { return typeof g === "number" && isFinite(g); }
function c(g, h) { return g.trechos.filter(function (i) { return h > 0 ? i.off1 > 1e-9 && i.off0 >= -1e-9 : i.off0 < -1e-9 && i.off1 <= 1e-9; }); }
function d(g, h) {
var i = g.perfil; if (!i || !i.trechos) return null;
var j = c(i, h); if (!j.length) return null;
var k = h > 0 ? j : j.slice().reverse();
var l = null, m = null, n = 0, o = 0, p = null, q;
for (q = 0; q < k.length; q++) {
var r = k[q];
if (r.cls === "sarjeta" && !l) l = r; else if (r.cls === "meio_fio" && !m) m = r;
else if (r.cls === "pista" && !l) { n += r.larg; p = Math.abs(r.y1 - r.y0) / Math.max(r.larg, 1e-9); }
else if (r.cls === "calcada") o += r.larg;
}
if (!l) return null;
var s = l.larg, t = Math.abs(l.y1 - l.y0) / Math.max(s, 1e-9);
var u = h > 0 ? l.off1 : l.off0, v = h > 0 ? l.y1 : l.y0;
var w = m ? Math.abs(m.y1 - m.y0) : null;
if (m && !(w > 1e-6)) { var x = []; if (m.sub) m.sub.forEach(function (y) { x.push(y[1]); }); if (x.length) w = Math.max.apply(null, x) - Math.min.apply(null, x); }
return { offB: u, yB: v, Sx: p, W: s, Sw: t, a: Math.max(0, (t - (p || 0)) * s), h: w, pistaW: n, sarjetaW: s, calcadaW: o };
}
function e(g, h) {
h = h || {}; var i = (g && g.estacoes) || [], j = [], k = [], l = h.lados || [1, -1];
l.forEach(function (m) {
var n = [], o = null, p = true, q;
for (q = 0; q < i.length; q++) {
var r = i[q]; if (!r || r.ok === false) continue;
var s = d(r, m); if (!s) { p = false; continue; }
if (!o) o = s;
var t = r.nn || [Math.cos(r.az), Math.sin(r.az)];
n.push({ s: r.s, x: r.x + t[0] * s.offB, z: r.z + t[1] * s.offB, y: s.yB });
}
if (n.length < 2 || !o) { k.push("Lado " + (m > 0 ? "direito" : "esquerdo") + ": secao sem sarjeta; sem calha."); return; }
var u = b(h.largContrib) ? h.largContrib : o.pistaW + o.sarjetaW + o.calcadaW;
j.push({ id: (h.prefixo || (g.id || "VIA")) + (m > 0 ? "-D" : "-E"), lado: m, pts: n, Sx: o.Sx, W: o.W, a: o.a, h: o.h, n: h.n, C: h.C, tEntrada: h.tEntrada, largContrib: u });
});
return { calhas: j, avisos: k };
}
var f = { deCorredor: e, secaoDoLado: d };
a.InfDrenCalha = f; if (typeof module !== "undefined" && module.exports) module.exports = f;
})(typeof window !== "undefined" ? window : this);
