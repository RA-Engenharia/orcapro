/* =====================================================================
 * paredeseca.js — PAREDE DE SISTEMA SECO: drywall (chapa de gesso sobre perfil
 * de aço), steel frame (LSF), placa cimentícia, Painel Wall. Motor PURO (ES5,
 * Node-testável). Metros na geometria, milímetros no catálogo.
 *
 * Pedido do Rogério (29/11/2026): "parede de drywall com montante, com tudo do
 * jeito que é feito… steel frame, wood frame, drywall com placa cimentícia, a
 * placa verde, a anti-chama… a chapa com paginação do jeito que é feito".
 *
 * O QUE ESTE MOTOR FAZ
 *   · CATÁLOGO (com a fonte de cada número): chapas de gesso ST/RU/RF 12,5 e
 *     15 mm, Habito, Glasroc X, placa cimentícia 6–12 mm, OSB, perfis M/G de
 *     drywall e Ue/U de steel frame, lã mineral, sistemas tabelados (73/48 a
 *     150/90, simples, montante duplo, 2 chapas por face).
 *   · QUADRO da parede (como a obra monta): guias em cima e embaixo (a de baixo
 *     interrompida na porta), montantes no espaçamento a partir da ponta,
 *     montante de partida e de chegada, ombreiras dos vãos (alma voltada para o
 *     vão, DUPLAS — Knauf), verga e contraverga de guia passando 15 cm de cada
 *     lado, montantes de bandeira/peitoril, montante duplo no sistema MD.
 *     Cada perfil sai como as CHAPAS DE AÇO do C (alma, abas, enrijecedores) —
 *     é isso que se vê ao cortar a parede no 3D.
 *   · PAGINAÇÃO das chapas: na vertical, largura do módulo (1,20 m), começando
 *     na ponta, junta sempre sobre montante; a outra face e a 2ª camada
 *     DEFASADAS (meia chapa arredondada ao espaçamento); nenhuma junta na linha
 *     do batente (a chapa passa por cima do vão, recortada em L — desenho da
 *     Knauf); pé-direito maior que a chapa: junta horizontal desencontrada entre
 *     chapas vizinhas. Folga de 10 mm no piso.
 *   · QUANTITATIVO: chapas (m² e unidades de compra), montante e guia (m e
 *     barras de 3 m), parafusos, fita, massa, banda acústica, lã — consumos do
 *     fabricante citados; SINAPI só código que EXISTE na base (o teste confere).
 *
 * O QUE NÃO FAZ: desenhar as camadas (chapa, pintura) — isso é do
 * js/paredecamadas.js, que fatia a parede e dobra o canto. Aqui é o que fica
 * DENTRO (os perfis) e as JUNTAS das chapas (linhas da paginação).
 *
 * FONTES (pesquisa de 29/11/2026, PDFs dos fabricantes; detalhe em
 * OrcaPRO-pesquisa/paredes-secas-catalogo.md, fora do repositório):
 *   PL-MAN Placo, Sistemas Placostil — Manual de especificação e instalação (2013)
 *   PL-CAT Placo, Catálogo de Produtos ed. 4 (set/2025)
 *   KN     Knauf, Folheto Técnico Paredes (04/2014)
 *   SIN    Caixa, SINAPI Caderno Técnico Paredes em Drywall (07/2023)
 *   ABD    Associação Drywall (chapas, perfis)
 *   BL     Brasilit, Boletim Técnico Placa Cimentícia; ET Eternit, Eterplac / Painel Wall
 *   LP     LP Brasil, OSB APA Plus e Manual CES
 * Onde a fonte não diz e o número é ADOTADO, está escrito "adotado".
 *
 * Teste: node tools/test-paredeseca.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function num(v, d) { var n = typeof v === "number" ? v : parseFloat(v); return isFinite(n) ? n : (d == null ? 0 : d); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function r4(v) { return Math.round(num(v) * 1e4) / 1e4; }
  function r6(v) { return Math.round(num(v) * 1e6) / 1e6; }
  var ACO = 7850;   /* kg/m³ — aço (NBR 6120:2019 Tabela 1, 78,5 kN/m³) */

  /* ================================================================ CATÁLOGO */
  /* CHAPAS — e (mm), larg (m), comp (m, comerciais), pesoM2 (kg/m²), mat3d/hach (desenho), espacMax (m, quando o fabricante limita) */
  var CHAPAS = {
    chapa_st_125: { rotulo: "Chapa de gesso ST 12,5 mm (standard)", tipo: "gesso", e: 12.5, larg: 1.2, comp: [1.8, 2.4, 3.0], pesoM2: 8.35, mat3d: "chapaST", hach: "gesso",
      fonte: "PL-MAN p.8 (8,00 a 8,35 kg/m²; vale o maior). Cartão cinza: PL-CAT p.5 (o SINAPI 39413 diz branca)" },
    chapa_st_15: { rotulo: "Chapa de gesso ST 15 mm (standard)", tipo: "gesso", e: 15, larg: 1.2, comp: [1.8, 2.4], pesoM2: 11.5, mat3d: "chapaST", hach: "gesso", fonte: "PL-MAN p.8" },
    chapa_ru_125: { rotulo: "Chapa de gesso RU 12,5 mm (resistente à umidade, verde)", tipo: "gesso", e: 12.5, larg: 1.2, comp: [1.8, 2.4, 3.0], pesoM2: 8.6, mat3d: "chapaRU", hach: "gesso", espacMax: 0.40,
      fonte: "PL-MAN p.8 (peso) e p.21 (montante a no máximo 400 mm com RU); cartão verde: PL-CAT p.9 e ABD" },
    chapa_ru_15: { rotulo: "Chapa de gesso RU 15 mm (resistente à umidade, verde)", tipo: "gesso", e: 15, larg: 1.2, comp: [2.4], pesoM2: 11.8, mat3d: "chapaRU", hach: "gesso", espacMax: 0.40, fonte: "PL-MAN p.8 e p.21" },
    chapa_rf_125: { rotulo: "Chapa de gesso RF 12,5 mm (resistente ao fogo, rosa)", tipo: "gesso", e: 12.5, larg: 1.2, comp: [1.8, 2.4, 3.0], pesoM2: 9.35, mat3d: "chapaRF", hach: "gesso",
      fonte: "PL-MAN p.8; cartão rosa: PL-CAT p.11 e ABD" },
    chapa_rf_15: { rotulo: "Chapa de gesso RF 15 mm (resistente ao fogo, rosa)", tipo: "gesso", e: 15, larg: 1.2, comp: [2.4], pesoM2: 11.76, mat3d: "chapaRF", hach: "gesso", fonte: "PL-MAN p.8" },
    chapa_habito_125: { rotulo: "Chapa de gesso alta resistência a impacto 12,5 mm (tipo Habito)", tipo: "gesso", e: 12.5, larg: 1.2, comp: [2.0], pesoM2: 12, mat3d: "chapaST", hach: "gesso", fonte: "PL-CAT p.21" },
    chapa_glasroc_125: { rotulo: "Placa de gesso com véu de vidro 12,5 mm (área externa, tipo Glasroc X)", tipo: "glassmat", e: 12.5, larg: 1.2, comp: [2.4], pesoM2: 12, mat3d: "glassmat", hach: "cimenticia",
      fonte: "PL-CAT p.25 e ficha Glasroc X (10,5 a 12 kg/m²; vale o maior)" },
    /* PLACA CIMENTÍCIA — o peso é o da Eternit (o maior entre Eternit e Brasilit na mesma espessura: a carga fica do lado seguro) */
    cimenticia_6: { rotulo: "Placa cimentícia 6 mm", tipo: "cimenticia", e: 6, larg: 1.2, comp: [2.0, 2.4, 3.0], pesoM2: 10.2, mat3d: "cimenticia", hach: "cimenticia", junta: 3, espacMax: 0.30,
      fonte: "ET-EP p.3 (10,2 kg/m²; Brasilit 9,2); montante a 300 mm: ET-CI p.14; junta ≥ 3 mm: ET-EP p.2" },
    cimenticia_8: { rotulo: "Placa cimentícia 8 mm", tipo: "cimenticia", e: 8, larg: 1.2, comp: [2.0, 2.4, 3.0], pesoM2: 13.6, mat3d: "cimenticia", hach: "cimenticia", junta: 3, espacMax: 0.40, fonte: "ET-EP p.3 (Brasilit 12,2); ET-CI p.14" },
    cimenticia_10: { rotulo: "Placa cimentícia 10 mm", tipo: "cimenticia", e: 10, larg: 1.2, comp: [2.0, 2.4, 3.0], pesoM2: 17.0, mat3d: "cimenticia", hach: "cimenticia", junta: 3, espacMax: 0.40, fonte: "ET-EP p.3 (Brasilit 15,3); ET-CI p.14" },
    cimenticia_12: { rotulo: "Placa cimentícia 12 mm", tipo: "cimenticia", e: 12, larg: 1.2, comp: [2.4, 3.0], pesoM2: 20.4, mat3d: "cimenticia", hach: "cimenticia", junta: 3, espacMax: 0.40, fonte: "ET-EP p.3 (Brasilit 18,4); ET-CI p.14" },
    /* OSB — peso por m² DERIVADO do peso da placa (LP APA Plus) ÷ 2,88 m² */
    osb_95: { rotulo: "OSB 9,5 mm", tipo: "osb", e: 9.5, larg: 1.2, comp: [2.4], pesoM2: 6.1, mat3d: "osb", hach: "osb", fonte: "LP-APA: 17,7 kg/placa 1,20 × 2,40 (6,1 kg/m² derivado)" },
    osb: { rotulo: "OSB 11,1 mm", tipo: "osb", e: 11.1, larg: 1.2, comp: [2.4], pesoM2: 7.1, mat3d: "osb", hach: "osb", fonte: "LP-APA: 20,4 kg/placa (7,1 kg/m² derivado); montante a no máximo 600 mm: LP-CES" },
    osb_151: { rotulo: "OSB 15,1 mm", tipo: "osb", e: 15.1, larg: 1.2, comp: [2.4], pesoM2: 9.5, mat3d: "osb", hach: "osb", fonte: "LP-APA: 27,3 kg/placa (derivado)" },
    osb_183: { rotulo: "OSB 18,3 mm", tipo: "osb", e: 18.3, larg: 1.2, comp: [2.4], pesoM2: 11.7, mat3d: "osb", hach: "osb", fonte: "LP-APA: 33,7 kg/placa (derivado)" }
  };

  /* PERFIS — alma (mm, a medida que atravessa a parede), aba (mm, ao longo da parede), enr (enrijecedor), t (chapa, mm), peso (kg/m) */
  function pesoDerivado(p) { return r4((num(p.alma) + 2 * num(p.aba) + 2 * num(p.enr || 0)) / 1000 * num(p.t) / 1000 * ACO); }
  var PERFIS = {
    M48: { rotulo: "Montante M48", sist: "drywall", papel: "montante", alma: 46.5, aba: 36, enr: 7, t: 0.5, peso: 0.49, barra: 3.0, sinapi: null, fonte: "PL-MAN p.9: alma 46,5, abas 37/35 (média 36), enrijecedor 7, chapa 0,50 mm Z275 (ABD), 0,49 kg/m" },
    M70: { rotulo: "Montante M70", sist: "drywall", papel: "montante", alma: 68.5, aba: 36, enr: 7, t: 0.5, peso: 0.58, barra: 3.0, fonte: "PL-MAN p.9; 0,58 kg/m" },
    M90: { rotulo: "Montante M90", sist: "drywall", papel: "montante", alma: 88.5, aba: 36, enr: 7, t: 0.5, peso: 0.70, barra: 3.0, fonte: "PL-MAN p.9; 0,70 kg/m" },
    G48: { rotulo: "Guia G48", sist: "drywall", papel: "guia", alma: 48, aba: 30, enr: 0, t: 0.5, peso: 0.40, barra: 3.0, sinapi: "39418", fonte: "PL-MAN p.9; 0,40 kg/m; insumo SINAPI 39418" },
    G70: { rotulo: "Guia G70", sist: "drywall", papel: "guia", alma: 70, aba: 30, enr: 0, t: 0.5, peso: 0.49, barra: 3.0, sinapi: "39419", fonte: "PL-MAN p.9; 0,49 kg/m; insumo SINAPI 39419" },
    G90: { rotulo: "Guia G90", sist: "drywall", papel: "guia", alma: 90, aba: 30, enr: 0, t: 0.5, peso: 0.58, barra: 3.0, sinapi: "39420", fonte: "PL-MAN p.9; 0,58 kg/m; insumo SINAPI 39420" },
    /* STEEL FRAME — o peso por metro NÃO está nos catálogos abertos: sai DERIVADO da seção desenvolvida × chapa × 7850 kg/m³ */
    Ue90: { rotulo: "Montante Ue 90×40×12 #0,95", sist: "steelframe", papel: "montante", alma: 90, aba: 40, enr: 12, t: 0.95, barra: 6.0, fonte: "ET-CI p.9 e LP-CES p.17 (seção); chapa 0,95 mm Z275 (PL-CAT p.36); peso derivado" },
    Ue140: { rotulo: "Montante Ue 140×40×12 #0,95", sist: "steelframe", papel: "montante", alma: 140, aba: 40, enr: 12, t: 0.95, barra: 6.0, fonte: "ET-CI p.9; peso derivado" },
    Ue200: { rotulo: "Montante Ue 200×40×12 #1,25", sist: "steelframe", papel: "montante", alma: 200, aba: 40, enr: 12, t: 1.25, barra: 6.0, fonte: "ET-CI p.9 (0,95 a 3,0 mm; 1,25 adotado para a alma de 200)" },
    U92: { rotulo: "Guia U 92×38 #0,95", sist: "steelframe", papel: "guia", alma: 92, aba: 38, enr: 0, t: 0.95, barra: 6.0, fonte: "ET-CI p.9; peso derivado" },
    U142: { rotulo: "Guia U 142×38 #0,95", sist: "steelframe", papel: "guia", alma: 142, aba: 38, enr: 0, t: 0.95, barra: 6.0, fonte: "ET-CI p.9; peso derivado" },
    U202: { rotulo: "Guia U 202×38 #1,25", sist: "steelframe", papel: "guia", alma: 202, aba: 38, enr: 0, t: 1.25, barra: 6.0, fonte: "ET-CI p.9; peso derivado" }
  };
  Object.keys(PERFIS).forEach(function (k) { var p = PERFIS[k]; if (p.peso == null) { p.peso = pesoDerivado(p); p.pesoDerivado = true; } });
  var GUIA_DE = { M48: "G48", M70: "G70", M90: "G90", Ue90: "U92", Ue140: "U142", Ue200: "U202" };

  /* LÃ MINERAL na cavidade — densidade em kg/m³ */
  var LAS = {
    lv50: { rotulo: "Lã de vidro 50 mm", e: 50, dens: 10, fonte: "PL-CAT p.28 (o catálogo escreve 10 kg/m²; o peso do rolo só fecha com 10 kg/m³)" },
    lv70: { rotulo: "Lã de vidro 70 mm", e: 70, dens: 10, fonte: "PL-CAT p.28" },
    lv100: { rotulo: "Lã de vidro 100 mm", e: 100, dens: 10, fonte: "PL-CAT p.28" },
    lr51: { rotulo: "Lã de rocha 51 mm", e: 51, dens: 32, fonte: "ET-LR (32 kg/m³)" },
    lr75: { rotulo: "Lã de rocha 75 mm", e: 75, dens: 32, fonte: "ET-LR (32 kg/m³)" }
  };

  /* SISTEMAS DE DRYWALL tabelados (PL-MAN p.14–16, Placostil): chave "total/montante/espaçamento[/MD]" com chapa 12,5 (1 ou 2 por face) ou 15.
     alt = altura máxima (m); peso (kg/m²) sem lã e com ST; db = [sem lã, com lã] (Rw); fogo = [ST/RU, RF] min. Divergência KN × PL anotada. */
  var SISTEMAS = {
    "73/48/600": { alt: 2.50, peso: 20, db: [36, 43], fogo: [30, 30] }, "73/48/400": { alt: 2.70, peso: 20, db: [36, 43], fogo: [30, 30] },
    "78/48/600": { alt: 2.60, peso: 26, db: [37, 45], fogo: [30, 60] }, "78/48/400": { alt: 2.80, peso: 26, db: [37, 45], fogo: [30, 60] },
    "95/70/600": { alt: 3.00, peso: 20, db: [40, 47], fogo: [30, 30] }, "95/70/400": { alt: 3.30, peso: 20, db: [40, 47], fogo: [30, 30] },
    "100/70/600": { alt: 3.10, peso: 26, db: [39, 46], fogo: [30, 60] }, "100/70/400": { alt: 3.40, peso: 27, db: [39, 46], fogo: [30, 60] },
    "115/90/600": { alt: 3.50, peso: 20, db: [42, 47], fogo: [30, 30] }, "115/90/400": { alt: 3.85, peso: 21, db: [42, 47], fogo: [30, 30] },
    "120/90/600": { alt: 3.60, peso: 26, db: [43, 48], fogo: [30, 60] }, "120/90/400": { alt: 3.95, peso: 27, db: [43, 48], fogo: [30, 60] },
    "73/48/600/MD": { alt: 2.90, peso: 21, db: [36, 43], fogo: [30, 30] }, "73/48/400/MD": { alt: 3.25, peso: 21, db: [36, 43], fogo: [30, 30] },
    "95/70/600/MD": { alt: 3.60, peso: 21, db: [40, 47], fogo: [30, 30] }, "95/70/400/MD": { alt: 4.05, peso: 22, db: [40, 47], fogo: [30, 30] },
    "115/90/600/MD": { alt: 4.15, peso: 21, db: [42, 47], fogo: [30, 30] }, "115/90/400/MD": { alt: 4.60, peso: 22, db: [42, 47], fogo: [30, 30] },
    "98/48/600": { alt: 2.90, peso: 36, db: [42, 50], fogo: [60, 90] }, "98/48/400": { alt: 3.20, peso: 37, db: [44, 50], fogo: [60, 90] },
    "108/48/600": { alt: 3.00, peso: 49, db: [45, 51], fogo: [90, 120] }, "108/48/400": { alt: 3.30, peso: 49, db: [45, 51], fogo: [90, 120] },
    "120/70/600": { alt: 3.70, peso: 36, db: [46, 54], fogo: [60, 90] }, "120/70/400": { alt: 4.10, peso: 37, db: [46, 54], fogo: [60, 90] },
    "130/70/600": { alt: 3.80, peso: 49, db: [47, 53], fogo: [90, 120] }, "130/70/400": { alt: 4.20, peso: 50, db: [47, 53], fogo: [90, 120] },
    "140/90/600": { alt: 4.20, peso: 37, db: [47, 55], fogo: [60, 90] }, "140/90/400": { alt: 4.60, peso: 37, db: [47, 55], fogo: [60, 90] },
    "150/90/600": { alt: 4.30, peso: 49, db: [48, 56], fogo: [90, 120] }, "150/90/400": { alt: 4.70, peso: 50, db: [48, 56], fogo: [90, 120] },
    "98/48/600/MD": { alt: 3.50, peso: 37, db: [44, 50], fogo: [60, 90] }, "98/48/400/MD": { alt: 3.80, peso: 38, db: [44, 50], fogo: [60, 90] },
    /* 108/48/400/MD: Knauf 3,50 m × Placo 4,00 m — vale o MENOR (a altura máxima é limite de segurança) */
    "108/48/600/MD": { alt: 3.50, peso: 50, db: [45, 51], fogo: [90, 120], nota: "Knauf 3,50 m × Placo 3,60 m: vale o menor" },
    "108/48/400/MD": { alt: 3.50, peso: 50, db: [45, 51], fogo: [90, 120], nota: "Knauf 3,50 m × Placo 4,00 m: vale o menor" },
    "120/70/600/MD": { alt: 4.40, peso: 43, db: [46, 54], fogo: [60, 90] }, "120/70/400/MD": { alt: 4.80, peso: 38, db: [46, 54], fogo: [60, 90] },
    "140/90/600/MD": { alt: 5.00, peso: 38, db: [47, 55], fogo: [60, 90] }, "140/90/400/MD": { alt: 5.00, peso: 39, db: [47, 55], fogo: [60, 90], nota: "Knauf 5,00 m × Placo 5,50 m: vale o menor" }
  };
  var SISTEMAS_FONTE = "PL-MAN p.14–16 (Placostil; ensaios IPT) conferido com KN p.3–9 (Knauf W111/W112)";

  /* CONSUMO por m² de parede (PL-MAN p.21; KN p.3 e p.7): parafusos chapa-perfil, metal-metal, massa, fita — sem perda (a perda de 5% dos fabricantes vai à parte) */
  function consumo(chapasPorFace, espac, md) {
    var c400 = espac < 0.5;
    var p1 = chapasPorFace >= 2 ? 6 : (c400 ? 30 : 22), p2 = chapasPorFace >= 2 ? (c400 ? 30 : 22) : 0;
    return { parafuso25: p1, parafuso35: p2, metalMetal: md ? (c400 ? 10 : 6) : 2, massaKg: chapasPorFace >= 2 ? 1.88 : 0.94, fitaM: 2.80,
             fonte: "PL-MAN p.21 (consumo por m² de parede; massa Placomix; 2 chapas/face com espaçamento 400: parafuso 35 pela mesma proporção de 1 chapa — adotado)" };
  }

  /* SINAPI — só código que EXISTE na base (tools/test-paredeseca.js confere código, unidade e descrição) */
  var SINAPI = {
    "1+1": { semVao: "96358", vaoMaior6: "96359", vaoMenor6: "104718" },
    "2+2": { semVao: "96366", vaoMaior6: "96367", vaoMenor6: "104722" },
    "1+2": { semVao: "96362", vaoMaior6: "96363", vaoMenor6: "104720" },
    "1+0": { semVao: "96370", vaoMaior6: "96371", vaoMenor6: "104724" },
    la_vidro: "104725", la_pet: "104726", reforcoMetalico: "96373", reforcoMadeira: "96374"
  };

  /* ================================================================ PARÂMETROS */
  var PADRAO = { sistema: "drywall", montante: "M70", espac: 0.60, md: false, la: null, folgaPiso: 0.010, folgaTeto: 0.0, montanteMenor: 0.010, vergaPasse: 0.15, ombreiraDupla: true };
  function params(s) {
    var P = {}, k; for (k in PADRAO) if (Object.prototype.hasOwnProperty.call(PADRAO, k)) P[k] = PADRAO[k];
    if (s && typeof s === "object") for (k in s) if (Object.prototype.hasOwnProperty.call(s, k) && s[k] != null) P[k] = s[k];
    if (!PERFIS[P.montante]) P.montante = P.sistema === "steelframe" ? "Ue90" : "M70";
    P.guia = PERFIS[P.guia] ? P.guia : GUIA_DE[P.montante];
    P.espac = Math.max(0.2, Math.min(0.8, num(P.espac, 0.6)));
    if (P.la && !LAS[P.la]) P.la = null;
    return P;
  }

  /* ================================================================ PERFIL → CHAPAS DE AÇO
   * Montante (C): ocupa u∈[ua, ua+aba] e w∈[wc−alma/2, wc+alma/2], de y0 a y1. `abre` = +1 → o C abre para +u (a alma fica em ua).
   * Guia (U): ocupa u∈[u0, u1], w na alma, y∈[yb, yb+aba] (inferior: abre para cima) ou [yt−aba, yt] (superior: abre para baixo). */
  function placasMontante(ua, aba, alma, enr, t, wc, y0, y1, abre) {
    var a = aba / 1000, h = alma / 1000, e = enr / 1000, s = t / 1000, out = [];
    var uAlma0 = abre > 0 ? ua : ua + a - s, uFim0 = abre > 0 ? ua + a - s : ua;
    out.push({ u0: uAlma0, u1: uAlma0 + s, y0: y0, y1: y1, w0: wc - h / 2, w1: wc + h / 2 });          /* alma */
    out.push({ u0: ua, u1: ua + a, y0: y0, y1: y1, w0: wc - h / 2, w1: wc - h / 2 + s });               /* aba de um lado */
    out.push({ u0: ua, u1: ua + a, y0: y0, y1: y1, w0: wc + h / 2 - s, w1: wc + h / 2 });               /* aba do outro */
    if (e > 0) {
      out.push({ u0: uFim0, u1: uFim0 + s, y0: y0, y1: y1, w0: wc - h / 2, w1: wc - h / 2 + e });       /* enrijecedores */
      out.push({ u0: uFim0, u1: uFim0 + s, y0: y0, y1: y1, w0: wc + h / 2 - e, w1: wc + h / 2 });
    }
    return out;
  }
  function placasGuia(u0, u1, aba, alma, t, wc, yb, cima) {
    var a = aba / 1000, h = alma / 1000, s = t / 1000, out = [];
    var yAlma = cima ? yb - s : yb, yA0 = cima ? yb - a : yb, yA1 = cima ? yb : yb + a;
    out.push({ u0: u0, u1: u1, y0: yAlma, y1: yAlma + s, w0: wc - h / 2, w1: wc + h / 2 });
    out.push({ u0: u0, u1: u1, y0: yA0, y1: yA1, w0: wc - h / 2, w1: wc - h / 2 + s });
    out.push({ u0: u0, u1: u1, y0: yA0, y1: yA1, w0: wc + h / 2 - s, w1: wc + h / 2 });
    return out;
  }

  /* ================================================================ QUADRO
   * p = { L, H, vaos:[{x0,x1,y0,y1}] (u a partir da ponta inicial), sistema:{…}, camadas:[{id, face, e (m), w0, w1}] (posCamadas: w de −T/2 na
   *       face "fora"), pontas:{ini,fim} }
   * → { ok, params, perfis:[{tipo, perfil, u0,u1,y0,y1, abre}], placas:[{…box, tipo}], chapas:{<camadaIdx>:[{u0,u1,y0,y1,pol?}]},
   *     juntas:[{face, w, a:[u,y], b:[u,y]}], avisos, quant } */
  function gerar(p) {
    var P = params(p.sistema), L = num(p.L), H = num(p.H), avisos = [];
    if (!(L > 0.05 && H > 0.05)) return { ok: false, motivo: "Parede curta demais para o quadro." };
    var M = PERFIS[P.montante], G = PERFIS[P.guia];
    var cam = arr(p.camadas), kN = cam.filter(function (k) { return k.face === "nucleo"; })[0];
    var wc = kN ? (num(kN.w0) + num(kN.w1)) / 2 : 0;
    var aba = M.aba / 1000, ga = G.aba / 1000;
    var vaos = arr(p.vaos).map(function (v) { return { x0: Math.max(0, num(v.x0)), x1: Math.min(L, num(v.x1)), y0: Math.max(0, num(v.y0)), y1: Math.min(H, num(v.y1)) }; })
      .filter(function (v) { return v.x1 - v.x0 > 0.05 && v.y1 - v.y0 > 0.05; }).sort(function (a, b) { return a.x0 - b.x0; });
    var perfis = [];
    var yM0 = ga - 0.0, yM1 = H - num(P.montanteMenor, 0.01);   /* o montante entra na guia de baixo e fica 8–10 mm menor que o pé-direito (PL-MAN p.17) */
    yM0 = 0.0;
    /* o montante do módulo cai DENTRO do vão quando o EIXO dele está no vão, longe das ombreiras (senão a ombreira já faz o papel) */
    function dentroDeVao(u0, u1) { var m = (u0 + u1) / 2; for (var i = 0; i < vaos.length; i++) { var v = vaos[i]; if (m > v.x0 + aba && m < v.x1 - aba) return v; } return null; }
    /* 1) OMBREIRAS: alma voltada para o vão, dupla (KN p.18) — independentes da modulação (PL-MAN p.18) */
    var ocupado = [];
    vaos.forEach(function (v) {
      perfis.push({ tipo: "ombreira", perfil: P.montante, u0: v.x0 - aba, u1: v.x0, y0: yM0, y1: yM1, abre: -1 });
      perfis.push({ tipo: "ombreira", perfil: P.montante, u0: v.x1, u1: v.x1 + aba, y0: yM0, y1: yM1, abre: 1 });
      if (P.ombreiraDupla) {
        perfis.push({ tipo: "ombreira-reforco", perfil: P.montante, u0: v.x0 - 2 * aba, u1: v.x0 - aba, y0: yM0, y1: yM1, abre: 1 });
        perfis.push({ tipo: "ombreira-reforco", perfil: P.montante, u0: v.x1 + aba, u1: v.x1 + 2 * aba, y0: yM0, y1: yM1, abre: -1 });
      }
      ocupado.push([v.x0 - (P.ombreiraDupla ? 2 : 1) * aba - 0.03, v.x1 + (P.ombreiraDupla ? 2 : 1) * aba + 0.03]);
      /* VERGA: guia por cima do vão, passando 15 cm de cada lado (KN p.18: guia dobrada ≥ 15 cm; PL-MAN p.18: verga de guia fixada com TRPF13) */
      var vp = num(P.vergaPasse, 0.15);
      perfis.push({ tipo: "verga", perfil: P.guia, u0: Math.max(0, v.x0 - vp), u1: Math.min(L, v.x1 + vp), y0: v.y1, y1: v.y1 + ga, cima: false });
      /* CONTRAVERGA da janela: a mesma guia no peitoril — a regra escrita existe só para porta (pesquisa 29/11): ADOTADA a mesma */
      if (v.y0 > 0.05) perfis.push({ tipo: "contraverga", perfil: P.guia, u0: Math.max(0, v.x0 - vp), u1: Math.min(L, v.x1 + vp), y0: v.y0 - ga, y1: v.y0, cima: true, adotado: true });
    });
    function livre(u0, u1) { for (var i = 0; i < ocupado.length; i++) if (u1 > ocupado[i][0] && u0 < ocupado[i][1]) return false; return true; }
    /* 2) MONTANTES na modulação, a partir da ponta inicial: o de partida (u=0) abre para dentro; o de chegada (u=L) também */
    /* ⚠ o EIXO do montante fica na linha do módulo (k × espaçamento): é ali que cai a junta da chapa de 1,20 — com a borda na linha,
       a junta ficava na beira da aba (1ª versão, pega pelo teste [pagina]). Partida e chegada encostam nas pontas. */
    var us = [0], u;
    for (u = P.espac; u + aba / 2 < L - aba - 0.02; u += P.espac) us.push(u - aba / 2);
    us.push(L - aba);
    us.forEach(function (ua, i) {
      var ub = ua + aba, ini = i === 0, fim = i === us.length - 1;
      var abre = fim ? -1 : 1;
      /* ⚠ o vão ANTES da ombreira: o montante do módulo que cai no vão vira bandeira/peitoril — testado depois, ele sumia (teste [vao]) */
      var v = dentroDeVao(ua, ub);
      if (!v && !livre(ua, ub) && !ini && !fim) return;    /* colado na ombreira: a ombreira já é o montante ali */
      if (v) {
        /* dentro do vão: montante de BANDEIRA (da verga ao teto) e, na janela, de PEITORIL (do piso à contraverga) */
        if (yM1 - (v.y1 + ga) > 0.05) perfis.push({ tipo: "bandeira", perfil: P.montante, u0: ua, u1: ub, y0: v.y1 + ga, y1: yM1, abre: abre });
        if (v.y0 - ga > 0.05) perfis.push({ tipo: "peitoril", perfil: P.montante, u0: ua, u1: ub, y0: yM0, y1: v.y0 - ga, abre: abre });
        return;
      }
      perfis.push({ tipo: ini ? "partida" : (fim ? "chegada" : "montante"), perfil: P.montante, u0: ua, u1: ub, y0: yM0, y1: yM1, abre: abre });
      /* MONTANTE DUPLO (sistema MD): o segundo encostado, solidarizado a cada 500 mm (PL-MAN p.17) */
      if (P.md && !ini && !fim) perfis.push({ tipo: "montante-duplo", perfil: P.montante, u0: ub, u1: ub + aba, y0: yM0, y1: yM1, abre: -1 });
    });
    /* 3) GUIAS: em cima corrida; embaixo interrompida nas portas (vão que começa no piso) */
    perfis.push({ tipo: "guia-sup", perfil: P.guia, u0: 0, u1: L, y0: H - ga, y1: H, cima: true });
    var g0 = 0;
    vaos.filter(function (v) { return v.y0 < 0.05; }).forEach(function (v) { if (v.x0 - g0 > 0.02) perfis.push({ tipo: "guia-inf", perfil: P.guia, u0: g0, u1: v.x0, y0: 0, y1: ga, cima: false }); g0 = v.x1; });
    if (L - g0 > 0.02) perfis.push({ tipo: "guia-inf", perfil: P.guia, u0: g0, u1: L, y0: 0, y1: ga, cima: false });

    /* as chapas de aço de cada perfil (o que o corte mostra) */
    var placas = [];
    perfis.forEach(function (q) {
      var pf = PERFIS[q.perfil];
      var ls = /^guia|verga|contraverga/.test(q.tipo) ? placasGuia(q.u0, q.u1, pf.aba, pf.alma, pf.t, wc, q.cima ? q.y1 : q.y0, !!q.cima)
                                                       : placasMontante(q.u0, pf.aba, pf.alma, pf.enr, pf.t, wc, q.y0, q.y1, q.abre);
      ls.forEach(function (b) { b.tipo = q.tipo; placas.push(b); });
    });

    /* 4) PAGINAÇÃO das chapas — por camada de chapa, face a face */
    var chapas = {}, juntas = [], defas = Math.max(P.espac, Math.round(0.6 / P.espac) * P.espac);
    var porFace = { fora: 0, dentro: 0 };
    cam.forEach(function (k, idx) {
      var ch = CHAPAS[k.id]; if (!ch || k.face === "nucleo") return;
      if (ch.espacMax && P.espac > ch.espacMax + 1e-6) avisos.push(ch.rotulo + ": o fabricante pede montante a no máximo " + Math.round(ch.espacMax * 1000) + " mm (o tipo está com " + Math.round(P.espac * 1000) + ").");
      var ordemFace = porFace[k.face] = (porFace[k.face] || 0) + 1;            /* 1ª, 2ª camada de chapa daquela face, na ordem da lista (fora: de fora para dentro) */
      var off0 = (k.face === "dentro" ? defas : 0) + (ordemFace - 1) * (defas / (P.espac > 0.5 ? 1 : 2));
      var lg = num(ch.larg, 1.2), jt = num(ch.junta, 0) / 1000;
      var hMax = Math.max.apply(null, arr(ch.comp).length ? ch.comp : [2.4]);
      /* nenhuma junta na linha do batente: se cair a menos de 5 cm do x0/x1 de um vão, desloca a paginação um espaçamento (até achar) */
      var off = off0 % lg, tent;
      for (tent = 0; tent < 6; tent++) {
        var bate = false;
        for (var x = -off; x < L + 1e-6; x += lg) { if (x <= 1e-6 || x >= L - 1e-6) continue; vaos.forEach(function (v) { if (Math.abs(x - v.x0) < 0.05 || Math.abs(x - v.x1) < 0.05) bate = true; }); }
        if (!bate) break;
        off = (off + P.espac) % lg;
      }
      if (tent === 6) avisos.push("Camada " + ch.rotulo + " (" + k.face + "): não achei paginação sem junta na linha do batente.");
      var y0c = num(P.folgaPiso, 0.01), y1c = H - num(P.folgaTeto, 0), lista = [], col = 0;
      for (var xa = -off; xa < L - 1e-6; xa += lg, col++) {
        var a0 = Math.max(0, xa), a1 = Math.min(L, xa + lg);
        if (a1 - a0 < 0.005) continue;
        /* pé-direito maior que a chapa: junta horizontal, desencontrada entre colunas vizinhas (meia chapa) */
        var cortes = [y0c];
        if (y1c - y0c > hMax + 1e-6) { var yj = y0c + (col % 2 ? hMax / 2 : hMax); while (yj < y1c - 0.05) { cortes.push(yj); yj += hMax; } }
        cortes.push(y1c);
        for (var r = 0; r + 1 < cortes.length; r++) {
          var rc = { u0: r6(a0 + (a0 > 0 ? jt / 2 : 0)), u1: r6(a1 - (a1 < L ? jt / 2 : 0)), y0: r6(cortes[r]), y1: r6(cortes[r + 1]), inteira: Math.abs((a1 - a0) - lg) < 1e-6 && r === 0 && cortes.length === 2 };
          var furos = vaos.filter(function (v) { return v.x1 > rc.u0 + 1e-6 && v.x0 < rc.u1 - 1e-6 && v.y1 > rc.y0 + 1e-6 && v.y0 < rc.y1 - 1e-6; });
          if (furos.length) rc.pol = recorte(rc, furos);
          if (rc.pol === null) continue;                    /* a chapa cai inteira dentro do vão */
          lista.push(rc);
        }
        if (xa > 1e-6 && xa < L - 1e-6) juntas.push({ face: k.face, camada: k.id, idx: idx, w: k.face === "fora" ? num(k.w0) : num(k.w1), u: r6(xa), y0: y0c, y1: y1c, vaos: vaos });
      }
      chapas[idx] = { camada: k.id, face: k.face, chapa: k.id, lista: lista, off: r6(off) };
    });

    /* 5) LÃ MINERAL: mantas da espessura do produto entre os montantes (centradas na cavidade), fora dos vãos */
    var mantas = [];
    if (P.la && LAS[P.la]) {
      var eLa = Math.min(LAS[P.la].e / 1000, M.alma / 1000 - 0.002);
      var verts = perfis.filter(function (q) { return !/^guia|verga|contraverga/.test(q.tipo); }).map(function (q) { return [q.u0, q.u1]; }).sort(function (a, b) { return a[0] - b[0]; });
      for (var iv = 0; iv + 1 < verts.length; iv++) {
        var ga0 = verts[iv][1], gb0 = verts[iv + 1][0];
        if (gb0 - ga0 < 0.05) continue;
        var pedacos = [{ u0: ga0, u1: gb0, y0: ga, y1: H - ga }];
        vaos.forEach(function (v) {
          var nov = [];
          pedacos.forEach(function (q) {
            if (v.x1 <= q.u0 || v.x0 >= q.u1 || v.y1 <= q.y0 || v.y0 >= q.y1) { nov.push(q); return; }
            if (v.x0 > q.u0) nov.push({ u0: q.u0, u1: v.x0, y0: q.y0, y1: q.y1 });
            if (v.x1 < q.u1) nov.push({ u0: v.x1, u1: q.u1, y0: q.y0, y1: q.y1 });
            var a2 = Math.max(q.u0, v.x0), b2 = Math.min(q.u1, v.x1);
            if (v.y0 - ga > q.y0) nov.push({ u0: a2, u1: b2, y0: q.y0, y1: v.y0 - ga });
            if (v.y1 + ga < q.y1) nov.push({ u0: a2, u1: b2, y0: v.y1 + ga, y1: q.y1 });
          });
          pedacos = nov;
        });
        pedacos.forEach(function (q) { if (q.u1 - q.u0 > 0.02 && q.y1 - q.y0 > 0.02) mantas.push({ u0: r6(q.u0), u1: r6(q.u1), y0: r6(q.y0), y1: r6(q.y1), w0: r6(wc - eLa / 2), w1: r6(wc + eLa / 2), tipo: "la" }); });
      }
    }

    var res = { ok: true, params: P, L: L, H: H, wc: wc, vaos: vaos, perfis: perfis, placas: placas, chapas: chapas, juntas: juntas, mantas: mantas, avisos: avisos };
    res.quant = quantificar(res, p);
    var sist = SISTEMAS[chaveSistema(p, P)];
    if (sist && H > sist.alt + 1e-6) avisos.push("Pé-direito de " + H.toFixed(2).replace(".", ",") + " m passa da altura máxima do sistema " + chaveSistema(p, P) + " (" + sist.alt.toFixed(2).replace(".", ",") + " m — " + SISTEMAS_FONTE + "). Use montante duplo, espaçamento de 400 ou montante maior.");
    res.sistemaTabela = sist ? { chave: chaveSistema(p, P), dados: sist, fonte: SISTEMAS_FONTE } : null;
    return res;
  }
  /* a chapa (retângulo) menos os vãos → contorno (u, y). L, U ou retângulo cortado. Devolve null se não sobra nada. Vários vãos: um a um
     (a chapa de 1,20 raramente pega dois). Contorno pela grade das arestas: célula fora de todo vão = cheia; o contorno sai pela borda das cheias. */
  function recorte(rc, furos) {
    var xs = [rc.u0, rc.u1], ys = [rc.y0, rc.y1];
    furos.forEach(function (v) { [v.x0, v.x1].forEach(function (x) { if (x > rc.u0 && x < rc.u1) xs.push(x); }); [v.y0, v.y1].forEach(function (y) { if (y > rc.y0 && y < rc.y1) ys.push(y); }); });
    xs.sort(function (a, b) { return a - b; }); ys.sort(function (a, b) { return a - b; });
    var cheia = [], i, j, alguma = false;
    for (i = 0; i + 1 < xs.length; i++) { cheia.push([]); for (j = 0; j + 1 < ys.length; j++) {
      var cx = (xs[i] + xs[i + 1]) / 2, cy = (ys[j] + ys[j + 1]) / 2;
      var ok = !furos.some(function (v) { return cx > v.x0 && cx < v.x1 && cy > v.y0 && cy < v.y1; });
      cheia[i].push(ok); if (ok) alguma = true; } }
    if (!alguma) return null;
    /* a ÁREA vem das células (vale também quando o vão fica todo DENTRO da chapa — um furo, que o contorno de fora não mostra) */
    var aCel = 0;
    for (i = 0; i + 1 < xs.length; i++) for (j = 0; j + 1 < ys.length; j++) if (cheia[i][j]) aCel += (xs[i + 1] - xs[i]) * (ys[j + 1] - ys[j]);
    rc.area = r6(aCel);
    rc.furo = furos.some(function (v) { return v.x0 > rc.u0 + 1e-6 && v.x1 < rc.u1 - 1e-6 && v.y0 > rc.y0 + 1e-6 && v.y1 < rc.y1 - 1e-6; });
    /* arestas da borda das células cheias, encadeadas no sentido anti-horário */
    var ed = [];
    function c(ii, jj) { return ii >= 0 && jj >= 0 && ii < cheia.length && jj < cheia[0].length && cheia[ii][jj]; }
    for (i = 0; i < cheia.length; i++) for (j = 0; j < cheia[0].length; j++) {
      if (!cheia[i][j]) continue;
      if (!c(i, j - 1)) ed.push([[xs[i], ys[j]], [xs[i + 1], ys[j]]]);
      if (!c(i + 1, j)) ed.push([[xs[i + 1], ys[j]], [xs[i + 1], ys[j + 1]]]);
      if (!c(i, j + 1)) ed.push([[xs[i + 1], ys[j + 1]], [xs[i], ys[j + 1]]]);
      if (!c(i - 1, j)) ed.push([[xs[i], ys[j + 1]], [xs[i], ys[j]]]);
    }
    function k(p) { return p[0].toFixed(6) + "," + p[1].toFixed(6); }
    var porIni = {}; ed.forEach(function (e) { (porIni[k(e[0])] = porIni[k(e[0])] || []).push(e); });
    var e0 = ed[0], pol = [e0[0]], atual = e0, usados = 1, guard = 0;
    porIni[k(e0[0])].splice(porIni[k(e0[0])].indexOf(e0), 1);
    while (guard++ < 400) {
      var prox = porIni[k(atual[1])]; if (!prox || !prox.length) break;
      var nx = prox.shift(); if (nx === e0) break;
      pol.push(atual[1]); atual = nx; usados++;
      if (k(atual[1]) === k(e0[0])) break;   /* ⚠ fechou: NÃO repete o 1º ponto — a cópia fazia a limpeza de colineares apagar o canto (teste [vao]) */
    }
    /* tira os vértices colineares (a grade parte as arestas retas) */
    var out = [];
    for (i = 0; i < pol.length; i++) {
      var a = pol[(i + pol.length - 1) % pol.length], b = pol[i], d = pol[(i + 1) % pol.length];
      if (Math.abs((b[0] - a[0]) * (d[1] - b[1]) - (b[1] - a[1]) * (d[0] - b[0])) > 1e-12) out.push([r6(b[0]), r6(b[1])]);
    }
    return out.length >= 3 ? out : null;
  }
  function chaveSistema(p, P) {
    var cam = arr(p.camadas), porFace = { fora: [], dentro: [] };
    cam.forEach(function (k) { if (CHAPAS[k.id] && CHAPAS[k.id].tipo === "gesso" && porFace[k.face]) porFace[k.face].push(CHAPAS[k.id].e); });
    var n = Math.max(porFace.fora.length, porFace.dentro.length); if (!n) return null;
    var e = (porFace.fora[0] || porFace.dentro[0]), malma = { M48: 48, M70: 70, M90: 90 }[P.montante]; if (!malma) return null;
    var tot = Math.round(malma + n * 2 * e);
    return tot + "/" + malma + "/" + Math.round(P.espac * 1000) + (P.md ? "/MD" : "");
  }

  /* ================================================================ QUANTITATIVO */
  function area(pol) { var s = 0; for (var i = 0; i < pol.length; i++) { var a = pol[i], b = pol[(i + 1) % pol.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; }
  function quantificar(res, p) {
    var L = res.L, H = res.H, P = res.params, M = PERFIS[P.montante], G = PERFIS[P.guia];
    var mM = 0, mG = 0, nM = 0, porTipo = {};
    res.perfis.forEach(function (q) {
      var comp = /^guia|verga|contraverga/.test(q.tipo) ? q.u1 - q.u0 : q.y1 - q.y0;
      porTipo[q.tipo] = (porTipo[q.tipo] || 0) + 1;
      if (q.perfil === P.guia) mG += comp; else { mM += comp; nM++; }
    });
    /* ⚠ os vãos JÁ LIMITADOS à parede (revisão 29/11, M3): janela com topo acima da parede tirava área que não existe e trocava a composição (96359 → 104718) */
    var vaosA = arr(res.vaos).reduce(function (s, v) { return s + Math.max(0, num(v.x1) - num(v.x0)) * Math.max(0, num(v.y1) - num(v.y0)); }, 0);
    var areaParede = L * H, areaLiq = Math.max(0, areaParede - vaosA);
    var chapas = [], nFace = { fora: 0, dentro: 0 };
    Object.keys(res.chapas).forEach(function (ix) {
      var cc = res.chapas[ix], ch = CHAPAS[cc.chapa], a = 0;
      cc.lista.forEach(function (rc) { a += rc.area != null ? rc.area : (rc.pol ? area(rc.pol) : (rc.u1 - rc.u0) * (rc.y1 - rc.y0)); });
      var hMax = Math.max.apply(null, ch.comp), nCompra = cc.lista.length, mod = ch.larg * hMax;
      nFace[cc.face] = (nFace[cc.face] || 0) + 1;
      chapas.push({ camada: cc.camada, face: cc.face, rotulo: ch.rotulo, area: r4(a), pecas: cc.lista.length, inteiras: cc.lista.filter(function (rc) { return rc.inteira; }).length,
                    compra: nCompra, modulo: ch.larg + " × " + hMax, peso: r4(a * ch.pesoM2), fonte: ch.fonte });
    });
    var cpf = Math.max(nFace.fora || 0, nFace.dentro || 0), cons = consumo(cpf, P.espac, P.md);
    var la = P.la ? LAS[P.la] : null;
    var pesoPerfis = mM * M.peso + mG * G.peso, pesoChapas = chapas.reduce(function (s, c) { return s + c.peso; }, 0), pesoLa = la ? areaLiq * la.e / 1000 * la.dens : 0;
    var chaveS = (nFace.fora ? (nFace.fora > 1 ? "2" : "1") : "0") + "+" + (nFace.dentro ? (nFace.dentro > 1 ? "2" : "1") : "0");
    if (chaveS === "0+1") chaveS = "1+0"; if (chaveS === "2+1") chaveS = "1+2";
    /* ⚠ composição de drywall só com chapa de GESSO em todas as faces contadas (revisão M2: cimentícia fora + RU dentro levava 96358) */
    var temGesso = chapas.length > 0 && chapas.every(function (c) { return /^chapa_(st|ru|rf|habito)_/.test(c.camada); }), sTab = SINAPI[chaveS], codigo = null, obsS;
    if (P.sistema === "drywall" && temGesso && sTab) {
      codigo = vaosA <= 1e-6 ? sTab.semVao : (areaLiq >= 6 ? sTab.vaoMaior6 : sTab.vaoMenor6);
      obsS = "composição de drywall de uso interno com chapa ST e guias simples; com RU/RF troque o insumo da chapa no analítico";
    } else obsS = "sem composição SINAPI deste sistema: orçar à parte (código nunca inventado)";
    return {
      areaParede: r4(areaParede), areaVaos: r4(vaosA), areaLiquida: r4(areaLiq),
      montante: { perfil: M.rotulo, metros: r4(mM), pecas: nM, barras: Math.ceil(mM / M.barra - 1e-9), porTipo: porTipo, fonte: M.fonte },
      guia: { perfil: G.rotulo, metros: r4(mG), barras: Math.ceil(mG / G.barra - 1e-9), fonte: G.fonte, sinapiInsumo: G.sinapi || null },
      chapas: chapas,
      parafusos: { chapaPerfil25: Math.ceil(areaLiq * cons.parafuso25), chapaPerfil35: Math.ceil(areaLiq * cons.parafuso35), metalMetal: Math.ceil(areaLiq * cons.metalMetal), fonte: cons.fonte },
      massaJuntaKg: r4(areaLiq * cons.massaKg), fitaM: r4(areaLiq * cons.fitaM),
      bandaAcusticaM: r4(res.perfis.filter(function (q) { return q.tipo === "guia-inf" || q.tipo === "guia-sup"; }).reduce(function (s, q) { return s + (q.u1 - q.u0); }, 0) + 2 * H),
      la: la ? { rotulo: la.rotulo, area: r4(areaLiq), sinapi: SINAPI.la_vidro, fonte: la.fonte } : null,
      peso: { perfis: r4(pesoPerfis), chapas: r4(pesoChapas), la: r4(pesoLa), total: r4(pesoPerfis + pesoChapas + pesoLa), porM2: r4(areaLiq > 0 ? (pesoPerfis + pesoChapas + pesoLa) / areaLiq : 0) },
      sinapi: codigo, sinapiObs: obsS, faces: chaveS
    };
  }

  /* ================================================================ DA PAREDE DO MODELADOR
   * A parede do BIM (c) com foto de tipo que traz `seco` (js/alvtipos.js). Mesma convenção do wood frame: u a partir da ponta
   * inicial (0..L), w de −T/2 na face "fora" (posCamadas), y a partir da base. */
  function ehSeca(c) { return !!(c && c.tipo === "parede" && c.tipoParede && c.tipoParede.seco && arr(c.tipoParede.camadas).length); }
  function posCamadas(camadas) {
    var soma = 0, w; arr(camadas).forEach(function (k) { soma += num(k.e, 0); });
    w = -soma / 2;
    return arr(camadas).map(function (k) { var e = num(k.e, 0), o = { id: String(k.id), face: k.face || "", e: e, w0: r6(w), w1: r6(w + e) }; w += e; return o; });
  }
  var _cache = {};
  function paraParede(c, vaos) {
    if (!ehSeca(c)) return null;
    var L = num(c.comprimento, 0), H = num(c.altura, 0);
    var cam = posCamadas(c.tipoParede.camadas);
    /* ⚠ o quadro vai de CORTE a CORTE da união (revisão 29/11, M4): pelo eixo, o montante de partida da que para ficava dentro da
       outra parede e a que passa acabava o quadro antes da chapa. A reta do corte é lida no centro do núcleo. */
    var un = c.uniao || {}, kN = cam.filter(function (k) { return k.face === "nucleo"; })[0], wcF = kN ? (kN.w0 + kN.w1) / 2 * (c.inverterFaces ? -1 : 1) : 0;
    function uCorte(l, padrao) { return l && isFinite(Number(l.c0)) ? Number(l.c0) + num(l.c1, 0) * wcF + L / 2 : padrao; }
    var uI = uCorte(un.ini, 0), uF = uCorte(un.fim, L);
    if (!(uF - uI > 0.1)) { uI = 0; uF = L; }
    var vz = arr(vaos).map(function (v) { return { x0: num(v.x0, 0) + L / 2 - uI, x1: num(v.x1, 0) + L / 2 - uI, y0: num(v.y0, 0), y1: num(v.y1, 0) }; });
    var chave = JSON.stringify([r4(L), r4(H), r4(uI), r4(uF), c.tipoParede.seco, cam.map(function (k) { return [k.id, r4(k.e)]; }), vz.map(function (v) { return [r4(v.x0), r4(v.x1), r4(v.y0), r4(v.y1)]; })]);
    var e = _cache[c.id];
    var pose = { cx: num(c.cx, 0), cy: num(c.cy, 0), cz: num(c.cz, 0), rotY: num(c.rotY, 0), comprimento: L, altura: H, inverterFaces: !!c.inverterFaces };
    if (e && e.chave === chave) { e.res.parede = pose; return e.res; }
    var res = gerar({ L: uF - uI, H: H, vaos: vz, sistema: c.tipoParede.seco, camadas: cam });
    res.parede = pose; res.chave = chave; res.deslocU = uI;
    if (Object.keys(_cache).length > 3000) _cache = {};
    _cache[c.id] = { chave: chave, res: res };
    return res;
  }
  /* caixa local (u, y, w) → centro no mundo + dimensões (BoxGeometry girada em Y por rotY, como o wood frame) */
  function emMundo(par, b, desl) {
    var co = Math.cos(par.rotY), si = Math.sin(par.rotY), L = par.comprimento, sg = par.inverterFaces ? -1 : 1;
    var uc = (b.u0 + b.u1) / 2 + num(desl, 0) - L / 2, wc = (b.w0 + b.w1) / 2 * sg;
    return { x: r6(par.cx + uc * co + wc * si), y: r6(par.cy - par.altura / 2 + (b.y0 + b.y1) / 2), z: r6(par.cz - uc * si + wc * co), rotY: par.rotY,
             comp: r6(b.u1 - b.u0), alt: r6(b.y1 - b.y0), esp: r6(b.w1 - b.w0) };
  }
  /* as JUNTAS das chapas visíveis (a camada de chapa mais de fora de cada face), como segmentos do MUNDO [x,y,z, x,y,z], na face acabada
     + 0,4 mm (a pintura de 0 mm não esconde: na obra a junta tratada some, mas a paginação é o que o projeto executivo quer ver).
     Corta o segmento nos vãos (a junta não atravessa a janela). */
  function juntasMundo(res, T) {
    var par = res.parede; if (!par) return [];
    var co = Math.cos(par.rotY), si = Math.sin(par.rotY), L = par.comprimento, sg = par.inverterFaces ? -1 : 1, base = par.cy - par.altura / 2;
    var ultima = {}; res.juntas.forEach(function (j) { var cur = ultima[j.face]; if (cur == null || (j.face === "fora" ? j.w < cur : j.w > cur)) ultima[j.face] = j.w; });
    var seg = [];
    var dU = num(res.deslocU, 0);
    function P(u, y, w) { var uc = u + dU - L / 2, wc = w * sg; return [par.cx + uc * co + wc * si, base + y, par.cz - uc * si + wc * co]; }
    res.juntas.forEach(function (j) {
      if (Math.abs(j.w - ultima[j.face]) > 1e-9) return;
      var wf = (j.face === "fora" ? -T / 2 - 0.0004 : T / 2 + 0.0004);
      var trechos = [[j.y0, j.y1]];
      arr(j.vaos).forEach(function (v) {
        if (j.u <= v.x0 || j.u >= v.x1) return;
        var nov = []; trechos.forEach(function (t) { if (v.y0 > t[0]) nov.push([t[0], Math.min(t[1], v.y0)]); if (v.y1 < t[1]) nov.push([Math.max(t[0], v.y1), t[1]]); }); trechos = nov;
      });
      trechos.forEach(function (t) { if (t[1] - t[0] > 0.01) { var a = P(j.u, t[0], wf), b = P(j.u, t[1], wf); seg.push(a[0], a[1], a[2], b[0], b[1], b[2]); } });
    });
    return seg;
  }
  /* PLANTA: os perfis cortados à altura h (mundo) como polígonos do aço (o C), no formato dos itens do js/desenho2d.js (k:"montante", aco:true) */
  function plantaPerfis(res, h) {
    var par = res.parede; if (!par) return [];
    var yh = h - (par.cy - par.altura / 2), co = Math.cos(par.rotY), si = Math.sin(par.rotY), L = par.comprimento, sg = par.inverterFaces ? -1 : 1;
    var dU = num(res.deslocU, 0);
    function M(u, w) { u += dU; return [r6(par.cx + (u - L / 2) * co + sg * w * si), r6(par.cz - (u - L / 2) * si + sg * w * co)]; }
    var out = [];
    res.placas.forEach(function (b) {
      if (/^guia|verga|contraverga/.test(b.tipo)) return;
      if (yh < b.y0 || yh > b.y1) return;
      out.push({ k: "montante", aco: true, tipo: b.tipo, pts: [M(b.u0, b.w0), M(b.u1, b.w0), M(b.u1, b.w1), M(b.u0, b.w1)] });
    });
    return out;
  }

  var ParedeSeca = {
    CHAPAS: CHAPAS, PERFIS: PERFIS, LAS: LAS, SISTEMAS: SISTEMAS, SISTEMAS_FONTE: SISTEMAS_FONTE, SINAPI: SINAPI, GUIA_DE: GUIA_DE, PADRAO: PADRAO,
    params: params, consumo: consumo, gerar: gerar, recorte: recorte, chaveSistema: chaveSistema,
    ehSeca: ehSeca, posCamadas: posCamadas, paraParede: paraParede, emMundo: emMundo, juntasMundo: juntasMundo, plantaPerfis: plantaPerfis,
    limparCache: function () { _cache = {}; }
  };
  global.ParedeSeca = ParedeSeca;
  if (typeof module !== "undefined" && module.exports) module.exports = ParedeSeca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
