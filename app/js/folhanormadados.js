/* =====================================================================
 * folhanormadados.js — OS NÚMEROS DA FOLHA NAS NORMAS NOVAS (só dados)
 *
 * Formatos, margens, dobras, malha, penas e textos da folha de desenho, cada
 * um com a FONTE e o NÍVEL. Nenhum destes números mora solto no código: o
 * js/folhanorma.js (o motor) lê daqui.
 *
 * NÍVEL (as mesmas letras do js/incregras.js):
 *   A = lido no texto oficial · N = lido em cópia não licenciada
 *   C = critério RA, editável · X = sem fonte: pendência
 *
 * ⚠ O TEXTO DA NBR 16752:2020 E O DA NBR 16861:2020 NÃO FORAM LIDOS. O que
 *   veio de fora delas está em C com a fonte escrita, e `conferir: true` diz
 *   que falta abrir a norma. Quem conferir troca o nível aqui, num lugar só.
 *   Não promover para A por "já estar funcionando": a prefeitura e o bombeiro
 *   devolvem prancha por número errado, e o selo "conforme a norma" é nosso.
 * ===================================================================== */
(function (global) {
  'use strict';
  var RESUMO = 'resumo publicado pela Target Normas (artigo sobre a NBR 16752:2020), não o texto da norma';
  var PEDIDO = 'especificação da RA de 28/12/2026';

  var FolhaNormaDados = {
    versao: 'folha-2026-12',
    normas: {
      folha:  { sigla: 'ABNT NBR 16752:2020', substitui: 'NBR 10068 e NBR 13142', lida: false },
      linhas: { sigla: 'ABNT NBR 16861:2020', substitui: 'NBR 8403 e NBR 8402', lida: false },
      dobraA: { sigla: 'ABNT NBR 13142:1999', nota: 'medidas lidas nas figuras da norma', lida: true }
    },

    /* margens, em mm. Os 25 mm do carimbo "simples" vêm da NBR 10068, substituída */
    margens: { esquerda: 20, demais: 10, nivel: 'C', fonte: RESUMO, conferir: true },
    /* legenda: 180 mm em TODO formato; o que muda é a altura. A cheia era 115 (o gabarito da RA) e foi a 137 em 28/12/2026
       para nenhuma letra ficar abaixo de 2,5 mm (js/folhanorma.js carimboCheio) */
    legenda: { largura: 180, alturaCheia: 137, alturaCompacta: 84, compactaAbaixoDe: 420, nivel: 'C', fonte: 'largura: ' + RESUMO + '; alturas: ' + PEDIDO, conferir: true },
    /* linha do quadro por formato: 1,0 mm no A0 e no A1 (lado menor de 594 mm para cima), 0,7 nos outros */
    quadro: { grande: 1.0, outros: 0.7, grandeDesde: 594, nivel: 'C', fonte: PEDIDO, conferir: true },

    alongados: {
      lista: [['P1189x594', 'Alongado 1189 × 594 (altura do A1)'], ['P1682x594', 'Alongado 1682 × 594 (altura do A1)'], ['P1189x420', 'Alongado 1189 × 420 (altura do A2)'], ['P841x420', 'Alongado 841 × 420 (altura do A2)'],
        ['P1189x297', 'Alongado 1189 × 297 (altura do A3)'], ['P841x297', 'Alongado 841 × 297 (altura do A3)'], ['P594x297', 'Alongado 594 × 297 (altura do A3)']],
      nivel: 'C', fonte: PEDIDO, conferir: true
    },

    /* DOBRA. De onde saem os painéis:
         encadernado  o painel da esquerda, com a furação para fora
         painel       cada painel do par que vai e volta, a partir da direita
         ultimo       o painel da direita nas folhas estreitas (A3)
         dif          nas estreitas, quanto o painel da esquerda passa do vizinho (é o que deixa a furação para fora)
       As tabelas que a RA passou estão em `tabela` e servem de CONFERÊNCIA: tools/test-folha-norma.js refaz cada linha pela
       regra. A regra existe porque alongado, retrato e personalizado não têm tabela. */
    dobra: {
      altura: 297, encadernado: 210, triangulo: 105, pena: 0.18, tracejado: [3, 1.5], painelMinimo: 40, folgaTopo: 10,
      perfis: {
        A: { nome: 'NBR 13142:1999', painel: 185, ultimo: 185, dif: 25, nivel: 'A', fonte: 'ABNT NBR 13142:1999, medidas lidas pela RA nas figuras de dobramento (norma substituída)',
             tabela: { A0: [210, 119.5, 119.5, 185, 185, 185, 185], A1: [210, 130.5, 130.5, 185, 185], A2: [121, 96, 96, 96, 185], A3: [130, 105, 185] } },
        B: { nome: 'Recomendado (critério RA)', painel: 192, ultimo: 190, dif: 20, nivel: 'C', conferir: true, fonte: 'critério RA: a dobra não corta o carimbo de 180 mm (180 + 10 de margem = 190)',
             tabela: { A0: [210, 105.5, 105.5, 192, 192, 192, 192], A1: [210, 123.5, 123.5, 192, 192], A2: [210, 192, 192], A3: [125, 105, 190] } }
      },
      vertical: { A0: [297, 297, 247], A1: [297, 297], A2: [297, 123], A3: [297] },
      padrao: 'B'
    },

    /* MARGEM: o que vai entre a borda do papel e o quadro. Faixa interna (5 mm junto do quadro) = malha; externa = escala e assinatura */
    faixaMalha: 5,
    malha: { campo: 50, texto: 3.5, pena: 0.35, letrasFora: 'IO', nivel: 'C', fonte: RESUMO + '; campo de 50 mm: ' + PEDIDO, conferir: true },
    centro: { pena: 0.7, dentro: 10, nivel: 'C', fonte: RESUMO, conferir: true },
    identificacao: { texto: 2.5, nivel: 'C', fonte: RESUMO, conferir: true },
    corte:  { lado: 10, pena: 0.7, nivel: 'X', fonte: 'desenho da marca sem fonte aberta', conferir: true },
    escala: { comprimento: 100, passo: 10, pena: 0.35, nivel: 'X', fonte: 'desenho da escala sem fonte aberta', conferir: true },

    /* PENAS E TEXTOS */
    penas: {
      serie: [0.13, 0.18, 0.25, 0.35, 0.5, 0.7, 1, 1.4, 2], proporcao: [1, 2, 4], nivel: 'C', fonte: PEDIDO + ' (série da NBR 16861:2020)', conferir: true,
      /* uso → [1:50, 1:100, traço] */
      usos: {
        terreno: [0.7, 0.5, 'continua'], cortado: [0.5, 0.35, 'continua'], esquadria: [0.25, 0.18, 'continua'], vista: [0.18, 0.13, 'continua'], fino: [0.18, 0.13, 'continua'],
        oculto: [0.25, 0.18, 'tracejada'], projecao: [0.18, 0.13, 'tracejada-curta'], eixo: [0.18, 0.13, 'traco-ponto'], corte: [0.5, 0.35, 'traco-ponto'], lote: [0.5, 0.35, 'traco-dois-pontos'],
        incendio: [0.7, 0.5, 'continua'], rota: [0.5, 0.35, 'tracejada-setas']
      }
    },
    textos: { serie: [2.5, 3.5, 5, 7, 10], minimo: 2.5, nivel: 'C', fonte: PEDIDO, conferir: true },

    /* O QUE CADA TIPO DE FOLHA PODE LEVAR
       ⚠ PSCIP: a IT 03 do CBMMG, item 5.2.4, manda a planta conter SOMENTE informação de segurança contra incêndio. A
         assinatura e o QR são BLOQUEADOS, não desligados: não existe botão que os ponha de volta. */
    tipos: {
      executivo: { nome: 'Executivo, detalhamento ou apresentação', assinatura: 'ligada', qr: true },
      legal:     { nome: 'Projeto legal (prefeitura)', assinatura: 'desligada', qr: false },
      pscip:     { nome: 'PSCIP / Bombeiro', assinatura: 'bloqueada', qr: false, motivo: 'CBMMG IT 03, item 5.2.4: a planta leva somente informação de segurança contra incêndio' }
    },
    ordemTipos: ['executivo', 'legal', 'pscip'],

    /* SITE confirmado pelo Rogério em 29/12/2026; o Instagram ele mandou não colocar. Campo vazio NÃO IMPRIME. */
    assinatura: { texto: 'Gerado com NativBIM', site: 'orcaprogestao.com.br/bim', instagram: '', altura: 2.5, cor: '#777777' },
    qr: { tamanho: 18, compacto: 15, min: 15, max: 20, destinos: { site: 'Site do escritório', whatsapp: 'WhatsApp do escritório', modelo3d: 'Modelo 3D da obra' } }
  };

  global.FolhaNormaDados = FolhaNormaDados;
  if (typeof module !== 'undefined' && module.exports) module.exports = FolhaNormaDados;
})(typeof window !== 'undefined' ? window : this);
