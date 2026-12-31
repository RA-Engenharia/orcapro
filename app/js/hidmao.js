/*RA:71f96aedb3a9908e258d963cfade5571:4bfa347b46c9be178bac2e04c22e53aa*/
(function (a) {
"use strict";
function b(N, O) { if (a[N]) return a[N]; if (typeof require === "function") { try { return require(O); } catch (P) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidRota", "./hidrota.js"); }
function e() { return b("HidBocas", "./hidbocas.js"); }
function f(N) { return Array.isArray(N) ? N : []; }
function g(N, O) { var P = Number(N); return isFinite(P) ? P : O; }
function h(N) { return Math.round(N * 10000) / 10000; }
function i(N) { return Math.round(N * 1e6) / 1e6; }
function j(N) { return N == null ? "" : String(N); }
function k(N, O) { return Math.sqrt(Math.pow(N.x - O.x, 2) + Math.pow(N.y - O.y, 2) + Math.pow(N.z - O.z, 2)); }
function l(N, O) { return Math.sqrt(Math.pow(N.x - O.x, 2) + Math.pow(N.z - O.z, 2)); }
var m = 1e-6;
var n = 0.15;
var o = 0.05;
var p = 0.025;
var q = 0.60;
var r = 0.05;
function s(N) { return N === "agua_fria" || N === "agua_quente"; }
function t() { var N = c(); return (N && N.TOL) || 0.02; }
function u(N, O) {
var P = N.parede, Q = Math.max(o, g(O, 25) / 2000 + 0.01) + Math.max(0, g(P.d, 0));
return { x: h(N.x + P.x * Q), y: N.y, z: h(N.z + P.z * Q), e: Q };
}
function v(N, O) { var P = Math.sqrt(N * N + O * O); return P > m ? { x: N / P, z: O / P, L: P } : null; }
function w(N, O, P) {
if (!O) return null;
if (g(O.dn, 0) > 0) return g(O.dn, 0);
if (O.famInst == null) return null;
var Q = b("HidKit", "./hidkit.js"), R = b("HidNormas", "./hidnormas.js");
var S = f(N && N.familias).filter(function (Z) { return String(Z.id) === String(O.famInst); })[0];
if (!Q || !R || !S || !Q.tipoDaFamilia || !R.consulta) return null;
var T = null; try { T = Q.tipoDaFamilia(S.famId, S.tipoId); if (T && Q.aparelhoNorma) T = Q.aparelhoNorma(T); } catch (Z) { T = null; }
if (!T) T = { "hid-ducha-eletrica": "chuveiro_eletrico" }[S.famId] || null;
if (T === "mictorio" && P === "esgoto") { var U = b("HidES", "./hides.js"); try { var V = U && U.mictorioDe ? U.mictorioDe(S.inst) : null; if (V) T = V.aparelho; } catch (Z) {} }
if (!T) return null;
var W = P === "esgoto" ? ["es.aparelhos"] : (s(P) ? ["af.aparelhos.dn_min", "af.aparelhos.dn_min_fabricante", "af.aparelhos"] : []);
for (var X = 0; X < W.length; X++) {
var Y = null; try { Y = R.consulta(W[X], { aparelho: T }, "dn_min"); } catch (Z) { Y = null; }
if (Y && Y.ok && g(Y.valor, 0) > 0) return g(Y.valor, 0);
}
return null;
}
function x(N, O) {
return Math.abs(g(N, 0) - g(O, 0)) < n ? g(O, 0) : g(N, 0);
}
function y(N, O, P, Q, R, S) {
var T = c(), U = d(), V = U && U._int, W = g(Q, 25) / 2000, X = null;
var Y = {}; f(R).forEach(function (ba) { Y[String(ba)] = 1; });
var Z = []; P.forEach(function (ba) { Z.push(ba.a, ba.b); });
function _(ba) { return Z.some(function (ca) { return k(ca, ba.p1) <= t() + m || k(ca, ba.p2) <= t() + m; }); }
if (V && V.segSeg3) f(N && N.instalacoes && N.instalacoes.trechos).forEach(function (ba) {
if (X || Y[String(ba.id)] || !ba.p1 || !ba.p2) return;
var ca = g(ba.dn, 0) / 2000;
P.forEach(function (da) {
if (X) return;
if (_(ba) && ba.sistema === da.sistema) return;
if (V.segSeg3(da.a, da.b, ba.p1, ba.p2) < W + ca - 0.002) X = "cruza o tubo " + j(ba.id) + " (" + j(ba.sistema).replace("_", " ") + ")";
});
});
var $ = []; try { $ = T && T.volumesFamilias ? T.volumesFamilias(N, O) : []; } catch (ba) { $ = []; }
var aa = {}; f(S).forEach(function (ba) { if (ba != null) aa[String(ba)] = 1; });
$.forEach(function (ba) {
if (X || aa[String(ba.id)]) return;
P.forEach(function (ca) {
if (X) return;
var da = k(ca.a, ca.b), ea = Math.max(2, Math.ceil(da / 0.01));
for (var fa = 1; fa < ea; fa++) {
var ga = { x: ca.a.x + (ca.b.x - ca.a.x) * fa / ea, y: ca.a.y + (ca.b.y - ca.a.y) * fa / ea, z: ca.a.z + (ca.b.z - ca.a.z) * fa / ea };
var ha = ga.x - ba.cx, ia = ga.z - ba.cz, ja = ha * ba.ux + ia * ba.uz, ka = -ha * ba.uz + ia * ba.ux;
if (Math.abs(ja) < ba.hl + W - 0.002 && Math.abs(ka) < ba.hw + W - 0.002 && ga.y > ba.y0 - W + 0.002 && ga.y < ba.y1 + W - 0.002) { X = "atravessa " + j(ba.famId || ba.id); return; }
}
});
});
return X;
}
function z(N, O, P, Q) {
var R = d(), S = null; try { S = R && R.obstaculosDoBim ? R.obstaculosDoBim(N, O) : null; } catch (W) { S = null; }
var T = [], U = {};
f(S && S.paredes).forEach(function (W) {
if (!W || !W.p1 || !W.p2) return;
var X = g(W.base, 0), Y = X + g(W.altura, 99);
P.forEach(function (Z) {
if (U[W.id] || Math.abs(Z.a.y - Z.b.y) > 0.01) return;
var _ = (Z.a.y + Z.b.y) / 2; if (_ < X || _ > Y) return;
var $ = V(W.p1, W.p2, Z.a), aa = V(W.p1, W.p2, Z.b), ba = V(Z.a, Z.b, W.p1), ca = V(Z.a, Z.b, W.p2);
if ($ * aa < -1e-12 && ba * ca < -1e-12) { U[W.id] = 1; T.push("a rota atravessa a parede " + j(W.id) + ": furo de passagem para o tubo DN " + g(Q, 25)); }
});
});
return T;
function V(W, X, Y) { return (X.x - W.x) * (Y.z - W.z) - (X.z - W.z) * (Y.x - W.x); }
}
function A(N, O, P, Q, R) {
R = R || {}; var S = c(); if (!S) return { ok: false, erro: "motor das instalações não carregado" };
var T = R.sistema || P.sistema || Q.sistema;
if (!s(T)) return { ok: false, erro: "a rota direta pela parede é da água (fria/quente)" };
function U(hb) { return hb && (hb.tipo === "aparelho" || hb.tipo === "conector") && hb.parede; }
if (!U(P) && U(Q)) { var V = P; P = Q; Q = V; }
if (!U(P)) return { ok: false, erro: "nenhum dos dois é ponto de parede" };
var W = g(R.dn, 25), X = { x: P.parede.x, z: P.parede.z }, Y = { x: -X.z, z: X.x }, Z = u(P, W);
var _ = f(N && N.instalacoes && N.instalacoes.trechos), $ = [], aa = [], ba = [], ca = "", da = [];
function ea(hb) { return _.filter(function (ib) { return String(ib.id) === String(hb); })[0] || null; }
function fa(hb) { var ib = []; hb.forEach(function (jb) { var kb = ib[ib.length - 1]; if (!kb || k(kb, jb) > 0.005) ib.push({ x: h(jb.x), y: i(jb.y), z: h(jb.z) }); }); return ib; }
var ga = { x: P.x, y: P.y, z: P.z }, ha = null;
function ia(hb) {
var ib = [ga, Z, { x: Z.x, y: hb, z: Z.z }];
ha.forEach(function (jb) { ib.push({ x: jb.x, y: hb, z: jb.z }); });
ib.push({ x: Ja.x, y: hb, z: Ja.z }, { x: Ja.x, y: Q.y, z: Ja.z }, { x: Q.x, y: Q.y, z: Q.z });
return fa(ib);
}
if (Q.tipo === "meio" || Q.tipo === "ponta") {
var ja = ea(Q.trecho); if (!ja) return { ok: false, erro: "não achei o tubo " + j(Q.trecho) };
if (ja.sistema !== T) return { ok: false, erro: "o tubo " + ja.id + " é de outro sistema" };
var ka = v(ja.p2.x - ja.p1.x, ja.p2.z - ja.p1.z); if (!ka || Math.abs(ja.p1.y - ja.p2.y) > 0.01) return { ok: false, erro: "o tubo " + ja.id + " não é deitado" };
if (Q.tipo === "ponta" && Math.abs(ka.x * X.x + ka.z * X.z) > 0.05) {
var la = k({ x: Q.x, y: Q.y, z: Q.z }, ja.p1) <= k({ x: Q.x, y: Q.y, z: Q.z }, ja.p2) ? ja.p1 : ja.p2, ma = (la.x - Z.x) * X.x + (la.z - Z.z) * X.z;
if (Math.abs(ma) > p) return { ok: false, erro: "o tubo " + ja.id + " não corre ao longo da parede do ponto e a ponta dele está fora da parede" };
var na = { x: h(Z.x + X.x * ma), z: h(Z.z + X.z * ma) };
$ = fa([ga, { x: na.x, y: P.y, z: na.z }, { x: na.x, y: la.y, z: na.z }, { x: la.x, y: la.y, z: la.z }]);
aa.push(ja.id); ca = "pela parede até a ponta do tubo " + ja.id;
return gb();
}
if (Math.abs(ka.x * X.x + ka.z * X.z) > 0.05) return { ok: false, erro: "o tubo " + ja.id + " não corre ao longo da parede do ponto" };
var oa = ja.p1.y, pa = (ja.p1.x - Z.x) * X.x + (ja.p1.z - Z.z) * X.z;
if (Math.abs(pa) > q) return { ok: false, erro: "o tubo " + ja.id + " está longe da parede do ponto (" + Math.round(Math.abs(pa) * 100) + " cm)" };
var qa = Math.abs(pa) <= p && Z.e + pa > 0.01 ? { x: h(Z.x + X.x * pa), z: h(Z.z + X.z * pa) } : { x: Z.x, z: Z.z };
var ra = (qa.x - ja.p1.x) * ka.x + (qa.z - ja.p1.z) * ka.z, sa = null, ta = null;
if (Q.tipo === "ponta") ta = k({ x: Q.x, y: Q.y, z: Q.z }, ja.p1) <= k({ x: Q.x, y: Q.y, z: Q.z }, ja.p2) ? ja.p1 : ja.p2;
else if (ra > r && ra < ka.L - r) sa = { x: h(ja.p1.x + ka.x * ra), y: oa, z: h(ja.p1.z + ka.z * ra) };
else ta = ra <= r ? ja.p1 : ja.p2;
var ua = { x: qa.x, y: P.y, z: qa.z }, va = { x: qa.x, y: oa, z: qa.z };
if (sa) {
$ = fa([ga, ua, va].concat(l(va, sa) > 0.005 ? [sa] : []));
if (l(va, sa) <= 0.005) $[$.length - 1] = { x: sa.x, y: i(oa), z: sa.z };
ba = S.dividirTrecho ? S.dividirTrecho(N, ja.id, $[$.length - 1]) : [];
ca = "pela parede: tê no tubo " + ja.id + " e descida embutida até o ponto";
} else {
var wa = { x: ta.x, y: ta.y, z: ta.z }, xa = (wa.x - qa.x) * X.x + (wa.z - qa.z) * X.z;
var ya = Math.abs(xa) <= p ? null : { x: h(wa.x - X.x * xa), y: oa, z: h(wa.z - X.z * xa) };
$ = fa([ga, ua, va].concat(ya ? [ya] : []).concat([wa]));
aa.push(ja.id);
ca = "pela parede: o tubo " + ja.id + " continua até a descida do ponto";
}
aa.push(ja.id);
} else if (Q.tipo === "vertical") {
var za = ea(Q.trecho); if (!za) return { ok: false, erro: "não achei a coluna " + j(Q.trecho) };
var Aa = Math.min(za.p1.y, za.p2.y), Ba = Math.max(za.p1.y, za.p2.y), Ca = P.y;
if (!(Ca > Aa + r && Ca < Ba - r)) return { ok: false, erro: "a coluna " + za.id + " não passa na altura do ponto" };
var Da = { x: za.p1.x - Z.x, z: za.p1.z - Z.z }, Ea = Da.x * X.x + Da.z * X.z, Fa = Da.x * Y.x + Da.z * Y.z;
if (Math.abs(Ea) > q) return { ok: false, erro: "a coluna " + za.id + " está longe da parede do ponto" };
var Ga = { x: za.p1.x, y: Ca, z: za.p1.z };
if (Math.abs(Ea) <= p && Z.e + Ea > 0.01) $ = fa([ga, { x: h(Z.x + X.x * Ea), y: Ca, z: h(Z.z + X.z * Ea) }, Ga]);
else { var Ha = { x: h(Z.x + Y.x * Fa), y: Ca, z: h(Z.z + Y.z * Fa) }; $ = fa([ga, Z, Ha, Ga]); }
if (Math.abs(Fa) < 0.005 && Math.abs(Ea) <= p) return { ok: false, erro: "a coluna está no próprio ponto" };
aa.push(za.id);
ca = "pela parede até a coluna " + za.id + " (tê na coluna)";
} else if (U(Q)) {
var Ia = { x: Q.parede.x, z: Q.parede.z }, Ja = u(Q, W), Ka = X.x * Ia.x + X.z * Ia.z;
var La = x(P.y, Q.y), Ma = Ka > 0.99 && Math.abs((Ja.x - Z.x) * X.x + (Ja.z - Z.z) * X.z) <= p;
if (Ma) {
ha = [];
ca = "pela parede: corre embutido e sobe/desce no ponto de destino";
void La;
} else if (Ka < -0.99) {
var Na = (Ja.x - Z.x) * X.x + (Ja.z - Z.z) * X.z;
if (!(Na > -p) || Na > q) return { ok: false, erro: "os pontos estão em paredes paralelas que não são as duas faces da mesma parede (" + Math.round(Math.abs(Na) * 100) + " cm)" };
var Oa = (Ja.x - Z.x) * Y.x + (Ja.z - Z.z) * Y.z, Pa = { x: h(Z.x + Y.x * Oa), y: P.y, z: h(Z.z + Y.z * Oa) };
ha = [Pa];
ca = "pela parede até a frente do ponto, atravessa a parede (furo de passagem) e sobe/desce embutido";
} else if (Ka < 0.99) {
var Qa = { x: -Ia.z, z: Ia.x }, Ra = Y.x * Qa.z - Y.z * Qa.x; if (Math.abs(Ra) < m) return { ok: false, erro: "paredes paralelas fora de linha" };
var Sa = ((Ja.x - Z.x) * Qa.z - (Ja.z - Z.z) * Qa.x) / Ra, Ta = { x: h(Z.x + Y.x * Sa), y: P.y, z: h(Z.z + Y.z * Sa) };
if (Math.abs(Sa) > 8 || l(Ta, Ja) > 8) return { ok: false, erro: "o canto entre as paredes fica longe" };
var Ua = v(Ta.x - Z.x, Ta.z - Z.z), Va = v(Ja.x - Ta.x, Ja.z - Ta.z);
if (Ua && Va) {
var Wa = Ua.x * Va.x + Ua.z * Va.z, Xa = Math.round(Math.acos(Math.max(-1, Math.min(1, Wa))) * 180 / Math.PI);
if (!(Math.abs(Wa) < 0.05 || Math.abs(Wa - Math.SQRT1_2) < 0.05)) return { ok: false, erro: "no encontro das paredes a rota viraria " + Xa + "°: só há joelho de 90° e de 45° (desenhe à mão)" };
if (Math.abs(Wa - Math.SQRT1_2) < 0.05) da.push("as paredes se encontram em ângulo: a virada no canto é um joelho de 45°");
}
ha = [Ta];
ca = "pela parede até o canto e pela outra parede até o ponto";
} else return { ok: false, erro: "os pontos estão em paredes paralelas fora de linha" };
var Ya = d() && d().GEO, Za = h(g(W, 25) / 1000 + g(Ya && Ya.folga, 0.03)), _a = [P.y];
for (var $a = 1; $a <= 3; $a++) _a.push(P.y + Za * $a, P.y - Za * $a);
var ab = null;
for (var bb = 0; bb < _a.length && !ab; bb++) {
var cb = ia(_a[bb]); if (bb === 0) $ = cb;
var db = []; for (var eb = 1; eb < cb.length; eb++) db.push({ a: cb[eb - 1], b: cb[eb], sistema: T });
var fb = db.some(function (hb, ib) { return ib > 0 && ib < db.length - 1 && k(hb.a, hb.b) < t() + 0.005; });
if (!fb && !y(N, O, db.slice(1), W, aa, [P.famInst, Q.famInst])) ab = { pts: cb, y: _a[bb] };
}
if (ab) {
$ = ab.pts;
if (Math.abs(ab.y - P.y) > 0.001) da.push("na altura do ponto a rota bateria noutro tubo: o trecho deitado passa " + Math.round(Math.abs(ab.y - P.y) * 100) + " cm " + (ab.y > P.y ? "acima" : "abaixo") + " (sobe/desce embutido no ponto de origem)");
}
} else return { ok: false, erro: "destino sem ligação direta pela parede" };
return gb();
function gb() {
if ($.length < 2) return { ok: false, erro: "pontos coincidentes" };
var hb = []; for (var ib = 1; ib < $.length; ib++) hb.push({ a: $[ib - 1], b: $[ib], sistema: T });
var jb = hb.filter(function (qb, rb) { return rb > 0 && rb < hb.length - 1 && k(qb.a, qb.b) < t() + 0.005; })[0];
if (jb) return { ok: false, erro: "a rota direta teria um trecho de " + Math.round(k(jb.a, jb.b) * 1000) + " mm entre duas conexões" };
var kb = [P.famInst, Q.famInst];
var lb = y(N, O, hb.slice(1), W, aa, kb);
if (lb) return { ok: false, erro: "a rota pela parede " + lb };
z(N, O, hb, W).forEach(function (qb) { da.push(qb); });
var mb = [], nb = 0, ob = j(R.prefixo || ("mao" + Date.now().toString(36) + "-"));
hb.forEach(function (qb) {
var rb = R.opTrecho ? R.opTrecho(qb.a, qb.b) : { op: "trecho", sistema: T, material: R.material, dn: W, p1: qb.a, p2: qb.b };
rb.id = ob + (++nb); mb.push(rb);
});
var pb = hb.reduce(function (qb, rb) { return qb + k(rb.a, rb.b); }, 0);
return { ok: true, ops: ba.concat(mb), comprimento: h(pb), nome: ca, avisos: da, pontos: $ };
}
}
function B(N) { return Math.max(n, 3 * g(N, 25) / 1000); }
function C(N, O, P) {
var Q = P.x - O.x, R = P.y - O.y, S = P.z - O.z, T = Q * Q + R * R + S * S;
var U = T > 0 ? Math.max(0, Math.min(1, ((N.x - O.x) * Q + (N.y - O.y) * R + (N.z - O.z) * S) / T)) : 0;
return k(N, { x: O.x + Q * U, y: O.y + R * U, z: O.z + S * U });
}
function D(N, O) {
var P = d(), Q = null, R = []; try { Q = P && P.obstaculosDoBim ? P.obstaculosDoBim(N, O) : null; } catch (T) { Q = null; }
function S(T, U, V, W, X, Y) { var Z = v(V.x - U.x, V.z - U.z); if (Z) R.push({ nome: T, x: (U.x + V.x) / 2, z: (U.z + V.z) / 2, ux: Z.x, uz: Z.z, hl: Z.L / 2, hw: W / 2, y0: X, y1: Y }); }
f(Q && Q.pilares).forEach(function (T) { var U = g(T.base, 0), V = g(T.rotY, 0); R.push({ nome: "atravessa o pilar " + j(T.id), x: T.x, z: T.z, ux: Math.cos(V), uz: -Math.sin(V), hl: g(T.largura, 0) / 2, hw: g(T.profundidade, 0) / 2, y0: U, y1: U + g(T.altura, 0) }); });
f(Q && Q.vigas).forEach(function (T) { S("atravessa a viga " + j(T.id), T.p1, T.p2, g(T.largura, 0), g(T.topo, 0) - g(T.altura, 0), g(T.topo, 0)); });
f(Q && Q.aberturas).forEach(function (T) { S("passa no vão da " + j(T.tipo) + " " + j(T.id), T.p1, T.p2, g(T.espessura, 0), g(T.y0, 0), g(T.y1, 0)); });
return R;
}
function E(N, O, P, Q, R) {
R = R || {}; var S = c(); if (!S || !S.dividirTrecho) return { ok: false, erro: "motor das instalações não carregado" };
var T = R.sistema, U = g(R.dn, 25), V = { ponta: 1, meio: 1, vertical: 1 };
if (!s(T) || !P || !Q || !V[P.tipo] || !V[Q.tipo]) return { ok: false, erro: "a ligação de tubo a tubo é da água (fria/quente)" };
var W = f(N && N.instalacoes && N.instalacoes.trechos);
function X(za) { return W.filter(function (Aa) { return String(Aa.id) === String(za); })[0] || null; }
function Y(za) {
var Aa = X(za.trecho); if (!Aa) return { erro: "não achei o tubo " + j(za.trecho) };
if (Aa.sistema !== T) return { erro: "o tubo " + j(Aa.id) + " é de outro sistema" };
var Ba = l(Aa.p1, Aa.p2) > t() ? v(Aa.p2.x - Aa.p1.x, Aa.p2.z - Aa.p1.z) : null, Ca = { tipo: za.tipo, T: Aa, u: Ba, x: za.x, y: g(za.y, Aa.p1.y), z: za.z };
if (za.tipo === "ponta") { var Da = k(Ca, Aa.p1) <= k(Ca, Aa.p2) ? Aa.p1 : Aa.p2; Ca.x = Da.x; Ca.y = Da.y; Ca.z = Da.z; Ca.outra = Da === Aa.p1 ? Aa.p2 : Aa.p1; }
else if (!Ba) { Ca.tipo = "coluna"; Ca.x = Aa.p1.x; Ca.z = Aa.p1.z; Ca.y0 = Math.min(Aa.p1.y, Aa.p2.y) + r; Ca.y1 = Math.max(Aa.p1.y, Aa.p2.y) - r; }
else { var Ea = ((za.x - Aa.p1.x) * Ba.x + (za.z - Aa.p1.z) * Ba.z) / Ba.L; Ea = Math.max(0, Math.min(1, Ea)); Ca.x = Aa.p1.x + (Aa.p2.x - Aa.p1.x) * Ea; Ca.y = Aa.p1.y + (Aa.p2.y - Aa.p1.y) * Ea; Ca.z = Aa.p1.z + (Aa.p2.z - Aa.p1.z) * Ea; }
return Ca;
}
var Z = Y(P), _ = Y(Q); if (Z.erro || _.erro) return { ok: false, erro: Z.erro || _.erro };
if (Z.T === _.T) return { ok: false, erro: "os dois pontos são do mesmo tubo" };
function $(za, Aa) { return za.tipo !== "coluna" || (Aa >= za.y0 && Aa <= za.y1); }
var aa = []; [Z, _].forEach(function (za) { if (za.tipo !== "coluna" && $(Z, za.y) && $(_, za.y)) aa.push(za.y); });
if (Z.tipo === "coluna" && _.tipo === "coluna") { var ba = Math.max(Z.y0, _.y0, Math.min(Z.y1, _.y1, Z.y)); if ($(Z, ba) && $(_, ba)) aa.push(ba); }
if (!aa.length) return { ok: false, erro: "a coluna não passa na altura do tubo (" + [Z, _].map(function (za) { return j(za.T.id) + (za.tipo === "coluna" ? " vai de " + va(za.y0) + " a " + va(za.y1) : " está a " + va(za.y)); }).join("; ") + ")" };
var ca = B(U), da = Z.tipo === "coluna" || _.tipo === "coluna" ? 0 : Math.abs(Z.y - _.y);
if (da > 0.005 && da < ca) return { ok: false, erro: "os tubos estão quase na mesma altura (" + j(Z.T.id) + " a " + va(Z.y) + " e " + j(_.T.id) + " a " + va(_.y) + "): não cabem dois joelhos em " + va(da) + ". Iguale as alturas ou deixe " + va(ca) + " ou mais entre elas" };
var ea = [Z.u, _.u].filter(Boolean); if (!ea.length) ea.push({ x: 1, z: 0 });
var fa = _.x - Z.x, ga = _.z - Z.z, ha = [[]];
ea.forEach(function (za) { var Aa = fa * za.x + ga * za.z; ha.push([{ x: Z.x + za.x * Aa, z: Z.z + za.z * Aa }], [{ x: _.x - za.x * Aa, z: _.z - za.z * Aa }]); });
var ia = null, ja = null, ka = null, la = {}, ma = [];
aa.forEach(function (za, Aa) { ha.forEach(function (Ba) {
var Ca = [], Da; [{ x: Z.x, y: Z.tipo === "coluna" ? za : Z.y, z: Z.z }, { x: Z.x, y: za, z: Z.z }].concat(Ba.map(function (Ga) { return { x: Ga.x, y: za, z: Ga.z }; }), [{ x: _.x, y: za, z: _.z }, { x: _.x, y: _.tipo === "coluna" ? za : _.y, z: _.z }])
.forEach(function (Ga) { var Ha = Ca[Ca.length - 1]; Ga = { x: h(Ga.x), y: i(Ga.y), z: h(Ga.z) }; if (!Ha || k(Ha, Ga) > 0.005) Ca.push(Ga); });
if (Ca.length < 2) return;
Da = JSON.stringify(Ca); if (la[Da]) return; la[Da] = 1;
var Ea = 0; for (var Fa = 1; Fa < Ca.length; Fa++) Ea += k(Ca[Fa - 1], Ca[Fa]);
ma.push({ pts: Ca, comp: Ea, iy: Aa });
}); });
if (!ma.length) return { ok: false, erro: "os dois tubos já se tocam nesse ponto" };
ma.sort(function (za, Aa) { return za.pts.length - Aa.pts.length || (Math.abs(za.comp - Aa.comp) > 0.01 ? za.comp - Aa.comp : za.iy - Aa.iy); });
for (var na = 0; na < ma.length && !ja; na++) {
var oa = ya(ma[na].pts); if (!oa) ja = ma[na]; else if (!ka || (ka.forma && !oa.forma)) ka = oa;
}
if (!ja) return { ok: false, erro: "a ligação do tubo " + j(Z.T.id) + " ao " + j(_.T.id) + " " + ka.txt };
var pa = wa(ja.pts), qa = z(N, O, pa, U), ra = [], sa = 0, ta = j(R.prefixo || ("mao" + Date.now().toString(36) + "-"));
[[Z, ja.pts[0]], [_, ja.pts[ja.pts.length - 1]]].forEach(function (za) { if (za[0].tipo !== "ponta") ra = ra.concat(S.dividirTrecho(N, za[0].T.id, za[1])); });
pa.forEach(function (za) { var Aa = R.opTrecho ? R.opTrecho(za.a, za.b) : { op: "trecho", sistema: T, material: R.material, dn: U, p1: za.a, p2: za.b }; Aa.id = ta + (++sa); ra.push(Aa); });
var ua = { ponta: "à ponta do tubo ", meio: "ao tubo ", coluna: "à coluna " }[_.tipo] + j(_.T.id) + (_.tipo === "ponta" ? "" : " (tê)");
return { ok: true, ops: ra, comprimento: h(ja.comp), nome: "direto " + ua + (da > 0.005 ? ", " + (_.y > Z.y ? "subindo " : "descendo ") + va(da) : ""), avisos: qa, pontos: ja.pts };
function va(za) { return (Math.round(za * 1000) / 10).toString().replace(".", ",") + " cm"; }
function wa(za) { var Aa = []; for (var Ba = 1; Ba < za.length; Ba++) Aa.push({ a: za[Ba - 1], b: za[Ba], sistema: T }); return Aa; }
function xa(za, Aa, Ba) {
var Ca = Ba ? Aa.a : Aa.b, Da = Ba ? Aa.b : Aa.a, Ea = k(Ca, Da), Fa = za.tipo === "ponta" ? za.outra : za.T.p1, Ga = za.tipo === "ponta" ? { x: za.x, y: za.y, z: za.z } : za.T.p2, Ha = k(Fa, Ga);
var Ia = ((Da.x - Ca.x) * (Ga.x - Fa.x) + (Da.y - Ca.y) * (Ga.y - Fa.y) + (Da.z - Ca.z) * (Ga.z - Fa.z)) / (Ea * Ha);
if (za.tipo === "ponta" && Ia < -0.05) return "volta por cima do próprio tubo " + j(za.T.id);
if (Math.abs(Ia) < 0.05 || (za.tipo === "ponta" && (Ia > 0.998 || Math.abs(Ia - Math.SQRT1_2) < 0.05))) return null;
return "não tem conexão de catálogo: o ângulo com o tubo " + j(za.T.id) + " não é de " + (za.tipo === "ponta" ? "0, 45 ou 90°" : "90°");
}
function ya(za) {
var Aa = wa(za), Ba = Aa.length, Ca, Da, Ea = xa(Z, Aa[0], true) || xa(_, Aa[Ba - 1], false); if (Ea) return { txt: Ea, forma: true };
for (Ca = 0; Ca < Ba; Ca++) {
var Fa = Ba === 1 && Z.tipo === "ponta" && _.tipo === "ponta";
if (!Fa && k(Aa[Ca].a, Aa[Ca].b) < ca) return { txt: "teria um trecho de " + va(k(Aa[Ca].a, Aa[Ca].b)) + " entre duas conexões (mínimo " + va(ca) + ")", forma: true };
if (Ca) { var Ga = Aa[Ca - 1], Ha = Aa[Ca], Ia = ((Ga.b.x - Ga.a.x) * (Ha.b.x - Ha.a.x) + (Ga.b.y - Ga.a.y) * (Ha.b.y - Ha.a.y) + (Ga.b.z - Ga.a.z) * (Ha.b.z - Ha.a.z)) / (k(Ga.a, Ga.b) * k(Ha.a, Ha.b));
if (Math.abs(Ia) > 0.05) return { txt: "não fecha com joelho de 90°", forma: true }; }
}
var Ja = U / 2000;
if (!ia) ia = D(N, O);
for (Ca = 0; Ca < Ba; Ca++) {
var Ka = Aa[Ca], La = k(Ka.a, Ka.b), Ma = Math.max(2, Math.ceil(La / 0.02));
for (Da = 0; Da <= Ma; Da++) {
var Na = { x: Ka.a.x + (Ka.b.x - Ka.a.x) * Da / Ma, y: Ka.a.y + (Ka.b.y - Ka.a.y) * Da / Ma, z: Ka.a.z + (Ka.b.z - Ka.a.z) * Da / Ma };
var Oa = [[Z, za[0]], [_, za[Ba]]].filter(function (Sa) { var Ta = Ja + g(Sa[0].T.dn, 0) / 2000; return k(Na, Sa[1]) > Ta + 0.02 && C(Na, Sa[0].T.p1, Sa[0].T.p2) < Ta - 0.002; })[0];
if (Oa) return { txt: "passaria por dentro do próprio tubo " + j(Oa[0].T.id) };
var Pa = ia.filter(function (Sa) { var Ta = Na.x - Sa.x, Ua = Na.z - Sa.z; return Math.abs(Ta * Sa.ux + Ua * Sa.uz) < Sa.hl + Ja - 0.002 && Math.abs(Ua * Sa.ux - Ta * Sa.uz) < Sa.hw + Ja - 0.002 && Na.y > Sa.y0 - Ja + 0.002 && Na.y < Sa.y1 + Ja - 0.002; })[0];
if (Pa) return { txt: Pa.nome };
}
}
for (Ca = 1; Ca < Ba; Ca++) { var Qa = W.filter(function (Sa) { return Sa !== Z.T && Sa !== _.T && Sa.p1 && Sa.p2 && (k(Sa.p1, za[Ca]) <= t() + m || k(Sa.p2, za[Ca]) <= t() + m); })[0]; if (Qa) return { txt: "encostaria no tubo " + j(Qa.id) }; }
var Ra = y(N, O, Aa, U, [Z.T.id, _.T.id], []); return Ra ? { txt: Ra } : null;
}
}
function F(N, O, P, Q) {
Q = Q || {}; O = g(O, 0); if (Math.abs(O) < m) return { ops: [] };
function R(U) { return f(P).some(function (V) { return k(V, U) <= 0.001; }); }
var S = [], T = null;
f(N).forEach(function (U) {
if (T) return;
var V = { x: U.p1.x, y: R(U.p1) ? U.p1.y : i(U.p1.y + O), z: U.p1.z }, W = { x: U.p2.x, y: R(U.p2) ? U.p2.y : i(U.p2.y + O), z: U.p2.z };
var X = l(U.p1, U.p2) > 0.005, Y = !X;
if (X && (R(U.p1) !== R(U.p2))) { T = "o trecho " + U.id + " tem uma ponta presa (no aparelho) e outra que andaria"; return; }
if (Y) {
var Z = U.p1.y - U.p2.y, _ = V.y - W.y;
if (Math.abs(_) < t() + 0.005 && Math.abs(Z) >= t()) { T = "a vertical " + U.id + " ficaria com " + Math.round(Math.abs(_) * 1000) + " mm"; return; }
if (Z * _ < 0) { T = "a vertical " + U.id + " inverteria"; return; }
}
if (X && Q.piso != null && Q.cobrimento != null) {
var $ = g(U.dn, 50) / 2000, aa = g(Q.piso, 0) - g(Q.cobrimento, 0);
var ba = Math.max(V.y, W.y) + $;
if (Math.max(U.p1.y, U.p2.y) < g(Q.piso, 0) && ba > aa + 0.0005) { T = "o tubo " + U.id + " subiria para dentro do contrapiso (cobrimento " + Math.round(g(Q.cobrimento, 0) * 1000) + " mm)"; return; }
}
var ca = JSON.parse(JSON.stringify(U)); ca.op = "trecho"; ca.p1 = V; ca.p2 = W; delete ca.comprimento;
S.push(ca);
});
return T ? { erro: T } : { ops: S };
}
function G(N, O, P, Q, R, S) {
var T = e(); if (!T || !O) return { ok: false, erro: "sem catálogo de bocas" };
var U = T.entradasLivres(N, O, P, Q); if (!U.ok) return { ok: false, erro: U.erro, dnDiferente: U.dnDiferente, dnBoca: U.dnBoca, semBoca: U.semBoca };
var V = U.bocas[0]; if (S != null) { var W = U.bocas.filter(function (ba) { return String(ba.id) === String(S); }); if (W.length) V = W[0]; }
var X = g(V.y, 0), Y = T.yMinEntrada(N, O, Q), Z = Math.min(X, g(R, X));
if (Z >= Y - m) return { ok: true, boca: H(V, Z), y: i(Z), rebaixo: 0 };
var _ = Math.max(0, g(T.limiteRebaixo(O), 0) - g(O.rebaixo, 0)), $ = Math.ceil((Y - Z) * 200 - 1e-6) / 200;
if ($ > _ + m) return { ok: false, erro: "o tubo chega " + Math.round((Y - Z) * 1000) + " mm abaixo do fecho hídrico da " + j(O.id) + (_ > m ? " e o prolongador de catálogo só desce " + Math.round(_ * 1000) + " mm" : " e ela não tem prolongador no catálogo"), falta: Y - Z };
var aa = H(V, Z); aa.dRebaixo = $;
return { ok: true, boca: aa, y: i(Z), rebaixo: h($) };
}
function H(N, O) { var P = JSON.parse(JSON.stringify(N)); P.y = i(O); return P; }
var I = 0.20;
function J(N, O, P, Q) {
if (!O || O.tipo !== "ponta" || O.trecho == null) return null;
var R = f(N && N.instalacoes && N.instalacoes.trechos).filter(function ($) { return $ && $.p1 && $.p2 && (!P || $.sistema === P); });
var S = { x: g(O.x, 0), y: g(O.y, 0), z: g(O.z, 0) }, T = R.filter(function ($) { return k($.p1, S) <= t() || k($.p2, S) <= t(); });
if (T.length !== 2) return null;
function U($) { var aa = k($.p1, S) <= t() ? $.p1 : $.p2; return { no: aa, outra: aa === $.p1 ? $.p2 : $.p1 }; }
var V = T.filter(function ($) { var aa = U($); return aa.outra.y <= aa.no.y + m; }), W = T.filter(function ($) { return V.indexOf($) < 0; });
if (V.length !== 1 || W.length !== 1) { V = T.filter(function ($) { var aa = U($); return aa.outra.y <= aa.no.y + m; }).slice(0, 1); W = T.filter(function ($) { return $ !== V[0]; }); }
function X($, aa) {
if (!$ || l($.p1, $.p2) <= 0.005) return null;
var ba = U($), ca = k(ba.no, ba.outra); if (ca < 2 * I) return null;
var da = I / ca;
return { tipo: "meio", trecho: $.id, dn: $.dn, doCanto: true, lado: aa, x: i(ba.no.x + (ba.outra.x - ba.no.x) * da), y: i(ba.no.y + (ba.outra.y - ba.no.y) * da), z: i(ba.no.z + (ba.outra.z - ba.no.z) * da) };
}
function Y($, aa) {
if (!Q || !aa) return false;
var ba = Q, ca = $, da = aa.p1, ea = aa.p2;
function fa(ka, la, ma) { return (la.x - ka.x) * (ma.z - ka.z) - (la.z - ka.z) * (ma.x - ka.x); }
var ga = fa(da, ea, ba), ha = fa(da, ea, ca), ia = fa(ba, ca, da), ja = fa(ba, ca, ea);
return ((ga > 1e-9 && ha < -1e-9) || (ga < -1e-9 && ha > 1e-9)) && ((ia > 1e-9 && ja < -1e-9) || (ia < -1e-9 && ja > 1e-9));
}
var Z = X(V[0], "jusante"), _ = X(W[0], "montante");
if (Z && !Y(Z, W[0])) return Z;
if (_ && !Y(_, V[0])) return _;
return Z || _ || null;
}
function K() {
var N = c() ? c().SISTEMAS : {};
return Object.keys(N).filter(function (O) { return !/^(eletrica|ar|bandeja)$/.test(N[O].grupo); });
}
function L(N, O, P, Q, R) {
var S = c(); if (!S || !O || !Q) return null;
var T = (N && N.instalacoes) || {}, U = null, V = P || null;
if (/^(ponta|meio|vertical)$/.test(O.tipo) && O.trecho != null) U = f(T.trechos).filter(function (ca) { return String(ca.id) === String(O.trecho); })[0] || null;
if (U) V = U.sistema;
else if (O.tipo === "peca") { var W = f(T.pecas).filter(function (ca) { return String(ca.id) === String(O.id); })[0]; if (W) V = W.sistema; }
var X = V ? S.SISTEMAS[V] : null; if (!X || K().indexOf(V) < 0) return null;
var Y = U && S.MATERIAIS[U.material] ? U.material : (X.materiais.indexOf(Q.material) >= 0 ? Q.material : X.material), Z = S.MATERIAIS[Y], _ = f(Z.dns), $ = "";
var aa = U ? Number(U.dn) || Q.dn : (Y === Q.material ? Q.dn : Z.dn);
if (R > 0 && R !== aa) {
if (_.indexOf(R) >= 0) aa = R;
else $ = "O DN " + R + " não existe em " + Z.nome + ": ficou o DN " + aa + (U ? " do tubo." : ".");
}
var ba = Y === Q.material;
return { sistema: V, material: Y, dn: aa, trecho: U ? U.id : null, aviso: $,
pn: U && U.pn ? U.pn : (ba ? Q.pn : Z.pn || ""), classe: U && U.classe ? U.classe : (ba ? Q.classe : Z.classe || ""), iso: U && U.iso ? U.iso : (ba ? Q.iso : Z.iso || "") };
}
var M = { VERSAO: 1, sistemasTubo: K, herdar: L, LIMIAR_DEGRAU: n, dnDoPonto: w, nivelPonto: x, ligarParede: A, ligarTubos: E, furos: z, renivelar: F, entradaCaixa: G, cantoParaMeio: J, DESLOC_CANTO: I, _int: { colide: y, embutido: u } };
a.HidMao = M;
if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
