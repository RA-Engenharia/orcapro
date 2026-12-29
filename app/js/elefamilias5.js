/* =====================================================================
 * elefamilias5.js (EleFamilias5) — TERMINAIS, ANILHA, ETIQUETAS, ABRAÇADEIRAS, BLOCO DE DISTRIBUIÇÃO E BARRA DE NEUTRO, peças avulsas (29/12/2026).
 *
 * Pedido 255 do Rogério: os terminais que se põem no fio antes de ligar no dispositivo e a identificação do circuito, modelados e com parâmetro.
 * A forma vem do js/elefototerminal.js (motor), pelo js/elefoto.js; a barra de neutro usa a malha do js/elefotoquadro.js.
 *
 * ⚠ TERMINAL TUBULAR E ANILHA LEEM o js/eleterminais.js na hora de montar os tipos: a mesma medida do quadro montado, sem tabela repetida.
 * ⚠ PREÇO: só onde a SINAPI publica o insumo (olhal de compressão e três abraçadeiras). O resto sai com a quantidade e Preco_pendente.
 * ⚠ O olhal de compressão já vem DENTRO das composições SINAPI de disjuntor, DR e DPS: a descrição avisa, para não contar em dobro.
 *
 * Teste: node tools/test-ele-terminais.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  var RA = dep("FamiliasRA", "./familiasra.js"), FM = dep("FamiliasMob", "./familiasmob.js"), E3 = dep("EleFamilias3", "./elefamilias3.js"),
    T = dep("EleTerminais", "./eleterminais.js"), FI = dep("EleFiacao3D", "./elefiacao3d.js");
  var P = E3.util.P, comuns = E3.util.comuns, familia = E3.util.familia, soMaterial = E3.util.soMaterial;

  function vir(n) { return String(n).replace(".", ","); }
  function pid(n) { return String(n).replace(/[.,\/ ]/g, "_").toLowerCase(); }
  function inst(nome, tipoDado, valor, grupo, descricao, opcoes) { var o = P(nome, tipoDado, valor, grupo, descricao, "instancia"); if (opcoes) o.opcoes = opcoes; return o; }
  /* os parâmetros comuns, sem falar em tampa (estas peças não têm) */
  function base(peso, cota, pendente) {
    var l = comuns(peso, cota);
    l.forEach(function (p) { if (p.nome === "Altura_montagem") p.descricao = "Altura em que a peça fica, a partir do nível do piso"; if (p.nome === "Nivel_fonte") p.valor = "primaria-lida"; });
    return l.concat([P("Preco_pendente", "texto", pendente || "", "Catálogo e preço", "Por que a peça sai sem preço")]);
  }
  function pesoZero() { return P("Peso_kg", "numero", 0, "Propriedades físicas", "0 = a ficha lida não traz o peso"); }
  var NBR_CONEXAO = "ABNT NBR 5410, 6.2.8 (conexões: continuidade durável, escolha pela seção, crimpagem com ferramenta adequada)",
    NBR_IDENT = "ABNT NBR 5410, 6.1.5.2 (linhas identificáveis) e 6.5.4.9 (correspondência entre componente e circuito, legível e indelével)";
  function norma(t) { return P("Norma", "texto", t, "Propriedades físicas"); }
  function solido(o) { return { id: "peca", nome: o.nome, forma: "gerada", gerador: o.gerador, x: "0", y: "Altura_montagem", z: "0", material: o.material, p: o.p, env: { x: "0", y: "0", z: "0", dx: o.dx, dy: o.dy, dz: o.dz } }; }
  var CONDUTORES = ["fase", "neutro", "terra", "retorno"];
  function condutor() { return inst("Condutor", "texto", "fase", "Elétrica", "Cor da capa do cabo: fase vermelho, neutro azul-claro, terra verde, retorno preto (a NBR 5410, 6.1.5.3, fixa a do neutro e a do terra)", CONDUTORES); }

  /* ------------------------------------------------------------------ o Ø do cabo isolado por seção, do mesmo lugar que a fiação 3D usa */
  var SECOES = Object.keys(T.SIMPLES).map(Number).sort(function (a, b) { return a - b; });
  function dCabo(sec) { return Math.round(FI.diametroCabo(sec).mm * 100) / 100; }
  function formulaCabo(nomeSec) { var f = String(dCabo(SECOES[SECOES.length - 1])), i; for (i = SECOES.length - 2; i >= 0; i--) f = "se(" + nomeSec + " <= " + SECOES[i] + "; " + dCabo(SECOES[i]) + "; " + f + ")"; return f; }

  /* hid:geometria-inicio — medidas das fichas citadas em cada tipo (mm); o que é proporção da foto está no Cotas_a_conferir de cada família */
  /* ------------------------------------------------------------------ 1 e 2. TERMINAL TUBULAR */
  var FONTE_TUB = "Crimper, catálogo 2025, p. 15 (comprimento, tubo e código); Ø do tubo e da luva: Enel PM-Br 770.01.1, ABB/T&B (DIN 46228-4) e Arvi 2024",
    FONTE_DUP = "Crimper, catálogo 2025, p. 16 (comprimento, tubo e código); Ø do tubo e luva oval: American Electrical",
    SEM_INSUMO = "a SINAPI não tem insumo nem composição de terminal tubular: cotar";
  function camposTub(t, fonte) { return { Secao: t.secao, Comprimento_mm: t.L, Tubo_mm: t.tubo, Diam_tubo_mm: t.d, Material_luva: t.material, Cor_luva: t.cor, Peca_catalogo: t.codigo, Diam_cabo_mm: dCabo(t.secao), Fonte: fonte }; }
  function paramsTub(extra) {
    return [P("Secao", "numero", 2.5, "Elétrica", "Seção do condutor (mm²)"), P("Comprimento_mm", "numero", 14, "Dimensões", "Comprimento total (mm)"), P("Tubo_mm", "numero", 8, "Dimensões", "Comprimento da ponta metálica que entra no borne (mm)"),
      P("Diam_tubo_mm", "numero", 2.6, "Dimensões", "Diâmetro externo do tubo (mm)")].concat(extra).concat([
      P("Cor_luva", "texto", "azul", "Elétrica", "Cor da luva pela seção (DIN 46228-4)"), P("Material_luva", "texto", "terminal azul", "Propriedades físicas"),
      P("Diam_cabo_mm", "numero", 3.4, "Dimensões", "Diâmetro externo do cabo isolado 750 V dessa seção (mm)"),
      inst("Com_cabo", "simnao", false, "Construção", "Mostra 40 mm de cabo entrando no terminal"), condutor(), norma(NBR_CONEXAO)]);
  }
  var tubular = familia({
    id: "ele-terminal-tubular", nome: "Terminal tubular (ilhós) para cabo flexível", ifc: "IFCCABLEFITTING",
    descricao: "Terminal tubular de cobre estanhado com luva isolante na cor da seção (DIN 46228-4), para a ponta do cabo flexível antes de prender no borne do disjuntor, do DR ou do DPS. Um tipo por seção, de 0,5 a 50 mm², no comprimento curto.",
    parametros: paramsTub([P("Diam_luva_mm", "numero", 4.2, "Dimensões", "Diâmetro externo da luva (mm)")]).concat(base(pesoZero(), "Espessura da parede do tubo e conicidade da luva: proporção da foto", SEM_INSUMO)),
    tipos: Object.keys(T.SIMPLES).map(Number).sort(function (a, b) { return a - b; }).map(function (s) {
      var t = T.tubular(s), v = camposTub(t, FONTE_TUB); v.Diam_luva_mm = t.D;
      return { id: "s" + pid(s), nome: vir(s) + " mm² (luva " + t.cor + ", " + t.codigo + ")", valores: v };
    }),
    solidos: [solido({ nome: "Terminal tubular", gerador: "ele_term_tubular", material: "Material_luva", p: { sec: "Secao", L: "Comprimento_mm", tubo: "Tubo_mm", d: "Diam_tubo_mm", D: "Diam_luva_mm", cab: "se(Com_cabo; 1; 0)", dc: "Diam_cabo_mm", cond: "@Condutor" },
      dx: "Comprimento_mm/1000", dy: "Diam_luva_mm/1000", dz: "Diam_luva_mm/1000" })]
  });
  var duplo = familia({
    id: "ele-terminal-tubular-duplo", nome: "Terminal tubular duplo (dois cabos no mesmo borne)", ifc: "IFCCABLEFITTING",
    descricao: "Terminal tubular duplo, com luva oval para dois cabos da mesma seção e um só tubo no borne. Um tipo por seção, de 2 × 1,5 a 2 × 16 mm².",
    parametros: paramsTub([P("Luva_menor_mm", "numero", 4, "Dimensões", "Luva oval: largura menor (mm)"), P("Luva_maior_mm", "numero", 7.5, "Dimensões", "Luva oval: largura maior (mm)")]).concat(base(pesoZero(), "Espessura da parede e formato do oval: proporção da foto", SEM_INSUMO)),
    tipos: Object.keys(T.DUPLO).map(Number).sort(function (a, b) { return a - b; }).map(function (s) {
      var t = T.duplo(s), v = camposTub(t, FONTE_DUP); v.Luva_menor_mm = t.a; v.Luva_maior_mm = t.b;
      return { id: "d" + pid(s), nome: "2 × " + vir(s) + " mm² (luva " + t.cor + ", " + t.codigo + ")", valores: v };
    }),
    solidos: [solido({ nome: "Terminal tubular duplo", gerador: "ele_term_duplo", material: "Material_luva", p: { sec: "Secao", L: "Comprimento_mm", tubo: "Tubo_mm", d: "Diam_tubo_mm", a: "Luva_menor_mm", b: "Luva_maior_mm", cab: "se(Com_cabo; 1; 0)", dc: "Diam_cabo_mm", cond: "@Condutor" },
      dx: "Comprimento_mm/1000", dy: "Luva_menor_mm/1000", dz: "Luva_maior_mm/1000" })]
  });

  /* ------------------------------------------------------------------ 3. OLHAL DE COBRE DE COMPRESSÃO */
  /* [código Crimper, seção (texto), parafuso, L, W, furo, Ø int. do barril, Ø ext., insumo SINAPI, preço] */
  var AT = [["AT7201", "2,5", "M5", 21, 9, 5.4, 2.4, 4, "1570", 1.32], ["AT7210", "4", "M5", 27, 10, 5.4, 3.6, 5.6, "1571", 1.71], ["AT7211", "6", "M6", 29, 13, 7, 3.6, 5.6, "1573", 2.04],
    ["AT7217", "10", "M6", 29, 10, 7, 5, 7, "1574", 2.21], ["AT7218", "10", "M8", 32, 14, 9, 5, 7], ["AT7223", "16", "M6", 37, 11, 7, 6, 8, "1575", 2.62], ["AT7224", "16", "M8", 37, 14, 9, 6, 8],
    ["AT7228", "25", "M6", 40, 13, 7, 6.8, 8.8], ["AT7229", "25", "M8", 40, 13, 9, 6.8, 8.8, "1576", 3.63], ["AT7233", "35", "M6", 42, 15, 7, 8, 10], ["AT7234", "35", "M8", 42, 15, 9, 8, 10, "1577", 4.09],
    ["AT7246", "50", "M8", 49, 19, 9, 10, 13, "1578", 7.09]];
  var AVISO_DOBRO = "ATENÇÃO: as composições SINAPI de disjuntor, DR e DPS já trazem o terminal de compressão. Se o orçamento usar essas composições, não some este terminal de novo.";
  var olhal = familia({
    id: "ele-terminal-olhal", nome: "Terminal olhal de compressão (cobre estanhado)", ifc: "IFCCABLEFITTING",
    descricao: "Terminal de cobre estanhado a compressão, um furo e uma compressão, para parafuso de fixação. Um tipo por seção e parafuso. " + AVISO_DOBRO,
    parametros: [P("Secao_cabo", "texto", "2,5", "Elétrica", "Seção do cabo (mm²)"), P("Parafuso", "texto", "M5", "Elétrica", "Parafuso de fixação"), P("Comprimento_mm", "numero", 21, "Dimensões", "Comprimento total (mm)"), P("Largura_mm", "numero", 9, "Dimensões", "Largura da língua (mm)"),
      P("Furo_mm", "numero", 5.4, "Dimensões", "Diâmetro do furo (mm)"), P("Barril_int_mm", "numero", 2.4, "Dimensões", "Diâmetro interno do barril (mm)"), P("Barril_ext_mm", "numero", 4, "Dimensões", "Diâmetro externo do barril (mm)"), norma(NBR_CONEXAO)]
      .concat(base(pesoZero(), "Comprimento do barril, pescoço e espessura da língua: proporção da foto (a ficha cota comprimento, largura, furo e os diâmetros do barril)")),
    tipos: AT.map(function (a) {
      var v = { Secao_cabo: a[1], Parafuso: a[2], Comprimento_mm: a[3], Largura_mm: a[4], Furo_mm: a[5], Barril_int_mm: a[6], Barril_ext_mm: a[7], Peca_catalogo: a[0], Fonte: "Crimper, catálogo 2025, p. 18, " + a[0] };
      if (a[8]) { soMaterial(v, a[8], a[9], a[0]); } else v.Preco_pendente = "a SINAPI não tem insumo de " + a[1] + " mm² para parafuso " + a[2] + ": cotar";
      return { id: a[0].toLowerCase(), nome: a[1] + " mm², parafuso " + a[2] + " (" + a[0] + ")", valores: v };
    }),
    solidos: [solido({ nome: "Terminal olhal", gerador: "ele_term_olhal", material: "cobre estanhado", p: { L: "Comprimento_mm", W: "Largura_mm", F: "Furo_mm", De: "Barril_ext_mm", Di: "Barril_int_mm" },
      dx: "Comprimento_mm/1000", dy: "Barril_ext_mm/1000", dz: "Largura_mm/1000" })]
  });

  /* ------------------------------------------------------------------ PRÉ-ISOLADOS: anel, forquilha e pino */
  /* o que a ficha não traz (Ø da luva, espessura da língua, Ø do pino) por faixa de cabo: proporção da foto */
  var FAIXA = { "0,25 a 1,6": ["vermelho", 4, 0.8, 1.9], "1,3 a 2,6": ["azul", 4.6, 0.8, 2.3], "2,7 a 6,6": ["amarelo", 6.5, 1, 2.8], "10": ["vermelho", 8.2, 1.2, 4.5], "16": ["azul", 9.8, 1.4, 0], "25": ["amarelo", 12, 1.6, 0], "35": ["vermelho", 13.5, 1.8, 0], "50": ["vermelho", 15.5, 2, 0] };
  var FURO = { M3: 3.2, M4: 4.3, M5: 5.3, M6: 6.4, M8: 8.4 };
  function preIsolado(o) {
    return familia({
      id: o.id, nome: o.nome, ifc: "IFCCABLEFITTING", descricao: o.descricao,
      parametros: [P("Secao_cabo", "texto", "1,3 a 2,6", "Elétrica", "Faixa de seção do cabo (mm²)"), P("Comprimento_mm", "numero", 19.9, "Dimensões", "Comprimento total (mm)"), P("Cor_luva", "texto", "azul", "Elétrica", "Cor da luva, pela ficha"),
        P("Material_luva", "texto", "terminal azul", "Propriedades físicas"), P("Diam_luva_mm", "numero", 4.6, "Dimensões", "Diâmetro externo da luva (mm)"), norma(NBR_CONEXAO)].concat(o.params).concat(base(pesoZero(), o.cotas, "a SINAPI não tem insumo de terminal pré-isolado: cotar")),
      tipos: o.tipos,
      solidos: [solido({ nome: o.nome, gerador: o.gerador, material: "Material_luva", p: o.p, dx: "Comprimento_mm/1000", dy: "Diam_luva_mm/1000", dz: o.dz })]
    });
  }
  function valPre(faixa, L, codigo, pagina) { var f = FAIXA[faixa]; return { Secao_cabo: faixa, Comprimento_mm: L, Cor_luva: f[0], Material_luva: "terminal " + f[0], Diam_luva_mm: f[1], Peca_catalogo: codigo, Fonte: "Crimper, catálogo 2025, p. " + pagina + ", " + codigo }; }
  var LP = ["Parafuso", "Largura_mm", "Furo_mm", "Espessura_mm"];
  function paramsLingua(rotFuro) { return [P("Parafuso", "texto", "M5", "Elétrica", "Parafuso de fixação"), P("Largura_mm", "numero", 7.9, "Dimensões", "Largura da língua (mm)"), P("Furo_mm", "numero", 5.3, "Dimensões", rotFuro), P("Espessura_mm", "numero", 0.8, "Dimensões", "Espessura da língua (mm)")]; }
  function tipoLingua(faixa, a, pagina) { var v = valPre(faixa, a[3], a[0], pagina); v[LP[0]] = a[1]; v[LP[1]] = a[2]; v[LP[2]] = FURO[a[1]]; v[LP[3]] = FAIXA[faixa][2]; return { id: a[0].toLowerCase().replace(/-/g, "_"), nome: faixa + " mm², parafuso " + a[1] + " (" + a[0] + ")", valores: v }; }

  /* [código, parafuso, W, L] */
  var AN = { "0,25 a 1,6": [["AN2419-C", "M4", 7.9, 20.2], ["AN2420-C", "M5", 7.9, 20.2]], "2,7 a 6,6": [["AN2449", "M4", 9.45, 26.4], ["AN2451", "M6", 13.2, 32.5]],
    "10": [["AN3200", "M4", 9.7, 31.5], ["AN3202", "M5", 9.7, 31.5], ["AN3204", "M6", 9.7, 31.5], ["AN3206", "M8", 15.1, 38]], "16": [["AN3212", "M5", 12, 38.5], ["AN3213", "M6", 12, 38.5], ["AN3214", "M8", 16.1, 41]],
    "25": [["AN3223", "M6", 14.4, 42], ["AN3224", "M8", 16.9, 43]], "35": [["AN3233", "M6", 15.4, 48], ["AN3235", "M8", 17.9, 49]], "50": [["AN3243", "M8", 22.6, 64]] };
  var FR = { "0,25 a 1,6": [["FR2462-C", "M3", 6.4, 19.9], ["FR2464-C", "M4", 6.4, 19.9], ["FR2466-C", "M5", 7.9, 19.9]], "1,3 a 2,6": [["FR2477-C", "M3", 6.4, 19.9], ["FR2479-C", "M4", 6.4, 19.9], ["FR2481-C", "M5", 7.9, 19.9]],
    "2,7 a 6,6": [["FR2492", "M4", 7.9, 26.7], ["FR2493", "M5", 7.9, 26.7], ["FR2496", "M6", 12.9, 32.5]], "10": [["FR2504", "M5", 13, 34.5], ["FR2505", "M6", 13, 34.5]] };
  function tiposDe(tab, pagina) { var o = []; ["0,25 a 1,6", "1,3 a 2,6", "2,7 a 6,6", "10", "16", "25", "35", "50"].forEach(function (f) { (tab[f] || []).forEach(function (a) { o.push(tipoLingua(f, a, pagina)); }); }); return o; }
  var anel = preIsolado({
    id: "ele-terminal-anel", nome: "Terminal olhal pré-isolado (anel)", gerador: "ele_term_anel",
    descricao: "Terminal pré-isolado em anel, para cabo flexível preso por parafuso. A cor da luva é a da tabela do fabricante para cada faixa de seção.",
    params: paramsLingua("Diâmetro do furo (mm)"), cotas: "Diâmetro e comprimento da luva, espessura da língua e folga do furo: proporção da foto (a ficha dá parafuso, largura e comprimento total)",
    tipos: tiposDe(AN, 4), p: { L: "Comprimento_mm", W: "Largura_mm", dp: "Furo_mm", D: "Diam_luva_mm", th: "Espessura_mm" }, dz: "max(Largura_mm; Diam_luva_mm)/1000"
  });
  var forquilha = preIsolado({
    id: "ele-terminal-forquilha", nome: "Terminal forquilha pré-isolado", gerador: "ele_term_forquilha",
    descricao: "Terminal pré-isolado em forquilha: entra no parafuso sem soltá-lo por inteiro.",
    params: paramsLingua("Vão da forquilha (mm)"), cotas: "Diâmetro e comprimento da luva, vão, espessura da língua: proporção da foto (a ficha dá parafuso, largura e comprimento total)",
    tipos: tiposDe(FR, 5), p: { L: "Comprimento_mm", W: "Largura_mm", dp: "Furo_mm", D: "Diam_luva_mm", th: "Espessura_mm" }, dz: "max(Largura_mm; Diam_luva_mm)/1000"
  });
  /* [código, faixa, L, pino (mm), o pino veio da ficha] */
  var PI_ = [["PI2685", "0,25 a 1,6", 22.3, 10.2, 1], ["PI2686", "0,25 a 1,6", 19.2, 8, 1], ["PI2687", "1,3 a 2,6", 22.3, 10.2, 0], ["PI2688", "1,3 a 2,6", 19.2, 8, 0], ["PI2689", "2,7 a 6,6", 26.9, 10.2, 1], ["PI2701", "10", 28.9, 10.9, 1]];
  var pino = preIsolado({
    id: "ele-terminal-pino", nome: "Terminal pino pré-isolado", gerador: "ele_term_pino",
    descricao: "Terminal pré-isolado em pino, para borne de aperto por gaiola ou parafuso.",
    params: [P("Pino_mm", "numero", 10.2, "Dimensões", "Comprimento do pino (mm)"), P("Diam_pino_mm", "numero", 1.9, "Dimensões", "Diâmetro do pino (mm)")],
    cotas: "Diâmetro do pino, diâmetro da luva e, nos códigos PI2687 e PI2688, o comprimento do pino: proporção (a ficha não traz)",
    tipos: PI_.map(function (a) { var v = valPre(a[1], a[2], a[0], 8); v.Pino_mm = a[3]; v.Diam_pino_mm = FAIXA[a[1]][3]; if (!a[4]) v.Cotas_a_conferir = "comprimento do pino (a ficha não traz o X deste código), diâmetro do pino e da luva: proporção"; return { id: a[0].toLowerCase(), nome: a[1] + " mm², comprimento " + vir(a[2]) + " mm (" + a[0] + ")", valores: v }; }),
    p: { L: "Comprimento_mm", X: "Pino_mm", dp: "Diam_pino_mm", D: "Diam_luva_mm" }, dz: "Diam_luva_mm/1000"
  });

  /* ------------------------------------------------------------------ 4. ANILHA */
  var PAREDE_ANILHA = Math.round((T.anilha(3).D - 3) * 1000) / 1000;   /* quanto a anilha passa do Ø do cabo (desenho, do js/eleterminais.js) */
  var SECAO_DA_ANILHA = [1.5, 2.5, 6, 10, 35];
  var anilha = familia({
    id: "ele-anilha", nome: "Anilha de identificação de cabo (um anel por caractere)", ifc: "IFCCABLEFITTING",
    descricao: "Anilhas de encaixe no cabo, uma por caractere, com o número do circuito gravado (e a fase, quando informada). Amarela com letra preta ou no código internacional de cores dos algarismos. Um tipo por faixa de cabo; a peça mostra um pedaço do cabo.",
    parametros: [
      P("Cabo_min_mm", "numero", 2, "Dimensões", "Menor diâmetro de cabo que a anilha aceita (mm)"), P("Cabo_max_mm", "numero", 5, "Dimensões", "Maior diâmetro de cabo que a anilha aceita (mm)"), P("Anel_mm", "numero", 3.6, "Dimensões", "Comprimento de cada anel no cabo (mm)"),
      inst("Secao", "numero", 2.5, "Elétrica", "Seção do cabo (mm²)"), inst("Circuito", "texto", "1", "Texto", "Número do circuito: um anel para cada caractere"), inst("Fase", "texto", "", "Texto", "Fase (A, B, C ou R, S, T), depois de um traço; vazio = sem"),
      inst("Cor", "texto", "amarela", "Construção", "Cor dos anéis", ["amarela", "código de cores"]), condutor(),
      { nome: "Diam_cabo_mm", tipoDado: "numero", escopo: "instancia", formula: formulaCabo("Secao"), grupo: "Dimensões", descricao: "Diâmetro externo do cabo isolado 750 V dessa seção (mm)" },
      { nome: "Diam_anilha_mm", tipoDado: "numero", escopo: "instancia", formula: "Diam_cabo_mm + " + PAREDE_ANILHA, grupo: "Dimensões", descricao: "Diâmetro externo da anilha no cabo (mm)" },
      norma(NBR_IDENT)
    ].concat(base(pesoZero(), "Diâmetro externo do anel (parede): medida de desenho, a ficha não traz; comprimento do pedaço de cabo é só ilustração", "a SINAPI não tem insumo de anilha: cotar")),
    tipos: T.MHG.map(function (m, i) {
      return { id: pid(m[0]), nome: m[0] + ", cabo de " + vir(m[1]) + " a " + vir(m[2]) + " mm de diâmetro", valores: { Cabo_min_mm: m[1], Cabo_max_mm: m[2], Anel_mm: m[3], Secao: SECAO_DA_ANILHA[i], Peca_catalogo: m[0], Fonte: "HellermannTyton, ficha da anilha MHG: faixa de diâmetro e comprimento" } };
    }),
    solidos: [solido({ nome: "Anilha no cabo", gerador: "ele_anilha", material: "anilha amarela", p: { dc: "Diam_cabo_mm", D: "Diam_anilha_mm", l: "Anel_mm", sec: "Secao", dmin: "Cabo_min_mm", dmax: "Cabo_max_mm", circ: "@Circuito", fase: "@Fase", cores: "@Cor", cond: "@Condutor" },
      dx: "0.03", dy: "Diam_anilha_mm/1000", dz: "Diam_anilha_mm/1000" })]
  });

  /* ------------------------------------------------------------------ 5. ETIQUETAS DE CABO */
  var HT = "HellermannTyton, ";
  var tiposEtq = [];
  /* [código, Ø min, Ø max, seção que o tipo mostra] e os comprimentos do sufixo, com os caracteres do cartão CMFS */
  [["CMS1", 2.2, 3, 1.5], ["CMS2", 3.6, 6, 4], ["CMS2/3", 6, 9.4, 16], ["CMS3", 7.8, 14.5, 25]].forEach(function (c) {
    [[15, 9], [18, 11], [25, 15]].forEach(function (l) {
      tiposEtq.push({ id: pid(c[0]) + "_" + l[0], nome: "Porta-etiqueta " + c[0] + " × " + l[0] + " mm (cabo " + vir(c[1]) + " a " + vir(c[2]) + " mm)", valores: { Tipo_etiqueta: 0, Comprimento_mm: l[0], Diam_min_mm: c[1], Diam_max_mm: c[2], Secao: c[3], Caracteres: l[1], Peca_catalogo: c[0] + " " + l[0], Fonte: HT + "catálogo de identificação, p. 23 (porta-etiqueta) e p. 24 (cartão)" } });
    });
  });
  /* [código, W, H (área impressa), H2 (total), Ø min, Ø max, seção] */
  [["TAG63L", 25.4, 12.7, 33.7, 3.8, 7.6, 4], ["TAG9L", 25.4, 25.4, 57.2, 3.8, 8, 4], ["TAG52L", 50.8, 11.93, 33.8, 5.8, 11.6, 10], ["TAG2L", 12.7, 12.7, 36.5, 3.8, 7.6, 4]].forEach(function (c) {
    tiposEtq.push({ id: pid(c[0]), nome: "Autolaminada " + c[0] + " " + vir(c[1]) + " × " + vir(c[2]) + " mm (cabo " + vir(c[4]) + " a " + vir(c[5]) + " mm)", valores: { Tipo_etiqueta: 1, Largura_mm: c[1], Altura_mm: c[2], Altura_total_mm: c[3], Diam_min_mm: c[4], Diam_max_mm: c[5], Secao: c[6], Peca_catalogo: c[0], Fonte: HT + "catálogo de identificação, p. 34" } });
  });
  tiposEtq.push({ id: "bandeira_596_97003", nome: "Bandeira FlagTag 596-97003", valores: { Tipo_etiqueta: 2, Largura_mm: 25.4, Altura_mm: 28.5, Cinta_mm: 6.4, Secao: 6, Peca_catalogo: "596-97003", Fonte: HT + "ficha 596-97003: largura 25,4 e cauda 44,5 mm",
    Cotas_a_conferir: "altura do painel (28,5) e largura da cauda (6,4): lidas no desenho da ficha na escala das medidas dela; a ficha não traz faixa de diâmetro" } });
  /* [código, Ø min, Ø max, comprimento, seção] */
  [["TLFX32", 2, 3, 5, 1.5], ["TLFX64", 3.6, 4.7, 10, 4], ["TLFX95", 6.2, 7.5, 15, 16], ["TLFX127", 9, 10.6, 20, 35], ["TLFX190", 6.4, 19.1, 30, 50]].forEach(function (c) {
    tiposEtq.push({ id: pid(c[0]), nome: "Termoencolhível impressa " + c[0] + " × " + c[3] + " mm", valores: { Tipo_etiqueta: 3, Comprimento_mm: c[3], Diam_min_mm: c[1], Diam_max_mm: c[2], Secao: c[4], Peca_catalogo: c[0], Fonte: HT + "catálogo de identificação, p. 25 (luva 3:1)",
      Cotas_a_conferir: c[0] === "TLFX190" ? "faixa de cabo: a ficha não traz; usado o diâmetro contraído e o fornecido do tubo" : "parede encolhida desenhada um pouco mais grossa que os 0,17 mm da ficha" } });
  });
  /* [código, W, H da placa, cinta, Ø feixe min, max, comprimento, feixe que o tipo mostra] */
  [["IT18FL", 20.5, 9, 2.5, 1.5, 19, 110, 10], ["IT18R", 25, 8, 2.5, 6, 22, 100, 14], ["IT50R", 28, 12.9, 4.6, 9.5, 44.5, 203.2, 20], ["IT50L", 56, 12.8, 4.7, 19, 100, 390, 36]].forEach(function (c) {
    tiposEtq.push({ id: pid(c[0]), nome: "Abraçadeira com placa " + c[0] + " " + vir(c[1]) + " × " + vir(c[2]) + " mm", valores: { Tipo_etiqueta: 4, Largura_mm: c[1], Altura_mm: c[2], Cinta_mm: c[3], Diam_min_mm: c[4], Diam_max_mm: c[5], Comprimento_mm: c[6], Diam_feixe_mm: c[7], Peca_catalogo: c[0], Fonte: HT + "catálogo geral 2024, abraçadeiras com placa " + c[0] } });
  });
  var etiqueta = familia({
    id: "ele-etiqueta-cabo", nome: "Etiqueta de identificação de cabo e de feixe", ifc: "IFCCABLEFITTING",
    descricao: "Identificação com texto: porta-etiqueta transparente com cartão, etiqueta autolaminada, bandeira, luva termoencolhível impressa e abraçadeira com placa (esta, para um feixe). O texto é de cada peça; se não couber, a letra diminui.",
    parametros: [
      P("Tipo_etiqueta", "inteiro", 0, "Construção", "Código do desenho: 0 porta-etiqueta · 1 autolaminada · 2 bandeira · 3 termoencolhível · 4 abraçadeira com placa"),
      P("Comprimento_mm", "numero", 18, "Dimensões", "Comprimento no cabo (porta-etiqueta e termoencolhível) ou da cinta (abraçadeira) (mm)"), P("Largura_mm", "numero", 25.4, "Dimensões", "Largura da etiqueta ou da placa (mm)"), P("Altura_mm", "numero", 12.7, "Dimensões", "Altura impressa, do painel ou da placa (mm)"),
      P("Altura_total_mm", "numero", 33.7, "Dimensões", "Altura total da autolaminada, com a parte transparente (mm)"), P("Cinta_mm", "numero", 2.5, "Dimensões", "Largura da cinta ou da cauda (mm)"),
      P("Diam_min_mm", "numero", 0, "Dimensões", "Menor diâmetro de cabo ou feixe da ficha (0 = a ficha não traz)"), P("Diam_max_mm", "numero", 0, "Dimensões", "Maior diâmetro da ficha (0 = a ficha não traz)"), P("Caracteres", "numero", 0, "Texto", "Quantos caracteres cabem no cartão CMFS (porta-etiqueta)"),
      inst("Texto", "texto", "C1", "Texto", "O que vai escrito na peça"), inst("Secao", "numero", 4, "Elétrica", "Seção do cabo (mm²)"), inst("Diam_feixe_mm", "numero", 14, "Dimensões", "Diâmetro do feixe, na abraçadeira com placa (mm)"),
      inst("Cor_marcador", "texto", "branca", "Construção", "Cor do cartão, da luva ou da placa", ["branca", "amarela", "preta"]), condutor(),
      { nome: "Diam_cabo_mm", tipoDado: "numero", escopo: "instancia", formula: formulaCabo("Secao"), grupo: "Dimensões", descricao: "Diâmetro externo do cabo isolado 750 V dessa seção (mm)" },
      { nome: "Diam_mm", tipoDado: "numero", escopo: "instancia", formula: "se(Tipo_etiqueta > 3; Diam_feixe_mm; Diam_cabo_mm)", grupo: "Dimensões", descricao: "Diâmetro que a peça abraça (mm)" },
      norma(NBR_IDENT)
    ].concat(base(pesoZero(), "Espessura das paredes, posição do cartão e cabeça da cinta: proporção da foto", "a SINAPI não tem insumo de etiqueta nem de porta-etiqueta: cotar")),
    tipos: tiposEtq,
    solidos: [solido({ nome: "Etiqueta no cabo", gerador: "ele_etiqueta", material: "anilha branca", p: { t: "Tipo_etiqueta", d: "Diam_mm", sec: "Secao", ct: "Comprimento_mm", W: "Largura_mm", H: "Altura_mm", H2: "Altura_total_mm", wc: "Cinta_mm", dmin: "Diam_min_mm", dmax: "Diam_max_mm", txt: "@Texto", cor: "@Cor_marcador", cond: "@Condutor" },
      dx: "0.04", dy: "Diam_mm/1000 + 0.002", dz: "Diam_mm/1000 + 0.002" })]
  });

  /* ------------------------------------------------------------------ 6. ABRAÇADEIRA DE NYLON */
  var HTN = "HellermannTyton, ficha técnica ", CRN = "Crimper, catálogo 2025, p. 26, ";
  /* [id, fabricante e código, comprimento, largura, espessura, feixe máx., cabeça k1, k2, k3, fonte, insumo, preço, nota da cota, feixe que o tipo mostra] */
  var NY = [
    ["t18r", "HellermannTyton T18R", 100, 2.5, 1, 22, 4.5, 4.5, 3.7, HTN + "111-01919", "414", 0.06, "largura e comprimento da cabeça: proporção (a ficha dá só a altura, 3,7 mm)", 12],
    ["t30r", "HellermannTyton T30R", 150, 3.5, 1.2, 35, 6.2, 6, 5, HTN + "111-03219", "410", 0.15, "cabeça: proporção (a ficha não traz)", 16],
    ["t50r", "HellermannTyton T50R", 200, 4.6, 1.2, 50, 7.8, 7, 5.8, HTN + "111-05013", "411", 0.19, "cabeça: proporção (a ficha não traz)", 22],
    ["cab255", "Crimper CAB255", 108, 2.5, 1, 22, 4.5, 4.5, 4, CRN + "CAB255", "414", 0.06, "espessura e cabeça: proporção (a ficha não traz)", 12],
    ["cab261", "Crimper CAB261", 151, 3.6, 1.2, 37, 6.4, 6.2, 5.2, CRN + "CAB261", "410", 0.15, "espessura e cabeça: proporção (a ficha não traz)", 16],
    ["cab258", "Crimper CAB258", 202, 3.7, 1.2, 51, 6.4, 6.2, 5.2, CRN + "CAB258", "", 0, "espessura e cabeça: proporção (a ficha não traz)", 22],
    ["cab272", "Crimper CAB272", 206, 4.7, 1.2, 51, 7.8, 7, 5.8, CRN + "CAB272", "411", 0.19, "espessura e cabeça: proporção (a ficha não traz)", 22],
    ["cab273", "Crimper CAB273", 283, 4.8, 1.4, 76, 8.1, 7.3, 6.2, CRN + "CAB273", "", 0, "espessura e cabeça: proporção (a ficha não traz)", 30]];
  var abracadeira = familia({
    id: "ele-abracadeira-nylon", nome: "Abraçadeira de nylon (amarração de cabos)", ifc: "IFCCABLEFITTING",
    descricao: "Abraçadeira de nylon fechada em volta de um feixe de cabos do diâmetro que você informar, com a ponta cortada rente ou inteira.",
    parametros: [
      P("Comprimento_mm", "numero", 100, "Dimensões", "Comprimento da cinta (mm)"), P("Largura_mm", "numero", 2.5, "Dimensões", "Largura da cinta (mm)"), P("Espessura_mm", "numero", 1, "Dimensões", "Espessura da cinta (mm)"), P("Feixe_max_mm", "numero", 22, "Dimensões", "Maior feixe que a ficha admite (mm)"),
      P("Cabeca_largura_mm", "numero", 4.5, "Dimensões", "Cabeça: largura (mm)"), P("Cabeca_comp_mm", "numero", 4.5, "Dimensões", "Cabeça: ao longo da cinta (mm)"), P("Cabeca_altura_mm", "numero", 4, "Dimensões", "Cabeça: altura (mm)"),
      inst("Diam_feixe_mm", "numero", 12, "Dimensões", "Diâmetro do feixe abraçado (mm)"), inst("Ponta_cortada", "simnao", true, "Construção", "Desligado mostra a cinta inteira, como vem na embalagem"), inst("Cor", "texto", "natural", "Construção", "Nylon natural ou preto (sufixo P)", ["natural", "preta"]),
      norma(NBR_CONEXAO)
    ].concat(base(pesoZero(), "Espessura e cabeça: proporção")),
    tipos: NY.map(function (a) {
      var v = { Comprimento_mm: a[2], Largura_mm: a[3], Espessura_mm: a[4], Feixe_max_mm: a[5], Cabeca_largura_mm: a[6], Cabeca_comp_mm: a[7], Cabeca_altura_mm: a[8], Diam_feixe_mm: a[13], Fonte: a[9], Peca_catalogo: a[1], Cotas_a_conferir: a[12] };
      if (a[10]) { soMaterial(v, a[10], a[11], a[1]); v.Motivo_preco += " (insumo do tamanho nominal mais próximo)"; } else v.Preco_pendente = "a SINAPI não tem a abraçadeira de " + a[2] + " × " + vir(a[3]) + " mm: cotar";
      return { id: a[0], nome: a[1] + ", " + a[2] + " × " + vir(a[3]) + " mm (feixe até " + a[5] + " mm)", valores: v };
    }),
    solidos: [solido({ nome: "Abraçadeira no feixe", gerador: "ele_abracadeira", material: "plástico branco", p: { d: "Diam_feixe_mm", w: "Largura_mm", e: "Espessura_mm", k1: "Cabeca_largura_mm", k2: "Cabeca_comp_mm", k3: "Cabeca_altura_mm", comp: "Comprimento_mm", dmax: "Feixe_max_mm", cort: "se(Ponta_cortada; 1; 0)", cor: "@Cor" },
      dx: "Cabeca_largura_mm/1000", dy: "(Diam_feixe_mm + Cabeca_altura_mm*2)/1000", dz: "(Diam_feixe_mm + Cabeca_altura_mm*2)/1000" })]
  });

  /* ------------------------------------------------------------------ 7. BLOCO DE DISTRIBUIÇÃO DE TRILHO DIN */
  var MTX = "Metaltex, ficha BDB: largura, altura, profundidade, corrente e bornes por polo", SIE = "Siemens, catálogo de acessórios, p. 5: dimensões, módulos, corrente e bornes";
  /* [id, marca, código, L, A, P, polos, corrente, bornes por polo, bornes do neutro, tensão, nota] */
  var BD = [
    ["bdb407", "Metaltex", "BDB407", 65, 87, 50, 4, "100 A", "3x4.5;3x5.5;1x8.5", "", "500 V", ""],
    ["bdb415", "Metaltex", "BDB415", 130, 87, 50, 4, "100 A", "6x4.5;7x5.5;2x8.5", "", "500 V", ""],
    ["bdb207", "Metaltex", "BDB207", 64.5, 48, 50, 2, "100 A", "3x4.5;3x5.5;1x8.5", "", "500 V", "quantidade e diâmetro dos bornes do bipolar: a ficha não separa; usado o do tetrapolar da mesma largura"],
    ["bdb215", "Metaltex", "BDB215", 130, 48, 50, 2, "100 A", "6x4.5;7x5.5;2x8.5", "", "500 V", "quantidade e diâmetro dos bornes do bipolar: a ficha não separa; usado o do tetrapolar da mesma largura"],
    ["s504", "Siemens", "5ST2 504", 27, 66, 47, 1, "80 A", "4x4.5;2x6;1x6", "", "", "diâmetro das bocas: proporção sobre a seção do cabo"],
    ["s505", "Siemens", "5ST2 505", 27, 74, 47, 1, "125 A", "6x6;1x9;1x6.5", "", "", "diâmetro das bocas: proporção sobre a seção do cabo"],
    ["s501", "Siemens", "5ST2 501", 85, 88, 54, 4, "80 A", "8x5;1x6", "", "500 V", "diâmetro das bocas: proporção sobre a seção do cabo"],
    ["s502", "Siemens", "5ST2 502", 98, 75, 46, 4, "125 A", "5x4;2x6;1x9", "4x4;6x6;1x9", "690 V", "diâmetro das bocas: proporção sobre a seção do cabo"]];
  var bloco = familia({
    id: "ele-bloco-distribuicao", nome: "Bloco de distribuição para trilho DIN", ifc: "IFCJUNCTIONBOX",
    descricao: "Bloco de distribuição com um barramento de latão por polo, bornes a parafuso e tampa transparente, encaixado no trilho DIN de 35 mm.",
    parametros: [
      P("Marca", "texto", "Metaltex", "Catálogo e preço"), P("Modelo", "texto", "BDB407", "Catálogo e preço"), P("Largura", "comprimento", 0.065, "Dimensões"), P("Altura", "comprimento", 0.087, "Dimensões"), P("Profundidade", "comprimento", 0.05, "Dimensões"),
      P("Polos", "inteiro", 4, "Elétrica"), P("Corrente", "texto", "100 A", "Elétrica", "Corrente nominal da ficha"), P("Tensao", "texto", "500 V", "Elétrica", "Tensão de isolação da ficha"),
      P("Bornes", "texto", "3x4.5;3x5.5;1x8.5", "Elétrica", "Bornes por polo: quantidade x diâmetro da boca (mm)"), P("Bornes_neutro", "texto", "", "Elétrica", "Quando o neutro é diferente das fases"),
      P("Desenho", "inteiro", 0, "Construção", "Código do desenho: 0 tampa laranja com parafusos de frente · 1 tampa cristal com o neutro azul"), norma(NBR_CONEXAO)
    ].concat(base(pesoZero(), "Posição e tamanho dos bornes, desenho da base e das tampas: proporção da foto", "a SINAPI não tem insumo deste bloco de distribuição: cotar")),
    tipos: BD.map(function (a) {
      var v = { Marca: a[1], Modelo: a[2], Largura: a[3] / 1000, Altura: a[4] / 1000, Profundidade: a[5] / 1000, Polos: a[6], Corrente: a[7], Bornes: a[8], Bornes_neutro: a[9], Tensao: a[10], Desenho: a[1] === "Siemens" ? 1 : 0, Peca_catalogo: a[2], Fonte: a[1] === "Siemens" ? SIE : MTX };
      if (a[11]) v.Cotas_a_conferir = a[11] + "; desenho da base e das tampas: proporção da foto";
      return { id: a[0], nome: a[1] + " " + a[2] + ", " + a[6] + (a[6] > 1 ? " polos " : " polo ") + a[7] + " (" + vir(a[3]) + " × " + a[4] + " × " + a[5] + " mm)", valores: v };
    }),
    solidos: [solido({ nome: "Bloco de distribuição", gerador: "ele_bloco_dist", material: "plástico cinza din", p: { L: "Largura*1000", A: "Altura*1000", Pr: "Profundidade*1000", polos: "Polos", m: "Desenho", furos: "@Bornes", furosn: "@Bornes_neutro", marca: "@Marca", cod: "@Modelo", corr: "@Corrente" },
      dx: "Largura", dy: "Altura", dz: "Profundidade" })]
  });

  /* ------------------------------------------------------------------ 8. BARRA DE NEUTRO OU TERRA PARA DR (a mesma malha e as mesmas cotas da barra do kit do quadro) */
  var barra = familia({
    id: "ele-barra-neutro-dr", nome: "Barra de neutro independente para DR", ifc: "IFCJUNCTIONBOX",
    descricao: "Barra de latão com suportes isolantes nas pontas, para separar o neutro dos circuitos protegidos por um DR (o neutro depois do DR não pode voltar a se juntar com o dos outros circuitos) ou para a barra de terra.",
    parametros: [
      P("Comprimento", "comprimento", 0.077, "Dimensões", "Comprimento da barra, do catálogo"), P("Altura_barra", "comprimento", 0.0096, "Dimensões", "Altura da face dos furos"), P("Espessura_barra", "comprimento", 0.0063, "Dimensões"),
      P("Furo_grande", "comprimento", 0.0055, "Dimensões", "Diâmetro dos dois furos grandes"), P("Furo_pequeno", "comprimento", 0.0033, "Dimensões", "Diâmetro dos furos pequenos"),
      inst("Terra", "simnao", false, "Construção", "Desligado: suporte azul (neutro). Ligado: suporte verde (terra)"), norma("ABNT NBR 5410, 6.1.5.3 (cores do neutro e do condutor de proteção) e 6.5.4.9 (identificação)")
    ].concat(base(pesoZero(), "Suportes das pontas e parafusos: proporção da foto", "a SINAPI publica o barramento sem preço em MG: cotar")),
    tipos: [[8, 63], [12, 77], [24, 133], [36, 184]].map(function (a) { return { id: "c" + a[1], nome: a[1] + " mm (kit do quadro de " + a[0] + " disjuntores)", valores: { Comprimento: a[1] / 1000, Fonte: "Amanco Wavin, kit de barramento do quadro, p. 7 e 8" } }; }),
    solidos: [solido({ nome: "Barra com suportes", gerador: "ele_barra_nt", material: "latão borne", p: { L: "Comprimento", B: "Altura_barra", C: "Espessura_barra", D: "Furo_grande", E: "Furo_pequeno", cor: "se(Terra; 1; 0)", vert: "0" },
      dx: "Comprimento", dy: "Altura_barra + 0.008", dz: "Espessura_barra + 0.008" })]
  });
  /* hid:geometria-fim */

  var LISTA = [tubular, duplo, olhal, anel, forquilha, pino, anilha, etiqueta, abracadeira, bloco, barra];
  /* a cor na miniatura da biblioteca, no tom da peça */
  var COR_MINI = { "cobre estanhado": "#c9cdd1", "policarbonato laranja translúcido": "#ee8a1f", "policarbonato azul translúcido": "#4a93cf" };
  if (FM && FM.CORES) Object.keys(COR_MINI).forEach(function (k) { if (!FM.CORES[k]) FM.CORES[k] = COR_MINI[k]; });
  if (RA && RA.registrar) RA.registrar(LISTA);

  var EleFamilias5 = { VERSAO: 1, familias: LISTA, ids: LISTA.map(function (f) { return f.id; }), MATERIAIS_NOVOS: COR_MINI, dCabo: dCabo };
  global.EleFamilias5 = EleFamilias5;
  if (typeof module !== "undefined" && module.exports) module.exports = EleFamilias5;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
