/* =====================================================================
 * infdrentabelas.js — VALORES PADRAO COM FONTE PARA A DRENAGEM URBANA (INF-6, NativBIM Infra). Dados puros, ES5, Node-testavel.
 *
 * FONTES LIDAS (cada numero abaixo foi lido no documento e leva documento + pagina IMPRESSA; o PDF tem 32 paginas a mais que o numero impresso no HEC-22 e 4 a mais no IPR-724):
 *   [HEC-22]  FHWA, "Urban Drainage Design", Hydraulic Engineering Circular No. 22, 4a ed., FHWA-HIF-24-006, fev/2024 (dominio publico, governo dos EUA).
 *             Lido de https://transportation.ky.gov/Highway-Design/Drainage%20Manual/HEC-22(2024-02).pdf em 05/12/2026 (copia integral; o texto nativo do PDF foi extraido e as figuras conferidas a vista).
 *   [IPR-724] DNIT, "Manual de Drenagem de Rodovias", Publicacao IPR-724, 2a ed., 2006 (orgao publico brasileiro).
 *             Lido de https://www.gov.br/dnit/pt-br/assuntos/planejamento-e-pesquisa/ipr/coletanea-de-manuais/vigentes/724_manual_drenagem_rodovias.pdf em 05/12/2026. Cap. 6 "Drenagem urbana" (p. 279-304).
 *   [TR-55]   USDA-NRCS (SCS), "Urban Hydrology for Small Watersheds", TR-55, 2a ed., jun/1986 (dominio publico). CN e n: ver js/infaguatabelas.js (mesmos numeros, ja lidos).
 * O QUE O PROGRAMA FAZ COM ISSO: so OFERECE esses valores como PADRAO EDITAVEL; quem decide o valor de cada obra (a linha da tabela, o numero dentro de uma FAIXA impressa) e o projetista.
 * O QUE NAO TEM FONTE LIDA (fica ENTRADA com pendencia): a equacao IDF da cidade (Atlas Pluviometrico do SGB/CPRM ou estudo local), o tempo de retorno (norma/plano diretor local), a largura
 * de espalhamento admissivel (norma/prefeitura; a Tabela 5.1 do HEC-22 e so exemplo), o coeficiente de Manning do tubo do fabricante, o diametro comercial interno do fabricante e as normas
 * brasileiras (NBR 10844 e manuais municipais de SP, BH, Curitiba NAO foram lidos: nao estao na biblioteca da RA e nao ha copia aberta conferida).
 * ===================================================================== */
