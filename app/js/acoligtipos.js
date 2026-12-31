/*RA:60a97e0798fa61e5245cce5eaa56cb6b:97c7196bc9cb1569967a75b9dd1c1f39*/
(function (a) {
"use strict";
var b = {
norma: "ABNT NBR 8800", vigente: "2024", motor: "2008",
aviso: "A ABNT NBR 8800:2024 (Versão Corrigida:2025) está em vigor (o texto ainda não está na biblioteca da RA). O motor de ligações usa a formulação da NBR 8800:2008 em tabela, com as mudanças da 2024 confirmadas em fonte secundária (parafuso ao cisalhamento 0,45/0,56; pressão no concreto 0,85·fck/γc ≤ 1,7·fck/γc). Os itens citados são os da 2008 — conferir a numeração e as fórmulas no texto da 2024."
};
var c = {
verificado: "Parafusos (cisalhamento, tração, interação, pressão de contato e rasgamento entre furos e borda), colapso por rasgamento, chapas e cantoneiras (escoamento da área bruta e ruptura da líquida, flexão, flambagem de chapa comprimida), soldas de filete e de penetração (metal da solda e metal-base), forças localizadas no pilar (flexão local da mesa, escoamento local e enrugamento da alma → enrijecedores), painel da alma (→ chapa de reforço), seção recortada, placa de base (concreto, flexão, chumbadores, ancoragem), gusset (Whitmore), nós tubulares soldados (NBR 16239) e distâncias da Tabela 14 — pelas fórmulas da NBR 8800 citadas em cada passo. Desde a 1.2.145: a mesa do pilar sob parafusos tracionados (T-stub da EN 1993-1-8, com a alavanca pelo Lb*), cantoneira de topo e assento semirrígida, chapa de extremidade de 8 parafusos por mesa e com nervura, a parede do pilar tubular (chapa simples e chapa passante — EN 1993-1-8, Tabela 7.2), a viga contínua sobre o pilar (enrijecedores de apoio — AISC 360-16, J10.8), as soldas dos enrijecedores e da chapa de reforço, a força axial do pilar no painel (AISC 360-16, J10.6) e a flambagem local da alma recortada (AISC Manual, Parte 9).",
naoVerificado: [
"EFEITO ALAVANCA (NBR 8800:2024) — PENDENTE DO TEXTO: chapas de extremidade dimensionadas SEM alavanca (chapa espessa, a favor do parafuso).",
"Método novo de PLACA DE BASE da NBR 8800:2024 — PENDENTE DO TEXTO: usado o AISC Design Guide 1 (2ª ed.).",
"Rigidez rotacional e classificação da ligação (rígida / semirrígida / flexível) — a família é a da tipologia; não calculada.",
"Fadiga (ponte rolante, máquinas vibratórias) — NBR 8800, Anexo K.",
"Cone de concreto, bloco/pedestal e armadura de fretagem — projeto de fundação.",
"Ligações fora do catálogo (perfis T de mesa tracionados, viga mista, nós tubulares com sobreposição, geometria livre por elementos finitos).",
"NÃO DIMENSIONADAS (no catálogo e na lista, sem Aplicar): chapa estendida larga com 4 parafusos por linha (8E-4W) e anel externo em pilar tubular.",
"Nervura da chapa estendida (4ES e 8ES): não contada a favor da chapa (a chapa sai mais grossa que pelo AISC Design Guide 4)."
]
};
var d = {
"viga-mesa-pilar": "Viga na mesa do pilar",
"viga-alma-pilar": "Viga na alma do pilar",
"viga-viga": "Viga em viga (secundária na principal)",
"viga-pilar-tubo": "Viga em pilar tubular (circular ou retangular)",
"viga-sobre-pilar": "Viga contínua sobre o pilar (o pilar acaba sob a viga)",
"emenda-viga": "Emenda de viga",
"emenda-pilar": "Emenda de pilar",
"emenda-barra": "Emenda de barra tracionada (cantoneira, U, chapa)",
"base": "Base de pilar (fundação)",
"contraventamento": "Contraventamento",
"no-trelica": "Nó de treliça",
"tubular": "Ligação tubular (perfis tubulares)",
"terca": "Terça / travessa",
"consolo": "Consolo (viga de rolamento)",
"tirante": "Tirante / pendural"
};
var e = {
flexivel: "Flexível (rotulada): transmite cortante e força normal; o momento é desprezível",
rigida: "Rígida: transmite o momento sem rotação relativa significativa",
semirrigida: "Semirrígida: transmite parte do momento, com rotação relativa (rigidez a avaliar)",
reforco: "Reforço / complemento de outra ligação"
};
var f = {
"paraf-cis": { texto: "Parafusos ao cisalhamento", item: "6.3.3.2", norma: "NBR 8800:2024 (0,45/0,56)" },
"paraf-tra": { texto: "Parafusos à tração", item: "6.3.3.1", norma: "NBR 8800:2008" },
"paraf-int": { texto: "Tração + cisalhamento nos parafusos", item: "6.3.3.4", norma: "NBR 8800:2008" },
"pressao": { texto: "Pressão de contato e rasgamento entre furos e borda", item: "6.3.3.3", norma: "NBR 8800:2008" },
"bordas": { texto: "Distâncias mínimas entre furos e à borda", item: "6.3.9 a 6.3.11, Tabela 14", norma: "NBR 8800:2008" },
"rasgamento": { texto: "Colapso por rasgamento (cisalhamento de bloco)", item: "6.5.6", norma: "NBR 8800:2008" },
"chapa-cis": { texto: "Chapa / cantoneira ao cisalhamento (escoamento da área bruta e ruptura da líquida)", item: "6.5.5", norma: "NBR 8800:2008" },
"chapa-tra": { texto: "Chapa à tração (escoamento da área bruta e ruptura da líquida)", item: "5.2 e 6.5.3", norma: "NBR 8800:2008" },
"chapa-comp": { texto: "Chapa à compressão (flambagem)", item: "5.3 e 6.5.4", norma: "NBR 8800:2024 (χ) / 2008" },
"chapa-flex": { texto: "Chapa à flexão (excentricidade)", item: "6.5 — momento plástico t²·fy/4 por mm", norma: "NBR 8800:2008" },
"solda-filete": { texto: "Solda de filete (metal da solda e metal-base)", item: "6.2.5, Tabela 8 e Tabela 10", norma: "NBR 8800:2008" },
"solda-penetracao": { texto: "Solda de penetração total (resistência do metal-base)", item: "6.2.5, Tabela 8", norma: "NBR 8800:2008" },
"mesa-local": { texto: "Flexão local da mesa do pilar", item: "5.7.2", norma: "NBR 8800:2008" },
"alma-escoamento": { texto: "Escoamento local da alma", item: "5.7.3", norma: "NBR 8800:2008" },
"alma-enrugamento": { texto: "Enrugamento da alma", item: "5.7.4", norma: "NBR 8800:2008" },
"painel": { texto: "Cisalhamento do painel da alma do pilar (→ chapa de reforço ou diagonal)", item: "5.7 — Vpl = 0,60·d·tw·fy/γa1", norma: "NBR 8800:2008" },
"enrijecedor": { texto: "Enrijecedores (área, esbeltez b/t ≤ 0,56·√(E/fy) e solda)", item: "5.7.9", norma: "NBR 8800:2008" },
"alma-viga-cis": { texto: "Alma da viga ao cisalhamento na ligação", item: "5.4.3 / 6.5.5", norma: "NBR 8800:2008" },
"recorte": { texto: "Seção recortada da viga (flexão local no recorte e rasgamento)", item: "6.5.6 + flexão da seção líquida", norma: "NBR 8800:2008" },
"concreto": { texto: "Pressão no concreto sob a placa", item: "6.6", norma: "NBR 8800:2024" },
"placa-flex": { texto: "Placa de base à flexão", item: "AISC Design Guide 1 (2ª ed.)", norma: "Guia 1" },
"chumbador": { texto: "Chumbadores (tração, cisalhamento, interação, ancoragem)", item: "6.3.3 + NBR 6118 9.4.2", norma: "NBR 8800:2008 / NBR 6118" },
"whitmore": { texto: "Gusset na seção de Whitmore (tração e flambagem)", item: "5.2, 5.3 e 6.5 (largura de Whitmore, 30°)", norma: "NBR 8800:2008" },
"shear-lag": { texto: "Área líquida efetiva da diagonal (Ct)", item: "5.2.5", norma: "NBR 8800:2008" },
"tubo-no": { texto: "Nó soldado de perfis tubulares (plastificação da face do banzo, punção)", item: "NBR 16239:2013 (formulação do EN 1993-1-8:2005, cap. 7)", norma: "NBR 16239:2013" },
"barra-redonda": { texto: "Barra redonda: fuste, rosca e chapa de apoio", item: "5.2 e 6.3.3.1", norma: "NBR 8800:2008" },
"chapa-fina": { texto: "Pressão de contato em chapa fina (perfil formado a frio)", item: "NBR 14762:2010 (ligações parafusadas)", norma: "NBR 14762:2010" },
"tstub-pilar": { texto: "Mesa do pilar à flexão sob as linhas de parafusos tracionados (T-stub: linhas isoladas e em grupo, com alavanca pelo Lb*)", item: "Tabelas 6.2, 6.4 e 6.5", norma: "EN 1993-1-8:2005" },
"tstub-cant": { texto: "Cantoneira de topo: aba vertical à flexão e parafusos tracionados (T-stub, leff = 0,5·ba)", item: "6.2.4, 6.2.6.6 e Tabela 6.2", norma: "EN 1993-1-8:2005" },
"chapa-alav": { texto: "Chapa de extremidade sem efeito alavanca (as linhas do lado somadas na raiz da mesa)", item: "Parte 9 (t ≥ √(4·T·b'/(φ·p·Fu)), com fy)", norma: "AISC Steel Construction Manual, 15ª ed. (2017)" },
"nervura": { texto: "Nervura da extensão (espessura, esbeltez e comprimento)", item: "6.10", norma: "AISC 358-16 (2016) e AISC Design Guide 4, 2ª ed. (2003)" },
"solda-enrij": { texto: "Enrijecedores de continuidade: largura, espessura e soldas na mesa e na alma do pilar", item: "5.7.9 (a mesma regra da AISC 360-16, J10.8)", norma: "NBR 8800:2008" },
"painel-axial": { texto: "Painel da alma com a força axial do pilar (Pr > 0,4·Py) e a solda da chapa de reforço", item: "J10.6 a) e J10.9", norma: "AISC 360-16 (2016)" },
"tubo-parede": { texto: "Parede do tubo: plastificação pela chapa longitudinal (momento no plano)", item: "Tabela 7.2 (a mesma forma da AISC 360-16, Tabela K1.1)", norma: "EN 1993-1-8:2005 / NBR 16239:2013" },
"tubo-puncao": { texto: "Parede do tubo: punção pela chapa", item: "Tabelas 7.2 e 7.13", norma: "EN 1993-1-8:2005 / NBR 16239:2013" },
"tubo-cis": { texto: "Parede do tubo ao cisalhamento junto à solda", item: "6.5.5", norma: "NBR 8800:2008" },
"passante": { texto: "Chapa passante: reações nas duas paredes (equilíbrio), soldas e chapa dentro do tubo", item: "6.2.5 e 6.5.5 (Parte 10 do AISC Manual — chapa passante)", norma: "NBR 8800:2008" },
"enrij-apoio": { texto: "Enrijecedores de apoio na viga sobre o pilar (barra comprimida com 25·tw de alma, contato e solda)", item: "J7 e J10.8 (χ da NBR 8800:2024, 5.3)", norma: "AISC 360-16 (2016)" },
"alma-viga-local": { texto: "Alma da viga sob a força do pilar (escoamento local e enrugamento, longe da ponta)", item: "5.7.3 e 5.7.4", norma: "NBR 8800:2008" },
"cobertura": { texto: "A mesa da viga cobre a largura do pilar (dispersão a 45° na chapa de cabeça)", item: "6.2.6.2 (sp = 2·tp)", norma: "EN 1993-1-8:2005" },
"entre-mesas": { texto: "A viga e as peças da ligação cabem entre as mesas do pilar (ligação na alma)", item: "geometria — d − 2·tf − 2·r", norma: "NBR 8800:2008 (6.3 — montagem)" },
"recorte-flamb": { texto: "Flambagem local da alma recortada", item: "Parte 9 (14ª ed. f·k e 15ª ed. Fy·Q — a menor)", norma: "AISC Steel Construction Manual, 14ª ed. (2011) e 15ª ed. (2017)" },
"mesas-rec": { texto: "Seção da viga com as mesas recortadas à flexão no fim do recorte", item: "Parte 9 (escoamento da seção reduzida)", norma: "AISC Steel Construction Manual, 15ª ed. (2017)" },
"nao-dim": { texto: "NÃO DIMENSIONADA — sem fórmula amarrada a norma no motor", item: "—", norma: "NBR 8800:2024 (texto fora da biblioteca)" }
};
function g(W) { return W; }
var h = [
g({ id: "cant-dupla-paraf", nome: "Cantoneira dupla na alma — parafusada", familia: "flexivel", meio: "parafusada",
aplicacoes: ["viga-mesa-pilar", "viga-alma-pilar", "viga-viga"], calc: "cantoneiraDupla", geometria: { macro: "cantoneiraDupla" },
parametros: [["cat", "Cantoneira", "L89X89X7.9"], ["parafuso", "Parafuso", "M20"], ["linhas", "Linhas de parafusos", "auto"]],
limitacoes: ["Altura útil da alma (d − 2·(tf + r) − 20 mm) precisa caber o número de linhas.", "Na alma do pilar: a viga tem de caber entre as mesas (bf da viga ≤ d − 2tf do pilar)."],
verificacoes: ["paraf-cis", "pressao", "bordas", "chapa-cis", "rasgamento", "alma-viga-cis"], reforcos: [],
fabricacao: 1, montagem: 1, custo: 1, rotacao: "boa (as abas flexionam)",
dica: "A ligação flexível mais usada: duas cantoneiras abraçam a alma da viga; tudo parafusado, montagem rápida e tolerante.", desenho: { cena: "vp", el: "cantDupla" } }),
g({ id: "cant-dupla-sold-paraf", nome: "Cantoneira dupla — soldada na viga, parafusada no apoio", familia: "flexivel", meio: "mista",
aplicacoes: ["viga-mesa-pilar", "viga-alma-pilar", "viga-viga"], calc: "cantoneiraDupla", calcPar: { soldadaNaViga: true }, geometria: { macro: "cantoneiraDupla" },
parametros: [["cat", "Cantoneira", "L89X89X7.9"], ["parafuso", "Parafuso", "M20"], ["solda", "Perna do filete (mm)", "auto"]],
limitacoes: ["Solda de fábrica na alma da viga (filete em C nas abas); no apoio, parafusos.", "O 3D desenha as cantoneiras e os furos do apoio; a solda da alma vai no desenho de fabricação."],
verificacoes: ["solda-filete", "paraf-cis", "pressao", "bordas", "chapa-cis", "rasgamento"], reforcos: [],
fabricacao: 2, montagem: 1, custo: 1, rotacao: "boa",
dica: "Cantoneiras soldadas na fábrica na alma da viga: menos furos, montagem só com os parafusos do apoio.", desenho: { cena: "vp", el: "cantDupla", solda: true } }),
g({ id: "cant-simples", nome: "Cantoneira simples na alma", familia: "flexivel", meio: "parafusada",
aplicacoes: ["viga-mesa-pilar", "viga-alma-pilar", "viga-viga"], calc: "cantoneiraSimples", geometria: { macro: "cantoneiraDupla", par: { simples: true } },
parametros: [["cat", "Cantoneira", "L102X102X9.5"], ["parafuso", "Parafuso", "M20"]],
limitacoes: ["Excentricidade no apoio: o grupo de parafusos e a aba fletem (verificado pelo método elástico).", "Para vigas leves e reações pequenas; acesso de um lado só."],
verificacoes: ["paraf-cis", "pressao", "bordas", "chapa-cis", "chapa-flex", "rasgamento"], reforcos: [],
fabricacao: 1, montagem: 1, custo: 1, rotacao: "boa",
dica: "Uma cantoneira só, de um lado da alma: barata e com acesso por um lado; serve para reações pequenas.", desenho: { cena: "vp", el: "cantSimples" } }),
g({ id: "chapa-simples", nome: "Chapa simples de cisalhamento (soldada no apoio)", familia: "flexivel", meio: "mista",
aplicacoes: ["viga-mesa-pilar", "viga-alma-pilar", "viga-viga"], calc: "chapaSimples", geometria: { macro: "chapaSimples" },
parametros: [["t", "Espessura da chapa (mm)", "auto"], ["parafuso", "Parafuso", "M20"], ["a", "Distância da solda à linha de parafusos (mm)", 75]],
limitacoes: ["Ductilidade: chapa com t ≤ db/2 + 1,6 mm (ou a alma da viga) — regra de prática corrente de ligação flexível.", "Uma linha vertical de 2 a 9 parafusos; excentricidade pelo método elástico (a favor)."],
verificacoes: ["paraf-cis", "pressao", "bordas", "chapa-cis", "chapa-flex", "rasgamento", "solda-filete"], reforcos: [],
fabricacao: 1, montagem: 1, custo: 1, rotacao: "boa (furo padrão; chapa fina)",
dica: "Uma chapa soldada na fábrica no pilar (ou na viga principal) e a viga aparafusada nela: a mais econômica para reação média.", desenho: { cena: "vp", el: "chapaSimples" } }),
g({ id: "chapa-dupla", nome: "Tala dupla de alma (duas chapas soldadas no apoio)", familia: "flexivel", meio: "mista",
aplicacoes: ["viga-mesa-pilar", "viga-alma-pilar", "viga-viga"], calc: "chapaDupla", geometria: { macro: "chapaSimples", par: { dupla: true } },
parametros: [["t", "Espessura de cada chapa (mm)", "auto"], ["parafuso", "Parafuso", "M20"]],
limitacoes: ["Parafusos em dois planos de corte: reação maior que a chapa simples com o mesmo parafuso.", "A viga entra entre as duas chapas: montagem de cima para baixo (folga)."],
verificacoes: ["paraf-cis", "pressao", "bordas", "chapa-cis", "chapa-flex", "rasgamento", "solda-filete", "alma-viga-cis"], reforcos: [],
fabricacao: 2, montagem: 2, custo: 2, rotacao: "boa",
dica: "Duas talas abraçam a alma da viga: os parafusos trabalham em dois planos.", desenho: { cena: "vp", el: "chapaSimples", dupla: true } }),
g({ id: "chapa-topo-curta", nome: "Chapa de topo curta (flexível)", familia: "flexivel", meio: "mista",
aplicacoes: ["viga-mesa-pilar", "viga-alma-pilar", "viga-viga"], calc: "chapaTopoCurta", geometria: { macro: "chapaExtremidade", par: { ext: 0, curta: true, papel: "Chapa de topo curta" } },
parametros: [["t", "Espessura (mm)", "auto"], ["parafuso", "Parafuso", "M20"], ["gage", "Gabarito (mm)", "≥ 90"]],
limitacoes: ["Chapa só na altura da alma, soldada na alma (sem soldar as mesas): flexível com t ≤ 10 mm e gabarito ≥ 90 mm (prática corrente).", "A viga precisa ter o comprimento exato (sem folga de montagem)."],
verificacoes: ["paraf-cis", "pressao", "bordas", "chapa-cis", "rasgamento", "solda-filete", "alma-viga-cis"], reforcos: [],
fabricacao: 2, montagem: 2, custo: 1, rotacao: "média (chapa fina e gabarito largo)",
dica: "Chapa curta soldada só na alma da viga: rotula pela flexão da chapa; comprimento da viga sem folga.", desenho: { cena: "vp", el: "chapaTopoCurta" } }),
g({ id: "cant-assento", nome: "Cantoneira de assento (sem enrijecedor) + cantoneira de topo", familia: "flexivel", meio: "parafusada",
aplicacoes: ["viga-mesa-pilar", "viga-alma-pilar"], calc: "cantoneiraAssento", geometria: { macro: "assento" },
parametros: [["cat", "Cantoneira de assento", "L102X102X12.7"], ["parafuso", "Parafuso", "M20"]],
limitacoes: ["Para reações pequenas a médias; a viga apoia na aba (alma da viga ao escoamento local e ao enrugamento).", "A cantoneira de topo só estabiliza (não leva carga)."],
verificacoes: ["alma-escoamento", "alma-enrugamento", "chapa-flex", "paraf-cis", "pressao", "bordas"], reforcos: ["enrijecedor do assento"],
fabricacao: 1, montagem: 1, custo: 1, rotacao: "boa",
dica: "A viga senta numa cantoneira presa no pilar: montagem fácil (a viga apoia antes de parafusar).", desenho: { cena: "vp", el: "assento" } }),
g({ id: "cant-assento-enrij", nome: "Assento enrijecido (chapa de assento + enrijecedor)", familia: "flexivel", meio: "mista",
aplicacoes: ["viga-mesa-pilar", "viga-alma-pilar"], calc: "cantoneiraAssento", calcPar: { enrijecido: true }, geometria: null,
parametros: [["t", "Espessura do enrijecedor (mm)", "auto"], ["parafuso", "Parafuso", "M20"]],
limitacoes: ["Para reações maiores que a cantoneira simples aguenta; o enrijecedor é soldado na chapa de assento.", "Na alma do pilar delgada, conferir a flexão local da alma (não verificado)."],
verificacoes: ["alma-escoamento", "alma-enrugamento", "enrijecedor", "solda-filete", "paraf-cis", "pressao"], reforcos: [],
fabricacao: 2, montagem: 1, custo: 2, rotacao: "boa",
dica: "Assento com enrijecedor vertical: leva reação grande com a mesma montagem fácil.", desenho: { cena: "vp", el: "assentoEnrij" } }),
g({ id: "chapa-ext-estendida", nome: "Chapa de extremidade estendida — 4 parafusos por mesa (4E)", familia: "rigida", meio: "mista",
aplicacoes: ["viga-mesa-pilar"], calc: "chapaExtendida", geometria: { macro: "chapaExtremidade", par: { usarExt: true } },
parametros: [["t", "Espessura (mm)", "auto"], ["parafuso", "Parafuso", "auto (M16 a M30)"], ["ext", "Extensão além da mesa (mm)", "auto"]],
limitacoes: ["Momento num sentido predominante (pórtico de galpão); a chapa estende do lado tracionado (os dois lados quando o momento inverte).", "Chapa dimensionada sem efeito alavanca (chapa espessa) — a NBR 8800:2024 mudou o método (conferir)."],
verificacoes: ["paraf-tra", "paraf-cis", "paraf-int", "pressao", "rasgamento", "chapa-flex", "solda-penetracao", "solda-filete", "mesa-local", "tstub-pilar", "alma-escoamento", "alma-enrugamento", "painel", "bordas"], reforcos: ["enrijecedor de continuidade", "chapa de reforço da alma", "diagonal no painel"],
fabricacao: 2, montagem: 1, custo: 2, rotacao: "rígida",
dica: "A ligação de momento parafusada mais usada em pórtico: tudo soldado na fábrica, só parafuso na obra.", desenho: { cena: "vp", el: "chapaEst" } }),
g({ id: "chapa-ext-estendida-enrij", nome: "Chapa de extremidade estendida com enrijecedores no pilar", familia: "rigida", meio: "mista",
aplicacoes: ["viga-mesa-pilar"], calc: "chapaExtendida", calcPar: { comEnrijecedor: true }, geometria: { macro: "chapaExtremidade", par: { usarExt: true }, enrijecedores: true },
parametros: [["t", "Espessura (mm)", "auto"], ["parafuso", "Parafuso", "auto"], ["tEnr", "Espessura dos enrijecedores (mm)", "≥ tf da viga"]],
limitacoes: ["Enrijecedores de continuidade no pilar na altura das mesas da viga (pares, soldados na alma e nas mesas)."],
verificacoes: ["paraf-tra", "paraf-cis", "paraf-int", "pressao", "chapa-flex", "solda-penetracao", "mesa-local", "alma-escoamento", "alma-enrugamento", "enrijecedor", "painel"], reforcos: ["chapa de reforço da alma"],
fabricacao: 3, montagem: 1, custo: 2, rotacao: "rígida",
dica: "Quando a mesa ou a alma do pilar não aguentam a força da mesa da viga: enrijecedores de continuidade.", desenho: { cena: "vp", el: "chapaEst", enrij: true } }),
g({ id: "chapa-ext-ajustada", nome: "Chapa de extremidade ajustada (faceada)", familia: "semirrigida", meio: "mista",
aplicacoes: ["viga-mesa-pilar", "emenda-viga"], calc: "chapaAjustada", geometria: { macro: "chapaExtremidade", par: { ext: 0 } },
parametros: [["t", "Espessura (mm)", "auto"], ["parafuso", "Parafuso", "auto"]],
limitacoes: ["Parafusos só entre as mesas: braço menor, momento menor; costuma ser semirrígida (rigidez a avaliar pelo projeto).", "Útil quando a chapa não pode sair da altura da viga (laje, forro)."],
verificacoes: ["paraf-tra", "paraf-cis", "paraf-int", "pressao", "chapa-flex", "solda-penetracao", "mesa-local", "alma-escoamento", "alma-enrugamento", "painel"], reforcos: ["enrijecedor de continuidade"],
fabricacao: 2, montagem: 1, custo: 2, rotacao: "semirrígida",
dica: "Chapa do tamanho da viga, parafusos só por dentro das mesas: limpa, mas transmite menos momento.", desenho: { cena: "vp", el: "chapaAjust" } }),
g({ id: "chapa-ext-ajustada-enrij", nome: "Chapa de extremidade ajustada com enrijecedores", familia: "semirrigida", meio: "mista",
aplicacoes: ["viga-mesa-pilar"], calc: "chapaAjustada", calcPar: { comEnrijecedor: true }, geometria: { macro: "chapaExtremidade", par: { ext: 0 }, enrijecedores: true },
parametros: [["t", "Espessura (mm)", "auto"], ["parafuso", "Parafuso", "auto"]],
limitacoes: ["Como a ajustada, com enrijecedores de continuidade no pilar."],
verificacoes: ["paraf-tra", "paraf-cis", "chapa-flex", "mesa-local", "alma-escoamento", "enrijecedor", "painel"], reforcos: [],
fabricacao: 3, montagem: 1, custo: 2, rotacao: "semirrígida a rígida",
dica: "Ajustada com enrijecedores no pilar.", desenho: { cena: "vp", el: "chapaAjust", enrij: true } }),
g({ id: "talas-mesa-paraf", nome: "Talas de mesa parafusadas + chapa simples na alma", familia: "rigida", meio: "mista",
aplicacoes: ["viga-mesa-pilar"], calc: "talasMesa", calcPar: { meio: "parafusada" }, geometria: { macro: "talasMesa" },
parametros: [["t", "Espessura das talas (mm)", "auto"], ["parafuso", "Parafuso", "M20"]],
limitacoes: ["Talas soldadas no pilar (fábrica) e parafusadas nas mesas da viga (obra): muitos furos nas mesas; a alma leva chapa simples.", "A tala comprimida é verificada à flambagem (K = 0,65 entre a face do pilar e o 1º parafuso)."],
verificacoes: ["chapa-tra", "chapa-comp", "paraf-cis", "pressao", "rasgamento", "solda-penetracao", "mesa-local", "alma-escoamento", "alma-enrugamento", "painel"], reforcos: ["enrijecedor de continuidade", "chapa de reforço da alma"],
fabricacao: 2, montagem: 2, custo: 2, rotacao: "rígida",
dica: "Duas chapas (talas) ligam as mesas da viga ao pilar e levam o binário do momento.", desenho: { cena: "vp", el: "talas" } }),
g({ id: "talas-mesa-sold", nome: "Talas de mesa soldadas", familia: "rigida", meio: "soldada",
aplicacoes: ["viga-mesa-pilar"], calc: "talasMesa", calcPar: { meio: "soldada" }, geometria: { macro: "talasMesa", par: { soldada: true } },
parametros: [["t", "Espessura das talas (mm)", "auto"], ["solda", "Perna do filete (mm)", "auto"]],
limitacoes: ["Solda de campo nas mesas da viga (posição sobrecabeça na de baixo): exige inspeção."],
verificacoes: ["chapa-tra", "chapa-comp", "solda-filete", "solda-penetracao", "mesa-local", "alma-escoamento", "alma-enrugamento", "painel"], reforcos: ["enrijecedor de continuidade", "chapa de reforço da alma"],
fabricacao: 2, montagem: 3, custo: 2, rotacao: "rígida",
dica: "Talas soldadas às mesas da viga: sem furos, mas com solda na obra.", desenho: { cena: "vp", el: "talas", solda: true } }),
g({ id: "soldada-direta", nome: "Viga soldada direto no pilar (penetração total) com enrijecedores de continuidade", familia: "rigida", meio: "soldada",
aplicacoes: ["viga-mesa-pilar"], calc: "soldadaDireta", geometria: { macro: "soldadaDireta" },
parametros: [["solda", "Mesas: penetração total; alma: filete", "auto"]],
limitacoes: ["Solda de penetração total das mesas: inspeção por ultrassom; sem tolerância de montagem. No 3D: a viga encosta no pilar (abertura da raiz 6 mm) com mata-juntas nas mesas; a solda vai no desenho de fabricação.", "Indicada para estrutura soldada na fábrica (pórtico pré-montado) ou com solda de campo controlada."],
verificacoes: ["solda-penetracao", "solda-filete", "mesa-local", "alma-escoamento", "alma-enrugamento", "enrijecedor", "painel"], reforcos: ["enrijecedor de continuidade", "chapa de reforço da alma"],
fabricacao: 2, montagem: 3, custo: 2, rotacao: "rígida",
dica: "A ligação mais rígida e de menos peças: a viga soldada inteira na mesa do pilar.", desenho: { cena: "vp", el: "soldada", enrij: true } }),
g({ id: "misula", nome: "Mísula na viga (com chapa de extremidade)", familia: "rigida", meio: "mista",
aplicacoes: ["viga-mesa-pilar"], calc: "misula", geometria: { macro: "misula" },
parametros: [["hm", "Altura da mísula (mm)", "auto (0,5·d a 1,0·d)"], ["Lm", "Comprimento (mm)", "auto"]],
limitacoes: ["Aumenta o braço do binário quando a chapa estendida não basta; modelo simplificado (viga equivalente de altura d + hm) — conferir.", "Ocupa altura abaixo da viga (pé-direito livre)."],
verificacoes: ["paraf-tra", "paraf-cis", "chapa-flex", "solda-penetracao", "mesa-local", "alma-escoamento", "painel"], reforcos: ["enrijecedor de continuidade"],
fabricacao: 3, montagem: 1, custo: 3, rotacao: "rígida",
dica: "Um trecho mais alto na ponta da viga: mais braço, menos força nos parafusos.", desenho: { cena: "vp", el: "misula" } }),
g({ id: "reforco-alma-pilar", nome: "Chapa de reforço da alma do pilar (painel)", familia: "reforco", meio: "soldada",
aplicacoes: ["viga-mesa-pilar"], calc: "painelAlma", geometria: { macro: null, reforco: true },
parametros: [["t", "Espessura da chapa de reforço (mm)", "auto"]],
limitacoes: ["Complemento das ligações rígidas quando o painel da alma do pilar não resiste ao cisalhamento do binário.", "Soldada na alma (e nas mesas) do pilar; alternativa: diagonal no painel."],
verificacoes: ["painel", "solda-filete"], reforcos: [],
fabricacao: 2, montagem: 1, custo: 2, rotacao: "—",
dica: "Chapa colada na alma do pilar para o painel do nó não escoar por cisalhamento.", desenho: { cena: "vp", el: "doubler" } }),
g({ id: "enrijecedor-continuidade", nome: "Enrijecedores de continuidade no pilar", familia: "reforco", meio: "soldada",
aplicacoes: ["viga-mesa-pilar"], calc: "enrijecedorContinuidade", geometria: { macro: null, enrijecedores: true },
parametros: [["t", "Espessura (mm)", "≥ tf da viga"], ["x", "Posição", "altura das mesas da viga"]],
limitacoes: ["Pares de chapas na altura das mesas da viga, soldados na alma e nas mesas do pilar."],
verificacoes: ["enrijecedor", "mesa-local", "alma-escoamento", "alma-enrugamento"], reforcos: [],
fabricacao: 2, montagem: 1, custo: 1, rotacao: "—",
dica: "Continuam a mesa da viga através do pilar: resolvem a flexão local da mesa e o escoamento da alma.", desenho: { cena: "vp", el: "enrij" } }),
g({ id: "chapa-ext-estendida-4es", nome: "Chapa de extremidade estendida — 4 parafusos por mesa, com nervura (4ES)", familia: "rigida", meio: "mista",
aplicacoes: ["viga-mesa-pilar"], calc: "chapaExt4ES", geometria: { macro: "chapaExtremidade", par: { usarExt: true } },
parametros: [["t", "Espessura (mm)", "auto"], ["parafuso", "Parafuso", "auto (M16 a M30)"], ["nervura", "Nervura (altura × comprimento × espessura)", "auto"]],
limitacoes: ["Como a 4E, com uma nervura triangular no plano da alma sobre cada extensão (soldada na mesa e na chapa, penetração total).", "O cálculo da chapa NÃO conta a nervura (a favor): a chapa sai igual à da 4E."],
verificacoes: ["paraf-tra", "paraf-cis", "paraf-int", "pressao", "rasgamento", "chapa-flex", "nervura", "solda-penetracao", "solda-filete", "tstub-pilar", "mesa-local", "alma-escoamento", "alma-enrugamento", "painel", "bordas"], reforcos: ["enrijecedor de continuidade", "chapa de reforço da alma"],
fabricacao: 3, montagem: 1, custo: 2, rotacao: "rígida",
dica: "A 4E com nervura na extensão: a extensão deforma menos (ligação mais rígida); o cálculo da chapa não conta a nervura.", desenho: { cena: "vp", el: "chapaEst", nervura: true } }),
g({ id: "chapa-ext-estendida-8", nome: "Chapa de extremidade estendida — 8 parafusos por mesa, com nervura (8ES)", familia: "rigida", meio: "mista",
aplicacoes: ["viga-mesa-pilar"], calc: "chapaExt8", geometria: { macro: "chapaExtremidade", par: { usarExt: true, usarZs: true } },
parametros: [["t", "Espessura (mm)", "auto"], ["parafuso", "Parafuso", "auto (M16 a M30)"], ["pb", "Passo entre as linhas do grupo (mm)", "3·db"]],
limitacoes: ["4 linhas de 2 parafusos junto de CADA mesa (2 fora, na extensão com nervura, e 2 dentro): 16 parafusos; momento nos dois sentidos.", "Parafusos pela distribuição plástica M = 2·Ft·Σh (AISC Design Guide 4 / AISC 358-16, 6.8); a chapa sem alavanca, sem contar a nervura (a favor) — sai mais grossa que no Guia 4.", "A viga precisa de altura para 2 linhas dentro de cada mesa (d − 2·tf − 2·(pfi + pb) ≥ pb)."],
verificacoes: ["paraf-tra", "paraf-cis", "paraf-int", "pressao", "rasgamento", "chapa-alav", "nervura", "solda-penetracao", "solda-filete", "tstub-pilar", "mesa-local", "alma-escoamento", "alma-enrugamento", "solda-enrij", "painel", "painel-axial", "bordas"], reforcos: ["enrijecedor de continuidade", "chapa de reforço da alma"],
fabricacao: 3, montagem: 1, custo: 3, rotacao: "rígida",
dica: "Momento alto, parafusos no limite: o dobro de parafusos na mesa tracionada (8), com nervura na extensão.", desenho: { cena: "vp", el: "chapaEst8" } }),
g({ id: "chapa-ext-estendida-4w", nome: "Chapa de extremidade estendida larga — 4 parafusos por linha (8E-4W)", familia: "rigida", meio: "mista",
aplicacoes: ["viga-mesa-pilar"], calc: null, naoDimensionada: "a distribuição da tração entre os 4 parafusos de cada linha depende da rigidez da mesa da viga e da chapa — sem fórmula amarrada a norma no motor; dimensionar à parte", geometria: null,
parametros: [["g", "Gabaritos (interno e externo, mm)", "—"]],
limitacoes: ["NÃO DIMENSIONADA: sem fórmula amarrada a norma no motor para repartir a tração entre os 4 parafusos da linha — aparece no catálogo e na lista, sem Aplicar.", "Pede viga e pilar de mesa larga (4 parafusos lado a lado)."],
verificacoes: ["nao-dim"], reforcos: [],
fabricacao: 3, montagem: 1, custo: 3, rotacao: "rígida",
dica: "Quatro parafusos lado a lado em cada linha: usada em vigas de mesa larga com momento alto. Não dimensionada no sistema.", desenho: { cena: "vp", el: "chapaEst4w" } }),
g({ id: "cant-topo-assento-sr", nome: "Cantoneiras de topo e de assento (semirrígida)", familia: "semirrigida", meio: "parafusada",
aplicacoes: ["viga-mesa-pilar"], calc: "cantTopoAssento", geometria: { macro: "assento", par: { topoMomento: true } },
parametros: [["cat", "Cantoneira (topo e assento)", "auto (L 127 a L 203)"], ["parafuso", "Parafuso", "auto (M16 a M24)"], ["linhas", "Linhas na mesa da viga", "auto (1 a 3)"]],
limitacoes: ["A de topo leva a tração do binário (T = M/z), a de assento a compressão e a cortante; tudo parafusado.", "Rigidez rotacional NÃO calculada: o cálculo da estrutura trata o nó como rígido — confira a viga também como biapoiada.", "No topo do pilar, o pilar tem de continuar acima da viga (a aba da de topo sobe nele)."],
verificacoes: ["tstub-cant", "tstub-pilar", "paraf-cis", "pressao", "rasgamento", "chapa-tra", "bordas", "alma-escoamento", "alma-enrugamento", "chapa-flex", "mesa-local", "painel"], reforcos: ["enrijecedor de continuidade", "chapa de reforço da alma"],
fabricacao: 1, montagem: 1, custo: 1, rotacao: "semirrígida",
dica: "Duas cantoneiras parafusadas, uma em cima e outra embaixo da viga: transmitem parte do momento, montagem só com parafusos.", desenho: { cena: "vp", el: "topoAssento" } }),
g({ id: "chapa-simples-mesas-rec", nome: "Chapa simples na alma do pilar com as mesas da viga recortadas", familia: "flexivel", meio: "mista",
aplicacoes: ["viga-alma-pilar"], calc: "chapaSimplesMesasRec", geometria: { macro: "chapaSimples" },
parametros: [["b", "Largura das mesas recortadas (mm)", "d − 2·tf − 2·r − 10 do pilar"], ["c", "Comprimento do recorte (mm)", "até passar as mesas do pilar"]],
limitacoes: ["Quando a viga não cabe entre as mesas do pilar: as mesas da viga são recortadas na largura livre até passar a ponta das mesas do pilar.", "O recorte vai no desenho de fabricação (o 3D não recorta a mesa)."],
verificacoes: ["mesas-rec", "paraf-cis", "pressao", "bordas", "chapa-cis", "chapa-flex", "rasgamento", "solda-filete", "alma-viga-cis"], reforcos: [],
fabricacao: 2, montagem: 1, custo: 1, rotacao: "boa",
dica: "A viga mais larga que o vão entre as mesas do pilar: recortam-se as mesas e liga-se a alma com chapa simples.", desenho: { cena: "vp", el: "chapaSimples", mesasRec: true } }),
g({ id: "chapa-simples-tubo", nome: "Chapa simples soldada no pilar tubular", familia: "flexivel", meio: "mista",
aplicacoes: ["viga-pilar-tubo"], calc: "chapaSimplesTubo", geometria: { macro: "chapaSimples", par: { tubo: true } },
parametros: [["t", "Espessura da chapa (mm)", "auto"], ["parafuso", "Parafuso", "auto"]],
limitacoes: ["Tubo CIRCULAR: a parede é verificada (plastificação pelo momento da chapa e punção — EN 1993-1-8, Tabela 7.2; cisalhamento junto à solda).", "Tubo RETANGULAR: a parede sob o momento da chapa não tem fórmula no motor — BLOQUEADA (use a chapa passante).", "Sem a força do pilar (sem cálculo): np = 0,6 adotado (a favor)."],
verificacoes: ["paraf-cis", "pressao", "chapa-cis", "rasgamento", "chapa-flex", "solda-filete", "tubo-parede", "tubo-puncao", "tubo-cis", "alma-viga-cis"], reforcos: ["chapa passante"],
fabricacao: 1, montagem: 1, custo: 1, rotacao: "boa",
dica: "Uma chapa soldada na parede do tubo e a viga aparafusada nela: a mais simples em pilar tubular circular.", desenho: { cena: "tubo-vp", el: "chapa" } }),
g({ id: "chapa-passante-tubo", nome: "Chapa passante no pilar tubular (atravessa o tubo)", familia: "flexivel", meio: "mista",
aplicacoes: ["viga-pilar-tubo"], calc: "chapaPassante", geometria: { macro: "chapaSimples", par: { passante: true } },
parametros: [["t", "Espessura da chapa (mm)", "auto"], ["parafuso", "Parafuso", "auto"]],
limitacoes: ["A chapa atravessa o tubo por rasgos nas duas paredes e é soldada nas duas: a parede recebe só forças ao longo da solda (equilíbrio da chapa sobre dois apoios).", "Vale para tubo circular e retangular; o rasgo é preenchido pela chapa soldada."],
verificacoes: ["paraf-cis", "pressao", "chapa-cis", "rasgamento", "chapa-flex", "passante", "solda-filete", "tubo-cis", "alma-viga-cis"], reforcos: [],
fabricacao: 2, montagem: 1, custo: 2, rotacao: "boa",
dica: "A chapa passa pelo tubo e é soldada nas duas paredes: tira o momento da parede (resolve o tubo retangular).", desenho: { cena: "tubo-vp", el: "passante" } }),
g({ id: "anel-tubo", nome: "Anel (colar) externo no pilar tubular — ligação de momento", familia: "rigida", meio: "soldada",
aplicacoes: ["viga-pilar-tubo"], calc: null, naoDimensionada: "anel (colar) externo em pilar tubular para ligação de momento: as fórmulas da largura e da espessura do anel (CIDECT, Design Guide 9; AISC Design Guide 24) não estão no motor — dimensionar à parte", geometria: null,
parametros: [["b", "Largura do anel (mm)", "—"], ["t", "Espessura (mm)", "—"]],
limitacoes: ["NÃO DIMENSIONADA: o anel externo (diafragma) leva as forças das mesas da viga em volta do tubo; as fórmulas não estão no motor — aparece no catálogo e na lista, sem Aplicar."],
verificacoes: ["nao-dim"], reforcos: [],
fabricacao: 3, montagem: 2, custo: 3, rotacao: "rígida",
dica: "Para engastar a viga num pilar tubular: um anel de chapa em volta do tubo na altura de cada mesa da viga. Não dimensionado no sistema.", desenho: { cena: "tubo-vp", el: "anel" } }),
g({ id: "viga-continua-cabeca", nome: "Viga contínua sobre o pilar — chapa de cabeça", familia: "flexivel", meio: "mista",
aplicacoes: ["viga-sobre-pilar"], calc: "vigaContinuaCabeca", geometria: { macro: "chapaCabeca" },
parametros: [["t", "Espessura da chapa de cabeça (mm)", "auto"], ["parafuso", "Parafuso", "auto (4)"], ["ts", "Enrijecedores de apoio (mm)", "auto"]],
limitacoes: ["O pilar acaba sob a viga, que passa contínua: chapa de cabeça soldada no topo do pilar (ponta FACEADA — a compressão passa por contato), 4 parafusos na mesa de baixo.", "Par de enrijecedores de apoio na viga sobre o pilar SEMPRE (dão também o vínculo de garfo da viga contínua).", "A mesa da viga tem de cobrir a largura do pilar (com a dispersão de 45° na chapa)."],
verificacoes: ["cobertura", "alma-viga-local", "enrij-apoio", "paraf-tra", "paraf-cis", "paraf-int", "pressao", "tstub-pilar", "solda-filete", "bordas"], reforcos: [],
fabricacao: 2, montagem: 1, custo: 1, rotacao: "rotulada",
dica: "A viga passa por cima do pilar: chapa de cabeça no pilar, 4 parafusos e enrijecedores de apoio na viga.", desenho: { cena: "cabeca", el: "cabeca" } }),
g({ id: "viga-viga-recorte-cant", nome: "Viga em viga com recorte da mesa + cantoneira dupla", familia: "flexivel", meio: "parafusada",
aplicacoes: ["viga-viga"], calc: "vigaRecortada", calcPar: { conector: "cantoneiraDupla" }, geometria: { macro: "cantoneiraDupla" },
parametros: [["dc", "Altura do recorte (mm)", "auto (tf da principal + 15)"], ["c", "Comprimento do recorte (mm)", "auto"], ["cat", "Cantoneira", "L89X89X7.9"]],
limitacoes: ["Topo das vigas no mesmo nível: a mesa da secundária é recortada (marcar no desenho de fabricação — o 3D não recorta).", "Seção recortada: flexão local, flambagem local da alma (AISC Manual, Parte 9) e rasgamento verificados; recorte fora de c ≤ 2·d e dc ≤ d/2: bloqueado."],
verificacoes: ["recorte", "recorte-flamb", "rasgamento", "paraf-cis", "pressao", "chapa-cis", "bordas"], reforcos: ["enrijecedor da alma recortada"],
fabricacao: 2, montagem: 1, custo: 1, rotacao: "boa",
dica: "Secundária no mesmo nível da principal: recorta-se a mesa e liga-se a alma por cantoneiras.", desenho: { cena: "vv", el: "cantDupla", recorte: true } }),
g({ id: "viga-viga-recorte-chapa", nome: "Viga em viga com recorte + chapa simples", familia: "flexivel", meio: "mista",
aplicacoes: ["viga-viga"], calc: "vigaRecortada", calcPar: { conector: "chapaSimples" }, geometria: { macro: "chapaSimples" },
parametros: [["dc", "Altura do recorte (mm)", "auto"], ["t", "Espessura da chapa (mm)", "auto"]],
limitacoes: ["Chapa soldada na alma da principal (fábrica); recorte da mesa marcado no desenho de fabricação."],
verificacoes: ["recorte", "recorte-flamb", "rasgamento", "paraf-cis", "pressao", "chapa-cis", "chapa-flex", "solda-filete"], reforcos: [],
fabricacao: 1, montagem: 1, custo: 1, rotacao: "boa",
dica: "A mais econômica para vigas de piso no mesmo nível.", desenho: { cena: "vv", el: "chapaSimples", recorte: true } }),
g({ id: "viga-viga-chapa-topo", nome: "Viga em viga com chapa de topo curta (sem recorte)", familia: "flexivel", meio: "mista",
aplicacoes: ["viga-viga"], calc: "chapaTopoCurta", geometria: { macro: "chapaExtremidade", par: { ext: 0, curta: true, papel: "Chapa de topo curta" } },
parametros: [["t", "Espessura (mm)", "auto"], ["parafuso", "Parafuso", "M20"]],
limitacoes: ["Secundária mais baixa que a altura livre da alma da principal (sem recorte)."],
verificacoes: ["paraf-cis", "pressao", "chapa-cis", "rasgamento", "solda-filete"], reforcos: [],
fabricacao: 2, montagem: 2, custo: 1, rotacao: "média",
dica: "Secundária mais baixa que a principal: chapa de topo curta, sem recorte.", desenho: { cena: "vv", el: "chapaTopoCurta" } }),
g({ id: "emenda-viga-talas-paraf", nome: "Emenda de viga por talas (alma e mesas) parafusadas", familia: "rigida", meio: "parafusada",
aplicacoes: ["emenda-viga"], calc: "emendaVigaTalas", calcPar: { meio: "parafusada" }, geometria: { macro: "emendaCobrejunta" },
parametros: [["tMesa", "Talas das mesas (mm)", "auto"], ["tAlma", "Talas da alma (mm)", "auto"], ["parafuso", "Parafuso", "M20"]],
limitacoes: ["As mesas levam o momento (binário) e a alma leva a cortante (com a excentricidade do grupo) — a favor.", "Fazer a emenda perto do ponto de momento pequeno quando possível."],
verificacoes: ["paraf-cis", "pressao", "rasgamento", "chapa-tra", "chapa-comp", "bordas"], reforcos: [],
fabricacao: 2, montagem: 2, custo: 2, rotacao: "contínua",
dica: "Talas dos dois lados da emenda: continuidade total sem solda na obra.", desenho: { cena: "emenda", el: "talas" } }),
g({ id: "emenda-viga-talas-sold", nome: "Emenda de viga por talas soldadas", familia: "rigida", meio: "soldada",
aplicacoes: ["emenda-viga"], calc: "emendaVigaTalas", calcPar: { meio: "soldada" }, geometria: null,
parametros: [["tMesa", "Talas das mesas (mm)", "auto"], ["solda", "Perna (mm)", "auto"]],
limitacoes: ["Solda de campo: inspeção visual e por líquido penetrante no mínimo."],
verificacoes: ["solda-filete", "chapa-tra", "chapa-comp"], reforcos: [],
fabricacao: 1, montagem: 3, custo: 2, rotacao: "contínua",
dica: "Talas soldadas: sem furos, mas solda na obra.", desenho: { cena: "emenda", el: "talas", solda: true } }),
g({ id: "emenda-viga-chapa-topo", nome: "Emenda de viga por chapas de topo (cumeeira)", familia: "rigida", meio: "mista",
aplicacoes: ["emenda-viga"], calc: "chapaCumeeira", geometria: { macro: "chapaExtremidade", par: { usarExt: true } },
parametros: [["t", "Espessura (mm)", "auto"], ["parafuso", "Parafuso", "auto"]],
limitacoes: ["Duas chapas soldadas nas pontas, aparafusadas entre si: emenda de cumeeira e de transporte."],
verificacoes: ["paraf-tra", "paraf-cis", "paraf-int", "pressao", "chapa-flex", "solda-penetracao", "solda-filete"], reforcos: [],
fabricacao: 2, montagem: 1, custo: 2, rotacao: "rígida",
dica: "A emenda de cumeeira do pórtico: duas chapas de topo aparafusadas.", desenho: { cena: "emenda", el: "chapaTopo" } }),
g({ id: "emenda-tracao-talas", nome: "Emenda de barra tracionada por talas (cantoneira, U ou chapa)", familia: "flexivel", meio: "parafusada",
aplicacoes: ["emenda-barra", "contraventamento", "tirante"], calc: "emendaTracao", geometria: null,
parametros: [["t", "Espessura da tala (mm)", "auto"], ["parafuso", "Parafuso", "M16"]],
limitacoes: ["Barra com força normal (banzo de treliça, diagonal, tirante): a tala na aba ligada (cantoneira, U) ou dos dois lados (chapa).", "Área líquida efetiva com Ct (NBR 8800, 5.2.5)."],
verificacoes: ["paraf-cis", "pressao", "shear-lag", "chapa-tra", "rasgamento", "bordas"], reforcos: [],
fabricacao: 1, montagem: 1, custo: 1, rotacao: "contínua (axial)",
dica: "Emenda de cantoneira, U ou chapa tracionada com talas aparafusadas.", desenho: { cena: "emenda", el: "talas" } }),
g({ id: "emenda-pilar-talas", nome: "Emenda de pilar por talas (com contato)", familia: "rigida", meio: "parafusada",
aplicacoes: ["emenda-pilar"], calc: "emendaPilarTalas", geometria: { macro: "emendaCobrejunta" },
parametros: [["tMesa", "Talas das mesas (mm)", "auto"], ["parafuso", "Parafuso", "M20"]],
limitacoes: ["Faces de contato usinadas/serradas em esquadro: a compressão passa por contato; as talas levam a tração da mesa (momento) e o mínimo da premissa (50 % da compressão — prática da AISC 360-16, J1.4(b); conferir na NBR 8800).", "Pilares de alturas (d) diferentes: chapas de enchimento (não automático)."],
verificacoes: ["paraf-cis", "pressao", "chapa-tra", "rasgamento", "bordas"], reforcos: [],
fabricacao: 2, montagem: 2, custo: 2, rotacao: "contínua",
dica: "Emenda acima do piso (≈ 1 m): talas nas mesas e na alma, contato pleno nas pontas.", desenho: { cena: "emendaPilar", el: "talas" } }),
g({ id: "emenda-pilar-chapa-topo", nome: "Emenda de pilar por chapas de topo", familia: "rigida", meio: "mista",
aplicacoes: ["emenda-pilar"], calc: "emendaPilarChapa", geometria: { macro: "chapaExtremidade", par: { usarExt: true, emenda: true } },
parametros: [["t", "Espessura (mm)", "auto"], ["parafuso", "Parafuso", "auto"]],
limitacoes: ["Útil na troca de perfil (pilar de cima menor): a chapa faz a transição."],
verificacoes: ["paraf-tra", "paraf-cis", "chapa-flex", "solda-filete"], reforcos: [],
fabricacao: 2, montagem: 1, custo: 2, rotacao: "rígida",
dica: "Duas chapas de topo aparafusadas: emenda rápida e transição de perfil.", desenho: { cena: "emendaPilar", el: "chapaTopo" } }),
g({ id: "emenda-pilar-soldada", nome: "Emenda de pilar soldada (penetração total)", familia: "rigida", meio: "soldada",
aplicacoes: ["emenda-pilar"], calc: "emendaPilarSoldada", geometria: null,
parametros: [["solda", "Penetração total nas mesas e na alma", "—"]],
limitacoes: ["Solda de campo com chanfro e inspeção por ultrassom; usar cantoneiras de montagem provisórias."],
verificacoes: ["solda-penetracao"], reforcos: [],
fabricacao: 1, montagem: 3, custo: 2, rotacao: "contínua",
dica: "Emenda soldada: a seção inteira continua; exige solda qualificada na obra.", desenho: { cena: "emendaPilar", el: "soldada" } }),
g({ id: "base-rotulada", nome: "Placa de base rotulada (chumbadores pré-instalados)", familia: "flexivel", meio: "mista",
aplicacoes: ["base"], calc: "placaBase", calcPar: { tipo: "rotulada" }, geometria: { macro: "placaBase" },
parametros: [["t", "Espessura (mm)", "auto"], ["parafuso", "Chumbador", "auto (3/4\" mínimo)"]],
limitacoes: ["4 chumbadores com gancho, furo alargado na placa e graute sem retração.", "Cone de concreto e bloco: projeto de fundação."],
verificacoes: ["concreto", "placa-flex", "chumbador", "solda-filete"], reforcos: ["barra de cisalhamento"],
fabricacao: 1, montagem: 1, custo: 1, rotacao: "rotulada (fundação mais leve)",
dica: "Base articulada: a fundação recebe só força, sem momento.", desenho: { cena: "base", el: "rotulada" } }),
g({ id: "base-engastada", nome: "Placa de base engastada (sem enrijecedores)", familia: "rigida", meio: "mista",
aplicacoes: ["base"], calc: "placaBase", calcPar: { tipo: "engastada" }, geometria: { macro: "placaBase" },
parametros: [["t", "Espessura (mm)", "auto"], ["parafuso", "Chumbador", "auto"]],
limitacoes: ["Chumbadores nas extremidades da direção do momento (2 a 4 por lado); placa grossa quando o momento é alto."],
verificacoes: ["concreto", "placa-flex", "chumbador", "solda-filete", "solda-penetracao"], reforcos: ["nervuras (enrijecedores)", "barra de cisalhamento"],
fabricacao: 1, montagem: 1, custo: 2, rotacao: "engastada",
dica: "Base de momento: deixa o pórtico mais rígido; a fundação recebe o momento.", desenho: { cena: "base", el: "engastada" } }),
g({ id: "base-engastada-enrij", nome: "Placa de base engastada com enrijecedores (nervuras)", familia: "rigida", meio: "soldada",
aplicacoes: ["base"], calc: "placaBaseEnrijecida", geometria: { macro: "placaBase" },
parametros: [["hs", "Altura das nervuras (mm)", "auto"], ["ts", "Espessura das nervuras (mm)", "auto"]],
limitacoes: ["Nervuras no prolongamento das mesas reduzem o balanço da placa: placa mais fina; modelo simplificado (balanço reduzido) — conferir.", "O 3D desenha a placa e os chumbadores; as nervuras vão no desenho de fabricação."],
verificacoes: ["concreto", "placa-flex", "chumbador", "enrijecedor", "solda-filete"], reforcos: [],
fabricacao: 2, montagem: 1, custo: 2, rotacao: "engastada",
dica: "Momento alto na base: nervuras soldadas no pilar e na placa.", desenho: { cena: "base", el: "enrijecida" } }),
g({ id: "base-barra-cisalhamento", nome: "Placa de base com barra de cisalhamento", familia: "reforco", meio: "soldada",
aplicacoes: ["base"], calc: "barraCisalhamento", geometria: null,
parametros: [["bl", "Largura da barra (mm)", "auto"], ["hl", "Altura embutida (mm)", "auto"]],
limitacoes: ["Leva a força horizontal por contato no concreto (nicho grauteado); os chumbadores ficam só à tração.", "O arrancamento do concreto à frente da barra é do projeto de fundação."],
verificacoes: ["concreto", "chapa-flex", "solda-filete"], reforcos: [],
fabricacao: 1, montagem: 2, custo: 1, rotacao: "—",
dica: "Quando a cortante na base passa do que os chumbadores aguentam.", desenho: { cena: "base", el: "lug" } }),
g({ id: "base-chumbador-quimico", nome: "Placa de base com chumbador químico (pós-instalado)", familia: "flexivel", meio: "mista",
aplicacoes: ["base"], calc: "chumbadorQuimico", geometria: { macro: "placaBase" },
parametros: [["parafuso", "Barra roscada", "auto"], ["hef", "Embutimento (mm)", "dado do fabricante"]],
limitacoes: ["Para fundação existente: o aço da barra é verificado; a aderência do adesivo e o cone de concreto são dados do fabricante (avaliação técnica) — NÃO verificados aqui."],
verificacoes: ["concreto", "placa-flex", "chumbador"], reforcos: [],
fabricacao: 1, montagem: 2, custo: 2, rotacao: "rotulada",
dica: "Base sobre bloco existente: furo, limpeza e adesivo; a resistência vem do catálogo do fabricante.", desenho: { cena: "base", el: "quimico" } }),
g({ id: "gusset-contravento-no", nome: "Gusset de contraventamento no nó viga-pilar", familia: "flexivel", meio: "mista",
aplicacoes: ["contraventamento"], calc: "gussetContravento", geometria: { macro: "contraventamento" },
parametros: [["t", "Espessura do gusset (mm)", "auto"], ["parafuso", "Parafuso", "M16"], ["parafusos", "Parafusos na diagonal", "auto"]],
limitacoes: ["Gusset soldado no apoio (fábrica), diagonal aparafusada; a força da diagonal é a do cálculo (tração e compressão)."],
verificacoes: ["paraf-cis", "pressao", "rasgamento", "whitmore", "chapa-comp", "shear-lag", "solda-filete", "bordas"], reforcos: [],
fabricacao: 1, montagem: 1, custo: 1, rotacao: "articulada",
dica: "A chapa onde a diagonal chega: a força se espalha a 30° (largura de Whitmore).", desenho: { cena: "cv", el: "no" } }),
g({ id: "gusset-contravento-meio", nome: "Gusset de contraventamento no meio do vão (V / V invertido)", familia: "flexivel", meio: "mista",
aplicacoes: ["contraventamento"], calc: "gussetContravento", geometria: { macro: "contraventamento" },
parametros: [["t", "Espessura do gusset (mm)", "auto"], ["parafuso", "Parafuso", "M16"]],
limitacoes: ["Duas diagonais no meio da viga: a viga recebe a diferença das componentes verticais (verificar a viga no cálculo da estrutura)."],
verificacoes: ["paraf-cis", "pressao", "rasgamento", "whitmore", "chapa-comp", "solda-filete"], reforcos: ["enrijecedor da viga no gusset"],
fabricacao: 1, montagem: 1, custo: 1, rotacao: "articulada",
dica: "Contraventamento em V: as duas diagonais chegam num gusset na viga.", desenho: { cena: "cv", el: "meio" } }),
g({ id: "gusset-tubo-lingua", nome: "Diagonal tubular com chapa de língua (tubo fendido soldado)", familia: "flexivel", meio: "soldada",
aplicacoes: ["contraventamento", "tubular"], calc: "gussetTubo", geometria: null,
parametros: [["t", "Espessura da chapa de língua (mm)", "auto"], ["Lw", "Comprimento das soldas (mm)", "≥ D"]],
limitacoes: ["O tubo é fendido e soldado nas duas faces da chapa (4 filetes); comprimento de solda ≥ D (Ct da NBR 8800, 5.2.5 — conferir).", "Ponta do tubo fechada (tampa) contra água."],
verificacoes: ["solda-filete", "chapa-cis", "shear-lag", "whitmore", "chapa-comp"], reforcos: [],
fabricacao: 2, montagem: 1, custo: 2, rotacao: "articulada",
dica: "Diagonal de tubo: a ponta é fendida e soldada sobre a chapa (língua) que vai no gusset.", desenho: { cena: "cv", el: "lingua" } }),
g({ id: "contravento-cruz", nome: "Cruzamento de diagonais em X (emenda da diagonal interrompida)", familia: "flexivel", meio: "parafusada",
aplicacoes: ["contraventamento"], calc: "emendaTracao", calcPar: { cruz: true }, geometria: null,
parametros: [["parafuso", "Parafuso", "M16"]],
limitacoes: ["Uma diagonal passa contínua; a outra é interrompida e emendada por talas; um parafuso no cruzamento trava as duas fora do plano."],
verificacoes: ["paraf-cis", "pressao", "shear-lag", "chapa-tra", "rasgamento"], reforcos: [],
fabricacao: 1, montagem: 1, custo: 1, rotacao: "articulada",
dica: "No X do contraventamento, as diagonais se cruzam com uma emenda e um parafuso de travamento.", desenho: { cena: "cv", el: "cruz" } }),
g({ id: "contravento-barra-redonda", nome: "Contraventamento em barra redonda (rosca, porca e chapa de apoio)", familia: "flexivel", meio: "mista",
aplicacoes: ["contraventamento", "tirante"], calc: "barraRedonda", geometria: { macro: "barraRedonda" },
parametros: [["d", "Diâmetro da barra (mm)", "do cálculo"]],
limitacoes: ["Só tração (a barra frouxa sai na compressão); arruela biselada e contraporca."],
verificacoes: ["barra-redonda", "chapa-flex", "solda-filete"], reforcos: [],
fabricacao: 1, montagem: 1, custo: 1, rotacao: "articulada",
dica: "O contraventamento mais leve de galpão: barra redonda tracionada.", desenho: { cena: "cv", el: "barra" } }),
g({ id: "no-trelica-gusset", nome: "Nó de treliça com gusset parafusado", familia: "flexivel", meio: "parafusada",
aplicacoes: ["no-trelica"], calc: "gussetContravento", calcPar: { trelica: true }, geometria: { macro: "noTrelica" },
parametros: [["t", "Espessura do gusset (mm)", "auto"], ["parafuso", "Parafuso", "M16"]],
limitacoes: ["As barras concorrem no nó (eixos no mesmo ponto) — a excentricidade do nó não é considerada.", "A barra mais carregada do nó governa o gusset."],
verificacoes: ["paraf-cis", "pressao", "rasgamento", "whitmore", "chapa-comp", "shear-lag"], reforcos: [],
fabricacao: 1, montagem: 1, custo: 1, rotacao: "articulada",
dica: "Todas as barras do nó aparafusadas num gusset só.", desenho: { cena: "trelica", el: "gusset" } }),
g({ id: "tubo-t-y", nome: "Nó soldado em perfil tubular — T / Y", familia: "flexivel", meio: "soldada",
aplicacoes: ["no-trelica", "tubular"], calc: "noTubular", calcPar: { tipo: "T" }, geometria: null,
parametros: [["theta", "Ângulo da diagonal (°)", "do modelo"]],
limitacoes: ["Limites de validade (β, 2γ, d1/t1) da NBR 16239:2013 — fora deles, não verificado.", "Solda em todo o contorno (perna ≥ a resistência da barra)."],
verificacoes: ["tubo-no", "solda-filete"], reforcos: ["chapa de reforço da face do banzo"],
fabricacao: 2, montagem: 2, custo: 2, rotacao: "articulada",
dica: "A diagonal tubular soldada direto no banzo: sem chapa, mas a face do banzo pode plastificar.", desenho: { cena: "tubo", el: "T" } }),
g({ id: "tubo-k", nome: "Nó soldado em perfil tubular — K com afastamento", familia: "flexivel", meio: "soldada",
aplicacoes: ["no-trelica", "tubular"], calc: "noTubular", calcPar: { tipo: "K" }, geometria: null,
parametros: [["g", "Afastamento entre as diagonais (mm)", "≥ t1 + t2"]],
limitacoes: ["Afastamento g ≥ t1 + t2 e dentro dos limites da NBR 16239:2013."],
verificacoes: ["tubo-no", "solda-filete"], reforcos: [],
fabricacao: 2, montagem: 2, custo: 2, rotacao: "articulada",
dica: "Duas diagonais no mesmo nó do banzo, com uma folga entre elas.", desenho: { cena: "tubo", el: "K" } }),
g({ id: "clip-terca", nome: "Clip de terça (cantoneira soldada na viga)", familia: "flexivel", meio: "mista",
aplicacoes: ["terca"], calc: "clipTerca", geometria: { macro: "clipTerca" },
parametros: [["cat", "Cantoneira", "L76X76X6.4"], ["parafuso", "Parafuso", "M12"]],
limitacoes: ["Terça de chapa fina: pressão de contato pela NBR 14762:2010."],
verificacoes: ["paraf-cis", "chapa-fina", "chapa-flex", "solda-filete", "rasgamento"], reforcos: [],
fabricacao: 1, montagem: 1, custo: 1, rotacao: "apoiada",
dica: "O apoio da terça na viga do pórtico.", desenho: { cena: "terca", el: "clip" } }),
g({ id: "consolo", nome: "Consolo soldado para viga de rolamento", familia: "rigida", meio: "soldada",
aplicacoes: ["consolo"], calc: "consolo", geometria: { macro: "consolo" },
parametros: [["perfil", "Perfil do consolo", "auto (W)"], ["e", "Excentricidade (mm)", "da viga de rolamento"]],
limitacoes: ["FADIGA da ponte rolante (NBR 8800, Anexo K): NÃO verificada aqui — obrigatória no projeto.", "Força horizontal (frenagem/impacto) informada pelo projeto."],
verificacoes: ["chapa-flex", "alma-viga-cis", "solda-penetracao", "solda-filete", "mesa-local", "alma-escoamento", "enrijecedor"], reforcos: ["enrijecedor de continuidade"],
fabricacao: 2, montagem: 1, custo: 2, rotacao: "engastado no pilar",
dica: "Braço soldado no pilar que recebe a viga da ponte rolante.", desenho: { cena: "consolo", el: "consolo" } }),
g({ id: "tirante", nome: "Ligação de tirante / pendural (barra redonda com rosca)", familia: "flexivel", meio: "mista",
aplicacoes: ["tirante"], calc: "barraRedonda", calcPar: { tirante: true }, geometria: null,
parametros: [["d", "Diâmetro (mm)", "auto"]],
limitacoes: ["Porca e contraporca sobre chapa de apoio soldada; só tração."],
verificacoes: ["barra-redonda", "chapa-flex", "solda-filete"], reforcos: [],
fabricacao: 1, montagem: 1, custo: 1, rotacao: "articulada",
dica: "Barra que pendura ou amarra: rosca, porca e chapa de apoio.", desenho: { cena: "tirante", el: "tirante" } })
];
var i = "Na MESA: a mesa do pilar sob os parafusos (T-stub, EN 1993-1-8 Tabela 6.4) ou sob a mesa soldada (5.7.2), o escoamento e o enrugamento da alma (5.7.3 e 5.7.4) → enrijecedores de continuidade; o painel da alma → chapa de reforço.";
var j = "Na ALMA: BLOQUEADA — o momento entra pela alma do pilar, que flete fora do plano (não verificado); gire o pilar para ligar na mesa.";
var k = {
"cant-dupla-paraf": { mesa: "Na MESA: parafusos na mesa do pilar (pressão de contato na mesa; borda dos furos na mesa).", alma: "Na ALMA: parafusos na alma (pressão de contato com tw do pilar); o par de cantoneiras (2·aba + tw) tem de caber entre as mesas, fora das raízes." },
"cant-dupla-sold-paraf": { mesa: "Na MESA: parafusos na mesa do pilar.", alma: "Na ALMA: parafusos na alma; o par de cantoneiras tem de caber entre as mesas." },
"cant-simples": { mesa: "Na MESA: parafusos na mesa do pilar.", alma: "Na ALMA: parafusos na alma; a cantoneira tem de caber entre as mesas." },
"chapa-simples": { mesa: "Na MESA: a chapa é soldada na mesa do pilar.", alma: "Na ALMA: a chapa é soldada na alma; a viga tem de caber entre as mesas (bf ≤ d − 2·tf − 10 mm) — senão, as mesas da viga recortadas." },
"chapa-dupla": { mesa: "Na MESA: as duas chapas soldadas na mesa.", alma: "Na ALMA: as duas chapas soldadas na alma; a viga tem de caber entre as mesas." },
"chapa-topo-curta": { mesa: "Na MESA: parafusos na mesa do pilar (borda dos furos na mesa).", alma: "Na ALMA: parafusos na alma; a chapa (largura) e a viga têm de caber entre as mesas." },
"cant-assento": { mesa: "Na MESA: o assento aparafusado na mesa.", alma: "Na ALMA: o assento aparafusado na alma; a cantoneira (comprimento) tem de caber entre as mesas." },
"cant-assento-enrij": { mesa: "Na MESA: chapa de assento e enrijecedor soldados na mesa.", alma: "Na ALMA: BLOQUEADA — a alma flete fora do plano sob o enrijecedor (não verificado)." },
"chapa-ext-estendida": { mesa: i, alma: j }, "chapa-ext-estendida-enrij": { mesa: i, alma: j },
"chapa-ext-estendida-4es": { mesa: i, alma: j }, "chapa-ext-estendida-8": { mesa: i, alma: j }, "chapa-ext-estendida-4w": { mesa: "Na MESA: não dimensionada.", alma: j },
"chapa-ext-ajustada": { mesa: i, alma: j }, "chapa-ext-ajustada-enrij": { mesa: i, alma: j },
"talas-mesa-paraf": { mesa: i, alma: j }, "talas-mesa-sold": { mesa: i, alma: j },
"soldada-direta": { mesa: i + " Enrijecedores e chapa de reforço com as soldas verificadas (5.7.9; AISC 360-16 J10.8 e J10.9).", alma: j },
"misula": { mesa: i, alma: j },
"reforco-alma-pilar": { mesa: "Na MESA (viga de momento na mesa): a chapa de reforço no painel da alma.", alma: null }, "enrijecedor-continuidade": { mesa: "Na MESA: enrijecedores na altura das mesas da viga.", alma: null },
"cant-topo-assento-sr": { mesa: "Na MESA: a mesa do pilar sob a cantoneira de topo (T-stub, EN 1993-1-8 Tabela 6.4), forças localizadas e painel.", alma: "Na ALMA: BLOQUEADA — a alma flete fora do plano (não verificado)." },
"chapa-simples-mesas-rec": { mesa: null, alma: "Na ALMA: a viga entra entre as mesas com as mesas recortadas na largura livre; a seção recortada é verificada à flexão." }
};
var l = ["cant-dupla-paraf", "cant-dupla-sold-paraf", "cant-simples", "chapa-simples", "chapa-dupla", "chapa-topo-curta", "cant-assento", "cant-assento-enrij"];
h.forEach(function (W) { if (k[W.id]) W.faces = k[W.id]; if (l.indexOf(W.id) >= 0) W.entreMesas = true; });
var m = {}; h.forEach(function (W) { m[W.id] = W; });
var n = "#1d2733", o = "#c5d0dc", p = "#4f6275", q = "#e9a23b", r = "#a86a10", s = "#3a4652", t = "#d6d1c7", u = "#8a94a3";
function v(W, X, Y, Z, _, $) { return '<rect x="' + W + '" y="' + X + '" width="' + Y + '" height="' + Z + '" fill="' + (_ || o) + '" stroke="' + ($ || p) + '" stroke-width="1.2"/>'; }
function w(W, X, Y, Z) { return v(W, X, Y, Z, q, r); }
function x(W, X) { return '<circle cx="' + W + '" cy="' + X + '" r="3.4" fill="' + s + '"/>'; }
function y(W, X, Y, Z) { var _ = ""; for (var $ = 0; $ < Y; $++) _ += x(W, X + $ * Z); return _; }
function z(W, X, Y) { return '<polygon points="' + W.map(function (Z) { return Z[0] + "," + Z[1]; }).join(" ") + '" fill="' + (X || o) + '" stroke="' + (Y || p) + '" stroke-width="1.2"/>'; }
function A(W, X, Y, Z, _, $, aa) { return '<line x1="' + W + '" y1="' + X + '" x2="' + Y + '" y2="' + Z + '" stroke="' + (_ || n) + '" stroke-width="' + ($ || 1.4) + '"' + (aa ? ' stroke-dasharray="' + aa + '"' : "") + "/>"; }
function B(W, X) { return z([[W, X], [W + 6, X], [W, X - 6]], r, r); }
function C(W, X, Y, Z) { return '<text x="' + W + '" y="' + X + '" font-size="10" font-family="sans-serif" fill="' + n + '" text-anchor="' + (Z || "start") + '">' + Y + "</text>"; }
function D(W, X) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" width="320" height="200">' + W + (X ? C(160, 194, X, "middle") : "") + "</svg>"; }
function E(W) { return v(W, 10, 12, 170) + v(W + 12, 10, 34, 170, "#dde4ec") + v(W + 46, 10, 12, 170) + A(W + 29, 10, W + 29, 180, u, 0.8, "4 3"); }
function F(W, X, Y, Z) { Z = Z || 300; return v(W, X, Z - W, 7) + v(W, X + Y - 7, Z - W, 7) + v(W, X + 7, Z - W, Y - 14, "#dde4ec"); }
function G(W) {
var X = E(60), Y = 124, Z = 62, _ = 76;
if (W.el === "misula") { X += F(Y + 4, Z, _) + z([[Y + 4, Z + _], [Y + 80, Z + _], [Y + 4, Z + _ + 40]], q, r) + w(Y - 6, Z - 14, 10, _ + 58) + y(Y - 1, Z - 8, 2, 9) + y(Y - 1, Z + _ + 26, 2, 9); }
else if (W.el === "chapaEst") { X += F(Y + 4, Z, _) + w(Y - 6, Z - 22, 10, _ + 44) + y(Y - 1, Z - 14, 1, 0) + y(Y - 1, Z + 14, 1, 0) + y(Y - 1, Z + _ - 14, 1, 0) + y(Y - 1, Z + _ + 14, 1, 0) + B(Y + 4, Z) + B(Y + 4, Z + _); }
else if (W.el === "chapaEst8") { X += F(Y + 4, Z, _) + w(Y - 6, Z - 34, 10, _ + 68) + y(Y - 1, Z - 27, 2, 11) + y(Y - 1, Z + 13, 2, 11) + y(Y - 1, Z + _ - 24, 2, 11) + y(Y - 1, Z + _ + 16, 2, 11) + z([[Y + 4, Z], [Y + 40, Z], [Y + 4, Z - 30]], q, r) + z([[Y + 4, Z + _], [Y + 40, Z + _], [Y + 4, Z + _ + 30]], q, r) + C(Y + 44, Z - 18, "8 por mesa"); }
else if (W.el === "chapaEst4w") { X += F(Y + 4, Z, _) + w(Y - 6, Z - 22, 10, _ + 44) + y(Y - 1, Z - 14, 1, 0) + y(Y - 1, Z + 14, 1, 0) + y(Y - 1, Z + _ - 14, 1, 0) + y(Y - 1, Z + _ + 14, 1, 0) + C(Y + 30, Z - 10, "4 parafusos por linha") + C(Y + 30, Z + _ + 20, "não dimensionada"); }
else if (W.el === "topoAssento") { X += F(130, Z, _) + w(118, Z - 7, 44, 7) + w(118, Z - 47, 7, 40) + w(118, Z + _, 44, 7) + w(118, Z + _, 7, 40) + y(122, Z - 30, 1, 0) + y(122, Z + _ + 26, 1, 0) + y(142, Z - 4, 1, 0) + y(154, Z - 4, 1, 0) + y(142, Z + _ + 4, 1, 0) + y(154, Z + _ + 4, 1, 0) + C(172, Z - 22, "T = M/z") + C(172, Z + _ + 28, "C, V"); }
else if (W.el === "chapaAjust") { X += F(Y + 4, Z, _) + w(Y - 6, Z, 10, _) + y(Y - 1, Z + 16, 2, 12) + y(Y - 1, Z + _ - 28, 2, 12); }
else if (W.el === "soldada") { X += F(118, Z, _) + B(118, Z + 7) + B(118, Z + _) + C(150, Z - 6, "penetração total"); }
else if (W.el === "talas") { X += F(130, Z, _) + w(118, Z - 8, 90, 8) + w(118, Z + _, 90, 8) + y(150, Z - 4, 1, 0) + y(170, Z - 4, 1, 0) + y(190, Z - 4, 1, 0) + y(150, Z + _ + 4, 1, 0) + y(170, Z + _ + 4, 1, 0) + y(190, Z + _ + 4, 1, 0) + (W.solda ? B(200, Z - 8) : "") + w(120, Z + 22, 26, 32) + y(138, Z + 30, 2, 16); }
else if (W.el === "cantDupla" || W.el === "cantSimples") { X += F(130, Z, _) + w(118, Z + 14, 30, _ - 28) + y(124, Z + 22, 3, 16) + y(140, Z + 22, 3, 16) + (W.solda ? B(146, Z + 14) : ""); }
else if (W.el === "chapaSimples") { X += F(134, Z, _) + w(118, Z + 12, 40, _ - 24) + y(146, Z + 20, 3, 18) + B(118, Z + 12) + (W.dupla ? v(118, Z + 8, 40, 4, "#f2c27a", r) + C(160, Z + 6, "2 chapas") : "") + (W.mesasRec ? v(134, Z - 1, 40, 9, "#ffffff", u) + v(134, Z + _ - 8, 40, 9, "#ffffff", u) + C(178, Z - 4, "mesas recortadas") : ""); }
else if (W.el === "chapaTopoCurta") { X += F(128, Z, _) + w(118, Z + 10, 10, _ - 20) + y(123, Z + 20, 3, 18) + B(128, Z + 10); }
else if (W.el === "assento" || W.el === "assentoEnrij") { X += F(130, Z, _) + w(118, Z + _, 40, 7) + w(118, Z + _, 7, 36) + y(122, Z + _ + 22, 1, 0) + w(118, Z - 7, 30, 7) + (W.el === "assentoEnrij" ? z([[125, Z + _ + 7], [156, Z + _ + 7], [125, Z + _ + 44]], q, r) : ""); }
else if (W.el === "doubler") { X += F(118, Z, _) + w(76, Z - 10, 26, _ + 20) + C(89, Z - 14, "reforço", "middle"); }
else if (W.el === "enrij") { X += F(118, Z, _) + w(72, Z, 34, 7) + w(72, Z + _ - 7, 34, 7); }
if (W.enrij && W.el !== "enrij") X += w(72, Z, 34, 7) + w(72, Z + _ - 7, 34, 7);
if (W.nervura) X += z([[Y + 4, Z], [Y + 34, Z], [Y + 4, Z - 20]], q, r) + z([[Y + 4, Z + _], [Y + 34, Z + _], [Y + 4, Z + _ + 20]], q, r) + C(Y + 38, Z - 12, "nervura");
if (W.recorte) X += "";
return X;
}
function H(W) {
var X = v(40, 50, 60, 9) + v(66, 59, 8, 82, "#dde4ec") + v(40, 141, 60, 9), Y = 50, Z = 70;
if (W.recorte) { X += v(100, Y + 16, 200, 7) + v(100, Y + Z - 7 + 16, 200, 7) + v(100, Y + 23, 200, Z - 14, "#dde4ec") + z([[100, 50], [140, 50], [140, 66], [100, 66]], "#ffffff", u); X = X.replace(/(<rect x="100" y="66")/, "$1"); }
else X += F(100, Y + 30, 50);
var _ = W.recorte ? Y + 30 : Y + 40;
if (W.el === "cantDupla") X += w(74, _, 34, 40) + y(80, _ + 8, 3, 12) + y(98, _ + 8, 3, 12);
else if (W.el === "chapaSimples") X += w(74, _, 44, 40) + y(106, _ + 8, 3, 12) + B(74, _);
else if (W.el === "chapaTopoCurta") X += w(74, _, 10, 34) + y(79, _ + 8, 3, 9);
if (W.recorte) X += C(150, 44, "recorte da mesa");
return X;
}
function I(W) {
var X = F(20, 70, 60, 157) + F(163, 70, 60, 300), Y = 70, Z = 60;
if (W.el === "talas") X += w(110, Y - 7, 100, 7) + w(110, Y + Z, 100, 7) + w(125, Y + 15, 70, 30) + y(120, Y - 3, 1, 0) + y(140, Y - 3, 1, 0) + y(180, Y - 3, 1, 0) + y(200, Y - 3, 1, 0) + y(140, Y + 24, 2, 12) + y(180, Y + 24, 2, 12) + (W.solda ? B(110, Y - 7) + B(204, Y - 7) : "");
else if (W.el === "chapaTopo") X += w(151, Y - 16, 6, Z + 32) + w(157, Y - 16, 6, Z + 32) + y(157, Y - 9, 1, 0) + y(157, Y + 12, 2, 36) + y(157, Y + Z + 9, 1, 0);
return X;
}
function J(W) {
var X = v(130, 10, 12, 82) + v(142, 10, 36, 82, "#dde4ec") + v(178, 10, 12, 82) + v(130, 98, 12, 82) + v(142, 98, 36, 82, "#dde4ec") + v(178, 98, 12, 82);
if (W.el === "talas") X += w(122, 60, 8, 70) + w(190, 60, 8, 70) + y(126, 68, 2, 14) + y(126, 110, 2, 14) + y(194, 68, 2, 14) + y(194, 110, 2, 14) + w(148, 70, 24, 50);
else if (W.el === "chapaTopo") X += w(116, 89, 88, 5) + w(116, 94, 88, 5) + y(122, 94, 1, 0) + y(198, 94, 1, 0);
else if (W.el === "soldada") X += B(130, 96) + B(178, 96) + C(206, 98, "penetração total");
return X;
}
function K(W) {
var X = '<rect x="40" y="140" width="240" height="44" fill="' + t + '" stroke="' + u + '"/>' + v(132, 20, 10, 112) + v(142, 20, 36, 112, "#dde4ec") + v(178, 20, 10, 112);
var Y = W.el === "engastada" || W.el === "enrijecida";
var Z = Y ? 92 : 112, _ = Y ? 136 : 96;
X += w(Z, 132, _, 9) + v(Z, 141, _, 5, "#ece8de", u);
var $ = Y ? [Z + 14, Z + _ - 14] : [Z + 12, Z + _ - 12];
$.forEach(function (aa) { X += A(aa, 120, aa, 180, s, 3) + v(aa - 6, 126, 12, 6, s, s) + (W.el !== "quimico" ? A(aa, 180, aa + 8, 180, s, 3) : ""); });
if (W.el === "enrijecida") X += z([[Z, 132], [132, 132], [132, 92]], q, r) + z([[188, 132], [Z + _, 132], [188, 92]], q, r);
if (W.el === "lug") X += w(152, 146, 16, 26);
if (W.el === "quimico") X += C(250, 176, "adesivo");
return X;
}
function L(W) {
var X = E(30) + F(88, 20, 40);
if (W.el === "meio") { X = F(20, 30, 40) + w(140, 70, 40, 30) + A(150, 100, 60, 180, p, 8) + A(170, 100, 260, 180, p, 8) + y(150, 92, 1, 0) + y(170, 92, 1, 0); return X; }
if (W.el === "barra") return X + w(88, 60, 26, 10) + A(100, 66, 280, 180, s, 3) + v(96, 58, 10, 6, s, s);
if (W.el === "lingua") return X + z([[88, 60], [150, 60], [150, 82], [110, 120], [88, 120]], q, r) + z([[112, 88], [124, 80], [176, 160], [164, 168]], "#f2c27a", r) + A(170, 164, 280, 184, p, 14) + B(150, 110) + C(200, 150, "tubo fendido");
if (W.el === "cruz") return E(30) + A(90, 30, 290, 180, p, 8) + A(90, 180, 180, 112, p, 8) + A(200, 98, 290, 30, p, 8) + w(172, 92, 36, 30) + y(190, 105, 1, 0) + y(178, 112, 1, 0) + y(202, 98, 1, 0);
return X + z([[88, 60], [150, 60], [150, 82], [110, 120], [88, 120]], q, r) + A(122, 92, 280, 184, p, 10) + y(124, 94, 1, 0) + y(140, 104, 1, 0);
}
function M(W) {
return v(20, 120, 280, 12) + z([[110, 60], [210, 60], [230, 120], [90, 120]], q, r) + A(160, 120, 90, 20, p, 10) + A(160, 120, 230, 20, p, 10) + y(130, 84, 1, 0) + y(145, 104, 1, 0) + y(190, 84, 1, 0) + y(175, 104, 1, 0) + y(120, 126, 1, 0) + y(200, 126, 1, 0);
}
function N(W) {
var X = v(20, 120, 280, 26, o, p);
if (W.el === "K") X += z([[118, 120], [138, 120], [88, 30], [68, 30]], o, p) + z([[182, 120], [202, 120], [252, 30], [232, 30]], o, p) + B(118, 120) + B(196, 120) + C(160, 114, "g", "middle");
else X += z([[150, 120], [172, 120], [172, 30], [150, 30]], o, p) + B(144, 120) + B(172, 120);
return X + C(26, 160, "banzo (tubo)");
}
function O(W) { return F(20, 110, 40) + w(140, 74, 7, 36) + w(140, 104, 34, 6) + v(147, 60, 40, 50, "#dde4ec") + y(152, 82, 2, 12) + C(196, 70, "terça"); }
function P(W) { return E(40) + w(98, 80, 110, 8) + w(98, 120, 80, 8) + z([[98, 88], [208, 88], [178, 120], [98, 120]], "#f2c27a", r) + v(150, 50, 90, 30) + A(195, 30, 195, 50, n, 1.4) + z([[189, 44], [201, 44], [195, 50]], n, n) + B(98, 80) + B(98, 128); }
function Q(W) { return F(20, 20, 40) + w(140, 60, 40, 8) + A(160, 60, 160, 190, s, 3) + v(152, 68, 16, 6, s, s) + v(152, 75, 16, 5, s, s); }
function R(W) {
var X = v(40, 10, 70, 170, "#dde4ec") + A(40, 10, 40, 180, p, 2.4) + A(110, 10, 110, 180, p, 2.4) + A(75, 10, 75, 180, u, 0.8, "4 3"), Y = 62, Z = 76;
if (W.el === "passante") X += F(140, Y, Z) + w(40, Y + 12, 140, Z - 24) + y(166, Y + 20, 3, 18) + A(40, Y + 12, 110, Y + 12, r, 1, "3 2") + B(110, Y + 12) + B(40, Y + 12) + C(120, Y - 6, "atravessa o tubo");
else if (W.el === "anel") X += F(130, Y, Z) + w(20, Y - 4, 110, 8) + w(20, Y + Z - 4, 110, 8) + C(140, Y - 10, "anel em volta do tubo") + C(140, Y + Z + 22, "não dimensionado");
else X += F(140, Y, Z) + w(110, Y + 12, 50, Z - 24) + y(150, Y + 20, 3, 18) + B(110, Y + 12) + C(120, Y - 6, "chapa soldada no tubo");
return X + C(44, 194 - 10, "tubo");
}
function S(W) {
var X = v(20, 40, 280, 8) + v(20, 112, 280, 8) + v(20, 48, 280, 64, "#dde4ec") + v(132, 128, 12, 60) + v(144, 128, 32, 60, "#dde4ec") + v(176, 128, 12, 60);
X += w(116, 120, 88, 8) + y(122, 116, 1, 0) + y(198, 116, 1, 0) + w(134, 48, 6, 64) + w(180, 48, 6, 64) + B(132, 128) + B(188, 128);
return X + C(214, 60, "viga contínua") + C(214, 140, "chapa de cabeça") + C(196, 175, "pilar");
}
var T = { "tubo-vp": R, cabeca: S, vp: G, vv: H, emenda: I, emendaPilar: J, base: K, cv: L, trelica: M, tubo: N, terca: O, consolo: P, tirante: Q };
function U(W) {
var X = m[W]; if (!X || !X.desenho) return null;
var Y = T[X.desenho.cena]; if (!Y) return null;
return D(Y(X.desenho), e[X.familia] ? (X.familia === "flexivel" ? "flexível" : X.familia === "rigida" ? "rígida" : X.familia === "semirrigida" ? "semirrígida" : "reforço") + " · " + (X.meio === "mista" ? "soldada na fábrica + parafusada" : X.meio) : "");
}
var V = {
EDICAO: b, ESCOPO: c, APLICACOES: d, FAMILIAS: e, VERIF: f, TIPOS: h,
obter: function (W) { return Object.prototype.hasOwnProperty.call(m, W) ? m[W] : null; },
ids: function () { return h.map(function (W) { return W.id; }); },
porAplicacao: function (W) { return h.filter(function (X) { return X.aplicacoes.indexOf(W) >= 0; }); },
porFamilia: function (W) { return h.filter(function (X) { return X.familia === W; }); },
verificacoesDe: function (W) {
var X = m[W]; if (!X) return [];
return X.verificacoes.map(function (Y) { var Z = f[Y] || { texto: Y, item: "?", norma: "?" }; return { id: Y, texto: Z.texto, item: Z.item, norma: Z.norma }; });
},
svg: U,
faces: function (W) { var X = m[W]; return X && X.faces ? X.faces : null; },
naoDimensionadas: function () { return h.filter(function (W) { return !W.calc; }).map(function (W) { return W.id; }); }
};
a.AcoLigTipos = V;
if (typeof module !== "undefined" && module.exports) module.exports = V;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
