/* =====================================================================
 * alvunidades.js — CATÁLOGO DAS UNIDADES DE ALVENARIA como são assentadas
 * no Brasil (motor puro, ES5, Node-testável). Metros.
 *
 * Pedido do Rogério (20/10/2026): "Toda modelagem tem de ser do jeito que é
 * executado na obra. Se é tijolo: o de 6 furos, de 8 furos, de 12 — os que
 * se usam no Brasil. Bloco de concreto: todas as famílias; o estrutural tem
 * os alvéolos; bloco de 50 (39 + junta), meio bloco, canaleta… para quando
 * estivermos mostrando uma parede crua, sem reboco."
 *
 * QUEM FAZ O QUÊ
 *   · js/blocos.js      — a família de CONCRETO para a modulação de fiada e o
 *                         PESO de referência das peças (compilação de seis
 *                         fabricantes, com a regra de escolha). Aqui ele é
 *                         REUSADO: a massa do bloco de concreto vem dele.
 *   · js/alvenaria.js   — regras de projeto (verga, contraverga, cinta).
 *   · ESTE ARQUIVO      — todas as unidades (cerâmico de vedação, cerâmico
 *                         estrutural, tijolo maciço, concreto), cada uma com
 *                         a medida REAL, os furos/alvéolos NA ORIENTAÇÃO DE
 *                         ASSENTAMENTO, o código SINAPI conferido na base MG
 *                         06/2026 local e a FONTE; e a GEOMETRIA da peça
 *                         (caixas: casca + septos) para o 3D da parede crua.
 *   · js/alvassentamento.js — a parede inteira: fiadas, amarração, vãos,
 *                         verga/contraverga, cortes, quantitativo e orçamento.
 *
 * CONVENÇÃO DE MEDIDA: largura × altura × comprimento (L × A × C) da peça
 * ASSENTADA — L é a espessura da parede, A a altura da fiada, C o comprimento
 * ao longo da parede. É a ordem da NBR 15270-1, da NBR 6136 e do SINAPI
 * ("(L X A X C)"). ⚠ Exceção que confunde: no tijolo maciço o SINAPI escreve
 * "5 X 10 X 20" e a composição diz "ESPESSURA 10CM" — o 5 é a ALTURA da fiada
 * e o 10 é a largura (o tijolo vai deitado). Aqui fica l = 0,10 e a = 0,05.
 *
 * A ORIENTAÇÃO DOS FUROS (o defeito da textura de 20/10/2026)
 *   · CERÂMICO DE VEDAÇÃO "furos na horizontal" (SINAPI 103328 e família):
 *     os furos correm PARALELOS AO COMPRIMENTO da parede (eixo x da peça). A
 *     seção furada (L × A) só aparece na PONTA da parede, no requadro do vão
 *     e na fiada de amarração do canto. A FACE da parede (z = ±L/2) é cheia.
 *     "Deitado" (SINAPI 103334, 14X9X19) gira a seção (L ↔ A): os furos
 *     continuam paralelos à parede.
 *   · CERÂMICO "furos na vertical" e ESTRUTURAL, CONCRETO (alvéolos): os
 *     furos correm na VERTICAL (eixo y) — é por eles que passa o graute.
 *   · TIJOLO MACIÇO: sem furo (o laminado de 21 furos tem os furos na
 *     vertical, escondidos na junta de assentamento).
 *   Prova: tools/test-alvunidades.js [furos] — com o controle negativo (a
 *   peça girada com o furo na face REPROVA).
 *
 * CANALETA J tem DUAS alturas: `a` é o lado alto e `aBaixo` o lado do apoio da laje (sem `aBaixo`, a − 5 cm). Nas J de
 * concreto de borda alta (27 a 35 / 19) o `a` passa da fiada de propósito. `foraTabela`: medida de fabricante que não está
 * entre as dimensões nominais transcritas da norma — a ficha diz isso ao usuário.
 *
 * DE ONDE VEM CADA NÚMERO (nada inventado)
 *   · existência, nome, número de furos e medida: o INSUMO SINAPI da base
 *     local (descrição da Caixa), conferido por tools/test-alvunidades.js;
 *   · consumo por m²: o COEFICIENTE do insumo na composição SINAPI analítica
 *     MG (data/sinapi-MG-analitico.json) — já com a perda da Caixa;
 *   · concreto: NBR 6136-1:2026 (Tabela 2 famílias, Tabelas 1 e 6 classes, Tabela 4 paredes) via js/blocos.js;
 *   · cerâmico: NBR 15270-1:2023 (Tabelas 3 e 4 dimensões nominais, Tabela 2 paredes);
 *     (conferido em 21/10/2026 no texto das duas edições — cópia NÃO licenciada à RA: só valores,
 *     `exemplarLicenciado: false`; prova: tools/test-alv-normas-2026.js)
 *   · espessura de parede e septo: NBR 15270-1:2023 Tabela 2 / NBR 6136-1:2026 Tabela 4 como
 *     MÍNIMO; a geometria usa o valor de ficha quando há, senão o mínimo da
 *     norma marcado "conferir ficha do fornecedor";
 *   · massa: ficha de fabricante (URL no campo `fontes`); sem ficha, NULO e
 *     "sem fonte — conferir" — a massa CALCULADA pela geometria fica à parte
 *     (`massaCalculada`, com a fórmula), nunca no lugar da publicada.
 *
 * Teste: node tools/test-alvunidades.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) {} }
    return null;
  }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function BL() { return dep("Blocos", "./blocos.js"); }

  var JUNTA = 0.010;   /* 1 cm — a que a modulação brasileira pressupõe (NBR 15270-1 / NBR 6136 / SINAPI) */

  /* ---------------------------------------------------------------- FONTES */
  var FONTES = {
    SINAPI: { doc: "SINAPI — Caixa: insumos e composições MG 06/2026, não desonerado (base local data/sinapi-MG-2026-06.json e data/sinapi-MG-analitico.json)",
              url: "https://www.caixa.gov.br/poder-publico/modernizacao-gestao/sinapi/Paginas/default.aspx" },
    /* ⚠ EDIÇÕES: a NBR 15270-1:2017 foi substituída pela edição 12/2023 e a NBR 6136:2016 foi CANCELADA em 02/2026
       (NBR 6136-1 e 6136-2:2026). Em 21/10/2026 o texto das duas edições vigentes foi conferido contra os valores daqui
       (cópia NÃO licenciada à RA — só valores, nunca o PDF; `exemplarLicenciado: false`): tools/test-alv-normas-2026.js.
       O que a edição nova NÃO traz fica marcado em `conferir`. */
    NBR15270: { doc: "ABNT NBR 15270-1:2023 — Componentes cerâmicos — Blocos e tijolos para alvenaria — Parte 1: Requisitos (publicada em 14/12/2023, cancelou a 2017; valores conferidos no texto em 21/10/2026 — Tabela 2 paredes e resistência, Tabelas 3 e 4 dimensões nominais, itens 5.1 tolerâncias e 5.2 espessuras)",
                exemplarLicenciado: false,
                url: "https://www.normas.com.br/visualizar/abnt-nbr-nm/24627/abnt-nbr15270-1-componentes-ceramicos-blocos-e-tijolos-para-alvenaria-parte-1-requisitos",
                secundaria: { doc: "SUDECAP/PBH — Caderno de encargos cap. 7 (29/08/2024), Tabelas 2 e 4 (NBR 15270-1:2017, edição anterior — a primária 2023 já foi conferida)",
                              url: "https://prefeitura.pbh.gov.br/sites/default/files/estrutura-de-governo/obras-e-infraestrutura/cap07-24-08-29_0.pdf" },
                nota: "a NBR 7170 (tijolo maciço) foi cancelada em 11/2017 e incorporada à 15270 (CBIC). 15270-1:2023, item 5.1: tolerância de largura, altura e comprimento VED/BFS ± 5,0 mm individual e ± 3,0 mm na média, EST ± 3,0 mm individual; itens 5.3 e 5.4: esquadro e planeza ≤ 3,0 mm" },
    NBR6136: { doc: "ABNT NBR 6136-1:2026 — Blocos vazados de concreto para alvenaria — Parte 1: Requisitos (1ª edição, 27/02/2026; cancela e substitui a NBR 6136:2016; a Parte 2 é de métodos de ensaio; valores conferidos no texto em 21/10/2026 — Tabela 1 classes, Tabela 2 dimensões nominais, Tabela 3 tolerâncias, Tabela 4 paredes, Tabela 6 resistência e pavimentos)",
               exemplarLicenciado: false,
               url: "https://normas.com.br/visualizar/abnt-nbr-nm/14326/abnt-nbr6136-1-blocos-vazados-de-concreto-para-alvenaria-parte-1-requisitos",
               secundaria: { doc: "SUDECAP/PBH cap. 7, Tabelas 3 e 6 (NBR 6136:2016, edição anterior — a primária 2026 já foi conferida)",
                             url: "https://prefeitura.pbh.gov.br/sites/default/files/estrutura-de-governo/obras-e-infraestrutura/cap07-24-08-29_0.pdf" },
               nota: "classes (6136-1:2026, Tabela 1): A fbk ≥ 8,0 MPa; B 4,0 ≤ fbk ≤ 6,0 MPa (a Tabela 6 ainda subclassifica amostras B de 6 a 7,9 MPa — texto da norma, conferir); C fbk ≥ 3,0 MPa. Tolerâncias (Tabela 3): largura ± 2,0 mm, altura e comprimento ± 3,0 mm, espessura de parede − 1,0 mm" },
    NBR16868: { doc: "ABNT NBR 16868-1:2020 — Alvenaria estrutural — Parte 1: Projeto (substitui NBR 15961 e NBR 15812)", url: "https://www.abntcatalogo.com.br/" },
    NBR8545: { doc: "ABNT NBR 8545:1984 — Execução de alvenaria sem função estrutural de tijolos e blocos cerâmicos — verga/contraverga 20 cm de cada lado (via js/alvenaria.js)", url: "https://www.abntcatalogo.com.br/" },
    BLOCOS_JS: { doc: "js/blocos.js — família e peso de referência do bloco de concreto (compilação de 6 fabricantes: Tatu, Pavibloco, JB, Original, ArtBlocos, Portital; regra R1–R5 no cabeçalho)", url: null }
  };

  /* -------------------------------------------------------- GEOMETRIA PADRÃO
   * A casca e o septo que a peça modela quando a ficha não diz. É o MÍNIMO da
   * norma (o bloco real costuma ter mais) — marcado em cada peça. */
  var PAREDE = {
    ceramico_vedacao: { ext: 0.007, septo: 0.006, fonte: "NBR 15270-1:2023 Tabela 2 — parede externa ≥ 7 mm (VED15, vazados horizontais; VED40 e EST de vazados verticais: externa ≥ 7 e interna ≥ 6 mm). Septo de 6 mm: a norma vigente NÃO traz mínimo de septo para o VED15 (só a soma das paredes de um corte ≥ 20 mm, item 5.2) — 6 mm é o padrão de geometria, conferir a ficha do fornecedor" },
    ceramico_estrutural: { ext: 0.0121, septo: 0.0127, fonte: "FAD 003 (PBQP-H) Tabela 1 — 14×19×29 medido: paredes 12,1 mm, septos 12,7 mm (NBR 15270-1:2023 Tabela 2, EST de vazados verticais: externa ≥ 7 e interna ≥ 6 mm nas classes EST40 a EST80; ≥ 8 e ≥ 7 mm de EST100 a EST140 — leitura do texto extraído da tabela, conferir)" },
    concreto_AB: { ext: 0.025, septo: 0.025, fonte: "NBR 6136-1:2026 Tabela 4 — classes A e B, 140 × 390 e 140 × 290: parede longitudinal e transversal ≥ 25 mm (o mesmo mínimo que o js/blocos.js usa na regra R3b)" },
    concreto_M20: { ext: 0.032, septo: 0.025, fonte: "NBR 6136-1:2026 Tabela 4 — classes A e B, 190 × 390: parede longitudinal ≥ 32 mm, transversal ≥ 25 mm" },
    concreto_C: { ext: 0.018, septo: 0.018, fonte: "NBR 6136-1:2026 Tabela 4 — classe C (vedação) de 90 a 190 mm de largura: paredes ≥ 18 mm (a de 65 mm pede 15 mm)" }
  };

  /* -------------------------------------------------------------- UNIDADES
   * id · grupo · nome · l a c (m, REAIS) · furos {eixo: "x" (horizontal,
   * paralelo à parede) | "y" (vertical) | null, nz (na largura), ny (na
   * altura) | nx (ao longo do comprimento, nos verticais)} · parede (chave de
   * PAREDE ou {ext, septo}) · sinapi (insumo) · massa {kg, fonte} · papel.
   * ⚠ A contagem de furos de cada uma é a do NOME do insumo SINAPI; a grade
   * (nz × ny) é a única que dá esse número na seção da peça. */
  function U(o) { return o; }

  /* 24/12/2026 — fichas ABERTAS para completar as famílias estruturais (concreto e cerâmica). A massa é a publicada na ficha;
     quando a ficha traz "formato de uso" e "peça inteira" (peça que se destaca em duas), vale o formato de uso. */
  var FICHAS = {
    P115: ["Pauluzzi — bloco cerâmico 11,5 cm (4 MPa)", "https://pauluzzi.com.br/produtos/bloco-115cm-4-mpa/", "Pauluzzi"],
    P14: ["Pauluzzi — bloco cerâmico estrutural 14 cm (7 MPa)", "https://pauluzzi.com.br/blocos-ceramicos-estruturais/bloco-14cm-7-mpa/", "Pauluzzi"],
    P19: ["Pauluzzi — bloco cerâmico estrutural 19 cm (7 MPa)", "https://pauluzzi.com.br/blocos-ceramicos-estruturais/bloco-19cm-7-mpa/", "Pauluzzi"],
    GR: ["Cerâmica Gresca — catálogo Linha Estrutural", "https://gresca.com.br/wp-content/uploads/2025/12/Linha_estrutural_GRESCA.pdf", "Gresca"],
    SE: ["Selecta Blocos — Catálogo de Produtos, outubro/2026", "https://selectablocos.com.br/wp-content/uploads/2026/10/Catalogo-Selecta-OUTUBRO-2026-oficial.pdf", "Selecta"],
    CI: ["Cerâmica City — família 11,5", "https://www.ceramicacity.com.br/familia11-5", "Cerâmica City"],
    MB: ["Multibloco — blocos de concreto estruturais (NBR 6136)", "http://www.multibloco.com.br/produtos/lista.asp?grupo=6", "Multibloco"],
    MBC: ["Multibloco — canaletas de concreto estruturais (NBR 6136)", "http://www.multibloco.com.br/produtos/lista.asp?grupo=11", "Multibloco"],
    AR: ["Artefatos de Concreto — bloco estrutural família 11,5 (peso estimado)", "https://artefatosdeconcreto.org.br/produto/bloco-de-concreto-estrutural-familia-115/", "Artefatos de Concreto"],
    MU: ["Muralha Blocos — blocos de concreto (AECweb)", "https://www.aecweb.com.br/produto/blocos-de-concreto-muralha-blocos/23356", "Muralha Blocos"],
    TA: ["Tatu — FT-ENG-05 Linha de blocos (rev. 03, 13/06/2025)", "https://www.tatu.com.br/Conteudo/Pdf/pdf_atualizado/FT-ENG-05_Linha_de_Blocos.pdf", "Tatu"]
  };
  /* peça de ficha: id, grupo, nome, l, a, c (m), papel, família, massa (kg ou null), fontes [[ficha, item], …] (a massa é da PRIMEIRA), o resto */
  function peca(id, grupo, nome, l, a, c, papel, familia, kg, fontes, mais) {
    var u = { id: id, grupo: grupo, nome: nome, l: l, a: a, c: c, papel: papel, familia: familia, sinapi: null,
              furos: null, parede: grupo === "concreto" ? "concreto_C" : "ceramico_estrutural" };
    u.fontes = fontes.map(function (f) { return { doc: FICHAS[f[0]][0], item: f[1], url: FICHAS[f[0]][1] }; });
    var conf = ["sem insumo SINAPI: medida da ficha do fabricante — conferir com o fornecedor"];
    if (kg != null) u.massa = { kg: kg, fonte: FICHAS[fontes[0][0]][2], metodo: "publicado" };
    else conf.push("massa não publicada na ficha aberta");
    for (var k in mais) if (Object.prototype.hasOwnProperty.call(mais, k)) u[k] = mais[k];
    if (mais && mais.sinapi) conf.shift();
    u.conferir = conf.concat((mais && mais.conferir) || []);
    if (!u.conferir.length) delete u.conferir;
    return u;
  }
  var UNIDADES = [
    /* ---- CERÂMICO DE VEDAÇÃO, furos na HORIZONTAL (paralelos à parede) ---- */
    U({ id: "cv-4f-9x9x19",   grupo: "ceramico_vedacao", nome: "Bloco cerâmico 4 furos 9×9×19",   l: 0.09, a: 0.09, c: 0.19, furos: { eixo: "x", nz: 2, ny: 2 }, parede: "ceramico_vedacao", sinapi: "7270" }),
    U({ id: "cv-6f-9x14x19",  grupo: "ceramico_vedacao", nome: "Bloco cerâmico 6 furos 9×14×19 (em pé)", l: 0.09, a: 0.14, c: 0.19, furos: { eixo: "x", nz: 2, ny: 3 }, parede: "ceramico_vedacao", sinapi: "7267" }),
    U({ id: "cv-6f-14x9x19",  grupo: "ceramico_vedacao", nome: "Bloco cerâmico 6 furos 9×14×19 deitado (parede de 14)", l: 0.14, a: 0.09, c: 0.19, furos: { eixo: "x", nz: 3, ny: 2 }, parede: "ceramico_vedacao", sinapi: "7267", deitado: "cv-6f-9x14x19" }),
    U({ id: "cv-6f-9x14x24",  grupo: "ceramico_vedacao", nome: "Bloco cerâmico 6 furos 9×14×24",  l: 0.09, a: 0.14, c: 0.24, furos: { eixo: "x", nz: 2, ny: 3 }, parede: "ceramico_vedacao", sinapi: "44458" }),
    U({ id: "cv-6f-9x19x39",  grupo: "ceramico_vedacao", nome: "Bloco cerâmico 6 furos 9×19×39",  l: 0.09, a: 0.19, c: 0.39, furos: { eixo: "x", nz: 2, ny: 3 }, parede: "ceramico_vedacao", sinapi: "44457" }),
    U({ id: "cv-6f-11x19x29", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 6 furos 11,5×19×29", l: 0.115, a: 0.19, c: 0.29, furos: { eixo: "x", nz: 2, ny: 3 }, parede: "ceramico_vedacao", sinapi: "44460", massa: { kg: 3.61, fonte: "Cerâmica Auxiliadora (AECweb)", metodo: "publicado" }, fontes: [{ doc: "Cerâmica Auxiliadora — blocos de vedação", item: "11,5×19×29 = 3,61 kg", url: "https://www.aecweb.com.br/produto/blocos-de-vedacao-ceramica-auxiliadora/34391" }] }),
    U({ id: "cv-6f-11x19x39", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 6 furos 11,5×19×39", l: 0.115, a: 0.19, c: 0.39, furos: { eixo: "x", nz: 2, ny: 3 }, parede: "ceramico_vedacao", sinapi: "44461" }),
    U({ id: "cv-8f-9x19x19",  grupo: "ceramico_vedacao", nome: "Bloco cerâmico 8 furos 9×19×19 (tijolo baiano)", l: 0.09, a: 0.19, c: 0.19, furos: { eixo: "x", nz: 2, ny: 4 }, sinapi: "7271", massa: { kg: 2.05, fonte: "FAD 47 (PBQP-H/IPT) Tabela 1 — massa seca 2.049 g", metodo: "publicado" }, parede: { ext: 0.006, septo: 0.006, fonte: "FAD 47 Tabela 1 — paredes 6 mm, septos 6 mm (amostra medida 88×187×189 mm; a parede externa de 6 mm fica ABAIXO do mínimo de 7 mm da NBR 15270-1:2023 Tabela 2 — conferir a ficha atual do fornecedor)" }, fontes: [{ doc: "FAD 47 — bloco cerâmico de vedação 9×19×19 (PBQP-H, ensaio IPT)", item: "Tabela 1 e Figura 1 (2 × 4 furos horizontais)", url: "https://pbqp-h.mdr.gov.br/wp-content/uploads/2021/09/FAD-47.pdf" }, { doc: "Cerâmica Auxiliadora — blocos de vedação", item: "9×19×19 = 1,85 kg", url: "https://www.aecweb.com.br/produto/blocos-de-vedacao-ceramica-auxiliadora/34391" }] }),
    U({ id: "cv-8f-9x19x29",  grupo: "ceramico_vedacao", nome: "Bloco cerâmico 8 furos 9×19×29",  l: 0.09, a: 0.19, c: 0.29, furos: { eixo: "x", nz: 2, ny: 4 }, parede: "ceramico_vedacao", sinapi: "7268", massa: { kg: 2.82, fonte: "Cerâmica Auxiliadora (AECweb)", metodo: "publicado" }, fontes: [{ doc: "Cerâmica Auxiliadora — blocos de vedação", item: "9×19×29 = 2,82 kg", url: "https://www.aecweb.com.br/produto/blocos-de-vedacao-ceramica-auxiliadora/34391" }] }),
    U({ id: "cv-8f-11x19x19", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 11,5×19×19 (furos na horizontal)", l: 0.115, a: 0.19, c: 0.19, furos: { eixo: "x", nz: 2, ny: 4 }, parede: "ceramico_vedacao", sinapi: "38783",
        conferir: ["o insumo SINAPI 38783 não diz o número de furos: a grade 2×4 (8 furos) é a do 8 furos de 9 cm — conferir a ficha do fornecedor"] }),
    U({ id: "cv-9f-11x14x24", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 9 furos 11,5×14×24", l: 0.115, a: 0.14, c: 0.24, furos: { eixo: "x", nz: 3, ny: 3 }, parede: "ceramico_vedacao", sinapi: "44459", massa: { kg: 2.20, fonte: "Cerâmica Auxiliadora (AECweb)", metodo: "publicado" }, fontes: [{ doc: "Cerâmica Auxiliadora — blocos de vedação", item: "11,5×14×24 = 2,20 kg", url: "https://www.aecweb.com.br/produto/blocos-de-vedacao-ceramica-auxiliadora/34391" }] }),
    U({ id: "cv-9f-14x19x29", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 9 furos 14×19×29", l: 0.14, a: 0.19, c: 0.29, furos: { eixo: "x", nz: 3, ny: 3 }, parede: "ceramico_vedacao", sinapi: "44462", massa: { kg: 4.39, fonte: "Cerâmica Auxiliadora (AECweb)", metodo: "publicado" }, fontes: [{ doc: "Cerâmica Auxiliadora — blocos de vedação", item: "14×19×29 = 4,39 kg", url: "https://www.aecweb.com.br/produto/blocos-de-vedacao-ceramica-auxiliadora/34391" }] }),
    U({ id: "cv-9f-14x19x39", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 9 furos 14×19×39", l: 0.14, a: 0.19, c: 0.39, furos: { eixo: "x", nz: 3, ny: 3 }, parede: "ceramico_vedacao", sinapi: "44463" }),
    U({ id: "cv-9f-19x19x29", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 9 furos 19×19×29", l: 0.19, a: 0.19, c: 0.29, furos: { eixo: "x", nz: 3, ny: 3 }, parede: "ceramico_vedacao", sinapi: "44464" }),
    U({ id: "cv-9f-19x19x39", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 9 furos 19×19×39", l: 0.19, a: 0.19, c: 0.39, furos: { eixo: "x", nz: 3, ny: 3 }, parede: "ceramico_vedacao", sinapi: "44465" }),

    /* ---- CERÂMICO DE VEDAÇÃO, furos na VERTICAL ---- */
    U({ id: "cvv-9x19x39",  grupo: "ceramico_vedacao_v", nome: "Bloco cerâmico de vedação 9×19×39 (furos na vertical)",   l: 0.09, a: 0.19, c: 0.39, furos: { eixo: "y", nz: 2, nx: 4 }, parede: "ceramico_vedacao", sinapi: "37592",
        conferir: ["SINAPI não diz o número de furos: grade 2×4 representativa — conferir a ficha"] }),
    U({ id: "cvv-14x19x29", grupo: "ceramico_vedacao_v", nome: "Bloco cerâmico de vedação 14×19×29 (furos na vertical)",  l: 0.14, a: 0.19, c: 0.29, furos: { eixo: "y", nz: 2, nx: 3 }, parede: "ceramico_vedacao", sinapi: "44468",
        conferir: ["SINAPI não diz o número de furos: grade 2×3 representativa — conferir a ficha"] }),
    U({ id: "cvv-14x19x39", grupo: "ceramico_vedacao_v", nome: "Bloco cerâmico de vedação 14×19×39 (furos na vertical)",  l: 0.14, a: 0.19, c: 0.39, furos: { eixo: "y", nz: 2, nx: 4 }, parede: "ceramico_vedacao", sinapi: "37593",
        conferir: ["SINAPI não diz o número de furos: grade 2×4 representativa — conferir a ficha"] }),

    /* ---- CERÂMICO ESTRUTURAL (furos verticais; família 29 e família 39) ---- */
    U({ id: "ce-14x19x29", grupo: "ceramico_estrutural", nome: "Bloco cerâmico estrutural 14×19×29", l: 0.14, a: 0.19, c: 0.29, furos: { eixo: "y", nz: 1, nx: 2 }, parede: "ceramico_estrutural", sinapi: "34586", papel: "inteiro", familia: "ce-29", massa: { kg: 6.30, fonte: "Pauluzzi — bloco estrutural 14 cm 7 MPa", metodo: "publicado" }, fontes: [{ doc: "Pauluzzi — bloco cerâmico estrutural 14 cm", item: "6,30 kg; 16,70 peças/m²", url: "https://pauluzzi.com.br/blocos-ceramicos-estruturais/bloco-14cm-7-mpa/" }, { doc: "FAD 003 — bloco cerâmico estrutural 14×19×29 (PBQP-H)", item: "Tabela 1: paredes 12,1 mm, septos 12,7 mm", url: "https://pbqp-h.mdr.gov.br/wp-content/uploads/2021/09/FAD003-bloco-cer%C3%A2mico-estrutural-14x19x29-com-argamassa_18-12-vlimpa.pdf" }] }),
    U({ id: "ce-14x19x14", grupo: "ceramico_estrutural", nome: "Meio bloco cerâmico estrutural 14×19×14", l: 0.14, a: 0.19, c: 0.14, furos: { eixo: "y", nz: 1, nx: 1 }, parede: "ceramico_estrutural", sinapi: "34788", papel: "meio", familia: "ce-29", massa: { kg: 3.20, fonte: "Pauluzzi — complementares", metodo: "publicado" }, fontes: [{ doc: "Pauluzzi — bloco cerâmico estrutural 14 cm", item: "meio 14×19×14 = 3,20 kg", url: "https://pauluzzi.com.br/blocos-ceramicos-estruturais/bloco-14cm-7-mpa/" }] }),
    U({ id: "ce-14x19x44", grupo: "ceramico_estrutural", nome: "Bloco cerâmico estrutural de amarração 14×19×44", l: 0.14, a: 0.19, c: 0.44, furos: { eixo: "y", nz: 1, nx: 3 }, parede: "ceramico_estrutural", sinapi: null, papel: "amarracao-t", familia: "ce-29",
        conferir: ["sem insumo SINAPI: a peça de 44 (bloco e meio) é de catálogo de fabricante — conferir a ficha"], massa: { kg: 9.60, fonte: "Pauluzzi — complementares", metodo: "publicado" }, fontes: [{ doc: "Pauluzzi — bloco cerâmico estrutural 14 cm", item: "bloco e meio 14×19×44 = 9,60 kg", url: "https://pauluzzi.com.br/blocos-ceramicos-estruturais/bloco-14cm-7-mpa/" }] }),
    U({ id: "ce-can-14x19x29", grupo: "ceramico_estrutural", nome: "Canaleta cerâmica estrutural 14×19×29", l: 0.14, a: 0.19, c: 0.29, furos: null, canaleta: "U", parede: "ceramico_estrutural", sinapi: "34649", papel: "canaleta-u", familia: "ce-29", massa: { kg: 5.20, fonte: "Pauluzzi — canaleta (sem função estrutural, segundo a ficha)", metodo: "publicado" }, fontes: [{ doc: "Pauluzzi — bloco cerâmico estrutural 14 cm", item: "canaleta U 14×19×29 = 5,20 kg", url: "https://pauluzzi.com.br/blocos-ceramicos-estruturais/bloco-14cm-7-mpa/" }] }),
    U({ id: "ce-14x19x39", grupo: "ceramico_estrutural", nome: "Bloco cerâmico estrutural 14×19×39", l: 0.14, a: 0.19, c: 0.39, furos: { eixo: "y", nz: 1, nx: 2 }, parede: "ceramico_estrutural", sinapi: "34588", papel: "inteiro", familia: "ce-39", fontes: [{ doc: "Cerâmica City — família 14", item: "14×19×39 EST 100 e 120; canaleta 14×19×39; canaleta J", url: "https://www.ceramicacity.com.br/familia14" }] }),
    U({ id: "ce-14x19x19", grupo: "ceramico_estrutural", nome: "Meio bloco cerâmico estrutural 14×19×19", l: 0.14, a: 0.19, c: 0.19, furos: { eixo: "y", nz: 1, nx: 1 }, parede: "ceramico_estrutural", sinapi: "34781", papel: "meio", familia: "ce-39" }),
    U({ id: "ce-14x19x34", grupo: "ceramico_estrutural", nome: "Bloco cerâmico estrutural de amarração 14×19×34", l: 0.14, a: 0.19, c: 0.34, furos: { eixo: "y", nz: 1, nx: 2 }, parede: "ceramico_estrutural", sinapi: "38603", papel: "amarracao-l", familia: "ce-39" }),
    U({ id: "ce-can-14x19x39", grupo: "ceramico_estrutural", nome: "Canaleta cerâmica estrutural 14×19×39", l: 0.14, a: 0.19, c: 0.39, furos: null, canaleta: "U", parede: "ceramico_estrutural", sinapi: "34655", papel: "canaleta-u", familia: "ce-39" }),
    U({ id: "ce-can-14x19x34", grupo: "ceramico_estrutural", nome: "Canaleta cerâmica estrutural 14×19×34", l: 0.14, a: 0.19, c: 0.34, furos: null, canaleta: "U", parede: "ceramico_estrutural", sinapi: null, papel: "canaleta-34", familia: "ce-39", conferir: ["peça indicada pelo responsável técnico: sem ficha de fabricante nem insumo SINAPI no catálogo — conferir com o fornecedor; sem ela, corta-se da canaleta de 39"] }),
    U({ id: "ce-can-14x19x19", grupo: "ceramico_estrutural", nome: "Meia canaleta cerâmica estrutural 14×19×19", l: 0.14, a: 0.19, c: 0.19, furos: null, canaleta: "U", parede: "ceramico_estrutural", sinapi: "38548", papel: "meia-canaleta", familia: "ce-39" }),

    /* ---- TIJOLO MACIÇO / TIJOLINHO APARENTE (assentado deitado) ---- */
    U({ id: "tm-5x10x20", grupo: "tijolo_macico", nome: "Tijolo cerâmico maciço comum 5×10×20", l: 0.10, a: 0.05, c: 0.20, furos: null, parede: null, sinapi: "7258",
        nota: "SINAPI escreve 5 X 10 X 20 (L X A X C) e a composição 101159 diz ESPESSURA 10 CM: o tijolo vai deitado, 5 cm é a altura da fiada" }),
    U({ id: "tm-ap-6x12x24", grupo: "tijolo_macico", nome: "Tijolo cerâmico maciço aparente 6×12×24", l: 0.12, a: 0.06, c: 0.24, furos: null, parede: null, sinapi: "7260" }),
    U({ id: "tm-ap2f-6x10x20", grupo: "tijolo_macico", nome: "Tijolo maciço aparente 2 furos 6,5×10×20", l: 0.10, a: 0.065, c: 0.20, furos: { eixo: "y", nz: 1, nx: 2, d: 0.025 }, parede: null, sinapi: "7256" }),
    U({ id: "tl-21f-5x11x23", grupo: "tijolo_macico", nome: "Tijolinho laminado 21 furos 5,5×11×23 (aparente)", l: 0.11, a: 0.055, c: 0.23, furos: { eixo: "y", nz: 3, nx: 7, d: 0.012 }, parede: null, sinapi: "34401",
        nota: "os 21 furos são verticais (atravessam a face de assentamento): somem na junta, a face aparente é cheia", massa: { kg: 1.98, fonte: "Cerâmica Braúnas — bloco laminado (AECweb)", metodo: "publicado" }, fontes: [{ doc: "Cerâmica Braúnas — bloco laminado", item: "5,5×11×23 = 1,98 kg; 75 peças/m²", url: "https://www.aecweb.com.br/produto/bloco-laminado/42314" }] }),

    /* ---- CONCRETO NBR 6136 — vedação classe C (alvéolos verticais) ---- */
    U({ id: "bc-ved-9x19x39",  grupo: "concreto", nome: "Bloco de concreto de vedação 9×19×39 (classe C)",  l: 0.09, a: 0.19, c: 0.39, alveolos: 2, parede: "concreto_C", sinapi: "650", papel: "inteiro", familia: "bc-M10-ved", massa: { kg: 7.80, fonte: "Bloco Morumbi — blocos 9 (AECweb)", metodo: "publicado" }, fontes: [{ doc: "Bloco Morumbi — blocos 9", item: "vedação 7,8 kg", url: "https://www.aecweb.com.br/produto/blocos-9/49114" }] }),
    U({ id: "bc-ved-9x19x19",  grupo: "concreto", nome: "Meio bloco de concreto de vedação 9×19×19",      l: 0.09, a: 0.19, c: 0.19, alveolos: 1, parede: "concreto_C", sinapi: "34764", papel: "meio", familia: "bc-M10-ved", massa: { kg: 4.60, fonte: "Bloco Morumbi — blocos 9 (AECweb)", metodo: "publicado" }, fontes: [{ doc: "Bloco Morumbi — blocos 9", item: "meio 9×19×19 = 4,6 kg", url: "https://www.aecweb.com.br/produto/blocos-9/49114" }] }),
    U({ id: "bc-ved-can-9x19x19", grupo: "concreto", nome: "Canaleta de concreto 9×19×19 (classe C)",     l: 0.09, a: 0.19, c: 0.19, canaleta: "U", parede: "concreto_C", sinapi: "658", papel: "meia-canaleta", familia: "bc-M10-ved" }),
    U({ id: "bc-ved-14x19x39", grupo: "concreto", nome: "Bloco de concreto de vedação 14×19×39 (classe C)", l: 0.14, a: 0.19, c: 0.39, alveolos: 2, parede: "concreto_C", sinapi: "651", papel: "inteiro", familia: "bc-M15-ved", massa: { kg: 9.70, fonte: "Bloco Morumbi — blocos 14 (vedação vazado)", metodo: "publicado" }, fontes: [{ doc: "Bloco Morumbi — blocos 14", item: "vedação vazado 9,7 kg", url: "https://www.aecweb.com.br/produto/blocos-14/49115" }] }),
    U({ id: "bc-ved-14x19x19", grupo: "concreto", nome: "Meio bloco de concreto de vedação 14×19×19",     l: 0.14, a: 0.19, c: 0.19, alveolos: 1, parede: "concreto_C", sinapi: "34774", papel: "meio", familia: "bc-M15-ved", massa: { kg: 4.20, fonte: "Bloco Morumbi — blocos 14 (meio vedação)", metodo: "publicado" }, fontes: [{ doc: "Bloco Morumbi — blocos 14", item: "meio vedação 4,2 kg", url: "https://www.aecweb.com.br/produto/blocos-14/49115" }] }),
    U({ id: "bc-ved-can-14x19x19", grupo: "concreto", nome: "Canaleta de concreto 14×19×19 (classe C)",   l: 0.14, a: 0.19, c: 0.19, canaleta: "U", parede: "concreto_C", sinapi: "659", papel: "meia-canaleta", familia: "bc-M15-ved" }),
    U({ id: "bc-ved-19x19x39", grupo: "concreto", nome: "Bloco de concreto de vedação 19×19×39 (classe C)", l: 0.19, a: 0.19, c: 0.39, alveolos: 2, parede: "concreto_C", sinapi: "654", papel: "inteiro", familia: "bc-M20-ved", massa: { kg: 11.60, fonte: "Bloco Morumbi — blocos 19 (vedação vazado)", metodo: "publicado" }, fontes: [{ doc: "Bloco Morumbi — blocos 19", item: "vazado 11,6 kg", url: "https://www.aecweb.com.br/produto/blocos-19/49116" }] }),
    U({ id: "bc-ved-19x19x19", grupo: "concreto", nome: "Meio bloco de concreto de vedação 19×19×19",     l: 0.19, a: 0.19, c: 0.19, alveolos: 1, parede: "concreto_C", sinapi: "34771", papel: "meio", familia: "bc-M20-ved" }),
    U({ id: "bc-ved-can-19x19x19", grupo: "concreto", nome: "Canaleta de concreto 19×19×19 (classe C)",   l: 0.19, a: 0.19, c: 0.19, canaleta: "U", parede: "concreto_C", sinapi: "660", papel: "meia-canaleta", familia: "bc-M20-ved" }),

    /* ---- CONCRETO NBR 6136 — ESTRUTURAL M15 família 39 (as peças do js/blocos.js "39-14") ---- */
    U({ id: "bc-14x19x39", grupo: "concreto", nome: "Bloco de concreto estrutural 14×19×39", l: 0.14, a: 0.19, c: 0.39, alveolos: 2, parede: "concreto_AB", sinapi: "25070", papel: "inteiro", familia: "bc-M15-39", blocos: "39-inteiro", fontes: [{ doc: "Tatu — FT-ENG-05 Linha de blocos", item: "desenho: 2 alvéolos", url: "https://www.tatu.com.br/Conteudo/Pdf/pdf_atualizado/FT-ENG-05_Linha_de_Blocos.pdf" }, { doc: "Bloco Morumbi — blocos 14", item: "estrutural 11,6 kg (o padrão é o do js/blocos.js)", url: "https://www.aecweb.com.br/produto/blocos-14/49115" }] }),
    U({ id: "bc-14x19x19", grupo: "concreto", nome: "Meio bloco de concreto estrutural 14×19×19", l: 0.14, a: 0.19, c: 0.19, alveolos: 1, parede: "concreto_AB", sinapi: "38589", papel: "meio", familia: "bc-M15-39", blocos: "39-meio", fontes: [{ doc: "Tatu — FT-ENG-05", item: "meio bloco: 1 alvéolo", url: "https://www.tatu.com.br/Conteudo/Pdf/pdf_atualizado/FT-ENG-05_Linha_de_Blocos.pdf" }, { doc: "Bloco Morumbi — blocos 14", item: "meio estrutural 5,9 kg", url: "https://www.aecweb.com.br/produto/blocos-14/49115" }] }),
    U({ id: "bc-14x19x34", grupo: "concreto", nome: "Bloco de amarração L 14×19×34", l: 0.14, a: 0.19, c: 0.34, alveolos: 2, parede: "concreto_AB", sinapi: "38591", papel: "amarracao-l", familia: "bc-M15-39", blocos: "39-amarr-l", fontes: [{ doc: "Tatu — FT-ENG-05", item: "14×34: 2 alvéolos", url: "https://www.tatu.com.br/Conteudo/Pdf/pdf_atualizado/FT-ENG-05_Linha_de_Blocos.pdf" }] }),
    U({ id: "bc-14x19x54", grupo: "concreto", nome: "Bloco de amarração T 14×19×54", l: 0.14, a: 0.19, c: 0.54, alveolos: 3, parede: "concreto_AB", sinapi: null, papel: "amarracao-t", familia: "bc-M15-39", blocos: "39-amarr-t",
        conferir: ["sem insumo SINAPI do 54: a composição 89470 conta o 34 e o meio bloco; o 54 é peça de fabricante (peso em js/blocos.js)"], fontes: [{ doc: "Tatu — FT-ENG-05", item: "54: 3 alvéolos", url: "https://www.tatu.com.br/Conteudo/Pdf/pdf_atualizado/FT-ENG-05_Linha_de_Blocos.pdf" }, { doc: "JB Blocos — família 14 classe A", item: "14×19×54 = 17 kg", url: "https://www.aecweb.com.br/produto/bloco-de-concreto-estrutural-familia-14-classe-a/47166" }] }),
    U({ id: "bc-can-14x19x39", grupo: "concreto", nome: "Canaleta U estrutural 14×19×39", l: 0.14, a: 0.19, c: 0.39, canaleta: "U", parede: "concreto_AB", sinapi: "38597", papel: "canaleta-u", familia: "bc-M15-39", blocos: "39-can-u", fontes: [{ doc: "Bloco Morumbi — blocos 14", item: "canaleta 10,3 kg; meia 5,5 kg", url: "https://www.aecweb.com.br/produto/blocos-14/49115" }] }),
    U({ id: "bc-can-14x19x34", grupo: "concreto", nome: "Canaleta U estrutural 14×19×34", l: 0.14, a: 0.19, c: 0.34, canaleta: "U", parede: "concreto_AB", sinapi: null, papel: "canaleta-34", familia: "bc-M15-39", conferir: ["peça indicada pelo responsável técnico: sem ficha de fabricante nem insumo SINAPI no catálogo — conferir com o fornecedor; sem ela, corta-se da canaleta de 39"] }),
    U({ id: "bc-can-14x19x19", grupo: "concreto", nome: "Meia canaleta U estrutural 14×19×19", l: 0.14, a: 0.19, c: 0.19, canaleta: "U", parede: "concreto_AB", sinapi: "38595", papel: "meia-canaleta", familia: "bc-M15-39", blocos: "39-can-u-meia" }),
    U({ id: "bc-canj-14x19x39", grupo: "concreto", nome: "Canaleta J 14×19×39 (borda de laje)", l: 0.14, a: 0.19, c: 0.39, canaleta: "J", parede: "concreto_AB", sinapi: null, papel: "canaleta-j", familia: "bc-M15-39", blocos: "39-can-j",
        conferir: ["sem insumo SINAPI da canaleta J — peça de fabricante (peso em js/blocos.js)"] }),
    U({ id: "bc-14x19x09", grupo: "concreto", nome: "Compensador 14×19×9", l: 0.14, a: 0.19, c: 0.09, alveolos: 1, parede: "concreto_AB", sinapi: null, papel: "compensador", familia: "bc-M15-39", blocos: "39-comp-9" }),
    U({ id: "bc-14x19x04", grupo: "concreto", nome: "Compensador 14×19×4 (maciço)", l: 0.14, a: 0.19, c: 0.04, alveolos: 0, parede: "concreto_AB", sinapi: null, papel: "compensador", familia: "bc-M15-39", blocos: "39-comp-4" }),

    /* ---- CONCRETO NBR 6136 — ESTRUTURAL M15 família 29 (js/blocos.js "29") ---- */
    U({ id: "bc-14x19x29", grupo: "concreto", nome: "Bloco de concreto estrutural 14×19×29", l: 0.14, a: 0.19, c: 0.29, alveolos: 2, parede: "concreto_AB", sinapi: "38590", papel: "inteiro", familia: "bc-M15-29", blocos: "29-inteiro", fontes: [{ doc: "JB Blocos — família 14 classe A", item: "14×19×29 = 10 kg", url: "https://www.aecweb.com.br/produto/bloco-de-concreto-estrutural-familia-14-classe-a/47166" }] }),
    U({ id: "bc-14x19x14", grupo: "concreto", nome: "Meio bloco de concreto estrutural 14×19×14", l: 0.14, a: 0.19, c: 0.14, alveolos: 1, parede: "concreto_AB", sinapi: "38588", papel: "meio", familia: "bc-M15-29", blocos: "29-meio" }),
    U({ id: "bc-14x19x44", grupo: "concreto", nome: "Bloco e meio (amarração T) 14×19×44", l: 0.14, a: 0.19, c: 0.44, alveolos: 3, parede: "concreto_AB", sinapi: null, papel: "amarracao-t", familia: "bc-M15-29", blocos: "29-amarr-t", fontes: [{ doc: "Tatu — FT-ENG-05", item: "44: 3 alvéolos", url: "https://www.tatu.com.br/Conteudo/Pdf/pdf_atualizado/FT-ENG-05_Linha_de_Blocos.pdf" }] }),
    U({ id: "bc-can-14x19x29", grupo: "concreto", nome: "Canaleta U estrutural 14×19×29", l: 0.14, a: 0.19, c: 0.29, canaleta: "U", parede: "concreto_AB", sinapi: "38596", papel: "canaleta-u", familia: "bc-M15-29", blocos: "29-can-u" }),
    U({ id: "bc-can-14x19x14", grupo: "concreto", nome: "Meia canaleta U 14×19×14", l: 0.14, a: 0.19, c: 0.14, canaleta: "U", parede: "concreto_AB", sinapi: null, papel: "meia-canaleta", familia: "bc-M15-29", blocos: "29-can-u-meia" }),

    /* ---- CONCRETO NBR 6136 — ESTRUTURAL M20 (js/blocos.js "39-19") ---- */
    U({ id: "bc-19x19x39", grupo: "concreto", nome: "Bloco de concreto estrutural 19×19×39", l: 0.19, a: 0.19, c: 0.39, alveolos: 2, parede: "concreto_M20", sinapi: "25067", papel: "inteiro", familia: "bc-M20-39", blocos: "39x19-inteiro", fontes: [{ doc: "Bloco Morumbi — blocos 19", item: "estrutural 14,8 kg; canaleta 16; meio 8", url: "https://www.aecweb.com.br/produto/blocos-19/49116" }] }),
    U({ id: "bc-19x19x19", grupo: "concreto", nome: "Meio bloco de concreto estrutural 19×19×19", l: 0.19, a: 0.19, c: 0.19, alveolos: 1, parede: "concreto_M20", sinapi: null, papel: "meio", familia: "bc-M20-39", blocos: "39x19-meio",
        conferir: ["SINAPI MG 06/2026 só tem o meio bloco 19×19×19 de VEDAÇÃO (34771); o estrutural é de fabricante"] }),
    U({ id: "bc-can-19x19x39", grupo: "concreto", nome: "Canaleta U estrutural 19×19×39", l: 0.19, a: 0.19, c: 0.39, canaleta: "U", parede: "concreto_M20", sinapi: null, papel: "canaleta-u", familia: "bc-M20-39", blocos: "39x19-can-u" }),
    U({ id: "bc-can-19x19x19", grupo: "concreto", nome: "Meia canaleta U 19×19×19", l: 0.19, a: 0.19, c: 0.19, canaleta: "U", parede: "concreto_M20", sinapi: "660", papel: "meia-canaleta", familia: "bc-M20-39", blocos: "39x19-can-u-meia" }),
    U({ id: "bc-19x19x09", grupo: "concreto", nome: "Compensador 19×19×9", l: 0.19, a: 0.19, c: 0.09, alveolos: 1, parede: "concreto_M20", sinapi: null, papel: "compensador", familia: "bc-M20-39", blocos: "39x19-comp-9" }),
    U({ id: "bc-19x19x04", grupo: "concreto", nome: "Compensador 19×19×4 (maciço)", l: 0.19, a: 0.19, c: 0.04, alveolos: 0, parede: "concreto_M20", sinapi: null, papel: "compensador", familia: "bc-M20-39", blocos: "39x19-comp-4" }),

    /* ---- CONCRETO NBR 6136 — ESTRUTURAL M10 (9×19×39) ---- */
    U({ id: "bc-9x19x39", grupo: "concreto", nome: "Bloco de concreto estrutural 9×19×39", l: 0.09, a: 0.19, c: 0.39, alveolos: 2, parede: "concreto_C", sinapi: "25071", papel: "inteiro", familia: "bc-M10-39",
        conferir: ["NBR 6136-1:2026 Tabelas 4 e 6: bloco de 90 mm só na classe C, até um pavimento — conferir a classe do fornecedor"], fontes: [{ doc: "Bloco Morumbi — blocos 9", item: "9×19×39 7,8 kg; meio 4,6", url: "https://www.aecweb.com.br/produto/blocos-9/49114" }] }),

    /* ==== 30/11/2026 — "todos os tipos de paredes" (pedido do Rogério): as unidades que têm COMPOSIÇÃO de alvenaria na
       base SINAPI MG 06/2026 e ainda não estavam aqui. Medida = a da descrição do SINAPI; o que o SINAPI não diz (grade de
       furos, módulo exato) vai em `conferir`, nunca como dado. ==== */
    /* ---- CERÂMICO DE VEDAÇÃO furos na VERTICAL que faltavam (composições 103344, 103348, 103326) ---- */
    U({ id: "cvv-11x19x29", grupo: "ceramico_vedacao_v", nome: "Bloco cerâmico de vedação 11,5×19×29 (furos na vertical)", l: 0.115, a: 0.19, c: 0.29, furos: { eixo: "y", nz: 2, nx: 3 }, parede: "ceramico_vedacao", sinapi: "44466",
        conferir: ["SINAPI não diz o número de furos: grade 2×3 representativa — conferir a ficha"] }),
    U({ id: "cvv-11x19x39", grupo: "ceramico_vedacao_v", nome: "Bloco cerâmico de vedação 11,5×19×39 (furos na vertical)", l: 0.115, a: 0.19, c: 0.39, furos: { eixo: "y", nz: 2, nx: 4 }, parede: "ceramico_vedacao", sinapi: "44467",
        conferir: ["SINAPI não diz o número de furos: grade 2×4 representativa — conferir a ficha"] }),
    U({ id: "cvv-19x19x39", grupo: "ceramico_vedacao_v", nome: "Bloco cerâmico de vedação 19×19×39 (furos na vertical)", l: 0.19, a: 0.19, c: 0.39, furos: { eixo: "y", nz: 3, nx: 4 }, parede: "ceramico_vedacao", sinapi: "37594",
        conferir: ["SINAPI não diz o número de furos: grade 3×4 representativa — conferir a ficha"] }),
    /* ---- CONCRETO de VEDAÇÃO 14×19×29 (composição 103342) ---- */
    U({ id: "bc-ved-14x19x29", grupo: "concreto", nome: "Bloco de concreto de vedação 14×19×29 (classe C)", l: 0.14, a: 0.19, c: 0.29, alveolos: 2, parede: "concreto_C", sinapi: "34592", papel: "inteiro", familia: "bc-M15-29-ved",
        conferir: ["sem meio bloco de vedação 14×19×14 na base MG 06/2026: a obra corta o inteiro"] }),
    /* ---- CONCRETO CELULAR AUTOCLAVADO (composições 101154/101155/101156; insumos por m², E × A × C) ---- */
    U({ id: "cc-75x30x60", grupo: "concreto_celular", nome: "Bloco de concreto celular 7,5×30×60", l: 0.075, a: 0.30, c: 0.60, furos: null, parede: null, sinapi: "41371", sinapiUn: "m²" }),
    U({ id: "cc-10x30x60", grupo: "concreto_celular", nome: "Bloco de concreto celular 10×30×60", l: 0.10, a: 0.30, c: 0.60, furos: null, parede: null, sinapi: "674", sinapiUn: "m²" }),
    U({ id: "cc-125x30x60", grupo: "concreto_celular", nome: "Bloco de concreto celular 12,5×30×60", l: 0.125, a: 0.30, c: 0.60, furos: null, parede: null, sinapi: "41372", sinapiUn: "m²" }),
    U({ id: "cc-15x30x60", grupo: "concreto_celular", nome: "Bloco de concreto celular 15×30×60", l: 0.15, a: 0.30, c: 0.60, furos: null, parede: null, sinapi: "34600", sinapiUn: "m²" }),
    U({ id: "cc-20x30x60", grupo: "concreto_celular", nome: "Bloco de concreto celular 20×30×60", l: 0.20, a: 0.30, c: 0.60, furos: null, parede: null, sinapi: "652", sinapiUn: "m²" }),
    /* ---- BLOCO DE GESSO (composições 101157 e 101158) ---- */
    U({ id: "gs-7x50x67", grupo: "gesso", nome: "Bloco de gesso vazado 7×50×66,6", l: 0.07, a: 0.50, c: 0.666, furos: null, parede: null, sinapi: null,
        fontes: [{ doc: "SINAPI composição 101157 — ALVENARIA DE VEDAÇÃO DE BLOCOS DE GESSO DE 7X50X66CM", item: "espessura 7 cm; insumo 34584 (vazado, por m², \"67 X 50\")", url: null }],
        conferir: ["o SINAPI diz 66 cm na composição e 67 no insumo (34584, vendido por m²): 666 mm = três peças em 2 m — conferir a ficha do fabricante",
                   "peça VAZADA: os furos internos não aparecem na face e não são desenhados", "assenta com gesso cola (insumo 44324): a junta é fina — ajuste a junta na parede (o padrão do assentamento é 10 mm)"] }),
    U({ id: "gs-10x50x67", grupo: "gesso", nome: "Bloco de gesso maciço 10×50×66,6", l: 0.10, a: 0.50, c: 0.666, furos: null, parede: null, sinapi: null,
        fontes: [{ doc: "SINAPI composição 101158 — ALVENARIA DE VEDAÇÃO DE BLOCOS DE GESSO DE 10X50X66CM", item: "espessura 10 cm; insumo 34583 (compacto/maciço, por m², \"67 X 50\")", url: null }],
        conferir: ["o SINAPI diz 66 cm na composição e 67 no insumo (34583, vendido por m²): 666 mm = três peças em 2 m — conferir a ficha do fabricante",
                   "assenta com gesso cola (insumo 44324): a junta é fina — ajuste a junta na parede (o padrão do assentamento é 10 mm)"] }),
    /* ---- SOLO-CIMENTO (tijolo ecológico, composição 101160) ---- */
    U({ id: "sc-15x7x30", grupo: "solo_cimento", nome: "Tijolo de solo-cimento 7×15×30 (ecológico)", l: 0.15, a: 0.07, c: 0.30, furos: null, parede: null, sinapi: null,
        fontes: [{ doc: "SINAPI composição 101160 — BLOCO DE SOLO-CIMENTO (TIJOLO ECOLÓGICO) DE 7X15X30CM (ESPESSURA 15CM)", item: "a espessura da parede é 15: a peça vai deitada, 7 cm é a altura da fiada", url: null }],
        conferir: ["o analítico da 101160 usa um tijolo de 25 × 12,5 × 7 (insumo sem preço em MG 06/2026) e cola PVA, não junta de 10 mm: a peça modelada é a da DESCRIÇÃO da composição (30 × 15 × 7) — conferir o fornecedor e ajustar a junta na parede (revisão 30/11)", "os furos do ecológico atravessam a face de assentamento (somem na junta) e não são desenhados"] }),
    /* ---- BLOCO DE VIDRO (composições 101164 e 101163) ---- */
    U({ id: "bv-8x19x19", grupo: "vidro", nome: "Bloco de vidro canelado 8×19×19", l: 0.08, a: 0.19, c: 0.19, furos: null, parede: null, sinapi: null,
        fontes: [{ doc: "SINAPI composição 101164 — ALVENARIA DE VEDAÇÃO COM BLOCO DE VIDRO, TIPO CANELADO, DE 8X19X19CM", item: "medida da peça", url: null }],
        conferir: ["o insumo do bloco canelado é o 715 (UN, \"19 × 19 × 8\" na ordem A × C × E): fica citado aqui e não no campo sinapi porque a régua de medida do teste lê L × A × C (revisão 30/11)"] }),
    U({ id: "bv-6x20x20", grupo: "vidro", nome: "Bloco de vidro veneziana 6×20×20", l: 0.06, a: 0.20, c: 0.20, furos: null, parede: null, sinapi: null,
        fontes: [{ doc: "SINAPI composição 101163 — BLOCO DE VIDRO VAZADO, TIPO VENEZIANA, DE 6X20X20CM; insumo 718 (20 × 20 × 6, A × L × E)", item: "medida da peça", url: null }],
        conferir: ["o insumo 718 escreve A × L × E (20 × 20 × 6): a régua de medida do teste lê L × A × C, por isso a peça cita o insumo aqui e não no campo sinapi"] }),
    /* ---- ELEMENTO VAZADO (COBOGÓ — composições 101162 e 101161): o furo ATRAVESSA a parede (eixo z) de propósito ---- */
    U({ id: "cob-cer-7x20x20", grupo: "cobogo_ceramico", nome: "Cobogó cerâmico 7×20×20", l: 0.07, a: 0.20, c: 0.20, furos: { eixo: "z", nx: 2, ny: 2, e: 0.012 }, vazado: true, parede: null, sinapi: null,
        fontes: [{ doc: "SINAPI composição 101162 — ELEMENTO VAZADO DE CERÂMICA (COBOGÓ) DE 7X20X20CM; insumo 7272 (7 A 9 X 20 X 20)", item: "medida da peça", url: null }],
        conferir: ["o desenho do vazado (2 × 2 aberturas, paredes de 12 mm) é REPRESENTATIVO: cada fabricante tem o seu — conferir o modelo escolhido"] }),
    U({ id: "cob-conc-7x50x50", grupo: "cobogo_concreto", nome: "Cobogó de concreto 7×50×50", l: 0.07, a: 0.50, c: 0.50, furos: { eixo: "z", nx: 4, ny: 4, e: 0.02 }, vazado: true, parede: null, sinapi: null,
        fontes: [{ doc: "SINAPI composição 101161 — ELEMENTO VAZADO DE CONCRETO (COBOGÓ) DE 7X50X50CM", item: "medida da peça", url: null }],
        conferir: ["o desenho do vazado (4 × 4 aberturas, paredes de 20 mm) é REPRESENTATIVO — conferir o modelo escolhido"] }),

    /* ==== 24/12/2026 — famílias e canaletas que faltavam (concreto). `foraTabela`: medida de fabricante fora da Tabela 2 da NBR 6136-1:2026. */
    /* M12,5 · 11,5 cm, família 39 */
    peca("bc-115x19x39", "concreto", "Bloco de concreto estrutural 11,5×19×39", 0.115, 0.19, 0.39, "inteiro", "bc-M125-39", 10, [["AR", "11,5×19×39 = 10 kg; classe C"], ["MU", "família 11,5 (classe C): bloco 11,5×19×39"]], { alveolos: 2 }),
    peca("bc-115x19x19", "concreto", "Meio bloco de concreto estrutural 11,5×19×19", 0.115, 0.19, 0.19, "meio", "bc-M125-39", 5, [["AR", "11,5×19×19 = 5 kg"], ["MU", "meio bloco 11,5×19×19"]], { alveolos: 1 }),
    peca("bc-can-115x19x39", "concreto", "Canaleta U de concreto 11,5×19×39", 0.115, 0.19, 0.39, "canaleta-u", "bc-M125-39", 11.3, [["AR", "canaleta 11,5×19×39 = 11,3 kg"], ["MU", "canaleta 11,5×19×39"]], { canaleta: "U" }),
    peca("bc-can-115x19x19", "concreto", "Meia canaleta U de concreto 11,5×19×19", 0.115, 0.19, 0.19, "meia-canaleta", "bc-M125-39", null, [["MU", "meia canaleta 11,5×19×19"]], { canaleta: "U" }),
    peca("bc-115x19x09", "concreto", "Compensador de concreto 11,5×19×9", 0.115, 0.19, 0.09, "compensador", "bc-M125-39", 2.9, [["AR", "compensador 11,5×19×9 = 2,9 kg"], ["MU", "compensador 11,5×19×9"]], { alveolos: 1 }),
    peca("bc-115x19x04", "concreto", "Compensador de concreto 11,5×19×4 (maciço)", 0.115, 0.19, 0.04, "compensador", "bc-M125-39", 1.5, [["AR", "compensador 11,5×19×4 = 1,5 kg"]], { alveolos: 0 }),
    /* M12,5 · 11,5 cm, modulação de 12,5 (inteiro 24, meio 11,5, amarração 36,5) */
    peca("bc-115x19x24", "concreto", "Bloco de concreto estrutural 11,5×19×24", 0.115, 0.19, 0.24, "inteiro", "bc-M125-24", 5.6, [["MB", "ME1224: 11,5×19×24 = 5,6 kg"], ["AR", "11,5×19×24 = 5,6 kg"]], { alveolos: 2, foraTabela: true }),
    peca("bc-115x19x115", "concreto", "Meio bloco de concreto estrutural 11,5×19×11,5", 0.115, 0.19, 0.115, "meio", "bc-M125-24", 3.1, [["MB", "ME1212: 11,5×19×11,5 = 3,1 kg"], ["AR", "11,5×19×11,5 = 3,5 kg"]], { alveolos: 1, foraTabela: true }),
    peca("bc-115x19x365", "concreto", "Bloco de amarração T de concreto 11,5×19×36,5", 0.115, 0.19, 0.365, "amarracao-t", "bc-M125-24", 9, [["MB", "ME1236: 11,5×19×36,5 = 9 kg"], ["AR", "11,5×19×36,5 = 9 kg"]], { alveolos: 3, foraTabela: true }),
    peca("bc-can-115x19x24", "concreto", "Canaleta U de concreto 11,5×19×24", 0.115, 0.19, 0.24, "canaleta-u", "bc-M125-24", 7, [["AR", "canaleta 11,5×19×24 = 7 kg"]], { canaleta: "U", foraTabela: true }),
    /* M10 · 9 cm: meio e canaletas */
    peca("bc-9x19x19", "concreto", "Meio bloco de concreto estrutural 9×19×19", 0.09, 0.19, 0.19, "meio", "bc-M10-39", 3.6, [["MB", "ME1020: 9×19×19 = 3,6 kg"]], { alveolos: 1, conferir: ["NBR 6136-1:2026: bloco de 90 mm só na classe C — conferir a classe do fornecedor"] }),
    peca("bc-can-9x19x39", "concreto", "Canaleta U de concreto estrutural 9×19×39", 0.09, 0.19, 0.39, "canaleta-u", "bc-M10-39", 8.7, [["MBC", "MC1040: 9×19×39 = 8,7 kg"]], { canaleta: "U" }),
    peca("bc-can-9x19x19", "concreto", "Meia canaleta U de concreto estrutural 9×19×19", 0.09, 0.19, 0.19, "meia-canaleta", "bc-M10-39", 4.5, [["MBC", "MC1020: 9×19×19 = 4,5 kg"]], { canaleta: "U" }),
    /* canaletas J (a = lado ALTO, aBaixo = lado do apoio da laje) e canaleta baixa (compensadora) */
    peca("bc-canj-9x31x19", "concreto", "Canaleta J de concreto 9×31/19×19", 0.09, 0.31, 0.19, "canaleta-j", "bc-M10-39", 5.8, [["MBC", "MCJ1030: largura 9, altura 31/19, comprimento 19 = 5,8 kg"]], { canaleta: "J", aBaixo: 0.19, foraTabela: true }),
    peca("bc-canj-14x19x14", "concreto", "Canaleta J de concreto 14×19/7×14", 0.14, 0.19, 0.14, "canaleta-j", "bc-M15-29", 3.4, [["MBC", "MCJ1515: largura 14, altura 19/7, comprimento 14 = 3,4 kg"]], { canaleta: "J", aBaixo: 0.07 }),
    peca("bc-canj-14x19x19-b11", "concreto", "Canaleta J de concreto 14×19/11×19", 0.14, 0.19, 0.19, "canaleta-j", "bc-M15-39", null, [["TA", "desenho: J 14×19, lados 19 e 11"]], { canaleta: "J", aBaixo: 0.11 }),
    peca("bc-canj-14x27x19", "concreto", "Canaleta J de concreto 14×27/19×19", 0.14, 0.27, 0.19, "canaleta-j", "bc-M15-39", null, [["TA", "desenho: J 14×19, lados 27 e 19"]], { canaleta: "J", aBaixo: 0.19, foraTabela: true }),
    peca("bc-canj-14x29x19", "concreto", "Canaleta J de concreto 14×29/19×19", 0.14, 0.29, 0.19, "canaleta-j", "bc-M15-39", 7.6, [["MBC", "MCJ1530: largura 14, altura 29/19, comprimento 19 = 7,6 kg"], ["TA", "desenho: J 14×19, lados 29 e 19"]], { canaleta: "J", aBaixo: 0.19, foraTabela: true }),
    peca("bc-canj-14x31x19", "concreto", "Canaleta J de concreto 14×31/19×19", 0.14, 0.31, 0.19, "canaleta-j", "bc-M15-39", null, [["TA", "desenho: J 14×19, lados 31 e 19"]], { canaleta: "J", aBaixo: 0.19, foraTabela: true }),
    peca("bc-canj-14x35x19", "concreto", "Canaleta J de concreto 14×35/19×19", 0.14, 0.35, 0.19, "canaleta-j", "bc-M15-39", null, [["TA", "desenho: J 14×19, lados 35 e 19"]], { canaleta: "J", aBaixo: 0.19, foraTabela: true }),
    peca("bc-canc-14x11x19", "concreto", "Canaleta baixa (compensadora) de concreto 14×11×19", 0.14, 0.11, 0.19, "canaleta-comp", "bc-M15-39", null, [["TA", "desenho: canaleta 14×19 com 11 de altura"]], { canaleta: "U", foraTabela: true }),

    /* ==== 24/12/2026 — CERÂMICO ESTRUTURAL. `foraTabela`: medida de fabricante que não está na transcrição da Tabela 4 da NBR 15270-1:2023. */
    /* família 29 de 14 cm: complementos */
    peca("ce-14x19x09", "ceramico_estrutural", "Compensador cerâmico estrutural 14×19×9", 0.14, 0.19, 0.09, "compensador", "ce-29", 2.7, [["P14", "Compensador 9: L14/H19/C9 = 2,70 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
    peca("ce-14x19x04", "ceramico_estrutural", "Compensador cerâmico estrutural 14×19×4", 0.14, 0.19, 0.04, "compensador", "ce-29", 1.7, [["P14", "Compensador 4: L14/H19/C4 = 1,70 kg"], ["SE", "BC14/4: 14×19×4"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
    peca("ce-canc-14x10x29", "ceramico_estrutural", "Canaleta baixa (compensadora) cerâmica 14×10×29", 0.14, 0.1, 0.29, "canaleta-comp", "ce-29", 3, [["P14", "Canaleta U: L14/H10/C29 = 3,00 kg"]], { canaleta: "U", conferir: ["a ficha diz que não tem função estrutural"], foraTabela: true }),
    peca("ce-canj-14x19x29", "ceramico_estrutural", "Canaleta J cerâmica 14×19/10×29", 0.14, 0.19, 0.29, "canaleta-j", "ce-29", 4, [["P14", "Canaleta J: L14/H19-10/C29 = 4,00 kg"]], { canaleta: "J", aBaixo: 0.1, conferir: ["a ficha diz que não tem função estrutural; há também a J de 19/15 (4,50 kg)"] }),
    peca("ce-ele-14x19x29", "ceramico_estrutural", "Bloco elétrico cerâmico 14×19×29 (caixa 4×2)", 0.14, 0.19, 0.29, "eletrico", "ce-29", 6.1, [["P14", "Cx. Luz 4x2: L14/H19/C29 = 6,10 kg"]], { furos: { eixo: "y", nz: 1, nx: 2 }, conferir: ["o recorte da caixinha não é desenhado; há também a versão 4×4 (5,90 kg)"] }),
    peca("ce-hid-14x19x29", "ceramico_estrutural", "Bloco hidráulico cerâmico 14×19×29", 0.14, 0.19, 0.29, "hidraulico", "ce-29", 4.9, [["SE", "BH30 (bloco hidráulico): 14×19×29 = 4,9 kg, fbk 4,0 MPa"]], { furos: { eixo: "y", nz: 1, nx: 2 } }),
    peca("ce-45-14x19x21", "ceramico_estrutural", "Bloco cerâmico de canto 45° 14×19×21", 0.14, 0.19, 0.21, "canto-45", "ce-29", 5, [["SE", "BE45°: 14×19×15×14×6×21 = 5,0 kg, sob encomenda"]], { furos: { eixo: "y", nz: 1, nx: 1 }, conferir: ["a peça é chanfrada (faces de 21, 15, 14, 14 e 6 cm): aqui vai a caixa envolvente 14×19×21"], foraTabela: true }),
    /* família 39 de 14 cm: amarração T 54, compensadores e canaletas */
    peca("ce-14x19x54", "ceramico_estrutural", "Bloco cerâmico estrutural de amarração T 14×19×54", 0.14, 0.19, 0.54, "amarracao-t", "ce-39", 10.5, [["SE", "BE55: 14×19×54 = 10,5 kg"]], { furos: { eixo: "y", nz: 1, nx: 3 } }),
    peca("ce-14x19x09-se", "ceramico_estrutural", "Compensador cerâmico estrutural 14×19×9 (família 39)", 0.14, 0.19, 0.09, "compensador", "ce-39", 2.5, [["SE", "BC14/9: 14×19×9 = 2,5 kg (formato de uso)"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
    peca("ce-14x19x04-gr", "ceramico_estrutural", "Compensador cerâmico estrutural 14×19×4 (família 39)", 0.14, 0.19, 0.04, "compensador", "ce-39", 1.35, [["GR", "BV14-4: 14×19×4 = 1,35 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
    peca("ce-canc-14x09x39", "ceramico_estrutural", "Canaleta compensadora cerâmica 14×9×39", 0.14, 0.09, 0.39, "canaleta-comp", "ce-39", 4.4, [["GR", "CC14: 14×(7 ou 9)×39 = 4,40 kg"], ["SE", "CC40/9: 14×9×39"]], { canaleta: "U", conferir: ["a ficha oferece também a compensadora de 7 e de 11 cm de altura: aqui a de 9"], foraTabela: true }),
    peca("ce-canj-14x19x39", "ceramico_estrutural", "Canaleta J cerâmica 14×19/9×39", 0.14, 0.19, 0.39, "canaleta-j", "ce-39", 7.2, [["GR", "CJ14: 14×(7 ou 9)19×39 = 7,20 kg"], ["SE", "CJ40/9: 14×9×19×39"]], { canaleta: "J", aBaixo: 0.09, conferir: ["a ficha oferece também o lado baixo de 7 e de 11 cm: aqui o de 9"] }),
    /* 11,5 cm, família 29 */
    peca("ce-115x19x29", "ceramico_estrutural", "Bloco cerâmico estrutural 11,5×19×29", 0.115, 0.19, 0.29, "inteiro", "ce-115-29", 5.6, [["P115", "BV.121929.00: 11,5×19×29 = 5,60 kg, 4 MPa"], ["SE", "BE30/11: 11,5×19×29"]], { furos: { eixo: "y", nz: 1, nx: 2 }, foraTabela: true }),
    peca("ce-115x19x14", "ceramico_estrutural", "Meio bloco cerâmico estrutural 11,5×19×14", 0.115, 0.19, 0.14, "meio", "ce-115-29", 2.8, [["P115", "Meio bloco: L11,5/H19/C14 = 2,80 kg"], ["SE", "BE15/11: 11,5×19×14"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
    peca("ce-115x19x415", "ceramico_estrutural", "Bloco cerâmico estrutural de amarração T 11,5×19×41,5", 0.115, 0.19, 0.415, "amarracao-t", "ce-115-29", null, [["CI", "blocos complementares: 11,5×19×41,5"]], { furos: { eixo: "y", nz: 1, nx: 3 }, foraTabela: true }),
    peca("ce-115x19x09", "ceramico_estrutural", "Compensador cerâmico estrutural 11,5×19×9", 0.115, 0.19, 0.09, "compensador", "ce-115-29", 2.2, [["P115", "Compensador 9: L11,5/H19/C9 = 2,20 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
    peca("ce-115x19x04", "ceramico_estrutural", "Compensador cerâmico estrutural 11,5×19×4", 0.115, 0.19, 0.04, "compensador", "ce-115-29", 1.1, [["P115", "Compensador 4: L11,5/H19/C4 = 1,10 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
    peca("ce-can-115x19x29", "ceramico_estrutural", "Canaleta cerâmica estrutural 11,5×19×29", 0.115, 0.19, 0.29, "canaleta-u", "ce-115-29", 5.3, [["SE", "C30/11: 11,5×19×29 = 5,3 kg (formato de uso)"], ["CI", "CAN 11,5×19×29"]], { canaleta: "U", foraTabela: true }),
    peca("ce-canj-115x19x29", "ceramico_estrutural", "Canaleta J cerâmica 11,5×19/9×29", 0.115, 0.19, 0.29, "canaleta-j", "ce-115-29", 3.6, [["SE", "CJ30/11/9: 11,5×9×19×29 = 3,6 kg"], ["CI", "CAN J 11,5×09×19×29"]], { canaleta: "J", aBaixo: 0.09, conferir: ["a ficha oferece também o lado baixo de 7 e de 11 cm: aqui o de 9"], foraTabela: true }),
    peca("ce-canc-115x09x29", "ceramico_estrutural", "Canaleta compensadora cerâmica 11,5×9×29", 0.115, 0.09, 0.29, "canaleta-comp", "ce-115-29", 2.4, [["SE", "CC30/11/9: 11,5×9×29 = 2,4 kg"]], { canaleta: "U", conferir: ["a ficha oferece também a compensadora de 7 e de 11 cm de altura: aqui a de 9"], foraTabela: true }),
    peca("ce-ele-115x19x29", "ceramico_estrutural", "Bloco elétrico cerâmico 11,5×19×29 (caixa 4×2)", 0.115, 0.19, 0.29, "eletrico", "ce-115-29", 5.3, [["P115", "Cx. Luz 4x2: L11,5/H19/C29 = 5,30 kg"]], { furos: { eixo: "y", nz: 1, nx: 2 }, conferir: ["o recorte da caixinha não é desenhado; há também a versão 4×4 (5,10 kg)"], foraTabela: true }),
    /* 11,5 cm, família 39 */
    peca("ce-115x19x39", "ceramico_estrutural", "Bloco cerâmico estrutural 11,5×19×39", 0.115, 0.19, 0.39, "inteiro", "ce-115-39", 5.95, [["GR", "BVL11: 11,5×19×39 = 5,95 kg"], ["SE", "BE40/11: 11,5×19×39 = 6,0 kg, fbk 4,0 e 6,0 MPa"]], { furos: { eixo: "y", nz: 1, nx: 2 }, foraTabela: true }),
    peca("ce-115x19x19", "ceramico_estrutural", "Meio bloco cerâmico estrutural 11,5×19×19", 0.115, 0.19, 0.19, "meio", "ce-115-39", 3.4, [["GR", "BE11-19: 11,5×19×19 = 3,40 kg"], ["SE", "BE20/11: 11,5×19×19 = 3,3 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
    peca("ce-115x19x315", "ceramico_estrutural", "Bloco cerâmico estrutural de amarração 11,5×19×31,5", 0.115, 0.19, 0.315, "amarracao-l", "ce-115-39", 5.6, [["GR", "BC31: 11,5×19×31,5 = 5,60 kg"], ["SE", "BE31,5: peça para amarração"]], { furos: { eixo: "y", nz: 1, nx: 2 }, foraTabela: true }),
    peca("ce-can-115x19x39", "ceramico_estrutural", "Canaleta cerâmica estrutural 11,5×19×39", 0.115, 0.19, 0.39, "canaleta-u", "ce-115-39", 6.83, [["GR", "C11: 11,5×19×39 = 6,83 kg"], ["SE", "C11: 11,5×19×39 = 6,6 kg"]], { canaleta: "U", foraTabela: true }),
    peca("ce-can-115x19x19", "ceramico_estrutural", "Meia canaleta cerâmica estrutural 11,5×19×19", 0.115, 0.19, 0.19, "meia-canaleta", "ce-115-39", 3.55, [["GR", "C11-19: 11,5×19×19 = 3,55 kg"]], { canaleta: "U", foraTabela: true }),
    peca("ce-canj-115x19x39", "ceramico_estrutural", "Canaleta J cerâmica 11,5×19/9×39", 0.115, 0.19, 0.39, "canaleta-j", "ce-115-39", 4.8, [["SE", "CJ40/11/9: 11,5×9×19×39 = 4,8 kg"], ["GR", "CJ11: 11,5×9×19×39"]], { canaleta: "J", aBaixo: 0.09, conferir: ["a ficha oferece também o lado baixo de 7 e de 11 cm: aqui o de 9"], foraTabela: true }),
    peca("ce-canc-115x09x39", "ceramico_estrutural", "Canaleta compensadora cerâmica 11,5×9×39", 0.115, 0.09, 0.39, "canaleta-comp", "ce-115-39", 3.8, [["GR", "CC11: 11,5×9×39 = 3,80 kg"], ["SE", "CC40/9: 11,5×9×39"]], { canaleta: "U", conferir: ["a ficha oferece também a compensadora de 7 e de 11 cm de altura: aqui a de 9"], foraTabela: true }),
    peca("ce-115x19x09-se", "ceramico_estrutural", "Compensador cerâmico estrutural 11,5×19×9 (família 39)", 0.115, 0.19, 0.09, "compensador", "ce-115-39", 2.1, [["SE", "BC11/9: 11,5×19×9 = 2,1 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
    peca("ce-115x19x04-se", "ceramico_estrutural", "Compensador cerâmico estrutural 11,5×19×4 (família 39)", 0.115, 0.19, 0.04, "compensador", "ce-115-39", 1.4, [["SE", "BC11/4: 11,5×19×4 = 1,4 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
    /* 19 cm, família 29 */
    peca("ce-19x19x29", "ceramico_estrutural", "Bloco cerâmico estrutural 19×19×29", 0.19, 0.19, 0.29, "inteiro", "ce-19-29", 7.5, [["P19", "BE.191929.00: 19×19×29 = 7,50 kg, 7 MPa"]], { furos: { eixo: "y", nz: 1, nx: 2 }, sinapi: "34590", foraTabela: true }),
    peca("ce-19x19x14", "ceramico_estrutural", "Meio bloco cerâmico estrutural 19×19×14", 0.19, 0.19, 0.14, "meio", "ce-19-29", 4.3, [["P19", "Meio bloco: L19/H19/C14 = 4,30 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
    peca("ce-19x19x09", "ceramico_estrutural", "Compensador cerâmico estrutural 19×19×9", 0.19, 0.19, 0.09, "compensador", "ce-19-29", 3, [["P19", "Compensador 9: L19/H19/C9 = 3,00 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
    peca("ce-19x19x04", "ceramico_estrutural", "Compensador cerâmico estrutural 19×19×4", 0.19, 0.19, 0.04, "compensador", "ce-19-29", 2, [["P19", "Compensador 4: L19/H19/C4 = 2,00 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
    peca("ce-can-19x19x29", "ceramico_estrutural", "Canaleta cerâmica 19×19×29", 0.19, 0.19, 0.29, "canaleta-u", "ce-19-29", 5.8, [["P19", "Canaleta: L19/H19/C29 = 5,80 kg"], ["SE", "C30/19: 19×19×29"]], { canaleta: "U", conferir: ["a ficha da Pauluzzi diz que não tem função estrutural"], foraTabela: true }),
    peca("ce-canj-19x19x29", "ceramico_estrutural", "Canaleta J cerâmica 19×19/10×29", 0.19, 0.19, 0.29, "canaleta-j", "ce-19-29", 5, [["P19", "Canaleta J: L19/H19-10/C29 = 5,00 kg"]], { canaleta: "J", aBaixo: 0.1, conferir: ["a ficha diz que não tem função estrutural"], foraTabela: true }),
    peca("ce-canc-19x10x29", "ceramico_estrutural", "Canaleta baixa (compensadora) cerâmica 19×10×29", 0.19, 0.1, 0.29, "canaleta-comp", "ce-19-29", 3.9, [["P19", "Canaleta U: L19/H10/C29 = 3,90 kg"]], { canaleta: "U", conferir: ["a ficha diz que não tem função estrutural"], foraTabela: true }),
    peca("ce-ele-19x19x29", "ceramico_estrutural", "Bloco elétrico cerâmico 19×19×29 (caixa 4×2)", 0.19, 0.19, 0.29, "eletrico", "ce-19-29", 7.3, [["P19", "Cx. Luz 4x2: L19/H19/C29 = 7,30 kg"]], { furos: { eixo: "y", nz: 1, nx: 2 }, conferir: ["o recorte da caixinha não é desenhado; há também a versão 4×4 (7,10 kg)"], foraTabela: true }),
    /* 19 cm, família 39 */
    peca("ce-19x19x39", "ceramico_estrutural", "Bloco cerâmico estrutural 19×19×39", 0.19, 0.19, 0.39, "inteiro", "ce-19-39", 8.25, [["GR", "BE19: 19×19×39 = 8,25 kg"], ["SE", "BE40/19-4: 19×19×39 = 8,25 kg, fbk 4,0 MPa"]], { furos: { eixo: "y", nz: 1, nx: 2 }, sinapi: "34591", foraTabela: true }),
    peca("ce-19x19x19", "ceramico_estrutural", "Meio bloco cerâmico estrutural 19×19×19", 0.19, 0.19, 0.19, "meio", "ce-19-39", 4.83, [["GR", "BE19-19: 19×19×19 = 4,83 kg"], ["SE", "BE20/19: 19×19×19 = 4,4 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
    peca("ce-can-19x19x39", "ceramico_estrutural", "Canaleta cerâmica estrutural 19×19×39", 0.19, 0.19, 0.39, "canaleta-u", "ce-19-39", 8.7, [["GR", "C19: 19×19×39 = 8,70 kg"], ["SE", "C19: 19×19×39 = 7,5 kg"]], { canaleta: "U", foraTabela: true }),
    peca("ce-can-19x19x19", "ceramico_estrutural", "Meia canaleta cerâmica estrutural 19×19×19", 0.19, 0.19, 0.19, "meia-canaleta", "ce-19-39", 4.35, [["GR", "C19-19: 19×19×19 = 4,35 kg"]], { canaleta: "U", foraTabela: true }),
    peca("ce-canj-19x19x39", "ceramico_estrutural", "Canaleta J cerâmica 19×19/9×39", 0.19, 0.19, 0.39, "canaleta-j", "ce-19-39", 8.7, [["GR", "CJ19: 19×(7 ou 9)19×39 = 8,70 kg"]], { canaleta: "J", aBaixo: 0.09, conferir: ["a ficha oferece também o lado baixo de 7 cm: aqui o de 9"], foraTabela: true }),
    peca("ce-canc-19x09x39", "ceramico_estrutural", "Canaleta compensadora cerâmica 19×9×39", 0.19, 0.09, 0.39, "canaleta-comp", "ce-19-39", 5.2, [["GR", "CC19: 19×(7 ou 9)×39 = 5,20 kg"]], { canaleta: "U", conferir: ["a ficha oferece também a compensadora de 7 cm: aqui a de 9"], foraTabela: true }),
    peca("ce-19x19x09-se", "ceramico_estrutural", "Compensador cerâmico estrutural 19×19×9 (família 39)", 0.19, 0.19, 0.09, "compensador", "ce-19-39", 3.4, [["SE", "BC19/9: 19×19×9 = 3,4 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
    peca("ce-19x19x04-se", "ceramico_estrutural", "Compensador cerâmico estrutural 19×19×4 (família 39)", 0.19, 0.19, 0.04, "compensador", "ce-19-39", 1.8, [["SE", "BC19/4: 19×19×4 = 1,8 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true })
  ];

  /* ------------------------------------------------------------ FAMÍLIAS
   * O que a paginação precisa: a peça de cada papel, a função, a composição
   * SINAPI por m² (que JÁ CONTA as unidades — regra do telhado) e as de
   * verga/contraverga pela espessura. `meio: null` = a obra CORTA o bloco
   * (o cerâmico de vedação não tem meio bloco no SINAPI). */
  var FAMILIAS = {
    "cv-8f-9":   { rotulo: "Cerâmico 8 furos 9×19×19 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-8f-9x19x19" }, comp: "103328", espCm: 10 },
    "cv-8f-9-29": { rotulo: "Cerâmico 8 furos 9×19×29 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-8f-9x19x29" }, comp: "103356", espCm: 10 },
    "cv-8f-11":  { rotulo: "Cerâmico 11,5×19×19 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-8f-11x19x19" }, comp: "103330", espCm: 10 },
    "cv-6f-9":   { rotulo: "Cerâmico 6 furos 9×14×19 em pé (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-6f-9x14x19" }, comp: "103332", espCm: 10 },
    "cv-6f-9-deitado": { rotulo: "Cerâmico 6 furos 9×14×19 deitado — parede de 14 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-6f-14x9x19" }, comp: "103334", espCm: 15 },
    "cv-6f-9-24": { rotulo: "Cerâmico 6 furos 9×14×24 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-6f-9x14x24" }, comp: "103352", espCm: 10 },
    "cv-6f-11":  { rotulo: "Cerâmico 6 furos 11,5×19×29 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-6f-11x19x29" }, comp: "103358", espCm: 10 },
    "cv-9f-11":  { rotulo: "Cerâmico 9 furos 11,5×14×24 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-9f-11x14x24" }, comp: "103354", espCm: 10 },
    "cv-9f-14":  { rotulo: "Cerâmico 9 furos 14×19×29 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-9f-14x19x29" }, comp: "103360", espCm: 15 },
    "cv-9f-14-39": { rotulo: "Cerâmico 9 furos 14×19×39 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-9f-14x19x39" }, comp: "103368", espCm: 15 },
    "cv-9f-19":  { rotulo: "Cerâmico 9 furos 19×19×29 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-9f-19x19x29" }, comp: "103362", espCm: 20 },
    "cv-4f-9":   { rotulo: "Cerâmico 4 furos 9×9×19 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-4f-9x9x19" }, comp: "103350", espCm: 10 },
    "cvv-14":    { rotulo: "Cerâmico de vedação 14×19×29 furos na vertical", funcao: "vedacao", grupo: "ceramico_vedacao_v", pecas: { inteiro: "cvv-14x19x29" }, comp: "103346", espCm: 15 },
    "ce-29":     { rotulo: "Cerâmico estrutural 14×19×29 (família 29)", funcao: "estrutural", grupo: "ceramico_estrutural", pecas: { inteiro: "ce-14x19x29", meio: "ce-14x19x14", "amarracao-t": "ce-14x19x44", "canaleta-u": "ce-can-14x19x29", comp9: "ce-14x19x09", comp4: "ce-14x19x04", "canaleta-j": "ce-canj-14x19x29", "canaleta-comp": "ce-canc-14x10x29", eletrico: "ce-ele-14x19x29", hidraulico: "ce-hid-14x19x29", "canto-45": "ce-45-14x19x21" }, comp: "89290", espCm: 15 },
    "ce-39":     { rotulo: "Cerâmico estrutural 14×19×39 (família 39)", funcao: "estrutural", grupo: "ceramico_estrutural", pecas: { inteiro: "ce-14x19x39", meio: "ce-14x19x19", "amarracao-l": "ce-14x19x34", "canaleta-u": "ce-can-14x19x39", "canaleta-34": "ce-can-14x19x34", "meia-canaleta": "ce-can-14x19x19", "amarracao-t": "ce-14x19x54", comp9: "ce-14x19x09-se", comp4: "ce-14x19x04-gr", "canaleta-j": "ce-canj-14x19x39", "canaleta-comp": "ce-canc-14x09x39" }, comp: "89282", espCm: 15 },
    "bc-M125-39": { rotulo: "Bloco de concreto estrutural 11,5×19×39 (M12,5, família 39)", funcao: "estrutural", grupo: "concreto", pecas: { inteiro: "bc-115x19x39", meio: "bc-115x19x19", "canaleta-u": "bc-can-115x19x39", "meia-canaleta": "bc-can-115x19x19", comp9: "bc-115x19x09", comp4: "bc-115x19x04" }, comp: null, espCm: 10,
      conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria estrutural para esta peça: o preço fica pendente (composição própria)"] },
    "bc-M125-24": { rotulo: "Bloco de concreto estrutural 11,5×19×24 (M12,5, modulação 12,5)", funcao: "estrutural", grupo: "concreto", pecas: { inteiro: "bc-115x19x24", meio: "bc-115x19x115", "amarracao-t": "bc-115x19x365", "canaleta-u": "bc-can-115x19x24" }, comp: null, espCm: 10,
      conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria estrutural para esta peça: o preço fica pendente (composição própria)"] },
    "ce-115-29": { rotulo: "Cerâmico estrutural 11,5×19×29 (M12,5, família 29)", funcao: "estrutural", grupo: "ceramico_estrutural", pecas: { inteiro: "ce-115x19x29", meio: "ce-115x19x14", "amarracao-t": "ce-115x19x415", "canaleta-u": "ce-can-115x19x29", "canaleta-j": "ce-canj-115x19x29", "canaleta-comp": "ce-canc-115x09x29", comp9: "ce-115x19x09", comp4: "ce-115x19x04", eletrico: "ce-ele-115x19x29" }, comp: null, espCm: 10,
      conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria estrutural para esta peça: o preço fica pendente (composição própria)"] },
    "ce-115-39": { rotulo: "Cerâmico estrutural 11,5×19×39 (M12,5, família 39)", funcao: "estrutural", grupo: "ceramico_estrutural", pecas: { inteiro: "ce-115x19x39", meio: "ce-115x19x19", "amarracao-l": "ce-115x19x315", "canaleta-u": "ce-can-115x19x39", "meia-canaleta": "ce-can-115x19x19", "canaleta-j": "ce-canj-115x19x39", "canaleta-comp": "ce-canc-115x09x39", comp9: "ce-115x19x09-se", comp4: "ce-115x19x04-se" }, comp: null, espCm: 10,
      conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria estrutural para esta peça: o preço fica pendente (composição própria)"] },
    "ce-19-29": { rotulo: "Cerâmico estrutural 19×19×29 (M20, família 29)", funcao: "estrutural", grupo: "ceramico_estrutural", pecas: { inteiro: "ce-19x19x29", meio: "ce-19x19x14", "canaleta-u": "ce-can-19x19x29", "canaleta-j": "ce-canj-19x19x29", "canaleta-comp": "ce-canc-19x10x29", comp9: "ce-19x19x09", comp4: "ce-19x19x04", eletrico: "ce-ele-19x19x29" }, comp: null, espCm: 20,
      conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria estrutural para esta peça: o preço fica pendente (composição própria)"] },
    "ce-19-39": { rotulo: "Cerâmico estrutural 19×19×39 (M20, família 39)", funcao: "estrutural", grupo: "ceramico_estrutural", pecas: { inteiro: "ce-19x19x39", meio: "ce-19x19x19", "canaleta-u": "ce-can-19x19x39", "meia-canaleta": "ce-can-19x19x19", "canaleta-j": "ce-canj-19x19x39", "canaleta-comp": "ce-canc-19x09x39", comp9: "ce-19x19x09-se", comp4: "ce-19x19x04-se" }, comp: null, espCm: 20,
      conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria estrutural para esta peça: o preço fica pendente (composição própria)"] },
    "tm-10":     { rotulo: "Tijolo maciço 5×10×20 (parede de 10)", funcao: "vedacao", grupo: "tijolo_macico", pecas: { inteiro: "tm-5x10x20" }, comp: "101159", espCm: 10,
                   conferir: ["a composição SINAPI 101159 conta 73,49 tijolos/m² — menos que a modulação de 1 cm de junta (79,37/m²): a premissa da Caixa é de junta mais grossa. O assentamento conta pela junta de 1 cm; o preço é o da composição"] },
    "tl-11":     { rotulo: "Tijolinho laminado aparente 5,5×11×23", funcao: "vedacao", grupo: "tijolo_macico", pecas: { inteiro: "tl-21f-5x11x23" }, comp: null, espCm: 10,
                   conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria de tijolinho laminado: o insumo 34401 existe, a composição fica PENDENTE (escolha no Orçamento do modelo)"] },
    "tm-ap-12":  { rotulo: "Tijolo maciço aparente 6×12×24", funcao: "vedacao", grupo: "tijolo_macico", pecas: { inteiro: "tm-ap-6x12x24" }, comp: null, espCm: 10,
                   conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria deste tijolo: composição PENDENTE"] },
    "bc-M10-ved": { rotulo: "Bloco de concreto 9×19×39 vedação (M10, classe C)", funcao: "vedacao", grupo: "concreto", pecas: { inteiro: "bc-ved-9x19x39", meio: "bc-ved-9x19x19", "meia-canaleta": "bc-ved-can-9x19x19" }, comp: "103316", espCm: 10 },
    "bc-M15-ved": { rotulo: "Bloco de concreto 14×19×39 vedação (M15, classe C)", funcao: "vedacao", grupo: "concreto", pecas: { inteiro: "bc-ved-14x19x39", meio: "bc-ved-14x19x19", "meia-canaleta": "bc-ved-can-14x19x19" }, comp: "103318", espCm: 15 },
    "bc-M20-ved": { rotulo: "Bloco de concreto 19×19×39 vedação (M20, classe C)", funcao: "vedacao", grupo: "concreto", pecas: { inteiro: "bc-ved-19x19x39", meio: "bc-ved-19x19x19", "meia-canaleta": "bc-ved-can-19x19x19" }, comp: "103320", espCm: 20 },
    "bc-M15-39": { rotulo: "Bloco de concreto estrutural 14×19×39 (M15, família 39)", funcao: "estrutural", grupo: "concreto", blocos: "39-14",
                   pecas: { inteiro: "bc-14x19x39", meio: "bc-14x19x19", "amarracao-l": "bc-14x19x34", "amarracao-t": "bc-14x19x54", "canaleta-u": "bc-can-14x19x39", "canaleta-34": "bc-can-14x19x34", "meia-canaleta": "bc-can-14x19x19", comp9: "bc-14x19x09", comp4: "bc-14x19x04", "canaleta-j": "bc-canj-14x19x39", "canaleta-comp": "bc-canc-14x11x19" },
                   comp: "89453", compPorClasse: { "4.5": "89453", "8": "104441", "14": "89455" }, espCm: 15 },
    "bc-M15-29": { rotulo: "Bloco de concreto estrutural 14×19×29 (M15, família 29)", funcao: "estrutural", grupo: "concreto", blocos: "29",
                   pecas: { inteiro: "bc-14x19x29", meio: "bc-14x19x14", "amarracao-t": "bc-14x19x44", "canaleta-u": "bc-can-14x19x29", "meia-canaleta": "bc-can-14x19x14", "canaleta-j": "bc-canj-14x19x14" },
                   comp: "89462", compPorClasse: { "4.5": "89462", "8": "104442", "14": "89464" }, espCm: 15 },
    "bc-M20-39": { rotulo: "Bloco de concreto estrutural 19×19×39 (M20)", funcao: "estrutural", grupo: "concreto", blocos: "39-19",
                   pecas: { inteiro: "bc-19x19x39", meio: "bc-19x19x19", "canaleta-u": "bc-can-19x19x39", "meia-canaleta": "bc-can-19x19x19", comp9: "bc-19x19x09", comp4: "bc-19x19x04" },
                   comp: null, espCm: 20,
                   conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria ESTRUTURAL 19×19×39: composição PENDENTE (a de vedação 103320 não serve para estrutural)"] },

    /* ==== 30/11/2026 — as composições de alvenaria da base MG 06/2026 que ainda não tinham família ==== */
    "cv-6f-9-39":  { rotulo: "Cerâmico 6 furos 9×19×39 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-6f-9x19x39" }, comp: "103364", espCm: 10 },
    "cv-6f-11-39": { rotulo: "Cerâmico 6 furos 11,5×19×39 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-6f-11x19x39" }, comp: "103366", espCm: 10 },
    "cv-9f-19-39": { rotulo: "Cerâmico 9 furos 19×19×39 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-9f-19x19x39" }, comp: "103370", espCm: 20 },
    "cvv-9":     { rotulo: "Cerâmico de vedação 9×19×39 furos na vertical", funcao: "vedacao", grupo: "ceramico_vedacao_v", pecas: { inteiro: "cvv-9x19x39" }, comp: "103322", espCm: 10 },
    "cvv-11":    { rotulo: "Cerâmico de vedação 11,5×19×29 furos na vertical", funcao: "vedacao", grupo: "ceramico_vedacao_v", pecas: { inteiro: "cvv-11x19x29" }, comp: "103344", espCm: 10 },
    "cvv-11-39": { rotulo: "Cerâmico de vedação 11,5×19×39 furos na vertical", funcao: "vedacao", grupo: "ceramico_vedacao_v", pecas: { inteiro: "cvv-11x19x39" }, comp: "103348", espCm: 10 },
    "cvv-14-39": { rotulo: "Cerâmico de vedação 14×19×39 furos na vertical", funcao: "vedacao", grupo: "ceramico_vedacao_v", pecas: { inteiro: "cvv-14x19x39" }, comp: "103324", espCm: 15 },
    "cvv-19":    { rotulo: "Cerâmico de vedação 19×19×39 furos na vertical", funcao: "vedacao", grupo: "ceramico_vedacao_v", pecas: { inteiro: "cvv-19x19x39" }, comp: "103326", espCm: 20 },
    "tm-ap2f-10": { rotulo: "Tijolo maciço aparente 2 furos 6,5×10×20", funcao: "vedacao", grupo: "tijolo_macico", pecas: { inteiro: "tm-ap2f-6x10x20" }, comp: null, espCm: 10,
                    conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria deste tijolo (o insumo 7256 existe): composição PENDENTE"] },
    "bc-M15-29-ved": { rotulo: "Bloco de concreto 14×19×29 vedação (M15, classe C)", funcao: "vedacao", grupo: "concreto", pecas: { inteiro: "bc-ved-14x19x29" }, comp: "103342", espCm: 15 },
    /* APARENTE: as mesmas peças da vedação; a composição é a do bloco que fica à vista (junta frisada, sem revestimento) */
    "bc-M10-ap": { rotulo: "Bloco de concreto 9×19×39 APARENTE (vedação)", funcao: "vedacao", grupo: "concreto", pecas: { inteiro: "bc-ved-9x19x39", meio: "bc-ved-9x19x19", "meia-canaleta": "bc-ved-can-9x19x19" }, comp: "103336", espCm: 10, aparente: true },
    "bc-M15-ap": { rotulo: "Bloco de concreto 14×19×39 APARENTE (vedação)", funcao: "vedacao", grupo: "concreto", pecas: { inteiro: "bc-ved-14x19x39", meio: "bc-ved-14x19x19", "meia-canaleta": "bc-ved-can-14x19x19" }, comp: "103338", espCm: 15, aparente: true },
    "bc-M20-ap": { rotulo: "Bloco de concreto 19×19×39 APARENTE (vedação)", funcao: "vedacao", grupo: "concreto", pecas: { inteiro: "bc-ved-19x19x39", meio: "bc-ved-19x19x19", "meia-canaleta": "bc-ved-can-19x19x19" }, comp: "103340", espCm: 20, aparente: true },
    "bc-M10-39": { rotulo: "Bloco de concreto estrutural 9×19×39 (M10)", funcao: "estrutural", grupo: "concreto", pecas: { inteiro: "bc-9x19x39", meio: "bc-9x19x19", "canaleta-u": "bc-can-9x19x39", "meia-canaleta": "bc-can-9x19x19", "canaleta-j": "bc-canj-9x31x19" }, comp: null, espCm: 10,
                   conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria ESTRUTURAL de 9 cm: composição PENDENTE; NBR 6136-1:2026: bloco de 90 mm só na classe C, até um pavimento"] },
    "cc-75":  { rotulo: "Concreto celular 7,5×30×60 (vedação)", funcao: "vedacao", grupo: "concreto_celular", pecas: { inteiro: "cc-75x30x60" }, comp: null, espCm: 10,
                conferir: ["SINAPI MG 06/2026 tem o insumo 41371 e não tem composição de alvenaria de 7,5 cm: composição PENDENTE"] },
    "cc-10":  { rotulo: "Concreto celular 10×30×60 (vedação)", funcao: "vedacao", grupo: "concreto_celular", pecas: { inteiro: "cc-10x30x60" }, comp: "101154", espCm: 10 },
    "cc-125": { rotulo: "Concreto celular 12,5×30×60 (vedação)", funcao: "vedacao", grupo: "concreto_celular", pecas: { inteiro: "cc-125x30x60" }, comp: null, espCm: 15,
                conferir: ["SINAPI MG 06/2026 tem o insumo 41372 e não tem composição de alvenaria de 12,5 cm: composição PENDENTE"] },
    "cc-15":  { rotulo: "Concreto celular 15×30×60 (vedação)", funcao: "vedacao", grupo: "concreto_celular", pecas: { inteiro: "cc-15x30x60" }, comp: "101155", espCm: 15 },
    "cc-20":  { rotulo: "Concreto celular 20×30×60 (vedação)", funcao: "vedacao", grupo: "concreto_celular", pecas: { inteiro: "cc-20x30x60" }, comp: "101156", espCm: 20 },
    "gs-7":   { rotulo: "Bloco de gesso 7 cm (vazado)", funcao: "vedacao", grupo: "gesso", pecas: { inteiro: "gs-7x50x67" }, comp: "101157", espCm: 10 },
    "gs-10":  { rotulo: "Bloco de gesso 10 cm (maciço)", funcao: "vedacao", grupo: "gesso", pecas: { inteiro: "gs-10x50x67" }, comp: "101158", espCm: 10 },
    "sc-15":  { rotulo: "Tijolo de solo-cimento 7×15×30 (ecológico)", funcao: "vedacao", grupo: "solo_cimento", pecas: { inteiro: "sc-15x7x30" }, comp: "101160", espCm: 15 },
    "bv-8":   { rotulo: "Bloco de vidro canelado 8×19×19", funcao: "vedacao", grupo: "vidro", pecas: { inteiro: "bv-8x19x19" }, comp: "101164", espCm: 10 },
    "bv-6":   { rotulo: "Bloco de vidro veneziana 6×20×20", funcao: "vedacao", grupo: "vidro", pecas: { inteiro: "bv-6x20x20" }, comp: "101163", espCm: 10 },
    "cob-cer":  { rotulo: "Cobogó cerâmico 7×20×20", funcao: "vedacao", grupo: "cobogo_ceramico", pecas: { inteiro: "cob-cer-7x20x20" }, comp: "101162", espCm: 10 },
    "cob-conc": { rotulo: "Cobogó de concreto 7×50×50", funcao: "vedacao", grupo: "cobogo_concreto", pecas: { inteiro: "cob-conc-7x50x50" }, comp: "101161", espCm: 10 }
  };

  /* verga e contraverga SINAPI por espessura (AF_03/2024, conferidas na base MG 06/2026):
     moldada com bloco canaleta (estrutural e concreto) ou pré-moldada (cerâmico de vedação) */
  var VERGA_SINAPI = {
    canaleta: { verga: { 10: "105026", 15: "105025", 20: "93191" }, contraverga: { 10: "105032", 15: "105031", 20: "93199" } },
    /* pré-moldada: a composição de verga vale "COM ATÉ 1,5 M DE VÃO"; acima disso, moldada in loco em concreto */
    premoldada: { verga: { 10: "105022", 15: "105021", 20: "93184" }, contraverga: { 10: "105028", 15: "105027", 20: "93194" } },
    moldada: { verga: { 10: "105024", 15: "105023", 20: "93187" }, contraverga: { 10: "105030", 15: "105029", 20: "93197" } }
  };
  /* graute das canaletas da ALVENARIA ESTRUTURAL (AF_06/2026, conferidas na base MG 06/2026): a canaleta já está
     na composição por m² (89453… têm o insumo CANALETA); à parte, só o graute por m³ e a armadura por kg */
  var AVISO_EDICAO = "valor da edição anterior — conferir na edição vigente";
  var GRAUTE_SINAPI = { verga: "89995", cinta: "89995", contraverga: "89994" };   /* GRAUTEAMENTO DE CINTA SUPERIOR OU DE VERGA / DE CINTA INTERMEDIÁRIA OU DE CONTRAVERGA EM ALVENARIA ESTRUTURAL, FGK = 20 MPA — M3 */
  var ENCUNHAMENTO_SINAPI = "93200";   /* FIXAÇÃO (ENCUNHAMENTO) DE ALVENARIA DE VEDAÇÃO COM ARGAMASSA APLICADA COM BISNAGA. AF_03/2024 — M */

  var POR_ID = {};
  UNIDADES.forEach(function (u) { POR_ID[u.id] = u; });
  /* o comprimento do bloco inteiro nas peças de amarração: é dele que sai a largura do furo grande (ver geometria) */
  UNIDADES.forEach(function (u) { var f = /^amarracao/.test(u.papel || "") && u.familia && FAMILIAS[u.familia], i = f && POR_ID[f.pecas.inteiro]; if (i) u.amarra = i.c; });

  function paredeDe(u) {
    if (!u || !u.parede) return null;
    if (typeof u.parede === "object") return u.parede;
    return PAREDE[u.parede] || null;
  }

  /* massa publicada (concreto: o peso de referência do js/blocos.js) */
  function massaDe(u) {
    if (!u) return { kg: null, fonte: "", metodo: "sem-fonte" };
    if (u.massa && u.massa.kg != null) return u.massa;
    var B = BL();
    if (u.blocos && B && B.pesoDe) {
      var kg = B.pesoDe(u.blocos), org = B.origemDoPeso ? B.origemDoPeso(u.blocos) : null;
      if (kg != null) return { kg: kg, fonte: "js/blocos.js (" + u.blocos + (org && org.fabricante ? " — " + org.fabricante : "") + ")", metodo: org && org.metodo ? org.metodo : "referencia" };
    }
    return { kg: null, fonte: "sem fonte — conferir a ficha do fornecedor", metodo: "sem-fonte" };
  }

  /* ================================================== GEOMETRIA DA PEÇA
   * Caixas {x,y,z,w,h,d} (canto mínimo + tamanho), no referencial da peça:
   * x ao longo da parede [0, c], y para cima [0, a], z na espessura
   * [-l/2, l/2]. `c`/`a` opcionais: a peça CORTADA (o pedaço que a obra
   * serra) — os furos horizontais seguem inteiros no corte (é o mesmo bloco
   * serrado); os verticais são recontados no comprimento novo.
   * Devolve também `furos` (as cavidades, com o eixo) para a conferência.
   * ================================================================== */
  function geometria(idOuU, opts) {
    opts = opts || {};
    var u = typeof idOuU === "string" ? POR_ID[idOuU] : idOuU;
    if (!u) return null;
    var c = num(opts.c, u.c), a = num(opts.a, u.a), l = u.l;
    var cx = [], furos = [], pw = paredeDe(u);
    function caixa(x, y, z, w, h, d) { if (w > 1e-5 && h > 1e-5 && d > 1e-5) cx.push({ x: r4(x), y: r4(y), z: r4(z), w: r4(w), h: r4(h), d: r4(d) }); }
    var f = u.furos;
    if (opts.simples || (!f && !u.alveolos && !u.canaleta)) {
      caixa(0, 0, -l / 2, c, a, l);
      return { caixas: cx, furos: furos, triangulos: cx.length * 12, unidade: u.id };
    }
    if (u.canaleta) {
      var e = pw ? pw.ext : 0.02, fundo = Math.max(0.03, e);
      caixa(0, 0, -l / 2, c, a, e);                         /* casca da face de fora */
      var hDentro = u.canaleta === "J" ? num(u.aBaixo, a - 0.05) : a;      /* J: a face de dentro mais baixa (apoio da laje) */
      caixa(0, 0, l / 2 - e, c, hDentro, e);                /* casca da face de dentro */
      caixa(0, 0, -l / 2 + e, c, fundo, l - 2 * e);         /* fundo do U */
      /* na J o graute vai até a aba baixa: o que fica acima é o concreto da própria laje, medido nela */
      furos.push({ eixo: "x", x: 0, y: fundo, z: -l / 2 + e, w: c, h: hDentro - fundo, d: l - 2 * e, canal: true });
      return { caixas: cx, furos: furos, triangulos: cx.length * 12, unidade: u.id };
    }
    if (f && f.eixo === "z") {
      /* ELEMENTO VAZADO (cobogó, 30/11/2026): as aberturas ATRAVESSAM a parede — moldura + grade nx × ny de septos */
      var ez = f.e || 0.015, nxz = f.nx || 1, nyz = f.ny || 1;
      var wz = (c - (nxz + 1) * ez) / nxz, hz = (a - (nyz + 1) * ez) / nyz;
      for (var iy = 0; iy <= nyz; iy++) caixa(0, iy * (hz + ez), -l / 2, c, ez, l);                    /* travessas (inclusive base e topo) */
      for (var ixz = 0; ixz <= nxz; ixz++) for (var jy = 0; jy < nyz; jy++)
        caixa(ixz * (wz + ez), ez + jy * (hz + ez), -l / 2, ez, hz, l);                                 /* montantes entre as travessas */
      for (var ax = 0; ax < nxz; ax++) for (var ay = 0; ay < nyz; ay++)
        furos.push({ eixo: "z", x: r4(ez + ax * (wz + ez)), y: r4(ez + ay * (hz + ez)), z: r4(-l / 2), w: r4(wz), h: r4(hz), d: l, vazado: true });
      return { caixas: cx, furos: furos, triangulos: cx.length * 12, unidade: u.id, vazado: true };
    }
    if (f && f.eixo === "x") {
      /* furos HORIZONTAIS, paralelos ao comprimento: a seção L × A tem a grade nz × ny */
      var ext = pw.ext, s = pw.septo, nz = f.nz, ny = f.ny;
      var fw = (l - 2 * ext - (nz - 1) * s) / nz, fh = (a - 2 * ext - (ny - 1) * s) / ny;
      caixa(0, 0, -l / 2, c, a, ext);                 /* face cheia de fora (z−) */
      caixa(0, 0, l / 2 - ext, c, a, ext);            /* face cheia de dentro (z+) */
      caixa(0, 0, -l / 2 + ext, c, ext, l - 2 * ext);         /* casca de baixo */
      caixa(0, a - ext, -l / 2 + ext, c, ext, l - 2 * ext);   /* casca de cima */
      for (var i = 1; i < nz; i++) caixa(0, ext, -l / 2 + ext + i * fw + (i - 1) * s, c, a - 2 * ext, s);
      for (var k = 1; k < ny; k++) caixa(0, ext + k * fh + (k - 1) * s, -l / 2 + ext, c, s, l - 2 * ext);
      for (var zi = 0; zi < nz; zi++) for (var yi = 0; yi < ny; yi++)
        furos.push({ eixo: "x", x: 0, y: r4(ext + yi * (fh + s)), z: r4(-l / 2 + ext + zi * (fw + s)), w: c, h: r4(fh), d: r4(fw) });
      return { caixas: cx, furos: furos, triangulos: cx.length * 12, unidade: u.id, furoW: r4(fw), furoH: r4(fh) };
    }
    /* furos VERTICAIS (alvéolos do concreto, cerâmico estrutural, vedação "na vertical", tijolo de 2/21 furos) */
    var nzv = f ? f.nz : 1, nx;
    if (u.alveolos != null) nx = u.alveolos;
    else nx = f ? f.nx : 0;
    if (opts.c != null && u.c > 0 && nx > 0) nx = Math.max(0, Math.round(nx * c / u.c));   /* peça cortada: menos alvéolos */
    if (f && f.d && !u.alveolos) {
      /* furos pequenos (tijolo maciço com furos, laminado): a peça é cheia por fora; os furos não mudam a face */
      caixa(0, 0, -l / 2, c, a, l);
      var px = c / nx, pz = l / nzv;
      for (var ix = 0; ix < nx; ix++) for (var iz = 0; iz < nzv; iz++)
        furos.push({ eixo: "y", x: r4((ix + 0.5) * px - f.d / 2), y: 0, z: r4(-l / 2 + (iz + 0.5) * pz - f.d / 2), w: f.d, h: a, d: f.d, oculto: true });
      return { caixas: cx, furos: furos, triangulos: cx.length * 12, unidade: u.id };
    }
    var exv = pw ? pw.ext : 0.025, sv = pw ? pw.septo : 0.025;
    if (!(nx > 0)) { caixa(0, 0, -l / 2, c, a, l); return { caixas: cx, furos: furos, triangulos: cx.length * 12, unidade: u.id, macico: true }; }
    caixa(0, 0, -l / 2, c, a, exv);                  /* casca longitudinal de fora (a FACE) */
    caixa(0, 0, l / 2 - exv, c, a, exv);             /* casca longitudinal de dentro */
    var vaoX = (c - (nx + 1) * sv) / nx, W = [], X0 = [];
    for (var w0 = 0; w0 < nx; w0++) W.push(vaoX);
    /* BLOCO DE AMARRAÇÃO (26/12/2026): o 34 e o 54 não têm furos iguais. O furo grande é do tamanho do furo do bloco inteiro da família (u.amarra), para bater com o da fiada de
       cima; o que sobra é o furo menor, que fica no eixo do encontro (na ponta do 34, no meio do 54). A peça nasce com o menor em x = 0; `inv` vira a peça. */
    if (u.amarra && Math.abs(c - u.c) < 0.002 && (nx === 2 || nx === 3)) {
      var gr = (u.amarra - 3 * sv) / 2, me = c - (nx + 1) * sv - (nx - 1) * gr;
      if (me > 0.03) W = nx === 3 ? [gr, me, gr] : (opts.inv ? [gr, me] : [me, gr]);
    }
    for (var w = 0, xw = 0; w <= nx; w++) { caixa(xw, 0, -l / 2 + exv, sv, a, l - 2 * exv); X0.push(xw + sv); xw += sv + (W[w] || 0); }   /* septos transversais (inclusive as pontas) */
    var vaoZ = (l - 2 * exv - (nzv - 1) * sv) / nzv;
    for (var z2 = 1; z2 < nzv; z2++) caixa(0, 0, -l / 2 + exv + z2 * vaoZ + (z2 - 1) * sv, c, a, sv);   /* septo longitudinal interno */
    for (var a1 = 0; a1 < nx; a1++) for (var a2 = 0; a2 < nzv; a2++)
      furos.push({ eixo: "y", x: r4(X0[a1]), y: 0, z: r4(-l / 2 + exv + a2 * (vaoZ + sv)), w: r4(W[a1]), h: a, d: r4(vaoZ) });
    return { caixas: cx, furos: furos, triangulos: cx.length * 12, unidade: u.id, alveolo: { w: r4(vaoX), d: r4(vaoZ) } };
  }

  /* A FACE DA PAREDE É CHEIA? (z = −l/2 e z = +l/2). Cada face tem de estar
   * 100% coberta por caixas encostadas nela, e nenhum furo pode abrir nela.
   * É a régua do defeito "furos para frente". */
  function faceCheia(geo, u, lado) {
    if (!geo || !u) return false;
    var zf = lado > 0 ? u.l / 2 : -u.l / 2, area = 0, c = 0, a = 0;
    geo.caixas.forEach(function (b) { c = Math.max(c, b.x + b.w); a = Math.max(a, b.y + b.h); });
    geo.caixas.forEach(function (b) {
      var toca = lado > 0 ? Math.abs(b.z + b.d - zf) < 1e-4 : Math.abs(b.z - zf) < 1e-4;
      if (toca) area += b.w * b.h;
    });
    var furoNaFace = geo.furos.some(function (h) {
      if (h.oculto || h.canal) return false;
      return lado > 0 ? Math.abs(h.z + h.d - zf) < 1e-4 : Math.abs(h.z - zf) < 1e-4;
    });
    return !furoNaFace && area >= c * a - 1e-6;
  }

  /* volume de material da peça (as caixas só se sobrepõem no cruzamento de dois septos: s × s × c, desprezível) */
  function volumeSolido(geo) {
    var v = 0; if (!geo) return 0;
    geo.caixas.forEach(function (b) { v += b.w * b.h * b.d; });
    return v;
  }

  var AlvUnidades = {
    JUNTA: JUNTA, FONTES: FONTES, PAREDE: PAREDE, UNIDADES: UNIDADES, FAMILIAS: FAMILIAS,
    VERGA_SINAPI: VERGA_SINAPI, ENCUNHAMENTO_SINAPI: ENCUNHAMENTO_SINAPI, GRAUTE_SINAPI: GRAUTE_SINAPI, AVISO_EDICAO: AVISO_EDICAO,
    unidade: function (id) { return POR_ID[String(id)] || null; },
    familia: function (id) { var f = FAMILIAS[String(id)]; if (!f) return null; var o = clone(f); o.id = String(id); return o; },
    listarFamilias: function () { return Object.keys(FAMILIAS).map(function (k) { return { id: k, rotulo: FAMILIAS[k].rotulo, funcao: FAMILIAS[k].funcao, grupo: FAMILIAS[k].grupo }; }); },
    /* a peça de um papel na família (null: a obra corta o inteiro) */
    peca: function (famId, papel) { var f = FAMILIAS[famId]; if (!f) return null; var id = f.pecas[papel]; return id ? POR_ID[id] : null; },
    geometria: geometria,
    faceCheia: faceCheia,
    volumeSolido: volumeSolido,
    massa: function (id) { return massaDe(POR_ID[id]); },
    /* massa CALCULADA pela geometria (nunca no lugar da publicada): γ em kg/m³ do material da peça */
    massaCalculada: function (id) {
      var u = POR_ID[id]; if (!u) return null;
      var g = geometria(u), v = volumeSolido(g);
      /* só os materiais com γ de fonte: concreto (o calibrado do js/blocos.js) e cerâmica (NBR 6120:2019 Tabela 1, 18 kN/m³). Celular, gesso,
         solo-cimento, vidro: sem γ conferido aqui — não calcula (30/11/2026; antes caía tudo nos 1.800 da cerâmica) */
      var gama = (u.grupo === "concreto" || u.grupo === "cobogo_concreto") ? 2200 : (/^ceramico|^tijolo|^cobogo_ceramico/.test(u.grupo) ? 1800 : null);
      if (gama == null) return { kg: null, formula: "NÃO CALCULADO — sem massa específica de fonte para o grupo " + u.grupo + "; use a do fabricante", gama: null };
      return { kg: Math.round(v * gama * 100) / 100, formula: "volume das caixas da peça (" + r4(v * 1e3) + " L) × " + gama + " kg/m³ — CALCULADO, não publicado", gama: gama };
    },
    /* peças por m² na modulação (sem perda): 1 / ((c + j)(a + j)) */
    pecasPorM2: function (id, junta) {
      var u = POR_ID[id]; if (!u) return 0;
      var j = junta != null ? num(junta, JUNTA) : JUNTA;
      return r4(1 / ((u.c + j) * (u.a + j)));
    },
    /* a ficha que a tela e o teste leem */
    ficha: function (id) {
      var u = POR_ID[id]; if (!u) return null;
      var g = geometria(u), m = massaDe(u);
      var fontes = [{ doc: FONTES.SINAPI.doc, item: u.sinapi ? "insumo " + u.sinapi : "sem insumo SINAPI", url: FONTES.SINAPI.url }];
      if (u.grupo === "concreto") fontes.push({ doc: FONTES.NBR6136.doc, item: (u.foraTabela ? "" : "Tabela 2 (dimensões nominais), ") + "Tabela 4 (paredes), Tabelas 1 e 6 (classe e pavimentos)", url: FONTES.NBR6136.url });
      else if (/^ceramico/.test(u.grupo)) fontes.push({ doc: FONTES.NBR15270.doc, item: (u.foraTabela ? "" : "Tabelas 3 e 4 (dimensões nominais), ") + "Tabela 2 e item 5.2 (parede e septo)", url: FONTES.NBR15270.url });
      if (u.blocos) fontes.push({ doc: FONTES.BLOCOS_JS.doc, item: u.blocos, url: null });
      /* EDIÇÃO DA NORMA: dimensões, paredes e classes foram conferidas em 21/10/2026 no texto da 6136-1:2026 e da
         15270-1:2023 (tools/test-alv-normas-2026.js). Fica marcado só o que a norma vigente não traz. */
      var conferir = (u.conferir || []).slice();
      if (u.foraTabela) conferir.push(u.grupo === "concreto"
        ? "medida de catálogo de fabricante, fora das dimensões nominais da Tabela 2 da NBR 6136-1:2026"
        : "medida de catálogo de fabricante: fora das dimensões nominais conferidas aqui na Tabela 4 da NBR 15270-1:2023");
      if (u.parede === "ceramico_vedacao") conferir.push("septo de 6 mm: a NBR 15270-1:2023 não traz mínimo de septo para o VED15 (só a soma das paredes ≥ 20 mm, item 5.2) — padrão de geometria, conferir a ficha do fornecedor");
      if (u.grupo === "tijolo_macico") conferir.push("a medida comercial do tijolo (SINAPI) não é uma das dimensões nominais da Tabela 5 da NBR 15270-1:2023 (largura 90, 115 ou 140 mm; altura 53, 57, 65, 90 ou 115 mm; comprimento 190, 240 ou 290 mm) — conferir a ficha do fornecedor");
      (u.fontes || []).forEach(function (f) { fontes.push(f); });
      return {
        id: u.id, nome: u.nome, grupo: u.grupo,
        real: { l: u.l, a: u.a, c: u.c },
        nominal: { l: r3(u.l + JUNTA), a: r3(u.a + JUNTA), c: r3(u.c + JUNTA) },
        junta: JUNTA,
        furos: u.furos ? { eixo: u.furos.eixo, n: geometria(u).furos.length, orientacao: u.furos.eixo === "x" ? "horizontal, paralelos à parede" : "vertical" } : (u.alveolos != null ? { eixo: "y", n: u.alveolos, orientacao: "vertical (alvéolos)" } : (u.canaleta ? { eixo: "x", n: 1, orientacao: "canal aberto em cima (canaleta " + u.canaleta + ")" } : null)),
        parede: paredeDe(u),
        massa: m, massaCalculada: this.massaCalculada(id),
        pecasPorM2: this.pecasPorM2(id), sinapi: u.sinapi || null,
        triangulos: g.triangulos, fontes: fontes, conferir: conferir, nota: u.nota || ""
      };
    }
  };

  global.AlvUnidades = AlvUnidades;
  if (typeof module !== "undefined" && module.exports) module.exports = AlvUnidades;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
