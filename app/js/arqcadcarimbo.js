/*RA:34d12ce95ddc1a0c97021f745c103f66:4d9fbbec8c83cdc19a3897861a307a47*/
(function (a) {
"use strict";
function b(v, w) {
if (a[v]) return a[v];
if (typeof require === "function") { try { return require(w); } catch (x) { } }
return null;
}
function c() { return b("ArqEstilo", "./arqestilo.js"); }
function d(v) { return v == null ? "" : String(v); }
function e(v) { return d(v).replace(/^\s+|\s+$/g, ""); }
function f(v) { return (typeof v === "number" && isFinite(v)) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
function g(v) { return d(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function h(v) { var w = String(v); return w.length < 2 ? "0" + w : w; }
function i() { var v = new Date(); return h(v.getDate()) + "/" + h(v.getMonth() + 1) + "/" + v.getFullYear(); }
var j = "#c00000", k = "#404040";
var l = { margem: 10, altura: 12, hRot: 1.6, hVal: 2.2, hMin: 1.5, margemEnc: 6, tracoMm: 0.13 };
var m = [
{ id: "projeto", rot: "NOME DO PROJETO", w: 50 }, { id: "cliente", rot: "CLIENTE", w: 40 }, { id: "autor", rot: "AUTOR DO PROJETO", w: 44 },
{ id: "endereco", rot: "ENDEREÇO DO PROJETO", w: 62 }, { id: "prancha", rot: "PRANCHA", w: 18 }, { id: "titulo", rot: "TÍTULO", w: 70 },
{ id: "etapa", rot: "ÁREA_ETAPA", w: 22 }, { id: "data", rot: "DATA DE EMISSÃO", w: 26 }
];
var n = 20, o = 48;
function p(v, w) { var x = c(); return x && x.largTexto ? x.largTexto(v, w) : d(v).length * w * 0.6; }
function q(v, w, x) {
var y = d(v), z = w;
while (z > l.hMin + 1e-9 && p(y, z) > x) z = Math.round((z - 0.1) * 100) / 100;
if (p(y, z) <= x) return { t: y, h: z };
while (y.length > 1 && p(y + "…", z) > x) y = y.slice(0, -1);
return { t: y + "…", h: z };
}
function r(v) {
var w = v.op || {}, x = w.empresa && typeof w.empresa === "object" ? w.empresa : {};
var y = e(w.responsavel); if (y && e(w.registro)) y += " - " + e(w.registro);
var z = {
projeto: e(w.obra), cliente: e(w.proprietario || w.contratante), autor: y, endereco: e(w.local),
prancha: e(v.prancha) || (h(v.pagina) + "/" + h(v.total)), titulo: e(v.titulo), etapa: e(w.areaEtapa) || "ARQ_PE", data: e(w.data) || i()
};
return m.map(function (A) { var B = z[A.id]; return { id: A.id, rot: A.rot, w: A.w, val: B, vazio: !B }; });
}
function s(v) {
var w = v && v.empresa && typeof v.empresa === "object" ? v.empresa : {}, x = [];
if (e(w.site)) x.push(e(w.site));
if (e(w.email)) x.push(e(w.email));
var y = e(w.telefone) || e(w.whatsapp); if (y) x.push(y);
return x;
}
function t(v, w, x, y) {
var z = x - l.altura, A = l.margem, B = r(y), C = y.op || {}, D = e(C.logo), E = s(C);
function F(I, J, K, L, M, N) { v.add('<line x1="' + f(I) + '" y1="' + f(J) + '" x2="' + f(K) + '" y2="' + f(L) + '" stroke="' + N + '" stroke-width="' + f(M) + '" data-carimbo="1"/>'); }
F(l.margem, z, w - l.margem, z, l.tracoMm * 2, "#000");
F(l.margemEnc, 8, l.margemEnc, x, l.tracoMm, "#000");
B.forEach(function (I) {
var J = I.w - 3, K = q(I.rot, l.hRot, J), L = I.vazio ? "informe" : I.val, M = q(L, l.hVal, J);
v.texto(A, z + 3.9, K.t, K.h, { cor: k });
v.texto(A, z + 8.6, M.t, M.h, { cor: I.vazio ? j : "#000", negrito: true });
A += I.w;
});
var G = w - l.margem - n - o;
if (D) v.add('<image data-carimbo="logo" href="' + g(D) + '" x="' + f(G) + '" y="' + f(z + 1.5) + '" width="' + f(n - 3) + '" height="' + f(l.altura - 3) + '" preserveAspectRatio="xMidYMid meet"/>');
else { v.texto(G, z + 3.9, "LOGO", l.hRot, { cor: k }); v.texto(G, z + 8.6, "informe", l.hVal, { cor: j, negrito: true }); }
var H = G + n;
if (E.length) E.slice(0, 3).forEach(function (I, J) { var K = q(I, 1.7, o - 2); v.texto(H, z + 3.6 + J * 3.2, K.t, K.h, { cor: k }); });
else { v.texto(H, z + 3.9, "CONTATOS", l.hRot, { cor: k }); v.texto(H, z + 8.6, "informe", l.hVal, { cor: j, negrito: true }); }
return { y0: z, campos: B, contatos: E, logo: !!D, xFim: H + o };
}
var u = { K: l, CAMPOS: m, campos: r, contatos: s, desenhar: t, ajustar: q, larguraUtil: m.reduce(function (v, w) { return v + w.w; }, 0) + n + o };
a.ArqCadCarimbo = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
