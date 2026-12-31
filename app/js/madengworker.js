/*RA:9e5b8340d16579dbb4d9766c70093f58:581a6c8cfe94d48d10dc4bd1f47ffe8e*/
(function (a) {
"use strict";
var b = typeof a.importScripts === "function" && typeof a.document === "undefined";
var c = ["acoisopletas.js", "acoanalise.js", "acocargas.js", "acovento.js", "madmateriais.js", "madviga.js", "maddim7190.js", "madtipologias.js", "madligacoes.js",
"madauditor.js", "maddeck.js", "maddimensionar2.js", "madengentrada.js", "madorcamento.js", "madt3.js", "madt3calc.js", "madt3lig.js", "madt3saidas.js", "madt3l.js", "madt3lcalc.js", "madt3llig.js", "madt3lsaidas.js", "madt3tu.js", "madt3tumembros.js", "madt3tucalc.js", "madt3tulig.js", "madt3tusaidas.js", "madt4.js", "madt4calc.js", "madt4lig.js", "madt4saidas.js",
"madt5.js", "madt5calc.js", "madt5lig.js", "madt5saidas.js",
"madencaixe.js", "madencaixetip.js", "madtelhadodesenhado.js",
"madligcalc.js", "madwoodframe.js", "woodframequadro.js", "woodframecalc.js"];
var d = { "acoisopletas.js": "AcoIsopletas", "acoanalise.js": "AcoAnalise", "acocargas.js": "AcoCargas", "acovento.js": "AcoVento", "madmateriais.js": "MadMateriais", "madviga.js": "MadViga",
"maddim7190.js": "MadDim", "madtipologias.js": "MadTipologias", "madligacoes.js": "MadLig", "madauditor.js": "MadAuditor", "maddeck.js": "MadDeck", "maddimensionar2.js": "MadDimensionar2",
"madengentrada.js": "MadEngEntrada", "madorcamento.js": "MadOrcamento", "madt3.js": "MadT3", "madt3calc.js": "MadT3Calc", "madt3lig.js": "MadT3Lig", "madt3saidas.js": "MadT3Saidas", "madt3l.js": "MadT3L", "madt3lcalc.js": "MadT3LCalc", "madt3llig.js": "MadT3LLig", "madt3lsaidas.js": "MadT3LSaidas", "madt3tu.js": "MadT3TU", "madt3tumembros.js": "MadT3TUMembros", "madt3tucalc.js": "MadT3TUCalc", "madt3tulig.js": "MadT3TULig", "madt3tusaidas.js": "MadT3TUSaidas", "madt4.js": "MadT4", "madt4calc.js": "MadT4Calc", "madt4lig.js": "MadT4Lig", "madt4saidas.js": "MadT4Saidas",
"madt5.js": "MadT5", "madt5calc.js": "MadT5Calc", "madt5lig.js": "MadT5Lig", "madt5saidas.js": "MadT5Saidas",
"madencaixe.js": "MadEncaixe", "madencaixetip.js": "MadEncaixeTip", "madtelhadodesenhado.js": "MadTelhadoDes",
"madligcalc.js": "MadLigCalc", "madwoodframe.js": "MadWoodFrame", "woodframequadro.js": "WoodFrameQuadro", "woodframecalc.js": "WoodFrameCalc" };
var e = ["preparar", "deck", "dimensionar", "ligacoes", "fonte", "auditoria", "orcamento"];
var f = { preparar: "Montando o modelo, as cargas e o vento (NBR 6123, com vento oblíquo e abertura dominante)", dimensionar: "Dimensionando as seções no catálogo e verificando (NBR 7190, 2ª ordem)",
deck: "Deck: tábuas, barrotes, vigas, pilaretes, estabilidade lateral, guarda-corpo e escada (NBR 7190-1, 6120, 14718)", ligacoes: "Ligações: pinos, chapas, placa de base e chumbadores", fonte: "Lista de peças com geometria", auditoria: "Pente-fino do projeto (peças sem apoio, esbeltez, verga, reforço)", orcamento: "Itens do orçamento, com preço e fonte" };
function g(w) { return a[w] || null; }
function h(w) { return JSON.parse(JSON.stringify(w)); }
function i(w, x) {
var y = g("MadEngEntrada") || (typeof require === "function" ? require("./madengentrada.js") : null), z = y.toProj(w, x);
var A = z.t7 ? h(z.t7) : null;
return { proj: z.proj, partida: z.partida, t7: A, terreno: { const: y.num(w.t7 && w.t7.terrenoConst, 0), pts: (w.t7 && w.t7.terrenoPts) || "" }, extras: z.extras,
precos: h(w.precos || {}), bdi: w.bdi, soDeck: w.tip === "T7", deck: w.deck ? h(w.deck) : null, t2: !!z.t2, t3: !!z.t3, t4: !!z.t4, t5: !!z.t5, sistema: z.sistema || null, nome: w.obra.nome || "", opcao: z.opcao.id, nomeOpcao: z.opcao.nome };
}
function j(w, x) {
var y = g("MadDimensionar2") || require("./maddimensionar2.js"), z = g("MadEngEntrada") || require("./madengentrada.js"), A = g("MadOrcamento") || require("./madorcamento.js");
var B = Date.now(); function C(P, Q) { if (x) { var R = Q || {}; R.etapa = P; R.ms = Date.now() - B; x(R); } }
C("preparar");
var D = h(w.proj), E = z.terrenoFn({ t7: { terrenoConst: w.terreno && w.terreno.const, terrenoPts: w.terreno && w.terreno.pts } });
var F = w.t7 ? h(w.t7) : null;
if (F) F.decks.forEach(function (P) { if (P.modo !== "retangulo") P.terreno = E; });
if (w.soDeck) return n(w, F, E, C, B, A);
if (w.t2) return m(w, D, C, B, y, A);
if (w.t4) return (g("MadT4Saidas") || require("./madt4saidas.js")).rodar(w, D, C, B, A);
if (w.t3 && D.params && D.params.planta === "TU") return (g("MadT3TUSaidas") || require("./madt3tusaidas.js")).rodar(w, D, C, B, A);
if (w.t3 && D.params && D.params.planta === "L") return (g("MadT3LSaidas") || require("./madt3lsaidas.js")).rodar(w, D, C, B, A);
if (w.t3) return (g("MadT3Saidas") || require("./madt3saidas.js")).rodar(w, D, C, B, A);
if (w.t5) return (g("MadT5Saidas") || require("./madt5saidas.js")).rodar(w, D, C, B, A);
var G = 0, H = null;
if (F) { C("deck"); H = k(w, F, E); F = H.resultado.params; }
C("dimensionar", { it: 0 });
var I = y.projetarT1(D, w.partida, { t7: F, deckPecas: H ? H.fonte.pecas : null, terreno: E, aoIterar: function (P, Q, R) { G = P + 1; C("dimensionar", { it: G, pior: R, sec: Q }); } });
C("auditoria");
var J = I.resultado, K = D._pad || {}, L = I.fonte.pecas;
C("orcamento");
var M = A.orcar({ opcao: w.opcao, nome: w.nomeOpcao, pecas: L, ligacoes: I.ligacoes, secoes: I.secoes, teto: (K.params || D.params).teto, extras: w.extras, precos: w.precos, bdi: w.bdi, deck: H ? (g("MadDeck") || require("./maddeck.js")).paraOrcamento(H.resultado, H.ligacoes) : null });
var N = K._vento || D._vento || {};
var O = {
ok: !I.semSolucao && (!I.ligacoes || I.ligacoes.ok !== false) && !(I.auditoria && I.auditoria.achados.length), semSolucao: !!I.semSolucao, opcao: w.opcao, nomeOpcao: w.nomeOpcao,
secoes: I.secoes, iteracoes: I.historico.length, pior: y.piorPorGrupo(J), grupos: J.grupos, flechas: J.flechas, contraflechaV: J.contraflechaV || null, flechasMm: J.flechasMm || null, fragil: J.fragil || null, reacoes: J.reacoes, lig: J.lig, fitaNmax: J.fitaNmax, DZ: J.DZ,
nTercas: J.nTercas, combinacoes: J.combinacoes, avisos: J.avisos || [], avisosAnalise: J.avisosAnalise || [], v0: N.v0 != null ? N.v0 : (N.entrada && N.entrada.v0) || null,
ligacoes: I.ligacoes, fonte: I.fonte, t7: I.t7 ? { areas: I.t7.areas, apoiosDiretos: I.t7.apoiosDiretos } : null, auditoria: I.auditoria || { achados: [], porRegra: {}, ok: true },
orcamento: M, ms: Date.now() - B
};
O.memoria = { vento: N.ok ? { memoria: N.memoria, edicoes: N.edicoes, avisos: N.avisos, v0: N.v0, s1: N.s1, s2: N.s2, s3: N.s3, vk: N.vk, q: N.q, cpi: N.cpi, excentricidade: N.excentricidade,
casos: (N.casos || []).map(function (P) { return { id: P.id, nome: P.nome, direcao: P.direcao, cpi: P.cpi, cpiMotivo: P.cpiMotivo, q: P.q }; }), geometria: N.geometria, norma: N.norma, edicao: N.edicao } : null,
cargas: K.cargas || null, pesoMLC: K.pesoMLC, classe: K.classe, umidade: K.umidade, limVao: K.limVao, limBalanco: K.limBalanco, vento_entrada: D.vento ? { local: D.vento.local, s1: D.vento.s1, categoria: D.vento.categoria, grupoS3: D.vento.grupoS3 } : null };
if (O.v0 == null && N.v0 != null) O.v0 = N.v0;
if (H) l(O, H);
return O;
}
function k(w, x, y) {
var z = g("MadDeck") || require("./maddeck.js"), A = w.deck || {}, B = { params: x, umidade: A.umidade || 4, classe: (w.proj && w.proj.classe) || A.classe || "mlc:GL24h" };
if (w.proj && w.proj.vento) B.vento = h(w.proj.vento);
["guardaCorpo", "cargas", "lateral", "tabua", "limites", "limVao", "limBalanco"].forEach(function (G) { if (A[G] != null) B[G] = h(A[G]); });
function C(G) { if (G == null || String(G).trim() === "") return null; var H = Number(String(G).replace(",", ".")); return isFinite(H) ? H : null; }
if (B.guardaCorpo) { var D = {}; if (B.guardaCorpo.regiao) D.regiao = String(B.guardaCorpo.regiao).toUpperCase(); if (C(B.guardaCorpo.h) != null) D.h = C(B.guardaCorpo.h); Object.keys(B.guardaCorpo).forEach(function (G) { if (G !== "regiao" && G !== "h") D[G] = B.guardaCorpo[G]; }); B.guardaCorpo = D; }
if (B.cargas) { var E = {}; Object.keys(B.cargas).forEach(function (G) { var H = C(B.cargas[G]); if (H != null) E[G] = H; }); B.cargas = E; }
if (B.lateral) { var F = {}; Object.keys(B.lateral).forEach(function (G) { if (G === "topoTravado") F[G] = !!B.lateral[G]; else if (typeof B.lateral[G] === "object") F[G] = B.lateral[G]; else { var H = C(B.lateral[G]); if (H != null) F[G] = H; } }); B.lateral = F; }
if (A.estab && x && x.decks) x.decks.forEach(function (G) { var H = G.modo === "retangulo"; if (A.estab === "base") { if (H) G.pilar.engastado = true; else G.pilarEngastado = true; } else if (A.estab === "amarracao") { G.amarracaoEdificacao = true; if (H) { G.pilar.engastado = false; delete G.pilar.contraventamento; delete G.pilar.cv; } else G.pilarEngastado = false; } else if (A.estab === "mf") { if (H) { G.pilar.engastado = false; delete G.pilar.contraventamento; delete G.pilar.cv; } else G.pilarEngastado = false; G.amarracaoEdificacao = false; } });
return z.projetar(B, { terreno: y });
}
function l(w, x) {
var y = x.resultado, z = 0;
Object.keys(y.pior).forEach(function (A) { if (y.pior[A] > z) z = y.pior[A]; });
w.deck = { umidade: y.q.umidade, classe: y.q.classe, etaMax: z, pior: y.pior, semSolucao: !!x.semSolucao, secoes: x.secoes, ligacoes: x.ligacoes, avisos: x.avisos, memorial: (g("MadDeck") || require("./maddeck.js")).memorial(y),
guardaCorpo: y.guardaCorpo ? { dados: y.guardaCorpo.dados, fixacao: y.guardaCorpo.fixacao, montante: y.guardaCorpo.montante, deslocamento: y.guardaCorpo.deslocamento, corrimao: y.guardaCorpo.corrimao, reguas: y.guardaCorpo.reguas } : null,
reacoes: y.reacoes, premissas: y.premissas, hPilareteMax: y.hPiletreMax, q: { guardaCorpo: y.q.guardaCorpo, lateral: y.q.lateral, cargas: y.q.cargas, tabua: y.q.tabua, pesoMLC: y.q.pesoMLC }, trechosGC: y.params.guardaCorpo, escadaParams: y.params.escada ? { longarinas: y.params.escada.longarinas || null, degraus: y.params.escada.degraus, material: y.params.escada.material || null, vao: y.params.escada.vao || null, largura: y.params.escada.largura || null, degrau: y.params.escada.degrau || null } : null,
escada: y.escada, decks: Object.keys(y.decks).reduce(function (A, B) { var C = y.decks[B]; A[B] = { H: C.H, estabilidade: C.estabilidade, pior: C.pior, tabua: C.tabua, pilaretes: C.pilaretes.map(function (D) { return { id: D.id, tipo: D.tipo, L0: D.L0, eta: D.eta, apoio: D.apoio, h: D.h, NG: D.NG, NQ: D.NQ, N1: D.N1, N2: D.N2, M2: D.M2, Hd: D.Hd, peso: D.peso, circ: D.circ, b: D.b, classe: D.classe, beta: D.beta, geo: D.geo || null, eng: D.eng, base: D.base ? { ok: D.base.ok, eta: D.base.eta, f90: D.base.f90 || null, grupo: D.base.grupo || null } : null, Fmf: D.Fmf }; }), pedestais: JSON.parse(JSON.stringify(C.pedestais || [])), geo: C.geo ? JSON.parse(JSON.stringify(C.geo)) : null, maoFrancesa: C.maoFrancesa || null, contraventamento: C.contraventamento ? JSON.parse(JSON.stringify(C.contraventamento)) : null, muretas: (C.muretas || []).map(function (D) { return { id: D.id, L: D.L, eta: D.eta, reacao_kN_por_m: D.reacao_kN_por_m }; }), amarracao: C.amarracao || null, escadaCargas: C.escada || [], alturaDeck: C.alturaDeck,
vigas: C.vigas.map(function (D) { return { id: D.id, L: D.L, b: D.b, h: D.h, eta: isFinite(D.eta) ? D.eta : 99, apoios: D.apoios, borda: !!D.borda }; }), barrotes: C.barrotes.length ? { n: C.barrotes.length, b: C.barrotes[0].b, h: C.barrotes[0].h, etaMax: C.pior.barrote.eta, balancoMax: Math.max.apply(null, C.barrotes.map(function (D) { return D.balanco || 0; })) } : null }; return A; }, {}) };
(x.avisos || []).forEach(function (A) { if (w.avisos.indexOf(A) < 0) w.avisos.push(A); });
if (x.auditoria) x.auditoria.achados.forEach(function (A) { if (w.auditoria.achados.some(function (B) { return B.regra === A.regra && B.peca === A.peca; })) return; w.auditoria.achados.push(A); w.auditoria.porRegra[A.regra] = (w.auditoria.porRegra[A.regra] || 0) + 1; });
if (x.ligacoes) x.ligacoes.verificacoes.forEach(function (A) { if (!A.ok) w.auditoria.achados.push({ regra: "ligacao-deck", peca: A.nome, mensagem: "Ligação do deck '" + A.nome + "' reprova (η = " + (isFinite(A.eta) ? A.eta.toFixed(2).replace(".", ",") : "sem solução") + ").", correcao: "Aumentar a seção, a chapa de apoio ou o número de parafusos e recalcular.", gravidade: "critica" }); });
w.ok = w.ok && !w.auditoria.achados.length;
}
function m(w, x, y, z, A, B) {
var C = g("MadTipologias") || require("./madtipologias.js"), D = 0;
y("dimensionar", { it: 0 });
var E = A.projetarT2(x, w.partida, { auditor: true, voltasBase: 2, aoIterar: function (O, P, Q) { D = O + 1; y("dimensionar", { it: D, pior: Q, sec: P }); } });
y("auditoria");
var F = E.resultado, G = x._pad2 || {}, H = C.T2.fonte(G.params, E.secoes, { classe: G.classe }), I = H.info;
var J = H.membros.map(function (O) { return { id: O.id, g: O.g, agua: O.agua || null, tes: O.tes == null ? null : O.tes, rf: O.rf == null ? null : O.rf, p0: O.p0, p1: O.p1, nos: O.nos || [], face: O.face || null, oitao: !!O.oitao }; });
y("orcamento");
var K = B.orcarT2({ opcao: w.opcao, nome: w.nomeOpcao, pecas: E.fonte.pecas, params: G.params, secoes: E.secoes, ligacoes: E.ligacoes, ligacoesT2: E.ligacoesT2, extras: w.extras, precos: w.precos, bdi: w.bdi });
var L = G._vento || x._vento || {};
var M = (F.avisos || []).slice();
if (E.ligacoesT2 && E.ligacoesT2.avisos) E.ligacoesT2.avisos.forEach(function (O) { M.push(O); });
M.push("T2: vergas de vidro e caibros secundários não são modelados; a torção por excentricidade do vento (6.6) é modelada (M13); o vento oblíquo NÃO é montado (a Tabela 5 não traz coeficientes oblíquos para duas águas).");
var N = {
ok: !E.semSolucao && (!E.ligacoes || E.ligacoes.ok !== false) && (!E.ligacoesT2 || E.ligacoesT2.ok !== false) && !(E.auditoria && E.auditoria.achados.length), semSolucao: !!E.semSolucao, tipologia: "T2", sistema: w.sistema,
opcao: w.opcao, nomeOpcao: w.nomeOpcao, secoes: E.secoes, iteracoes: E.historico.length, pior: E.pior || A.piorPorGrupo(F), grupos: F.grupos, flechas: F.flechas, flechasMm: F.flechasMm || null, reacoes: F.reacoes, reacoesAssento: F.reacoesAssento || null,
combinacoes: F.combinacoes, avisos: M, avisosAnalise: F.avisosAnalise || [], v0: L.v0 != null ? L.v0 : (L.entrada && L.entrada.v0) || null, cargasTotais: F.cargasTotais || null, QCOB: F.QCOB || null,
ligacoes: E.ligacoes, ligacoesT2: E.ligacoesT2, rigidezBase: E.rigidezBase, fonte: E.fonte, auditoria: E.auditoria || { achados: [], porRegra: {}, ok: true }, orcamento: K, t7: null,
t2: { params: G.params, membros: J, contrav: F.contrav || null, info: { tesouraTipo: I.tesouraTipo || "pratt", nF: I.nF || null, kF: I.kF || null, dzF: I.dzF || null, nBI: I.nBI || null, dzBI: I.dzBI || null, zsBIint: I.zsBIint || null, xs: I.xs, nCol: I.nCol, nH: I.nH, dz: I.dz, lp: I.lp, sc: I.sc, Hp: I.Hp, zsOit: I.zsOit, eE: I.eE, eD: I.eD, tipF: I.tipF, tipB: I.tipB, a: I.a, b: I.b, incl: I.incl, xfr: I.xfr } }, ms: Date.now() - z };
N.memoria = { vento: L.ok ? { memoria: L.memoria, edicoes: L.edicoes, avisos: L.avisos, v0: L.v0, s1: L.s1, s2: L.s2, s3: L.s3, vk: L.vk, q: L.q, cpi: L.cpi, excentricidade: L.excentricidade,
casos: (L.casos || []).map(function (O) { return { id: O.id, nome: O.nome, direcao: O.direcao, cpi: O.cpi, cpiMotivo: O.cpiMotivo, q: O.q }; }), geometria: L.geometria, norma: L.norma, edicao: L.edicao } : null,
cargas: { telha: G.params && G.params.telha && G.params.telha.peso }, pesoMLC: G.pesoMLC, classe: G.classe, umidade: G.umidade, limVao: G.limVao, limBalanco: G.limBalanco, vento_entrada: x.vento ? { local: x.vento.local, s1: x.vento.s1, categoria: x.vento.categoria, grupoS3: x.vento.grupoS3 } : null };
return N;
}
function n(w, x, y, z, A, B) {
var C = g("MadTipologias") || require("./madtipologias.js");
z("deck"); var D = k(w, x, y), E = D.resultado, F = D.fonte.pecas, G = E.fonte;
z("auditoria"); var H = D.auditoria || { achados: [], porRegra: {}, ok: true };
z("orcamento"); var I = B.orcar({ opcao: w.opcao, nome: w.nomeOpcao, pecas: F, ligacoes: {}, secoes: {}, teto: null, extras: w.extras, precos: w.precos, bdi: w.bdi, deck: (g("MadDeck") || require("./maddeck.js")).paraOrcamento(E, D.ligacoes) });
var J = { ok: !H.achados.length && !D.semSolucao && (!D.ligacoes || D.ligacoes.ok !== false), soDeck: true, semSolucao: !!D.semSolucao, opcao: w.opcao, nomeOpcao: w.nomeOpcao, secoes: null, iteracoes: D.historico.length, pior: D.pior || {}, grupos: {}, flechas: {}, reacoes: {}, lig: null, ligacoes: null,
fonte: { pecas: F, volume_por_material_m3: C.volumePorMaterial(F) }, t7: { areas: G.areas, apoiosDiretos: G.apoiosDiretos }, auditoria: { achados: H.achados.slice(), porRegra: H.porRegra, ok: H.ok }, orcamento: I, avisos: [], avisosAnalise: [], ms: Date.now() - A };
l(J, D); J.ligacoesDeck = D.ligacoes; return J;
}
function o(w) {
var x = g("MadTelhadoDes") || require("./madtelhadodesenhado.js");
return x.paraTexto(x.calcularMotor(w));
}
function p(w) {
var x = g("WoodFrameCalc") || (typeof require === "function" ? require("./woodframecalc.js") : null);
if (!x) throw new Error("js/woodframecalc.js não carregou");
return JSON.stringify(x.calcular(w));
}
var q = { MOTORES: c, GLOBAL_DE: d, ETAPAS: e, NOME_ETAPA: f, solicitacao: i, rodar: j, geometria: o, woodframe: p, _projetarDeck: k, _anexarDeck: l };
if (!b) {
a.MadEngWorker = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
return;
}
var r = null, s = [], t = "";
try { var u = /[?&]v=([^&]+)/.exec(String(a.location && a.location.search || "")); if (u) t = "?v=" + u[1]; } catch (w) {}
function v() {
if (r) return; r = [];
c.forEach(function (w) { try { a.importScripts(w + t); r.push(w); } catch (x) { s.push(w); } });
}
a.MadEngWorker = q;
a.onmessage = function (w) {
var x = w.data || {}, y = Date.now();
try {
v();
if (x.tipo === "calcular") {
a.postMessage({ tipo: "motores", id: x.id, carregados: r, faltam: s });
if (s.length) { a.postMessage({ tipo: "erro", id: x.id, mensagem: "Não carregou: " + s.join(", ") }); return; }
var z = j(x.sol, function (C) { C.tipo = "progresso"; C.id = x.id; a.postMessage(C); });
a.postMessage({ tipo: "fim", id: x.id, ms: Date.now() - y, texto: JSON.stringify(z) });
} else if (x.tipo === "geometria") {
if (s.length) { a.postMessage({ tipo: "erro", id: x.id, mensagem: "Não carregou: " + s.join(", ") }); return; }
var A = o(x.motor);
a.postMessage({ tipo: "fim-geometria", id: x.id, ms: Date.now() - y, texto: A });
} else if (x.tipo === "woodframe") {
if (s.length) { a.postMessage({ tipo: "erro", id: x.id, mensagem: "Não carregou: " + s.join(", ") }); return; }
var B = p(x.entrada);
a.postMessage({ tipo: "fim-woodframe", id: x.id, ms: Date.now() - y, texto: B });
}
} catch (C) {
a.postMessage({ tipo: "erro", id: x.id, mensagem: C && C.message ? C.message : String(C), pilha: C && C.stack ? String(C.stack).slice(0, 1200) : "" });
}
};
})(typeof window !== "undefined" ? window : (typeof self !== "undefined" ? self : (typeof global !== "undefined" ? global : this)));
