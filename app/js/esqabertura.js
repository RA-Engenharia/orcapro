/*RA:19543b70e71a622f4f33a8130ec553cf:b52b2e66d535492316073df35a0b4dd0*/
(function (a) {
"use strict";
function b(n) { return Array.isArray(n) ? n : []; }
function c(n, o) { var p = Number(n); return n != null && n !== "" && typeof n !== "boolean" && isFinite(p) ? p : o; }
function d(n) { return Math.round(n * 10000) / 10000; }
function e(n) { return (Math.round(n * 100) / 100).toFixed(2).replace(".", ","); }
var f = Math.PI / 180;
function g(n) {
var o = n && n.abertura ? n.abertura : null;
return o ? Math.max(0, c(o.largura, 0)) * Math.max(0, c(o.altura, 0)) : 0;
}
function h(n, o) { var p = b(n && n.solidos); for (var q = 0; q < p.length; q++) if (String(p[q].id) === String(o)) return p[q]; return null; }
function i(n, o, p) {
var q = n.map(function (t) { return [Math.max(o, t[0]), Math.min(p, t[1])]; }).filter(function (t) { return t[1] > t[0]; }).sort(function (t, u) { return t[0] - u[0]; });
var r = 0, s = null;
q.forEach(function (t) { if (!s) s = [t[0], t[1]]; else if (t[0] <= s[1]) s[1] = Math.max(s[1], t[1]); else { r += s[1] - s[0]; s = [t[0], t[1]]; } });
if (s) r += s[1] - s[0];
return r;
}
function j(n, o) {
var p = [], q = {};
o.forEach(function (B) {
var C = b(B.vetor), D = c(C[0], 0);
b(B.solidos).forEach(function (E) { var F = h(n, E); if (F) { p.push(F); q[String(F.id)] = D; } });
});
if (!p.length) return null;
var r = p[0], s = b(n.solidos).filter(function (B) {
return Math.abs(c(B.dy, 0) - c(r.dy, 0)) < 1e-6 && Math.abs(c(B.dz, 0) - c(r.dz, 0)) < 1e-6 && Math.abs(c(B.y, 0) - c(r.y, 0)) < 1e-6;
});
var t = n.valores || {}, u = c(t.Largura, c(n.abertura && n.abertura.largura, 0)), v = c(t.Marco, 0), w = Math.max(0, u - 2 * v);
var x = s.map(function (B) { var C = q[String(B.id)] || 0, D = c(B.x, 0) + C; return [D - c(B.dx, 0) / 2, D + c(B.dx, 0) / 2]; });
var y = i(x, -w / 2, w / 2), z = Math.max(0, w - y), A = c(r.dy, 0);
return { area: z * A, metodo: "correr", detalhe: "janela/porta de correr: abertura livre " + e(z) + " m (folha móvel desloca " + e(Math.abs(c(b(o[0].vetor)[0], 0))) + " m sobre a outra) × altura da folha " + e(A) + " m" };
}
function k(n, o) {
var p = Math.abs(c(o.anguloMax, c(o.angulo, 0))) * f, q = b(o.eixoDir), r = b(o.eixoPonto), s = 0, t = 0;
if (!(p > 0)) return { area: 0, metodo: "giro", detalhe: "ângulo de abertura nulo" };
var u = Math.abs(c(q[0], 0)) > 0.9, v = Math.abs(c(q[1], 0)) > 0.9;
if (!u && !v) return null;
b(o.solidos).forEach(function (w) {
var x = h(n, w); if (!x) return;
t++;
var y, z, A, B, C;
if (u) { y = c(x.dx, 0); z = c(x.dy, 0); A = c(x.y, 0); B = A + z; C = c(r[1], 0); }
else { z = c(x.dy, 0); y = c(x.dx, 0); A = c(x.x, 0) - y / 2; B = A + y; C = c(r[0], 0); }
var D = u ? z : y, E = u ? y : z;
var F = Math.min(D, D * (1 - Math.abs(Math.cos(p))));
var G = (2 * Math.abs(A - C) + 2 * Math.abs(B - C)) * Math.sin(p / 2);
s += E * Math.max(0, Math.min(F, G));
});
return { area: s, metodo: u ? "basculante/maxim-ar" : "giro", detalhe: (u ? "folha(s) de eixo horizontal" : "folha de eixo vertical") + " aberta(s) " + Math.round(p / f) + "°: menor entre a fresta no plano do marco e a cortina do contorno" };
}
function l(n) {
var o = g(n), p = b(n && n.partesMoveis), q;
if (!n || n.ok === false) return { area: 0, vao: o, fracao: 0, metodo: "sem avaliação", detalhe: "família não avaliada: ventilação não contada", fixa: false, incerto: true };
if (!p.length && n.valores && n.valores.Vidro_fixo === true) return { area: 0, vao: o, fracao: 0, metodo: "fixa", detalhe: "vidro fixo: ilumina, mas não abre — não conta para a ventilação", fixa: true, incerto: false };
if (!p.length) return { area: 0, vao: o, fracao: 0, metodo: "fixa", detalhe: "a família não declara parte móvel (fixa, importada ou sem movimento cadastrado): ventilação não contada — conferir", fixa: true, incerto: true };
var r = p.filter(function (y) { return y.movimento === "translacao" && y.tipo === "correr"; }), s = p.filter(function (y) { return y.movimento === "rotacao"; });
var t = 0, u = [], v = [], w = false, x = 0;
if (r.length) { q = j(n, r); if (q) { t += q.area; u.push(q.detalhe); v.push(q.metodo); x += r.length; } }
s.forEach(function (y) { var z = k(n, y); if (z) { t += z.area; if (u.indexOf(z.detalhe) < 0) u.push(z.detalhe); if (v.indexOf(z.metodo) < 0) v.push(z.metodo); x++; } });
if (x < p.length) w = true;
if (!x) return { area: 0, vao: o, fracao: 0, metodo: "desconhecido", detalhe: "tipo de movimento sem cálculo de abertura: ventilação não contada", fixa: false, incerto: true };
if (o > 0) t = Math.min(t, o);
return { area: d(t), vao: d(o), fracao: o > 0 ? d(t / o) : 0, metodo: v.join(" + "), detalhe: u.join("; ") + (w ? "; há parte móvel sem cálculo (não contada)" : ""), fixa: false, incerto: w };
}
var m = { areaQueAbre: l, areaVao: g };
a.EsqAbertura = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
