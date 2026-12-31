/*RA:098edb842d13cf3255c8022024961eba:ac97271c0438b08a8d7815d8f50a678e*/
(function (a) {
"use strict";
var b = "::";
var c = "ORC";
function d(p) { return String(p == null ? "" : p).trim(); }
function e(p, q) {
var r = (typeof q === "number" && q >= 0)
? q
: (p && (p.length || p.byteLength)) || 0;
var s = 0x811c9dc5;
var t = 0x01000193;
function u(F) {
var G = F & 0xff;
s ^= G;
s = (s + ((s << 1) + (s << 4) + (s << 7) + (s << 8) + (s << 24))) >>> 0;
t = (t ^ (G + 0x9e3779b9 + ((t << 6) >>> 0) + (t >>> 2))) >>> 0;
t = (t + ((t << 1) + (t << 4) + (t << 7) + (t << 8) + (t << 24))) >>> 0;
}
var v = r;
for (var w = 0; w < 8; w++) { u(v & 0xff); v = Math.floor(v / 256); }
if (p && r > 0) {
var x = 4096;
var y = Math.floor(r / 262144);
if (y < 64) y = 64;
if (y > 1024) y = 1024;
var z = 0;
for (var A = 0; A < y; A++) {
var B = Math.floor((r - x) * (A / (y - 1 || 1)));
if (B < 0) B = 0;
var C = Math.min(B + x, r);
for (var D = B; D < C; D++) { u(p[D]); z++; }
if (C >= r && B === 0) break;
}
if (z === 0) for (var E = 0; E < r; E++) u(p[E]);
}
return f(s) + f(t) + "-" + r.toString(36);
}
function f(p) {
var q = (p >>> 0).toString(16);
while (q.length < 8) q = "0" + q;
return q;
}
function g(p) {
var q = d(p);
var r = Math.max(q.lastIndexOf("/"), q.lastIndexOf("\\"));
if (r >= 0) q = q.slice(r + 1);
q = q.replace(/\.ifc$/i, "");
if (q.normalize) q = q.normalize("NFD").replace(/[̀-ͯ]/g, "");
q = q.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
return q;
}
function h(p, q) {
var r = d(p), s = g(q);
if (!s) return "";
return (r ? r : "sem_obra") + "/" + s;
}
function i(p, q) {
var r = d(p), s = d(q);
if (!r || !s) return "";
return r + b + s;
}
function j(p) {
var q = d(p);
var r = q.indexOf(b);
if (r < 0) return null;
var s = q.slice(0, r), t = q.slice(r + b.length);
if (!s || !t) return null;
return { modeloId: s, globalId: t };
}
function k(p) {
var q = d(p);
return q ? (c + "_" + q) : "";
}
function l(p) {
return d(p).indexOf(c + "_") === 0;
}
function m(p, q) {
var r = d(p);
var s = d(q && q.globalId);
if (r && s) return { chave: i(r, s), globalId: s, instavel: false };
var t = (q && (q.id != null)) ? String(q.id) : "";
if (!r || !t) return { chave: "", globalId: "", instavel: true };
return { chave: r + b + "eid:" + t, globalId: "", instavel: true };
}
function n(p, q) {
var r = d(p);
var s = r.indexOf(":");
if (s < 0) return { ok: false, motivo: "uid sem separador" };
var t = r.slice(s + 1);
if (!q || !d(q.modeloId)) return { ok: false, motivo: "sem modelo de destino" };
if (d(q.versaoIdSalva) && d(q.versaoIdAtual) && d(q.versaoIdSalva) !== d(q.versaoIdAtual)) {
return { ok: false, motivo: "o arquivo mudou desde que o vínculo foi salvo — o expressID já aponta para outra peça" };
}
var u = q.gidPorExpressId && q.gidPorExpressId[t];
if (!d(u)) return { ok: false, motivo: "expressID não existe mais neste modelo" };
return { ok: true, chave: i(q.modeloId, u), globalId: d(u) };
}
var o = {
SEP: b,
modeloId: h,
normalizarNome: g,
PREFIXO_SINTETICO: c,
versaoId: e,
chave: i,
parse: j,
sintetico: k,
ehSintetico: l,
doElemento: m,
migrarUid: n
};
a.BimId = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
