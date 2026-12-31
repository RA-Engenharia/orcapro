/*RA:a2af78aa3bc177479a71f12ed61179ab:316d0b2bb872cc473410617043a11895*/
(function (a) {
"use strict";
function b(n, o) { if (n == null || n === "") return o; var p = Number(n); return isFinite(p) ? p : o; }
function c(n) { return Array.isArray(n) ? n : []; }
function d(n) { return Math.round(n * 1000) / 1000; }
function e(n, o, p) {
p = p || {}; var q = b(p.espParede, 0), r = {}; c(o).forEach(function (s) { r[String(s.id)] = s; });
return c(n && n.listaTrechos).map(function (s) {
var t = r[s.de], u = r[s.para];
return { rede: "esgoto", id: s.id, a: { x: t.x, z: t.z, fundo: s.cotaFundoMont - q }, b: { x: u.x, z: u.z, fundo: s.cotaFundoJus - q }, dExt: s.diam / 1000 + 2 * q };
});
}
function f(n, o, p) {
p = p || {}; var q = b(p.espParede, 0), r = {}, s = b(o, NaN);
if (!isFinite(s)) return [];
c(n && n.nos).forEach(function (t) { r[t.id] = t; });
return c(n && n.trechos).filter(function (t) { return t.tipo === "tubo" && r[t.de] && r[t.para]; }).map(function (t) {
var u = r[t.de], v = r[t.para];
return { rede: "agua", id: t.id, a: { x: u.x, z: u.z, fundo: u.cota - s }, b: { x: v.x, z: v.z, fundo: v.cota - s }, dExt: b(t.diam, 0) / 1000 + 2 * q };
});
}
function g(n, o) {
var p = n.b.x - n.a.x, q = n.b.z - n.a.z, r = o.b.x - o.a.x, s = o.b.z - o.a.z, t = p * s - q * r;
if (Math.abs(t) < 1e-12) return null;
var u = o.a.x - n.a.x, v = o.a.z - n.a.z, w = (u * s - v * r) / t, x = (u * q - v * p) / t;
if (w < -1e-9 || w > 1 + 1e-9 || x < -1e-9 || x > 1 + 1e-9) return null;
return { t: Math.max(0, Math.min(1, w)), u: Math.max(0, Math.min(1, x)), x: n.a.x + p * w, z: n.a.z + q * w };
}
function h(n, o, p, q) {
var r = q.x - p.x, s = q.z - p.z, t = r * r + s * s, u = t > 0 ? ((n - p.x) * r + (o - p.z) * s) / t : 0; u = Math.max(0, Math.min(1, u));
var v = p.x + r * u, w = p.z + s * u; return { d: Math.sqrt((n - v) * (n - v) + (o - w) * (o - w)), t: u, x: v, z: w };
}
function i(n, o) {
var p = [], q;
q = h(n.a.x, n.a.z, o.a, o.b); p.push({ d: q.d, ta: 0, tb: q.t, x: (n.a.x + q.x) / 2, z: (n.a.z + q.z) / 2 });
q = h(n.b.x, n.b.z, o.a, o.b); p.push({ d: q.d, ta: 1, tb: q.t, x: (n.b.x + q.x) / 2, z: (n.b.z + q.z) / 2 });
q = h(o.a.x, o.a.z, n.a, n.b); p.push({ d: q.d, ta: q.t, tb: 0, x: (o.a.x + q.x) / 2, z: (o.a.z + q.z) / 2 });
q = h(o.b.x, o.b.z, n.a, n.b); p.push({ d: q.d, ta: q.t, tb: 1, x: (o.b.x + q.x) / 2, z: (o.b.z + q.z) / 2 });
p.sort(function (r, s) { return r.d - s.d; }); return p[0];
}
function j(n, o) { return n.a.fundo + (n.b.fundo - n.a.fundo) * o; }
function k(n, o) { return Math.sqrt((o.x - n.x) * (o.x - n.x) + (o.z - n.z) * (o.z - n.z)); }
function l(n, o, p, q) {
p = p || {}; q = q || {};
var r = b(p.distVert, null), s = b(p.distHor, null), t = b(p.distEixoMin, null), u = [], v = [], w, x, y = 0, z = 0;
if (r == null) v.push("Informar o afastamento VERTICAL minimo entre redes (NBR 9649 / concessionaria): so a colisao fisica foi acusada.");
if (s == null) v.push("Informar o afastamento HORIZONTAL minimo entre redes (NBR 9649 / concessionaria): a proximidade nao foi avaliada.");
c(n).forEach(function (C) {
c(o).forEach(function (D) {
y++;
var E = g(C, D), F = C.dExt, G = D.dExt;
if (E) {
z++;
var H = j(C, E.t), I = j(D, E.u), J = H + F, K = I + G, L, M;
if (H >= K) { L = H - K; M = C.rede + " acima"; } else if (I >= J) { L = I - J; M = C.rede + " abaixo"; } else { L = -(Math.min(J, K) - Math.max(H, I)); M = "ocupam o mesmo nivel"; }
var N = L < 0, O = r != null && L < r - 1e-9;
u.push({ tipo: N ? "colisao" : "cruzamento", a: C.rede + ":" + C.id, b: D.rede + ":" + D.id, x: d(E.x), z: d(E.z), vertical: d(L), horizontal: 0, posicao: M, cotaA: d(H), cotaB: d(I), conflito: N || O,
mensagem: "Cruzamento " + C.rede + " " + C.id + " x " + D.rede + " " + D.id + " em (" + d(E.x) + "; " + d(E.z) + "): " + M + ", folga vertical " + d(L) + " m" + (N ? " (COLISAO)" : (O ? " (abaixo do minimo " + r + " m)" : "")) });
} else {
var P = i(C, D), Q = P.d - (F + G) / 2;
if (s != null && Q < s - 1e-9) {
var R = j(C, P.ta), S = j(D, P.tb);
u.push({ tipo: "proximidade", a: C.rede + ":" + C.id, b: D.rede + ":" + D.id, x: d(P.x), z: d(P.z), vertical: d(Math.abs(R - S)), horizontal: d(Q), conflito: true,
mensagem: "Proximidade " + C.rede + " " + C.id + " e " + D.rede + " " + D.id + " perto de (" + d(P.x) + "; " + d(P.z) + "): afastamento horizontal " + d(Q) + " m (parede a parede) abaixo do minimo " + s + " m" });
}
}
});
});
var A = [];
c(q.eixos).forEach(function (C) {
c(n).forEach(function (D) {
var E = k(D.a, D.b), F = Math.max(2, Math.ceil(E)), G, H = Infinity, I = -Infinity, J = 0;
for (G = 0; G <= F; G++) {
var K = G / F, L = D.a.x + (D.b.x - D.a.x) * K, M = D.a.z + (D.b.z - D.a.z) * K, N = Infinity, O = 0, P;
for (P = 0; P + 1 < c(C.pol).length; P++) { var Q = h(L, M, C.pol[P], C.pol[P + 1]); if (Q.d < N) { N = Q.d; var R = C.pol[P + 1].x - C.pol[P].x, S = C.pol[P + 1].z - C.pol[P].z; O = (R * (M - Q.z) - S * (L - Q.x)) >= 0 ? 1 : -1; } }
if (N < H) H = N; if (N > I) I = N; J += O;
}
if (!isFinite(H)) return;
var T = t != null && H - D.dExt / 2 < t - 1e-9;
A.push({ tubo: D.rede + ":" + D.id, eixo: C.id, min: d(H), max: d(I), lado: J > 0 ? "esquerda" : (J < 0 ? "direita" : "sobre o eixo"), conflito: T });
if (T) u.push({ tipo: "eixo", a: D.rede + ":" + D.id, b: "eixo:" + C.id, x: null, z: null, vertical: null, horizontal: d(H - D.dExt / 2), conflito: true, mensagem: "Tubo " + D.id + " a " + d(H - D.dExt / 2) + " m do eixo " + C.id + " (minimo informado " + t + " m)" });
});
});
if (c(q.eixos).length && t == null) v.push("Informar o afastamento minimo ao eixo da rua (concessionaria / projeto de vias) para acusar conflito com o eixo: o afastamento medido e so informativo.");
var B = u.filter(function (C) { return C.conflito; });
return { ok: true, conflitos: B, todos: u, eixo: A, pendencias: v, resumo: { pares: y, cruzamentos: z, conflitos: B.length, colisoes: u.filter(function (C) { return C.tipo === "colisao"; }).length } };
}
var m = { VERSAO: 1, tubulacoesEsgoto: e, tubulacoesAgua: f, auditar: l, cruza: g };
a.InfEsgotoAud = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
