/* =====================================================================
 * legalmundados.js — PERFIS DE PREFEITURA PARA O PROJETO LEGAL (só dados, com a fonte de cada um).
 *
 * Um município novo = uma entrada nova em PERFIS: selo (medidas em mm e textos), modalidades, escalas, limite de arquivo e lista de
 * documentos. O motor (js/legalmun.js) não tem nada de Uberlândia escrito nele.
 *
 * DE ONDE VEIO CADA COISA (Uberlândia):
 *   · SELO, PRANCHA MODELO e DOCUMENTOS: Portaria SEPLAN nº 12/2023 com a redação da Portaria SEPLAN nº 13/2026, Diário Oficial do Município
 *     nº 7476, de 11/11/2026, p. 25 a 28 (Anexo I = documentos, Anexo IV = prancha modelo, Anexo V = selo). Texto transcrito do PDF.
 *   · MEDIDAS DO SELO: o Diário não traz cota. As proporções foram medidas na figura do Anexo V e o tamanho na prancha modelo (Anexo IV)
 *     em cima de uma A1: por fora a altura é a de uma A4 (297 mm) e por dentro 180 x 277 mm. `conferir` fica ligado até alguém medir o DWG da prefeitura.
 *   · ESCALAS DO SIMPLIFICADO: as que aparecem escritas na prancha modelo (Anexo IV). As da modalidade completa (planta residencial 1:50, demais 1:100)
 *     vêm do documento do RT, que cita o Código de Obras; os artigos 16-A e 17 da LC 524/2011 na redação de hoje NÃO foram lidos: `conferir`.
 *   · O rodapé da prancha modelo ("O Responsável Técnico assume...") está ilegível na figura publicada: não foi copiado nem adivinhado (campo `nota`).
 * ⚠ Letra repetida ou pulada na lista de documentos (dois "f" no Habite-se, falta "d" na Revalidação) está assim NO DIÁRIO: não "consertar".
 * ===================================================================== */
