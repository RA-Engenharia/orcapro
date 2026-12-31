/*RA:1b397a25482f01cff2fc0680f1e863f3:a2c75ace4bf94f13138fbe0db2f31cc7*/
(function (a) {
"use strict";
function b(C, D) { if (a[C]) return a[C]; if (typeof require === "function") { try { return require(D); } catch (E) {} } return null; }
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("Prancha", "./prancha.js"); }
function e(C) { return Array.isArray(C) ? C : []; }
function f(C) { return C == null ? "" : String(C); }
function g(C) { return typeof C === "number" && isFinite(C); }
function h(C) { return g(C) ? String(Math.round(C * 1000) / 1000) : "NaN"; }
function i(C) { return f(C).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function j(C, D) { return C != null && g(Number(C)) ? (Math.round(Number(C) * Math.pow(10, D)) / Math.pow(10, D)).toFixed(D).replace(".", ",") : "-"; }
function k(C) { return ("0" + C).slice(-2); }
function l() { var C = new Date(); return k(C.getDate()) + "/" + k(C.getMonth() + 1) + "/" + C.getFullYear(); }
var m = "#c00000", n = [100, 200, 250, 500, 750, 1000, 1500, 2000, 2500, 5000, 7500, 10000];
var o = ["#fde68a", "#fcd34d", "#fbbf24", "#f59e0b", "#d97706", "#b45309"], p = ["#fee2e2", "#fecaca", "#fca5a5", "#f87171", "#dc2626", "#7f1d1d"];
function q(C, D) { var E = C / D.length, F = []; for (var G = 0; G < D.length; G++) F.push({ a: G * E, b: (G + 1) * E, cor: D[G] }); return F; }
function r(C, D) { var E; for (E = 0; E < C.length; E++) if (D < C[E].b - 1e-12 || E === C.length - 1) return C[E].cor; return C[C.length - 1].cor; }
function s(C) { if (!(C > 0)) return 1; var D = Math.pow(10, Math.floor(Math.log(C) / Math.LN10)), E = C / D; return (E <= 1 ? 1 : E <= 2 ? 2 : E <= 2.5 ? 2.5 : E <= 5 ? 5 : 10) * D; }
function t(C, D, E, F, G, H, I, J, K, L, M, N) {
var O = E.nx, P = E.nz, Q = Math.max(1, Math.ceil(Math.max(O, P) / 70)), R = Math.ceil(O / Q), S = Math.ceil(P / Q), T = [], U, V, W, X, Y = 0;
var Z = O * E.dx, _ = P * E.dx, $ = n[n.length - 1], aa;
for (aa = 0; aa < n.length; aa++) if (Z * 1000 / n[aa] <= I - 6 && _ * 1000 / n[aa] <= J - 6) { $ = n[aa]; break; }
var ba = 1000 / $, ca = G + (I - Z * ba) / 2, da = H + (J - _ * ba) / 2, ea = [];
for (V = 0; V < S; V++) for (U = 0; U < R; U++) {
var fa = 0, ga = 0, ha = 0;
for (X = V * Q; X < Math.min(P, (V + 1) * Q); X++) for (W = U * Q; W < Math.min(O, (U + 1) * Q); W++) { var ia = X * O + W; if (E.ativo[ia]) { fa += F[ia]; ha++; } ga++; }
if (!ha) continue; var ja = fa / ha; if (ja > Y) Y = ja; ea.push({ i: U, j: V, v: ja });
}
if (N > 0) Y = N; if (!(Y > 0)) Y = 1;
var ka = q(Y, K);
C.ret(G, H, I, J, "MET-TABELA");
ea.forEach(function (na) {
var oa = ca + na.i * Q * E.dx * ba, pa = da + na.j * Q * E.dx * ba, qa = Math.min(ca + Z * ba, oa + Q * E.dx * ba), ra = Math.min(da + _ * ba, pa + Q * E.dx * ba);
C.cheio([[oa, pa], [qa, pa], [qa, ra], [oa, ra]], r(ka, na.v), ' shape-rendering="crispEdges"');
});
C.ret(ca, da, Z * ba, _ * ba, "MET-PRINCIPAL");
C.texto(G, H - 3, L, D.nota, { peso: 0.2 });
var la = H + J + 6, ma = G;
C.texto(ma, la + 3, M + ":", D.nota * 0.85, {}); ma += 6 + 2.4 * (M.length + 1);
ka.forEach(function (na) { C.cheio([[ma, la], [ma + 10, la], [ma + 10, la + 4], [ma, la + 4]], na.cor); C.ret(ma, la, 10, 4, "MET-FINA"); C.texto(ma + 11, la + 3, j(na.a, Y < 10 ? 2 : 1) + "-" + j(na.b, Y < 10 ? 2 : 1), D.nota * 0.72, {}); ma += 11 + 2.2 * (j(na.a, 2).length + j(na.b, 2).length + 1) + 3; });
C.texto(G + I, H - 3, "ESCALA 1:" + $, D.nota * 0.85, { al: "D" });
return { esc: $, vmax: Y };
}
function u(C, D, E, F, G, H, I, J, K, L, M) {
M = M || {}; var N = 0, O = 0, P, Q;
L.forEach(function (Z) { Z.x.forEach(function (_) { if (_ > N) N = _; }); Z.y.forEach(function (_) { if (_ > O) O = _; }); });
if (M.xmax) N = M.xmax; if (M.ymax) O = M.ymax; N = N > 0 ? N : 1; O = M.ymax ? M.ymax : s(O * 1.08);
var R = E + 22, S = G - 26, T = F + 8, U = H - 22;
C.texto(E, F, I, D.nota, { peso: 0.2 }); C.texto(E + G, F, K, D.nota * 0.8, { al: "D" });
C.ret(R, T, S, U, "MET-PRINCIPAL");
for (Q = 0; Q <= 4; Q++) {
var V = T + U - Q / 4 * U, W = R + Q / 4 * S;
if (Q > 0 && Q < 4) C.linha(R, V, R + S, V, "MET-FINA", ' stroke-dasharray="1 2"');
C.texto(R - 1.5, V + 1.2, j(O * Q / 4, O < 10 ? 2 : (O < 100 ? 1 : 0)), D.nota * 0.7, { al: "D" });
C.texto(W, T + U + 5, j(N * Q / 4 * (M.fx || 1), M.cx == null ? 0 : M.cx), D.nota * 0.7, { al: "C" });
}
C.texto(R + S, T + U + 10, J, D.nota * 0.75, { al: "D" });
L.forEach(function (Z) {
var _ = []; for (P = 0; P < Z.x.length; P++) _.push([R + Z.x[P] / N * S, T + U - Math.min(1, Z.y[P] / O) * U]);
if (_.length > 1) C.poli(_, Z.cam || "MET-PRINCIPAL", false);
});
if (M.diagonal) C.linha(R, T + U, R + S, T, "MET-OCULTA");
var X = R + 2, Y = T + 4;
L.forEach(function (Z, _) { if (!Z.rot) return; C.linha(X, Y + 0.3, X + 7, Y + 0.3, Z.cam || "MET-PRINCIPAL"); var $ = C.texto(X + 9, Y + 1.2, Z.rot, D.nota * 0.72, {}); X += 9 + $ + 5; if (X > R + S - 40) { X = R + 2; Y += 4.5; } });
}
var v = ["MET-PRINCIPAL", "MET-EIXO", "MET-SECUNDARIO", "MET-OCULTA"];
function w(C) {
var D = C.D, E = C.E.T, F = C.geo.area, G = C.d, H = G.quim, I = G.grade, J = e(G.poluentes), K = Math.max(0, Math.min(J.length - 1, G.poluenteMapa || 0)), L = (F.w - 12) / 2, M = f(J[K].id).toUpperCase();
D.texto(F.x + 4, F.y + 8, "MAPAS DE ACUMULO E DO SEDIMENTO DA MUSLE REPARTIDO - " + f(G.superficie).toUpperCase(), E.titulo, { peso: 0.3 });
var N = (F.h - 20 - 30 - 2 * 22) / 2, O = F.x + 4, P = F.x + 8 + L, Q = F.y + 22, R = Q + N + 22, S = H.sedimento, T, U;
T = t(D, E, I, H.mapas.acumuloInicial[K], O, Q, L, N, o, "ACUMULO INICIAL DE " + M + " (" + j(G.diasSecos, 1) + " DIAS SECOS)", "KG/HA");
t(D, E, I, H.mapas.lavado[K], P, Q, L, N, o, "MASSA DE " + M + " LAVADA NO EVENTO", "KG/HA");
if (S) { t(D, E, I, S.erosao, O, R, L, N, p, "SEDIMENTO DA MUSLE REPARTIDO NAS CELULAS", "T/HA"); t(D, E, I, S.ls, P, R, L, N, p, "FATOR LS DA SUPERFICIE (" + (G.lsMetodo === "moore-burch" ? "MOORE E BURCH" : "DESMET E GOVERS") + ")", "ADIM."); }
else { t(D, E, I, H.mapas.acumuloFinal[K], O, R, L, N, o, "ACUMULO FINAL DE " + M + " (APOS O EVENTO)", "KG/HA"); D.texto(P, R + 12, "MUSLE NAO CALCULADA NESTE CENARIO", E.nota, { cor: m }); }
var V = H.totais[K], W = F.y + F.h - 12;
D.texto(F.x + 4, W, "CHUVA " + j(G.chuva && G.chuva.totalMm, 1) + " MM - " + f(J[K].id) + ": LAVADO " + j(V.lavado, 2) + " KG, EXUTORIO " + j(V.exportado, 2) + " KG, BOCAS " + j(V.sumidouros, 2) + " KG" + (S ? " - SEDIMENTO (MUSLE) " + j(S.total, 2) + " T NO EVENTO" : ""), E.nota * 0.85, {});
D.texto(F.x + 4, W + 6, "AS CORES SAO MEDIAS POR BLOCO DE CELULAS - PARAMETROS INFORMADOS PELO PROJETISTA, SEM VALOR TIPICO EMBUTIDO", E.nota * 0.8, {});
return { escala: "1:" + T.esc };
}
function x(C) {
var D = C.D, E = C.E.T, F = C.geo.area, G = C.d, H = G.quim, I = e(G.poluentes), J = H.serie, K = (F.w - 12) / 2, L = (F.h - 62) / 2, M = [], N;
for (N = 0; N < J.t.length; N++) if (J.Q[N] > 1e-9) M.push(N);
function O(X) { return M.map(function (Y) { return X[Y]; }); }
var P = O(J.t).map(function (X) { return X / 60; }), Q = J.t[J.t.length - 1] / 60;
D.texto(F.x + 4, F.y + 8, "POLUTOGRAMA E SEDIMENTOGRAMA NO EXUTORIO", E.titulo, { peso: 0.3 });
var R = F.x + 4, S = F.x + 8 + K, T = F.y + 22, U = T + L + 18;
u(D, E, R, T, K, L, "CONCENTRACAO NO EXUTORIO (SO ONDE HA VAZAO)", "TEMPO (MIN)", "MG/L", I.map(function (X, Y) { return { x: P, y: O(J.conc[Y]), rot: X.id, cam: v[Y % v.length] }; }), { xmax: Q });
u(D, E, S, T, K, L, "CARGA NO EXUTORIO", "TEMPO (MIN)", "G/S", I.map(function (X, Y) { return { x: J.t.map(function (Z) { return Z / 60; }), y: J.carga[Y].map(function (Z) { return Z * 1000; }), rot: X.id, cam: v[Y % v.length] }; }), { xmax: Q });
var V = H.sedimento;
if (V) u(D, E, R, U, K, L, "SEDIMENTOGRAMA (MUSLE DISTRIBUIDA COMO A VAZAO DE SAIDA)", "TEMPO (MIN)", "T/H", [{ x: J.t.map(function (X) { return X / 60; }), y: V.sedimentograma.tph, rot: "SEDIMENTO", cam: "MET-PRINCIPAL" }], { xmax: Q });
else { D.texto(R, U, "SEDIMENTOGRAMA", E.nota, { peso: 0.2 }); D.texto(R + 4, U + 12, "MUSLE NAO CALCULADA NESTE CENARIO", E.nota, { cor: m }); }
var W = H.primeiraChuva.map(function (X, Y) { return { x: X.curva.map(function (Z) { return Z[0]; }), y: X.curva.map(function (Z) { return Z[1]; }), rot: I[Y].id + (X.ff30 != null ? " (30% VOL = " + j(X.ff30 * 100, 0) + "% CARGA)" : ""), cam: v[Y % v.length] }; });
u(D, E, S, U, K, L, "PRIMEIRA CHUVA: CARGA ACUMULADA X VOLUME ACUMULADO", "VOLUME (FRACAO)", "CARGA (FRACAO)", W, { xmax: 1, ymax: 1, diagonal: true, cx: 1 });
D.texto(F.x + 4, F.y + F.h - 6, "TRACEJADO = LINHA 1:1 (CARGA PROPORCIONAL AO VOLUME); CURVA ACIMA DELA = PRIMEIRA CHUVA MAIS CARREGADA", E.nota * 0.8, {});
return { escala: "-" };
}
function y(C) {
var D = C.D, E = C.E.T, F = C.geo.area, G = C.d, H = G.quim, I = e(G.poluentes), J = F.y + 10;
D.texto(F.x + 4, J, "QUADRO DA QUIMICA E DO SEDIMENTO - " + f(G.superficie).toUpperCase(), E.titulo, { peso: 0.3 }); J += 8;
var K = [];
e(G.classes).forEach(function (P) { I.forEach(function (Q) { var R = P.poluentes ? P.poluentes[Q.id] : undefined; if (R === null) { K.push([P.nome.toUpperCase(), Q.id, "NAO GERA", "-", "-", "DECLARADO"]); return; } if (!R) { K.push([P.nome.toUpperCase(), Q.id, "PENDENTE", "-", "-", "FONTE NAO INFORMADA"]); return; }
K.push([P.nome.toUpperCase(), Q.id, ({ pot: "POTENCIA", exp: "EXPONENCIAL", sat: "SATURACAO" })[R.tipo] || "-", "BMAX " + j(R.Bmax, 2) + " KG/HA KB " + j(R.KB, 3) + (R.tipo === "pot" ? " NB " + j(R.NB, 2) : ""), "C1 " + j(R.C1, 4) + " C2 " + j(R.C2, 2), f(R.fonte).trim() ? f(R.fonte).toUpperCase().slice(0, 60) : "FONTE NAO INFORMADA"]); }); });
D.tabela(F.x + 4, J, [{ t: "USO DO SOLO", w: 85 }, { t: "POLUENTE", w: 37 }, { t: "ACUMULO", w: 48 }, { t: "PARAMETROS DE ACUMULO", w: 136 }, { t: "LAVAGEM", w: 65 }, { t: "FONTE", w: 187 }], K.slice(0, 14), { fs: E.nota * 1.15, fsc: E.nota * 1.15, hl: 7.5 }); J += 8 + Math.min(K.length, 14) * 7.5 + 10;
var L = H.totais.map(function (P, Q) { var R = H.primeiraChuva[Q] ? H.primeiraChuva[Q].ff30 : null; return [P.id, j(P.M0, 2), j(P.adicionado, 2), j(P.lavado, 2), j(P.exportado, 2), j(P.sumidouros, 2), j(P.naAgua, 2), j(P.restante, 2), R == null ? "-" : j(R * 100, 0) + " %"]; });
D.tabela(F.x + 4, J, [{ t: "POLUENTE", w: 41 }, { t: "INICIAL KG", w: 41 }, { t: "ACUMULADO KG", w: 48 }, { t: "LAVADO KG", w: 41 }, { t: "EXUTORIO KG", w: 48 }, { t: "BOCAS KG", w: 41 }, { t: "NA AGUA KG", w: 44 }, { t: "RESTANTE KG", w: 48 }, { t: "1A CHUVA (30% VOL)", w: 68 }], L, { fs: E.nota * 1.15, fsc: E.nota * 1.15, hl: 7.5 }); J += 8 + L.length * 7.5 + 10;
var M = H.sedimento;
if (M) { var N = M.subbacias.map(function (P) { return [P.nome.toUpperCase(), j(P.areaHa, 3), j(P.Q, 1), j(P.qp, 4), j(P.KLSCP, 5), j(P.sed, 3)]; }); N.push(["TOTAL (SDR " + j(M.SDR, 2) + ")", "-", "-", "-", "-", j(M.total, 3)]);
D.tabela(F.x + 4, J, [{ t: "SUB-BACIA", w: 102 }, { t: "AREA (HA)", w: 48 }, { t: "Q (M3)", w: 51 }, { t: "QP (M3/S)", w: 51 }, { t: "K.LS.C.P MEDIO", w: 68 }, { t: "SEDIMENTO (T)", w: 61 }], N.slice(0, 10), { fs: E.nota * 1.15, fsc: E.nota * 1.15, hl: 7.5 }); J += 8 + Math.min(N.length, 10) * 7.5 + 10; }
D.texto(F.x + 4, J, "PENDENCIAS", E.nota * 1.3, { peso: 0.2 }); J += 8;
var O = {}; e(G.pendencias).forEach(function (P) { if (O[P]) return; O[P] = 1; if (J < F.y + F.h - 6) { D.texto(F.x + 6, J, ("- " + P).toUpperCase().slice(0, 190), E.nota * 1.05, { cor: m }); J += 6.5; } });
return { escala: "-" };
}
function z(C, D) {
var E = []; e(C.pendencias).concat(e(D.avisos)).forEach(function (F) { E.push({ t: F, cor: m }); });
return [
{ titulo: "NOTAS GERAIS", numerar: true, itens: [
"Acumulo e lavagem pelo modelo do SWMM 5 (Reference Manual Vol. III, EPA/600/R-16/093): B = Bmax(1-exp(-KB.t)) ou potencia ou saturacao (p. 49-50); lavagem w = C1.q^C2.B (p. 64).",
"q da lavagem = vazao que SAI da celula / area (mm/h), como o escoamento do SWMM (p. 71); inclui a agua de montante. Abaixo de 0,0254 mm/h nao lava; sem agua saindo e sem chuva excedente a celula acumula (p. 54).",
"Transporte com a agua da simulacao de chuva (INF-H1): concentracao = massa / (lamina x area), contra-vento; sai pelas bordas livres e pelas bocas de lobo.",
"Erosao pela MUSLE (Williams, 1975): sed = 11,8.(Q.qp)^0,56.K.LS.C.P (Q em m3, qp em m3/s, sed em t, K AMERICANO em t.acre.h/(100 acre.pe.tonf.pol); K em SI dividido por 0,1317) por sub-bacia e por evento; qp = pico na saida com uma so sub-bacia, pico gerado (tende a superestimar) com varias; o mapa mostra o total REPARTIDO nas celulas, nao a erosao bruta; LS (rampa limitada a 333 m) por " + (C.lsMetodo === "moore-burch" ? "Moore e Burch (1986)" : "Desmet e Govers (1996) com S de McCool") + " (Winchell e Jackson, 2008, p. 106-107).",
"Nenhum valor tipico e embutido: acumulo, lavagem, K, C e P sao os informados pelo projetista, com a fonte que ele digitou.",
"Paridade com SWMM (Burdoin p. 64; Figura 4-2 p. 67) e conferida em tools/test-infquim.js. A paridade da MUSLE com exemplo publicado NAO foi feita.",
"O sedimento nao e transportado celula a celula: chega ao exutorio distribuido como a vazao de saida; a galeria nao tem qualidade (so a carga captada nas bocas)." ] },
{ titulo: "PENDENCIAS E AVISOS", numerar: false, itens: E.length ? E : ["Sem pendencias registradas."] }];
}
function A(C, D) {
D = D || {};
var E = [], F = c(), G = d();
if (!F || !G || !G.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) nao carregado."] };
if (!C || !C.quim || !C.quim.ok || !C.grade || !e(C.poluentes).length) return { ok: false, folhas: [], avisos: ["Sem resultado de qualidade da agua: rode a simulacao antes de gerar as pranchas."] };
var H = "A1", I = G.geometria(H, "paisagem", "RA"), J = F.estilo(D.padrao), K = F.Desenho;
var L = [{ id: "mapas", titulo: "MAPAS DE ACUMULO E EROSAO", fn: w }, { id: "graficos", titulo: "POLUTOGRAMA E SEDIMENTOGRAMA", fn: x }, { id: "quadro", titulo: "QUADRO DA QUIMICA E DO SEDIMENTO", fn: y }];
var M = f(D.codigo).trim() || "QUIM", N = (f(D.revisao).trim() || "R00").toUpperCase(), O = f(D.data).trim() || l(), P = N.replace(/^R/i, "") || "00";
var Q = D.empresa, R = Q && typeof Q === "object" ? Q : null, S = L.length, T = [];
L.forEach(function (X, Y) {
var Z = new K(J, null), _ = { D: Z, E: J, geo: I, d: C, avisos: E, opcoes: D }, $ = {};
try { $ = X.fn(_) || {}; } catch (aa) { E.push("Folha " + k(Y + 1) + " (" + X.titulo + "): " + (aa && aa.message ? aa.message : aa)); Z.texto(I.area.x + 10, I.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (aa && aa.message ? aa.message : aa), J.T.nota, {}); }
T.push({ def: X, D: Z, escala: $.escala || "INDICADA", rotulo: k(Y + 1) });
});
var U = z(C, { avisos: E });
var V = G.normalizar({ id: "quim", nome: "Quimica e sedimento", formato: H, orientacao: "paisagem", origem: "quim",
carimbo: { modelo: "RA", empresa: R ? "" : f(Q), responsavel: f(D.responsavel), registro: f(D.registro), titulo: f(D.tituloProfissional), obra: f(D.obra), proprietario: f(D.proprietario),
contratante: f(D.contratante), local: f(D.local), codigo: M, data: O, revisoes: [[P, f(D.descricaoRevisao) || "EMISSAO INICIAL - QUIMICA E SEDIMENTO", O]] },
folhas: T.map(function (X, Y) { return { id: X.def.id, n: Y + 1, conteudo: X.def.titulo, escala: X.escala, numero: M + " " + N }; }) });
var W = [];
T.forEach(function (X, Y) {
var Z = new K(J, null), _ = V.folhas[Y], $ = I.papel.w, aa = I.papel.h, ba = I.moldura;
Z.ret(ba.x, ba.y, ba.w, ba.h, "MET-MOLDURA");
if (!F.colunaNotas(Z, I, U) && Y === 0) E.push("As notas nao cabem na coluna da direita com a letra minima do padrao: conferir.");
F.carimbo(Z, V, _, I, R, D.logo || null, X.rotulo + "/" + k(S));
var ca = M + "-QUI-" + X.rotulo;
var da = '<svg xmlns="http://www.w3.org/2000/svg" width="' + h($) + 'mm" height="' + h(aa) + 'mm" viewBox="0 0 ' + h($) + " " + h(aa) + '" font-family="' + F.FONTE + '" data-folha="' + X.def.id + '" data-numero="' + i(ca) + '">' +
"<title>" + i(ca + " - " + X.def.titulo + " - " + N) + "</title>" + '<rect x="0" y="0" width="' + h($) + '" height="' + h(aa) + '" fill="#fff"/>' + '<g data-corpo="1">' + X.D.svg() + "</g>" + Z.svg() + "</svg>";
W.push({ id: X.def.id, rotulo: X.rotulo, numero: ca, titulo: X.def.titulo, formato: H, escala: X.escala, svg: da, caixas: X.D.tb.concat(Z.tb), area: I.area });
});
W.forEach(function (X) { if (/NaN|undefined/.test(X.svg)) E.push("Folha " + X.numero + ": ha valor invalido (NaN/undefined) no desenho."); });
return { ok: true, folhas: W, avisos: E };
}
var B = { VERSAO: 1, gerar: A };
a.InfQuimPranchas = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
