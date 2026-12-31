/*RA:dc17aaba60356889d1f5f9e418efe776:1683f5a839c46fbf6fdffe25c8a85f54*/
(function (a) {
"use strict";
function b(A, B) { if (a[A]) return a[A]; if (typeof require === "function") { try { return require(B); } catch (C) {} } return null; }
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("Prancha", "./prancha.js"); }
function e(A) { return Array.isArray(A) ? A : []; }
function f(A) { return A == null ? "" : String(A); }
function g(A) { return typeof A === "number" && isFinite(A); }
function h(A) { return g(A) ? String(Math.round(A * 1000) / 1000) : "NaN"; }
function i(A) { return f(A).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function j(A, B) { return A != null && g(Number(A)) ? (Math.round(Number(A) * Math.pow(10, B)) / Math.pow(10, B)).toFixed(B).replace(".", ",") : "-"; }
function k(A) { return ("0" + A).slice(-2); }
function l() { var A = new Date(); return k(A.getDate()) + "/" + k(A.getMonth() + 1) + "/" + A.getFullYear(); }
var m = "#c00000", n = [20, 25, 50, 75, 100, 125, 150, 200, 250, 500, 750, 1000, 1500, 2000], o = [10, 20, 25, 50, 75, 100, 125, 200];
function p(A, B, C) { var D; for (D = 0; D < A.length; D++) if (B * 1000 / A[D] <= C) return A[D]; return A[A.length - 1]; }
function q(A) { return A.forma === "celular" ? j(A.B, 2) + " X " + j(A.H, 2) + " M" : "DN " + j(A.dn * 1000, 0); }
function r(A) { var B = A.op; return B.tipo + " " + q(B); }
function s(A) { return (A.cotaMont - A.cotaJus) / A.L * 100; }
function t(A) {
var B = A.D, C = A.E.T, D = A.geo.area, E = A.d.bueiro, F = E.op, G = E._g, H, I = [];
B.texto(D.x + 4, D.y + 8, "PLANTA DO BUEIRO " + f(E.nome).toUpperCase() + " - " + r(E), C.titulo, { peso: 0.3 });
I.push(G.M, G.J);
G.bocas.forEach(function (ia) { ia.testa.forEach(function (ja) { I.push(ja); }); ia.alas.forEach(function (ja) { I.push(ja.ini, ja.fim); }); });
var J = Infinity, K = -Infinity, L = Infinity, M = -Infinity;
I.forEach(function (ia) { J = Math.min(J, ia[0]); K = Math.max(K, ia[0]); L = Math.min(L, ia[1]); M = Math.max(M, ia[1]); });
var N = Math.max(K - J, 1), O = Math.max(M - L, 1), P = D.x + 4, Q = D.y + 16, R = D.w - 8, S = D.h - 16 - 24;
var T = n[n.length - 1];
for (H = 0; H < n.length; H++) if (N * 1000 / n[H] <= R - 60 && O * 1000 / n[H] <= S - 50) { T = n[H]; break; }
var U = 1000 / T, V = P + (R - N * U) / 2, W = Q + (S - O * U) / 2;
function X(ia, ja) { return [V + (ia - J) * U, W + (ja - L) * U]; }
B.ret(P, Q, R, S, "MET-TABELA");
var Y = X(G.M[0], G.M[1]), Z = X(G.J[0], G.J[1]), _ = X(F.x, F.z);
B.linha(Y[0], Y[1], Z[0], Z[1], "MET-EIXO");
G.linhas.forEach(function (ia) {
var ja = [G.vx, G.vz];
[G.De / 2, -G.De / 2].forEach(function (ka) { var la = X(ia.ini[0] + ja[0] * ka, ia.ini[1] + ja[1] * ka), ma = X(ia.fim[0] + ja[0] * ka, ia.fim[1] + ja[1] * ka); B.linha(la[0], la[1], ma[0], ma[1], "MET-PRINCIPAL"); });
[G.Bint / 2, -G.Bint / 2].forEach(function (ka) { var la = X(ia.ini[0] + ja[0] * ka, ia.ini[1] + ja[1] * ka), ma = X(ia.fim[0] + ja[0] * ka, ia.fim[1] + ja[1] * ka); B.linha(la[0], la[1], ma[0], ma[1], "MET-SECUNDARIO"); });
});
G.bocas.forEach(function (ia) {
B.poli(ia.testa.map(function (ja) { return X(ja[0], ja[1]); }), "MET-PRINCIPAL", true);
ia.alas.forEach(function (ja) {
var ka = ja.fim[0] - ja.ini[0], la = ja.fim[1] - ja.ini[1], ma = Math.sqrt(ka * ka + la * la) || 1, na = -la / ma * ja.esp, oa = ka / ma * ja.esp;
var pa = (ia.P[0] - ja.ini[0]) * na + (ia.P[1] - ja.ini[1]) * oa, qa = pa >= 0 ? 1 : -1;
var ra = [ja.ini, ja.fim, [ja.fim[0] + na * qa, ja.fim[1] + oa * qa], [ja.ini[0] + na * qa, ja.ini[1] + oa * qa]];
B.poli(ra.map(function (sa) { return X(sa[0], sa[1]); }), "MET-PRINCIPAL", true);
});
});
B.circ(_[0], _[1], 1.2, "MET-EIXO"); B.linha(_[0] - 3, _[1], _[0] + 3, _[1], "MET-EIXO"); B.linha(_[0], _[1] - 3, _[0], _[1] + 3, "MET-EIXO");
var $ = Z[0] - Y[0], aa = Z[1] - Y[1], ba = Math.sqrt($ * $ + aa * aa) || 1; $ /= ba; aa /= ba;
var ca = (Y[0] + Z[0]) / 2 + aa * 9, da = (Y[1] + Z[1]) / 2 - $ * 9;
B.linha(ca - $ * 4, da - aa * 4, ca + $ * 4, da + aa * 4, "MET-FINA");
B.linha(ca + $ * 4, da + aa * 4, ca + $ * 4 - ($ + aa * 0.6) * 1.8, da + aa * 4 - (aa - $ * 0.6) * 1.8, "MET-FINA");
B.linha(ca + $ * 4, da + aa * 4, ca + $ * 4 - ($ - aa * 0.6) * 1.8, da + aa * 4 - (aa + $ * 0.6) * 1.8, "MET-FINA");
var ea = [P + 1, Q + 1, P + R - 1, Q + S - 1];
[{ p: [ca + aa * 5, da - $ * 5 - 3], t: "SENTIDO DO ESCOAMENTO" },
{ p: [(Y[0] + Z[0]) / 2 - aa * 14, (Y[1] + Z[1]) / 2 + $ * 14], t: r(E) + " - L = " + j(F.L, 2) + " M - I = " + j(s(F), 2) + " %" },
{ p: [Y[0] - $ * 14 + aa * 8, Y[1] - aa * 14 - $ * 8], t: "MONTANTE - FUNDO " + j(F.cotaMont, 3) },
{ p: [Z[0] + $ * 14 + aa * 8, Z[1] + aa * 14 - $ * 8], t: "JUSANTE - FUNDO " + j(F.cotaJus, 3) },
{ p: [_[0] + 12, _[1] - 8], t: "CRUZAMENTO COM O EIXO DA VIA" }].forEach(function (ia) { B.textoLivre(ia.p, ia.t, C.nota * 0.85, ea, { passo: 0.6 }); });
if (G.n > 1) B.textoLivre([(Y[0] + Z[0]) / 2 + aa * 14, (Y[1] + Z[1]) / 2 - $ * 14], G.n + " LINHAS - ESPACAMENTO ENTRE TUBOS " + j(A.D2.ESPACO_TUBOS, 2) + " M", C.nota * 0.85, ea, { passo: 0.6 });
var fa = P + R - 14, ga = Q + 22;
B.linha(fa, ga, fa, ga - 14, "MET-PRINCIPAL"); B.linha(fa, ga - 14, fa - 2, ga - 9, "MET-PRINCIPAL"); B.linha(fa, ga - 14, fa + 2, ga - 9, "MET-PRINCIPAL"); B.texto(fa, ga + 5, "N", C.nota, { al: "C" });
var ha = Q + S + 6;
B.texto(P, ha, "ESCALA 1:" + T + " - COTAS EM METROS - FUNDO = GERATRIZ INFERIOR INTERNA - LINHA CHEIA = PAREDE EXTERNA DO TUBO, FINA = LUZ INTERNA - ALAS ABERTAS A 30 GRAUS DO EIXO", C.nota * 0.9, {});
B.texto(P, ha + 7, "MEDIDAS DAS BOCAS = DESENHO-TIPO DO IPR-736 (EDICAO 2018, SUBSTITUIDA PELAS EMENDAS 3 E 4): CONFERIR ANTES DE EXECUTAR", C.nota * 0.9, { cor: m });
return { escala: "1:" + T };
}
function u(A) {
var B = A.D, C = A.E.T, D = A.geo.area, E = A.d.bueiro, F = E.op, G = E._g, H = E.avaliacao || {}, I;
B.texto(D.x + 4, D.y + 8, "PERFIL LONGITUDINAL DO BUEIRO " + f(E.nome).toUpperCase() + " - " + r(E), C.titulo, { peso: 0.3 });
var J = G.bocas.length ? Math.max(G.bocas[0].c * Math.cos(Math.PI / 6) + G.bocas[0].b, 1.5) : 1.5, K = -J, L = F.L + J, M = L - K;
var N = D.x + 40, O = D.w - 40 - 8, P = D.y + 16, Q = 130;
var R = p(n, M, O), S = 1000 / R, T = Infinity, U = -Infinity, V = [], W = 40, X = typeof A.d.terreno === "function";
for (I = 0; I <= W; I++) {
var Y = K + (L - K) * I / W, Z = G.M[0] + G.ux * Y, _ = G.M[1] + G.uz * Y, $ = X ? A.d.terreno(Z, _) : null;
if ($ != null) { V.push([Y, $]); T = Math.min(T, $); U = Math.max(U, $); }
}
var aa = g(F.cotaGreide) ? F.cotaGreide : null;
if (aa != null) { U = Math.max(U, aa); T = Math.min(T, aa); }
T = Math.min(T, Math.min(F.cotaMont, F.cotaJus) - (G.e || 0) - 0.5);
U = Math.max(U, Math.max(F.cotaMont, F.cotaJus) + G.Hex + 0.5, H.ok ? H.cotaAgua : -Infinity);
T = Math.floor(T - 0.2); U = Math.ceil(U + 0.2);
var ba = p(o, U - T, Q - 10), ca = 1000 / ba;
function da(ua, va) { return [N + (ua - K) * S, P + Q - 5 - (va - T) * ca]; }
B.ret(N, P, O, Q, "MET-TABELA");
var ea = Math.max(0.5, Math.ceil((U - T) / 8 * 2) / 2);
for (var fa = T; fa <= U + 1e-9; fa += ea) { var ga = da(K, fa); B.linha(N - 2, ga[1], N, ga[1], "MET-FINA"); B.texto(N - 3, ga[1], j(fa, 1), C.nota * 0.8, { al: "D", meio: true }); }
if (V.length > 1) B.poli(V.map(function (ua) { return da(ua[0], ua[1]); }), "MET-CONTEXTO", false);
if (aa != null) { var ha = da(K, aa), ia = da(L, aa); B.linha(ha[0], ha[1], ia[0], ia[1], "MET-PERFIL"); }
function ja(ua) { return F.cotaMont + (F.cotaJus - F.cotaMont) * ua / F.L; }
var ka = G.e || 0, la = G.Hint;
[[0, "MET-PRINCIPAL"], [la, "MET-PRINCIPAL"], [-ka, "MET-SECUNDARIO"], [la + ka, "MET-SECUNDARIO"]].forEach(function (ua) { var va = da(0, ja(0) + ua[0]), wa = da(F.L, ja(F.L) + ua[0]); B.linha(va[0], va[1], wa[0], wa[1], ua[1]); });
G.bocas.forEach(function (ua) {
var va = ua.sinal, wa = ua.lado === "montante" ? 0 : F.L, xa = (ua.lado === "montante" ? F.cotaMont : F.cotaJus) - 0.2, ya = wa + va * ua.b, za = wa + va * (ua.b + ua.c * Math.cos(Math.PI / 6));
B.poli([da(wa, xa), da(wa, xa + ua.h), da(ya, xa + ua.h), da(ya, xa)], "MET-PRINCIPAL", true);
B.poli([da(ya, xa + ua.h), da(za, xa + ua.e), da(za, xa), da(ya, xa)], "MET-PRINCIPAL", true);
});
var ma = [N + 1, P + 1, N + O - 1, P + Q - 1];
if (H.ok) {
var na = da(K, H.cotaAgua), oa = da(0, H.cotaAgua);
B.linha(na[0], na[1], oa[0], oa[1], "MET-FINA", ' stroke-dasharray="2 1"');
B.textoLivre([(na[0] + oa[0]) / 2, na[1] - 3], "NA PROJ. " + j(H.cotaAgua, 3) + " (HW " + j(H.HW, 2) + ")", C.nota * 0.8, ma, { passo: 0.5 });
}
var pa = da(F.L / 2, ja(F.L / 2) + la / 2);
B.textoLivre([pa[0], pa[1] - 2], r(E) + " - L " + j(F.L, 2) + " M - I " + j(s(F), 2) + " %", C.nota * 0.85, ma, { passo: 0.5 });
if (aa != null) B.textoLivre([da(F.L * 0.8, aa)[0], da(0, aa)[1] - 3], "GREIDE " + j(aa, 3), C.nota * 0.8, ma, { passo: 0.5 });
if (E.recobrimento && E.recobrimento.ok) B.textoLivre([pa[0] + 30, (da(0, aa != null ? aa : 0)[1] + pa[1]) / 2], "RECOBRIMENTO " + j(E.recobrimento.recobrimento, 2) + " M", C.nota * 0.8, ma, { passo: 0.5 });
var qa = P + Q + 8, ra = [{ t: "ESTACA (m)", w: 74 }, { t: "MONTANTE", w: 60 }, { t: "CENTRO", w: 60 }, { t: "JUSANTE", w: 60 }];
function sa(ua) { return X ? A.d.terreno(G.M[0] + G.ux * ua, G.M[1] + G.uz * ua) : null; }
var ta = [["DISTANCIA DESDE A BOCA DE MONTANTE (m)", "0,00", j(F.L / 2, 2), j(F.L, 2)], ["COTA DO TERRENO (m)", j(sa(0), 3), j(sa(F.L / 2), 3), j(sa(F.L), 3)], ["COTA DO FUNDO (m)", j(F.cotaMont, 3), j(ja(F.L / 2), 3), j(F.cotaJus, 3)],
["COTA DO TOPO EXTERNO (m)", j(F.cotaMont + G.Hex - ka, 3), j(ja(F.L / 2) + G.Hex - ka, 3), j(F.cotaJus + G.Hex - ka, 3)], ["COTA DO GREIDE (m)", j(aa, 3), j(aa, 3), j(aa, 3)]];
B.tabela(D.x + 4, qa, ra, ta, { fs: C.nota * 0.8, fsc: C.nota * 0.8, hl: 5.2 });
B.texto(D.x + 4, P + Q + 3.5, "ESCALA H 1:" + R + " - V 1:" + ba + " (EXAGERO " + j(R / ba, 0) + "X) - LINHA FINA CINZA = TERRENO - TRACO = GREIDE - TRACEJADA = NIVEL D'AGUA DE PROJETO", C.nota * 0.85, {});
if (!X) B.texto(D.x + 4, qa + 38, "SEM SUPERFICIE DO TERRENO: O PERFIL NAO MOSTRA O TERRENO.", C.nota, { cor: m });
return { escala: "H 1:" + R + " V 1:" + ba };
}
function v(A) {
var B = A.D, C = A.E.T, D = A.geo.area, E = A.d.bueiro, F = E.op, G = E._g, H = G.bocas[0];
B.texto(D.x + 4, D.y + 8, "BOCA-TIPO COM ALAS ABERTAS A 30 GRAUS - " + r(E), C.titulo, { peso: 0.3 });
if (!H) { B.texto(D.x + 10, D.y + 24, "SEM DESENHO DE BOCA PARA ESTA SECAO: " + f(G.bocasPendente).toUpperCase(), C.nota, { cor: m }); return { escala: "-" }; }
var I = A.D2, J = I.chaveDN(F.dn), K = G.n === 1 ? I.BOCA[J] : (I.BOCA_N[F.tipo] || {})[J];
var L = H.L + 1, M = H.c * Math.cos(Math.PI / 6) + H.b + 3, N = D.w / 2 - 12, O = n[n.length - 1], P;
for (P = 0; P < n.length; P++) if (L * 1000 / n[P] <= N && M * 1000 / n[P] <= D.h - 95) { O = n[P]; break; }
var Q = 1000 / O, R = D.x + 10 + N / 2, S = D.y + 28;
function T(pa, qa) { return [R + pa * Q, S + qa * Q]; }
var U = H.a, V = H.b, W = H.c, X = Math.PI / 6, Y = W * Math.cos(X), Z = W * Math.sin(X), _ = [D.x + 4, D.y + 14, D.x + N + 14, D.y + D.h - 52];
B.poli([T(-U / 2, 0), T(U / 2, 0), T(U / 2, V), T(-U / 2, V)], "MET-PRINCIPAL", true);
[-1, 1].forEach(function (pa) {
var qa = T(pa * U / 2, V), ra = T(pa * (U / 2 + Z), V + Y);
B.linha(qa[0], qa[1], ra[0], ra[1], "MET-PRINCIPAL");
var sa = T(pa * U / 2, 0), ta = T(pa * (U / 2 + Z) - pa * V * Math.cos(X), V + Y + V * Math.sin(X) * 0);
B.linha(sa[0], sa[1], ta[0], ta[1], "MET-FINA");
});
var $ = T(0, -3), aa = T(0, V + Y + 1); B.linha($[0], $[1], aa[0], aa[1], "MET-EIXO");
[-G.De / 2, G.De / 2].forEach(function (pa) { var qa = T(pa, -3), ra = T(pa, 0); B.linha(qa[0], qa[1], ra[0], ra[1], "MET-PRINCIPAL"); });
var ba = T(-U / 2, 0), ca = T(U / 2, 0), da = T(U / 2, V), ea = T(-H.L / 2, 0), fa = T(H.L / 2, 0);
B.cota(ba[0], ba[1], ca[0], ca[1], -9, j(U * 100, 0) + " (a)");
B.cota(ca[0], ca[1], da[0], da[1], 9, j(V * 100, 0) + " (b)");
B.cota(ea[0], ea[1], fa[0], fa[1], -20, j(H.L * 100, 0) + " (L)");
B.textoLivre(T(0, V + Y + 3), "PLANTA - ESCALA 1:" + O + " - MEDIDAS EM CM - ALA c = " + j(W * 100, 0) + " (EM PLANTA, A 30 GRAUS)", C.nota * 0.85, _, { passo: 0.5 });
var ga = D.x + D.w / 2 + 12 + N / 2, ha = D.y + 28;
function ia(pa, qa) { return [ga + pa * Q, ha + (H.h - qa) * Q]; }
var ja = ia(-H.L / 2, 0), ka = ia(H.L / 2, 0); B.linha(ja[0], ja[1], ka[0], ka[1], "MET-PRINCIPAL");
B.poli([ia(-U / 2, 0), ia(-U / 2, H.h), ia(U / 2, H.h), ia(U / 2, 0)], "MET-PRINCIPAL", false);
[-1, 1].forEach(function (pa) { B.poli([ia(pa * U / 2, H.h), ia(pa * H.L / 2, H.e), ia(pa * H.L / 2, 0)], "MET-PRINCIPAL", false); });
var la = 0.2 + G.De / 2, ma = ia(0, la); B.circ(ma[0], ma[1], G.De / 2 * Q, "MET-PRINCIPAL"); B.circ(ma[0], ma[1], G.Bint / 2 * Q, "MET-SECUNDARIO");
B.cota(ia(U / 2, 0)[0], ia(U / 2, 0)[1], ia(U / 2, H.h)[0], ia(U / 2, H.h)[1], 12, j(H.h * 100, 0) + " (h)");
B.cota(ia(H.L / 2, 0)[0], ia(H.L / 2, 0)[1], ia(H.L / 2, H.e)[0], ia(H.L / 2, H.e)[1], 12, j(H.e * 100, 0) + " (e)");
B.textoLivre([ga, ia(0, 0)[1] + 14], "ELEVACAO FRONTAL - ESCALA 1:" + O + " - MEDIDAS EM CM", C.nota * 0.85, [D.x + D.w / 2 + 8, D.y + 14, D.x + D.w - 8, D.y + D.h - 52], { passo: 0.5 });
var na = E.quantitativos, oa = D.y + D.h - 44;
B.tabela(D.x + 4, oa, [{ t: "ITEM", w: 120 }, { t: "POR BOCA", w: 50 }, { t: "2 BOCAS", w: 50 }, { t: "FONTE", w: 150 }],
[["CONCRETO (m3)", j(K && K.conc, 3), j(na.concretoBocas, 3), "IPR-736, DESENHOS 6.5/6.7/6.9 (EDICAO 2018)"], ["FORMA (m2)", j(K && K.forma, 2), j(na.formaBocas, 2), "IPR-736, DESENHOS 6.5/6.7/6.9 (EDICAO 2018)"]], { fs: C.nota * 0.8, fsc: C.nota * 0.8, hl: 5.2 });
if (G.n > 1) B.texto(D.x + 4, oa - 3, "BOCA " + (G.n === 2 ? "DUPLA" : "TRIPLA") + ": LARGURA JA INCLUI " + (G.n - 1) + " TUBO(S) A MAIS (L = L SIMPLES + (De + 0,20) POR TUBO ADICIONAL).", C.nota * 0.8, { cor: m });
return { escala: "1:" + O };
}
function w(A) {
var B = A.D, C = A.E.T, D = A.geo.area, E = A.d.bueiro, F = E.op, G = E.avaliacao || {}, H = E.hidrologia || {}, I = E.quantitativos || {}, J = D.y + 10;
B.texto(D.x + 4, J, "QUADRO DO BUEIRO " + f(E.nome).toUpperCase(), C.titulo, { peso: 0.3 }); J += 8;
var K = [["TIPO E SECAO", r(E) + " (" + (E._g ? E._g.n : 1) + " LINHA(S))"], ["COMPRIMENTO / DECLIVIDADE", j(F.L, 2) + " M / " + j(s(F), 2) + " %"], ["FUNDO MONTANTE / JUSANTE (m)", j(F.cotaMont, 3) + " / " + j(F.cotaJus, 3)],
["VAZAO DE PROJETO (m3/s)", H.ok ? j(H.Q, 3) + (H.manual ? " (INFORMADA)" : "") : "PENDENTE"], ["TEMPO DE RETORNO (anos)", F.chuva ? j(F.chuva.Tr, 0) : "PENDENTE"], ["CONTROLE", G.ok ? G.controle.toUpperCase() : "PENDENTE"],
["HW (m) / HW/D", G.ok ? j(G.HW, 3) + " / " + j(G.HWD, 2) : "PENDENTE"], ["VELOCIDADE DE SAIDA (m/s)", G.ok ? j(G.V, 2) + (G.dissipador ? " - DISSIPADOR NECESSARIO" + (G.deb ? " (" + G.deb + ")" : "") : "") : "PENDENTE"],
["RECOBRIMENTO (m)", E.recobrimento && E.recobrimento.ok ? j(E.recobrimento.recobrimento, 2) : "PENDENTE"]];
B.tabela(D.x + 4, J, [{ t: "ITEM", w: 90 }, { t: "VALOR", w: 150 }], K, { fs: C.nota * 0.85, fsc: C.nota * 0.85, hl: 5 }); J += 6 + K.length * 5 + 6;
var L = [["TUBO (m)", j(I.tubo_m, 2)], ["CONCRETO DAS BOCAS (m3)", j(I.concretoBocas, 3)], ["FORMA DAS BOCAS (m2)", j(I.formaBocas, 2)], ["CONCRETO DO BERCO (m3)", j(I.berco, 3)], ["ESCAVACAO (m3)", j(I.escavacao, 2)], ["REATERRO (m3)", j(I.reaterro, 2)]];
B.tabela(D.x + 4, J, [{ t: "QUANTITATIVO", w: 90 }, { t: "QUANTIDADE", w: 150 }], L, { fs: C.nota * 0.85, fsc: C.nota * 0.85, hl: 5 }); J += 6 + L.length * 5 + 6;
B.texto(D.x + 4, J, "VERIFICACOES", C.nota, { peso: 0.2 }); J += 5;
e(G.ok ? G.verificacoes : []).forEach(function (M) { B.texto(D.x + 6, J, (M.ok === true ? "OK - " : (M.ok === false ? "NAO ATENDE - " : "PENDENTE - ")) + M.texto.toUpperCase(), C.nota * 0.8, M.ok === true ? {} : { cor: m }); J += 4.6; });
return { escala: "-" };
}
function x(A, B) {
var C = A.bueiro, D = [];
e(C.pendencias).concat(e(B.avisos)).forEach(function (E) { D.push({ t: E, cor: m }); });
return [
{ titulo: "NOTAS GERAIS", numerar: true, itens: [
"Bueiro de concreto do tipo " + C.op.tipo + " conforme os projetos-tipo do DNIT (IPR-736), com bocas de alas abertas a 30 graus e esconsidade 0 grau.",
"Vazao de projeto pelo metodo racional ou pelo hidrograma unitario triangular do SCS (IPR-715); verificacao de controle de entrada (HDS-5) e de saida (IPR-724, eq. 2.03 e 2.04); o maior HW governa.",
"Cotas em metros; fundo = geratriz inferior interna do tubo. Velocidade de saida limitada a 4,5 m/s (erosao do concreto, IPR-724, Tabela 25).",
"As medidas das bocas, do berco e das paredes dos tubos sao as da edicao 2018 do IPR-736, substituida pelas Emendas 3 e 4 (nao publicadas no site do DNIT): conferir antes de executar.",
"Escavacao com paredes verticais e folga lateral informada; sem escoramento. Quantitativos sem codigo SINAPI escolhido: vao ao orcamento como PENDENTES." ] },
{ titulo: "PENDENCIAS E AVISOS", numerar: false, itens: D.length ? D : ["Sem pendencias registradas."] }];
}
function y(A, B) {
B = B || {};
var C = [], D = c(), E = d(), F = b("InfBueiroDados", "./infbueirodados.js");
if (!D || !E || !E.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) nao carregado."] };
if (!A || !A.bueiro || !A.bueiro.ok || !A.bueiro.op || !A.bueiro._g) return { ok: false, folhas: [], avisos: ["Sem bueiro resolvido: crie o bueiro antes de gerar as pranchas."] };
var G = "A1", H = E.geometria(G, "paisagem", "RA"), I = D.estilo(B.padrao), J = D.Desenho;
var K = [{ id: "planta", titulo: "PLANTA DO BUEIRO", fn: t }, { id: "perfil", titulo: "PERFIL LONGITUDINAL DO BUEIRO", fn: u }, { id: "boca", titulo: "BOCA-TIPO", fn: v }, { id: "quadro", titulo: "QUADRO DO BUEIRO", fn: w }];
var L = f(B.codigo).trim() || "BUEIRO", M = (f(B.revisao).trim() || "R00").toUpperCase(), N = f(B.data).trim() || l(), O = M.replace(/^R/i, "") || "00";
var P = B.empresa, Q = P && typeof P === "object" ? P : null, R = K.length, S = [];
K.forEach(function (W, X) {
var Y = new J(I, null), Z = { D: Y, E: I, geo: H, d: A, D2: F, avisos: C, opcoes: B }, _ = {};
try { _ = W.fn(Z) || {}; } catch ($) { C.push("Folha " + k(X + 1) + " (" + W.titulo + "): " + ($ && $.message ? $.message : $)); Y.texto(H.area.x + 10, H.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + ($ && $.message ? $.message : $), I.T.nota, {}); }
S.push({ def: W, D: Y, escala: _.escala || "INDICADA", rotulo: k(X + 1) });
});
var T = x(A, { avisos: C });
var U = E.normalizar({ id: "bueiro", nome: "Bueiro", formato: G, orientacao: "paisagem", origem: "bueiro",
carimbo: { modelo: "RA", empresa: Q ? "" : f(P), responsavel: f(B.responsavel), registro: f(B.registro), titulo: f(B.tituloProfissional), obra: f(B.obra), proprietario: f(B.proprietario),
contratante: f(B.contratante), local: f(B.local), codigo: L, data: N, revisoes: [[O, f(B.descricaoRevisao) || "EMISSAO INICIAL - PROJETO DO BUEIRO", N]] },
folhas: S.map(function (W, X) { return { id: W.def.id, n: X + 1, conteudo: W.def.titulo, escala: W.escala, numero: L + " " + M }; }) });
var V = [];
S.forEach(function (W, X) {
var Y = new J(I, null), Z = U.folhas[X], _ = H.papel.w, $ = H.papel.h, aa = H.moldura;
Y.ret(aa.x, aa.y, aa.w, aa.h, "MET-MOLDURA");
if (!D.colunaNotas(Y, H, T) && X === 0) C.push("As notas nao cabem na coluna da direita com a letra minima do padrao: conferir.");
D.carimbo(Y, U, Z, H, Q, B.logo || null, W.rotulo + "/" + k(R));
var ba = L + "-BUE-" + W.rotulo;
var ca = '<svg xmlns="http://www.w3.org/2000/svg" width="' + h(_) + 'mm" height="' + h($) + 'mm" viewBox="0 0 ' + h(_) + " " + h($) + '" font-family="' + D.FONTE + '" data-folha="' + W.def.id + '" data-numero="' + i(ba) + '">' +
"<title>" + i(ba + " - " + W.def.titulo + " - " + M) + "</title>" + '<rect x="0" y="0" width="' + h(_) + '" height="' + h($) + '" fill="#fff"/>' + '<g data-corpo="1">' + W.D.svg() + "</g>" + Y.svg() + "</svg>";
V.push({ id: W.def.id, rotulo: W.rotulo, numero: ba, titulo: W.def.titulo, formato: G, escala: W.escala, svg: ca, caixas: W.D.tb.concat(Y.tb), area: H.area });
});
V.forEach(function (W) { if (/NaN|undefined/.test(W.svg)) C.push("Folha " + W.numero + ": ha valor invalido (NaN/undefined) no desenho."); });
return { ok: true, folhas: V, avisos: C };
}
var z = { VERSAO: 1, gerar: y };
a.InfBueiroPranchas = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
