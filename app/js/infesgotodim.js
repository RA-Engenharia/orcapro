/*RA:fbee2e9954c1d213e26ad83f9412b3cf:d13e4cb6cfa91cec4719c3b057baa41a*/
(function (a) {
"use strict";
function b() { return a.InfEsgoto || (typeof require === "function" ? require("./infesgoto.js") : null); }
function c() { return a.InfEsgotoTabelas || (typeof require === "function" ? require("./infesgototabelas.js") : null); }
function d(j, k) { if (j == null || j === "") return k; var l = Number(j); return isFinite(l) ? l : k; }
function e(j) { return Array.isArray(j) ? j : []; }
function f(j) { return JSON.parse(JSON.stringify(j)); }
function g(j) { return Math.ceil(j * 1e5 - 1e-7) / 1e5; }
function h(j, k, l) {
l = l || {};
var m = b(), n = c(), o = f(j);
o.criterio = Object.assign({}, j.criterio || {}, k || {});
var p = o.criterio, q = o.opcoes || {};
var r = n.CRITERIO_CAMPOS.filter(function (Ca) { return d(p[Ca.id], null) == null; });
if (r.length) return { ok: false, motivo: "Sem criterio informado: " + r.map(function (Ca) { return Ca.rotulo; }).join("; ") + " (NBR 9649 / concessionaria).", pendencias: n.pendenciasCriterio(p, q) };
var s = e(l.diametros).length ? e(l.diametros).map(function (Ca) { return { dn: d(Ca.dn, d(Ca.interno, 0)), interno: d(Ca.interno, d(Ca.dn, 0)) }; }) : n.serieInicial();
s = s.filter(function (Ca) { return Ca.interno > 0; }).sort(function (Ca, Da) { return Ca.interno - Da.interno; });
var t = d(p.tauMin, 0), u = d(p.yDmax, 0.75), v = d(p.declMin, 0), w = d(p.diamMin, 0), x = d(p.recobMin, 0), y = d(p.kVc, null), z = d(p.yDmaxVc, null), A = d(p.velMax, null), B = Math.max(0, d(q.espParede, 0));
var C = d(l.nPadrao, null), D = d(l.declMaxAbsoluta, 0.5);
var E = {}; e(o.trechos).forEach(function (Ca) { E[String(Ca.id)] = { diam: Ca.diam, decl: Ca.decl }; });
e(o.trechos).forEach(function (Ca) { if (!(d(Ca.n, 0) > 0) && C != null) Ca.n = C; if (!Ca.travado) { Ca.diam = (s.filter(function (Da) { return Da.interno >= w; })[0] || s[0]).interno; Ca.decl = Math.max(v, 0.001); } });
var F = m.normalizar(o);
if (!F.ok) return { ok: false, motivo: F.erros[0], erros: F.erros, pendencias: n.pendenciasCriterio(p, q) };
var G = m.calcular(j), H = {}, I = [], J = {};
var K = e(o.nos), L = {}; e(o.trechos).forEach(function (Ca) { L[String(Ca.id)] = Ca; });
var M = {}; K.forEach(function (Ca) { M[String(Ca.id)] = Ca; });
for (var N = 0; N < F.ordem.length; N++) {
var O = F.ordem[N], P = F.saida[O]; if (!P) continue;
var Q = L[P]; if (Q.travado) continue;
var R = m.calcular(o); if (!R.ok) return { ok: false, motivo: R.motivo, erros: R.erros, pendencias: R.pendencias || [] };
var S = R.trechos[P], T = S.qIni / 1000, U = S.qFim / 1000, V = S.comp, W = Number(Q.n);
var X = Math.max(w, 0); F.entra[O].forEach(function (Ca) { X = Math.max(X, d(L[Ca].diam, 0)); });
var Y = m.recobDoTrecho ? m.recobDoTrecho(p, Q) : null, Z = Y != null ? Y : x;
var _ = Number(M[String(Q.para)].cota), $ = E[P].diam, aa = E[P].decl, ba = null, ca = null, da = [];
for (var ea = 0; ea < s.length && !ba; ea++) {
var fa = s[ea].interno; if (fa < X - 1e-9) continue;
var ga = fa / 1000, ha = m.declParaLamina(ga, W, U, u), ia = m.declParaTensao(ga, W, T, t, Math.max(v, 1e-6), D);
if (ha == null) ha = 0;
ca = { dn: fa };
if (ia == null) continue;
var ja = Math.max(v, ha, ia), ka = ja, la, ma = null;
for (la = 0; la < 4; la++) {
Q.diam = fa; Q.decl = g(ka);
var na = m.calcular(o); if (!na.ok) break; ma = na.nos[O].cotaFundoSaida;
var oa = (ma - (_ - Z - ga - B)) / V;
var pa = Math.max(ja, oa);
if (Math.abs(pa - ka) < 1e-9) { ka = pa; break; } ka = pa;
}
var qa = ma != null ? (ma - (_ - Z - ga - B)) / V : 0;
var ra = false;
if (y != null && z != null) {
var sa = m.estado(ga, W, ka, U, y);
if (sa.Vc != null && sa.V > sa.Vc + 1e-12 && sa.yD > z + 1e-9) { var ta = m.declParaLamina(ga, W, U, z); if (ta == null) continue; if (ta > ka) { ka = ta; ra = true; } }
}
if (A != null) {
var ua = function (Ca) { return m.estado(ga, W, Ca, U, null).V; };
if (ua(ja) > A + 1e-9) continue;
var va = ja, wa = D; if (ua(wa) <= A) va = wa; else { for (la = 0; la < 120; la++) { var xa = (va + wa) / 2; if (ua(xa) <= A) va = xa; else wa = xa; } }
if (ka > va) { ka = va; if (qa > va + 1e-9) I.push("Trecho " + P + ": o terreno cai mais do que a declividade maxima por velocidade permite; para manter o recobrimento minimo insira um PV intermediario com degrau ou tubo de queda."); }
}
if (ka > D) continue;
ba = { dn: fa, I: g(ka), Inec: ja, Ilam: ha, Itau: ia, Icob: qa, vc: ra };
}
if (!ba) {
var ya = s[s.length - 1].interno; Q.diam = Math.max(ya, X); Q.decl = Math.max(v, 0.001); J[P] = 1;
I.push("Trecho " + P + ": nenhum diametro da serie fecha o criterio (tensao trativa, lamina" + (A != null ? ", velocidade" : "") + "): fica o maior diametro e o trecho segue FORA do criterio.");
} else {
Q.diam = ba.dn; Q.decl = ba.I;
if (ba.Itau >= ba.Ilam && ba.Itau >= v - 1e-12 && ba.Itau > ba.Icob) da.push("tensao trativa minima");
if (ba.Ilam > ba.Itau && ba.Ilam >= ba.Icob) da.push("lamina maxima");
if (ba.Icob > ba.Inec + 1e-9) da.push("recobrimento minimo (o tubo acompanha o terreno)");
if (ba.vc) da.push("lamina maxima com V > Vc (NBR 9649 5.1.5.1)");
if (!da.length) da.push("declividade minima");
}
if (Math.abs($ - Q.diam) > 1e-9 || Math.abs(aa - Q.decl) > 1e-12) H[P] = { trecho: P, de: { diam: $, decl: aa }, para: { diam: Q.diam, decl: Q.decl }, motivos: da };
}
var za = m.calcular(o);
var Aa = za.ok ? za.foraCriterio : [];
var Ba = n.pendenciasCriterio(p, q);
if (za.ok) za.avisos.forEach(function (Ca) { I.push(Ca); });
return { ok: true, modelo: o, mudancas: Object.keys(H).map(function (Ca) { return H[Ca]; }), antes: G.ok ? { foraCriterio: G.foraCriterio } : null, depois: za.ok ? { foraCriterio: za.foraCriterio, resultado: za } : null,
converge: za.ok && Aa.length === 0, foraCriterio: Aa, avisos: I, pendencias: Ba, serie: s, fonteSerie: n.FONTE_SERIE };
}
var i = { VERSAO: 1, dimensionar: h };
a.InfEsgotoDim = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
