/*RA:161e1388e87d30fba2048f81afacbee5:826d4e1f0db83039dd872d93b775c400*/
(function (a) {
"use strict";
function b(n, o) { if (a[n]) return a[n]; if (typeof require === "function") { try { return require(o); } catch (p) {} } return null; }
function c(n) { return Array.isArray(n) ? n : []; }
function d(n, o) { var p = Number(n); return n != null && n !== "" && isFinite(p) ? p : o; }
function e(n, o) { return n.toFixed(o).replace(".", ","); }
var f = { minTag: 0.25, minCota: 0.25, afasta: 0.14, minAltura: 0.1, tol: 0.02 };
function g(n, o) { var p = n.x - o.x, q = n.y - o.y, r = n.z - o.z; return Math.sqrt(p * p + q * q + r * r); }
function h(n) { return [n.x, n.y, n.z]; }
function i(n, o) { return [(n[0] + o[0]) / 2, (n[1] + o[1]) / 2, (n[2] + o[2]) / 2]; }
function j(n, o) {
var p = null;
c(o).forEach(function (q) { var r = Number(q && q.cota); if (isFinite(r) && r <= n + 0.05 && (p === null || r > p)) p = r; });
return p === null ? 0 : p;
}
function k(n, o) {
var p = b("HidEtiquetas", "./hidetiquetas.js"), q = null;
if (p && p.textoItem) { try { q = p.textoItem(n, o.id, "tubo:dn", {}); } catch (r) { q = null; } }
if (!q || q === "?") q = o.dn != null ? "Ø" + o.dn : "DN a confirmar";
return q;
}
function l(n, o) {
var p = o || {}, q = [], r = [], s = p.sisFora || {};
var t = b("BimInst", "./biminst.js"), u = (n && n.instalacoes) || {};
var v = c(u.trechos).filter(function (z) { return z && z.p1 && z.p2 && !s[z.sistema]; });
if (!v.length) return { tags: q, cotas: r };
v.forEach(function (z) {
var A = g(z.p1, z.p2); if (A < f.minTag) return;
var B = h(z.p1), C = h(z.p2), D = i(B, C);
q.push({ p: D, txt: k(n, z), tipo: "tubo", sis: z.sistema, prio: 3 + A });
if (A < f.minCota) return;
var E = Math.abs(z.p2.y - z.p1.y) > 0.8 * A, F = E ? [f.afasta, 0, 0] : [0, -f.afasta, 0];
var G = [B[0] + F[0], B[1] + F[1], B[2] + F[2]], H = [C[0] + F[0], C[1] + F[1], C[2] + F[2]];
r.push({ a: G, b: H, de: B, ate: C, p: i(G, H), txt: e(A, 2) + " m", sis: z.sistema });
});
var w = null;
if (t && t.rede) { try { w = t.rede(n, p.avaliarFam || function () { return null; }); } catch (z) { w = null; } }
c(w && w.conexoes).forEach(function (z) {
if (!z || z.soQto || s[z.sistema] || !isFinite(+z.x)) return;
var A = z.dn ? " Ø" + z.dn + (z.dn2 ? " × " + z.dn2 : "") : "";
q.push({ p: [+z.x, +z.y, +z.z], txt: String(z.nome || z.tipo || "Conexão") + A, tipo: "peca", sis: z.sistema, prio: 2 });
});
c(w && w.acessorios).forEach(function (z) {
var A = t.ACESSORIOS && t.ACESSORIOS[z.acessorio], B = z.centro;
if (!A || !B || s[z.sistema]) return;
q.push({ p: h(B), txt: A.nome + (z.dn ? " Ø" + z.dn : ""), tipo: "peca", sis: z.sistema, prio: 2.5 });
});
c(u.pecas).forEach(function (z) {
var A = t && t.PECAS && t.PECAS[z.peca], B = z.p || z;
if (!A || !isFinite(+B.x) || !isFinite(+B.z) || (z.sistema && s[z.sistema])) return;
q.push({ p: [+B.x, d(B.y, 0), +B.z], txt: A.nome, tipo: "peca", sis: z.sistema || "", prio: 2.2 });
});
var x = [], y = [];
v.forEach(function (z) { x.push({ p: z.p1, t: z }, { p: z.p2, t: z }); });
x.forEach(function (z, A) {
var B = z.t.sistema;
if (B !== "agua_fria" && B !== "agua_quente" && B !== "esgoto") return;
var C = x.some(function (I, J) { return J !== A && g(I.p, z.p) <= f.tol; });
if (C) return;
var D = j(z.p.y, p.niveis), E = z.p.y - D;
if (E < f.minAltura) return;
if (y.some(function (I) { return g(I, z.p) <= 0.1; })) return;
y.push(z.p);
var F = h(z.p), G = [z.p.x, D, z.p.z], H = "h = " + Math.round(E * 100) + " cm";
q.push({ p: F, txt: H, tipo: "altura", sis: B, prio: 1.5 });
r.push({ a: G, b: F, de: G, ate: F, p: i(G, F), txt: "", sis: B });
});
return { tags: q, cotas: r };
}
var m = { montar: l, K: f };
a.RvIsometrico = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
