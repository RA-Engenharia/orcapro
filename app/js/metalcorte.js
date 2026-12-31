/*RA:0065f027c5f6851e98fe92a22e9d82cc:daf6586f1fdb0a8f40728b5793e2917f*/
(function (a) {
"use strict";
function b(Q, R) { if (Q == null || Q === "") return R; var S = Number(String(Q).replace(",", ".")); return isFinite(S) ? S : R; }
function c(Q) { return Array.isArray(Q) ? Q : []; }
function d(Q) { return Q == null ? "" : String(Q); }
function e(Q) { return Math.round(Q * 10) / 10; }
function f(Q) { return Math.round(Q * 100) / 100; }
function g(Q, R) { R = R == null ? 2 : R; var S = (Math.round(b(Q, 0) * Math.pow(10, R)) / Math.pow(10, R)).toFixed(R), T = S.charAt(0) === "-"; if (T) S = S.slice(1); var U = S.split("."); return (T ? "-" : "") + U[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (U[1] ? "," + U[1] : ""); }
var h = 1e-6;
var i = 7850;
var j = { barras: [6000, 12000], serra: 3, sobraMin: 1000, refilo: 0, limiteNos: 40000 };
var k = { chapas: [[1200, 3000], [1500, 3000], [1500, 6000]], folga: 10, borda: 10, girar: true };
function l(Q) {
Q = Q || {};
var R = c(Q.barras).map(function (S) { return Math.round(b(S, 0)); }).filter(function (S) { return S > 0; });
if (!R.length) R = j.barras.slice();
R = R.filter(function (S, T, U) { return U.indexOf(S) === T; }).sort(function (S, T) { return S - T; });
return { barras: R, serra: Math.max(0, b(Q.serra, j.serra)), sobraMin: Math.max(0, b(Q.sobraMin, j.sobraMin)),
refilo: Math.max(0, b(Q.refilo, j.refilo)), limiteNos: Math.max(1000, b(Q.limiteNos, j.limiteNos)),
barrasPorPerfil: Q.barrasPorPerfil || null };
}
function m(Q) {
return d(Q).split(/[;\s/]+|,(?=\s)/).map(function (R) { var S = b(R.replace(/[^\d.,]/g, "").replace(",", "."), NaN); return isFinite(S) ? (S < 100 ? S * 1000 : S) : NaN; })
.filter(function (R) { return R > 0; }).map(function (R) { return Math.round(R); });
}
function n(Q) {
var R = [];
d(Q).split(/[;\n]+/).forEach(function (S) {
var T = /(\d+(?:[.,]\d+)?)\s*[x×X*]\s*(\d+(?:[.,]\d+)?)/.exec(S);
if (T) { var U = b(T[1], 0), V = b(T[2], 0); if (U > 0 && V > 0) R.push([Math.min(U, V), Math.max(U, V)]); }
});
return R;
}
function o(Q) {
var R = [], S = 0;
c(Q).forEach(function (T) { var U = Math.max(0, Math.round(b(T.qtd, 1))); for (var V = 0; V < U; V++) R.push({ marca: d(T.marca), L: b(T.L, 0), k: S++ }); });
R.sort(function (T, U) { return (U.L - T.L) || (T.marca < U.marca ? -1 : T.marca > U.marca ? 1 : 0) || (T.k - U.k); });
return R;
}
function p(Q, R) { var S = 0; Q.forEach(function (T) { S += T.L + R; }); return S; }
function q(Q, R, S) {
var T = [], U = [];
Q.forEach(function (V) {
var W = V.L + S, X;
for (X = 0; X < T.length; X++) if (U[X] + W <= R + h) { T[X].push(V); U[X] += W; return; }
T.push([V]); U.push(W);
});
return T;
}
function r(Q, R, S, T, U) {
var V = Q.map(function (ea) { return ea.L + T; }), W = 0; V.forEach(function (ea) { W += ea; });
if (W > R * S + h) return null;
var X = Q.map(function (ea, fa) { return fa; }).sort(function (ea, fa) { return (V[fa] - V[ea]) || (Q[ea].marca < Q[fa].marca ? -1 : 1) || (ea - fa); });
var Y = []; for (var Z = 0; Z < R; Z++) Y.push(0);
var _ = new Array(Q.length), $ = 0, aa = false;
function ba(ea) {
if (ea === X.length) return true;
if (++$ > U) { aa = true; return false; }
var fa = X[ea], ga = {};
for (var ha = 0; ha < R; ha++) {
var ia = Y[ha], ja = Math.round(ia * 1000);
if (ga[ja] || ia + V[fa] > S + h) continue;
ga[ja] = 1;
Y[ha] += V[fa]; _[fa] = ha;
if (ba(ea + 1)) return true;
Y[ha] -= V[fa];
if (aa) return false;
}
return false;
}
if (!ba(0)) return null;
var ca = []; for (var da = 0; da < R; da++) ca.push([]);
X.forEach(function (ea) { ca[_[ea]].push(Q[ea]); });
ca.forEach(function (ea) { ea.sort(function (fa, ga) { return (ga.L - fa.L) || (fa.marca < ga.marca ? -1 : 1) || (fa.k - ga.k); }); });
return ca;
}
function s(Q, R, S) {
var T = []; for (var U = 0; U < R; U++) T.push(U);
while (true) {
if (S(T.slice())) return true;
var V = R - 1; while (V >= 0 && T[V] === Q - R + V) V--;
if (V < 0) return false;
T[V]++; for (var W = V + 1; W < R; W++) T[W] = T[W - 1] + 1;
}
}
function t(Q, R, S, T) {
var U = 0;
while (U++ < 200) {
var V = Q.map(function (X, Y) { return { i: Y, c: p(X, S) }; }).sort(function (X, Y) { return (X.c - Y.c) || (X.i - Y.i); });
var W = false;
[2, 3].forEach(function (X) {
if (W || Q.length < X) return;
var Y = V.slice(0, Math.min(V.length, X === 2 ? 16 : 11));
s(Y.length, X, function (Z) {
var _ = Z.map(function (da) { return Y[da].i; }), $ = [];
_.forEach(function (da) { $ = $.concat(Q[da]); });
var aa = 0; $.forEach(function (da) { aa += da.L + S; });
if (aa > (X - 1) * R + h) return false;
var ba = r($, X - 1, R, S, T);
if (!ba) return false;
var ca = Q.filter(function (da, ea) { return _.indexOf(ea) < 0; }).concat(ba);
Q.length = 0; ca.forEach(function (da) { Q.push(da); });
W = true; return true;
});
});
if (!W) break;
}
return Q;
}
function u(Q, R, S) {
var T = Q.slice().sort(function ($, aa) { return (aa.L - $.L) || ($.marca < aa.marca ? -1 : 1) || ($.k - aa.k); });
var U = S.refilo, V = 0, W = [];
T.forEach(function ($, aa) { W.push({ marca: $.marca, L: e($.L), de: e(U), ate: e(U + $.L) }); V += $.L; U += $.L + (aa < T.length - 1 ? S.serra : 0); });
var X = S.refilo + V + S.serra * Math.max(0, T.length - 1), Y = R - X, Z = Y >= S.serra - h ? Y - S.serra : 0;
if (Z < 0) Z = 0;
var _ = Z >= S.sobraMin - h && Z > 0;
return { comprimento: R, pecas: W, somaL: e(V), sobra: e(Z), reaproveitavel: _, perda: e(R - V - (_ ? Z : 0)) };
}
function v(Q, R) {
var S = Q.map(function (V) {
var W = p(V, R.serra), X = null;
for (var Y = 0; Y < R.barras.length; Y++) { var Z = R.barras[Y]; if (W <= Z + R.serra - R.refilo + h) { X = Z; break; } }
return u(V, X, R);
});
var T = 0, U = 0; S.forEach(function (V) { T += V.comprimento; if (V.reaproveitavel) U += V.sobra * V.sobra; });
return { barras: S, comprado: T, n: S.length, conc: U };
}
function w(Q, R) {
if (!R) return true;
if (Math.abs(Q.comprado - R.comprado) > h) return Q.comprado < R.comprado;
if (Q.n !== R.n) return Q.n < R.n;
return Q.conc > R.conc + h;
}
function x(Q, R) {
var S = l(R), T = o(Q), U = S.barras[S.barras.length - 1];
var V = T.filter(function (ja) { return ja.L + S.refilo > U + h; }), W = T.filter(function (ja) { return ja.L + S.refilo <= U + h; });
var X = null, Y = "", Z = R && R.semMelhoria ? function (ja) { return ja; } : t;
if (W.length) {
var _ = U + S.serra - S.refilo;
var $ = Z(q(W, _, S.serra), _, S.serra, S.limiteNos);
var aa = v($, S); X = aa; Y = "maior barra (" + U + " mm), cada uma reduzida ao menor comprimento comercial que leva o corte";
S.barras.slice(0, -1).forEach(function (ja) {
if (W.some(function (na) { return na.L + S.refilo > ja + h; })) return;
var ka = ja + S.serra - S.refilo, la = Z(q(W, ka, S.serra), ka, S.serra, S.limiteNos), ma = v(la, S);
if (w(ma, X)) { X = ma; Y = "só barras de " + ja + " mm"; }
});
}
var ba = X ? X.barras : [];
ba.sort(function (ja, ka) { return (ka.comprimento - ja.comprimento) || (ka.somaL - ja.somaL) || (ja.pecas[0].marca < ka.pecas[0].marca ? -1 : 1); });
ba.forEach(function (ja, ka) { ja.n = ka + 1; });
var ca = {}, da = 0, ea = 0, fa = 0, ga = 0;
ba.forEach(function (ja) { ca[ja.comprimento] = (ca[ja.comprimento] || 0) + 1; da += ja.somaL; ga += ja.comprimento; if (ja.reaproveitavel) ea += ja.sobra; fa += ja.perda; });
var ha = 0; W.forEach(function (ja) { ha += ja.L + S.serra; });
var ia = W.length ? Math.ceil(ha / (U + S.serra - S.refilo) - 1e-9) : 0;
return { barras: ba, compra: Object.keys(ca).map(Number).sort(function (ja, ka) { return ka - ja; }).map(function (ja) { return { comprimento: ja, quantidade: ca[ja] }; }),
pecasMm: e(da), compradoMm: ga, sobrasMm: e(ea), perdaMm: e(fa), perdaPct: ga ? f(100 * fa / ga) : 0,
fora: V.map(function (ja) { return { marca: ja.marca, L: e(ja.L) }; }), minimoTeorico: ia, politica: Y, nPecas: T.length, config: S };
}
function y(Q) {
if (Q.fab && b(Q.fab.externo, 0) > 0) return e(b(Q.fab.externo, 0));
var R = Q.cortes || {}, S = Q.dims || {}, T = function (V) { return Math.abs(Math.tan(b(V, 0) * Math.PI / 180)); };
var U = (T(R.almaIni) + T(R.almaFim)) * b(S.h, 0) / 2 + (T(R.abaIni) + T(R.abaFim)) * b(S.b, 0) / 2;
return e(b(Q.L, 0) + U);
}
function z(Q) {
var R = Q.fab; if (!R && !Q.curva) return null;
var S = function (T, U) { return T === "meia-esquadria" || T === "inclinado" ? g(U, 1).replace(/,0$/, "") + "°" : (T === "boca" ? "boca de lobo" : (T === "topo" ? "reto (topo)" : "reto")); };
if (R && R.curva) return { texto: "curva " + g(R.ang, 0) + "° R " + g(R.R, 0) + " - desenv. " + g(R.desenvolvimento, 0), interno: null, curva: { R: R.R, ang: R.ang, desenvolvimento: R.desenvolvimento } };
if (!R) return null;
return { texto: S(R.ini, R.angIni) + " / " + S(R.fim, R.angFim), interno: b(R.interno, 0), angIni: R.angIni, angFim: R.angFim, ini: R.ini, fim: R.fim };
}
function A(Q, R) {
var S = l(R), T = {}, U = [];
c(Q && Q.grupos).forEach(function (X) {
var Y = X.rep; if (!Y || Y.kind !== "perfil" || Y.andaime) return;
var Z = Y.nomePerfil + "|" + Y.aco;
if (!T[Z]) { T[Z] = { perfil: Y.nomePerfil, aco: Y.aco, kgm: b(Y.kgm, 0), itens: [] }; U.push(Z); }
T[Z].itens.push({ marca: X.marca, L: y(Y), Leixo: e(b(Y.L, 0)), qtd: X.ids.length, acab: z(Y) });
});
U.sort();
var V = U.map(function (X) {
var Y = T[X], Z = S;
if (S.barrasPorPerfil && S.barrasPorPerfil[Y.perfil]) { Z = JSON.parse(JSON.stringify(S)); Z.barras = l({ barras: S.barrasPorPerfil[Y.perfil] }).barras; }
var _ = x(Y.itens, Z), $ = function (aa) { return f(aa / 1000 * Y.kgm); };
_.perfil = Y.perfil; _.aco = Y.aco; _.kgm = Y.kgm; _.itens = Y.itens;
_.pecasKg = $(_.pecasMm); _.compradoKg = $(_.compradoMm); _.sobrasKg = $(_.sobrasMm); _.perdaKg = $(_.perdaMm);
_.barras.forEach(function (aa) { aa.kg = $(aa.comprimento); aa.perdaKg = $(aa.perda); aa.sobraKg = aa.reaproveitavel ? $(aa.sobra) : 0; });
return _;
});
var W = { barras: 0, pecasKg: 0, compradoKg: 0, sobrasKg: 0, perdaKg: 0, pecas: 0, fora: 0 };
V.forEach(function (X) { W.barras += X.barras.length; W.pecasKg += X.pecasKg; W.compradoKg += X.compradoKg; W.sobrasKg += X.sobrasKg; W.perdaKg += X.perdaKg; W.pecas += X.nPecas; W.fora += X.fora.length; });
["pecasKg", "compradoKg", "sobrasKg", "perdaKg"].forEach(function (X) { W[X] = f(W[X]); });
W.perdaPct = W.compradoKg ? f(100 * W.perdaKg / W.compradoKg) : 0;
return { grupos: V, totais: W, config: S };
}
var B = ["bssf", "bl", "baf", "blsf"];
function C(Q, R, S, T, U) {
var V = [{ x: 0, y: 0, w: Q, h: R }], W = [], X = [];
function Y($, aa, ba) { return aa <= $.w + h && ba <= $.h + h; }
function Z($, aa) {
if (aa.x >= $.x + $.w - h || aa.x + aa.w <= $.x + h || aa.y >= $.y + $.h - h || aa.y + aa.h <= $.y + h) return [$];
var ba = [];
if (aa.x > $.x + h) ba.push({ x: $.x, y: $.y, w: aa.x - $.x, h: $.h });
if (aa.x + aa.w < $.x + $.w - h) ba.push({ x: aa.x + aa.w, y: $.y, w: $.x + $.w - aa.x - aa.w, h: $.h });
if (aa.y > $.y + h) ba.push({ x: $.x, y: $.y, w: $.w, h: aa.y - $.y });
if (aa.y + aa.h < $.y + $.h - h) ba.push({ x: $.x, y: aa.y + aa.h, w: $.w, h: $.y + $.h - aa.y - aa.h });
return ba;
}
function _($, aa) { return $.x >= aa.x - h && $.y >= aa.y - h && $.x + $.w <= aa.x + aa.w + h && $.y + $.h <= aa.y + aa.h + h; }
S.forEach(function ($) {
var aa = null;
V.forEach(function (da, ea) {
[[$.w, $.h, false], [$.h, $.w, true]].forEach(function (fa, ga) {
if (ga === 1 && (!T || Math.abs($.w - $.h) < h)) return;
if (!Y(da, fa[0], fa[1])) return;
var ha = da.w - fa[0], ia = da.h - fa[1], ja;
if (U === "bl") ja = [da.y, da.x, ga, ea];
else if (U === "baf") ja = [da.w * da.h - fa[0] * fa[1], Math.min(ha, ia), da.y, da.x, ga, ea];
else if (U === "blsf") ja = [Math.max(ha, ia), Math.min(ha, ia), da.y, da.x, ga, ea];
else ja = [Math.min(ha, ia), Math.max(ha, ia), da.y, da.x, ga, ea];
if (!aa || D(ja, aa.sc)) aa = { sc: ja, x: da.x, y: da.y, w: fa[0], h: fa[1], girada: fa[2] };
});
});
if (!aa) { X.push($); return; }
var ba = { x: aa.x, y: aa.y, w: aa.w, h: aa.h };
W.push({ it: $, x: ba.x, y: ba.y, w: ba.w, h: ba.h, girada: aa.girada });
var ca = []; V.forEach(function (da) { ca = ca.concat(Z(da, ba)); });
V = ca.filter(function (da, ea) { return !ca.some(function (fa, ga) { return ga !== ea && _(da, fa) && (!_(fa, da) || ga < ea); }); });
});
return { postas: W, fora: X };
}
function D(Q, R) { for (var S = 0; S < Q.length; S++) { if (Q[S] < R[S] - h) return true; if (Q[S] > R[S] + h) return false; } return false; }
function E(Q) {
Q = Q || {};
var R = c(Q.chapas).map(function (S) { return Array.isArray(S) ? [b(S[0], 0), b(S[1], 0)] : [b(S.w || S.L, 0), b(S.h || S.B, 0)]; }).filter(function (S) { return S[0] > 0 && S[1] > 0; });
if (!R.length) R = k.chapas.map(function (S) { return S.slice(); });
R = R.map(function (S) { return [Math.min(S[0], S[1]), Math.max(S[0], S[1])]; }).sort(function (S, T) { return (S[0] * S[1] - T[0] * T[1]) || (S[0] - T[0]); });
return { chapas: R, folga: Math.max(0, b(Q.folga, k.folga)), borda: Math.max(0, b(Q.borda, k.borda)), girar: Q.girar !== false };
}
function F(Q, R) {
var S = E(R), T = {}, U = [];
c(Q).forEach(function (Z) {
var _ = b(Z.t, 0), $ = ("000000" + Math.round(_ * 10)).slice(-6) + "|" + d(Z.aco);
if (!T[$]) { T[$] = { t: _, aco: d(Z.aco), lista: [] }; U.push($); }
var aa = Math.max(0, Math.round(b(Z.qtd, 1)));
for (var ba = 0; ba < aa; ba++) T[$].lista.push({ marca: d(Z.marca), w0: b(Z.w, 0), h0: b(Z.h, 0), area: b(Z.area, b(Z.w, 0) * b(Z.h, 0)), k: T[$].lista.length });
});
U.sort();
var V = S.folga, W = S.borda;
var X = U.map(function (Z) {
var _ = T[Z];
var $ = _.lista.map(function (ja) { return { marca: ja.marca, w: ja.w0 + V, h: ja.h0 + V, w0: ja.w0, h0: ja.h0, area: ja.area, k: ja.k }; });
$.sort(function (ja, ka) { return (ka.w0 * ka.h0 - ja.w0 * ja.h0) || (Math.max(ka.w0, ka.h0) - Math.max(ja.w0, ja.h0)) || (ja.marca < ka.marca ? -1 : ja.marca > ka.marca ? 1 : 0) || (ja.k - ka.k); });
var aa = $.filter(function (ja) { return !S.chapas.some(function (ka) { var la = ka[1] - 2 * W + V, ma = ka[0] - 2 * W + V; return (ja.w <= la + h && ja.h <= ma + h) || (S.girar && ja.h <= la + h && ja.w <= ma + h); }); });
var ba = $.filter(function (ja) { return aa.indexOf(ja) < 0; }), ca = [];
while (ba.length) {
var da = null;
S.chapas.forEach(function (ja, ka) {
B.forEach(function (la, ma) {
var na = ja[1] - 2 * W + V, oa = ja[0] - 2 * W + V, pa = C(na, oa, ba, S.girar, la);
if (!pa.postas.length) return;
var qa = 0; pa.postas.forEach(function (ta) { qa += ta.it.area; });
var ra = qa / (ja[0] * ja[1]), sa = [-Math.round(ra * 1e6) / 1e6, pa.fora.length ? 1 : 0, ja[0] * ja[1], ka, ma];
if (!da || D(sa, da.sc)) da = { sc: sa, c: ja, r: pa, area: qa };
});
});
if (!da) { aa = aa.concat(ba); break; }
ca.push({ W: da.c[1], H: da.c[0], pecas: da.r.postas.map(function (ja) { return { marca: ja.it.marca, x: e(W + ja.x), y: e(W + ja.y), w: e(ja.girada ? ja.it.h0 : ja.it.w0), h: e(ja.girada ? ja.it.w0 : ja.it.h0), girada: ja.girada, area: ja.it.area }; }),
aproveitamento: e(100 * da.area / (da.c[0] * da.c[1])) });
ba = da.r.fora;
}
var ea = 0, fa = 0, ga = 0, ha = {};
ca.forEach(function (ja, ka) { ja.n = ka + 1; ea += ja.W * ja.H; ja.pecas.forEach(function (ma) { fa += ma.area; ga += ma.w * ma.h; }); var la = ja.H + " × " + ja.W; ha[la] = (ha[la] || 0) + 1; });
var ia = function (ja) { return f(ja * _.t * i * 1e-9); };
return { t: _.t, aco: _.aco, chapas: ca, compra: Object.keys(ha).map(function (ja) { return { formato: ja, quantidade: ha[ja] }; }),
areaChapasM2: f(ea / 1e6), areaPecasM2: f(fa / 1e6), aproveitamento: ea ? e(100 * fa / ea) : 0, ocupacaoRet: ea ? e(100 * ga / ea) : 0,
kgChapas: ia(ea), kgPecas: ia(fa), perdaKg: f(ia(ea) - ia(fa)), fora: aa.map(function (ja) { return { marca: ja.marca, w: ja.w0, h: ja.h0 }; }) };
});
var Y = { chapas: 0, areaChapasM2: 0, areaPecasM2: 0, kgChapas: 0, kgPecas: 0, fora: 0 };
X.forEach(function (Z) { Y.chapas += Z.chapas.length; Y.areaChapasM2 += Z.areaChapasM2; Y.areaPecasM2 += Z.areaPecasM2; Y.kgChapas += Z.kgChapas; Y.kgPecas += Z.kgPecas; Y.fora += Z.fora.length; });
["areaChapasM2", "areaPecasM2", "kgChapas", "kgPecas"].forEach(function (Z) { Y[Z] = f(Y[Z]); });
Y.aproveitamento = Y.areaChapasM2 ? e(100 * Y.areaPecasM2 / Y.areaChapasM2) : 0; Y.perdaKg = f(Y.kgChapas - Y.kgPecas);
return { grupos: X, totais: Y, config: S };
}
function G(Q) {
return c(Q && Q.grupos).filter(function (R) { return R.rep && R.rep.kind === "chapa"; }).map(function (R) {
var S = R.rep, T = b(S.areaLiq, 0) > 0 ? S.areaLiq * 1e6 : S.L * S.B;
return { marca: R.marca, w: b(S.L, 0), h: b(S.B, 0), qtd: R.ids.length, area: T, t: b(S.t, 0), aco: d(S.aco), dobrada: !!S.dobras };
});
}
var H = "FF00406A", I = "FFDDE5EE", J = "FFF4F7FA";
function K(Q, R, S) {
var T = Q.getRow(S);
T.font = { bold: true, color: { argb: "FFFFFFFF" } }; T.alignment = { vertical: "middle", horizontal: "center", wrapText: true }; T.height = 30;
for (var U = 1; U <= R; U++) T.getCell(U).fill = { type: "pattern", pattern: "solid", fgColor: { argb: H } };
Q.eachRow(function (V, W) {
if (W < S) return;
for (var X = 1; X <= R; X++) V.getCell(X).border = { top: { style: "thin", color: { argb: "FFB8C4D0" } }, bottom: { style: "thin", color: { argb: "FFB8C4D0" } }, left: { style: "thin", color: { argb: "FFB8C4D0" } }, right: { style: "thin", color: { argb: "FFB8C4D0" } } };
if (W > S && (W - S) % 2 === 0) for (var Y = 1; Y <= R; Y++) if (!V.getCell(Y).fill || !V.getCell(Y).fill.fgColor) V.getCell(Y).fill = { type: "pattern", pattern: "solid", fgColor: { argb: J } };
});
Q.views = [{ state: "frozen", ySplit: S }];
}
function L(Q, R, S, T) {
Q.mergeCells(1, 1, 1, T); Q.getCell(1, 1).value = R; Q.getCell(1, 1).font = { bold: true, size: 14, color: { argb: H } };
Q.mergeCells(2, 1, 2, T); Q.getCell(2, 1).value = S; Q.getCell(2, 1).font = { italic: true, size: 9, color: { argb: "FF555555" } };
Q.getRow(1).height = 22;
}
function M(Q, R, S, T, U) {
R.forEach(function (Y, Z) { Q.getColumn(Z + 1).width = Y[2] || 14; });
var V = Q.getRow(U); R.forEach(function (Y, Z) { V.getCell(Z + 1).value = Y[1]; });
S.forEach(function (Y, Z) { var _ = Q.getRow(U + 1 + Z); R.forEach(function ($, aa) { var ba = Y[$[0]]; _.getCell(aa + 1).value = ba == null ? "" : ba; if ($[3]) _.getCell(aa + 1).numFmt = $[3]; }); });
var W = U + S.length;
if (T) { var X = Q.getRow(W + 1); R.forEach(function (Y, Z) { var _ = T[Y[0]]; if (_ != null) { X.getCell(Z + 1).value = _; if (Y[3]) X.getCell(Z + 1).numFmt = Y[3]; } X.getCell(Z + 1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: I } }; }); X.font = { bold: true }; W++; }
K(Q, R.length, U);
return W;
}
function N(Q, R, S) {
S = S || {};
var T = new R.Workbook(); T.creator = "OrçaPRO"; T.created = S.data ? new Date(S.data) : new Date(0);
var U = Q.config, V = (S.obra ? S.obra + " · " : "") + "barras " + U.barras.map(function (fa) { return g(fa / 1000, 0) + " m"; }).join(" e ") + " · serra " + g(U.serra, 1) + " mm · sobra reaproveitável ≥ " + g(U.sobraMin, 0) + " mm" + (U.refilo ? " · refilo " + g(U.refilo, 0) + " mm" : "");
var W = T.addWorksheet("Compra", { pageSetup: { orientation: "landscape", fitToPage: true, fitToWidth: 1 } });
L(W, "Lista de corte — barras a comprar", V, 9);
var X = [];
Q.grupos.forEach(function (fa) { fa.compra.forEach(function (ga) { X.push({ perfil: fa.perfil, aco: fa.aco, barra: ga.comprimento, qtd: ga.quantidade, kgm: fa.kgm, kg: f(ga.comprimento / 1000 * fa.kgm * ga.quantidade), pecas: fa.nPecas, perda: fa.perdaPct / 100, sobras: fa.sobrasKg }); }); });
M(W, [["perfil", "Perfil", 22], ["aco", "Aço", 18], ["barra", "Barra (mm)", 12, "#,##0"], ["qtd", "Barras", 9, "0"], ["kgm", "Massa (kg/m)", 12, "#,##0.00"], ["kg", "Peso comprado (kg)", 16, "#,##0.0"], ["pecas", "Peças do perfil", 12, "0"], ["sobras", "Sobras reaprov. (kg)", 16, "#,##0.0"], ["perda", "Perda do perfil", 12, "0.0%"]],
X, { perfil: "TOTAL", qtd: Q.totais.barras, kg: Q.totais.compradoKg, sobras: Q.totais.sobrasKg, perda: Q.totais.perdaPct / 100 }, 4);
var Y = T.addWorksheet("Plano de corte", { pageSetup: { orientation: "landscape", fitToPage: true, fitToWidth: 1 } });
L(Y, "Plano de corte barra a barra", "Cortes na ordem, a partir da ponta da barra (mm). Serra entre cortes: " + g(U.serra, 1) + " mm.", 8);
var Z = [];
Q.grupos.forEach(function (fa) { fa.barras.forEach(function (ga) { Z.push({ perfil: fa.perfil, aco: fa.aco, n: ga.n, barra: ga.comprimento, cortes: ga.pecas.map(function (ha) { return ha.marca + " " + g(ha.L, 0); }).join(" + "), npc: ga.pecas.length, sobra: ga.sobra, destino: ga.sobra > 0 ? (ga.reaproveitavel ? "reaproveitar" : "sucata") : "—" }); }); });
M(Y, [["perfil", "Perfil", 20], ["aco", "Aço", 16], ["n", "Barra nº", 8, "0"], ["barra", "Comprimento (mm)", 14, "#,##0"], ["cortes", "Cortes (marca comprimento)", 70], ["npc", "Peças", 7, "0"], ["sobra", "Sobra (mm)", 11, "#,##0"], ["destino", "Sobra", 13]], Z, null, 4);
Y.getColumn(5).alignment = { wrapText: true, vertical: "top" };
var _ = T.addWorksheet("Peças");
L(_, "Peças de perfil a cortar", "Comprimento de corte = comprimento pelo eixo + projeção do corte inclinado nas pontas.", 6);
var $ = []; Q.grupos.forEach(function (fa) { fa.itens.forEach(function (ga) { $.push({ marca: ga.marca, perfil: fa.perfil, aco: fa.aco, eixo: ga.Leixo, corte: ga.L, interno: ga.acab && ga.acab.interno ? ga.acab.interno : null, pontas: ga.acab ? ga.acab.texto : "reto / reto", qtd: ga.qtd }); }); });
M(_, [["marca", "Marca", 9], ["perfil", "Perfil", 22], ["aco", "Aço", 18], ["eixo", "Compr. pelo eixo (mm)", 16, "#,##0"], ["corte", "Compr. de corte - externo (mm)", 18, "#,##0"], ["interno", "Compr. interno (mm)", 14, "#,##0"], ["pontas", "Pontas (corte com o eixo)", 26], ["qtd", "Qtd", 7, "0"]], $, { marca: "TOTAL", qtd: Q.totais.pecas }, 4);
var aa = T.addWorksheet("Sobras");
L(aa, "Sobras reaproveitáveis", "Pontas a partir de " + g(U.sobraMin, 0) + " mm: identificar e estocar (perfil, aço e comprimento).", 5);
var ba = []; Q.grupos.forEach(function (fa) { fa.barras.forEach(function (ga) { if (ga.reaproveitavel) ba.push({ perfil: fa.perfil, aco: fa.aco, n: ga.n, sobra: ga.sobra, kg: ga.sobraKg }); }); });
M(aa, [["perfil", "Perfil", 22], ["aco", "Aço", 18], ["n", "Da barra nº", 11, "0"], ["sobra", "Comprimento (mm)", 16, "#,##0"], ["kg", "Peso (kg)", 12, "#,##0.0"]], ba, { perfil: "TOTAL", kg: Q.totais.sobrasKg }, 4);
var ca = T.addWorksheet("Resumo");
L(ca, "Resumo do aproveitamento", V, 2);
var da = Q.totais;
M(ca, [["k", "Item", 44], ["v", "Valor", 18]], [
{ k: "Barras a comprar", v: da.barras }, { k: "Peso comprado (kg)", v: da.compradoKg }, { k: "Peso das peças (kg)", v: da.pecasKg }, { k: "Sobras reaproveitáveis (kg)", v: da.sobrasKg },
{ k: "Perda (serra + pontas curtas) (kg)", v: da.perdaKg }, { k: "Perda (%)", v: da.perdaPct / 100 }, { k: "Peças maiores que a barra comercial (emenda)", v: da.fora }], null, 4);
ca.getCell("B10").numFmt = "0.00%";
var ea = T.addWorksheet("Leia-me");
["NativBIM — Metálica & Mecânica: lista de corte com aproveitamento de barras.",
"Algoritmo: first-fit decreasing + melhoria local (barras menos cheias reagrupadas por busca exata), determinístico.",
"Valores de partida, editáveis: barras comerciais, perda de corte da serra, sobra mínima reaproveitável e refilo — conferir com o fornecedor e a serra.",
"Perda = peso comprado − peso das peças − sobras reaproveitáveis. A perda é do orçamento, não do desenho (lista de materiais sem +10 %).",
"Modelagem, detalhamento e fabricação — não é cálculo estrutural."].forEach(function (fa) { ea.addRow([fa]); });
ea.getColumn(1).width = 130;
return T;
}
function O(Q, R, S) {
S = S || {};
var T = new R.Workbook(); T.creator = "OrçaPRO"; T.created = S.data ? new Date(S.data) : new Date(0);
var U = Q.config, V = (S.obra ? S.obra + " · " : "") + "chapas " + U.chapas.map(function ($) { return $[0] + " × " + $[1]; }).join("; ") + " mm · folga " + g(U.folga, 0) + " mm · borda " + g(U.borda, 0) + " mm";
var W = T.addWorksheet("Compra", { pageSetup: { orientation: "landscape", fitToPage: true, fitToWidth: 1 } });
L(W, "Nesting de chapas — chapas a comprar", V, 7);
var X = []; Q.grupos.forEach(function ($) { $.compra.forEach(function (aa) { X.push({ t: $.t, aco: $.aco, formato: aa.formato, qtd: aa.quantidade, ap: $.aproveitamento / 100, kg: $.kgChapas, perda: $.perdaKg }); }); });
M(W, [["t", "Espessura (mm)", 12, "0.0"], ["aco", "Aço", 18], ["formato", "Chapa (mm)", 16], ["qtd", "Chapas", 9, "0"], ["ap", "Aproveitamento do grupo", 14, "0.0%"], ["kg", "Peso comprado do grupo (kg)", 16, "#,##0.0"], ["perda", "Perda do grupo (kg)", 14, "#,##0.0"]],
X, { t: null, aco: "TOTAL", qtd: Q.totais.chapas, ap: Q.totais.aproveitamento / 100, kg: Q.totais.kgChapas, perda: Q.totais.perdaKg }, 4);
var Y = T.addWorksheet("Chapas");
L(Y, "Peças em cada chapa", "Posição do canto da peça a partir do canto da chapa (mm); \"girada\" = peça a 90°.", 8);
var Z = []; Q.grupos.forEach(function ($) { $.chapas.forEach(function (aa) { aa.pecas.forEach(function (ba) { Z.push({ t: $.t, n: aa.n, chapa: aa.H + " × " + aa.W, marca: ba.marca, x: ba.x, y: ba.y, dim: Math.round(ba.w) + " × " + Math.round(ba.h), gir: ba.girada ? "sim" : "" }); }); }); });
M(Y, [["t", "Espessura (mm)", 12, "0.0"], ["n", "Chapa nº", 9, "0"], ["chapa", "Formato", 14], ["marca", "Marca", 9], ["x", "x (mm)", 10, "#,##0"], ["y", "y (mm)", 10, "#,##0"], ["dim", "Peça (mm)", 14], ["gir", "Girada", 8]], Z, null, 4);
var _ = T.addWorksheet("Leia-me");
["Nesting simples por retângulo envolvente (MaxRects, determinístico): não encaixa uma peça no recorte da outra.",
"Aproveitamento = área real das peças (furos descontados) ÷ área das chapas compradas.",
"Formatos de chapa, folga entre peças e borda: valores de partida, editáveis — conferir com o fornecedor e o processo (laser, plasma, oxicorte)."].forEach(function ($) { _.addRow([$]); });
_.getColumn(1).width = 120;
return T;
}
var P = {
CONFIG_BARRAS: j, CONFIG_CHAPAS: k,
cfgBarras: l, cfgChapas: E, lerLista: m, lerChapas: n,
otimizarBarras: x, planoBarras: A, comprimentoCorte: y, acabamento: z,
nestingChapas: F, itensChapas: G, maxrects: C,
xlsxCorte: N, xlsxNesting: O, br: g
};
a.BimMetalCorte = P;
if (typeof module !== "undefined" && module.exports) module.exports = P;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
