/*RA:9c78140bd51048a23bb1ae3f20542028:9fe8ecb85e59125a04b704b80fea7ba4*/
(function (a) {
"use strict";
function b(Q, R) { if (a[Q]) return a[Q]; if (typeof require === "function") { try { return require(R); } catch (S) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("BimEdit", "./bimedit.js"); }
function e() { return b("HidNormas", "./hidnormas.js"); }
function f() { return b("HidKit", "./hidkit.js"); }
function g(Q) { return Array.isArray(Q) ? Q : []; }
function h(Q, R) { if (Q === null || Q === undefined || Q === "") return R; var S = Number(Q); return isFinite(S) ? S : R; }
function i(Q) { return Q == null ? Q : JSON.parse(JSON.stringify(Q)); }
var j = 10000;
function k(Q) { return Math.round(Q * j) / j; }
function l(Q) { return Math.floor(Q * j + 1e-6) / j; }
function m(Q) { return (Math.round(Q * 100) / 100).toFixed(2).replace(".", ","); }
var n = 1e-6;
function o(Q, R) { var S = Q.x - R.x, T = Q.z - R.z; return Math.sqrt(S * S + T * T); }
function p(Q) { return Q / 1000 / 2; }
(function () { var Q = b("BimInstRede", "./biminstrede.js"); if (Q && Q.registrar) Q.registrar(); })();
var q = {
folgaBaldrame: 0.05,
baldrameAcima: 0.20,
baldrameAbaixo: 1.50,
esticaLinha: 1.50,
juntarCaixas: 0.60,
fundoCaixa: 0.10,
esperaSaida: 0.60,
folgaTampa: 0.10,
aprofundaMax: 0.10,
folgaTubo: 0.03,
tolPiso: 0.10
};
function r(Q, R) { return Q && Q[R] != null && isFinite(Number(Q[R])) ? Number(Q[R]) : q[R]; }
function s(Q) {
var R = g(Q).map(function (U) { return { x: h(U.x, 0), z: h(U.z, 0) }; }), S = [0];
for (var T = 1; T < R.length; T++) S.push(S[T - 1] + o(R[T - 1], R[T]));
return { P: R, s: S, L: S[S.length - 1] };
}
function t(Q, R) {
for (var S = 1; S < Q.P.length; S++) if (R <= Q.s[S] + n) { var T = Q.P[S - 1], U = Q.P[S], V = Q.s[S] - Q.s[S - 1] || 1, W = (R - Q.s[S - 1]) / V; return { x: k(T.x + (U.x - T.x) * W), z: k(T.z + (U.z - T.z) * W), seg: S - 1 }; }
var X = Q.P[Q.P.length - 1]; return { x: X.x, z: X.z, seg: Q.P.length - 2 };
}
function u(Q, R, S) {
var T = null, U = null;
for (var V = 1; V < Q.P.length; V++) {
var W = Q.P[V - 1], X = Q.P[V], Y = X.x - W.x, Z = X.z - W.z, _ = Y * Y + Z * Z, $ = _ > 0 ? ((R.x - W.x) * Y + (R.z - W.z) * Z) / _ : 0;
$ = Math.max(0, Math.min(1, $));
var aa = { x: W.x + Y * $, z: W.z + Z * $ }, ba = o(R, aa);
if (!T || ba < T.d - n) T = { d: ba, s: Q.s[V - 1] + $ * Math.sqrt(_), x: aa.x, z: aa.z };
if (S && (!U || ba < U.d - n) && S(R, aa)) U = { d: ba, s: Q.s[V - 1] + $ * Math.sqrt(_), x: aa.x, z: aa.z };
}
return U || T;
}
function v(Q, R, S) {
var T = R.x - Q.x, U = R.z - Q.z, V = Math.sqrt(T * T + U * U); if (!(V > n) || !(S > 0)) return null;
return { cx: (Q.x + R.x) / 2, cz: (Q.z + R.z) / 2, ux: T / V, uz: U / V, hl: V / 2, hw: S / 2 };
}
function w(Q, R) {
if (R && R.cotaTerreno != null && isFinite(Number(R.cotaTerreno))) return { y: Number(R.cotaTerreno), origem: "informado" };
var S = g(Q.caixas).filter(function (T) { return T && T.tipo === "parede"; }).map(function (T) { return T.cy - h(T.altura, 0) / 2; });
if (S.length) return { y: k(Math.min.apply(null, S)), origem: "base das paredes do térreo" };
return null;
}
function x(Q, R) {
R = R || {};
var S = w(Q, R), T = [];
if (!S) return { lista: [], origem: null, terreno: null };
function U(W) { return !!(W.faseDemolida && String(W.faseDemolida) !== "Nenhum"); }
g(Q.caixas).forEach(function (W) {
if (!W || W.tipo !== "viga" || U(W)) return;
var X = h(W.altura, 0), Y = W.cy + X / 2;
if (Y > S.y + r(R, "baldrameAcima") + n || Y < S.y - r(R, "baldrameAbaixo") - n) return;
var Z = Math.cos(h(W.rotY, 0)), _ = Math.sin(h(W.rotY, 0)), $ = h(W.comprimento, 0) / 2;
var aa = v({ x: W.cx - $ * Z, z: W.cz + $ * _ }, { x: W.cx + $ * Z, z: W.cz - $ * _ }, h(W.espessura, 0));
if (aa) { aa.id = W.id; aa.yBase = k(Y - X); aa.yTopo = k(Y); aa.largura = h(W.espessura, 0); T.push(aa); }
});
if (T.length) return { lista: T, origem: "modelo", terreno: S };
var V = R.baldrame;
if (V && h(V.altura, 0) > 0 && h(V.largura, 0) > 0 && isFinite(h(V.topo, NaN))) {
g(Q.caixas).forEach(function (W) {
if (!W || W.tipo !== "parede" || U(W) || Math.abs(W.cy - h(W.altura, 0) / 2 - S.y) > r(R, "baldrameAcima")) return;
var X = Math.cos(h(W.rotY, 0)), Y = Math.sin(h(W.rotY, 0)), Z = h(W.comprimento, 0) / 2, _ = S.y + h(V.topo, 0);
var $ = v({ x: W.cx - Z * X, z: W.cz + Z * Y }, { x: W.cx + Z * X, z: W.cz - Z * Y }, h(V.largura, 0));
if ($) { $.id = "baldrame:" + W.id; $.virtual = true; $.yBase = k(_ - h(V.altura, 0)); $.yTopo = k(_); $.largura = h(V.largura, 0); T.push($); }
});
return { lista: T, origem: "parametro", terreno: S };
}
return { lista: [], origem: null, terreno: S };
}
function y(Q, R, S, T) {
var U = [];
g(T).forEach(function (V) {
function W(ha) { var ia = ha.x - V.cx, ja = ha.z - V.cz; return { u: ia * V.ux + ja * V.uz, v: -ia * V.uz + ja * V.ux }; }
var X = W(Q), Y = W(R), Z = Y.u - X.u, _ = Y.v - X.v, $ = 0, aa = 1, ba = V.hl + S, ca = V.hw + S;
function da(ha, ia) { if (Math.abs(ha) < n) return ia >= -n; var ja = ia / ha; if (ha < 0) { if (ja > aa) return false; if (ja > $) $ = ja; } else { if (ja < $) return false; if (ja < aa) aa = ja; } return true; }
if (!da(-Z, X.u + ba) || !da(Z, ba - X.u) || !da(-_, X.v + ca) || !da(_, ca - X.v) || !(aa - $ > n)) return;
var ea = Q.y >= R.y ? $ : aa, fa = Q.y + (R.y - Q.y) * ea;
var ga = Math.abs(X.v) > V.hw - n && Math.abs(Y.v) > V.hw - n && (X.v > 0) !== (Y.v > 0);
U.push({ b: V, t: ea, ponto: { x: k(Q.x + (R.x - Q.x) * ea), y: k(fa), z: k(Q.z + (R.z - Q.z) * ea) }, y: fa, faixa: [$, aa], atravessa: ga });
});
return U;
}
function z(Q) {
var R = f(), S = R ? R.achatar(Q) : g(Q), T = {};
S.forEach(function (U, V) { if (U && U.op === "apagar" && U.id != null) T[U.id] = V; });
return S.filter(function (U, V) { return U && U.op !== "apagar" && !(U.id != null && T[U.id] > V); });
}
function A(Q, R, S, T, U, V) {
var W = c(), X = W.rede(Q, R), Y = {}, Z = {};
z(S).forEach(function (_) { if (_.id == null) return; if (_.op === "trecho" || _.op === "peca") Z[_.id] = _.rede != null ? 1 : 0; else if (_.rede != null) Z[_.id] = 1; });
g(Q.instalacoes && Q.instalacoes.trechos).forEach(function (_) { Y[_.id] = _; });
return g(X.continuacoes).filter(function (_) {
var $ = Y[_.trecho]; if (!$ || $.sistema !== "esgoto" || Z[$.id] || Z[String($.id).replace(/b$/, "")]) return false;
return _.y <= U.y + r(V, "tolPiso");
}).map(function (_) { var $ = Y[_.trecho]; return { trecho: $.id, ponta: _.ponta, x: _.x, y: _.y, z: _.z, dn: $.dn }; });
}
function B(Q, R, S, T) {
Q = Q || {}; T = T || {};
var U = b("HidCI", "./hidcigeo.js"), V = U && U.ficha ? U.ficha() : null, W = b("HidGeo", "./biminstgeo.js");
var X = U && U.TIPOS && U.TIPOS[Q.tipoCaixa || T.tipoCaixa] ? (Q.tipoCaixa || T.tipoCaixa) : "alvenaria", Y = (Q.tampa || T.tampa) === "ferro" ? "ferro" : "concreto", Z = X === "pvc300";
var _ = !Z && U && U.escolher ? U.escolher(X, 0, Y) : null, $ = _ && _.desenho ? h(_.desenho.tampa_m, 0) : 0;
if (!W) return Infinity;
if (!Z) return S - $ - r(Q, "folgaTampa") - W.cotasConexao("pvc_esgoto", "luva", R).od * 0.0005;
if (!V) return Infinity;
return S - (V.corpo.alt + V.tampa.alt) * 0.001 + (V.corpo.alt - U.FORMA.colarinho) * 0.001 - W.cotasConexao("pvc_esgoto", "luva", R).od * 0.0005;
}
var C = Math.cos(10 * Math.PI / 180);
function D(Q, R, S, T, U, V, W) {
var X = { desce: 0, ids: [] };
g(Q).forEach(function (Y) {
var Z = o(Y.p1, Y.p2); if (!(Z > n)) return;
var _ = Y.p2.x - Y.p1.x, $ = Y.p2.z - Y.p1.z;
g(U.instalacoes && U.instalacoes.trechos).forEach(function (aa) {
if (!aa.p1 || !aa.p2 || aa.id === R.trecho || aa.rede === V || aa.sistema === "eletrica") return;
var ba = aa.p2.x - aa.p1.x, ca = aa.p2.z - aa.p1.z, da = o(aa.p1, aa.p2), ea = _ * ca - $ * ba; if (da < n || Math.abs(aa.p2.y - aa.p1.y) > da) return;
if (Math.abs(ea) < 0.17 * Z * da) return;
var fa = p(T) + p(h(aa.dn, T)), ga = aa.p1.x - Y.p1.x, ha = aa.p1.z - Y.p1.z, ia = (ga * ca - ha * ba) / ea, ja = (ga * $ - ha * _) / ea;
if (ia * Z < -fa || (ia - 1) * Z > fa || ja * da < -fa || (ja - 1) * da > fa) return;
var ka = { x: Y.p1.x + _ * ia, z: Y.p1.z + $ * ia }; if (o(ka, R) < fa || o(ka, S) < fa) return;
if ([aa.p1, aa.p2].some(function (oa) { return [Y.p1, Y.p2].some(function (pa) { return o(oa, pa) < N() && Math.abs(h(oa.y, 0) - h(pa.y, 0)) < N(); }); })) return;
var la = aa.p1.y + (aa.p2.y - aa.p1.y) * Math.max(0, Math.min(1, ja)), ma = Y.p1.y + (Y.p2.y - Y.p1.y) * Math.max(0, Math.min(1, ia)), na = fa + W;
if (ma >= la + na - n || ma <= la - na + n) return;
if (X.ids.indexOf(aa.id) < 0) X.ids.push(aa.id);
X.desce = Math.max(X.desce, ma - (la - na));
});
});
return X;
}
function E(Q, R, S, T, U, V, W, X) {
var Y = b("HidEncaixe", "./hidencaixe.js"), Z = b("HidGeo", "./biminstgeo.js"); if (!Y || !Y.deficits || !Z || !(V > n)) return 0;
var _ = g(X.instalacoes && X.instalacoes.trechos).filter(function (fa) { return fa.id === Q.trecho; })[0], $ = { x: Q.x, y: S, z: Q.z }, aa = { x: Q.x, y: S - T, z: Q.z };
var ba = _ ? (Q.ponta === "p1" ? _.p2 : _.p1) : null; if (!ba || o(ba, Q) < n) return 0;
function ca(fa, ga, ha) { return { op: "trecho", id: fa, sistema: "esgoto", material: "pvc_esgoto", dn: W, p1: { x: ga.x, y: ga.y, z: ga.z }, p2: { x: ha.x, y: ha.y, z: ha.z } }; }
var da = { x: (ba.x - Q.x) / o(ba, Q), z: (ba.z - Q.z) / o(ba, Q) }, ea = null;
try { ea = Y.deficits([ca("a", { x: Q.x + da.x, y: S + U, z: Q.z + da.z }, $), ca("v", $, aa), ca("b", aa, { x: R.x, y: aa.y - U * V, z: R.z })], { BimInst: c(), HidGeo: Z }); } catch (fa) { ea = null; }
return ea && ea.v > 0 ? ea.v + 0.002 : 0;
}
function F(Q, R, S, T, U, V, W) {
var X = g(U.instalacoes && U.instalacoes.trechos), Y = X.filter(function (la) { return la.id === Q.trecho; })[0];
if (!Y || Y.sistema !== "esgoto" || Number(Y.dn) !== Number(T) || (Y.material && Y.material !== "pvc_esgoto")) return null;
var Z = Q.ponta === "p1" ? Y.p2 : Y.p1, _ = Q.ponta === "p1" ? Y.p1 : Y.p2, $ = o(Z, _), aa = o(_, R);
if (!($ > n) || !(aa > n)) return null;
var ba = (_.x - Z.x) / $, ca = (_.z - Z.z) / $, da = (R.x - _.x) / aa, ea = (R.z - _.z) / aa;
if (ba * da + ca * ea < C) return null;
if (!G(Math.atan2(R.z - Z.z, R.x - Z.x))) return null;
var fa = X.some(function (la) { return la.id !== Y.id && [la.p1, la.p2].some(function (ma) { var na = ((ma.x - Z.x) * ba + (ma.z - Z.z) * ca); return na > 0.01 && na < $ - 0.01 && Math.abs((ma.x - Z.x) * ca - (ma.z - Z.z) * ba) < 0.01 && Math.abs(h(ma.y, 0) - (Z.y + (_.y - Z.y) * na / $)) < 0.02; }); });
var ga = null;
if (fa) {
if (Math.abs(ba * ea - ca * da) * aa > 0.005) return null;
ga = l(h(Z.y, 0) + (h(_.y, 0) - h(Z.y, 0)) * ($ + aa) / $);
if (ga > S + 1e-4 || S - ga > 0.10) return null;
S = ga;
}
var ha = c().declMinDn("esgoto", T) / 100, ia = $ + aa;
if ((h(Z.y, 0) - S + 1.0001e-4) / ia < ha - n) return null;
var ja = z(V).filter(function (la) { return la.op === "trecho" && la.id === Y.id; }).pop(); if (!ja || ja.redeParte === "espera") return null;
var ka = i(ja); delete ka.continua;
ka.p1 = { x: Z.x, y: Z.y, z: Z.z }; ka.p2 = { x: R.x, y: S, z: R.z };
ka.rede = W; ka.redeParte = "espera"; ka.esperaOriginal = i(ja);
return ka;
}
function G(Q) { var R = Math.abs(Q * 180 / Math.PI) % 45; return Math.min(R, 45 - R) <= 0.6; }
var H = 0.15, I = 0.10;
function J(Q, R, S, T, U, V, W, X, Y) {
var Z = g(U.instalacoes && U.instalacoes.trechos), _ = Z.filter(function (Ea) { return Ea.id === Q.trecho; })[0];
if (!_ || _.sistema !== "esgoto" || Number(_.dn) !== Number(T) || (_.material && _.material !== "pvc_esgoto")) return null;
var $ = Q.ponta === "p1" ? _.p2 : _.p1, aa = Q.ponta === "p1" ? _.p1 : _.p2, ba = o($, aa), ca = o(aa, R);
if (!(ba > n) || !(ca > n) || Math.abs($.y - aa.y) >= ba) return null;
var da = (aa.x - $.x) / ba, ea = (aa.z - $.z) / ba, fa = (R.x - aa.x) / ca, ga = (R.z - aa.z) / ca;
var ha = da * fa + ea * ga; if (Math.abs(ha) > 0.1 && !(ha < 0 && -ha * ca <= Y)) return null;
var ia = b("HidGeo", "./biminstgeo.js"), ja = 0;
try { ja = ia && ia.faceProduto ? (ia.faceProduto("pvc_esgoto", "joelho45", T, "luva", 45) || 0) + (ia.faceProduto("pvc_esgoto", "joelho45", T, "bolsa", 45) || 0) + 0.005 : 0; } catch (Ea) { ja = 0; }
var ka = ba, la = R, ma = (R.x - $.x) * da + (R.z - $.z) * ea, na = { x: $.x + da * ma, y: $.y + (aa.y - $.y) * ma / ba, z: $.z + ea * ma }, oa = o(na, R);
var pa = ma > n && oa > n ? Math.min(H, ma - I, oa / 2) : 0;
if (pa > 0 && pa * Math.SQRT2 >= ja) { fa = (R.x - na.x) / oa; ga = (R.z - na.z) / oa; aa = na; ca = oa; ba = ma; }
else {
var qa = (R.x - aa.x) * (-ea) + (R.z - aa.z) * da, ra = qa < 0 ? -1 : 1, sa = (R.x - aa.x) * da + (R.z - aa.z) * ea;
var ta = h(T, 100) / 2000 * 1.15 + 0.02;
var ua = Math.abs(sa) + ta - Y, va = I;
if (Y > 0 && sa < 0 && ua > 0 && ba - ua > I) { try { va = Math.min(I, ia.faceProduto("pvc_esgoto", "joelho45", T, "bolsa", 45) + 0.005); } catch (Ea) { va = I; } ua += 0.001; aa = { x: aa.x - da * ua, y: aa.y + ($.y - aa.y) * ua / ba, z: aa.z - ea * ua }; ba -= ua; sa += ua; }
if (!(Y > 0) || Math.abs(sa) < 1e-3 || Math.abs(sa) + ta > Y) return null;
fa = -ea * ra; ga = da * ra; ca = Math.abs(qa); la = { x: k(aa.x + fa * ca), z: k(aa.z + ga * ca) };
pa = Math.min(H, ba - va, ca / 2); if (!(pa * Math.SQRT2 >= ja) || pa <= 0) return null;
}
var wa = Z.some(function (Ea) { return Ea.id !== _.id && (Ea.sistema === "esgoto" || Ea.sistema === "ventilacao") && [Ea.p1, Ea.p2].some(function (Fa) { var Ga = ((Fa.x - $.x) * da + (Fa.z - $.z) * ea); return Ga > ba - pa - 0.05 && Ga < Math.max(ba, ka) - 0.01 && Math.abs((Fa.x - $.x) * ea - (Fa.z - $.z) * da) < 0.05 && Math.abs(Fa.y - ($.y + (aa.y - $.y) * Ga / ba)) < 0.1; }); });
if (wa) return null;
var xa = z(V).filter(function (Ea) { return Ea.op === "trecho" && Ea.id === _.id; }).pop(); if (!xa || xa.redeParte === "espera") return null;
var ya = c().declMinDn("esgoto", T) / 100;
var za = aa.y + ($.y - aa.y) * pa / ba, Aa = { x: k(aa.x - da * pa), y: $.y >= aa.y ? l(za) : Math.ceil(za * 1e4 - 1e-6) / 1e4, z: k(aa.z - ea * pa) };
var Ba = { x: k(aa.x + fa * pa), y: l(Aa.y - ya * pa * Math.SQRT2), z: k(aa.z + ga * pa) };
S = Math.min(S, l(Ba.y - ya * (ca - pa)));
var Ca = i(xa); delete Ca.continua;
if (Q.ponta === "p1") Ca.p1 = Aa; else Ca.p2 = Aa;
Ca.rede = W; Ca.redeParte = "espera"; Ca.esperaOriginal = i(xa);
var Da = [Ca, { op: "trecho", id: X + "d", sistema: "esgoto", material: "pvc_esgoto", dn: T, p1: Aa, p2: Ba, rede: W, redeParte: "ramal" },
{ op: "trecho", id: X, sistema: "esgoto", material: "pvc_esgoto", dn: T, p1: { x: Ba.x, y: Ba.y, z: Ba.z }, p2: { x: la.x, y: S, z: la.z }, rede: W, redeParte: "ramal" }];
Da.yFim = S; return Da;
}
function K(Q, R, S, T, U, V, W, X) {
var Y = g(U.instalacoes && U.instalacoes.trechos), Z = Y.filter(function (xa) { return xa.id === Q.trecho; })[0];
if (!Z || Z.sistema !== "esgoto" || Number(Z.dn) !== Number(T) || (Z.material && Z.material !== "pvc_esgoto")) return null;
var _ = Q.ponta === "p1" ? Z.p2 : Z.p1, $ = Q.ponta === "p1" ? Z.p1 : Z.p2, aa = o(_, $);
if (!(aa > n) || Math.abs(_.y - $.y) >= aa) return null;
var ba = ($.x - _.x) / aa, ca = ($.z - _.z) / aa;
if (!G(Math.atan2(ca, ba))) return null;
var da = R.x - $.x, ea = R.z - $.z, fa = da * ba + ea * ca, ga = da * (-ca) + ea * ba, ha = Math.abs(ga), ia = ga < 0 ? -1 : 1;
if (X > n && fa < ha + 0.15 && ha > Math.abs(fa)) { var ja = -ca * ia, ka = ba * ia; ba = ja; ca = ka; fa = da * ba + ea * ca; ga = da * (-ca) + ea * ba; ha = Math.abs(ga); ia = ga < 0 ? -1 : 1; }
if (ha < 0.01 || fa < ha + 0.15) return null;
var la = c().declMinDn("esgoto", T) / 100, ma = -ca * ia, na = ba * ia;
var oa = { x: k($.x + ba * ha + ma * ha), z: k($.z + ca * ha + na * ha) }, pa = ha * Math.SQRT2, qa = o(oa, R);
var ra = X > n ? l($.y - X) : $.y, sa = l(ra - la * pa), ta = Math.min(S, l(sa - la * qa));
var ua = { op: "trecho", id: W + "d", sistema: "esgoto", material: "pvc_esgoto", dn: T, p1: { x: $.x, y: ra, z: $.z }, p2: { x: oa.x, y: sa, z: oa.z }, rede: V, redeParte: "ramal" };
var va = { op: "trecho", id: W, sistema: "esgoto", material: "pvc_esgoto", dn: T, p1: { x: oa.x, y: sa, z: oa.z }, p2: { x: R.x, y: ta, z: R.z }, rede: V, redeParte: "ramal" };
var wa = [ua, va]; wa.yFim = ta; return wa;
}
function L(Q, R) {
var S = { entradas: 0, dns: [], desvio: 0 }, T = [], U = N();
g(Q).forEach(function (V) {
if (V.op !== "trecho" || !V.p1 || !V.p2) return;
var W = o(V.p2, R) <= U, X = o(V.p1, R) <= U; if (W === X) return;
if (W) S.entradas++;
S.dns.push(h(V.dn, 0)); T.push(Math.atan2(V.p2.z - V.p1.z, V.p2.x - V.p1.x) * 180 / Math.PI);
});
T.slice(1).forEach(function (V) { var W = Math.abs(V - T[0]) % 90; S.desvio = Math.max(S.desvio, Math.min(W, 90 - W)); });
return S;
}
function M(Q) {
var R = Q.parametros || {}, S = g(Q.cotas), T = Q.tampaY, U = Q.dn, V = Q.tipoCaixa, W = { naoTigre: null };
var X = S.length ? Math.min.apply(null, S) : T, Y = S.length ? Math.max.apply(null, S) : T, Z = k(T - X + p(U) + r(R, "fundoCaixa"));
var _ = b("HidCI", "./hidcigeo.js");
if (V === "tigre") {
var $ = Q.tubos || { entradas: 0, dns: [], desvio: 0 }; W.naoTigre = _.porqueNaoTigre({ entradas: $.entradas, dns: $.dns, prof: Z, desnivel: S.length ? Y - X : 0, desvio: $.desvio });
if (W.naoTigre) V = "alvenaria";
}
var aa = (V === "pvc300" || V === "tigre") && _ && _.ficha ? _.ficha(V) : null, ba = b("HidGeo", "./biminstgeo.js");
if (aa && ba) {
var ca = ba.cotasConexao("pvc_esgoto", "luva", U).od * 0.001, da = (aa.corpo.alt - _.FORMA.colarinho) * 0.001, ea = Y - X;
var fa = ea + ca <= da ? (da - ea) / 2 : ca / 2 + _.FORMA.chanfroFundo * 0.001;
Z = k(T - X + fa);
Z = Math.max(Z, k((aa.corpo.alt + aa.tampa.alt) * 0.001));
}
W.tipoCaixa = V; W.prof = Z; return W;
}
function N() { return 0.01; }
function O(Q) {
Q = Q || {};
var R = Q.estado || {}, S = g(Q.ops), T = Q.parametros || {}, U = c();
var V = { ok: false, ops: [], caixas: [], coletor: [], ramais: [], interferencias: [], baldrames: [], avisos: [], pendencias: [], decisoes: [], normas: [] };
function W(ub, vb, wb, xb) { V.pendencias.push({ chave: ub, motivo: vb, texto: vb, elementos: g(wb), acao: xb || null }); }
function X(ub, vb, wb) { V.avisos.push({ texto: ub, elementos: g(vb), acao: wb || null }); }
function Y(ub, vb) { V.decisoes.push({ id: ub, texto: vb }); }
var Z = g(R.hidRedes).filter(function (ub) { return String(ub.id) === String(Q.rede); })[0];
if (!Z) { W("rede.linha", "a linha da rede " + Q.rede + " não está no modelo"); return V; }
var _ = String(Z.id), $ = T.baldrameModo || Z.baldrame || "por_baixo";
var aa = { anotar: 0, acessorio: 0, trecho: 1, peca: 2 }, ba = [];
z(S).forEach(function (ub) { if (ub.rede === _ && ub.id != null && aa[ub.op] != null) ba.push(ub); });
ba.sort(function (ub, vb) { return aa[ub.op] - aa[vb.op]; });
var ca = {}; z(S).forEach(function (ub) { if (ub.op === "trecho" && ub.id != null) ca[ub.id] = ub; });
var da = [];
ba.forEach(function (ub) {
if (ub.op === "trecho" && ub.redeParte === "espera" && ub.esperaOriginal) {
if (ca[ub.id] === ub) da.push(i(ub.esperaOriginal));
return;
}
da.push({ op: ub.op === "anotar" ? "desanotar" : "apagar", id: ub.id, rede: _, redeParte: "limpar" });
});
var ea = S.concat(da), fa = d().aplicar(ea), ga = e().contexto();
var ha = i(T); if (Z.cotaTerreno != null) ha.cotaTerreno = Z.cotaTerreno;
var ia = w(fa, ha);
if (!ia) { W("rede.terreno", "sem paredes no modelo nem cota do terreno informada: a profundidade das caixas não tem referência"); return V; }
var ja = s(Z.pontos);
if (!(ja.L > r(T, "juntarCaixas"))) { W("rede.linha", "linha da rede curta demais (" + m(ja.L) + " m)", [_]); return V; }
var ka = x(fa, ha); V.baldrames = ka.lista.map(function (ub) { return { id: ub.id, virtual: !!ub.virtual, yBase: ub.yBase, yTopo: ub.yTopo }; });
if (!ka.lista.length) W("rede.baldrame", "nenhuma viga baldrame no modelo nem parâmetro (altura, largura e topo): a travessia do tubo não foi verificada", [_], { tipo: "parametro", campo: "baldrame" });
var la = A(fa, Q.avaliarFam, ea, _, ia, T);
if (!la.length) W("rede.esperas", "nenhuma espera de esgoto chegou à linha (ligue os ambientes antes: \"Ligar ambiente\")", [_], { tipo: "ligarAmbiente" });
var ma = h(ga.consulta("es8160.coletor_dn_min", null, "valor", "rede: DN mínimo do coletor predial").valor, null);
if (ma == null) W("es8160.coletor_dn_min", "DN mínimo do coletor sem tabela: usado o maior DN que chega", [_]);
var na = b("HidImplantacao", "./hidimplantacao.js");
if (na && na.assinaturaLinha && Z.autoSig != null && Z.autoSig === na.assinaturaLinha(Z.pontos) && !Z.lateral) (function () {
var ub = ja.P.map(function (xb) { return { x: xb.x, z: xb.z }; }), vb = na && na.lote ? na.lote(R) : null, wb = false;
[[ub.length - 2, ub.length - 1], [1, 0]].forEach(function (xb) {
var yb = ub[xb[0]], zb = ub[xb[1]], Ab = o(yb, zb); if (!(Ab > n)) return;
var Bb = (zb.x - yb.x) / Ab, Cb = (zb.z - yb.z) / Ab, Db = 0;
la.forEach(function (Fb) {
var Gb = u(ja, Fb); if (Math.abs(Gb.x - zb.x) > n || Math.abs(Gb.z - zb.z) > n) return;
var Hb = (Fb.x - zb.x) * Bb + (Fb.z - zb.z) * Cb; if (Hb > Db && Hb <= r(T, "esticaLinha")) Db = Hb;
});
if (!(Db > n)) return;
var Eb = { x: k(zb.x + Bb * Db), z: k(zb.z + Cb * Db) };
if (na && (na._int.cruzaDentro(R, zb, Eb, {}) || (vb && !na._int.dentroPoli(Eb, vb.contorno)))) return;
ub[xb[1]] = Eb; wb = true;
});
if (wb) ja = s(ub);
})();
var oa = [];
function pa(ub, vb) { var wb = t(ja, ub); var xb = { s: ub, x: wb.x, z: wb.z, tipo: vb, esperas: [] }; oa.push(xb); return xb; }
for (var qa = 1; qa < ja.P.length - 1; qa++) pa(ja.s[qa], "mudanca");
pa(ja.L, "saida");
var ra = na && !Z.lateral ? function (ub, vb) { return !na._int.cruzaDentro(R, ub, vb, {}); } : null;
la.forEach(function (ub) { var vb = u(ja, ub, ra); ub.proj = vb; var wb = pa(vb.s, "juncao"); wb.esperas.push(ub); });
var sa = { saida: 0, mudanca: 1, juncao: 2, intermediaria: 3 };
oa.sort(function (ub, vb) { return ub.s - vb.s || sa[ub.tipo] - sa[vb.tipo]; });
var ta = [];
oa.forEach(function (ub) {
var vb = ta[ta.length - 1];
if (vb && ub.s - (vb.s0 != null ? vb.s0 : vb.s) < r(T, "juntarCaixas")) {
if (ub.tipo === "saida" && vb.tipo === "juncao" && !ja.s.some(function (wb, xb) { return xb > 0 && xb < ja.P.length - 1 && wb > vb.s + n && wb < ub.s - n; })) { vb.tipo = "saida"; vb.esperas = vb.esperas.concat(ub.esperas); return; }
if (ub.tipo === "juncao" && vb.tipo === "juncao" && vb.esperas.length && ub.esperas.length && !ja.s.some(function (wb) { return wb > vb.s + n && wb < ub.s - n; })) { if (vb.s0 == null) vb.s0 = vb.s; vb.s = ub.s; vb.x = ub.x; vb.z = ub.z; }
if (sa[ub.tipo] < sa[vb.tipo]) { vb.tipo = ub.tipo; vb.s = ub.s; vb.x = ub.x; vb.z = ub.z; } vb.esperas = vb.esperas.concat(ub.esperas); return; }
ta.push(ub);
});
var ua = -1; ta.forEach(function (ub, vb) { if (ua < 0 && ub.esperas.length) ua = vb; });
if (ua < 0) ua = ta.length - 1;
ta = ta.slice(ua);
var va = h(ga.consulta("es8160.inspecao", { parametro: "entre_dispositivos_max" }, "valor", "rede: distância entre caixas").valor, null);
if (va == null) W("es8160.inspecao", "distância máxima entre dispositivos de inspeção sem tabela: nenhuma caixa intercalada", [_]);
var wa = [ta[0]];
for (var xa = 1; xa < ta.length; xa++) {
var ya = wa[wa.length - 1], za = ta[xa], Aa = za.s - ya.s;
if (va != null && Aa > va + n) { var Ba = Math.ceil(Aa / va); for (var Ca = 1; Ca < Ba; Ca++) { var Da = ya.s + Aa * Ca / Ba, Ea = t(ja, Da); wa.push({ s: Da, x: Ea.x, z: Ea.z, tipo: "intermediaria", esperas: [] }); } }
wa.push(za);
}
var Fa = [], Ga = 0, Ha = 0, Ia = 0, Ja = function (ub) { return p(ub); };
function Ka(ub, vb) { return ub.b.yBase - r(T, "folgaBaldrame") - Ja(vb); }
function La(ub, vb, wb) {
var xb = (U.MATERIAIS.pvc_esgoto.dns || []).filter(function (yb) { return yb > wb; })[0] || null;
V.interferencias.push({ viga: ub.b.id, virtual: !!ub.b.virtual, trecho: vb, ponto: ub.ponto, dn: wb, camisa: xb });
Fa.push({ op: "anotar", id: _ + "-furo" + (++Ia), x: ub.ponto.x, y: k(ub.b.yTopo + r(T, "folgaBaldrame")), z: ub.ponto.z, texto: "Furo em viga baldrame " + ub.b.id + ": tubo DN " + wb + " com tubo-camisa" + (xb ? " DN " + xb : "") + " — verificar com o projeto estrutural", rede: _, redeParte: "furo" });
X("furo em viga: verificar com o projeto estrutural — " + vb + " atravessa a viga " + ub.b.id + " em (" + m(ub.ponto.x) + "; " + m(ub.ponto.z) + ") com tubo-camisa" + (xb ? " DN " + xb : ""), [vb, ub.b.id], { tipo: "parametro", campo: "baldrame", valor: "por_baixo" });
}
var Ma = wa.map(function () { return { entradas: [], saida: null }; });
var Na = b("HidNivel", "./hidnivel.js");
wa.forEach(function (ub) {
var vb = Na ? Na.em(fa, ub, ia.y, T) : { y: ia.y, fonte: "referencia", origem: ia.origem };
ub.yT = vb.y; ub.nivel = vb;
if (vb.aviso) X(vb.aviso, [], { tipo: "parametro", campo: "pisoAcabado" });
});
var Oa = b("HidCI", "./hidcigeo.js"), Pa = Oa && Oa.ficha ? Oa.ficha() : null, Qa = b("HidGeo", "./biminstgeo.js");
var Ra = Oa && Oa.TIPOS && Oa.TIPOS[T.tipoCaixa || Z.tipoCaixa] ? (T.tipoCaixa || Z.tipoCaixa) : "alvenaria", Sa = (T.tampa || Z.tampa) === "ferro" ? "ferro" : "concreto", Ta = Ra === "pvc300";
var Ua = !Ta && Oa && Oa.escolher ? Oa.escolher(Ra, 0, Sa) : null, Va = Ua && Ua.desenho ? h(Ua.desenho.tampa_m, 0) : 0;
function Wa(ub, vb) { return B(T, ub, vb, Z); }
var Xa = {};
function Ya(ub, vb, wb, xb, yb, zb, Ab) {
var Bb = E(ub, vb, wb, xb, yb, zb, Ab, fa); if (!(Bb > 0)) return xb;
if (Bb > r(T, "aprofundaMax") + n) {
if (!Xa[ub.trecho]) X("a queda de " + m(xb) + " m na espera " + ub.trecho + " não comporta as duas curvas longas DN " + Ab + " (faltam " + m(Bb) + " m): troque por joelho 90° ou aprofunde o ramal", [ub.trecho], { tipo: "ajustar", ids: [ub.trecho] });
Xa[ub.trecho] = 1; return xb;
}
Y("rede.caixas.cota", "A queda do ramal da espera " + ub.trecho + " foi de " + m(xb) + " para " + m(xb + Bb) + " m para caber entre os dois joelhos DN " + Ab + ".");
return xb + Bb;
}
wa.forEach(function (ub, vb) {
ub.id = _ + "-ci" + (vb + 1);
ub.esperas.forEach(function (wb) {
var xb = h(wb.dn, 0) || U.MATERIAIS.pvc_esgoto.dn, yb = U.declMinDn("esgoto", xb) / 100, zb = { x: ub.x, z: ub.z }, Ab = o(wb, zb), Bb = wb.y;
var Cb = y({ x: wb.x, y: Bb, z: wb.z }, { x: ub.x, y: Bb - yb * Ab, z: ub.z }, Ja(xb), ka.lista);
var Db = 0;
Cb.forEach(function (Rb) { var Sb = Bb - yb * Ab * Rb.t; if ($ === "por_baixo" && Sb > Ka(Rb, xb) + n) Db = Math.max(Db, Sb - Ka(Rb, xb)); });
var Eb = Db, Fb = Wa(xb, ub.yT), Gb = l(Bb - Db - yb * Ab) > Fb + n ? l(Bb - Db - yb * Ab) - Fb : 0;
if (Gb > n) { Db += Gb; Y("rede.caixas.cota", "Ramal da espera " + wb.trecho + " desce " + m(Gb) + " m na espera para entrar no CORPO da caixa de inspeção " + ub.id + " (a caixa do fabricante não fica mais rasa que corpo + tampa)."); }
if (Db > n) Db = Ya(wb, ub, Bb, Db, yb, Ab, xb);
var Hb = _ + "-r" + (++Ga), Ib = l(Bb - Db), Jb = l(Ib - yb * Ab);
var Kb = Db > n ? null : F(wb, ub, Jb, xb, fa, ea, _);
var Lb = !Kb && Db <= n ? (J(wb, ub, Jb, xb, fa, ea, _, Hb, Ta ? 0.15 : 0.30) || K(wb, ub, Jb, xb, fa, _, Hb)) : null;
for (var Mb = 0; Mb < 4; Mb++) {
var Nb = D(Kb ? [{ p1: { x: wb.x, y: Bb, z: wb.z }, p2: Kb.p2 }] : Lb ? Lb : [{ p1: { x: wb.x, y: Ib, z: wb.z }, p2: { x: ub.x, y: Jb, z: ub.z } }], wb, ub, xb, fa, _, r(T, "folgaTubo")); if (!(Nb.desce > n)) break;
Db = Ya(wb, ub, Bb, Db + Nb.desce, yb, Ab, xb); Ib = l(Bb - Db); Jb = l(Ib - yb * Ab);
Kb = null; Lb = K(wb, ub, Jb, xb, fa, _, Hb, Db);
Y("rede.ramal.cruzamento", "Ramal da espera " + wb.trecho + " desce " + m(Db) + " m na espera para passar por baixo de " + Nb.ids.join(", ") + ".");
}
var Ob = b("HidPrumadas", "./hidprumadas.js"), Pb = h(Ob && Ob.K && Ob.K.quedaMin_m, 0);
if (Db > n) {
var Qb = { op: "trecho", id: Hb + "v", sistema: "esgoto", material: "pvc_esgoto", dn: xb, p1: { x: wb.x, y: Bb, z: wb.z }, p2: { x: wb.x, y: Ib, z: wb.z }, rede: _, redeParte: "ramal" };
if (Db < Pb - n) Qb.aplicacao = "ramal";
Fa.push(Qb);
}
if (Kb) { Hb = Kb.id; Jb = Kb.p2.y; Fa.push(Kb); }
else if (Lb) { Lb.forEach(function (Rb) { Fa.push(Rb); }); if (Lb.yFim != null) Jb = Lb.yFim; }
else Fa.push({ op: "trecho", id: Hb, sistema: "esgoto", material: "pvc_esgoto", dn: xb, p1: { x: wb.x, y: Ib, z: wb.z }, p2: { x: ub.x, y: Jb, z: ub.z }, rede: _, redeParte: "ramal" });
if ($ === "atravessar") Cb.forEach(function (Rb) { La(Rb, Hb, xb); });
Ma[vb].entradas.push(Jb);
V.ramais.push({ id: Hb, espera: wb.trecho, caixa: ub.id, dn: xb, comprimento: k(Ab), descida: k(Db), descidaCaixa: k(Gb), descidaViga: k(Eb), cruza: Cb.map(function (Rb) { return Rb.b.id; }) });
if (Db > n && Cb.length) Y("rede.baldrame.por_baixo", "Ramal " + Hb + " (espera " + wb.trecho + ") desce " + m(Db) + " m na espera para passar " + m(r(T, "folgaBaldrame")) + " m abaixo da viga " + Cb.map(function (Rb) { return Rb.b.id; }).join(", ") + ".");
});
});
var Za = Math.max.apply(null, [ma || 0].concat(la.map(function (ub) { return h(ub.dn, 0); })));
Za = (U.MATERIAIS.pvc_esgoto.dns || []).filter(function (ub) { return ub >= Za; })[0] || Za;
var _a = U.declMinDn("esgoto", Za) / 100, $a = null;
wa.forEach(function (ub, vb) {
var wb = vb === 0 ? null : l($a - _a * o(wa[vb - 1], ub));
if (vb > 0) {
var xb = wa[vb - 1], yb = y({ x: xb.x, y: $a, z: xb.z }, { x: ub.x, y: wb, z: ub.z }, Ja(Za), ka.lista), zb = 0;
yb.forEach(function (Eb) { var Fb = $a - _a * o(xb, ub) * Eb.t; if ($ === "por_baixo" && Fb > Ka(Eb, Za) + n) zb = Math.max(zb, Fb - Ka(Eb, Za)); });
if (zb > n) {
$a = l($a - zb); Ma[vb - 1].saida = $a; wb = l($a - _a * o(xb, ub));
Y("rede.baldrame.por_baixo", "Coletor " + xb.id + " → " + ub.id + ": queda de " + m(zb) + " m na caixa " + xb.id + " para passar abaixo da viga " + yb.map(function (Eb) { return Eb.b.id; }).join(", ") + ".");
}
var Ab = Wa(Za, ub.yT);
if (wb > Ab + n) {
var Bb = wb - Ab; $a = l($a - Bb); Ma[vb - 1].saida = $a; wb = l($a - _a * o(xb, ub));
Y("rede.caixas.cota", "Coletor " + xb.id + " → " + ub.id + ": queda de " + m(Bb) + " m na caixa " + xb.id + " para entrar no CORPO da caixa " + ub.id + " (tampa a " + m(ub.yT) + " m, " + ub.nivel.origem + ").");
}
var Cb = _ + "-c" + (++Ha);
Fa.push({ op: "trecho", id: Cb, sistema: "esgoto", material: "pvc_esgoto", dn: Za, p1: { x: xb.x, y: $a, z: xb.z }, p2: { x: ub.x, y: wb, z: ub.z }, rede: _, redeParte: "coletor" });
if ($ === "atravessar") yb.forEach(function (Eb) { La(Eb, Cb, Za); });
V.coletor.push({ id: Cb, de: xb.id, para: ub.id, dn: Za, comprimento: k(o(xb, ub)), declividade_pct: k(_a * 100), cruza: yb.map(function (Eb) { return Eb.b.id; }) });
Ma[vb].entradas.push(wb);
}
var Db = Ma[vb].entradas;
$a = Db.length ? l(Math.min.apply(null, Db)) : $a;
Ma[vb].saida = $a;
});
var ab = wa.length - 1, bb = wa[ab], cb = ab >= 0 ? Ma[ab].saida : null;
if (bb && cb != null && ja.P.length >= 2) {
var db = ja.P[ja.P.length - 2], eb = ja.P[ja.P.length - 1], fb = o(db, eb) || 1, gb = { x: (eb.x - db.x) / fb, z: (eb.z - db.z) / fb }, hb = r(T, "esperaSaida") + Math.max(0, ja.L - h(bb.s, ja.L));
Fa.push({ op: "trecho", id: _ + "-saida", sistema: "esgoto", material: "pvc_esgoto", dn: Za, p1: { x: bb.x, y: cb, z: bb.z }, p2: { x: k(bb.x + gb.x * hb), y: l(cb - _a * hb), z: k(bb.z + gb.z * hb) }, continua: "p2", rede: _, redeParte: "saida" });
}
wa.forEach(function (ub, vb) {
var wb = Ma[vb].entradas.concat(Ma[vb].saida != null ? [Ma[vb].saida] : []), xb = ub.yT, yb = M({ tipoCaixa: Ra, cotas: wb, tampaY: xb, dn: Za, tubos: Ra === "tigre" ? L(Fa, ub) : null, parametros: T });
var zb = yb.prof, Ab = yb.tipoCaixa, Bb = Ab === "pvc300" || Ab === "tigre"; if (Ra === "tigre") ub.naoTigre = yb.naoTigre;
ub.tipoC = Ab;
var Cb = { op: "peca", id: ub.id, peca: "caixa_inspecao", sistema: "esgoto", x: ub.x, y: xb, z: ub.z, prof: zb, tipoCaixa: Ab, rede: _, redeParte: "caixa", nome: "CI-" + (vb < 9 ? "0" : "") + (vb + 1) };
if (!Bb) Cb.tampa = Sa;
Fa.unshift(Cb);
V.caixas.push({ id: ub.id, nome: Cb.nome, tipo: ub.tipo, tipoCaixa: Ab, naoTigre: ub.naoTigre || null, x: ub.x, z: ub.z, s: k(ub.s), prof: zb, yTampa: xb, nivel: ub.nivel ? { fonte: ub.nivel.fonte, origem: ub.nivel.origem } : null, esperas: ub.esperas.map(function (Db) { return Db.trecho; }) });
});
var ib = V.caixas[V.caixas.length - 1];
if (ib) W("rede.ligacao_publica", "saída do coletor na caixa " + ib.id + ": informe a posição e a cota da rede pública (ou da fossa) para o ramal predial — da última caixa até ela vale a distância máxima da NBR 8160 (4.2.6.2)", [ib.id], { tipo: "destino", sistema: "esgoto", de: ib.id });
var jb = {}; V.caixas.forEach(function (ub) { jb[ub.tipo] = (jb[ub.tipo] || 0) + 1; });
var kb = b("HidCI", "./hidcigeo.js"), lb = Ta && kb && kb.ficha ? kb.ficha() : null;
if (!Ta && kb && kb.escolher && V.caixas.length) {
V.caixas.forEach(function (ub) {
if (ub.tipoCaixa === "tigre") { var vb = kb.ficha("tigre"), wb = kb.composicao(ub.prof, "tigre"); ub.tampa = "pvc"; ub.compra = [vb.corpo.codigo].concat(wb.prolongadores.map(function (yb) { return yb.codigo + (yb.corte ? " (cortado " + yb.comprimento_mm + " mm)" : ""); })).concat([vb.tampa.codigo]); return; }
var xb = kb.escolher(Ra, ub.prof, Sa); ub.tampa = Sa; ub.compra = xb ? xb.linhas.map(function (yb) { return "SINAPI " + yb.codigo; }) : null; if (xb) xb.avisos.forEach(function (yb) { X("caixa " + ub.id + ": " + yb, [ub.id]); }); });
var mb = kb.escolher(Ra, 0, Sa);
if (Ra === "tigre") {
var nb = V.caixas.filter(function (ub) { return ub.tipoCaixa === "tigre"; }), ob = V.caixas.filter(function (ub) { return ub.tipoCaixa !== "tigre"; });
Y("rede.caixas.tipo", (nb.length ? nb.map(function (ub) { return ub.nome; }).join(", ") + ": caixa de inspeção Tigre DN 100 (uma entrada e uma saída, até " + m(h(kb.normaPV().profMax, 0)) + " m de profundidade). " : "Nenhuma caixa de inspeção desta rede pôde ser a da Tigre. ") +
(ob.length ? "De alvenaria 0,60 m: " + ob.map(function (ub) { return ub.nome + " (" + ub.naoTigre + ")"; }).join("; ") + "." : ""));
} else Y("rede.caixas.tipo", "Caixas de inspeção = " + (mb ? mb.nome.toLowerCase() : Ra) + " de 0,60 m com tampa de " + (Sa === "ferro" ? "ferro fundido" : "concreto") + " (decisão da coordenação, 18/10/2026: onde a NBR 8160 exige caixa de inspeção); a composição SINAPI de cada uma sai da profundidade dela (a primeira que cobre; a forma — retangular 0,60 × 0,60 ou circular Ø 0,60 — é a da composição) e o fundo leva a meia-cana no rumo da saída.");
}
if (lb && V.caixas.length) {
var pb = ga.consulta("es.caixa_inspecao", { parametro: "Caixa cilíndrica: diâmetro interno mínimo" }, "valor", "caixa de inspeção");
var qb = (lb.prolongadores[0] || { diam: lb.corpo.diam }).diam * 0.001;
if (pb.ok && qb < h(pb.valor, 0) - n) W("rede.caixa_diametro", "as inspeções desta rede enterrada são o DISPOSITIVO de PVC Ø 300 (abertura Ø " + m(qb) + " m, corpo Ø " + m(lb.corpo.diam * 0.001) + " m — ficha " + lb.corpo.codigo + "): na rede enterrada a NBR 8160 pede caixa de inspeção (Ø ou lado interno ≥ " + m(h(pb.valor, 0)) + " m) ou poço de visita — troque pela caixa de alvenaria de 0,60 m (Corrigir)", V.caixas.map(function (ub) { return ub.id; }), { tipo: "parametro", campo: "tipoCaixa", sugerido: "alvenaria" });
V.caixas.forEach(function (ub) { var vb = kb.composicao(ub.prof); ub.compra = vb ? [lb.corpo.codigo].concat(vb.prolongadores.map(function (wb) { return wb.codigo + (wb.corte ? " (cortado " + wb.comprimento_mm + " mm)" : ""); })).concat([lb.tampa.codigo]) : null; });
Y("rede.caixas.produto", "Caixa de inspeção = o produto da ficha (Amanco Wavin FTC000003 p.8–10): corpo " + lb.corpo.codigo + " Ø " + lb.corpo.diam + " × " + lb.corpo.alt + " mm, prolongadores " + lb.prolongadores.map(function (ub) { return ub.codigo + " (" + ub.total + " mm)"; }).join(" / ") + " cortados na obra até o terreno e tampa com porta-tampa " + lb.tampa.codigo + " (" + lb.tampa.ladoBase + " mm, h " + lb.tampa.alt + " mm) rente ao terreno; as bocas centradas na altura útil do corpo. Tigre equivalente: " + lb.tigre.corpo + " / " + lb.tigre.prolongadorSemEntrada + " / " + lb.tigre.tampa + " (sem as cotas do corpo no acervo).");
}
if (kb && kb.ehPV && kb.escolherPV) {
var rb = V.caixas.filter(function (ub) { return kb.ehPV(ub.prof); });
rb.forEach(function (ub) {
var vb = kb.escolherPV(Ra, ub.prof); if (!vb) return;
ub.pv = true; ub.tampa = "ferro"; ub.compra = vb.linhas.map(function (wb) { return "SINAPI " + wb.codigo + (wb.unidadeQto === "m" ? " × " + m(wb.qtd) + " m" : ""); });
if (Ta) vb.avisos.forEach(function (wb) { X("caixa " + ub.id + ": " + wb, [ub.id]); });
});
if (rb.length) { var sb = kb.normaPV(); Y("rede.caixas.pv", rb.length + " inspeção(ões) com mais de " + m(h(sb.pvAcima, 0)) + " m de profundidade = POÇO DE VISITA (NBR 8160 5.1.5.3, p.19): balão Ø ≥ " + m(h(sb.dimMin, 0)) + " m pela menor base SINAPI que cobre, laje de redução, chaminé Ø " + m(h(sb.chamineMin, 0)) + " m até o terreno, degraus e tampão de ferro fundido; orçado por base + acréscimo (m) + chaminé (m) + tampão (" + rb.map(function (ub) { return ub.id + " " + m(ub.prof) + " m"; }).join(", ") + ")."); }
}
Y("rede.caixas", "Caixas de inspeção: " + V.caixas.length + " — " + Object.keys(jb).map(function (ub) { return jb[ub] + " " + ({ saida: "na saída", mudanca: "em mudança de direção", juncao: "em junção", intermediaria: "intercalada(s) pela distância máxima" + (va != null ? " de " + m(va) + " m" : "") })[ub]; }).join(", ") + "; tampa no terreno (" + ia.origem + ").");
Y("rede.coletor", "Coletor DN " + Za + " em PVC esgoto (série normal, NBR 5688) a " + m(_a * 100) + " % (declividade mínima do DN), de montante para a saída; " + V.ramais.length + " ramal(is) perpendicular(es) à linha, cada um numa caixa.");
Y("rede.baldrame", ka.lista.length ? "Viga baldrame (" + (ka.origem === "modelo" ? "modelo estrutural" : "parâmetro sob as paredes do térreo") + "): " + ($ === "por_baixo" ? "o tubo passa POR BAIXO, com " + m(r(T, "folgaBaldrame")) + " m de folga (critério do projetista) — padrão" : "o tubo ATRAVESSA com tubo-camisa; " + V.interferencias.length + " furo(s) marcado(s) para o projeto estrutural") + "." : "Sem viga baldrame no modelo nem parâmetro: travessia não verificada (pendência).");
ga.pendencias().forEach(function (ub) { W(ub.chave, ub.motivo, [_]); });
V.normas = ga.normas();
var tb = {}; Fa.forEach(function (ub) { if (ub.op === "trecho" && ub.redeParte === "espera") tb[ub.id] = 1; });
V.ops = da.filter(function (ub) { return !(ub.op === "trecho" && tb[ub.id]); }).concat(Fa);
V.terreno = ia.y; V.modo = $; V.ok = !!Fa.length;
return V;
}
var P = { VERSAO: 2, GEO_REDE: q, gerar: O, yMaxEntrada: B, fichaCaixa: M, baldrames: x, cruzamentos: y, terrenoDe: w, _int: { emendaEspera: F, desceDosTubos: D, faltaNaQueda: E, linha: s, noPonto: t, projetar: u, esperasDe: A, vivas: z } };
a.HidRede = P;
if (typeof module !== "undefined" && module.exports) module.exports = P;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