(function (global) {
  "use strict";
  var DOC_HEC = "HEC-22 (FHWA-HIF-24-006, 4a ed., 2024)", DOC_IPR = "DNIT IPR-724 (2a ed., 2006)", DOC_TR = "TR-55 (USDA-NRCS, 2a ed., 1986)";
  function C(id, uso, min, max, doc, pag, tab) { return { id: id, uso: uso, min: min, max: max, doc: doc, pagina: pag, tabela: tab, sugerido: Math.round((min + max) / 2 * 1000) / 1000 }; }
  var DADOS = {
    versao: 1,
    leitura: { data: "2026-12-05", hec22: "https://transportation.ky.gov/Highway-Design/Drainage%20Manual/HEC-22(2024-02).pdf", ipr724: "https://www.gov.br/dnit/pt-br/assuntos/planejamento-e-pesquisa/ipr/coletanea-de-manuais/vigentes/724_manual_drenagem_rodovias.pdf", tr55: "https://ponce.sdsu.edu/tr55.pdf" },
    /* coeficiente de escoamento C do metodo racional: FAIXAS impressas (o `sugerido` e a media da faixa: escolha do programa, editavel) */
    coefC: [
      C("c-centro", "Comercial: centro da cidade", 0.70, 0.95, DOC_HEC, "26", "4.1"), C("c-bairro-com", "Comercial: bairro", 0.50, 0.70, DOC_HEC, "26", "4.1"),
      C("c-res-unifam", "Residencial: casas isoladas (unifamiliar)", 0.30, 0.50, DOC_HEC, "26", "4.1"), C("c-res-geminadas", "Residencial: casas geminadas / multiplas", 0.40, 0.60, DOC_HEC, "26", "4.1"),
      C("c-res-conj", "Residencial: casas em fita (attached)", 0.60, 0.75, DOC_HEC, "26", "4.1"), C("c-res-suburbana", "Residencial: suburbana", 0.25, 0.40, DOC_HEC, "26", "4.1"),
      C("c-apart", "Residencial: edificios de apartamentos", 0.50, 0.70, DOC_HEC, "26", "4.1"), C("c-ind-leve", "Industrial leve", 0.50, 0.80, DOC_HEC, "26", "4.1"), C("c-ind-pesada", "Industrial pesada", 0.60, 0.90, DOC_HEC, "26", "4.1"),
      C("c-parque", "Parques, cemiterios", 0.10, 0.25, DOC_HEC, "26", "4.1"), C("c-recreio", "Playgrounds", 0.20, 0.40, DOC_HEC, "26", "4.1"), C("c-nao-melhorada", "Areas nao melhoradas", 0.10, 0.30, DOC_HEC, "26", "4.1"),
      C("c-gramado-arenoso-plano", "Gramado, solo arenoso, plano (2 %)", 0.05, 0.10, DOC_HEC, "26", "4.1"), C("c-gramado-arenoso-medio", "Gramado, solo arenoso, declive medio (2 a 7 %)", 0.10, 0.15, DOC_HEC, "26", "4.1"),
      C("c-gramado-arenoso-ingreme", "Gramado, solo arenoso, ingreme (> 7 %)", 0.15, 0.20, DOC_HEC, "26", "4.1"), C("c-gramado-pesado-plano", "Gramado, solo pesado (argiloso), plano (2 %)", 0.13, 0.17, DOC_HEC, "26", "4.1"),
      C("c-gramado-pesado-medio", "Gramado, solo pesado, declive medio (2 a 7 %)", 0.18, 0.22, DOC_HEC, "26", "4.1"), C("c-gramado-pesado-ingreme", "Gramado, solo pesado, ingreme (> 7 %)", 0.25, 0.35, DOC_HEC, "26", "4.1"),
      C("c-rua-asfalto", "Ruas: asfalto", 0.70, 0.95, DOC_HEC, "26", "4.1"), C("c-rua-concreto", "Ruas: concreto", 0.80, 0.95, DOC_HEC, "26", "4.1"), C("c-rua-tijolo", "Ruas: tijolo / bloco", 0.70, 0.85, DOC_HEC, "26", "4.1"),
      C("c-calcada", "Calcadas e acessos", 0.75, 0.85, DOC_HEC, "26", "4.1"), C("c-telhado", "Telhados", 0.75, 0.95, DOC_HEC, "26", "4.1"),
      C("c-ipr-concreto", "Revestimento de concreto de cimento (rodovia)", 0.70, 0.90, DOC_IPR, "220", "39"), C("c-ipr-betume", "Revestimento betuminoso (rodovia)", 0.80, 0.95, DOC_IPR, "220", "39"),
      C("c-ipr-primario", "Revestimento primario", 0.40, 0.60, DOC_IPR, "220", "39"), C("c-ipr-solo-baixa", "Solo sem revestimento, baixa permeabilidade", 0.40, 0.65, DOC_IPR, "220", "39"),
      C("c-ipr-solo-mod", "Solo sem revestimento, permeabilidade moderada", 0.10, 0.30, DOC_IPR, "220", "39"), C("c-ipr-talude", "Taludes gramados", 0.50, 0.70, DOC_IPR, "220", "39"), C("c-ipr-prado", "Prados e campinas", 0.10, 0.40, DOC_IPR, "220", "39")
    ],
    /* Manning da sarjeta/pavimento: HEC-22 Tabela 5.3 p. 47 (so a sarjeta com pouca declividade onde ha sedimento leva +0,002: nota da tabela) */
    nSarjeta: [
      { id: "ns-conc-desempenado", descricao: "Sarjeta de concreto, acabamento a desempenadeira", valor: 0.012, doc: DOC_HEC, pagina: "47", tabela: "5.3" },
      { id: "ns-asf-liso", descricao: "Asfalto, textura lisa", valor: 0.013, doc: DOC_HEC, pagina: "47", tabela: "5.3" },
      { id: "ns-asf-rugoso", descricao: "Asfalto, textura rugosa", valor: 0.016, doc: DOC_HEC, pagina: "47", tabela: "5.3" },
      { id: "ns-asf-liso-sarj", descricao: "Asfalto liso com sarjeta de concreto", valor: 0.013, doc: DOC_HEC, pagina: "47", tabela: "5.3" },
      { id: "ns-asf-rugoso-sarj", descricao: "Asfalto rugoso com sarjeta de concreto", valor: 0.015, doc: DOC_HEC, pagina: "47", tabela: "5.3" },
      { id: "ns-conc-pav-liso", descricao: "Pavimento de concreto, acabamento flutuado", valor: 0.014, doc: DOC_HEC, pagina: "47", tabela: "5.3" },
      { id: "ns-conc-pav-vassoura", descricao: "Pavimento de concreto, acabamento vassoura", valor: 0.016, doc: DOC_HEC, pagina: "47", tabela: "5.3" }
    ],
    /* Manning da galeria */
    nGaleria: [
      { id: "ng-concreto-013", descricao: "Tubo de concreto (coluna n = 0,013 da Tabela 50)", valor: 0.013, doc: DOC_IPR, pagina: "304", tabela: "50" },
      { id: "ng-concreto-015", descricao: "Tubo de concreto (coluna n = 0,015 da Tabela 50)", valor: 0.015, doc: DOC_IPR, pagina: "304", tabela: "50" }
    ],
    nFaixaGaleria: [
      { id: "nf-concreto", descricao: "Tubo de concreto: faixa 0,010 a 0,015", min: 0.010, max: 0.015, doc: DOC_HEC, pagina: "29", tabela: "4.4" },
      { id: "nf-plastico-liso", descricao: "Tubo plastico liso: faixa 0,009 a 0,015", min: 0.009, max: 0.015, doc: DOC_HEC, pagina: "29", tabela: "4.4" },
      { id: "nf-plastico-corr", descricao: "Tubo plastico corrugado: faixa 0,018 a 0,025", min: 0.018, max: 0.025, doc: DOC_HEC, pagina: "29", tabela: "4.4" }
    ],
    /* criterios da galeria urbana: IPR-724 6.5.4 p. 301 e 6.5.2 p. 297-298, 6.5.3 p. 298 */
    criterioGaleria: {
      velMax: { valor: 4.5, un: "m/s", doc: DOC_IPR, pagina: "301", nota: "resistencia a erosao do tubo de concreto" },
      velMin: { valor: 1.0, un: "m/s", doc: DOC_IPR, pagina: "301", nota: "auto-limpeza" },
      yDmin: { valor: 0.20, un: "y/D", doc: DOC_IPR, pagina: "301" },
      yDmax: { valor: 0.85, un: "y/D", doc: DOC_IPR, pagina: "301" },
      diamMin: { valor: 400, un: "mm", doc: DOC_IPR, pagina: "301", nota: "ramais de boca de lobo e galerias" },
      recobMin: { valor: 0.60, un: "m", doc: DOC_IPR, pagina: "298", nota: "do greide no centro do PV ate a geratriz superior externa" },
      tcMin: { valor: 10, un: "min", doc: DOC_IPR, pagina: "298", nota: "tempo de concentracao minimo adotado em sistemas urbanos" }
    },
    /* serie de diametros: so a lista da Tabela 50 (IPR-724 p. 304); o diametro interno comercial do fabricante e ENTRADA */
    serieDN: [400, 450, 500, 600, 700, 800, 900, 1000, 1100, 1200],
    serieFonte: "IPR-724 Tabela 50, p. 304 (lista de diametros; interno = nominal ate o projetista informar o do catalogo do fabricante)",
    /* IPR-724 Tabela 46 p. 303: % do valor teorico da capacidade da boca de lobo */
    reducaoBL: [
      { id: "pb-simples", local: "baixo", tipo: "guia", fator: 0.80 }, { id: "pb-combinada", local: "baixo", tipo: "combinada", fator: 0.65 }, { id: "pb-grelha", local: "baixo", tipo: "grelha", fator: 0.50 },
      { id: "pi-simples", local: "intermediario", tipo: "guia", fator: 0.80 }, { id: "pi-grelha-long", local: "intermediario", tipo: "grelha", fator: 0.60, nota: "grelha longitudinal; transversal ou com barras transversais: 0,50" },
      { id: "pi-combinada", local: "intermediario", tipo: "combinada", fator: null, nota: "110 % dos valores da grelha correspondente: 0,66 (longitudinal) ou 0,55 (transversal)" }
    ],
    reducaoBLFonte: DOC_IPR + ", Tabela 46, p. 303",
    /* tempo de entrada: IPR-724 Tabela 48 p. 303 (min) por natureza da area e declividade da sarjeta */
    tempoEntrada: [
      { id: "te-densa", area: "Areas de construcao densas", menor3: 10, maior3: 7, doc: DOC_IPR, pagina: "303", tabela: "48" },
      { id: "te-resid", area: "Areas residenciais", menor3: 12, maior3: 10, doc: DOC_IPR, pagina: "303", tabela: "48" },
      { id: "te-parque", area: "Parques, jardins, campos", menor3: 15, maior3: 12, doc: DOC_IPR, pagina: "303", tabela: "48" }
    ],
    /* grelha: abertura (HEC-22 Tabela 7.5 p. 107) e velocidade de splash-over (Figura 7.8 p. 93: GRAFICO; so os pontos conferidos nos exemplos do proprio manual) */
    grelhas: [
      { id: "p-1-7/8", nome: "Barras paralelas P-1-7/8", abertura: 0.9, doc: DOC_HEC, pagina: "107", tabela: "7.5", vo: [{ L: 0.6096, Vo: 2.499, fonte: "Exemplo 7.1 (p. 95): Vo ~ 8,2 ft/s para a grelha de 2 ft" }], vo_nota: "Figura 7.8: ~11,6 ft/s a 4 ft e ~5,7 ft/s a 1 ft (leitura do grafico, +-0,3 ft/s)" },
      { id: "reticuline", nome: "Reticuline", abertura: 0.8, doc: DOC_HEC, pagina: "107", tabela: "7.5", vo: [{ L: 0.6096, Vo: 1.241, fonte: "Exemplo 7.1 (p. 95): Rf = 0,88 com V = 5,4 ft/s => Vo ~ 4,07 ft/s para 2 ft" }], vo_nota: "demais comprimentos: ler a Figura 7.8" },
      { id: "p-1-1/8", nome: "Barras paralelas P-1-1/8", abertura: 0.6, doc: DOC_HEC, pagina: "107", tabela: "7.5", vo: [], vo_nota: "informar Vo (Figura 7.8, p. 93)" },
      { id: "p-1-7/8-4", nome: "Barras paralelas P-1-7/8-4", abertura: 0.8, doc: DOC_HEC, pagina: "107", tabela: "7.5", vo: [], vo_nota: "informar Vo (Figura 7.8, p. 93)" },
      { id: "curved-vane", nome: "Aletas curvas", abertura: 0.35, doc: DOC_HEC, pagina: "107", tabela: "7.5", vo: [], vo_nota: "informar Vo (Figura 7.8, p. 93)" },
      { id: "tilt-30", nome: "Barras inclinadas 30 graus", abertura: 0.34, doc: DOC_HEC, pagina: "107", tabela: "7.5", vo: [], vo_nota: "informar Vo (Figura 7.8, p. 93)" }
    ],
    /* coeficientes dos vertedores/orificios */
    coefHidraulicos: {
      cwGrelhaSag: { valor: 0.37, doc: DOC_HEC, pagina: "106", eq: "7.14", nota: "tipico" }, coGrelhaSag: { valor: 0.67, doc: DOC_HEC, pagina: "106", eq: "7.15", nota: "usual" },
      cwGuiaSag: { valor: 0.37, doc: DOC_HEC, pagina: "109", eq: "7.16" }, cwGuiaDeprimidaSag: { valor: 0.29, doc: DOC_HEC, pagina: "110", eq: "7.17" },
      cwBPR: { valor: 1.703, doc: DOC_IPR, pagina: "285", eq: "6.07", nota: "Q/L = 1,703 y^1,5 (SI), y/h <= 1" }, cBPRorificio: { valor: 3.101, doc: DOC_IPR, pagina: "287", eq: "6.08", nota: "Q/L = 3,101 h^1,5 (y'/h)^0,5, y/h >= 2 (c = 0,7)" },
      coOrificio: { valor: 0.6, doc: DOC_HEC, pagina: "204", eq: "10.23", nota: "orificio de borda viva; 0,4 se rasgado" }, cwVertedor: { valor: 0.37, doc: DOC_HEC, pagina: "209", eq: "10.32", nota: "vertedor retangular de soleira delgada sem contracao; faixa 0,27 a 0,38" }
    },
    /* limites e constantes */
    racionalAreaMax: { valor: 80, un: "ha", doc: DOC_HEC, pagina: "25", nota: "HDS-2 recomenda o metodo racional para areas < 200 ac (80 ha)" },
    escoamentoLaminarMax: { valor: 91.44, un: "m", doc: DOC_TR, pagina: "3-3", nota: "300 ft: acima disso o escoamento laminar nao se sustenta (a eq. 3-3 vale para menos de 300 ft)" },
    kSheet: { valor: 5.5, un: "min com L em m, P2 em mm", doc: DOC_HEC, pagina: "27", eq: "4.3" },
    /* escoamento concentrado raso: V = k raiz(S%) m/s (HEC-22 eq. 4.4 p. 27; k da Tabela 4.3 p. 28, em SI). Confere com o TR-55 fig. 3-1 (p. 3-3). */
    kConcentrado: [
      { id: "k-floresta", descricao: "Floresta com folhagem no chao; feno (escoamento sobre o terreno)", k: 0.076, doc: DOC_HEC, pagina: "28", tabela: "4.3" },
      { id: "k-pousio", descricao: "Pousio/plantio minimo; em curva de nivel; mata (sobre o terreno)", k: 0.152, doc: DOC_HEC, pagina: "28", tabela: "4.3" },
      { id: "k-pasto-curto", descricao: "Pasto de grama curta (sobre o terreno)", k: 0.213, doc: DOC_HEC, pagina: "28", tabela: "4.3" },
      { id: "k-cultivo-linha", descricao: "Cultivo em linha reta (sobre o terreno)", k: 0.274, doc: DOC_HEC, pagina: "28", tabela: "4.3" },
      { id: "k-solo-nu", descricao: "Quase sem vegetacao e sem lavoura; leques aluviais", k: 0.305, doc: DOC_HEC, pagina: "28", tabela: "4.3" },
      { id: "k-vala-gramada", descricao: "Vala gramada (escoamento concentrado)", k: 0.457, doc: DOC_HEC, pagina: "28", tabela: "4.3" },
      { id: "k-nao-pav", descricao: "Nao pavimentado (escoamento concentrado)", k: 0.491, doc: DOC_HEC, pagina: "28", tabela: "4.3" },
      { id: "k-pav", descricao: "Area pavimentada (escoamento concentrado); pequenas grotas", k: 0.619, doc: DOC_HEC, pagina: "28", tabela: "4.3" }
    ],
    hidrogramaTriangular: { fatorPico: 484, razaoBase: 8 / 3, tpSobreTc: 2 / 3, doc: DOC_HEC, pagina: "33-34", eq: "4.8 a 4.10", nota: "base = 8/3 do tempo de pico; tp = 2/3 tc. As constantes SI impressas (Ku = 0,0043 e 0,00645) nao reproduzem o proprio Exemplo 4.4 (7,1 m3/s); o programa deduz a constante da conservacao do volume (triangulo): qp = 0,20833 A Q / tp (A km2, Q mm, tp h)." },
    criterioFrequencia: { spreadExemplo: "HEC-22 Tabela 5.1 (p. 38) e so EXEMPLO de frequencia e largura admissivel; o valor da obra e da norma local" },
    pendencias: [
      "Equacao IDF da cidade: informar com a fonte (Atlas Pluviometrico do SGB/CPRM, estudo local ou concessionaria).",
      "Tempo de retorno do projeto: informar (plano diretor de drenagem / norma municipal).",
      "Largura de espalhamento admissivel e lamina maxima no meio-fio: informar (norma municipal; a Tabela 5.1 do HEC-22 e so exemplo).",
      "NBR 10844 e manuais municipais de drenagem (SP, BH, Curitiba) nao foram lidos: nao estao na biblioteca de normas da RA e nao ha copia aberta conferida.",
      "Kirpich e demais formulas empiricas de tempo de concentracao: sem fonte lida; o programa usa o metodo das velocidades (TR-55 cap. 3 e HEC-22 4.2.2.3)."
    ]
  };
  function porId(lista, id) { for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i]; return null; }
  function reducaoBL(local, tipo, longitudinal) {
    var r = null, i;
    for (i = 0; i < DADOS.reducaoBL.length; i++) if (DADOS.reducaoBL[i].local === local && DADOS.reducaoBL[i].tipo === tipo) r = DADOS.reducaoBL[i];
    if (!r) return null;
    if (r.fator != null) return r.fator;
    if (local === "intermediario" && tipo === "combinada") return longitudinal === false ? 0.55 : 0.66;
    return null;
  }
  var Tab = { VERSAO: 1, dados: DADOS, porId: porId, reducaoBL: reducaoBL };
  global.InfDrenTabelas = Tab;
  if (typeof module !== "undefined" && module.exports) module.exports = Tab;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
