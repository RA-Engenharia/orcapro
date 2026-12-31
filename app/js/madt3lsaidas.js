/*RA:1f0dc6c370688fd14dfd9760b4d93fd3:e6da8fe3e327bc6f2b250d5d9bd25067*/
(function (a) {
"use strict";
function b(B, C) { if (a[B]) return a[B]; if (typeof require === "function") { try { return require(C); } catch (D) { } } return null; }
var c = null, d = null, e = function (B, C) { return (C == null ? Number(B || 0).toFixed(2) : Number(B || 0).toFixed(C)).replace(".", ","); }, f = function (B) { return JSON.parse(JSON.stringify(B)); }, g = function (B, C) { return Math.sqrt(Math.pow(B[0] - C[0], 2) + Math.pow(B[1] - C[1], 2) + Math.pow(B[2] - C[2], 2)); };
function h() { if (!c) { c = b("MadT3L", "./madt3l.js"); d = c && c._util; } return c; }
function i(B) { return Array.isArray(B) ? B : []; }
function j(B, C) { var D = Math.pow(10, C); return Math.round(B * D + (B >= 0 ? 1e-9 : -1e-9)) / D; }
function k(B) { return String(B == null ? "" : B).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var l = "Exigência de projeto: terça BIAPOIADA entre as tesouras/meias-tesouras; a emenda passante em cada tesoura transmite só a força AXIAL (tirante do arco do espigão); não é emenda rígida (não transmite momento). A telha apoia nas terças; caibros sobre o espigão não estão no modelo.";
var m = "Documento gerado pelo sistema — emissão somente após conferência e ART do responsável técnico";
function n(B) {
h();
var C = b("MadEncaixeTip", "./madencaixetip.js"); if (C && B && B.t3) { try { var D = C.pecasT3(B); if (D.length) return D; } catch (J) { } }
var E = [], F = i(B && B.fonte && B.fonte.pecas), G = (F.filter(function (J) { return /MLC/.test(J.material || ""); })[0] || {}).material || "MLC GL24h (EN 14080)", H = (c && c._nomes) || {};
if (!B || !B.t3) return E;
var I = { P: "Pilar do perímetro", PO: "Pilar de cabeceira", FR: "Frechal", BS: "Banzo superior da tesoura", BI: "Banzo inferior da tesoura", PD: "Montante da tesoura", DG: "Diagonal da tesoura", MS: "Banzo superior da meia-tesoura", MI: "Banzo inferior da meia-tesoura", MP: "Montante da meia-tesoura", MG: "Diagonal da meia-tesoura", E: "Espigão", RC: "Rincão", CB: "Caibro de meio", T: "Terça", CM: "Cumeeira", LB: "Linha do banzo inferior", DX: "Diagonal de contraventamento (águas)", DV: "Diagonal de contraventamento (vertical)", DP: "Diagonal de contraventamento (parede)" };
i(B.t3.membros).forEach(function (J) {
var K = B.secoes && B.secoes[J.g === "DV" ? "DX" : J.g]; if (!I[J.g] || !K || !K.b || !K.h) return;
var L = g(J.p0, J.p1), M = c.upDe(J); E.push({ id: J.id, g: J.g, marca: J.g, grupo: "T3L — " + I[J.g], descricao: I[J.g], material: G, especificacao: "MLC " + j(K.b * 100, 0) + "×" + j(K.h * 100, 0) + " cm", secao: { tipo: "ret", b: K.b, h: K.h }, p0: J.p0, p1: J.p1, up: M, qtd: 1, comprimento_m: L, volume_m3: K.b * K.h * L, unidade: "peça", tes: J.tes, agua: J.agua, asa: J.asa, bisel: J.bisel });
});
return E;
}
function o(B) {
var C = [];
if (B && B.pinos && B.pinos.ok !== false && B.pinos.n) C.push({ nome: "peça", n: B.pinos.n, pn: B.pinos });
if (B && B.banzo) Object.keys(B.banzo).forEach(function (D) { if (B.banzo[D] && B.banzo[D].pinos && B.banzo[D].pinos.n) C.push({ nome: "banzo " + D, n: B.banzo[D].pinos.n, pn: B.banzo[D].pinos }); });
return C;
}
function p(B, C) {
var D = {}, E = ["BS", "BI", "MS", "MI", "T", "CM", "FR", "P", "PO", "E", "RC", "CB", "PD", "MP"];
function F(R) { return Math.round(R[0] * 1000) + "," + Math.round(R[1] * 1000) + "," + Math.round(R[2] * 1000); }
function G(R, S) { var T = F(R); (D[T] = D[T] || []).push(S); }
B.forEach(function (R) { G(R.eixo0 || R.p0, R); G(R.eixo1 || R.p1, R); (R.nos || []).forEach(function (S) { G(S, R); }); });
function H(R, S, T) { return (D[F(R)] || []).filter(function (U) { return U !== S && T.indexOf(U.g) >= 0; }).length > 0; }
function I(R) { return [R.eixo0 || R.p0, R.eixo1 || R.p1]; }
function J(R, S) { var T = 0; B.forEach(function (U) { if (R.indexOf(U.g) < 0) return; I(U).forEach(function (V) { if (H(V, U, S)) T++; }); }); return T; }
var K = 0, L = {}, M = 0;
B.forEach(function (R) { if (R.g === "E") (R.nos || []).forEach(function (S) { if (H(S, R, ["FR"])) K++; }); if (R.g === "FR") I(R).forEach(function (S) { var T = F(S); L[T] = (L[T] || 0) + 1; }); });
B.forEach(function (R) { if (R.g !== "LB") return; var S = {}, T = I(R).concat(R.nos || []); T.forEach(function (U) { var V = F(U); if (!S[V] && H(U, R, E)) { S[V] = 1; M++; } }); });
var N = 0, O = B.some(function (R) { return R.id === "E6"; }) ? 2 : 0, P = B.some(function (R) { return R.g === "RC"; }); B.forEach(function (R) { if (R.g === "RC") (R.nos || []).forEach(function (S) { if (H(S, R, ["FR"])) N++; }); });
var Q = Object.keys(L).filter(function (R) { return L[R] >= 2; }).length;
return { noPendural: J(["PD"], ["BS", "BI"]) / 2, noDiagonal: J(["DG"], ["BS", "BI"]) / 2, noBanzoSuperior: J(C ? ["PD"] : ["PD", "DG"], ["BS"]), noBanzoInferior: J(C ? ["PD"] : ["PD", "DG"], ["BI"]),
noMP: J(["MP"], ["MS", "MI"]) / 2, noMG: J(["MG"], ["MS", "MI"]) / 2, noMS: J(["MP", "MG"], ["MS"]), noMI: J(["MP", "MG"], ["MI"]),
espigaoCumeeira: 2 * (J(["E"], ["CM", "BS", "MS", "CB"]) - O), rincaoApice: 2 * J(["RC"], ["CM", "E"]), rincaoCanto: 2 * N, espigaoInterno: 2 * O, caibroMeio: B.some(function (R) { return R.g === "CB"; }) ? 4 : 0, espigaoCanto: 2 * K, cintaCanto: 2 * (Q - (P ? 1 : 0)), meiaTesoura: 2 * J(["MS"], ["BS"]), pontaMI: J(["MI"], ["BI"]), tercaEspigaoAxial: 2 * J(["T"], ["E", "RC"]),
contravDiagonal: 2 * J(["DX", "DV"], E), contravParede: 2 * J(["DP"], E), contravLB: 2 * M, tesouraPilar: 2 * J(["BI", "MI"], ["P", "PO"]), emendaTerca: 2 * B.reduce(function (R, S) { return R + (S.g === "T" ? (S.nos || []).length : 0); }, 0) };
}
function q(B) {
h(); B = B || {};
var C = b("MadOrcamento", "./madorcamento.js"), D = B.pecas || [], E = B.extras || {}, F = B.precos || {}, G = B.bdi == null ? C.BDI_PADRAO : B.bdi, H = B.params || {}, I = B.secoes || {}, J = B.ligacoes || {}, K = (B.ligacoesT3 && B.ligacoesT3.ligacoes) || {}, L = (B.membros || []);
var M = H.a || 0, N = H.b || 0, O = H.incl || 0.3, P = Math.sqrt(1 + O * O), Q = H.beiral || 0, R = H.c || 0, S = C.preco;
function T(Ca) { var Da = 0; D.forEach(function (Ea) { if (Ea.marca === Ca) Da += Ea.qtd == null ? 1 : Ea.qtd; }); return Da; }
function U(Ca) { return L.filter(function (Da) { return Da.g === Ca; }).length; }
var V = 0, W = 0; D.forEach(function (Ca) { if (/MLC/.test(String(Ca.material || "")) && Ca.volume_m3) { V += Ca.volume_m3; W += C.areaFaces(Ca); } });
var X = U("P") + U("PO"), Y = J.placaBase || { dimensoes_mm: [0, 0], chumbadores: { total: 0 } }, Z = Y.dimensoes_mm[0] / 1000, _ = (Y.espessura_mm || 25) / 1000, $ = J.base || { n: 0, comprimento: 0, chapa: { largura_mm: 0 } };
var aa = X * (Z * Z * _ * 7850 + 2 * (($.chapa && $.chapa.largura_mm) || 0) / 1000 * (($.comprimento || 0) + 0.10) * 0.016 * 7850), ba = X * ((Y.chumbadores && Y.chumbadores.total) || 0);
var ca = U("BI"), da = U("MI"), ea = U("T"), fa = H.tesoura && H.tesoura.tipo === "howe";
var ga = p(L, !!fa);
var ha = 0, ia = 0, ja = 0, ka = {}, la = { noPendural: 1, noDiagonal: 1, noMP: 1, noMG: 1 };
Object.keys(K).forEach(function (Ca) {
var Da = K[Ca], Ea = ga[Ca] || 0, Fa = o(Da), Ga = 0, Ha = 0.2, Ia = Math.max(0.03, Da.chapa ? Da.chapa.largura_mm / 1000 : 0.1);
if (la[Ca] && Da.pinos && Da.pinos.n) Fa = Fa.map(function (Ja) { return Ja.nome === "peça" ? { nome: "alma (2 pontas)", n: 2 * Ja.n, pn: Ja.pn } : Ja; });
Fa.forEach(function (Ja) { Ga += Ja.n; Ha = Math.max(Ha, (Ja.pn && Ja.pn.comprimento) || 0.2); if (Ja.pn && Ja.pn.nc > 1 && Ja.pn.centroGrupo) Ia = Math.max(Ia, 2 * Ja.pn.centroGrupo.a + 4 * Ja.pn.d); });
ha += Ea * Ga; ia += Ea * 0.008 * Ia * (Ha + 0.05) * 7850; ka[Ca] = { mult: Ea, grupos: Fa.map(function (Ja) { return { nome: Ja.nome, n: Ja.n }; }), pinosPorInstancia: Ga, total: Ea * Ga };
if (Da.f90 && Da.f90.reforco && Ea) ja += Ea * Da.f90.reforco.parafusos;
});
if (K.tercaTesoura) { var ma = 0; L.forEach(function (Ca) { if (Ca.g === "T" || Ca.g === "CM") ma += (Ca.nos || []).length; }); ja += ma * 4 * K.tercaTesoura.porApoio; }
if (K.tercaEspigao) ja += ea * 2 * K.tercaEspigao.porApoio;
var na = 0, oa = 0, pa = 0; L.forEach(function (Ca) { if (Ca.g === "CM") na += g(Ca.p0, Ca.p1); if (Ca.g === "E") oa += g(Ca.eixo0 || Ca.p0, Ca.eixo1 || Ca.p1); if (Ca.g === "RC") pa += g(Ca.eixo0 || Ca.p0, Ca.eixo1 || Ca.p1); });
var qa = (M * N + (H.bb || 0) * (R - N) + 2 * (M + R) * Q + 4 * Q * Q) * P, ra = 2 * (M + R) + 8 * Q;
var sa = (E.prazoSemanas != null ? Number(E.prazoSemanas) : 6), ta = E.horasEncarregado != null ? Number(E.horasEncarregado) : sa * 44, ua = E.horasEngenheiro != null ? Number(E.horasEngenheiro) : Math.round(0.2 * sa * 44), va = E.areaAndaime != null ? Number(E.areaAndaime) : j(2 * (M + R) * (E.alturaAndaime || 4.5), 0), wa = E.mesesAndaime != null ? Number(E.mesesAndaime) : 2;
var xa = [], ya;
function za(Ca, Da, Ea, Fa, Ga) { var Ha = S(Fa, F), Ia = j(Ea, 3); xa.push({ etapa: ya, codigo: Ca, descricao: Da, un: Ha.un, qtd: Ia, pu: Ha.pu, total: j(Ia * Ha.pu, 2), fonte: Ha.fonte, chave: Fa, adotado: Ha.adotado, editado: Ha.editado, obs: Ga || "" }); }
ya = "01 ESTRUTURA DE MADEIRA (MLC)";
za("01.01", "Fornecimento de MLC GL24h aplainada — pilares, frechal em anel, tesouras, meias-tesouras, espigões, terças e cumeeira", V, "mlc");
za("01.02", "Frete da madeira até a obra", V, "frete"); za("01.03", "Montagem da estrutura", V, "montagem");
za("01.04", "Caminhão guindauto para içamento (" + (E.diariasMunck != null ? E.diariasMunck : 3) + " diárias de 8 h)", E.horasMunck != null ? Number(E.horasMunck) : (E.diariasMunck != null ? Number(E.diariasMunck) : 3) * 8, "munck_h");
za("01.05", "Proteção da madeira aparente: stain/verniz marítimo 3 demãos", W, "verniz");
ya = "02 LIGAÇÕES E FERRAGENS";
za("02.01", "Peças de aço galvanizado a fogo — bases engastadas dos pilares (placa + chapas em cruz); as selas e cintas do canto entram pelas chapas dimensionadas de cada ligação (02.04)", aa, "aco_galv");
za("02.02", "Chumbadores M20 inox A4-70 com ancoragem química", ba, "chumb20");
za("02.03", "Pinos inox dos nós (TODOS os grupos de pinos de cada nó: tesouras, meias-tesouras, espigões, cinta, contraventamento); os de Ø10 e Ø12 orçados ao preço do Ø16", ha + X * (2 * ($.n || 0)), "pino16");
za("02.04", "Chapas internas de aço inox 8 mm dos nós (inclui selas, cintas do canto e a ponta da MI, pela chapa dimensionada de cada ligação)", ia, "inox_kg");
za("02.05", "Parafusos SFS WT-T 8,2×300 (terça × tesoura, terça × espigão e reforço do fendilhamento)", ja, "wt300");
ya = "03 COBERTURA";
za("03.01", "Telha cerâmica sobre ripas, fornecida e instalada (área inclinada das 6 águas)", qa, "telha_cer");
za("03.02", "Rufos das cumeeiras e dos espigões (cumeeiras " + e(na) + " m + " + U("E") + " espigões " + e(oa) + " m)", na + oa, "rufo");
za("03.03", "Calhas dos beirais (6 lados)", ra, "calha"); za("03.04", "Condutores pluviais", E.condutoresM != null ? Number(E.condutoresM) : 18, "condutor", "adoção: 18 m (planta em L: dois pontos de descida a mais que a casa retangular); ajustar à obra");
if (pa > 0) za("03.05", "Calha metálica do RINCÃO (chapa galvanizada pré-pintada, 2 abas sobre as telhas; " + e(pa) + " m de eixo)", pa, "calha", "preço da calha dos beirais (adoção: sem preço próprio da calha de rincão no banco); lança na calha do perímetro no beiral");
ya = "04 SERVIÇOS GERAIS E ADMINISTRAÇÃO LOCAL";
za("04.01", "Andaime (" + wa + " meses)", va * wa, "andaime_m2mes"); za("04.02", "Montagem e desmontagem do andaime", va, "andaime_mont");
za("04.03", "Encarregado de carpintaria (" + sa + " semanas)", ta, "encarregado_h"); za("04.04", "Acompanhamento técnico do engenheiro (20 % do prazo)", ua, "engenheiro_h");
za("04.05", "Mobilização, desmobilização e canteiro", 1, "mobilizacao"); za("04.06", "ART de execução", 1, "art");
var Aa = j(xa.reduce(function (Ca, Da) { return Ca + Da.total; }, 0), 2), Ba = {}; xa.forEach(function (Ca) { Ba[Ca.etapa] = j((Ba[Ca.etapa] || 0) + Ca.total, 2); });
return { opcao: B.opcao || "T3L", nome: (B.preliminar ? "PRELIMINAR — NÃO ATENDE — " : "") + (B.nome || ""), preliminar: !!B.preliminar, rotulo: B.preliminar ? "PRELIMINAR — NÃO ATENDE" : "", itens: xa, etapas: Ba, custo_direto: Aa, bdi: G, preco: j(Aa * (1 + G), 2), volumes: { mlc: j(V, 3) }, area_verniz: j(W, 1), area_telhado_m2: j(qa, 2), pinos: { total: ha, porLigacao: ka, base: X * (2 * ($.n || 0)) }, kgChapa: j(ia, 1), nWT: ja,
adotados: xa.filter(function (Ca) { return Ca.adotado; }).length,
pendencias: ["Preço da telha cerâmica = o da telha PIR do banco (o mais alto; sem referência cerâmica publicada nesta base) — substituir pelo da obra.", "Ripas, caibrinhos e cumeeira/espigões cerâmicos dentro do preço da telha; caibros secundários não modelados.", "Preço da calha do rincão = o da calha dos beirais (adoção); calha de rincão tem desenvolvimento e mão de obra maiores — substituir pela cotação da obra.", "Fundação e vedações fora do escopo da madeira."] };
}
function r(B, C, D, E, F) {
h();
var G = b("MadT3LLig", "./madt3llig.js"), H = b("MadEngSaidas", "./madengsaidas.js"), I = 0;
D("dimensionar", { it: 0 });
var J = G.projetar(C, B.partida, { voltasBase: 2, aoIterar: function (T, U, V) { I = T + 1; D("dimensionar", { it: I, pior: V, sec: U }); } });
D("auditoria");
var K = J.resultado, L = C._pad3 || {};
D("orcamento");
var M = q({ opcao: B.opcao, nome: B.nomeOpcao, pecas: J.fonte.pecas, params: L.params, secoes: J.secoes, ligacoes: J.ligacoes, ligacoesT3: J.ligacoesT3, membros: J.t3.membros, info: J.t3.info, extras: B.extras, precos: B.precos, bdi: B.bdi });
var N = L._vento || C._vento || {}, O = (K.avisos || []).slice();
(J.ligacoesT3.avisos || []).forEach(function (T) { O.push(T); });
var P = f(J.ligacoes); P.verificacoes = (P.verificacoes || []).concat(J.ligacoesT3.verificacoes.map(function (T) { return { nome: "T3 · " + T.nome, eta: T.eta, ok: T.ok }; })); if (J.ligacoesT3.ok === false) P.ok = false;
var Q = {
ok: !J.semSolucao && (!P || P.ok !== false) && J.ligacoesT3.ok !== false && !(J.auditoria && J.auditoria.achados.length), semSolucao: !!J.semSolucao, tipologia: "T3L", sistema: "tesoura",
opcao: B.opcao, nomeOpcao: B.nomeOpcao, secoes: J.secoes, iteracoes: J.historico.length, pior: J.pior, grupos: K.grupos, flechas: K.flechas, flechasMm: K.flechasMm || null, reacoes: K.reacoes,
combinacoes: K.combinacoes, avisos: O, avisosAnalise: K.avisosAnalise || [], v0: N.v0 != null ? N.v0 : (N.entrada && N.entrada.v0) || null, cargasTotais: K.cargasTotais || null, QCOB: K.QCOB || null,
ligacoes: P, ligacoesT3: J.ligacoesT3, ligacoesT2: J.ligacoesT3, rigidezBase: J.rigidezBase, fonte: J.fonte, auditoria: J.auditoria || { achados: [], porRegra: {}, ok: true }, orcamento: M, t7: null, t3: J.t3, aparo: J.aparo,
espigao: K.espigao, rincao: K.rincao || null, espigao6: K.espigao6 || null, cinta: K.cinta, meia: K.meia, porModelo: K.porModelo || null, slipT: K.slipT || null, pontaMI: K.pontaMI || null, torcaoFR: K.torcaoFR || null, contrav: K.contrav || null, esf: K.esf, compressaoE: K.compressaoE || null, compressaoDG: K.compressaoDG || null, compressaoMG: K.compressaoMG || null, ms: Date.now() - E };
var R = b("MadEngSaidas", "./madengsaidas.js"), S = R ? R.preliminar(Q) : { preliminar: !Q.ok };
if (S.preliminar) { M.preliminar = true; M.rotulo = "PRELIMINAR — NÃO ATENDE"; M.nome = "PRELIMINAR — NÃO ATENDE — " + (M.nome || ""); }
Q.memoria = { vento: N.ok ? { memoria: N.memoria, edicoes: N.edicoes, avisos: N.avisos, v0: N.v0, s1: N.s1, s2: N.s2, s3: N.s3, vk: N.vk, q: N.q, cpi: N.cpi, excentricidade: N.excentricidade, casos: (N.casos || []).map(function (T) { return { id: T.id, nome: T.nome, direcao: T.direcao, cpi: T.cpi, cpiMotivo: T.cpiMotivo, q: T.q }; }), geometria: N.geometria, norma: N.norma, edicao: N.edicao } : null,
cargas: { telha: L.params && L.params.telha && L.params.telha.peso }, pesoMLC: L.pesoMLC, classe: L.classe, umidade: L.umidade, limVao: L.limVao, limBalanco: L.limBalanco, vento_entrada: C.vento ? { local: C.vento.local, s1: C.vento.s1, categoria: C.vento.categoria, grupoS3: C.vento.grupoS3 } : null };
return Q;
}
var s = { P: "Pilares do perímetro", PO: "Pilares de cabeceira", FR: "Frechal em anel", BS: "Banzos superiores da tesoura", BI: "Banzos inferiores da tesoura", PD: "Montantes da tesoura", DG: "Diagonais da tesoura", MS: "Banzos superiores da meia-tesoura", MI: "Banzos inferiores da meia-tesoura", MP: "Montantes da meia-tesoura", MG: "Diagonais da meia-tesoura", E: "Espigões", RC: "Rincão", CB: "Caibro de meio", T: "Terças", CM: "Cumeeiras", LB: "Linhas do banzo inferior", DX: "Diagonais de contraventamento (águas e verticais)", DP: "Diagonais de contraventamento (paredes)" };
var t = "body{font:11pt/1.45 'Segoe UI',Arial,sans-serif;color:#222;margin:24mm 20mm}h1{font-size:19pt;margin:0 0 4px}h2{font-size:13pt;border-bottom:2px solid #1f4e79;color:#1f4e79;margin-top:22px}table{border-collapse:collapse;width:100%;margin:8px 0;font-size:10pt}th,td{border:1px solid #999;padding:3px 6px;text-align:left}th{background:#e8eef5}.ok{color:#0a6b2d}.nok{color:#b00020;font-weight:700}.faixa{border:2px solid #b00020;color:#b00020;padding:6px 10px;margin:10px 0;font-weight:700}.nota{font-size:9.5pt;color:#555}@page{size:A4;margin:12mm}";
function u(B, C) {
h(); C = C || {}; var D = b("MadEngSaidas", "./madengsaidas.js"), E = D ? D.preliminar(B) : { preliminar: false, rotulo: "PRELIMINAR — NÃO ATENDE", motivos: [] }, F = C.obra || {}, G = C.documento || {}, H = B.t3 || {}, I = H.info || {}, J = H.params || {}, K = [], L = [], M = [];
if (!B || B.tipologia !== "T3L" || !B.t3) return { ok: false, motivo: "Resultado sem a T3L (res.t3).", html: "" };
function N(aa) { L.push(aa); K.push("<h2>" + k(aa) + "</h2>"); }
K.push("<!doctype html><html><head><meta charset='utf-8'><title>Memorial de cálculo — telhado de 4 águas em L</title><style>" + t + "</style></head><body>");
if (E.preliminar) K.push("<div class='faixa'>" + k(E.rotulo) + " — a estrutura NÃO atende em todos os itens; nada deste documento vale para execução.<br>" + i(E.motivos).map(k).join("<br>") + "</div>");
K.push("<h1>Memorial de cálculo — telhado de 4 águas em L com rincão, em MLC (T3L)</h1><p>" + k(F.nome || J.nome || "") + (F.cidade ? " — " + k(F.cidade) : "") + " · " + k(G.numero || "EST-MAD-T3L-MEM") + " · rev. " + k(G.revisao || "R00") + " · " + k(G.data || "") + (B.nomeOpcao ? " · opção " + k(B.opcao) + ": " + k(B.nomeOpcao) : "") + "</p><div class='faixa'>" + k(m) + "</div>");
N("1. Objeto e geometria");
K.push("<p>Estrutura de madeira laminada colada (MLC) de cobertura em <b>4 águas em planta em L</b> (6 águas, 5 espigões, 1 espigão interno e 1 RINCÃO): asa A " + e(I.a) + " × " + e(I.b) + " m (ao longo de X) e asa B " + e(I.bb) + " × " + e(I.c) + " m (ao longo de Z), canto côncavo em (" + e(I.bb) + "; " + e(I.b) + ") m, pé-direito " + e(J.peDireito) + " m, inclinação " + e(I.incl * 100, 0) + " % (a MESMA nas 6 águas), beiral " + e(I.beiral) + " m nos 6 lados, tesouras " + (I.tesouraTipo === "howe" ? "Howe" : "Pratt") + ": " + (I.xs || []).length + " na asa A e " + (I.zs || []).length + " na asa B (a cada ≤ " + e(J.tesoura.sTes) + " m), meias-tesouras nas cabeceiras leste e norte e caibro de meio na cabeceira oeste. Cumeeira A de " + e(I.La) + " m a " + e(I.hA - I.Hp) + " m acima do frechal; cumeeira B de " + e(I.Lb) + " m a " + e(I.hB - I.Hp) + " m" + (I.igual ? " (asas de larguras iguais: as duas cumeeiras se encontram no vértice V)" : " (asa B mais estreita: cumeeira B mais BAIXA; o rincão sobe do canto côncavo até a cumeeira B)") + ". Área do telhado (6 águas, com beiral): " + e(I.areaTotal) + " m².</p>");
K.push("<table><tr><th>Elemento</th><th>Papel</th></tr><tr><td>Tesouras principais</td><td>Vencem o vão b = " + e(I.b) + " m e recebem as terças das águas laterais.</td></tr><tr><td>Meias-tesouras (cabeceiras)</td><td>Fazem o papel da cumeeira nas águas de cabeceira: do pilar da parede até a tesoura de extremidade.</td></tr><tr><td>Espigões</td><td>Vigas inclinadas nas arestas salientes (canto → ponta da cumeeira); recebem as pontas das terças das duas águas vizinhas, cortadas em bisel de 45° em planta.</td></tr><tr><td>Frechal em anel</td><td>Viga de respaldo sobre os pilares; a tração do anel é a CINTA que resolve o empuxo horizontal do espigão no canto.</td></tr><tr><td>Rincão</td><td>Viga inclinada na aresta REENTRANTE: do canto côncavo (com o balanço do beiral) ao vértice V da cumeeira B; recebe as terças das duas águas (bisel composto) e a CALHA metálica; assenta no cruzamento dos frechais com sela de aço.</td></tr><tr><td>Espigão interno e caibro de meio</td><td>O espigão interno liga o topo da cumeeira A ao vértice V (canto virtual da asa A); o caibro de meio sustenta as terças da água oeste (comum às duas asas), com tirante até a primeira tesoura.</td></tr></table>");
N("2. Normas e premissas");
K.push("<p>NBR 7190-1:2022 (critérios; texto transcrito na biblioteca da RA), NBR 6120:2019 (ações), NBR 6123 (vento), NBR 8681 (combinações), NBR 8800 (chapas e chumbadores). A MLC segue a EN 14080 (classe GL24h; fonte secundária declarada).</p><ul>" + i(B.avisos).filter(function (aa) { return /PREMISSA|não modelad|K_br|C3|T3L:/.test(aa); }).slice(0, 8).map(function (aa) { return "<li>" + k(aa) + "</li>"; }).join("") + "</ul>");
if (B.memoria && B.memoria.vento && B.memoria.vento.edicoes) K.push("<p class='nota'>NBR 6123. " + k(B.memoria.vento.edicoes) + "</p>");
K.push("<div class='faixa'>" + k(l) + "</div>");
N("3. Ações");
var O = B.cargasTotais || {};
K.push("<table><tr><th>Ação</th><th>Valor</th></tr><tr><td>Peso próprio MLC (γ = " + e(B.memoria && B.memoria.pesoMLC || 5, 1) + " kN/m³) — resultante vertical</td><td>" + e(Math.abs((O.G1 || [0, 0, 0])[1])) + " kN</td></tr><tr><td>G2 — telha + ripas (" + e(J.telha && J.telha.peso) + " kN/m² inclinado), área " + e(B.orcamento && B.orcamento.area_telhado_m2) + " m²</td><td>" + e(Math.abs((O.G2 || [0, 0, 0])[1])) + " kN</td></tr><tr><td>Q — sobrecarga de cobertura (NBR 6120, por m² de planta)</td><td>" + e(Math.abs((O.Q || [0, 0, 0])[1])) + " kN</td></tr><tr><td>Vento — V0</td><td>" + (B.v0 != null ? e(B.v0, 1) + " m/s" : "—") + "</td></tr></table>");
K.push("<p class='nota'>Vento: a NBR 6123:2023 não traz coeficientes para 4 águas; foi adotado o campo de pressões da Tabela 5 (duas águas) POR ASA (asa A a × b e asa B c × bb, cada uma com a sua cumeeira e o seu h/b; envoltória na água oeste, comum às duas), normal a cada água, com os beirais — inclusive os internos — a barlavento (+0,8·q por baixo); sombreamento entre as asas não considerado — PREMISSA DECLARADA a confirmar pelo RT (ou ensaio). Combinações ELU/ELS pela NBR 8681 + 2ª ordem + abertura dominante excepcional; " + B.combinacoes + " combinações ELU.</p>");
N("4. Resultados por grupo (NBR 7190-1:2022)");
var P = Object.keys(B.secoes || {}).filter(function (aa) { return s[aa] && B.grupos[aa]; });
K.push("<table><tr><th>Grupo</th><th>Seção (cm)</th><th>η máx.</th><th>Governa</th></tr>" + P.map(function (aa) { var ba = B.secoes[aa], ca = B.grupos[aa]; return "<tr><td>" + k(s[aa]) + "</td><td>" + j(ba.b * 100, 0) + " × " + j(ba.h * 100, 0) + "</td><td class='" + (ca.eta <= 1 ? "ok" : "nok") + "'>" + e(ca.eta, 3) + "</td><td>" + k(ca.governa || "") + "</td></tr>"; }).join("") + "</table>");
N("5. Espigões, cinta do canto e meia-tesoura");
var Q = B.espigao || {}, R = B.cinta || {}, S = B.meia || {};
K.push("<p>Comprimento de flambagem do espigão: L0 = " + (B.compressaoE ? e(B.compressaoE.L0y) + " m (canto → ponta da cumeeira, sem crédito das terças)" : "—") + "; λ máx. = " + (B.compressaoE ? e(B.compressaoE.lambdaMax, 1) + " (limite 140)" : "—") + ". Flexão OBLÍQUA com compressão: My e Mz do pórtico 3D, interação 7190-1. Momento de projeto: o MAIOR entre a envolvente dos modelos (a)/(b) e a viga bi-apoiada canto–ápice com as forças verticais reais das terças" + (B.espigaoViga ? " (viga " + e(B.espigaoViga.M) + " kN·m × modelo " + e(B.espigaoViga.Mmodelo) + " kN·m na pior combinação)" : "") + ".</p><table><tr><th>Esforço de extremidade do espigão (ELU, kN)</th><th>N</th><th>Cortante</th><th>H (empuxo)</th><th>V</th></tr><tr><td>Canto</td><td>" + e(Q.heel && Q.heel.N) + "</td><td>" + e(Q.heel && Q.heel.S) + "</td><td>" + e(Q.heel && Q.heel.H) + "</td><td>" + e(Q.heel && Q.heel.V) + "</td></tr><tr><td>Ponta da cumeeira</td><td>" + e(Q.apice && Q.apice.N) + "</td><td>" + e(Q.apice && Q.apice.S) + "</td><td>" + e(Q.apice && Q.apice.H) + "</td><td>" + e(Q.apice && Q.apice.V) + "</td></tr></table><p>Tração máxima do anel de frechal: " + e(R.N) + " kN; força de EXTREMIDADE do frechal no canto (a que a cinta transmite): " + e(R.fim && R.fim.N) + " kN. Reação da meia-tesoura na tesoura de extremidade: N = " + e(S.N) + " kN, V = " + e(S.V) + " kN.</p>");
var T = B.porModelo || {}, U = B.slipT;
K.push("<p><b>Espigão como arco com tirante — envolvente de 2 modelos.</b> O espigão, a ligação espigão × cumeeira e a tesoura de extremidade são dimensionados pela envolvente de (a) terças com rigidez axial cheia e (b) estribo da terça no espigão com deslizamento dos pinos (NBR 7190-1:2022, 7.1.12; Ku = 2/3·Kser)" + (U ? ": " + U.n + " pinos Ø" + Math.round(U.d * 1000) + " por ponta, Ku = " + Math.round(U.Ku) + " kN/m por pino" : "") + ". η do espigão: modelo (a) " + (T.a && T.a.E ? e(T.a.E.eta, 3) : "—") + " · modelo (b) " + (T.b && T.b.E ? e(T.b.E.eta, 3) : "—") + ".</p>");
var V = B.rincao || {}, W = V.heel || {}, X = V.apice || {}, Y = V.cintaC || {};
K.push("<h3>Rincão (aresta reentrante)</h3><p>Viga inclinada do canto côncavo ao vértice V, carregada pelas pontas das terças das duas águas (áreas de influência de cada água) e pelo peso da calha (" + e(B.rincaoCalhaKNm || 0.035, 3) + " kN/m, chapa 0,65 mm × desenvolvimento 0,70 m — adoção declarada); momento de projeto = MAIOR entre o do modelo 3D e o da viga bi-apoiada canto–vértice com as forças verticais reais das terças. Esforços de extremidade (ELU, kN):</p><table><tr><th>Ponta</th><th>N</th><th>Cortante</th><th>H (empuxo)</th><th>V</th></tr><tr><td>Pé (canto côncavo)</td><td>" + e(W.N) + "</td><td>" + e(W.S) + "</td><td>" + e(W.H) + "</td><td>" + e(W.V) + "</td></tr><tr><td>Vértice V</td><td>" + e(X.N) + "</td><td>" + e(X.S) + "</td><td>" + e(X.H) + "</td><td>" + e(X.V) + "</td></tr></table><p>Compressão de extremidade do frechal no canto côncavo (passa pela sela de aço, não pela madeira): " + e(Y.N) + " kN.</p>");
N("6. Ligações");
var Z = (B.ligacoesT3 && B.ligacoesT3.ligacoes) || {};
K.push("<table><tr><th>Ligação</th><th>Pinos (n × Ø)</th><th>η</th></tr>" + Object.keys(Z).map(function (aa) { var ba = Z[aa]; return "<tr><td>" + k(aa) + "</td><td>" + (ba.pinos && ba.pinos.n ? ba.pinos.n + " × Ø" + Math.round((ba.pinos.d || 0) * 1000) : (ba.porApoio ? ba.porApoio + " parafusos WT" : "—")) + "</td><td class='" + (ba.eta <= 1 ? "ok" : "nok") + "'>" + e(ba.eta, 3) + "</td></tr>"; }).join("") + "</table>");
K.push("<p class='nota'>Folga construtiva de 10 mm onde a carga passa só por chapa e pinos (espigão na cumeeira, diagonais comprimidas Howe/Fink). Canto: o espigão assenta no cruzamento dos frechais (bico de pássaro raso, sem sela-calço); sela e cinta numa CHAPA ÚNICA em fenda, verificada por M = H·e_v (e_v = dFR + evE) na seção bruta, líquida (fu/1,35, furo d + 3,5 mm) e ao cortante; a flambagem local é dispensada (chapa travada na fenda). Terças: BIAPOIADAS entre tesouras, apoiadas em estribo na face do banzo; a EMENDA PASSANTE (chapa 8 mm em fenda + pinos) transmite só a força axial e não é emenda rígida; V do estribo = máx(V da envolvente, V_terca do vento local); torção residual do banzo = ΔR·b/2 e fenda da chapa na seção líquida do banzo verificadas. O 3D do BIM omite os rebaixos de espigão e diagonais (bico raso 2–3 %); o IFC os tem.</p>");
N("7. Verificações de serviço e contraventamento");
var _ = B.flechas || {};
K.push("<table><tr><th>Grupo</th><th>η flecha (L/" + (B.memoria && B.memoria.limVao || 300) + ")</th></tr>" + Object.keys(_).map(function (aa) { return "<tr><td>" + k(s[aa] || aa) + "</td><td>" + e(_[aa], 3) + "</td></tr>"; }).join("") + "</table><p>" + (B.contrav ? "Rigidez K_br,1 (6.6.2): banzo superior " + Math.round(B.contrav.BS.Kbr) + " × " + Math.round(B.contrav.BS.Kmin) + " kN/m; banzo inferior " + Math.round(B.contrav.BI.Kbr) + " × " + Math.round(B.contrav.BI.Kmin) + " kN/m — " + (B.contrav.ok ? "atende" : "NÃO atende") + "." : "") + "</p>");
N("8. Orçamento (resumo)");
var $ = B.orcamento || {}; K.push("<p>Custo direto R$ " + e($.custo_direto, 2) + " · preço com BDI " + e(($.bdi || 0) * 100, 2) + " % = R$ " + e($.preco, 2) + " · MLC " + e($.volumes && $.volumes.mlc, 3) + " m³ · pinos (todos os grupos de cada nó): " + ($.pinos ? $.pinos.total + $.pinos.base : 0) + " un.</p>");
N("9. Pendências e não modelado");
K.push("<ul><li>" + k(l) + "</li><li>Torção por excentricidade do vento (6.6) e vento oblíquo: não modelados.</li><li>Caibros e ripas secundários: não modelados (dentro do preço da telha).</li><li>Tesoura de rincão (“falsa tesoura”): não modelada — o rincão é viga inclinada apoiada no canto côncavo e no vértice V. Vento em planta em L: retângulo circunscrito (premissa); sombreamento entre as asas não considerado.</li><li>Calha do rincão: peso adotado e preço da calha dos beirais; vazão e caimento da calha são do projeto de águas pluviais.</li><li>Vento em 4 águas: premissa da Tabela 5 (duas águas) — confirmar com o RT. O caso extra de cpe +0,2 na cabeceira a barlavento e o cpe local −1,2 nas arestas (EN 1991-1-4, Tab. 7.5 — fonte SECUNDÁRIA) são premissas a confirmar pelo RT.</li><li>Detalhe da chapa cruzada na ponta da MI sobre o BI (MI no plano X, BI no plano Z) e da sela do canto: do fabricante/RT.</li><li>Valores da NBR 7190-1:2022 conferidos na transcrição da biblioteca; MLC pela EN 14080 (fonte secundária).</li></ul>" + (i(B.auditoria && B.auditoria.achados).length ? "<h3>Achados do auditor</h3><ul>" + B.auditoria.achados.map(function (aa) { return "<li class='nok'>" + k(aa.mensagem) + "</li>"; }).join("") + "</ul>" : "<p class='ok'>Auditor: nenhum achado.</p>"));
K.push("<p class='nota'>" + k(m) + "</p></body></html>");
return { ok: true, html: K.join(""), titulo: "Memorial de cálculo — telhado de 4 águas em L", secoes: L, avisos: M, situacao: E };
}
function v(B, C) {
h(); C = C || {}; if (!B || B.tipologia !== "T3L" || !B.t3) return { ok: false, html: "", avisos: ["Resultado sem a T3L."], paginas: 0 };
var D = b("MadEngSaidas", "./madengsaidas.js"), E = D ? D.preliminar(B) : { preliminar: false, rotulo: "PRELIMINAR — NÃO ATENDE" }, F = B.t3.info, G = B.t3.membros, H = B.fonte.pecas, I = [], J = 0;
function K(M) { return G.filter(function (N) { return N.g === M; }).length; }
var L = [["Pilares e frechal em anel", "Montar os " + (K("P") + K("PO")) + " pilares sobre as bases engastadas; assentar o frechal em anel (6 lados) com garfo no topo de cada pilar. Os dois frechais de cada canto convexo ficam a ≥ 10 mm do espigão: o anel fecha pela CINTA de aço (chapa interna + pinos); no canto CÔNCAVO o frechal para a ≥ 10 mm do rincão e a compressão passa pela sela de aço do rincão."],
["Tesouras principais", "Pré-montar no chão as " + K("BI") + " tesoura(s) (asa A e asa B; a tesoura da boca da asa B assenta no pilar do canto côncavo) " + (F.tesouraTipo === "howe" ? "Howe" : "Pratt") + " com chapa interna e pinos inox; içar e apoiar em garfo nos pilares; travar com as linhas do banzo inferior e as diagonais de contraventamento dos vãos de extremidade."],
["Meias-tesouras das cabeceiras", "Montar as " + K("MI") + " meias-tesouras (banzo inferior = tirante, do pilar da parede à tesoura de extremidade); a ponta do banzo superior entra na tesoura de extremidade com folga de 10 mm das faces, ligada só por chapa e pinos."],
["Cumeeira e espigões", "Instalar a cumeeira A (" + e(F.La) + " m) e a cumeeira B (" + e(F.Lb) + " m) sobre as tesouras — alturas DIFERENTES quando as asas têm larguras diferentes (conferir as cotas na folha de elevações). " + "Instalar os 5 espigões do canto à cumeeira, o espigão interno (vértice V → topo da cumeeira A) e o RINCÃO (canto côncavo → vértice V): sela de aço sobre o cruzamento dos frechais e chapa interna + pinos nas pontas (folga ≥ 10 mm); sobre o rincão colocar a CALHA metálica (aba de 0,30 m para cada lado, sob as telhas)."],
["Terças", "A terça é BIAPOIADA entre tesouras: cada trecho é cortado em bisel composto contra a face vertical do espigão (folha de corte) e fica encostado na face lateral do banzo, apoiado em estribo/cantoneira de aço (4 pinos Ø12). Em cada tesoura passar a EMENDA PASSANTE — chapa interna de aço em fenda que atravessa o banzo, com pinos inox nos dois trechos —, que transmite só a força axial (tirante do arco do espigão); não é emenda rígida e não dispensa o estribo. A terça fica no plano do banzo (eixo no eixo), sem parafuso por cima."],
["Contraventamento e conferência", "Instalar as diagonais de madeira em X (águas dos vãos de extremidade, planos verticais entre tesouras e painéis das paredes). Conferir: nenhuma peça sem folga na ponta aparada; torque dos pinos; cinta dos 4 cantos."]];
I.push("<!doctype html><html><head><meta charset='utf-8'><title>Manual de montagem — telhado de 4 águas em L</title><style>" + t + "@page{size:A3 landscape;margin:12mm}.pg{page-break-after:always;min-height:240mm}</style></head><body>");
I.push("<div class='pg'><h1>Manual de montagem — telhado de 4 águas em L (com rincão)</h1><div class='faixa'>" + k(l) + "</div>" + (E.preliminar ? "<div class='faixa'>" + k(E.rotulo) + "</div>" : "") + "<p>" + k((C.obra && C.obra.nome) || "") + " — " + H.length + " marcas de peça; " + G.length + " peças individuais.</p><div class='faixa'>" + k(m) + "</div><table><tr><th>Etapa</th><th>O que se monta</th></tr>" + L.map(function (M, N) { return "<tr><td>" + (N + 1) + ". " + k(M[0]) + "</td><td>" + k(M[1]) + "</td></tr>"; }).join("") + "</table></div>"); J++;
L.forEach(function (M, N) { I.push("<div class='pg'><h2>Etapa " + (N + 1) + " — " + k(M[0]) + "</h2><p>" + k(M[1]) + "</p><table><tr><th>Marca</th><th>Descrição</th><th>Seção</th><th>Qtd.</th></tr>" + H.filter(function (O) { return O.marca; }).slice(0, 80).filter(function (O) { var P = O.marca; return (N === 0 && /^(P|PO|FR)$/.test(P)) || (N === 1 && /^(BI|BS|PD|DG|LB)$/.test(P)) || (N === 2 && /^(MI|MS|MP|MG)$/.test(P)) || (N === 3 && /^(CM|E|RC|CB)$/.test(P)) || (N === 4 && P === "T") || (N === 5 && /^(DX|DV|DP)$/.test(P)); }).map(function (O) { return "<tr><td>" + k(O.id) + "</td><td>" + k(O.descricao) + "</td><td>" + k(O.especificacao) + "</td><td>" + O.qtd + "</td></tr>"; }).join("") + "</table></div>"); J++; });
I.push("</body></html>");
return { ok: true, html: I.join(""), paginas: J, etapas: L.length, avisos: [] };
}
function w(B) { h(); var C = b("MadEncaixeTip", "./madencaixetip.js"); if (C && B && B.t3) { try { var D = C.pecasModeloT3(B); if (D.length) return D; } catch (E) { } } return n(B); }
function x(B) { var C = b("MadEngSaidas", "./madengsaidas.js"); return C && C.preliminar(B).preliminar ? "PRELIMINAR — NÃO ATENDE — " : ""; }
function y(B, C) { var D = b("MadEngSaidas", "./madengsaidas.js"); return D.gerarIfc(w(B), { projeto: x(B) + ((C && C.projeto) || "Telhado de 4 águas em L"), opcao: B.opcao, semente: (C && C.semente) || "t3l:" + B.opcao, agora: C && C.agora }); }
function z(B, C) { var D = b("MadEngExport", "./madengexport.js"); return D.gerarDae(w(B), { projeto: x(B) + ((C && C.projeto) || "Telhado de 4 águas em L") }); }
var A = { EXIGENCIA: l, pecasMembros: n, pecasModelo: w, orcar: q, rodar: r, memorial: u, manual: v, ifc: y, dae: z, FAIXA: m, gruposDe: o, multGeo: p };
if (typeof module !== "undefined" && module.exports) module.exports = A;
else a.MadT3LSaidas = A;
})(typeof window !== "undefined" ? window : this);
