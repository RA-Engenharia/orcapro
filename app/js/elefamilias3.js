/* =====================================================================
 * elefamilias3.js (EleFamilias3) — A PARTE ELÉTRICA QUE FICA NO CHÃO: caixa de passagem enterrada, caixa de passagem de PVC para piso,
 * haste de aterramento e caixa de inspeção do aterramento (28/12/2026).
 *
 * Pedido do Rogério: "nas pranchas elétricas colocar detalhamento real das famílias do modelo, se tiver caixa e fiação no chão deve ter o
 * perfil longitudinal". O projeto elétrico usava a caixa de inspeção do ESGOTO no lugar da caixa de passagem e não tinha a haste.
 *
 * A forma vem do js/elefotochao.js (motor), pelo js/elefoto.js. Aqui ficam as medidas de cada tipo, as bocas, as propriedades e o preço.
 *
 * ⚠ ORIGEM NO TOPO DA TAMPA, no nível do piso (y = 0). `Altura_montagem` sobe ou desce a peça inteira (negativo = tampa abaixo do nível).
 * ⚠ A BOCA É DONA DO FURO: a parede é furada onde está o conector, e só do lado com a boca ligada. Quem muda `Eixo_bocas` muda os dois juntos.
 * ⚠ CÓDIGO SINAPI NO TIPO: cada tamanho tem a sua composição (97881 a 97894). O tamanho que a SINAPI não tem não ganha tipo. Os preços ficam na
 *   base do orçamento; aqui só entra preço onde a SINAPI publica o INSUMO e não a composição (Preco_unitario com a fonte, só material).
 * ⚠ ESCAVAÇÃO E REATERRO não estão dentro dessas composições: a família mede os dois e entrega como serviço SEM código, para quem orça decidir se
 *   a cava da caixa já está na vala do eletroduto. Somar calado cobraria duas vezes.
 * ⚠ PESO SEM FONTE FICA ZERO, e o quadro de cargas põe a peça na lista do que falta (js/hidpeso.js). Nada de peso estimado passando por ficha.
 *
 * Teste: node tools/test-ele-chao.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  var RA = dep("FamiliasRA", "./familiasra.js"), FM = dep("FamiliasMob", "./familiasmob.js");

  var BASE = "SINAPI MG 06/2026", ANALITICO = "medida derivada do analítico da composição (volume da tampa ÷ 7 cm de espessura; volume da camada de brita ÷ 10 cm)";
  function P(nome, tipoDado, valor, grupo, descricao, escopo) { return { nome: nome, tipoDado: tipoDado, escopo: escopo || "tipo", valor: valor, grupo: grupo, descricao: descricao || "" }; }
  function F(nome, tipoDado, formula, grupo, descricao) { return { nome: nome, tipoDado: tipoDado, escopo: "tipo", formula: formula, grupo: grupo, descricao: descricao || "" }; }
  function con(id, nome, x, y, z, dir, op, vis) {
    var o = { id: id, nome: nome, sistema: "eletrica", dn: "Entrada_DN", x: x, y: y, z: z, papel: "entrada", dir: dir, bidirecional: true, origemPos: "catalogo" };
    if (op) o.opcional = true;
    if (vis) o.visivel = vis;
    return o;
  }
  /* o que toda peça daqui tem: de onde vem a cota, o que falta conferir, o peso e o preço que não é composição */
  function comuns(peso, cota) {
    return [
      P("Altura_montagem", "comprimento", 0, "Restrições", "Topo da tampa em relação ao nível do piso (negativo = mais baixo)", "instancia"),
      peso,
      P("Fonte", "texto", "", "Fonte", "Documento de onde saíram as medidas deste tipo"),
      P("Nivel_fonte", "texto", "secundaria-lida", "Fonte", "primaria-lida (ficha do fabricante) · secundaria-lida (SINAPI, portal do produto) · sem-fonte-conferir"),
      P("Cotas_a_conferir", "texto", cota, "Fonte", "Medidas que nenhum documento lido traz: conferir na peça comprada"),
      P("Preco_unitario", "numero", 0, "Catálogo e preço", "R$ por unidade, sem BDI: só quando a SINAPI publica o insumo e não a composição"),
      P("Fonte_preco", "texto", "", "Catálogo e preço"), P("Data_preco", "texto", "", "Catálogo e preço"), P("Peca_catalogo", "texto", "", "Catálogo e preço"),
      P("Preco_provisorio", "simnao", false, "Catálogo e preço"), P("Motivo_preco", "texto", "", "Catálogo e preço")
    ];
  }
  function soMaterial(v, cod, preco, peca) {
    v.Preco_unitario = preco; v.Fonte_preco = BASE + ", insumo " + cod; v.Data_preco = "06/2026"; v.Peca_catalogo = peca;
    v.Preco_provisorio = true; v.Motivo_preco = "só o material: a SINAPI não tem a composição com a instalação";
    return v;
  }
  function familia(o) {
    o.disciplina = "eletrica"; o.previa = "modelador"; o.hospedagem = "livre"; o.categoria = "dispositivo_eletrico";
    if (!o.quantitativo) o.quantitativo = { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: o.nome };
    return o;
  }

  /* hid:geometria-inicio — medidas das composições e das fichas citadas em cada tipo; pesos específicos da NBR 6120 */
  /* ------------------------------------------------------------------ 1. CAIXA DE PASSAGEM ENTERRADA */
  /* [id, código, interna (m), altura interna (m), parede (m)] — a descrição da composição dá a interna; a parede é derivada do volume da tampa */
  var CX = [
    ["con30", "97881", 0.3, 0.3, 0.03], ["con40", "97882", 0.4, 0.4, 0.03], ["con60", "97883", 0.6, 0.5, 0.04], ["con80", "97884", 0.8, 0.5, 0.05], ["con100", "97885", 1, 0.5, 0.05],
    ["tij30", "97886", 0.3, 0.3, 0.1], ["tij40", "97887", 0.4, 0.4, 0.1], ["tij60", "97888", 0.6, 0.6, 0.1], ["tij80", "97889", 0.8, 0.6, 0.1], ["tij100", "97890", 1, 0.6, 0.1],
    ["blo40", "97891", 0.4, 0.4, 0.1], ["blo60", "97892", 0.6, 0.6, 0.1], ["blo80", "97893", 0.8, 0.6, 0.1], ["blo100", "97894", 1, 0.6, 0.1]
  ];
  /* construção: nome na lista, texto da SINAPI, tipo do gerador e peso específico (kN/m³) */
  var OBRA = {
    con: ["Concreto pré-moldado", "EM CONCRETO PRÉ-MOLDADO", 0, 25], tij: ["Tijolo maciço", "EM ALVENARIA COM TIJOLOS CERÂMICOS MACIÇOS", 1, 18], blo: ["Bloco de concreto", "EM ALVENARIA COM BLOCOS DE CONCRETO", 2, 14]
  };
  function vir(n) { return String(n).replace(".", ","); }
  var enterrada = familia({
    id: "ele-caixa-enterrada", nome: "Caixa de passagem elétrica enterrada", ifc: "IFCJUNCTIONBOX",
    descricao: "Caixa de passagem para a rede elétrica no chão, com tampa de concreto no nível do piso e fundo de brita para a água da chuva escoar (caixa SEM fundo de concreto). Concreto pré-moldado, tijolo maciço ou bloco de concreto, nos tamanhos que têm composição SINAPI. Os eletrodutos entram pelas paredes: ligue a boca do lado em que chega eletroduto e a parede sai furada na altura do eixo. A escavação e o reaterro não estão na composição da caixa: a família mede os dois.",
    parametros: [
      P("Construcao", "texto", OBRA.con[0], "Construção", "Como a caixa é feita: concreto pré-moldado, tijolo maciço 5×10×20 ou bloco de concreto 9×19×39, revestida por dentro com argamassa impermeabilizante"),
      P("Tipo_parede", "inteiro", 0, "Construção", "Código da construção para o desenho: 0 concreto · 1 tijolo maciço · 2 bloco de concreto"),
      P("Com_tampa", "simnao", true, "Construção", "Desligado mostra a caixa aberta, para ver as entradas dos eletrodutos (só o desenho: o preço não muda)", "instancia"),
      P("Largura", "comprimento", 0.3, "Dimensões", "Medida interna"), P("Profundidade", "comprimento", 0.3, "Dimensões", "Medida interna"),
      P("Altura", "comprimento", 0.3, "Dimensões", "Medida interna: da brita à tampa"),
      P("Parede", "comprimento", 0.03, "Dimensões", "Espessura da parede (" + ANALITICO + ")"),
      P("Tampa", "comprimento", 0.07, "Dimensões", "Espessura da tampa de concreto (" + ANALITICO + ")"),
      P("Brita", "comprimento", 0.1, "Dimensões", "Espessura da camada de brita no fundo (" + ANALITICO + ")"),
      F("Largura_externa", "comprimento", "Largura + 2*Parede", "Dimensões"), F("Profundidade_externa", "comprimento", "Profundidade + 2*Parede", "Dimensões"),
      F("Lado_brita", "comprimento", "Largura + 0.3", "Dimensões", "Lado da camada de brita e da cava: a medida interna mais 30 cm (coeficiente da composição)"),
      F("Profundidade_cava", "comprimento", "Tampa + Altura + Brita", "Dimensões", "Do piso ao fundo da camada de brita"),
      P("Entrada_DN", "numero", 50, "Conexões", "DN do eletroduto que chega na caixa (mm)", "instancia"),
      P("Eixo_bocas", "comprimento", 0, "Conexões", "Altura do eixo dos eletrodutos acima da brita (0 = meia altura da caixa)", "instancia"),
      P("Boca_direita", "simnao", true, "Conexões", "", "instancia"), P("Boca_esquerda", "simnao", true, "Conexões", "", "instancia"), P("Boca_frente", "simnao", false, "Conexões", "", "instancia"), P("Boca_fundos", "simnao", false, "Conexões", "", "instancia"),
      { nome: "Eixo", tipoDado: "comprimento", escopo: "instancia", formula: "se(Eixo_bocas > 0; Eixo_bocas; Altura/2)", grupo: "Conexões", descricao: "Altura do eixo dos eletrodutos acima da brita" },
      { nome: "Profundidade_eixo", tipoDado: "comprimento", escopo: "instancia", formula: "Tampa + Altura - Eixo", grupo: "Conexões", descricao: "Do piso ao eixo do eletroduto: a profundidade mínima da linha enterrada é a do projeto (NBR 5410)" },
      F("Volume_cava", "volume", "Lado_brita * Lado_brita * Profundidade_cava", "Quantidades", "Escavação da caixa"),
      F("Volume_reaterro", "volume", "Volume_cava - Lado_brita*Lado_brita*Brita - Largura_externa*Profundidade_externa*(Tampa + Altura)", "Quantidades", "Terra que volta em volta da caixa"),
      P("Peso_especifico", "numero", 25, "Propriedades físicas", "Peso específico da parede em kN/m³ (NBR 6120: concreto armado 25, tijolo maciço 18, bloco de concreto vazado 14)"),
      P("Norma", "texto", "ABNT NBR 5410 (instalações elétricas de baixa tensão)", "Propriedades físicas")
    ].concat(comuns(F("Peso_kg", "numero", "((Largura_externa*Profundidade_externa - Largura*Profundidade)*Altura*Peso_especifico + Largura_externa*Profundidade_externa*Tampa*25) * 1000 / 9.80665", "Propriedades físicas", "Peso próprio da caixa pronta com a tampa, sem a brita: volume × peso específico da NBR 6120"),
      "Parede, tampa e camada de brita são derivadas dos coeficientes da composição; a alça da tampa e o cobrimento do eletroduto são prática de obra")),
    tipos: CX.map(function (c) {
      var o = OBRA[c[0].slice(0, 3)], cm = Math.round(c[2] * 100), h = Math.round(c[3] * 100);
      return { id: c[0], nome: o[0] + " " + cm + " × " + cm + " × " + h + " cm", codigo: c[1],
        fonte: "SINAPI 06/2026 " + c[1] + " — CAIXA ENTERRADA ELÉTRICA RETANGULAR, " + o[1] + ", FUNDO COM BRITA, DIMENSÕES INTERNAS: " + vir(c[2]) + "X" + vir(c[2]) + "X" + vir(c[3]) + " M. AF_12/2020",
        valores: { Construcao: o[0], Tipo_parede: o[2], Largura: c[2], Profundidade: c[2], Altura: c[3], Parede: c[4], Peso_especifico: o[3], Fonte: "Composição SINAPI " + c[1] + " (06/2026): medidas internas da descrição e analítico" } };
    }),
    solidos: [{ id: "caixa", nome: "Caixa de passagem com tampa", forma: "gerada", gerador: "ele_caixa_enterrada", x: "0", y: "Altura_montagem", z: "0", material: "Concreto da peça",
      p: { cx: "Largura", cz: "Profundidade", ch: "Altura", pa: "Parede", te: "Tampa", br: "Brita", fb: "(Lado_brita - Largura_externa)/2", dn: "Entrada_DN", yb: "Eixo", f0: "se(Boca_direita; 1; 0)", f1: "se(Boca_esquerda; 1; 0)", f2: "se(Boca_frente; 1; 0)", f3: "se(Boca_fundos; 1; 0)", t: "Tipo_parede", ab: "se(Com_tampa; 0; 1)" },
      env: { x: "0", y: "0 - Tampa - Altura", z: "0", dx: "Largura_externa", dy: "Tampa + Altura", dz: "Profundidade_externa" } }],
    conectores: [
      con("el_a", "Eletroduto da direita", "Largura_externa/2", "Altura_montagem - Profundidade_eixo", "0", { x: 1, y: 0, z: 0 }, false, "se(Boca_direita; 1; 0)"),
      con("el_b", "Eletroduto da esquerda", "0 - Largura_externa/2", "Altura_montagem - Profundidade_eixo", "0", { x: -1, y: 0, z: 0 }, true, "se(Boca_esquerda; 1; 0)"),
      con("el_c", "Eletroduto da frente", "0", "Altura_montagem - Profundidade_eixo", "Profundidade_externa/2", { x: 0, y: 0, z: 1 }, true, "se(Boca_frente; 1; 0)"),
      con("el_d", "Eletroduto dos fundos", "0", "Altura_montagem - Profundidade_eixo", "0 - Profundidade_externa/2", { x: 0, y: 0, z: -1 }, true, "se(Boca_fundos; 1; 0)")
    ],
    servicos: [
      { id: "escavacao", descricao: "Escavação da cava da caixa (fora da composição da caixa)", unidade: "m3", quantidade: "Volume_cava" },
      { id: "reaterro", descricao: "Reaterro em volta da caixa (fora da composição da caixa)", unidade: "m3", quantidade: "Volume_reaterro" }
    ]
  });

  /* ------------------------------------------------------------------ 2. CAIXA DE PASSAGEM DE PVC PARA PISO */
  var FICHA_PVC = "Página do produto do fabricante no Portal AECweb (item 12819): Ø 300 mm, altura 311 mm, adaptadores para eletroduto de 3/4\" a 4\"";
  var pisoPvc = familia({
    id: "ele-caixa-passagem-pvc", nome: "Caixa de passagem elétrica de PVC para piso", ifc: "IFCJUNCTIONBOX",
    descricao: "Caixa de passagem redonda de PVC para eletroduto enterrado, com porta-tampa e tampa reforçada antiderrapante no nível do piso. Cada entrada leva um adaptador de borracha em degraus, que se corta na bitola do eletroduto (3/4\" a 4\"): o conector fica no fim do degrau cortado. As entradas sem uso continuam com a marca de corte fechada.",
    parametros: [
      P("Diametro", "comprimento", 0.3, "Dimensões", "Diâmetro externo do corpo"), P("Altura", "comprimento", 0.311, "Dimensões", "Da tampa ao fundo"),
      P("Tampa_lado", "comprimento", 0.348, "Dimensões", "Lado da tampa"), P("Tampa_aba", "comprimento", 0.388, "Dimensões", "Lado da aba da porta-tampa"), P("Tampa_esp", "comprimento", 0.05, "Dimensões", "Altura da porta-tampa"),
      P("Eixo_bocas", "comprimento", 0.191, "Conexões", "Do piso ao eixo das entradas (a marca de corte vem moldada: posição lida na foto com a câmera ajustada)"),
      P("Entrada_DN", "numero", 50, "Conexões", "Diâmetro externo do eletroduto (mm): decide o degrau em que o adaptador é cortado", "instancia"),
      P("Boca_direita", "simnao", true, "Conexões", "", "instancia"), P("Boca_esquerda", "simnao", true, "Conexões", "", "instancia"), P("Boca_frente", "simnao", false, "Conexões", "", "instancia"), P("Boca_fundos", "simnao", false, "Conexões", "", "instancia"),
      { nome: "Saida_adaptador", tipoDado: "comprimento", escopo: "instancia", grupo: "Conexões", descricao: "Quanto o adaptador cortado sai do corpo", formula: "se(Entrada_DN > 86; 0.017; se(Entrada_DN > 76; 0.023; se(Entrada_DN > 61; 0.0285; se(Entrada_DN > 51; 0.033; se(Entrada_DN > 41; 0.037; se(Entrada_DN > 33; 0.041; se(Entrada_DN > 26; 0.0445; 0.048)))))))" },
      P("Material_corpo", "texto", "PVC", "Propriedades físicas"), P("Material_vedacao", "texto", "Borracha nitrílica", "Propriedades físicas", "Adaptador das entradas"),
      P("Norma", "texto", "ABNT NBR 5410 (instalações elétricas de baixa tensão)", "Propriedades físicas", "A que a página do produto cita")
    ].concat(comuns(P("Peso_kg", "numero", 0, "Propriedades físicas", "0 = a ficha lida não traz o peso"),
      "Eixo das entradas, degraus do adaptador e lado da tampa: proporção da foto do catálogo com a câmera ajustada (o corpo Ø 300 × 311 confere)")),
    tipos: [{ id: "d300", nome: "Ø 300 × 311 mm, entradas de 3/4\" a 4\"", valores: soMaterial({ Fonte: FICHA_PVC }, "43104", 783.85, "ELE-CX-PISO-PVC-300") }],
    solidos: [{ id: "caixa", nome: "Caixa de passagem de PVC", forma: "gerada", gerador: "ele_caixa_piso_pvc", x: "0", y: "Altura_montagem", z: "0", material: "PVC azulado da caixa de piso",
      p: { d: "Diametro", h: "Altura", lt: "Tampa_lado", la: "Tampa_aba", et: "Tampa_esp", yb: "Eixo_bocas", dn: "Entrada_DN", f0: "se(Boca_direita; 1; 0)", f1: "se(Boca_esquerda; 1; 0)", f2: "se(Boca_frente; 1; 0)", f3: "se(Boca_fundos; 1; 0)" },
      env: { x: "0", y: "0 - Altura", z: "0", dx: "Tampa_aba", dy: "Altura", dz: "Tampa_aba" } }],
    conectores: [
      con("el_a", "Eletroduto da direita", "Diametro/2 + Saida_adaptador", "Altura_montagem - Eixo_bocas", "0", { x: 1, y: 0, z: 0 }, false, "se(Boca_direita; 1; 0)"),
      con("el_b", "Eletroduto da esquerda", "0 - Diametro/2 - Saida_adaptador", "Altura_montagem - Eixo_bocas", "0", { x: -1, y: 0, z: 0 }, true, "se(Boca_esquerda; 1; 0)"),
      con("el_c", "Eletroduto da frente", "0", "Altura_montagem - Eixo_bocas", "Diametro/2 + Saida_adaptador", { x: 0, y: 0, z: 1 }, true, "se(Boca_frente; 1; 0)"),
      con("el_d", "Eletroduto dos fundos", "0", "Altura_montagem - Eixo_bocas", "0 - Diametro/2 - Saida_adaptador", { x: 0, y: 0, z: -1 }, true, "se(Boca_fundos; 1; 0)")
    ]
  });

  /* ------------------------------------------------------------------ 3. HASTE DE ATERRAMENTO */
  var FICHA_HASTE = "Hastes cobreadas alta camada, página do fabricante no Portal AECweb (item 99699): Ø real 14,3 mm (5/8\") e 17,3 mm (3/4\"), comprimentos de 2,40 e 3,00 m";
  function tipoHaste(id, bit, d, l, cod, desc, gr, precoFalta) {
    var t = { id: id, nome: bit + " × " + l.toFixed(2).replace(".", ",") + " m", valores: { Bitola: bit, Diametro_mm: d, Comprimento: l, Fonte: FICHA_HASTE } };
    if (cod) { t.codigo = cod; t.fonte = "SINAPI 06/2026 " + cod + " — " + desc; } else t.valores.Preco_pendente = precoFalta;
    t.codigos = { grampo: gr };
    return t;
  }
  var haste = familia({
    id: "ele-haste-aterramento", nome: "Haste de aterramento com grampo", ifc: "IFCCABLEFITTING",
    descricao: "Haste de aço revestida de cobre cravada no solo, com o grampo olhal que prende o cabo de aterramento. Coloque no mesmo ponto da caixa de inspeção do aterramento: o topo da haste e o grampo ficam dentro dela, à mão para medir e reapertar. A quantidade de hastes e a distância entre elas são do projeto de aterramento.",
    parametros: [
      P("Bitola", "texto", "5/8\"", "Dimensões"), P("Diametro_mm", "numero", 14.3, "Dimensões", "Diâmetro real, já com a camada de cobre"), P("Comprimento", "comprimento", 3, "Dimensões"),
      P("Topo_abaixo", "comprimento", 0.15, "Restrições", "Do piso ao topo da haste, dentro da caixa de inspeção (prática de obra: a cabeça tem de sobrar acima da brita)", "instancia"),
      P("Com_grampo", "simnao", true, "Construção", "Grampo olhal com parafuso; desligue quando a emenda for por solda exotérmica", "instancia"),
      P("Grampo_abaixo", "comprimento", 0.05, "Construção", "Do topo da haste ao grampo", "instancia"),
      P("Entrada_DN", "numero", 20, "Conexões", "Eletroduto do cabo de aterramento, quando há (mm)", "instancia"),
      P("Cabo_mm2", "texto", "10 a 50 mm²", "Elétrica", "Seção do cabo que o grampo aceita (descrição da composição SINAPI do grampo)"),
      P("Material_nucleo", "texto", "Aço carbono SAE 1010/1020", "Propriedades físicas"), P("Camada_cobre", "texto", "254 µm (alta camada)", "Propriedades físicas", "O insumo da composição SINAPI é o de BAIXA camada: ao comprar a de alta camada, conferir o preço"),
      P("Norma", "texto", "ABNT NBR 13571 (haste de aterramento aço-cobreada e acessórios)", "Propriedades físicas"),
      P("Preco_pendente", "texto", "", "Catálogo e preço", "Por que este tipo ainda não tem preço")
    ].concat(comuns(F("Peso_kg", "numero", "3.14159265 * Diametro_mm * Diametro_mm / 4000000 * Comprimento * 7850", "Propriedades físicas", "Só a haste: seção cheia × 7.850 kg/m³ (massa específica do aço). Calculado, a ficha lida não traz o peso"),
      "Grampo: proporção da foto sobre o diâmetro da haste (nenhuma ficha lida traz as cotas dele)")),
    tipos: [
      tipoHaste("h58_300", "5/8\"", 14.3, 3, "96985", "HASTE DE ATERRAMENTO, DIÂMETRO 5/8\", COM 3 METROS - FORNECIMENTO E INSTALAÇÃO. AF_08/2023", "104750"),
      tipoHaste("h34_300", "3/4\"", 17.3, 3, "96986", "HASTE DE ATERRAMENTO, DIÂMETRO 3/4\", COM 3 METROS - FORNECIMENTO E INSTALAÇÃO. AF_08/2023", "104749"),
      tipoHaste("h58_240", "5/8\"", 14.3, 2.4, "", "", "104750", "a " + BASE + " só tem a composição da haste de 3 m: cotar a de 2,40 m")
    ],
    solidos: [{ id: "haste", nome: "Haste com grampo", forma: "gerada", gerador: "ele_haste", x: "0", y: "Altura_montagem", z: "0", material: "Haste cobreada",
      p: { d: "Diametro_mm", l: "Comprimento", yt: "Topo_abaixo", gr: "se(Com_grampo; 1; 0)", yg: "Grampo_abaixo" },
      env: { x: "0", y: "0 - Topo_abaixo - Comprimento", z: "0", dx: "Diametro_mm/1000", dy: "Comprimento", dz: "Diametro_mm/1000" } }],
    conectores: [con("el", "Cabo de aterramento", "Diametro_mm/2000 + 0.004", "Altura_montagem - Topo_abaixo - Grampo_abaixo + 0.008", "0", { x: 0, y: 1, z: 0 }, true)],
    servicos: [{ id: "grampo", descricao: "Conector grampo metálico tipo olhal para a haste", unidade: "un", quantidade: "se(Com_grampo; 1; 0)" }]
  });

  /* ------------------------------------------------------------------ 4. CAIXA DE INSPEÇÃO DO ATERRAMENTO */
  /* [id, nome, Ø interno, altura, tipo do gerador, material, espessura da parede, insumo, preço] */
  function insumoCaixa(id, nome, d, h, t, mat, par, cod, preco) { return { id: id, nome: nome, valores: soMaterial({ Diametro: d, Altura: h, Tipo_corpo: t, Material_corpo: mat, Parede: par, Fonte: "Insumo SINAPI " + cod + " (06/2026): diâmetro e altura da descrição" }, cod, preco, "ELE-CX-ATERR-" + cod) }; }
  var FERRO = "PVC, com tampa de ferro fundido";
  var caixaAterr = familia({
    id: "ele-caixa-aterramento", nome: "Caixa de inspeção do aterramento", ifc: "IFCJUNCTIONBOX",
    descricao: "Caixa redonda em volta da cabeça da haste de aterramento, com tampa no nível do piso, para medir a resistência e reapertar o grampo. O fundo é aberto: a haste entra pelo meio. O furo do cabo na parede é feito na obra.",
    parametros: [
      P("Diametro", "comprimento", 0.3, "Dimensões", "Diâmetro interno"), P("Altura", "comprimento", 0.4, "Dimensões", "Com a tampa"), P("Parede", "comprimento", 0.003, "Dimensões", "Espessura da parede (a conferir)"),
      P("Tipo_corpo", "inteiro", 0, "Construção", "Código para o desenho: 0 polipropileno · 1 PVC com tampa de ferro fundido · 2 concreto"),
      P("Com_tampa", "simnao", true, "Construção", "Desligado mostra a caixa aberta, com a haste e o grampo (só o desenho: o preço não muda)", "instancia"),
      P("Material_corpo", "texto", "Polipropileno", "Propriedades físicas"),
      P("Entrada_DN", "numero", 20, "Conexões", "Eletroduto do cabo de aterramento, quando há (mm)", "instancia"),
      P("Eixo_bocas", "comprimento", 0.2, "Conexões", "Do piso ao eixo do cabo que entra pela parede", "instancia"),
      P("Norma", "texto", "ABNT NBR 5410 (instalações elétricas de baixa tensão)", "Propriedades físicas")
    ].concat(comuns(P("Peso_kg", "numero", 0, "Propriedades físicas", "0 = nenhuma ficha lida traz o peso"), "Espessura da parede, conicidade do balde e desenho da tampa: proporção da foto")),
    tipos: [
      { id: "pp300x400", nome: "Polipropileno Ø 300 × 400 mm, com tampa", codigo: "98111", fonte: "SINAPI 06/2026 98111 — CAIXA DE INSPEÇÃO PARA ATERRAMENTO, CIRCULAR, EM POLIETILENO, DIÂMETRO INTERNO = 0,3 M. AF_12/2020 (o insumo dela, 34643, é de polipropileno Ø 300 × 400 mm com tampa)",
        valores: { Fonte: "Insumo SINAPI 34643 (06/2026): Ø 300 × 400 mm, polipropileno, com tampa" } },
      insumoCaixa("con300x350", "Concreto Ø 0,30 × 0,35 m, com tampa", 0.3, 0.35, 2, "Concreto pré-moldado", 0.03, "34641", 100.68),
      insumoCaixa("pvc250x250", FERRO + " Ø 250 × 250 mm", 0.25, 0.25, 1, FERRO, 0.004, "41480", 55.38),
      insumoCaixa("pvc300x250", FERRO + " Ø 300 × 250 mm", 0.3, 0.25, 1, FERRO, 0.004, "41475", 75.49),
      insumoCaixa("pvc300x300", FERRO + " Ø 300 × 300 mm", 0.3, 0.3, 1, FERRO, 0.004, "41474", 88.47),
      insumoCaixa("pvc300x600", FERRO + " Ø 300 × 600 mm", 0.3, 0.6, 1, FERRO, 0.004, "41476", 165.29)
    ],
    solidos: [{ id: "caixa", nome: "Caixa de inspeção com tampa", forma: "gerada", gerador: "ele_caixa_aterramento", x: "0", y: "Altura_montagem", z: "0", material: "Polipropileno preto da caixa",
      p: { d: "Diametro", h: "Altura", t: "Tipo_corpo", ab: "se(Com_tampa; 0; 1)" }, env: { x: "0", y: "0 - Altura", z: "0", dx: "Diametro + 2*Parede", dy: "Altura", dz: "Diametro + 2*Parede" } }],
    conectores: [con("el", "Cabo de aterramento", "Diametro/2 + Parede", "Altura_montagem - Eixo_bocas", "0", { x: 1, y: 0, z: 0 }, true)]
  });
  /* hid:geometria-fim */

  var LISTA = [enterrada, pisoPvc, haste, caixaAterr];
  /* a cor na miniatura da biblioteca, no tom da peça */
  var COR_MINI = { "concreto da peça": "#a9a69d", "argamassa da peça": "#b3aea2", "tijolo maciço da peça": "#a8573a", "bloco de concreto da peça": "#9b9a94", "brita da peça": "#8d8d8a", "pvc azulado da caixa de piso": "#8f9db3", "borracha da peça": "#2b2b2d",
    "polipropileno preto da caixa": "#2a2b2d", "haste cobreada": "#b87348", "bronze do conector": "#a07b45", "tampa preta tigre": "#26272a", "sombra da peça": "#161616" };
  if (FM && FM.CORES) Object.keys(COR_MINI).forEach(function (k) { if (!FM.CORES[k]) FM.CORES[k] = COR_MINI[k]; });
  if (RA && RA.registrar) RA.registrar(LISTA);

  var EleFamilias3 = { VERSAO: 1, familias: LISTA, ids: LISTA.map(function (f) { return f.id; }), util: { P: P, F: F, con: con, comuns: comuns, familia: familia, soMaterial: soMaterial } };   /* util: o js/elefamilias4.js usa */
  global.EleFamilias3 = EleFamilias3;
  if (typeof module !== "undefined" && module.exports) module.exports = EleFamilias3;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
