/*RA:7b54f61f51575bfd9f36c34a4bf9203f:433fff5b451c573bd288a2092dc12718*/
(function (a) {
"use strict";
var b = a.MadDim || (typeof require === "function" ? require("./maddim7190.js") : null);
var c = a.MadViga || (typeof require === "function" ? require("./madviga.js") : null);
var d = {};
var e = {
zonas: [["ducha", [12.18, -1.0, 17.5, 7.0]],
["quiosque", [0.17, -0.01, 12.18, 3.51]]],
zonaPadrao: "externa",
G: { quiosque: 2.00, externa: 2.21, ducha: 1.98 },
Q: { quiosque: 3.0, externa: 4.0, ducha: 4.0 },
areaExtra: { zona: "ducha", folga: 0.3 },
tijolo: { zona: "ducha", massaKg: 3.7 },
cena: { tampaTag: "05i", tampaMat: "tampa", tampaTipo: "prisma", tijoloTag: "29", tijoloNome: "ijolo" },
cypeParaMadeira: { xt0: 12.176, yt0: -0.003, tolPilarete: 0.25 },
hipoteses: ["Peso próprio", "CP", "SCpiso", "SCcob", "V1", "V2", "V3", "V4"],
topoMadeira: -0.62,
textos: {
versao: "V18 — madeira (conversa da madeira), 08/10/2026",
convencao: "kN e kN·m característicos; N > 0 compressão no pilarete; x, y = eixos da fundação (concepção); xt, yt = modelo " +
"de madeira. M no topo = 0 (madeira apoiada em sela inox sobre graute: articulação). G = piso (este cálculo, V18) " +
"+ pilar de madeira (base do pilar no CYPE R03: PP + CP). Q = piso + SCcob/SCpiso do pilar. V1..V4 = base do pilar " +
"(CYPE R03). tracao_hold_down_vento_kN = soma de T_k = T_d/1,4 dos hold-downs que descarregam no pilarete (envoltória " +
"do vento, sem sinal por caso: usar como tração adicional no pior caso de vento).",
naoInclui: "parcela da cobertura que desce pelas PAREDES (A2/A3 do prep_fund_PW) e o vento horizontal das paredes: manter o " +
"método da fundação para essas parcelas (prep_fund_PW / grelha V18). Este arquivo SUBSTITUI só a parcela " +
"'piso_pw' (Rg/Rq) e confirma a base dos pilares."
}
};
var f = {
classe: "C40-dic", perfil: "QUIO_R03_PISO",
rho: 1000.0,
g: 9.81e-3,
gRevestParede: 1.0,
juntarTol: 0.15,
passoBarrote: 0.25, minFaixas: 4,
larguraMax: 0.8, larguraSemVizinho: 0.40,
vizinhoMin: 0.02,
tolApoioViga: 0.02, tolParalelo: 0.97,
tolPonta: { pilar: 0.12, filtro: 0.3, requadro: 0.25, requadroDist: 0.04, deslocPilar: 0.03, deslocRequadro: 0.03 },
paredeDistBarrote: 0.06, paredeFatorCruzada: 0.737,
alturaBloqueioVP: 0.16, paredeFolgaVP: 0.05,
pontaVP: { nivel: 0.03, dist: 0.03, filtro: 0.25, desloc: 0.04, tolPilarete: 0.05, minInterseccao: 0.02 },
passesVP: 3,
grupos: { viga: "PISO_VIGA", barrote: "PISO_BARROTE", requadro: "PISO_REQUADRO", pilar: "PILAR_PECA",
guiaInf: "WF_GUIA_INF", prefixoWF: "WF" },
reacaoPorNo: true,
revisao: "R04",
tolCabeceiraUmApoio: 0.16,
binarioPilar: true
};
var g = typeof BigInt === "function" ? BigInt : null;
function h(T, U) {
if (!isFinite(T)) return T;
var V = T.toFixed(U), W = Math.abs(T), X = W * Math.pow(10, U);
if (Math.abs((X - Math.floor(X)) - 0.5) < 1e-6) {
var Y = W.toFixed(100), Z = Y.indexOf(".");
var _ = Y.slice(Z + 1 + U);
if (/^50*$/.test(_)) {
var $ = Y.slice(0, Z + 1 + U);
if (U === 0) $ = Y.slice(0, Z);
var aa = $.replace(".", "").slice(-1);
V = (parseInt(aa, 10) % 2 === 0 ? $ : W.toFixed(U));
if (T < 0) V = "-" + V;
}
}
return Number(V);
}
function i(T) { return Math.round(T * 1e6) / 1e6; }
function j(T) { return Math.round(T * 1e4) / 1e4; }
function k(T, U, V) { return Math.min(Math.max(T, U), V); }
function l(T, U) { return U > T ? U : T; }
function m(T, U) { return T[0] * U[0] + T[1] * U[1]; }
function n(T, U) { return [T[0] - U[0], T[1] - U[1]]; }
function o(T, U) { return [T[0] + U[0], T[1] + U[1]]; }
function p(T) { return Math.sqrt(T[0] * T[0] + T[1] * T[1]); }
function q(T) { var U = 0; for (var V = 0; V < T.length; V++) U += T[V]; return U; }
function r(T) { return JSON.parse(JSON.stringify(T)); }
function s(T) { return !T || (typeof T === "object" && Object.keys(T).length === 0); }
function t(T) {
if (T === 0) return g(0);
var U = new DataView(new ArrayBuffer(8)); U.setFloat64(0, T);
var V = U.getUint32(0), W = U.getUint32(4);
var X = (V >>> 20) & 0x7ff;
var Y = (g(V & 0xfffff) << g(32)) | g(W);
var Z = X === 0 ? Y : ((Y | (g(1) << g(52))) << g(X - 1));
return (V >>> 31) ? -Z : Z;
}
function u(T, U, V, W, X, Y) {
var Z = (V - T) * (Y - U) - (W - U) * (X - T);
var _ = 1e-12 * (Math.abs((V - T) * (Y - U)) + Math.abs((W - U) * (X - T)));
if (Math.abs(Z) > _ || !g) return Z > 0 ? 1 : (Z < 0 ? -1 : 0);
var $ = [t(T), t(U)], aa = [t(V), t(W)], ba = [t(X), t(Y)];
var ca = (aa[0] - $[0]) * (ba[1] - $[1]) - (aa[1] - $[1]) * (ba[0] - $[0]);
return ca > g(0) ? 1 : (ca < g(0) ? -1 : 0);
}
function v(T, U, V) {
return Math.min(T[0], U[0]) <= V[0] && V[0] <= Math.max(T[0], U[0]) && Math.min(T[1], U[1]) <= V[1] && V[1] <= Math.max(T[1], U[1]);
}
function w(T, U, V, W) {
var X = u(T[0], T[1], U[0], U[1], V[0], V[1]), Y = u(T[0], T[1], U[0], U[1], W[0], W[1]);
var Z = u(V[0], V[1], W[0], W[1], T[0], T[1]), _ = u(V[0], V[1], W[0], W[1], U[0], U[1]);
if (X !== Y && Z !== _) return true;
if (X === 0 && v(T, U, V)) return true;
if (Y === 0 && v(T, U, W)) return true;
if (Z === 0 && v(V, W, T)) return true;
if (_ === 0 && v(V, W, U)) return true;
return false;
}
function x(T, U, V) {
var W = V[0] - U[0], X = V[1] - U[1], Y = W * W + X * X;
if (Y === 0) return p(n(T, U));
var Z = ((T[0] - U[0]) * W + (T[1] - U[1]) * X) / Y;
if (Z <= 0) return p(n(T, U));
if (Z >= 1) return p(n(T, V));
var _ = ((U[1] - T[1]) * W - (U[0] - T[0]) * X) / Y;
return Math.abs(_) * Math.sqrt(Y);
}
function y(T, U, V, W) {
if (w(T, U, V, W)) return 0;
return Math.min(x(T, V, W), x(U, V, W), x(V, T, U), x(W, T, U));
}
function z(T, U, V, W) {
var X = n(U, T), Y = n(W, V), Z = X[0] * Y[1] - X[1] * Y[0];
if (Z === 0) return null;
var _ = ((V[0] - T[0]) * Y[1] - (V[1] - T[1]) * Y[0]) / Z;
return [T[0] + _ * X[0], T[1] + _ * X[1]];
}
function A(T, U, V, W, X) {
var Y = U - T;
if (Y === 0) return T >= V && T <= W;
var Z = (V - T) / Y, _ = (W - T) / Y, $;
if (Z > _) { $ = Z; Z = _; _ = $; }
if (Z > X[0]) X[0] = Z;
if (_ < X[1]) X[1] = _;
return X[0] <= X[1];
}
function B(T, U, V, W, X) {
var Y = n(W, V), Z = p(Y);
if (Z === 0) return null;
var _ = [Y[0] / Z, Y[1] / Z], $ = [-_[1], _[0]];
var aa = [0, 1];
var ba = m(n(T, V), _), ca = m(n(U, V), _), da = m(n(T, V), $), ea = m(n(U, V), $);
if (!A(ba, ca, 0, Z, aa)) return null;
if (!A(da, ea, -X / 2.0, X / 2.0, aa)) return null;
return aa;
}
function C(T, U, V) {
var W = [0, 1];
if (!A(T[0], U[0], V[0], V[2], W)) return null;
if (!A(T[1], U[1], V[1], V[3], W)) return null;
return W;
}
function D(T, U, V) {
var W = false, X = V.length;
for (var Y = 0, Z = X - 1; Y < X; Z = Y++) {
var _ = V[Y][0], $ = V[Y][1], aa = V[Z][0], ba = V[Z][1];
if ((($ > U) !== (ba > U)) && (T < (aa - _) * (U - $) / (ba - $) + _)) W = !W;
}
return W;
}
function E(T, U, V) {
var W = [0, 1], X = V.length, Y;
var Z = n(U, T);
for (Y = 0; Y < X; Y++) {
var _ = V[Y], $ = V[(Y + 1) % X], aa = n($, _), ba = Z[0] * aa[1] - Z[1] * aa[0];
if (ba === 0) continue;
var ca = ((_[0] - T[0]) * aa[1] - (_[1] - T[1]) * aa[0]) / ba, da = ((_[0] - T[0]) * Z[1] - (_[1] - T[1]) * Z[0]) / ba;
if (da >= 0 && da <= 1 && ca > 0 && ca < 1) W.push(ca);
}
W.sort(function (ga, ha) { return ga - ha; });
var ea = [];
for (Y = 0; Y + 1 < W.length; Y++) {
if (W[Y + 1] - W[Y] <= 1e-13) continue;
var fa = (W[Y] + W[Y + 1]) / 2;
if (D(T[0] + fa * Z[0], T[1] + fa * Z[1], V)) {
if (ea.length && ea[ea.length - 1][1] === W[Y]) ea[ea.length - 1][1] = W[Y + 1];
else ea.push([W[Y], W[Y + 1]]);
}
}
return ea;
}
function F(T) {
T = T.slice().sort(function (V, W) { return V[0] - W[0]; });
var U = [];
T.forEach(function (V) {
var W = U[U.length - 1];
if (W && V[0] <= W[1]) { if (V[1] > W[1]) W[1] = V[1]; } else U.push([V[0], V[1]]);
});
return U;
}
function G(T, U) {
var V = [];
T.forEach(function (W) {
var X = W[0];
U.forEach(function (Y) {
if (Y[1] <= X || Y[0] >= W[1]) return;
if (Y[0] > X) V.push([X, Y[0]]);
X = Math.max(X, Y[1]);
});
if (X < W[1]) V.push([X, W[1]]);
});
return V;
}
function H(T) {
var U = T.slice().sort(function (Z, _) { return Z[0] - _[0] || Z[1] - _[1]; });
function V(Z, _, $) { return u(Z[0], Z[1], _[0], _[1], $[0], $[1]); }
var W = [], X = [], Y;
for (Y = 0; Y < U.length; Y++) { while (W.length >= 2 && V(W[W.length - 2], W[W.length - 1], U[Y]) <= 0) W.pop(); W.push(U[Y]); }
for (Y = U.length - 1; Y >= 0; Y--) { while (X.length >= 2 && V(X[X.length - 2], X[X.length - 1], U[Y]) <= 0) X.pop(); X.push(U[Y]); }
W.pop(); X.pop();
return W.concat(X);
}
function I(T, U, V) {
V = V || 16;
var W = Math.PI / 2 / V, X = T.length, Y = [];
var Z = K(T) < 0, _ = Z ? 1 : -1;
function $(pa, qa) {
var ra = qa[0] - pa[0], sa = qa[1] - pa[1], ta = Math.sqrt(ra * ra + sa * sa);
var ua = _ * U * ra / ta, va = _ * U * sa / ta;
return [[pa[0] - va, pa[1] + ua], [qa[0] - va, qa[1] + ua]];
}
for (var aa = 0; aa < X; aa++) {
var ba = T[(aa + X - 1) % X], ca = T[aa], da = T[(aa + 1) % X];
var ea = $(ba, ca), fa = $(ca, da);
var ga = ea[1], ha = fa[0];
if (Math.sqrt(Math.pow(ga[0] - ha[0], 2) + Math.pow(ga[1] - ha[1], 2)) < U * 1e-3) { Y.push(ga); continue; }
Y.push(ga);
var ia = Math.atan2(ga[1] - ca[1], ga[0] - ca[0]), ja = Math.atan2(ha[1] - ca[1], ha[0] - ca[0]);
if (Z) { if (ia <= ja) ia += 2 * Math.PI; } else if (ia >= ja) ia -= 2 * Math.PI;
var ka = Math.abs(ia - ja), la = Math.floor(ka / W + 0.5);
if (la >= 1) {
var ma = ka / la;
for (var na = 1; na < la; na++) {
var oa = ia + (Z ? -1 : 1) * na * ma;
Y.push([ca[0] + U * Math.cos(oa), ca[1] + U * Math.sin(oa)]);
}
}
Y.push(ha);
}
return Y;
}
function J(T) { return [[T[2], T[1]], [T[2], T[3]], [T[0], T[3]], [T[0], T[1]]]; }
function K(T) { var U = 0; for (var V = 0; V < T.length; V++) { var W = (V + 1) % T.length; U += T[V][0] * T[W][1] - T[W][0] * T[V][1]; } return U / 2; }
function L(T, U) {
var V = T.slice();
for (var W = 0; W < U.length && V.length; W++) {
var X = U[W], Y = U[(W + 1) % U.length], Z = V; V = [];
var _ = function (ea) { return (Y[0] - X[0]) * (ea[1] - X[1]) - (Y[1] - X[1]) * (ea[0] - X[0]) >= 0; };
for (var $ = 0; $ < Z.length; $++) {
var aa = Z[$], ba = Z[($ + 1) % Z.length], ca = _(aa), da = _(ba);
if (ca) V.push(aa);
if (ca !== da) V.push(z(X, Y, aa, ba) || z(aa, ba, X, Y));
}
}
return V;
}
function M(T, U, V) { return T[0] < U && U < T[2] && T[1] < V && V < T[3]; }
function N(T, U, V, W) {
var X = T.map(function (aa) { return aa.map(function (ba) { return [ba[0], ba[1]]; }); });
var Y = []; X.forEach(function (aa) { aa.forEach(function (ba) { Y.push(ba); }); });
var Z = null, _ = null;
if (U && Y.length) {
Z = I(H(Y).reverse(), V, 16);
_ = L(Z, J(U));
}
var $ = (W || []).map(function (aa) { return aa.map(function (ba) { return [ba[0], ba[1]]; }); });
return {
caixaExtra: U, buffer: Z, extraRing: _,
comprimento: function (aa, ba) {
var ca = [], da;
for (da = 0; da < X.length; da++) ca = ca.concat(E(aa, ba, X[da]));
if (Z) {
var ea = C(aa, ba, U);
if (ea) ca = ca.concat(E(aa, ba, Z).map(function (ia) { return [Math.max(ia[0], ea[0]), Math.min(ia[1], ea[1])]; }).filter(function (ia) { return ia[1] > ia[0]; }));
}
ca = F(ca);
var fa = [];
for (da = 0; da < $.length; da++) fa = fa.concat(E(aa, ba, $[da]));
ca = G(ca, F(fa));
var ga = p(n(ba, aa)), ha = 0;
ca.forEach(function (ia) { ha += (ia[1] - ia[0]); });
return ha * ga;
},
areaCaixa: function () {
if (!_) return 0;
var aa = Math.abs(K(_)), ba = _.slice();
if (K(ba) < 0) ba.reverse();
$.forEach(function (ca) { var da = L(ca, ba); if (da.length > 2) aa -= Math.abs(K(da)); });
return aa;
}
};
}
function O(T) {
var U = [Number(T.p0[0]), Number(T.p0[1]), Number(T.p0[2])], V = [Number(T.p1[0]), Number(T.p1[1]), Number(T.p1[2])];
var W = V[0] - U[0], X = V[1] - U[1], Y = Math.sqrt(W * W + X * X) || 1e-9;
var Z = T.secao_cm[0] / 100.0, _ = T.secao_cm[1] / 100.0, $ = (U[2] + V[2]) / 2.0;
return { p: T, a: U, b: V, a2: [U[0], U[1]], b2: [V[0], V[1]], u: [W / Y, X / Y], L: Y, bw: Z, hh: _, zb: $ - _ / 2.0, zt: $ + _ / 2.0 };
}
function P(T, U) { return [T.a2[0] + T.u[0] * U, T.a2[1] + T.u[1] * U]; }
function Q(T, U, V, W, X, Y, Z, _, $) {
var aa = { L: U, ap: V.slice(), gd: W.map(function (ga) { return ga.slice(); }), gp: X.map(function (ga) { return ga.slice(); }),
qd: Y.map(function (ga) { return ga.slice(); }), qp: Z.map(function (ga) { return ga.slice(); }), b: _, h: $ };
if (T.rastro) T.rastro.push(r(aa));
var ba = b.vigaFletida({ L: U, apoios: V, G: { d: W, p: X }, Q: { d: Y, p: Z }, b: _, h: $, classe: T.classe, perfil: T.perfil });
var ca = { Md_kNm: h(ba.Md, 2), Vd_kN: h(ba.Vd, 2), eta_flexao: h(ba.eta_flexao, 3),
eta_cisalh: h(ba.eta_cisalh, 3), eta_flecha: h(ba.eta_flecha, 3) };
var da = V.map(function (ga) { return i(k(ga, 0, U)); }).sort(function (ga, ha) { return ga - ha; });
var ea = {}, fa = {};
da.forEach(function (ga) {
if (fa[ga]) return; fa[ga] = true;
var ha = ba.reacoes[String(j(ga))];
if (ha) ea[String(h(ga, 4))] = ha;
});
return { v: ca, R: ea, caso: aa };
}
function R(T, U, V, W, X) {
var Y = Object.keys(T);
if (!Y.length) return [0.0, 0.0];
var Z = k(U, 0.0, V), _ = null, $ = Infinity;
Y.map(function (ba) { return [ba, parseFloat(ba)]; }).sort(function (ba, ca) { return ba[1] - ca[1]; }).forEach(function (ba) {
var ca = Math.abs(ba[1] - Z);
if (ca < $) { $ = ca; _ = ba; }
});
if (X && !(String(h(Z, 4)) in T)) {
var aa = T[_[0]];
W.apoios += 1; W.G_kN += aa[0]; W.Q_kN += aa[1];
W.casos.push(X + " x=" + Z.toFixed(4) + " nó=" + _[1].toFixed(4) + " G=" + aa[0].toFixed(2) + " Q=" + aa[1].toFixed(2));
}
return T[_[0]];
}
function S(T, U, V, W) {
var X = String(h(k(V, 0.0, W), 4));
if (U[X]) return U[X];
if (T.reacaoPorNo) {
var Y = null, Z = Infinity;
Object.keys(U).forEach(function (_) { var $ = Math.abs(parseFloat(_) - V); if ($ < Z) { Z = $; Y = _; } });
if (Y !== null && Z < 5e-4) return U[Y];
}
return [0.0, 0.0];
}
d.calcular = function (T, U) {
var V = {}, W;
for (W in f) V[W] = f[W];
for (W in e) V[W] = e[W];
U = U || {};
for (W in U) V[W] = U[W];
var X = V.grupos, Y = V.rho, Z = V.g;
var _ = V.revisao !== "R03";
var $ = { apoios: 0, G_kN: 0.0, Q_kN: 0.0, casos: [] };
function aa(Qa, Ra, Sa, Ta) { return _ ? R(Qa, Ra, Sa, $, Ta) : S(V, Qa, Ra, Sa); }
var ba = T.pecas;
var ca = [], da = [];
var ea = {}, fa = {};
for (W in V.G) ea[W] = V.G[W];
for (W in V.Q) fa[W] = V.Q[W];
var ga = null;
V.zonas.forEach(function (Qa) { if (V.areaExtra && Qa[0] === V.areaExtra.zona) ga = Qa[1]; });
var ha = N(T.paineis, ga, V.areaExtra ? V.areaExtra.folga : 0, T.tampas);
function ia(Qa, Ra) {
for (var Sa = 0; Sa < V.zonas.length; Sa++) if (M(V.zonas[Sa][1], Qa, Ra)) return V.zonas[Sa][0];
return V.zonaPadrao;
}
var ja = T.nTijolos || 0;
var ka = ja * V.tijolo.massaKg * Z / l(ha.areaCaixa(), 1.0);
ea[V.tijolo.zona] = ea[V.tijolo.zona] + ka;
var la = [], ma = [], na = [], oa = [];
ba.forEach(function (Qa) {
if (Qa.grupo === X.viga) la.push(O(Qa));
else if (Qa.grupo === X.barrote) ma.push(O(Qa));
else if (Qa.grupo === X.requadro) na.push(O(Qa));
else if (Qa.grupo === X.pilar) oa.push(O(Qa));
});
var pa = T.pilaretes;
var qa = {}, ra = [];
pa.forEach(function (Qa) {
ra.push(Qa.id);
qa[Qa.id] = [Qa.xt - Qa.dx_t / 2, Qa.yt - Qa.dy_t / 2, Qa.xt + Qa.dx_t / 2, Qa.yt + Qa.dy_t / 2];
});
var sa = {};
function ta(Qa, Ra) {
var Sa = Qa + "|" + Ra;
if (!sa[Sa]) sa[Sa] = I(J(qa[Qa]), Ra, 16);
return sa[Sa];
}
function ua(Qa, Ra, Sa) {
var Ta = Math.max(Qa[0] - Ra, 0, Ra - Qa[2]), Ua = Math.max(Qa[1] - Sa, 0, Sa - Qa[3]);
return Math.sqrt(Ta * Ta + Ua * Ua);
}
var va = {}, wa = {}, xa = [];
ba.forEach(function (Qa) {
if (Qa.painel && Qa.grupo.indexOf(X.prefixoWF) === 0) va[Qa.painel] = (va[Qa.painel] || 0.0) + (Qa.massa_kg || 0.0);
});
ba.forEach(function (Qa) {
if (Qa.grupo === X.guiaInf) {
var Ra = [Qa.p0[0], Qa.p0[1]], Sa = [Qa.p1[0], Qa.p1[1]];
wa[Qa.painel] = (wa[Qa.painel] || 0.0) + p(n(Sa, Ra));
xa.push({ painel: Qa.painel, a: Ra, b: Sa });
}
});
xa.forEach(function (Qa) {
Qa.g = (va[Qa.painel] || 0.0) * Z / l(wa[Qa.painel] || 0.0, 0.1) + V.gRevestParede;
var Ra = n(Qa.b, Qa.a), Sa = p(Ra) || 1;
Qa.wu = [Ra[0] / Sa, Ra[1] / Sa];
});
var ya = {};
var za = {};
function Aa(Qa) { return za[Qa] || (za[Qa] = []); }
var Ba = [];
ma.forEach(function (Qa) {
var Ra = Qa.p, Sa = Qa.a, Ta = Qa.u, Ua = Qa.L, Va = Qa.bw, Wa = Qa.hh, Xa = Qa.a2;
var Ya = [], Za = [], _a;
la.forEach(function (Ab) {
if (Math.abs(Ab.zt - Qa.zb) > V.tolApoioViga + (Ra.rebaixo_apoio_cm || 0.0) / 100.0 || Math.abs(m(Ab.u, Ta)) > V.tolParalelo) return;
var Bb = B(Qa.a2, Qa.b2, Ab.a2, Ab.b2, Ab.bw);
if (!Bb) return;
var Cb = p(n(Qa.b2, Qa.a2));
if ((Bb[1] - Bb[0]) * Cb < 0.01) return;
var Db = (Bb[0] + Bb[1]) / 2, Eb = [Qa.a2[0] + Db * (Qa.b2[0] - Qa.a2[0]), Qa.a2[1] + Db * (Qa.b2[1] - Qa.a2[1])];
Ya.push(m(n(Eb, Xa), Ta));
Za.push(Ab.p.id);
});
var $a = null;
[[0.0, 0], [Ua, 1]].forEach(function (Ab) {
var Bb = Ab[0], Cb = Ab[1], Db = [Xa[0] + Ta[0] * Bb, Xa[1] + Ta[1] * Bb];
var Eb = V.binarioPilar && _ && Ya.length === 1 && Math.abs(Bb - Ya[0]) < V.tolPonta.filtro;
if (!Eb && Ya.some(function (Hb) { return Math.abs(Bb - Hb) < V.tolPonta.filtro; })) return;
for (var Fb = 0; Fb < oa.length; Fb++) {
if (p(n(oa[Fb].a2, Db)) < V.tolPonta.pilar) {
var Gb = k(Bb + (Cb === 0 ? V.tolPonta.deslocPilar : -V.tolPonta.deslocPilar), 0.0, Ua);
if (Eb) { if (Math.abs(Gb - Ya[0]) < 0.02) break; $a = { s_pilar: Gb, s_vp: Ya[0], pilar: oa[Fb].p ? oa[Fb].p.marca || oa[Fb].p.id : null }; }
Ya.push(Gb);
Za.push("pilar");
break;
}
}
});
[0.0, Ua].forEach(function (Ab) {
var Bb = (_ && Ya.length < 2) ? V.tolCabeceiraUmApoio : V.tolPonta.requadro;
if (Ya.some(function (Fb) { return Math.abs(Ab - Fb) < Bb; })) return;
var Cb = [Xa[0] + Ta[0] * Ab, Xa[1] + Ta[1] * Ab];
for (var Db = 0; Db < na.length; Db++) {
var Eb = na[Db];
if (Math.abs(m(Eb.u, Ta)) < 0.3 && x(Cb, Eb.a2, Eb.b2) < Eb.bw / 2.0 + V.tolPonta.requadroDist) {
Ya.push(Math.min(Math.max(Ab, 0.03), Ua - 0.03));
Za.push("pilar");
break;
}
}
});
var ab = c.juntarApoios(Ya, Za, $a ? 0.01 : V.juntarTol);
Ya = ab.apoios; Za = ab.quem;
var bb = Ya.length < 2;
var cb = [[0.0, Ua, Y * Z * Va * Wa]], db = [], eb = [];
var fb = [];
var gb = Math.max(V.minFaixas, Math.floor(Ua / V.passoBarrote));
var hb = ma.concat(na);
var ib = [-Ta[1], Ta[0]];
for (var jb = 0; jb < gb; jb++) {
var kb = Ua * jb / gb, lb = Ua * (jb + 1) / gb;
var mb = (kb + lb);
var nb = [Xa[0] + (Ta[0] * mb) / 2.0, Xa[1] + (Ta[1] * mb) / 2.0];
var ob = [];
[1, -1].forEach(function (Ab) {
var Bb = V.larguraMax;
for (var Cb = 0; Cb < hb.length; Cb++) {
var Db = hb[Cb];
if (Db === Qa) continue;
if (Math.abs(Math.abs(m(Db.u, Ta)) - 1) > 0.02) continue;
var Eb = m(n(Db.a2, nb), ib) * Ab;
var Fb = m(n(nb, Db.a2), Db.u);
if (V.vizinhoMin < Eb && Eb < Bb && -0.05 <= Fb && Fb <= Db.L + 0.05) Bb = Eb;
}
ob.push(Bb < V.larguraMax ? Bb / 2.0 : V.larguraSemVizinho);
});
var pb = [nb[0] - ib[0] * ob[1], nb[1] - ib[1] * ob[1]], qb = [nb[0] + ib[0] * ob[0], nb[1] + ib[1] * ob[0]];
var rb = ha.comprimento(pb, qb);
var sb = ia(nb[0], nb[1]);
cb.push([kb, lb, ea[sb] * rb]);
db.push([kb, lb, fa[sb] * rb]);
fb.push([kb, lb, ob[0] + ob[1]]);
}
var tb = { G: cb.slice(1).map(function (Ab) { return [h(Ab[0], 4), h(Ab[1], 4), h(Ab[2], 4)]; }),
Q: db.map(function (Ab) { return [h(Ab[0], 4), h(Ab[1], 4), h(Ab[2], 4)]; }) };
ya[Ra.id] = tb;
if (bb) {
ca.push("barrote " + Ra.marca + " (" + Ra.id.slice(0, 8) + ") com " + Ya.length + " apoio(s)");
if (_ && Ya.length === 1) {
var ub = 0.0, vb = 0.0;
cb.forEach(function (Ab) { ub += Ab[2] * (Ab[1] - Ab[0]); });
db.forEach(function (Ab) { vb += Ab[2] * (Ab[1] - Ab[0]); });
var wb = Za[0].filter(function (Ab) { return Ab !== "pilar"; });
wb.forEach(function (Ab) { Aa(Ab).push([P(Qa, Ya[0]), ub / wb.length, vb / wb.length]); });
if (!wb.length) ca.push("   (carga de " + ub.toFixed(2) + " kN G / " + vb.toFixed(2) + " kN Q vai ao pilar composto ou à cabeceira — fora deste cálculo)");
}
return;
}
xa.forEach(function (Ab) {
var Bb = Math.abs(Math.abs(m(Ab.wu, Ta)) - 1) < 0.02;
if (Bb && y(Qa.a2, Qa.b2, Ab.a, Ab.b) < V.paredeDistBarrote) {
var Cb = [m(n(Ab.a, Xa), Ta), m(n(Ab.b, Xa), Ta)].sort(function (Hb, Ib) { return Hb - Ib; });
if (Cb[1] > 0 && Cb[0] < Ua) cb.push([l(Cb[0], 0), Math.min(Cb[1], Ua), Ab.g]);
} else if (Math.abs(m(Ab.wu, Ta)) < 0.1 && w(Qa.a2, Qa.b2, Ab.a, Ab.b)) {
var Db = z(Qa.a2, Qa.b2, Ab.a, Ab.b);
if (Db) {
var Eb = m(n(Db, Xa), Ta), Fb = V.paredeFatorCruzada;
if (_) {
for (var Gb = 0; Gb < fb.length; Gb++) if (fb[Gb][0] - 1e-6 <= Eb && Eb <= fb[Gb][1] + 1e-6) { Fb = fb[Gb][2]; break; }
}
eb.push([Eb, Ab.g * Fb]);
}
}
});
var xb = Q(V, Ua, Ya, cb, eb, db, [], Va, Wa);
var yb = null;
if ($a) {
var zb = aa(xb.R, $a.s_pilar, Ua, "barrote " + Ra.marca);
yb = { s_pilar_m: h($a.s_pilar, 3), s_vp_m: h($a.s_vp, 3), balanco_m: h(Ua - Math.max($a.s_pilar, $a.s_vp), 3), pilar: $a.pilar,
R_G_kN: h(zb[0], 3), R_Q_kN: h(zb[1], 3) };
da.push("barrote " + Ra.marca + " (" + Ra.id.slice(0, 8) + "): binário pilar composto + VP (balanço " + yb.balanco_m.toFixed(2) + " m), reação no pilar G " + yb.R_G_kN.toFixed(2) + " / Q " + yb.R_Q_kN.toFixed(2) + " kN (negativa = arrancamento) — verificado");
}
Ba.push({ id: Ra.id, marca: Ra.marca, grupo: Ra.grupo, nome: Ra.nome, secao_cm: Ra.secao_cm,
L: h(Ua, 3), zona: ia((Xa[0] + Qa.b2[0]) / 2, (Xa[1] + Qa.b2[1]) / 2), verif: xb.v, cargas_area: tb, casoViga: xb.caso, binarioPilar: yb });
Ya.forEach(function (Ab, Bb) {
var Cb = aa(xb.R, Ab, Ua, "barrote " + Ra.marca), Db = Za[Bb].filter(function (Eb) { return Eb !== "pilar"; });
Db.forEach(function (Eb) { Aa(Eb).push([P(Qa, Ab), Cb[0] / Db.length, Cb[1] / Db.length]); });
});
});
function Ca(Qa) {
return [Qa.a2, Qa.b2].some(function (Ra) {
return !ra.some(function (Sa) { return D(Ra[0], Ra[1], ta(Sa, V.pontaVP.tolPilarete)); });
});
}
var Da = la.map(function (Qa, Ra) { return { q: Qa, i: Ra, k: Ca(Qa) ? 0 : 1 }; })
.sort(function (Qa, Ra) { return Qa.k - Ra.k || Qa.i - Ra.i; }).map(function (Qa) { return Qa.q; });
var Ea = {}, Fa = {}, Ga = [];
for (var Ha = 0; Ha < V.passesVP; Ha++) {
Fa = {};
var Ia = {};
Ga = [];
Da.forEach(function (Qa) {
var Ra = Qa.p, Sa = Qa.u, Ta = Qa.L, Ua = Qa.bw, Va = Qa.hh, Wa = Qa.a2;
var Xa = [], Ya = [];
ra.forEach(function (gb) {
var hb = C(Qa.a2, Qa.b2, qa[gb]);
if (!hb) return;
var ib = p(n(Qa.b2, Qa.a2));
if ((hb[1] - hb[0]) * ib > V.pontaVP.minInterseccao) {
var jb = (hb[0] + hb[1]) / 2, kb = [Qa.a2[0] + jb * (Qa.b2[0] - Qa.a2[0]), Qa.a2[1] + jb * (Qa.b2[1] - Qa.a2[1])];
Xa.push(m(n(kb, Wa), Sa));
Ya.push(["pil", gb]);
}
});
[0.0, Ta].forEach(function (gb) {
if (Xa.some(function (kb) { return Math.abs(gb - kb) < V.pontaVP.filtro; })) return;
var hb = [Wa[0] + Sa[0] * gb, Wa[1] + Sa[1] * gb];
for (var ib = 0; ib < la.length; ib++) {
var jb = la[ib];
if (jb === Qa) continue;
if (Math.abs(jb.zt - Qa.zt) < V.pontaVP.nivel && x(hb, jb.a2, jb.b2) < jb.bw / 2.0 + V.pontaVP.dist) {
Xa.push(Math.min(Math.max(gb, V.pontaVP.desloc), Ta - V.pontaVP.desloc));
Ya.push(["vp", jb.p.id]);
break;
}
}
});
var Za = c.juntarApoios(Xa, Ya, V.juntarTol);
Xa = Za.apoios;
Ya = Za.quem.map(function (gb) { return gb[0]; });
if (Xa.length < 2) {
if (Ha === V.passesVP - 1) ca.push("VP " + Ra.marca + " (" + Ra.nome.slice(0, 30) + ") com " + Xa.length + " apoio(s)");
if (!Xa.length) return;
}
var _a = [[0.0, Ta, Y * Z * Ua * Va]];
var $a = (za[Ra.id] || []).concat(Ea[Ra.id] || []);
var ab = $a.map(function (gb) { return [m(n(gb[0], Wa), Sa), gb[1]]; });
var bb = $a.map(function (gb) { return [m(n(gb[0], Wa), Sa), gb[2]]; });
xa.forEach(function (gb) {
if (Math.abs(Math.abs(m(gb.wu, Sa)) - 1) < 0.02 && y(Qa.a2, Qa.b2, gb.a, gb.b) < Ua / 2.0 + V.paredeFolgaVP) {
var hb = [m(n(gb.a, Wa), Sa), m(n(gb.b, Wa), Sa)].sort(function (ib, jb) { return ib - jb; });
if (hb[1] > 0 && hb[0] < Ta) _a.push([l(hb[0], 0), Math.min(hb[1], Ta), gb.g + Y * Z * Ua * V.alturaBloqueioVP]);
}
});
if (Xa.length === 1) {
var cb = q(_a.map(function (gb) { return gb[2] * (gb[1] - gb[0]); })) + q(ab.map(function (gb) { return gb[1]; }));
var db = q(bb.map(function (gb) { return gb[1]; }));
var eb = Fa[Ya[0][1]] || (Fa[Ya[0][1]] = [0.0, 0.0]);
eb[0] += cb; eb[1] += db;
return;
}
var fb = Q(V, Ta, Xa, _a, ab, [], bb, Ua, Va);
Ga.push({ id: Ra.id, marca: Ra.marca, grupo: Ra.grupo, nome: Ra.nome, secao_cm: Ra.secao_cm, L: h(Ta, 3),
zona: ia((Wa[0] + Qa.b2[0]) / 2, (Wa[1] + Qa.b2[1]) / 2), verif: fb.v, casoViga: fb.caso });
Xa.forEach(function (gb, hb) {
var ib = Ya[hb][0], jb = Ya[hb][1], kb = aa(fb.R, gb, Ta, Ha === 2 ? "VP " + Ra.marca + " (passada " + (Ha + 1) + ")" : "");
if (ib === "pil") {
var lb = Fa[jb] || (Fa[jb] = [0.0, 0.0]);
lb[0] += kb[0]; lb[1] += kb[1];
} else {
(Ia[jb] || (Ia[jb] = [])).push([P(Qa, gb), kb[0], kb[1]]);
}
});
});
Ea = Ia;
}
Ba = Ba.concat(Ga);
var Ja = {};
var Ka = V.cypeParaMadeira;
if (T.cype && T.cype.esforcos) {
Object.keys(T.cype.esforcos).forEach(function (Qa) {
var Ra = T.cype.esforcos[Qa];
if (Ra.grupo !== "PILAR") return;
var Sa = /x ([\d.]+) y ([\d.]+)/.exec(Ra.desc);
if (!Sa) return;
var Ta = parseFloat(Sa[1]), Ua = parseFloat(Sa[2]);
var Va = Ka.xt0 - Ua, Wa = Ta + Ka.yt0;
var Xa = null, Ya = Infinity;
ra.forEach(function (_a) { var $a = ua(qa[_a], Va, Wa); if ($a < Ya) { Ya = $a; Xa = _a; } });
if (Ya > Ka.tolPilarete) return;
var Za = {};
V.hipoteses.forEach(function (_a) {
var $a = Ra.hip[_a];
if (!s($a)) Za[_a] = { N: -$a.N[0], Vy: $a.Vy[0], Vz: $a.Vz[0], My: $a.My[0], Mz: $a.Mz[0] };
});
Ja[Xa] = Za;
});
}
var La = {};
try {
if (!T.holdDowns) throw new Error("calc_piso.json ausente");
T.holdDowns.forEach(function (Qa) {
var Ra = (T.ferragens || []).filter(function (Wa) { return Wa.ligacao === Qa.ligacao && Wa.tipo === "M16 HD"; });
if (Ra.length) {
var Sa = Ra[0].ini[0], Ta = Ra[0].ini[1], Ua = null, Va = Infinity;
ra.forEach(function (Wa) { var Xa = ua(qa[Wa], Sa, Ta); if (Xa < Va) { Va = Xa; Ua = Wa; } });
La[Ua] = (La[Ua] || 0.0) + Qa.Td_kN / 1.4;
}
});
} catch (Qa) { ca.push("hold-downs: " + Qa.message); }
var Ma = V.topoMadeira;
if (_) Ma = typeof T.topoMadeira === "number" ? T.topoMadeira : (typeof U.topoMadeira === "number" ? U.topoMadeira : -0.58);
var Na = [];
pa.forEach(function (Qa) {
var Ra = Fa[Qa.id] || [0.0, 0.0], Sa = Ra[0], Ta = Ra[1];
var Ua = Ja[Qa.id] || {};
function Va($a) { return Ua[$a] ? Ua[$a].N : 0.0; }
var Wa = Va("Peso próprio") + Va("CP"), Xa = Va("SCpiso") + Va("SCcob");
var Ya = {
G: { N: h(Sa + Wa, 2), Vx: 0.0, Vy: 0.0, M: 0.0, piso: h(Sa, 2), pilar: h(Wa, 2) },
Q: { N: h(Ta + Xa, 2), Vx: 0.0, Vy: 0.0, M: 0.0, piso: h(Ta, 2), pilar: h(Xa, 2) }
};
["V1", "V2", "V3", "V4"].forEach(function ($a) {
var ab = Ua[$a] || {};
Ya[$a] = { N: h(ab.N || 0.0, 2), Vx: h(ab.Vz || 0.0, 2), Vy: h(ab.Vy || 0.0, 2), M: 0.0 };
});
var Za = h(La[Qa.id] || 0.0, 2);
var _a = Math.min.apply(null, ["V1", "V2", "V3", "V4"].map(function ($a) { return Ya.G.N + Ya[$a].N; }));
Na.push({ id: Qa.id, x: Qa.x, y: Qa.y, xt: Qa.xt, yt: Qa.yt, topo_concreto: Qa.topo, topo_madeira: Ma,
dim_topo_m: [Qa.dx_t, Qa.dy_t], casos_kN: Ya, tracao_hold_down_vento_kN: Za,
N_min_G_mais_V_kN: h(_a - Za, 2) });
});
var Oa = {}, Pa = [];
Ba.forEach(function (Qa) {
["eta_flexao", "eta_cisalh", "eta_flecha"].forEach(function (Ra) {
var Sa = Qa.grupo + "|" + Ra;
if (!(Sa in Oa)) { Oa[Sa] = 0.0; Pa.push(Sa); }
Oa[Sa] = Math.max(Oa[Sa], Qa.verif[Ra]);
});
});
return {
cargasZona: { G_Z_kN_m2: ea, Q_Z_kN_m2: fa, G_revest_parede_kN_m: V.gRevestParede },
paredes: xa.map(function (Qa) {
return { painel: Qa.painel, a: [h(Qa.a[0], 4), h(Qa.a[1], 4)], b: [h(Qa.b[0], 4), h(Qa.b[1], 4)], g_kN_m: h(Qa.g, 4) };
}),
cargasAreaBarrotes: ya,
pecas: Ba,
reacoesPilaretes: { versao: V.textos.versao, convencao: V.textos.convencao, nao_inclui: V.textos.naoInclui, pilaretes: Na, sem_apoio: ca },
etaMax: Oa,
avisos: ca, informacoes: da,
gTijolo: h(ka, 3), zonaTijolo: V.tijolo ? V.tijolo.zona : null,
perdaRound: $,
reacaoSomaPiso: [q(Object.keys(Fa).map(function (Qa) { return Fa[Qa][0]; })), q(Object.keys(Fa).map(function (Qa) { return Fa[Qa][1]; }))]
};
};
d.entradasQuiosque = function (T) {
var U = (T.cena && T.cena.objetos) || [], V = e.cena;
var W = (T.madeira && T.madeira.piso_pw) || {};
return {
pecas: T.madeira.pecas,
pilaretes: (W.pilaretes && W.pilaretes.length ? W.pilaretes : T.sobreposicao.pilaretes_v18),
paineis: T.sobreposicao.paineis_v18.map(function (X) { return X.contorno_t; }),
tampas: U.filter(function (X) { return X.tag.indexOf(V.tampaTag) === 0 && X.tipo === V.tampaTipo && X.mat === V.tampaMat; })
.map(function (X) { return X.ext; }),
nTijolos: U.filter(function (X) { return X.tag.indexOf(V.tijoloTag) === 0 && X.nome.indexOf(V.tijoloNome) >= 0; }).length,
topoMadeira: W.niveis && typeof W.niveis.topo_pilarete === "number" ? W.niveis.topo_pilarete : undefined,
cype: T.cype,
holdDowns: T.calcPiso && T.calcPiso.hold_downs,
ferragens: T.ligacoes && T.ligacoes.ferragens
};
};
d.QUIOSQUE = e;
d.PADRAO = f;
d._geo = { pyRound: h, bufferConvexo: I, envoltoria: H, criarArea: N, seCruzam: w,
distSegSeg: y, orient: u };
if (typeof module !== "undefined" && module.exports) module.exports = d;
else a.MadPiso = d;
})(typeof window !== "undefined" ? window : this);
