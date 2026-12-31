/*RA:7346761672cefa3206e3f97edea62f63:c48ab09ffb7d086abfe64558d9456cb2*/
(function (a) {
'use strict';
var b = 'resumo publicado pela Target Normas (artigo sobre a NBR 16752:2020), não o texto da norma';
var c = 'especificação da RA de 28/12/2026';
var d = {
versao: 'folha-2026-12',
normas: {
folha: { sigla: 'ABNT NBR 16752:2020', substitui: 'NBR 10068 e NBR 13142', lida: false },
linhas: { sigla: 'ABNT NBR 16861:2020', substitui: 'NBR 8403 e NBR 8402', lida: false },
dobraA: { sigla: 'ABNT NBR 13142:1999', nota: 'medidas lidas nas figuras da norma', lida: true }
},
margens: { esquerda: 20, demais: 10, nivel: 'C', fonte: b, conferir: true },
legenda: { largura: 180, alturaCheia: 137, alturaCompacta: 84, compactaAbaixoDe: 420, nivel: 'C', fonte: 'largura: ' + b + '; alturas: ' + c, conferir: true },
quadro: { grande: 1.0, outros: 0.7, grandeDesde: 594, nivel: 'C', fonte: c, conferir: true },
alongados: {
lista: [['P1189x594', 'Alongado 1189 × 594 (altura do A1)'], ['P1682x594', 'Alongado 1682 × 594 (altura do A1)'], ['P1189x420', 'Alongado 1189 × 420 (altura do A2)'], ['P841x420', 'Alongado 841 × 420 (altura do A2)'],
['P1189x297', 'Alongado 1189 × 297 (altura do A3)'], ['P841x297', 'Alongado 841 × 297 (altura do A3)'], ['P594x297', 'Alongado 594 × 297 (altura do A3)']],
nivel: 'C', fonte: c, conferir: true
},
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
faixaMalha: 5,
malha: { campo: 50, texto: 3.5, pena: 0.35, letrasFora: 'IO', nivel: 'C', fonte: b + '; campo de 50 mm: ' + c, conferir: true },
centro: { pena: 0.7, dentro: 10, nivel: 'C', fonte: b, conferir: true },
identificacao: { texto: 2.5, nivel: 'C', fonte: b, conferir: true },
corte: { lado: 10, pena: 0.7, nivel: 'X', fonte: 'desenho da marca sem fonte aberta', conferir: true },
escala: { comprimento: 100, passo: 10, pena: 0.35, nivel: 'X', fonte: 'desenho da escala sem fonte aberta', conferir: true },
penas: {
serie: [0.13, 0.18, 0.25, 0.35, 0.5, 0.7, 1, 1.4, 2], proporcao: [1, 2, 4], nivel: 'C', fonte: c + ' (série da NBR 16861:2020)', conferir: true,
usos: {
terreno: [0.7, 0.5, 'continua'], cortado: [0.5, 0.35, 'continua'], esquadria: [0.25, 0.18, 'continua'], vista: [0.18, 0.13, 'continua'], fino: [0.18, 0.13, 'continua'],
oculto: [0.25, 0.18, 'tracejada'], projecao: [0.18, 0.13, 'tracejada-curta'], eixo: [0.18, 0.13, 'traco-ponto'], corte: [0.5, 0.35, 'traco-ponto'], lote: [0.5, 0.35, 'traco-dois-pontos'],
incendio: [0.7, 0.5, 'continua'], rota: [0.5, 0.35, 'tracejada-setas']
}
},
textos: { serie: [2.5, 3.5, 5, 7, 10], minimo: 2.5, nivel: 'C', fonte: c, conferir: true },
tipos: {
executivo: { nome: 'Executivo, detalhamento ou apresentação', assinatura: 'ligada', qr: true },
legal: { nome: 'Projeto legal (prefeitura)', assinatura: 'desligada', qr: false },
pscip: { nome: 'PSCIP / Bombeiro', assinatura: 'bloqueada', qr: false, motivo: 'CBMMG IT 03, item 5.2.4: a planta leva somente informação de segurança contra incêndio' }
},
ordemTipos: ['executivo', 'legal', 'pscip'],
assinatura: { texto: 'Gerado com NativBIM', site: 'orcaprogestao.com.br/bim', instagram: '', altura: 2.5, cor: '#777777' },
qr: { tamanho: 18, compacto: 15, min: 15, max: 20, destinos: { site: 'Site do escritório', whatsapp: 'WhatsApp do escritório', modelo3d: 'Modelo 3D da obra' } }
};
a.FolhaNormaDados = d;
if (typeof module !== 'undefined' && module.exports) module.exports = d;
})(typeof window !== 'undefined' ? window : this);
