/*RA:bac9230d50ce37810f5b4480829bba89:5d34255008e6b300d2bb2f675320797f*/
(function (a) {
"use strict";
function b(m, n) { if (a[m]) return a[m]; if (typeof require === "function") { try { return require(n); } catch (o) { } } return null; }
var c = b("MadMemorial", "./madmemorial.js"), d = c && c._i;
var e = function () { return b("MadEngSaidas", "./madengsaidas.js"); };
var f = "Documento gerado pelo sistema — emissão somente após conferência e ART do responsável técnico";
function g(m) { return Array.isArray(m) ? m : []; }
function h(m) { return m && typeof m === "object" && !Array.isArray(m) ? m : {}; }
var i = { T: "Terças", BL: "Bloqueadores", V: "Vigas V (altura variável)", ES: "Escoras", P: "Pilares", VG: "Vergas", TR: "Travessas", PD: "Pendurais" };
var j = { tercaVao: "Terça, vão", tercaBalanco: "Terça, balanço", vigaV: "Viga V", vigaVBalanco: "Viga V, balanço", topoPilarVentoFreq_H300: "Topo do pilar, vento frequente (H/300)", vergaVentoFreq_L300: "Verga, vento frequente (L/300)", vergaVertical_20mm: "Verga, vertical (limite 20 mm)", vigaV_fragil_L500_15mm: "Viga V sobre o vidro, só variáveis (L/500 e 15 mm, item 8.2)", vergaFragil_L500_15mm: "Verga sobre o vidro, só variáveis (L/500 e 15 mm, item 8.2)" };
function k(m, n) {
n = n || {};
if (!d) return { ok: false, motivo: "js/madmemorial.js não carregou.", html: "" };
d.reset();
if (!m || !m.ligacoes || !m.grupos) return { ok: false, motivo: "Resultado do cálculo incompleto: sem memorial.", html: "", secoes: [], tabelas: 0, avisos: [], conferencias: [] };
var o = new d.Doc(), p = d.esc, q = d.br, r = d.t, s = d.td, t = d.trw, u = d.caixa, v = e() ? e().situacao(m) : { atende: false, itens: [], premissas: [] };
function w(oa) { var pa = e(); return pa && pa.classeAviso ? pa.classeAviso(typeof oa === "string" ? oa : (oa && (oa.mensagem || oa.texto)) || JSON.stringify(oa)).classe : "bloqueante"; }
function x(oa) { return oa.premissas && oa.premissas.length ? o.tab("Premissas adotadas (informativas: não impedem a emissão)", [d.thn("#"), "Código", "Premissa", "Por que não bloqueia"], oa.premissas.map(function (pa, qa) { return t([s(String(qa + 1), "n"), s(d.esc(pa.cod || "")), s(d.esc(pa.texto)), s(d.esc(pa.porque || ""))]); }), {}) : ""; }
var y = h(n.obra), z = h(n.documento), A = h(n.responsavel), B = z.revisao || "R00", C = d.dataTxt(z.data), D = y.nome || "[OBRA]";
var E = { rp: A, obraNome: D, num: z.numero || "", rev: B };
var F = h(m.memoria), G = h(F.vento), H = m.ligacoes, I = [];
var J = ["Objeto e premissas", "Ações permanentes e variáveis", "Vento (NBR 6123)", "Combinações de ações", "Análise estrutural", "Verificações por grupo e flechas", "Ligações", "Reações para a fundação", "Auditoria e pendências", "Responsabilidade técnica"];
var K = [];
var L = "<p>Este memorial apresenta o cálculo da estrutura de madeira engenharada (MLC) da obra <b>" + p(D) + "</b>, opção <b>" + p(m.opcao || "") + "</b> — " + p(m.nomeOpcao || n.nomeOpcao || "") + ". Cada verificação traz a expressão, os valores e o resultado.</p>";
L += d.tabVerif ? "" : "";
L += o.tab("Premissas de cálculo", [d.thn("Item"), "Valor"], [
t([s("Classe de resistência do MLC"), s(p(F.classe || "mlc:GL24h"))]), t([s("Classe de umidade"), s(p(String(F.umidade || 3)))]), t([s("Peso específico do MLC"), s(q(F.pesoMLC, 1) + " kN/m³")]),
t([s("Limite de flecha no vão / balanço"), s("L/" + q(F.limVao, 0) + " · L/" + q(F.limBalanco, 0))]), t([s("Seções adotadas"), s(p(JSON.stringify(m.secoes)))]),
t([s("Iterações de crescimento da seção"), s(q(m.iteracoes, 0))]), t([s("Número de combinações verificadas"), s(q(m.combinacoes, 0))])], { classe: "ficha" });
if (v.atende) L += u("<b>Situação:</b> <span class=\"ok\">atende</span> — todas as verificações desta emissão atendem e não há achado, reprovação nem pendência bloqueante" + (v.premissas && v.premissas.length ? "; as " + d.plural(v.premissas.length, "premissa adotada", "premissas adotadas") + " estão na seção 9." : "."));
else L += u("<b>Situação: NÃO ATENDE / COM PENDÊNCIAS</b> — " + d.plural(v.itens.length, "item aberto", "itens abertos") + " (ver seção 9). Enquanto não forem resolvidos e o cálculo refeito, este memorial não pode ser usado para execução.", "erro");
K.push(L);
var M = h(F.cargas), N = m.secoes.T ? m.secoes.T.b * m.secoes.T.h : null;
L = "<p>Cargas permanentes: peso próprio do MLC (γ = " + q(F.pesoMLC, 1) + " kN/m³ × área da seção de cada peça, aplicado pelo modelo), telha " + q(M.telha, 2) + " kN/m², lambri " + q(M.lambriPeso, 1) + " kN/m³ × espessura, demais " + q(M.outros, 2) + " kN/m².</p>";
if (N) L += "<p class=\"eq\">Exemplo — terça: g<sub>pp</sub> = γ · b · h = " + q(F.pesoMLC, 1) + " × " + q(m.secoes.T.b, 2) + " × " + q(m.secoes.T.h, 2) + " = " + q(F.pesoMLC * N, 3) + " kN/m.</p>";
L += "<p>Sobrecarga de cobertura e as demais ações variáveis são aplicadas conforme a NBR 6120:2019 pelo motor de cargas; o vento está na seção 3.</p>";
K.push(L);
L = "";
if (G.memoria) {
L += "<p>V<sub>0</sub> = " + q(G.v0, 0) + " m/s; V<sub>k</sub> = V<sub>0</sub>·S<sub>1</sub>·S<sub>2</sub>·S<sub>3</sub> = " + q(G.vk, 1) + " m/s; q = 0,613·V<sub>k</sub>² = " + q(G.q, 0) + " N/m². Casos ortogonais e <b>oblíquos (±45°)</b>, pressão <b>de beiral</b> a barlavento (+0,8·q por baixo) e <b>abertura dominante</b> (ação excepcional, γ = 1,0).</p>";
L += o.tab("Vento passo a passo (NBR 6123)", [d.thn("#"), "Passo", "Fórmula", "Valores", "Resultado"], g(G.memoria).map(function (oa, pa) {
return t([s(String(pa + 1), "n"), s(p(oa.passo)), s('<span class="eq">' + p(oa.formula) + "</span>"), s(p(oa.valores)), s(oa.resultado != null ? p(typeof oa.resultado === "number" ? q(oa.resultado, 3) : JSON.stringify(oa.resultado)) + " " + p(oa.unidade || "") : "")]);
}), { classe: "compacta" });
if (G.edicoes) L += "<p>" + p(G.edicoes) + "</p>";
L += o.tab("Casos de vento considerados", [d.thn("Caso"), "Direção (°)", "cpi", "q (kN/m²)"], g(G.casos).map(function (oa) { return t([s(p(oa.nome || oa.id)), s(String(oa.direcao), "n"), s(p(oa.cpi == null ? "" : (typeof oa.cpi === "number" ? q(oa.cpi, 2) : JSON.stringify(oa.cpi))), "n"), s(q(oa.q, 3), "n")]); }), { classe: "compacta" });
g(G.memoria).forEach(function (oa) { if (oa.referencia) I.push("Vento — " + oa.passo + ": " + oa.referencia); });
} else L += d.caixa("<b>Não abrangido nesta emissão.</b> O resultado não traz a memória do vento.", "neutra"), o.naoAbrangido("memória do vento");
K.push(L);
L = "<p>Combinações últimas normais e excepcionais (NBR 8681:2003): ΣγG·G + γQ·(Q1 + Σψ0·Qj) com o vento como variável principal ou secundária; abertura dominante como ação excepcional (γ = 1,0). Foram verificadas <b>" + q(m.combinacoes, 0) + " combinações</b>; k<sub>mod</sub> da combinação governante conforme a duração (vento: curta duração, umidade " + q(F.umidade || 3, 0) + " = " + q(H.cfg && H.cfg.kmod, 2) + "). Flechas pelas combinações quase permanentes e frequentes (φ, ψ2).</p>";
K.push(L);
L = "<p>Análise de 2ª ordem (P-Δ) em modelo espacial de barras: pilares com mola na base (rigidez de rotação adotada), topo rotulado na V; V de altura variável; " + q(m.nTercas, 0) + " terças contínuas; escoras e bloqueadores como barras; fita só-tração; verga, travessa e pendural. Deslocamento de topo: DZ = " + q(m.DZ, 0) + ".</p>";
var O = g(m.avisos).concat(g(m.avisosAnalise)), P = O.filter(function (oa) { return w(oa) === "bloqueante"; }), Q = O.filter(function (oa) { return w(oa) !== "bloqueante"; }), R = function (oa) { return "<li>" + p(typeof oa === "string" ? oa : JSON.stringify(oa)) + "</li>"; };
if (P.length) L += u("<b>Avisos em aberto da análise (bloqueantes):</b><ul>" + P.map(R).join("") + "</ul>", "alerta");
if (Q.length) L += u("<b>Premissas adotadas na análise (informativas, ver seção 9):</b><ul>" + Q.map(R).join("") + "</ul>", "neutra");
K.push(L);
L = o.tab("Utilização η por grupo (NBR 7190-1:2022; η ≤ 1)", [d.thn("Grupo"), "Peças", "η máx.", "Situação"], Object.keys(m.grupos).map(function (oa) {
var pa = m.grupos[oa].eta; return t([s(oa, "n"), s(p(i[oa] || oa)), s(q(pa, 3), "n"), s(d.situ(pa <= 1 + 1e-9))], pa > 1 ? "linha-falha" : "");
}), {});
var S = m.flechasMm || {}, T = function (oa) { return (oa >= 0 ? "+" : "−") + q(Math.abs(oa), 2); };
L += o.tab("Flechas e deslocamentos (η = deslocamento ÷ limite)", [d.thn("Verificação"), "Deslocamento (mm)", "Limite (mm)", "η"], Object.keys(m.flechas || {}).map(function (oa) {
var pa = S[oa], qa = m.flechas[oa], ra = pa ? q(pa.mm, 2) + (pa.sentido ? " (" + (pa.sentido === "sobe" ? "SOBE" : "DESCE") + ")" : "") : "—", sa = pa ? q(pa.limite_mm, 2) : "—";
return t([s(p(j[oa] || oa)), s(ra, "n"), s(sa, "n"), s(q(qa, 3), "n")], qa > 1 + 1e-9 ? "linha-falha" : "");
}), {});
if (S.vigaVBalanco && g(S.vigaVBalanco.extremidades).length) L += "<p><b>Viga V em balanço — deslocamento final COM SINAL (+ = sobe), módulo comparado a L/" + q(F.limBalanco || 150, 0) + ":</b> " + g(S.vigaVBalanco.extremidades).filter(Boolean).map(function (oa) { return "ponta " + oa.ponta + " (balanço " + q(oa.Lb, 2) + " m): de " + T(oa.baixo_mm) + " a " + T(oa.cima_mm) + " mm, limite " + q(oa.limite_mm, 2) + " mm, η " + q(oa.eta, 3); }).join("; ") + ". O nó que governa fica a " + q(S.vigaVBalanco.balanco_m, 2) + " m do apoio (a regra L/150 vale em cada nó do balanço).</p>";
L += "<p>Em cada grupo, η = max(η<sub>flexão composta</sub>, η<sub>cisalhamento</sub>, η<sub>compressão ⊥</sub>, η<sub>estabilidade</sub>) pela envoltória das combinações; o fator de seção variável da EN 14080 reduz o cisalhamento da V. Esforços de ligação (envoltória): " + p(JSON.stringify(H.esforcos)) + ".</p>";
var U = m.contraflechaV;
if (U && U.altura) {
var V = U.altura, W = function (oa) { return q(oa, 3); }, X = U.deslocamentoLiquido, Y = U.deslocamentoSem, Z = Y && Y.mecanismo === "sobe";
L += "<p><b>R21 — flecha da V em balanço, com sinal (NBR 7190-1:2022, 8.2 e Tabela 21).</b> Limite do deslocamento líquido em balanço, |δ<sub>net,fin</sub>| ≤ " + p(U.limiteFlecha || "L/150") + " (Tabela 21, p. 67 impressa / PDF 79: L/125 a L/175), verificado em MÓDULO nos dois sentidos (sobe e desce); sobrecarga em padrão (só onde piora). ";
if (Y) L += "Sem contraflecha o que governa é a ponta " + p(Y.ponta) + " <b>" + (Z ? "SUBINDO" : "DESCENDO") + " " + q(Math.abs(Y.desloc_mm), 1) + " mm</b> (limite " + q(Y.limite_mm, 1) + " mm no nó a " + q(Y.balanco_m, 2) + " m do apoio; η " + W(U.etaSemContraflecha) + "). " + (Z ? "A ponta SOBE pela rotação da V sobre o pilar: o vão principal cede sob as cargas permanentes e gira a V, e o balanço curto sobe quase como corpo rígido. Aumentar a rigidez da V no VÃO (altura entre o vidro e a telha, largura), a contraflecha no vão ou um apoio intermediário resolvem; reduzir o beiral não ajuda. " : "A ponta DESCE (balanço longo ou sobrecarga só no balanço): beiral menor, altura na ponta ou escora resolvem. ");
L += "Passo 1 — altura na ponta: a V parte de " + q(V.inicial_m * 100, 0) + " cm na ponta do balanço e o cálculo pode subir até " + q(V.max_m * 100, 0) + " cm (altura máxima atrás da testeira/faixa da arquitetura, adotada pelo projeto, a validar pelo RT), em passos de 4 cm; adotado: <b>" + q(V.atual_m * 100, 0) + " cm</b> na ponta" + (V.cresceu ? " (subiu para fechar a flecha do balanço)" : "") + (V.inutil ? " (com a ponta SUBINDO, a altura na ponta não muda o resultado: não é usada)" : "") + " (alturas reais nas pontas: " + q(V.pontas_m[0] * 100, 1) + " e " + q(V.pontas_m[1] * 100, 1) + " cm). ";
if (U.aplicada) L += "Passo 2 — contraflecha de fábrica (item 8.2: ≤ 2/3 do deslocamento instantâneo das ações PERMANENTES; só compensa DESCIDA): " + (U.vao && U.vao.contraflecha_mm ? "no VÃO da V <b>" + U.vao.contraflecha_mm + " mm</b> (wG,inst do vão = " + q(U.vao.gInst_mm, 1) + " mm, limite 2/3 = " + q(U.vao.limiteNorma_mm, 1) + " mm; como consequência a ponta sobe menos) " : "") + (g(U.pontas).some(function (oa) { return oa && oa.contraflecha_mm > 0; }) ? "; na ponta que DESCE: A " + (U.pontas[1] ? U.pontas[1].contraflecha_mm : 0) + " mm, B " + (U.pontas[0] ? U.pontas[0].contraflecha_mm : 0) + " mm " : "") + "(arredondada para baixo ao mm). Deslocamento líquido: ponta " + p(X.ponta) + " " + (X.mecanismo === "sobe" ? "sobe" : "desce") + " " + q(Math.abs(X.desloc_mm), 1) + " mm, η = <b>" + W(U.etaLiquida) + "</b> " + (U.etaLiquida <= 1 ? "≤ 1" : "&gt; 1 (REPROVA)") + "." + (U.excedeNorma ? " <b style=\"color:#b00000\">ATENÇÃO: contraflecha ACIMA do limite da norma (modo acimaNorma, escolha explícita); o RT precisa assumir o desvio.</b>" : "");
else L += "Contraflecha de fábrica: <b>não necessária</b> — com a altura adotada, o deslocamento do balanço dá η = <b>" + W(m.flechas && m.flechas.vigaVBalanco != null ? m.flechas.vigaVBalanco : U.etaSemContraflecha) + "</b> ≤ 1 sem contraflecha (e a contraflecha, se fosse usada, só compensaria DESCIDA e ficaria limitada a 2/3 de wG,inst, item 8.2).";
if (U.recusa) L += " <b style=\"color:#b00000\">" + p(U.recusa) + "</b>";
L += " Fonte da transcrição: NBR7190-2022_valores.json (item 8.2 e Tabela 21, p. 67 impressa / PDF 79; cópia de consulta, exemplar não licenciado).</p>";
}
if (m.fragil) {
L += u("<b>Materiais frágeis (vidro) — NBR 7190-1:2022, 8.2, p. 67 impr. (PDF 79):</b> deslocamento instantâneo só das ações variáveis ≤ L/500 e ≤ 15 mm. V sobre o vidro: " + q(m.fragil.V.delta_mm, 1) + " mm de " + q(m.fragil.V.limite_mm, 1) + " mm (η " + q(m.fragil.V.eta, 3) + "); verga sobre o vidro: " + q(m.fragil.VG.delta_mm, 1) + " mm de " + q(m.fragil.VG.limite_mm, 1) + " mm (η " + q(m.fragil.VG.eta, 3) + "). Variáveis = sobrecarga de cobertura e vento (a principal inteira + ψ0 da outra, soma dos módulos).");
}
K.push(L);
L = "";
var _ = [["base", "LG01 — base em cruz: pinos"], ["topo", "LG02 — topo, pinos no pilar"], ["topoV", "LG02 — topo, pinos na V"], ["reforcoV", "LG11 — reforço Ft,90 na V"], ["apoioV", "LG02 — apoio da V no pilar"], ["tercaV", "LG06 — terça sobre a V"], ["escora", "LG10 — escora"], ["bloqueador", "LG03 — bloqueador"], ["verga", "LG03 — verga"], ["fita", "LG10 — fita"]];
_.forEach(function (oa) { var pa = H[oa[0]]; if (!pa) return; L += d.tabVerif(o, oa[1] + (pa.especificacao ? " — " + pa.especificacao : (pa.nome ? " — " + pa.nome : "")), g(pa.passos).length ? pa.passos : [pa.descricao || pa.especificacao || "sem passos no resultado"], pa.eta, "lig"); });
if (H.base && H.base.cruz) L += d.tabVerif(o, "LG01 — base em cruz: distância à fenda da outra chapa", H.base.cruz.passos, H.base.cruz.eta, "lig");
if (H.base && H.base.chapa) L += d.tabVerif(o, "LG01 — chapa de aço da base", H.base.chapa.passos, H.base.chapa.eta, "lig");
if (H.placaBase) {
var $ = H.placaBase, aa = $.chumbadores.verificacao, ba = $.flexao, ca = $.solda;
var da = function (oa, pa) { return q(oa, 3) + (pa === false || oa > 1 + 1e-9 ? " — NÃO ATENDE" : " — atende"); };
var ea = [t([s("Placa"), s(p($.dimensoes_mm.join(" × ") + " × " + $.espessura_mm + " mm"))]), t([s("Chumbadores"), s(p($.chumbadores.tipo) + " — " + q($.chumbadores.total, 0) + " un")]),
t([s("Tração por lado / Ft,Rd"), s(q($.chumbadores.Tlado_d, 1) + " kN / " + q($.chumbadores.Ft_Rd, 1) + " kN")])];
if (aa) ea.push(t([s("Chumbador: tração, cortante, interação (NBR 8800 6.3.3)"), s(q(aa.tracao_por_chumbador, 1) + " kN (η " + q(aa.eta_tracao, 3) + "); " + q(aa.cortante_por_chumbador, 1) + " kN de " + q($.chumbadores.Fv_Rd, 1) + " kN (η " + q(aa.eta_cortante, 3) + "); interação linear η = " + da(aa.eta, aa.ok))]));
if (ba) ea.push(t([s("Flexão da placa (NBR 8800 5.4)"), s("t = " + ba.espessura_mm + " mm; M tração = " + q(ba.M_tracao, 2) + " kN·m de " + q(ba.MRd_tracao, 2) + " (η " + q(ba.eta_tracao, 3) + "); compressão η " + q(ba.eta_compressao, 3) + " — " + da(ba.eta, ba.ok))]));
if (ca) ea.push(t([s("Solda chapa–placa (NBR 8800 6.2.5)"), s(p(ca.tipo === "penetracao-total" ? "penetração total" : "filete" + (ca.mw_mm ? " " + ca.mw_mm + " mm" : "")) + ", " + q(ca.nChapas, 0) + " chapas de " + q(ca.hp_mm, 0) + " mm — η " + da(ca.eta, ca.ok) + (ca.nota ? ". " + p(ca.nota) : ""))]));
if ($.notaAcoZ) ea.push(t([s("Especificação do aço (N9)"), s(p($.notaAcoZ))]));
L += o.tab("Placa de base e chumbadores", [d.thn("Item"), "Valor"], ea.concat(g($.passos).map(function (oa) { return t([s("Passo"), s(r(oa, "lig"))]); })), {});
}
if (H.verga && H.verga.excentricidade) L += u("<b>Verga — excentricidade da chapa em T (A8):</b> e = " + q(H.verga.excentricidade.e_m * 100, 1) + " cm, M = " + q(H.verga.excentricidade.M_kNm, 2) + " kN·m entra no grupo de pinos Ø12. " + p(H.verga.excentricidade.nota || ""));
if (H.verga && H.verga.naV) { var fa = H.verga.naV; L += u("<b>Verga → V, fendilhamento (N2):</b> modo " + p(fa.modoF90 || "direto") + (fa.reforcoF90 ? " — reforço de rosca total: " + p(typeof fa.reforcoF90 === "string" ? fa.reforcoF90 : JSON.stringify(fa.reforcoF90)) : "") + (H.verga.parafusosReforcoVerga ? " — " + q(H.verga.parafusosReforcoVerga, 0) + " parafuso(s) de reforço na verga" : "") + "."); }
if (H.rigidezBase && H.rigidezBase.Ktheta) L += u("<b>Rigidez da base (N6):</b> Kθ = " + q(H.rigidezBase.Ktheta, 0) + " kN·m/rad, calculada pela ligação dimensionada (" + p(H.rigidezBase.nota || "") + "; K_u = ⅔·K_ser, NBR 7190-1:2022, 7.1.12). " + p(H.rigidezBase.declarado || ""));
g(H.notas).forEach(function (oa) { L += u("<b>Nota de especificação:</b> " + p(oa), "alerta"); });
g(H.avisos).forEach(function (oa) { L += w(oa) === "bloqueante" ? u("<b>Aviso do motor:</b> " + p(oa), "alerta") : u("<b>Premissa adotada:</b> " + p(oa), "neutra"); });
K.push(L);
var ga = Object.keys(m.reacoes || {}).sort();
L = o.tab("Reações na base de cada pilar — valores de cálculo (kN; kN·m)", [d.thn("Base"), "N máx (compressão)", "N mín (tração < 0)", "H máx", "M máx"], ga.map(function (oa) { var pa = m.reacoes[oa]; return t([s(oa, "n"), s(q(pa.Nmax, 2), "n"), s(q(pa.Nmin, 2), "n"), s(q(pa.Hmax, 2), "n"), s(q(pa.Mmax, 2), "n")]); }), { nota: "Base engastada; N < 0 é arrancamento — a fundação resiste à tração. Os mesmos valores constam do quadro da folha E01 das pranchas." });
K.push(L);
L = "";
if (v.itens.length) {
L += "<p>Itens abertos que BLOQUEIAM a emissão (todos precisam ser resolvidos antes):</p>" + o.tab("Pendências bloqueantes e reprovações", [d.thn("#"), "Tipo", "O que é", "Correção"], v.itens.map(function (oa, pa) { return t([s(String(pa + 1), "n"), s(p(oa.tipo)), s(p(oa.texto)), s(p(oa.correcao || ""))], "linha-falha"); }), {});
} else L += "<p>Nenhuma pendência bloqueante, achado ou reprovação aberta.</p>";
L += x(v);
K.push(L);
if (m.deck && g(m.deck.memorial).length) {
J.splice(J.length - 1, 0, "Deck elevado, escada e guarda-corpo (T7)");
L = "<p>Verificação pela NBR 7190-1:2022 (classe de umidade " + p(m.deck.umidade) + "), NBR 6120:2019 (Tab. 10 e 12) e NBR 14718:2019 (Tab. 1). η máximo = " + q(m.deck.etaMax, 3) + ". As contas à mão do caso de referência estão em docs/madeira/T7-REFERENCIA.md.</p>" +
g(m.deck.memorial).map(function (oa) { return oa === "" ? "" : "<p>" + p(oa) + "</p>"; }).join("");
K.push(L);
}
L = "<p>Responsável técnico: " + d.ph(A.abrev || A.titulo, "TÍTULO") + " " + d.ph(A.nome, "NOME DO RESPONSÁVEL TÉCNICO") + ", " + p(A.conselho || "CREA") + " nº " + d.ph(A.crea, "Nº DO REGISTRO") + " — " + d.ph(A.empresa, "EMPRESA") + ".</p>" + u("<b>" + f + ".</b>", "alerta");
L += '<div class="assin-grade"><div class="assin"><div class="assin-linha"></div><div><b>' + d.ph(A.nome, "NOME") + '</b></div><div class="assin-tit">Responsável técnico</div></div></div><p class="local">' + d.ph(n.local || y.cidade, "LOCAL") + ", " + p(C) + ".</p>";
K.push(L);
var ha = Math.max.apply(null, Object.keys(m.grupos).map(function (oa) { return m.grupos[oa].eta; }));
o.conferir("grupos", isFinite(ha), "η máximo dos grupos = " + q(ha, 3));
o.conferir("ligacoes", H.verificacoes && H.verificacoes.length > 0, "verificações de ligação no resultado: " + (H.verificacoes || []).length);
o.conferir("reacoes", ga.length > 0, "reações na base: " + ga.length);
var ia = J.map(function (oa, pa) { return '<section class="sec" id="sec-s' + (pa + 1) + '"><h2><span class="num">' + (pa + 1) + "</span>" + p(oa) + '<span class="de">seção ' + (pa + 1) + " de " + J.length + " · " + p(B) + "</span></h2>" + K[pa] + "</section>"; }).join("");
var ja = '<section class="capa" id="sec-capa"><div class="capa-logos">' + d.logoBox(h(n.logos).ra, "Projeto e cálculo", "RA Engenharia") + '</div><div class="capa-faixa"><span class="f1"></span><span class="f2"></span><span class="f3"></span></div>' +
'<div class="capa-tit"><div class="sobre">MEMORIAL DE CÁLCULO</div><h1>Estrutura de madeira engenharada — ' + p(D) + '</h1><div class="sub">Cargas, vento, combinações, análise, verificações, ligações e reações — opção ' + p(m.opcao || "") + '</div></div>' +
'<div class="capa-sit">' + p(f) + "</div>" +
'<table class="capa-ficha"><tbody><tr><td>Documento</td><td><b>' + d.ph(E.num, "Nº DO DOCUMENTO") + " " + p(B) + "</b> — " + p(C) + "</td></tr><tr><td>Obra</td><td>" + d.ph(y.nome, "OBRA") + "</td></tr><tr><td>Situação do cálculo</td><td" + (v.atende ? "" : ' class="sit-falha"') + ">" +
(v.atende ? '<span class="ok">Atende</span>' : '<span class="falha">NÃO ATENDE — ' + d.plural(v.itens.length, "item aberto", "itens abertos") + "</span>") + "</td></tr></tbody></table></section>";
var ka = "Memorial de cálculo — Madeira engenharada — " + D;
var la = d.css(E) + "@page { @top-center { content: " + JSON.stringify(f) + "; font: 6.5pt sans-serif; color: #a3352b; } } .faixa { border: 0.8pt solid #a3352b; color: #a3352b; text-align: center; font-weight: 600; font-size: 8pt; padding: 1mm; margin-bottom: 3mm; }";
var ma = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="generator" content="OrçaPRO — MadEngMemorial"><title>' + p(ka) + "</title><style>" + la + '</style></head><body><div class="faixa" data-faixa="1">' + p(f) + "</div>" + ja + ia + "</body></html>";
var na = "ANEXO INTERNO (fora do memorial) — fontes secundárias e conferências:\n" + I.concat(["Valores de norma (NBR 7190-1:2022, EN 14080, EN 1995-1-1): conferidos por fonte secundária; texto da norma paga não lido — conferir antes da emissão."]).join("\n");
return { ok: true, html: ma, titulo: ka, secoes: J.map(function (oa, pa) { return { numero: pa + 1, titulo: oa }; }), tabelas: o.nTab, avisos: o.avisos.slice(), conferencias: o.conf.slice(), anexoInterno: na, situacao: v, naoAbrangidos: o.naoAbr.slice() };
}
var l = { gerar: k, FAIXA: f };
a.MadEngMemorial = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
