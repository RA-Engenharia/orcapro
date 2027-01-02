/*RA:d77e7e8c121b5162d88b26352d8d3858:aef3b7668b25fbf59208d4acac61950e*/
(function (a) {
"use strict";
function b(s, t) { if (a[s]) return a[s]; if (typeof require === "function") { try { return require(t); } catch (u) { return null; } } return null; }
function c(s) { return Array.isArray(s) ? s : []; }
function d(s, t) { var u = Number(s); return s != null && s !== "" && isFinite(u) ? u : t; }
var e = { joelho90: "joelho-90", curva90: "curva-90-longa", joelho45: "joelho-45", te: "te", te_reducao: "te", juncao: "juncao", juncao_reducao: "juncao" };
var f = 0.002, g = 0.07, h = {};
function i(s, t) { return s[0] * t[0] + s[1] * t[1] + s[2] * t[2]; }
function j(s, t, u) { return [s[0] + t[0] * u, s[1] + t[1] * u, s[2] + t[2] * u]; }
function k(s, t) { return [s[1] * t[2] - s[2] * t[1], s[2] * t[0] - s[0] * t[2], s[0] * t[1] - s[1] * t[0]]; }
function l(s) { return Math.sqrt(i(s, s)); }
function m(s, t, u) {
var v = b("FamiliasHidroReal", "./familiashidroreal.js"), w = b("Familia", "./familia.js"); if (!v || !w) return null;
var x = t === 40 && !u && s !== "curva-90-longa", y = s + ":" + t + "x" + (u || ""); if (h[y] !== undefined) return h[y]; var z = null;
try { var A = v.obter("ra-hid-esg-" + s + (x ? "-dn40" : "")), B = u && u !== t ? t + "x" + u : String(t); if (A && c(A.tipos).some(function (E) { return String(E.id) === B; })) { var C = w.avaliar(A, B, {}), D = {}; c(C.conectores).forEach(function (E) { D[E.id] = E; }); if (D.a && D.b && c(C.solidos).every(function (E) { return E.forma === "malha"; })) z = { c: D, v: C.valores || {}, s: C.solidos }; } } catch (E) { z = null; }
h[y] = z; return z;
}
function n(s, t, u) {
var v = [k(t.y, t.z), k(t.z, t.x), k(t.x, t.y)];
return { id: u, partes: s.s.map(function (w) {
var x = w, y = new Array(w.v.length), z = w.n && w.n.length === w.v.length ? new Array(w.v.length) : null, A, B, C = d(w.x, 0), D = d(w.y, 0), E = d(w.z, 0);
for (A = 0; A < x.v.length; A += 3) { var F = x.v[A] + C, G = x.v[A + 1] + D, H = x.v[A + 2] + E; for (B = 0; B < 3; B++) y[A + B] = t.p[B] + F * t.x[B] + G * t.y[B] + H * t.z[B]; if (z) { var I = j(j([v[0][0] * w.n[A], v[0][1] * w.n[A], v[0][2] * w.n[A]], v[1], w.n[A + 1]), v[2], w.n[A + 2]), J = l(I) || 1; for (B = 0; B < 3; B++) z[A + B] = I[B] / J; } }
return { papel: /anel/i.test(String(w.id)) ? "anel" : "corpo", malha: { pos: y, nrm: z, idx: Array.prototype.slice.call(w.f) } };
}) };
}
function o(s, t, u, v, w) {
var x = [(u[0] - w * t[0]) / v, (u[1] - w * t[1]) / v, (u[2] - w * t[2]) / v], y = l(x); if (Math.abs(y - 1) > g || Math.abs(i(x, t)) > g) return null;
var z = k(x, t), A = l(z); return { p: s, x: x, y: t, z: [z[0] / A, z[1] / A, z[2] / A] };
}
function p(s, t, u) {
var v = c(s), w = v.filter(function (aa) { return aa.tipo !== "reducao" && aa.juntaDe == null; }), x = v.filter(function (aa) { return aa.juntaDe != null; }), y; if (!u || w.length !== 1 || x.length > 1 || v.length !== 1 + x.length || !e[w[0].tipo]) return null; w = w[0]; x = x[0] || null; var z = !x && d(w.dn, 0) === 40 && !w.dn2;
if (!x && !z) return null; y = [w.x, w.y, w.z];
var A = {}, B = true, C = null; c(w.ramos).forEach(function (aa) {
var ba = aa && typeof aa === "object" ? aa.trecho : aa, ca = t[ba]; if (!ca) { B = false; return; } var da = [ca.p1.x, ca.p1.y, ca.p1.z], ea = [ca.p2.x, ca.p2.y, ca.p2.z], fa = l(j(da, y, -1)), ga = l(j(ea, y, -1)), ha = ga < fa ? 1 : 0, ia = j(ha ? da : ea, ha ? ea : da, -1), ja = l(ia); if (Math.min(fa, ga) > 0.02 || ja < 1e-6 || A[ba]) { B = false; return; }
A[ba] = { ch: ba + ":" + ha, d: [ia[0] / ja, ia[1] / ja, ia[2] / ja], dn: d(ca.dn, 0) }; if (x && String(x.juntaDe) === String(ba)) C = ba;
}); if (!B) return null;
if (z) {
var D = Object.keys(A), E = null; if (D.length === 2) C = D[0]; else if (D.length === 3) { [[0, 1, 2], [0, 2, 1], [1, 2, 0]].forEach(function (aa) { var ba = i(A[D[aa[0]]].d, A[D[aa[1]]].d); if (!E || ba < E.c) E = { c: ba, a: D[aa[0]], b: D[aa[1]], r: D[aa[2]] }; }); C = i(A[E.r].d, A[E.a].d) <= i(A[E.r].d, A[E.b].d) ? E.a : E.b; }
}
if (C == null) return null;
var F = A[C], G = d(w.dn, 0), H = Object.keys(A).filter(function (aa) { return aa !== String(C); }).map(function (aa) { return A[aa]; }), I = [-F.d[0], -F.d[1], -F.d[2]], J = {}, K, L; if (F.dn !== G) return null;
function M(aa, ba, ca) { J[aa.ch] = l([ba.x, ba.y, ba.z]) - ca + f; }
if (H.length === 1) { L = m(e[w.tipo], G, 0); if (!L || H[0].dn !== G) return null; K = o(y, I, H[0].d, L.c.b.dir.x, L.c.b.dir.y); if (!K) return null; M(H[0], L.c.b, d(L.v.Bolsa, 0)); }
else if (H.length === 2) {
var N = i(H[0].d, I) > i(H[1].d, I) ? H[0] : H[1], O = N === H[0] ? H[1] : H[0]; if (N.dn !== G || i(N.d, I) < 1 - g * g) return null; L = m(e[w.tipo], G, O.dn === G ? 0 : O.dn); if (!L || !L.c.c) return null;
K = o(y, I, O.d, L.c.c.dir.x, L.c.c.dir.y); if (!K) return null; M(N, L.c.b, d(L.v.Bolsa, 0)); M(O, L.c.c, d(L.v.Bolsa2, d(L.v.Bolsa, 0)));
} else return null;
if (z) { M(F, L.c.a, d(L.v.Bolsa, 0)); return { pecas: [n(L, K, w.id)], recuos: J }; }
var P = m("luva", G, 0); if (!P) return null; var Q = l([L.c.a.x, L.c.a.y, L.c.a.z]), R = d(P.v.Comprimento, 0), S = d(P.v.Bolsa, 0), T = d(P.v.Bolsa_lisa, S), U = !!x.invertida, V = U ? T : S, W = U ? S : T; if (!(R > 0 && S > 0)) return null;
var X = Q - V, Y = U ? F.d : I, Z = Math.abs(Y[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], _ = j(Z, Y, -i(Z, Y)), $ = l(_); _ = [_[0] / $, _[1] / $, _[2] / $];
J[F.ch] = X + R - W + f;
return { pecas: [n(L, K, w.id), n(P, { p: j(y, F.d, U ? X : X + R), x: _, y: Y, z: k(_, Y) }, x.id)], recuos: J };
}
function q(s, t, u, v, w, x) {
var y = m("bucha", s, t); if (!y) return null; var z = Infinity; c(u).forEach(function (D) { var E = D.malha.pos, F; for (F = 0; F < E.length; F += 3) z = Math.min(z, i([E[F] - v[0], E[F + 1] - v[1], E[F + 2] - v[2]], w)); }); if (!isFinite(z)) return null;
var A = Math.abs(w[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], B = j(A, w, -i(A, w)), C = l(B); B = [B[0] / C, B[1] / C, B[2] / C];
return { peca: n(y, { p: j(v, w, z), x: B, y: w, z: k(B, w) }, x), recuo: z + d(y.v.Comprimento, 0) - d(y.v.Bolsa2, 0) + f };
}
var r = { VERSAO: 1, no: p, bucha: q, peca: m };
a.HidSimPeca = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
