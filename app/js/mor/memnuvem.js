/*RA:e9c6dcb354eb725dfcae12c46965f16b:dbdb89e616b418daaf31218f668ef6c9*/
(function (a) {
"use strict";
var b = "mor_memoria";
var c = 400000;
var d = { casamento: 1, composicao: 1, frase: 1, camada: 1 };
function e(u) { return JSON.parse(JSON.stringify(u)); }
function f(u, v) { return Object.prototype.hasOwnProperty.call(u, v); }
function g(u) { return u == null ? "" : String(u); }
function h(u) {
var v = 0x811c9dc5, w = 0x01000193 ^ 0x9e3779b9, x, y;
for (x = 0; x < u.length; x++) {
y = u.charCodeAt(x);
v ^= y; v = Math.imul ? Math.imul(v, 16777619) >>> 0 : ((v * 16777619) >>> 0);
w ^= (y + x) & 0xffff; w = Math.imul ? Math.imul(w, 2246822519) >>> 0 : ((w * 2246822519) >>> 0); w ^= w >>> 13;
}
function z(A) { var B = (A >>> 0).toString(16); while (B.length < 8) B = "0" + B; return B; }
return z(v) + z(w);
}
function i(u, v) { return "mm_" + u.slice(0, 3) + "_" + h(u + "|" + v); }
function j(u, v, w, x, y) {
var z = JSON.stringify(w);
if (z.length > c) return null;
return { id: i(u, v), empresaId: g(y), tipo: u, chave: g(v), dados: z, ultima: g(x), usos: Number(w.usos) || 0 };
}
function k(u) { return g(u.chave) + "#" + g(u.comp && u.comp.codigo); }
function l(u, v) {
var w = [], x;
u = u || {};
Object.keys(u.casamentos || {}).sort().forEach(function (y) { x = j("casamento", y, u.casamentos[y], u.casamentos[y].ultima, v); if (x) w.push(x); });
(u.composicoes || []).forEach(function (y) { if (y && y.chave && y.comp) { x = j("composicao", k(y), y, y.ultima, v); if (x) w.push(x); } });
Object.keys(u.frases || {}).sort().forEach(function (y) { x = j("frase", y, u.frases[y], u.frases[y].em, v); if (x) w.push(x); });
Object.keys(u.camadas || {}).sort().forEach(function (y) { x = j("camada", y, u.camadas[y], u.camadas[y].ultima, v); if (x) w.push(x); });
return w;
}
function m(u) {
var v = { v: 1, criadoEm: "", atualizadoEm: "", casamentos: {}, composicoes: [], respostas: {}, perfis: [], frases: {}, camadas: {} };
(u || []).forEach(function (w) {
var x;
if (!w || !f(d, w.tipo) || !w.chave || typeof w.dados !== "string") return;
try { x = JSON.parse(w.dados); } catch (y) { return; }
if (!x || typeof x !== "object" || Array.isArray(x)) return;
if (w.tipo === "casamento") { if (x.codigo) v.casamentos[w.chave] = x; }
else if (w.tipo === "composicao") { if (x.chave && x.comp && x.comp.codigo) v.composicoes.push(x); }
else if (w.tipo === "camada") { if (x.classe) v.camadas[w.chave] = x; }
else if (x.frase && x.entrada) v.frases[w.chave] = x;
});
return v;
}
function n(u) { var v = e(u); delete v.usos; delete v.corrigido; return JSON.stringify(v); }
function o(u, v, w) {
var x, y = g(u[w]), z = g(v[w]);
if (!!u.corrigido !== !!v.corrigido) x = u.corrigido ? u : v;
else if (y !== z) x = y > z ? u : v;
else x = n(u) >= n(v) ? u : v;
var A = e(x);
A.usos = Math.max(Number(u.usos) || 0, Number(v.usos) || 0);
if (u.corrigido || v.corrigido) A.corrigido = true;
if (y || z) A[w] = y > z ? y : z;
return A;
}
function p(u, v) {
var w = e(u), x = v || {};
w.casamentos = w.casamentos || {}; w.composicoes = w.composicoes || []; w.frases = w.frases || {};
Object.keys(x.casamentos || {}).forEach(function (y) {
w.casamentos[y] = w.casamentos[y] ? o(w.casamentos[y], x.casamentos[y], "ultima") : e(x.casamentos[y]);
});
(x.composicoes || []).forEach(function (y) {
var z, A = k(y);
for (z = 0; z < w.composicoes.length; z++) if (k(w.composicoes[z]) === A) { w.composicoes[z] = o(w.composicoes[z], y, "ultima"); return; }
w.composicoes.push(e(y));
});
Object.keys(x.frases || {}).forEach(function (y) {
w.frases[y] = w.frases[y] ? o(w.frases[y], x.frases[y], "em") : e(x.frases[y]);
});
w.camadas = w.camadas || {};
Object.keys(x.camadas || {}).forEach(function (y) {
w.camadas[y] = w.camadas[y] ? o(w.camadas[y], x.camadas[y], "ultima") : e(x.camadas[y]);
});
if (w.composicoes.length > 200) w.composicoes = w.composicoes.slice(-200);
return w;
}
function q(u, v) {
if (!u || !v || typeof u.listar !== "function") return null;
try { var w = u.listar(v, b); return Array.isArray(w) ? w : []; } catch (x) { return null; }
}
function r(u, v, w, x) {
var y = u.carregar(v, w), z = q(x, w);
y.conhecidos = {}; y.nuvem = false;
if (z === null) return y;
try {
y.mem = p(y.mem, m(z));
z.forEach(function (A) { if (A && A.id) y.conhecidos[A.id] = 1; });
y.nuvem = true;
} catch (A) { }
return y;
}
function s(u, v, w, x, y, z) {
var A = u.salvar(v, w, x), B, C, D = [], E, F, G = {}, H = [], I = {};
A.nuvem = { gravados: 0, excluidos: 0 };
C = q(y, w);
if (C === null) return A;
try {
B = l(x, w);
C.forEach(function (J) { if (J && J.id) I[J.id] = J; });
for (E = 0; E < B.length; E++) {
G[B[E].id] = 1; F = I[B[E].id];
if (F && F.dados === B[E].dados && F.ultima === B[E].ultima && Number(F.usos) === B[E].usos && F.empresaId === B[E].empresaId) continue;
D.push(B[E]);
}
if (z) Object.keys(z).forEach(function (J) { if (!G[J]) H.push(J); });
if (D.length) A.nuvem.gravados = typeof y.salvarVarios === "function" ? y.salvarVarios(w, b, D) : D.filter(function (J) { return y.salvar(w, b, J); }).length;
if (H.length && typeof y.excluirVarios === "function") { y.excluirVarios(w, b, H); A.nuvem.excluidos = H.length; H.forEach(function (J) { delete z[J]; }); }
if (z) Object.keys(G).forEach(function (J) { z[J] = 1; });
} catch (J) { A.nuvem.erro = g(J && J.message); }
return A;
}
var t = { ENTIDADE: b, LIMITE_DADOS: c, idDe: i, paraRegistros: l, deRegistros: m, mesclar: p, carregar: r, salvar: s };
if (typeof module !== "undefined" && module.exports) module.exports = t;
a.MorMemNuvem = t;
})(typeof window !== "undefined" ? window : globalThis);
