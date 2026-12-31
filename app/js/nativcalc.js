/*RA:7aa3ccb068357364a9e95b913940f41f:9b37b45436880b06db983f3b4d441f12*/
(function (a) {
"use strict";
var b = { verde: "#1f9d55", laranja: "#b45309", vermelho: "#d93025", cinza: "#66707b" };
var c = { verde: "Atende", laranja: "Atende com ressalva ou pendência", vermelho: "Não atende", cinza: "Sem cálculo" };
var d = "Cálculo de apoio — o engenheiro responsável confere e assina (ART)";
function e(m) { return typeof m === "number" && isFinite(m); }
function f(m) { var n = {}, o = []; (m || []).forEach(function (p) { if (p != null && p !== "" && !n[p]) { n[p] = 1; o.push(p); } }); return o; }
function g(m) {
var n = [], o = [], p = [], q = [], r = [];
var s = {
ver: function (t, u, v, w, x) {
x = x || {};
var y = { nome: t, solicitante: u, resistente: v, unidade: w || "", norma: x.norma || "", item: x.item || "", fonte: x.fonte || "", obs: x.obs || "" };
if (x.sit) { y.sit = x.sit; y.razao = e(x.razao) ? x.razao : null; }
else if (!e(u) || !e(v) || (v <= 0 && u > 0)) {
y.razao = null;
var z = u === Infinity && e(v);
y.sit = z || (e(u) && e(v)) ? (x.soAviso ? "atencao" : "falha") : "pendente";
if (y.sit === "pendente") o.push(t + ": sem valor para verificar");
} else {
y.razao = v > 0 ? u / v : 0;
if (y.razao > 1 + 1e-6) y.sit = x.soAviso ? "atencao" : "falha";
else y.sit = x.ressalva ? "atencao" : "ok";
}
if (x.norma) r.push(x.norma);
n.push(y); return y;
},
pendencia: function (t) { o.push(t); return s; },
premissa: function (t, u, v) { p.push({ nome: t, valor: u, fonte: v || "" }); return s; },
aviso: function (t) { q.push(t); return s; },
norma: function (t) { r.push(t); return s; },
temFalha: function () { return n.some(function (t) { return t.sit === "falha"; }); },
fechar: function (t) {
var u = f(o), v = f(q), w = s.temFalha();
var x = n.some(function (A) { return A.sit === "atencao" || A.sit === "pendente"; }) || u.length > 0;
var y = w ? "vermelho" : (!n.length ? "cinza" : (x ? "laranja" : "verde"));
var z = { ok: true, motor: m || "", status: y, cor: b[y], situacao: c[y], rotulo: d, verificacoes: n, pendencias: u, premissas: p, avisos: v, normas: f(r) };
if (t) Object.keys(t).forEach(function (A) { z[A] = t[A]; });
return z;
}
};
return s;
}
function h(m, n) { return { ok: false, motor: m, motivo: n, status: "cinza", cor: b.cinza, situacao: c.cinza, rotulo: d, verificacoes: [], pendencias: [n], premissas: [], avisos: [], normas: [] }; }
function i(m) {
if (m === null || m === undefined) return "null";
if (typeof m === "number") return isFinite(m) ? String(Math.round(m * 1e6) / 1e6) : "null";
if (typeof m !== "object") return JSON.stringify(m);
if (Object.prototype.toString.call(m) === "[object Array]") return "[" + m.map(i).join(",") + "]";
return "{" + Object.keys(m).filter(function (n) { return m[n] !== undefined && typeof m[n] !== "function"; }).sort().map(function (n) { return JSON.stringify(n) + ":" + i(m[n]); }).join(",") + "}";
}
function j(m) {
var n = i(m), o = 2166136261, p;
for (p = 0; p < n.length; p++) { o ^= n.charCodeAt(p); o = (o + ((o << 1) + (o << 4) + (o << 7) + (o << 8) + (o << 24))) >>> 0; }
return ("0000000" + o.toString(16)).slice(-8) + "-" + n.length;
}
function k(m, n) { return !!(m && m.assinatura && m.assinatura !== j(n)); }
var l = { COR: b, TEXTO: c, ROTULO: d, novo: g, invalido: h, assinatura: j, estavel: i, desatualizado: k };
a.NativCalc = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
