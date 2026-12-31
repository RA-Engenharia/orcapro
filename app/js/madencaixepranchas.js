/*RA:a93b0de6e05d4a47d9f84eac40b4599b:5c522df491bd794e235adae3a290f260*/
(function (a) {
"use strict";
function b(w, x) { if (a[w]) return a[w]; if (typeof require === "function") { try { return require(x); } catch (y) { } } return null; }
var c = b("MadEncaixe", "./madencaixe.js"), d = b("MadEncaixeTip", "./madencaixetip.js"), e = c && c.v;
function f(w, x) { return (x == null ? Number(w).toFixed(2) : Number(w).toFixed(x)).replace(".", ","); }
function g(w) { return Array.isArray(w) ? w : []; }
function h(w) {
var x = w.slice().sort(function (C, D) { return C[0] - D[0] || C[1] - D[1]; }), y = [], z;
function A(C, D, E) { return (D[0] - C[0]) * (E[1] - C[1]) - (D[1] - C[1]) * (E[0] - C[0]); }
for (z = 0; z < x.length; z++) { while (y.length >= 2 && A(y[y.length - 2], y[y.length - 1], x[z]) <= 1e-12) y.pop(); y.push(x[z]); }
var B = y.length + 1; for (z = x.length - 2; z >= 0; z--) { while (y.length >= B && A(y[y.length - 2], y[y.length - 1], x[z]) <= 1e-12) y.pop(); y.push(x[z]); }
y.pop(); return y;
}
function i(w, x, y) {
var z = c.solidoDe(w), A = w.ex;
if (x === 0) { var B = c.extensaoAxial(w)[0] + y; return c.cortar(z, A, e.dot(A, w.p0) + B); }
var C = c.extensaoAxial(w)[1] - y; return c.cortar(z, e.mul(A, -1), -(e.dot(A, w.p0) + C));
}
function j(w, x, y) {
return c.vertices(w).map(function (z) { var A = e.sub(z, x.p0); return [e.dot(A, x.ex), y === "elev" ? e.dot(A, x.ey) : e.dot(A, x.ez)]; });
}
function k(w, x, y, z, A, B, C) {
var D = e.un(z === 0 ? [-1, 1, 1] : [1, 1, 1]), E = e.un(e.cruz([0, 1, 0], D)), F = e.cruz(D, E), G = [], H = [1e9, 1e9], I = [-1e9, -1e9];
c.prep(x);
function J(N) { var O = e.sub(N, y.p0); return [e.dot(O, y.ex), e.dot(O, y.ey), e.dot(O, y.ez)]; }
x.f.forEach(function (N) {
var O = [e.dot(N.n, y.ex), e.dot(N.n, y.ey), e.dot(N.n, y.ez)]; if (e.dot(O, D) <= 1e-6) return;
var P = N.p.map(function (R) { var S = J(R); return [e.dot(S, E), e.dot(S, F)]; }), Q = N.p.reduce(function (R, S) { return R + e.dot(J(S), D); }, 0) / N.p.length;
P.forEach(function (R) { H[0] = Math.min(H[0], R[0]); H[1] = Math.min(H[1], R[1]); I[0] = Math.max(I[0], R[0]); I[1] = Math.max(I[1], R[1]); });
G.push({ pts: P, dep: Q });
});
var K = C / Math.max(I[0] - H[0], I[1] - H[1], 1e-6), L = A - (I[0] + H[0]) / 2 * K, M = B + (I[1] + H[1]) / 2 * K;
G.sort(function (N, O) { return N.dep - O.dep; }).forEach(function (N) { w.poli(N.pts.map(function (O) { return [L + O[0] * K, M - O[1] * K]; }), "MAD-PECA", true); });
}
function l(w, x, y, z, A, B, C, D) {
var E = w.E.T, F = Math.max(E.nota, 2.5), G = c.fichaPeca(D), H = G.medidas, I = Math.min((A - 16) / (H.bruto * 1000 + 1e-9), 0.04);
w.ret(y, z, A, B, "MAD-FINA");
w.texto(y + 3, z + 6, C.marca + "   MLC " + C.secao + " cm   " + C.qtd + " peça" + (C.qtd > 1 ? "s" : ""), F * 1.3, { peso: 0.07 });
w.texto(y + 3, z + 11.2, "bruto " + C.bruto_mm + " · eixo " + C.eixo_mm + " · face cima " + Math.round(C.faces_mm.topo * 1000) + " · baixo " + Math.round(C.faces_mm.fundo * 1000) + " mm   (nas pontas: cima = elevação, baixo = planta)", F);
var J = c.solidoDe(D), K = h(j(J, D, "elev")), L = H.s0, M = z + 22, N = Math.max(2, D.h * 1000 * I);
w.poli(K.map(function (V) { return [y + 8 + (V[0] - L) * 1000 * I, M - V[1] * 1000 * I]; }), "MAD-PECA", true);
w.linha(y + 8, M + N / 2 + 3, y + 8 + H.bruto * 1000 * I, M + N / 2 + 3, "MAD-EIXO");
w.texto(y + A / 2, M + N / 2 + 7.4, "comprimento bruto " + C.bruto_mm + " mm (1:" + Math.round(1 / I) + ")", F, { al: "C" });
var O = Math.min(0.22, H.bruto * 0.45), P = Math.max(z + 42, M + N / 2 + 12), Q = (A - 9) / 2, R = Math.min(0.24, (Q * 0.60) / (O * 1000)), S = Math.max(D.h, 0.001) * 1000 * R, T = Math.max(D.b || D.d || 0.01, 0.001) * 1000 * R;
[0, 1].forEach(function (V) {
var W = i(D, V, O), X = y + 3 + V * (Q + 3), Y = G.pontas[V];
w.texto(X, P + 3, "PONTA " + (V === 0 ? "A" : "B") + " - " + Y.corte.toUpperCase(), F * 1.1, { peso: 0.05 });
if (!W) return;
var Z = c.extensaoAxial(D), _ = V === 0 ? Z[0] : Z[1] - O;
var $ = h(j(W, D, "elev")), aa = h(j(W, D, "planta")), ba = P + 11 + S / 2, ca = ba + S / 2 + 14 + T / 2;
function da(na) { return X + 2 + (na - _) * 1000 * R; }
w.poli($.map(function (na) { return [da(na[0]), ba - na[1] * 1000 * R]; }), "MAD-PECA", true);
w.poli(aa.map(function (na) { return [da(na[0]), ca - na[1] * 1000 * R]; }), "MAD-PECA", true);
var ea = g(D.fixa).filter(function (na) { return na.ponta === V; })[0] || { pos: [] }, fa = D.fins[V].planos.filter(function (na) { return na.contra; })[0];
var ga = fa ? e.dot(fa.n, D.ex) : 1, ha = fa && Math.abs(ga) > 1e-6 ? (fa.d - e.dot(fa.n, D.p0)) / ga : (V === 0 ? H.s0 : H.s1), ia = {};
ea.pos.forEach(function (na) {
var oa = V === 0 ? ha + na.s : ha - na.s, pa = da(oa), qa = ba - na.y * 1000 * R;
w.circ(pa, qa, Math.max(0.6, na.d * 1000 * R / 2), "MAD-FERRAGEM");
var ra = Math.round(na.s * 1000); if (!ia[ra] && Object.keys(ia).length < 2) { ia[ra] = 1; w.cota(da(ha), ba + S / 2 + 1, pa, ba + S / 2 + 1, 4.5 + 4.6 * Object.keys(ia).length, String(ra), { h: 2.5 }); }
});
k(w, W, D, V, X + Q - 18, P + 16, 30);
var ja = ca + T / 2 + 5 + 3.2 * Math.min(3, Object.keys(ia).length);
var ka = Math.max(1, Y.planos.length), la = z + B - 7.2 - (ka - 1) * 3.0, ma = 3.9;
if (!(x && x.res && x.res.tipologia === "T3TU")) { } else if (ja > la) { ja = la; ma = 3.0; } else if (ja + (ka - 1) * 3.9 > z + B - 7.2) ma = Math.max(3.0, (z + B - 7.2 - ja) / Math.max(1, ka - 1));
Y.planos.forEach(function (na, oa) { w.texto(X, ja + oa * ma, (na.tipo === "folga" ? "folga " + f(na.folga_mm, 0) : "contato") + " " + (na.contra || "-") + ": pl " + f(Math.abs(na.planta), 1) + " el " + f(Math.abs(na.elevacao), 1) + " bis " + f(na.bisel, 1), F); });
if (!Y.planos.length) w.texto(X, ja, "esquadro (90 graus) ou ponta livre", F);
});
var U = g(D.fixa).reduce(function (V, W) { return V + W.n; }, 0);
w.texto(y + 3, z + B - 2.2, (U ? U + " pinos inox por peça, chapa 8 mm. " : "") + "ids: " + C.ids.slice(0, 4).join(" ") + (C.ids.length > 4 ? " ..." : ""), F);
}
function m(w, x, y) {
var z = w, A, B = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
for (A = 0; A < 3 && z; A++) { z = c.cortar(z, B[A], x[A] + y); if (z) z = c.cortar(z, e.mul(B[A], -1), -(x[A] - y)); }
return z;
}
function n(w, x, y, z, A, B, C, D, E) {
var F = w.E.T, G = F.nota, H = C.R || 0.4, I = Math.min((A - 6) / (2 * H * 1000), (B - 30) / (2 * H * 1000)), J = C.ids.map(function (O) { return D.pecas.filter(function (P) { return P.id === O; })[0]; }).filter(Boolean);
w.ret(y, z, A, B, "MAD-FINA"); w.texto(y + 2, z + 4.2, C.cod + " — " + C.titulo, G * 1.1, { peso: 0.06 });
var K = [["planta", function (O) { return [O[0], O[1]]; }, 1, "PLANTA"], [C.vista || "lateral", C.vista === "frente" ? function (O) { return [O[0], -O[2]]; } : function (O) { return [O[1], -O[2]]; }, 1, C.vista === "frente" ? "ELEVAÇÃO (X–altura)" : "CORTE (Z–altura)"]];
var L = []; C.txt.concat(["Peças desenhadas: " + C.ids.join(" ") + " (linha grossa: espigão, cumeeira, tirantes)"]).forEach(function (O) { var P = String(O).split(" "), Q = ""; P.forEach(function (R) { if ((Q + " " + R).length > 88) { L.push(Q); Q = R; } else Q = Q ? Q + " " + R : R; }); if (Q) L.push(Q); });
var M = (B - 14 - 3.4 * L.length) / 2; I = Math.min((A - 6) / (2 * H * 1000), M * 0.92 / (2 * H * 1000));
K.forEach(function (O, P) {
var Q = y + A / 2, R = z + 8 + P * (M + 2) + M / 2;
w.texto(y + 2, R - M / 2 + 2, O[3], G * 0.8);
J.forEach(function (S, T) {
var U = m(c.solidoDe(S), C.centro, H); if (!U) return;
var V = c.vertices(U).map(function (W) { var X = O[1](W), Y = O[1](C.centro); return [Q + (X[0] - Y[0]) * 1000 * I, R + (X[1] - Y[1]) * 1000 * I]; });
w.poli(h(V), S.g === "E" || S.g === "CM" || S.g === "BI" || S.g === "MI" ? "MAD-PRINCIPAL" : (S.aco ? "MAD-FERRAGEM" : "MAD-PECA"), true);
});
});
var N = z + B - 3 - 3.4 * L.length;
L.forEach(function (O, P) { w.texto(y + 2, N + P * 3.4, O, G); });
}
function o(w) {
var x = w.info, y = function (M) { return w.pecas.filter(function (N) { return N.id === M; })[0]; }, z = [], A = function (M, N) { var O = y(M); if (!O) return null; var P = c.solidoDe(O), Q = O.fins[N].planos[0]; if (!Q) return null; var R = c.faceNoPlano(O, Q); if (!R) return null; var S = [0, 0, 0]; R.p.forEach(function (T) { S = e.add(S, T); }); return e.mul(S, 1 / R.p.length); };
var B = A("TF2", 1), C = y("E3") && A("E3", 1), D = y("BSF0") && y("FR1") && [y("BSF0").noCalc0[0], 0, y("FR1").p0[2] + 0.1];
function E(M, N) { var O = y(M); if (!O) return "—"; var P = c.fichaPeca(O).pontas[N], Q = P.planos[0]; return Q ? P.corte + ": planta " + f(Math.abs(Q.planta), 1) + "°, elevação " + f(Math.abs(Q.elevacao), 1) + "°, bisel " + f(Q.bisel, 1) + "°" : "esquadro"; }
if (B && y("E1")) z.push({ cod: "N1", titulo: "TERÇA ENCOSTADA NO ESPIGÃO (contato, folga 0)", ids: ["TF2", "E1", "TF1", "BSF0"], centro: B, vista: "frente", R: 0.45, txt: ["Terça TF2: " + E("TF2", 1), "Plano de corte = face lateral VERTICAL do espigão; a seção da terça está no plano da água.", "Terça EMBUTIDA no plano do banzo (eixo no eixo, e = 0): interrompida na tesoura, encostada na face do banzo (estribo) e emendada por chapa passante em fenda."] });
if (C) z.push({ cod: "N2", titulo: "ESPIGÃO NA PONTA DA CUMEEIRA (folga 10 mm, só chapa e pinos)", ids: ["E3", "E4", "BSF1", "MSE", "CM", "BSB1"], centro: C, vista: "frente", R: 0.5, txt: ["Espigão E3: " + E("E3", 1), "A ponta chega a 10 mm das faces do banzo, da meia-tesoura e da cumeeira (decisão do RT mantida).", "Carga: chapa interna t = 8 mm + pinos inox (LIG-E3b)."] });
if (D) z.push({ cod: "N3", titulo: "CALCANHAR DA TESOURA — BANZO E TIRANTE SOBRE O FRECHAL", ids: ["BSF0", "BI0", "FR1", "P2", "FR3"], centro: D, vista: "lateral", R: 0.55, txt: ["Banzo BSF0 (rebaixo/boca de pássaro no frechal): " + E("BSF0", 0), "Tirante BI0 assenta sobre o frechal (face contra face); frechal sobre o pilar.", "Frechal desce dFR = " + f(w.info.dFR * 100, 1) + " cm do eixo de cálculo (declarado)."] });
var F = y("PDF3_0") && y("CM"); if (F) z.push({ cod: "N4", titulo: "ÁPICE — CUMEEIRA ENTRE OS BANZOS, MONTANTE NO CENTRO", ids: ["BSF0", "BSB0", "CM", "PDF3_0"], centro: [y("BSF0").noCalc1[0], y("BSF0").noCalc1[1], y("BSF0").noCalc1[2] + 0.1], vista: "lateral", R: 0.45, txt: ["Banzo BSF0 na cumeeira: " + E("BSF0", 1), "Os banzos encostam nas faces laterais da cumeeira (contato); topo da cumeeira sob o plano das terças.", "Altura de contato banzo × cumeeira: " + f(w.info.assentoCM * 100, 1) + " cm."] });
var G = y("E1"); if (G && G.canto) z.push({ cod: "N5", titulo: "ESPIGÃO NO CRUZAMENTO DOS FRECHAIS (BICO DE PÁSSARO RASO + CHAPA ÚNICA)", ids: ["E1", "FR1", "FR3", "P1"], centro: [G.canto[0], G.canto[1], G.noCalc0[2] - 0.0], vista: "frente", R: 0.45, txt: ["Espigão assentado no cruzamento dos frechais (sem sela-calço); frechais em esquadria no canto.", "Frechal em esquadria 45°: " + E("FR1", 0), "e_v (eixo do espigão ao eixo do frechal) = " + f((w.info.dFR + w.info.evE) * 100, 1) + " cm: momento H·e_v na chapa única sela+cinta."] });
var H = y("TF2a"), I = y("TF2b"); if (H && I && H.noCalc1) z.push({ cod: "N7", titulo: "EMENDA PASSANTE E ESTRIBO DA TERÇA NO BANZO (terça BIAPOIADA)", ids: ["TF2a", "TF2b", "BSF0"], centro: H.noCalc1, vista: "frente", R: 0.45, txt: ["Terça biapoiada entre tesouras, no plano do banzo (eixo no eixo): estribo/cantoneira na face do banzo leva o cortante V.", "Emenda passante: chapa interna 8 mm em fenda de 10 mm atravessando o banzo, 8 pinos Ø12: transmite só a força AXIAL (tirante do arco do espigão); NÃO é emenda rígida.", "Fenda do banzo: b_liq = b - 10 mm na seção líquida (verificada)."] });
var J = w.info && y("DGF2_0") ? "DGF2_0" : null; if (J) { var K = y(J), L = K.noCalc1; z.push({ cod: "N6", titulo: "DIAGONAL DA TESOURA NO BANZO" + (w.cfg && /howe|fink/.test(String(x.tesouraTipo)) ? " (folga 10 mm)" : " (contato)"), ids: [J, "PDF2_0", "BSF0", "BI0"], centro: [L[0], L[1], L[2]], vista: "lateral", R: 0.45, txt: ["Diagonal " + J + " ponta A: " + E(J, 0), "Diagonal " + J + " ponta B: " + E(J, 1)] }); }
return z;
}
var p = 9;
function q(w) {
if (w._fichas) return w._fichas;
var x = d.resolvidoT3(w.res), y = x.pecas.filter(function (B) { return !B.aco; }), z = c.listaCorte(y), A = {}; x.pecas.forEach(function (B) { A[B.id] = B; });
if (!x.fix) x.fix = d.fixadoresT3(x, w.res.ligacoesT3 && w.res.ligacoesT3.ligacoes);
w._fichas = { R: x, LC: z, porId: A }; return w._fichas;
}
function r(w) {
return function (x) {
var y = x.D, z = x.geo.area, A = q(x), B = 3, C = 3, D = 9, E = (z.w - 2) / B - 1, F = (z.h - 2) / C - 1, G = w * D, H, I;
for (I = 0; I < D && G + I < A.LC.length; I++) { H = A.LC[G + I]; l(y, x, z.x + 1 + (I % B) * (E + 1), z.y + 1 + Math.floor(I / B) * (F + 1), E, F, H, A.porId[H.ids[0]]); }
return { escala: "1:5 (pontas) e ajustada (peça)" };
};
}
function s(w) {
var x = w.D, y = w.geo.area, z = q(w), A = x.E.T, B = z.LC.map(function (G) {
function H(I) { var J = I.planos[0]; return J ? I.corte + " " + f(Math.abs(J.planta), 1) + "/" + f(Math.abs(J.elevacao), 1) + "/" + f(J.bisel, 1) : I.corte; }
return [G.marca, G.secao, String(G.bruto_mm), String(Math.round(G.faces_mm.topo * 1000)), String(Math.round(G.faces_mm.fundo * 1000)), H(G.pontaA), H(G.pontaB), String(G.qtd)];
});
x.texto(y.x + 2, y.y + 5, "LISTA DE CORTE — peça, seção, comprimento bruto (ponta longa a ponta longa), faces de cima e de baixo, corte das duas pontas (planta / elevação / bisel real, em graus) e quantidade", A.nota * 1.1, { peso: 0.06 });
var C = 2, D = Math.ceil(B.length / C), E = (y.w - 6) / C;
for (var F = 0; F < C; F++) x.tabela(y.x + 2 + F * (E + 2), y.y + 10, [{ t: "MARCA" }, { t: "SEÇÃO cm" }, { t: "BRUTO mm" }, { t: "CIMA mm" }, { t: "BAIXO mm" }, { t: "PONTA A (pl/el/bisel)" }, { t: "PONTA B (pl/el/bisel)" }, { t: "QTD" }], B.slice(F * D, (F + 1) * D), { fs: A.tabela });
return { escala: "S/ESC." };
}
function t(w) {
var x = w.D, y = w.geo.area, z = q(w), A = o(z.R), B = 3, C = 3, D = (y.w - 2) / B - 1, E = (y.h - 2) / C - 1;
A.slice(0, B * C).forEach(function (F, G) { n(x, w, y.x + 1 + (G % B) * (D + 1), y.y + 1 + Math.floor(G / B) * (E + 1), D, E, F, z.R); });
return { escala: "1:" + Math.round(1 / Math.min((D - 6) / 900, 0.5) / 1) };
}
function u(w, x) {
var y = q({ res: w }), z = Math.max(1, Math.ceil(y.LC.length / p)), A = [], B;
function C(D) { return "E" + (D < 10 ? "0" : "") + D; }
for (B = 0; B < z; B++) A.push([C(x + B), "fichas" + (B + 1), r(B), null, "FICHAS DE CORTE DE CARPINTARIA " + (B + 1) + "/" + z + " - ÂNGULOS DE CADA PONTA, FACES E FUROS"]);
A.push([C(x + z), "lista-corte", s, null, "LISTA DE CORTE"]);
A.push([C(x + z + 1), "nos-montados", t, null, "NÓS MONTADOS - CORTES, CONTATOS, FOLGAS E FIXADORES"]);
return A;
}
var v = { defs: u, ficha: l, noMontado: n, nosT3: o };
if (typeof module !== "undefined" && module.exports) module.exports = v; else a.MadEncaixePranchas = v;
})(typeof window !== "undefined" ? window : this);
