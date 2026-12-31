/*RA:4fa4684cc40c6db11e692970fd8f17ac:bc4a4f852ef0e03b5e545479d9a7852a*/
(function (a) {
"use strict";
var b = [
{ id: "geral", nome: "Explodida geral" },
{ id: "paineis", nome: "Painéis" },
{ id: "niveis", nome: "Níveis" },
{ id: "coberturas", nome: "Coberturas" }
];
var c = 1800;
var d = 0.25;
var e = 3;
var f = 0.8;
var g = 2.8;
var h = 0.6;
var i = 1e-9;
function j(T) { return typeof T === "number" && isFinite(T); }
function k(T) { return Object.prototype.toString.call(T) === "[object Array]" ? T : []; }
function l(T) { return T == null ? "" : String(T); }
function m(T) { var U = parseFloat(l(T).replace(",", ".")); return isFinite(U) ? U : null; }
function n(T) {
var U = {};
var V = l(T).split(";");
for (var W = 0; W < V.length; W++) {
var X = V[W], Y = X.indexOf("=");
if (Y < 0) continue;
var Z = X.slice(0, Y).replace(/^\s+|\s+$/g, "").toLowerCase();
var _ = false;
for (var $ = 0; $ < b.length; $++) if (b[$].id === Z) _ = true;
if (!_) continue;
var aa = X.slice(Y + 1).split(",");
if (aa.length !== 3) continue;
var ba = [m(aa[0]), m(aa[1]), m(aa[2])];
if (ba[0] == null || ba[1] == null || ba[2] == null) continue;
U[Z] = ba;
}
return U;
}
function o(T, U) {
var V = +T[0], W = +T[1], X = +T[2];
if (k(U).length === 16) {
var Y = true; for (var Z = 0; Z < 16; Z++) if (!j(+U[Z])) Y = false;
if (Y) return [U[0] * V + U[4] * W + U[8] * X, U[1] * V + U[5] * W + U[9] * X, U[2] * V + U[6] * W + U[10] * X];
}
return [V, X, -W];
}
function p(T) {
if (k(T).length !== 16) return false;
for (var U = 0; U < 16; U++) { var V = (U % 5 === 0) ? 1 : 0; if (Math.abs(+T[U] - V) > 1e-9) return false; }
return true;
}
function q(T) { return Math.abs(T[0]) < i && Math.abs(T[1]) < i && Math.abs(T[2]) < i; }
function r(T, U) {
U = U || {};
var V = U.matriz || null, W = k(T);
var X = {}, Y = {}, Z, _, $ = false, aa = false;
for (Z = 0; Z < b.length; Z++) { X[b[Z].id] = {}; Y[b[Z].id] = 0; }
for (_ = 0; _ < W.length; _++) {
var ba = W[_]; if (!ba || ba.uid == null || !ba.carimbo) continue;
var ca = n(ba.carimbo);
for (Z = 0; Z < b.length; Z++) if (ca[b[Z].id]) aa = true;
for (Z = 0; Z < b.length; Z++) {
var da = b[Z].id; if (!ca[da]) continue;
var ea = o(ca[da], V);
if (q(ea)) continue;
X[da][ba.uid] = ea; Y[da]++; $ = true;
}
}
var fa = [];
if ($) {
for (Z = 0; Z < b.length; Z++) if (Y[b[Z].id] > 0) fa.push({ id: b[Z].id, nome: b[Z].nome, n: Y[b[Z].id] });
return { modos: fa, desl: X, auto: false };
}
if (aa) return { modos: [], desl: X, auto: false };
return u(W, U.folga);
}
function s(T) {
var U = k(T).filter(function (X) { return X && j(X.y); }).slice().sort(function (X, Y) { return X.y - Y.y; }), V = [];
U.forEach(function (X, Y) { V.push({ nome: l(X.nome) || "Nível " + (Y + 1), y0: X.y, y1: Y + 1 < U.length ? U[Y + 1].y : X.y + (j(X.pe) && X.pe > 1 ? X.pe : g) }); });
if (V.length) { var W = V[V.length - 1]; V.push({ nome: "Cobertura", y0: W.y1, y1: W.y1 + 1 }); }
return V;
}
function t(T, U) {
var V = k(U), W = V[0] || null;
if (!j(T)) return W;
for (var X = 1; X < V.length; X++) if (T >= V[X].y0 - h) W = V[X];
return W;
}
function u(T, U) {
var V = [], W = {}, X;
for (X = 0; X < T.length; X++) {
var Y = T[X]; if (!Y || Y.uid == null || Y.pav == null || l(Y.pav) === "") continue;
var Z = l(Y.pav), _ = W[Z];
if (_ == null) { _ = V.length; W[Z] = _; V.push({ nome: Z, ordem: _, y0: Infinity, y1: -Infinity, uids: [] }); }
V[_].uids.push(Y.uid);
if (j(Y.y0) && Y.y0 < V[_].y0) V[_].y0 = Y.y0;
if (j(Y.y1) && Y.y1 > V[_].y1) V[_].y1 = Y.y1;
}
var $ = { modos: [], desl: { geral: {}, paineis: {}, niveis: {}, coberturas: {} }, auto: true };
if (V.length < 2) return $;
var aa = V.every(function (ha) { return isFinite(ha.y0); });
V.sort(function (ha, ia) { return aa ? (ha.y0 - ia.y0) || (ha.ordem - ia.ordem) : (ha.ordem - ia.ordem); });
var ba = 0, ca = 0;
V.forEach(function (ha) { if (isFinite(ha.y0) && isFinite(ha.y1) && ha.y1 > ha.y0) { ba += ha.y1 - ha.y0; ca++; } });
var da = ca ? ba / ca : e, ea = (j(U) && U > 0 ? U : d) * da;
var fa = {}, ga = 0;
V.forEach(function (ha, ia) {
var ja = ia * ea; if (ja <= i) return;
ha.uids.forEach(function (ka) { fa[ka] = [0, ja, 0]; ga++; });
});
if (!ga) return $;
return { modos: [{ id: "niveis", nome: "Níveis", n: ga }], desl: { geral: {}, paineis: {}, niveis: fa, coberturas: {} }, auto: true,
folga: ea, altura: da };
}
function v(T) { T = +T; if (!(T > 0)) return 0; if (T >= 1) return 1; return T * T * (3 - 2 * T); }
function w(T) { return { t: 0, alvo: 0, k: 0, dur: j(T) && T > 0 ? T : c, movendo: false }; }
function x(T, U) { var V = U ? 1 : 0; if (T.alvo !== V) { T.alvo = V; T.movendo = true; } else if (T.t !== V) T.movendo = true; return T; }
function y(T, U) {
var V = T.k;
if (T.movendo) {
var W = (+U > 0 ? +U : 0) / T.dur;
if (T.alvo === 1) T.t = Math.min(1, T.t + W); else T.t = Math.max(0, T.t - W);
if (T.t === T.alvo) T.movendo = false;
}
T.k = T.t === 0 ? 0 : (T.t === 1 ? 1 : v(T.t));
T.mudou = T.k !== V;
return T;
}
function z(T, U) { return [T[0] - U[0], T[1] - U[1], T[2] - U[2]]; }
function A(T, U) { return [T[1] * U[2] - T[2] * U[1], T[2] * U[0] - T[0] * U[2], T[0] * U[1] - T[1] * U[0]]; }
function B(T) { var U = Math.sqrt(T[0] * T[0] + T[1] * T[1] + T[2] * T[2]); return U > i ? [T[0] / U, T[1] / U, T[2] / U] : null; }
function C(T, U, V) {
var W = l(T).replace(/^\s+|\s+$/g, "");
if (!W) return null;
var X = W.split(/[\s;]+/); if (X.length !== 12) return null;
var Y = []; for (var Z = 0; Z < 12; Z++) { var _ = m(X[Z]); if (_ == null) return null; Y.push(_); }
var $ = B([Y[3], Y[4], Y[5]]), aa = B([Y[6], Y[7], Y[8]]);
if (!$ || !aa || Y[9] < 0 || Y[10] < 0 || Y[11] < 0) return null;
var ba = [Y[0], Y[1], Y[2]];
if (U || V) {
var ca = k(U).length === 16;
var da = ca ? [U[0] * ba[0] + U[4] * ba[1] + U[8] * ba[2] + U[12], U[1] * ba[0] + U[5] * ba[1] + U[9] * ba[2] + U[13], U[2] * ba[0] + U[6] * ba[1] + U[10] * ba[2] + U[14]] : [ba[0], ba[2], -ba[1]];
ba = da; $ = o($, ca ? U : null); aa = o(aa, ca ? U : null);
}
return { c: ba, u: $, v: aa, w: A($, aa), meia: [Y[9] / 2, Y[10] / 2, Y[11] / 2] };
}
function D(T, U) {
var V = [(T[0] + U[0]) / 2, (T[1] + U[1]) / 2, (T[2] + U[2]) / 2];
return { c: V, u: [1, 0, 0], v: [0, 1, 0], w: [0, 0, 1], meia: [Math.abs(U[0] - T[0]) / 2, Math.abs(U[1] - T[1]) / 2, Math.abs(U[2] - T[2]) / 2] };
}
function E(T) {
var U = [];
for (var V = -1; V <= 1; V += 2) for (var W = -1; W <= 1; W += 2) for (var X = -1; X <= 1; X += 2) {
var Y = V * T.meia[0], Z = W * T.meia[1], _ = X * T.meia[2];
U.push([T.c[0] + T.u[0] * Y + T.v[0] * Z + T.w[0] * _, T.c[1] + T.u[1] * Y + T.v[1] * Z + T.w[1] * _, T.c[2] + T.u[2] * Y + T.v[2] * Z + T.w[2] * _]);
}
return U;
}
function F(T, U) {
var V = [Infinity, Infinity, Infinity], W = [-Infinity, -Infinity, -Infinity], X = false;
k(T).forEach(function (Y, Z) {
if (!Y) return; var _ = U && U[Z] ? U[Z] : [0, 0, 0];
E(Y).forEach(function ($) { X = true; for (var aa = 0; aa < 3; aa++) { var ba = $[aa] + _[aa]; if (ba < V[aa]) V[aa] = ba; if (ba > W[aa]) W[aa] = ba; } });
});
return X ? D(V, W) : null;
}
function G(T, U) {
var V = {}, W = [], X = j(+U) ? +U : 1;
k(T).forEach(function (Z) {
if (!Z || !Z.caixa || Z.modulo == null) return;
var _ = k(Z.d).length === 3 ? Z.d : [0, 0, 0], $ = _.map(function (ca) { return (Math.round(+ca * 1000) / 1000).toFixed(3); }).join(",");
var aa = V[Z.modulo]; if (!aa) { aa = V[Z.modulo] = { grupos: {}, chaves: [] }; W.push(Z.modulo); }
var ba = aa.grupos[$]; if (!ba) { ba = aa.grupos[$] = { d: [+_[0], +_[1], +_[2]], obbs: [] }; aa.chaves.push($); }
ba.obbs.push(Z.caixa);
});
var Y = [];
W.forEach(function (Z) {
var _ = V[Z], $ = _.chaves.slice().sort();
$.forEach(function (aa, ba) {
var ca = _.grupos[aa], da = F(ca.obbs, null); if (!da) return;
Y.push({ id: $.length > 1 ? Z + "#" + (ba + 1) : Z, caixa: da, desl: [ca.d[0] * X, ca.d[1] * X, ca.d[2] * X], prioridade: ca.obbs.length, modulo: Z });
});
});
return Y;
}
function H(T, U) { return { c: [T.c[0] + U[0], T.c[1] + U[1], T.c[2] + U[2]], u: T.u, v: T.v, w: T.w, meia: T.meia }; }
function I(T, U) {
U = U || {};
var V = j(U.tolCamada) ? U.tolCamada : 0.02, W = j(U.passoMin) ? U.passoMin : 0.35;
var X = j(U.fatorPasso) ? U.fatorPasso : 1.2, Y = j(U.fatorPlano) ? U.fatorPlano : 0.22;
var Z = [];
k(T).forEach(function (ia) {
if (!ia || ia.uid == null || !ia.caixa || k(ia.caixa.c).length !== 3 || k(ia.caixa.meia).length !== 3) return;
for (var ja = 0; ja < 3; ja++) if (!j(+ia.caixa.c[ja]) || !j(+ia.caixa.meia[ja])) return;
Z.push(ia);
});
if (Z.length < 2) return {};
var _ = F(Z.map(function (ia) { return ia.caixa; }), null);
if (!_) return {};
var $ = _.c, aa = [_.meia[0] * 2, _.meia[1] * 2, _.meia[2] * 2], ba = 0;
for (var ca = 1; ca < 3; ca++) if (aa[ca] < aa[ba] - i) ba = ca;
var da = Math.max(W, X * aa[ba]);
var ea = Z.map(function (ia, ja) { return { p: ia, v: ia.caixa.c[ba], i: ja }; });
ea.sort(function (ia, ja) { return (ia.v - ja.v) || (ia.i - ja.i); });
var fa = [];
ea.forEach(function (ia) {
var ja = fa[fa.length - 1];
if (ja && ia.v - ja.v0 <= V + i) ja.itens.push(ia); else fa.push({ v0: ia.v, itens: [ia] });
});
var ga = {}, ha = fa.length;
fa.forEach(function (ia, ja) {
var ka = (ja - (ha - 1) / 2) * da;
ia.itens.forEach(function (la) {
var ma = [0, 0, 0];
for (var na = 0; na < 3; na++) ma[na] = na === ba ? ka : (la.p.caixa.c[na] - $[na]) * Y;
ga[la.p.uid] = ma;
});
});
return ga;
}
function J(T) {
var U = l(T).replace(/^\s+|\s+$/g, ""), V = U.toUpperCase();
if (!U) return "";
if (/^PN-\d+$/.test(V)) return "Painel " + V;
if (/^(CI|CS|FC)-\d+$/.test(V)) return "Módulo " + V;
if (/^V\d+$/.test(V)) return "Parede " + V;
if (/^P\d+$/.test(V)) return "Pilar " + V;
return U;
}
function K(T, U) { return T[0] * U[0] + T[1] * U[1] + T[2] * U[2]; }
function L(T, U, V, W, X, Y, Z, _) {
var $ = Math.tan(Y * Math.PI / 360), aa = $ * Z, ba = _ || 1.08, ca = 0.1;
for (var da = 0; da < T.length; da++) {
var ea = [T[da][0] - U[0], T[da][1] - U[1], T[da][2] - U[2]];
var fa = Math.abs(K(ea, W)) * ba, ga = Math.abs(K(ea, X)) * ba, ha = K(ea, V);
ca = Math.max(ca, fa / aa + ha, ga / $ + ha);
}
return ca;
}
function M(T, U) {
var V = U.s / 1000 - T.meia[0], W = U.z / 1000 - T.meia[1], X = U.y / 1000 - T.meia[2], Y = [];
for (var Z = 0; Z < 3; Z++) Y.push(T.c[Z] + T.u[Z] * V + T.v[Z] * W + T.w[Z] * X);
return Y;
}
function N(T) {
var U; try { U = JSON.parse(l(T)); } catch (V) { return []; }
return k(U).filter(function (V) { return k(V).length >= 5; }).map(function (V) {
return { s: +V[0], y: +V[1], z: +V[2], d: +V[3], face: l(V[4]), passante: !!+V[5], prof: j(+V[6]) ? +V[6] : null, ligacao: l(V[7]), ferragem: l(V[8]) };
});
}
function O(T) {
var U; try { U = JSON.parse(l(T)); } catch (V) { return []; }
return k(U).filter(function (V) { return k(V).length >= 2; }).map(function (V) { return { codigo: l(V[0]), tipo: l(V[1]) }; });
}
function P(T, U) {
var V = l(T).replace(/^\s+|\s+$/g, "");
if (!V || /[\u0000-\u001f\u007f\s\\]/.test(V)) return false;
if (/^https:\/\/[^\/?#]+/i.test(V)) return true;
var W = l(U).replace(/\/+$/, "");
if (W && (V === W || V.indexOf(W + "/") === 0)) return true;
if (/^[a-z][a-z0-9+.\-]*:/i.test(V)) return false;
if (V.indexOf("//") === 0) return false;
return true;
}
function Q(T, U) {
var V = l(T).split("|"); if (V.length < 2 || !V[1]) return null;
if (!P(V[1], U)) return null;
return { titulo: V[0], url: V[1].replace(/^\s+|\s+$/g, ""), pagina: V[2] != null ? V[2] : "" };
}
function R(T) {
var U = (+T).toFixed(2), V = U.charAt(0) === "-"; if (V) U = U.slice(1);
if (U.slice(0, 2) === "0.") U = U.slice(1);
return (V ? "-" : "") + U;
}
var S = {
ORDEM: b, DURACAO: c, FOLGA_AUTO: d, FOLGA_EDITOR: f, faixasDosNiveis: s, pavimentoDaCota: t,
lerCarimbo: n, paraCena: o, ehIdentidade: p, plano: r,
suave: v, novoEstado: w, ir: x, passo: y,
caixaDoCarimbo: C, caixaDosPontos: D, cantos: E, uniao: F, desloca: H, pontoDoFuro: M, distanciaParaCaber: L,
lerFuros: N, lerLigacoes: O, lerFicha: Q, urlFichaOk: P, alvosPorModuloEVetor: G, fmtM: R, planoDoGrupo: I, tituloDoGrupo: J
};
a.BimExplodir = S;
if (typeof module !== "undefined" && module.exports) module.exports = S;
})(typeof window !== "undefined" ? window : this);
