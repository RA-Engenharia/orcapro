/*RA:10ea03eb018c3f6a9a202a04e9bac240:ee1c7a519713d04e5aea38cfa4caaf9f*/
(function (a) {
"use strict";
function b(D, E) { if (a[D]) return a[D]; if (typeof require === "function") { try { return require(E); } catch (F) {} } return null; }
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("Prancha", "./prancha.js"); }
function e() { return b("InfEixo", "./infeixo.js"); }
function f(D) { return Array.isArray(D) ? D : []; }
function g(D) { return D == null ? "" : String(D); }
function h(D) { return typeof D === "number" && isFinite(D); }
function i(D) { return h(D) ? String(Math.round(D * 1000) / 1000) : "NaN"; }
function j(D) { return g(D).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function k(D, E) { return D != null && h(Number(D)) ? (Math.round(Number(D) * Math.pow(10, E)) / Math.pow(10, E)).toFixed(E).replace(".", ",") : "-"; }
function l(D) { return ("0" + D).slice(-2); }
function m() { var D = new Date(); return l(D.getDate()) + "/" + l(D.getMonth() + 1) + "/" + D.getFullYear(); }
var n = "#c00000", o = [100, 200, 250, 500, 750, 1000, 1500, 2000, 2500, 5000, 7500, 10000];
var p = ["#fde68a", "#fcd34d", "#fbbf24", "#f59e0b", "#d97706", "#b45309"];
function q(D, E) {
var F = (E - D) / p.length, G = [], H;
if (!(F > 0)) return [{ a: D, b: E, cor: p[2] }];
for (H = 0; H < p.length; H++) G.push({ a: D + H * F, b: D + (H + 1) * F, cor: p[H] });
return G;
}
function r(D, E) { var F; for (F = 0; F < D.length; F++) if (E < D[F].b - 1e-12 || F === D.length - 1) return D[F].cor; return D[D.length - 1].cor; }
function s(D, E) { var F; for (F = 0; F < o.length; F++) if (D * 1000 / o[F] <= E) return o[F]; return o[o.length - 1]; }
function t(D) { var E = [Infinity, Infinity, -Infinity, -Infinity]; D.forEach(function (F) { E[0] = Math.min(E[0], F[0]); E[1] = Math.min(E[1], F[1]); E[2] = Math.max(E[2], F[0]); E[3] = Math.max(E[3], F[1]); }); return E; }
function u(D, E, F, G) {
var H = e(), I = { E: [], C: [], D: [] }, J = Math.max(2, (G - F) / 120), K;
for (K = F; K <= G + 1e-9; K += J) { var L = H.coordenada(D, Math.min(K, G), 0); I.C.push([L.x, L.z]); var M = H.coordenada(D, Math.min(K, G), -E.E), N = H.coordenada(D, Math.min(K, G), E.D); I.E.push([M.x, M.z]); I.D.push([N.x, N.z]); }
return I;
}
function v(D, E, F, G, H, I) {
var J = t(D), K = Math.max(J[2] - J[0], 1), L = Math.max(J[3] - J[1], 1), M = o[o.length - 1], N;
for (N = 0; N < o.length; N++) if (K * 1000 / o[N] <= G - 2 * I && L * 1000 / o[N] <= H - 2 * I) { M = o[N]; break; }
var O = 1000 / M, P = E + (G - K * O) / 2, Q = F + (H - L * O) / 2;
return { esc: M, k: O, P: function (R, S) { return [P + (R - J[0]) * O, Q + (S - J[1]) * O]; } };
}
function w(D) { return D.fot && D.fot.nome ? g(D.fot.nome) : "SEM ARQUIVO FOTOMETRICO"; }
function x(D) {
var E = D.D, F = D.E.T, G = D.geo.area, H = D.d.ilum, I = H.A, J = H.postes.semiPista, K = H.postes.postes, L = I.def.estacaInicial, M = I.sFim, N;
E.texto(G.x + 4, G.y + 8, "PLANTA GERAL DA ILUMINACAO VIARIA - " + g(H.nome).toUpperCase(), F.titulo, { peso: 0.3 });
var O = u(I, J, L, M), P = [].concat(O.E, O.D); K.forEach(function (_) { P.push([_.x, _.z], [_.lx, _.lz]); });
var Q = G.x + 4, R = G.y + 16, S = G.w - 8, T = G.h - 16 - 24, U = v(P, Q, R, S, T, 14);
E.ret(Q, R, S, T, "MET-TABELA");
function V(_, $) { E.poli(_.map(function (aa) { return U.P(aa[0], aa[1]); }), $, false); }
V(O.E, "MET-PRINCIPAL"); V(O.D, "MET-PRINCIPAL"); V(O.C, "MET-EIXO");
var W = [Q + 1, R + 1, Q + S - 1, R + T - 1], X = Math.max(0.9, 1.2 * U.k / 1000 * 1000 / U.esc);
K.forEach(function (_) {
var $ = U.P(_.x, _.z), aa = U.P(_.lx, _.lz);
E.linha($[0], $[1], aa[0], aa[1], "MET-SECUNDARIO"); E.circ($[0], $[1], 1.1, "MET-PRINCIPAL"); E.ponto(aa[0], aa[1], 0.7, "#000");
E.textoLivre([$[0] + (_.lado === "D" ? 2.5 : -2.5), $[1] + (_.lado === "D" ? 5 : -3)], String(_.n), F.nota * 0.8, W, { passo: 0.5 });
});
var Y = H.fotometria && H.fotometria.ok ? H.fotometria.janela : null;
if (Y) { [Y.a, Y.b].forEach(function (_) { var $ = e().coordenada(I, _, -J.E - 3), aa = e().coordenada(I, _, J.D + 3), ba = U.P($.x, $.z), ca = U.P(aa.x, aa.z); E.linha(ba[0], ba[1], ca[0], ca[1], "MET-FINA", ' stroke-dasharray="2 1"'); }); }
var Z = R + T + 6;
E.texto(Q, Z, "ESCALA 1:" + U.esc + " - COTAS EM METROS - CIRCULO = POSTE NUMERADO, PONTO = LUMINARIA (PONTA DO BRACO) - TRACEJADO = TRECHO CALCULADO (PLANTA FOTOMETRICA)", F.nota * 0.9, {});
E.texto(Q, Z + 7, K.length + " POSTES - ESPACAMENTO " + k(H.op.espacamento, 2) + " M - RECUO " + k(H.op.recuo, 2) + " M - ALTURA " + k(H.op.altura, 2) + " M - BRACO " + k(H.op.braco, 2) + " M - DISPOSICAO " + g(H.op.disposicao).toUpperCase(), F.nota * 0.9, {});
return { escala: "1:" + U.esc };
}
function y(D) {
var E = D.D, F = D.E.T, G = D.geo.area, H = D.d.ilum, I = H.fotometria, J = H.A, K = e(), L = H.postes.postes;
E.texto(G.x + 4, G.y + 8, "PLANTA FOTOMETRICA - ILUMINANCIA HORIZONTAL (LUX) - " + g(H.nome).toUpperCase(), F.titulo, { peso: 0.3 });
if (!I || !I.ok) { E.texto(G.x + 10, G.y + 24, "PENDENTE: SEM CALCULO FOTOMETRICO - " + g(f(I && I.pendencias)[0] || f(H.pendencias)[0] || "falta o arquivo IES/LDT").toUpperCase(), F.nota, { cor: n }); return { escala: "-" }; }
var M = !!I.fm, N = [], O = [];
I.grade.forEach(function (fa) {
fa.celulas.forEach(function (ga) {
var ha = M ? ga.E * I.fm : ga.E; N.push(ha);
var ia = K.coordenada(J, ga.s - fa.dl / 2, ga.off - fa.dof / 2), ja = K.coordenada(J, ga.s - fa.dl / 2, ga.off + fa.dof / 2), ka = K.coordenada(J, ga.s + fa.dl / 2, ga.off + fa.dof / 2), la = K.coordenada(J, ga.s + fa.dl / 2, ga.off - fa.dof / 2);
O.push({ q: [[ia.x, ia.z], [ja.x, ja.z], [ka.x, ka.z], [la.x, la.z]], v: ha });
});
});
var P = Math.min.apply(null, N), Q = Math.max.apply(null, N), R = q(P, Q), S = [];
O.forEach(function (fa) { fa.q.forEach(function (ga) { S.push(ga); }); });
var T = I.janela, U = L.filter(function (fa) { return fa.s >= T.a - 3 && fa.s <= T.b + 3; }); U.forEach(function (fa) { S.push([fa.x, fa.z], [fa.lx, fa.lz]); });
var V = G.x + 4, W = G.y + 16, X = G.w - 8 - 0, Y = G.h - 16 - 74, Z = v(S, V, W, X, Y, 8);
E.ret(V, W, X, Y, "MET-TABELA");
O.forEach(function (fa) { E.cheio(fa.q.map(function (ga) { return Z.P(ga[0], ga[1]); }), r(R, fa.v)); });
var _ = H.postes.semiPista, $ = u(J, _, T.a, T.b);
[$.E, $.D].forEach(function (fa) { E.poli(fa.map(function (ga) { return Z.P(ga[0], ga[1]); }), "MET-PRINCIPAL", false); });
var aa = [V + 1, W + 1, V + X - 1, W + Y - 1];
U.forEach(function (fa) { var ga = Z.P(fa.x, fa.z), ha = Z.P(fa.lx, fa.lz); E.linha(ga[0], ga[1], ha[0], ha[1], "MET-SECUNDARIO"); E.circ(ga[0], ga[1], 1.1, "MET-PRINCIPAL"); E.ponto(ha[0], ha[1], 0.7, "#000"); E.textoLivre([ga[0] + (fa.lado === "D" ? 2.5 : -2.5), ga[1] + (fa.lado === "D" ? 5 : -3)], "P" + fa.n, F.nota * 0.8, aa, { passo: 0.5 }); });
var ba = W + Y + 5, ca = V;
E.texto(ca, ba + 3, "LEGENDA (LUX" + (M ? ", MANTIDOS" : ", INICIAIS") + "):", F.nota * 0.9, {}); ca += 52;
R.forEach(function (fa, ga) { E.cheio([[ca, ba], [ca + 14, ba], [ca + 14, ba + 4], [ca, ba + 4]], fa.cor); E.ret(ca, ba, 14, 4, "MET-FINA"); E.texto(ca + 15, ba + 3, k(fa.a, 1) + "-" + k(fa.b, 1), F.nota * 0.75, {}); ca += 44; });
var da = [{ t: "REGIAO", w: 54 }, { t: "Emed (lx)", w: 28 }, { t: "Emin (lx)", w: 28 }, { t: "Emax (lx)", w: 28 }, { t: "U0 = Emin/Emed", w: 38 }, { t: "Emin/Emax", w: 30 }, { t: "PONTOS", w: 22 }, { t: "VEREDITO (NBR 5101 NAO CONFERIDA)", w: 150 }], ea = [];
I.grade.forEach(function (fa) {
var ga = fa.mantido || fa.ini, ha = I.verificacao[fa.id] || I.verificacao.calcada;
ea.push([fa.rotulo.toUpperCase(), k(ga && ga.Emed, 2), k(ga && ga.Emin, 2), k(ga && ga.Emax, 2), k(ga && ga.U0, 3), k(ga && ga.Uh, 3), String(fa.ini ? fa.ini.n : 0), ha ? (ha.status === "atende-informado" ? "ATENDE O INFORMADO - NAO VERIFICADO CONTRA A NORMA" : ha.status === "nao-atende-informado" ? "NAO ATENDE O INFORMADO" : "NAO VERIFICADO CONTRA A NORMA") : "-"]);
});
E.tabela(G.x + 4, ba + 9, da, ea, { fs: F.nota * 0.8, fsc: F.nota * 0.8, hl: 5.2 });
E.texto(G.x + 4, ba + 9 + 6 + ea.length * 5.2 + 5, "ESCALA 1:" + Z.esc + " - GRADE " + k(H.op.passoGrade || 1, 2) + " M - FATOR DE MANUTENCAO " + (M ? k(I.fm, 2) : "NAO INFORMADO (SO INICIAIS)") + " - E = I(GAMA,C).COS3(GAMA)/H2 SOMADO DE TODAS AS LUMINARIAS", F.nota * 0.85, {});
return { escala: "1:" + Z.esc };
}
function z(D) {
var E = D.D, F = D.E.T, G = D.geo.area, H = D.d.ilum, I = H.op, J = H.rede || {}, K = H.fotometria || {}, L = G.y + 10, M = I.fot || {};
E.texto(G.x + 4, L, "QUADRO DA ILUMINACAO VIARIA - " + g(H.nome).toUpperCase(), F.titulo, { peso: 0.3 }); L += 8;
var N = [["LUMINARIA (ARQUIVO " + g(M.formato || "-") + ")", w(I)], ["FLUXO DO ARQUIVO / USADO (lm)", M.lm ? k(M.lm, 0) + " / " + k(I.lmReal || M.lm, 0) : "PENDENTE"], ["POTENCIA (W)", M.pot ? k(M.pot, 0) : "PENDENTE"],
["POSTES / DISPOSICAO", String(H.postes.postes.length) + " / " + g(I.disposicao).toUpperCase()], ["ALTURA / BRACO / INCLINACAO", k(I.altura, 2) + " M / " + k(I.braco, 2) + " M / " + k(I.inclinacao || 0, 1) + " GRAUS"],
["ESPACAMENTO / RECUO", k(I.espacamento, 2) + " M / " + k(I.recuo, 2) + " M"], ["FATOR DE MANUTENCAO", K.fm ? k(K.fm, 2) : "PENDENTE (SO VALORES INICIAIS)"],
["REQUISITO DA PISTA (INFORMADO)", I.requisito && (I.requisito.EmedMin != null || I.requisito.U0Min != null) ? "Emed >= " + k(I.requisito.EmedMin, 1) + " LX, U0 >= " + k(I.requisito.U0Min, 2) + " - FONTE: " + g(I.requisito.fonte || "NAO INFORMADA").toUpperCase() : "NAO INFORMADO - NAO VERIFICADO CONTRA A NORMA"]];
E.tabela(G.x + 4, L, [{ t: "ITEM", w: 100 }, { t: "VALOR", w: 230 }], N, { fs: F.nota * 0.85, fsc: F.nota * 0.85, hl: 5 }); L += 6 + N.length * 5 + 6;
var O = J.quantitativos || {}, P = [["POSTES / BRACOS / LUMINARIAS (un)", O.postes != null ? O.postes + " / " + O.bracos + " / " + O.luminarias : "PENDENTE"], ["RELES (un, 1 POR CIRCUITO)", O.reles != null ? String(O.reles) : "PENDENTE"], ["CABO (m, " + (O.condutores || "-") + " CONDUTORES)", O.cabo_m != null ? k(O.cabo_m, 2) : "PENDENTE"], ["ELETRODUTO (m, " + g(O.tipo || "-").toUpperCase() + ")", O.eletroduto_m != null ? k(O.eletroduto_m, 2) : "PENDENTE"]];
E.tabela(G.x + 4, L, [{ t: "QUANTITATIVO", w: 100 }, { t: "QUANTIDADE", w: 230 }], P, { fs: F.nota * 0.85, fsc: F.nota * 0.85, hl: 5 }); L += 6 + P.length * 5 + 6;
var Q = f(J.circuitos).map(function (S) { return [String(S.n), S.postes.length + " POSTES (" + S.postes.slice(0, 8).join(",") + (S.postes.length > 8 ? "..." : "") + ")", k(S.comprimento, 1), h(S.corrente) ? k(S.corrente, 2) : "PENDENTE", h(S.dUpct) ? k(S.dUpct, 2) + " %" : "PENDENTE", S.status === "atende-informado" ? "ATENDE O LIMITE INFORMADO" : (S.status === "nao-atende-informado" ? "NAO ATENDE O LIMITE" : (S.status === "sem-limite" ? "SEM LIMITE INFORMADO" : "PENDENTE"))]; });
if (Q.length) { E.tabela(G.x + 4, L, [{ t: "CIRC.", w: 16 }, { t: "POSTES", w: 70 }, { t: "L (m)", w: 24 }, { t: "I (A)", w: 24 }, { t: "QUEDA", w: 30 }, { t: "SITUACAO", w: 110 }], Q.slice(0, 18), { fs: F.nota * 0.8, fsc: F.nota * 0.8, hl: 5 }); L += 6 + Math.min(Q.length, 18) * 5 + 6; }
E.texto(G.x + 4, L, "PENDENCIAS", F.nota, { peso: 0.2 }); L += 5;
var R = {}; f(H.pendencias).forEach(function (S) { if (R[S]) return; R[S] = 1; if (L < G.y + G.h - 6) { E.texto(G.x + 6, L, ("- " + S).toUpperCase().slice(0, 190), F.nota * 0.75, { cor: n }); L += 4.4; } });
return { escala: "-" };
}
function A(D, E) {
var F = D.ilum, G = [];
f(F.pendencias).concat(f(E.avisos)).forEach(function (H) { G.push({ t: H, cor: n }); });
return [
{ titulo: "NOTAS GERAIS", numerar: true, itens: [
"Iluminancia horizontal ponto a ponto: E = I(gama,C).cos3(gama)/H2, somada de todas as luminarias, sobre a pista e as calcadas, no plano do terreno plano sob a luminaria.",
"Curva de distribuicao lida do arquivo fotometrico do fabricante (IES LM-63 ou LDT) carregado pelo projetista; nenhuma luminaria generica e usada.",
"Convencao: C0 no sentido das estacas crescentes para o poste esquerdo, C90 para a rua; o poste direito e a mesma luminaria girada 180 graus.",
"Valores mantidos = iniciais x fator de manutencao informado. Sem o fator, saem so os iniciais.",
"NBR 5101 NAO esta na biblioteca da RA: os requisitos sao os INFORMADOS pelo projetista (fonte nao conferida) e o resultado e NAO VERIFICADO CONTRA A NORMA.",
"Rede: queda de tensao pela potencia informada, reatancia desprezada, alimentacao no 1o poste de cada circuito; dados da concessionaria informados pelo projetista. Sem codigo SINAPI escolhido." ] },
{ titulo: "PENDENCIAS E AVISOS", numerar: false, itens: G.length ? G : ["Sem pendencias registradas."] }];
}
function B(D, E) {
E = E || {};
var F = [], G = c(), H = d();
if (!G || !H || !H.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) nao carregado."] };
if (!D || !D.ilum || !D.ilum.ok || !D.ilum.op || !D.ilum.postes) return { ok: false, folhas: [], avisos: ["Sem iluminacao resolvida: posicione os postes antes de gerar as pranchas."] };
var I = "A1", J = H.geometria(I, "paisagem", "RA"), K = G.estilo(E.padrao), L = G.Desenho;
var M = [{ id: "geral", titulo: "PLANTA GERAL DA ILUMINACAO", fn: x }, { id: "foto", titulo: "PLANTA FOTOMETRICA", fn: y }, { id: "quadro", titulo: "QUADRO DA ILUMINACAO", fn: z }];
var N = g(E.codigo).trim() || "ILUM", O = (g(E.revisao).trim() || "R00").toUpperCase(), P = g(E.data).trim() || m(), Q = O.replace(/^R/i, "") || "00";
var R = E.empresa, S = R && typeof R === "object" ? R : null, T = M.length, U = [];
M.forEach(function (Y, Z) {
var _ = new L(K, null), $ = { D: _, E: K, geo: J, d: D, avisos: F, opcoes: E }, aa = {};
try { aa = Y.fn($) || {}; } catch (ba) { F.push("Folha " + l(Z + 1) + " (" + Y.titulo + "): " + (ba && ba.message ? ba.message : ba)); _.texto(J.area.x + 10, J.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (ba && ba.message ? ba.message : ba), K.T.nota, {}); }
U.push({ def: Y, D: _, escala: aa.escala || "INDICADA", rotulo: l(Z + 1) });
});
var V = A(D, { avisos: F });
var W = H.normalizar({ id: "ilum", nome: "Iluminacao viaria", formato: I, orientacao: "paisagem", origem: "ilum",
carimbo: { modelo: "RA", empresa: S ? "" : g(R), responsavel: g(E.responsavel), registro: g(E.registro), titulo: g(E.tituloProfissional), obra: g(E.obra), proprietario: g(E.proprietario),
contratante: g(E.contratante), local: g(E.local), codigo: N, data: P, revisoes: [[Q, g(E.descricaoRevisao) || "EMISSAO INICIAL - ILUMINACAO VIARIA", P]] },
folhas: U.map(function (Y, Z) { return { id: Y.def.id, n: Z + 1, conteudo: Y.def.titulo, escala: Y.escala, numero: N + " " + O }; }) });
var X = [];
U.forEach(function (Y, Z) {
var _ = new L(K, null), $ = W.folhas[Z], aa = J.papel.w, ba = J.papel.h, ca = J.moldura;
_.ret(ca.x, ca.y, ca.w, ca.h, "MET-MOLDURA");
if (!G.colunaNotas(_, J, V) && Z === 0) F.push("As notas nao cabem na coluna da direita com a letra minima do padrao: conferir.");
G.carimbo(_, W, $, J, S, E.logo || null, Y.rotulo + "/" + l(T));
var da = N + "-ILU-" + Y.rotulo;
var ea = '<svg xmlns="http://www.w3.org/2000/svg" width="' + i(aa) + 'mm" height="' + i(ba) + 'mm" viewBox="0 0 ' + i(aa) + " " + i(ba) + '" font-family="' + G.FONTE + '" data-folha="' + Y.def.id + '" data-numero="' + j(da) + '">' +
"<title>" + j(da + " - " + Y.def.titulo + " - " + O) + "</title>" + '<rect x="0" y="0" width="' + i(aa) + '" height="' + i(ba) + '" fill="#fff"/>' + '<g data-corpo="1">' + Y.D.svg() + "</g>" + _.svg() + "</svg>";
X.push({ id: Y.def.id, rotulo: Y.rotulo, numero: da, titulo: Y.def.titulo, formato: I, escala: Y.escala, svg: ea, caixas: Y.D.tb.concat(_.tb), area: J.area });
});
X.forEach(function (Y) { if (/NaN|undefined/.test(Y.svg)) F.push("Folha " + Y.numero + ": ha valor invalido (NaN/undefined) no desenho."); });
return { ok: true, folhas: X, avisos: F };
}
var C = { VERSAO: 1, gerar: B };
a.InfIlumPranchas = C;
if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
