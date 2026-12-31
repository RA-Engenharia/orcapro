/*RA:8310de455c49ad13c3a2e268b43a4d52:70dc1b482a4384035b0c5f065b6887c6*/
(function (a) {
"use strict";
function b(R, S) {
if (a[R]) return a[R];
if (typeof require === "function") { try { return require(S); } catch (T) { } }
return null;
}
function c(R) { return Array.isArray(R) ? R : []; }
function d(R) { return R == null ? "" : String(R); }
function e(R, S) { var T = Number(R); return R != null && R !== "" && isFinite(T) ? T : S; }
function f(R) { return String(Math.round(R * 1000) / 1000); }
var g = 15, h = 2, i = 0.55;
var j = 1e-6;
function k(R) { var S = [], T = /-?\d+(?:\.\d+)?(?:e[-+]?\d+)?/gi, U; while ((U = T.exec(R))) S.push(parseFloat(U[0])); return S; }
function l(R, S) { var T = new RegExp("\\s" + S + '="([^"]*)"').exec(R); return T ? T[1] : null; }
function m(R) {
var S = /^<(\w+)/.exec(R); if (!S) return null;
S = S[1];
var T = e(l(R, "stroke-width"), 0) / 2;
if (S === "line") { var U = e(l(R, "x1"), 0), V = e(l(R, "y1"), 0), W = e(l(R, "x2"), 0), X = e(l(R, "y2"), 0); return [Math.min(U, W) - T, Math.min(V, X) - T, Math.max(U, W) + T, Math.max(V, X) + T]; }
if (S === "polygon" || S === "polyline") {
var Y = k(l(R, "points") || ""); if (Y.length < 4) return null;
var Z = [Infinity, Infinity, -Infinity, -Infinity];
for (var _ = 0; _ + 1 < Y.length; _ += 2) { Z[0] = Math.min(Z[0], Y[_]); Z[2] = Math.max(Z[2], Y[_]); Z[1] = Math.min(Z[1], Y[_ + 1]); Z[3] = Math.max(Z[3], Y[_ + 1]); }
return [Z[0] - T, Z[1] - T, Z[2] + T, Z[3] + T];
}
if (S === "rect" || S === "image") { var $ = e(l(R, "x"), 0), aa = e(l(R, "y"), 0), ba = e(l(R, "width"), 0), ca = e(l(R, "height"), 0); return [$ - T, aa - T, $ + ba + T, aa + ca + T]; }
if (S === "circle") { var da = e(l(R, "cx"), 0), ea = e(l(R, "cy"), 0), fa = e(l(R, "r"), 0); return [da - fa - T, ea - fa - T, da + fa + T, ea + fa + T]; }
return null;
}
function n(R, S) { if (!S) return R; if (!R) return S.slice(); return [Math.min(R[0], S[0]), Math.min(R[1], S[1]), Math.max(R[2], S[2]), Math.max(R[3], S[3])]; }
function o(R) {
var S = null;
c(R.s).forEach(function (T) { S = n(S, m(T)); });
c(R.tb).forEach(function (T) { S = n(S, T); });
c(R.sg).forEach(function (T) { S = n(S, [Math.min(T[0], T[2]), Math.min(T[1], T[3]), Math.max(T[0], T[2]), Math.max(T[1], T[3])]); });
return S;
}
function p(R) { return { s: R.s.length, sg: R.sg.length, tb: R.tb.length, cx: R.caixas ? R.caixas.length : 0, mk: c(R.mascaras).length }; }
function q(R, S, T) {
var U = { s: R.s.slice(S.s, T.s), sg: R.sg.slice(S.sg, T.sg), sgc: c(R.sgc).slice(S.sg, T.sg), tb: R.tb.slice(S.tb, T.tb), caixas: R.caixas ? R.caixas.slice(S.cx, T.cx) : null, mascaras: c(R.mascaras).slice(S.mk || 0, T.mk || 0) };
U.box = o(U);
return U;
}
function r(R, S) {
var T = p(R), U = S(), V = p(R), W = q(R, T, V);
W.res = U; W.faixa = [T, V];
return W;
}
function s(R, S) {
var T = S.slice().sort(function (Y, Z) { return Y[0].s - Z[0].s; }), U = { s: [], sg: [], sgc: [], tb: [], caixas: R.caixas ? [] : null, mascaras: [] }, V = { s: 0, sg: 0, tb: 0, cx: 0, mk: 0 };
function W(Y, Z) { var _ = q(R, Y, Z); U.s = U.s.concat(_.s); U.sg = U.sg.concat(_.sg); U.sgc = U.sgc.concat(_.sgc); U.tb = U.tb.concat(_.tb); if (_.caixas) U.caixas = U.caixas.concat(_.caixas); U.mascaras = U.mascaras.concat(c(_.mascaras)); }
var X = V;
T.forEach(function (Y) { W(X, Y[0]); X = Y[1]; });
W(X, p(R));
U.box = o(U);
return U;
}
function t(R, S, T) {
var U = new RegExp("(\\s)(" + S + ')="(-?[0-9.]+(?:e[-+]?[0-9]+)?)"', "gi");
return R.replace(U, function (V, W, X, Y) { return W + X + '="' + f(parseFloat(Y) + T) + '"'; });
}
function u(R, S, T) {
var U = R;
U = t(U, "x|x1|x2|cx", S); U = t(U, "y|y1|y2|cy", T);
U = U.replace(/(\spoints=")([^"]*)(")/, function (V, W, X, Y) {
return W + X.trim().split(/\s+/).map(function (Z) { var _ = Z.split(","); return f(parseFloat(_[0]) + S) + "," + f(parseFloat(_[1]) + T); }).join(" ") + Y;
});
if (U.indexOf(' d="') > 0) U = U.replace(/(\sd=")([MLZ0-9 .,\-]*)(")/, function (V, W, X, Y) { var Z = 0; return W + X.replace(/-?\d+(?:\.\d+)?/g, function (_) { return f(parseFloat(_) + (Z++ % 2 ? T : S)); }) + Y; });
U = U.replace(/rotate\(([-0-9.e+]+) ([-0-9.e+]+) ([-0-9.e+]+)\)/, function (V, W, X, Y) { return "rotate(" + W + " " + f(parseFloat(X) + S) + " " + f(parseFloat(Y) + T) + ")"; });
return U;
}
function v(R, S, T) {
var U = {};
Object.keys(R).forEach(function (V) { U[V] = R[V]; });
U.s = c(R.s).map(function (V) { return u(V, S, T); });
U.sg = c(R.sg).map(function (V) { return [V[0] + S, V[1] + T, V[2] + S, V[3] + T]; });
U.tb = c(R.tb).map(function (V) { return [V[0] + S, V[1] + T, V[2] + S, V[3] + T]; });
U.caixas = R.caixas ? R.caixas.map(function (V) { return { s: V.s, p: V.p.map(function (W) { return [W[0] + S, W[1] + T]; }) }; }) : null;
U.mascaras = c(R.mascaras).map(function (V) { return [V[0] + S, V[1] + T, V[2] + S, V[3] + T]; });
U.box = R.box ? [R.box[0] + S, R.box[1] + T, R.box[2] + S, R.box[3] + T] : null;
return U;
}
function w(R, S) { this.W = R; this.H = S; this.livres = [{ x: 0, y: 0, w: R, h: S }]; this.itens = []; }
w.prototype.melhor = function (R, S, T) {
var U = null;
for (var V = 0; V < this.livres.length; V++) {
var W = this.livres[V];
if (W.w + j < R || W.h + j < S) continue;
var X, Y;
if (T === "bl") { X = W.y + S; Y = W.x; } else { var Z = W.w - R, _ = W.h - S; X = Math.min(Z, _); Y = Math.max(Z, _); }
if (!U || X < U.s1 - j || (Math.abs(X - U.s1) <= j && (Y < U.s2 - j || (Math.abs(Y - U.s2) <= j && (W.y < U.y - j || (Math.abs(W.y - U.y) <= j && W.x < U.x))))))
U = { x: W.x, y: W.y, s1: X, s2: Y };
}
return U;
};
w.prototype.ocupar = function (R, S, T, U) {
var V = [];
this.livres.forEach(function (X) {
if (R >= X.x + X.w - j || R + T <= X.x + j || S >= X.y + X.h - j || S + U <= X.y + j) { V.push(X); return; }
if (R > X.x + j) V.push({ x: X.x, y: X.y, w: R - X.x, h: X.h });
if (R + T < X.x + X.w - j) V.push({ x: R + T, y: X.y, w: X.x + X.w - R - T, h: X.h });
if (S > X.y + j) V.push({ x: X.x, y: X.y, w: X.w, h: S - X.y });
if (S + U < X.y + X.h - j) V.push({ x: X.x, y: S + U, w: X.w, h: X.y + X.h - S - U });
});
function W(X, Y) { return Y.x >= X.x - j && Y.y >= X.y - j && Y.x + Y.w <= X.x + X.w + j && Y.y + Y.h <= X.y + X.h + j; }
this.livres = V.filter(function (X, Y) {
for (var Z = 0; Z < V.length; Z++) {
if (Y === Z) continue;
if (W(V[Z], X) && (!W(X, V[Z]) || Z < Y)) return false;
}
return true;
});
};
w.prototype.livreEm = function (R, S, T, U) {
for (var V = 0; V < this.livres.length; V++) { var W = this.livres[V]; if (R >= W.x - j && S >= W.y - j && R + T <= W.x + W.w + j && S + U <= W.y + W.h + j) return true; }
return false;
};
var x = {
area: function (R, S) { return S.w * S.h - R.w * R.h || R.ordem - S.ordem; },
altura: function (R, S) { return S.h - R.h || S.w - R.w || R.ordem - S.ordem; },
largura: function (R, S) { return S.w - R.w || S.h - R.h || R.ordem - S.ordem; },
serie: function (R, S) { return R.ordem - S.ordem; },
lado: function (R, S) { return Math.max(S.w, S.h) - Math.max(R.w, R.h) || R.ordem - S.ordem; }
};
function y(R, S, T, U, V, W, X, Y, Z) {
var _ = S - 2 * V + U, $ = T - 2 * V + U, aa = [], ba = [], ca = [];
function da() { var ma = aa.length + 1, na = Z && Z[ma] ? Z[ma] : { w: S, h: T }, oa = new w(na.w - 2 * V + U, na.h - 2 * V + U); oa.area = { w: na.w, h: na.h }; aa.push(oa); return oa; }
function ea(ma, na) {
var oa = ma.itens.filter(function (qa) { return !qa.fixo; }), pa = oa.length ? oa : ma.itens;
return !pa.length || (oa.length ? pa.every(function (qa) { return qa.it.tema === na; }) : pa.some(function (qa) { return qa.it.tema === na; }));
}
var fa = R.filter(function (ma) { return ma.fixo; }), ga = R.filter(function (ma) { return !ma.fixo; });
fa.sort(function (ma, na) { return ma.fixo.folha - na.fixo.folha; });
var ha = [];
fa.forEach(function (ma) {
var na = Math.max(1, Math.round(ma.fixo.folha)), oa = ma.fixo.x - V, pa = ma.fixo.y - V, qa = ma.w + U, ra = ma.h + U;
if (na > 60) { ca.push("bloco " + ma.id + ": a posição fixada saiu da área: voltou ao automático"); ha.push(ma); return; }
while (aa.length < na) da();
var sa = aa[na - 1];
if (oa < -j || pa < -j || oa + qa > sa.W + j || pa + ra > sa.H + j) { ca.push("bloco " + ma.id + ": a posição fixada saiu da área: voltou ao automático"); ha.push(ma); return; }
if (!sa.livreEm(oa, pa, qa, ra)) { ca.push("bloco " + ma.id + ": a posição fixada bate em outro bloco: voltou ao automático"); ha.push(ma); return; }
sa.ocupar(oa, pa, qa, ra); sa.itens.push({ it: ma, x: oa + V, y: pa + V, fixo: true });
});
ga = ga.concat(ha);
var ia;
if (Y) {
var ja = {}, ka = [];
ga.forEach(function (ma) { var na = ma.grupo || ma.id; if (!ja[na]) { ja[na] = []; ka.push(na); } ja[na].push(ma); });
var la = x[W] || x.area;
ka.forEach(function (ma) { ja[ma].sort(la); });
ka.sort(function (ma, na) { return la(ja[ma][0], ja[na][0]); });
ia = []; ka.forEach(function (ma) { ia = ia.concat(ja[ma]); });
} else ia = ga.slice().sort(x[W] || x.area);
ia.forEach(function (ma) {
var na = ma.w + U, oa = ma.h + U, pa = null, qa = -1;
for (var ra = 0; ra < aa.length; ra++) {
if (ma.tema != null && !ea(aa[ra], ma.tema)) continue;
var sa = aa[ra].melhor(na, oa, X); if (!sa) continue;
var ta = ma.grupo && aa[ra].itens.some(function (xa) { return xa.it.grupo === ma.grupo; }) ? 0 : 1;
var ua = [ta, sa.s1, sa.s2];
if (!pa || ua[0] < pa.chave[0] || (ua[0] === pa.chave[0] && (ua[1] < pa.chave[1] - j || (Math.abs(ua[1] - pa.chave[1]) <= j && ua[2] < pa.chave[2])))) { pa = { p: sa, chave: ua }; qa = ra; }
}
if (!pa) {
var va = da(), wa = va.melhor(na, oa, X);
if (!wa) {
ba.push(ma.id); va.itens.push({ it: ma, x: V, y: V, fixo: false, naoCabe: true }); va.livres = []; return;
}
pa = { p: wa }; qa = aa.length - 1;
}
aa[qa].ocupar(pa.p.x, pa.p.y, na, oa);
aa[qa].itens.push({ it: ma, x: pa.p.x + V, y: pa.p.y + V, fixo: false });
});
return { folhas: aa, naoCabe: ba, avisos: ca };
}
function z(R) {
var S = 0;
R.forEach(function (T) { var U = {}; T.itens.forEach(function (V) { var W = V.it.grupo; if (W) U[W] = (U[W] || 0) + 1; }); Object.keys(U).forEach(function (V) { S += U[V] * (U[V] - 1) / 2; }); });
return S;
}
function A(R, S) { return R.area || S; }
function B(R, S) {
var T = R.folhas.map(function (V) { var W = 0, X = A(V, S).w * A(V, S).h; V.itens.forEach(function (Y) { W += Y.it.w * Y.it.h; }); return W / X; });
var U = T.reduce(function (V, W) { return V + W * W; }, 0);
return { n: R.folhas.length - R.folhas.filter(function (V) { return !V.itens.length; }).length, naoCabe: R.naoCabe.length, sq: U, af: z(R.folhas) };
}
function C(R, S, T) {
var U = T || {}, V = U.gap != null ? U.gap : g, W = U.margem != null ? U.margem : h, X = S.w, Y = S.h;
var Z = c(R).map(function (ba, ca) { return { id: ba.id, w: ba.w, h: ba.h, grupo: ba.grupo || null, tema: ba.tema != null ? ba.tema : null, ordem: ba.ordem != null ? ba.ordem : ca, fixo: ba.fixo && isFinite(ba.fixo.folha) ? { folha: ba.fixo.folha, x: e(ba.fixo.x, 0), y: e(ba.fixo.y, 0) } : null }; });
if (!Z.length) return { folhas: [], naoCabe: [], avisos: [], ocupacaoMedia: 0 };
var _ = null, $ = null;
var aa = [["area", "bssf", false], ["area", "bssf", true], ["altura", "bssf", false], ["largura", "bssf", false], ["lado", "bssf", false], ["area", "bl", false], ["altura", "bl", false], ["largura", "bl", true], ["serie", "bssf", false], ["serie", "bl", false], ["lado", "bl", true]];
aa.forEach(function (ba) {
var ca = y(Z, X, Y, V, W, ba[0], ba[1], ba[2], U.areas), da = B(ca, S);
if (!_ || da.naoCabe < $.naoCabe || (da.naoCabe === $.naoCabe && (da.n < $.n || (da.n === $.n && (da.af > $.af || (da.af === $.af && da.sq > $.sq)))))) { _ = ca; $ = da; }
});
return D(_, S, Z);
}
function D(R, S, T) {
var U = R.folhas.filter(function (Z) { return Z.itens.length; }).map(function (Z) {
var _ = Infinity, $ = null, aa = 0, ba = A(Z, S).w * A(Z, S).h;
Z.itens.forEach(function (ca) { _ = Math.min(_, ca.it.ordem); if (ca.fixo && ($ == null || ca.it.fixo.folha < $)) $ = ca.it.fixo.folha; aa += ca.it.w * ca.it.h; });
return { f: Z, min: _, pin: $, ocup: aa / ba };
});
var V = U.length, W = {}, X = new Array(V);
U.filter(function (Z) { return Z.pin != null; }).sort(function (Z, _) { return Z.pin - _.pin; }).forEach(function (Z) {
var _ = Math.min(V, Math.max(1, Math.round(Z.pin))) - 1; while (W[_] && _ < V - 1) _++; while (W[_] && _ > 0) _--;
W[_] = 1; X[_] = Z;
});
U.filter(function (Z) { return Z.pin == null; }).sort(function (Z, _) { return Z.min - _.min; }).forEach(function (Z) { for (var _ = 0; _ < V; _++) if (!X[_]) { X[_] = Z; break; } });
var Y = { folhas: [], naoCabe: R.naoCabe.slice(), avisos: R.avisos.slice(), area: { w: S.w, h: S.h } };
X.forEach(function (Z) {
Y.folhas.push({ itens: Z.f.itens.map(function (_) { return { id: _.it.id, x: Math.round(_.x * 100) / 100, y: Math.round(_.y * 100) / 100, w: _.it.w, h: _.it.h, fixo: !!_.fixo, naoCabe: !!_.naoCabe }; }), ocupacao: Z.ocup, area: { w: A(Z.f, S).w, h: A(Z.f, S).h } });
});
Y.ocupacaoMedia = Y.folhas.length ? Y.folhas.reduce(function (Z, _) { return Z + _.ocupacao; }, 0) / Y.folhas.length : 0;
void T;
return Y;
}
function E(R, S) {
var T = R.res.folhas, U = R.res.ocupacaoMedia, V = T.length - 1, W = Infinity, X = S || i;
T.forEach(function (Z, _) { if (_ < V) W = Math.min(W, Z.ocupacao); });
var Y = R.ok !== false && !c(R.res.naoCabe).length;
return { formato: R.formato, folhas: T.length, ocupacaoMedia: U, minimaForaUltima: W === Infinity ? null : W, ok: Y,
valido: Y && (T.length === 1 ? T[0].ocupacao >= 0.40 - 1e-9 : W >= X - 1e-9) };
}
var F = { A0: 1.189 * 0.841, A1: 0.841 * 0.594, A2: 0.594 * 0.420, A3: 0.420 * 0.297 };
function G(R, S) {
var T = c(R).map(function (X) { var Y = E(X, S); Y.papel = Math.round(Y.folhas * (F[X.formato] || 0) * 100) / 100; return Y; }), U = T.filter(function (X) { return X.ok; });
if (!U.length) U = T.slice();
var V = U.filter(function (X) { return X.valido; }), W = null;
if (V.length) {
V.sort(function (X, Y) { return X.papel - Y.papel || X.folhas - Y.folhas; });
W = V[0];
} else {
U.sort(function (X, Y) { return Y.ocupacaoMedia - X.ocupacaoMedia || X.papel - Y.papel; });
W = U[0];
}
return { formato: W ? W.formato : null, escolhido: W, candidatos: T, motivo: W ? (W.valido ? "menor papel total (" + (Math.round(W.papel * 100) / 100) + " m², " + W.folhas + " folha(s)) entre os formatos com toda folha, fora a última, a " + Math.round((S || i) * 100) + " % ou mais" : "nenhum formato chega a " + Math.round((S || i) * 100) + " % por folha: o de maior ocupação média") : "sem formato" };
}
function H(R, S) {
var T = {}; Object.keys(R).forEach(function (V) { T[V] = R[V]; });
var U = ("0" + S).slice(-2);
T.s = c(R.s).map(function (V) { return /data-titulo-numero="1"/.test(V) ? V.replace(/(>)(\d+)(<\/text>)$/, "$1" + U + "$3") : V; });
return T;
}
function I(R, S, T, U, V) {
var W = [], X = V || {};
var Y = S.itens.slice().sort(function ($, aa) { return Math.abs($.y - aa.y) < 20 ? $.x - aa.x : $.y - aa.y; }), Z = {};
var _ = 0; Y.forEach(function ($, aa) { var ba = T[$.id]; Z[$.id] = X.soDesenhos ? (ba && c(ba.s).some(function (ca) { return ca.indexOf('data-titulo-numero="1"') > 0; }) ? ++_ : _) : aa + 1; });
S.itens.forEach(function ($) {
var aa = T[$.id]; if (!aa || !aa.box) return;
var ba = X.numerar === false ? aa : H(aa, Z[$.id]);
var ca = U.x + $.x, da = U.y + $.y, ea = ca - ba.box[0], fa = da - ba.box[1], ga = v(ba, ea, fa);
var ha = X.escalas && /^1\s*:\s*\d+$/.test(String(X.escalas[$.id] || "")) ? ' data-escala="' + String(X.escalas[$.id]).replace(/\s/g, "") + '"' : "";
R.s.push('<g data-bloco="' + $.id.replace(/"/g, "'") + '" data-x="' + f(ca) + '" data-y="' + f(da) + '" data-w="' + f($.w) + '" data-h="' + f($.h) + '"' + ha + '>');
ga.s.forEach(function (ia) { R.s.push(ia); });
R.s.push("</g>");
ga.sg.forEach(function (ia, ja) { R.sg.push(ia); R.sgc[R.sg.length - 1] = ga.sgc[ja]; });
ga.tb.forEach(function (ia) { R.tb.push(ia); });
if (R.caixas && ga.caixas) ga.caixas.forEach(function (ia) { R.caixas.push(ia); });
c(ga.mascaras).forEach(function (ia) { (R.mascaras = R.mascaras || []).push(ia); });
W.push({ id: $.id, x: ca, y: da, w: $.w, h: $.h, fixo: !!$.fixo, tinta: ga.box });
});
return { D: R, colocados: W };
}
function J(R, S, T) { return R.x < S.x + S.w + T - j && R.x + R.w > S.x - T + j && R.y < S.y + S.h + T - j && R.y + R.h > S.y - T + j; }
function K(R, S, T) {
var U = T != null ? T : g, V = { sobrepostos: [], pertoDemais: [], cortados: [] }, W = c(R);
for (var X = 0; X < W.length; X++) {
var Y = W[X], Z = Y.tinta;
if (Z && (Z[0] < S.x - 0.01 || Z[1] < S.y - 0.01 || Z[2] > S.x + S.w + 0.01 || Z[3] > S.y + S.h + 0.01)) V.cortados.push(Y.id);
for (var _ = X + 1; _ < W.length; _++) {
var $ = W[_];
if (J(Y, $, 0)) V.sobrepostos.push(Y.id + " × " + $.id);
else if (J(Y, $, U - 0.01)) V.pertoDemais.push(Y.id + " × " + $.id);
}
}
V.total = V.sobrepostos.length + V.pertoDemais.length + V.cortados.length;
return V;
}
function L(R, S) {
var T = { versao: 1, folhas: R.folhas.map(function (U, V) { return { n: V + 1, itens: U.itens.map(function (W) { return { id: W.id, x: W.x, y: W.y, fixo: !!W.fixo }; }) }; }) };
Object.keys(S || {}).forEach(function (U) { T[U] = S[U]; });
return T;
}
function M(R) {
var S = {};
c(R && R.folhas).forEach(function (T) { c(T.itens).forEach(function (U) { if (U.fixo) S[U.id] = { folha: T.n, x: U.x, y: U.y }; }); });
return S;
}
function N(R, S) {
return c(R).map(function (T) { var U = {}; Object.keys(T).forEach(function (V) { U[V] = T[V]; }); if (S && S[T.id]) U.fixo = S[T.id]; return U; });
}
function O(R, S, T, U, V) {
var W = M(L(T));
c(U).forEach(function (X) { if (X.soltar) delete W[X.id]; else W[X.id] = { folha: X.folha, x: X.x, y: X.y }; });
return C(N(R, W), S, V);
}
function P(R, S, T) { return C(N(R.map(function (U) { var V = {}; Object.keys(U).forEach(function (W) { V[W] = U[W]; }); delete V.fixo; return V; }), {}), S, T); }
var Q = { VERSAO: 1, GAP: g, MARGEM: h, META: i, capturar: r, resto: s, marca: p, recorte: q, caixaDoBloco: o, caixaDaParte: m, deslocarBloco: v, deslocarParte: u,
empacotar: C, escolherFormato: G, avaliar: E, compor: I, conferir: K, layoutDe: L, fixosDe: M, aplicarFixos: N, ajustar: O, reorganizar: P };
a.ArqDiagrama = Q;
if (typeof module !== "undefined" && module.exports) module.exports = Q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
