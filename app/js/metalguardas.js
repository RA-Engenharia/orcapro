/*RA:814b3918f849c75eaad95921932d28f0:dc9de4d923e89736ab1341e16e9708aa*/
(function (a) {
"use strict";
function b(F, G) { if (a[F]) return a[F]; if (typeof require === "function") { try { return require(G); } catch (H) {} } return null; }
function c() { return b("AcoAcessos", "./acoacessos.js"); }
function d(F, G) { if (F == null || F === "") return G; var H = Number(String(F).replace(",", ".")); return isFinite(H) ? H : G; }
function e(F) { return Array.isArray(F) ? F : []; }
function f(F) { return Math.round(F * 1e4) / 1e4; }
function g(F, G) { return [F[0] + G[0], F[1] + G[1], F[2] + G[2]]; }
function h(F, G) { return [F[0] - G[0], F[1] - G[1], F[2] - G[2]]; }
function i(F, G) { return [F[0] * G, F[1] * G, F[2] * G]; }
function j(F, G) { return F[0] * G[0] + F[1] * G[1] + F[2] * G[2]; }
function k(F) { return Math.sqrt(j(F, F)); }
function l(F) { var G = k(F); return G > 1e-12 ? i(F, 1 / G) : null; }
function m(F, G) { var H = Math.cos(G), I = Math.sin(G); return [F[0] * H + F[2] * I, F[1], -F[0] * I + F[2] * H]; }
var n = [0, 1, 0], o = 7850, p = 2500;
var q = {
travessas: { rotulo: "Travessas (sem preenchimento)" },
barras: { rotulo: "Barras verticais" },
tela: { rotulo: "Tela (malha soldada)" },
perfurada: { rotulo: "Chapa perfurada" },
vidro: { rotulo: "Vidro laminado" }
};
function r(F) { if (!F) return 0.024; if (F.D) return F.D / 2; if (F.b) return F.b / 2; if (F.d) return F.d / 2; return 0.024; }
function s(F) { var G = []; e(F).forEach(function (H) { if (!G.length || k(h(H, G[G.length - 1])) > 0.05) G.push(H.slice()); }); return G; }
function t(F, G) {
var H = s(F), I = H.length, J = [], K = [], L = d(G, 1);
var M = I > 3 && k(h(H[0], H[I - 1])) < 1e-3;
if (I < 2 || !(L > 0)) return { P: H, posts: J, vaos: K, fechado: M };
for (var N = 0; N + 1 < I; N++) {
var O = H[N], P = h(H[N + 1], O), Q = k(P), R = Math.max(1, Math.ceil(Q / L - 1e-9));
for (var S = 0; S <= R; S++) { if (S === 0 && N > 0) continue; if (M && N === I - 2 && S === R) continue; J.push(g(O, i(P, S / R))); }
for (var T = 0; T < R; T++) K.push({ a: g(O, i(P, T / R)), b: g(O, i(P, (T + 1) / R)), seg: N, L: Q / R });
}
return { P: H, posts: J, vaos: K, fechado: M };
}
function u(F, G) {
var H = [], I = s(G), J = e(F);
function K(N, O) { var P = I[O], Q = h(I[O + 1], P), R = j(Q, Q); if (R < 1e-12) return false; var S = j(h(N, P), Q) / R; return S > -1e-6 && S < 1 + 1e-6 && k(h(g(P, i(Q, S)), N)) < 1e-3; }
for (var L = 1; L < J.length; L++) for (var M = 0; M + 1 < I.length; M++) if (K(J[L - 1], M) && K(J[L], M)) { H.push(k(h(J[L], J[L - 1]))); break; }
return { max: H.length ? f(Math.max.apply(null, H)) : 0, min: H.length ? f(Math.min.apply(null, H)) : 0, lista: H.map(f) };
}
function v(F, G) { var H = d(F, 0.004), I = d(G, 0.05) + H; return I > 0 ? f(2 * Math.PI * H * H / 4 * o / I) : 0; }
function w(F) {
var G = String(F == null ? "" : F).split("+").map(function (I) { return d(I, NaN); }).filter(function (I) { return isFinite(I) && I > 0; });
if (!G.length) return null;
var H = G.reduce(function (I, J) { return I + J; }, 0) + 0.76 * (G.length - 1);
return { laminas: G, n: G.length, t: f(H / 1000), pvb: G.length - 1 };
}
function x(F, G) { return m(h(G, F.F.O), -F.F.th); }
function y(F, G, H) {
var I = H && H.M ? H.M() : null, J = [];
if (!I) return J;
for (var K = G; K < F.pecas.length; K++) {
var L = F.pecas[K]; if (!L || !L.metal || L.metal.kind !== "perfil" || !/Travessa do guarda-corpo/.test(L.metal.papel || "")) continue;
var M = null; try { M = I.membro(L); } catch (P) { M = null; }
if (!M) continue;
var N = x(F, M.P0), O = x(F, g(M.P0, i(M.X, M.L)));
J.push({ a: N, b: O });
}
return J;
}
function z(F, G, H) {
var I = l(h(H, G)); if (!I) return null;
var J = l([-I[2], 0, I[0]]); if (!J) return null;
var K = null;
F.forEach(function (L) {
var M = l(h(L.b, L.a)); if (!M || Math.abs(j(M, I)) < 0.995) return;
var N = i(g(L.a, L.b), 0.5), O = j(h(N, G), J), P = j(h(N, G), I), Q = k(h(H, G));
if (P < -0.2 || P > Q + 0.2) return;
if (K == null || Math.abs(O) < Math.abs(K)) K = O;
});
return K == null ? null : { d: K, n: J };
}
function A(F, G, H, I, J, K, L, M, N, O) {
var P = l(h(n, i(H, j(n, H)))) || n;
function Q(T, U) { return [T / L + U * M, U * L]; }
var R = [Q(0, I), Q(K, I), Q(K, J), Q(0, J)];
var S = g(G, [0, 0, 0]);
return F.chapa({ origem: S, ex: H, ey: P, t: O.t, contorno: R, papel: O.papel, ifc: O.ifc || "IFCPLATE", aco: O.aco || N.aco || "ASTM A36", lig: O.lig, nome: O.nome }, O.conta || "preenchimento");
}
function B(F, G, H, I, J) {
var K = String(H && H.preenchimento || "travessas"); if (K === "travessas" || !q[K]) return 0;
var L = I.perfilDe(H.montante), M = I.perfilDe(H.corrimao); if (!L) return 0;
var N = t(G, H.espac), O = r(L), P = r(M), Q = d(H.altura, 1.1), R = "gp-" + H.gid, S = H.aco || "ASTM A36", T = F.pecas.length;
var U = e(H.corrimao2), V = y(F, d(J, 0), I);
var W = e(H.alturas).filter(function (fa) { return Math.abs(fa - Q) > 1e-6 && U.indexOf(fa) < 0; }).slice().sort(function (fa, ga) { return fa - ga; });
var X = d(H.hInferior, 0.05), Y = { tipo: K, vaoLuz: 0, vaoInferior: null, pecas: 0, faixas: [], kgm2: null, barras: 0, paineis: 0 };
if (K === "vidro") W = [];
var Z = [];
if (K === "vidro") {
var _ = w(H.vidro && H.vidro.composicao || H.vidroComp) || { t: 0.01676 };
Z.push({ h0: X, h1: Q - P - d(H.folgaVidroTopo, 0.03), aberta: true });
Y.vidro = { composicao: (H.vidro && H.vidro.composicao) || H.vidroComp || "8+8", t: _.t, fixacao: "montante" };
Y.vaoInferior = f(X);
} else {
for (var $ = 0; $ + 1 < W.length; $++) Z.push({ h0: W[$], h1: W[$ + 1] });
Y.vaoInferior = W.length ? f(Math.max(0, W[0] - P - (H.rodape > 0 ? H.rodape : 0))) : null;
if (W.length) Y.vaoLuz = Math.max(Y.vaoLuz, f((Q - P) - (W[W.length - 1] + P)));
}
if (!Z.length) { F._preench = (F._preench || []).concat([Y]); return 0; }
var aa = d(H.vaoBarras, 0.10), ba = d(H.barraD, 0.016), ca = d(H.folgaPainel, 0.02), da = d(H.juntaVidro, 0.015);
N.vaos.forEach(function (fa, ga) {
var ha = h(fa.b, fa.a), ia = l(ha); if (!ia) return;
var ja = Math.sqrt(ha[0] * ha[0] + ha[2] * ha[2]); if (!(ja > 2 * O + 0.04)) return;
var ka = ja / k(ha), la = ha[1] / k(ha);
var ma = z(V, fa.a, fa.b), na = ma ? i(ma.n, ma.d) : (K === "vidro" ? i(l([-ia[2], 0, ia[0]]) || [0, 0, 1], O + d(H.afastVidro, 0.03) + (Y.vidro ? Y.vidro.t / 2 : 0.01)) : [0, 0, 0]);
var oa = function (qa) { return g(g(fa.a, i(ia, qa / ka)), na); };
var pa = ja - 2 * O;
Z.forEach(function (qa, ra) {
var sa = qa.aberta ? qa.h0 : qa.h0 + P, ta = qa.aberta ? qa.h1 : qa.h1 - P; if (!(ta - sa > 0.02)) return;
if (K === "barras") {
var ua = Math.max(0, Math.ceil((pa - aa) / (ba + aa) - 1e-9)), va = (pa - ua * ba) / (ua + 1);
Y.vaoLuz = Math.max(Y.vaoLuz, f(va));
for (var wa = 1; wa <= ua; wa++) {
var xa = O + va * wa + ba * (wa - 0.5), ya = g(oa(xa), [0, sa, 0]);
var za = F.perfil({ origem: ya, ex: n, ey: [ia[0], 0, ia[2]], perfil: { forma: "circ", d: ba }, L: ta - sa, papel: "Barra vertical do guarda-corpo", ifc: "IFCMEMBER", aco: S, lig: R, nome: "Barra vertical " + (ga + 1) + "." + (wa) + (Z.length > 1 ? " — faixa " + (ra + 1) : "") }, "barras");
if (za) { za.metal.solda = { tipo: "filete", perna: 3, lados: "contorno", campo: false, em: "travessa" }; Y.barras++; }
}
} else {
var Aa = K === "tela" ? 2 * d(H.telaFio, 0.004) : (K === "perfurada" ? d(H.tPainel, 0.003) : (Y.vidro ? Y.vidro.t : 0.017));
var Ba = K === "vidro" ? da : ca, Ca = O + Ba, Da = ja - O - Ba; if (!(Da - Ca > 0.05)) return;
var Ea = oa(Ca), Fa = A(F, Ea, ia, sa, ta, Da - Ca, ka, la, H, {
t: Aa, lig: R, aco: K === "vidro" ? "Vidro laminado " + Y.vidro.composicao : S, ifc: "IFCPLATE",
papel: K === "tela" ? "Tela do guarda-corpo" : (K === "perfurada" ? "Chapa perfurada do guarda-corpo" : "Vidro laminado do guarda-corpo"),
nome: (K === "tela" ? "Tela" : (K === "perfurada" ? "Chapa perfurada" : "Vidro")) + " " + (ga + 1) + (Z.length > 1 ? " — faixa " + (ra + 1) : ""), conta: K === "vidro" ? "vidros" : "paineis" });
if (!Fa) return;
Y.paineis++;
var Ga = (Da - Ca) * (ta - sa), Ha;
if (K === "tela") { Ha = v(H.telaFio, H.telaMalha); Fa.metal.tela = { fio: d(H.telaFio, 0.004), malha: d(H.telaMalha, 0.05), kgm2: Ha, partida: true }; Y.vaoLuz = Math.max(Y.vaoLuz, d(H.telaMalha, 0.05), Ba); }
else if (K === "perfurada") { var Ia = c(); Ha = Ia ? Ia.pisoKgM2("perfurada", { t: Aa, furoD: H.furoD, furoPasso: H.furoPasso }).kgm2 : o * Aa * 0.6; Fa.metal.perfurada = { t: Aa, furoD: d(H.furoD, 0.008), passo: d(H.furoPasso, 0.012), kgm2: Ha }; Y.vaoLuz = Math.max(Y.vaoLuz, d(H.furoD, 0.008), Ba); }
else { Ha = p * Aa; Fa.metal.vidro = { composicao: Y.vidro.composicao, t: Aa, fixacao: "montante", naoDimensionado: true }; Y.vaoLuz = Math.max(Y.vaoLuz, Ba, f((Q - P) - ta)); }
Y.kgm2 = Ha;
var Ja = f(Ha * Ga); Fa.massa = Ja; Fa.volume = f(Ja / (K === "vidro" ? p : o) * 1e4) / 1e4; Fa.medidas = Fa.medidas || {}; Fa.medidas.massa = Ja; Fa.medidas.volume = Fa.volume;
if (K === "vidro") [Ca, Da].forEach(function (Ka, La) { [sa + 0.15, ta - 0.15].forEach(function (Ma, Na) {
if (Ma <= sa || Ma >= ta) return;
var Oa = l([-ia[2], 0, ia[0]]) || [0, 0, 1], Pa = j(na, Oa) >= 0 ? 1 : -1, Qa = g(g(g(fa.a, i(ia, (La ? ja - O : O) / ka)), [0, Ma, 0]), i(Oa, Pa * O));
F.chapa({ origem: Qa, ex: i(Oa, Pa), ey: n, t: 0.008, ret: { L: Math.max(0.02, k(na) - O + 0.01), B: 0.05 }, furos: [], papel: "Garra do vidro", aco: "ASTM A36", lig: R, nome: "Garra " + (ga + 1) + "." + (La * 2 + Na + 1) }, "garras");
}); });
}
});
});
for (var ea = T; ea < F.pecas.length; ea++) if (F.pecas[ea].metal) F.pecas[ea].metal.acessorio = "guarda-corpo";
Y.pecas = F.pecas.length - T; Y.vaoLuz = f(Y.vaoLuz);
F._preench = (F._preench || []).concat([Y]);
return Y.pecas;
}
function C(F, G, H, I) {
var J = s(G); if (J.length < 2) return { n: 0 };
var K = w(H.vidroComp) || { t: 0.01676 }, L = K.t, M = d(H.altura, 1.1), N = "gp-" + H.gid, O = F.pecas.length;
var P = I.perfilDe(H.perfilBase || "C75X6.1"), Q = H.corrimaoTopo ? I.perfilDe(H.corrimao) : null, R = Q ? r(Q) : 0, S = d(H.embutimento, 0.10), T = d(H.juntaVidro, 0.01), U = d(H.painelMax, 1.5);
var V = { tipo: "vidro", vaoLuz: f(T), vaoInferior: 0, pecas: 0, paineis: 0, vidro: { composicao: H.vidroComp || "8+8", t: L, fixacao: "perfil" } };
for (var W = 0; W + 1 < J.length; W++) {
var X = J[W], Y = J[W + 1], Z = h(Y, X), _ = k(Z), $ = l(Z); if (!$ || Math.abs($[1]) > 0.02) continue;
if (P) F.perfil({ origem: g(X, [0, (P.d || 0.075) / 2, 0]), ex: $, ey: n, perfil: P, L: _, papel: "Perfil de base do vidro", ifc: "IFCMEMBER", aco: H.aco || "ASTM A36", lig: N, nome: "Perfil de base " + (W + 1) }, "perfilBase");
var aa = Math.max(1, Math.ceil(_ / U - 1e-9)), ba = (_ - (aa + 1) * T) / aa;
for (var ca = 0; ca < aa; ca++) {
var da = T + ca * (ba + T), ea = g(g(X, i($, da)), [0, (P ? 0.01 : 0), 0]), fa = M - (Q ? 2 * R : 0);
var ga = n, ha = F.chapa({ origem: g(ea, i(l([-$[2], 0, $[0]]) || [0, 0, 1], -L / 2)), ex: $, ey: ga, t: L, ret: { L: ba, B: fa + S - 0.01 }, papel: "Vidro laminado do guarda-corpo", ifc: "IFCPLATE", aco: "Vidro laminado " + V.vidro.composicao, lig: N, nome: "Vidro " + (W + 1) + "." + (ca + 1) }, "vidros");
if (ha) { ha.origemVidro = true; var ia = f(p * L * ba * (fa + S - 0.01)); ha.massa = ia; ha.volume = f(ia / p * 1e4) / 1e4; ha.medidas = ha.medidas || {}; ha.medidas.massa = ia; ha.metal.vidro = { composicao: V.vidro.composicao, t: L, fixacao: "perfil", embutimento: S, naoDimensionado: true }; V.paineis++; }
}
if (Q) F.perfil({ origem: g(X, [0, M - R, 0]), ex: $, ey: n, perfil: Q, L: _, papel: "Travessa superior do guarda-corpo", ifc: "IFCRAILING", aco: H.aco || "ASTM A36", lig: N, nome: "Corrimão sobre o vidro — trecho " + (W + 1) }, "guarda");
}
for (var ja = O; ja < F.pecas.length; ja++) if (F.pecas[ja].metal) F.pecas[ja].metal.acessorio = "guarda-corpo";
V.pecas = F.pecas.length - O;
F._preench = (F._preench || []).concat([V]);
return { n: V.pecas, est: V };
}
function D(F, G, H) {
var I = s(F), J = [], K = 0, L;
for (L = 0; L + 1 < I.length; L++) { var M = k(h(I[L + 1], I[L])); J.push(M); K += M; }
if (!(K > 0) || !(H > 0.3)) return null;
var N = Math.max(0, Math.min(1, d(G, 0.5))) * K, O = 0;
for (L = 0; L < J.length; L++) {
if (N <= O + J[L] + 1e-9) {
var P = l(h(I[L + 1], I[L])), Q = N - O - H / 2, R = N - O + H / 2;
if (Q < 0.15) { R += 0.15 - Q; Q = 0.15; }
if (R > J[L] - 0.15) { Q -= R - (J[L] - 0.15); R = J[L] - 0.15; }
if (Q < 0.15 - 1e-9) return null;
var S = g(I[L], i(P, Q)), T = g(I[L], i(P, R));
return { antes: I.slice(0, L + 1).concat([S]), depois: [T].concat(I.slice(L + 1)), a: S, b: T, trecho: L, largura: f(R - Q) };
}
O += J[L];
}
return null;
}
var E = { TIPOS: q, postsCaminho: t, espacamentos: u, preencher: B, vidroEmPerfil: C, dividirCaminho: D,
telaKgM2: v, vidroEspessura: w, caminhoLimpo: s, raioDe: r };
a.MetalGuardas = E;
if (typeof module !== "undefined" && module.exports) module.exports = E;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
