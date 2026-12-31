/*RA:eb14b8ef95b1b7a52e41ff3e88268d28:10c4859140ec914b3295d88e8013c49c*/
(function (a) {
"use strict";
function b(O, P) { if (a[O]) return a[O]; if (typeof require === "function") { try { return require(P); } catch (Q) {} } return null; }
function c() { return b("HidRota", "./hidrota.js"); }
function d(O) { return Array.isArray(O) ? O : []; }
function e(O, P) { if (O === null || O === undefined || O === "") return P; var Q = Number(O); return isFinite(Q) ? Q : P; }
var f = 10000;
function g(O) { return Math.round(O * f) / f; }
var h = 1e-6;
function i(O, P) { var Q = O.x - P.x, R = O.z - P.z; return Math.sqrt(Q * Q + R * R); }
function j(O) { return (Math.round(O * 100) / 100).toFixed(2).replace(".", ","); }
var k = {
afastamentoCaixaGordura: 0.45,
afastamentoCaixa: 1.0,
margemLote: 0.30,
folgaParede: 0.10,
sonda: 0.30,
alcance: 80.0,
pontaParede: 0.20,
tolDivisa: 0.05,
faixaMax: 3.0,
passoFaixa: 0.05,
amostraFaixa: 0.10,
passagemMin: 1.50,
portaNaDivisa: 0.6,
loteProfundo: 1.3
};
function l(O, P) { return O && O[P] != null && isFinite(Number(O[P])) ? Number(O[P]) : k[P]; }
function m(O, P) {
var Q = false;
for (var R = 0, S = P.length - 1; R < P.length; S = R++) {
var T = P[R], U = P[S];
if (((T.z > O.z) !== (U.z > O.z)) && (O.x < (U.x - T.x) * (O.z - T.z) / ((U.z - T.z) || h) + T.x)) Q = !Q;
}
return Q;
}
function n(O, P, Q) { var R = Q.x - P.x, S = Q.z - P.z, T = R * R + S * S, U = T > 0 ? ((O.x - P.x) * R + (O.z - P.z) * S) / T : 0; U = Math.max(0, Math.min(1, U)); var V = P.x + R * U, W = P.z + S * U; return Math.sqrt((O.x - V) * (O.x - V) + (O.z - W) * (O.z - W)); }
function o(O, P, Q) {
if (!P) return false;
var R = O.esp / 2 + l(Q, "tolDivisa"), S = P.contorno;
for (var T = 0; T < S.length; T++) { var U = S[T], V = S[(T + 1) % S.length]; if (n(O.p1, U, V) <= R && n(O.p2, U, V) <= R) return true; }
return false;
}
function p(O, P) {
if (P && P.paredes) return P.paredes;
if (O && O._impParedes) return O._impParedes;
var Q = c(), R = Q ? d(Q.obstaculosDoBim(O, null).paredes) : [], S = s(O), T = P && P.parametros;
var U = R.map(function (V) { return { id: V.id, p1: { x: e(V.p1.x, 0), z: e(V.p1.z, 0) }, p2: { x: e(V.p2.x, 0), z: e(V.p2.z, 0) }, esp: e(V.espessura, 0), base: e(V.base, 0), altura: e(V.altura, 0) }; })
.filter(function (V) { return i(V.p1, V.p2) > h && !o(V, S, T); });
try { Object.defineProperty(O, "_impParedes", { value: U, enumerable: false, configurable: true }); } catch (V) {}
return U;
}
function q(O, P, Q, R, S) {
for (var T = 0; T < R.length; T++) {
var U = R[T], V = U.p2.x - U.p1.x, W = U.p2.z - U.p1.z, X = P * W - Q * V;
if (Math.abs(X) < h) continue;
var Y = U.p1.x - O.x, Z = U.p1.z - O.z, _ = (Y * W - Z * V) / X, $ = (Y * Q - Z * P) / X;
if (_ > h && _ <= S && $ >= -h && $ <= 1 + h) return true;
}
return false;
}
function r(O, P, Q) {
Q = Q || {};
var R = d(O && O.ambientes).filter(function (W) { return W && W.calc && d(W.calc.contorno).length >= 3 && m(P, W.calc.contorno); })[0];
if (R) return { dentro: true, ambiente: R.id, motivo: "dentro do ambiente " + (R.nome || R.id) };
var S = p(O, Q), T = l(Q.parametros, "alcance");
var U = S.filter(function (W) { return n(P, W.p1, W.p2) < W.esp / 2 - h; })[0];
if (U) return { dentro: true, parede: U.id, motivo: "dentro da parede " + U.id };
var V = q(P, 1, 0, S, T) && q(P, -1, 0, S, T) && q(P, 0, 1, S, T) && q(P, 0, -1, S, T);
return V ? { dentro: true, motivo: "cercado por paredes nas quatro direções (cômodo fechado)" } : { dentro: false, motivo: "área externa" };
}
function s(O) {
var P = O && O.terreno, Q = P ? d(P.divisas).filter(function (R) { return d(R.contorno).length >= 3; })[0] : null;
return Q ? { id: Q.id, contorno: Q.contorno.map(function (R) { return { x: e(R.x, 0), z: e(R.z, 0) }; }) } : null;
}
function t(O, P) { var Q = Infinity; for (var R = 0; R < P.length; R++) Q = Math.min(Q, n(O, P[R], P[(R + 1) % P.length])); return Q; }
function u(O, P) {
var Q = p(O, P), R = [], S = [];
Q.forEach(function (T) { var U = T.esp / 2; [T.p1, T.p2].forEach(function (V) { R.push(V.x - U, V.x + U); S.push(V.z - U, V.z + U); }); });
if (!R.length) return null;
return { x0: Math.min.apply(null, R), x1: Math.max.apply(null, R), z0: Math.min.apply(null, S), z1: Math.max.apply(null, S), paredes: Q };
}
function v(O, P, Q) {
Q = Q || {};
var R = Q.parametros || {}, S = p(O, Q), T = e(Q.raio, 0), U = e(Q.afast, l(R, "afastamentoCaixa"));
var V = s(O), W = l(R, "margemLote"), X = l(R, "folgaParede"), Y = l(R, "sonda"), Z = null, _ = [];
S.forEach(function ($) {
var aa = $.p2.x - $.p1.x, ba = $.p2.z - $.p1.z, ca = Math.sqrt(aa * aa + ba * ba), da = { x: aa / ca, z: ba / ca };
[1, -1].forEach(function (ea) {
var fa = { x: -da.z * ea, z: da.x * ea };
var ga = (P.x - $.p1.x) * da.x + (P.z - $.p1.z) * da.z, ha = T + l(R, "pontaParede"), ia = ca - ha;
if (ia < ha) return;
var ja = Math.max(ha, Math.min(ia, ga)); if (Math.abs(ga - ja) < 0.10 && ga > 0 && ga < ca) ja = ga;
var ka = { x: $.p1.x + da.x * ja, z: $.p1.z + da.z * ja };
var la = { x: ka.x + fa.x * ($.esp / 2 + Y), z: ka.z + fa.z * ($.esp / 2 + Y) };
if (r(O, la, { paredes: S, parametros: R }).dentro) return;
var ma = Math.max(U, T + X), na = "padrão: " + U.toFixed(2).replace(".", ",") + " m da face externa";
if (V) {
var oa = ma;
while (ma > T + X + h) { var pa = { x: ka.x + fa.x * ($.esp / 2 + ma), z: ka.z + fa.z * ($.esp / 2 + ma) }; if (m(pa, V.contorno) && t(pa, V.contorno) >= T + W - h) break; ma = g(ma - 0.05); }
var qa = { x: ka.x + fa.x * ($.esp / 2 + ma), z: ka.z + fa.z * ($.esp / 2 + ma) };
if (!m(qa, V.contorno)) return;
na = ma < oa - h ? "lote " + V.id + ": recuada para caber (" + ma.toFixed(2).replace(".", ",") + " m da face)" : "dentro do lote " + V.id;
}
var ra = null, sa = T + X;
for (var ta = ma; ta >= sa - h; ta = g(ta - 0.05)) {
var ua = { x: g(ka.x + fa.x * ($.esp / 2 + ta)), z: g(ka.z + fa.z * ($.esp / 2 + ta)) };
if (r(O, ua, { paredes: S, parametros: R }).dentro) continue;
if (S.some(function (xa) { return n(ua, xa.p1, xa.p2) < xa.esp / 2 + T + X - h; })) continue;
if (d(Q.evitar).some(function (xa) { return i(xa, ua) < e(xa.r, 0) + T + X - h; })) continue;
ra = ua; if (ta < ma - h) na = "corredor estreito: " + ta.toFixed(2).replace(".", ",") + " m da face"; ma = ta; break;
}
if (!ra) return;
if (V && t(ra, V.contorno) < Math.max(T, X) - h) return;
var va = i(P, ka) + Math.abs(ga - ja) + ma * 0.1;
if ((P.x - ka.x) * fa.x + (P.z - ka.z) * fa.z < -h) va += 0.001;
var wa = { x: ra.x, z: ra.z, parede: $.id, normal: { x: g(fa.x), z: g(fa.z) }, pe: { x: g(ka.x), z: g(ka.z) }, afast: g(ma), origem: na, custo: va, motivo: "junto à parede externa " + $.id + " (" + na + ")" };
_.push(wa);
if (!Z || va < Z.custo - h) Z = wa;
});
});
if (Q.todos) return _.sort(function ($, aa) { return $.custo - aa.custo; });
return Z;
}
function w(O, P, Q, R) {
var S = Math.max(2, Math.ceil(i(P, Q) / 0.10));
for (var T = 1; T < S; T++) { var U = T / S, V = { x: P.x + (Q.x - P.x) * U, z: P.z + (Q.z - P.z) * U }; if (r(O, V, R).dentro) return true; }
return false;
}
function x(O) { var P = 0; for (var Q = 1; Q < O.length; Q++) P += i(O[Q - 1], O[Q]); return P; }
function y(O, P) { return [{ x: O.x0 - P, z: O.z0 - P }, { x: O.x1 + P, z: O.z0 - P }, { x: O.x1 + P, z: O.z1 + P }, { x: O.x0 - P, z: O.z1 + P }]; }
function z(O, P) {
var Q = null, R = 0;
for (var S = 0; S < 4; S++) {
var T = O[S], U = O[(S + 1) % 4], V = i(T, U), W = V > 0 ? Math.max(0, Math.min(1, ((P.x - T.x) * (U.x - T.x) + (P.z - T.z) * (U.z - T.z)) / (V * V))) : 0;
var X = { x: T.x + (U.x - T.x) * W, z: T.z + (U.z - T.z) * W }, Y = i(P, X);
if (!Q || Y < Q.d - h) Q = { d: Y, s: R + W * V, q: X, lado: S };
R += V;
}
return Q;
}
function A(O, P, Q, R) {
var S = [], T = 0;
for (var U = 0; U < 4; U++) {
var V = P[U], W = P[(U + 1) % 4], X = i(V, W), Y = X > 0 ? Math.max(0, Math.min(1, ((Q.x - V.x) * (W.x - V.x) + (Q.z - V.z) * (W.z - V.z)) / (X * X))) : 0;
var Z = { x: V.x + (W.x - V.x) * Y, z: V.z + (W.z - V.z) * Y };
S.push({ d: i(Q, Z), s: T + Y * X, q: Z, lado: U, cruza: w(O, Q, Z, R) });
T += X;
}
S.sort(function (_, $) { return (_.cruza ? 1 : 0) - ($.cruza ? 1 : 0) || _.d - $.d; });
return S[0];
}
function B(O, P, Q, R) {
var S = [], T = 0;
for (var U = 0; U < 4; U++) {
var V = P[U], W = P[(U + 1) % 4], X = i(V, W), Y = X > 0 ? ((Q.x - V.x) * (W.x - V.x) + (Q.z - V.z) * (W.z - V.z)) / (X * X) : 0;
if (Y * X > 0.05 && (1 - Y) * X > 0.05) {
var Z = { x: V.x + (W.x - V.x) * Y, z: V.z + (W.z - V.z) * Y }; if (!w(O, Q, Z, R)) S.push({ s: T + Y * X, q: Z, lado: U, d: i(Q, Z) }); }
T += X;
}
if (!S.length) { var _ = z(P, Q); S.push({ s: _.s, q: _.q, lado: _.lado, d: _.d }); }
return S;
}
function C(O, P, Q, R) {
var S = 0, T = [0]; for (var U = 0; U < 4; U++) { S += i(O[U], O[(U + 1) % 4]); T.push(S); }
function V(_) { _ = ((_ % S) + S) % S; for (var $ = 0; $ < 4; $++) if (_ <= T[$ + 1] + h) { var aa = (_ - T[$]) / ((T[$ + 1] - T[$]) || 1); return { x: O[$].x + (O[($ + 1) % 4].x - O[$].x) * aa, z: O[$].z + (O[($ + 1) % 4].z - O[$].z) * aa }; } return O[0]; }
var W = R > 0 ? ((Q - P) % S + S) % S : ((P - Q) % S + S) % S, X = [V(P)];
var Y = T.slice(0, 4).map(function (_) { return _; });
var Z = Y.map(function (_) { return { c: _, k: R > 0 ? ((_ - P) % S + S) % S : ((P - _) % S + S) % S }; }).filter(function (_) { return _.k > h && _.k < W - h; }).sort(function (_, $) { return _.k - $.k; });
Z.forEach(function (_) { X.push(V(_.c)); });
X.push(V(Q));
return { pontos: X, L: W, P: S };
}
function D(O, P, Q, R) {
R = R || {};
var S = { paredes: p(O, R), parametros: R.parametros };
var T = Math.abs(P.x - Q.x) < 0.01 || Math.abs(P.z - Q.z) < 0.01;
function U(ba) { var ca = ba.length, da = ba[ca - 1].x - ba[ca - 2].x, ea = ba[ca - 1].z - ba[ca - 2].z, fa = Math.sqrt(da * da + ea * ea) || 1; return d(R.ocupadas).some(function (ga) { return (da * ga.x + ea * ga.z) / fa > 0.85; }) ? 50 : 0; }
if (T && !w(O, P, Q, S)) return [P, Q];
var V = [{ x: Q.x, z: P.z }, { x: P.x, z: Q.z }].map(function (ba) { return [P, ba, Q]; })
.filter(function (ba) { return !r(O, ba[1], S).dentro && !w(O, ba[0], ba[1], S) && !w(O, ba[1], ba[2], S); })
.sort(function (ba, ca) { return x(ba) + U(ba) - x(ca) - U(ca); });
if (V.length) return V[0];
if (!w(O, P, Q, S)) return [P, Q];
var W = u(O, S); if (!W) return [P, Q];
var X = y(W, e(R.afast, l(R.parametros, "afastamentoCaixa"))), Y = z(X, P), Z = z(X, Q);
var _ = C(X, Y.s, Z.s, 1), $ = C(X, Y.s, Z.s, -1), aa = _.L <= $.L ? _ : $;
return [P].concat(aa.pontos).concat([Q]).filter(function (ba, ca, da) { return ca === 0 || i(ba, da[ca - 1]) > 0.01; });
}
function E(O) { var P = O && O.saidaPonto; return !!P && isFinite(e(P.x, NaN)) && isFinite(e(P.z, NaN)); }
var F = 0.60;
function G(O, P) {
if (!E(P) || O.length < 2) return O;
var Q = { x: g(e(P.saidaPonto.x, 0)), z: g(e(P.saidaPonto.z, 0)) }, R = O[O.length - 1], S = O[O.length - 2], T = i(R, Q);
if (T < 0.01) return O;
var U = i(R, S) || 1, V = Math.abs((Q.x - S.x) * (R.z - S.z) - (Q.z - S.z) * (R.x - S.x)) / U, W = (Q.x - S.x) * (R.x - S.x) + (Q.z - S.z) * (R.z - S.z) > 0;
if (T < F || (V < 0.05 && W)) { var X = O.slice(0, -1); if (V < 0.05 && W) X.push(Q); else X.push(R); return X; }
return O.concat([Q]);
}
function H(O, P, Q, R) {
var S = R.parametros || {}, T = ["z0", "x1", "z1", "x0"];
if (E(S)) return { lado: Y(S.saidaPonto), origem: "a última caixa no lugar que você marcou" };
if (S.ladoSaida && T.indexOf(S.ladoSaida) >= 0) return { lado: S.ladoSaida, origem: "parâmetro \"lado da rua / saída do esgoto\"" };
var U = c(), V = U ? d(U.obstaculosDoBim(O, typeof R.avaliarFam === "function" ? R.avaliarFam : null).aberturas).filter(function (ka) { return ka.tipo === "porta"; }) : [], W = p(O, R);
var X = V.map(function (ka) {
var la = { x: (ka.p1.x + ka.p2.x) / 2, z: (ka.p1.z + ka.p2.z) / 2 }, ma = ka.p2.x - ka.p1.x, na = ka.p2.z - ka.p1.z, oa = Math.sqrt(ma * ma + na * na) || 1, pa = { x: -na / oa, z: ma / oa }, qa = e(ka.espessura, 0.15) / 2 + l(S, "sonda");
var ra = !r(O, { x: la.x + pa.x * qa, z: la.z + pa.z * qa }, { paredes: W }).dentro, sa = !r(O, { x: la.x - pa.x * qa, z: la.z - pa.z * qa }, { paredes: W }).dentro;
return ra !== sa ? la : null;
}).filter(Boolean);
function Y(ka) { var la = { z0: Math.abs(ka.z - P.z0), x1: Math.abs(ka.x - P.x1), z1: Math.abs(ka.z - P.z1), x0: Math.abs(ka.x - P.x0) }; return T.slice().sort(function (ma, na) { return la[ma] - la[na]; })[0]; }
var Z = s(O);
var _ = Z ? V.filter(function (ka) { var la = { x: (ka.p1.x + ka.p2.x) / 2, z: (ka.p1.z + ka.p2.z) / 2 }; return t(la, Z.contorno) <= e(ka.espessura, 0.15) / 2 + l(S, "tolDivisa"); }) : [];
if (_.length) return { lado: Y({ x: (_[0].p1.x + _[0].p2.x) / 2, z: (_[0].p1.z + _[0].p2.z) / 2 }), origem: "portão no muro da divisa (" + _[0].id + ")" };
if (Z) {
var $ = Z.contorno.map(function (ka) { return ka.x; }), aa = Z.contorno.map(function (ka) { return ka.z; });
var ba = Math.max.apply(null, $) - Math.min.apply(null, $), ca = Math.max.apply(null, aa) - Math.min.apply(null, aa);
var da = Math.min(ba, ca), ea = Math.max(ba, ca), fa = ca >= ba ? ["z0", "z1"] : ["x0", "x1"];
if (da > h && ea >= l(S, "loteProfundo") * da) {
var ga = X.filter(function (ka) { return fa.indexOf(Y(ka)) < 0 && t(ka, Z.contorno) <= l(S, "portaNaDivisa") + h; });
if (!ga.length) {
var ha = X.length ? Y(X[0]) : null;
if (ha && fa.indexOf(ha) >= 0) return { lado: ha, origem: "porta de entrada na testada do lote", pendente: true };
if (fa.indexOf("z1") >= 0) return { lado: "z1", origem: "lote profundo: a rua na testada, embaixo na planta (convenção RA)", pendente: true };
} else return { lado: Y(ga[0]), origem: "porta de entrada na divisa lateral (lote de esquina?): confirme o lado da rua", pendente: true };
}
}
if (X.length) return { lado: Y(X[0]), origem: "porta de entrada na parede externa" };
var ia = {}; Q.forEach(function (ka) { var la = Y(ka); ia[la] = (ia[la] || 0) + 1; });
var ja = T.slice().sort(function (ka, la) { return (ia[la] || 0) - (ia[ka] || 0); })[0];
return { lado: ja, origem: "sem porta externa nem frente informada: o lado com mais saídas", pendente: true };
}
function I(O, P, Q) {
Q = Q || {};
var R = Q.parametros || {}, S = s(O); if (!S) return null;
var T = Q.paredes || p(O, Q), U = e(Q.raio, 0), V = l(R, "folgaParede"), W = U + l(R, "margemLote");
var X = S.contorno.map(function (wa) { return wa.x; }), Y = S.contorno.map(function (wa) { return wa.z; });
var Z = { x0: Math.min.apply(null, X), x1: Math.max.apply(null, X), z0: Math.min.apply(null, Y), z1: Math.max.apply(null, Y) };
var _ = P === "z0" || P === "z1";
var $ = Z[P], aa = _ ? (P === "z1" ? Z.z0 : Z.z1) : (P === "x1" ? Z.x0 : Z.x1), ba = $ > aa ? 1 : -1;
var ca = _ ? [{ lado: "x0", div: Z.x0, s: 1 }, { lado: "x1", div: Z.x1, s: -1 }] : [{ lado: "z0", div: Z.z0, s: 1 }, { lado: "z1", div: Z.z1, s: -1 }];
var da = _ ? Z.x1 - Z.x0 : Z.z1 - Z.z0, ea = l(R, "passoFaixa"), fa = l(R, "amostraFaixa");
var ga = aa + ba * W, ha = $ - ba * W, ia = Math.floor(Math.abs(ha - ga) / fa + h);
if (ia < 2) return null;
function ja(wa, xa) { return _ ? { x: wa, z: xa } : { x: xa, z: wa }; }
var ka = u(O, { paredes: T }); if (!ka) return null;
var la = _ ? ka.z0 : ka.x0, ma = _ ? ka.z1 : ka.x1, na = -1, oa = -1;
for (var pa = 0; pa <= ia; pa++) { var qa = ga + ba * fa * pa; if (qa >= la - h && qa <= ma + h) { if (na < 0) na = pa; oa = pa; } }
if (na < 0) return null;
function ra(wa) {
if (!m(wa, S.contorno)) return false;
if (T.some(function (xa) { return n(wa, xa.p1, xa.p2) < xa.esp / 2 + U + V - h; })) return false;
return !r(O, wa, { paredes: T, parametros: R }).dentro;
}
var sa = null, ta = {};
ca.forEach(function (wa) {
for (var xa = W; xa <= Math.min(l(R, "faixaMax"), da / 2) + h; xa = g(xa + ea)) {
var ya = wa.div + wa.s * xa, za = 0, Aa = -1, Ba = null;
for (var Ca = 0; Ca <= ia + 1; Ca++) {
var Da = Ca >= na && Ca <= oa && ra(ja(ya, ga + ba * fa * Ca));
if (Da) { if (Aa < 0) Aa = Ca; continue; }
if (Aa >= 0) {
var Ea = Ca - 1, Fa = Aa <= na, Ga = Ea >= oa, Ha = (Ea - Aa) * fa;
if ((!Fa || Ga) && (!Ba || Ha > Ba.comp + h)) Ba = { comp: Ha, de: ga + ba * fa * Aa, ate: ga + ba * fa * Ea };
Aa = -1;
}
}
if (!Ba || Ba.comp < l(R, "passagemMin") - h) continue;
(ta[wa.lado] = ta[wa.lado] || []).push({ c: xa, u: g(ya), comp: Ba.comp, de: Ba.de, ate: Ba.ate });
if (!sa || Ba.comp > sa.comp + h) sa = { lado: wa.lado, comp: Ba.comp };
}
});
if (!sa) return null;
var ua = ta[sa.lado].filter(function (wa) { return wa.comp >= sa.comp - h; }), va = ua[Math.floor((ua.length - 1) / 2)];
return { lado: sa.lado, eixo: va.u, recuo: g(va.c), comprimento: g(va.comp), de: g(va.de), ate: g(va.ate), porZ: _, tFrente: g(ha), tFundo: g(ga), sT: ba };
}
function J(O, P, Q) {
var R = Math.max(2, Math.ceil(i(P, Q) / 0.10)), S = {}, T = [];
for (var U = 0; U <= R; U++) {
var V = { x: P.x + (Q.x - P.x) * U / R, z: P.z + (Q.z - P.z) * U / R };
d(O && O.ambientes).forEach(function (W) { if (W && W.calc && d(W.calc.contorno).length >= 3 && !S[W.id] && m(V, W.calc.contorno)) { S[W.id] = 1; T.push(W.nome || W.id); } });
}
return T;
}
function K(O, P, Q) {
Q = Q || {};
var R = Q.parametros || {}, S = { paredes: p(O, Q), parametros: R }, T = u(O, S), U = [];
if (!T || !d(P).length) return null;
var V = e(Q.afast, l(R, "afastamentoCaixa")), W = s(O);
if (W) {
var X = e(Q.raio, 0);
var Y = function (sa) { return !m(sa, W.contorno) || t(sa, W.contorno) < X + l(R, "margemLote") - h; };
while (V > X + l(R, "folgaParede") + h && y(T, V).some(Y)) V = g(V - 0.05);
if (y(T, V).some(Y)) {
var Z = H(O, T, P, Q), _ = I(O, Z.lado, { parametros: R, raio: X, paredes: S.paredes });
if (_) {
var $ = d(Q.aparelhos).length ? d(Q.aparelhos) : d(P);
var aa = $.map(function (sa) { return _.porZ ? e(sa.z, 0) : e(sa.x, 0); });
var ba = aa.length ? (_.sT > 0 ? Math.min.apply(null, aa) : Math.max.apply(null, aa)) : _.tFundo;
ba = _.sT > 0 ? Math.max(_.tFundo, Math.min(ba, _.tFrente - 1)) : Math.min(_.tFundo, Math.max(ba, _.tFrente + 1));
var ca = _.porZ ? { x: _.eixo, z: g(ba) } : { x: g(ba), z: _.eixo }, da = _.porZ ? { x: _.eixo, z: _.tFrente } : { x: _.tFrente, z: _.eixo };
var ea = J(O, ca, da);
var fa = [{ chave: "implantacao.passagem_lateral", motivo: "a edificação ocupa o lote: o coletor vai pela passagem lateral (lado " + _.lado + ", eixo a " + j(_.recuo) + " m da divisa; faixa livre de " + j(_.comprimento) + " m) até a frente" +
(ea.length ? " e passa SOB O PISO de " + ea.join(", ") + " — tubo enterrado sob o contrapiso, caixas de inspeção com tampa no piso acabado desses cômodos (NBR 8160 4.2.6.2): confirme com o projetista" : "") }];
if (Z.pendente) fa.push({ chave: "implantacao.saida", motivo: "saída da rede: " + Z.origem + " — informe o \"lado da rua / saída do esgoto\" no Traçar automaticamente" });
var ga = G([ca, da], R); return { pontos: ga, saida: ga[ga.length - 1], lado: Z.lado, origemSaida: Z.origem, afast: _.recuo, lateral: true, passagem: _, sobComodos: ea, pendencias: fa };
}
return { pontos: null, semRecuo: true, pendencias: [{ chave: "implantacao.sem_recuo", motivo: "a edificação ocupa o lote de divisa a divisa: não há recuo em volta para o coletor proposto nem passagem lateral livre — desenhe a linha da rede (Instalações › Linha da rede) pelo caminho da obra (corredor lateral até a frente)" }] };
}
}
var ha = y(T, V), ia = H(O, T, P, Q);
var ja = { z0: 0, x1: 1, z1: 2, x0: 3 }[ia.lado], ka = ha[ja], la = ha[(ja + 1) % 4];
var ma = C(ha, 0, 0, 1).P, na = P.map(function (sa) { return B(O, ha, sa, S); });
var oa = [ka, la, { x: (ka.x + la.x) / 2, z: (ka.z + la.z) / 2 }].map(function (sa) { return z(ha, sa).s; });
if (E(R)) oa = [z(ha, R.saidaPonto).s];
else na.forEach(function (sa) { sa.forEach(function (ta) { if (ta.lado === ja) oa.push(ta.s); }); });
var pa = null;
oa.forEach(function (sa) {
[1, -1].forEach(function (ta) {
var ua = 0, va = true;
na.forEach(function (ya) { var za = null; ya.forEach(function (Aa) { var Ba = ta > 0 ? ((sa - Aa.s) % ma + ma) % ma : ((Aa.s - sa) % ma + ma) % ma; if (za == null || Ba < za) za = Ba; }); if (za == null) va = false; else ua = Math.max(ua, za); });
if (!va) return;
var wa = ta > 0 ? sa - ua : sa + ua, xa = C(ha, wa, sa, ta);
if (!pa || ua < pa.Lc - 0.01) { xa.Lc = ua; pa = xa; }
});
});
var qa = pa.pontos[pa.pontos.length - 1];
var ra = pa.pontos.map(function (sa) { return { x: g(sa.x), z: g(sa.z) }; }).filter(function (sa, ta, ua) { return ta === 0 || i(sa, ua[ta - 1]) > 0.01; });
if (ra.length < 2) ra = [{ x: g(qa.x), z: g(qa.z) }, { x: g(qa.x + (la.x - ka.x) * 0.05), z: g(qa.z + (la.z - ka.z) * 0.05) }];
ra = G(ra, R);
if (ia.pendente) U.push({ chave: "implantacao.saida", motivo: "saída da rede: " + ia.origem + " — confirme o lado da rua (frente do lote) e a posição do coletor público (a caixa de inspeção geral fica perto da frente; NBR 8160 4.2.6.2)" });
return { pontos: ra, saida: ra[ra.length - 1], lado: ia.lado, origemSaida: ia.origem, afast: V, pendencias: U };
}
function L(O) { var P = JSON.stringify(d(O).map(function (S) { return [Math.round(e(S.x, 0) * 10000), Math.round(e(S.z, 0) * 10000)]; })), Q = 5381, R; for (R = 0; R < P.length; R++) Q = ((Q << 5) + Q + P.charCodeAt(R)) | 0; return String(Q); }
function M(O, P, Q) {
Q = Q || {};
var R = Q.parametros || {};
if (R.redeAutomatica === false) return { op: null, motivo: "rede automática desligada" };
if (d(O && O.hidRedes).length) return { op: null, motivo: "o modelo já tem linha da rede" };
var S = d(O && O.instalacoes && O.instalacoes.pecas).some(function (Y) { return Y.peca === "caixa_inspecao"; }) ||
d(O && O.familias).some(function (Y) { return /caixa-inspecao/.test(String(Y.famId)); });
if (S) return { op: null, motivo: "o modelo já tem caixa de inspeção do usuário" };
var T = e(Q.raio, 0), U = d(P).map(function (Y) { var Z = v(O, { x: e(Y.x, 0), z: e(Y.z, 0) }, { raio: T, parametros: R }); return Z ? { x: Z.x, z: Z.z } : null; }).filter(Boolean);
if (!U.length && !s(O)) return { op: null, motivo: "sem parede externa perto dos aparelhos" };
var V = d(P).map(function (Y) { return { x: e(Y.x, 0), z: e(Y.z, 0) }; });
var W = K(O, U.length ? U : V, { raio: T, parametros: R, aparelhos: V, avaliarFam: Q.avaliarFam });
if (!W) return { op: null, motivo: "sem paredes para achar o recuo" };
if (W.semRecuo) return { op: null, motivo: W.pendencias[0].motivo, linha: W };
var X = { op: "hidRede", id: Q.id || "rede-auto", pontos: W.pontos, baldrame: Q.baldrame || "por_baixo", auto: true };
X.autoSig = L(X.pontos);
if (W.lateral) X.lateral = true;
return { op: X, linha: W,
motivo: W.lateral ? "eixo do coletor pela passagem lateral (lado " + W.passagem.lado + ", a " + j(W.afast) + " m da divisa), reto até a frente, saída no lado " + W.lado + " (" + W.origemSaida + ")"
: "eixo do coletor pela área externa, a " + W.afast.toFixed(2).replace(".", ",") + " m das paredes externas, saída no lado " + W.lado + " (" + W.origemSaida + ")" };
}
var N = { VERSAO: 1, redeProposta: M, assinaturaLinha: L, GEO_IMP: k, dentro: r, posicaoExterna: v, caminhoExterno: D, linhaRede: K, contorno: u, lote: s,
_int: { passagemLateral: I, comodosNoCaminho: J, projAnelExterno: A, dentroPoli: m, paredes: p, anel: y, trechoAnel: C, projAnel: z, cruzaDentro: w, ladoFrente: H } };
a.HidImplantacao = N;
if (typeof module !== "undefined" && module.exports) module.exports = N;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
