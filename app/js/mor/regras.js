/*RA:b75100fa6efa4e5e01e82ec3ff3fe23d:e3e33555529be1fe32959d9d32ccf9e9*/
(function (a) {
"use strict";
var b = {
sqrt: { n: 1, f: Math.sqrt }, abs: { n: 1, f: Math.abs },
ceil: { n: 1, f: Math.ceil }, floor: { n: 1, f: Math.floor },
round: { n: 1, f: Math.round }, cos: { n: 1, f: Math.cos }, atan: { n: 1, f: Math.atan },
max: { n: -1, f: Math.max }, min: { n: -1, f: Math.min },
se: { n: 3, f: null }
};
function c(l, m, n) {
var o = new Error(l + (m != null ? "  [expressão: " + m + (n != null && n >= 0 ? " — posição " + n : "") + "]" : ""));
o.name = "MorRegrasErro"; o.posicao = n == null ? -1 : n; o.expressao = m;
return o;
}
function d(l) {
var m = [], n = 0, o = l.length, p, q;
while (n < o) {
p = l.charAt(n);
if (/\s/.test(p)) { n++; continue; }
if (/[0-9]/.test(p) || (p === "." && /[0-9]/.test(l.charAt(n + 1)))) {
q = /^(?:[0-9]+\.?[0-9]*|\.[0-9]+)(?:[eE][+-]?[0-9]+)?/.exec(l.slice(n));
m.push({ k: "num", v: parseFloat(q[0]), p: n }); n += q[0].length; continue;
}
if (/[A-Za-z_]/.test(p)) {
q = /^[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)*/.exec(l.slice(n));
m.push({ k: "id", v: q[0], p: n }); n += q[0].length; continue;
}
if (p === "'" || p === '"') {
var r = n + 1, s = "";
while (r < o && l.charAt(r) !== p) s += l.charAt(r++);
if (r >= o) throw c("Texto sem aspas de fechamento", l, n);
m.push({ k: "str", v: s, p: n }); n = r + 1; continue;
}
var t = l.substr(n, 2);
if (t === "&&" || t === "||" || t === "==" || t === "!=" || t === "<=" || t === ">=") { m.push({ k: "op", v: t, p: n }); n += 2; continue; }
if ("+-*/%<>!(),".indexOf(p) > -1) { m.push({ k: "op", v: p, p: n }); n++; continue; }
if (p === "=") throw c("Use == para comparar (o = sozinho não é aceito)", l, n);
if (p === "&" || p === "|") throw c("Use && ou || (símbolo único não é aceito)", l, n);
throw c("Caractere não permitido «" + p + "»", l, n);
}
m.push({ k: "fim", v: "", p: o });
return m;
}
function e(l) {
var m = d(l), n = 0, o = [];
function p() { return m[n]; }
function q(B) { return m[n].k === "op" && m[n].v === B; }
function r(B) {
if (!q(B)) throw c("Esperava «" + B + "» e achei «" + (m[n].v === "" ? "fim da expressão" : m[n].v) + "»", l, m[n].p);
n++;
}
function s() { var B = t(); while (q("||")) { n++; B = { t: "||", a: B, b: t() }; } return B; }
function t() { var B = u(); while (q("&&")) { n++; B = { t: "&&", a: B, b: u() }; } return B; }
function u() { var B = v(); while (q("==") || q("!=")) { var C = m[n++].v; B = { t: C, a: B, b: v() }; } return B; }
function v() { var B = w(); while (q("<") || q("<=") || q(">") || q(">=")) { var C = m[n].p, D = m[n++].v; B = { t: D, a: B, b: w(), p: C }; } return B; }
function w() { var B = x(); while (q("+") || q("-")) { var C = m[n].p, D = m[n++].v; B = { t: D, a: B, b: x(), p: C }; } return B; }
function x() { var B = y(); while (q("*") || q("/") || q("%")) { var C = m[n].p, D = m[n++].v; B = { t: D, a: B, b: y(), p: C }; } return B; }
function y() {
var B = m[n].p;
if (q("!")) { n++; return { t: "!", a: y() }; }
if (q("-")) { n++; return { t: "neg", a: y(), p: B }; }
if (q("+")) { n++; return { t: "pos", a: y(), p: B }; }
return z();
}
function z() {
var B = p();
if (B.k === "num") { n++; return { t: "lit", v: B.v }; }
if (B.k === "str") { n++; return { t: "lit", v: B.v }; }
if (B.k === "id") {
n++;
if (B.v === "true") return { t: "lit", v: true };
if (B.v === "false") return { t: "lit", v: false };
if (q("(")) {
if (!Object.prototype.hasOwnProperty.call(b, B.v)) throw c("Função «" + B.v + "» não existe (permitidas: " + Object.keys(b).join(", ") + ")", l, B.p);
n++;
var C = [];
if (!q(")")) { C.push(s()); while (q(",")) { n++; C.push(s()); } }
r(")");
var D = b[B.v];
if (D.n >= 0 && C.length !== D.n) throw c("Função «" + B.v + "» pede " + D.n + " argumento(s) e recebeu " + C.length, l, B.p);
if (D.n < 0 && !C.length) throw c("Função «" + B.v + "» pede ao menos 1 argumento", l, B.p);
return { t: "fn", n: B.v, args: C, p: B.p };
}
if (o.indexOf(B.v) < 0) o.push(B.v);
return { t: "var", n: B.v, p: B.p };
}
if (q("(")) { n++; var E = s(); r(")"); return E; }
throw c(B.k === "fim" ? "Expressão incompleta" : "Não esperava «" + B.v + "»", l, B.p);
}
if (m.length === 1) throw c("Expressão vazia", l, 0);
var A = s();
if (p().k !== "fim") throw c("Sobrou «" + p().v + "» depois do fim da expressão", l, p().p);
return { raiz: A, vars: o };
}
function f(l, m, n, o) {
if (typeof l !== "number") throw c("«" + o + "» exige número, mas recebeu " + (typeof l === "boolean" ? "verdadeiro/falso" : "texto"), m, n);
return l;
}
function g(l, m, n) {
var o, p;
switch (l.t) {
case "lit": return l.v;
case "var":
if (!m || !Object.prototype.hasOwnProperty.call(m, l.n) || m[l.n] === undefined || m[l.n] === null) throw c("Variável «" + l.n + "» não está definida (responda a pergunta ou informe o parâmetro)", n, l.p);
return m[l.n];
case "!": return !g(l.a, m, n);
case "neg": return -f(g(l.a, m, n), n, l.p, "-");
case "pos": return f(g(l.a, m, n), n, l.p, "+");
case "||": return !!g(l.a, m, n) || !!g(l.b, m, n);
case "&&": return !!g(l.a, m, n) && !!g(l.b, m, n);
case "==": return g(l.a, m, n) === g(l.b, m, n);
case "!=": return g(l.a, m, n) !== g(l.b, m, n);
case "fn":
if (l.n === "se") return g(l.args[0], m, n) ? g(l.args[1], m, n) : g(l.args[2], m, n);
var q = l.args.map(function (r) { return f(g(r, m, n), n, l.p, l.n + "()"); });
return b[l.n].f.apply(null, q);
}
o = g(l.a, m, n); p = g(l.b, m, n);
if (l.t === "+" && (typeof o === "string" || typeof p === "string")) throw c("Não some texto com número; use só números em contas", n, l.p);
o = f(o, n, l.p, l.t); p = f(p, n, l.p, l.t);
switch (l.t) {
case "+": return o + p;
case "-": return o - p;
case "*": return o * p;
case "/": if (p === 0) throw c("Divisão por zero", n, l.p); return o / p;
case "%": if (p === 0) throw c("Divisão por zero", n, l.p); return o % p;
case "<": return o < p;
case "<=": return o <= p;
case ">": return o > p;
case ">=": return o >= p;
}
throw c("Operador desconhecido «" + l.t + "»", n, l.p);
}
var h = {}, i = 0;
function j(l) {
var m = String(l == null ? "" : l);
if (Object.prototype.hasOwnProperty.call(h, m)) return h[m];
var n = e(m);
var o = {
fonte: m, variaveis: n.vars,
avaliar: function (p) {
var q = g(n.raiz, p || {}, m);
if (typeof q === "number" && !isFinite(q)) throw c("O resultado não é um número válido", m, -1);
return q;
}
};
if (i > 4000) { h = {}; i = 0; }
h[m] = o; i++;
return o;
}
var k = {
MorRegrasErro: c,
FUNCOES: Object.keys(b),
compilar: j,
avaliar: function (l, m) { return j(l).avaliar(m); },
tentar: function (l, m) {
try { return { ok: true, valor: j(l).avaliar(m), erro: "" }; }
catch (n) { return { ok: false, valor: null, erro: String((n && n.message) || n) }; }
},
validar: function (l) {
try { var m = j(l); return { ok: true, erro: "", variaveis: m.variaveis.slice() }; }
catch (n) { return { ok: false, erro: String((n && n.message) || n), variaveis: [] }; }
},
variaveis: function (l) { return j(l).variaveis.slice(); }
};
if (typeof module !== "undefined" && module.exports) module.exports = k;
a.MorRegras = k;
})(typeof window !== "undefined" ? window : globalThis);
