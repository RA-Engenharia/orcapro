/*RA:7fd11d60edafc2e8ba22b68b433b81ab:23c653a443334e8e528560edade075ed*/
(function (a) {
"use strict";
function b(n) { return typeof n === "number" && isFinite(n); }
function c(n, o) { if (n == null || n === "") return o; var p = Number(n); return isFinite(p) ? p : o; }
function d(n) { return Array.isArray(n) ? n : []; }
function e() { return a.InfDrenSarjeta || (typeof require === "function" ? require("./infdrensarjeta.js") : null); }
function f() { return a.InfDrenTabelas || (typeof require === "function" ? require("./infdrentabelas.js") : null); }
function g(n) {
var o = {}; n.listaNos.forEach(function (p) { var q = [], r = p; while (r && r.saida) { q.push(r.saida); r = n.nos[n.trechos[r.saida].para]; } o[p.id] = q; });
return o;
}
function h(n, o, p) {
var q = c(p.tol, 5), r = p.ligacao || {}, s = [], t = {};
d(n).forEach(function (u) {
var v = null, w = Infinity;
if (r[u.id] != null && o && o.nos[r[u.id]]) { v = o.nos[r[u.id]]; w = Math.hypot(v.x - u.x, v.z - u.z); }
else if (o) o.listaNos.forEach(function (x) { var y = Math.hypot(x.x - u.x, x.z - u.z); if (y < w) { w = y; v = x; } });
if (!v) { s.push("Boca " + u.id + ": sem PV de galeria para ligar."); return; }
if (w > q) s.push("Boca " + u.id + ": o PV mais proximo (" + v.id + ") esta a " + w.toFixed(1) + " m (acima de " + q + " m): conferir a ligacao.");
t[u.id] = { no: v.id, dist: w };
});
return { lig: t, avisos: s };
}
function i(n, o, p) {
if (p && n.local && n.local !== "baixo") { var q = e().espalhamentoSag(p, o), r = e().vazao(p, q); return o > 0 ? e().captura(n, p, r, n.local).Qi : 0; }
var s = n.tipo || "guia", t = b(n.fatorSag) ? n.fatorSag : f().reducaoBL("baixo", s);
return e().capacidadeSag(n, o) * (b(t) ? t : 1);
}
function j(n, o, p) {
p = p || {}; var q = p.modo === "dinamico" ? "dinamico" : "projeto", r = [], s = h(n, o, p), t = o ? g(o) : {}, u;
var v = {}; if (o) o.listaTrechos.forEach(function (B) { v[B.id] = p.capacidade === "plena" ? B.hFim.Qplena : B.hFim.Qmax; });
var w = { modo: q, bocas: {}, trechos: {}, passoT: null, avisos: r.concat(s.avisos) };
d(n).forEach(function (B) { w.bocas[B.id] = { id: B.id, no: s.lig[B.id] ? s.lig[B.id].no : null, demanda: 0, aceito: 0, volCapt: 0, volRej: 0, volDem: 0, qMaxCapt: 0, hMax: 0 }; });
o && o.listaTrechos.forEach(function (B) { w.trechos[B.id] = { id: B.id, cap: v[B.id], carga: 0, cargaMax: 0, sobrecarregado: false, tSobre: 0 }; });
var x = {}, y = {};
function z(B, C) {
if (w.passoT === B) return;
w.passoT = B;
var D = {}; Object.keys(w.trechos).forEach(function (E) { D[E] = 0; });
Object.keys(w.bocas).forEach(function (E) { var F = w.bocas[E]; if (!F.no) return; t[F.no].forEach(function (G) { D[G] += x[E] || 0; }); });
Object.keys(w.trechos).forEach(function (E) { var F = w.trechos[E]; F.carga = D[E]; if (D[E] > F.cargaMax) F.cargaMax = D[E]; y[E] = D[E] > F.cap ? F.cap / D[E] : 1; F.sobrecarregado = D[E] > F.cap + 1e-12; if (F.sobrecarregado) F.tSobre += C || 0; });
}
var A = d(n).map(function (B) {
var C = { id: B.id, x: B.x, z: B.z, qmax: c(B.Qi, 0) };
if (q === "dinamico") {
C.qmax = 0;
C.qfn = function (D, E, F, G) {
z(E, F); var H = w.bocas[B.id], I = i(B, D, B.g || (p.geo && p.geo[B.calha]) || null), J = 1;
if (H.no) t[H.no].forEach(function (L) { if (y[L] < J) J = y[L]; });
x[B.id] = I; H.demanda = I; H.aceito = I * J; if (D > H.hMax) H.hMax = D; if (H.aceito > H.qMaxCapt) H.qMaxCapt = H.aceito;
if (F > 0) {
H.volCapt += H.aceito * F; H.volDem += (I - H.aceito) * F;
var K = b(G) && G > 0 ? D * G : Infinity; H.volRej += Math.max(0, Math.min(I * F, K) - H.aceito * F);
}
return H.aceito;
};
}
return C;
});
return { ok: true, modo: q, sumidouros: A, ligacao: s.lig, estado: w, avisos: w.avisos, capTrecho: v };
}
function k(n, o) {
n = n || {}; o = o || {}; var p = n.galeria, q = d(n.bocas), r = d(n.calhas), s = c(o.slMin, 0.0005);
if (!q.length) return { ok: false, motivo: "A drenagem não tem bocas de lobo: varra as sarjetas na janela Drenagem pluvial." };
if (!p || !d(p.listaNos).length || !d(p.listaTrechos).length) return { ok: false, motivo: "A galeria da drenagem não está calculada: calcule-a na janela Drenagem pluvial." };
var t = [];
var u = q.map(function (w) {
var x = null; r.forEach(function (B) { if (B.id === w.calha) x = B; });
if (!x || !b(c(x.n, NaN)) || !b(c(x.Sx, NaN))) { if (w.local && w.local !== "baixo") t.push("Boca " + w.id + ": sem a geometria da sarjeta; a captação usa o vertedor de ponto baixo (pode superestimar numa boca em declive)."); return Object.assign({}, w); }
var y = d(x.pts), z = s, A;
for (A = 0; A + 1 < y.length; A++) if (w.s >= y[A].s - 1e-9 && w.s <= y[A + 1].s + 1e-9 && y[A + 1].s > y[A].s) { z = Math.max(Math.abs((y[A].y - y[A + 1].y) / (y[A + 1].s - y[A].s)), s); break; }
return Object.assign({}, w, { g: { n: Number(x.n), Sx: Number(x.Sx), SL: z, W: c(x.W, 0), a: c(x.a, 0) } });
});
var v = j(u, p, { modo: "dinamico", capacidade: o.capacidade, tol: o.tol, ligacao: o.ligacao });
v.avisos = t.concat(v.avisos || []); v.estado.avisos = v.avisos; return v;
}
function l(n) {
var o = n.estado, p = Object.keys(o.trechos).filter(function (t) { return o.trechos[t].tSobre > 0; }), q = 0, r = 0;
var s = 0; Object.keys(o.bocas).forEach(function (t) { q += o.bocas[t].volRej; s += o.bocas[t].volDem; r += o.bocas[t].volCapt; });
return { capturado: r, devolvidoARua: q, demandaRecusada: s, trechosSobrecarregados: p, bocas: Object.keys(o.bocas).map(function (t) { var u = o.bocas[t]; return { id: u.id, no: u.no, hMax: u.hMax, qMax: u.qMaxCapt, volCapt: u.volCapt, volRej: u.volRej, volDem: u.volDem }; }), trechos: Object.keys(o.trechos).map(function (t) { var u = o.trechos[t]; return { id: u.id, cap: u.cap, cargaMax: u.cargaMax, sobrecarregado: u.tSobre > 0 }; }), avisos: n.avisos.slice() };
}
var m = { VERSAO: 1, ligarBocas: h, capBoca: i, acoplar: j, daDrenagem: k, resumo: l, caminhos: g };
a.InfDrenAcopla = m; if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
