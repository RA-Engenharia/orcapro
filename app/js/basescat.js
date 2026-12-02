/* =====================================================================
 * basescat.js — CATÁLOGO DE BANCOS DE PREÇO (o mapa do mercado)
 *
 * POR QUE ISTO EXISTE (v1.1.203).
 * O Passo 3 do assistente de orçamento só enxergava o que JÁ estava
 * instalado (`Bases.lista()`), então num navegador recém-aberto ele mostrava
 * SINAPI e mais nada — os outros sete bancos que VÊM NO PACOTE ficavam
 * invisíveis até alguém descobrir a tela 🗂 Tabelas. A tela do concorrente
 * mostra o mapa inteiro do mercado agrupado por região; a nossa mostrava um
 * item.
 *
 * ⚠ O CAMINHO ÓBVIO É UMA ARMADILHA. Montar a tabela iterando `Bases.META`
 * (js/bases.js:19) publicaria NOVE bancos fantasma — SBC, EMOP, CPOS, FDE,
 * SEDOP, CEHOP, DEINFRA, DER e CDHU têm rótulo bonito lá dentro e ZERO byte
 * de dado em data/. Rótulo não é fonte. Por isso este catálogo é dirigido
 * por ARQUIVO QUE EXISTE, e o status de cada linha é DERIVADO de fatos
 * conferíveis (`avaliar()`), nunca escrito à mão numa string.
 *
 * ⚠ DUAS PERGUNTAS DIFERENTES QUE VIRAVAM UMA MENTIRA SÓ. "Atualiza
 * sozinho" era falso: SICRO, IOPES, ORSE e GOINFRA se atualizam sozinhos
 * NO SERVIDOR DA RA (cron semanal), mas no computador do cliente nada baixa
 * sozinho além da SINAPI. São dois campos separados de propósito —
 * `coletaServidor` e `atualizacaoCliente` — e nenhuma linha fora da SINAPI
 * pode dizer "sozinho" enquanto o app não tiver esse caminho.
 *
 * ⚠ VERSÃO NEM SEMPRE É DATA. A SEINFRA-CE publica "028.1" (número de
 * tabela, não competência) e é exatamente o "028" que aparece na coluna
 * Versão do concorrente. `cmpVersao` devolve **null** = "não sei comparar",
 * e nenhum caminho de atualização pode concluir "tem versão nova" a partir
 * de null. A comparação `String(srv) <= String(local)` que existe hoje em
 * app.js:690 conclui besteira nesse caso.
 *
 * Lógica pura, sem DOM e sem fetch — roda no Node e é conferida pelo gate
 * contra os arquivos reais de data/ (tools/test-basescat.js).
 * ===================================================================== */
