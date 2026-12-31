/*RA:4d717d07246601deb39530818f862034:75654cc05009b629812c08d1e7799556*/
(function (a) {
"use strict";
function b(F, G) { if (a[F]) return a[F]; if (typeof require === "function") { try { return require(G); } catch (H) {} } return null; }
function c(F) { return Array.isArray(F) ? F : []; }
function d(F, G) { var H = Number(F); return F != null && F !== "" && isFinite(H) ? H : G; }
function e(F) { return Math.round(F * 1e4) / 1e4; }
function f(F) { return F == null ? "" : String(F); }
function g(F) { return JSON.parse(JSON.stringify(F)); }
function h(F, G) { return Math.sqrt(Math.pow(F[0] - G[0], 2) + Math.pow(F[1] - G[1], 2)); }
var i = "eleramal-", j = "ele-padrao-entrada", k = "Cabo unipolar 0,6/1 kV";
var l = { espaco: 20, pertoDaCasa: 0.6, minimo: 1.6, rampa: 0.3, prof: 0.7, profVeic: 1, eixoBoca: 0.08, curvas: 270 };
var m = [["aco", "Poste de aço"], ["conc", "Poste de concreto"], ["mureta", "Mureta com poste"], ["subt", "Mureta, ramal subterrâneo"], ["parede", "Embutido no muro ou na parede"], ["pontalete", "Pontalete na parede"]];
function n(F) { return F === "parede" || F === "pontalete"; }
function o(F, G) { var H = false; for (var I = 0, J = G.length - 1; I < G.length; J = I++) { var K = G[I], L = G[J]; if ((K[1] > F[1]) !== (L[1] > F[1]) && F[0] < (L[0] - K[0]) * (F[1] - K[1]) / (L[1] - K[1]) + K[0]) H = !H; } return H; }
function p(F, G, H) { var I = H[0] - G[0], J = H[1] - G[1], K = I * I + J * J, L = K > 0 ? Math.max(0, Math.min(1, ((F[0] - G[0]) * I + (F[1] - G[1]) * J) / K)) : 0; return [G[0] + I * L, G[1] + J * L]; }
function q(F) {
var G = c(F.ambientes).filter(function (M) { return M.pav === 0 && M.cls && M.cls.grupo !== "externa" && M.cls.grupo !== "varanda" && c(M.pts).length >= 3; }), H = Infinity, I = -Infinity, J = Infinity, K = -Infinity;
var L = c(F.paredes).filter(function (M) { return !M.pav && !M.muro; });
G.forEach(function (M) { M.pts.forEach(function (N) { H = Math.min(H, N[0]); I = Math.max(I, N[0]); J = Math.min(J, N[1]); K = Math.max(K, N[1]); }); });
return { amb: G, par: L, tem: G.length > 0, x0: H, x1: I, z0: J, z1: K,
em: function (M) { return G.filter(function (N) { return o(M, N.pts); })[0] || null; }, dentro: function (M) { return !!this.em(M) || L.some(function (N) { return o(M, N.pts); }); },
perto: function (M) { var N = null; G.forEach(function (O) { O.pts.forEach(function (P, Q) { var R = p(M, P, O.pts[(Q + 1) % O.pts.length]), S = h(R, M); if (!N || S < N.d) N = { d: S, p: R }; }); }); return N; } };
}
function r(F, G, H, I, J) {
var K = [d(H.x, NaN), d(H.z, NaN)]; if (!isFinite(K[0]) || !isFinite(K[1])) return { motivo: "Falta o ponto do padrão de entrada." };
var L = G.perto(K); if (!L) return { motivo: "O modelo não tem cômodo fechado: crie os ambientes antes." };
if (n(I)) {
var M = null; c(F.paredes).forEach(function (U) { if (U.pav) return; var V = [Math.cos(U.rotY), -Math.sin(U.rotY)], W = (K[0] - U.cx) * V[0] + (K[1] - U.cz) * V[1], X = U.comprimento / 2 - 0.25; if (X <= 0) return; W = Math.max(-X, Math.min(X, W)); var Y = [U.cx + V[0] * W, U.cz + V[1] * W], Z = h(Y, K); if (Z <= 1 && (!M || Z < M.d)) M = { d: Z, e: Y, u: V, x: U }; });
if (!M) return { motivo: "Para esse modelo, clique em cima do muro ou da parede que recebe a caixa." };
var N = [-M.u[1], M.u[0]], O = M.x.muro ? [M.e[0] - L.p[0], M.e[1] - L.p[1]] : null, P = [M.e[0] + N[0] * 0.3, M.e[1] + N[1] * 0.3];
if (O ? N[0] * O[0] + N[1] * O[1] < 0 : G.dentro(P)) N = [-N[0], -N[1]];
return { x: e(M.e[0] + N[0] * M.x.espessura / 2), z: e(M.e[1] + N[1] * M.x.espessura / 2), y: J, rotY: Math.atan2(N[0], N[1]) };
}
if (G.dentro(K)) return { motivo: "Esse ponto fica dentro da casa. O padrão de entrada fica na divisa, do lado da rua: clique de novo." };
var Q = [K[0] - L.p[0], K[1] - L.p[1]], R = G.par.length ? G.par[0].rotY : 0, S = Math.atan2(Q[0], Q[1]), T = Math.PI / 2; S = R + Math.round((S - R) / T) * T;
return { x: e(K[0]), z: e(K[1]), y: J, rotY: S };
}
function s(F) {
var G = []; F.forEach(function (O) { if (!G.length || h(G[G.length - 1], O) > 0.02) G.push(O); });
for (var H = 1; H + 1 < G.length;) { var I = G[H - 1], J = G[H], K = G[H + 1], L = h(I, J), M = h(J, K), N = ((J[0] - I[0]) * (K[0] - J[0]) + (J[1] - I[1]) * (K[1] - J[1])) / L / M; if (N < -0.5) return null; if (N > 0.9999) { G.splice(H, 1); } else H++; }
return G.length > 1 ? G : null;
}
function t(F, G, H, I, J) {
var K = Math.cos(J), L = Math.sin(J); function M(X) { return [X[0] * K - X[1] * L, X[0] * L + X[1] * K]; } function N(X) { return [X[0] * K + X[1] * L, -X[0] * L + X[1] * K]; }
var O = [Infinity, -Infinity, Infinity, -Infinity]; I.amb.forEach(function (X) { X.pts.forEach(function (Y) { var Z = M(Y); O = [Math.min(O[0], Z[0]), Math.max(O[1], Z[0]), Math.min(O[2], Z[1]), Math.max(O[3], Z[1])]; }); });
var P = M(F), Q = M([F[0] + G[0] * 0.6, F[1] + G[1] * 0.6]), R = M(H), S = [O[0] - 1, O[1] + 1, Q[0], R[0]], T = [O[2] - 1, O[3] + 1, Q[1], R[1]], U = [], V = {};
function W(X) { var Y = s([P].concat(X, [R])); if (!Y) return; var Z = JSON.stringify(Y.map(function (_) { return [Math.round(_[0] * 100), Math.round(_[1] * 100)]; })); if (V[Z]) return; V[Z] = 1; U.push(Y.map(N)); }
S.forEach(function (X) { W([Q, [X, Q[1]], [X, R[1]]]); T.forEach(function (Y) { W([Q, [X, Q[1]], [X, Y], [R[0], Y]]); W([Q, [Q[0], Y], [X, Y], [X, R[1]]]); }); });
T.forEach(function (X) { W([Q, [Q[0], X], [R[0], X]]); });
return U;
}
function u(F) { var G = [0]; for (var H = 1; H < F.length; H++) G.push(G[H - 1] + h(F[H - 1], F[H])); return G; }
function v(F, G, H) { for (var I = 1; I < F.length; I++) if (H <= G[I] + 1e-9 || I === F.length - 1) { var J = G[I] - G[I - 1], K = J > 0 ? (H - G[I - 1]) / J : 0; return { p: [F[I - 1][0] + (F[I][0] - F[I - 1][0]) * K, F[I - 1][1] + (F[I][1] - F[I - 1][1]) * K], d: [(F[I][0] - F[I - 1][0]) / J, (F[I][1] - F[I - 1][1]) / J], i: I }; } return null; }
function w(F, G, H, I) {
var J = G[G.length - 1], K; for (K = 0; K <= J; K += 0.02) { var L = v(F, G, K); if (H.dentro(L.p)) break; } if (K > J) return null;
var M = H.par.filter(function (Q) { return o(L.p, Q.pts); })[0], N = { s: K, p: L.p, d: L.d, parede: M || null, livre: true, depois: null };
if (M) {
var O = [Math.cos(M.rotY), -Math.sin(M.rotY)], P = (L.p[0] - M.cx) * O[0] + (L.p[1] - M.cz) * O[1]; N.aoLongo = Math.abs(O[0] * L.d[0] + O[1] * L.d[1]) > 0.5; N.p = [M.cx + O[0] * P, M.cz + O[1] * P]; N.s = K + M.espessura / 2;
N.livre = !N.aoLongo && Math.abs(P) < M.comprimento / 2 - 0.12 && !c(I.vaos).some(function (Q) { return Q.parede === M.id && Math.abs(Q.t - P) < Q.largura / 2 + 0.12; });
}
return N;
}
function x(F, G) { var H = Math.sqrt(F[0] * F[0] + F[1] * F[1] + F[2] * F[2]), I = Math.sqrt(G[0] * G[0] + G[1] * G[1] + G[2] * G[2]); return H * I > 1e-12 ? Math.acos(Math.max(-1, Math.min(1, (F[0] * G[0] + F[1] * G[1] + F[2] * G[2]) / H / I))) * 180 / Math.PI : 0; }
function y(F, G, H) {
var I = F.C, J = u(G), K = J[J.length - 1], L = w(G, J, I, F.L), M = F.ter - F.eixo, N = [], O = 0, P = 0, Q = 0, R = 0, S = null, T = L ? L.s : K, U = F.qd, V = 0;
if (F.sobe) L = { s: 0, p: [F.S.x, F.S.z], d: [0, 0], parede: null, livre: true };
else if (H === "alto" && (!L || !L.parede || !L.livre)) return null;
if (H === "alto") for (var W = L.s + 0.2; W < K; W += 0.1) if (!I.dentro(v(G, J, W).p)) return null;
function X(sa, ta, ua, va) {
var wa = [ta[0] - sa[0], ta[1] - sa[1], ta[2] - sa[2]]; if (Math.sqrt(wa[0] * wa[0] + wa[1] * wa[1] + wa[2] * wa[2]) < 0.02) return; if (S) Q += x(S, wa); S = wa; R = Math.max(R, Q); V += Math.sqrt(wa[0] * wa[0] + wa[1] * wa[1] + wa[2] * wa[2]);
N.push({ op: "trecho", id: i + (++O), sistema: "eletrica", material: ua || "elet_pead", dn: va || F.dn, cabo: k, p1: { x: e(sa[0]), y: e(sa[1]), z: e(sa[2]) }, p2: { x: e(ta[0]), y: e(ta[1]), z: e(ta[2]) } });
}
function Y() { Q = 0; S = null; }
if (F.sobe) T = 0;
var Z = []; function _(sa) { return sa >= 1.2 && sa <= T - l.pertoDaCasa + 1e-6 && Z.every(function (ta) { return Math.abs(ta - sa) >= l.minimo; }); }
if (L && _(T - l.pertoDaCasa)) Z.push(T - l.pertoDaCasa); else if (H === "alto" && !F.sobe && T >= 1.2) Z.push(T - l.pertoDaCasa);
J.forEach(function (sa, ta) { if (ta && ta < J.length - 1 && _(sa)) Z.push(sa); }); Z.sort(function (sa, ta) { return sa - ta; });
var $ = 0, aa = []; Z.concat([T]).forEach(function (sa) { var ta = Math.ceil((sa - $) / l.espaco - 1e-9), ua; for (ua = 1; ua < ta; ua++) aa.push($ + (sa - $) * ua / ta); $ = sa; }); Z = Z.concat(aa).sort(function (sa, ta) { return sa - ta; });
var ba = H === "alto" ? L.s : K, ca = [G[0][0], M, G[0][1]], da = Z.map(function (sa) { return { s: sa, caixa: true }; }); J.forEach(function (sa, ta) { if (ta && sa < ba - 0.01 && !Z.some(function (ua) { return Math.abs(ua - sa) < 0.02; })) da.push({ s: sa }); }); da.push({ s: ba }); da.sort(function (sa, ta) { return sa.s - ta.s; });
if (F.sobe) da = []; else if (F.desce) X([F.S.x, F.S.y, F.S.z], ca);
da.forEach(function (sa) {
var ta = sa.s === ba && H === "alto" ? { p: L.p, d: L.d } : v(G, J, sa.s); if (!sa.caixa) { var ua = [ta.p[0], M, ta.p[1]]; X(ca, ua); ca = ua; return; }
var va = v(G, J, Math.min(K, sa.s + 0.05)).d, wa = F.caixa, xa = wa.externa / 2, ya = F.ter - wa.eixo, za = Math.atan2(-ta.d[1], ta.d[0]), Aa = [Math.cos(za), -Math.sin(za)], Ba = [Math.sin(za), Math.cos(za)], Ca = va[0] * Aa[0] + va[1] * Aa[1], Da = va[0] * Ba[0] + va[1] * Ba[1], Ea = Ca > 0.7 ? ["Boca_direita", Aa] : Da > 0 ? ["Boca_frente", Ba] : ["Boca_fundos", [-Ba[0], -Ba[1]]];
var Fa = [ta.p[0] - Aa[0] * (xa + l.rampa), ta.p[1] - Aa[1] * (xa + l.rampa)], Ga = [ta.p[0] - Aa[0] * xa, ta.p[1] - Aa[1] * xa], Ha = [ta.p[0] + Ea[1][0] * xa, ta.p[1] + Ea[1][1] * xa], Ia = [ta.p[0] + Ea[1][0] * (xa + l.rampa), ta.p[1] + Ea[1][1] * (xa + l.rampa)];
X(ca, [Fa[0], M, Fa[1]]); X([Fa[0], M, Fa[1]], [Ga[0], ya, Ga[1]]);
var Ja = { Entrada_DN: F.dn, Eixo_bocas: l.eixoBoca, Boca_direita: false, Boca_esquerda: true }; Ja[Ea[0]] = true;
N.push({ op: "familia", id: i + "cx" + (++P), famId: "ele-caixa-enterrada", tipoId: wa.tipo, x: e(ta.p[0]), y: e(F.ter), z: e(ta.p[1]), rotY: e(za), inst: Ja }); Y();
X([Ha[0], ya, Ha[1]], [Ia[0], M, Ia[1]]); ca = [Ia[0], M, Ia[1]];
});
var ea = 0;
if (H === "chao") { X(ca, [U.p[0], U.p[1] - U.altura / 2, U.p[2]]); ea = Math.max(0, K - T); }
else {
var fa = [L.p[0], F.ter + 0.3, L.p[1]], ga = L.parede, ha = [L.d[0], L.d[1]], ia = F.teto(G, L), ja = [L.p[0], ia, L.p[1]], ka = ia - 0.45, la = F.caixaParede, ma = [U.u[0] * 0.06, U.u[1] * 0.06], na = [U.topo[0] + ma[0], U.topo[2] + ma[1]]; if (!(ka > F.ter + 1)) return null;
if (F.sobe) { if (!(ia > F.S.y + 0.1)) return null; X([F.S.x, F.S.y, F.S.z], ja, "elet_roscavel", F.dnPVC); } else {
X(ca, fa); X(fa, [L.p[0], ka - la.alt / 2, L.p[1]], "elet_roscavel", F.dnPVC);
N.push({ op: "familia", id: i + "cx" + (++P), famId: "ele-caixa-passagem-parede", tipoId: la.tipo, x: e(L.p[0] + ha[0] * ga.espessura / 2), y: e(ka), z: e(L.p[1] + ha[1] * ga.espessura / 2), rotY: e(Math.atan2(ha[0], ha[1])), inst: { Entrada_DN: F.dnPVC, Recuo_bocas: e(ga.espessura / 2) } }); Y();
X([L.p[0], ka + la.alt / 2, L.p[1]], ja, "elet_roscavel", F.dnPVC); }
ca = ja;
J.forEach(function (sa, ta) { if (sa > L.s + 0.02 && ta < J.length - 1) { var ua = [G[ta][0], ia, G[ta][1]]; X(ca, ua, "elet_roscavel", F.dnPVC); ca = ua; } });
var oa = N[N.length - 1]; if (oa.op === "trecho" && Math.abs(ca[1] - ia) < 1e-6 && oa.p1.y === oa.p2.y) { var pa = na[0] - ca[0], qa = na[1] - ca[2], ra = Math.abs(pa) < Math.abs(qa); ca = ra ? [na[0], ia, ca[2]] : [ca[0], ia, na[1]]; oa.p2 = { x: e(ca[0]), y: e(ca[1]), z: e(ca[2]) }; }
X(ca, [na[0], ia, na[1]], "elet_roscavel", F.dnPVC); X([na[0], ia, na[1]], [na[0], U.topo[1], na[1]], "elet_roscavel", F.dnPVC); ea = 0;
}
return { modo: H, ops: N, curvas: R, caixas: P, comprimento: V, custo: V + ea * 0.8 + (G.length - 2) * 1.5 + P * 0.5 + (R > l.curvas + 0.5 ? 200 : 0), entrada: L };
}
function z(F, G) {
var H = b("EleEnterrada", "./eleenterrada.js"); if (!H) return [];
var I = {}, J; for (J in F.est) I[J] = F.est[J]; var K = {}; for (J in (F.est.instalacoes || {})) K[J] = F.est.instalacoes[J];
K.trechos = c(K.trechos).concat(G.filter(function (M) { return M.op === "trecho"; })); I.instalacoes = K; I.familias = c(I.familias).concat(G.filter(function (M) { return M.op === "familia"; }));
var L = {}; G.forEach(function (M) { L[M.id] = 1; }); return H.analisar(I, { A: F.A, avaliarFam: F.av, terreno: F.ter }).violacoes.filter(function (M) { return L[M.trecho] || L[M.outro]; });
}
function A(F, G) {
var H = []; F.rotas.forEach(function (K) { var L = y(F, K, G); if (L) H.push(L); }); H.sort(function (K, L) { return K.custo - L.custo; });
var I = null, J = false; H.slice(0, 8).some(function (K) { K.viola = z(F, K.ops); J = J || K.viola.some(function (L) { return L.tipo === "raso" && L.exigido > 0.9; }); if (!I || K.viola.length < I.viola.length) I = K; return !K.viola.length; }); if (I) I.garagem = J; return I;
}
function B(F) { return F <= 25 ? 50 : F <= 35 ? 63 : F <= 70 ? 90 : 100; }
function C(F) {
F = F || {}; var G = { ok: false, motivo: "", ops: [], avisos: [], modo: "", comprimento: 0, caixas: 0 }, H = b("BimEdit", "./bimedit.js"), I = b("EleCircuitos", "./elecircuitos.js"), J = b("ElePadrao", "./elepadrao.js"), K = b("EleEnterrada", "./eleenterrada.js"), L = b("EleTracado", "./eletracado.js"), M = b("BimInst", "./biminst.js");
var N = F.entrada || {}, O = F.avaliarFam, P = F.estado; if (!H || !I || !J || !K || !L || !M || !P || !O) { G.motivo = "os motores da elétrica não carregaram."; return G; }
var Q = I.analisar({ estado: P, avaliarFam: O, criterios: F.criterios }); if (!Q.ok || !Q.quadro || !Q.quadro.p) { G.motivo = "O quadro ainda não está no modelo: gere o projeto elétrico antes."; return G; }
var R = Q.leitura, S = q(R), T = K._int.terrenoDe(Q, {}), U = Q.quadro; if (!S.tem) { G.motivo = "O modelo não tem cômodo fechado no térreo."; return G; }
var V = c(P.instalacoes && P.instalacoes.trechos).concat(c(P.familias)).filter(function (ka) { return ka && f(ka.id).indexOf(i) === 0 && f(ka.id) !== i + "padrao"; }).map(function (ka) { return { op: "apagar", id: ka.id }; }), W = V.concat();
var X = J.achar(P, O)[0], Y, Z = f(Q.demanda && Q.demanda.entrada && Q.demanda.entrada.faixa), _ = B(d(Q.alimentador && Q.alimentador.secao, 16)), $ = Math.max(32, d(Q.demanda && Q.demanda.entrada && Q.demanda.entrada.eletrodutoPVC_mm, 32));
var aa = { Saida_DN: _, Profundidade_saida: 0.75 };
if (X) { Y = g({ op: "familia", id: X.f.id, famId: j, tipoId: X.f.tipoId, x: X.f.x, y: d(X.f.y, 0), z: X.f.z, rotY: d(X.f.rotY, 0), inst: X.f.inst || {} }); aa = { Saida_DN: Math.max(_, d(X.v.Saida_DN, 50)), Profundidade_saida: Math.max(d(X.v.Profundidade_saida, 0.75), 0.75) }; _ = aa.Saida_DN; }
else {
var ba = N.montagem || "aco", ca = J.ORDEM, da = N.faixa && N.faixa !== "auto" ? N.faixa : Z || "C1", ea = n(ba) ? "C1" : "C3";
if (ca.indexOf(da) > ca.indexOf(ea)) {
if (n(ba) && ca.indexOf(da) <= ca.indexOf("C3")) { G.motivo = "Na parede o padrão vai até 63 A trifásico, e a demanda pede a faixa " + da + ". Escolha poste ou mureta."; return G; }
G.avisos.push("A demanda pede a faixa " + da + ", acima do maior padrão da biblioteca (100 A): entrou o de 100 A. A concessionária pede projeto da entrada à parte."); da = ea;
}
var fa = r(R, S, N, ba, e(T)); if (fa.motivo) { G.motivo = fa.motivo; return G; }
Y = { op: "familia", id: i + "padrao", famId: j, tipoId: ba + "-" + da.toLowerCase(), x: fa.x, y: fa.y, z: fa.z, rotY: fa.rotY, inst: {} };
}
function ga(ka, la) {
aa.Profundidade_saida = Math.max(aa.Profundidade_saida, ka + 0.05); var ma = g(Y); ma.inst = ma.inst || {}; for (var na in aa) ma.inst[na] = aa[na]; if (la) ma.inst.Saida_sobe = true;
var oa = O(j, ma.tipoId, ma.inst); if (!oa || oa.ok === false) return null;
var pa = M.conectoresDe(oa, ma).filter(function (Ma) { return /:saida_/.test(Ma.id); }); if (!pa.length) return null; var qa = pa.filter(function (Ma) { return /fundos|duto|desce|sobe/.test(Ma.id); })[0] || pa[0], ra = qa.dirTubo ? (Array.isArray(qa.dirTubo) ? qa.dirTubo : [qa.dirTubo.x, qa.dirTubo.y, qa.dirTubo.z]) : [0, 0, 0], sa = Math.abs(d(ra[1], 0)) > 0.5, ta = [Math.sin(ma.rotY), Math.cos(ma.rotY)];
var ua = O("ele-caixa-enterrada", "con40", { Entrada_DN: _, Eixo_bocas: l.eixoBoca }), va = ua && ua.valores; if (!va) return null; var wa = O("ele-caixa-passagem-parede", "", {}), xa = wa && wa.valores, ya = L.tetos ? L.tetos(P) : null, za = {}, Aa; for (Aa in P) za[Aa] = P[Aa];
var Ba = {}; W.forEach(function (Ma) { Ba[Ma.id] = 1; }); za.familias = c(P.familias).filter(function (Ma) { return Ma.id !== ma.id && !Ba[Ma.id]; }).concat([ma]); var Ca = {}; for (Aa in P.instalacoes || {}) Ca[Aa] = P.instalacoes[Aa]; Ca.trechos = c(Ca.trechos).filter(function (Ma) { return !Ba[Ma.id]; }); za.instalacoes = Ca;
var Da = sa || !qa.dirTubo ? [-ta[0], -ta[1]] : [d(ra[0], 0), d(ra[2], 0)], Ea = S.par.length ? S.par[0].rotY : 0, Fa = sa ? ka + 0.05 : T - qa.y;
var Ga = { est: za, av: O, A: Q, L: R, C: S, ter: T, eixo: Fa, qd: U, S: qa, desce: sa, sobe: !!la, dn: _, dnPVC: $, caixa: { tipo: "con40", externa: d(va.Largura_externa, 0.46), eixo: d(va.Profundidade_eixo, 0.39) }, caixaParede: xa ? { tipo: "", alt: d(xa.Altura, 0.2) } : null,
teto: function (Ma, Na) { var Oa = -Infinity; Ma.concat([Na.p, [U.p[0], U.p[2]]]).forEach(function (Pa) { var Qa = S.em(Pa) || (h(Pa, Na.p) < 0.01 ? S.em([Na.p[0] + Na.d[0] * 0.3, Na.p[1] + Na.d[1] * 0.3]) : null); if (!Qa) return; var Ra = ya && ya.correAmb ? ya.correAmb(Pa[0], Pa[1], d(Qa.base, 0), Qa) : null; Oa = Math.max(Oa, Ra != null ? Ra : d(Qa.base, 0) + d(Qa.pe, 2.6)); }); return isFinite(Oa) ? Oa : U.topo[1] + 0.8; } };
Ga.rotas = t([qa.x, qa.z], Da, [U.p[0], U.p[2]], S, Ea);
if (la) { var Ha = A(Ga, "alto"); if (Ha) { Ha.pad = ma; Ha.sobe = true; } return Ha; }
var Ia = sa && S.dentro([qa.x + Da[0] * 0.45, qa.z + Da[1] * 0.45]), Ja = N.modo === "chao" ? null : Ia ? ga(ka, true) : Ga.caixaParede ? A(Ga, "alto") : null, Ka = N.modo === "alto" ? null : A(Ga, "chao"), La = !Ja ? Ka : !Ka ? Ja : Ja.viola.length !== Ka.viola.length ? (Ja.viola.length < Ka.viola.length ? Ja : Ka) : Ja.custo < Ka.custo ? Ja : Ka; if (La && !La.pad) La.pad = ma; return La;
}
var ha = ga(l.prof); if (ha && ha.garagem) { var ia = aa.Profundidade_saida, ja = ga(l.profVeic); if (!ja || ja.viola.length > ha.viola.length || (ja.viola.length === ha.viola.length && ja.custo * 1.15 >= ha.custo)) aa.Profundidade_saida = ia; else { ha = ja; G.avisos.push("O duto passa sob garagem ou rampa: a vala foi para 1,00 m de profundidade."); } }
if (!ha) { G.motivo = N.modo === "alto" ? "Não achei parede livre para subir por cima até o quadro. Escolha pelo chão." : "Não achei caminho do padrão até o quadro."; return G; }
G.ops = V.concat(X ? [{ op: "instancia", id: Y.id, inst: ha.sobe ? { Saida_sobe: true } : { Saida_DN: aa.Saida_DN, Profundidade_saida: aa.Profundidade_saida } }] : [ha.pad], ha.ops); G.modo = ha.modo; G.comprimento = Math.round(ha.comprimento * 100) / 100; G.caixas = ha.caixas; G.curvas = Math.round(ha.curvas); G.padrao = { id: Y.id, tipoId: Y.tipoId }; G.dn = _;
ha.viola.forEach(function (ka) { if (G.avisos.indexOf(ka.texto) < 0) G.avisos.push(ka.texto + "."); }); if (ha.curvas > l.curvas + 0.5) G.avisos.push("Há mais de 270° de curvas entre duas caixas no ramal do padrão: ponha uma caixa no meio.");
G.ok = true; return G;
}
function D(F, G) {
var H = b("BimEdit", "./bimedit.js"), I = b("EleProjeto", "./eleprojeto.js"); if (!F || !F.ok || !H || !I) return null; var J = c(G.ops).concat(F.lote ? [F.lote] : []), K = F.estadoFinal || H.aplicar(g(J)), L;
try { L = C({ estado: K, avaliarFam: G.avaliarFam, criterios: G.criterios, entrada: G.entrada }); } catch (O) { L = { ok: false, motivo: "falhou: " + (O && O.message ? O.message : O), ops: [], avisos: [] }; }
F.ramal = L; if (!L.ok) { F.pendencias = c(F.pendencias).concat(["Ligação do padrão de entrada ao quadro: " + L.motivo]); return L; }
if (!F.lote) F.lote = { op: "lote", id: "eleproj-ramal-" + (G.loteId || Date.now().toString(36)), origem: "eletrica-projeto", pedido: "Padrão de entrada até o quadro", ops: [] };
F.lote.ops = F.lote.ops.concat(L.ops); F.ops = c(F.ops).concat(L.ops); F.estadoFinal = H.aplicar(g(c(G.ops).concat([F.lote])));
var M = I.relatorio(F.estadoFinal, G.avaliarFam, G.criterios), N = F.relatorio || {}; ["auditoria", "passos", "voltas", "corrigidos"].forEach(function (O) { M[O] = N[O]; }); M.avisos = c(M.avisos).concat(L.avisos); F.relatorio = M;
F.avisos = c(F.avisos).filter(function (O) { return !/PROVISÓRIOS \(critério RA\): informe a distância/.test(O); }).concat(L.avisos); return L;
}
var E = { VERSAO: 1, PRE: i, K: l, MONTAGENS: m, completar: C, noProjeto: D, naParede: n, dutoDe: B, _int: { casaDe: q, posicionar: r, caminhos: t } };
a.EleRamal = E;
if (typeof module !== "undefined" && module.exports) module.exports = E;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
