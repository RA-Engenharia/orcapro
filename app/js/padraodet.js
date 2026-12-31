/*RA:8989a29bd83675142569439c07a72599:fc11ee56cc7a3dc775d388fe3bd73dfb*/
(function (a) {
"use strict";
var b = {
"versao": "2.1",
"principios": [
"Padrão visual do TQS em todo detalhamento de concreto armado (v2.0, 09/10/2026). Carimbo RA intocado.",
"Pranchas separadas por TIPO, como o TQS emite: fôrma; vigas (quantas folhas precisar); pilares; lajes — armadura POSITIVA; lajes — armadura NEGATIVA; blocos/sapatas; vigas baldrame. Não misturar tipos nem fôrma com armação (exceção TQS: sapata isolada leva as cotas de fôrma junto da armação, ref. Unipar).",
"Preto e branco na plotagem: a hierarquia vem SÓ da espessura (cor na tela = pena no CTB). As cores do TQS na tela (seção verde, chamada vermelha) não vão para o papel.",
"Barra desdobrada = linha mais GROSSA da folha (TQS 0,59–0,60 mm); barra na posição dentro da elevação e estribo = média (0,38); contorno do concreto = fina (0,20–0,21); cotas e chamadas = finíssima.",
"Barras longitudinais desenhadas DENTRO da elevação (traço médio, com a quantidade por trecho '2 Ø 16') e REPETIDAS FORA, desdobradas e cotadas: superiores/negativas acima da elevação, inferiores/positivas abaixo; reto escrito em cima, dobras escritas ao lado das pernas, notação embaixo.",
"Título do elemento = nome grande + seção pequena ao lado ('V223 20/40'), SEM sublinhado; a seção b/h é repetida sobre cada vão, junto da seta de corte.",
"Cortes 'Corte A', 'Corte B' à direita da elevação, alinhados pelo topo; estribo desenhado aberto logo abaixo do seu corte, cotado, com a notação embaixo.",
"TABELA ÚNICA de aço na coluna da direita, agrupada por elemento (linha de título com o nome), e RESUMO AÇO CA 50-60 por bitola com 'Peso Total 50A = … kg' e 'Volume de Concreto = … m3' — SEM '+10%' (perda é do orçamento, não do desenho).",
"Letra monolinha (traço único) fina, espaçada: romans.shx no DWG, RomanS TTF no PDF/SVG.",
"Cotas em centímetros; níveis em metros com 2 casas e 'm' ('103,35m') sobre o triângulo.",
"Numeração das posições (N1, N2…) por elemento, na ordem do TQS (barras longitudinais de cima para baixo, depois estribos e pele); barra igual na mesma peça = mesmo número.",
"Notas gerais em toda prancha de armação, em blocos 'NOTAS' e 'NORMAS UTILIZADAS' acima do carimbo."
],
"penas_mm": [
0.09,
0.13,
0.18,
0.25,
0.35,
0.5,
0.6,
0.7
],
"cor_pena_ctb": {
"1": {
"cor": "vermelho",
"pena": 0.13,
"uso": "cotas, eixos, linhas de chamada (inclusive em leque), setas de corte, projeção dos apoios"
},
"2": {
"cor": "amarelo",
"pena": 0.18,
"uso": "contorno do concreto na armação, ocultas/projeções, textos de barra (letra monolinha)"
},
"3": {
"cor": "verde",
"pena": 0.25,
"uso": "concreto em vista (fôrma), texto geral"
},
"4": {
"cor": "ciano",
"pena": 0.35,
"uso": "estribos (vista, corte e desenho do estribo), barras NA POSIÇÃO dentro da elevação, indicação de corte, títulos"
},
"5": {
"cor": "azul",
"pena": 0.5,
"uso": "concreto cortado (fôrma), barra em seção; (até a v1.3 também as barras longitudinais — agora cor 30)"
},
"6": {
"cor": "magenta",
"pena": 0.7,
"uso": "moldura, destaques muito fortes"
},
"7": {
"cor": "branco/preto",
"pena": 0.25,
"uso": "textos, tabelas e CARIMBO RA (não mudar: muda o carimbo)"
},
"8": {
"cor": "cinza",
"pena": 0.13,
"mantem_cor": true,
"uso": "contexto (arquitetura, terreno, existente)"
},
"9": {
"cor": "cinza claro",
"pena": 0.09,
"mantem_cor": true,
"uso": "hachuras"
},
"30": {
"cor": "laranja",
"pena": 0.6,
"uso": "BARRAS LONGITUDINAIS DESDOBRADAS (fora da peça), barras de laje, barras desdobradas de bloco/sapata/pilar — a linha mais grossa do desenho"
},
"42": {
"cor": "dourado escuro",
"pena": 0.18,
"uso": "mesmo uso e mesma pena da cor 2 (v2.1, 09/10/2026: cor de TELA legível no fundo escuro do Model e no branco das folhas; a cor 2 fica no CTB para DWG antigo)"
},
"92": {
"cor": "verde escuro",
"pena": 0.25,
"uso": "mesmo uso e mesma pena da cor 3 (v2.1, 09/10/2026: cor de TELA legível no fundo escuro do Model e no branco das folhas; a cor 3 fica no CTB para DWG antigo)"
},
"150": {
"cor": "azul médio",
"pena": 0.35,
"uso": "mesmo uso e mesma pena da cor 4 (v2.1, 09/10/2026: cor de TELA legível no fundo escuro do Model e no branco das folhas; a cor 4 fica no CTB para DWG antigo)"
},
"200": {
"cor": "violeta",
"pena": 0.5,
"uso": "mesmo uso e mesma pena da cor 5 (v2.1, 09/10/2026: cor de TELA legível no fundo escuro do Model e no branco das folhas; a cor 5 fica no CTB para DWG antigo)"
}
},
"layers": [
{
"nome": "EST-FORMA-CORTE",
"aci": 200,
"tipo": "Continuous",
"uso": "concreto cortado (planta de fôrma, cortes)",
"aci_v2_0": 5
},
{
"nome": "EST-FORMA-VISTA",
"aci": 92,
"tipo": "Continuous",
"uso": "concreto em vista",
"aci_v2_0": 3
},
{
"nome": "EST-OCULTA",
"aci": 42,
"tipo": "TRACEJADA",
"uso": "arestas ocultas, projeções, vigas invertidas",
"aci_v2_0": 2
},
{
"nome": "EST-ARM-CONTORNO",
"aci": 42,
"tipo": "Continuous",
"uso": "contorno do concreto no desenho de armação (fino, sem cotas, SEM preenchimento)",
"aci_v2_0": 2
},
{
"nome": "EST-ARM-LONG",
"aci": 30,
"tipo": "Continuous",
"uso": "barras longitudinais DESDOBRADAS fora da peça (superiores acima, inferiores abaixo) e barras de laje/bloco/sapata/pilar desdobradas. v2.0: aci 5→30 (0,60 mm, TQS nível 6)"
},
{
"nome": "EST-ARM-LONG-ELEV",
"aci": 150,
"tipo": "Continuous",
"uso": "barras longitudinais NA POSIÇÃO dentro da elevação da viga/pilar (TQS nível 4, 0,38 mm). Novo na v2.0",
"aci_v2_0": 4
},
{
"nome": "EST-ARM-NEG",
"aci": 30,
"tipo": "TRACEJADA",
"uso": "armadura negativa de laje quando aparecer na prancha da positiva (referência); na prancha própria de negativos, ver laje.negativa. v2.0: aci 5→30"
},
{
"nome": "EST-ARM-ESTRIBO",
"aci": 150,
"tipo": "Continuous",
"uso": "estribos e grampos (corte e desenho do estribo)",
"aci_v2_0": 4
},
{
"nome": "EST-ARM-PELE",
"aci": 150,
"tipo": "TRACEJADA",
"uso": "armadura de pele / costela (linha tracejada acompanhando a barra desdobrada)",
"aci_v2_0": 4
},
{
"nome": "EST-ARM-SECAO",
"aci": 200,
"tipo": "Continuous",
"uso": "barra em seção (ponto cheio nos cortes)",
"aci_v2_0": 5
},
{
"nome": "EST-ARM-TEXTO",
"aci": 42,
"tipo": "Continuous",
"uso": "notação das barras, trechos de estribo, reto e dobras (letra monolinha)",
"aci_v2_0": 2
},
{
"nome": "EST-ARM-CHAMADA",
"aci": 1,
"tipo": "Continuous",
"uso": "linhas de chamada das posições (em leque nos blocos, ref. Pato Branco) e chamadas '3 Ø 16' dos cortes. Novo na v2.0"
},
{
"nome": "EST-COTA",
"aci": 1,
"tipo": "Continuous",
"uso": "cotas e linhas de chamada"
},
{
"nome": "EST-EIXO",
"aci": 1,
"tipo": "TRACO-PONTO",
"uso": "eixos, linhas de centro e PROJEÇÃO DOS APOIOS que desce da elevação pelas barras desdobradas (ref. IFAL/UFU)"
},
{
"nome": "EST-CORTE-IND",
"aci": 150,
"tipo": "TRACO-PONTO",
"uso": "indicação de plano de corte (setas e letras)",
"aci_v2_0": 4
},
{
"nome": "EST-NIVEL",
"aci": 42,
"tipo": "Continuous",
"uso": "símbolo de nível",
"aci_v2_0": 2
},
{
"nome": "EST-HACHURA",
"aci": 9,
"tipo": "Continuous",
"uso": "hachuras (lastro, solo, pilar que passa)"
},
{
"nome": "EST-TEXTO",
"aci": 7,
"tipo": "Continuous",
"uso": "textos e notas"
},
{
"nome": "EST-TITULO",
"aci": 150,
"tipo": "Continuous",
"uso": "títulos dos desenhos",
"aci_v2_0": 4
},
{
"nome": "EST-TABELA",
"aci": 7,
"tipo": "Continuous",
"uso": "tabelas de aço e resumo"
},
{
"nome": "EST-CONTEXTO",
"aci": 8,
"tipo": "Continuous",
"uso": "arquitetura, terreno, existente"
},
{
"nome": "EST-CARIMBO",
"aci": 7,
"tipo": "Continuous",
"uso": "carimbo/legenda RA — NÃO MUDA na v2.0"
},
{
"nome": "EST-LINHA-FINA",
"aci": 42,
"tipo": "Continuous",
"uso": "linhas finas secundárias: balões de eixo, símbolos, setas",
"aci_v2_0": 2
},
{
"nome": "EST-PREENCH",
"aci": 254,
"tipo": "Continuous",
"cor_verdadeira": true,
"uso": "preenchimentos em cor verdadeira (fundo branco de tabelas, máscaras) — o CTB não altera. v2.0: NÃO usar para pintar concreto (o cinza do estilo FNDE/Eberick saiu)"
},
{
"nome": "EST-LIMITE",
"aci": 150,
"tipo": "TRACO-PONTO",
"uso": "limites legais e de terreno (APP, divisa, recuo, faixa non aedificandi)",
"aci_v2_0": 4
},
{
"nome": "EST-VIEWPORT",
"aci": 9,
"tipo": "Continuous",
"plota": false,
"uso": "molduras de viewport (não plota)"
}
],
"tipos_de_linha": {
"TRACEJADA": {
"padrao_mm": [
3,
-1.5
],
"nbr8403": "linha tracejada — arestas/contornos não visíveis"
},
"TRACO-PONTO": {
"padrao_mm": [
9.6,
-1.6,
0,
-1.6
],
"nbr8403": "linha traço-ponto fina — eixos; grossa — planos de corte"
}
},
"textos": {
"fonte": "romans.shx (DWG/AutoCAD) · RomanS TTF = C:\\Windows\\Fonts\\romans__.ttf (PDF/SVG do motor). Antes (v1.3): Arial.",
"fonte_dwg": "romans.shx — traço único, nativo do AutoCAD 2026 (Fonts\\romans.shx), já usado pelo CYPE (estilo CYPETXT_romans) e presente no PDF de pilares da referência. Estilo de texto 'RA_TQS': romans.shx, altura 0 (variável), fator de largura 1,0, oblíquo 0.",
"fonte_ttf": "RomanS (romans__.ttf, instalada em C:\\Windows\\Fonts com o AutoCAD) para o que o motor gera em SVG/PDF; se o renderizador não aceitar, isocpeur.ttf (ISOCPEUR, também em C:\\Windows\\Fonts).",
"fonte_tabela": "a mesma RomanS; a tabela de aço do TQS exportado sai em fonte monoespaçada (Lucida Console = lucon.ttf nos PDFs Pato Branco/UFU p.105). Usar Lucida Console só se a coluna de números desalinhar na 1ª prancha.",
"espacamento": "TQS nativo é monoespaçado: passo entre caracteres ≈ 1,0–1,2 × altura da maiúscula (medido na prévia 13, 'V101' e 'Corte A'). romans.shx é proporcional: no DWG usar MTEXT com tracking (\\T) — fator a definir na 1ª prancha (pendência), começando em \\T1.2; no SVG, letter-spacing equivalente.",
"alturas_plotadas_mm": {
"titulo_desenho": 4.2,
"escala_sob_titulo": 3,
"nome_viga_pilar": 8.5,
"secao_ao_lado_do_nome": 3.8,
"notacao_barra": 2.5,
"cota": 2.5,
"nota": 2.5,
"tabela": 2.5,
"letra_corte": 3.4,
"balao_eixo": 3,
"notacao_estribo_trecho": 2.1,
"nome_apoio": 3.2,
"tabela_cabecalho": 3.1,
"titulo_pilar_lance": 5,
"nivel": 3.8,
"titulo_bloco_sapata": 6,
"titulo_quadro": 7.5
},
"titulo": "SEM sublinhado. Viga: nome grande + seção b/h em cm menor ao lado, alinhados pela base ('V223 20/40'), acima e à esquerda da elevação; sem escala sob o nome (a escala vai no carimbo). Vistas: 'Corte A', 'Corte B' (maiúscula só na inicial) sobre o corte. Bloco/sapata: nome + linhas '(CÁLICE RUGOSO)', '(ESCALA 1:25)' embaixo (Pato Branco/Unipar); vistas 'PLANTA', 'CORTE A-A', 'CORTE B-B' em maiúsculas. Pilar: 'P1 Lance 2' / 'P2 Lances 2 a 4' no topo da coluna do pilar, escala '1:25' no pé. Laje: título da folha 'PRIMEIRO PAVIMENTO - ARMADURA POSITIVA' + 'ESCALA 1:50' no canto superior esquerdo; nome da laje 'L301' + 'h=12' no centro da laje.",
"titulo_v13": "(até 1.3) sublinhado; à esquerda, abaixo do desenho; ex.: 'V509 19/75' — SUBSTITUÍDO pela regra 'titulo' acima"
},
"cotas": {
"unidade": "cm",
"casas": 0,
"terminal": "PONTO CHEIO nas cotas de trecho (estribos, negativos) — TQS (prévias 12 e 13); traço curto nas cotas de fôrma de bloco/sapata (prévia 15/10). Diâmetro do ponto ≈ 0,5 × altura da maiúscula da notação (prévia 13) — conferir na 1ª prancha. (v1.3: traço oblíquo 45°)",
"texto": "acima da linha, alinhado; em cota vertical, girado 90° lendo de baixo para cima",
"extensao_alem_da_cota_mm": 1.5,
"afastamento_da_origem_mm": 1,
"cotas_por_peca": "barra desdobrada: SEM linha de cota — o reto é escrito acima do trecho reto e cada dobra escrita ao lado da perna (girada 90°); estribo desenhado: altura e largura internas escritas ao lado, gancho em itálico na ponta (prévia 12: '34' e '14'); trecho de estribo: linha de cota com pontos nos limites, '22 Ø 6.3 C/20' em cima e 'N4 (438)' embaixo; fôrma de bloco/sapata: cotas totais e parciais (Pato Branco).",
"niveis": "em metros, 2 casas com vírgula e 'm' ('103,35m') sobre triângulo; cota de arrasamento 'C.A.=98,10' nos blocos; 'EL. 752,25m' aceito (Pato Branco)"
},
"notacao": {
"barra": "{q} N{pos} Ø {bit} C={comp}",
"barra_exemplo": "2 N1 Ø 16 C=1023",
"barra_longa": "em barra longa o 'C=' pode descer para a 2ª linha centrada",
"bitola": "sem zeros inúteis, ponto decimal: 5, 6.3, 8, 10, 12.5, 16, 20, 25 (formato %g). Espaço entre Ø e a bitola. (v1.2 FNDE 'ø10.0' DESCONTINUADO)",
"estribo": "{q} N{pos} Ø {bit} C={comp}",
"estribo_exemplo": "46 N4 Ø 6.3 C=112",
"estribo_nota": "na VIGA o estribo desenhado leva só quantidade total, posição, bitola e comprimento — o espaçamento vai nos trechos da elevação. v1.3 tinha 'C/{esp}' aqui: agora em 'estribo_pilar'.",
"estribo_pilar": "{q} N{pos} Ø {bit} C/{esp} C={comp}",
"estribo_pilar_exemplo": "29 N7 Ø 6.3 C/12 C=150",
"grampo_pilar": "{n}x{q} N{pos} Ø {bit} C/{esp}",
"grampo_pilar_exemplo": "2x29 N8 Ø 6.3 C/12",
"estribo_trecho_na_elevacao": "{q} Ø {bit} C/{esp}\nN{pos} ({comp_trecho})",
"estribo_trecho_exemplo": "22 Ø 6.3 C/20 / N4 (438) — 1ª linha acima da linha de cota do trecho, 2ª abaixo",
"barra_na_elevacao": "{q} Ø {bit}",
"barra_na_elevacao_exemplo": "2 Ø 16 (sobre a barra superior em cada trecho) / 3 Ø 12.5 (sob a inferior)",
"pele": "(costela)\n{q}x{n} N{pos} Ø {bit} C={comp}",
"pele_exemplo": "(costela) / 2x3 N8 Ø 5 C=878",
"segunda_camada": "({q} Ø 2aCAM)",
"segunda_camada_exemplo": "(1 Ø 2aCAM) — escrito ao lado do reto da barra que vai na 2ª camada",
"secao": "{q} Ø {bit} com chamada até a barra no corte",
"secao_exemplo": "3 Ø 16",
"laje": "{q} N{pos} Ø {bit} C/{esp} C={comp}",
"laje_nota": "faixa de barras = UMA linha representativa com ganchos nas pontas; reto escrito sob a linha e ganchos nas pontas ('16 | 674 | 16'); notação paralela à barra",
"malha_bloco_sapata": "{q} N{pos} Ø {bit} C/{esp} C={comp}",
"malha_exemplo": "14 N1 Ø 10 C/11 C=168 (Unipar) · 2x3 N17 Ø 10 C/4 C=667 (Pato Branco)",
"comprimento_variavel": "C=VAR (Pato Branco, barras de cálice)",
"secao_viga": "{b}/{h}",
"secao_viga_exemplo": "20/40 — ao lado do nome e repetida sobre cada vão junto da seta de corte",
"regras": [
"comprimento RETIFICADO em cm (soma das dobras)",
"reto e dobras escritos no desenho da barra desdobrada",
"ganchos e dobras pela NBR 6118 (diâmetro de dobramento); quadro 'DOBRAS E DIST. ENTRE BARRAS' quando a prancha tiver pilares",
"posições numeradas por elemento; barra igual na mesma peça = mesmo número",
"estribo desenhado à parte, aberto, com as medidas internas e o gancho",
"Ø com espaço antes da bitola; bitola em %g"
]
},
"escalas": {
"planta_forma": "1:50",
"corte_forma": "1:50",
"planta_locacao": "1:50",
"viga_elevacao": "1:50 no comprimento. A altura da viga no PDF de referência mede ~17 mm para 40 cm (≈1:25) — possível escala vertical diferenciada do TQS: CONFERIR na 1ª prancha antes de adotar.",
"corte_viga": "1:25",
"pilar_secao": "1:25; UFU usa 1:20",
"pilar_elevacao": "1:25 no comprimento do lance; UFU 1:35",
"bloco_sapata": "1:25",
"laje_armacao": "1:50",
"estribo": "sem escala (cotado)",
"detalhe": "1:10",
"isometrico": "sem escala"
},
"hachuras": {
"concreto_em_corte_na_forma": "ANSI31 fino (EST-HACHURA), ou cinza 20% liso",
"concreto_na_armacao": "SEM hachura e SEM preenchimento. O verde da seção é só a tela do TQS; o cinza do 'estilo FNDE' (Eberick) saiu na v2.0",
"solo": "EARTH",
"lastro_brita": "pontos/GRAVEL",
"lastro_concreto_magro": "faixa hachurada em 45° sob o bloco/sapata, com o rótulo 'LASTRO DE CONCRETO MAGRO'",
"madeira": "veio (WOOD)",
"pilar_que_passa": "hachura 45° no quadro do pilar; pilar que nasce = em branco; pilar que morre = cheio preto",
"laje_acima_do_nivel_geral": "45° para a direita, fina e espaçada",
"laje_abaixo_do_nivel_geral": "45° para a esquerda"
},
"tabelas": {
"por_elemento": [
"AÇO",
"POS",
"BIT (mm)",
"QUANT",
"COMPRIMENTO UNIT (cm)",
"COMPRIMENTO TOTAL (cm)"
],
"por_elemento_layout": "TABELA ÚNICA por folha, no topo da coluna da direita. Cabeçalho em 2 linhas: 'COMPRIMENTO' sobre 'UNIT' e 'TOTAL', unidades '(mm)'/'(cm)' na 3ª linha. Cada elemento abre com uma linha de título só com o nome (V222, P1 Lance 2, pav1 - Armadura positiva) e as posições em ordem. ELEMENTO deixou de ser coluna (v1.3 tinha). Ref.: prévia 12, prévia 03.",
"aco_codigo": "50A = CA-50 nervurado; 60B = CA-60; Unipar usa 60A. RA adota 50A / 60B.",
"resumo": [
"AÇO",
"BIT (mm)",
"COMPR (m)",
"PESO (kg)"
],
"resumo_titulo": "RESUMO AÇO CA 50-60",
"resumo_nota": "uma linha por aço+bitola; peso em kg inteiro; SEM coluna '+10%' (v1.3 tinha 'PESO +10% (kg)'). A perda de aço continua no orçamento/quantitativo, NUNCA no desenho.",
"rodape_resumo": [
"Peso Total 50A = … kg",
"Peso Total 60B = … kg",
"Volume de Concreto = … m3",
"Área de Forma = … m2"
],
"tabela_volume_forma_bloco": [
"Pavimento",
"Quant",
"Volume m3",
"Área de forma m2"
],
"tabela_volume_forma_bloco_nota": "junto de cada bloco (Pato Branco prévia 15): linha do bloco + linha TOTAIS (quantidade de blocos iguais × volume)",
"massa_linear_kg_m": {
"5.0": 0.154,
"6.3": 0.245,
"8.0": 0.395,
"10.0": 0.617,
"12.5": 0.963,
"16.0": 1.578,
"20.0": 2.466,
"25.0": 3.853,
"32.0": 6.313
},
"massa_fonte": "NBR 7480 (massa nominal = π·d²/4 × 7850 kg/m³)"
},
"prancha": {
"formato_padrao": "A1 (594×841) horizontal; A0 quando a planta pedir",
"margens_mm": {
"esquerda": 20,
"direita": 10,
"superior": 10,
"inferior": 10
},
"legenda": "carimbo RA no canto inferior direito — EXATAMENTE o atual (ver chave 'carimbo')",
"organizacao": [
"VIGAS: uma viga por faixa horizontal, elevação a partir da esquerda; título 'V223 20/40' acima; negativos/superiores desdobrados acima da elevação e positivos/inferiores abaixo; projeção dos apoios descendo pelas barras; cortes 'Corte A/B' à direita da elevação alinhados pelo topo, estribo desenhado abaixo do corte; viga contínua longa pode ocupar a largura toda.",
"PILARES: uma coluna vertical por pilar dentro de um quadro, título 'P2 Lances 2 a 4' no topo, níveis em m à esquerda, seção + estribo + grampos em cada lance, barras longitudinais verticais com a notação na vertical, arranque com a dobra cotada no pé; legenda passa/nasce/morre, 'DET. DOS GANCHOS' e 'DOBRAS E DIST. ENTRE BARRAS' abaixo da tabela.",
"LAJES: planta da laje inteira em 1:50, uma prancha para POSITIVA e outra para NEGATIVA; título da folha no canto superior esquerdo; 'NOTAS' e 'NORMAS UTILIZADAS' em colunas à direita da planta.",
"BLOCOS (Pato Branco prévia 15): por bloco, faixa com FÔRMA (planta + corte A-A + corte B-B, cotados) à esquerda e ARMADURA (planta + corte A-A + corte B-B, chamadas em leque) à direita, barras desdobradas ao lado; tabela de volume/fôrma sob a fôrma.",
"SAPATAS (Unipar prévia 10): por sapata, planta com a fôrma cotada e uma barra representativa por direção, corte lateral à direita e corte frontal abaixo, barras desdobradas sob o corte; 'PREVER ARRANQUES'.",
"tabela única de aço + resumo no topo da coluna da direita; notas acima do carimbo (Pato Branco/IFAL)",
"respiro mínimo de 15 mm entre desenhos; nada encostando na moldura"
],
"pranchas_por_tipo": [
"FÔRMA — planta de locação/fôrma e cortes de fôrma",
"ARMAÇÃO DAS VIGAS (n folhas)",
"ARMAÇÃO DOS PILARES",
"ARMAÇÃO DAS LAJES — ARMADURA POSITIVA",
"ARMAÇÃO DAS LAJES — ARMADURA NEGATIVA",
"FÔRMA E ARMAÇÃO DOS BLOCOS / SAPATAS",
"ARMAÇÃO DAS VIGAS BALDRAME"
],
"codigo_prancha": "FORMATO DO ESCRITÓRIO (RA), o que já sai no carimbo: código-base da obra + revisão + número da folha. O TQS usa EDI-PAV-VIG-004-R00 e a referência 'S - 04/32' — NÃO adotar: o código é campo do carimbo RA. O tipo da prancha vai escrito no campo 'CONTEÚDO DA PRANCHA' (ex.: 'ARMAÇÃO DAS VIGAS — 1/2').",
"jogos": {
"forma": [
"planta de locação",
"planta de fôrma",
"cortes de fôrma",
"detalhes de fôrma"
],
"armacao": [
"vigas (elevação + barras desdobradas + cortes + estribos)",
"pilares (coluna por lance)",
"blocos/sapatas (fôrma + armadura lado a lado)",
"lajes positivas",
"lajes negativas",
"vigas baldrame"
]
},
"organizacao_folha": {
"regra": "desenhos ENCOSTADOS À DIREITA, a 15–30 mm da coluna de notas/tabelas (borda direita ≈ 610 mm do papel A1); folhas de vigas com ~35 mm entre uma viga (com título) e a próxima e topo a ~40 mm; folhas de blocos/pilaretes com o conjunto centrado na altura; planta de fôrma no meio da folha com o corte abaixo. Nunca mudar escala nem tamanho de janela para organizar.",
"v2_tqs": "Continua valendo onde não contraria o TQS: no TQS a elevação começa à esquerda e o conjunto viga + cortes + estribos termina junto da coluna da tabela (o que equivale a 'encostar à direita'). Os ~35 mm entre vigas continuam. Conferir na 1ª prancha v2.0.",
"implementacao": "projeto_fundacao_concreto_V18/organizar_folha.py (Folha.add/emitir); medição: plotar_dwg_editado.py --levantar"
}
},
"conteudo_minimo": {
"planta_forma": [
"locação dos pilares/pilaretes",
"numeração de pilares, vigas, lajes",
"seções b×h",
"distâncias face a face",
"espessura e nível das lajes",
"furos, aberturas, rebaixos",
"planos de corte"
],
"viga": [
"título 'Vnnn b/h' sem sublinhado",
"elevação com apoios nomeados e barras na posição com quantidade por trecho",
"trechos de estribos '{q} Ø {b} C/{s}' / 'N{pos} ({trecho})'",
"barras desdobradas fora da viga (superiores acima, inferiores abaixo) com reto, dobras e notação",
"seção b/h sobre cada vão + setas de corte",
"cortes com barras e chamadas '3 Ø 16'",
"estribo desenhado e cotado com '{q} N{pos} Ø {b} C={c}'",
"pele '(costela)' e '(1 Ø 2aCAM)' quando houver"
],
"bloco_estaca": [
"título com nome, blocos iguais, tipo e '(ESCALA 1:25)'",
"fôrma: planta, corte A-A, corte B-B cotados, níveis e arrasamento",
"armadura: planta, corte A-A, corte B-B com chamadas em leque",
"arranque do pilar",
"barras desdobradas com notação",
"embutimento e arrasamento da estaca",
"lastro",
"tabela volume/fôrma + TOTAIS"
],
"sapata": [
"planta com fôrma cotada e barra representativa por direção",
"cortes lateral e frontal",
"barras desdobradas com ganchos",
"lastro",
"PREVER ARRANQUES"
],
"pilar_pilarete": [
"coluna por lance com níveis em m",
"seção 1:25 com barras e estribos em cada trecho",
"estribo desenhado '{q} N{pos} Ø {b} C/{s} C={c}' e grampos '{n}x{q} N{pos} …'",
"barras longitudinais verticais com notação",
"arranque/emenda",
"legenda passa/nasce/morre",
"chumbadores/insertos quando houver"
],
"laje": [
"prancha separada para positiva e negativa",
"nome da laje + h",
"faixa = linha única com ganchos e notação paralela",
"reto e ganchos escritos",
"linha de distribuição",
"aberturas 'VAZIO' e 'BORDA LIVRE'"
]
},
"notas_gerais_padrao": [
"Concreto: fck ≥ {fck} MPa; a/c ≤ {ac}; classe de agressividade {caa}.",
"Cobrimento nominal: {cobrimentos} (NBR 6118, Tab. 7.2); elementos em contato com o solo conforme a mesma tabela.",
"Aço CA-50 e CA-60 (NBR 7480).",
"Cotas em centímetros; níveis em metros.",
"Dobramentos, ganchos, ancoragens e emendas conforme NBR 6118.",
"Usar espaçadores plásticos ou de argamassa que garantam o cobrimento.",
"Comprimentos retificados; conferir as medidas na obra antes do corte.",
"Não emendar barras fora das posições indicadas sem consulta ao projetista."
],
"checklist_conferencia": [
"toda barra tem notação completa no formato TQS (q, N, Ø b, C)",
"toda posição aparece na tabela única e a tabela fecha com o desenho",
"resumo do aço confere com a soma da tabela e NÃO tem '+10%'",
"cortes indicados na elevação existem desenhados, com o estribo embaixo",
"seção b/h sobre cada vão",
"concreto sem preenchimento cinza; P&B na plotagem",
"letra romans (DWG) / RomanS (PDF); alturas do padrão v2.0",
"uma prancha por tipo (vigas, pilares, laje positiva, laje negativa, blocos/sapatas, baldrames, fôrma)",
"nenhum texto sobre linha ou sobre outro texto",
"escalas declaradas = escalas reais das viewports",
"penas por layer conforme este padrão (CTB RA_Estrutural, com a cor 30)",
"notas gerais preenchidas (fck, CAA, cobrimentos) e normas com edição vigente",
"carimbo RA IDÊNTICO ao da última emissão (RA Engenharia, RT, ART, revisão)"
],
"estrutura_metalica": {
"versao": "1.0",
"descricao": "Estrutura metálica (galpão, pórticos, treliças): as camadas MET-* das pranchas do módulo Metálica caem nos layers EST-* deste padrão (PADRAO_ACO.camadas, js/acopranchas.js). Os valores abaixo valem só para o layer que o padrão da empresa não definir; o padrão da empresa (layers, penas e alturas de texto) manda.",
"penas_por_layer": {
"EST-FORMA-CORTE": { "mm": 0.5 },
"EST-ARM-ESTRIBO": { "mm": 0.35 },
"EST-FORMA-VISTA": { "mm": 0.25 },
"EST-OCULTA": { "mm": 0.18, "tracejado": "3 1.5" },
"EST-LINHA-FINA": { "mm": 0.18 },
"EST-COTA": { "mm": 0.13 },
"EST-EIXO": { "mm": 0.13, "tracejado": "9.6 1.6 0.4 1.6" },
"EST-HACHURA": { "mm": 0.09 },
"EST-CONTEXTO": { "mm": 0.13 },
"EST-TABELA": { "mm": 0.25 },
"EST-TITULO": { "mm": 0.35 }
},
"alturas_texto_mm": {
"titulo_desenho": 4.2, "escala_sob_titulo": 3, "cota": 2.5, "nota": 2.5, "tabela": 2.5, "tabela_cabecalho": 3.1, "balao_eixo": 3,
"notacao_estribo_trecho": 2.1, "nome_apoio": 3.2, "notacao_barra": 2.5, "nivel": 3.8, "titulo_quadro": 7.5, "letra_corte": 3.4
}
}
};
var c = ["versao", "principios", "penas_mm", "cor_pena_ctb", "layers", "tipos_de_linha", "textos", "cotas", "notacao", "escalas", "hachuras", "tabelas", "prancha", "conteudo_minimo", "notas_gerais_padrao", "checklist_conferencia", "estrutura_metalica"];
var d = { cm: 1, m: 1, mm: 1 };
var e = "padraoDetalhamento";
function f(C) { return JSON.parse(JSON.stringify(C)); }
function g(C, D) { var E = +C; return isFinite(E) ? E : D; }
function h(C, D, E, F) { var G = g(C, F); return Math.max(D, Math.min(E, G)); }
function i() { return f(b); }
function j(C) {
var D = i(), E = {};
c.forEach(function (H) { E[H] = (C && C[H] != null && typeof C[H] === typeof D[H]) ? f(C[H]) : D[H]; });
Object.keys(D.cor_pena_ctb).forEach(function (H) {
var I = D.cor_pena_ctb[H], J = E.cor_pena_ctb[H];
if (!J || typeof J !== "object") { E.cor_pena_ctb[H] = f(I); return; }
var K = g(J.pena, NaN);
J.pena = (K >= 0.05 && K <= 2) ? Math.round(K * 100) / 100 : I.pena;
});
var F = E.textos && E.textos.alturas_plotadas_mm, G = D.textos.alturas_plotadas_mm;
if (!F || typeof F !== "object") E.textos.alturas_plotadas_mm = F = f(G);
Object.keys(G).forEach(function (H) { var I = g(F[H], NaN); F[H] = (I >= 1 && I <= 10) ? I : G[H]; });
if (!d[E.cotas.unidade]) E.cotas.unidade = D.cotas.unidade;
E.cotas.casas = Math.round(h(E.cotas.casas, 0, 3, D.cotas.casas));
["barra", "estribo"].forEach(function (H) { if (typeof E.notacao[H] !== "string" || E.notacao[H].indexOf("{") < 0) E.notacao[H] = D.notacao[H]; });
if (!E.layers || !E.layers.length) E.layers = D.layers;
return E;
}
function k(C) {
var D = typeof C === "string" ? JSON.parse(C) : C;
if (!D || typeof D !== "object" || !D.layers || !D.cor_pena_ctb) throw new Error("O arquivo não é um padrão de detalhamento (faltam layers e penas).");
return j(D);
}
function l(C) { return JSON.stringify(j(C), null, 1); }
function m(C, D) {
var E = (C && C.layers) || b.layers;
for (var F = 0; F < E.length; F++) if (E[F].nome === D) return E[F];
return null;
}
function n(C, D) {
var E = j(C), F = m(E, D);
if (!F) return null;
var G = E.cor_pena_ctb[String(F.aci)] || {}, H = E.tipos_de_linha[F.tipo];
var I = H ? H.padrao_mm.map(function (J) { return J === 0 ? 0.4 : Math.abs(J); }).join(" ") : null;
return { layer: F.nome, aci: F.aci, mm: g(G.pena, 0.25), dash: I, cor: G.cor || "", plota: F.plota !== false };
}
function o(C) { var D = Math.round(g(C, 0) * 10) / 10; return D % 1 ? D.toFixed(1) : String(D); }
function p(C) { return "Ø " + o(C); }
function q(C, D) { return String(C).replace(/\{(\w+)\}/g, function (E, F) { return D[F] == null ? "" : String(D[F]); }); }
function r(C, D) {
var E = j(C).notacao;
return q(E.barra, { q: D.q, pos: D.pos, bit: o(D.bit), comp: Math.round(g(D.comp, 0)) });
}
function s(C, D) {
var E = j(C).notacao;
return q(E.estribo, { q: D.q, pos: D.pos, bit: o(D.bit), esp: o(D.esp), comp: Math.round(g(D.comp, 0)) });
}
function t(C, D) {
var E = j(C).tabelas.massa_linear_kg_m, F = g(D, 0);
var G = Object.keys(E);
for (var H = 0; H < G.length; H++) if (Math.abs(+G[H] - F) < 1e-6) return +E[G[H]];
return Math.round(Math.PI * Math.pow(F / 1000, 2) / 4 * 7850 * 1000) / 1000;
}
function u(C, D, E) {
var F = E == null ? 0.10 : g(E, 0.10), G = {}, H = [], I = {};
(D || []).forEach(function (J) {
var K = J.aco || "CA-50", L = g(J.bit, 0), M = K + "|" + L;
var N = G[M] || (G[M] = { aco: K, bit: L, compr_m: 0 });
N.compr_m += g(J.q, 0) * g(J.comp, 0) / 100;
});
Object.keys(G).forEach(function (J) {
var K = G[J];
K.compr_m = Math.round(K.compr_m * 100) / 100;
K.peso_kg = Math.round(K.compr_m * t(C, K.bit) * 10) / 10;
K.peso_perda_kg = Math.round(K.peso_kg * (1 + F) * 10) / 10;
I[K.aco] = Math.round(((I[K.aco] || 0) + K.peso_perda_kg) * 10) / 10;
H.push(K);
});
H.sort(function (J, K) { return J.aco < K.aco ? -1 : J.aco > K.aco ? 1 : J.bit - K.bit; });
return { linhas: H, totais_com_perda: I, perda: F };
}
function v(C) {
var D = j(C), E = parseInt(String(D.escalas.planta_forma).split(":")[1], 10);
var F = String(D.cotas.terminal);
var G = /tra[cç]o (curto|obl[ií]quo)|obl[ií]quo|tick/i.test(F) ? "obliquo" : (/seta/i.test(F) ? "seta" : "ponto");
return { escala: E > 0 ? E : 50, pena: "media", preenchimento: "hachura", cotas: true, cotaParcial: true, marcaCota: G,
textoCota: D.textos.alturas_plotadas_mm.cota, unidade: D.cotas.unidade, casas: D.cotas.casas, niveis: true, marcasCorte: true, titulo: true };
}
function w(C) {
var D = j(C), E = D.textos.alturas_plotadas_mm;
function F(L, M) {
var N = n(D, L) || { mm: 0.25, dash: null };
return ' stroke="#111" fill="none" stroke-width="' + N.mm + '"' + (N.dash ? ' stroke-dasharray="' + N.dash + '"' : "") + (M || "");
}
function G(L, M, N, O, P, Q) {
return '<text x="' + L + '" y="' + M + '" font-family="RomanS, ISOCPEUR, Arial" font-size="' + O + '" text-anchor="' + (P || "start") + '"' + (Q ? ' font-weight="bold"' : "") + ">" + x(N) + "</text>";
}
var H = [];
H.push('<line x1="4" y1="34" x2="126" y2="34"' + F("EST-EIXO") + "/>");
H.push('<rect x="10" y="26" width="110" height="16"' + F("EST-ARM-CONTORNO") + "/>");
H.push('<polyline points="12,12 12,8 118,8 118,12"' + F("EST-ARM-LONG") + "/>");
H.push(G(65, 6, r(D, { q: 2, pos: 1, bit: 10, comp: 486 }), E.notacao_barra, "middle"));
H.push('<polyline points="12,52 12,56 118,56 118,52"' + F("EST-ARM-LONG") + "/>");
H.push(G(65, 61.5, r(D, { q: 3, pos: 2, bit: 12.5, comp: 494 }), E.notacao_barra, "middle"));
for (var I = 16; I <= 114; I += 7) H.push('<line x1="' + I + '" y1="27.5" x2="' + I + '" y2="40.5"' + F("EST-ARM-ESTRIBO") + "/>");
H.push(G(65, 23.5, s(D, { q: 15, pos: 3, bit: 5, esp: 15, comp: 120 }), E.notacao_barra, "middle"));
H.push('<line x1="10" y1="47" x2="120" y2="47"' + F("EST-COTA") + "/>");
H.push('<line x1="9" y1="48" x2="11" y2="46"' + F("EST-COTA") + "/><line x1=\"119\" y1=\"48\" x2=\"121\" y2=\"46\"" + F("EST-COTA") + "/>");
H.push(G(65, 46.2, D.cotas.unidade === "cm" ? "220" : (D.cotas.unidade === "mm" ? "2200" : "2,20"), E.cota, "middle"));
H.push('<rect x="138" y="22" width="16" height="24"' + F("EST-ARM-CONTORNO") + "/>");
H.push('<rect x="140.5" y="24.5" width="11" height="19"' + F("EST-ARM-ESTRIBO") + "/>");
[[142, 26], [150, 26], [142, 42], [146, 42], [150, 42]].forEach(function (L) { H.push('<circle cx="' + L[0] + '" cy="' + L[1] + '" r="0.9" fill="#111"/>'); });
H.push(G(146, 52, "CORTE A", E.letra_corte * 0.8, "middle", true));
var J = E.nome_viga_pilar, K = E.secao_ao_lado_do_nome || J * 0.45;
H.push(G(4, 74, "V1", J, "start", true));
H.push(G(4 + J * 1.35, 74, "20/50", K, "start"));
H.push(G(4, 78.6, "ESC 1:" + (v(D).escala), Math.min(E.escala_sob_titulo, 3)));
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 165 80" width="100%" style="background:#fff">' + H.join("") + "</svg>";
}
function x(C) { return String(C).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function y(C) {
var D = a.Store;
if (!D || !D.lerPrefs) return i();
var E = D.lerPrefs(C) || {}, F = E[e];
return F && F.padrao ? j(F.padrao) : i();
}
function z(C, D) {
var E = a.Store;
if (!E || !E.lerPrefs || !E.salvarPrefs) return false;
var F = E.lerPrefs(C) || {};
F[e] = { padrao: j(D), em: Date.now() };
E.salvarPrefs(C, F);
return true;
}
function A(C) {
var D = a.Store;
if (!D || !D.lerPrefs) return false;
var E = (D.lerPrefs(C) || {})[e];
return !!(E && E.padrao);
}
var B = {
CHAVE: e, CAMPOS: c,
padraoRA: i, normPadrao: j, importarJSON: k, exportarJSON: l,
layerDe: m, linhaDe: n,
fmtBitola: p, fmtBarra: r, fmtEstribo: s,
massaLinear: t, resumoAco: u, estilo2D: v, amostraSVG: w,
ler: y, salvar: z, personalizado: A
};
a.PadraoDet = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
