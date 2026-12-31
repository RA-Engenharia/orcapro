/*RA:35f776a0a995fd61f2c59a345fcce461:e420845d80ba2fefaca52cf76045afbf*/
(function (a) {
"use strict";
function b(C, D) {
if (a[C]) return a[C];
if (typeof require === "function") { try { return require(D); } catch (E) {} }
return null;
}
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("Prancha", "./prancha.js"); }
function e() { return b("BimTerreno", "./bimterreno.js"); }
function f(C) { return Array.isArray(C) ? C : []; }
function g(C) { return C == null ? "" : String(C); }
function h(C) { return typeof C === "number" && isFinite(C); }
function i(C) { return h(C) ? String(Math.round(C * 1000) / 1000) : "NaN"; }
function j(C) { return g(C).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function k(C, D) { return h(Number(C)) && C != null ? (Math.round(Number(C) * Math.pow(10, D)) / Math.pow(10, D)).toFixed(D).replace(".", ",") : "—"; }
function l(C) { return ("0" + C).slice(-2); }
function m() { var C = new Date(); return l(C.getDate()) + "/" + l(C.getMonth() + 1) + "/" + C.getFullYear(); }
var n = "#c00000", o = "#ead9c6", p = "#cfe5cb";
var q = [25, 50, 75, 100, 125, 150, 200, 250, 500, 1000, 2000, 5000], r = [20, 25, 30, 40, 50, 60, 75, 100, 125, 150, 200, 250, 500, 1000, 2000], s = [5, 10, 15, 20, 25, 50, 75, 100, 125, 150, 200, 250, 500];
function t(C, D) {
var E = [], F = [];
function G(K) { return K[0] >= D[0] && K[0] <= D[2] && K[1] >= D[1] && K[1] <= D[3]; }
function H(K, L) {
var M = 0, N = 1, O = L[0] - K[0], P = L[1] - K[1], Q = [-O, O, -P, P], R = [K[0] - D[0], D[2] - K[0], K[1] - D[1], D[3] - K[1]];
for (var S = 0; S < 4; S++) {
if (Q[S] === 0) { if (R[S] < 0) return null; continue; }
var T = R[S] / Q[S];
if (Q[S] < 0) { if (T > N) return null; if (T > M) M = T; } else { if (T < M) return null; if (T < N) N = T; }
}
return [[K[0] + M * O, K[1] + M * P], [K[0] + N * O, K[1] + N * P]];
}
for (var I = 0; I + 1 < C.length; I++) {
var J = H(C[I], C[I + 1]);
if (!J) { if (F.length > 1) E.push(F); F = []; continue; }
if (!F.length) F.push(J[0]); else if (Math.abs(F[F.length - 1][0] - J[0][0]) > 1e-9 || Math.abs(F[F.length - 1][1] - J[0][1]) > 1e-9) { if (F.length > 1) E.push(F); F = [J[0]]; }
F.push(J[1]);
if (!G(C[I + 1])) { if (F.length > 1) E.push(F); F = []; }
}
if (F.length > 1) E.push(F);
return E;
}
function u(C, D, E) {
var F = [], G = [], H = Infinity, I = -Infinity, J = {};
f(D.removidos).forEach(function (M) { J[M] = 1; });
function K(M, N, O) {
if (Math.max(M[0], N[0], O[0]) < E[0] || Math.min(M[0], N[0], O[0]) > E[2] || Math.max(M[1], N[1], O[1]) < E[1] || Math.min(M[1], N[1], O[1]) > E[3]) return;
var P = F.length; F.push(M, N, O); G.push([P, P + 1, P + 2]);
[M, N, O].forEach(function (Q) { if (Q[2] < H) H = Q[2]; if (Q[2] > I) I = Q[2]; });
}
C.T.forEach(function (M, N) { if (!J[N]) K([C.P[M[0]][0], C.P[M[0]][1], C.P[M[0]][2]], [C.P[M[1]][0], C.P[M[1]][1], C.P[M[1]][2]], [C.P[M[2]][0], C.P[M[2]][1], C.P[M[2]][2]]); });
function L(M) { K([M[0], M[2], M[1]], [M[3], M[5], M[4]], [M[6], M[8], M[7]]); }
f(D.terreno).forEach(L); f(D.plataforma).forEach(L); f(D.talude).forEach(function (M) { L(M.tri); });
return { ok: F.length > 0, P: F, T: G, zmin: H, zmax: I };
}
function v(C) {
var D = C.D, E = C.E, F = C.geo, G = C.d, H = e(), I = G.rt, J = I._m, K = F.area, L = E.T;
var M = J.P, N = f(I.pe), O = [Infinity, Infinity, -Infinity, -Infinity];
M.concat(N).forEach(function (xa) { if (xa[0] < O[0]) O[0] = xa[0]; if (xa[1] < O[1]) O[1] = xa[1]; if (xa[0] > O[2]) O[2] = xa[0]; if (xa[1] > O[3]) O[3] = xa[1]; });
var P = Math.max(8, Math.max(O[2] - O[0], O[3] - O[1]) * 0.12), Q = [O[0] - P, O[1] - P, O[2] + P, O[3] + P];
var R = K.w - 24, S = K.h - 34 - 36, T = q[q.length - 1];
for (var U = 0; U < q.length; U++) { var V = q[U]; if ((Q[2] - Q[0]) * 1000 / V <= R && (Q[3] - Q[1]) * 1000 / V <= S) { T = V; break; } }
var W = 1000 / T, X = K.x + 12 + (R - (Q[2] - Q[0]) * W) / 2, Y = K.y + 26 + (S - (Q[3] - Q[1]) * W) / 2;
function Z(xa) { return X + (xa - Q[0]) * W; } function _(xa) { return Y + (xa - Q[1]) * W; }
function $(xa) { return xa.map(function (ya) { return [Z(ya[0]), _(ya[1])]; }); }
var aa = C.opcoes.passoCurvas > 0 ? C.opcoes.passoCurvas : 0.5, ba = G.S, ca = C.sf;
D.ret(Z(Q[0]), _(Q[1]), (Q[2] - Q[0]) * W, (Q[3] - Q[1]) * W, "MET-MOLDURA");
var da = H.curvas(ba, aa), ea = C.mesh ? H.curvas(C.mesh, aa) : [];
da.forEach(function (xa) { t(xa.pts, Q).forEach(function (ya) { D.poli($(ya), "MET-OCULTA", false); }); });
ea.forEach(function (xa) { t(xa.pts, Q).forEach(function (ya) { D.poli($(ya), "MET-SECUNDARIO", false); }); });
D.poli($(M), "MET-PRINCIPAL", true);
if (N.length > 2) D.poli($(N), "MET-PERFIL", true);
var fa = f(J.feitos);
fa.forEach(function (xa, ya) {
var za = xa.pts; if (!za || za.length < 2 || xa.tf < 1e-6) return;
var Aa = za[0], Ba = za[za.length - 1], Ca = ya % 2 === 0, Da = Ca ? 1 : 0.5;
D.linha(Z(Aa[0]), _(Aa[1]), Z(Aa[0] + (Ba[0] - Aa[0]) * Da), _(Aa[1] + (Ba[1] - Aa[1]) * Da), "MET-FINA");
});
var ga = G.secoes && G.secoes.ok ? G.secoes : null;
if (ga) {
var ha = ga.eixo.ux, ia = ga.eixo.uz, ja = -ia, ka = ha;
ga.secoes.forEach(function (xa, ya) {
if (xa.offPeE == null || xa.ox == null) return;
var za = xa.ox + ja * xa.offPeE, Aa = xa.oz + ka * xa.offPeE, Ba = xa.ox + ja * xa.offPeD, Ca = xa.oz + ka * xa.offPeD;
D.linha(Z(za), _(Aa), Z(Ba), _(Ca), "MET-EIXO");
});
ga.secoes.forEach(function (xa, ya) {
if (xa.offPeE == null || xa.ox == null) return;
var za = Z(xa.ox + ja * xa.offPeD), Aa = _(xa.oz + ka * xa.offPeD);
D.textoLivre([za + ja * 5, Aa + ka * 5], "S" + (ya + 1), L.eixo, [za - 9, Aa - 9, za + 9, Aa + 9], { passo: 0.8 });
});
}
var la = 0, ma = 0; M.forEach(function (xa) { la += xa[0]; ma += xa[1]; }); la /= M.length; ma /= M.length;
D.textoLivre([Z(la), _(ma)], g(G.nome || G.est.id).toUpperCase() + " — COTA " + k(J.h, 3), L.quadro, [Z(la) - 40, _(ma) - 8, Z(la) + 40, _(ma) + 8], { passo: 0.8 });
D.textoLivre([Z(la), _(ma) + L.quadro * 1.4], "ÁREA " + k(G.est.areaProjetada, 2) + " m²  ·  CORTE " + k(G.est.corte, 1) + " m³  ·  ATERRO " + k(G.est.aterro, 1) + " m³", L.cota, [Z(la) - 60, _(ma) + 2, Z(la) + 60, _(ma) + 20], { passo: 0.8 });
var na = J.h, oa = [];
M.forEach(function (xa, ya) {
var za = H.cota(ba, xa[0], xa[1]), Aa = Z(xa[0]), Ba = _(xa[1]);
if (za == null) return;
var Ca = na - za, Da = Ca > 1e-9 ? "+" : (Ca < -1e-9 ? "-" : ""), Ea = "CV " + Da + k(Math.abs(Ca), 2);
var Fa = M[(ya - 1 + M.length) % M.length], Ga = M[(ya + 1) % M.length], Ha = xa[0] - Fa[0], Ia = xa[1] - Fa[1], Ja = xa[0] - Ga[0], Ka = xa[1] - Ga[1];
var La = Math.sqrt(Ha * Ha + Ia * Ia) || 1, Ma = Math.sqrt(Ja * Ja + Ka * Ka) || 1, Na = Ha / La + Ja / Ma, Oa = Ia / La + Ka / Ma, Pa = Math.sqrt(Na * Na + Oa * Oa);
if (Pa < 1e-6) { Na = Ia / La; Oa = -Ha / La; Pa = 1; }
Na /= Pa; Oa /= Pa;
var Qa = [Aa + Na * 14, Ba + Oa * 14];
var Ra = D.textoLivre(Qa, "T " + k(za, 2) + "  P " + k(na, 2), L.cota, [Qa[0] - 45, Qa[1] - 30, Qa[0] + 45, Qa[1] + 30], { passo: 0.8 });
D.textoLivre([(Ra[0] + Ra[2]) / 2, Ra[3] + L.cota * 0.7], Ea, L.cota, [Ra[0] - 8, Ra[3], Ra[2] + 8, Ra[3] + 14], { passo: 0.8, cor: n });
D.linha(Aa, Ba, Aa + Na * 6, Ba + Oa * 6, "MET-FINA");
});
function pa(xa, ya) {
xa.forEach(function (za) {
if (!za.mestra) return;
var Aa = null, Ba = 0; t(za.pts, Q).forEach(function (Ha) { var Ia = 0; for (var Ja = 1; Ja < Ha.length; Ja++) Ia += Math.hypot(Ha[Ja][0] - Ha[Ja - 1][0], Ha[Ja][1] - Ha[Ja - 1][1]); if (Ia > Ba) { Ba = Ia; Aa = Ha; } });
if (!Aa || Ba * W < 25) return;
var Ca = Aa[Math.floor(Aa.length / 2)], Da = Z(Ca[0]), Ea = _(Ca[1]);
var Fa = c().largTexto(k(za.y, 1), L.nota), Ga = D.procura([Da, Ea], Fa, L.nota * 0.94, [Da - 30, Ea - 30, Da + 30, Ea + 30], { passo: 0.8 });
if (Ga) D.texto(Ga[0], Ga[1], k(za.y, 1), L.nota, { al: "C", meio: true });
});
}
pa(da); pa(ea);
D.texto(K.x + 12, K.y + 12, "PLANTA DE TERRAPLENAGEM — PLATAFORMA " + g(G.nome || G.est.id), L.titulo, { peso: 0.3 });
D.texto(K.x + 12, K.y + 12 + L.escala * 1.5, "ESCALA 1:" + T + "   ·   CURVAS A CADA " + k(aa, 2) + " m   ·   COTAS EM METROS", L.escala);
var qa = K.x + 12, ra = K.y + K.h - 30, sa = 0;
var ta = [["MET-OCULTA", "TERRENO EXISTENTE (CURVAS TRACEJADAS)"], ["MET-SECUNDARIO", "PROJETO (CURVAS CONTÍNUAS)"], ["MET-PRINCIPAL", "CRISTA (CONTORNO DA PLATAFORMA)"], ["MET-PERFIL", "PÉ DO TALUDE (PENTE: TRAÇO LONGO E CURTO)"], ["MET-EIXO", "SEÇÃO S1, S2... (PRANCHAS SEGUINTES)"]];
ta.forEach(function (xa) { sa = Math.max(sa, c().largTexto(xa[1], L.nota)); });
var ua = sa + 24;
ta.forEach(function (xa, ya) {
var za = qa + Math.floor(ya / 2) * ua, Aa = ra + (ya % 2) * 6;
D.linha(za, Aa, za + 14, Aa, xa[0]); D.texto(za + 17, Aa, xa[1], L.nota, { meio: true });
});
D.texto(qa + 2 * ua, ra + 6, "CV = COTA VERMELHA = PROJETO - TERRENO (+ ATERRO, - CORTE)", L.nota, { meio: true, cor: n });
var va = K.x + K.w - 22, wa = K.y + 34;
D.linha(va, wa + 14, va, wa, "MET-PRINCIPAL"); D.cheio([[va, wa - 2], [va - 2.2, wa + 4], [va + 2.2, wa + 4]], "#000"); D.texto(va, wa - 5, "N", L.cota, { al: "C" });
return { escala: "1:" + T };
}
function w(C) {
var D = [], E = [];
for (var F = 0; F + 1 < C.length; F++) {
var G = C[F], H = C[F + 1];
if (G[1] == null || G[2] == null || H[1] == null || H[2] == null || H[0] - G[0] < 1e-9) continue;
var I = G[1] - G[2], J = H[1] - H[2];
if (I >= 0 && J >= 0) D.push([[G[0], G[1]], [H[0], H[1]], [H[0], H[2]], [G[0], G[2]]]);
else if (I <= 0 && J <= 0) E.push([[G[0], G[1]], [H[0], H[1]], [H[0], H[2]], [G[0], G[2]]]);
else {
var K = I / (I - J), L = G[0] + K * (H[0] - G[0]), M = G[1] + K * (H[1] - G[1]);
var N = [[G[0], G[1]], [L, M], [G[0], G[2]]], O = [[L, M], [H[0], H[1]], [H[0], H[2]]];
if (I > 0) { D.push(N); E.push(O); } else { E.push(N); D.push(O); }
}
}
return { cortes: D, aterros: E };
}
function x(C) {
var D = C.d, E = C.E, F = C.geo, G = E.T, H = D.secoes, I = F.area, J = H.secoes.filter(function (la) { return la.perfil && la.perfil.length > 1; });
if (!J.length) return [];
var K = 3, L = 8, M = 8, N = 24, O = 3, P = (I.w - L * (K - 1)) / K, Q = (I.h - N - M * (O - 1)) / O;
var R = 17, S = 6, T = G.nota * 3.4 + 3, U = 10;
var V = Infinity, W = -Infinity, X = Infinity, Y = -Infinity;
J.forEach(function (la) { la.perfil.forEach(function (ma) { if (ma[0] < V) V = ma[0]; if (ma[0] > W) W = ma[0]; [ma[1], ma[2]].forEach(function (na) { if (na != null) { if (na < X) X = na; if (na > Y) Y = na; } }); }); });
var Z = Math.floor(X - 0.5), _ = Math.max(W - V, 1), $ = Math.max(Y - Z, 0.5), aa = r[r.length - 1], ba = s[s.length - 1], ca;
var da = P - R - S, ea = 0;
for (ca = 0; ca < r.length; ca++) if (_ * 1000 / r[ca] <= 0.75 * da) { aa = r[ca]; break; }
ea = 0.12 * da * aa / 1000; V -= ea; W += ea;
var fa = D.S;
J.forEach(function (la) {
var ma = la.perfil.filter(function (ta) { return ta[1] != null; }).map(function (ta) { return [ta[0], ta[1]]; });
la._terr = ma;
if (!fa || la.ox == null || !H.eixo || ma.length < 1) return;
var na = -H.eixo.uz, oa = H.eixo.ux, pa = e();
function qa(ta, ua) { var va = [], wa = 14; for (var xa = 1; xa <= wa; xa++) { var ya = ta + (ua - ta) * xa / wa, za = pa.cota(fa, la.ox + na * ya, la.oz + oa * ya); if (za == null) za = pa.cota(fa, la.ox + na * ya + 1e-6, la.oz + oa * ya + 1e-6); if (za == null || !h(za)) continue; va.push([ya, za]); } return va; }
var ra = ma[0][0], sa = ma[ma.length - 1][0];
la._terr = qa(ra, V).reverse().concat(ma, qa(sa, W));
la._terr.forEach(function (ta) { if (ta[1] < X) X = ta[1]; if (ta[1] > Y) Y = ta[1]; });
});
Z = Math.floor(X - 0.5); $ = Math.max(Y - Z, 0.5);
for (ca = 0; ca < s.length; ca++) if (s[ca] <= aa && $ * 1000 / s[ca] <= Q - T - U - 4) { ba = s[ca]; break; }
if (ba > aa) ba = aa;
var ga = 1000 / aa, ha = 1000 / ba, ia = K * O, ja = [];
for (var ka = 0; ka < J.length; ka += ia) {
(function (la) {
var ma = function (na) {
var oa = na.D, pa = I.x, qa = I.y + N;
oa.texto(I.x + 4, I.y + 10, "SEÇÕES TRANSVERSAIS — PLATAFORMA " + g(D.nome || D.est.id), G.titulo, { peso: 0.3 });
oa.texto(I.x + 4, I.y + 10 + G.escala * 1.5, "ESCALA H 1:" + aa + "   V 1:" + ba + "   (EXAGERO VERTICAL " + k(aa / ba, 1) + " x)   ·   COTAS EM METROS   ·   REFERÊNCIA " + k(Z, 2) + " m", G.escala);
J.slice(la, la + ia).forEach(function (ta, ua) {
var va = ua % K, wa = Math.floor(ua / K), xa = pa + va * (P + L), ya = qa + wa * (Q + M), za = la + ua + 1;
oa.ret(xa, ya, P, Q, "MET-TABELA");
oa.texto(xa + 2.5, ya + G.nota * 1.5, "S" + za + " — ESTACA " + ta.estaca, G.nota * 1.1, { peso: 0.25 });
oa.texto(xa + 2.5, ya + G.nota * 3.0, "CORTE " + k(ta.areaCorte, 2) + " m²   ATERRO " + k(ta.areaAterro, 2) + " m²" + (ta.cotaVermelha != null ? "   CV EIXO " + (ta.cotaVermelha >= 0 ? "+" : "-") + k(Math.abs(ta.cotaVermelha), 2) : ""), G.nota, { cor: n });
var Aa = xa + R, Ba = ya + Q - U;
function Ca(Ka) { return Aa + (Ka - V) * ga; } function Da(Ka) { return Ba - (Ka - Z) * ha; }
var Ea = ha >= 7 ? 1 : (ha >= 3.5 ? 2 : 5);
for (var Fa = Math.ceil(Z); Fa <= Y + 1e-9; Fa += Ea) { oa.linha(xa + R - 1.5, Da(Fa), xa + R + 0.5, Da(Fa), "MET-COTA"); oa.texto(xa + R - 2.5, Da(Fa), k(Fa, 0), G.nota * 0.85, { al: "D", meio: true }); }
oa.linha(xa + R, Da(Z), xa + P - S, Da(Z), "MET-COTA");
oa.linha(xa + R, Da(Z), xa + R, Da(Y + 0.3), "MET-COTA");
oa.texto(xa + R - 2.5, Da(Y + 0.3) - 1.5, "(m)", G.nota * 0.85, { al: "D" });
var Ga = w(ta.perfil);
function Ha(Ka, La) { oa.add('<polygon points="' + Ka.map(function (Ma) { return i(Ca(Ma[0])) + "," + i(Da(Ma[1])); }).join(" ") + '" fill="' + La + '" stroke="none"/>'); }
Ga.cortes.forEach(function (Ka) { Ha(Ka, o); }); Ga.aterros.forEach(function (Ka) { Ha(Ka, p); });
var Ia = (ta._terr || []).map(function (Ka) { return [Ca(Ka[0]), Da(Ka[1])]; }), Ja = ta.perfil.filter(function (Ka) { return Ka[2] != null; }).map(function (Ka) { return [Ca(Ka[0]), Da(Ka[2])]; });
if (Ia.length > 1) oa.poli(Ia, "MET-OCULTA", false);
if (Ja.length > 1) oa.poli(Ja, "MET-PRINCIPAL", false);
oa.linha(Ca(0), Da(Z), Ca(0), Da(Z) - 3, "MET-EIXO");
oa.texto(Ca(0), Da(Z) + G.nota * 1.1, "EIXO", G.nota * 0.85, { al: "C" });
if (ta.cotaTerrenoEixo != null) oa.textoLivre([Ca(0), Da(ta.cotaTerrenoEixo) - 5], "T " + k(ta.cotaTerrenoEixo, 2), G.nota, [Ca(0) - 14, Da(ta.cotaTerrenoEixo) - 12, Ca(0) + 14, Da(ta.cotaTerrenoEixo) - 2], { passo: 0.5 });
if (ta.cotaProjetoEixo != null) oa.textoLivre([Ca(0), Da(ta.cotaProjetoEixo) + 6], "P " + k(ta.cotaProjetoEixo, 2), G.nota, [Ca(0) - 14, Da(ta.cotaProjetoEixo) + 1, Ca(0) + 14, Da(ta.cotaProjetoEixo) + 12], { passo: 0.5 });
});
var ra = I.x + I.w - 150, sa = I.y + 12;
oa.linha(ra, sa, ra + 12, sa, "MET-OCULTA"); oa.texto(ra + 14, sa, "TERRENO", G.nota, { meio: true });
oa.linha(ra + 42, sa, ra + 54, sa, "MET-PRINCIPAL"); oa.texto(ra + 56, sa, "PROJETO", G.nota, { meio: true });
oa.add('<rect x="' + i(ra + 82) + '" y="' + i(sa - 1.5) + '" width="8" height="3" fill="' + o + '"/>'); oa.texto(ra + 92, sa, "CORTE", G.nota, { meio: true });
oa.add('<rect x="' + i(ra + 112) + '" y="' + i(sa - 1.5) + '" width="8" height="3" fill="' + p + '"/>'); oa.texto(ra + 122, sa, "ATERRO", G.nota, { meio: true });
return { escala: "H 1:" + aa + " V 1:" + ba };
};
ja.push({ id: "secoes" + (ja.length + 1), titulo: "SEÇÕES TRANSVERSAIS" + (J.length > ia ? " (" + (ja.length + 1) + ")" : ""), fn: ma });
})(ka);
}
return ja;
}
function y(C) {
var D = C.D, E = C.d, F = C.E, G = C.geo, H = F.T, I = G.area, J = E.est, K = J.transporte, L = E.linear;
D.texto(I.x + 4, I.y + 10, "QUADROS DE VOLUMES E DIAGRAMA DE BRÜCKNER — PLATAFORMA " + g(E.nome || J.id), H.titulo, { peso: 0.3 });
var M = I.y + 18;
D.texto(I.x + 4, M + H.quadro * 0.76, "QUADRO DE VOLUMES (m³)", H.quadro, { peso: 0.28 }); M += H.quadro * 1.8;
var N = [{ t: "PLATAFORMA", w: 62, al: "E" }, { t: "ÁREA (m²)", w: 24, al: "D" }, { t: "CORTE GRADE", w: 28, al: "D" }, { t: "CORTE TALUDE", w: 28, al: "D" }, { t: "CORTE TOTAL", w: 28, al: "D" }, { t: "ATERRO GRADE", w: 28, al: "D" }, { t: "ATERRO TALUDE", w: 28, al: "D" }, { t: "ATERRO TOTAL", w: 28, al: "D" }, { t: "LÍQUIDO", w: 26, al: "D" }];
var O = D.tabela(I.x + 4, M, N, [[g(E.nome || J.id), k(J.areaProjetada, 2), k(J.corteGrade != null ? J.corteGrade : J.corte, 3), k(J.corteTalude || 0, 3), k(J.corte, 3), k(J.aterroGrade != null ? J.aterroGrade : J.aterro, 3), k(J.aterroTalude || 0, 3), k(J.aterro, 3), k(J.liquido, 3)]]);
M += O.h + 10;
D.texto(I.x + 4, M + H.quadro * 0.76, "ÁREAS E EQUILÍBRIO", H.quadro, { peso: 0.28 });
var P = I.x + 4 + 100 + 70 + 14;
if (K) D.texto(P, M + H.quadro * 0.76, "TRANSPORTE (CENTROS DE MASSA)", H.quadro, { peso: 0.28 });
M += H.quadro * 1.8;
var Q = [["ÁREA DE TALUDE (PROTEÇÃO)", k(J.areaTalude, 2) + " m²"], ["ÁREA DE LIMPEZA (DENTRO DO PÉ)", k(J.areaLimpeza, 2) + " m²"], ["ALTURA MÁXIMA DO TALUDE", k(J.alturaTaludeMax, 2) + " m"], ["CAMADA VEGETAL", J.vegetal ? k(J.vegetal.volume, 3) + " m³ (" + k(J.vegetal.espessura, 2) + " m)" : "NÃO CONSIDERADA"], ["COTA DE EQUILÍBRIO (CORTE = Fh · ATERRO)", J.equilibrio != null ? k(J.equilibrio, 3) + " m" : "SEM RAIZ"], ["Fh", J.fh != null ? k(J.fh, 3) : "NÃO INFORMADO (USADO 1,000)"]];
var R = D.tabela(I.x + 4, M, [{ t: "ITEM", w: 100, al: "E" }, { t: "VALOR", w: 70, al: "D" }], Q.map(function (ga) { return [ga[0], { t: ga[1], cor: ga[0] === "Fh" && J.fh == null ? n : null }]; }));
var S = M;
if (K) {
var T = D.tabela(P, S, [{ t: "ITEM", w: 100, al: "E" }, { t: "VALOR", w: 90, al: "D" }], [["VOLUME TRANSPORTADO", k(K.volume, 3) + " m³"], ["MOMENTO DE TRANSPORTE", k(K.momento, 1) + " m³·m (" + k(K.momentoKm, 3) + " m³·km)"], ["DMT", k(K.dmt_m, 2) + " m"], ["FAIXA DE DMT", g(K.faixa)], ["BOTA-FORA / EMPRÉSTIMO", k(K.botaFora, 2) + " / " + k(K.emprestimo, 2) + " m³"]]);
}
M += R.h + 12;
if (L && L.ok) {
D.texto(I.x + 4, M + H.quadro * 0.76, "QUADRO DE BRÜCKNER — OBRA PELAS ESTAÇÕES (MÉDIAS DAS ÁREAS)", H.quadro, { peso: 0.28 }); M += H.quadro * 1.8;
var U = L.trechos.slice(0, 8).map(function (ga, ha) { return ["T" + (ha + 1), k(ga.s0, 2) + " a " + k(ga.s1, 2), ga.sentido, k(ga.volume, 2), k(ga.momento, 1), k(ga.dmt, 2)]; });
U.push([{ t: "GLOBAL", cor: null }, "", "", k(L.volume, 2), k(L.momento, 1), k(L.dmt, 2)]);
var V = D.tabela(I.x + 4, M, [{ t: "TRECHO", w: 28, al: "E" }, { t: "DE A (m)", w: 52, al: "C" }, { t: "SENTIDO", w: 24, al: "C" }, { t: "VOLUME (m³)", w: 34, al: "D" }, { t: "MOMENTO (m³·m)", w: 40, al: "D" }, { t: "DMT (m)", w: 28, al: "D" }], U);
D.texto(I.x + 4, M + V.h + H.nota * 1.6, "LINHA DE COMPENSAÇÃO EM " + k(L.linha, 2) + " m³ (" + (L.modo === "pontas" ? "ZERA NAS PONTAS" : (L.modo === "inicio" ? "PELA ORDENADA DO INÍCIO: A OBRA NÃO FECHA" : "INFORMADA")) + "). BOTA-FORA " + k(L.botaFora, 2) + " m³, EMPRÉSTIMO " + k(L.emprestimo, 2) + " m³.", H.nota);
var W = I.x + 4 + 206 + 24, X = M + 4, Y = I.w - (206 + 24) - 12, Z = Math.min(I.h - (X - I.y) - 24, 280);
var _ = L.ordenadas, $ = _[0].s, aa = _[_.length - 1].s, ba = Infinity, ca = -Infinity;
_.forEach(function (ga) { if (ga.y < ba) ba = ga.y; if (ga.y > ca) ca = ga.y; }); ba = Math.min(ba, L.linha); ca = Math.max(ca, L.linha);
L.trechos.forEach(function (ga) { ba = Math.min(ba, ga.nivel); ca = Math.max(ca, ga.nivel); });
var da = Math.max(ca - ba, 1e-6), ea = 14, fa = Z - 16;
function GX(ga) { return W + ea + (ga - $) / Math.max(aa - $, 1e-6) * (Y - ea - 4); } function GY(ga) { return X + 6 + fa - (ga - ba) / da * fa; }
D.ret(W, X, Y, Z, "MET-TABELA");
D.texto(W + 2, X + H.nota * 1.4, "DIAGRAMA DE BRÜCKNER (ORDENADA ACUMULADA, m³ DE CORTE EQUIVALENTE × ESTAÇÃO, m)", H.nota, { peso: 0.2 });
L.trechos.forEach(function (ga) {
var ha = [[GX(ga.s0), GY(ga.nivel)]];
_.forEach(function (ia) { if (ia.s > ga.s0 + 1e-9 && ia.s < ga.s1 - 1e-9) ha.push([GX(ia.s), GY(ia.y)]); });
ha.push([GX(ga.s1), GY(ga.nivel)]);
D.add('<polygon points="' + ha.map(function (ia) { return i(ia[0]) + "," + i(ia[1]); }).join(" ") + '" fill="' + (ga.sentido === "avante" ? o : p) + '" stroke="none"/>');
});
D.linha(GX($), GY(L.linha), GX(aa), GY(L.linha), "MET-EIXO");
L.trechos.forEach(function (ga) { if (Math.abs(ga.nivel - L.linha) > 1e-6) D.linha(GX(ga.s0), GY(ga.nivel), GX(ga.s1), GY(ga.nivel), "MET-EIXO"); });
D.poli(_.map(function (ga) { return [GX(ga.s), GY(ga.y)]; }), "MET-PRINCIPAL", false);
D.texto(GX(aa), GY(L.linha) - 1.2, "LINHA DE COMPENSAÇÃO", H.nota * 0.9, { al: "D" });
D.texto(W + ea, X + Z - 3, "ESTAÇÕES " + k($, 1) + " A " + k(aa, 1) + " m", H.nota * 0.9);
D.texto(W + 2, GY(ca), k(ca, 0), H.nota * 0.85, { meio: true }); D.texto(W + 2, GY(ba), k(ba, 0), H.nota * 0.85, { meio: true });
} else if (K) {
D.texto(I.x + 4, M + H.quadro * 0.76, "ZONAS DE CORTE E DE ATERRO (CENTROS DE MASSA)", H.quadro, { peso: 0.28 });
}
return { escala: "—" };
}
function z(C, D) {
var E = C.est, F = C.rt && C.rt.talude ? C.rt.talude : (E.talude || {}), G = F, H = [];
f(E.pendencias).forEach(function (K) { H.push({ t: K, cor: n }); });
if (E.fh == null && !f(E.pendencias).some(function (K) { return /Fh/.test(K); })) H.push({ t: "Fh não informado: usado 1,000 — informar com fonte.", cor: n });
f(E.avisos).forEach(function (K) { H.push({ t: K, cor: n }); });
var I = [];
f(D && D.terrenos).forEach(function (K) {
if (!K || !K.fonte) return;
I.push("Terreno: " + K.fonte + (K.licenca ? " — licença " + K.licenca : "") + (K.atribuicao ? ". " + K.atribuicao : "") + (K.vegCorrigida ? ". Sob mata o terreno foi ESTIMADO (copa removida e chão reinterpolado)." : "") + (K.aviso ? " Relevo de satélite: serve para estudo." : ""));
if (K.naoComercial && K.avisoLicenca) H.push({ t: K.avisoLicenca + ".", cor: n });
});
var J = [
{ titulo: "NOTAS GERAIS", numerar: true, itens: [
"Volumes calculados de forma exata sobre a triangulação do terreno (prismas), sem grade nem amostragem; talude em faixas planas (cordas nos cantos convexos).",
"Inclinações do talude (premissa do projetista, a confirmar com a geotecnia): corte " + k(G.corteH != null ? G.corteH : F.corteH, 2) + " H:V; aterro " + k(G.aterroH != null ? G.aterroH : F.aterroH, 2) + " H:V" + (G.bAlturaH > 0 ? "; banqueta de " + k(G.bLargura, 2) + " m a cada " + k(G.bAlturaH, 2) + " m de desnível." : "; sem banqueta."),
"Cota vermelha = cota de projeto - cota do terreno: positiva = aterro, negativa = corte.",
"Seções perpendiculares ao eixo (lado mais longo da plataforma). O volume pelas médias das áreas difere do exato nos leques dos cantos e nas pontas; vale o volume exato (ver memorial).",
"Todas as cotas e dimensões em metros." ].concat(I) },
{ titulo: "PENDÊNCIAS", numerar: false, itens: H.length ? H : ["Sem pendências registradas."] }
];
return J;
}
function A(C, D) {
D = D || {};
var E = [], F = c(), G = d(), H = e(), I = b("InfTerraplenagem", "./infterraplenagem.js");
if (!F || !G || !G.carimboRA || !H || !I) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js), do terreno ou da terraplenagem não carregado."] };
if (!C || !C.est || !C.rt || !C.rt._m || !C.S || !C.S.ok) return { ok: false, folhas: [], avisos: ["Sem plataforma com talude calculado: não há pranchas de terraplenagem."] };
var J = C.sf || I.superficieFinal(C.S, C.rt);
if (!J) E.push("A superfície final não pôde ser montada (os taludes se cruzam?): a planta sai só com o terreno existente.");
var K = C.rt._m, L = [Infinity, Infinity, -Infinity, -Infinity];
K.P.concat(f(C.rt.pe)).forEach(function (fa) { if (fa[0] < L[0]) L[0] = fa[0]; if (fa[1] < L[1]) L[1] = fa[1]; if (fa[0] > L[2]) L[2] = fa[0]; if (fa[1] > L[3]) L[3] = fa[1]; });
var M = Math.max(8, Math.max(L[2] - L[0], L[3] - L[1]) * 0.12), N = [L[0] - M, L[1] - M, L[2] + M, L[3] + M];
var O = J ? u(C.S, J, N) : null;
var P = "A1", Q = G.geometria(P, "paisagem", "RA"), R = F.estilo(D.padrao), S = F.Desenho;
var T = [{ id: "planta", titulo: "PLANTA DE TERRAPLENAGEM", fn: v }];
var U = { d: C, E: R, geo: Q, opcoes: D, sf: J, mesh: O && O.ok ? O : null };
if (C.secoes && C.secoes.ok) {
x(U).forEach(function (fa) { T.push(fa); });
var V = C.secoes.secoes.filter(function (fa) { return !(fa.perfil && fa.perfil.length > 1); }).length;
if (V) E.push(V + " seção(ões) de ponta ficam sobre a linha do pé do talude (sem terreno nem projeto a desenhar, áreas zero): constam na tabela das seções, não nas pranchas.");
} else E.push("Sem seções calculadas: as pranchas de seções não saem.");
T.push({ id: "quadros", titulo: "QUADROS DE VOLUMES E DIAGRAMA DE BRÜCKNER", fn: y });
var W = g(D.codigo).trim() || "TERRA", X = (g(D.revisao).trim() || "R00").toUpperCase(), Y = g(D.data).trim() || m(), Z = X.replace(/^R/i, "") || "00";
var _ = D.empresa, $ = _ && typeof _ === "object" ? _ : null, aa = T.length, ba = z(C, D);
var ca = [];
T.forEach(function (fa, ga) {
var ha = new S(R, null), ia = { D: ha, E: R, geo: Q, d: C, opcoes: D, sf: J, mesh: U.mesh }, ja = {};
try { ja = fa.fn(ia) || {}; } catch (ka) { E.push("Folha " + l(ga + 1) + " (" + fa.titulo + "): " + (ka && ka.message ? ka.message : ka)); ha.texto(Q.area.x + 10, Q.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (ka && ka.message ? ka.message : ka), 3, { cor: n }); }
ca.push({ def: fa, D: ha, escala: ja.escala || "INDICADA", rotulo: l(ga + 1) });
});
var da = G.normalizar({ id: "terraplenagem", nome: "Terraplenagem - projeto", formato: P, orientacao: "paisagem", origem: "terraplenagem",
carimbo: { modelo: "RA", empresa: $ ? "" : g(_), responsavel: g(D.responsavel), registro: g(D.registro), titulo: g(D.tituloProfissional), obra: g(D.obra), proprietario: g(D.proprietario),
contratante: g(D.contratante), local: g(D.local), codigo: W, data: Y, revisoes: [[Z, g(D.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO DE TERRAPLENAGEM", Y]] },
folhas: ca.map(function (fa, ga) { return { id: fa.def.id, n: ga + 1, conteudo: fa.def.titulo, escala: fa.escala, numero: W + " " + X }; }) });
var ea = [];
ca.forEach(function (fa, ga) {
var ha = new S(R, null), ia = da.folhas[ga], ja = Q.papel.w, ka = Q.papel.h, la = Q.moldura;
ha.ret(la.x, la.y, la.w, la.h, "MET-MOLDURA");
if (!F.colunaNotas(ha, Q, ba) && ga === 0) E.push("As notas não cabem na coluna da direita com a letra mínima do padrão: conferir.");
F.carimbo(ha, da, ia, Q, $, D.logo || null, fa.rotulo + "/" + l(aa));
var ma = W + "-TER-" + fa.rotulo;
var na = '<svg xmlns="http://www.w3.org/2000/svg" width="' + i(ja) + 'mm" height="' + i(ka) + 'mm" viewBox="0 0 ' + i(ja) + " " + i(ka) + '" font-family="' + F.FONTE + '" data-folha="' + fa.def.id + '" data-numero="' + j(ma) + '">' +
"<title>" + j(ma + " - " + fa.def.titulo + " - " + X) + "</title>" + '<rect x="0" y="0" width="' + i(ja) + '" height="' + i(ka) + '" fill="#fff"/>' + '<g data-corpo="1">' + fa.D.svg() + "</g>" + ha.svg() + "</svg>";
ea.push({ id: fa.def.id, rotulo: fa.rotulo, numero: ma, titulo: fa.def.titulo, formato: P, escala: fa.escala, svg: na, caixas: fa.D.tb.concat(ha.tb), area: Q.area });
});
ea.forEach(function (fa) { if (/NaN|undefined/.test(fa.svg)) E.push("Folha " + fa.numero + ": há valor inválido (NaN/undefined) no desenho."); });
return { ok: true, folhas: ea, avisos: E };
}
var B = { gerar: A, recortar: t, polCorteAterro: w };
a.InfTerraPranchas = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