(function (global) {
  "use strict";

  /* Ordem dos grupos na tela — a mesma do mercado (e a do concorrente),
     com a base autoral por último porque ela não é de órgão nenhum. */
  var REGIOES = [
    { id: "nacional", titulo: "Bases Nacionais" },
    { id: "sudeste", titulo: "Bases do Sudeste" },
    { id: "nordeste", titulo: "Bases do Nordeste" },
    { id: "centro-oeste", titulo: "Bases do Centro-oeste" },
    { id: "norte", titulo: "Bases do Norte" },
    { id: "sul", titulo: "Bases do Sul" },
    { id: "autoral", titulo: "Sua base" }
  ];

  /* GRAUS DE ENTREGA — como o dado CHEGA. Derivado, nunca declarado.
     1 AUSENTE  não temos fonte nenhuma (o cliente pode importar a planilha)
     2 PACOTE   vem no app, em data/ — não se atualiza sozinho em lugar nenhum
     3 SERVIDOR o servidor da RA coleta e publica; o app busca de lá quando há rede */
  var AUSENTE = 1, PACOTE = 2, SERVIDOR = 3;

  /* Arquivos de data/ que NÃO são base e nunca podem virar linha da tabela.
     sinapi-sample.json são 30 itens de demonstração que se apresentam como
     SINAPI (sobrescreveria o índice bom); sudecap-BH-2026-01.json é a versão
     anterior e não tem tipoItem em nenhum dos 2.025 itens.

     ⚠ ORÇAMENTO DE CLIENTE NÃO É BASE — e a guarda é por PADRÃO, não por nome.
     Em 12/08/2026 um orçamento de cliente real, com dado pessoal, morava em
     data/ e precisou ser barrado aqui. O arquivo saiu do repositório (foi para
     Documents\RA_Engenharia\Backups), mas a guarda continua fazendo falta:
     numa recuperação alguém pode devolver o arquivo para data/, e ele não pode
     virar linha de catálogo.

     ⚠ SÓ QUE A GUARDA ERA O NOME DO ARQUIVO, E O NOME DO ARQUIVO ERA O NOME DA
     PESSOA. Este arquivo viaja inteiro para os 38 pacotes e para uma URL
     pública — nome de cliente não mora em js/. O padrão abaixo não expõe
     ninguém e ainda protege MAIS: pega qualquer orçamento devolvido a data/,
     não só aquele um. */
  var NUNCA = ["data/sinapi-sample.json", "data/sudecap-BH-2026-01.json"];
  var NUNCA_PADRAO = [/^data\/orcamento[-_]/i];

  /* a pergunta que os consumidores fazem: "posso listar este arquivo?" */
  function ehProibido(caminho) {
    var p = String(caminho == null ? "" : caminho).trim();
    if (!p) return false;
    var i;
    for (i = 0; i < NUNCA.length; i++) if (NUNCA[i] === p) return true;
    for (i = 0; i < NUNCA_PADRAO.length; i++) if (NUNCA_PADRAO[i].test(p)) return true;
    return false;
  }

  /* ------------------------------------------------------------------
   * O CATÁLOGO.
   *
   * Cada entrada declara só FATO SOBRE A FONTE. Nada de status, nada de
   * "ativo", nada de "atualiza sozinho" — isso tudo sai de avaliar().
   *
   *   id            sigla usada como `fonte` no Bases.registrar
   *   nome          como aparece na coluna Base
   *   orgao         nome por extenso (vai no tooltip e no documento)
   *   regiao        id de REGIOES
   *   uf            sigla do estado ("BR" quando é nacional)
   *   localRotulo   o que a coluna Local mostra quando não há eixo
   *   entrega.local caminho em data/ (ou função quando depende de eixo)
   *   entrega.vps   nome do arquivo servido em /bases/<nome> (só quem o VPS serve)
   *   chaveStatus   chave que /api/bases-status usa para este banco
   *   coleta        "cron" | "manual" | "" — como o dado é produzido na RA
   *   versaoPacote  a competência que vem NO PACOTE (nunca a instalada)
   *   itens         contagem MEDIDA no arquivo do pacote (o gate confere)
   *   eixos         variantes reais (região, regime, preço) com o padrão que
   *                 já vale no código de hoje
   *   nota          verdade incômoda que a linha precisa dizer
   * ------------------------------------------------------------------ */
  var CATALOGO = [
    {
      id: "SINAPI", nome: "SINAPI", orgao: "Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil — CAIXA/IBGE",
      regiao: "nacional", uf: "BR", localRotulo: "Todos os estados",
      entrega: { local: "data/sinapi-<UF>-<COMP>.json", manifesto: "data/estados.json" },
      chaveStatus: "sinapi", coleta: "manual",
      versaoPacote: "2026-06", itens: 413910, pesoMb: 3.13,
      /* o eixo de LOCAL da SINAPI não é declarado aqui: sai de estados.json
         em runtime, porque o pacote do cliente varia (empacotar-cliente.ps1
         aceita -Estados SEDE, TODOS ou uma lista) — cravar 27 no código faria
         a tela prometer estado que não veio no ZIP daquele cliente */
      eixos: [{ id: "uf", rotulo: "Local", de: "estados", padrao: "" }],
      principal: true,
      /* ⚠ SEM eixo de regime porque só distribuímos UM regime, não porque o
         rótulo esteja errado — isso foi corrigido na v1.1.204: os 324.702
         itens agora declaram desonerado:false, que é o que as abas CSD/ISD
         dizem de si mesmas ("ENCARGOS SOCIAIS SEM DESONERAÇÃO"). O gerador já
         produz o desonerado (--regime desonerada, abas CCD/ICD); ligar o eixo
         aqui depende de decidir como entregar mais ~88 MB ao cliente. */
      nota: "Vem no app o regime NÃO DESONERADO (abas CSD/ISD da CAIXA). O desonerado (CCD/ICD) o gerador já sabe produzir, mas ainda não é distribuído."
    },
    {
      /* ⚠ POR QUE A DESONERADA E UMA LINHA SEPARADA, e nao um eixo de regime
         na linha do SINAPI: trocar o regime pelo eixo exigiria ensinar o
         `trocarBaseSinapi` a montar outro nome de arquivo — e ele e o caminho
         de BOOT do app, onde errar nao deixa a tela feia, deixa o app sem
         abrir. Como base do multi-base, ela entra pelo mesmo `Bases.instalar`
         que SETOP e ORSE usam, com zero risco no boot, e o filtro de regime da
         busca passa a ter os dois lados de verdade: Onerada devolve a SINAPI
         principal, Desonerada devolve esta.
         ⚠ E NAO VEM NO PACOTE — seriam +79 MB no ZIP do cliente. Fica so no
         servidor; o app baixa 3 MB da UF que a pessoa escolher. Por isso
         `entrega` tem `vps` e NAO tem `local`. */
      id: "SINAPI_DES", nome: "SINAPI desonerada", orgao: "SINAPI — encargos sociais COM desoneração (abas CCD/ICD da Referência da CAIXA)",
      regiao: "nacional", uf: "BR", localRotulo: "",
      /* ⚠ <COMP> E NÃO UM MÊS ESCRITO AQUI. Até 01/10/2026 o nome era
         `sinapi-<UF>-2026-06-desonerada.json`: o servidor anunciava 08/2026, o
         botão concluía "tem versão nova", baixava DE NOVO o arquivo de junho
         e a linha seguia em 06/2026 — para sempre, sem erro nenhum. O mês sai
         agora do que o servidor anuncia para ESTA base (`sinapiDes`, a
         desonerada que existe de fato lá, que pode estar atrás da onerada); sem
         resposta do servidor, cai no `versaoPacote`, que é o arquivo que
         sempre existiu. */
      entrega: { vps: "sinapi-<UF>-<COMP>-desonerada.json" },
      chaveStatus: "sinapiDes", coleta: "diario",
      versaoPacote: "2026-06", itens: 413910, pesoMb: 3.12,
      /* as UFs saem do servidor, como no SICRO. Sem resposta, nao ha opcao —
         e a linha, sem `local`, nem se oferece para instalar.
         ⚠ COMPETÊNCIA (13/10/2026): o edital fixa o mês. "" = a mais recente
         (a varredura diária atualiza); um AAAA-MM = competência FIXADA, que
         instala pelo Bases.instalarCompetencia (disco, servidor, espelho) e
         que a varredura NÃO troca (Atualizacao.planoExtras). As opções saem
         do que as fontes dizem ter (competenciasConhecidas) — nunca de uma
         lista de meses imaginada. */
      eixos: [{ id: "uf", rotulo: "Local", de: "sinapiDesUfs", padrao: "MG", opcoes: [] },
              { id: "competencia", rotulo: "Competência", de: "sinapiDesComps", padrao: "", opcoes: [] }],
      nota: "O par desonerado da SINAPI. Em Minas, 7.740 dos 12.815 preços diferem do regime não desonerado (−2,4% em média). Baixa do servidor: 3 MB do estado escolhido. O detalhamento (composição → insumos) deste regime é um arquivo à parte, um por estado. Onde ele não estiver disponível, o app avisa — nunca abre o desdobramento do outro regime."
    },
    {
      id: "SICRO", nome: "SICRO", orgao: "Sistema de Custos Referenciais de Obras — DNIT",
      regiao: "nacional", uf: "BR", localRotulo: "",
      entrega: { local: "data/sicro-<UF>-current.json", vps: "sicro-<UF>-current.json" },
      chaveStatus: "sicro", coleta: "cron",
      versaoPacote: "2026-04", itens: 6618, pesoMb: 1.44,
      /* as UFs coletadas saem do servidor em runtime (ctx.sicroUfs). Sem
         resposta do servidor, vale o que veio no pacote — hoje só o ES.
         Desenhar 27 opções antes de coletar 27 seria criar 26 opções mortas. */
      eixos: [{ id: "uf", rotulo: "Local", de: "sicroUfs", padrao: "ES", opcoes: [{ v: "ES", r: "Espírito Santo" }] },
              /* competência com histórico (`sicro-UF-AAAA-MM.json`): ver a nota da SINAPI desonerada */
              { id: "competencia", rotulo: "Competência", de: "sicroComps", padrao: "", opcoes: [] }],
      nota: "Publicação trimestral do DNIT (jan/abr/jul/out)."
    },
    /* ---------------- Sudeste ---------------- */
    {
      id: "SETOP", nome: "SETOP", orgao: "Secretaria de Estado de Transportes e Obras Públicas de Minas Gerais",
      regiao: "sudeste", uf: "MG", localRotulo: "Minas Gerais",
      entrega: { local: { desonerada: "data/setop-MG-current.json", onerada: "data/setop-MG-onerada-current.json" } },
      coleta: "manual", versaoPacote: "2023-08", itens: 3977, pesoMb: 1.37,
      /* as 6 chaves são as do precos{} REAL do arquivo, sem acento e
         abreviadas: é a chave crua que Bases.carregarInclusa usa para
         escolher o preço. Rótulo bonito na tela, chave crua no lookup —
         mandar o rótulo faria o preço voltar como o do padrão, em silêncio. */
      eixos: [
        {
          id: "regiao", rotulo: "Local", padrao: "Triangulo", opcoes: [
            { v: "Triangulo", r: "MG · Triângulo/Alto Paranaíba" },
            { v: "Central", r: "MG · Central" },
            { v: "Norte", r: "MG · Norte" },
            { v: "Sul", r: "MG · Sul" },
            { v: "Leste", r: "MG · Leste" },
            { v: "Jequitinhonha", r: "MG · Jequitinhonha/Mucuri" }
          ]
        },
        /* padrão 'desonerada' espelha App.carregarSetop (app.js:2175), que
           escolhe o arquivo sem sufixo quando o select vem vazio */
        { id: "regime", rotulo: "Regime", padrao: "desonerada", tipo: "arquivo", opcoes: [{ v: "desonerada", r: "Desonerada" }, { v: "onerada", r: "Onerada" }] }
      ],
      nota: "Congelada em 08/2023: de 2024 em diante o portal de MG passou a exigir login no SICOR e o coletor não tem credencial."
    },
    {
      id: "SUDECAP", nome: "SUDECAP", orgao: "Superintendência de Desenvolvimento da Capital — Prefeitura de Belo Horizonte",
      regiao: "sudeste", uf: "MG", localRotulo: "Belo Horizonte (MG)",
      /* ⚠ o pacote grava uf:"BH", que é MUNICÍPIO. Aqui a UF é MG de
         propósito: qualquer agrupamento por estado feito sobre pacote.uf
         jogaria a SUDECAP para fora do mapa do Brasil. */
      entrega: { local: "data/sudecap-BH-current.json" },
      coleta: "manual", versaoPacote: "2026-04", itens: 3590, pesoMb: 0.63,
      eixos: [],
      nota: "Competência híbrida declarada pelo próprio órgão: construção 01/26 com insumos 04/26."
    },
    {
      /* SIURB (10/11/2026): a Tabela de Custos Unitários da Prefeitura de São Paulo, referência do regulamento sp-capital-62100 (CPLPRO).
         Gerada por tools/converter-siurb.js a partir das planilhas oficiais (página e URLs no próprio arquivo). Um arquivo por regime,
         como a SETOP; EDIFICAÇÕES e INFRAESTRUTURA são bases separadas (o mesmo código não é o mesmo serviço). */
      id: "SIURB", nome: "SIURB Edificações", orgao: "Secretaria Municipal de Infraestrutura Urbana e Obras — Prefeitura de São Paulo",
      regiao: "sudeste", uf: "SP", localRotulo: "São Paulo (capital)",
      entrega: { local: { desonerada: "data/siurb-SP-current.json", onerada: "data/siurb-SP-onerada-current.json" },
                 vps: { desonerada: "siurb-SP-current.json", onerada: "siurb-SP-onerada-current.json" } },
      chaveStatus: "siurb", coleta: "robo", versaoPacote: "2026-07", itens: 2630, pesoMb: 0.43,
      eixos: [{ id: "regime", rotulo: "Regime", padrao: "desonerada", tipo: "arquivo", opcoes: [{ v: "desonerada", r: "Desonerada" }, { v: "onerada", r: "Onerada" }] }],
      nota: "Data-base julho/2026 (publicada em 16/09/2026). Custo direto da tabela; a SIURB publica o BDI à parte."
    },
    {
      id: "SIURB_INFRA", nome: "SIURB Infraestrutura Urbana", orgao: "Secretaria Municipal de Infraestrutura Urbana e Obras — Prefeitura de São Paulo",
      regiao: "sudeste", uf: "SP", localRotulo: "São Paulo (capital)",
      entrega: { local: { desonerada: "data/siurb-SP-infra-current.json", onerada: "data/siurb-SP-infra-onerada-current.json" },
                 vps: { desonerada: "siurb-SP-infra-current.json", onerada: "siurb-SP-infra-onerada-current.json" } },
      chaveStatus: "siurbInfra", coleta: "robo", versaoPacote: "2026-07", itens: 864, pesoMb: 0.16,
      eixos: [{ id: "regime", rotulo: "Regime", padrao: "desonerada", tipo: "arquivo", opcoes: [{ v: "desonerada", r: "Desonerada" }, { v: "onerada", r: "Onerada" }] }],
      nota: "Tabela de infraestrutura urbana (vias, drenagem, obras de arte), data-base julho/2026. Os códigos desta tabela NÃO são os da SIURB Edificações."
    },
    /* CPOS/CDHU-SP (10/11/2026, leva I): estava AUSENTE ("bloqueada") porque o acesso por robô foi barrado; com navegador de verdade a
       página da CDHU (Transparência > Tabela de Composição de Serviços) é PÚBLICA e baixa o .xls sem login. Convertida por
       tools/converter-cpos.js: o preço oficial vem COM BDI 20,81% (título da planilha) e o OrçaPRO guarda custo direto, então o
       conversor divide pelo BDI declarado. A planilha não diz se os encargos são desonerados ou onerados: regime NÃO declarado. */
    {
      id: "CPOS", nome: "CPOS / CDHU", orgao: "Companhia de Desenvolvimento Habitacional e Urbano do Estado de São Paulo (CDHU/CPOS)",
      regiao: "sudeste", uf: "SP", localRotulo: "São Paulo (estado)",
      entrega: { local: "data/cpos-SP-current.json", vps: "cpos-SP-current.json" },
      chaveStatus: "cpos", coleta: "robo", versaoPacote: "2026-08", itens: 2313, pesoMb: 0.37, eixos: [],
      nota: "Tabela de Composição Sintética de Serviços PADRÃO, data-base agosto/2026. O preço oficial traz BDI de 20,81%; o OrçaPRO guarda o custo direto (preço oficial dividido pelo BDI). A planilha não informa se os encargos são desonerados ou onerados. Serviços ESPECIAIS (sem preço na planilha) e a composição analítica (só coeficientes) não estão incluídos."
    },
    /* SCO-Rio (10/11/2026, leva I): Catálogo de Itens de Serviço da Prefeitura do Rio (pesquisa FGV), publicado todo mês pela Controladoria
       (CGM-Rio) em Excel, sem login. Convertido por tools/converter-sco.js. Os códigos do desonerado e do onerado NÃO são os mesmos
       (o grupo de nível 1 muda de número: D "AD 04.05.0050" = O "AD 05.05.0050"), então cada regime é lido com os códigos dele. */
    {
      id: "SCO", nome: "SCO-Rio", orgao: "Sistema de Custos para Obras e Serviços de Engenharia — Prefeitura do Rio de Janeiro (CGM-Rio / FGV)",
      regiao: "sudeste", uf: "RJ", localRotulo: "Rio de Janeiro (capital)",
      entrega: { local: { desonerada: "data/sco-RJ-current.json", onerada: "data/sco-RJ-onerada-current.json" },
                 vps: { desonerada: "sco-RJ-current.json", onerada: "sco-RJ-onerada-current.json" } },
      chaveStatus: "sco", coleta: "robo", versaoPacote: "2026-09", itens: 4863, pesoMb: 1.45,
      eixos: [{ id: "regime", rotulo: "Regime", padrao: "desonerada", tipo: "arquivo", opcoes: [{ v: "desonerada", r: "Desonerada" }, { v: "onerada", r: "Onerada" }] }],
      nota: "Catálogo de Itens de Serviço, referência setembro/2026 (a tabela é mensal). Custo direto, sem BDI. ATENÇÃO: o mesmo serviço tem código diferente no desonerado e no onerado (ex.: AD 04.05.0050 × AD 05.05.0050); não troque de regime pelo código. A composição analítica não está incluída."
    },
    {
      /* nome de exibição: o IOPES foi extinto (LC 926/2019) e a tabela é do
         DER-ES; "antigo IOPES" fica para quem procura pelo nome de mercado.
         O id NÃO muda (ver Bases.META.IOPES) */
      id: "IOPES", nome: "DER-ES Edificações (antigo IOPES)", orgao: "Departamento de Edificações e de Rodovias do Espírito Santo — DER-ES (sucessor do IOPES, LC 926/2019)",
      regiao: "sudeste", uf: "ES", localRotulo: "Espírito Santo",
      entrega: { local: "data/iopes-ES-current.json", vps: "iopes-ES-current.json" },
      chaveStatus: "iopes", coleta: "cron", versaoPacote: "2026-05", itens: 1363, pesoMb: 0.37, eixos: []
    },
    /* ---------------- Nordeste ---------------- */
    {
      id: "ORSE", nome: "ORSE", orgao: "Orçamento de Obras de Sergipe — CEHOP",
      regiao: "nordeste", uf: "SE", localRotulo: "Sergipe",
      entrega: { local: "data/orse-SE-current.json", vps: "orse-SE-current.json" },
      chaveStatus: "orse", coleta: "cron", versaoPacote: "2026-05", itens: 16944, pesoMb: 4.0, eixos: []
    },
    {
      id: "SEINFRA", nome: "SEINFRA", orgao: "Secretaria da Infraestrutura do Estado do Ceará",
      regiao: "nordeste", uf: "CE", localRotulo: "Ceará",
      entrega: { local: "data/seinfra-CE-current.json" },
      coleta: "manual", versaoPacote: "028.1", itens: 15389, pesoMb: 2.58, eixos: [],
      nota: "A SEINFRA numera tabela em vez de datar competência — \"028.1\" é o número oficial, não uma data."
    },
    /* CAERN-RN (02/12/2026): Banco de Preços de Serviços de Engenharia, publicado por semestre em PDF na página pública da companhia. Só as
       séries PRÓPRIAS (códigos de 7 dígitos); a SINAPI repetida no PDF fica de fora. tools/converter-caern.py confere cada preço na CPU. */
    {
      id: "CAERN", nome: "CAERN", orgao: "Companhia de Águas e Esgotos do Rio Grande do Norte",
      regiao: "nordeste", uf: "RN", localRotulo: "Rio Grande do Norte",
      entrega: { local: { desonerada: "data/caern-RN-current.json", onerada: "data/caern-RN-onerada-current.json" },
                 vps: { desonerada: "caern-RN-current.json", onerada: "caern-RN-onerada-current.json" } },
      coleta: "manual", versaoPacote: "2026-07", itens: 697, pesoMb: 0.17,
      eixos: [{ id: "regime", rotulo: "Regime", padrao: "onerada", tipo: "arquivo", opcoes: [{ v: "onerada", r: "Sem desoneração" }, { v: "desonerada", r: "Desonerada" }] }],
      nota: "Banco de Preços de julho/2026 (sem BDI), séries próprias da CAERN. O órgão só publica PDF, por semestre; o OrçaPRO converte e confere cada preço na composição publicada."
    },
    /* ---------------- Centro-oeste ---------------- */
    {
      id: "AGETOP", nome: "AGETOP Rodoviária", orgao: "Agência Goiana de Infraestrutura e Transportes — GOINFRA",
      regiao: "centro-oeste", uf: "GO", localRotulo: "Goiás",
      entrega: {
        local: { onerada: "data/goinfra-GO-onerada-current.json", desonerada: "data/goinfra-GO-current.json" },
        vps: { onerada: "goinfra-GO-onerada-current.json", desonerada: "goinfra-GO-current.json" },
        rotaVps: "/goinfra/"
      },
      chaveStatus: "goinfra", coleta: "cron", versaoPacote: "2026-04", itens: 567, pesoMb: 0.14,
      eixos: [
        /* ⚠ padrão 'onerada' — é o que App.carregarGoinfra usa hoje
           (app.js:2189: "padrão: SEM desoneração (o que o cliente usa)").
           Inverter aqui mudaria o preço por omissão, sem ninguém pedir. */
        { id: "regime", rotulo: "Regime", padrao: "onerada", tipo: "arquivo", opcoes: [{ v: "onerada", r: "Onerada" }, { v: "desonerada", r: "Desonerada" }] },
        { id: "preco", rotulo: "Preço", padrao: "direto", opcoes: [{ v: "direto", r: "Custo direto" }, { v: "comBDI", r: "Com BDI oficial" }] }
      ],
      nota: "Só a tabela rodoviária (terraplenagem, pavimentação e OAE). No detalhamento, os coeficientes são da EQUIPE POR HORA e o preço é por unidade de serviço — a soma dos insumos não fecha com o preço porque falta o divisor: a produção horária da equipe, que ainda não é coletada."
    },
    /* AGESUL-MS (10/11/2026, leva G1): Boletim de Preços sem BDI (SINAPI/AGESUL) de junho/2026, só PDF no portal; convertido por
       tools/converter-bases-pdf.py (posição de cada palavra, material + mão de obra = total conferido linha a linha). Muitas linhas são
       itens SINAPI recodificados pela AGESUL: só trazem o total (sem parcelas). */
    {
      id: "AGESUL", nome: "AGESUL", orgao: "Agência Estadual de Gestão de Empreendimentos — Mato Grosso do Sul",
      regiao: "centro-oeste", uf: "MS", localRotulo: "Mato Grosso do Sul",
      entrega: { local: { desonerada: "data/agesul-MS-current.json", onerada: "data/agesul-MS-onerada-current.json" },
                 vps: { desonerada: "agesul-MS-current.json", onerada: "agesul-MS-onerada-current.json" } },
      chaveStatus: "agesul", coleta: "robo", versaoPacote: "2026-06", itens: 1564, pesoMb: 0.4,
      eixos: [{ id: "regime", rotulo: "Regime", padrao: "desonerada", tipo: "arquivo", opcoes: [{ v: "desonerada", r: "Desonerada" }, { v: "onerada", r: "Onerada" }] }],
      nota: "Boletim de Preços sem BDI de junho/2026 (publicado em 14/09/2026). O órgão só publica em PDF; o OrçaPRO converte o PDF e confere a soma de cada linha. Itens recodificados da SINAPI trazem só o total."
    },
    /* ---------------- Norte ---------------- */
    /* SEDOP-PA (10/11/2026, leva G1): a SEDOP virou SEOP (Secretaria de Obras Públicas do Pará); o id continua SEDOP, que é o que o
       mercado e o Bases.META já usam. Planilha Padrão de março/2026 (sem BDI), só SEM desoneração, só PDF. */
    {
      id: "SEDOP", nome: "SEDOP / SEOP-PA", orgao: "Secretaria de Estado de Obras Públicas do Pará (antiga SEDOP)",
      regiao: "norte", uf: "PA", localRotulo: "Pará",
      entrega: { local: "data/sedop-PA-onerada-current.json", vps: "sedop-PA-onerada-current.json" },
      chaveStatus: "sedop", coleta: "robo", versaoPacote: "2026-03", itens: 1361, pesoMb: 0.18, eixos: [],
      nota: "Planilha Padrão de março/2026 (sem BDI), SÓ sem desoneração (o órgão não publica a desonerada). A SEDOP passou a se chamar SEOP; o código dos itens é o da planilha oficial. O órgão só publica PDF; o OrçaPRO converte e confere."
    },
    /* ---------------- Sul ---------------- */
    /* DER-PR (10/11/2026, leva G1): Referencial de Custos de agosto/2026, "Custo Referencial de Serviços (sem Bonificação)". PDF no portal.
       O custo unitário NÃO inclui transporte (a tabela marca "A acrescer" em parte dos serviços). */
    {
      id: "DERPR", nome: "DER-PR", orgao: "Departamento de Estradas de Rodagem do Paraná",
      regiao: "sul", uf: "PR", localRotulo: "Paraná",
      entrega: { local: { desonerada: "data/derpr-PR-current.json", onerada: "data/derpr-PR-onerada-current.json" },
                 vps: { desonerada: "derpr-PR-current.json", onerada: "derpr-PR-onerada-current.json" } },
      chaveStatus: "derpr", coleta: "robo", versaoPacote: "2026-08", itens: 697, pesoMb: 0.11,
      eixos: [{ id: "regime", rotulo: "Regime", padrao: "desonerada", tipo: "arquivo", opcoes: [{ v: "desonerada", r: "Desonerada" }, { v: "onerada", r: "Onerada" }] }],
      nota: "Referencial de Custos de agosto/2026, tabela de obras rodoviárias (data-base 31/08/2026). Em parte dos serviços o transporte vem \"a acrescer\" e não está no custo unitário. O órgão só publica PDF; o OrçaPRO converte e confere a soma de cada linha."
    },
    /* ---------------- autoral ---------------- */
    {
      id: "PROPRIA", nome: "Suas composições", orgao: "Base autoral da sua empresa",
      regiao: "autoral", uf: "BR", localRotulo: "Vale em qualquer estado",
      entrega: { autoral: true }, coleta: "", versaoPacote: "", itens: 0, eixos: [],
      nota: "Nasce vazia e cresce com o que você cria. Não vem de órgão nenhum e nunca é desativada pela troca de estado."
    }
  ];

  /* ------------------------------------------------------------------
   * OS QUE O MERCADO TEM E NÓS AINDA NÃO DISTRIBUÍMOS.
   *
   * Ficam numa lista SEPARADA, e não no catálogo, por uma razão de
   * segurança e não de organização: entrada sem `entrega` nenhuma não pode
   * ganhar checkbox, não pode ganhar `data-base` e não tem por onde vazar
   * para a denylist de um orçamento nem para a capa de um laudo. Estar em
   * outro array torna isso estrutural em vez de depender de um `if`.
   *
   * A tela mostra estes atrás de um toggle, com o caminho honesto: importar
   * a planilha oficial do órgão em 🗂 Tabelas.
   * ------------------------------------------------------------------ */
  var AUSENTES = [
    { id: "SBC", nome: "SBC", orgao: "Sistema Brasileiro de Custos", regiao: "nacional", uf: "BR" },
    { id: "FDE", nome: "FDE", orgao: "Fundação para o Desenvolvimento da Educação — SP", regiao: "sudeste", uf: "SP" },
    { id: "EMOP", nome: "EMOP", orgao: "Empresa de Obras Públicas do Estado do Rio de Janeiro", regiao: "sudeste", uf: "RJ" },
    { id: "CAEMA", nome: "CAEMA", orgao: "Companhia de Saneamento Ambiental do Maranhão", regiao: "nordeste", uf: "MA" },
    { id: "EMBASA", nome: "EMBASA", orgao: "Empresa Baiana de Águas e Saneamento", regiao: "nordeste", uf: "BA" },
    { id: "COMPESA", nome: "COMPESA", orgao: "Companhia Pernambucana de Saneamento", regiao: "nordeste", uf: "PE" },
    { id: "AGETOP_CIVIL", nome: "AGETOP Civil", orgao: "GOINFRA — tabela de edificações", regiao: "centro-oeste", uf: "GO" }
  ];

  /* ------------------------------------------------------------------
   * FONTES POR ASSINATURA (10/11/2026, leva K) — `entrega: { assinatura: true }`.
   *
   * São tabelas que o órgão só vende/cede mediante assinatura. A RA NÃO as
   * distribui: sem licença de redistribuição, comprar uma e entregar a todos
   * seria cópia indevida. Cada EMPRESA contrata no site do órgão e importa o
   * arquivo DELA (js/basesassinatura.js); ele fica só na conta dela.
   *
   * ⚠ Array SEPARADO de CATALOGO de propósito (mesma razão de AUSENTES): entrada
   * daqui não tem `local`/`vps`, então nenhum consumidor do catálogo (instalar,
   * atualização automática, Passo 3, licitação) consegue tentar baixá-la. FDE e
   * EMOP continuam também em AUSENTES: para o Passo 3 do assistente seguem
   * "não distribuídos"; a porta nova é a tela ⚙ Tabelas.
   *
   * Preço informado: SÓ o que está em docs/BASES-NOVAS-DEPLOY.md §7, com a data
   * em que foi visto (precoVistoEm). Preço de órgão muda — quem decide é o site.
   * `preset`: leiaute documentado da planilha. Nenhum foi confirmado em arquivo
   * real; por isso `documentado:false` e a importação pede confirmação das
   * colunas (o mapeamento confirmado vira preset da empresa).
   * ------------------------------------------------------------------ */
  var ASSINATURAS = [
    {
      id: "FDE", nome: "FDE", orgao: "Fundação para o Desenvolvimento da Educação — SP", regiao: "sudeste", uf: "SP",
      entrega: { assinatura: true },
      assinatura: {
        url: "https://produtostecnicos.fde.sp.gov.br/Login.aspx",
        pede: "Assinatura da Listagem de Preços e Insumos na plataforma Produtos Técnicos. Cadastro de pessoa jurídica (CNPJ e senha) ou pessoa física com conta gov.br. Contato do órgão: no próprio site.",
        precos: [], precoVistoEm: "10/11/2026",
        precoNota: "A página de entrada não informa preço; consulte no site depois do cadastro.",
        preset: { documentado: false, obs: "Leiaute da Listagem de Preços da FDE não confirmado em arquivo real: confirme as colunas na prévia." }
      }
    },
    {
      id: "SBC", nome: "SBC", orgao: "Informativo SBC — Sistema Brasileiro de Custos", regiao: "nacional", uf: "BR",
      entrega: { assinatura: true },
      assinatura: {
        url: "https://www.informativosbc.com.br/",
        pede: "Assinatura no site do Informativo SBC (empresa privada). A RA não tem licença para distribuir a tabela.",
        precos: [{ produto: "Assinatura da base", valores: "R$ 122,60 (trimestral) · R$ 191,50 (semestral) · R$ 306,50 (anual)" }],
        precoVistoEm: "02/12/2026",
        precoNota: "Valores cheios da página em 02/12/2026, que anunciava 10% de desconto de fim de ano. Confirme no site.",
        preset: { documentado: false, obs: "Leiaute do arquivo da SBC não confirmado em arquivo real: confirme as colunas na prévia." }
      }
    },
    {
      id: "EMOP", nome: "EMOP", orgao: "Empresa de Obras Públicas do Estado do Rio de Janeiro", regiao: "sudeste", uf: "RJ",
      entrega: { assinatura: true },
      assinatura: {
        url: "https://www.rj.gov.br/emop/catalogos-emop",
        pede: "Compra à vista por guia de recolhimento, por produto: a EMOP tem exclusividade de expedir os Boletins mensais de custos e os catálogos; o arquivo digital para programas é vendido pelo órgão.",
        precos: [
          { produto: "Boletim Mensal de Custos", valores: "R$ 47,03 (avulso) · R$ 268,73 (semestral) · R$ 537,46 (anual)" },
          { produto: "Catálogo de Referência", valores: "R$ 295,60 · R$ 335,91 · R$ 604,64" },
          { produto: "Catálogo de Composição e Serviços", valores: "R$ 429,97 · R$ 470,28 · R$ 671,83" },
          { produto: "Catálogo de Materiais", valores: "R$ 100,77 · R$ 134,37 · R$ 201,55" }
        ],
        precoVistoEm: "10/11/2026",
        precoNota: "Valores na ordem avulso, semestral, anual, como a página listava em 10/11/2026.",
        preset: { documentado: false, obs: "Leiaute do boletim/catálogo da EMOP não confirmado em arquivo real: confirme as colunas na prévia." }
      }
    }
  ];

  function up(s) { return String(s == null ? "" : s).trim().toUpperCase(); }

  /* ------------------------------------------------------------------
   * BASES COM HISTÓRICO — um arquivo por UF × competência (licitação).
   *
   * POR QUE ISTO EXISTE (13/10/2026). O edital fixa fonte, UF, competência e
   * regime ("SINAPI-MG 06/2026 desonerado", "SICRO-PA 04/2026"); usar outra
   * tabela muda o preço e pode desclassificar. A desonerada só instalava o mês
   * que o servidor anunciava, e o SICRO era um `current` sobrescrito: não havia
   * como pedir o mês do edital. Aqui mora a REGRA (nomes e ordem das fontes); o
   * download fica em js/bases.js (instalarCompetencia).
   *
   * `atual` = o arquivo "current" (SICRO), tentado POR ÚLTIMO e aceito só se o
   * "mes" de dentro dele for o pedido — o VPS ainda guarda o SICRO só assim, e
   * quando o trimestre pedido é o atual, ele É o arquivo certo.
   * ------------------------------------------------------------------ */
  var HISTORICO = {
    SINAPI_DES: { arquivo: "sinapi-<UF>-<COMP>-desonerada.json", regime: "desonerado" },
    SICRO: { arquivo: "sicro-<UF>-<COMP>.json", atual: "sicro-<UF>-current.json", regime: "" },
    /* (07/11/2026) bases estaduais/municipais exigidas por edital (Muriaé/MG
       pediu SETOP 04/2026, SUDECAP 07/2026 e ORSE 07/2026). O servidor da RA
       guarda um arquivo por competência e anuncia o que tem em
       /bases/bases-historico.json (tools/indice-historico-bases.js).
       `arquivos` = nome POR REGIME (SETOP e SUDECAP publicam os dois);
       `padrao` = o regime quando o pedido não diz (o mesmo do current).
       ⚠ SUDECAP é de praça: o arquivo grava uf "BH" (não "MG"). */
    SETOP: { arquivos: { desonerado: "setop-<UF>-<COMP>.json", onerado: "setop-<UF>-<COMP>-onerada.json" },
             atuais: { desonerado: "setop-<UF>-current.json", onerado: "setop-<UF>-onerada-current.json" }, padrao: "desonerado", regime: "", uf: "MG" },
    SUDECAP: { arquivos: { desonerado: "sudecap-<UF>-<COMP>.json", onerado: "sudecap-<UF>-<COMP>-onerada.json" }, padrao: "desonerado", regime: "", uf: "BH" },
    ORSE: { arquivo: "orse-<UF>-<COMP>.json", atual: "orse-<UF>-current.json", regime: "", uf: "SE" },
    /* (16/11/2026) histórico de 18 meses das demais bases com coletor (tools/coletar-historico-*.js, índice em
       /bases/bases-historico.json). IOPES = DER-ES Edificações (só não desonerada, 1 arquivo por mês);
       AGESUL = PDF semestral convertido (desonerada sem sufixo, onerada "-onerada").
       ⚠ SINAPI onerada NÃO entra aqui de propósito: tem fluxo próprio (App.trocarBaseSinapi + ctx.compsOnerada, os
       arquivos sinapi-<UF>-<COMP>.json[.gz]) e entrar em HISTORICO trocaria o caminho dela. O índice do servidor
       a lista (id "SINAPI") para quem quiser ler as competências existentes. SINAPI_DES e SICRO já estão acima. */
    IOPES: { arquivo: "iopes-<UF>-<COMP>.json", atual: "iopes-<UF>-current.json", regime: "", uf: "ES" },
    AGESUL: { arquivos: { desonerado: "agesul-<UF>-<COMP>.json", onerado: "agesul-<UF>-<COMP>-onerada.json" },
              atuais: { desonerado: "agesul-<UF>-current.json", onerado: "agesul-<UF>-onerada-current.json" }, padrao: "desonerado", regime: "", uf: "MS" }
  };
  /* nome do arquivo de UM mês, pelo regime pedido (bases com `arquivos`) */
  function nomeHistorico(h, regime) {
    if (!h.arquivos) return { arquivo: h.arquivo, atual: h.atual || "" };
    var r = (regime === "onerado" || regime === "desonerado") ? regime : (h.padrao || "desonerado");
    return { arquivo: h.arquivos[r] || "", atual: (h.atuais && h.atuais[r]) || "" };
  }
  function semBarra(u) { return String(u == null ? "" : u).trim().replace(/\/+$/, ""); }

  var BasesCat = {
    REGIOES: REGIOES,
    CATALOGO: CATALOGO,
    AUSENTES: AUSENTES,
    ASSINATURAS: ASSINATURAS,
    NUNCA: NUNCA,
    NUNCA_PADRAO: NUNCA_PADRAO,
    ehProibido: ehProibido,
    AUSENTE: AUSENTE, PACOTE: PACOTE, SERVIDOR: SERVIDOR,

    get: function (id) {
      var k = up(id);
      for (var i = 0; i < CATALOGO.length; i++) { if (CATALOGO[i].id === k) return CATALOGO[i]; }
      return null;
    },
    /* fonte por assinatura (null se o id não é uma) */
    assinatura: function (id) {
      var k = up(id);
      for (var i = 0; i < ASSINATURAS.length; i++) { if (ASSINATURAS[i].id === k) return ASSINATURAS[i]; }
      return null;
    },
    ausente: function (id) {
      var k = up(id);
      for (var i = 0; i < AUSENTES.length; i++) { if (AUSENTES[i].id === k) return AUSENTES[i]; }
      return null;
    },

    /* ----------------------------------------------------------------
     * VERSÃO: formatar e comparar.
     *
     * Formatar é fácil e mesmo assim tem armadilha: "2026-06" e "06/2026"
     * são a MESMA competência (o sintético da SINAPI usa uma forma, o
     * analítico usa a outra, no mesmo pacote) e "028.1" não é data nenhuma.
     * O que não for AAAA-MM nem MM/AAAA sai CRU — inventar barra em "028.1"
     * viraria "028/1", que não existe.
     * ---------------------------------------------------------------- */
    fmtVersao: function (v) {
      var s = String(v == null ? "" : v).trim();
      if (!s) return "";
      var iso = s.match(/^(\d{4})-(\d{2})$/);
      if (iso) return iso[2] + "/" + iso[1];
      if (/^\d{2}\/\d{4}$/.test(s)) return s;
      return s;
    },
    /* forma canônica AAAA-MM para comparar; "" quando não é data */
    _iso: function (v) {
      var s = String(v == null ? "" : v).trim();
      if (/^\d{4}-\d{2}$/.test(s)) return s;
      var br = s.match(/^(\d{2})\/(\d{4})$/);
      return br ? (br[2] + "-" + br[1]) : "";
    },
    /* ⚠ IDADE DA BASE, EM MESES — a peça que faltava no documento.
     *
     * O orçamento já declarava a base e a competência ("SETOP 08/2023"), mas
     * cabia ao leitor fazer a conta e perceber que aquele preço tem quase três
     * anos. Quem instala a base, orça e entrega ao cliente está assinando preço
     * velho sem saber, e a ressalva vivia só na tela de tabelas — não no papel.
     *
     * Devolve null quando não dá para saber (versão fora do padrão de data).
     * ⚠ null é o valor importante: documento nenhum pode afirmar idade que não
     *   conseguiu calcular. Melhor calar do que carimbar "0 meses" num dado que
     *   não é data. */
    idadeMeses: function (versao, hojeISO) {
      var iso = this._iso(versao);
      if (!iso) return null;
      var h = String(hojeISO || "").match(/^(\d{4})-(\d{2})/);
      if (!h) {
        var d = new Date();
        h = [null, String(d.getFullYear()), ("0" + (d.getMonth() + 1)).slice(-2)];
      }
      var av = Number(iso.slice(0, 4)), mv = Number(iso.slice(5, 7));
      var ah = Number(h[1]), mh = Number(h[2]);
      if (!av || !mv || !ah || !mh) return null;
      var m = (ah - av) * 12 + (mh - mv);
      return m < 0 ? 0 : m;                 // versão futura: trata como atual
    },
    /* Idade em texto de gente: "3 meses", "1 ano e 2 meses". */
    idadeTexto: function (versao, hojeISO) {
      var m = this.idadeMeses(versao, hojeISO);
      if (m == null) return "";
      if (m < 1) return "deste mês";
      if (m < 12) return m + (m === 1 ? " mês" : " meses");
      var anos = Math.floor(m / 12), resto = m % 12;
      var t = anos + (anos === 1 ? " ano" : " anos");
      return resto ? t + " e " + resto + (resto === 1 ? " mês" : " meses") : t;
    },

    /* 1 = a mais nova · 0 = iguais · -1 = a mais velha · null = NÃO SEI.
       null é o valor mais importante daqui: nenhum caminho de atualização
       pode concluir "tem versão nova" sem saber comparar. */
    cmpVersao: function (a, b) {
      var ia = this._iso(a), ib = this._iso(b);
      if (!ia || !ib) {
        var sa = String(a == null ? "" : a).trim(), sb = String(b == null ? "" : b).trim();
        if (sa && sb && sa === sb) return 0; // "028.1" vs "028.1" é comparável
        return null;
      }
      return ia === ib ? 0 : (ia > ib ? 1 : -1);
    },

    /* ----------------------------------------------------------------
     * SELEÇÃO DOS EIXOS (Local / Regime / Preço).
     * O padrão de cada eixo espelha o default do handler que ele substitui
     * (SETOP → app.js:2175, GOINFRA → app.js:2189-2190). "Dois defaults para
     * o mesmo dado" é o defeito que se está eliminando; divergir aqui só
     * trocaria de lugar o problema — e mudaria preço por omissão.
     * ---------------------------------------------------------------- */
    selPadrao: function (id, ctx) {
      var e = this.get(id); if (!e) return null;
      var sel = {}, self = this;
      (e.eixos || []).forEach(function (ex) {
        var ops = self.opcoesDoEixo(e, ex, ctx);
        var pad = ex.padrao || (ops.length ? ops[0].v : "");
        // padrão que não existe entre as opções reais não pode vencer
        var achou = false;
        for (var i = 0; i < ops.length; i++) { if (ops[i].v === pad) achou = true; }
        sel[ex.id] = achou ? pad : (ops.length ? ops[0].v : "");
      });
      return sel;
    },

    /* Opções REAIS de um eixo. Quando o eixo declara `de`, elas vêm do
       contexto (o que o servidor/manifesto informou de verdade); sem
       contexto, vale o que veio no pacote. Nunca o que se imagina. */
    opcoesDoEixo: function (entrada, eixo, ctx) {
      ctx = ctx || {};
      if (eixo.de && ctx[eixo.de] && ctx[eixo.de].length) {
        /* ⚠ objeto com `v` VAZIO é opção de verdade: é o "Mais recente" do
           eixo de competência (v:"" = não fixar). Testar `o.v` por verdade
           transformava a opção em "[object Object]". */
        return ctx[eixo.de].map(function (o) {
          return (o && typeof o === "object" && o.v !== undefined) ? o : { v: String(o), r: String(o) };
        });
      }
      return (eixo.opcoes || []).slice();
    },

    /* ----------------------------------------------------------------
     * RESOLVER: seleção → arquivo que se vai abrir.
     * Só eixo com tipo:"arquivo" muda o ARQUIVO (regime do SETOP e da
     * GOINFRA). Região e preço são remapeamento DENTRO do mesmo arquivo
     * (o argumento `regiao` de Bases.carregarInclusa, bases.js:159) —
     * confundir os dois faz baixar o arquivo certo e ler a coluna errada.
     * ---------------------------------------------------------------- */
    resolver: function (id, sel, ctx) {
      var e = this.get(id); if (!e || !e.entrega) return null;
      sel = sel || this.selPadrao(id, ctx) || {};
      var loc = e.entrega.local, vps = e.entrega.vps;
      if (loc && typeof loc === "object") {
        var chave = "";
        (e.eixos || []).forEach(function (ex) { if (ex.tipo === "arquivo") chave = sel[ex.id] || ex.padrao; });
        loc = loc[chave] || null;
        if (vps && typeof vps === "object") vps = vps[chave] || null;
      }
      /* troca o <UF> em quem tem eixo de UF — no caminho local E no do servidor.
         A SINAPI desonerada so tem o do servidor (nao vem no pacote). */
      var eixoUf = (e.eixos || []).filter(function (x) { return x.id === "uf" && x.de !== "estados"; })[0];
      if (eixoUf) {
        var uf = up(sel.uf || eixoUf.padrao || "");
        if (uf) {
          if (loc) loc = String(loc).replace("<UF>", uf);
          if (vps) vps = String(vps).replace("<UF>", uf);
        }
      }
      /* <COMP> no arquivo do SERVIDOR: a competência que o servidor anuncia
         para ESTA base (ctx.servidor[chaveStatus]); sem anúncio, o
         `versaoPacote` — o arquivo que sempre existiu. Só o caminho do
         servidor: o local da SINAPI usa o manifesto, não este resolver. */
      if (vps && String(vps).indexOf("<COMP>") >= 0) {
        var anun = (e.chaveStatus && ctx && ctx.servidor && ctx.servidor[e.chaveStatus]) || null;
        var compV = String((anun && anun.competencia) || e.versaoPacote || "");
        var mC = /^(\d{2})\/(\d{4})$/.exec(compV);
        if (mC) compV = mC[2] + "-" + mC[1];
        if (!/^\d{4}-\d{2}$/.test(compV)) return null;   // sem mês válido não se monta nome de arquivo
        vps = String(vps).replace("<COMP>", compV);
      }
      // o remapeamento de preço dentro do arquivo (região do SETOP, direto/
      // comBDI da GOINFRA): é o 3º argumento de Bases.carregarInclusa
      var remap = "";
      (e.eixos || []).forEach(function (ex) {
        if (ex.tipo === "arquivo" || ex.de) return;
        if (sel[ex.id]) remap = sel[ex.id];
      });
      /* `arquivo` pode ser null numa entrada que so existe no servidor — quem
         instala tem de saber que, para ela, nao ha queda para o pacote. */
      return { arquivo: loc || null, vps: vps || null, soServidor: !loc && !!vps, rotaVps: e.entrega.rotaVps || "/bases/", remap: remap || null };
    },

    /* ----------------------------------------------------------------
     * AVALIAR — o coração da honestidade.
     *
     * Recebe FATOS e devolve o que a linha pode dizer. Nada aqui é lido de
     * um campo "status" escrito à mão, porque campo escrito à mão envelhece
     * calado: alguém roda um coletor, esquece de mudar a string, e a tela
     * passa a mentir sem que nenhum teste perceba.
     *
     * ctx = {
     *   instaladas: { FONTE: {competencia, uf, total} }  ← Bases.lista()
     *   servidor:   { chave: {competencia, publicadoEm} } ← /api/bases-status
     *   estados:    [{uf, competencia}]                   ← data/estados.json
     *   sicroUfs:   [{v,r}]                               ← UFs coletadas
     * }
     * ---------------------------------------------------------------- */
    avaliar: function (entrada, ctx) {
      ctx = ctx || {};
      var e = (typeof entrada === "string") ? this.get(entrada) : entrada;
      if (!e) return { grau: AUSENTE, podeUsar: false, rotulo: "Sem fonte conectada", coletaServidor: "", atualizacaoCliente: "", versao: "", versaoOrigem: "", temNova: false, versaoServidor: "" };

      var temLocal = !!(e.entrega && (e.entrega.local || e.entrega.autoral));
      var temVps = !!(e.entrega && e.entrega.vps);
      var grau = temVps ? SERVIDOR : (temLocal ? PACOTE : AUSENTE);

      var inst = (ctx.instaladas && ctx.instaladas[e.id]) || null;
      /* ⚠ A VERSÃO EXIBIDA É A DA BASE INSTALADA, não a do catálogo.
         O catálogo só sabe o que veio no pacote; se o cliente já atualizou o
         ORSE para 07/2026, mostrar a competência cravada aqui seria uma
         REGRESSÃO — o Passo 3 de hoje mostra a competência real. */
      var versao = (inst && inst.competencia) ? inst.competencia : (e.versaoPacote || "");
      /* a base AUTORAL não "vem no pacote": ela nasce vazia no computador do
         cliente. Rotulá-la como as outras seria dizer que o app trouxe
         composições que ninguém escreveu ainda. */
      var autoral = !!(e.entrega && e.entrega.autoral);
      var versaoOrigem = (inst && inst.competencia) ? "instalada" : ((temLocal && !autoral) ? "pacote" : "");

      var srv = (e.chaveStatus && ctx.servidor && ctx.servidor[e.chaveStatus]) || null;
      var versaoServidor = (srv && srv.competencia) ? String(srv.competencia) : "";
      // só afirma "tem versão nova" quando SABE comparar (cmpVersao === 1)
      var temNova = !!(versaoServidor && this.cmpVersao(versaoServidor, versao) === 1);

      /* Os dois campos que substituem o "atualiza sozinho" mentiroso. */
      var coletaServidor = e.coleta === "cron"
        ? "Coletor semanal no servidor da RA"
        : (e.coleta === "diario" ? "Coletor diário no servidor da RA"
          : (e.coleta === "robo" ? "Robô no servidor da RA confere a página oficial todo dia"
          : (grau === AUSENTE ? "" : (e.entrega && e.entrega.autoral ? "" : "Publicada à mão pela RA"))));
      /* QUEM PODE DIZER "SOZINHO": a SINAPI (Atualizacao.checarAuto) e, desde
         01/10/2026, toda base que o servidor ANUNCIA (`chaveStatus`) — a
         varredura diária reinstala a instalada quando o servidor está à frente
         (Atualizacao.planoExtras). Base sem anúncio no servidor (SETOP,
         estaduais importadas) não tem como saber que existe versão nova; a
         linha dela continua mandando a pessoa a 🗂 Tabelas. */
      var atualizacaoCliente = grau === AUSENTE ? ""
        : (e.entrega && e.entrega.autoral ? "Sua base — só muda quando você mexe"
          : (e.id === "SINAPI" ? "O app avisa e baixa sozinho"
            : (e.chaveStatus ? "O app atualiza sozinho (confere todo dia)"
              : (grau === SERVIDOR ? "Você atualiza em 🗂 Tabelas (o servidor já tem a nova)" : "Você atualiza em 🗂 Tabelas"))));

      var rotulo = grau === AUSENTE ? "Sem fonte conectada"
        : (inst ? "Instalada" : (grau === SERVIDOR ? "Pronta — baixa do servidor" : "Pronta — vem no app"));

      return {
        grau: grau,
        podeUsar: grau !== AUSENTE,
        instalada: !!inst,
        itensInstalados: inst ? (inst.total || 0) : 0,
        rotulo: rotulo,
        coletaServidor: coletaServidor,
        atualizacaoCliente: atualizacaoCliente,
        versao: versao,
        versaoOrigem: versaoOrigem,
        versaoServidor: versaoServidor,
        temNova: temNova,
        nota: e.nota || ""
      };
    },

    /* ----------------------------------------------------------------
     * COMPETÊNCIA PEDIDA (bases com histórico)
     * ---------------------------------------------------------------- */
    HISTORICO: HISTORICO,
    temHistorico: function (id) { return Object.prototype.hasOwnProperty.call(HISTORICO, up(id)); },

    /* De onde baixar UM mês, na ordem: DISCO (o servidor local da instalação
       serve data/), SERVIDOR da RA (/bases/), ESPELHO do app (/data/). É a
       mesma ordem do `App.trocarBaseSinapi` da onerada — disco primeiro porque
       não gasta rede e é o que a pessoa já tem; espelho por último porque é o
       acervo que atende quem não tem servidor. `gz` = tentar o `.gz` antes (o
       acervo é gravado comprimido; a rota /bases/ do VPS só serve `.json`).
       cfg = { servidor, espelho } (CONFIG.licencaServer, CONFIG.appWebUrl).
       Pedido inválido (UF sem 2 letras, mês que não é AAAA-MM) → [] : sem
       nome de arquivo montado no chute. */
    fontesCompetencia: function (id, uf, comp, cfg, regime) {
      var h = HISTORICO[up(id)];
      var iso = this._iso(comp), U2 = up(uf);
      if (!h || !iso || !/^[A-Z]{2}$/.test(U2)) return [];
      cfg = cfg || {};
      var srv = semBarra(cfg.servidor), esp = semBarra(cfg.espelho);
      var nm = nomeHistorico(h, regime);
      if (!nm.arquivo) return [];
      var lista = [], nomes = [nm.arquivo.replace("<UF>", U2).replace("<COMP>", iso)];
      if (nm.atual) nomes.push(nm.atual.replace("<UF>", U2));
      nomes.forEach(function (nome, i) {
        var atual = i > 0;
        lista.push({ origem: "disco", url: "data/" + nome, gz: true, atual: atual });
        if (srv) lista.push({ origem: "servidor", url: srv + "/bases/" + nome, gz: false, atual: atual });
        if (esp) lista.push({ origem: "espelho", url: esp + "/data/" + nome, gz: true, atual: atual });
      });
      return lista;
    },

    /* O pacote baixado é MESMO o pedido? UF, competência e — quando o pedido
       diz — regime. ⚠ O arquivo é conferido pelo CONTEÚDO, não pelo nome: um
       espelho que servisse o mês errado (ou o `current` de outro trimestre)
       entraria rotulado com o mês do edital, e o documento mentiria a data-base.
       O regime vem do cabeçalho (`desonerado`) e, sem ele, do primeiro item
       que declara; sem declaração nenhuma não há como conferir e o pacote
       passa (bases antigas não carimbam o regime). */
    pacoteConfere: function (j, pedido) {
      pedido = pedido || {};
      if (!j || !Array.isArray(j.dados) || !j.dados.length) return { ok: false, motivo: "o arquivo não tem itens" };
      if (up(j.uf) !== up(pedido.uf)) return { ok: false, motivo: "o arquivo é de " + (up(j.uf) || "UF não declarada") + ", não de " + up(pedido.uf) };
      var cj = this._iso(j.mes || j.competencia), cp = this._iso(pedido.competencia);
      if (!cj || cj !== cp) return { ok: false, competenciaAchada: cj || "", motivo: "o arquivo é de " + (this.fmtVersao(cj) || "competência não declarada") + ", não de " + this.fmtVersao(cp) };
      var reg = pedido.regime;
      if (reg === "desonerado" || reg === "onerado") {
        var decl = (j.desonerado === true || j.desonerado === false) ? j.desonerado : null;
        for (var i = 0; decl === null && i < j.dados.length && i < 50; i++) {
          var d = j.dados[i];
          if (d && (d.desonerado === true || d.desonerado === false)) decl = d.desonerado;
        }
        if (decl !== null && decl !== (reg === "desonerado")) return { ok: false, motivo: "o arquivo é do regime " + (decl ? "desonerado" : "onerado") + ", não " + reg };
      }
      return { ok: true, competencia: cj };
    },

    /* Competências que as FONTES dizem ter, para uma base com histórico (mais
       nova primeiro). Fatos, nunca suposição:
         instaladas  Bases.lista()                     — a instalada
         servidor    /api/bases-status                 — a mais recente anunciada
                     (+ `competencias`, se o servidor um dia anunciar o histórico)
         disco       /__bases (desoneradas, sicro, sicroCurrent)
         espelho     bases-status.json do espelho (`desonerada`/`sicro` do acervo,
                     quando ele passar a publicar)
       `uf` filtra quando a fonte diz a UF; quem não diz (o anúncio do servidor)
       entra para qualquer UF — a instalação confere o conteúdo de qualquer jeito. */
    competenciasConhecidas: function (id, uf, fatos, regime) {
      fatos = fatos || {};
      var k = up(id), U2 = up(uf), self = this, out = [];
      var add = function (c) { var iso = self._iso(c); if (iso && out.indexOf(iso) < 0) out.push(iso); };
      var daUf = function (x) { return !U2 || !x || !x.uf || up(x.uf) === U2; };
      (fatos.instaladas || []).forEach(function (b) {
        if (!b || up(b.fonte) !== k || !daUf(b)) return;
        /* regime pedido × o que a instalada declara: outro regime não é "o mês que existe" */
        if ((regime === "onerado" || regime === "desonerado") && (b.desonerado === true || b.desonerado === false) && b.desonerado !== (regime === "desonerado")) return;
        add(b.competencia);
      });
      /* (07/11/2026) índice do servidor da RA: /bases/bases-historico.json
         = { bases: { SETOP: { MG: [{competencia, regimes:["onerado",…]}] } } }
         Lista o que EXISTE lá, lido do cabeçalho de cada arquivo. */
      var hb = fatos.historico && fatos.historico.bases && fatos.historico.bases[k];
      if (hb) Object.keys(hb).forEach(function (u) {
        if (U2 && up(u) !== U2) return;
        (hb[u] || []).forEach(function (c) {
          if (!c) return;
          if ((regime === "onerado" || regime === "desonerado") && Array.isArray(c.regimes) && c.regimes.indexOf(regime) < 0) return;
          add(c.competencia);
        });
      });
      var chave = k === "SINAPI_DES" ? "sinapiDes" : (k === "SICRO" ? "sicro" : (k === "ORSE" ? "orse" : ""));
      var srv = chave && fatos.servidor ? fatos.servidor[chave] : null;
      if (srv) { add(srv.competencia); (srv.competencias || []).forEach(add); }
      var d = fatos.disco || {};
      (k === "SINAPI_DES" ? (d.desoneradas || []) : (k === "SICRO" ? (d.sicro || []).concat(d.sicroCurrent || []) : []))
        .forEach(function (x) { if (daUf(x)) add(x.competencia); });
      var esp = fatos.espelho || {};
      (esp.acervo || []).forEach(function (a) {
        var ufs = k === "SINAPI_DES" ? a.desonerada : (k === "SICRO" ? a.sicro : null);
        if (Array.isArray(ufs) && (!U2 || ufs.indexOf(U2) >= 0)) add(a.competencia);
      });
      out.sort(function (a, b) { return a < b ? 1 : (a > b ? -1 : 0); });
      return out;
    },

    /* Linhas agrupadas por região, na ordem de REGIOES — o que a tela desenha.
       `incluirAusentes` traz os 15 do mercado que ainda não distribuímos, e
       eles vêm marcados com ausente:true para a UI não conseguir dar
       checkbox por engano. */
    porRegiao: function (ctx, incluirAusentes) {
      var self = this, out = [];
      REGIOES.forEach(function (reg) {
        var linhas = [];
        CATALOGO.forEach(function (e) {
          if (e.regiao !== reg.id) return;
          linhas.push({ entrada: e, ausente: false, av: self.avaliar(e, ctx) });
        });
        if (incluirAusentes) {
          AUSENTES.forEach(function (a) {
            if (a.regiao !== reg.id) return;
            linhas.push({ entrada: a, ausente: true, av: self.avaliar(null, ctx) });
          });
        }
        if (linhas.length) out.push({ regiao: reg, linhas: linhas });
      });
      return out;
    }
  };

  global.BasesCat = BasesCat;
  if (typeof module !== "undefined" && module.exports) module.exports = BasesCat;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
