/* =====================================================================
 * elefamilias4.js (EleFamilias4) — O PADRÃO DE ENTRADA DE ENERGIA (28/12/2026).
 *
 * Pedido do Rogério: "Traga também o padrão elétrico, os modelos mais utilizados, tá tudo paramétrico, tá? O cabo vai sair dele, vai ter o terra,
 * vai ter tudo, as caixinhas."
 *
 * A forma vem do js/elefotopadrao.js (motor), pelo js/elefoto.js. Aqui ficam as medidas de cada tipo, os pontos de ligação, as propriedades e o preço.
 *
 * ⚠ DE ONDE SAI CADA COISA
 *   disjuntor, condutor, eletroduto, aterramento e hastes   a tabela que o cálculo dos circuitos já usa (js/eletabelas.js CEMIG.tabela1 e tabela2): UMA fonte só
 *   poste, pontalete, caixa, alturas                        ND-5.1, MAR/2026, tabelas 1 e 2 e desenhos 5 a 7, 13, 37, 39, 50, 66 e 67
 *   preço                                                   composições SINAPI 06/2026 "ENTRADA DE ENERGIA ELÉTRICA" (AF_12/2025), uma por fases × caixa × cabo
 * ⚠ SÓ A CONCESSIONÁRIA COM A NORMA NA MÃO. Outra concessionária tem outra caixa, outra altura e outra tabela: entra quando houver a norma dela.
 * ⚠ FAIXAS C4 A C6 FICAM FORA: pedem caixa e condutor que a composição não tem e que os desenhos lidos não cotam por inteiro.
 * ⚠ A COMPOSIÇÃO JÁ TRAZ a caixa de medição, o disjuntor, o cabo de entrada, o eletroduto com as curvas, a roldana, UMA haste com o grampo e a caixa dela, e
 *   o assentamento do poste. NÃO traz: o poste, a mureta, as outras hastes, a caixa de passagem da saída nem o alimentador até o quadro. Por isso as hastes a
 *   mais e a caixa da saída são serviços à parte, e quem põe a família da haste (js/elefamilias3.js) para a mesma haste paga duas vezes (`Hastes_no_modelo`).
 * ⚠ A SINAPI usa disjuntor de 50 A nessas composições; a ND-5.1 pede 63 A no mínimo. Fica escrito em `Preco_pendente`, sem somar valor inventado.
 * ⚠ OS PONTOS DE LIGAÇÃO repetem, em fórmula, a conta de EleFotoPadrao.lugares (a malha). tools/test-ele-padrao.js compara os dois em todos os tipos.
 *
 * ORIGEM: y = 0 no piso, a rua (lado da leitura) em +Z. Com poste, a origem é o eixo dele; na mureta sem poste, o meio dela; na parede, a FACE da parede.
 * Teste: node tools/test-ele-padrao.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  var RA = dep("FamiliasRA", "./familiasra.js"), FM = dep("FamiliasMob", "./familiasmob.js"), E3 = dep("EleFamilias3", "./elefamilias3.js"), T = dep("EleTabelas", "./eletabelas.js");
  var P = E3.util.P, F = E3.util.F, comuns = E3.util.comuns;
  function I(nome, tipoDado, formula, grupo, descricao) { var p = F(nome, tipoDado, formula, grupo, descricao); p.escopo = "instancia"; return p; }
  function con(id, nome, dn, x, y, z, dir, vis) { var o = E3.util.con(id, nome, x, y, z, dir, true, vis); o.dn = dn; return o; }
  function vir(n) { return String(n).replace(".", ","); }

  /* hid:geometria-inicio — medidas da ND-5.1 (MAR/2026) e das composições citadas */
  var ND = "CEMIG ND-5.1 (MAR/2026)";
  /* poste e pontalete (desenhos 66 e 67): [comprimento, engaste, base, topo (m), massa (kg)] */
  var POSTE = { PA1: [5, 1, 0.076, 0.076, 20], PA2: [5, 1, 0.102, 0.102, 27], PA4: [7, 1, 0.102, 0.102, 38], PA5: [7, 1, 0.102, 0.102, 85], PC1: [5, 1, 0.19, 0.12, 350], PC2: [7, 1, 0.19, 0.12, 430], PT1: [3, 0.5, 0.076, 0.076, 12] };
  /* faixa: caixa polifásica ou não, postes do mesmo lado e do lado oposto da rede (tabelas 1 e 2) */
  var FAIXA = { A1: { mono: true, aco: ["PA1", "PA4"] }, B1: { aco: ["PA1", "PA4"] }, C1: { aco: ["PA1", "PA4"] }, C2: { aco: ["PA1", "PA4"] }, C3: { aco: ["PA2", "PA5"] } };
  var LIGACAO = { 1: ["Monofásico", "MONOFÁSICA", "2 fios (fase e neutro)"], 2: ["Bifásico", "BIFÁSICA", "3 fios (duas fases e neutro)"], 3: ["Trifásico", "TRIFÁSICA", "4 fios (três fases e neutro)"] };
  var DUTO = { 32: 32.9, 40: 41.9 };   /* DN → Ø externo do eletroduto rígido roscável (ficha do fabricante em dados-fonte/eletrica/catalogo/eletrodutos.json) */
  /* caixa de medição: [nome, largura, profundidade, altura] — aço: desenho 37; policarbonato: desenho 39 */
  var CAIXA = { aco: { mono: ["CM-1, aço", 0.25, 0.16, 0.3], poli: ["CM-2, aço", 0.345, 0.21, 0.46] }, pc: { mono: ["CM-20, policarbonato", 0.26, 0.181, 0.42], poli: ["CM-21, policarbonato", 0.26, 0.184, 0.52] } };
  /* composições SINAPI: [aérea sobrepor, aérea embutir, subterrânea embutir] por fases e seção do cabo */
  var COD = { "1x16": ["101490", "101494", "101518"], "2x16": ["101498", "101502", "101526"], "3x16": ["101506", "101510", "101534"], "3x25": ["101507", "101511", "101535"], "3x35": ["101508", "101512", "101536"] };
  function descSinapi(via, nf, s) { return "ENTRADA DE ENERGIA ELÉTRICA, " + (via === 2 ? "SUBTERRÂNEA" : "AÉREA") + ", " + LIGACAO[nf][1] + ", COM CAIXA DE " + (via === 0 ? "SOBREPOR" : "EMBUTIR") + ", CABO DE " + s + " MM2 E DISJUNTOR DIN 50A (" + (via === 2 ? "NÃO INCLUSA MURETA DE ALVENARIA" : "NÃO INCLUSO O POSTE DE CONCRETO") + "). AF_12/2025"; }
  /* parede e pontalete não têm composição: o material que a SINAPI só publica como insumo entra como preço de material, provisório */
  var INSUMO = { caixa: { 1: ["101938"], 2: ["1062", 255.87], 3: ["1062", 255.87] }, disj: { 1: ["34688", 18.89], 2: ["34628", 84.27] }, nu10: ["862", 13.64] };
  var linhaND = {}; [T.CEMIG.tabela1, T.CEMIG.tabela2].forEach(function (tb) { tb.dados.forEach(function (l) { linhaND[l[0]] = { l: l, tb: tb }; }); });

  var MONT = {
    aco: { nome: "Poste de aço", texto: "Caixa presa no poste de aço galvanizado", cod: 0, poste: 0, caixa: "pc", via: 0 },
    conc: { nome: "Poste de concreto", texto: "Caixa presa no poste de concreto", cod: 0, poste: 1, caixa: "pc", via: 0 },
    mureta: { nome: "Mureta com poste", texto: "Caixa embutida na mureta, com poste no ramal aéreo", cod: 1, poste: 1, caixa: "aco", via: 1 },
    parede: { nome: "Parede da divisa", texto: "Caixa embutida na parede da divisa, com a roldana chumbada", cod: 2, poste: 2, caixa: "aco", via: -1 },
    pontalete: { nome: "Pontalete", texto: "Caixa embutida na parede, com pontalete de aço chumbado no alto", cod: 3, poste: 0, caixa: "aco", via: -1 },
    subt: { nome: "Mureta, ramal subterrâneo", texto: "Caixa embutida na mureta, com o ramal pelo chão e caixa no passeio", cod: 1, poste: 2, caixa: "aco", via: 2 }
  };
  function tipo(m, fx) {
    var M = MONT[m], f = FAIXA[fx], nd = linhaND[fx], l = nd.l, nf = l[4], dn = l[7], sec = l[6], cx = CAIXA[M.caixa][f.mono ? "mono" : "poli"], ant = POSTE.PT1, par = M.cod > 1, h = l[10];
    var pm = M.cod === 3 ? "PT1" : M.poste === 1 ? "PC1" : f.aco[0], po = M.cod === 3 ? "PT1" : M.poste === 1 ? "PC2" : f.aco[1], a = POSTE[pm], b = POSTE[po]; void ant;
    var v = {
      Montagem: M.texto, Cod_montagem: M.cod, Poste_cod: M.poste, Policarbonato: M.caixa === "pc", Caixa_medicao: cx[0], Caixa_largura: cx[1], Caixa_profundidade: cx[2], Caixa_altura: cx[3],
      Poste_tipo: M.poste === 2 ? "sem poste" : pm, Poste_tipo_oposto: M.poste === 2 ? "sem poste" : po, Poste_L: a[0], Poste_L_oposto: b[0], Poste_engaste: a[1], Poste_base: a[2], Poste_topo: a[3], Poste_base_oposto: b[2], Poste_massa: M.poste === 2 ? 0 : a[4], Poste_massa_oposto: M.poste === 2 ? 0 : b[4],
      Faixa: fx, Ligacao: LIGACAO[nf][0] + ", " + LIGACAO[nf][2], Fases: nf, Capacidade: (nd.tb === T.CEMIG.tabela1 ? "carga instalada até " + vir(l[2]) + " kW" : "demanda provável até " + vir(l[2]) + " kVA"), Disjuntor_A: l[5], Condutor_mm2: sec, Aterramento_mm2: l[9], Protecao_mm2: l[11], Hastes: h,
      Eletroduto_DN: dn, Eletroduto_ext_mm: DUTO[dn], Condutor_mm: T.DIAMETRO_CABO.mm[sec], Altura_roldana: M.cod === 3 ? 5.2 : 3.9, Com_caixa_passagem: !par, Mureta_largura: M.poste === 2 ? 0.8 : 1.1,
      Fonte: ND + ", " + nd.tb.item + ", faixa " + fx + "; caixa " + cx[0].split(",")[0]
    };
    var t = { id: m + "-" + fx.toLowerCase(), nome: M.nome + " · " + LIGACAO[nf][0].toLowerCase() + " " + l[5] + " A · " + sec + " mm² (" + fx + ")", valores: v, codigos: {} }, falta = [];
    if (M.via >= 0) {
      t.codigo = COD[nf + "x" + sec][M.via]; t.fonte = "SINAPI 06/2026 " + t.codigo + " — " + descSinapi(M.via, nf, sec); t.codigos.caixa_saida = "97882"; t.codigos.duto_50 = "97667"; t.codigos.duto_63 = "97668"; t.codigos.duto_90 = "97669"; t.codigos.duto_100 = "97670";   /* os mesmos do duto traçado (js/biminstsinapi.js) */
      if (h > 1) { t.codigos.haste_extra = "96986"; t.codigos.grampo_extra = "104749"; }
      falta.push("a composição traz disjuntor de 50 A e a norma pede " + l[5] + " A: conferir a diferença");
      if (M.via < 2) falta.push("fornecimento do poste (a composição só assenta)");
      if (M.cod === 1) falta.push("a mureta");
      if (M.via === 2) falta.push("a caixa do passeio com a tampa de ferro");
    } else {
      /* medidos um a um, com o código exato de cada serviço */
      t.codigos = { eletroduto: "91872", curva90: M.cod === 2 ? "91917" : "", luva: "91885", cabo: "91935", armacao: "101538", haste_toda: "96986", grampo_todo: "104749", caixa_terra: "98111" };
      if (nf === 3) t.codigos.disjuntor = "106020"; if (nf === 1) t.codigos.caixa_medicao = "101938";
      var sm = 0, ins = []; function mais(n, c, pr, q) { sm += Math.round(pr * q * 100) / 100; ins.push(n + " " + c); }
      if (nf > 1) mais("caixa de medição", INSUMO.caixa[nf][0], INSUMO.caixa[nf][1], 1); if (nf < 3) mais("disjuntor de 63 A", INSUMO.disj[nf][0], INSUMO.disj[nf][1], 1); mais("2,5 m de cabo nu de 10 mm²", INSUMO.nu10[0], INSUMO.nu10[1], 2.5);
      v.Preco_unitario = Math.round(sm * 100) / 100; v.Fonte_preco = "SINAPI MG 06/2026, insumos: " + ins.join(" + "); v.Data_preco = "06/2026"; v.Peca_catalogo = "ELE-PADRAO-" + t.id.toUpperCase(); v.Preco_provisorio = true; v.Motivo_preco = "só o material: " + ins.join(", ") + "; os outros serviços estão medidos à parte";
      falta.push(M.cod === 3 ? "o pontalete, o cabeçote e a cinta" : "a curva de 45° com bucha e o chumbador olhal");
    }
    v.Preco_pendente = "Fora do preço: " + falta.join("; ") + ".";
    return t;
  }
  var ORDEM = [["aco", ["A1", "B1", "C1", "C2", "C3"]], ["conc", ["A1", "B1", "C1", "C2", "C3"]], ["mureta", ["A1", "B1", "C1", "C2", "C3"]], ["subt", ["A1", "B1", "C1", "C2", "C3"]], ["parede", ["A1", "B1", "C1"]], ["pontalete", ["A1", "B1", "C1"]]], TIPOS = [];
  ORDEM.forEach(function (o) { o[1].forEach(function (f) { TIPOS.push(tipo(o[0], f)); }); });

  /* as contas dos pontos de ligação, as mesmas de EleFotoPadrao.lugares, em metros */
  var G = "Contas do desenho", S = "Saida_X", Y = "Saida_eixo";
  var padrao = E3.util.familia({
    id: "ele-padrao-entrada", nome: "Padrão de entrada de energia", ifc: "IFCELECTRICDISTRIBUTIONBOARD",
    descricao: "Entrada de energia completa, da rede até a saída para o quadro: poste (ou parede, mureta, pontalete), roldana, cabeçote, eletroduto, caixa de medição com o medidor e o disjuntor, caixa de passagem da saída, haste e caixa do aterramento. Monofásica, bifásica e trifásica, com ramal aéreo ou subterrâneo, nas medidas da norma da concessionária de Minas Gerais (ND-5.1). A saída tem ponto de ligação: puxe dela o eletroduto do alimentador até o quadro, que o comprimento passa a ser o do modelo. O medidor é da concessionária e só está desenhado.",
    parametros: [
      P("Montagem", "texto", "", "Construção", "Onde a caixa de medição e o ramal ficam"), P("Cod_montagem", "inteiro", 0, "Construção", "Código para o desenho: 0 no poste · 1 em mureta · 2 na parede da divisa · 3 com pontalete"),
      P("Poste_cod", "inteiro", 0, "Construção", "Código para o desenho: 0 aço · 1 concreto · 2 sem poste"),
      P("Lado_oposto_da_rede", "simnao", false, "Construção", "Rede do outro lado da rua (ou área rural): a roldana sobe para 5,90 m e o poste passa a 7 m", "instancia"),
      P("Curva_180", "simnao", false, "Construção", "Ponta do eletroduto com curva de 180° no lugar do cabeçote", "instancia"),
      P("Base_concretada", "simnao", true, "Construção", "A norma exige no bifásico e no trifásico", "instancia"),
      P("Com_aterramento", "simnao", true, "Construção", "Desenha a haste e a caixa de inspeção junto do padrão", "instancia"),
      P("Hastes_no_modelo", "simnao", false, "Construção", "Ligue se as outras hastes já estão no modelo como peças: elas deixam de ser contadas aqui", "instancia"),
      P("Com_caixa_passagem", "simnao", true, "Construção", "Caixa de passagem na saída para o quadro (concreto, 40 × 40 × 40 cm). Na parede e no pontalete a saída vai por dentro da parede", "instancia"),
      P("Com_tampas", "simnao", true, "Construção", "Desligado mostra as caixas do chão abertas, com os condutores e a haste (só o desenho: o preço não muda)", "instancia"),

      P("Faixa", "texto", "", "Elétrica", "Faixa de fornecimento da norma"), P("Ligacao", "texto", "", "Elétrica"), P("Fases", "inteiro", 1, "Elétrica"), P("Capacidade", "texto", "", "Elétrica", "Até onde a faixa atende"),
      P("Disjuntor_A", "numero", 63, "Elétrica", "Disjuntor da entrada (A), curva C ou D"), P("Condutor_mm2", "numero", 16, "Elétrica", "Cobre, fases e neutro (mm²)"), P("Protecao_mm2", "numero", 16, "Elétrica", "Condutor de proteção (mm²)"), P("Aterramento_mm2", "numero", 10, "Elétrica", "Cobre nu até a haste (mm²)"), P("Hastes", "inteiro", 1, "Elétrica", "Quantidade de hastes que a faixa pede"),
      P("Condutor_mm", "numero", 7, "Elétrica", "Diâmetro externo do condutor (mm), isolação 750 V"), P("Eletroduto_DN", "numero", 32, "Elétrica", "Eletroduto de PVC da entrada e da saída (mm)"), P("Eletroduto_ext_mm", "numero", 32.9, "Elétrica", "Diâmetro externo do eletroduto (mm)"),

      P("Poste_tipo", "texto", "", "Dimensões", "Tipo da norma, rede do mesmo lado"), P("Poste_tipo_oposto", "texto", "", "Dimensões", "Tipo da norma, rede do lado oposto"), P("Poste_L", "comprimento", 5, "Dimensões", "Comprimento, rede do mesmo lado"), P("Poste_L_oposto", "comprimento", 7, "Dimensões", "Comprimento, rede do lado oposto"),
      P("Poste_engaste", "comprimento", 1, "Dimensões", "Parte enterrada (ou chumbada)"), P("Poste_base", "comprimento", 0.076, "Dimensões", "Diâmetro, ou lado na base"), P("Poste_base_oposto", "comprimento", 0.102, "Dimensões"), P("Poste_topo", "comprimento", 0.076, "Dimensões", "Lado no topo do poste de concreto"),
      P("Altura_roldana", "comprimento", 3.9, "Dimensões", "Na parede e no pontalete: do piso à roldana (3,90 m no mínimo; 5,90 m com a rede do lado oposto). Com poste, a altura sai do comprimento dele", "instancia"),
      P("Altura_caixa", "comprimento", 1.5, "Dimensões", "Do piso ao topo da caixa de medição (1,50 m, com 10 cm de tolerância)", "instancia"),
      P("Policarbonato", "simnao", true, "Dimensões", "Caixa de policarbonato, com a tampa transparente; desligado, caixa de aço com visor"), P("Caixa_medicao", "texto", "", "Dimensões"), P("Caixa_largura", "comprimento", 0.26, "Dimensões"), P("Caixa_profundidade", "comprimento", 0.181, "Dimensões"), P("Caixa_altura", "comprimento", 0.42, "Dimensões"),
      P("Saliencia", "comprimento", 0.03, "Dimensões", "Quanto a caixa embutida sai da parede (3 cm, com 5 mm de tolerância). Para a caixa de sobrepor, ponha a profundidade dela", "instancia"),
      P("Mureta_largura", "comprimento", 1.1, "Dimensões", "", "instancia"), P("Mureta_altura", "comprimento", 2.1, "Dimensões", "A norma pede 2,10 m no mínimo", "instancia"), P("Mureta_espessura", "comprimento", 0.3, "Dimensões", "", "instancia"),

      P("Recuo", "comprimento", 0.7, "Conexões", "Do eixo do padrão ao centro da caixa de passagem", "instancia"), P("Profundidade_saida", "comprimento", 0.75, "Conexões", "Do piso ao eixo do eletroduto que segue para o quadro. A NBR 5410 (6.2.11.6.3) pede 0,70 m até o topo dele; 1,00 m onde passa veículo. Com a caixa de passagem, o duto sai dela a 0,37 m e desce em curva até aqui (0,37 = sai reto)", "instancia"),
      P("Saida_DN", "numero", 50, "Conexões", "DN do duto corrugado de PEAD que sai da caixa de passagem para o quadro (50, 63, 90 ou 100 mm)", "instancia"),
      P("Boca_fundos", "simnao", true, "Conexões", "Saída da caixa de passagem para dentro do terreno", "instancia"), P("Boca_direita", "simnao", false, "Conexões", "", "instancia"), P("Boca_esquerda", "simnao", false, "Conexões", "", "instancia"),
      P("Saida_sobe", "simnao", false, "Conexões", "Na parede e no pontalete: a saída para o quadro sobe em vez de descer", "instancia"), P("Saida_comprimento", "comprimento", 0.3, "Conexões", "Na parede e no pontalete: eletroduto da saída que já vem na peça", "instancia"),

      I("Poste_comprimento", "comprimento", "se(Cod_montagem = 3; Poste_L; se(Lado_oposto_da_rede; Poste_L_oposto; Poste_L))", G), I("Secao_base", "comprimento", "se(Lado_oposto_da_rede; Poste_base_oposto; Poste_base)", G), I("Secao_topo", "comprimento", "se(Poste_cod = 1; Poste_topo; Secao_base)", G),
      I("Roldana", "comprimento", "se(Cod_montagem > 1; se(Lado_oposto_da_rede; max(Altura_roldana; 5.9); Altura_roldana); Poste_comprimento - Poste_engaste - 0.1)", G, "Altura da roldana: o ponto de ancoragem do ramal"),
      I("Tem_poste", "inteiro", "se(Cod_montagem > 1; 0; se(Poste_cod > 1; 0; 1))", G), I("Aereo", "inteiro", "se(Cod_montagem > 1; 1; Tem_poste)", G), I("Raio_eletroduto", "comprimento", "Eletroduto_ext_mm/2000", G),
      I("Meia_piso", "comprimento", "(Secao_base + (Secao_topo - Secao_base)*Poste_engaste/Poste_comprimento)/2", G), I("Meia_caixa", "comprimento", "(Secao_base + (Secao_topo - Secao_base)*(Altura_caixa - Caixa_altura + Poste_engaste)/Poste_comprimento)/2", G), I("Meia_roldana", "comprimento", "(Secao_base + (Secao_topo - Secao_base)*(Poste_comprimento - 0.1)/Poste_comprimento)/2", G),
      I("Furo_x", "comprimento", "se(Policarbonato; 0.08; Caixa_largura/2 - se(Caixa_largura > 0.3; 0.05; 0.04))", G), I("Furo_z", "comprimento", "se(Policarbonato; 0.08; se(Caixa_largura > 0.3; 0.055; 0.06))", G),
      I("Frente_mureta", "comprimento", "se(Tem_poste; Meia_piso + 2*Raio_eletroduto + 0.024; Mureta_espessura/2)", G),
      I("Caixa_x", "comprimento", "se(Cod_montagem = 1; se(Tem_poste; Meia_piso + 0.09 + Caixa_largura/2; 0); 0)", G),
      I("Caixa_z", "comprimento", "se(Cod_montagem = 1; Frente_mureta - Caixa_profundidade + se(Policarbonato; 0.013; 0) + 0.004; se(Cod_montagem > 1; Saliencia - Caixa_profundidade; Meia_caixa + 0.008))", G),
      I(S, "comprimento", "Caixa_x + Furo_x", G), I("Saida_Z", "comprimento", "Caixa_z + Furo_z", G), I("Entrada_X", "comprimento", "Caixa_x - Furo_x", G), I("Prumada_Z", "comprimento", "se(Saida_Z > Raio_eletroduto + 0.004; Raio_eletroduto + 0.0015; Saida_Z)", G),
      I("Caixa_passagem", "inteiro", "se(Cod_montagem > 1; 0; se(Com_caixa_passagem; 1; 0))", G), 
      /* ⚠ A CAIXA TEM 40 CM DE FUNDO E A VALA PEDE 0,70 M (NBR 5410 6.2.11.6.3, medidos no topo do duto): o duto do cliente sai da caixa a 0,37 m e desce em S, na
         curva mínima do PEAD (8 × Ø externo, ficha do fabricante), até a profundidade da vala. Quem pede menos de 0,70 m recebe o que pediu, e a conferência acusa. */
      I("Saida_ext", "comprimento", "se(Caixa_passagem; se(Saida_DN = 50; 0.056; se(Saida_DN = 63; 0.0634; se(Saida_DN = 90; 0.0895; se(Saida_DN = 100; 0.1245; Saida_DN/1000)))); 2*Raio_eletroduto)", G, "Ø externo do duto da saída"),
      I(Y, "comprimento", "se(Profundidade_saida < 0.7; se(Caixa_passagem; max(0.37; Profundidade_saida); Profundidade_saida); max(Profundidade_saida; 0.702 + Saida_ext/2))", G, "Do piso ao eixo do eletroduto da saída"),
      I("Descida_altura", "comprimento", "se(Caixa_passagem; Saida_eixo - 0.37; 0)", G), I("Descida_raio", "comprimento", "8*Saida_ext", G, "Curva mínima do duto de PEAD"), I("Descida_cos", "numero", "max(0.70710678; 1 - Descida_altura/(2*Descida_raio))", G), I("Descida_sen", "numero", "raiz(1 - Descida_cos*Descida_cos)", G),
      I("Descida_reta", "comprimento", "max(0; Descida_altura - 2*Descida_raio*(1 - Descida_cos))", G), I("Descida_avanco", "comprimento", "2*Descida_raio*Descida_sen + Descida_reta", G, "Da face da caixa de passagem até o duto ficar na profundidade da vala"),
      I("Descida_comprimento", "comprimento", "2*Descida_raio*(Descida_sen + Descida_sen*Descida_sen*Descida_sen/6 + 0.075*Descida_sen*Descida_sen*Descida_sen*Descida_sen*Descida_sen + 0.0446*Descida_sen*Descida_sen*Descida_sen*Descida_sen*Descida_sen*Descida_sen*Descida_sen) + 1.41421356*Descida_reta", "Quantidades", "Duto da curva, por saída da caixa de passagem"),
      I("Descida_total", "comprimento", "Descida_comprimento*(se(Boca_fundos; 1; 0) + se(Boca_direita; 1; 0) + se(Boca_esquerda; 1; 0))", "Quantidades", "Duto das curvas de todas as saídas"),
      I("Saida_interna", "comprimento", "se(Cod_montagem > 1; Saida_comprimento; Altura_caixa - Caixa_altura + se(Caixa_passagem; 0.37; Saida_eixo) + Saida_Z + Recuo + se(Caixa_passagem; 0.23 + Descida_comprimento; 0))", "Quantidades", "Da caixa de medição ao ponto de ligação da saída, por dentro do padrão: entra no comprimento do alimentador"),
      I("Hastes_extras", "inteiro", "se(Hastes_no_modelo; 0; Hastes - 1)", "Quantidades", "A primeira haste está na composição da entrada"),
      I("Prumada", "comprimento", "Roldana - 0.25 - Altura_caixa", "Quantidades", "Eletroduto da caixa de medição até a ponta"),
      I("Cabo_por_fio", "comprimento", "Prumada + 0.6 + se(Fases > 1; 1.2; 0.8)", "Quantidades", "Prumada + 0,60 m fora do cabeçote + 0,80 ou 1,20 m dentro da caixa (item 7.2.2.2.4 da norma)"),

      I("Poste_massa_kg", "numero", "se(Lado_oposto_da_rede; Poste_massa_oposto; Poste_massa)", "Propriedades físicas", "Massa do poste ou do pontalete na norma (aproximada)"), P("Poste_massa", "numero", 0, "Propriedades físicas"), P("Poste_massa_oposto", "numero", 0, "Propriedades físicas"),
      P("Material_poste", "texto", "Aço carbono zincado por imersão a quente; concreto armado no poste de concreto", "Propriedades físicas"), P("Norma", "texto", ND + "; ABNT NBR 5410 (instalações elétricas de baixa tensão)", "Propriedades físicas"),
      P("Preco_pendente", "texto", "", "Catálogo e preço", "O que o preço deste tipo não traz")
    ].concat(comuns(P("Peso_kg", "numero", 0, "Propriedades físicas", "0 = o conjunto não tem peso publicado; a massa do poste está em Poste_massa_kg"),
      "Posição do visor e da janela na caixa de aço, medidor, folga da mureta e tampa de ferro do passeio: proporção do desenho da norma, sem cota escrita. Acabamento da caixa de aço: a norma lida não diz a cor").filter(function (p) { return p.nome !== "Altura_montagem"; })),
    tipos: TIPOS,
    solidos: [{ id: "padrao", nome: "Padrão de entrada", forma: "gerada", gerador: "ele_padrao_entrada", x: "0", y: "0", z: "0", material: "aço galvanizado",
      p: { mt: "Cod_montagem", pt: "Poste_cod", pl: "Poste_comprimento", pe: "Poste_engaste", pa: "Secao_base", pb: "Secao_topo", bc: "se(Base_concretada; 1; 0)", hr: "Roldana", xm: "se(Policarbonato; 1; 0)", xl: "Caixa_largura", xp: "Caixa_profundidade", xh: "Caixa_altura", yt: "Altura_caixa", sl: "Saliencia",
        ml: "Mureta_largura", mh: "Mureta_altura", me: "Mureta_espessura", nf: "Fases", rf: "Condutor_mm/2000", dn: "Eletroduto_ext_mm", tc: "se(Curva_180; 1; 0)", rc: "Recuo", cp: "Caixa_passagem", ccx: "0.4", cch: "0.4", cpa: "0.03", cte: "0.07", cbr: "0.1", cfb: "0.12", cyb: "0.1", cdn: "Saida_DN",
        f0: "se(Boca_direita; 1; 0)", f1: "se(Boca_esquerda; 1; 0)", f3: "se(Boca_fundos; 1; 0)", ab: "se(Com_tampas; 0; 1)", ps: "Saida_eixo", sd: "se(Saida_sobe; 1; 0)", sc: "Saida_comprimento", at: "se(Com_aterramento; 1; 0)", hd: "17.3", hl: "3", ad: "0.3", ah: "0.4" },
      env: { x: "Caixa_x/2", y: "0", z: "0", dx: "Caixa_largura + Caixa_x", dy: "se(Aereo; Roldana + 0.1; Mureta_altura)", dz: "0.3" } }],
    conectores: [
      con("saida_fundos", "Saída para o quadro, fundos", "Saida_DN", S, "0 - " + Y, "0 - Recuo - 0.23 - Descida_avanco", { x: 0, y: 0, z: -1 }, "se(Caixa_passagem e Boca_fundos; 1; 0)"),
      con("saida_direita", "Saída para o quadro, direita", "Saida_DN", S + " + 0.23 + Descida_avanco", "0 - " + Y, "0 - Recuo", { x: 1, y: 0, z: 0 }, "se(Caixa_passagem e Boca_direita; 1; 0)"),
      con("saida_esquerda", "Saída para o quadro, esquerda", "Saida_DN", S + " - 0.23 - Descida_avanco", "0 - " + Y, "0 - Recuo", { x: -1, y: 0, z: 0 }, "se(Caixa_passagem e Boca_esquerda; 1; 0)"),
      con("saida_duto", "Saída para o quadro", "Eletroduto_DN", S, "0 - " + Y, "0 - Recuo", { x: 0, y: 0, z: -1 }, "se(Cod_montagem < 2 e Caixa_passagem = 0; 1; 0)"),
      con("saida_desce", "Saída para o quadro, pela parede", "Eletroduto_DN", S, "Altura_caixa - Caixa_altura - Saida_comprimento", "Saida_Z", { x: 0, y: -1, z: 0 }, "se(Cod_montagem > 1 e Saida_sobe = 0; 1; 0)"),
      con("saida_sobe", "Saída para o quadro, pela parede", "Eletroduto_DN", S, "Altura_caixa + Saida_comprimento", "Saida_Z", { x: 0, y: 1, z: 0 }, "se(Cod_montagem > 1 e Saida_sobe; 1; 0)"),
      con("rede", "Ramal da rede da concessionária", "Eletroduto_DN", "se(Cod_montagem = 2; Entrada_X - 0.3; se(Cod_montagem = 3; Entrada_X + min(Meia_piso*0.35; 0.028); se(Tem_poste; 0; Entrada_X)))",
        "se(Aereo; Roldana; Raio_eletroduto - 0.255)", "se(Cod_montagem = 2; 0.113; se(Cod_montagem = 3; Prumada_Z - Raio_eletroduto + 0.1145; se(Tem_poste; Meia_roldana + 0.116; Frente_mureta + 0.69)))", { x: 0, y: 0, z: 1 }),
      con("terra", "Malha de aterramento", "20", "se(Cod_montagem > 1; 0 - 0.33; se(Tem_poste; 0 - Meia_piso - 0.33; 0 - Mureta_largura/2 - 0.26)) - 0.153", "0 - 0.2", "se(Cod_montagem > 1; 0.24; se(Tem_poste; Saida_Z; Frente_mureta + 0.16))", { x: -1, y: 0, z: 0 }, "se(Com_aterramento; 1; 0)")
    ],
    servicos: [
      { id: "duto_50", descricao: "Duto corrugado de PEAD DN 50, curva da caixa de passagem até a vala", unidade: "m", quantidade: "se(Saida_DN = 50; Descida_total; 0)" }, { id: "duto_63", descricao: "Duto corrugado de PEAD DN 63, curva da caixa de passagem até a vala", unidade: "m", quantidade: "se(Saida_DN = 63; Descida_total; 0)" },
      { id: "duto_90", descricao: "Duto corrugado de PEAD DN 90, curva da caixa de passagem até a vala", unidade: "m", quantidade: "se(Saida_DN = 90; Descida_total; 0)" }, { id: "duto_100", descricao: "Duto corrugado de PEAD DN 100, curva da caixa de passagem até a vala", unidade: "m", quantidade: "se(Saida_DN = 100; Descida_total; 0)" },
      { id: "caixa_saida", descricao: "Caixa de passagem da saída para o quadro", unidade: "un", quantidade: "Caixa_passagem" },
      { id: "haste_extra", descricao: "Hastes de aterramento além da que está na composição", unidade: "un", quantidade: "Hastes_extras" }, { id: "grampo_extra", descricao: "Grampos das hastes a mais", unidade: "un", quantidade: "Hastes_extras" },
      { id: "poste", descricao: "Fornecimento do poste ou do pontalete", unidade: "un", quantidade: "se(Cod_montagem = 2; 0; se(Poste_cod > 1; 0; 1))" },
      { id: "mureta", descricao: "Mureta de alvenaria (face da frente)", unidade: "m2", quantidade: "se(Cod_montagem = 1; Mureta_largura*Mureta_altura; 0)" },
      { id: "caixa_passeio", descricao: "Caixa de inspeção do passeio, com aro e tampa de ferro fundido", unidade: "un", quantidade: "se(Aereo; 0; 1)" },
      { id: "caixa_medicao", descricao: "Caixa de medição embutida", unidade: "un", quantidade: "1" }, { id: "disjuntor", descricao: "Disjuntor da entrada", unidade: "un", quantidade: "1" },
      { id: "eletroduto", descricao: "Eletroduto da entrada e da saída, na parede", unidade: "m", quantidade: "Prumada + Saida_comprimento" }, { id: "curva90", descricao: "Curva de 90° da ponta do eletroduto", unidade: "un", quantidade: "1" }, { id: "luva", descricao: "Luva do eletroduto (barra de 3 m)", unidade: "un", quantidade: "max(1; arred((Prumada + Saida_comprimento)/3; 0))" },
      { id: "cabo", descricao: "Condutores da entrada, da ponta do eletroduto ao disjuntor", unidade: "m", quantidade: "(Fases + 1)*Cabo_por_fio" }, { id: "armacao", descricao: "Armação secundária com o isolador roldana", unidade: "un", quantidade: "1" },
      { id: "haste_toda", descricao: "Hastes de aterramento", unidade: "un", quantidade: "se(Hastes_no_modelo; 1; Hastes)" }, { id: "grampo_todo", descricao: "Grampos das hastes", unidade: "un", quantidade: "se(Hastes_no_modelo; 1; Hastes)" }, { id: "caixa_terra", descricao: "Caixa de inspeção do aterramento", unidade: "un", quantidade: "1" }
    ]
  });
  padrao.categoria = "equipamento_eletrico";
  /* hid:geometria-fim */

  var LISTA = [padrao];
  var COR_MINI = { "porcelana do isolador": "#7a3f28", "pvc preto do eletroduto": "#2b2c2e", "pead preto do duto": "#31353d", "aço pintado da caixa": "#b9bcbc", "policarbonato cinza da caixa": "#8d9297", "policarbonato transparente": "#d5dfe6", "vidro do visor": "#a9bcc6", "plástico claro do medidor": "#dcdbd5", "alumínio natural da peça": "#c3c6c9", "aço galvanizado": "#a9adb1", "aço galvanizado estampado": "#b7bbbf" };
  if (FM && FM.CORES) Object.keys(COR_MINI).forEach(function (k) { if (!FM.CORES[k]) FM.CORES[k] = COR_MINI[k]; });
  if (RA && RA.registrar) RA.registrar(LISTA);

  var EleFamilias4 = { VERSAO: 1, familias: LISTA, ids: LISTA.map(function (f) { return f.id; }), ID: "ele-padrao-entrada", COMPOSICOES: COD, descSinapi: descSinapi };
  global.EleFamilias4 = EleFamilias4;
  if (typeof module !== "undefined" && module.exports) module.exports = EleFamilias4;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
