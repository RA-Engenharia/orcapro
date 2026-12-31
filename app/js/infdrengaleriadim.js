/*RA:335b46c9db24a647d4daf604607a9f18:a19d397dba15a813e862f5d7937cff7b*/
(function (a) {
"use strict";
function b() { return a.InfDrenGaleria || (typeof require === "function" ? require("./infdrengaleria.js") : null); }
function c() { return a.InfDrenTabelas || (typeof require === "function" ? require("./infdrentabelas.js") : null); }
function d(j, k) { if (j == null || j === "") return k; var l = Number(j); return isFinite(l) ? l : k; }
function e(j) { return Array.isArray(j) ? j : []; }
function f(j) { return JSON.parse(JSON.stringify(j)); }
function g(j) { return Math.ceil(j * 1e5 - 1e-7) / 1e5; }
function h(j, k, l) {
l = l || {};
var m = b(), n = f(j); n.criterio = Object.assign({}, j.criterio || {}, k || {});
var o = n.criterio, p = n.opcoes || {}, q = ["velMax", "velMin", "yDmax", "diamMin", "recobMin"].filter(function (ra) { return d(o[ra], null) == null; });
if (q.length) return { ok: false, motivo: "Sem criterio informado: " + q.join(", ") + " (IPR-724 6.5 ou norma municipal; InfDrenGaleria.criterioPadrao()).", pendencias: q.map(function (ra) { return "Informar " + ra; }) };
var r = e(l.diametros).length ? e(l.diametros).map(function (ra) { return d(ra.interno, d(ra.dn, 0)); }) : c().dados.serieDN.slice();
var s = r.filter(function (ra) { return ra > 0; }).sort(function (ra, sa) { return ra - sa; }).map(function (ra) { return { forma: "circular", diam: ra, alt: ra / 1000 }; });
e(l.celulas).slice().sort(function (ra, sa) { return ra.B * ra.H - sa.B * sa.H; }).forEach(function (ra) { s.push({ forma: "retangular", B: ra.B, H: ra.H, diam: ra.H * 1000, alt: ra.H }); });
var t = d(o.velMax, 4.5), u = d(o.velMin, 1), v = d(o.yDmax, 0.85), w = d(o.diamMin, 400), x = d(o.recobMin, 0.6), y = Math.max(0, d(p.espParede, 0));
var z = d(l.nPadrao, null), A = d(l.declMaxAbsoluta, 0.5), B = d(l.declMinima, 0.0005);
var C = {}; e(n.trechos).forEach(function (ra) { C[String(ra.id)] = { forma: ra.forma, diam: ra.diam, B: ra.B, H: ra.H, decl: ra.decl }; });
e(n.trechos).forEach(function (ra) { if (!(d(ra.n, 0) > 0) && z != null) ra.n = z; if (!ra.travado) { var sa = s.filter(function (ta) { return ta.forma !== "circular" || ta.diam >= w; })[0] || s[0]; ra.forma = sa.forma; ra.diam = sa.diam; ra.B = sa.B; ra.H = sa.H; ra.decl = Math.max(B, 0.001); } });
var D = m.normalizar(n); if (!D.ok) return { ok: false, motivo: D.erros[0], erros: D.erros };
var E = m.calcular(j), F = {}, G = [], H = {}, I = {}, J = {};
e(n.trechos).forEach(function (ra) { I[String(ra.id)] = ra; }); e(n.nos).forEach(function (ra) { J[String(ra.id)] = ra; });
for (var K = 0; K < D.ordem.length; K++) {
var L = D.ordem[K], M = D.saida[L]; if (!M) continue; var N = I[M]; if (N.travado) continue;
var O = m.calcular(n); if (!O.ok) return { ok: false, motivo: O.motivo, erros: O.erros, pendencias: O.pendencias || [] };
var P = O.trechos[M], Q = P.qFim, R = P.comp, S = Number(N.n), T = Number(J[String(N.para)].cota);
var U = 0; D.entra[L].forEach(function (ra) { U = Math.max(U, d(I[ra].diam, 0)); });
var V = C[M], W = null, X = [];
var Y = [], Z = Number(J[String(N.de)].cota), _ = (Z - T) / R;
for (var $ = 0; $ < s.length; $++) {
var aa = s[$]; if (aa.diam < U - 1e-9 || (aa.forma === "circular" && aa.diam < w - 1e-9)) continue;
var ba = m.secDe({ forma: aa.forma, diam: aa.diam, B: aa.B, H: aa.H });
var ca = m.declParaLamina(ba, S, Q, v); if (ca == null) ca = 0;
var da = function (ra) { return m.estado(ba, S, ra, Q).V; };
var ea = Q > 0 ? m.declParaMonotona(da, u, B, A) : B; if (ea == null) continue;
var fa = Math.max(B, ca, ea), ga = fa, ha, ia = null;
for (ha = 0; ha < 4; ha++) {
N.forma = aa.forma; N.diam = aa.diam; N.B = aa.B; N.H = aa.H; N.decl = g(ga);
var ja = m.calcular(n); if (!ja.ok) break; ia = ja.nos[L].cotaFundoSaida;
var ka = (ia - (T - x - aa.alt - y)) / R, la = Math.max(fa, ka);
if (Math.abs(la - ga) < 1e-9) { ga = la; break; } ga = la;
}
var ma = ia != null ? (ia - (T - x - aa.alt - y)) / R : 0;
if (ga > A) continue;
if (m.estado(ba, S, g(ga), Q).V > t + 1e-9) continue;
Y.push({ s: aa, I: g(ga), Ilam: ca, Ivel: ea, Icob: ma });
}
W = Y.length ? Y[0] : null;
if (l.seguirTerreno !== false && _ > 0) { var na = Y.filter(function (ra) { return ra.I <= _ + 1e-9; })[0]; if (na) W = na; }
if (!W) {
var oa = s[s.length - 1]; N.forma = oa.forma; N.diam = Math.max(oa.diam, U); N.B = oa.B; N.H = oa.H; N.decl = Math.max(B, 0.001); H[M] = 1;
G.push("Trecho " + M + ": nenhuma secao da serie fecha o criterio (lamina, velocidades): fica a maior e o trecho segue FORA do criterio.");
} else {
N.forma = W.s.forma; N.diam = W.s.diam; N.B = W.s.B; N.H = W.s.H; N.decl = W.I;
if (W.Icob > Math.max(W.Ilam, W.Ivel, B) + 1e-9) X.push("recobrimento minimo (o tubo acompanha o terreno)");
else if (W.Ivel >= W.Ilam && W.Ivel > B + 1e-12) X.push("velocidade minima (auto-limpeza)");
else if (W.Ilam > B + 1e-12) X.push("lamina maxima y/D");
else X.push("declividade minima");
}
if (Math.abs(d(V.diam, 0) - N.diam) > 1e-9 || Math.abs(d(V.decl, 0) - N.decl) > 1e-12 || V.forma !== N.forma) F[M] = { trecho: M, de: { forma: V.forma, diam: V.diam, decl: V.decl }, para: { forma: N.forma, diam: N.diam, B: N.B, decl: N.decl }, motivos: X };
}
var pa = m.calcular(n), qa = pa.ok ? pa.foraCriterio : [];
return { ok: true, modelo: n, mudancas: Object.keys(F).map(function (ra) { return F[ra]; }), antes: E.ok ? { foraCriterio: E.foraCriterio } : null, depois: pa.ok ? { foraCriterio: qa, resultado: pa } : null,
converge: pa.ok && qa.length === 0, foraCriterio: qa, avisos: G.concat(pa.ok ? pa.avisos : []), pendencias: pa.ok ? pa.pendencias : [], serie: s, fonteSerie: c().dados.serieFonte };
}
var i = { VERSAO: 1, dimensionar: h };
a.InfDrenGaleriaDim = i; if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
