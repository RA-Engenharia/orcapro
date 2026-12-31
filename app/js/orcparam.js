/*RA:e0ec39286a621393b8bf828ec9123748:e7f2480631cb86d3144cfc1f25f67f30*/
(function (a) {
"use strict";
function b(n) { return Math.round((Number(n) || 0) * 100) / 100; }
function c(n) { return Math.round((Number(n) || 0) * 1000) / 1000; }
function d(n) { return Math.max(0, Math.ceil((Number(n) || 0) - 1e-9)); }
function e(n, o) {
if (typeof n === "number") return isFinite(n) ? n : o;
var p = String(n == null ? "" : n).trim();
if (!p) return o;
if (/,/.test(p)) p = p.replace(/\./g, "").replace(",", ".");
var q = parseFloat(p);
return isFinite(q) ? q : o;
}
function f(n) { return String(b(n)).replace(".", ","); }
var g = {
popular: { rotulo: "Popular", ajuda: "Acabamento econômico: cerâmica 35×35, látex econômico, sem forro de gesso." },
normal: { rotulo: "Normal", ajuda: "Padrão médio: cerâmica, massa corrida, látex standard, forro de gesso." },
alto: { rotulo: "Alto", ajuda: "Porcelanato, massa corrida em parede e teto, látex premium, calha e calçada." }
};
var h = {
ceramica: { rotulo: "Telha cerâmica", incl: 0.35 },
concreto: { rotulo: "Telha de concreto", incl: 0.30 },
fibrocimento: { rotulo: "Telha de fibrocimento", incl: 0.15 },
metalica: { rotulo: "Telha metálica termoacústica", incl: 0.10 },
laje: { rotulo: "Laje impermeabilizada (sem telhado)", incl: 0 }
};
var i = {
residencial: { rotulo: "Residência (casa / sobrado)" },
comercial: { rotulo: "Comercial (loja / sala / escritório)" }
};
var j = { gesso: "Forro de gesso", laje: "Laje (forro em laje pré-moldada)", nenhum: "Sem forro" };
var k = { ceramica: "Cerâmica", porcelanato: "Porcelanato" };
var l = {
limpeza: ["98524", "LIMPEZA MANUAL DE VEGETAÇÃO EM TERRENO COM ENXADA", "m²"],
locacao: ["99059", "LOCAÇÃO CONVENCIONAL DE OBRA, GABARITO DE TÁBUAS CORRIDAS PONTALETADAS A CADA 2,00M", "m"],
placa: ["103689", "PLACA DE OBRA COM CHAPA GALVANIZADA E ESTRUTURA DE MADEIRA", "m²"],
escBald: ["96527", "ESCAVAÇÃO MANUAL PARA VIGA BALDRAME OU SAPATA CORRIDA", "m³"],
escSap: ["96523", "ESCAVAÇÃO MANUAL PARA BLOCO DE COROAMENTO OU SAPATA", "m³"],
lastroSap: ["96619", "LASTRO DE CONCRETO MAGRO, APLICADO EM BLOCOS DE COROAMENTO OU SAPATAS, ESPESSURA DE 5 CM", "m²"],
concSap: ["96556", "CONCRETAGEM DE SAPATA, FCK 30 MPA, COM USO DE JERICA", "m³"],
arm10f: ["104919", "ARMAÇÃO DE SAPATA ISOLADA, VIGA BALDRAME E SAPATA CORRIDA AÇO CA-50 DE 10 MM", "kg"],
arm5f: ["104916", "ARMAÇÃO DE SAPATA ISOLADA, VIGA BALDRAME E SAPATA CORRIDA AÇO CA-60 DE 5 MM", "kg"],
formaBald: ["96533", "FÔRMA PARA VIGA BALDRAME, EM MADEIRA SERRADA, E=25 MM, 2 UTILIZAÇÕES", "m²"],
concBald: ["96555", "CONCRETAGEM DE BLOCO DE COROAMENTO OU VIGA BALDRAME, FCK 30 MPA, COM USO DE JERICA", "m³"],
impBald: ["98557", "IMPERMEABILIZAÇÃO DE SUPERFÍCIE COM EMULSÃO ASFÁLTICA, 2 DEMÃOS", "m²"],
reaterro: ["93382", "REATERRO MANUAL DE VALAS, COM COMPACTADOR DE SOLOS DE PERCUSSÃO", "m³"],
formaPil: ["92411", "MONTAGEM E DESMONTAGEM DE FÔRMA DE PILARES RETANGULARES, PÉ-DIREITO SIMPLES, MADEIRA SERRADA, 2 UTILIZAÇÕES", "m²"],
formaViga: ["92448", "MONTAGEM E DESMONTAGEM DE FÔRMA DE VIGA, ESCORAMENTO COM PONTALETE, PÉ-DIREITO SIMPLES, MADEIRA SERRADA, 4 UTILIZAÇÕES", "m²"],
arm10e: ["92762", "ARMAÇÃO DE PILAR OU VIGA DE ESTRUTURA CONVENCIONAL DE CONCRETO ARMADO AÇO CA-50 DE 10,0 MM", "kg"],
arm5e: ["92759", "ARMAÇÃO DE PILAR OU VIGA DE ESTRUTURA CONVENCIONAL DE CONCRETO ARMADO AÇO CA-60 DE 5,0 MM", "kg"],
concPil: ["103669", "CONCRETAGEM DE PILARES, FCK = 25 MPA, COM USO DE BALDES", "m³"],
lajePiso: ["106056", "LAJE PRÉ-MOLDADA UNIDIRECIONAL, BIAPOIADA, PARA PISO, ENCHIMENTO EM CERÂMICA, LT = 12 CM", "m²"],
lajeForro: ["101964", "LAJE PRÉ-MOLDADA UNIDIRECIONAL, BIAPOIADA, PARA FORRO, ENCHIMENTO EM CERÂMICA, VIGOTA CONVENCIONAL, LT = 12 CM", "m²"],
alvenaria: ["103328", "ALVENARIA DE VEDAÇÃO DE BLOCOS CERÂMICOS FURADOS NA HORIZONTAL DE 9X19X19 CM, PREPARO EM BETONEIRA", "m²"],
verga: ["105024", "VERGA MOLDADA IN LOCO EM CONCRETO, ESPESSURA DE 10 CM", "m"],
contraverga: ["105030", "CONTRAVERGA MOLDADA IN LOCO EM CONCRETO, ESPESSURA DE 10 CM", "m"],
encunhamento: ["93200", "FIXAÇÃO (ENCUNHAMENTO) DE ALVENARIA DE VEDAÇÃO COM ARGAMASSA APLICADA COM BISNAGA", "m"],
trama2: ["92539", "TRAMA DE MADEIRA COMPOSTA POR RIPAS, CAIBROS E TERÇAS PARA TELHADOS DE ATÉ 2 ÁGUAS PARA TELHA CERÂMICA OU DE CONCRETO", "m²"],
tramaTerca: ["92543", "TRAMA DE MADEIRA COMPOSTA POR TERÇAS PARA TELHADOS DE ATÉ 2 ÁGUAS PARA TELHA ONDULADA DE FIBROCIMENTO, METÁLICA", "m²"],
telhaCer: ["94201", "TELHAMENTO COM TELHA CERÂMICA CAPA-CANAL, TIPO COLONIAL, COM ATÉ 2 ÁGUAS", "m²"],
telhaConc: ["94189", "TELHAMENTO COM TELHA DE CONCRETO DE ENCAIXE, COM ATÉ 2 ÁGUAS", "m²"],
telhaFibro: ["94207", "TELHAMENTO COM TELHA ONDULADA DE FIBROCIMENTO E = 6 MM, INCLINAÇÃO MAIOR QUE 10°, ATÉ 2 ÁGUAS", "m²"],
telhaMet: ["94216", "TELHAMENTO COM TELHA METÁLICA TERMOACÚSTICA E = 30 MM, COM ATÉ 2 ÁGUAS", "m²"],
cumeCer: ["94221", "CUMEEIRA PARA TELHA CERÂMICA EMBOÇADA COM ARGAMASSA TRAÇO 1:2:9, ATÉ 2 ÁGUAS", "m"],
cumeConc: ["94222", "CUMEEIRA PARA TELHA DE CONCRETO EMBOÇADA COM ARGAMASSA TRAÇO 1:2:9, ATÉ 2 ÁGUAS", "m"],
calha: ["94228", "CALHA EM CHAPA DE AÇO GALVANIZADO NÚMERO 24, DESENVOLVIMENTO DE 50 CM", "m"],
impLaje: ["98556", "IMPERMEABILIZAÇÃO DE SUPERFÍCIE COM ARGAMASSA POLIMÉRICA / MEMBRANA ACRÍLICA, 4 DEMÃOS, VÉU DE POLIÉSTER", "m²"],
chapInt: ["87879", "CHAPISCO APLICADO EM ALVENARIAS E ESTRUTURAS DE CONCRETO INTERNAS, COM COLHER DE PEDREIRO, TRAÇO 1:3", "m²"],
massaInt: ["87529", "MASSA ÚNICA, EM ARGAMASSA TRAÇO 1:2:8, PREPARO MECÂNICO, APLICADA MANUALMENTE EM PAREDES INTERNAS, E = 17,5MM, COM TALISCAS", "m²"],
emboco: ["87535", "EMBOÇO, EM ARGAMASSA TRAÇO 1:2:8, PREPARO MECÂNICO, APLICADO MANUALMENTE EM PAREDES INTERNAS, E = 17,5MM, COM TALISCAS", "m²"],
cerParede: ["87265", "REVESTIMENTO CERÂMICO PARA PAREDES INTERNAS COM PLACAS TIPO ESMALTADA DE 20X20 CM NA ALTURA INTEIRA DAS PAREDES", "m²"],
chapExt: ["87905", "CHAPISCO APLICADO EM ALVENARIA (COM PRESENÇA DE VÃOS) E ESTRUTURAS DE CONCRETO DE FACHADA, COM COLHER DE PEDREIRO", "m²"],
massaExt: ["87775", "EMBOÇO OU MASSA ÚNICA EM ARGAMASSA TRAÇO 1:2:8, BETONEIRA 400 L, PANOS DE FACHADA COM PRESENÇA DE VÃOS, ESPESSURA DE 25 MM", "m²"],
lastroPiso: ["95241", "LASTRO DE CONCRETO MAGRO, APLICADO EM PISOS, LAJES SOBRE SOLO OU RADIERS, ESPESSURA DE 5 CM", "m²"],
contrapiso: ["87643", "CONTRAPISO EM ARGAMASSA PRONTA, PREPARO MECÂNICO, APLICADO EM ÁREAS SECAS SOBRE LAJE, ADERIDO, ESPESSURA 4CM", "m²"],
pisoCer: ["87248", "REVESTIMENTO CERÂMICO PARA PISO COM PLACAS TIPO ESMALTADA DE DIMENSÕES 35X35 CM, AMBIENTES DE ÁREA MAIOR QUE 10 M2", "m²"],
pisoPorc: ["87263", "REVESTIMENTO CERÂMICO PARA PISO COM PLACAS TIPO PORCELANATO DE DIMENSÕES 60X60 CM, AMBIENTES DE ÁREA MAIOR QUE 10 M²", "m²"],
rodape: ["88649", "RODAPÉ CERÂMICO DE 7CM DE ALTURA COM PLACAS TIPO ESMALTADA DE DIMENSÕES 45X45CM", "m"],
impMolh: ["98555", "IMPERMEABILIZAÇÃO DE SUPERFÍCIE COM ARGAMASSA POLIMÉRICA / MEMBRANA ACRÍLICA, 3 DEMÃOS", "m²"],
soleira: ["98689", "SOLEIRA EM GRANITO, LARGURA 15 CM, ESPESSURA 2,0 CM", "m"],
peitoril: ["101965", "PEITORIL LINEAR EM GRANITO OU MÁRMORE, L = 15CM, ASSENTADO COM ARGAMASSA 1:6 COM ADITIVO", "m"],
forroGesso: ["96109", "FORRO EM PLACAS DE GESSO, PARA AMBIENTES RESIDENCIAIS", "m²"],
janela: ["94570", "JANELA DE ALUMÍNIO DE CORRER COM 2 FOLHAS PARA VIDROS (VIDROS INCLUSOS)", "m²"],
portaInt: ["100681", "KIT DE PORTA DE MADEIRA FRISADA, SEMI-OCA, PADRÃO MÉDIO, 70X210CM, COM FECHADURA", "un"],
portaExt: ["106146", "PORTA DE AÇO DE ABRIR, P/ VIDRO, C/ GUARNIÇÃO, 90X210CM, FIXAÇÃO COM ARGAMASSA", "un"],
massaPar1: ["88495", "EMASSAMENTO COM MASSA LÁTEX, APLICAÇÃO EM PAREDE, UMA DEMÃO, LIXAMENTO MANUAL", "m²"],
massaPar2: ["88497", "EMASSAMENTO COM MASSA LÁTEX, APLICAÇÃO EM PAREDE, DUAS DEMÃOS, LIXAMENTO MANUAL", "m²"],
massaTeto: ["88494", "EMASSAMENTO COM MASSA LÁTEX, APLICAÇÃO EM TETO, UMA DEMÃO, LIXAMENTO MANUAL", "m²"],
tintaParEco: ["104641", "PINTURA LÁTEX ACRÍLICA ECONÔMICA, APLICAÇÃO MANUAL EM PAREDES, DUAS DEMÃOS", "m²"],
tintaParStd: ["104642", "PINTURA LÁTEX ACRÍLICA STANDARD, APLICAÇÃO MANUAL EM PAREDES, DUAS DEMÃOS", "m²"],
tintaParPrem: ["88489", "PINTURA LÁTEX ACRÍLICA PREMIUM, APLICAÇÃO MANUAL EM PAREDES, DUAS DEMÃOS", "m²"],
tintaTetoEco: ["104639", "PINTURA LÁTEX ACRÍLICA ECONÔMICA, APLICAÇÃO MANUAL EM TETO, DUAS DEMÃOS", "m²"],
tintaTetoStd: ["104640", "PINTURA LÁTEX ACRÍLICA STANDARD, APLICAÇÃO MANUAL EM TETO, DUAS DEMÃOS", "m²"],
tintaTetoPrem: ["88488", "PINTURA LÁTEX ACRÍLICA PREMIUM, APLICAÇÃO MANUAL EM TETO, DUAS DEMÃOS", "m²"],
seladorExt: ["88415", "APLICAÇÃO MANUAL DE FUNDO SELADOR ACRÍLICO EM PAREDES EXTERNAS DE CASAS", "m²"],
entrada: ["101501", "ENTRADA DE ENERGIA ELÉTRICA, AÉREA, BIFÁSICA, COM CAIXA DE EMBUTIR, CABO DE 10 MM2 E DISJUNTOR DIN 50A", "un"],
quadro: ["101875", "QUADRO DE DISTRIBUIÇÃO DE ENERGIA EM CHAPA DE AÇO GALVANIZADO, DE EMBUTIR, PARA 12 DISJUNTORES DIN 100A", "un"],
disj16: ["93654", "DISJUNTOR MONOPOLAR TIPO DIN, CORRENTE NOMINAL DE 16A", "un"],
disj40: ["93665", "DISJUNTOR BIPOLAR TIPO DIN, CORRENTE NOMINAL DE 40A", "un"],
eletroduto: ["91855", "ELETRODUTO FLEXÍVEL CORRUGADO REFORÇADO, PVC, DN 25 MM (3/4\"), PARA CIRCUITOS TERMINAIS, INSTALADO EM PAREDE", "m"],
cabo: ["91926", "CABO DE COBRE FLEXÍVEL ISOLADO, 2,5 MM², ANTI-CHAMA 450/750 V, PARA CIRCUITOS TERMINAIS", "m"],
caixaBaixa: ["91941", "CAIXA RETANGULAR 4\" X 2\" BAIXA (0,30 M DO PISO), PVC, INSTALADA EM PAREDE", "un"],
caixaMedia: ["91940", "CAIXA RETANGULAR 4\" X 2\" MÉDIA (1,30 M DO PISO), PVC, INSTALADA EM PAREDE", "un"],
tomada: ["91996", "TOMADA MÉDIA DE EMBUTIR (1 MÓDULO), 2P+T 10 A, INCLUINDO SUPORTE E PLACA", "un"],
interruptor: ["91953", "INTERRUPTOR SIMPLES (1 MÓDULO), 10A/250V, INCLUINDO SUPORTE E PLACA", "un"],
luminaria: ["103782", "LUMINÁRIA TIPO PLAFON CIRCULAR, DE SOBREPOR, COM LED DE 12/13 W", "un"],
haste: ["96985", "HASTE DE ATERRAMENTO, DIÂMETRO 5/8\", COM 3 METROS", "un"],
tubo25: ["89402", "TUBO, PVC, SOLDÁVEL, DE 25MM, INSTALADO EM RAMAL DE DISTRIBUIÇÃO DE ÁGUA", "m"],
registro: ["89987", "REGISTRO DE GAVETA BRUTO, LATÃO, ROSCÁVEL, 3/4\", COM ACABAMENTO E CANOPLA CROMADOS", "un"],
caixaDagua: ["102623", "CAIXA D´ÁGUA EM POLIETILENO, 1000 LITROS (INCLUSOS TUBOS, CONEXÕES E TORNEIRA DE BÓIA)", "un"],
tubo40: ["89711", "TUBO PVC, SERIE NORMAL, ESGOTO PREDIAL, DN 40 MM, RAMAL DE DESCARGA OU RAMAL DE ESGOTO SANITÁRIO", "m"],
tubo100: ["89714", "TUBO PVC, SERIE NORMAL, ESGOTO PREDIAL, DN 100 MM, RAMAL DE DESCARGA OU RAMAL DE ESGOTO SANITÁRIO", "m"],
sifonada: ["89707", "CAIXA SIFONADA, PVC, DN 100 X 100 X 50 MM, JUNTA ELÁSTICA", "un"],
gordura: ["98108", "CAIXA DE GORDURA DUPLA (CAPACIDADE: 126 L), EM ALVENARIA COM BLOCOS DE CONCRETO", "un"],
fossa: ["98052", "TANQUE SÉPTICO CIRCULAR, EM CONCRETO PRÉ-MOLDADO, DIÂMETRO INTERNO = 1,10 M, PARA 5 CONTRIBUINTES", "un"],
sumidouro: ["98062", "SUMIDOURO CIRCULAR, EM CONCRETO PRÉ-MOLDADO, DIÂMETRO INTERNO = 1,88 M, ALTURA INTERNA = 2,00 M", "un"],
baciaPop: ["86931", "BACIA SANITÁRIA COM CAIXA ACOPLADA LOUÇA BRANCA, ENGATE FLEXÍVEL EM PLÁSTICO", "un"],
baciaMed: ["86932", "BACIA SANITÁRIA COM CAIXA ACOPLADA LOUÇA BRANCA - PADRÃO MÉDIO, ENGATE FLEXÍVEL EM METAL CROMADO", "un"],
lavPop: ["86939", "LAVATÓRIO LOUÇA BRANCA COM COLUNA, 44 X 35 CM, PADRÃO POPULAR, COM SIFÃO, VÁLVULA E TORNEIRA", "un"],
lavMed: ["86903", "LAVATÓRIO LOUÇA BRANCA COM COLUNA, 54 X 44 CM OU EQUIVALENTE, PADRÃO MÉDIO", "un"],
lavAlto: ["86940", "LAVATÓRIO LOUÇA BRANCA COM COLUNA, 45 X 55 CM, PADRÃO MÉDIO, COM SIFÃO, VÁLVULA, ENGATE E MISTURADOR", "un"],
chuveiro: ["100860", "CHUVEIRO ELÉTRICO COMUM CORPO PLÁSTICO, TIPO DUCHA", "un"],
pia: ["93442", "BANCADA MÁRMORE BRANCO 150 X 60 CM, COM CUBA DE EMBUTIR DE AÇO, VÁLVULA, SIFÃO, ENGATE E TORNEIRA, PIA COZINHA", "un"],
tanque: ["86920", "TANQUE DE LOUÇA BRANCA COM COLUNA, 30L, COM SIFÃO, VÁLVULA PLÁSTICA E TORNEIRA PADRÃO POPULAR", "un"],
calcada: ["94995", "EXECUÇÃO DE PASSEIO (CALÇADA) OU PISO DE CONCRETO, CONCRETO USINADO, ESPESSURA 8 CM, ARMADO", "m²"]
};
var m = {
PADROES: g, COBERTURAS: h, TIPOS: i, FORROS: j, PISOS: k,
CODIGOS: l,
normalizar: function (n) {
var o = n || {}, p = [], q = [];
var r = {};
r.tipo = i[o.tipo] ? o.tipo : "residencial";
r.area = e(o.area, 0);
if (!(r.area > 0)) q.push("Informe a área construída (m²).");
if (r.area > 20000) q.push("Área acima de 20.000 m²: use o orçamento por planilha — a estimativa paramétrica não serve para esse porte.");
r.pavimentos = Math.max(1, Math.min(4, Math.round(e(o.pavimentos, 1))));
if (o.pavimentos == null || o.pavimentos === "") p.push("1 pavimento (não informado).");
r.peDireito = e(o.peDireito, 0);
if (!(r.peDireito >= 2.3 && r.peDireito <= 6)) { if (r.peDireito) p.push("Pé-direito fora de 2,30–6,00 m; adotado 2,80 m."); else p.push("Pé-direito 2,80 m (não informado)."); r.peDireito = 2.8; }
r.padrao = g[o.padrao] ? o.padrao : "normal";
r.cobertura = h[o.cobertura] ? o.cobertura : "ceramica";
r.forro = j[o.forro] ? o.forro : (r.cobertura === "laje" ? "laje" : (r.padrao === "popular" ? "nenhum" : "gesso"));
if (r.cobertura === "laje") r.forro = "laje";
r.piso = k[o.piso] ? o.piso : (r.padrao === "alto" ? "porcelanato" : "ceramica");
var s = r.area / r.pavimentos;
r.quartos = Math.round(e(o.quartos, 0));
if (!(r.quartos >= 0) || o.quartos == null || o.quartos === "") {
r.quartos = r.tipo === "comercial" ? 0 : Math.max(1, Math.min(6, Math.round(r.area / 30)));
if (r.tipo !== "comercial") p.push(r.quartos + " quarto(s) — estimado por 1 a cada 30 m² (não informado).");
}
r.banheiros = Math.round(e(o.banheiros, 0));
if (!(r.banheiros >= 1) || o.banheiros == null || o.banheiros === "") {
r.banheiros = Math.max(1, Math.min(6, Math.round(r.area / 50)));
p.push(r.banheiros + " banheiro(s) — estimado por 1 a cada 50 m² (não informado).");
}
r.perimetro = e(o.perimetro, 0);
r.esgoto = o.esgoto === "fossa" ? "fossa" : "rede";
return { ok: !q.length, erros: q, p: r, premissas: p, Ap: s };
},
geometria: function (n) {
var o = {}, p = [];
o.Ap = b(n.area / n.pavimentos);
if (n.perimetro > 0) { o.P = b(n.perimetro); o.Pf = "perímetro informado"; }
else { o.P = b(4.5 * Math.sqrt(o.Ap)); o.Pf = "4,5 × √Ap (planta retangular 1:1,5 com recortes)"; p.push("Perímetro externo estimado em " + f(o.P) + " m = 4,5 × √" + f(o.Ap) + " (informe o real para mais precisão)."); }
var q = n.tipo === "comercial" ? 0.25 : 0.50;
o.Li = b(q * o.Ap); o.Lif = f(q) + " × Ap";
p.push("Paredes internas: " + f(q) + " m por m² de pavimento (" + f(o.Li) + " m por pavimento).");
o.h = n.peDireito;
o.Lmaior = b(Math.sqrt(1.5 * o.Ap));
o.Autil = b(0.88 * n.area);
p.push("Área útil (piso, forro) = 88 % da construída = " + f(o.Autil) + " m².");
o.Aj = b(0.125 * o.Autil);
o.Nj = d(o.Aj / 1.44);
o.Npi = d(n.area / 14);
o.Npe = n.tipo === "comercial" ? 1 : 2;
p.push("Janelas = 1/8 da área útil (" + f(o.Aj) + " m², " + o.Nj + " un de 1,20×1,20); " + o.Npi + " porta(s) interna(s) 0,70×2,10; " + o.Npe + " externa(s) 0,90×2,10.");
o.Avaos = b(o.Aj + o.Npi * 0.70 * 2.10 + o.Npe * 0.90 * 2.10);
o.Npil = Math.max(4, d(o.Ap / 12));
p.push(o.Npil + " pilares por pavimento (um a cada 12 m², malha ~3,5 m), seção 14×30 cm; vigas 14×30 cm sobre todas as paredes.");
o.sap = n.pavimentos >= 3 ? 1.2 : (n.pavimentos === 2 ? 1.0 : 0.8);
p.push("Fundação rasa: sapatas " + f(o.sap) + "×" + f(o.sap) + " m (h média 0,30 m, assentes a 1,0 m) e vigas baldrame 15×30 cm. Confirmar com sondagem e projeto.");
o.Lb = b(o.P + o.Li);
return { g: o, premissas: p };
},
gerar: function (n) {
var o = this.normalizar(n);
if (!o.ok) return { ok: false, erros: o.erros, linhas: [], premissas: o.premissas };
var p = o.p, q = this.geometria(p), r = q.g;
var s = o.premissas.concat(q.premissas);
var t = [];
var u = p.pavimentos, v = r.h;
function w(ha, ia, ja, ka, la, ma) {
var na = b(ja);
if (!(na > 0)) return;
var oa = ia ? l[ia] : null;
t.push({
etapa: ha,
codigo: oa ? oa[0] : "",
fonte: oa ? "SINAPI" : "",
descricao: oa ? oa[1] : la,
unidade: oa ? oa[2] : ma,
quantidade: na,
formula: ka,
parametrico: true
});
}
var x = p.padrao;
var y = "SERVIÇOS PRELIMINARES";
w(y, "limpeza", r.Ap * 1.5, "Ap × 1,5 (projeção + faixa de trabalho) = " + f(r.Ap) + " × 1,5");
w(y, "locacao", r.P + 12, "P + 12 (gabarito afastado 1,50 m) = " + f(r.P) + " + 12");
w(y, "placa", 2, "placa 2,00 × 1,00 m");
w(y, null, 1, "1 conjunto (água e energia provisórias)", "LIGAÇÃO PROVISÓRIA DE ÁGUA E ENERGIA ELÉTRICA PARA CANTEIRO DE OBRA", "un");
w(y, null, p.area > 150 ? 9 : 6, p.area > 150 ? "9 m² (obra acima de 150 m²)" : "6 m² (obra até 150 m²)", "BARRACÃO DE OBRA PARA DEPÓSITO E SANITÁRIO, EM CHAPA DE MADEIRA COMPENSADA", "m²");
var z = "INFRAESTRUTURA (FUNDAÇÕES)";
var A = r.Npil, B = r.sap;
var C = r.Lb * 0.40 * 0.50, D = A * (B + 0.2) * (B + 0.2) * 1.0;
var E = r.Lb * 0.15 * 0.30, F = A * B * B * 0.30;
w(z, "escBald", C, "Lb × 0,40 × 0,50 (vala) = " + f(r.Lb) + " × 0,20; Lb = P + Li");
w(z, "escSap", D, A + " sapatas × (" + f(B) + " + 0,20)² × 1,00");
w(z, "lastroSap", A * B * B, A + " × " + f(B) + "²");
w(z, "arm10f", F * 50 + r.Lb * 4 * 0.617 * 1.10, "sapatas 50 kg/m³ × " + f(F) + " m³ + baldrame 4Ø10 (0,617 kg/m, +10 % traspasse) × " + f(r.Lb) + " m");
w(z, "arm5f", r.Lb * 0.82, "estribos Ø5 c/15 (0,80 m × 0,154 kg/m ÷ 0,15) = 0,82 kg/m × " + f(r.Lb) + " m");
w(z, "formaBald", r.Lb * 2 * 0.30, "2 faces × 0,30 m × " + f(r.Lb) + " m");
w(z, "concSap", F, A + " × " + f(B) + "² × 0,30");
w(z, "concBald", E, "0,15 × 0,30 × " + f(r.Lb) + " m");
w(z, "impBald", r.Lb * 0.75, "(topo 0,15 + 2 faces × 0,30) × " + f(r.Lb) + " m");
w(z, "reaterro", (C + D) - (E + F), "escavação − concreto enterrado = " + f(C + D) + " − " + f(E + F));
var G = "SUPERESTRUTURA";
var H = v + 0.30, I = r.Npil * u, J = (r.P + r.Li) * u;
w(G, "formaPil", I * 2 * (0.14 + 0.30) * H, I + " pilares × perímetro 0,88 m × " + f(H) + " m");
w(G, "formaViga", J * 0.60, "2 faces × 0,30 × " + f(J) + " m de viga (fundo = alvenaria)");
w(G, "arm10e", (I * H + J) * 4 * 0.617 * 1.15, "4Ø10 (0,617 kg/m, +15 % traspasse) × (" + I + " × " + f(H) + " + " + f(J) + ") m");
w(G, "arm5e", (I * H + J) * 0.82, "estribos Ø5 c/15 = 0,82 kg/m × " + f(I * H + J) + " m");
w(G, "concPil", I * 0.14 * 0.30 * H, I + " × 0,14 × 0,30 × " + f(H));
w(G, null, J * 0.14 * 0.30, "0,14 × 0,30 × " + f(J) + " m", "CONCRETAGEM DE VIGAS, FCK 25 MPA, LANÇAMENTO COM BALDES, ADENSAMENTO E ACABAMENTO", "m³");
if (u > 1) w(G, "lajePiso", r.Ap * (u - 1), (u - 1) + " laje(s) de piso × " + f(r.Ap) + " m²");
if (p.forro === "laje") w(G, "lajeForro", r.Ap, "laje de cobertura/forro = Ap");
var K = "ALVENARIA E VEDAÇÃO";
var L = (r.P + r.Li) * (v - 0.30) * u - r.Avaos;
w(K, "alvenaria", L, "(P + Li) × (h − 0,30) × pav − vãos = (" + f(r.P) + " + " + f(r.Li) + ") × " + f(v - 0.30) + " × " + u + " − " + f(r.Avaos));
w(K, "verga", r.Nj * (1.20 + 0.60) + (r.Npi + r.Npe) * (0.80 + 0.60), "vão + 0,30 de cada lado: " + r.Nj + " janelas × 1,80 + " + (r.Npi + r.Npe) + " portas × 1,40");
w(K, "contraverga", r.Nj * (1.20 + 0.60), r.Nj + " janelas × 1,80");
w(K, "encunhamento", (r.P + r.Li) * u, "topo de todas as paredes = (P + Li) × pav");
var M = "COBERTURA";
if (p.cobertura === "laje") {
w(M, "impLaje", r.Ap * 1.10, "Ap × 1,10 (rodapé de 30 cm na platibanda)");
} else {
var N = h[p.cobertura].incl, O = Math.sqrt(1 + N * N);
var P = r.Ap * 1.15 * O;
var Q = "Ap × 1,15 (beiral 0,50 m) × " + String(c(O)).replace(".", ",") + " (inclinação " + Math.round(N * 100) + " %)";
w(M, (p.cobertura === "ceramica" || p.cobertura === "concreto") ? "trama2" : "tramaTerca", P, Q);
w(M, null, Math.max(2, d(r.Lmaior / 3) + 1), "lado maior " + f(r.Lmaior) + " m ÷ 3,00 m + 1", "FABRICAÇÃO E INSTALAÇÃO DE TESOURA INTEIRA EM MADEIRA NÃO APARELHADA, VÃO ATÉ 8 M, PARA TELHADO", "un");
w(M, { ceramica: "telhaCer", concreto: "telhaConc", fibrocimento: "telhaFibro", metalica: "telhaMet" }[p.cobertura], P, Q);
if (p.cobertura === "ceramica" || p.cobertura === "concreto") w(M, p.cobertura === "ceramica" ? "cumeCer" : "cumeConc", r.Lmaior, "lado maior da projeção = √(1,5 × Ap)");
if (x !== "popular") {
w(M, "calha", 2 * r.Lmaior, "2 beirais × " + f(r.Lmaior) + " m");
w(M, null, 4 * (v * u + 0.5), "4 descidas × altura " + f(v * u + 0.5) + " m", "TUBO PVC SÉRIE R ÁGUA PLUVIAL DN 100 MM, CONDUTOR VERTICAL", "m");
}
}
var R = "REVESTIMENTOS DE PAREDE";
var S = (r.P + 2 * r.Li) * v * u - (r.Aj + 2 * r.Npi * 1.47 + r.Npe * 1.89);
var T = p.banheiros * 7.5 * v + (p.tipo === "comercial" ? 0 : 10 * 1.5);
var U = r.P * (v * u + 0.50) - (r.Aj + r.Npe * 1.89);
w(R, "chapInt", S, "faces internas (P + 2 Li) × h × pav − vãos = " + f((r.P + 2 * r.Li) * v * u) + " − vãos");
w(R, "massaInt", S - T, "faces internas − áreas com cerâmica (" + f(T) + " m²)");
w(R, "emboco", T, p.banheiros + " banheiro(s) × 7,5 m × " + f(v) + (p.tipo === "comercial" ? "" : " + cozinha/serviço 10 m × 1,50"));
w(R, "cerParede", T, "a mesma área do emboço");
w(R, "chapExt", U, "P × (h × pav + 0,50 platibanda/oitão) − vãos externos");
w(R, "massaExt", U, "a mesma área do chapisco externo");
var V = "PISOS";
var W = b(r.Autil / u);
w(V, null, r.Ap, "projeção do térreo = Ap", "COMPACTAÇÃO MECÂNICA DE SOLO PARA EXECUÇÃO DE PISO SOBRE SOLO, COM PLACA VIBRATÓRIA", "m²");
w(V, "lastroPiso", W, "área útil do térreo = " + f(W) + " m²");
w(V, "contrapiso", r.Autil, "área útil total");
w(V, p.piso === "porcelanato" ? "pisoPorc" : "pisoCer", r.Autil, "área útil total");
w(V, "rodape", (r.P + 2 * r.Li) * u - (r.Npi * 2 + r.Npe) * 0.80 - p.banheiros * 7.5, "perímetro dos cômodos (P + 2 Li) × pav − portas − banheiros (com cerâmica)");
w(V, "impMolh", p.banheiros * 5 + (p.tipo === "comercial" ? 0 : 4), p.banheiros + " banheiro(s) × 5 m² (piso + rodapé do box)" + (p.tipo === "comercial" ? "" : " + 4 m² área de serviço"));
w(V, "soleira", r.Npe * 0.90 + p.banheiros * 0.70, r.Npe + " porta(s) externa(s) × 0,90 + " + p.banheiros + " banheiro(s) × 0,70");
w(V, "peitoril", r.Nj * 1.20, r.Nj + " janelas × 1,20 m");
if (x !== "popular") w(V, "calcada", r.P * 0.60, "calçada perimetral 0,60 m × P");
if (p.forro === "gesso") w("FORRO", "forroGesso", r.Autil, "área útil total");
var X = "ESQUADRIAS";
w(X, "janela", r.Aj, "1/8 da área útil");
w(X, "portaInt", r.Npi, "1 porta a cada 14 m² construídos");
w(X, "portaExt", r.Npe, p.tipo === "comercial" ? "acesso principal" : "acesso social + serviço");
var Y = "PINTURA";
var Z = S - T, _ = r.Autil;
if (x === "alto") w(Y, "massaPar2", Z, "paredes internas com massa única");
else if (x === "normal") w(Y, "massaPar1", Z, "paredes internas com massa única");
if (x !== "popular") w(Y, "massaTeto", _, "teto = área útil");
w(Y, { popular: "tintaParEco", normal: "tintaParStd", alto: "tintaParPrem" }[x], Z + U, "paredes internas " + f(Z) + " + fachada " + f(U));
w(Y, { popular: "tintaTetoEco", normal: "tintaTetoStd", alto: "tintaTetoPrem" }[x], _, "teto = área útil");
w(Y, "seladorExt", U, "fachada");
var $ = "INSTALAÇÕES ELÉTRICAS";
var aa = d(p.area / 5), ba = d(p.area / 9);
var ca = 5 * (aa + 2 * ba);
s.push("Elétrica: " + aa + " tomadas (1 a cada 5 m², NBR 5410 pede 1 a cada 5 m de perímetro), " + ba + " pontos de luz e interruptores (1 a cada 9 m²), 5 m de eletroduto por ponto.");
w($, "entrada", 1, "1 entrada bifásica");
w($, "quadro", u, "1 quadro por pavimento");
w($, "disj16", d(aa / 6) + d(ba / 10), "circuitos: tomadas ÷ 6 + iluminação ÷ 10");
w($, "disj40", p.banheiros, "1 circuito de chuveiro por banheiro");
w($, "eletroduto", ca, "5 m × (" + aa + " tomadas + " + ba + " luzes + " + ba + " interruptores)");
w($, "cabo", ca * 3, "3 condutores (F + N + T) × " + f(ca) + " m");
w($, "caixaBaixa", aa, aa + " tomadas");
w($, "caixaMedia", ba, ba + " interruptores");
w($, "tomada", aa, "1 a cada 5 m²");
w($, "interruptor", ba, "1 por ponto de luz");
w($, "luminaria", ba, "1 a cada 9 m²");
w($, "haste", 1, "aterramento do padrão");
var da = "INSTALAÇÕES HIDROSSANITÁRIAS";
var ea = 3 * p.banheiros + (p.tipo === "comercial" ? 1 : 3);
var fa = p.tipo === "comercial" ? Math.max(2, d(p.area / 10)) : 2 * p.quartos;
var ga = (p.tipo === "comercial" ? 50 : 150) * fa;
s.push("Hidráulica: " + ea + " pontos de água (3 por banheiro" + (p.tipo === "comercial" ? " + copa" : " + pia, tanque e máquina") + "); reservação de 1 dia = " + ga + " L (" + fa + " pessoas × " + (p.tipo === "comercial" ? "50" : "150") + " L).");
w(da, "tubo25", ea * 4 + 3 * v * u, ea + " pontos × 4 m + barrilete/prumada " + f(3 * v * u) + " m");
w(da, "registro", p.banheiros + 2, "1 por banheiro + cozinha + área de serviço");
w(da, "caixaDagua", Math.max(1, d(ga / 1000)), ga + " L ÷ 1.000 L");
w(da, "tubo40", p.banheiros * 6 + 4, p.banheiros + " banheiro(s) × 6 m + 4 m (cozinha e serviço)");
w(da, "tubo100", p.banheiros * 4 + r.P / 2, p.banheiros + " × 4 m (bacia) + coletor P/2");
w(da, "sifonada", p.banheiros + 1, "1 por banheiro + área de serviço");
if (p.tipo !== "comercial") w(da, "gordura", 1, "1 caixa de gordura");
w(da, null, 2, "2 caixas (mudança de direção e saída)", "CAIXA DE INSPEÇÃO DE ESGOTO EM ALVENARIA, 60 X 60 CM, COM TAMPA DE CONCRETO", "un");
if (p.esgoto === "fossa") { w(da, "fossa", d(fa / 5), "1 tanque para cada 5 contribuintes"); w(da, "sumidouro", d(fa / 5), "1 sumidouro por tanque séptico"); }
w(da, x === "popular" ? "baciaPop" : "baciaMed", p.banheiros, "1 por banheiro");
w(da, { popular: "lavPop", normal: "lavMed", alto: "lavAlto" }[x], p.banheiros, "1 por banheiro");
w(da, "chuveiro", p.tipo === "comercial" ? 0 : p.banheiros, "1 por banheiro");
if (p.tipo !== "comercial") { w(da, "pia", 1, "pia da cozinha"); w(da, "tanque", 1, "tanque da área de serviço"); }
w("SERVIÇOS FINAIS", null, p.area, "área construída", "LIMPEZA FINAL DE OBRA, INCLUSIVE REMOÇÃO DE ENTULHO", "m²");
return { ok: true, erros: [], p: p, g: r, linhas: t, premissas: s };
},
paraEtapas: function (n) {
var o = [], p = {};
(n || []).forEach(function (q) {
var r = String(q.etapa || "ESCOPO").trim() || "ESCOPO";
if (!p[r]) { p[r] = { nome: r, itens: [] }; o.push(p[r]); }
p[r].itens.push({
codigo: q.codigo || "", fonte: q.fonte || "", descricao: q.descricao, unidade: q.unidade || "",
quantidade: Number(q.quantidade) || 0, custoUnitario: 0, formula: q.formula || "",
parametrico: !!q.parametrico, textoOriginal: q.textoOriginal || ""
});
});
return o;
},
resumoTexto: function (n) {
if (!n || !n.ok) return "";
return n.linhas.map(function (o) {
return "[" + o.etapa + "] " + (o.codigo ? o.codigo + " · " : "") + o.descricao + " — " + f(o.quantidade) + " " + o.unidade;
}).join("\n");
}
};
if (typeof module !== "undefined" && module.exports) module.exports = m;
a.OrcParam = m;
})(typeof window !== "undefined" ? window : globalThis);
