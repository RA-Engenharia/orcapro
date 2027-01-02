/*RA:23e0de85a9ae74c1d110f8a78824cae4:98ad582239a408e0162cf42e4a5c8ca3*/
(function (a) {
"use strict";
function b(i) { return Object.prototype.toString.call(i) === "[object Array]" ? i : []; }
function c(i) { return i == null ? "" : String(i); }
var d = [
{
id: "arquivo", rotulo: "Arquivo", tipo: "backstage",
paineis: [
{ nome: "Projeto", comandos: [
{ id: "novo-projeto", rotulo: "Novo\nprojeto", icone: "obra", grande: true, dica: "Começa um projeto do zero: define os níveis e desenha as paredes aqui mesmo." },
{ id: "abrir-ifc", rotulo: "Abrir\nIFC", icone: "abrir", grande: true, dica: "Abre um modelo IFC exportado do Revit, ArchiCAD, SketchUp ou do nosso plugin." },
{ id: "arquivo-obra", rotulo: "Arquivo\nda obra", icone: "pasta", grande: true, dica: "Abre o arquivo da obra (.zip) que chegou no grupo: o modelo, os pontos de vista, as pranchas, a sondagem e a ficha de cada peça, de uma vez. Também aceita o pacote (.json)." },
{ id: "gerar-volumetria", rotulo: "Gerar de\ndesenho", icone: "importar", grande: true, dica: "Levanta a volumetria a partir de PDF, DWG/DXF, foto de prancha ou croqui feito à mão." },
{ id: "modelos", rotulo: "Modelos\nabertos", icone: "camadas", requer: "modelo", dica: "Federação: vários arquivos abertos juntos, com visibilidade e transparência por disciplina." },
{ id: "exemplo", rotulo: "Modelo de\nexemplo", icone: "obra", dica: "Abre um modelo de exemplo para conhecer as ferramentas." },
{ id: "remover-modelos", rotulo: "Remover\nmodelos", icone: "lixeira", requer: "modelo", dica: "Tira os modelos desta obra do visualizador. O arquivo .ifc no seu computador continua onde está." },
{ id: "p3d", rotulo: "Planta DXF\n→ 3D", icone: "importar", dica: "Reconstrói o 3D a partir da planta baixa em DXF (assistido: o sistema propõe as paredes, você confirma)." }
] },
{ nome: "Salvar e sair", comandos: [
{ id: "salvar-modelo", rotulo: "Salvar\nno projeto", icone: "salvar", requer: "modelo", dica: "Guarda o modelo e as edições dentro da obra." },
{ id: "exportar-ifc", emBreve: true, rotulo: "Exportar\nIFC", icone: "exportar", requer: "modelo", pro: true, dica: "Gera um IFC do que está aqui, para abrir em outro programa." },
{ id: "exportar-ifc4", emBreve: true, rotulo: "Exportar\nIFC4", icone: "exportar", requer: "modelo", pro: true, dica: "Gera um IFC4 do que está aqui, para programas que ainda não abrem o IFC 4.3." },
{ id: "exportar-revit", rotulo: "Enviar ao\nRevit", icone: "revit", requer: "modelo", pro: true, dica: "Manda o orçamento e o avanço para o plugin OrçaPRO dentro do Revit." }
] }
]
},
{
id: "arquitetura", rotulo: "Arquitetura",
paineis: [
{ nome: "Construir", comandos: [
{ id: "parede", rotulo: "Parede", icone: "parede", grande: true, tipo: "alterna", dica: "Desenha parede clicando dois pontos. O tipo de parede define espessura e camadas." },
{ id: "piso", rotulo: "Piso", icone: "laje", grande: true, tipo: "alterna", dica: "Cria laje/contrapiso por dois cantos." },
{ id: "pilar", rotulo: "Pilar", icone: "pilar", grande: true, tipo: "alterna", dica: "Lança pilar pela seção definida no tipo." },
{ id: "porta", emBreve: true, rotulo: "Porta", icone: "porta", grande: true, tipo: "alterna", requer: "modelo", dica: "Abre vão de porta na parede — o vão desconta da alvenaria e do revestimento." },
{ id: "janela", emBreve: true, rotulo: "Janela", icone: "janela", grande: true, tipo: "alterna", requer: "modelo", dica: "Abre vão de janela com peitoril; desconta do quantitativo e gera verga e contraverga." },
{ id: "cobertura", emBreve: true, rotulo: "Cobertura", icone: "telhado", grande: true, tipo: "alterna", requer: "modelo", dica: "Telhado por inclinação e tipo de telha." },
{ id: "editor", rotulo: "Editor", icone: "editar", dica: "Cria paredes, lajes e pilares sintéticos, move, apaga e anota — salvo com a obra." }
] },
{ nome: "Tipo", comandos: [
{ id: "tipos-parede", rotulo: "Tipos de\nparede", icone: "camadas", grande: true, dica: "Biblioteca de paredes: bloco, espessura e as camadas de acabamento de cada face." },
{ id: "editar-tipo", rotulo: "Editar\ntipo", icone: "editar", requer: "selecao", dica: "Muda o tipo do que está selecionado — vale para todos os elementos daquele tipo." },
{ id: "combinar", emBreve: true, rotulo: "Igualar\ntipo", icone: "copiar", requer: "selecao", dica: "Aplica o tipo de um elemento em outro." }
] },
{ nome: "Nível", comandos: [
{ id: "niveis", rotulo: "Níveis", icone: "niveis", grande: true, dica: "Cria e edita os níveis do projeto. Cada elemento pertence a um nível." },
{ id: "nivel-atual", rotulo: "Nível\natual", icone: "alvo", tipo: "menu", dica: "Escolhe em que nível o próximo elemento vai nascer." },
{ id: "plano-trabalho", emBreve: true, rotulo: "Plano de\ntrabalho", icone: "planta", dica: "Altura de referência para desenhar." }
] }
]
},
{
id: "alvenaria", rotulo: "Alvenaria",
paineis: [
{ nome: "Bloco", comandos: [
{ id: "familia-bloco", rotulo: "Família\ndo bloco", icone: "bloco", grande: true, dica: "Escolhe a família modular de bloco de concreto e as peças disponíveis." },
{ id: "modular", rotulo: "Modular\nparedes", icone: "regua", grande: true, requer: "modelo", dica: "Ajusta os comprimentos para fechar em bloco inteiro, evitando recorte." },
{ id: "junta", rotulo: "Junta e\ncompensador", icone: "ajustes", requer: "modelo", dica: "Afina a junta dentro da faixa aceitável para dispensar bolacha; se não fechar, encaixa a bolacha." }
] },
{ nome: "Paginação", comandos: [
{ id: "paginar-alvenaria", rotulo: "Paginar\nalvenaria", icone: "grade", grande: true, requer: "modelo", dica: "Distribui as peças fiada a fiada, com amarração nos encontros em L, T e X." },
{ id: "elevacoes", rotulo: "Elevações\nde parede", icone: "prancha", grande: true, requer: "modelo", dica: "Gera a prancha de elevação de cada parede, com peças numeradas e lista de material." },
{ id: "alvenaria-assentada", rotulo: "Alvenaria\nassentada", icone: "grade", requer: "modelo", dica: "Mostra a parede crua como é executada: cada bloco com os furos na posição real, fiadas, juntas de 1 cm, amarração nos cantos e encontros, verga e contraverga. De longe volta o desenho com a textura." },
{ id: "blocok", rotulo: "Plantas\nBlocok", icone: "prancha", requer: "modelo", dica: "Plantas executivas Blocok: a prancha de cada parede com as placas 90×90 numeradas e a tabela de material." }
] },
{ nome: "Alvenaria estrutural", comandos: [
{ id: "alv-pecas", rotulo: "Peças do\nbloco", icone: "bloco", grande: true, dica: "As peças soltas de cada família de bloco estrutural (inteiro, meio, canaleta U, meia canaleta, canaleta J e compensadora) para ver e colocar à mão. A família da parede vem do tipo dela (Arquitetura › Parede, grupos Bloco de concreto estrutural)." },
{ id: "graute", emBreve: true, rotulo: "Paredes e\ngraute", icone: "estrutura", requer: "modelo", dica: "Alvenaria estrutural: pontos de graute e armadura vertical, com m³ e kg." },
{ id: "alv-vergas", rotulo: "Vergas e\ncontravergas", icone: "grade", requer: "modelo", dica: "Mostra a verga e a contraverga de cada vão das paredes de bloco estrutural: comprimento, apoio de cada lado, canaleta grauteada e graute." },
{ id: "alv-cinta", rotulo: "Cinta e\ncanaleta J", icone: "bloco", requer: "modelo", dica: "Mostra a cinta de respaldo de cada parede: canaleta J onde a laje chega de um lado só, canaleta U nas demais, com metros e o que conferir." },
{ id: "alv-estrutural", rotulo: "Calcular\nalvenaria", icone: "graute", requer: "modelo", dica: "Alvenaria estrutural: cargas das lajes e do vento em cada parede, bloco de cada pavimento, graute, ferro e vergas, com o memorial de cálculo e o caderno de montagem (1ª e 2ª fiadas, elevações, detalhes e quadros)." },
{ id: "alv-arrimo", rotulo: "Contenção e\nreservatório", icone: "estrutura", dica: "Parede de bloco estrutural que segura terra, ou reservatório de água: empuxo pelo solo escolhido ou pela sondagem, ferro, base, esforços em cores, memorial e prancha." },
{ id: "alv-caderno", rotulo: "Caderno de\nmontagem", icone: "prancha", requer: "modelo", dica: "Calcula com os dados guardados desta obra e gera o caderno de montagem: fiadas, fiada de respaldo, elevações, detalhes e quadros de peças." }
] },
{ nome: "Conferência", comandos: [
{ id: "conferir-modulacao", rotulo: "Conferir\nmodulação", icone: "checklist", grande: true, dica: "Aponta onde a parede não fecha na modulação e o que fazer. Não precisa de modelo aberto." },
{ id: "peso-alvenaria", rotulo: "Peso por\nparede", icone: "balanca", dica: "Peso das peças por parede. Vem pré-definido de catálogo e você troca pelo peso do seu fornecedor." }
] }
]
},
{
id: "acabamentos", rotulo: "Acabamentos",
paineis: [
{ nome: "Parede", comandos: [
{ id: "parede-cebola", rotulo: "Camadas\nda parede", icone: "cebola", grande: true, dica: "Transforma a parede crua em parede executiva: chapisco, emboço, reboco, massa, pintura ou revestimento, face por face. Mexeu numa espessura, a parede recalcula na hora." },
{ id: "presets-acabamento", rotulo: "Padrões\nprontos", icone: "estrela", grande: true, dica: "Os acabamentos mais usados no Brasil, prontos para aplicar." },
{ id: "aplicar-ambiente", emBreve: true, rotulo: "Aplicar por\nambiente", icone: "ambiente", requer: "modelo", dica: "Define o acabamento de um ambiente inteiro de uma vez." }
] },
{ nome: "Piso e revestimento", comandos: [
{ id: "paginar-piso", rotulo: "Paginar\npiso", icone: "grade", grande: true, requer: "modelo", dica: "Escolha o ambiente modelado: o contorno sai das paredes (face, portas, pilares) e as configurações aparecem lado a lado com menor recorte, peças, perda e cortadas — a mais eficiente vem marcada. Aplicada, aparece na planta baixa e no 3D. Também no botão direito do ambiente." },
{ id: "paginar-parede", rotulo: "Paginar\nrevestimento", icone: "azulejo", grande: true, requer: "modelo", dica: "Selecione as paredes (clique, Ctrl+clique ou caixa) ou escolha o ambiente: cada face voltada para o cômodo é paginada, descontando os vãos. Com a mesma peça do piso, a junta vertical sobe da junta do piso." },
{ id: "pranchas-paginacao", rotulo: "Pranchas de\npaginação", icone: "prancha", requer: "modelo", dica: "As pranchas das paginações aplicadas no modelo (piso com o ponto de partida e cada parede em elevação, com as peças a comprar) para o pedreiro." }
] }
]
},
{
id: "anotar", rotulo: "Anotar",
paineis: [
{ nome: "Medir", comandos: [
{ id: "medir", rotulo: "Trena", icone: "medir", grande: true, tipo: "alterna", requer: "modelo", dica: "Mede a distância entre dois pontos do modelo." },
{ id: "area", rotulo: "Área", icone: "area", grande: true, tipo: "alterna", requer: "modelo", dica: "Mede área por um contorno de pontos." },
{ id: "angulo", rotulo: "Ângulo", icone: "angulo", grande: true, tipo: "alterna", requer: "modelo", dica: "Mede o ângulo entre duas direções." },
{ id: "snap", rotulo: "Snap", icone: "ima", tipo: "menu", dica: "Onde a medição se agarra: vértice, meio da aresta, aresta, interseção." },
{ id: "limpar-medidas", rotulo: "Apagar\nmedidas", icone: "lixeira", requer: "modelo", dica: "Apaga todas as cotas medidas com a trena, a área e o ângulo." }
] },
{ nome: "Rede (tubos)", comandos: [
{ id: "cota", rotulo: "Cotar\ntubo", icone: "regua", grande: true, requer: "modelo", dica: "Toque num tubo e o comprimento dele aparece em cima da peça — o número vem do IFC, não é medido na tela." },
{ id: "cota-iguais", rotulo: "Cotar\niguais", icone: "camadas", requer: "modelo", dica: "Cota todos os trechos iguais ao último tocado." },
{ id: "cota-todas", rotulo: "Cotar a\nrede toda", icone: "grade", requer: "modelo", dica: "Cota a rede inteira que estiver à vista." },
{ id: "cota-numerar", rotulo: "Numerar\nrede", icone: "lista", requer: "modelo", dica: "Numera os tubos seguindo o encadeamento da rede (R01-T001…)." },
{ id: "cota-planilha", rotulo: "Planilha\nda rede", icone: "planilha", requer: "modelo", dica: "Baixa a relação dos tubos por ramal: número, comprimento e a conexão de cada ponta." },
{ id: "cota-limpar", rotulo: "Limpar\ncotas", icone: "lixeira", requer: "modelo", dica: "Apaga as cotas da rede." }
] },
{ nome: "Documentar", comandos: [
{ id: "cotas-auto", rotulo: "Cotas\nautomáticas", icone: "regua", grande: true, requer: "modelo", dica: "Gera as cadeias de cota da planta." },
{ id: "anotacao", rotulo: "Anotação", icone: "nota", tipo: "alterna", requer: "modelo", dica: "Marca um ponto do modelo com um texto." },
{ id: "foto", rotulo: "Foto da\nvista", icone: "camera", requer: "modelo", dica: "Captura a vista atual com carimbo para relatório." },
{ id: "pranchas", rotulo: "Pranchas\ndo projeto", icone: "prancha", grande: true, dica: "Folhas A0 a A4 com o carimbo da empresa e as vistas do modelo (com as cotas de cada ponto de vista) — e as pranchas que vieram no pacote da obra." }
] }
]
},
{
id: "analisar", rotulo: "Analisar",
paineis: [
{ nome: "Compatibilizar", comandos: [
{ id: "clash", rotulo: "Interfe-\nrências", icone: "clash", grande: true, requer: "modelo", dica: "Acha choque entre disciplinas: hidráulica x elétrica x estrutura." },
{ id: "conferir-ids", rotulo: "Requisitos\n(IDS)", icone: "checklist", grande: true, requer: "modelo", dica: "Confere o modelo contra um arquivo IDS ou o Anexo Nacional BIM (em consulta pública) e mostra o que falta em cada peça." },
{ id: "planta", rotulo: "Planta\nbaixa", icone: "planta", grande: true, tipo: "alterna", requer: "modelo", dica: "Corta o modelo na altura da planta." },
{ id: "corte", rotulo: "Corte", icone: "corte", grande: true, tipo: "alterna", requer: "modelo", dica: "Plano de corte livre, em qualquer ângulo." },
{ id: "corte-tecnico", rotulo: "Corte\ntécnico", icone: "prancha", requer: "modelo", dica: "Vira o corte num desenho técnico em preto e branco, com hachura." }
] },
{ nome: "Tempo e custo", comandos: [
{ id: "quatro-d", rotulo: "4D\nSimulação", icone: "calendario", grande: true, requer: "modelo", dica: "A obra subindo dia a dia no calendário do cronograma (estilo TimeLiner): atividades, críticas, atrasos com o avanço real, filtros, curva S e o 3D em outra janela." },
{ id: "seis-d", rotulo: "6D/7D\nCiclo de vida", icone: "ciclo", grande: true, requer: "modelo", pro: true, dica: "Operação e manutenção do que foi construído." },
{ id: "curva-s", rotulo: "Curva S", icone: "grafico", requer: "modelo", dica: "Avanço planejado x real no tempo — no painel da Simulação 4D." }
] },
{ nome: "Canteiro", comandos: [
{ id: "estrutural", rotulo: "Projeto\nestrutural", icone: "estrutura", grande: true, dica: "Lê o PDF do projeto estrutural: a vista de cada sapata, pilar e viga como está no projeto, a armação, o cobrimento e a lista de material — para executar sem prancha." },
{ id: "detalhe-peca", rotulo: "Detalhe da\npeça", icone: "prancha", requer: "selecao", dica: "Abre o detalhe da peça selecionada no 3D (pelo carimbo OrcaPRO_Detalhe): a ficha do arquivo da obra — desenho, cálculo, prancha — ou a vista do projeto estrutural." },
{ id: "sondagem", rotulo: "Sondagem\n3D", icone: "niveis", grande: true, dica: "O boletim SPT dentro do sistema: o solo debaixo da obra em 3D, o relatório camada por camada com o plano descendo junto, e o simulador de até onde a estaca tem de ir para a carga do pilar." }
] }
]
},
{
id: "quantitativos", rotulo: "Quantitativos",
paineis: [
{ nome: "Levantar", comandos: [
{ id: "qto", rotulo: "Quantitativos\ndo modelo", icone: "calculadora", grande: true, requer: "modelo", dica: "Levanta as quantidades direto da geometria, por categoria." },
{ id: "eap", rotulo: "Gerar\norçamento", icone: "ia", grande: true, requer: "modelo", dica: "O agente monta a EAP e casa cada serviço com a base de preços — sem inventar código." },
{ id: "insumos-modelo", rotulo: "Insumos\ndo modelo", icone: "insumo", requer: "modelo", dica: "Todo insumo gasto: blocos, argamassa, graute, aço, tinta, cerâmica, rejunte." },
{ id: "req-bim", rotulo: "Requisitar\nmaterial", icone: "estoque", requer: "modelo", dica: "Levanta as peças do modelo por família, casa com o banco de insumos e monta a requisição de material." },
{ id: "familias", rotulo: "Banco de\nfamílias", icone: "tabela", dica: "Famílias salvas do modelo para reusar em qualquer projeto." }
] },
{ nome: "Conferir", comandos: [
{ id: "peso-total", rotulo: "Peso por\nnível", icone: "balanca", grande: true, requer: "modelo", dica: "Peso por parede, por nível e total." },
{ id: "rastrear", rotulo: "Rastrear no\norçamento", icone: "buscar", requer: "selecao", dica: "Do elemento 3D até a linha do orçamento — e de volta." }
] },
{ nome: "Equipamentos", comandos: [
{ id: "equipamentos", rotulo: "Equipamentos\ne garantias", icone: "checklist", grande: true, previa: "ativos", requer: "modelo", dica: "A ficha do que foi instalado: de quem veio, até quando tem garantia e onde fica no modelo." }
] }
]
},
{
id: "icamento", rotulo: "Içamento",
paineis: [
{ nome: "Peso", comandos: [
{ id: "peso-pecas", rotulo: "Peso das\npeças", icone: "balanca", grande: true, requer: "modelo", dica: "Quanto pesa cada peça, em kg e em kN, e quanto ela representa do peso próprio da obra. Junta peças clicando no modelo ou por tipo e tira o relatório." },
{ id: "peso-coletar", rotulo: "Selecionar\nclicando", icone: "alvo", grande: true, tipo: "alterna", requer: "modelo", dica: "Ligado: cada clique numa peça do modelo entra (ou sai) da seleção de peso. Desligue para voltar a selecionar uma peça só." },
{ id: "peso-tipo", rotulo: "Selecionar\npor tipo", icone: "camadas", requer: "modelo", dica: "Todos os pilares, todos os vidros, todas as peças de um material ou de uma família — de uma vez." },
{ id: "peso-relatorio", rotulo: "Relatório\nde peso", icone: "planilha", requer: "modelo", dica: "Planilha e folha para imprimir: peso de cada peça, por tipo e da seleção, com a origem de cada número." }
] },
{ nome: "Plano de içamento", comandos: [
{ id: "icar-equipamento", rotulo: "Guindaste\ne munck", icone: "guindaste", grande: true, requer: "modelo", dica: "Escolhe o equipamento pela carga, pelo raio e pela altura, com a tabela de carga do fabricante." },
{ id: "icar-posicao", rotulo: "Posição do\nequipamento", icone: "caminhao", grande: true, requer: "modelo", dica: "Marca no projeto onde o guindaste ou o caminhão munck fica parado." },
{ id: "icar-pontos", rotulo: "Pontos de\niçamento", icone: "alvo", requer: "modelo", dica: "Onde vão as alças de içamento e por onde passa a linha de içamento de cada peça." },
{ id: "icar-vento", rotulo: "Vento no\nlocal", icone: "vento", requer: "modelo", dica: "Vento da cidade da obra pela NBR 6123, para liberar ou suspender o içamento." },
{ id: "icar-simular", rotulo: "Simular\niçamento", icone: "guindaste", requer: "modelo", dica: "O içamento passo a passo no 3D, com o equipamento modelado." },
{ id: "icar-plano", rotulo: "Plano de\nrigging", icone: "prancha", requer: "modelo", dica: "Memorial de cálculo, planilha de cargas, vistas e cortes, documentos do equipamento e do operador." }
] }
]
},
{
id: "vista", rotulo: "Vista",
paineis: [
{ nome: "Navegar", comandos: [
{ id: "home", rotulo: "Enquadrar\ntudo", icone: "casa", grande: true, requer: "modelo", dica: "Volta a ver o modelo inteiro." },
{ id: "orbita", rotulo: "Órbita", icone: "ciclo", grande: true, requer: "modelo", dica: "Gira em volta do modelo com o mouse (o modo de sempre). Sai do modo de voo." },
{ id: "voo", rotulo: "Modo de\nvoo", icone: "voo", grande: true, tipo: "alterna", requer: "modelo", dica: "Anda pelo modelo com o teclado, como num jogo." },
{ id: "nav-mouse", rotulo: "Só com\no mouse", icone: "mouse", grande: true, tipo: "alterna", requer: "modelo", dica: "Para apresentar: anda, sobe, rodeia o prédio ou uma peça e muda a velocidade só com o mouse comum. Tecla N." },
{ id: "pessoa", rotulo: "Pessoa\nno projeto", icone: "caminhar", grande: true, tipo: "alterna", requer: "modelo", dica: "Uma pessoa anda pela casa, abre e fecha as portas, senta no sofá, e a câmera acompanha. Você escolhe o caminho, a roupa e as cores." },
{ id: "mesa", rotulo: "Modo\nmesa", icone: "cadeado", grande: true, tipo: "alterna", requer: "modelo", dica: "Para o tablet ou a tela deitada na mesa: o 3D ocupa a tela, as ferramentas ficam numa barra ao lado e a câmera fica travada (encostar a mão não gira nem dá zoom)." },
{ id: "imersivo", rotulo: "Realidade\nvirtual", icone: "vr", grande: true, requer: "modelo", pro: true, dica: "Entra no modelo em escala 1:1, pelo celular ou visor." },
{ id: "ultra", rotulo: "Qualidade\nultra", icone: "estrela", tipo: "alterna", requer: "modelo", dica: "Nitidez máxima (usa mais a placa de vídeo)." },
{ id: "atalhos", rotulo: "Atalhos", icone: "teclado", dica: "Todos os atalhos do BIM: teclado, atalhos de duas letras, mouse, controle de Xbox e os botões novos das telas, com “Baixar PDF”. Também pela tecla ?." }
] },
{ nome: "Exibir", comandos: [
{ id: "visibilidade", rotulo: "Visibilidade", icone: "olho", grande: true, requer: "modelo", dica: "Isola, oculta e usa raio-X na seleção." },
{ id: "pavimentos", rotulo: "Pavimentos", icone: "niveis", grande: true, requer: "modelo", dica: "Isola um pavimento do modelo importado." },
{ id: "sistemas", rotulo: "Cores por\nsistema", icone: "paleta", requer: "modelo", dica: "Pinta por sistema hidrossanitário ou disciplina." },
{ id: "conjuntos", rotulo: "Conjuntos\nde seleção", icone: "alvo", requer: "modelo", dica: "Monta \u201Ctubos de água fria do térreo\u201D por regra e usa isso no lugar de clicar peça por peça." },
{ id: "disciplinas", rotulo: "Disciplinas\ne etapas", icone: "camadas", grande: true, requer: "modelo", dica: "Só a fundação, só a armação, só os painéis de parede, só os pilares e vigas de madeira: filtra o modelo por disciplina ou etapa construtiva, com raio-X e cores." },
{ id: "estilo", rotulo: "Estilo de\nexibição", icone: "pincel", tipo: "menu", dica: "Sombreado, linhas, desenho técnico." },
{ id: "caixa-corte", rotulo: "Caixa de\ncorte", icone: "corte", grande: true, tipo: "alterna", requer: "modelo", dica: "Liga a caixa de corte da vista ativa: puxe as setas azuis de cada face para cortar o modelo de cima, de baixo e dos lados." },
{ id: "ortogonal", rotulo: "Ortogonal", icone: "grade", tipo: "alterna", requer: "modelo", dica: "Vista ortogonal (sem perspectiva) na vista ativa — também no botão direito do ViewCube." },
{ id: "contorno-linhas", rotulo: "Linhas de\ncontorno", icone: "desLinha", tipo: "alterna", requer: "modelo", dica: "Liga e desliga as linhas finas de contorno das peças no 3D (arestas de 1 px por cima do sombreado). Só gráfico: não muda o modelo. Fica lembrado neste aparelho." },
{ id: "materiais", rotulo: "Materiais\nrealistas", icone: "azulejo", tipo: "alterna", requer: "modelo", dica: "Veste as peças com a textura do material (tijolo, madeira, telha, concreto, porcelanato…) na escala real. Liga sozinho quando o IFC traz as texturas; usa mais a placa de vídeo." }
] },
{ nome: "Janelas", comandos: [
{ id: "nova-vista", rotulo: "Nova vista\n3D", icone: "mais", grande: true, requer: "modelo", dica: "Duplica a vista 3D numa aba nova, com câmera, caixa de corte e ViewCube próprios. A peça selecionada numa aparece em todas." },
{ id: "lado-a-lado", rotulo: "Vistas lado\na lado", icone: "grade", grande: true, tipo: "alterna", dica: "Mostra as vistas abertas lado a lado — para analisar o projeto de vários ângulos ao mesmo tempo." },
{ id: "tamanho-ui", rotulo: "Tamanho da\ninterface", icone: "expandir", dica: "Letras e botões do BIM menores ou maiores (100% → 90% → 80% → 110%). O 3D não muda." }
] },
{ nome: "Colaborar", comandos: [
{ id: "reuniao", rotulo: "Reunião no\nmodelo", icone: "obra", grande: true, requer: "modelo", pro: true, dica: "Várias pessoas dentro do mesmo modelo, com voz." },
{ id: "compartilhar", rotulo: "Compartilhar\nlink", icone: "link", requer: "modelo", dica: "Manda o modelo por link ou QR para abrir no celular." },
{ id: "vistas", rotulo: "Pontos de\nvista", icone: "camera", requer: "modelo", dica: "Salva o ângulo, o que está visível e o comentário — e exporta em BCF para o projetista abrir no Revit." },
{ id: "tarefas4d", rotulo: "Cronograma\n4D", icone: "calendario", requer: "modelo", dica: "A obra sobe com o SEU cronograma, não com o automático: datas previstas e reais, atraso sem piscar, e importação de CSV ou MS Project." }
] }
]
}
];
var e = {
ABAS: d,
_st: { aba: "arquitetura", ativos: {}, desabilitados: {}, ctx: { modelo: false, selecao: false, obra: false, pro: false } },
abas: function () {
return d.map(function (i) { return { id: i.id, rotulo: i.rotulo, tipo: i.tipo || "normal" }; });
},
abaAtiva: function () { return this._st.aba; },
aba: function (i) {
for (var j = 0; j < d.length; j++) if (d[j].id === i) return d[j];
return null;
},
comando: function (i) {
for (var j = 0; j < d.length; j++) {
var k = b(d[j].paineis);
for (var l = 0; l < k.length; l++) {
var m = b(k[l].comandos);
for (var n = 0; n < m.length; n++) {
if (m[n].id === i) return m[n];
var o = b(m[n].itens);
for (var p = 0; p < o.length; p++) if (o[p].id === i) return o[p];
}
}
}
return null;
},
ids: function () {
var i = [];
d.forEach(function (j) {
b(j.paineis).forEach(function (k) {
b(k.comandos).forEach(function (l) {
i.push(l.id);
b(l.itens).forEach(function (m) { i.push(m.id); });
});
});
});
return i;
},
irPara: function (i) {
if (!this.aba(i)) return false;
this._st.aba = i; return true;
},
ativo: function (i) { return !!this._st.ativos[i]; },
setAtivo: function (i, j) {
var k = this.comando(i);
if (!k) return false;
if ((k.tipo || "botao") !== "alterna") return false;
if (j) this._st.ativos[i] = true; else delete this._st.ativos[i];
return true;
},
_EXCLUSIVOS: ["medir", "area", "angulo", "parede", "piso", "pilar", "porta", "janela", "cobertura", "anotacao"],
ligarExclusivo: function (i) {
var j = this, k = false;
this._EXCLUSIVOS.forEach(function (l) { if (l !== i && j._st.ativos[l]) { delete j._st.ativos[l]; k = true; } });
if (this.setAtivo(i, true)) k = true;
return k;
},
desligarTodas: function () {
var i = this, j = 0;
Object.keys(this._st.ativos).forEach(function (k) { var l = i.comando(k); if (l && l.persistente) return; delete i._st.ativos[k]; j++; });
return j;
},
setContexto: function (i) {
var j = this._st.ctx;
if (!i) return j;
["modelo", "selecao", "obra", "pro"].forEach(function (k) { if (i[k] != null) j[k] = !!i[k]; });
if (i.fatos !== undefined) j.fatos = i.fatos;
return j;
},
contexto: function () { return this._st.ctx; },
visivel: function (i) {
if (!i || !i.previa) return true;
try { var j = a.BimPrevia; return !!(j && typeof j[i.previa] === "function" && j[i.previa]()); } catch (k) { return false; }
},
disponibilidade: function (i, j) {
var k = this.comando(i), l = this;
if (!k && this.substituto && this.substituto(i)) return this.disponibilidade(this.substituto(i), j);
if (!k) return { ok: false, motivo: "Comando não existe." };
if (!this.visivel(k)) return { ok: false, motivo: "Recurso em prévia — ligue a prévia do modelador." };
if (this._st.desabilitados[i]) return { ok: false, motivo: this._st.desabilitados[i] };
if (k.emBreve) return { ok: false, emBreve: true,
motivo: "Ainda não está pronto — está no roteiro. Clique para ver o que já dá para fazer no lugar." };
var m = this._st.ctx;
j = j || c(k.rotulo).replace(/-\n/g, "-").replace(/\n/g, " ");
if (k.pro && !m.pro) return { ok: false, motivo: "Disponível no plano PRO." };
if (k.requer === "modelo" && !m.modelo) return { ok: false, motivo: "Abra ou gere um modelo primeiro." };
if (k.requer === "selecao" && !m.selecao) return { ok: false, motivo: "Selecione um elemento no modelo (dois cliques)." };
if (k.requer === "obra" && !m.obra) return { ok: false, motivo: "Escolha a obra no alto da tela." };
var n = a.BimDisponivel;
if (n && m.fatos && !this._st.ativos[i]) {
var o = "", p = "";
try {
var q = typeof m.fatos === "function" ? m.fatos() : m.fatos;
o = n.motivo(i, q, j);
if (o && n.destino) p = n.destino(i, q);
} catch (u) { o = o || ""; }
if (o) return p ? { ok: false, motivo: o, destino: p } : { ok: false, motivo: o };
}
if (k.tipo === "menu" && b(k.itens).length) {
var r = "", s = "", t = b(k.itens).some(function (u) {
if (!l.visivel(u)) return false;
var v = l.disponibilidade(u.id, j);
if (v.ok || v.emBreve || l._st.ativos[u.id]) return true;
if (!r) { r = v.motivo; s = v.destino || ""; }
return false;
});
if (!t && r) return s ? { ok: false, motivo: r, destino: s } : { ok: false, motivo: r };
}
return { ok: true, motivo: "" };
},
desabilitar: function (i, j) {
if (!this.comando(i)) return false;
if (j) this._st.desabilitados[i] = String(j); else delete this._st.desabilitados[i];
return true;
},
naDisciplina: function (i, j) {
try { var k = a.BimDisciplinas; return !k || !i || k.mostra(i.id, j); } catch (l) { return true; }
},
abasVisiveis: function () {
var i = this, j = a.BimDisciplinas, k = false;
try { k = !!(j && j.filtrando()); } catch (l) { k = false; }
if (!k) return this.abas();
return d.filter(function (l) {
return l.tipo === "backstage" || b(l.paineis).some(function (m) {
return b(m.comandos).some(function (n) { return i.visivel(n) && i.naDisciplina(n, l.id); });
});
}).map(function (l) { return { id: l.id, rotulo: j.rotuloAba(l.id, l.rotulo), tipo: l.tipo || "normal" }; });
},
render: function (i) {
var j = this;
var k = this.aba(i || this._st.aba);
if (!k) return null;
var l = function (m) { return j.visivel(m) && j.naDisciplina(m, k.id); };
return {
id: k.id, rotulo: k.rotulo, tipo: k.tipo || "normal",
paineis: b(k.paineis).filter(function (m) { return b(m.comandos).some(l); }).map(function (m) {
return {
nome: m.nome,
comandos: b(m.comandos).filter(l).map(function (n) {
var o = j.disponibilidade(n.id);
return {
id: n.id, rotulo: c(n.rotulo), linhas: c(n.rotulo).split("\n"),
icone: n.icone || "quadrado", dica: c(n.dica),
tipo: n.tipo || "botao", grande: n.grande !== false && !!n.grande,
pro: !!n.pro, ativo: j.ativo(n.id), habilitado: o.ok, motivo: o.motivo,
emBreve: !!n.emBreve,
itens: b(n.itens).map(function (p) {
var q = j.disponibilidade(p.id);
return { id: p.id, rotulo: c(p.rotulo), icone: p.icone || "", dica: c(p.dica), ativo: j.ativo(p.id), habilitado: q.ok, motivo: q.motivo };
})
};
})
};
})
};
},
buscar: function (i) {
var j = c(i).toLowerCase().trim();
if (!j) return [];
var k = [], l = this;
d.forEach(function (m) {
b(m.paineis).forEach(function (n) {
b(n.comandos).forEach(function (o) {
var p = (c(o.rotulo).replace(/\n/g, " ") + " " + c(o.dica) + " " + m.rotulo + " " + n.nome).toLowerCase();
if (p.indexOf(j) >= 0 && l.visivel(o)) {
k.push({ id: o.id, rotulo: c(o.rotulo).replace(/\n/g, " "), aba: m.id, abaRotulo: m.rotulo, painel: n.nome, habilitado: l.disponibilidade(o.id).ok });
}
});
});
});
return k;
},
limpar: function () {
this._st.ativos = {}; this._st.desabilitados = {};
this._st.ctx = { modelo: false, selecao: false, obra: false, pro: false };
this._st.aba = "arquitetura";
}
};
var f = d, g = d;
var h = function (i, j, k, l) { return { id: i, rotulo: j, icone: k, grande: true, emBreve: true, dica: l }; };
e.NOVOS = {
"viga": { id: "viga", rotulo: "Viga", icone: "estrutura", grande: true, dica: "Viga de dois cliques, seção 14 × 40, com o topo no topo da parede. Dá para digitar o comprimento. Volume e forma no quantitativo." },
"fundacao": h("fundacao", "Fundação", "laje", "Sapata, bloco e estaca — fase B2 do modelador."),
"componentes": { id: "componentes", rotulo: "Componentes", icone: "lista", grande: true, previa: "modelador", tipo: "alterna", dica: "Tudo do hidrossanitário num só lugar: tubos, conexões, registros e válvulas, louças, ralos e caixas, reservatórios, equipamentos e templates — com busca, ficha técnica, portas (entrada/saída, DN, junta) e Inserir. Atalho CM. Para forçar uma conexão num nó, escolha-a aqui e clique no nó." },
"tubo": h("tubo", "Tubo", "link", "Tubo por diâmetro e material, com inclinação — fase B5."),
"conexao": h("conexao", "Conexão", "ciclo", "Joelho, tê e redução automáticos — fase B5."),
"aparelho": h("aparelho", "Aparelho\nsanitário", "ambiente", "Louças, ralos e caixas — fase B5."),
"eletroduto": h("eletroduto", "Eletroduto", "vento", "Eletrodutos, caixas e dutos — fase B5."),
"extrusao": h("extrusao", "Extrusão", "bloco", "Qualquer contorno vira volume — fase B4."),
"revolucao": h("revolucao", "Revolução", "ciclo", "Volume por giro de um perfil — fase B4."),
"varredura": h("varredura", "Varredura", "regua", "Perfil que corre por um caminho — fase B4."),
"unir": h("unir", "Unir", "mais", "Junta dois volumes num só — fase B4."),
"subtrair": h("subtrair", "Subtrair", "corte", "Recorta um volume pelo outro — fase B4."),
"empurrar": h("empurrar", "Empurrar\ne puxar", "expandir", "Puxa uma face, como no SketchUp — fase B4."),
"templates": { id: "templates", rotulo: "Template\n.optpl", icone: "prancha", grande: true, dica: "Salvar este projeto como TEMPLATE OrçaPRO (.optpl: níveis, famílias, estilos das vistas) ou começar um projeto a partir de um." },
"familias-param": { id: "familias-param", rotulo: "Famílias\nparamétricas", icone: "familia", grande: true, dica: "A biblioteca de famílias paramétricas (RA, suas e importadas): escolher o tipo, colocar no modelo, editar, exportar .opfam." },
"editor-familia": { id: "editor-familia", rotulo: "Nova\nfamília", icone: "editar", grande: true, dica: "Criar uma família paramétrica: parâmetros de tipo e instância, fórmulas, tipos, geometria, vão e quantitativo." },
"orc-vivo": { id: "orc-vivo", rotulo: "Orçamento em\ntempo real", icone: "dinheiro", grande: true, tipo: "alterna", dica: "Abre ao lado do 3D o custo por disciplina, só das que já existem no modelo. Colocou, mudou ou apagou uma peça, o valor acompanha e diz quanto somou ou tirou. Clique para abrir em etapas, itens, quantidades e preço unitário; pode ir para outra janela, no segundo monitor." },
"orc-modelo": { id: "orc-modelo", rotulo: "Orçamento\ndo modelo", icone: "calculadora", grande: true, dica: "O modelo já orçado: cada peça com composição SINAPI soma custo MO/MAT/EQ, horas de cada função, prazo com a equipe e peso — e o botão cria o orçamento da obra com os itens." },
"componente": { id: "componente", rotulo: "Componente", icone: "familia", grande: true, dica: "Colocar uma família (mobiliário, louça, equipamento, pilar…). Escolha o tipo na biblioteca e clique no modelo." },
"acervo": { id: "acervo", rotulo: "Acervo", icone: "familia", grande: true, dica: "NativBIM Acervo: móveis, louças, luminárias, esquadrias e equipamentos prontos — busque a peça e arraste para o modelo (ou clique e coloque)." },
"enviar-sketchup": { id: "enviar-sketchup", rotulo: "SketchUp", icone: "exportar", grande: true, requer: "modelo", dica: "Enviar para o SketchUp: grava o arquivo .orcapro-su.json com o que foi modelado aqui e TUDO de cada peça (parâmetros das Propriedades, classe IFC, fase, marca, comentários, código de orçamento, nível, ambiente), materiais com cor e as famílias como componentes. No SketchUp, Extensões › OrçaPRO › Importar do OrçaPRO (extensão baixada em Importar de outros programas › SketchUp)." },
"salvar-opbim": { id: "salvar-opbim", rotulo: "Salvar\n.opbim", icone: "salvar", grande: true, dica: "Salvar o PROJETO OrçaPRO (.opbim): o que foi modelado aqui, as famílias usadas, níveis, plantas e cortes e os IFC vinculados — um arquivo para mandar a outro usuário." },
"abrir-opbim": { id: "abrir-opbim", rotulo: "Abrir\n.opbim", icone: "abrir", grande: true, dica: "Abrir um Projeto OrçaPRO (.opbim) recebido: entra o modelo, as famílias, os níveis e as vistas." },
"importar-outros": { id: "importar-outros", rotulo: "Importar de\noutros programas", icone: "importar", grande: true, dica: "Revit, SketchUp, AutoCAD (DWG/DXF), glTF/GLB, OBJ, STL e IFC: o que dá para trazer de cada um e como." },
"materiais-proj": h("materiais-proj", "Materiais\ndo projeto", "paleta", "Biblioteca de materiais do projeto — fase B6."),
"planta-2d": { id: "planta-2d", rotulo: "Planta\nbaixa", icone: "planta", grande: true, dica: "Planta baixa em desenho técnico: o que o plano corta em linha grossa, o resto em linha fina, com cotas. Abre numa aba; os parâmetros ficam em Propriedades." },
"corte-2d": { id: "corte-2d", rotulo: "Corte\nA, B, C…", icone: "corte", grande: true, dica: "Trace o corte com dois cliques na planta. Ele ganha a próxima letra, abre numa aba e fica em Navegador de projeto › Cortes." },
"quant-ilustrado": { id: "quant-ilustrado", rotulo: "Quantitativo\nilustrado", icone: "tabela", grande: true, requer: "modelo", dica: "Caderno com a imagem de cada família, descrição, dimensões e quantidades do projeto inteiro." },
"max-3d": { id: "max-3d", rotulo: "Só o 3D", icone: "expandir", grande: true, dica: "O 3D ocupa a tela inteira; as análises continuam na gaveta lateral. Esc volta." },
"janela-3d": { id: "janela-3d", rotulo: "3D em outra\njanela", icone: "abrir", grande: true, dica: "Abre o 3D desta obra numa janela própria (2º monitor ou projetor)." },
"ceu": { id: "ceu", rotulo: "Céu", icone: "nuvem", tipo: "alterna", dica: "Céu com nuvens atrás do modelo no 3D. Clique de novo para voltar ao fundo de antes. O fim de tarde fica em Propriedades › Gráficos › Fundo." },
"grade": { id: "grade", rotulo: "Grade", icone: "grade", tipo: "alterna", dica: "Liga e desliga a grade do chão (tecla G)." },
"paineis": { id: "paineis", rotulo: "Organizar\npainéis", icone: "camadas", grande: true, dica: "Põe Propriedades, Navegador e a janela da direita de volta no lugar e no tamanho padrão." },
"pele-revit": { id: "pele-revit", rotulo: "Estilo clássico", icone: "revit", tipo: "alterna", dica: "Troca a pele do BIM para o cinza clássico (fita clara). Os comandos e os painéis são os mesmos." },
"familia-ia": { id: "familia-ia", rotulo: "Família\npor IA", icone: "ia", grande: true, dica: "Descreva a peça ou anexe planta, corte, isométrico ou foto: a IA monta a família paramétrica, o OrçaPRO confere e ela abre no editor para você revisar e salvar." },
"render-ia": { id: "render-ia", rotulo: "Renderizar\ncom IA", icone: "camera", grande: true, requer: "modelo", dica: "Render fotorrealista desta vista sem placa de vídeo: escreva o escopo (luz, paisagismo, materiais, objetos) e a IA mantém a geometria e o enquadramento. Ilustração, não projeto executivo." },
"galeria-ia": { id: "galeria-ia", rotulo: "Galeria de\nrenders", icone: "prancha", grande: true, dica: "Os renders por IA desta obra: imagem, escopo, data, autor e modelo de IA; baixar em PNG com a marca de IA." },
"modelar-ia": { id: "modelar-ia", rotulo: "Modelar por\ncomando", icone: "ia", grande: true, previa: "modelador", dica: "Escreva o que é para modelar (\u201Ccasa térrea 8 x 10 com 2 quartos, sala, cozinha e banheiro, laje e telhado 2 águas\u201D) ou anexe o croqui: a IA monta paredes, laje, cobertura, portas e janelas, o OrçaPRO confere e você vê a prévia antes de aplicar." }
};
e.SOBRE_B1 = {
"porta": { emBreve: false, dica: "Porta hospedada: clique numa parede criada aqui — o vão abre e sai do quantitativo da parede. O tipo se escolhe na biblioteca de famílias." },
"janela": { emBreve: false, dica: "Janela hospedada: clique numa parede criada aqui — o vão abre (com o peitoril) e sai do quantitativo da parede." },
"cobertura": { emBreve: false, dica: "Cobertura de uma ou duas águas por dois cantos: inclinação, beiral e área INCLINADA no quantitativo." },
"estilo": { rotulo: "Estilo\nvisual", dica: "Quatro estilos: linha oculta (preto e branco com as arestas), sombreado (a cor do material), textura e realista (relevo, brilho e sombra). Também no botão da barra das vistas.", requer: "modelo" }
};
e.ROTULOS_B1 = { "planta": "Plano de\ncorte 3D", "corte": "Corte 3D\nlivre" };
e.SOBRE_MODELADOR = e.SOBRE_MODELADOR || {};
(function (i) { for (var j in i) if (i.hasOwnProperty(j)) e.SOBRE_MODELADOR[j] = i[j]; })({
"extrusao": { emBreve: false, tipo: "alterna", dica: "Extrusão: clique o contorno de qualquer forma no plano de trabalho, feche no 1º ponto (ou Enter) e ele sobe a altura do painel. Volume e área exatos no quantitativo." },
"revolucao": { emBreve: false, tipo: "alterna", dica: "Revolução: clique o eixo, a direção do perfil e os pontos do perfil em pé; Enter gira (360° ou o ângulo do painel). Pilar torneado, vaso, cúpula." },
"varredura": { emBreve: false, tipo: "alterna", dica: "Varredura: clique o caminho e o perfil do painel (retângulo ou círculo) corre por ele, com meia-esquadria nas dobras. Rodapé, mureta, meio-fio, tubo." },
"unir": { emBreve: false, tipo: "alterna", dica: "Unir: clique um volume e depois outro — viram um só (o volume que sobrepõe não conta duas vezes)." },
"subtrair": { emBreve: false, tipo: "alterna", dica: "Subtrair: clique o volume que vai ser recortado e depois o que recorta (ele some)." },
"empurrar": { emBreve: false, tipo: "alterna", dica: "Empurrar e puxar, como no SketchUp: clique a face de um volume, mexa o mouse e clique — ou digite a distância (negativa empurra para dentro)." },
"aplicar-ambiente": { emBreve: false, tipo: "alterna", dica: "Clique dentro de um cômodo fechado por paredes: o ambiente nasce (ou é escolhido) e, em Propriedades › Acabamentos, você escolhe piso, contrapiso, rodapé, parede e teto. As quantidades saem da fronteira do ambiente (rodapé sem as portas, parede por face sem os vãos) e as linhas entram no Orçamento do modelo." },
"exportar-ifc": { emBreve: false, rotulo: "Exportar IFC 4.3\ndo modelado", dica: "Gera um IFC 4.3 (ISO 16739-1:2024) com o que foi MODELADO aqui (paredes, lajes, pilares, vigas, coberturas, famílias, portas e janelas com o vão, volumes) com níveis, materiais, quantidades e o código de orçamento. Se o programa de destino ainda não abre o 4.3, use Exportar IFC4. O IFC importado não entra: ele já é um IFC." },
"exportar-ifc4": { emBreve: false, rotulo: "Exportar IFC4\n(compatível)", dica: "O mesmo arquivo do modelado no esquema IFC4, para programas que ainda não abrem o IFC 4.3." },
"combinar": { emBreve: false, requer: null, dica: "Igualar tipo: clique a peça de ORIGEM (ou selecione antes) e depois cada peça que passa a ser do tipo dela — só da mesma categoria (parede com parede, laje com laje, pilar, viga, família da mesma família). Cada clique é um Ctrl+Z; Esc encerra." },
"plano-trabalho": { emBreve: false, dica: "Plano de trabalho: onde o próximo elemento é desenhado — um nível com deslocamento, a face plana de uma peça (topo da laje, face da parede), um eixo ou linha de referência (plano vertical), ou o plano de outra peça. Mostra a grade do plano; o plano ativo aparece na barra de status." },
"graute": { emBreve: false, dica: "Alvenaria estrutural: marque as paredes e o OrçaPRO põe o graute nos furos dos cantos, encontros, bordas de vão e a cada espaçamento máximo do projeto, com a armadura vertical. Volume (m³) e aço (kg) no Orçamento do modelo; espaçamento, transpasse e área do furo são parâmetros do projeto a conferir na NBR 16868-1." },
"materiais-proj": { emBreve: false, dica: "Os materiais desta obra: identidade (classe, fabricante, código SINAPI), gráficos (cor, transparência, padrões de superfície e de corte), aparência do render com a prévia e massa específica. Novo, duplicar, importar da biblioteca RA, substituir em todo o modelo e exportar ou importar a biblioteca (.json). Na peça, o campo Material de Propriedades." }
});
e.EXCLUSIVOS_MODELADOR = ["extrusao", "revolucao", "varredura", "unir", "subtrair", "empurrar", "aplicar-ambiente"];
e.LAYOUT_B1 = [
{ id: "arquivo", rotulo: "Arquivo", tipo: "backstage", paineis: [
{ nome: "Projeto", ids: ["novo-projeto", "abrir-opbim", "abrir-ifc", "arquivo-obra", "exemplo"] },
{ nome: "Gerar e importar", ids: ["importar-outros", "gerar-volumetria"] },
{ nome: "Salvar e enviar", ids: ["salvar-opbim", "salvar-modelo", "exportar-ifc", "exportar-ifc4", "exportar-revit"] },
{ nome: "Enviar para", ids: ["enviar-sketchup"] }] },
{ id: "arquitetura", rotulo: "Arquitetura", paineis: [
{ nome: "Construir", ids: ["parede", "piso", "porta", "janela", "cobertura", "componente", "acervo", "editor"] },
{ nome: "Tipo", ids: ["tipos-parede", "editar-tipo", "combinar"] },
{ nome: "Referência", ids: ["niveis", "nivel-atual", "plano-trabalho"] },
{ nome: "Por comando", ids: ["modelar-ia"] }] },
{ id: "alvenaria", rotulo: "Alvenaria", paineis: [
{ nome: "Paginação", ids: ["paginar-alvenaria", "elevacoes", "alvenaria-assentada", "blocok"] },
{ nome: "Alvenaria estrutural", ids: ["alv-pecas", "graute", "alv-vergas", "alv-cinta", "alv-estrutural", "alv-arrimo", "alv-caderno"] },
{ nome: "Conferência", ids: ["conferir-modulacao"] }] },
{ id: "acabamentos", rotulo: "Acabamentos", paineis: [
{ nome: "Parede", ids: ["parede-cebola", "presets-acabamento", "aplicar-ambiente"] },
{ nome: "Piso e revestimento", ids: ["paginar-piso", "paginar-parede", "pranchas-paginacao"] }] },
{ id: "estrutura", rotulo: "Estrutura", paineis: [
{ nome: "Elementos", ids: ["pilar", "viga", "fundacao"] },
{ nome: "Projeto", ids: ["estrutural", "detalhe-peca", "sondagem"] }] },
{ id: "instalacoes", rotulo: "Instalações", paineis: [
{ nome: "Modelar", ids: ["componentes", "tubo", "conexao", "aparelho", "eletroduto"] },
{ nome: "Rede (tubos)", ids: ["cota", "cota-iguais", "cota-todas", "cota-numerar", "cota-planilha", "cota-limpar"] }] },
{ id: "volume", rotulo: "Modelar volume", paineis: [
{ nome: "Criar", ids: ["extrusao", "revolucao", "varredura"] },
{ nome: "Combinar", ids: ["unir", "subtrair", "empurrar"] }] },
{ id: "anotar", rotulo: "Anotar", paineis: [
{ nome: "Medir", ids: ["medir", "area", "angulo", "snap", "limpar-medidas"] },
{ nome: "Documentar", ids: ["anotacao", "foto", "pranchas"] }] },
{ id: "analisar", rotulo: "Analisar", paineis: [
{ nome: "Desenho", ids: ["planta-2d", "corte-2d"] },
{ nome: "Compatibilizar", ids: ["clash", "conferir-ids", "planta", "corte"] },
{ nome: "Tempo e custo", ids: ["quatro-d", "tarefas4d", "curva-s", "seis-d"] }] },
{ id: "quantitativos", rotulo: "Quantitativos", paineis: [
{ nome: "Levantar", ids: ["qto", "insumos-modelo", "quant-ilustrado", "peso-total"] },
{ nome: "Orçamento", ids: ["orc-vivo", "orc-modelo", "eap", "rastrear", "req-bim"] },
{ nome: "Equipamentos", ids: ["equipamentos"] }] },
{ id: "icamento", rotulo: "Içamento", paineis: [
{ nome: "Peso", ids: ["peso-pecas", "peso-coletar", "peso-tipo", "peso-relatorio"] },
{ nome: "Plano de içamento", ids: ["icar-equipamento", "icar-posicao", "icar-pontos", "icar-vento", "icar-simular", "icar-plano"] }] },
{ id: "vista", rotulo: "Vista", paineis: [
{ nome: "Navegar", ids: ["home", "orbita", "voo", "nav-mouse", "pessoa", "mesa", "imersivo", "atalhos"] },
{ nome: "Exibir", ids: ["visibilidade", "pavimentos", "disciplinas", "sistemas", "conjuntos", "estilo", "materiais", "ultra", "caixa-corte", "ortogonal", "ceu", "grade", "contorno-linhas"] },
{ nome: "Janelas", ids: ["nova-vista", "lado-a-lado", "vistas", "max-3d", "janela-3d", "paineis", "tamanho-ui", "pele-revit"] },
{ nome: "Render por IA", ids: ["render-ia", "galeria-ia"] }] },
{ id: "gerenciar", rotulo: "Gerenciar", paineis: [
{ nome: "Biblioteca", ids: ["familias-param", "editor-familia", "familia-ia", "familias", "templates", "materiais-proj"] },
{ nome: "Modelos", ids: ["modelos", "remover-modelos"] },
{ nome: "Colaborar", ids: ["reuniao", "compartilhar"] }] }
];
e.SUBSTITUIDOS_B1 = {
"p3d": "gerar-volumetria", "corte-tecnico": "corte-2d", "cotas-auto": "planta-2d",
"familia-bloco": "conferir-modulacao", "modular": "conferir-modulacao", "junta": "conferir-modulacao", "peso-alvenaria": "conferir-modulacao",
"cota-alinhada": "p7-cota-alinhada",
"fx-medir": "medir", "fx-cota": "p7-cota-alinhada", "met-eixo": "eixo", "met-cotas": "p7-cota-alinhada",
"met-calc-cype": "met-calc-resultados",
"met-galpao": "met-galpao-portico", "met-calc-assistente": "met-galpao-portico", "met-calc-modelos": "met-galpao-portico", "met-porticos": "met-galpao-portico"
};
e.SUBSTITUIDOS_MODELADOR = { "editor": "parede" };
e.substituto = function (i) {
if (this.comando(i)) return null;
var j = e.SUBSTITUIDOS_B1[i] || e.SUBSTITUIDOS_MODELADOR[i] || null;
return j && this.comando(j) ? j : null;
};
e.conferirLayout = function (i) {
var j = {}, k = [], l = {}, m = [], n = [];
f.forEach(function (p) { b(p.paineis).forEach(function (q) { b(q.comandos).forEach(function (r) { j[r.id] = r; k.push(r.id); }); }); });
Object.keys(e.NOVOS).forEach(function (p) { j[p] = e.NOVOS[p]; });
b(i).forEach(function (p) { b(p.paineis).forEach(function (q) { b(q.ids).forEach(function (r) {
if (l[r]) m.push(r); l[r] = true; if (!j[r]) n.push(r);
}); }); });
var o = k.filter(function (p) { var q = e.SUBSTITUIDOS_B1[p]; return !l[p] && !(q && l[q]); });
return { ok: !m.length && !n.length && !o.length, repetidos: m, desconhecidos: n, faltando: o, idx: j };
};
e.reorganizar = function (i, j) {
var k = this.conferirLayout(i || e.LAYOUT_B1);
if (!k.ok) return { ok: false, repetidos: k.repetidos, desconhecidos: k.desconhecidos, faltando: k.faltando };
var l = j && j.modelador != null ? !!j.modelador : !!(a.BimPrevia && a.BimPrevia.modelador && a.BimPrevia.modelador());
var m = this;
if (l) e.EXCLUSIVOS_MODELADOR.forEach(function (n) { if (m._EXCLUSIVOS.indexOf(n) < 0) m._EXCLUSIVOS.push(n); });
else this._EXCLUSIVOS = this._EXCLUSIVOS.filter(function (n) { return e.EXCLUSIVOS_MODELADOR.indexOf(n) < 0; });
d = b(i || e.LAYOUT_B1).map(function (n) {
var o = { id: n.id, rotulo: n.rotulo, paineis: b(n.paineis).map(function (p) { return { nome: p.nome, comandos: p.ids.filter(function (q) { return !(l && e.SUBSTITUIDOS_MODELADOR[q]); }).map(function (q) {
var r = e.ROTULOS_B1[q], s = e.SOBRE_B1[q], t = l ? e.SOBRE_MODELADOR[q] : null; if (!r && !s && !t) return k.idx[q];
var u = {}; Object.keys(k.idx[q]).forEach(function (v) { u[v] = k.idx[q][v]; });
if (r) u.rotulo = r;
if (s) Object.keys(s).forEach(function (v) { u[v] = s[v]; });
if (t) Object.keys(t).forEach(function (v) { u[v] = t[v]; });
return u;
}) }; }) };
if (n.tipo) o.tipo = n.tipo;
return o;
});
e.ABAS = d; g = d;
if (!this.aba(this._st.aba)) this._st.aba = "arquitetura";
return { ok: true, abas: d.length };
};
e.restaurar = function () {
d = f; e.ABAS = d; g = d;
if (!this.aba(this._st.aba)) this._st.aba = "arquitetura";
return true;
};
e.reorganizado = function () { return g !== f; };
e.acrescentar = function (i, j, k, l, m) {
if (j && typeof j === "object") {
var n = j;
if (g === f) return { ok: false, motivo: "fita de sempre" };
var o = this.aba(i); if (!o || !n.nome || !b(n.comandos).length) return { ok: false, motivo: "aba ou painel inválido" };
if (b(o.paineis).some(function (w) { return w.nome === n.nome; })) return { ok: true, ja: true };
var p = this.ids(), q = b(n.comandos).filter(function (w) { return p.indexOf(w.id) >= 0; }).map(function (w) { return w.id; });
if (q.length) return { ok: false, repetidos: q };
this.acrescentar(i, o.rotulo, n.nome, n.comandos);
return { ok: true };
}
var r = this, s = b(l).filter(function (w) { return w && w.id && !r.comando(w.id); });
if (!s.length) return 0;
d = d.map(function (w) { return { id: w.id, rotulo: w.rotulo, tipo: w.tipo, paineis: b(w.paineis).map(function (x) { return { nome: x.nome, comandos: b(x.comandos).slice() }; }) }; })
.map(function (w) { if (!w.tipo) delete w.tipo; return w; });
var t = null;
d.forEach(function (w) { if (w.id === i) t = w; });
if (!t) {
t = { id: i, rotulo: j || i, paineis: [] };
var u = -1; d.forEach(function (w, x) { if (w.id === m) u = x; });
if (u >= 0) d.splice(u, 0, t); else d.push(t);
}
var v = null;
t.paineis.forEach(function (w) { if (w.nome === k) v = w; });
if (!v) { v = { nome: k, comandos: [] }; t.paineis.push(v); }
s.forEach(function (w) { v.comandos.push(w); });
e.ABAS = d;
return s.length;
};
a.BimRibbon = e;
if (typeof module !== "undefined" && module.exports) module.exports = e;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
