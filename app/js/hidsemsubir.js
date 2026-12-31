/*RA:5a74cb88b8bd4534e098a715996b3e8a:fdaaf3f29edee54ccdf6dbeaaad01c43*/
(function (a) {
"use strict";
function b(s, t) { if (a[s]) return a[s]; if (typeof require === "function") { try { return require(t); } catch (u) {} } return null; }
function c(s) { return Array.isArray(s) ? s : []; }
function d(s, t) { var u = Number(s); return s != null && s !== "" && isFinite(u) ? u : t; }
function e(s) { return JSON.parse(JSON.stringify(s)); }
function f(s) { return String(Math.round(s * 10) / 10).replace(".", ","); }
function g(s) { return s && s.sistemas && s.sistemas.agua_fria; }
function h(s, t) {
var u = b("HidDimensionar", "./hiddimensionar.js"), v = s.entrada(t); if (!u || !v) return null;
v.opcoes = v.opcoes || {}; v.opcoes.pressaoMinimaPontos = s.minimos || {};
return u.calcular(v);
}
function i(s) {
var t = g(s); if (!t || !c(t.pontos).length) return null;
var u = c(t.pontos).filter(function (v) { return v.ok !== true; }).map(function (v) { return { id: String(v.famInst), p: d(v.pressaoDinamica_kpa, null), min: d(v.pressaoMinima_kpa, null) }; });
c(t.verificacoes).forEach(function (v) { if (v.ok === false && /press/i.test(String(v.nome)) && !/no ponto/.test(String(v.nome))) u.push({ id: String(v.alvo), p: d(v.valor, null), min: d(v.limite, null), rede: true }); });
return u;
}
function j(s, t) { c(s).forEach(function (u) { if (!u) return; if (u.op === "lote") j(u.ops, t); else t(u); }); }
function k(s, t) {
var u = e(s), v = {}, w = {}; t.forEach(function (y) { v[String(y.id)] = y.para; });
var x = {}; j(u, function (y) { if (y.op === "trecho" && v[String(y.id)] != null) x[String(y.id)] = y; });
Object.keys(x).forEach(function (y) { x[y].dn = v[y]; x[y].dnPressao = 1; w[y] = 1; });
j(u, function (y) { if (y.op === "instAlterar" && y.dn != null && v[String(y.id)] != null) { y.dn = v[String(y.id)]; y.dnPressao = 1; w[String(y.id)] = 1; } });
t.forEach(function (y) { if (!w[String(y.id)]) u.push({ op: "instAlterar", id: String(y.id), dn: y.para, dnPressao: 1 }); });
return u;
}
function l(s) {
var t = {}, u = [];
c(g(s) && g(s).trechos).forEach(function (v) { if (v.tipo !== "tubo" || v.id == null || t[String(v.id)] || !(d(v.dn, 0) > d(v.dnModelo, 0))) return; t[String(v.id)] = 1; u.push({ id: String(v.id), de: d(v.dnModelo, 0), para: d(v.dn, 0) }); });
return u;
}
function m(s) { return c(g(s) && g(s).pontos).reduce(function (t, u) { var v = d(u.pressaoDinamica_kpa, 0) - d(u.pressaoMinima_kpa, 0); return !t || v < t.s ? { s: v, id: String(u.famInst), p: d(u.pressaoDinamica_kpa, 0), min: d(u.pressaoMinima_kpa, 0) } : t; }, null); }
function n(s, t) { var u = m(s); return u ? " O ponto mais fraco (" + (t && t[u.id] || u.id) + ") fica com " + f(u.p) + " kPa; precisa de " + f(u.min) + " kPa." : ""; }
function o(s, t) { var u = {}; return s.map(function (v) { return t && t[v.id] || (v.rede ? "um trecho da rede" : v.id); }).filter(function (v) { if (u[v]) return false; u[v] = 1; return true; }).join(", "); }
function p(s) {
var t = {}; s.forEach(function (u) { var v = u.de + " para " + u.para; (t[v] = t[v] || []).push(u.id); });
return Object.keys(t).map(function (u) { return t[u].length + (t[u].length === 1 ? " trecho" : " trechos") + " de DN " + u; }).join(", ");
}
function q(s) {
var t = [], u = h(s, s.ops), v = i(u);
if (!v) return { ok: false, tentou: t, motivo: "o cálculo da água fria não rodou (confira se a caixa d'água está ligada aos aparelhos)" };
var w = l(u);
function x(C, D, E, F, G, H) {
var I = h(s, D), J = i(I);
if (J && !J.length) return { ok: true, modo: C, ops: D, mudancas: E, texto: F + n(I, s.nomes), custo: G || null, elementos: H, resultado: I, tentou: t };
var K = J && J.filter(function (L) { return L.rede && /^pz/.test(L.id); })[0];
t.push({ modo: C, motivo: K ? "a caixa está baixa demais até para ele: a água chegaria na bomba com " + f(K.p) + " kPa e a norma pede " + f(K.min) + " kPa" : J ? "ainda falta pressão em " + o(J, s.nomes) : "o cálculo não fechou" }); return null;
}
if (!v.length) {
if (!w.length) return { ok: true, modo: "atende", ops: s.ops, mudancas: [], texto: "Com os diâmetros do cálculo a pressão já atende." + n(u, s.nomes), custo: null, elementos: [], resultado: u, tentou: t };
var y = x("dn", k(s.ops, w), w, "Resolvi sem subir a caixa: tubo maior em " + p(w) + ".", null, w.map(function (C) { return C.id; })); if (y) return y;
} else t.push({ modo: "dn", motivo: "não basta, falta pressão em " + o(v, s.nomes) });
var z = c(u.pressurizacao && u.pressurizacao.casos), A = c(z[0] && z[0].opcoes), B = null;
[["b", "dn_travado"], ["c", "pressurizador"], ["d", "conjunto"]].forEach(function (C) {
if (B) return; var D = A.filter(function (L) { return L.id === C[0]; })[0]; if (!D) return;
if (!D.resolve || !c(D.ops).length) { t.push({ modo: C[1], motivo: String(D.consequencia || "não resolve") }); return; }
var E = D.custo && D.custo.texto || null, F = D.custo && D.custo.total != null ? D.custo.total : null;
if (C[0] === "b") {
var G = {}; c(g(u).trechos).forEach(function (L) { G[String(L.id)] = d(L.dnModelo, 0); });
var H = D.ops.map(function (L) { return { id: String(L.id), de: G[String(L.id)] || 0, para: d(L.dn, 0) }; }).filter(function (L) { return L.para > L.de; });
B = H.length ? x("dn_travado", k(s.ops, H), H, "Resolvi sem subir a caixa: tubo maior em " + p(H) + ", inclusive em tubo que estava com o diâmetro fixo.", E, H.map(function (L) { return L.id; })) : null; return;
}
var I = z[0].entradas && z[0].entradas.origemPiso, J = I ? " A base fica " + (/^sobre /.test(I) ? I : "no nível de: " + I) + "." : "";
var K = D.escolha ? D.escolha.nome : D.titulo;
B = x(C[1], k(s.ops, w).concat(e(D.ops)), w, "Resolvi sem subir a caixa: pus um " + (C[0] === "c" ? "pressurizador" : "conjunto de pressurização") + " (" + K + ") na saída da caixa, com registros, desvio para faltar energia e ponto de força." + J, E, c(D.pecas).slice());
});
if (B) return B;
return { ok: false, tentou: t, resultado: u, motivo: t.map(function (C) { return ({ dn: "tubo maior", dn_travado: "tubo maior também nos de diâmetro fixo", pressurizador: "pressurizador", conjunto: "conjunto predial" })[C.modo] + ": " + C.motivo; }).join("; ") };
}
var r = { VERSAO: 1, resolver: q, _int: { falhas: i, comDn: k, maiores: l } };
a.HidSemSubir = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
