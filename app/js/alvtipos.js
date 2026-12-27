/* =====================================================================
 * alvtipos.js — TIPO DE PAREDE: as camadas com espessura real.
 *
 * Motor PURO (Node-testável, ES5). Espessuras em MILÍMETROS (é assim que
 * se especifica revestimento), geometria em metros.
 *
 * Isto é a estrutura do tipo ("Editar tipo → Estrutura"): a parede não tem uma
 * espessura digitada, ela tem CAMADAS, e a espessura é a soma delas. É a
 * diferença entre a parede crua ("14 cm") e a parede executiva:
 *
 *   bloco 14 cm  +  chapisco 5 + reboco 20 (dentro)
 *                +  chapisco 5 + emboço 25 (fora)   =  19,5 cm de verdade
 *
 * Sem isso: o 3D fica com a espessura errada, o revestimento não tem
 * área, e o peso — que o usuário pediu por parede, por nível e total —
 * não existe.
 *
 * O QUE ESTE MOTOR NÃO FAZ: casar código SINAPI. Isso é do
 * paredecebola.js, que já explode a parede em SERVIÇOS com código real
 * vindo do Escopo Inteligente. Aqui é a GEOMETRIA e o PESO das camadas.
 * Os dois se encontram pelo nome da camada.
 *
 * FONTES (verificáveis, nada inventado):
 *   · NBR 13749:2013 — espessuras admissíveis de revestimento de argamassa:
 *       parede interna  5 a 20 mm · parede externa 20 a 30 mm · teto ≤ 20 mm
 *   · NBR 7200:1998 — execução de revestimento de argamassa
 *   · NBR 6120:2019 — pesos específicos aparentes (Tabela 1 e 2)
 *   · NBR 6136-1:2026 — bloco vazado de concreto (via blocos.js; a 6136:2016 foi cancelada em 02/2026; conferida em 21/10/2026)
 * Onde o valor é PRÁTICA e não norma, está escrito assim no campo `fonte`.
 *
 * Teste: node tools/test-alvtipos.js
 * ===================================================================== */
