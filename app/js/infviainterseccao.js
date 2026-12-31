/*RA:944e703c0d14f2107e6f8031fc41ad75:500be40a10a726986c353eb437bd1e49*/
(function (a) {
"use strict";
function b(O, P) { O = Number(O); return isFinite(O) ? O : P; }
var c = 6.0, d = "valor inicial de catálogo comum — confirmar com o padrão da prefeitura";
function e(O) { return [Math.sin(O), -Math.cos(O)]; }
function f(O) { return [Math.cos(O), Math.sin(O)]; }
function g(O, P) { return O[0] * P[0] + O[1] * P[1]; }
function h(O) { var P = 0, Q = O.length; for (var R = 0; R < Q; R++) { var S = O[R], T = O[(R + 1) % Q]; P += S[0] * T[1] - T[0] * S[1]; } return P / 2; }
function i(O, P, Q, R) {
var S = f(O.az), T = f(P.az), U = Q * O.hw + g(O.p, S), V = R * P.hw + g(P.p, T);
var W = S[0] * T[1] - S[1] * T[0]; if (Math.abs(W) < 1e-9) return null;
return [(U * T[1] - V * S[1]) / W, (S[0] * V - T[0] * U) / W];
}
function j(O, P, Q, R, S, T) {
var U = Math.max(0.5, b(S, c)), V = f(O.az), W = f(P.az), X = V[0] * W[1] - V[1] * W[0];
if (Math.abs(X) < 1e-9) return null;
var Y = Q * (O.hw + U) + g(O.p, V), Z = R * (P.hw + U) + g(P.p, W);
var _ = [(Y * W[1] - Z * V[1]) / X, (V[0] * Z - W[0] * Y) / X];
var $ = [_[0] - Q * U * V[0], _[1] - Q * U * V[1]], aa = [_[0] - R * U * W[0], _[1] - R * U * W[1]];
var ba = [$[0] - _[0], $[1] - _[1]], ca = [aa[0] - _[0], aa[1] - _[1]];
var da = Math.acos(Math.max(-1, Math.min(1, g(ba, ca) / (U * U)))), ea = Math.PI - da;
var fa = (ba[0] * ca[1] - ba[1] * ca[0]) >= 0 ? 1 : -1, ga = Math.atan2(ba[1], ba[0]), ha = Math.max(6, Math.ceil(da * U / b(T, 0.4))), ia = [], ja;
for (ja = 0; ja <= ha; ja++) { var ka = ga + fa * da * ja / ha; ia.push([_[0] + U * Math.cos(ka), _[1] + U * Math.sin(ka)]); }
ia[0] = $; ia[ha] = aa;
var la = i(O, P, Q, R), ma = ia[Math.round(ha / 2)];
var na = ga + fa * da / 2, oa = [_[0] + U * Math.cos(na), _[1] + U * Math.sin(na)], pa = [-fa * Math.sin(na), fa * Math.cos(na)];
var qa = [la].concat(ia);
return { quadrante: [Q, R], raio: U, centro: _, canto: la, tA: $, tB: aa, phi: da, alfa: ea, tangente: U * Math.tan(da / 2), comprimentoArco: U * da, arco: ia,
sA: g([$[0] - O.p[0], $[1] - O.p[1]], e(O.az)), sB: g([aa[0] - P.p[0], aa[1] - P.p[1]], e(P.az)),
areaAcrescida: Math.abs(h(qa)), poligonoPavimento: qa,
rampa: { ponto: oa, tang: pa, fora: [(_[0] - oa[0]) / U, (_[1] - oa[1]) / U], tipo: "diagonal" } };
}
function k(O) {
O = O || {}; var P = O.principal, Q = O.secundaria, R = O.tipo === "T" ? "T" : "cruz", S = [], T = [];
if (!P || !Q) return { ok: false, avisos: ["Informe a via principal e a secundária."], esquinas: [] };
var U = b(O.raio, c); if (O.raio == null) T.push("Raio de esquina " + U.toFixed(2).replace(".", ",") + " m: " + d + ".");
var V = Math.abs(((Q.az - P.az) % Math.PI + Math.PI) % Math.PI); if (V > Math.PI / 2) V = Math.PI - V;
if (V < 60 * Math.PI / 180 - 1e-9) S.push("Interseção a " + (V * 180 / Math.PI).toFixed(1).replace(".", ",") + "°: o encontro de vias costuma ser feito o mais próximo possível de 90° — confira o traçado.");
var W = [], X = O.lado < 0 ? -1 : 1;
if (R === "cruz") W = [[1, 1], [1, -1], [-1, 1], [-1, -1]]; else W = [[X, 1], [X, -1]];
var Y = W.map(function (_) { return j(P, Q, _[0], _[1], U, O.passoArco); }).filter(function (_) { return !!_; });
var Z = 0; Y.forEach(function (_) { Z += _.areaAcrescida; });
return { ok: Y.length === W.length, tipo: R, raio: U, esquinas: Y, areaAcrescida: Z, avisos: S, pendencias: T,
fonte: "geometria de concordância circular (filete tangente às duas faces de meio-fio); raio: " + d };
}
function l(O, P) { if (typeof window !== "undefined" && window[O]) return window[O]; if (typeof a !== "undefined" && a[O]) return a[O]; if (typeof require === "function") { try { return require(P); } catch (Q) {} } return null; }
function m() { return l("InfEixo", "./infeixo.js"); }
function n() { return l("InfEixoPerfil", "./infeixoperfil.js"); }
function o() { return l("InfViaSecao", "./infviasecao.js"); }
function p() { return l("InfFamilias", "./inffamilias.js"); }
function q() { return l("InfViaCorredor", "./infviacorredor.js"); }
function r(O) { return Array.isArray(O) ? O : []; }
function s(O, P) { return (Math.round(O * Math.pow(10, P)) / Math.pow(10, P)).toFixed(P).replace(".", ","); }
function t(O, P) { return Math.sqrt((O[0] - P[0]) * (O[0] - P[0]) + (O[1] - P[1]) * (O[1] - P[1])); }
function u(O, P, Q) { var R = false, S = O.length; for (var T = 0, U = S - 1; T < S; U = T++) { if (((O[T][1] > Q) !== (O[U][1] > Q)) && (P < (O[U][0] - O[T][0]) * (Q - O[T][1]) / (O[U][1] - O[T][1]) + O[T][0])) R = !R; } return R; }
function v(O, P) {
var Q = P > 0 ? O.lado : O.ladoE, R = 0, S, T;
for (S = 0; S < Q.length; S++) { T = Q[S]; if (T.tipo === "meio_fio") { if (T.sentido === "desce") { R += T.base - T.topo; continue; } break; } R += T.largura; }
return R;
}
function w(O, P, Q) { var R = P > 0 ? O.lado : O.ladoE, S = null; R.forEach(function (T) { if (!S && T.tipo === Q && (Q !== "meio_fio" || T.sentido !== "desce")) S = T; }); return S; }
function x(O, P) {
var Q = m(), R = Q.polilinha(O, 2), S = Q.polilinha(P, 2), T, U;
function V(la, ma) { return [Math.min(la.x, ma.x), Math.min(la.z, ma.z), Math.max(la.x, ma.x), Math.max(la.z, ma.z)]; }
for (T = 0; T + 1 < R.length; T++) {
var W = V(R[T], R[T + 1]);
for (U = 0; U + 1 < S.length; U++) {
var X = V(S[U], S[U + 1]); if (W[2] < X[0] || X[2] < W[0] || W[3] < X[1] || X[3] < W[1]) continue;
var Y = R[T].x, Z = R[T].z, _ = R[T + 1].x - Y, $ = R[T + 1].z - Z, aa = S[U].x, ba = S[U].z, ca = S[U + 1].x - aa, da = S[U + 1].z - ba, ea = _ * da - $ * ca;
if (Math.abs(ea) < 1e-12) continue;
var fa = ((aa - Y) * da - (ba - Z) * ca) / ea, ga = ((aa - Y) * $ - (ba - Z) * _) / ea;
if (fa < -1e-9 || fa > 1 + 1e-9 || ga < -1e-9 || ga > 1 + 1e-9) continue;
var ha = Y + fa * _, ia = Z + fa * $, ja = Q.estacaDe(O, ha, ia), ka = Q.estacaDe(P, ha, ia);
return { x: ha, z: ia, s1: ja.s, s2: ka.s, az1: ja.az, az2: ka.az };
}
}
return null;
}
function y(O) {
O = O || {}; var P = m(), Q = o(), R = [], S = [];
var T = { ok: false, avisos: R, pendencias: S, lados: [] };
if (!O.A1 || !O.A1.ok || !O.A2 || !O.A2.ok) { T.motivo = "Eixo inválido."; return T; }
var U = O.ponto ? O.ponto : x(O.A1, O.A2); if (!U) { T.motivo = "Os dois eixos não se cruzam."; return T; }
var V = O.tipo === "T" ? "T" : "cruz", W = Q.normalizar(O.tipoA), X = Q.normalizar(O.tipoB), Y = O.raio == null ? c : b(O.raio, c);
var Z = e(U.az1), _ = f(U.az1), $ = e(U.az2);
var aa = O.A2.def.estacaInicial, ba = O.A2.sFim, ca = O.lado < 0 ? -1 : 1;
if (V === "T" && O.lado == null) {
var da = (ba - U.s2) >= (U.s2 - aa) ? 1 : -1;
ca = ($[0] * _[0] + $[1] * _[1]) * da >= 0 ? 1 : -1;
}
var ea = [U.x, U.z], fa = { p: ea, az: U.az1 }, ga = { p: ea, az: U.az2 };
var ha = V === "T" ? [ca] : [1, -1], ia = { pos: 0, neg: 0 }, ja = [], ka = [], la = [];
ha.forEach(function (sa) {
var ta = v(W, sa), ua = [];
[1, -1].forEach(function (za) {
var Aa = { p: ea, az: U.az1, hw: ta }, Ba = { p: ea, az: U.az2, hw: v(X, za) }, Ca = j(Aa, Ba, sa, za, Y, O.passoArco);
if (Ca) { Ca.sB_lado = za; ua.push(Ca); }
});
if (ua.length < 2) return;
ua.sort(function (za, Aa) { return za.sA - Aa.sA; });
var va = U.s1 + ua[0].sA, wa = U.s1 + ua[1].sA;
var xa = ($[0] * _[0] + $[1] * _[1]) * sa >= 0 ? "pos" : "neg", ya = Math.max(Math.abs(ua[0].sB), Math.abs(ua[1].sB));
if (ya > ia[xa]) ia[xa] = ya;
ja.push({ s0: va, s1: wa, lado: sa }); ka.push(va, wa);
T.lados.push({ lado: sa, hwA: ta, esquinas: ua, ramo: xa, mSec: ya, janela: { s0: va, s1: wa } });
});
if (!T.lados.length) { T.motivo = "Não foi possível arredondar as esquinas (vias paralelas?)."; return T; }
var ma = { estacoesExtras: [], cortes: [] };
if (V === "T") {
var na = T.lados[0], oa = na.mSec;
if (na.ramo === "pos") { ma.sIni = U.s2 + oa; ma.estacoesExtras.push(ma.sIni); } else { ma.sFim = U.s2 - oa; ma.estacoesExtras.push(ma.sFim); }
} else {
var pa = ia.pos, qa = ia.neg; ma.cortes.push({ s0: U.s2 - qa, s1: U.s2 + pa }); ma.estacoesExtras.push(U.s2 - qa, U.s2 + pa);
}
var ra = Math.abs(((U.az2 - U.az1) % Math.PI + Math.PI) % Math.PI); if (ra > Math.PI / 2) ra = Math.PI - ra;
if (ra < 60 * Math.PI / 180 - 1e-9) R.push("Interseção a " + s(ra * 180 / Math.PI, 1) + "°: o encontro de vias costuma ser feito o mais próximo possível de 90° — confira o traçado.");
if (O.raio == null) S.push("Raio de esquina " + s(Y, 2) + " m: " + d + ".");
T.ok = true; T.tipo = V; T.raio = Y; T.ponto = U; T.principal = { aberturas: ja, estacoesExtras: ka }; T.secundaria = ma; T.tipoA = W; T.tipoB = X; T.angulo = ra;
return T;
}
function z(O, P) { var Q = O.mat(P); return { materialKey: P, material: Q.slug, pbr: { slug: Q.slug, cor: Q.cor, rug: Q.rug, metal: Q.metal, tom: Q.tom || null, soRelevo: !!Q.soRelevo } }; }
function A(O, P, Q) { var R = z(O, Q); R.cls = P; R.pos = []; R.nor = []; R.uv = []; R.col = []; R.idx = []; return R; }
function B(O, P, Q, R, S, T, U) {
var V = Q[0] - P[0], W = Q[1] - P[1], X = Q[2] - P[2], Y = R[0] - P[0], Z = R[1] - P[1], _ = R[2] - P[2], $ = W * _ - X * Z, aa = X * Y - V * _, ba = V * Z - W * Y, ca = Math.sqrt($ * $ + aa * aa + ba * ba) || 1;
if (aa < 0) { var da = Q; Q = R; R = da; var ea = T; T = U; U = ea; $ = -$; aa = -aa; ba = -ba; }
var fa = O.pos.length / 3; [P, Q, R].forEach(function (ga, ha) { O.pos.push(ga[0], ga[1], ga[2]); O.nor.push($ / ca, aa / ca, ba / ca); O.uv.push(ga[0], ga[2]); var ia = ha === 0 ? S : (ha === 1 ? T : U); O.col.push(ia == null ? 1 : ia, ia == null ? 1 : ia, ia == null ? 1 : ia); });
O.idx.push(fa, fa + 1, fa + 2);
}
function C(O, P, Q, R, S, T, U, V, W) { B(O, P, Q, R, T, U, V); B(O, P, R, S, T, V, W); }
function D(O, P) {
var Q = q().triangular(P), R = 0; Q.forEach(function (S) { B(O, [S[0][0], S[0][2], S[0][1]], [S[1][0], S[1][2], S[1][1]], [S[2][0], S[2][2], S[2][1]]); R += Math.abs(h(S)); }); return R;
}
function E(O) { var P = [0], Q; for (Q = 1; Q < O.length; Q++) P.push(P[Q - 1] + t(O[Q], O[Q - 1])); return P; }
function F(O, P, Q, R, S, T, U, V) {
var W = P.length, X = [], Y, Z = 0;
for (Y = 0; Y < W; Y++) {
var _ = P[Math.max(0, Y - 1)], $ = P[Math.min(W - 1, Y + 1)], aa = $[0] - _[0], ba = $[1] - _[1], ca = Math.sqrt(aa * aa + ba * ba) || 1; X.push([-ba / ca, aa / ca]);
}
for (Y = 0; Y + 1 < W; Y++) {
var da = P[Y], ea = P[Y + 1], fa = [da[0] + X[Y][0] * Q, da[2] + S, da[1] + X[Y][1] * Q], ga = [da[0] + X[Y][0] * R, da[2] + T, da[1] + X[Y][1] * R], ha = [ea[0] + X[Y + 1][0] * R, ea[2] + T, ea[1] + X[Y + 1][1] * R], ia = [ea[0] + X[Y + 1][0] * Q, ea[2] + S, ea[1] + X[Y + 1][1] * Q];
C(O, fa, ga, ha, ia, U, V, V, U); Z += Math.abs(R - Q) * t(da, ea);
}
return Z;
}
function G(O, P) { var Q = null; r(O && O.estacoes).forEach(function (R) { if (R.ok && Math.abs(R.s - P) < 1e-5 && !Q) Q = R; }); return Q; }
function H(O, P) { var Q = null; O.perfil.trechos.forEach(function (R) { if (R.cls === "meio_fio" && R.lado === P && R.sinal > 0 && !Q) Q = R; }); return Q; }
function I(O, P) { var Q = H(O, P); if (!Q) return null; var R = P > 0 ? Q.off0 : Q.off1, S = P > 0 ? Q.y0 : Q.y1; return { off: R, y: S, x: O.x + O.nn[0] * R, z: O.z + O.nn[1] * R }; }
function J(O, P) {
var Q = null; O.perfil.trechos.forEach(function (T) { if (T.cls === "pista" && T.lado === P) { if (!Q || (P > 0 ? T.off1 > Q.off1 : T.off0 < Q.off0)) Q = T; } });
if (!Q) return null; var R = P > 0 ? Q.off1 : Q.off0, S = P > 0 ? Q.y1 : Q.y0; return { off: R, y: S, x: O.x + O.nn[0] * R, z: O.z + O.nn[1] * R };
}
function K(O, P, Q) {
var R = O.perfil.pontos, S = Math.min(P, Q), T = Math.max(P, Q), U = [], V;
function W(X) { for (var Y = 0; Y + 1 < R.length; Y++) { if (X >= R[Y].off - 1e-9 && X <= R[Y + 1].off + 1e-9 && R[Y + 1].off - R[Y].off > 1e-9) return R[Y].y + (R[Y + 1].y - R[Y].y) * (X - R[Y].off) / (R[Y + 1].off - R[Y].off); } return R[R.length - 1].y; }
U.push({ off: S, y: W(S) });
for (V = 0; V < R.length; V++) if (R[V].off > S + 1e-6 && R[V].off < T - 1e-6) U.push({ off: R[V].off, y: R[V].y });
U.push({ off: T, y: W(T) });
if (P > Q) U.reverse();
return U.map(function (X) { return [O.x + O.nn[0] * X.off, O.z + O.nn[1] * X.off, X.y]; });
}
function L(O, P, Q, R) {
R = R || {};
var S = p(), T = q(), U = o(), V = n(), W = m();
var X = { ok: false, avisos: [], pendencias: (O && O.pendencias ? O.pendencias.slice() : []), grupos: [], pegadas: [], lados: [], rampas: [], quant: { meioFioM: 0, sarjetaM: 0, sarjetaAreaM2: 0, calcadaM2: 0, revestimentoM2: 0, pisoTatilM2: 0, rampaM2: 0, nRampas: 0, concretoMeioFioM3: 0, camadas: {}, camadasCalcada: {} } };
if (!O || !O.ok || !S || !T || !P || !P.ok) { X.motivo = (O && O.motivo) || "Sem plano de interseção."; return X; }
var Y = X.quant, Z = O.tipoA, _ = O.tipoB, $ = O.ponto;
var aa = w(Z, 1, "meio_fio") || w(Z, -1, "meio_fio"), ba = w(Z, 1, "sarjeta") || w(Z, -1, "sarjeta"), ca = w(Z, 1, "calcada") || w(Z, -1, "calcada");
if (!aa || !ca) { X.motivo = "A seção-tipo precisa de meio-fio e calçada para a esquina."; return X; }
var da = aa.altura, ea = aa.base, fa = ca.faixaServico + ca.faixaLivre + ca.faixaAcesso, ga = (ca.caimento == null ? 2 : ca.caimento) / 100, ha = ba ? ba.largura : 0, ia = O.raio;
var ja = Z.camadas, ka = Z.camadasCalcada;
var la = A(S, "pista", "asfalto"), ma = A(S, "sarjeta", "sarjeta"), na = A(S, "calcada", "concreto_calcada"), oa = A(S, "parede", "terra"), pa = A(S, "talude", "grama");
var qa = typeof R.cota === "function" ? R.cota : null;
O.lados.forEach(function (ra) {
var sa = ra.lado, ta = ra.esquinas[0], ua = ra.esquinas[1], va = P, wa = ra.ramo;
var xa = $.s1 + ta.sA, ya = $.s1 + ua.sA, za = G(P, xa), Aa = G(P, ya);
var Ba = { lado: sa, avisos: [], rampas: [] };
if (!za || !Aa) { Ba.avisos.push("A seção da principal na esquina não foi calculada (fora do traçado?)."); X.avisos.push(Ba.avisos[0]); X.lados.push(Ba); return; }
var Ca = wa === "pos" ? O.secundaria.sIni != null ? O.secundaria.sIni : (O.secundaria.cortes[0] ? O.secundaria.cortes[0].s1 : null) : (O.secundaria.sFim != null ? O.secundaria.sFim : (O.secundaria.cortes[0] ? O.secundaria.cortes[0].s0 : null));
var Da = Q && Q.ok && Ca != null ? G(Q, Ca) : null;
if (Q && Q.ok && Ca != null) { var Ea = Q.estacoes.filter(function (Oa) { return Oa.ok && Math.abs(Oa.s - Ca) < 1e-5; }); if (Ea.length > 1) { Ea.sort(function (Oa, Pa) { return (Oa.ramo || 0) - (Pa.ramo || 0); }); Da = wa === "pos" ? Ea[Ea.length - 1] : Ea[0]; } else if (Ea.length) Da = Ea[0]; }
var Fa = function (Oa) { return Q && Q.def && Q.def.G && Q.def.G.ok ? V.cota(Q.def.G, Oa) : null; };
var Ga = [];
[ta, ua].forEach(function (Oa, Pa) {
var Qa = Pa === 0 ? za : Aa, Ra = I(Qa, sa);
if (!Ra) { Ba.avisos.push("A seção-tipo da principal não tem meio-fio deste lado."); return; }
var Sa = Oa.sB_lado, Ta = Da ? I(Da, Sa) : null;
var Ua = Ra.y, Va, Wa = null;
if (Ta) {
Wa = Ta.y; var Xa = $.s2 + Oa.sB, Ya = Fa(Ca), Za = Fa(Xa); Va = Ta.y + (Ya != null && Za != null ? Za - Ya : 0);
} else Va = Ua;
var _a = Oa.arco.length - 1, $a = [];
Oa.arco.forEach(function (db, eb) { var fb = eb / _a; $a.push([db[0], db[1], Ua + (Va - Ua) * fb]); });
$a[0] = [Ra.x, Ra.z, Ua];
var ab = 0;
if (Ta) { var bb = t([Ta.x, Ta.z], [$a[_a][0], $a[_a][1]]); if (bb > 0.05) { $a.push([Ta.x, Ta.z, Wa]); ab = bb; } }
var cb = Math.abs(Va - Ua) / Math.max(0.01, t(Oa.tA, Oa.tB));
if (cb > 0.12) Ba.avisos.push("A cota da secundária na esquina difere da principal em " + s((Va - Ua) * 100, 0) + " cm entre os pontos de tangência (" + s(cb * 100, 1) + " %): ajuste o greide da secundária na interseção.");
Ga.push({ e: Oa, path: $a, nArco: _a, strip: ab, fa: Ra, fq: Ta, yTA: Ua, yTB: Va, sB: Sa });
});
if (Ga.length < 2) { X.avisos = X.avisos.concat(Ba.avisos); X.lados.push(Ba); return; }
var Ha = J(za, sa), Ia = J(Aa, sa), Ja = [];
if (!Ha || !Ia) { Ba.avisos.push("A pista da principal não tem borda neste lado."); X.lados.push(Ba); return; }
Ja.push([Ha.x, Ha.z, Ha.y]);
Ga[0].path.forEach(function (Oa) { Ja.push([Oa[0], Oa[1], Oa[2]]); });
var Ka = Ga[0], La = Ga[1];
if (Da && Ka.fq && La.fq) { K(Da, Ka.fq.off, La.fq.off).forEach(function (Oa, Pa, Qa) { if (Pa === 0 || Pa === Qa.length - 1) return; Ja.push(Oa); }); }
else if (!Da) Ba.avisos.push("Sem seção da secundária no corte: a boca fecha direto entre as esquinas.");
for (var Ma = La.path.length - 1; Ma >= 0; Ma--) Ja.push([La.path[Ma][0], La.path[Ma][1], La.path[Ma][2]]);
Ja.push([Ia.x, Ia.z, Ia.y]);
P.estacoes.filter(function (Oa) { return Oa.ok && Oa.s > xa + 1e-5 && Oa.s < ya - 1e-5; }).sort(function (Oa, Pa) { return Pa.s - Oa.s; }).forEach(function (Oa) { var Pa = J(Oa, sa); if (Pa) Ja.push([Pa.x, Pa.z, Pa.y]); });
var Na = D(la, Ja);
X.pegadas.push(Ja.map(function (Oa) { return [Oa[0], Oa[1]]; }));
Y.revestimentoM2 += Na;
ja.forEach(function (Oa) { var Pa = Y.camadas[Oa.id] = Y.camadas[Oa.id] || { volume: 0, material: Oa.material, nome: Oa.nome, espessura: Oa.espessura }; Pa.volume += Na * Oa.espessura; });
Ba.areaPavimento = Na;
Ga.forEach(function (Oa, Pa) {
var Qa = Oa.e, Ra = Oa.path, Sa = E(Ra), Ta = Sa[Sa.length - 1], Ua = E(Ra.slice(0, Oa.nArco + 1)); var Va = Ua[Ua.length - 1] / 2;
var Wa = Qa.rampa.ponto, Xa = Qa.rampa.fora;
var Ya = Math.round(Oa.nArco / 2), Za = Ra[Math.max(0, Ya - 1)], _a = Ra[Math.min(Ra.length - 1, Ya + 1)], $a = _a[0] - Za[0], ab = _a[1] - Za[1], bb = Math.sqrt($a * $a + ab * ab) || 1, cb = [-ab / bb, $a / bb];
var db = (cb[0] * Xa[0] + cb[1] * Xa[1]) >= 0 ? 1 : -1;
var eb = da / (1 / 12), fb = eb, gb = 1.5, hb = [], ib = null, jb = Qa.comprimentoArco;
var kb = Oa.yTA + (Oa.yTB - Oa.yTA) * 0.5;
if (jb >= gb + 2 * 0.4) {
fb = Math.min(eb, Math.max(0.3, (jb - gb) / 2 - 0.2));
ib = S.rampaAcessibilidade({ ponto: [Wa[0], Wa[1]], yRua: kb, tang: [bb > 0 ? $a / bb : 1, bb > 0 ? ab / bb : 0], fora: [Xa[0], Xa[1]], altura: da, largura: gb, inclinacao: 1 / 12, aba: fb, alerta: true, afastamento: 0.40 });
hb.push({ s0: Math.max(0, Va - gb / 2 - fb), s1: Math.min(Ta, Va + gb / 2 + fb), altura: 0.015, rampa: 0.2 });
} else Ba.avisos.push("O arco de esquina (" + s(jb, 2) + " m) é curto demais para a rampa de acessibilidade: aumente o raio.");
var lb = { lado: db, altura: aa.altura, topo: aa.topo, base: aa.base, raio: aa.raio, embutido: aa.embutido, modelo: aa.modelo && aa.modelo !== "personalizado" ? aa.modelo : undefined, rebaixos: hb };
var mb = S.meioFio(Ra.map(function (Bc) { return [Bc[0], Bc[2], Bc[1]]; }), lb);
mb.grupos.forEach(function (Bc) { X.grupos.push(Bc); });
Y.meioFioM += mb.medidas.comprimento; Y.concretoMeioFioM3 += mb.medidas.volumeConcreto; (X.mfPend = X.mfPend || []).push(mb.pendencias[0] || "");
if (ha > 0) {
var nb = 0, ob = Math.max(3, Math.ceil(ha / 0.06)), pb;
for (pb = 0; pb < ob; pb++) { var qb = pb / ob * ha, rb = (pb + 1) / ob * ha, sb = 0.66 + 0.34 * Math.min(1, (ha - qb) / 0.2), tb = 0.66 + 0.34 * Math.min(1, (ha - rb) / 0.2); nb += F(ma, Ra, -db * (ha - qb), -db * (ha - rb), 0.004, 0.004, sb, tb); }
Y.sarjetaM += Ta; Y.sarjetaAreaM2 += nb; Y.revestimentoM2 -= nb;
}
var ub = function (Bc) { return Bc[2] + da; };
var vb = ib ? ib.buraco : [];
var wb = 5, xb = 0;
var yb = ib ? eb + 0.40 + 0.5 + 0.10 : 0, zb = ea + fa, Ab = Math.max(0, yb - zb);
function Bb(Bc) {
if (!ib || Ab <= 0) return fa;
var Cc = Math.abs(Bc - Va), Dc = gb / 2 + 0.25, Ec = 1.2, Fc = Cc <= Dc ? 1 : Math.max(0, 1 - (Cc - Dc) / Ec); return fa + Ab * (0.5 - 0.5 * Math.cos(Math.PI * Fc));
}
var Cb = [], Db = [];
var Eb = function (Bc) { var Cc = 1; while (Cc < Sa.length - 1 && Sa[Cc] < Bc) Cc++; var Dc = (Bc - Sa[Cc - 1]) / ((Sa[Cc] - Sa[Cc - 1]) || 1), Ec = Ra[Cc - 1], Fc = Ra[Cc], Gc = Ec[0] + (Fc[0] - Ec[0]) * Dc, Hc = Ec[1] + (Fc[1] - Ec[1]) * Dc, Ic = Ec[2] + (Fc[2] - Ec[2]) * Dc, Jc = Fc[0] - Ec[0], Kc = Fc[1] - Ec[1], Lc = Math.sqrt(Jc * Jc + Kc * Kc) || 1; return { x: Gc, z: Hc, y: Ic, nx: -Kc / Lc * db, nz: Jc / Lc * db }; };
for (var Fb = 0; Fb + 1 < Ra.length; Fb++) {
var Gb = Sa[Fb], Hb = Sa[Fb + 1], Ib = Math.max(1, Math.ceil((Hb - Gb) / 0.25));
for (var Jb = 0; Jb < Ib; Jb++) {
var Kb = Gb + (Hb - Gb) * Jb / Ib, Lb = Gb + (Hb - Gb) * (Jb + 1) / Ib;
var Mb = Eb(Kb), Nb = Eb(Lb), Ob = Bb(Kb), Pb = Bb(Lb);
for (var Qb = 0; Qb < wb; Qb++) {
var Rb = ea + Ob * Qb / wb, Sb = ea + Ob * (Qb + 1) / wb, Tb = ea + Pb * Qb / wb, Ub = ea + Pb * (Qb + 1) / wb;
var Vb = (Mb.x + Nb.x) / 2 + (Mb.nx + Nb.nx) / 2 * (Rb + Sb + Tb + Ub) / 4, Wb = (Mb.z + Nb.z) / 2 + (Mb.nz + Nb.nz) / 2 * (Rb + Sb + Tb + Ub) / 4;
var Xb = false, Yb = [[Mb.x + Mb.nx * Rb, Mb.z + Mb.nz * Rb], [Mb.x + Mb.nx * Sb, Mb.z + Mb.nz * Sb], [Nb.x + Nb.nx * Ub, Nb.z + Nb.nz * Ub], [Nb.x + Nb.nx * Tb, Nb.z + Nb.nz * Tb]];
for (var Zb = 0; Zb < vb.length && !Xb; Zb++) { var _b = true; for (var $b = 0; $b < 4; $b++) if (!u(vb[Zb], Yb[$b][0], Yb[$b][1])) { _b = false; break; } if (_b) Xb = true; }
if (Xb) continue;
var ac = [Mb.x + Mb.nx * Rb, Mb.y + da + ga * (Rb - ea), Mb.z + Mb.nz * Rb], bc = [Mb.x + Mb.nx * Sb, Mb.y + da + ga * (Sb - ea), Mb.z + Mb.nz * Sb], cc = [Nb.x + Nb.nx * Ub, Nb.y + da + ga * (Ub - ea), Nb.z + Nb.nz * Ub], dc = [Nb.x + Nb.nx * Tb, Nb.y + da + ga * (Tb - ea), Nb.z + Nb.nz * Tb];
C(na, ac, bc, cc, dc, 1, 1.03, 1.03, 1); xb += (t([ac[0], ac[2]], [dc[0], dc[2]]) + t([bc[0], bc[2]], [cc[0], cc[2]])) / 2 * (Ob / wb + Pb / wb) / 2;
}
Cb.push([Mb.x + Mb.nx * (ea + Ob), Mb.z + Mb.nz * (ea + Ob), Mb.y + da + ga * Ob]); Db.push([Mb.nx, Mb.nz]);
}
}
var ec = Eb(Ta), fc = Bb(Ta); Cb.push([ec.x + ec.nx * (ea + fc), ec.z + ec.nz * (ea + fc), ec.y + da + ga * fc]); Db.push([ec.nx, ec.nz]);
Y.calcadaM2 += xb;
ka.forEach(function (Bc) { var Cc = Y.camadasCalcada[Bc.id] = Y.camadasCalcada[Bc.id] || { volume: 0, material: Bc.material, nome: Bc.nome, espessura: Bc.espessura }; Cc.volume += xb * Bc.espessura; });
var gc = Cb;
if (qa) {
gc = []; var hc = [];
for (var ic = 0; ic < Cb.length; ic++) {
var jc = Cb[ic], kc = Db[ic], lc = jc[2] - 0.005, mc = jc[0] + kc[0] * 0.25, nc = jc[1] + kc[1] * 0.25, oc = qa(mc, nc), pc = 0.3, qc = mc, rc = nc, sc = oc;
if (oc != null) { for (var tc = 0; tc < 3; tc++) { pc = Math.min(4, Math.max(0.3, 2.5 * Math.abs(lc - (sc == null ? oc : sc)))); qc = mc + kc[0] * pc; rc = nc + kc[1] * pc; var uc = qa(qc, rc); if (uc != null) sc = uc; } }
hc.push({ i: [jc[0], jc[2], jc[1]], s: [mc, lc, nc], o: sc == null ? null : [qc, sc, rc] });
gc.push([sc == null ? mc : qc, sc == null ? nc : rc, sc == null ? lc : sc]);
}
for (var vc = 0; vc + 1 < hc.length; vc++) {
var wc = hc[vc], xc = hc[vc + 1];
C(oa, wc.i, xc.i, xc.s, wc.s, 1, 1, 0.9, 0.9);
if (wc.o && xc.o) C(pa, wc.s, xc.s, xc.o, wc.o, 1, 1, 1, 1);
}
}
var yc = []; Ra.forEach(function (Bc) { yc.push([Bc[0], Bc[1]]); }); for (var zc = gc.length - 1; zc >= 0; zc--) yc.push([gc[zc][0], gc[zc][1]]);
X.pegadas.push(yc);
if (ib) {
Ba.rampas.push({ esquina: Pa, ponto: Wa, medidas: ib.medidas, avisos: ib.avisos });
var Ac = 0; ib.grupos.forEach(function (Bc) { if (Bc.cls === "piso_tatil" || Bc.cls === "piso_tatil_relevo") { if (!Ac && ib.medidas && ib.medidas.alerta) Ac = ga * (eb + 0.40 + ib.medidas.alerta.profundidade / 2 - ea) + 0.002; for (var Cc = 1; Cc < Bc.pos.length; Cc += 3) Bc.pos[Cc] += Ac; } });
ib.grupos.forEach(function (Bc) { X.grupos.push(Bc); });
Y.nRampas++; Y.rampaM2 += ib.medidas.area; Y.pisoTatilM2 += ib.medidas.alerta ? ib.medidas.alerta.area : 0;
ib.avisos.forEach(function (Bc) { Ba.avisos.push(Bc); });
X.pendencias = X.pendencias.concat(ib.pendencias);
}
});
Ba.pegadas = true; X.lados.push(Ba); Ba.avisos.forEach(function (Oa) { if (X.avisos.indexOf(Oa) < 0) X.avisos.push(Oa); });
});
[la, ma, na, oa, pa].forEach(function (ra) { if (ra.idx.length) X.grupos.push(ra); });
X.ok = true;
return X;
}
function M(O, P, Q, R, S) {
var T = O.pos.length / 3, U = Q[0] - P[0], V = Q[1] - P[1], W = Q[2] - P[2], X = S[0] - P[0], Y = S[1] - P[1], Z = S[2] - P[2], _ = V * Z - W * Y, $ = W * X - U * Z, aa = U * Y - V * X, ba = Math.sqrt(_ * _ + $ * $ + aa * aa) || 1;
[P, Q, R, S].forEach(function (ca) { O.pos.push(ca[0], ca[1], ca[2]); O.nor.push(_ / ba, $ / ba, aa / ba); O.uv.push(ca[0] + ca[2], ca[1]); O.col.push(1, 1, 1); });
O.idx.push(T, T + 1, T + 2, T, T + 2, T + 3, T, T + 2, T + 1, T, T + 3, T + 2); O.dupla = true;
}
var N = { VERSAO: 2, RAIO_INICIAL: c, FONTE_RAIO: d, cantoVivo: i, esquina: j, intersecao: k, cruzamento: x, hwDe: v, planejar: y, montar: L };
a.InfViaInterseccao = N;
if (typeof module !== "undefined" && module.exports) module.exports = N;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
