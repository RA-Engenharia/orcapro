/*RA:08e2956e85dacfb1c3ce42118051d3a1:f7fe3f864f89792b89539f5e43858893*/
(function (a) {
"use strict";
function b(D, E) {
if (a[D]) return a[D];
if (typeof require === "function") { try { return require(E); } catch (F) { } }
return null;
}
function c() { return b("ArqDesenho", "./arqdesenho.js"); }
function d() { return b("ArqGeo", "./arqgeo.js"); }
function e(D) { return Array.isArray(D) ? D : []; }
function f(D) { return D == null ? "" : String(D); }
function g(D, E) { var F = Number(D); return D != null && D !== "" && isFinite(F) ? F : E; }
function h(D, E) { if (D == null || !isFinite(D)) return "-"; return (Math.round(D * Math.pow(10, E)) / Math.pow(10, E)).toFixed(E).replace(".", ","); }
function i(D) { return (typeof D === "number" && isFinite(D)) ? String(Math.round(D * 1000) / 1000) : "NaN"; }
var j = "#c00000";
var k = ["sacada", "gas", "lareira", "churrasqueira"];
var l = [10, 20, 25, 50, 75, 100];
var m = 0.5;
var n = "#e8e8e8";
var o = "#cfcfcf";
var p = {
comum: ["Planta e corte tirados da geometria do modelo: contorno do elemento e o que existe ao redor. Nada é desenhado por fora do modelo.",
"Corte AA: plano vertical pelo meio do elemento (a seta na planta mostra para onde se olha; entre os dois planos fica o que atravessa mais peças). Poché escuro: parede, laje e pilar cortados. Cinza claro: o elemento.",
"Cotas em metros; níveis referidos ao piso acabado do térreo (±0,00)."],
sacada: ["Contorno da sacada = o ambiente do modelo; a laje e o guarda-corpo aparecem no corte quando o modelo os traz.", "O BIM não tem família de sacada: o desenho vem do ambiente, da laje e do guarda-corpo modelados."],
gas: ["Abrigo / central de gás: o volume e as peças da família do modelo (ra-gas-abrigo) ou o que foi modelado como caixa ou ambiente.", "Ventilação, afastamentos e instalação seguem o projeto de gás e a norma vigente: conferir."],
lareira: ["Volume da lareira como modelado (contorno e altura); o BIM não tem família de lareira.", "Fornalha, duto e chaminé: o modelo não traz, informar antes de emitir."],
churrasqueira: ["Churrasqueira e fogão a lenha: as peças da família do modelo (ra-lazer-churrasqueira-*) ou o que foi modelado como caixa ou ambiente.", "Coifa, duto e acabamento: o que a família traz aparece no corte; o resto, informar."]
};
function q(D, E) {
var F = [], G = D.length, H, I, J;
for (H = 0; H < G; H++) { I = D[H]; J = D[(H + 1) % G]; if ((I[1] <= E && J[1] > E) || (J[1] <= E && I[1] > E)) F.push(I[0] + (E - I[1]) * (J[0] - I[0]) / (J[1] - I[1])); }
F.sort(function (L, M) { return L - M; });
var K = []; for (H = 0; H + 1 < F.length; H += 2) if (F[H + 1] - F[H] > 0.002) K.push([F[H], F[H + 1]]);
return K;
}
function r(D, E) {
var F = D.slice();
function G(H, I) {
var J = [], K = F.length, L;
for (L = 0; L < K; L++) {
var M = F[L], N = F[(L + 1) % K], O = H(M), P = H(N);
if (O) J.push(M);
if (O !== P) J.push(I(M, N));
}
F = J;
}
G(function (H) { return H[0] >= E[0]; }, function (H, I) { var J = (E[0] - H[0]) / (I[0] - H[0]); return [E[0], H[1] + J * (I[1] - H[1])]; });
if (F.length) G(function (H) { return H[0] <= E[2]; }, function (H, I) { var J = (E[2] - H[0]) / (I[0] - H[0]); return [E[2], H[1] + J * (I[1] - H[1])]; });
if (F.length) G(function (H) { return H[1] >= E[1]; }, function (H, I) { var J = (E[1] - H[1]) / (I[1] - H[1]); return [H[0] + J * (I[0] - H[0]), E[1]]; });
if (F.length) G(function (H) { return H[1] <= E[3]; }, function (H, I) { var J = (E[3] - H[1]) / (I[1] - H[1]); return [H[0] + J * (I[0] - H[0]), E[3]]; });
return F;
}
function s(D) { return d().bbox(D); }
function t(D, E) { return !(D[2] < E[0] || D[0] > E[2] || D[3] < E[1] || D[1] > E[3]); }
function u(D, E, F) { var G = Math.cos(g(D.rotY, 0)), H = Math.sin(g(D.rotY, 0)); return [Math.round((g(D.x, 0) + E * G + F * H) * 10000) / 10000, Math.round((g(D.z, 0) - E * H + F * G) * 10000) / 10000]; }
function v(D, E, F, G) {
var H = F || {}, I = { tipo: D, nome: f(E && E.nome), pav: g(E && E.pav, 0), pts: e(E && E.pts).slice(), base: null, topo: null, pecas: [], fonte: "", famId: "", familia: false, area: null, comp: null, prof: null, girado: false, pendencias: [], pe: null };
if (E && E.movel) {
var J = E.movel; I.fonte = "família"; I.famId = f(J.famId); I.familia = true;
if (e(J.pts).length >= 3) I.pts = J.pts.slice();
I.base = isFinite(J.h0) ? J.h0 : null; I.topo = isFinite(J.h1) ? J.h1 : null;
e(J.pecas).forEach(function (S) {
if (![S.x0, S.x1, S.z0, S.z1, S.y0, S.y1].every(isFinite)) return;
I.pecas.push({ pts: [u(J, S.x0, S.z0), u(J, S.x1, S.z0), u(J, S.x1, S.z1), u(J, S.x0, S.z1)], y0: g(J.y, 0) + S.y0, y1: g(J.y, 0) + S.y1, mat: f(S.mat) });
});
} else if (E && E.cx) {
I.fonte = "caixa"; var K = E.cx, L = g(K.altura, 0);
if (L > 0 && isFinite(+K.cy)) { I.base = g(K.cy, 0) - L / 2; I.topo = g(K.cy, 0) + L / 2; }
} else if (E && E.ambiente) {
I.fonte = "ambiente"; I.base = isFinite(E.ambiente.base) ? E.ambiente.base : null; I.pe = isFinite(E.ambiente.pe) && E.ambiente.pe > 0 ? E.ambiente.pe : null; I.area = isFinite(E.ambiente.area) ? E.ambiente.area : null;
}
if (I.pts.length < 3) { I.ok = false; return I; }
I.ok = true;
var M = d(), N = s(I.pts);
I.bbox = N; I.zc = (N[1] + N[3]) / 2 + 0.0007; I.xc = (N[0] + N[2]) / 2 + 0.0007;
if (I.area == null) I.area = M.areaPol(I.pts);
var O = I.pts.length >= 4 ? Math.sqrt(Math.pow(I.pts[1][0] - I.pts[0][0], 2) + Math.pow(I.pts[1][1] - I.pts[0][1], 2)) : N[2] - N[0], P = I.pts.length >= 4 ? Math.sqrt(Math.pow(I.pts[2][0] - I.pts[1][0], 2) + Math.pow(I.pts[2][1] - I.pts[1][1], 2)) : N[3] - N[1];
I.comp = Math.max(O, P); I.prof = Math.min(O, P);
I.girado = I.pts.length >= 4 && Math.abs(I.pts[1][0] - I.pts[0][0]) > 0.01 && Math.abs(I.pts[1][1] - I.pts[0][1]) > 0.01;
var Q = [N[0] - m, N[1] - m, N[2] + m, N[3] + m]; I.janela = Q;
var R = function (S) { return S && S.status !== "demolido" && e(S.pts).length >= 3 && t(s(S.pts), Q); };
I.entorno = {
paredes: e(H.paredes).filter(R).map(function (S) { return { pts: S.pts, y0: g(S.base, 0), y1: g(S.topo, 0), tipo: "parede" }; }),
pilares: e(H.pilares).filter(R).map(function (S) { return { pts: S.pts, y0: g(S.base, 0), y1: g(S.topo, 0), tipo: "pilar" }; }),
lajes: e(H.lajes).filter(R).map(function (S) { return { pts: S.pts, y0: g(S.topo, 0) - g(S.espessura, 0), y1: g(S.topo, 0), tipo: "laje" }; }),
guardas: e(G && G.guarda).filter(function (S) { return e(S.pts).length >= 3 && t(s(S.pts), Q); }).map(function (S) { return { pts: S.pts, y0: g(S.cx && S.cx.cy, 0) - g(S.cx && S.cx.altura, 0) / 2, y1: g(S.cx && S.cx.cy, 0) + g(S.cx && S.cx.altura, 0) / 2, tipo: "guarda" }; })
};
I.pendencias = w(D, I);
return I;
}
function w(D, E) {
var F = [], G = ({ sacada: "Sacada", gas: "Casa do gás", lareira: "Lareira", churrasqueira: "Churrasqueira" })[D];
if (D === "sacada") {
F.push(G + ": o BIM não tem família de sacada; o detalhe sai do ambiente, da laje e do guarda-corpo modelados.");
if (!e(E.entorno && E.entorno.guardas).length) F.push(G + ": nenhum guarda-corpo modelado ao redor; informe a altura e o tipo.");
F.push(G + ": queda do piso, impermeabilização e acabamento: o modelo não traz, informe.");
} else if (D === "lareira") {
F.push(G + ": o BIM não tem família de lareira; o detalhe sai só do volume modelado (contorno e altura).");
F.push(G + ": fornalha, duto e chaminé, material e acabamento: o modelo não traz, informe.");
} else if (D === "gas") {
if (!E.familia) F.push(G + ": modelada sem a família de abrigo de GLP (ra-gas-abrigo); o detalhe sai só do contorno e da altura modelados.");
F.push(G + ": ventilação, porta e acabamento: o modelo não traz, informe.");
} else if (D === "churrasqueira") {
if (!E.familia) F.push(G + ": modelada sem a família de churrasqueira (ra-lazer-churrasqueira-*); o detalhe sai só do contorno e da altura modelados.");
F.push(G + ": coifa, duto e acabamento: o que a família não traz, informe.");
}
if (E.fonte !== "ambiente" && (E.base == null || E.topo == null)) F.push(G + ": o modelo não traz a altura do elemento; o corte sai sem a cota de altura.");
if (E.fonte === "ambiente" && E.base == null) F.push(G + ": o ambiente não traz o nível do piso; o corte sai sem nível.");
return F;
}
function x(D, E) {
var F = E === "v" ? "v" : "h", G = [], H = F === "h" ? D.zc : D.xc, I = D.janela, J = F === "h" ? I[0] : I[1], K = F === "h" ? I[2] : I[3];
function L(N) { return F === "h" ? N : N.map(function (O) { return [O[1], O[0]]; }); }
function M(N, O) {
N.forEach(function (P) {
q(L(P.pts), H).forEach(function (Q) {
var R = Math.max(Q[0], J), S = Math.min(Q[1], K);
if (S - R > 0.002 && isFinite(P.y0) && isFinite(P.y1) && P.y1 > P.y0) G.push({ xa: R, xb: S, y0: P.y0, y1: P.y1, k: O });
});
});
}
M(D.entorno.lajes, "laje"); M(D.entorno.paredes, "parede"); M(D.entorno.pilares, "pilar"); M(D.entorno.guardas, "guarda");
if (D.pecas.length) M(D.pecas, "el");
else if (D.fonte !== "ambiente" && D.base != null && D.topo != null) M([{ pts: D.pts, y0: D.base, y1: D.topo }], "el");
G.eixo = F; G.c0 = H; G.u0 = J; G.u1 = K; G.vira = L;
return G;
}
function y(D) {
var E = x(D, "h"), F = x(D, "v");
function G(H) { var I = {}; H.forEach(function (J) { I[J.k] = 1; }); return Object.keys(I).length * 100 + H.length; }
return G(F) > G(E) ? F : E;
}
function z(D, E) {
var F, G;
if (D.base != null) F = D.base - 0.3; else F = E.length ? Math.min.apply(null, E.map(function (I) { return I.y0; })) - 0.2 : -0.3;
if (D.fonte !== "ambiente" && D.topo != null) G = D.topo + 0.4;
else {
var H = E.filter(function (I) { return I.k === "guarda"; }).map(function (I) { return I.y1; });
G = (H.length ? Math.max.apply(null, H) : (D.base != null ? D.base + 1.1 : F + 1.6)) + 0.45;
if (D.pe && D.base != null) G = Math.max(G, Math.min(D.base + D.pe, D.base + 3.2) + 0.2);
}
return [F, G];
}
function A(D, E, F, G, H) {
var I = Math.max(D.janela[2] - D.janela[0], H), J = D.janela[3] - D.janela[1], K, L;
var M = (E.w - 8) / 2;
var N = l[l.length - 1];
for (K = 0; K < l.length; K++) {
L = 1000 / l[K];
if (I * L + 2 * 14 + 12 <= M && F + 6 + J * L + 14 <= E.h && F + 6 + (G[1] - G[0]) * L + 16 <= E.h) { N = l[K]; break; }
}
return N;
}
function B(D, E, F, G, H, I) {
var J = c(), K = E.E.T, L = J.K, M = v(G, H, D.dados, I), N = D.avisos;
var O = { escala: "SEM ESCALA", esc: null, g: M, ficha: [], pendencias: M.pendencias.slice(), larg: 0, alt: 14 };
if (!M.ok) { O.pendencias.push(f(M.nome) + ": o modelo não traz o contorno deste elemento; sem planta nem corte."); E.texto(F.x, F.y + 6, "SEM CONTORNO NO MODELO", K.tabela, { cor: j }); return O; }
var P = y(M), Q = P.eixo, R = z(M, P), S = 12;
var T = P.u1 - P.u0, U = A(M, F, S, R, T), V = 1000 / U, W = M.janela, X = W[2] - W[0], Y = W[3] - W[1], Z = T * V;
O.esc = U; O.escala = "ESC 1:" + U;
var _ = E.E.camadas;
var $ = F.x, aa = $ + 14, ba = F.y + S + 6;
J.titulo(E, $, F.y, "PLANTA", "ESC 1:" + U, "01");
var ca = J.mapa(W, aa, ba, V);
function da(Ma) { return Ma.map(function (Na) { return ca.Pp(Na); }); }
function ea(Ma, Na, Oa) {
Ma.forEach(function (Pa) {
var Qa = r(Pa.pts, W); if (Qa.length < 3) return;
var Ra = da(Qa); J.fundoPol(E, Ra, Na); E.poli(Ra, Oa, true);
});
}
ea(M.entorno.paredes.concat(M.entorno.pilares), L.pocheEscuro, "ARQ-PAREDE");
ea(M.entorno.guardas, o, "ARQ-FINA");
var fa = da(M.pts);
if (M.fonte === "ambiente") { J.fundoPol(E, fa, "#f4f4f4"); E.poli(fa, "ARQ-PAREDE", true); }
else { J.fundoPol(E, fa, n); E.poli(fa, "ARQ-PAREDE", true); }
M.pecas.forEach(function (Ma) { E.poli(da(Ma.pts), "ARQ-FINA", true); });
var ga = s(fa);
if (Q === "h") { var ha = ca.P(0, M.zc)[1]; J.marcaCorte(E, [aa - 0.1 * V, ha], [aa + X * V + 0.1 * V, ha], "A", -1); }
else { var ia = ca.P(M.xc, 0)[0]; J.marcaCorte(E, [ia, ba - 0.1 * V], [ia, ba + Y * V + 0.1 * V], "A", -1); }
if (M.fonte === "ambiente") {
var ja = f(M.nome).toUpperCase().slice(0, 28), ka = [(ga[0] + ga[2]) / 2, (ga[1] + ga[3]) / 2];
J.rotuloBloco(E, ka, [ja, h(M.area, 2) + " m²"], [ga[0] + 1, ga[1] + 1, ga[2] - 1, ga[3] - 1], { h: K.nota });
}
var la = M.bbox, ma = ca.P(la[0], la[3]), na = ca.P(la[2], la[3]), oa = ca.P(la[2], la[1]), pa = ca.P(0, W[3])[1] + 5, qa = ca.P(W[2], 0)[0] + 6;
E.linha(ma[0], ma[1] + 1, ma[0], pa + 1.2, "ARQ-FINA"); E.linha(na[0], na[1] + 1, na[0], pa + 1.2, "ARQ-FINA");
E.cota(ma[0], pa, na[0], pa, 0, J.cotaTxt(la[2] - la[0]), { desde: [false, false], semExt: true });
E.linha(na[0] + 1, na[1], qa + 1.2, na[1], "ARQ-FINA"); E.linha(oa[0] + 1, oa[1], qa + 1.2, oa[1], "ARQ-FINA");
E.cadeia([[qa, na[1]], [qa, oa[1]]], 0, [J.cotaTxt(la[3] - la[1])], { offs: [4.5], desde: [false, false], semExt: true });
var ra = X * V + 14 + 24, sa = Z + 14 + 24, ta = F.x + ra + 8, ua = ta + 14, va = F.y + S + 6, wa = R[1] - R[0];
O.larg = ra + sa + 8 + 12; O.alt = S + 6 + Math.max(Y * V, wa * V) + 18;
function xa(Ma) { return ua + (Ma - P.u0) * V; }
function ya(Ma) { return va + (R[1] - Ma) * V; }
J.titulo(E, ta, F.y, "CORTE AA", "ESC 1:" + U, "02");
var za = [["laje", L.pocheEscuro, "ARQ-PAREDE"], ["parede", L.pocheEscuro, "ARQ-PAREDE"], ["pilar", L.pocheEscuro, "ARQ-PAREDE"], ["guarda", o, "ARQ-FINA"], ["el", n, "ARQ-PAREDE"]];
za.forEach(function (Ma) {
P.filter(function (Na) { return Na.k === Ma[0]; }).forEach(function (Na) {
var Oa = Math.max(Na.y0, R[0]), Pa = Math.min(Na.y1, R[1]); if (Pa - Oa <= 0.001) return;
var Qa = [[xa(Na.xa), ya(Pa)], [xa(Na.xb), ya(Pa)], [xa(Na.xb), ya(Oa)], [xa(Na.xa), ya(Oa)]]; J.fundoPol(E, Qa, Ma[1]); E.poli(Qa, Ma[2], true);
});
});
var Aa = M.base != null ? M.base : null;
if (Aa != null && Aa >= R[0] && Aa <= R[1]) {
E.linha(xa(P.u0), ya(Aa), xa(P.u1), ya(Aa), "ARQ-TERRENO");
E.texto(xa(P.u0) - 1, ya(Aa) - 0.8, J.nivelTxt(Aa), K.nota * 0.9, { al: "D" });
}
var Ba = P.filter(function (Ma) { return Ma.k === "el"; });
var Ca = M.fonte === "ambiente" ? q(P.vira(M.pts), P.c0) : [], Da = P.eixo === "h" ? [M.bbox[0], M.bbox[2]] : [M.bbox[1], M.bbox[3]];
var Ea = Ba.length ? Math.min.apply(null, Ba.map(function (Ma) { return Ma.xa; })) : (Ca.length ? Ca[0][0] : Da[0]);
var Fa = Ba.length ? Math.max.apply(null, Ba.map(function (Ma) { return Ma.xb; })) : (Ca.length ? Ca[Ca.length - 1][1] : Da[1]);
var Ga = Aa != null ? ya(Aa) : ya(R[0]) - 4;
E.cota(xa(Ea), ya(R[0]) + 5, xa(Fa), ya(R[0]) + 5, 0, J.cotaTxt(Fa - Ea), { desde: [false, false], semExt: true });
E.linha(xa(Ea), Ga + 1, xa(Ea), ya(R[0]) + 6.2, "ARQ-FINA"); E.linha(xa(Fa), Ga + 1, xa(Fa), ya(R[0]) + 6.2, "ARQ-FINA");
var Ha = xa(P.u1) + 6;
if (M.fonte !== "ambiente" && M.base != null && M.topo != null) {
E.linha(xa(Fa) + 1, ya(M.topo), Ha + 1.2, ya(M.topo), "ARQ-FINA");
E.cadeia([[Ha, ya(M.base)], [Ha, ya(M.topo)]], 0, [J.cotaTxt(M.topo - M.base)], { offs: [4.5], desde: [false, false], semExt: true });
E.texto(xa(Fa) + 2, ya(M.topo) - 0.8, J.nivelTxt(M.topo), K.nota * 0.9, {});
} else {
var Ia = P.filter(function (Ma) { return Ma.k === "guarda"; })[0];
if (Ia) { E.linha(xa(Ia.xb) + 1, ya(Ia.y1), Ha + 1.2, ya(Ia.y1), "ARQ-FINA"); E.linha(xa(Ia.xb) + 1, ya(Ia.y0), Ha + 1.2, ya(Ia.y0), "ARQ-FINA"); E.cadeia([[Ha, ya(Ia.y0)], [Ha, ya(Ia.y1)]], 0, [J.cotaTxt(Ia.y1 - Ia.y0)], { offs: [4.5], desde: [false, false], semExt: true }); }
}
void _; void wa; void N;
function Ja(Ma, Na) { return Ma != null && isFinite(Ma) ? Na(Ma) : { t: "informe", cor: j }; }
var Ka = M.fonte === "família" ? "família " + M.famId : (M.fonte === "caixa" ? "caixa do modelo" : "ambiente do modelo");
O.ficha = [["Origem no modelo", Ka], ["Comprimento (m)", h(M.comp, 2)], ["Profundidade (m)", h(M.prof, 2)], ["Área em planta (m²)", h(M.area, 2)]];
if (M.fonte === "ambiente") { O.ficha.push(["Nível do piso (m)", Ja(M.base, function (Ma) { return J.nivelTxt(Ma); })]); O.ficha.push(["Pé-direito (m)", Ja(M.pe, function (Ma) { return h(Ma, 2); })]); }
else { O.ficha.push(["Nível da base (m)", Ja(M.base, function (Ma) { return J.nivelTxt(Ma); })]); O.ficha.push(["Altura (m)", Ja(M.base != null && M.topo != null ? M.topo - M.base : null, function (Ma) { return h(Ma, 2); })]); }
if (G === "sacada") { var La = e(M.entorno.guardas)[0]; O.ficha.push(["Guarda-corpo, altura (m)", Ja(La ? La.y1 - La.y0 : null, function (Ma) { return h(Ma, 2); })]); }
if (M.girado) O.ficha.push(["Girado nos eixos", "sim (cotas = retângulo que o envolve)"]);
return O;
}
var C = { VERSAO: 1, TIPOS: k, NOTAS: p, ESCALAS: l, geometria: v, desenhar: B, solidos: x, intervalos: q, recortar: r };
a.ArqDetalhes = C;
if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
