/*RA:a07415bf7d2dbcbd7c08e4b05dd1b674:0ac48c0230f2b455decabd179b598fe2*/
(function (a) {
"use strict";
function b(z, A) { if (a[z]) return a[z]; if (typeof require === "function") { try { return require(A); } catch (B) { } } return null; }
var c = null, d = null, e = function (z, A) { return (A == null ? Number(z || 0).toFixed(2) : Number(z || 0).toFixed(A)).replace(".", ","); }, f = function (z) { return JSON.parse(JSON.stringify(z)); }, g = function (z, A) { return Math.sqrt(Math.pow(z[0] - A[0], 2) + Math.pow(z[1] - A[1], 2) + Math.pow(z[2] - A[2], 2)); };
function h() { if (!c) { c = b("MadT4", "./madt4.js"); d = b("MadT3Saidas", "./madt3saidas.js"); } return c; }
function i(z) { return Array.isArray(z) ? z : []; }
function j(z, A) { var B = Math.pow(10, A); return Math.round(z * B + (z >= 0 ? 1e-9 : -1e-9)) / B; }
function k(z) { return String(z == null ? "" : z).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var l = "Exigência de projeto: terças contínuas sobre o caibro de meio de água, ou emenda rígida; emenda articulada sobre o caibro não é permitida sem novo cálculo. A telha apoia nas terças; caibros secundários e ripas não estão no modelo. O cubo do ápice (tubo + chapas radiais) é peça de oficina: solda e detalhe do fabricante/RT.";
var m = "Documento gerado pelo sistema — emissão somente após conferência e ART do responsável técnico";
var n = { P: "Pilares do perímetro", PC: "Pilar central", FR: "Frechal em anel", E: "Espigões", T: "Terças", CB: "Caibros de meio de água", DX: "Diagonais de contraventamento (águas)", DP: "Diagonais de contraventamento (paredes)" };
function o(z) {
h(); var A = [], B = i(z && z.fonte && z.fonte.pecas), C = (B.filter(function (D) { return /MLC/.test(D.material || ""); })[0] || {}).material || "MLC GL24h (EN 14080)";
if (!z || !z.t4) return A;
i(z.t4.membros).forEach(function (D) {
var E = z.secoes && z.secoes[D.g]; if (!n[D.g] || !E || !E.b || !E.h) return;
var F = g(D.p0, D.p1), G = c.upDe(D); A.push({ id: D.id, g: D.g, marca: D.g, grupo: "T4 — " + n[D.g], descricao: n[D.g], material: C, especificacao: "MLC " + j(E.b * 100, 0) + "×" + j(E.h * 100, 0) + " cm", secao: { tipo: "ret", b: E.b, h: E.h }, p0: D.p0, p1: D.p1, up: G, qtd: 1, comprimento_m: F, volume_m3: E.b * E.h * F, unidade: "peça", agua: D.agua, bisel: D.bisel });
});
return A;
}
function p(z, A) {
var B = {}; function C(R) { return Math.round(R[0] * 1000) + "," + Math.round(R[1] * 1000) + "," + Math.round(R[2] * 1000); }
function D(R, S) { var T = C(R); (B[T] = B[T] || []).push(S); }
z.forEach(function (R) { D(R.eixo0 || R.p0, R); D(R.eixo1 || R.p1, R); (R.nos || []).forEach(function (S) { D(S, R); }); });
function E(R, S, T) { return (B[C(R)] || []).filter(function (U) { return U !== S && T.indexOf(U.g) >= 0; }).length > 0; }
function F(R) { return [R.eixo0 || R.p0, R.eixo1 || R.p1]; }
function G(R, S) { var T = 0; z.forEach(function (U) { if (R.indexOf(U.g) < 0) return; F(U).forEach(function (V) { if (E(V, U, S)) T++; }); }); return T; }
var H = [A.cx, A.cz, A.Hap], I = 0, J = 0, K = 0, L = {}, M = 0, N = 0, O = 0;
z.forEach(function (R) { var S = R.eixo1 || R.p1; if (Math.abs(S[0] - H[0]) < 1e-3 && Math.abs(S[1] - H[1]) < 1e-3 && Math.abs(S[2] - H[2]) < 1e-3) { if (R.g === "E") I++; else if (R.g === "CB") J++; else if (R.g === "PC") N++; } });
z.forEach(function (R) { if (R.g === "E") (R.nos || []).forEach(function (S) { if (E(S, R, ["FR"])) K++; }); if (R.g === "FR") F(R).forEach(function (S) { var T = C(S); L[T] = (L[T] || 0) + 1; }); if (R.g === "T" && (R.nos || []).length) M += R.nos.length; });
var P = Object.keys(L).filter(function (R) { return L[R] >= 2; }).length, Q = 0; z.forEach(function (R) { if (R.g === "CB" && R.pe && E(R.pe, R, ["FR", "P"])) Q++; });
return { espigaoApice: I, caibroApice: J, pilarCentralTopo: N, espigaoCanto: 2 * K, cintaCanto: 2 * P, tercaEspigaoAxial: 2 * G(["T"], ["E"]), caibroPe: 2 * Q, tercaEspigao: G(["T"], ["E"]) / 2, tercaCaibro: M, contravDiagonal: 2 * G(["DX"], ["E"]), contravParede: 2 * G(["DP"], ["P", "FR"]), cuboApice: 1 };
}
function q(z) { return d ? d.gruposDe(z) : []; }
function r(z) {
h(); z = z || {};
var A = b("MadOrcamento", "./madorcamento.js"), B = z.pecas || [], C = z.extras || {}, D = z.precos || {}, E = z.bdi == null ? A.BDI_PADRAO : z.bdi, F = z.params || {}, G = z.ligacoes || {}, H = (z.ligacoesT4 && z.ligacoesT4.ligacoes) || {}, I = (z.membros || []), J = z.info || {};
var K = F.incl || 0.3, L = Math.sqrt(1 + K * K), M = F.beiral || 0, N = A.preco, O = F.n || J.n || 6, P = J.apotema || (F.R * Math.cos(Math.PI / O)), Q = Math.tan(Math.PI / O);
var R = 0, S = 0; B.forEach(function (za) { if (/MLC/.test(String(za.material || "")) && za.volume_m3) { R += za.volume_m3; S += A.areaFaces(za); } });
function T(za) { return I.filter(function (Aa) { return Aa.g === za; }).length; }
var U = T("P") + T("PC"), V = G.placaBase || { dimensoes_mm: [0, 0], chumbadores: { total: 0 } }, W = V.dimensoes_mm[0] / 1000, X = (V.espessura_mm || 25) / 1000, Y = G.base || { n: 0, comprimento: 0, chapa: { largura_mm: 0 } };
var Z = U * (W * W * X * 7850 + 2 * ((Y.chapa && Y.chapa.largura_mm) || 0) / 1000 * ((Y.comprimento || 0) + 0.10) * 0.016 * 7850), _ = U * ((V.chumbadores && V.chumbadores.total) || 0);
var $ = p(I, J), aa = 0, ba = 0, ca = 0, da = {}, ea = c.CUBO;
Object.keys(H).forEach(function (za) {
var Aa = H[za], Ba = $[za] || 0, Ca = q(Aa), Da = 0, Ea = 0.2, Fa = Math.max(0.03, Aa.chapa ? Aa.chapa.largura_mm / 1000 : 0.1);
Ca.forEach(function (Ga) { Da += Ga.n; Ea = Math.max(Ea, (Ga.pn && Ga.pn.comprimento) || 0.2); if (Ga.pn && Ga.pn.nc > 1 && Ga.pn.centroGrupo) Fa = Math.max(Fa, 2 * Ga.pn.centroGrupo.a + 4 * Ga.pn.d); });
aa += Ba * Da; if (za !== "cuboApice") ba += Ba * 0.008 * Fa * (Ea + 0.05) * 7850; da[za] = { mult: Ba, grupos: Ca.map(function (Ga) { return { nome: Ga.nome, n: Ga.n }; }), pinosPorInstancia: Da, total: Ba * Da };
});
if (H.tercaEspigao) ca += ($.tercaEspigao || 0) * 2 * H.tercaEspigao.porApoio;
if (H.tercaCaibro) ca += ($.tercaCaibro || 0) * H.tercaCaibro.porApoio;
var fa = T("E") + T("CB"), ga = H.espigaoApice && H.espigaoApice.chapa ? H.espigaoApice.chapa.largura_mm / 1000 : 0.15, ha = H.espigaoApice && H.espigaoApice.pinos ? (H.espigaoApice.pinos.comprimento || 0.2) : 0.2, ia = (z.aparo && z.aparo.cubo) ? 0.1 : 0.1;
var ja = (ea.desce + ea.sobe) * ea.kgm + fa * 0.008 * ga * (ha + 0.20) * 7850 + 0.15 * 0.15 * 0.012 * 7850, ka = 0, la = 0; I.forEach(function (za) { if (za.g === "E") ka += g(za.eixo0 || za.p0, za.eixo1 || za.p1); if (za.g === "CB") la += g(za.eixo0 || za.p0, za.eixo1 || za.p1); });
var ma = O * Math.pow(P + M, 2) * Q * L, na = O * 2 * (P + M) * Q, oa = O * (F.lado || 2 * F.R * Math.sin(Math.PI / O));
var pa = (C.prazoSemanas != null ? Number(C.prazoSemanas) : 5), qa = C.horasEncarregado != null ? Number(C.horasEncarregado) : pa * 44, ra = C.horasEngenheiro != null ? Number(C.horasEngenheiro) : Math.round(0.2 * pa * 44), sa = C.areaAndaime != null ? Number(C.areaAndaime) : j(oa * (C.alturaAndaime || 4.5), 0), ta = C.mesesAndaime != null ? Number(C.mesesAndaime) : 2;
var ua = [], va;
function wa(za, Aa, Ba, Ca, Da) { var Ea = N(Ca, D), Fa = j(Ba, 3); ua.push({ etapa: va, codigo: za, descricao: Aa, un: Ea.un, qtd: Fa, pu: Ea.pu, total: j(Fa * Ea.pu, 2), fonte: Ea.fonte, chave: Ca, adotado: Ea.adotado, editado: Ea.editado, obs: Da || "" }); }
va = "01 ESTRUTURA DE MADEIRA (MLC)";
wa("01.01", "Fornecimento de MLC GL24h aplainada — pilares, frechal em anel, espigões, terças" + (T("CB") ? ", caibros de meio" : "") + (T("PC") ? " e pilar central" : ""), R, "mlc");
wa("01.02", "Frete da madeira até a obra", R, "frete"); wa("01.03", "Montagem da estrutura", R, "montagem");
wa("01.04", "Caminhão guindauto para içamento (" + (C.diariasMunck != null ? C.diariasMunck : 2) + " diárias de 8 h)", C.horasMunck != null ? Number(C.horasMunck) : (C.diariasMunck != null ? Number(C.diariasMunck) : 2) * 8, "munck_h");
wa("01.05", "Proteção da madeira aparente: stain/verniz marítimo 3 demãos", S, "verniz");
va = "02 LIGAÇÕES E FERRAGENS";
wa("02.01", "Peças de aço galvanizado a fogo — bases engastadas dos pilares (placa + chapas em cruz); as selas e cintas do canto entram pelas chapas dimensionadas de cada ligação (02.04)", Z, "aco_galv");
wa("02.02", "Chumbadores M20 inox A4-70 com ancoragem química", _, "chumb20");
wa("02.03", "Pinos inox dos nós (TODOS os grupos de pinos de cada nó, contados pela geometria: cubo do ápice, sela e cinta do canto, estribos das terças, caibros, contraventamento); os de Ø10 e Ø12 orçados ao preço do Ø16", aa + U * (2 * (Y.n || 0)), "pino16");
wa("02.04", "Chapas internas de aço inox 8 mm dos nós (inclui selas, cintas do canto e estribos, pela chapa dimensionada de cada ligação)", ba, "inox_kg");
wa("02.05", "Cubo de aço do ápice: tubo Ø114,3×6,3 (" + e(ea.desce + ea.sobe) + " m) + " + fa + " chapas radiais t = 8 mm + chapa de topo 150×150×12, galvanizado a fogo", ja, "aco_galv");
wa("02.06", "Parafusos SFS WT-T 8,2×300 (terça × espigão" + (T("CB") ? ", terça × caibro" : "") + ")", ca, "wt300");
va = "03 COBERTURA";
wa("03.01", "Telha cerâmica sobre ripas, fornecida e instalada (área inclinada das " + O + " águas)", ma, "telha_cer");
wa("03.02", "Rufos dos espigões (" + O + " espigões " + e(ka) + " m) e do ápice", ka, "rufo");
wa("03.03", "Calhas dos beirais (" + O + " lados)", na, "calha"); wa("03.04", "Condutores pluviais", C.condutoresM != null ? Number(C.condutoresM) : 12, "condutor");
va = "04 SERVIÇOS GERAIS E ADMINISTRAÇÃO LOCAL";
wa("04.01", "Andaime (" + ta + " meses)", sa * ta, "andaime_m2mes"); wa("04.02", "Montagem e desmontagem do andaime", sa, "andaime_mont");
wa("04.03", "Encarregado de carpintaria (" + pa + " semanas)", qa, "encarregado_h"); wa("04.04", "Acompanhamento técnico do engenheiro (20 % do prazo)", ra, "engenheiro_h");
wa("04.05", "Mobilização, desmobilização e canteiro", 1, "mobilizacao"); wa("04.06", "ART de execução", 1, "art");
var xa = j(ua.reduce(function (za, Aa) { return za + Aa.total; }, 0), 2), ya = {}; ua.forEach(function (za) { ya[za.etapa] = j((ya[za.etapa] || 0) + za.total, 2); });
return { opcao: z.opcao || "T4", nome: z.nome || "", itens: ua, etapas: ya, custo_direto: xa, bdi: E, preco: j(xa * (1 + E), 2), volumes: { mlc: j(R, 3) }, area_verniz: j(S, 1), area_telhado_m2: j(ma, 2), pinos: { total: aa, porLigacao: da, base: U * (2 * (Y.n || 0)) }, kgChapa: j(ba, 1), kgCubo: j(ja, 1), nWT: ca, multiplicidade: $,
adotados: ua.filter(function (za) { return za.adotado; }).length,
pendencias: ["Preço da telha cerâmica = o da telha PIR do banco (o mais alto; sem referência cerâmica publicada nesta base) — substituir pelo da obra.", "Ripas, caibrinhos e rufos cerâmicos dentro do preço da telha; caibros secundários não modelados.", "Cubo do ápice: peso estimado do tubo + chapas radiais; orçar com o fabricante (solda e galvanização).", "Fundação e vedações fora do escopo da madeira."] };
}
function s(z, A, B, C, D) {
h();
var E = b("MadT4Lig", "./madt4lig.js"), F = 0;
B("dimensionar", { it: 0 });
var G = E.projetar(A, z.partida, { voltasBase: 2, aoIterar: function (O, P, Q) { F = O + 1; B("dimensionar", { it: F, pior: Q, sec: P }); } });
B("auditoria");
var H = G.resultado, I = A._pad4 || {};
B("orcamento");
var J = r({ opcao: z.opcao, nome: z.nomeOpcao, pecas: G.fonte.pecas, params: I.params, secoes: G.secoes, ligacoes: G.ligacoes, ligacoesT4: G.ligacoesT4, membros: G.t4.membros, info: G.t4.info, aparo: G.aparo, extras: z.extras, precos: z.precos, bdi: z.bdi });
var K = I._vento || A._vento || {}, L = (H.avisos || []).slice();
var M = f(G.ligacoes); M.verificacoes = (M.verificacoes || []).concat(G.ligacoesT4.verificacoes.map(function (O) { return { nome: "T4 · " + O.nome, eta: O.eta, ok: O.ok }; })); if (G.ligacoesT4.ok === false) M.ok = false;
var N = {
ok: !G.semSolucao && (!M || M.ok !== false) && G.ligacoesT4.ok !== false && !(G.auditoria && G.auditoria.achados.length), semSolucao: !!G.semSolucao, tipologia: "T4", sistema: "poligonal",
opcao: z.opcao, nomeOpcao: z.nomeOpcao, secoes: G.secoes, iteracoes: G.historico.length, pior: G.pior, grupos: H.grupos, flechas: H.flechas, flechasMm: H.flechasMm || null, reacoes: H.reacoes,
combinacoes: H.combinacoes, avisos: L, avisosAnalise: H.avisosAnalise || [], v0: K.v0 != null ? K.v0 : (K.entrada && K.entrada.v0) || null, cargasTotais: H.cargasTotais || null, QCOB: H.QCOB || null,
ligacoes: M, ligacoesT4: G.ligacoesT4, ligacoesT2: G.ligacoesT4, rigidezBase: G.rigidezBase, fonte: G.fonte, auditoria: G.auditoria || { achados: [], porRegra: {}, ok: true }, orcamento: J, t7: null, t4: G.t4, aparo: G.aparo,
espigao: H.espigao, espigaoViga: H.espigaoViga || null, semCinta: G.semCinta || null, detalheSela: H.detalheSela, cubo: H.cubo || null, slipC: H.slipC || null, cinta: H.cinta, caibro: H.caibro, pilarCentral: H.pilarCentral, topo: H.topo, creditoTopo: H.creditoTopo, porModelo: H.porModelo || null, modelos: H.modelos, slipT: H.slipT || null, torcaoFR: H.torcaoFR || null, esf: H.esf, compressaoE: H.compressaoE || null, ms: Date.now() - C };
N.memoria = { vento: K.ok ? { memoria: K.memoria, edicoes: K.edicoes, avisos: K.avisos, v0: K.v0, s1: K.s1, s2: K.s2, s3: K.s3, vk: K.vk, q: K.q, cpi: K.cpi, excentricidade: K.excentricidade, casos: (K.casos || []).map(function (O) { return { id: O.id, nome: O.nome, direcao: O.direcao, cpi: O.cpi, cpiMotivo: O.cpiMotivo, q: O.q }; }), geometria: K.geometria, norma: K.norma, edicao: K.edicao } : null,
cargas: { telha: I.params && I.params.telha && I.params.telha.peso }, pesoMLC: I.pesoMLC, classe: I.classe, umidade: I.umidade, limVao: I.limVao, limBalanco: I.limBalanco, vento_entrada: A.vento ? { local: A.vento.local, s1: A.vento.s1, categoria: A.vento.categoria, grupoS3: A.vento.grupoS3 } : null };
return N;
}
var t = "body{font:11pt/1.45 'Segoe UI',Arial,sans-serif;color:#222;margin:24mm 20mm}h1{font-size:19pt;margin:0 0 4px}h2{font-size:13pt;border-bottom:2px solid #1f4e79;color:#1f4e79;margin-top:22px}table{border-collapse:collapse;width:100%;margin:8px 0;font-size:10pt}th,td{border:1px solid #999;padding:3px 6px;text-align:left}th{background:#e8eef5}.ok{color:#0a6b2d}.nok{color:#b00020;font-weight:700}.faixa{border:2px solid #b00020;color:#b00020;padding:6px 10px;margin:10px 0;font-weight:700}.nota{font-size:9.5pt;color:#555}@page{size:A4;margin:12mm}";
function u(z, A) {
h(); A = A || {}; var B = b("MadEngSaidas", "./madengsaidas.js"), C = B ? B.preliminar(z) : { preliminar: false, rotulo: "PRELIMINAR — NÃO ATENDE", motivos: [] }, D = A.obra || {}, E = A.documento || {}, F = z.t4 || {}, G = F.info || {}, H = F.params || {}, I = [], J = [], K = [];
if (!z || z.tipologia !== "T4" || !z.t4) return { ok: false, motivo: "Resultado sem a T4 (res.t4).", html: "" };
function L(W) { J.push(W); I.push("<h2>" + k(W) + "</h2>"); }
var M = G.n === 8 ? "oitavado" : "sextavado";
I.push("<!doctype html><html><head><meta charset='utf-8'><title>Memorial de cálculo — telhado " + M + "</title><style>" + t + "</style></head><body>");
if (C.preliminar) I.push("<div class='faixa'>" + k(C.rotulo) + " — a estrutura NÃO atende em todos os itens; nada deste documento vale para execução.<br>" + i(C.motivos).map(k).join("<br>") + "</div>");
I.push("<h1>Memorial de cálculo — telhado " + M + " em MLC (T4)</h1><p>" + k(D.nome || H.nome || "") + (D.cidade ? " — " + k(D.cidade) : "") + " · " + k(E.numero || "EST-MAD-T4-MEM") + " · rev. " + k(E.revisao || "R00") + " · " + k(E.data || "") + (z.nomeOpcao ? " · opção " + k(z.opcao) + ": " + k(z.nomeOpcao) : "") + "</p><div class='faixa'>" + k(m) + "</div>");
L("1. Objeto e geometria");
I.push("<p>Estrutura de madeira laminada colada (MLC) de cobertura em <b>" + G.n + " águas</b> sobre planta " + (G.n === 8 ? "octogonal" : "hexagonal") + " regular: raio " + e(G.R) + " m (lado " + e(G.lado) + " m, apótema " + e(G.apotema) + " m), pé-direito " + e(H.peDireito) + " m, inclinação " + e(G.incl * 100, 0) + " %, beiral " + e(G.beiral) + " m, ápice a " + e(G.Hap) + " m; " + G.n + " espigões radiais" + (G.caibro ? ", " + G.n + " caibros de meio de água" : "") + (G.pilarCentral ? ", pilar central" : ", sem pilar central") + ".</p>");
I.push("<table><tr><th>Elemento</th><th>Papel</th></tr><tr><td>Espigões (" + G.n + ")</td><td>Vigas inclinadas do canto ao ápice; recebem as pontas das terças das duas águas vizinhas e concorrem no cubo central.</td></tr><tr><td>Cubo do ápice</td><td>Nó de " + (G.n + (G.caibro ? G.n : 0)) + " barras: tubo de aço central com chapas radiais soldadas, cada barra com a sua chapa em fenda e folga ≥ 10 mm das vizinhas (decisão e justificativa em T4-REFERENCIA.md §3).</td></tr><tr><td>Terças</td><td>Anéis poligonais por água, de espigão a espigão" + (G.caibro ? ", contínuas sobre o caibro de meio" : "") + ".</td></tr><tr><td>Frechal em anel</td><td>Viga de respaldo sobre os pilares; a tração do anel é a CINTA que resolve o empuxo horizontal do espigão no canto.</td></tr></table>");
L("2. Normas e premissas");
I.push("<p>NBR 7190-1:2022 (critérios; texto transcrito na biblioteca da RA), NBR 6120:2019 (ações), NBR 6123 (vento), NBR 8681 (combinações), NBR 8800 (chapas, cubo e chumbadores). A MLC segue a EN 14080 (classe GL24h; fonte secundária declarada).</p><ul>" + i(z.avisos).filter(function (W) { return /PREMISSA|não modelad|T4:/.test(W); }).slice(0, 8).map(function (W) { return "<li>" + k(W) + "</li>"; }).join("") + "</ul>");
if (z.memoria && z.memoria.vento && z.memoria.vento.edicoes) I.push("<p class='nota'>NBR 6123. " + k(z.memoria.vento.edicoes) + "</p>");
I.push("<div class='faixa'>" + k(l) + "</div>");
L("3. Ações");
var N = z.cargasTotais || {};
I.push("<table><tr><th>Ação</th><th>Valor</th></tr><tr><td>Peso próprio MLC (γ = " + e(z.memoria && z.memoria.pesoMLC || 5, 1) + " kN/m³) — resultante vertical</td><td>" + e(Math.abs((N.G1 || [0, 0, 0])[1])) + " kN</td></tr><tr><td>G2 — telha + ripas (" + e(H.telha && H.telha.peso) + " kN/m² inclinado), área " + e(z.orcamento && z.orcamento.area_telhado_m2) + " m²</td><td>" + e(Math.abs((N.G2 || [0, 0, 0])[1])) + " kN</td></tr><tr><td>Q — sobrecarga de cobertura (NBR 6120, por m² de planta)</td><td>" + e(Math.abs((N.Q || [0, 0, 0])[1])) + " kN</td></tr><tr><td>Vento — V0</td><td>" + (z.v0 != null ? e(z.v0, 1) + " m/s" : "—") + "</td></tr></table>");
I.push("<p class='nota'>Vento: a NBR 6123:2023 não traz coeficientes para telhado poligonal; PREMISSA CONSERVADORA DECLARADA: campo de pressões da Tabela 5 (duas águas) do retângulo circunscrito ao polígono projetado sobre as " + G.n + " águas, normal a cada uma, com o beiral a barlavento, azimutes 0° e 90° (e giro de 22,5° no octógono); a confirmar pelo RT (ou ensaio em túnel de vento). Combinações ELU/ELS pela NBR 8681 + 2ª ordem + abertura dominante excepcional; " + z.combinacoes + " combinações ELU.</p>");
L("4. Resultados por grupo (NBR 7190-1:2022)");
var O = Object.keys(z.secoes || {}).filter(function (W) { return n[W] && z.grupos[W]; });
I.push("<table><tr><th>Grupo</th><th>Seção (cm)</th><th>η máx.</th><th>Governa</th></tr>" + O.map(function (W) { var X = z.secoes[W], Y = z.grupos[W]; return "<tr><td>" + k(n[W]) + "</td><td>" + j(X.b * 100, 0) + " × " + j(X.h * 100, 0) + "</td><td class='" + (Y.eta <= 1 ? "ok" : "nok") + "'>" + e(Y.eta, 3) + "</td><td>" + k(Y.governa || "") + "</td></tr>"; }).join("") + "</table>");
L("5. Espigões, cubo do ápice e cinta do canto");
var P = z.espigao || {}, Q = z.cinta || {}, R = z.porModelo || {}, S = z.slipT;
I.push("<p>Comprimento de flambagem do espigão: L0 = " + (z.compressaoE ? e(z.compressaoE.L0y) + " m (canto → cubo, sem crédito das terças)" : "—") + "; λ máx. = " + (z.compressaoE ? e(z.compressaoE.lambdaMax, 1) + " (limite 140)" : "—") + ". Flexão OBLÍQUA com compressão: My e Mz do pórtico 3D, interação 7190-1. Momento de projeto: o MAIOR entre a envolvente dos modelos e a viga bi-apoiada canto–ápice com as forças verticais reais das terças" + (z.espigaoViga ? " (viga " + e(z.espigaoViga.M) + " kN·m × modelo " + e(z.espigaoViga.Mmodelo) + " kN·m na pior combinação)" : "") + ".</p><table><tr><th>Esforço de extremidade do espigão (ELU, kN)</th><th>N</th><th>Cortante</th><th>H (empuxo)</th><th>V</th></tr><tr><td>Canto</td><td>" + e(P.heel && P.heel.N) + "</td><td>" + e(P.heel && P.heel.S) + "</td><td>" + e(P.heel && P.heel.H) + "</td><td>" + e(P.heel && P.heel.V) + "</td></tr><tr><td>Cubo do ápice</td><td>" + e(P.apice && P.apice.N) + "</td><td>" + e(P.apice && P.apice.S) + "</td><td>" + e(P.apice && P.apice.H) + "</td><td>" + e(P.apice && P.apice.V) + "</td></tr></table><p>Tração máxima do anel de frechal: " + e(Q.N) + " kN; força de EXTREMIDADE do frechal no canto (a que a cinta transmite): " + e(Q.fim && Q.fim.N) + " kN; equilíbrio do nó: N_anel = H/(2·sen β) = " + e(P.heel ? P.heel.H / (2 * Math.sin(G.beta)) : 0) + " kN.</p>");
I.push("<p><b>Envolvente de modelos (o comportamento depende da ligação: arco com tirante × viga apoiada).</b> " + k(z.modelos || "") + ". O modelo (c), sem o pilar central, trata o cubo como NÃO apoiado: os espigões trabalham em arco e o anel de frechal é o tirante; η do espigão " + ["a", "b", "c"].filter(function (W) { return R[W] && R[W].E; }).map(function (W) { return "(" + W + ") " + e(R[W].E.eta, 3); }).join(" · ") + (S ? "; estribo da terça com deslizamento: " + S.n + " pinos Ø" + Math.round(S.d * 1000) + " por ponta, Ku = " + Math.round(S.Ku) + " kN/m por pino (NBR 7190-1:2022, 7.1.12)" : "") + ".</p>");
I.push("<p><b>Cinta do canto.</b> Dimensionada por MAX(N do modelo da envolvente a/b/d; H/(2·sen β)). Detalhe padrão: sela + cinta numa CHAPA ÚNICA (a mesma chapa em fenda no espigão e nos dois frechais, pinos da cinta no eixo do frechal), verificada por M = H·e_v no plano; a madeira do frechal fica sem torção" + (z.detalheSela === "torcao" ? " — NESTA emissão foi escolhido o detalhe ALTERNATIVO (sela só sobre o frechal) com a torção T = H·δ/(2·cos β) verificada na madeira (o b cresce primeiro)" : "") + ". " + k(z.semCinta ? z.semCinta.motivo : "") + ".</p>");
if (z.creditoTopo) I.push("<p>Travamento do topo dos pilares: " + k(z.creditoTopo.motivo) + ".</p>");
L("6. Ligações");
var T = (z.ligacoesT4 && z.ligacoesT4.ligacoes) || {};
I.push("<table><tr><th>Ligação</th><th>Pinos (n × Ø)</th><th>η</th></tr>" + Object.keys(T).map(function (W) { var X = T[W]; return "<tr><td>" + k(W) + "</td><td>" + (X.pinos && X.pinos.n ? X.pinos.n + " × Ø" + Math.round((X.pinos.d || 0) * 1000) : (X.porApoio ? X.porApoio + " parafusos WT" : "—")) + "</td><td class='" + (X.eta <= 1 ? "ok" : "nok") + "'>" + e(X.eta, 3) + "</td></tr>"; }).join("") + "</table>");
I.push("<p class='nota'>Cubo do ápice: tubo de aço Ø114,3 × 6,3 mm com chapas radiais t = 8 mm; cada espigão/caibro entra com a sua chapa em fenda, a ≥ 10 mm do tubo e dos vizinhos. Sela do espigão no canto: momento N·δ (δ = h_FR/2) no grupo de pinos (momento polar); cinta pela força de extremidade do frechal, chapa verificada pela seção bruta, líquida (fu/γa2, γa2 = 1,35) e esmagamento dos furos (NBR 8800); torção nas pontas do frechal com H·cos β (7190-1). Vento local de aresta (cpe −1,2 em faixa de " + e(z.ligacoesT4 && z.ligacoesT4.ventoLocal ? z.ligacoesT4.ventoLocal.wf_m : 0, 2) + " m ao longo do espigão; EN 1991-1-4, Tab. 7.5 — fonte SECUNDÁRIA, a confirmar pelo RT) nas ligações terça × espigão e sela.</p><h3>Folga construtiva (encontros)</h3><p>As pontas da peça comprimida (espigão e caibro no cubo, frechal nos cantos, terça junto ao espigão) são aparadas com folga ≥ 10 mm das faces vizinhas; a carga passa SÓ pelas chapas internas e pinos (sem contato madeira–madeira). Folga mínima medida: <b>" + e(z.aparo && z.aparo.resumo ? z.aparo.resumo.minimo_mm : 0, 1) + " mm</b> em " + (z.aparo && z.aparo.resumo ? z.aparo.resumo.n : 0) + " pontas.</p>");
L("7. Verificações de serviço");
var U = z.flechas || {};
I.push("<table><tr><th>Grupo</th><th>η flecha (L/" + (z.memoria && z.memoria.limVao || 300) + ")</th></tr>" + Object.keys(U).map(function (W) { return "<tr><td>" + k(n[W] || W) + "</td><td>" + e(U[W], 3) + "</td></tr>"; }).join("") + "</table><p class='nota'>K_br,1 (NBR 7190-1:2022, 6.6.2) não se aplica: a T4 não tem banzo de tesoura; o espigão é verificado com L0 = comprimento total, sem travamento lateral.</p>");
L("8. Orçamento (resumo)");
var V = z.orcamento || {}; I.push("<p>Custo direto R$ " + e(V.custo_direto, 2) + " · preço com BDI " + e((V.bdi || 0) * 100, 2) + " % = R$ " + e(V.preco, 2) + " · MLC " + e(V.volumes && V.volumes.mlc, 3) + " m³ · pinos (todos os grupos de cada nó, pela geometria): " + (V.pinos ? V.pinos.total + V.pinos.base : 0) + " un.</p>");
L("9. Pendências e não modelado");
I.push("<ul><li>" + k(l) + "</li><li>Torção por excentricidade do vento (6.6) e vento em outros azimutes: não modelados.</li><li>Caibros secundários e ripas: não modelados (dentro do preço da telha).</li><li>Vento em telhado poligonal: premissa conservadora (Tabela 5 do retângulo circunscrito) — confirmar com o RT/ensaio. O cpe local −1,2 nas arestas (EN 1991-1-4, Tab. 7.5 — fonte SECUNDÁRIA) é premissa a confirmar pelo RT.</li><li>Solda e detalhe do cubo do ápice, sela do canto e chapa de topo do pilar central: do fabricante/RT.</li><li>Valores da NBR 7190-1:2022 conferidos na transcrição da biblioteca; MLC pela EN 14080 (fonte secundária).</li></ul>" + (i(z.auditoria && z.auditoria.achados).length ? "<h3>Achados do auditor</h3><ul>" + z.auditoria.achados.map(function (W) { return "<li class='nok'>" + k(W.mensagem) + "</li>"; }).join("") + "</ul>" : "<p class='ok'>Auditor: nenhum achado.</p>"));
I.push("<p class='nota'>" + k(m) + "</p></body></html>");
return { ok: true, html: I.join(""), titulo: "Memorial de cálculo — telhado " + M, secoes: J, avisos: K, situacao: C };
}
function v(z, A) {
h(); A = A || {}; if (!z || z.tipologia !== "T4" || !z.t4) return { ok: false, html: "", avisos: ["Resultado sem a T4."], paginas: 0 };
var B = b("MadEngSaidas", "./madengsaidas.js"), C = B ? B.preliminar(z) : { preliminar: false, rotulo: "PRELIMINAR — NÃO ATENDE" }, D = z.t4.info, E = z.t4.membros, F = z.fonte.pecas, G = [], H = 0;
function I(K) { return E.filter(function (L) { return L.g === K; }).length; }
var J = [["Pilares e frechal em anel", "Montar os " + I("P") + " pilares do perímetro" + (I("PC") ? " e o pilar central" : "") + " sobre as bases engastadas; assentar o frechal em anel (" + D.n + " lados). Os dois frechais de cada canto ficam a ≥ 10 mm do espigão: o anel fecha pela CINTA de aço (chapa interna + pinos) em cada canto."],
["Cubo do ápice", "Posicionar o cubo de aço (tubo central com " + (I("E") + I("CB")) + " chapas radiais) no centro" + (I("PC") ? ", com o tubo descendo " + (z.aparo && z.aparo.cubo ? Math.round(z.aparo.cubo.desce * 100) : 40) + " cm dentro do pilar central (fenda + pinos)" : ", escorado provisoriamente até fechar o anel de terças") + "; conferir prumo e nível."],
["Espigões", "Instalar os " + I("E") + " espigões do canto ao cubo: sela de aço sobre o frechal no canto e chapa interna em fenda + pinos no cubo; a ponta fica a ≥ 10 mm do tubo e dos vizinhos (folga cotada na folha E04)."],
["Caibros de meio de água", I("CB") ? "Instalar os " + I("CB") + " caibros de meio sobre o pilar do meio do lado, com a ponta no cubo (folga ≥ 10 mm)." : "Esta geometria não leva caibro de meio de água (lado ≤ 4,5 m): etapa suprimida."],
["Terças", "Instalar as terças das " + D.n + " águas, de espigão a espigão; as pontas têm bisel em planta e assentam em estribo de aço (chapa interna + pinos), com folga ≥ 10 mm da madeira do espigão; fixar com parafusos de rosca total a 45°. " + (D.caibro ? "As terças são contínuas sobre o caibro." : "")],
["Contraventamento e conferência", "Instalar as diagonais de madeira em X (águas e painéis das paredes). Conferir: nenhuma peça sem folga na ponta aparada; torque dos pinos; cinta dos " + D.n + " cantos."]];
G.push("<!doctype html><html><head><meta charset='utf-8'><title>Manual de montagem — telhado " + (D.n === 8 ? "oitavado" : "sextavado") + "</title><style>" + t + "@page{size:A3 landscape;margin:12mm}.pg{page-break-after:always;min-height:240mm}</style></head><body>");
G.push("<div class='pg'><h1>Manual de montagem — telhado " + (D.n === 8 ? "oitavado" : "sextavado") + "</h1><div class='faixa'>" + k(l) + "</div>" + (C.preliminar ? "<div class='faixa'>" + k(C.rotulo) + "</div>" : "") + "<p>" + k((A.obra && A.obra.nome) || "") + " — " + F.length + " marcas de peça; " + E.length + " peças individuais.</p><div class='faixa'>" + k(m) + "</div><table><tr><th>Etapa</th><th>O que se monta</th></tr>" + J.map(function (K, L) { return "<tr><td>" + (L + 1) + ". " + k(K[0]) + "</td><td>" + k(K[1]) + "</td></tr>"; }).join("") + "</table></div>"); H++;
J.forEach(function (K, L) { G.push("<div class='pg'><h2>Etapa " + (L + 1) + " — " + k(K[0]) + "</h2><p>" + k(K[1]) + "</p><table><tr><th>Marca</th><th>Descrição</th><th>Seção</th><th>Qtd.</th></tr>" + F.filter(function (M) { return M.marca; }).slice(0, 80).filter(function (M) { var N = M.marca; return (L === 0 && /^(P|PC|FR)$/.test(N)) || (L === 2 && N === "E") || (L === 3 && N === "CB") || (L === 4 && N === "T") || (L === 5 && /^(DX|DP)$/.test(N)); }).map(function (M) { return "<tr><td>" + k(M.id) + "</td><td>" + k(M.descricao) + "</td><td>" + k(M.especificacao) + "</td><td>" + M.qtd + "</td></tr>"; }).join("") + "</table></div>"); H++; });
G.push("</body></html>");
return { ok: true, html: G.join(""), paginas: H, etapas: J.length, avisos: [] };
}
function w(z, A) { var B = b("MadEngSaidas", "./madengsaidas.js"); return B.gerarIfc(o(z), { projeto: (A && A.projeto) || "Telhado poligonal", opcao: z.opcao, semente: (A && A.semente) || "t4:" + z.opcao, agora: A && A.agora }); }
function x(z, A) { var B = b("MadEngExport", "./madengexport.js"); return B.gerarDae(o(z), { projeto: (A && A.projeto) || "Telhado poligonal" }); }
var y = { EXIGENCIA: l, pecasMembros: o, multGeo: p, orcar: r, rodar: s, memorial: u, manual: v, ifc: w, dae: x, FAIXA: m, NOME_G: n };
if (typeof module !== "undefined" && module.exports) module.exports = y;
else a.MadT4Saidas = y;
})(typeof window !== "undefined" ? window : this);
