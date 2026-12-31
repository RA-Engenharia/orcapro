/*RA:d4b99cff47c426cc0ffc692866fa2115:587c0516b3180b5bda31f9cefdbbcaf4*/
(function (a) {
"use strict";
function b(L, M) {
if (a[L]) return a[L];
if (typeof require === "function") { try { return require(M); } catch (N) {} }
return null;
}
function c() { return a.AcoCatalogoBR || b("AcoCatalogoBr", "./acocatalogobr.js"); }
function d() { return b("BimMetalNorma", "./metalnorma.js"); }
function e(L) { return Array.isArray(L) ? L : []; }
function f(L) { return typeof L === "number" && isFinite(L); }
function g(L, M) { var N = Math.pow(10, M == null ? 3 : M); return Math.round(L * N) / N; }
var h = 7850;
var i = "A DIMENSIONAR";
function j(L) { return Math.sqrt(3) / 2 * L * L; }
function k(L) { return L * 1e-9 * h; }
function l(L, M, N, O) {
if (!(L > 0 && N > 0 && O > 0)) return null;
var P = L - 1.0825 * (M > 0 ? M : 0);
return g(k((j(N) - Math.PI / 4 * P * P) * O), 5);
}
function m(L, M, N) {
if (!(L > 0 && M > L && N > 0)) return null;
return g(k(Math.PI / 4 * (M * M - L * L) * N), 5);
}
function n(L, M, N, O) {
if (!(L > 0 && M > 0 && N > 0 && O > 0)) return null;
return g(k(Math.PI / 4 * L * L * O + j(M) * N), 5);
}
var o = "Fabory (fabricante) — página do produto, 'Weight per piece (g)'";
var p = [
{ tipo: "porca", id: "M12", norma: "ISO 4032 cl. 8", g: 15, s: 18, m: 10.8, url: "https://www.fabory.com/en-GB/p/01104120001", artigo: "01104.120.001" },
{ tipo: "porca", id: "M16", norma: "ISO 4032 cl. 8", g: 34, s: 24, m: 14.8, url: "https://www.fabory.com/en-GB/p/01104160001", artigo: "01104.160.001" },
{ tipo: "porca", id: "M20", norma: "ISO 4032 cl. 8", g: 62, s: 30, m: 18, url: "https://www.fabory.com/en-GB/p/01104200001", artigo: "01104.200.001" },
{ tipo: "arruela", id: "M12", norma: "ISO 7089", g: 5.44, d1: 13, d2: 24, h: 2.5, url: "https://www.fabory.com/en-GB/p/38137120001", artigo: "38137.120.001" },
{ tipo: "arruela", id: "M16", norma: "ISO 7089", g: 9.67, d1: 17, d2: 30, h: 3, url: "https://www.fabory.com/en-GB/p/38137160001", artigo: "38137.160.001" }
];
function q(L, M) {
for (var N = 0; N < p.length; N++) if (p[N].tipo === L && p[N].id === M) return p[N];
return null;
}
function r(L) { return { titulo: o + " — " + L.norma + " " + L.id + " (art. " + L.artigo + ")", url: L.url, acesso: "2026-11-20" }; }
function s(L) { return L === "POL" ? "ASTM A563 DH (heavy hex; equivale à A194 2H)" : "ISO 4032 classe 8"; }
function t(L) { return L === "POL" ? "ASTM F436" : "ISO 7089"; }
function u(L, M) {
var N = [];
e(L.classes).forEach(function (O) {
for (var P = 0; P < M.length; P++) if (M[P].id === O) {
var Q = M[P];
N.push({ id: Q.id, fyb: f(Q.fyb) ? Q.fyb : null, fub: f(Q.fub) ? Q.fub : null, alta: !!Q.alta, nota: Q.nota || "", fonte: Q.fonte });
return;
}
});
return N;
}
function v(L) {
var M = {}, N = [];
e(L.comprimentos).forEach(function (O) { e(O.L_mm).forEach(function (P) { var Q = g(P, 2); if (!M[Q]) { M[Q] = 1; N.push(Q); } }); });
return N.sort(function (O, P) { return O - P; });
}
var w = null;
function x() {
if (w) return w;
var L = c(), M = d(); if (!L) return [];
var N = L.classesParafuso();
w = L.parafusos().map(function (O) {
var P = O.arruela || {}, Q = q("porca", O.id), R = q("arruela", O.id);
var S = l(O.d, O.passo, O.s, O.m), T = m(P.d1, P.d2, P.h);
var U = O.fonteGeometria || {};
var V = M && M.furo ? M.furo(O.d, "padrao") : null;
var W = v(O);
return {
id: O.id, sistema: O.sistema, d: O.d, passo: O.passo, Ab: O.Ab, As: O.As, s: O.s, k: O.k,
classes: u(O, N),
porca: { norma: s(O.sistema), s: O.s, m: O.m,
massa_kg: Q ? g(Q.g / 1000, 5) : S, origem: Q ? "fabricante" : "geometria",
fonte: Q ? r(Q) : { titulo: U.texto || U.titulo || "", url: U.url || "", acesso: U.acesso || "" } },
arruela: { norma: t(O.sistema), d1: P.d1, d2: P.d2, h: P.h,
massa_kg: R ? g(R.g / 1000, 5) : T, origem: R ? "fabricante" : "geometria",
fonte: R ? r(R) : { titulo: U.texto || U.titulo || "", url: U.url || "", acesso: U.acesso || "" } },
comprimentos_mm: W,
comprimentosFonte: W.length ? "Ciser, Catálogo Geral 2026 (v3) — tabelas de comprimento; polegadas convertidas para mm" : "",
furoPadrao_mm: V ? V.d : null,
furoFonte: V ? V.fonte : "",
fonte: { geometria: U.texto || U.titulo || "", As: O.fonteAs && (O.fonteAs.titulo || "") }
};
});
return w;
}
function y(L) { var M = x(), N = String(L); for (var O = 0; O < M.length; O++) if (M[O].id === N) return M[O]; return null; }
function z(L) { var M = y(L); return M ? M.porca : null; }
function A(L) { var M = y(L); return M ? M.arruela : null; }
function B(L, M) {
var N = y(L), O = N ? N.comprimentos_mm : [];
if (!O.length || !(M > 0)) return { comercial: null, usar_mm: null, lista: O };
var P = null, Q = false;
for (var R = 0; R < O.length; R++) { if (Math.abs(O[R] - M) < 0.5) { Q = true; P = O[R]; break; } if (P == null && O[R] >= M) P = O[R]; }
return { comercial: Q, usar_mm: P, lista: O };
}
function C() {
var L = c(); if (!L) return [];
return L.acosChumbador().filter(function (M) { return /^ASTM F1554/.test(M.id); }).map(function (M) {
var N = /Gr\.(\d+)/.exec(M.id);
return { id: M.id, grau: N ? +N[1] : null, fy_MPa: M.fyFonte, fu_MPa_min: M.fuFonte, fu_MPa_max: M.fuMax, uso: M.uso, fonte: M.fonte };
});
}
var D = {
"gancho-J": { porcas: 2, arruelasLisas: 1, arruelasPressao: 1, fonte: "Eletro Luminar, Chumbador J (desenho FTMETA-0369): 'fornecido com 2 porcas A563 Gr.A, arruela lisa e arruela de pressão'", url: "https://eletroluminar.com.br/chumbador-j/" }
};
function E(L) { var M = D[L]; return M ? JSON.parse(JSON.stringify(M)) : null; }
function F() {
var L = c(); if (!L) return [];
return L.tiposChumbador().filter(function (M) { return !M.posInstalado; }).map(function (M) {
var N = L.chumbadores({ tipo: M.id }), O = 0;
N.forEach(function (P) { O += e(P.diametros).length; });
return { id: M.id, nome: M.nome, produtos: N.length, diametrosCatalogados: O, acessorios: E(M.id), fonte: M.fonte };
});
}
function G(L) { return String(L); }
function H(L) {
var M = [], N = y(L.diametro), O = /^Chumbador/i.test(String(L.tipo || ""));
var P = G(L.diametro), Q = L.classe ? " (" + L.classe + ")" : "";
var R = L.comprimento > 0 ? L.comprimento : null;
var S = N && R ? B(L.diametro, R) : null;
var T = S && S.comercial === false && S.usar_mm ? "comprimento fora da tabela comercial: o mais próximo acima é " + S.usar_mm + " mm" : (N && R && !N.comprimentos_mm.length ? "sem tabela de comprimento comercial publicada" : "");
var U = N ? N.porca.massa_kg : null, V = N ? N.arruela.massa_kg : null;
var W = L.quantidade || 0;
if (W > 0) {
var X = N && R ? n(N.d, N.s, N.k, R) : null;
M.push({ chave: (O ? "chumbador" : "parafuso") + "|" + P + "|" + (R || "") + "|" + (L.classe || ""), tipo: O ? "chumbador" : "parafuso",
descricao: (O ? "CHUMBADOR " : "PARAFUSO SEXTAVADO ") + P + (R ? " X " + R + " MM" : " X " + i + " (comprimento)") + Q,
qtd: W, massa_kg: X, estado: R && N ? "ok" : i, obs: T || (N ? "" : "diâmetro fora do catálogo de fixação") });
}
if (L.porcas > 0) M.push({ chave: "porca|" + P + "|" + (L.classe || ""), tipo: "porca", descricao: "PORCA SEXTAVADA " + P + (N ? " — " + N.porca.norma : ""), qtd: L.porcas, massa_kg: U, estado: N ? "ok" : i, obs: N ? "" : "diâmetro fora do catálogo de fixação" });
if (L.arruelas > 0) M.push({ chave: "arruela|" + P, tipo: "arruela", descricao: "ARRUELA LISA " + P + (N ? " — " + N.arruela.norma : ""), qtd: L.arruelas, massa_kg: V, estado: N ? "ok" : i, obs: N ? "" : "diâmetro fora do catálogo de fixação" });
if (O && W > 0) M.push({ chave: "chumbador-acess|" + P, tipo: "chumbador-acessorio", descricao: "CHUMBADOR " + P + ": contraporca e placa/arruela de apoio", qtd: null, massa_kg: null, estado: i, obs: "o modelo não dimensiona contraporca nem placa de apoio do chumbador; a fonte nacional só declara quantidade de acessórios para o chumbador J" });
return M;
}
function I() {
var L = x(), M = { parafusoDiametros: L.length, iso: 0, pol: 0, classes: 0, comprimentos: 0, porcas: 0, arruelas: 0, massaFabricante: 0, massaGeometria: 0 };
L.forEach(function (N) {
if (N.sistema === "ISO") M.iso++; else M.pol++;
M.classes += N.classes.length; M.comprimentos += N.comprimentos_mm.length; M.porcas++; M.arruelas++;
[N.porca, N.arruela].forEach(function (O) { if (O.origem === "fabricante") M.massaFabricante++; else M.massaGeometria++; });
});
M.chumbadorF1554 = C().length; M.chumbadorTipos = F().length;
return M;
}
function J() {
var L = [];
x().forEach(function (M) {
if (!M.comprimentos_mm.length) L.push("Comprimentos comerciais de " + M.id + ": nenhum catálogo nacional lido traz (Ciser 2026 só vai até M24 em 8.8 e não lista A325 1.1/8\").");
M.classes.forEach(function (N) { if (N.fyb == null) L.push("fyb de " + N.id + " (" + M.id + "): sem fonte pública lida."); });
});
L.push("Furo alargado, pouco e muito alongado (NBR 8800 Tabela 12): valores de partida no js/metalnorma.js, texto da norma não está na biblioteca — NÃO catalogados.");
L.push("Furo com 'pescoço' (parafuso de pescoço/colarinho): sem tabela de norma nem de fabricante lida — não catalogado.");
L.push("Massa de porca/arruela por geometria (sem chanfro) fica 10-20 % acima do fabricante; só M12/M16/M20 (porca) e M12/M16 (arruela) têm valor impresso.");
L.push("Chumbador reto com porca e placa / com cabeça: nenhum fabricante nacional publica tabela (Imperial Fixadores, Paulifix, Sos Fix só 'sob desenho'); acessórios = A DIMENSIONAR.");
L.push("ASTM F1554: fy/fu vêm de Baco/Torqbolt (reproduzem a norma sem citar edição); texto da ASTM é pago e a Portland Bolt devolveu 403.");
L.push("Cantoneira de abas desiguais: nenhum fabricante nacional publica tabela (Gerdau e ArcelorMittal só abas iguais).");
return L;
}
var K = {
A_DIMENSIONAR: i, MASSAS_FABRICANTE: p,
fixacoes: x, fixacao: y, porcaDe: z, arruelaDe: A,
massaPorca: l, massaArruela: m, massaParafuso: n, comprimentoComercial: B,
chumbadoresF1554: C, chumbadoresMoldados: F, acessoriosChumbador: E,
itensDoGrupo: H, inventario: I, pendencias: J
};
a.BimMetalFixacao = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
