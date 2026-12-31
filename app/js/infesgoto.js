/*RA:54735f34d3edb19f21f560d51ddfbd35:5511c461af5c8d53680f5adea926449a*/
(function (a) {
"use strict";
var b = Math.PI, c = 9.80665, d = 1000, e = d * c;
function f(B) { return typeof B === "number" && isFinite(B); }
function g(B, C) { if (B == null || B === "") return C; var D = Number(B); return isFinite(D) ? D : C; }
function h(B) { return Array.isArray(B) ? B : []; }
function i(B, C) {
C = Math.max(0, Math.min(1, C));
var D = 2 * Math.acos(1 - 2 * C), E = B * B * (D - Math.sin(D)) / 8, F = B * D / 2;
return { theta: D, yD: C, y: C * B, A: E, P: F, R: F > 0 ? E / F : 0, T: B * Math.sin(D / 2) };
}
function j(B, C, D, E) { var F = i(B, E); return F.A > 0 ? F.A * Math.pow(F.R, 2 / 3) * Math.sqrt(D) / C : 0; }
var k = (function () {
var B = 0.5, C = 1, D, E, F, G = function (H) { return j(1, 1, 1, H); };
for (D = 0; D < 200; D++) { E = B + (C - B) / 3; F = C - (C - B) / 3; if (G(E) < G(F)) B = E; else C = F; }
return (B + C) / 2;
})();
function l(B, C, D, E) {
var F = j(B, C, D, k), G = j(B, C, D, 1);
if (!(E > 0)) return { yD: 0, sobrecarga: false, Qf: G, Qmax: F };
if (E > F * (1 + 1e-12)) return { yD: 1, sobrecarga: true, Qf: G, Qmax: F };
var H = 0, I = k, J, K;
for (K = 0; K < 200; K++) { J = (H + I) / 2; if (j(B, C, D, J) < E) H = J; else I = J; }
return { yD: (H + I) / 2, sobrecarga: false, Qf: G, Qmax: F };
}
function m(B, C, D, E, F) {
var G = l(B, C, D, E), H = i(B, G.yD), I = H.A > 0 ? E / H.A : 0, J = H.R;
var K = { Q: E, yD: G.yD, y: H.y, A: H.A, Rh: J, T: H.T, V: I, tau: e * J * D, Fr: H.T > 0 && H.A > 0 ? I / Math.sqrt(c * H.A / H.T) : null, sobrecarga: G.sobrecarga, Qplena: G.Qf, Qmax: G.Qmax, Vc: null };
if (F != null && isFinite(F) && F > 0) K.Vc = F * Math.sqrt(c * J);
return K;
}
function n(B, C, D, E) { var F = i(B, E); if (!(F.A > 0)) return null; var G = D * C / (F.A * Math.pow(F.R, 2 / 3)); return G * G; }
function o(B, C, D, E, F, G) {
function H(M) { return m(B, C, M, D, null).tau; }
if (H(F) >= E) return F;
if (!(H(G) >= E)) return null;
var I = F, J = G, K, L;
for (K = 0; K < 200; K++) { L = (I + J) / 2; if (H(L) < E) I = L; else J = L; }
return J;
}
function p(B) {
var C = [], D = h(B && B.nos), E = h(B && B.trechos), F = {}, G, H;
if (!D.length) C.push("Rede sem PVs.");
if (!E.length) C.push("Rede sem trechos.");
D.forEach(function (S, T) { var U = String(S.id); if (F[U] != null) C.push("PV repetido: " + U); F[U] = T; });
var I = {}, J = {}, K = {};
D.forEach(function (S) { J[String(S.id)] = []; });
E.forEach(function (S) {
var T = String(S.id);
if (K[T]) C.push("Trecho repetido: " + T); K[T] = 1;
if (F[String(S.de)] == null || F[String(S.para)] == null) { C.push("Trecho " + T + " liga PV inexistente."); return; }
if (String(S.de) === String(S.para)) { C.push("Trecho " + T + " liga o PV a ele mesmo."); return; }
if (I[String(S.de)]) C.push("PV " + S.de + " tem dois trechos de saida (" + I[String(S.de)] + " e " + T + "): a rede e ramificada, um so trecho sai de cada PV.");
else I[String(S.de)] = T;
J[String(S.para)].push(T);
if (!(g(S.diam, 0) > 0)) C.push("Trecho " + T + " sem diametro.");
if (!(g(S.n, 0) > 0)) C.push("Trecho " + T + " sem coeficiente de Manning n (informar com a fonte).");
if (!f(g(S.decl, NaN)) || !(g(S.decl, 0) > 0)) C.push("Trecho " + T + " sem declividade (use o dimensionamento assistido ou informe).");
});
D.forEach(function (S) { if (!f(g(S.cota, NaN))) C.push("PV " + S.id + " sem cota do terreno."); if (!f(g(S.x, NaN)) || !f(g(S.z, NaN))) C.push("PV " + S.id + " sem posicao."); });
var L = {}, M = [], N = [], O = {};
E.forEach(function (S) { O[String(S.id)] = S; });
D.forEach(function (S) { L[String(S.id)] = J[String(S.id)].length; });
D.forEach(function (S) { if (L[String(S.id)] === 0) N.push(String(S.id)); });
while (N.length) { var P = N.shift(); M.push(P); var Q = I[P]; if (Q) { var R = String(O[Q].para); L[R]--; if (L[R] === 0) N.push(R); } }
if (M.length !== D.length && !C.length) C.push("A rede tem laco (ciclo): o esgoto por gravidade e uma arvore sem circuito fechado.");
return { ok: C.length === 0, erros: C, ix: F, saida: I, entra: J, ordem: M, porId: O };
}
function q(B, C, D) { var E = g(B.comp, NaN); if (f(E) && E > 0) return E; var F = D.x - C.x, G = D.z - C.z; return Math.sqrt(F * F + G * G); }
function r(B, C) {
var D = C && C.assentamento, E = null;
if (D === "passeio") E = g(B.recobMinPasseio, null); else if (D === "via") E = g(B.recobMinVia, null);
return E != null ? E : g(B.recobMin, null);
}
function s(B, C) {
var D = B && B.degrauTabela;
if (D && C != null) { var E = g(D[String(Math.round(C))], null); if (E != null) return E; }
return g(B.alturaQueda, null);
}
function t(B) {
var C = p(B);
if (!C.ok) return { ok: false, motivo: C.erros[0], erros: C.erros };
var D = B.opcoes || {}, E = B.criterio || {}, F = h(B.nos), G = h(B.trechos), H = [], I = [], J, K;
var L = g(D.perCapita, null), M = g(D.retorno, null), N = g(D.k1, null), O = g(D.k2, null), P = g(D.k2Ini, O), Q = g(D.infiltracao, null), R = g(D.qMin, null);
var S = g(D.perCapitaIni, L), T = g(D.perCapitaFim, L);
var U = D.concordancia === "lamina" || D.concordancia === "coroa" || D.concordancia === "geratriz" ? D.concordancia : null;
var V = Math.max(0, g(D.perdaPV, 0)), W = Math.max(0, g(D.espParede, 0));
function X(oa, pa) { if (oa == null) H.push("Informar " + pa + " (NBR 9649 / concessionaria)."); }
X(Q, "a taxa de infiltracao (L/s.km)"); X(R, "a vazao minima de calculo (L/s)");
["tauMin", "yDmax", "declMin", "diamMin", "recobMin"].forEach(function (oa) { if (g(E[oa], null) == null) H.push("Informar o criterio " + z[oa] + " (NBR 9649 / concessionaria)."); });
if (!U) H.push("Informar a regra de concordancia dos PVs (geratriz inferior, lamina ou geratriz superior): calculo provisorio pela geratriz inferior.");
if (!E.fonte || !String(E.fonte).trim()) H.push("Informar a FONTE dos criterios (norma, edicao e item, ou documento da concessionaria).");
if (!U) U = "geratriz";
var Y = false;
var Z = {};
G.forEach(function (oa) {
var pa = F[C.ix[String(oa.de)]], qa = F[C.ix[String(oa.para)]], ra = q(oa, pa, qa), sa = 0, ta = 0, ua = 0, va = 0;
if (g(oa.popIni, null) != null || g(oa.popFim, null) != null) { sa = g(oa.popIni, 0); ta = g(oa.popFim, g(oa.popIni, 0)); }
else if (g(oa.lotes, null) != null) { var wa = g(D.habEconIni, null), xa = g(D.habEconFim, null); if (wa == null || xa == null) { H.push("Trecho " + oa.id + " tem lotes: informar habitantes por economia (inicio e fim de plano)."); wa = 0; xa = 0; } sa = oa.lotes * wa; ta = oa.lotes * xa; }
else if (g(oa.densIni, null) != null || g(oa.densFim, null) != null) { sa = g(oa.densIni, 0) * ra; ta = g(oa.densFim, g(oa.densIni, 0)) * ra; }
if (g(oa.taxaLinIni, null) != null || g(oa.taxaLinFim, null) != null) { ua = g(oa.taxaLinIni, 0) * ra; va = g(oa.taxaLinFim, g(oa.taxaLinIni, 0)) * ra; }
if (sa > 0 || ta > 0) Y = true;
Z[String(oa.id)] = { L: ra, popIni: sa, popFim: ta, qDirIni: ua, qDirFim: va };
});
F.forEach(function (oa) { if (g(oa.popIni, 0) > 0 || g(oa.popFim, 0) > 0) Y = true; });
if (Y) {
var _ = []; [["perCapita (ou perCapitaIni e perCapitaFim)", S == null || T == null ? null : 1], ["retorno", M], ["k1", N], ["k2", O]].forEach(function (oa) { if (oa[1] == null) _.push(oa[0]); });
if (_.length) return { ok: false, motivo: "Ha populacao contribuinte: informar " + _.join(", ") + " (consumo per capita, coeficiente de retorno, K1 e K2: NBR 9649 / concessionaria).", erros: ["faltam coeficientes: " + _.join(", ")], pendencias: H };
}
var $ = {}, aa = {};
function ba() { return { popIni: 0, popFim: 0, qDirIni: 0, qDirFim: 0, L: 0, qConcIni: 0, qConcFim: 0 }; }
C.ordem.forEach(function (oa) {
var pa = F[C.ix[oa]], qa = ba();
qa.popIni += g(pa.popIni, 0); qa.popFim += g(pa.popFim, g(pa.popIni, 0));
var ra = g(pa.qConc, 0); qa.qConcIni += g(pa.qConcIni, ra); qa.qConcFim += g(pa.qConcFim, ra);
C.entra[oa].forEach(function (va) { var wa = aa[va]; ["popIni", "popFim", "qDirIni", "qDirFim", "L", "qConcIni", "qConcFim"].forEach(function (xa) { qa[xa] += wa[xa]; }); });
$[oa] = qa;
var sa = C.saida[oa];
if (sa) { var ta = Z[sa], ua = {}; ["popIni", "popFim", "qDirIni", "qDirFim", "L", "qConcIni", "qConcFim"].forEach(function (va) { ua[va] = qa[va]; }); ua.popIni += ta.popIni; ua.popFim += ta.popFim; ua.qDirIni += ta.qDirIni; ua.qDirFim += ta.qDirFim; ua.L += ta.L; aa[sa] = ua; }
});
var ca = {}, da = [];
G.forEach(function (oa) {
var pa = String(oa.id), qa = aa[pa], ra = Z[pa], sa = g(oa.diam, 0) / 1000, ta = Number(oa.n), ua = Number(oa.decl);
var va = Y ? qa.popIni * S * M * P / 86400 : 0, wa = Y ? qa.popFim * T * M * N * O / 86400 : 0;
var xa = (Q == null ? 0 : Q) * qa.L / 1000;
var ya = va + qa.qDirIni + xa + qa.qConcIni, za = wa + qa.qDirFim + xa + qa.qConcFim;
var Aa = R != null ? Math.max(ya, R) : ya, Ba = R != null ? Math.max(za, R) : za;
var Ca = m(sa, ta, ua, Aa / 1000, g(E.kVc, null)), Da = m(sa, ta, ua, Ba / 1000, g(E.kVc, null));
var Ea = { id: pa, de: String(oa.de), para: String(oa.para), comp: ra.L, diam: g(oa.diam, 0), n: ta, decl: ua, material: oa.material || "", assentamento: oa.assentamento || "", popAcumIni: qa.popIni, popAcumFim: qa.popFim, extensaoAcum: qa.L,
qDomIni: va + qa.qDirIni, qDomFim: wa + qa.qDirFim, qInf: xa, qConcIni: qa.qConcIni, qConcFim: qa.qConcFim, qBrutoIni: ya, qBrutoFim: za, qIni: Aa, qFim: Ba, usouQMin: R != null && (ya < R || za < R), hIni: Ca, hFim: Da, violacoes: [], aviso: [] };
ca[pa] = Ea; da.push(Ea);
});
var ea = {}, fa = [];
C.ordem.forEach(function (oa) {
var pa = F[C.ix[oa]], qa = C.entra[oa].map(function (Ea) { return ca[Ea]; }), ra = C.saida[oa], sa = ra ? ca[ra] : null, ta = null, ua = "", va = null;
var wa = sa ? sa.diam / 1000 : null, xa = sa ? sa.hFim.y : 0;
if (f(g(pa.cotaFundoSaida, NaN))) { ta = Number(pa.cotaFundoSaida); ua = "fixada"; }
else if (!qa.length) {
if (f(g(pa.profInicial, NaN))) { ta = pa.cota - Number(pa.profInicial); ua = "profundidade informada"; }
else if (sa && r(E, sa) != null) { ta = pa.cota - r(E, sa) - wa - W; ua = "recobrimento minimo"; }
else { H.push("PV " + oa + " de cabeceira sem profundidade: informar a profundidade inicial ou o recobrimento minimo."); ta = pa.cota - (wa || 0.2) - 0.9; ua = "PROVISORIO (sem criterio)"; }
} else {
var ya = qa.map(function (Ea) { return ea[Ea.de].cotaFundoSaida - Ea.decl * Ea.comp; });
var za = Math.min.apply(null, ya);
if (U === "lamina" && sa) { var Aa = Math.min.apply(null, qa.map(function (Ea, Fa) { return ya[Fa] + Ea.hFim.y; })); za = Math.min(za, Aa - xa); }
else if (U === "coroa" && sa) { var Ba = Math.min.apply(null, qa.map(function (Ea, Fa) { return ya[Fa] + Ea.diam / 1000; })); za = Math.min(za, Ba - wa); }
ta = za - V; ua = "concordancia: " + U;
}
var Ca = { id: oa, tipo: pa.tipo || "pv", x: pa.x, z: pa.z, cota: Number(pa.cota), cotaFundoSaida: ta, origem: ua, profundidade: Number(pa.cota) - ta, degraus: [], entrantes: qa.map(function (Ea) { return Ea.id; }), saida: ra || null, qFimTotal: sa ? sa.qFim : null };
ea[oa] = Ca; fa.push(Ca);
qa.forEach(function (Ea) {
var Fa = ea[Ea.de].cotaFundoSaida - Ea.decl * Ea.comp, Ga = Fa - ta;
if (Ga < -1e-6) { I.push("PV " + oa + ": o fundo de saida (" + ta.toFixed(3) + ") fica ACIMA do fundo de chegada do trecho " + Ea.id + " (" + Fa.toFixed(3) + "): contra-declive."); Ea.violacoes.push("contra-declive no PV " + oa); }
var Ha = s(E, sa ? sa.diam : null);
Ca.degraus.push({ trecho: Ea.id, altura: Math.max(0, Ga), tuboQueda: Ha != null ? Ga > Ha + 1e-9 : false, limite: Ha });
});
if (sa && qa.length) {
var Da = ta + sa.hFim.y;
qa.forEach(function (Ea) {
var Fa = ea[Ea.de].cotaFundoSaida - Ea.decl * Ea.comp, Ga = Fa + Ea.hFim.y;
if (Da > Ga + 1e-6) { var Ha = "PV " + oa + ": remanso (NBR 9649:1986 5.1.7): o nivel d'agua de saida (" + Da.toFixed(3) + " m) fica acima do de chegada do trecho " + Ea.id + " (" + Ga.toFixed(3) + " m); verificar a influencia do remanso a montante."; I.push(Ha); Ea.aviso.push(Ha); Ca.remanso = true; }
});
}
if (pa.tipo === "til" || pa.tipo === "tl") {
if (Ca.profundidade >= 3.0 - 1e-9) { I.push("PV " + oa + " (" + pa.tipo.toUpperCase() + "): profundidade " + Ca.profundidade.toFixed(2) + " m; a NBR 9649:1986 (5.2.5 d) exige poco de visita (PV) a partir de 3,00 m" + (Ca.profundidade > 6 ? " e a NBR 14486:2000 (6.2.6) acima de 6 m (rede de PVC)" : "") + "."); Ca.pvObrigatorio = true; }
}
if (sa) { sa.cotaFundoMont = ta; sa.cotaFundoJus = ta - sa.decl * sa.comp; }
});
var ga = g(E.recobMin, null), ha = g(E.tauMin, null), ia = g(E.yDmax, null), ja = g(E.yDmaxVc, null), ka = g(E.declMin, null), la = g(E.velMax, null), ma = g(E.diamMin, null);
da.forEach(function (oa) {
var pa = ea[oa.de], qa = ea[oa.para], ra = oa.diam / 1000;
oa.cotaTerrenoMont = pa.cota; oa.cotaTerrenoJus = qa.cota;
oa.recobMont = pa.cota - (oa.cotaFundoMont + ra + W); oa.recobJus = qa.cota - (oa.cotaFundoJus + ra + W);
oa.profMont = pa.cota - oa.cotaFundoMont; oa.profJus = qa.cota - oa.cotaFundoJus;
oa.ldTerreno = oa.comp > 0 ? (pa.cota - qa.cota) / oa.comp : null;
oa.aguaJus = oa.cotaFundoJus + oa.hFim.y;
var sa = oa.hFim;
if (ha != null && oa.hIni.tau < ha - 1e-9) oa.violacoes.push("tensao trativa " + oa.hIni.tau.toFixed(3) + " Pa (inicio de plano) abaixo de " + ha);
var ta = ia; if (sa.Vc != null && sa.V > sa.Vc && ja != null) ta = ja;
if (ta != null && sa.yD > ta + 1e-9) oa.violacoes.push("lamina y/D " + sa.yD.toFixed(3) + " (fim de plano) acima de " + ta + (ta === ja && ta !== ia ? " (velocidade acima da critica)" : ""));
if (sa.sobrecarga) oa.violacoes.push("conduto sem capacidade em escoamento livre (Q maior que a maxima do tubo)");
if (la != null && sa.V > la + 1e-9) oa.violacoes.push("velocidade " + sa.V.toFixed(2) + " m/s acima de " + la);
if (ma != null && oa.diam < ma - 1e-9) oa.violacoes.push("diametro " + oa.diam + " mm abaixo do minimo " + ma);
if (ka != null && oa.decl < ka - 1e-12) oa.violacoes.push("declividade " + oa.decl + " abaixo do minimo " + ka);
var ua = r(E, oa);
if (ua != null && Math.min(oa.recobMont, oa.recobJus) < ua - 1e-6) oa.violacoes.push("recobrimento " + Math.min(oa.recobMont, oa.recobJus).toFixed(2) + " m abaixo do minimo " + ua + (oa.assentamento ? " (" + oa.assentamento + ")" : ""));
oa.fora = oa.violacoes.length > 0;
});
var na = da.reduce(function (oa, pa) { return oa + pa.comp; }, 0);
return { ok: true, erros: [], pendencias: H, avisos: I, ordem: C.ordem, regra: U, usaPop: Y, trechos: ca, nos: ea, listaTrechos: da, listaNos: fa, extensaoTotal: na,
exutorios: fa.filter(function (oa) { return !oa.saida; }).map(function (oa) { return oa.id; }), foraCriterio: da.filter(function (oa) { return oa.fora; }).map(function (oa) { return oa.id; }) };
}
function u(B) {
var C = [], D = {}, E = {}, F = {}, G = B.trechos;
B.listaNos.forEach(function (R) { F[R.id] = R.entrantes.slice(); });
B.ordem.forEach(function (R) { var S = 0; F[R].forEach(function (T) { var U = G[T]; S = Math.max(S, E[U.de] + U.comp); }); E[R] = S; });
function H(R, S) {
var T = [R], U = [], V = R;
for (;;) {
var W = null, X = -1;
F[V].forEach(function (Y) { if (S && D[Y]) return; var Z = G[Y], _ = E[Z.de] + Z.comp; if (_ > X) { X = _; W = Z; } });
if (!W) break; U.push(W.id); T.push(W.de); V = W.de;
}
return { nos: T.reverse(), trechos: U.reverse() };
}
var I = [];
B.exutorios.forEach(function (R) { var S = H(R, false); if (S.trechos.length) { S.id = "C" + (C.length + 1); C.push(S); S.trechos.forEach(function (T) { D[T] = 1; }); } });
var J = true;
while (J) {
J = false;
for (var K = 0; K < C.length && !J; K++) {
for (var L = 0; L < C[K].nos.length && !J; L++) {
var M = C[K].nos[L];
for (var N = 0; N < F[M].length; N++) {
var O = F[M][N]; if (D[O]) continue;
var P = G[O], Q = H(P.de, true); Q.nos.push(M); Q.trechos.push(O); Q.id = "C" + (C.length + 1); Q.ramalDe = C[K].id; C.push(Q);
Q.trechos.forEach(function (R) { D[R] = 1; }); J = true; break;
}
}
}
}
return C;
}
function v(B, C, D, E) {
E = E || 2; var F = [], G = [], H = 0, I, J;
for (I = 0; I < C.nos.length; I++) {
var K = B.nos[C.nos[I]], L = I < C.trechos.length ? B.trechos[C.trechos[I]] : null, M = I > 0 ? B.trechos[C.trechos[I - 1]] : null;
G.push({ id: K.id, s: H, cota: K.cota, fundoSaida: K.cotaFundoSaida, fundoChegada: M ? M.cotaFundoJus : null, prof: K.profundidade, tipo: K.tipo });
if (L) {
var N = K, O = B.nos[L.para], P = Math.max(1, Math.ceil(L.comp / E));
for (J = 0; J < P; J++) { var Q = J / P, R = N.x + (O.x - N.x) * Q, S = N.z + (O.z - N.z) * Q, T = typeof D === "function" ? D(R, S) : null; if (T == null) T = N.cota + (O.cota - N.cota) * Q; F.push({ s: H + L.comp * Q, terreno: T, fundo: L.cotaFundoMont + (L.cotaFundoJus - L.cotaFundoMont) * Q, topo: L.cotaFundoMont + (L.cotaFundoJus - L.cotaFundoMont) * Q + L.diam / 1000 }); }
H += L.comp;
}
}
var U = B.nos[C.nos[C.nos.length - 1]]; F.push({ s: H, terreno: U.cota, fundo: C.trechos.length ? B.trechos[C.trechos[C.trechos.length - 1]].cotaFundoJus : U.cotaFundoSaida, topo: (C.trechos.length ? B.trechos[C.trechos[C.trechos.length - 1]].cotaFundoJus + B.trechos[C.trechos[C.trechos.length - 1]].diam / 1000 : U.cotaFundoSaida) });
return { pts: F, pvs: G, extensao: H };
}
function w(B, C) { return B == null || !isFinite(B) ? "" : (Math.round(B * Math.pow(10, C)) / Math.pow(10, C)).toFixed(C).replace(".", ","); }
function x(B) {
var C = ["Trecho", "PV mont.", "PV jus.", "Ext. (m)", "Decl. (m/m)", "DN (mm)", "n", "Pop. ini.", "Pop. fim", "Q ini. (L/s)", "Q fim (L/s)", "y/D ini.", "y/D fim", "V ini. (m/s)", "V fim (m/s)", "Tensao ini. (Pa)", "Tensao fim (Pa)", "CT mont. (m)", "CT jus. (m)", "CF mont. (m)", "CF jus. (m)", "Prof. mont. (m)", "Prof. jus. (m)", "Recob. mont. (m)", "Recob. jus. (m)", "Degrau no PV jus. (m)", "Situacao"];
var D = B.listaTrechos.map(function (E) {
var F = B.nos[E.para], G = F.degraus.filter(function (H) { return H.trecho === E.id; })[0];
return [E.id, E.de, E.para, w(E.comp, 2), w(E.decl, 5), w(E.diam, 0), w(E.n, 3), w(E.popAcumIni, 0), w(E.popAcumFim, 0), w(E.qIni, 2), w(E.qFim, 2), w(E.hIni.yD, 3), w(E.hFim.yD, 3), w(E.hIni.V, 2), w(E.hFim.V, 2), w(E.hIni.tau, 2), w(E.hFim.tau, 2),
w(E.cotaTerrenoMont, 3), w(E.cotaTerrenoJus, 3), w(E.cotaFundoMont, 3), w(E.cotaFundoJus, 3), w(E.profMont, 2), w(E.profJus, 2), w(E.recobMont, 2), w(E.recobJus, 2), G ? w(G.altura, 2) + (G.tuboQueda ? " (tubo de queda)" : "") : "", E.fora ? "FORA: " + E.violacoes.join("; ") : "ok"];
});
return { cab: C, linhas: D };
}
function y(B) {
var C = x(B), D = function (E) { E = String(E); return /[;"\n]/.test(E) ? '"' + E.replace(/"/g, '""') + '"' : E; };
return "﻿" + [C.cab].concat(C.linhas).map(function (E) { return E.map(D).join(";"); }).join("\r\n") + "\r\n";
}
var z = { tauMin: "tensao trativa minima (Pa)", yDmax: "lamina maxima y/D", declMin: "declividade minima (m/m)", diamMin: "diametro minimo (mm)", recobMin: "recobrimento minimo (m)" };
var A = { VERSAO: 1, G: c, GAMMA: e, YD_QMAX: k, geo: i, qManning: j, lamina: l, estado: m, declParaLamina: n, declParaTensao: o, normalizar: p, calcular: t, recobDoTrecho: r, limiteDegrau: s, comprimento: q, coletores: u, perfil: v, planilha: x, csv: y };
a.InfEsgoto = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