(function (global) {
  "use strict";

  /* os textos do Anexo I, cada um uma vez (os 29 tipos repetem quase todos): TIPOS aponta para cá pelo índice */
  var TEXTOS = [
    "Matrícula atualizada ou transcrição do imóvel com máximo de 60 (sessenta) dias de expedição, podendo ser simples consulta.",
    "Documentos pessoais do proprietário no caso de pessoa física e CNPJ, o contrato social ou certidão simplificada, documento pessoal do representante legal, ata de constituição e estatuto, no caso de pessoa jurídica e demais instituições.",
    "Procuração simples com reconhecimento de firma ou pública e documentos pessoais do procurador quando for o caso.",
    "Certidão Negativa para fins de Transferência Imobiliária (CND do ITBI) quando a matrícula estiver em nome do proprietário anterior.",
    "ART ou RRT dos responsáveis técnicos pelo projeto e pela execução devidamente pagas e assinadas pelo proprietário e pelo profissional. As anotações de responsabilidade técnica deverão constar obrigatoriamente o nome do proprietário, o endereço da obra, as atividades desenvolvidas (projeto, execução, laudo, etc. ) e o total da área construída objeto da licença. Não serão aceitas vias emitidas para fins de rascunho.",
    "Laudo técnico fotográfico e a respectiva ART ou RRT nos casos aplicáveis.",
    "Projeto arquitetônico em DWG ou IFC e PDF com até 6 (seis) MB de tamanho por arquivo, com a representação gráfica de acordo com a modalidade selecionada, contendo as exigências previstas nos artigos 16-A ou 17, ambos da Lei Complementar nº 524, de 2011 e suas alterações.",
    "Projeto arquitetônico para análise da Diretoria de Acessibilidade e Mobilidade Reduzida nos casos aplicáveis, em DWG/RVT e PDF com até 6 (seis) MB de extensão por arquivo.",
    "Diretriz para posto de gasolina ou estudo técnico, de acordo com o uso.",
    "Termo de responsabilidade do(s) Proprietário(s)",
    "Termo de responsabilidade do (s) responsáveis técnicos (projeto e execução)",
    "Aprovação do PGRCC para obras iguais ou maiores que 250 (duzentos e cinquenta) m².",
    "Anuência do Condomínio ou representante legal no caso de imóvel inserido em loteamento fechado, exceto para lotes externos dispensados do atendimento das restrições urbanísticas próprias do loteamento.",
    "Anuência do responsável pelo Condomínio, e demais proprietários ou representante legal no caso de imóvel inserido em condomínio urbanístico.",
    "Formulário de cálculo do abrigo de resíduos nos casos aplicáveis, conforme a Lei nº 12.650/2017.",
    "Aprovação da CODEMIG nos casos aplicáveis.",
    "Protocolo ou parecer do EIV nos casos aplicáveis, conforme Lei Complementar nº 519/2010.",
    "Projetos complementares nos casos aplicáveis, principalmente os previstos na Lei Complementar nº 523/2011.",
    "Parecer de outros órgãos nos casos aplicáveis (SMC, SMMASU, SMS, SMTT, SMA, DMAE, etc.), bem como a anuência de outros órgãos, especialmente para imóveis localizados em perímetro de interesse de preservação do patrimônio histórico, arqueológico, artístico e cultural de Uberlândia.",
    "Documentos pessoais do proprietário no caso de pessoa física, CNPJ, o contrato social ou certidão simplificada, documento pessoal do representante legal, ata de constituição e estatuto, no caso de pessoa jurídica e demais instituições.",
    "ART ou RRT dos responsáveis técnicos pelo projeto devidamente pagas e assinadas pelos profissionais e pelo proprietário. As anotações de responsabilidade técnica deverão constar obrigatoriamente o nome do proprietário, o endereço da obra, as atividades desenvolvidas; ex. projeto, execução, laudo, etc.; e o total da área construída objeto da licença. Não serão aceitas vias emitidas para fins de rascunho.",
    "Termo de responsabilidade do (s) responsáveis técnicos (projeto)",
    "Parecer de outros órgãos nos casos aplicáveis (SMC, SMMASU, SMS, SMTT, SMA, DMAE, etc.)",
    "Habite-se da área existente, caso não esteja averbada em matrícula",
    "ART ou RRT originais dos responsáveis técnicos pelo projeto devidamente pagas e assinadas pelos profissionais e pelo proprietário. As anotações de responsabilidade técnica deverão constar obrigatoriamente o nome do proprietário, o endereço da obra, as atividades desenvolvidas; ex. projeto, execução, laudo, etc.; e o total da área construída objeto da licença. Não serão aceitas vias emitidas para fins de rascunho.",
    "Projeto arquitetônico para análise da Diretoria de Acessibilidade e Mobilidade Reduzida nos casos aplicáveis, em DWG e PDF com até 6 (seis) MB de extensão por arquivo.",
    "Diretriz para posto de gasolina ou estudo técnico, de acordo com a solicitação.",
    "Termo de responsabilidade do (s) responsáveis técnicos (projeto, vistoria, laudo e execução)",
    "projetos complementares nos casos aplicáveis.",
    "Parecer de outros órgãos nos casos aplicáveis (SMC, SMMASU, SMS, SMTT, SMA, DMAE, etc.).",
    "Habite-se da área existente, caso não esteja averbada na matrícula atualizada.",
    "Laudo técnico circunstanciado fotográfico e a respectiva ART ou RRT, indicando o local e os itens a serem reformados.",
    "Termo de responsabilidade do(s) Proprietário(s).",
    "Termo de responsabilidade do (s) responsáveis técnicos (projeto).",
    "Anuência do Condomínio ou representante legal, nos casos aplicáveis.",
    "ART ou RRT dos responsáveis técnicos pelo projeto e pela execução devidamente pagas e assinadas pelos profissionais e pelo proprietário. As anotações de responsabilidade técnica deverão constar obrigatoriamente o nome do proprietário, o endereço da obra, as atividades desenvolvidas; ex. projeto, execução, laudo, etc. Não serão aceitas vias emitidas para fins de rascunho.",
    "Laudo técnico circunstanciado fotográfico e a respectiva ART ou RRT, nos casos necessários",
    "Projeto arquitetônico em DWG ou IFC e PDF com até 6 (seis) MB de tamanho por arquivo, com a representação gráfica de acordo com a modalidade selecionada, contendo as exigências previstas nos artigos 16-A ou 17, ambos da Lei Complementar nº 524, de 2011 e suas alterações. Deverá constar obrigatoriamente no projeto arquitetônico a área comprovadamente existente e a área a ser ampliada, independente da modalidade de análise escolhida.",
    "Termo de responsabilidade do (s) responsáveis técnicos (projeto, vistoria, laudo e execução).",
    "ART ou RRT dos responsáveis técnicos pelo projeto e pela execução devidamente pagas e assinadas pelos profissionais e pelo proprietário. Não serão aceitas vias emitidas para fins de rascunho.",
    "Laudo técnico circunstanciado fotográfico e a respectiva ART ou RRT, nos casos necessários.",
    "Projeto arquitetônico em DWG ou IFC e PDF com até 6 (seis) MB de tamanho por arquivo, com a representação gráfica de acordo com a modalidade selecionada, contendo as exigências previstas nos artigos 16-A ou 17, ambos da Lei Complementar nº 524, de 2011 e suas alterações. Deverá constar obrigatoriamente no projeto arquitetônico a área comprovadamente existente, se for o caso, e a área objeto de regularização, independente da modalidade de análise escolhida.",
    "aprovação da CODEMIG nos casos aplicáveis.",
    "protocolo de solicitação ou parecer do EIV nos casos aplicáveis.",
    "Alvará de licença de obra objeto da revalidação.",
    "Documentos pessoais do proprietário, e do representante legal, quando for o caso.",
    "Certidão Negativa para fins de Transferência Imobiliária (CND do ITBI) quando a matrícula estiver em nome do proprietário anterior",
    "Declaração para os fins do Capítulo VI – Das Habitações de Interesse Social da Lei Complementar nº 524, de 2011 e suas alterações, atestando: - ser proprietário de um único imóvel; - não possuir outra planta popular liberada para o titular; - ser responsável pela execução da obra, cuja área total não poderá passar de 70 (setenta) m²; - que atenderá todas as exigências legais correlatas.",
    "Comprovante de rendimentos do(s) proprietário(s) ou declaração de rendimentos no caso de autônomos.",
    "Contrato de Comodato com a vigência mínima de 15 anos, conforme inciso II do §2º do art. 32 da Lei Complementar nº 524, de 2011 e suas alterações, nos casos aplicáveis.",
    "Procuração simples com reconhecimento de firma ou pública e documentos pessoais do procurador, quando for o caso.",
    "ART ou RRT dos responsáveis técnicos pela demolição devidamente pagas e assinadas pelo profissional e pelo proprietário. Não serão aceitas vias emitidas para fins de rascunho.",
    "Alvará de licença para fins de demolição.",
    "Alvará de licença do Projeto a ser cancelado.",
    "ART ou RRT do responsável técnico do cálculo estrutural para imóveis maiores que 250 (duzentos e cinquenta) m², devidamente pagas e assinadas pelos profissionais e pelo proprietário. Não serão aceitas vias emitidas para fins de rascunho.",
    "Certificado ou laudo técnico atestando a instalação do elevador de acordo com as normas técnicas correlatas, acompanhado da ART do responsável pela instalação do elevador, nos casos aplicáveis.",
    "Quadro resumo da NBR 12721 nos casos de construções em sistema de condomínio.",
    "AVCB nos casos de uso multifamiliar vertical ou de uso misto.",
    "Alvará de construção conforme o projeto aprovado.",
    "Comprovante de atendimento das mitigadoras do EIV quando for o caso.",
    "Comprovante de atendimento de obras de Infraestrutura quando for o caso.",
    "Projetos complementares ou termos de aprovação nos casos aplicáveis.",
    "Anuência de outros órgãos nos casos aplicáveis.",
    "liberação do Departamento Municipal de Água e Esgoto - DMAE, mediante vistoria prévia agendada pelo requerente junto ao respectivo órgão.",
    "Documentos pessoais do proprietário e representante legal quando houver.",
    "Procuração simples com reconhecimento de firma ou pública e documentos pessoais do procurador, quando for o caso, ou ainda, o termo de inventariante nos casos devidos.",
    "Parecer de outros órgãos nos casos aplicáveis.",
    "Procuração simples com reconhecimento de firma ou pública e documentos pessoais do procurador, ou ainda o termo de inventariante com documentos pessoais do inventariante, quando for o caso.",
    "Habite-se do imóvel.",
    "Contrato da COHAB.",
    "outros documentos comprobatórios e necessários de acordo com a solicitação.",
    "Projeto arquitetônico indicando as alterações necessárias em PDF com até 6 (seis) MB de tamanho de extensão.",
    "Laudo técnico informando as alterações devidamente assinado pelo responsável técnico.",
    "Parecer de outros órgãos de acordo com a alteração apresentada, caso necessário.",
    "Outros documentos pertinentes à análise da SEPLAN de acordo com a alteração apresentada.",
    "Projeto arquitetônico indicando o item em desacordo, em PDF com até 6 (seis) MB de tamanho de extensão.",
    "Laudo técnico fotográfico, demonstrando o item em desacordo, atestando a impossibilidade técnica de adequação à legislação e declarando o atendimento às demais normas técnicas e legislação correlata, devidamente assinado pelo responsável técnico.",
    "Informação do número do protocolo do processo objeto do desarquivamento e a que se destina o desarquivamento.",
    "solicitação de desarquivamento do processo contendo o número do protocolo do processo objeto do desarquivamento e a que se destinam as cópias e autenticações requeridas.",
    "recolhimento e juntada do comprovante de pagamento das taxas devidas."
  ];
  /* [número no Anexo I, nome, [[letra, índice em TEXTOS]...]] */
  var TIPOS = [
    ["I", "Alvará de Licença de obra para construção para todos os usos, incluindo Alvará de Ligeiro", [["a",0],["b",1],["c",2],["d",3],["e",4],["f",5],["g",6],["h",7],["i",8],["j",9],["k",10],["l",11],["m",12],["n",13],["o",14],["p",15],["q",16],["r",17],["s",18]]],
    ["II", "Certidão de Aprovação (sem ART/RRT de execução e sem liberação do Alvará de Licença de Obra)", [["a",0],["b",19],["c",2],["d",3],["e",20],["f",5],["g",6],["h",7],["i",8],["j",9],["k",21],["l",11],["m",12],["n",14],["o",15],["p",16],["q",17],["r",22]]],
    ["III", "Alvará de Licença para reforma com projeto", [["a",0],["b",23],["c",19],["d",2],["e",3],["f",24],["g",5],["h",6],["i",25],["j",26],["k",9],["l",27],["m",11],["n",14],["o",28],["p",12],["q",29]]],
    ["IV", "Alvará de Licença para reforma simples", [["a",0],["b",30],["c",19],["d",2],["e",3],["f",20],["g",31],["h",32],["i",33],["j",34],["k",29]]],
    ["V", "Alvará de Licença para aumento de construção", [["a",0],["b",30],["c",19],["d",2],["e",3],["f",35],["g",36],["h",37],["i",25],["j",26],["k",32],["l",38],["m",11],["n",12],["o",13],["p",14],["r",28],["s",29]]],
    ["VI", "Alvará de Licença para Levantamento Cadastral", [["a",0],["b",30],["c",19],["d",2],["e",3],["f",39],["g",40],["h",41],["i",25],["j",26],["k",32],["l",38],["m",11],["o",14],["p",12],["q",13],["r",42],["s",43],["t",28],["u",29]]],
    ["VII", "Revalidação alvará de Licença de Obra", [["a",0],["b",19],["c",2],["e",44]]],
    ["VIII", "Alvará de licença de obra para Planta Popular", [["a",0],["b",45],["c",2],["d",46],["e",47],["f",48],["g",49]]],
    ["IX", "Alvará de Licença para fins de Demolição", [["a",0],["b",19],["c",50],["d",3],["e",51],["f",18]]],
    ["X", "Certidão de Conclusão de Demolição", [["a",0],["b",19],["c",50],["d",3],["e",52]]],
    ["XI", "Cancelamento de Projeto Aprovado", [["a",0],["b",19],["c",50],["d",3],["e",53]]],
    ["XII", "Desistência de análise de Projeto", [["a",0],["b",19],["c",50],["d",3]]],
    ["XIII", "Habite-se de projeto", [["a",0],["b",19],["c",50],["d",3],["e",54],["f",55],["f",56],["g",57],["h",58],["i",59],["j",60],["k",61],["l",62],["m",63]]],
    ["XIV", "Habite-se de Planta Popular", [["a",0],["b",64],["c",65],["d",3],["d",63]]],
    ["XV", "Certidão de Conclusão de Obra (Para casos de reforma sem aumento)", [["a",0],["b",19],["c",50],["d",3],["e",55],["f",56],["g",57],["h",58],["i",66],["j",63]]],
    ["XVI", "Certidão de Averbação conforme recadastramento de 1983", [["a",0],["b",19],["c",50]]],
    ["XVII", "Certidão de Averbação de área demolida", [["a",0],["b",19],["c",50]]],
    ["XVIII", "Certidão de Averbação conforme Habite-se", [["a",0],["b",19],["c",67],["d",68]]],
    ["XIX", "Certidão de Averbação conforme contratos da Companhia de Habitação de Minas Gerais – Cohab", [["a",0],["b",19],["c",67],["d",69]]],
    ["XX", "Certidão de número para lote vago", [["a",0],["b",19],["c",50]]],
    ["XXI", "Certidão de Exatidão de Número", [["a",0],["b",19],["c",50]]],
    ["XXII", "Certidão de retificação de alvará de licença e de habite-se", [["a",0],["b",19],["c",50]]],
    ["XXIII", "Certidão de confrontação de lotes e medidas", [["a",0],["b",19],["c",50]]],
    ["XXIV", "Certidão de localização de lotes", [["a",0],["b",19],["c",50]]],
    ["XXV", "Outras certidões correlatas às atribuições do órgão municipal de planejamento urbano", [["a",0],["b",19],["c",50],["d",70]]],
    ["XXVI", "Projeto Modificativo para alterações no projeto aprovado", [["a",0],["b",19],["c",2],["d",71],["e",39],["f",72],["g",73],["h",74]]],
    ["XXVII", "Projeto Modificativo com um item em desacordo com a legislação", [["a",0],["b",19],["c",2],["d",75],["e",39],["f",76],["g",73],["h",74]]],
    ["XXVIII", "Solicitação de Desarquivamento de Processos", [["a",0],["b",19],["c",2],["d",77]]],
    ["XXIX", "Solicitação de Cópias e autenticações", [["a",19],["b",50],["c",78],["d",79]]]
  ];

  var UBERLANDIA = {
    id: "uberlandia", nome: "Uberlândia/MG", cidadeSelo: "UBERLÂNDIA-MG", orgao: "Secretaria Municipal de Planejamento Urbano",
    fontes: [
      "Portaria SEPLAN nº 12/2023, com a redação da Portaria SEPLAN nº 13/2026 (Diário Oficial do Município nº 7476, 11/11/2026, p. 25 a 28)",
      "Lei Complementar nº 524/2011 (Código Municipal de Obras), arts. 16-A e 17"
    ],
    conferir: [
      "Tamanho do selo: o Diário não traz cota; medir no DWG da prefeitura (aqui, 180 x 277 mm por dentro e 200 x 297 mm por fora).",
      "Escalas da modalidade completa: ler os arts. 16-A e 17 da LC 524/2011 na redação atual.",
      "Rodapé da prancha modelo: o texto sobre a responsabilidade do RT está ilegível na figura do Diário; copiar do DWG da prefeitura."
    ],
    folha: { formato: "A1", margens: { esquerda: 25, direita: 10, topo: 10, base: 10 } },
    /* o selo em mm, medido de cima para baixo e da esquerda para a direita a partir do canto do quadro interno */
    selo: { w: 180, h: 277, contorno: 10, penaQuadro: 1.0, penaLinha: 0.7,
      yPrefeitura: 57, yDeclaracao: 113.5, yLogo: 143, yTitulo: 169, yAssinaturas: 242, xDeclaracao: 90, xAreas: 124, xData: 97, xEscala: 138.5, yData: 258,
      linhasAssinatura: [189, 207.2, 225.4], xLinhaAssinatura: 89,
      declaracao: ["DECLARAÇÃO:",
        "AS INFORMAÇÕES APRESENTADAS NOS TEXTOS E DESENHO DO PROJETO PRESUMEM-SE VERÍDICAS, SENDO TOTAL RESPONSABILIDADE DOS PROPRIETÁRIOS E RESPONSÁVEIS TÉCNICOS QUE O PROJETO ESTEJA DENTRO DOS PARÂMETROS LEGAIS CORRELATOS À APROVAÇÃO",
        "DECLARO ESTAR CIENTE:",
        "QUE A APROVAÇÃO DESTE PROJETO NÃO SIGNIFICA O RECONHECIMENTO DA PREFEITURA DO DIREITO DE PROPRIEDADE DO TERRENO.",
        "QUE O HABITE-SE SÓ SERÁ FORNECIDO PARA:",
        "–PROJETOS EXECUTADOS SEM MODIFICAÇÕES;",
        "–REDE DE ÁGUAS PLUVIAIS NÃO LIGADA A REDE DE ESGOTO E (VICE-VERSA);",
        "–PLANTIO DE 01 (UMA) ÁRVORE PARA CADA 10,00m (DEZ METROS DE PASSEIO);",
        "–QUE DEVERÁ SER MANTIDA PARA FISCALIZAÇÃO NA OBRA UMA VIA DESTE DOCUMENTO E O RESPECTIVO ALVARÁ DE LICENÇA."],
      rotulos: { prefeitura: "PREFEITURA:", logo: "ESPAÇO DESTINADO A LOGOMARCA", titulo: "TÍTULO:", modalidade: "MODALIDADE:", local: "LOCAL:", lote: "LOTE:", quadra: "QUADRA:", bairro: "BAIRRO:", cidade: "CIDADE:",
        assinaturas: "ASSINATURAS:", proprietario: "PROPRIETÁRIO:", projeto: "PROJETO:", rt: "RT:", areas: "ÁREAS m2:", conteudo: "CONTEÚDO:", data: "DATA:", escala: "ESCALA:", desenho: "DESENHO:", folha: "FOLHA:" } },
    /* os cinco nomes que o selo aceita (Anexo V). `prancha` = o jogo que o motor monta para cada um */
    modalidades: [
      { id: "simplificado", nome: "SIMPLIFICADO", rotulo: "Simplificado", prancha: "simplificado" },
      { id: "ligeiro", nome: "LIGEIRO", rotulo: "Ligeiro", prancha: "simplificado" },
      { id: "completo", nome: "COMPLETO", rotulo: "Completo", prancha: "completo" },
      { id: "pred-facil", nome: "PRED FÁCIL", rotulo: "PRED Fácil", prancha: "completo", conferir: "Conteúdo da prancha do PRED Fácil: conferir na portaria (o Diário de 11/11/2026 não o descreve)." },
      { id: "pred-simples", nome: "PRED SIMPLES", rotulo: "PRED Simples", prancha: "completo", conferir: "Conteúdo da prancha do PRED Simples: conferir na portaria (o Diário de 11/11/2026 não o descreve)." }
    ],
    escalas: { implantacao: 100, locacao: 100, cobertura: 100, corte: 100, fachada: 100, situacao: 1000, planta: 50, plantaOutros: 100 },
    calcada: { largura: null, metrosPorArvore: 10 },
    arquivos: { limiteMB: 6, bytes: 6 * 1024 * 1024, formatos: ["PDF", "DWG ou IFC"], acessibilidade: "Projeto de acessibilidade em arquivo separado (DWG ou RVT, e PDF), até 6 MB cada, quando for o caso.",
      fonte: "Anexo I, item I, letras g e h" },
    documentos: { fonte: "Anexo I da Portaria SEPLAN nº 12/2023, redação da nº 13/2026 (Diário Oficial nº 7476, 11/11/2026, p. 25 a 27)", tipos: TIPOS }
  };

  var LegalMunDados = { VERSAO: 1, PERFIS: { uberlandia: UBERLANDIA }, TEXTOS: TEXTOS };
  global.LegalMunDados = LegalMunDados;
  if (typeof module !== "undefined" && module.exports) module.exports = LegalMunDados;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
