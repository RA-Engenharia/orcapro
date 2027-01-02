/*RA:5f901d9523b617f8d959fd8400b1dd58:fdc270b9c11224756ae6bd91654f66fb*/
(function (a) {
"use strict";
var b = 1;
var c = ["props", "nav", "ferr", "revest", "custo"];
var d = ["esq", "dir", "base", "topo"];
var e = { props: "Propriedades", nav: "Navegador de projeto", ferr: "Ferramentas", revest: "Revestimentos", custo: "Orçamento em tempo real" };
var f = { props: "esq", nav: "esq", ferr: "dir", revest: "dir", custo: "dir" };
var g = { revest: "ferr", ferr: "revest" };
var h = {
esq: { min: 200, max: 700, pad: 268 }, dir: { min: 280, max: 900, pad: 320 },
base: { min: 90, max: 520, pad: 200 }, topo: { min: 90, max: 520, pad: 180 }
};
var i = { w: 360, h: 320 }, j = { w: 220, h: 120 };
var k = "orcapro:bim:layout:v1";
function l(P, Q) { if (P == null || P === "" || typeof P === "boolean") return Q; P = +P; return isFinite(P) ? P : Q; }
function m(P, Q, R) { return Math.max(Q, Math.min(R, P)); }
function n(P) { return c.indexOf(P) >= 0; }
function o(P) { return P === "esq" || P === "dir"; }
function p(P) { return JSON.parse(JSON.stringify(P)); }
function q() {
return {
v: b,
zonas: {
esq: [{ abas: ["props"], ativa: "props", tam: 62 }, { abas: ["nav"], ativa: "nav", tam: 38 }],
dir: [{ abas: ["ferr", "revest"], ativa: "ferr", tam: 50 }, { abas: ["custo"], ativa: "custo", tam: 50 }],
base: [], topo: []
},
tam: { esq: h.esq.pad, dir: h.dir.pad, base: h.base.pad, topo: h.topo.pad },
flut: {}, rec: {}, ult: {},
fita: { rec: false }
};
}
function r(P) {
if (!P.length) return;
var Q = 0, R;
for (R = 0; R < P.length; R++) { P[R].tam = Math.max(5, l(P[R].tam, 100 / P.length)); Q += P[R].tam; }
for (R = 0; R < P.length; R++) P[R].tam = Math.round(P[R].tam / Q * 1000) / 10;
}
function s(P) {
var Q = q(), R = {}, S, T, U;
if (!P || typeof P !== "object") return Q;
Q.zonas = { esq: [], dir: [], base: [], topo: [] };
var V = P.zonas && typeof P.zonas === "object" ? P.zonas : {};
for (T = 0; T < d.length; T++) {
S = d[T];
var W = Array.isArray(V[S]) ? V[S] : [];
for (U = 0; U < W.length; U++) {
var X = W[U], Y = [];
if (!X || !Array.isArray(X.abas)) continue;
X.abas.forEach(function (ba) { if (n(ba) && !R[ba]) { R[ba] = 1; Y.push(ba); } });
if (!Y.length) continue;
Q.zonas[S].push({ abas: Y, ativa: Y.indexOf(X.ativa) >= 0 ? X.ativa : Y[0], tam: l(X.tam, 0) });
}
}
Q.flut = {};
var Z = P.flut && typeof P.flut === "object" ? P.flut : {};
c.forEach(function (ba) {
var ca = Z[ba];
if (!ca || R[ba] || !n(ba)) return;
R[ba] = 1;
Q.flut[ba] = {
x: Math.round(l(ca.x, 80)), y: Math.round(l(ca.y, 80)),
w: Math.round(m(l(ca.w, i.w), j.w, 1400)), h: Math.round(m(l(ca.h, i.h), j.h, 1200))
};
});
c.forEach(function (ba) {
if (R[ba]) return;
var ca = f[ba], da = u(Q, ba);
R[ba] = 1;
if (da) { da.g.abas.push(ba); return; }
Q.zonas[ca].push({ abas: [ba], ativa: ba, tam: 0 });
});
d.forEach(function (ba) {
var ca = Q.zonas[ba];
var da = ca.filter(function (ea) { return !(ea.tam > 0); }).length;
if (da) ca.forEach(function (ea) { if (!(ea.tam > 0)) ea.tam = 100 / ca.length; });
r(ca);
});
var _ = P.tam && typeof P.tam === "object" ? P.tam : {};
d.forEach(function (ba) { Q.tam[ba] = Math.round(m(l(_[ba], h[ba].pad), h[ba].min, h[ba].max)); });
Q.rec = {}; Q.ult = {};
var $ = P.rec && typeof P.rec === "object" ? P.rec : {};
var aa = P.ult && typeof P.ult === "object" ? P.ult : {};
c.forEach(function (ba) {
if ($[ba] === true) Q.rec[ba] = true;
if (d.indexOf(aa[ba]) >= 0) Q.ult[ba] = aa[ba];
});
Q.fita = { rec: !!(P.fita && P.fita.rec === true) };
return Q;
}
function t(P, Q) {
if (P.flut && P.flut[Q]) return { flut: true };
for (var R = 0; R < d.length; R++) {
var S = P.zonas[d[R]];
for (var T = 0; T < S.length; T++) { var U = S[T].abas.indexOf(Q); if (U >= 0) return { zona: d[R], grupo: T, aba: U }; }
}
return null;
}
function u(P, Q) {
var R = g[Q], S, T, U;
if (!R) return null;
for (S = 0; S < d.length; S++) {
U = P.zonas[d[S]] || [];
for (T = 0; T < U.length; T++) if (U[T].abas.indexOf(R) >= 0) return { zona: d[S], i: T, g: U[T] };
}
return null;
}
function v(P, Q) {
var R = t(P, Q), S = { zona: null, grupo: -1, grupoSumiu: false };
if (!R) return S;
if (R.flut) { delete P.flut[Q]; return S; }
var T = P.zonas[R.zona], U = T[R.grupo];
S.zona = R.zona; S.grupo = R.grupo;
U.abas.splice(R.aba, 1);
if (!U.abas.length) { T.splice(R.grupo, 1); S.grupoSumiu = true; r(T); }
else if (U.ativa === Q) U.ativa = U.abas[Math.min(R.aba, U.abas.length - 1)];
return S;
}
function w(P, Q, R, S) {
if (!n(Q) || d.indexOf(R) < 0) return P;
S = S || {};
var T = p(P);
var U = v(T, Q);
delete T.rec[Q];
if (U.zona) T.ult[Q] = U.zona;
var V = T.zonas[R], W;
if (S.aba && typeof S.grupo === "number" && S.grupo >= 0) {
var X = S.grupo;
if (U.zona === R && U.grupoSumiu && U.grupo === X) return P;
if (U.zona === R && U.grupoSumiu && U.grupo < X) X--;
if (X >= 0 && X < V.length) {
var Y = V[X], Z = typeof S.pos === "number" ? m(S.pos, 0, Y.abas.length) : Y.abas.length;
Y.abas.splice(Z, 0, Q); Y.ativa = Q;
return s(T);
}
}
W = typeof S.indice === "number" ? S.indice : V.length;
if (U.zona === R && U.grupoSumiu && U.grupo < W) W--;
W = m(W, 0, V.length);
var _ = V.length, $ = 100 / (_ + 1);
V.forEach(function (aa) { aa.tam = aa.tam * _ / (_ + 1); });
V.splice(W, 0, { abas: [Q], ativa: Q, tam: $ });
return s(T);
}
function x(P, Q, R) {
if (!n(Q)) return P;
var S = p(P), T = v(S, Q);
delete S.rec[Q];
if (T.zona) S.ult[Q] = T.zona;
R = R || {};
S.flut[Q] = { x: l(R.x, 80), y: l(R.y, 80), w: l(R.w, i.w), h: l(R.h, i.h) };
return s(S);
}
function y(P, Q) {
var R = (P.ult && P.ult[Q]) || f[Q], S = u(P, Q);
if (S && S.zona === R) return w(P, Q, R, { aba: true, grupo: S.i });
return w(P, Q, R, {});
}
function z(P, Q, R) {
if (!n(Q)) return P;
var S = p(P);
if (R === false || (R == null && S.rec[Q])) delete S.rec[Q]; else S.rec[Q] = true;
return s(S);
}
function A(P, Q, R) {
if (!P.flut || !P.flut[Q]) return P;
var S = p(P), T = S.flut[Q];
["x", "y", "w", "h"].forEach(function (U) { if (R && R[U] != null) T[U] = l(R[U], T[U]); });
return s(S);
}
function B(P, Q, R) {
if (d.indexOf(Q) < 0) return P;
var S = p(P);
S.tam[Q] = Math.round(m(l(R, h[Q].pad), h[Q].min, h[Q].max));
return S;
}
function C(P, Q, R, S, T) {
var U = P.zonas[Q];
if (T == null) T = R + 1;
if (!U || R < 0 || T >= U.length || R >= T) return P;
var V = p(P), W = V.zonas[Q], X = W[R].tam + W[T].tam;
var Y = m(l(S, W[R].tam / X * 100), 12, 88) / 100 * X;
W[R].tam = Y; W[T].tam = X - Y;
r(W);
return V;
}
function D(P, Q) {
var R = p(P);
R.fita.rec = Q == null ? !R.fita.rec : !!Q;
return R;
}
function E(P, Q) {
var R = t(P, Q);
if (!R || R.flut) return P;
var S = p(P);
S.zonas[R.zona][R.grupo].ativa = Q;
return S;
}
var F = [
{ id: "modelar", rotulo: "Modelar", dica: "Propriedades e Navegador à esquerda, ferramentas à direita — o arranjo de sempre." },
{ id: "documentar", rotulo: "Documentar", dica: "Navegador (vistas e pranchas) grande à esquerda; Propriedades e ferramentas em abas à direita." },
{ id: "instalacoes", rotulo: "Instalações", dica: "Ferramentas (Instalações) em cima e Propriedades embaixo, na direita; Navegador recolhido na borda." },
{ id: "ampla", rotulo: "Modelagem ampla", dica: "Tudo recolhido nas bordas e a fita só com as abas: o 3D ocupa quase a tela inteira." }
];
function G(P) {
var Q = q();
if (P === "documentar") {
Q = w(Q, "props", "dir", { aba: true, grupo: 0 });
Q = E(Q, "props");
Q.tam.esq = 300;
Q.tam.dir = 380;
return s(Q);
}
if (P === "instalacoes") {
Q = w(Q, "props", "dir", { indice: 1 });
Q = C(Q, "dir", 0, 58);
Q = z(Q, "nav", true);
Q.tam.dir = 420;
return s(Q);
}
if (P === "ampla") {
Q = z(Q, "props", true); Q = z(Q, "nav", true); Q = z(Q, "ferr", true); Q = z(Q, "revest", true); Q = z(Q, "custo", true);
Q = D(Q, true);
return s(Q);
}
return q();
}
function H(P, Q, R) { return !!P && Q >= P.l && Q <= P.r && R >= P.t && R <= P.b; }
function I(P, Q) {
var R = Q.x, S = Q.y, T, U;
var V = P.grupos || [];
for (T = 0; T < V.length; T++) {
U = V[T];
if (!H(U, R, S)) continue;
if (H(U.cab, R, S)) {
var W = 0, X = U.abas || [];
for (var Y = 0; Y < X.length; Y++) { if (R > (X[Y].l + X[Y].r) / 2) W = Y + 1; }
return { tipo: "aba", zona: U.zona, grupo: U.i, pos: W, rect: { l: U.l, t: U.t, r: U.r, b: U.b } };
}
var Z = o(U.zona), _ = Z ? (S - U.t) / Math.max(1, U.b - U.t) : (R - U.l) / Math.max(1, U.r - U.l);
if (_ < 0.25) return { tipo: "grupo", zona: U.zona, indice: U.i, rect: Z ? { l: U.l, t: U.t, r: U.r, b: U.t + (U.b - U.t) / 2 } : { l: U.l, t: U.t, r: U.l + (U.r - U.l) / 2, b: U.b } };
if (_ > 0.75) return { tipo: "grupo", zona: U.zona, indice: U.i + 1, rect: Z ? { l: U.l, t: U.t + (U.b - U.t) / 2, r: U.r, b: U.b } : { l: U.l + (U.r - U.l) / 2, t: U.t, r: U.r, b: U.b } };
return { tipo: "aba", zona: U.zona, grupo: U.i, pos: (U.abas || []).length, rect: { l: U.l, t: U.t, r: U.r, b: U.b } };
}
var $ = P.corpo, aa = P.borda || 72;
if (H($, R, S)) {
var ba = { esq: R - $.l, dir: $.r - R, base: $.b - S, topo: S - $.t }, ca = null;
d.forEach(function (la) { if (ba[la] <= aa && (ca === null || ba[la] < ba[ca] || (ba[la] === ba[ca] && o(la)))) ca = la; });
if (ca) {
var da = P.zonas && P.zonas[ca], ea = (P.pad && P.pad[ca]) || h[ca].pad, fa;
if (da) fa = { l: da.l, t: da.t, r: da.r, b: da.b };
else if (ca === "esq") fa = { l: $.l, t: $.t, r: $.l + ea, b: $.b };
else if (ca === "dir") fa = { l: $.r - ea, t: $.t, r: $.r, b: $.b };
else if (ca === "base") fa = { l: $.l, t: $.b - ea, r: $.r, b: $.b };
else fa = { l: $.l, t: $.t, r: $.r, b: $.t + ea };
return { tipo: "zona", zona: ca, rect: fa };
}
}
var ga = P.centro;
if (H(ga, R, S)) {
var ha = Math.min(i.w, ga.r - ga.l), ia = Math.min(i.h, ga.b - ga.t);
var ja = m(R - 40, ga.l, ga.r - ha), ka = m(S - 12, ga.t, ga.b - ia);
return { tipo: "flut", rect: { l: ja, t: ka, r: ja + ha, b: ka + ia } };
}
return null;
}
function J(P, Q, R) {
if (!R) return P;
if (R.tipo === "aba") return w(P, Q, R.zona, { aba: true, grupo: R.grupo, pos: R.pos });
if (R.tipo === "grupo") return w(P, Q, R.zona, { indice: R.indice });
if (R.tipo === "zona") return w(P, Q, R.zona, {});
if (R.tipo === "flut") return x(P, Q, { x: R.rect.l, y: R.rect.t, w: R.rect.r - R.rect.l, h: R.rect.b - R.rect.t });
return P;
}
function K(P) { return k + (P ? ":" + String(P).replace(/[^A-Za-z0-9_.@-]/g, "_") : ""); }
function L(P, Q) {
var R = null;
try { R = P && P.getItem(K(Q)); } catch (T) { return { layout: q(), origem: "sem-armazenamento" }; }
if (R == null || R === "") return { layout: q(), origem: "padrao" };
try {
var S = JSON.parse(R);
if (!S || typeof S !== "object" || S.v !== b) return { layout: q(), origem: "versao-desconhecida" };
return { layout: s(S), origem: "salvo" };
} catch (T) { return { layout: q(), origem: "corrompido" }; }
}
function M(P, Q, R) {
try { if (P) { P.setItem(K(Q), JSON.stringify(s(R))); return true; } } catch (S) {}
return false;
}
function N(P, Q) { try { if (P) P.removeItem(K(Q)); return true; } catch (R) { return false; } }
var O = {
VERSAO: b, PAINEIS: c, ZONAS: d, ROTULO: e, CASA: f, PARCEIRO: g, LIM: h, FLUT_PAD: i, FLUT_MIN: j, PRONTOS: F, CHAVE: k,
padrao: q, validar: s, onde: t, encaixar: w, flutuar: x, voltar: y, recolher: z, posFlut: A,
tamZona: B, divisoria: C, fitaRec: D, ativar: E, pronto: G, alvo: I, soltar: J,
vertical: o, chave: K, carregar: L, salvar: M, esquecer: N
};
a.BimDoca = O;
if (typeof module !== "undefined" && module.exports) module.exports = O;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
