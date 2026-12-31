/*RA:11b498cdca9ebeeeaee829f9953377aa:a73f1f5b216872426d1e9b7037e8b7ea*/
(function (a) {
"use strict";
function b(y, z) { if (a[y]) return a[y]; if (typeof require === "function") { try { return require(z); } catch (A) { } } return null; }
var c = null, d = function (y, z) { return (z == null ? Number(y || 0).toFixed(2) : Number(y || 0).toFixed(z)).replace(".", ","); }, e = function (y) { return JSON.parse(JSON.stringify(y)); }, f = function (y, z) { return Math.sqrt(Math.pow(y[0] - z[0], 2) + Math.pow(y[1] - z[1], 2) + Math.pow(y[2] - z[2], 2)); };
function g() { if (!c) c = b("MadT5", "./madt5.js"); return c; }
function h(y) { return Array.isArray(y) ? y : []; }
function i(y, z) { var A = Math.pow(10, z); return Math.round(y * A + (y >= 0 ? 1e-9 : -1e-9)) / A; }
function j(y) { return String(y == null ? "" : y).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var k = "Documento gerado pelo sistema — emissão somente após conferência e ART do responsável técnico";
var l = "Exigência de projeto: a parede/viga existente (pergolado encostado) e a fundação dos pilares NÃO fazem parte desta verificação — as reações das ligações são entregues ao responsável técnico. As placas de cobertura (policarbonato/vidro) têm vão e fixação do fabricante.";
function m(y) {
g(); var z = [], A = "MLC GL24h (EN 14080)", B = { P: "Pilar", VP: "Viga principal", VS: "Viga secundária (caibro)", MF: "Mão-francesa" }, C = y.t5.info;
h(y.t5.membros).forEach(function (G) {
var H = y.secoes && y.secoes[G.g]; if (!B[G.g] || !H || !H.b || !H.h) return;
var I = f(G.p0, G.p1), J = c.upDe(G);
z.push({ id: G.id, g: G.g, marca: G.g, grupo: "T5 — " + B[G.g], descricao: B[G.g], material: A, especificacao: "MLC " + i(H.b * 100, 0) + "×" + i(H.h * 100, 0) + " cm", secao: { tipo: "ret", b: H.b, h: H.h }, p0: G.p0, p1: G.p1, up: J, qtd: 1, comprimento_m: I, volume_m3: H.b * H.h * I, unidade: "peça", bisel: G.bisel });
});
if (C.ripa && y.secoes && y.secoes.RP) { var D = y.secoes.RP, E = C.Hh, F; C.ripa.xs.forEach(function (G, H) { var I = (y.t5.info.Hh || 0) - (G * C.incl) + (y.secoes.VS ? y.secoes.VS.h / 2 + D.h / 2 : 0); z.push({ id: "RP" + (H + 1), g: "RP", marca: "RP", grupo: "T5 — Ripado", descricao: "Ripa", material: A, especificacao: "MLC " + i(D.b * 100, 0) + "×" + i(D.h * 100, 0) + " cm", secao: { tipo: "ret", b: D.b, h: D.h }, p0: [G, C.z0, I], p1: [G, C.zN, I], up: [0, 0, 1], qtd: 1, comprimento_m: C.zN - C.z0, volume_m3: D.b * D.h * (C.zN - C.z0), unidade: "peça" }); });
}
return z;
}
function n(y) { var z = []; if (y && y.pinos && y.pinos.ok !== false && y.pinos.n && !y.pinosPilar) z.push({ nome: "peça", n: y.pinos.n, pn: y.pinos }); if (y && y.pinosPilar && y.pinosPilar.n) z.push({ nome: "pilar", n: y.pinosPilar.n, pn: y.pinosPilar }); if (y && y.pinosViga && y.pinosViga.n) z.push({ nome: "viga", n: y.pinosViga.n, pn: y.pinosViga }); return z; }
function o(y) {
g(); y = y || {};
var z = b("MadOrcamento", "./madorcamento.js"), A = y.pecas || [], B = y.extras || {}, C = y.precos || {}, D = y.bdi == null ? z.BDI_PADRAO : y.bdi, E = y.params || {}, F = y.secoes || {}, G = (y.ligacoesT5 && y.ligacoesT5.ligacoes) || {}, H = y.membros || [], I = (y.ligacoesT5 && y.ligacoesT5.multiplicidade) || {}, J = y.info || {};
var K = z.preco;
var L = 0, M = 0; A.forEach(function (la) { if (/MLC/.test(String(la.material || "")) && la.volume_m3) { L += la.volume_m3; M += z.areaFaces(la); } });
var N = H.filter(function (la) { return la.g === "P"; }).length, O = H.filter(function (la) { return la.g === "MF"; }).length, P = H.filter(function (la) { return la.g === "VS"; }).length;
var Q = (G.base && G.base.placaBase) || { dimensoes_mm: [0, 0], total: 0, espessura_mm: 25 }, R = Q.dimensoes_mm[0] / 1000, S = (Q.espessura_mm || 25) / 1000;
var T = N * (R * R * S * 7850 + (R - 0.10) * 0.15 * p() * 7850), U = N * (Q.total || 0);
var V = 0, W = 0, X = {};
function Y(la, ma, na, oa) {
var pa = n(na), qa = 0, ra = 0.2, sa = Math.max(0.03, oa || 0.1);
pa.forEach(function (ta) { qa += ta.n; ra = Math.max(ra, (ta.pn && ta.pn.comprimento) || 0.2); if (ta.pn && ta.pn.nc > 1 && ta.pn.centroGrupo) sa = Math.max(sa, 2 * ta.pn.centroGrupo.a + 4 * ta.pn.d); });
V += ma * qa; W += ma * p() * sa * (ra + 0.05) * 7850; X[la] = { mult: ma, grupos: pa.map(function (ta) { return { nome: ta.nome, n: ta.n }; }), pinosPorInstancia: qa, total: ma * qa };
}
if (G.mfPilarBarra) Y("mfPilarBarra", I.pontasMF || 2 * O, G.mfPilarBarra, F.MF && F.MF.h ? F.MF.h - 0.05 : 0.05);
if (G.mfPilarNo) Y("mfPilarNo", I.nosMFPilar || 0, G.mfPilarNo, F.P ? F.P.h - 0.05 : 0.1);
if (G.mfViga) Y("mfViga", I.mfNaViga || 0, G.mfViga, F.VP ? F.VP.h - 0.05 : 0.1);
if (G.mfCaibro) Y("mfCaibro", I.mfNoCaibro || 0, G.mfCaibro, F.VS ? F.VS.h - 0.05 : 0.1);
if (G.cabeca) { Y("cabeca", I.cabecas || N, G.cabeca, F.P ? F.P.h - 0.05 : 0.1); }
if (G.base) Y("base", I.bases || N, G.base, F.P ? F.P.h - 0.05 : 0.1);
if (G.parede) { Y("parede", I.caibroParede || 0, G.parede, F.VS ? F.VS.h - 0.05 : 0.1); }
var Z = G.caibroVP ? (I.caibroVP || 0) * G.caibroVP.porApoio : 0, _ = G.parede ? (I.caibroParede || 0) * (G.parede.chumbadores ? G.parede.chumbadores.n : 0) : 0;
var $ = J.ripa ? J.ripa.n * (J.nCaibros || 0) * 2 : 0, aa = !!(E.comCob), ba = J.areaCob || 0;
var ca = B.prazoSemanas != null ? Number(B.prazoSemanas) : 2, da = B.horasEncarregado != null ? Number(B.horasEncarregado) : ca * 44, ea = B.horasEngenheiro != null ? Number(B.horasEngenheiro) : Math.round(0.2 * ca * 44);
var fa = [], ga;
function ha(la, ma, na, oa, pa) { var qa = K(oa, C), ra = i(na, 3); fa.push({ etapa: ga, codigo: la, descricao: ma, un: qa.un, qtd: ra, pu: qa.pu, total: i(ra * qa.pu, 2), fonte: qa.fonte, chave: oa, adotado: qa.adotado, editado: qa.editado, obs: pa || "" }); }
ga = "01 ESTRUTURA DE MADEIRA (MLC)";
ha("01.01", "Fornecimento de MLC GL24h aplainada — pilares, vigas principais, caibros, mãos-francesas" + (J.ripa ? " e ripado" : ""), L, "mlc");
ha("01.02", "Frete da madeira até a obra", L, "frete"); ha("01.03", "Montagem da estrutura", L, "montagem");
ha("01.04", "Caminhão guindauto para içamento (" + (B.diariasMunck != null ? B.diariasMunck : 1) + " diária de 8 h)", B.horasMunck != null ? Number(B.horasMunck) : (B.diariasMunck != null ? Number(B.diariasMunck) : 1) * 8, "munck_h");
ha("01.05", "Proteção da madeira aparente (uso externo): stain/verniz marítimo 3 demãos", M, "verniz");
ga = "02 LIGAÇÕES E FERRAGENS";
ha("02.01", "Peças de aço galvanizado a fogo — placa de base dos " + N + " pilares (a chapa interna entra nas chapas de cada ligação, 02.04)", T, "aco_galv");
ha("02.02", "Chumbadores inox A4-70 com ancoragem química (base dos pilares" + (_ ? " e estribos da parede" : "") + ")", U + _, "chumb20", "diâmetro dimensionado por ligação; orçado ao preço do M20");
ha("02.03", "Pinos inox dos nós (TODOS os grupos de pinos de cada nó: mãos-francesas, cabeça e base dos pilares, parede); os de Ø10 e Ø12 orçados ao preço do Ø16", V, "pino16");
ha("02.04", "Chapas internas de aço inox 8 mm (uma por nó)", W, "inox_kg");
ha("02.05", "Parafusos SFS WT-T 8,2×300 (caibro × viga principal, a 45°)" + (J.ripa ? "; parafusos de fixação das ripas (2 por cruzamento, adotados)" : ""), Z, "wt300");
if ($) ha("02.06", "Parafusos inox das ripas (2 por cruzamento ripa × caibro)", $, "fita_paraf", "preço do parafuso 5×50 do banco (ADOTADO; sem referência de inox 4,5×60)");
ga = "03 COBERTURA";
if (aa) {
var ia = (C && C.cobertura_leve && isFinite(Number(C.cobertura_leve.pu))) ? { pu: i(Number(C.cobertura_leve.pu), 2), un: "m²", fonte: C.cobertura_leve.fonte || "Preço informado pelo usuário (sem fonte)", adotado: !C.cobertura_leve.fonte, editado: true } : K("telha", C);
fa.push({ etapa: ga, codigo: "03.01", descricao: "Cobertura leve (" + (c.COBERTURAS[E.cobertura.tipo] || {}).rotulo + ") com perfis e vedação, fornecida e instalada (área inclinada)", un: ia.un, qtd: i(ba, 3), pu: ia.pu, total: i(ba * ia.pu, 2), fonte: ia.fonte, chave: C && C.cobertura_leve ? "cobertura_leve" : "telha", adotado: ia.adotado || !(C && C.cobertura_leve), editado: ia.editado, obs: C && C.cobertura_leve ? "" : "sem referência publicada para policarbonato/vidro nesta base: adotado o preço da telha termoacústica PIR (o mais alto); informar o do fornecedor em precos.cobertura_leve" });
}
ga = "04 SERVIÇOS GERAIS E ADMINISTRAÇÃO LOCAL";
ha("04.01", "Encarregado de carpintaria (" + ca + " semanas)", da, "encarregado_h"); ha("04.02", "Acompanhamento técnico do engenheiro (20 % do prazo)", ea, "engenheiro_h");
ha("04.03", "Mobilização, desmobilização e canteiro", 1, "mobilizacao"); ha("04.04", "ART de execução", 1, "art");
var ja = i(fa.reduce(function (la, ma) { return la + ma.total; }, 0), 2), ka = {}; fa.forEach(function (la) { ka[la.etapa] = i((ka[la.etapa] || 0) + la.total, 2); });
return { opcao: y.opcao || "T5", nome: y.nome || "", itens: fa, etapas: ka, custo_direto: ja, bdi: D, preco: i(ja * (1 + D), 2), volumes: { mlc: i(L, 3) }, area_verniz: i(M, 1), area_cobertura_m2: i(ba, 2), pinos: { total: V, porLigacao: X, base: 0 }, kgChapa: i(W, 1), nWT: Z, nChumbadores: U + _,
adotados: fa.filter(function (la) { return la.adotado; }).length,
pendencias: ["Fundação dos pilares e parede/viga existente: fora do escopo (reações entregues ao RT).", aa ? "Preço da cobertura leve = o da telha PIR do banco (o mais alto) — substituir pelo do fornecedor." : "Sem cobertura: só sombreamento (ripado).", "Calhas, rufos e drenagem fora do escopo."] };
}
function p() { return 0.008; }
function q(y, z, A, B, C) {
g();
var D = b("MadT5Lig", "./madt5lig.js"), E = 0;
A("dimensionar", { it: 0 });
var F = D.projetar(z, y.partida, { aoIterar: function (O, P, Q) { E = O + 1; A("dimensionar", { it: E, pior: Q, sec: P }); } });
A("auditoria");
var G = F.resultado, H = z._pad5 || {};
var I = G.ripado || null;
A("orcamento");
var J = o({ opcao: y.opcao, nome: y.nomeOpcao, pecas: F.fonte.pecas, params: H.params, secoes: F.secoes, ligacoesT5: F.ligacoesT5, membros: F.t5.membros, info: F.t5.info, extras: y.extras, precos: y.precos, bdi: y.bdi });
var K = H._vento || z._vento || {}, L = (G.avisos || []).slice();
(F.ligacoesT5.avisos || []).forEach(function (O) { L.push(O); });
L.push("T5: ESTABILIDADE LATERAL por mão-francesa nas duas direções com base ROTULADA (decisão: a fundação recebe só força, sem momento; ver T5-REFERENCIA.md §3). A base engastada não foi implementada.");
if (G.ripado) G.ripado.fonteVento = "NBR 6123:2023, 8.1 (Tabela 26, Tabela 28), 8.3 e 8.4 (Figura 14, leitura gráfica do patamar)";
var M = e(F.ligacoes); if (F.ligacoesT5.ok === false) M.ok = false;
var N = {
ok: !F.semSolucao && M.ok !== false && !(F.auditoria && F.auditoria.achados.length), semSolucao: !!F.semSolucao, tipologia: "T5", sistema: "pergolado",
opcao: y.opcao, nomeOpcao: y.nomeOpcao, secoes: F.secoes, iteracoes: F.historico.length, pior: F.pior, grupos: G.grupos, flechas: G.flechas, flechasMm: G.flechasMm || null, reacoes: G.reacoes,
combinacoes: G.combinacoes, avisos: L, avisosAnalise: G.avisosAnalise || [], v0: K.v0 != null ? K.v0 : null, cargasTotais: G.cargasTotais || null, QCOB: G.QCOB || null,
ligacoes: M, ligacoesT5: F.ligacoesT5, ligacoesT2: F.ligacoesT5, fonte: F.fonte, auditoria: F.auditoria || { achados: [], porRegra: {}, ok: true }, orcamento: J, t7: null, t5: F.t5, aparo: F.aparo,
kmodRef: G.kmodRef, kmod2Ref: G.kmod2Ref, travamento: G.travamento, vpTorcao: G.vpTorcao, vsMom: G.vsMom, nosForca: G.nosForca, apoio90: G.apoio90, concentrada: G.concentrada, ripado: G.ripado || null, esbeltez: G.esbeltez, phi: G.phi, ms: Date.now() - B };
N.memoria = { vento: K.ok ? { memoria: K.memoria, edicoes: K.edicoes, avisos: K.avisos, v0: K.v0, s1: K.s1, s2: K.s2, s3: K.s3, vk: K.vk, q: K.q, cpi: K.cpi, casos: (K.casos || []).map(function (O) { return { id: O.id, nome: O.nome, direcao: O.direcao, cpi: O.cpi, q: O.q }; }), geometria: K.geometria, norma: K.norma, edicao: K.edicao } : null,
cargas: { cobertura: H.params && H.params.cobPeso }, pesoMLC: H.pesoMLC, classe: H.classe, umidade: H.umidade, limVao: H.limVao, limBalanco: H.limBalanco, vento_entrada: z.vento ? { local: z.vento.local, s1: z.vento.s1, categoria: z.vento.categoria, grupoS3: z.vento.grupoS3 } : null };
return N;
}
var r = { P: "Pilares", VP: "Vigas principais", VS: "Vigas secundárias (caibros)", MF: "Mãos-francesas", RP: "Ripas" };
var s = "body{font:11pt/1.45 'Segoe UI',Arial,sans-serif;color:#222;margin:24mm 20mm}h1{font-size:19pt;margin:0 0 4px}h2{font-size:13pt;border-bottom:2px solid #1f4e79;color:#1f4e79;margin-top:22px}table{border-collapse:collapse;width:100%;margin:8px 0;font-size:10pt}th,td{border:1px solid #999;padding:3px 6px;text-align:left}th{background:#e8eef5}.ok{color:#0a6b2d}.nok{color:#b00020;font-weight:bold}.faixa{border:2px solid #b00020;color:#b00020;padding:6px 10px;margin:8px 0;font-weight:bold}.nota{color:#555;font-size:9.5pt}";
function t(y, z) {
g(); z = z || {}; var A = b("MadEngSaidas", "./madengsaidas.js"), B = A ? A.preliminar(y) : { preliminar: false, rotulo: "PRELIMINAR — NÃO ATENDE", motivos: [] }, C = z.obra || {}, D = z.documento || {}, E = y.t5 || {}, F = E.info || {}, G = E.params || {}, H = [], I = [], J = [];
if (!y || y.tipologia !== "T5" || !y.t5) return { ok: false, motivo: "Resultado sem a T5 (res.t5).", html: "" };
function K(S) { I.push(S); H.push("<h2>" + j(S) + "</h2>"); }
H.push("<!doctype html><html><head><meta charset='utf-8'><title>Memorial de cálculo — pergolado</title><style>" + s + "</style></head><body>");
if (B.preliminar) H.push("<div class='faixa'>" + j(B.rotulo) + " — a estrutura NÃO atende em todos os itens; nada deste documento vale para execução.<br>" + h(B.motivos).map(j).join("<br>") + "</div>");
H.push("<h1>Memorial de cálculo — pergolado em MLC (T5)</h1><p>" + j(C.nome || G.nome || "") + (C.cidade ? " — " + j(C.cidade) : "") + " · " + j(D.numero || "EST-MAD-T5-MEM") + " · rev. " + j(D.revisao || "R00") + " · " + j(D.data || "") + (y.nomeOpcao ? " · opção " + j(y.opcao) + ": " + j(y.nomeOpcao) : "") + "</p><div class='faixa'>" + j(k) + "</div>");
K("1. Objeto e geometria");
H.push("<p>Pergolado " + (F.encostado ? "<b>encostado</b> numa parede/viga existente (lado " + (F.ladoEnc === "alto" ? "alto" : "baixo") + ", ligação por estribo e chumbadores)" : "<b>livre</b> (dois alinhamentos de pilares)") + ": vão entre alinhamentos " + d(F.vao) + " m (direção dos caibros), comprimento " + d(F.comp) + " m (vigas principais), pilares " + F.nPilares + ", caibros " + F.nCaibros + " a no máximo " + d(G.sCaibro * 100, 0) + " cm, balanço do caibro " + d(G.balCaibro) + " m e da viga " + d(G.balViga) + " m, pé-direito " + d(G.peDireito) + " m no lado alto (" + d(F.Hl) + " m no baixo)." + (F.ripa ? " Ripado " + d(F.ripa.b * 100, 0) + "×" + d(F.ripa.h * 100, 0) + " cm a " + d(F.ripa.s * 100, 0) + " cm (" + F.ripa.n + " ripas)." : "") + " Cobertura: " + j((c.COBERTURAS[(G.cobertura || {}).tipo] || {}).rotulo || "—") + (G.comCob ? ", inclinação " + d(G.incl * 100, 0) + " %, peso " + d(G.cobPeso, 3) + " kN/m² (" + j((c.COBERTURAS[G.cobertura.tipo] || {}).fonte) + ")" : "") + ".</p>");
H.push("<p><b>Estabilidade lateral (decisão).</b> Mão-francesa de " + d(F.mfD) + " m nas duas direções (plano das vigas principais: pilar → viga; plano dos caibros: pilar → caibro que passa pelo eixo do pilar" + (F.encostado ? "; nesta opção a parede trava a direção dos caibros e só a primeira existe" : "") + ") com base ROTULADA. Motivo: as ações horizontais de um pergolado leve são pequenas; o pórtico com mãos-francesas leva a fundação a receber só força (bloco/sapata sem momento) e evita o pilar em balanço engastado, cuja flambagem (L0 = 2·L) e o momento na base exigiriam seção e chapa muito maiores. A base engastada não foi implementada.</p>");
K("2. Normas e premissas");
H.push("<p>NBR 7190-1:2022 (kmod, ligações; classe de umidade " + (y.memoria && y.memoria.umidade || 3) + " — uso externo; kmod2 = " + d(y.kmod2Ref || 0.8, 2) + "), NBR 6120:2019 (ações), NBR 6123 (vento), NBR 8681 (combinações), NBR 8800 (chapa, chumbadores). MLC pela EN 14080 (GL24h; fonte secundária). Conectores de aço inox AISI 316 / aço galvanizado a fogo.</p><ul>" + h(y.avisos).filter(function (S) { return /PREMISSA|não modelad|T5:/.test(S); }).slice(0, 8).map(function (S) { return "<li>" + j(S) + "</li>"; }).join("") + "</ul>");
if (y.memoria && y.memoria.vento && y.memoria.vento.edicoes) H.push("<p class='nota'>NBR 6123. " + j(y.memoria.vento.edicoes) + "</p>");
H.push("<div class='faixa'>" + j(l) + "</div>");
K("3. Ações e vento");
var L = y.cargasTotais || {};
H.push("<table><tr><th>Ação</th><th>Valor</th></tr><tr><td>Peso próprio MLC (5,0 kN/m³) — resultante vertical</td><td>" + d(Math.abs((L.G1 || [0, 0, 0])[1])) + " kN</td></tr><tr><td>G2 — cobertura + ripado + plantas, área " + d(F.areaCob) + " m²</td><td>" + d(Math.abs((L.G2 || [0, 0, 0])[1])) + " kN</td></tr><tr><td>Q — " + j(y.QCOB && y.QCOB.texto || "") + "</td><td>" + d(Math.abs((L.Q || [0, 0, 0])[1])) + " kN</td></tr></table>");
H.push("<p class='nota'>Vento: V0 = " + d(y.v0 || 0, 1) + " m/s; q = " + d((y.memoria && y.memoria.vento && y.memoria.vento.q) || 0, 3) + " kN/m². " + (G.comCob ? "COM cobertura: cobertura isolada (NBR 6123:2023, 7.2.1, Tabela 24 — uma água plana, vento perpendicular à geratriz, dois carregamentos independentes; 7.2.2 atrito no vento paralelo à geratriz: o texto da 2023 (p. 49 impressa / 61 do PDF) imprime exatamente «Ft = 0,5 q a b», que é ERRO TIPOGRÁFICO — a edição de 1988, 8.2.5, tem a frase idêntica com 0,05, e a própria 2023, 6.1.5, dá Ct de 0,01 a 0,04 por face (EN 1991-1-4: cfr 0,01 a 0,04); ADOTADO Ft = 0,05·q·a·b. PENDÊNCIA: conferir a errata da ABNT" + (F.encostado ? "; parede encostada = obstrução junto à cobertura: edificação fechada de mesma cobertura, cpi = +0,8 e −0,3" : "; se h < 0,5·l2 vale a mesma regra de obstrução") + ")." : "SEM cobertura: arrasto nas peças (NBR 6123:2023, 8.1: Cx da Tabela 26 = 2,4, o maior valor lido; K da Tabela 28; reticulados em série 8.3/8.4 com η da Figura 14 por leitura gráfica do patamar) — o ripado vira reticulado de n ripas.") + " Combinações ELU/ELS pela NBR 8681 + 2ª ordem; " + y.combinacoes + " combinações ELU. <b>Análise global de 2ª ordem (P-Δ e P-δ, matriz geométrica iterada, ativada em CADA combinação ELU) com imperfeição geométrica por forças nocionais de 0,3 % (NBR 8800, 4.9.7): o pilar é verificado com L0 = H (nó do topo e da mão-francesa contidos pelo pórtico contraventado; o deslocamento lateral já está no momento da análise).</b></p>");
K("4. Resultados por grupo (NBR 7190-1:2022)");
var M = Object.keys(y.secoes || {}).filter(function (S) { return r[S] && (y.grupos[S] || (S === "RP" && y.ripado)); });
H.push("<table><tr><th>Grupo</th><th>Seção (cm)</th><th>η máx.</th><th>Governa</th></tr>" + M.map(function (S) { var T = y.secoes[S], U = S === "RP" ? { eta: y.ripado.eta, governa: y.ripado.governa } : y.grupos[S]; return "<tr><td>" + j(r[S]) + "</td><td>" + i(T.b * 100, 0) + " × " + i(T.h * 100, 0) + "</td><td class='" + (U.eta <= 1 ? "ok" : "nok") + "'>" + d(U.eta, 3) + "</td><td>" + j(U.governa || "") + "</td></tr>"; }).join("") + "</table>");
var N = y.vsMom || {};
H.push("<p>Momento de projeto = MAIOR entre o do pórtico 3D e o da viga bi-apoiada com as cargas reais da combinação: " + Object.keys(N).map(function (S) { return r[S] + ": pórtico " + d(N[S].Msolver) + " kN·m, bi-apoiada w·L²/8 = " + d(N[S].Mbi) + " kN·m (w = " + d(N[S].w, 3) + " kN/m, L = " + d(N[S].L) + " m), projeto " + d(N[S].Mproj) + " kN·m"; }).join("; ") + ". " + (y.concentrada ? "Caibro isolado com 1 kN concentrado no meio do vão (NBR 6120, 6.4): η = " + d(y.concentrada.eta, 3) + "." : "") + "</p>");
if (y.apoio90) H.push("<p>Apoio ⊥ às fibras (7190-1, 6.3.3 / 6.2.4): viga principal sobre o pilar σ = " + d(y.apoio90.VP.sigma_MPa, 3) + " MPa ≤ " + d(y.apoio90.VP.fc90d_MPa, 3) + " (η " + d(y.apoio90.VP.eta, 3) + "); caibro sobre a viga σ = " + d(y.apoio90.VS.sigma_MPa, 3) + " ≤ " + d(y.apoio90.VS.fc90d_MPa, 3) + " (η " + d(y.apoio90.VS.eta, 3) + ").</p>");
if (y.travamento) H.push("<p>Eixo fraco do caibro: " + (y.travamento.usado ? "DIAFRAGMA declarado — o ripado/a cobertura trava o caibro a ≤ 60 cm; força de travamento Fd = Nc,d/50 = " + d(y.travamento.Nc) + "/50 = " + d(y.travamento.Fb, 3) + " kN por ponto contra Rd lateral " + d(y.travamento.Rd_lateral) + " kN (2 parafusos 5 mm; EN 1995-1-1, 9.2.5.3 e 8.2.2, fonte secundária), η " + d(y.travamento.eta, 3) + "." : "SEM diafragma (padrão: cobertura leve não-diafragma e ripado sem cobertura não travam o caibro): L0z = vão entre apoios e a largura b do caibro resolve a esbeltez (λ ≤ 140).") + "</p>");
if (y.vpTorcao) H.push("<p>Torque na viga principal (a força horizontal em X que o caibro leva à VP atua no topo da VP, braço e = hVP/2 = " + d(y.vpTorcao.e, 2) + " m): caibros ordinários t = H·e/s, T = t·L/2 = " + d(y.vpTorcao.T_ordinarios, 3) + " kN·m; caibro sobre o pilar T = H·e = " + d(y.vpTorcao.T_pilar, 3) + " kN·m; total T = " + d(y.vpTorcao.T, 3) + " kN·m com cortante " + d(y.vpTorcao.V) + " kN: η (cortante + torção) = " + d(y.vpTorcao.eta, 3) + ". No pórtico a rigidez de torção da VP é reduzida a 0,1 % (o caibro apoia centrado) e o torque é verificado à parte por esta conta.</p>");
H.push("<p class='nota'>Deslocamento do topo do pilar sob vento (frequente): H/300 — critério ADOTADO (a NBR 7190-1 não fixa o limite de deslocamento horizontal para este caso; mesmo critério da T3). Seções: o laço cresce até passar (η ≤ 1) e depois tenta uma seção menor, um passo por vez; o alvo de η (0,95) só serve para REDUZIR a seção — o resultado final fica com η ≤ 1 em todas as verificações, e uma seção menor é aceita só se a peça ficar com η ≤ 0,95.</p>");
if (y.ripado) H.push("<p>Ripado: " + j((y.ripado.passos || [""])[0]) + " η = " + d(y.ripado.eta, 3) + " (pórtico " + d(y.ripado.etaPortico, 3) + "; bi-apoiada " + d(y.ripado.etaBiapoiada, 3) + ").</p>");
if (y.ripado && y.ripado.levanta) { var O = y.ripado.levanta; H.push("<p>Ripa sob vento que LEVANTA (0,9·G + 1,4·W para cima, p = 2,0·q de vedação = " + d(O.pVed, 3) + " kN/m², NBR 6123:2023, 7.2.6; flexão vertical e horizontal juntas) e arrancamento dos parafusos 5×(h+35) mm (EN 1995-1-1, 8.7.2, fonte secundária; Rd = " + d(O.parafuso.Rd, 3) + " kN): com a cobertura presa nos CAIBROS (padrão declarado) η = " + d(O.comCoberturaNosCaibros.eta, 3) + " (flexão) e " + d(O.comCoberturaNosCaibros.eta_parafuso, 3) + " (parafuso); presa nas ripas η = " + d(O.comCoberturaNasRipas.eta, 3) + " e " + d(O.comCoberturaNasRipas.eta_parafuso, 3) + ". Usado: " + j(O.usado) + ".</p>"); }
K("5. Ligações (uma chapa por nó; pinos contados pela geometria)");
var P = (y.ligacoesT5 && y.ligacoesT5.ligacoes) || {};
H.push("<table><tr><th>Ligação</th><th>Pinos (n × Ø)</th><th>η</th></tr>" + Object.keys(P).map(function (S) { var T = P[S], U = n(T); return "<tr><td>" + j(S) + "</td><td>" + (U.length ? U.map(function (V) { return V.nome + ": " + V.n + " × Ø" + Math.round((V.pn.d || 0) * 1000); }).join("; ") : (T.porApoio ? T.porApoio + " parafusos WT" : "—")) + "</td><td class='" + (T.eta <= 1 ? "ok" : "nok") + "'>" + d(T.eta, 3) + "</td></tr>"; }).join("") + "</table>");
H.push("<p class='nota'>Mãos-francesas aparadas: a carga passa SÓ por chapa interna (t = 8 mm) e pinos inox; folga mínima medida " + (y.aparo && y.aparo.resumo && y.aparo.resumo.minimo_mm != null ? d(y.aparo.resumo.minimo_mm, 1) : "—") + " mm (≥ 10 mm). Chapa verificada pela seção bruta, LÍQUIDA (fu/γa2, γa2 = 1,35) e esmagamento dos furos (NBR 8800). Base: placa e chumbadores sem momento (rótula); a fundação recebe Nt = " + d(y.nosForca && y.nosForca.base.Nt) + " kN (arrancamento), Nc = " + d(y.nosForca && y.nosForca.base.Nc) + " kN e H = " + d(y.nosForca && y.nosForca.base.H) + " kN por pilar.</p>");
if (P.parede) H.push("<p><b>Parede/viga existente:</b> reações por caibro Ry↓ " + d(P.parede.reacoes.Ry_kN) + " kN, Ry↑ " + d(P.parede.reacoes.RyUp_kN) + " kN, Rx " + d(P.parede.reacoes.Rx_kN) + " kN, Rz " + d(P.parede.reacoes.Rz_kN) + " kN; chumbadores M" + Math.round(P.parede.chumbadores.d * 1000) + " × " + P.parede.chumbadores.n + ". A capacidade da parede e do substrato é verificação do RT.</p>");
K("6. Verificações de serviço");
var Q = y.flechasMm || {}; H.push("<table><tr><th>Elemento</th><th>flecha (mm)</th><th>limite (mm)</th><th>η</th></tr>" + Object.keys(Q).slice(0, 14).map(function (S) { return "<tr><td>" + j(S) + "</td><td>" + d(Q[S].mm || 0, 1) + "</td><td>" + d(Q[S].limite_mm || 0, 1) + "</td><td>" + d(Q[S].eta, 3) + "</td></tr>"; }).join("") + "</table><p class='nota'>Flecha final = ELS-rara instantânea + φ·quase-permanente (φ = " + d(y.phi || 0, 2) + "), vão L/" + (y.memoria && y.memoria.limVao || 300) + " e balanço = comprimento do balanço/" + (y.memoria && y.memoria.limBalanco || 150) + ".</p>");
K("7. Orçamento (resumo)");
var R = y.orcamento || {}; H.push("<p>Custo direto R$ " + d(R.custo_direto, 2) + " · preço com BDI " + d((R.bdi || 0) * 100, 2) + " % = R$ " + d(R.preco, 2) + " · MLC " + d(R.volumes && R.volumes.mlc, 3) + " m³ · pinos (todos os grupos de cada nó): " + (R.pinos ? R.pinos.total : 0) + " un.</p>");
K("8. Pendências e não modelado");
H.push("<ul><li>" + j(l) + "</li><li>Vento oblíquo e torção por excentricidade do vento (6.6): não modelados. Vento vertical sobre o ripado (permeabilidade): não modelado.</li><li>Proteção mútua entre peças só pelo fator η da Figura 14 (leitura gráfica do patamar — conferir).</li><li>Eixos da viga principal e do caibro no mesmo nível no pórtico (a excentricidade h/2 é desprezada; a ligação é verificada à parte).</li><li>Pesos de policarbonato/vidro/telha leve: adotados — informar o do fabricante.</li><li>CYPE 3D da T5: não gerado (use o IFC).</li></ul>");
H.push("<p class='nota'>" + j(k) + "</p></body></html>");
return { ok: true, html: H.join(""), titulo: "Memorial de cálculo — pergolado", secoes: I, avisos: J, situacao: B };
}
function u(y, z) {
g(); z = z || {}; if (!y || y.tipologia !== "T5" || !y.t5) return { ok: false, html: "", avisos: ["Resultado sem a T5."], paginas: 0 };
var A = b("MadEngSaidas", "./madengsaidas.js"), B = A ? A.preliminar(y) : { preliminar: false, rotulo: "PRELIMINAR — NÃO ATENDE" }, C = y.t5.info, D = y.t5.membros, E = y.fonte.pecas, F = [], G = 0;
function H(J) { return D.filter(function (K) { return K.g === J; }).length; }
var I = [["Fundação e bases", "Conferir a fundação (a RA entrega só as forças por pilar: arrancamento, compressão e cortante). Fixar as " + H("P") + " placas de base com os chumbadores químicos; nivelar."],
["Pilares", "Montar os " + H("P") + " pilares sobre as placas de base: chapa interna em fenda no pé do pilar e pinos inox. Prumar e escorar provisoriamente nas duas direções."],
["Vigas principais", "Assentar as " + H("VP") + " vigas principais no topo dos pilares (apoio por contato) e fixar com a chapa interna e os pinos da cabeça do pilar."],
["Mãos-francesas", "Instalar as " + H("MF") + " mãos-francesas: as pontas são aparadas e ficam a ≥ 10 mm do pilar e da viga/caibro — a carga passa SÓ pela chapa interna e pelos pinos. Em cada nó do pilar usar UMA chapa em cruz."],
["Caibros" + (C.encostado ? " e parede" : ""), "Assentar os " + H("VS") + " caibros sobre as vigas principais; fixar com os parafusos de rosca total a 45° em pares cruzados." + (C.encostado ? " Na parede: estribo de aço com chumbadores químicos (a parede deve ser verificada pelo RT para as reações do memorial)." : "")],
["Ripado e cobertura", (C.ripa ? "Fixar as " + C.ripa.n + " ripas com 2 parafusos inox por cruzamento. " : "") + (y.t5.params.comCob ? "Instalar a cobertura leve conforme o fabricante (inclinação " + d(C.incl * 100, 0) + " %; vão e fixação do fabricante)." : "Sem cobertura: só sombreamento.") + " Conferir: folga nas pontas das mãos-francesas, torque dos pinos, estribos."]];
F.push("<!doctype html><html><head><meta charset='utf-8'><title>Manual de montagem — pergolado</title><style>" + s + "@page{size:A3 landscape;margin:12mm}.pg{page-break-after:always;min-height:240mm}</style></head><body>");
F.push("<div class='pg'><h1>Manual de montagem — pergolado</h1><div class='faixa'>" + j(l) + "</div>" + (B.preliminar ? "<div class='faixa'>" + j(B.rotulo) + "</div>" : "") + "<p>" + j((z.obra && z.obra.nome) || "") + " — " + E.length + " marcas de peça; " + D.length + " peças individuais.</p><div class='faixa'>" + j(k) + "</div></div>"); G++;
I.forEach(function (J, K) { F.push("<div class='pg'><h2>Etapa " + (K + 1) + " — " + j(J[0]) + "</h2><p>" + j(J[1]) + "</p><table><tr><th>Marca</th><th>Descrição</th><th>Seção</th><th>Qtd.</th></tr>" + E.filter(function (L) { return L.marca; }).filter(function (L) { var M = L.marca; return (K === 1 && M === "P") || (K === 2 && M === "VP") || (K === 3 && M === "MF") || (K === 4 && M === "VS") || (K === 5 && M === "RP"); }).map(function (L) { return "<tr><td>" + j(L.marca) + "</td><td>" + j(L.descricao) + "</td><td>" + j(L.especificacao) + "</td><td>" + L.qtd + "</td></tr>"; }).join("") + "</table></div>"); G++; });
F.push("</body></html>");
return { ok: true, html: F.join(""), paginas: G, etapas: I.length, avisos: [] };
}
function v(y, z) { var A = b("MadEngSaidas", "./madengsaidas.js"); return A.gerarIfc(m(y), { projeto: (z && z.projeto) || "Pergolado", opcao: y.opcao, semente: (z && z.semente) || "t5:" + y.opcao, agora: z && z.agora }); }
function w(y, z) { var A = b("MadEngExport", "./madengexport.js"); return A.gerarDae(m(y), { projeto: (z && z.projeto) || "Pergolado" }); }
var x = { EXIGENCIA: l, pecasMembros: m, orcar: o, rodar: q, memorial: t, manual: u, ifc: v, dae: w, FAIXA: k, gruposDe: n };
if (typeof module !== "undefined" && module.exports) module.exports = x;
else a.MadT5Saidas = x;
})(typeof window !== "undefined" ? window : this);
