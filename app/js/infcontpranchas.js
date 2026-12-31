/*RA:e27afce7346c86a2c7c0ae233e2f241b:3604295617b4066ce43ebb88b732c445*/
(function (a) {
"use strict";
function b(w, x) { if (a[w]) return a[w]; if (typeof require === "function") { try { return require(x); } catch (y) {} } return null; }
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("Prancha", "./prancha.js"); }
function e(w) { return Array.isArray(w) ? w : []; }
function f(w) { return w == null ? "" : String(w); }
function g(w) { return typeof w === "number" && isFinite(w); }
function h(w) { return g(w) ? String(Math.round(w * 1000) / 1000) : "NaN"; }
function i(w) { return f(w).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function j(w, x) { return w != null && g(Number(w)) ? (Math.round(Number(w) * Math.pow(10, x)) / Math.pow(10, x)).toFixed(x).replace(".", ",") : "PENDENTE"; }
function k(w) { return ("0" + w).slice(-2); }
function l() { var w = new Date(); return k(w.getDate()) + "/" + k(w.getMonth() + 1) + "/" + w.getFullYear(); }
var m = "#c00000", n = [20, 25, 50, 75, 100, 125, 150, 200, 250, 500, 750, 1000], o = { gravidade: "GRAVIDADE", flexao: "FLEXAO (L/T)", gabiao: "GABIAO" };
function p(w) {
var x = b("InfCont", "./infcont.js"), y = b("InfContMuro", "./infcontmuro.js"), z = b("InfContEstab", "./infcontestab.js"), A = w.cont, B = A.op, C = w.analise || x.analisar(B), D = w.muro || null;
if (!D && B.muro && y) D = y.verificar(x.muroEfetivo(B), x.contexto(B));
return { C: x, Mu: y, Es: z, el: A, o: B, an: C, mv: D, P: z.perfilDe(x.perfilAnalise(B)), Pe: z.perfilDe(B.perfilExist) };
}
function q(w) {
var x = w.D, y = w.E.T, z = w.geo.area, A = w.S, B = A.o, C = A.el._g, D;
x.texto(z.x + 4, z.y + 8, "SECAO DE ANALISE " + f(A.el.nome).toUpperCase() + " - TALUDE E CIRCULO CRITICO", y.titulo, { peso: 0.3 });
var E = A.an, F = E.M || null, G = B.metodo === "fellenius" ? "fellenius" : "bishop", H = E.ok ? E[G] : null, I = H && H.circulo;
var J = A.C.janelaVista(B, E, A.el) || { x0: A.P.xmin, x1: A.P.xmax, y0: Math.min.apply(null, A.P.Y), y1: Math.max.apply(null, A.P.Y) }, K = J.x0, L = J.x1, M = J.y0, N = J.y1;
var O = Math.max(L - K, 1), P = Math.max(N - M, 1), Q = z.x + 24, R = z.y + 16, S = z.w - 24 - 70, T = z.h - 16 - 40, U = n[n.length - 1];
for (D = 0; D < n.length; D++) if (O * 1000 / n[D] <= S - 8 && P * 1000 / n[D] <= T - 14) { U = n[D]; break; }
var V = 1000 / U, W = Q + (S - O * V) / 2, X = R + T - 6 - (T - 12 - P * V) / 2;
function Y(oa, pa) { return [W + (oa - K) * V, X - (pa - M) * V]; }
x.ret(Q, R, S, T, "MET-TABELA");
var Z = [Q + 1, R + 1, Q + S - 1, R + T - 1];
var _ = e(B.camadas), $ = [];
_.forEach(function (oa, pa) { if (pa > 0 && g(oa.topo) && oa.topo > M && oa.topo < N) { var qa = Y(K, oa.topo), ra = Y(L, oa.topo); x.linha(qa[0], qa[1], ra[0], ra[1], "MET-FINA", ' stroke-dasharray="3 1.5"'); $.push([oa, oa.topo]); } });
_.forEach(function (oa, pa) { var qa = pa === 0 ? Math.min(N, N) : oa.topo, ra = pa + 1 < _.length ? _[pa + 1].topo : M; if (!g(qa) || !g(ra)) return; var sa = (Math.min(qa, N) + Math.max(ra, M)) / 2, ta = Y(L, sa); x.textoLivre([ta[0] - 4, ta[1]], f(oa.nome || ("CAMADA " + (pa + 1))).toUpperCase() + " g " + j(oa.gamma, 1) + " c " + j(oa.c, 1) + " f " + j(oa.phi, 1), y.nota * 0.72, Z, { passo: 0.5, al: "D" }); });
if (B.fundo != null) { var aa = Y(K, B.fundo), ba = Y(L, B.fundo); x.linha(aa[0], aa[1], ba[0], ba[1], "MET-FINA"); x.textoLivre([aa[0] + 22, aa[1] - 2], "FUNDO DO MODELO " + j(B.fundo, 2), y.nota * 0.72, Z, { passo: 0.5 }); }
function ca(oa) { var pa = A.C.recorte(oa, K, L), qa = [], ra; for (ra = 0; ra + 1 < pa.length; ra += 2) qa.push(Y(pa[ra], pa[ra + 1])); return qa; }
var da = ca(B.perfilExist); if (da.length > 1) x.poli(da, "MET-CONTEXTO", false);
var ea = ca(A.C.perfilAnalise(B)); if (ea.length > 1) x.poli(ea, "MET-PRINCIPAL", false);
if (B.agua && B.agua.modo === "piezo" && e(B.agua.pts).length >= 4) { var fa = ca(B.agua.pts); if (fa.length > 1) x.poli(fa, "MET-FINA", false, ' stroke-dasharray="2 1"'); if (fa.length > 1) x.textoLivre([fa[0][0] + 6, fa[0][1] - 3], "NIVEL D'AGUA (LINHA PIEZOMETRICA)", y.nota * 0.72, Z, { passo: 0.5 }); }
e(B.sobrecarga).forEach(function (oa) { var pa = Y(oa.x0, A.Es.yEm(A.P, oa.x0, true) || N), qa = Y(oa.x1, A.Es.yEm(A.P, oa.x1, true) || N); x.linha(pa[0], pa[1] - 6, qa[0], qa[1] - 6, "MET-SECUNDARIO"); x.textoLivre([(pa[0] + qa[0]) / 2, pa[1] - 9], "q = " + j(oa.q, 1) + " kPa", y.nota * 0.72, Z, { passo: 0.5 }); });
(C.partes || []).forEach(function (oa) { x.poli(oa.poly.map(function (pa) { return Y(pa[0], pa[1]); }), "MET-PRINCIPAL", true); });
if (I) {
var ga = 80, ha = A.Es.superficie(H, ga).map(function (oa) { return Y(oa[0], oa[1]); });
x.poli(ha, "MET-EIXO", false);
var ia = Y(I.xc, I.yc), ja = ha[0], ka = ha[ha.length - 1];
if (ia[1] > R + 2) { x.circ(ia[0], ia[1], 1, "MET-EIXO"); x.linha(ia[0], ia[1], ha[Math.round(ga / 2)][0], ha[Math.round(ga / 2)][1], "MET-FINA", ' stroke-dasharray="1.5 1"'); }
x.textoLivre([(ja[0] + ka[0]) / 2, Math.max.apply(null, ha.map(function (oa) { return oa[1]; })) + 6], "CIRCULO CRITICO - " + (G === "bishop" ? "BISHOP SIMPLIFICADO" : "FELLENIUS") + " - R = " + j(I.R, 2) + " M - FS = " + j(H.FS, 3) + (H.trinca ? " - TRINCA DE TRACAO " + j(H.trinca.z, 2) + " M" + (B.premissas && B.premissas.trinca === "agua" ? " CHEIA D'AGUA" : "") : ""), y.nota * 0.85, Z, { passo: 0.6 });
}
var la = z.y + z.h - 32, ma = [{ t: "METODO", w: 70 }, { t: "FS", w: 24 }, { t: "FS MINIMO", w: 34 }, { t: "SITUACAO", w: 60 }];
function na(oa) { return B.premissas && g(B.premissas.fsTalude) ? (oa >= B.premissas.fsTalude ? "ATENDE" : "NAO ATENDE") : "SEM CRITERIO"; }
x.tabela(z.x + 4, la, ma, ["bishop", "fellenius"].map(function (oa) { var pa = E[oa]; return [(oa === G ? "* " : "") + (oa === "bishop" ? "BISHOP SIMPLIFICADO" : "FELLENIUS"), pa && pa.ok ? j(pa.FS, 3) : "PENDENTE", B.premissas && g(B.premissas.fsTalude) ? j(B.premissas.fsTalude, 2) : "PENDENTE", pa && pa.ok ? na(pa.FS) : "-"]; }), { fs: y.nota * 0.8, fsc: y.nota * 0.8, hl: 5.2 });
x.texto(z.x + 4, R + T + 4, "ESCALA 1:" + U + " - COTAS EM METROS - CINZA = TERRENO EXISTENTE - CHEIO = PERFIL ANALISADO - TRACEJADA = LIMITE DE CAMADA - * = METODO DE DESTAQUE - g kN/M3, c kPA, f GRAUS", y.nota * 0.85, {});
if (!E.ok) x.texto(z.x + 4, la - 4, "SEM RESULTADO DE ESTABILIDADE: " + f(e(E.pendencias).join(" ")).toUpperCase().slice(0, 150), y.nota, { cor: m });
return { escala: "1:" + U };
}
function r(w) {
var x = w.D, y = w.E.T, z = w.geo.area, A = w.S, B = A.o, C = A.mv, D = A.el._g;
x.texto(z.x + 4, z.y + 8, "MURO DE CONTENCAO " + (B.muro ? o[B.muro.tipo] : "") + " - SECAO COTADA E EMPUXO", y.titulo, { peso: 0.3 });
if (!B.muro || !C || !C.ok) { x.texto(z.x + 10, z.y + 24, "SEM MURO VERIFICADO NESTA SECAO" + (C && C.pendencias ? ": " + f(C.pendencias.join(" ")).toUpperCase().slice(0, 160) : ""), y.nota, { cor: m }); return { escala: "-" }; }
var E = C.geometria, F = z.w / 2 - 14, G = z.x + 12, H = z.y + 18, I = z.h - 18 - 70, J = E.B + 2, K = E.H + 1.2, L = n[n.length - 1], M;
for (M = 0; M < n.length; M++) if (J * 1000 / n[M] <= F - 24 && K * 1000 / n[M] <= I) { L = n[M]; break; }
var N = 1000 / L, O = G + 14, P = H + (I + E.H * N) / 2 - 6;
function Q(xa, ya) { return [O + xa * N, P - ya * N]; }
var R = Q(-1, 0), S = Q(E.B + 1, 0); x.linha(R[0], R[1], S[0], S[1], "MET-FINA");
E.partes.forEach(function (xa) { x.poli(xa.poly.map(function (ya) { return Q(ya[0], ya[1]); }), xa.tipo === "muro" ? "MET-PRINCIPAL" : "MET-FINA", true); });
var T = [G, H, G + F, H + I + 18];
var U = Q(0, 0), V = Q(E.B, 0), W = Q(E.B, E.H);
x.cota(U[0], U[1], V[0], V[1], 8, j(E.B * 100, 0) + " (B)");
x.cota(V[0], V[1], W[0], W[1], 10, j(E.H * 100, 0) + " (H)");
var X = B.muro;
if (X.tipo === "gravidade") { var Y = Q(E.B - (X.ar || 0) - X.tc, E.H), Z = Q(E.B - (X.ar || 0), E.H); x.cota(Y[0], Y[1], Z[0], Z[1], -8, j(X.tc * 100, 0) + " (topo)"); }
if (X.tipo === "flexao") { var _ = Q(0, 0), $ = Q(0, X.tb); x.cota(_[0], _[1], $[0], $[1], -10, j(X.tb * 100, 0) + " (sapata)"); }
if (X.tipo === "gabiao") e(X.degraus).forEach(function (xa, ya) { var za = 0, Aa; for (Aa = 0; Aa < ya; Aa++) za += X.degraus[Aa].h; var Ba = Q(0, za), Ca = Q(0, za + xa.h); x.cota(Ba[0], Ba[1], Ca[0], Ca[1], -10 - (ya % 2) * 0, j(xa.h * 100, 0)); });
var aa = C.forcas, ba = Q(E.B, C.empuxo.yE);
x.linha(ba[0] + 14, ba[1], ba[0] + 1, ba[1], "MET-SECUNDARIO"); x.textoLivre([ba[0] + 16, ba[1]], "Eh = " + j(C.empuxo.Eh, 1) + " kN/M (y = " + j(C.empuxo.yE, 2) + ")", y.nota * 0.8, T, { passo: 0.5 });
x.textoLivre([G + F / 2, P + 14], "SECAO DO MURO - ESCALA 1:" + L + " - MEDIDAS EM CM - CORPO DO MURO = TRACO CHEIO, SOLO SOBRE O CALCANHAR = FINO", y.nota * 0.85, T, { passo: 0.5 });
var ca = e(C.empuxo.diagrama), da = z.x + z.w / 2 + 14, ea = F - 20, fa = 1;
ca.forEach(function (xa) { fa = Math.max(fa, (xa.sEf || 0) + (xa.u || 0)); });
var ga = C.empuxo.H || E.H, ha = N, ia = P - ga * N, ja = ga * N, ka = Math.min(ea - 60, 70) / fa;
function la(xa, ya) { return [da + 20 + ya * ka, ia + xa * ha]; }
var ma = la(0, 0), na = la(ga, 0); x.linha(ma[0], ma[1], na[0], na[1], "MET-PRINCIPAL");
var oa = [la(0, 0)]; ca.forEach(function (xa) { oa.push(la(xa.z, Math.max(0, (xa.sEf || 0)) + (xa.u || 0))); }); oa.push(la(ga, 0));
if (ca.length) x.poli(oa, "MET-SECUNDARIO", true);
var pa = [da, H, z.x + z.w - 8, H + I + 18];
x.textoLivre([da + 30, ia - 2], "z = 0", y.nota * 0.75, pa, { passo: 0.5 }); x.textoLivre([da + 30, ia + ja + 6], "z = " + j(ga, 2) + " M (BASE)", y.nota * 0.75, pa, { passo: 0.5 });
var qa = ca.length ? ca[ca.length - 1] : null; if (qa) { var ra = la(qa.z, (qa.sEf || 0) + (qa.u || 0)); x.textoLivre([ra[0] + 6, ra[1] - 4], "s'h + u = " + j((qa.sEf || 0) + (qa.u || 0), 1) + " kPa", y.nota * 0.75, pa, { passo: 0.5 }); }
x.textoLivre([da + ea / 2, P + 14], "DIAGRAMA DE EMPUXO (" + (C.teoria === "coulomb" ? "COULOMB" : "RANKINE") + ", ATIVO) - kPa - RESULTANTE Eh " + j(C.empuxo.Eh, 1) + " Ev " + j(C.empuxo.Ev, 1) + " Ew " + j(C.empuxo.Ew, 1) + " kN/M", y.nota * 0.85, pa, { passo: 0.5 });
var sa = C.tombamento, ta = C.deslizamento, ua = C.base, va = z.y + z.h - 44;
function wa(xa) { return xa === true ? "ATENDE" : (xa === false ? "NAO ATENDE" : "SEM CRITERIO"); }
x.tabela(z.x + 4, va, [{ t: "VERIFICACAO", w: 110 }, { t: "FS / VALOR", w: 40 }, { t: "MINIMO", w: 34 }, { t: "SITUACAO", w: 46 }],
[["TOMBAMENTO (EM TORNO DO PE)", j(sa.FS, 2), sa.min != null ? j(sa.min, 2) : "PENDENTE", wa(sa.ok)], ["DESLIZAMENTO NA BASE", j(ta.FS, 2), ta.min != null ? j(ta.min, 2) : "PENDENTE", wa(ta.ok)],
["TENSAO MAXIMA NA BASE (kPa, " + (ua.ladoMax === "calcanhar" ? "CALCANHAR" : "PE") + ") - e = " + j(ua.e, 2) + " M" + (ua.nucleo ? "" : " - FORA DO NUCLEO"), j(ua.sigMax, 1), ua.sigAdm != null ? j(ua.sigAdm, 1) : "PENDENTE", wa(ua.ok)]], { fs: y.nota * 0.8, fsc: y.nota * 0.8, hl: 5.2 });
return { escala: "1:" + L };
}
function s(w) {
var x = w.D, y = w.E.T, z = w.geo.area, A = w.S, B = A.o, C = A.an, D = A.el.quantitativos || {}, E = z.y + 10, F = B.premissas || {};
x.texto(z.x + 4, E, "QUADRO DA CONTENCAO " + f(A.el.nome).toUpperCase(), y.titulo, { peso: 0.3 }); E += 8;
var G = [["METODO DE ESTABILIDADE", B.metodo === "fellenius" ? "FELLENIUS (ORDINARIO)" : "BISHOP SIMPLIFICADO"], ["FS DO TALUDE (CIRCULO CRITICO)", C.ok ? j(C.FS, 3) : "PENDENTE"], ["FS MINIMO (PREMISSA DO PROJETISTA)", F.fsTalude != null ? j(F.fsTalude, 2) + " - " + f(F.fonteFS || "FONTE NAO INFORMADA").toUpperCase() : "PENDENTE"],
["NBR 11682", "NAO ESTA NA BIBLIOTECA: FS MINIMO = FONTE NAO CONFERIDA"], ["PERFIL ANALISADO", e(B.perfilProj).length >= 4 ? "PROJETO" : "TERRENO EXISTENTE"], ["COMPRIMENTO DO TRECHO", B.comprimento ? j(B.comprimento, 1) + " M" : "NAO INFORMADO (QUANTITATIVOS POR METRO)"]];
x.tabela(z.x + 4, E, [{ t: "ITEM", w: 90 }, { t: "VALOR", w: 160 }], G, { fs: y.nota * 0.85, fsc: y.nota * 0.85, hl: 5 }); E += 6 + G.length * 5 + 6;
var H = [["CORTE (m3/m)", j(D.corteM2, 2)], ["ATERRO (m3/m)", j(D.aterroM2, 2)]]; if (D.muro) { H.push(["MURO " + (o[D.muro.tipo] || "") + " - AREA DA SECAO (m2 = m3/m)", j(D.muro.area, 2)]); H.push(["CONCRETO (m3/m)", j(D.muro.concretoM3m, 2)]); H.push(["GABIAO (m3/m)", j(D.muro.gabiaoM3m, 2)]); H.push(["FORMA (m2/m)", j(D.muro.formaM2m, 2)]); }
H.push(["CODIGOS SINAPI", "TODOS PENDENTES (VINCULAR NO ORCAMENTO)"]);
x.tabela(z.x + 4, E, [{ t: "QUANTITATIVO", w: 90 }, { t: "QUANTIDADE", w: 160 }], H, { fs: y.nota * 0.85, fsc: y.nota * 0.85, hl: 5 }); E += 6 + H.length * 5 + 6;
var I = w.d.sug; if (I && I.ok && e(I.opcoes).length) {
x.texto(z.x + 4, E, "SUGESTOES PARA FS ABAIXO DO MINIMO (PRE-DIMENSIONAMENTO)", y.nota, { peso: 0.2 }); E += 5;
x.tabela(z.x + 4, E, [{ t: "OPCAO", w: 140 }, { t: "FS", w: 24 }, { t: "ATENDE", w: 24 }, { t: "VOLUME m3/m", w: 34 }, { t: "CUSTO", w: 40 }], I.opcoes.map(function (J) { return [f(J.titulo).toUpperCase().slice(0, 62), J.FS != null ? j(J.FS, 3) : "-", J.atende ? "SIM" : "NAO", j(J.volume, 2), J.custo && J.custo.total != null ? "R$ " + j(J.custo.total, 2) : "PENDENTE"]; }), { fs: y.nota * 0.8, fsc: y.nota * 0.8, hl: 5 });
}
return { escala: "-" };
}
function t(w, x) {
var y = [];
e(x.pendencias).concat(e(x.avisos)).forEach(function (z) { y.push({ t: z, cor: m }); });
return [
{ titulo: "NOTAS GERAIS", numerar: true, itens: [
"Estabilidade do talude por fatias, superficie circular, metodo declarado no quadro (Fellenius ou Bishop simplificado); busca do circulo critico em grade de centros e raios com refino. Trinca de tracao no topo do solo coesivo: " + (w && w.cont && w.cont.op && w.cont.op.premissas && w.cont.op.premissas.trinca === "nao" ? "nao considerada, por escolha do projetista." : "considerada, com profundidade por Rankine."),
"Parametros do solo (peso especifico, coesao e angulo de atrito efetivos) informados pelo projetista; a sondagem so da profundidade e o nome da camada.",
"FS minimos, peso especifico do muro, atrito da base e tensao admissivel sao premissas do projetista. A NBR 11682 nao esta na biblioteca da RA: fonte nao conferida.",
"Empuxo de Rankine ou Coulomb (ativo), sem tracao; sobrecarga uniforme; nivel d'agua informado. Sem sismo e sem subpressao na base.",
"Quantitativos sem codigo SINAPI escolhido: vao ao orcamento como PENDENTES. Cotas em metros." ] },
{ titulo: "PENDENCIAS E AVISOS", numerar: false, itens: y.length ? y : ["Sem pendencias registradas."] }];
}
function u(w, x) {
x = x || {};
var y = [], z = c(), A = d();
if (!z || !A || !A.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) nao carregado."] };
if (!w || !w.cont || !w.cont.op || !w.cont._g) return { ok: false, folhas: [], avisos: ["Sem secao de contencao resolvida: crie a secao antes de gerar as pranchas."] };
var B = p(w), C = "A1", D = A.geometria(C, "paisagem", "RA"), E = z.estilo(x.padrao), F = z.Desenho;
var G = [{ id: "secao", titulo: "SECAO E CIRCULO CRITICO", fn: q }, { id: "muro", titulo: "MURO COTADO E EMPUXO", fn: r }, { id: "quadro", titulo: "QUADRO DA CONTENCAO", fn: s }];
var H = f(x.codigo).trim() || "CONTENCAO", I = (f(x.revisao).trim() || "R00").toUpperCase(), J = f(x.data).trim() || l(), K = I.replace(/^R/i, "") || "00";
var L = x.empresa, M = L && typeof L === "object" ? L : null, N = G.length, O = [];
G.forEach(function (T, U) {
var V = new F(E, null), W = { D: V, E: E, geo: D, d: w, S: B, avisos: y, opcoes: x }, X = {};
try { X = T.fn(W) || {}; } catch (Y) { y.push("Folha " + k(U + 1) + " (" + T.titulo + "): " + (Y && Y.message ? Y.message : Y)); V.texto(D.area.x + 10, D.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (Y && Y.message ? Y.message : Y), E.T.nota, {}); }
O.push({ def: T, D: V, escala: X.escala || "INDICADA", rotulo: k(U + 1) });
});
var P = B.el.pendencias.concat(B.an.pendencias || []);
var Q = t(w, { pendencias: P, avisos: y });
var R = A.normalizar({ id: "contencao", nome: "Contencao", formato: C, orientacao: "paisagem", origem: "contencao",
carimbo: { modelo: "RA", empresa: M ? "" : f(L), responsavel: f(x.responsavel), registro: f(x.registro), titulo: f(x.tituloProfissional), obra: f(x.obra), proprietario: f(x.proprietario),
contratante: f(x.contratante), local: f(x.local), codigo: H, data: J, revisoes: [[K, f(x.descricaoRevisao) || "EMISSAO INICIAL - PROJETO DA CONTENCAO", J]] },
folhas: O.map(function (T, U) { return { id: T.def.id, n: U + 1, conteudo: T.def.titulo, escala: T.escala, numero: H + " " + I }; }) });
var S = [];
O.forEach(function (T, U) {
var V = new F(E, null), W = R.folhas[U], X = D.papel.w, Y = D.papel.h, Z = D.moldura;
V.ret(Z.x, Z.y, Z.w, Z.h, "MET-MOLDURA");
if (!z.colunaNotas(V, D, Q) && U === 0) y.push("As notas nao cabem na coluna da direita com a letra minima do padrao: conferir.");
z.carimbo(V, R, W, D, M, x.logo || null, T.rotulo + "/" + k(N));
var _ = H + "-CNT-" + T.rotulo;
var $ = '<svg xmlns="http://www.w3.org/2000/svg" width="' + h(X) + 'mm" height="' + h(Y) + 'mm" viewBox="0 0 ' + h(X) + " " + h(Y) + '" font-family="' + z.FONTE + '" data-folha="' + T.def.id + '" data-numero="' + i(_) + '">' +
"<title>" + i(_ + " - " + T.def.titulo + " - " + I) + "</title>" + '<rect x="0" y="0" width="' + h(X) + '" height="' + h(Y) + '" fill="#fff"/>' + '<g data-corpo="1">' + T.D.svg() + "</g>" + V.svg() + "</svg>";
S.push({ id: T.def.id, rotulo: T.rotulo, numero: _, titulo: T.def.titulo, formato: C, escala: T.escala, svg: $, caixas: T.D.tb.concat(V.tb), area: D.area });
});
S.forEach(function (T) { if (/NaN|undefined/.test(T.svg)) y.push("Folha " + T.numero + ": ha valor invalido (NaN/undefined) no desenho."); });
return { ok: true, folhas: S, avisos: y };
}
var v = { VERSAO: 1, gerar: u };
a.InfContPranchas = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
