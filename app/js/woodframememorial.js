/*RA:a8006301ef0fd4fb68130a601df4f30b:e7633b787f805ebc20c307a611c538dc*/
(function (a) {
"use strict";
function b(h, i) { if (a[h]) return a[h]; if (typeof require === "function") { try { return require(i); } catch (j) { } } return null; }
function c(h) { return Array.isArray(h) ? h : []; }
function d(h) { return h && typeof h === "object" && !Array.isArray(h) ? h : {}; }
var e = "Documento gerado pelo sistema — emissão somente após conferência e ART do responsável técnico";
function f(h, i) {
i = i || {};
var j = b("MadMemorial", "./madmemorial.js"), k = j && j._i;
if (!k) return { ok: false, motivo: "js/madmemorial.js não carregou.", html: "" };
if (!h || !h.ok) return { ok: false, motivo: "Sem resultado do cálculo do Wood Frame: " + ((h && h.motivo) || "nada calculado") + ".", html: "", secoes: [], tabelas: 0, avisos: [], conferencias: [] };
k.reset();
var l = new k.Doc(), m = k.esc, n = k.br, o = k.t, p = k.td, q = k.trw, r = k.caixa, s = k.thn, t = k.ph, u = k.tabVerif;
var v = d(i.obra), w = d(i.documento), x = d(i.responsavel), y = w.revisao || "R00", z = k.dataTxt(w.data), A = v.nome || "[OBRA]";
var B = { rp: x, obraNome: A, num: w.numero || "", rev: y };
var C = !!h.preliminar, D = d(h.resumo), E = Object.keys(h.paredes);
var F = C ? "PRELIMINAR — " + (D.nReprovadas || D.nSemSolucao ? "NÃO ATENDE — " : "PREMISSAS A CONFIRMAR PELO RT — ") + e : e;
function G(ba) { return n(ba, 3); }
function H(ba) { return k.situ(ba); }
function I(ba, ca, da) { return k.fin(ba) ? n(ba, ca) + " " + da : "—"; }
var J = [], K = ["Objeto e situação", "Normas e premissas", "Materiais", "Ações: cargas, vento e combinações", "Montantes", "Vergas e ombreiras", "Contraventamento e ancoragem", "Ligações", "Seções calculadas × modelo", "O que NÃO foi verificado", "Responsabilidade técnica"];
function L(ba) { return ba.map(function (ca) { return q([p(String(ca[0]), "n"), p(o(ca[1]))]); }); }
var M = "<p>Este memorial apresenta o cálculo estrutural das paredes de <b>Wood Frame</b> (quadro leve de madeira) da obra <b>" + m(A) + "</b>, pela <b>" + m(h.norma) + "</b> (madeira), " +
"com as ações da NBR 6120:2019 e da NBR 6123 e as combinações da NBR 8681:2003. Substitui a tabela de pré-dimensionamento de vergas do quadro (critério RA) por verificação de verdade, e liga o contraventamento por chapa de OSB (MadWoodFrame) ao quadro gerado pelo modelo.</p>";
M += r(C ? "<b>PRELIMINAR.</b> " + h.motivosPreliminar.map(m).join("; ") + ". Não emitir para execução antes de o RT confirmar as premissas (seção 2) e o modelo ser atualizado com as seções calculadas (seção 9)." :
"Premissas confirmadas pelo RT e todas as verificações atendem.", C ? "erro" : "");
var N = E.map(function (ba) {
var ca = h.paredes[ba], da = ca.montante.calculado, ea = ca.montante.modelo;
return q([p(m(ba)), p(m(ca.tipo)), p(I(ca.L, 2, "m") + " × " + I(ca.H, 2, "m")), p("38×" + ea.secao[1] + " c/ " + ea.espac + " — η " + G(ea.eta)), p(da ? "38×" + da.secao[1] + " c/ " + da.espac + " — η " + G(da.eta) : "—"), p(G(ca.eta), "n"), p(H(!ca.reprovaModelo && !ca.semSolucao))]);
});
M += l.tab("Resumo por parede (η = esforço de cálculo ÷ resistência de cálculo; atende com η ≤ 1,000)", ["Parede", "Tipo", "Comp. × alt.", "Montante do modelo", "Montante calculado", s("η máx."), "Modelo atende?"], N,
{ nota: "η máx. = o maior entre montante calculado, ligação do montante, contraventamento e ancoragem. 'Modelo atende?' compara a seção/espaçamento/prego do MODELO com o calculado." });
J.push(M);
M = l.tab("Normas e fontes", ["Norma", "Uso neste cálculo"], [
q([p("ABNT NBR 7190-1:2022"), p("Madeira: classes e propriedades (5.7.1, Tab. 3), kmod (5.8.4, Tab. 4 e 5), γw (5.8.5), E (5.8.7), compressão normal (6.3.3, Tab. 6), vão teórico (6.3.4), flexocompressão (6.3.7), cisalhamento (6.4), estabilidade (6.5), ligações (7.1 e 7.2, Tab. 13 e 18), flecha (8.1 e 8.2, Tab. 20 e 21).")]),
q([p("ABNT NBR 6120:2019"), p("Peso das camadas (Tab. 1) e sobrecarga de cobertura (6.4).")]),
q([p("ABNT NBR 6123 (" + m(d(h.vento).edicao || "1988") + ")"), p("Vento: V0, S1, S2, S3, pressão dinâmica, coeficientes de pressão das paredes (Tab. 4) e das águas (Tab. 5) e pressão interna — pelo AcoVento.")]),
q([p("ABNT NBR 8681:2003"), p("Combinações últimas e coeficientes γ e ψ (a edição 8681:2025 está vigente e não foi conferida).")]),
q([p("EN 1995-1-1:2004"), p("Painel pregado (9.2.4.2) e embutimento do prego na chapa (8.3.1.1) — a NBR 7190-1:2022 6.2.5 declara que suas expressões não valem para OSB/compensado.")])
].map(function (ba) { return ba; }), {});
M += l.tab("Decisões técnicas adotadas (RT)", ["Tema", "Decisão", "Base"], [
q([p("Compressão normal às fibras"), p("fc90,d = 0,25·fc0,d·αn, com αn = " + n(d(h.opc).alfaN || 1.4, 2) + " (a' = 3,8 cm ≤ 4 cm: a favor). Vale para o montante na guia inferior, a verga sobre a ombreira, o montante de ponta e a arruela do chumbador."), p("NBR 7190-1:2022 6.3.3 e Tab. 6")]),
q([p("Classe de umidade"), p("Classe " + m(String(d(h.opc).umidade)) + " para parede protegida (externa com revestimento ventilado), kmod2 " + (d(h.opc).umidade === 2 ? "0,90" : "0,80") + "; a classe 3 (kmod2 0,80) fica como opção."), p("NBR 7190-1:2022 5.5 (Tab. 1) e 5.8.4.2 (Tab. 5)")]),
q([p("Classe de resistência"), p("Pinus autoclavado C24 CONDICIONADA ao certificado de classificação do lote entregue (classificação visual/mecânica, NBR 7190-2): sem o certificado a classe adotada não vale e o cálculo deve ser refeito com a classe certificada."), p("NBR 7190-1:2022 5.7.1, Tab. 3")]),
q([p("Painel de OSB pregado"), p("Resistência e rigidez do painel pelo EN 1995-1-1 (9.2.4.2 e 8.3.1.1) como REFERÊNCIA COMPLEMENTAR; kmod e γlig da NBR 7190-1:2022 aplicados. Premissa para o RT confirmar."), p("EN 1995-1-1:2004; NBR 7190-1:2022 6.2.5 e 7.1.2")]),
q([p("Distribuição do vento entre as linhas"), p("Envoltória: para cada linha vale o MAIOR entre o diafragma rígido (∝ rigidez) e o flexível (∝ área de influência); com duas linhas o flexível dá 50 %/50 %."), p("Premissa RA")]),
q([p("Força no topo das paredes contraventantes"), p("Metade da altura das paredes + triângulo do oitão + componente horizontal das águas; a base (chumbadores) leva a altura inteira."), p("NBR 6123 Tab. 4 e 5")]),
q([p("Revestimento frágil"), p("Classificação explícita (automática: gesso, cimentícia e siding são frágeis). Frágil: flecha do vento ≤ mín(L/500; 15 mm); não frágil: L/300. O memorial mostra η nos dois limites."), p("NBR 7190-1:2022 8.2 e Tab. 21")])
]);
var O = h.premissas.map(function (ba, ca) { return q([p(String(ca + 1), "n"), p(m(ba.id)), p(o(ba.texto) + (ba.fonte ? " <i>(" + o(ba.fonte) + ")</i>" : "")), p(ba.confirmada ? '<span class="ok">confirmada</span>' : '<span class="falha">RT CONFIRMA</span>')], ba.confirmada ? "" : ""); });
M += l.tab("Premissas adotadas (o que o repositório e a biblioteca de normas não trazem fica aqui, declarado, até o RT confirmar)", [s("#"), "Código", "Premissa", "Situação"], O, { vazio: "Nenhuma premissa." });
J.push(M);
var P = h.classe, Q = h.combinacoes;
M = l.tab("Madeira (Pinus autoclavado, classe " + m(String(P.id).replace("peca:", "")) + ")", ["Propriedade", "Valor", "Fonte"], [
q([p("fc0,k"), p(I(P.fc0k, 1, "MPa")), p("NBR 7190-1:2022 5.7.1, Tab. 3")]), q([p("fm,k"), p(I(P.fmk, 1, "MPa")), p("Tab. 3")]), q([p("fv,k"), p(I(P.fvk, 1, "MPa")), p("Tab. 3")]),
q([p("fc90,k"), p(I(P.fc90k, 1, "MPa")), p("Tab. 3 (informativo: a verificação adota fc90,d = 0,25·fc0,d·αn, 6.3.3 e Tab. 6)")]), q([p("E0,med"), p(I(P.Ec0m, 0, "MPa")), p("Tab. 3; E0,med no ELS (5.8.7)")]),
q([p("E0,05"), p(I(P.E005, 0, "MPa")), p("Tab. 3; E0,05 na estabilidade (5.8.7)")]), q([p("ρk / ρm"), p(I(P.rhok, 0, "kg/m³") + " / " + I(P.rhom, 0, "kg/m³")), p("Tab. 3; ρk também na ligação (6.2.5)")]),
q([p("γw"), p("1,4 (tensões normais) · 1,8 (cisalhamento) · 1,0 (ELS)"), p("5.8.5")]),
q([p("kmod"), p("kmod = kmod1·kmod2 (5.8.4); kmod1 pela variável principal; classe de umidade " + m(String(d(h.opc).umidade))), p("Tab. 4 e Tab. 5")])
], { nota: "A classe C24 é premissa herdada do MadWoodFrame; o catálogo Nibra não informa classe de resistência (seção 2)." });
J.push(M);
M = "";
var R = d(h.geometria);
M += "<p>Planta de referência: " + I(R.a, 2, "m") + " (ao longo da cumeeira, eixo " + m(R.eixoCumeeira || "") + ") × " + I(R.b, 2, "m") + " (vão), altura do beiral " + I(R.hBeiral, 2, "m") + ".</p>";
var S = [];
E.forEach(function (ba) { var ca = h.paredes[ba]; ca.pesoParede.itens.forEach(function (da, ea) { S.push(q([p(ea === 0 ? m(ba) : ""), p(o(da.rotulo)), p(n(da.kNm2, 3)), p(o(da.fonte || ""))])); }); S.push(q([p(""), p("<b>Total (kN/m²)</b>"), p("<b>" + n(ca.pesoParede.total, 3) + "</b>"), p("× altura " + n(ca.H, 2) + " m = " + n(ca.cargas.pesoParedeTopo, 2) + " kN/m")], "tot")); });
M += l.tab("Peso próprio das camadas e do quadro por parede (kN/m² de parede)", ["Parede", "Camada", s("kN/m²"), "Fonte / premissa"], S, { nota: "Lã, membranas, ripa da câmara e impermeabilização: peso desprezado (premissa 'peso-desprezado')." });
var T = E.map(function (ba) { var ca = h.paredes[ba], da = ca.cargas; return q([p(m(ba)), p(n(da.tribCob, 2) + " m"), p(n(da.Gcob, 2)), p(n(da.Sc, 2)), p(n(da.Upl, 2)), p(ca.vento.aplicavel ? n(ca.vento.pv, 3) : "—")]); });
M += l.tab("Cargas lineares no topo da parede (kN/m, características) e vento na face", ["Parede", "Largura de influência", s("G cobertura + forro"), s("Sc"), s("Sucção (arranc.)"), s("pv (kN/m²)")], T,
{ nota: "Largura de influência da cobertura = meia distância entre as linhas de apoio paralelas à cumeeira + beiral (premissa 'apoio-cobertura'). G inclui telha, trama e forro por m² de planta" + (h.cobertura ? " (" + o(h.cobertura.fonte) + ")" : " — cobertura NÃO informada") + "; sobrecarga NBR 6120:2019 6.4." });
var U = d(h.vento);
if (U.ok) {
M += l.tab("Vento — NBR 6123 (" + m(U.edicao || "") + ")", ["Item", "Valor"], [
q([p("V0 (Figura 1)"), p(I(U.v0, 0, "m/s"))]), q([p("S1, S2, S3"), p(n(d(U.s1).valor, 2) + " · " + n(U.s2, 3) + " · " + n(U.s3, 2) + " (categoria " + m(String(U.categoria)) + ", grupo " + m(String(U.grupoTexto || U.grupoS3)) + ")")]),
q([p("Vk e q"), p(I(U.vk, 1, "m/s") + " · " + I(U.q, 3, "kN/m²"))]), q([p("Pressão na face (envolvente, |p| máx.)"), p("lateral " + I(d(U.pFace).lateral, 3, "kN/m²") + " · oitão " + I(d(U.pFace).oitao, 3, "kN/m²"))]),
q([p("Sucção máxima da cobertura"), p(I(U.succaoCobertura, 3, "kN/m²"))]),
q([p("Força horizontal característica"), p("ao longo da cumeeira " + I(d(U.F).ridge, 2, "kN") + " (" + m(U.casoRidge || "") + ") · através " + I(d(U.F).across, 2, "kN") + " (" + m(U.casoAcross || "") + ")")])
], { nota: "Força = paredes de barlavento e sotavento + componente horizontal das águas (p·A·tg θ), no pior caso de pressão interna. Memória completa do AcoVento: " + c(U.memoria).length + " passos guardados no resultado." });
} else M += r("<b>Vento NÃO calculado:</b> " + o(U.motivo || "sem dados") + ". As verificações dependentes do vento não foram feitas.", "erro");
M += l.tab("Combinações últimas (NBR 8681:2003; classe de carregamento pela variável principal, NBR 7190-1:2022 5.8.4.1)", ["Id", "Combinação", "Classe", s("kmod")], Q.map(function (ba) { return q([p(m(ba.id)), p(o(ba.txt)), p(m(ba.car)), p(n(ba.kmod, 3))]); }), { nota: "ELS: flecha instantânea pelo vento com a combinação rara (8.1) e E0,med (5.8.7)." });
J.push(M);
M = "<p>Cada montante de campo é uma barra biapoiada entre as guias, com flexocompressão (compressão axial da cobertura, do forro e do peso próprio mais a flexão do vento na face), estabilidade nos dois eixos (eixo fraco travado pelo OSB pregado e pelos bloqueadores), compressão normal às fibras na guia inferior (NBR 7190-1:2022 6.3.3) e flecha pelo vento (8.2, Tab. 21). Se a seção do modelo reprova, o cálculo cresce a seção ou reduz o espaçamento, o que gastar menos madeira, só com as seções do catálogo Nibra.</p>";
E.forEach(function (ba) {
var ca = h.paredes[ba], da = ca.montante.modelo, ea = ca.montante.calculado;
M += k.h3("5." + (E.indexOf(ba) + 1), "Parede " + m(ba) + " — " + m(ca.tipo));
M += l.tab("Montante da parede " + m(ba) + ": modelo × calculado", ["", "Seção e espaçamento", s("η"), "Governa", "Situação"], [
q([p("Modelo"), p("38×" + da.secao[1] + " c/ " + da.espac + " mm"), p(G(da.eta), "n"), p(o(da.v.governa)), p(H(da.ok))]),
q([p("Calculado"), p(ea ? "38×" + ea.secao[1] + " c/ " + ea.espac + " mm (compra " + m(String(ea.compra || "—")).replace("x", "×") + ")" : "NENHUM do catálogo atende"), p(ea ? G(ea.eta) : "—", "n"), p(ea ? o(ea.v.governa) : "—"), p(H(!!ea))])
], { nota: "Comprimento entre guias " + n(ca.montante.hMont, 3) + " m; travamento do eixo fraco " + n(ca.montante.travamentoFraco, 3) + " m; faixa de influência " + n(ca.montante.trib, 2) + " m." });
var fa = (ea || da).v;
fa.combos.forEach(function (ga) {
if (ga.id !== fa.combos.reduce(function (ha, ia) { return ia.eta > ha.eta ? ia : ha; }).id) return;
M += u(l, "Montante " + m(ba) + " — combinação governante " + m(ga.id) + " (" + o(ga.nome) + "): N = " + n(ga.N, 2) + " kN, M = " + n(ga.M, 3) + " kN·m, V = " + n(ga.V, 2) + " kN", ga.passos, ga.eta, "montante " + ba);
});
M += l.tab("Montante " + m(ba) + " — todas as combinações", ["Combinação", s("kmod"), s("N (kN)"), s("M (kN·m)"), s("η"), "Governa"], fa.combos.map(function (ga) { return q([p(m(ga.id) + " — " + o(ga.nome)), p(n(ga.kmod, 3)), p(n(ga.N, 2)), p(n(ga.M, 3)), p(G(ga.eta)), p(o(ga.governa))]); }));
M += u(l, "Montante " + m(ba) + " — flecha pelo vento (ELS)", fa.els.passos, fa.els.eta, "montante " + ba);
M += l.tab("Flecha do vento de " + m(ba) + " nos dois limites (revestimento " + (fa.els.fragil ? "classificado como FRÁGIL" : "classificado como NÃO frágil") + ")", ["Limite", s("Valor (mm)"), s("δ (mm)"), s("η"), "Adotado"], [
q([p("Frágil: mín(L/500; 15 mm) — 8.2"), p(n(fa.els.limFragil, 2)), p(n(fa.els.delta, 2)), p(G(fa.els.etaFragil)), p(fa.els.fragil ? "<b>sim</b>" : "")]),
q([p("Não frágil: L/300 — Tab. 21"), p(n(fa.els.limNaoFragil, 2)), p(n(fa.els.delta, 2)), p(G(fa.els.etaNaoFragil)), p(fa.els.fragil ? "" : "<b>sim</b>")])
]);
if (fa.apoio && fa.apoio.id) M += "<p class=\"nota\">Compressão normal à guia inferior: σc90 = " + n(fa.apoio.sig, 3) + " MPa ≤ " + n(fa.apoio.lim, 3) + " MPa (fc90,d = 0,25·fc0,d·αn, 6.3.3) → η = " + G(fa.apoio.eta) + " (combinação " + m(fa.apoio.id) + ").</p>";
});
J.push(M);
M = "<p>A verga é dupla (2 peças de 38 mm, com espaçador), biapoiada nos jacks, com a carga REAL de cima: cobertura, forro, pavimento e o peso da parede acima do vão. A tabela do quadro (WoodFrameQuadro.VERGAS) é só a seção de partida. Verifica-se flexão, cisalhamento e flecha final (vão teórico, 6.3.4), o apoio na ombreira (compressão normal às fibras, 6.3.3), o jack (compressão com estabilidade) e a flecha instantânea da sobrecarga (8.2).</p>";
var V = false;
E.forEach(function (ba) {
var ca = h.paredes[ba];
ca.vergas.forEach(function (da) {
V = true;
var ea = da.calculada, fa = da.tabela;
M += k.h3("6." + (E.indexOf(ba) + 1), "Parede " + m(ba) + " — vão " + m(String(da.vao)) + " (livre " + n(da.vaoLivre, 2) + " m)");
M += l.tab("Verga do vão " + m(String(da.vao)) + ": tabela do modelo × calculada", ["", "Seção", s("η"), "Governa", "Situação"], [
q([p("Tabela do modelo"), p(da.pecas + "×38×" + fa.secao[1]), p(G(fa.eta), "n"), p(o(fa.v.governa)), p(H(fa.ok && fa.v.apoioOk))]),
q([p("Calculada"), p(da.pecas + "×38×" + ea.secao[1] + " (compra " + m(String(ea.compra || "—")).replace("x", "×") + "); " + da.jacks + " jack(s) por lado"), p(G(ea.eta), "n"), p(o(ea.v.governa)), p(H(ea.ok && ea.cabe))])
], { nota: "Espaço livre sob a guia: " + n(da.disponivel * 1000, 0) + " mm" + (ea.cabe ? "" : " — a verga calculada NÃO cabe") + ". Carga linear: G = " + n(ea.v.qG, 2) + " kN/m; Sc = " + n(ea.v.qQ, 2) + " kN/m. Rei: " + (c(ca.reis).filter(function (ga) { return String(ga.vao) === String(da.vao); }).map(function (ga) { return ga.nReis + " montante(s) rei, η " + (ga.eta == null ? "—" : G(ga.eta)); })[0] || "—") + "." });
M += u(l, "Verga " + m(String(da.vao)) + " (calculada) — passo a passo", ea.v.passos, ea.eta, "verga " + da.vao);
});
});
if (!V) M += "<p>Nenhum vão nas paredes de Wood Frame deste modelo.</p>";
J.push(M);
M = "<p>O vento horizontal é dividido entre as <b>linhas de parede</b> pela rigidez (MadWoodFrame: painel de OSB pregado girando sobre o perímetro, com 50 % de redução; diafragma rígido, sem torção) e cada painel é verificado pelo EN 1995-1-1 9.2.4.2 (só trechos de altura inteira com largura ≥ h/4). Vd = γq·F; Fv,Rd = Σ Ff,Rd·b·c/s com Ff,Rd = kmod·Fv,Rk/γlig (7.1.2, γlig = 1,4). O espaçamento do prego de borda é escolhido entre " + (h.opc && h.opc.prego ? "" : "") + "150, 100, 75 e 50 mm; o hold-down sai do tombamento de cada trecho: T = M/braço − metade do peso (a favor: 1,0G − 1,4 da sucção); C = M/braço + gravidade da faixa do montante de ponta.</p>";
if (c(h.linhas).length) {
M += l.tab("Distribuição do vento entre as linhas de parede", ["Linha", "Direção", "Paredes", s("Rigidez (kN/m)"), s("F rígido (kN)"), s("F flexível (kN)"), "Vale", s("F,k (kN)"), s("Vd (kN)")], h.linhas.map(function (ba) { return q([p(m(ba.id)), p(m(ba.nome)), p(ba.paredes.map(m).join(", ")), p(n(ba.K_kN_m, 1)), p(n(ba.Fk_rigido_kN, 2)), p(n(ba.Fk_flexivel_kN, 2)), p(m(ba.criterio)), p(n(ba.Fk_kN, 2)), p(n(ba.Fd_kN, 2))]); }), { nota: "Envoltória: vale o maior entre o diafragma rígido e o flexível (área de influência = faixa entre os pontos médios das linhas e as bordas da planta). F,k é a força no TOPO: meia altura das paredes + triângulo do oitão + componente das águas." });
}
E.forEach(function (ba) {
var ca = h.paredes[ba], da = ca.contraventamento;
if (!da || !da.contribui) { M += "<p class=\"nota\">Parede " + m(ba) + ": não contraventa (" + o(da && da.motivo || "sem OSB") + ").</p>"; return; }
M += k.h3("7." + (E.indexOf(ba) + 1), "Parede " + m(ba) + " — painel de OSB, hold-down e base");
M += l.tab("Prego de borda do OSB — " + m(ba) + " (" + m(da.pregoBorda.prego.nome) + ")", ["Espaçamento", s("Fv,Rd (kN)"), s("η"), "Situação"], da.pregoBorda.tentativas.map(function (ea) {
return q([p(ea.s + " mm" + (ea.s === da.pregoBorda.s ? " (adotado)" : "") + (ea.s === da.espModelo ? " (modelo)" : "")), p(n(ea.FvRd, 2)), p(G(ea.eta)), p(H(ea.eta <= 1 + 1e-9))]);
}), { nota: "Vd da parede = " + n(da.Vd, 2) + " kN (F,k = " + n(da.Fk, 2) + " kN × 1,4); rigidez " + n(da.K, 1) + " kN/m. Fv,Rk do prego por Johansen (EN 1995-1-1 8.2.2) com embutimento da chapa pelo EN 1995-1-1 8.3.1.1 — premissa 'pregos-osb'." });
M += l.tab("Trechos de altura inteira de " + m(ba) + ": cortante, hold-down e compressão", ["Trecho (m)", s("b (m)"), s("V (kN)"), s("η V"), s("T hold-down (kN)"), s("C (kN)"), "Montantes de ponta (modelo → necessários)", s("η compressão"), s("Chumb.")],
da.trechos.map(function (ea) { return q([p(n(ea.de, 2) + " a " + n(ea.ate, 2)), p(n(ea.b, 2)), p(n(ea.V, 2)), p(G(ea.etaV)), p(ea.hd ? "<b>" + n(ea.T, 2) + "</b>" : "—"), p(n(ea.C, 2)), p(ea.nEnd.join(" / ") + " → " + ea.nEndReq.join(" / ")), p(G(ea.etaC)), p(String(ea.nChumb))]); }),
{ nota: "Hold-down: só a força de cálculo Td (kN) nos dois lados de cada trecho; modelo comercial e capacidade pelo fabricante, ancoragem na fundação pelo projeto de fundação (NÃO verificados aqui). Montantes de ponta: se o pacote do modelo reprova na compressão, o necessário vai na coluna seguinte." });
if (da.chumbador) M += u(l, "Chumbador da guia inferior — " + m(ba), da.chumbador.passos, da.chumbador.eta, "chumbador " + ba, { fim: "(d = " + da.chumbador.d + " mm; " + da.chumbador.nBolts + " no trecho mais carregado)" });
});
J.push(M);
M = "<p>Ligações pelo MadLigCalc (modelo de Johansen, NBR 7190-1:2022 7.2, Tab. 18; Rd = kmod·Rk/γlig, 7.1.2; no mínimo 2 pinos, 7.1.1; prego com d ≥ 3,0 mm, 7.1.9). Prego do montante na guia (pregação de topo, 2 por ponta) ao cisalhamento da reação do vento; chumbador ao cisalhamento e à tração (seção 7).</p>";
M += l.tab("Prego do montante na guia", ["Parede", "Prego", s("Vd (kN)"), s("Rd (kN)"), s("η"), "Penetração"], E.map(function (ba) { var ca = h.paredes[ba].ligacoes.montanteGuia; return q([p(m(ba)), p(m(ca.prego.nome)), p(n(ca.Vd, 3)), p(n(ca.Rd, 3)), p(G(ca.eta)), p(n(ca.penetracao_d, 1) + "·d " + (ca.penetracao_d >= 12 ? "≥ 12·d" : "&lt; 12·d"))]); }),
{ nota: "Pregação de topo (end nailing) não tem a redução de resistência da NBR 7190-1:2022 aplicada (premissa a confirmar pelo RT); a sucção (arrancamento) do montante vai por conector metálico, não pelo prego." });
var W = E[0] ? h.paredes[E[0]].ligacoes.montanteGuia : null;
if (W) M += u(l, "Prego do montante na guia — passo a passo (parede " + m(E[0]) + ")", W.passos, W.eta, "ligação");
J.push(M);
M = "<p>O que mudar no modelo (Editar tipo › Construção) e nas pranchas. As seções, o espaçamento e o prego calculados valem sobre os do modelo; as pranchas mostram as duas e o orçamento ainda reflete o MODELO enquanto o tipo não for atualizado.</p>";
M += l.tab("Seções calculadas", ["Parede", "Montante: modelo → calculado", "Vergas: tabela → calculada", "Prego de borda do OSB", s("Hold-down Td (kN)"), "Chumbador"], E.map(function (ba) {
var ca = h.paredes[ba], da = ca.montante.calculado, ea = ca.montante.modelo, fa = ca.contraventamento;
return q([p(m(ba)), p("38×" + ea.secao[1] + " c/ " + ea.espac + " → " + (da ? "<b>38×" + da.secao[1] + " c/ " + da.espac + "</b>" : "sem solução")),
p(ca.vergas.map(function (ga) { return m(String(ga.vao)) + ": 38×" + ga.tabela.secao[1] + " → <b>38×" + ga.calculada.secao[1] + "</b> (" + ga.jacks + " jack)"; }).join("<br>") || "—"),
p(fa && fa.contribui ? (fa.espModelo + " → <b>" + fa.pregoBorda.s + " mm</b>") : "—"), p(fa && fa.contribui ? n(fa.hdMax, 1) : "—"), p(fa && fa.chumbador ? "ø" + fa.chumbador.d + " mm" : "—")]);
}));
J.push(M);
M = "<p>O que este memorial NÃO cobre — nenhum item daqui aparece como atendido:</p><ul>" + h.naoVerificado.map(function (ba) { l.naoAbrangido(ba.texto); return "<li>" + o(ba.texto) + "</li>"; }).join("") + "</ul>";
var X = ["Fundação, ancoragem do hold-down e do chumbador no concreto (arrancamento do concreto, fendilhamento) e resistência da laje/baldrame.", "Ligação do quadro com a cobertura (cinta, cantoneira, parafuso de topo) e as seções de tesouras/terças: módulo da cobertura.",
"Resistência ao cisalhamento da própria chapa de OSB e sua fixação em campo: o catálogo não informa; o painel é limitado pelo prego (EN 1995-1-1 9.2.4.2).", "Estados de serviço de vibração, conforto e deslocamento lateral da edificação; diafragma de forro/piso e torção.", "Resistência ao fogo (NBR 7190-1:2022 11) e durabilidade/tratamento (12): fora do escopo deste memorial.",
"Ações do pavimento superior sobre as paredes (só entram se informadas) e cargas concentradas de ligação com outras estruturas."];
M += "<p>Itens fixos desta emissão:</p><ul>" + X.map(function (ba) { l.naoAbrangido(ba); return "<li>" + m(ba) + "</li>"; }).join("") + "</ul>";
if (h.avisos && h.avisos.length) M += r("<b>Avisos do cálculo:</b><ul>" + h.avisos.map(function (ba) { return "<li>" + o(ba) + "</li>"; }).join("") + "</ul>", "alerta");
J.push(M);
M = "<p>Responsável técnico: " + t(x.abrev || x.titulo, "TÍTULO") + " " + t(x.nome, "NOME DO RESPONSÁVEL TÉCNICO") + ", " + m(x.conselho || "CREA") + " nº " + t(x.crea, "Nº DO REGISTRO") + " — " + t(x.empresa, "EMPRESA") + ".</p>" + r("<b>" + m(F) + ".</b>", "alerta");
M += '<div class="assin-grade"><div class="assin"><div class="assin-linha"></div><div><b>' + t(x.nome, "NOME") + '</b></div><div class="assin-tit">Responsável técnico</div></div></div><p class="local">' + t(i.local || v.cidade, "LOCAL") + ", " + m(z) + ".</p>";
J.push(M);
l.conferir("paredes", E.length > 0, "paredes calculadas: " + E.length);
l.conferir("eta-finito", E.every(function (ba) { return k.fin(h.paredes[ba].eta); }), "η de todas as paredes finito");
l.conferir("situacao", C === (h.motivosPreliminar.length > 0), "PRELIMINAR coerente com os motivos (" + h.motivosPreliminar.length + ")");
l.conferir("premissas", h.premissas.every(function (ba) { return ba.texto && ba.id; }), "premissas com código e texto: " + h.premissas.length);
var Y = K.map(function (ba, ca) { return '<section class="sec" id="sec-s' + (ca + 1) + '"><h2><span class="num">' + (ca + 1) + "</span>" + m(ba) + '<span class="de">seção ' + (ca + 1) + " de " + K.length + " · " + m(y) + "</span></h2>" + J[ca] + "</section>"; }).join("");
var Z = '<section class="capa" id="sec-capa"><div class="capa-logos">' + k.logoBox(d(i.logos).ra, "Projeto e cálculo", "RA Engenharia") + '</div><div class="capa-faixa"><span class="f1"></span><span class="f2"></span><span class="f3"></span></div>' +
'<div class="capa-tit"><div class="sobre">MEMORIAL DE CÁLCULO</div><h1>Paredes Wood Frame — ' + m(A) + '</h1><div class="sub">Cargas, vento, montantes, vergas, contraventamento, hold-down e ligações — ' + m(h.norma) + "</div></div>" +
'<div class="capa-sit">' + m(F) + "</div>" +
'<table class="capa-ficha"><tbody><tr><td>Documento</td><td><b>' + t(B.num, "Nº DO DOCUMENTO") + " " + m(y) + "</b> — " + m(z) + "</td></tr><tr><td>Obra</td><td>" + t(v.nome, "OBRA") + "</td></tr><tr><td>Situação do cálculo</td><td" + (C ? ' class="sit-falha"' : "") + ">" +
(C ? '<span class="falha">PRELIMINAR — ' + m(h.motivosPreliminar.join("; ")) + "</span>" : '<span class="ok">Atende</span>') + "</td></tr></tbody></table></section>";
var _ = "Memorial de cálculo — Wood Frame — " + A;
var $ = k.css(B) + "@page { @top-center { content: " + JSON.stringify(F) + "; font: 6.5pt sans-serif; color: #a3352b; } } .faixa { border: 0.8pt solid #a3352b; color: #a3352b; text-align: center; font-weight: 600; font-size: 8pt; padding: 1mm; margin-bottom: 3mm; }";
var aa = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="generator" content="OrçaPRO — WoodFrameMemorial"><title>' + m(_) + "</title><style>" + $ + '</style></head><body><div class="faixa" data-faixa="1">' + m(F) + "</div>" + Z + Y + "</body></html>";
return { ok: true, html: aa, titulo: _, secoes: K.map(function (ba, ca) { return { numero: ca + 1, titulo: ba }; }), tabelas: l.nTab, avisos: l.avisos.slice(), conferencias: l.conf.slice(), naoAbrangidos: l.naoAbr.slice(), preliminar: C, faixa: F };
}
var g = { gerar: f, FAIXA: e };
a.WoodFrameMemorial = g;
if (typeof module !== "undefined" && module.exports) module.exports = g;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
