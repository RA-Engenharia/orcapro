/*RA:8aa777f37a2654290af4f4a7b3c1a81d:523cdcc261fb1a45180dd06773d1247b*/
(function (a) {
"use strict";
function b(L, M) { if (a[L]) return a[L]; if (typeof require === "function") { try { return require(M); } catch (N) {} } return null; }
function c() { return b("InfTanque", "./inftanque.js"); }
function d(L) { return typeof L === "number" && isFinite(L); }
function e(L) { if (L == null) return NaN; var M = String(L).trim(); if (M === "") return NaN; var N = Number(M.replace(",", ".")); return isFinite(N) ? N : NaN; }
function f(L) { return String(Math.round(L * 10000) / 10000).replace(".", ","); }
function g(L) { return L.toFixed(2).replace(".", ","); }
var h = ["cotaFundo", "cotaNA", "profMax", "taludeInt", "taludeExt", "crista", "bordaLivre", "declFundo", "fonteCriterio", "fh", "espessuraVegetal", "revTipo"];
var i = { cotaFundo: "cota do fundo no dreno", cotaNA: "NA operacional", profMax: "profundidade de projeto", taludeInt: "talude interno", taludeExt: "talude externo", crista: "crista", bordaLivre: "borda livre", declFundo: "declividade do fundo", fonteCriterio: "fonte dos critérios", fh: "Fh", espessuraVegetal: "camada vegetal", revTipo: "revestimento" };
var j = { t3: "auto · Embrapa 2013 T3", e15: "auto · Embrapa 2015 p. 17", terreno: "auto · terreno + Embrapa 2015 p. 17", premissa: "premissa RA", editado: "editado" };
var k = 1.6;
var l = 0.01;
var m = {
fh: { v: 1.15, texto: "Fh 1,15 (cada 1 m³ de aterro compactado pede cerca de 1,15 m³ de corte)" },
espessuraVegetal: { v: 0.2, texto: "camada vegetal 0,20 m" },
revTipo: { v: "sem revestimento (solo compactado)", texto: "sem revestimento (solo compactado)" }
};
var n = "premissa — conferir em campo/ensaio";
function o() {
var L = c().CRITERIOS_EMBRAPA;
return { t3: "Embrapa 2013, cap. 4, Tabela 3, p. " + L.tabela3.pagina, e15: "Embrapa 2015, p. " + L.talude2015.pagina, terreno: "terreno da obra (superfície extraída) + Embrapa 2015, p. " + L.profundidade2015.pagina + " (profundidade)", prem: "premissa RA (não é norma)" };
}
function p(L, M, N, O, P) { return { o: "auto", v: L, selo: M, doc: N, frase: O, nota: P || "" }; }
function q(L, M, N) { return { o: "premissa", v: L, selo: j.premissa, doc: o().prem, frase: M, nota: N || (n) }; }
function r(L, M, N) { var O = M && M[N], P = L && L[N] != null ? String(L[N]).trim() : ""; return (O && O.o === "editado") || (!O && P !== ""); }
function s(L) {
L = L || {}; var M = c(), N = M.CRITERIOS_EMBRAPA, O = o(), P = L.valores || {}, Q = L.orig || {}, R = L.terreno || {};
var S = { valores: {}, orig: {}, profundidade: null, pendentes: [], avisos: [] };
var T = r(P, Q, "cotaFundo") && d(e(P.cotaFundo)), U = r(P, Q, "cotaNA") && d(e(P.cotaNA)), V = r(P, Q, "profMax") && d(e(P.profMax)) && e(P.profMax) > 0;
var W = T ? e(P.cotaFundo) : null, X = U ? e(P.cotaNA) : null, Y, Z;
if (T && U && X - W > 1e-9) { Y = Math.round((X - W) * 1e6) / 1e6; Z = "tela"; }
else if (V) { Y = e(P.profMax); Z = "tela"; }
else { Y = k; Z = "embrapa2015"; if (T && U) S.avisos.push("NA operacional abaixo ou igual à cota do fundo informados: a profundidade da tela foi ignorada e adotada a da Embrapa 2015 (1,6 m)."); }
S.profundidade = { v: Y, origem: Z, texto: Z === "tela" ? "profundidade da tela: " + g(Y) + " m" : "profundidade adotada 1,60 m: média de 1,5 a 1,7 m da parte funda (" + O.e15 + ")" };
var _ = Z === "tela" ? "profundidade da tela " + g(Y) + " m" : "profundidade 1,60 m (média de 1,5 a 1,7 m da parte funda)";
var $ = !(d(R.cota));
var aa = null, ba = false;
if (T) aa = W;
else if (U) { aa = X - Y; S.valores.cotaFundo = g(aa); S.orig.cotaFundo = p(S.valores.cotaFundo, j.e15, O.e15, "cota do fundo " + g(aa) + " m (NA informado − " + _ + ")", "NA informado " + g(X) + " − " + g(Y) + " = " + g(aa)); }
else if (!$) { ba = true; aa = R.cota - Y; S.valores.cotaFundo = g(aa); S.orig.cotaFundo = t(R, Y, _); }
else S.pendentes.push(R.tem === false
? { item: "Cota do fundo no ponto do dreno e NA operacional", explica: "O programa tira a cota do fundo do terreno da obra (cota do terreno no dreno menos a profundidade) e ainda não há terreno.", quem: "extraia o terreno pelo mapa ou importe o levantamento, e clique de novo." }
: { item: "Cota do fundo no ponto do dreno e NA operacional", explica: "Há terreno, mas o tanque ainda não tem contorno para saber onde fica o dreno.", quem: "desenhe o contorno (e marque o dreno, se quiser) e clique de novo." });
if (U) { }
else if (aa != null) {
var ca = aa + Y; S.valores.cotaNA = g(ca);
S.orig.cotaNA = p(S.valores.cotaNA, ba ? j.terreno : j.e15, ba ? O.terreno : O.e15, "NA operacional " + g(ca) + " m (fundo no dreno + " + _ + ")", "NA operacional = fundo no dreno " + g(aa) + " + profundidade da parte funda " + g(Y) + " = " + g(ca));
}
if (!T && !U && $) { S.valores.profMax = f(Y); S.orig.profMax = p(S.valores.profMax, j.e15, O.e15, "profundidade de projeto 1,60 m (média de 1,5 a 1,7 m da parte funda)", "NA = fundo + " + g(Y)); }
var da = L.solo && N.tabela3.solos[L.solo];
if (da) {
var ea = da.interno[1], fa = da.externo[1];
S.valores.taludeInt = f(ea); S.orig.taludeInt = p(S.valores.taludeInt, j.t3, O.t3, "talude interno " + f(ea) + ":1 (solo " + da.rotulo.toLowerCase() + ", o mais suave da faixa " + f(da.interno[0]) + " a " + f(da.interno[1]) + ")", "solo " + da.rotulo + ", faixa " + f(da.interno[0]) + " a " + f(da.interno[1]) + ": adotado o mais suave (conservador)");
S.valores.taludeExt = f(fa); S.orig.taludeExt = p(S.valores.taludeExt, j.t3, O.t3, "talude externo " + f(fa) + ":1 (solo " + da.rotulo.toLowerCase() + ", o mais suave da faixa " + f(da.externo[0]) + " a " + f(da.externo[1]) + ")", "solo " + da.rotulo + ", faixa " + f(da.externo[0]) + " a " + f(da.externo[1]) + ": adotado o mais suave (conservador)");
} else {
S.valores.taludeInt = f(N.talude2015.interno); S.orig.taludeInt = p(S.valores.taludeInt, j.e15, O.e15, "talude interno " + N.talude2015.interno + ":1 (solo não escolhido)", "solo não escolhido: proporção do manual de 2015");
S.valores.taludeExt = f(N.talude2015.externo); S.orig.taludeExt = p(S.valores.taludeExt, j.e15, O.e15, "talude externo " + N.talude2015.externo + ":1 (solo não escolhido)", "solo não escolhido: proporção do manual de 2015");
}
var ga = M.faixaTabela3(Y), ha = ga ? f(ga.prof[0]) + " a " + f(ga.prof[1]) + " m" : "";
if (L.veiculo) {
S.valores.crista = f(N.crista2015.comVeiculo); S.orig.crista = p(S.valores.crista, j.e15, O.e15, "crista " + f(N.crista2015.comVeiculo) + " m (passagem de veículo)", "com passagem de veículo no dique: 5 m");
} else if (ga) {
S.valores.crista = f(ga.crista[1]); S.orig.crista = p(S.valores.crista, j.t3, O.t3, "crista " + f(ga.crista[1]) + " m (valor superior da faixa " + f(ga.crista[0]) + " a " + f(ga.crista[1]) + " para profundidade de " + ha + ")", "profundidade " + g(Y) + " m cai na faixa " + ha + ": adotado o valor superior");
} else {
var ia = N.crista2015.semVeiculo[1];
S.valores.crista = f(ia); S.orig.crista = p(S.valores.crista, j.e15, O.e15, "crista " + f(ia) + " m (limite superior de 2 a 3 m sem veículo; profundidade fora da Tabela 3)", "profundidade " + g(Y) + " m fora das faixas da Tabela 3 (1,0 a 2,5 m): usado o limite superior do manual de 2015");
}
if (ga) { S.valores.bordaLivre = f(ga.bordaLivre[1]); S.orig.bordaLivre = p(S.valores.bordaLivre, j.t3, O.t3, "borda livre " + f(ga.bordaLivre[1]) + " m (valor superior da faixa " + f(ga.bordaLivre[0]) + " a " + f(ga.bordaLivre[1]) + " para profundidade de " + ha + ")", "profundidade " + g(Y) + " m cai na faixa " + ha + ": adotado o valor superior"); }
else S.pendentes.push({ item: "Borda livre", explica: "A Tabela 3 só cobre profundidades de 1,0 a 2,5 m; com " + g(Y) + " m não há faixa publicada, e o manual de 2015 só define a borda livre (p. 22), sem número.", quem: "decide o projetista (avalie chuva e onda do local) e informa o valor com a fonte." });
S.valores.declFundo = f(l); S.orig.declFundo = p(S.valores.declFundo, j.e15, O.e15, "declividade do fundo 1 % (dentro da faixa de 0,5 a 2 %)", "adotado 1 %, no meio da faixa de 0,5 a 2 % do manual de 2015 (a escolha dentro da faixa é sua)");
S.valores.fh = f(m.fh.v); S.orig.fh = q(S.valores.fh, m.fh.texto, n + " (ensaio de compactação do solo da jazida/corte)");
S.valores.espessuraVegetal = f(m.espessuraVegetal.v); S.orig.espessuraVegetal = q(S.valores.espessuraVegetal, m.espessuraVegetal.texto, n + " (sondagem ou inspeção do terreno)");
S.valores.revTipo = m.revTipo.v; S.orig.revTipo = q(S.valores.revTipo, "revestimento: " + m.revTipo.texto, "padrão de piscicultura em viveiro escavado; a geomembrana é opção (espessura pelo fabricante). " + n);
S.pendentes.push({ item: "Extravasor (vertedouro)", explica: "Tem de existir (Embrapa 2013, p. 129), mas nenhuma fonte dá número: a largura depende da chuva de projeto (IDF da cidade e Tr) e da bacia que chega ao tanque.", quem: "decide o projetista, com a IDF do local (aba Extravasor)." });
S.pendentes.push({ item: "Tempo de esvaziamento", explica: "Nenhuma das duas fontes fixa prazo para esvaziar o tanque; depende do manejo e do diâmetro do monge.", quem: "decide o projetista com o cliente." });
S.pendentes.push({ item: "Evaporação e permeabilidade do local", explica: "São dados do lugar: evaporação (estação meteorológica) e permeabilidade do solo (ensaio no terreno). Sem eles o balanço hídrico não fecha.", quem: "dado de campo; o projetista informa com a fonte (aba Balanço mensal)." });
return S;
}
function t(L, M, N) {
var O = o(), P = L.cota - M;
return p(g(P), j.terreno, O.terreno, "cota do fundo " + g(P) + " m (terreno " + g(L.cota) + " no " + (L.onde || "ponto do dreno") + " − " + N + ")", "terreno " + g(L.cota) + " − " + g(M) + " = " + g(P));
}
function u(L) {
var M = (L && L.terreno) || {};
if (!d(M.cota)) return { ok: false, motivo: M.tem === false ? "Sem terreno medido: extraia o terreno pelo mapa ou importe o levantamento para ver a sugestão do fundo." : "Desenhe o contorno do tanque para ver o terreno no dreno." };
var N = s(L).profundidade.v, O = M.cota - N;
return { ok: true, terreno: M.cota, P: N, sugerido: O, texto: "terreno no dreno: " + g(M.cota) + " m → fundo sugerido " + g(M.cota) + " − " + g(N) + " = " + g(O) + " m" };
}
function v(L) {
var M = (L && L.terreno) || {}; if (!d(M.cota)) return null;
var N = s(L).profundidade.v, O = "profundidade " + g(N) + " m";
return { valor: g(M.cota - N), orig: t(M, N, O) };
}
function w(L, M, N) { var O = L.length, P, Q = 0; for (P = 0; P < O; P++) { var R = L[P], S = L[(P + 1) % O]; Q += R[0] * S[1] - S[0] * R[1]; } var T = Q >= 0 ? 1 : -1; for (P = 0; P < O; P++) { var U = L[P], V = L[(P + 1) % O]; if (T * ((V[0] - U[0]) * (N - U[1]) - (V[1] - U[1]) * (M - U[0])) < -1e-9) return false; } return true; }
function x(L, M, N, O) {
var P = [], Q = Infinity, R = -Infinity, S = Infinity, T = -Infinity, U, V; N = N || 30;
M.forEach(function (Z) { if (Z[0] < Q) Q = Z[0]; if (Z[0] > R) R = Z[0]; if (Z[1] < S) S = Z[1]; if (Z[1] > T) T = Z[1]; });
function W(Z, _) { var $ = L(Z, _); if (d($)) P.push({ x: Z, z: _, y: $, f: O ? O(Z, _) : null }); }
for (U = 0; U < N; U++) for (V = 0; V < N; V++) { var X = Q + (U + 0.5) * (R - Q) / N, Y = S + (V + 0.5) * (T - S) / N; if (w(M, X, Y)) W(X, Y); }
M.forEach(function (Z) { W(Z[0], Z[1]); });
return P;
}
function y(L, M, N) {
if (!M || M.length < 3 || !L) return null;
var O = x(L, M, N), P = Infinity, Q = -Infinity, R = 0; if (!O.length) return null;
O.forEach(function (S) { if (S.y < P) P = S.y; if (S.y > Q) Q = S.y; R += S.y; });
return { min: P, media: R / O.length, max: Q, n: O.length };
}
var z = 3;
function A(L, M, N, O) {
var P = [];
if (L && L.F && L.pf && M) {
var Q = x(M, L.F, 30, function (V, W) { return L.pf.a + L.pf.b * V + L.pf.c * W; }), R = 0, S = -Infinity, T = Infinity, U = -Infinity;
Q.forEach(function (V) { var W = V.f - V.y; if (W > 0.01) R++; if (W > S) S = W; if (V.y < T) T = V.y; if (V.y > U) U = V.y; });
if (Q.length && S > 0.01) P.push("ALERTA: o fundo fica até " + g(S) + " m ACIMA do terreno natural em " + Math.round(100 * R / Q.length) + " % da área do fundo (terreno de " + g(T) + " a " + g(U) + " m dentro do contorno; fundo no dreno " + g(L.cotaFundo) + " m). Confira a cota do fundo" + (O && O.ok ? ": " + O.texto + "." : ".") + " (Aviso de coerência do programa, sem norma.)");
}
if (d(N) && N > z + 1e-9) P.push("ALERTA: o dique passa " + g(N) + " m acima do terreno natural (usual: até cerca de 3 m). Faixa de referência: a Tabela 3 da Embrapa 2013 (cap. 4, p. 124) cobre viveiros de 1,0 a 2,5 m de profundidade com borda livre de até 0,6 m, ou seja, até cerca de 3,1 m do fundo à crista; um dique tão alto sobre o terreno costuma indicar cota do fundo alta demais" + (O && O.ok ? " (" + O.texto + ")" : "") + ". Confira a cota do fundo. (O limite de 3 m é aviso de coerência, não norma.)");
return P;
}
function B(L, M, N) {
N = N || {}; L = L || {}; M = M || { valores: {}, orig: {} };
var O = {}, P = {}, Q = [], R = [], S = N.campos || h, T;
var U = L.valores || {}, V = L.orig || {};
for (T in U) if (Object.prototype.hasOwnProperty.call(U, T)) O[T] = U[T];
for (T in V) if (Object.prototype.hasOwnProperty.call(V, T)) P[T] = V[T];
S.forEach(function (Y) {
if (Y === "fonteCriterio") return;
var Z = U[Y] != null ? String(U[Y]) : "", _ = V[Y];
if (r(U, V, Y)) {
if (!_) P[Y] = { o: "editado", v: Z, selo: j.editado, doc: "informado pelo projetista", frase: i[Y] + " " + Z, nota: "valor digitado pelo projetista" };
if (M.valores[Y] != null && String(M.valores[Y]) !== Z) Q.push(Y);
} else if (M.valores[Y] != null) {
if (Z !== String(M.valores[Y])) R.push(Y);
O[Y] = String(M.valores[Y]); P[Y] = M.orig[Y];
} else if (_) { O[Y] = ""; delete P[Y]; R.push(Y); }
});
var W = r(U, V, "fonteCriterio");
if (!W && !N.semFonte) { var X = C(O, P); if (X !== (U.fonteCriterio || "")) { O.fonteCriterio = X; if (X) P.fonteCriterio = { o: "auto", v: X, selo: "auto", doc: "texto montado a partir das fontes de cada valor", frase: "", nota: "" }; else delete P.fonteCriterio; } }
return { valores: O, orig: P, preservados: Q, mudou: R };
}
function C(L, M) {
var N = [], O = {}, P = [], Q = [];
["cotaFundo", "cotaNA", "profMax", "taludeInt", "taludeExt", "crista", "bordaLivre", "declFundo"].forEach(function (S) {
var T = M && M[S]; if (!T) return;
if (T.o === "auto") { if (O[T.doc] == null) { O[T.doc] = N.length; N.push({ doc: T.doc, f: [] }); } N[O[T.doc]].f.push(T.frase); }
else if (T.o === "editado") Q.push(i[S] + " " + (L[S] != null ? L[S] : ""));
});
["fh", "espessuraVegetal", "revTipo"].forEach(function (S) { var T = M && M[S]; if (T && T.o === "premissa") P.push(T.frase); else if (T && T.o === "editado") Q.push(i[S] + " " + (L[S] != null ? L[S] : "")); });
var R = N.map(function (S) { return S.doc + ": " + S.f.join("; "); });
if (P.length) R.push("Premissa RA (não é norma; " + n + "): " + P.join("; "));
if (Q.length) R.push("Editado pelo projetista (fonte dele): " + Q.join("; "));
return R.join(". ");
}
function D(L, M, N) {
var O = L && L[M]; if (!O || O.o === "editado") return L;
if (String(N) === String(O.v)) return L;
var P = {}, Q; for (Q in L) if (Object.prototype.hasOwnProperty.call(L, Q)) P[Q] = L[Q];
P[M] = { o: "editado", v: String(N), selo: j.editado, doc: "informado pelo projetista", frase: i[M] + " " + N, nota: "valor alterado pelo projetista (era: " + O.v + ")" };
return P;
}
function E(L, M) {
var N = {}, O; for (O in (M || {})) N[O] = M[O]; N.valores = L.valores; N.orig = L.orig;
var P = s(N), Q = B(L, P), R = Q.mudou.filter(function (S) { return S !== "fonteCriterio"; });
return { campos: R, preservados: Q.preservados, novo: P, aplicado: Q };
}
function F(L) { return i[L] || L; }
function G(L) { return L ? { texto: L.selo, classe: L.o === "premissa" ? "premissa" : (L.o === "editado" ? "editado" : "auto") } : null; }
function H(L) { return !L ? "informado pelo projetista" : (L.o === "auto" ? "automático (" + L.selo.replace(/^auto · /, "") + ")" : (L.o === "premissa" ? "premissa RA — " + n : "editado pelo projetista")); }
var I = {
profMax: { rot: "Profundidade de projeto", croqui: "profMax", oque: "Altura da água na parte mais funda do tanque, do fundo (junto ao dreno) até o nível d'água de operação.", serve: "Define o volume de água, a escavação e qual faixa da Tabela 3 vale para a crista e a borda livre.", erro: "Fora de 1,0 a 2,5 m a Tabela 3 não tem faixa: crista e borda livre voltam a ser decisão sua. Fundo demais encarece a escavação.", tipico: "1,5 a 1,7 m na parte funda; o automático adota 1,60 m.", fonte: "Embrapa 2015, p. 17 (Figura 3)" },
cotaFundo: { rot: "Cota do fundo no dreno", croqui: "declFundo", oque: "Altura (cota) do ponto mais fundo do tanque, junto ao dreno (monge).", serve: "Com ela e a profundidade o programa calcula toda a escavação e a água.", erro: "Cota errada desloca o tanque inteiro: escava de menos (não enche) ou de mais.", tipico: "Cota do terreno no dreno menos a profundidade de projeto.", fonte: "terreno da obra + Embrapa 2015, p. 17 (profundidade)" },
cotaNA: { rot: "Nível d'água operacional (NA)", croqui: "na", oque: "Altura (cota) da superfície da água com o tanque cheio em uso normal.", serve: "É a base de tudo acima dela: a crista do dique fica em NA + borda livre.", erro: "NA alto demais come a borda livre e a água passa por cima do dique.", tipico: "Fundo no dreno mais a profundidade da parte funda.", fonte: "terreno da obra + Embrapa 2015, p. 17 (profundidade)" },
taludeInt: { rot: "Talude interno", croqui: "taludeInt", oque: "Inclinação da parede do tanque, do lado de dentro, em H:V: 3:1 quer dizer 3 m na horizontal para cada 1 m de altura.", serve: "Segura a parede do tanque contra desbarrancar e erodir.", erro: "Íngreme demais: a parede cai e assoreia o fundo. Suave demais: mais área e mais terra para escavar.", tipico: "Areno-argiloso 2,5 a 3:1; silto-argiloso 2 a 2,5:1; argiloso 1 a 2:1 (Tabela 3). O manual de 2015 usa 3:1.", fonte: "Embrapa 2013, Tabela 3, p. 124; Embrapa 2015, p. 17" },
taludeExt: { rot: "Talude externo", croqui: "taludeExt", oque: "Inclinação do dique do lado de fora (o lado seco), em H:V.", serve: "Dá estabilidade ao aterro do dique contra a água e a chuva.", erro: "Íngreme demais: o dique escorrega e rompe. Suave demais: gasta mais terra e área.", tipico: "Areno-argiloso 1,5 a 2:1; silto-argiloso 1 a 1,5:1; argiloso 1:1 (Tabela 3). O manual de 2015 usa 2:1.", fonte: "Embrapa 2013, Tabela 3, p. 124; Embrapa 2015, p. 17" },
crista: { rot: "Largura da crista", croqui: "crista", oque: "Largura do topo do dique, a faixa por onde se anda e se passa.", serve: "Dá resistência ao dique e caminho para manejo; com veículo, tem de caber a máquina ou a caminhonete.", erro: "Estreita: dique frágil e sem passagem. Com veículo e estreita: o pneu sai da crista.", tipico: "1,8 a 5,0 m conforme a profundidade (Tabela 3); 2 a 3 m sem veículo e 5 m com veículo (manual de 2015).", fonte: "Embrapa 2013, Tabela 3, p. 124; Embrapa 2015, p. 17" },
bordaLivre: { rot: "Borda livre", croqui: "bordaLivre", oque: "Altura entre o nível da água e o topo do dique: folga para chuva e onda não transbordarem por cima do dique.", serve: "Guarda a água de uma chuva forte ou do vento sem que ela passe sobre a crista.", erro: "Pouca: uma chuva forte faz a água passar por cima e o dique pode romper. Demais: dique mais alto e mais caro.", tipico: "0,3 a 0,6 m para viveiros de 1,0 a 2,5 m de profundidade (Tabela 3).", fonte: "Embrapa 2013, Tabela 3, p. 124; definição em Embrapa 2015, p. 22" },
declFundo: { rot: "Declividade do fundo", croqui: "declFundo", oque: "Caimento do fundo em direção ao dreno, em m por m: 0,01 = 1 cm de queda a cada metro (1 %).", serve: "Faz o tanque esvaziar por inteiro pelo dreno, sem poças no fundo.", erro: "Plano demais: sobra água parada. Muito inclinado: mais escavação.", tipico: "0,5 a 2 % (manual de 2015); 0,5 a 3 % (cap. 4 de 2013). O automático usa 1 %.", fonte: "Embrapa 2015, p. 17; Embrapa 2013, p. 123" },
fonteCriterio: { rot: "Fonte dos critérios", croqui: "", oque: "O texto que diz de onde veio cada número: documento, tabela e página.", serve: "Vai para o memorial e para a auditoria; sem fonte o programa não calcula.", erro: "Sem fonte, ninguém consegue conferir o projeto depois.", tipico: "Montado sozinho pelo botão; você pode reescrever.", fonte: "—" },
fh: { rot: "Fh (empolamento / compactação)", croqui: "", oque: "Quantos m³ de corte são precisos para fazer 1 m³ de aterro compactado (o solo solto vira menos volume depois de compactado).", serve: "Decide se a terra da escavação basta para o dique ou se sobra/falta.", erro: "Fh errado: o saldo de terra sai errado e você descobre na obra (bota-fora ou empréstimo).", tipico: "Premissa RA de 1,15 — NÃO é norma. Confirme com ensaio de compactação do solo.", fonte: "premissa RA (nenhuma fonte lida dá o valor)" },
espessuraVegetal: { rot: "Camada vegetal", croqui: "", oque: "A camada de terra com raiz e matéria orgânica do topo do terreno, que se raspa e guarda separada.", serve: "Entra na decapagem e fica fora do aterro do dique (serve para forrar os taludes depois).", erro: "Camada subestimada: terra ruim vai para dentro do dique. Superestimada: decapagem a mais.", tipico: "Premissa RA de 0,20 m — NÃO é norma. Confirme por sondagem ou inspeção do terreno.", fonte: "premissa RA (nenhuma fonte lida dá o valor)" },
revTipo: { rot: "Revestimento", croqui: "", oque: "O que cobre o fundo e os taludes do tanque.", serve: "Segura a água em solo que vaza; em piscicultura o comum é não revestir e compactar o próprio solo.", erro: "Solo que vaza sem revestimento perde água; geomembrana onde não precisa encarece.", tipico: "Padrão sugerido: sem revestimento (solo compactado). Geomembrana é opção; a espessura vem do fabricante.", fonte: "premissa RA (padrão de piscicultura)" }
};
function J(L) {
var M = "#51616b", N = "#d9480f";
function O(T) { return L === T; }
function P(T, U) { var V = L && !O(T); return "<g id='cq-" + T + "' opacity='" + (V ? ".45" : "1") + "' stroke='" + (O(T) ? N : M) + "' fill='" + (O(T) ? N : M) + "' font-weight='" + (O(T) ? "700" : "400") + "'>" + U + "</g>"; }
function Q(T, U, V, W, X) { var Y = O(X) ? "cq-d" : "cq-s"; return "<line x1='" + T + "' y1='" + U + "' x2='" + V + "' y2='" + W + "' stroke-width='1.2' marker-start='url(#" + Y + ")' marker-end='url(#" + Y + ")'/>"; }
var R = function (T) { return O(T) ? 3.2 : 1.8; };
var S = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 150' width='300' height='150' role='img' aria-label='Corte do dique: crista, taludes, borda livre, nível d&apos;água e fundo' style='background:#fff;border:1px solid #cfe1e8;border-radius:6px;font:9px Segoe UI,Arial,sans-serif'>";
S += "<defs><marker id='cq-s' viewBox='0 0 6 6' refX='3' refY='3' markerWidth='5' markerHeight='5' orient='auto-start-reverse'><path d='M0,0 L6,3 L0,6 z' fill='" + M + "' stroke='none'/></marker><marker id='cq-d' viewBox='0 0 6 6' refX='3' refY='3' markerWidth='5' markerHeight='5' orient='auto-start-reverse'><path d='M0,0 L6,3 L0,6 z' fill='" + N + "' stroke='none'/></marker></defs>";
S += "<path d='M0,150 L0,100 L8,100 L40,40 L78,40 L118,122 L182,122 L222,40 L260,40 L292,100 L300,100 L300,150 Z' fill='#e6d8b8' stroke='none'/>";
S += "<path d='M87.8,60 L212.2,60 L182,122 L118,122 Z' fill='#cfe9f5' stroke='none'/>";
S += "<line x1='0' y1='100' x2='8' y2='100' stroke='#8a7650' stroke-width='1'/><line x1='292' y1='100' x2='300' y2='100' stroke='#8a7650' stroke-width='1'/>";
S += P("na", "<line x1='87.8' y1='60' x2='212.2' y2='60' stroke-dasharray='4 2' stroke-width='" + (O("na") ? 2.4 : 1.2) + "'/><text x='216' y='63' stroke='none'>NA</text>");
S += P("crista", "<line x1='40' y1='40' x2='78' y2='40' stroke-width='" + R("crista") + "'/><line x1='222' y1='40' x2='260' y2='40' stroke-width='" + R("crista") + "'/>" + Q(40, 32, 78, 32, "crista") + "<text x='59' y='27' text-anchor='middle' stroke='none'>crista</text>");
S += P("bordaLivre", "<line x1='78' y1='40' x2='222' y2='40' stroke-dasharray='1 3' stroke-width='1'/>" + Q(150, 41, 150, 59, "bordaLivre") + "<text x='155' y='53' stroke='none'>borda livre</text>");
S += P("taludeInt", "<line x1='222' y1='40' x2='182' y2='122' stroke-width='" + R("taludeInt") + "'/><line x1='78' y1='40' x2='118' y2='122' stroke-width='" + R("taludeInt") + "'/><line x1='230' y1='89' x2='203' y2='82' stroke-width='.8'/><text x='232' y='92' stroke='none'>talude interno</text>");
S += P("taludeExt", "<line x1='8' y1='100' x2='40' y2='40' stroke-width='" + R("taludeExt") + "'/><line x1='260' y1='40' x2='292' y2='100' stroke-width='" + R("taludeExt") + "'/><line x1='24' y1='18' x2='27' y2='62' stroke-width='.8'/><text x='2' y='14' stroke='none'>talude externo</text>");
S += P("declFundo", "<line x1='118' y1='122' x2='182' y2='122' stroke-width='" + R("declFundo") + "'/><line x1='150' y1='132' x2='150' y2='123' stroke-width='.8'/><text x='150' y='142' text-anchor='middle' stroke='none'>fundo (cai para o dreno)</text>");
S += P("profMax", Q(130, 61, 130, 121, "profMax") + "<text x='136' y='96' stroke='none'>profundidade</text>");
return S + "</svg>";
}
var K = { VERSAO: 1, CAMPOS: h, SELO: j, PREMISSAS: m, AVISO_PREMISSA: n, PROF_ADOTADA: k, DECL_ADOTADA: l, AJUDA: I,
preencher: s, sugestaoFundo: u, usarFundo: v, estatTerreno: y, alertas: A, LIM_DIQUE: z, aplicar: B, editar: D, diferencas: E, fonteTexto: C, seloDe: G, origemRotulo: H, rotulo: F, croqui: J, manual: r };
a.InfTanqueAuto = K; if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
