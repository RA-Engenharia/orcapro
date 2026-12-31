/*RA:8ab9d1872396a35db96d506c6d8f66e5:d3f0be6588da727b69f28a3e9fe558ce*/
(function (a) {
"use strict";
function b(C, D) { if (a[C]) return a[C]; if (typeof require === "function") { try { return require(D); } catch (E) {} } return null; }
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("Prancha", "./prancha.js"); }
function e() { return b("InfEixo", "./infeixo.js"); }
function f(C) { return Array.isArray(C) ? C : []; }
function g(C) { return C == null ? "" : String(C); }
function h(C) { return typeof C === "number" && isFinite(C); }
function i(C) { return h(C) ? String(Math.round(C * 1000) / 1000) : "NaN"; }
function j(C) { return g(C).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function k(C, D) { return C != null && h(Number(C)) ? (Math.round(Number(C) * Math.pow(10, D)) / Math.pow(10, D)).toFixed(D).replace(".", ",") : "-"; }
function l(C) { return ("0" + C).slice(-2); }
function m() { var C = new Date(); return l(C.getDate()) + "/" + l(C.getMonth() + 1) + "/" + C.getFullYear(); }
var n = "#c00000", o = [100, 200, 250, 500, 750, 1000, 1500, 2000, 2500, 5000], p = "#8a8f98", q = 8, r = 200;
function s(C) { var D = [Infinity, Infinity, -Infinity, -Infinity]; C.forEach(function (E) { D[0] = Math.min(D[0], E[0]); D[1] = Math.min(D[1], E[1]); D[2] = Math.max(D[2], E[0]); D[3] = Math.max(D[3], E[1]); }); return D; }
function t(C, D, E, F, G, H) {
var I = s(C), J = Math.max(I[2] - I[0], 1), K = Math.max(I[3] - I[1], 1), L = o[o.length - 1], M;
for (M = 0; M < o.length; M++) if (J * 1000 / o[M] <= F - 2 * H && K * 1000 / o[M] <= G - 2 * H) { L = o[M]; break; }
var N = 1000 / L, O = D + (F - J * N) / 2, P = E + (G - K * N) / 2;
return { esc: L, k: N, P: function (Q, R) { return [O + (Q - I[0]) * N, P + (R - I[1]) * N]; } };
}
function u(C, D, E, F) {
var G = e(), H = [], I = [], J = Math.max(2, (F - E) / 100), K;
for (K = E; K <= F + 1e-9; K += J) { var L = Math.min(K, F), M = G.coordenada(C, L, -D.E), N = G.coordenada(C, L, D.D); H.push([M.x, M.z]); I.push([N.x, N.z]); }
return { E: H, D: I, poly: H.concat(I.slice().reverse()) };
}
function v(C, D, E, F, G, H) {
var I = D.forma, J, K = [];
if (I === "octogonal") { for (J = 0; J < 8; J++) K.push([E + G / 2 * Math.cos(Math.PI / 8 + J * Math.PI / 4) / Math.cos(Math.PI / 8), F + G / 2 * Math.sin(Math.PI / 8 + J * Math.PI / 4) / Math.cos(Math.PI / 8)]); C.cheio(K, D.cor); C.poli(K, "MET-PRINCIPAL", true); if (!H) C.texto(E, F, "PARE", G * 0.22, { al: "C", meio: true, cor: "#ffffff", peso: 0 }); }
else if (I === "triangular") { K = [[E - G / 2, F - G * 0.42], [E + G / 2, F - G * 0.42], [E, F + G * 0.46]]; C.cheio(K, "#ffffff"); C.poli(K, "MET-PRINCIPAL", true); var L = [[E - G * 0.36, F - G * 0.32], [E + G * 0.36, F - G * 0.32], [E, F + G * 0.30]]; C.poli(L, "MET-PRINCIPAL", true); }
else if (I === "circular") { C.circ(E, F, G / 2, "MET-PRINCIPAL"); C.cheio((function () { var M = []; for (J = 0; J < 24; J++) M.push([E + G / 2 * Math.cos(J * Math.PI / 12), F + G / 2 * Math.sin(J * Math.PI / 12)]); return M; })(), D.cor === "#ffffff" ? "#ffffff" : D.cor); C.circ(E, F, G / 2, "MET-PRINCIPAL"); C.circ(E, F, G * 0.42, "MET-PRINCIPAL"); if (!H) C.texto(E, F, D.valor != null ? String(D.valor) : (D.cod === "R-19" ? "" : "P"), G * 0.3, { al: "C", meio: true, peso: 0 }); }
else { K = [[E, F - G / 2], [E + G / 2, F], [E, F + G / 2], [E - G / 2, F]]; C.cheio(K, D.cor); C.poli(K, "MET-PRINCIPAL", true); }
}
function w(C) {
var D = C.D, E = C.E.T, F = C.geo.area, G = C.d.sinal, H = G.A, I = G.semiPista, J = e(), K = C.trecho[0], L = C.trecho[1], M;
D.texto(F.x + 4, F.y + 8, "PLANTA DA SINALIZACAO HORIZONTAL E VERTICAL - ESTACAS " + k(K, 0) + " A " + k(L, 0) + " M - " + g(G.nome).toUpperCase(), E.titulo, { peso: 0.3 });
var N = u(H, I, K, L), O = N.poly.slice();
var P = G.elementos.filter(function (_) { return _.s1 >= K - 1e-9 && _.s0 <= L + 1e-9; });
var Q = F.x + 4, R = F.y + 16, S = F.w - 8, T = F.h - 16 - 30, U = t(O, Q, R, S, T, 8);
D.ret(Q, R, S, T, "MET-TABELA");
var V = "clip" + C.indice;
D.add('<clipPath id="' + V + '"><rect x="' + i(Q) + '" y="' + i(R) + '" width="' + i(S) + '" height="' + i(T) + '"/></clipPath><g clip-path="url(#' + V + ')">');
D.cheio(N.poly.map(function (_) { return U.P(_[0], _[1]); }), p);
P.forEach(function (_) { D.cheio(_.pts.map(function ($) { return U.P($[0], $[1]); }), _.cor); });
D.poli(N.E.map(function (_) { return U.P(_[0], _[1]); }), "MET-PRINCIPAL", false); D.poli(N.D.map(function (_) { return U.P(_[0], _[1]); }), "MET-PRINCIPAL", false);
D.add("</g>");
var W = [Q + 1, R + 1, Q + S - 1, R + T - 1];
for (M = Math.ceil(K / 50) * 50; M <= L + 1e-9; M += 50) { var X = J.coordenada(H, M, -I.E - 2), Y = U.P(X.x, X.z); D.textoLivre([Y[0], Y[1]], k(M, 0), E.nota * 0.75, W, { passo: 0.5 }); }
G.placas.filter(function (_) { return _.s >= K && _.s <= L; }).forEach(function (_) {
var $ = U.P(_.x, _.z), aa = Math.max(3.5, _.dim * U.k); v(D, _, $[0], $[1], aa, true); D.tb.push([$[0] - aa / 2, $[1] - aa / 2, $[0] + aa / 2, $[1] + aa / 2]);
D.textoLivre([$[0] + aa / 2 + 2, $[1] + aa / 2 + 3], _.cod + (_.valor != null ? " " + _.valor : "") + " (" + k(_.dim, 2) + " M)", E.nota * 0.75, W, { passo: 0.5 });
});
G.textos.filter(function (_) { return _.s >= K && _.s <= L; }).forEach(function (_) {
var $ = U.P(_.x, _.z), aa = J.dirDe(_.az), ba = _.sentido * aa[0], ca = _.sentido * aa[1], da = Math.atan2(ba, -ca) * 180 / Math.PI;
D.texto($[0], $[1], "PARE", Math.max(1.6, _.h * U.k / 0.76), { al: "C", meio: true, rot: da, cor: "#ffffff", peso: 0 });
D.textoLivre([$[0] + (_.sentido > 0 ? -6 : 6), $[1] - 7], "PARE (LEGENDA " + k(_.h, 2) + " M)", E.nota * 0.75, W, { passo: 0.5 });
});
G.lombadas.filter(function (_) { return _.s >= K && _.s <= L; }).forEach(function (_) { var $ = J.coordenada(H, _.s, I.D + 1.5), aa = U.P($.x, $.z); D.textoLivre([aa[0], aa[1]], "ONDULACAO TIPO " + _.tipo, E.nota * 0.75, W, { passo: 0.5 }); });
G.faixasElevadas.filter(function (_) { return _.s >= K && _.s <= L; }).forEach(function (_) { var $ = J.coordenada(H, _.s, I.D + 1.5), aa = U.P($.x, $.z); D.textoLivre([aa[0], aa[1]], "FAIXA ELEVADA", E.nota * 0.75, W, { passo: 0.5 }); });
var Z = R + T + 6;
D.texto(Q, Z, "ESCALA 1:" + U.esc + " - COTAS EM METROS - CINZA = PISTA - AMARELO = LFO E ONDULACAO - BRANCO = LBO, LRE, FTP, SETAS E PARE (MBST CONTRAN VOL. IV E VI)", E.nota * 0.9, {});
D.texto(Q, Z + 7, "PICTOGRAMAS VETORIAIS SIMPLES NA FORMA E COR DO CODIGO CONTRAN (VOL. I E II); NAO SAO A ARTE OFICIAL DO MANUAL", E.nota * 0.9, {});
return { escala: "1:" + U.esc };
}
function x(C) {
var D = C.D, E = C.E.T, F = C.geo.area, G = C.d.sinal, H = F.y + 10;
D.texto(F.x + 4, H, "SINALIZACAO VERTICAL - QUADRO DE PLACAS - " + g(G.nome).toUpperCase(), E.titulo, { peso: 0.3 }); H += 10;
var I = ["", "CODIGO", "NOME", "FORMA", "DIMENSAO (m)", "CRITERIO", "QTD", "AREA (m2)", "FONTE"], J = [0, 30, 56, 118, 150, 180, 214, 230, 252], K;
I.forEach(function (L, M) { D.texto(F.x + 4 + J[M], H, L, E.nota * 0.8, { peso: 0.2 }); }); H += 3; D.linha(F.x + 4, H, F.x + 4 + 330, H, "MET-TABELA"); H += 4;
if (!G.quadroPlacas.length) { D.texto(F.x + 6, H + 6, "NENHUMA PLACA INFORMADA: ESCOLHA OS CODIGOS E AS ESTACAS NA JANELA DA SINALIZACAO.", E.nota, { cor: n }); return { escala: "-" }; }
G.quadroPlacas.forEach(function (L) {
if (H > F.y + F.h - 34) return;
v(D, { forma: L.forma, cor: (G.placas.filter(function (N) { return N.cod === L.cod; })[0] || {}).cor || "#ffd100", cod: L.cod, valor: L.valor }, F.x + 4 + 12, H + 10, 16);
var M = g(L.fonte).toUpperCase().slice(0, 60);
[[1, L.cod + (L.valor != null ? " (" + L.valor + ")" : "")], [2, g(L.nome).toUpperCase()], [3, g(L.forma).toUpperCase()], [4, k(L.dim, 2)], [5, g(L.criterio).toUpperCase()], [6, String(L.qtd)], [7, k(L.area * L.qtd, 3)], [8, M]].forEach(function (N) { D.texto(F.x + 4 + J[N[0]], H + 11, N[1], E.nota * 0.78, {}); });
H += 24; D.linha(F.x + 4, H - 2, F.x + 4 + 330, H - 2, "MET-FINA");
});
D.texto(F.x + 4, F.y + F.h - 18, "DIMENSAO = LADO (OCTOGONAL, TRIANGULAR, QUADRADA NA DIAGONAL) OU DIAMETRO (CIRCULAR), POR TIPO DE VIA (MBST VOL. I E II). ALTURA LIVRE 2,0 A 2,5 M E AFASTAMENTO LATERAL >= 0,30 M EM TRECHO RETO (VOL. I).", E.nota * 0.8, {});
D.texto(F.x + 4, F.y + F.h - 11, "PICTOGRAMA SIMPLES NA FORMA E COR DO CODIGO: NAO E A ARTE OFICIAL DO MANUAL.", E.nota * 0.8, {});
return { escala: "-" };
}
function y(C) {
var D = C.D, E = C.E.T, F = C.geo.area, G = C.d.sinal, H = G.op, I = F.y + 10;
D.texto(F.x + 4, I, "QUADRO DA SINALIZACAO - " + g(G.nome).toUpperCase(), E.titulo, { peso: 0.3 }); I += 8;
var J = G.quadro.map(function (N) { return [g(N.tipo).toUpperCase(), g(N.cor).toUpperCase(), N.un === "m" ? "m" : "un", k(N.qtd, 2), k(N.m2, 3), g(N.fonte).toUpperCase().slice(0, 70)]; });
if (J.length) { D.tabela(F.x + 4, I, [{ t: "MARCA", w: 110 }, { t: "COR", w: 22 }, { t: "UN.", w: 12 }, { t: "QTD", w: 24 }, { t: "TINTA (m2)", w: 26 }, { t: "FONTE (MBST)", w: 170 }], J.slice(0, 16), { fs: E.nota * 0.8, fsc: E.nota * 0.8, hl: 5 }); I += 6 + Math.min(J.length, 16) * 5 + 4; }
else { D.texto(F.x + 4, I + 4, "SEM MARCAS CALCULADAS: ESCOLHA A MARCA DE EIXO POR TRECHO E AS INTERSECOES.", E.nota, { cor: n }); I += 12; }
var K = G.quadro.reduce(function (N, O) { return N + O.m2; }, 0);
D.texto(F.x + 4, I + 3, "TOTAL DE TINTA: " + k(K, 3) + " M2 (AREA GEOMETRICA, SEM PERDAS)", E.nota * 0.9, {}); I += 10;
var L = G.tachas.map(function (N) { return [g(N.onde).toUpperCase().slice(0, 70), g(N.cor).toUpperCase(), String(N.qtd)]; });
if (L.length) { D.tabela(F.x + 4, I, [{ t: "TACHAS", w: 170 }, { t: "COR", w: 30 }, { t: "QTD", w: 24 }], L.slice(0, 8), { fs: E.nota * 0.8, fsc: E.nota * 0.8, hl: 5 }); I += 6 + Math.min(L.length, 8) * 5 + 4; }
var M = G.lombadas.map(function (N) { return ["ONDULACAO TIPO " + N.tipo + " NA ESTACA " + k(N.s, 1), "C " + k(N.C, 2) + " M, H " + k(N.Hmin, 2) + " A " + k(N.Hmax, 2) + " M, V MAX " + N.vMax + " KM/H", k(N.area, 2) + " M2 / TINTA " + k(N.tintaAmarela, 2) + " M2"]; }).concat(G.faixasElevadas.map(function (N) { return N.ok ? ["FAIXA ELEVADA NA ESTACA " + k(N.s, 1), "L1 " + k(N.L1, 2) + " M, RAMPA " + k(N.rampa, 1) + " %, H " + k(N.H, 2) + " M", "PLATAFORMA " + k(N.plataforma_m2, 2) + " M2, RAMPAS " + k(N.rampas_m2, 2) + " M2, " + N.triangulos + " TRIANGULOS"] : ["FAIXA ELEVADA NA ESTACA " + k(N.s, 1), "PENDENTE: INFORMAR L1, RAMPA E H", "-"]; }));
if (M.length) { D.tabela(F.x + 4, I, [{ t: "DISPOSITIVO", w: 80 }, { t: "DADOS (VOL. VI)", w: 130 }, { t: "AREAS", w: 100 }], M.slice(0, 8), { fs: E.nota * 0.8, fsc: E.nota * 0.8, hl: 5 }); I += 6 + Math.min(M.length, 8) * 5 + 4; }
D.texto(F.x + 4, I + 3, "PENDENCIAS E AVISOS NA COLUNA DE NOTAS (DIREITA)", E.nota * 0.85, {});
return { escala: "-" };
}
function z(C, D) {
var E = C.sinal, F = [];
f(E.pendencias).concat(f(D.avisos)).concat(f(E.avisos)).forEach(function (G) { F.push({ t: G, cor: n }); });
return [
{ titulo: "NOTAS GERAIS", numerar: true, itens: [
"Medidas da sinalizacao horizontal do Manual Brasileiro de Sinalizacao de Transito (MBST), Vol. IV (CONTRAN), com a pagina no quadro; ondulacoes e faixa elevada do Vol. VI; placas dos Vol. I e II.",
"Marca de eixo (LFO-1, LFO-2 ou LFO-3) escolhida pelo projetista por trecho; largura das linhas pela velocidade regulamentada informada.",
"Quantidades de pintura por area geometrica, sem perdas nem sobreposicao; a area de tinta da legenda PARE depende do estencil do fornecedor.",
"Resolucao CONTRAN 973/2022 (Regulamento de Sinalizacao Viaria): anexos I e IV alterados pelas Res. 986/2022 e 1.012/2024, conteudo NAO conferido.",
"Nenhum codigo SINAPI e escolhido: as linhas vao ao orcamento como PENDENTES." ] },
{ titulo: "PENDENCIAS E AVISOS", numerar: false, itens: F.length ? F : ["Sem pendencias registradas."] }];
}
function A(C, D) {
D = D || {};
var E = [], F = c(), G = d();
if (!F || !G || !G.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) nao carregado."] };
if (!C || !C.sinal || !C.sinal.ok || !C.sinal.op || !C.sinal.A) return { ok: false, folhas: [], avisos: ["Sem sinalizacao resolvida: informe o eixo e as marcas antes de gerar as pranchas."] };
var H = C.sinal, I = h(H.op.s0) ? H.op.s0 : H.A.def.estacaInicial, J = h(H.op.s1) ? H.op.s1 : H.A.sFim, K = [], L;
for (L = I; L < J - 1e-9 && K.length < q; L += r) K.push([L, Math.min(J, L + r)]);
if (L < J - 1e-9) E.push("O eixo tem mais de " + q * r + " m: so os primeiros " + q + " trechos de " + r + " m foram desenhados em planta.");
var M = "A1", N = G.geometria(M, "paisagem", "RA"), O = F.estilo(D.padrao), P = F.Desenho;
var Q = K.map(function (aa, ba) { return { id: "planta" + (ba + 1), titulo: "PLANTA DA SINALIZACAO " + (ba + 1) + "/" + K.length, fn: w, trecho: aa, indice: ba }; });
Q.push({ id: "placas", titulo: "QUADRO DE PLACAS", fn: x }, { id: "quadro", titulo: "QUADRO DA SINALIZACAO", fn: y });
var R = g(D.codigo).trim() || "SINAL", S = (g(D.revisao).trim() || "R00").toUpperCase(), T = g(D.data).trim() || m(), U = S.replace(/^R/i, "") || "00";
var V = D.empresa, W = V && typeof V === "object" ? V : null, X = Q.length, Y = [];
Q.forEach(function (aa, ba) {
var ca = new P(O, null), da = { D: ca, E: O, geo: N, d: C, avisos: E, opcoes: D, trecho: aa.trecho, indice: aa.indice }, ea = {};
try { ea = aa.fn(da) || {}; } catch (fa) { E.push("Folha " + l(ba + 1) + " (" + aa.titulo + "): " + (fa && fa.message ? fa.message : fa)); ca.texto(N.area.x + 10, N.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (fa && fa.message ? fa.message : fa), O.T.nota, {}); }
Y.push({ def: aa, D: ca, escala: ea.escala || "INDICADA", rotulo: l(ba + 1) });
});
var Z = z(C, { avisos: E });
var _ = G.normalizar({ id: "sinal", nome: "Sinalizacao viaria", formato: M, orientacao: "paisagem", origem: "sinal",
carimbo: { modelo: "RA", empresa: W ? "" : g(V), responsavel: g(D.responsavel), registro: g(D.registro), titulo: g(D.tituloProfissional), obra: g(D.obra), proprietario: g(D.proprietario),
contratante: g(D.contratante), local: g(D.local), codigo: R, data: T, revisoes: [[U, g(D.descricaoRevisao) || "EMISSAO INICIAL - SINALIZACAO VIARIA", T]] },
folhas: Y.map(function (aa, ba) { return { id: aa.def.id, n: ba + 1, conteudo: aa.def.titulo, escala: aa.escala, numero: R + " " + S }; }) });
var $ = [];
Y.forEach(function (aa, ba) {
var ca = new P(O, null), da = _.folhas[ba], ea = N.papel.w, fa = N.papel.h, ga = N.moldura;
ca.ret(ga.x, ga.y, ga.w, ga.h, "MET-MOLDURA");
if (!F.colunaNotas(ca, N, Z) && ba === 0) E.push("As notas nao cabem na coluna da direita com a letra minima do padrao: conferir.");
F.carimbo(ca, _, da, N, W, D.logo || null, aa.rotulo + "/" + l(X));
var ha = R + "-SIN-" + aa.rotulo;
var ia = '<svg xmlns="http://www.w3.org/2000/svg" width="' + i(ea) + 'mm" height="' + i(fa) + 'mm" viewBox="0 0 ' + i(ea) + " " + i(fa) + '" font-family="' + F.FONTE + '" data-folha="' + aa.def.id + '" data-numero="' + j(ha) + '">' +
"<title>" + j(ha + " - " + aa.def.titulo + " - " + S) + "</title>" + '<rect x="0" y="0" width="' + i(ea) + '" height="' + i(fa) + '" fill="#fff"/>' + '<g data-corpo="1">' + aa.D.svg() + "</g>" + ca.svg() + "</svg>";
$.push({ id: aa.def.id, rotulo: aa.rotulo, numero: ha, titulo: aa.def.titulo, formato: M, escala: aa.escala, svg: ia, caixas: aa.D.tb.concat(ca.tb), area: N.area });
});
$.forEach(function (aa) { if (/NaN|undefined/.test(aa.svg)) E.push("Folha " + aa.numero + ": ha valor invalido (NaN/undefined) no desenho."); });
return { ok: true, folhas: $, avisos: E };
}
var B = { VERSAO: 1, gerar: A, pictograma: v };
a.InfSinalPranchas = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
