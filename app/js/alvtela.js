/*RA:5550a0fc376c45a3da128573b919d124:0352b579765e873944327d6c6b100f73*/
(function (a) {
"use strict";
function b(t, u) { if (t == null || t === "") return u; var v = Number(t); return isFinite(v) ? v : u; }
function c(t) { return Array.isArray(t) ? t : []; }
function d(t) { return Math.round(t * 10000) / 10000; }
var e = 0.40, f = 0.10;
var g = [{ l: 0.06, cod: "34550" }, { l: 0.075, cod: "34557" }, { l: 0.105, cod: "34558" }, { l: 0.12, cod: "34547" }, { l: 0.175, cod: "34548" }];
var h = { cod: "37411", malha: "25 x 25 mm", fio: "1,24 mm" }, i = { malha: "15 x 15 mm", fio: "1,20 a 1,70 mm" };
var j = {
vedacao: "vedação encosta na estrutural",
altura: "blocos de alturas diferentes: as fiadas não casam",
direcao: "terceira parede no mesmo encontro",
prumo: "junta em cima de junta"
};
function k(t) { var u = g[0]; g.forEach(function (v) { if (v.l <= t - 0.01 + 1e-9) u = v; }); return u; }
function l(t) { return [t.w ? { w: t.w, corpo: true } : null, t.a ? { w: t.a.w, r: t.a } : null, t.b ? { w: t.b.w, r: t.b } : null].filter(Boolean); }
function m(t, u) {
c(t).forEach(function (v) {
var w = v.linhas.slice(0, 2), x = []; w.forEach(function (D, E) { l(D).forEach(function (F) { F.i = E; F.f = u(F.w.id) || {}; x.push(F); }); });
var y = x.filter(function (D) { return D.f.est; }).length; if (!y) return;
var z = y < x.length, A = !z && x.some(function (D) { return Math.abs(b(D.f.a, 0) - b(x[0].f.a, 0)) > 0.002; });
if (z || A) {
var B = 0;
if (v.tipo !== "C") {
var C = function (D) { var E = l(D), F = E.filter(function (G) { return (u(G.w.id) || {}).est; }).length; return (D.tipo === "corpo" ? 4 : 0) + (F === E.length ? 2 : F ? 1 : 0) + (D.tipo === "par" ? 0.5 : 0); };
B = C(v.linhas[1]) > C(v.linhas[0]) ? 1 : 0;
}
v.tela = { motivo: z ? "vedacao" : "altura", dom: B };
}
if (v.linhas.length > 2) v.telaExtra = "direcao";
});
return t;
}
function n(t) {
var u = t.s + t.sent * t.meia, v = k(Math.min(b(t.l, 0.14), b(t.l2, 0.14)));
var w = t.emLinha ? t.s - e : u - t.sent * f, x = t.emLinha ? t.s + e : u + t.sent * e;
return { motivo: t.motivo, x0: d(Math.min(w, x)), x1: d(Math.max(w, x)), face: d(t.emLinha ? t.s : u), sent: t.sent, larg: v.l, cod: t.emLinha ? h.cod : v.cod, rolo: !!t.emLinha, dobra: !t.emLinha && !!t.dobra, com: t.com, ate: t.ate == null ? null : t.ate, desde: t.desde == null ? 0 : t.desde, semY: c(t.semY) };
}
function o(t) {
var u = [], v = c(t.fiadas), w = b(t.junta, 0.01), x = b(t.L, 0);
function y(C, D, E) { return c(t.vaos).some(function (F) { return E > b(F.y0, 0) - 0.005 && E < b(F.y1, 0) + 0.005 && Math.min(D, b(F.x1, 0)) - Math.max(C, b(F.x0, 0)) > 0.02; }); }
c(t.telas).forEach(function (C) {
var D = C.rolo ? C.x0 : (C.sent > 0 ? C.face : Math.max(0, C.x0)), E = C.rolo ? C.x1 : (C.sent > 0 ? Math.min(x, C.x1) : C.face);
for (var F = 1; F < v.length - 1; F += 2) {
var G = v[F].y + v[F].a + w / 2; if (G < C.desde + 0.02 || (C.ate != null && G > C.ate - 0.05) || y(D, E, G) || c(C.semY).some(function (H) { return G > H.y0 - 0.005 && G < H.y1 + 0.005; })) continue;
u.push({ motivo: C.motivo, x0: C.x0, x1: C.x1, y: d(G), junta: F + 2, larg: C.larg, cod: C.cod, rolo: C.rolo, dobra: C.dobra, face: C.face, sent: C.sent, com: C.com });
}
});
var z = [];
c(t.juntasPrumo).slice().sort(function (C, D) { return C.fiada - D.fiada; }).forEach(function (C) {
var D = z.filter(function (E) { return Math.abs(E.x - C.x) < 0.02 && C.fiada - E.f[E.f.length - 1] === 1; })[0]; if (D) D.f.push(C.fiada); else z.push({ x: C.x, f: [C.fiada] });
});
var A = k(b(t.l, 0.14)), B = A.l;
z.forEach(function (C) {
for (var D = 0; D < C.f.length; D += 2) { var E = v[C.f[D] - 1]; if (!E) continue; var F = E.y - w / 2; if (y(C.x - 0.02, C.x + 0.02, F)) continue;
u.push({ motivo: "prumo", x0: d(Math.max(0, C.x - e)), x1: d(Math.min(x, C.x + e)), y: d(F), junta: C.f[D], larg: B, cod: h.cod, rolo: true, dobra: false, face: d(C.x), sent: 1, com: null }); }
});
return u;
}
function p(t) {
var u = {}, v = [];
c(t).forEach(function (w) { var x = w.rolo ? 2 * e : e + f, y = w.cod + "|" + w.larg; if (!u[y]) { u[y] = { cod: w.cod, rolo: w.rolo, larg: w.larg, comp: x, n: 0, m: 0, m2: 0 }; v.push(u[y]); } u[y].n++; u[y].m = d(u[y].m + x); u[y].m2 = d(u[y].m2 + x * w.larg); });
return v.sort(function (w, x) { return w.larg - x.larg || (w.rolo ? 1 : -1); });
}
function q(t) { return String(Math.round(t * 1000) / 10).replace(".", ","); }
function r(t) { return "Tela soldada galvanizada " + q(t.comp) + " x " + q(t.larg) + " cm, malha " + (t.rolo ? h.malha : i.malha); }
var s = { DENTRO: e, FORA: f, LARGURAS: g, ROLO: h, PECA: i, MOTIVO: j, largura: k, marcar: m, noEncontro: n, daParede: o, resumo: p, nome: r };
a.AlvTela = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
