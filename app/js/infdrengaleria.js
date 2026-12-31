/*RA:78af9cbeb8265197957d0d30921deadc:5b43a862f08dd397b86743ded0597777*/
(function (a) {
"use strict";
var b = 9.80665;
function c(z) { return typeof z === "number" && isFinite(z); }
function d(z, A) { if (z == null || z === "") return A; var B = Number(z); return isFinite(B) ? B : A; }
function e(z) { return Array.isArray(z) ? z : []; }
function f() { return a.InfEsgoto || (typeof require === "function" ? require("./infesgoto.js") : null); }
function g() { return a.InfDren || (typeof require === "function" ? require("./infdren.js") : null); }
function h() { return a.InfDrenTabelas || (typeof require === "function" ? require("./infdrentabelas.js") : null); }
function i(z) { return String(z.forma) === "retangular" ? { forma: "retangular", B: d(z.B, 0), H: d(z.H, 0), alt: d(z.H, 0) } : { forma: "circular", D: d(z.diam, 0) / 1000, alt: d(z.diam, 0) / 1000 }; }
function j(z, A) {
if (z.forma === "retangular") {
var B = A >= z.H; A = Math.max(0, Math.min(z.H, A)); var C = z.B * A, D = B ? 2 * z.B + 2 * z.H : z.B + 2 * A; return { y: A, yD: z.H > 0 ? A / z.H : 0, A: C, P: D, R: D > 0 ? C / D : 0, T: z.B }; }
var E = f().geo(z.D, A / z.D); return E;
}
function k(z, A, B, C) { var D = j(z, C); return D.A > 0 ? D.A * Math.pow(D.R, 2 / 3) * Math.sqrt(B) / A : 0; }
function l(z) { return z.forma === "retangular" ? z.H * (d(z.yDmax, NaN) > 0 && d(z.yDmax, NaN) < 1 ? d(z.yDmax, 0.85) : h().dados.criterioGaleria.yDmax.valor) : f().YD_QMAX * z.D; }
function m(z, A, B, C) {
var D = l(z), E = k(z, A, B, D), F = k(z, A, B, z.alt), G, H, I = false;
if (!(C > 0)) { G = 0; }
else if (C > E * (1 + 1e-12)) { G = z.alt; I = true; }
else { var J = 0, K = D, L; for (L = 0; L < 200; L++) { var M = (J + K) / 2; if (k(z, A, B, M) < C) J = M; else K = M; } G = (J + K) / 2; }
H = j(z, G);
var N = H.A > 0 ? C / H.A : 0;
return { Q: C, y: H.y, yD: z.alt > 0 ? H.y / z.alt : 0, A: H.A, Rh: H.R, T: H.T, V: N, Fr: H.T > 0 && H.A > 0 ? N / Math.sqrt(b * H.A / H.T) : null, sobrecarga: I, Qplena: F, Qmax: E };
}
function n(z, A, B, C) { var D = j(z, C * z.alt); if (!(D.A > 0)) return null; var E = B * A / (D.A * Math.pow(D.R, 2 / 3)); return E * E; }
function o(z, A, B, C) {
if (z(B) >= A) return B; if (!(z(C) >= A)) return null;
var D = B, E = C, F; for (F = 0; F < 200; F++) { var G = (D + E) / 2; if (z(G) < A) D = G; else E = G; } return E;
}
function p(z, A, B) { var C = j(z, z.alt), D = B * A / (C.A * Math.pow(C.R, 2 / 3)); return D * D; }
function q() {
var z = h().dados.criterioGaleria;
return { velMax: z.velMax.valor, velMin: z.velMin.valor, yDmin: z.yDmin.valor, yDmax: z.yDmax.valor, diamMin: z.diamMin.valor, recobMin: z.recobMin.valor, tcMin: z.tcMin.valor, fonte: "DNIT IPR-724 (2006) 6.5, p. 297-301 (criterios da galeria urbana)" };
}
function r(z) {
var A = [], B = e(z && z.nos), C = e(z && z.trechos), D = {}, E = {}, F = {}, G = {};
if (!B.length) A.push("Galeria sem PVs."); if (!C.length) A.push("Galeria sem trechos.");
B.forEach(function (O, P) { var Q = String(O.id); if (D[Q] != null) A.push("PV repetido: " + Q); D[Q] = P; F[Q] = []; });
C.forEach(function (O) {
var P = String(O.id); if (G[P]) A.push("Trecho repetido: " + P); G[P] = 1;
if (D[String(O.de)] == null || D[String(O.para)] == null) { A.push("Trecho " + P + " liga PV inexistente."); return; }
if (String(O.de) === String(O.para)) { A.push("Trecho " + P + " liga o PV a ele mesmo."); return; }
if (E[String(O.de)]) A.push("PV " + O.de + " tem dois trechos de saida: a galeria e ramificada."); else E[String(O.de)] = P;
F[String(O.para)].push(P);
var Q = i(O);
if (Q.forma === "retangular" ? !(Q.B > 0 && Q.H > 0) : !(Q.D > 0)) A.push("Trecho " + P + " sem dimensao da secao.");
if (!(d(O.n, 0) > 0)) A.push("Trecho " + P + " sem Manning n (informar com a fonte: IPR-724 Tabela 50 / HEC-22 Tabela 4.4).");
if (!(d(O.decl, 0) > 0)) A.push("Trecho " + P + " sem declividade (use o dimensionamento assistido ou informe).");
});
B.forEach(function (O) { if (!c(d(O.cota, NaN))) A.push("PV " + O.id + " sem cota."); if (!c(d(O.x, NaN)) || !c(d(O.z, NaN))) A.push("PV " + O.id + " sem posicao."); });
var H = {}, I = [], J = [], K = {}; C.forEach(function (O) { K[String(O.id)] = O; });
B.forEach(function (O) { H[String(O.id)] = F[String(O.id)].length; if (H[String(O.id)] === 0) J.push(String(O.id)); });
while (J.length) { var L = J.shift(); I.push(L); var M = E[L]; if (M) { var N = String(K[M].para); H[N]--; if (H[N] === 0) J.push(N); } }
if (I.length !== B.length && !A.length) A.push("A galeria tem laco (ciclo): por gravidade ela e uma arvore.");
return { ok: A.length === 0, erros: A, ix: D, saida: E, entra: F, ordem: I, porId: K };
}
function s(z, A, B) { var C = d(z.comp, NaN); if (c(C) && C > 0) return C; var D = B.x - A.x, E = B.z - A.z; return Math.sqrt(D * D + E * E); }
function t(z) {
var A = r(z); if (!A.ok) return { ok: false, motivo: A.erros[0], erros: A.erros };
var B = z.opcoes || {}, C = z.criterio || {}, D = e(z.nos), E = e(z.trechos), F = [], G = [], H = g();
var I = B.concordancia === "lamina" || B.concordancia === "coroa" || B.concordancia === "geratriz" ? B.concordancia : null;
var J = Math.max(0, d(B.perdaPV, 0)), K = Math.max(0, d(B.espParede, 0)), L = d(B.tcMin, d(C.tcMin, null));
var M = D.some(function (X) { return d(X.areaHa, 0) > 0; });
if (M) F = F.concat(H.pendenciasChuva(z.idf, d(z.Tr, NaN)));
if (M && L == null) F.push("Informar o tempo de concentracao minimo (IPR-724 p. 298 traz 10 min como padrao da planilha; criterioPadrao()).");
["velMax", "velMin", "yDmax", "diamMin", "recobMin"].forEach(function (X) { if (d(C[X], null) == null) F.push("Informar o criterio " + X + " (IPR-724 6.5 ou norma municipal; criterioPadrao())."); });
if (!C.fonte || !String(C.fonte).trim()) F.push("Informar a FONTE dos criterios.");
if (!I) { F.push("Informar a regra de concordancia dos PVs (geratriz inferior, lamina ou geratriz superior): calculo provisorio pela geratriz inferior."); I = "geratriz"; }
var N = !M || H.pendenciasChuva(z.idf, d(z.Tr, NaN)).length === 0;
if (M && !N) return { ok: false, motivo: "Falta a IDF (equacao e fonte) ou o tempo de retorno para a vazao racional.", erros: ["sem IDF/Tr"], pendencias: F };
var O = {}, P = [], Q = {}, R = [], S = {}, T = {};
var U = {};
A.ordem.forEach(function (X) {
var Y = D[A.ix[X]], Z = { ha: d(Y.areaHa, 0), ca: d(Y.areaHa, 0) * d(Y.C, 0), qc: d(Y.qConc, 0) };
var _ = Math.max(L == null ? 0 : L, d(Y.tEntrada, 0));
A.entra[X].forEach(function (oa) { var pa = O[oa]; Z.ha += pa.areaAcum; Z.ca += pa.caAcum; Z.qc += pa.qConcAcum; _ = Math.max(_, U[oa]); });
if (d(Y.areaHa, 0) > 0 && !c(d(Y.C, NaN))) F.push("PV " + X + " tem area de contribuicao sem coeficiente C (HEC-22 Tabela 4.1 / IPR-724 Tabela 39; InfDrenTabelas).");
S[X] = Z; T[X] = _;
var $ = A.saida[X]; if (!$) return;
var aa = A.porId[$], ba = D[A.ix[String(aa.para)]], ca = s(aa, Y, ba), da = i(aa), ea = Number(aa.n), fa = Number(aa.decl);
if (da.forma === "retangular") {
var ga = [["B", da.B], ["H", da.H]].filter(function (oa) { var pa = oa[1] / 0.5; return !(Math.abs(pa - Math.round(pa)) < 1e-6); });
if (ga.length) G.push("Trecho " + $ + ": dimensao interna " + ga.map(function (oa) { return oa[0] + " = " + String(Math.round(oa[1] * 1000) / 1000).replace(".", ",") + " m"; }).join(" e ") + " fora do multiplo de 0,50 m recomendado para a galeria celular pre-moldada (NBR 15396:2018 item 5.1.1; a norma admite aduela de caracteristica especial com projeto de profissional habilitado); valor conferido no texto da norma (exemplar de consulta, nao licenciado a RA; conferir a edicao vigente antes de assinar).");
if (K > 0 && K < 0.15 - 1e-9) G.push("Trecho " + $ + ": parede de " + String(Math.round(K * 1000) / 1000).replace(".", ",") + " m abaixo do minimo de 15 cm das aduelas (NBR 15396:2018 item 5.1.1); valor conferido no texto da norma (exemplar de consulta, nao licenciado a RA; conferir a edicao vigente antes de assinar).");
}
var ha = Z.ca > 0 ? H.intensidade(z.idf, Number(z.Tr), _) : 0, ia = Z.ca * ha / 360;
var ja = B.distribuicao && Z.ha > 0 ? Math.pow(Z.ha, -0.15) : 1;
var ka = ia * ja + Z.qc, la = m(da, ea, fa, ka), ma = la.V > 0 ? ca / la.V / 60 : 0;
U[$] = _ + ma;
var na = { id: $, de: String(aa.de), para: String(aa.para), forma: da.forma, comp: ca, diam: da.alt * 1000, B: da.forma === "retangular" ? da.B : null, n: ea, decl: fa, material: aa.material || "", areaAcum: Z.ha, caAcum: Z.ca, qConcAcum: Z.qc,
tc: _, i: ha, coefDist: ja, tPercurso: ma, tcFim: _ + ma, qRacional: ia * ja, qIni: ka, qFim: ka, qBrutoIni: ka, qBrutoFim: ka, hIni: la, hFim: la, violacoes: [], aviso: [] };
O[$] = na; P.push(na);
});
A.ordem.forEach(function (X) {
var Y = D[A.ix[X]], Z = A.entra[X].map(function (ja) { return O[ja]; }), _ = A.saida[X], $ = _ ? O[_] : null, aa = null, ba = "";
var ca = $ ? $.diam / 1000 : null, da = $ ? $.hFim.y : 0;
if (c(d(Y.cotaFundoSaida, NaN))) { aa = Number(Y.cotaFundoSaida); ba = "fixada"; }
else if (!Z.length) {
if (c(d(Y.profInicial, NaN))) { aa = Y.cota - Number(Y.profInicial); ba = "profundidade informada"; }
else if (d(C.recobMin, null) != null && $) { aa = Y.cota - Number(C.recobMin) - ca - K; ba = "recobrimento minimo"; }
else { F.push("PV " + X + " de cabeceira sem profundidade: informar a profundidade inicial ou o recobrimento minimo."); aa = Y.cota - (ca || 0.4) - 0.9; ba = "PROVISORIO (sem criterio)"; }
} else {
var ea = Z.map(function (ja) { return Q[ja.de].cotaFundoSaida - ja.decl * ja.comp; }), fa = Math.min.apply(null, ea);
if (I === "lamina" && $) { var ga = Math.min.apply(null, Z.map(function (ja, ka) { return ea[ka] + ja.hFim.y; })); fa = Math.min(fa, ga - da); }
else if (I === "coroa" && $) { var ha = Math.min.apply(null, Z.map(function (ja, ka) { return ea[ka] + ja.diam / 1000; })); fa = Math.min(fa, ha - ca); }
aa = fa - J; ba = "concordancia: " + I;
}
var ia = { id: X, tipo: Y.tipo || "pv", x: Y.x, z: Y.z, cota: Number(Y.cota), cotaFundoSaida: aa, origem: ba, profundidade: Number(Y.cota) - aa, degraus: [], entrantes: Z.map(function (ja) { return ja.id; }), saida: _ || null, qFimTotal: $ ? $.qFim : null, areaAcum: S[X].ha, tc: T[X] };
Q[X] = ia; R.push(ia);
Z.forEach(function (ja) {
var ka = Q[ja.de].cotaFundoSaida - ja.decl * ja.comp, la = ka - aa;
if (la < -1e-6) { G.push("PV " + X + ": o fundo de saida (" + aa.toFixed(3) + ") fica ACIMA do fundo de chegada do trecho " + ja.id + " (" + ka.toFixed(3) + "): contra-declive."); ja.violacoes.push("contra-declive no PV " + X); }
ia.degraus.push({ trecho: ja.id, altura: Math.max(0, la), tuboQueda: false });
});
if ($) { $.cotaFundoMont = aa; $.cotaFundoJus = aa - $.decl * $.comp; }
});
var V = { velMax: d(C.velMax, null), velMin: d(C.velMin, null), yDmin: d(C.yDmin, null), yDmax: d(C.yDmax, null), diamMin: d(C.diamMin, null), recobMin: d(C.recobMin, null) };
P.forEach(function (X) {
var Y = Q[X.de], Z = Q[X.para], _ = X.diam / 1000, $ = X.hFim;
X.cotaTerrenoMont = Y.cota; X.cotaTerrenoJus = Z.cota;
X.recobMont = Y.cota - (X.cotaFundoMont + _ + K); X.recobJus = Z.cota - (X.cotaFundoJus + _ + K);
X.profMont = Y.cota - X.cotaFundoMont; X.profJus = Z.cota - X.cotaFundoJus; X.ldTerreno = X.comp > 0 ? (Y.cota - Z.cota) / X.comp : null; X.aguaJus = X.cotaFundoJus + $.y;
if ($.sobrecarga) X.violacoes.push("sem capacidade em escoamento livre (Q " + $.Q.toFixed(3) + " m3/s acima da maxima " + $.Qmax.toFixed(3) + ")");
if (V.yDmax != null && !$.sobrecarga && $.yD > V.yDmax + 1e-9) X.violacoes.push("lamina y/D " + $.yD.toFixed(3) + " acima de " + V.yDmax);
if (V.yDmin != null && !$.sobrecarga && $.Q > 0 && $.yD < V.yDmin - 1e-9) X.aviso.push("lamina y/D " + $.yD.toFixed(3) + " abaixo de " + V.yDmin + " (IPR-724 p. 301)");
if (V.velMax != null && $.V > V.velMax + 1e-9) X.violacoes.push("velocidade " + $.V.toFixed(2) + " m/s acima de " + V.velMax);
if (V.velMin != null && $.Q > 0 && $.V < V.velMin - 1e-9) X.violacoes.push("velocidade " + $.V.toFixed(2) + " m/s abaixo de " + V.velMin + " (auto-limpeza)");
if (V.diamMin != null && X.forma === "circular" && X.diam < V.diamMin - 1e-9) X.violacoes.push("diametro " + X.diam + " mm abaixo do minimo " + V.diamMin);
if (V.recobMin != null && Math.min(X.recobMont, X.recobJus) < V.recobMin - 1e-6) X.violacoes.push("recobrimento " + Math.min(X.recobMont, X.recobJus).toFixed(2) + " m abaixo do minimo " + V.recobMin);
X.fora = X.violacoes.length > 0;
});
var W = { ok: true, erros: [], pendencias: F, avisos: G, ordem: A.ordem, regra: I, trechos: O, nos: Q, listaTrechos: P, listaNos: R, extensaoTotal: P.reduce(function (X, Y) { return X + Y.comp; }, 0),
exutorios: R.filter(function (X) { return !X.saida; }).map(function (X) { return X.id; }), foraCriterio: P.filter(function (X) { return X.fora; }).map(function (X) { return X.id; }) };
u(W, z);
return W;
}
function u(z, A) {
var B = A.opcoes || {}, C = d(B.margemTerreno, 0), D = Math.max(0, d(B.perdaPV, 0)), E = d(B.nivelJusante, null), F = z.nos;
var G = z.ordem.slice().reverse();
var H = {};
G.forEach(function (J) {
var K = F[J], L = K.saida;
if (!L) {
var M = K.cotaFundoSaida; var N = K.entrantes.map(function (Y) { return z.trechos[Y]; });
var O = N.length ? Math.max.apply(null, N.map(function (Y) { return Y.cotaFundoJus + Y.hFim.y; })) : M;
H[J] = E != null ? Math.max(E, O) : O;
} else {
var P = z.trechos[L], Q = P.forma === "retangular" ? { forma: "retangular", B: P.B, H: P.diam / 1000, alt: P.diam / 1000 } : { forma: "circular", D: P.diam / 1000, alt: P.diam / 1000 };
var R = H[P.para], S = P.cotaFundoJus + P.diam / 1000, T = P.cotaFundoMont + P.hFim.y, U = l(Q);
var V;
if (R > S + 1e-9 || P.hFim.sobrecarga) {
var W = p(Q, P.n, P.qFim), X = W < P.decl ? (R - S) / (P.decl - W) : Infinity;
if (X < P.comp - 1e-9 && !P.hFim.sobrecarga) { V = T; P.pressurizado = "parcial"; P.compPressao = Math.max(0, X); }
else { V = Math.max(T, R + W * P.comp); P.pressurizado = true; P.compPressao = P.comp; }
P.Sf = W;
}
else { V = T; P.pressurizado = false; P.compPressao = 0; }
H[J] = V + D;
}
K.hgl = H[J];
});
var I = [];
z.listaNos.forEach(function (J) {
var K = J.cota - C; J.extravasa = J.hgl > K + 1e-9; J.folgaHGL = K - J.hgl;
if (J.extravasa) I.push(J.id);
});
z.extravasam = I;
if (I.length) z.avisos.push("Linha piezometrica acima do terreno (menos a margem " + C + " m) nos PVs: " + I.join(", ") + " (a agua volta a rua nesses pontos).");
z.listaNos.forEach(function (J) { var K = J.saida ? z.trechos[J.saida] : null; J.qCapSaida = K ? K.hFim.Qmax : null; J.qCapPlena = K ? K.hFim.Qplena : null; });
return z;
}
function v(z, A) { return z == null || !isFinite(z) ? "" : (Math.round(z * Math.pow(10, A)) / Math.pow(10, A)).toFixed(A).replace(".", ","); }
function w(z) {
var A = ["Trecho", "PV mont.", "PV jus.", "Ext. (m)", "Area acum. (ha)", "C.A acum.", "tc (min)", "i (mm/h)", "Q (m3/s)", "Secao", "n", "Decl. (m/m)", "Q plena (m3/s)", "y/D", "V (m/s)", "tpercurso (min)", "CT mont. (m)", "CT jus. (m)", "CF mont. (m)", "CF jus. (m)", "Recob. mont. (m)", "Recob. jus. (m)", "Degrau no PV jus. (m)", "NA PV jus. (m)", "Situacao"];
var B = z.listaTrechos.map(function (C) {
var D = z.nos[C.para], E = D.degraus.filter(function (F) { return F.trecho === C.id; })[0];
return [C.id, C.de, C.para, v(C.comp, 2), v(C.areaAcum, 3), v(C.caAcum, 3), v(C.tc, 1), v(C.i, 1), v(C.qFim, 3), C.forma === "retangular" ? v(C.B, 2) + " x " + v(C.diam / 1000, 2) : "DN " + v(C.diam, 0), v(C.n, 3), v(C.decl, 5), v(C.hFim.Qplena, 3), v(C.hFim.yD, 3), v(C.hFim.V, 2), v(C.tPercurso, 2),
v(C.cotaTerrenoMont, 3), v(C.cotaTerrenoJus, 3), v(C.cotaFundoMont, 3), v(C.cotaFundoJus, 3), v(C.recobMont, 2), v(C.recobJus, 2), E ? v(E.altura, 2) : "", v(D.hgl, 3), C.fora ? "FORA: " + C.violacoes.join("; ") : (D.extravasa ? "ALERTA: extravasa em " + D.id : "ok")];
});
return { cab: A, linhas: B };
}
function x(z) {
var A = w(z), B = function (C) { C = String(C); return /[;"\n]/.test(C) ? '"' + C.replace(/"/g, '""') + '"' : C; };
return "﻿" + [A.cab].concat(A.linhas).map(function (C) { return C.map(B).join(";"); }).join("\r\n") + "\r\n";
}
var y = { VERSAO: 1, geo: j, estado: m, qUnif: k, secDe: i, declParaLamina: n, declParaMonotona: o, gradienteCheio: p, yMaxLivre: l, criterioPadrao: q, normalizar: r, calcular: t, piezometrica: u, comprimento: s, planilha: w, csv: x };
a.InfDrenGaleria = y; if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
