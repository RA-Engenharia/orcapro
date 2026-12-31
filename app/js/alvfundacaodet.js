/*RA:ad094b5ba4c5b76693198bdb7f0b6e2c:52073bb5aa8effd7245472608950f2e9*/
(function (a) {
"use strict";
function b(K, L) { if (a[K]) return a[K]; if (typeof require === "function") { try { return require(L); } catch (M) {} } return null; }
function c(K) { return Array.isArray(K) ? K : []; }
function d(K, L) { var M = Number(K); return K != null && K !== "" && isFinite(M) ? M : L; }
function e(K, L) { return Number(K).toFixed(L == null ? 2 : L).replace(".", ","); }
function f() { return b("ConcDetalhe", "./concdetalhe.js"); }
function g() { return b("ConcViga", "./concviga.js"); }
function h() { return b("BimArmadura", "./bimarmadura.js"); }
function i() { return b("AlvFundacao", "./alvfundacao.js"); }
var j = 1200;
function k(K) { return Math.ceil(K / 5 - 1e-6) * 5; }
function l(K) { return K <= 5 ? "CA-60" : "CA-50"; }
function m(K) { return Math.PI * K * K / 400; }
function n(K, L, M) { return k(f().traspasseTracionada(K, L, 100, { aderencia: M ? "ma" : "boa" }).l0t); }
function o(K) { return k(f().ganchoTracao(K, 90)); }
function p(K) {
var L = [], M = K.x0, N = K.x1, O = d(K.gE, 0), P = d(K.gD, 0), Q = [], R, S = 0;
if (N - M + O + P > j) {
while (S++ < 40) {
var T = Q.length ? Q[Q.length - 1] - K.l0 / 2 : M, U = Q.length ? 0 : O, V = N - T + U + P; if (V <= j + 1e-6) break;
var W = T + j - U - K.l0 / 2, X = c(K.cands).filter(function ($) { return $ <= W + 1e-6 && $ > T + K.l0 + 100; });
Q.push(X.length ? X[X.length - 1] : W);
}
}
for (R = 0; R <= Q.length; R++) {
var Y = R ? Q[R - 1] - K.l0 / 2 : M, Z = R < Q.length ? Q[R] + K.l0 / 2 : N, _ = [];
if (!R && O) _.push({ lado: "esq", angulo: 90, pontaCm: O }); if (R === Q.length && P) _.push({ lado: "dir", angulo: 90, pontaCm: P });
L.push({ tipo: K.tipo, nome: K.nome, phi: K.phi, aco: l(K.phi), qtd: K.qtd, comprimentoCm: Math.round(Z - Y) + (_.length ? _.reduce(function ($, aa) { return $ + aa.pontaCm; }, 0) : 0), trecho: [Y, Z], ganchos: _ });
}
return L;
}
function q(K, L) { var M = f(); K.forEach(function (N, O) { N.id = "N" + (O + 1); N.elemento = L; N.totalM = N.qtd * N.comprimentoCm / 100; N.kg = N.totalM * M.massaLinear(N.phi); }); return K; }
function r(K, L) {
var M = [(L.b1[0] - L.a[0]) / (L.L || 1), (L.b1[1] - L.a[1]) / (L.L || 1)];
return c(L.apoios).map(function (N) {
var O = [L.a[0] + M[0] * N, L.a[1] + M[1] * N], P = null, Q = 0.36; c(K.blocos).forEach(function (R) { var S = Math.sqrt(Math.pow(R.p[0] - O[0], 2) + Math.pow(R.p[1] - O[1], 2)); if (S < Q) { Q = S; P = R; } });
return { x: (N + L.e0) * 100, larg: (P ? (Math.abs(P.dir[0] * M[0] + P.dir[1] * M[1]) > 0.7 ? P.A : P.B) : L.b) * 100, nome: P ? P.nome : "" };
}).sort(function (N, O) { return N.x - O.x; });
}
function s(K, L, M, N) { return K >= 0 ? M : -Math.min(L - M, N || 1e9); }
function t(K, L) { return K[L] >= 0 ? 0 : 2 * Math.abs(K[L]) * 100; }
function u(K, L) {
var M = {}, N = {}, O = K.tipo === "radier" ? c(K.paredes).map(function (R) { return { id: R.id, e0: 0, e1: 0, L: R.L, solta: true }; }) : c(K.pecas), P = [], Q = 0;
O.forEach(function (R) {
M[R.id] = M[R.id] || []; var S = (R.L + R.e0 + R.e1) * 100;
c((L || {})[R.id]).forEach(function (T, U) { var V = (T.s + R.e0) * 100, W = R.solta ? (V < 0 ? -V : Math.max(0, V - S)) : (V < 2 ? 2 - V : Math.max(0, V - S + 2)), X = T.ch || R.id + "#" + U, Y = { p: R, e: T, fora: W, T: S }; if (!N[X]) { N[X] = Y; P.push(X); } else if (W < N[X].fora - 1e-6) N[X] = Y; });
});
P.forEach(function (R) { var S = N[R], T = { s: S.e.s, n: S.e.n, fi: S.e.fi }; if (S.fora > 0 && !S.p.solta) { var U = (T.s + S.p.e0) * 100; T.s = Math.max(6, Math.min(S.T - 6, U)) / 100 - S.p.e0; } M[S.p.id].push(T); Q += T.n || 1; });
M._total = Q; return M;
}
function v(K, L, M, N, O, P) {
var Q = {}, R = []; c(K).forEach(function (S) { var T = (S.s + L.e0) * 100, U = S.fi; R.push(T); Q[U] = Q[U] || { n: 0, xs: [] }; Q[U].n += S.n || 1; Q[U].xs.push({ x: T, n: S.n || 1 }); });
return { xs: R, pos: Object.keys(Q).map(function (S) { var T = Number(S), U = o(T), V = Math.max(40, k(f().traspasseTracionada(T, P, 100, {}).l0t)); return { tipo: "arranque", nome: "Espera do graute", phi: T, aco: l(T), qtd: Q[S].n, comprimentoCm: Math.round(U + N - M + O + V), ganchos: [{ angulo: 90, pontaCm: U }], xs: Q[S].xs, sobe: O + V }; }) };
}
function w(K, L, M, N, O, P, Q) {
var R = f(), S = Math.max(2, Math.ceil(P / O - 1e-6) + 1), T = R.ganchoEstribo(N, 135);
return { tipo: "estribo", nome: "Estribo", phi: N, aco: l(N), qtd: S, comprimentoCm: Math.round(R.comprimentoEstribo(K, L, M, N, 135)), s: O, zonas: [{ nome: "viga inteira", x0: Q, len: P, n: S }], ganchos: [{ angulo: 135, pontaCm: T }, { angulo: 135, pontaCm: T }] };
}
function x(K, L, M, N, O) {
if (!L.inf || !L.sup || !L.estribo) return null; var P = d((K.op || {}).cob, 4), Q = L.b * 100, R = L.h * 100, S = (L.L + L.e0 + L.e1) * 100, T = r(K, L), U = T.slice(1).map(function (fa, ga) { return (fa.x + T[ga].x) / 2; });
var V = s(L.e0, t(L, "e0"), P), W = S - s(L.e1, t(L, "e1"), P), X = o(L.inf.phi), Y = Math.max(o(L.sup.phi), Math.min(k(3.5 * L.sup.phi), Math.floor(R - 2 * P))), Z;
var _ = T.length ? Math.min(V, T[0].x - T[0].larg / 2 + P) : V, $ = T.length ? Math.max(W, T[T.length - 1].x + T[T.length - 1].larg / 2 - P) : W;
Z = p({ x0: _, x1: $, gE: X, gD: X, qtd: L.inf.n, phi: L.inf.phi, tipo: "inferior", nome: "Ferro de baixo", l0: n(L.inf.phi, N, false), cands: T.map(function (fa) { return fa.x; }) })
.concat(p({ x0: V, x1: W, gE: Y, gD: Y, qtd: L.sup.n, phi: L.sup.phi, tipo: "superior", nome: "Ferro de cima", l0: n(L.sup.phi, N, R > 30), cands: U }));
Z = Z.filter(function (fa) { return fa.tipo === "superior"; }).concat(Z.filter(function (fa) { return fa.tipo !== "superior"; }));
if (R > 60) {
var aa = Math.max(Math.ceil(0.001 * Q * R / m(6.3) - 1e-9), Math.ceil((R - 2 * P) / 20) - 1); Z = Z.concat(p({ x0: P, x1: S - P, qtd: 2 * aa, phi: 6.3, tipo: "pele", nome: "Ferro das laterais", l0: n(6.3, N, false), cands: [] }));
}
Z.push(w(Q, R, P, L.estribo.phi, L.estribo.s, S - 10, 5));
var ba = v((M.esperas || {})[L.id], L, P, R, d(K.prof, 0) * 100, N); Z = Z.concat(ba.pos); q(Z, "viga " + L.nome);
[[T[0], 1], [T[T.length - 1], -1]].forEach(function (fa) {
var ga = fa[0]; if (!ga) return; var ha = fa[1] > 0 ? ga.x + ga.larg / 2 - _ : $ - (ga.x - ga.larg / 2), ia = Math.min(L.inf.As, Math.max(1.4 * L.V / N.fyd, L.inf.As / 3)), ja = g().ancoragemNecessaria(L.inf.phi, N, ia, L.inf.As, { aderencia: "boa", gancho: true }).lbNec;
if (ja > ha + 0.5) O.push("Viga " + L.nome + ": o ferro de baixo precisa de " + e(ja, 0) + " cm dentro do bloco da ponta e tem " + e(Math.max(0, ha), 0) + ". Usar bitola menor ou bloco maior.");
});
var ca = T.slice(1).map(function (fa, ga) { return { x: (fa.x + T[ga].x) / 2, l: fa.x - T[ga].x }; }).sort(function (fa, ga) { return ga.l - fa.l; }), da = ca.length ? ca[0].x : S / 2;
var ea = { id: L.id, nome: "VB-" + L.nome, parede: L.nome, b: Q, h: R, L: S, cob: P, larg: { esq: 0, dir: 0 }, posicoes: Z, entrada: { phiEstribo: L.estribo.phi }, contorno: { x0: 0, x1: S }, apoiosMeio: T, cortes: [["A", da]], arranques: ba.xs, arranqueAlt: ba.pos.length ? ba.pos[0].sobe : 0, tipoPeca: "baldrame" };
ea.arm = z(ea, ba.pos, P, R); return ea;
}
function y(K, L, M, N) {
var O = h(), P = []; K.forEach(function (Q) { var R = Q.ganchos[0].pontaCm * 10, S = (M + 1) * 10; Q.xs.forEach(function (T) { for (var U = 0; U < T.n; U++) { var V = (T.x - L / 2) * 10 + (T.n > 1 ? (U - (T.n - 1) / 2) * 40 : 0); P.push(O.item(Q.phi, "A", [[V + R, S, N || 0], [V, S, N || 0], [V, S + (Q.comprimentoCm * 10 - R), N || 0]])); } }); }); return P;
}
function z(K, L, M) { var N = h(), O = b("AlvVergaConc", "./alvvergaconc.js"); if (!N || !O) return ""; return N.juntar([O.armadura(K, K.L / 2)].concat(y(L, K.L, M, 0))); }
function A(K, L, M, N) {
var O = L.longo || {}; if (!L.principal || !L.principal.ok || !O.inf || !O.inf.ok || !O.sup || !O.sup.ok) return null;
var P = d((K.op || {}).cob, 4), Q = L.A * 100, R = L.h * 100, S = (L.L + L.e0 + L.e1) * 100, T = Math.min(10, R - 2 * P);
function U($, aa, ba) { var ca = aa === "superior" && R > 30, da = (ca ? 6.5 : 4.5) * $.phi;
return p({ x0: s(L.e0, t(L, "e0"), P, da), x1: S - s(L.e1, t(L, "e1"), P, da), qtd: $.n, phi: $.phi, tipo: aa, nome: ba, l0: n($.phi, N, ca), cands: [] }); }
var V = S - 2 * P, W = L.principal.s, X = Math.max(2, Math.ceil(V / W - 1e-6) + 1), Y = U(O.sup, "superior", "Corrido em cima").concat(U(O.inf, "inferior", "Corrido embaixo"));
Y.push({ tipo: "estribo", nome: "Ferro atravessado", phi: L.principal.phi, aco: l(L.principal.phi), qtd: X, comprimentoCm: Math.round(Q - 2 * P + 2 * T), s: W, zonas: [{ nome: "sapata inteira", x0: P, len: V, n: X }], ganchos: [{ angulo: 90, pontaCm: T }, { angulo: 90, pontaCm: T }] });
var Z = v((M.esperas || {})[L.id], L, P, R, d(K.prof, 0) * 100, N); Y = Y.concat(Z.pos); q(Y, "sapata " + L.nome);
var _ = { id: L.id, nome: "SC-" + L.nome, parede: L.nome, b: Q, h: R, L: S, cob: P, larg: { esq: 0, dir: 0 }, posicoes: Y, entrada: { phiEstribo: L.principal.phi }, forma: "u", contorno: { x0: 0, x1: S }, apoiosMeio: [], cortes: [["A", S / 2]], arranques: Z.xs, arranqueAlt: Z.pos.length ? Z.pos[0].sobe : 0, tipoPeca: "corrida" };
_.arm = B(_, Z.pos); return _;
}
function B(K, L) {
var M = h(); if (!M) return ""; var N = [], O = K.b * 10, P = K.h * 10, Q = K.cob * 10, R = function (S) { return (S - K.L / 2) * 10; };
K.posicoes.forEach(function (S) {
var T = S.phi; if (S.tipo === "estribo") { var U = S.ganchos[0].pontaCm * 10, V = O / 2 - Q - T / 2, W = Q + T / 2, X = S.zonas[0]; N.push(M.item(T, "L", [[R(X.x0), W + U, -V], [R(X.x0), W, -V], [R(X.x0), W, V], [R(X.x0), W + U, V]], [[X.n, X.len * 10 / (X.n - 1), 0, 0]])); return; }
if (S.tipo === "arranque") return; var Y = S.tipo === "inferior", Z = K.entrada.phiEstribo, _ = O / 2 - Q - Z - T / 2, $ = Y ? Q + Z + T / 2 : P - Q - T / 2, aa = S.qtd > 1 ? 2 * _ / (S.qtd - 1) : 0;
N.push(M.item(T, Y ? "L" : "S", [[R(S.trecho[0]), $, S.qtd > 1 ? -_ : 0], [R(S.trecho[1]), $, S.qtd > 1 ? -_ : 0]], [[S.qtd, 0, 0, aa]]));
});
return M.juntar(N.concat(y(L, K.L, K.cob, 0)));
}
function C(K, L) {
var M = f(), N = h(), O = d((K.op || {}).cob, 4), P = L.A * 100, Q = L.B * 100, R = L.h * 100, S = [], T = [], U, V = P - 2 * O, W = Q - 2 * O, X = R - 2 * O;
function Y(Da, Ea, Fa) { return Math.round(2 * (Da + Ea) + 2 * M.ganchoEstribo(Fa, 135)); }
function Z(Da, Ea, Fa, Ga) { var Ha = (V * 10 - Da) / 2, Ia = (W * 10 - Da) / 2, Ja = 35; if (N) T.push(N.item(Da, "E", [[-Ha + Ja, Fa, -Ia + Ja], [-Ha, Fa, -Ia], [Ha, Fa, -Ia], [Ha, Fa, Ia], [-Ha, Fa, Ia], [-Ha, Fa, -Ia], [-Ha + Ja, Fa + Da, -Ia + Ja]], [[Ea, 0, Ea > 1 ? (Ga - Fa) / (Ea - 1) : 0, 0]])); }
function _(Da, Ea) { if (!N) return; var Fa = V * 5 - Da / 2; T.push(N.estribo(Da, -Fa, W * 10 - 3 * Da, X * 10 - 3 * Da, O * 10 + 1.5 * Da, 0, [[Ea, 2 * Fa / (Ea - 1), 0, 0]], 50)); }
if (L.estacas === 1) {
var $ = 6.3, aa = Math.ceil(V / 15 - 1e-9) + 1, ba = Math.ceil(W / 15 - 1e-9) + 1; U = M.ganchoEstribo($, 135);
S.push({ tipo: "deitado", nome: "Estribo deitado", phi: $, aco: "CA-50", qtd: L.nEst, comprimentoCm: Y(V, W, $), s: Math.floor(X / Math.max(1, L.nEst - 1)), dim: [V, W], ganchos: [{ angulo: 135, pontaCm: U }, { angulo: 135, pontaCm: U }] });
S.push({ tipo: "empe", nome: "Estribo em pé, um sentido", phi: $, aco: "CA-50", qtd: aa, comprimentoCm: Y(W, X, $), s: Math.floor(10 * V / (aa - 1)) / 10, dim: [W, X], ganchos: [{ angulo: 135, pontaCm: U }, { angulo: 135, pontaCm: U }] });
S.push({ tipo: "empe2", nome: "Estribo em pé, outro sentido", phi: $, aco: "CA-50", qtd: ba, comprimentoCm: Y(V, X, $), s: Math.floor(10 * W / (ba - 1)) / 10, dim: [V, X], ganchos: [{ angulo: 135, pontaCm: U }, { angulo: 135, pontaCm: U }] });
Z($, L.nEst, (O + 3) * 10, (R - O - 3) * 10); _($, aa);
if (N) { var ca = V * 5 - 2.5 * $, da = W * 5 - $ / 2, ea = O * 10 + 2.5 * $, fa = (R - O) * 10 - 2.5 * $; T.push(N.item($, "E", [[-ca + 35, fa - 35, -da], [-ca, fa, -da], [-ca, ea, -da], [ca, ea, -da], [ca, fa, -da], [-ca, fa, -da], [-ca + 35, fa - 35, -da + $]], [[ba, 0, 0, 2 * da / (ba - 1)]])); }
} else {
var ga = L.principal, ha = L.superior, ia = L.pele, ja = (L.h - L.d) * 100, ka = Math.floor(R - O - ja), la = Math.max(2, Math.ceil(R / ia.s - 1e-9)), ma = Math.max(2, Math.ceil(P / ia.s - 1e-9)); U = M.ganchoEstribo(ia.phi, 135);
S.push({ tipo: "principal", nome: "Ferro principal, sobre as estacas", phi: ga.phi, aco: "CA-50", qtd: ga.n, comprimentoCm: Math.round(V + 2 * ka), reto: V, ganchos: [{ angulo: 90, pontaCm: ka }, { angulo: 90, pontaCm: ka }] });
if (ha && ha.ok) S.push({ tipo: "superior", nome: "Ferro de cima", phi: ha.phi, aco: "CA-50", qtd: ha.n, comprimentoCm: Math.round(V), reto: V, ganchos: [] });
S.push({ tipo: "deitado", nome: "Estribo deitado", phi: ia.phi, aco: "CA-50", qtd: la, comprimentoCm: Y(V, W, ia.phi), s: ia.s, dim: [V, W], ganchos: [{ angulo: 135, pontaCm: U }, { angulo: 135, pontaCm: U }] });
S.push({ tipo: "empe", nome: "Estribo em pé", phi: ia.phi, aco: "CA-50", qtd: ma, comprimentoCm: Y(W, X, ia.phi), s: ia.s, dim: [W, X], ganchos: [{ angulo: 135, pontaCm: U }, { angulo: 135, pontaCm: U }] });
if (N) {
var na = Math.min(K.estaca.d * 1000 - ga.phi, W * 10 - 2 * ia.phi - ga.phi), oa = V * 5 - 2 * ia.phi - ga.phi / 2; T.push(N.item(ga.phi, "L", [[-oa, ja * 10 + ka * 10, -na / 2], [-oa, ja * 10, -na / 2], [oa, ja * 10, -na / 2], [oa, ja * 10 + ka * 10, -na / 2]], [[ga.n, 0, 0, ga.n > 1 ? na / (ga.n - 1) : 0]]));
if (ha && ha.ok) { var pa = W * 5 - 2 * ia.phi - ha.phi / 2, qa = (R - O) * 10 - 2 * ia.phi - ha.phi / 2; T.push(N.item(ha.phi, "S", [[-oa, qa, -pa], [oa, qa, -pa]], [[ha.n, 0, 0, ha.n > 1 ? 2 * pa / (ha.n - 1) : 0]])); }
Z(ia.phi, la, (O + 3) * 10, (R - O - 3) * 10); _(ia.phi, ma);
}
}
var ra = K.estaca.ferro, sa = d(((K.op || {}).estaca || {}).L, 0) * 100, ta = null, ua = b("EstacaGaiola", "./estacagaiola.js"), va = null;
if (ra && ra.ok && !(ra.inteira && !(sa > 0))) {
var wa = R - O - 3, xa = ra.inteira ? sa - 10 : Math.min(ra.Lmin * 100 - wa, sa > 0 ? sa - 10 : 1e9), ya = Math.round(wa + xa), za = L.estacas > 1 ? [-L.e * 500, L.e * 500] : [0], Aa = K.estaca.d * 100, Ba = [], Ca = null;
ta = { n: ra.n, phi: ra.phi, raio: ra.raio, desce: ya - wa, sobe: wa, inteira: ra.inteira, gaiola: ra.gaiola };
Ba.push({ tipo: "estaca", nome: ra.inteira ? "Ferro da estaca" : "Arranque da estaca", phi: ra.phi, aco: l(ra.phi), qtd: ra.n, comprimentoCm: ya, reto: ya, ganchos: [] });
if (ra.estribo) { U = M.ganchoEstribo(ra.estribo.phi, 135); Ca = ua.medida(ra.gaiola, Aa, ra.cob, ra.estribo.phi, ra.estribo.s, ya - wa, U); }
if (Ca) { ta.diam = Ca.diam; ta.phiE = Ca.phi; ta.s = Ca.s; Ba.push({ tipo: "estacaE", nome: ra.gaiola === "espiral" ? "Espiral da estaca, fio único" : ra.gaiola === "hexagonal" ? "Estribo hexagonal da estaca" : "Estribo da estaca", phi: ra.estribo.phi, aco: "CA-50", qtd: Ca.qtd, comprimentoCm: Math.round(Ca.C), s: ra.estribo.s, diam: Ca.diam, ganchos: ra.gaiola === "espiral" ? [] : [{ angulo: 135, pontaCm: U }, { angulo: 135, pontaCm: U }] }); }
va = { nome: "ESTACA", tipoPeca: "estaca", dE: Aa, cob: ra.cob, sobe: wa, desce: ya - wa, n: ra.n, phi: ra.phi, raio: ra.raio, gaiola: ra.gaiola, medida: Ca, posicoes: Ba, porBloco: L.estacas };
if (N) za.forEach(function (Da) {
for (var Ea = 0; Ea < ra.n; Ea++) { var Fa = ua.ini(ra.n) + 2 * Math.PI * Ea / ra.n, Ga = Da + Math.cos(Fa) * ra.raio * 10, Ha = Math.sin(Fa) * ra.raio * 10; T.push(N.item(ra.phi, "A", [[Ga, -(ya - wa) * 10, Ha], [Ga, wa * 10, Ha]], [])); }
T = T.concat(ua.itens(N, Ca, Da, 0, ya - wa));
});
}
return { nome: L.nome, nomes: [L.nome], ferroEstaca: ta, estaca: va, A: P, B: Q, h: R, d: L.d * 100, cob: O, estacas: L.estacas, e: L.e * 100, dE: K.estaca.d * 100, posicoes: S, arm: N ? N.juntar(T) : "", tipoPeca: "bloco" };
}
function D(K, L, M) {
var N = d((K.op || {}).cob, 4), O = h(), P = d(K.giro, 0) * Math.PI / 180, Q = Math.cos(P), R = Math.sin(P), S = K.contorno.map(function (da) { return [(da[0] * Q + da[1] * R) * 100, (-da[0] * R + da[1] * Q) * 100]; }), T = K.h * 100, U = [], V = [], W = [];
var X = K.contorno.map(function (da) { return da[0]; }), Y = K.contorno.map(function (da) { return da[1]; }), Z = (Math.max.apply(null, X) + Math.min.apply(null, X)) / 2, _ = (Math.max.apply(null, Y) + Math.min.apply(null, Y)) / 2;
function $(da, ea) {
var fa = []; S.forEach(function (ia, ja) { var ka = S[(ja + 1) % S.length]; if ((ia[da] > ea) !== (ka[da] > ea)) fa.push(ia[1 - da] + (ka[1 - da] - ia[1 - da]) * (ea - ia[da]) / (ka[da] - ia[da])); }); fa.sort(function (ia, ja) { return ia - ja; }); var ga = []; for (var ha = 0; ha + 1 < fa.length; ha += 2) ga.push([fa[ha] + N, fa[ha + 1] - N]); return ga;
}
function aa(da, ea) { return [(da * Q - ea * R) / 100, (da * R + ea * Q) / 100]; }
[["iz", 0], ["ix", 1], ["sz", 0], ["sx", 1]].forEach(function (da) {
var ea = K.ferro[da[0]], fa = da[1], ga = da[0].charAt(0) === "i"; if (!ea || !ea.ok) return; var ha = n(ea.phi, M, !ga && T > 30), ia = Math.min.apply(null, S.map(function (ta) { return ta[fa]; })) + N + 1, ja = Math.max.apply(null, S.map(function (ta) { return ta[fa]; })) - N - 1, ka = Math.max(1, Math.ceil((ja - ia) / ea.s - 1e-6)), la = (ja - ia) / ka, ma = [], na = [], oa = {};
for (var pa = 0; pa <= ka; pa++) {
var qa = ia + la * pa, ra = $(fa, qa), sa = [];
ra.forEach(function (ta) { if (ta[1] - ta[0] < 20) return; var ua = ma.filter(function (va) { return Math.abs(va.s[0] - ta[0]) < 1 && Math.abs(va.s[1] - ta[1]) < 1; })[0]; if (ua) { ua.n++; ua.v1 = qa; sa.push(ua); } else { ua = { s: ta, v0: qa, v1: qa, n: 1, k: fa, passo: la }; sa.push(ua); na.push(ua); } });
ma = sa;
}
na.forEach(function (ta) {
var ua = ta.s[1] - ta.s[0], va = ua > j ? Math.ceil((ua - ha) / (j - ha) - 1e-9) : 1, wa = va > 1 ? Math.ceil((ua + (va - 1) * ha) / va) : Math.round(ua); ta.camada = da[0]; ta.phi = ea.phi; ta.C = wa; ta.partes = va; ta.l0 = Math.round(ha); V.push(ta); oa[wa] = (oa[wa] || 0) + ta.n * va; ta.chave = da[0] + wa;
if (O) {
var xa = ga ? ea.phi : -ea.phi, ya = (ga ? N * 10 + ea.phi / 2 : T * 10 - N * 10 - ea.phi / 2) + (fa ? xa : 0), za = fa ? aa(ta.s[0], ta.v0) : aa(ta.v0, ta.s[0]), Aa = fa ? aa(ta.s[1], ta.v0) : aa(ta.v0, ta.s[1]), Ba = fa ? aa(0, la) : aa(la, 0);
W.push(O.item(ea.phi, ga ? "L" : "S", [[(za[0] - Z) * 1000, ya, (za[1] - _) * 1000], [(Aa[0] - Z) * 1000, ya, (Aa[1] - _) * 1000]], [[ta.n, Ba[0] * 1000, 0, Ba[1] * 1000]])); }
});
Object.keys(oa).sort(function (ta, ua) { return ua - ta; }).forEach(function (ta) { U.push({ tipo: ga ? "positiva" : "negativa", camada: da[0], nome: ea.nome, phi: ea.phi, aco: l(ea.phi), qtd: oa[ta], comprimentoCm: Number(ta), s: ea.s, ganchos: [] }); });
});
var ba = [], ca = {}; c(K.paredes).forEach(function (da) {
v((L.esperas || {})[da.id], { e0: 0, e1: 0, L: da.L }, N, T, d(K.prof, 0) * 100, M).pos.forEach(function (ea) {
if (!ca[ea.phi]) { ca[ea.phi] = ea; ea.camada = "esp"; U.push(ea); } else ca[ea.phi].qtd += ea.qtd;
ea.xs.forEach(function (fa) {
var ga = da.o[0] + da.dir[0] * fa.x / 100, ha = da.o[1] + da.dir[1] * fa.x / 100, ia = ea.ganchos[0].pontaCm * 10 * (fa.x > da.L * 50 ? -1 : 1), ja = (ga - Z) * 1000, ka = (ha - _) * 1000, la = N * 10 + ea.phi / 2; ba.push([ga, ha]);
if (O) for (var ma = 0; ma < fa.n; ma++) { var na = (ma - (fa.n - 1) / 2) * 3 * ea.phi, oa = ja + da.dir[0] * na, pa = ka + da.dir[1] * na; W.push(O.item(ea.phi, "A", [[oa + da.dir[0] * ia, la, pa + da.dir[1] * ia], [oa, la, pa], [oa, T * 10 + ea.sobe * 10, pa]])); }
});
});
});
q(U, "radier"); V.forEach(function (da) { da.pos = U.filter(function (ea) { return ea.camada + ea.comprimentoCm === da.chave; })[0]; });
return { nome: "RADIER", h: T, cob: N, giro: K.giro || 0, contorno: K.contorno, C: S, faixas: V, posicoes: U, esperas: ba, arm: O ? O.juntar(W) : "", tipoPeca: "radier", area: K.area };
}
function E(K) { return [K.A, K.B, K.h, K.estacas, K.posicoes.map(function (L) { return [L.tipo, L.qtd, L.phi, L.comprimentoCm].join("x"); }).join()].join("|"); }
function F(K, L) {
L = L || {}; var M = { ok: false, tipo: K && K.tipo, vigas: [], sapatas: [], blocos: [], estacas: [], porBloco: {}, porPeca: {}, radier: null, avisos: [] }; if (!K || !f() || !g() || !i()) { M.avisos.push("O detalhamento não carregou."); return M; }
var N = g().material(d((K.op || {}).fck, 25), 500, {}); if (!N || !N.ok) { M.avisos.push("Concreto fora da faixa do detalhamento."); return M; }
L = { esperas: u(K, L.esperas) };
if (K.tipo === "radier") { if (K.contorno && K.ferro) M.radier = D(K, L, N); }
else {
c(K.pecas).forEach(function (R, S) { if (R.L + R.e0 + R.e1 < 0.1) return; var T = K.tipo === "corrida" ? A(K, R, L, N) : x(K, R, L, N, M.avisos); if (!T) { M.avisos.push("Parede " + R.nome + ": sem ferro que passe, fica fora do detalhamento."); return; } M.porPeca[S] = T; (K.tipo === "corrida" ? M.sapatas : M.vigas).push(T); });
var O = {}; c(K.blocos).forEach(function (R, S) { if (!R.ok) return; var T = C(K, R), U = E(T); M.porBloco[S] = T; if (O[U]) O[U].nomes.push(R.nome); else { O[U] = {}; Object.keys(T).forEach(function (V) { O[U][V] = T[V]; }); O[U].nomes = [R.nome]; M.blocos.push(O[U]); } });
M.blocos.forEach(function (R) { R.nome = R.nomes[0]; q(R.posicoes, "bloco " + R.nome); });
var P = {}; M.blocos.forEach(function (R) { var S = R.estaca, T; if (!S) return; T = S.posicoes.map(function (U) { return [U.qtd, U.phi, U.comprimentoCm].join("x"); }).join() + "|" + Math.round(S.sobe); if (!P[T]) { P[T] = S; S.nomes = []; S.qtd = 0; M.estacas.push(S); } P[T].nomes = P[T].nomes.concat(R.nomes); P[T].qtd += R.nomes.length * R.estacas; });
M.estacas.forEach(function (R, S) { R.nome = "ESTACA" + (M.estacas.length > 1 ? "-" + (S + 1) : ""); q(R.posicoes, R.nome.toLowerCase()); });
}
var Q = 0; M.vigas.concat(M.sapatas, M.radier ? [M.radier] : []).forEach(function (R) { R.posicoes.forEach(function (S) { if (S.tipo === "arranque") Q += S.qtd; }); }); M.esperas = Q;
if (Q !== L.esperas._total) M.avisos.push("Esperas do graute: " + Q + " no desenho para " + L.esperas._total + " nos furos. Conferir na planta da 1ª fiada.");
M.ok = !!(M.vigas.length || M.sapatas.length || M.radier); return M;
}
function G(K, L) { var M = {}; Object.keys(K).forEach(function (N) { M[N] = K[N]; }); M.qtd = K.qtd * L; M.totalM = K.totalM * L; M.kg = K.kg * L; return M; }
function H(K) {
return K.vigas.concat(K.sapatas).map(function (L) { return { titulo: L.nome + " " + Math.round(L.b) + "/" + Math.round(L.h), posicoes: L.posicoes, vol: L.b * L.h * L.L / 1e6, ref: L.nome }; })
.concat(K.blocos.map(function (L) { var M = L.nomes.length; return { titulo: "BLOCOS " + L.nomes.join(", ") + " (" + M + "x)", posicoes: L.posicoes.map(function (N) { return G(N, M); }), vol: L.A * L.B * L.h / 1e6 * M, ref: L.nome }; }))
.concat(c(K.estacas).map(function (L) { return { titulo: "ESTACAS " + L.nomes.join(", ") + " (" + L.qtd + "x)", posicoes: L.posicoes.map(function (M) { return G(M, L.qtd); }), vol: 0, ref: L.nome }; }))
.concat(K.radier ? [{ titulo: "RADIER h=" + e(K.radier.h, 0), posicoes: K.radier.posicoes, vol: d(K.radier.area, 0) * K.radier.h / 100, ref: "RADIER" }] : []);
}
function I(K) { return H(K).reduce(function (L, M) { return L + M.posicoes.reduce(function (N, O) { return N + O.kg; }, 0); }, 0); }
var J = { detalhar: F, elementos: H, peso: I, corrida: p, BARRA: j };
a.AlvFundacaoDet = J;
if (typeof module !== "undefined" && module.exports) module.exports = J;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
