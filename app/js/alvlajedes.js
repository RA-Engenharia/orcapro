/*RA:7739f099f74835f4d89dd206b6c9cde7:1756eb29e5d559897405d940f9741c81*/
(function (a) {
"use strict";
function b(I, J) { if (a[I]) return a[I]; if (typeof require === "function") { try { return require(J); } catch (K) {} } return null; }
function c() { var I = b("ConcPranchas", "./concpranchas.js"); return I && I._i; }
function d() { return b("AlvArmacao", "./alvarmacao.js"); }
function e() { return b("Prancha", "./prancha.js"); }
function f(I) { return Array.isArray(I) ? I : []; }
function g(I, J) { return Number(I).toFixed(J == null ? 2 : J).replace(".", ","); }
function h(I) { return String(I == null ? "" : I).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var i = [25, 50, 75, 100, 125, 150, 200, 250], j = { e: 22, d: 12, c: 26, b: 12 };
var k = "#c00000", l = [0, 0.12, -0.12, 0.24, -0.24, 0.36, -0.36, 0.45, -0.45, 0.6, -0.6, 0.75, -0.75, 0.9, -0.9];
function m(I) { return /negativ/.test(I.tipo); }
function n(I) {
function J(K) { return Math.round(K * 100); }
return I.grupos.map(function (K) {
var L = K.G; return [J(L.giro), K.vigota ? 1 : 0, L.C.map(function (M) { return J(M.u) + "," + J(M.v); }).join(" "), L.F.map(function (M) { return M.map(function (N) { return J(N.u) + "," + J(N.v); }).join(" "); }).join("/"),
L.H.concat(L.Vt).map(function (M) { return [J(M.em), J(M.a), J(M.b), J(M.t)].join(","); }).sort().join(" "),
K.paineis.map(function (M) { return [J(M.u0), J(M.u1), J(M.v0), J(M.v1), J(M.h), M.classe, M.falha || "", M.hSugerido || "", M.serie ? M.serie.nome + "/" + M.serie.reforco : "", f(M.det && M.det.posicoes).map(function (N) { return [N.tipo, N.borda || N.dir, N.phi, N.s, N.qtd, Math.round(N.comprimentoCm)].join(":"); }).join(";")].join("|"); }).join("#")].join("@");
}).join("&");
}
function o(I) {
var J = [], K = {}; f(I && I.pavs).forEach(function (L) { var M = n(L); if (K[M]) { K[M].pavs.push(L); return; } K[M] = { P: L, pavs: [L] }; J.push(K[M]); });
J.forEach(function (L) { L.n = L.pavs.length; L.nome = L.n === 1 ? L.P.nome : (L.n === 2 ? L.pavs[0].nome + " e " + L.pavs[1].nome : L.pavs.slice(0, -1).map(function (M) { return M.nome; }).join(", ") + " e " + L.pavs[L.n - 1].nome); if (L.nome.length > 60) L.nome = L.n + " pavimentos iguais: " + L.pavs[0].nome + " a " + L.pavs[L.n - 1].nome; });
return J;
}
function p(I) { var J = [1e9, 1e9, -1e9, -1e9]; I.forEach(function (K) { K.G.C.forEach(function (L) { J[0] = Math.min(J[0], L.u); J[1] = Math.min(J[1], L.v); J[2] = Math.max(J[2], L.u); J[3] = Math.max(J[3], L.v); }); K.G.H.forEach(function (L) { J[0] = Math.min(J[0], L.a); J[2] = Math.max(J[2], L.b); }); K.G.Vt.forEach(function (L) { J[1] = Math.min(J[1], L.a); J[3] = Math.max(J[3], L.b); }); }); return { u0: J[0], v0: J[1], w: J[2] - J[0], h: J[3] - J[1] }; }
function q(I, J) { return { w: I.w * 1000 / J + j.e + j.d, h: I.h * 1000 / J + j.c + j.b }; }
function r(I) { var J = []; I.forEach(function (K) { var L = J.filter(function (M) { return Math.abs(M[0].G.giro - K.G.giro) < 0.002; })[0]; if (L) L.push(K); else J.push([K]); }); return J; }
function s(I, J, K, L, M, N) {
var O = 1000 / L, P = M + j.e, Q = N + j.c, R = function (S, T) { return [P + (S - K.u0) * O, Q + (T - K.v0) * O]; };
J.forEach(function (S) {
var T = S.G; T.H.forEach(function (U) { var V = R(U.a, U.em - U.t / 2); I.ret(V[0], V[1], (U.b - U.a) * O, U.t * O, "EST-OCULTA"); }); T.Vt.forEach(function (U) { var V = R(U.em - U.t / 2, U.a); I.ret(V[0], V[1], U.t * O, (U.b - U.a) * O, "EST-OCULTA"); });
I.poli(T.C.map(function (U) { return R(U.u, U.v); }), "EST-ARM-CONTORNO", true);
T.F.forEach(function (U) { var V = U.map(function (W) { return R(W.u, W.v); }); I.poli(V, "EST-ARM-CONTORNO", true); if (V.length === 4) { I.linha(V[0][0], V[0][1], V[2][0], V[2][1], "EST-LINHA-FINA"); I.linha(V[1][0], V[1][1], V[3][0], V[3][1], "EST-LINHA-FINA"); } });
S.paineis.forEach(function (U) { ["u1", "v1"].forEach(function (V) { if (U.S[V].tem || U.solto[V] > 0.5) return; var W = V === "u1" ? R(U.u1, U.v0) : R(U.u0, U.v1), X = R(U.u1, U.v1); I.linha(W[0], W[1], X[0], X[1], "EST-LINHA-FINA"); }); });
});
t(I, J, K, R); return R;
}
function t(I, J, K, L) {
function M(U, V) { var W = []; J.forEach(function (Y) { var Z = U === "u" ? Y.G.Vt : Y.G.H; Z.forEach(function (_) { W.push(_.em); }); }); W.sort(function (Y, Z) { return Y - Z; }); var X = []; W.forEach(function (Y) { if (!X.length || Y - X[X.length - 1] > 0.25) X.push(Y); }); void V; return X; }
var N = M("u"), O = M("v"), P = function (U) { return U.slice(1).map(function (V, W) { return String(Math.round((V - U[W]) * 100)); }); }, Q = function (U) { return L(U, K.v0); }, R = function (U) { return L(K.u0, U); };
if (N.length > 1) I.cadeia(N.map(Q), 6, P(N), {}); var S = Q(K.u0), T = Q(K.u0 + K.w); I.cota(S[0], S[1], T[0], T[1], 13, String(Math.round(K.w * 100)));
if (O.length > 1) I.cadeia(O.map(R).reverse(), 6, P(O).reverse(), {}); S = R(K.v0); T = R(K.v0 + K.h); I.cota(T[0], T[1], S[0], S[1], 13, String(Math.round(K.h * 100)));
}
function u(I, J, K, L, M) {
var N = L((K.u0 + K.u1) / 2, (K.v0 + K.v1) / 2), O = K.nome + "  h=" + g(K.h * 100, K.h * 100 % 1 > 0.01 ? 1 : 0), P = K.classe === "pendente" || K.falha;
J.colocarTexto(I, N[0], N[1], O, I.E.T.pilar, 0, 0, -1, { cor: P ? k : null, attr: ' data-laje="' + h(K.nome) + '"' }); if (M) J.colocarTexto(I, N[0], N[1] + 4, M, I.E.T.barra, 0, 0, 1, { cor: P ? k : null });
}
function v(I, J) {
var K = I.texto, L = I.linha, M = I.seta, N = I.livreQ; I.texto = function () {}; I.livreQ = function () { return true; }; try { J(); } finally { I.texto = K; I.livreQ = N; }
I.linha = function () {}; I.seta = function () {}; try { J(); } finally { I.linha = L; I.seta = M; }
}
function w(I, J, K, L, M, N, O, P) {
var Q = c(), R = q(K, L), S, T = O === "neg"; I.abreBloco("LAJE-" + P + "-" + O.toUpperCase(), L, M, N, R.w, R.h); S = s(I, J, K, L, M, N); var U = []; J.forEach(function (W) { U = U.concat(W.paineis); });
U.forEach(function (W) { if (W.classe !== "pendente") return; var X = S(W.u0, W.v0), Y = S(W.u1, W.v1); I.hachura(X[0], X[1], Y[0] - X[0], Y[1] - X[1], 3, "EST-HACHURA"); });
var V = U.filter(function (W) { return W.det && !W.falha; });
v(I, function () { V.forEach(function (W) { var X = { nome: W.nome, lm: W.lm, h: W.h * 100 }, Y = Q.lajeGeom(X); W.det.posicoes.filter(function (Z) { return m(Z) === T; }).forEach(function (Z) {
var _ = {}; Object.keys(Z).forEach(function (ea) { _[ea] = Z[ea]; }); var $ = S(W.u0, W.v0), aa = S(W.u1, W.v1), ba = S(K.u0, K.v0), ca = S(K.u0 + K.w, K.v0 + K.h), da = _.tipo === "negativa" || _.tipo === "negativa-balanco" || (_.trecho && W.classe === "balanco");
if (/borda/.test(_.tipo)) _.tsTexto = l; _.areaTexto = da ? [ba[0], ba[1], ca[0], ca[1]] : [$[0], $[1], aa[0], aa[1]]; if (_.pecas) { _.qtd = _.nFaixa; _.nota = "(" + _.pecas + " peças, emenda de " + _.l0 + ")"; }
if (T) _.faixaEm = 0.24; Q.barraLaje(I, null, X, Y, _, S, L, 10 / L); }); }); });
I.bit(); U.forEach(function (W) { u(I, Q, W, S, W.classe === "pendente" ? "sem armação: ver aviso" : (W.falha ? "não passa" + (W.hSugerido ? ": usar h=" + W.hSugerido : "") : "")); }); I.fechaBloco(); return R;
}
function x(I, J, K, L, M, N, O) {
var P = c(), Q = q(K, L), R; I.abreBloco("LAJE-" + O + "-VIGOTAS", L, M, N, Q.w, Q.h); R = s(I, J, K, L, M, N); var S = []; J.forEach(function (T) { S = S.concat(T.paineis); });
S.forEach(function (T) {
if (!T.serie) return; var U, V = T.serie.intereixo / 100, W = T.x === "u" ? T.v1 - T.v0 : T.u1 - T.u0, X = T.nVig, Y = (W - (X - 1) * V) / 2; if (Y < 0) { V = W / X; Y = V / 2; }
for (U = 0; U < X; U++) { var Z = (T.x === "u" ? T.v0 : T.u0) + Y + U * V, _ = T.x === "u" ? R(T.u0, Z) : R(Z, T.v0), $ = T.x === "u" ? R(T.u1, Z) : R(Z, T.v1); I.linha(_[0], _[1], $[0], $[1], "EST-LINHA-FINA"); }
var aa = T.x === "u" ? T.v0 + W * 0.28 : T.u0 + W * 0.28, ba = T.x === "u" ? R(T.u0 + 0.15, aa) : R(aa, T.v0 + 0.15), ca = T.x === "u" ? R(T.u1 - 0.15, aa) : R(aa, T.v1 - 0.15), da = Math.sqrt(Math.pow(ca[0] - ba[0], 2) + Math.pow(ca[1] - ba[1], 2)) || 1, ea = (ca[0] - ba[0]) / da, fa = (ca[1] - ba[1]) / da;
I.linha(ba[0], ba[1], ca[0], ca[1], "EST-ARM-CONTORNO"); I.seta(ba[0], ba[1], ea, fa, 2.4); I.seta(ca[0], ca[1], -ea, -fa, 2.4);
});
S.forEach(function (T) { u(I, P, T, R, T.serie ? T.nVig + " vigotas C=" + Math.round(T.compVig * 100) : (T.falha || "sem laje pronta: ver aviso")); }); I.fechaBloco(); return Q;
}
function y(I, J, K) {
var L = []; I.paineis.forEach(function (M) {
if (!M.det || M.falha || M.vigota) return; var N = M.det.posicoes.filter(function (O) { return J === "tudo" || m(O) === (J === "neg"); }).map(function (O) { var P = {}; Object.keys(O).forEach(function (Q) { P[Q] = O[Q]; }); P.qtd *= K; P.totalM = P.qtd * P.comprimentoCm / 100; P.kg = O.kg * K; return P; });
if (N.length) L.push({ titulo: M.nome + " h=" + g(M.h * 100, 0), posicoes: N, vol: J === "neg" ? 0 : M.du * M.dv * M.h * K, ref: M.nome });
}); return L;
}
function z(I, J) { var K = [], L = null; I.forEach(function (M) { if (!L || L.h + M.h + 6 > J) { L = { w: 0, h: 0, l: [] }; K.push(L); } L.l.push(M); L.w = Math.max(L.w, M.w); L.h += M.h + 6; }); K.w = K.reduce(function (M, N) { return M + N.w + 6; }, 0); return K; }
function A(I, J, K, L) { var M = K - J.w; J.forEach(function (N) { var O = L; N.l.forEach(function (P) { P.des(I, M, O); O += P.h + 6; }); M += N.w + 6; }); return K - J.w; }
function B(I, J, K) {
var L = I.opcoes, M = null; I.pavs.forEach(function (N) { N.paineis.forEach(function (O) { if (!M && O.r && O.r.ok) M = O.r.entrada; }); });
return "Medidas em centímetros. Concreto fck " + g(L.fck, 0) + " MPa." + (M ? " Cobrimento de " + g(M.cobrimentoPos, 1) + " cm." : "") + " Uma barra por faixa; a seta dupla marca onde ela se repete." + (J !== "pos" ? " A negativa fica sobre espaçadores, para não descer na concretagem." : "") + (K > 1 ? " A lista já soma os " + K + " pavimentos." : "");
}
function C(I, J, K, L) { I.texto(J.x + 4, J.y + 7, K, I.E.T.titulo, { peso: 0.2, cam: "EST-TITULO" }); if (L) I.texto(J.x + 4, J.y + 12, L, 2.5); }
function D(I, J, K, L, M) {
var N = c(), O = d(), P = "p" + J.P.i + (L ? "-" + (L + 1) : ""), Q = p(K), R = { paineis: [] }, S = "ARMAÇÃO DA LAJE DE TETO - " + J.nome.toUpperCase(); K.forEach(function (_) { R.paineis = R.paineis.concat(_.paineis); });
function T() { return N.novoD(N.estilo(null), []); } function U(_) { return O.itensTabela(N.estilo(null), y(R, _, J.n)); }
function V(_) { var $ = z(U("tudo"), _.h - 26), aa = _.w - 8 - $.w, ba = _.h - 26, ca = null; [25, 50].forEach(function (da) { var ea = q(Q, da); if (ca) return; if (2 * ea.w + 8 <= aa && ea.h + 8 <= ba) ca = { lado: true, c: $, p: ea, e: da }; else if (ea.w <= aa && 2 * (ea.h + 10) <= ba) ca = { lado: false, c: $, p: ea, e: da }; }); return ca; }
var W = e().geometria(M, "paisagem", "RA").area;
if (V(W)) return [{ id: "lj-" + P, titulo: S, novoD: T, fn: function (_) {
var $ = _.geo.area, aa = _.D, ba = V($), ca = $.x + 4, da = $.y + 24; if (!ba) return Y(_, $, "tudo"); C(aa, $, S, B(I, "tudo", J.n));
["pos", "neg"].forEach(function (ea, fa) { var ga = ca + (ba.lado && fa ? ba.p.w + 8 : 0), ha = da + (!ba.lado && fa ? ba.p.h + 10 : 0); aa.texto(ga, ha, ea === "pos" ? "FERRO DE BAIXO (POSITIVA)" : "FERRO DE CIMA (NEGATIVA)", 3.5, { peso: 0.18, cam: "EST-TITULO" }); aa.texto(ga, ha + 4, "ESC 1:" + ba.e, aa.E.T.barra); w(aa, K, Q, ba.e, ga, ha + 2, ea, P); });
A(aa, ba.c, $.x + $.w - 2, $.y + 20); N.legendaBitolas(aa, ca, $.y + 16.6, $.w - 8 - ba.c.w); return { escala: "1:" + ba.e }; } }];
function X(_, $) { return i.filter(function (aa) { var ba = q(Q, aa); return ba.w <= $ && ba.h <= _.h - 26; })[0] || 300; }
function Y(_, $, aa) {
var ba = _.D, ca = U(aa), da = z(ca, $.h - 26), ea = da.w > 0.42 * $.w, fa = X($, $.w - 8 - (ea ? 0 : da.w)); C(ba, $, S + (aa === "pos" ? " - FERRO DE BAIXO (POSITIVA)" : aa === "neg" ? " - FERRO DE CIMA (NEGATIVA)" : ""), B(I, aa, J.n)); w(ba, K, Q, fa, $.x + 4, $.y + 22, aa === "tudo" ? "pos" : aa, P);
if (!ea) A(ba, da, $.x + $.w - 2, $.y + 20); N.legendaBitolas(ba, $.x + 4, $.y + 16.6, $.w - 8 - (ea ? 0 : da.w)); return { escala: "1:" + fa };
}
var Z = []; ["pos", "neg"].forEach(function (_) {
if (_ === "neg" && !y(R, _, 1).length) return; Z.push({ id: "lj-" + P + "-" + _, titulo: S + (_ === "pos" ? " - POSITIVA" : " - NEGATIVA"), novoD: T, fn: function ($) { return Y($, $.geo.area, _); } });
if (z(U(_), W.h - 26).w > 0.42 * W.w) Z.push({ id: "lj-" + P + "-" + _ + "-lista", titulo: S + (_ === "pos" ? " - LISTA DA POSITIVA" : " - LISTA DA NEGATIVA"), novoD: T, fn: function ($) { var aa = $.geo.area, ba = z(U(_), aa.h - 26); C($.D, aa, S + (_ === "pos" ? " - LISTA DA POSITIVA" : " - LISTA DA NEGATIVA"), ""); A($.D, ba, aa.x + 4 + ba.w, aa.y + 18); return { escala: "INDICADA" }; } });
}); return Z;
}
function E(I, J, K, L) {
var M = c(), N = "v" + J.P.i + (L ? "-" + (L + 1) : ""), O = p(K), P = [], Q = "MONTAGEM DA LAJE DE VIGOTAS, TETO - " + J.nome.toUpperCase(); K.forEach(function (T) { P = P.concat(T.paineis); }); if (!P.some(function (T) { return T.serie; })) return [];
var R = P.filter(function (T) { return T.serie; }).map(function (T) { return [T.nome, String(Math.round(T.vao * 100)), T.serie.nome, g(T.serie.h, 0), g(T.serie.intereixo, 0), String(T.nVig * J.n), String(Math.round(T.compVig * 100)), /informad/.test(T.serie.reforco) ? "conforme o fabricante" : T.serie.reforco, T.falha ? "NÃO PASSA" : "ok"]; }), S = [{ t: "LAJE" }, { t: ["VÃO", "(cm)"] }, { t: "SÉRIE" }, { t: ["ALTURA", "(cm)"] }, { t: ["ENTRE", "EIXOS (cm)"] }, { t: "VIGOTAS" }, { t: ["COMPR", "(cm)"] }, { t: "REFORÇO" }, { t: "SITUAÇÃO" }];
return [{ id: "lj-" + N, titulo: Q, novoD: function () { return M.novoD(M.estilo(null), []); }, fn: function (T) {
var U = T.geo.area, V = T.D, W = M.novoD(M.estilo(null), null).tabela(0, 0, S, R, {}), X = i.filter(function (ba) { var ca = q(O, ba); return ca.w + W.w + 14 <= U.w && ca.h <= U.h - 26; })[0], Y = false; if (!X) { Y = true; X = i.filter(function (ba) { var ca = q(O, ba); return ca.w <= U.w - 8 && ca.h + W.h + 24 <= U.h - 26; })[0] || 300; }
C(V, U, Q, "Medidas em centímetros. A seta mostra o sentido das vigotas. A malha da capa e a negativa sobre as paredes seguem o projeto do fabricante da laje." + (J.n > 1 ? " A tabela já soma os " + J.n + " pavimentos." : "")); var Z = x(V, K, O, X, U.x + 4, U.y + 18, N), _ = Y ? U.x + 4 : U.x + U.w - W.w - 4, $ = Y ? U.y + 24 + Z.h : U.y + 24;
V.texto(_, $, "VIGOTAS", V.E.T.tabelaCab, { peso: 0.14 }); V.tabela(_, $ + 2, S, R, {}); var aa = {}; P.forEach(function (ba) { if (ba.serie) aa[ba.serie.fonte] = 1; }); V.texto(_, $ + W.h + 7, "Vão de catálogo: " + Object.keys(aa).join("; ").slice(0, 150), 2); return { escala: "1:" + X }; } }];
}
function F(I, J) {
if (!I || !I.pavs || !c() || !d() || !e()) return []; var K = []; J = J || "A1";
o(I).forEach(function (L) {
var M = L.P.grupos.filter(function (O) { return !O.vigota; }), N = L.P.grupos.filter(function (O) { return O.vigota; });
r(M).forEach(function (O, P) { if (O.length) K = K.concat(D(I, L, O, P, J)); }); r(N).forEach(function (O, P) { if (O.length) K = K.concat(E(I, L, O, P)); });
}); return K;
}
function G(I) { var J = c(), K = [], L = 0; o(I).forEach(function (N) { K = K.concat(y(N.P, "tudo", N.n)); }); if (!J || !K.length) return { kg: 0, m3: 0 }; var M = J.tabelaDe(K, null); L = M.volM3; return { kg: M.totalKg, m3: L, resumo: M.tabelaAco.resumo }; }
var H = { folhas: F, grupos: o, elems: y, peso: G };
a.AlvLajeDes = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