(function (global) {
  "use strict";

  /* ⚠ RÉPLICA FIEL DE `Util.parseNum` (js/util.js). Este módulo é puro — o
     gate o roda em Node, onde `Util` não existe — então a regra vem copiada.
     ⚠ E CÓPIA APODRECE CALADA: as duas versões curtas que existiam neste
     projeto erram em direções OPOSTAS, e as duas já moveram dinheiro:
     `replace(/\./g,"")` lê "1234.56" como 123456 (×100); tratar o ponto só
     quando há vírgula lê "1.850.000" como 1,85 (÷1.000.000).
     A paridade com o `Util.parseNum` real é cobrada em tools/test-numbr.js. */
  function num(v) {
    if (typeof v === "number") return isFinite(v) ? v : 0;
    if (v == null) return 0;
    var s = String(v).trim();
    if (!s) return 0;
    s = s.replace(/[^0-9.,\-]/g, "");
    if (!s) return 0;
    var temV = s.indexOf(",") > -1, temP = s.indexOf(".") > -1;
    if (temV && temP) {
      if (s.lastIndexOf(",") > s.lastIndexOf(".")) s = s.replace(/\./g, "").replace(",", ".");
      else s = s.replace(/,/g, "");
    } else if (temV) {
      s = (s.match(/,/g) || []).length > 1 ? s.replace(/,/g, "") : s.replace(",", ".");
    } else if (temP && (s.match(/\./g) || []).length > 1) {
      if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
      else { var iP = s.lastIndexOf("."); s = s.slice(0, iP).replace(/\./g, "") + "." + s.slice(iP + 1); }
    } else if (temP && /^-?\d{1,3}(\.\d{3})+$/.test(s) && !/^-?0\./.test(s)) {
      s = s.replace(/\./g, "");
    }
    var n = parseFloat(s);
    return isFinite(n) ? n : 0;
  }
  function r2(n) { return Math.round(num(n) * 100) / 100; }
  function r3(n) { return Math.round(num(n) * 1000) / 1000; }

  var AlvTipos = {

    /* ---------------------------------------------------------------
     * PESOS ESPECÍFICOS — NBR 6120:2019, em kg/m³.
     * (a norma dá em kN/m³; aqui já convertido por 1 kN/m³ ≈ 102 kg/m³)
     * --------------------------------------------------------------- */
    PESO: {
      argamassa_cimento_areia:    2100,  /* 21,0 kN/m³ */
      argamassa_cal_cimento_areia: 1900, /* 19,0 kN/m³ */
      argamassa_gesso:            1250,  /* 12,5 kN/m³ */
      gesso:                      1250,
      ceramica:                   1800,  /* 18,0 kN/m³ */
      porcelanato:                2300,  /* prática — mais denso que a cerâmica comum */
      concreto_simples:           2400,
      concreto_armado:            2500,
      graute:                     2400,
      tinta:                        60   /* prática — desprezível na estrutura, entra por completude */
    },

    /* ---------------------------------------------------------------
     * NBR 13749:2013 — o que é espessura ADMISSÍVEL
     * --------------------------------------------------------------- */
    LIMITES: {
      interna: { min: 5, max: 20, fonte: "NBR 13749:2013" },
      externa: { min: 20, max: 30, fonte: "NBR 13749:2013" },
      teto:    { min: 5, max: 20, fonte: "NBR 13749:2013" }
    },

    /* ---------------------------------------------------------------
     * CAMADAS DE ACABAMENTO — o vocabulário brasileiro.
     * `e` = espessura em mm (padrão) · `porFace` = existe em cada face
     * `servico` = a chave que o paredecebola.js usa para casar o SINAPI
     * --------------------------------------------------------------- */
    CAMADAS: {
      chapisco:      { rotulo: "Chapisco",              e: 5,  material: "argamassa_cimento_areia",     traco: "1:3 (cimento : areia)",                 servico: "Chapisco",              fonte: "NBR 7200 — prática 3 a 5 mm" },
      emboco:        { rotulo: "Emboço",                e: 20, material: "argamassa_cal_cimento_areia", traco: "1:2:8 (cimento : cal : areia)",         servico: "Emboço",                fonte: "NBR 13749" },
      reboco:        { rotulo: "Reboco",                e: 5,  material: "argamassa_cal_cimento_areia", traco: "1:2:9 (cimento : cal : areia)",         servico: "Reboco",                fonte: "NBR 13749" },
      massa_unica:   { rotulo: "Massa única",           e: 20, material: "argamassa_cal_cimento_areia", traco: "1:2:8 (cimento : cal : areia)",         servico: "Massa única (reboco)",  fonte: "NBR 13749 — emboço e reboco numa camada só" },
      gesso_liso:    { rotulo: "Gesso liso",            e: 5,  material: "gesso",                       traco: "gesso em pó + água",                    servico: "Revestimento em gesso", fonte: "prática — só interno, não pega umidade" },
      massa_corrida: { rotulo: "Massa corrida PVA",     e: 1,  material: "tinta",                       traco: "massa PVA pronta",                      servico: "Massa corrida PVA",     fonte: "prática" },
      massa_acrilica:{ rotulo: "Massa acrílica",        e: 1,  material: "tinta",                       traco: "massa acrílica pronta",                 servico: "Massa acrílica",        fonte: "prática — resiste a intempérie" },
      pintura_latex: { rotulo: "Pintura látex PVA",     e: 0,  material: "tinta",                       traco: "2 demãos",                              servico: "Pintura látex",         fonte: "espessura desprezível" },
      pintura_acril: { rotulo: "Pintura acrílica",      e: 0,  material: "tinta",                       traco: "2 demãos",                              servico: "Pintura acrílica",      fonte: "espessura desprezível" },
      textura:       { rotulo: "Textura acrílica",      e: 2,  material: "tinta",                       traco: "textura pronta",                        servico: "Textura acrílica",      fonte: "prática" },
      ceramica:      { rotulo: "Revestimento cerâmico", e: 15, material: "ceramica",                    traco: "placa 8 mm + argamassa colante AC-II",  servico: "Revestimento cerâmico", fonte: "prática — placa + colante" },
      porcelanato:   { rotulo: "Porcelanato",           e: 18, material: "porcelanato",                 traco: "placa 10 mm + argamassa colante AC-III", servico: "Porcelanato",          fonte: "prática — placa + colante" },
      /* WOOD FRAME (20/11/2026, js/woodframequadro.js): as camadas de fora para dentro do sistema leve de madeira. Espessuras = as do pedido do
         Rogério (siding/cimentícia 10, ripa 20, OSB 11,1 ou 9,5, gesso 12,5); membrana e barreira de vapor entram com 0,2 mm (filme, só para
         ter posição e linha na planta). `hach` = o desenho da camada na planta (js/desenho2d.js). Peso: sem valor de norma → fica de fora (0). */
      cimenticia_10: { rotulo: "Placa cimentícia 10 mm",           e: 10,   material: "cimenticia",       traco: "placa cimentícia 10 mm", servico: "Placa cimentícia 10 mm",                  fonte: "pedido RA (Wood Frame); espessura comercial usual — conferir o fabricante", hach: "cimenticia" },
      siding:        { rotulo: "Siding 10 mm",                     e: 10,   material: "siding",           traco: "réguas de siding",      servico: "Siding (fachada Wood Frame)",             fonte: "pedido RA (Wood Frame) — conferir o fabricante", hach: "cimenticia" },
      camara_ripa_20:{ rotulo: "Câmara ventilada (ripa 20 mm)",     e: 20,   material: "madeira_ripa",     traco: "ripa 20 mm",            servico: "Ripa da câmara ventilada",                fonte: "pedido RA (Wood Frame)", hach: "ripa" },
      membrana_hidrofuga: { rotulo: "Membrana hidrófuga (água e vento)", e: 0.2, material: "membrana",      traco: "membrana respirável",   servico: "Membrana hidrófuga",                      fonte: "pedido RA (Wood Frame) — espessura de filme, só para a posição na planta", hach: "membrana" },
      osb:           { rotulo: "OSB 11,1 mm",                      e: 11.1, material: "osb",              traco: "chapa OSB",             servico: "Chapa de OSB (contraventamento)",         fonte: "pedido RA (Wood Frame): 11,1 mm, ou 9,5 mm pelo parâmetro do tipo (wf.osbE)", hach: "osb" },
      barreira_vapor:{ rotulo: "Barreira de vapor",                e: 0.2,  material: "membrana",         traco: "filme de barreira de vapor", servico: "Barreira de vapor",                  fonte: "pedido RA (Wood Frame) — opcional; espessura de filme", hach: "vapor" },
      gesso_acart:   { rotulo: "Gesso acartonado 12,5 mm",         e: 12.5, material: "gesso_acartonado", traco: "chapa ST 12,5 mm",      servico: "Gesso acartonado 12,5 mm",                fonte: "pedido RA (Wood Frame)", hach: "gesso" },
      gesso_acart_ru:{ rotulo: "Gesso acartonado RU 12,5 mm",      e: 12.5, material: "gesso_acartonado", traco: "chapa RU 12,5 mm (resistente à umidade)", servico: "Gesso acartonado RU 12,5 mm", fonte: "pedido RA (Wood Frame) — área molhada", hach: "gesso" },
      impermeabilizacao_wf: { rotulo: "Impermeabilização (área molhada)", e: 2, material: "impermeabilizante", traco: "manta ou membrana líquida", servico: "Impermeabilização de parede de área molhada", fonte: "pedido RA (Wood Frame) — 2 mm é espessura nominal; conferir o sistema do fabricante", hach: "imper" }
    },

    /* ---------------------------------------------------------------
     * NÚCLEOS — o miolo estrutural ou de vedação.
     * `bloco` aponta para a família do blocos.js, quando houver.
     * --------------------------------------------------------------- */
    /* ATENÇÃO ao campo `peso`: aqui ele é MASSA ESPECÍFICA, em kg/m³ — a
     * mesma unidade da tabela PESO acima. No blocos.js, `peso` é kg POR
     * PEÇA. Foi essa ambiguidade que produziu o bloco cerâmico dez vezes
     * leve; por isso cada núcleo declara a unidade. */
    NUCLEOS: {
      /* `alv` / `alvPorFuncao`: a FAMÍLIA DE ASSENTAMENTO (js/alvunidades.js) — é por ela que a parede crua mostra
         os blocos como assentados (js/alvassentamento3d.js) e o assentamento conta as peças. */
      bloco_concreto_14:  { rotulo: "Bloco de concreto 14 cm",  e: 140, familia: "39-14", peso: null, unidade: "kg/m3", tipo: "bloco",  fonte: "NBR 6136-1:2026 Tabela 2 — família 15 × 40 (39), largura 140 mm", alvPorFuncao: { estrutural: "bc-M15-39", vedacao: "bc-M15-ved" } },
      bloco_concreto_14_29: { rotulo: "Bloco de concreto 14 cm (família 29)", e: 140, familia: "29", peso: null, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6136-1:2026 Tabela 2 — família 15 × 30 (29), 140 × 190 × 290", alv: "bc-M15-29" },
      bloco_concreto_19:  { rotulo: "Bloco de concreto 19 cm",  e: 190, familia: "39-19", peso: null, unidade: "kg/m3", tipo: "bloco",  fonte: "NBR 6136-1:2026 Tabela 2 — família 20 × 40 (39), largura 190 mm", alvPorFuncao: { estrutural: "bc-M20-39", vedacao: "bc-M20-ved" } },
      /* NÚCLEO ESTRUTURAL PRÓPRIO (pedido do Rogério: "vi o de 11,5, não vi o de 14"): o bloco_concreto_14/19 acima
         vira estrutural só pela FUNÇÃO do tipo, e a matriz dele é toda de vedação — o estrutural de 14 e de 19 não
         aparecia com os acabamentos. ⚠ Núcleo NOVO em vez de mudar o antigo: "alv-bloco_concreto_14-*" já está
         gravado em obra salva e continua sendo vedação (bc-M15-ved). */
      bloco_concreto_est_14: { rotulo: "Bloco de concreto estrutural 14 cm (família 39)", e: 140, familia: "39-14", peso: null, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6136-1:2026 Tabela 2 — família 15 × 40 (39), largura 140 mm", alv: "bc-M15-39" },
      bloco_concreto_est_19: { rotulo: "Bloco de concreto estrutural 19 cm (família 39)", e: 190, familia: "39-19", peso: null, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6136-1:2026 Tabela 2 — família 20 × 40 (39), largura 190 mm", alv: "bc-M20-39" },
      /* familia: null de propósito — não existe família de 9 cm no catálogo.
         Apontava para a "29", que é de 14 cm de largura: no dia em que o peso
         fosse ligado, a divisória de 9 receberia carga de parede de 14 (+55%). */
      bloco_concreto_9:   { rotulo: "Bloco de concreto 9 cm",   e: 90,  familia: null,    peso: null, unidade: "kg/m3", tipo: "bloco",  fonte: "NBR 6136-1:2026 Tabelas 2 e 4 — família 10 × 40, largura 90 mm, classe C", alv: "bc-M10-ved" },
      /* 13 kN/m³ × 102 ≈ 1300 kg/m³. Estava 130 — dez vezes leve, e saindo
         com selo de "peso completo". Uma parede cerâmica de 14 cm, 3,0 × 2,8 m,
         era anunciada com 153 kg de nucleo quando o certo sao 1.528,8 kg
         (2.344,6 kg com o revestimento das duas faces). */
      bloco_ceramico_14:  { rotulo: "Bloco cerâmico 14 cm",     e: 140, familia: null,    peso: 1300, unidade: "kg/m3", tipo: "bloco",  fonte: "NBR 6120:2019 — alvenaria de bloco cerâmico vazado ≈ 13 kN/m³", alv: "cv-9f-14" },
      bloco_ceramico_9:   { rotulo: "Bloco cerâmico 9 cm",      e: 90,  familia: null,    peso: 1300, unidade: "kg/m3", tipo: "bloco",  fonte: "NBR 6120:2019", alv: "cv-8f-9" },
      /* 20/10/2026 — as unidades como se assentam no Brasil (js/alvunidades.js): a espessura do núcleo é a LARGURA real da peça */
      cer_8f_9:        { rotulo: "Cerâmico 8 furos 9×19×19 (furos na horizontal)", e: 90,  familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019 (bloco cerâmico vazado ≈ 13 kN/m³); peça: SINAPI 7271", alv: "cv-8f-9" },
      cer_8f_9_29:     { rotulo: "Cerâmico 8 furos 9×19×29", e: 90, familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019; peça: SINAPI 7268", alv: "cv-8f-9-29" },
      cer_6f_9:        { rotulo: "Cerâmico 6 furos 9×14×19 em pé", e: 90,  familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019; peça: SINAPI 7267", alv: "cv-6f-9" },
      cer_6f_deitado:  { rotulo: "Cerâmico 6 furos 9×14×19 deitado (parede de 14)", e: 140, familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019; SINAPI 103334 (bloco deitado)", alv: "cv-6f-9-deitado" },
      cer_9f_11:       { rotulo: "Cerâmico 9 furos 11,5×14×24", e: 115, familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019; peça: SINAPI 44459", alv: "cv-9f-11" },
      cer_9f_14:       { rotulo: "Cerâmico 9 furos 14×19×29", e: 140, familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019; peça: SINAPI 44462", alv: "cv-9f-14" },
      cer_9f_19:       { rotulo: "Cerâmico 9 furos 19×19×29", e: 190, familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019; peça: SINAPI 44464", alv: "cv-9f-19" },
      cer_est_14:      { rotulo: "Cerâmico estrutural 14×19×29", e: 140, familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019 (≈ 13 kN/m³ — conferir o estrutural na ficha); peça: SINAPI 34586", alv: "ce-29" },
      cer_est_14_39:   { rotulo: "Cerâmico estrutural 14×19×39", e: 140, familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019; peça: SINAPI 34588", alv: "ce-39" },
      tijolo_macico_10: { rotulo: "Tijolo maciço 5×10×20 (deitado)", e: 100, familia: null, peso: 1800, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019 Tabela 1 — cerâmica 18 kN/m³ (o mesmo do PESO.ceramica); peça: SINAPI 7258", alv: "tm-10" },
      tijolinho_11:    { rotulo: "Tijolinho laminado aparente 5,5×11×23", e: 110, familia: null, peso: 1800, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019 Tabela 1 — cerâmica 18 kN/m³ (o laminado de 21 furos é mais leve — conferir ficha); peça: SINAPI 34401", alv: "tl-11" },
      concreto_armado_15: { rotulo: "Parede de concreto 15 cm", e: 150, familia: null,    peso: 2500, unidade: "kg/m3", tipo: "concreto", fonte: "NBR 6120:2019 — concreto armado 25 kN/m³" },
      drywall_70:         { rotulo: "Drywall montante 70 mm",   e: 95,  familia: null,    peso: 280,  unidade: "kg/m3", tipo: "seco",   fonte: "prática — 70 mm + 2 chapas de 12,5 mm" },
      /* BLOCOK (módulo à parte, js/blocokexec.js): painel 90×90 de EPS com 2 faces de
         microconcreto de 1,5 cm. Massa específica APARENTE da peça = peso da peça ÷
         (0,81 m² × espessura): 38/45/50/62 kg (tabela de franqueado — ver o
         cabeçalho do js/blocokexec.js). Pilaretes, vergas e cintas embutidos são
         somados à parte pelo motor do Blocok, não aqui. */
      /* WOOD FRAME (js/woodframequadro.js): o núcleo é o QUADRO de madeira (montantes + guias) com lã entre eles. `e` = a profundidade do montante
         (89 = 38×89; 64 = 38×64). Sem `peso`: não há massa específica de norma para o conjunto — o peso fica pendente (nunca inventado). */
      wf_89: { rotulo: "Quadro de madeira 38×89 + lã", e: 89, familia: null, peso: null, unidade: "kg/m3", tipo: "woodframe", fonte: "pedido RA (Wood Frame): montante 38×89; a seção bruta do catálogo Nibra é 50×100 — confirmar o beneficiamento com o fornecedor" },
      wf_140: { rotulo: "Quadro de madeira 38×140 + lã", e: 140, familia: null, peso: null, unidade: "kg/m3", tipo: "woodframe", fonte: "cálculo Wood Frame (fase 2B, NBR 7190-1:2022): montante 38×140 quando o 38×89 reprova; seção bruta do catálogo Nibra 50×150 — confirmar o beneficiamento com o fornecedor; lã de 140 mm" },
      wf_64: { rotulo: "Quadro de madeira 38×64 + lã", e: 64, familia: null, peso: null, unidade: "kg/m3", tipo: "woodframe", fonte: "pedido RA (Wood Frame): montante 38×64 (divisória interna não portante)" },
      blocok_10: { rotulo: "Blocok 10 cm (painel EPS)", e: 100, familia: null, peso: 469, unidade: "kg/m3", tipo: "blocok", modulo: "blocok", fonte: "38 kg ÷ (0,81 m² × 0,10 m) — franqueado Blocok" },
      blocok_13: { rotulo: "Blocok 13 cm (painel EPS)", e: 130, familia: null, peso: 427, unidade: "kg/m3", tipo: "blocok", modulo: "blocok", fonte: "45 kg ÷ (0,81 m² × 0,13 m) — franqueado Blocok" },
      blocok_15: { rotulo: "Blocok 15 cm (painel EPS)", e: 150, familia: null, peso: 412, unidade: "kg/m3", tipo: "blocok", modulo: "blocok", fonte: "50 kg ÷ (0,81 m² × 0,15 m) — franqueado Blocok (laudo UFMG: ~45 kg)" },
      blocok_20: { rotulo: "Blocok 20 cm (painel EPS)", e: 200, familia: null, peso: 383, unidade: "kg/m3", tipo: "blocok", modulo: "blocok", fonte: "62 kg ÷ (0,81 m² × 0,20 m) — franqueado Blocok" }
    },

    /* ---------------------------------------------------------------
     * TIPOS PREDEFINIDOS — o que o usuário pediu: "configurações
     * predefinidas para os tipos de parede e acabamentos mais usuais no
     * Brasil". Cada um é uma receita completa e editável.
     * `dentro`/`fora` são as pilhas de camadas de cada face.
     * --------------------------------------------------------------- */
    TIPOS: {
      "est-14-int": {
        rotulo: "Estrutural · bloco 14 · duas faces internas",
        funcao: "estrutural", nucleo: "bloco_concreto_14",
        dentro: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
        fora:   ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
        nota: "Parede interna de alvenaria estrutural. Massa única (emboço e reboco numa camada só) é o mais usado em obra corrente."
      },
      "est-14-fachada": {
        rotulo: "Estrutural · bloco 14 · fachada",
        funcao: "estrutural", nucleo: "bloco_concreto_14",
        dentro: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
        fora:   ["chapisco", "emboco", "massa_acrilica", "pintura_acril"],
        notaFora: "A face externa vai a 25 mm de emboço porque a NBR 13749 exige de 20 a 30 mm em parede externa.",
        nota: "Face externa com massa e pintura acrílicas — resistem a chuva e sol."
      },
      "est-19-fachada": {
        rotulo: "Estrutural · bloco 19 · fachada",
        funcao: "estrutural", nucleo: "bloco_concreto_19",
        dentro: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
        fora:   ["chapisco", "emboco", "massa_acrilica", "pintura_acril"],
        nota: "Bloco de 19 cm — usado quando a carga ou a altura pede mais espessura."
      },
      "ved-14-int": {
        rotulo: "Vedação · bloco 14 · interna",
        funcao: "vedacao", nucleo: "bloco_concreto_14",
        dentro: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
        fora:   ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
        nota: "Vedação em bloco de concreto — não recebe carga da estrutura."
      },
      "ved-9-int": {
        rotulo: "Vedação · bloco 9 · divisória interna",
        funcao: "vedacao", nucleo: "bloco_concreto_9",
        dentro: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
        fora:   ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
        nota: "Divisória leve. Não use em parede que recebe armário suspenso pesado sem reforço."
      },
      "ved-14-molhada": {
        rotulo: "Vedação · bloco 14 · área molhada (banho/cozinha)",
        funcao: "vedacao", nucleo: "bloco_concreto_14",
        dentro: ["chapisco", "emboco", "ceramica"],
        fora:   ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
        nota: "Face molhada com cerâmica sobre emboço. Sem massa corrida embaixo de cerâmica — a massa PVA não é base para colante."
      },
      "ved-14-fachada": {
        rotulo: "Vedação · bloco 14 · fachada",
        funcao: "vedacao", nucleo: "bloco_concreto_14",
        dentro: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
        fora:   ["chapisco", "emboco", "massa_acrilica", "pintura_acril"],
        nota: "Vedação de fachada."
      },
      "ved-14-fachada-ceramica": {
        rotulo: "Vedação · bloco 14 · fachada com cerâmica",
        funcao: "vedacao", nucleo: "bloco_concreto_14",
        dentro: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
        fora:   ["chapisco", "emboco", "ceramica"],
        nota: "Fachada revestida — pastilha ou cerâmica de fachada sobre emboço."
      },
      "cer-14-int": {
        rotulo: "Vedação · bloco cerâmico 14 · interna",
        funcao: "vedacao", nucleo: "bloco_ceramico_14",
        dentro: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
        fora:   ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
        nota: "O bloco cerâmico furado é o mais comum na vedação da obra corrente brasileira."
      },
      /* BLOCOK — sem chapisco nem reboco: acabamento direto sobre a peça depois do
         tratamento de juntas (vídeo oficial da franquia, 11/06/2026). Cerâmica colada
         direto. Só aparecem com o módulo Blocok liberado (`modulo`). */
      "blk-20-fachada": {
        rotulo: "Blocok 20 · fachada (recebe laje)", funcao: "vedacao", nucleo: "blocok_20", modulo: "blocok",
        dentro: ["massa_corrida", "pintura_latex"], fora: ["massa_acrilica", "pintura_acril"],
        nota: "Peça de 20 cm: o pilar embutido tem 15 cm — é a que pode receber laje (NBR 6118 13.2.3 com γn)."
      },
      "blk-15-fachada": {
        rotulo: "Blocok 15 · fachada", funcao: "vedacao", nucleo: "blocok_15", modulo: "blocok",
        dentro: ["massa_corrida", "pintura_latex"], fora: ["massa_acrilica", "pintura_acril"],
        nota: "Fechamento. O pilarete embutido (10 cm) só trava a parede ao vento — não recebe laje."
      },
      "blk-15-int": {
        rotulo: "Blocok 15 · interna", funcao: "vedacao", nucleo: "blocok_15", modulo: "blocok",
        dentro: ["massa_corrida", "pintura_latex"], fora: ["massa_corrida", "pintura_latex"],
        nota: "Parede interna sem acabamento de argamassa."
      },
      "blk-13-int": {
        rotulo: "Blocok 13 · interna", funcao: "vedacao", nucleo: "blocok_13", modulo: "blocok",
        dentro: ["massa_corrida", "pintura_latex"], fora: ["massa_corrida", "pintura_latex"],
        nota: "Divisória SEM porta/janela, entre paredes nas duas pontas, até 4,0 m, encunhada sob a laje: o concreto embutido de 8 cm não comporta verga, pilarete nem cinta (NBR 6118 13.2.2)."
      },
      "blk-13-molhada": {
        rotulo: "Blocok 13 · área molhada", funcao: "vedacao", nucleo: "blocok_13", modulo: "blocok",
        dentro: ["ceramica"], fora: ["massa_corrida", "pintura_latex"],
        nota: "Cerâmica colada direto na peça. Mesmas limitações da 13 cm: sem vão, pontas travadas, até 4,0 m."
      },
      "blk-10-div": {
        rotulo: "Blocok 10 · divisória leve", funcao: "vedacao", nucleo: "blocok_10", modulo: "blocok",
        dentro: ["massa_corrida", "pintura_latex"], fora: ["massa_corrida", "pintura_latex"],
        nota: "Não aceita concreto embutido: só divisória SEM vão, entre paredes travadas, até 4,0 m, encunhada sob a laje."
      },
      /* WOOD FRAME (20/11/2026, js/woodframequadro.js): camadas de fora para dentro (a lista é do núcleo para a face; a foto do tipo inverte a de fora).
         `wf` = os parâmetros do TIPO (Editar tipo): espac (mm entre eixos dos montantes), montante [espessura, profundidade] em mm, osbE (mm),
         canto ("3montantes" | "bloco"). A seção do montante e a profundidade do quadro andam juntas (89 ↔ wf_89, 64 ↔ wf_64). */
      "wf-ext": {
        rotulo: "Wood Frame · externa (cimentícia + OSB + gesso)",
        funcao: "estrutural", nucleo: "wf_89", wf: { espac: 400, montante: [38, 89], osbE: 11.1, canto: "3montantes" },
        dentro: ["gesso_acart"],
        fora:   ["osb", "membrana_hidrofuga", "camara_ripa_20", "cimenticia_10"],
        nota: "Fachada: placa cimentícia 10 mm, câmara ventilada de 20 mm, membrana hidrófuga, OSB 11,1 mm, quadro 38×89 com lã e gesso acartonado 12,5 mm. Montantes a 400 mm (parâmetro do tipo)."
      },
      "wf-ext-vapor": {
        rotulo: "Wood Frame · externa com barreira de vapor",
        funcao: "estrutural", nucleo: "wf_89", wf: { espac: 400, montante: [38, 89], osbE: 11.1, canto: "3montantes" },
        dentro: ["barreira_vapor", "gesso_acart"],
        fora:   ["osb", "membrana_hidrofuga", "camara_ripa_20", "cimenticia_10"],
        nota: "Igual à externa, com barreira de vapor entre a lã e o gesso (opcional — clima e projeto decidem)."
      },
      "wf-ext-siding": {
        rotulo: "Wood Frame · externa com siding",
        funcao: "estrutural", nucleo: "wf_89", wf: { espac: 400, montante: [38, 89], osbE: 11.1, canto: "3montantes" },
        dentro: ["gesso_acart"],
        fora:   ["osb", "membrana_hidrofuga", "camara_ripa_20", "siding"],
        nota: "Fachada com siding de 10 mm no lugar da placa cimentícia."
      },
      "wf-ext-ru": {
        rotulo: "Wood Frame · externa, gesso RU (área molhada por dentro)",
        funcao: "estrutural", nucleo: "wf_89", wf: { espac: 400, montante: [38, 89], osbE: 11.1, canto: "3montantes" },
        dentro: ["gesso_acart_ru"],
        fora:   ["osb", "membrana_hidrofuga", "camara_ripa_20", "cimenticia_10"],
        nota: "Fachada cujo lado de dentro é banheiro/cozinha: gesso acartonado resistente à umidade (RU)."
      },
      "wf-ext-140": {
        rotulo: "Wood Frame 38×140 · externa (cimentícia + OSB + gesso)",
        funcao: "estrutural", nucleo: "wf_140", wf: { espac: 400, montante: [38, 140], osbE: 11.1, canto: "3montantes" },
        dentro: ["gesso_acart"],
        fora:   ["osb", "membrana_hidrofuga", "camara_ripa_20", "cimenticia_10"],
        nota: "Fachada: placa cimentícia 10 mm, câmara ventilada de 20 mm, membrana hidrófuga, OSB 11,1 mm, quadro 38×140 com lã de 140 mm e gesso acartonado 12,5 mm. Montantes a 400 mm (parâmetro do tipo)."
      },
      "wf-ext-vapor-140": {
        rotulo: "Wood Frame 38×140 · externa com barreira de vapor",
        funcao: "estrutural", nucleo: "wf_140", wf: { espac: 400, montante: [38, 140], osbE: 11.1, canto: "3montantes" },
        dentro: ["barreira_vapor", "gesso_acart"],
        fora:   ["osb", "membrana_hidrofuga", "camara_ripa_20", "cimenticia_10"],
        nota: "Igual à externa, com barreira de vapor entre a lã e o gesso (opcional — clima e projeto decidem)."
      },
      "wf-ext-siding-140": {
        rotulo: "Wood Frame 38×140 · externa com siding",
        funcao: "estrutural", nucleo: "wf_140", wf: { espac: 400, montante: [38, 140], osbE: 11.1, canto: "3montantes" },
        dentro: ["gesso_acart"],
        fora:   ["osb", "membrana_hidrofuga", "camara_ripa_20", "siding"],
        nota: "Fachada com siding de 10 mm no lugar da placa cimentícia."
      },
      "wf-ext-ru-140": {
        rotulo: "Wood Frame 38×140 · externa, gesso RU (área molhada por dentro)",
        funcao: "estrutural", nucleo: "wf_140", wf: { espac: 400, montante: [38, 140], osbE: 11.1, canto: "3montantes" },
        dentro: ["gesso_acart_ru"],
        fora:   ["osb", "membrana_hidrofuga", "camara_ripa_20", "cimenticia_10"],
        nota: "Fachada cujo lado de dentro é banheiro/cozinha: gesso acartonado resistente à umidade (RU)."
      },
      "wf-int-89": {
        rotulo: "Wood Frame · interna 38×89 (gesso + lã + gesso)",
        funcao: "vedacao", nucleo: "wf_89", wf: { espac: 400, montante: [38, 89], osbE: 11.1, canto: "3montantes" },
        dentro: ["gesso_acart"], fora: ["gesso_acart"],
        nota: "Divisória interna em quadro 38×89 com lã e gesso 12,5 mm nas duas faces."
      },
      "wf-int-64": {
        rotulo: "Wood Frame · interna 38×64 (gesso + lã + gesso)",
        funcao: "vedacao", nucleo: "wf_64", wf: { espac: 400, montante: [38, 64], osbE: 11.1, canto: "3montantes" },
        dentro: ["gesso_acart"], fora: ["gesso_acart"],
        nota: "Divisória interna leve em quadro 38×64: verga simples (parede não portante)."
      },
      "wf-int-140": {
        rotulo: "Wood Frame · interna 38×140 (gesso + lã + gesso)",
        funcao: "vedacao", nucleo: "wf_140", wf: { espac: 400, montante: [38, 140], osbE: 11.1, canto: "3montantes" },
        dentro: ["gesso_acart"], fora: ["gesso_acart"],
        nota: "Divisória interna em quadro 38×140 com lã de 140 mm e gesso 12,5 mm nas duas faces (shaft, parede de instalações ou vão que o 38×89 não vence). É o destino do 'Aplicar seção calculada' para a interna 38×89."
      },
      "wf-molhada": {
        rotulo: "Wood Frame · área molhada (cimentícia + impermeabilização)",
        funcao: "vedacao", nucleo: "wf_89", wf: { espac: 400, montante: [38, 89], osbE: 11.1, canto: "3montantes" },
        dentro: ["cimenticia_10", "impermeabilizacao_wf"], fora: ["gesso_acart"],
        nota: "Divisória do banheiro/cozinha: placa cimentícia 10 mm com impermeabilização no lado molhado (dentro) e gesso 12,5 mm do outro lado."
      },
      /* PAREDE CRUA COMO É EXECUTADA (20/10/2026): sem revestimento, a parede mostra os blocos ASSENTADOS
         (js/alvassentamento3d.js) — fiadas, juntas, amarração, verga e contraverga. */
      "crua-cer-8f-9": {
        rotulo: "Crua · cerâmico 8 furos 9×19×19 (sem revestimento)", funcao: "vedacao", nucleo: "cer_8f_9", dentro: [], fora: [],
        nota: "O tijolo baiano de 8 furos, furos na horizontal paralelos à parede. Ponto de partida da vedação corrente; o revestimento entra depois."
      },
      "crua-cer-9f-14": {
        rotulo: "Crua · cerâmico 9 furos 14×19×29 (sem revestimento)", funcao: "vedacao", nucleo: "cer_9f_14", dentro: [], fora: [],
        nota: "Vedação de 14 cm em bloco cerâmico de 9 furos."
      },
      "crua-cer-6f-deitado": {
        rotulo: "Crua · cerâmico 6 furos deitado (parede de 14)", funcao: "vedacao", nucleo: "cer_6f_deitado", dentro: [], fora: [],
        nota: "O 9×14×19 assentado deitado dá parede de 14 cm (SINAPI 103334) — os furos seguem paralelos à parede."
      },
      "crua-cer-est-14": {
        rotulo: "Crua · cerâmico estrutural 14×19×29", funcao: "estrutural", nucleo: "cer_est_14", dentro: [], fora: [],
        nota: "Alvenaria estrutural cerâmica: furos verticais, canaleta na última fiada e nas vergas."
      },
      "crua-bc-14-est": {
        rotulo: "Crua · bloco de concreto estrutural 14 (M15, família 39)", funcao: "estrutural", nucleo: "bloco_concreto_14", dentro: [], fora: [],
        nota: "Bloco aparente: alvéolos verticais, amarração L de 34 e T de 54, canaleta grauteada na verga, contraverga e respaldo."
      },
      "crua-bc-14-29": {
        rotulo: "Crua · bloco de concreto estrutural 14 (M15, família 29)", funcao: "estrutural", nucleo: "bloco_concreto_14_29", dentro: [], fora: [],
        nota: "Família 29: módulo de 15 cm, o canto fecha com o próprio inteiro; bloco e meio (44) no T."
      },
      "crua-tijolinho": {
        rotulo: "Tijolinho aparente 5,5×11×23 (laminado)", funcao: "vedacao", nucleo: "tijolinho_11", dentro: [], fora: [],
        nota: "Tijolinho laminado à vista, assentado deitado; os 21 furos ficam na junta."
      },
      "crua": {
        rotulo: "Parede crua (só o núcleo)",
        funcao: "vedacao", nucleo: "bloco_concreto_14",
        dentro: [], fora: [],
        nota: "Só o núcleo, sem revestimento. É o ponto de partida — o painel de camadas transforma numa parede executiva."
      }
    },

    /* ================================================================
     * MONTAR — a parede crua vira parede executiva.
     * opts: { nucleo, dentro:[], fora:[], espessuras:{camada:mm},
     *         funcao, rotulo }
     * Aceita também `base:"est-14-fachada"` para partir de um predefinido.
     * ================================================================ */
    montar: function (opts) {
      opts = opts || {};
      var base = opts.base && this.TIPOS[opts.base] ? this.TIPOS[opts.base] : null;
      var nucleoId = opts.nucleo || (base && base.nucleo) || "bloco_concreto_14";
      var nucleo = this.NUCLEOS[nucleoId];
      if (!nucleo) return { ok: false, motivo: "Núcleo desconhecido: " + nucleoId + "." };

      /* espessura: a digitada no pedido > a guardada no tipo (tipos da obra) > o PADRÃO DA OBRA (js/paredecamadasui.js) > o catálogo */
      /* ⚠ JUNTA (revisão 29/11, A3): as do tipo + as do pedido — antes `opts || base` e um {} vazio no pedido apagava as do tipo da obra.
         ⚠ padrão da obra LIDO NA HORA (M6): com o valor guardado no módulo, a obra B herdava o padrão da obra A até alguém reler */
      var esp = {}, ke, pad = (typeof this.padroesObraFn === "function" ? this.padroesObraFn() : this.padroesObra) || {};
      [base && base.espessuras, opts.espessuras].forEach(function (o) { if (o) for (ke in o) if (Object.prototype.hasOwnProperty.call(o, ke)) esp[ke] = o[ke]; });
      var self = this;
      /* WOOD FRAME: os parâmetros do tipo (espaçamento, seção do montante, OSB, canto) — o do pedido vale sobre o do tipo base */
      var wfp = null;
      if ((base && base.wf) || opts.wf || nucleo.tipo === "woodframe") {
        wfp = { espac: 400, montante: [38, nucleo.e], osbE: 11.1, canto: "3montantes" };
        [base && base.wf, opts.wf].forEach(function (o) { if (o) for (var kw in o) if (Object.prototype.hasOwnProperty.call(o, kw) && o[kw] != null) wfp[kw] = (kw === "montante" && o[kw] && o[kw].slice) ? o[kw].slice() : o[kw]; });
      }
      /* SISTEMA SECO (js/paredeseca.js): o do núcleo (montante), o do tipo pronto (espaçamento, lã, MD) e o do pedido — nessa ordem */
      var secoP = null;
      if (nucleo.seco || (base && base.seco) || opts.seco) {
        secoP = {};
        [nucleo.seco, base && base.seco, opts.seco].forEach(function (o) { if (o) for (var ks in o) if (Object.prototype.hasOwnProperty.call(o, ks) && o[ks] !== undefined) secoP[ks] = o[ks]; });
      }
      /* ALVENARIA PARAMÉTRICA (js/alvunidades.js): a unidade (família de assentamento) e a junta podem ser trocadas por parede */
      var alvP = null;
      /* a junta padrão da obra vale para a alvenaria nova (a da parede, quando digitada, vence) */
      if (pad.junta != null && nucleo.tipo === "bloco" && !opts.alv && !(base && base.alv)) alvP = { junta: num(pad.junta) };
      if (opts.alv || (base && base.alv)) { alvP = {}; [base && base.alv, opts.alv].forEach(function (o) { if (o) for (var ka in o) if (Object.prototype.hasOwnProperty.call(o, ka) && o[ka] != null) alvP[ka] = o[ka]; }); }
      function pilha(lista, face) {
        return (lista || []).map(function (id, i) {
          var c = self.CAMADAS[id];
          if (!c) return { id: id, erro: "Camada desconhecida: " + id + "." };
          var e = esp[id] != null ? num(esp[id]) : (esp[face + ":" + id] != null ? num(esp[face + ":" + id]) : (pad[id] != null ? num(pad[id]) : c.e));
          /* fachada pede 20 a 30 mm; se o usuário não mexeu, sobe o emboço
             para 25 mm em vez de deixar 20 no limite exato da norma */
          if (face === "fora" && id === "emboco" && esp[id] == null && esp["fora:" + id] == null && pad.emboco == null) e = 25;
          /* WOOD FRAME: o OSB tem a espessura do parâmetro do tipo (11,1 ou 9,5 mm) quando ninguém digitou outra */
          if (id === "osb" && wfp && esp[id] == null && esp[face + ":" + id] == null) e = num(wfp.osbE) || c.e;
          /* o rótulo do OSB diz a espessura que o tipo usa (9,5 ou 11,1 mm), não a do catálogo */
          var rotC = (id === "osb" && wfp) ? "OSB " + String(r2(e)).replace(".", ",") + " mm" : c.rotulo;
          return {
            id: id, ordem: i + 1, face: face, rotulo: rotC,
            espessura: r2(e), material: c.material, traco: c.traco,
            servico: c.servico, fonte: c.fonte,
            /* peso do catálogo por m² (chapa, placa): proporcional à espessura usada — o OSB de 9,5 do wood frame não pesa o de 11,1 (revisão M5) */
            pesoM2: c.pesoM2 != null ? r2(num(c.pesoM2) * (num(c.e) > 0 ? e / num(c.e) : 1)) : r2(e / 1000 * (self.PESO[c.material] || 0)),
            /* PAREDE EM CAMADAS (js/paredecamadas.js): o desenho da camada (hachura da planta, material do 3D) e o módulo da chapa
               (paginação) viajam com ela — o `hach` existia no catálogo e não chegava ao desenho (diagnóstico de 29/11/2026) */
            hach: c.hach || null, mat3d: c.mat3d || null, pag: c.pag || null
          };
        });
      }

      var dentro = pilha(opts.dentro || (base && base.dentro) || [], "dentro");
      var fora = pilha(opts.fora || (base && base.fora) || [], "fora");
      var erros = dentro.concat(fora).filter(function (c) { return c.erro; }).map(function (c) { return c.erro; });
      if (erros.length) return { ok: false, motivo: erros[0], erros: erros };

      var eNucleo = opts.espessuraNucleo != null ? num(opts.espessuraNucleo) : (base && base.espessuraNucleo != null) ? num(base.espessuraNucleo) : (wfp && wfp.montante && num(wfp.montante[1]) > 0 && nucleo.tipo === "woodframe" ? num(wfp.montante[1]) : nucleo.e);
      var somaD = dentro.reduce(function (s, c) { return s + c.espessura; }, 0);
      var somaF = fora.reduce(function (s, c) { return s + c.espessura; }, 0);

      return {
        ok: true,
        id: opts.id || (opts.base || "custom"),
        rotulo: opts.rotulo || (base && base.rotulo) || ("Parede " + nucleo.rotulo),
        funcao: opts.funcao || (base && base.funcao) || "vedacao",
        nucleo: { id: nucleoId, rotulo: nucleo.rotulo, espessura: r2(eNucleo), familia: nucleo.familia, tipo: nucleo.tipo, peso: nucleo.peso, fonte: nucleo.fonte,
                  /* drywall/steel frame com lã: a planta hachura a cavidade de lã; no 3D a cavidade é AR — as mantas de lã (da espessura
                     do produto, entre os montantes) saem do quadro do js/paredeseca.js */
                  hach: secoP && secoP.la ? "la" : (nucleo.hach || null), mat3d: nucleo.mat3d || null, pag: nucleo.pag || null },
        seco: secoP,                                       /* SISTEMA SECO: o quadro de perfis (null nos outros tipos) */
        alv: alvP,                                         /* ALVENARIA: unidade e junta escolhidas (null = as do núcleo) */
        dentro: dentro, fora: fora,
        espessuraNucleo: r2(eNucleo),
        espessuraDentro: r2(somaD),
        espessuraFora: r2(somaF),
        espessura: r2(eNucleo + somaD + somaF),            /* mm */
        espessuraM: r3((eNucleo + somaD + somaF) / 1000),  /* m — é o que o 3D usa */
        wf: wfp,                                           /* WOOD FRAME: parâmetros do quadro (null nos outros tipos) */
        nota: (base && base.nota) || "",
        /* parede INTERNA (as duas faces dentro de casa): a conferência não trata a face "fora" como fachada */
        interna: opts.interna != null ? !!opts.interna : !!(base && base.interna)
      };
    },

    /* Atalho: pega um predefinido pronto. */
    tipo: function (id, opts) {
      if (!this.TIPOS[id]) return { ok: false, motivo: "Tipo de parede desconhecido: " + id + "." };
      var o = {};
      for (var k in (opts || {})) if (Object.prototype.hasOwnProperty.call(opts, k)) o[k] = opts[k];
      o.base = id; o.id = id;
      return this.montar(o);
    },

    /* MÓDULOS À PARTE — tipo com `modulo` só aparece se quem vende o módulo
       disser que está liberado (o js/blocokexecui.js pluga a função). Sem a
       função, fica escondido: módulo pago não vaza na lista de quem não comprou. */
    moduloLiberado: null,
    visivel: function (id) {
      var t = this.TIPOS[id]; if (!t) return false;
      if (!t.modulo) return true;
      try { return typeof this.moduloLiberado === "function" && !!this.moduloLiberado(t.modulo); } catch (e) { return false; }
    },
    listar: function () {
      var self = this, out = [];
      for (var id in this.TIPOS) {
        if (!Object.prototype.hasOwnProperty.call(this.TIPOS, id)) continue;
        if (!this.visivel(id)) continue;
        var t = self.tipo(id);
        out.push({ id: id, rotulo: this.TIPOS[id].rotulo, funcao: this.TIPOS[id].funcao, grupo: this.TIPOS[id].grupoLista || "",
                   espessura: t.ok ? t.espessura : null, espessuraM: t.ok ? t.espessuraM : null });
      }
      return out;
    },

    /* ================================================================
     * CONFERIR — as espessuras batem com a NBR 13749?
     * `faceExterna` diz qual pilha está exposta ao tempo.
     * ================================================================ */
    conferir: function (tipo, opts) {
      opts = opts || {};
      /* 30/11/2026: tipo INTERNO não tem face ao tempo — sem isso o "interna · gesso liso" acusava "gesso na face externa" */
      var faceExterna = opts.faceExterna !== undefined ? opts.faceExterna : (tipo.interna ? null : "fora");
      var avisos = [], erros = [], self = this;

      function somaArgamassa(pilha) {
        return pilha.filter(function (c) {
          return c.id === "chapisco" || c.id === "emboco" || c.id === "reboco" || c.id === "massa_unica";
        }).reduce(function (s, c) { return s + c.espessura; }, 0);
      }

      [["dentro", tipo.dentro], ["fora", tipo.fora]].forEach(function (par) {
        var face = par[0], pilha = par[1] || [];
        if (!pilha.length) return;
        var arg = somaArgamassa(pilha);
        if (arg <= 0) return;
        /* o chapisco é camada de aderência, não conta na espessura de
           revestimento que a NBR 13749 limita */
        var semChapisco = arg - pilha.filter(function (c) { return c.id === "chapisco"; })
                                     .reduce(function (s, c) { return s + c.espessura; }, 0);
        var lim = (face === faceExterna) ? self.LIMITES.externa : self.LIMITES.interna;
        var qual = (face === faceExterna) ? "externa" : "interna";
        if (semChapisco < lim.min) {
          avisos.push("A face " + face + " tem " + semChapisco.toFixed(0) + " mm de revestimento; a " + lim.fonte +
                      " pede no mínimo " + lim.min + " mm em parede " + qual + ".");
        }
        if (semChapisco > lim.max) {
          avisos.push("A face " + face + " tem " + semChapisco.toFixed(0) + " mm de revestimento; a " + lim.fonte +
                      " admite no máximo " + lim.max + " mm em parede " + qual + ". Acima disso o revestimento precisa de tela.");
        }
      });

      /* erros de sequência que a obra não perdoa */
      function seq(pilha, face) {
        var ids = pilha.map(function (c) { return c.id; });
        var iCer = Math.max(ids.indexOf("ceramica"), ids.indexOf("porcelanato"));
        var iMassa = Math.max(ids.indexOf("massa_corrida"), ids.indexOf("massa_acrilica"));
        if (iCer >= 0 && iMassa >= 0 && iMassa < iCer) {
          erros.push("Na face " + face + " há massa corrida embaixo da cerâmica. A argamassa colante não adere na massa — a placa cai.");
        }
        /* 30/11/2026: o aviso é da ARGAMASSA sem chapisco. Chapa de drywall, estucamento do concreto, hidrofugante do aparente,
           pintura direta no gesso, EPS colado: não levam chapisco — o aviso ali era falso */
        /* ⚠ revisão 30/11 (M3): sobre BLOCO de alvenaria (menos o de gesso) volta a avisar qualquer acabamento direto — cerâmica, textura,
           massa, pintura sem chapisco/emboço. Isentos só os que de fato vão direto: hidrofugante do aparente, EPS colado, a câmara da
           fachada ventilada e o gesso liso. Em núcleo que não é bloco (concreto, drywall, painel), só a argamassa sem chapisco avisa. */
        var nu0 = tipo.nucleo || {}, ehBloco = nu0.tipo === "bloco" && nu0.mat3d !== "gessoBloco";
        var ISENTO = { chapisco: 1, gesso_liso: 1, hidrofugante: 1, eps_isol: 1, fv_camara: 1 };
        var ehArg = ids[0] === "emboco" || ids[0] === "reboco" || ids[0] === "massa_unica";
        if (ids.length && (ehArg || (ehBloco && !ISENTO[ids[0]]))) {
          avisos.push("A face " + face + " começa com \"" + (self.CAMADAS[ids[0]] || {}).rotulo + "\" sem chapisco. Sem a camada de aderência, o revestimento descola.");
        }
        var iGesso = ids.indexOf("gesso_liso");
        if (iGesso >= 0 && faceExterna && face === faceExterna) {
          erros.push("Gesso na face externa. Gesso não resiste à umidade — em fachada ele empola e cai.");
        }
      }
      seq(tipo.dentro || [], "dentro");
      seq(tipo.fora || [], "fora");

      return { ok: erros.length === 0, erros: erros, avisos: avisos };
    },

    /* ================================================================
     * QUANTIFICAR — área de parede → quantidade por camada + PESO.
     * area = m² de face (uma face). O núcleo usa a área uma vez; as
     * camadas de acabamento usam a área de CADA face.
     * ================================================================ */
    quantificar: function (tipo, area, opts) {
      opts = opts || {};
      var A = num(area);
      if (A <= 0) return { ok: false, motivo: "Área de parede tem que ser maior que zero." };
      var self = this;
      var linhas = [], pesoTotal = 0;

      /* núcleo */
      var nu = tipo.nucleo || {};
      var volNucleo = r3(A * (num(tipo.espessuraNucleo) / 1000));
      var pesoNucleo = null, obsNucleo = "";
      if (nu.peso != null) {
        pesoNucleo = r2(volNucleo * nu.peso);
        obsNucleo = nu.fonte || "";
      } else if (nu.familia && opts.pesoBlocoM2 != null) {
        pesoNucleo = r2(A * num(opts.pesoBlocoM2));
        obsNucleo = "peso por m² informado pelo catálogo de blocos";
      } else if (nu.familia) {
        obsNucleo = "peso do bloco vem do catálogo (blocos.js) — informe pesoBlocoM2 ou classe do bloco";
      } else {
        /* sem massa específica E sem família: sem este ramo a observação saía
           vazia e o peso do núcleo sumia sem nenhuma explicação na tela */
        obsNucleo = nu.tipo === "seco" ? "Quadro de perfis de aço: o peso dos perfis e da lã sai do quantitativo do quadro (js/paredeseca.js); aqui só as chapas." : nu.tipo === "woodframe" ? "Quadro de madeira: peças, chapas e fixações pelo quantitativo do quadro (js/woodframequadro.js); sem massa específica de norma para o conjunto." : nu.alv ? "Sem massa específica de fonte para esta peça — informe o peso do seu fornecedor." : "Não há família de bloco desta espessura no catálogo — informe o peso do seu fornecedor.";
      }
      linhas.push({
        camada: nu.rotulo || "Núcleo", face: "núcleo", tipoLinha: "nucleo",
        espessura: tipo.espessuraNucleo, area: r2(A), volume: volNucleo,
        peso: pesoNucleo, obs: obsNucleo, servico: "Alvenaria"
      });
      if (pesoNucleo != null) pesoTotal += pesoNucleo;

      /* acabamentos, face a face */
      [["dentro", tipo.dentro], ["fora", tipo.fora]].forEach(function (par) {
        (par[1] || []).forEach(function (c) {
          var vol = r3(A * (c.espessura / 1000));
          /* M5: a camada traz o peso por m² (chapa de gesso, cimentícia, OSB têm o do fabricante; argamassa = espessura × massa específica) */
          var peso = c.pesoM2 != null ? r2(A * num(c.pesoM2)) : r2(vol * (self.PESO[c.material] || 0));
          pesoTotal += peso;
          linhas.push({
            camada: c.rotulo, face: par[0], tipoLinha: "acabamento",
            espessura: c.espessura, area: r2(A), volume: vol,
            peso: peso, traco: c.traco, servico: c.servico, obs: c.fonte,
            material: c.material
          });
        });
      });

      var pesoConhecido = pesoNucleo != null;
      return {
        ok: true,
        area: r2(A),
        areaTotalFaces: r2(A * ((tipo.dentro || []).length ? 1 : 0) + A * ((tipo.fora || []).length ? 1 : 0)),
        linhas: linhas,
        /* argamassa de REVESTIMENTO (chapisco, emboço, reboco, massa única).
           A de assentamento do bloco é outra conta, e sai do blocos.js. */
        volumeArgamassa: r3(linhas.filter(function (l) {
          return l.material === "argamassa_cimento_areia" || l.material === "argamassa_cal_cimento_areia";
        }).reduce(function (s, l) { return s + l.volume; }, 0)),
        peso: r2(pesoTotal),
        pesoPorM2: r2(pesoTotal / A),
        pesoCompleto: pesoConhecido,
        avisoPeso: pesoConhecido ? "" : "O peso não inclui o núcleo — o peso do bloco vem do catálogo. Informe a família e a classe do bloco para fechar o total."
      };
    },

    /* Peso por m² de parede pronta — o número que vai para a fundação. */
    pesoPorM2: function (tipo, opts) {
      var q = this.quantificar(tipo, 1, opts);
      return q.ok ? { peso: q.pesoPorM2, completo: q.pesoCompleto, aviso: q.avisoPeso } : q;
    },

    /* A lista de serviços, na ordem de execução — é a ponte com o
     * paredecebola.js, que casa cada um com o código SINAPI. */
    servicos: function (tipo) {
      var out = [{ servico: "Alvenaria", face: "núcleo", seq: 1 }];
      var n = 1;
      [["dentro", tipo.dentro], ["fora", tipo.fora]].forEach(function (par) {
        (par[1] || []).forEach(function (c) { out.push({ servico: c.servico, face: par[0], seq: ++n, espessura: c.espessura, traco: c.traco }); });
      });
      return out;
    }
  };

  /* =====================================================================
   * PAREDES SECAS E O CATÁLOGO COMPLETO (29/11/2026 — pedido do Rogério: "todo tipo de fechamento… paredes já presetadas, e
   * paramétricas"). As CHAPAS (gesso ST/RU/RF, Glasroc, cimentícia, OSB) vêm do js/paredeseca.js — uma fonte só para o número do
   * fabricante; aqui elas viram camada. Os NÚCLEOS secos (drywall, steel frame, painel) levam `seco` (o quadro de perfis se refaz
   * da foto do tipo) e os de alvenaria que faltavam (concreto celular, solo-cimento, bloco de vidro, tijolo maciço de 1 vez).
   * Os TIPOS prontos de alvenaria saem de uma MATRIZ núcleo × acabamento (abaixo) — a mesma receita que o usuário montaria à mão.
   * ===================================================================== */
  (function completarCatalogo() {
    var PS = global.ParedeSeca || null;
    if (!PS && typeof require === "function") { try { PS = require("./paredeseca.js"); } catch (eR) { PS = null; } }
    var C = AlvTipos.CAMADAS, N = AlvTipos.NUCLEOS, T = AlvTipos.TIPOS;
    if (PS) {
      Object.keys(PS.CHAPAS).forEach(function (id) {
        var ch = PS.CHAPAS[id], ex = C[id];
        var dados = { rotulo: ch.rotulo, e: ch.e, material: ch.tipo === "gesso" || ch.tipo === "glassmat" ? "gesso_acartonado" : ch.tipo, traco: ch.rotulo,
                      servico: ch.rotulo, fonte: ch.fonte, hach: ch.hach, mat3d: ch.mat3d, pesoM2: ch.pesoM2,
                      pag: { larg: ch.larg, comp: ch.comp.slice(), junta: ch.junta || 0 } };
        if (ex) {   /* cimentícia 10 e OSB do wood frame: mesma peça — ganham peso, material do 3D e módulo, sem mudar rótulo, serviço nem espessura */
          ex.pesoM2 = ch.pesoM2; ex.mat3d = ch.mat3d; ex.pag = dados.pag; if (!ex.hach) ex.hach = ch.hach;
          return;
        }
        C[id] = dados;
      });
    }
    /* acabamento da placa cimentícia/Glasroc na fachada: basecoat com tela (o sistema PRO da Brasilit) — espessura ADOTADA */
    C.basecoat = { rotulo: "Basecoat com tela", e: 3, material: "argamassa_cimento_areia", traco: "basecoat + tela de fibra de vidro", servico: "Basecoat com tela (tratamento de placa cimentícia)",
                   fonte: "sistema de junta da Brasilit (BL-CS: Basecoat); 3 mm ADOTADO — conferir o fabricante", hach: "argamassa", mat3d: "reboco" };
    C.ceramica_seca = { rotulo: "Revestimento cerâmico (colante flexível)", e: 12, material: "ceramica", traco: "placa 8 mm + argamassa colante AC-III flexível", servico: "Revestimento cerâmico",
                        fonte: "prática — sobre chapa RU ou cimentícia o colante é o flexível (AC-III)", hach: "ceramica", mat3d: "ceramica" };

    /* NÚCLEOS SECOS — `e` = a largura nominal da estrutura (a guia: 48/70/90; o Ue: 90/140/200); `seco` = o quadro (js/paredeseca.js) */
    function nuSeco(rot, e, sist, montante, fonte) { return { rotulo: rot, e: e, familia: null, peso: null, unidade: "kg/m3", tipo: "seco", seco: { sistema: sist, montante: montante }, mat3d: "ar", hach: "vazio", fonte: fonte }; }
    N.dw_48 = nuSeco("Drywall — estrutura M48/G48", 48, "drywall", "M48", "PL-MAN p.9 (perfis NBR 15217)");
    N.dw_70 = nuSeco("Drywall — estrutura M70/G70", 70, "drywall", "M70", "PL-MAN p.9 (perfis NBR 15217)");
    N.dw_90 = nuSeco("Drywall — estrutura M90/G90", 90, "drywall", "M90", "PL-MAN p.9 (perfis NBR 15217)");
    N.sf_90 = nuSeco("Steel frame — montante Ue 90", 90, "steelframe", "Ue90", "ET-CI p.9, LP-CES p.17 (NBR 15253)");
    N.sf_140 = nuSeco("Steel frame — montante Ue 140", 140, "steelframe", "Ue140", "ET-CI p.9 (NBR 15253)");
    N.sf_200 = nuSeco("Steel frame — montante Ue 200", 200, "steelframe", "Ue200", "ET-CI p.9 (NBR 15253)");
    /* PAINÉIS AUTOPORTANTES — o núcleo É a placa (miolo + faces cimentícias); peso por m² do fabricante → massa específica aparente */
    N.painel_wall_40 = { rotulo: "Painel Wall 40 mm (miolo de madeira + placa cimentícia)", e: 40, familia: null, peso: 800, unidade: "kg/m3", tipo: "painel", mat3d: "cimenticia", hach: "madeira",
                         fonte: "ET-PW p.2–3: 32,0 kg/m², densidade 800 kg/m³; painel 1,20 × 2,50/2,75/3,05", pag: { larg: 1.2, comp: [2.5, 2.75, 3.05], junta: 3 } };
    N.painel_wall_55 = { rotulo: "Painel Wall 55 mm (miolo de madeira + placa cimentícia)", e: 55, familia: null, peso: 682, unidade: "kg/m3", tipo: "painel", mat3d: "cimenticia", hach: "madeira",
                         fonte: "ET-PW p.2–3: 37,51 kg/m², densidade 682 kg/m³", pag: { larg: 1.2, comp: [2.5, 2.75, 3.05], junta: 3 } };
    N.wallboard_48 = { rotulo: "Wallboard 48 mm (miolo XPS + placa cimentícia)", e: 48, familia: null, peso: 347, unidade: "kg/m3", tipo: "painel", mat3d: "cimenticia", hach: "eps",
                       fonte: "BL-WB: 16,67 kg/m² ÷ 0,048 m = 347 kg/m³ (derivado); painel 1,20 × 2,50/3,00", pag: { larg: 1.2, comp: [2.5, 3.0], junta: 3 } };
    /* ALVENARIA que faltava — com a composição SINAPI que existe na base (o teste confere) */
    N.celular_10 = { rotulo: "Bloco de concreto celular 10×30×60", e: 100, familia: null, peso: 550, unidade: "kg/m3", tipo: "bloco", mat3d: "celular", hach: "celular", sinapi: "101154",
                     fonte: "FAD 65 SINAT/PBQP-H (Sical C25 < 550 kg/m³; vale o limite); junta média 10 mm; SINAPI 101154" };
    N.celular_125 = { rotulo: "Bloco de concreto celular 12,5×30×60", e: 125, familia: null, peso: 550, unidade: "kg/m3", tipo: "bloco", mat3d: "celular", hach: "celular",
                      fonte: "Precon ≤ 550 kg/m³ (AECweb); insumo SINAPI 41372 (sem composição de alvenaria de 12,5 na base)" };
    N.celular_15 = { rotulo: "Bloco de concreto celular 15×30×60", e: 150, familia: null, peso: 600, unidade: "kg/m3", tipo: "bloco", mat3d: "celular", hach: "celular", sinapi: "101155",
                     fonte: "FAD 68 SINAT/PBQP-H (Sical C35 < 600 kg/m³); SINAPI 101155" };
    N.celular_20 = { rotulo: "Bloco de concreto celular 20×30×60", e: 200, familia: null, peso: 550, unidade: "kg/m3", tipo: "bloco", mat3d: "celular", hach: "celular", sinapi: "101156",
                     fonte: "Precon ≤ 550 kg/m³; SINAPI 101156" };
    N.solo_cimento_15 = { rotulo: "Tijolo de solo-cimento 7×15×30 (ecológico)", e: 150, familia: null, peso: null, unidade: "kg/m3", tipo: "bloco", mat3d: "soloCimento", hach: "bloco", sinapi: "101160",
                          fonte: "SINAPI 101160 (7×15×30, espessura 15 cm); peso NÃO ACHADO em fabricante — informe o do seu fornecedor" };
    N.bloco_vidro_8 = { rotulo: "Bloco de vidro 19×19×8", e: 80, familia: null, peso: null, unidade: "kg/m3", tipo: "bloco", mat3d: "vidro", hach: "solido", sinapi: "101164",
                        fonte: "SINAPI 101164 (canelado 8×19×19); peso só de varejo (2,3 a 2,5 kg/peça) — não adotado" };
    N.tijolo_macico_20 = { rotulo: "Tijolo maciço 5×10×20 — parede de 1 vez (20 cm)", e: 200, familia: null, peso: 1800, unidade: "kg/m3", tipo: "bloco", mat3d: "tijolo", hach: "alvenaria",
                           fonte: "NBR 6120:2019 Tabela 1 — cerâmica 18 kN/m³; tijolo assentado na transversal (1 vez = o comprimento do tijolo)" };

    /* TIPOS SECOS prontos (as camadas de cada face, do núcleo para fora — a mesma convenção dos de alvenaria) */
    function ts(id, rot, nucleo, fora, dentro, seco, nota, funcao) { T[id] = { rotulo: rot, funcao: funcao || "vedacao", nucleo: nucleo, fora: fora, dentro: dentro, seco: seco, nota: nota }; }
    var ST = ["chapa_st_125", "pintura_latex"], ST2 = ["chapa_st_125", "chapa_st_125", "pintura_latex"];
    ts("dw-73-48-st", "Drywall 73/48 · ST + ST · interna", "dw_48", ST, ST, { espac: 0.6 }, "Divisória leve, pé-direito até 2,50 m (73/48/600 — PL-MAN p.14).");
    ts("dw-95-70-st", "Drywall 95/70 · ST + ST · interna", "dw_70", ST, ST, { espac: 0.6 }, "A divisória mais usada; pé-direito até 3,00 m (95/70/600).");
    ts("dw-95-70-st-la", "Drywall 95/70 · ST + ST + lã de vidro 50 (acústica)", "dw_70", ST, ST, { espac: 0.6, la: "lv50" }, "Com lã: 47 dB (95/70/600 com Placoglass — PL-MAN p.14). Quarto, escritório.");
    ts("dw-115-90-st", "Drywall 115/90 · ST + ST · pé-direito alto", "dw_90", ST, ST, { espac: 0.6 }, "Até 3,50 m (115/90/600).");
    ts("dw-95-70-md", "Drywall 95/70 · ST + ST · montante duplo (até 3,60 m)", "dw_70", ST, ST, { espac: 0.6, md: true }, "95/70/600/MD: até 3,60 m.");
    ts("dw-95-70-ru-molhada", "Drywall 95/70 · RU + cerâmica (área molhada) / ST", "dw_70", ST, ["chapa_ru_125", "ceramica_seca"], { espac: 0.4 }, "Banheiro e cozinha: chapa verde (RU) do lado molhado, montante a 400 mm (PL-MAN p.21). Impermeabilize o pé e o box.");
    ts("dw-95-70-ru-ru", "Drywall 95/70 · RU + RU (molhada nas duas faces)", "dw_70", ["chapa_ru_125", "ceramica_seca"], ["chapa_ru_125", "ceramica_seca"], { espac: 0.4 }, "Entre dois banheiros.");
    ts("dw-95-70-rf", "Drywall 95/70 · RF + RF (resistente ao fogo, rosa)", "dw_70", ["chapa_rf_125", "pintura_latex"], ["chapa_rf_125", "pintura_latex"], { espac: 0.6 }, "30 min (95/70/600 com RF — PL-MAN p.14).");
    ts("dw-98-48-2st", "Drywall 98/48 · 2 ST + 2 ST (acústica, 60 min)", "dw_48", ST2, ST2, { espac: 0.6 }, "Duas chapas por face: 42 dB, 49–50 com lã; 60 min (PL-MAN p.15).");
    ts("dw-120-70-2st", "Drywall 120/70 · 2 ST + 2 ST", "dw_70", ST2, ST2, { espac: 0.6, la: "lv50" }, "Entre apartamentos / salas: 54 dB com lã (PL-MAN p.15).");
    ts("dw-140-90-2st", "Drywall 140/90 · 2 ST + 2 ST · pé-direito alto", "dw_90", ST2, ST2, { espac: 0.6 }, "Até 4,20 m (140/90/600).");
    ts("dw-120-70-2rf", "Drywall 120/70 · 2 RF + 2 RF (90 min)", "dw_70", ["chapa_rf_125", "chapa_rf_125", "pintura_latex"], ["chapa_rf_125", "chapa_rf_125", "pintura_latex"], { espac: 0.6 }, "Compartimentação: 90 min com RF (PL-MAN p.15).");
    ts("dw-95-70-habito", "Drywall 95/70 · alta resistência a impacto (tipo Habito)", "dw_70", ["chapa_habito_125", "pintura_latex"], ["chapa_habito_125", "pintura_latex"], { espac: 0.6 }, "Corredor, escola, hospital (PL-CAT p.21).");
    ts("dw-95-70-cimenticia", "Drywall 95/70 · placa cimentícia 10 fora (área externa coberta) / RU dentro", "dw_70", ["cimenticia_10", "basecoat", "textura"], ["chapa_ru_125", "pintura_latex"], { espac: 0.4 }, "Varanda coberta, área de serviço. Cimentícia com montante a 400 mm (ET-CI p.14).");
    /* STEEL FRAME — fora: OSB, membrana, placa cimentícia (ou Glasroc), basecoat e textura; dentro: gesso */
    var SF_FORA = ["osb", "membrana_hidrofuga", "cimenticia_10", "basecoat", "textura"];
    ts("sf-90-ext", "Steel frame 90 · fachada (OSB + membrana + cimentícia) / ST", "sf_90", SF_FORA, ST, { espac: 0.4, la: "lv70" }, "Fechamento externo em LSF. Montante Ue 90×40 a 400 mm; OSB dispensa a fita de contraventamento (LP-CES).", "estrutural");
    ts("sf-90-ext-molhada", "Steel frame 90 · fachada / RU + cerâmica (área molhada)", "sf_90", SF_FORA, ["chapa_ru_125", "ceramica_seca"], { espac: 0.4, la: "lv70" }, "Banheiro na fachada.", "estrutural");
    ts("sf-90-ext-glasroc", "Steel frame 90 · fachada com placa de véu de vidro (tipo Glasroc X) / ST", "sf_90", ["osb", "membrana_hidrofuga", "chapa_glasroc_125", "basecoat", "textura"], ST, { espac: 0.4, la: "lv70" }, "Alternativa à cimentícia (PL-CAT p.25).", "estrutural");
    ts("sf-140-ext", "Steel frame 140 · fachada / ST (vão e carga maiores)", "sf_140", SF_FORA, ST, { espac: 0.4, la: "lv100" }, "Montante Ue 140.", "estrutural");
    ts("sf-90-int", "Steel frame 90 · interna ST + ST", "sf_90", ST, ST, { espac: 0.6, la: "lv70" }, "Parede interna portante em LSF.", "estrutural");
    /* PAINÉIS */
    T["pw-40"] = { rotulo: "Painel Wall 40 · pintura nas duas faces", funcao: "vedacao", nucleo: "painel_wall_40", fora: ["pintura_acril"], dentro: ["pintura_latex"], nota: "Painel autoportante 1,20 m (ET-PW). Paginação vertical, junta 3 mm." };
    T["pw-55"] = { rotulo: "Painel Wall 55 · pintura nas duas faces", funcao: "vedacao", nucleo: "painel_wall_55", fora: ["pintura_acril"], dentro: ["pintura_latex"], nota: "30 min CF/PC (ET-PW)." };
    T["wb-48"] = { rotulo: "Wallboard 48 (XPS + cimentícia) · pintura", funcao: "vedacao", nucleo: "wallboard_48", fora: ["pintura_acril"], dentro: ["pintura_latex"], nota: "Encaixado em perfil U, colado com PU (BL-WB)." };

    /* ================================================================================================================
     * TODOS OS TIPOS DE PAREDE (30/11/2026 — pedido do Rogério: "quero que você faça todos os tipos de paredes").
     * Três regras, para o catálogo crescer sem número inventado:
     *   1. todo NÚCLEO de alvenaria sai de uma FAMÍLIA DE ASSENTAMENTO do js/alvunidades.js (a peça real, com a composição
     *      SINAPI conferida lá) — a lista não é copiada à mão aqui: família nova lá vira núcleo e tipos aqui;
     *   2. todo núcleo de alvenaria recebe os ACABAMENTOS de obra corrente que fazem sentido para ele (gesso só por dentro;
     *      vidro e cobogó só aparentes; concreto aparente só aparente);
     *   3. espessura de camada sem fonte vai ADOTADA e escrita assim no campo `fonte` — é editável por parede e por obra.
     * ================================================================================================================ */
    /* ---- camadas que faltavam ---- */
    C.hidrofugante = { rotulo: "Hidrofugante incolor (alvenaria aparente)", e: 0, material: "tinta", traco: "hidrofugante à base de silicone, 2 demãos", servico: "Hidrofugante em alvenaria aparente",
                       fonte: "prática — película de espessura desprezível; o bloco continua à vista", hach: "fino", mat3d: "ar" };
    C.estucamento = { rotulo: "Estucamento (argamassa polimérica)", e: 2, material: "argamassa_cimento_areia", traco: "argamassa polimérica de estucamento, densidade alta", servico: "Estucamento de parede de concreto",
                      fonte: "SINAPI 105816 (faces internas) e 105822 (fachada) — ESTUCAMENTO DE DENSIDADE ALTA do sistema de paredes de concreto; 2 mm ADOTADO — conferir o sistema", hach: "fino", mat3d: "massa" };
    C.pastilha = { rotulo: "Pastilha de porcelana 5×5", e: 10, material: "ceramica", traco: "placas 30×30 de pastilhas 5×5 + argamassa colante AC-III", servico: "Revestimento em pastilha de porcelana",
                   fonte: "SINAPI 87244 (pastilhas de porcelana 5×5, placas 30×30, paredes externas); 10 mm (pastilha + colante) ADOTADO", hach: "ceramica", mat3d: "pastilha" };
    C.imper_polimerica = { rotulo: "Impermeabilização com argamassa polimérica", e: 2, material: "impermeabilizante", traco: "argamassa polimérica / membrana acrílica, 3 demãos", servico: "Impermeabilização com argamassa polimérica",
                           fonte: "SINAPI 98555 (3 demãos); 2 mm ADOTADO — conferir o fabricante", hach: "imper", mat3d: "imper" };
    C.fv_camara = { rotulo: "Câmara ventilada e subestrutura (fachada ventilada)", e: 40, material: "ar", traco: "subestrutura de alumínio com insertes metálicos", servico: "Subestrutura da fachada ventilada",
                    fonte: "SINAPI 105938 (porcelanato não aderido fixado com inserte metálico); afastamento de 40 mm ADOTADO — o sistema do fabricante define", hach: "vazio", mat3d: "ar" };
    C.porcelanato_fv = { rotulo: "Porcelanato não aderido (fachada ventilada)", e: 10, material: "porcelanato", traco: "placa de porcelanato fixada com inserte", servico: "Revestimento não aderido de porcelanato",
                         fonte: "SINAPI 105938 (placa > 2.500 e ≤ 6.400 cm²) / 105939 (> 6.400 cm²); 10 mm ADOTADO — conferir a placa", hach: "ceramica", mat3d: "porcelanato" };
    C.eps_isol = { rotulo: "Isolamento térmico EPS 40 mm (colado)", e: 40, material: "eps", traco: "placa de EPS colada com argamassa", servico: "Isolamento térmico pelo exterior (EPS)",
                   fonte: "sistema de isolamento pelo exterior com acabamento armado (basecoat + tela); 40 mm ADOTADO — a espessura sai da conferência térmica da obra", hach: "eps", mat3d: "eps" };

    /* ---- núcleos que não são alvenaria de peça ---- */
    function nuConc(id, cm, sinapi) {
      N[id] = { rotulo: "Parede de concreto moldada in loco " + cm + " cm", e: cm * 10, familia: null, peso: 2500, unidade: "kg/m3", tipo: "concreto", mat3d: "concreto", hach: "concreto", sinapi: sinapi,
                fonte: "NBR 16055 (sistema de paredes de concreto moldadas no local — conferir a edição vigente); peso NBR 6120:2019 — concreto armado 25 kN/m³; concretagem SINAPI 99432 (unifamiliar) / 99435 (multifamiliar), por m³" };
    }
    nuConc("concreto_10", 10, "99432"); nuConc("concreto_12", 12, "99432");
    N.div_mso_35 = { rotulo: "Divisória painel MSO/colmeia 35 mm (perfis de aço)", e: 35, familia: null, peso: null, unidade: "kg/m3", tipo: "painel", mat3d: "divisoria", hach: "solido", sinapi: "102448",
                     fonte: "SINAPI 102448 (divisória cega N1, painel MSO/colmeia e = 35 mm, perfis de aço galvanizado pintado); peso NÃO ACHADO — informe o do fornecedor" };
    N.div_pvc_35 = { rotulo: "Divisória painel de PVC 35 mm (perfis de aço)", e: 35, familia: null, peso: null, unidade: "kg/m3", tipo: "painel", mat3d: "divisoria", hach: "solido", sinapi: "102248",
                     fonte: "SINAPI 102248 (divisória cega N1, painel de PVC e = 35 mm, perfis de aço galvanizado pintado); peso NÃO ACHADO — informe o do fornecedor" };

    /* ---- núcleos de alvenaria: os que já existiam ganham a família (o corte assenta a peça) e cada família sem núcleo vira um ---- */
    var AU = global.AlvUnidades || null;
    if (!AU && typeof require === "function") { try { AU = require("./alvunidades.js"); } catch (eU) { AU = null; } }
    var LIGA = { celular_10: "cc-10", celular_125: "cc-125", celular_15: "cc-15", celular_20: "cc-20", solo_cimento_15: "sc-15", bloco_vidro_8: "bv-8" };
    Object.keys(LIGA).forEach(function (k) { if (N[k] && !N[k].alv && AU && AU.FAMILIAS[LIGA[k]]) N[k].alv = LIGA[k]; });
    var usadas = {};
    Object.keys(N).forEach(function (k) {
      var n = N[k]; if (n.alv) usadas[n.alv] = 1;
      if (n.alvPorFuncao) Object.keys(n.alvPorFuncao).forEach(function (f) { usadas[n.alvPorFuncao[f]] = 1; });
    });
    var MAT_GRUPO = { ceramico_vedacao: ["ceramico", "alvenaria"], ceramico_vedacao_v: ["ceramico", "alvenaria"], ceramico_estrutural: ["ceramico", "alvenaria"], tijolo_macico: ["tijolo", "alvenaria"],
                      concreto: ["blocoConcreto", "bloco"], concreto_celular: ["celular", "celular"], gesso: ["gessoBloco", "gesso"], solo_cimento: ["soloCimento", "bloco"], vidro: ["vidro", "solido"],
                      cobogo_ceramico: ["ceramico", "alvenaria"], cobogo_concreto: ["concreto", "concreto"] };
    /* massa específica SÓ onde há fonte (as mesmas que os núcleos de sempre usam); o resto fica null e a tela pede a do fornecedor */
    var PESO_GRUPO = {
      ceramico_vedacao: [1300, "NBR 6120:2019 — alvenaria de bloco cerâmico vazado ≈ 13 kN/m³"],
      ceramico_vedacao_v: [1300, "NBR 6120:2019 — alvenaria de bloco cerâmico vazado ≈ 13 kN/m³"],
      ceramico_estrutural: [1300, "NBR 6120:2019 (≈ 13 kN/m³ — conferir o estrutural na ficha)"],
      tijolo_macico: [1800, "NBR 6120:2019 Tabela 1 — cerâmica 18 kN/m³"],
      concreto_celular: [550, "Precon ≤ 550 kg/m³ (AECweb) — conferir a classe do bloco"]
    };
    function grupoDe(n) {
      var fid = n.alv || (n.alvPorFuncao && (n.alvPorFuncao.vedacao || n.alvPorFuncao.estrutural));
      var F = fid && AU && AU.FAMILIAS[fid];
      if (F) return F.grupo;
      if (n.mat3d === "tijolo" || /^tijol/.test(n.rotulo || "")) return "tijolo_macico";
      return null;
    }
    if (AU) Object.keys(AU.FAMILIAS).forEach(function (fid) {
      if (usadas[fid]) return;
      var F = AU.FAMILIAS[fid], u = AU.unidade(F.pecas.inteiro); if (!u) return;
      var id = "alv_" + fid.replace(/[^a-zA-Z0-9]+/g, "_"); if (N[id]) return;
      var mg = MAT_GRUPO[F.grupo] || ["ceramico", "alvenaria"], pg = PESO_GRUPO[F.grupo] || null;
      N[id] = { rotulo: String(F.rotulo).replace(/\s*\(vedação\)\s*$/, ""), e: Math.round(u.l * 10000) / 10, familia: null, peso: pg ? pg[0] : null, unidade: "kg/m3", tipo: "bloco",
                mat3d: mg[0], hach: mg[1], alv: fid, sinapi: F.comp || null, gerado: true, aparente: !!F.aparente,
                fonte: "família " + fid + " do js/alvunidades.js (" + (F.comp ? "composição SINAPI " + F.comp : "sem composição SINAPI: " + ((F.conferir || [])[0] || "pendente")) + "); peso: " +
                       (pg ? pg[1] : "SEM massa específica de fonte — informe o do fornecedor") };
      usadas[fid] = 1;
    });

    /* ---- os acabamentos ---- */
    var INT = ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"];
    var MOLH = ["chapisco", "emboco", "ceramica"];
    var ACAB = {
      "int-pva":   { rot: "interna · massa corrida + PVA", dentro: INT, fora: INT, interna: true },
      "int-textura": { rot: "interna · textura acrílica", dentro: ["chapisco", "massa_unica", "textura"], fora: ["chapisco", "massa_unica", "textura"], interna: true },
      "int-gesso": { rot: "interna · gesso liso + PVA", dentro: ["gesso_liso", "pintura_latex"], fora: ["gesso_liso", "pintura_latex"], interna: true },
      "int-ceramica": { rot: "interna · cerâmica nas duas faces (entre áreas molhadas)", dentro: MOLH, fora: MOLH, interna: true },
      "fachada":   { rot: "fachada · massa e pintura acrílica / interna PVA", dentro: INT, fora: ["chapisco", "emboco", "massa_acrilica", "pintura_acril"] },
      "fachada-textura": { rot: "fachada · textura / interna PVA", dentro: INT, fora: ["chapisco", "emboco", "textura"] },
      "fachada-ceramica": { rot: "fachada · cerâmica / interna PVA", dentro: INT, fora: MOLH },
      "fachada-pastilha": { rot: "fachada · pastilha de porcelana / interna PVA", dentro: INT, fora: ["chapisco", "emboco", "pastilha"] },
      "fachada-porcelanato": { rot: "fachada · porcelanato colado / interna PVA", dentro: INT, fora: ["chapisco", "emboco", "porcelanato"] },
      "fachada-ventilada": { rot: "fachada ventilada · porcelanato com inserte / interna PVA", dentro: INT, fora: ["fv_camara", "porcelanato_fv"],
                             nota: "A fixação dos insertes é no substrato: confira se o bloco aceita a ancoragem (ou prenda na estrutura) — o sistema do fabricante decide." },
      "fachada-isolamento": { rot: "fachada com isolamento térmico (EPS + basecoat + textura) / interna PVA", dentro: INT, fora: ["eps_isol", "basecoat", "textura"] },
      "molhada":   { rot: "área molhada · cerâmica / PVA", dentro: MOLH, fora: INT },
      "molhada-imper": { rot: "área molhada · impermeabilização + cerâmica / PVA", dentro: ["chapisco", "emboco", "imper_polimerica", "ceramica"], fora: INT,
                         nota: "Box e parede do chuveiro: argamassa polimérica sobre o emboço, por baixo da cerâmica." },
      "molhada-porcelanato": { rot: "área molhada · porcelanato / PVA", dentro: ["chapisco", "emboco", "porcelanato"], fora: INT },
      "aparente":  { rot: "aparente nas duas faces (hidrofugante)", dentro: ["hidrofugante"], fora: ["hidrofugante"] },
      "aparente-int": { rot: "aparente por fora / interna PVA", dentro: INT, fora: ["hidrofugante"] },
      "aparente-nu": { rot: "aparente", dentro: [], fora: [] },
      "gs-pva":    { rot: "pintura direta nas duas faces", dentro: ["pintura_latex"], fora: ["pintura_latex"], interna: true, nota: "Bloco de gesso: só em área seca interna; a pintura vai direto sobre a peça (com selador)." },
      "gs-ceramica": { rot: "cerâmica numa face / pintura", dentro: ["ceramica_seca"], fora: ["pintura_latex"], interna: true, nota: "Cerâmica sobre bloco de gesso só com o bloco hidrofugado e fora do box — conferir o fabricante." },
      "crua":      { rot: "crua (sem revestimento)", dentro: [], fora: [] }
    };
    var CORRENTE = ["int-pva", "int-textura", "int-gesso", "int-ceramica", "fachada", "fachada-textura", "fachada-ceramica", "fachada-pastilha", "fachada-porcelanato",
                    "fachada-ventilada", "fachada-isolamento", "molhada", "molhada-imper", "molhada-porcelanato", "crua"];
    function acabamentosDe(n, g) {
      if (g === "vidro" || /^cobogo/.test(g || "")) return ["aparente-nu"];
      if (g === "gesso") return ["gs-pva", "gs-ceramica", "crua"];
      if (n.aparente) return ["aparente", "aparente-int"];
      if (g === "tijolo_macico" || g === "solo_cimento") return CORRENTE.concat(["aparente", "aparente-int"]);
      return CORRENTE;
    }
    /* os rótulos e a função dos que já estavam na matriz ficam como eram (os ids "alv-<núcleo>-<acabamento>" das obras salvas não mudam) */
    var ROT = { cer_8f_9: ["Tijolo baiano 8 furos 9×19×19", "vedacao"], cer_8f_9_29: ["Cerâmico 8 furos 9×19×29", "vedacao"], cer_6f_9: ["Cerâmico 6 furos 9×14×19", "vedacao"],
                cer_9f_11: ["Cerâmico 9 furos 11,5×14×24", "vedacao"], cer_9f_14: ["Cerâmico 9 furos 14×19×29", "vedacao"], cer_9f_19: ["Cerâmico 9 furos 19×19×29", "vedacao"],
                cer_est_14: ["Cerâmico estrutural 14×19×29", "estrutural"], cer_est_14_39: ["Cerâmico estrutural 14×19×39", "estrutural"],
                bloco_concreto_9: ["Bloco de concreto 9×19×39", "vedacao"], bloco_concreto_14: ["Bloco de concreto 14×19×39 (vedação)", "vedacao"], bloco_concreto_19: ["Bloco de concreto 19×19×39 (vedação)", "vedacao"],
                bloco_concreto_est_14: ["Bloco de concreto estrutural 14×19×39", "estrutural"], bloco_concreto_14_29: ["Bloco de concreto estrutural 14×19×29", "estrutural"],
                bloco_concreto_est_19: ["Bloco de concreto estrutural 19×19×39", "estrutural"],
                tijolo_macico_10: ["Tijolo maciço ½ vez (10 cm)", "vedacao"], tijolo_macico_20: ["Tijolo maciço 1 vez (20 cm)", "vedacao"],
                celular_10: ["Concreto celular 10×30×60", "vedacao"], celular_15: ["Concreto celular 15×30×60", "vedacao"], celular_20: ["Concreto celular 20×30×60", "vedacao"],
                solo_cimento_15: ["Tijolo de solo-cimento 7×15×30 (ecológico)", "vedacao"], bloco_vidro_8: ["Bloco de vidro canelado 8×19×19", "vedacao"] };
    /* núcleos que são duplicata antiga de outro (mesma família) — ficam com os tipos de sempre e fora da matriz */
    var FORA = { bloco_ceramico_14: 1, bloco_ceramico_9: 1 };
    /* os dois "aparente" antigos (sem camada nenhuma) mantêm o id e o conteúdo: entram ANTES da matriz, que pula id que já existe */
    T["alv-solo_cimento_15-aparente"] = { rotulo: "Tijolo de solo-cimento 15 · aparente (sem revestimento)", funcao: "vedacao", nucleo: "solo_cimento_15", dentro: [], fora: [], matriz: true, nota: "O ecológico fica aparente: verniz ou resina por fora." };
    T["alv-bloco_vidro_8-aparente"] = { rotulo: "Bloco de vidro 19×19×8 · aparente", funcao: "vedacao", nucleo: "bloco_vidro_8", dentro: [], fora: [], matriz: true, nota: "" };
    Object.keys(N).forEach(function (k) {
      var n = N[k]; if (n.tipo !== "bloco" || n.modulo || FORA[k]) return;
      var g = grupoDe(n), r = ROT[k], nome = r ? r[0] : n.rotulo;
      var F = n.alv && AU && AU.FAMILIAS[n.alv], funcao = r ? r[1] : (F ? F.funcao : "vedacao");
      acabamentosDe(n, g).forEach(function (a) {
        var ac = ACAB[a];
        /* compatibilidade: solo-cimento e vidro já tinham o tipo "-aparente" (sem revestimento) */
        var id = "alv-" + k + "-" + (a === "aparente-nu" ? "aparente" : a);
        if (T[id]) return;
        T[id] = { rotulo: nome + " · " + ac.rot, funcao: funcao, nucleo: k, dentro: ac.dentro, fora: ac.fora, matriz: true, nota: ac.nota || "", grupoLista: nome, interna: !!ac.interna };
      });
    });

    /* ---- PAREDE RESISTENTE AO FOGO (27/12/2026, pedido do Rogério): as mesmas paredes estruturais que foram ensaiadas com carga (js/alvfogo.js, ENSAIOS).
       ⚠ a espessura do revestimento é escrita no tipo: é ela que foi ensaiada, e o padrão de espessura da obra não pode afinar */
    [["fogo120", ["bloco_concreto_est_14", "bloco_concreto_est_19"], "resistente ao fogo 120 min · gesso 0,5 cm nas duas faces", ["gesso_liso", "pintura_latex"], ["gesso_liso", "pintura_latex"], { gesso_liso: 5 }, true],
     ["fogo90", ["bloco_concreto_est_14", "bloco_concreto_est_19"], "resistente ao fogo 90 min · argamassa 2 cm nas duas faces", INT, ["chapisco", "massa_unica", "massa_acrilica", "pintura_acril"], { massa_unica: 20 }, false],
     ["fogo120", ["cer_est_14"], "resistente ao fogo 120 min · gesso 1 cm nas duas faces", ["gesso_liso", "pintura_latex"], ["gesso_liso", "pintura_latex"], { gesso_liso: 10 }, true],
     ["fogo120arg", ["cer_est_14"], "resistente ao fogo 120 min · argamassa 2,5 cm nas duas faces", INT, ["chapisco", "massa_unica", "massa_acrilica", "pintura_acril"], { massa_unica: 25 }, false],
     ["fogo120", ["alv_ce_19_29"], "resistente ao fogo 120 min · argamassa 2,5 cm nas duas faces", INT, ["chapisco", "massa_unica", "massa_acrilica", "pintura_acril"], { massa_unica: 25 }, false]].forEach(function (q) {
      q[1].forEach(function (k) { if (!N[k]) return; var nm = ROT[k] ? ROT[k][0] : N[k].rotulo; T["alv-" + k + "-" + q[0]] = { rotulo: nm + " · " + q[2], funcao: "estrutural", nucleo: k, dentro: q[3], fora: q[4], espessuras: q[5], matriz: true, grupoLista: nm, interna: q[6],
        nota: "Tempo de ensaio com carga de 100 kN/m (10 t/m). Confira a carga da parede em Alvenaria estrutural, aba Fogo." }; });
    });

    /* ---- parede de concreto moldada in loco (NBR 16055): o acabamento vai direto no concreto (estucamento), sem chapisco nem emboço ---- */
    ["concreto_10", "concreto_12", "concreto_armado_15"].forEach(function (k) {
      var nome = N[k].rotulo, cm = N[k].e / 10;
      T["pc-" + cm + "-int"] = { rotulo: nome + " · interna (estucamento + PVA)", funcao: "estrutural", interna: true, nucleo: k, dentro: ["estucamento", "pintura_latex"], fora: ["estucamento", "pintura_latex"], grupoLista: nome,
                                 nota: "Sistema de paredes de concreto: o acabamento vai direto sobre o concreto, depois do estucamento." };
      T["pc-" + cm + "-fachada"] = { rotulo: nome + " · fachada (estucamento + textura) / interna PVA", funcao: "estrutural", nucleo: k, dentro: ["estucamento", "pintura_latex"], fora: ["estucamento", "textura"], grupoLista: nome, nota: "" };
      T["pc-" + cm + "-molhada"] = { rotulo: nome + " · área molhada (cerâmica colada) / PVA", funcao: "estrutural", nucleo: k, dentro: ["ceramica"], fora: ["estucamento", "pintura_latex"], grupoLista: nome,
                                     nota: "Cerâmica com argamassa colante direto no concreto (superfície limpa e regularizada)." };
      T["pc-" + cm + "-aparente"] = { rotulo: nome + " · aparente", funcao: "estrutural", nucleo: k, dentro: [], fora: [], grupoLista: nome, nota: "" };
    });
    /* ---- divisórias de escritório ---- */
    T["div-mso-35"] = { rotulo: "Divisória cega · painel MSO/colmeia 35 mm", funcao: "vedacao", nucleo: "div_mso_35", dentro: [], fora: [], grupoLista: "Divisória de escritório", nota: "SINAPI 102448. Desmontável, perfis de aço pintado." };
    T["div-pvc-35"] = { rotulo: "Divisória cega · painel de PVC 35 mm", funcao: "vedacao", nucleo: "div_pvc_35", dentro: [], fora: [], grupoLista: "Divisória de escritório", nota: "SINAPI 102248." };
    /* ---- drywall que faltava: shaft (chapa numa face só), revestimento sobre alvenaria, divisória leve molhada ---- */
    ts("dw-shaft-70-2rf", "Drywall shaft 70 · 2 RF numa face só (shaft de instalações)", "dw_70", ["chapa_rf_125", "chapa_rf_125", "pintura_latex"], [], { espac: 0.6 },
       "Fechamento de shaft montado pelo lado de fora: as chapas só numa face. O tempo de resistência ao fogo é o do sistema do fabricante — conferir.");
    ts("dw-revest-48-st", "Drywall de revestimento 48 · ST numa face (contraparede)", "dw_48", ["chapa_st_125", "pintura_latex"], [], { espac: 0.6 },
       "Encostada na alvenaria ou no concreto existente, para passar instalação ou corrigir prumo; a outra face fica contra a parede.");
    ts("dw-revest-48-ru", "Drywall de revestimento 48 · RU + cerâmica numa face (contraparede molhada)", "dw_48", ["chapa_ru_125", "ceramica_seca"], [], { espac: 0.4 },
       "Contraparede do banheiro (passa a tubulação). Chapa RU com montante a 400 mm.");
    ts("dw-73-48-ru-molhada", "Drywall 73/48 · RU + cerâmica (área molhada) / ST", "dw_48", ST, ["chapa_ru_125", "ceramica_seca"], { espac: 0.4 }, "Divisória leve de banheiro, pé-direito até 2,50 m.");
    ts("dw-95-70-rf-la", "Drywall 95/70 · RF + RF + lã (fogo e acústica)", "dw_70", ["chapa_rf_125", "pintura_latex"], ["chapa_rf_125", "pintura_latex"], { espac: 0.6, la: "lv50" }, "Corredor de rota de fuga, sala técnica.");
    /* grupo da lista (o seletor junta por ele) dos tipos que não vieram da matriz */
    /* os estruturais antigos (est-14-*, est-19-fachada, crua-bc-14-est) usam o núcleo de vedação com função estrutural:
       o id e o núcleo ficam, só o GRUPO da lista passa a ser o do bloco estrutural */
    var GRUPO_EST = { bloco_concreto_14: "bloco_concreto_est_14", bloco_concreto_19: "bloco_concreto_est_19" };
    Object.keys(T).forEach(function (id) {
      var t = T[id]; if (t.grupoLista) return;
      var n = N[t.nucleo] || {};
      if (t.funcao === "estrutural" && GRUPO_EST[t.nucleo]) { t.grupoLista = ROT[GRUPO_EST[t.nucleo]][0]; return; }
      t.grupoLista = n.tipo === "seco" ? (/^sf/.test(t.nucleo) ? "Steel frame" : "Drywall") : n.tipo === "woodframe" ? "Wood frame" : n.tipo === "blocok" ? "Blocok" :
                     n.tipo === "painel" ? "Painel" : n.tipo === "concreto" ? (n.rotulo || "Concreto") : (ROT[t.nucleo] ? ROT[t.nucleo][0] : (n.rotulo || "Outros"));
    });
  })();

  global.AlvTipos = AlvTipos;
  if (typeof module !== "undefined" && module.exports) module.exports = AlvTipos;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
