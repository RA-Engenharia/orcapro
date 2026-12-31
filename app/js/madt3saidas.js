/*RA:2703de439a8b960191f182d250c6ebfc:8d6b42ec714b293536453ac0d023fab5*/
(function (a) {
"use strict";
function b(A, B) { if (a[A]) return a[A]; if (typeof require === "function") { try { return require(B); } catch (C) { } } return null; }
var c = null, d = null, e = function (A, B) { return (B == null ? Number(A || 0).toFixed(2) : Number(A || 0).toFixed(B)).replace(".", ","); }, f = function (A) { return JSON.parse(JSON.stringify(A)); }, g = function (A, B) { return Math.sqrt(Math.pow(A[0] - B[0], 2) + Math.pow(A[1] - B[1], 2) + Math.pow(A[2] - B[2], 2)); };
function h() { if (!c) { c = b("MadT3", "./madt3.js"); d = c && c._util; } return c; }
function i(A) { return Array.isArray(A) ? A : []; }
function j(A, B) { var C = Math.pow(10, B); return Math.round(A * C + (A >= 0 ? 1e-9 : -1e-9)) / C; }
function k(A) { return String(A == null ? "" : A).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var l = "Exigência de projeto: terça BIAPOIADA entre as tesouras/meias-tesouras; a emenda passante em cada tesoura transmite só a força AXIAL (tirante do arco do espigão); não é emenda rígida (não transmite momento). A telha apoia nas terças; caibros sobre o espigão não estão no modelo.";
var m = "Documento gerado pelo sistema — emissão somente após conferência e ART do responsável técnico";
function n(A) {
h();
var B = b("MadEncaixeTip", "./madencaixetip.js"); if (B && A && A.t3) { try { var C = B.pecasT3(A); if (C.length) return C; } catch (I) { } }
var D = [], E = i(A && A.fonte && A.fonte.pecas), F = (E.filter(function (I) { return /MLC/.test(I.material || ""); })[0] || {}).material || "MLC GL24h (EN 14080)", G = (c && c._nomes) || {};
if (!A || !A.t3) return D;
var H = { P: "Pilar do perímetro", PO: "Pilar de cabeceira", FR: "Frechal", BS: "Banzo superior da tesoura", BI: "Banzo inferior da tesoura", PD: "Montante da tesoura", DG: "Diagonal da tesoura", MS: "Banzo superior da meia-tesoura", MI: "Banzo inferior da meia-tesoura", MP: "Montante da meia-tesoura", MG: "Diagonal da meia-tesoura", E: "Espigão", T: "Terça", CM: "Cumeeira", LB: "Linha do banzo inferior", DX: "Diagonal de contraventamento (águas)", DV: "Diagonal de contraventamento (vertical)", DP: "Diagonal de contraventamento (parede)" };
i(A.t3.membros).forEach(function (I) {
var J = A.secoes && A.secoes[I.g === "DV" ? "DX" : I.g]; if (!H[I.g] || !J || !J.b || !J.h) return;
var K = g(I.p0, I.p1), L = c.upDe(I); D.push({ id: I.id, g: I.g, marca: I.g, grupo: "T3 — " + H[I.g], descricao: H[I.g], material: F, especificacao: "MLC " + j(J.b * 100, 0) + "×" + j(J.h * 100, 0) + " cm", secao: { tipo: "ret", b: J.b, h: J.h }, p0: I.p0, p1: I.p1, up: L, qtd: 1, comprimento_m: K, volume_m3: J.b * J.h * K, unidade: "peça", tes: I.tes, agua: I.agua, bisel: I.bisel });
});
return D;
}
function o(A) {
var B = [];
if (A && A.pinos && A.pinos.ok !== false && A.pinos.n) B.push({ nome: "peça", n: A.pinos.n, pn: A.pinos });
if (A && A.banzo) Object.keys(A.banzo).forEach(function (C) { if (A.banzo[C] && A.banzo[C].pinos && A.banzo[C].pinos.n) B.push({ nome: "banzo " + C, n: A.banzo[C].pinos.n, pn: A.banzo[C].pinos }); });
return B;
}
function p(A, B) {
var C = {}, D = ["BS", "BI", "MS", "MI", "T", "CM", "FR", "P", "PO", "E", "PD", "MP"];
function E(N) { return Math.round(N[0] * 1000) + "," + Math.round(N[1] * 1000) + "," + Math.round(N[2] * 1000); }
function F(N, O) { var P = E(N); (C[P] = C[P] || []).push(O); }
A.forEach(function (N) { F(N.eixo0 || N.p0, N); F(N.eixo1 || N.p1, N); (N.nos || []).forEach(function (O) { F(O, N); }); });
function G(N, O, P) { return (C[E(N)] || []).filter(function (Q) { return Q !== O && P.indexOf(Q.g) >= 0; }).length > 0; }
function H(N) { return [N.eixo0 || N.p0, N.eixo1 || N.p1]; }
function I(N, O) { var P = 0; A.forEach(function (Q) { if (N.indexOf(Q.g) < 0) return; H(Q).forEach(function (R) { if (G(R, Q, O)) P++; }); }); return P; }
var J = 0, K = {}, L = 0;
A.forEach(function (N) { if (N.g === "E") (N.nos || []).forEach(function (O) { if (G(O, N, ["FR"])) J++; }); if (N.g === "FR") H(N).forEach(function (O) { var P = E(O); K[P] = (K[P] || 0) + 1; }); });
A.forEach(function (N) { if (N.g !== "LB") return; var O = {}, P = H(N).concat(N.nos || []); P.forEach(function (Q) { var R = E(Q); if (!O[R] && G(Q, N, D)) { O[R] = 1; L++; } }); });
var M = Object.keys(K).filter(function (N) { return K[N] >= 2; }).length;
return { noPendural: I(["PD"], ["BS", "BI"]) / 2, noDiagonal: I(["DG"], ["BS", "BI"]) / 2, noBanzoSuperior: I(B ? ["PD"] : ["PD", "DG"], ["BS"]), noBanzoInferior: I(B ? ["PD"] : ["PD", "DG"], ["BI"]),
noMP: I(["MP"], ["MS", "MI"]) / 2, noMG: I(["MG"], ["MS", "MI"]) / 2, noMS: I(["MP", "MG"], ["MS"]), noMI: I(["MP", "MG"], ["MI"]),
espigaoCumeeira: 2 * I(["E"], ["CM", "BS", "MS"]), espigaoCanto: 2 * J, cintaCanto: 2 * M, meiaTesoura: 2 * I(["MS"], ["BS"]), pontaMI: I(["MI"], ["BI"]), tercaEspigaoAxial: 2 * I(["T"], ["E"]),
contravDiagonal: 2 * I(["DX", "DV"], D), contravParede: 2 * I(["DP"], D), contravLB: 2 * L, tesouraPilar: 2 * I(["BI", "MI"], ["P", "PO"]), emendaTerca: 2 * A.reduce(function (N, O) { return N + (O.g === "T" ? (O.nos || []).length : 0); }, 0) };
}
function q(A) {
h(); A = A || {};
var B = b("MadOrcamento", "./madorcamento.js"), C = A.pecas || [], D = A.extras || {}, E = A.precos || {}, F = A.bdi == null ? B.BDI_PADRAO : A.bdi, G = A.params || {}, H = A.secoes || {}, I = A.ligacoes || {}, J = (A.ligacoesT3 && A.ligacoesT3.ligacoes) || {}, K = (A.membros || []);
var L = G.a || 0, M = G.b || 0, N = G.incl || 0.3, O = Math.sqrt(1 + N * N), P = G.beiral || 0, Q = B.preco;
function R(za) { var Aa = 0; C.forEach(function (Ba) { if (Ba.marca === za) Aa += Ba.qtd == null ? 1 : Ba.qtd; }); return Aa; }
function S(za) { return K.filter(function (Aa) { return Aa.g === za; }).length; }
var T = 0, U = 0; C.forEach(function (za) { if (/MLC/.test(String(za.material || "")) && za.volume_m3) { T += za.volume_m3; U += B.areaFaces(za); } });
var V = S("P") + S("PO"), W = I.placaBase || { dimensoes_mm: [0, 0], chumbadores: { total: 0 } }, X = W.dimensoes_mm[0] / 1000, Y = (W.espessura_mm || 25) / 1000, Z = I.base || { n: 0, comprimento: 0, chapa: { largura_mm: 0 } };
var _ = V * (X * X * Y * 7850 + 2 * ((Z.chapa && Z.chapa.largura_mm) || 0) / 1000 * ((Z.comprimento || 0) + 0.10) * 0.016 * 7850), $ = V * ((W.chumbadores && W.chumbadores.total) || 0);
var aa = S("BI"), ba = S("MI"), ca = S("T"), da = G.tesoura && G.tesoura.tipo === "howe";
var ea = p(K, !!da);
var fa = 0, ga = 0, ha = 0, ia = {}, ja = { noPendural: 1, noDiagonal: 1, noMP: 1, noMG: 1 };
Object.keys(J).forEach(function (za) {
var Aa = J[za], Ba = ea[za] || 0, Ca = o(Aa), Da = 0, Ea = 0.2, Fa = Math.max(0.03, Aa.chapa ? Aa.chapa.largura_mm / 1000 : 0.1);
if (ja[za] && Aa.pinos && Aa.pinos.n) Ca = Ca.map(function (Ga) { return Ga.nome === "peça" ? { nome: "alma (2 pontas)", n: 2 * Ga.n, pn: Ga.pn } : Ga; });
Ca.forEach(function (Ga) { Da += Ga.n; Ea = Math.max(Ea, (Ga.pn && Ga.pn.comprimento) || 0.2); if (Ga.pn && Ga.pn.nc > 1 && Ga.pn.centroGrupo) Fa = Math.max(Fa, 2 * Ga.pn.centroGrupo.a + 4 * Ga.pn.d); });
fa += Ba * Da; ga += Ba * 0.008 * Fa * (Ea + 0.05) * 7850; ia[za] = { mult: Ba, grupos: Ca.map(function (Ga) { return { nome: Ga.nome, n: Ga.n }; }), pinosPorInstancia: Da, total: Ba * Da };
if (Aa.f90 && Aa.f90.reforco && Ba) ha += Ba * Aa.f90.reforco.parafusos;
});
if (J.tercaTesoura) { var ka = 0; K.forEach(function (za) { if (za.g === "T" || za.g === "CM") ka += (za.nos || []).length; }); ha += ka * 4 * J.tercaTesoura.porApoio; }
if (J.tercaEspigao) ha += ca * 2 * J.tercaEspigao.porApoio;
var la = 0, ma = 0; K.forEach(function (za) { if (za.g === "CM") la += g(za.p0, za.p1); if (za.g === "E") ma += g(za.eixo0 || za.p0, za.eixo1 || za.p1); });
var na = (L + 2 * P) * (M + 2 * P) * O, oa = 2 * (L + 2 * P) + 2 * (M + 2 * P);
var pa = (D.prazoSemanas != null ? Number(D.prazoSemanas) : 6), qa = D.horasEncarregado != null ? Number(D.horasEncarregado) : pa * 44, ra = D.horasEngenheiro != null ? Number(D.horasEngenheiro) : Math.round(0.2 * pa * 44), sa = D.areaAndaime != null ? Number(D.areaAndaime) : j(2 * (L + M) * (D.alturaAndaime || 4.5), 0), ta = D.mesesAndaime != null ? Number(D.mesesAndaime) : 2;
var ua = [], va;
function wa(za, Aa, Ba, Ca, Da) { var Ea = Q(Ca, E), Fa = j(Ba, 3); ua.push({ etapa: va, codigo: za, descricao: Aa, un: Ea.un, qtd: Fa, pu: Ea.pu, total: j(Fa * Ea.pu, 2), fonte: Ea.fonte, chave: Ca, adotado: Ea.adotado, editado: Ea.editado, obs: Da || "" }); }
va = "01 ESTRUTURA DE MADEIRA (MLC)";
wa("01.01", "Fornecimento de MLC GL24h aplainada — pilares, frechal em anel, tesouras, meias-tesouras, espigões, terças e cumeeira", T, "mlc");
wa("01.02", "Frete da madeira até a obra", T, "frete"); wa("01.03", "Montagem da estrutura", T, "montagem");
wa("01.04", "Caminhão guindauto para içamento (" + (D.diariasMunck != null ? D.diariasMunck : 3) + " diárias de 8 h)", D.horasMunck != null ? Number(D.horasMunck) : (D.diariasMunck != null ? Number(D.diariasMunck) : 3) * 8, "munck_h");
wa("01.05", "Proteção da madeira aparente: stain/verniz marítimo 3 demãos", U, "verniz");
va = "02 LIGAÇÕES E FERRAGENS";
wa("02.01", "Peças de aço galvanizado a fogo — bases engastadas dos pilares (placa + chapas em cruz); as selas e cintas do canto entram pelas chapas dimensionadas de cada ligação (02.04)", _, "aco_galv");
wa("02.02", "Chumbadores M20 inox A4-70 com ancoragem química", $, "chumb20");
wa("02.03", "Pinos inox dos nós (TODOS os grupos de pinos de cada nó: tesouras, meias-tesouras, espigões, cinta, contraventamento); os de Ø10 e Ø12 orçados ao preço do Ø16", fa + V * (2 * (Z.n || 0)), "pino16");
wa("02.04", "Chapas internas de aço inox 8 mm dos nós (inclui selas, cintas do canto e a ponta da MI, pela chapa dimensionada de cada ligação)", ga, "inox_kg");
wa("02.05", "Parafusos SFS WT-T 8,2×300 (terça × tesoura, terça × espigão e reforço do fendilhamento)", ha, "wt300");
va = "03 COBERTURA";
wa("03.01", "Telha cerâmica sobre ripas, fornecida e instalada (área inclinada das 4 águas)", na, "telha_cer");
wa("03.02", "Rufos de cumeeira e dos espigões (cumeeira " + e(la) + " m + 4 espigões " + e(ma) + " m)", la + ma, "rufo");
wa("03.03", "Calhas dos beirais (4 lados)", oa, "calha"); wa("03.04", "Condutores pluviais", D.condutoresM != null ? Number(D.condutoresM) : 12, "condutor");
va = "04 SERVIÇOS GERAIS E ADMINISTRAÇÃO LOCAL";
wa("04.01", "Andaime (" + ta + " meses)", sa * ta, "andaime_m2mes"); wa("04.02", "Montagem e desmontagem do andaime", sa, "andaime_mont");
wa("04.03", "Encarregado de carpintaria (" + pa + " semanas)", qa, "encarregado_h"); wa("04.04", "Acompanhamento técnico do engenheiro (20 % do prazo)", ra, "engenheiro_h");
wa("04.05", "Mobilização, desmobilização e canteiro", 1, "mobilizacao"); wa("04.06", "ART de execução", 1, "art");
var xa = j(ua.reduce(function (za, Aa) { return za + Aa.total; }, 0), 2), ya = {}; ua.forEach(function (za) { ya[za.etapa] = j((ya[za.etapa] || 0) + za.total, 2); });
return { opcao: A.opcao || "T3", nome: A.nome || "", itens: ua, etapas: ya, custo_direto: xa, bdi: F, preco: j(xa * (1 + F), 2), volumes: { mlc: j(T, 3) }, area_verniz: j(U, 1), area_telhado_m2: j(na, 2), pinos: { total: fa, porLigacao: ia, base: V * (2 * (Z.n || 0)) }, kgChapa: j(ga, 1), nWT: ha,
adotados: ua.filter(function (za) { return za.adotado; }).length,
pendencias: ["Preço da telha cerâmica = o da telha PIR do banco (o mais alto; sem referência cerâmica publicada nesta base) — substituir pelo da obra.", "Ripas, caibrinhos e cumeeira/espigões cerâmicos dentro do preço da telha; caibros secundários não modelados.", "Fundação e vedações fora do escopo da madeira."] };
}
function r(A, B, C, D, E) {
h();
var F = b("MadT3Lig", "./madt3lig.js"), G = b("MadEngSaidas", "./madengsaidas.js"), H = 0;
C("dimensionar", { it: 0 });
var I = F.projetar(B, A.partida, { voltasBase: 2, aoIterar: function (Q, R, S) { H = Q + 1; C("dimensionar", { it: H, pior: S, sec: R }); } });
C("auditoria");
var J = I.resultado, K = B._pad3 || {};
C("orcamento");
var L = q({ opcao: A.opcao, nome: A.nomeOpcao, pecas: I.fonte.pecas, params: K.params, secoes: I.secoes, ligacoes: I.ligacoes, ligacoesT3: I.ligacoesT3, membros: I.t3.membros, info: I.t3.info, extras: A.extras, precos: A.precos, bdi: A.bdi });
var M = K._vento || B._vento || {}, N = (J.avisos || []).slice();
(I.ligacoesT3.avisos || []).forEach(function (Q) { N.push(Q); });
var O = f(I.ligacoes); O.verificacoes = (O.verificacoes || []).concat(I.ligacoesT3.verificacoes.map(function (Q) { return { nome: "T3 · " + Q.nome, eta: Q.eta, ok: Q.ok }; })); if (I.ligacoesT3.ok === false) O.ok = false;
var P = {
ok: !I.semSolucao && (!O || O.ok !== false) && I.ligacoesT3.ok !== false && !(I.auditoria && I.auditoria.achados.length), semSolucao: !!I.semSolucao, tipologia: "T3", sistema: "tesoura",
opcao: A.opcao, nomeOpcao: A.nomeOpcao, secoes: I.secoes, iteracoes: I.historico.length, pior: I.pior, grupos: J.grupos, flechas: J.flechas, flechasMm: J.flechasMm || null, reacoes: J.reacoes,
combinacoes: J.combinacoes, avisos: N, avisosAnalise: J.avisosAnalise || [], v0: M.v0 != null ? M.v0 : (M.entrada && M.entrada.v0) || null, cargasTotais: J.cargasTotais || null, QCOB: J.QCOB || null,
ligacoes: O, ligacoesT3: I.ligacoesT3, ligacoesT2: I.ligacoesT3, rigidezBase: I.rigidezBase, fonte: I.fonte, auditoria: I.auditoria || { achados: [], porRegra: {}, ok: true }, orcamento: L, t7: null, t3: I.t3, aparo: I.aparo,
espigao: J.espigao, cinta: J.cinta, meia: J.meia, porModelo: J.porModelo || null, slipT: J.slipT || null, pontaMI: J.pontaMI || null, torcaoFR: J.torcaoFR || null, contrav: J.contrav || null, esf: J.esf, compressaoE: J.compressaoE || null, compressaoDG: J.compressaoDG || null, compressaoMG: J.compressaoMG || null, ms: Date.now() - D };
P.memoria = { vento: M.ok ? { memoria: M.memoria, edicoes: M.edicoes, avisos: M.avisos, v0: M.v0, s1: M.s1, s2: M.s2, s3: M.s3, vk: M.vk, q: M.q, cpi: M.cpi, excentricidade: M.excentricidade, casos: (M.casos || []).map(function (Q) { return { id: Q.id, nome: Q.nome, direcao: Q.direcao, cpi: Q.cpi, cpiMotivo: Q.cpiMotivo, q: Q.q }; }), geometria: M.geometria, norma: M.norma, edicao: M.edicao } : null,
cargas: { telha: K.params && K.params.telha && K.params.telha.peso }, pesoMLC: K.pesoMLC, classe: K.classe, umidade: K.umidade, limVao: K.limVao, limBalanco: K.limBalanco, vento_entrada: B.vento ? { local: B.vento.local, s1: B.vento.s1, categoria: B.vento.categoria, grupoS3: B.vento.grupoS3 } : null };
return P;
}
var s = { P: "Pilares do perímetro", PO: "Pilares de cabeceira", FR: "Frechal em anel", BS: "Banzos superiores da tesoura", BI: "Banzos inferiores da tesoura", PD: "Montantes da tesoura", DG: "Diagonais da tesoura", MS: "Banzos superiores da meia-tesoura", MI: "Banzos inferiores da meia-tesoura", MP: "Montantes da meia-tesoura", MG: "Diagonais da meia-tesoura", E: "Espigões", T: "Terças", CM: "Cumeeira", LB: "Linhas do banzo inferior", DX: "Diagonais de contraventamento (águas e verticais)", DP: "Diagonais de contraventamento (paredes)" };
var t = "body{font:11pt/1.45 'Segoe UI',Arial,sans-serif;color:#222;margin:24mm 20mm}h1{font-size:19pt;margin:0 0 4px}h2{font-size:13pt;border-bottom:2px solid #1f4e79;color:#1f4e79;margin-top:22px}table{border-collapse:collapse;width:100%;margin:8px 0;font-size:10pt}th,td{border:1px solid #999;padding:3px 6px;text-align:left}th{background:#e8eef5}.ok{color:#0a6b2d}.nok{color:#b00020;font-weight:700}.faixa{border:2px solid #b00020;color:#b00020;padding:6px 10px;margin:10px 0;font-weight:700}.nota{font-size:9.5pt;color:#555}@page{size:A4;margin:12mm}";
function u(A, B) {
h(); B = B || {}; var C = b("MadEngSaidas", "./madengsaidas.js"), D = C ? C.preliminar(A) : { preliminar: false, rotulo: "PRELIMINAR — NÃO ATENDE", motivos: [] }, E = B.obra || {}, F = B.documento || {}, G = A.t3 || {}, H = G.info || {}, I = G.params || {}, J = [], K = [], L = [];
if (!A || A.tipologia !== "T3" || !A.t3) return { ok: false, motivo: "Resultado sem a T3 (res.t3).", html: "" };
function M(X) { K.push(X); J.push("<h2>" + k(X) + "</h2>"); }
J.push("<!doctype html><html><head><meta charset='utf-8'><title>Memorial de cálculo — telhado de 4 águas</title><style>" + t + "</style></head><body>");
if (D.preliminar) J.push("<div class='faixa'>" + k(D.rotulo) + " — a estrutura NÃO atende em todos os itens; nada deste documento vale para execução.<br>" + i(D.motivos).map(k).join("<br>") + "</div>");
J.push("<h1>Memorial de cálculo — telhado de 4 águas em MLC (T3)</h1><p>" + k(E.nome || I.nome || "") + (E.cidade ? " — " + k(E.cidade) : "") + " · " + k(F.numero || "EST-MAD-T3-MEM") + " · rev. " + k(F.revisao || "R00") + " · " + k(F.data || "") + (A.nomeOpcao ? " · opção " + k(A.opcao) + ": " + k(A.nomeOpcao) : "") + "</p><div class='faixa'>" + k(m) + "</div>");
M("1. Objeto e geometria");
J.push("<p>Estrutura de madeira laminada colada (MLC) de cobertura em <b>4 águas</b>: planta " + (H.pir ? "quadrada (pirâmide)" : "retangular") + " " + e(H.a) + " × " + e(H.b) + " m, pé-direito " + e(I.peDireito) + " m, inclinação " + e(H.incl * 100, 0) + " %, beiral " + e(H.beiral) + " m nos 4 lados, tesouras " + (H.tesouraTipo === "howe" ? "Howe" : "Pratt") + ", " + (H.xs || []).length + " tesoura(s) principal(is) a cada ≤ " + e(I.tesoura.sTes) + " m, 2 meias-tesouras nas cabeceiras, 4 espigões a 45° em planta" + (H.pir ? "" : ", cumeeira de " + e(H.La) + " m") + ".</p>");
J.push("<table><tr><th>Elemento</th><th>Papel</th></tr><tr><td>Tesouras principais</td><td>Vencem o vão b = " + e(H.b) + " m e recebem as terças das águas laterais.</td></tr><tr><td>Meias-tesouras (cabeceiras)</td><td>Fazem o papel da cumeeira nas águas de cabeceira: do pilar da parede até a tesoura de extremidade.</td></tr><tr><td>Espigões</td><td>Vigas inclinadas nas arestas salientes (canto → ponta da cumeeira); recebem as pontas das terças das duas águas vizinhas, cortadas em bisel de 45° em planta.</td></tr><tr><td>Frechal em anel</td><td>Viga de respaldo sobre os pilares; a tração do anel é a CINTA que resolve o empuxo horizontal do espigão no canto.</td></tr><tr><td>Rincão</td><td>NÃO se aplica: planta retangular/quadrada não tem aresta reentrante (rincão fica para a planta em L — pendência).</td></tr></table>");
M("2. Normas e premissas");
J.push("<p>NBR 7190-1:2022 (critérios; texto transcrito na biblioteca da RA), NBR 6120:2019 (ações), NBR 6123 (vento), NBR 8681 (combinações), NBR 8800 (chapas e chumbadores). A MLC segue a EN 14080 (classe GL24h; fonte secundária declarada).</p><ul>" + i(A.avisos).filter(function (X) { return /PREMISSA|não modelad|K_br|C3|T3:/.test(X); }).slice(0, 8).map(function (X) { return "<li>" + k(X) + "</li>"; }).join("") + "</ul>");
if (A.memoria && A.memoria.vento && A.memoria.vento.edicoes) J.push("<p class='nota'>NBR 6123. " + k(A.memoria.vento.edicoes) + "</p>");
J.push("<div class='faixa'>" + k(l) + "</div>");
M("3. Ações");
var N = A.cargasTotais || {};
J.push("<table><tr><th>Ação</th><th>Valor</th></tr><tr><td>Peso próprio MLC (γ = " + e(A.memoria && A.memoria.pesoMLC || 5, 1) + " kN/m³) — resultante vertical</td><td>" + e(Math.abs((N.G1 || [0, 0, 0])[1])) + " kN</td></tr><tr><td>G2 — telha + ripas (" + e(I.telha && I.telha.peso) + " kN/m² inclinado), área " + e(A.orcamento && A.orcamento.area_telhado_m2) + " m²</td><td>" + e(Math.abs((N.G2 || [0, 0, 0])[1])) + " kN</td></tr><tr><td>Q — sobrecarga de cobertura (NBR 6120, por m² de planta)</td><td>" + e(Math.abs((N.Q || [0, 0, 0])[1])) + " kN</td></tr><tr><td>Vento — V0</td><td>" + (A.v0 != null ? e(A.v0, 1) + " m/s" : "—") + "</td></tr></table>");
J.push("<p class='nota'>Vento: a NBR 6123:2023 não traz coeficientes para 4 águas; foi adotado o campo de pressões da Tabela 5 (duas águas) sobre as 4 águas, normal a cada uma, com o beiral a barlavento — PREMISSA DECLARADA a confirmar pelo RT (ou ensaio). Combinações ELU/ELS pela NBR 8681 + 2ª ordem + abertura dominante excepcional; " + A.combinacoes + " combinações ELU.</p>");
M("4. Resultados por grupo (NBR 7190-1:2022)");
var O = Object.keys(A.secoes || {}).filter(function (X) { return s[X] && A.grupos[X]; });
J.push("<table><tr><th>Grupo</th><th>Seção (cm)</th><th>η máx.</th><th>Governa</th></tr>" + O.map(function (X) { var Y = A.secoes[X], Z = A.grupos[X]; return "<tr><td>" + k(s[X]) + "</td><td>" + j(Y.b * 100, 0) + " × " + j(Y.h * 100, 0) + "</td><td class='" + (Z.eta <= 1 ? "ok" : "nok") + "'>" + e(Z.eta, 3) + "</td><td>" + k(Z.governa || "") + "</td></tr>"; }).join("") + "</table>");
M("5. Espigões, cinta do canto e meia-tesoura");
var P = A.espigao || {}, Q = A.cinta || {}, R = A.meia || {};
J.push("<p>Comprimento de flambagem do espigão: L0 = " + (A.compressaoE ? e(A.compressaoE.L0y) + " m (canto → ponta da cumeeira, sem crédito das terças)" : "—") + "; λ máx. = " + (A.compressaoE ? e(A.compressaoE.lambdaMax, 1) + " (limite 140)" : "—") + ". Flexão OBLÍQUA com compressão: My e Mz do pórtico 3D, interação 7190-1. Momento de projeto: o MAIOR entre a envolvente dos modelos (a)/(b) e a viga bi-apoiada canto–ápice com as forças verticais reais das terças" + (A.espigaoViga ? " (viga " + e(A.espigaoViga.M) + " kN·m × modelo " + e(A.espigaoViga.Mmodelo) + " kN·m na pior combinação)" : "") + ".</p><table><tr><th>Esforço de extremidade do espigão (ELU, kN)</th><th>N</th><th>Cortante</th><th>H (empuxo)</th><th>V</th></tr><tr><td>Canto</td><td>" + e(P.heel && P.heel.N) + "</td><td>" + e(P.heel && P.heel.S) + "</td><td>" + e(P.heel && P.heel.H) + "</td><td>" + e(P.heel && P.heel.V) + "</td></tr><tr><td>Ponta da cumeeira</td><td>" + e(P.apice && P.apice.N) + "</td><td>" + e(P.apice && P.apice.S) + "</td><td>" + e(P.apice && P.apice.H) + "</td><td>" + e(P.apice && P.apice.V) + "</td></tr></table><p>Tração máxima do anel de frechal: " + e(Q.N) + " kN; força de EXTREMIDADE do frechal no canto (a que a cinta transmite): " + e(Q.fim && Q.fim.N) + " kN. Reação da meia-tesoura na tesoura de extremidade: N = " + e(R.N) + " kN, V = " + e(R.V) + " kN.</p>");
var S = A.porModelo || {}, T = A.slipT;
J.push("<p><b>Espigão como arco com tirante — envolvente de 2 modelos.</b> O espigão, a ligação espigão × cumeeira e a tesoura de extremidade são dimensionados pela envolvente de (a) terças com rigidez axial cheia e (b) estribo da terça no espigão com deslizamento dos pinos (NBR 7190-1:2022, 7.1.12; Ku = 2/3·Kser)" + (T ? ": " + T.n + " pinos Ø" + Math.round(T.d * 1000) + " por ponta, Ku = " + Math.round(T.Ku) + " kN/m por pino" : "") + ". η do espigão: modelo (a) " + (S.a && S.a.E ? e(S.a.E.eta, 3) : "—") + " · modelo (b) " + (S.b && S.b.E ? e(S.b.E.eta, 3) : "—") + ".</p>");
M("6. Ligações");
var U = (A.ligacoesT3 && A.ligacoesT3.ligacoes) || {};
J.push("<table><tr><th>Ligação</th><th>Pinos (n × Ø)</th><th>η</th></tr>" + Object.keys(U).map(function (X) { var Y = U[X]; return "<tr><td>" + k(X) + "</td><td>" + (Y.pinos && Y.pinos.n ? Y.pinos.n + " × Ø" + Math.round((Y.pinos.d || 0) * 1000) : (Y.porApoio ? Y.porApoio + " parafusos WT" : "—")) + "</td><td class='" + (Y.eta <= 1 ? "ok" : "nok") + "'>" + e(Y.eta, 3) + "</td></tr>"; }).join("") + "</table>");
J.push("<p class='nota'>Folga construtiva de 10 mm onde a carga passa só por chapa e pinos (espigão na cumeeira, diagonais comprimidas Howe/Fink). Canto: o espigão assenta no cruzamento dos frechais (bico de pássaro raso, sem sela-calço); sela e cinta numa CHAPA ÚNICA em fenda, verificada por M = H·e_v (e_v = dFR + evE) na seção bruta, líquida (fu/1,35, furo d + 3,5 mm) e ao cortante; a flambagem local é dispensada (chapa travada na fenda). Terças: BIAPOIADAS entre tesouras, apoiadas em estribo na face do banzo; a EMENDA PASSANTE (chapa 8 mm em fenda + pinos) transmite só a força axial e não é emenda rígida; V do estribo = máx(V da envolvente, V_terca do vento local); torção residual do banzo = ΔR·b/2 e fenda da chapa na seção líquida do banzo verificadas. O 3D do BIM omite os rebaixos de espigão e diagonais (bico raso 2–3 %); o IFC os tem.</p>");
M("7. Verificações de serviço e contraventamento");
var V = A.flechas || {};
J.push("<table><tr><th>Grupo</th><th>η flecha (L/" + (A.memoria && A.memoria.limVao || 300) + ")</th></tr>" + Object.keys(V).map(function (X) { return "<tr><td>" + k(s[X] || X) + "</td><td>" + e(V[X], 3) + "</td></tr>"; }).join("") + "</table><p>" + (A.contrav ? "Rigidez K_br,1 (6.6.2): banzo superior " + Math.round(A.contrav.BS.Kbr) + " × " + Math.round(A.contrav.BS.Kmin) + " kN/m; banzo inferior " + Math.round(A.contrav.BI.Kbr) + " × " + Math.round(A.contrav.BI.Kmin) + " kN/m — " + (A.contrav.ok ? "atende" : "NÃO atende") + "." : "") + "</p>");
M("8. Orçamento (resumo)");
var W = A.orcamento || {}; J.push("<p>Custo direto R$ " + e(W.custo_direto, 2) + " · preço com BDI " + e((W.bdi || 0) * 100, 2) + " % = R$ " + e(W.preco, 2) + " · MLC " + e(W.volumes && W.volumes.mlc, 3) + " m³ · pinos (todos os grupos de cada nó): " + (W.pinos ? W.pinos.total + W.pinos.base : 0) + " un.</p>");
M("9. Pendências e não modelado");
J.push("<ul><li>" + k(l) + "</li><li>Torção por excentricidade do vento (6.6) e vento oblíquo: não modelados.</li><li>Caibros e ripas secundários: não modelados (dentro do preço da telha).</li><li>Rincão (planta em L): fora desta entrega.</li><li>Vento em 4 águas: premissa da Tabela 5 (duas águas) — confirmar com o RT. O caso extra de cpe +0,2 na cabeceira a barlavento e o cpe local −1,2 nas arestas (EN 1991-1-4, Tab. 7.5 — fonte SECUNDÁRIA) são premissas a confirmar pelo RT.</li><li>Detalhe da chapa cruzada na ponta da MI sobre o BI (MI no plano X, BI no plano Z) e da sela do canto: do fabricante/RT.</li><li>Valores da NBR 7190-1:2022 conferidos na transcrição da biblioteca; MLC pela EN 14080 (fonte secundária).</li></ul>" + (i(A.auditoria && A.auditoria.achados).length ? "<h3>Achados do auditor</h3><ul>" + A.auditoria.achados.map(function (X) { return "<li class='nok'>" + k(X.mensagem) + "</li>"; }).join("") + "</ul>" : "<p class='ok'>Auditor: nenhum achado.</p>"));
J.push("<p class='nota'>" + k(m) + "</p></body></html>");
return { ok: true, html: J.join(""), titulo: "Memorial de cálculo — telhado de 4 águas", secoes: K, avisos: L, situacao: D };
}
function v(A, B) {
h(); B = B || {}; if (!A || A.tipologia !== "T3" || !A.t3) return { ok: false, html: "", avisos: ["Resultado sem a T3."], paginas: 0 };
var C = b("MadEngSaidas", "./madengsaidas.js"), D = C ? C.preliminar(A) : { preliminar: false, rotulo: "PRELIMINAR — NÃO ATENDE" }, E = A.t3.info, F = A.t3.membros, G = A.fonte.pecas, H = [], I = 0;
function J(L) { return F.filter(function (M) { return M.g === L; }).length; }
var K = [["Pilares e frechal em anel", "Montar os " + (J("P") + J("PO")) + " pilares sobre as bases engastadas; assentar o frechal em anel (4 lados) com garfo no topo de cada pilar. Os dois frechais de cada canto ficam a ≥ 10 mm do espigão: o anel fecha pela CINTA de aço (chapa interna + pinos) em cada canto."],
["Tesouras principais", "Pré-montar no chão as " + J("BI") + " tesoura(s) " + (E.tesouraTipo === "howe" ? "Howe" : "Pratt") + " com chapa interna e pinos inox; içar e apoiar em garfo nos pilares; travar com as linhas do banzo inferior e as diagonais de contraventamento dos vãos de extremidade."],
["Meias-tesouras das cabeceiras", "Montar as " + J("MI") + " meias-tesouras (banzo inferior = tirante, do pilar da parede à tesoura de extremidade); a ponta do banzo superior entra na tesoura de extremidade com folga de 10 mm das faces, ligada só por chapa e pinos."],
["Cumeeira e espigões", (E.pir ? "Pirâmide: sem cumeeira." : "Instalar a cumeeira (" + (E.La != null ? E.La.toFixed(2).replace(".", ",") : "—") + " m) sobre as tesouras. ") + "Instalar os 4 espigões do canto à ponta da cumeeira: sela de aço sobre o frechal no canto e chapa interna + pinos na ponta (folga ≥ 10 mm)."],
["Terças", "A terça é BIAPOIADA entre tesouras: cada trecho é cortado em bisel composto contra a face vertical do espigão (folha de corte) e fica encostado na face lateral do banzo, apoiado em estribo/cantoneira de aço (4 pinos Ø12). Em cada tesoura passar a EMENDA PASSANTE — chapa interna de aço em fenda que atravessa o banzo, com pinos inox nos dois trechos —, que transmite só a força axial (tirante do arco do espigão); não é emenda rígida e não dispensa o estribo. A terça fica no plano do banzo (eixo no eixo), sem parafuso por cima."],
["Contraventamento e conferência", "Instalar as diagonais de madeira em X (águas dos vãos de extremidade, planos verticais entre tesouras e painéis das paredes). Conferir: nenhuma peça sem folga na ponta aparada; torque dos pinos; cinta dos 4 cantos."]];
H.push("<!doctype html><html><head><meta charset='utf-8'><title>Manual de montagem — telhado de 4 águas</title><style>" + t + "@page{size:A3 landscape;margin:12mm}.pg{page-break-after:always;min-height:240mm}</style></head><body>");
H.push("<div class='pg'><h1>Manual de montagem — telhado de 4 águas</h1><div class='faixa'>" + k(l) + "</div>" + (D.preliminar ? "<div class='faixa'>" + k(D.rotulo) + "</div>" : "") + "<p>" + k((B.obra && B.obra.nome) || "") + " — " + G.length + " marcas de peça; " + F.length + " peças individuais.</p><div class='faixa'>" + k(m) + "</div><table><tr><th>Etapa</th><th>O que se monta</th></tr>" + K.map(function (L, M) { return "<tr><td>" + (M + 1) + ". " + k(L[0]) + "</td><td>" + k(L[1]) + "</td></tr>"; }).join("") + "</table></div>"); I++;
K.forEach(function (L, M) { H.push("<div class='pg'><h2>Etapa " + (M + 1) + " — " + k(L[0]) + "</h2><p>" + k(L[1]) + "</p><table><tr><th>Marca</th><th>Descrição</th><th>Seção</th><th>Qtd.</th></tr>" + G.filter(function (N) { return N.marca; }).slice(0, 80).filter(function (N) { var O = N.marca; return (M === 0 && /^(P|PO|FR)$/.test(O)) || (M === 1 && /^(BI|BS|PD|DG|LB)$/.test(O)) || (M === 2 && /^(MI|MS|MP|MG)$/.test(O)) || (M === 3 && /^(CM|E)$/.test(O)) || (M === 4 && O === "T") || (M === 5 && /^(DX|DV|DP)$/.test(O)); }).map(function (N) { return "<tr><td>" + k(N.id) + "</td><td>" + k(N.descricao) + "</td><td>" + k(N.especificacao) + "</td><td>" + N.qtd + "</td></tr>"; }).join("") + "</table></div>"); I++; });
H.push("</body></html>");
return { ok: true, html: H.join(""), paginas: I, etapas: K.length, avisos: [] };
}
function w(A) { h(); var B = b("MadEncaixeTip", "./madencaixetip.js"); if (B && A && A.t3) { try { var C = B.pecasModeloT3(A); if (C.length) return C; } catch (D) { } } return n(A); }
function x(A, B) { var C = b("MadEngSaidas", "./madengsaidas.js"); return C.gerarIfc(w(A), { projeto: (B && B.projeto) || "Telhado de 4 águas", opcao: A.opcao, semente: (B && B.semente) || "t3:" + A.opcao, agora: B && B.agora }); }
function y(A, B) { var C = b("MadEngExport", "./madengexport.js"); return C.gerarDae(w(A), { projeto: (B && B.projeto) || "Telhado de 4 águas" }); }
var z = { EXIGENCIA: l, pecasMembros: n, pecasModelo: w, orcar: q, rodar: r, memorial: u, manual: v, ifc: x, dae: y, FAIXA: m, gruposDe: o };
if (typeof module !== "undefined" && module.exports) module.exports = z;
else a.MadT3Saidas = z;
})(typeof window !== "undefined" ? window : this);
